// Test the authored corners against the game grid, rendered signs and actual
// vehicle controller. Landmark coordinates refer to sites, not camera stops.
import assert from 'node:assert/strict';
import * as T from '../dist/vendor/three.module.min.js';
import {heightAt,world} from '../dist/plan.mjs';
import {valleyLandmarks,valleyLots,valleyPoint,valleyHeight,valleyRoof} from '../dist/valley-places-plan.mjs';
import {getValleyDirectory,valleyLocation} from '../dist/valley-directory.mjs';
import {stationPlan,dinerPost} from '../dist/corner-fixtures-plan.mjs';
import {groceryFootprints} from '../dist/gelsons-groceries.mjs';
import {vanNuysMarket,insideVanNuysMarket,vanNuysGroceryPoint} from '../dist/van-nuys-market-plan.mjs';
import {cornerSites} from '../dist/valley-corners-plan.mjs';
import {balboaX,vanNuysX,victoryZ,shermanZ,burbankZ,airportHayvenhurstX,hayvenhurstTurn,valleyBounds} from '../dist/valley-grid.mjs';
import {regionalAccessRoads} from '../dist/regional-access-plan.mjs';
import {westShift,freewayDeck} from '../dist/freeway-plan.mjs';
import {gardenSign} from '../dist/valley-recreation-plan.mjs';
import {valleyJunctions} from '../dist/valley-junctions.mjs';
import {venturaCenterZ} from '../dist/road-grid.mjs';
import {hayvenhurstCorners} from '../dist/hayvenhurst-corners-plan.mjs';
import {encinoOakReservedAt} from '../dist/encino-oak-plan.mjs';
import {twentyVideo} from '../dist/twenty-video-plan.mjs';
import {heritageDisplays} from '../dist/tribute-valley-heritage.mjs';
import {buildValley} from '../dist/valley-streetscape.mjs';
import {worldDamage} from '../dist/world-damage.mjs';
import {advanceCar,createDriveState,vehicleGroundHeight} from '../dist/driving.mjs';

const lot=id=>valleyLandmarks.find(o=>o.id===id),corners=valleyLots.filter(o=>o.corner);
assert.equal(corners.length,53);assert.equal(cornerSites.length,corners.length);
const bounds=id=>id==='twenty-video'?twentyVideo.lot:lot(id).lot;
const count={corners:0,stations:0,drives:0,frames:0,walks:0,rays:0,aisleRays:0,dmvLane:0,signClearance:0};
const northeast=[1,-1],southeast=[1,1],southwest=[-1,1],northwest=[-1,-1];
function junction(x,z,...ids){
 for(const [i,id] of ids.entries()){
  if(!id)continue;
  const [a,b]=[northwest,northeast,southeast,southwest][i];
  const [l,n,r,s]=bounds(id),dx=a>0?l-x:x-r,dz=b>0?n-z:z-s;
  assert(dx>0&&dx<95&&dz>0&&dz<95,id+' wrong corner or too far from intersection '+[x,z]);
  count.corners++;
 }
}
junction(balboaX,venturaCenterZ(balboaX),'johnny-rockets','balboa-bank','first-financial','encino-76');
junction(balboaX,valleyJunctions.find(j=>j.x===balboaX&&j.east==='Burbank Bl').z,'balboa-tennis','sepulveda-recreation','mobil-burbank');
junction(balboaX,victoryZ,'birmingham-high','juanitos');
junction(501,burbankZ,'continental-coin',null,'mobil-sepulveda','dennys-burbank');
junction(501,shermanZ,null,null,'cvs-sepulveda','mcdonalds-sepulveda');
junction(501,victoryZ,'subway-victory','twenty-video',null,'jack-in-the-box');
junction(balboaX,shermanZ,'mobil-balboa','in-n-out-balboa','balboa-cvs','mcdonalds-sherman');
junction(airportHayvenhurstX,victoryZ,'mobil-victory','victory-76');
junction(airportHayvenhurstX,shermanZ,null,'dennys','balboa-donuts','food-4-less');
junction(vanNuysX,victoryZ,null,null,null,'99-cents');
junction(vanNuysX,burbankZ,null,null,'mobil-van-nuys','kfc');
const farm=lot('tapia-bros');
assert(farm.lot[2]<hayvenhurstTurn.x&&farm.lot[1]>hayvenhurstTurn.z);
const gate=valleyPoint(farm,-82,92);
assert(gate[0]<hayvenhurstTurn.x-22&&gate[1]>hayvenhurstTurn.z+22&&gate[1]-hayvenhurstTurn.z<75);
const savings=lot('home-savings');
assert(savings.lot[2]<lot('encino-76').lot[0]&&savings.lot[1]>lot('jerrys-deli').lot[3]);
for(const o of [savings,lot('first-financial')]){
 const [a,b,c,d]=o.lot;
 for(const {id,bounds:[w,n,e,s]} of hayvenhurstCorners.buildings){
  assert(c<w||a>e||b>s||d<n,o.id+' overlaps '+id);
 }
}
for(let x=savings.lot[0];x<=savings.lot[2];x++)
 assert(!encinoOakReservedAt(x,savings.lot[1]),'Keep the oak and its roots clear of the bank');
assert(lot('springbok').lot[2]<freewayDeck.west+westShift(lot('springbok').z));
assert(lot('springbok').lot[0]>hayvenhurstTurn.x);
assert(lot('springbok').lot[1]>burbankZ&&lot('springbok').face==='N');
assert.equal(lot('balboa-golf').kind,'range');
junction(vanNuysX,shermanZ,null,null,'boston-market');
function south(...ids){
 for(let i=1;i<ids.length;i++)assert(bounds(ids[i-1])[3]<bounds(ids[i])[1],ids[i]+' should follow '+ids[i-1]+' southbound');
}
south('family-fun-arcade','mobil-balboa','mcdonalds-sherman','del-taco','birmingham-high');
south('in-n-out-balboa','balboa-cvs','comic-kid','juanitos');
south('boston-market','wagon','firestone','pacific-telephone');
south('99-cents','country-general-store','law-dogs');
south('mobil-van-nuys','keyes-european','iceland');
south('sherman-oaks-hospital','burger-king','lamplighter');
south('gelsons-van-nuys','best-buy','in-n-out');
for(const [north,below] of [['gelsons-van-nuys','best-buy'],['best-buy','in-n-out']])
 assert(bounds(below)[1]-bounds(north)[3]>35,'Leave a landscaped gap between '+north+' and '+below);
south('mcdonalds-sepulveda','thrifty','pho-999','subway-victory','jack-in-the-box');
assert.equal(lot('juanitos').face,'W');
assert.equal(lot('del-taco').face,'E');
assert.deepEqual(corners.filter(o=>o.kind==='arches').map(o=>o.id),['mcdonalds-sherman','mcdonalds-sepulveda']);
assert(lot('del-taco').x<balboaX);
assert.equal(lot('food-4-less').face,'E');assert.equal(lot('balboa-donuts').face,'W');
assert.equal(lot('jack-in-the-box').face,'E');
south('twenty-video','jack-in-the-box','la-fitness','continental-coin');
assert(lot('country-general-store').x<vanNuysX&&lot('keyes-european').x>vanNuysX);
assert(lot('corbin-bowl').lot[0]-valleyBounds[0]<9);
const [dojo,printer]=['david-park','printing-house'].map(lot);
assert.equal(dojo.lot[2],printer.lot[0]);assert.equal(dojo.z,printer.z);
const deli=lot('jerrys-deli'),mex=lot('chevys');
assert(dojo.lot[0]>bounds('corbin-bowl')[2]&&dojo.lot[0]>valleyBounds[0]);
assert(printer.lot[2]<deli.lot[0]&&deli.lot[2]<lot('encino-76').lot[0]);
for(const o of [dojo,printer,deli,lot('encino-76')])assert(o.face==='N'&&o.lot[1]>venturaCenterZ(o.x));
for(let x=deli.lot[0];x<=deli.lot[2];x++)for(let z=deli.lot[1];z<=deli.lot[3];z++)
 assert(!encinoOakReservedAt(x,z),'Keep the Encino Oak and its approach open');
assert(mex.face==='S'&&mex.lot[3]<venturaCenterZ(mex.x));
assert(mex.lot[2]<lot('johnny-rockets').lot[0]&&mex.lot[0]>lot('encino-tudor').lot[2]);
// The new branch uses the same building and pole, facing the other way.
const dinerShape=({kind,w,d,h,apron})=>[kind,w,d,h,apron];
assert.deepEqual(dinerShape(lot('dennys-burbank')),dinerShape(lot('dennys')));
assert.deepEqual(dinerPost(lot('dennys-burbank')),dinerPost(lot('dennys')));
const office=lot('van-nuys-dmv');
assert(Math.abs(office.w-office.d)<4);
for(const o of [lot('dennys-burbank'),lot('mobil-sepulveda')])
 assert(o.face==='N'&&o.lot[1]>burbankZ);
assert(office.face==='N'&&office.lot[1]>victoryZ&&office.lot[1]<victoryZ+60);
assert(office.lot[0]>freewayDeck.east+westShift(office.z)&&office.lot[2]<lot('jack-in-the-box').lot[0]);
const booth=lot('fotomat'),drug=lot('thrifty'),records=lot('wherehouse'),auto=lot('pep-boys');
for(const o of [booth,records,lot('mcdonalds-sepulveda')])assert(o.face==='N'&&o.lot[1]>shermanZ);
assert(drug.face==='E'&&drug.lot[2]<501);
assert(booth.x<records.lot[0]&&records.lot[2]<lot('mcdonalds-sepulveda').lot[0]);
assert(auto.face==='E'&&auto.lot[2]<vanNuysX&&auto.lot[3]<shermanZ);
const block=['mobil-flyaway','seven-sherman','toys-r-us'].map(lot);
assert(block.every(o=>o.face==='N'&&o.lot[1]>shermanZ));
const flyaway=regionalAccessRoads.find(o=>o.id==='flyaway-entry').controlPoints[0][0];
assert(block[0].x<flyaway&&flyaway<block[1].x);
assert(lot('beeps').lot[3]<shermanZ&&Math.abs(block[1].x-lot('beeps').x)<24);
assert(block[0].lot[2]<block[1].lot[0]&&block[1].lot[2]<block[2].lot[0]);
assert(block[2].w>block[1].w&&block[2].h>block[1].h);
const woods=lot('kimberly-woods');
assert(woods.lot[0]>balboaX&&woods.lot[2]<vanNuysX&&woods.lot[3]<shermanZ);
assert(woods.lot[0]>lot('sherman-muffler').lot[2]&&woods.lot[2]<lot('fickett-towers').lot[0]);
const tennis=lot('balboa-tennis');
assert.equal(tennis.face,'E');
const cafe=lot('la-frite'),music=lot('baxter-northup'),tower=lot('chamberlain');
assert(cafe.w*.31<19&&cafe.w<cafe.d*1.35,'Cafe frontage should fit a small restaurant');
assert(music.face==='N'&&music.z>venturaCenterZ(music.x)&&music.x>cafe.x);
assert(tower.face==='S'&&tower.z<venturaCenterZ(tower.x)&&tower.x<cafe.x);
assert.equal(lot('great-wall').face,'W');
const clapper=heritageDisplays.find(o=>o.id==='pta-valley-films');
assert(clapper.p[0]<twentyVideo.building[0]&&clapper.p[0]>twentyVideo.lot[0]);
assert(clapper.p[1]>twentyVideo.building[1]&&clapper.p[1]<twentyVideo.building[3]);
assert.match(clapper.clue,/northeast corner of Sepulveda and Victory/);
const scene=new T.Group(),noop=()=>{},gradient={addColorStop:noop};
const context=new Proxy({measureText:s=>({width:s.length*17}),createLinearGradient:()=>gradient,createRadialGradient:()=>gradient},{get:(o,k)=>o[k]??noop});
globalThis.document={createElement:()=>({getContext:()=>context})};
const model=buildValley(scene,world);delete globalThis.document;
const vector=(p,h)=>{const [x,z]=world(p);return new T.Vector3(x,h,z)};
const ray=new T.Raycaster(),misses=[];
const stations=corners.filter(o=>o.kind==='mobil'||o.kind==='union');
assert.equal(stations.filter(o=>o.kind==='mobil').length,6);
assert.equal(stations.length,8);
const appointments=new Map();
for(const era of ['brick','photo','modern']){
 const modern=era==='modern',brick=era==='brick',directory=getValleyDirectory(era);
 const stop=id=>directory.find(o=>o.key===id);
 worldDamage.setEra(era);model.setEra(era);model.update(null,true);scene.updateMatrixWorld(true);
 const meshes=[];scene.traverseVisible(m=>{if(m.isMesh&&!m.material.transparent)meshes.push(m)});
 for(const o of corners){
  const entry=stop(o.id),p=entry.source.p;
  assert.deepEqual(entry.point,[o.x,o.z]);
  assert.equal(entry.name,modern&&o===dojo?'Tony Yoo Tae Kwon Do':
   modern&&o.id==='toys-r-us'?'Vallarta Supermarkets':o.name);
  assert.equal(valleyLocation(...p,0,era,o.id),entry.name);
  assert.deepEqual(p,appointments.get(o.id)??p,'Era moved a street stop');
  appointments.set(o.id,p);
 }
 function walk(id,u,a,b){
  for(let v=a;v<=b;v+=.5){
   const p=valleyPoint(lot(id),u,v),floor=heightAt(...p,0,0,brick,modern);
   assert(Number.isFinite(floor)&&Math.abs(floor)<.15,era+' obstruction at '+id+' '+p);
   count.walks++;
  }
 }
 for(const side of [-1,1]){
  // Enter along both sidelines from Burbank. Nothing solid hides behind the paint.
  for(let u=-44;u<22;u++){
   const courtPoint=valleyPoint(tennis,u,side*11);
   const y=heightAt(...courtPoint,0,0,brick,modern);
   assert(Number.isFinite(y)&&Math.abs(y)<.2,era+' tennis path '+courtPoint);
   count.walks++;
  }
  for(const end of [-38,38])assert.equal(valleyHeight(...valleyPoint(tennis,0,end),0,modern)??0,0);
 }
 assert.equal(valleyHeight(...valleyPoint(tennis,0,0),0,modern),null,'Tennis net');
 walk('kimberly-woods',0,33,73);walk('juanitos',0,25,47);
 walk('sepulveda-recreation',6,-6,11);walk('sepulveda-recreation',-5,1,11);
 walk('keyes-european',0,37,58);walk('toys-r-us',0,41,61);
 walk('best-buy',0,58,74);
 const store=lot(vanNuysMarket.id);
 // Check the physical and visual route separately. A garden wall or tree
 // left inside a building would not necessarily stop the walking controller.
 for(const u of [-3,0,3]){
  walk(store.id,u,-49,78);
  for(const height of [.67,1.11,1.53,1.91]){
   const a=vector(valleyPoint(store,u,78),height),b=vector(valleyPoint(store,u,-49),height);
   const line=new T.Raycaster(a,b.clone().sub(a).normalize(),0,a.distanceTo(b));
   assert.equal(line.intersectObjects(meshes,false).length,0,'Obstructed grocery aisle or door');count.aisleRays++;
  }
 }
 const aisle=vanNuysGroceryPoint(21,17.65);
 assert(insideVanNuysMarket(...aisle,0));assert(!insideVanNuysMarket(...aisle,store.h));
 assert.equal(valleyRoof(...aisle,modern),store.h);
 assert.equal(vehicleGroundHeight(...aisle,0,{modern}),null);
 for(const {u,v} of groceryFootprints)assert.equal(heightAt(...vanNuysGroceryPoint(u,v),0,0,brick,modern),null);
 for(const [u,v] of [[14.6,15.42],[16,10.67],[23,19],[19,22.3],[26,23.7],[34,13.2]]){
  const y=heightAt(...vanNuysGroceryPoint(u,v),0,0,brick,modern);
  assert(Number.isFinite(y)&&Math.abs(y)<.15,'Shelf blocks a pedestrian aisle');
 }
 const monument=lot('sepulveda-recreation');
 const s=monument.boardScale;
 assert.equal(s,1.3);
 for(const u of [-11.18,.58])assert.equal(valleyHeight(...valleyPoint(monument,u*s,6*s),0,modern),null);
 assert.equal(valleyHeight(...valleyPoint(monument,5*s,7.13*s),0,modern,true,2.2*s),null);
 assert.equal(valleyHeight(...valleyPoint(monument,5*s,3*s),0,modern,true,2.2*s),undefined);
 // Walk through the covered drop-off at the DMV and along both aisles
 // at the kiosk. Check the roof and the clearance under the projections.
 walk(office.id,5,office.d/2+1,office.d/2+40);
 // Follow the one-way arrows from Victory, around the parking rows
 // and back to Victory. Sample both wheel tracks as well as the centre.
 const circuit=[[53,145],[60,75],[60,-48],[52,-58],[-50,-58],[-59,-49],[-59,75],[-53,145]];
 for(let i=1;i<circuit.length;i++){
  const [u,v]=circuit[i-1],dx=circuit[i][0]-u,dz=circuit[i][1]-v,len=Math.hypot(dx,dz);
  for(let j=0;j<=Math.ceil(len);j++)for(const offset of [-3,0,3]){
   const t=j/Math.ceil(len),p=valleyPoint(office,u+t*dx-dz*offset/len,v+t*dz+dx*offset/len);
   const level=vehicleGroundHeight(...p,0,{modern});
   assert(Number.isFinite(level)&&Math.abs(level)<.15,era+' blocked DMV drive at '+p);
   count.dmvLane++;
  }
 }
 walk(deli.id,-30,deli.d/2+1,deli.d/2+16);
 walk(mex.id,0,mex.d/2+1,mex.d/2+16);
 const portico=valleyPoint(office,5,office.d/2+15);
 assert.equal(valleyRoof(...portico,modern),office.h);
 assert.equal(vehicleGroundHeight(...portico,0,{modern}),0);
 assert.equal(valleyHeight(...portico,0,modern,true,3.6),null);
 assert.equal(valleyRoof(booth.x,booth.z,modern),booth.h);
 for(const side of [-1,1]){
  const v=12.9*side;
  const p=valleyPoint(booth,-34*side,v),end=valleyPoint(booth,34*side,v);
  for(let u=-34;u<=34;u++)walk(booth.id,u,v,v);
  const car=createDriveState({p,y:0,yaw:-Math.PI/2*side,profile:'coupe'});
  for(let frame=0;frame<300&&Math.abs(car.x-end[0])>1.2;frame++){
   advanceCar(car,{forward:true},1/60,brick,()=>false,false,modern);
   count.frames++;
  }
  assert(Math.hypot(car.x-end[0],car.z-end[1])<=1.2,era+' cannot pass the booth on side '+side);
  count.drives++;
 }
 // Probe the roofs and the actual lane between the two fuel islands.
 for(const o of stations){
  const {pumps,roof:[,v],shop}=stationPlan(o),at=(u,v)=>valleyPoint(o,u,v);
  const center=at(0,v);
  assert.equal(valleyRoof(...center,modern),5.35);
  assert.equal(valleyHeight(...center,0,modern,true,4.1),undefined);
  assert.equal(valleyHeight(...center,0,modern,true,4.47),null);
  assert.equal(vehicleGroundHeight(...center,0,{modern}),0);
  for(const p of [...pumps,shop])assert.equal(valleyHeight(...at(...p),0,modern,true,1.5),null);
  walk(o.id,0,v-5,o.d/2);count.stations++;
  for(const forward of [true,false]){
   const end=at(0,o.d/2+6),yaw=Math.atan2(end[0]-center[0],center[1]-end[1]);
   const car=createDriveState({p:center,y:0,yaw:yaw+(forward?0:Math.PI),profile:'coupe'});
   let distance=Infinity;
   for(let f=0;f<300&&distance>1.2;f++){
    advanceCar(car,forward?{forward:true}:{reverse:true},1/60,brick,()=>false,false,modern);
    distance=Math.hypot(car.x-end[0],car.z-end[1]);count.frames++;
   }
   assert(distance<=1.2,era+' cannot drive out of '+o.id);
   count.drives++;
  }
 }
 // A ray must hit the front of the actual illuminated artwork and stay
 // within 15 mm of the sampled letter panel. Other signs do not count.
 function visible(id,u,v,y,from=stop(id).source.p){
  const start=vector(from,1.6),end=vector(valleyPoint(lot(id),u,v),y);
  const delta=end.clone().sub(start),length=delta.length();
  ray.set(start,delta.normalize());ray.near=.01;ray.far=length+.02;
  const hit=ray.intersectObjects(meshes,false)[0];count.rays++;
  if(hit?.object.material.name!=='Valley lightboxes'||Math.abs(hit.distance-length)>.015)
   misses.push([era,id,[u,v,y],hit?.object.name,hit&&+(length-hit.distance).toFixed(3)]);
  return hit;
 }
 // Firestone has one double-sided blade. Test both faces along Van Nuys
 // and pass two short rays through the former crossbar, clear of its pole.
 const tires=lot('firestone'),pole=-tires.w*.32,reach=tires.d/2+tires.apron-4;
 for(const side of [-1,1]){
  visible(tires.id,pole+side*.85,reach,8.11,[vanNuysX,tires.z+pole+side*120]);
  const a=vector(valleyPoint(tires,pole+side*15,reach+7),8.11);
  const b=vector(valleyPoint(tires,pole+side*15,reach-7),8.11);
  ray.set(a,b.clone().sub(a).normalize());ray.near=.01;ray.far=a.distanceTo(b);
  assert(!ray.intersectObjects(meshes,false).length,'Firestone crossbar blocks the blade');
  count.signClearance++;
 }
 // El Torito's only logo faces the pond. Check the rear wall at the old
 // lettering height and make sure the roof hides the front from the avenue.
 const patio=lot('el-torito');
 for(const z of [205,patio.z,315])for(const u of [-9,0,9]){
  const eye=vector([hayvenhurstTurn.x,z],1.6);
  for(const [v,y] of [[-patio.d/2,2.54],[18.12,4.45]]){
   const goal=vector(valleyPoint(patio,u,v),y);
   ray.set(eye,goal.clone().sub(eye).normalize());ray.near=.01;ray.far=eye.distanceTo(goal)+.1;
   const hit=ray.intersectObjects(meshes,false)[0];
   assert(hit&&hit.object.material.name!=='Valley lightboxes','El Torito logo visible from Hayvenhurst');
   count.signClearance++;
  }
 }
 for(const u of [-10,0,10]){
  const letters=visible('david-park',u,25.76,4.55);
  assert(letters?.object.name.endsWith(modern?'modern':'early'),era+' wrong studio lettering');
  visible('printing-house',u,25.95,4.07);
  visible('johnny-rockets',1.13+u*.54,17.49,13.12);
  visible('continental-coin',u,33.56,7.74);
  const front=visible('toys-r-us',u*(modern?1.59:2.7),modern?44.67:44.88,6.18);
  assert(front?.object.name.endsWith(modern?'modern':'early'),era+' wrong Sherman Way tenant');
  visible('home-savings',-32+u*1.67,53.17,5.18);
  visible('country-general-store',u*2.16,35.63,3.86);
  visible('juanitos',u*.5,33.34,5.1);
  visible('best-buy',u,57.02,6.55);
  visible('gelsons-van-nuys',-39.26+u,52.89,4.88);
 }
 // The upper lettering is mapped across a curved beam. Check both
 // extreme letters and the middle from the street and the shop pin.
 for(const i of [-1,0,1]){
  const t=i*11/12;
  const arc=41.85+3.5*(1-t*t)-Math.abs(i)*3.5/144;
  for(const from of [stop('encino-place').source.p,stop('cpk').source.p])
   visible('encino-place',-43+t*12,arc,6.53,from);
  for(const from of [stop('encino-place').source.p,stop('chin-chin').source.p])
   visible('encino-place',43+i*6.8,46.06,2.52,from);
  visible('tapia-bros',-14+i*23,19.44,4.65);
  visible('boston-market',i*4,23.46,5.12);
  visible('boston-market',40.67,i*4,4.78,[1057,-2647]);
  visible('el-torito',i*9,18.12,4.45);
  visible('lana-thai',i*10,19.11,4.21);
  visible('subway',i*7,16.97,4.88);
  for(const s of [-1,1])visible('pho-999',s*15+i*9,38.62,4.35);
  visible('pho-999',-31.21,-19+i*9,3.66,[372,victoryZ]);
  visible('subway-victory',i*7,16.97,4.88);
  visible('springbok',i*12,38.45,3.85);
  visible('cvs-sepulveda',i*12,16.71,5.74);
  visible('balboa-golf',i*15,59.75,3.06);
  const heads=visible('pep-boys',-58.3+i*8,48.08,5.23);
  assert(heads?.object.name.endsWith(brick?'brick':'late'),era+' wrong Pep Boys sign');
  visible('van-nuys-bank',i*19,64.78,7.43,[1080,-2478]);
  const garden=lot('japanese-garden');
  visible(garden.id,gardenSign.x+i*18-garden.x,gardenSign.z-1.03-garden.z,1.91,
   [gardenSign.x+83*i,victoryZ+7]);
 }
 for(const [u,y] of [[-8,8.53],[-7,7.42],[-5,5.83],[-5,4.13],[2,2.45],[13,2.45]])
  visible('sepulveda-recreation',u*s,(y<3?7.96:6.54)*s,y*s);
 visible('seven-sherman',-7,lot('seven-sherman').d/2+2.87,4.4);
 for(const u of [-7,1,9])visible('can-am',u,lot('can-am').d/2+1.57,5.2);
 visible('99-cents',0,29.58,4.53);
 visible('balboa-cvs',0,34.71,5.56);
 visible('food-4-less',0,37.24,5.61);
 visible('del-taco',0,23.77,3.38);
 visible('kfc',0,32.63,4.46);
 visible('jack-in-the-box',0,35.41,4.81);
 visible('la-fitness',0,61.85,7.37);
 for(const u of [-16,0,16]){
  visible(office.id,4+u*.75,68.32,4.01);
  visible(deli.id,10+u,29.09,3.88);
  visible(records.id,4+u*2,14.51,5.31);
  visible(auto.id,45+u,48.02,5.33);
 }
 visible(mex.id,-23,26.34,5.57);
 visible(mex.id,13,25.39,5.87);
 visible(booth.id,0,6.98,2.48);
 visible(drug.id,-29,24.06,4.12);
 visible(auto.id,-48,38.08,13.48);
 visible('dennys-burbank',0,37.58,4.54);
 // Each line must face both directions of Victory, even when the
 // garden-side nameplate is out of view.
 for(const p of [[-506,victoryZ+10],[-425,victoryZ],[-344,victoryZ-10]]){
  for(const [text,spacing,y] of [['DONALD C TILLMAN',4.64,7.5],['WATER RECLAMATION PLANT',4.24,5.18]])
   for(const [i,c] of [...text].entries())if(c!==' ')
    visible('tillman',-7-(i-(text.length-1)/2)*spacing,-39.79,y,p);
 }
 for(const [id,y] of [['del-taco',7.3],['jack-in-the-box',7.93],['kfc',7.28],['dennys-burbank',7.49]]){
  const o=lot(id),[u,v]=dinerPost(o),turn=Math.sign(u)*(o.face==='N'?.58:.83);
  visible(id,u+.44*Math.sin(turn),v+.44*Math.cos(turn),y);
 }
 for(const o of stations)if(o.kind==='mobil'){
  const [x,z]=stationPlan(o).sign;for(const dx of [-6,0,6])visible(o.id,x+dx,z+1.27,8.11);
 }
}
assert.equal(misses.length,0,JSON.stringify(misses.slice(0,16)));
console.log(count);
