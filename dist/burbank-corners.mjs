// The freestanding golf-course marker and the flag-lined coin shop share
// the Burbank crossing. The marker turns toward the two approaching lanes.
import {signFace,type,oval,path} from './valley-signs.mjs';
import {print,line} from './corner-kit.mjs';
import {ink,chrome,white,palm,hedge,door} from './valley-fixtures.mjs';

function agency(g){
 // Castle with three crenellated towers over the small bronze dedication.
 const bronze='#d4c5a1',dark='#31362a';
 g.fillStyle='#91a279';g.fillRect(4,24,240,32);
 for(const x of [106,124,142]){
  g.fillStyle=dark;g.fillRect(x-6,6,13,16);
  g.fillStyle=bronze;g.fillRect(x-6,4,12,16);
  for(const i of [-1,0,1])g.fillRect(x+i*4.5-1.5,1,3,4);
  g.fillStyle=dark;g.fillRect(x-1.4,7,2.8,4);
 }
 g.fillStyle=bronze;g.fillRect(102,13,44,7);
 g.fillStyle=dark;g.fillRect(119,16,10,5);oval(g,124,16,5,3,dark);
 type(g,'ON LAND LEASED FROM',124,27,6.4,155,dark);
 type(g,'U. S. ARMY',124,34.7,10.4,137,dark);
 type(g,'CORPS OF ENGINEERS',124,44,11,207,dark);
 type(g,'LOS ANGELES DISTRICT',124,52.5,6.7,191,dark);
}
function arrow(g){
 const ink='#503d30';
 type(g,'MUNICIPAL GOLF COURSES',103,10.2,18.4,196,ink);
 for(const [i,word] of ['PRO SHOP','RESTAURANT','BALBOA','ENCINO'].entries()){
  const x=i<2?11:126,y=29+(i%2)*18;
  oval(g,x-5,y-1,1.81,2.34,ink);
  g.font='900 14px Arial';g.textAlign='left';g.fillStyle=ink;g.fillText(word,x,y,102);
 }
 path(g,[[219,5],[240,28],[219,50]],'#9f4227');
}
function yucca(k,x,v,s){
 for(let i=0;i<9;i++){
  const a=i*2.4,d=s*(1+.56*Math.cos(a*4));
  k.quad([x-.38,.08,v],[x+.43,.08,v],[x+Math.cos(a)*d,.28+s*(.45+.22*Math.sin(i*1.9)),v+Math.sin(a)*d],null,i%2?0x78946d:0x99a274);
 }
}
function basinBoard(ground,{boardScale:s}){
 // Scale the monument and all its lettering as one. Transit furniture
 // and landscaping remain human-sized.
 const k={art:ground.art,trim:ground.trim,
  block:(x,z,y,w,d,h,...c)=>ground.block(x*s,z*s,y*s,w*s,d*s,h*s,...c),
  label:(x,z,y,w,h,...c)=>ground.label(x*s,z*s,y*s,w*s,h*s,...c)};
 const cream=0xf1e2c3,green=0x567957,v=6,x=-5.3;
 // Concrete posts stand proud of the open frame, through the crossbeam.
 ground.disk(1,2,.038,28,13.7,0x958363,23,.047);
 ground.shadow(-2*s,6*s,42*s,8*s,true,.062);
 for(const a of [-11.18,.58]){
  k.block(a,v,.05,1.12,1.47,10.03,cream);
  k.block(a,v,10.05,1.24,1.62,.076,0xded3b9);
 }
 // The second open pair behind the front sign is visible in profile.
 for(const a of [-16.1,-14.76]){
  k.block(a,v-4,.02,.76,1.25,8.33,cream);
  k.block(a,v-4,8.28,1,1.38,.12,cream);
 }
 k.block(-15.43,v-1.73,2.18,2.09,6,.72,cream);
 k.block(x,v-.32,2.74,10.94,.79,7.27,0x233e2d);
 for(let i=0;i<27;i++)k.block(x+(i-13)*.392,v+.215,2.77,.188,.48,7.21,green);
 // Thin dark edge and two off-white faces read as raised metal type.
 const relief=signFace(k,'basin-title',130,2,(g,w,h)=>{
  g.textAlign='left';g.textBaseline='middle';g.font='bold 20px Arial';
  for(const [i,t] of ['SEPULVEDA','DAM','RECREATION','AREA'].entries()){
   const y=14+i*23;
   for(const [dx,dy,c] of [[1.68,2.7,'#18291e'],[.74,1.53,'#343e2e'],[0,0,'#e4d9b7']]){
    g.fillStyle=c;g.fillText(t,3+dx,y+dy,w-7);
   }
  }
 });
 for(const side of [0,2]){
  const front=side===0?v+.54:v-.82;
  relief(x,front,6.36,10.02,2.48,side);
  k.label(x,front,5.56,10.54,.53,k.art.sign('DEPT. OF RECREATION AND PARKS|CITY OF LOS ANGELES','#a2af88','#243326'),side);
  k.label(x,front,3.13,8,1.35,print(k,'army-castle',192,agency),side);
 }
 // Two separate planks continue past the frame, cantilevered toward golf.
 for(const y of [1.92,2.39])k.block(0,v+1.13,y,35,1.47,.464,cream);
 k.label(4.75,v+1.96,1.93,22.45,.904,print(k,'balboa-golf-arrow',255,arrow));
 k.block(-4.7,v+1.15,2.38,12.3,1.46,.019,0x857663);
 k.trim(()=>{
  for(const a of [-11,.52,13.82])for(const y of [2.23,2.61])k.block(a,v+1.907,y,.126,.11,.043,ink);
 });
 landscape(ground);
}
function landscape(k){
 k.trim(()=>{
  for(const [u,z,s] of [[-9,12,2.3],[-2,9,1.17],[3,6,1.68],[12,4,1.55],[-17,4,1.33]])yucca(k,u,z,s);
  for(const [u,z] of [[16,8],[19,7],[-20,2],[6,0]])k.drum(u,z,.09,1.77,1.39,.63,0xb8b19d,7,.59);
  // The small steel transit bench sits clear of the lettering.
  for(const a of [-23,-16.4]){
   k.block(a,12,.02,.55,1.4,.43,ink);
   k.block(a,11.25,.04,.42,.38,1,ink);
  }
  for(let i=0;i<4;i++)k.block(-19.7,11.7+i*.43,.45,8.77,.39,.09,0x205951);
  k.block(-19.7,11.24,.6,8.85,.23,.43,0x205951);
  k.bar([-24,0,10],[-24,3.11,10],.085,chrome);
  k.label(-24,10.18,2.46,1.82,.64,k.art.sign('RTD','#b43926','#fff9eb'));
 });
 palm(k,18,-6,18.9,22);palm(k,-22,-7,14.7,13);
}
function pylon(k,x,z){
 const clay=0xbd6952;
 for(const i of [-1,1])k.block(x+i*9.5,z,0,2.1,2.95,9.21,clay);
 k.block(x,z,8.1,22,2.96,1.22,clay);
 k.block(x,z,9.32,26,2.44,1.52,ink);
 for(let j=0;j<5;j++)k.block(x,z,9.48+.3*j,26,2.61,.054,0x526065);
 const logo=signFace(k,'coin-reader',181,2,(g,w,h)=>{
  g.fillStyle='#fff8d9';g.fillRect(0,0,w,h);
  g.font='italic bold 99px Georgia';g.fillStyle='#a53727';g.fillText('C',3,91);
  g.fillStyle='#1e373b';g.fillText('C',0,89);
  g.save();g.transform(1,-.044,0,1,0,0);
  for(const [i,word] of ['ONTINENTAL','OIN & JEWELRY CO.'].entries()){
   type(g,word,105,36+i*52,i?41:48,128,'#88211f','italic 900');
   type(g,word,104,34+i*52,i?41:48,128,'#212f39','italic 900');
  }
  g.restore();
 });
 k.block(x,z,10.86,26,2.27,4.54,white);
 for(const s of [-1,1]){
  const side=s>0?0:2;
  logo(x,z+s*1.23,11.02,25.24,4.25,side);
  k.label(x,z+s*1.59,8.33,21.5,.61,line(k,'FOREIGN EXCHANGE',null,'#fff6e1',142),side);
 }
}
// Alternating flags on angled staffs run around the corner above the red band.
function flags(k,v){
 const colors=[
  [0x244990,white,0xcf3e31],[0x147659,white,0xbb3725],[0xf2c129,0xc24331,0xf2c129],
  [0xce2d21,white,0xce2d21],[0x213b71,0xdfc246,0xa83525],[white,0x2171a0,white],
  [0x1b7148,white,0xf47d2a],[0x3a8ad7,white,0x3a8ad7]
 ];
 for(let i=0;i<28;i++){
  const front=i<19,u=front?-58+i*6.35:62,z=front?v-1:v-5-(i-19)*6.72;
  const dx=front?0:2.4,dz=front?2.4:0;
  k.bar([u,8.42,z],[u+dx,10.13,z+dz],.052,chrome);
  const p=(a,b)=>[u+dx*(1-.38*b)+(front?1:.15)*a*3.43,10.13-b*.74-.11*a,z+dz*(1-.38*b)+(front?.16:-1)*a*3.43];
  for(let j=0;j<3;j++){
   const a=j/3,b=(j+1)/3,q=(x,y)=>i%2?p(x,y):p(y,x);
   k.quad(q(a,0),q(b,0),q(b,1),q(a,1),colors[i%8][j]);
  }
 }
}
function coinShop(k,{w,d,h}){
 const v=d/2,a=w/2,cream=0xf4e8d2,wine=0x912d2e;
 k.block(0,0,.03,w,d,h,cream,null,null,0x928c83);
 for(const [y,height,tint] of [[3.22,1.31,wine],[4.53,2.59,0x312f30],[7.12,1.41,wine],[8.44,.16,milk]]){
  k.block(0,0,y,w+.84,d+.84,height,tint);
 }
 const title=line(k,'CONTINENTAL COIN & JEWELRY CO.',null,'#fff6e6',253,'bold','Georgia,serif');
 for(const [s,word] of [[0,'RARE COINS   •   GOLD   •   SILVER'],[1,'DIAMONDS   •   GOLD   •   JEWELRY']]){
  const span=s?d:w,x=s?a+.56:0,z=s?0:v+.56;
  k.label(x,z,7.26,span*(s?.966:.705),1.11,title,s);
  k.label(x,z,3.37,span*(s?.87:.58),1.04,line(k,word,null,'#fff9e7',200,'bold','Georgia,serif'),s);
  const count=s?13:24;
  for(let i=0;i<=count;i++){
   const t=span*(i/count-.5);
   k.block(x+(s?0:t),z-(s?t:0),4.56,s?1.84:1.08,s?1.08:1.84,2.58,cream);
  }
 }
 k.wall(0,v+.17,.29,w-4,2.54,k.art.pane('store',1,16));
 k.wall(a+.18,0,.3,d-4,2.54,k.art.pane('store',1,8),1);
 for(let i=-6;i<=6;i++)k.block(i*10,v+.47,.08,1.58,1.43,3.16,cream);
 for(let i=-3;i<=3;i++)k.block(a+.46,i*10,.08,1.43,1.58,3.16,cream);
 door(k,15,v+.87,8.9,2.76);
 k.trim(()=>flags(k,v));
 pylon(k,-52,v+13);
 for(const i of [-1,1])hedge(k,i*32,v+6,15,6,.74);
}
const milk=0xfffaf0;
export const burbankCorners={'basin-board':basinBoard,continental:coinShop};
