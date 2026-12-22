import {trace} from './modern-store-signs.mjs';
import {bankMonogram,bankName,bankModern} from './valley-brand-traces.mjs';
import {print} from './corner-kit.mjs';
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
 k.slab(0,25,193,155,grass,.02);
 k.slab(0,65,42,74,0xccc2a6,.032);k.slab(0,83,177,15,0xbfb495,.031);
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
   const x=i*(32+j*9),z=61+j*17;
   palm(k,x,z,j===0?15:21+j*2,x+z);
   k.disk(x,z,.04,5,5,0x716239,10);
  }
  shadeTree(k,i*74,45,9.8,i+1);shadeTree(k,i*77,93,11,i+2);
  hedge(k,i*46,60,41,5,1.04);hedge(k,i*78,80,8,41,.84);
  for(const j of [0,1,2]){
   k.bar([i*23,.12,60+j*19],[i*23,3.91,60+j*19],.16,bronze);
   k.drum(i*23,60+j*19,3.85,1.18,1.18,.74,0xffedb5,6);
   k.drum(i*23,60+j*19,4.59,1.94,1.94,.38,bronze,6,0);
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
 // The southern drum projects past the lobby. Carry the name across
 // the street edge of the canopy, clear of both cylinders and the flags.
 k.block(3,74,3.72,66,40,.46,white);
 k.block(3,89,4.18,62,9,3.17,band);
 k.block(3,89,7.35,63,10,.19,white);
 k.block(3,93.55,4.34,60.8,.36,2.9,0x395758);
 k.label(3,93.83,4.43,60,2.72,k.art.sign('VALLEY PRESBYTERIAN|H O S P I T A L','#f4f0df','#163f46'));
 for(const i of [-1,1]){
  k.block(3+i*30,89,0,2,2,3.97,band);
  k.label(3+i*16,94.12,3.73,19,.45,k.art.sign(i===1?'EMERGENCY':'ADMITTING','#ae2f26','#fff3df'));
 }
 door(k,3,60,17);
 k.slab(0,118,270,102,0x9a988a,.025);
 for(const i of [-1,1]){
  parking(k,i*83,102,95,15+i);
  k.slab(i*79,146,102,26,grass,.038);
  palm(k,i*108,142,11.8,i);palm(k,i*123,152,14.6,i+1);
  hedge(k,i*78,156,78,4);
 }
 flag(k,85,115,10);flag(k,96,115,9.3);
}
// Two very different street entrances. The prewar Van Nuys building
// has paired sash windows, reeded piers and a recessed red double door.
function vanNuysHigh(k,{w,d,h,apron}){
 const z=d/2,stone=0xd6c39f,relief=0xe9dcc3;
 const sash=k.art.tile('vnhs-sash',g=>{
  g.fillStyle='#ece6d4';g.fillRect(0,0,80,64);
  for(let i=0;i<2;i++){
   const x=8+i*33;
   g.fillStyle='#78756c';g.fillRect(x-2,5,34,54);
   for(let j=0;j<6;j++)for(let s=0;s<4;s++){
    g.fillStyle=['#35454a','#667374','#556260','#869391','#526766'][(j+3*s)%5];
    g.fillRect(x+7.64*s,7+j*8.41,6.27,7.09);
   }
  }
 },80);
 k.block(0,0,0,w,d,h,stone,null,null,0xb9b19a);
 k.slab(0,z+apron*.5,w+10,apron,0xa1aa72,.027);
 k.slab(0,z+apron*.5,62,apron,0xcebe9f,.034);
 k.block(0,z,.04,w,1.5,.62,relief);
 k.block(0,z,h-.42,w+2,2,.39,relief);
 k.block(0,z,h-1.76,w+2,1.35,.18,relief);
 for(let i=-7;i<=7;i++){
  const x=i*18.4;
  for(const y of [.92,5.21]){
   if(!i&&y<1)continue;
   k.wall(x,z+.18,y,12.8,3.1,sash);
   k.block(x,z+.51,y-.11,12.9,1,.15,relief);
  }
  const central=Math.abs(i)<3;
  if(i!==7){
   const t=x+9.2,tall=Math.abs(t)<30;
   k.block(t,z+.87,.05,5.28,2.14,tall?h-.83:8.48,relief);
   k.block(t,z+1.19,tall?h-.89:8.36,5.7,2.67,.18,stone);
   k.trim(()=>{
    for(let j=-2;j<=2;j++)k.wall(t+j*.915,z+2,.68,.38,tall?8.39:7.52,undefined,0,0xbfaf93);
   });
  }
  if(central&&i)for(let j=0;j<4;j++)k.block(x,z+.59,4.23+.18*j,2.3+j*.53,.8,.097,0xb09d7c);
 }
 for(const s of [-1,1]){
  for(let i=0;i<5;i++)for(const y of [1.28,5.34])k.wall(s*(w/2+.1),42-i*21,y,12.8,2.71,sash,s>0?1:3);
  for(const x of [50,91,130])shadeTree(k,x*s,z+14,11+(x%4),x+s,14.8);
  k.block(57*s,z+8,.01,60,10,.57,stone);
  hedge(k,57*s,z+8,57,8,1.12);
  k.block(s*32,z+19,.01,2.9,21,.87,relief);
  k.block(s*7.05,z+2,2.63,1.04,1.05,.59,white);
  for(let i=0;i<4;i++)k.block(s*(4.8+.36*i),z+.29,.52,.47,1.35,3.71-.18*i,relief);
 }
 for(let i=0;i<4;i++)k.block(0,z+6-i,0,19,11-i,.142*(i+1),relief);
 k.wall(0,z+.96,.56,9.58,3.58,undefined,0,0x574234);
 for(const s of [-1,1]){
  k.wall(s*2.22,z+1.04,.59,4.24,2.61,undefined,0,0x703729);
  k.wall(s*2.22,z+1.1,2,3.9,.88,k.art.pane('door',1,3));
 }
 k.label(0,z+2.66,8.59,46,1.02,k.art.sign('V A N   N U Y S   H I G H','#d1c2aa','#5a4f46','serif'));
 flag(k,-36,z+18,10.65);
}
function birmingham(k,{w,d,h,apron}){
 const z=d/2,blue=0x1b3c73,navy=0x152c4f,brick=0xe9dfc4,gold=0xe4b94d;
 k.slab(0,z+apron/2,w+11,apron,0x8c9a59,.021);
 k.slab(0,z+apron/2,101,apron,0xc9beac,.027);
 k.slab(20,z+apron-46,w-29,15,0xbabcad,.031);
 k.block(0,-10,0,w,d-20,h,brick,null,null,0x919383);
 // Low blue fascia and sheltered galleries, with a pair of yellow locker
 // banks visible under the deep rectangular portals.
 k.wall(0,-z-.27,1,w-6,h-2,k.art.pane('office',2,10),2);
 for(const s of [-1,1]){
  k.wall(s*(w/2+.28),0,1,d-48,3.2,k.art.pane('office',1,6),s===1?1:3);
  k.block(s*81,z-5,0,121,30,4.66,brick);
  k.wall(s*81,z+10.1,1.44,114,2.6,k.art.pane('condo',1,9));
  k.block(s*81,z+10,.73,122,1,.26,blue);
  k.block(s*81,z+2,4.5,125,24,.45,blue);
  k.block(s*81,z-.08,4.05,122,22,.45,brick);
  for(let j=0;j<5;j++)k.block(s*(23+j*27),z+10,0,4.4,6,4.68,brick);
  k.trim(()=>{
   for(let j=0;j<9;j++){
    k.block(s*(3+j*1.7),z-19,.05,1.57,2,2.11,gold);
    k.wall(s*(3+j*1.7),z-17.9,1.58,1.09,.11,undefined,0,navy);
   }
  });
  shadeTree(k,s*121,z+61,11.8,3+s);
  shadeTree(k,s*62,z+26,12.8,4+s);
  hedge(k,s*89,z+34,96,6,1.22);
  for(let j=0;j<3;j++)shadeTree(k,s*(72+j*29),z+89,8.7+j,1+s,10);
 }
 k.block(0,z+.45,4.13,56,30,.86,brick);
 k.block(0,z+15,4.53,56,1.94,.46,blue);
 k.slab(0,z+14,39,68,0xa6a596,.033);
 k.shadow(0,z,56,42,true);
 // The Victory gate is set forward of the shaded hall.
 k.block(26,z+53,0,37,8,4.44,brick);
 k.block(-29,z+47,0,32,18,3.46,brick);
 k.block(-29,z+47,3.43,33,19,.23,blue);
 k.wall(-29,z+56.21,.03,21,2.69,k.art.pane('bay',1,1));
 k.block(-29,z+56,2.82,29,1.42,.39,blue);
 for(const x of [-47,6,45])k.block(x,z+54,.03,1.18,1.21,4.42,navy);
 for(const x of [-32,12,35])k.block(x,z+60,.06,12,1.57,.41,blue);
 const crest=k.art.tile('birmingham',g=>{
  g.fillStyle='#1c3555';g.fillRect(0,0,256,64);
  g.strokeStyle='#f4c158';g.lineWidth=3;g.beginPath();g.arc(35,32,23,0,Math.PI*2);g.stroke();
  g.fillStyle='#ffe09b';g.textAlign='center';g.font='bold 34px Georgia';g.fillText('B',35,44);
  g.fillStyle='#fff9ec';g.font='bold 24px Georgia';g.fillText('BIRMINGHAM',155,32,168);
  g.fillStyle='#ffdb80';g.font='bold 15px Arial';g.fillText('H I G H   S C H O O L',155,50,157);
 });
 k.label(26,z+57.18,2.27,28.6,1.94,crest);
 k.label(-29,z+56.84,2.83,21,.34,k.art.sign('WELCOME','#213453','#f4d263'));

 // A second, low marker faces Victory at the Balboa end of the lawn.
 const gate=z+apron-5;
 k.block(104,gate,.04,32,3.82,2.84,brick);
 k.block(104,gate,2.85,33,4,.15,gold);
 k.block(104,gate,.16,32.5,4,.45,blue);
 k.label(104,gate+2,.78,30,1.99,crest);
 flag(k,-52,z+47,12.36);
}


export function buildCivic(k,o){
 const {kind,w,d,h,apron,name}=o,z=d/2;
 if(kind==='hall'){cityHall(k);return}
 if(kind==='round'){hospital(k,o);return}
 if(kind==='school')return o.id==='van-nuys-high'?vanNuysHigh(k,o):birmingham(k,o);
 const bank=kind==='bank',clinic=kind==='hospital',tower=kind==='highrise',court=kind==='court';
 const color=bank?white:cream;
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
  // The name belongs to the outside of the canopy, clear of the colonnade.
  k.block(0,z+5,h-.24,w+3,25,.48,white);
  k.block(0,z+16.85,h-2.38,w+3,1.35,2.46,white);
  k.period('early',()=>{
   const ba=print(k,'ba-monogram',64,g=>{g.scale(248/66,1);trace(g,bankMonogram,0,0,66,56)});
   const name=print(k,'ba-name',252,g=>{g.scale(1,56/24);trace(g,bankName,0,0,248,24)},true);
   k.label(-36,z+17.78,h-2.27,8.04,2.14,ba);
   k.label(4.5,z+17.78,h-2.2,68.63,2.02,name);
  });
  k.period('modern',()=>{
   const wordmark=print(k,'ba-flag',256,g=>{g.scale(1,56/32);trace(g,bankModern,0,0,248,32)});
   k.label(0,z+17.78,h-2.31,56.5,2.26,wordmark);
  });
  for(let i=-3;i<=3;i++)k.block(i*17.7,z+14,0,2.7,3.2,h,white);
 }else if(kind==='church'){
  k.hip(0,0,h-.2,w+3,d+3,3.52,0x875739,.86);
  k.block(0,z+1,0,47,9,h-.1,0xaf8057);
  k.block(0,z+6,h*.55,1.09,1,4.1,white);k.block(0,z+6,h*.81,10,1,.31,white);
 }else if(kind==='post'||kind==='masonic'){
  for(let i=-3;i<=3;i++)k.block(w*.142*i,z+1,0,3,5,h,cream);
  k.block(0,z+3,h-.82,w,7,.79,white);
  if(kind==='post')flag(k,-w*.34,z+15,10.8);
 }
 const ext=kind==='church'?5.5:bank?1.6:4;
 k.block(0,z+ext/2,0,14,ext,3.32,color);
 k.block(0,z+ext,3.27,Math.min(72,w*.6),9,.49,clinic?0xab4033:chrome);
 door(k,0,z+ext,12,2.85);
 const text=clinic?'SHERMAN OAKS HOSPITAL':name.toUpperCase();
 if(!bank)k.label(0,z+ext+4.65,3.18,Math.min(65,w*.58),1.31,k.art.sign(text,clinic?'#9b362e':'#244250','#fff4d8'));
 if(clinic){
  k.label(0,z+3.7,h-2.42,76,2.28,k.art.sign('SHERMAN OAKS HOSPITAL','#f2eade','#214d69'));
  k.block(-w*.39,z+2,h-3.7,3.4,1.5,3,0xb72424);k.block(-w*.39,z+2.2,h-2.73,9.7,1,1.14,0xb72424);
 }
 for(const i of [-1,1]){
  const x=w*.39*i;
  if(apron>50)parking(k,x*.74,z+17,w*.38,i+5);
  palm(k,x,z+apron-6,bank?13:10+i*2,x);
  hedge(k,x,z+apron-6,w*.18,6);
 }
}
