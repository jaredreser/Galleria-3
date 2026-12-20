// No browser required. Use each public camera, the same observer as the
// driving controller and a real serialized journal with pre-update progress.
import assert from 'node:assert/strict';
import {getValleyDirectory} from '../dist/valley-directory.mjs';
import {createExplorationObserver,explorationCatalog as catalog} from '../dist/exploration-catalog.mjs';
import {createExplorationProgress} from '../dist/exploration-progress.mjs';
import {valleyBounds,balboaX,victoryZ} from '../dist/valley-grid.mjs';
import {valleyLandmarks,valleyLots,westScenery} from '../dist/valley-places-plan.mjs';
import {venturaCenterZ} from '../dist/road-grid.mjs';
import {heightAt} from '../dist/plan.mjs';
import {nearbyValleyStory,valleyStory} from '../dist/valley-stories.mjs';
import {vehicleUnlockSteps} from '../dist/vehicle-unlocks.mjs';
import {distantBuildings} from '../dist/distant-neighborhood.mjs';

const [west,,east]=valleyBounds;
const site=id=>valleyLandmarks.find(o=>o.id===id);
const studio=site('can-am'),school=site('birmingham-high');
assert.equal(studio.face,'N');
assert(studio.lot[0]-west<15&&studio.lot[1]>victoryZ&&studio.lot[2]<balboaX);
assert(studio.lot[3]<-2142,'The studio ends before the velodrome bleachers');
assert(school.lot[2]<balboaX&&school.lot[3]<victoryZ);
assert(!site('seven-victory')&&site('seven-sherman'));
assert.equal(westScenery.length,2);
const pink=site('pink-cadillac'),bowl=site('corbin-bowl');
assert.equal(pink.x,bowl.x);
assert(pink.lot[3]<venturaCenterZ(pink.x)&&bowl.lot[1]>venturaCenterZ(bowl.x));
assert.equal(pink.face,'S');assert.equal(bowl.face,'N');
for(const o of westScenery){
 assert(o.lot[2]<west&&!valleyLots.includes(o),'No playable footprint past the road closure');
 for(const {bounds:[w,n,e,s]} of distantBuildings)
  assert(o.lot[0]>=e||o.lot[1]>=s||o.lot[2]<=w||o.lot[3]<=n,'Distant building overlaps '+o.name);
}
const areas=new Set(catalog.areas.map(o=>o.id)),bonus=new Set(catalog.sights.map(o=>o.id));
assert.equal(bonus.size,104);
for(const id of bonus)assert(!areas.has(id));
const make=(storage=null)=>createExplorationProgress({catalog,storage});
const sample=(observer,era,[gx,gz],height)=>observer.sample({gx,gz,height,era});
const p=make(),observer=createExplorationObserver(p);
let stories=0,arrivals=0;
for(const era of ['brick','photo','modern']){
 const stops=getValleyDirectory(era);
 const ids=new Set(stops.map(o=>o.id));
 assert.equal(stops.length,era==='modern'?129:130);
 assert(!ids.has('seven-victory'));
 for(const goal of catalog.sights)assert.equal(ids.has(goal.id),goal.eras.includes(era));
 for(const {id,source} of stops){
  if(!bonus.has(id))continue;
  const {p:point,height=0}=source;
  assert(point[0]>=west&&point[0]<=east);
  const floor=heightAt(...point,height,height,era==='brick',era==='modern');
  assert(Number.isFinite(floor)&&Math.abs(floor-height)<.35,'Unreachable '+id);
  const journal=make(),probe=createExplorationObserver(journal);
  sample(probe,'wilderness',point,0);
  sample(probe,era,point,30);
  assert.equal(journal.snapshot().counts.sights.found,0,'No time or altitude leak at '+id);
  sample(probe,era,point,height);
  assert(journal.has('sights',id),id+' missed a public arrival in '+era);
  const score=journal.snapshot().percent;
  sample(probe,era,point,height);
  assert.equal(journal.snapshot().percent,score,'Repeated visit rewarded '+id);
  sample(observer,era,point,height);arrivals++;
  if(!valleyStory(id))continue;
  const story=nearbyValleyStory(...point,height,era);
  assert.equal(story.id,id);
  assert.equal(nearbyValleyStory(...point,height,'wilderness'),null);
  assert(story.body.length>200);
  assert.equal(story.sources[0],story.source);
  for(const {url,label} of story.sources){assert.equal(new URL(url).protocol,'https:');assert(label)}
  stories++;
 }
}
assert.equal(arrivals,311);assert.equal(stories,36);
assert.equal(p.snapshot().counts.sights.found,104,'One journal entry per address');
assert(p.snapshot().percent<100);
const modern=make();
sample(createExplorationObserver(modern),'modern',getValleyDirectory('brick').find(o=>o.key==='comic-kid').source.p,0);
assert(!modern.has('sights','comic-kid'));
for(const text of ['Tupac','Snoop Doggy Dogg','Tha Dogg Pound','September 1996','Tarzana','2 of Amerikaz Most Wanted'])
 assert(valleyStory('can-am').body.includes(text));
for(const position of [[studio.x,victoryZ-10],[studio.x,studio.lot[1]+8],[studio.x,studio.z-16]])
 assert.equal(nearbyValleyStory(...position,0,'photo')?.id,'can-am');

// Sample a few lanes at 5.58 m intervals, close to a half-second tick at
// 25 mph. Do not grant credit for driving a car, props, or any other tasks.
const road=make(),drive=createExplorationObserver(road),route=[];
road.discover('eras','brick');
for(const [lo,hi,pos] of [
 [west+7,east-50,i=>[i,venturaCenterZ(i)+11,-.11]],
 [-3060,426,i=>[balboaX-13,i,0]],
 [west+7,east-50,i=>[i,victoryZ+12,0]]
]){
 for(let i=lo;i<=hi;i+=18){
  const [x,z,h]=pos(i);
  sample(drive,'brick',[x,z],h);
 }
 const {percent,counts,unlockedVehicles}=road.snapshot();
 route.push([counts.sights.found,percent,unlockedVehicles.length]);
}
assert(route[0][2]>=5&&route[0][2]<16);
assert.equal(route[2][2],16);
assert.equal(road.snapshot().counts.cars.found,0);
assert.deepEqual(road.takeVehicleUnlocks(),vehicleUnlockSteps);

// Growing the catalog must not reduce an existing percentage. Restore earned
// cars, catch up only on new rewards, and never count a bonus as a core goal.
const before=make();
for(const area of catalog.areas.slice(0,28))before.discover('areas',area.id);
const old=before.snapshot();
delete old.discovered.sights;
const previous=vehicleUnlockSteps.filter((_,i)=>old.percent>=10+5*i).map(o=>o.id);
let saved=JSON.stringify({version:2,discovered:old.discovered,unlockedVehicles:previous});
const storage={getItem:()=>saved,setItem:(_,value)=>{saved=value}};
const resumed=make(storage);
assert.equal(resumed.snapshot().percent,old.percent);assert.equal(resumed.snapshot().totalGoals,267);
assert.deepEqual(resumed.takeVehicleUnlocks().map(o=>o.id),old.unlockedVehicles.slice(previous.length));
assert(resumed.discover('sights','can-am'));
assert.equal(resumed.snapshot().totalFound,old.totalFound);
assert(resumed.snapshot().percent>old.percent);
const restored=make(storage);
assert.deepEqual(restored.snapshot(),resumed.snapshot());assert.deepEqual(restored.takeVehicleUnlocks(),[]);
restored.reset();assert.equal(make(storage).snapshot().counts.sights.found,0);
for(const [group,entries] of Object.entries(catalog)){
 if(group==='sights')continue;
 for(const {id} of entries)restored.discover(group==='specials'?'specialDriven':group,id);
}
assert.equal(restored.snapshot().percent,100);
assert.equal(restored.snapshot().counts.sights.found,0);
console.log({arrivals,stories,route,bonus:bonus.size,core:restored.snapshot().totalGoals});
