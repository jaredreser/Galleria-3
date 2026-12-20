// Sherman Oaks, store 85. The dining room opens both onto Van Nuys
// and the patio. Follow the lane around the kitchen to the two windows.
import {burgerArt} from './in-n-out-art.mjs';
import {burgerLot,dining,entrances,onFacade} from './in-n-out-plan.mjs';
import {palm,palmCrown,parkedCar,asphalt} from './valley-fixtures.mjs';

const red=0xd51426,maroon=0x96192a,cream=0xf9f3e5,white=0xfffcf4,shadow=0xc5b8a9,
 chrome=0xb9c1bd,ink=0x253436,teal=0x284852,clay=0xc29674,gold=0xffcc19;

// Rotate each assembly as a unit. Maintain corner order and the reading
// direction of the illuminated faces around the second doorway.
function facade(k,f){
 const {dir}=f;
 const xyz=([x,y,z])=>{
  const [u,v]=onFacade(f,x,z);
  return [u,y,v];
 };
 const panel=name=>(s,t,y,w,h,uv,side=0,color)=>{
  const [x,z]=onFacade(f,s,t);
  k[name](x,z,y,w,h,uv,(side+dir)%4,color);
 };
 return {
  block(s,t,y,w,d,h,color){
   const [x,z,width,depth]=onFacade(f,s,t,w,d);
   k.block(x,z,y,width,depth,h,color);
  },
  slab:(s,t,w,d,...rest)=>k.slab(...onFacade(f,s,t,w,d),...rest),
  shadow:(s,t,w,d,...rest)=>k.shadow(...onFacade(f,s,t,w,d),...rest),
  wall:panel('wall'),label:panel('label'),
  quad:(a,b,c,d,...p)=>k.quad(xyz(a),xyz(b),xyz(c),d&&xyz(d),...p),
  light:(...corners)=>k.lightPanel(...corners.map(xyz),k.art.blank)
 };
}

function awning(k,m,s,w,art){
 const l=s-w/2,r=s+w/2,n=Math.round(w/2);
 m.quad([l,2.85,3.7],[r,2.85,3.7],[r,3.77,0],[l,3.77,0],red);
 for(const x of [l,r])m.quad([x,2.85,0],[x,2.85,3.7],[x,3.77,0],null,maroon);
 m.block(s,1.85,2.52,w,3.7,.33,white);
 k.trim(()=>{
  for(let j=0;j<n;j++)m.label(l+(j+.5)*w/n,3.74,2.52,w/n,.33,art.palm);
  for(const sign of [-1,1])for(let j=0;j<2;j++)
   m.label(s+sign*(w/2+.05),.925+1.85*j,2.52,1.85,.33,art.palm,sign>0?1:3);
 });
}

function storefront(k,f,art){
 const m=facade(k,f),{ceiling,portal}=dining;
 function wall(a,b){
  const x=(a+b)*.5,w=b-a;
  m.block(x,-.5,.025,w,1,ceiling-.025,cream);
  m.block(x,-.5,.97,w,1.12,.27,red);
  m.block(x,-.5,.03,w,1.08,.11,shadow);
 }
 // Two deep window bays, divided lights and red canvas shades. The west
 // corner opens straight into the dining room, with the booths visible.
 for(const [s,w] of f.shades){
  const l=s-w/2;
  m.block(s,-.5,.03,w,1,.94,cream);
  m.block(s,-.48,.93,w,1.21,.07,shadow);
  m.block(s,-.5,2.83,w,1,ceiling-2.83,cream);
  if(f.dir&&s>0)m.wall(s,-.3,1,w,1.83,undefined,0,teal);
  else{
   const [u,v]=onFacade(f,s,-.21);
   k.tintedPane(u,v,1,w,1.83,f.dir);
  }
  for(let i=0;i<=4;i++)m.block(l+w*i/4,-.17,.99,.21,.32,1.86,chrome);
  for(const y of [1,2.46,2.8])m.block(s,-.17,y,w,.29,.059,chrome);
  awning(k,m,s,w,art);
 }
 const [[a,w],[b,d]]=f.shades;
 wall(f.ends[0],a-w/2);wall(a+w/2,-4.25);
 wall(4.25,b-d/2);wall(b+d/2,f.ends[1]);
 // Recessed door and the two broad, banded piers that carry the tower.
 m.block(0,-.5,2.69,8.5,1,ceiling-2.69,cream);
 m.block(0,-.45,2.31,8.5,.5,.38,teal);
 for(const y of [2.28,2.62])m.block(0,-.46,y,8.62,.67,.071,chrome);
 m.slab(0,2.64,8.45,5,0x80554a,.054);
 for(const sign of [-1,1]){
  const x=7*sign;
  m.block(x,4.8,.03,4.6,4.4,3.17,cream);
  m.block(x,4.8,.97,4.69,4.54,.27,red);
  m.block(sign*4.19,-.5,.03,.33,1.14,2.68,chrome);
  m.block(sign*4.36,1.5,.03,.23,3.81,2.3,chrome);
  for(const y of [.21,1.1,2.14])m.block(sign*4.31,1.48,y,.35,3.78,.094,ink);
  m.block(sign*4.15,2.77,.8,.17,.21,.47,chrome);
 }
 m.block(0,2,3.58,18.6,10,portal-3.87,white);
 m.block(0,2,3.19,18.96,10.28,.39,cream);
 m.block(0,2,portal-.5,19,10.33,.08,shadow);
 m.block(0,2,portal-.42,19.58,10.9,.23,cream);
 m.block(0,2,portal-.19,20.28,11.52,.19,white);
 m.label(0,7.14,3.83,12.43,2.13,art.portal);
 m.label(0,7.26,3.205,5.23,.335,art.address);
 m.light([-.85,3.18,3.7],[.85,3.18,3.7],[.85,3.18,5.4],[-.85,3.18,5.4]);
}

function serving(k,u,v,y){
 // A red tray, a bun with visible fillings, fries and a striped shake cup.
 k.block(u,v,y,1.56,.98,.037,red);
 for(const [dy,c] of [[.04,0xd09447],[.079,0x703731],[.105,gold],[.122,0x79a146],[.15,0xf4b658]])
  k.drum(u-.36,v,dy+y,.27,.27,.04,c,7,dy===.15?.71:1);
 k.block(u+.19,v+.13,y+.045,.47,.46,.069,white);
 for(let i=0;i<4;i++)k.block(u+.017+.11*i,v+.07*i,y+.106,.074,.48,.035,gold);
 k.drum(u+.47,v-.24,y+.04,.136,.136,.19,cream,8,1.32);
 k.drum(u+.47,v-.24,y+.154,.177,.177,.033,red,8);
 k.drum(u+.47,v-.24,y+.222,.2,.2,.022,white,8);
 k.bar([u+.47,y+.24,v-.24],[u+.5,y+.35,v-.24],.013,red);
}
function diningRoom(k,art){
 const {ceiling,counter:[x,z,w,d,h]}=dining;
 k.slab(0,16,63.5,49,clay,.046);
 k.slab(0,17,61,45,0xd8af87,.05);
 k.block(x,z,.045,w,d-.29,h-.13,0xb73b27);
 k.block(x,z,h-.09,w+.14,d,.09,white);
 k.block(x,z+d/2,.06,w,.21,.14,ink);
 k.block(x,z+d/2,.8,w,.21,.064,cream);
 const [s,t,sw,sd]=dining.station,[f,g,fw,fd]=dining.fountain;
 k.block(s,t,.04,sw,sd,1,chrome);
 k.block(f,g,.04,fw,fd-1,2.12,chrome);
 k.block(25,1.05,.84,10,.16,1.13,ink);
 k.block(25,1.15,1.85,10.4,.23,.33,red);
 k.block(-4,-6.91,.04,47,.5,2.02,chrome);
 k.block(-4,-6.58,1.21,46,.5,.76,ink);
 k.block(-4,-6.35,1.21,46,.53,.09,white);
 k.block(-4,-6.35,1.88,46,.53,.09,white);
 k.block(-6,-2.7,2.23,40,2,ceiling-2.23,red);
 k.label(-6,-1.63,2.34,39.2,1.16,art.menu);
 for(const [u,v] of dining.booths){
  k.shadow(u,v,11,9.9,true,.056);
  for(const side of [-1,1]){
   k.block(u,v+side*3.22,.055,9.8,2.66,.38,0x754738);
   k.block(u,v+side*3.22,.43,9.97,2.83,.098,red);
   k.block(u,v+side*4.24,.48,10,.76,.73,red);
   k.block(u,v+side*4.24,1.04,10.05,.78,.059,cream);
  }
  k.block(u,v,.055,3.1,1.4,.71,ink);
  k.block(u,v,.71,8.8,3.65,.054,chrome);
  k.block(u,v,.764,8.8,3.65,.047,white);
 }
 k.trim(()=>{
  for(let i=-30;i<=30;i+=3)k.slab(i,17,.04,45,0xb68963,.052);
  for(let i=-4;i<=39;i+=3)k.slab(0,i,61,.04,0xb68963,.052);
  for(const u of [-23,-9,6]){
   k.block(u,0,1.05,2.16,1.61,.12,ink);
   k.block(u,-.06,1.15,2.25,.46,.28,ink);
   k.block(u,.2,1.22,1.77,.088,.13,0x6fbed3);
  }
  for(let i=0;i<7;i++){
   const u=21.4+1.19*i;
   k.block(u,1.27,1.52,1,.48,.26,[red,cream,0x3d7c53,0xe59732][i%4]);
   k.block(u,1.32,1.39,.43,.32,.15,chrome);
  }
  k.block(f,1.34,.81,fw,1.27,.068,chrome);
  for(const u of [s-.71,s+.71]){
   k.drum(u,1.19,1.04,.42,.42,.19,cream,8,1.14);
   k.drum(u,1.19,1.23,.49,.49,.06,red,8);
  }
  k.block(s,-.74,1.04,2.44,1.45,.24,white);
  for(let i=0;i<6;i++){
   const u=-24+8*i;
   k.block(u,-5.92,1.31,.34,.21,.57,chrome);
   for(const v of [u+2,u+4,u+6]){
    k.block(v,-5.96,1.31,1.47,.8,.115,cream);
    k.block(v,-5.96,1.42,1.54,.85,.044,red);
   }
  }
  for(const u of [-22,-8,7]){
   k.block(u,-5.83,.97,11,1.7,.1,white);
   for(const x of [u-3,u,u+3])k.drum(x,-5.83,1.08,.49,.49,.16,white,7);
  }
  for(const x of [-25,-13,0,13,25])for(const v of [6,19,33]){
   const y=ceiling-.019;
   k.lightPanel([x-2,y,v-1.13],[x+2,y,v-1.13],[x+2,y,v+1.13],[x-2,y,v+1.13],k.art.blank);
  }
  for(const [i,[u,v]] of dining.booths.entries()){
   k.block(u+3,v,.82,.75,.65,.19,chrome);
   if(i%2)serving(k,u-1,v,.812);
  }
  serving(k,-16,1,1.04);
  for(let i=0;i<15;i++)k.label(-30.94,3.6+2.4*i,1.71,2.4,.49,art.palm,1);
 });
}

function kitchenExterior(k){
 const {roof,vents}=dining;
 // Louvered service door and exhaust grille along the rear alley.
 k.block(7,-41.1,.04,6.8,.43,2.36,chrome);
 k.wall(7,-41.37,.09,6.12,2.22,undefined,2,0x9a9e96);
 k.block(9,-41.47,1.05,.82,.15,.106,ink);
 k.block(-15,-41.14,2.24,10,.37,1.16,chrome);
 for(const [u,v] of vents){
  k.block(u,v,roof,9,7,.16,ink);
  k.block(u,v,roof+.16,8.72,6.78,.6,chrome);
  k.disk(u,v,roof+.766,2.85,2.85,ink,12);
 }
 k.trim(()=>{
  for(let i=0;i<6;i++){
   k.wall(-15,-41.4,2.29+i*.19,9.44,.1,undefined,2,ink);
   k.wall(7,-41.43,.36+i*.076,4.57,.046,undefined,2,ink);
  }
  for(const [u,v] of vents){
   for(const r of [-1.62,-.54,.54,1.62])k.slab(u+r,v,.24,5.43,chrome,roof+.779);
   k.disk(u,v,roof+.79,.72,.72,chrome,7);
  }
 });
}

function picnicTable(k,u,v){
 k.shadow(u+.6,v-.6,19,15);
 k.drum(u,v,.04,1.4,1.4,.71,shadow,8,.63);
 k.drum(u,v,.75,3,3,.11,0xded1b9,12);
 k.drum(u,v,.86,.2,.2,1.77,chrome,6);
 const pt=(angle,r,y)=>[u+r*Math.sin(angle),y,v+r*Math.cos(angle)];
 for(let i=0;i<12;i++){
  const a=Math.PI*i/6,b=Math.PI*(i+1)/6,c=i%2?white:red;
  k.quad(pt(a,6.2,2.3),pt(b,6.2,2.3),[u,2.7,v],null,c);
  k.quad(pt(a,6.2,2.18),pt(b,6.2,2.18),pt(b,6.2,2.3),pt(a,6.2,2.3),c);
  if(i%3===0){
   const [x,,z]=pt(a,4.44,0);
   k.drum(x,z,.04,.62,.62,.37,shadow,7);
   k.drum(x,z,.41,1,1,.087,cream,7);
  }
 }
}
function agave(k,u,v,i){
 k.shadow(u,v,6.5,6.5);
 for(let j=0;j<9;j++){
  const a=j*2.4+i,r=1.34+.63*Math.sin(j*7+i);
  const x=Math.sin(a),z=Math.cos(a);
  k.quad([u+.49*z,.06,v-.49*x],[u-.49*z,.06,v+.49*x],
   [u+x*r,.62+.29*Math.sin(i+j),v+z*r],null,[0x72923a,0x446c4a,0x95ad57][j%3]);
 }
}
function crossedPalm(k,u,v,h,lean){
 // Taper the sloping trunk and flare its foot along the same axis.
 const ring=(i,t,r)=>[u+t*lean+r*Math.sin(i*Math.PI/3),t*h,v+r*Math.cos(i*Math.PI/3)];
 const bands=[[0,1.24],[.055,.79],[.35,.66],[.67,.55],[.95,.47]];
 for(let i=0;i<6;i++)for(let j=1;j<bands.length;j++){
  const a=bands[j-1],b=bands[j];
  k.quad(ring(i,...a),ring(i+1,...a),ring(i+1,...b),ring(i,...b),j===1?0x78634a:j%2?0x896f57:0x87694f);
 }
 k.shadow(u,v,9,11);k.shadow(u+lean,v-h*.34,22,20);
 palmCrown(k,u+lean,v,h,u);
}
function frontage(k,art){
 const [x,z]=dining.marquee;
 k.shadow(x,z,11,23,true);
 k.block(x,z,.042,2.6,16.3,.32,cream);
 k.block(x,z,.36,2.3,16.1,.18,maroon);
 k.block(x,z,.53,2,16.9,1.52,red);
 for(const side of [-1,1]){
  const dir=side>0?1:3;
  k.label(x+side*1.11,z,.53,17,1.52,art.pylon,dir);
  k.label(x+side*1.11,z,2.05,17,.92,art.arrow[side>0?0:1],dir);
 }
 // A pair of trunks crosses in front of the south window, clear of both
 // the central address and the southern driveway.
 for(const p of dining.palms)crossedPalm(k,...p);
 for(const side of [-1,1]){
  k.slab(side*22,53,21,9,0xb7a585,.047);
  k.slab(side*22,53,20,8.2,0xceb990,.049);
 }
 k.slab(24,-96,150,14,0x879953,.044);
 for(const [x,z,h] of dining.rearPalms)palm(k,x,z,h,z+x);
 k.trim(()=>{
  for(const side of [-1,1])for(let j=0;j<6;j++){
   const u=side*(12.8+3.5*j),offset=2*Math.sin(j*2);
   agave(k,u,53+offset,9*side+j);
   k.canopy(u+side*.92,53-offset,.25,1.7,1.57,.49+.14*Math.sin(3.4*j+1),
    [0x4d602e,0x85913f,0xa4ab58],j,6,false);
  }
  for(let j=0;j<9;j++)agave(k,43.1+2*Math.sin(j),-3*j-16,j+9);
 });
}
function arrow(k,u,v,du,dv){
 const pt=(w,l)=>[u+w*dv+l*du,.046,v-w*du+l*dv];
 k.quad(pt(-.84,-6),pt(.84,-6),pt(.84,1.1),pt(-.84,1.1),white);
 k.quad(pt(-3.1,1.1),pt(3.1,1.1),pt(0,6.4),null,white);
}
function serviceWindow(k,art,v,i){
 const m=facade(k,{u:-32,v,dir:3});
 awning(k,m,0,13,art);
 m.block(0,.16,1.02,9.92,.25,1.5,ink);
 m.block(0,1.03,.91,9.96,2.12,.19,chrome);
 m.block(0,1.12,1.09,10.12,2.43,.065,white);
 m.block(0,.79,2.06,10,1.6,.46,red);
 m.label(0,1.64,2.06,i?6.45:4.07,.46,art.windows[i]);
 for(const side of [-1,1]){
  m.block(4.8*side,.78,1.13,.43,1.6,.96,chrome);
  m.block(3.5*side,.95,1.14,2.24,.16,.92,teal);
  m.block(2.4*side,1.07,1.12,.15,.22,.95,chrome);
 }
 m.light([-1,2.05,.53],[1,2.05,.53],[1,2.05,1.35],[-1,2.05,1.35]);
 k.trim(()=>{
  m.wall(0,.33,1.15,4.9,.91,undefined,0,shadow);
  m.wall(0,.37,1.8,4.9,.109,undefined,0,maroon);
  for(const s of [-1.57,-.46,.65,1.76]){
   m.block(s,.65,1.17,.73,.52,.24,white);
   m.block(s,.65,1.4,.8,.56,.053,red);
  }
  if(i)serving(k,-33.46,v+.78,1.16);
  else{
   m.block(-1,1.54,1.16,1.82,.76,.32,ink);
   m.wall(-1,1.96,1.31,1.54,.131,undefined,0,0x99e4d4);
  }
 });
}
function driveThrough(k,art){
 // Enter at the south end, then drive east, north and back west. The
 // kitchen stays to the left throughout. Keep the bends free of islands.
 for(const v of [42,-8,-47])arrow(k,77,v,0,-1);
 for(const u of [42,0])arrow(k,u,-73,-1,0);
 for(const v of [-37,2,45])arrow(k,-44,v,0,1);
 for(const u of [69,87])k.slab(u,-1,.48,121,white,.032);
 for(const v of [-84,-62])k.slab(5,v,89,.48,white,.032);
 for(const u of [-54,-35])k.slab(u,6,.48,106,white,.032);
 const [a,b]=dining.order;
 // Pull the nose up to each short bar to line up the driver with service.
 k.slab(77,b-6.6,13,.84,white,.038);
 for(const v of dining.windows)k.slab(-44,v+6.6,13,.84,white,.038);
 k.block(a,b,.03,3.8,10,.23,cream);
 k.block(a,b,.26,1.2,1.2,.58,ink);
 k.block(a,b,.84,1.5,10,1.19,red);
 k.label(a+.83,b,.905,9.56,1.055,art.menu,1);
 k.block(a,b,2.03,2.6,10.1,.34,red);
 k.block(a,b+4.78,.82,2.52,.61,1.22,maroon);
 k.label(a,b+5.14,.88,2.46,1.08,art.drive);
 for(const [i,v] of dining.windows.entries())serviceWindow(k,art,v,i);
 // Parking bays face the drive. Rotate the shared cars into those bays.
 const cars=facade(k,{u:0,v:0,dir:1});
 for(let i=0;i<=11;i++)k.slab(105,43-i*10,18,.32,cream,.033);
 for(const [v,u,index] of dining.parking)parkedCar(cars,-v,u,index);
}

export function buildInNOut(k,site){
 const q=site.scale??1,w=site.w/q,d=site.d/q;
 const art=burgerArt(k,site.scale?'BALBOA':'4444'),{ceiling,roof}=dining;
 k.slab(...burgerLot,asphalt,.014,true);
 k.slab(0,10,76,103,0xd9d3c7,.027,true);
 k.slab(47,4,19,97,0xdcd2c1,.029,true);
 k.slab(-4,57,68,9,0xe8decb,.03,true);
 k.shadow(2,0,w+15,d+18,true);
 // Kitchen, north wall, and three steps of stucco coping below the towers.
 k.block(0,-24,.03,w-1,34,ceiling-.03,cream);
 k.block(-31.5,0,.03,1,d,ceiling-.03,cream);
 k.block(-31.52,0,.97,1.16,d,.27,red);
 k.block(0,-41,.97,w,.16,.27,red);
 k.block(0,0,ceiling,w,d,roof-ceiling-.46,cream);
 k.block(0,0,roof-.46,w+.42,d+.42,.08,shadow);
 k.block(0,0,roof-.38,w+.97,d+.97,.21,cream);
 k.block(0,0,roof-.17,w+1.62,d+1.62,.17,white,undefined,undefined,0xd4d1c6);
 for(const f of entrances)storefront(k,f,art);
 diningRoom(k,art);
 kitchenExterior(k);
 for(const [u,v] of dining.patio)picnicTable(k,u,v);
 frontage(k,art);
 driveThrough(k,art);
}
