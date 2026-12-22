// Local u runs to the right when looking at a storefront. Positive v
// extends toward the street, or the pond on the west side of El Torito.
export const verandaPosts=[-37,-19,-4.6,4.6,19,37];
export const patioTables=[[-30,26],[-10,26],[10,26],[30,26]];
export const thaiPool={u:0,v:-1.5,r:7.1};
export const thaiTables=[[-15,6],[-15,-7],[15,6],[15,-7]];
export const stall={u:-14,span:80,eave:3.51,peak:5.21,
 posts:[-54,-34,-14,6,26],bins:[-44,-26,-2,16]};
export const farmTractor=[-66,6];
export const pumpkinRows=[-8,8];
export function diningSolids({w,d,kind,h},rect){
 const v=d/2;
 const over=(x,z,w,d,y,t)=>rect(x,z,w,d,t,false,y);
 switch(kind){
  case 'boston':
   rect(0,0,w,d,5.17);
   over(0,0,w+2,d+2,5,5.41);
   over(0,v+2.8,76,5.8,2.48,3.54);
   over(w/2+1.3,0,3,39,2.48,3.54);
   over(0,v,23,6,3.34,h);
   over(w/2,0,3.8,19,3.18,6.21);
   return true;
  case 'subway':
   rect(0,0,w,d,h);
   over(0,v,22,2,3.71,5.78);
   return true;
  case 'pho':
   rect(0,0,w,d,5.6);
   over(0,v-4,w,11,5.56,6.24);
   for(const x of [-18,18])over(x,v-1,8,8,5.55,h);
   over(0,v+3.5,w,7.5,2.29,3.45);
   return true;
  case 'thai':
   rect(0,-v+1,w,2,4.97);
   over(0,.9,w+2,d+4,3.11,h);
   for(const s of [-1,1]){
    rect(s*(w/2-.55),0,1.1,d,4.96);
    rect(s*13.5,v-.72,19,.71,3.14);
   }
   rect(thaiPool.u,thaiPool.v,thaiPool.r*2,thaiPool.r*2,.56,true);
   for(const [u,z] of thaiTables)rect(u,z,8.1,6.6,1.08);
   rect(20.5,v+5,.97,.97,5.44);
   over(20.5,v+5,1.5,8,4.29,6.79);
   return true;
  case 'lakeside':
   rect(0,0,w,d,4.14);
   over(0,0,w+4,d+4,4.08,h);
   over(0,v+5,w-3,12,2.77,4.1);
   for(const u of verandaPosts)rect(u,v+10,1,1,3.21);
   for(const [u,z] of patioTables){
    rect(u,z,10,6,1.03);
    over(u,z,13.6,13.6,2.16,2.78);
   }
   over(0,v,26,4,3.26,5.35);
   for(const s of [-1,1]){
    rect(s*21.5,37,33,.4,.89);
    rect(s*31,35.2,13,2.55,.69);
   }
   return true;
  case 'farm':{
   const {u,eave,peak,span,posts,bins}=stall;
   rect(-82,-.5,.8,35.6,1.08);
   rect(-82,81.5,.8,57.6,1.08);
   over(-82,92,1.3,25,.99,2.32);
   over(u,0,span+5,40,eave,peak);
   rect(u,-17,span,3,3.53);
   for(const x of posts)for(const z of [-14,14])rect(x,z,1.06,1.06,eave);
   for(const x of bins)for(const z of [-10,10])rect(x,z,14,5.5,1.32);
   over(u,18.7,58,1.3,3.43,5.67);
   over(-56.6,0,1,29,3.32,4.78);
   // The hood is much narrower than the rear axle. Leave the spaces
   // between the wheels clear instead of blocking a full parking stall.
   const [x,z]=farmTractor;
   rect(x-.3,z,14.5,4.1,1.64);
   rect(x-1,z,.72,.72,2.27);
   for(const side of [-1,1]){
    rect(x-6,z+side*2.8,3.5,2,1.14);
    rect(x+5,z+side*3.35,6.7,2.9,2.01);
   }
   for(const z of pumpkinRows)rect(39,z,15,9,1.02);
   return true;
  }
  default:return false;
 }
}
