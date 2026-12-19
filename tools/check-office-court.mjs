// Verify the old elevator and food court coordinates in the rebuilt site.
// Height/obstacle checks alone cannot reveal a panel left across a doorway.
import assert from 'node:assert/strict';
import * as T from '../dist/vendor/three.module.min.js';
import {world,SCALE,places,heightAt,RISE} from '../dist/plan.mjs';
import {officeCourt,modernFloorHeights,modernSiteObstacle,modernBuildings,modernPlaces} from '../dist/modern-galleria-plan.mjs';
import {buildModernGalleria} from '../dist/modern-galleria.mjs';
import {walkEraLanding} from '../dist/era-arrival.mjs';
import {baseFlightSolidHeight} from '../dist/delorean-flight.mjs';
import {vehicleArrivalSupport,createDriveState,fleetHomes} from '../dist/driving.mjs';
import {worldDamage} from '../dist/world-damage.mjs';

worldDamage.setEra('modern');
const h=officeCourt.floor,scene=new T.Scene();
const makeCanvas=()=>({getContext:()=>new Proxy({},{
 get:(_,key)=>key==='measureText'?text=>({width:String(text).length*20}):()=>{},set:()=>true
})});
const model=buildModernGalleria(scene,makeCanvas);
scene.updateMatrixWorld(true);
const height=(x,z,y)=>heightAt(x,z,y,0,false,true);
const ray=new T.Raycaster(),direction=new T.Vector3();
function at([x,z],y=h){
 const p=world([x,z]);return new T.Vector3(p[0],y,p[1]);
}
function visible(a,b,level){
 const start=at(a,h+level),end=at(b,h+level),length=start.distanceTo(end);
 ray.set(start,direction.subVectors(end,start).normalize());ray.near=.005;ray.far=length;
 const hit=ray.intersectObject(model.group,true)[0];
 assert(!hit,'Visible geometry blocks '+a+' to '+b+' at '+level+' m: '+hit?.object.material.name);
}
let steps=0,segments=0,rays=0;
function check(p){
 assert.equal(height(...p,h),h,'No support at '+p);
 assert(!modernSiteObstacle(...p,h,.22),'Walking clearance at '+p);
 steps++;
}
function walk(route){
 for(let i=1;i<route.length;i++){
  const a=route[i-1],b=route[i],n=Math.ceil(at(a).distanceTo(at(b))/.062);
  for(let j=0;j<=n;j++)check(a.map((v,k)=>v+(b[k]-v)*j/n));
  for(const level of [.14,.82,1.64,1.97]){visible(a,b,level);rays++}
  segments++;
 }
}
const original=places.find(p=>p.id==='elevator-court');
const garden=officeCourt.garden;
assert.equal(garden,modernBuildings.find(b=>b.id==='north-offices').holes[0]);
for(const id of ['elevator-court','photo-elevator-court','glass-lift','north-stairs','atrium','food','court-overlook']){
 const place=places.find(p=>p.id===id);
 const [x,z]=place.p;
 const r=walkEraLanding({x,z,y:place.level*RISE},'modern',height,modernSiteObstacle);
 assert.deepEqual(r,{x,z,y:h},id+' should only change elevation');
 check(place.p);
}
const east=[[212,184],[212,156],[238,156],[287,156],[305,156],[317,156]];
walk([original.p,[152,215],[212,215],...east]);
walk([[168.5,255],[169,215],[186,215],[186,184],...east]);
walk([[191,178],[191,184],[212,184]]);
walk([[143,215],[158,215],[158,156],[212,156]]);
walk([[317,156],[311,156],modernPlaces.find(p=>p.id==='modern-starbucks').p]);
for(const [i,door] of officeCourt.doors.entries()){
 const span=at(door.a).distanceTo(at(door.b)),p=door.a.map((v,k)=>(v+door.b[k])/2);
 for(const dx of [-.52,0,.52]){
  const from=[...p],to=[...p],along=door.axis;
  from[along]+=dx/SCALE;to[along]+=dx/SCALE;
  from[1-along]-=1/SCALE;to[1-along]+=1/SCALE;
  walk([from,to]);
 }
 assert(span>2,'Narrow opening '+i);
}
for(const f of officeCourt.fixtures)assert(modernSiteObstacle(...f.p,h),'Missing collision on '+f.type);
for(const [a,b] of officeCourt.walls){
 const p=a.map((v,i)=>(v+b[i])/2);
 assert(modernSiteObstacle(...p,h),'Missing wall at '+p);
}
for(const p of [original.p,[189,179],[217,156],[270,156]]){
 ray.set(at(p,h+1.6),direction.set(0,-1,0));ray.far=2;
 const floor=ray.intersectObject(model.group,true)[0];
 assert(floor&&Math.abs(floor.point.y-h)<.06,'Walking plane disagrees with floor at '+p);
}
for(const p of [original.p,[221,161],[269,151]]){
 assert(baseFlightSolidHeight(...p,true,false)>14,'Preserve office roofs');
 for(const level of modernFloorHeights.slice(1))assert.equal(height(...p,level),null,'No phantom office floor');
 const car=createDriveState(fleetHomes.find(o=>o.profile==='DeLorean'));
 assert.equal(vehicleArrivalSupport(car,...p,h,()=>false,true,false),null,'The lobby is pedestrian only');
}
console.log('Courtyard building passed',{steps,segments,rays,doors:officeCourt.doors.length,fixtures:officeCourt.fixtures.length});
