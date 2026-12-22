import {blockbusterVideo} from './blockbuster-video-plan.mjs';
import {getValleyDirectory,valleyDistricts} from './valley-directory.mjs';
import {valleyLandmarks,valleyPoint,courtTenants} from './valley-places-plan.mjs';

// Reuse the public views, including both legal overlooks at the barricade.
// One discovery per address across time, even when a shop changes names.
const visits=getValleyDirectory('brick'),sites=new Map(valleyLandmarks.map(o=>[o.id,o]));
const developed=['brick','photo','modern'],classic=developed.slice(0,2);
const renamed={
 'toys-r-us':'Toys “R” Us / Vallarta Supermarkets',
 'david-park':'David Park / Tony Yoo Tae Kwon Do',
 'van-nuys-assembly':'GM Van Nuys Assembly / The Plant'
};
const cells=new Map(),size=112;
const bin=n=>Math.floor(n/size);
const cell=(i,j)=>i+128*j;
function index(sight){
 const [x,z]=sight.p,r=sight.r;
 for(let i=bin(x-r);i<=bin(x+r);i++)for(let j=bin(z-r);j<=bin(z+r);j++){
  const key=cell(i,j);
  if(!cells.has(key))cells.set(key,[]);
  cells.get(key).push(sight);
 }
}

// Keep the original entry and visibility rules for destinations with area
// goals. Every other public address gets a required, era-independent visit.
const areaNames=new Map([['castle-park','castle-park-entrance'],['interchange-overlook','freeway-interchange']]);
export const areaForAddress=key=>areaNames.get(key)??key;
// A few map views look toward a destination that must be entered on foot.
// Use the same last few steps in Maps and the discovery checklist.
export const approachHints=Object.freeze({
 'gelsons-market':'Walk inside the Encino market.',
 'house-of-billiards':'Step inside the pool hall.',
 'blockbuster-video':'Step inside Blockbuster or Koo Koo Roo.',
 'mulberry-pizza':'Walk up to the front door.',
 'genesta-park':'Follow the path into the park.',
 'newcastle-towers':'Enter the ground-floor garden court.',
 'los-encinos':'Follow the trail north into the park.'
});
// These individually modeled landmarks do not have a Maps shortcut.
// Locate the visit at the street-facing door, using the same transforms
// as their facades. A route clue lets a player find each one in the world.
const streetside=[
 ['encino-tudor','North side of Ventura, just east of Road Closed'],
 ['dwp-130','East side of Balboa, north of Ventura'],
 ['alta-dena','West side of Hayvenhurst, north of Victory'],
 ['balboa-service','East side at the north end of Balboa'],
 ['van-nuys-high','North side of Sherman Way, west of Sepulveda'],
 ['masonic-center','South side of Sherman Way, west of Van Nuys'],
 ['church-on-the-way','South side of Sherman Way, east of Van Nuys'],
 ['van-nuys-bank','West side of Van Nuys, between Sherman Way and Victory'],
 ['victory-liquor','North side of Victory, east of Van Nuys'],
 ['rexall','South side of Victory, just west of Van Nuys'],
 ['van-nuys-post','South side of Victory, west of Rexall'],
 ['van-nuys-court','East side of Van Nuys, south of City Hall'],
 ['ventura-windows','North side of Ventura, east of Sepulveda'],
 ['beck-office','North side of Ventura, across from Baxter Northup'],
 ['ventura-chevron','North side of Ventura, just west of Van Nuys'],
 ['fidelity-federal','North side of Ventura, just east of Van Nuys'],
 ['antonios','South side of Ventura, east of Van Nuys'],
 ['ventura-colonial','South side near the eastern end of Ventura'],
 ['sherman-court','West side of Van Nuys, south of Ventura']
];
export const streetFronts=Object.freeze(streetside.map(([id,hint])=>{
 const site=sites.get(id),p=valleyPoint(site,0,site.d/2+Math.min(site.apron,13));
 index({id,p,h:0,r:Math.min(40,site.w/2+6)});
 return Object.freeze({id,label:site.name,district:'Along the boulevards',hint,eras:developed,p:Object.freeze(p)});
}));
export function makeValleyDiscoveries(areas){
 const existing=new Set(areas.map(o=>o.id));
 return visits.filter(o=>!existing.has(areaForAddress(o.key))).map(o=>{
  const {key:id,region,name,address}=o,eras=id==='comic-kid'?classic:developed;
  return Object.freeze({id,label:renamed[id]||name,district:valleyDistricts[region],hint:address,eras});
 }).concat(streetFronts);
}
for(const {source,key:id} of visits){
 // The public arrival changes from the Ventura facade to the outdoor plaza.
 if(id==='galleria'){
  const modern=getValleyDirectory('modern').find(o=>o.key===id).source;
  index({id,p:modern.p,h:modern.height??0,r:24,modernOnly:true});
  index({id,p:source.p,h:source.height??0,r:40,earlyOnly:true});
  continue;
 }
 const shop=courtTenants.find(t=>t.id===id);
 if(shop){
  // Keep the middle of the arcade and the carousel as Encino Place.
  index({id,p:source.p,h:0,r:19});
  index({id,p:[shop.point[0],shop.point[1]+14],h:0,r:17});
  continue;
 }
 const site=sites.get(id),earlyOnly=!!site?.earlyOnly;
 // A normal street pass, about 14 m either side of the public viewpoint.
 // Two distinct pockets let you look across Ventura in each direction.
 // On opposite corners, tighten the camera radius and cover the
 // restaurant side of the road separately. Keep Gelson’s, 20/20 Video
 // and the center of Encino Place free of the restaurants' prompts.
 const close=id==='subway'||id==='pho-999'||id==='lana-thai';
 index({id,earlyOnly,p:source.p,h:source.height??0,r:site?.scenic?55:close?30:46});
 if(id==='pho-999'||id==='lana-thai')
  index({id,p:valleyPoint(site,0,site.d/2+47),h:0,r:32});
 if(id==='blockbuster-video'){
  for(const z of [3,11,18])index({id,p:blockbusterVideo.point(0,z),h:0,r:25});
 }
 if(id==='subway')index({id,p:valleyPoint(site,0,site.d/2+26),h:0,r:22});
 // The garden walk and Victory are on opposite sides of the plant.
 if(id==='tillman'){
  index({id,p:[site.x,-2233],h:0,r:66});
  index({id,p:[-469,-2058],h:0,r:46});
 }
 if(!site||site.scenic||site.apron<=0)continue;
 // A second approach covers the storefront when walking up to the door.
 const front=valleyPoint(site,0,site.d/2+Math.min(site.apron,13));
 index({id,earlyOnly,p:front,h:0,r:Math.min(39,site.w/2+6)});
 // Let either service window, the ice cream counter or a record display
 // bring up the same story as the main entrance. Keep the street radius.
 if(id==='fotomat')index({id,p:[site.x,site.z],h:0,r:23});
 if(id==='thrifty')index({id,p:valleyPoint(site,44,site.d/2+7),h:0,r:24});
 if(id==='wherehouse')for(const u of [-48,48])
  index({id,p:valleyPoint(site,u,site.d/2+6),h:0,r:23});
 if(id==='tapia-bros'){
  for(const u of [-58,-12,31,62])index({id,p:valleyPoint(site,u,4),h:0,r:28});
  index({id,p:valleyPoint(site,-90,62),h:0,r:52});
  index({id,p:valleyPoint(site,-31,150),h:0,r:37});
 }
 if(id==='lana-thai')index({id,p:[site.x,site.z],h:0,r:23});
 if(id==='el-torito')for(const u of [-29,29])index({id,p:valleyPoint(site,u,31),h:0,r:22});
 // Keep the street and the doors connected across the studio parking lot.
 if(id==='can-am')index({id,p:[site.x,-2222],h:0,r:58});
}
export function forEachNearbySight(x,z,y,era,visit){
 if(!developed.includes(era))return;
 const bucket=cells.get(cell(bin(x),bin(z)));
 if(!bucket)return;
 for(const {p,h,id,earlyOnly,modernOnly,r} of bucket){
  if(Math.abs(y-h)>.45||earlyOnly&&era==='modern'||modernOnly&&era!=='modern')continue;
  const d2=(x-p[0])**2+(z-p[1])**2;
  if(d2<=r*r)visit(id,d2);
 }
}
