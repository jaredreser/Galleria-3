import {streetJoinHeight} from './road-grid.mjs';
import {valleyBounds,balboaX,vanNuysX,vanNuysVenturaX,victoryZ,shermanZ,burbankZ,airportHayvenhurstX,hayvenhurstTurn as turn,tunnel} from './valley-grid.mjs';
import {freewayVehiclePassages,freewayDeck,freewayPassageCeiling,westShift} from './freeway-plan.mjs';
import {riverCenterZ,riverHalfWidth,pointNearRiver} from './regional-roads-plan.mjs';
import {vanNuysAirport,airportPoint} from './van-nuys-airport-plan.mjs';
import {roundStreetPath,onStreetSurface,streetSurface} from './street-geometry.mjs';

// Eight named streets. Everything else on the ground is a short access
// drive to an attraction, a car park, or the stunt ramp.
const freeze=Object.freeze,M=.31,clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const point=p=>freeze([...p]);
const road=(id,name,points,halfWidth=18,radius)=>freeze({id,name,halfWidth,controlPoints:freeze(points.map(point)),points:freeze(roundStreetPath(points,halfWidth,radius).map(point)),height:0});
// Place the eight main streets on one street graph. Hayvenhurst turns west
// before the dam, then resumes at Victory by the airport. The cut and cover
// section of Sherman Way has its own lower surface under the runway.
const [w,n,e,s]=valleyBounds,airportGate=airportPoint(501,-1030);
export const regionalAccessRoads=freeze([
 road('balboa','Balboa Boulevard',[[balboaX,n],[balboaX,535],[-1460,700],[-1525,960],[-1540,1180]],30),
 road('hayvenhurst-north','Hayvenhurst Avenue',[[airportHayvenhurstX,victoryZ],[airportHayvenhurstX,n]],23),
 road('hayvenhurst-south','Hayvenhurst Avenue',[[turn.x,195],[turn.x,turn.z],[balboaX,turn.z]],turn.halfWidth,turn.radius),
 road('van-nuys','Van Nuys Boulevard',[[vanNuysX,n],[vanNuysX,-300],[1115,-185],[1200,-112],[1445,12],[1545,112],[vanNuysVenturaX,183],[vanNuysVenturaX,1002]],32),
 road('burbank','Burbank Boulevard',[[w,-1420],[-1320,-1420],[-1060,-1350],[-890,-1400],[-660,-1400],[-535,burbankZ],[e,burbankZ]],26),
 road('victory','Victory Boulevard',[[w,victoryZ],[e,victoryZ]],31),
 road('sherman-west','Sherman Way',[[w,shermanZ],[tunnel.west,shermanZ]],29),
 road('sherman-east','Sherman Way',[[tunnel.east,shermanZ],[1320,shermanZ]],29),
 road('airport-approach','Van Nuys Airport approach',[airportGate,vanNuysAirport.driveRoute[1]],16),
 road('flyaway-entry','FlyAway entrance',[[-177,shermanZ],[-177,-2977],[-198,-2977]],13),
 road('fashion-north','Fashion Square entrance',[[1830,burbankZ],[1830,-1265]],16),
 road('fashion-south','Fashion Square parking',[[vanNuysX,-555],[1320,-555],[1382,-540]],14),
 road('dam-runup','Sepulveda Dam service drive',[[-870,87],[-870,-892]],15)
]);
const rect=b=>freeze([...b]);
// Burbank crosses an angled reach near the dam. The north/south
// bridges use channel elevations at both ends of their curbs.
function verticalRiverSpan(x,half){
 const a=riverCenterZ(x-half-2),b=riverCenterZ(x+half+2);
 return [x-half-2,Math.min(a,b)-riverHalfWidth-6,x+half+2,Math.max(a,b)+riverHalfWidth+6];
}
export const regionalRiverBridges=freeze([
 freeze({id:'basin-connector-bridge',name:'Burbank bridge',road:'burbank',axis:'x',bounds:rect([-780,-1428,-703,-1372]),height:0}),
 ...[['balboa-river-bridge','Balboa bridge','balboa',balboaX,30],
     ['van-nuys-bridge','Van Nuys bridge','van-nuys',vanNuysX,32]].map(([id,name,road,x,half])=>
  freeze({id,name,road,axis:'z',bounds:rect(verticalRiverSpan(x,half)),height:0}))
]);
const inside=(x,z,[w,n,e,s],margin=0)=>x>=w-margin&&x<=e+margin&&z>=n-margin&&z<=s+margin;
const roadData=regionalAccessRoads.map(r=>({road:r,segments:r.controlPoints.slice(1).map((b,i)=>{
 const a=r.controlPoints[i],dx=b[0]-a[0],dz=b[1]-a[1];return {a,b,dx,dz,d2:dx*dx+dz*dz};
})}));
function nearest(x,z,{segments}){
 let distance=Infinity;
 for(const {a,dx,dz,d2} of segments){
  const t=clamp(((x-a[0])*dx+(z-a[1])*dz)/d2,0,1);
  distance=Math.min(distance,Math.hypot(x-a[0]-dx*t,z-a[1]-dz*t));
 }
 return distance;
}
// Frequent wheel, foot and flight probes need only the roads close to them.
// Preserve the original road order at junctions, including curved sections.
const cells=new Map(),binSize=160,padding=24,empty=freeze([]);
const bin=(x,z)=>x+z*128;
for(const road of regionalAccessRoads){
 const [w,n,e,s]=streetSurface(road).bounds;
 for(let x=Math.floor((w-padding)/binSize);x<=Math.floor((e+padding)/binSize);x++)
  for(let z=Math.floor((n-padding)/binSize);z<=Math.floor((s+padding)/binSize);z++){
   const key=bin(x,z);
   if(!cells.has(key))cells.set(key,[]);
   cells.get(key).push(road);
  }
}
export function regionalAccessRoadAt(x,z,margin=0){
 const roads=margin>padding?regionalAccessRoads:cells.get(bin(Math.floor(x/binSize),Math.floor(z/binSize)))??empty;
 for(const road of roads)if(onStreetSurface(road,x,z,margin))return road;
 return null;
}
// Keep the established broad planting reservation while actual support uses
// the same flat-ended, curved outline as the pavement.
export const regionalAccessReservedAt=(x,z,margin=0)=>roadData.some(data=>nearest(x,z,data)<=data.road.halfWidth+margin)||!!regionalAccessRoadAt(x,z,margin)||regionalRiverBridges.some(b=>inside(x,z,b.bounds,margin));
const railHalf=.16/M;
export const regionalAccessSolids=freeze(regionalRiverBridges.flatMap(b=>{
 const [w,n,e,s]=b.bounds,rails=b.axis==='x'?[[w,n+.6-railHalf,e,n+.6+railHalf],[w,s-.6-railHalf,e,s-.6+railHalf]]:
  [[w+.6-railHalf,n,w+.6+railHalf,s],[e-.6-railHalf,n,e-.6+railHalf,s]];
 return rails.map((bounds,i)=>freeze({id:b.id+'-rail-'+i,bounds:rect(bounds),base:0,height:1.1}));
}));
export function regionalAccessHeight(x,z,previous,{vehicle=false,bodyHeight=1.64}={}){
 if(!Number.isFinite(previous))return undefined;
 for(const rail of vehicle?[]:regionalAccessSolids)if(inside(x,z,rail.bounds,.12/M)&&previous<rail.height-.25&&previous+bodyHeight>rail.base)return null;
 const bridge=regionalRiverBridges.find(b=>inside(x,z,b.bounds));
 if(!bridge&&!regionalAccessRoadAt(x,z))return undefined;
 if(Math.abs(previous)>(vehicle?.56:.46))return undefined;
 // No access strip can override the main freeway's retaining walls. The
 // physical portal is slightly inset from its frame and uses one ceiling.
 const local=x-westShift(z);
 if(z>=freewayDeck.north&&z<=freewayDeck.south&&local>=freewayDeck.west&&local<=freewayDeck.east){
  const passage=freewayVehiclePassages.find(p=>Math.abs(z-p.z)<p.halfWidth-.65);
  if(!passage||bodyHeight+.05>freewayPassageCeiling(x,z))return null;
 }
 // Only actual spans carry a street across the channel.
 if(!bridge&&pointNearRiver(x,z))return undefined;
 return bridge?0:streetJoinHeight(x,z);
}
export function regionalAccessSolidHeight(x,z,{vehicle=false}={}){
 let top=regionalAccessRoadAt(x,z)||regionalRiverBridges.some(b=>inside(x,z,b.bounds))?0:undefined;
 for(const rail of vehicle?[]:regionalAccessSolids)if(inside(x,z,rail.bounds))top=Math.max(top??0,rail.height);
 return top;
}
export const regionalAccessCeiling=(x,z)=>freewayPassageCeiling(x,z);
const [burbank,balboa,vanNuys]=regionalRiverBridges.map(b=>{
 const [w,n,e,s]=b.bounds,p=b.axis==='x'?[e+18,(n+s)/2]:[(w+e)/2,s+18],target=b.axis==='x'?[w,(n+s)/2]:[(w+e)/2,n];
 return freeze({id:b.id,name:b.name,p:point(p),target:point(target),height:0,level:0,pitch:.06,fov:70,outdoor:true,regional:true,shared:true});
});

// Saved links to removed crossings open on the corresponding river bank.
// Keep the IDs and their order without adding roads or new directory pins.
const riverView=(id,name,x,side=1)=>{
 const z=riverCenterZ(x);
 return freeze({...burbank,id,name,p:point([x,z+side*65]),target:point([x+64,z-side*11])});
};
export const regionalAccessStops=freeze([
 burbank,riverView('castle-river-bridge','River at Castle Park',185),
 riverView('east-valley-river-bridge','East Valley river bank',741,-1),
 balboa,vanNuys,riverView('fulton-bridge','River bend east of the park',1832),
 riverView('riverside-bridge','River at Fashion Square',1394,-1),
 riverView('white-oak-bridge','West Valley river bank',-1622)
]);
