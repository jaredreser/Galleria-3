import {signFace,type,path} from './valley-signs.mjs';
import {cream,white,glass,ink,chrome,rust,palm,hedge,door,parkedCar,poleSign,awning,arch} from './valley-fixtures.mjs';

function beeps(k,o){
 const coral=0xd85383,rose=0xf78f9c,blue=0x297e87,z=o.d/2;
 k.block(0,0,0,72,54,3.6,blue,k.art.pane('cafe'),k.art.pane('store'));
 k.block(0,0,.03,72.4,54.4,.83,0x29818a);
 k.block(0,0,3.36,76,59,1.3,coral);
 for(let i=-2;i<=2;i++){
  const u=14*i;
  k.block(u,29.4,3.3,11.8,1.2,1.36,rose);
  k.block(u,29.8,3.91,9.8,1.22,.67,blue);
  k.label(u,30.48,3.95,9.08,.6,k.art.sign(['SHAKES','BURGERS','MALTS','FRIES','SODAS'][i+2],'#113e4c','#fce5a6'));
  k.block(u-6.4,27.7,.12,1.2,1.8,3.4,coral);
 }
 k.block(0,2,2.98,80,67,.41,rose);
 for(const i of [-1,1]){
  k.bar([i*38,.05,z+6],[i*38,3.15,z+6],.105,blue);
  k.wall(i*36.38,0,.92,51,1.91,k.art.pane('cafe'),i<0?3:1);
  k.label(i*38.2,0,3.64,38,.87,k.art.sign('DRIVE  IN','#b82e61','#fff4da','shadow'),i<0?3:1);
 }
 door(k,10,27.9,6.7);
 // One level row of five medallions. Reverse the positions on the back.
 const x=-29,v=z+20;
 k.block(x,v,0,1.83,1.9,7.51,0x212e39);
 k.block(x,v,6.69,31.5,2.7,2.51,0x193448);
 k.block(x,v,9.26,23,1.9,.61,cream);
 for(const s of [-1,1])k.label(x,v+1.15*s,9.3,22,.54,k.art.sign('OPEN   •   7 DAYS','#f0e6c6','#a02c50'),s<0?2:0);
 for(let i=0;i<5;i++){
  const u=x+(i-2)*6,h=6.94;
  const art=k.art.tile('beeps'+i,g=>{
   g.fillStyle='#193448';g.fillRect(0,0,256,64);g.fillStyle='#64c8c9';
   g.beginPath();g.ellipse(128,32,108,26.8,0,0,Math.PI*2);g.fill();
   g.strokeStyle='#fff0ca';g.lineWidth=2;g.stroke();
   g.scale(4,1);g.fillStyle='#152c40';g.font='italic 900 43px Georgia,serif';
   g.textAlign='center';g.textBaseline='middle';g.fillText('BEEPS'[i],31,35);
  },68);
  k.label(u,v+1.48,h,5.85,2.04,art);
  k.label(2*x-u,v-1.48,h,5.85,2.04,art,2);
 }
 poleSign(k,26,z+14,13,1.75,4.8,k.art.sign('Beeps|BURGERS','#ffe2af','#a3304d','script'),ink,1);
 for(const x of [-7,25]){
  k.block(x,z+10,.76,10.8,4.15,.16,coral);
  k.block(x,z+10,.04,.9,.9,.72,ink);
  for(let i of [-1,1])k.block(x,z+10+3*i,.4,10,1.5,.18,blue);
 }
 for(let i=-1;i<=1;i++)parkedCar(k,47,16*i,4+i);
 palm(k,-39,-18,12,4);palm(k,46,-20,16,2);
}
function googie(k,o){
 const {w,d,kind,apron}=o,z=d/2,a=w/2;
 const donut=kind==='donuts',sea=donut?0x288a86:0x39635a,sun=donut?0xe8ae43:0xe78748;
 k.block(0,0,0,w,d,3.67,cream,k.art.pane('cafe'),k.art.pane('store'));
 k.block(0,0,.02,w+1,d+1,.81,donut?cream:0xb0744f);
 for(let i=-2;i<=2;i++)k.block(i*w*.24,z,.04,1.22,1.39,3.7,sea);
 door(k,7,z+.65,6);
 const l=-a-6,r=a+6,v=z+8;
 for(let j=0;j<12;j++){
  const t=i=>l+i*(r-l)/12;
  const y=i=>donut?5.14-.119*i:3.53+2.42*Math.pow((i-4)/8,2);
  const x0=t(j),x1=t(j+1),y0=y(j),y1=y(j+1);
  k.quad([x0,y0,v],[x1,y1,v],[x1,y1,-z-3],[x0,y0,-z-3],sea);
  k.quad([x0,y0-.41,v],[x1,y1-.41,v],[x1,y1,v],[x0,y0,v],cream);
  for(const z0 of [-z-3,v])k.bar([x0,y0+.04,z0],[x1,y1+.04,z0],.16,sea);
 }
 for(const i of [-1,1])for(const j of [-1,1])k.bar([i*(a-1),0,j*z+5],[i*(a+3),donut?4.4:4.35,j*z+4],.16,sun);
 k.block(0,z+1.1,2.75,w*.93,1.73,.87,sea);
 k.label(0,z+2.11,2.79,w*.73,.79,k.art.sign(donut?'DONUTS   •   COFFEE':'COFFEE  SHOP','#135453','#fae9b6'));
 if(donut){
  poleSign(k,-a+4,z+15,20,1.34,4.8,k.art.sign('DONUTS','#fee9be','#d65d2b','shadow'),sea);
  for(let i=0;i<16;i++){
   const p=(j,r)=>[-a+4+Math.cos(Math.PI*j/8)*r,7.63+Math.sin(Math.PI*j/8)*r*.31,z+15.1];
   k.quad(p(i,2),p(i,5.36),p(i+1,5.36),p(i+1,2),i%3?0xd38345:0xd59453);
   const q=p(i,3.89);
   k.wall(q[0],q[2]+.07,q[1],.61,.087,undefined,0,i%2?0xffdd83:0xc75755);
  }
 }else{
  const x=-w*.37,s=z+apron-11;
  k.bar([x+4,0,s],[x-4,8.3,s],.38,0x674837);
  k.block(x,s,5.16,33,1.7,2.48,0xd77941);
  k.label(x,s+1,5.3,32,2.13,k.art.sign('Lamplighter','#df7131','#fff2c1','script'));
  k.bar([x+11,7.48,s],[x+21,9.04,s],.21,sun);
  for(let i=0;i<4;i++){
   const dx=Math.sin(i*Math.PI/4)*4.7,dy=Math.cos(i*Math.PI/4)*1.46;
   k.bar([x+21-dx,9.04-dy,s],[x+21+dx,9.04+dy,s],.121,sun);
  }
 }
 for(const i of [-1,1]){
  palm(k,i*(a+5),-z*.55,9+i*2.5,i);
  hedge(k,i*w*.31,z+4,w*.18,4,.58);
 }
 parkedCar(k,a*.69,z+apron-10,donut?3:1);
}
function theatres(k,o){
 const {kind,w,d,h,apron}=o,a=w/2,z=d/2,fox=kind==='fox';
 const garnet=0x9d2c2a,sand=0xd9cba7;
 k.block(0,0,0,w,d,h,fox?sand:0xe0dccc,null,null,0x978f7f);
 k.wall(0,z+.14,.32,w-7,3.5,k.art.pane('store'));
 for(const x of [-1,1]){
  k.wall(x*(a+.14),0,.5,d*.92,3.3,k.art.pane('store'),x<0?3:1);
  k.block(x*(a-2),z+.15,.05,3.4,2.29,h,white);
 }
 door(k,-15,z+.27,12);door(k,15,z+.27,12);
 if(fox){
  for(let i=-2;i<=2;i++){
   const x=i*16;
   k.wall(x,z+.26,5.66,8,1.88,k.art.pane('office',1,2));
   arch(k,x,z+.26,7.54,1,8,glass);
   for(const d of [-1,1])k.block(x+d*5,z+.21,5.47,1.13,.81,2.37,cream);
  }
  k.block(0,z+.66,9.32,w+1,3.36,.61,white);
  k.block(0,z+1,9.61,46,4,.92,sand);
  k.period('brick',()=>{
   const sign=k.art.sign('CINE EN ESPAÑOL|DOS PELÍCULAS','#fff6cf','#4a2425','cinema');
   k.block(0,z+5.6,3.22,65,13.18,1.97,white);
   k.block(0,z+5.6,5.13,67,13.31,.16,garnet);
   k.block(0,z+5.6,3.16,68,13.8,.2,garnet);
   k.label(0,z+12.34,3.44,63,1.61,sign);
   k.block(0,z+5,5.26,11.72,10.5,10.78,garnet);
   for(const i of [-1,1])k.label(i*32.6,z+6,3.58,12,1.38,k.art.sign('CINE FOX','#fff6da','#a63c29'),i>0?1:3);
   for(const [j,l] of ['X','O','F'].entries()){
    const y=5.36+j*3.56,art=k.art.sign(l,'#fffae1','#b73520','letter');
    k.label(0,z+10.48,y,11.04,3.37,art);
    for(const side of [-1,1])k.label(side*5.97,z+5,y,10.2,3.37,art,side>0?1:3);
   }
   k.block(0,z+5,16,12.3,10.91,.4,cream);
   for(let i=-13;i<=13;i++)k.wall(i*2.4,z+12.63,3.19,.55,.13,undefined,0,0xffdc77);
   k.block(0,z+2,0,8,6,2.9,garnet);k.block(0,z+2,1.06,8.54,6.32,1.42,glass);
  });
  k.period('late',()=>{
   k.block(0,z+2,3.16,w,6,1.65,0x6e7a64);
   k.label(0,z+5.12,3.4,51,1.21,k.art.sign('FOX   •   FASHIONS','#35584a','#faf3cb'));
   awning(k,0,z+.3,2.54,72,5,cream,0x9f5540,17);
  });
 }else{
  k.block(0,z+4.5,3.77,w+11,26,.41,ink);
  k.block(0,z+1.3,4.15,w+2,3.6,3.6,0xbeb7ad);
  for(let i=-3;i<=3;i++)k.block(i*21,z+14,.02,.76,.81,8.69,white);
  for(const y of [4,8.56])k.block(0,z+14,y,w,.81,.19,white);
  k.period('early',()=>{
   k.block(0,z+5,0,19,17,3.56,garnet);
   k.block(0,z+5,1.18,19.5,17.5,1.62,glass);
   const sign=k.art.sign('SHERMAN OAKS   I  •  II','#152939','#f0e9d5');
   k.label(0,z+14.56,6.67,41,1.77,sign);
   k.period('brick',()=>k.label(0,z+14.52,4.55,41,1.72,k.art.sign('1   MATINEE    2:15|2   MIDNIGHT SHOW','#f4f0dc','#232b34','cinema')));
   k.period('photo',()=>k.label(0,z+14.52,4.55,41,1.72,k.art.sign('CINEMA   I  &  II|STEREO   •   DOLBY','#f4f0dc','#232b34','cinema')));
  });
  k.period('modern',()=>k.label(0,z+14.59,5.23,55,2.41,k.art.sign('SHERMAN OAKS   •   SHOPS','#616660','#fff9e2')));
  for(const i of [-1,1])hedge(k,i*50,z+19,31,6);
 }
}
function driveIn(k,o){
 const z=o.d/2;
 // Both the screen and the later block occupy the same narrow strip.
 k.period('brick',()=>{
  k.block(0,0,0,o.w,o.d,17,0xa79884);
  k.wall(0,z+.33,1.8,o.w-9,14.69,undefined,0,0xeeeada);
  k.block(0,0,16.87,o.w+1,17,.33,cream);
  for(let i=-5;i<=5;i++)k.bar([i*22,0,-25],[i*22,16,-8],.43,0x776e61);
  const x=87,v=o.apron-21;
  k.block(x,v,0,3,3,7,chrome);
  k.block(x,v,3.4,54,3,4.2,cream);
  k.block(x,v,7.6,46,3,1.32,cream);
  k.label(x,v+1.61,7.57,45,1.34,k.art.sign('SEPULVEDA','#f4deae','#823120','shadow'));
  k.label(x,v+1.68,6.08,51,1.49,k.art.sign('DRIVE IN THEATRE','#f4deae','#723126'));
  k.label(x,v+1.68,3.61,51,2.37,k.art.sign('DOUBLE FEATURE|IN CAR HEATERS','#fff4cc','#922728','cinema'));
  for(let i=0;i<8;i++)k.block(x+31,v,3.63+i*.57,12,.7,.19,chrome);
  for(let j=0;j<5;j++)for(let i=-7;i<=7;i++){
   const u=i*14,f=58+43*j;
   k.slab(u,f,1,4,cream,.036);
   k.bar([u,0,f],[u,1.12,f],.063,chrome);
   k.block(u,f,.98,1,.72,.28,ink);
   if((j*3+i+7)%5===1)parkedCar(k,u+6,f,i+9+j);
  }
 });
 k.period('late',()=>{
  k.block(0,0,0,o.w,o.d,o.h,0xbdad98,k.art.pane('office',4,12));
  k.label(0,z+.23,9.48,95,2.81,k.art.sign('SEPULVEDA PLAZA','#304a4a','#eee6c5'));
  for(const i of [-1,1])for(let j=0;j<5;j++)palm(k,i*72,49+j*51,10+2*j,j);
 });
}
export function buildRoadside(k,o){
 const {w,d,h,kind,apron}=o,z=d/2,a=w/2;
 if(kind==='beeps')return beeps(k,o);
 if(kind==='diner'||kind==='donuts')return googie(k,o);
 if(kind==='fox'||kind==='cinema')return theatres(k,o);
 if(kind==='screen')return driveIn(k,o);
 const red=0xb23e2a;
 if(kind==='wagon')return coveredWagon(k,o);
 const hot=kind==='dogs',burger=kind==='burgers';
 k.block(0,0,0,w,d,h,cream,k.art.pane('cafe'),k.art.pane('store'));
 k.block(0,0,0,w+.4,d+.5,.98,hot?red:0x604439);
 if(hot||burger){
  if(burger){
   k.hip(0,0,h,w+4,d+4,1.22,0x66523f,.9);
   poleSign(k,a-2,z+14,14,2.58,4.13,k.art.sign('BILL’S|BURGERS','#252822','#fff8d8','frame'),ink);
  }else{
   awning(k,0,z+.17,2.55,w+3,5,white,red,15);
   poleSign(k,-a+1,z+10,21,1.77,4.3,k.art.sign('LAW DOGS','#b53127','#fffadd','frame'),ink);
  }
  k.label(0,z+.39,2.53,w*.78,.81,burger?k.art.sign('Bill’s Burgers','#e6dbba','#232a24','script'):k.art.sign('LAW DOGS','#c13121','#fff8d6'));
  k.block(0,z+2,.97,w*.77,5,.12,chrome);
  for(let j=-2;j<=2;j++){
   k.bar([j*5,0,z+6],[j*5,.7,z+6],.1,ink);
   k.drum(j*5,z+6,.7,1.3,1.3,.13,red,8);
  }
 }else{
  const heart=kind==='heart',liquor=kind==='liquor',drug=kind==='streamline';
  const title=heart?'HART’S  JEWELERS':liquor?'LIQUOR':drug?'REXALL  DRUGS':kind==='market'?'ALTA DENA MARKET':'CLEANERS';
  const bg=heart||liquor?'#aa2928':drug?'#e9e4d1':'#255950';
  k.block(0,1.4,3.14,w+4,d+5,1.31,heart?red:cream);
  k.label(0,z+4.08,3.25,w*.78,1.09,k.art.sign(title,bg,drug?'#203958':'#fff0c7',heart?'serif':'bold'));
  door(k,w*.22,z+.36);
  if(heart){
   for(const i of [-1,1]){
    const x=i*w*.33;
    k.label(x,z+.36,4.53,18,1.8,k.art.sign('♥','#9c2628','#ffaaa0','letter'));
    k.label(i*(a+2.12),0,3.32,d*.77,1.08,k.art.sign('HART’S',bg,'#ffffff'),i===1?1:3);
   }
  }else if(drug){
   for(let i=0;i<4;i++)k.block(-a+9+i*4,z,3.2,2.11,7,6.33-i*.82,white);
   for(let i=-1;i<=1;i++)k.bar([a-6,5,z+4],[a-6+i*5,9-Math.abs(i)*.57,z+4],.116,chrome);
   k.bar([a-6,0,z+4],[a-6,6,z+4],.19,chrome);
  }else if(liquor){
   k.label(0,z+.1,h,53,1.52,k.art.sign('CHECKS CASHED','#0d756c','#faf0c6'));
   k.label(0,z+.1,h+1.5,29,1.88,k.art.sign('LIQUOR',bg,'#ffde9b','shadow'));
  }else if(kind==='tile'){
   k.hip(0,0,h,w+6,d+6,1.48,rust,.83);
   awning(k,0,z+4.1,2.31,w+3,5,0xc6603e,0xaa4228,19);
  }else for(const i of [-1,1])parkedCar(k,i*21,z+12,3+i);
 }
}

// The original Van Nuys Arby's took its silhouette from a covered wagon.
// Carry the white shell down to the spring line with no flat box above it.
function coveredWagon(k,{w,d}){
 const a=w/2,z=d/2,red=0xb52b20,brown=0x603828;
 k.block(0,0,.02,w,d,3.08,brown,k.art.pane('cafe'),k.art.pane('store',1,6));
 k.block(0,0,0,w+.53,d+.6,.86,red);
 const p=(i,v)=>[-Math.cos(i*Math.PI/18)*(a+3),3.1+2.72*Math.sin(i*Math.PI/18),v];
 for(let i=0;i<18;i++){
  const r=p(i,z+3),s=p(i+1,z+3);
  k.quad(r,s,p(i+1,-z-2),p(i,-z-2),white,k.art.blank,true);
  for(const v of [z,-z])k.quad(p(i,v),p(i+1,v),[0,3.09,v],null,brown);
  k.bar(r,s,.31,red);
  k.trim(()=>{
   for(const v of [-z-2,-9,10,z+1])k.bar(p(i,v),p(i+1,v),.119,v===-z-2?red:chrome);
   if(i>1&&i<16)k.wall((r[0]+s[0])/2,z+.13,3.15,.31,Math.min(r[1],s[1])-3.16,undefined,0,0x976346);
  });
 }
 k.block(0,z+.51,3.05,72,3.2,.32,red);
 k.label(0,z+1.02,3.51,41,1.54,k.art.sign('Arby’s roast beef','#642e21','#fff1be','serif'));
 door(k,8,z+.5);palm(k,-a,z-5,12,5);
 for(const s of [-1,1]){
  hedge(k,s*22,z+11,21,7,.93);
  k.block(a*s,z+2,0,1.41,2.3,3.16,red);
 }
 const hat=signFace(k,'roast-beef-hat',113,3,(g,w,h)=>{
  const edge=[[10,109],[22,109],[31,17],[32,0,51,11],[68,-1,73,15],[83,109],
   [94,103],[103,95,101,115],[94,145,54,141],[9,145,3,115],[2,97,10,109]];
  path(g,edge,'#922413','#611f1c',4);path(g,edge,null,'#ffcf52',2.3);
  path(g,[[15,115],[54,124,91,113]],null,'#ffbf4b',2,false);
  type(g,'Arby’s',53,49,28,40,'#ffeaac','italic 700','Georgia');
  type(g,'ROAST',53,79,19,47,'#fff1bd');
  type(g,'BEEF',53,99,21,47,'#fff1bd');
  g.fillStyle='#791d14';g.fillRect(17,145,71,20);
  type(g,'VAN NUYS',52,155,13,64,'#ffdb65');
 });
 const x=a-7,v=z+19;
 k.block(x,v,.04,1.52,1.87,8,red);
 for(const s of [-1,1])hat(x+s*.89,v,3.14,18.78,8.67,s>0?1:3);
}
