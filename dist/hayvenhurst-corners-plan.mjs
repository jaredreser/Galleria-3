import {hayvenhurstRoad,venturaCenterZ} from './road-grid.mjs';

// u and v are metres from the two road centerlines. Keeping the west lot line
// parallel to Hayvenhurst and the fronts parallel to Ventura preserves both curbs.
const metre=.31;
export function cornersPoint(u,v){
 const x=hayvenhurstRoad.centerX+u/metre;
 return [x,venturaCenterZ(x)+v/metre];
}
function localPoint(x,z){return [(x-hayvenhurstRoad.centerX)*metre,(z-venturaCenterZ(x))*metre]}
const project=points=>points.map(p=>cornersPoint(...p));
function bounds(points){
 const x=points.map(p=>p[0]),z=points.map(p=>p[1]);
 return [Math.min(...x),Math.min(...z),Math.max(...x),Math.max(...z)];
}
// Preserve the four folded bays on Hayvenhurst. The back wing is
// compacted north of the first bay to leave a path from the east bank
// of the pond to El Torito. The Ventura facade stays in place.
const northwest=[
 [-52,-20.7],[-18.4,-20.7],[-14.6,-23.2],[-14.6,-28.8],
 [-20.55,-33.1],[-20.55,-34.5],[-15.1,-34.5],[-15.1,-37.9],
 [-21.05,-40.3],[-21.05,-41.2],[-15.6,-41.2],[-15.6,-44.8],
 [-21.55,-47.1],[-21.55,-47.9],[-16.1,-47.9],[-16.1,-51.6],
 [-22,-54.7],[-26.5,-54.7],[-28,-53.6],[-28,-43],[-52,-43]
];
const forecourt=[[-54,-12.43],[-8.45,-12.43],[-8.45,-57.1],[-29,-57.1],[-29,-45],[-54,-45]];
const southwest=[
 [-50.4,16.15],[-50.4,49.3],[-14.3,49.3],[-12.65,47.6],
 [-12.65,22.3],[-16.9,17.35],[-21.3,16.15]
];
const lobby=[
 [-50.3,19.2],[-50.3,49.2],[-15.7,49.2],[-15.7,23.3],[-19.5,19.2]
];
function building(id,name,footprint,height,floors,ground=footprint){
 const outline=project(footprint);
 return {id,name,footprint,outline,bounds:bounds(outline),roof:height,floors,ground};
}
const executive=building('encino-executive-plaza','Encino Executive Plaza',northwest,21.95,6);
const professional=building('encino-professional-building','Encino Professional Building',southwest,15.8,4,lobby);
const columns=[[-48.8,17.1],[-41.7,17.1],[-34.5,17.1],[-27.3,17.1],[-21.85,17.1],[-16.9,18.45],[-13.6,22.65],[-13.6,29.0],[-13.6,35.7],[-13.6,42.5],[-13.6,47.15]];
const beds=[[-52,-44.8,-18],[-38.4,-33.1,-18],[-48.5,-40,14.67]];
const gardens=[
 {u:-48,v:-17.7,r:1.8,h:3.5},{u:-40.5,v:-18.5,r:2.0,h:4.15},
 {u:-30.6,v:-17.9,r:1.65,h:3.65},{u:-11.9,v:-31.2,r:1.6,h:3.55},
 {u:-12.4,v:-39.9,r:1.8,h:4.1},{u:-12.7,v:-46.7,r:1.65,h:3.8}
];
const palms=[
 {u:-31.7,v:14.65,h:10.35,r:2.05,lean:.48},{u:-17.7,v:15.45,h:11.55,r:2.18,lean:-.37},
 {u:-10.85,v:36.1,h:9.1,r:1.9,lean:.23},
 {u:-11.45,v:-50.1,h:13.4,r:1.7,lean:.23},{u:-13.85,v:-53.1,h:14.05,r:1.85,lean:-.32},
 {u:-14.05,v:-56.2,h:13.15,r:1.80,lean:.36}
];
// Two angled fins meet low in the middle. Each has its own raised point.
const pylonCenter=[-15.2,-17.38],pylonFins=[
 {a:[-16.55,-16.77],b:[-15.02,-16.77],y0:11.48,y1:10.00},
 {a:[-15.02,-16.77],b:[-14.22,-18.36],y0:10.00,y1:11.88}
];
const plinth=[[-17.05,-16.17],[-14.72,-16.17],[-13.58,-18.54],[-13.96,-18.99],[-17.04,-17.57]];
const monument={p:cornersPoint(...pylonCenter),center:pylonCenter,outline:project(plinth),plinth,fins:pylonFins,top:11.88};
const visitorStop={id:'hayvenhurst-corners',name:'Ventura & Hayvenhurst',directoryName:'Ventura & Hayvenhurst · Encino',
 p:cornersPoint(25,12.65),target:cornersPoint(-26,-14),level:0,height:0,outdoor:true,regional:true,pitch:.1015,fov:55};
export const hayvenhurstCorners=Object.freeze({id:visitorStop.id,name:visitorStop.name,visitorStop,buildings:[executive,professional],monument,columns,palms,gardens,beds,forecourt});
function inside(x,z,points){
 let hit=false;
 for(let i=0,j=points.length-1;i<points.length;j=i++){
  const [ax,az]=points[i],[bx,bz]=points[j];
  if((az>z)!==(bz>z)&&x<ax+(bx-ax)*(z-az)/(bz-az))hit=!hit;
 }
 return hit;
}
export function cornersPlaceAt(x,z){
 if(x>=hayvenhurstRoad.centerX-8.38/metre)return undefined;
 const [u,v]=localPoint(x,z);
 if(inside(u,v,forecourt))return executive.name;
 if(v>=12.4&&v<=51.1&&u>=-52.4)return professional.name;
 return undefined;
}
function outside(x,z){return x < -54.4 || x > -8.7 || z < -58 || z > 49.7}
const near=(u,v,p,r)=>Math.hypot(u-p.u,v-p.v)<r;
function onFin(u,v,fin){
 const dx=fin.b[0]-fin.a[0],dz=fin.b[1]-fin.a[1],len=dx*dx+dz*dz;
 const t=Math.min(1,Math.max(0,((u-fin.a[0])*dx+(v-fin.a[1])*dz)/len));
 return Math.hypot(u-fin.a[0]-t*dx,v-fin.a[1]-t*dz)<.34?fin.y0+t*(fin.y1-fin.y0):0;
}
function inRaisedBed(u,v){return beds.some(([west,east,center])=>u>=west&&u<=east&&Math.abs(v-center)<.46)}
function cornerBlocked(x,z,h,bodyHeight,vehicle=false){
 if(h<-.36||h>executive.roof||x>hayvenhurstRoad.centerX-8/metre)return false;
 const [u,v]=localPoint(x,z);
 if(outside(u,v))return false;
 if(h<executive.roof&&inside(u,v,northwest))return true;
 if(h<professional.roof){
  const upper=h+bodyHeight>3.63;
  if(inside(u,v,upper?southwest:lobby))return true;
  if(columns.some(([cx,cz])=>Math.abs(u-cx)<.49&&Math.abs(v-cz)<.49))return true;
 }
 if(vehicle)return false;
 if(h<.53&&inRaisedBed(u,v)||h<.29&&inside(u,v,plinth)||pylonFins.some(f=>onFin(u,v,f)>Math.max(0,h)))return true;
 return palms.some(p=>h<p.h&&near(u,v,p,.21))||gardens.some(p=>h<p.h&&near(u,v,p,.18));
}
export const cornersGroundBlocked=(x,z,h=0)=>cornerBlocked(x,z,h,1.64);
export const cornersVehicleBlocked=(x,z,h=0,bodyHeight=1.55)=>cornerBlocked(x,z,h,bodyHeight,true);
export function cornersFlightHeight(x,z,{vehicle=false}={}){
 if(x>hayvenhurstRoad.centerX-8/metre)return undefined;
 const [u,v]=localPoint(x,z);if(outside(u,v))return undefined;
 let top=!vehicle&&inRaisedBed(u,v)?.52:0;
 for(const b of hayvenhurstCorners.buildings)if(inside(u,v,b.footprint))top=b.roof;
 if(vehicle)return top||undefined;
 if(inside(u,v,plinth))top=Math.max(top,.27);
 for(const f of pylonFins)top=Math.max(top,onFin(u,v,f));
 for(const p of palms)if(near(u,v,p,p.r))top=Math.max(top,p.h+.32);
 for(const p of gardens)if(near(u,v,p,p.r))top=Math.max(top,p.h);
 return top||undefined;
}
