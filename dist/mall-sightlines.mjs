// Cull enclosed fixtures when the viewer has left the mall and cannot
// see them through a public entrance. Walls, signs and the roof stay put.
import {world,RISE,mallWalls} from './plan.mjs';
import {isBoothWindow} from './window-booth.mjs';

const [innerW,innerN]=world([82,80]),[innerE,innerS]=world([231,277]);
const [mallW,mallN]=world([0,57]),[mallE,mallS]=world([301,429]);
function openings(){
 const result=[];
 for(const [floor,walls] of mallWalls.entries()){
  for(const [i,[a,b]] of walls.entries()){
   const end=walls[(i+1)%walls.length][0];
   if(end[0]!==b[0]||end[1]!==b[1])result.push([world(b),world(end)]);
   if(floor===1&&isBoothWindow(a,b))result.push([world(a),world(b)]);
  }
 }
 return result;
}
const gaps=openings();
// A ray from the eye through a doorway lies between the two horizontal
// half planes through its jambs. Test the entire box against each plane.
// Ignoring floor heights intentionally leaves a safety margin on stairs.
function throughOpening({min,max},x,z){
 for(let i=0;i<gaps.length;i++){
  const ends=gaps[i],ax=ends[0][0]-x,az=ends[0][1]-z,bx=ends[1][0]-x,bz=ends[1][1]-z;
  if(ax*bz-bx*az>=0)continue;
  const left=ax*((ax<0?max.z:min.z)-z)-az*((az<0?min.x:max.x)-x);
  const right=bx*((bx<0?min.z:max.z)-z)-bz*((bz<0?max.x:min.x)-x);
  if(left<.7*(Math.abs(ax)+Math.abs(az))&&right>-.7*(Math.abs(bx)+Math.abs(bz)))return true;
 }
 return false;
}
export function createMallSightlines(parents,snowCaps){
 const fixtures=[];
 for(const parent of parents)for(const mesh of parent.children){
  if(!mesh.isMesh||!mesh.visible)continue;
  if(mesh.isInstancedMesh){
   if(!mesh.userData.retailFinish)continue;
   mesh.computeBoundingBox();
   fixtures.push({mesh,box:mesh.boundingBox});
  }else{
   if(!mesh.geometry.boundingBox||mesh.material===snowCaps||mesh.material.transparent||mesh.matrixAutoUpdate)continue;
   const box=mesh.geometry.boundingBox,{min,max}=box;
   // This rectangle is inside the perimeter on every shopping floor.
   if(min.x>innerW&&max.x<innerE&&min.z>innerN&&max.z<innerS&&min.y>=-.1&&max.y<3*RISE-.18)fixtures.push({mesh,box});
  }
 }
 let complete=true;
 return function update(camera,openWalls){
  const near=!!openWalls||!camera||camera.y<0||camera.y>3*RISE-1||(
   camera.x>mallW-23&&camera.x<mallE+23&&camera.z>mallN-23&&camera.z<mallS+23
  );
  if(near&&complete)return false;
  for(const {mesh,box} of fixtures)mesh.visible=near||throughOpening(box,camera.x,camera.z);
  complete=near;
  return near; // A cached outdoor shadow map may omit indoor casters.
 };
}
