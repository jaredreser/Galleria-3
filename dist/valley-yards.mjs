import {retailStalls} from './valley-places-plan.mjs';
import {scatteredHouses} from './scattered-house-layout.mjs';
import {shadeTree,palm,hedge,parkedCar,cream,steel} from './valley-fixtures.mjs';

const M=.31;
const frontages=new Map([
 // Home row, street centre and half width in plan coordinates.
 [-573,[-486,13]],[-397,[-486,13]],[-3440,[-3530,19]],[-3620,[-3530,19]],[-4050,[-4150,29]]
]);
const lawns=[0x8f9c5f,0x879554,0x90a467,0xa0a169,0x849864,0x839152];
function cypress(k,x,z,h){
 k.shadow(x,z,10,11);
 k.bar([x,0,z],[x,h*.36,z],.24,0x564433);
 k.canopy(x,z,h*.52,3.35,3.52,h*.76,[0x213b29,0x355539,0x5a7742],h);
}
function yard(at,h,i,[center,halfWidth]){
 const k=at(...h.p,'S',h.yaw);
 const d=h.depth/2/M,w=h.width/2/M;
 const drive=w-2.925/M,path=-w+3.2/M,edge=Math.abs(h.p[1]-center)-halfWidth;
 const apron=d+6.9/M,walk=edge-(halfWidth===29?6.5:3),grass=walk-6;
 const span=h.p[1]>-1000?110:h.p[1]===-4050?105:103;
 // Continue both embedded paths to a concrete sidewalk with a narrow
 // grass verge. Preserve a way through at each side of the garden.
 k.slab(0,(41-walk)/2,span-.35,walk+41,lawns[h.palette],.003,true);
 k.shadow(0,1,2*w+17,2*d+15,true);
 k.shadow(0,d+9,w*3.2,d*1.8);
 const paving=0xc0b9a7;
 for(const [x,width] of [[drive,5.15/M],[path,1/M]]){
  k.slab(x,-(apron+grass)/2,width,grass-apron+.02,paving,.018);
 }
 k.slab(0,-grass-3,span,6,paving,.021);
 k.slab(drive,-(walk+edge)/2,5.35/M,edge-walk,paving,.023);
 k.slab(0,-edge+.46,span,.8,0xb5aa98,.024);
 const treeX=-span*.33,z=-grass+12+(i*13)%18;
 if(i%4===1){
  palm(k,treeX,z,11+i%5,i);
  cypress(k,treeX+2,-7,7.4);
 }else shadeTree(k,treeX,z,7+(i*7)%5,i,i%7===3);
 if(i%3===0){
  for(const n of [-1,1])cypress(k,span*.36,6+n*8,6+i%4+.54*n);
 }else if(i%3===1)shadeTree(k,span*.38,15,6.5,i);
 if(i%2===0)hedge(k,span*.444,2,4,53,.74+i%3*.26);
 k.trim(()=>{
  // The seam lines, mailbox, shrubs and cars disappear together in the
  // distance. Like other parked cars these are part of the scenery.
  for(let j=0;j<9;j++)k.slab(span*(j/9-.5),-grass-3,.15,6,0xa39a88,.024);
  if(i%4!==1)parkedCar(k,drive+(i%2?3:-3),-d-12,i+3);
  const x=drive-11,v=-grass+2;
  k.block(x,v,0,.46,.46,1.1,0x907b62);
  k.block(x,v,1.01,.88,1.59,.27,i%4===0?cream:0x43544c);
  k.block(x+.47,v,1.16,.094,.39,.14,0xc44b2f);
  if(i%3===0)hedge(k,-span*.31,-grass+6,span*.32,4,.54);
  for(let j=0;j<3;j++){
   const a=-w-4.4+j*3.12,b=-d-4.73+j%2;
   const colors=j===1&&i%3===1?[0x634442,0x9d5364,0xd95a7a]:[0x354025,0x546832,0x899048];
   k.canopy(a,b,.54,2.4,2.69,.87,colors,a,6,false);
  }
 });
}
// The wooden poles and gently sagging overhead spans follow the back
// property line. They stop before the nearest intersecting boulevard.
function powerLine(at,start,end,z){
 const count=Math.ceil((end-start)/164),span=(end-start)/count,timber=0x72604c;
 for(let i=0;i<=count;i++){
  const k=at(start+span*i,z);
  k.bar([0,0,0],[0,10.45,0],.23,timber);
  k.trim(()=>{
   k.bar([0,10,-4.92],[0,10,4.92],.14,timber);
   k.bar([0,9,0],[0,10,3],.084,steel);
   if(i%3===0)k.drum(1.37,0,7.74,1.02,1.02,1.11,0x919994,8);
   for(const v of [-4,0,4]){
    k.bar([0,9.97,v],[0,10.46,v],.086,steel);
    if(i===count)continue;
    const point=(t,dy)=>[span*t,10.46-2.32*t*(1-t)+dy,v];
    for(let n=0;n<4;n++)k.quad(point(n/4,0),point((n+1)/4,0),point((n+1)/4,.041),point(n/4,.041),0x343738);
   }
  });
 }
}
export function buildYards(at){
 for(const [x,z,i] of retailStalls)parkedCar(at(x,z,i%2?'E':'W'),0,0,i);
 // Queue markings and a fire lane at the warehouse.
 const lot=at(655,-1660);
 for(const x of [-8,8])lot.slab(x,-59,.29,108,0xecc764,.034);
 lot.slab(41,0,2,62,0xa74430,.04);
 for(let j=0;j<8;j++)lot.slab(-4.23-j*4.98,0,1.64,9,0xe9e5d1,.034);
 for(const [i,h] of scatteredHouses.entries()){
  const street=frontages.get(h.p[1]);
  if(street)yard(at,h,i,street);
 }
 for(const z of [-3393,-3666]){
  powerLine(at,2081,2459,z);powerLine(at,2580,2818,z);
 }
 for(const z of [-619,-352]){
  powerLine(at,-2217,-1930,z);powerLine(at,-1773,-1161,z);
 }
}
