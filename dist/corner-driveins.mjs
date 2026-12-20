import {ink,white,door,hedge,chrome} from './valley-fixtures.mjs';
import {signFace,type,oval,path} from './valley-signs.mjs';
import {panel,line,print,storefront} from './corner-kit.mjs';
import {diners,dinerPost} from './corner-fixtures-plan.mjs';
const bone=0xfff6da,red=0xc72119,gold=0xffc513,cream='#fff7de';

function arches(g,w,h){
 g.scale(w/100,h/90);
 path(g,[[0,89],[1,42,10,2,28,2],[38,2,45,11,50,30],
  [55,11,62,2,72,2],[90,2,99,42,100,89],[86,89],
  [86,42,79,11,71,11],[63,11,57,47,57,82],[43,82],
  [43,47,37,11,29,11],[21,11,14,42,14,89]],'#ffcf08','#b47706',1.15);
}
function buns(g,w,h){
 // The 1969–98 mark uses the two bun halves without the later blue crescent.
 g.translate(w/2,h/2);g.scale(w/108,h/108);
 oval(g,0,0,52,52,'#fffcde','#562e1d',2);
 path(g,[[-39,-18],[-35,-55,35,-55,39,-18]],'#ffad12');
 path(g,[[-39,19],[39,19],[35,55,-35,55,-39,19]],'#ffad12');
 const red='#d7241b';
 for(const [i,s] of ['BURGER','KING'].entries()){
  g.font='900 '+(i?22:21)+'px Arial';g.textAlign='center';g.textBaseline='middle';
  g.lineWidth=.83;g.strokeStyle=red;g.fillStyle=red;
  g.strokeText(s,0,i?9:-8,86);g.fillText(s,0,i?9:-8,86);
 }
}
function sun(g,w,h){
 g.scale(w/152,h/112);
 path(g,[[3,77],[65,2],[150,76],[150,108],[3,108]],'#faf6dc','#bc291c',3);
 oval(g,72,45,26,24,'#f5ad08');
 path(g,[[22,55],[59,34],[94,50],[112,29],[141,63],[22,63]],'#04734b');
 g.fillStyle='#fffce8';g.fillRect(3,57,146,48);
 type(g,'DEL TACO',76,77,37,143,'#c61e20','italic 900');
 g.fillStyle='#f7970a';g.fillRect(4,96,144,8);
}
function dennys(g,w,h){
 g.scale(w/157,h/112);
 const p=[[3,29],[78,4],[154,29],[150,87],[78,107],[7,87]];
 path(g,p,'#ffda22','#962519',5);path(g,p,null,'#fff7d3',1.7);
 type(g,'Denny’s',78,56,42,138,'#b42022','italic 900','Georgia, serif');
 type(g,'RESTAURANTS',78,82,11,86,'#8a281f');
}
function bucket(g,w,h){
 g.scale(w/115,h/112);
 path(g,[[4,8],[111,8],[98,102],[57,111,17,102]],'#fffae8','#781d1b',1.7);
 for(let j=0;j<7;j++){
  const x=7+j*15.2,b=18+j*11.8;
  path(g,[[x,9],[x+8,9],[b+6,102],[b,102]],'#d32421');
 }
 oval(g,57.5,8,54,5.5,'#fffbef','#bb291e',1.8);
 path(g,[[10,26],[105,26],[99,75],[15,75]],'#fffcec','#ba221c',1.44);
 type(g,'KFC',57,46,34,79,'#292224','italic 900','Georgia,serif');
 type(g,'FRIED CHICKEN',57,66,12,79,'#a01a11');
}
const logos={arches,king:buns,del:sun,dennys,chicken:bucket};
const signWidth={arches:114,king:118,del:161,dennys:164,chicken:121};
function mast(k,o,art){
 const {kind}=o,[u,v]=dinerPost(o),{high}=diners[kind],isArches=kind==='arches',isDenny=kind==='dennys';
 const side=o.face==='W'||o.face==='E',width=isDenny||kind==='del'?17.58:13.8;
 const low=isArches?6.31:5.49;
 k.block(u,v,.1,1.33,1.33,low+.28,isArches?red:ink);
 k.block(u,v,0,2.27,2.27,.58,chrome);
 for(const j of [-1,1]){
  // Two individually printed faces, set at a slight angle to the building.
  const turn=(u<0?-1:1)*(side?.83:.58),dir=j>0?0:2;
  art(u+j*.44*Math.sin(turn),v+j*.44*Math.cos(turn),low,width,high-low,dir,turn);
 }
 if(isArches){
  k.block(u,v,5.26,15.8,1.52,1.31,red);
  for(const i of [1,-1])k.label(u,v+i*.85,5.39,15.56,1.07,line(k,'McDonald’s',null,cream,144),i>0?0:2);
 }
}
// Four slanted faces, a small flat roof and a visible seam at each corner.
function mansard(k,w,d,h,base,trim,color,rake=6){
 const w2=w-2*rake,d2=d-2*rake;
 k.block(0,0,base-.12,w,d,.24,trim);
 for(const s of [-1,1]){
  k.quad([-w*s/2,base,d*s/2],[w*s/2,base,d*s/2],[w2*s/2,h,d2*s/2],[-w2*s/2,h,d2*s/2],color,k.art.blank,true);
  k.quad([w*s/2,base,d*s/2],[w*s/2,base,-d*s/2],[w2*s/2,h,-d2*s/2],[w2*s/2,h,d2*s/2],color,k.art.blank,true);
 }
 k.block(0,0,h-.12,w2+.42,d2+.42,.12,trim,null,null,0x959797);
}
function archShop(k,o,art){
 const {w,d,h}=o,z=d/2;
 k.block(0,0,.01,w,d,3.35,0x9a4931);
 storefront(k,w-10,z,0x502a27,2.82,-w*.19,8);
 for(const i of [-1,1])k.wall(i*(w/2+.11),2,.73,d*.62,1.96,k.art.pane('cafe',1,5),i>0?1:3);
 mansard(k,w+5,d+5,h,3.07,0xffe1a9,0xbd2d26,4);
 k.trim(()=>{
  for(const s of [-1,1]){
   for(let i=-3;i<=3;i++)k.bar([i*.125*(w+5),3.08,s*(z+2.58)],[i*.125*(w-3),h+.02,s*(z-1.45)],.143,gold);
   for(let i=-2;i<=2;i++)k.bar([s*(w/2+2.6),3.08,i*d*.2],[s*(w/2-1.43),h+.02,i*(d-5)*.2],.145,gold);
  }
 });
 panel(k,2,z+2.86,3.19,w*.53,1.42,line(k,'McDonald’s','#b31e1d',cream,169),0,red);
 for(const s of [-1,1])art(s*(w/2+2.68),3,3.11,7.7,1.92,s>0?1:3);
}
function kingShop(k,{w,d,h},art){
 const v=d/2;
 k.block(0,0,.02,w,d,3.28,0xc8875e);
 storefront(k,w-7,v,0x5c3926,2.59,6.2,8);
 mansard(k,w+4,d+4,h,2.99,0x643621,0xa45628,6.5);
 k.block(0,0,2.62,w+4.1,d+4.1,.25,0xe8871a);
 k.block(0,0,2.78,w+4.18,d+4.18,.18,0xb72b14);
 for(const s of [-1,1]){
  k.wall(s*(w*.5+.12),3,.47,d*.68,1.96,k.art.pane('cafe'),s===1?1:3);
  art(s*(w/2+2.19),3,2.39,10.86,3.33,s===1?1:3);
 }
 panel(k,0,v+2.34,3.16,31.67,1.55,line(k,'BURGER KING','#5a2d20','#ffebbc',155),0,0x5a2d20);
}
function delShop(k,{w,d,h},art){
 const v=d/2;
 k.block(0,0,.02,w,d,3.92,bone);
 k.block(0,0,.04,w+.46,d+.46,.65,0xbc5524);
 storefront(k,w-9,v,0x11573b,2.46,0,7.2);
 k.block(0,0,3.19,w+4,d+4,.61,0xd83121);
 k.hip(0,0,3.8,w+5,d+5,h-3.8,0xbc5a30,.78);
 for(const i of [-1,1]){
  k.block(i*20,v+1.22,2.79,17,3.4,.41,0xf19016);
  k.block(i*12,v+1,.05,1.4,2.9,3.28,bone);
 }
 art(0,v+2.95,2.78,21.65,3.66);
}
function chickenShop(k,{w,d,h},art){
 const v=d/2;
 k.block(0,0,.02,w,d,h,bone,null,null,0xa39080);
 k.block(0,0,.04,w+.33,d+.34,.8,0x9d4c36);
 for(const s of [-1,1]){
  k.wall(s*(w*.5+.19),6,.89,d*.56,2.16,k.art.pane('store'),s>0?1:3);
  art(s*(w*.5+.42),-14,1.63,10,2.99,s>0?1:3);
 }
 storefront(k,w-21,v,0x502b24,2.87,0,10);
 for(let j=0;j<29;j++){
  const u=w*(j/29-.5);
  k.quad([u,2.94,v+3.45],[u+w/29,2.94,v+3.45],[u+w/29,3.78,v],[u,3.78,v],j%2?bone:red);
 }
 k.block(0,0,5.24,w+.63,d+.65,.22,red);
 k.label(0,v+.13,3.86,75,1.32,line(k,'Kentucky Fried Chicken',null,'#b52222',254,'italic bold','Georgia,serif'));
}
function breakfast(k,{w,d},art){
 const v=d/2,copper=0xa64b2b;
 k.block(0,-4,0,w,d-8,4.45,0xb48256);
 k.block(0,v-4,0,w-2,8,3.16,bone);
 storefront(k,w-8,v,0x465549,2.88,4,10);
 for(const i of [-1,1]){
  k.wall(i*(w/2+.1),-4,.53,d*.67,2.27,k.art.pane('cafe',1,8),i>0?1:3);
  k.block(i*28,v+.83,.03,2.59,1.78,3.13,copper);
  hedge(k,i*37,v+4.81,24,5,.67);
 }
 mansard(k,w+5,d+6,5.21,3.15,copper,0x397166,6);
 k.block(0,v+1.03,.01,23,4.32,4.54,copper);
 door(k,0,v+3.45,12.2);
 art(0,v+3.58,3.03,19.7,3.39);
}
const houses={arches:archShop,king:kingShop,del:delShop,chicken:chickenShop,dennys:breakfast};
function diner(k,o){
 const art=signFace(k,'restaurant-'+o.kind,signWidth[o.kind],2,logos[o.kind]);
 houses[o.kind](k,o,art);
 mast(k,o,art);
}
export const restaurantCorners=Object.fromEntries(Object.keys(houses).map(key=>[key,diner]));
