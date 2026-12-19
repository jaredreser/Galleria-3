import {tunnelHeight} from './valley-grid.mjs';
import {parkFloor,velodrome,recreationCenter} from './valley-recreation-plan.mjs';
// Coordinates share the original .31 m tracing grid. Heights are metres.
// +v is the street-facing wall. Lots, facade directions, visitor views and
// collision all follow the same plan, including after an era change.
// Placement and architectural sources are in tools/reference/valley.
import {valleyBlocks} from './valley-blocks.mjs';
const sides={S:[1,0],E:[0,1],N:[-1,0],W:[0,-1]};
export function valleyPoint({x,z,face='S'},u,v){
 const [c,s]=sides[face];
 return [x+c*u+s*v,z-s*u+c*v];
}
export function valleyRect(site,u,v,w,d){
 const [x,z]=valleyPoint(site,u,v),ew=site.face==='E'||site.face==='W',a=(ew?d:w)/2,b=(ew?w:d)/2;
 return [x-a,z-b,x+a,z+b];
}
function site(id,name,kind,x,z,face,w,d,h,apron,extra={}){
 const o={id,name,kind,x,z,face,w,d,h,apron,...extra};
 o.bounds=valleyRect(o,0,0,w,d);
 o.lot=valleyRect(o,0,apron/2,w+(o.pad??6)*2,d+apron);
 return o;
}
const makeStop=(id,name,p,target,pitch=.06,fov=65)=>({id,name,p,target,pitch,fov,level:0,height:0,outdoor:true,regional:true,shared:true});
export const valleyLandmarks=[
 // Balboa Boulevard and the western bank of the flood-control basin.
 site('encino-cleaners','Ventura cleaners','tile',-2295,280,'S',48,44,4.4,46),
 site('station-83','Fire Station 83','fire',-1954,-210,'E',98,68,5.9,38),
 site('dwp-130','DWP Station 130','utility',-1754,-118,'W',68,70,6.7,28),
 site('balboa-golf','Balboa & Encino Golf Courses','club',-1590,-1742,'S',110,65,4.7,68),
 site('encino-velodrome','Encino Velodrome','track',velodrome.x,velodrome.z,'S',335,207,0,0),
 site('birmingham-high','Birmingham High School','school',-2085,-3300,'S',294,104,7.6,102),
 site('alta-dena','Alta Dena Market','market',-1616,-3622,'S',91,80,4.8,28),
 site('balboa-donuts','Balboa Donuts','donuts',-1764,-4062,'W',64,52,4,28),
 site('balboa-service','Balboa Service','service',-1955,-4358,'E',89,51,4.6,46),
 // Victory, Woodley and the airport.
 site('woodley-lakes','Woodley Lakes Golf Course','club',-903,-2940,'E',94,54,4.5,64),
 site('japanese-garden','The Japanese Garden','tea',-552,-2788,'S',53,37,3.4,0,{roof:5.1}),
 site('tillman','Tillman Water Reclamation Plant','tillman',-431,-2948,'S',162,78,11.2,0),
 site('flyaway','Van Nuys FlyAway','bus',-356,-4442,'E',146,86,5.6,114),
 site('beeps','Beeps','beeps',-87,-4235,'S',72,54,4.1,28),
 site('sherman-muffler','Sherman Way muffler shop','muffler',298,-4048,'N',163,76,5.8,33),
 site('fickett-towers','Fickett Towers','highrise',976,-4242,'S',158,70,32.8,23),
 site('masonic-center','Van Nuys Masonic Center','masonic',1003,-4044,'N',124,96,7.6,25),
 site('church-on-the-way','The Church On The Way','church',1896,-4267,'S',163,110,10.4,28),
 site('valley-presbyterian','Valley Presbyterian Hospital','round',827,-3725,'S',258,158,25.5,92),
 site('sepulveda-drive-in','Sepulveda Drive-In','screen',128,-2535,'E',256,16,17,315,{pad:0}),
 // Van Nuys Boulevard, Sherman Way to the downtown shopping district.
 site('wagon','Van Nuys wagon stand','wagon',1746,-4050,'W',77,55,5,26),
 site('firestone','Firestone','tires',1767,-3430,'W',147,81,5.8,34),
 site('van-nuys-bank','Bank of America','bank',1541,-3436,'E',113,94,8.6,33),
 site('fox-van-nuys','Fox Van Nuys','fox',1564,-3217,'E',94,101,9.7,13),
 site('victory-liquor','Victory Liquor','liquor',1919,-3215,'S',107,95,5.3,25),
 site('harts','Hart’s Jewelers','heart',1740,-3000,'W',88,73,5.2,11),
 site('rexall','Rexall corner','streamline',1579,-2994,'E',115,76,7.1,8),
 site('van-nuys-post','Van Nuys Post Office','post',1394,-2967,'S',163,92,7.2,30),
 site('van-nuys-city-hall','Van Nuys City Hall','hall',1825,-2745,'W',124,88,32.8,78),
 site('van-nuys-court','Van Nuys Courthouse','court',1968,-2712,'W',184,83,25.7,18),
 site('van-nuys-high','Van Nuys High School','school',881,-2985,'N',288,116,10.4,30),
 site('law-dogs','Law Dogs','dogs',1579,-2642,'E',52,42,3.6,27),
 // Auto Row and the Sherman Oaks stretch of the boulevard.
 site('pollard-chevrolet','Van Nuys Auto Row','chevy',1472,-2376,'E',145,118,6.5,96),
 site('bills-burgers','Bill’s Burgers','burgers',1017,-2295,'S',42,37,3.5,18,{roof:4.7}),
 site('iceland','Iceland Ice Skating Center','ice',1895,-2401,'W',186,193,7.1,82),
 site('van-nuys-motors','Van Nuys Motors','dealer',1844,-2022,'W',214,125,7.6,84),
 site('van-nuys-imports','Van Nuys Imports','dealer',1460,-1933,'E',201,116,6.5,104),
 site('van-nuys-wash','Van Nuys Car Wash','wash',1799,-1590,'W',124,103,5.3,47),
 site('sherman-oaks-hospital','Sherman Oaks Hospital','hospital',1494,-1094,'E',159,147,17.6,58),
 site('sherman-oaks-park','Van Nuys Sherman Oaks Park','park',recreationCenter.x,recreationCenter.z,'S',201,596,0,0),
 site('lamplighter','Lamplighter Coffee Shop','diner',1549,-914,'E',74,80,4.3,38),
 site('sherman-oaks-cinema','Sherman Oaks Cinema I & II','cinema',1797,299,'W',134,137,8.2,35)
];
// Keep the passage, roof and visual canopy together when moving the wash.
// Horizontal values are relative to the storefront. Heights are in metres.
export const washBay=Object.freeze({u:29,v:-3,width:63,depth:98,bottom:4.54,top:4.91});
const wash=valleyLandmarks.find(o=>o.kind==='wash');
const [washW,washN,washE,washS]=valleyRect(wash,washBay.u,washBay.v,washBay.width,washBay.depth);
const insideWash=(x,z)=>x>=washW&&x<=washE&&z>=washN&&z<=washS;
// Residential and commercial frontages. Addresses for these are illustrative.
export const valleyLots=[...valleyLandmarks,...valleyBlocks.map((b,i)=>site('frontage-'+i,'',...b))];

const views=[
 ['station-83',[-1832,-205],.073,58],['balboa-donuts',[-1850,-4107]],['birmingham-high',[-2034,-3117]],
 ['balboa-golf',[-1511,-1648],.072,65,[-1592,-1734]],['encino-velodrome',[-2225,-2046],-.079,73,[-2152,-2127]],
 ['woodley-lakes',[-899,-2705],-.064,60,[-955,-2751]],['japanese-garden',[-595,-2590],.025,56,[-570,-2765]],
 ['tillman',[-477,-2808],.086,66],['flyaway',[-219,-4404],.071,55,[-305,-4440]],['beeps',[-146,-4137],.112,65],
 ['sherman-muffler',[380,-4148]],['fickett-towers',[826,-4118],.258,63],
 ['valley-presbyterian',[819,-3516],.129,62],['sepulveda-drive-in',[497,-2591],.064],
 ['fox-van-nuys',[1683,-3150],.165],['firestone',[1649,-3346]],['harts',[1662,-3054]],
 ['van-nuys-city-hall',[1632,-2784],.208,61],['law-dogs',[1652,-2690]],
 ['pollard-chevrolet',[1664,-2291]],['bills-burgers',[1056,-2237]],['iceland',[1694,-2513],.08,60,[1810,-2404]],
 ['van-nuys-wash',[1652,-1509]],['sherman-oaks-hospital',[1652,-1138],.15,66],
 ['sherman-oaks-park',[1777,-951],.018,61,[1784,-1090]],['lamplighter',[1651,-864]],['sherman-oaks-cinema',[1659,219],.064]
];
export const valleyStops=[
 {...makeStop('sherman-tunnel','Sherman Way runway tunnel',[-1015,-4139],[-657,-4141],-.022,61),height:tunnelHeight(-1015)},
 ...views.map(([id,p,pitch,fov,look])=>{
  const {name,x,z}=valleyLandmarks.find(l=>l.id===id);
  return {...makeStop(id,name,p,look??[x,z],pitch,fov),height:parkFloor(...p)??0};
 })
];
export function valleyName(site,era){
 if(era!=='brick'){
  if(site.id==='sepulveda-drive-in')return 'Former Sepulveda Drive-In';
  if(site.id==='fox-van-nuys')return 'Fox Building';
 }
 if(era==='modern'&&site.id==='sherman-oaks-cinema')return 'Former Sherman Oaks Cinema';
 return site.name;
}

// One spatial lookup per footprint probe, independent of neighborhood density.
// The park, track, lanes through the wash and the garden remain traversable.
const cells=new Map(),CELL=160,key=(a,b)=>a+64*b;
export const valleySolids=[];
function occupy(bounds,h,id,disc=false){
 const [w,n,e,s]=bounds,part={bounds,h,id,disc};
 valleySolids.push(part);
 for(let i=Math.floor(w/CELL);i<=Math.floor(e/CELL);i++)
  for(let j=Math.floor(n/CELL);j<=Math.floor(s/CELL);j++){
   const k=key(i,j);let bucket=cells.get(k);if(!bucket)cells.set(k,bucket=[]);
   bucket.push(part);
  }
}
for(const o of valleyLots){
 const rect=(u,v,w,d,h,disc)=>occupy(valleyRect(o,u,v,w,d),h,o.id,disc);
 if(o.kind==='round'){
  rect(0,-39,248,80,9.5);rect(-59,17,106,106,11,true);rect(55,15,124,124,25.5,true);
 }else if(o.kind==='hall'){
  rect(0,0,124,88,8.5);rect(0,-4,79,72,29);rect(0,-4,58,55,32.8);
 }else if(o.kind==='wash'){
  rect(-31,0,62,o.d,o.h);rect(58,0,8,o.d,4.5);
 }else if(o.kind==='track'){
  rect(0,-108,40,15,2.75);
 }else if(o.kind==='park'){
  rect(-12,-230,104,68,5.6);
 }else if(o.h>0)occupy(o.bounds,o.roof??o.h,o.id);
}
occupy([-1433.15,-2487.5,-1418.85,-2480.5],3.4,'boat-rental');
// Parked scenery uses marked stalls, well away from the main travel
// lanes, camera positions, loading zones and the truck in the back row.
export const retailStalls=[
 [587,-1724,8],[673,-1791,2],[673,-1781,5],
 [430,-1387,5],[430,-1368,2],[430,-1349,1],[430,-1292,7],
 [338,-1559,5],[338,-1540,3]
];
for(const [x,z,i] of retailStalls)occupy([x-7.4,z-3,x+7.4,z+3],i%4?1.41:1.61,'parking-stall');
// The parked FlyAway coach, including its roof.
occupy([-274.3,-4486.3,-265.7,-4441.7],3.24,'airport-coach');
function buildingAt(x,z,modern=false){
 const bucket=cells.get(key(Math.floor(x/CELL),Math.floor(z/CELL)));
 if(!bucket)return;
 let top;
 for(const {bounds:[w,n,e,s],h,disc,id} of bucket){
  if(x<w||x>e||z<n||z>s||disc&&Math.hypot(x-(e+w)*.5,z-(s+n)*.5)>(e-w)*.5)continue;
  const y=modern&&id==='flyaway'?8:h;
  top=top===undefined?y:Math.max(y,top);
 }
 return top;
}
export function valleyRoof(x,z,modern=false){
 const h=buildingAt(x,z,modern);
 if(h!==undefined)return h;
 if(insideWash(x,z))return washBay.top;
 return parkFloor(x,z,true);
}
export function valleyHeight(x,z,previous,modern=false,vehicle=false,bodyHeight=1.64){
 const roof=buildingAt(x,z,modern);
 if(roof!==undefined)return Math.abs(previous-roof)<.34?roof:null;
 // Clear passage inside the actual wash bay, with a separate flight roof.
 if(insideWash(x,z)){
  if(Math.abs(previous-washBay.top)<.34)return washBay.top;
  if(previous+bodyHeight>washBay.bottom-.07)return null;
 }
 const ground=parkFloor(x,z,vehicle);
 if(ground!==undefined)return ground===null||Math.abs(ground-previous)>(vehicle?.57:.46)?null:ground;
}
