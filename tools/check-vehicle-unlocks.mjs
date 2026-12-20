// Pure milestones, saved discovery migration, and actual observer gating.
// Usage: node tools/check-vehicle-unlocks.mjs [OUTPUT_RECEIPT]
import assert from 'node:assert/strict';
import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {vehicleUnlockSteps,isRewardVehicle,vehicleUnlockStep,playTimeLabel} from '../dist/vehicle-unlocks.mjs';
import {createActivePlayClock} from '../dist/exploration-activity.mjs';
import {createExplorationProgress} from '../dist/exploration-progress.mjs';
import {explorationCatalog,createExplorationObserver,vehicleProgressId} from '../dist/exploration-catalog.mjs';
import {fleetHomes,createDriveState} from '../dist/driving.mjs';

const ids=vehicleUnlockSteps.map(step=>step.id),key='galleria-exploration-v1';
const expected=[
 'ecto-1','a-team-van','tmnt-van','kitt','jurassic-explorer','mystery-machine',
 'simpsons-sedan','inspectormobile','kaneda-bike','batmobile-1989','optimus-prime',
 'airwolf','ferris-ferrari','cobra-hiss','benny-cab','thundertank'
];
assert.deepEqual(ids,expected,'Preserve the collection and order');
assert(Object.isFrozen(vehicleUnlockSteps)&&vehicleUnlockSteps.every(Object.isFrozen));
assert.equal(new Set(ids).size,16);
const milestones=[90,180,270,360,480,600,720,840,960,1080,1200,1320,1440,1560,1680,1800];
for(const [index,step] of vehicleUnlockSteps.entries()){
 assert.equal(step.seconds,milestones[index]);assert.equal(step.goals,2*(1+index));
 assert.equal(step.interval,index<4?90:120);
 assert.equal(vehicleUnlockStep(step.id),step);assert(isRewardVehicle(step.id));
 assert.equal(fleetHomes.filter((home,i)=>vehicleProgressId(home,i)===step.id).length,1,'One stable identity per vehicle');
}
assert.equal(playTimeLabel(90),'1:30');assert.equal(playTimeLabel(1800),'30:00');
for(const id of ['delorean','lafd-truck-88','angelyne-corvette','montana-realty-van','car-0']){
 assert.equal(isRewardVehicle(id),false);assert.equal(vehicleUnlockStep(id),undefined);
}

function memory(initial){
 let value=initial;return {writes:0,getItem:name=>name===key?value:null,
  setItem(name,next){assert.equal(name,key);this.writes++;value=next},get value(){return value}};
}
const catalog={areas:['visit'],interactions:['action'],props:['prop'],eggs:['egg'],
 cars:[...ids,'delorean'],specials:[...ids,'delorean'],eras:['brick'],portals:['screen']};
const create=(options={})=>createExplorationProgress({catalog,storage:null,...options});
const earlyCatalog={...catalog,areas:Array.from({length:100},(_,i)=>'early-'+i)};
const run=(p,n)=>{for(let i=0;i<n;i++)p.advanceVehicleTime(1)};
function visits(p,count){
 for(const id of earlyCatalog.areas.slice(0,count))p.discover('areas',id);
}
// Repeat the reported rapid drive. Feed the live activity clock synthetic
// RAF timestamps at three rates, with 100 visits already in the journal.
for(const fps of [1,13,60]){
 const p=create({catalog:earlyCatalog}),clock=createActivePlayClock();
 visits(p,100);const before=p.snapshot();
 assert(before.percent>48);assert.deepEqual(before.unlockedVehicles,[]);
 assert.deepEqual(p.takeVehicleUnlocks(),[]);
 clock.advance(0,{held:true});
 for(let frame=1;frame<=1800*fps;frame++){
  const seconds=frame/fps,elapsed=clock.advance(1000*seconds,{held:true});
  const earned=p.advanceVehicleTime(elapsed);
  const index=milestones.indexOf(seconds);
  if(earned||index>=0){
   assert(index>=0&&earned,'Unexpected reward at '+seconds+'s at '+fps+' fps');
   assert.deepEqual(p.takeVehicleUnlocks(),[vehicleUnlockSteps[index]]);
   assert.deepEqual(p.takeVehicleUnlocks(),[]);
  }
  if(frame%fps===0){
   const state=p.snapshot();
   assert.equal(state.totalFound,before.totalFound);assert.equal(state.percent,before.percent);
   assert.deepEqual(state.unlockedVehicles,ids.slice(0,milestones.filter(t=>t<=seconds).length));
  }
 }
 assert.equal(p.snapshot().nextVehicle,null);
}
// When time is plentiful and goals are scarce, bank just one leg. A burst
// of new goals or a reload may never queue successive cars.
const waiting=create({catalog:earlyCatalog});
run(waiting,3600);assert.equal(waiting.snapshot().percent,0);assert.deepEqual(waiting.takeVehicleUnlocks(),[]);
assert.equal(waiting.snapshot().nextVehicle.goalsLeft,2);
assert.equal(waiting.snapshot().nextVehicle.secondsLeft,0);
visits(waiting,1);run(waiting,30);assert.deepEqual(waiting.takeVehicleUnlocks(),[]);
visits(waiting,100);assert.deepEqual(waiting.takeVehicleUnlocks(),[]);
run(waiting,1);assert.deepEqual(waiting.takeVehicleUnlocks(),[vehicleUnlockSteps[0]]);
run(waiting,89);assert.deepEqual(waiting.takeVehicleUnlocks(),[]);
run(waiting,1);assert.deepEqual(waiting.takeVehicleUnlocks(),[vehicleUnlockSteps[1]]);
for(const bad of [0,-1,NaN,Infinity,3200,'30',null])assert.equal(waiting.advanceVehicleTime(bad),false);
assert.equal(waiting.snapshot().nextVehicle.secondsLeft,90);

// No auto-award from a high percentage, old elapsed time or old driving
// credit. Existing earned cars remain earned even after catalog growth.
const legacy=memory(JSON.stringify({version:1,activeSeconds:20000,discovered:{areas:earlyCatalog.areas,cars:ids,specialDriven:ids}}));
const migrated=create({catalog:earlyCatalog,storage:legacy});
assert.deepEqual(migrated.snapshot().unlockedVehicles,[]);
assert.deepEqual(migrated.snapshot().discovered.cars,ids);
assert.equal(migrated.snapshot().counts.specialFound.found,16);
assert.equal(JSON.parse(legacy.value).version,3);
assert.deepEqual(migrated.takeVehicleUnlocks(),[]);
const catchupStore=memory(),catchup=create({catalog:earlyCatalog,storage:catchupStore});
visits(catchup,32);
const writes=catchupStore.writes;run(catchup,45);catchup.flush();
assert.equal(catchupStore.writes-writes,5,'Four checkpoints and a page-hide flush');
const half=create({catalog:earlyCatalog,storage:catchupStore});
assert.equal(half.snapshot().nextVehicle.secondsLeft,45);
assert.deepEqual(half.takeVehicleUnlocks(),[]);
run(half,44);assert.deepEqual(half.takeVehicleUnlocks(),[]);
run(half,1);assert.deepEqual(half.takeVehicleUnlocks(),[vehicleUnlockSteps[0]]);
const grown=create({catalog:{...earlyCatalog,props:Array.from({length:900},(_,i)=>'p'+i)},storage:catchupStore});
assert(grown.snapshot().percent<5);assert(grown.isVehicleUnlocked('ecto-1'));assert.deepEqual(grown.takeVehicleUnlocks(),[]);
const beforeReplay=grown.snapshot().discovered;
grown.restartVehicleRewards();assert.deepEqual(grown.snapshot().discovered,beforeReplay);
assert.equal(grown.snapshot().nextVehicle.secondsLeft,90);assert.deepEqual(grown.snapshot().unlockedVehicles,[]);
run(grown,90);assert.deepEqual(grown.takeVehicleUnlocks(),[vehicleUnlockSteps[0]]);
const earnedStore=memory(JSON.stringify({version:2,discovered:{areas:['early-0']},unlockedVehicles:ids}));
const earned=create({catalog:earlyCatalog,storage:earnedStore}),earnedSnapshot=earned.snapshot();
assert(earnedSnapshot.percent<3);assert.deepEqual(earnedSnapshot.discovered.areas,['early-0']);
assert.deepEqual(earnedSnapshot.unlockedVehicles,ids);assert(ids.every(id=>earned.isVehicleUnlocked(id)));
assert.deepEqual(earned.takeVehicleUnlocks(),[],'Previously earned vehicles must not replay after a milestone change');
const earnedReload=create({catalog:earlyCatalog,storage:earnedStore});
assert.deepEqual(earnedReload.snapshot(),earnedSnapshot);assert.deepEqual(earnedReload.takeVehicleUnlocks(),[]);
const unsafe=memory(JSON.stringify({version:2,discovered:{},unlockedVehicles:['ecto-1','ecto-1','unknown',null,{},'car-0']}));
const sanitized=create({storage:unsafe});assert.deepEqual(sanitized.snapshot().unlockedVehicles,['ecto-1']);
assert.deepEqual(JSON.parse(unsafe.value).unlockedVehicles,['ecto-1']);
const futureRaw=JSON.stringify({version:4,discovered:{areas:['visit']},unlockedVehicles:[...ids]}),futureStore=memory(futureRaw);
const future=create({storage:futureStore});future.discover('areas','visit');future.flush();
assert.equal(futureStore.writes,0);assert.equal(futureStore.value,futureRaw);
assert(future.snapshot().sessionOnly);assert.equal(future.takeVehicleUnlocks().length,0);
const failed=create({storage:{getItem(){return null},setItem(){throw Error('quota')}}});
failed.discover('areas','visit');failed.discover('interactions','action');assert(failed.snapshot().sessionOnly);
assert.equal(failed.takeVehicleUnlocks().length,0);run(failed,90);
assert(failed.isVehicleUnlocked('ecto-1'),'Storage failure must retain live earned rewards');
const beforeReset=catchup.resetRevision;catchup.reset();
assert.equal(catchup.resetRevision,beforeReset+1);assert.equal(catchup.snapshot().percent,0);
assert.deepEqual(catchup.snapshot().unlockedVehicles,[]);assert.deepEqual(catchup.takeVehicleUnlocks(),[]);
assert.equal(create({storage:catchupStore}).snapshot().percent,0);

// The real catalogue can reach the last milestone without discovering or
// driving a locked reward. Even the optional car-music action is omitted.
const independent=createExplorationProgress({catalog:explorationCatalog,storage:null});
for(const group of ['areas','interactions','props','eggs','eras','portals']){
 for(const {id} of explorationCatalog[group])if(id!=='car-music')independent.discover(group,id);
}
assert.equal(independent.snapshot().unlockedVehicles.length,0);
run(independent,1800);
const independentSnapshot=independent.snapshot();
assert(independentSnapshot.percent<100,'Time alone is not completion');
assert.deepEqual(independentSnapshot.unlockedVehicles,ids,'All sixteen rewards are reachable without reward-vehicle credit');
for(const group of ['cars','specialFound','specialDriven'])assert.deepEqual(independentSnapshot.discovered[group],[]);
assert.equal(independent.takeVehicleUnlocks().length,16);assert.deepEqual(independent.takeVehicleUnlocks(),[]);

// The production observer cannot find or drive a locked car even when its
// finite coordinates exist, and a full reset discards partial driving credit.
const progress=createExplorationProgress({catalog:explorationCatalog,storage:null});
const observer=createExplorationObserver(progress),cars=fleetHomes.map(createDriveState);
const slot=fleetHomes.findIndex(home=>home.id==='ecto-1'),car=cars[slot];
Object.assign(car,{x:568,z:631,y:0,available:true});
const pose={era:'photo',gx:car.x,gz:car.z,height:car.y,yaw:0,cars};
observer.sample(pose);assert(!progress.has('specialFound','ecto-1'));
assert.equal(observer.recordDriving(slot,100),false);assert(!progress.has('cars','ecto-1'));
function earnFirst(){
 for(const area of explorationCatalog.areas.slice(0,2))progress.discover('areas',area.id);
 run(progress,90);
 assert(progress.isVehicleUnlocked('ecto-1'));
}
earnFirst();car.available=false;observer.sample(pose);assert(!progress.has('specialFound','ecto-1'));
car.available=true;observer.sample({...pose,era:'wilderness'});assert(!progress.has('specialFound','ecto-1'));
observer.sample(pose);assert(progress.has('specialFound','ecto-1'));
assert.equal(observer.recordDriving(slot,1.99),false);assert.equal(observer.recordDriving(slot,.01),true);
assert(progress.has('specialDriven','ecto-1'));assert.equal(observer.recordDriving(slot,50),false);
progress.reset();earnFirst();
assert.equal(observer.recordDriving(slot,.1),false,'Reset must discard the observer previous drive distance');
assert.equal(observer.recordDriving(slot,1.89),false);assert.equal(observer.recordDriving(slot,.01),true);

const repo=fileURLToPath(new URL('../',import.meta.url)),sourceFiles={};
for(const file of ['dist/vehicle-unlocks.mjs','dist/exploration-progress.mjs','dist/exploration-catalog.mjs','dist/driving.mjs']){
 const bytes=await readFile(path.join(repo,file));sourceFiles[file]=createHash('sha256').update(bytes).digest('hex');
}
const receipt={version:2,status:'PASS',sourceFiles,steps:vehicleUnlockSteps,frameRates:[1,13,60],
 schemaMigration:'1 and 2 to 3, stable saved reward IDs and partial active legs',
 nonVehicleReachability:{percent:independentSnapshot.percent,rawPercent:independentSnapshot.rawPercent,rewards:independentSnapshot.unlockedVehicles.length,carDiscoveries:0,specialFound:0,specialDriven:0,carMusic:false},
 scenarios:['90 seconds to first and 30 minutes to last','no catch-up burst','one-shot announcements','no unlock discovery credit','quiet reload','earned rewards survive catalog growth','preserve earlier saves','restart just rewards',
 'sanitized saves','future-version protection','storage failure','full reset','all milestones reachable without vehicle credit','locked observer proximity/driving','wilderness hiding','reset driving distance']};
if(process.argv[2]){const output=path.resolve(process.argv[2]);await mkdir(path.dirname(output),{recursive:true});await writeFile(output,JSON.stringify(receipt,null,2)+'\n')}
console.log(JSON.stringify(receipt));
console.log('Vehicle unlocks passed at 1, 13 and 60 fps, from 90 seconds to 30 minutes, with quiet migration, replay, save and observer gates.');
