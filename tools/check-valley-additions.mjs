// Exercise the built meshes and controllers as well as the map data.
import assert from 'node:assert/strict';
import * as T from '../dist/vendor/three.module.min.js';
import {heightAt,world,grid} from '../dist/plan.mjs';
import {basinDam,basinDamSurfaceAt} from '../dist/sepulveda-basin-plan.mjs';
import {getValleyDirectory,valleyLocation,valleyArea} from '../dist/valley-directory.mjs';
import {valleyLandmarks,valleyPoint,valleyRoof,valleyHeight} from '../dist/valley-places-plan.mjs';
import {galleryCourt,soundCityGate} from '../dist/valley-additions-plan.mjs';
import {encinoOakReservedAt} from '../dist/encino-oak-plan.mjs';
import {worldDamage} from '../dist/world-damage.mjs';
import {advanceCar,createDriveState,fleetHomes} from '../dist/driving.mjs';
import {createVehicleObstacleIndex} from '../dist/vehicle-obstacle-index.mjs';
import {buildValley} from '../dist/valley-streetscape.mjs';
import {buildRoadside} from '../dist/valley-roadside.mjs';
import {buildEdges} from '../dist/valley-edges.mjs';
import {buildYards} from '../dist/valley-yards.mjs';
import {buildStreets} from '../dist/valley-streets.mjs';

const additions=['hearts-coffee','aero-squadron','van-nuys-brewery','sound-city',
 'galpin-ford','van-nuys-assembly','valley-plaza','great-wall','circus-liquor',
 'van-nuys-library','corbin-bowl','encino-place','valley-inn','baxter-northup'];
const sites=new Map(valleyLandmarks.map(o=>[o.id,o]));
const pt=(key,u,v)=>valleyPoint(sites.get(key),u,v);
const near=(a,b,t=.001)=>assert(Number.isFinite(a)&&Math.abs(a-b)<t,'Expected '+b+', got '+a);
const counters={canopies:0,steps:0,drives:0,frames:0,roofRays:0,poses:0};
for(const id of additions){
 const [w,n,e,s]=sites.get(id).lot;
 for(let x=w;x<=e;x+=2)for(let z=n;z<=s;z+=2)
  assert(!encinoOakReservedAt(x,z),id+' encroaches on the Encino Oak');
}

// Inspect the same letter tiles that are submitted to the sign batch.
const noop=()=>{},gradient={addColorStop:noop},labels=[],glyphs=new Map();
const ctx=new Proxy({createLinearGradient:()=>gradient,createRadialGradient:()=>gradient,
 measureText:text=>({width:text.length*16})},{get:(o,k)=>o[k]??noop});
const art={pane:noop,sign:noop,tile(id,draw){
 if(/^beeps\d$/.test(id)){
  ctx.fillText=(ch,x,y)=>glyphs.set(id,{ch,x,y});
  draw(ctx);delete ctx.fillText;
 }
 return id;
}};
const kit=new Proxy({art,trim:fn=>fn(),period:(_,fn)=>fn(),
 label(x,z,y,w,h,uv,dir=0){if(glyphs.has(uv))labels.push({u:x,bottom:y,h,dir,...glyphs.get(uv)})},
 canopy(x,z,y,rx,rz,h,colors){
  if(y<1)return; // Low flowering shrubs in front gardens are separate.
  for(const c of colors){
   const r=c>>16,g=c>>8&255,b=c&255;
   assert(!(b>g&&r>g),'Purple tree crown '+c.toString(16));
  }
  counters.canopies++;
 }
},{get:(o,k)=>o[k]??noop});
buildRoadside(kit,sites.get('beeps'));
for(const dir of [0,2]){
 const row=labels.filter(p=>p.dir===dir).sort((a,b)=>(dir?-1:1)*(a.u-b.u));
 assert.equal(row.map(o=>o.ch).join(''),'BEEPS');
 for(const key of ['bottom','h','x','y'])assert.equal(new Set(row.map(p=>p[key])).size,1,'Uneven Beeps '+key);
 for(let i=1;i<5;i++)near(Math.abs(row[i].u-row[i-1].u),6);
}
for(const build of [buildEdges,buildYards,buildStreets])build(()=>kit);
assert(counters.canopies>200);

const scene=new T.Group();
globalThis.document={createElement:()=>({getContext:()=>ctx})};
const model=buildValley(scene,world);
delete globalThis.document;
const {tiles,bytes,triangles}=model.stats;
assert(tiles<=256&&bytes<14*1024**2&&triangles<310000);
const street=scene.children[0],rotors=street.children.filter(m=>/^Valley (canopy|even|odd)/.test(m.name));
assert.equal(rotors.length,4);
// This row of decorative palms is in the street mesh, outside the district
// palm inventory. Check every detail level and both directions on the climb.
scene.updateMatrixWorld(true);
const [toe,,lip]=basinDam.crestPoints,vertex=new T.Vector3();
let checked=0;
street.traverse(o=>{
 if(!o.isMesh)return;
 const position=o.geometry.attributes.position;
 for(let i=0;i<position.count;i++){
  vertex.fromBufferAttribute(position,i).applyMatrix4(o.matrixWorld);
  const [x,z]=grid([vertex.x,vertex.z]);
  if(x<toe[0]||x>lip[0]||z<basinDam.crest[1]||z>basinDam.crest[3])continue;
  assert(vertex.y<=basinDamSurfaceAt(x,z)+.08,'Street scenery protrudes through the dam road at '+[x,z]);
 }
 checked+=position.count;
});
assert(checked>100000,'Checked the full Valley scenery');
const point=([gx,gz],y=0)=>{const [x,z]=world([gx,gz]);return new T.Vector3(x,y,z)};
const g=galleryCourt,axis=point(pt('encino-place',g.center,g.depth));
const look=(distance,away=false,h=1.64)=>{
 const camera=new T.PerspectiveCamera(65,1.5,.06,1800);
 camera.position.copy(axis).add(new T.Vector3(0,h,distance));
 camera.lookAt(axis.x,1.7,axis.z+(away?distance+5:0));
 camera.updateMatrixWorld(true);return camera;
};
const camera=look(10),moving=()=>model.advanceCarousel(camera,1/60);
const buffers=rotors.map(m=>m.geometry.attributes.position);
const frozen=rotors.map(m=>m.matrix.clone());
model.update(camera.position,false);assert.equal(moving(),false);
model.update(camera.position,true);
for(const c of [look(44),look(12,true),look(10,false,30)])assert.equal(model.advanceCarousel(c,.1),false);
assert.equal(model.advanceCarousel(camera,0),false);
for(const [i,m] of rotors.entries())assert(m.matrix.equals(frozen[i]));
for(let j=0;j<900;j++){
 assert(moving());
 scene.updateMatrixWorld();
 const lifts=[];
 for(const [i,m] of rotors.entries()){
  assert.equal(m.geometry.attributes.position,buffers[i]);assert.equal(buffers[i].version,0);
  const p=axis.clone().applyMatrix4(m.matrixWorld);
  near(p.x,axis.x);near(p.z,axis.z);
  near(m.matrixWorld.determinant(),1);
  if(!m.name.includes('canopy'))lifts.push(p.y);else near(p.y,0);
 }
 near(lifts[0]+lifts[1],0);
 if(j===42)assert(Math.abs(lifts[0])>.11);
 counters.poses++;
}
assert(rotors.every((m,i)=>!m.matrix.equals(frozen[i])));
const atRoof=(id,u,v,modern,tolerance=.04)=>{
 const p=pt(id,u,v),roof=valleyRoof(...p,modern);
 const ray=new T.Raycaster(point(p,52),new T.Vector3(0,-1,0));
 const hits=ray.intersectObjects(street.children.filter(m=>m.visible&&m.material.name==='Valley architecture'));
 assert(hits.length>0,'Missing visible roof '+id);
 near(hits[0].point.y,roof,tolerance);
 near(valleyHeight(...p,roof,modern),roof);counters.roofRays++;
};

for(const era of ['brick','photo','modern']){
 const open=era==='brick',modern=era==='modern';
 worldDamage.setEra(era);model.setEra(era);model.update(null,true);scene.updateMatrixWorld(true);
 const entries=getValleyDirectory(era);
 assert.equal(valleyArea(-720,288),'Encino');
 assert.equal(valleyLocation(-720,423,0,era),'Encino Place');
 assert.equal(valleyLocation(-720,490,0,era),'Ventura Boulevard');
 assert.equal(new Set(entries.map(o=>o.key)).size,modern?146:147);
 for(const id of [...additions,'wagon']){
  const matches=entries.filter(o=>o.key===id);
  assert.equal(matches.length,1,id);
  const {name,source:{p,height}}=matches[0];
  if(id==='van-nuys-assembly')assert.equal(name,modern?'The Plant':'GM Van Nuys Assembly');
  near(heightAt(...p,height,0,open,modern),height);
 }
 // Arcade walk from Ventura, around both sides of the fence and along
 // the mural. The portico lets people walk between the library fins.
 for(const [a,b] of [
  [[-722,501],[-722,418]],[[-745,417],[-745,378]],[[-705,417],[-705,378]],
  [[2012,-1661],[2012,-1996]],[[2024,-1660],[2024,-1997]],[[660,-2241],[660,-2126]],
  [[1240,600],[1282,674]],[[1282,657],[1282,714]],[[1264,683],[1301,683]],[[1264,683],[1264,716]]
 ]){
  let y=0;
  const steps=Math.ceil(Math.hypot(a[0]-b[0],a[1]-b[1])*2);
  for(let i=0;i<=steps;i++){
   const x=a[0]+(b[0]-a[0])*i/steps,z=a[1]+(b[1]-a[1])*i/steps;
   y=heightAt(x,z,y,0,open,modern);
   assert(Number.isFinite(y)&&Math.abs(y)<.2,era+' walk obstruction at '+[x,z]);counters.steps++;
  }
 }
 assert.equal(valleyHeight(...pt('encino-place',g.center,g.depth),0,modern),null);
 assert.equal(valleyHeight(...pt('van-nuys-library',16,44),0,modern),null);
 assert.equal(valleyHeight(...pt('van-nuys-assembly',0,74),0,modern),null);
 assert.equal(valleyHeight(...pt('van-nuys-assembly',0,83),0,modern),modern?undefined:null);
 assert.equal(valleyRoof(...pt('van-nuys-brewery',53,-64),modern),undefined,'Truck turning space behind the tanks');
 const gate=soundCityGate,studio=sites.get('sound-city');
 const [x,z]=valleyPoint(studio,gate.x,studio.d/2-15);
 assert.equal(valleyHeight(x,z,0,modern,true,gate.clear),null);
 for(const side of [-1,1])assert.equal(valleyHeight(x,z+side*(gate.width/2+1),0,modern),null);
 for(const [id,u,v] of [
  ['sound-city',gate.x,52],['aero-squadron',7,31],['aero-squadron',-30,-7],
  ['valley-inn',8,14],['valley-inn',0,40],['baxter-northup',-1,38],['baxter-northup',20,52],
  ['van-nuys-assembly',0,74],['van-nuys-assembly',-91,-57],['wagon',15,8],
  ['van-nuys-brewery',46,59],['van-nuys-brewery',24,70],['van-nuys-brewery',-55,-67],['van-nuys-library',8,42],
  ['galpin-ford',-20,67],['circus-liquor',-40,45],['encino-place',0,g.entry],
  ['in-n-out',0,11],['in-n-out',0,45],['in-n-out',36,11],['in-n-out',-12,-26]
 ])atRoof(id,u,v,modern);
 // Check the rendered openings as well as the walking height probes.
 const walls=street.children.filter(m=>m.visible&&m.material.name==='Valley architecture');
 for(const offset of [-3,0,3])for(const y of [.31,1.64,2.05]){
  for(const [from,to] of [[[offset,55],[offset,23]],[[53,11+offset],[17,11+offset]]]){
   const a=point(pt('in-n-out',...from),y),d=point(pt('in-n-out',...to),y).sub(a);
   const length=d.length(),ray=new T.Raycaster(a,d.normalize(),0,length);
   assert.equal(ray.intersectObjects(walls).length,0,'Blocked restaurant entrance '+from);
  }
 }
 const truck=fleetHomes.find(v=>v.body?.height===3.9&&v.body.halfLength>=6.5);
 assert(truck);
 for(const home of [fleetHomes[0],truck])for(const dir of [-1,1]){
  const start=dir===-1?482:210,end=dir===-1?210:482;
  const cars=fleetHomes.map(o=>createDriveState(o)),active=fleetHomes.indexOf(home);
  const car=createDriveState({...home,p:[start,z],yaw:dir*Math.PI/2,y:0});car.speed=10;
  cars[active]=car;
  const index=createVehicleObstacleIndex(cars);
  const blocked=(x,z,y,m=0,i=-1)=>index.blocked(x,z,y,m,active,i);
  let frames=0;
  while((end-car.x)*dir>1&&frames++<490){
   advanceCar(car,{forward:car.speed<10},1/30,open,blocked,false,modern);
   assert(car.speed>5&&Math.abs(car.y)<.2&&!car.airborne,'Blocked passage at '+[car.x,car.z]);
   counters.frames++;
  }
  assert((end-car.x)*dir<=1,'Did not complete the Sound City drive');
  counters.drives++;
 }
}
console.log(JSON.stringify({ok:true,...counters,...model.stats}));
