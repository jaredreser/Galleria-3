// Public street entrances only. The floor directory, hidden finds,
// exploration journal and vehicle unlocks keep their own catalogs.
import {places,placeForEra} from './plan.mjs';
import {modernPlaces} from './modern-galleria-plan.mjs';
import {galleryCourt} from './valley-additions-plan.mjs';
import {valleyName,valleyLandmarks,courtTenants} from './valley-places-plan.mjs';
import {cornerEntries,infillEntries,crossStreetEntries} from './valley-corners-plan.mjs';
import {valleyJunctions} from './valley-junctions.mjs';
import {onSepulveda,onVentura,venturaCenterZ} from './road-grid.mjs';

export const valleyDistricts=['All areas','Sherman Oaks','Encino','Sepulveda Basin','Lake Balboa & airport','Van Nuys','Valley Glen'];
// Short cartographic labels are separate from the original bookmark names.
// Pins mark the site itself. The actual arrival can be across the street.
const entries=[
 ['galleria',1,'Ventura & Sepulveda','Galleria',[197,196],1],
 ['ventura-van-nuys',1,'Ventura & Van Nuys · east of the Galleria','Ventura & Van Nuys',[1560,632.54],1],
 ['van-nuys-city-hall',5,'Van Nuys · City Hall & courthouse','City Hall',null,1],
 ['van-nuys-airport',4,'Hayvenhurst · airfield','Van Nuys Airport',[-719,-2494],1],
 ['lake-balboa',3,'Balboa · south of Victory','Lake Balboa',[-1179,-2018],1],
 ['valley-college',6,'Burbank · east of Van Nuys','Valley College',[1622,-1820],1],
 ['fashion-square',1,'Burbank · east of Van Nuys','Fashion Square',[1675,-890],1],
 ['los-encinos',2,'Ventura · east of Balboa','Los Encinos',[-1263,223],1],
 ['sherman-tunnel',4,'Sherman Way · under the runway','Runway tunnel',[-693,-2700]],
 ['beeps',4,'Sherman Way · east of the runway','Beeps',null,1],
 ['japanese-garden',3,'Victory · tea house & pond','Japanese Garden',null,1],
 ['sepulveda-dam',3,'Burbank · western approach','Sepulveda Dam',[-889,-1104],1],
 ['castle-park',1,'Sepulveda · south of the river','Castle Park',[288,-710],1],
 ['pollard-chevrolet',5,'Van Nuys · south of City Hall','Auto Row',null,1],
 ['encino-velodrome',2,'West of Balboa · banked track','Velodrome',null,1],
 ['balboa-sports',2,'Burbank · just west of Balboa','Sports Center'],
 ['home-savings',2,'Ventura · behind the Encino Oak','Home Savings'],
 ['valley-beth-shalom',2,'Ventura · west of the 405','Beth Shalom'],
 ['station-83',2,'Balboa · north of Ventura','Station 83'],
 ['balboa-donuts',4,'Hayvenhurst & Sherman Way · southeast corner','Donuts'],
 ['birmingham-high',4,'Victory & Balboa · northwest corner','Birmingham High'],
 ['balboa-golf',3,'Balboa & Burbank · practice tees east of the park sign','Driving range'],
 ['woodley-lakes',3,'Victory · basin entrance','Woodley Lakes'],
 ['tillman',3,'Victory · beside the garden','Tillman'],
 ['wildlife-lake',3,'Burbank · reserve boardwalk','Wildlife Lake',[-460,-1694]],
 ['flyaway',4,'North of Sherman Way','FlyAway'],
 ['reseda-theater',4,'Sherman Way · west of Balboa','Reseda Theater'],
 ['pacific-telephone',5,'Van Nuys · north of Victory','Pacific Telephone'],
 ['sherman-muffler',5,'Sherman Way · east of Sepulveda','Muffler shop'],
 ['fickett-towers',5,'Sherman Way · west of Van Nuys','Fickett Towers'],
 ['valley-presbyterian',5,'Sepulveda · south of Sherman Way','Valley Presbyterian'],
 ['sepulveda-drive-in',5,'Sepulveda · north of Victory','Drive-in'],
 ['fox-van-nuys',5,'Van Nuys · north of Victory','Fox'],
 ['firestone',5,'Van Nuys · north of Victory','Firestone'],
 ['harts',5,'Van Nuys · south of Victory','Hart’s'],
 ['law-dogs',5,'Van Nuys · south of Victory','Law Dogs'],
 ['bills-burgers',5,'Van Nuys · north of Burbank','Bill’s'],
 ['irelands-32',6,'Burbank · near the college','Ireland’s 32'],
 ['st-mary',1,'Sepulveda · north of Station 88','St. Mary'],
 ['sherman-oaks-plaza',1,'Van Nuys · north of the 101','Plaza Building'],
 ['casa-vega',1,'Ventura · east of Casa de Cadillac','Casa Vega'],
 ['iceland',5,'Van Nuys · east side near Burbank','Iceland'],
 ['van-nuys-wash',5,'Van Nuys · north of Burbank','Car wash'],
 ['sherman-oaks-hospital',1,'Van Nuys · north of the 101','Hospital'],
 ['sherman-oaks-park',1,'Van Nuys · east side','VNSO Park'],
 ['lamplighter',1,'Van Nuys · south of the hospital','Lamplighter'],
 ['sherman-oaks-cinema',1,'Van Nuys · north of Ventura','Cinema'],
 ['sherman-theatre',1,'Ventura · east of Mulberry','Sherman Theatre'],
 ['la-frite',1,'Ventura · east of McGee’s','La Frite'],
 ['mels-drive-in',1,'Ventura · east of Blockbuster','Mel’s'],
 ['hamburger-hamlet',1,'Van Nuys · north of Ventura','Hamburger Hamlet'],
 ['sherman-oaks-newsstand',1,'Ventura & Van Nuys · southwest corner','Newsstand'],
 ['casa-de-cadillac',1,'Ventura · east of Van Nuys','Casa de Cadillac',[1795,562],1],
 ['monarch-stadium',6,'Victory · college athletics','Monarch Stadium',[1690,-2641]],
 ['gymnastics-building',6,'Valley College · east entrance','Gymnasium'],
 ['fire-station-88',1,'Sepulveda · south of Burbank','Station 88',[296,-1040]],
 ['twenty-video',5,'Sepulveda & Victory · northeast corner','20 / 20 Video',[607,-2310]],
 ['costco',5,'Sepulveda · north of Burbank','Costco',[814,-1720]],
 ['target',5,'Sepulveda · just north of Continental Coin','Target',[252,-1692]],
 ['wendys',5,'Sepulveda · north of LA Fitness','Wendy’s',[335,-2011]],
 ['los-angeles-river',1,'Sepulveda bridge','L.A. River',[512,-818]],
 ['interchange-overlook',1,'101 · above the 405','101 / 405',[-275,-674]],
 ['la-reina-theatre',1,'Ventura · west of Van Nuys','La Reina'],
 ['blockbuster-video',1,'Ventura · east of Sepulveda','Blockbuster'],
 ['house-of-billiards',1,'Ventura Boulevard','Billiards'],
 ['mulberry-pizza',1,'Ventura Boulevard','Mulberry Pizza'],
 ['sunkist',1,'By the 101 · east of Van Nuys','Sunkist'],
 ['sepulveda-garden',2,'Balboa · south of the 101','Garden Center'],
 ['encino-little-league',2,'Hayvenhurst · south of the 101','Little League'],
 ['genesta-park',2,'Balboa · behind Johnny Rockets','Genesta Park'],
 ['newcastle-towers',2,'West of Genesta Park','Newcastle',[-1730,214]],
 ['gelsons-market',2,'Ventura & Hayvenhurst','Gelson’s'],
 ['encino-car-wash',2,'Ventura · east of Hayvenhurst','Encino Car Wash'],
 ['ventura-restaurants',2,'Ventura · east of Hayvenhurst','Restaurants'],
 ['st-cyril',2,'Ventura Boulevard','St. Cyril'],
 ['hearts-coffee',4,'Balboa · north of Sherman Way','Heart’s Coffee Shop'],
 ['aero-squadron',4,'Hayvenhurst · northwest edge of the runway','94th Aero Squadron'],
 ['van-nuys-brewery',4,'North of Beeps · west of the 405','Budweiser'],
 ['sound-city',5,'Sepulveda · west side, north of Sherman Way','Sound City'],
 ['galpin-ford',5,'Sepulveda · across from Sound City','Galpin Ford'],
 ['van-nuys-assembly',5,'Van Nuys · north of Sherman Way','GM Assembly'],
 ['wagon',5,'Van Nuys · just south of Sherman Way','Arby’s'],
 ['valley-plaza',6,'Victory · east of Valley College','Valley Plaza'],
 ['great-wall',6,'Burbank · along the east edge of Valley College','Great Wall'],
 ['circus-liquor',6,'Burbank · east of Iceland','Circus Liquor'],
 ['van-nuys-library',5,'Victory · west of the post office','Van Nuys Library'],
 ['corbin-bowl',2,'West Ventura · south side beyond Road Closed','Corbin Bowl',[-1794,501]],
 ['encino-place',2,'Ventura · between Marshalls and IHOP','Encino Place'],
 ['valley-inn',1,'Ventura · just west of the 405','Valley Inn'],
 ['baxter-northup',1,'Ventura · south side across from the Beck building','Baxter Music'],
 ['in-n-out',1,'4444 Van Nuys · across from Hamburger Hamlet','In-N-Out'],
 ['family-fun-arcade',4,'Balboa · west side at the north end','Family Fun'],
 ['comic-kid',4,'Balboa · east side north of Victory','Comic Kid'],
 ['cvs',2,'16461 Ventura · Hayvenhurst',null,[-975,386.8]],
 ...cornerEntries,
 ['chamberlain',1,'14724 Ventura · beside Union Bank Plaza','14724 Ventura'],
 ['pink-cadillac',2,'West Ventura · north side beyond Road Closed','Pink Cadillac',[-1794,365]],
 ...infillEntries,
 ...courtTenants.map(({id,address,label,point})=>[id,2,address,label,point]),
 ...crossStreetEntries,
 ['first-financial',2,'16830 Ventura · Balboa & Ventura southeast corner','First Financial']
];
const catalog=new Map([...places,...modernPlaces].map(p=>[p.id,p]));
export function getValleyDirectory(era){
 if(era==='wilderness')return [];
 return entries.filter(([key])=>era!=='modern'||key!=='comic-kid').map(([key,region,address,short,point,featured])=>{
  const id=key==='galleria'?era==='modern'?'modern-corner':'ventura-view':key;
  const source=placeForEra(catalog.get(id),era),site=valleyLandmarks.find(o=>o.id===id);
  const name=key==='galleria'?'Sherman Oaks Galleria':key==='castle-park'&&era==='brick'?'Malibu Castle':valleyName(source,era);
  if(key==='mels-drive-in'&&era==='modern')address='Ventura · east of Koo Koo Roo';
  const label=key==='toys-r-us'&&era==='modern'?'Vallarta':key==='blockbuster-video'&&era==='modern'?'Koo Koo Roo':key==='david-park'?(era==='modern'?'Tony Yoo':'David Park'):key==='van-nuys-assembly'&&era==='modern'?name:key==='sherman-theatre'&&era!=='brick'?'15052 Ventura':key==='castle-park'&&era==='brick'?name:key==='sepulveda-drive-in'&&era!=='brick'?'Plaza':key==='sherman-oaks-cinema'&&era==='modern'?'Shops':short;
  return {id,key,name,label:label??name,address,region,featured:!!featured,point:point??(site?[site.x,site.z]:source.p),source};
 });
}
// A visit often places the player across the road, in front of a
// different building. The selected stop wins only at the arrival point.
const arrivals=new Map();
const arcade=valleyLandmarks.find(o=>o.kind==='carousel');
function activeArrival(era,id){
 if(era==='wilderness')return;
 if(!arrivals.has(era))arrivals.set(era,new Map(getValleyDirectory(era).map(o=>[o.id,o])));
 return arrivals.get(era).get(id);
}
const near=(x,z,[w,n,e,s])=>x>=w&&x<=e&&z>=n&&z<=s;
const long=s=>s.replace(/ Bl$/,' Boulevard').replace(/ Av$/,' Avenue').replace(/ St$/,' Street');
const short=s=>s.replace(/ (Bl|Av|St)$/,'');
export function valleyLocation(x,z,y,era,viewId){
 const arrival=activeArrival(era,viewId),active=arrival?.source;
 if(active&&arrival.key!=='galleria'&&Math.abs(y-(active.height??0))<.44&&Math.hypot(x-active.p[0],z-active.p[1])<13)return arrival.name;
 const at=valleyLandmarks.find(o=>!(o.earlyOnly&&era==='modern')&&near(x,z,o.lot));
 if(at&&y<at.h+3)return valleyName(at,era);
 // The entrance path continues from the courtyard toward Ventura, beyond
 // the courtyard's rectangular lot. The approach keeps its own name.
 if(Math.abs(x-arcade.x)<=galleryCourt.post&&z>arcade.lot[3]&&z<venturaCenterZ(x)-40&&y<5.5)return arcade.name;
 if(x>=-754&&x<=-329&&z>=-2195&&z<=-1830)return 'The Japanese Garden';
 if(Math.abs(y)<.5){
  const corner=valleyJunctions.find(j=>Math.abs(x-j.x)<=j.halfX+5&&Math.abs(z-j.z-j.slope*(x-j.x))<=j.halfZ+5);
  if(corner)return short(corner.north)+' & '+short(corner.east);
  if(x< -380||x>825||z< -245){
   if(onVentura(x,z))return 'Ventura Boulevard';
   if(onSepulveda(x,z))return 'Sepulveda Boulevard';
   const road=valleyJunctions.find(j=>Math.abs(x-j.x)<j.halfX+3&&Math.abs(z-j.z)<j.halfZ+28);
   if(road)return long(road.north);
  }
 }
 return null;
}
// Coarse orientation for walking in open land and for aircraft.
// Follow the basin, Burbank and the airfield instead of the old mall edge.
export function valleyArea(x,z){
 if(z< -2240){
  if(x>=-1200&&x< -160&&z< -2310)return 'Van Nuys Airport';
  if(x>1400)return 'Valley Glen';
  return x< -1200?'Lake Balboa':'Van Nuys';
 }
 if(x<=-1420)return z< -1430?'Lake Balboa':'Encino';
 if(x< -240&&(z< -1350||x> -1280&&z< -944))return 'Sepulveda Basin';
 if(x>1265&&z< -1480)return 'Valley Glen';
 if(x< -840||z>=0&&x< -380)return 'Encino';
 return z< -1480?'Van Nuys':'Sherman Oaks';
}
