// Planted landscapes around the flood-control basin. The irregular shore,
// moon bridge and banked track share their geometry with the physics code.
import {gateGarden,buildParks} from './valley-parks.mjs';
import {channelLetters,oval,path} from './valley-signs.mjs';
import {gardenPool,pondEdge,moonBridge,gardenBridgeHeight} from './valley-recreation-plan.mjs';
import {cream,white,ink,glass,steel,grass,palm,shadeTree,hedge} from './valley-fixtures.mjs';

const bark=0x674630,wood=0x9e6638,stone=0xaea589;
function pine(k,x,z,h,seed){
 const reach=Math.sin(seed)*h*.63;
 k.bar([x,0,z],[x+reach,h*.48,z],.32,bark);
 k.bar([x+reach,h*.48,z],[x-reach*.17,h*.92,z+3],.25,bark);
 for(let i=0;i<5;i++){
  const u=x+h*1.4*Math.cos(seed+i*2.7)*(1-i*.17),v=z+Math.sin(seed+i*2.7)*h*(1-i*.18);
  const y=h*(.58+i*.1),r=h*(.85-i*.078);
  k.bar([x+reach*(1-i*.24),y-h*.19,z],[u,y,v],.115,bark);
  k.drum(u,v,y-.19,r,r*.71,.29,0x294c2e,7,1.1,false);
  k.drum(u,v,y+.1,r*1.1,r*.781,.29+.038*h,i%2?0x466835:0x557a3f,7,.43);
 }
}
function lantern(k,x,z){
 k.block(x,z,.06,2.9,2.9,.17,stone);
 k.drum(x,z,.18,1,1,.87,stone,6,.65);
 k.block(x,z,1,2.3,2.3,.15,stone);
 k.block(x,z,1.15,1.6,1.6,.42,0xffe6a0);
 for(const i of [-1,1])k.block(x+i*.86,z,1.15,.29,2,.47,0x726c5e);
 k.hip(x,z,1.57,4.1,4.1,.41,0x817866,.14);
 k.drum(x,z,1.97,.52,.52,.22,stone,6);
}
function teaHouse(k){
 const roof=0x5a5750;
 const screen=k.art.tile('shoji',g=>{
  g.fillStyle='#f1dcae';g.fillRect(0,0,256,64);g.fillStyle='#69482d';
  for(let i=0;i<=24;i++)g.fillRect(4+10.33*i,0,i%6?.91:3,64);
  for(let j=0;j<7;j++)g.fillRect(0,4+9*j,256,1);
  g.fillStyle='#c89e69';g.fillRect(0,47,256,10);
 });
 k.block(0,0,.03,54,38,.54,0x716c5d);
 k.block(0,0,.56,53,37,2.75,bark,screen,screen);
 k.block(0,26.7,.026,70,17.56,.22,wood);
 for(let i=0;i<21;i++)k.slab(i*3.24-32.4,26.7,.094,17.4,bark,.248);
 for(const i of [-1,1]){
  k.block(i*28,10,.23,1.5,49,.23,wood);
  k.block(i*28,10,.99,.55,49,.11,wood);
  k.block(i*28,10,.71,.46,49,.09,wood);
 }
 for(let j=0;j<=6;j++){
  const x=(j-3)*9.2;
  k.block(x,18.8,.24,.81,1.03,3.16,bark);
  k.block(x,34.6,.08,.89,.91,1.16,wood);
 }
 for(const x of [-28,28])for(const z of [-19,26]){
  k.block(x,z,.03,1.33,1.33,3.27,bark);
  k.block(x,z,3.09,4.79,4.6,.35,wood);
 }
 k.block(0,34.66,1.07,56.2,.78,.14,wood);
 k.block(0,34.66,.71,56.2,.66,.09,wood);
 k.block(0,2,3.23,69,55,.32,bark);
 for(let i=-9;i<=9;i++)k.block(i*3.68,2,3.26,1.21,58,.2,wood);
 k.hip(0,2,3.55,72,59,1.78,roof,.43);
 k.block(0,2,5.28,34,1.7,.21,bark);
 for(const i of [-1,1])for(const j of [-1,1])k.bar([i*15,5.34,2],[i*36,3.56,2+j*29.5],.165,0x8a7966);
 k.label(0,19.53,2.63,10,.51,k.art.sign('TEA HOUSE','#422b1c','#f3daae','serif'));
}
function tillman(k){
 const beige=0xc8bfa5;
 // Inclined glazed curtain wall behind a cantilevered concrete visor.
 k.block(0,-15,.015,160,48,10.82,beige,null,null,0x999c94);
 k.block(0,9,.15,149,36,4,glass,k.art.pane('office',1,12));
 for(let j=-5;j<=5;j++){
  const x=j*14;
  k.block(x,27,.03,1.2,2.8,4.11,beige);
  const point=(t,u)=>[x+u,4.3+t*6.9,38-29*t];
  k.quad(point(0,-7),point(0,7),point(1,7),point(1,-7),white,k.art.pane('office',2,4));
  for(const s of [-1,1])k.bar(point(0,s*7),point(1,s*7),.53,beige);
  if(j%2===0){
   for(let i=0;i<7;i++)k.bar(point(.48+i*.074,-7),point(.48+i*.074,7),.16,beige);
  }
 }
 k.block(0,35,4.04,165,7,.54,beige);
 k.block(0,9,10.96,165,5,.34,cream);
 for(const x of [-65,-28,28,65])k.block(x,3,11.19,15,11,.76,0xafad9e);
 k.label(0,38.69,4.07,41,.43,k.art.sign('D. C. TILLMAN    •    WATER RECLAMATION','#8a815f','#f7eacc'));
 // Victory sees the back of the administration building. These raised
 // letters read from the north. Keep the glass garden elevation intact.
 const dark=0x143b47;
 k.wall(0,-39.12,1.04,155,2.66,k.art.pane('office',1,16),2,0x829dad);
 k.wall(0,-39.12,9.08,155,1.31,k.art.pane('office',1,16),2,0x6d8583);
 k.block(0,-39.28,4.08,159,.64,4.68,0xe2dcc6);
 for(const y of [4.03,8.76])k.block(0,-39.52,y,160,1.17,.17,0x756e60);
 for(let i=-4;i<=4;i++)k.block(19.3*i,-39.28,0,1.56,1.06,4.14,beige);
 const water=k.art.tile('tillman-water',g=>{
  g.clearRect(0,0,256,64);g.scale(4,1);
  oval(g,32,32,27,27,'#0b566b');
  path(g,[[32,10],[28,20,20,26,20,33],[20,50,44,50,44,33],[44,26,35,19,32,10]],'#f9f6e6');
  for(const y of [32,39])path(g,[[10,y],[27,y-9,37,y+9,54,y]],null,'#4fb5b8',3,false);
 },76);
 k.label(56,-39.78,4.35,13.1,4.06,water,2);
 channelLetters(k,'DONALD C TILLMAN',-7,-39.79,6.64,4.64,1.92,dark,2);
 k.label(-7.21,-39.79,6.89,.81,.28,k.art.blank,2,dark);
 channelLetters(k,'WATER RECLAMATION PLANT',-7,-39.79,4.31,4.24,1.81,dark,2);
 k.slab(0,52,188,22,0xc5b499,.022);
 for(const i of [-1,1])hedge(k,i*60,61,46,5,.92);
}
function pool(at){
 const k=at(0,0),q=gardenPool;
 k.slab(-536,-2013,436,367,0x91a662,-.036);
 k.slab(-640,-2168,213,34,0x807f6f,.018);
 k.slab(-729,-2020,28,312,0xcebc97,.018);
 const bank=(a,f,y)=>{const [x,z]=pondEdge(a,f);return [x,y,z]};
 for(let i=0;i<72;i++){
  const a=2*Math.PI*i/72,b=2*Math.PI*(i+1)/72;
  const band=(l,r,h,c)=>k.quad(bank(a,l,h),bank(b,l,h),bank(b,r,h),bank(a,r,h),c);
  band(1.195,1.29,.008,0xc5ad85);
  band(.985,1.04,.018,0x828351);
  band(.926,1,.028,0x719984);
  band(.82,.927,.026,0x589286);
  k.quad([q.x,.026,q.z],bank(b,.821,.026),bank(a,.821,.026),null,0x497f78);
  const [x,z]=pondEdge(a,1.019);
  if(Math.abs(x+595)<14||x>-600&&x<-516&&z<-2020)continue;
  if(i%3){
   k.drum(x,z,.029,3+i%5,4+i%4,.42+i%5*.13,i%2?0x817e70:0x999480,6,.56);
  }
  if(i%6===0){
   const [u,v]=pondEdge(a,1.113);
   k.drum(u,v,.02,6+i%5,5,1.12,i%3?0x657c3f:0x62813c,8,.51);
  }
  if(i%7===1){
   const [u,v]=pondEdge(a,1.36);pine(k,u,v,5.67+i%4*.6,i);
  }
 }
 k.disk(-465,-1967,.102,40,27,0x879257,30);
 k.disk(-465,-1967,.114,31,22,0xa1ad60,23);
 pine(k,-462,-1969,6.34,4);pine(k,-486,-1971,4.52,3);
 lantern(k,-468,-1953);lantern(k,-584,-1883);lantern(k,-612,-2058);
 for(let j=0;j<92;j++){
  const [u,v]=pondEdge(2*Math.PI*j*.318,.25+.64*((j*13)%37)/37);
  k.slab(u,v,j%7+2,.32,0x86b0a2,.034);
 }
 // The landing meets the tea pavilion veranda. The crown of the moon
 // bridge rises just over a metre above the reflecting pool.
 const {x,z,length,width}=moonBridge;
 const point=(v,side,h)=>[x+side*width/2,gardenBridgeHeight(v)+h,v];
 for(let j=0;j<36;j++){
  const a=z-length/2+length*j/36,b=a+length/36;
  k.quad(point(b,-1,0),point(b,1,0),point(a,1,0),point(a,-1,0),j%2?0xab805b:0xb38a62);
  for(const i of [-1,1]){
   k.quad(point(a,i,-.28),point(b,i,-.28),point(b,i,0),point(a,i,0),bark);
   if(j%2===0||j===35)k.bar(point(a,i,-.12),point(a,i,.93),.124,0x903023);
   for(const h of [.36,.79])k.bar(point(a,i,h),point(b,i,h),.096,0x9b3c27);
  }
 }
 for(let i=0;i<10;i++)k.disk(-597+Math.sin(i)*.63,-1876+i*4.7,.039,2.65,1.86,stone,8);
 for(const [x,z,h] of [[-650,-2060,7],[-507,-2082,7.9],[-428,-2115,9],[-420,-1861,6.6],[-702,-1946,6.9],[-669,-1901,6.2],[-615,-2145,9.2]])pine(k,x,z,h,x+z);
 for(let j=0;j<7;j++){
  shadeTree(k,-699+47*j,-1836,6+j%3,j);
 }
 gateGarden(k);
}
export function buildGardens(at){
 pool(at);teaHouse(at(-552,-2068));tillman(at(-425,-2149));
 buildParks(at);
}
