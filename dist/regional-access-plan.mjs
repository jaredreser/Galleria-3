import {valleyBounds,balboaX,vanNuysX,victoryZ,shermanZ,burbankZ,airportHayvenhurstX,tunnel} from './valley-grid.mjs';
import {freewayVehiclePassages,freewayDeck,freewayPassageCeiling,westShift} from './freeway-plan.mjs';
import {riverCenterZ,riverHalfWidth,pointNearRiver} from './regional-roads-plan.mjs';
import {sepulvedaCenterX,venturaCenterZ} from './road-grid.mjs';
import {vanNuysAirport,airportPoint} from './van-nuys-airport-plan.mjs';
import {roundStreetPath,onStreetSurface,streetSurface} from './street-geometry.mjs';

// Extra roads join existing streets on both ends. These are gameplay links in
// the compressed district, not claims about historical street alignments.
const freeze=Object.freeze,M=.31,clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const point=p=>freeze([...p]);
const road=(id,name,points,halfWidth=18)=>freeze({id,name,halfWidth,controlPoints:freeze(points.map(point)),points:freeze(roundStreetPath(points,halfWidth).map(point)),height:0});
// Place the eight main streets on one street graph. Hayvenhurst stops
// at the basin, then resumes at Victory by the airport. The cut and cover
// section of Sherman Way has its own lower surface under the runway.
const [w,n,e,s]=valleyBounds,airportGate=airportPoint(501,-1030);
export const regionalAccessRoads=freeze([
 road('balboa','Balboa Boulevard',[[balboaX,n],[balboaX,415],[-1980,605],[-2090,815],[-2150,1195],[-2240,s]],30),
 road('hayvenhurst-north','Hayvenhurst Avenue',[[airportHayvenhurstX,victoryZ],[airportHayvenhurstX,-4210],[-1290,-4370],[-1340,n]],23),
 road('hayvenhurst-south','Hayvenhurst Avenue',[[-1060,195],[-1060,-1350]],22),
 road('van-nuys','Van Nuys Boulevard',[[vanNuysX,n],[vanNuysX,640],[1625,920],[1577,1280]],32),
 road('burbank','Burbank Boulevard',[[w,-1650],[-1900,-1650],[-1730,-1620],[-1510,-1485],[-1320,-1420],[-1060,-1350],[-890,-1400],[-660,-1400],[-535,burbankZ],[e,burbankZ]],26),
 road('victory','Victory Boulevard',[[w,victoryZ],[e,victoryZ]],31),
 road('sherman-west','Sherman Way',[[w,shermanZ],[tunnel.west,shermanZ]],29),
 road('sherman-east','Sherman Way',[[tunnel.east,shermanZ],[e,shermanZ]],29),
 road('woodley-north','Woodley Avenue',[[-175,n],[-175,-3620],[-360,-3390],[-790,victoryZ]],18),
 road('woodley','Woodley Avenue',[[-790,victoryZ],[-790,-2300],[-765,-2050],[-765,-1810],[-520,burbankZ]],18),
 road('airport-approach','Van Nuys Airport approach',[airportGate,vanNuysAirport.driveRoute[1]],17),
 road('oxnard','Oxnard Street',[[501,-2240],[2649,-2240]],18),
 road('fulton','Fulton Avenue',[[2649,-2240],[2649,burbankZ],[2750,-1280],[2750,-402]],18),
 road('fulton-south','Fulton Avenue',[[2260,-402],[2260,venturaCenterZ(2260)]],18),
 road('fashion-north','Fashion Square north drive',[[vanNuysX,-1265],[2750,-1265]],16),
 road('riverside','Riverside Drive',[[vanNuysX,-125],[1732,-123],[1760,-192],[1760,-525],[1818,-552],[1882,-552],[1945,-402],[e,-402]],18),
 road('vanowen','Vanowen Street',[[w,-3530],[airportHayvenhurstX,-3530]],19),
 road('vanowen-east','Vanowen Street',[[-250,-3530],[e,-3530]],19),
 road('kester','Kester Avenue',[[1160,n],[1160,-225],[1160,320]],18),
 road('castle-river-link','Castle Park west river bridge',[[35,-415],[35,burbankZ]]),
 road('east-valley-link','East Valley river bridge',[[501,-415],[935,-415],[1160,-345],[vanNuysX,-125]]),
 road('north-neighborhood-underpass','Recreation access',[[-1060,-415],[501,-415]]),
 road('south-neighborhood-underpass','South neighborhood',[[-1060,1100],[sepulvedaCenterX(1100),1100]]),
 road('dam-runup','Sepulveda Dam service drive',[[-870,340],[-870,-892]],15),
 road('moorpark','Moorpark Street',[[balboaX,25],[-1060,25],[-810,25],[-800,60],[-695,60]],15),
 road('haskell','Haskell Avenue',[[-1460,-3520],[-1460,n]],14),
 road('saticoy','Saticoy Street',[[w,-4450],[-1320,-4450]],17),
 road('civic-east','Sylmar Avenue',[[2040,-4500],[2040,-2240]],15),
 road('sylvan','Sylvan Street',[[1160,-2875],[2040,-2875]],14),
 road('woodman','Woodman Avenue',[[2520,n],[2520,victoryZ]],19),
 road('kittridge','Kittridge Street',[[501,-2580],[2040,-2580]],14),
 road('victory-north','Gilmore Street',[[1160,-3320],[2520,-3320]],14),
 road('valley-west','White Oak Avenue',[[-2300,-4470],[-2300,-155]],17),
 road('encino-lane','Magnolia Boulevard',[[w,-765],[-1670,-765],[-1380,-670],[-1060,-622]],15),
 road('encino-park','Addison Street',[[-2300,-486],[-1060,-486]],13),
 road('east-moorpark','Moorpark Street',[[830,135],[2750,135]],15),
 road('ranch','Tyrone Avenue',[[2470,135],[2470,venturaCenterZ(2470)]],13),
 road('cedros','Cedros Avenue',[[950,-415],[950,135]],13),
 road('willis','Willis Avenue',[[1350,-2240],[1350,-945]],13),
 road('valley-glen','Chandler Boulevard',[[501,-1310],[1660,-1310]],14),
 road('north-encino','White Oak neighborhood',[[-2300,-3860],[balboaX,-3860]],12),
 road('airport-west','Valerio Street',[[balboaX,-3790],[airportHayvenhurstX,-3790]],13),
 road('valley-industrial','Keswick Street',[[501,-4460],[2520,-4460]],14),
 road('moorpark-west','Moorpark Street',[[-2300,25],[balboaX,25]],15),
 // The lower hills have shorter blocks than the boulevard grid. North-to-
 // south order and winding approaches follow the TIGER/Line street traces.
 road('dickens','Dickens Street',[[831,938],[1132,895],[2813,895]],13),
 road('greenleaf','Greenleaf Street',[[827,1090],[1599,1090],[1710,1189],[2633,1189]],12),
 road('valley-vista','Valley Vista Boulevard',[[1209,1090],[1283,1115],[1420,1117],[1467,1216],[1577,1280],
  [1666,1388],[1770,1388],[2460,1388],[2633,1388],[2655,1464],[2813,1464]],14),
 road('kester-south','Kester Avenue',[[844,venturaCenterZ(844)],[831,938],[827,1090]],12),
 road('beverly-glen','Beverly Glen Boulevard',[[2290,venturaCenterZ(2290)],[2290,861],[2327,940],[2327,1149],[2320,1388],[2287,1486]],14),
 road('longridge','Longridge Avenue',[[2633,895],[2633,1388]],12),
 road('woodman-south','Woodman Avenue',[[2813,venturaCenterZ(2813)],[2813,1464]],14),
 road('bosque','Bosque Drive',[[-2013,668],[-1835,665],[-1715,695],[-1550,696],[-1396,730],[-1248,714.5],[-1060,714.5]],10),
 road('adlon','Adlon Road',[[-2131,1070],[-1863,1052],[-1721,1080],[-1621,1108],[-1450,1118]],13),
 road('empress','Empress Avenue',[[-1715,695],[-1702,913],[-1721,1080],[-1770,1352]],12)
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
 ...[['castle-river-bridge','Castle Park west bridge','castle-river-link',35,18],
     ['east-valley-river-bridge','Kester bridge','kester',1160,18],
     ['balboa-river-bridge','Balboa bridge','balboa',balboaX,30],
     ['van-nuys-bridge','Van Nuys bridge','van-nuys',vanNuysX,32],
     ['fulton-bridge','Fulton bridge','fulton-south',2260,18],
     ['riverside-bridge','Riverside bridge','riverside',1760,18],
     ['white-oak-bridge','White Oak bridge','valley-west',-2300,17]].map(([id,name,road,x,half])=>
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
 return 0;
}
export function regionalAccessSolidHeight(x,z,{vehicle=false}={}){
 let top=regionalAccessRoadAt(x,z)||regionalRiverBridges.some(b=>inside(x,z,b.bounds))?0:undefined;
 for(const rail of vehicle?[]:regionalAccessSolids)if(inside(x,z,rail.bounds))top=Math.max(top??0,rail.height);
 return top;
}
export const regionalAccessCeiling=(x,z)=>freewayPassageCeiling(x,z);
export const regionalAccessStops=freeze(regionalRiverBridges.map(b=>{
 const [w,n,e,s]=b.bounds,p=b.axis==='x'?[e+18,(n+s)/2]:[(w+e)/2,s+18],target=b.axis==='x'?[w,(n+s)/2]:[(w+e)/2,n];
 return freeze({id:b.id,name:b.name,p:point(p),target:point(target),height:0,level:0,pitch:.06,fov:70,outdoor:true,regional:true,shared:true});
}));
