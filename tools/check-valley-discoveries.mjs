// No browser required. Use each public camera, the same observer as the
// driving controller and a real serialized journal with pre-update progress.
import assert from 'node:assert/strict';
import {getValleyDirectory} from '../dist/valley-directory.mjs';
import {areaForAddress,streetFronts} from '../dist/valley-discoveries.mjs';
import {createExplorationObserver,explorationCatalog as catalog} from '../dist/exploration-catalog.mjs';
import {createExplorationProgress} from '../dist/exploration-progress.mjs';
import {valleyBounds,balboaX,victoryZ} from '../dist/valley-grid.mjs';
import {valleyLandmarks,valleyLots,valleyPoint,westScenery} from '../dist/valley-places-plan.mjs';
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
const areas=new Set(catalog.areas.map(o=>o.id)),sights=new Set(catalog.sights.map(o=>o.id));
assert.equal(sights.size,146);
for(const id of sights)assert(!areas.has(id));
const make=(storage=null)=>createExplorationProgress({catalog,storage});
const sample=(observer,era,[gx,gz],height)=>observer.sample({gx,gz,height,era});
const p=make(),observer=createExplorationObserver(p);
let stories=0,arrivals=0;
for(const era of ['brick','photo','modern']){
 const stops=getValleyDirectory(era);
 const ids=new Set(stops.map(o=>o.key));
 assert.equal(stops.length,era==='modern'?151:152);
 assert(!ids.has('seven-victory'));
 for(const goal of catalog.sights)assert.equal(ids.has(goal.id),!goal.p&&goal.eras.includes(era));
 for(const {id,p:point} of streetFronts){
  assert(!ids.has(id));
  assert.equal(heightAt(...point,0,0,era==='brick',era==='modern'),0,id+' has a clear approach');
  const journal=make(),probe=createExplorationObserver(journal);
  sample(probe,era,point,0);sample(probe,era,point,0);
  assert.deepEqual(journal.snapshot().discovered.sights,[id],'One street visit per frontage');
  sample(observer,era,point,0);
 }
 for(const entry of valleyLandmarks)assert(sights.has(entry.id)||areas.has(areaForAddress(entry.id)),entry.id+' has a goal');
 for(const {key:id,source} of stops){
  assert.equal(Number(sights.has(id))+Number(areas.has(areaForAddress(id))),1,'One required goal for '+id);
  if(!sights.has(id))continue;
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
  assert.deepEqual(journal.snapshot().discovered.sights,[id],id+' awards only the selected address');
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
assert.equal(arrivals,380);assert.equal(stories,87);
assert.equal(p.snapshot().counts.sights.found,146,'One journal entry per address');
assert(p.snapshot().percent<100);
const modern=make();
sample(createExplorationObserver(modern),'modern',getValleyDirectory('brick').find(o=>o.key==='comic-kid').source.p,0);
assert(!modern.has('sights','comic-kid'));
for(const text of ['Tupac','Snoop Doggy Dogg','Tha Dogg Pound','September 1996','Tarzana','2 of Amerikaz Most Wanted'])
 assert(valleyStory('can-am').body.includes(text));
for(const position of [[studio.x,victoryZ-10],[studio.x,studio.lot[1]+8],[studio.x,studio.z-16]])
 assert.equal(nearbyValleyStory(...position,0,'photo')?.id,'can-am');

// Both lanes, the ice cream counter, the sleeve displays, and both sides
// of the plant have to work in person without a directory jump.
for(const era of ['brick','photo','modern'])for(const [id,u,v] of [
 ['fotomat',0,12.9],['fotomat',0,-12.9],['thrifty',44,24],
 ['wherehouse',50,17],['wherehouse',-50,17],['tillman',0,-47],
 ['tillman',0,victoryZ-site('tillman').z],['tillman',-44,91]
]){
 const point=valleyPoint(site(id),u,v),probe=make();
 assert.equal(heightAt(...point,0,0,era==='brick',era==='modern'),0,id+' approach');
 sample(createExplorationObserver(probe),era,point,0);
 assert.deepEqual(probe.snapshot().discovered.sights,[id]);
 assert.equal(probe.snapshot().counts.readings.found,0);
 assert.equal(nearbyValleyStory(...point,0,era)?.id,id);
 assert.equal(nearbyValleyStory(...point,0,'wilderness'),null);
}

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
assert(route[2][0]>=35&&route[2][1]<20,'Three busy roads are a small part of a complete visit');
assert(route.every(([,percent,cars])=>cars===0&&percent<20));
assert.equal(road.snapshot().counts.cars.found,0);
assert.equal(road.snapshot().counts.readings.found,0,'A drive past every history opens no cards');
assert.deepEqual(road.takeVehicleUnlocks(),[]);
for(let t=0;t<600;t++)road.advanceVehicleTime(1);
assert.equal(road.snapshot().percent,route[2][1]);
assert.deepEqual(road.takeVehicleUnlocks(),vehicleUnlockSteps.slice(0,6));

// Unlike the two specific histories, the old single "read a story" action
// did not identify a card. Do not guess it from a drive-by or found prop.
const previous=vehicleUnlockSteps.slice(0,4).map(o=>o.id);
const old={areas:catalog.areas.slice(0,28).map(a=>a.id),sights:['can-am'],eggs:['tribute-sound-city'],
 interactions:['read-galleria-history','read-los-encinos','read-valley-story','ride-glass-lift']};
let saved=JSON.stringify({version:2,discovered:old,unlockedVehicles:previous});
const storage={getItem:()=>saved,setItem:(_,value)=>{saved=value}};
const resumed=make(storage),state=resumed.snapshot();
assert.equal(state.totalGoals,514);assert.equal(state.totalFound,33);
assert.deepEqual(state.discovered.readings,['read-galleria-history','read-los-encinos']);
assert.deepEqual(state.discovered.interactions,['ride-glass-lift']);
assert.deepEqual(state.unlockedVehicles,previous);
assert.deepEqual(resumed.takeVehicleUnlocks(),[]);
assert(!resumed.discover('sights','can-am'));
assert(resumed.discover('readings','story-can-am'));
assert(resumed.discover('readings','story-sound-city'));
assert(!resumed.has('readings','tribute-sound-city'));
assert(resumed.discover('readings','tribute-sound-city'));
assert(!resumed.discover('readings','story-can-am'));
const restored=make(storage);
assert.deepEqual(restored.snapshot(),resumed.snapshot());assert.deepEqual(restored.takeVehicleUnlocks(),[]);
restored.reset();assert.equal(make(storage).snapshot().counts.sights.found,0);

// A visit to the old cleaner counts once even if both names are saved.
for(const sights of [['encino-cleaners'],['chevys','encino-cleaners']]){
 saved=JSON.stringify({version:3,discovered:{sights},vehicleSeconds:85});
 const prior=make(storage);
 assert.deepEqual(prior.snapshot().discovered.sights,['chevys']);
 assert(!prior.discover('sights','chevys'));
 assert(prior.discover('sights','jerrys-deli'));
 assert.deepEqual(make(storage).snapshot().discovered.sights.sort(),['chevys','jerrys-deli']);
}
// Withhold every goal in turn, including each address and text as the
// last missing item. Nothing else may compensate or round up to 100%.
const all=Object.fromEntries(Object.entries(catalog).map(([g,entries])=>[g,entries.map(e=>e.id)]));
all.specialFound=all.specialDriven=all.specials;delete all.specials;
let withheld=0;
for(const [group,list] of Object.entries(all))for(const id of list){
 const discovered={...all,[group]:list.filter(v=>v!==id)};
 if(group==='specialFound')continue; // A driven specialty car is already found.
 const journal=make({getItem:()=>JSON.stringify({version:3,discovered}),setItem(){}});
 const almost=journal.snapshot();
 assert.equal(almost.totalFound,513);assert.equal(almost.percent,99,group+' '+id);
 assert(journal.discover(group,id));assert.equal(journal.snapshot().percent,100);
 assert(!journal.discover(group,id));withheld++;
}
assert.equal(withheld,514-catalog.specials.length);
console.log({arrivals,stories,route,sights:sights.size,withheld,total:state.totalGoals});
