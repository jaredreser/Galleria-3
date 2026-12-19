// The narrow paths, sign art, building volumes and original trees belong
// to the campus. Use the shared Valley batches for the planted borders.
import {valleyCollege} from './valley-college-plan.mjs';
import {palm,shadeTree,parkedCar,hedge,cream,steel} from './valley-fixtures.mjs';

function border(k,w){
 k.block(0,0,.04,w,4.8,.3,0xbcb098);
 k.slab(0,0,w-.9,3.8,0x836049,.36);
 k.trim(()=>{
  for(let i=0;i<11;i++){
   const a=(i-5)*(w-3)/10,h=.53+.073*(i%2);
   k.canopy(a,0,h,2.1,1.7,.4,[0x324f2d,0x64783e,0x7a973d],i,6,false);
   for(const j of [-1,1]){
    const c=(i+j)%3?0xf1ac35:0xe68a31;
    k.quad([a+j*.92,h+.19,1],[a+j*.92+.52,h+.30,.83],[a+j,h+.43,.69],null,c);
   }
  }
 });
}
function quad(at){
 const {palms,beds}=valleyCollege.quad;
 for(const {p,h,seed} of palms){
  const g=at(...p);
  palm(g,0,0,h,seed,0);
  // Upright, folded fans above the open skirt, directly over the trunk.
  g.drum(0,0,h-.05,1.26,1.26,1.81,0x6e8f39,6,.15);
  g.disk(0,0,.045,4.24,4.24,0x85684e,12);
  g.trim(()=>{
   for(let i=0;i<6;i++){
    const u=Math.sin(i*1.04)*2.83,v=Math.cos(i*1.04)*2.83;
    g.canopy(u,v,.36,1.7,1.59,.46,[0x42553c,0x6e8044,0x98a34d],i,5,false);
   }
  });
 }
 for(const [x,z,w] of beds)border(at(x,z),w);
 const g=at(2331,-1882),trim=0xbdab93;
 // Inlaid terracotta on both walks. Leave the view into the library clear.
 for(const s of [-1,1]){
  g.slab(s*20,-60,1.8,156,0xa96940,.034);
  g.slab(s*18.45,-60,.22,156,cream,.035);
  g.slab(s*21.33,-60,.24,156,cream,.035);
  for(const v of [-18,18])g.slab(s*90,v,136,1.7,0xa96940,.034);
 }
 g.trim(()=>{
  for(let i=-10;i<2;i++)g.slab(0,i*13,40,.16,trim,.033);
  for(let i=-10;i<=13;i++)g.slab(i*13,0,.16,35,trim,.033);
 });
 // Monarch colors on the existing light poles.
 for(const {p:[x,z]} of valleyCollege.campusLamps){
  if(x>2620||z<-2100)continue;
  const k=at(x,z);
  k.block(1.9,0,5.19,4.36,.18,.065,steel);
  k.wall(2,0,3.18,3,1.99,undefined,0,0x005b41);
  k.wall(2,.02,3.18,3,.143,undefined,0,0xe6b739);
  for(let i=0;i<4;i++){
   const y=4.69-i*.445;
   k.label(2,.044,y,2.2,.453,k.art.sign('LAVC'[i],'#005b41','#ffd44c','letter'));
  }
 }
}
export function buildCampusGrounds(at){
 quad(at);
 for(const {p,side,paint} of valleyCollege.parkedCars){
  const k=at(...p,side);
  k.trim(()=>parkedCar(k,0,0,paint));
 }
 // The grassy verge at Burbank frames the south lot.
 for(const [i,x] of [2017,2084,2147,2213,2308,2389,2445,2538,2601].entries()){
  const k=at(x,-1546);
  if(i%3===0)palm(k,0,0,10+i*.53,i);
  else shadeTree(k,0,0,6+i%3,i);
  if(i%2)hedge(k,20,0,30,5,.66);
 }
}
