// Ventura at Balboa. The corner clock, cleaner's pylon, paired storefronts
// and the ribbed brick office are based on the photographs in the source notes.
import {drawTaekwondoSeal} from './taekwondo-seal.mjs';
import {signFace,type,oval,path} from './valley-signs.mjs';
import {print,line,clock,disc} from './corner-kit.mjs';
import {ink,white,chrome,door,palm,hedge} from './valley-fixtures.mjs';

const milk=0xfff9eb,blue=0x254469,red=0xc5262c,navy=0x203248;
const cherry='#b41924',paper='#fffbed',denim='#1a416e';

// Two connected rows of drawn lettering tilted on the yellow disc.
// The long loop on the J descends behind the R as on the double pylon.
function rocketsLogo(g,w,h){
 g.translate(w*.5,h*.5);g.rotate(-.315);g.lineCap='round';g.lineJoin='round';
 oval(g,0,0,48,48,'#ffdda0','#50251f',1.7);
 oval(g,0,0,46,46,null,'#fff2af',1.6);
 const curves=[
  [[-45,-14],[-52,-20,-44,-38,-31,-34],[-28,-32,-35,-17,-41,-5],[-54,22,-67,2,-50,-8],[-42,-13,-31,-14,-25,-14]],
  [[-16,-23],[-25,-28,-30,-11,-24,-10],[-16,-9,-11,-24,-16,-23],[-15,-18,-10,-18,-8,-19]],
  [[-2,-34],[-11,-10],[-7,-24,2,-27,2,-21],[0,-11],[6,-14]],
  [[7,-23],[3,-10],[10,-28,20,-27,15,-17],[13,-11],[19,-13]],
  [[23,-23],[19,-10],[25,-28,36,-27,30,-17],[28,-11],[33,-12]],
  [[38,-23],[33,-11,38,-8,44,-16],[47,-23],[42,-8,38,-1,31,-2],[23,-4,40,-9,53,-9]],
  [[-39,15],[-33,19,-31,18,-26,0]],[[-36,3],[-23,-8,-6,-4,-13,4],[-17,9,-25,6,-25,7],[-20,7,-22,22,-12,18]],
  [[-3,6],[-12,1,-17,20,-9,18],[-2,16,1,3,-3,6],[-4,10,0,11,3,9]],
  [[11,8],[11,2,4,4,2,12],[-1,20,8,19,12,15]],
  [[20,-2],[12,18]],[[25,5],[16,11],[20,19,24,19,27,15]],
  [[26,13],[38,11,36,3,31,6],[20,15,28,23,38,14]],
  [[44,0],[35,21,40,20,46,14]],[[37,6],[48,6]],
  [[45,15],[52,6],[55,1],[54,7,63,18,49,17]]
 ];
 for(const [fill,weight,drop] of [['#69242c',3.7,1.1],['#c51926',2.72,0]]){
  g.save();g.translate(0,drop);
  for(const c of curves)path(g,c,null,fill,weight,false);
  g.restore();
 }
 path(g,[[-54,23],[52,23],[56,28,52,33],[-54,33],[-58,28,-54,23]],'#1a5195');
 type(g,'THE ORIGINAL HAMBURGER',0,28.3,8.1,101,paper);
}
function rockets(k,{w,d,h}){
 const a=w/2,b=d/2,mark=signFace(k,'johnny-rockets',138,2,rocketsLogo);
 const typeBar=line(k,'HAMBURGERS  FRIES  MALTS',null,'#a32229',235,'900','Georgia,serif');
 k.block(0,0,.01,w,d,h,milk,null,null,0x63707c);
 for(const y of [.2,.7,1.32,1.94,2.56,3.18,3.81,4.51,5.06])
  k.block(0,0,y,w+.29,d+.29,.036,navy);
 k.block(0,0,3.18,w+3,d+3,.21,blue);
 k.block(0,0,3.29,w+3.15,d+3.15,.3,milk);
 k.block(0,0,3.56,w+3.4,d+3.4,.055,red);
 k.block(0,0,h-.18,w+2.6,d+2.6,.24,navy,null,null,0x929599);
 k.block(0,0,h+.05,w+1.4,d+1.4,.07,blue);
 k.block(-5,b+.31,.82,50,1,2.16,chrome);
 k.wall(-5,b+.91,.93,49,1.95,k.art.pane('cafe',1,9));
 k.block(a+.33,-1,.82,1,41,2.16,chrome);
 k.wall(a+.94,-1,.93,40,1.95,k.art.pane('cafe',1,8),1);
 door(k,-7,b+1,9,2.77);
 k.label(-9,b+.43,3.75,42,.91,typeBar);
 k.label(a+.41,-3,3.75,39,.91,typeBar,1);
 // The striped corner pier carries the roof clock facing both approaches.
 k.block(25,17,h,17,17,2.51,milk);
 for(const y of [5.42,5.98,6.54,7.1,7.66])k.block(25,17,y,17.22,17.22,.045,blue);
 k.block(25,17,7.58,20,20,.24,navy);
 k.hip(25,17,7.82,20,20,1.02,0x778894,.17);
 for(const dir of [0,1])clock(k,dir?33.78:25,dir?17:25.81,5.59,5.73,dir);
 disc(k,21,b+2.2,4.37,10.1,navy);
 mark(21,b+2.46,2.65,13.1,3.47);
 // The stacked name and laundry panels exchange places on reverse.
 const cleaner=print(k,'encino-cleaners',134,g=>{
  g.fillStyle=paper;g.fillRect(-4,-4,256,64);
  g.save();g.scale(1.65,1);type(g,'ENCINO CENTER',75,6,10,138,cherry);g.restore();
  g.scale(2.9,1);
  type(g,'CLEANERS',42.6,19,18,80,denim);type(g,'&',42.6,32,10,25,denim);
  type(g,'LAUNDRY',42.6,46.5,18,79,denim);
 });
 const px=-7,pz=16,base=9.35;
 for(const u of [-5.5,5.5])k.block(px+u,pz,h,2.1,3.7,base-h+.25,milk);
 k.block(px,pz,base-.25,16,7,.6,milk);
 k.block(px,pz,base,34,2.36,5.09,blue);
 for(const dir of [0,2]){
  const s=dir===0?1:-1;
  for(const i of [-1,1])k.block(px+i*8.13,pz+s*1.26,base+.23,15.53,.24,4.64,milk);
  k.label(px-8.13,pz+s*1.48,base+.39,15.16,4.32,cleaner,dir);
  mark(px+8.13,pz+s*1.49,base+.26,15.6,4.53,dir);
 }
 k.trim(()=>{
  for(let i=0;i<2;i++)for(let j=-2;j<=2;j++){
   const x=i?a+.35:-9+j*10,v=i?j*9-1:b+.35;
   k.bar([x,4.93,v],[x+i*1.5,5.17,v+(1-i)*1.5],.057,blue);
   k.bar([x+i*1.5,5.17,v+(1-i)*1.5],[x+i*2.41,4.9,v+(1-i)*2.41],.067,blue);
   k.drum(x+i*2.41,v+(1-i)*2.41,4.76,.63,.63,.24,blue,8,.43);
  }
  for(const i of [-1,1]){
   const x=i*16-7;
   k.drum(x,b+6.8,.03,2.05,2.05,.79,white,10);
   k.bar([x,.83,b+6.8],[x,2.31,b+6.8],.069,ink);
   k.drum(x,b+6.8,2.22,4.95,4.95,.62,red,10,.09);
   for(const s of [-1,1])k.block(x+s*3.31,b+6.8,0,1.63,2,.47,red);
  }
  for(const s of [-1,1])k.label(-7+s*16.8,b+1.02,1.06,3.46,.93,k.art.sign(s>0?'MALTS':'FRIES','#c42a23',paper));
 });
}
function printer(k,{w,d,h}){
 const v=d/2;
 k.block(0,0,0,w,d,h,0xded9c7,null,null,chrome);
 k.block(0,v,.03,w-4,.59,3.28,ink);
 k.wall(-4,v+.43,.34,27,2.78,k.art.pane('store',1,5));
 k.block(13,v+.4,.02,8.5,1.08,2.98,red);
 door(k,13,v+1,6.67,2.42);
 k.label(13,v+1.31,2.57,6.21,.39,line(k,'OPEN','#1a2041','#ff4c4f',62));
 const awning=print(k,'printing-house',251,g=>{
  g.fillStyle='#ab192d';g.fillRect(-4,-4,256,64);
  path(g,[[7,21],[58,2],[105,2],[143,6]],null,'#fed468',1.6,false);
  type(g,'SINCE 1979',184,5,7,71,'#ffe6be');
  type(g,'THE',25,18,14,31,'#ffe29a','italic 500');
  type(g,'PRINTING',97,18,24,108,'#f9d138','italic 900');
  type(g,'HOUSE',193,18,24,79,'#ffdba0','italic 500');
  g.fillStyle='#f5ce55';g.fillRect(13,31,222,20);g.fillStyle='#164276';g.fillRect(14,32,220,18);
  type(g,'SPECIALIZING IN RUSH JOBS',124,41.5,16,213,paper,'600');
 });
 k.block(0,v+1.4,3.02,w+.1,4.9,1.98,0xb41b31);
 k.label(0,v+3.95,3.08,w-.9,1.83,awning);
 const windows=print(k,'print-windows',218,g=>{
  for(const [i,[title,sub,bg]] of [['SIGNS &','BANNERS','#e88c26'],['GRAPHIC','DESIGN','#b5165e'],['CAR','GRAPHICS','#0f6395'],['DIGITAL','PRINTING','#83aa3c']].entries()){
   const x=62*i;
   g.fillStyle=bg;g.fillRect(x,1,60,54);type(g,title,x+30,19,15,56,paper);
   type(g,sub,x+30,36,15,56,paper);
  }
 });
 k.label(-4,v+.54,.31,26,1.28,windows);
 k.trim(()=>{
  k.block(-18,v+4,.08,3.5,1.3,1.67,red);
  k.label(-18,v+4.8,.16,3.41,1.5,print(k,'print-board',40,g=>{
   g.fillStyle='#f5ce25';g.fillRect(-4,-4,256,64);g.scale(21,1);
   [...'PRINTING'].forEach((c,i)=>type(g,c,5.8,4.1+i*6.8,7.9,11,'#9d1826'));
  }));
  k.label(4,v+.69,1.89,7.24,.68,line(k,'COPIES',null,'#72e8f8',77));
  for(const i of [-1,1])k.block(i*14,v+1.1,.12,.62,1.2,.31,chrome);
 });
}
function kick(g,x,y,s){
 g.save();g.translate(x,y);g.scale(s,s);
 oval(g,0,0,25,25,'#112e45','#f9eee0',1.8);oval(g,0,0,22.4,22.4,null,'#ce3c31',1.35);
 oval(g,-7,-10,3.07,3.07,paper);
 path(g,[[-12,-7],[-6,-7],[1,-1],[18,-14],[19,-11],[4,4],[-6,19],[-9,18],[-3,1]],paper);
 path(g,[[-16,-1],[-10,-7],[-3,-4],[1,-9],[3,-8],[0,1],[-9,-2],[-14,1]],paper);
 g.restore();
}
function studio(k,{d,h,w}){
 const v=d/2;
 k.block(0,-1.5,.01,w,d-3,h,milk,null,null,chrome);
 k.block(0,v-1.5,3.08,w,3,2.36,milk);
 k.block(0,v+.08,3.21,w,.3,.087,0xb6a386);
 const rounded=logo=>print(k,'karate-glass'+logo,logo?103:64,g=>{
  g.scale(248/56,1);
  for(const [i,c] of ['#262424','#e5cd95','#193043'].entries()){
   const m=i*1.6;g.fillStyle=c;g.beginPath();
   g.moveTo(7,m);g.lineTo(49,m);g.quadraticCurveTo(56-m,m,56-m,7);
   g.lineTo(56-m,49);g.quadraticCurveTo(56-m,56-m,49,56-m);
   g.lineTo(7,56-m);g.quadraticCurveTo(m,56-m,m,49);g.lineTo(m,7);g.quadraticCurveTo(m,m,7,m);g.fill();
  }
  if(logo)kick(g,28,28,.75);
  else{
   const grad=g.createLinearGradient(0,0,0,51);
   grad.addColorStop(0,'#375261');grad.addColorStop(.62,'#779198');grad.addColorStop(.64,'#274556');grad.addColorStop(1,'#142534');
   g.fillStyle=grad;g.fillRect(5,5,46,46);
   path(g,[[6,18],[19,5],[31,5],[6,30]],'#ffffff30');
   g.fillStyle='#fff4c3';g.fillRect(13,8,31,1);
  }
 });
 for(const [x,len] of [[-17.3,15.4],[10.71,13.56],[21.3,7.4]]){
  k.block(x,v-1.6,0,len,3.2,3.15,milk);
  const pane=mark=>k.label(x,v+.14,.38,len-2,2.61,rounded(mark));
  if(x!==10.71)pane(false);
  else{
   k.period('early',()=>pane(true));
   k.period('modern',()=>{
    pane(false);
    signFace(k,'tony-yoo-seal',176,3,drawTaekwondoSeal)(x,v+.22,.53,7.42,2.30);
   });
  }
 }
 door(k,-2.86,v-2.88,10.6,2.5);
 k.label(-2.8,v-2.37,2.65,6.67,.43,line(k,'16940',null,'#302616',69));
 const teal=0x067174;
 // A quarter-cylinder canvas over the white storefront. Its two names
 // occupy the same footprint and the same face across all three eras.
 for(let i=0;i<8;i++){
  const p=(u,j)=>[u,4.2+1.13*Math.cos(j*Math.PI/16),v+3.61*Math.sin(j*Math.PI/16)];
  k.quad(p(-24,i+1),p(24,i+1),p(24,i),p(-24,i),teal);
 }
 k.block(0,v+1.74,3.47,48,3.79,.77,teal);
 for(const [era,name] of [['early','DAVID PARK'],['modern','TONY YOO']])k.period(era,()=>{
  const art=print(k,'dojo-'+era,239,g=>{
   g.fillStyle='#076d71';g.fillRect(-4,-4,256,64);
   if(era==='early'){kick(g,25,28,.91);kick(g,223,28,.91)}
   else for(const u of [11,215]){g.save();g.translate(u,5);drawTaekwondoSeal(g,22,46);g.restore()}
   type(g,name,124,17,32,141,paper);
   type(g,'TAE KWON DO   •   KARATE',124,43,17,146,paper);
  });
  k.label(0,v+3.76,3.51,47.54,1.56,art);
 });
 k.label(0,v+.27,3.04,43,.42,line(k,'SELF DEFENSE    •    FITNESS',null,'#293b40',200));
}
function brickOffice(k,{w,d,h}){
 const brick=0x995143;
 k.block(0,0,0,w,d,h,brick,null,null,0xb4b1a5);
 for(let j=0;j<4;j++){
  const y=.29+j*3.71;
  k.block(0,0,y,w+.35,d+.35,2.29,0x222a33);
  for(const i of [-1,1]){
   k.wall(i*(w/2+.24),0,y+.18,d*.87,1.87,k.art.pane('office',1,11),i>0?1:3,0x5b767c);
   k.wall(0,i*(d/2+.24),y+.18,w*.91,1.87,k.art.pane('office',1,10),i>0?0:2,0x5b767c);
  }
  k.block(0,0,y+2.26,w+.87,d+.87,.12,0x5b3029);
 }
 for(const s of [-1,1])for(const i of [-1,1])k.block(s*(w/2-2),i*(d/2-2),0,4.53,4.53,h,brick);
 for(const i of [-1,1])k.block(i*24,d/2+.53,0,3.72,1.41,7.64,0xded9cb);
 door(k,0,d/2+1,12,2.62);
 k.label(0,d/2+1.53,2.79,14,.71,line(k,'16861',null,paper,76));
 hedge(k,-24,d/2+3,17,4,.69);palm(k,25,d/2+4,14,16);
}
export const venturaCorners={rockets,printer,dojo:studio,'bank-brick':brickOffice};
