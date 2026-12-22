import {cream,white,door,hedge} from './valley-fixtures.mjs';
import {panel,storefront} from './corner-kit.mjs';
import {marketBadge,subLogo,noodleSigns,phoNeon,thaiSigns,toritoLogo} from './valley-dining-signs.mjs';
import {thaiTables,thaiPool,patioTables,verandaPosts} from './valley-dining-plan.mjs';
import {farmStand} from './tapia-bros.mjs';

const adobe=0xf0dfba,iron=0x292728,red=0xb82023,teal=0x173d39;
function market(k,{w,d}){
 const v=d/2,logo=marketBadge(k);
 // Both faces address the intersection. Black and red awning sections
 // flank the semicircular raised panel over the center entrance.
 k.block(0,0,0,w,d,5.17,adobe,undefined,undefined,0x9b9083);
 k.block(0,0,5,w+2,d+2,.23,0xf5eee1);
 k.block(0,0,5.23,w+1,d+1,.18,red,undefined,undefined,0xb5a18b);
 storefront(k,w-4,v,iron,2.76,0,11);
 for(const s of [-1,1]){
  k.wall(s*(w/2+.14),0,.36,d-5,2.38,k.art.pane('cafe',1,8),s===1?1:3);
  for(const u of [7,25,37])k.block(s*u,v+.67,.04,1.33,1.22,3.46,0xd8c5a8);
  k.wall(0,s*(v+.9),.03,w,.35,undefined,s>0?0:2,0x83382c);
 }
 for(let i=0;i<30;i++){
  const a=(i-15)*2.52,b=a+2.52,c=i%2?red:iron;
  k.quad([a,2.65,v+5.65],[b,2.65,v+5.65],[b,3.54,v],[a,3.54,v],c);
  k.wall((a+b)/2,v+5.65,2.48,2.52,.17,undefined,0,c);
 }
 for(let i=0;i<15;i++){
  const a=(i-7.5)*2.55,b=a+2.55;
  k.quad([w/2+3,2.52,b],[w/2+3,2.52,a],[w/2,3.54,a],[w/2,3.54,b],i%2?red:iron);
  k.wall(w/2+3,(a+b)/2,2.35,2.55,.17,undefined,1,i%2?red:iron);
 }
 k.block(0,v,3.36,23,4.6,2.04,cream);
 k.block(w/2,0,3.24,3,19,2.11,cream);
 logo(0,v+2.46,3.48,17,3.20);
 logo(w/2+1.67,0,3.27,15.6,2.94,1);
 k.trim(()=>{
  for(const s of [-1,1]){
   for(const y of [.78,.89])k.wall(s*22,v+.8,y,28,.057,undefined,0,red);
   k.wall(s*29,v+.96,1.03,6.4,1.19,undefined,0,cream);
   logo(s*29,v+1,1.09,5.65,1.07);
  }
 });
}
function subway(k,{w,d,h}){
 const v=d/2;
 k.block(0,0,0,w,d,h,0xe6d8b6,undefined,undefined,0xa59783);
 storefront(k,w-1.4,v,teal,3.24,3.7,5.7);
 for(const u of [-10.4,10.4])k.block(u,v+.42,0,1,.94,3.62,0x9d6050);
 k.block(0,v+.32,3.68,w,.96,2.11,0xeee3bf);
 for(const y of [3.42,5.77])k.block(0,v+.17,y,w,1.5,.16,0x126342);
 k.block(0,v+.22,3.58,w,1.44,.105,0xeab12b);
 subLogo(k);
 k.trim(()=>{
  // Yellow and green stripes across the picture window.
  for(const [y,color] of [[.97,0xffc723],[1.05,0x008147]])k.wall(-4.72,v+.52,y,10.7,.069,undefined,0,color);
 });
}
function pho(k,{w,d}){
 const v=d/2,green=0x254338,tile=0x8a473c;
 k.block(0,0,0,w,d,5.61,0xa2543c,undefined,undefined,0x635e58);
 k.wall(0,v+.14,.23,w-3,2.41,k.art.pane('store',1,12));
 for(const u of [-30,0,30])k.block(u,v+.33,.01,1.61,1.07,3.44,0x8d3e30);
 for(const s of [-1,1]){
  door(k,s*5,v+.39,6.7,2.38);
  k.label(s*17.5,v+.51,.49,10.6,1.6,phoNeon(k,s<0?1:0));
 }
 // Two distinct enamel cabinets between brick piers, each with its
 // own second line. Dormers, overlapping shingles and rafter ends.
 const panels=noodleSigns(k);
 // Use the exposed west bay for the return facing Victory. Subway now
 // sits in front of the east bay.
 k.wall(-w/2-.08,0,.08,d,.37,undefined,3,0x774535);
 k.wall(-w/2-.08,0,5.38,d,.21,undefined,3,0x60382e);
 k.label(-w/2-.21,-19,2.67,30,1.97,panels[0],3);
 for(const z of [-35,-3,12,31])k.block(-w/2,z,.04,1.3,2.11,5.42,0x8b4531);
 for(const [i,sgn] of [-1,1].entries()){
  const x=sgn*18;
  k.block(x,v-1.7,5.33,7,6.6,1.03,0x563f38);
  k.wall(x,v+1.68,5.41,6.42,.89,k.art.pane('office',1,3));
  for(const y of [5.66,5.98])k.wall(x,v+1.72,y,6.49,.058,undefined,0,iron);
  k.hip(x,v-1.7,6.34,8.1,7.8,.39,tile,.25);
  k.label(sgn*15,v+1.62,3.49,28.01,1.85,panels[i]);
  k.wall(sgn*15,v+1.52,3.43,28.51,1.96,undefined,0,green);
 }
 for(const [eave,high,z,dz] of [[2.3,3.42,v+7.2,7.13],[5.48,6.23,v+1.87,9]]){
  const p=(u,i)=>[u,eave+i*(high-eave),z-i*dz];
  for(let i=0;i<6;i++){
   const a=i/6,b=(i+1)/6;
   k.quad(p(-31,a),p(31,a),p(31,b),p(-31,b),[tile,0xa05b49,0x955040][i%3]);
  }
  k.trim(()=>{
   for(let u=-30;u<=30;u+=3){
    k.wall(u,z-.18,eave-.137,.48,.155,undefined,0,green);
    const pt=t=>p(u,t).map((v,j)=>j===1?v+.017:v);
    k.bar(pt(0),pt(1),.024,0x784234);
   }
  });
 }
 k.wall(0,v+7.13,2.23,w,.117,undefined,0,green);
 k.trim(()=>{
  for(let i=0;i<21;i++)k.wall(0,v+.06,3.4+i*.102,w,.009,undefined,0,0xc48b70);
 });
}
function setting(k,u,v,cloth,seat){
 k.shadow(u,v,8.7,6.3,true,.081);
 k.block(u,v,.08,.69,.69,.71,0x4e3729);
 k.block(u,v,.77,4.7,4,.092,cloth);
 k.trim(()=>{
  for(const s of [-1,1]){
   k.slab(u+s*3,v,2,2.46,seat,.46);
   k.wall(u+s*4,v,.065,2.45,.98,undefined,1,seat);
   k.disk(u+1.25*s,v,.871,.74,.74,white,7);
  }
 });
}
function thai(k,{w,d,h}){
 const z=d/2,{u,v,r}=thaiPool,walnut=0x48231c,sand=0xdec4a2,
  {name,pole}=thaiSigns(k);
 k.slab(0,0,w,d,0xb88d62,.055);
 k.block(0,-z+1,0,w,2,h,walnut);
 k.block(0,1,3.09,w+2,d+4,h-3.09,0x653328,undefined,undefined,0x886e60);
 k.slab(0,1,w+2,d+4,sand,3.077);
 for(const s of [-1,1]){
  k.block(s*(w/2-.55),0,0,1.1,d,h,0x965441);
  k.wall(s*13.5,z-.66,.02,19,.53,undefined,0,walnut);
  k.tintedPane(s*13.5,z-.72,.54,18.6,2.53,0);
  for(let j=0;j<4;j++)k.block(s*(4.0+j*6.18),z-.72,0,.5,.55,3.11,0xc9bc9b);
  k.wall(s*13.5,z-.4,2.77,18.64,.071,undefined,0,sand);
  // Paired silk screens flank a tiled fountain wall.
  k.wall(s*13,-z+2.1,.37,14,2.21,undefined,0,0x843824);
  for(const y of [.42,2.49])k.wall(s*13,-z+2.2,y,13.8,.045,undefined,0,0xd29642);
  k.trim(()=>{
   for(const y of [-7,6]){
    k.bar([s*15,2.34,y],[s*15,3.1,y],.033,walnut);
    k.drum(s*15,y,2.06,1.35,1.35,.5,0xffbd62,6,.7);
    k.label(s*15,y+1.38,2.15,1.81,.3,k.art.blank,0,0xffdf79);
   }
  });
 }
 k.wall(0,z+3.09,3.1,w+2,2.22,undefined,0,walnut);
 for(const y of [3.14,5.12])k.wall(0,z+3.17,y,w+2,.098,undefined,0,0xf3a343);
 panel(k,0,z+3.67,3.27,30.2,1.89,name,0,0x211512,.66);
 k.block(20.5,z+5,.01,.97,.97,5,iron);
 k.block(20.5,z+5,4.29,1.5,8,2.5,iron);
 for(const s of [-1,1])pole(20.5+s*.86,z+5,4.32,7.92,2.43,s>0?1:3);
 // Open center entrance. A rim surrounds the water, leaving a generous
 // aisle between the pool and the four tables, even on the narrow sides.
 k.drum(u,v,.05,r,r,.51,teal,20);
 k.disk(u,v,.575,r-.32,r-.32,0xb78a50,20);
 k.disk(u,v,.583,r-.63,r-.63,0x378986,20);
 k.wall(0,-z+2.18,.15,11.8,2.9,undefined,0,teal);
 k.trim(()=>{
  for(let i=0;i<16;i++){
   const a=i*2.4,t=2+i%4,x=u+Math.cos(a)*t,p=v+Math.sin(a)*t;
   k.disk(x,p,.604,.65,.62,i%2?0x58934c:0x7eaa51,7);
   if(!(i%3))k.drum(x,p,.61,.32,.32,.12,0xffc4ad,5,.43);
  }
  for(let j=-2;j<=2;j++){
   const y=1.22+j*.092;
   k.wall(j*2.04,-z+2.26,y,1.06,1.03,undefined,0,0xecaf42);
   k.wall(j*2.04,-z+2.36,y+.062,.76,.89,undefined,0,0xa3442a);
  }
 });
 for(const [x,p] of thaiTables)setting(k,x,p,0xf1d5b3,walnut);
}

function lakeside(k,{w,d}){
 const v=d/2,wood=0x5a3724,clay=0xa64d2d,sign=toritoLogo(k);
 // The east loop of the park is 92.55 plan units from the dining room.
 k.slab(0,65,7.8,57,0xd9c096,.033);
 k.slab(0,10,w+5,d+28,0xb48b68,.028);
 k.slab(0,26,w,25,0xc29c77,.043);
 k.block(0,0,0,w,d,4.15,adobe);
 k.hip(0,0,4.13,w+4,d+4,2.27,clay,.68);
 for(const s of [-1,1]){
  const x=s*(w/2+.16);
  k.wall(x,0,.34,23,2.4,k.art.pane('cafe',1,4),s>0?1:3);
  for(const a of [9.5,28.5]){
   const u=s*a;
   k.wall(u,v+.21,.28,16,2.4,k.art.pane('cafe',1,4));
   k.wall(u,v+.29,.18,16.7,.16,undefined,0,wood);
  }
 }
 // Only the lake entrance carries the bull. Hayvenhurst sees the
 // back wall, with a pair of shuttered kitchen windows in the stucco.
 for(const u of [-23,23]){
  k.wall(u,-v-.13,1.48,12,1.18,k.art.pane('cafe',1,3),2);
  k.block(u,-v-.47,1.32,13.4,1.08,.16,clay);
 }
 door(k,0,v+.27,7.4,2.59);
 for(const x of verandaPosts){
  k.block(x,v+10,0,1,1,3.19,wood);
  k.block(x,v+10,0,1.55,1.55,.66,adobe);
 }
 k.block(0,v+10,2.83,75,1.14,.32,wood);
 for(let i=-12;i<=12;i++){
  const u=i*3;
  k.bar([u,3.05,v+11.47],[u,3.74,v-.15],.122,wood);
  if(i%2===0)k.trim(()=>k.label(u,v+10.74,2.78,.27,.096,k.art.blank,0,0xffdc7b));
 }
 k.block(0,v+1,3.31,26,2,2.04,wood);
 k.label(0,v+2.12,3.45,25,1.78,sign);
 // The rail leaves two side entrances and a gap at the middle.
 for(const s of [-1,1]){
  for(const y of [.19,.86])k.bar([s*5,y,37],[s*38,y,37],.062,iron);
  for(let i=0;i<12;i++)k.wall(s*(5+i*3),37,.02,.17,.87,undefined,0,iron);
  hedge(k,s*31,35.2,13,2.55,.57);
 }
 for(const [x,z] of patioTables){
  setting(k,x,z,0xf0e4d0,0x947450);
  k.bar([x,.85,z],[x,2.72,z],.05,wood);
  const radius=6.8,p=(a,y)=>[x+radius*Math.cos(a),y,z+radius*Math.sin(a)];
  for(let i=0;i<8;i++){
   const a=i*Math.PI/4,b=a+Math.PI/4;
   k.quad(p(a,2.19),p(b,2.19),[x,2.78,z],null,i%2?0xffe9b6:0xb64429);
  }
 }
}

export const valleyDining={boston:market,subway,thai,pho,lakeside,farm:farmStand};
