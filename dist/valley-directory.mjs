// Public street entrances only. The floor directory, hidden finds,
// exploration journal and vehicle unlocks keep their own catalogs.
import {places,placeForEra} from './plan.mjs';
import {modernPlaces} from './modern-galleria-plan.mjs';
import {valleyName,valleyLandmarks} from './valley-places-plan.mjs';
import {valleyJunctions} from './valley-junctions.mjs';
import {onSepulveda,onVentura} from './road-grid.mjs';

export const valleyDistricts=['All areas','Sherman Oaks','Encino','Sepulveda Basin','Lake Balboa & airport','Van Nuys','Valley Glen'];
// Short cartographic labels are separate from the original bookmark names.
// Pins mark the site itself. The actual arrival can be across the street.
const entries=[
 ['galleria',1,'Ventura & Sepulveda','Galleria',[197,196],1],
 ['van-nuys-city-hall',5,'Van Nuys & Sylvan','City Hall',null,1],
 ['van-nuys-airport',4,'Hayvenhurst · airfield','Van Nuys Airport',[-719,-3944],1],
 ['lake-balboa',3,'Balboa · south of Victory','Lake Balboa',[-1495,-2680],1],
 ['valley-college',6,'Fulton & Burbank','Valley College',[2322,-1820],1],
 ['fashion-square',1,'Riverside Drive','Fashion Square',[2303,-890],1],
 ['los-encinos',2,'Moorpark · east of Balboa','Los Encinos',[-1693,197],1],
 ['sherman-tunnel',4,'Sherman Way · under the runway','Runway tunnel',[-1083,-4150]],
 ['beeps',4,'Woodley & Sherman Way','Beeps',null,1],
 ['japanese-garden',3,'Woodley · tea house & pond','Japanese Garden',null,1],
 ['sepulveda-dam',3,'Burbank · western approach','Sepulveda Dam',[-889,-1104],1],
 ['castle-park',1,'Sepulveda · south of the river','Castle Park',[288,-710],1],
 ['pollard-chevrolet',5,'Van Nuys & Oxnard','Auto Row',null,1],
 ['encino-velodrome',2,'West of Balboa · banked track','Velodrome',null,1],
 ['station-83',2,'Balboa · north of Moorpark','Station 83'],
 ['balboa-donuts',4,'Balboa & Sherman Way','Donuts'],
 ['birmingham-high',4,'Victory & Balboa','Birmingham High'],
 ['balboa-golf',3,'Burbank · east of Balboa','Balboa Golf'],
 ['woodley-lakes',3,'Woodley · south of Victory','Woodley Lakes'],
 ['tillman',3,'Woodley · beside the garden','Tillman'],
 ['wildlife-lake',3,'Woodley · reserve boardwalk','Wildlife Lake',[-560,-2230]],
 ['flyaway',4,'Woodley · north of Sherman Way','FlyAway'],
 ['sherman-muffler',5,'Sherman Way · west of Sepulveda','Muffler shop'],
 ['fickett-towers',5,'Sherman Way · west of Kester','Fickett Towers'],
 ['valley-presbyterian',5,'Vanowen · east of Sepulveda','Valley Presbyterian'],
 ['sepulveda-drive-in',5,'Sepulveda · north of Oxnard','Drive-in'],
 ['fox-van-nuys',5,'Van Nuys · north of Victory','Fox'],
 ['firestone',5,'Van Nuys & Gilmore','Firestone'],
 ['harts',5,'Van Nuys · south of Victory','Hart’s'],
 ['law-dogs',5,'Van Nuys & Kittridge','Law Dogs'],
 ['bills-burgers',5,'Oxnard · west of Kester','Bill’s'],
 ['iceland',5,'East of Van Nuys · near Oxnard','Iceland'],
 ['van-nuys-wash',5,'Van Nuys · north of Burbank','Car wash'],
 ['sherman-oaks-hospital',1,'Van Nuys · north of the 101','Hospital'],
 ['sherman-oaks-park',1,'Van Nuys · east side','VNSO Park'],
 ['lamplighter',1,'Van Nuys · south of the hospital','Lamplighter'],
 ['sherman-oaks-cinema',1,'Van Nuys · north of Ventura','Cinema'],
 ['casa-de-cadillac',1,'Ventura · east of Van Nuys','Casa de Cadillac',[1820,566],1],
 ['monarch-stadium',6,'Victory · college athletics','Monarch Stadium',[2390,-2641]],
 ['gymnastics-building',6,'Valley College · Fulton entrance','Gymnasium'],
 ['fire-station-88',1,'Sepulveda · south of Burbank','Station 88',[296,-1040]],
 ['twenty-video',5,'Sepulveda · north of Costco','20 / 20 Video',[825,-1950]],
 ['costco',5,'Sepulveda · north of Burbank','Costco',[814,-1720]],
 ['target',1,'Sepulveda & Burbank','Target',[237,-1342]],
 ['wendys',5,'Sepulveda · west side','Wendy’s',[344,-1682]],
 ['los-angeles-river',1,'Sepulveda bridge','L.A. River',[512,-818]],
 ['interchange-overlook',1,'101 · above the 405','101 / 405',[-275,-674]],
 ['la-reina-theatre',1,'Ventura · west of Van Nuys','La Reina'],
 ['blockbuster-video',1,'Ventura · east of Sepulveda','Blockbuster'],
 ['house-of-billiards',1,'Ventura Boulevard','Billiards'],
 ['mulberry-pizza',1,'Ventura Boulevard','Mulberry Pizza'],
 ['genesta-park',2,'Ventura · west of Balboa','Genesta Park'],
 ['newcastle-towers',2,'West of Genesta Park','Newcastle',[-2160,274]],
 ['gelsons-market',2,'Ventura & Hayvenhurst','Gelson’s'],
 ['encino-car-wash',2,'Ventura · east of Hayvenhurst','Encino Car Wash'],
 ['ventura-restaurants',2,'Ventura · east of Hayvenhurst','Restaurants'],
 ['st-cyril',2,'Ventura Boulevard','St. Cyril']
];
const catalog=new Map([...places,...modernPlaces].map(p=>[p.id,p]));
export function getValleyDirectory(era){
 if(era==='wilderness')return [];
 return entries.map(([key,region,address,short,point,featured])=>{
  const id=key==='galleria'?era==='modern'?'modern-corner':'ventura-view':key;
  const source=placeForEra(catalog.get(id),era),site=valleyLandmarks.find(o=>o.id===id);
  const name=key==='galleria'?'Sherman Oaks Galleria':key==='castle-park'&&era==='brick'?'Malibu Castle':valleyName(source,era);
  const label=key==='castle-park'&&era==='brick'?name:key==='sepulveda-drive-in'&&era!=='brick'?'Plaza':key==='sherman-oaks-cinema'&&era==='modern'?'Shops':short;
  return {id,key,name,label,address,region,featured:!!featured,point:point??(site?[site.x,site.z]:source.p),source};
 });
}
// A visit often places the player across the road, in front of a
// different building. The selected stop wins only at the arrival point.
const arrivals=new Map();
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
 const at=valleyLandmarks.find(o=>near(x,z,o.lot));
 if(at&&y<at.h+3)return valleyName(at,era);
 if(x>=-754&&x<=-329&&z>=-2993&&z<=-2473)return 'The Japanese Garden';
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
 if(z< -3110){
  if(x>=-1200&&x< -160&&z< -3500)return 'Van Nuys Airport';
  return x< -1200?'Lake Balboa':'Van Nuys';
 }
 if(x<=-1850)return z< -1640?'Lake Balboa':'Encino';
 if(x< -215&&(z< -1350||x> -1280&&z< -944))return 'Sepulveda Basin';
 if(x>1950&&z< -1480)return 'Valley Glen';
 if(x< -840)return 'Encino';
 return z< -1480?'Van Nuys':'Sherman Oaks';
}
