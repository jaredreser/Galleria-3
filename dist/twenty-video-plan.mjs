import {collisionParts} from './vehicle-scenery-policy.mjs';
// The four-sided video shop anchors the south end of the Balboa plaza.
// Keep the established vehicle lot by Costco and its collectible in place.
const M=.31,F=Object.freeze,point=p=>F([...p]),rect=b=>F([...b]);
const outline=b=>F([[b[0],b[1]],[b[2],b[1]],[b[2],b[3]],[b[0],b[3]]].map(point));
const inside=(x,z,b,m=0)=>x>=b[0]-m&&x<=b[2]+m&&z>=b[1]-m&&z<=b[3]+m;
const overlap=(y,h,bottom,top)=>y<top-.015&&y+h>bottom+.015;
const building=rect([-1370,-2352,-1300,-2282]),roof=6.4;
const lot=rect([-1389,-2355,-1298,-2276]),lotOutline=outline(lot);
const connection=rect([-1389,-2276,-1371,-2271]);
const apron=rect([-1375,-2354,-1298,-2277]);
export const costcoOverflow=F({
 outline:F([[625,-2010],[867,-2010],[867,-1935],[625,-1935]].map(point)),
 connection:rect([635,-1935,675,-1870]),
 parking:rect([642,-2000,769,-1981]),spaces:12
});
const solids=[];
const solid=(id,bounds,bottom,top,kind)=>{
 const s=F({id:'twenty-video-'+id,bounds:rect(bounds),bottom,top,kind});solids.push(s);return s;
};
solid('closed-shell',building,-.03,roof,'building');
const [w,n,e,s]=building,t=.22/M;
for(const [i,b] of [[w,n,e,n+t],[w,s-t,e,s],[w,n,w+t,s],[e-t,n,e,s]].entries())
 solid('parapet-'+i,b,roof-.03,roof+.24,'parapet');
const canopy=solid('entry-canopy',[w-6.5,n+28.5,w,n+41.5],3.12,3.32,'canopy');
const hvac=solid('roof-unit',[w+45,n+9,w+57,n+18],roof,7.5,'hvac');
const signWidth=14.35,signHeight=2.018,signBottom=4.18,signDepth=.18;
const signs=F([
 {side:'west',p:[w-.10/M,(n+s)/2],normal:[-1,0],yaw:-Math.PI/2},
 {side:'north',p:[(w+e)/2,n-.10/M],normal:[0,-1],yaw:Math.PI},
 {side:'east',p:[e+.10/M,(n+s)/2],normal:[1,0],yaw:Math.PI/2},
 {side:'south',p:[(w+e)/2,s+.10/M],normal:[0,1],yaw:0},
].map(sign=>{
 const alongX=sign.normal[1]!==0,dx=(alongX?signWidth:signDepth)/(2*M),dz=(alongX?signDepth:signWidth)/(2*M);
 const backing=solid('sign-'+sign.side,[sign.p[0]-dx,sign.p[1]-dz,sign.p[0]+dx,sign.p[1]+dz],signBottom,signBottom+signHeight,'sign');
 return F({...sign,p:point(sign.p),normal:point(sign.normal),width:signWidth,height:signHeight,bottom:signBottom,depth:signDepth,bounds:backing.bounds,text:'20 / 20 Video'});
}));
const visitorStop=F({id:'twenty-video',name:'20 / 20 Video',directoryName:'20 / 20 Video · Balboa and Victory',
 p:point([-1438,-2287]),target:point([w,n+35]),height:0,level:0,pitch:.071,fov:58,
 outdoor:true,regional:true,shared:true,description:'The four-sided video rental shop on the northeast corner of Victory and Balboa.'});
export const twentyVideo=F({id:visitorStop.id,name:visitorStop.name,building,buildingOutline:outline(building),outline:outline(building),
 bounds:rect([lot[0],lot[1],lot[2],connection[3]]),lot,lotOutline,connection,apron,
 roof,roofTop:7.5,closed:true,front:point([-1,0]),entrance:point([w,n+35]),
 signs,solids:F(solids),canopy,hvac,visitorStop,discoveryPoint:point([w-9,n+35]),
 walkRoute:F([[-1382,-2273],[-1382,-2317],[-1373,-2317]].map(point)),
 driveRoute:F([[-1383,-2274],[-1383,-2317],[-1383,-2338]].map(point)),
});

function inPolygon(x,z,poly){let hit=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){
 const a=poly[i],b=poly[j];if((a[1]>z)!==(b[1]>z)&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])hit=!hit;
}return hit;}
function edgeDistance(x,z,a,b){
 const dx=b[0]-a[0],dz=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz)));
 return Math.hypot(x-a[0]-t*dx,z-a[1]-t*dz);
}
function nearPolygon(x,z,poly,margin=0){
 return inPolygon(x,z,poly)||poly.some((p,i)=>edgeDistance(x,z,p,poly[(i+1)%poly.length])<=margin+1e-8);
}
// Reservation margins use grid units, consistent with the existing planting
// planner. The concave green corner is deliberately outside the reservation.
export const twentyVideoReservedAt=(x,z,margin=0)=>nearPolygon(x,z,lotOutline,margin)||inside(x,z,connection,margin);
const partsAt=(x,z,margin=0,vehicle=false)=>collisionParts(solids,vehicle).filter(p=>inside(x,z,p.bounds,margin/M));
export function twentyVideoGroundBlocked(x,z,y=0,bodyHeight=1.64,margin=.10,vehicle=false){
 return twentyVideoReservedAt(x,z,margin/M)&&partsAt(x,z,margin,vehicle).some(p=>overlap(y,bodyHeight,p.bottom,p.top));
}
export const twentyVideoVehicleBlocked=(x,z,y=0,bodyHeight=1.55)=>twentyVideoGroundBlocked(x,z,y,bodyHeight,.16,true);
export function twentyVideoRoofHeight(x,z,{vehicle=false}={}){
 const surfaces=partsAt(x,z,0,vehicle).filter(p=>p.kind!=='sign');
 return surfaces.length?Math.max(...surfaces.map(p=>p.top)):undefined;
}
export function twentyVideoHeight(x,z,previous,{vehicle=false,bodyHeight=1.64,margin=vehicle?.16:.10,step=vehicle?.56:.46}={}){
 if(!twentyVideoReservedAt(x,z,margin/M)||!Number.isFinite(previous))return undefined;
 const candidates=[0,...partsAt(x,z,margin,vehicle).map(p=>p.top)].filter(y=>Math.abs(previous-y)<=step).sort((a,b)=>b-a);
 for(const y of candidates)if(!twentyVideoGroundBlocked(x,z,y,bodyHeight,margin,vehicle))return y;
 return twentyVideoGroundBlocked(x,z,previous,bodyHeight,margin,vehicle)?null:undefined;
}
export function twentyVideoFlightHeight(x,z,{vehicle=false}={}){
 if(!twentyVideoReservedAt(x,z))return undefined;
 return Math.max(0,...partsAt(x,z,0,vehicle).map(p=>p.top));
}
export function twentyVideoCeiling(x,z,floor=0,{vehicle=false}={}){
 return !twentyVideoReservedAt(x,z)?Infinity:Math.min(Infinity,...partsAt(x,z,0,vehicle).filter(p=>p.top>floor+.05).map(p=>p.bottom));
}
