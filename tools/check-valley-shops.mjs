import assert from 'node:assert/strict';
import * as T from '../dist/vendor/three.module.min.js';
import {world,heightAt} from '../dist/plan.mjs';
import {valleyLandmarks,valleyPoint,valleyHeight,valleyRoof,nearBalboaRush,mufflerStand} from '../dist/valley-places-plan.mjs';
import {balboaX,shermanZ,victoryZ,vanNuysX,valleyBounds} from '../dist/valley-grid.mjs';
import {getValleyDirectory,valleyLocation} from '../dist/valley-directory.mjs';
import {buildValley} from '../dist/valley-streetscape.mjs';
import {worldDamage} from '../dist/world-damage.mjs';
import {cabinets,comicPlan} from '../dist/balboa-stops-plan.mjs';
import {walkEraLanding} from '../dist/era-arrival.mjs';

const site=id=>valleyLandmarks.find(o=>o.id===id);
const arcade=site('family-fun-arcade'),comics=site('comic-kid'),hospital=site('valley-presbyterian'),ice=site('iceland');
assert(arcade.lot[2]<balboaX&&arcade.face==='E'&&arcade.lot[1]-valleyBounds[1]<14);
assert(arcade.lot[3]<site('hearts-coffee').lot[1]);
assert(comics.lot[0]>balboaX&&comics.face==='W'&&comics.z<victoryZ&&comics.z>victoryZ-210);
assert(comics.lot[3]<site('juanitos').lot[1]&&comics.lot[1]>site('balboa-cvs').lot[3]);
const scene=new T.Group(),noop=()=>{},gradient={addColorStop:noop};
const context=new Proxy({measureText:s=>({width:s.length*17}),createLinearGradient:()=>gradient,createRadialGradient:()=>gradient},{get:(o,k)=>o[k]??noop});
globalThis.document={createElement:()=>({getContext:()=>context})};
const model=buildValley(scene,world);delete globalThis.document;
const vector=([x,z],h)=>{const [a,b]=world([x,z]);return new T.Vector3(a,h,b)};
const ray=new T.Raycaster();
let sightlines=0,steps=0,rescues=0,machines=0;
const floors=new Map(),failures=[];
for(const era of ['brick','photo','modern']){
 const modern=era==='modern',height=(x,z,y)=>heightAt(x,z,y,0,era==='brick',modern);
 worldDamage.setEra(era);model.setEra(era);model.update(null,true);scene.updateMatrixWorld(true);
 const meshes=[];scene.traverseVisible(m=>{if(m.isMesh&&!m.material.transparent)meshes.push(m)});
 const directory=getValleyDirectory(era),stop=key=>directory.find(o=>o.key===key);
 assert.equal(stop('cvs').name,modern?'CVS':'Barnes & Noble');
 floors.set(era,stop('cvs').source.p);
 // Actual triangles must put the lit sign in front of towers, tree trunks,
 // projecting eaves and lightbox backs, even from the other lane.
 function visible(o,from,u,v,h){
  const eye=vector(from,1.57),target=vector(valleyPoint(o,u,v),h);
  const delta=target.clone().sub(eye),length=delta.length();
  ray.set(eye,delta.normalize());ray.near=.01;ray.far=length+.01;
  const hit=ray.intersectObjects(meshes,false)[0];sightlines++;
  if(!hit||hit.object.material.name!=='Valley lightboxes'||Math.abs(hit.distance-length)>.01)
   failures.push([era,o.id,from,u,v,h,hit?.object.name,hit?.point.toArray().map(n=>+n.toFixed(2))]);
 }
 for(const from of [stop(hospital.id).source.p,[525,-2674],[516,-2300],[510,-2501],[532,-2501]]){
  for(const h of [5.21,6.46])for(const u of [-23,-12,3,17,29])visible(hospital,from,u,93.83,h);
 }
 for(const from of [stop(ice.id).source.p,[vanNuysX+9,ice.z-104],[vanNuysX-9,ice.z+99],[vanNuysX+9,ice.z],[vanNuysX-9,ice.z]]){
  for(const v of [32,28])for(const h of [2.44,4.57])visible(ice,from,94.11,v,h);
  for(const v of [-35,-21,-6,2,9])visible(ice,from,94.26,v,4.47);
 }
 visible(ice,[1231,ice.z-106],0,59.76,3.8);
 if(era==='brick')assert.equal(getValleyDirectory('wilderness').length,0);
 function walk(o,list){
  const points=[stop(o.id).source.p,...list.map(([u,v])=>valleyPoint(o,u,v))];
  let y=0;
  for(let i=1;i<points.length;i++){
   const [x,z]=points[i-1],[a,b]=points[i],n=Math.ceil(Math.hypot(a-x,b-z)*2);
   for(let j=0;j<=n;j++){
    const p=[x+(a-x)*j/n,z+(b-z)*j/n];y=height(...p,y);steps++;
    assert(Number.isFinite(y)&&Math.abs(y)<.2,era+' '+o.id+' walk blocked at '+p);
   }
  }
 }
 // The old bookmark ended at the garage doors, cropping out the statue.
 // Test the real shop mesh from the guide and both directions of traffic.
 const shop=site('sherman-muffler'),view=stop(shop.id).source;
 const stand=valleyPoint(shop,mufflerStand.u,mufflerStand.v);
 const base=vector(stand,mufflerStand.deck);
 const eye=vector(view.p,(view.height??0)+1.64),aim=vector(view.target,eye.y);
 aim.y+=eye.distanceTo(aim)*Math.tan(view.pitch);
 // The portrait lens preserves a 1.6-wide field across the image.
 for(const aspect of [1.6,1.78,.46]){
  const fov=aspect>=1.6?view.fov:2*Math.atan(Math.tan(view.fov*Math.PI/360)*1.6/aspect)*180/Math.PI;
  const camera=new T.PerspectiveCamera(fov,aspect,.14,2250);
  camera.position.copy(eye);camera.lookAt(aim);camera.updateMatrixWorld();
  for(const p of [[0,6.3,0],[-2.75,4,1.12],[2.4,3.35,1.12],[.92,0,.52],[-.92,0,.52]]){
   const q=base.clone().add(new T.Vector3(...p)).project(camera);
   assert(Math.abs(q.x)<.94&&Math.abs(q.y)<.94&&q.z<1,'Muffler Man cropped at '+aspect+' in '+era);
  }
 }
 for(const from of [view.p,[stand[0]-40,shermanZ+10],[stand[0]+40,shermanZ-10]]){
  const point=vector(from,from===view.p?eye.y:1.25);
  // Red cheek, bright steel edge and the wood between the hands.
  for(const [label,dx,dy,visibleColor] of [
   ['axe head',-1.95,4.36,(r,g,b)=>r>.3&&g<.08&&b<.06],
   ['cutting edge',-2.142,3.582,(r,g,b)=>r>.35&&g>.45&&b>.5],
   ['handle',0,3.91,(r,g,b)=>r>.4&&g>.12&&g<.4&&b<.08]
  ]){
   const delta=base.clone().add(new T.Vector3(dx,dy,1.123)).sub(point);
   ray.set(point,delta.clone().normalize());ray.near=.01;ray.far=delta.length()+.21;
   const hit=ray.intersectObjects(meshes,false)[0];
   assert(hit&&Math.abs(hit.distance-delta.length())<.35,era+' obscured '+label+' from '+from);
   const c=hit.object.geometry.attributes.color,i=hit.face.a;
   assert(visibleColor(c.getX(i),c.getY(i),c.getZ(i)),era+' wrong surface on '+label+' from '+from);
   sightlines++;
  }
 }
 for(const u of [-53,29,32.5,53.5])visible(shop,view.p,u,shop.d/2+2.64,5.31);
 walk(shop,[[79,65],[79,51],[79,44],[57,44],[57,61],[0,61]]);
 for(const u of [-17,0,17])visible(arcade,stop(arcade.id).source.p,u,43.85,4.44);
 walk(arcade,[[0,55],[0,27],[0,-28],[23,-28],[23,21],[0,21],[-23,21],[-23,-28],[0,-28],[0,58]]);
 assert.equal(valleyLocation(arcade.x,arcade.z,0,era),arcade.name);
 cabinets((u,v,d,index)=>{
  const p=valleyPoint(arcade,u,v);
  assert.equal(height(...p,0),null);
  if(index%6!==1)return;
  const a=d===1?5:d===3?-5:0,b=d===0?5:0;
  const q=valleyPoint(arcade,u+a,v+b);
  assert(nearBalboaRush(...q,0)&&height(...q,0)===0,'The controls must be reachable at '+q);
  assert(!nearBalboaRush(...q,5.96));machines++;
 });
 assert.equal(!!stop(comics.id),!modern);
 assert.equal(valleyLocation(comics.x,comics.z,0,era)===comics.name,!modern);
 if(!modern){
  for(const u of [-16,0,16])visible(comics,stop(comics.id).source.p,u,30.16,4.34);
  walk(comics,[[0,48],[0,20],[0,-19],[23,-19],[23,16],[16,16],[16,20],[0,20],[0,47]]);
 }
 const occupied=[...comicPlan.bins,comicPlan.counter,comicPlan.spinner,[-29,0],[0,-27]];
 for(const [u,v] of occupied){
  const [x,z]=valleyPoint(comics,u,v);
  const roof=valleyRoof(x,z,modern);
  assert.equal(roof,modern?undefined:comics.h);
  assert.equal(valleyHeight(x,z,0,modern),modern?undefined:null);
  assert.equal(height(x,z,0),modern?0:null);
  const landing=walkEraLanding({x,z,y:0},era,height,()=>false);
  assert(landing&&Number.isFinite(height(landing.x,landing.z,landing.y)));
  assert.equal(Math.hypot(x-landing.x,z-landing.z)===0,modern);
  if(!modern)rescues++;
 }
 // The entire room, including the sign and its display panels, disappears.
 ray.set(vector([comics.x,comics.z],11),new T.Vector3(0,-1,0));ray.near=0;ray.far=10.85;
 assert.equal(ray.intersectObjects(meshes,false).length>0,!modern);
}
assert.deepEqual(floors.get('brick'),floors.get('photo'));
assert.deepEqual(floors.get('brick'),floors.get('modern'));
assert.equal(failures.length,0,JSON.stringify(failures.slice(0,8)));
console.log({sightlines,steps,rescues,machines});
