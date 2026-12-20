import {getValleyDirectory,valleyDistricts} from './valley-directory.mjs';
import {valleyLandmarks,valleyPoint} from './valley-places-plan.mjs';

// Reuse the public views, including both legal overlooks at the barricade.
// One discovery per address across time, even when a shop changes names.
const visits=getValleyDirectory('brick'),sites=new Map(valleyLandmarks.map(o=>[o.id,o]));
const developed=['brick','photo','modern'],classic=developed.slice(0,2);
const renamed={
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

// Keep the original area goals, including their interior and visibility
// requirements. Passing a bonus landmark never completes those goals.
const alreadyCovered=new Set(['galleria','castle-park','interchange-overlook']);
export function makeValleyDiscoveries(areas){
 const existing=new Set(areas.map(o=>o.id));
 return visits.filter(o=>!existing.has(o.id)&&!alreadyCovered.has(o.key)).map(o=>{
  const {id,region,name,address}=o,eras=id==='comic-kid'?classic:developed;
  return Object.freeze({id,label:renamed[id]||name,district:valleyDistricts[region],hint:address,eras});
 });
}
for(const {source,id} of visits){
 const site=sites.get(id),earlyOnly=!!site?.earlyOnly;
 // A normal street pass, about 14 m either side of the public viewpoint.
 // Two distinct pockets let you look across Ventura in each direction.
 index({id,earlyOnly,p:source.p,h:source.height??0,r:site?.scenic?55:46});
 if(!site||site.scenic||site.apron<=0)continue;
 // A second approach covers the storefront when walking up to the door.
 const front=valleyPoint(site,0,site.d/2+Math.min(site.apron,13));
 index({id,earlyOnly,p:front,h:0,r:Math.min(39,site.w/2+6)});
 // Keep the street and the doors connected across the studio parking lot.
 if(id==='can-am')index({id,p:[site.x,-2222],h:0,r:58});
}
export function forEachNearbySight(x,z,y,era,visit){
 if(!developed.includes(era))return;
 const bucket=cells.get(cell(bin(x),bin(z)));
 if(!bucket)return;
 for(const {p,h,id,earlyOnly,r} of bucket){
  if(Math.abs(y-h)>.45||earlyOnly&&era==='modern')continue;
  const d2=(x-p[0])**2+(z-p[1])**2;
  if(d2<=r*r)visit(id,d2);
 }
}
