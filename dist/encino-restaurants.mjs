// The two sides of Ventura west of Balboa. The graphics live in the
// neighborhood atlas, including the second Chevys face on the shared sign.
import {path,type,oval,signFace} from './valley-signs.mjs';
import {line,print} from './corner-kit.mjs';
import {door,white,ink,chrome} from './valley-fixtures.mjs';

const dark=0x252126,paper='#fffae8';
function script(g){
 g.lineJoin='round';g.lineCap='round';
 // A looped C, pointed h and descending y. The rails stop at the tail.
 const strokes=[
  [[42,25],[44,5,26,4,17,25],[2,60,21,83,43,44]],
  [[55,14],[53,52,55,65],[65,29,72,21,73,43],[74,57,75,64,80,65]],
  [[89,49],[111,42,100,23,91,34],[82,42,86,79,106,58]],
  [[109,33],[123,63],[128,70,129,60,137,32]],
  [[145,33],[154,58,162,66,168,50]],[[174,32],[165,85]],
  [[215,39],[211,24,187,27,189,38],[191,46,218,45,217,57],[216,72,192,66,185,58]]
 ];
 for(const [color,weight,drop] of [['#201920',20,2],['#fffdf2',16,0],['#ad141e',10,0],['#f43722',7,0],['#ffb078',1.3,-1]]){
  g.save();g.translate(5,drop);
  for(const stroke of strokes)path(g,stroke,null,color,weight,false);
  g.restore();
 }
 for(const [x,r] of [[11,154],[183,230]]){
  g.fillStyle='#201920';g.fillRect(x,77,r-x,7);
  g.fillStyle=paper;g.fillRect(x,78,r-x,1.5);
 }
 type(g,'F R E S H   M E X',118,101,20,224,'#201920');
 type(g,'F R E S H   M E X',118,100,19,222,paper);
}
export const chevysMark=k=>signFace(k,'chevys-neon',244,2,script);

function chevys(k,{w,d,h}){
 const v=d/2,r=w/2,red=0xc54936,teal=0x12605e,ochre=0xeeb347,wood=0x794129;
 const mark=chevysMark(k);
 k.block(0,0,0,w,d,5.42,ochre,null,null,0x918576);
 k.block(0,0,.02,w+.4,d+.35,.62,0xaa5337);
 // The two-storey sign pier has stacked pairs of blue-green windows.
 k.block(-23,v-6.5,0,25,16,h,red);
 k.block(-23,v-6.5,h-.18,25.64,16.7,.18,0xdd6c4c);
 for(const x of [-27.48,-18.52])for(const [y,t] of [[.53,2.2],[2.93,1.4]]){
  k.block(x,v+1.57,y,8.87,.58,t,teal);
  k.wall(x,v+1.96,y+.14,7.54,t-.28,k.art.pane('cafe',1,2));
 }
 mark(-23,v+1.84,4.71,21.35,3.05);
 // The upper face on the dining room bows up over a silver patio roof.
 k.block(13,v-1,3.34,51,3.04,2.09,red);
 const edge=(i,z)=>{
  const t=i/14;
  return [13+51*(t-.5),5.43+1.29*Math.sin(Math.PI*t),z];
 };
 for(let i=0;i<14;i++){
  const a=edge(i,v+.52),b=edge(i+1,v+.52),c=edge(i+1,v-2.52),e=edge(i,v-2.52);
  k.quad([a[0],5.42,a[2]],[b[0],5.42,b[2]],b,a,red);
  k.quad([c[0],5.42,c[2]],[e[0],5.42,e[2]],e,c,red);
  k.quad(a,b,c,e,0xac3f31);
  for(const y of [.08,.21])k.bar([a[0],a[1]-y,v+.65],[b[0],b[1]-y,v+.65],.041,0xffafd5);
 }
 mark(13,v+.89,3.95,20.7,2.56);
 mark(r+.25,3,2.73,18,2.55,1);
 const panes=k.art.pane('cafe',1,4);
 for(const u of [14.3,29.5]){
  k.block(u,v+.1,.46,13.9,.66,2.63,teal);
  k.wall(u,v+.57,.6,12.6,2.34,panes);
 }
 k.block(-.8,v+.19,0,13,.88,3.09,teal);
 door(k,-.8,v+.67,10.34,2.79);
 for(const s of [-1,1])k.wall(s*(r+.29),-3,.8,33,1.7,k.art.pane('cafe',1,6),s<0?3:1);
 const sheet=(x,t)=>[x,3.79-.71*t,v+.56+8.44*t];
 k.quad(sheet(-11,1),sheet(40,1),sheet(40,0),sheet(-11,0),0x9faaaa);
 k.block(14.5,v+8.88,2.89,51.3,.82,.22,chrome);
 for(const x of [-9,7,22,37])k.block(x,v+8,0,1.08,1.13,3.44,wood);
 k.block(14,v+8.01,2.77,50,1.04,.19,wood);
 for(const y of [.19,.88])k.block(22,v+8.15,y,30,.85,.13,wood);
 for(const x of [14.5,29.5])for(const s of [-1,1])k.bar([x+s*7.4,.24,v+8.27],[x-s*7.4,.92,v+8.27],.104,wood);
 k.block(-24,v+8.14,.03,29,1.26,.86,0x674878);
 k.block(-24,v+8.14,.89,29.5,1.76,.12,ochre);
 k.trim(()=>{
  for(let j=0;j<32;j++)k.bar(sheet(-10.4+j*1.6,0),sheet(-10.4+j*1.6,1),.057,0xd8dcce);
  for(const [x,z] of [[-30,2],[-16,2],[11,4],[27,4]]){
   k.block(x,v+z,.72,5.21,3.26,.11,wood);
   k.block(x,v+z,0,.5,.52,.76,ink);
   for(const s of [-1,1])k.block(x+s*3.35,v+z,.38,1.68,2.8,.13,teal);
  }
  for(let i=0;i<15;i++){
   const x=i*3.02-7.3,y=2.76-.22*Math.sin((i%5)*Math.PI/5);
   k.quad([x-1.4,y,v+8.74],[x,y-.37,v+8.74],[x+1.4,y,v+8.74],null,[0xc7202d,0xffcc21,0x218267,0xe65d94,0x527cd2][i%5]);
  }
 });
}

function jerrys(k,{w,d,h}){
 const v=d/2,ivory=0xe7d8b7,brown=0x685445,frame=0x362c27,lamp=0xffedb9;
 k.block(0,0,0,w,d,3.75,ivory,null,null,0x877362);
 k.block(0,0,.04,w+.37,d+.43,.55,0x98816a);
 k.block(0,0,3.48,w+4,d+6,.39,frame);
 k.hip(0,0,3.87,w+5,d+7,h-3.87,brown,.65);
 // Small louvered cupola and long low skylight above the eaves.
 k.block(-23,0,5.14,7.6,7.6,1.31,ivory);
 k.block(-23,0,5.59,7.8,7.8,.68,frame);
 k.hip(-23,0,6.45,9.5,9.5,.88,brown,.03);
 k.bar([-23,7.32,0],[-23,7.82,0],.071,dark);
 k.block(8,4,5.25,29,6,.61,0x93abb0);
 const lettering=line(k,'J E R R Y ’ S',null,paper,106);
 const entry=-30;
 for(const x of [-16,-4,8,20,32]){
  k.block(x,v+.24,.98,10.87,.75,1.87,frame);
  k.wall(x,v+.72,1.07,10.21,1.68,k.art.pane('cafe',1,3),0,0x9da6a2);
  k.quad([x-5.6,2.82,v+3],[x+5.6,2.82,v+3],[x+5.6,3.33,v],[x-5.6,3.33,v],dark);
  k.block(x,v+2.83,2.54,11.32,.49,.31,dark);
  k.label(x,v+3.19,2.56,4.63,.259,lettering);
 }
 k.block(entry,v+.17,0,12.74,.84,3.19,frame);
 door(k,entry,v+.65,10.69,2.89);
 k.label(-39,v+.39,1,1.82,2.14,print(k,'deli-address',35,g=>{
  g.scale(21,1);
  [...'16650'].forEach((c,i)=>type(g,c,5.9,5.9+i*11,12,10,'#25211c'));
 }));
 k.block(10,v+2.25,3.4,52,2.36,.98,dark);
 k.label(10,v+3.59,3.49,48.2,.79,line(k,'JERRY’S  FAMOUS  DELI',null,paper,239,'900','Georgia,serif'));
 k.block(11,v+6.34,0,60,4.61,.67,0x967358);
 k.block(11,v+6.34,.65,60.3,4.8,.11,ivory);
 k.slab(11,v+6.34,59.3,3.95,0x593a28,.77);
 const jerry=signFace(k,'jerrys-disc',120,2,(g,w,h)=>{
  oval(g,56,56,54.9,54.9,'#e94823','#291e20',2.5);
  type(g,'J E R R Y ’ S',56,50,23,100,'#fffbec');
  type(g,'restaurant',40,68,9,57,'#ffdf71','700');
  type(g,'&',73,67,11,10,'#301a12');
  type(g,'deli',89,68,10,22,'#ffdf71','700');
 });
 const late=signFace(k,'open-late',70,1,g=>{
  oval(g,31,28,30,27.5,'#fff5d8','#362b23',2);
  type(g,'OPEN',31,20,13,38,'#116953');
  type(g,'Late',31,36,19,45,'#d54319');
 });
 // A pair of offset, two-sided circular cans, perpendicular to the shop.
 const turn=-1.13,c=Math.cos(turn),s=Math.sin(turn);
 const point=(u,y,t=0)=>[-23+u*c+t*s,y,v+6-u*s+t*c];
 function drum(offset,y,r,half,draw){
  const p=(i,t)=>point(offset+r*Math.cos(i*Math.PI/14),y+r*.31*Math.sin(i*Math.PI/14),t);
  for(let i=0;i<28;i++){
   k.quad(p(i,-half),p(i+1,-half),p(i+1,half),p(i,half),dark);
   k.quad(p(i,0),p(i+1,0),point(offset,y),null,dark);
  }
  for(const dir of [0,2]){
   const [x,,z]=point(offset,y,(dir?-1:1)*(half+.08));
   draw(x,z,y-r*.31,2*r,2*r*.31,dir,turn);
  }
 }
 k.block(-23,v+6,0,1.06,1.06,6.27,dark);
 k.bar(point(0,4.19),point(3.86,4.19),.13,dark);
 drum(0,6.67,6.16,.96,jerry);drum(4.02,4.18,2.63,.65,late);
 k.trim(()=>{
  for(let i=-20;i<=20;i++){
   const x=2*i;
   if(x<-23&&x>-38)continue;
   k.wall(x,v+.34,.53,.23,2.99,undefined,0,0xab997e);
  }
  for(let x=-41;x<=41;x+=2.05)k.label(x,v+3.19,3.59,.29,.096,k.art.blank,0,lamp);
  for(const x of [-37,-23,-10,2,14,26,38]){
   k.bar([x,3.68,v+2.05],[x,3.16,v+2.05],.039,frame);
   k.drum(x,v+2.05,2.96,.33,.33,.2,lamp,7,1.91,false);
   k.drum(x,v+2.05,3.16,.69,.69,.08,frame,7,.55);
  }
  for(let i=0;i<15;i++){
   const u=-16+i*3.92;
   k.canopy(u,v+6.4,.92,2.42,1.69,.44,[0x314723,0x637c3b,0x96a849],i,5,false);
   if(i%3===1)k.drum(u,v+6.36,1.12,.64,.49,.21,0xd97154,5,.56);
  }
  for(let i=-3;i<=3;i++)k.block(8+i*4.4,4,5.84,.24,6.2,.043,white);
 });
}
export const encinoRestaurants={chevys,jerrys};
