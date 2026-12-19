// These canvases already exist. Their first use on the GPU can otherwise
// coincide with exiting the mall or turning toward the college. No extra
// downloads, draws, resolution changes, duplicate textures or hidden views.
export function prepareDriveTextures(renderer,scene,canUse,host=globalThis){
 if(typeof host.requestIdleCallback!=='function'||typeof renderer.initTexture!=='function'||
  host.navigator?.deviceMemory<4||host.matchMedia?.('(pointer: coarse)')?.matches)return;
 let next,waiting=false,interrupted=false,queue,finished=false;
 function collect(){
  const maps=new Set();
  scene.traverse(o=>{
   const map=o.material?.map;
   if(map?.userData?.driveOrder)maps.add(map);
  });
  return [...maps].sort((a,b)=>a.userData.driveOrder-b.userData.driveOrder);
 }
 function prepare(idle){
  waiting=false;
  if(finished||interrupted||!canUse()||idle.timeRemaining()<9)return;
  try{
   if(!queue)queue=collect();
   if(queue.length&&idle.timeRemaining()>=8)renderer.initTexture(queue.shift());
   finished=!queue.length;
  }catch{
   // Optional on drivers without early upload support. Rendering still
   // follows Three's ordinary on-demand path.
   finished=true;
  }
 }
 // The animation loop supplies the clock. Leave a quiet half second
 // after any active frame and put only one upload in an idle window.
 return function advance(time,quiet){
  if(finished)return false;
  if(!quiet||next===undefined){next=time+520;interrupted=true}
  if(time>=next&&!waiting){
   waiting=true;interrupted=false;next=time+260;
   try{host.requestIdleCallback(prepare)}catch{finished=true;return false}
  }
  return true;
 };
}
