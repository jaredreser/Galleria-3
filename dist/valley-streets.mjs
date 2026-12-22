import {freewayDeck,westShift} from './freeway-plan.mjs';
import {ventura76} from './ventura-76-plan.mjs';
import {casaDeCadillac} from './casa-de-cadillac-plan.mjs';
import {northRetailReservedAt} from './north-retail-plan.mjs';
import {twentyVideoReservedAt} from './twenty-video-plan.mjs';
import {basinRoads,basinDam,basinInsideRect} from './sepulveda-basin-plan.mjs';
import {valleyJunctions} from './valley-junctions.mjs';
import {entranceBoards} from './valley-wayfinding.mjs';
import {valleyLots,valleyStops,valleyPoint} from './valley-places-plan.mjs';
import {regionalAccessRoadAt,regionalRiverBridges,regionalAccessRoads} from './regional-access-plan.mjs';
import {surfaceStreetHeight} from './surface-streets-plan.mjs';
import {onBoulevard,venturaCenterZ} from './road-grid.mjs';
import {encinoOakReservedAt} from './encino-oak-plan.mjs';
import {pointNearRiver,regionalRoads} from './regional-roads-plan.mjs';
import {streetSegmentDistance} from './street-geometry.mjs';
import {districtPalms} from './district-palms-plan.mjs';
import {valleyBounds,balboaX,vanNuysX,vanNuysVenturaX,shermanZ,victoryZ,burbankZ,hayvenhurstTurn,tunnel} from './valley-grid.mjs';
import {ink,white,chrome,steel,palm,shadeTree} from './valley-fixtures.mjs';

const curbColor=0xb9b2a4;
function lampHead(k,x,z,green){
 const plate=0x202624;
 k.block(x,z,4.67,2.17,1.16,1.42,plate);
 k.wall(x,z+.63,4.69,2.02,1.36,undefined,0,0xe5b854);
 k.wall(x,z+.72,4.73,1.79,1.29,undefined,0,plate);
 const lights=k.art.tile(green?'go':'stop',g=>{
  g.fillStyle='#1f251f';g.fillRect(0,0,256,64);
  for(let j=0;j<3;j++){
   g.beginPath();g.ellipse(128,15.5+j*16.5,90,6.8,0,0,Math.PI*2);
   g.fillStyle=j===0&&!green?'#ff4623':j===2&&green?'#65ffb6':'#111312';g.fill();
  }
 },36);
 k.label(x,z+.81,4.76,1.39,1.22,lights);
}
// The southwest corner of Balboa & Ventura, for instance, lies well
// west of the straight stretch along the park. Interpolate the same
// road curves for the mast bases, signal arms and crosswalk stripes.
function bend(id,axis,t){
 const coords=regionalAccessRoads.find(o=>o.id===id).points;
 for(let i=1;i<coords.length;i++){
  const p=coords[i-1],q=coords[i],f=(t-p[axis])/(q[axis]-p[axis]);
  if(f<0||f>1||!Number.isFinite(f))continue;
  const m=(q[1-axis]-p[1-axis])/(q[axis]-p[axis]);
  return [p[1-axis]+(q[1-axis]-p[1-axis])*f,Math.hypot(1,m)];
 }
 return null;
}
function junction(at,o,index){
 const {north,east,x,z,halfX,halfZ,slope,missing}=o;
 for(const [i,face] of ['S','N','E','W'].entries()){
  if(face===missing)continue;
  const ns=i<2,side=i%2?-1:1,w=ns?halfX:halfZ,d=ns?halfZ:halfX;
  const cross=ns?east:north;
  const k=at(x,z,face);
  const approach=east==='Ventura Bl'?(north==='Balboa Bl'?'balboa':'van-nuys'):null;
  function warp(u,v){
   let dx=side*(ns?u:v),dz=side*(ns?v:-u);
   if(approach){
    const p=bend(approach,1,z+dz);
    if(p)dx=p[0]-x+p[1]*dx;
   }
   dz+=slope*dx;
   return ns?[dx*side,dz*side]:[-dz*side,dx*side];
  }
  // Mast and arm go on the far corner, facing approaching traffic.
  const [a,v]=warp(w+5,-d-5),[signal]=warp(w*.27,-d-5),post=0x777d76;
  k.block(a,v,-.14,1.76,1.76,.68,0x928d80);
  k.bar([a,0,v],[a,7.34,v],.21,post);
  k.bar([a,5.87,v],[a-6,6.29,v],.162,post);
  k.bar([a-6,6.29,v],[signal-2.36,6.29,v],.16,post);
  k.bar([a,6.32,v],[signal,6.29,v],.064,steel);
  const go=ns===(index%3!==0);
  lampHead(k,signal,v,go);
  k.block(a-12.3,v+.34,5.37,17.44,.71,.87,0xe6eddc);
  k.label(a-12.3,v+.81,5.41,17.11,.79,k.art.sign(cross,'#115a80','#f4f6dc','street'));
  k.trim(()=>{
   k.bar([a,7.3,v],[a-4,8.34,v],.107,post);
   k.bar([a-4,8.34,v],[a-10,8.48,v],.094,post);
   k.block(a-10,v,8.24,2.71,1.01,.27,chrome);
   k.block(a,v+.62,2.29,1.4,1.31,.53,ink);
   k.wall(a,v+1.4,2.34,.8,.38,undefined,0,go?0xf4f5db:0xff8044);
   k.block(a,v+.46,1.2,.72,.64,.27,0xf5c347);
  });
  const half=w,stop=d;
  const q=(u,v)=>{
   [u,v]=warp(u,v);
   const [a,b]=valleyPoint({x,z,face},u,v);
   return [u,surfaceStreetHeight(a,b)+.027,v];
  };
  const line=(u,l,r,f,c)=>k.quad(q(u,f),q(r,f),q(r,l),q(u,l),c);
  const n=Math.round((half-2)/2.27);
  for(let j=0;j<n;j++){
   const base=(2*j+1-n)*(half-1)/n;
   line(base-1.07,stop+2.4,base+1.07,stop+11,0xe0dece);
  }
  line(1.29,stop+14.8,half-1.4,stop+16.29,white);
 }
}
function light(k,x,z,s){
 const color=0x827f72;
 k.bar([x,-.14,z],[x,6.37,z],.16,color);
 k.bar([x,6.37,z],[x-4*s,7.51,z],.13,color);
 k.bar([x-4*s,7.51,z],[x-10*s,7.67,z],.096,color);
 k.block(x-10*s,z,7.49,3.66,1.21,.22,chrome);
 k.slab(x-10*s,z,3.5,1.2,0xffefd1,7.46);
}
// Flat-backed concrete advertising benches, narrow red curb and a pole
// flag. The transit agency switches over on the 1990s map.
function busStop(k){
 k.shadow(0,.4,10,3.9,true);
 k.trim(()=>{
  k.slab(0,4.6,31,.91,0xa53a32,.058);
  for(const x of [-3.16,3.16]){
   k.block(x,0,-.06,.78,1.76,.53,curbColor);
   k.block(x,-.91,.18,.43,.39,.87,steel);
  }
  k.block(0,0,.39,8.47,1.86,.15,curbColor);
  k.block(0,-.96,.53,8.4,.39,.61,0xc2bbad);
  k.wall(0,-.69,.58,8.04,.5,k.art.sign('VISIT   THE   GALLERIA','#e7d39f','#a53628','frame'));
  k.bar([6.31,-.14,1.98],[6.31,3.03,1.98],.074,steel);
  k.block(6.31,1.98,2.23,1.79,.26,.89,white);
  for(const [era,name,bg] of [['brick','RTD','#b43926'],['late','Metro','#26313a']]){
   k.period(era,()=>k.wall(6.31,2.17,2.59,1.73,.49,k.art.sign(name,bg,'#fff9eb')));
  }
  k.wall(6.31,2.17,2.29,1.72,.27,k.art.sign('BUS STOP','#f6f4e3','#282f29'));
 });
}
function streetside(at){
 // Keep public passages, the river, existing visitor entrances and the
 // runway approach clear. Gaps in the trees open views across the basin.
 const near=(x,z,[w,n,e,s],m)=>x>w-m&&x<e+m&&z>n-m&&z<s+m;
 function reserved(x,z){
  // Hayvenhurst's decorative row crosses the western climb. Reserve
  // the whole embankment plus room for an overhanging fan or streetlight.
  if(basinInsideRect(x,z,basinDam.bounds,14)||northRetailReservedAt(x,z,4)||twentyVideoReservedAt(x,z,4))return true;
  // Leave the DMV entrance, the deli and the two awnings next door
  // visible from both lanes. The Encino Oak has its own companion palm.
  if(z>shermanZ&&z<shermanZ+73&&x>148&&x<204||
     z>victoryZ&&z<victoryZ+55&&x>31&&x<257||
     x<-1620&&z>venturaCenterZ(x)&&z<venturaCenterZ(x)+66)return true;
  // Drivers need a clear view of the west rink sign and the lettering
  // over the hospital's drop-off, including from the opposite lane.
  if(x>vanNuysX&&x<1139&&Math.abs(z+1237)<115||
     x>501&&x<550&&Math.abs(z+2501)<165)return true;
  return (z>=freewayDeck.north&&z<=freewayDeck.south&&Math.abs(x+142-westShift(z))<62)||
   basinRoads.some(r=>r.points.some((p,i)=>i&&streetSegmentDistance(x,z,r.points[i-1],p)<r.halfWidth+8))||
   entranceBoards.some(b=>Math.abs(x-b.x)<32&&Math.abs(z-b.z)<85)||
   valleyStops.some(v=>streetSegmentDistance(x,z,v.p,v.target)<14)||
   pointNearRiver(x,z)||encinoOakReservedAt(x,z,2)||onBoulevard(x,z)||regionalAccessRoadAt(x,z,4)||
   valleyLots.some(o=>near(x,z,o.lot,o.kind==='plots'?22:4))||near(x,z,ventura76.lot,6)||near(x,z,casaDeCadillac.lot,6)||regionalRiverBridges.some(b=>near(x,z,b.bounds,7))||
   valleyJunctions.some(o=>Math.abs(x-o.x)<o.halfX+18&&Math.abs(z-o.z)<o.halfZ+19)||
   districtPalms.some(p=>Math.abs(x-p.p[0])<18&&Math.abs(z-p.p[1])<18)||
   regionalRoads.some(r=>r.points.some((p,j)=>j&&Math.abs(p[0]-x)<180&&streetSegmentDistance(x,z,r.points[j-1],p)<r.halfWidth+5));
 }
 function row(x,z,end,axis,w,spacing=67){
  for(let i=0,j=axis?x:z;j<end;i++,j+=spacing){
   for(const s of [-1,1]){
    const shift=(s===1?19:0)+5*Math.sin(i*9.3+x),off=s*(w+5.6+i%3);
    const a=axis?j+shift:x+off,b=axis?z+off:j+shift;
    if(reserved(a,b))continue;
    if(axis&&z===tunnel.z&&a>tunnel.west&&a<tunnel.east)continue;
    if((i+(s>0?0:11))%21===4&&!(z===victoryZ&&a<50&&a>-1100)){
     busStop(at(a,b,axis?(s>0?'N':'S'):(s>0?'W':'E')));continue;
    }
    const k=at(a,b,axis?'W':'S');
    if((i+(s===1?1:0))%3===0){
     k.trim(()=>light(k,0,0,s));continue;
    }
    if(axis&&z===victoryZ&&a<50&&a>-1100)continue;
    if((i+s)%5===0)continue;
    const h=9.6+Math.sin(a*2.77+b)*3+i%6;
    // Narrow, high crowns leave truck clearance at the outer lane.
    if(i%4===1&&z!==shermanZ)shadeTree(k,0,0,10.3+h*.083,i,7.4);
    else palm(k,0,0,h,i*s);
   }
  }
 }
 const [west,north,east]=valleyBounds;
 row(balboaX,north+40,400,0,30);row(vanNuysX,north+40,-333,0,32,61);
 row(vanNuysVenturaX,192,558,0,32,61);
 row(-1200,north+60,victoryZ-50,0,23);row(hayvenhurstTurn.x,hayvenhurstTurn.z+103,-14,0,22);
 row(501,north+60,-1940,0,38,71);
 row(west+35,shermanZ,1360,1,29,69);row(west+48,victoryZ,east-45,1,31,85);
 row(-330,burbankZ,east-40,1,26,91);
 for(let x=west+39;x<east-43;x+=66){
  if(x>-1195&&x<1395)continue;
  for(const i of [-1,1]){
   const z=venturaCenterZ(x)+i*52;
   if(!reserved(x,z))palm(at(x,z),0,0,13+2*Math.sin(x),x);
  }
 }
}
// Narrow concrete walks on the two original principal streets. Their
// pavement is slightly lower than the other arteries at every intersection.
function principalWalks(at){
 const k=at(0,0);
 for(const route of ['sep','ventura']){
  const vert=route==='sep',half=vert?38:40;
  for(const s of [-1,1])for(let i=valleyBounds[vert?1:0];i<(vert?-166:valleyBounds[2]-10);i+=12){
   if(!vert&&i>-1196&&i<1455)continue;
   const point=(t,u)=>{
    const off=s*(half+u),x=vert?501+off:t,z=vert?t:venturaCenterZ(t)+off;
    return [x,-.047,z];
   };
   const [x,,z]=point(i+6,4.5);
   if(regionalAccessRoadAt(x,z,6.2)||pointNearRiver(x,z))continue;
   k.quad(point(i,0),point(i+12,0),point(i+12,8.5),point(i,8.5),curbColor);
   if(i%24===0)k.quad(point(i,.3),point(i+12,.3),point(i+12,.75),point(i,.75),white);
  }
 }
}
export function buildStreets(at){
 valleyJunctions.forEach((o,i)=>junction(at,o,i));
 // Warn approaching drivers before the uninterrupted bend. Westbound
 // chevrons sit outside the shoulder, with their backs toward the dam.
 const {x,z}=hayvenhurstTurn;
 const k=at(x,z);
 for(const [u,v,a] of [[29,44,-.26],[10,-8,-.72],[-42,-29,-.08]]){
  k.bar([u,0,v],[u,2.52,v],.084,steel);
  k.wall(u,v,1.34,3.3,1.29,undefined,0,0xfbc329,a);
  const p=(l,h)=>[u+l*Math.cos(a)+.11*Math.sin(a),1.34+h,v-l*Math.sin(a)+.11*Math.cos(a)];
  for(const end of [.08,1.21])k.quad(p(.08,.64),p(1.39,end),p(.11,end),p(-1.36,.64),ink);
 }
 streetside(at);principalWalks(at);
}
