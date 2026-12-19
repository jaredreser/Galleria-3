// The long vertical piers and stepped crown of the 1932–33 Municipal
// Building contrast with the later courthouse slab on Sylmar Avenue.
import {cream,white,ink,chrome,glass,steel,grass,palm,shadeTree,hedge,door,arch,parking} from './valley-fixtures.mjs';
function flag(k,x,z,h){
 k.bar([x,0,z],[x,h,z],.12,chrome);
 for(let i=0;i<13;i++)k.wall(x+4,z,h-1.5+i*.11,8,.113,undefined,0,i%2?white:0xad3332);
 k.wall(x+1.6,z+.06,h-.83,3.2,.76,undefined,0,0x294479);
 for(let j=0;j<3;j++)for(let i=0;i<5;i++)k.wall(x+.32+i*.62,z+.09,h-.73+j*.21,.23,.065,undefined,0,white);
}
function cityHall(k){
 const stone=0xe2d5b1,relief=0xfef0ce,bronze=0x59523d,slate=0x5d635b;
 k.slab(0,36,216,197,grass,.02);
 k.slab(0,71,42,107,0xccc2a6,.032);k.slab(0,83,192,15,0xbfb495,.031);
 k.slab(0,28,137,63,0x9d917b,.034);
 for(let i=0;i<4;i++)k.slab(0,45-i*1.8,69-i*2,20,0xe2d6bc,.037+i*.008);
 // Low flanking wings, repeated relief panels and a recessed bronze portal.
 k.block(0,0,0,124,88,8.5,stone,null,null,0xb3a589);
 k.block(0,-4,7.7,79,72,21.3,stone);
 k.block(0,-4,29,58,55,3.8,stone);
 for(const i of [-1,1]){
  for(const x of [20,28,36,44,52,59]){
   k.wall(i*x,44.19,1,4.15,6.52,k.art.pane('office',3,2));
   k.block(i*(x-3.76),44.26,.14,1.36,1.22,8.55,relief);
  }
  k.block(i*47,0,8.26,31,89,.36,relief);
  for(let j=-3;j<=3;j++){
   const z=-4+j*9;
   k.wall(i*39.65,z,9.28,5.26,18.32,k.art.pane('office',6,2),i<0?3:1);
   k.block(i*39.8,z-4.5,8.5,1.32,2.22,19.96,relief);
  }
  if(i<0)k.wall(0,-40.18,10,68,17.25,k.art.pane('office',5,10),2);
  k.block(i*16,42,0,5.2,9,10.2,relief);
  k.block(i*14,44,0,1.9,6.8,9.1,stone);
  k.block(i*10.9,44,.2,1.2,5.4,6.45,bronze);
  k.block(i*14.3,48.1,.12,2.1,1.3,2.12,bronze);
  k.block(i*14.3,48.1,2.24,1.7,1.1,1.06,0xffdda1);
 }
 for(let j=-4;j<=4;j++){
  const x=j*8.29,tall=Math.abs(j)<3;
  k.wall(x,32.23,8.56,5.18,18.58,k.art.pane('office',6,2));
  for(let i=1;i<6;i++)k.wall(x,32.34,8.71+i*3.1,5.22,.58,undefined,0,slate);
  for(const i of [-1,1]){
   k.block(x+i*3.73,32.39,8.41,1.41,1.93,tall?20.84:19.86,relief);
   k.block(x+i*3.1,32.4,8.41,.36,2.22,tall?20.7:19.36,0xc1b180);
  }
  k.block(x,31.9,27.16,4.84,1.6,1.42,stone);
  k.wall(x,32.92,27.36,2.88,.63,undefined,0,bronze);
 }
 for(let i=-3;i<=3;i++){
  const y=30.34+(3-Math.abs(i))*.77;
  k.block(i*8,24.88,28.5,7.8,3.14,y-28.5,relief);
  k.wall(i*8,26.58,29.44,4.5,y-29.74,undefined,0,bronze);
  k.block(i*8,25.16,y-.18,8.4,3.63,.24,stone);
 }
 k.block(0,-3,32.51,39,27,.88,stone);
 k.bar([0,33,-3],[0,36,-3],.135,bronze);
 k.block(0,38,0,28,14,9.4,stone);
 k.wall(0,45.24,.09,20,4.62,undefined,0,ink);arch(k,0,45.24,4.67,2.11,20,ink);
 k.wall(0,45.38,.18,14,4.33,k.art.pane('door',1,2));
 for(let i=-3;i<=3;i++)k.wall(i*2.33,45.48,.13,.45,4.93,undefined,0,bronze);
 k.label(0,45.36,7.15,26,1.47,k.art.sign('VAN NUYS CITY HALL','#d3c39f','#473e2d','serif'));
 k.block(0,41,9.1,36,12,.52,relief);
 for(const i of [-1,1]){
  for(const j of [0,1,2]){
   const x=i*(32+j*9),z=68+j*19;
   palm(k,x,z,j===0?15:21+j*2,x+z);
   k.disk(x,z,.04,5,5,0x716239,10);
  }
  shadeTree(k,i*74,45,9.8,i+1);shadeTree(k,i*77,111,11,i+2);
  hedge(k,i*46,60,41,5,1.04);hedge(k,i*78,80,8,41,.84);
  for(const j of [0,1,2]){
   k.bar([i*23,.12,65+j*22],[i*23,3.91,65+j*22],.16,bronze);
   k.drum(i*23,65+j*22,3.85,1.18,1.18,.74,0xffedb5,6);
   k.drum(i*23,65+j*22,4.59,1.94,1.94,.38,bronze,6,0);
  }
 }
 flag(k,-27,64,11.2);
}
function hospital(k,o){
 const band=0xdbd6c9,fog=0x949c92,teal=0x315763;
 k.block(0,-39,0,248,80,9.5,band,k.art.pane('office',3,12),k.art.pane('office',3,8));
 for(const [x,z,r,levels] of [[-59,17,53,3],[55,15,62,7]]){
  const count=24,h=levels===7?25.5:11;
  k.drum(x,z,0,r,r,h,band,count,1);
  for(let i=0;i<levels;i++){
   const y=.81+i*3.44;
   k.drum(x,z,y,r+.22,r+.22,2.38,teal,count,1,false);
   k.drum(x,z,y+2.33,r+1.23,r+1.23,.24,white,count,1,false);
  }
  for(let i=0;i<count;i++){
   const a=2*Math.PI*i/count;
   k.bar([x+Math.sin(a)*r,0,z+Math.cos(a)*r],[x+Math.sin(a)*r,h,z+Math.cos(a)*r],.54,band);
   for(const bias of [-.28,.28]){
    const b=a+bias*2*Math.PI/count;
    k.bar([x+Math.sin(b)*r,.3,z+Math.cos(b)*r],[x+Math.sin(b)*r,h-.33,z+Math.cos(b)*r],.35,band);
   }
  }
  k.drum(x,z,h-.64,r+1.16,r+1.16,.64,white,count);
  k.block(x,z-11,h,25,19,.92,fog);
 }
 k.block(3,36,0,41,48,11.45,band);
 k.label(3,60.25,7.28,39,2.9,k.art.sign('VALLEY PRESBYTERIAN|H O S P I T A L','#dfd9cc','#304842'));
 k.block(3,73,3.72,66,38,.46,white);
 for(const i of [-1,1]){
  k.block(3+i*31,87,0,1.5,1.5,3.97,band);
  k.label(3+i*13,92.15,3.73,16,.45,k.art.sign(i===1?'EMERGENCY':'ADMITTING','#ae2f26','#fff3df'));
 }
 door(k,3,60,17);
 k.slab(0,118,270,102,0x9a988a,.025);
 for(const i of [-1,1]){
  parking(k,i*83,102,95,15+i);
  k.slab(i*79,146,102,26,grass,.038);
  for(let j=0;j<3;j++)palm(k,i*(44+j*34),145,9+j*2.8,i+j);
  hedge(k,i*78,156,78,4);
 }
 flag(k,33,128,10);flag(k,40,128,9.3);
}
export function buildCivic(k,o){
 const {kind,w,d,h,apron,name}=o,z=d/2;
 if(kind==='hall'){cityHall(k);return}
 if(kind==='round'){hospital(k,o);return}
 const bank=kind==='bank',school=kind==='school',clinic=kind==='hospital',tower=kind==='highrise',court=kind==='court';
 const color=school?0xb36c50:bank?white:cream;
 const levels=Math.max(2,Math.round(h/3.45));
 k.block(0,0,0,w,d,h,color,null,null,0xb9b098);
 for(const i of [-1,1]){
  k.wall(i*(w*.5+.16),0,1,d*.88,h-2,k.art.pane('office',Math.min(levels,6),6),i>0?1:3);
  k.wall(0,i*(z+.2),.76,w*.97,h-1.54,k.art.pane('office',Math.min(levels,6),10),i>0?0:2);
 }
 const fac=court||tower?h/levels:3.3;
 if(tower||court||clinic){
  for(let i=1;i<levels;i++)k.block(0,0,fac*i-.23,w+1.2,d+1.4,.52,court?0xbdbab1:white);
  for(let i=-3;i<=3;i++){
   const thin=court?2.9:i%2?5:1.2;
   k.block(w*.154*i,z,.3,thin,tower?7:3,h-.32,color);
   if(tower&&i%2)k.block(w*.154*i,z+2.5,h,thin,3,.83,color);
  }
  k.block(0,0,h-.42,w+1.6,d+2,.46,color);
  k.block(-w*.22,0,h,34,d*.37,1.16,chrome);
 }
 if(bank){
  k.block(0,z+.4,0,44,1.8,h,0xaa5936);
  for(const i of [-1,0,1])k.wall(i*12,z+1.54,1.1,11,6.5,k.art.pane('cafe',2,4),0,i===0?0xdca154:0x94d3bd);
  k.block(0,z+5,h-.24,w+3,25,.48,white);
  for(let i=-3;i<=3;i++)k.block(i*17.7,z+14,0,2.7,3.2,h,white);
 }else if(school){
  k.slab(0,z+apron/2,w+11,apron,grass,.03);
  k.slab(0,z+apron/2,46,apron,0xd3c8ac,.039);
  for(const i of [-1,1]){
   for(let j=0;j<6;j++)k.block(i*(35+j*20),z,.1,2.5,2,h,cream);
   for(let j=0;j<4;j++)shadeTree(k,i*(53+26*j),z+19+(j%2)*8,7+j,j);
   hedge(k,i*88,z+3,83,5);
  }
  k.block(0,z,0,55,20,h+1.17,cream);
  k.block(0,z+9,3.4,65,12,.33,white);
  flag(k,34,z+21,10.45);
 }else if(kind==='church'){
  k.hip(0,0,h-.2,w+3,d+3,3.52,0x875739,.86);
  k.block(0,z+1,0,47,9,h-.1,0xaf8057);
  k.block(0,z+6,h*.55,1.09,1,4.1,white);k.block(0,z+6,h*.81,10,1,.31,white);
 }else if(kind==='post'||kind==='masonic'){
  for(let i=-3;i<=3;i++)k.block(w*.142*i,z+1,0,3,5,h,cream);
  k.block(0,z+3,h-.82,w,7,.79,white);
  if(kind==='post')flag(k,-w*.34,z+15,10.8);
 }
 const ext=school?10:kind==='church'?5.5:bank?1.6:4;
 if(!school)k.block(0,z+ext/2,0,14,ext,3.32,color);
 if(!school)k.block(0,z+ext,3.27,Math.min(72,w*.6),9,.49,clinic?0xab4033:chrome);
 door(k,0,z+ext,12,2.85);
 const text=clinic?'SHERMAN OAKS HOSPITAL':name.toUpperCase();
 k.label(0,z+ext+4.65,school?h-2.1:3.18,Math.min(65,w*.58),school?1.74:1.31,k.art.sign(text,clinic?'#9b362e':bank?'#e9e9da':'#244250',bank?'#a72a27':'#fff4d8'));
 if(clinic){
  k.label(0,z+3.7,h-2.42,76,2.28,k.art.sign('SHERMAN OAKS HOSPITAL','#f2eade','#214d69'));
  k.block(-w*.39,z+2,h-3.7,3.4,1.5,3,0xb72424);k.block(-w*.39,z+2.2,h-2.73,9.7,1,1.14,0xb72424);
 }
 if(!school)for(const i of [-1,1]){
  const x=w*.39*i;
  if(apron>50)parking(k,x*.74,z+17,w*.38,i+5);
  palm(k,x,z+apron-6,bank?13:10+i*2,x);
  hedge(k,x,z+apron-6,w*.18,6);
 }
}
