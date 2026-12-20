// North and south shopfronts along the short drive from the Galleria to
// Van Nuys. See tools/reference/valley for the photo and era notes. Local
// u points right as seen from the road, v projects out into the sidewalk.
import {venturaCenterZ} from './road-grid.mjs';
import {chevronPlan} from './valley-places-plan.mjs';
import {white,cream,chrome,glass,ink,asphalt,rust,palm,shadeTree,hedge,door} from './valley-fixtures.mjs';

const plaster=0xf0eada,pi=Math.PI;
const coal=0x27252a,stone=0xceb597,concrete=0xc9c0b0;
function art(k,name,bg,draw,width=256){
 return k.art.tile('ventura-'+name,g=>{
  g.fillStyle=bg;g.fillRect(0,0,256,64);
  const type=(str,x,y,size,color,span=228,font='900',family='Arial,sans-serif')=>{
   g.fillStyle=color;g.font=font+' '+size+'px '+family;
   g.textAlign='center';g.textBaseline='middle';
   g.fillText(str,x,y,span);
  };
  draw(g,type);
 },width);
}
function footing(k,o){
 const {w,d,x,z,pad=6,face}=o,a=w/2+pad,f=d/2;
 const parking=o.kind==='chevron';
 if(face==='E'){
  k.slab(0,4,w+pad*2,d+13,concrete,.022,true);
 }else{
  // Bring the sidewalk right to the oblique Ventura curb without changing
  // the alignment of the buildings or paving over the corner crossings.
  const end=u=>(face==='S'?venturaCenterZ(x+u)-z:z-venturaCenterZ(x-u))-40;
  const band=(l,r,n,m,h,c)=>k.quad([l,h,n(l)],[r,h,n(r)],[r,h,m(r)],[l,h,m(l)],c,undefined,true);
  band(-a,a,end,()=>-f,.017,parking?asphalt:concrete);
  if(parking)band(-a,a,end,u=>end(u)-5,.027,concrete);
  k.trim(()=>{
   for(let u=-a;u<a-1;u+=11)band(u,u+.14,end,()=>f,.029,0xa49f91);
   band(-a,a,end,u=>end(u)-.43,.033,0xd9d5c9);
  });
 }
 k.shadow(0,f-1,w+13,18,true);
}

// Gold curtain wall, with five courses of individual panes. Paint a broken
// reflection of the opposite trees, hills and 76 pole in a single UV tile.
function bronze(k){
 return art(k,'gold-glass','#463b2a',g=>{
  const sky=g.createLinearGradient(0,2,0,62);
  for(const [t,c] of [[0,'#e6c578'],[.34,'#ffe69c'],[.5,'#eabb55'],[.7,'#c7863a'],[1,'#795337']])sky.addColorStop(t,c);
  g.fillStyle=sky;g.fillRect(0,0,256,64);
  function hill(color,base,amp,freq){
   g.fillStyle=color;g.beginPath();g.moveTo(0,64);
   for(let i=0;i<=256;i+=3)g.lineTo(i,base+(Math.sin(i*freq)+.46*Math.sin(i*.63)+.56*Math.cos(i*.21))*amp);
   g.lineTo(256,64);g.fill();
  }
  hill('#947039',32,1.8,.057);hill('#595638',35,2,.145);
  g.fillStyle='#2d382c';
  for(let x=0;x<256;x+=3){
   const y=38+Math.sin(x*.22)*1.55+3.6*Math.cos(x*.063);
   g.beginPath();g.arc(x,y,1.6+Math.abs(Math.sin(1.4*x))*2.7,0,7);g.fill();
   g.fillRect(x-2,y+1,4,13);
  }
  for(const [x,y] of [[32,18],[194,23],[232,10]]){
   g.fillStyle='#383b29';g.fillRect(x,y,.95,37);
   for(let i=0;i<9;i++){
    g.save();g.translate(x,y);g.rotate(i*2.38);g.fillRect(-.46,-1,1,3+i*.21);g.restore();
   }
  }
  g.fillStyle='#60452c';g.fillRect(0,50,256,14);
  for(let i=0;i<37;i++){
   g.fillStyle=['#ba834c','#493c31','#d7a453','#997440'][i%4];
   g.fillRect((i*41)%256,43+i%8,8,3+i%3);
  }
  g.fillStyle='#312a25';g.fillRect(78,32,1,17);
  g.fillStyle='#d36822';g.beginPath();g.arc(79,32,3,0,7);g.fill();
  const dx=248/24,dy=56/5;
  for(let i=0;i<24;i++)for(let j=0;j<5;j++){
   const x=4+dx*i,y=4+dy*j;
   g.fillStyle=['#fffcc223','#a87c281b','#1f334110','#88612619','#f9e68c00'][(i*7+j*3)%5];
   g.fillRect(x,y,dx,dy);
   g.fillStyle='#2b302a';g.fillRect(x-.15,y,.95,dy);g.fillRect(x,y-.1,dx,1);
   g.fillStyle='#fffbc051';g.fillRect(x+1,y+1,.55,dy-1);
  }
 });
}
function bank(k,o){
 const a=o.w/2,b=o.d/2,y=4.32,skin=bronze(k);
 k.block(0,-2,0,o.w-11,o.d-10,y,0x503e31,k.art.pane('door',1,16),k.art.pane('store',1,14));
 const bevel=10;
 const corners=[[-a+bevel,b],[a-bevel,b],[a,b-bevel],[a,-b+bevel],[a-bevel,-b],[-a+bevel,-b],[-a,-b+bevel],[-a,b-bevel]];
 const panel=(i,lo,hi,c,uv,off=0)=>{
  const p=(n,t)=>{const [x,z]=corners[n%8];return [x+Math.sign(x)*off,t,z+Math.sign(z)*off]};
  k.quad(p(i,lo),p(i+1,lo),p(i+1,hi),p(i,hi),c,uv);
 };
 const [l,r,m,t]=skin;
 for(let i=0;i<8;i++){
  panel(i,y,4.65,0x50382a);
  panel(i,4.65,o.h-.16,0xffffff,i%2?[l,r,l+(m-l)*.128,t]:skin);
  panel(i,o.h-.16,o.h,0x3d3932);
  const [x,z]=corners[i],[u,v]=corners[(i+1)%8];
  k.quad([0,o.h,0],[x,o.h,z],[u,o.h,v],null,0x817a68,undefined,true);
  k.quad([0,y,0],[u,y,v],[x,y,z],null,0x433428);
 }
 for(const x of [-43,-21,0,21,43])k.block(x,b-3.6,0,1.45,1.45,y,0x584137);
 for(const z of [-48,-25,0,25,48])k.block(-a+3,z,0,1.4,1.4,y,0x493d32);
 k.block(18,-22,o.h,58,38,1.52,0x82643b);
 k.block(36,21,o.h,12,15,3.1,0x293644);
 k.block(-36,-29,o.h,14,37,1.13,0xaf945e);
 // Stone planting bed and shadowed entrance under a bronze visor.
 k.block(8,62,3.35,27,9,.35,coal);door(k,8,58,12,3.23);
 for(const x of [-39,35]){
  k.block(x,66,0,33,6,1.12,stone);
  hedge(k,x,66,32,5,1.69);
  shadeTree(k,x-5,66,6.4,1,7.1);shadeTree(k,x+7,66,5.8,3,6);
 }
 for(const z of [-32,-6,22,47])shadeTree(k,-59,z,5.4,2,6.3);
 palm(k,56,64,15.7,2);
 k.block(-31,70,0,21,2,1.75,0x645746);
 k.block(-31,70,1.74,21.8,2.5,.09,stone);
 for(const [era,name,color] of [['early','FIDELITY FEDERAL','#27314e'],['modern','CALIFORNIA NATIONAL|BANK','#283960']]){
  k.period(era,()=>k.label(-31,71.1,.28,19.8,1.27,k.art.sign(name,color,'#f8ddb1','serif')));
 }
 k.trim(()=>{
  // Green curved lamp and a bench at the bus stop.
  const green=0x244541,x=19,z=76;
  k.drum(x,z,.02,.88,.88,.72,green,7,.62);
  k.bar([x,0,z],[x,6.4,z],.105,green);
  for(let j=0;j<6;j++){
   const p=i=>[x,6.4+1.1*Math.sin(i*.41),z+4.7*(1-Math.cos(i*.41))];
   k.bar(p(j),p(j+1),.11,green);
  }
  k.block(x,z+8.5,6.7,1.22,2.3,.25,green);
  for(let i=0;i<4;i++)k.block(3,74,.18+.14*i,14,2,.088,0xac9a7a);
  k.block(3,73,.55,14,.43,.49,green);
  k.block(3,73,2.74,21,8,.2,0x254d42);k.hip(3,73,2.94,21,8,.44,0x3c6755);
  for(const x of [-6,12])k.block(x,70,.02,.53,.53,2.74,green);
 });
}

// The filling stations occupy opposing corners. The orange globe belongs
// to the full drive-through 76 model, across Ventura from the bank.
function chevron(k){
 const blue=0x09569d,sky=0x108cc0,[u,v,w,d,h]=chevronPlan.service;
 const [x,z,b,c]=chevronPlan.canopy;
 const {top,bottom}=chevronPlan;
 const bow=art(k,'chevron','#fcfbef',(g,type)=>{
  type('Chevron',128,16,23,'#105591',221);
  for(const [y,col] of [[27,'#e53c31'],[40,'#126eb4']]){
   g.fillStyle=col;g.beginPath();
   for(const [u,v] of [[38,y],[128,y+6],[218,y],[218,y+12],[128,y+18],[38,y+12]])g.lineTo(u,v);
   g.fill();
  }
 },90);
 k.block(u,v,0,w,d,h,0xe4ded0,k.art.pane('store',1,10));
 k.block(u,v,h-.72,w+2,d+2,.64,blue);
 k.block(u,v,h-.19,w+2.6,d+2.6,.19,sky);
 door(k,-12,-19,10,2.96);
 k.label(7,-18.85,3.4,28,1.09,k.art.sign('Food Mart','#09599a','#f9f8e1','script'));
 k.shadow(x,z,b+12,c+17,true);
 k.block(x,z,bottom,b,c,top-bottom,white);
 k.block(x,z,top-.49,b+.32,c+.32,.34,blue);
 k.block(x,z,top-.17,b+.56,c+.56,.13,sky);
 // Slim wedge-shaped blue stripe across the two street-facing corners.
 k.quad([x-b/2,top-.64,z+c/2+.26],[x-b/2+26,top-.15,z+c/2+.26],
  [x-b/2,top-.15,z+c/2+.26],null,blue);
 k.label(x+b/2-6,z+c/2+.41,top-.58,10,.53,k.art.sign('Chevron','#0759a2'));
 k.label(x+b/2+.41,z-c/2+7,top-.58,10,.53,k.art.sign('Chevron','#0759a2'),1);
 const pump=art(k,'dispenser','#1e5593',(g,type)=>{
  g.fillStyle='#272e30';g.fillRect(13,6,230,35);
  type('15.07',126,17,17,'#e2eccb');type('10.000',126,32,11,'#cccab2');
  for(let i=0;i<3;i++)g.fillRect(23+i*74,44,61,15);
 },56);
 for(const [x,z] of chevronPlan.islands){
  k.block(x,z,.02,5,28,.17,concrete);
  k.block(x,z,0,2.34,2.34,bottom,white);
  for(const side of [-1,1]){
   const v=z+8*side;
   k.block(x,v,.2,2.7,3.2,1.56,blue);
   k.block(x,v,1.71,2.97,3.41,.25,white);
   k.block(x,z+12.9*side,0,.58,.58,.78,0xd7ab26);
   k.trim(()=>{
    for(const s of [1,-1]){
     k.wall(x+1.39*s,v,.79,3,.89,pump,s===1?1:3);
     k.bar([x,1.8,v+1.5*s],[x,.47,v+2.6*s],.061,ink);
     k.bar([x,.47,v+2.6*s],[x,.81,v+1.45*s],.061,ink);
    }
   });
  }
 }
 // Narrow double-faced totem perpendicular to the boulevard.
 k.block(47,55,.008,3,8,8.1,white);
 k.block(47,55,.12,3.27,8.28,.45,blue);
 for(const side of [1,-1]){
  const u=47+side*1.57,dir=side===1?1:3;
  k.label(u,55,5.91,7.8,2.12,bow,dir);
  for(const [era,price] of [['brick','1 09⁹'],['photo','1 37⁹'],['modern','2 79⁹']])
   k.period(era,()=>k.label(u,55,3.03,7.93,2.84,art(k,'fuel'+era,'#1c3962',(g,type)=>{
    type('REGULAR',128,13,13,'#fdf7e6');
    type(price,128,37,26,'#fff7e1');type('Self Serve',128,55,9,'#e2dc9a');
   },72),dir));
 }
 k.label(47,59.12,5.9,3,2.1,bow);
 for(const x of [-45,3,31])k.slab(x,-4,.4,12,0xe9dfc0,.032);
 palm(k,-50,-15,14,3);
}
function hamlet(k,{w,d,h}){
 const wine=0x7b1e2b,v=d/2;
 k.block(0,0,0,w,d,3.98,0x58433a,k.art.pane('cafe',1,16),k.art.pane('office',1,11));
 for(let j=0;j<3;j++){
  const y=3.98+j*3.83;
  k.block(0,0,y,w,d,2.03,white);
  k.block(0,0,y+2.03,w-1,d-1,1.8,0x212836);
  for(const s of [-1,1]){
   k.wall(0,s*(v-.46),y+2.06,w-3,.25,undefined,s>0?0:2,0x333843);
   k.wall(s*(w*.5-.46),0,y+2.06,d-2,.35,undefined,s>0?1:3,0x36414d);
  }
 }
 k.block(0,0,h-.34,w+.56,d+.56,.34,white);
 k.block(-38,v,0,17,1.7,h+.14,white);
 k.block(-26,-12,h,69,48,1.18,0xacaa9e);
 k.trim(()=>{
  for(let x=-78;x<80;x+=9)k.wall(x,v-.39,4.3,.38,10.82,undefined,0,0x676970);
  for(let z=-44;z<47;z+=8)k.wall(-w/2+.63,z,4.3,.38,10.82,undefined,3,0x676970);
 });
 for(const x of [-79,-56,-23,0,25,54,79])k.block(x,v,0,3.2,2.2,3.98,white);
 door(k,12,v+.2,10,3);
 k.quad([-23,3.37,v+7],[53,3.37,v+7],[53,4.07,v],[-23,4.07,v],wine);
 k.block(15,v+6.8,2.84,76,.56,.55,wine);
 k.block(15,v+6.8,2.85,76,.62,.055,0xdaa663);
 k.label(15,v+.2,4.11,75,1.81,art(k,'hamlet','#741529',(g,type)=>{
  g.lineWidth=1.1;g.strokeStyle='#f4c980';g.strokeRect(8,8,240,48);
  type('Hamburger Hamlet',128,34,36,'#ffdf9f',227,'bold','Georgia,serif');
 }));
 for(const x of [-62,-16,40,70]){
  k.block(x,v+3,.02,16,3.57,.6,0x8d6750);
  hedge(k,x,v+3,15,3.2,1.05);
 }
 shadeTree(k,-62,v+3,7,0,8);
 shadeTree(k,70,v+3,6,3,7.8);
}


// The south sidewalk is one continuous low row with four narrow bays.
// Looking from the boulevard the newsstand turns around the LEFT end.
function newsstand(k,{w,d,h}){
 const navy=0x192f43,brick=0x923825,red=0xb12a26,v=d/2;
 const brickArt=art(k,'sandbrick','#a14e37',g=>{
  for(let i=0;i<12;i++)for(let j=0;j<21;j++){
   g.fillStyle=['#88472e','#a9583b','#9e4c31','#af6548','#844433'][(i*35+j*9+i*j)%5];
   g.fillRect(j*13-(i%2)*6.5,i*5.6,12.5,4.97);
  }
 });
 k.block(0,0,0,w,d,h,brick,brickArt,brickArt,0x74574a);
 k.block(0,0,h,w+.5,d+.6,.21,0xd2ac7a);
 k.block(-11,-12,h,27,15,.82,0xaca991);
 // Double arcade and scarlet half-round canopies.
 for(const x of [-39,-25]){
  const r=6.08;
  k.wall(x,v+.09,.17,r*2,2.45,k.art.pane('cafe',1,2));
  for(let i=0;i<12;i++){
   const pt=(a,z,q=1)=>[x+Math.cos(a)*r*q,2.56+Math.sin(a)*1.45*q,z];
   const a=i*Math.PI/12,b=a+Math.PI/12;
   k.quad(pt(a,v+.1),pt(b,v+.1),[x,2.56,v+.1],null,0x373237);
   k.quad(pt(a,v+.3),pt(b,v+.3),pt(b,v+.3,1.13),pt(a,v+.3,1.13),i%2?0xbc7a56:0xad6746);
   for(let j=0;j<4;j++){
    const p=(a,l)=>pt(a,v+.34+Math.sin(l*Math.PI/8)*4.27,Math.cos(l*Math.PI/8));
    k.quad(p(a,j),p(b,j),p(b,j+1),p(a,j+1),i%2?0xc83b32:0xba2929);
   }
  }
  k.block(x,v+2.5,2.36,12.7,4.26,.21,red);
 }
 k.label(-32,v+.6,4.46,27,.82,k.art.sign('Sherman Oaks','#7b3929','#efd9ad','script'));
 // Staggered rows of original magazine covers, display bins and counter.
 const covers=art(k,'magazines','#22232c',(g,type)=>{
  const color=['#ab3a30','#4587a9','#ece3d3','#f39837','#99516f','#7c9e69','#c95536','#f1ca37','#293458','#fff8ce'];
  for(let j=0;j<3;j++)for(let i=0;i<18;i++){
   const x=i*14.15,y=3+j*19,q=(i*7+j*19+i*j)%59;
   g.fillStyle=color[q%10];g.fillRect(x,y,13,18);
   g.fillStyle=color[(q+3)%10];g.fillRect(x+2,y+6,10,9);
   g.fillStyle=q%2?'#34211c':'#d4946e';
   g.beginPath();g.arc(x+7,y+10,3.65,0,7);g.fill();
   type(['LA','POP','TV','SURF','SUN'][q%5],x+6.5,y+3,5,q%3===1?'#271a27':'#fffbee',12);
   g.fillStyle='#ffffffaa';g.fillRect(x+.7,y+14,5,1.2);
  }
 });
 const s=-w/2;
 k.block(s-1,0,.03,2.45,85,.78,navy);
 for(const z of [-27,0,27]){
  k.wall(s-.08,z,.8,26,1.57,covers,3);
  k.wall(s-2.36,z,.21,26,.59,covers,3);
  k.block(s-1,z,.7,2.84,26,.09,0xaba282);
 }
 for(const z of [-40,-13,13,40])k.block(s-1.4,z,.06,.38,.38,2.52,chrome);
 k.quad([s,3.64,-43],[s,3.64,43],[s-5.6,2.97,43],[s-5.6,2.97,-43],navy);
 k.block(s-5.5,0,2.54,.36,86,.47,navy);
 k.block(s-5.5,0,2.53,.46,86,.054,0xc89959);
 k.wall(s-5.79,-9,2.56,53,.39,k.art.sign('M A G A Z I N E S     •     P A P E R S     •     C A N D Y','#192e42','#f1ce87'),3);
 k.label(s-.28,20,3.73,42,1.65,art(k,'news','#142636',(g,type)=>{
  type('Sherman Oaks',128,17,20,'#f5cf94',181,'italic bold','Georgia,serif');
  type('N E W S S T A N D',128,41,28,'#fffcdf');
 }),3);
 k.trim(()=>{
  for(const [z,c] of [[-29,0x255b9a],[-23,0xe6a228],[-17,0x9f352c]]){
   k.block(s-4,z,.05,2.13,3.91,1.27,c);
   k.wall(s-5.1,z,.58,3.12,.55,covers,3);
  }
 });
 // A rooftop billboard angled toward the intersection. Low truss and
 // catwalk cast a silhouette against the mountains, even from behind.
 const signP=(u,y,n=0)=>[-22+u*.775-n*.632,y,15+u*.632+n*.775];
 for(const i of [-18,18]){
  k.bar(signP(i,h),signP(i,10.22),.27,ink);
  k.bar(signP(i,h,-11),signP(i,9.4),.15,ink);
 }
 k.quad(signP(-24,7.43),signP(24,7.43),signP(24,11.91),signP(-24,11.91),ink);
 const billboard=art(k,'sunset-ad','#fdbd62',(g,type)=>{
  const sky=g.createLinearGradient(0,0,0,64);sky.addColorStop(0,'#46407c');sky.addColorStop(.37,'#db6580');sky.addColorStop(1,'#ffc555');
  g.fillStyle=sky;g.fillRect(0,0,256,64);g.fillStyle='#ffe392';g.beginPath();g.arc(50,35,22,0,7);g.fill();
  g.fillStyle='#3b2e56';
  for(let i=0;i<24;i++)g.fillRect(i*11,49-9*Math.sin(i*8),12,21);
  type('CRUISE THE VALLEY',163,20,22,'#fff8d8',162);
  type('FM    94.7',157,40,21,'#fff8d8',133,'italic bold');
 });
 k.quad(signP(-23.4,7.58,.16),signP(23.4,7.58,.16),signP(23.4,11.76,.16),signP(-23.4,11.76,.16),0xffffff,billboard);
 k.bar(signP(-25,7.34,1.3),signP(25,7.34,1.3),.22,chrome);
 jewelry(k,v);records(k,v);
}
function jewelry(k,v){
 const red=0xbb2526;
 k.block(-1,v+.54,0,34,1,5.65,0xefe6d6);
 k.wall(-1,v+1.13,.44,33,2.62,k.art.pane('store',1,6));
 k.label(-9.6,v+1.2,3.35,15,1.06,k.art.sign('CLOCK SHOP','#202930','#ffe5a1','serif'));
 k.label(7,v+1.2,3.31,16,1.12,k.art.sign('J.R.’s','#b22326','#fff4cf','script'));
 for(const x of [-9,6])door(k,x,v+1.13,4);
 k.block(-16,v+3,3.4,1.1,7,3.1,ink);
 const clock=art(k,'jr-clock','#bc2b27',(g,type)=>{
  // Square once mapped onto the narrow blade. Leave the red frame visible.
  g.save();g.translate(128,33);g.scale(4.44,1);
  g.fillStyle='#283b3f';g.beginPath();g.arc(0,0,27,0,7);g.fill();
  g.fillStyle='#fff6cd';g.beginPath();g.arc(0,0,24,0,7);g.fill();
  g.fillStyle='#272930';
  for(let i=0;i<12;i++){g.fillRect(-.86,-22,1.72,i%3?3:5);g.rotate(Math.PI/6)}
  g.rotate(-Math.PI/3);g.fillRect(-1,-12,2,13);g.rotate(Math.PI*2/3);g.fillRect(-1,-18,2,20);g.restore();
 },61);
 const letters=art(k,'jr-name','#bf2427',(g,type)=>{
  type('J.R.’S',128,32,44,'#fff5cc');
 },103);
 // Rotate the sign art 90° in the atlas to give each upright letter
 // enough pixels. Both faces carry readable type from the approaching lane.
 const vertical=art(k,'jr-neon','#bc2829',(g,type)=>{
  for(let i=0;i<7;i++){
   g.save();g.translate(230-i*34,32);g.rotate(Math.PI/2);
   type('JEWELER'[i],0,2,33,'#fff0c0',39,'900','Georgia,serif');g.restore();
  }
 });
 const clockShop=k.art.sign('WATCH|REPAIR','#203133','#efdf9f');
 k.block(13,v+5,2.86,1.32,4.1,4.81,red);
 k.block(13,v+5,7.25,1.47,10,1.24,red);
 k.block(13,v+5,8.49,1.42,6.82,2.09,red);
 for(const a of [-1,1]){
  const dir=a>0?1:3,x=13+.82*a;
  k.label(-16+a*.6,v+3,4.14,6.65,1.94,clockShop,dir);
  k.label(x,v+5,8.51,6.81,2.05,clock,dir);
  k.label(x,v+5,7.32,9.85,1.1,letters,dir);
  k.quad([x,3.01,v+5-2*a],[x,7.22,v+5-2*a],[x,7.22,v+5+2*a],[x,3.01,v+5+2*a],0xffffff,vertical);
  k.label(x,v+5,10.62,9,1,k.art.sign('WATCHES','#317968','#fff3c4'),dir);
  const p=(b,y)=>[x,y,v+5+b];
  k.quad(p(0,11.62),p(3.6,12.56),p(2.14,13.02),p(-2.14,13.02),0xd8f2ec);
  k.quad(p(0,11.62),p(-3.6,12.56),p(-2.14,13.02),null,0x87b5ac);
  for(const b of [-3.6,-1.4,1.4,3.6])k.bar(p(0,11.62),p(b,12.56),.071,0x486867);
  k.bar(p(-3.6,12.56),p(3.6,12.56),.078,0x486867);
 }
 k.block(13,v+5,10.6,1.5,9.2,1.03,0x317968);
}
function records(k,v){
 const amber=0xfabe20;
 k.block(31,v+.42,0,31,.89,5.65,cream);
 k.wall(31,v+1.06,.33,29,2.66,k.art.pane('store',1,4));door(k,25,v+1.17,6.4);
 // Retain the arched pair of legs in the later storefront conversion.
 for(const a of [-1,1]){
  k.block(32,v-10+a*5,5.57,1.32,1.24,1.96,cream);
  k.bar([32,7.45,v-10+a*5],[32,8.19,v-10+a*2],.42,cream);
 }
 k.block(32,v-10,8.04,1.62,21,2.87,coal);
 k.period('brick',()=>{
  const sign=art(k,'tower','#ffbf1c',(g,type)=>{
   type('TOWER',128,20,29,'#a61d1a');type('RECORDS',128,44,26,'#a61d1a');
  });
  k.block(31,v+1.32,3.23,31,2.52,2.34,amber);
  k.label(31,v+2.69,3.41,30,2,k.art.sign('TOWER RECORDS','#fcb41b','#9c231a'));
  for(const i of [-1,1])k.label(32+i*.86,v-10,8.16,20.4,2.64,sign,i>0?1:3);
 });
 k.period('late',()=>{
  k.block(31,v+1.5,3.04,31,3,.75,0x31726c);
  for(const i of [-1,1])k.wall(32+i*.86,v-10,8.16,20.4,2.64,k.art.sign('14600|VENTURA','#346866','#faebc4','serif'),i>0?1:3);
 });
}


// Continuous neon strokes. The small tubing is painted into the sign sheet
// for legibility at the distance of a traffic lane.
function scriptTube(g,commands,inside,glow){
 const ops={M:'moveTo',L:'lineTo',C:'bezierCurveTo',Q:'quadraticCurveTo'};
 g.lineCap=g.lineJoin='round';
 g.beginPath();
 for(const [kind,...xy] of commands)g[ops[kind]](...xy);
 for(const [width,c] of [[6,'#14233588'],[3.8,glow],[1.42,inside]]){
  g.lineWidth=width;g.strokeStyle=c;g.stroke();
 }
}
function sherman(k,{w,d,h}){
 const v=d/2;
 k.period('brick',()=>{
  const orange=0xf27c38,rose=0x993f31;
  k.block(0,-2,0,w,d-4,h,cream);
  k.block(-3,v-2,2.98,70,6,h-2.98,rose);
  k.wall(-3,v-3.8,.03,65,2.97,k.art.pane('door',1,10));
  k.block(0,v-.6,h-.28,w,3,.28,0xe7cdb3);
  for(const u of [-41,35]){
   k.block(u,v-3,0,u<0?10:21,6,5.22,cream);
   k.wall(u,v+.23,.42,u<0?8:17,2.36,k.art.pane('store',1,2));
  }
  k.wall(35,v+.3,3.15,19,1.09,k.art.sign('Kare-N-Nails','#9e302b','#fff1d3','script'));
  k.block(-1,v-2,0,10,6,.95,0x8c4639);
  k.block(-1,v-2,.91,11,6.7,.15,0xd5b177);
  k.block(-1,v-2,1.03,9.5,5.5,1.64,glass,k.art.pane('door',1,2));
  for(const x of [-23,17]){
   const poster=art(k,'sherman-film'+x,'#162338',(g,type)=>{
    const blue=x<0;
    g.fillStyle=blue?'#315476':'#70364b';g.beginPath();g.ellipse(129,30,84,16,0,0,7);g.fill();
    for(let i=0;i<38;i++){
     g.fillStyle='#faf8ed';g.fillRect(5+i*11%231,6+i*19%50,1+(i%5),1);
    }
    type(blue?'STAR WARS':'POLTERGEIST',128,43,11,'#fff2cf',214);
   },60);
   k.wall(x,v-3.48,.5,5.5,1.86,poster);
   k.block(x,v-3.12,2.42,6,.65,.12,0xefc473);
  }
  k.shadow(-3,v+1.88,70,15,true);
  k.block(-3,v+4.42,3.04,60,11.2,1.35,0x733a32);
  const board=k.art.sign('STAR WARS   PLUS|POLTERGEIST','#ffeed4','#a3322e','cinema');
  k.label(-3,v+10.13,3.16,58,1.15,board);
  for(const x of [-33,27]){
   k.drum(x,v+6.62,3.01,3.5,3.5,2.16,0x84393c,14);
   for(let i=0;i<11;i++)k.drum(x,v+6.62,3.14+i*.19,3.65,3.65,.058,orange,14,1,false);
   k.label(x<0?x-3.6:x+3.6,v+3.61,3.25,6,.98,k.art.sign('OPEN|DAILY','#fff2c8','#a9322a'),x<0?3:1);
  }
  for(const y of [3.04,4.35])k.block(-3,v+4.42,y,61,11.36,.08,orange);
  for(let i=0;i<3;i++){
   const left=[-30+i*8,3.01,v+9.55-i],right=[24-i*8,3.01,v+9.55-i],back=[-3,3.01,v-1.4+i*1.5];
   k.bar(left,right,.046,orange);k.bar(left,back,.046,orange);k.bar(right,back,.046,orange);
  }
  const title=art(k,'sherman-script','#983e30',g=>scriptTube(g,[
   ['M',42,24],['C',59,-3,11,8,28,24],['C',73,63,2,60,19,37],['C',24,30,32,32,31,40],
   ['M',36,51],['C',54,57,73,2,62,10],['C',53,13,50,47,52,51],
   ['C',58,29,68,28,65,43],['C',62,61,91,37,82,34],['C',70,30,72,61,90,47],
   ['C',97,41,96,31,92,33],['C',87,40,109,31,104,37],['C',95,57,111,54,118,34],
   ['L',116,50],['C',122,32,134,27,130,50],['C',137,29,148,30,144,43],
   ['C',142,56,152,52,157,40],['C',161,31,173,31,172,36],['C',164,26,148,61,166,48],
   ['L',174,33],['C',168,58,181,54,190,33],['L',187,51],
   ['C',195,31,207,29,204,43],['C',200,57,216,50,226,42]
  ],'#eefffb','#7bccd0'));
  k.wall(-3,v+1.24,4.39,46,2.4,title);
 });
 k.period('late',()=>{
  k.block(0,0,0,w,d,3.66,0xcebc9e,k.art.pane('store',1,8));
  for(let i=0;i<3;i++){
   k.block(0,0,3.66+i*3.17,w,d,2.26,glass,k.art.pane('office',1,12),k.art.pane('office',1,10));
   k.block(0,0,5.92+i*3.17,w+1,d+1,.91,0xd7c6ac);
  }
  k.block(21,v-.29,0,18,2,13.4,0xe3d3ba);
  k.label(21,v+.87,3.35,17,.93,k.art.sign('15052','#625743','#fff2cd','serif'));
  for(const x of [-39,38])shadeTree(k,x,v+5,7,1,7.8);
 });
}

// Mel's opened toward the end of the 1980s. Retain the coffee shop's
// forward-raked Googie front and pole sign through the selected decades.
function mels(k,{w,d,h}){
 const a=w/2,v=d/2,pine=0x1b4939,porcelain=0xf5efdb;
 k.block(0,-12,0,w-6,d-24,3.61,0xddd3b8,undefined,k.art.pane('cafe',1,9));
 const l=-a+7,r=a-10;
 k.quad([l,.39,v-4],[r,.39,v-4],[r+2,3.16,v],[l+2,3.16,v],0xffffff,k.art.pane('cafe',1,11));
 k.block(-1,v-5,0,w-14,4,.42,rust);
 k.slab(0,v-12,w-13,22,0x292b23,2.99);
 for(const x of [l,r]){
  k.quad([x,.05,v-25],[x,.05,v-4],[x+2,3.16,v],[x+2,3.16,v-25],0xffffff,k.art.pane('cafe',1,4));
  k.block(x,v-13,.01,.81,22,.4,rust);
 }
 for(let x=l;x<=r;x+=8.5)k.bar([x,.12,v-3.42],[x+2,3.44,v+.83],.116,chrome);
 // The tilted menu band is a solid wedge, with a separate high roof.
 const menu=art(k,'menu','#ece8d9',(g,type)=>{
  for(let i=0;i<5;i++){
   const x=12+47*i;
   g.fillStyle='#1c3d38';g.beginPath();g.moveTo(x,11);g.lineTo(x+6,7);g.lineTo(x+6,56);g.fill();
   g.fillStyle='#183631';g.fillRect(x+6,18,38,23);
   type(['OPEN 24H','BREAKFAST','LUNCH','DINNER','SHAKES'][i],x+25,30,14,'#ff6446',36);
  }
 });
 const q=(x,b)=>[x-(b?3:0),b?h:3.03,v+(b?6:1)];
 k.quad(q(-a,0),q(a,0),q(a,1),q(-a,1),porcelain);
 k.quad([-a,3.58,-d/2],[a,3.58,-d/2],q(a,1),q(-a,1),0x6e7466,undefined,true);
 for(const x of [-a,a]){
  k.quad([x,3.05,-d/2],[x,3.58,-d/2],q(x,1),q(x,0),porcelain);
  k.bar(q(x,1),q(x,0),.16,pine);
  k.bar(q(x,1),[x,3.58,-d/2],.15,pine);
 }
 k.bar(q(-a,1),q(a,1),.105,pine);k.bar(q(-a,0),q(a,0),.13,pine);
 k.quad([-54,3.07,v+1.28],[52,3.07,v+1.28],[51,4.15,v+3.23],[-55,4.15,v+3.23],0xffffff,menu);
 const logo=art(k,'mels','#eee7d9',g=>scriptTube(g,[
  ['M',14,23],['C',5,7,23,1,22,20],['L',22,51],['L',29,19],
  ['C',33,4,41,7,39,21],['L',38,51],['C',44,0,60,-1,56,22],['C',49,59,63,53,73,39],
  ['C',84,23,58,31,68,47],['C',73,57,87,46,90,22],['C',95,0,81,11,85,42],
  ['C',87,55,97,49,100,34],['L',104,44],['Q',104,54,95,48],
  ['M',96,23],['L',94,29],
  ['M',125,36],['C',119,28,111,47,118,49],['C',129,52,135,4,130,14],
  ['C',123,24,124,64,140,41],['Q',137,30,145,34],['C',153,34,140,56,155,47],
  ['L',159,33],['M',159,25],['L',159,26],['M',156,48],['Q',166,53,166,33],
  ['L',169,49],['Q',177,43,178,32],['C',174,59,196,42,191,35],['C',186,27,179,52,196,47],
  ['M',199,41],['L',205,41],['M',211,33],['Q',204,63,220,33],['L',218,50],['C',231,19,226,64,242,41],
  ['M',212,24],['L',212,25]
 ],'#bdeaff','#1883bb'));
 k.quad([-37,4.08,v+3.15],[44,4.08,v+3.15],[42,5.87,v+6.14],[-39,5.87,v+6.14],0xffffff,logo);
 k.shadow(0,v-2,120,21,true);
 for(const x of [-36,31]){
  k.block(x,v+3,.02,32,4.66,.4,0x9a5939);
  hedge(k,x,v+3,31,4.17,1.12);
 }
 // Red arrow, twin outlined supports, green steel cap.
 for(const x of [27,29])k.block(x,v+9,.03,.56,.74,9.1,pine);
 k.block(28,v+9,8.53,3.1,19,2.16,pine);
 k.block(28,v+9,10.66,3.1,15,.32,pine);k.block(28,v+9,10.91,3.1,11,.34,pine);
 const face=art(k,'mels-blade','#134334',(g,type)=>{
  g.lineWidth=2;g.strokeStyle='#ff9668';g.strokeRect(7,7,242,50);
  type('Mel’s',128,23,32,'#8cdfff',192,'italic bold','Georgia,serif');
  type('D R I V E - I N',128,46,17,'#ff7454');
 },129);
 for(const s of [-1,1]){
  const x=28+1.62*s;
  k.label(x,v+9,8.58,18.83,2.11,face,s===1?1:3);
  if(s===1)k.block(28,v+16.5,6.68,3,2.3,2.47,pine);
  k.bar([x,11,v+16.5],[x,6.29,v+16.5],.136,0xff683d);
  for(const dir of [1,-1])k.bar([x,6.25,v+16.5],[x,7.1,v+16.5+1.86*dir],.149,0xff683d);
 }
 palm(k,-52,v+1,14.6,9);palm(k,-57,-14,11.1,3);
}
function frite(k,{w,d,h}){
 const v=d/2,a=w/2,lemon=0xffd52d,green=0x253e2f;
 k.block(0,0,0,w,d,h,0xb47c51,k.art.pane('cafe',1,6),k.art.pane('cafe',1,4));
 k.hip(0,0,h,w+3,d+3,1.2,0x91452d,.57);
 k.block(0,0,h+1.13,w*.59,1.6,.18,0xbd683c);
 k.block(0,v,.01,w,.61,.56,0x8d5e42);
 door(k,0,v+.41,8,2.91);
 // Two small hedge-lined terraces with a central gap to the door.
 for(const i of [-1,1]){
  k.block(i*(a-.8),v+7.5,.02,2,15,.81,0x855739);
  k.block(i*17,v+14,.02,22,2,.42,0x926043);
  hedge(k,i*17,v+14,22,1.9,.52);
  for(const u of [5,16,27]){
   k.block(i*u,v+.23,.22,.48,.58,3.44,green);
  }
  k.block(i*16,v+.17,.56,21,.37,.1,lemon);
  k.trim(()=>{
   for(let j=0;j<13;j++)k.canopy(i*(7.2+j*1.62),v+14,.68,.83,.92,.19,[0xb74c32,0xee8e4e,0xf7dd8b],j,4,false);
  });
 }
 const span=w-2,step=span/17;
 for(let j=0;j<17;j++){
  const x=-span/2+j*step,r=x+step,color=j%2?green:lemon;
  k.quad([x,2.68,v+9],[r,2.68,v+9],[r,4.04,v],[x,4.04,v],color);
  k.wall(x+step/2,v+9,2.41,step,.27,undefined,0,color);
  k.quad([x,2.42,v+9],[r,2.42,v+9],[r-.6,2.25,v+9],[x+.6,2.25,v+9],color);
 }
 for(const x of [-27,-6,6,27])k.block(x,v+8.85,0,.45,.45,2.65,green);
 k.trim(()=>{
  for(const x of [-21,-11,11,21]){
   k.drum(x,v+6,0,.47,.47,.77,coal,6);
   k.drum(x,v+6,.77,2.78,2.78,.083,cream,10);
   for(const s of [-1,1]){
    k.block(x+2.32*s,v+6,.42,1.24,1.48,.1,0x9f5830);
    k.block(x+2.98*s,v+6,.42,.13,1.45,.53,green);
    for(const b of [-1,1])k.bar([x+2.71*s,0,v+6+b*.69],[x+2.33*s,.45,v+6+b*.59],.036,coal);
   }
   k.drum(x,v+6,.84,.33,.42,.19,0xb15b34,6);
  }
 });
 const title=art(k,'la-frite','#1b2d27',(g,type)=>{
  g.strokeStyle='#ffcc23';g.lineWidth=1.66;g.strokeRect(10,7,236,50);
  type('La Frite',128,26,30,'#ffd651',208,'italic bold','Georgia,serif');
  type('C A F É',128,47,12,'#ffd651');
 },144);
 k.block(0,v+9,2.49,21.8,1,1.33,green);
 k.label(0,v+9.56,2.53,21.3,1.22,title);
 const x=24,p=v+17;
 k.block(x,p,.02,1.03,1.31,5.85,green);
 k.block(x,p,4.48,2.35,11.7,2.33,green);
 for(const i of [-1,1])k.label(x+i*1.22,p,4.51,11.6,2.27,title,i===1?1:3);
 k.block(x,p,6.79,2.57,11.95,.12,lemon);
 shadeTree(k,-27,v+18,6.4,2,5.7);
}
function chamberlain(k,{w,d,h}){
 const v=d/2,a=w/2;
 k.block(0,-3,0,w-11,d-11,3.94,glass,k.art.pane('store',1,8),k.art.pane('office',1,9));
 k.block(0,0,3.89,w,d,h-3.89,0x284558);
 const glassWall=art(k,'chamberlain','#102c42',g=>{
  const colors=['#365269','#29465b','#415568','#486278','#20394d'];
  for(let i=0;i<18;i++)for(let j=0;j<9;j++){
   g.fillStyle=colors[(i*5+j*7+Math.floor(i/2))%5];g.fillRect(4+i*13.75,4+j*6.25,13,5.7);
  }
 });
 for(const s of [-1,1]){
  k.wall(0,(v+.14)*s,4,w,h-4.6,glassWall,s===1?0:2);
  k.block(a*s,0,3.66,3,d+4,h-3.33,white);
  k.wall(s*(a+1.61),13,3.92,48,h-4.99,glassWall,s===1?1:3);
  for(const z of [-11,3,15,27,39])k.block(s*(a+1.91),z,3.79,1.16,1.55,h-3.71,cream);
  k.block(0,s*v,3.59,w+2,2.77,.49,white);
  for(let x=-34;x<35;x+=11.33)k.block(x,(v+.72)*s,0,1.29,2.8,h+.52,white);
 }
 k.block(0,0,h-.49,w+3,d+5,.68,white);
 k.block(0,5,h,36,22,1.42,0xa5a299);
 k.block(0,v,2.88,36,14,.84,0xcdcab9);
 k.label(0,v+7.22,2.93,32,.72,k.art.sign('14724   V E N T U R A','#253e4a','#fff7d4'));
 for(const x of [-29,29]){
  k.block(x,v+8,0,17,8,.61,concrete);hedge(k,x,v+8,16,7,1.2);
  shadeTree(k,x,v+9,6.7,1,7.1);
 }
}

function cleaners(k,{w,d}){
 const v=d/2;
 k.block(0,0,0,w,d,4.62,0xd0ba93);
 k.block(0,0,4.21,w+.42,d+1,.32,0xa9754c);
 // The existing collectible window scenes are separate 3D installations
 // with their own painted signs, interactable objects and saved IDs.
 for(const x of [-17,9]){
  k.wall(x,v+.16,.2,22,2.74,k.art.pane('store',1,4));
  k.block(x,v+2,3.84,25,7,.24,0x294e46);
 }
 door(k,26,v,7,2.68);
 k.slab(0,v+29,w+5,27,asphalt,.022);
 for(let i=-3;i<=3;i++)k.slab(i*10,v+28,.28,24,cream,.036);
 shadeTree(k,29,v+9,6.5,3,7.33);
}
function beck(k,{w,d,h}){
 const a=w/2,v=d/2;
 k.block(0,-5,0,w-4,d-10,h,stone,k.art.pane('store',1,16),k.art.pane('office',2,10));
 k.block(0,v-1,3.76,w,11.5,.47,0x604434);
 k.block(0,v-1,4.22,w-2,8,3.69,0x3d4545,k.art.pane('office',1,16));
 k.block(0,0,7.7,w+2,d+5,.59,0xb89168);
 for(let x=-a+2;x<a;x+=(w-4)/11){
  k.block(x,v,0,1.61,3.12,7.84,0xa68566);
  k.block(x,v+.67,4.14,1.66,3.96,3.56,0xd6bd9e);
 }
 k.block(-18,v+4,2.95,51,9,.37,0x635446);
 k.wall(-18,v+8.75,3,48,.33,k.art.sign('B E C K    B U I L D I N G','#605241','#ffe8ae'));
 k.block(17,-22,h,62,30,1.52,0x7c7b72);
 for(const x of [-83,-48,12,41,80])shadeTree(k,x,v+14,7.33+x*.021,2,10);
 for(const x of [-65,56])k.block(x,v+7,.01,65,8,.44,0x9f7f64);
}
function casaVega(k,{w,d,h}){
 const v=d/2,a=w/2;
 k.block(0,-3,0,w,d-6,h,0xf3e5cc);
 k.block(-41,v-4,0,39,10,h+.31,0xf9eedc);
 k.hip(0,0,h,w+3,d+4,1.24,0x95442b,.66);
 // Spanish tile eave and three deep arches facing Ventura.
 k.quad([-a,3.98,v+3],[a,3.98,v+3],[a,h+.53,v-6],[-a,h+.53,v-6],0xa3472e,undefined,true);
 k.trim(()=>{for(let x=-a;x<=a;x+=2.17)k.bar([x,3.99,v+3.1],[x,h+.54,v-6],.068,0xc7623c)});
 for(const x of [-8,15,38]){
  k.wall(x,v-5.83,.29,18,3.37,k.art.pane('cafe',1,2));
  for(const u of [x-11,x+11])k.block(u,v-2,0,3,10,4.21,white);
  for(let i=0;i<14;i++){
   const p=j=>[x+9.77*Math.cos(j*pi/14),1.84+1.86*Math.sin(j*pi/14),v+2.79];
   k.quad(p(i),p(i+1),[p(i+1)[0],4.08,v+2.79],[p(i)[0],4.08,v+2.79],plaster);
  }
  k.block(x,v+2.13,.024,17,2.4,.73,plaster);hedge(k,x,v+1.4,17,3.15,1.19);
 }
 k.block(-41,v-.5,.02,17,4,3.72,0x552f24);
 door(k,-41,v+1.5,11,2.83);
 const sign=art(k,'casa-vega','#f7ebcf',(g,type)=>{
  type('Casa Vega',128,29,40,'#bf2123',232,'bold italic','Georgia,serif');
  type('M E X I C A N    F O O D',128,51,11,'#9f211d',190);
 });
 k.block(-41,v+1.55,3.62,32,2.07,2.36,plaster);
 k.label(-41,v+2.72,3.63,31.43,2.32,sign);
 k.block(-41,v+1,5.94,27,1.97,.22,rust);
 k.block(-41,v+1,6.14,16,1.77,.22,cream);
 k.block(-54,v+9,0,1,1,6.75,ink);k.block(-54,v+9,6.24,2,16,2.1,0xa72b25);
 for(const i of [-1,1])k.label(-54+1.11*i,v+9,6.34,15.7,1.91,sign,i===1?1:3);
 palm(k,54,v+5,13,2);shadeTree(k,28,v+7,5.54,0,6.2);
}
function pizza(k,{w,d,h}){
 const v=d/2;
 k.block(0,0,0,w,d,h,0xb57450,k.art.pane('cafe',1,8));
 k.block(0,0,h-.34,w+3,d+3,.4,0xf3e2b4);
 k.hip(0,0,h,w,d,1.64,0x734338,.72);
 for(const x of [-43,-21,20,43])k.block(x,v,.03,3.56,2.42,h-.3,0xc08454);
 door(k,0,v,11,2.75);
 k.quad([-45,2.63,v+8],[45,2.63,v+8],[45,3.63,v],[-45,3.63,v],0x224a39);
 k.block(0,v+8,2.36,90,.53,.3,0x215739);
 k.label(0,v+.21,3.72,63,.75,k.art.sign('ANTONIO’S   •   PIZZERIA','#863827','#ffdea3','serif'));
 const arrow=art(k,'antonios','#195a36',(g,type)=>{
  type('Antonio’s',129,28,37,'#ffefb8',182,'bold italic','Georgia,serif');
  type('P I Z Z A',130,47,12,'#edca7c');
  g.strokeStyle='#fff8bf';g.lineWidth=1.41;
  for(let i=0;i<12;i++)g.strokeRect(16+i*19,9,2,1);
 });
 k.block(31,v+4,.04,.75,.75,7.44,0x42604c);
 k.block(31,v+4,6,1.25,20,1.47,0x21613a);
 for(const s of [1,-1]){
  k.label(31+s*.71,v+4,6.01,20,1.44,arrow,s===1?1:3);
  k.bar([31+s*.82,7.87,v+7],[31+s*.82,6.73,v+18],.51,0x21613a);
  k.bar([31+s*.82,5.54,v+7],[31+s*.82,6.73,v+18],.51,0x21613a);
 }
 for(const i of [-26,25])hedge(k,i,v+10,31,5,.8);
}
function colonial(k,{w,d,h}){
 const v=d/2;
 k.block(0,0,0,w,d,h,plaster);
 k.hip(0,0,h,w+4,d+4,3.6,0x454347,.86);
 k.block(0,v,h-.37,w+2,3,.45,white);
 for(let i=-2;i<=2;i++){
  const x=i*36;
  k.block(x,v+.37,0,31,1.2,4.26,0x54594f,k.art.pane('store',1,4));
  k.block(x,v+1.3,4.14,32,2.31,.42,0x4d5344);
  k.block(x+17,v+.42,0,2.56,2,h,cream);
  k.block(x,v-3,6.59,11,6,1.89,plaster);
  k.wall(x,v+.17,6.76,7,1.36,k.art.pane('condo',1,2));
  k.hip(x,v-2.4,8.47,13,8,.64,0x474a43,.14);
 }
 door(k,0,v+1.07,12,3.22);
 k.wall(0,v+.29,4.98,35,.91,k.art.sign('13814','#eee4d2','#1e3f42','serif'));
 for(const x of [-64,-21,26,62]){
  k.block(x,v+8,.04,8,8,.51,stone);shadeTree(k,x,v+8,6.75,1,6.89);
 }
}
function apartments(k,{w,d,h}){
 const v=d/2,a=w/2;
 k.block(0,-33,.01,w,32,h,plaster,k.art.pane('condo',2,12),k.art.pane('condo',2,3));
 k.hip(0,-33,h,w+4,35,1.49,0x70604f,.8);
 k.slab(0,16,73,85,0x798e4a,.026);
 k.slab(0,20,8,86,0xc8bfad,.032);
 k.slab(0,13,78,6,0xc8bfad,.033);
 for(const s of [-1,1]){
  const x=s*(a-20);
  k.block(x,16,.01,40,66,h,0xf2e6cd,k.art.pane('condo',2,4),k.art.pane('condo',2,6));
  k.hip(x,16,h,45,72,2.16,0x715d45,.26);
  hedge(k,x,v+4,37,5,.92);
  shadeTree(k,s*23,21,9,1,11.31);
  for(const z of [-8,33])hedge(k,s*17,z,16,7,.65);
 }
 k.wall(-56,v+.22,2.92,11,.51,k.art.sign('4301','#ebe3d6','#38322a','serif'));
}

const builders={shops:cleaners,beck,vega:casaVega,pizza,colonial,'court-yard':apartments,mirror:bank,hamlet,chevron,newsstand,sherman,mels,frite,fins:chamberlain};
export function buildVentura(k,o){
 const build=builders[o.kind];
 if(!build)return false;
 footing(k,o);build(k,o);return true;
}
