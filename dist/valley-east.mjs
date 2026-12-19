import {palm,shadeTree,hedge,door,parkedCar,parking,cream,white,glass,chrome,ink,steel} from './valley-fixtures.mjs';
import {oval,path,type,signFace,cabinet,channelLetters} from './valley-signs.mjs';
import {muralWall,libraryColumns,valleyPlazaCore} from './valley-additions-plan.mjs';

function library(k,{w,d,h}){
 const b=d/2,stone=0xe3dfcc;
 // Sylvan Street portico. Let visitors pass between the full-height fins
 // to the bronze entry below the two-story, finely divided glass wall.
 k.slab(0,b+21,w+9,48,0xbcb69f,.023);
 k.block(0,-6,.03,w,d-12,h-.03,stone,undefined,k.art.pane('office',2,8),0xc6c4b8);
 k.block(0,b-5,h-.48,w,14,.48,stone);
 k.wall(0,b-11.79,.12,w-2,h-.72,k.art.pane('office',2,16));
 for(const x of libraryColumns){
  k.block(x,b,.04,1.68,2.25,h-.04,stone);
  k.block(x,b-6,h-.74,1.22,14,.27,stone);
 }
 for(let i=-7;i<=7;i++){
  const x=i*8;
  k.wall(x,b-11.68,.08,.38,h-.57,undefined,0,0x67583c);
 }
 for(const y of [2.85,5.86])k.block(0,b-11.43,y,w,.46,.091,0x594933);
 door(k,-8,b-11.23,12,2.87);
 const mark=k.art.tile('van-nuys-books',g=>{
  g.fillStyle='#185080';g.fillRect(0,0,256,64);
  g.fillStyle='#faf1d3';g.fillRect(17,17,4,27);g.fillRect(23,11,4,33);g.fillRect(30,16,4,28);
  type(g,'Los Angeles Public Library',139,19,17,194,'#fff5dc','500');
  type(g,'VAN NUYS BRANCH',136,40,21,185,'#fff5dc');
 },178);
 k.label(-8,b-10.77,3,14.49,1.81,mark);
 channelLetters(k,'LIBRARY',25,b+1.26,6.98,2.97,.68,0x375065);
 for(const s of [-1,1]){
  const x=s<0?-42:32;
  k.block(x,b+14,.07,41,10,.31,stone);
  hedge(k,x,b+14,39,8,1.21);
  k.bar([s*23,.07,b+16],[s*23,3.2,b+16],.109,ink);
  k.drum(s*23,b+16,3.01,1.26,1.26,.53,0xf8e3ae,7);
  k.drum(s*23,b+16,3.51,1.43,1.43,.16,steel,7,.68);
  shadeTree(k,s*61,b+18,s<0?10.18:12.46,3+s,13.2);
  k.trim(()=>{
   k.block(x,b+26,.45,17,2,.13,0x85745c);
   for(const v of [-6,6])k.block(x+v,b+26,.03,1.06,1.76,.42,ink);
  });
 }
 k.block(34,b+38,.02,34,3.39,1.91,0xa18e73);
 k.label(34,b+39.84,.34,31,1.41,mark);
}

function plaza(k,{w,d,h}){
 const [x,z,dx,dz]=valleyPlazaCore;
 const a=dx/2,b=dz/2,concrete=0xb8ac96,frame=0xcac3a9,smoke=0x3b4947;
 k.block(0,-7,0,w,d-14,5.14,concrete,k.art.pane('store',1,10),k.art.pane('store'));
 k.block(0,d/2-5,3.49,w+1,11,.66,0x363f3d);
 k.block(x,z,5.14,dx,dz,h-5.14,smoke,undefined,k.art.pane('office',6,10));
 k.block(x,z,h,33,54,1.8,0xb9b29f);
 for(const s of [-1,1]){
  k.wall(x,z+b*s+s*.18,5.21,dx,31.71,k.art.pane('office',6,6),s>0?0:2);
  for(const v of [-b+1,b-1]){
   k.block(x+s*a,z+v,.05,2.32,3.39,h+5.2,frame);
   k.block(x+s*(a+1.04),z+v,.15,.74,3.6,h+4.92,0xb1a894);
  }
  k.block(x,z+(b-1)*s,h+3.54,dx,3.29,1.68,frame);
 }
 // Mural wall and the open steel handles visible above the roofline.
 for(let i=0;i<12;i++)k.block(x,z,5.11+i*2.856,dx+.66,dz+.68,.35,concrete);
 for(let i=0;i<8;i++)for(const s of [-1,1]){
  const u=x+(i-3.5)*5.6;
  k.block(u,z+(b+.19)*s,5.11,.41,.57,h-5.11,0x968d7c);
 }
 const art=(key,field)=>signFace(k,key,88,3,(g,w,h)=>{
  g.fillStyle=field?'#507f90':'#97b7b1';g.fillRect(-5,-5,w+10,h+10);
  oval(g,48,42,23,23,'#eed58b');
  for(let i=0;i<3;i++)path(g,[[-4,76+i*27],[13,52+i*25],[41,74+i*27],[77,40+40*i],[86,48+40*i],[86,179],[-4,179]],['#9f7663','#466060','#d08a5b'][i]);
  if(field){
   for(let j=0;j<4;j++)path(g,[[j*12-18,174],[10+j*8,126,68,111,32,87],[29,85],[70,119,12+j*8,129,j*12-13,174]],'#efd29a');
   type(g,'L A',39,60,22,48,'#f9e6b3');
   type(g,'1984',40,80,18,51,'#f9e6b3');
  }else{
   for(let i=0;i<11;i++){
    const y=90+Math.sin(i*5)*17;
    g.fillStyle=i%2?'#e2c78c':'#e9d5a6';g.fillRect(i*8,y,6,50);
   }
   path(g,[[-2,137],[56,120,85,130],[85,148],[-2,151]],'#527a84');
  }
  for(let i=0;i<=40;i++)g.fillRect(0,i*4,80,.24);
 });
 for(const [period,early] of [['brick',true],['late',false]]){
  k.period(period,()=>art('plaza-'+period,early)(x+a+.7,z,5.34,dz-7,31.53,1));
 }
 k.block(-26,36,0,39,5,6.66,0xe8dcc5);
 k.label(-26,38.73,2.09,35.46,3.97,k.art.sign('VALLEY|PLAZA','#ecdfca','#542e27','serif'));
 door(k,18,35,12,3.23);
 k.label(x,z+b+1,h+3.68,42,1.43,k.art.sign('VALLEY PLAZA','#34464e','#f7ebd1'));
 palm(k,-44,62,13,12);palm(k,44,55,12,10);
 hedge(k,-21,55,38,6,1.16);parkedCar(k,33,58,3);
}

// The roadside silhouette uses a dotted blue suit, an illuminated drum
// and a ring of bulbs. The paint is drawn directly into the shared atlas.
function circusSign(k,u,v){
 const face=signFace(k,'circus',134,4,g=>{
  const blue='#173965',red='#db3027',snow='#fff5d6',gold='#f9be36',navy='#162740';
  g.lineJoin='round';
  const fill=(pts,c)=>path(g,pts,c,navy,2.1);
  const bulbs=(x,y,n,dx,dy,r=2.05)=>{
   for(let i=0;i<n;i++)oval(g,x+i*dx,y+i*dy,r,r,'#fff5cb');
  };
  fill([[57,60],[29,68],[6,84],[5,94],[31,117],[41,109],[26,91],[43,86],[39,141],[34,190],
   [56,190],[63,152],[85,169],[85,193],[104,193],[105,160],[80,131],[82,74],[70,61]],blue);
  bulbs(12,91,4,6,5,3);bulbs(18,85,5,6,-3,2.9);
  for(let j=0;j<4;j++)bulbs(44+j*5,82,3,7,14,2.55);
  for(let j=0;j<5;j++)bulbs(42+(j%2)*5,144+j*9,2,9,0,2.86);
  bulbs(69,146,3,9,6,2.76);bulbs(94,169,3,0,8,3.13);
  fill([[41,124],[64,121],[64,138],[38,140]],red);
  for(let j=0;j<3;j++)path(g,[[40,129+j*4],[62,126+j*4]],null,gold,1.47,false);
  fill([[35,181],[58,181],[57,203],[17,203],[15,194],[32,190]],red);
  fill([[84,181],[104,181],[105,191],[117,195],[116,203],[84,203]],red);
  bulbs(25,198,4,8,0,2.4);bulbs(90,198,3,8,0,2.4);
  fill([[95,84],[92,70],[96,61],[107,40],[111,27],[119,29],[116,42],[113,60],[108,78]],snow);
  path(g,[[98,60],[112,64],[108,76],[94,72]],red);
  oval(g,55,32,21,22,red,navy,2);
  oval(g,41,43,11,10,red,navy,2);oval(g,73,42,10,10,red,navy,2);
  fill([[42,26],[68,22],[77,42],[71,54,59,58],[44,52],[39,39]],snow);
  fill([[49,21],[56,3],[68,17],[65,25]],blue);
  oval(g,56,5,4,4,gold);oval(g,66,37,5.5,5,red);
  path(g,[[49,40],[60,47,71,43],[63,57,49,40]],red,navy,1.5);
  oval(g,55,33,2.2,3,navy);oval(g,67,30,1.8,2.7,navy);
  fill([[40,55],[55,61],[74,54],[70,69],[56,65],[43,70]],gold);
  oval(g,57,62,4,4,red);
  oval(g,88,114,36,39,navy,gold,2);
  for(let j=0;j<4;j++)path(g,[[106,83+j*18],[122,99+j*12]],null,gold,2,false);
  oval(g,78,108,37,37,snow,'#e28b21',2.25);
  for(let i=0;i<28;i++)oval(g,78+35*Math.cos(i*Math.PI/14),108+35*Math.sin(i*Math.PI/14),1.48,1.48,'#fff8a3');
  type(g,'Circus',77,99,21,54,'#c1251d','italic 700','Georgia');
  type(g,'LIQUOR',78,117,18,59,'#c1251d');
  g.fillStyle=navy;g.fillRect(10,202,110,20);
  g.fillStyle=gold;g.fillRect(12,204,106,16);
  type(g,'LIQUOR • WINE',65,213,12,100,'#8b261c');
 });
 for(const s of [-1,1]){
  k.block(u+s*3.42,v-s*3.42,.022,.83,.95,4.7,ink);
  face(u+s*.44,v+s*.44,1.29,20.26,10.18,s>0?0:2,Math.PI/4);
 }
 k.shadow(u,v,30,13);
}
function circus(k,{w,d,h}){
 const b=d/2,coral=0xaf2926;
 k.block(0,0,0,w,d,h,cream,k.art.pane('store',1,16),undefined,0x8b8980);
 k.block(0,0,.06,w+.78,d+.63,1.01,0xe0cfac);
 k.block(0,b+2,3.03,w+2,12,1.12,0xefdcaf);
 k.block(0,b+2,3.12,w+3,12.7,.22,coral);
 k.block(0,b+2,4.14,w+3,12.7,.16,coral);
 for(const s of [-1,1]){
  k.wall(s*(w/2+.11),0,2.52,56,1.12,k.art.sign('LIQUOR  •  WINE','#edddbd','#982724'),s>0?1:3);
  k.block(s*67,b+.44,0,8,1.36,3.1,coral);
 }
 const fascia=k.art.tile('circus-fascia',g=>{
  g.fillStyle='#f6e9c7';g.fillRect(0,0,256,64);
  type(g,'Circus',60,35,46,101,'#ba241f','italic 700','Georgia');
  type(g,'LIQUOR',178,34,43,124,'#1e3656');
 },184);
 cabinet(k,-3,b+8.37,3.41,55,2.35,fascia,coral);
 k.label(-50,b+8.49,3.48,33,.6,k.art.sign('LIQUOR  •  WINE','#edddbd','#982724'));
 door(k,30,b+.49,8.64,2.86);
 k.trim(()=>{
  for(let i=0;i<=15;i++){
   const x=(i-7.5)*8.41;
   k.block(x,b+.59,1,.45,.74,2.06,chrome);
   if(i%3===0)k.wall(x+2.9,b+.61,1.23,4.61,.95,k.art.pane('store',1,2));
  }
  k.block(54,b+3,.04,13,4,1.63,white);
  k.wall(54,b+5.1,.44,10,.91,k.art.sign('ICE','#edf2ef','#295f93'));
 });
 parking(k,-23,b+23,70,8);
 parkedCar(k,6,b+34,5);
 const u=54,v=b+34;
 k.block(u,v,.036,24,12,.2,0xbdaf9a);
 k.slab(u,v,22,10,0xb29871,.246);
 circusSign(k,u,v);
 palm(k,-63,v,15,4);
 for(const s of [-1,1])k.block(u+s*10,v+6,.04,.78,.91,.95,0xdf9e22);
}

// An original six-part frieze for the short section of Tujunga Wash,
// running from prehistory at the south end to the growing city at the north.
// It represents the subject and setting rather than tracing mural panels.
function california(g,i){
 const navy='#1d3950',sun='#f6c557',wheat='#f7dea1',red='#bc5536',
  sea='#327e84',jade='#5e9072',orange='#e59142',earth='#79423b',blue='#448ca4';
 const poly=(c,...p)=>path(g,p,c);
 const line=(c,w,...p)=>path(g,p,null,c,w,false);
 const disk=(x,y,r,c)=>oval(g,x,y,r,r,c);
 const box=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
 const sky=g.createLinearGradient(0,0,0,60);
 sky.addColorStop(0,[blue,sea,navy,blue,navy,sea][i]);sky.addColorStop(.55,wheat);
 sky.addColorStop(1,orange);box(0,0,256,64,sky);
 g.lineJoin=g.lineCap='round';
 for(let j=0;j<10;j++){
  const a=Math.PI*(j+.5)/10;
  poly('#ffe4a842',[118,44],[118+147*Math.cos(a-.085),45-98*Math.sin(a-.085)],[118+147*Math.cos(a+.075),45-98*Math.sin(a+.075)]);
 }
 disk(118,33,23,sun);disk(118,33,18,'#ffe58e');
 poly('#9a6156',[0,31],[32,22],[57,35],[123,27],[180,34],[203,25],[256,31],[260,60],[0,60]);
 poly(jade,[0,38],[82,45],[163,31],[256,38],[256,64],[0,64]);
 function worker(x,y,flip,color,hat=true){
  g.save();g.translate(x,y);g.scale(flip,1);
  poly(navy,[-11,33],[-8,5],[1,1],[13,12],[21,7],[23,11],[13,20],[5,16],[9,33]);
  poly(color,[-8,32],[-6,7],[1,3],[5,9],[1,15],[6,32]);
  poly(earth,[-5,0],[-4,-8],[4,-7],[8,-1],[6,3],[1,6]);
  poly('#d9884a',[0,-6],[4,-5],[7,-1],[5,2],[1,1]);
  disk(3,-3,.86,navy);disk(23,9,2.79,earth);
  if(hat){
   poly(sun,[-7,-6],[-3,-12],[6,-11],[8,-6]);
   line(wheat,2.9,[-10,-5],[11,-7]);
  }else poly(navy,[-6,0],[-10,-7],[-3,-12],[9,-6],[1,-5]);
  g.restore();
 }
 if(i===0){
  // A mammoth and calf crossing open country.
  for(const [x,y,s] of [[52,37,.56],[147,25,1]]){
   g.save();g.translate(x,y);g.scale(s,s);
   poly(earth,[-49,21],[-42,0,-19,-10],[7,-19,26,-6],[46,-5,43,13],[51,31,66,10],
    [66,18],[44,44,36,14],[27,13],[28,33],[14,33],[9,12],[-14,15],[-17,31],[-31,31],[-29,9]);
   oval(g,2,3,22,13,'#a45b3e');oval(g,22,3,12,11,'#623d3b','#dd8f42',2);
   line(wheat,3,[35,10],[51,25,60,4]);disk(38,3,1.6,wheat);
   for(let j=0;j<6;j++)line('#cb7840',1.45,[-14+j*5,-2],[-20+j*5,6]);
   g.restore();
  }
 }else if(i===1){
  // River, tule reeds, a canoe and a broad coast live oak.
  poly(sea,[2,45],[246,38],[248,58],[6,60]);
  poly(navy,[39,55],[50,27],[24,15],[56,20],[89,8],[63,35],[67,57]);
  for(let j=0;j<5;j++)oval(g,24+14*j,16+Math.sin(j*1.5)*6,19,10,j%2?jade:sea,navy,1.75);
  for(const x of [123,157]){
   disk(x,24,5,earth);disk(x-2,21,3.53,navy);
   poly(red,[x-8,43],[x-3,29],[x+4,28],[x+14,35],[x+3,35],[x+5,44]);
   line(navy,2,[x+7,26],[x+20,50]);
  }
  poly(earth,[90,39],[131,46],[197,38],[181,49],[111,51]);
  line(sun,2,[96,41],[119,46],[190,41]);
  for(let j=0;j<12;j++)line(j%3?jade:wheat,1.8,[218+j*2,62],[207+j*3,32+8*Math.sin(j)]);
 }else if(i===2){
  // Railroad builders and steam.
  box(90,21,37,23,navy);box(94,24,21,9,sun);box(119,30,48,16,navy);
  box(149,18,9,14,earth);box(145,15,17,5,navy);
  for(let j=0;j<7;j++)disk(153-j*13,10+3*Math.cos(j),6+j%3,wheat);
  for(let j=0;j<4;j++){disk(102+j*18,46,7,navy);disk(102+j*18,46,4,orange)}
  line(wheat,2,[104,47],[148,44]);
  poly(red,[161,44],[186,52],[160,53]);
  for(const x of [26,64,208,235]){worker(x,31,x<100?1:-1,x%4?blue:red);line(navy,2,[x-12,62],[x+19,28])}
 }else if(i===3){
  // Citrus groves and harvest.
  for(const [x,y] of [[42,27],[205,31]]){
   box(x-4,y,8,25,earth);oval(g,x,y-5,37,18,sea,navy,1.7);
   for(let j=0;j<19;j++)disk(x+24*Math.cos(j*2.4),y-5+10*Math.sin(j*5),3,orange);
  }
  worker(86,28,1,red);worker(151,25,-1,blue);
  box(105,40,34,15,earth);
  for(let j=0;j<4;j++)disk(109+j*8,40,5,sun);
  for(let j=0;j<3;j++)box(105,43+j*4,35,3,orange);
 }else if(i===4){
  for(const x of [20,49,185,206,230]){
   const y=23+10*Math.sin(x);
   box(x,y,18,38,navy);
   for(let j=0;j<6;j++)box(x+2,y+2+4*j,11,1.4,sun);
  }
  poly(wheat,[147,35],[249,4],[253,51]);
  for(const x of [104,124]){
   disk(x,19,11,navy);disk(x,19,8,blue);
   for(let t=0;t<5;t++)disk(x+5*Math.cos(1.257*t),19+5*Math.sin(1.257*t),2.31,navy);
   line(navy,3,[114,41],[x,59]);
  }
  box(97,28,39,16,navy);poly(navy,[135,33],[149,25],[149,43],[135,40]);
  worker(71,28,1,orange,false);
 }else{
  for(let j=0;j<8;j++){
   const x=41+j*20,y=18+11*Math.sin(j*3.9);
   box(x,y,17,52,j%2?blue:earth);box(x,y,4,54,navy);
   for(let a=0;a<7;a++)box(x+6,y+3+a*5,7,1.61,wheat);
  }
  line(navy,11,[3,27],[80,70,195,32],[252,34]);
  line(orange,3,[3,25],[80,68,195,30],[252,32]);
  worker(38,29,1,red,false);worker(213,25,-1,sun,false);worker(181,35,1,sea,false);
  for(let j=0;j<3;j++)line(wheat,1.9,[143+j*21,14],[149+j*21,18],[155+j*21,11]);
 }
 poly(navy,[0,50],[70,65,127,57],[192,51,256,50],[256,65],[0,65]);
 line(sea,3,[0,54],[79,67,142,58],[201,54,256,54]);
}
function mural(k){
 const {length:w,v,top}=muralWall;
 k.slab(0,21,w+2,46,0x899655,.023);
 k.block(0,0,.01,w,6,top-.01,0xa69580);
 k.block(0,0,top-.12,w+1,6.62,.15,0xac9f89);
 for(let j=0;j<6;j++){
  const art=k.art.tile('california-'+j,g=>california(g,j),201);
  k.wall(w*((j+.5)/6-.5),v+.11,.29,w/6+.03,top-.51,art);
 }
 // Keep the wash shallow here. Preserve the campus crossing to the
 // south and the gym's existing parking aisle on the opposite side.
 k.slab(0,11,w,16,0xb7b19f,.031);
 k.slab(0,10,w-4,8,0x688e91,.043);
 k.slab(0,29,w,16,0xd8bf95,.033);
 for(let j=0;j<20;j++){
  const x=(j-9.5)*w/20;
  k.slab(x,9+2*Math.sin(j),6+j%3,1.7,0x9bb3a9,.047);
  k.bar([x,0,18],[x,1.07,18],.064,0x56604e);
 }
 for(const h of [.64,1.05])k.bar([-159,h,18],[159,h,18],.074,0x536557);
 k.block(-144,31,.02,18,4,2.13,0x987a5a);
 k.block(-144,31,2.13,18.8,4.67,.13,0xceb99d);
 for(let j=0;j<3;j++)for(let i=0;i<7;i++)k.block(-151.5+i*2.51,33,.06+.33*j,2.24,.74,.28,[0xae977c,0x92826c,0x6c604f][(i+j*2)%3]);
 k.label(-144,33.46,1.08,17.9,1.08,k.art.sign('THE GREAT WALL|OF LOS ANGELES','#eadab9','#673427','serif'));
 for(const x of [-119,-65,26,95,146]){
  k.canopy(x,42,5.1,12,9,5.39,[0x2d412e,0x476339,0x9ba952],x,8);
  k.bar([x,.03,41],[x,5,42],.26,0x68523b);
  k.shadow(x,36,36,24);
 }
}
const builders={tower:plaza,branch:library,circus,mural};
export function buildEast(k,o){
 const draw=builders[o.kind];
 if(!draw)return false;
 draw(k,o);
 return true;
}
