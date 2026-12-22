import {ink,white,awning,hedge,chrome,asphalt,shadeTree} from './valley-fixtures.mjs';
import {pharmacyStalls} from './corner-fixtures-plan.mjs';
import {type,oval,path,signFace} from './valley-signs.mjs';
import {line,print,storefront,panel,parkingRow} from './corner-kit.mjs';

const stucco=0xf0dcaf,red=0xad3021,green=0x00684d,pine='#005b45',bone='#fff8dc';
function juanitos(g,w,h){
 g.scale(w/224,h/112);
 path(g,[[4,29],[52,23],[63,1,158,1,172,23],[220,29],[212,86],[162,94],[146,111,79,111,63,94],[12,86]],'#aa2317','#533627',4);
 path(g,[[8,32],[56,26],[72,3,148,3,168,26],[216,32],[208,83],[154,90],[132,108,86,108,66,90],[16,83]],null,'#f8bd4b',3);
 type(g,'Juanito’s',112,48,50,193,bone,'italic 900','Georgia,serif');
 type(g,'TAQUERIA',112,82,21,134,'#ffe593');
 for(const i of [-1,1])oval(g,112+85*i,75,4,4,'#ffca50');
}
function plaza(k,{w,d}){
 // A continuous west-facing shopping center with a covered paseo. The
 // two end tenants keep their own shells and stops on either side.
 const v=d/2,logo=signFace(k,'plaza-taco',213,2,juanitos);
 k.block(0,0,.01,w,d,4.55,stucco,null,null,0xa69984);
 k.slab(0,v+6,w,13,0xba7851,.04);
 storefront(k,w-3,v,green,2.72,0,7);
 for(const s of [-1,1]){
  awning(k,s*16,v+.65,2.56,17,3.72,white,green,9);
  k.label(s*16,v+.67,1.02,9,.78,line(k,s>0?'BURRITOS':'TACOS','#ffefb8','#ad2820',89));
  k.hip(s*17,v,4.21,18,19,1.02,0xbf5930,.73);
  hedge(k,s*20,v+12,10,3,.73);
 }
 // The three openings are real archways. Span above the player's head.
 for(let i=0;i<4;i++){
  const x=(i-1.5)*16;
  k.block(x,v+7.53,0,2.64,2.74,3.84,stucco);
  k.block(x,v+7.53,.04,3.13,3.13,.75,0x8b4326);
  k.block(x,v+7.53,2.55,3.44,3.5,.19,white);
 }
 k.block(0,v+7.52,3.61,w,3.12,.7,stucco);
 for(const x of [-16,0,16]){
  for(let j=0;j<10;j++){
   const a=t=>x-6.69*Math.cos(t*Math.PI/10),b=t=>2.58+1.12*Math.sin(t*Math.PI/10);
   const p=(t,z)=>[a(t),b(t),v+z];
   k.quad(p(j,9),p(j+1,9),[a(j+1),3.63,v+9],[a(j),3.63,v+9],stucco);
   k.quad(p(j,6),p(j+1,6),p(j+1,9),p(j,9),0xc29261);
  }
 }
 k.block(0,v+1,3.7,20,16,2.63,0xf7dcb3);
 k.hip(0,v+1,6.3,22,18,1.04,0xab482a,.48);
 k.block(0,v+1,6.12,22,17,.19,0x803822);
 logo(0,v+9.34,3.53,21.43,3.26);
 // A double-faced center directory on the edge of the old parking apron.
 const x=-19,z=v+20;
 for(const i of [-1,1])k.block(x+i*6.66,z,.03,1.12,1.99,7.42,green);
 k.block(x,z,2.77,15,2.29,4.84,green);
 const banner=print(k,'victory-center',156,g=>{
  type(g,'BALBOA • VICTORY',124,15,27,235,bone,'900','Georgia,serif');
  type(g,'SHOPPING CENTER',124,44,21,228,'#ffda79');
 });
 const directory=(y,h,uv)=>{for(const side of [0,2])k.label(x,z+(side?-1.27:1.27),y,14.31,h,uv,side)};
 directory(6.08,1.45,banner);
 directory(5.02,.95,line(k,'Juanito’s',bone,'#aa2317',109,'italic 900','Georgia,serif'));
 directory(3.97,.95,line(k,'TACOS • TORTAS','#a4462a',bone,140));
 k.period('early',()=>directory(2.92,.95,line(k,'COMIC KID','#ffe431','#c92921',102,'italic 900')));
 k.period('modern',()=>directory(2.92,.95,line(k,'PARKING →',bone,pine,98)));
 k.shadow(x,z,17,7,true);
}
function sevenMark(g,w,h){
 g.scale(w/110,h/112);
 g.fillStyle='#007553';g.fillRect(0,0,110,112);
 path(g,[[6,7],[104,7],[98,104],[12,104]],'#fffcf2');
 path(g,[[18,15],[88,15],[63,35],[18,35]],'#f37c1d');
 path(g,[[91,16],[91,38],[71,53,66,72,65,109],[41,109],[42,63,51,43,63,37]],'#d52327');
 g.fillStyle='#fffcf2';g.fillRect(13,52,84,22);
 type(g,'ELEVEN',55,64,21,84,'#006441');
}
function seven(k,{w,d,h,id}){
 const v=d/2,logo=signFace(k,'seven-corner',111,2,sevenMark);
 const s=id==='seven-sherman'?1:-1;
 k.block(0,0,0,w,d,h-.31,0xb68565,null,null,0xb7aea2);
 for(const side of [-1,1]){
  k.wall(side*(w/2+.17),5,.44,d*.46,2.37,k.art.pane('store',1,6),side===1?1:3);
  logo(side*(w/2+1.9),7,2.3,9,2.8,side===1?1:3);
 }
 storefront(k,w-8,v,ink,2.9,-s*7,8);
 k.block(0,0,2.98,w+3.44,d+5,1.76,white);
 for(const [i,color] of [green,0xe53123,0xf17919].entries())k.block(0,0,3.26+i*.44,w+3.64,d+5.22,.33,color);
 logo(-s*7,v+2.87,2.67,10.18,3.15);
 const cooler=s*(w/2-10);
 k.block(cooler,v+1.8,.03,9,3.44,1.88,white);
 k.label(cooler,v+3.6,.43,8.4,.99,line(k,'I C E',null,'#28628e',68));
 const drink=print(k,'slurpee',95,g=>{
  g.fillStyle='#e32c1a';g.fillRect(-4,-4,256,64);
  g.fillStyle='#f58814';g.fillRect(-4,36,256,24);
  type(g,'Slurpee',124,27,44,229,bone,'italic 900');
 });
 for(const i of [-1,1])k.label(i*20,v+.74,1.22,6.2,.81,drink);
 // The two branches have their pylons on opposite ends by the junction.
 const x=s*(w/2-4.2),z=v+6.5,angle=.62;
 k.block(x,z,0,1.6,1.6,4.56,green);
 k.block(x,z,0,2.38,2.38,.5,chrome);
 for(const i of [-1,1])logo(x+i*.71*Math.sin(angle),z+i*.71*Math.cos(angle),4.3,14.92,4.68,i===1?0:2,angle);
}
function pharmacy(k,{w,d,h,compactLot}){
 const v=d/2,cvs=print(k,'cvs',242,g=>{
  type(g,'CVS',50,29,49,97,'#ca181e');
  type(g,'pharmacy',175,32,32,142,'#ca181e','bold');
 });
 k.block(0,0,.02,w,d,6.27,0xe8ceaa,null,null,0xbba884);
 k.block(0,0,.02,w+.73,d+.74,1.35,0x9f4734);
 k.block(0,0,5.74,w+1.54,d+1.53,.51,0xd7af8d);
 for(const i of [-1,1]){
  const side=i>0?1:3;
  k.wall(i*(w/2+.51),1,1.4,d*.78,2.05,k.art.pane('store',1,7),side);
  k.label(i*(w/2+.26),1,3.64,39,1.89,cvs,side);
 }
 storefront(k,w-12,v+.3,0x6a493c,3.41,0,14);
 for(let i=-1;i<=1;i+=2)awning(k,i*26,v+.93,2.78,23.5,4.46,red,red,1);
 k.block(0,v-1,3.47,43,11,4.02,0xfff1d9);
 k.block(0,v-1,h-.26,45,13,.26,0xb47759);
 for(const s of [-1,1])k.block(s*18.95,v+2.42,.02,3.68,5,4.02,0xac5135);
 k.label(0,v+4.71,4.28,40,2.38,cvs);
 k.block(0,v+5,3.49,36,3.33,.3,red);
 if(compactLot)return;
 k.slab(89,12,90,84,asphalt,.012,true);
 k.slab(89,52.5,90,3,0xc4bcaa,.023);
 parkingRow(k,91,-16,8,pharmacyStalls);
 for(const [u,v] of [[52,43],[123,43],[130,-5]]){
  k.block(u,v,.01,5,5,.35,0xb7aca0);
  hedge(k,u,v,4.81,4.81,.62);shadeTree(k,u,v,6.72,u,8);
 }
 k.trim(()=>{
  for(let i=-3;i<=3;i++)k.block(i*4.6,v+8,.05,.64,.64,.87,0xb91f23);
 });
}
function food(k,{w,d,h}){
 const y=5.68,z=d/2,yellow=0xffc61e,red=0xbc1e1f;
 const logo=print(k,'food4less',244,g=>{
  g.fillStyle='#ffdb00';g.fillRect(-4,-4,256,64);
  type(g,'FOOD',54,30,45,107,'#1b1920','italic 900');
  type(g,'4',124,30,65,44,'#c82122','italic 900');
  type(g,'LESS',195,30,45,104,'#1b1920','italic 900');
 });
 k.block(0,0,0,w,d,6,0xd5bc92,null,null,0xaf9983);
 k.block(0,0,.01,w+.4,d+.4,1.28,red);
 k.block(0,0,y-.56,w+1,d+1,.59,red);
 for(const s of [-1,1]){
  panel(k,s*(w/2+.62),5,2.3,45.45,2.5,logo,s===1?1:3,red);
  k.block(s*51,z+1,.04,3.52,3.27,5.22,red);
 }
 storefront(k,w-24,z+.08,ink,3.28,12,14);
 k.block(0,z+2.22,3.18,w+2,13,.86,yellow);
 k.block(0,z+2.22,3.08,w+2.3,13.24,.22,red);
 k.block(0,z-2,3.57,65,16,h-3.57,red);
 k.block(0,z-2,h-.19,67,16.9,.21,0xc04322);
 panel(k,0,z+6.58,3.89,62,3.37,logo,0,yellow);
 for(const s of [-1,1])panel(k,s*45,z+8.55,3.29,21,.65,line(k,s<0?'FRESH PRODUCE':'BAKERY • DELI',null,'#311e14',130),0,yellow,.44);
 k.trim(()=>{
  for(const s of [-1,1])for(let i=0;i<4;i++){
   const x=s*(24+i*6.5);
   k.block(x,z+2.65,.05,6,4.31,.77,0x946341);
   for(let j=-1;j<=1;j++)k.drum(x+j*1.6,z+2.95,.78,1.23,1.47,.3,[0xec8f16,0xb4381b,0x718d36,0xb2a638][i],5,.65);
  }
 });
}
export const plazaCorners={'plaza-tacos':plaza,seven,'cvs-balboa':pharmacy,food};
