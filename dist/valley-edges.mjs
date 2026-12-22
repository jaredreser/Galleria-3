import {cabinet,type,path} from './valley-signs.mjs';
import {northRetailSites} from './north-retail-plan.mjs';
import {twentyVideo} from './twenty-video-plan.mjs';
import {boulevardHomes,scatteredHouseLocal} from './scattered-house-layout.mjs';
import {easternHouse} from './eastern-house-plan.mjs';
// The stretches with no shopfronts in Encino and along the river have
// their own planting patterns. Keep each opening and sightline deliberate.
import {valleyLots,valleyStops} from './valley-places-plan.mjs';
import {regionalAccessRoadAt} from './regional-access-plan.mjs';
import {streetSegmentDistance} from './street-geometry.mjs';
import {pointNearRiver} from './regional-roads-plan.mjs';
import {shadeTree,palm,hedge,white,asphalt,chrome} from './valley-fixtures.mjs';

const colors=[
 [0x34482b,0x547043,0x91a764],  // olive
 [0x474e32,0x65763d,0xaaab58],  // oak
 [0x324636,0x487348,0x81a256],
 [0x2f413c,0x47634f,0x6d8768]   // eucalyptus
];
const cypress=[0x243729,0x40583b,0x678451];
// The video shop and northern retail lots have separate mesh builders.
const shopEdges=[...northRetailSites,twentyVideo];
function open(x,z,r){
 if(z< -786&&z> -970&&x< -995&&x> -1450&&regionalAccessRoadAt(x,z,r+7))return false;
 if(shopEdges.some(({lot:[a,b,c,d]})=>x>a-r&&x<c+r&&z>b-r&&z<d+r))return false;
 if(valleyLots.some(({lot:[a,b,c,d]})=>x>a-r&&x<c+r&&z>b-r&&z<d+r))return false;
 if(valleyStops.some(s=>streetSegmentDistance(x,z,s.p,s.target)<r+3))return false;
 for(const home of boulevardHomes){
  const [u,v]=scatteredHouseLocal(home,x,z);
  if(Math.abs(u)<(44+r)*.31&&v>-(home.frontEdge+r)*.31&&v<(41+r)*.31)return false;
 }
 return !pointNearRiver(x,z);
}
// A second line of trees behind the doors and marquees, visible from a
// moving car. Use shared vertices and two rings of leaves for distant trees.
function stands(at){
 const rows=[
  // Encino. The tall screen around the private lawns is interrupted
  // by entrances to the playing field, community garden and firehouse.
  [-1754,-1017,-1678,-341,22],[-1557,-1070,-1560,-795,9],[-1482,-990,-1477,-657,8],
  [-1486,-674,-1586,-580,5],[-1724,-349,-1708,176,17],[-1476,-332,-1510,-304,3],
  [-1468,-79,-1491,97,6],[-1694,79,-1518,127,6],[-1341,-875,-1353,-683,6],
  [-1254,-797,-1172,-742,4],[-1107,-741,-1106,-418,10],[-978,-717,-997,-675,3],
  [-1132,-337,-1361,-309,9],[-1345,-225,-1156,-213,5],[-966,-411,-973,-137,10],
  [-1242,-284,-1249,68,11],[-1322,-7,-1350,39,3],[-1114,-134,-1113,129,7],
  [-1004,-81,-992,51,5],[-828,-380,-808,-121,9],[-835,-25,-862,289,8],
  // South of Ventura, the street climbs between low walls and cypresses.
  [-1583,683,-1618,1103,14],[-1684,748,-1662,1074,10],[-1515,1275,-1669,1220,6],
  [-1288,1267,-1189,1268,4],[-1337,1332,-1171,1308,5],[-984,1262,-917,1269,3],[-814,814,-810,1007,6],
  // The basin and airport. Leave a broad unplanted gap under the runway.
  [-1760,-1893,-1690,-1815,5],[-1525,-1800,-1470,-1760,3],[-1716,-1634,-1642,-1468,5],
  [-1646,-1353,-1511,-1294,6],[-1751,-1287,-1734,-1316,3],
  [-1590,-3027,-1523,-2841,6],[-1519,-2640,-1714,-2590,8],
  [-1547,-2364,-1497,-2292,4],[-1331,-3050,-1260,-2971,5],
  [-1280,-2798,-1256,-2872,3],[-1284,-2380,-1273,-2336,3],
  [-405,-2307,-225,-2304,6],[-250,-2502,-233,-2383,5],
  // Burbank, Victory and Sepulveda. Recess the long park edge west
  // of the boulevard to keep open views across the floodplain.
  // Frame the diner across Burbank from Continental Coin.
  [162,-1401,292,-1386,5],[215,-1329,271,-1264,3],[351,-1270,419,-1247,3],
  [204,-1005,170,-1153,6],[136,-1122,28,-1075,4],[8,-1516,4,-1962,13],
  [99,-2110,318,-2114,8],[295,-2016,337,-1881,5],[166,-1713,172,-1840,5],
  [53,-1915,215,-1920,6],[428,-1896,433,-1978,4],[367,-2303,260,-2308,5],
  [564,-2307,718,-2317,6],[628,-1894,575,-2141,8],[708,-2188,588,-2179,4],
  [645,-1387,648,-1253,5],[787,-1257,941,-1266,6],[825,-983,612,-1028,7],
  [989,-1647,1016,-1554,3],[982,-1391,961,-1290,4],
  // Northern Van Nuys. Hold the courthouse steps, school and flight
  // line clear. Trees set behind a parking lot screen the far wall.
  [1378,-2562,1379,-2328,8],[1534,-2346,1843,-2331,9],
  [1375,-3012,1381,-2781,8],[1303,-2965,1162,-2969,5],
  [560,-3030,963,-3042,11],[1260,-2738,1174,-2754,3],
  [994,-2940,987,-3003,4],[1297,-1960,1301,-1750,7],
  [1288,-1369,1388,-1354,4],[1902,-1281,2000,-1278,4],
  // North bank parkway and the bend south of US 101. Rows follow
  // the bend, leaving views through to the Sunkist building.
  [593,-763,833,-723,8],[612,-614,876,-607,7],[947,-374,823,-345,5],
  [832,-337,848,146,15],[757,-373,784,-192,5],
  [1186,-277,1330,-248,5],[1348,-256,1482,-187,6],[1690,-39,1507,-119,6],
  [1080,2,1134,328,10],[944,-53,931,172,7],[1028,78,1226,145,7],
  [1252,6,1467,143,8],[1317,359,1371,208,6],[1160,296,967,341,6],
  [1740,83,1974,204,8],[1703,132,1631,185,4],[1979,315,1966,422,5],
  [1238,887,1342,890,4],[1283,1043,1492,1094,7],[1725,849,1911,909,6],
  [1773,1121,1462,1122,10],[1797,1256,1540,1207,7],[982,1326,1194,1345,7]
 ];
 for(const [x,z,endX,endZ,n] of rows){
  for(let i=0;i<n;i++){
   const phase=i*17+x*.13+z,t=i/(n-1);
   const u=x+(endX-x)*t+Math.sin(phase)*9,v=z+(endZ-z)*t+Math.cos(phase*2)*11;
   const h=9.6+Math.cos(phase)*2.91+(i%3)*1.46,r=10.8+3.9*Math.sin(phase*.52);
   if(!open(u,v,r))continue;
   const k=at(u,v),tall=i%5===0,thin=i%4===2;
   const leaves=thin?cypress:colors[(i+n)%4];
   const width=thin?4.31:r*1.43,top=tall?h*1.42:h;
   k.shadow(2,0,width*3.22,width*2.38);
   k.bar([0,-.19,0],[1,top*.58,-1],thin?.23:.46,0x665239);
   k.canopy(1,0,top*(thin?.51:.71),width,width*1.07,top*(thin?.76:.56),leaves,phase,thin?5:7,false);
   if(!thin&&tall)k.canopy(-6,3,top*.51,width*.83,width*.74,top*.32,leaves,phase+.53,6,false);
  }
 }
}


// A short turning bulb and a planted verge before the foothills. These
// use the existing level, open terrain. All posts stand clear of the loop.
function terminus(k,r,seed){
 const center=-r*.6,kerb=0xb9b29c;
 k.disk(0,center,-.028,r+4,r+4,kerb,36);
 k.disk(0,center,-.02,r,r,asphalt,36);
 const pt=(i,d,h)=>[Math.sin(i*Math.PI/18)*d,h,center-Math.cos(i*Math.PI/18)*d];
 for(let i=-12;i<12;i++){
  const a=pt(i,r+3,.04),b=pt(i+1,r+3,.04);
  if((i+seed)%3!==1)k.quad(pt(i,r-1,.018),pt(i+1,r-1,.018),pt(i+1,r-2,.018),pt(i,r-2,.018),0xebe6ce);
  if(i%3===0){
   const [u,,v]=pt(i,r+8,0);
   const h=7+2.2*Math.sin(i*71+seed);
   if(i===3||i===-9)palm(k,u,v,11+seed,i);
   else shadeTree(k,u,v,h,i,9.5);
  }
  k.quad(a,b,pt(i+1,r+3,.16),pt(i,r+3,.16),kerb);
  const [u,,v]=pt(i+.5,r+6,0);
  k.canopy(u,v,.56,6.15,6.1,1.12,colors[(i+15+seed)%4],i,6,false);
 }
}
function plantedStrip(k,width,depth,seed){
 const base=0xa9a072,border=0xbdb296;
 k.slab(0,0,width,depth,base,.007,true);
 const n=Math.max(4,Math.ceil(width/17));
 k.slab(0,depth*.5-2,width,4,border,.011);
 for(let i=0;i<n;i++){
  const u=width*((i+.5)/n-.5),v=depth*.5-9-3*Math.sin(i*2.71+seed);
  const h=1.01+Math.cos(i*1.75+seed)*.36;
  k.canopy(u,v,h*.68,11.7,6.3,h,colors[(i+seed)%4],i,6,false);
  if((i+seed)%4===2)shadeTree(k,u,v-6,8.2+h,seed+i,11);
  else if((i+seed)%5===3)k.canopy(u-3,v,3.87,4.95,5.16,6.86,cypress,i,6);
 }
}
// Screen residential lots, driveways and the edges of public grounds.
// +v points out to the road. Leave stretches of open verge in between.
function gardenWalls(at){
 const walls=[
  // The fences back onto the new lawns, with both driveways and
  // sidewalks on the street side clear.
  [-1574,-817,'E',393,26],[-1276,-277,'W',151,25],
  [-1569,8,'E',183,22],[-1209,-149,'E',290,23],
  [-1244,-266,'W',171,28],[-918,-245,'W',285,22],
  [-1571,793,'E',166,38],[1014,-52,'E',78,31],
  [887,343,'S',209,52],
  // Follow the back and north edge of the relocated cinema. Keep the
  // opposite planted strip east of the supermarket and Best Buy.
  [1260,190,'E',215,59],[1315,65,'N',109,23],[1769,127,'W',174,39],
  [1648,1074,'W',117,57],[1065,937,'N',178,58]
 ];
 for(const [i,[x,z,face,w,d]] of walls.entries()){
  const k=at(x,z,face),p=d*.5-6;
  plantedStrip(k,w,d,i);
  if(i%3===0){
   for(const y of [.48,.98])k.block(0,p,.03+y,w,.68,.12,0xe2d5b9);
   const n=Math.round(w/14);
   for(let j=0;j<=n;j++)k.block(w*(j/n-.5),p,0,.62,.89,1.21,white);
  }else{
   const coat=i%3===1?0xa97a5e:0xd3c2a3;
   k.block(0,p,0,w,1.54,1.28,coat,null,null,0xc4b494);
   for(let j=2;j<w-1;j+=36){
    k.block(j-w/2,p,.02,2.3,2.82,1.59,coat);
    k.block(j-w/2,p,1.58,3.01,3.32,.16,0xe9ddc7);
   }
  }
 }
}
// A private concrete apron joins the existing Fashion Square drive to
// the yellow house. Leave its balcony view and the carport axis open.
function eastGarden(at){
 const [w,n,e,s]=easternHouse.bounds;
 const x=1846,z=(s+n)/2+19,k=at(x,z),length=w-4-x;
 for(let i=0;i<9;i++){
  const a=i/9,b=(i+1)/9;
  const edge=(t,side)=>[t*length,.013,side*(6.8+7*(t-.36)**2+10*Math.max(0,t-.78))];
  k.quad(edge(a,1),edge(b,1),edge(b,-1),edge(a,-1),i%2?0xccc0ac:0xd1c6b1,k.art.blank,true);
  if(i)k.slab(a*length,0,.2,13.6+14*(a-.36)**2,0xa69f8d,.015);
 }
 k.slab(length-2,0,4,19,0xccb69f,.016);
 k.slab(length*.5,-39,length-1,51,0x8b9c61,.004);
 k.slab(length*.5,19,length-1,16,0x8d9d5c,.004);
 k.shadow(length+34,-28,55,55,true);
 for(const u of [10,31,54,77]){
  k.canopy(u,-57,1.44,9,5,1.92,colors[0],u);
  if(u>10)k.canopy(u,25,.84,8.4,5.8,1.49,colors[1],u+1,6);
 }
 shadeTree(k,17,-52,8.4,3,10.2);
 palm(k,58,-60,11,5);
 // Brick mailbox and a low fence set the entry apart from the street.
 k.block(9,-13,.035,1.87,1.72,1.03,0xaa714b);
 k.block(9,-13,1.05,2.2,2.13,.13,0xe0ceb3);
 k.block(9,-13,1.18,1.64,1.06,.31,0x3c514d);
 k.block(9,-13,1.53,1.34,.87,.08,0x32453e);
 k.block(9,-12.42,1.36,.93,.1,.14,0xb93c2b);
 for(const [a,b] of [[-59,-18],[14,27]]){
  for(let u=a;u<=b;u+=8)k.block(6.5,u,.02,.76,.76,1.03,0xe3dbc3);
  for(const y of [.4,.82])k.block(6.5,(a+b)/2,y,.55,b-a,.13,0xece6cc);
 }
 // The hedge backs onto the boundary. A pair of taller palms frame it.
 for(const zz of [n+7,s-8])palm(at(e-6,zz),0,0,12.1+Math.sin(zz),zz);
}
function parkingEnds(at){
 // The short rear driveway at Fashion Square curls back to the parking
 // aisle, leaving the freeway landing and the Ferrari approach unobstructed.
 const k=at(1765,-409);
 k.slab(0,0,121,39,asphalt,.007);
 k.slab(0,21,126,4,0xbeb4a2,.014);
 for(const s of [-1,1]){
  for(let i=0;i<4;i++)k.slab(s*(25+9.2*i),10.5,.31,15,white,.02);
  hedge(k,s*50,27,19,5,1.1);
  palm(k,s*52,26,11,13);
 }
 // At the north parking entrance, turn the monument toward traffic
 // arriving from Burbank, keeping the driveway and the mailbox clear.
 const entry=at(1863,-1278,'S',-2.49),umber=0x665040;
 const fascia=entry.art.tile('fashion-square-drive',g=>{
  g.fillStyle='#f5efdf';g.fillRect(0,0,256,64);
  type(g,'S H E R M A N   O A K S',128,17,16,154,'#885737','700');
  type(g,'FASHION SQUARE',128,41,31,230,'#30493c','bold','Georgia, serif');
 },224);
 const parking=entry.art.tile('fashion-parking',g=>{
  g.fillStyle='#604637';g.fillRect(0,0,256,64);
  type(g,'PARKING',93,32,42,151,'#fff2ce','700');
  path(g,[[181,26],[210,26],[210,12],[239,32],[210,52],[210,38],[181,38]],'#ffd078');
 },152);
 entry.shadow(0,1,43,13);
 entry.block(0,0,.035,13,3.4,2.48,umber);
 cabinet(entry,0,0,2.45,26,1.9,fascia,umber,0,true,3.6);
 cabinet(entry,0,.22,1.16,16,1.15,parking,umber,0,false,3.5);
 entry.block(0,0,4.35,27.2,4,.12,0xbf9159);
 entry.block(0,0,.02,31,8,.3,0xd6c6a8);
 hedge(entry,0,0,30,7,.78);
 palm(entry,-12,-6,10.7,9);
 const north=at(1830,-1241);
 north.slab(0,0,94,54,asphalt,.009);
 for(const s of [-1,1]){
  for(let i=0;i<5;i++)north.slab(s*38,i*10-19,14,.33,white,.027);
  north.slab(s*49,0,4,55,chrome,.014);
  shadeTree(north,s*56,-5,7.9,4);
  palm(north,s*51,15,12.8,14+s);
 }
}
export function buildEdges(at){
 stands(at);
 eastGarden(at);
 gardenWalls(at);
 terminus(at(-1540,1180,'N'),44,1);
 terminus(at(1560,1002,'N'),47,2);
 terminus(at(1320,-2700,'W'),37,3);
 parkingEnds(at);
}
