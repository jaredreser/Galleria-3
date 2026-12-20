import assert from 'node:assert/strict';
import * as T from '../dist/vendor/three.module.min.js';
import {fashionSquare as site,squarePoint as pt,fasciaOffset,fashionSquarePoint as A,fashionSquareZ as Z,fashionSquareStops,fashionSquareFerrariParking,fashionSquareHeight,fashionSquareInside,fashionSquareContains,fashionSquareReservedAt,fashionSquareGroundBlocked,fashionSquareRoofHeight,fashionSquareFlightHeight,fashionSquareCeiling,fashionSquareCameraFixture} from '../dist/fashion-square-plan.mjs';
import {valleyLandmarks} from '../dist/valley-places-plan.mjs';
import {backgroundBuildings} from '../dist/district-scenery.mjs';
import {buildFashionSquare} from '../dist/fashion-square.mjs';
import {casaDeCadillac} from '../dist/casa-de-cadillac-plan.mjs';
import {mcgeesStorage,mcgeesGroundBlocked} from '../dist/mcgees-storage-plan.mjs';
import {buildMcgeesStorage} from '../dist/mcgees-storage.mjs';
import {districtPalms} from '../dist/district-palms-plan.mjs';
import {regionalAccessRoads} from '../dist/regional-access-plan.mjs';
import {regionalRoads} from '../dist/regional-roads-plan.mjs';
import {heightAt,SCALE} from '../dist/plan.mjs';
import {createDriveState,fleetHomes,advanceCar,carBody,toggleVehicleFlight,carExitPoint} from '../dist/driving.mjs';
import {flightSolidHeight} from '../dist/delorean-flight.mjs';
import {worldDamage} from '../dist/world-damage.mjs';

const near=(a,b,label,t=.055)=>assert(Number.isFinite(a)&&Math.abs(a-b)<t,label+': '+a+' vs '+b);
const center=b=>[(b[0]+b[2])/2,(b[1]+b[3])/2],clear=()=>false;
const sceneWalkOnly=process.argv.includes('--scene-walk-only');
assert.deepEqual(fashionSquareStops.map(s=>s.id),['fashion-square','fashion-square-court']);
assert.equal(site.courtStop.outdoor,false);assert.equal(site.visitorStop.outdoor,true);
assert.deepEqual(site.bounds,[1360,-1215,1990,-460],'The inland mall clears the original frontage and the freeway');
assert.deepEqual(site.northEntry,[1830,-1265],'Rear drive to Burbank');
assert.deepEqual(site.southEntry,[1765,-402],'South visitor parking beside the 101');
assert.deepEqual(site.drives.map(d=>d.width),[28,36,36],'Lane widths stay full-size');
assert.equal(site.fountain.radius,2.42,'The wishing fountain leaves space for the atrium paths');
assert.equal(site.storefronts.length,40);
assert.equal(site.storefronts.filter(s=>s.along).length,6);
assert.equal(site.storefronts.filter(s=>s.level).length,22);
for(const era of ['brick','photo','modern']){
 const list=site.storefronts.filter(s=>era!=='brick'||s.volume.phase!=='enclosed').map(s=>s.names[era]);
 assert.equal(new Set(list).size,era==='brick'?16:40,'Each shop has its own sign in '+era);
}
assert.equal(site.voids.length,3);
assert.equal(site.escalators.length,2);
for(const v of site.voids)assert(v[2]-v[0]>2*(v[3]-v[1]));
assert(site.hall[2]-site.hall[0]>4*(site.hall[3]-site.hall[1]),'Main concourse links west and east anchors');
assert(site.dining[1]===site.hall[3]&&site.dining[3]===site.bridge[1]&&site.bridge[3]===site.garage[1]);
for(const side of [pt(0,-24)[1],pt(0,36)[1]]){
 const posts=site.bollards.filter(b=>b.p[1]===side);assert.equal(posts.length,8);
 near((posts[1].p[0]-posts[0].p[0])*SCALE,1.86,'Original bollard spacing stays accessible',1e-9);
}
assert.equal(fashionSquareFerrariParking.apron[2]-fashionSquareFerrariParking.apron[0],36,'The Ferrari parking pocket is not narrowed');
for(const s of site.solids)assert(s.bounds[0]>=site.bounds[0]&&s.bounds[2]<=site.bounds[2],'Mall fixture lies inside restored parcel: '+s.id);
const frontage=[{bounds:[815,405.5,935,486.5],height:9},{bounds:[965,371,1105,451],height:8}];
for(const original of frontage){
 assert(!backgroundBuildings.some(b=>b.bounds.every((v,i)=>v===original.bounds[i])),'No filler buildings cover McGee’s or La Frite');
 for(const p of [center(original.bounds),[original.bounds[0],original.bounds[1]],[original.bounds[2],original.bounds[3]]]){
  assert(!fashionSquareContains(...p),'Mall ownership must not override restored Ventura frontage');
  assert.equal(fashionSquareHeight(...p,0),undefined);
 }
}
for(const road of regionalRoads)for(const [x,z] of road.points)for(const dz of [-road.halfWidth,0,road.halfWidth])
 assert(!fashionSquareContains(x,z+dz),'The north parking parcel must not claim freeway support');
assert.equal(fleetHomes.filter(h=>h.id==='ferris-ferrari').length,1);
assert.deepEqual(fleetHomes.find(h=>h.id==='ferris-ferrari').p,fashionSquareFerrariParking.p);
assert(casaDeCadillac.lot[1]-site.southEntry[1]>600,'Mall driveway stays north of Casa de Cadillac');
for(const p of districtPalms)assert(!fashionSquareReservedAt(...p.p),'Unreserved district palm at '+p.p);
for(const h of fleetHomes.filter(h=>h.id!=='ferris-ferrari'))assert(!fashionSquareContains(...h.p),'Mall occupies existing vehicle home '+h.id);
for(const road of regionalAccessRoads)for(let i=1;i<road.points.length;i++){
 const a=road.points[i-1],b=road.points[i],count=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/8);
 for(let j=0;j<=count;j++){const p=a.map((v,k)=>v+(b[k]-v)*j/count);assert(!fashionSquareGroundBlocked(...p,0,3.9,.16),'Mall blocks retained road '+road.id)}
}
for(const road of site.drives)for(let i=1;i<road.points.length;i++){
 const a=road.points[i-1],b=road.points[i],dx=b[0]-a[0],dz=b[1]-a[1],length=Math.hypot(dx,dz),steps=Math.ceil(length/3);
 for(let j=0;j<=steps;j++)for(const offset of [0,road.width/2-.8,-road.width/2+.8]){
  const p=[a[0]+dx*j/steps-dz/length*offset,a[1]+dz*j/steps+dx/length*offset];
  assert(!fashionSquareGroundBlocked(...p,0,3.9,.16),'Visible fixture intrudes into full mall road width '+road.id+' at '+p);
 }
}

const scene=new T.Scene(),common=new T.Group(),historic=new T.Group(),modern=new T.Group(),snowGroup=new T.Group();
scene.add(common,historic,modern,snowGroup);modern.visible=false;snowGroup.visible=false;
let active=common;const up=new T.Vector3(0,1,0),maps=[],texts=[];
const snow=new T.MeshBasicMaterial({name:'Test shared snow caps',color:0xffffff,side:T.DoubleSide});
const at=(p,y)=>new T.Vector3(p[0]*SCALE,y,p[1]*SCALE);
const material=(name,color,opts={})=>new T.MeshStandardMaterial({name,color,...opts});
function add(g,m,p=new T.Vector3(),q=new T.Quaternion(),scale=new T.Vector3(1,1,1)){
 const mesh=new T.Mesh(g.clone(),m);mesh.position.copy(p);mesh.quaternion.copy(q);mesh.scale.copy(scale);(m===snow?snowGroup:active).add(mesh);
}
function box(p,y,w,h,d,m,yaw=0){const g=new T.BoxGeometry(w,h,d);add(g,m,at(p,y),new T.Quaternion().setFromAxisAngle(up,yaw));g.dispose()}
function cylinder(p,y,r,h,m,round=false){const g=new T.CylinderGeometry(r,r,h,round?32:10);add(g,m,at(p,y));g.dispose()}
function beam(a,ay,b,by,r,m,rect=false){const p=at(a,ay),q=at(b,by),v=q.clone().sub(p),g=rect?new T.BoxGeometry(r,v.length(),r):new T.CylinderGeometry(r,r,v.length(),10);add(g,m,p.add(q).multiplyScalar(.5),new T.Quaternion().setFromUnitVectors(up,v.normalize()));g.dispose()}
function panel(a,b,y,h,d,m){const dx=(b[0]-a[0])*SCALE,dz=(b[1]-a[1])*SCALE;box([(a[0]+b[0])/2,(a[1]+b[1])/2],y,Math.hypot(dx,dz),h,d,m,-Math.atan2(dz,dx))}
function shape(poly,holes,y,m){const points=p=>p.map(([x,z])=>new T.Vector2(x*SCALE,-z*SCALE)),s=new T.Shape(points(poly));s.holes=holes.map(p=>new T.Path(points(p)));const g=new T.ShapeGeometry(s);g.rotateX(-Math.PI/2);add(g,m,new T.Vector3(0,y,0));g.dispose()}
function canvasMap(w,h,paint){const g=new Proxy({font:'',measureText:t=>({width:t.length*48}),fillText:t=>texts.push(t)},{get:(obj,k)=>k in obj?obj[k]:()=>{},set:(obj,k,v)=>(obj[k]=v,true)});paint(g,w,h);const map=new T.CanvasTexture({width:w,height:h});maps.push(map);return map}
function variant(group,fn){const old=active;active=group;fn();active=old}
const open=new T.Group(),enclosed=new T.Group(),nineties=new T.Group();scene.add(open,enclosed,nineties);
const select=era=>{
 historic.visible=era!=='modern';modern.visible=!historic.visible;open.visible=era==='brick';
 enclosed.visible=!open.visible;nineties.visible=era==='photo';worldDamage.setEra(era);
};
function quad(points,m){
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute((points.length===3?[0,1,2]:[0,1,2,0,2,3]).flatMap(i=>points[i].toArray()),3));
 g.computeVertexNormals();add(g,m);g.dispose();
}
const stats=buildFashionSquare({material,box,panel,beam,cylinder,shape,quad,add,at,canvasMap,snowCaps:snow,
 historic:fn=>variant(historic,fn),modernOnly:fn=>variant(modern,fn),original:fn=>variant(open,fn),renovated:fn=>variant(enclosed,fn),
 renovatedHistoric:fn=>variant(nineties,fn)});
select('photo');
scene.updateMatrixWorld(true);const ray=new T.Raycaster(),down=new T.Vector3(0,-1,0);
const visible=o=>{for(let p=o;p;p=p.parent)if(!p.visible)return false;return true};
function cast(p,y,direction,max){ray.set(at(p,y),direction);ray.near=.0001;ray.far=max;return ray.intersectObject(scene,true).filter(h=>visible(h.object))}
let geometryRays=0,walkingSamples=0,drives=0,closedStops=0,canopyStops=0,bollardsChecked=0,landings=0,snowRays=0,retainedStorageStops=0;
for(const era of ['brick','photo','modern']){
 select(era);
 const early=era==='brick';
 const enabled=s=>(s.phase!=='historic'||era!=='modern')&&s.phase!==(early?'enclosed':'open');
 for(const s of [...site.solids,...site.roundSolids].filter(enabled)){
  const p=s.p||center(s.bounds),top=fashionSquareFlightHeight(...p,{open:early}),hit=cast(p,top+2,down,top+3)[0];
  assert(hit,'Missing actual solid '+s.id);
  near(hit.point.y,top,'Shared and rendered top '+era+' '+s.id,.09);geometryRays++;
 }
 for(const sign of site.signs.filter(enabled)){
  const p=sign.p.map((v,i)=>v+sign.normal[i]*1.5/SCALE),dir=new T.Vector3(-sign.normal[0],0,-sign.normal[1]);
  const h=sign.bottom+sign.height*(era==='photo'&&sign.art==='fashion-square'?.31:.5);
  const hit=cast(p,h,dir,2)[0];
  assert(hit?.object.material.name==='Fashion Square shop lettering','Hidden or missing '+era+' '+sign.id);
  const branch=sign.art==='fashion-square'?early?open:era==='photo'?nineties:modern:era==='modern'?modern:historic;
  assert.equal(hit.object.parent,branch,'Only the correct era lettering faces the viewer');geometryRays++;
  if(sign.curved){
   for(const x of [-4.71,-2.11,2.11,4.71]){
    const sample=[p[0]+x/SCALE,p[1]],face=cast(sample,h,dir,3)[0];
    assert.equal(face?.object.material.name,'Fashion Square shop lettering','Sign follows the rounded south wall');
    near(hit.distance-face.distance,fasciaOffset(x),'Letters stay just clear of the cladding',.012);
    geometryRays++;
   }
  }
 }
 for(const shop of site.storefronts.filter(s=>enabled(s.volume))){
  const n=shop.normal,dir=new T.Vector3(-n[0],0,-n[1]),y=shop.level*site.upper;
  const face=(a,b=0)=>shop.p.map((v,i)=>v+(n[i]*(shop.depth+a)+(i?-n[0]:n[1])*b)/SCALE);
  if(!shop.along){
   const window=cast(face(.28,shop.width*.29),y+2.01,dir,.51)[0];
   assert.equal(window?.object.material.name,'Fashion Square display window glazing','A glazed merchandise case faces the walk '+shop.id);
   near(window.distance,.286,'Glazing follows the actual case projection',.012);geometryRays++;
  }
  assert(fashionSquareGroundBlocked(...face(-.03),y,1.64,.1,false,early),'Visible case stops walking: '+shop.id);
  const sign=cast(face(1.31),y+3.86,dir,1.56)[0];
  assert.equal(sign?.object.material.name,'Fashion Square shop lettering','Each storefront has a visible name '+shop.id);geometryRays++;
 }
 const overhead=early?[[-66,24],[70,23],[-36,52]]:[[3,16],[2,-16],[10,3],[-14,-6.4],[-66,24],[70,23],[-36,52]];
 for(const [x,z] of overhead){
  const p=pt(x,z),expected=fashionSquareCeiling(...p,0,{open:early}),hit=cast(p,1.64,up,16)[0];
  assert(hit,'Missing real overhead '+[x,z]);near(hit.point.y,expected,'Exact roof/canopy underside '+[x,z]);geometryRays++;
 }
 assert.equal(fashionSquareCeiling(...pt(-9,1),0,{open:early})===Infinity,early,'Only the original court is open to the sky');
}
select('photo');
scene.traverse(o=>{if(!o.isMesh||o.material.name!=='Fashion Square shop lettering')return;
 const uv=o.geometry.attributes.uv;
 for(let i=0;i<uv.count;i++)assert(uv.getX(i)>0&&uv.getX(i)<1&&uv.getY(i)>0&&uv.getY(i)<1,'Lettering stays within its atlas');
 assert(o.material.isMeshBasicMaterial&&!o.material.toneMapped&&!o.material.transparent,'Sign materials remain legible');
});
assert(texts.includes('The Broadway')&&texts.includes('Bullock’s')&&texts.includes('bloomingdale’s')&&texts.includes('macy’s'));
assert(texts.includes('I. MAGNIN & CO.')&&texts.includes('Desmond’s')&&texts.includes('FOOD COURT'));
for(const light of site.lights){
 assert(fashionSquareCameraFixture(...light.p));assert(fashionSquareGroundBlocked(...light.p));
 assert(fashionSquareFlightHeight(...light.p)>7);
 near(fashionSquareFlightHeight(...light.p,{ignoreStreetFixtures:true}),0,'Camera-only lamp exception');
 assert.equal(fashionSquareCeiling(...light.p,0,{ignoreStreetFixtures:true}),Infinity);
}
for(const p of [[0,33.7],[-40,14],[35,-15],[-64,-5],[70,23],[71,1]].map(p=>pt(...p))){
 snowGroup.visible=true;const top=fashionSquareRoofHeight(...p),hit=cast(p,top+1,down,2)[0];assert(hit?.object.material===snow);near(hit.point.y,top+.015,'Snow follows the actual roof',.002);snowRays++;
}snowGroup.visible=false;
assert(!cast(site.ferrariParking.p,1.6,down,2).length,'The existing Ferrari apron owns its exact parking surface hole');
// Body and floor rays cover the Ferrari's departure branch, not just its spawn.
for(const [a,b] of [[[site.ferrariParking.apron[2]+2,site.ferrariParking.p[1]],site.ferrariParking.exitRoute[1]],[site.ferrariParking.exitRoute[1],site.ferrariParking.exitRoute[2]]]){
 const steps=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/3);
 for(let i=0;i<=steps;i++){
  const p=a.map((v,j)=>v+(b[j]-v)*i/steps),floor=cast(p,1.6,down,1.8)[0];assert(floor&&floor.point.y>=0&&floor.point.y<.06,'Ferrari exit has real pavement');
  for(const dir of [new T.Vector3(1,0,0),new T.Vector3(-1,0,0),new T.Vector3(0,0,1),new T.Vector3(0,0,-1)])assert(!cast(p,.7,dir,.95).length,'Ferrari body clearance matches the actual mesh');geometryRays+=5;
 }
}
const storageRearWall=mcgeesStorage.point(-8,29.9),openMallPavement=A([1830,460]);
assert(mcgeesGroundBlocked(...storageRearWall));
assert(!fashionSquareContains(...storageRearWall),'The retained storage rear corner is outside mall ownership');
assert.equal(fashionSquareHeight(...storageRearWall,0),undefined,'Mall ground cannot override the retained wall');
for(const snowy of [false,true]){
 snowGroup.visible=snowy;
 assert(!cast(storageRearWall,1.64,down,2).length,'No mall grass or Snow triangles fill the storage notch');geometryRays++;
 const hit=cast(openMallPavement,1.64,down,2)[0];assert(hit&&hit.point.y>=0&&hit.point.y<.06,'Adjacent mall parking remains paved');geometryRays++;
}
snowGroup.visible=false;
const storageGroup=new T.Group();scene.add(storageGroup);
variant(storageGroup,()=>buildMcgeesStorage({material,box,panel,beam,cylinder,shape,add,at,canvasMap:(w,h)=>new T.CanvasTexture({width:w,height:h})}));
scene.updateMatrixWorld(true);
const storageRoofHit=cast(storageRearWall,mcgeesStorage.roof+1,down,2)[0];
assert(storageRoofHit&&storageRoofHit.object.parent===storageGroup,'The retained storage shell owns its rear corner mesh');
near(storageRoofHit.point.y,mcgeesStorage.roof,'The original storage roof remains at its real height',.05);geometryRays++;
scene.remove(storageGroup);
let triangles=0;const materials=new Set();scene.traverse(o=>{assert(!o.isLight);if(o.isMesh){triangles+=(o.geometry.index?.count??o.geometry.attributes.position.count)/3;materials.add(o.material)}});
assert(triangles<40000,'Mall static geometry exceeds its budget: '+triangles);assert.equal(maps.length,1);

const coupe=fleetHomes[0],baseTruck=fleetHomes.find(h=>h.id==='optimus-prime');
const truck={...baseTruck,id:'fashion-square-truck-probe',profile:'fashion-square-truck-probe',power:null};
function follow(home,route,era){
 const modern=era==='modern',p=route[0],n=route[1],car=createDriveState({...home,p,y:heightAt(...p,0,0,era==='brick',modern),yaw:Math.atan2(n[0]-p[0],p[1]-n[1])});
 let target=1,stalled=0;
 for(let frame=0;frame<12000&&target<route.length;frame++){
  const p=route[target],distance=Math.hypot(p[0]-car.x,p[1]-car.z)*SCALE;
  if(distance<(target===route.length-1?1.9:2.5)){target++;continue}
  const wanted=Math.atan2(p[0]-car.x,car.z-p[1]),error=Math.atan2(Math.sin(wanted-car.yaw),Math.cos(wanted-car.yaw)),turn=Math.max(-1,Math.min(1,error*4)),speed=Math.abs(error)>.35?3:7;
  advanceCar(car,{forward:car.speed<speed-.07,brake:car.speed>speed+.15,left:Math.max(0,-turn),right:Math.max(0,turn)},1/30,era==='brick',clear,false,modern);
  assert([car.x,car.z,car.y,car.yaw,car.speed].every(Number.isFinite));assert(!car.airborne&&Math.abs(car.y)<.2);
  stalled=car.speed<.02?stalled+1:0;assert(stalled<90,`${era} ${home.name} stalled at ${car.x},${car.z}, heading ${car.yaw}, target ${p}`);
 }
 assert.equal(target,route.length,'Continuous full mall route completes');drives++;
}
for(const era of ['brick','photo','modern']){
 const modern=era==='modern';worldDamage.setEra(era);worldDamage.restoreCurrentEra();
 for(const route of site.walkRoutes)for(const direction of [route,[...route].reverse()]){
  let previous=0;
  for(let s=1;s<direction.length;s++){
   const a=direction[s-1],b=direction[s],count=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/2);
   for(let i=0;i<=count;i++){
    const p=a.map((v,j)=>v+(b[j]-v)*i/count),h=heightAt(...p,previous,0,era==='brick',modern);near(h,0,era+' actual mall walk at '+p);previous=h;walkingSamples++;
    if(era==='brick'&&i%5===0){const floor=cast(p,1.65,down,1.8)[0];assert(floor&&floor.point.y>=0&&floor.point.y<.06,'Walk route has real floor or paving');geometryRays++}
   }
  }
 }
 for(const stop of fashionSquareStops)near(heightAt(...stop.p,0,0,era==='brick',modern),0,'Bookmark is on real open support');
 // Walk up one escalator bank and down the other, through both lanes
 // each way. Assert the height throughout so a flat floor cannot pass.
 select(era);
 const route=(path,start=0)=>{
  let y=start;
  for(let i=1;i<path.length;i++){
   const [x,z,h]=path[i-1],[a,b,t]=path[i];
   const n=Math.ceil(Math.hypot(a-x,b-z)/.158);
   for(let j=0;j<=n;j++){
    const f=j/n,p=pt(x+(a-x)*f,z+(b-z)*f),next=heightAt(...p,y,0,era==='brick',modern);
    near(next,h+(t-h)*f,'Height along '+era+' walk '+p,.02);walkingSamples++;y=next;
    if(!(j%36)){
     const hit=cast(p,y+1.64,down,1.85)[0];
     assert(hit,'Walkable surface renders on '+era+' route at '+p);
     near(hit.point.y,y,'Landings and treads track support',.164);geometryRays++;
    }
   }
  }
 };
 if(era==='brick'){
  route([[-26.5,-26,0],[-26.5,30,0]]);
  assert.equal(heightAt(...pt(0,7),site.upper,0,true,false),null,'No 1980s upstairs');
 }else{
  const h=site.upper;
  assert.equal(heightAt(...pt(-26.5,16),0,0,false,modern),null,'The second lane becomes shops');
  for(const z of [-1,1]){
   const way=[[-34,z,0],[-36,z,0],[-47,z,h],[-48.6,z,h],[-48.6,-7,h],[-20,-7,h],[-20,7,h],[0,7,h],
    [0,30,h],[-8.5,30,h],[-8.5,48,h],[-8.5,30,h],[0,30,h],[0,7,h],[36.6,7,h],[36.6,z,h],[35,z,h],[24,z,0],[23,z,0]];
   route(way);route([...way].reverse());
  }
  for(const [x,z] of [[-29,4.9],[-23,0],[0,-4.9],[13,0],[28,4.9],[8,1.3],[-41,0],[28,2]])
   assert.equal(heightAt(...pt(x,z),h,0,false,modern),null,'No crossing a gallery railing '+[x,z]);
  for(const b of site.voids)assert.equal(heightAt(...center(b),h,0,false,modern),null,'No floor over an opening');
 }
 for(const p of [mcgeesStorage.point(0,15),center(valleyLandmarks.find(o=>o.id==='la-frite').bounds)])
  assert.equal(heightAt(...p,0,0,era==='brick',modern),null,'The real Ventura storefronts have solid walls');
 for(const p of [[1035,365.5],[875,385],[1140,450]])near(heightAt(...p,0,0,era==='brick',modern),0,'Vacated mall grass and frontage gaps remain open');
 assert(fashionSquareInside(...site.courtStop.p));assert(!fashionSquareInside(...site.visitorStop.p));
 assert.equal(heightAt(...pt(-67,-1),0,0,era==='brick',modern),null,'West anchor remains closed');
 assert.equal(heightAt(...pt(72,0),0,0,era==='brick',modern),null,'East anchor remains closed');
 assert.equal(heightAt(...site.fountain.p,0,0,era==='brick',modern),null,'The fountain blocks walking through its basin');
 assert.equal(heightAt(...storageRearWall,0,0,era==='brick',modern),null,'Production walking respects the retained rear wall');
 near(heightAt(...openMallPavement,0,0,era==='brick',modern),0,'The nearby mall parking remains open');
 const start=mcgeesStorage.point(-5,36),target=mcgeesStorage.point(-5,29),yaw=Math.atan2(target[0]-start[0],start[1]-target[1]);
 const storageCar=createDriveState({...coupe,p:start,y:0,yaw});let stationary=0;
 for(let i=0;i<720&&stationary<45;i++){advanceCar(storageCar,{forward:true},1/60,era==='brick',clear,false,modern);stationary=i>45&&storageCar.speed===0?stationary+1:0}
 assert.equal(storageCar.speed,0,'The actual controller stops at the retained rear wall');
 const front=carBody(storageCar).halfLength+.4;
 assert(mcgeesGroundBlocked(storageCar.x+Math.sin(storageCar.yaw)*front/SCALE,storageCar.z-Math.cos(storageCar.yaw)*front/SCALE,0),'The car stops close to the actual storage wall');retainedStorageStops++;
 if(sceneWalkOnly)continue;
 for(const route of site.driveRoutes)for(const direction of [route,[...route].reverse()])for(const home of [coupe,truck])follow(home,direction,era);
 // Vehicle scenery is permeable. The bollards still prevent walking
 // through their footprints and the actual car can cross the row.
 for(const {p} of site.bollards){
  assert.equal(heightAt(...p,0,0,era==='brick',modern),null,'Walking respects entrance posts');
  near(fashionSquareHeight(...p,0,{vehicle:true}),0,'Vehicles ignore non-structural posts');
  bollardsChecked++;
 }
 const approach=createDriveState({...coupe,p:pt(0,47),y:0,yaw:0});
 for(let i=0;i<300&&approach.z>pt(0,32.2)[1];i++)advanceCar(approach,{forward:true},1/60,era==='brick',clear,false,modern);
 assert(approach.z<=pt(0,32.2)[1]&&approach.speed>0,'The row allows a moving vehicle to pass');
 for(const [home,p,edge,kind] of [[coupe,pt(71,43),21,'wall'],[truck,pt(71,43),24.8,'canopy']]){
  const car=createDriveState({...home,p,y:0,yaw:0});let stationary=0;
  for(let i=0;i<720&&stationary<45;i++){advanceCar(car,{forward:true},1/60,era==='brick',clear,false,modern);stationary=i>45&&car.speed===0?stationary+1:0}
  assert.equal(car.speed,0,'Real '+kind+' stops the vehicle');const nose=car.z-carBody(car).halfLength/SCALE;
  assert(nose>pt(0,edge)[1]-1&&nose<pt(0,edge)[1]+2.2,'The car stops at the visible '+kind+': '+nose);
  if(kind==='wall')closedStops++;else canopyStops++;
 }
 for(const [p,h] of [[pt(-67,-1),15.2],[pt(66,4),18.45]])for(const home of fleetHomes.filter(h=>h.canFly||h.profile==='DeLorean')){
  const car=createDriveState({...home,p,y:h+6,yaw:0});Object.assign(car,{flightMode:'hover',flightBlend:1,hoverTarget:car.y});
  const requested=toggleVehicleFlight(car,clear,modern);assert(requested.ok&&requested.mode==='landing');
  for(let i=0;i<900&&car.flightMode!=='drive';i++)advanceCar(car,{},1/60,era==='brick',clear,false,modern);
  assert.equal(car.flightMode,'drive');near(car.y,h,'Aircraft land on the real anchor roof');assert(carExitPoint(car,era==='brick',clear,false,modern));landings++;
 }
}
for(const p of [[1350,-60],[1720,0],[2085,-60]].map(A))near(flightSolidHeight(...p,false,true),0,'Wilderness has no mall collision');
worldDamage.restoreCurrentEra();
console.log(JSON.stringify({ok:true,coverage:sceneWalkOnly?'scene-and-walking':'full',...stats,walkingSamples,drives,closedStops,canopyStops,bollardsChecked,landings,retainedStorageStops,geometryRays,snowRays,triangles,materials:materials.size,textures:maps.length}));
