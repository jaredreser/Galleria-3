import {ink,white,asphalt,chrome,door,hedge,palm} from './valley-fixtures.mjs';
import {path,oval,type,signFace} from './valley-signs.mjs';
import {vanNuysMarket,serviceCounters} from './van-nuys-market-plan.mjs';
import {scriptContours} from './gelsons-script.mjs';
import {line,print,panel,parkingRow,storefront} from './corner-kit.mjs';
import {showroomFront,showroomRow,marketStalls} from './corner-fixtures-plan.mjs';

function star(g,w,h){
 g.scale(w/108,h/108);
 oval(g,54,54,52,52,'#23303a','#d1d5d8',3);
 oval(g,54,54,46,46,null,'#f4f6f4',2.3);
 for(let i=0;i<3;i++){
  g.save();g.translate(54,54);g.rotate(i*Math.PI*2/3);
  path(g,[[0,-46],[7,-4],[0,0]],'#a5b4c4');
  path(g,[[0,-46],[0,0],[-7,-4]],'#faf9f2');g.restore();
 }
}
function keyes(k,{w,d,h}){
 const v=d/2,span=w/2,black=0x192630,metal=0xd7d8d6;
 const logo=signFace(k,'benz-star',112,2,star);
 const title=line(k,'Keyes European',null,'#eef6ff',213,'500','Arial,sans-serif');
 const marque=line(k,'Mercedes-Benz',null,'#ffffff',177,'500','Georgia,serif');
 const pane=print(k,'sales-windows',117,g=>{
  const grad=g.createLinearGradient(0,0,0,56);
  grad.addColorStop(0,'#19365a');grad.addColorStop(.43,'#7393ba');grad.addColorStop(.54,'#4c6a8f');
  grad.addColorStop(.79,'#193759');grad.addColorStop(1,'#12263b');
  g.fillStyle=grad;g.fillRect(-4,-4,256,64);
  g.fillStyle='#b3dcff';g.fillRect(34,7,32,.83);g.fillRect(160,7,32,.83);
  g.fillStyle='#152632';g.fillRect(40,39,59,15);g.fillRect(52,36,36,4);
  g.fillRect(139,40,59,14);g.fillRect(148,37,37,4);
  g.fillStyle='#fff8c9';for(const x of [45,87,144,186])g.fillRect(x,42,7,1.14);
 });
 k.block(0,-4.5,0,w,d-9,h,black,null,null,0xc4c4bf);
 // Bowed glazing with a separate curved metal visor. Divide the wordmark
 // over the same facets so it follows the contour all the way across.
 const segment=(a,b,y,t,uv,r,color=0xffffff)=>{
  const p=(u,f)=>[u,f,showroomFront(u,v)+r];
  k.quad(p(a,y),p(b,y),p(b,y+t),p(a,y+t),color,uv);
 };
 const at=(u,y,r=0)=>[u,y,showroomFront(u,v)+r];
 for(let j=-6;j<6;j++){
  const a=j*5,b=a+5;
  segment(a,b,.09,6.34,pane,0);
  for(const y of [0,2.11,4.2,6.24])segment(a,b,y,.075,k.art.blank,.21,chrome);
  k.block(a,showroomFront(a,v)+.05,.04,.39,.49,6.79,metal);
  k.quad(at(a,6.52,-.4),at(b,6.52,-.4),at(b,6.52,5.7),at(a,6.52,5.7),0xa3a6a9);
  segment(a,b,6.48,1.41,k.art.blank,5.7,black);
  segment(a,b,7.84,.29,k.art.blank,6.04,metal);
  k.quad(at(b,8.11,-10),at(a,8.11,-10),at(a,8.11,6),at(b,8.11,6),metal,k.art.blank,true);
  // Keep the text on the lit layer over the curved fascia.
  if(j>=-4&&j<4){
   const [u,t,r,l]=title;
   k.lightPanel(at(a,6.65,5.89),at(b,6.65,5.89),at(b,7.81,5.89),at(a,7.81,5.89),
    [u+(r-u)*(j+4)/8,t,u+(r-u)*(j+5)/8,l]);
  }
 }
 door(k,0,v+.23,8,3.11);
 for(const s of [-1,1]){
  const side=s===1?1:3;
  k.block(s*23,showroomFront(23,v)+5,.03,1.07,1.07,6.62,black);
  k.wall(s*(span+.13),2,.32,d*.6,5.38,k.art.pane('office',2,7),side);
  k.label(s*(span+.23),-2,6.07,41,1.68,marque,side);
  k.block(s*span,showroomFront(span,v),.04,.56,.89,6.52,metal);
 }
 const x=-26,z=v+16;
 k.block(x,z,0,1.7,1.59,6.43,black);
 k.block(x,z,0,3.12,3.1,.78,chrome);
 for(const s of [-1,1])logo(x-s*.29,z+s*.61,6.1,13.32,4.15,s>0?0:2,-.45);
 parkingRow(k,0,v+12.6,5,showroomRow);
 k.trim(()=>{
  for(const [i] of showroomRow){
   const x=(i-2)*10,z=v+20.58;
   k.block(x,z,.409,2.79,.2,.324,chrome);
   k.block(x,z+.1,.439,2.63,.18,.269,black);
   for(const y of [.49,.56,.63])k.block(x,z+.23,y,2.54,.11,.015,chrome);
   for(const s of [-1,1]){
    k.block(x+s*1.96,z-.094,.58,1.02,.28,.128,white);
    k.bar([x+s*1.32,.82,z-.26],[x+s*1.58,.82,z-3.1],.024,metal);
   }
   logo(x,z+.38,.409,1.04,.322);
  }
 });
}
function tag(g,w,h){
 g.scale(w/175,h/112);
 const shape=[[5,24],[138,3],[171,44],[147,90],[18,109]];
 path(g,shape,'#ffe20a','#211f20',4);
 oval(g,145,49,5,5,'#234595','#211f20',1.2);
 g.translate(78,57);g.rotate(-.154);
 for(const [i,s] of ['BEST','BUY'].entries()){
  g.font='900 48px Arial';g.textAlign='center';g.textBaseline='middle';
  g.strokeStyle='#19181e';g.lineWidth=1.8;g.strokeText(s,0,i*39-20,108);
  g.fillStyle='#19181e';g.fillText(s,0,i*39-20,108);
 }
}
function best(k,{w,d,h}){
 const v=d/2,blue=0x1b428f,yellow=0xffd319,concrete=0xdbccaf;
 const mark=signFace(k,'blue-price-tag',173,2,tag);
 k.block(0,0,.01,w,d,6.33,concrete,null,null,0xafa8a0);
 k.block(0,0,.02,w+1.04,d+1.05,1.08,0xa9876e);
 k.block(0,0,5.64,w+1,d+1,.45,blue);
 for(const i of [-1,1]){
  // Tall pitched blue entrance, with an oblique return at either end.
  k.block(i*35,v+.47,.81,22,1,3.77,0xe8d3b4);
  mark(i*(w/2+.65),v-22,1.76,21.43,3.95,i>0?1:3);
  k.block(i*29,v+1,.01,3.14,5.87,4.03,blue);
 }
 k.block(0,v-.37,.03,56,10.64,6.32,blue);
 k.block(0,v-.37,6.34,56,10.64,h-6.34,blue);
 k.quad([-28,h,v+4.95],[28,h,v+4.95],[0,h+1.85,v+4.95],null,blue);
 for(const s of [-1,1]){
  k.quad([0,h+1.85,v+4.95],[s*28,h,v+4.95],[s*28,h,v-5.7],[0,h+1.85,v-5.7],0x324f90);
  k.bar([s*29,h-.01,v+5.1],[0,h+1.86,v+5.1],.2,0x315fa2);
 }
 storefront(k,42,v+5.17,ink,2.94,0,13.74);
 k.block(0,v+6.12,3.01,56,6.97,.46,yellow);
 k.block(0,v+6.14,3.44,56,6.99,.27,0x203774);
 mark(0,v+5.52,3.83,32.35,5.91);
 for(const s of [-1,1]){
  k.label(s*37.67,v+1.17,2.46,16.17,1.1,line(k,s<0?'VIDEO':'AUDIO',null,'#1b4183',79));
  parkingRow(k,s*32,v+14,2,s<0?[[0,0x425c70]]:[[1,0x843823]]);
 }
 k.trim(()=>{for(let j=-5;j<=5;j++)if(Math.abs(j)>1)k.block(j*4.3,v+11,.03,.83,.83,.93,yellow)});
}
// The front windows let the visitor look along the same grocery aisles
// as in Encino. Two low side counters fill the extra width of this lot.
function salesFloor(k,w,d,h,cream,green,script){
 const {ceiling,portal,jamb}=vanNuysMarket;
 const v=d/2,a=w/2,right=26,door=portal/2,trim=0x688578;
 k.block(0,0,ceiling,w,d,h-ceiling,cream,null,null,0x9e9e93);
 k.slab(0,0,w,d,0xe5dcca,.054);
 k.block(0,-v+.55,.03,w,1.1,ceiling-.03,cream);
 k.block(0,v-.51,jamb,right*2,1.02,ceiling-jamb,cream);
 k.block(0,v-.43,jamb-.12,right*2,1.5,.16,green);
 k.label(0,1.22-v,3.22,18,1.53,script,0,green);
 k.block(0,1.18-v,2.72,w-2.2,.21,.16,green);
 for(const s of [-1,1]){
  k.block(s*(a-.55),0,.03,1.1,d,ceiling-.03,cream);
  k.block(s*(a+right)/2,v-.51,.03,a-right,1.02,ceiling-.03,cream);
  const span=right-door,x=s*(right+door)/2;
  k.tintedPane(x,v-.36,.23,span,2.09,0);
  k.block(x,v-.36,.04,span,1,.22,green);
  k.block(x,v-.36,1.01,span,.55,.06,green);
  for(let i=0;i<=4;i++)k.block(s*(door+span*i/4),v-.36,.04,.28,.66,jamb,green);
  k.block(s*(a-1.21),0,2.72,.34,d-2.2,.3,green);
 }
 for(const [u,z,name] of serviceCounters){
  const s=Math.sign(u),face=s===1?3:1,bread=s<0;
  k.block(u,z,.05,9,41,.8,green);
  k.block(u,z,.85,9.18,41.3,.12,cream);
  k.block(u,z,1.46,9.2,41.42,.07,trim);
  k.tintedPane(u-s*4.56,z,.97,41,.49,face);
  k.block(u,z,2.85,8.8,41,1.31,green);
  k.label(u-s*4.54,z,3,21,1,line(k,name,null,'#fff8da',88),face);
  k.trim(()=>{
   for(let j=-3;j<=3;j++){
    k.block(u-s*4.58,z+j*5.8,.94,.23,.26,.57,chrome);
    for(const i of [-1,1])k.block(u-s*2.64,z+j*5.8+i*1.31,.99,2.74,2.21,
     .19+(j%2)*.06,bread?(i<0?0xd1883d:0xf1c879):(i<0?0xcc6955:0xf9d378));
   }
  });
 }
 k.trim(()=>{
  for(let j=-6;j<=6;j++){
   k.slab(j*8,0,.096,d-2,0xbfbba2,.056);
   k.slab(0,j*8,w-2,.096,0xbfbba2,.056);
  }
  for(const u of [-39,-20,0,20,39])for(const z of [-38,-12,14,40]){
   k.block(u,z,5.46,1.81,11,.12,chrome);
   const q=(x,t)=>[u+x,5.45,z+t];
   k.lightPanel(q(-.65,-5),q(.65,-5),q(.65,5),q(-.65,5),k.art.blank);
  }
 });
}
function market(k,{w,d,h}){
 const v=d/2,cream=0xd8d2bd,green=0x295751,red=0x812d26;
 const lettering=print(k,'white-gelsons',220,g=>{
  // Reuse the same contours as the extruded sign across from the mansion.
  g.scale(248/203,56/61);
  for(const loops of scriptContours){
   g.beginPath();
   for(const [a,...rest] of loops){
    g.moveTo(...a);for(const p of rest)g.lineTo(...p);g.closePath();
   }
   g.fillStyle='white';g.fill('evenodd');
  }
 });
 const bricks=print(k,'red-market-brick',143,g=>{
  g.fillStyle='#c88b76';g.fillRect(-4,-4,256,64);
  for(let j=-1;j<10;j++)for(let i=-1;i<17;i++){
   g.fillStyle=['#923e2d','#994632','#a65539','#95412f'][(j*i+4*i+64)%4];
   g.fillRect(i*16+(j%2)*8,j*6,15,5.38);
  }
 });
 const spelled=line(k,'G E L S O N ’ S',null,'#882523',186,'700');
 salesFloor(k,w,d,h,cream,green,lettering);
 k.block(0,0,h-.24,w+.58,d+.59,.24,white);
 for(const s of [-1,1]){
  const side=s===1?1:3,x=s*(w/2+.17);
  for(let j=-1;j<=1;j++)for(const y of [0,4.38])k.wall(x,j*35,y,35,1.83,bricks,side);
  k.block(x,0,1.83,1.01,d,2.55,chrome);
  k.label(x+s*.72,18,1.72,36,3.17,lettering,side,ink);
  k.label(x+s*.82,18.41,1.78,36,3.17,lettering,side);
  k.wall(s*40,v+.15,.01,36,2.34,bricks);
  hedge(k,s*40,v+3,28,4,.63);
  k.trim(()=>{for(let i=-5;i<=5;i++)k.block(x+s*.55,i*9.5,1.84,.14,.15,2.55,0x757d7c)});
 }
 k.label(-39,v+.28,3.74,27,2.12,lettering,0,ink);
 k.label(-39.26,v+.39,3.83,27,2.12,lettering);
 panel(k,-39,v+.49,2.65,27,1.08,line(k,'FRESH MARKET','#245034','#f5f4dd',153),0,green);
 k.label(13,v+.32,4.15,65,1.66,spelled);
 // The original green glass quarter barrel above the doors.
 const p=(u,i)=>[u,2.33+1.74*Math.sin(i*Math.PI/12),v+6.1*Math.cos(i*Math.PI/12)];
 for(let i=0;i<6;i++){
  k.quad(p(-27,i),p(27,i),p(27,i+1),p(-27,i+1),green);
  for(let j=-4;j<=4;j++)k.bar(p(j*6.7,i),p(j*6.7,i+1),.085,chrome);
 }
 k.block(0,v+6.03,2.18,54.46,.68,.21,chrome);
 for(const j of [-1,1])k.block(j*26.66,v+6,.05,.69,.73,2.25,chrome);
 k.block(37,v+18,.04,33,3.26,1.81,cream);
 k.block(37,v+18,.04,34,3.63,.22,red);
 k.label(37,v+19.78,.29,29,1.46,lettering,0,ink);
 // Van Nuys sweeps northeast of the cinema before meeting this facade.
 // Cut the parking apron on the same diagonal as the outer sidewalk.
 const apron=(x,z,y=.013)=>[x,y,z];
 k.quad(apron(-59,173),apron(34.5,79.5),apron(-59,79.5),null,asphalt,k.art.blank,true);
 k.quad(apron(-40,164),apron(-18,142),apron(-23,137),apron(-45,159),asphalt,k.art.blank,true);
 k.bar(apron(-15,126,.045),apron(30,81,.045),.086,chrome);
 k.slab(-30,82,45,6,0xc9b99d,.044);
 parkingRow(k,-30,96,4,marketStalls);
 parkingRow(k,-28,v+16.59,3,[[0,0xc2c1ba]]);
 palm(k,53,v+9,10.34,4);
}
export const vanNuysCorners={benz:keyes,best,gelsons:market};
