// Local u runs across each shop as seen from the sidewalk. Positive v
// points out the door. Dimensions use the Valley grid, heights are metres.
export const arcadePlan={
 ceiling:3.68,door:4.3,
 // x, z, quarter turns (outward facing), cabinet count and first design.
 // Two banks face each other across a broad central aisle.
 rows:[[-32,-10,1,18,2],[32,-8,3,19,7],[-10,-2,1,14,1],[10,-2,3,14,4],
  [-14,-2,3,14,7],[14,-2,1,14,0],[10,-38,0,13,6]],
 counter:[-20,31,22,5.5,1.04],
 change:[-32,19,4.6,6,1.91],
 booth:[-32,31,4.6,13,2.82],
 pinballs:[[24,30],[19,30],[14,30]],
};
export const comicPlan={
 ceiling:3.43,door:4.1,
 shelves:[[-27,0,3.8,44,2.48],[27,0,3.8,44,2.48],[0,-25,55,3.8,2.48]],
 bins:[[-9,-4],[9,-4],[18,-4]],counter:[-18,11,7,21,1.03],
 spinner:[10,16]
};
export function cabinets(draw){
 for(const [u,v,dir,n,seed] of arcadePlan.rows)for(let i=0;i<n;i++){
  const along=(i-(n-1)*.5)*2.83;
  draw(u+(dir?0:along),v+(dir?along:0),dir,seed+i);
 }
}
export function balboaFootprint(o,rect){
 const arcade=o.kind==='family-arcade',p=arcade?arcadePlan:comicPlan;
 const {w,d,h}=o,half=w/2,z=d/2;
 // The comic store and all of its fixtures disappear together.
 const part=arcade?rect:(u,v,w,d,h,disc=false,base=0)=>rect(u,v,w,d,h,disc,base,(_x,_z,modern)=>modern?undefined:h);
 part(0,0,w,d,h,false,p.ceiling);
 part(0,z-.63,p.door*2,1.21,2.94,false,2.59);
 part(0,-z+.72,w,1.44,h);
 for(const side of [-1,1]){
  part(side*(half-.72),0,1.44,d,h);
  part(side*(half+p.door)/2,z-.64,half-p.door,1.28,h);
 }
 part(...p.counter);
 if(arcade){
  part(0,z+1,42,1.46,5.5,false,3.43);
  part(-30,z+6,8,2,.84);
  part(...p.change);part(...p.booth);
  // A single collision box per bank keeps the walking query cheap.
  for(const [u,v,dir,n] of p.rows)part(u,v,dir?3.64:n*2.83,dir?n*2.83:3.64,1.93);
  for(const [u,v] of p.pinballs)part(u,v,3.4,6.2,1.74);
 }else{
  part(0,z+1.54,61,4.83,5.61,false,3.04);
  part(0,z+1.12,29.8,2.88,6.02,false,5.58);
  part(0,z+.82,20.9,3.2,7.73,false,5.87);
  for(const s of [-1,1]){
   part(s*17,z-2,10.55,.85,1.77);
   part(s*26.3,z+.57,3.82,2.48,3.06);
  }
  for(const a of p.shelves)part(...a);
  for(const [u,v] of p.bins)part(u,v,5.64,24,1.56);
  for(const u of [-19,-7,7,19])part(u,-22.26,4.84,.3,2.5);
  part(...p.spinner,4.59,4.59,1.83,true);
 }
}

// RUSH is the second design in each bank. Only the side with the
// controls can offer the play action. Use the same rows as the builder.
const rushCabinets=[];
cabinets((u,v,dir,i)=>{
 if(i%6===1)rushCabinets.push({u,v,c:dir===0?1:0,s:dir===1?1:dir===3?-1:0});
});
export function nearRush(arcade,x,z,y){
 const u=arcade.z-z,v=x-arcade.x; // east-facing
 if(Math.abs(y)>.35||Math.abs(u)>=arcade.w/2||Math.abs(v)>=arcade.d/2)return false;
 return rushCabinets.some(p=>{
  const a=u-p.u,b=v-p.v,along=a*p.c-b*p.s,ahead=a*p.s+b*p.c;
  return Math.abs(along)<3.6&&ahead>1.7&&ahead<10.6;
 });
}
