// Follow the printed guide with the production steering and vehicle obstacle
// callbacks. No resets, special powers or repositioning during the drive.
// An optional --trace saves the 1980s poses for offline scene review.
import assert from 'node:assert/strict';
import {writeFileSync} from 'node:fs';
import {easternHouse} from '../dist/eastern-house-plan.mjs';
import {SCALE} from '../dist/plan.mjs';
import {fleetHomes,createDriveState,carBody,advanceCar} from '../dist/driving.mjs';
import {createVehicleObstacleIndex} from '../dist/vehicle-obstacle-index.mjs';
import {worldDamage} from '../dist/world-damage.mjs';
import {balboaX,vanNuysX,vanNuysVenturaX,shermanZ,tunnel} from '../dist/valley-grid.mjs';
import {venturaCenterZ,onVentura} from '../dist/road-grid.mjs';
import {regionalAccessRoads,regionalAccessRoadAt} from '../dist/regional-access-plan.mjs';

const W=balboaX+11,N=shermanZ+10,E=vanNuysX-11,S=vanNuysVenturaX-11;
const ventura=x=>[x,venturaCenterZ(x)-9];
const fromIceland=process.argv.includes('--from-iceland');
const carport=easternHouse.bounds[0]+26;
const turn=45,route=[fromIceland?[1110,-1469]:ventura(691)],restrictions=[];
const distance=([x,z],[u,v])=>Math.hypot(x-u,z-v);
const blend=([x,z],[u,v],t)=>[x+(u-x)*t,z+(v-z)*t];
function straight(p){
 const from=route.at(-1),n=Math.ceil(distance(from,p));
 for(let j=1;j<=n;j++)route.push(blend(from,p,j/n));
}
function cornerTurn(from,corner,to){
 straight(from);
 const start=route.length;
 for(let i=1;i<=80;i++)route.push(blend(blend(from,corner,i/80),blend(corner,to,i/80),i/80));
 restrictions.push([start-38,route.length,6.8]);
}
if(fromIceland){
 // East on Burbank past Circus Liquor. Turn right at the parking sign,
 // then left into the private driveway. Keep the rest of the fleet parked.
 cornerTurn([1783,-1469],[1824,-1469],[1824,-1428]);
 cornerTurn([1824,-1360],[1824,-1331],[1853,-1331]);
 straight([carport,-1331]);
}else{
 cornerTurn(ventura(W+turn),ventura(W),[W,ventura(W)[1]-turn]);
 cornerTurn([W,N+turn],[W,N],[W+turn,N]);
 cornerTurn([E-turn,N],[E,N],[E,N+turn]);
 straight([E,-340]);
 const bend=route.length;
 // Follow the boulevard to the west of the center stripe on the southbound
 // side. Offset along the local normal where the road bends east.
 const curve=regionalAccessRoads.find(v=>v.id==='van-nuys').points;
 for(let i=1;i<curve.length-1;i++){
  const [x,z]=curve[i],[u,v]=curve[i-1],[a,b]=curve[i+1],k=11/Math.hypot(a-u,b-v);
  straight([x-(b-v)*k,z+(a-u)*k]);
 }
 restrictions.push([bend,route.length,10.4]);
 cornerTurn([S,ventura(S)[1]-turn],ventura(S),ventura(S-turn));
 straight(ventura(661));
}
const trace=process.argv.indexOf('--trace'),fps=48;
if(trace>=0)assert(process.argv[trace+1],'Supply a JSON output path after --trace');
const clamp=v=>Math.min(Math.max(0,v),1);
for(const era of ['brick','photo','modern']){
 worldDamage.setEra(era);
 const cars=fleetHomes.map(o=>createDriveState(o));
 const car=createDriveState({...fleetHomes[0],p:route[0],yaw:fromIceland?Math.PI/2:Math.atan2(-1,.06),y:-.11});
 cars[0]=car;
 const index=createVehicleObstacleIndex(cars),obstacle=(x,z,h,m=0,i=-1)=>index.blocked(x,z,h,m,0,i);
 const poses=[],wheelbase=carBody(car).wheelbase;
 let cursor=0,steps=0,length=0,low=0,maxDeviation=0;
 while(cursor<route.length-3){
  const p=[car.x,car.z];
  while(cursor<route.length-1&&distance(p,route[cursor+1])<distance(p,route[cursor]))cursor++;
  const d=distance(p,route[cursor]);
  maxDeviation=Math.max(d*SCALE,maxDeviation);
  assert(d<8,era+' route deviation '+d+' near '+p);
  const [x,z]=route[Math.min(cursor+Math.round(17+car.speed*.59),route.length-1)];
  const angle=Math.atan2(x-car.x,car.z-z)-car.yaw;
  const lock=.65-.39*Math.min(1,car.speed/18);
  const steer=Math.atan(2*wheelbase*Math.sin(angle)/(SCALE*Math.hypot(x-car.x,z-car.z)))/lock;
  const target=restrictions.find(([start,end])=>cursor>=start&&cursor<=end)?.[2]??(fromIceland&&car.x>=1700?6.1:12.6);
  const controls={forward:car.speed<target,brake:car.speed>target+.25,left:clamp(-steer),right:clamp(steer)};
  advanceCar(car,controls,1/fps,era==='brick',obstacle,false,era==='modern');
  steps++;
  length+=distance(p,[car.x,car.z])*SCALE;
  low=Math.min(low,car.y);
  assert(steps<350*fps&&car.speed>0&&!car.airborne&&Number.isFinite(car.y),era+' stopped near '+p);
  const belowRunway=car.z>tunnel.z-tunnel.halfWidth&&car.z<tunnel.z+tunnel.halfWidth&&car.x>=tunnel.west&&car.x<=tunnel.east;
  const driveway=fromIceland&&car.x>=1846&&Math.abs(car.z+1331)<4;
  assert(onVentura(car.x,car.z)||belowRunway||driveway||regionalAccessRoadAt(car.x,car.z),era+' left the street at '+p);
  if(trace>=0&&era==='brick')poses.push([car.x,car.y,car.z,car.yaw,car.speed]);
 }
 if(fromIceland){
  assert(Math.abs(car.x-carport)<6&&Math.abs(car.z+1331)<2&&Math.abs(car.y-.012)<.08,'Carport arrival');
  assert(length>290&&length<320,'Check the eastbound drive distance');
 }else{
  assert(Math.abs(low-tunnel.floor)<.02&&Math.abs(car.y+.11)<.02,'Runway depth and return to Ventura');
  assert(Math.abs(car.yaw-(Math.atan2(-1,.06)+2*Math.PI))<.01,'Four right turns, ending westbound');
  assert(length>3400&&length<3900,'Check the street guide distance');
 }
 console.log({era,frames:steps,metres:Math.round(length),seconds:Math.round(steps/fps),maxDeviationMetres:+maxDeviation.toFixed(2)});
 if(poses.length)writeFileSync(process.argv[trace+1],JSON.stringify({fps,poses}),{flag:'wx'});
}
