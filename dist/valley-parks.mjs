import {velodrome,trackHeight} from './valley-recreation-plan.mjs';
import {valleyLandmarks} from './valley-places-plan.mjs';
import {cream,white,ink,glass,grass,chrome,steel,rust,palm,shadeTree,hedge,door,lamp,parking,poleSign} from './valley-fixtures.mjs';

function course(k,n,x,z,len,w){
 const green=z-len*.36;
 k.disk(x,z,-.008,w/2,len/2,n%2?0x81a85d:0x8dad5d,24,.084);
 k.disk(x,green,-.002,w*.37,Math.min(len*.154,w*.48),0x9fbd6a,24,.038);
 k.disk(x-w*.36,green+11,.005,w*.12,w*.28,0xd5c391,15,.11);
 k.disk(x+w*.31,green-6,.005,w*.16,w*.22,0xd6c994,14,.09);
 k.slab(x,z+len*.42,w*.43,21,0x709553,.009);
 k.bar([x,0,green],[x,2.52,green],.042,cream);
 k.quad([x,2.47,green],[x+3.2,2.28,green+.7],[x,1.98,green],null,n%2?0xd44832:0xf5d44d);
 for(let j=0;j<5;j++){
  const v=z+len*(j/5-.43);
  shadeTree(k,x+w*(.6+.05*Math.sin(j)),v,6.73+(n+j)%5,j);
 }
}
function golfCart(g,x,z){
 g.shadow(x,z,7.6,9.4,true,.045);
 g.block(x,z,.21,4.42,7,.41,cream);
 g.block(x,z-1,.61,4.33,2,.52,0x345440);
 for(const i of [-1,1]){
  g.bar([x+i*2,.46,z-3],[x+i*2,1.79,z-3],.053,steel);
  g.bar([x+i*2,.46,z+3],[x+i*2,1.79,z+2],.053,steel);
  for(const b of [-1,1])g.block(x+i*2,z+b*2,.04,.79,1.47,.39,ink);
 }
 g.block(x,z,1.76,5,8,.11,white);
 g.trim(()=>{
  g.bar([x,.43,z+1.7],[x,1.06,z+.54],.059,steel);
  g.drum(x,z+.54,1.01,.74,.74,.055,steel,8);
  g.bar([x,.27,z-3.69],[x+.71,1.03,z-4.35],.35,0x814832);
  for(const i of [-1,0,1]){
   g.bar([x+i*.31+.71,1.01,z-4.35],[x+i*.47+1,1.47-i*.06,z-4.57],.036,chrome);
   g.block(x+i*.47+1.15,z-4.57,1.45-i*.06,.41,.29,.07,steel);
  }
 });
}
function golf(at){
 // The short seventh hole is one of the walking stops off Woodley.
 const hole=at(-924,-2729,'S',.81);
 hole.slab(0,0,26,11,0x799154,.018);
 hole.shadow(0,0,18,3,true,.041);
 for(const x of [-6.5,6.5])hole.block(x,0,.03,.66,.66,1.44,0x674c34);
 hole.block(0,0,.51,15.77,.76,.92,0xc6b28a);
 hole.wall(0,.53,.56,15.37,.81,hole.art.sign('WOODLEY LAKES|7     •     PAR 3','#305342','#fff6d9','serif'));
 golfCart(at(-921,-2744,'S',-.64),0,0);
 // Balboa and Encino occupy the floodplain south of the river.
 for(const [i,[x,z,len,w]] of [
  [-1755,-1920,381,84],[-1647,-1970,258,93],[-1538,-1943,228,88],
  [-1424,-1856,361,95],[-1303,-1806,360,98],[-1188,-1752,355,91],
  [-1076,-1706,311,88],[-970,-1638,202,77],
  [-1050,-2710,559,92],[-936,-2602,383,77],
  [-1031,-2231,276,87],[-900,-2202,247,91],
  [-952,-3411,429,83],[-824,-3417,475,96],[-697,-3501,324,88],
  [-575,-3549,221,91],[-437,-3584,136,86]
 ].entries())course(at(x,z),i,0,0,len,w);
 for(const [x,z] of [[-1077,-2488],[-944,-2368],[-902,-2611],[-972,-2871],[-852,-3400]]){
  at(x,z).disk(0,0,.016,25,39,0x618d80,26,.087);
 }
 for(const o of valleyLandmarks.filter(o=>o.kind==='club')){
  const g=at(o.x,o.z,o.face),w=o.w,d=o.d,h=o.h,v=d*.5;
  g.block(0,0,0,w,d,h,cream,g.art.pane('office',1,8),g.art.pane('store'));
  g.hip(0,0,h,w+12,d+19,1.71,0x645541,.62);
  for(let j=-3;j<=3;j++)g.block(j*w/6,v+7,0,1.1,1.2,h,0x71513d);
  g.block(0,v+9,h-1.3,w+8,1.11,1.46,0x385042);
  g.label(0,v+9.72,h-1.22,w*.81,1.31,g.art.sign(o.id==='balboa-golf'?'BALBOA     •     ENCINO':'WOODLEY LAKES','#2b483c','#e9dbb6','serif'));
  door(g,0,v+.2,9);
  for(const j of [-1,1]){
   parking(g,j*w*.32,v+25,w*.31,6+j);
   shadeTree(g,j*(w*.5+4),v+3,10,2+j);
  }
  for(let j=0;j<2;j++)golfCart(g,14+j*8,v+48);

 }
 for(let i=0;i<5;i++){
  const k=at(-1451+i*59,-1528-i*12),x=0,z=0;
  k.bar([x,0,z],[x,12.6,z],.21,steel);
  k.block(x,z,12.6,8.2,2,1.19,chrome);
  for(let j=0;j<3;j++)k.wall(x+(j-1)*2.58,z-1.1,12.77,2.21,.67,undefined,2,0xffeccc);
 }
}
function track(at){
 const {x,z,rx,rz}=velodrome,k=at(x,z),N=88;
 const point=(a,r,h)=>[rx*r*Math.cos(a),trackHeight(r,a)+h,rz*r*Math.sin(a)];
 k.slab(0,0,360,235,0x8e9e64,-.05);
 k.disk(0,0,.018,rx*.78,rz*.78,0x79995b,60);
 for(let i=0;i<N;i++){
  const a=Math.PI*2*i/N,b=Math.PI*2*(i+1)/N;
  const strip=(from,to,h,c)=>k.quad(point(a,from,h),point(b,from,h),point(b,to,h),point(a,to,h),c);
  strip(.77,1,.021,0xb8b7a8);strip(1,1.095,.021,0x859552);
  strip(.76,.802,.032,0x688ca4);strip(.806,.814,.036,0x393c39);
  strip(.855,.866,.037,0xae392c);strip(.924,.936,.037,0x456f93);strip(.991,1,.034,white);
  if(i===21||i===22)strip(.78,1,.04,i===22?white:ink);
  if(i>47&&i<85){
   const p=(t,h)=>point(t,1.019,h);
   k.bar(p(a,.88),p(b,.88),.044,chrome);
   if(i%2===0)k.bar(p(a,0),p(a,.89),.048,chrome);
  }
 }
 for(const i of [-1,1]){
  for(let j=0;j<5;j++)k.block(i*60,-106-3*j,.03,76,3.5,.32+j*.29,j%2?cream:0x898776);
  for(let j of [-1,1])lamp(k,i*145,j*83,11.3);
 }
 k.block(0,-108,.05,40,15,2.53,0x6d8077);
 k.block(0,-108,2.48,46,22,.27,cream);
 k.label(0,-100.3,.9,36,1.13,k.art.sign('ENCINO   VELODROME','#254658','#fffbdc'));
 // Finish line and the track name read from the steep western turn.
 for(const i of [-1,1]){
  const u=i*58;
  k.block(u,-113,1.41,73,.8,1.21,0xf0eee2);
  k.label(u,-112.39,1.49,69,1.03,k.art.sign('ENCINO   VELODROME','#254658','#fffbdc'));
 }
 for(let j=0;j<7;j++)shadeTree(k,-158+j*51,-143,7+j%4,j);
 poleSign(k,124,90,47,1.67,2.8,k.art.sign('ENCINO  VELODROME','#254658','#fffbdc'),steel);
}
function recPark(at){
 const k=at(1814,-903);
 k.slab(0,0,208,593,0x8ca35c,-.026);
 k.slab(-86,0,8,588,0xc8b28d,.019);k.slab(86,0,8,588,0xc8b28d,.019);
 k.slab(0,-176,177,8,0xc8b28d,.019);
 k.block(-12,-230,.03,104,68,5.6,0xbd9b70,k.art.pane('office',2,10));
 k.hip(-12,-230,5.59,109,78,1.13,0x6b6248,.84);
 k.label(-12,-195.73,3.35,82,1.27,k.art.sign('VAN NUYS SHERMAN OAKS PARK','#285843','#fff4cb'));
 door(k,-12,-195.8,9);
 for(let j=0;j<2;j++){
  const x=j*74-37;
  k.slab(x,-101,69,128,0x507967,.014);k.slab(x,-101,47,94,0x6387a3,.021);
  for(const s of [-1,1]){
   for(const u of [19,23.5])k.slab(x+s*u,-101,.46,94,white,.033);
   for(const z of [25,47])k.slab(x,-101+s*z,47,.46,white,.033);
   k.bar([x+s*27,0,-101],[x+s*27,1.24,-101],.08,chrome);
  }
  k.slab(x,-101,.45,50,white,.033);
  k.wall(x,-101,.18,54,.89,undefined,0,0x374541);
  k.wall(x,-101,1.01,54,.083,undefined,0,white);
 }
 for(let j=0;j<2;j++){
  const z=45+j*159;
  k.disk(0,z,.012,77,74,0x77a456,24);
  k.disk(0,z+15,.017,42,46,0xc2945f,24);
  k.quad([-28,.022,z+21],[0,.022,z+50],[28,.022,z+21],[0,.022,z-7],0x82a460);
  for(const [a,b] of [[-31,21],[0,52],[31,21],[0,-10]])k.slab(a,z+b,2.75,2.75,white,.029);
  for(const s of [-1,1]){
   k.bar([0,.035,z+52],[s*67,.035,z-15],.129,white);
   lamp(k,s*66,z+58,10.9);
  }
 }
 for(let j=0;j<12;j++)for(const s of [-1,1])shadeTree(k,96*s,-270+48*j,6+(j+3*s)%4,j);
}
export function gateGarden(k){
 k.block(-735,-2899,0,2,38,1.13,0x866e51);
 k.label(-736.18,-2899,1.29,34,1.14,k.art.sign('THE JAPANESE GARDEN','#3d543e','#fff6ca','serif'),3);
 for(const z of [-2916,-2882])k.block(-735,z,0,2.8,2.69,2.7,0x695030);
}
function lake(at){
 // Tree-lined walk with flowering cherries in the later decades.
 for(let j=0;j<17;j++){
  const x=-1746+31*j,z=-2518+Math.sin(j*1.32)*7;
  if(x>-1480&&x<-1292||x>-1598&&x<-1514)continue;
  const k=at(x,z);
  k.period('brick',()=>shadeTree(k,0,0,7+j%3,j));
  k.period('late',()=>{
   k.bar([0,0,0],[0,3.36,0],.22,0x695545);
   for(let n=0;n<5;n++){
    const a=Math.sin(n*2.4)*7,v=Math.cos(n*2.4)*6,h=3.57+n%3*.67;
    k.bar([0,2,0],[a,h,v],.14,0x665041);
    k.canopy(a,v,h+.46,6.8,6.4,1.56,[0xa06569,0xe6bba9,0xffdfd5],n,7);
   }
  });
 }
 for(let j=0;j<3;j++){
  const g=at(-1394,-2534+j*11,'E'),paint=[0x2f86a7,0xd89845,0x4b8c80][j];
  g.block(0,0,.09,6.19,11,.29,paint);
  g.block(0,-1,.35,5.11,6.2,.25,white);
  g.block(0,-3,.56,5.11,1.22,.53,paint);
  g.block(0,3,.53,2,2,.35,white);
  for(const s of [-1,1])g.bar([s*2,.37,-2],[s*2,1.59,-2],.071,chrome);
  g.block(0,-1,1.61,6.13,6,.13,paint);
 }
 const k=at(-1426,-2484);
 k.block(0,0,.02,14.3,7,2.63,0xa07a58);
 k.hip(0,0,2.65,17,11,.75,0x506c69);
 k.label(0,3.78,1.4,13,.68,k.art.sign('BOAT RENTALS','#245d65','#ffefbf'));
}
export function buildParks(at){golf(at);track(at);recPark(at);lake(at)}
