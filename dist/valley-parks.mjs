import {velodrome,trackHeight,tennisCourt,recreationCenter,teePosts,gardenSign} from './valley-recreation-plan.mjs';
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
// Burbank Boulevard looks straight down the practice field between the
// open tee bays. Beyond the short end net the river channel stays open.
function practiceTees(k){
 const green=0x214b3d,post=0x536356;
 k.slab(0,-10,143,120,0x789843,.024,true);
 for(let i=-3;i<=3;i++)k.slab(i*18,-14,9,102,0x86a651,.03);
 for(const [x,z,r,c] of [[-38,-40,14,0xf6bb4c],[0,-14,10,0xf8f2de],[36,-33,12,0x2c7cbc],[-30,9,9,0xc43731]]){
  k.disk(x,z,.041,r,r,c,16);k.disk(x,z,.046,r-1.47,r-1.47,0x92bc61,16);
  k.bar([x,.04,z],[x,2.76,z],.055,cream);
  k.quad([x,2.73,z],[x+4,2.43,z+.65],[x,2.12,z],null,c);
 }
 for(let i=-2;i<=2;i++)k.block(i*34.5,-66,0,.76,.76,8.9,post);
 const cable=(a,b)=>{
  const mid=[(a[0]+b[0])/2,8.17,(a[2]+b[2])/2];
  k.bar(a,mid,.045,post);k.bar(mid,b,.045,post);
 };
 for(let j=-2;j<2;j++)cable([j*34.5,8.81,-66],[(j+1)*34.5,8.81,-66]);
 k.tintedPane(0,-66,.05,138,8.08,0);
 for(const s of [-1,1]){
  const x=s*69;
  k.tintedPane(x,-6,.05,120,8.04,s<0?1:3);
  for(let j=1;j<=4;j++){
   const z=-66+j*30;
   k.block(x,z,0,.83,.83,8.9,post);cable([x,8.81,z-30],[x,8.81,z]);
  }
 }
 k.slab(0,55,140,38,0xc2b79c,.038);
 for(const x of teePosts)k.block(x,55,.03,.95,.95,3.67,green);
 for(let j=0;j<8;j++){
  const x=(j-3.5)*13.5;
  k.slab(x,43,11.56,10.22,0x22644a,.049);
  k.block(x+4.6,43,.054,1.1,5.7,.13,ink);
  k.trim(()=>{
   for(let n=-2;n<3;n++)k.block(x+4.6,43+n*.91,.19,.41,.45,.14,cream);
   k.drum(x-4.4,48,.07,.63,.63,.45,0xbc4736,6,1.3);
  });
 }
 for(let j=-4;j<=4;j++)k.block(j*13.5,43,.05,.56,11,.67,0x1c4538);
 k.block(0,50,3.44,112,19,.26,green);
 k.slab(0,50,112,19,0x3d7558,3.71,true);
 k.block(0,59.1,2.46,47,1.05,1.29,green);
 k.label(0,59.75,2.54,45.8,1.12,k.art.sign('DRIVING RANGE','#224939','#fff4cb','serif'));
 golfCart(k,61,59);
}
function golf(at){
 // The short seventh hole is one of the walking stops off Woodley.
 const hole=at(-811,-1989,'S',.81);
 hole.slab(0,0,26,11,0x799154,.018);
 hole.shadow(0,0,18,3,true,.041);
 for(const x of [-6.5,6.5])hole.block(x,0,.03,.66,.66,1.44,0x674c34);
 hole.block(0,0,.51,15.77,.76,.92,0xc6b28a);
 hole.wall(0,.53,.56,15.37,.81,hole.art.sign('WOODLEY LAKES|7     •     PAR 3','#305342','#fff6d9','serif'));
 golfCart(at(-812,-2004,'S',-.64),0,0);
 // Balboa and Encino occupy the floodplain south of the river.
 for(const [i,[x,z,len,w]] of [
  [-1339,-1570,142,50],[-1091,-1548,134,60],[-1030,-1520,126,48],
  [-991,-1510,142,45],[-821,-2089,194,60],[-786,-1838,215,62],
  [-718,-1753,157,50],[-757,-1580,102,55]
 ].entries())course(at(x,z),i,0,0,len,w);
 const range=valleyLandmarks.find(o=>o.kind==='range');
 practiceTees(at(range.x,range.z));
 for(const o of valleyLandmarks.filter(o=>o.kind==='club')){
  const g=at(o.x,o.z,o.face),w=o.w,d=o.d,h=o.h,v=d*.5;
  // Woodley has a compact starter's window and a separate cart return.
  // The lake behind this low roof remains visible on the approach.
  g.block(0,0,0,w,d,h,0xcbb58b,undefined,g.art.pane('store'),0x99856a);
  g.block(0,0,h-.48,w+4,d+3,.49,0x36524d);
  g.wall(-23,v+.09,.81,34,2.71,g.art.pane('cafe',1,5));
  g.block(-23,v+1,.81,36,3,.18,white);
  g.block(-12,v+5,3.54,72,12,.44,0x205961);
  for(const x of [-42,11])g.bar([x,0,v+8],[x,3.69,v+8],.15,white);
  g.block(26,v+1,.02,26,7,5.67,0x275250);
  g.label(26,v+4.59,2.16,24,1.57,g.art.sign('WOODLEY LAKES','#285649','#eee5af','serif'));
  g.trim(()=>{
   for(let i=0;i<5;i++)g.block(26,v+4.7,1.52-i*.26,23,.34,.06,0x8fa68a);
   g.block(-24,v+21,.29,26,3,.16,cream);
   for(const x of [-34,-14])g.block(x,v+21,.03,.51,2.12,.29,steel);
  });
  door(g,0,v+.2,9);
  for(const j of [-1,1]){
   parking(g,j*w*.32,v+25,w*.31,6+j);
   shadeTree(g,j*(w*.5+4),v+3,10,2+j);
  }
  golfCart(g,-8,v+36);

 }
 for(let i=0;i<4;i++){
  const k=at(-1135+i*45,-1479-i*12),x=0,z=0;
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
 // Keep trees on the east end of the track, clear of Can-Am and its apron.
 for(let j=4;j<7;j++)shadeTree(k,-158+j*51,-143,7+j%4,j);
 poleSign(k,124,90,47,1.67,2.8,k.art.sign('ENCINO  VELODROME','#254658','#fffbdc'),steel);
}
function courtLight(k,x,z){
 k.shadow(x,z,5,5);
 k.bar([x,0,z],[x,9,z],.17,steel);
 k.block(x,z,0,1.6,1.6,.68,chrome);
 for(const i of [-1,1]){
  k.block(x+i*1.35,z,8.85,2.64,2.52,.43,ink);
  k.slab(x+i*1.35,z,2.28,2.23,0xfff2c4,8.82);
 }
}
// A full 78 × 36 ft doubles court, separate singles sidelines, an open
// net that sags from 42 to 36 inches, and space to run behind the lines.
function tennis(k,x,z,side){
 const {baseline:b,services:v,doubles:w,singles:u,net:n,screen:d}=tennisCourt;
 k.slab(x,z,69,128,0x46816a,.014);
 k.slab(x,z,2*w,2*b,0x4f7fa5,.021);
 for(const s of [-1,1]){
  for(const offset of [u,w])k.slab(x+s*offset,z,.23,2*b,white,.033);
  k.slab(x,z+s*v,2*u,.23,white,.033);
  k.slab(x,z+s*b,2*w+.24,.31,white,.033);
  k.slab(x,z+s*(b-.53),.24,1.06,white,.033);
  k.bar([x+s*n,0,z],[x+s*n,1.14,z],.092,ink);
  courtLight(k,x+side*32,z+s*32);
  // Side gates remain open on the two paths beyond the court.
  const f=z+s*d;
  k.wall(x,f,.08,62,1.64,undefined,0,0x225548);
  k.bar([x-31,2.34,f],[x+31,2.34,f],.071,steel);
  k.slab(x,f,62,.35,0x296352,1.72);
  for(let j=-2;j<=2;j++)k.bar([x+j*15.5,0,f],[x+j*15.5,2.38,f],.053,chrome);
  k.trim(()=>{
   for(let i=1;i<5;i++)k.wall(x,f,1.68+i*.13,62,.011,undefined,0,steel);
   for(let i=-55;i<=55;i++)k.wall(x+i*.56,f,1.7,.045,.635,undefined,0,steel);
  });
 }
 k.slab(x,z,.26,2*v,white,.033);
 const top=i=>.94+.153*(i/n)**2;
 function strip(i,j,offset,width,c){
  const l=top(i)-offset,r=top(j)-offset;
  k.quad([x+i,l-width,z],[x+j,r-width,z],[x+j,r,z],[x+i,l,z],c);
 }
 for(let j=-3;j<3;j++){
  const l=n*j/3,r=n*(j+1)/3;
  strip(l,r,0,.065,white);
  k.quad([x+l,top(l),z+.1],[x+r,top(r),z+.1],[x+r,top(r),z-.1],[x+l,top(l),z-.1],white);
  k.trim(()=>{for(let i=1;i<=7;i++)strip(l,r,.111*i,.019,ink)});
 }
 k.trim(()=>{
  for(let j=-48;j<=48;j++){
   const u=n*j/48;
   k.wall(x+u,z,.094,j===0?.18:.06,top(u)-.14,undefined,0,j===0?white:ink);
  }
 });
}
// The Burbank court has open paths in from the boulevard and the park.
export function balboaTennis(k){
 k.slab(0,0,76,134,0xcebe9f,.01,true);
 tennis(k,0,0,1);
 for(const s of [-1,1]){
  courtLight(k,-31,s*33);
  const x=s*29;
  k.shadow(x,0,6,19,true);
  for(const z of [-5.4,5.4]){
   k.block(x,z,.01,2.1,.56,.48,steel);
   k.bar([x+s*.88,.1,z],[x+s*1.29,1.02,z],.11,steel);
  }
  for(const j of [-1,0,1]){
   k.block(x+j*.77,0,.49,.68,15,.065,cream);
   k.block(x+s*1.21,0,.79+j*.123,.28,15,.105,cream);
  }
  k.trim(()=>{
   // Zip bag and tube on one bench, pair of balls just off the baseline.
   if(s<0){
    k.block(x,-3,.56,1.39,3.67,.53,0x27536d);
    k.block(x+.69,-3,.81,.029,3.65,.066,0xff8928);
    k.drum(x,4,.56,.34,.34,.5,0x3c514b,8);
    k.drum(x,4,1.06,.35,.35,.04,0xd9ec61,8);
   }
   const z=43*s;
   k.drum(17,z,.034,.13,.13,.066,0xdfec5a,8);
  });
 }
 // Lettering on both sides of the dark green east windscreen.
 const uv=k.art.sign('BALBOA  •  TENNIS','#225548','#f9edbd');
 for(const d of [1,-1])k.label(0,tennisCourt.screen+.09*d,.41,24,.94,uv,d>0?0:2);
}
function infield(k,z){
 const clay=0xc79566,turf=0x659553;
 k.disk(0,z,.012,79,74,0x76a054,40);
 k.disk(0,z+8,.017,48,51,clay,36);
 k.quad([-38,.023,z+11],[0,.023,z+49],[38,.023,z+11],[0,.023,z-27],turf);
 k.disk(0,z+11,.026,7,7,clay,16);
 k.slab(0,z+11,1.92,.56,white,.032);
 for(const [x,t] of [[-42,11],[0,-31],[42,11]]){
  k.disk(x,z+t,.025,6.1,6.1,clay,16);
  k.block(x,z+t,.026,1.63,1.63,.084,white);
 }
 k.quad([-.91,.033,z+53],[.91,.033,z+53],[.91,.033,z+52],[-.91,.033,z+52],white);
 k.quad([-.91,.033,z+53],[0,.033,z+54],[.91,.033,z+53],null,white);
 for(const s of [-1,1]){
  k.quad([0,.03,z+53],[s*68,.03,z-15],[s*67.55,.03,z-15],[0,.03,z+52.55],white);
  k.bar([s*68,0,z-15],[s*68,5,z-15],.09,0xe5b536);
  k.trim(()=>{
   for(let i=0;i<4;i++){
    const y=.27+i*.32,v=z+42+2*i;
    k.block(s*42,v,y,30,2,.116,chrome);
    for(const d of [-1,1])k.block(s*42+11*d,v,0,.67,.81,y,steel);
   }
  });
  courtLight(k,s*69,z+53);
 }
 // Backstop with a low padded skirt behind home plate.
 const v=z+65;
 k.wall(0,v,.047,33,.9,undefined,0,0x255545);
 k.bar([-16.5,3.8,v],[16.5,3.8,v],.074,steel);
 for(const x of [-16.5,-5.5,5.5,16.5])k.bar([x,0,v],[x,3.83,v],.072,steel);
 k.trim(()=>{
  for(let i=1;i<=16;i++)k.wall(0,v,.88+i*.168,33,.014,undefined,0,steel);
  for(let i=-30;i<=30;i++)k.wall(i*.55,v,.9,.046,2.91,undefined,0,steel);
 });
}
function recPark(at){
 const {x,z,courts,fields}=recreationCenter,k=at(x,z);
 k.slab(0,0,208,593,0x8ca35c,-.026);
 k.slab(-86,0,8,588,0xc8b28d,.019);k.slab(86,0,8,588,0xc8b28d,.019);
 k.slab(0,-176,177,8,0xc8b28d,.019);
 k.slab(-12,-191,22,27,0xcbbfae,.023);
 k.block(-12,-230,.03,104,68,5.6,0xbd9b70,k.art.pane('office',2,10));
 k.hip(-12,-230,5.59,109,78,1.13,0x6b6248,.84);
 k.block(-12,-195.4,3.26,99,1.42,1.53,0x27533e);
 k.label(-12,-194.55,3.35,96,1.34,k.art.sign('VAN NUYS SHERMAN OAKS PARK','#285843','#fff4cb'));
 door(k,-12,-195.8,9);
 for(const i of [-1,1]){
  const a=-12+i*36;
  hedge(k,a,-190,27,5,.77);
  palm(k,-12+i*53,-184,10+i,1+i);
  shadeTree(k,i*71,-219,8,i);
 }
 for(const [u,v] of courts)tennis(k,u,v,Math.sign(u));
 for(const offset of fields)infield(k,offset);
 for(let j=0;j<12;j++)for(const s of [-1,1])shadeTree(k,96*s,-270+48*j,6+(j+3*s)%4,j);
 for(const s of [-1,1]){
  palm(k,s*77,-44,9+s,s);
  palm(k,s*76,131,12-s,s+1);
  hedge(k,s*56,-29,32,4,.59);
  k.trim(()=>{
   const x=s*77;
   k.block(x,-101,.43,1.76,10,.097,0x54755c);
   k.block(x+s*.8,-101,.54,.18,10,.46,0x54755c);
   for(const t of [-1,1])k.block(x,-101+t*3.7,0,.7,.73,.43,steel);
  });
 }
 // Monument on the Van Nuys frontage, visible from both the road and path.
 const park=at(x-96,z-24,'W');
 park.block(0,0,.03,39,2.29,1.75,0x9f8360);
 park.block(0,0,1.76,40,2.71,.15,cream);
 park.label(0,1.27,.29,37.9,1.35,park.art.sign('VAN NUYS • SHERMAN OAKS|RECREATION CENTER','#27533e','#fff8dd','serif'));
}
export function gateGarden(k){
 const {x,z}=gardenSign;
 k.block(x,z,.01,64,3.2,.44,0x8d8575);
 k.block(x,z,1.03,58,1.82,1.72,0x364d3d);
 k.block(x,z,2.75,63,3.65,.23,0x423832);
 k.label(x,z-1.03,1.18,55,1.44,k.art.sign('THE JAPANESE GARDEN','#3d543e','#fff6ca','serif'),2);
 for(const u of [-29,29])k.block(x+u,z,0,2.7,2.6,2.8,0x695030);
}
function lake(at){
 // Tree-lined walk with flowering cherries in the later decades.
 for(let j=3;j<15;j++){
  const x=-1430+31*j,z=-1856+Math.sin(j*1.32)*7;
  if(x>-1164&&x<-976||x>-1282&&x<-1198)continue;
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
  const g=at(-1078,-1872+j*11,'E'),paint=[0x2f86a7,0xd89845,0x4b8c80][j];
  g.block(0,0,.09,6.19,11,.29,paint);
  g.block(0,-1,.35,5.11,6.2,.25,white);
  g.block(0,-3,.56,5.11,1.22,.53,paint);
  g.block(0,3,.53,2,2,.35,white);
  for(const s of [-1,1])g.bar([s*2,.37,-2],[s*2,1.59,-2],.071,chrome);
  g.block(0,-1,1.61,6.13,6,.13,paint);
 }
 const k=at(-1110,-1822);
 k.block(0,0,.02,14.3,7,2.63,0xa07a58);
 k.hip(0,0,2.65,17,11,.75,0x506c69);
 k.label(0,3.78,1.4,13,.68,k.art.sign('BOAT RENTALS','#245d65','#ffefbf'));
}
export function buildParks(at){golf(at);track(at);recPark(at);lake(at)}
