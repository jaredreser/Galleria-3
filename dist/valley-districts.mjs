// Photo studies outside the main shopping strip. Height is in metres,
// the local +v axis points toward the curb. See tools/reference/valley.
import {white,cream,ink,chrome,glass,asphalt,steel,rust,door,shadeTree,palm,hedge,parking} from './valley-fixtures.mjs';

const gold=0xe2ad41,plaster=0xeee8d9,dark=0x312e30;
const pi=Math.PI;
function arch(k,x,z,bottom,r,h,t,c){
 // r and t in plan units, h in metres. The bottom of the semicircle
 // is the spring line, above two straight jambs.
 for(const side of [-1,1])k.wall(x+(r+t/2)*side,z,bottom,t,h,undefined,0,c);
 for(let i=0;i<16;i++){
  const p=(a,s)=>[x+s*Math.cos(a*pi/16),bottom+h+s*.31*Math.sin(a*pi/16),z];
  k.quad(p(i,r),p(i,r+t),p(i+1,r+t),p(i+1,r),c);
 }
}
function roundTop(k,x,z,lo,r,h,c){
 k.wall(x,z,lo,r*2,h,undefined,0,c);
 const p=i=>[x+r*Math.cos(i*pi/16),lo+h+.31*r*Math.sin(i*pi/16),z];
 for(let i=1;i<16;i++)k.quad(p(0),p(i),p(i+1),null,c);
}
function cross(k,x,z,y,s){
 const p=(a,b)=>[x+a*s,y+b*s,z];
 k.bar(p(0,0),p(0,2),.075*s,gold);
 for(const [v,w] of [[1.25,1.94],[1.66,1.04]])k.bar(p(-w,v),p(w,v),.085*s,gold);
 k.bar(p(-1,.81),p(1,.56),.075*s,gold);
}
function dome(k,x,z,y){
 // The drum rises a little above each pierced blue bell tower. Each
 // onion curves back into the narrow finial, instead of a plain cone.
 k.drum(x,z,y,5.15,5.15,.57,0xbb8632,16);
 const profile=[[0,5.02],[.46,6.27],[1.1,6.55],[1.69,5.98],[2.34,4.23],[2.98,1.59],[3.65,.39]];
 for(let j=1;j<profile.length;j++){
  const point=(i,b)=>{
   const [v,r]=profile[b];
   return [x+r*Math.sin(pi*i/9),y+.43+v,z+r*Math.cos(pi*i/9)];
  };
  for(let i=0;i<18;i++)
   k.quad(point(i,j-1),point(i+1,j-1),point(i+1,j),point(i,j),[0xf4ca68,0xdfaa3e,0xe6b247][i%3]);
 }
 cross(k,x,z,y+4,.96);
}
function cathedral(k,{w,d,h}){
 const a=w/2,v=d/2,blue=0x536f93;
 k.block(0,-4,0,w-6,d-8,8.54,plaster);
 k.block(0,v-5,.04,w-5,9,h-.31,white);
 // Shallow central gable, stepped fascia and arched decoration.
 k.quad([-a+4,9.23,v],[a-4,9.23,v],[0,11.27,v],null,white);
 for(const s of [-1,1]){
  const x=s*(a-7.8);
  k.quad([0,11.18,v],[x,9.22,v],[x,8.55,-v],[0,10.55,-v],0xb26c4a,undefined,true);
  k.bar([0,11.34,v],[x,9.38,v],.23,plaster);
  k.block(x,v-4,0,14,16,10.16,plaster);
  k.block(x,v-4,10.04,15.1,17.1,.22,white);
  k.block(x,v-4,10.24,11.4,12.7,3.43,blue);
  roundTop(k,x,v+2.49,10.24,4.27,2.08,0x253545);
  arch(k,x,v+2.57,10.24,4.26,2.08,.95,0x8298ae);
  k.drum(x,v+2.93,11.18,1.39,1.35,.89,0x98794a,8,.48);
  k.bar([x,11.85,v+2.75],[x,13.14,v+2.75],.066,0x8f7653);
  dome(k,x,v-4,13.55);
  roundTop(k,22*s,v-.27,2.65,1.95,1.78,glass);
  arch(k,22*s,v-.09,2.57,2.11,1.85,.97,0xc8bb99);
  k.block(22*s,v+.04,2.48,6.3,.98,.16,0xccbd9d);
  for(const z of [-42,-25,-8,9,26,43])k.wall(s*(a-2.89),z,3.17,4,3.5,k.art.pane('door',1,2),s>0?1:3);
  for(let i=0;i<10;i++){
   const u=(i+.5)*3.33;
   arch(k,s*u,v+.14,10.54-.054*u,1.5,.1,.42,0xc6beb1);
  }
 }
 cross(k,0,v,11.29,1.23);
 for(let i=0;i<8;i++){
  const a=i*pi/4;
  roundTop(k,Math.sin(a)*1.93,v+.15,8.57+Math.cos(a)*.62,1.38,.23,0x535752);
 }
 roundTop(k,0,v+.26,8.39,1.94,.45,0x394556);
 // Terracotta steps and concentric recessed archivolts.
 for(let i=0;i<4;i++)k.block(0,v+10.1-i,0,37-i*1.5,22-2*i,.095*(i+1),i%2?0xa46246:0xb6724e);
 roundTop(k,0,v+.28,.37,10.55,3.68,0x886d46);
 for(let i=0;i<4;i++)arch(k,0,v+.67+.45*i,.37,8.16+i*1.83,3.46,1.92,[0xc4b49a,0xd6cbb7,0xded5c3,0xe5dfd1][i]);
 k.wall(0,v+.94,.38,16.3,3.61,k.art.pane('door',1,2));
 const mosaic=k.art.tile('byzantine',g=>{
  g.fillStyle='#c89939';g.fillRect(0,0,256,64);
  for(let i=0;i<210;i++){
   g.fillStyle=i%2?'#f1c767':'#9c7731';g.fillRect(i*47%254,i*31%64,3,1.5);
  }
  g.fillStyle='#315c8b';g.beginPath();g.ellipse(128,70,95,33,0,0,7);g.fill();
  g.fillStyle='#ae3b29';g.beginPath();g.ellipse(128,39,43,23,0,0,7);g.fill();
  g.fillStyle='#e5c8a9';g.beginPath();g.ellipse(128,31,23,12,0,0,7);g.fill();
  g.strokeStyle='#fff1c3';g.lineWidth=2;g.beginPath();g.ellipse(128,30,39,18,0,0,7);g.stroke();
 },100);
 k.wall(0,v+.59,4.05,13.4,1.51,mosaic);
 k.slab(0,v+30,86,51,0x94a361,.024);
 k.slab(0,v+37,33,38,0xd2be9f,.029);
 for(const s of [-1,1]){
  hedge(k,30*s,v+7,20,6,.5);palm(k,34*s,v+10,5.18,s);
  shadeTree(k,s*37,v+40,6.66,s+2,7.1);
 }
 k.block(-30,v+49,.07,22,1.9,1.37,stone);
 k.wall(-30,v+50.03,.21,21.35,1.13,k.art.sign('ST. MARY|BYZANTINE CATHOLIC','#35475f','#f6dc9e','serif'));
}
const stone=0xc8b594;
function temple(k,{w,d,h}){
 const v=d/2,a=w/2,tile=0x97513b;
 k.block(0,-7,0,w,d-14,h,tile,null,null,0x895746);
 k.block(-5,v-6,0,w-10,13,6.72,0x9d543b);
 k.block(-5,v-5.2,6.62,w-10,14.4,.23,0xbb7254);
 k.block(20,v-7,0,23,13,h+.54,glass,k.art.pane('office',1,4));
 for(const x of [8,13,18,23,28,32])k.block(x,v-1,0,1,2.7,h+.8,stone);
 k.block(20,v+1,3.23,25,8,.32,stone);door(k,20,v-.51,11,3.14);
 for(const s of [-1,1])for(let i=0;i<7;i++)k.block(s*(a+.48),-53+15*i,0,1.2,1.43,h+.26,0xa55a40);
 k.label(-10,v+.69,3.74,28,1.15,k.art.sign('VALLEY BETH SHALOM','#874835','#f6e0b9','serif'));
 for(const x of [-24,-4,7]){
  k.block(x,v+4,.02,11,5,.51,tile);hedge(k,x,v+4,10.4,4.56,.88);
 }
 shadeTree(k,-24,v+8,9.4,0,8.21);
 shadeTree(k,29,v+7,6.53,2,7.17);
}

function telco(k,{w,d,h}){
 const a=w/2,v=d/2,gray=0xc0b7a0;
 k.block(0,-3,0,w,d-6,h,0x988d7b,k.art.pane('office',2,10));
 k.block(0,v-3,h-.8,w+2,8,.87,plaster);
 k.block(0,-20,h,42,31,1.47,0x8e877d);
 for(let i=0;i<=14;i++){
  const x=-a+i*w/14;
  k.block(x,v-1.7,0,2.87,5,h-.53,gray);
  k.block(x+.71,v-.51,0,1.13,3.31,h-.92,plaster);
 }
 k.block(-5,v+1,0,19,3.64,4.6,plaster);
 k.wall(-5,v+3,.03,14,3.82,k.art.pane('door',1,2));
 k.block(-5,v+1,4.24,21,6,.28,white);
 k.wall(0,v+1.15,h-.73,63,.65,k.art.sign('P A C I F I C    T E L E P H O N E','#ece5d9','#494a42'));
 for(const x of [-31,17,32])palm(k,x,v+8,12.94+x*.047,x);
 for(const s of [-1,1])hedge(k,s*24,v+3.3,23,4,.79);
}
function pub(k,{w,d,h}){
 const v=d/2,green=0x105336;
 k.block(0,0,0,w,d,h,0xc6c1aa);
 const rocks=k.art.tile('fieldstone',g=>{
  g.fillStyle='#514841';g.fillRect(0,0,256,64);
  for(let j=0;j<7;j++){
   for(let i=0;i<21;i++){
    const x=13*i+(j%2)*6-4,y=j*10+4;
    g.fillStyle=['#96715a','#9e8d78','#ad9d87','#b9ada0','#ceb59a'][(17*i+j*7+i*j)%5];
    g.beginPath();g.ellipse(x,y,6.28,4.76,Math.sin(i*j)*.44,0,7);g.fill();
   }
  }
 });
 k.wall(-8,v+.13,.06,67,3.42,rocks);
 k.wall(3,v+.28,.91,26,1.72,k.art.pane('cafe',1,4));
 k.block(2,v+.53,.82,27,1,.14,cream);
 k.block(-25,v+.4,.02,8,1,2.7,green);
 k.wall(-25,v+1,.98,5.35,1.35,k.art.pane('door',1,2));
 for(const x of [-58,-47,48,59])k.wall(x,v+.12,.43,9.24,2.47,k.art.pane('office',1,2));
 k.block(0,v+.07,2.71,w+1.5,2.41,1.45,plaster);
 k.block(-8,v+1.26,2.72,70,.54,1.48,green);
 const sign=k.art.tile('irelands-32',g=>{
  g.fillStyle='#efe9d4';g.fillRect(0,0,256,64);g.fillStyle='#18603c';
  g.font='bold 29px Georgia,serif';g.textAlign='center';g.fillText('Ireland’s 32',128,43,129);
  g.font='bold 11px Arial,sans-serif';
  g.fillText('COCKTAILS',34,30,50);g.fillText('DANCING',34,43,47);
  g.fillText('MUSIC',218,30,45);g.fillText('NIGHTLY',218,43,48);
 });
 k.label(-8,v+1.64,2.79,69,1.34,sign);
 k.block(34,v+.18,0,15,2,h+1.29,0xb6ab99);
 k.block(34,v+.34,h+1.24,16,3,.12,cream);
 k.wall(34,v+1.34,3.36,8,1.73,undefined,0,white);
 k.block(-9,v,.09,.98,.96,8.77,green);
 k.block(-9,v,6.41,14,2.26,1.93,green);
 k.label(-9,v+1.24,6.51,13.84,1.73,k.art.sign('32','#13593c','#f8eacf','serif'));
 for(const [i,c] of [green,white,0xde7932].entries())k.wall(-6+i*4,v+1.38,5.08,4,1.15,undefined,0,c);
}
function plaza(k,{w,d,h}){
 const v=d/2;
 k.block(0,-2,0,w-7,d-6,4.18,0x533d33,k.art.pane('door',1,16),k.art.pane('office',1,11));
 const panel=k.art.tile('starkman',g=>{
  g.fillStyle='#ccc6b8';g.fillRect(0,0,256,64);
  for(let i=0;i<33;i++){
   const x=4+i*248/33;
   g.fillStyle=['#27343f','#48535e','#343d41','#937f65'][i%9===3?3:i%3];
   g.fillRect(x,18,6.13,36);g.fillStyle='#4e4d49';g.fillRect(x,16,6.17,4);
   g.fillStyle='#eee5ce';g.fillRect(x+6.18,17,.89,37);
  }
  g.fillStyle='#98917e';g.fillRect(0,56,256,4);
 });
 const step=(h-4.18)/6;
 for(let i=0;i<6;i++){
  k.block(0,0,4.18+i*step,w,d,step,cream,panel,panel);
  k.block(0,0,4.11+i*step,w+1.23,d+1.23,.16,0x989384);
 }
 k.block(0,0,h-.09,w+.42,d+.42,.36,0xc4b8a3);k.block(12,-11,h,66,28,1.53,0x998f7b);
 for(let x=-60;x<61;x+=20)k.block(x,v-1,0,1.48,1.48,4.12,plaster);
 k.block(8,v+4,.07,42,2,1.33,0x7c533a);
 k.wall(8,v+5.13,.34,40,.77,k.art.sign('SHERMAN OAKS PLAZA','#674737','#f7ecd3'));
 for(const x of [-57,-35,45]){
  hedge(k,x,v+8,19,6,.82);palm(k,x,v+8,11.8+x*.037,2);
 }
}

function reseda(k,{w,d,h}){
 const v=d/2,a=w/2,blue=0x367294;
 k.block(0,-4,0,w,d-8,h,0xbcb2a0);
 k.block(15,v-1,3.45,89,15,h-2.78,white);
 k.block(15,v-.42,0,73,4,3.56,0x354351,k.art.pane('door',1,7));
 for(const [x,width] of [[-52,46],[64,22]]){
  k.block(x,v-.87,0,width,14,5.14,0xe3cca4);
  k.wall(x,v+6.3,.51,width-6,2.67,k.art.pane('store',1,4));
 }
 k.block(14,v+.94,.02,10,8,3.5,0x397496);
 k.wall(14,v+5.1,1.01,9,1.77,k.art.pane('door',1,2));
 // The ridges and swept ends of S. Charles Lee's marquee remain after
 // the theater closes. Only the early-era board advertises a double bill.
 for(let j=0;j<8;j++){
  const x=-22+10.55*j;
  k.block(x,v+6.46,5.25,2.3,.84,5.31,0xd3cfc5);
  k.block(x,v+6.9,5.25,1.4,.47,5.31,plaster);
 }
 for(let j=0;j<2;j++){
  const u=2.89+j*2.16;
  k.block(14,v+9,u,89,16,.28,blue);
  for(const s of [-1,1])k.drum(14+s*44,v+9,u,8,8,.28,blue,14);
 }
 k.block(14,v+9,3.15,88,14.8,1.96,cream);
 for(const s of [-1,1])k.drum(14+s*44,v+9,3.14,7.49,7.49,1.97,white,14);
 k.period('brick',()=>k.label(14,v+16.51,3.23,84,1.75,k.art.sign('RESEDA   •   DOUBLE FEATURE|MATINEES SAT & SUN','#fff5d7','#324765','cinema')));
 k.period('late',()=>k.wall(14,v+16.51,3.23,84,1.75,k.art.sign('R E S E D A','#eff2dc','#326687','cinema')));
 // Open steel sign frame on the roof.
 for(let x=-29;x<=61;x+=18){
  k.bar([x,9.45,v-4],[x,15.67,v-4],.137,ink);
  k.bar([x,9.45,v-17],[x,15.32,v-4],.135,steel);
 }
 for(const y of [11.73,15.25])k.block(16,v-4,y,94,.6,.12,dark);
 k.block(16,v-4,11.82,93,.8,3.41,ink);
 k.label(16,v-3.45,11.89,91,3.25,k.art.sign('R E S E D A','#263644','#f07849','shadow'));
 palm(k,-a+3,v+12,13.2,1);shadeTree(k,-51,v+8,8.3,3,8);
}
function tudor(k,{w,d,h}){
 const v=d/2,timber=0x4e372c,tile=0x7c5240;
 k.block(0,0,0,w,d,h,plaster);
 k.block(0,v,.01,w,1,.55,0x97684f);
 for(let i=0;i<5;i++){
  const x=(i-2)*26;
  k.wall(x,v+.55,.53,22,2.33,k.art.pane('store',1,4));
  k.wall(x,v+.28,4.59,11,1.8,k.art.pane('office',1,2));
  k.block(x+12,v+.5,0,.83,.91,h,timber);
  k.block(x,v+.6,4.48,13,1.32,.14,timber);
  if(i===2||i===0)door(k,x-6,v+.67,6,2.62);
 }
 k.block(0,v+.54,3.6,w+1,1.31,.27,timber);
 k.hip(0,0,h,w+3,d+4,1.49,tile,.95);
 for(const x of [-52,0,52]){
  k.quad([x-13,6.91,v+1],[x+13,6.91,v+1],[x,10.1,v+1],null,white);
  k.bar([x,7,v+1.3],[x,10,v+1.3],.16,timber);
  for(const s of [-1,1]){
   k.quad([x+14*s,6.92,v+1.5],[x,10.34,v+1.5],[x,10.34,0],[x+14*s,6.92,0],tile);
   k.bar([x+14*s,6.91,v+1.72],[x,10.34,v+1.72],.25,timber);
   k.bar([x+s*8,7,v+1.3],[x+s*3,8.73,v+1.3],.16,timber);
   k.bar([x+s*12,4.03,v+1.3],[x+s*7,6.8,v+1.3],.15,timber);
  }
 }
 for(const x of [-26,26]){
  k.quad([x-12,2.67,v+3.3],[x+12,2.67,v+3.3],[x+12,3.62,v],[x-12,3.62,v],0x245846);
  k.block(x,v+3.2,2.29,24,.45,.42,0x1f4f41);
 }
 k.wall(0,v+1.3,2.96,24,.59,k.art.sign('17001 VENTURA','#543b2b','#ffe7a2','serif'));
}
function savings(k,{w,d,h}){
 const v=d/2,a=w/2;
 k.block(0,-4,0,w-8,d-8,h,0xc0ab8a,k.art.pane('office',1,16),k.art.pane('office',1,11));
 k.block(0,0,h-1.17,w+3,d+1,1.18,plaster);
 k.block(0,0,h-.13,w+5,d+3,.26,0xb9af98);
 // Farm panorama in small colored tesserae, under a carved screen.
 const mural=k.art.tile('farm',g=>{
  g.fillStyle='#719295';g.fillRect(0,0,256,64);
  for(let i=0;i<80;i++)for(let j=0;j<24;j++){
   const x=3.26*i,y=2.8*j;
   const sun=Math.hypot((x-61)*.58,y-19)<13;
   const c=y<26+9*Math.sin(i*.15)?sun?'#efba40':'#779899':y<37+Math.sin(i*.12)*7?'#58644d':
    i%14<2?'#5e6d43':y>52?'#aa6029':'#cc9949';
   g.fillStyle=c;g.fillRect(x,y,3.07,2.61);
  }
  for(let i=0;i<7;i++){
   g.fillStyle='#5b4230';g.fillRect(90+i*19,32,2,17);
   g.fillStyle=i%2?'#405a40':'#556737';g.beginPath();g.ellipse(91+i*19,31,11,6,-.2,0,7);g.fill();
  }
 });
 k.block(15,v-4,0,62,8,h-.84,cream);
 k.wall(15,v+.19,.71,59,3.57,mural);
 for(const x of [-a+11,a-10]){
  k.block(x,v-5,0,16,9,h-.69,stone);
  for(let i=0;i<4;i++){
   const u=x-6+4*i;
   k.block(u,v,.05,1,1.1,4.78,plaster);
   for(let j=0;j<5;j++)k.wall(u+1.77,v+.21,.43+j*.83,2,.49,undefined,0,0x978773);
  }
 }
 for(const x of [-49,-19,49])k.block(x,v-4,0,1.53,6,h,cream);
 door(k,-33,v-7.81,18,3.15);
 k.block(-32,v+1.22,h-1.21,43,1.69,1.11,plaster);
 k.label(-32,v+2.17,h-1.19,41,1.06,k.art.sign('HOME SAVINGS','#f6f0da','#493129','serif'));
 k.slab(-33,v+17,33,49,0xc8c1b0,.033);
 // Link the bank courtyard to Ventura, just west of the Encino Oak.
 k.slab(-29,v+87.5,9,93,0xc8c1b0,.033);
 for(const x of [-63,56]){
  k.block(x,v+5,0,21,8,.57,stone);hedge(k,x,v+5,20,7,1.05);
  shadeTree(k,x,v+7,7.9,2,7.66);
 }
}
function recreation(k,{w,d,h}){
 const v=d/2;
 k.block(0,0,0,w,d,h,0xb67750);
 k.block(0,0,h-.42,w+3,d+4,.5,cream);
 k.block(-22,v+3.1,.03,w*.56,7,3.24,0xd0bd98,k.art.pane('door',1,6));
 k.block(-22,v+5.4,3.22,w*.59,14,.36,0x457669);
 for(let x=-40;x<=45;x+=10){
  k.block(x,v,.03,1.75,1.6,h-.4,cream);
  k.wall(x+4.57,v+.09,h-2.21,7.12,1.36,k.art.pane('office',1,2));
 }
 k.label(-21,v+1.5,3.83,55,.93,k.art.sign('BALBOA SPORTS CENTER','#28574c','#ffecbd'));
 for(const x of [-40,11])k.bar([x,.02,v+10],[x,3.25,v+10],.128,steel);
 for(const x of [23,47])shadeTree(k,x,v+9,7.13,2,7.4);
 palm(k,-54,v+12,12,3);
}

const builders={domes:cathedral,temple,pub,telco,plaza,reseda,savings,tudor,rec:recreation};
export function buildDistrict(k,o){
 const build=builders[o.kind];
 if(!build)return false;
 build(k,o);return true;
}
