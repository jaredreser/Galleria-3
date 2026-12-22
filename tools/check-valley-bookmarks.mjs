// Stable player state across the map change, including stops that are not
// advertised in the public guide. No connection to the predecessor required.
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFile} from 'node:fs/promises';
import {places,grid} from '../dist/plan.mjs';
import {getValleyDirectory} from '../dist/valley-directory.mjs';
import {modernPlaces} from '../dist/modern-galleria-plan.mjs';
import {explorationCatalog} from '../dist/exploration-catalog.mjs';
import {fleetHomes} from '../dist/driving.mjs';
import {vehicleUnlockSteps} from '../dist/vehicle-unlocks.mjs';
import {archiveViews} from '../dist/visits.mjs';
import {regionalAccessStops} from '../dist/regional-access-plan.mjs';
import {valleyStops} from '../dist/valley-places-plan.mjs';

// The reference is the imported game in ee7209d. Membership, ordering,
// fleet slots and unlock thresholds are independent of world coordinates.
const digest=o=>createHash('sha256').update(JSON.stringify(o)).digest('hex');
const ids=items=>items.map(o=>o.id);
const catalogs=Object.fromEntries(Object.entries(explorationCatalog).map(([k,list])=>[k,ids(list)]));
// Reconstruct the imported catalog for the frozen digest. Verify the new
// street, area and reading additions separately from that historical list.
assert.equal(catalogs.sights.length,146);assert.equal(catalogs.readings.length,66);
assert.equal(catalogs.areas.length,108);
assert(catalogs.readings.includes('read-galleria-history')&&catalogs.readings.includes('read-los-encinos'));
const currentIds=Object.values(catalogs).flat().length;
delete catalogs.sights;delete catalogs.readings;
catalogs.areas=catalogs.areas.slice(0,70);
catalogs.interactions.splice(13,0,'read-galleria-history','read-valley-story','read-los-encinos');
assert.deepEqual(vehicleUnlockSteps.map(o=>o.seconds),[90,180,270,360,480,600,720,840,960,1080,1200,1320,1440,1560,1680,1800]);
const unlocks=vehicleUnlockSteps.map(({id},i)=>({id,percent:10+i*5}));
const stable={...catalogs,order:fleetHomes.map(o=>[o.name,o.profile]),unlocks,modern:ids(modernPlaces)};
assert.equal(digest(stable),'5645a9c7c89626540bd3d18ea1707c000cbbef1ca64daf85163f1086cdcad3a9',
 'Keep prior stops, activity IDs, fleet order and modern places');
const additions=new Set(ids([...valleyStops,...regionalAccessStops.slice(3)]));
const prior=ids(places).filter(id=>!additions.has(id));
assert.equal(prior.length,157);
assert.equal(digest(prior),'06dac2bfe21b9bd25b9a76750b0c802a6fdcdaf9c53a9de4108996ba27946468',
 'Previously bookmarked locations must survive a move');
assert.equal(new Set(ids(places)).size,prior.length+additions.size);

// In addition to the imported bookmarks, preserve the first Galleria 3
// release (b871de4). Compare sorted IDs so stops may move and change names.
const expanded=new Set([
 'springbok','subway-victory','mcdonalds-sepulveda','cvs-sepulveda','first-financial',
 'tapia-bros','boston-market','lana-thai','subway','el-torito','pho-999','cpk','chin-chin',
 'dennys-burbank','mobil-sepulveda','van-nuys-dmv','chevys','jerrys-deli','thrifty','fotomat','wherehouse','pep-boys',
 'johnny-rockets','balboa-bank','encino-76','printing-house','david-park',
 'continental-coin','sepulveda-recreation','mobil-burbank','juanitos','pink-cadillac','can-am','del-taco','jack-in-the-box','la-fitness','balboa-tennis','chamberlain',
 'mobil-victory','victory-76','in-n-out-balboa','balboa-cvs','mcdonalds-sherman','mobil-balboa',
 'dennys','food-4-less','mobil-flyaway','seven-sherman','toys-r-us','kimberly-woods',
 '99-cents','country-general-store','kfc','mobil-van-nuys','keyes-european','burger-king','best-buy','gelsons-van-nuys',
 'comic-kid','family-fun-arcade',
 'ventura-van-nuys','sherman-theatre','la-frite','mels-drive-in','hamburger-hamlet','sherman-oaks-newsstand','in-n-out',
 'casa-vega','sherman-oaks-plaza','reseda-theater','pacific-telephone','irelands-32','st-mary',
 'valley-beth-shalom','sunkist','sepulveda-garden','encino-little-league','home-savings','balboa-sports',
 'hearts-coffee','aero-squadron','van-nuys-brewery','sound-city','galpin-ford','van-nuys-assembly',
 'wagon','valley-plaza','great-wall','circus-liquor','van-nuys-library','corbin-bowl','encino-place','valley-inn','baxter-northup'
]);
function checkExisting(items,size,expected,era){
 const all=ids(items),later=new Set(expanded);
 // The original #cvs link is newly listed in the public Valley guide.
 if(era)later.add('cvs');
 if(era==='modern'){
  later.delete('comic-kid');
  assert(!all.includes('comic-kid'),'Comic Kid is absent in the 2000s');
 }
 const existing=all.filter(id=>!later.has(id)).sort();
 assert.equal(existing.length,size);
 assert.equal(digest(existing),expected,'A pre-existing bookmark disappeared');
 for(const id of later)assert(all.includes(id),'Missing map stop '+id);
}
checkExisting([...places,...modernPlaces],210,'efc666dcf927342c6285cc744a3c2618cc40a20fdc552cbbf5b7ad770425a8d3');
for(const era of ['brick','photo','modern']){
 checkExisting(getValleyDirectory(era),57,era==='modern'
  ?'e7e8b6cb68b00a6dd1fb3453434264d3a6270270937a6231d30043494d9ed738'
  :'ef23fbaf0474c7e0714026a360da443bdfa3dc5c7f93609c1e579975e83a785b',era);
}

// Use the production link resolver, visit action, walking support, and
// vehicle obstacles. Include the era changes tied to historical photographs.
const flowURL=new URL('./check-time-travel-flow.mjs',import.meta.url);
const source=await readFile(flowURL,'utf8'),boundary='// Exercise the actual URL/embedded-start bootstrap';
assert.equal(source.split(boundary).length,2);
const foundation=source.slice(0,source.indexOf(boundary))
 .replace(/from\s*(['"])\.\.\/dist\//g,(_,q)=>'from '+q+new URL('../dist/',flowURL).href)
 .replaceAll('import.meta.url',JSON.stringify(flowURL.href));
const {harness}=await import('data:text/javascript;base64,'+Buffer.from(foundation+'\nexport {harness};').toString('base64'));
const arrivals={},visited=new Set();
for(const era of ['brick','photo','modern']){
 const {ctx,flow}=harness();
 ctx.timeTravel={...ctx.timeTravel,unlocked:true,unlimitedSwitches:true};
 const all=era==='modern'?[...modernPlaces,...places]:places;
 assert(flow.changeFinish(era));
 assert.equal(flow.linkedPlace('mcdonalds-victory')?.id,'mcdonalds-sherman','Retired restaurant link');
 arrivals[era]=0;
 for(const source of all){
  if(source.finish&&source.finish!==era)continue;
  assert(flow.changeFinish(era));ctx.ready=true;
  const {id}=source,label=era+' '+id,stop=flow.linkedPlace(id);
  assert.equal(stop?.id,id,label);
  if(era==='modern'&&flow.legacyPlace(stop))continue;
  assert(flow.go(stop,false),label+' must accept a visit');
  assert.equal(ctx.timeTravel.era,archiveViews[id]?.finish??era,label+' arrives in the correct era');
  const [x,z]=grid([ctx.x,ctx.z]),y=ctx.y,floor=flow.walkHeight(x,z,y);
  assert(Number.isFinite(floor)&&Math.abs(floor-y)<.35,label+' must have a supporting surface');
  assert(!flow.otherObstacle(x,z,y,.18),label+' must be clear of scenery and parked vehicles');
  arrivals[era]++;visited.add(id);
 }
}
for(const id of ids([...places,...modernPlaces]))assert(visited.has(id),'No supported visit to '+id);
console.log({arrivals,unique:visited.size,previous:prior.length,newStops:additions.size,
 discoveries:currentIds,fleet:fleetHomes.length,rewards:vehicleUnlockSteps.length});
