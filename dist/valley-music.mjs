import {musicShopPlan as plan} from './valley-additions-plan.mjs';
import {cabinet,oval,path,signFace,type} from './valley-signs.mjs';
import {cream,ink,white,chrome} from './valley-fixtures.mjs';

const walnut=0x6e412b,brass=0xc78439,blue=0x183c58,ivory=0xeadbc1;
const woods=[0xe69b40,0xf8cd83,0xa64321,0x382b29,0xc37a32,0xe6d6aa,0xba4520];

// The sign projects over Ventura perpendicular to the storefront. Keep
// its sloping edge on the outside and draw the tubes in reading order.
function blade(k,x,z){
 for(const s of [-1,1]){
  const art=signFace(k,'baxter-blade'+s,144,3,(g,w,h)=>{
   const flip=u=>s>0?u:w-u;
   g.save();
   if(s<0){g.translate(w,0);g.scale(-1,1)}
   const flag=[[7,4],[36,4],[39,19],[108,19],[151,28,134,62,119,67],
    [46,67],[63,163],[28,163],[4,9]];
   path(g,flag,'#ddd7b8','#272834',5);
   path(g,flag,null,'#fff1af',1.5);
   path(g,[[39,19],[46,67]],null,'#42383b',1.7,false);
   for(let i=0;i<14;i++)oval(g,4+i*1.69,10+11*i,1.3,1.3,'#fff2ad');
   for(let i=0;i<8;i++)oval(g,51+8.4*i,69,1.36,1.36,'#ffe4a1');
   g.restore();
   for(const [line,y] of [['Baxter',33],['Northup',55]]){
    type(g,line,flip(87),y,21,79,'#352f36','bold');
    type(g,line,flip(87),y,18,76,'#aa402d','bold');
   }
   for(const [i,c] of ['M','U','S','I','C','CO.'].entries()){
    const px=flip(21+i*4.28),py=20+i*25.8;
    g.save();g.translate(px,py);g.transform(1,0,s*.15,1,0,0);
    g.font='900 '+(i<5?27:16)+'px Arial';
    g.textAlign='center';g.textBaseline='middle';
    g.strokeStyle='#262635';g.lineWidth=4;g.strokeText(c,0,0,24);
    g.fillStyle='#ffe8a5';g.fillText(c,0,0,24);
    g.strokeStyle='#912b24';g.lineWidth=1.1;g.strokeText(c,0,0,24);
    g.restore();
   }
  });
  art(x+s*.49,z,3.45,15.6,5.75,s>0?1:3);
 }
 for(const [y,v] of [[3.68,2.9],[5.1,3.5],[7.55,.1]]){
  k.bar([x,y,z+v],[x,Math.min(y,6.42),z-10],.102,ink);
 }
 k.bar([x,6.88,z+3.77],[x,3.66,z-8],.116,ink);
 k.bar([x,3.69,z+3.05],[x,9.01,z+5.81],.22,ink);
}

// Instruments in metres. Two shaped bouts and a waist taper to the
// sound board. The front display and side wall use the same local axes.
function guitar(k,x,z,y,i,front=false){
 const color=woods[i%woods.length],t=(u,h,d=0)=>front?[x+u/.31,y+h,z+d/.31]:[x-d/.31,y+h,z+u/.31];
 const rows=[[0,.055],[.04,.14],[.125,.193],[.205,.167],[.27,.114],[.35,.149],[.421,.144],[.481,.087],[.49,.052]];
 for(let j=1;j<rows.length;j++){
  const [a,r]=rows[j-1],[b,s]=rows[j];
  k.quad(t(-r,a),t(r,a),t(s,b),t(-s,b),color);
  for(const side of [-1,1])k.quad(t(side*r,a),t(side*r,a,-.088),t(side*s,b,-.088),t(side*s,b),walnut);
 }
 const disk=j=>t(.052*Math.cos(j*Math.PI/4),.327+.052*Math.sin(j*Math.PI/4),.004);
 for(let j=1;j<=6;j++)k.quad(disk(0),disk(j),disk(j+1),null,0x291f20);
 k.bar(t(0,.431),t(0,.916),.058,0x433026);
 k.bar(t(0,.896,-.01),t(.009,.995,-.02),.076,walnut);
 k.bar(t(-.061,.158),t(.061,.158),.024,ink);
 k.trim(()=>{
  for(let j=0;j<6;j++)k.bar(t(-.031,.51+j*.053,.033),t(.031,.51+j*.053,.033),.006,chrome);
  for(const s of [-1,1])k.bar(t(.016*s,.16,.012),t(.016*s,.89,.034),.003,cream);
  k.bar(t(-.058,.953),t(.058,.953),.017,chrome);
 });
}

function horns(k){
 // Polished trumpets on the burgundy back wall.
 const art=k.art.tile('baxter-horns',g=>{
  g.fillStyle='#64202c';g.fillRect(0,0,256,64);
  for(let i=0;i<7;i++){
   const x=9+34.54*i;
   const tube=[[x+5,54],[x+5,14],[x+5,3,x+17,7],[x+20,8,x+20,14],
    [x+20,31],[x+20,39,x+11,39],[x+8,38,x+8,31],[x+8,19],
    [x+9,14,x+14,16],[x+15,17,x+15,47]];
   for(const [color,size] of [['#924421',3.21],['#f9be52',2.04],['#ffffda',.58]])
    path(g,tube,null,color,size,false);
   path(g,[[x+14,41],[x+14,51,x+8,55],[x+28,55],[x+16,51,x+16,41]],'#ecc458','#ffe3a3',1);
   oval(g,x+18,55,10,1.48,'#9a6334','#fffacd',.98);
   oval(g,x+5,53,2,1.5,'#f3d496');
   for(let j=0;j<3;j++){
    const y=22+j*5.12;path(g,[[x+4,y],[x+25,y]],null,'#eeca87',1.63,false);
    oval(g,x+25,y,1.13,1.92,'#ffffda');
   }
  }
 },218);
 k.block(-7,-4.56,.64,26,.95,2.34,walnut);
 for(let i=0;i<2;i++)k.label(-7,-4.02,.76+1.04*i,25,1.02,art);
 k.label(-7,-4,2.95,16,.32,k.art.sign('BAND  INSTRUMENTS','#573423','#fff1bb','serif'));
}

function displays(k){
 for(const [x,z,w,d,h] of [plan.counter,plan.wallCase,plan.amp,plan.scores]){
  k.shadow(x,z,w+8,d+7);
  k.block(x,z,.04,w,d,h-.078,walnut);
  k.block(x,z,h-.038,w+.17,d+.22,.038,ivory);
 }
 const [x,z,w,d,h]=plan.counter;
 k.block(x,z,.14,w+.08,d+.14,.79,0x90aca9);
 for(let j=0;j<5;j++)k.block(x,z+(j-2)*6.6,.13,w+.23,.23,.82,chrome);
 // Small boxed reeds and mouthpieces behind the glass.
 for(let j=0;j<2;j++)for(let i=0;i<14;i++){
  const tint=[0x6f5948,0x3c5373,0x606050,0xc48e68,0xa36033][(j+i*7)%5];
  k.block(x+w/2+.058,z-11.91+i*1.84,.19+j*.36,.08,1.26,.24,tint);
  k.wall(x+w/2+.14,z-11.91+i*1.84,.27+j*.36,.84,.067,undefined,1,cream);
 }
 k.block(x,10,h,2.24,2.31,.22,0xbfb8a9);
 k.block(x-.51,10,h+.21,1.68,1.75,.32,ink);
 k.block(x,10,h+.22,2.17,1.67,.06,0x7b7972);
 k.label(x,z+d/2+.13,.41,5.48,.37,k.art.sign('REPAIRS','#422f25','#fff4c3'));
 const [u,v,sw,sd]=plan.scores;
 k.block(u,v,.99,.22,sd,.38,walnut);
 for(let j=0;j<6;j++){
  const t=v+(j-2.5)*3.34;
  k.block(u,t,.996,sw,.23,.21,walnut);
  for(const s of [-1,1]){
   const p=(i,end,high)=>[u+s*(high?.71+i*.7:1.21+i*.68),.993+(high?.32:0),t+end*1.22+1.68];
   for(let i=0;i<3;i++){
    const tint=[0xffe9cb,0xeee3a3,0x7c9b98,0xc56438,0xcccadd,0xd5ad76][(j+i+s+6)%6];
    k.quad(p(i,-1,false),p(i,-1,true),p(i,1,true),p(i,1,false),tint);
   }
  }
 }
 k.label(u,v+sd/2+.2,.34,5.73,.43,k.art.sign('SHEET MUSIC','#693f27','#ffe2bf'));
 horns(k);
 k.label(15,-4.8,2.45,16.5,.44,k.art.sign('MUSIC LESSONS','#293a48','#ffe0a8'));
 k.wall(15,-4.79,.06,6.8,2.34,k.art.pane('door',1,1));
 // Blue guitar wall over tweed and black amplifiers.
 k.block(26.26,16.5,.64,.84,41,2.65,blue);
 for(let j=0;j<2;j++){
  k.bar([25.44,1.59+1.21*j,-3],[25.44,1.59+1.21*j,36],.061,cream);
  for(let i=0;i<11;i++)guitar(k,25.27,-1.91+i*3.59,.72+1.21*j,i+4*j);
 }
 for(let i=0;i<9;i++){
  const t=.5+i*4.13;
  k.block(24.03,t,.094,2.66,3.96,.43,i%3===1?0xc99a62:ink);
  k.block(22.64,t,.105,.22,3.63,.31,i%3===1?0x725834:0x51555a);
  k.block(22.64,t,.44,.23,3.71,.063,chrome);
 }
 // Wood-flanked rental counter on the opposite side of the room.
 k.wall(-26.57,17,1.12,39,1.84,k.art.pane('store',2,12),1);
 k.label(-26.45,17,2.96,22,.38,k.art.sign('RENTALS  •  SERVICE','#733026','#f6dea4'),1);
}

export function musicShop(k,{w,d,h}){
 const z=d/2,wall=0xe4ceb5;
 // Keep the Ventura sidewalk outside and the shop floor inside clear.
 k.slab(0,z+4,w+7,12,0xcebea9,.03);
 k.slab(0,22,w,54,0xb38e6b,.032);
 k.trim(()=>{
  for(let i=-15;i<16;i++){
   const x=i*1.73;
   k.slab(x,22,1.71,54,[0xaf8a69,0xae8968,0xb38e6b,0xaa8464][(i+15)%4],.036);
   for(let j=0;j<3;j++)k.slab(x,1+5*((i+15)%3)+j*16,1.71,.029,0x936443,.043);
  }
  for(let j=0;j<12;j++)k.block(0,-3+j*4.58,3.501,54,.057,.019,0xa0927e);
  for(let i=-6;i<=6;i++)k.block(i*4.2,22,3.503,.057,54,.017,0x948771);
 });
 for(const [u,v,a,b] of [plan.rear,...plan.sides])k.block(u,v,0,a,b,h,wall);
 k.block(0,0,plan.ceiling,w,d,h-plan.ceiling,wall);
 k.block(0,0,h-.14,w+.69,d+.64,.14,ivory);
 k.wall(0,z+.14,5.44,52,.93,k.art.pane('office',1,11));
 for(const s of [-1,1]){
  k.wall(s*(w/2+.08),1,5.44,81,.93,k.art.pane('office',1,13),s>0?1:3);
  k.block(s*26,z-.59,0,3.48,1.34,plan.ceiling,wall);
  k.block(s*15.6,z-.92,.023,22.2,1.9,.58,ivory);
  k.block(s*15.6,z-2.64,.49,22.2,4.81,.12,walnut);
  k.block(s*15.6,z-5,.59,22.2,.28,1.48,s<0?0x96352f:blue);
  k.bar([s*4.5,1.71,z-3.41],[s*26,1.71,z-3.41],.042,cream);
  k.label(s*15.6,z-5.24,1.33,16,.46,k.art.sign(s<0?'RENTALS':'REPAIRS','#f2deaa','#733025'),2);
  k.block(s*15.6,z-5.32,.16,22.2,.3,.54,walnut);
  for(let j=0;j<=4;j++){
   const u=s*(plan.door+5.36*j);
   k.block(u,z-.22,.05,.28,.39,3.43,chrome);
   if(j<4)guitar(k,u+s*2.68,z-2.9,.74,j+(s>0?1:4),true);
  }
  k.block(s*15.6,z-.21,2.54,22,.48,.081,chrome);
  k.label(s*15.6,z+.15,2.65,19,.46,k.art.sign(s>0?'SALES   •   LESSONS':'BAND   •   ORCHESTRA','#193446','#fff1cb'));
  // Hinged double doors stand open alongside the display windows.
  const u=s*plan.door;
  for(const a of [z-5,z])k.block(u,a,.046,.24,.23,2.52,chrome);
  for(const y of [.08,1.02,2.47])k.block(u,z-2.5,y,.26,5.26,.067,chrome);
  k.bar([u-s*.46,.89,z-.9],[u-s*.46,1.22,z-.9],.056,ink);
  k.block(u,z-2.5,1.08,.14,3.46,.81,s<0?0x96352f:0xffedc8);
  for(const u of [-19,-6,6,19]){
   const t=s>0?25:4;
   k.lightPanel([u-1.8,3.49,t-1],[u+1.8,3.49,t-1],[u+1.8,3.49,t+1],[u-1.8,3.49,t+1],k.art.blank);
  }
 }
 // The band's rental placard and lesson flyer flank the open entrance.
 k.label(-7.12,z-.17,.96,4.49,1.15,k.art.sign('BAND|RENTALS','#9d3038','#fff2cb'));
 k.label(7.12,z-.17,.93,4.49,1.23,k.art.sign('MUSIC|LESSONS','#f2e5ba','#3e3834'));
 k.block(0,z-.15,2.5,9,.4,.77,0xc1d0ce);
 k.period('brick',()=>k.wall(0,z+.16,2.6,6.28,.51,k.art.sign('OPEN','#c1d0ce','#422f27')));
 k.period('late',()=>k.wall(0,z+.16,2.6,6.28,.51,k.art.sign('14534','#c1d0ce','#422f27')));
 k.block(0,z+3,3.22,w+1,8,.34,0xae7653);
 for(let i=0;i<6;i++)for(let j=0;j<7;j++)k.slab((i-2.5)*1.5,z+1-j*1.5,1.5,1.5,(i+j)%2?0xf4e8dd:0x3b312b,.041);
 const marquee=k.art.tile('baxter-front',g=>{
  g.fillStyle='#f9edd8';g.fillRect(0,0,256,64);
  type(g,'BAXTER  NORTHUP',128,20,27,231,'#283743','900','Georgia');
  type(g,'M U S I C   C O.',128,47,27,181,'#8d3328');
 },212);
 cabinet(k,3,z+.88,3.62,43.2,1.69,marquee,walnut);
 blade(k,-21,z+8);
 displays(k);
}
