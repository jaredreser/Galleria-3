// Real driving and pedestrian-exit queries across formerly blocked pavement
// edges, with the actual solid-building and elevation exclusions still active.
import assert from 'node:assert/strict';
import {advanceCar,createDriveState,carExitPoint,canEnterCar} from '../dist/driving.mjs';
import {SCALE,heightAt} from '../dist/plan.mjs';
import {neighborhoodBuildings} from '../dist/neighborhood-infill-plan.mjs';
import {onBoulevard,streetGrid} from '../dist/road-grid.mjs';
import {valleyLandmarks,valleyPoint} from '../dist/valley-places-plan.mjs';
import {airportHayvenhurstX} from '../dist/valley-grid.mjs';
import {modernSiteObstacle,modernStairs} from '../dist/modern-galleria-plan.mjs';
import {portalHouses,backgroundBuildings} from '../dist/district-scenery.mjs';
import {freewayDeck,westPoint} from '../dist/freeway-plan.mjs';
import {riverPoints,riverHalfWidth} from '../dist/regional-roads-plan.mjs';

const eras=[{name:'1980s',open:true,modern:false},{name:'1990s',open:false,modern:false},{name:'2000s',open:false,modern:true}];
const tick=1/40;
function obstacle(era){return era.modern?modernSiteObstacle:()=>false;}
function step(car,controls,era,n=1){
 for(let i=0;i<n;i++)advanceCar(car,controls,tick,era.open,obstacle(era),false,era.modern);
}
function stopAndExit(car,era){
 step(car,{brake:true},era,100);
 assert.equal(car.speed,0);
 const exit=carExitPoint(car,era.open,obstacle(era),false,era.modern);
 assert(exit,`${era.name}: no pedestrian exit from ${car.x.toFixed(2)}, ${car.z.toFixed(2)}`);
 assert(canEnterCar(car,...exit.p,exit.height),'The driver must be able to re-enter after parking');
 assert.equal(heightAt(...exit.p,exit.height,0,era.open,era.modern),exit.height,'The exit must lie on a real walking surface');
}
// The service stations, monument, apartments and In-N-Out have other
// approaches. Use open spaces between the actual pillars and planters.
const stores=valleyLandmarks.filter(o=>o.corner&&!['union','mobil','basin-board','woods','in-n-out','tennis'].includes(o.kind));
assert.equal(stores.length,41);
function parkAtStore(o,era){
 const tag=era.name+' '+o.id;
 if(o.id==='dennys'){
  // The middle of Sherman Way has already started descending here.
  // Enter the forecourt from Hayvenhurst alongside the retaining wall.
  const z=valleyPoint(o,0,o.d/2+10)[1];
  const car=createDriveState({p:[airportHayvenhurstX,z],yaw:Math.PI/2,y:0});
  for(let n=0;n<310&&car.x<o.x-10;n++)step(car,{forward:car.speed<5,brake:car.speed>5.3},era);
  stopAndExit(car,era);
  const x=car.x;
  assert(Math.abs(x-o.x)<10&&Math.abs(car.z-z)<.01,tag+' cannot reach the central bay');
  step(car,{reverse:true},era,65);
  assert(car.x<x-10,tag+' cannot reverse out of the bay');
  return;
 }
 const offset=({'van-nuys-dmv':5,'jerrys-deli':-30,'springbok':5})[o.id]??0;
 const p=valleyPoint(o,offset,o.d/2+o.apron+13),[x,z]=valleyPoint(o,offset,0);
 const yaw=Math.atan2(x-p[0],p[1]-z);
 const car=createDriveState({p,yaw,y:onBoulevard(...p)?-.11:0});
 step(car,{forward:true},era,135);
 const distance=()=>Math.hypot(car.x-x,car.z-z)-o.d/2;
 // The yellow gable at Best Buy projects in front of the main wall.
 const before=distance();
 // Some entrances open onto an interior fixture instead of a blank wall.
 // Measure from its leading edge, with the same bumper tolerance.
 const edge={best:4.95,farm:12.75-o.d/2,thai:5.6-o.d/2};
 const gap=before-(edge[o.kind]??0);
 assert.equal(car.speed,0,tag+' did not stop at the building');
 assert(gap>6&&gap<9,tag+' body clearance at the front wall '+gap);
 stopAndExit(car,era);
 step(car,{reverse:true},era,65);
 assert(distance()>before+10,tag+' cannot back away from the storefront');
}
for(const era of eras){
 // The original square approach at z=200 crosses the curb and ends
 // at Ventura Optical. Test the wall here and the clear verge farther north.
 const front=neighborhoodBuildings.find(o=>o.name==='VENTURA OPTICAL').bounds[0];
 const optical=createDriveState({p:[501,200],yaw:Math.PI/2,y:-.11});
 step(optical,{forward:true},era,180);
 assert(optical.x>streetGrid.sepulveda[1]+15&&front-optical.x>6&&front-optical.x<10);
 assert.equal(optical.speed,0);
 stopAndExit(optical,era);
 for(const store of stores)parkAtStore(store,era);
 // Cross the east Sepulveda curb squarely and obliquely, then park on grass.
 for(const yaw of [Math.PI/2,Math.PI/2-.32]){
  const car=createDriveState({p:[501,-365],yaw,y:-.11});
  step(car,{forward:true},era,180);
  assert(car.x>620,`${era.name}: car stopped at a sidewalk edge`);
  assert.equal(car.y,0,'Street curb must join ordinary ground');
  stopAndExit(car,era);
  const before=car.x;
  step(car,{reverse:true},era,100);
  assert(car.x<before-20,'A parked off-road car must be able to reverse out');
 }
 // The other sidewalk and open-ground locations should not require a road flag.
 for(const p of [[454,240],[350,623],[15,200],[650,0],[900,300]]){
  const car=createDriveState({p,yaw:0,y:0}),start={...car};
  step(car,{forward:true},era,65);
  assert(Math.hypot(car.x-start.x,car.z-start.z)*SCALE>3,`${era.name}: open ground blocked at ${p}`);
  stopAndExit(car,era);
 }
 // Buildings whose interiors used to be protected only by the road whitelist.
 for(const building of [portalHouses[0],backgroundBuildings[3]]){
  const [w,n,e,s]=building.bounds,p=[(w+e)/2,s+25];
  const car=createDriveState({p,yaw:0,y:0});
  step(car,{forward:true},era,180);
  assert.equal(car.speed,0,'A visible neighborhood wall must remain solid');
  assert(car.z>s&&car.z<s+10,'Car should stop at the facade rather than an invisible distant border');
  stopAndExit(car,era);
 }
 // The exposed underground ramp cannot be entered sideways from street level.
 const shaft=createDriveState({p:[38,365],yaw:Math.PI/2,y:0});
 step(shaft,{forward:true},era,120);
 assert.equal(shaft.speed,0);assert(shaft.x<50,'Car crossed the open underground shaft');
 // Drive laterally toward the low garage stair, then beneath its high end.
 // Opening the apron must not allow the car to pass through solid treads.
 const lowStair=createDriveState({p:[185,-62],yaw:-Math.PI/2,y:0});
 step(lowStair,{forward:true},era,120);
 assert.equal(lowStair.speed,0,'The lowest pedestrian stair must remain solid');
 assert(lowStair.x>155&&lowStair.x<175,'Car should stop at the low flight rather than an apron boundary');
 stopAndExit(lowStair,era);
 const highStair=createDriveState({p:[185,-73.8],yaw:-Math.PI/2,y:0});
 step(highStair,{forward:true},era,120);
 assert(highStair.x<146,'Clear headroom beneath the high treads must remain drivable');
 assert.equal(highStair.y,0,'A car passing beneath the stair must stay on the ground');
 // Retaining walls are solid. As in check-vehicle-scenery, water
 // allows vehicles through while still preventing pedestrian entry.
 const freeway=createDriveState({p:westPoint([freewayDeck.east+25,40]),yaw:-Math.PI/2,y:0});
 step(freeway,{forward:true},era,150);
 assert.equal(freeway.speed,0);assert.equal(freeway.y,0);
 const river=riverPoints.find(p=>p[0]>700&&p[0]<800);
 const bank=createDriveState({p:[river[0],river[1]+riverHalfWidth+25],yaw:0,y:0});
 step(bank,{forward:true},era,150);
 assert(bank.speed>0&&bank.z<river[1]-riverHalfWidth,'Car completes the bank-to-bank crossing');
 assert.equal(bank.y,0);
 assert.equal(heightAt(...river,0,0,era.open,era.modern),null,'Pedestrians stay out of the river');
}
// The covered parking roof is normal outdoor ground in the rebuilt layout.
const modern=eras[2];
for(const p of [[150,290],[61,320]]){
 const car=createDriveState({p,yaw:0,y:0}),before={...car};
 step(car,{forward:true},modern,55);
 assert(Math.hypot(car.x-before.x,car.z-before.z)*SCALE>2,'Covered parking was mistaken for a hole');
 stopAndExit(car,modern);
}
const entrance=modernStairs.find(s=>s.id==='ventura-plaza-steps');
const raised=createDriveState({p:[entrance.a[0],entrance.a[1]+24],yaw:0,y:0});
step(raised,{forward:true},modern,120);
assert.equal(raised.speed,0);
assert(raised.z>entrance.a[1]&&raised.z<entrance.a[1]+10,'The car must stop at the actual raised plaza entrance, not an obsolete rectangular boundary');
console.log('Open-ground driving passed in all three mall eras.',{storefrontParking:eras.length*stores.length});
