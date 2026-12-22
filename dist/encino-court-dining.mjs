import {pizzaLogo,chinLogo,cpkLetters,chinAwning} from './valley-dining-signs.mjs';
import {cream,ink} from './valley-fixtures.mjs';

// A curved edge over the western shop, in the same frame as the carousel.
// UVs follow the whole arc so the name crosses every facet without seams.
function terrace(k,x){
 const lemon=0xffc81c,top=cpkLetters(k),span=12;
 const p=(t,y,d=0)=>[x+span*t,y,41.7+3.5*(1-t*t)+d];
 const uv=t=>top[0]+(top[2]-top[0])*(t+1)/2;
 for(let i=0;i<12;i++){
  const a=i/6-1,b=(i+1)/6-1;
  for(const [y,h] of [[3.02,.56],[6.02,1.01]]){
   k.quad(p(a,y),p(b,y),p(b,y+h),p(a,y+h),cream);
   k.quad(p(a,y+h),p(b,y+h),[x+b*span,y+h,38],[x+a*span,y+h,38],cream);
   k.quad(p(a,y),p(b,y),[x+b*span,y,38],[x+a*span,y,38],0xb69277);
  }
  k.lightPanel(p(a,6.06,.15),p(b,6.06,.15),p(b,6.98,.15),p(a,6.98,.15),[uv(a),top[1],uv(b),top[3]]);
  k.bar(p(a,4.4),p(b,4.4),.06,ink);
  if(i%2===0)k.bar(p(a,3.56),p(a,4.4),.045,ink);
 }
 for(const s of [-1,1]){
  const end=(z,y)=>[x+s*span,y,z];
  for(const [y,h] of [[3.02,.56],[6.02,1.01]])
   k.quad(end(38,y),end(41.7,y),end(41.7,y+h),end(38,y+h),cream);
  k.bar(p(s,4.4),end(38,4.4),.06,ink);
  k.bar(p(s,3.56),p(s,4.4),.045,ink);
 }
 for(const i of [-1,0,1]){
  const u=x+i*7.6,z=i?41.2:42.5;
  k.bar([u,3.56,z],[u,5.74,z],.052,ink);
  k.disk(u,z,4.28,1.72,1.72,cream,8);
  k.drum(u,z,5.29,4,4,.46,lemon,8,.06,false);
  k.drum(u,z,5.16,4,4,.14,0xe19a11,8,1,false);
  k.trim(()=>{
   for(const s of [-1,1])k.wall(u+2.12*s,z,3.69,1.65,.67,undefined,0,cream);
  });
 }
 const badge=pizzaLogo(k);
 // A second small blade facing the open court can be read from either end.
 for(const dir of [1,3])badge(x+10.38+(dir===1?.19:-.19),24,4.1,7.2,1.78,dir);
 k.bar([x+10.38,5.81,24],[x+10.38,6.18,24],.104,ink);
}
export function courtDining(k,wing){
 terrace(k,-wing);
 const red=0xa01120,mark=chinLogo(k),valance=chinAwning(k);
 k.quad([wing-9.24,2.66,46],[wing+9.24,2.66,46],[wing+9.24,3.62,39],[wing-9.24,3.62,39],red);
 k.label(wing,46.06,2.18,18.48,.5,valance);
 // Stacked chopstick lettering in the pane beside the door. The canopy
 // continues around the corner, above the windows facing the horses.
 mark(wing+6,39.68,.45,5.19,1.32);
 k.wall(wing+6,39.51,.38,3.97,1.46,undefined,0,0x1c1416);
 k.quad([28,2.51,29],[28,2.51,4],[34,3.12,4],[34,3.12,29],red);
 k.wall(28,16.5,2.25,25,.26,undefined,3,red);
 mark(32.63,19,.33,6.7,1.66,3);
 k.trim(()=>{
  for(let i=0;i<13;i++)k.label(wing-8.36+i*1.39,45.84,2.065,.24,.082,k.art.blank,0,0xffdc8a);
 });
}
