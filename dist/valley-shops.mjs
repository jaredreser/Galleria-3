import {trace} from './modern-store-signs.mjs';
import {pepTrio} from './valley-brand-traces.mjs';
// Single, street-facing branches on Sherman Way and Van Nuys. The
// photo kiosk sits alongside the record store. All print is drawn locally.
import {ink,white,chrome,asphalt,door,parkedCar} from './valley-fixtures.mjs';
import {channelLetters,signFace,oval,path,type} from './valley-signs.mjs';
import {line,print,storefront} from './corner-kit.mjs';
import {pepStalls} from './corner-fixtures-plan.mjs';

const milk='#fffcee',red='#bb1e29',navy='#18386c',blue=0x164983;
const gold=0xffca32;
function fotomat(k,{w,d,h,yard}){
 const a=w/2,v=d/2,sky=0x99bed1,yellow=0xffcd39;
 const brick=print(k,'photo-brick',98,g=>{
  g.fillStyle='#d7b18c';g.fillRect(-4,-4,256,64);
  for(let j=-1;j<8;j++)for(let i=-1;i<15;i++){
   g.fillStyle=['#98533a','#b76841','#a85330','#ae6442'][(i+3*j+8)%4];
   g.fillRect(18*i+9*(j%2),8*j,16.7,7);
  }
 });
 // A paved cut-through on each side of a chamfered concrete island.
 k.slab(...yard,asphalt,.017,true);
 k.slab(0,0,20,11,0xd5cdbc,.053);
 for(const s of [-1,1]){
  k.quad([s*10,.053,5.5],[s*12,.053,3.61],[s*12,.053,-3.61],[s*10,.053,-5.5],0xd5cdbc);
  for(const i of [-1,1])k.slab(s*22,i*13,.31,17,0xffdb63,.035);
  const z=s*12.9,x=s*14;
  k.slab(x,z,6,1,white,.044);
  k.quad([x+s*3,.044,z-2],[x+s*7,.044,z],[x+s*3,.044,z+2],null,white);
  k.block(s*7.93,0,.05,2.66,7.12,.45,0xcfbca5);
  k.canopy(s*8,0,.65,1.4,3.35,.81,[0x32512a,0x557631,0x86a64d],s,6,false);
 }
 k.shadow(0,0,26,19,true);
 k.block(0,0,.05,w,d,2.28,0x924f33,brick,brick);
 const price=print(k,'fotomat-price',58,g=>{
  g.fillStyle=navy;g.fillRect(-4,-4,256,64);g.scale(5,1);
  for(const [y,txt,sz] of [[12,'99¢',24],[28,'FILM',13],[38,'WITH',7],[46,'DEVELOPING',7]])
   type(g,txt,24.8,y,sz,43,'#ffcd30');
  g.fillStyle='#89bddd';g.fillRect(3,50,44,5);
 });
 const name=line(k,'Fotomat',null,'#182d69',149,'900','Georgia,serif');
 const valance=print(k,'fotomat-film',217,g=>{
  g.fillStyle=milk;g.fillRect(-4,-4,256,64);
  type(g,'FILM',22,30,45,39,red);type(g,'FOTOMAT',93,30,45,79,navy);
  type(g,'DEVELOPING',193,30,45,105,red);
  for(const x of [47,137])oval(g,x,29,2.2,5,red);
 });
 for(const s of [-1,1]){
  const dir=s>0?0:2,z=s*(v+.13);
  k.wall(0,z,.06,4,2.17,undefined,dir,sky);
  k.wall(-s*2,z+s*.11,.91,7.32,1.27,k.art.pane('store',1,3),dir);
  for(const i of [-1,1])k.block(s*1.91*i,z,.09,.19,.49,2.12,chrome);
  k.block(0,z,.89,4.13,2.25,.09,0x9c7d5f);
  k.block(0,z,1.54,4,.55,.076,chrome);
  k.label(4.13*s,z,.67,3.32,1.54,price,dir);
  k.wall(s*(a+.1),0,1.02,6,1.15,k.art.pane('shop',1,2),s>0?1:3);
  k.label(0,s*6.98,2.28,18.32,.39,valance,dir);
  // The lettering follows the pitch of the middle yellow roof tier.
  const edge=(x,t)=>[s*x,3.28+t*.54,s*(5.86-1.72*t)];
  k.lightPanel(edge(-6,0),edge(6,0),edge(6,1),edge(-6,1),name);
  k.label(s*9.42,0,2.29,10.9,.36,name,s>0?1:3);
 }
 k.block(0,0,2.25,18.62,13.62,.45,white);
 // Three individually flashed tiers with four sloping faces each.
 const tier=(y,n)=>[9.85-n*1.9,y,7.34-n*1.72];
 for(let n=0;n<3;n++){
  const [x,y,z]=tier(2.74+n*.54,n),[r,t,b]=tier(y+.54,n+1);
  k.block(0,0,y-.09,2*x+.26,2*z+.26,.097,0x777f86);
  for(const s of [-1,1]){
   k.quad([-s*x,y,s*z],[s*x,y,s*z],[s*r,t,s*b],[-s*r,t,s*b],yellow);
   k.quad([s*x,y,s*z],[s*x,y,-s*z],[s*r,t,-s*b],[s*r,t,s*b],gold);
  }
 }
 k.slab(0,0,8.12,4.38,yellow,h,true);
 k.trim(()=>{
  for(const s of [-1,1]){
   k.bar([s*7.45,2.8,7],[s*7.45,3.39,9.43],.039,0xa88029);
   k.bar([s*7.45,3.39,9.43],[s*7.45,3.51,8.57],.039,0xa88029);
   k.drum(s*7.45,8.57,3.37,.51,.51,.17,gold,6,.32);
  }
 });
}

function records(k,{w,d,h}){
 const v=d/2,porcelain=0xf3ede2,azure='#135aa3';
 k.block(0,0,0,w,d,h,porcelain,null,null,0xb0afa9);
 k.block(0,1.58,2.88,w+1,d+3.45,h-2.88,porcelain,null,null,0xa7a396);
 k.block(0,1.63,2.83,w+1.27,d+3.62,.14,0x394357);
 k.block(0,1.72,h-.13,w+1.53,d+3.7,.16,blue);
 const word=print(k,'wherehouse-type',256,g=>{
  // Space each stencil and cut a narrow slot through its centre.
  g.save();g.translate(4,30);g.textAlign='center';g.textBaseline='middle';
  g.font='900 53px Georgia,serif';
  const letters=[...'WHEREHOUSE'],widths=letters.map(ch=>g.measureText(ch).width+3.4);
  g.scale(241/widths.reduce((a,b)=>a+b),1);
  for(const [i,ch] of letters.entries()){
   const advance=widths[i],x=advance/2;
   g.fillStyle='#192737';g.fillText(ch,x+1.9,2.7);
   g.fillStyle=azure;g.fillText(ch,x,0);
   g.clearRect(x-.83,-25,1.66,48);
   g.translate(advance,0);
  }
  g.restore();
 });
 const the=print(k,'the-wherehouse',68,g=>{
  g.scale(248/56,1);oval(g,28,28,26,26,milk,azure,3);
  type(g,'the',28,29,27,45,'#d01d30','italic 700','Georgia,serif');
 });
 k.label(-39,v+3.5,4.44,6.67,2.06,the);
 k.label(4,v+3.51,4.43,73.4,2.08,word);
 for(const s of [-1,1]){
  for(const y of [5.26,5.55])k.block(s*56,v+3.42,y,22,.35,.11,blue);
  k.label(s*(w/2+.77),0,4.49,20,1.06,word,s>0?1:3);
 }
 // Keep the same shell as records give way to tapes, CDs and DVDs.
 const banner=(u,text,len)=>k.label(u,v+3.56,3.12,len,1.08,print(k,'record-'+text,Math.max(90,text.length*14),g=>{
  path(g,[[17,1],[247,1],[231,55],[1,55]],red);
  type(g,text,124,30,43,207,milk,'italic 900','Georgia,serif');
 }));
 k.period('brick',()=>{banner(-47,'RECORDS',27);banner(0,'TAPES',21);banner(47,'MUSIC',23)});
 k.period('photo',()=>{banner(-47,'MUSIC',23);banner(0,'VIDEO',21);banner(47,'SOFTWARE',29)});
 k.period('modern',()=>{banner(-47,'MUSIC',23);banner(0,'DVD',17);banner(47,'GAMES',23)});
 storefront(k,w-4,v,0x32363b,2.69,0,12);
 const covers=print(k,'record-sleeves',196,g=>{
  const paint=['#b83136','#202c42','#ffcf4d','#147d87','#ec6238','#9b5792'];
  for(let j=0;j<2;j++)for(let i=0;i<9;i++){
   const x=i*27.66,y=j*28;
   g.fillStyle=paint[(i*5+j*3)%6];g.fillRect(x,y,25.1,26);
   g.fillStyle=paint[(i*5+j+3)%6];g.fillRect(x+3,y+2,18,1.7);
   if(i%3===j){oval(g,x+13,y+15,9,9,'#141616');oval(g,x+13,y+15,3,3,milk)}
   else path(g,[[x+1,y+24],[x+6+i,y+6+j],[x+24,y+24]],paint[(i*5+j+2)%6]);
  }
 });
 k.trim(()=>{
  for(const [i,u] of [-51,-21,21,51].entries()){
   // Mirror alternate sleeve displays to break up the row.
   const [a,b,c,d]=covers;
   k.label(u,v+.65,.49,24,1.55,i%2?[c,b,a,d]:covers);
   k.block(u,v+.53,.34,24.4,.58,.137,ink);
  }
  for(const u of [-65,-36,-8,8,36,65])k.block(u,v+2.36,.04,1.01,1.24,2.86,0x32435a);
 });
}

// The T crosses the ascender on the h. The y swings back under the word.
function thriftyWord(g){
 oval(g,106,39,105,38.4,'#fff9dd');
 g.save();g.translate(8,10);g.transform(1,0,-.085,1,5,0);
 const r='#c51e2c';
 const stroke=points=>path(g,points,null,r,8.5,false);
 g.lineJoin='round';g.lineCap='butt';
 stroke([[11,24],[6,9,16,9,26,9],[62,9]]);
 stroke([[26,10],[26,42]]);stroke([[44,1],[44,42]]);
 stroke([[44,30],[61,13,62,23,62,32],[62,39,72,37,79,32]]);
 stroke([[79,20],[79,41]]);stroke([[79,30],[92,14,99,18,96,27]]);
 stroke([[106,21],[106,33],[106,38,113,39,126,32]]);
 oval(g,106,10,6,6,r);
 stroke([[122,48],[122,15],[122,-2,144,1,135,16],[133,20,129,22,122,23]]);
 stroke([[113,25],[138,25]]);
 stroke([[151,1],[151,31],[151,41,163,35,168,30]]);
 stroke([[140,13],[177,13]]);
 stroke([[169,21],[169,32],[169,39,183,33,187,26]]);
 stroke([[188,20],[188,35],[188,46,181,49,169,49],[33,49],[24,49,21,51,18,54]]);
 g.restore();
}
function thrifty(k,{w,d,h}){
 const v=d/2,scarlet=0xb51e2a,ivory=0xf5ede0;
 const mark=signFace(k,'thrifty-oval',220,2,g=>{g.translate(0,1);g.scale(1,110/78);thriftyWord(g)});
 k.block(0,0,0,w,d,h,0xb68864,null,null,0xa29988);
 k.block(0,2.71,3.14,w+1.15,d+6.26,h-3.14,ivory);
 k.block(0,2.78,h-.19,w+1.3,d+6.41,.22,scarlet);
 k.block(0,v+4.96,3.11,w+1.64,2.38,.25,scarlet);
 k.block(-29,v+5.76,3.21,43,1.37,3.47,scarlet);
 mark(-29,v+6.56,3.31,31,3.24);
 channelLetters(k,'DRUG STORE',28,v+6.04,3.92,5.61,2.13,scarlet);
 const shop=k.art.pane('store',1,12);
 for(const x of [-40,40])k.wall(x,v+.23,.22,60.7,2.84,shop);
 door(k,0,v+.16,18,2.81);
 k.block(-.1,v+1.4,2.55,18,2.59,.57,scarlet);
 k.label(0,v+2.87,2.59,13,.44,line(k,'ENTRANCE',null,milk,92));
 for(const x of [-62,-11,11,64])k.block(x,v+4.65,.04,1.25,1.53,3.11,ivory);
 for(const x of [-36,36])k.block(x,v+.24,.08,53,.59,.38,0x7f3e35);
 // End blade faces vehicles going either way on Sherman.
 k.block(-65,v+9.2,2.26,1.64,9.6,6.74,scarlet);
 const vertical=print(k,'thrifty-blade',70,g=>{
  g.scale(248/23,1);
  [...'THRIFTY'].forEach((c,i)=>type(g,c,11.5,4.6+i*7.76,8.1,14.4,milk));
 });
 for(const s of [-1,1])k.label(-65+s*.96,v+10,2.43,7,6.36,vertical,s>0?1:3);
 // Ice cream service hatch with a stack of cylindrical, flat-top scoops.
 k.block(44,v+.53,.28,29,1.4,2.39,0x1c353d);
 k.block(44,v+1.96,.05,30,2.69,.92,scarlet);
 k.block(44,v+2,1.01,31,3.15,.105,ivory);
 k.label(44,v+3.43,.19,24,.64,line(k,'ICE CREAM',null,milk,119));
 mark(43,v+1.44,1.34,11,1.17);
 k.drum(56,v+2.49,1.08,.21,.21,.71,0xce894e,10,5);
 for(const [i,c] of [0x663926,0x9cd1ad,0xf1a5a7].entries())k.drum(56,v+2.49,1.79+.29*i,1.12,1.12,.29,c,12);
 k.label(-36,v+.46,1.31,22,1,line(k,'PHARMACY',milk,red,112));
 k.trim(()=>{
  for(let j=0;j<7;j++)for(const s of [-1,1]){
   k.block(s*(15+j*8.77),v+.24,.35,.28,.34,2.7,chrome);
   const x=s*(14+j*8);
   k.lightPanel([x-2,3.098,v+3.21],[x+2,3.098,v+3.21],[x+2,3.098,v+4.03],[x-2,3.098,v+4.03],k.art.blank);
  }
  for(const x of [-56,-15,19]){
   k.label(x,v+.57,.86,7,1.47,k.art.sign('SALE',red,milk,'frame'));
  }
 });
}

function pepBoys(k,{w,d,h}){
 const v=d/2,a=w/2,nickel=0xc4c8c4,scarlet=0xcc2027,bone=0xf4eddf;
 k.block(0,0,0,w,d,h,0xbca889,null,null,0x969690);
 k.block(0,2,3.62,w+1,d+4.44,h-3.62,bone);
 k.block(0,2,h-.14,w+1.67,d+5,.19,blue);
 k.block(0,v+3.66,3.45,w+1.3,1.53,.21,blue);
 k.wall(-28,v+.27,.21,87,3.34,k.art.pane('store',1,14));
 door(k,-9,v+.33,12,3);
 for(const x of [-72,-58,-43,-29,-15,-2,15])k.block(x,v+.3,.03,.72,.66,3.62,blue);
 // Raised red block letters set across the front and returning around the corner.
 // Manny lost his cigar in 1990. Keep the same faces and fascia
 // across the change, including the black outline on his round glasses.
 for(const era of ['brick','late'])k.period(era,()=>{
  const trio=signFace(k,'pep-trio-'+era,236,2,(g,w,h)=>{
   trace(g,pepTrio,0,0,w,h);
   if(era==='brick'){
    path(g,[[32,85],[35,89],[12,108],[7,102]],'#854028','#1f1714',2.5);
    path(g,[[11,100],[15,105],[12,107],[8,102]],'#ded5be');
    path(g,[[8,103],[11,107],[8,106],[7,104]],'#eb4921');
   }
  });
  trio(-58.3,v+4.58,3.68,23.1,3.02);
 });
 channelLetters(k,'PEP BOYS',-14,v+4.51,3.89,7.56,2.64,scarlet);
 for(const s of [-1,1]){
  channelLetters(k,'PEP BOYS',s*(a+.72),0,4.08,7.46,2.4,scarlet,s>0?1:3);
  k.block(s*a,v+1,.04,1.14,6,6.7,blue);
 }
 const service=line(k,'SERVICE CENTER',null,red,190);
 k.label(45,v+4.52,4.72,52,1.47,service);
 k.label(45,v+4.54,3.85,45,.72,line(k,'BATTERIES  •  TIRES',red,milk,187));
 for(const u of [26,45,64]){
  k.block(u,v+.23,.04,17,.67,3.52,blue);
  k.wall(u,v+.66,.09,15.26,3.24,k.art.pane('bay',1,1));
  k.block(u,v+.74,3.28,16.12,.54,.23,nickel);
 }
 // West Coast trapezoid sign, with the old red PEP / BOYS stack and a
 // separate amber AUTO SUPPLY panel on a blue open steel ladder.
 const p=-48,z=v-7;
 for(const side of [-1,1]){
  k.block(p+side*6,z,h,.98,1.13,3.55,blue);
  k.bar([p+side*6,10.23,z],[p+side*18,h,z-17],.19,blue);
 }
 for(const y of [7.58,8.69,9.8])k.block(p,z,y,12,.69,.16,blue);
 const stack=signFace(k,'pep-stack',134,2,(g,w,h)=>{
  path(g,[[3,2],[w-3,2],[w-14,h-2],[14,h-2]],milk,navy,3);
  type(g,'PEP',w/2,33,45,90,red);type(g,'BOYS',w/2,76,42,91,red);
 });
 for(const s of [-1,1]){
  const dir=s>0?0:2;
  stack(p,z+s*1.58,10.1,26.87,5.89,dir);
  k.label(p,z+s*1.63,8.24,17.32,1.83,k.art.sign('AUTO|SUPPLY','#17334d','#ffb441'),dir);
  k.quad([p+s*10.62,10.21,z+1.5],[p+s*10.62,10.21,z-1.5],[p+s*12.64,15.87,z-1.5],[p+s*12.64,15.87,z+1.5],blue);
 }
 k.slab(p,z,25.2,3.05,blue,15.88);
 k.block(p,z,8.22,17.6,3.04,1.93,blue);
 k.trim(()=>{
  for(let i=-7;i<=7;i++){
   const u=i*10-1;
   k.slab(u,v+20,.34,17,white,.037);
   if(u<=-17)k.block(u+5,v+9,.04,5.6,.78,.14,0xe6c157);
  }
  // Tire stacks flank the parts entrance. Keep the service aisle open.
  for(const u of [-22,11])for(let j=0;j<4;j++){
   k.drum(u,v+4,.05+j*.27,1.27,1.27,.24,0x272526,9);
   k.disk(u,v+4,.296+j*.27,.66,.66,0x111518,9);
  }
 });
 for(const [x,i,c] of pepStalls)parkedCar(k,x,v+20,i,c);
}

export const valleyShops={fotomat,records,thrifty,'pep-boys':pepBoys};
