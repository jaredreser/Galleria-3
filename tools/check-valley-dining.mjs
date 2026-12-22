// Run from the repository root with node tools/check-valley-dining.mjs.
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {heightAt} from '../dist/plan.mjs';
import {valleyPoint,valleyLandmarks,valleyHeight,valleyRoof} from '../dist/valley-places-plan.mjs';
import {galleryCourt} from '../dist/valley-additions-plan.mjs';
import {losEncinosPark as park,losEncinosParkPoint as parkPoint} from '../dist/los-encinos-plan.mjs';
import {nearbyLosEncinosStory} from '../dist/los-encinos-reader.mjs';
import {cornersGroundBlocked,hayvenhurstCorners} from '../dist/hayvenhurst-corners-plan.mjs';
import {hayvenhurstRoad,venturaCenterZ,streetGrid} from '../dist/road-grid.mjs';
import {getValleyDirectory} from '../dist/valley-directory.mjs';
import {worldDamage} from '../dist/world-damage.mjs';
import {nearbyValleyStory} from '../dist/valley-stories.mjs';
import {createExplorationObserver,explorationCatalog} from '../dist/exploration-catalog.mjs';
import {createExplorationProgress} from '../dist/exploration-progress.mjs';

const added=['tapia-bros','boston-market','lana-thai','subway','el-torito','pho-999','cpk','chin-chin'];
const landmark=id=>valleyLandmarks.find(o=>o.id===id);
const project=(id,u,v)=>valleyPoint(landmark(id),u,v);
const court=landmark('encino-place'),shop=landmark('subway'),lakeside=landmark('el-torito');
const thai=landmark('lana-thai'),market=landmark('gelsons-van-nuys');
assert.equal(thai.face,'E');assert.equal(market.face,'W');
// Both frontages follow the bend of Van Nuys. The outward normal of
// the Thai dining room must point toward the grocery store across the road.
const [ax,az]=valleyPoint(thai,0,1),dx=market.x-thai.x,dz=market.z-thai.z;
assert(thai.lot[2]<market.lot[0]&&((ax-thai.x)*dx+(az-thai.z)*dz)/Math.hypot(dx,dz)>.95);
assert.equal(shop.face,'N');assert(shop.lot[1]>venturaCenterZ(shop.x)+40);
assert(shop.lot[0]>hayvenhurstRoad.centerX&&shop.lot[2]<streetGrid.sepulveda[0]);
assert(Math.abs(shop.x-court.x-galleryCourt.center)*.31<16);
assert.equal(lakeside.face,'W');
const water=park.pond.bankOutline.map(p=>parkPoint(...p));
assert(Math.max(...water.map(p=>p[0]))<lakeside.lot[0]);
assert(water.some(p=>p[1]<lakeside.z)&&water.some(p=>p[1]>lakeside.z));
const [plaza]=hayvenhurstCorners.buildings;
assert.equal(plaza.floors,6);assert.equal(plaza.footprint.length,21);
assert(plaza.bounds[1]>lakeside.lot[3],'Clear the entire patio and the office return');
assert.equal(landmark('wagon').z,-2600+32);

// Freeze the v15 directory, except for the requested edits to these
// addresses. Keep checking their original slot, id, name and region too.
const moved=new Set(['home-savings','balboa-golf','sepulveda-drive-in','best-buy','gelsons-van-nuys',
 'van-nuys-dmv','thrifty','fotomat','wherehouse','tapia-bros','lana-thai','pho-999']);
const changedAddress=new Set(['home-savings','balboa-golf','van-nuys-dmv','thrifty','fotomat','wherehouse',
 'tapia-bros','pho-999']);
function proof({key,id,name,label,address,region,source},modern){
 const changedName=key==='balboa-golf'||modern&&(key==='blockbuster-video'||key==='toys-r-us');
 return [key,id,changedName?null:name,changedName?null:label,
  changedAddress.has(id)||modern&&id==='mels-drive-in'?null:address,region,moved.has(id)?null:source.p];
}
const prior={
 brick:'0a4b8e3640752f8465536a5753b72a7fcc44bc19e78ee0477e081607c60d94ae',
 photo:'920fcaae8a1fbfa1f60ebf9f711fd88232c299ad792c3bd3570df665ce786118',
 modern:'9ae25045f1366a35c4c3ae1c3527bd5cf97c482855b399b4a9a61e631a00a8d8',
};
let steps=0,approaches=0;
for(const [era,hash] of Object.entries(prior)){
 const modern=era==='modern',brick=era==='brick';
 worldDamage.setEra(era);
 const entries=getValleyDirectory(era);
 const previous=entries.slice(0,-5).map(o=>proof(o,modern));
 assert.equal(createHash('sha256').update(JSON.stringify(previous)).digest('hex'),hash);
 assert.deepEqual(entries.slice(-13,-5).map(e=>e.id),added);
 const stop=id=>entries.find(q=>q.id===id);
 assert(stop('cpk').point[0]<court.x&&court.x<stop('chin-chin').point[0]);
 const foot=(x,z)=>heightAt(x,z,0,0,brick,modern);
 // Sidewalks are level, and the street is 11 cm below the curb.
 const clear=p=>[0,-.11].includes(foot(...p));
 function walk(id,a,b){
  const [x,z]=a,dx=b[0]-x,dz=b[1]-z,n=Math.ceil(Math.hypot(dx,dz)*2);
  for(let i=0;i<=n;i++){
   const p=[x+dx*i/n,z+dz*i/n];
   assert(clear(p),era+' blocked '+id+' at '+p);
   if(id==='el-torito')assert(!cornersGroundBlocked(...p));
   steps++;
  }
 }
 // Walk off the pond loop, through the gap in the rail and up to the doors.
 walk('el-torito',parkPoint(18.4,58),project('el-torito',0,17));
 walk('tapia-bros',project('tapia-bros',-55,0),project('tapia-bros',27,0));
 walk('tapia-bros',project('tapia-bros',-12,25),project('tapia-bros',-12,0));
 walk('lana-thai',project('lana-thai',0,32),project('lana-thai',0,7));
 for(const side of [-1,1]){
  walk('lana-thai',project('lana-thai',side*9,9),project('lana-thai',side*9,-10));
  const u=galleryCourt.wing*side;
  walk('encino-place',valleyPoint(court,u,41),valleyPoint(court,u,79));
 }
 for(const [id,u,v] of [['tapia-bros',-66,6],['lana-thai',0,0],['el-torito',-10,26]]){
  assert.equal(foot(...project(id,u,v)),null,id+' fixture should be solid');
 }
 for(const [id,u,v,roof] of [['tapia-bros',-12,0,5.21],['lana-thai',0,8,5.31],
  ['encino-place',-43,44,7.04],['encino-place',43,44,3.62]]){
  const p=project(id,u,v);
  assert.equal(valleyRoof(...p,modern),roof);
  assert.equal(valleyHeight(...p,0,modern),undefined);
 }
 for(const [id,p] of [
  ...added.map(id=>[id,stop(id).source.p]),
  ['tapia-bros',project('tapia-bros',-42,0)],['tapia-bros',project('tapia-bros',42,0)],
  ['lana-thai',project('lana-thai',9,-4)],['subway',project('subway',4,23)],
  ['pho-999',project('pho-999',0,48)],['boston-market',project('boston-market',0,25)],
  ['el-torito',project('el-torito',0,33)],['cpk',valleyPoint(court,-43,44)],
  ['chin-chin',valleyPoint(court,43,44)]
 ]){
  assert(clear(p),id+' arrival');
  assert(!nearbyLosEncinosStory(...p,0));
  assert.equal(nearbyValleyStory(...p,0,era)?.id,id,era+' '+id+' story');
  const progress=createExplorationProgress({catalog:explorationCatalog,storage:null});
  createExplorationObserver(progress).sample({gx:p[0],gz:p[1],height:0,era});
  assert.deepEqual(progress.snapshot().discovered.sights,[id]);
  assert.equal(progress.snapshot().counts.readings.found,0);
  approaches++;
 }
 for(const id of ['twenty-video','gelsons-van-nuys','encino-place','encino-car-wash'])
  assert(!nearbyValleyStory(...stop(id).source.p,0,era),id+' should keep its own arrival');
}
assert.equal(getValleyDirectory('wilderness').length,0);
console.log({steps,approaches,previousAddresses:147,diningStops:added.length});
