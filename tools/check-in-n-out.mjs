// A visit to 4444 Van Nuys, from the boulevard through the dining room
// on foot and around the kitchen with the regular steering and parked cars.
import assert from 'node:assert/strict';
import {SCALE,heightAt} from '../dist/plan.mjs';
import {worldDamage} from '../dist/world-damage.mjs';
import {getValleyDirectory,valleyLocation} from '../dist/valley-directory.mjs';
import {vanNuysVenturaX} from '../dist/valley-grid.mjs';
import {valleyLandmarks,valleyPoint,valleyRoof,valleyHeight} from '../dist/valley-places-plan.mjs';
import {dining} from '../dist/in-n-out-plan.mjs';
import {advanceCar,carBody,createDriveState,fleetHomes} from '../dist/driving.mjs';
import {createVehicleObstacleIndex} from '../dist/vehicle-obstacle-index.mjs';

const find=id=>valleyLandmarks.find(o=>o.id===id);
const restaurant=find('in-n-out'),hamlet=find('hamburger-hamlet'),cinema=find('sherman-oaks-cinema');
const local=(u,v)=>valleyPoint(restaurant,u,v);
assert.equal(restaurant.face,'W');
assert(hamlet.lot[2]<vanNuysVenturaX&&restaurant.lot[0]>vanNuysVenturaX);
assert(restaurant.z<hamlet.z&&SCALE*(hamlet.z-restaurant.z)<16,'Just north of Hamburger Hamlet');
assert(cinema.lot[3]<restaurant.lot[1]&&restaurant.lot[3]<find('fidelity-federal').lot[1]);
const service=[local(...dining.order),...dining.windows.map(v=>local(-33,v))];
const distance=([x,z],[a,b])=>Math.hypot(a-x,b-z);
const stats={steps:0,loops:0,frames:0};
function walk(era,path){
 let y=0;
 for(let j=1;j<path.length;j++){
  const a=path[j-1],b=path[j],n=Math.ceil(distance(a,b)*2);
  for(let i=0;i<=n;i++){
   const [x,z]=a.map((v,k)=>v+(b[k]-v)*i/n);
   y=heightAt(x,z,y,0,era==='brick',era==='modern');
   assert(Number.isFinite(y)&&Math.abs(y)<.16,era+' pedestrian obstruction at '+[x,z]);
   stats.steps++;
  }
 }
}

// Keep the queue on the property. Round all four corners so a car can
// drive this in one pass, including the turns off and back onto Van Nuys.
const lane=vanNuysVenturaX+14;
const route=[[lane,475]];
function line(x,z){
 const [a,b]=route.at(-1),n=Math.ceil(Math.hypot(x-a,z-b));
 for(let j=1;j<=n;j++)route.push([a+(x-a)*j/n,b+(z-b)*j/n]);
}
function bend(x,z,r,quarter,turn){
 for(let j=0;j<=40;j++){
  const theta=(quarter+turn*j/40)*Math.PI/2;
  line(x+r*Math.cos(theta),z+r*Math.sin(theta));
 }
}
bend(lane+26,409,26,2,1);
bend(1702,357,26,1,-1);
bend(1702,294,26,0,-1);
bend(lane+26,242,26,1,1);
line(lane,189);
const clamp=x=>Math.min(1,Math.max(0,x));
function drive(era,active){
 const cars=fleetHomes.map(o=>createDriveState(o));
 const car=createDriveState({...fleetHomes[active],p:route[0],y:-.11,yaw:0});
 cars[active]=car;
 const index=createVehicleObstacleIndex(cars);
 const obstacle=(x,z,y,m=0,i=-1)=>index.blocked(x,z,y,m,active,i);
 let cursor=0,stop=0,frames=0;
 while(cursor<route.length-3){
  const p=[car.x,car.z];
  while(cursor<route.length-1&&distance(p,route[cursor+1])<distance(p,route[cursor]))cursor++;
  assert(distance(p,route[cursor])<5,era+' left drive lane near '+p);
  if(stop<service.length){
   const [u,v]=service[stop],dx=u-car.x,dz=v-car.z;
   // Scenery must be on the driver's left and within view of the window.
   if(Math.abs(dx)<1&&Math.abs(dz)<10){
    assert(dx*Math.cos(car.yaw)+dz*Math.sin(car.yaw)<-5);
    stop++;
   }
  }
  const [x,z]=route[Math.min(cursor+14,route.length-1)];
  const angle=Math.atan2(x-car.x,car.z-z)-car.yaw;
  const lock=.65-.39*Math.min(1,car.speed/18);
  const steer=Math.atan(2*carBody(car).wheelbase*Math.sin(angle)/(SCALE*Math.hypot(x-car.x,z-car.z)))/lock;
  const controls={forward:car.speed<4.2,brake:car.speed>4.45,left:clamp(-steer),right:clamp(steer)};
  advanceCar(car,controls,1/30,era==='brick',obstacle,false,era==='modern');
  assert(++frames<1800&&car.speed>0&&!car.airborne&&Math.abs(car.y)<.16,era+' blocked at '+p);
 }
 assert.equal(stop,3,'Pass the menu, pay and pickup windows in order');
 assert(Math.abs(car.x-lane)<1&&car.z<194&&Math.cos(car.yaw)>.99);
 stats.frames+=frames;stats.loops++;
}
for(const era of ['brick','photo','modern']){
 worldDamage.setEra(era);
 const modern=era==='modern';
 const entry=getValleyDirectory(era).find(e=>e.key===restaurant.id);
 assert.equal(entry.name,'In-N-Out Burger');
 assert.equal(valleyLocation(...local(0,10),0,era),entry.name);
 walk(era,[entry.source.p,entry.source.target,local(0,11)]);
 walk(era,[[1520,350],[1554,309],local(0,54),local(0,11),local(0,5),local(0,11),local(58,11)]);
 for(const [u,v] of [...dining.booths,...dining.patio,...dining.palms,...dining.rearPalms,...dining.parking.map(([v,u])=>[u,v]),
  dining.marquee,dining.order,dining.counter,dining.station,dining.fountain,dining.kitchen])
  assert.equal(valleyHeight(...local(u,v),0,modern),null,'Solid fixture '+[u,v]);
 for(const [u,v,roof] of [[0,11,dining.roof],[0,45,dining.portal],[36,11,dining.portal]]){
  assert.equal(valleyRoof(...local(u,v),modern),roof);
  assert.equal(valleyHeight(...local(u,v),roof,modern),roof);
 }
 for(const active of [0,fleetHomes.findIndex(o=>o.profile==='DeLorean')])drive(era,active);
}
console.log({ok:true,...stats});
