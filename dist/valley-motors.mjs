import {washBay} from './valley-places-plan.mjs';
import {cream,white,asphalt,steel,chrome,glass,ink,rust,palm,shadeTree,hedge,door,lamp,poleSign,parking,parkedCar,wheel} from './valley-fixtures.mjs';

function showroom(k,o){
 const {w,d,h,apron,id,kind}=o,chevy=kind==='chevy',imports=id==='van-nuys-imports',a=w/2,z=d/2;
 const alt=imports?0xb33929:chevy?0x135e99:0x2f5149;
 const bg=imports?'#941e1d':chevy?'#104891':'#1a453f';
 const brand=chevy?'CHEVROLET':imports?'VAN NUYS IMPORTS':'VAN NUYS MOTORS';
 const text=chevy?'POLLARD RAVENSCROFT':imports?'PRE-OWNED  •  SERVICE':'SALES   •   LEASING';
 k.block(0,0,0,w,d,h-.66,cream,null,null,0x918a7d);
 k.wall(0,z+.21,.15,w-.95,h-1.26,k.art.pane('office',1,10));
 k.block(0,0,h-1.25,w+5,d+17,1.24,alt,null,null,0x918a7d);
 k.block(0,0,h-.07,w+6,d+18,.19,white);
 for(const i of [-1,1])k.wall(i*(a+.17),0,.2,d*.93,h-1.56,k.art.pane('store'),i<0?3:1);
 const fins=chevy?16:8;
 for(let i=0;i<=fins;i++){
  const x=w*(i/fins-.5);
  k.block(x,z+3.1,.1,1.25,6.1,h-.39,white);
  k.bar([x,.12,z+6],[x,h-.08,z+10],.14,chrome);
 }
 k.label(0,z+8.74,h-1.22,w*.56,1.09,k.art.sign(text,bg,'#fffbe5'));
 k.label(0,z+5.23,h+.15,59,1.96,k.art.sign(brand,bg,'#fff9d4','shadow'));
 for(const i of [-1,1])k.bar([i*27,h,z+4],[i*27,h+2.08,z+4],.085,chrome);
 door(k,0,z+.56,8.1,3.03);
 const style=chevy?2:imports?6:1;
 for(const j of [-1,1])for(const m of [0,1]){
  const n=Math.floor((a-16)/11);
  for(let i=0;i<n;i++){
   const x=j*(17+11*i),v=z+21+44*m;
   k.slab(x,v,9.88,19.7,m?0x979689:0x928e7d,.025);
   parkedCar(k,x,v,(i*7+m*3+j+style)%9);
  }
 }
 for(const i of [-1,1]){
  const x=i*(a-3),v=z+apron-9;
  k.block(x,v-30,0,.72,.72,8.61,steel);
  for(const j of [-1,1]){
   k.bar([x,8,v-30],[x+j*3,8.44,v-30],.091,steel);
   k.block(x+j*3,v-30,8.2,3.14,1.53,.67,ink);
   k.wall(x+j*3,v-29.11,8.27,2.95,.46,undefined,0,0xfff5cd);
  }
  palm(k,x-i*6,v,13+i,x);
  k.slab(x-i*6,v,13,9,0x988e62,.032);
 }
 poleSign(k,-a*.51,z+apron-7,32,2.15,6.45,k.art.sign(brand,bg,'#fff7c6'),chrome,1);
 const colors=[0xd64726,0xffe489,0x5382aa,white];
 for(let j=-22;j<=22;j++){
  const x=j*a/22,y=5.89+.96*(j/22)**2,v=z+apron*.53;
  k.quad([x,y,v],[x+1.44,y,v],[x+.63,y-.59,v+.8],null,colors[(j+24)%4]);
  if(j<22)k.bar([x,y,v],[x+a/22,5.89+.96*((j+1)/22)**2,v],.028,ink);
 }
 for(const i of [-1,1])k.bar([i*a,0,z+apron*.53],[i*a,7.24,z+apron*.53],.11,steel);
}
function wash(k,o){
 const blue=0x2678ba;
 k.block(-31,0,0,62,o.d,o.h,cream,null,null,0xb3b2a2);
 k.wall(-31,51.75,.54,55,3.46,k.art.pane('store'));door(k,-30,51.81);
 k.block(58,0,0,8,o.d,4.5,0xc5c8bc);
 k.slab(28,0,53,144,0x61747c,.023);
 for(const i of [4,41,50])k.slab(i,1,.52,122,white,.036);
 const {u,v,bottom,width,depth,top}=washBay;
 k.block(u,v,bottom,width,depth,top-bottom,chrome);
 for(let j=0;j<7;j++){
  const v=-44+j*17.83;
  // Slanted, parallel blue steel bents. The middle lane is fully driveable.
  k.bar([1,0,v],[1,6.47,v-11],.54,blue);
  k.bar([59,0,v],[59,6.47,v-11],.54,blue);
  k.bar([1,6.47,v-11],[59,6.47,v-11],.54,blue);
  k.bar([8,4.49,v-6],[8,6.47,v-11],.25,blue);

 }
 k.label(3,52.1,5.44,57,1.44,k.art.sign('CAR  WASH','#146196','#f9f7d9','shadow'));
 k.label(-28,52.1,4.19,54,.84,k.art.sign('VAN NUYS    •    HAND FINISH','#eae5d3','#2c5362'));
 for(let i=-2;i<=2;i++){
  const y=1.19+i*20;
  k.block(5,y,1.22,3,4,2.21,0x3e8596);
  k.block(50,y,1.22,3,4,2.21,0x3e8596);
 }
 for(let i=0;i<3;i++)parkedCar(k,-52+i*13,78,i);
 poleSign(k,-46,92,25,2.6,5.63,k.art.sign('CAR WASH|WAX  •  DETAIL','#1772a6','#f7f4d5'),blue,1);
 palm(k,-59,43,12,6);palm(k,56,-51,15,1);
}
function service(k,o){
 const {w,d,h,apron,kind}=o,z=d/2;
 const fire=kind==='fire',tires=kind==='tires',muffler=kind==='muffler',fuel=kind==='service';
 const color=fire?0xa7664e:muffler?0xd4cdbd:white;
 const bg=tires||fire?'#a52e23':fuel?'#11645e':'#f2d557';
 const sign=fire?'LOS ANGELES   •   FIRE DEPT.':tires?'Firestone':muffler?'MUFFLERS   •   BODY & PAINT':'BALBOA   SERVICE';
 k.block(0,0,0,w,d,h,color,null,null,0xafaa97);
 k.block(0,0,h-.41,w+4,d+5,.48,cream);
 const count=fire||fuel?2:tires?6:4;
 const n=w*.69/count;
 for(let i=0;i<count;i++){
  const x=w*.14+(i-(count-1)*.5)*n;
  k.wall(x,z+.12,.03,n-.4,h-1.22,k.art.pane('bay',1,1));
  k.block(x-n/2,z,.04,1.96,2.26,h-.84,cream);
  if(fire){
   k.block(x,z+1,.08,n-1.9,1.58,4.2,cream,k.art.pane('bay',1,2));
   k.label(x,z+1.91,3.46,7,.74,k.art.sign('83','#efebdc','#ae321f'));
   k.slab(x,z+apron/2,n-.51,apron,0xc6bfb2,.036);
  }
 }
 k.wall(-w*.357,z+.15,.67,w*.23,2.88,k.art.pane('office',1,3));
 door(k,-w*.354,z+.26,5.74);
 k.block(-w*.36,z+2,3.35,w*.31,6,.35,white);
 if(muffler){
  // The signage hangs just below the pleated sheet-metal parapet.
  k.block(0,z,h-.25,w,2.16,1.08,0xdfdace);
  k.trim(()=>{for(let i=-44;i<=44;i++)k.block(i*1.84,z+1.04,h-.28,.33,.32,1.1,0xbfb9a9)});
  k.block(-8,z+1.7,h-1.37,86,1.82,1.7,0x746042);
  k.label(-8,z+2.64,h-1.32,85,1.58,k.art.sign(sign,bg,'#801d14'));
  k.label(48,z+1.69,h-1.28,24,1.52,k.art.sign('AUTO|REPAIR',bg,'#44361b'));
 }else k.label(0,z+1.24,h-1.28,w*.63,.84,k.art.sign(sign,bg,'#fff7d6',tires?'script':'bold'));
 if(fire){
  k.block(-w*.344,z-.28,0,6,6,6.6,0x92533e);
  k.label(-w*.34,z+3,4.13,6,1.36,k.art.sign('83','#975135','#f1d4a2','letter'));
  k.bar([-43,0,z+16],[-43,9.55,z+16],.098,chrome);
  k.wall(-38,z+16,7.9,10,1.59,k.art.sign('★  ★  ★','#d7d3bc','#8a2521'));
  k.slab(-35,z+19,29,34,0xa9ab68,.025);
  hedge(k,-45,z+21,6,20);
  shadeTree(k,-w*.54,-d*.24,9,2);
 }else if(fuel){
  k.block(0,z+21,3.98,78,23,.42,0x226057);
  for(const i of [-1,1]){
   k.block(i*25,z+21,0,.86,1.55,4,white);k.block(i*21,z+21,0,4,3,1.54,0xb43623);
   k.block(i*21,z+21,1.54,4,3,.85,cream);
  }
  k.drum(-w*.45,z+2,0,6,6,5.47,cream,14);
 }else{
  for(let i=-2;i<=2;i++)parkedCar(k,i*21,z+16,i+6);
  if(tires){
   const art=k.art.sign('Firestone',bg,'#fff4e2','script');
   poleSign(k,-w*.32,z+apron-4,43,2.9,6.76,art,chrome,1);
   k.label(-w*.32,z+apron-3,6.76,42,2.9,art);
   palm(k,w*.42,z+apron-8,14,4);
  }else{
   // Sherman Way. Oversize boots, cuffs and a white tee on a steel
   // pedestal. The pale blue work trousers are deliberately sun-faded.
   const x=67,v=z+13,skin=0xc6a17e,hair=0x4e4339,denim=0x83a0b1,boot=0x403e3a;
   k.drum(x,v,0,1.18,1.18,3.67,0x68747a,8);
   k.block(x,v,3.58,14.3,7,.26,chrome);
   k.bar([x-6,3.63,v],[x,2.82,v],.17,chrome);
   k.bar([x+6,3.63,v],[x,2.82,v],.17,chrome);
   for(const i of [-1,1]){
    const shoe=x+i*3.08;
    k.block(shoe,v+.93,3.82,3.42,6.82,.42,boot);
    k.drum(shoe,v,4.2,1.62,1.7,.41,boot,7);
    k.bar([shoe,4.55,v],[x+i*1.8,6.48,v],.92,denim);
    k.drum(shoe,v,4.48,1.84,1.91,.28,0xa2b8c5,8);
    const shoulder=[x+i*3.34,8.18,v],elbow=[x+i*4.86,6.98,v+1.06],hand=[x+i*4.33,7.17-i*.26,v+5.13];
    k.bar(shoulder,elbow,.59,0xdfdcd0);
    k.bar(elbow,hand,.48,skin);
    k.drum(hand[0],hand[2],hand[1]-.25,1.02,1.28,.49,skin,7);
   }
   k.drum(x,v,6.05,3.76,2.36,.57,denim,10);
   k.drum(x,v,6.63,3.7,2.26,1.68,white,10,1.29);
   k.drum(x,v,8.31,4.79,2.92,.26,white,10,.46);
   k.drum(x,v,8.42,1.33,1.78,.54,skin,8);
   k.drum(x,v,8.69,1.74,1.85,1.06,skin,10,1.22);
   k.drum(x,v-.5,9.49,2.25,2.29,.51,hair,10,.72);
   k.drum(x,v-.5,9.98,1.62,1.68,.15,hair,10,.56);
   k.bar([x-8,7.65,v+5],[x+8,6.69,v+5],.36,chrome);
   k.bar([x-1,7.23,v+5],[x+3.2,6.98,v+5],.71,steel);
   k.trim(()=>{
    k.block(x,v+1.95,9.03,.55,.81,.37,skin);
    for(const i of [-1,1]){
     k.block(x+i*.88,v+1.86,9.31,.91,.59,.135,hair);
     k.bar([x,9,v+2.2],[x+i*1.4,8.85,v+1.61],.14,hair);
     k.block(x+i*1.93,v+.16,9.12,.48,1.61,.61,hair);
     k.bar([x+i*1.65,8.42,v+1.48],[x,8.04,v+2.76],.115,0xbab7af);
    }
   });
  }
 }
}
function flyaway(k,o){
 const z=o.d/2,blue=0x166695;
 k.slab(0,z+56,152,108,0x777c7d,.027);
 k.block(0,0,0,o.w,o.d,o.h,cream,k.art.pane('office',2,10));
 k.period('early',()=>{
  k.block(0,z,3.55,150,28,.29,white);
  for(let i=-3;i<=3;i++)k.block(i*21,z+11,.03,1.34,1.22,3.53,white);
  k.label(0,z+.51,3.98,66,1.38,k.art.sign('LAX   •   FLYAWAY','#176590','#fef4ce'));
 });
 k.period('modern',()=>{
  k.block(0,0,0,146,88,8,chrome,k.art.pane('office',2,10));
  k.block(0,6,7.81,159,132,.34,0xbfc1bb);
  for(let i=-3;i<=3;i++)k.bar([i*21,.1,z+13],[i*21,8,z+23],.46,chrome);
  k.label(0,z+1.34,5.16,67,2.27,k.art.sign('FlyAway   •   LAX','#1478ad','#fffeeb','script'));
 });
 // One parked airport coach faces the Woodley exit.
 k.block(22,z+43,.3,44,8,2.94,white);
 k.block(22,z+43,1.61,44.33,8.28,1.33,ink,k.art.pane('office',1,9),k.art.pane('office',1,2));
 k.block(22,z+43,.94,44.39,8.46,.59,blue);
 for(const x of [7,36])for(const side of [-1,1]){
  wheel(k,x,z+43+side*4.36,.51,side,false);
 }
 k.shadow(22,z+43,51,15,true,.062);
 for(const s of [-1,1]){
  const u=s===1?44.29:-.29;
  k.wall(u,z+43,1.37,7.23,1.68,undefined,s===1?1:3,ink);
  k.wall(u+.13*s,z+43,.98,8.11,.28,undefined,s===1?1:3,blue);
  k.wall(u+.16*s,z+43,.31,8.17,.22,undefined,s===1?1:3,chrome);
  for(const v of [-3,3])k.wall(u+.15*s,z+43+v,.72,.96,.2,undefined,s===1?1:3,s===1?0xfff2cb:0xbc3524);
 }
 k.block(18,z+43,3.24,13.23,6.36,.23,chrome);
 k.wall(38.7,z+47.4,.38,6.38,2.54,k.art.pane('door',1,2));
 for(let j=0;j<10;j++)k.slab(-37.22+j*2.61,z+61,1.13,51,0xe5e2d1,.044);
 for(let j=-3;j<=3;j++)k.slab(j*21,z+76,11,.44,0xeae7d5,.044);
 k.slab(4,z+16,139,1.21,0xab3428,.042);
 k.label(22,z+47.4,1.01,17,.52,k.art.sign('LAX   FLYAWAY','#175c81','#fffbd9'));
 for(const x of [-67,67]){
  palm(k,x,z+73,12,x);lamp(k,x,z+19);
 }
 poleSign(k,-58,z+102,39,2.48,5.73,k.art.sign('FlyAway   •   LAX','#116391','#fff8e2','script'),blue,1);
}
export function buildMotors(k,o){
 const {w,d,kind,h}=o,z=d/2;
 if(kind==='chevy'||kind==='dealer')return showroom(k,o);
 if(kind==='wash')return wash(k,o);
 if(kind==='bus')return flyaway(k,o);
 if(kind==='ice'){
  k.block(0,0,0,w,d,h,0x6798aa,null,null,0xb7b9b7);
  k.block(0,z,0,75,8,5,white,k.art.pane('office',2,8));
  k.block(0,0,h-.42,w+1,d+2,.46,white);
  k.label(0,z+4.3,3.17,57,1.4,k.art.sign('ICE SKATING','#265583','#feffff'));
  door(k,0,z+4.4,14);
  poleSign(k,-72,z+67,32,2.43,5.43,k.art.sign('ICELAND','#e5f9fd','#225b85','shadow'),chrome);
  for(const i of [-1,1]){parking(k,i*53,z+23,73,6+i);palm(k,i*85,z+53,15+i,i)}
  return;
 }
 if(kind==='utility'){
  k.block(0,0,0,w,d,h,0xc2a785);
  for(let j=0;j<4;j++)k.block(0,z+.52+j,.04,19-3*j,1.12,h-1-j*.32,j%2?cream:0xa48b66);
  k.wall(0,z+4.18,.05,7,3.4,undefined,0,0x455656);
  k.label(0,z+4.18,3.55,11,.66,k.art.sign('DWP  •  130','#c1b098','#342f22'));
  for(let i of [-1,1]){shadeTree(k,i*26,z+11,5.64,1);hedge(k,i*24,z+6,17,7,1.47)}
  return;
 }
 service(k,o);
}
