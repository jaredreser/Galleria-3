// Compare the visible 1880s scene with ground travel and aerial clearance.
import assert from 'node:assert/strict';
import * as T from '../dist/vendor/three.module.min.js';
import {world} from '../dist/plan.mjs';
import {riverCenterZ} from '../dist/regional-roads-plan.mjs';
import {venturaTrailZ} from '../dist/ventura-trail.mjs';
import {wildernessPoint} from '../dist/wilderness-plan.mjs';
import {createWilderness,wildernessTrees,wildernessObstacle,wildernessHeightAt,wildernessSolidHeight} from '../dist/wilderness.mjs';
import {farmyard,pasture,windpump,tank,trough,wagon,flock,wash,willows,rails,ranchName,ranchReserved,ranchObstacle,ranchSolidHeight} from '../dist/wilderness-ranch-plan.mjs';

const landscape=createWilderness(new T.Scene(),()=>({getContext:()=>({fillText(){},fillRect(){}})}));
const wheelName='Painted wooden sail wheel',find=name=>landscape.root.getObjectByName(name);
const camera=new T.PerspectiveCamera(68,1.5,.05,400);
function look(p,target){
 const [x,z]=world(p);camera.position.set(x,1.6,z);
 camera.lookAt(target);camera.updateMatrixWorld();
}
assert(!find(wheelName));
assert.equal(landscape.advance(camera,.15),false);
landscape.setVisible(true);
const group=find('Wheat ranch, Los Encinos pasture and river wash'),wheel=find(wheelName);
assert(group&&wheel);
const hub=wheel.getWorldPosition(new T.Vector3()),angle=wheel.rotation.z;
assert.equal(hub.y,windpump.hub);
const [hx,hz]=world(wildernessPoint(windpump,0,1.17));
assert(Math.hypot(hub.x-hx,hub.z-hz)<1e-5);
look(pasture.p,hub);
assert(!landscape.advance(camera,.2));
look(wildernessPoint(windpump,0,13),hub);
camera.rotateY(Math.PI);camera.updateMatrixWorld();
assert(!landscape.advance(camera,.2),'Looking away should not wake the renderer');
look(wildernessPoint(windpump,0,13),hub);
assert.equal(wheel.rotation.z,angle);
assert(landscape.advance(camera,.2));
assert(wheel.rotation.z<angle);
assert(hub.distanceTo(wheel.getWorldPosition(new T.Vector3()))<1e-6,'The wheel turns on its own axle');
const turn=wheel.rotation.z,count=group.parent.children.length;
for(let i=0;i<4;i++){
 landscape.setVisible(false);
 assert(!landscape.advance(camera,.3));
 landscape.setVisible(true);
 assert.equal(find(wheelName),wheel);assert.equal(wheel.rotation.z,turn);
 assert.equal(group.parent.children.length,count);
}
assert.equal(find('Sheep and lambs').count+find('Grazing ewes').count,flock.length);
assert.equal(find('Streamside willows').count,willows.length);
let meshes=0,triangles=0,bytes=0;
group.traverse(node=>{
 if(!node.isMesh)return;
 meshes++;
 const g=node.geometry;
 const attrs=[...Object.values(g.attributes),node.instanceMatrix,g.index].filter(Boolean);
 for(const attr of attrs){
  bytes+=attr.array.byteLength;
  assert(attr.array.every(Number.isFinite),node.name+' has invalid geometry');
 }
 assert(g.attributes.position.count>0&&g.attributes.normal.count===g.attributes.position.count);
 triangles+=(g.index??g.attributes.position).count/3*(node.count??1);
});
assert(meshes<24,'Keep repeated details instanced');
assert(bytes<8*1024*1024,'Keep the first trip lightweight');
assert(triangles<240000,'Keep the 1880s scene inexpensive to render');
const air=p=>wildernessSolidHeight(...p,{vehicle:true});
function solid(p){
 assert(ranchObstacle(...p,0)&&wildernessObstacle(...p,0),'Missing ground contact at '+p);
 assert.equal(wildernessHeightAt(...p,0,{vehicle:true}),null);
 assert(air(p)>=ranchSolidHeight(...p)&&air(p)>0);
}
const cart=wildernessPoint(wagon,-3.6,0),water=wildernessPoint(farmyard,...tank);
for(const p of [windpump.p,water,wildernessPoint(farmyard,...trough),wagon.p,cart,...flock.map(o=>o.p),...willows.map(o=>o.p)])solid(p);
for(const [site,[x,z],[u,v]] of rails)solid(wildernessPoint(site,(x+u)/2,(z+v)/2));
const vane=wildernessPoint(windpump,0,-3.32);
assert(!wildernessObstacle(...vane,0));
assert(air(vane)>=windpump.hub+.9);
assert(air(wildernessPoint(windpump,0,1.17))>=windpump.hub+windpump.radius);
group.updateWorldMatrix(true,true);
for(const [p,name] of [[water,'Stave tank and stock trough'],[wagon.p,'Wheat wagon and two harnessed horses'],[flock[0].p,'Sheep and lambs']]){
 const [x,z]=world(p),ray=new T.Raycaster(new T.Vector3(x,30,z),new T.Vector3(0,-1,0));
 const [hit]=ray.intersectObject(find(name));
 assert(hit&&hit.point.y>0&&hit.point.y<air(p)+.05,'Check model height against its collision at '+name);
}
function pass(p){
 assert(!wildernessObstacle(...p,0,.18),'Path blocked at '+p);
 assert.equal(wildernessHeightAt(...p,0,{vehicle:true}),0);
}
for(const [u,v] of [[-2,9],[7,-10]])for(let step=-1.5;step<=1.5;step+=.2)pass(wildernessPoint(pasture,u,v+step));
for(let x=-1420;x<640;x+=.75)pass([x,venturaTrailZ(x)]);
pass(wildernessPoint(farmyard,5.3,2.26));
for(const tree of wildernessTrees)assert(!ranchReserved(tree.x,tree.z,6.5*tree.size));
assert.equal(wash.at(-1)[1],riverCenterZ(wash.at(-1)[0]));
for(const [x,z,width,bank] of wash){
 assert(width>0&&bank>width);
 pass([x,z]);
}
assert.match(ranchName(...farmyard.p),/wheat/i);
assert.match(ranchName(...pasture.p),/Los Encinos/);
assert.match(ranchName(-1100,-1838),/Future Lake Balboa/);
console.log('1880s ranch and wash passed',{meshes,triangles,bytes,sheep:flock.length,willows:willows.length});
