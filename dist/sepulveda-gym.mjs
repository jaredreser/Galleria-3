import {chrome,white,ink,hedge,parkedCar} from './valley-fixtures.mjs';
import {gymParking} from './corner-fixtures-plan.mjs';
import {print} from './corner-kit.mjs';
import {type} from './valley-signs.mjs';

// Brick drum above a recessed double-height lobby, with a blue roof visor.
// All bays are built in the same street mesh as the rest of the boulevard.
export function laFitness(k,{w,d,h}){
 const v=d/2,brick=0xbe895f,sand=0xe0c69d,trim=0xf8ecd3;
 k.block(0,-6,0,w,d-12,h,sand,null,null,0x9b9ca0);
 k.block(0,-6,h-.34,w+.8,d-11.4,.35,white);
 k.slab(0,v-6,w,12,0xbfb59c,.036);
 k.block(0,v-6,5.73,w,12,h-5.73,sand);
 k.block(0,v-.33,6.79,w+1,2.14,.42,trim);
 k.block(0,v-.99,h-.34,w+.8,4.21,.35,white);
 for(const s of [-1,1]){
  k.block(s*23,v-5,0,8,14,6.37,brick);
  k.block(s*44,v-6,0,32,12,.58,brick);
  k.block(s*63,v-6,0,6,12,6.93,sand);
  k.wall(s*44,v-11.85,.6,32,4.84,k.art.pane('office',2,4));
  k.tintedPane(s*44,v,.58,32,5.18,0);
  for(let i=0;i<=8;i++){
   const x=s*(28+i*4);
   k.block(x,v,.56,.31,.63,5.28,white);
   k.trim(()=>k.block(x,v+.03,6.12,.74,.39,.23,brick));
  }
  for(const y of [2.87,4.36])k.block(s*44,v,y,32,.44,.085,white);
  // Treadmills can be seen between the glazing bars from the road.
  k.trim(()=>{
   for(let j=0;j<6;j++){
    const x=s*(30+5.36*j);
    k.block(x,v-5,.79,2.79,5.45,.23,ink);
    for(const a of [-1,1]){
     k.bar([x+a*1.14,.9,v-4],[x+a*1.14,1.98,v-2.82],.079,chrome);
     k.bar([x+a*1.14,1.82,v-5],[x+a*1.14,1.82,v-3],.088,ink);
    }
    k.block(x,v-2.78,1.96,2.73,.59,.34,ink);
    k.block(x,v-2.44,2.02,1.53,.13,.18,0x75b0a5);
   }
  });
  k.block(s*44,v+4,.03,31,4,.38,brick);
  hedge(k,s*44,v+4,30.4,3.6,.9);
  for(let j=0;j<=5;j++)k.slab(s*(10+10*j),v+19,.37,17,white,.048);
  k.wall(s*(w/2+.13),0,1.1,d*.73,4.73,k.art.pane('office',2,14),s>0?1:3);
 }
 k.wall(0,v-1.04,.03,38,5.79,k.art.pane('office',2,8));
 k.block(0,v+2,2.96,37,8.5,.29,trim,null,null,chrome);
 for(let i=-4;i<=4;i++)k.block(i*4.62,v-.83,.05,.41,.45,5.72,trim);
 k.block(0,v-.85,4.29,38,.41,.081,trim);
 for(let i=-3;i<=3;i++){
  const x=i*4.62;
  k.wall(x,v-.71,.04,4.15,2.51,k.art.pane('door',1,1));
  k.block(x,v-.68,2.53,4.53,.35,.13,white);
  k.trim(()=>k.block(x+1.43,v-.48,.92,.21,.35,.47,chrome));
 }
 const sign=print(k,'la-fitness',236,g=>{
  function text(dx,dy,c){
   type(g,'LA',28+dx,30+dy,39,47,c,'bold');
   type(g,'FITNESS',151+dx,30+dy,39,180,c,'bold');
   g.fillStyle=c;g.fillRect(55+dx,4+dy,2.6,48);
  }
  text(2,2.7,'#301e19');text(0,0,'#fffdf1');
 });
 // Slice the wordmark once across the arc so its lettering follows the wall.
 const front=x=>v+5.73-6.05*(x/27)**2;
 for(let j=-6;j<6;j++){
  const a=4.5*j,b=a+4.5,za=front(a),zb=front(b),x=(a+b)/2,z=(za+zb)/2;
  const width=Math.hypot(4.5,zb-za),turn=Math.atan2(za-zb,4.5);
  k.wall(x,z,5.69,width,3.29,undefined,0,brick,turn);
  k.wall(x,z,8.98,width,.41,undefined,0,ink,turn);
  k.quad([a,5.69,za],[b,5.69,zb],[b,5.69,v-1],[a,5.69,v-1],brick);
  if(j>=-5&&j<5){
   const [l,n,r,s]=sign,t=(r-l)/10;
   k.label(x,z+.12,6.11,width,2.57,[l+t*(j+5),n,l+t*(j+6),s],0,undefined,turn);
  }
  k.quad([a,9.39,za],[b,9.39,zb],[b*1.05,10.11,zb+2],[a*1.05,10.11,za+2],0x245aa0);
  k.bar([a,9.39,za],[a*1.05,10.11,za+2],.085,ink);
  k.bar([a*1.05,10.11,za+2],[b*1.05,10.11,zb+2],.09,ink);
  k.quad([a,9.39,za],[b,9.39,zb],[b,9.39,v-1],[a,9.39,v-1],chrome);
 }
 for(const [x,i,color] of gymParking)parkedCar(k,x,v+19,i,color);
}
