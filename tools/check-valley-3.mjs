// End-to-end Valley smoke test. The surface-streets suite also drives the
// bends, turns and driveways and raycasts the actual pavement. Here we exercise
// full-length drives without respawning at intersections or bridge portals.
import assert from 'node:assert/strict';
import {SCALE,heightAt} from '../dist/plan.mjs';
import {advanceCar,createDriveState,fleetHomes,vehicleGroundHeight} from '../dist/driving.mjs';
import {worldDamage} from '../dist/world-damage.mjs';
import {valleyBounds,balboaX,vanNuysX,shermanZ,victoryZ,burbankZ,hayvenhurstTurn,airportHayvenhurstX,tunnel,tunnelHeight} from '../dist/valley-grid.mjs';
import {hayvenhurstRoad,onBoulevard,venturaCenterZ,sepulvedaCenterX} from '../dist/road-grid.mjs';
import {valleyLots,valleyLandmarks,valleyPoint,valleyRoof,valleyHeight,washBay,chevronPlan,valleyName} from '../dist/valley-places-plan.mjs';
import {valleyJunctions} from '../dist/valley-junctions.mjs';
import {moonBridge,gardenBridgeHeight,velodrome,trackHeight,recreationCenter,tennisCourt} from '../dist/valley-recreation-plan.mjs';
import {regionalAccessRoadAt,regionalAccessRoads,regionalRiverBridges} from '../dist/regional-access-plan.mjs';
import {regionalRoads,riverCenterZ,riverHalfWidth} from '../dist/regional-roads-plan.mjs';
import {streetSegmentDistance} from '../dist/street-geometry.mjs';
import {freewayDeck,westShift} from '../dist/freeway-plan.mjs';
import {districtBuildings} from '../dist/district-plan.mjs';
import {districtPalms} from '../dist/district-palms-plan.mjs';
import {scatteredHouses} from '../dist/scattered-houses-plan.mjs';
import {sceneryBuildingBounds} from '../dist/district-scenery.mjs';
import {neighborhoodBuildings} from '../dist/neighborhood-infill-plan.mjs';
import {northRetailSites} from '../dist/north-retail-plan.mjs';
import {genestaPark} from '../dist/genesta-park-plan.mjs';
import {losEncinosPark} from '../dist/los-encinos-plan.mjs';
import {basinDam} from '../dist/sepulveda-basin-plan.mjs';
import {valleyCollege} from '../dist/valley-college-plan.mjs';
import {fashionSquare} from '../dist/fashion-square-plan.mjs';
import {vanNuysAirport} from '../dist/van-nuys-airport-plan.mjs';

import {surfaceStreetHeight} from '../dist/surface-streets-plan.mjs';
import {valleyBlocks} from '../dist/valley-blocks.mjs';
const [west,north,east,south]=valleyBounds,sep=sepulvedaCenterX(0),hay=hayvenhurstRoad.centerX;
const stats={landmarks:valleyLandmarks.length,lots:valleyLots.length,intersections:valleyJunctions.length,
 bridges:regionalRiverBridges.length,parkingChecks:0,footAndWheelProbes:0,drives:0,frames:0};
assert((east-west)*SCALE<1200&&(south-north)*SCALE<1420,'Keep the travel area compact');
const area=(east-west)*(south-north);
assert(area<=3245*4020*1.36&&area<5250*6130*.56,'Keep the compact footprint relative to both earlier maps');
assert(balboaX<airportHayvenhurstX&&airportHayvenhurstX<hay&&hay<sep&&sep<vanNuysX);
assert(shermanZ<victoryZ&&victoryZ<burbankZ&&burbankZ<venturaCenterZ(balboaX));
const named=id=>regionalAccessRoads.find(r=>r.id===id).controlPoints;
assert.equal(Math.max(...named('hayvenhurst-north').map(p=>p[1])),victoryZ);
assert(Math.min(...named('hayvenhurst-south').map(p=>p[1]))>=burbankZ,'Keep the middle basin open');
assert(!regionalAccessRoadAt(hay,-2100)?.name.startsWith('Hayvenhurst'));
for(const blvd of ['Balboa Bl','Hayvenhurst Av','Sepulveda Bl','Van Nuys Bl']){
 for(const cross of ['Sherman Way','Victory Bl','Burbank Bl','Ventura Bl']){
  // Original mall and mansion signals have their own detailed models.
  if(cross==='Ventura Bl'&&['Hayvenhurst Av','Sepulveda Bl'].includes(blvd))continue;
  const moved=blvd==='Hayvenhurst Av'&&cross==='Burbank Bl';
  const j=valleyJunctions.filter(v=>v.north===blvd&&v.east===cross);
  assert.equal(j.length,moved?0:1,blvd+' & '+cross);
  if(moved){
   const t=valleyJunctions.find(v=>v.north==='Balboa Bl'&&v.east===blvd);
   assert.deepEqual([t.x,t.z,t.missing],[balboaX,hayvenhurstTurn.z,'W']);
   assert.deepEqual(named('hayvenhurst-south').at(-1),[t.x,t.z]);
   assert(t.z-t.halfZ>basinDam.bounds[3]);
  }
 }
}
assert.equal(stats.bridges,3);
assert.equal(valleyJunctions.length,14);
assert.deepEqual([...new Set(regionalAccessRoads.filter(r=>r.halfWidth>=22).map(r=>r.name))],
 ['Balboa Boulevard','Hayvenhurst Avenue','Van Nuys Boulevard','Burbank Boulevard','Victory Boulevard','Sherman Way']);
assert.deepEqual(regionalAccessRoads.filter(r=>r.halfWidth<22).map(r=>r.id),
 ['airport-approach','flyaway-entry','fashion-north','fashion-south','dam-runup']);
assert.equal(new Set(valleyLandmarks.map(o=>o.name)).size,valleyLandmarks.length);
// Recorded destinations in the first Valley release. Two invented
// showroom copies were retired, and Chevys now fills the cleaners' lot.
assert(!valleyLandmarks.some(o=>o.id==='encino-cleaners'));
for(const id of [
 'chevys','station-83','dwp-130','balboa-golf','encino-velodrome',
 'birmingham-high','alta-dena','balboa-donuts','balboa-service','woodley-lakes',
 'japanese-garden','tillman','flyaway','beeps','sherman-muffler',
 'fickett-towers','masonic-center','church-on-the-way','valley-presbyterian','sepulveda-drive-in',
 'wagon','firestone','van-nuys-bank','fox-van-nuys','victory-liquor',
 'harts','rexall','van-nuys-post','van-nuys-city-hall','van-nuys-court',
 'van-nuys-high','law-dogs','pollard-chevrolet','bills-burgers','iceland',
 'van-nuys-wash','sherman-oaks-hospital','sherman-oaks-park','lamplighter','sherman-oaks-cinema',
])assert(valleyLandmarks.some(o=>o.id===id),'Lost landmark '+id);
assert.equal(new Set(valleyBlocks.map(([kind])=>kind)).size,valleyBlocks.length,'One of each stock building');
assert.equal(valleyBlocks.filter(([kind])=>kind==='garage').length,1,'Exactly one generic brake shop');
for(const era of ['brick','photo','modern']){
 const names=valleyLandmarks.map(o=>valleyName(o,era));
 assert.equal(new Set(names).size,names.length,era+' repeats a business');
}
assert(!valleyLots.some(o=>o.kind==='dealer'),'No clones of the Chevrolet showroom');
// On Burbank the river is nearly north-south. Its full swept width must
// remain inside the bridge, including both right and left shoulders.
const [bw,bn,be,bs]=regionalRiverBridges.find(b=>b.road==='burbank').bounds;
for(let x=bw-36;x<=be+36;x++){
 const z=riverCenterZ(x);
 if(z+riverHalfWidth>=bn&&z-riverHalfWidth<=bs)assert(x>=bw&&x<=be,'Burbank deck ends in the river');
}
const overlaps=([w,n,e,s],[a,b,c,d],pad=0)=>w<c+pad&&e>a-pad&&n<d+pad&&s>b-pad;
// The park's narrow walkway opens onto Ventura between buildings.
// Reserve each of the three actual regions instead of the empty corners
// of their combined bounding box.
const parkRegions=losEncinosPark.regions.map(([l,b,r,t])=>{
 const pts=[[l,b],[l,t],[r,b],[r,t]].map(p=>losEncinosPark.point(...p));
 const xs=pts.map(p=>p[0]),zs=pts.map(p=>p[1]);
 return [Math.min(...xs),Math.min(...zs),Math.max(...xs),Math.max(...zs)];
});
const occupied=[...sceneryBuildingBounds,...northRetailSites.map(o=>o.lot),genestaPark.lot,...parkRegions,
 basinDam.bounds,vanNuysAirport.bounds,vanNuysAirport.runway.bounds,fashionSquare.bounds,fashionSquare.northApproach,fashionSquare.southApproach,
 ...valleyCollege.grounds,...valleyCollege.approaches,
 ...[...districtBuildings,...neighborhoodBuildings,...scatteredHouses,...valleyCollege.buildings,
  ...fashionSquare.buildings,...vanNuysAirport.buildings].map(o=>o.bounds)].filter(Boolean);
const freewaySegments=regionalRoads.flatMap(({points,halfWidth})=>points.slice(1).map((p,i)=>[p,points[i],halfWidth+4]));
assert.equal(new Set(valleyLots.map(o=>o.id)).size,valleyLots.length);
for(const {id,lot} of valleyLots){
 const [w,n,e,s]=lot;
 assert(w>=west&&n>=north&&e<=east&&s<=south&&w<e&&n<s,id+' leaves world');
 const b=occupied.find(rect=>overlaps(lot,rect));
 assert(!b,id+' overlaps '+b);
 for(const {p:[x,z]} of districtPalms)assert(!overlaps(lot,[x,z,x,z],1.25),id+' covers a palm');
 for(const {p:[x,z],name} of fleetHomes)assert(!overlaps(lot,[x,z,x,z],12),id+' crowds '+name);
 // Inspect all four edges and the interior. Reject intrusions even when
 // only the driveway, or a single corner, intersects the travel corridor.
 const candidates=freewaySegments.filter(([a,b,h])=>w<Math.max(a[0],b[0])+h&&e>Math.min(a[0],b[0])-h&&
  n<Math.max(a[1],b[1])+h&&s>Math.min(a[1],b[1])-h);
 for(let u=w;u<e+5;u+=5)for(let v=n;v<s+5;v+=5){
  const x=Math.min(u,e),z=Math.min(v,s),q=x-westShift(z);
  assert(!onBoulevard(x,z)&&!regionalAccessRoadAt(x,z),id+' crosses a street');
  assert(Math.abs(z-riverCenterZ(x))>=riverHalfWidth+3,id+' crosses the channel');
  assert(q<freewayDeck.west-2||q>freewayDeck.east+2,id+' crosses I-405');
  assert(!candidates.some(([a,b,h])=>streetSegmentDistance(x,z,a,b)<h),id+' covers freeway or ramp');
 }
 occupied.push(lot);
}
console.log('Lot and grid checks passed.');
let openTunnel=false;
function support(x,z,y,modern){
 for(const h of [heightAt(x,z,y,0,openTunnel,modern),vehicleGroundHeight(x,z,y,{modern})]){
  assert(h!=null&&Math.abs(h-y)<.04,'Unexpected floor '+h+' at '+[x,z,y]+' modern='+modern);
 }
 stats.footAndWheelProbes++;
}
const chevron=valleyLandmarks.find(o=>o.kind==='chevron');
const legs=[
 ['Chevron pump aisle',valleyPoint(chevron,-2,6),valleyPoint(chevron,-2,107)],
 ['Balboa',[balboaX,north+78],[balboaX,355]],
 ['Hayvenhurst (airport)',[airportHayvenhurstX,shermanZ-28],[airportHayvenhurstX,victoryZ-18]],
 ['Hayvenhurst (Encino)',[hay,hayvenhurstTurn.z+69],[hay,1320]],
 ['Hayvenhurst (farms)',[balboaX,hayvenhurstTurn.z],[hay-65,hayvenhurstTurn.z]],
 ['Sepulveda',[sep,north+78],[sep,727]],['Van Nuys',[vanNuysX,north+78],[vanNuysX,-310]],
 ['Van Nuys by Ventura',[1560,210],[1560,945]],
 ['Sherman Way',[west+75,shermanZ],[named('sherman-east').at(-1)[0]-50,shermanZ]],
 ['Victory',[west+75,victoryZ],[east-75,victoryZ]],
 ['Burbank',[-488,burbankZ],[east-75,burbankZ]],
 ['Ventura',...[west+75,east-75].map(x=>[x,venturaCenterZ(x)])]
];
function drive(label,start,end,home,modern){
 const dx=end[0]-start[0],dz=end[1]-start[1],len=Math.hypot(dx,dz);
 const p=[start[0]-dz/len*9,start[1]+dx/len*9]; // right-hand traffic
 const car=createDriveState({...home,p,y:0,yaw:Math.atan2(dx,-dz)});
 car.speed=13;
 let low=0;
 for(let i=0;i<len*1.25;i++){
  advanceCar(car,{forward:car.speed<13},1/30,openTunnel,()=>false,false,modern);
  stats.frames++;
  assert(car.speed>5&&Number.isFinite(car.y)&&!car.airborne,label+' obstruction at '+[car.x,car.z,car.y]);
  low=Math.min(low,car.y);
  if(((car.x-p[0])*dx+(car.z-p[1])*dz)/len>=len-1){
   if(label==='Sherman Way')assert(Math.abs(low-tunnel.floor)<.02&&Math.abs(car.y)<.01,'Must descend into and leave runway tunnel');
   stats.drives++;return;
  }
 }
 assert.fail(label+' did not reach end of route');
}
const truck=fleetHomes.find(v=>v.body?.height===3.9&&v.body?.halfLength>=6.5);
assert(truck&&fleetHomes.length===58);
for(const era of ['brick','photo','modern']){
 worldDamage.setEra(era);openTunnel=era==='brick';
 const modern=era==='modern';
 for(const {p,y=0,name} of fleetHomes){
  assert(heightAt(...p,y,0,openTunnel,modern)!=null&&vehicleGroundHeight(...p,y,{modern})!=null,name+' parking blocked');
  stats.parkingChecks++;
 }
 for(let v=-5;v<42;v+=2)for(const u of [-11,-2,7]){
  const p=valleyPoint(chevron,u,v);
  support(...p,0,modern);support(...p,chevronPlan.top,modern);
  assert.equal(valleyRoof(...p,modern),chevronPlan.top);
  assert.equal(valleyHeight(...p,0,modern,true,chevronPlan.bottom),null);
 }
 for(const island of chevronPlan.islands){
  const p=valleyPoint(chevron,...island);
  assert.equal(valleyHeight(...p,0,modern,true),null,'Block pump islands');
 }
 const wash=valleyLandmarks.find(o=>o.kind==='wash');
 for(const u of [10,29,45])for(let v=-45;v<=42;v+=3){
  const p=valleyPoint(wash,u,v);
  support(...p,0,modern);support(...p,washBay.top,modern);
  assert.equal(valleyRoof(...p,modern),washBay.top);
  assert.equal(valleyHeight(...p,0,modern,true,4.6),null,'The wash canopy limits vehicle clearance');
 }
 for(const {x,z,north,east} of valleyJunctions){
  const gutter=east==='Ventura Bl'||north==='Sepulveda Bl';
  support(x,z,gutter?-.11:0,modern);
  if(!gutter)continue;
  // Follow the full grade in each direction. Along the original
  // boulevards there must be no step up to a cross street.
  for(const axis of [0,1]){
   let last;
   for(let i=-100;i<=100;i++){
    const u=axis?x:x+i,v=axis?z+i:z+(east==='Ventura Bl'?i*.06:0);
    const y=vehicleGroundHeight(u,v,last??0,{modern});
    assert(Number.isFinite(y)&&Math.abs(surfaceStreetHeight(u,v)-y)<.013,'Street grade at '+[u,v]);
    assert(last===undefined||Math.abs(y-last)<.004,'Wheel step at '+[u,v]);
    support(u,v,y,modern);last=y;
   }
  }
 }
 for(let x=tunnel.west;x<=tunnel.east;x+=2)for(const lane of [-20,0,20])support(x,shermanZ+lane,tunnelHeight(x),modern);
 // Check the layer above the road as well, at the actual runway crossing.
 const [w,,e]=vanNuysAirport.runway.bounds;
 support((w+e)/2,shermanZ,0,modern);
 for(let z=moonBridge.z-90;z<=moonBridge.z+90;z++)support(moonBridge.x,z,gardenBridgeHeight(z),modern);
 for(let i=0;i<360;i++)for(const r of [.80,.89,.98]){
  const a=i*Math.PI/180,{x,z,rx,rz}=velodrome;
  support(x+r*rx*Math.cos(a),z+r*rz*Math.sin(a),trackHeight(r,a),modern);
 }
 const {x:rx,z:rz,courts,fields}=recreationCenter;
 for(let offset=-287;offset<=287;offset+=3){
  for(const side of [-1,1])support(rx+86*side,rz+offset,0,modern);
 }
 for(const [x,z] of courts){
  for(const d of [-tennisCourt.screen,0,tennisCourt.screen]){
   const u=rx+x,v=rz+z+d;
   assert.equal(heightAt(u,v,0,0,openTunnel,modern),null,'The tennis nets and windscreens block walking');
   assert.equal(vehicleGroundHeight(u,v,0,{modern}),0,'Nets are decorative for vehicles');
   support(u-33,v,0,modern);support(u+33,v,0,modern);
  }
  for(const side of [-1,1])support(rx+x,rz+z+side*tennisCourt.baseline,0,modern);
 }
 for(const f of fields){
  support(rx,rz+f+53,0,modern);
  assert.equal(heightAt(rx,rz+f+65,0,0,openTunnel,modern),null,'Behind home plate the backstop blocks walking');
 }
 if(process.argv.includes('--surfaces-only'))continue;
 for(const [name,a,b] of legs)for(const home of [fleetHomes[0],truck]){
  drive(name,a,b,home,modern);drive(name,b,a,home,modern);
 }
 console.log(era+' drives passed.');
}
console.log(JSON.stringify(stats));
