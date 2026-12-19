// Production door clearances, moving-car geometry, era finishes and exits.
// Frame-by-frame controller operation is covered in check-exploration-actions.
import assert from 'node:assert/strict';
import * as T from '../dist/vendor/three.module.min.js';
import {RISE,SCALE,world,heightAt,places,liftDeckEnd} from '../dist/plan.mjs';
import {liftPoint,liftLocal,liftHalfWidth,inCabin,nearLift} from '../dist/glass-lift-plan.mjs';
import {lowerEscalatorPoint} from '../dist/lower-plaza-plan.mjs';
import {filmObstacle} from '../dist/movie-locations.mjs';
import {holidayObstacle} from '../dist/holiday-court.mjs';

const counts={trips:0,steps:0,sightLines:0,doorRays:0,courseRays:0,landingSamples:0};
const byId=id=>places.find(p=>p.id===id).p;
function walk(route,from,to,car,era,holiday=false){
 let h=from;
 for(let i=1;i<route.length;i++){
  const [x,z]=route[i-1],dx=route[i][0]-x,dz=route[i][1]-z;
  const n=Math.ceil(Math.hypot(dx,dz)*SCALE/.052);
  for(let j=0;j<=n;j++){
   const a=x+dx*j/n,b=z+dz*j/n;
   const next=heightAt(a,b,h,car,era==='brick');
   const label=era+' at '+[a,b,h].map(t=>t.toFixed(2));
   assert(Number.isFinite(next)&&Math.abs(next-h)<.2,'Walk blocked '+label);
   assert(!filmObstacle(a,b,next,era),'Occupied '+label);
   if(holiday)assert(!holidayObstacle(a,b,next),'Seasonal obstruction '+label);
   h=next;counts.steps++;
  }
 }
 assert(Math.abs(h-to)<.001);counts.trips++;
}
const wait=liftPoint(0,4.5);
const plaza=[wait,[172,241],[168,240],[162,239],[162,244],[166,254],[166,264]];
const court=[byId('elevator-court'),[154,221],[156,227],[160,238],...plaza.slice(0,4).reverse()];
for(const era of ['brick','photo']){
 for(const car of [0,RISE,2*RISE]){
  walk(court,0,0,car,era,true);walk([...court].reverse(),0,0,car,era,true);
  for(const side of [-.36,0,.36]){
   const path=[...plaza,...[-.09,0,1,1.055].map(t=>lowerEscalatorPoint(t,side)),
    lowerEscalatorPoint(1.07),[139,233],[126,232],[139,233],[139,245],[143,252],[152,256],[152,264],[151,268]];
   walk(path,0,-RISE,car,era);walk([...path].reverse(),-RISE,0,car,era);
  }
 }
 for(const f of [0,1,2]){
  const y=f*RISE,away=(f+1)%3*RISE;
  for(const u of [-.38,0,.38]){
   const route=[liftPoint(u,9.4),liftPoint(u,0)];
   walk(route,y,y,y,era);walk([...route].reverse(),y,y,y,era);
   assert.equal(heightAt(...route[1],y,away,era==='brick'),null,'No walk into an empty shaft');
   assert(inCabin(...route[1])&&!nearLift(...route[1]));
   assert(nearLift(...liftPoint(u,2.22)));
  }
  if(f>0)for(const side of [-1,1]){
   const u=side*liftHalfWidth,end=liftDeckEnd(f,u);
   for(let v=1.55;v<end;v+=.09){
    assert.equal(heightAt(...liftPoint(u,v),y,y,era==='brick'),null,'Side rail is solid');
    assert.equal(heightAt(...liftPoint(side*1.35,v),y,y,era==='brick'),y,'Clear inside the rail');
   }
  }
 }
 for(const id of ['glass-lift','elevator-court','north-stairs','photo-north-stairs','photo-elevator-court']){
  assert.equal(heightAt(...byId(id),0,RISE,era==='brick'),0,'Clear arrival at '+id);
  assert.equal(nearLift(...byId(id)),id==='glass-lift');
 }
}
for(let u=-2;u<=2;u+=.25)for(let v=-2;v<8.6;v+=.25){
 const [a,b]=liftLocal(...liftPoint(u,v));assert(Math.hypot(a-u,b-v)<1e-10);
}


const {model,enclosed,localMeshes}=await import('./enclosed-scene-check.mjs');
const at=(u,v,h)=>{
 const [x,z]=world(liftPoint(u,v));return new T.Vector3(x,h,z);
};
const bounds=new T.Box3();
for(const u of [-2.9,2.9])for(const v of [-3.4,9.5]){
 bounds.expandByPoint(at(u,v,-.6));bounds.expandByPoint(at(u,v,2*RISE+4.2));
}
const moving=['Glass lift • moving car','Glass lift • landing doors','Observation lift • ram','Lift • travelling cable']
 .map(name=>enclosed.getObjectByName(name));
assert(moving.every(Boolean));
const [car,landing,ram,flex]=moving;
assert.equal(car.position.y,RISE,'Initial car is on Level 2');
const visibleMeshes=localMeshes(bounds,moving),ray=new T.Raycaster();
ray.near=.0002;
for(const renovated of [false,true]){
 model.setFinish(renovated);
 let meshes=visibleMeshes();
 const cast=(a,b,targets=meshes)=>{
  const delta=b.clone().sub(a);ray.far=delta.length();ray.set(a,delta.normalize());
  return ray.intersectObjects(targets,false)[0];
 };
 const pier=meshes.filter(m=>['Lift • pearl grey tile','Lift • oxblood course','Lift • satin piers'].includes(m.material.name));
 const names=new Set(meshes.map(m=>m.material.name));
 assert.equal(names.has('Lift • satin piers'),renovated);
 assert.equal(names.has('Lift • curved fascia'),renovated);
 assert.equal(names.has('Lift • observation glass'),!renovated);
 for(const name of ['Lift • teal glass','Lift • teal interior glass','Lift • satin piers','Lift • deep teal cab','Lift • steel edges']){
  const items=meshes.filter(m=>m.material.name===name);
  assert.equal(items.length>0,renovated,name);
  for(const {material} of items){
   assert(!material.map&&!material.envMap,'No painted reflection on '+name);
   if(name.endsWith('glass'))assert(material.transparent&&material.opacity<.5&&!material.depthWrite);
  }
 }
 assert.equal(names.has('Lift • oxblood course'),!renovated);
 assert.equal(names.has('Lift • pearl grey tile'),!renovated);
 for(const f of [0,1,2]){
  const y=f*RISE;
  for(const side of [-1,1])for(const off of [-.336,-.07,.266]){
   const u=side*1.5+off;
   for(const dy of [.042,.221,.308,1.95,3.16]){
    const hit=cast(at(u,-1.32,y+dy),at(u,-.32,y+dy),pier);
    assert.equal(hit?.object.material.name,renovated?'Lift • satin piers':
     dy<.2575?'Lift • oxblood course':'Lift • pearl grey tile','One glazed course at each landing');
    counts.courseRays++;
   }
  }
  model.moveCabin(y,1);meshes=visibleMeshes();
  assert.equal(car.position.y,y);assert.equal(ram.visible,f!==0);assert.equal(flex.visible,f!==0);
  for(const u of [-.348,.09,.348]){
   for(let v=.062;v<=9.23;v+=.197){
    const hit=cast(at(u,v,y+.086),at(u,v,y-.071));
    assert(hit&&Math.abs(hit.point.y-y)<.069,'Missing deck or car floor at '+[f,u,v]);
    const roof=cast(at(u,v,y+.092),at(u,v,y+1.873));
    assert(!roof,'Headroom at '+[f,u,v]+' blocked by '+roof?.object.material.name);
    counts.landingSamples++;
   }
   for(const dy of [.27,1.116,1.68]){
    const a=at(u,.062,y+dy),b=at(u,9.3,y+dy);
    for(const [p,q] of [[a,b],[b,a]]){
     const hit=cast(p,q);
     assert(!hit,'Walk into or out of level '+(f+1)+' blocked by '+hit?.object.material.name+' at '+hit?.distance);
     counts.sightLines++;
    }
   }
  }
  for(const level of [0,1,2])for(const u of [-.417,.417]){
   const h=level*RISE+1.126;
   const hit=cast(at(u,1.524,h),at(u,.621,h));
   if(level===f)assert(!hit,'Both door pairs must clear the opening');
   else assert.equal(hit?.object.material.name,'Lift • satin doors','Absent car has closed landing doors');
   counts.doorRays++;
  }
 }
 // Sample the exact instant the car passes the middle floor without stopping.
 for(const y of [RISE*.32,RISE,RISE*1.62]){
  model.moveCabin(y,0);meshes=visibleMeshes();
  const hit=cast(at(.23,-.304,y+1.03),at(.23,1.21,y+1.03));
  assert.equal(hit?.object.material.name,'Lift • satin doors');
  assert(hit.distance<1.13,'The travelling leaves close inside the landing doors');
  assert(landing.children.every(leaf=>leaf.position.lengthSq()<1e-10));
  assert(Math.abs(ram.position.y+ram.scale.y*.5-y+.51)<1e-6);
  counts.doorRays++;
 }
}
model.setModern(true);assert(!enclosed.visible);
console.log(JSON.stringify({ok:true,...counts}));
