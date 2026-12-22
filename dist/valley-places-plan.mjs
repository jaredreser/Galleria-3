import {plazaSolids} from './financial-plaza-plan.mjs';
import {vanNuysVenturaX,tunnelHeight} from './valley-grid.mjs';
import {northRetailSites} from './north-retail-plan.mjs';
import {worldDamage} from './world-damage.mjs';
import {venturaCenterZ,onBoulevard} from './road-grid.mjs';
import {regionalAccessHeight} from './regional-access-plan.mjs';
import {parkFloor,velodrome,recreationCenter,rangeSolids,gardenSign} from './valley-recreation-plan.mjs';
// Coordinates share the original .31 m tracing grid. Heights are metres.
// +v is the street-facing wall. Lots, facade directions, visitor views and
// collision all follow the same plan, including after an era change.
// Placement and architectural sources are in tools/reference/valley.
import {addValleyFootprint} from './valley-additions-plan.mjs';
import {burgerLot,burgerFootprint} from './in-n-out-plan.mjs';
import {balboaFootprint,nearRush} from './balboa-stops-plan.mjs';
import {cornerSolids} from './corner-fixtures-plan.mjs';
import {insideVanNuysMarket} from './van-nuys-market-plan.mjs';
import {cornerSites,cornerViews} from './valley-corners-plan.mjs';
import {valleyBlocks} from './valley-blocks.mjs';
const sides={S:[1,0],E:[0,1],N:[-1,0],W:[0,-1]};
export function valleyPoint({x,z,face='S',yaw},u,v){
 const [c,s]=yaw?[Math.cos(yaw),Math.sin(yaw)]:sides[face];
 return [x+c*u+s*v,z-s*u+c*v];
}
export function valleyRect(site,u,v,w,d){
 const [x,z]=valleyPoint(site,u,v);
 if(site.yaw){
  const c=Math.abs(Math.cos(site.yaw)),s=Math.abs(Math.sin(site.yaw));
  const a=(w*c+d*s)*.5,b=(w*s+d*c)*.5;
  return [x-a,z-b,x+a,z+b];
 }
 const ew=site.face==='E'||site.face==='W',a=(ew?d:w)/2,b=(ew?w:d)/2;
 return [x-a,z-b,x+a,z+b];
}
function site(id,name,kind,x,z,face,w,d,h,apron,extra={}){
 const o={id,name,kind,x,z,face,w,d,h,apron,...extra};
 o.bounds=valleyRect(o,0,0,w,d);
 o.lot=o.yard?valleyRect(o,...o.yard):valleyRect(o,0,apron/2,w+(o.pad??6)*2,d+apron);
 return o;
}
// Burbank blends into the lowered pavement at the Sepulveda intersection.
const streetLevel=p=>onBoulevard(...p)?-.11:(regionalAccessHeight(...p,0)??0);
const makeStop=(id,name,p,target,pitch=.06,fov=65)=>({id,name,p,target,pitch,fov,level:0,height:parkFloor(...p)??streetLevel(p),outdoor:true,regional:true,shared:true});
export const valleyLandmarks=[
 // Balboa Boulevard. The airfield side of the basin opens onto Victory.
 site('station-83','Fire Station 83','fire',-1524,-210,'E',98,68,5.9,38),
 site('dwp-130','DWP Station 130','utility',-1324,-118,'W',68,70,6.7,28),
 site('balboa-golf','Balboa Driving Range','range',-1220,-1553,'S',147,136,8.9,13,{pad:3}),
 site('encino-velodrome','Encino Velodrome','track',velodrome.x,velodrome.z,'S',335,207,0,0),
 site('birmingham-high','Birmingham High School','school',-1610,-2431,'S',294,104,7.6,102,{pad:4}),
 site('alta-dena','Alta Dena Market','market',-1271,-2436,'E',91,52,4.8,20,{pad:3}),
 site('balboa-donuts','Balboa Donuts','donuts',-1127,-2621,'W',64,52,4,19),
 site('balboa-service','Balboa Service','service',-1320,-3016,'W',89,51,4.6,39),
 // Victory, the airport and Sherman Way.
 site('woodley-lakes','Woodley Lakes Golf Course','club',-833,-2110,'N',94,54,4.5,64),
 site('japanese-garden','The Japanese Garden','tea',-552,-2068,'S',53,37,3.4,0,{roof:5.1}),
 site('tillman','Tillman Water Reclamation Plant','tillman',-425,-2149,'S',162,78,11.2,0),
 site('flyaway','Van Nuys FlyAway','bus',-356,-2977,'E',146,86,5.6,114),
 site('beeps','Beeps','beeps',-109,-2785,'S',72,54,4.1,28),
 site('sherman-muffler','Sherman Way muffler shop','muffler',652,-2802,'S',163,76,5.8,33),
 site('fickett-towers','Fickett Towers','highrise',953,-2792,'S',158,70,32.8,23),
 site('masonic-center','Van Nuys Masonic Center','masonic',872,-2594,'N',124,96,7.6,25),
 site('church-on-the-way','The Church On The Way','church',1294,-2576,'N',163,104,10.4,25),
 site('valley-presbyterian','Valley Presbyterian Hospital','round',721,-2504,'W',258,158,25.5,92),
 site('sepulveda-drive-in','Sepulveda Drive-In','screen',164,-2468,'E',206,16,17,174,{pad:0}),
 // Van Nuys Boulevard, Sherman Way to the downtown shopping district.
 site('wagon','Arby’s Covered Wagon','wagon',1166,-2568,'W',77,55,5,26),
 site('firestone','Firestone','tires',1189,-2453,'W',128,81,5.8,34),
 site('van-nuys-bank','Bank of America','bank',961,-2478,'E',113,94,8.6,33),
 site('fox-van-nuys','Fox Van Nuys','fox',984,-2347,'E',94,101,9.7,13),
 site('victory-liquor','Victory Liquor','liquor',1325,-2345,'S',107,95,5.3,25),
 site('harts','Hart’s Jewelers','heart',1160,-2130,'W',88,73,5.2,11),
 site('rexall','Rexall corner','streamline',918,-2156,'N',115,76,7.1,13,{pad:3}),
 site('van-nuys-post','Van Nuys Post Office','post',772,-2097,'N',163,92,7.2,30,{pad:2}),
 site('van-nuys-city-hall','Van Nuys City Hall','hall',1223,-1988,'W',124,88,32.8,60),
 site('van-nuys-court','Van Nuys Courthouse','court',1214,-1816,'W',145,83,25.7,44),
 site('van-nuys-high','Van Nuys High School','school',303,-2846,'S',284,116,10.4,30),
 site('law-dogs','Law Dogs','dogs',1014,-2006,'E',52,42,3.6,8,{pad:1}),
 // Auto Row and the Sherman Oaks stretch of the boulevard.
 site('pollard-chevrolet','Van Nuys Auto Row','chevy',908,-1926,'E',102,62,6.5,92,{pad:2}),
 site('bills-burgers','Bill’s Burgers','burgers',996,-1770,'E',42,37,3.5,18,{roof:4.7}),
 site('iceland','Iceland Ice Skating Center','ice',1231,-1237,'N',186,111,7.1,17),
 site('van-nuys-wash','Van Nuys Car Wash','wash',1212,-1597,'W',124,103,5.3,45),
 site('sherman-oaks-hospital','Sherman Oaks Hospital','hospital',919,-1127,'E',159,147,17.6,53),
 site('sherman-oaks-park','Van Nuys Sherman Oaks Park','park',recreationCenter.x,recreationCenter.z,'S',201,596,0,0),
 site('lamplighter','Lamplighter Coffee Shop','diner',969,-900,'E',74,80,4.3,38),
 // The theatre keeps its marquee on Van Nuys, across from Best Buy.
 site('sherman-oaks-cinema','Sherman Oaks Cinema I & II','cinema',1370,162,'E',134,137,8.2,35),
 site('sunkist','Sunkist Headquarters','sunkist',1848,-160,'N',169,98,14.1,24),
 site('sepulveda-garden','Sepulveda Garden Center','plots',-1241,-521,'W',242,248,0,0),
 site('encino-little-league','Encino Little League','diamond',-966,-552,'W',183,133,0,0),
 // West to east on Ventura. The clock, record store and newsstand wrap
 // one continuous party wall between La Reina and the southwest corner.
 site('sherman-theatre','Sherman Theatre','sherman',915,689,'N',92,80,8,11),
 site('la-frite','La Frite','frite',1066,515,'S',58,45,4.14,22),
 site('mels-drive-in','Mel’s Drive-In','mels',1096,705,'N',114,82,5.9,15),
 site('chamberlain','14724 Ventura · Chamberlain Tower','fins',758,464,'S',72,92,33,21),
 site('hamburger-hamlet','Hamburger Hamlet','hamlet',1465,350,'E',166,102,15.8,10),
 site('ventura-chevron','Chevron','chevron',1467,512,'S',109,124,5.6,6),
 site('sherman-oaks-newsstand','Sherman Oaks Newsstand','newsstand',1474,728,'N',94,88,5.7,8,{pad:3}),
 site('fidelity-federal','Fidelity Federal','mirror',1661,515,'S',116,130,14.8,11,{pad:3}),
 // The two original discovery windows retain their props on one frontage.
 site('ventura-windows','Valley Cleaners & Antiques','shops',858,463,'S',67,48,4.62,48,{pad:3}),
 site('beck-office','Beck Office Building','beck',1292,482,'S',201,119,8.2,27),
 site('casa-vega','Casa Vega','vega',1948,542,'S',125,107,4.9,13),
 site('antonios','Antonio’s Pizzeria','pizza',1741,752,'N',92,78,4.58,22),
 site('ventura-colonial','13814 Ventura','colonial',1896,758,'N',185,83,6.3,17),
 site('sherman-court','4301 Van Nuys','court-yard',1460,879,'E',154,98,6.5,13),
 site('sherman-oaks-plaza','Sherman Oaks Plaza','plaza',983,-718,'E',131,87,23.4,20),
 // From Sherman Way through the civic district, and along Burbank.
 site('reseda-theater','Reseda Theater','reseda',-1660,-2807,'S',150,99,9.4,23),
 site('pacific-telephone','Pacific Telephone','telco',1186,-2332,'W',76,111,11.8,15),
 site('irelands-32','Ireland’s 32','pub',1363,-1522,'S',126,23,4.13,3),
 site('st-mary','St. Mary Byzantine Catholic Cathedral','domes',336,-1171,'E',87,111,9.5,58),
 // Encino frontage on Ventura and community facilities along Balboa.
 site('valley-beth-shalom','Valley Beth Shalom','temple',-540,348,'S',64,126,8.73,43),
 site('encino-tudor','17001 Ventura','tudor',-1726,383.8,'S',133,12,7.4,1,{roof:8.89}),
 site('home-savings','Home Savings and Loan','savings',-1626,670,'N',142,102,5.83,31),
 site('first-financial','First Financial Plaza','financial',-1298,595,'N',166,133,21.8,3,{yard:[7,0,154,133]}),
 site('balboa-sports','Balboa Sports Center','rec',-1653,-1539,'S',104,69,7.37,50),
 // North of Sherman Way. Fold Saticoy, Raymer, Cabrito and Roscoe
 // onto the existing approaches, keeping the runway corridor clear.
 site('hearts-coffee','Heart’s Coffee Shop','coffee',-1545,-2925,'E',118,72,4.18,51),
 site('aero-squadron','94th Aero Squadron','squadron',-1071,-2959,'W',185,76,4.8,61),
 site('van-nuys-brewery','Anheuser-Busch Brewery','brewery',-93,-2992,'S',119,141,18.4,36),
 site('sound-city','Sound City Studios','studio',333,-2996,'E',134,134,7.75,56),
 site('galpin-ford','Galpin Ford','galpin',650,-2964,'W',182,126,5.8,42),
 site('van-nuys-assembly','GM Van Nuys Assembly','factory',1279,-2910,'W',248,192,9.5,55),
 // The last few blocks of Victory and Burbank share the east edge
 // with the campus. Leave its lot, public path and stadium accessible.
 site('valley-plaza','Valley Plaza Tower','tower',1975,-2116,'N',97,99,37,31,{pad:4}),
 site('great-wall','The Great Wall of Los Angeles','mural',2020,-1829,'W',318,12,3.6,39,{pad:2}),
 site('circus-liquor','Circus Liquor','circus',1620,-1351,'N',145,84,4.4,51),
 site('van-nuys-library','Van Nuys Branch Library','branch',618,-2092,'N',131,88,7.38,58,{pad:4}),
 // Ventura runs uphill on the map. Set back the larger courtyards.
 // Both facades are scenery on the continuation of Ventura beyond the
 // barricades. Their directory cameras remain on the public boulevard.
 site('corbin-bowl','Corbin Bowl','bowl',-1885,549,'N',102,96,6.28,26,{scenic:true}),
 site('pink-cadillac','Pink Cadillac Building','cadillac-front',-1885,344,'S',110,64,10.45,14,{scenic:true}),
 site('encino-place','Encino Place','carousel',-722,380,'S',104,78,10.4,31,{pad:4}),
 site('valley-inn','The Valley Inn','inn',-222,645,'N',104,64,4.1,22),
 site('baxter-northup','Baxter Northup Music Co.','music',1282,723,'N',56,98,6.62,9,{pad:4}),
 site('in-n-out','In-N-Out Burger','in-n-out',1655,309,'W',64,82,6.72,0,{yard:burgerLot}),
 site('family-fun-arcade','Family Fun Arcade','family-arcade',-1544,-3037,'E',76,84,5.96,45,{pad:4}),
 site('comic-kid','Comic Kid','comic-shop',-1336,-2367,'W',60,56,5.96,25,{earlyOnly:true,pad:2}),
 ...cornerSites.map(({args})=>site(...args))
];
// Centre of the Muffler Man's support and the height of his boot plate.
export const mufflerStand=Object.freeze({u:67,v:51,deck:3.84});
// Keep the passage, roof and visual canopy together when moving the wash.
// Horizontal values are relative to the storefront. Heights are in metres.
export const washBay=Object.freeze({u:29,v:-3,width:63,depth:98,bottom:4.54,top:4.91});
const wash=valleyLandmarks.find(o=>o.kind==='wash');
const [washW,washN,washE,washS]=valleyRect(wash,washBay.u,washBay.v,washBay.width,washBay.depth);
// Reserve a clear driving lane between the two pump islands. Share the
// stations and roof extents with the mesh and flight routines.
export const chevronPlan=Object.freeze({
 service:[-11,-41,84,42,4.8],islands:[[-24,18],[20,18]],canopy:[-2,18,90,47],bottom:4.93,top:5.6
});
const familyFun=valleyLandmarks.find(o=>o.kind==='family-arcade');
export const nearBalboaRush=(x,z,y)=>nearRush(familyFun,x,z,y);
const chevron=valleyLandmarks.find(o=>o.kind==='chevron');
const [cw,cn,ce,cs]=valleyRect(chevron,...chevronPlan.canopy);
const insideChevron=(x,z)=>x>=cw&&x<=ce&&z>=cn&&z<=cs;
const insideWash=(x,z)=>x>=washW&&x<=washE&&z>=washN&&z<=washS;
// Residential and commercial frontages. Addresses for these are illustrative.
export const westScenery=valleyLandmarks.filter(o=>o.scenic);
export const valleyLots=[...valleyLandmarks.filter(o=>!o.scenic),...valleyBlocks.map((b,i)=>site('frontage-'+i,'',...b))];

const views=[
 ['station-83',[-1402,-205],.073,58],['balboa-donuts',[-1212,-2655],.09,54,[-1151,-2621]],['birmingham-high',[-1552,-2225],.089,48,[-1600,-2341]],
 ['balboa-golf',[-1144,-1414],.069,64,[-1214,-1497]],['encino-velodrome',[-1768,-2028],-.079,73,[-1695,-2109]],
 ['woodley-lakes',[-786,-1969],-.064,60,[-843,-2011]],['japanese-garden',[-595,-1870],.025,56,[-570,-2045]],
 ['tillman',[-441,-2264],.138,61,[-425,-2189]],['flyaway',[-205,-2939],.071,55,[-305,-2975]],['beeps',[-164,-2687],.121,65],
 ['sherman-muffler',[753,-2681],.154,29.5,[692,-2751]],['fickett-towers',[1042,-2666],.305,60,[953,-2757]],
 ['valley-presbyterian',[512,-2496],.129,62],['sepulveda-drive-in',[494,-2414],.067,54,[190,-2455]],
 ['fox-van-nuys',[1103,-2280],.165],['firestone',[1071,-2358]],['harts',[1082,-2184]],
 ['van-nuys-city-hall',[1058,-2027],.225,65],['law-dogs',[1097,-2028]],
 ['pollard-chevrolet',[1088,-1923],.069,48,[934,-1925]],['bills-burgers',[1054,-1809]],['iceland',[1054,-1291],.054,51,[1139,-1240]],
 ['van-nuys-wash',[1065,-1523]],['sherman-oaks-hospital',[1077,-1138],.15,66],
 ['sherman-oaks-park',[1197,-925],.018,61,[1204,-1064]],['lamplighter',[1096,-870],.084,57,[997,-900]],['sherman-oaks-cinema',[1559,135],.083,55,[1437,162]],
 ['sherman-theatre',[942,563],.084,55,[909,651]],['chamberlain',[805,629],.344,65,[759,486]],['la-frite',[1035,607],.093,47,[1066,542]],
 ['mels-drive-in',[1039,580],.081,62,[1093,664]],['hamburger-hamlet',[1566,442],.127,61,[1514,363]],
 ['sherman-oaks-newsstand',[1584,645],.085,66,[1504,707]],
 ['casa-vega',[1979,673],.094,65,[1931,595]],['sherman-oaks-plaza',[1091,-820],.252,63,[1026,-718]],
 ['reseda-theater',[-1623,-2678],.185,68,[-1657,-2755]],
 ['pacific-telephone',[1068,-2303],.143,61,[1137,-2334]],['irelands-32',[1326,-1457],.059,63,[1363,-1510]],
 ['st-mary',[506,-1174],.175,58,[393,-1171]],['valley-beth-shalom',[-561,506],.112,49,[-540,403]],
 ['sunkist',[1683,-225],.111,53,[1829,-181]],
 ['sepulveda-garden',[-1411,-584],.051,57,[-1268,-470]],
 ['encino-little-league',[-1075,-589],.052,67,[-957,-552]],
 ['home-savings',[-1605,551],.059,58,[-1617,617]],
 ['first-financial',[-1370,441],.195,53,[-1314,556]],['balboa-sports',[-1634,-1413],.104,58,[-1651,-1505]],
 ['hearts-coffee',[-1411,-2874],.1,61,[-1490,-2927]],
 ['aero-squadron',[-1199,-3013],.102,65,[-1116,-2961]],
 ['van-nuys-brewery',[-168,-2837],.22,66,[-91,-2966]],
 ['sound-city',[482,-3026],.097,60,[394,-2992]],
 ['galpin-ford',[496,-2891],.117,63,[591,-2963]],
 ['van-nuys-assembly',[1062,-2907],.12,65,[1184,-2910]],
 ['wagon',[1073,-2625],.141,64,[1131,-2569]],
 ['valley-plaza',[1858,-2253],.292,62,[1961,-2153]],
 ['great-wall',[1987,-1827],.016,78,[2017,-1815]],
 ['circus-liquor',[1525,-1501],.105,57,[1617,-1419]],
 ['van-nuys-library',[673,-2249],.082,56,[618,-2133]],
 ['corbin-bowl',[-1807,380],.132,38,[-1882,511]],
 ['pink-cadillac',[-1807,478],.116,40,[-1885,375]],
 ['encino-place',[-753,496],.103,53,[-725,419]],
 ['valley-inn',[-234,515],.097,58,[-221,612]],
 ['baxter-northup',[1240,600],.095,43,[1282,677]],
 ['in-n-out',[1556,332],.091,51,[1611,309]],
 ['family-fun-arcade',[-1426,-3014],.082,42,[-1502,-3037]],
 ['comic-kid',[-1424,-2346],.087,47,[-1364,-2367]],
 ...cornerViews
];
// Separate addresses on one existing courtyard. Both arrivals are on
// the public walkway. Their plan points are on the two different wings.
const court=valleyLandmarks.find(o=>o.kind==='carousel');
export const courtTenants=[
 {id:'cpk',name:'California Pizza Kitchen',label:'CPK',address:'Encino Place · upstairs on the west side',
  point:valleyPoint(court,-43,38),p:valleyPoint(court,-48,80),target:valleyPoint(court,-43,40),pitch:.273,fov:43},
 {id:'chin-chin',name:'Chin Chin',label:'Chin Chin',address:'Encino Place · ground floor on the east side',
  point:valleyPoint(court,43,38),p:valleyPoint(court,48,77),target:valleyPoint(court,43,40),pitch:.099,fov:39}
];
export const valleyStops=[
 makeStop('ventura-van-nuys','Ventura & Van Nuys',[vanNuysVenturaX-59,venturaCenterZ(vanNuysVenturaX)-.06*59+27],[1627,579],.094,68),
 {...makeStop('sherman-tunnel','Sherman Way runway tunnel',[-1015,-2689],[-657,-2691],-.022,61),height:tunnelHeight(-1015)},
 ...views.map(([id,p,pitch,fov,look])=>{
  const {name,x,z,earlyOnly}=valleyLandmarks.find(l=>l.id===id);
  const stop=makeStop(id,name,p,look??[x,z],pitch,fov);
  if(id==='toys-r-us')stop.eraOverrides={modern:{name:'Vallarta Supermarkets'}};
  if(id==='david-park')stop.eraOverrides={modern:{name:'Tony Yoo Tae Kwon Do'}};
  if(earlyOnly)stop.eraOverrides={modern:{name:'Balboa Boulevard'}};
  return stop;
 }),
 ...courtTenants.map(({id,name,p,target,pitch,fov})=>makeStop(id,name,p,target,pitch,fov))
];
export function valleyName(site,era){
 if(era==='modern'&&site.id==='toys-r-us')return 'Vallarta Supermarkets';
 if(era==='modern'&&site.id==='david-park')return 'Tony Yoo Tae Kwon Do';
 if(era==='modern'&&site.id==='van-nuys-assembly')return 'The Plant';
 if(era==='modern'&&site.id==='fidelity-federal')return 'California National Bank';
 if(era!=='brick'){
  if(site.id==='sherman-theatre')return 'Sherman Theatre site';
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
function occupy(bounds,h,id,disc=false,bottom=0,profile){
 const [w,n,e,s]=bounds,part={bounds,h,id,disc,bottom,profile};
 valleySolids.push(part);
 for(let i=Math.floor(w/CELL);i<=Math.floor(e/CELL);i++)
  for(let j=Math.floor(n/CELL);j<=Math.floor(s/CELL);j++){
   const k=key(i,j);let bucket=cells.get(k);if(!bucket)cells.set(k,bucket=[]);
   bucket.push(part);
  }
}
for(const o of valleyLots){
 const rect=(u,v,w,d,h,disc=false,bottom=0,profile)=>{
  // Use the box only for lookup on the diagonal recreation monument.
  // Test the real, thin local section before returning a hit.
  if(o.yaw){
   const c=Math.cos(o.yaw),s=Math.sin(o.yaw),sample=profile;
   profile=(x,z,modern)=>{
    const a=x-o.x,b=z-o.z;
    if(Math.abs(c*a-s*b-u)>w/2||Math.abs(s*a+c*b-v)>d/2)return;
    return sample?sample(x,z,modern):h;
   };
  }
  occupy(valleyRect(o,u,v,w,d),h,o.id,disc,bottom,profile);
 };
 const z=o.d/2;
 if(o.kind==='range'){rangeSolids(rect);continue}
 if(o.kind==='financial'){plazaSolids(o,rect);continue}
 if(o.kind==='in-n-out'){
  const q=o.scale??1;
  burgerFootprint({w:o.w/q,d:o.d/q},(u,v,w,d,...ys)=>rect(u*q,v*q,w*q,d*q,...ys));continue}
 if(o.corner){cornerSolids(o,rect);continue}
 if(o.kind==='family-arcade'||o.kind==='comic-shop'){balboaFootprint(o,rect);continue}
 if(addValleyFootprint(o,rect))continue;
 if(o.id==='birmingham-high'){
  // The Victory entrance has a gatehouse, two shorter wings and a
  // sheltered passage. The main hall ends well behind the front doors.
  rect(0,-10,o.w,o.d-20,o.h);
  for(const s of [-1,1]){
   rect(s*81,z-5,121,30,4.66);
   rect(s*81,z+2,125,24,4.95,false,4.5);
   rect(s*9.8,z-19,15.2,2,2.16);
   for(let j=0;j<5;j++)rect(s*(23+j*27),z+10,4.4,6,4.68);
  }
  rect(0,z+.45,56,30,4.99,false,4.13);
  rect(104,z+o.apron-5,33,4,3);
  rect(26,z+53,37,8,4.44);
  rect(-29,z+47,32,18,3.66);
 }else if(o.kind==='mirror'){
  // Recessed lobby and columns under the bank's eight-sided upper floors.
  rect(0,-2,o.w-11,o.d-10,4.32);
  rect(0,0,o.w,o.d,o.h,false,4.32,(x,v)=>
   Math.abs(x-o.x)+Math.abs(v-o.z)<=(o.w+o.d)/2-10?o.h:undefined);
  for(const u of [-43,-21,0,21,43])rect(u,z-3.6,1.45,1.45,4.32);
  for(const v of [-48,-25,0,25,48])rect(-o.w/2+3,v,1.4,1.4,4.32);
  rect(8,62,27,9,3.7,false,3.35);
  rect(18,-22,58,38,o.h+1.52);
  rect(36,21,12,15,o.h+3.1);
  rect(-36,-29,14,37,o.h+1.13);
 }else if(o.kind==='tillman'){
  rect(0,-15,160,48,10.835);
  rect(0,9,149,36,4.15);
  // Sloping glass above the low front gallery, with a concrete lip.
  rect(0,23.5,154,29,11.2,false,4.3,(x,v)=>4.3+(38-v+o.z)*6.9/29);
  rect(0,35,165,7,4.58,false,4.04);
  rect(0,9,165,5,11.3,false,10.96);
  for(const u of [-65,-28,28,65])rect(u,3,15,11,11.95);
 }else if(o.kind==='domes'){
  rect(0,-4,o.w-6,o.d-8,8.54);
  rect(0,z-5,o.w-5,9,o.h-.27);
  // This building faces east, so the ridge is parallel to world X.
  rect(0,0,o.w-15.6,o.d,11.18,false,8.54,(x,v)=>
   10.55+.63*(x-o.x+z)/o.d-1.96*Math.abs(v-o.z)/(o.w/2-7.8));
  for(const s of [-1,1]){
   const u=s*(o.w/2-7.8);
   rect(u,z-4,14,16,10.26);
   rect(u,z-4,11.4,12.7,13.67);
   rect(u,z-4,13.1,13.1,17.63,true,13.55);
  }
 }else if(o.kind==='fins'){
  rect(0,0,o.w,o.d,o.h);
  rect(0,z,36,14,3.72,false,2.88);
  for(const s of [-1,1])rect(s*29,z+8,17,8,1.32);
 }else if(o.kind==='frite'){
  rect(0,0,o.w,o.d,o.h);
  rect(0,0,o.w+3,o.d+3,o.h+1.30,false,o.h,(x,v)=>
   o.h+1.30*Math.max(0,Math.min(1,(o.w/2+1.5-Math.abs(x-o.x))/12,1-Math.abs(v-o.z)/(o.d/2+1.5))));
  rect(0,z+4.5,o.w-2,9,4.04,false,2.25);
  for(const s of [-1,1]){
   rect(s*17,z+14,22,2,.8);rect(s*17,z+6,22,7,1);
   rect(s*6,z+8.85,.45,.45,2.65);rect(s*27,z+8.85,.45,.45,2.65);
   rect(s*28.2,z+7.5,2,15,.81);
  }
  rect(24,z+17,1.03,1.31,5.85);
  rect(24,z+17,2.57,11.95,6.91,false,4.48);
 }else if(o.kind==='mels'){
  // The roof rises toward Ventura. Match the slope above the glass front.
  rect(0,-12,o.w-6,o.d-24,3.61);
  rect(-1.5,z-14,97,22,3.03);
  rect(-1.5,3,o.w+3,o.d+6,o.h,false,3.03,(x,v)=>{
   const t=(o.z-v+z)/(o.d+6);
   return Math.abs(o.x-x+3*t)<=o.w/2?3.58+(o.h-3.58)*t:undefined;
  });
 }else if(o.kind==='ice'){
  rect(0,0,o.w,o.d,o.h);
  rect(0,z,75,8,5.06);
  rect(o.w/2+1.64,-10,3.33,62,.68);
  rect(-72,z+53,2.2,2.2,5.73,true);
  rect(-72,z+53,21,2.26,8.79,false,4.69);
 }else if(o.kind==='round'){
  rect(0,-39,248,80,9.5);rect(-59,17,106,106,11,true);rect(55,15,124,124,25.5,true);
  rect(3,36,41,48,11.45);
  rect(3,74,66,40,4.18,false,3.72);
  rect(3,89,63,10,7.54,false,4.18);
  for(const side of [-1,1])rect(3+side*30,89,2,2,3.97);
 }else if(o.kind==='hall'){
  rect(0,0,124,88,8.5);rect(0,-4,79,72,29);rect(0,-4,58,55,32.8);
 }else if(o.kind==='court-yard'){
  rect(0,-33,o.w,32,o.h);for(const s of [-1,1])rect(s*(o.w/2-20),16,40,66,o.h);
 }else if(o.kind==='chevron'){
  rect(...chevronPlan.service);
  for(const [u,v] of chevronPlan.islands)rect(u,v,5,28,chevronPlan.top);
  rect(47,55,3,8,8.1);
 }else if(o.kind==='wash'){
  rect(-31,0,62,o.d,o.h);rect(58,0,8,o.d,4.5);
 }else if(o.kind==='track'){
  rect(0,-108,40,15,2.75);
 }else if(o.kind==='park'){
  rect(-12,-230,104,68,5.6);
 }else if(o.h>0)occupy(o.bounds,o.roof??o.h,o.id);
}
occupy([gardenSign.x-32,gardenSign.z-1.7,gardenSign.x+32,gardenSign.z+1.7],2.98,'japanese-garden');
occupy([-1117.15,-1825.5,-1102.85,-1818.5],3.4,'boat-rental');
// Parked scenery uses marked stalls, well away from the main travel
// lanes, camera positions, loading zones and the truck in the back row.
function parked(id,slots){
 const row=northRetailSites.find(site=>site.id===id).parking[1];
 const x=row.x+row.side*row.depth/(2*.31);
 return slots.map(([slot,paint])=>[x,row.z0+9.5*(slot+.5),paint]);
}
export const retailStalls=[
 [587,-1724,8],[673,-1791,2],[673,-1781,5],
 ...parked('target',[[0,5],[1,2],[6,1],[8,7]]),
 ...parked('wendys',[[0,5],[2,3]])
];
for(const [x,z,i] of retailStalls)occupy([x-7.4,z-3,x+7.4,z+3],i%4?1.41:1.61,'parking-stall');
// The parked FlyAway coach, including its roof.
occupy([-274.3,-3021.3,-265.7,-2976.7],3.24,'airport-coach');
function buildingAt(x,z,modern=false,head=Infinity){
 const bucket=cells.get(key(Math.floor(x/CELL),Math.floor(z/CELL)));
 if(!bucket)return;
 let top;
 for(const {bounds:[w,n,e,s],h,disc,id,bottom,profile} of bucket){
  if(x<w||x>e||z<n||z>s||disc&&Math.hypot(x-(e+w)*.5,z-(s+n)*.5)>(e-w)*.5)continue;
  // Only skip an elevated slab when there is room for the whole body.
  if(bottom&&head<=bottom-.07)continue;
  const y=profile?profile(x,z,modern):modern&&id==='flyaway'?8:id==='sherman-theatre'&&(modern||worldDamage.activeEra==='photo')?13.17:h;
  if(y===undefined)continue;
  top=top===undefined?y:Math.max(y,top);
 }
 return top;
}
export function valleyRoof(x,z,modern=false){
 const h=buildingAt(x,z,modern);
 if(h!==undefined)return h;
 if(insideChevron(x,z))return chevronPlan.top;
 if(insideWash(x,z))return washBay.top;
 return parkFloor(x,z,true);
}
export function valleyHeight(x,z,previous,modern=false,vehicle=false,bodyHeight=1.64){
 if(vehicle&&insideVanNuysMarket(x,z,previous))return null;
 const roof=buildingAt(x,z,modern,previous+bodyHeight);
 if(roof!==undefined)return Math.abs(previous-roof)<.34?roof:null;
 if(insideChevron(x,z)){
  if(Math.abs(previous-chevronPlan.top)<.34)return chevronPlan.top;
  if(previous+bodyHeight>chevronPlan.bottom-.07)return null;
 }
 // Clear passage inside the actual wash bay, with a separate flight roof.
 if(insideWash(x,z)){
  if(Math.abs(previous-washBay.top)<.34)return washBay.top;
  if(previous+bodyHeight>washBay.bottom-.07)return null;
 }
 const ground=parkFloor(x,z,vehicle);
 if(ground!==undefined)return ground===null||Math.abs(ground-previous)>(vehicle?.57:.46)?null:ground;
}
