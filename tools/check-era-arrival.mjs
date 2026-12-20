// Validate the landing resolver against production navigation and parked
// vehicle geometry, including points a normal directory visit never reaches.
import assert from 'node:assert/strict';
import {SCALE,RISE,heightAt,inside,places,placeForEra,inCabin} from '../dist/plan.mjs';
import {fashionSquare as square,squarePoint} from '../dist/fashion-square-plan.mjs';
import {worldDamage} from '../dist/world-damage.mjs';
import {vehicleRamp} from '../dist/vehicle-ramp-plan.mjs';
import {createDriveState,fleetHomes,vehicleArrivalSupport,advanceCar} from '../dist/driving.mjs';
import {createVehicleObstacleIndex} from '../dist/vehicle-obstacle-index.mjs';
import {wildernessHeightAt,wildernessObstacle,wildernessTrees} from '../dist/wilderness.mjs';
import {farmyard,flock,rails,willows,windpump,wagon,tank,trough} from '../dist/wilderness-ranch-plan.mjs';
import {wildernessPoint,wildernessCabins,wildernessTipis,wildernessTuleDwellings,wildernessGeneralStore} from '../dist/wilderness-plan.mjs';
import {modernSiteObstacle,modernBuildings,modernPlaces,modernFloorHeights} from '../dist/modern-galleria-plan.mjs';
import {filmObstacle} from '../dist/movie-locations.mjs';
import {encinoOakGroundBlocked} from '../dist/encino-oak-plan.mjs';
import {losEncinosGroundBlocked} from '../dist/los-encinos-plan.mjs';
import {basinDam,basinLakes} from '../dist/sepulveda-basin-plan.mjs';
import {tunnel,tunnelHeight} from '../dist/valley-grid.mjs';
import {freewayDeck,freewayDeckHeight,westPoint,footPassage} from '../dist/freeway-plan.mjs';
import {walkEraLanding,carEraLanding} from '../dist/era-arrival.mjs';

const cars=fleetHomes.map(createDriveState),parking=createVehicleObstacleIndex(cars);
const driver=fleetHomes.findIndex(home=>home.profile==='DeLorean');
const delta=(p,hit)=>Math.hypot(hit.x-p[0],hit.z-p[1])*SCALE;
const counts={landings:0,exact:0,drivers:0,hover:0};
let largest=0;
for(const era of ['brick','photo','modern','wilderness']){
 const modern=era==='modern',past=era==='wilderness';
 worldDamage.setEra(era);vehicleRamp.setEra(era);
 const height=(x,z,h)=>past?wildernessHeightAt(x,z,h):heightAt(x,z,h,RISE,era==='brick',modern);
 const blockedCar=(x,z,h,m=0)=>!past&&parking.blocked(x,z,h,m,driver,-1);
 const blocked=(x,z,h,m=0)=>encinoOakGroundBlocked(x,z,h,0,era,m)||losEncinosGroundBlocked(x,z,h,0,m)||
  (past?wildernessObstacle(x,z,h,m):(modern?modernSiteObstacle(x,z,h,m):filmObstacle(x,z,h,era))||blockedCar(x,z,h,m));
 const wells=modernBuildings.flatMap(b=>(b.holes??[]).filter(p=>p!==b.office?.garden));
 const islands=basinLakes.flatMap(lake=>lake.islands);
 function walk(p,y=0,sameMall=false){
  const [x,z]=p,tag=era+' at '+[x,z,y].join(', ');
  const r=walkEraLanding({x,z,y},era,height,blocked,{sameMall});
  assert(r,'No arrival '+tag);
  assert.equal(height(r.x,r.z,r.y),r.y,'Missing support '+tag);
  assert(!blocked(r.x,r.z,r.y),'Body overlaps an obstacle '+tag);
  if(modern&&r.y===modernFloorHeights[0])assert(!wells.some(poly=>inside(r.x,r.z,poly)),'Enclosed light well '+tag);
  if(!past)assert(!islands.some(poly=>inside(r.x,r.z,poly)),'Isolated wildlife island '+tag);
  // An independent first walking step uses the previous height just like
  // the controller. A moving glass car is allowed to wait for its doors.
  const step=Array.from({length:16},(_,i)=>Math.PI*i/8).some(a=>{
   const u=r.x+Math.cos(a)*.47,v=r.z+Math.sin(a)*.47;
   return !blocked(u,v,r.y)&&Number.isFinite(height(u,v,r.y));
  });
  assert(step||inCabin(r.x,r.z),'Cannot take a step '+tag);
  const d=delta(p,r);
  counts.landings++;if(!d)counts.exact++;
  largest=Math.max(d,largest);
  assert(d<62,'Unexpected displacement of '+d+' metres '+tag);
  return r;
 }
 function drive(p,y=0,yaw=.36){
  const car={...cars[driver],x:p[0],z:p[1],y,yaw};
  const r=carEraLanding(car,era,blockedCar,blocked);
  assert(r&&Number.isFinite(r.y),'Unsupported arrival at '+p+' in '+era);
  assert(delta(p,r)<3,'Time machine displaced beyond a local clearance at '+p);
  counts.drivers++;
  if(r.hover){
   counts.hover++;assert.equal(delta(p,r),0);
   Object.assign(car,r,{flightMode:'hover',hoverTarget:r.y,flightBlend:1});
   for(let frame=0;frame<4;frame++)advanceCar(car,{},1/60,false,blockedCar,past,modern);
   assert(Math.abs(r.y-car.y)<.05,'The flight controller rejects the new hover height at '+p);
  }else{
   const fit=vehicleArrivalSupport(car,r.x,r.z,r.y,blockedCar,modern,past);
   assert(fit&&Math.abs(fit.y-r.y)<.01,'A bumper clips the landing at '+p);
  }
  return r;
 }
 // Enclosing the walk adds an entire floor. The same point should work
 // in both enclosed periods, then fall to grade when that floor is gone.
 for(const [u,v,h] of [[0,7,square.upper],[10,0,square.upper],[0,19,square.upper],
  [-8.5,39,square.upper],[29.5,1,square.upper/2],[-41.5,-1,square.upper/2]]){
  const p=squarePoint(u,v),r=walk(p,h);
  assert.equal(delta(p,r),0,'Fashion Square changed horizontal position at '+[era,u,v]);
  assert(Math.abs(r.y-(era==='brick'||past?0:h))<1e-6,'Wrong era floor at '+[era,u,v]);
 }
 // The west crosswalk became a shop. Allow a short safe step out of the
 // new display wall, while keeping the open-air and wilderness coordinates.
 const crosswalk=squarePoint(-26.5,12);
 const exit=walk(crosswalk);
 assert.equal(exit.x,crosswalk[0]);
 if(era==='brick'||past)assert.equal(exit.z,crosswalk[1]);
 else assert(exit.z<crosswalk[1]&&delta(crosswalk,exit)<2.8,'Return to the main concourse past the 1.02 m case');
 for(const p of [[568.125,631.75],[900,1200],[523,749],[1345,-173],[233,565],[-404,-550],[88,890]]){
  const g=height(...p,0);assert(Number.isFinite(g));
  assert.deepEqual(walk(p,g),{x:p[0],z:p[1],y:g});
  const c=drive(p,g,0);assert.equal(delta(p,c),0);assert.equal(c.y,g);
 }
 for(const p of [[152,216.5],[170,100],[190,178],[161,301],[129,85],[223,364],[266,360],[349,428],[441,374],[325,234]]){
  for(const y of [0,RISE,2*RISE])walk(p,y);
  drive(p);
 }
 for(const stop of [...places,...modernPlaces]){
  const q=placeForEra(stop,era==='photo'?'brick':'photo');
  if(!q?.p)continue;
  walk(q.p,q.height??(q.level||0)*RISE,!modern&&!past);
 }
 for(const p of [[-445,-1697],[-1179,-2018],[-750,-1110],[-1015,tunnel.z],[-554,tunnel.z],[140,-169],[413,245]]){
  walk(p);drive(p);
 }
 if(past){
  for(const obj of [...wildernessCabins,...wildernessTipis,...wildernessTuleDwellings,wildernessGeneralStore])walk(obj.p);
  for(const tree of wildernessTrees)walk([tree.x,tree.z]);
  for(const p of [windpump.p,wagon.p,wildernessPoint(wagon,-3.6,0),wildernessPoint(farmyard,...tank),
   wildernessPoint(farmyard,...trough),...flock.map(o=>o.p),...willows.map(o=>o.p),
   ...rails.map(([site,[x,z],[u,v]])=>wildernessPoint(site,(x+u)/2,(z+v)/2))]){
   const landing=walk(p);
   assert(delta(p,landing)>0,'Player should step clear of a newly appeared ranch feature');
   drive(p);
  }
 }else{
  assert.equal(walk([-750,-1110]).y,basinDam.height);
  assert.equal(walk([-1015,tunnel.z]).y,tunnelHeight(-1015));
  const point=westPoint([freewayDeck.east-20,(footPassage.north+footPassage.south)/2]);
  const p=walk(point,.025);assert.equal(delta(point,p),0);
  assert.equal(p.y,era==='brick'?.025:freewayDeckHeight(point[1]));
 }
 // Deliberately offset each row to sample both sides of walls and curbs.
 let i=0;
 for(let z=-70;z<525;z+=19.375)for(let x=-20+(i%3)*4.7;x<454;x+=21.25){
  walk([x,z],[0,1.2,RISE,5.7,2*RISE,10.2][i++%6]);
  if(i%19===1)drive([x,z]);
 }
}
assert(counts.hover>0);assert(counts.landings>3000);
console.log('Era arrivals passed',counts,'largest walking adjustment in metres',largest.toFixed(2));
