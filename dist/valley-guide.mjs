import {valleyStory} from './valley-stories.mjs';
import {areaForAddress,approachHints} from './valley-discoveries.mjs';
import {getValleyDirectory,valleyDistricts} from './valley-directory.mjs';
import {paintValleyMap,fitValleyView,valleyHit,valleyMidpoint} from './valley-map.mjs';

// Search the words visitors use, keeping official spellings on the map.
const clean=v=>v.toLowerCase().replace(/\band\b/g,'').replace(/\bhavenhurst\b/g,'hayvenhurst')
 .replace(/\b(avenue|ave|av|boulevard|blvd|bl)\b/g,'').replace(/[^a-z0-9]+/g,'');
const aliases={
 'springbok':'Springbok Bar and Grill restaurant rugby South African pub 16153 Victory',
 'subway-victory':'Subway sandwiches Victory boulevard Sepulveda Pho 999',
 'cvs-sepulveda':'CVS pharmacy Sherman Way',
 'mcdonalds-sepulveda':'Golden arches Big Mac Sherman Way McDonalds',
 'first-financial':'First Financial Plaza 16830 Ventura Balboa Pepperdine University Equinox Campbellsville',
 'balboa-golf':'Balboa Encino golf driving range practice tees Burbank',
 'tillman':'Donald C Tillman water treatment plant Victory',
 'dennys-burbank':'Denny’s diner breakfast Sepulveda Burbank',
 'van-nuys-dmv':'Department of Motor Vehicles drivers license 14920 Vanowen',
 'tapia-bros':'Tapia Brothers Tapia Bros farm produce pumpkin patch Havenhurst Hayvenhurst',
 'boston-market':'Boston Chicken rotisserie 14480 Sherman Way',
 'lana-thai':'Lana Thai Lanna Thai Lannathai 4457 Van Nuys Thai restaurant pond',
 'subway':'Subway sandwiches 16060 Ventura Boulevard Encino',
 'cpk':'CPK California Pizza Kitchen 16101 Ventura Encino Center Encino Place',
 'chin-chin':'Chinchin Chinese Cafe 16101 Ventura Encino Center Encino Place',
 'el-torito':'El Torito Los Encinos lake pond Mexican restaurant 16817 Ventura',
 'pho-999':'Pho 999 Pho999 Vietnamese food noodle house 6411 Sepulveda',
 'chevys':'Chevy Chevys Mexican restaurant Fresh Mex Balboa Ventura',
 'jerrys-deli':'Jerrys Famous Deli delicatessen Encino 16650 Ventura Balboa',
 'thrifty':'Thrifty Drugstore drugs pharmacy ice cream Sherman Way Sepulveda 7110 Sepulveda',
 'fotomat':'Foto Matt Foto Mat photo mat photomat film developing drive up booth',
 'wherehouse':'The Wherehouse Records Warehouse Music CDs tapes video 15232 Sherman Way',
 'pep-boys':'Pepboys auto parts service center 7650 Van Nuys',
 'johnny-rockets':'Johnnie Rockets Johnny Rockets Encino Center diner hamburgers',
 'balboa-bank':'16861 Ventura offices Encino Center',
 'printing-house':'print shop printers printinghouse.net rush jobs',
 'david-park':'martial arts taekwondo karate studio self defense',
 'encino-76':'Union 76 service station',
 'continental-coin':'Continental Coin and Jewelry Company collectibles foreign exchange',
 'sepulveda-recreation':'Sepulveda Dam Recreation Center recreation sign Sepulveda Basin golf courses',
 'juanitos':'Juanitos taco shop Balboa Victory shopping mall Balboa Victory shopping center',
 'twenty-video':'20/20 Video 2020 Video store Sepulveda Victory VHS',
 'can-am':'Can Am CanAm recording studio Death Row Tupac 2Pac Snoop Dogg Tha Dogg Pound music',
 'pink-cadillac':'Cadillac building Tarzana Fleetwood Square pink fins headlights Corbin',
 'seven-sherman':'7 11 Seven Eleven convenience store Slurpee Beeps',
 'mcdonalds-sherman':'Golden arches Big Mac',
 'jack-in-the-box':'jack box burgers drive thru Jack-in-the-Box',
 'la-fitness':'Los Angeles Fitness gym health club',
 'balboa-tennis':'tennis court Balboa Sports Center',
 'chamberlain':'14724 Ventura building office tower',
 'in-n-out-balboa':'In N Out Burger In and Out Burger Double Double drive thru drive through',
 'balboa-cvs':'CVS pharmacy drugstore',
 'victory-76':'Union 76 service station',
 'food-4-less':'Food For Less supermarket groceries',
 'toys-r-us':'Toys R Us toy store Vallarta Supermarkets groceries 16040 Sherman Way',
 'blockbuster-video':'Blockbuster Video VHS Koo Koo Roo California Kitchen chicken Cuckoo',
 'sherman-muffler':'Muffler Man Kevin lumberjack axe statue auto repair 15237 Sherman Way',
 'kimberly-woods':'apartments apartment complex',
 '99-cents':'99 cent store 99¢ Only Store dollar store',
 'country-general-store':'western wear cowboy boots',
 'kfc':'KFC Kentucky Fried Chicken',
 'keyes-european':'Mercedes dealership Mercedes Benz Auto Row',
 'gelsons-van-nuys':'Gelsons Market supermarket groceries',
 'van-nuys-airport':'VNY KVNY Van Nuys airfield runway',
 'sherman-tunnel':'VNY Sherman Way underpass',
 'japanese-garden':'SuihoEn',
 'castle-park':'Malibu Castle Sherman Oaks Castle Park',
 'valley-college':'LAVC Los Angeles Valley College',
 'monarch-stadium':'LAVC Los Angeles Valley College',
 'gymnastics-building':'LAVC Los Angeles Valley College',
 'van-nuys-city-hall':'Van Nuys Civic Center Municipal Building Courthouse Superior Court',
 'galleria':'Sepulveda Ventura Sherman Oaks Galleria Imperial Bank mall',
 'ventura-van-nuys':'Van Nuys Ventura Fidelity Federal California National Bank Chevron Union 76',
 'sherman-oaks-newsstand':'Sherman Oaks News Stand Tower Records JR clock',
 'sherman-theatre':'Sherman Theater 15052 Ventura',
 'la-reina-theatre':'La Reina Theater',
 'reseda-theater':'Reseda Theatre',
 'mels-drive-in':'Mels Diner Kerrys Coffee Shop',
 'in-n-out':'In N Out Burger In and Out Burger In Out Double Double drive thru drive through Store 85 Sherman Oaks',
 'lamplighter':'Corkys Stanley Burkes Lamplighter Coffee Shop',
 'sepulveda-garden':'Community gardens vegetable plots',
 'encino-little-league':'Baseball field diamond ELL',
 'sunkist':'Sunkist Building Riverside 101',
 'flyaway':'Van Nuys Flyaway LAX bus terminal',
 'lake-balboa':'Anthony C Beilenson Park',
 'interchange-overlook':'US 101 I 405 Ventura Freeway San Diego Freeway',
 'sepulveda-dam':'Sepulveda Basin flood control',
 'los-angeles-river':'LA River',
 'hearts-coffee':'Hearts Coffee Shop Harvey’s Saticoy',
 'aero-squadron':'94th Aero Squadron Ninety Fourth Raymer biplane Van Nuys Airport',
 'van-nuys-brewery':'Budweiser Anheuser Busch Roscoe Woodley',
 'sound-city':'Sound City recording studio Cabrito',
 'galpin-ford':'Galpin Square Roscoe',
 'van-nuys-assembly':'The Plant General Motors GM Van Nuys Assembly Camaro Firebird',
 'wagon':'Arby’s roast beef cowboy hat',
 'valley-plaza':'Valley Plaza Federal Savings Laurel Canyon North Hollywood',
 'great-wall':'Judith Baca SPARC mural Tujunga Wash Valley Glen',
 'circus-liquor':'Circus Liquor clown neon Vineland North Hollywood',
 'van-nuys-library':'Van Nuys public library LAPL Sylvan',
 'corbin-bowl':'bowling lanes Tarzana',
 'encino-place':'merry go round carousel',
 'valley-inn':'The Valley Inn Sherman Oaks Avenue',
 'baxter-northup':'Baxter Northrup Baxter Northup music guitar instruments repair rental lessons',
 'comic-kid':'Comic Kid comics comic books Vanowen',
 'family-fun-arcade':'Family Fun Arcade Granada Hills 10363 pinball video games'
};
const searchText=o=>clean([o.name,o.address,o.label,valleyDistricts[o.region],aliases[o.key]||'',
 valleyStory(o.key)?'history stories':'',
 o.key.startsWith('mobil-')?'mobile Mobil gas station Mobil Mart':'',
 o.key==='cvs'?(o.name==='CVS'?'pharmacy':'books bookstore booksellers Barnes and Noble'):''].join(' '));
function match(o,query,words){
 const source=searchText(o);
 return source.includes(query)||(words.length>1&&words.every(q=>source.includes(q)));
}
const limit=z=>Math.max(1,Math.min(6,z));
// The guide is constructed on first use. The 3D scene does no map work
// while moving around the Valley. List buttons also provide keyboard access.
export function createValleyGuide($,go,progress=null){
 const canvas=$('valley-chart'),g=canvas.getContext('2d'),container=$('valley-guide');
 const query=$('valley-search'),areas=$('valley-area'),list=$('valley-places'),card=$('valley-card');
 let entries=[],filtered=[],player,heading,center=valleyMidpoint,zoom=1,frame,active='',hover='',moved=false,pending=false;
 let width=0,height=0,drag=null,fitResults=false,period;
 const rows=new Map(),pointers=new Map();
 function draw(){
  pending=false;if(container.hidden||!canvas.clientWidth)return;
  width=canvas.clientWidth;height=canvas.clientHeight;
  if(fitResults){
   ({center,zoom}=fitValleyView(width,height,filtered));
   fitResults=false;
  }
  const density=Math.max(1.5,Math.min(3,window.devicePixelRatio||1));
  if(canvas.width!==Math.round(width*density)||canvas.height!==Math.round(height*density)){
   canvas.width=Math.round(width*density);canvas.height=Math.round(height*density);
  }
  g.setTransform(canvas.width/width,0,0,canvas.height/height,0,0);
  frame=paintValleyMap(g,width,height,{center,zoom,entries:filtered,active:active||hover,player,heading,era:period});
  center=frame.center;
  $('valley-less').disabled=zoom<=1;$('valley-more').disabled=zoom>=6;
 }
 function redraw(){if(!pending){pending=true;requestAnimationFrame(draw)}}
 function directions(place){
  const tip=areas.value==='unvisited'&&approachHints[place.key];
  return tip?place.address+' · '+tip:place.address;
 }
 function select(key){
  if(active)rows.get(active)?.removeAttribute('aria-current');
  active=key||'';hover='';
  const place=filtered.find(q=>q.key===key);
  card.hidden=!place;
  if(place){
   rows.get(key)?.setAttribute('aria-current','location');
   $('valley-card-name').textContent=place.name;
   $('valley-card-road').textContent=directions(place);
   $('valley-visit').setAttribute('aria-label','Visit '+place.name);
  }
  redraw();
 }
 function renderList(){
  rows.clear();list.replaceChildren();
  const unvisited=areas.value==='unvisited',unread=areas.value==='unread';
  const region=Number(areas.value),input=clean(query.value);
  const words=query.value.split(/\s+/).map(clean).filter(Boolean);
  filtered=entries.filter(o=>(!region||o.region===region)&&(!unvisited||!o.visited)&&
   (!unread||o.unread)&&(!input||match(o,input,words)));
  $('valley-count').textContent=filtered.length+' '+(filtered.length===1?'place':'places');
  if(!filtered.length){
   const p=document.createElement('p');p.textContent=!input&&unread?'You’ve opened every street story. Check Explored for the remaining histories and tributes.':
    !input&&unvisited?'Every map stop in this era has been visited. Check Explored for other goals.':'No places found. Try another street or choose All areas.';list.append(p);
  }
  for(const o of filtered){
   const button=document.createElement('button'),name=document.createElement('strong'),road=document.createElement('span');
   button.type='button';name.textContent=o.name;road.textContent=directions(o);
   button.append(name,road);button.dataset.featured=String(o.featured);
   if(o.visited){
    button.dataset.visited='true';
    button.setAttribute('aria-label',o.name+', '+o.address+', visited'+(o.unread?', story unread':''));
   }
   button.onclick=()=>go(o.source);
   button.onpointerenter=e=>{if(e.pointerType==='mouse'){hover=o.key;redraw()}};
   button.onpointerleave=()=>{hover='';redraw()};
   button.onfocus=()=>{hover=o.key;redraw()};
   button.onblur=()=>{hover='';redraw()};
   list.append(button);rows.set(o.key,button);
  }
  list.scrollTop=0;select('');
  fitResults=!!(input||region||unvisited||unread)&&filtered.length>0;
  if(!fitResults){zoom=1;center=valleyMidpoint}
  if(input&&filtered.length===1)hover=filtered[0].key;
  redraw();
 }
 function reset(){query.value='';areas.value='0';renderList()}
 function point(e){const r=canvas.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]}
 function magnify(next,x=width/2,y=height/2){
  if(!frame)return;
  const p=frame.local([x,y]),k=frame.scale*limit(next)/zoom;
  zoom=limit(next);center=[p[0]-(x-width*.5)/k,p[1]-(y-height*.5)/k];
  draw();
 }
 function stepZoom(factor){
  const q=active?filtered.find(o=>o.key===active):null;
  if(q){center=q.point;zoom=limit(zoom*factor);draw()}
  else magnify(zoom*factor);
 }
 $('valley-less').onclick=()=>stepZoom(1/1.45);
 $('valley-more').onclick=()=>stepZoom(1.45);
 $('valley-reset').onclick=reset;
 $('valley-here').onclick=()=>{reset();zoom=2.75;center=player;redraw()};
 $('valley-dismiss').onclick=()=>select('');
 $('valley-visit').onclick=()=>{const o=filtered.find(o=>o.key===active);if(o)go(o.source)};
 query.oninput=renderList;areas.onchange=renderList;
 query.onkeydown=e=>{if(e.key==='Enter'&&filtered.length===1){e.preventDefault();go(filtered[0].source)}};
 function option(value,name){
  const op=document.createElement('option');op.value=value;op.textContent=name;areas.append(op);
 }
 for(const [i,name] of valleyDistricts.entries())option(i,name);
 if(progress){option('unvisited','Unvisited map stops');option('unread','Unread street stories')}
 canvas.onwheel=e=>{
  if(!frame||!e.deltaY)return;
  e.preventDefault();magnify(zoom*(e.deltaY<0?1.19:1/1.19),...point(e));
 };
 function gesture(){
  const [a,b]=[...pointers.values()];
  if(!b)return [...a,0];
  return [(a[0]+b[0])/2,(a[1]+b[1])/2,Math.hypot(a[0]-b[0],a[1]-b[1])];
 }
 function start(){
  const [x,y,d]=gesture();drag={x,y,d,zoom,p:frame.local([x,y])};
 }
 canvas.onpointerdown=e=>{
  if(e.button!==0||!frame)return;
  canvas.setPointerCapture(e.pointerId);pointers.set(e.pointerId,point(e));moved=pointers.size>1;start();
 };
 canvas.onpointermove=e=>{
  if(!frame)return;
  if(!pointers.has(e.pointerId)){
   if(e.pointerType==='mouse'){
    const pick=valleyHit(frame.marks,...point(e))||'';
    canvas.style.cursor=pick?'pointer':zoom>1?'grab':'zoom-in';
    if(pick!==hover){hover=pick;redraw()}
   }
   return;
  }
  pointers.set(e.pointerId,point(e));
  const [x,y,d]=gesture();
  if(!moved&&Math.hypot(x-drag.x,y-drag.y)<5)return;
  moved=true;
  const next=limit(drag.d?drag.zoom*d/drag.d:zoom),k=frame.scale*next/zoom;
  zoom=next;center=[drag.p[0]-(x-width*.5)/k,drag.p[1]-(y-height*.5)/k];
  canvas.style.cursor='grabbing';draw();
 };
 canvas.onpointerleave=()=>{hover='';redraw()};
 canvas.onpointerup=e=>{
  if(!pointers.delete(e.pointerId)||!frame)return;
  if(pointers.size){start();return}
  if(!moved){
   const p=point(e),key=valleyHit(frame.marks,...p);
   if(!key&&!active&&zoom<1.25){center=frame.local(p);zoom=2;draw()}
   else select(key);
  }
  drag=null;
 };
 canvas.onpointercancel=()=>{pointers.clear();drag=null};
 canvas.onkeydown=e=>{
  const arrow={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[e.key];
  if(e.key==='+'||e.key==='=')stepZoom(1.45);
  else if(e.key==='-')stepZoom(1/1.45);
  else if(e.key==='Home')reset();
  else if(arrow&&frame){center=center.map((x,i)=>x+arrow[i]*64/frame.scale);redraw()}
  else return;
  e.preventDefault();e.stopPropagation();
 };
 if(typeof ResizeObserver!=='undefined')new ResizeObserver(redraw).observe(canvas);
 else window.addEventListener('resize',redraw);
 return {show(era,p,yaw){
  period=era;entries=getValleyDirectory(era);
  // Read the journal only on opening Maps. Neither filtering nor selecting
  // a pin is a discovery, and a stop can be visited with its story unread.
  if(progress)for(const entry of entries){
   const id=entry.key;
   entry.visited=progress.has('sights',id)||progress.has('areas',areaForAddress(id));
   entry.unread=!!valleyStory(id)&&!progress.has('readings','story-'+id);
  }
  player=p;heading=yaw;pointers.clear();drag=null;reset();
 }};
}
