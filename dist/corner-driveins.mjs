import {ink,white,door,hedge,chrome} from './valley-fixtures.mjs';
import {signBands,signFace,type,oval,path} from './valley-signs.mjs';
import {panel,line,storefront} from './corner-kit.mjs';
import {diners,dinerPost,dinerSpan} from './corner-fixtures-plan.mjs';
import {jackPole,jackCabinet,tacoPole,tacoFascia,kentuckyPole,kentuckyFascia,bucketFace} from './drive-in-signs.mjs';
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
function dennys(g,w,h){
 g.scale(w/157,h/112);
 const p=[[3,29],[78,4],[154,29],[150,87],[78,107],[7,87]];
 path(g,p,'#ffda22','#962519',5);path(g,p,null,'#fff7d3',1.7);
 type(g,'Denny’s',78,56,42,138,'#b42022','italic 900','Georgia, serif');
 type(g,'RESTAURANTS',78,82,11,86,'#8a281f');
}
const logos={arches,king:buns,del:tacoPole,dennys,chicken:kentuckyPole,jack:jackPole};
const signWidth={arches:114,king:118,del:196,dennys:164,chicken:228,jack:124};
function chickenBucket(k,u,v,y,high,turn){
 // Two printed wraps meet along the sides. A real rim and taper keep
 // the bucket legible when passing the narrow edge of the lower sign.
 const bands=signBands(k,'fried-bucket',128,2,bucketFace),n=14;
 const r=4.08,R=5.04;
 const point=(j,t)=>{
  const a=turn+j*Math.PI/n,radius=r+(R-r)*t;
  return [u+radius*Math.sin(a),y+t*(high-y),v+radius*Math.cos(a)];
 };
 for(const [i,[l,b,h,t]] of bands.entries()){
  const step=(h-l)/n,low=.5-i/2;
  for(let j=-n/2;j<1.5*n;j++){
   const x=l+step*((j+n/2)%n);
   k.lightPanel(point(j,low),point(j+1,low),point(j+1,low+.5),point(j,low+.5),[x,b,x+step,t]);
  }
 }
 k.drum(u,v,y-.12,r+.04,r+.04,.13,0x743024,28);
 k.drum(u,v,high-.11,R+.15,R+.15,.11,white,28);
}
function mast(k,o,art){
 const {kind}=o,[u,v]=dinerPost(o),{high}=diners[kind],isArches=kind==='arches';
 const side=o.face==='W'||o.face==='E',width=dinerSpan(kind);
 const low=isArches?6.31:5.49,turn=Math.sign(u)*(side?.83:.58);
 const du=Math.cos(turn),dv=-Math.sin(turn);
 // The old Kentucky Fried Chicken sign hangs from twin steel uprights.
 const chicken=kind==='chicken',top=chicken?8.97:high;
 if(chicken)chickenBucket(k,u-5.1*du,v-5.1*dv,top,high,turn+.49);
 for(const offset of chicken?[-6.3,6.3]:[0]){
  const x=u+du*offset,z=v+dv*offset;
  k.block(x,z,.1,1.33,1.33,low+.28,isArches?red:ink);
  k.block(x,z,0,2.27,2.27,.58,chrome);
 }
 for(const j of [-1,1]){
  const x=u-j*.44*dv,z=v+j*.44*du,dir=j>0?0:2;
  art(x,z,low,width,top-low,dir,turn);
 }
 if(kind==='del'||chicken){
  const tint=chicken?0x9a2923:0x006c92,lip=chicken?.28:0;
  for(const s of [-1,1])k.wall(u+s*du*width/2,v+s*dv*width/2,low+lip,.88,top-low-2*lip,undefined,s>0?1:3,tint,turn);
  for(const height of [low,top]){
   const p=(j,s)=>[u+du*j-dv*s,height,v+dv*j+du*s];
   const a=width/2-lip/.31;
   k.quad(p(-a,.44),p(a,.44),p(a,-.44),p(-a,-.44),tint);
  }
 }
 if(kind==='jack'){
  // Extrude the rounded square along the sign's normal, following its tilt.
  const point=(i,depth)=>{
   const a=Math.floor(i/4)*Math.PI/2,b=a+(i%4)*Math.PI/6;
   const x=.336*(Math.cos(a)-Math.sin(a))+.055*Math.cos(b);
   const y=.336*(Math.sin(a)+Math.cos(a))+.055*Math.sin(b);
   const j=(.946*x-.325*y)*width;
   return [u+du*j-dv*depth,(low+top)/2+(.325*x+.946*y)*(top-low),v+dv*j+du*depth];
  };
  for(let i=0;i<16;i++)k.quad(point(i,.44),point(i+1,.44),point(i+1,-.44),point(i,-.44),0xb51e29);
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
 const v=d/2,blue=0x007ca9;
 k.block(0,0,.02,w,d,3.89,bone);
 k.block(0,0,.04,w+.46,d+.46,.65,0xc45639);
 storefront(k,w-9,v,0x173b4b,2.56,0,7.2);
 // Wrap the low clay-tile roof in three colors and a diamond frieze.
 k.block(0,0,2.72,w+4,d+4,.31,blue);
 k.block(0,0,3.03,w+4,d+4,.59,bone);
 k.block(0,0,3.62,w+4,d+4,.25,red);
 k.hip(0,0,3.87,w+3,d+3,h-3.87,0x995035,.74);
 for(const i of [-1,1]){
  const face=i>0?1:3;
  k.wall(i*(w/2+.31),3,.78,d-13,1.71,k.art.pane('cafe',1,5),face);
  k.block(i*18,v+1,.05,1.34,2.5,2.69,bone);
  art(i*(w/2+2.16),0,2.34,16.68,3.14,face);
  for(let j=0;j<5;j++){
   const x=i*(20+j*3.32),z=v+2.09;
   k.quad([x-1.63,3.32,z],[x,3.036,z],[x+1.63,3.32,z],[x,3.612,z],j%2?red:0xf6b42d);
  }
  for(const u of [i*14,i*31]){
   k.bar([u,3.26,v+1],[u,4.74,v+1],.08,chrome);
   k.drum(u,v+1,4.52,.72,.72,.25,0xff9207,8,1.6);
   k.drum(u,v+1,4.77,1.15,1.15,.31,0xffb415,8,.44);
  }
 }
 signFace(k,'del-taco-strip',252,1,tacoFascia)(0,v+2.27,2.4,38,1.94);
}
function chickenShop(k,{w,d,h},art){
 const v=d/2;
 k.block(0,0,.02,w,d,h,bone,null,null,0xa39080);
 k.block(0,0,.04,w+.33,d+.34,.8,0x9d4c36);
 for(const s of [-1,1]){
  k.wall(s*(w*.5+.19),6,.89,d*.56,2.16,k.art.pane('store'),s>0?1:3);
  art(s*(w*.5+.42),-20,1.43,16.9,2.96,s>0?1:3);
 }
 storefront(k,w-21,v,0x502b24,2.87,0,10);
 for(let j=0;j<29;j++){
  const u=w*(j/29-.5);
  k.quad([u,2.94,v+3.45],[u+w/29,2.94,v+3.45],[u+w/29,3.78,v],[u,3.78,v],j%2?bone:red);
  k.wall(u+w/58,v+3.46,2.72,w/29,.23,undefined,0,j%2?bone:red);
 }
 k.block(0,0,5.24,w+.63,d+.65,.22,red);
 for(const s of [-1,1])for(const y of [4.21,4.59])k.block(s*35,v+.13,y,25,.45,.11,red);
 signFace(k,'fried-fascia',256,1,kentuckyFascia)(0,v+.13,3.82,39,1.36);
}
function jackShop(k,{w,d,h}){
 const v=d/2,tile=0x593f36,trim=0x412d27;
 const face=signFace(k,'jack-wall',118,2,jackCabinet);
 k.block(0,0,.01,w,d,3.46,0xf3e7d2);
 k.block(0,0,.05,w+.38,d+.38,.59,0x754039);
 storefront(k,w-13,v,trim,2.82,13,8.5);
 for(const s of [-1,1]){
  k.wall(s*(w/2+.25),5,.74,d-25,2.02,k.art.pane('cafe',1,7),s>0?1:3);
  for(const x of [s*21,s*34])k.block(x,v+.84,.01,1.7,2.19,3,0xf3e7d2);
 }
 k.block(0,0,2.64,w+1.92,d+1.92,.21,red);
 mansard(k,w+5,d+5,h,3.13,trim,tile,5.5);
 k.trim(()=>{
  // Shingle courses wrap around all four sloping faces.
  for(let i=1;i<9;i++){
   const t=i/9,y=3.13+(h-3.13)*t;
   for(const s of [-1,1]){
    k.wall(0,s*(v+2.57-5.5*t),y,w+5-11*t,.03,undefined,s>0?0:2,trim);
    k.wall(s*(w/2+2.57-5.5*t),0,y,d+5-11*t,.03,undefined,s>0?1:3,trim);
   }
  }
 });
 for(const [x,z,dir] of [[0,v+2.48,0],[w/2+2.48,7,1],[-w/2-2.48,7,3]]){
  k.block(x,z,3.04,dir?1.6:12,dir?12:1.6,3.72,white);
  face(x+(dir===1?.93:dir===3?-.93:0),z+(dir?0:.93),3.12,11.53,3.57,dir);
 }
 for(const s of [-1,1]){
  hedge(k,s*26,v+6,19,3,.74);
  for(let j=0;j<4;j++)k.slab(s*(10+9*j),v+15,.36,14,white,.042);
 }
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
const houses={arches:archShop,king:kingShop,del:delShop,chicken:chickenShop,dennys:breakfast,jack:jackShop};
function diner(k,o){
 const art=signFace(k,'restaurant-'+o.kind,signWidth[o.kind],2,logos[o.kind]);
 houses[o.kind](k,o,art);
 mast(k,o,art);
}
export const restaurantCorners=Object.fromEntries(Object.keys(houses).map(key=>[key,diner]));
