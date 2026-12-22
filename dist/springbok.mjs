// Burbank stand-in for the Victory Boulevard pub. The pole brackets, flags,
// gold-edged verandah and screened patio are the parts visible from the road.
import {signFace,path,type,oval} from './valley-signs.mjs';
import {print} from './corner-kit.mjs';
import {chrome,door,white} from './valley-fixtures.mjs';
const green=0x17553f,deep=0x11372e,gold=0xeaa325;
function crest(k){
 return signFace(k,'springbok',232,2,(g,w,h)=>{
  g.scale(w/224,h/112);
  g.fillStyle='#252832';g.fillRect(-4,-4,232,120);
  g.fillStyle='#e88b24';g.fillRect(-4,58,232,32);
  g.fillStyle='#fff9e9';for(const y of [56,89])g.fillRect(-4,y,232,2);
  for(const [x,y] of [[114,33],[112,31]])type(g,'Springbok',x,y,47,192,x===112?'#fffcef':'#101523');
  for(const [x,y] of [[113,78],[112,76]])type(g,'Bar & Grill',x,y,29,130,x===112?'#fffaf0':'#803017');
  for(const s of [-1,1]){
   // White blaze, dark eye stripe, lyre-shaped horns.
   g.save();g.translate(112+s*87,78);g.scale(s,1);
   for(const n of [-1,1]){
    g.save();g.scale(n,1);
    path(g,[[4,-10],[16,-25,7,-29,6,-38]],null,'#f6e4c4',2,false);
    path(g,[[5,-9],[19,-17],[14,-7],[7,-4]],'#e1a268','#f8e6cd',1);
    g.restore();
   }
   path(g,[[-8,-10],[0,-15],[9,-10],[5,1],[0,20],[-5,12]],'#b74b27','#fcf3e0',2);
   path(g,[[-3,-11],[2,-11],[1,-4],[4,7],[-1,13],[-3,4]],'#fffceb');
   oval(g,-5,-5,2,2,'#1a1917');oval(g,5,-5,2,2,'#1a1917');
   g.restore();
  }
  type(g,'SOUTH  AFRICA',112,102,11,84,'#f3eace');
 });
}
function colours(k,n){
 return print(k,'springbok-flag-'+n,69,g=>{
  g.scale(248/88,56/54);
  const box=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
  const red='#bd2030',navy='#172e62',ivory='#fffef2';
  box(-4,-4,96,62,ivory);
  if(n===0){
   box(-4,-4,96,31,red);box(-4,27,96,31,navy);
   path(g,[[-4,-9],[12,-3],[43,16],[92,16],[92,38],[43,38],[12,57],[-4,57]],ivory);
   path(g,[[-4,-6],[45,20],[92,20],[92,34],[45,34],[-4,60]],'#008255');
   path(g,[[-2,6],[31,27],[-2,48]],'#fbb51a');
   path(g,[[-2,11],[23,27],[-2,43]],'#17181b');
  }else if(n===1){
   for(let i=0;i<13;i+=2)box(-4,i*54/13,96,54/13,red);
   box(-4,-4,41,33,navy);
   for(let i=0;i<5;i++)for(let j=0;j<6;j++)box(2+6*j,3+i*5,2,2,ivory);
  }else{
   box(-4,-4,96,62,navy);
   for(const [c,t] of [[ivory,10],[red,4]])for(const i of [-1,1])
    path(g,[[-5,27-30*i],[93,27+30*i]],null,c,t,false);
   for(const [c,t] of [[ivory,16],[red,9]]){box(-4,27-t/2,96,t,c);box(44-t/2,-4,t,62,c)}
  }
 });
}
function pennant(k,u,v,n){
 const mat=colours(k,n),f=[0,.29,.6,.81,1],A=[0,.17,-.1,.08,-.18];
 k.bar([u,4.22,v],[u+3,6.62,v+1],.062,chrome);
 const at=(j,y)=>[u+3+7.9*f[j]-(1-y)*1.8,5.29+1.39*y-.42*f[j]+A[j]*.47,v+1+3*A[j]];
 for(let j=0;j<4;j++){
  const dx=mat[2]-mat[0];
  k.quad(at(j,0),at(j+1,0),at(j+1,1),at(j,1),white,[mat[0]+dx*f[j],mat[1],mat[0]+dx*f[j+1],mat[3]]);
 }
}
export function springbok(k,{w,d}){
 const a=w/2,v=d/2;
 k.block(0,0,.03,w,d,4.09,0xd6b790,null,null,0xb5ac98);
 k.block(0,-4,4.12,w-8,45,.46,0xb4987a);
 k.block(12,-5,4.58,28,16,.76,0x999589);
 k.wall(0,v+.15,.15,w-2,3.65,k.art.pane('cafe',1,16),0,0x899e85);
 door(k,5,v+.32,9,2.84);
 k.block(0,v+3,3.3,w+1,10,1.04,deep);
 for(const [y,h,c] of [[3.2,.35,gold],[3.55,.66,green],[4.21,.07,deep],[4.28,.22,green]])
  k.wall(0,v+8.15,y,w+1,h,undefined,0,c);
 for(const j of [-42,-21,0,21,42]){
  k.bar([j,3.54,v+8.1],[j,3.76,v+9.4],.056,chrome);
  k.drum(j,v+9.4,3.57,.8,.8,.19,white,6,.52);
 }
 crest(k)(0,v+8.45,2.96,36,1.8);
 for(const [i,n] of [0,2,0,1,2,0].entries())pennant(k,-41+i*14.4,v+7,n);
 // Patio screens have a walkable gap aligned to the entrance.
 for(const [x,width] of [[-22.5,45],[27.5,35]]){
  k.block(x,v+11,.05,width,1.7,.63,green);
  k.wall(x,v+11,.68,width,.92,k.art.pane('store',1,6),0,0x718869);
  k.block(x,v+11,1.59,width,1.8,.085,gold);
  for(const s of [-1,1])k.block(x+s*(width/2-.42),v+11,.02,.89,1.67,1.65,deep);
  for(let j=0;j<8;j++){
   const u=x+width*.46*Math.sin(j*1.73+x);
   k.drum(u,v+12.23,.04,3,1.65,1.3+.64*Math.sin(j*2.42),j%2?0x37632a:0x637531,5,.31);
  }
 }
 for(const [x,c] of [[-38,0xe1c993],[-26,0x992d2c],[24,0xca3321],[32,0x2560a6],[39,0x202736]]){
  k.bar([x,0,v+8],[x,2.97,v+8],.086,deep);
  k.drum(x,v+8,1.14,2.5,2.5,1.76,c,7,.08);
  k.drum(x,v+8,1.6,2,2,.082,deep,7);
 }
 for(const s of [-1,1]){
  k.block(s*(a-1),v+5,.03,2.5,10,3.29,green);
  k.block(s*(a-3),v+10,.05,5,3.6,1.62,deep);
 }
}
