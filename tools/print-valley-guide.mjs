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
const groups=[[1,4,6],[5,2,3]];
// The tour runs clockwise. Its numbered pictures refer to the printed map,
// so they remain useful when a paper copy is folded to the reverse side.
// Keep the printed numbers from the first 90-stop film. File new stops
// with their neighbours in the index, with numbers in order of addition.
const original=entries.slice(0,90);
const sorted=[...groups.flat().flatMap(region=>original.filter(e=>e.region===region)),...entries.slice(90)];
const numbers=new Map(sorted.map((o,i)=>[o.key,i+1]));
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
 ['great-wall','Follow six scenes of history behind the gym.'],
 ['circus-liquor','Head east past Iceland to see the neon clown.'],
 ['in-n-out','Enter by the yellow arrow across from the Hamlet.'],
 ['baxter-northup','Walk in and turn right to see the guitars.'],
 ['valley-inn','Look west of the 405 for the red canopy.'],
 ['encino-place','Watch the carousel under the lights by IHOP.'],
 ['corbin-bowl','Find four round signs spelling BOWL on Balboa.']
];
const fiveStops=[
 ['valley-presbyterian','Look for the name above the patient drop-off on Sepulveda.',.42],
 ['iceland','See the mint letters and four painted skaters from Van Nuys Boulevard.'],
 ['cvs','Return to Ventura and Hayvenhurst in the 2000s for CVS.'],
 ['comic-kid','Head north from Victory. Find the yellow letters on the right.'],
 ['family-fun-arcade','At the north end of Balboa, try an orange RUSH cabinet.']
];
async function loadTour(stops){
 assert.equal(new Set(stops.map(([key])=>key)).size,stops.length);
 return Promise.all(stops.map(async([key,direction,focus=.5])=>{
  const number=numbers.get(key);
  assert(number,'Unlisted tour stop '+key);
  const place=sorted[number-1],path=valleyStillPath(place.id,'brick','day');
  const image=await loadImage(readFileSync(new URL('../dist/'+path,import.meta.url)));
  assert.equal(image.width/image.height,5/3);
  return {place,direction,focus,image,number};
 }));
}
const names={
 'ventura-restaurants':'Ventura · IHOP & McDonald’s',
 'gymnastics-building':'Gymnastics Building',
 'sherman-muffler':'Sherman Way Muffler Shop',
 'sherman-tunnel':'Sherman Way Runway Tunnel',
 'interchange-overlook':'101 / 405 Interchange',
 'wendys':'Wendy’s'
};
// Keep the actual lot visible at the end of a short leader in clusters.
const offsets={
 'family-fun-arcade':[-3,-4],
 'cvs':[7,-3],
 'ventura-van-nuys':[1,-2],
 'great-wall':[3,5],
 'pollard-chevrolet':[5,4],
 'pacific-telephone':[0,3],
 'firestone':[0,-3],
 'law-dogs':[1,-1],
 'st-mary':[0,-1],
 'sherman-theatre':[0,5],
 'la-frite':[3,-5],
 'mels-drive-in':[1,1],
 'sherman-oaks-newsstand':[-1,2],
 'fire-station-88':[0,1],
 'twenty-video':[-6,-2],
 'blockbuster-video':[-1,2],
 'mulberry-pizza':[-3,-4],
 'encino-car-wash':[6,-7],
 'ventura-restaurants':[-6,7],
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
function draw(g,pdf,pictures,detail=false){
 const rect=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
 const line=(x,y,X,Y,size,c)=>{
  g.strokeStyle=c;g.lineWidth=size;g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke();
 };
 const label=(str,x,y,font,c,align='left',room=width)=>{
  g.save();g.textBaseline='middle';g.textAlign=align;g.font=font;g.fillStyle=c;
  assert.ok(g.measureText(str).width<room+2,'Label too long: '+str);
  g.fillText(str,x,y);g.restore();
 };
 const badge=(x,y,i,c,map=false)=>{
  g.beginPath();g.arc(x,y,map?11.6:7.95,0,2*Math.PI);g.fillStyle=c;g.fill();
  if(map){g.strokeStyle=paper;g.lineWidth=1.6;g.stroke()}
  label(String(i),x,y+.45,map?'bold 14px Arial':'bold 11.6px Arial','#fffef5','center');
 };
 const link=(x,y,w,h,id)=>{
  if(origin&&pdf)g.annotateLinkUrl(x,y,x+w,y+h,origin.href+'?finish=1980s#'+id);
 };
 rect(0,0,width,height,paper);
 rect(0,0,width,103,ink);
 for(const [i,c] of ['#e26533','#f5a43a',gold].entries())rect(0,103+4*i,width,4,c);
 g.fillStyle='#f69a45';paintGalleriaHeritageMark(g,32,19,65);
 label('S H E R M A N   O A K S',117,31,'bold 17px Arial',gold);
 label('GALLERIA 3',115,65,'bold 39px Arial',paper);
 line(372,19,372,85,1,'#81a890');
 const five=pictures?.length===5;
 label(five?'Balboa & beyond':detail?'Valley landmarks':pictures?'Around the Valley':'San Fernando Valley',406,52,'italic bold 66px Georgia',paper,'left',740);
 label(five?'1980s   /   LOCAL STOPS':detail?'1980s   /   CLOSE UP':pictures?'1980s   /   ROAD TRIP':'1980s   /   STREET GUIDE',1666,35,'bold 26px Arial',gold,'right');
 label((pictures?pictures.length:entries.length)+' STOPS    •    LOS ANGELES, CA',1666,70,'bold 18px Arial',paper,'right');
 horizon(g);
 if(pictures){
  const rows=detail?4:3;
  assert.equal(pictures.length,five?5:4*rows);
  for(const [index,{place,number,image,direction,focus}] of pictures.entries()){
   const columns=five?(index<2?2:3):4,stride=1660/columns;
   const column=five&&index>=2?index-2:index%columns;
   const x=30+stride*column,y=five?(index<2?135:626):135+900/rows*Math.floor(index/columns);
   const w=stride-20,h=five?(index<2?411:320):detail?173:226;
   const c=palette[place.region];
   const ch=image.width*h/w;
   g.drawImage(image,0,(image.height-ch)*focus,image.width,ch,x,y,w,h);
   rect(x,y+h,w,3,c);
   const titleY=y+h+(detail?17:21);
   badge(x+12,titleY,number,c);
   label(names[place.key]??place.name,x+33,titleY,detail?'bold 18px Arial':'bold 21px Arial',ink,'left',w-33);
   label(direction,x,titleY+(detail?20:24),detail?'16.5px Arial':'17.5px Arial',ink,'left',w);
   link(x,y,w,h+(detail?47:56),place.id);
  }
  line(30,1036,1670,1036,1.4,'#b7ac8a');
  label(origin?'Select a picture to visit. Numbers match the street guide.':'Read left to right. Numbers match the street guide.',30,1059,'bold 17px Arial',ink);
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
  const x=862+column*415,w=390;
  let y=133;
  for(const region of sections){
   const c=palette[region],stops=entries.filter(o=>o.region===region);
   rect(x,y,w,34,c);
   label(valleyDistricts[region].toUpperCase(),x+12,y+17,'bold 18px Arial',paper);
   label(String(stops.length),x+w-13,y+17,'bold 16px Arial',paper,'right');
   y+=38;
   for(const [j,item] of stops.entries()){
    const {key,id,point,name}=item;
    const [a,b]=frame.project(point),[dx,dy]=offsets[key]??[0,0];
    const u=mx+a+dx,v=my+b+dy;
    const i=numbers.get(key);
    pins.push({u,v,a:mx+a,b:my+b,id,c,i,leader:Math.hypot(dx,dy)>12});
    const row=column===0?16:16.70;
    if(j%2===0)rect(x,y,w,row,'#f7efd9');
    badge(x+17,y+row/2,i,c);
    label(names[key]??name,x+38,y+row/2,'15.3px Arial',ink,'left',w-41);
    link(x,y,w,row,id);
    y+=row;
   }
   y+=5;
  }
  assert.ok(y<1046,'Directory runs into footer');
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
 subject:'1980s map, visitor directory and road trip',encodingQuality:88,compressionLevel:9});
for(const stops of [null,tour,landmarks,fiveStops]){
 const pictures=stops&&await loadTour(stops);
 const g=pdf.beginPage(1224,792);
 g.scale(.72,.72);draw(g,true,pictures,stops===landmarks);pdf.endPage();
}
writeFileSync(prefix+'.pdf',pdf.close());
if(!origin){
 const canvas=createCanvas(width,height);
 draw(canvas.getContext('2d'),false);
 writeFileSync(prefix+'.png',canvas.toBuffer('image/png'));
}
console.info('Printed',entries.length,'stops across',groups.flat().length,'districts.');
