// Run with and without --mobile. Count RGBA backing dimensions, not process RSS.
// Only sign sheets use real pixels. Other canvas calls use the atlas test adapter.
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {resolve} from 'node:path';
import * as T from '../dist/vendor/three.module.min.js';
import {world} from '../dist/plan.mjs';
import {gelsonsPoint} from '../dist/gelsons-market-plan.mjs';
import {vanNuysGroceryPoint} from '../dist/van-nuys-market-plan.mjs';
const mobile=process.argv.includes('--mobile');
if(mobile)Object.defineProperty(globalThis,'navigator',{value:{userAgent:'Macintosh',maxTouchPoints:5}});
const {isAppleTouchDevice,compact,launchGuard}=await import('../dist/mobile-graphics.mjs');
assert.equal(compact,mobile);
assert(isAppleTouchDevice({userAgent:'iPhone'}));
assert(!isAppleTouchDevice({userAgent:'Macintosh',maxTouchPoints:0}));
let t=100,value=null;
const guard=launchGuard(()=>({getItem:()=>value,setItem:(k,v)=>value=v,removeItem:()=>value=null}),()=>t);
assert(!guard.interrupted());guard.begin();assert(guard.interrupted());guard.clear();assert(!guard.interrupted());
guard.begin();t+=121000;assert(!guard.interrupted());
const require=createRequire(resolve(process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES||'node_modules','check.cjs'));
const {createCanvas,Path2D}=require('@napi-rs/canvas');globalThis.Path2D=Path2D;
// Exercise the two half-height sign lanes with real pixels. Make sure the
// clip, UV inset and cache still agree after a WebGL context restoration.
{
 const {createValleyArt}=await import('../dist/valley-art.mjs');
 globalThis.document={createElement:()=>createCanvas(1,1)};
 const art=createValleyArt(),swatches=[];
 for(let i=0;i<96;i++){
  const color=[i+30,243-i,(i*97)%256],key='panel-'+i,half=i%3!==2;
  const uv=art.tile(key,g=>{
   g.fillStyle='rgb('+color.join(',')+')';
   g.fillRect(-1,-1,258,66);
  },77+(i*53)%179,half);
  assert.equal(art.tile(key,assert.fail),uv);
  assert.equal((uv[3]-uv[1])*2048,half?28:56);
  swatches.push({uv,color});
 }
 const {map,restore}=art.finish(),{width,height}=map.image,ctx=map.image.getContext('2d');
 assert.equal(width,mobile?1024:2048);
 function verify(){
  for(const {uv:[a,b,c,d],color} of swatches)
   for(const x of [a,(a+c)/2,c])for(const y of [b,(b+d)/2,d])
    assert.deepEqual([...ctx.getImageData(Math.floor(x*width),Math.floor((1-y)*height),1,1).data],[...color,255]);
 }
 verify();
 ctx.resetTransform();ctx.clearRect(0,0,width,height);
 restore();verify();map.dispose();
 delete globalThis.document;
}
const list=[],signs=[];
const noop=()=>{},gradient=()=>({addColorStop:noop});
globalThis.document={createElement(tag){
 assert.equal(tag,'canvas');if(new Error().stack.includes('/shop-signs.mjs:')){
  const sheet=createCanvas(1,1);list.push(sheet);signs.push(sheet);return sheet;
 }
 const canvas={width:0,height:0},state={canvas,
  createLinearGradient:gradient,createRadialGradient:gradient,
  createImageData:(w,h)=>({width:w,height:h,data:new Uint8ClampedArray(w*h*4)}),
  measureText:text=>({width:String(text).length*(parseFloat(String(state.font).match(/([\d.]+)px/)?.[1])||16)*.55,actualBoundingBoxAscent:73,actualBoundingBoxDescent:0})};
 list.push(canvas);canvas.getContext=()=>new Proxy(state,{get:(o,k)=>k in o?o[k]:noop,set:(o,k,v)=>{o[k]=v;return true}});return canvas;
},createElementNS:()=>({addEventListener:noop,removeEventListener:noop})};
const {buildMall}=await import('../dist/architecture.mjs');
const scene=new T.Group(),model=buildMall(scene);
// The Valley atlas and spatial cells are shared by all finishes. A hidden
// neighborhood must not leave crew, signs or ground detail in the draw list.
const region=scene.getObjectByName('San Fernando Valley streets');
const distant=scene.getObjectByName('Distant building shells').parent;
const palms=scene.getObjectByName('Shared neighborhood and parking').children.find(g=>g.name==='District palms');
const geometry=new Map(palms.children.map(m=>[m,m.geometry]));
const location=new T.Vector3(0,1.64,0);
const branch=scene.getObjectByName('Van Nuys Gelson’s sales floor');
const fixtures=branch.parent.children.filter(p=>p.material?.userData.groceryFixture);
assert.equal(branch.children.length,fixtures.length);
assert(fixtures.length>=14);
branch.updateWorldMatrix(true,true);
for(const [i,mesh] of branch.children.entries()){
 assert.equal(mesh.geometry,fixtures[i].geometry);
 assert.equal(mesh.material,fixtures[i].material);
}
const storePoint=([x,z])=>new T.Vector3(x,1.64,z);
for(const p of [[14.6,13.4],[15.35,22.3],[35.97,26.3]]){
 const placed=storePoint(world(gelsonsPoint(...p))).applyMatrix4(branch.matrixWorld);
 assert(placed.distanceTo(storePoint(world(vanNuysGroceryPoint(...p))))<.0001,'Grocery display drifted off its collision box');
}
const marketCenter=storePoint(world(vanNuysGroceryPoint(21,17.65)));
model.updateValley(marketCenter,true);assert(branch.visible);
model.updateValley(marketCenter,false);assert(!branch.visible);
model.updateValley(location,true);assert(!branch.visible,'Cull grocery fixtures when away from Van Nuys');
const {tiles,bytes:buffers,triangles}=model.valleyStats;
assert(tiles>0&&tiles<=256);assert(buffers<14*1024*1024&&triangles<310000);
const texture=region.children[0].material.map;
assert.equal(texture.image.width,mobile?1024:2048);assert.equal(texture.image.height,mobile?1024:2048);
for(const m of region.children){
 assert.equal(m.material.map,texture);
 const g=m.geometry;
 assert(g.index.array instanceof Uint16Array&&g.attributes.position.count<65536);
 assert(g.attributes.uv.normalized&&g.attributes.color.normalized);
 for(const i of g.index.array)assert(i<g.attributes.position.count);
}
model.updateValley(location,false);model.setFinish(false);
assert(!distant.visible&&!region.visible,'Enclosed mall can omit the entire region');
model.updateValley(location,true);
assert(region.visible&&distant.visible);
assert(region.children.some(m=>m.visible)&&region.children.some(m=>!m.visible));
const simplified=palms.children.filter(m=>m.geometry!==geometry.get(m));
assert(simplified.length>0);
for(const m of simplified)assert(m.geometry.index.count<geometry.get(m).index.count);
const far=simplified[0],proxy=far.geometry;
model.updateValley(far.boundingSphere.center,true);
assert.equal(far.geometry,geometry.get(far),'Moving close restores the detailed palm');
model.updateValley(location,true);assert.equal(far.geometry,proxy,'Shared distant geometry is reused');
const original=scene.getObjectByName('Original enclosed Galleria');
const detail=new Map();
original.traverse(m=>{if(m.isMesh)detail.set(m,m.visible)});
const outside=new T.Vector3(108,1.64,116);
assert(!model.updateValley(outside,true));
const hidden=[...detail.keys()].filter(m=>detail.get(m)&&!m.visible);
assert(hidden.length>120&&hidden.some(m=>m.name==='Window merchandise'));
assert(hidden.some(m=>m.material.name==='white steel'&&m.geometry.boundingBox.max.y<15));
for(const m of hidden){
 if(m.isInstancedMesh){assert(m.userData.retailFinish);continue}
 const b=m.geometry.boundingBox;
 assert(!m.material.transparent&&b.max.y<15.45&&b.min.y>=-.1);
 assert(b.min.x>-22&&b.max.x<26&&b.min.z>-36&&b.max.z<26);
}
model.setFinish(true);
assert(model.updateValley(outside,true,true),'Damage restores the sight through the wall, including shadows');
for(const [m,value] of detail)assert.equal(m.visible,value);
// Sight lines start outside the building, pass through a known public
// opening, and end at the centre of an actual detail batch. No fixture on
// such a line may be hidden even when it is several hundred metres away.
let portalChecks=0;
for(const [point,nx,nz] of [[[116,57],0,-1],[[200,425],0,1],[[277.28,204],12,-5.76],[[251,177.5],1,0]]){
 const [x,z]=world(point);
 for(const m of hidden){
  const box=m.isInstancedMesh?m.boundingBox:m.geometry.boundingBox;
  const c=box.getCenter(new T.Vector3()),dx=x-c.x,dz=z-c.z;
  // The angled plaza doorway faces northeast. Some arcade machines
  // are around a corner, on the far side of the adjoining wall.
  if(dx*nx+dz*nz<=0)continue;
  const t=210/Math.hypot(dx,dz);
  model.updateValley(new T.Vector3(x+dx*t,1.7,z+dz*t),true);
  assert(m.visible,'Interior detail hidden through the opening at '+point);
  portalChecks++;
 }
}
assert(model.updateValley(new T.Vector3(105,74,123),true),'Aerial views must retain the detail behind the skylight');
for(const [m,value] of detail)assert.equal(m.visible,value);
assert(portalChecks>450);
console.log({portalChecks});
assert(!model.updateValley(outside,true));assert(hidden.every(m=>!m.visible));
assert(model.updateValley(new T.Vector3(0,1.64,80),true),'Approaching the entrance restores interior details');
assert(!model.updateValley(location,true),'Do not refresh shadows repeatedly');
for(const [m,value] of detail)assert.equal(m.visible,value);
model.setFinish(true);model.updateValley(null,true);
assert(palms.children.every(m=>m.geometry===geometry.get(m)&&m.visible));
console.log({tiles,buffers,triangles,simplifiedPalmCells:simplified.length});
const bytes=list.reduce((n,c)=>n+c.width*c.height*4,0);
assert(signs.length>=3);
const pixels=c=>c.getContext('2d').getImageData(0,0,c.width,c.height).data;
const before=signs.map(c=>pixels(c));
for(const c of signs)c.getContext('2d').clearRect(0,0,c.width,c.height);
model.restoreSigns();
for(const [i,c] of signs.entries()){
 assert(before[i].some(x=>x!==0));assert.deepEqual(pixels(c),before[i]);
}
console.log({mobile,bytes,signs:signs.length});
if(mobile)assert(bytes<175*1024*1024);

// Exercise the real page's interrupted-start buttons without a GPU.
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
const source=readFileSync(new URL('../dist/walk.mjs',import.meta.url),'utf8');
for(const retry of [true,false]){
 const nodes={},node=id=>nodes[id]??={};
 let attempts=0,stills=0;
 guard.begin();
 vm.runInNewContext(source.slice(source.indexOf('function start3D(){')),{
  mobileGuard:guard,window:{addEventListener(){}},$:node,showGraphicsRecovery(){},
  graphicsSettings:{select(id){assert.equal(id,'performance')}},
  initialise(){attempts++},tick(){},requestAnimationFrame(){},openStillViews(){stills++}
 });
 assert.equal(attempts,0);
 node(retry?'graphics-recovery-settings':'graphics-recovery-still').onclick();
 assert.equal(attempts,Number(retry));assert.equal(stills,Number(!retry));guard.clear();
}
