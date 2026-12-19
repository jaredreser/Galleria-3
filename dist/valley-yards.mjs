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
// Larger lawns and the irregular property lines near the hills have
// deeper shade than the palm rows and shopping streets on the valley floor.
// Keep these small, staggered stands out of the open fields and drives.
function foothillGroves(at){
 const groves=[
  // Balboa south of Ventura and the curved side of the Encino blocks.
  [-2183,492,-1971,482,6],[-1981,526,-2109,743,6],[-2158,804,-2210,1168,8],
  [-2201,1204,-2273,1461,6],[-1989,784,-1968,848,3],[-1934,1391,-1846,1422,4],
  [-1880,794,-1863,997,6],[-1651,1132,-1641,1263,4],[-1486,579,-1431,645,3],
  [-1249,652,-1138,645,4],[-1193,763,-1196,978,5],[-1580,880,-1510,895,3],
  [-1006,767,-1003,955,5],[-746,937,-614,948,4],[-743,1193,-753,1262,3],
  // Valley Vista, the long bends on Van Nuys and the east side of Woodman.
  [1587,748,1576,856,4],[1684,824,1680,858,2],[1669,960,1651,1094,4],
  [1556,1117,1540,1183,3],[1737,1055,1982,1030,7],[2053,1051,2260,1063,6],
  [2374,1045,2590,1031,6],[2850,834,2842,1440,12],
  [1013,727,1001,868,5],[1018,980,1254,994,6],[1349,754,1390,861,4],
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
function yard(at,h,i,[center,halfWidth]=[]){
 const k=at(...h.p,'S',h.yaw);
 const d=h.depth/2/M,w=h.width/2/M;
 const drive=w-2.925/M,path=-w+3.2/M,edge=h.frontEdge??Math.abs(h.p[1]-center)-halfWidth;
 const apron=d+6.9/M,walk=edge-(halfWidth===29?6.5:3),grass=Math.max(apron,walk-6);
 const span=h.frontEdge?88:h.p[1]>-1000?110:h.p[1]===-4050?105:103;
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
// Short, unmarked courts serve the few houses set back from the lower
// foothill streets. The gently rounded ends leave space to turn around.
function gardenCourt(at,x,z,end,branch,north){
 const k=at(x,z),tint=0x89867c,mid=(end-x)/2,len=Math.abs(end-x);
 k.slab(mid,0,len,22,0xc2bca8,.007);
 k.slab(mid,0,len,18,tint,.012);
 if(branch!==undefined){
  const depth=z-north;
  k.slab(branch-x,-depth/2,22,depth,0xc2bca8,.006);
  k.slab(branch-x,-depth/2,18,depth,tint,.011);
 }
 for(const u of [0,end-x]){
  if(u!==0&&branch===undefined)continue;
  const radius=branch===u+x?15:21;
  k.disk(u,0,.008,radius+2,radius+2,0xc2bca8);
  k.disk(u,0,.013,radius,radius,tint);
 }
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
 foothillGroves(at);
 for(const [x,z,i] of retailStalls)parkedCar(at(x,z,i%2?'E':'W'),0,0,i);
 // Queue markings and a fire lane at the warehouse.
 const lot=at(655,-1660);
 for(const x of [-8,8])lot.slab(x,-59,.29,108,0xecc764,.034);
 lot.slab(41,0,2,62,0xa74430,.04);
 for(let j=0;j<8;j++)lot.slab(-4.23-j*4.98,0,1.64,9,0xe9e5d1,.034);
 for(const [i,h] of scatteredHouses.entries()){
  const street=frontages.get(h.p[1]);
  if(street||h.frontEdge)yard(at,h,i,street);
 }
 gardenCourt(at,-1617,1321,-1305,-1450,1117);
 gardenCourt(at,-797,1321,-421,-681,1118);
 gardenCourt(at,47,1360,287);
 gardenCourt(at,470,1349,791,791,1081);
 gardenCourt(at,1286,1330,1605);
 // A short elbow connects the eastern court to Greenleaf.
 const elbow=at(791,1090);
 elbow.slab(17,0,36,22,0xc2bca8,.007);
 elbow.slab(17,0,36,18,0x89867c,.012);
 for(const z of [-3393,-3666]){
  powerLine(at,2081,2459,z);powerLine(at,2580,2818,z);
 }
 for(const z of [-619,-352]){
  powerLine(at,-2217,-1930,z);powerLine(at,-1773,-1161,z);
 }
}
