// Vehicles intentionally ignore decorative trees and poles. Check the actual
// indexed meshes too, so a drive can never pass through a crown on a bridge.
import assert from 'node:assert/strict';
import * as T from '../dist/vendor/three.module.min.js';
import {SCALE,world,heightAt} from '../dist/plan.mjs';
import {vehicleGroundHeight} from '../dist/driving.mjs';
import {buildValley} from '../dist/valley-streetscape.mjs';
import {surfaceStreets} from '../dist/surface-streets-plan.mjs';
import {regionalRoads} from '../dist/regional-roads-plan.mjs';
import {freewayDeck,westPoint,freewayRamps,freewayDeckHeight,rampSection} from '../dist/freeway-plan.mjs';
import {sepulvedaCenterX,venturaCenterZ} from '../dist/road-grid.mjs';
import {valleyLots,valleyPoint,valleyRoof,valleyHeight} from '../dist/valley-places-plan.mjs';
import {worldDamage} from '../dist/world-damage.mjs';
import {valleyBounds,tunnel,tunnelHeight} from '../dist/valley-grid.mjs';
import {gantries,entranceBoards,roadEnds} from '../dist/valley-wayfinding.mjs';

const [w,n,e,s]=valleyBounds;
const cells=new Map(),size=100,key=(x,z)=>Math.floor(x/size)+Math.floor(z/size)*120;
const segments=[];
function path(id,points,width){
 for(let i=1;i<points.length;i++){
  const [x,z,y=0]=points[i-1],[a,b,c=0]=points[i];
  const dx=a-x,dz=b-z,dy=c-y,d2=dx*dx+dz*dz;
  if(d2===0)continue;
  // A small shoulder remains outside the test envelope at curbs and rails.
  const seg={id,x,z,y,dx,dz,dy,d2,r2:(width-2)**2};
  segments.push(seg);
  for(let l=Math.floor((Math.min(x,a)-width)/size);l<=Math.floor((Math.max(x,a)+width)/size);l++)
   for(let j=Math.floor((Math.min(z,b)-width)/size);j<=Math.floor((Math.max(z,b)+width)/size);j++){
    const id=l+j*120;
    if(!cells.has(id))cells.set(id,[]);
    cells.get(id).push(seg);
   }
 }
}
const sweep=(start,end,point)=>{
 const count=Math.ceil((end-start)/12);
 return Array.from({length:count+1},(_,i)=>point(start+i*(end-start)/count));
};
for(const {id,points,halfWidth} of [...surfaceStreets,...regionalRoads])path(id,points,halfWidth);
path('ventura',[[w,venturaCenterZ(w)],[e,venturaCenterZ(e)]],40);
path('sepulveda',sweep(n,s,z=>[sepulvedaCenterX(z),z]),38);
path('hayvenhurst',[[-1060,195],[-1060,1356]],22);
path('sherman-tunnel',sweep(tunnel.west,tunnel.east,x=>[x,tunnel.z,tunnelHeight(x)]),tunnel.halfWidth);
path('405',sweep(freewayDeck.north,freewayDeck.south,z=>[...westPoint([-142,z]),freewayDeckHeight(z)]),46);
for(const r of freewayRamps)path(r.id,Array.from({length:33},(_,i)=>{
 const {x,z,height}=rampSection(r,i/32);return [x,z,height];
}),11.2);
const failures=new Map();
let points=0,edges=0,triangles=0;
function probe(x,y,z,label){
 if(y<.1||y>16)return;
 // Round end caps extend beyond the travel area. Barricades are checked
 // separately by a ray in the direction of travel on each road below.
 if(x<w-.01||x>e+.01||z<n-.01||z>s+.01)return;
 points++;
 for(const q of cells.get(key(x,z))??[]){
  const u=x-q.x,v=z-q.z,t=Math.max(0,Math.min(1,(u*q.dx+v*q.dz)/q.d2));
  const above=y-q.y-q.dy*t;
  if(above<.12||above>4.1||(u-q.dx*t)**2+(v-q.dz*t)**2>q.r2)continue;
  const id=q.id+' / '+label+' @ '+Math.round(x/50)+','+Math.round(z/50);
  if(!failures.has(id))failures.set(id,{route:q.id,label,x:Math.round(x),z:Math.round(z),above:+above.toFixed(2)});
 }
}
const noop=()=>{},gradient={addColorStop:noop};
const ctx=new Proxy({createLinearGradient:()=>gradient,createRadialGradient:()=>gradient,measureText:v=>({width:v.length*17})},{get:(o,k)=>o[k]??noop});
globalThis.document={createElement:()=>({getContext:()=>ctx})};
const scene=new T.Group(),model=buildValley(scene,world);
delete globalThis.document;
const [ox,oz]=world([0,0]);
scene.traverse(o=>{
 if(!o.geometry||o.material.transparent)return;
 const v=o.geometry.attributes.position.array,indices=o.geometry.index.array;
 for(let i=0;i<v.length;i+=3)probe((v[i]-ox)/SCALE,v[i+1],(v[i+2]-oz)/SCALE,o.name);
 triangles+=indices.length/3;
 // Long edges catch, for instance, a pole whose base is beneath a deck
 // and whose crown is above the truck clearance envelope.
 for(let j=0;j<indices.length;j+=3)for(let k=0;k<3;k++){
  const a=indices[j+k]*3,b=indices[j+(k+1)%3]*3;
  const y=v[a+1],dy=v[b+1]-y;
  if(Math.max(y,y+dy)<.1||Math.min(y,y+dy)>16)continue;
  const x=v[a],z=v[a+2],dx=v[b]-x,dz=v[b+2]-z;
  const count=Math.ceil(Math.max(Math.abs(dx),Math.abs(dy),Math.abs(dz))/1.25);
  for(let i=1;i<count;i++){
   const t=i/count;
   probe((x+dx*t-ox)/SCALE,y+dy*t,(z+dz*t-oz)/SCALE,o.name);edges++;
  }
 }
});
console.log({segments:segments.length,triangles,points,edges,gantries:gantries.length,conflicts:failures.size});
if(failures.size)console.table([...failures.values()].slice(0,42));
assert.equal(failures.size,0,'Keep the full vehicle clearance envelope free of scenery');
assert.equal(gantries.length,4);
for(const {id,x,z,h,w,yaw,through,exit} of gantries){
 const [a,b]=regionalRoads.find(r=>r.id===id).points;
 const c=Math.cos(yaw),d=Math.sin(yaw);
 const upstream=(x-a[0])*d+(z-a[1])*c;
 assert(upstream>95&&upstream<250,'The sign must precede the split at '+id);
 assert((a[0]-b[0])*d+(a[1]-b[1])*c>0,'Traffic must face the sign at '+id);
 const destinations={'north-to-east':['sacramento','la'],'north-to-west':['santaMonica','ventura'],
  'east-to-north':['ventura','sacramento'],'west-to-south':['la','santaMonica']};
 assert.deepEqual([through,exit],destinations[id]);
 const [u,v]=world([x,z]),dir=new T.Vector3(-d,0,-c);
 for(const lane of [.237,.799]){
  const start=new T.Vector3(u+SCALE*(w*lane*c+25*d),h+6.68,v+SCALE*(25*c-w*lane*d));
  const ray=new T.Raycaster(start,dir,0,25*SCALE);
  const hit=ray.intersectObject(scene,true)[0];
  assert.equal(hit?.object.material.name,'Valley lightboxes','Correct sign faces the approach to '+id);
 }
}
for(const {id,x,z} of entranceBoards)for(const dir of [-1,1]){
 const [u,v]=world([x,z]);
 const blvd=surfaceStreets.find(r=>r.id===(id==='lake-balboa'?'balboa':'hayvenhurst-north'));
 const lane=world([blvd.points[0][0]+dir*9,z])[0];
 for(const distance of [55,85,116]){
  const start=new T.Vector3(lane,1.63,v+distance*SCALE*dir);
  for(const a of [-11,0,11]){
   const aim=new T.Vector3(u+a*SCALE,1.53,v+2*SCALE*dir).sub(start);
   const ray=new T.Raycaster(start,aim.clone().normalize(),0,aim.length()+.04);
   const hit=ray.intersectObject(scene,true)[0];
   assert.equal(hit?.object.material.name,'Valley lightboxes','Approach to '+id+' from '+dir+' at '+distance+', offset '+a);
   assert(Math.abs(hit.distance-aim.length())<.1);
  }
 }
}
assert.equal(roadEnds.length,12);
for(const {x,z,face,halfWidth,id} of roadEnds){
 const [u,v]=world([x,z]);
 const [dx,dz]={E:[1,0],W:[-1,0],N:[0,-1],S:[0,1]}[face];
 assert(x===w||x===e||z===n||z===s);
 for(const offset of [0,-.71,.71]){
  const a=offset*halfWidth*SCALE;
  const start=new T.Vector3(u+dx*3+dz*a,1.34,v+dz*3-dx*a);
  const hit=new T.Raycaster(start,new T.Vector3(-dx,0,-dz),0,5).intersectObject(scene,true)[0];
  assert(hit?.distance>3&&hit.distance<4,'Visible barrier beyond the last drivable metre of '+id);
  if(!offset)assert.equal(hit.object.material.name,'Valley lightboxes',id+' closure lettering');
 }
}
console.log('Verified main road limits, gateway signs and overhead directions in both travel directions.');

// Project actual visible triangles onto a one-unit (31 cm) plan grid.
// A vehicle collider needs a structure above the ground within one sample.
// Use the vehicle query to exclude foot-only obstacles such as tennis nets,
// whose vertical faces have zero area when projected from above.
const stride=e-w+3,mask=new Uint8Array(stride*(s-n+3));
const pixel=(x,z)=>(z-n+1)*stride+x-w+1;
function coverage(mesh){
 if(mesh.material?.name!=='Valley architecture')return;
 const v=mesh.geometry.attributes.position.array,indices=mesh.geometry.index.array;
 const X=i=>(v[i]-ox)/SCALE,Z=i=>(v[i+2]-oz)/SCALE;
 for(let j=0;j<indices.length;j+=3){
  const a=indices[j]*3,b=indices[j+1]*3,c=indices[j+2]*3;
  const y=v[a+1],yb=v[b+1],yc=v[c+1];
  if(Math.max(y,yb,yc)<=.15)continue;
  const x=X(a),z=Z(a),u=X(b)-x,p=Z(b)-z,r=X(c)-x,q=Z(c)-z;
  const det=u*q-r*p;
  if(Math.abs(det)<1e-7)continue;
  const left=Math.ceil(x+Math.min(0,u,r)),right=x+Math.max(0,u,r);
  const top=Math.ceil(z+Math.min(0,p,q)),bottom=z+Math.max(0,p,q);
  for(let i=left;i<=right;i++)for(let k=top;k<=bottom;k++){
   const m=((i-x)*q-(k-z)*r)/det,t=(u*(k-z)-p*(i-x))/det;
   if(m>=-1e-5&&t>=-1e-5&&m+t<=1.00001&&y+m*(yb-y)+t*(yc-y)>.15)mask[pixel(i,k)]=1;
  }
 }
}
function visible(x,z){
 for(let i=x-1;i<=x+1;i++)for(let j=z-1;j<=z+1;j++)if(mask[pixel(i,j)])return true;
 return false;
}
let covered=0;
for(const era of ['brick','photo','modern']){
 worldDamage.setEra(era);model.setEra(era);
 mask.fill(0);scene.traverseVisible(coverage);
 const modern=era==='modern';
 for(const {id,lot:[l,t,r,b]} of valleyLots){
  for(let x=Math.ceil(l);x<r;x++)for(let z=Math.ceil(t);z<b;z++){
   if(valleyHeight(x,z,0,modern,true,1.55)!==null)continue;
   if(!visible(x,z))assert.fail('Invisible '+era+' collision at '+id+' '+[x,z]);
   covered++;
  }
 }
 // Exercise the walkway, covered entrances and the sloping roofs from
 // either side of each overhang. A taller vehicle must hit the header.
 for(const [id,u,v,clearance] of [
  ['birmingham-high',-147,43],['birmingham-high',0,57,4.13],
  ['tillman',79,24],['tillman',0,37,4.04],
  ['st-mary',42,-20],['fidelity-federal',-57,64],['fidelity-federal',-56,11,4.32],
  ['mels-drive-in',0,41,3.03]
 ]){
  const parcel=valleyLots.find(o=>o.id===id),p=valleyPoint(parcel,u,v);
  assert.equal(heightAt(...p,0,0,era==='brick',modern),0,id+' walkway');
  assert.equal(vehicleGroundHeight(...p,0,{modern}),0,id+' driving surface');
  assert.notEqual(valleyHeight(...p,0,modern,true,2.5),null,id+' vehicle clearance');
  if(clearance){
   assert.equal(valleyHeight(...p,0,modern,true,clearance),null,id+' ceiling');
   const y=valleyRoof(...p,modern);
   assert(y>clearance&&valleyHeight(...p,y,modern)===y,id+' supported roof');
  }else assert.equal(valleyRoof(...p,modern),undefined,id+' open sky');
 }
}
console.log({buildingSamples:covered,eras:3});
