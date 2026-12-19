import {cream,white,asphalt,chrome,rust,shadeTree,treeWell,palm,hedge,door,parking,parkedCar} from './valley-fixtures.mjs';

const stucco=[0xd4ba96,0xded3ba,0xf1e0bc,0xcba785,0xe5d1ae,0xb8c5ba,0xddb296,0xeae0c6];
const accent=[0x165556,0xab4533,0x2b5778,0x694234,0x3f653e,0xbd8a45,0x634e57];
const roof=[0x614c3f,0x776251,0xa44e32,0x836657,0x805543,0x605851,0x925b4d];
const simple=[0xaeb180,0x95a56a,0x9caa70,0xbab68b];
export function buildBlock(k,o){
 const {w,d,h,kind,seed,apron}=o,a=w/2,z=d/2,curb=z+apron;
 const color=stucco[seed%8],trim=accent[seed%7],tile=roof[seed%7],v=seed%3;
 const home=kind==='bungalow',apt=kind==='stucco'||kind==='brick',office=kind==='office',wings=kind==='motel';
 const residential=home||apt;
 const pad=residential?simple[seed%4]:asphalt;
 k.slab(0,apron*.5,w+6,d+apron,pad,.012,true);
 k.slab(0,curb-2.8,w+6,5.6,0xcac2ae,.022);
 k.shadow(0,z-.3,w+12,home?12:18,true,.041);
 if(home){
  const r=1.15+v*.3;
  k.block(0,0,0,w,d,h,color);
  k.hip(0,0,h+.06,w+4,d+5,r,tile,v===0?.92:.58);
  k.slab(a*.53,z+apron/2,w*.37,apron,0xbcb5a0,.024);
  k.wall(a*.53,z+.18,.06,w*.35,2.42,k.art.pane('bay',1,2));
  k.wall(-a*.53,z+.17,1.05,w*.24,1.36,k.art.pane('condo',1,3));
  k.trim(()=>{
   // At the next cross street a bungalow shows its kitchen and bedroom
   // windows. Reuse the front window tile for these narrower openings.
   const windows=k.art.pane('condo',1,3);
   k.wall(-w*.14,-z-.14,1.04,w*.51,1.43,windows,2);
   for(const s of [-1,1])k.wall(s*(a+.14),s*d*.1,1.16,d*.43,1.27,windows,s===1?1:3);
   k.block(-a*.11,z+1,h-.74,w*.45,9,.16,cream);
   k.slab(-a*.11,z+apron/2,4.3,apron,0xc8bea6,.025);
   k.wall(-a*.11,z+.2,.05,3.8,2.35,undefined,0,trim);
   for(const i of [-1,1])k.bar([-a*.11+i*4,0,z+4],[-a*.11+i*4,h-.74,z+4],.13,cream);
   k.block(a*.66,-d*.2,h,3.5,4.4,2.28,0x895343);
   hedge(k,-a*.68,z+2,w*.21,3);
   if(v===1)parkedCar(k,a*.54,z+10,seed%17);
  });
  if(seed%2)shadeTree(k,-a*.71,curb-8,6+v,seed);else if(v===1)palm(k,-a*.75,z+10,10+seed%6,seed);
  return;
 }
 if(apt||office||wings){
  const surface=kind==='brick'?0xab6d54:color;
  const rows=Math.min(6,Math.round(h/3.4)),type=office?'office':'condo',pane=k.art.pane(type,rows,8);
  k.block(0,0,0,w,d,h,surface,null,null,0x8e8978);
  for(let j=0;j<4;j++){
   const [x,f,l]=[[0,z+.2,w],[a+.2,0,d],[0,-z-.2,w],[-a-.2,0,d]][j];
   k.wall(x,f,.6,l*.9,h-.99,pane,j,office?white:surface);
  }
  k.block(0,0,h-.08,w+2,d+2,.32,wings?rust:cream,null,null,0x999384);
  k.trim(()=>{
   k.slab(0,z+apron/2,10,apron,0xc7b79e,.03);
   k.block(0,z+1,0,w*.24,3,3.14,surface);
   k.block(0,z+3,3,w*.31,9,.36,trim);
   door(k,0,z+2.58,Math.min(9,w*.18));
   k.block(a*.35,-d*.25,h+.25,9,8,1.16,chrome);
   if(apt||wings){
    for(let i=1;i<rows;i++){
     const y=h*i/rows;
     k.block(0,z+1,y,w*.87,6,.18,cream);
     k.wall(0,z+4,y+.16,w*.87,.77,undefined,0,trim);
    }
    for(const i of [-1,1])hedge(k,i*w*.31,z+5,w*.29,5,1.05);
   }else for(let i=-2;i<=2;i++)k.block(w*.224*i,z,h*.01,1.4,.97,h*.99,surface);
   if(office||wings)parking(k,0,z+13,w*.91,seed);
  });
  treeWell(k,-a+3,curb-8,seed,9+v*2);
  if(apt&&v)shadeTree(k,a-5,curb-8,7+v,seed);
  return;
 }
 // The one brake garage off Sherman Way. Three recessed roll-up
 // doors, a red return to the sidewalk and a small glass cashier booth.
 if(kind!=='garage')throw new Error('Unknown frontage '+kind);
 const red=0xac3329,paint=0xeee7ca;
 k.block(0,0,0,w,d,h,paint,null,null,0x88867c);
 k.block(0,z+.6,h-1.61,w+1,3,1.53,red);
 k.label(0,z+2.17,h-1.46,47,1.22,k.art.sign('BRAKE SERVICE','#a83127','#fff5db'));
 for(const side of [-1,1]){
  k.wall(side*(a+.09),0,.19,d,.42,undefined,side>0?1:3,red);
  k.wall(side*(a+.09),0,h-1.61,d,1.53,undefined,side>0?1:3,red);
 }
 for(const x of [-32,-11,10]){
  k.wall(x,z+.12,0,18,3.52,k.art.pane('bay',1,1));
  k.slab(x,z+apron*.5,18,apron,0xaaa697,.024);
  k.trim(()=>{
   k.shadow(x,z+3,24,14,true);
   for(let i=0;i<6;i++)k.block(x,z+.31,2.58+.165*i,18,.32,.139,chrome);
   for(const s of [-1,1])k.block(x+s*9,z+.77,.02,.62,.62,.93,0xe0ab39);
  });
 }
 k.block(33,z+.95,.04,22,3,3.43,red);
 k.wall(30,z+2.53,.83,13,2.01,k.art.pane('shop',1,3));
 door(k,39,z+2.62,4,2.81);
 k.trim(()=>{
  k.block(-13,-10,h,12,8,.92,chrome);
  for(let i=0;i<4;i++)k.slab(a-32+i*10,z+13,.28,17,0xeae6d2,.035);
  parkedCar(k,a-17,z+13,4);
 });
 treeWell(k,a-1,curb-9,seed,11);
}
