// Bounded ray checks for the two classic shopping-mall scenes. The
// production builder supplies all geometry. This adapter only stubs artwork.
import assert from 'node:assert/strict';
import * as T from '../dist/vendor/three.module.min.js';

function makeCanvas(){
 const canvas={width:0,height:0},noop=()=>{},gradient=()=>({addColorStop:noop});
 const state={canvas,createLinearGradient:gradient,createRadialGradient:gradient,
  createImageData:(w,h)=>({width:w,height:h,data:new Uint8ClampedArray(w*h*4)}),
  measureText:text=>({width:String(text).length*(parseFloat(String(state.font).match(/([\d.]+)px/)?.[1])||16)*.55,
   actualBoundingBoxAscent:73,actualBoundingBoxDescent:0})};
 const context=new Proxy(state,{get:(o,k)=>k in o?o[k]:noop,set:(o,k,v)=>(o[k]=v,true)});
 canvas.getContext=()=>context;return canvas;
}
globalThis.document={createElement:tag=>{assert.equal(tag,'canvas');return makeCanvas()},
 createElementNS:(_namespace,tag)=>{assert.equal(tag,'img');return {addEventListener(){},removeEventListener(){}}}};
const {buildMall}=await import('../dist/architecture.mjs');
const parent=new T.Group(),model=buildMall(parent),enclosed=parent.getObjectByName('Original enclosed Galleria');
parent.updateMatrixWorld(true);

export {parent,model,enclosed};

// Keep live matrices on moving parts. Static batches only need triangles
// intersecting the test volume, even when their bounds span the whole mall.
export function localMeshes(bounds,animated=[]){
 const cache=new Map(),moving=new Set();
 for(const root of animated)root.traverse(node=>moving.add(node));
 function subset(node){
  if(cache.has(node))return cache.get(node);
  if(moving.has(node))return node;
  if(node.isInstancedMesh){
   if(!node.boundingBox)node.computeBoundingBox();
   return bounds.intersectsBox(node.boundingBox.clone().applyMatrix4(node.matrixWorld))?node:null;
  }
  const p=node.geometry.attributes.position,index=node.geometry.index,vertices=[],count=index?index.count:p.count;
  const v=[new T.Vector3(),new T.Vector3(),new T.Vector3()],triangle=new T.Box3();
  for(let i=0;i<count;i+=3){
   triangle.makeEmpty();
   for(let j=0;j<3;j++){v[j].fromBufferAttribute(p,index?index.getX(i+j):i+j).applyMatrix4(node.matrixWorld);triangle.expandByPoint(v[j])}
   if(triangle.intersectsBox(bounds))for(const q of v)vertices.push(q.x,q.y,q.z);
  }
  const mesh=vertices.length?new T.Mesh(new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(vertices,3)),node.material):null;
  mesh?.updateMatrixWorld();cache.set(node,mesh);return mesh;
 }
 return ()=>{
  parent.updateMatrixWorld(true);
  const meshes=[];
  enclosed.traverseVisible(node=>{if(node.isMesh){const mesh=subset(node);if(mesh)meshes.push(mesh)}});
  return meshes;
 };
}
