import {collisionParts} from './vehicle-scenery-policy.mjs';
// Photo-based west-facing house beside the eastern green map boundary.
// The plan owns every hard surface: the covered carport remains open below
// its actual roof, and planting has stem-only collision. Grid units are .31 m.
const M=.31,F=Object.freeze,point=p=>F([...p]),bounds=b=>F([...b]);
const inside=(x,z,b,m=0)=>x>=b[0]-m&&x<=b[2]+m&&z>=b[1]-m&&z<=b[3]+m;
const solid=(id,b,base,top,finish='stucco')=>F({id,bounds:bounds(b),base,top,finish});
const roofs=F([
 F({id:'main-hip',kind:'hip',bounds:bounds([1530,-1385,1570,-1338]),eave:6.0,top:7.16,thickness:.13}),
 F({id:'north-front-gable',kind:'gable',bounds:bounds([1528,-1385,1550,-1365]),eave:6.0,top:7.13,thickness:.13}),
 F({id:'middle-front-gable',kind:'gable',bounds:bounds([1526,-1370,1545,-1353]),eave:6.0,top:6.96,thickness:.13}),
 F({id:'low-window-hip',kind:'hip',bounds:bounds([1524,-1385,1535,-1358]),eave:2.88,top:3.29,thickness:.12}),
 F({id:'carport-hip',kind:'hip',bounds:bounds([1529,-1340,1556,-1321]),eave:2.82,top:3.32,thickness:.14})
]);
export function easternHouseRoofPlaneHeight(r,x,z){
 const [w,n,e,s]=r.bounds,half=r.kind==='gable'?(s-n)/2:Math.min(e-w,s-n)/2;
 const inset=Math.max(0,r.kind==='gable'?Math.min(z-n,s-z):Math.min(x-w,e-x,z-n,s-z));
 return r.eave+(r.top-r.eave)*Math.min(1,inset/half);
}
// Faces are wound upward, and the underside follows the same slope.
export function easternHouseRoofFaces(r){
 const [w,n,e,s]=r.bounds,h=r.eave,t=r.top;
 if(r.kind==='gable'){const z=(n+s)/2;return [[[w,h,n],[w,t,z],[e,t,z],[e,h,n]],[[w,t,z],[w,h,s],[e,h,s],[e,t,z]]];}
 if(e-w>=s-n){const z=(n+s)/2,a=w+(s-n)/2,b=e-(s-n)/2;
  return [[[w,h,n],[a,t,z],[b,t,z],[e,h,n]],[[e,h,n],[b,t,z],[e,h,s]],[[e,h,s],[b,t,z],[a,t,z],[w,h,s]],[[w,h,s],[a,t,z],[w,h,n]]];}
 const x=(w+e)/2,a=n+(e-w)/2,b=s-(e-w)/2;
 return [[[w,h,n],[x,t,a],[e,h,n]],[[e,h,n],[x,t,a],[x,t,b],[e,h,s]],[[e,h,s],[x,t,b],[w,h,s]],[[w,h,s],[x,t,b],[x,t,a],[w,h,n]]];
}
const body=(id,b,roof,base=0)=>F({id,bounds:bounds(b),roof:roofs[roof],base,finish:'stucco'});
const walls=F([
 body('main-two-story',[1532,-1383,1568,-1340],0),
 body('north-gabled-front',[1530,-1383,1548,-1367],1),
 body('projected-middle-gable',[1528,-1368,1543,-1355],2),
 body('low-window-bay',[1526,-1383,1533,-1360],3)
]);
const fixtures=F([
 solid('entry-step',[1520.8,-1354.5,1523,-1347.5],0,.09,'stone'),
 solid('entry-terrace',[1523,-1357,1532,-1339.8],0,.18,'stone'),
 solid('balcony-floor',[1524.8,-1354.5,1532,-1340],2.80,3.10),
 solid('balcony-front-rail',[1524.15,-1354.5,1524.9,-1340],3.10,4.10,'rail'),
 solid('balcony-north-rail',[1524.8,-1354.7,1532,-1354.3],3.10,4.10,'rail'),
 solid('balcony-south-rail',[1524.8,-1340.2,1532,-1339.8],3.10,4.10,'rail'),
 solid('carport-north-front-post',[1530.6,-1339.4,1531.4,-1338.6],0,2.89),
 solid('carport-south-front-post',[1530.6,-1323.4,1531.4,-1322.6],0,2.89),
 solid('carport-north-back-post',[1553.6,-1339.4,1554.4,-1338.6],0,2.89),
 solid('carport-south-back-post',[1553.6,-1323.4,1554.4,-1322.6],0,2.89),
 solid('carport-rear-gate',[1553.8,-1338.6,1554.2,-1323.4],0,2.55,'wood'),
 solid('chimney',[1562.5,-1344.5,1566.2,-1340.8],5.25,8.0),
 solid('chimney-cap',[1562,-1345,1566.7,-1340.3],8.0,8.13,'roof')
]);
const trees=F([
 F({id:'north-shade-tree',p:point([1521,-1393]),radius:.36,stemHeight:5.7,height:10.1,crown:3.7,style:'broadleaf'}),
 F({id:'front-shade-tree',p:point([1521.5,-1375]),radius:.28,stemHeight:5.0,height:8.8,crown:3.0,style:'broadleaf'}),
 F({id:'entry-palm',p:point([1523,-1357]),radius:.13,stemHeight:2.8,height:3.7,crown:1.5,style:'feather'})
]);
const pots=F([[1514,-1364],[1518,-1362],[1522,-1360],[1526,-1357.4],[1530.4,-1343]].map((p,i)=>F({id:'terracotta-pot-'+i,p:point(p),radius:.28,base:0,top:.62})));
const paving=F([[1508,-1361],[1514,-1361],[1518,-1365],[1524,-1365],[1526,-1361],[1532,-1361],[1532,-1339],[1554,-1339],[1554,-1321],[1508,-1321]].map(point));
export function easternHouseInPolygon(x,z,poly){let hit=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){
 const a=poly[i],b=poly[j];if((a[1]>z)!==(b[1]>z)&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])hit=!hit;}return hit;}
const outline=[];
for(const [cx,cz,r,start] of [[1586.4,-1383.4,1.6,-Math.PI/2],[1586.4,-1357.6,1.6,0],[1578,-1360,4,Math.PI/2],[1575.6,-1383.4,1.6,Math.PI]])
 for(let i=0;i<=6;i++){const a=start+i*Math.PI/12;outline.push(point([cx+Math.cos(a)*r,cz+Math.sin(a)*r]));}
const outset=(path,d)=>F(path.map((p,i)=>{const a=path[(i+path.length-1)%path.length],b=path[(i+1)%path.length],u=[p[0]-a[0],p[1]-a[1]],v=[b[0]-p[0],b[1]-p[1]],ul=Math.hypot(...u),vl=Math.hypot(...v),n=[u[1]/ul,-u[0]/ul],m=[v[1]/vl,-v[0]/vl],s=[n[0]+m[0],n[1]+m[1]],den=s[0]*n[0]+s[1]*n[1];return point([p[0]+d*s[0]/den,p[1]+d*s[1]/den]);}));
const pool=F({outline:F(outline),coping:outset(outline,.20/M),floorHeight:-.15,waterHeight:-.025,copingHeight:.06,deckHeight:.012,deck:bounds([1570,-1394,1592,-1337])});
export const easternHouse=F({
 id:'eastern-house',name:'Eastern neighborhood house',bounds:bounds([1512,-1405,1592,-1295]),building:bounds([1526,-1383,1568,-1323]),
 outline:F([[1526,-1383],[1568,-1383],[1568,-1340],[1554,-1340],[1554,-1323],[1531,-1323],[1531,-1340],[1526,-1340]].map(point)),
 walls,roofs,fixtures,trees,pots,pool,paving,roofTop:8.13,
 hedges:F([bounds([1516,-1400,1592,-1397.5]),bounds([1590,-1397.5,1592,-1300]),bounds([1516,-1300,1592,-1297.5])]),
 visitorStop:F({id:'eastern-house',name:'Eastern neighborhood house',p:point([1448,-1353]),target:point([1543,-1353]),height:0,level:0,pitch:.095,fov:49,outdoor:true,regional:true,shared:true,description:'The yellow house facing west at the eastern edge of the neighborhood.'}),
 discovery:F({p:point([1526,-1351]),height:.18}),walkRoute:F([[1490,-1351],[1518,-1351],[1522,-1351],[1526,-1351],[1530,-1351]].map(point))
});
export const easternHouseReservedAt=(x,z,m=0)=>inside(x,z,easternHouse.bounds,m);
const ownedAt=(x,z,m=0)=>inside(x,z,[1508,-1405,1592,-1295],m);
export function easternHouseGroundHeight(x,z,vehicle=false){
 if(!vehicle&&easternHouseInPolygon(x,z,pool.outline))return pool.floorHeight;
 if(!vehicle&&easternHouseInPolygon(x,z,pool.coping))return pool.copingHeight;
 if(inside(x,z,pool.deck)||easternHouseInPolygon(x,z,paving))return .012;
 return 0;
}
const bodyTop=(p,x,z)=>easternHouseRoofPlaneHeight(p.roof,x,z)-p.roof.thickness;
function partsAt(x,z,margin=0,vehicle=false){const parts=[],m=margin/M;
 for(const p of walls)if(inside(x,z,p.bounds,m))parts.push([p.base,bodyTop(p,Math.max(p.bounds[0],Math.min(p.bounds[2],x)),Math.max(p.bounds[1],Math.min(p.bounds[3],z)))]);
 for(const p of collisionParts(fixtures,vehicle))if(inside(x,z,p.bounds,m))parts.push([p.base,p.top]);
 for(const r of roofs)if(inside(x,z,r.bounds)){const top=easternHouseRoofPlaneHeight(r,x,z);parts.push([top-r.thickness,top]);}
 for(const p of collisionParts(pots,vehicle))if(Math.hypot(x-p.p[0],z-p.p[1])*M<p.radius+margin)parts.push([p.base,p.top]);
 return parts;
}
export function easternHouseTreeBlocked(x,z,y=0,bodyHeight=1.64,margin=.12){return trees.some(p=>Math.hypot(x-p.p[0],z-p.p[1])*M<p.radius+margin&&y<p.stemHeight&&y+bodyHeight>0);}
export function easternHouseGroundBlocked(x,z,y=0,bodyHeight=1.64,margin=.12,vehicle=false){
 return ownedAt(x,z,margin/M)&&(partsAt(x,z,margin,vehicle).some(([base,top])=>y<top-.035&&y+bodyHeight>base+.015)||!vehicle&&easternHouseTreeBlocked(x,z,y,bodyHeight,margin));
}
export function easternHouseHeight(x,z,previous,{vehicle=false,bodyHeight=1.64,margin=.12,step=.34}={}){
 if(!ownedAt(x,z,margin/M))return undefined;
 const candidates=[easternHouseGroundHeight(x,z,vehicle),...partsAt(x,z,margin,vehicle).map(p=>p[1])].filter(top=>Math.abs(previous-top)<=step).sort((a,b)=>b-a);
 for(const top of candidates)if(!easternHouseGroundBlocked(x,z,top,bodyHeight,margin,vehicle))return top;
 return easternHouseGroundBlocked(x,z,previous,bodyHeight,margin,vehicle)?null:undefined;
}
export function easternHouseRoofHeight(x,z){let h;for(const r of roofs)if(inside(x,z,r.bounds))h=Math.max(h??-Infinity,easternHouseRoofPlaneHeight(r,x,z));for(const p of fixtures)if(p.id.startsWith('chimney')&&inside(x,z,p.bounds))h=Math.max(h??-Infinity,p.top);return h;}
export function easternHouseFlightHeight(x,z,{ignoreTrees=false,vehicle=false}={}){
 if(!ownedAt(x,z))return undefined;let h=Math.max(easternHouseGroundHeight(x,z,vehicle),...partsAt(x,z,0,vehicle).map(p=>p[1]));
 if(!ignoreTrees&&!vehicle)for(const t of trees)if(Math.hypot(x-t.p[0],z-t.p[1])*M<t.radius)h=Math.max(h,t.stemHeight);return h;
}
export function easternHouseCeiling(x,z,floor=0,{vehicle=false}={}){return !ownedAt(x,z)?Infinity:Math.min(Infinity,...partsAt(x,z,0,vehicle).filter(([,top])=>top>floor+.05).map(([base])=>base));}
