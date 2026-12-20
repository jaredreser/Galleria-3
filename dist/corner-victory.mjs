import {ink,white,steel} from './valley-fixtures.mjs';
import {oval,type,path,signFace} from './valley-signs.mjs';
import {line,print,storefront} from './corner-kit.mjs';

const timber=0x352b26,brick=0x7c4231,siding=0x5a5450,wheat='#fff5dd';
function wood(g){
 g.fillStyle='#d7bc8e';g.fillRect(-4,-4,256,64);
 for(let i=-1;i<25;i++){
  g.fillStyle=i%2?'#7a573845':'#fff7dc42';
  g.fillRect(0,i*2.63,248,i%3?.8:1.26);
 }
 for(let i=0;i<120;i++){
  g.fillStyle=i%2?'#6f492926':'#ffedb629';
  g.fillRect((19*i)%248,(i*143.23)%56,6+i%7,.86);
 }
 type(g,'COUNTRY GENERAL STORE',124,31,41,241,'#382418','900','Rockwell, Georgia, serif');
}
function stagecoach(g){
 const ink='#402d23';
 g.fillStyle='#ceaf83';g.fillRect(-4,-4,256,64);
 g.scale(2.5,1);
 for(const x of [11,44]){
  oval(g,x,42,x===11?9:7,x===11?9:7,null,ink,2.5);
  for(let j=0;j<4;j++){
   g.save();g.translate(x,42);g.rotate(j*Math.PI/4);g.fillStyle=ink;
   g.fillRect(-7,-.6,14,1.2);g.restore();
  }
 }
 path(g,[[4,13],[34,13],[38,27],[50,27],[47,37],[11,37]],ink);
 g.fillStyle=ink;g.fillRect(3,9,32,2.5);g.fillRect(3,51,92,1.9);
 g.fillStyle='#d6b68c';for(let i=0;i<3;i++)g.fillRect(i*9+9,17,6,8);
 oval(g,40,15,3.7,4,ink);g.fillStyle=ink;g.fillRect(35,11,11,1.8);g.fillRect(38,17,6,10);
 for(const x of [60,77]){
  oval(g,x,31,10,5,ink);
  path(g,[[x+4,32],[x+8,18],[x+16,22],[x+15,25],[x+11,24],[x+7,34]],ink);
  for(const i of [-1,1])path(g,[[x+i*7,32],[x+i*5,40],[x+i*9,49]],null,ink,2.3,false);
 }
 path(g,[[40,19],[59,25],[86,21]],null,ink,1.3,false);
}
function vertical(g,w,h){
 g.scale(w/156,h/112);
 for(const [i,name] of ['COUNTRY','GENERAL','STORE'].entries())
  type(g,name,78,22+35*i,37,148,wheat,'900','Rockwell,Georgia,serif');
}
function country(k,{w,d}){
 const title=print(k,'country-wood',256,wood),wagon=print(k,'coach',82,stagecoach);
 const stacked=signFace(k,'western-tower',142,2,vertical);
 const brand=line(k,'Wrangler','#eee9d8','#173456',93,'italic bold','Georgia,serif');
 const jeans=line(k,'Levi’s','#a71c1b','#fffbe8',75),boot=print(k,'boot',80,g=>{
  g.scale(3.1,1);g.fillStyle='#e5d1ac';g.fillRect(-4,-4,89,64);
  path(g,[[11,1],[32,6],[57,1],[52,33],[73,46],[68,52],[32,49],[21,42],[20,51],[10,51],[16,33]],'#563521');
  path(g,[[19,10],[27,33],[39,19],[45,12],[36,32]],null,'#d5a358',1.6,false);
 });
 const lucchese=print(k,'lucchese',145,g=>{
  g.fillStyle='#2b3036';g.fillRect(-4,-4,256,64);
  type(g,'Lucchese',124,23,35,215,wheat,'italic bold','Georgia,serif');
  type(g,'HANDMADE  •  SINCE 1883',124,48,10,220,wheat);
 });
 // Both long elevations wrap the same high corner. The west and south
 // returns are deliberately plainer where they meet other lots.
 k.block(0,0,.02,w,d,7.85,0xdcc8a7);
 k.block(0,0,.01,w+.27,d+.27,.92,brick);
 k.block(0,0,3.07,w+.31,d+.31,1.88,siding);
 k.block(0,0,4.78,w+2,d+2,.21,white);
 k.block(0,0,7.46,w+1.24,d+1.24,.25,white);
 k.block(0,0,7.69,w,d,2.04,siding,null,null,0x9d9589);
 k.block(0,0,9.68,w+.63,d+.63,.14,steel);
 k.block(w/2-12,d/2-12,7.68,24.6,24.6,3.16,siding);
 k.block(w/2-12,d/2-12,10.72,25,25,.19,steel);
 for(const side of [0,1]){
  const span=side?d:w,z=(side?w:d)/2;
  const pt=(x,delta)=>side?[z+delta,-x]:[x,z+delta];
  const wall=(x,delta,y,width,h,uv)=>k.wall(...pt(x,delta),y,width,h,uv,side);
  const label=(x,delta,y,width,h,uv)=>k.label(...pt(x,delta),y,width,h,uv,side);
  const block=(x,delta,y,width,depth,h,color)=>k.block(...pt(x,delta),y,side?depth:width,side?width:depth,h,color);
  const s=side?-1:1,c=s*(span/2-12),doorX=side?0:span*.213;
  block(0,.41,3.19,span-2.8,1.15,1.42,timber);
  label(0,1.13,3.34,span-21,1.12,title);
  for(const i of [-1,1])label(i*(span/2-6.18),1.14,3.34,9.14,1.12,wagon);
  // Short shed roof with a pale folded leading edge over the shop windows.
  const a=span/2;
  const p=(x,y,v)=>{const [u,z]=pt(x,v);return [u,y,z]};
  k.quad(p(-a,2.71,4.6),p(a,2.71,4.6),p(a,3.22,.14),p(-a,3.22,.14),0x4b4641);
  block(0,4.55,2.58,span+.8,.42,.16,white);
  block(0,2.26,2.62,span,4.51,.12,0x393537);
  for(let i=-3;i<=3;i++){
   const x=i*span/7;
   block(x,.19,5.16,span*.105,.5,2.12,timber);
   wall(x,.5,5.25,span*.097,1.95,k.art.pane('office',1,2));
   if(Math.abs(x-doorX)<8)continue;
   block(x,.31,.84,span*.122,.57,1.7,timber);
   wall(x,.65,.9,span*.113,1.59,k.art.pane('store',1,2));
   label(x,.73,1.16,6.2,1.13,[boot,jeans,lucchese,brand][(i+3+side)%4]);
  }
  wall(doorX,.77,.05,8.56,2.5,k.art.pane('door',1,2));
  if(!side)label(doorX+6.9,.82,1.95,4.73,.59,line(k,'6279','#402d20',wheat,56));
  stacked(...pt(c,.75),7.92,13.46,2.47,side);
  label(c-9,.76,7.9,5.13,.67,jeans);label(c+9,.76,7.9,5.13,.67,brand);
  label(c-s*20,.65,7.84,15.18,1.77,lucchese);
  k.trim(()=>{
   for(let i=1;i<span;i+=1.52){
    const x=i-a,tall=Math.abs(x-c)<12;
    block(x,tall?.42:.12,7.72,.122,.14,tall?2.97:1.96,0x494747);
   }
   for(let i=-3;i<=3;i++)block(i*span/7,.57,5.23,.15,.1,2.03,ink);
  });
 }
}
function discount(k,{w,d,h}){
 const v=d/2,blue=0x253980,pink=0xdf2486,tag=signFace(k,'99-cents',213,2,(g,w,h)=>{
  g.scale(w/209,h/112);
  g.fillStyle='#272178';g.fillRect(-4,-4,217,120);
  g.strokeStyle='#ff6aae';g.lineWidth=3.5;g.strokeRect(3,3,203,106);
  oval(g,61,54,52,48,'#eb2980','#fffcdb',3);
  type(g,'99',55,58,73,79,'#fffdee','italic 900');
  type(g,'¢',96,41,34,28,'#fffdee');
  type(g,'ONLY',157,41,35,87,'#fffefa','italic 900');
  type(g,'STORES',156,73,27,92,'#ff96cb','italic 900');
 });
 k.block(0,0,.02,w,d,h-.64,0xe7ddc5,null,null,0xa9a291);
 k.block(0,0,.03,w+.33,d+.33,.78,blue);
 k.block(0,0,4.72,w+.65,d+.65,.66,pink);
 k.block(0,0,5.33,w+1.35,d+1.35,.48,blue);
 storefront(k,w-6,v+.22,blue,3.02,-13,10);
 k.block(0,v+1.12,3.1,w+1,4.63,1.4,blue);
 k.block(0,v+1.13,3.02,w+1.14,4.81,.22,pink);
 k.block(0,v-.75,2.72,26,9.32,3.58,blue);
 tag(0,v+4.08,2.79,25.72,3.51);
 for(const i of [-1,1]){
  tag(i*(w/2+.75),2,1.56,25.03,3.49,i===1?1:3);
  k.label(i*25,v+3.59,3.39,20.84,.97,line(k,'99¢ ONLY',null,'#fff8f3',101,'italic 900'));
  k.trim(()=>{for(let j=0;j<3;j++)k.block(i*(20+6*j),v+3,.04,.86,.86,.93,pink)});
 }
}
export const victoryCorners={western:country,discount};
