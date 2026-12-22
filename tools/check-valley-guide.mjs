// Exercise the actual Maps handlers, projection, map painter and travel
// controller with small DOM adapters. No browser or network is involved.
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createRequire} from 'node:module';
import {resolve} from 'node:path';
import vm from 'node:vm';
import {valleyStory} from '../dist/valley-stories.mjs';
import {valleyStillPath} from '../dist/valley-stills.mjs';
import {createValleyGuide} from '../dist/valley-guide.mjs';
import {getValleyDirectory,valleyDistricts} from '../dist/valley-directory.mjs';
import {valleyProjection,fitValleyView,paintValleyMap,valleyHit} from '../dist/valley-map.mjs';
import {grid,heightAt} from '../dist/plan.mjs';
import {valleyBounds} from '../dist/valley-grid.mjs';

import {valleyCollege} from '../dist/valley-college-plan.mjs';
import {fashionSquare} from '../dist/fashion-square-plan.mjs';

for(const site of [valleyCollege,fashionSquare]){
 for(const {color,outline} of site.mapSurfaces){
  assert.match(color,/^#[0-9a-f]{6}$/i,site.name+' uses valid map colors');
  assert(outline.length>2&&outline.every(p=>p.every(Number.isFinite)),'Invalid outline in '+site.name);
 }
}

const require=createRequire(resolve(process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES||'node_modules','guide.cjs'));
let createCanvas;
try{({createCanvas}=require('@napi-rs/canvas'))}catch{
 // The same geometry and hit tests can run on a Node-only checkout.
 createCanvas=()=>({getContext:()=>new Proxy({measureText:s=>({width:s.length*7})},{get:(o,k)=>o[k]??(()=>{})})});
}
const flowURL=new URL('./check-time-travel-flow.mjs',import.meta.url);
const flowSource=await readFile(flowURL,'utf8'),boundary='// Exercise the actual URL/embedded-start bootstrap';
assert.equal(flowSource.split(boundary).length,2);
const foundation=flowSource.slice(0,flowSource.indexOf(boundary))
 .replace(/from\s*(['"])\.\.\/dist\//g,(_,q)=>'from '+q+new URL('../dist/',import.meta.url).href)
 .replaceAll('import.meta.url',JSON.stringify(flowURL.href));
const {harness,controller,element,source}=await import('data:text/javascript;base64,'+Buffer.from(foundation+'\nexport {harness,controller,element,source};').toString('base64'));
const html=await readFile(new URL('../dist/index.html',import.meta.url),'utf8');
const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
assert.equal(new Set(ids).size,ids.length);
for(const [,id] of (await readFile(new URL('../dist/valley-guide.mjs',import.meta.url),'utf8')).matchAll(/\$\('([^']+)'\)/g))
 assert(ids.includes(id),'Missing control '+id);
assert.deepEqual([...html.matchAll(/data-floor="(-?\d+)"/g)].map(m=>Number(m[1])),[-5,0,1,2,-1,-2,-3]);

// Resolve the same named plan bindings as walk.mjs, including aliases.
// Only the selected map controllers are executed with DOM adapters.
const plans={};
for(const [,names,url] of source.matchAll(/^import \{([^}]+)\} from '(\.\/[^']+\.mjs)';/gm)){
 if(!/(?:plan|road-grid|roof-walk|north-garage-stairs)\.mjs$/.test(url))continue;
 const mod=await import(new URL(url,new URL('../dist/',import.meta.url)));
 for(const spec of names.split(',')){
  const [key,alias=key]=spec.trim().split(/\s+as\s+/);plans[alias]=mod[key];
 }
}
const frames=new Set(),noop=()=>{};
globalThis.requestAnimationFrame=fn=>frames.add(fn);
function flush(){
 const callbacks=[...frames];frames.clear();callbacks.forEach(c=>c());
}
const makeElement=()=>Object.assign(element(),{children:[],append(...nodes){this.children.push(...nodes)}});
globalThis.document={createElement:makeElement};
globalThis.window={devicePixelRatio:2,addEventListener:noop};
const counts={destinations:0,maps:0,hits:0,cards:0,searches:0,gestures:0,floors:0,labels:0,stills:0};
const [w,n,e,s]=valleyBounds;
const sizes=[[286,295],[344,390],[450,300],[575,546],[790,680],[966,1026]];
const near=(a,b)=>assert(Math.abs(a-b)<1e-6,a+' vs '+b);
for(const era of ['brick','photo','modern']){
 const entries=getValleyDirectory(era),keys=entries.map(o=>o.key);
 assert.equal(new Set(keys).size,era==='modern'?151:152);
 assert.equal(keys.includes('comic-kid'),era!=='modern');
 assert.equal(entries.find(o=>o.key==='blockbuster-video').name,era==='modern'?'Koo Koo Roo':'Blockbuster Video');
 assert.equal(entries.find(o=>o.key==='toys-r-us').name,era==='modern'?'Vallarta Supermarkets':'Toys “R” Us');
 assert.equal(entries.find(o=>o.key==='cvs').name,era==='modern'?'CVS':'Barnes & Noble');
 for(const [width,height] of sizes)for(let i=1;i<valleyDistricts.length;i++){
  const selected=entries.filter(o=>o.region===i);
  const {center,zoom}=fitValleyView(width,height,selected);
  const frame=valleyProjection(width,height,zoom,center);
  for(const {key,point} of selected){
   const [x,y]=frame.project(point);
   assert(x>=11&&x<=width-11&&y>=11&&y<=height-11,'Filtered pin clipped: '+key);
  }
 }
 for(const [width,height] of sizes){
  const canvas=createCanvas(width,height),g=canvas.getContext('2d');
  for(const zoom of [1,1.45,2.75,6]){
   const frame=paintValleyMap(g,width,height,{zoom,entries,player:[150,195],heading:.01,era});
   assert(frame.marks.length,'Empty chart');counts.maps++;
   for(const [x,z] of [[w,n],[e,s],[1660,-4150],[-1060,538]]){
    const [a,b]=frame.local(frame.project([x,z]));near(a,x);near(b,z);
   }
   for(const m of frame.marks){
    assert.equal(valleyHit(frame.marks,m.x,m.y),m.id,era+' '+width+'×'+height+' pin '+m.id);
    if(m.box)assert.equal(valleyHit(frame.marks,(m.box[0]+m.box[2])/2,(m.box[1]+m.box[3])/2),m.id);
    counts.hits++;
   }
  }
 }
 const {ctx,flow,get}=harness(),chart=get('valley-chart'),list=get('valley-places');
 const backing=createCanvas(1120,1080);
 Object.assign(chart,{clientWidth:560,clientHeight:540,getContext:()=>backing.getContext('2d'),getBoundingClientRect:()=>({left:0,top:0})});
 for(const node of [list,get('valley-area')])Object.assign(node,{children:[],append(...items){this.children.push(...items)}});
 Object.assign(ctx,plans,{createValleyGuide});
 const mall=get('map'),drawing=createCanvas(340,430);
 Object.assign(mall,{width:340,height:430,getContext:()=>drawing.getContext('2d')});
 const stops=get('places');stops.append=function(...items){this.children.push(...items)};
 ctx.document.createElement=makeElement;
 const openBinding=source.match(/^\$\('directory'\)\.onclick=[^\n]+/m)?.[0];
 assert(openBinding);
 const selectBinding=source.match(/^root\.querySelectorAll\('\[data-floor\]'\).*b\.onclick=.*$/m)?.[0];
 assert(selectBinding);
 const constants=source.match(/^const (?:boulevardParcels|streetLandmarks|localMapBounds)=.*$/gm);
 const arrivalViews=source.slice(source.indexOf('const boulevardViews='),source.indexOf('function projectView()'));
 assert(arrivalViews.startsWith('const boulevardViews='));
 const handlers=['projectView','currentMap','mapFrame','drawPropertyMap','drawLowerMap','drawModernMap','renderMap'];
 vm.runInContext(['let valleyGuide;',...constants,arrivalViews,...handlers.map(name=>controller(name)),openBinding,selectBinding].join('\n'),ctx);
 assert(flow.changeFinish(era));ctx.ready=true;
 const open=()=>{get('directory').onclick();flush();assert(ctx.panel.open);assert.equal(ctx.mapLevel,-5);assert(!get('valley-guide').hidden);assert(get('mall-map-layout').hidden)};
 open();
 assert.equal(list.children.length,entries.length);
 for(const button of ctx.floorButtons){
  const f=+button.dataset.floor;
  assert.equal(!!button.hidden,era==='modern'&&f===-3);
  if(button.hidden||f===-5)continue;
  button.onclick();flush();
  assert.equal(ctx.mapLevel,f);assert.equal(button.getAttribute('aria-pressed'),'true');
  assert(get('valley-guide').hidden&&!get('mall-map-layout').hidden);
  assert.equal(stops.children.length,ctx.getDirectoryPlaces(era).length);counts.floors++;
 }
 ctx.floorButtons.find(o=>o.dataset.floor==='-5').onclick();flush();
 assert.equal(ctx.mapLevel,-5);assert(!get('valley-guide').hidden);
 const area=get('valley-area'),search=get('valley-search');
 assert.equal(area.children.length,valleyDistricts.length+2);
 assert.deepEqual(area.children.slice(-2).map(o=>o.value),['unvisited','unread']);
 const prev=ctx.progress.snapshot();
 area.value='unread';area.onchange();flush();assert.equal(list.children.length,30);
 area.value='unvisited';area.onchange();flush();assert.equal(list.children.length,entries.length);
 assert(list.children.some(row=>row.children[1]?.textContent.includes('Walk inside the Encino market.')));
 assert.deepEqual(ctx.progress.snapshot(),prev,'Filtering the map gives no credit');
 ctx.progress.discover('sights','can-am');ctx.progress.discover('areas','castle-park-entrance');
 ctx.progress.discover('areas','freeway-interchange');ctx.progress.discover('sights','galleria');
 ctx.progress.discover('areas','twenty-video');
 ctx.panel.close();open();
 assert.equal(list.children.filter(row=>row.dataset.visited==='true').length,5);
 area.value='unvisited';area.onchange();flush();assert.equal(list.children.length,entries.length-5);
 area.value='unread';area.onchange();flush();assert.equal(list.children.length,30);
 ctx.progress.discover('readings','story-can-am');ctx.panel.close();open();
 area.value='unread';area.onchange();flush();assert.equal(list.children.length,29);
 search.value='Can-Am';search.oninput();flush();assert(!list.children[0].onclick);
 get('valley-reset').onclick();flush();ctx.progress.reset();
 for(let i=1;i<valleyDistricts.length;i++){
  area.value=String(i);area.onchange();flush();
  assert.equal(list.children.length,entries.filter(o=>o.region===i).length);
  assert(list.children.length>0);counts.searches++;
 }
 get('valley-reset').onclick();flush();
 search.value='history';search.oninput();flush();
 assert.equal(list.children.length,30,'The story route finds all 30 cards');
 counts.searches++;
 for(const term of ['victory','van nuys','sepulveda','hayvenhurst','ventura','sherman way','burbank','balboa','bills']){
  search.value=term;search.oninput();flush();
  assert(list.children[0]?.onclick,'No result for '+term);counts.searches++;
 }
 for(const [term,key] of [
  ['Springbok','springbok'],['Rugby','springbok'],['Subway Victory','subway-victory'],
  ['CVS Sepulveda','cvs-sepulveda'],['Big Mac Sepulveda','mcdonalds-sepulveda'],
  ['Pepperdine','first-financial'],['driving range','balboa-golf'],
  ['Vallarta','toys-r-us'],['Koo Koo Roo','blockbuster-video'],['Cuckoo','blockbuster-video'],
  ['Tapia Brothers','tapia-bros'],['farm produce','tapia-bros'],['Boston Market','boston-market'],
  ['Lana Thai','lana-thai'],['Lannathai','lana-thai'],['Lanna Thai','lana-thai'],
  ['Pho 999','pho-999'],['Phở 999','pho-999'],['Pho999','pho-999'],['Vietnamese food','pho-999'],
  ['CPK','cpk'],['Chinchin','chin-chin'],['Chin Chin','chin-chin'],['Subway','subway'],['El Torito','el-torito'],
  ['Foto Matt','fotomat'],['Warehouse Music','wherehouse'],['Thrifty Drugstore','thrifty'],['Pepboys','pep-boys'],
  ['Chevy’s','chevys'],['Jerry’s','jerrys-deli'],['16650 Ventura','jerrys-deli'],['15232 Sherman Way','wherehouse'],
  ['Mobile','mobil-sepulveda'],['Denny’s Burbank','dennys-burbank'],['Department of Motor Vehicles','van-nuys-dmv'],
  ['Water reclamation','tillman'],['Havenhurst Ave.','gelsons-market'],['Balboa Blvd','station-83'],['Van Nuys Boulevard','van-nuys-city-hall'],
  ['VNY','van-nuys-airport'],['LAVC','valley-college'],['I-405','interchange-overlook'],
  ['Van Nuys and Ventura','ventura-van-nuys'],['Courthouse','van-nuys-city-hall'],['Corky’s','lamplighter'],
  ['Baseball','encino-little-league'],['Tower Records','sherman-oaks-newsstand'],['Chevron','ventura-van-nuys'],
  ['LA River','los-angeles-river'],['Carousel','encino-place'],['clown','circus-liquor'],
  ['In-N-Out','in-n-out'],['In and Out Burger','in-n-out'],['4444 Van Nuys','in-n-out'],
  ['Johnnie Rockets','johnny-rockets'],['printing shop','printing-house'],['16940 Ventura','david-park'],
  ['martial arts','david-park'],[era==='modern'?'Tony Yoo':'David Park','david-park'],
  ['LA fitness','la-fitness'],['Jack in the Box','jack-in-the-box'],['14724 Ventura','chamberlain'],['tennis','balboa-tennis'],
  ['711','seven-sherman'],['Seven Eleven','seven-sherman'],['Death Row','can-am'],['Fleetwood Square','pink-cadillac'],['2020 Video','twenty-video'],
  ['Mobil Hayvenhurst','mobil-victory'],['Balboa CVS','balboa-cvs'],['Juanitos','juanitos'],
  ['Sepulveda Dam Recreation Center','sepulveda-recreation'],['Continental Coin','continental-coin'],
  ['99 cent store','99-cents'],['KFC','kfc'],['Mercedes dealership','keyes-european'],
  ['Muffler Man','sherman-muffler'],['lumberjack','sherman-muffler'],['15237 Sherman Way','sherman-muffler'],
  ['Big Mac','mcdonalds-sherman'],['Toys R Us','toys-r-us'],['Kimberly Woods','kimberly-woods'],
  ['Balboa In N Out','in-n-out-balboa'],['Gelsons Van Nuys','gelsons-van-nuys'],
  ['Granada Hills','family-fun-arcade'],['Family Fun Arcade','family-fun-arcade'],
  ['16461 Ventura','cvs'],['Ice skating','iceland'],['Presbyterian','valley-presbyterian'],
  ...(era==='modern'?[['CVS','cvs']]:[['comic books','comic-kid'],['Barnes and Noble','cvs']]),
  ['Judith Baca','great-wall'],['GM','van-nuys-assembly'],['The Plant','van-nuys-assembly'],
  ['Arbys','wagon'],['biplane','aero-squadron'],['Cabrito','sound-city'],['guitar','baxter-northup'],['Civic Center','van-nuys-city-hall'],['Ventura and Sepulveda','galleria']
 ]){
  search.value=term;search.oninput();flush();
  const name=entries.find(q=>q.key===key).name;
  assert(list.children.some(row=>row.children?.[0]?.textContent===name),term+' should include '+name);counts.searches++;
 }
 search.value='nowhere on earth';search.oninput();flush();assert(!list.children[0].onclick);
 get('valley-reset').onclick();flush();
 assert.equal(get('valley-less').disabled,true);
 get('valley-more').onclick();flush();assert.equal(get('valley-less').disabled,false);
 get('valley-here').onclick();flush();
 const pointer=(x,y,id=0)=>({clientX:x,clientY:y,button:0,pointerId:id,pointerType:'touch'});
 chart.onpointerdown(pointer(60,80));chart.onpointermove(pointer(260,180));chart.onpointerup(pointer(260,180));
 chart.onpointerdown(pointer(109,180));chart.onpointerdown(pointer(169,180,1));
 chart.onpointermove(pointer(320,190,1));chart.onpointerup(pointer(320,190,1));chart.onpointerup(pointer(109,180));
 chart.onwheel({...pointer(300,200),deltaY:80,preventDefault:noop});
 for(const key of ['ArrowDown','ArrowLeft','+','-','Home'])chart.onkeydown({key,preventDefault:noop,stopPropagation:noop});
 flush();assert.equal(get('valley-less').disabled,true);assert(get('valley-card').hidden);counts.gestures+=8;
 const destination=entries.find(o=>o.key==='van-nuys-city-hall');
 const p=pointer(...valleyProjection(560,540).project(destination.point));
 chart.onpointerdown(p);chart.onpointerup(p);flush();
 assert(!get('valley-card').hidden);assert.equal(get('valley-card-name').textContent,destination.name);
 get('valley-visit').onclick();flush();assert.equal(ctx.viewId,destination.id);assert(!ctx.panel.open);counts.cards++;
 for(const [i,o] of entries.entries()){
  open();const row=list.children[i];
  assert.equal(row.children[0].textContent,o.name);
  row.onclick();flush();
  assert.equal(ctx.viewId,o.id);assert.equal(ctx.timeTravel.era,era,'Unexpected era change '+o.id);
  assert(!ctx.panel.open);assert.equal(ctx.location.hash,'#'+o.id);
  for(const aspect of [390/844,16/9]){
   ctx.camera.aspect=aspect;ctx.projectView();
   const {fov,projectionMatrix}=ctx.camera;
   assert(fov>0&&fov<=108&&projectionMatrix.elements.every(Number.isFinite),'Invalid lens '+o.id);
   if(aspect>1.6)near(fov,o.source.fov);
   else if(['galleria','ventura-van-nuys','sherman-oaks-newsstand','beeps','lamplighter'].includes(o.key)){
    const horizontal=2*Math.atan(aspect*Math.tan(fov*Math.PI/360));
    assert(horizontal>.95,'Portrait crop loses skyline and frontage at '+o.key);
   }
  }
  const [x,z]=grid([ctx.x,ctx.z]);near(x,o.source.p[0]);near(z,o.source.p[1]);
  assert([x,z,ctx.y,ctx.pitch,ctx.yaw].every(Number.isFinite));
  const floor=heightAt(x,z,ctx.y,0,era==='brick',era==='modern');
  assert(Number.isFinite(floor)&&Math.abs(floor-ctx.y)<.01,'Invalid arrival '+era+' '+o.id);
  assert.equal(flow.linkedPlace(o.id)?.id,o.id);counts.destinations++;
  assert(!flow.otherObstacle(x,z,ctx.y,.18),'Blocked arrival '+era+' '+o.id);
  flow.actualUpdateLabels();
  const label=get('location-name').textContent;
  assert(label&& !/undefined|NaN/.test(label),'Missing location '+o.id);counts.labels++;
  if(process.env.REVIEW_LABELS)console.log(o.id,label);
  if(o.key!=='galleria'&&o.id!=='sherman-tunnel')assert(label===o.name||label.startsWith(o.name+' · '),era+' '+o.id+' / '+label);
  if(o.id==='sherman-tunnel'){
   assert.equal(ctx.currentMap(),-5);
   assert.match(label,/Sherman Way/);
  }
 }
 open();search.value='Japanese Garden';search.oninput();flush();
 search.onkeydown({key:'Enter',preventDefault:noop});assert.equal(ctx.viewId,'japanese-garden');
 // Exercise the production fallback with the same controller, including an
 // intentionally delayed response to a request for the previous location.
 const still=get('store-still'),notice=get('loading'),requests=[],painted=[];
 let story;
 ctx.tributeReader.updatePrompt=(card,inCar)=>{story=card;assert.equal(inCar,false)};
 still.classList.add=key=>still.classList.toggle(key,true);
 notice.classList.remove=key=>notice.classList.toggle(key,false);
 Object.assign(still,{clientWidth:390,clientHeight:510,getContext:()=>({
  setTransform:noop,fillRect:noop,drawImage(image,...xy){
   assert(xy.every(Number.isFinite));painted.push(image.url);
  }
 })});
 Object.assign(ctx,{cinemaSlideshow:null,window:globalThis.window,valleyStillPath,valleyStory,
  Image:class{
   set src(url){this.url=url;requests.push(this)}
   complete(){this.naturalWidth=1120;this.naturalHeight=672;this.onload()}
  },ResizeObserver:class{observe(){}}
 });
 ctx.timeChoice.value='day';
 vm.runInContext(controller('openStillViews')+'\nopenStillViews()',ctx);
 assert.equal(requests.length,1);assert(still.hidden);assert(!notice.hidden);
 for(const entry of entries){
  const url=valleyStillPath(entry.id,era,'day');
  assert.match(url,/^\.\/valley-views\/[a-z0-9-]+\.webp$/);
  const image=await readFile(new URL(url,new URL('../dist/',import.meta.url)));
  assert.equal(image.toString('ascii',8,12),'WEBP');assert(image.length>2000&&image.length<240000);
  assert(flow.go(entry.source));flush();
  assert.equal(requests.at(-1).url,url);assert(still.hidden);
  requests.at(-1).complete();assert(!still.hidden&&still.classList.contains('rendered-light'));
  assert.equal(painted.at(-1),url);
  assert.equal(story??null,valleyStory(entry.id)??null);
  assert.match(notice.textContent,/Daytime still/);counts.stills++;
  if(entry.key!=='galleria')assert.equal(valleyStillPath(entry.id,era,'night'),url);
 }
 const before=painted.length;
 requests[0].complete();assert.equal(painted.length,before);
 assert(flow.go(entries[0].source));requests.at(-1).onerror();
 assert(still.hidden);assert.match(notice.textContent,/could not load/);
 assert.equal(valleyStillPath(entries[0].id,era,'night'),undefined);
 assert.equal(valleyStillPath('lake-balboa','wilderness','day'),undefined);
 assert.equal(valleyStillPath('../../secret',era,'day'),undefined);

}
assert.deepEqual(getValleyDirectory('wilderness'),[]);
console.log('Valley Maps checks passed',counts);
