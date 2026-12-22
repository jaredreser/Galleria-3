import {type,oval} from './valley-signs.mjs';
import {print} from './corner-kit.mjs';
import {cream,white,ink} from './valley-fixtures.mjs';
import {stall,farmTractor,pumpkinRows} from './valley-dining-plan.mjs';

const barn=0xb23527,pine=0x13543b,wood=0x614633,red=0xc62f1e;
function board(k){
 return print(k,'tapia',256,g=>{
  g.fillStyle='#fff8e6';g.fillRect(-4,-4,256,64);
  g.fillStyle='#19614a';for(const y of [0,54])g.fillRect(1,y,246,1.8);
  type(g,'TAPIA BROS.',124,21,37,232,'#11503c','bold','Georgia,serif');
  type(g,'Farm Fresh Produce',124,44,18,194,'#b32b20','italic bold','Georgia,serif');
 });
}
function fruit(k){
 // The bins are modeled individually. A reused top and front panel keep
 // hundreds of oranges, tomatoes and green peppers in one small tile.
 return print(k,'produce',163,g=>{
  g.fillStyle='#432b16';g.fillRect(-4,-4,256,64);
  for(let i=0;i<3;i++){
   const x=82*i,shade=['#c65b14','#496a1a','#a7201b'][i],light=['#ffb831','#8bba35','#f04428'][i];
   for(let j=0;j<4;j++)for(let t=0;t<5;t++){
    const u=x+9+t*15+(j%2)*3,v=7+j*13+Math.sin(t+j);
    oval(g,u,v,7.8,7.3,shade);oval(g,u,v-1,7.2,5.8,light);
    oval(g,u-2,v-3,2.1,1.8,'#fff5b6');
   }
   g.fillStyle='#edd19f';g.fillRect(x+80,0,2,56);
  }
 });
}
function pantry(k){
 // Bags, jars and tins fill the open shelves behind the counter.
 return print(k,'pantry',180,g=>{
  g.fillStyle='#432d21';g.fillRect(-4,-4,256,64);
  const colors=['#ae2923','#daa932','#657944','#e1d7c5','#416482'];
  for(let i=0;i<2;i++){
   for(let j=0;j<17;j++){
    const x=j*14.5,y=24+i*28,h=13+(j*13+i*7)%10;
    g.fillStyle=colors[(Math.floor(j/3)+2*i)%colors.length];
    g.fillRect(x+2,y-h,12,h);
    g.fillStyle='#f1d293';g.fillRect(x+3,y-h,10,2);
    g.fillStyle='#edd8ad';g.fillRect(x+3,y-h*.65,10,6);
    g.fillStyle='#771b14';g.fillRect(x+5,y-h*.65+2,6,2);
   }
   g.fillStyle='#926246';g.fillRect(-3,24+i*28,256,4);
  }
 });
}
function tractor(k,x,z){
 const steel=0x9d9686;
 k.shadow(x,z,22,14,true);
 k.block(x,z,.53,14,4,.34,0x5e3729);
 k.block(x-3,z,.85,9,4,.69,red);
 k.block(x-3,z,1.49,9.6,4.2,.14,0xe14229);
 k.block(x+4,z,1.12,3.2,4,.11,ink);
 k.block(x+5.44,z,1.18,.48,4,.47,ink);
 k.wall(x-7.57,z,.83,3.76,.71,undefined,3,ink);
 for(let i=-3;i<=3;i++)k.wall(x-7.64,z+i*.42,.88,.13,.61,undefined,3,steel);
 k.bar([x-1,1.57,z],[x-1,2.27,z],.105,0x514739);
 k.bar([x+1,.89,z],[x+2,1.62,z],.06,steel);
 k.disk(x+2,z,1.63,1.27,1.27,ink,8);
 for(const s of [-1,1]){
  k.wall(x-3,z+s*2.18,1.17,8.5,.12,undefined,s>0?0:2,cream);
  k.slab(x+5,z+s*3.3,6.7,2.89,red,2.01);
  k.wall(x+5,z+s*4.78,1.94,6.7,.09,undefined,s>0?0:2,barn);
  for(const [u,r,f] of [[-6,.55,2.8],[5,.97,3.4]]){
   const p=(i,v,rr)=>[x+u+rr*.98*Math.cos(i*Math.PI/6)/.31,r+.04+rr*Math.sin(i*Math.PI/6),z+s*v];
   for(let i=0;i<12;i++){
    k.quad(p(i,f-1,r),p(i+1,f-1,r),p(i+1,f+1,r),p(i,f+1,r),i%2?0x282426:0x383532);
    k.quad(p(i,f+1,r),p(i+1,f+1,r),p(i+1,f+1,.64*r),p(i,f+1,.64*r),0x1d1b1c);
    k.quad(p(i,f+1,.64*r),p(i+1,f+1,.64*r),p(i+1,f+1,.54*r),p(i,f+1,.54*r),steel);
    k.quad(p(i,f+1,.54*r),p(i+1,f+1,.54*r),[x+u,r+.04,z+s*(f+1.12)],null,barn);
    k.quad(p(i,f-1,r),p(i+1,f-1,r),[x+u,r+.04,z+s*(f-1)],null,ink);
   }
  }
 }
}
export function farmStand(k,{w,d}){
 const {u,span,posts,bins,eave,peak}=stall,title=board(k),produce=fruit(k),shelf=pantry(k);
 // The east driveway reaches Hayvenhurst before it turns west. The
 // gravel spur leads back to Balboa under the raised 101 deck.
 k.slab(-48,46,86,52,0xc4ab83,.008);
 k.slab(-37,103,27,106,0xc4ab83,.009);
 k.slab(19,37,123,32,0xae966c,.007);
 k.slab(-69,38,46,24,0xc4ab83,.011);
 for(const z of [25,70]){
  k.slab(-51,z,79,1.8,0xa9916b,.014);
  k.slab(-51,z-5,79,1.8,0xa9916b,.014);
 }
 for(let j=0;j<=4;j++)k.slab(-71+10*j,31,.39,17,0xf5dd9c,.023);
 k.slab(0,4,w+5,d+11,0xbc9866,.015);
 // North of the tractor, a low fence with a gap at the side driveway.
 for(const [lo,hi] of [[-18,17],[53,110]]){
  for(const y of [.46,.88])k.bar([-82,y,lo],[-82,y,hi],.093,white);
  for(let i=0;i<5;i++){
   const z=lo+i*(hi-lo)/4;
   k.block(-82,z,0,.78,.82,1.08,barn);
  }
 }
 // A cut-in through the fence leads to the gravel and produce bins.
 for(let j=0;j<3;j++){
  const u=-58-j*7;
  k.slab(u,100,5.9,55,0x9e7442,.022);
  for(const s of [-1,1])k.quad([u+2.7*s,.03,73],[u+2.7*s,.03,127],[u,.69,127],[u,.69,73],j%2?0x688134:0x7d913a);
 }
 k.block(-82,92,.99,1.3,25,1.33,wood);
 k.label(-82.73,92,1.03,24.64,1.25,title,3);
 k.slab(u,0,span+5,38,0xb5a485,.028);
 k.shadow(u,0,span+14,49,true);
 k.wall(u,-17,.03,span,3.48,undefined,0,wood);
 k.wall(u,-17.1,.03,span,3.48,undefined,2,wood);
 for(let i=-19;i<=19;i++)
  k.wall(u+i*2,-16.86,.06,1.91,3.37,undefined,0,i%2?0x9b6741:0x92603d);
 for(const x of bins){
  k.wall(x,-16.72,1.14,16,1.36,shelf);
  for(const y of [1.12,1.8,2.48])k.slab(x,-15.87,16.5,2,wood,y);
 }
 k.trim(()=>{
  // Strings of garlic hang on the market side of the posts.
  for(const x of [-34,-14,6])for(const s of [-1,1]){
   const a=x+1.32*s;
   k.bar([a,2.24,-9],[a,4.42,-9],.026,wood);
   for(let j=0;j<5;j++)
    k.drum(a+(j%2-.5)*.25,-9,2.04+.16*j,.42,.45,.18,j%2?0xd8c6a7:cream,5,.52);
  }
 });
 for(const s of [-1,1]){
  const v=20*s;
  k.quad([u-42.5,eave,v],[u+42.5,eave,v],[u+42.5,peak,0],[u-42.5,peak,0],0x938c7d);
  k.block(u,v,eave-.14,85,.46,.2,barn);
  for(const x of posts){
   k.block(x,s*14,.02,1,1,3.89,white);
   k.bar([x,2.83,14*s],[x,4.68,5*s],.145,barn);
   k.bar([x,3.46,v],[x,peak,0],.16,wood);
  }
  k.trim(()=>{
   for(let i=0;i<23;i++){
    const x=u+(i-11)*3.65;
    k.bar([x,eave+.05,v],[x,peak+.05,0],.034,0xb9afa1);
   }
   for(const x of bins){
    k.lightPanel([x-5,3.36,s*7],[x+5,3.36,s*7],[x+5,3.36,s*7+.63],[x-5,3.36,s*7+.63],k.art.blank);
   }
  });
 }
 k.block(u,18.7,3.43,58,1.24,2.24,wood);
 k.label(u,19.44,3.46,57.6,2.19,title);
 // A shorter face at the corner can also be read from Hayvenhurst.
 k.block(-56.31,0,3.31,.53,29.25,1.46,wood);
 k.label(-56.6,0,3.34,29,1.39,title,3);
 for(const x of bins)for(const z of [-10,10]){
  const slope=z<0?1:-1;
  k.block(x,z,.04,14,5.5,.81,barn);
  k.block(x,z,.85,14.2,5.63,.12,white);
  k.quad([x-7,.98,z+2.7*slope],[x+7,.98,z+2.7*slope],[x+7,1.27,z-2.7*slope],[x-7,1.27,z-2.7*slope],white,produce);
  k.wall(x,z-2.71*slope,.98,14,.29,produce);
  for(const side of [-1,1]){
   const u=x+side*7;
   k.quad([u,.97,z+2.7*slope],[u,1.27,z-2.7*slope],[u,.97,z-2.7*slope],null,wood);
   k.wall(x,z+side*2.77,.6,13.8,.24,produce);
   k.wall(x,z+side*2.78,.095,13.9,.094,undefined,0,0x753a1f);
   k.wall(x,z+side*2.79,.47,13.9,.093,undefined,0,0xca8553);
   for(const a of [-4.5,0,4.5])
    k.wall(x+a,z+side*2.81,.29,2.5,.25,undefined,0,cream);
  }
 }
 tractor(k,...farmTractor);
 for(const z of pumpkinRows){
  k.block(39,z,.02,15,9,.38,0xd5a451);
  for(let j=0;j<4;j++){
   const x=33.5+3.56*j,v=z+j%2*3-1.5;
   k.drum(x,v,.4,1.68,1.63,.53,j%2?0xe0701b:0xee8c26,7,.77);
   k.wall(x,v,.936,.47,.19,undefined,0,pine);
  }
 }
 // Straight furrows of sweet corn and alternating leaf clusters.
 k.slab(64,0,31,41,0x88603c,.021);
 for(let i=0;i<6;i++){
  const x=51.6+i*5;
  for(const s of [-1,1])k.quad([x+2*s,.02,-20],[x+2*s,.02,20],[x,.74,20],[x,.74,-20],i%2?0x587535:0x789142);
  k.trim(()=>{
   for(let j=0;j<8;j++){
    const z=j*5-17,h=1.16+.28*Math.sin(j+i);
    k.quad([x-1.79,h,z],[x,.32,z],[x+1.79,h+.23,z],null,0x95aa45);
   }
  });
 }
}
