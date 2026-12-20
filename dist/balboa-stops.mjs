import {arcadePlan,comicPlan,cabinets} from './balboa-stops-plan.mjs';
import {arcadeArt,comicArt} from './balboa-art.mjs';
import {white,asphalt,chrome,ink} from './valley-fixtures.mjs';

const iron=0x342e33,plaster=0xf2ebd8,ochre=0xd7a369,night=0x181527,bronze=0x664f45;
const glow=0xffedbd,wine=0xb93226;

// It's a small strip of shops rather than a shopping mall. Bring the
// sidewalk up to the door and leave a continuous path between the stalls.
function shop(k,o,p,arcade){
 const {w,d,h,apron}=o,x=w/2,z=d/2,door=p.door,top=p.ceiling;
 const stone=arcade?plaster:ochre,frame=arcade?bronze:0x154849,end=arcade?24:23;
 const wall=arcade?night:0xf5e6c6;
 k.slab(0,apron/2,w+2*(o.pad??6),d+apron,asphalt,.014,true);
 k.slab(0,z+apron-2.5,w+2*(o.pad??6),5,0xccc4b3,.025);
 k.slab(0,z+4,w+3,9,0xdbcdb9,.035);
 for(const i of [-1,1]){
  for(let j=0;j<3;j++){
   const u=i*(7+j*10);
   k.slab(u,z+19,.35,19,0xf1eee0,.033);
   if(j<2)k.block(u+i*5,z+10,.02,6.33,.8,.11,white);
  }
  k.block(i*(x-.72),0,.02,1.44,d,h-.15,stone);
  k.wall(i*(x+.06),0,.06,d,.48,undefined,i>0?1:3,arcade?0xbbafa2:0x34605b);
  for(const v of [z-2,-z+2])k.block(i*x,v,.04,.61,1.25,h-.19,plaster);
  k.wall(i*(x+.09),-z+10,.08,4.18,2.33,undefined,i>0?1:3,0x706b61);
  k.wall(i*(x+.18),-z+10,.09,3.8,2.26,undefined,i>0?1:3,0xaba699);
  k.wall(i*(x-1.52),0,.04,d-2.5,top,undefined,i>0?3:1,wall);
  k.block(i*(x+end)/2,z-.74,0,x-end,1.52,top,stone);
  const span=end-door,u=i*(door+end)/2;
  k.tintedPane(u,z-.7,.12,span,2.75,0);
  k.tintedPane(u,z-.76,.12,span,2.75,2);
  for(const v of [door+.18,end-.15])k.block(i*v,z-.63,.04,.35,1.17,3,frame);
  k.block(u,z-.53,0,span,1.09,.15,frame);
  k.block(u,z-.47,.6,span,.52,.064,frame);
  k.block(u,z-.49,2.8,span,1.02,.15,frame);
  // The open glass double doors fold back against the shop windows.
  k.tintedPane(i*door*1.52,z+.31,.17,door,2.39,0);
  for(const v of [door+.08,door*2])k.block(i*v,z+.32,.06,.34,.41,2.62,frame);
  for(const y of [.09,1.19,2.57])k.block(i*(door*1.5),z+.33,y,door+.2,.48,.098,y===1.19?chrome:frame);
  k.block(i*(2*door-.48),z+.63,.87,.16,.29,.71,chrome);
 }
 k.block(0,-z+.72,.01,w,1.44,top,stone);
 k.wall(0,-z+1.52,.04,w-2.9,top,undefined,0,wall);
 k.block(0,z-.63,2.59,2*door,1.21,.35,frame);
 k.block(0,z-.8,2.9,2*end,1.56,top-2.9,stone);
 k.slab(0,0,w-2,d-2,arcade?0x28223d:0x9a7760,.043);
 k.slab(0,z-1,2*door,7,arcade?0x582a3f:0x245251,.049);
 k.block(0,0,top,w,d,h-top-.12,stone,null,null,0x9a9993);
 k.slab(0,0,w-2,d-2,arcade?0x25202b:0xdbcdb7,top-.015);
 for(const i of [-1,1]){
  k.block(0,i*(z-.56),h-.17,w+1,1.09,.17,plaster);
  k.block(i*(x-.44),0,h-.17,1.18,d,.17,plaster);
 }
 k.trim(()=>{
  for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){
   const u=i*x*.55,v=j*z*.61;
   k.block(u,v,top-.15,9,2,.12,iron);
   k.lightPanel([u-4,top-.16,v-.83],[u+4,top-.16,v-.83],[u+4,top-.16,v+.83],[u-4,top-.16,v+.83],k.art.blank);
  }
 });
}
function arcadeFront(k,o,a){
 const z=o.d/2;
 k.block(0,z+.02,2.98,69,1.04,2.7,0xeee8d8);
 k.block(0,z+.44,5.68,76.5,1.35,.18,white);
 k.block(0,z+.19,2.9,69.5,1.3,.09,white);
 k.trim(()=>{
  for(let i=-42;i<=42;i++)k.wall(i*.79,z+.61,3.01,.074,2.63,undefined,0,0xb7b2a4);
  for(const s of [-1,1]){
   for(let n=1;n<=31;n++){
    k.wall(31*s,z+.074,n*.18,13,.012,undefined,0,0xc7beac);
    if(n<16)for(let t=0;t<4;t++)k.wall(s*(25+n%2*1.5+t*3),z+.087,n*.18,.047,.18,undefined,0,0xccc2af);
   }
  }
 });
 k.block(0,z+1,3.43,42,1.46,2.07,0x637085);
 k.label(0,z+1.85,3.52,41.5,1.88,a.title);
 k.label(-18.9,z-.44,2.18,7,.59,a.atm);
 k.label(17,z-.44,2.06,6,.45,a.open);
 k.label(17,z-.44,2.56,4.5,.26,a.number);
 // Low steel rack at the edge of the sidewalk.
 k.trim(()=>{
  for(const v of [z+5,z+7]){
   for(let i=0;i<7;i++)k.bar([-34+i*1.32,.04,v],[-34+i*1.32,.84,v],.048,chrome);
   k.bar([-34,.84,v],[-26,.84,v],.064,chrome);
  }
 });
}
// A cabinet has a recessed, tilted CRT, a control shelf, a raised illuminated
// marquee and a separate coin return. Rotate the profile into each bank.
function upright(k,u,v,dir,index,art){
 const c=dir===0?1:0,s=dir===1?1:dir===3?-1:0;
 const p=(x,y,z)=>[u+c*x+s*z,y,v-s*x+c*z];
 const face=(x,y,a,b,z)=>k.lightPanel(p(-x,y,z),p(x,y,z),p(x,a,b),p(-x,a,b),art.screen);
 const tint=[0x104a81,0x952732,0x452c61,0x186865,0x202b40,0x324796][index%6];
 const contour=[[-1.78,.05],[1.19,.05],[1.19,.77],[1.81,.86],[1.81,.98],[.81,1.02],[.18,1.59],[1.4,1.67],[1.4,1.91],[-1.78,1.93]];
 for(let i=0;i<contour.length;i++){
  const [a,y]=contour[i],[b,top]=contour[(i+1)%contour.length];
  k.quad(p(-1.37,y,a),p(1.37,y,a),p(1.37,top,b),p(-1.37,top,b),i===3?tint:0x151420);
 }
 for(const side of [-1,1]){
  const edge=contour.map(([z,y])=>p(1.37*side,y,z));
  for(let j=0;j<edge.length;j++)k.quad(p(1.37*side,1,-.38),edge[j],edge[(j+1)%edge.length],null,tint);
  if(index%6===1){
   const a=side*1.392;
   for(const [y,col] of [[.26,0xe33934],[.45,0xffad36],[.64,glow]])
    k.quad(p(a,y,.92),p(a,y+.13,.92),p(a,y+1.04,-1.55),p(a,y+.91,-1.55),col);
  }
 }
 face(1.06,1.074,1.55,.27,.805);
 k.label(u+s*1.46,v+c*1.46,1.674,2.5,.214,art.panel,dir);
 k.label(u+s*1.25,v+c*1.25,.53,1.31,.094,art.coins,dir);
 // Little ball top and colour-coded buttons at hand height.
 const [x,,b]=p(-.63,0,1.22);
 k.drum(x,b,.971,.125,.125,.137,chrome,4,1,false);
 k.drum(x,b,1.095,.176,.176,.092,0xef4533,6);
 for(let j=0;j<3;j++){
  const [x,,z]=p(.22+j*.32,0,1.29);
  k.disk(x,z,.999,.13,.13,[0xffad36,0x6fffc5,0xd34746][j],5);
 }
}
function arcadeFloor(k,o,a){
 const {counter,change,booth,pinballs}=arcadePlan;
 // The ribbed orange band becomes a skyline mural on the three long walls.
 k.wall(0,-40.39,1.43,73,2.2,a.street);
 for(const s of [-1,1])for(const v of [-19.8,19.8])k.wall(s*36.38,v,1.44,39.6,2.18,a.street,s>0?3:1);
 const fixture=([u,v,w,d,h],ink)=>k.block(u,v,.05,w,d,h-.05,ink);
 fixture(counter,0x9d3e30);fixture(change,iron);fixture(booth,0x453542);
 k.block(-20,31,.99,22.22,5.86,.093,0xceaa72);
 k.block(-21,31,1.08,3.14,2.9,.44,iron);
 k.block(-20,31,2.53,18,1.28,.7,wine);
 k.label(-20,30.28,2.59,17,.58,a.snacks,2);
 k.label(-29.58,19,1.39,5.39,.4,a.change,1);
 k.wall(-29.58,19,.6,3.73,.32,undefined,1,0x878279);
 k.wall(-29.58,31,1.97,8.72,.48,undefined,1,0x285c49);
 k.wall(-29.58,31,.82,9.65,.9,k.art.pane('store'),1);
 k.trim(()=>{
  for(let i=0;i<9;i++){
   k.drum(-16.7+i*.76,31,1.08,.29,.29,.28,[0xe52e25,0x5076bd,0xe4bd45][i%3],6);
   k.disk(-16.7+i*.76,31,1.372,.24,.24,chrome,6);
  }
  for(let i=-3;i<=3;i++)k.block(0,i*11,3.49,73,.68,.13,0x403844);
  for(const [u,v,d,n] of arcadePlan.rows)k.shadow(u,v,d?7:n*2.83,d?n*2.83:7,true);
  for(let i=-7;i<=7;i++)for(const x of [-24,-4,4,24]){
   const v=i*4.55,c=[0x664069,0x36536d,0x91504d][(i+8)%3];
   k.quad([x,.051,v+1],[x+.7,.051,v],[x,.051,v-1],[x-.7,.051,v],c);
  }
  cabinets((x,v,d,i)=>upright(k,x,v,d,i,a.games[i%6]));
  pinballs.forEach(([x,v],i)=>{
   for(const s of [-1,1])for(const t of [-1,1])k.block(x+s*1.36,v+t*2.7,.04,.22,.22,.75,chrome);
   k.block(x,v,.69,3.4,6.2,.27,iron);
   k.block(x,v+2.7,.94,3.38,.84,.8,0x3e3452);
   k.label(x,v+2.16,1.01,3,.64,a.games[i+1].screen,2);
   k.lightPanel([x+1.5,.97,v-2.9],[x-1.5,.97,v-2.9],[x-1.5,1.07,v+2.1],[x+1.5,1.07,v+2.1],a.games[i*2].screen);
   k.label(x,v-3.21,.734,2.98,.19,a.games[[4,2,3][i]].panel,2);
  });
 });
}
export function buildFamilyFun(k,o){
 const a=arcadeArt(k);
 shop(k,o,arcadePlan,true);arcadeFront(k,o,a);arcadeFloor(k,o,a);
}

// The plaza on Vanowen has stepped stucco gables, white edging and
// a small medallion in the arch. This bay faces west onto Balboa.
function comicFront(k,o,a){
 const z=o.d/2;
 k.block(0,z+.56,3.14,60.34,2.8,2.29,ochre);
 k.block(0,z+1.54,3.04,61,4.83,.18,plaster);
 k.block(0,z+1.89,5.43,61,1,.18,plaster);
 k.block(0,z+1.01,5.58,29,2.6,.33,ochre);
 k.block(0,z+1.12,5.9,29.8,2.88,.12,plaster);
 // Short curved parapet with its own front, back and coping.
 const point=i=>[10.45*Math.sin(i*Math.PI/20),5.92+1.74*Math.cos(i*Math.PI/20)];
 for(let i=-10;i<10;i++){
  const [x,y]=point(i),[u,t]=point(i+1),v=z+2.42,b=z-.78;
  for(const f of [v,b])k.quad([x,5.87,f],[u,5.87,f],[u,t,f],[x,y,f],ochre);
  k.quad([x,y,v],[u,t,v],[u,t,b],[x,y,b],plaster,k.art.blank,true);
  k.bar([x,y,v],[u,t,v],.145,plaster);
 }
 for(const [size,c,v] of [[2.14,plaster,2.5],[1.32,0xb37749,2.6]]){
  k.quad([0,6.78-.31*size,z+v],[size,6.78,z+v],[0,6.78+.31*size,z+v],[-size,6.78,z+v],c);
 }
 k.label(0,z+2.16,3.26,41,2.1,a.title);
 k.label(17.1,z-.32,2.16,7.4,.56,a.open);
 for(const s of [-1,1]){
  k.block(s*26.3,z+.29,.04,3.3,2,3.02,plaster);
  k.block(s*26.3,z+.57,.06,3.82,2.48,.49,0x35635b);
  k.bar([s*26.3,2.25,z+1.24],[s*26.3,2.25,z+3.64],.093,iron);
  k.drum(s*26.3,z+3.52,2.23,.35,.35,.2,bronze,8,2);
  k.drum(s*26.3,z+3.52,2.41,.65,.65,.29,glow,9,1.45);
  k.drum(s*26.3,z+3.52,2.7,.94,.94,.23,glow,9,.46);
  // The two display panels flank an unobstructed doorway.
  k.block(s*17,z-2,.05,10.55,.85,1.72,0x80573e);
  k.label(s*17,z-1.43,1.48,10,.29,s<0?a.arrivals:a.back);
  for(let i=-1;i<=1;i++)k.label(s*17+3.22*i,z-1.43,.16,2.91,1.28,a.covers[4+(i-1)*s]);
  k.block(s*13,z-.65,.08,.24,.44,2.74,bronze);
 }
}
function comicFloor(k,o,a){
 const {counter,shelves,bins,spinner:[x,z]}=comicPlan;
 const wood=0x6e402e,trim=0xa0613b;
 for(const [u,v,w,d,h] of shelves)k.block(u,v,.05,w,d,h-.05,wood);
 for(const s of [-1,1]){
  // Art runs along the three inside walls in four staggered rows.
  for(let j=0;j<4;j++){
   const y=.19+j*.559;
   k.block(s*25.06,0,y-.055,.78,44,.083,trim);
   k.block(s*13.54,-23.03,y-.055,27,.69,.083,trim);
   for(let i=0;i<4;i++){
    const books=(i+j)%2||j===0?a.spines[(i+j+1)%2]:a.rack;
    k.wall(s*25,-16.4+i*10.94,y,10.58,.51,books,s===1?3:1);
   }
   for(let i=0;i<2;i++)k.wall(s*(6.25+i*12.47),-22.93,y,12.12,.51,(i+j)%3===0?a.spines[i]:a.rack);
  }
  for(const u of [7,19]){
   k.block(s*u,-22.26,.69,4.84,.3,1.81,iron);
   k.label(s*u,-22.05,.76,4.44,1.65,u===7?(s<0?a.poster:a.covers[1]):a.covers[s<0?4:0]);
  }
  k.shadow(s*24,0,6,46,true);
  k.label(s*13,-26.3,2.62,17,.55,s<0?a.arrivals:a.back);
 }
 k.trim(()=>{
  for(const [u,v] of bins){
   k.block(u,v,.06,5.64,24,.8,wood);
   k.block(u,v,.79,5.75,24.16,.1,trim);
   for(let j=-2;j<=2;j++){
    k.block(u,v+4.72*j,.89,5.32,4.46,.17,0xe8dcc1);
    for(let i=0;i<7;i++)k.slab(u,v+4.72*j-1.85+.6*i,5.17,.17,[0xc9b5a4,0x987666,0x3d6659][(i+j+3)%3],1.073);
    k.block(u,v+4.72*j-1.91,.88,5.25,.11,.31,0xf2ecd7);
   }
   k.label(u,v+12.1,.34,5.27,.32,u<0?a.arrivals:a.back);
   for(const j of [-2,0,2]){
    k.block(u,v+j*4.7-1.89,1.07,1.3,.12,.48,wood);
    k.wall(u,v+j*4.7-1.75,1.083,1.15,.48,a.covers[(j+3+Math.abs(u))%8]);
   }
   k.shadow(u,v,8.9,26.5,true);
  }
  // Freestanding spinner with four faces and a weighted circular foot.
  k.drum(x,z,.04,2.05,2.05,.16,iron,12,.8);
  k.drum(x,z,.2,.23,.23,1.65,chrome,6);
  for(let row=0;row<3;row++){
   const y=.26+row*.52;k.block(x,z,y,3.14,3.14,.51,bronze);
   for(let f=0;f<4;f++)k.wall(x+[0,1.69,0,-1.69][f],z+[1.69,0,-1.69,0][f],y+.024,1.1,.45,a.covers[(f+3*row)%8],f);
  }
  const [u,v,w,d,h]=counter;
  k.block(u,v,.04,w,d,h-.04,wood);
  k.block(u,v,h-.08,w+.25,d+.21,.1,trim);
  k.block(u,v+2,h,3.24,4,.32,0xdfd2a9);
  k.block(u,v+1,h+.31,2.94,1.8,.3,iron);
  for(let i=0;i<4;i++){
   k.block(u,v-7.52+i,.01+h,5,.88,.32,plaster);
   k.block(u+.25,v-7.51+i,.19+h,3.32,.88,.12,[wine,ink,0x277788,0x87699a][i]);
  }
 });
}
export function buildComicKid(k,o){
 k.period('early',()=>{
  const a=comicArt(k);
  shop(k,o,comicPlan,false);comicFront(k,o,a);comicFloor(k,o,a);
 });
}
