import {retailStalls} from './valley-places-plan.mjs';
import {scatteredHouses} from './scattered-house-layout.mjs';
import {shadeTree,palm,hedge,parkedCar,cream,steel} from './valley-fixtures.mjs';

const M=.31;
const lawns=[0x8f9c5f,0x879554,0x90a467,0xa0a169,0x849864,0x839152];
function cypress(k,x,z,h){
 k.shadow(x,z,10,11);
 k.bar([x,0,z],[x,h*.36,z],.24,0x564433);
 k.canopy(x,z,h*.52,3.35,3.52,h*.76,[0x213b29,0x355539,0x5a7742],h);
}
// Larger lawns and the irregular property lines near the hills have
// deeper shade than the palm rows and shopping streets on the valley floor.
// Keep these small, staggered stands out of the open fields and drives.
function foothillGroves(at){
 const groves=[
  // Groups on the approach to the hills frame the views from Ventura.
  [-1760,643,-1722,1125,14],[-1635,1144,-1641,1263,4],
  [-1249,652,-1138,645,4],[-1193,763,-1196,978,5],
  [-1006,767,-1003,955,5],[-746,937,-614,948,4],[-743,1193,-753,1262,3],
  [1814,835,1894,941,5],[1669,960,1651,1094,4],
  [1556,1117,1540,1183,3],[1737,1055,1982,1030,7],
  [1002,783,1001,868,4],[1018,980,1254,994,6],[1342,797,1379,861,4],
  [1466,961,1463,1047,3],[1154,1124,951,1121,5],[1208,1445,1209,1351,3]
 ];
 const leaves=[
  [0x384431,0x505f35,0x82954a],[0x354335,0x53704c,0x7f985a],
  [0x46502b,0x74843f,0xa8ab5c],[0x3d5234,0x627e37,0x91a050]
 ];
 for(const [x,z,u,v,count] of groves)for(let i=0;i<count;i++){
  const seed=x+i*71+z,h=8+2.53*Math.cos(seed*2.1)+i%3,t=i/(count-1);
  const k=at(x+(u-x)*t+6*Math.sin(seed),z+(v-z)*t+7*Math.cos(seed));
  if(seed%6===1){cypress(k,0,0,h);continue}
  const r=11+2.5*Math.cos(i*.85+seed);
  k.shadow(1,-1,r*3.22,r*2.71);
  k.bar([0,0,0],[2,h*.64,0],.45,0x6a523b);
  const color=seed%19===0?[0x565275,0x8877a9,0xc1a2de]:leaves[Math.abs(seed)%4];
  k.canopy(2,0,h*.73,r*1.31,r*1.12,h*.53,color,seed,7,false);
 }
}
function yard(at,h,i){
 const k=at(...h.p,'S',h.yaw);
 const d=h.depth/2/M,w=h.width/2/M;
 const drive=w-2.925/M,path=-w+3.2/M,edge=h.frontEdge;
 const apron=d+6.9/M,walk=edge-3,grass=Math.max(apron,walk-6);
 const span=88;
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
 const treeX=-span*.33,z=Math.min(-d-5,-grass+12+(i*13)%18);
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
export function buildYards(at){
 foothillGroves(at);
 for(const [x,z,i] of retailStalls)parkedCar(at(x,z,i%2?'E':'W'),0,0,i);
 // Queue markings and a fire lane at the warehouse.
 const lot=at(655,-1660);
 for(const x of [-8,8])lot.slab(x,-59,.29,108,0xecc764,.034);
 lot.slab(41,0,2,62,0xa74430,.04);
 for(let j=0;j<8;j++)lot.slab(-4.23-j*4.98,0,1.64,9,0xe9e5d1,.034);
 for(const [i,h] of scatteredHouses.entries())if(h.frontEdge)yard(at,h,i);
}
