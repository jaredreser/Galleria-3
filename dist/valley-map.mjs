// North-up street guide, drawn from the same geometry you can drive on.
// Positions are plan units. Label widths and hit areas are CSS pixels.
import {valleyBounds,tunnel} from './valley-grid.mjs';
import {surfaceStreets} from './surface-streets-plan.mjs';
import {regionalRoads,riverPoints} from './regional-roads-plan.mjs';
import {freewayDeck,freewayRamps,rampSection,westShift} from './freeway-plan.mjs';
import {venturaCenterZ,sepulvedaCenterX} from './road-grid.mjs';
import {districtBuildings} from './district-plan.mjs';
import {basinTrails,basinCreek,basinLakes,basinDam} from './sepulveda-basin-plan.mjs';
import {plazaOutline} from './financial-plaza-plan.mjs';
import {valleyLots,valleyPoint} from './valley-places-plan.mjs';
import {valleyCollege} from './valley-college-plan.mjs';
import {fashionSquare} from './fashion-square-plan.mjs';
import {vanNuysAirport} from './van-nuys-airport-plan.mjs';
import {genestaPark} from './genesta-park-plan.mjs';
import {losEncinosPark} from './los-encinos-plan.mjs';
import {scatteredHouses} from './scattered-houses-plan.mjs';
import {northRetailSites} from './north-retail-plan.mjs';
import {pondEdge,velodrome,recreationCenter} from './valley-recreation-plan.mjs';

const [w,n,e,s]=valleyBounds,ink='#224a43',paper='#f7f1db',water='#79bac5',green='#b7cf96',brick='#ab3e27';
export const valleyMidpoint=[(w+e)/2,(n+s)/2];
const range=(count,fn)=>Array.from({length:count},(_,i)=>fn(i/(count-1)));
const freeway=range(128,t=>{
 const z=freewayDeck.north+(freewayDeck.south-freewayDeck.north)*t;
 return [westShift(z)+(freewayDeck.west+freewayDeck.east)/2,z];
});
const ramps=freewayRamps.map(r=>range(38,t=>{const {x,z}=rampSection(r,t);return [x,z]}));
const roads=[...surfaceStreets,
 {id:'ventura',points:[[w,venturaCenterZ(w)],[e,venturaCenterZ(e)]],halfWidth:40},
 {id:'sepulveda',points:range(160,t=>[sepulvedaCenterX(n+(s-n)*t),n+(s-n)*t]),halfWidth:38},
 {id:'hayvenhurst',points:[[-1060,195],[-1060,1356]],halfWidth:22}
];
const streetLines=new Map(roads.map(r=>[r.id,r.points]));
streetLines.set('hayvenhurst',[...streetLines.get('hayvenhurst-south')].reverse().concat(streetLines.get('hayvenhurst').slice(1)));
streetLines.set('sherman',[...streetLines.get('sherman-west'),...streetLines.get('sherman-east')]);
// Interpolate along a principal road's increasing or decreasing axis.
// Use its actual polyline when panning past the usual label position.
function station(points,axis,t){
 for(let i=1;i<points.length;i++){
  const a=points[i-1],b=points[i],f=(t-a[axis])/(b[axis]-a[axis]);
  if(f>=0&&f<=1)return [a[0]+f*(b[0]-a[0]),a[1]+f*(b[1]-a[1])];
 }
 return points.at(-1);
}
const ellipse=(x,z,rx,rz)=>range(64,t=>[x+rx*Math.cos(t*2*Math.PI),z+rz*Math.sin(t*2*Math.PI)]);
const garden=range(73,t=>pondEdge(t*2*Math.PI));
const oval=ellipse(velodrome.x,velodrome.z,velodrome.rx*.89,velodrome.rz*.89);
const main=regionalRoads.find(r=>r.id==='us101').points;
const clamp=(x,l,h)=>Math.max(l,Math.min(h,x));
export function valleyProjection(width,height,zoom=1,center=valleyMidpoint){
 const scale=Math.min((width-23)/(e-w),(height-23)/(s-n))*zoom;
 const cx=zoom===1?valleyMidpoint[0]:clamp(center[0],w,e),cz=zoom===1?valleyMidpoint[1]:clamp(center[1],n,s);
 const x=width*.5-scale*cx,y=height*.5-scale*cz;
 return {scale,center:[cx,cz],project:([u,v])=>[x+scale*u,y+scale*v],local:([a,b])=>[(a-x)/scale,(b-y)/scale]};
}
// Derive regional/search bounds from the same pins as Visit. Fixed
// district centers go stale when a street or its landmarks move.
export function fitValleyView(width,height,entries){
 if(!entries.length)return {center:valleyMidpoint,zoom:1};
 const xs=entries.map(o=>o.point[0]),zs=entries.map(o=>o.point[1]);
 const loX=Math.min(...xs),hiX=Math.max(...xs),loZ=Math.min(...zs),hiZ=Math.max(...zs);
 const {scale}=valleyProjection(width,height);
 const zoom=Math.min(2.8,(width-51)/(scale*Math.max(1,hiX-loX)),(height-50)/(scale*Math.max(1,hiZ-loZ)));
 return zoom>1?{zoom,center:[(loX+hiX)/2,(loZ+hiZ)/2]}:{zoom:1,center:valleyMidpoint};
}
export function paintValleyMap(g,width,height,{center,zoom=1,entries=[],active,player,heading=0,markers=[],era='brick'}={}){
 const frame=valleyProjection(width,height,zoom,center);
 const {project:P,scale:k}=frame,small=width<409||height<379,marks=[],taken=[];
 const [left,top]=P([w,n]),[right,bottom]=P([e,s]);
 const fits=(x,y,r=0)=>x>-r&&x<width+r&&y>-r&&y<height+r;
 const font=clamp(Math.min(width,height)*.023,10,15);
 function path(poly,color,fill=false,line=1){
  g.beginPath();for(let i=0;i<poly.length;i++){
   const [x,y]=P(poly[i]);if(i)g.lineTo(x,y);else g.moveTo(x,y);
  }
  if(fill){g.closePath();g.fillStyle=color;g.fill()}
  else{g.lineWidth=line;g.strokeStyle=color;g.stroke()}
 }
 const poly=(points,color)=>path(points,color,true);
 const stroke=(points,color,line)=>path(points,color,false,line);
 function rect(bounds,color){
  const [x,y]=P(bounds);g.fillStyle=color;g.fillRect(x,y,(bounds[2]-bounds[0])*k,(bounds[3]-bounds[1])*k);
 }
 const dot=(x,y,r,color)=>{g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fillStyle=color;g.fill()};
 function text(str,x,y,color,size=font,weight=700,angle=0,halo='#fff8e6'){
  g.save();g.translate(x,y);g.rotate(angle);g.textBaseline='middle';g.textAlign='center';
  g.font=weight+' '+size+'px Arial,sans-serif';g.lineWidth=3.6;g.strokeStyle=halo;
  if(halo)g.strokeText(str,0,0);
  g.fillStyle=color;g.fillText(str,0,0);g.restore();
 }
 g.save();g.fillStyle='#e6e6ce';g.fillRect(0,0,width,height);
 g.lineJoin='round';g.lineCap='round';
 g.save();g.beginPath();g.rect(left,top,right-left,bottom-top);g.clip();
 rect(valleyBounds,paper);
 // Low foothills south of Ventura, followed by the basin and open space.
 for(let i=0;i<4;i++){
  const a=range(60,t=>[w+t*(e-w),715+175*i+245*t+65*Math.cos(t*13+i)+45*Math.sin(t*39-i)]);
  poly([...a,[e,s],[w,s]],['#ede8c4','#e2e4b9','#d4ddad','#c8d7a7'][i]);
 }
 poly([[-1420,-2240],[-319,-2240],[-210,-2070],[-340,-1531],[-460,-869],
  [-1226,-945],[-1320,-1361],[-1420,-1500]],green);
 rect([-1815,-2206,-1455,-1456],green);
 rect([-1815,-2616,-1455,-2271],'#c6d8aa');
 rect(genestaPark.lot,green);rect(losEncinosPark.lot,green);
 for(const {kind,x,z,bounds} of valleyLots){
  if(kind==='range')rect(bounds,green);
  if(kind==='plots'){
   rect(bounds,green);
   for(let j=-1;j<=1;j++)for(const i of [-1,1])rect([x+j*69-25,z+i*58-34,x+j*69+25,z+i*58+34],'#9aad70');
  }else if(kind==='diamond'){
   rect(bounds,green);poly(ellipse(x-7,z,43,47),'#d9aa73');
   poly([[x-39,z],[x-16,z+23],[x+7,z],[x-16,z-23]],'#8ba876');
  }
 }
 const {x:parkX,z:parkZ,courts,fields}=recreationCenter;
 rect([parkX-106,parkZ-305,parkX+106,parkZ+305],green);
 rect([parkX-64,parkZ-264,parkX+40,parkZ-196],'#c3a47e');
 for(const [u,v] of courts)rect([parkX+u-31,parkZ+v-59,parkX+u+31,parkZ+v+59],'#85afab');
 for(const v of fields){
  poly(ellipse(parkX,parkZ+v,78,74),'#8ab173');
  poly(ellipse(parkX,parkZ+v+8,48,51),'#d5af72');
  poly([[0,-27],[38,11],[0,49],[-38,11]].map(([x,z])=>[x+parkX,z+parkZ+v]),'#92b879');
 }
 rect(vanNuysAirport.bounds,'#cbd0bf');
 for(const bounds of valleyCollege.grounds)rect(bounds,'#e4d6b8');
 rect(fashionSquare.bounds,'#e4d6b8');
 for(const site of northRetailSites)rect(site.lot,'#e4d6b8');
 for(const o of valleyLots)if(o.h>0&&o.kind!=='range'&&!(o.earlyOnly&&era==='modern')){
  if(o.kind==='financial')poly(plazaOutline.map(p=>valleyPoint(o,...p)),'#c6ac8a');
  else rect(o.bounds,o.name?'#c6ac8a':'#e5d6ba');
 }
 for(const house of scatteredHouses)rect(house.bounds,'#d8ccac');
 for(const b of districtBuildings)if(b.bounds)rect(b.bounds,'#cab796');
 for(const b of vanNuysAirport.buildings)rect(b.bounds,'#a5a89b');
 for(const site of northRetailSites)rect(site.building,'#cab693');
 for(const site of [valleyCollege,fashionSquare])for(const q of site.mapSurfaces)poly(q.outline,q.color);
 rect([32,-31,431,502],'#b8774b');
 poly(garden,water);
 stroke(oval,'#848f75',Math.max(2,28*k));stroke(oval,'#f8efd5',Math.max(1,17*k));
 stroke(basinCreek.points,water,Math.max(1,16*k));
 for(const trail of basinTrails)stroke(trail.points,'#f0ebd6',Math.max(.9,trail.width*k));
 for(const lake of basinLakes){poly(lake.outline,water);for(const island of lake.islands)poly(island,green)}
 poly(losEncinosPark.pond.bankOutline.map(p=>losEncinosPark.point(...p)),water);
 rect(basinDam.bounds,'#a7b299');
 stroke(riverPoints,'#a9c6bd',Math.max(4,75*k));stroke(riverPoints,'#549db6',Math.max(1.8,30*k));
 for(const major of [false,true]){
  const list=roads.filter(r=>(r.halfWidth>=22)===major);
  for(const edge of [true,false])for(const road of list){
   const size=Math.max(major?4.1:1.9,k*road.halfWidth*1.72);
   stroke(road.points,edge?major?'#c79e60':'#d8d0b4':major?'#ffdc84':'#fffdf1',size+(edge?1.6:0));
  }
 }
 g.setLineDash([3,2]);stroke([[tunnel.west,tunnel.z],[tunnel.east,tunnel.z]],'#af844b',Math.max(2.3,k*24));g.setLineDash([]);
 poly(vanNuysAirport.runwayOutline,'#768783');
 const [rx,rz,ru,rv]=vanNuysAirport.runway.bounds;
 g.setLineDash([4,3]);stroke([[(rx+ru)/2,rz],[(rx+ru)/2,rv]],'#faf7dc',1);g.setLineDash([]);
 for(const edge of [true,false]){
  for(const r of [...ramps,...regionalRoads.filter(r=>r.kind!=='freeway').map(r=>r.points)])
   stroke(r,edge?'#67786d':'#f2c279',Math.max(2,22*k)+(edge?1.1:0));
  for(const a of [main,freeway])stroke(a,edge?'#61726c':'#e99361',Math.max(5.7,78*k)+(edge?1.6:0));
 }
 for(const a of [main,freeway])stroke(a,'#fff1c5',Math.max(.9,k*8));
 g.restore();g.strokeStyle='#9aa084';g.lineWidth=1;g.strokeRect(left,top,right-left,bottom-top);
 const reserve=(x,y,a,b)=>taken.push([x-a/2,y-b/2,x+a/2,y+b/2]);
 const clear=(x,y,a,b)=>x-a/2>3&&x+a/2<width-3&&y-b/2>3&&y+b/2<height-3&&
  !taken.some(r=>r[0]<x+a/2&&r[2]>x-a/2&&r[1]<y+b/2&&r[3]>y-b/2);
 const inside=entries.map(o=>({...o,xy:P(o.point)})).filter(({xy})=>fits(...xy,5));
 const selected=inside.find(e=>e.key===active);
 const fullLabels=zoom>1.36||width>790;
 // Allow the printed guide to reserve its numbered circles too.
 for(const [x,y] of markers)reserve(x,y,26,26);
 // Make room for the north arrow, player and pins before placing names.
 reserve(15,26,20,37);
 if(player)reserve(...P(player),20,21);
 for(const o of inside)if(o.featured||fullLabels||o===selected)reserve(...o.xy,11,11);
 function street(name,id,anchor,axis=0){
  const points=streetLines.get(id),a=points[0][axis],b=points.at(-1)[axis];
  const fs=font*(small?1:1.015);
  g.font='700 '+fs+'px Arial';const len=g.measureText(name).width+7,h=fs+3;
  const gap=len/(2*k),lo=Math.max(frame.local([6,6])[axis]+gap,Math.min(a,b)+gap*.79);
  const hi=Math.min(frame.local([width-6,height-6])[axis]-gap,Math.max(a,b)-gap*.79);
  if(hi<lo)return;
  const target=clamp(anchor,lo,hi);
  // Slide around other names and stops. Never slide past a terminus or
  // carry the southern Hayvenhurst label across the recreation area.
  for(let i=0;i<35;i++){
   const t=target+Math.ceil(i/2)*(i%2?1:-1)*h*.81/k;
   if(t<lo||t>hi)continue;
   const [x,y]=P(station(points,axis,t));
   if(!fits(x,y))continue;
   const p=station(points,axis,Math.max(Math.min(a,b),t-gap)),q=station(points,axis,Math.min(Math.max(a,b),t+gap));
   const angle=axis?Math.atan2(p[1]-q[1],p[0]-q[0]):Math.atan2(q[1]-p[1],q[0]-p[0]);
   const c=Math.abs(Math.cos(angle)),d=Math.abs(Math.sin(angle)),l=c*len+d*h,r=c*h+d*len;
   if(!clear(x,y,l,r))continue;
   text(name,x,y,'#54452e',fs,700,angle,'#fff2ca');reserve(x,y,l,r);return;
  }
 }
 street('Balboa','balboa',-970,1);
 street('Hayvenhurst','hayvenhurst',-259,1);
 street('Sepulveda','sepulveda',-1771,1);
 street('Van Nuys','van-nuys',-1105,1);
 street('Sherman Way','sherman',811);street('Victory','victory',-818);
 street('Burbank','burbank',965);street('Ventura','ventura',-333);
 if(height>444||zoom>1.2)street('Hayvenhurst','hayvenhurst-north',-2477,1);
 function shield(num,pos){
  const [x,y]=P(pos),a=font*1.1;if(!clear(x,y,a*2+3,21))return;
  g.save();g.translate(x,y);g.beginPath();g.moveTo(-a,-7.5);g.lineTo(a,-7.5);
  g.quadraticCurveTo(a,7,0,10);g.quadraticCurveTo(-a,7,-a,-7.5);
  g.fillStyle=num===405?'#2e526d':'#faf7e9';g.fill();g.lineWidth=1.23;g.strokeStyle=num===405?'#fcf6e0':ink;g.stroke();
  if(num===405){g.fillStyle='#b14738';g.fillRect(-a,-7.6,2*a,3.5)}g.restore();
  text(num+'',x,y+1,num===405?'#fff':ink,font*.81,800,0,null);reserve(x,y,a*2+3,22);
 }
 shield(405,[westShift(-1664)-142,-1664]);shield(101,station(main,0,1060));
 if(zoom>1.4){
  shield(405,[westShift(-1030)-142,-1030]);shield(101,station(main,0,-1130));
 }
 function marker(o,highlight){
  const {xy:[x,y],label,featured}=o,r=highlight?7:featured?4.65:zoom>1.4?4.2:3.25;
  const color=highlight?'#a12c18':featured?brick:'#53614b';
  if(!highlight&&!featured&&!fullLabels){
   if(!clear(x,y,8,8))return;
   reserve(x,y,8,8);
  }
  if(highlight)dot(x,y,r+5,'#b7462644');
  dot(x,y,r+1.36,'#fffbeb');dot(x,y,r,color);
  if(featured||highlight)dot(x,y,1.46,'#fff4cf');
  const hit={id:o.key,x,y,r:r+7};marks.push(hit);
  if(!(highlight||featured||fullLabels))return;
  const fs=highlight?font+1:featured?font:font*.92;
  g.font='bold '+fs+'px Arial';const length=g.measureText(label).width+7,h=fs+4;
  const margin=player&&Math.hypot(x-P(player)[0],y-P(player)[1])<15?14:r+2;
  const dx=length/2+margin,dy=h/2+margin,dir=x>width*.62?-1:1;
  let place;
  for(const [a,b] of [[dx*dir,0],[-dx*dir,0],[0,-dy],[0,dy],[dx*dir,-dy],[-dx*dir,dy],[dx*dir,dy],[-dx*dir,-dy]]){
   if(clear(x+a,y+b,length,h+1)){place=[x+a,y+b];break}
  }
  if(!place&&highlight)place=[clamp(x,4+length*.5,width-length*.5-4),y>height/2?y-dy:y+dy];
  if(place){
   const [a,b]=place;reserve(a,b,length,h+1);
   if(highlight){g.fillStyle=brick;g.fillRect(a-length/2,b-h/2,length,h)}
   text(label,a,b+.4,highlight?'#fff9e7':featured?ink:'#4c574b',fs,700,0,highlight?null:'#fff8e6');
   hit.box=[a-length/2,b-h/2,a+length/2,b+h/2];
  }
 }
 for(const featured of [true,false])for(const o of inside)if(o!==selected&&o.featured===featured)marker(o,false);
 if(selected)marker(selected,true);
 if(player){
  const [x,y]=P(player);g.save();g.translate(x,y);g.rotate(heading);
  g.beginPath();g.moveTo(0,-12);g.lineTo(7,7);g.lineTo(0,4);g.lineTo(-7,7);g.closePath();g.strokeStyle='#fff';g.lineWidth=3;g.stroke();g.fillStyle='#15569b';g.fill();g.restore();
 }
 g.restore();
 return {...frame,marks};
}
export function valleyHit(marks,x,y){
 let closest,d=Infinity;
 for(const m of marks){
  if(m.box&&x>=m.box[0]&&x<=m.box[2]&&y>=m.box[1]&&y<=m.box[3])return m.id;
  const r=Math.hypot(x-m.x,y-m.y);
  if(r<m.r&&r<d){closest=m.id;d=r}
 }
 return closest;
}
