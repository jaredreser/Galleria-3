// Use the playable road network, directory and heritage mark to draw a
// tabloid street guide. Optionally link an owner's personal copy to their site.
// Keep the distributed guide independent of any particular deployment.
import {createRequire} from 'node:module';
import {resolve} from 'node:path';
import {existsSync,readFileSync,writeFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {paintValleyMap,valleyProjection} from '../dist/valley-map.mjs';
import {paintGalleriaHeritageMark} from '../dist/galleria-branding.mjs';
import {getValleyDirectory,valleyDistricts} from '../dist/valley-directory.mjs';
import {valleyStory} from '../dist/valley-stories.mjs';
import {valleyStillPath} from '../dist/valley-stills.mjs';
const require=createRequire(resolve(process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES||'node_modules','guide.cjs'));
const {PDFDocument,createCanvas,GlobalFonts,loadImage}=require('@napi-rs/canvas');
for(const [family,base] of [['Arial','LiberationSans'],['Georgia','LiberationSerif']]){
 for(const style of ['Regular','Bold','Italic','BoldItalic']){
  const path='/usr/share/fonts/truetype/liberation/'+base+'-'+style+'.ttf';
  assert.ok(existsSync(path)&&GlobalFonts.registerFromPath(path,family),'Missing font '+path);
 }
}
const [prefix='docs/valley-guide',target]=process.argv.slice(2);
const origin=target?new URL(target):null;
if(origin){
 assert.equal(origin.protocol,'https:');
 assert.equal(origin.href,origin.origin+'/');
 assert.ok(!resolve(prefix).startsWith(resolve('.')+'/'),'Generate a linked guide outside the repository');
}
const width=1700,height=1100,ink='#143f36',paper='#fff9e9',gold='#ffd171';
const entries=getValleyDirectory('brick');
const palette=[ink,'#a63823','#66446a','#177046','#165a74','#96510b','#354a8a'];
// Pair neighboring districts to balance the three index columns.
const groups=[[1,6],[4,2],[5,3]];
// The tour runs clockwise. Its numbered pictures refer to the printed map,
// so they remain useful when a paper copy is folded to the reverse side.
// Keep the printed numbers from the first 90-stop film. File new stops
// with their neighbours in the index, with numbers in order of addition.
const original=entries.slice(0,90);
// Keep Target's original No. 19 when filing the relocated store under
// Van Nuys. This also keeps the next 42 pins consistent with printed guides.
const originalDistrict=o=>o.key==='target'?1:o.region;
const sorted=[...[1,4,6,5,2,3].flatMap(r=>original.filter(o=>originalDistrict(o)===r)),...entries.slice(90)];
const numbers=new Map(sorted.map((o,i)=>[o.key,i+1]));
assert.equal(numbers.get('target'),19);
assert.equal(numbers.get('twenty-video'),60);
const tour=[
 ['galleria','Start on Ventura at Sepulveda. Head west.'],
 ['los-encinos','Find the park entrance just before Balboa.'],
 ['sepulveda-garden','Turn north on Balboa. Look right for the gardens.'],
 ['lake-balboa','Pass the velodrome and lake before Victory.'],
 ['sherman-tunnel','Turn east on Sherman Way, under the runway.'],
 ['beeps','Look left for the diner past the tunnel.'],
 ['fox-van-nuys','Head south on Van Nuys toward Victory.'],
 ['van-nuys-city-hall','Look left for the tower and courthouse.'],
 ['lamplighter','Pass Burbank. Find the diner opposite the park.'],
 ['ventura-van-nuys','Follow the bend to the gold bank on Ventura.'],
 ['sherman-oaks-newsstand','Turn right at the newsstand and head west.'],
 ['la-reina-theatre','Pass the marquee on the way to the Galleria.']
];
// Sixteen close-ups, grouped by approach. These use the same eye-level
// cameras, place IDs, numbering and links as the original driving loop.
// Aim the crop a little higher for signs and towers above roof level.
const landmarks=[
 ['hearts-coffee','Look for the red heart above Balboa.',.2],
 ['aero-squadron','Find the biplane on the lawn by the airport.'],
 ['van-nuys-brewery','Look north from Beeps for the sign and tanks.'],
 ['sound-city','Drive under the studio sign on Sepulveda.'],
 ['galpin-ford','Find the Horseless Carriage opposite Sound City.',0],
 ['van-nuys-assembly','Return in the 2000s to see The Plant cinemas.'],
 ['wagon','Spot the hat and arched roof near Sherman Way.'],
 ['van-nuys-library','Walk under the concrete fins west of City Hall.'],
 ['valley-plaza','Look up for the 1984 mural on Victory.',.08],
 ['great-wall','Face east from campus to see the mural.'],
 ['circus-liquor','Head east past Iceland to see the neon clown.'],
 ['in-n-out','Enter by the yellow arrow across from the Hamlet.'],
 ['sherman-oaks-park','Pass the softball field on Van Nuys.'],
 ['valley-inn','Look west of the 405 for the red canopy.'],
 ['encino-place','Watch the carousel under the lights by IHOP.'],
 ['corbin-bowl','Find BOWL at the west end of Ventura.']
];
const balboa=[
 ['johnny-rockets','Find the clock below the roof sign on Ventura.',.12],
 ['balboa-bank','Look across Balboa for the red brick offices.'],
 ['encino-76','Find the orange ball on the southwest corner.',.2],
 ['printing-house','Follow Ventura west to the red awning.'],
 ['david-park','Revisit in the 2000s to see Tony Yoo.'],
 ['balboa-tennis','Find the doubles court on your left at Burbank.'],
 ['sepulveda-recreation','The golf arrow points into the basin.',.15],
 ['mobil-burbank','Turn south beside the dam entrance.'],
 ['can-am','Turn west on Victory past Birmingham High.',.27],
 ['juanitos','Cross Balboa to the green awnings.'],
 ['comic-kid','Go one shop north from Juanito’s on the right.'],
 ['del-taco','Spot the blue sunburst sign on your left.',.15],
 ['mobil-balboa','Reach the west side of Balboa at Sherman.',.18],
 ['in-n-out-balboa','Try the drive-through on the northeast corner.',.38],
 ['balboa-cvs','Face east from Balboa, just south of Sherman.'],
 ['mcdonalds-sherman','Return to the arches across from CVS.',.22]
];
const east=[
 ['mobil-victory','Take Victory east to Hayvenhurst.',.11],
 ['victory-76','Look across Hayvenhurst for the 76 ball.',.18],
 ['dennys','Head north to the runway tunnel.',.15],
 ['food-4-less','Find the yellow sign west of Hayvenhurst.'],
 ['mobil-flyaway','Pass the tunnel and the FlyAway turnoff.',.04],
 ['seven-sherman','Find the stripes across from Beeps.',0],
 ['toys-r-us','Keep going east to the rainbow entrance.',.22],
 ['kimberly-woods','Just past the Muffler Man, before Fickett.'],
 ['99-cents','Turn south on Van Nuys and cross Victory.'],
 ['country-general-store','Look for the stagecoaches at number 6279.',.18],
 ['kfc','Find the striped bucket on Burbank.',.02],
 ['mobil-van-nuys','Look east across the intersection.',.2],
 ['keyes-european','Follow the glass curve just south of Mobil.',.04],
 ['burger-king','The old round sign is north of Lamplighter.',.04],
 ['gelsons-van-nuys','Walk through the green arch to the produce.'],
 ['best-buy','Look for the price tag before In-N-Out.',.18]
];
const sepulveda=[
 ['twenty-video','Look northeast at Victory for the video store.'],
 ['jack-in-the-box','Look diagonally across for the slanted red sign.',.2],
 ['wendys','Follow Sepulveda south to the drive-through.'],
 ['la-fitness','Look for the blue roof and glass lobby.'],
 ['target','Find the red bullseye opposite Costco.'],
 ['continental-coin','Stop at the flags just before Burbank.',.14],
 ['fire-station-88','Cross Burbank for the red ladder truck.'],
 ['castle-park','Find the castle after the river crossing.'],
 ['chamberlain','Turn east on Ventura for number 14724.',.28],
 ['la-frite','Look for the striped awning on the left.'],
 ['baxter-northup','On your right, walk in to see the blue guitar wall.'],
 ['hamburger-hamlet','Turn north at Van Nuys to reach the Hamlet.']
];
// Keep prior page numbers stable. The storefront page follows the stops
// west to east on each boulevard, with the existing neighbors for context.
const storefronts=[
 ['printing-house','Start on Ventura beside the red printing awning.'],
 ['jerrys-deli','Look east for the round sign and black awnings.',.42],
 ['chevys','Across Ventura, find the curved red parapet.'],
 ['johnny-rockets','Continue east to the corner of Balboa.',.25],
 ['dennys-burbank','On Burbank, look south from Continental Coin.',.32],
 ['mobil-sepulveda','Cross Sepulveda for the striped canopy.'],
 ['van-nuys-dmv','Find the DMV on Victory west of Jack in the Box.'],
 ['tillman','Read the plant name from Victory Boulevard.',.44],
 ['fotomat','Drive past either window beneath the yellow roof.'],
 ['thrifty','Try the ice cream south of McDonald’s.'],
 ['wherehouse','Look between Fotomat and the golden arches.'],
 ['pep-boys','Look up for Manny, Moe and Jack on Van Nuys.',.34]
];
const histories=[
 ['can-am','Tupac, Snoop and Tha Dogg Pound.'],
 ['birmingham-high','An Army hospital gave the school its name.'],
 ['sepulveda-recreation','Two agencies share this sign and the basin.',.22],
 ['great-wall','Hundreds of young artists painted the wash.'],
 ['sound-city','Hear the room on Nirvana’s Nevermind.'],
 ['sherman-tunnel','The runway above you is 8,001 feet long.'],
 ['flyaway','A ride from one airport to another.'],
 ['beeps','Spot five letters on Sherman Way.',.31],
 ['van-nuys-assembly','Return in the 2000s to see The Plant.'],
 ['van-nuys-city-hall','Follow the ribs up the eight-story tower.',.24],
 ['pink-cadillac','Count four round headlights above the shops.',.27],
 ['corbin-bowl','Four rooftop circles spell BOWL.',.17],
 ['tillman','Find out what four giant screw pumps do.',.44],
 ['fotomat','A roll of film today, prints tomorrow.'],
 ['thrifty','How did ice cream sell drugstore goods?'],
 ['wherehouse','Change decades to see what’s in stock.']
];
const dining=[
 ['tapia-bros','Hayvenhurst · bend toward Balboa','Walk between the produce bins and look','for the strings of garlic over the counter.'],
 ['el-torito','East bank of the Los Encinos pond','Come for the beef tamales. Follow the path','from the patio to the ducks on the pond.'],
 ['cpk','Encino Place · upstairs, west side','Look up for the yellow umbrellas. Try the','barbecue chicken salad and Thai pizza.'],
 ['chin-chin','Encino Place · downstairs, east side','Cross the court for walnut shrimp and','black pepper steak under the red awning.'],
 ['subway','Ventura · across from Encino Place','Mom’s order was a six-inch tuna sub','and a bag of Fritos.'],
 ['lana-thai','Van Nuys · across from Gelson’s','Find the flower over the i. Step inside','to see the pool between the tables.'],
 ['pho-999','Sepulveda · north of Subway','Read the blue lines on the signs to find','seven courses of beef in two languages.'],
 ['boston-market','Sherman Way & Van Nuys · southeast','Find the stripes just north of Arby’s.','Remember the chicken and creamed spinach?']
];
// These eight stops open with the new tenants visible. Their numbers
// match the 1980s index, including the two sites with different names.
const changes=[
 ['first-financial','Ventura & Balboa · southeast','Find the notch between the brick wings.','The steps lead to number 16830.'],
 ['balboa-golf','Balboa & Burbank · northeast','Follow the arrow on the park sign. Look','for the flagsticks beyond the shaded tees.'],
 ['springbok','Burbank · west of the 405','Look for the South African flags. The','patio faces Burbank across the sidewalk.'],
 ['subway-victory','Victory & Sepulveda · northwest','Pick up a sandwich on the corner or','walk north for a bowl of phở.'],
 ['mcdonalds-sepulveda','Sherman Way & Sepulveda · southwest','Find the arches east of The Wherehouse.','Head south from here to reach Thrifty.'],
 ['cvs-sepulveda','Sherman Way & Sepulveda · southeast','Stand under the pharmacy sign and','look west across Sepulveda for the arches.'],
 ['toys-r-us','Sherman Way · east of the 7-Eleven','The game brings Vallarta here early.','The real market opened in April 2022.'],
 ['blockbuster-video','Ventura · west of House of Billiards','Walk in for chicken. Switch to the 1990s','and the salad bar fills up with VHS tapes.']
];
const featuredStories=[...histories,...dining,...storefronts,...changes].map(([id])=>id).filter(id=>valleyStory(id));
assert.deepEqual([...new Set(featuredStories)].sort(),entries.filter(o=>valleyStory(o.id)).map(o=>o.id).sort());
const illustrated=new Set([...balboa,...east,...sepulveda,...histories,...storefronts,...dining,...changes].map(([id])=>id));
for(const {key} of entries.slice(94))assert(illustrated.has(key),'Missing corner '+key);
const sixStops=[
 ['valley-presbyterian','Read the name above the drop-off on Sepulveda.',.4],
 ['iceland','See the mint letters and painted skaters from Van Nuys.'],
 ['cvs','In the 2000s the Ventura bookstore becomes CVS.'],
 ['balboa-donuts','Across from Food 4 Less, look for the big doughnut.'],
 ['fickett-towers','Look west along Sherman Way for Kimberly Woods.'],
 ['family-fun-arcade','At the north end of Balboa, try a RUSH cabinet.']
];
async function loadTour(stops){
 assert.equal(new Set(stops.map(([key])=>key)).size,stops.length);
 return Promise.all(stops.map(async([key,direction,...details])=>{
  const number=numbers.get(key);
  assert(number,'Unlisted tour stop '+key);
  const era=stops===changes?'modern':stops===histories||stops===dining?'photo':'brick';
  const place=getValleyDirectory(era).find(entry=>entry.key===key);
  const path=valleyStillPath(place.id,era,'day');
  const image=await loadImage(readFileSync(new URL('../dist/'+path,import.meta.url)));
  assert.equal(image.width/image.height,5/3);
  const note=stops===dining||stops===changes?details:null,focus=note ? .5 : (details[0]??.5);
  return {place,direction,focus,image,number,note};
 }));
}
const names={
 'ventura-restaurants':'Ventura · IHOP & McDonald’s',
 'gymnastics-building':'Gymnastics Building',
 'sherman-muffler':'Muffler Man · Sherman Way',
 'sherman-tunnel':'Sherman Way Runway Tunnel',
 'interchange-overlook':'101 / 405 Interchange',
 'st-mary':'St. Mary Byzantine Cathedral',
 'mobil-victory':'Mobil · Hayvenhurst & Victory',
 'mobil-balboa':'Mobil · Balboa & Sherman Way',
 'mobil-burbank':'Mobil · Balboa & Burbank',
 'mobil-sepulveda':'Mobil · Burbank & Sepulveda',
 'wendys':'Wendy’s',
 'chamberlain':'14724 Ventura · Chamberlain Tower',
 'lana-thai':'Lana Thai · Lannathai',
 'el-torito':'El Torito'
};
// Keep the actual lot visible at the end of a short leader in clusters.
const offsets={
 'ventura-van-nuys':[0.4,-0.5],
 'balboa-donuts':[1.5,-0.6],
 'pacific-telephone':[0,1.4],
 'firestone':[3,.5],
 'wagon':[-3.4,.7],
 'boston-market':[1.5,-10.8],
 'sherman-oaks-cinema':[-.4,1.7],
 'lana-thai':[.8,-3.1],
 'law-dogs':[5,6.1],
 'iceland':[2.9,3.4],
 'lamplighter':[-0.8,4.8],
 'sherman-theatre':[0.4,3.7],
 'la-frite':[3.3,-3.9],
 'sherman-oaks-newsstand':[-0.4,0.5],
 'blockbuster-video':[-2.6,2.9],
 'mulberry-pizza':[-1.2,-2.6],
 'genesta-park':[-3.2,-6.2],
 'gelsons-market':[-2,1.7],
 'encino-car-wash':[8.1,9.8],
 'ventura-restaurants':[-11.3,4.9],
 'valley-beth-shalom':[1.8,-1],
 'cpk':[-5.3,-.5],
 'chin-chin':[7.5,-2.7],
 'subway':[1,4.4],
 'hearts-coffee':[0,2.3],
 'corbin-bowl':[-1.8,-0.8],
 'encino-place':[-.4,-14.4],
 'in-n-out':[-0.4,1.6],
 'family-fun-arcade':[0,-2.3],
 'comic-kid':[-0.4,-7.3],
 'cvs':[2,-1.7],
 'johnny-rockets':[3.2,6.2],
 'printing-house':[12,-6.2],
 'david-park':[4.4,20.8],
 'chevys':[-14,0],
 'jerrys-deli':[11.7,13.8],
 'encino-76':[8.3,2.4],
 'fotomat':[-3,0],
 'home-savings':[-2,13.6],
 'pho-999':[-5,-4.8],
 'subway-victory':[4,6],
 'mcdonalds-sepulveda':[1,-3],
 'continental-coin':[0.1,0.3],
 'juanitos':[-5.3,7.5],
 'del-taco':[1.2,3.1],
 'mobil-victory':[5.1,-0.2],
 'victory-76':[0.6,0],
 'balboa-cvs':[-6.4,-3.3],
 'mcdonalds-sherman':[-1.2,-3.1],
 'food-4-less':[4.8,3.9],
 'mobil-flyaway':[-7.3,1.2],
 'seven-sherman':[1.2,-3.6],
 'toys-r-us':[6.1,2.4],
 '99-cents':[4,-5.2],
 'country-general-store':[-9,-0.8],
 'mobil-van-nuys':[1.2,-8.4],
 'keyes-european':[-4.1,5],
 'burger-king':[0.8,-4.8],
 'best-buy':[0.7,0.6],
 'gelsons-van-nuys':[-0.3,-2.2],
 'la-fitness':[-0.1,-0.3],
 'pink-cadillac':[0,-0.5]
};
function horizon(g){
 g.save();g.translate(994,0);
 const circle=(x,y,r,c)=>{
  g.beginPath();g.arc(x,y,r,0,2*Math.PI);g.fillStyle=c;g.fill();
 };
 const shape=(points,c)=>{
  g.fillStyle=c;g.beginPath();
  for(const [x,y] of points)g.lineTo(x,y);
  g.closePath();g.fill();
 };
 circle(188,60,44,gold);
 for(let i=0;i<4;i++){
  g.fillStyle=ink;g.fillRect(141,43+i*11,92,i+1.1);
 }
 shape([[0,103],[39,94],[62,80],[73,84],[96,75],[104,77],[121,71],[135,74],[156,69],
  [164,67],[199,78],[210,76],[228,66],[241,62],[257,58],[274,67],[293,79],[304,81],[350,103]],'#e9813c');
 shape([[9,103],[83,89],[115,94],[166,83],[195,86],[214,79],[226,82],[238,79],
  [256,70],[267,72],[278,79],[301,82],[322,92],[361,103]],'#aa492d');
 shape([[33,103],[112,99],[155,88],[192,95],[207,94],[248,86],[267,91],[289,89],[344,103]],ink);
 function palm(x,y,h,k){
  const silhouette='#051d1b';
  g.save();g.translate(x,y);g.scale(h/57,h/57);
  g.fillStyle=silhouette;g.beginPath();g.moveTo(-2,1);
  g.quadraticCurveTo(k-2,31,k-3,57);g.lineTo(k+2.7,57);
  g.quadraticCurveTo(k+1,35,1.5,1);g.fill();circle(0,2,3.5,silhouette);
  for(const [a,l] of [[-.79,16],[-.11,18],[.52,16],[1,13],[1.44,11],[2.14,14],[2.66,16],[3.07,18],[3.7,16],[4.36,9]]){
   g.save();g.rotate(a);g.beginPath();g.moveTo(0,0);
   g.quadraticCurveTo(l*.58,-7,l,1.9);
   g.quadraticCurveTo(l*.81,-.12,l*.66,0);
   g.lineTo(l*.6,-1.52);g.lineTo(l*.63,.4);
   g.quadraticCurveTo(l*.29,.4,0,2);g.closePath();g.fill();g.restore();
  }
  g.restore();
 }
 palm(153,39,61,-7);palm(115,53,46,5);palm(224,54,43,4);
 g.restore();
}
function draw(g,pdf,pictures,detail=false,heading=''){
 const rect=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
 const line=(x,y,X,Y,size,c)=>{
  g.strokeStyle=c;g.lineWidth=size;g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke();
 };
 const label=(str,x,y,font,c,align='left',room=width)=>{
  g.save();g.textBaseline='middle';g.textAlign=align;g.font=font;g.fillStyle=c;
  assert.ok(g.measureText(str).width<room+2,'Label too long: '+str);
  g.fillText(str,x,y);g.restore();
 };
 const badge=(x,y,i,c,map=false,r=8.25)=>{
  g.beginPath();
  if(!map&&i>=100){
   g.arc(x+4,y,r,-Math.PI/2,Math.PI/2);
   g.arc(x-4,y,r,Math.PI/2,3*Math.PI/2);
   g.closePath();
  }else g.arc(x,y,map?12.1:r,0,2*Math.PI);
  g.fillStyle=c;g.fill();
  if(map){g.strokeStyle=paper;g.lineWidth=1.6;g.stroke()}
  label(String(i),x,y+.45,'bold '+(map?(i<100?14:11.5):11.1)+'px Arial','#fffef5','center');
 };
 const link=(x,y,w,h,id,era='1980s')=>{
  if(origin&&pdf)g.annotateLinkUrl(x,y,x+w,y+h,origin.href+'?finish='+era+'#'+id);
 };
 rect(0,0,width,height,paper);
 rect(0,0,width,103,ink);
 for(const [i,c] of ['#e26533','#f5a43a',gold].entries())rect(0,103+4*i,width,4,c);
 g.fillStyle='#f69a45';paintGalleriaHeritageMark(g,32,19,65);
 label('S H E R M A N   O A K S',117,31,'bold 17px Arial',gold);
 label('GALLERIA 3',115,65,'bold 39px Arial',paper);
 line(372,19,372,85,1,'#81a890');
 const six=pictures?.length===6,meals=heading==='Valley favorites',stories=meals||heading==='Valley stories';
 const modern=heading==='Valley revisited',cards=meals||modern;
 label(heading||(six?'Balboa & beyond':detail?'Valley landmarks':pictures?'Around the Valley':'San Fernando Valley'),406,52,'italic bold 66px Georgia',paper,'left',740);
 label(modern?'2000s   /   NEW STOPS':meals?'1990s   /   FAMILY TABLE':stories?'1990s   /   LOCAL HISTORY':six?'1980s   /   LOCAL STOPS':detail?'1980s   /   CLOSE UP':pictures?'1980s   /   ROAD TRIP':'1980s   /   STREET GUIDE',1666,35,'bold 26px Arial',gold,'right');
 label((pictures?pictures.length:entries.length)+' STOPS    •    LOS ANGELES, CA',1666,70,'bold 18px Arial',paper,'right');
 horizon(g);
 if(pictures){
  const rows=six||cards?2:detail?4:3,columns=six?3:4,stride=1660/columns;
  assert.equal(pictures.length,columns*rows);
  for(const [index,{place,number,image,direction,focus,note}] of pictures.entries()){
   const x=30+stride*(index%columns),y=135+900/rows*Math.floor(index/columns);
   const w=stride-20,h=cards?w*3/5:six?316:detail?173:226;
   const c=palette[place.region];
   const ch=image.width*h/w;
   g.drawImage(image,0,(image.height-ch)*focus,image.width,ch,x,y,w,h);
   rect(x,y+h,w,3,c);
   if(cards){
    const top=y+h;
    rect(x,top+3,w,178,'#f7efd9');
    badge(x+26,top+35,number,c,false,11);
    label(names[place.key]??place.name,x+52,top+36,'bold 24px Georgia',ink,'left',w-60);
    label(direction,x+13,top+72,'bold 18px Arial',c,'left',w-23);
    line(x+13,top+94,x+w-13,top+94,1,'#d5c7a5');
    for(const [r,text] of note.entries())label(text,x+13,top+120+26*r,'18px Arial',ink,'left',w-23);
    link(x,y,w,h+181,place.id,modern?'2000s':'1990s');
    continue;
   }
   const titleY=y+h+(detail?17:21);
   badge(x+12,titleY,number,c);
   label(names[place.key]??place.name,x+33,titleY,detail?'bold 18px Arial':'bold 21px Arial',ink,'left',w-33);
   const otherEra=origin&&['david-park','cvs'].includes(place.key);
   const caption=titleY+(detail?20:24);
   label(direction,x,caption,detail?'16.5px Arial':'17.5px Arial',otherEra?'#0b6660':ink,'left',w);
   if(otherEra){
    g.font=detail?'16.5px Arial':'17.5px Arial';
    const end=x+g.measureText(direction).width;
    line(x,caption+10,Math.min(end,x+w),caption+10,1,'#0b6660');
    link(x,y,w,caption-y-10,place.id);
    link(x,caption-10,w,22,place.id,'2000s');
   }else link(x,y,w,h+(detail?47:56),place.id,stories?'1990s':'1980s');
  }
  line(30,1036,1670,1036,1.4,'#b7ac8a');
  label(modern?(origin?'Select a picture to visit in the 2000s. ':'')+'Change decades at Koo Koo Roo or Vallarta to see the earlier storefront.':meals?(origin?'Select a picture to visit. ':'')+'Open the story with Space on foot, I in a car, or Read about on screen.':stories?'Find “history” in Maps. Press Space on foot, I in a car, or tap Read about.':origin?(pictures.some(({place})=>['david-park','cvs'].includes(place.key))?'Select a picture to visit in the 1980s. Underlined captions take you to the 2000s.':'Select a picture to visit in the 1980s. Numbers match the street guide.'):'Read left to right. Numbers match the street guide.',30,1059,'bold 17px Arial',ink);
  label('Galleria 3 scenes  •  Approximate daylight',1670,1059,'italic 17px Georgia',ink,'right');
  return;
 }
 const mx=26,my=133,mw=810,mh=942;
 g.save();g.translate(mx,my);
 const {project}=valleyProjection(mw,mh);
 const markers=sorted.map(({key,point})=>{
  const [u,v]=project(point),[x,y]=offsets[key]??[0,0];
  return [u+x,v+y];
 });
 const frame=paintValleyMap(g,mw,mh,{markers});
 g.restore();
 g.strokeStyle=ink;g.lineWidth=1.7;g.strokeRect(mx,my,mw,mh);
 const minor=(str,point,angle=0,color='#6a6349',halo=paper,font='bold 13px Arial')=>{
  const [x,y]=frame.project(point);
  g.save();g.translate(mx+x,my+y);g.rotate(angle);g.font=font;
  g.textAlign='center';g.textBaseline='middle';g.lineWidth=3.8;g.strokeStyle=halo;g.strokeText(str,0,0);
  g.fillStyle=color;g.fillText(str,0,0);g.restore();
 };
 minor('L.A. River',[33,-946],.11,'#195f76','#e1eddb','italic bold 16px Georgia');
 minor('S E P U L V E D A',[-865,-1310],0,'#395f39','#b7cf96','bold 11.6px Arial');
 minor('B A S I N',[-865,-1210],0,'#395f39','#b7cf96','bold 11.6px Arial');
 const nx=776,ny=1007;
 g.beginPath();g.arc(nx,ny,32,0,Math.PI*2);g.fillStyle=paper;g.fill();g.lineWidth=1.1;g.strokeStyle=ink;g.stroke();
 g.beginPath();g.moveTo(nx,ny-10);g.lineTo(nx-11,ny+18);g.lineTo(nx,ny+12);g.lineTo(nx+11,ny+18);g.closePath();g.fillStyle=ink;g.fill();
 label('N',nx,ny-18,'bold 15px Arial',ink,'center');
 // Both the list and the numbered circles use the same stop numbers.
 const pins=[];
 for(const [column,sections] of groups.entries()){
  const x=855+column*276,w=263;
  const count=entries.filter(o=>sections.includes(o.region)).length;
  const row=Math.min(17.65,(1030-133-43*sections.length)/count);
  let y=133;
  for(const region of sections){
   const c=palette[region],stops=entries.filter(o=>o.region===region).sort((a,b)=>numbers.get(a.key)-numbers.get(b.key));
   rect(x,y,w,34,c);
   label(valleyDistricts[region].toUpperCase(),x+9,y+17,'bold 16px Arial',paper,'left',w-44);
   label(String(stops.length),x+w-13,y+17,'bold 16px Arial',paper,'right');
   y+=38;
   for(const [j,item] of stops.entries()){
    const {key,id,point,name}=item;
    const [a,b]=frame.project(point),[dx,dy]=offsets[key]??[0,0];
    const u=mx+a+dx,v=my+b+dy;
    const i=numbers.get(key);
    pins.push({u,v,a:mx+a,b:my+b,id,c,i,leader:Math.hypot(dx,dy)>12});
    if(j%2===0)rect(x,y,w,row,'#f7efd9');
    badge(x+14,y+row/2,i,c,false,Math.min(8.25,(row-1)/2));
    label(names[key]??name,x+29,y+row/2,'14px Arial',ink,'left',w-34);
    link(x,y,w,row,id);
    y+=row;
   }
   y+=5;
  }
  assert.ok(y<1036,'Directory runs into footer');
 }
 assert.deepEqual(pins.map(p=>p.i).sort((a,b)=>a-b),entries.map((_,i)=>i+1));
 assert.equal(new Set(pins.map(p=>p.id)).size,pins.length);
 for(const {u,v,a,b,c,leader} of pins)if(leader){
  line(u,v,a,b,4,paper);line(u,v,a,b,1.85,c);
  g.fillStyle=c;g.beginPath();g.arc(a,b,2.4,0,2*Math.PI);g.fill();
 }
 for(const [index,{u,v,c,id,i}] of pins.entries()){
  for(const p of pins.slice(0,index))assert.ok(Math.hypot(u-p.u,v-p.v)>25,'Pin overlap '+id+' & '+p.id);
  badge(u,v,i,c,true);link(u-12,v-12,24,24,id);
 }
 line(862,1036,1667,1036,1.4,'#b7ac8a');
 label(origin?'Select a name or number to visit in the 1980s.':'Find these stops in Maps → Valley.',862,1059,'bold 17px Arial',ink);
 label('Condensed game map  •  Distances vary',1667,1059,'italic 17px Georgia',ink,'right');
}
const pdf=new PDFDocument({title:'Galleria 3  •  San Fernando Valley street guide',creator:'Galleria 3',
 subject:'Street map, visitor directory and driving routes from the 1980s to the 2000s',encodingQuality:88,compressionLevel:9});
for(const stops of [null,balboa,east,sepulveda,tour,landmarks,sixStops,histories,storefronts,dining,changes]){
 const pictures=stops&&await loadTour(stops);
 const g=pdf.beginPage(1224,792);
 const heading=stops===changes?'Valley revisited':stops===dining?'Valley favorites':stops===storefronts?'Valley storefronts':stops===histories?'Valley stories':stops===balboa?'North on Balboa':stops===east?'Across the Valley':stops===sepulveda?'South on Sepulveda':'';
 g.scale(.72,.72);
 draw(g,true,pictures,[balboa,east,landmarks,histories].includes(stops),heading);
 pdf.endPage();
}
writeFileSync(prefix+'.pdf',pdf.close());
if(!origin){
 const canvas=createCanvas(width,height);
 draw(canvas.getContext('2d'),false);
 writeFileSync(prefix+'.png',canvas.toBuffer('image/png'));
}
console.info('Printed',entries.length,'stops across',groups.flat().length,'districts.');
