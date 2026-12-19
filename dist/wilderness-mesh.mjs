import * as T from './vendor/three.module.min.js';
import {world} from './plan.mjs';

export function builder(){
 const vertices=[],colors=[],palette=new Map();
 const color=ink=>{
  if(!palette.has(ink)){const c=new T.Color(ink);palette.set(ink,[c.r,c.g,c.b])}
  return palette.get(ink);
 };
 function triangle(a,b,c,ink){const rgb=color(ink);for(const p of [a,b,c]){vertices.push(...p);colors.push(...rgb)}}
 function quad(a,b,c,d,ink){triangle(a,b,c,ink);triangle(a,c,d,ink)}
 function box(x,y,z,w,h,d,ink){
  const l=x-w/2,r=x+w/2,b=y-h/2,t=y+h/2,n=z-d/2,s=z+d/2;
  quad([l,b,s],[r,b,s],[r,t,s],[l,t,s],ink);quad([r,b,n],[l,b,n],[l,t,n],[r,t,n],ink);
  quad([r,b,s],[r,b,n],[r,t,n],[r,t,s],ink);quad([l,b,n],[l,b,s],[l,t,s],[l,t,n],ink);
  quad([l,t,s],[r,t,s],[r,t,n],[l,t,n],ink);quad([l,b,n],[r,b,n],[r,b,s],[l,b,s],ink);
 }
 function rod(a,b,r,ink,sides=6){
  const p=new T.Vector3(...a),q=new T.Vector3(...b),axis=q.clone().sub(p).normalize();
  const u=axis.clone().cross(Math.abs(axis.y)<.85?new T.Vector3(0,1,0):new T.Vector3(1,0,0)).normalize();
  const v=axis.clone().cross(u),rim=(origin,i)=>origin.clone().addScaledVector(u,Math.cos(i*Math.PI*2/sides)*r).addScaledVector(v,Math.sin(i*Math.PI*2/sides)*r).toArray();
  for(let i=0;i<sides;i++)quad(rim(p,i),rim(p,i+1),rim(q,i+1),rim(q,i),ink);
 }
 function roof(w,d,h,peak,ink,wall){
  const x=w/2,z=d/2;
  quad([-x,h,-z],[-x,h,z],[0,peak,z],[0,peak,-z],ink);
  quad([0,peak,-z],[0,peak,z],[x,h,z],[x,h,-z],ink);
  triangle([-x,h,z],[x,h,z],[0,peak,z],wall);triangle([x,h,-z],[-x,h,-z],[0,peak,-z],wall);
 }
 function finish(){
  const geometry=new T.BufferGeometry();geometry.setAttribute('position',new T.Float32BufferAttribute(vertices,3));
  geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3));geometry.computeVertexNormals();geometry.computeBoundingSphere();return geometry;
 }
 return {triangle,quad,box,rod,roof,finish};
}
export function addInstances(root,name,geometry,material,objects,scaleOf=()=>[1,1,1]){
 const mesh=new T.InstancedMesh(geometry,material,objects.length),matrix=new T.Matrix4(),q=new T.Quaternion(),p=new T.Vector3(),s=new T.Vector3();
 objects.forEach((object,i)=>{
  const [x,z]=world(object.p);p.set(x,0,z);q.setFromAxisAngle(new T.Vector3(0,1,0),object.angle||0);s.fromArray(scaleOf(object));
  matrix.compose(p,q,s);mesh.setMatrixAt(i,matrix);
 });
 mesh.name=name;mesh.instanceMatrix.needsUpdate=true;mesh.castShadow=true;mesh.receiveShadow=true;mesh.computeBoundingSphere();root.add(mesh);return mesh;
}
