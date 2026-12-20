import * as T from './vendor/three.module.min.js';
import {fasciaOffset} from './fashion-square-plan.mjs';
import {drawWestfield} from './fashion-square-wordmark.mjs';
import {path,type,oval} from './valley-signs.mjs';

// Keep all three decades, eight window backdrops and the tiled floor on one
// shared canvas. No image loads or typeface downloads during a drive.
const W=2048,row=59,decor=21*row,H=decor+512;
export const anchorNames=['The Broadway','Bullock’s','bloomingdale’s','macy’s'];
const centerNames=['Open Square','Enclosed Square','Westfield'];
const papers=['#253444','#f5ede0','#633d3a','#efe5d3','#f3e5cf','#33302c','#304539','#782734'];
const inks=['#fff4de','#432421','#fffadf','#242624','#18394b','#f1dec2','#f8e6b6','#fffbea'];
const themes={
 'Gap':['#142540','#ffffff','G A P','500','Georgia,serif'],
 'GapKids':['#1a3054','#fffdf4','G A P  K I D S','500','Georgia,serif'],
 'Foot Locker':['#12151b','#ee3227','Foot Locker','italic 900','Arial'],
 'SEPHORA':['#141312','#ffffff','S E P H O R A','500','Arial'],
 'American Eagle':['#304767','#fff7dd','AMERICAN EAGLE','700'],
 'Disney Store':['#eddccb','#a90b1a','Disney Store','italic 900'],
 'Apple':['#b4b5b5','#ffffff','Apple','500','Arial'],
 'I. MAGNIN':['#eae4da','#202524','I. MAGNIN & CO.','500','Arial'],
 'Sam Goody':['#262935','#fff0a6','SAM  GOODY','italic 900','Arial'],
 'Zales':['#211f25','#fff6ee','Z A L E S','500'],
 'Benetton':['#078960','#ffffff','UNITED COLORS OF BENETTON','700','Arial'],
 'Cinnabon':['#214367','#fffed7','CINNABON','italic 700'],
 'Panda Express':['#b60920','#fffdeb','PANDA EXPRESS','900','Arial'],
 'Hot Dog on a Stick':['#ebc027','#cc1d11','HOT DOG ON A STICK','900','Arial'],
 'Sbarro':['#126049','#f9efd6','S B A R R O','900','Arial'],
 'Orange Julius':['#de6024','#fffdeb','Orange Julius','900','Arial'],
 'Bath & Body Works':['#205895','#fff5e5','Bath & Body Works','700','Arial'],
 'Victoria’s Secret':['#241e20','#ffe6d1','V I C T O R I A ’ S   S E C R E T','500'],
 'ALDO':['#f7f5ef','#111111','A L D O','800','Arial'],
 'The Limited':['#2c2123','#fff5dd','T H E   L I M I T E D','400','Arial']
};
const star=(g,x,y,r,fill)=>{
 path(g,Array.from({length:10},(_,i)=>{const a=(i/5-.5)*Math.PI,k=i%2?.405:1;return [x+k*r*Math.cos(a),y+k*r*Math.sin(a)]}),fill);
};
function identity(g,t){
 g.save();
 if(t==='Open Square'){
  type(g,'FASHION SQUARE',256,25,46,464,'#2d2621','italic 700','Georgia,serif');
  g.fillStyle='#2d2621';g.fillRect(23,43,463,2);
  type(g,'SHERMAN OAKS',412,51,11,131,'#2d2621','italic 900');
 }else if(t==='Enclosed Square'){
  // The 1991 floral lozenge appears above the text on the building.
  type(g,'F A S H I O N   S Q U A R E',256,22,39,422,'#202831','700','Georgia,serif');
  type(g,'S H E R M A N   O A K S',256,47,17,280,'#574239','700','Georgia,serif');
 }else if(t==='Westfield'){
  drawWestfield(g);
 }else if(t==='macy’s'){
  star(g,128,29,25,'#db2027');type(g,t,269,25,56,227,'#1d1f22','500','Arial');
 }else if(t==='bloomingdale’s'){
  type(g,t,256,28,52,452,'#17171a','500','Arial');
 }else if(t==='The Broadway'){
  type(g,t,256,29,53,390,'#292721','700','Georgia,serif');
 }else if(t==='Bullock’s'){
  type(g,t,256,28,54,287,'#263031','italic 700','Georgia,serif');
 }else if(t.endsWith('Guide')){
  // Mount the directory facing the approaching visitor. The short T
  // on the diagram always points toward the parking bridge in world space.
  const top=t==='North Guide';
  g.fillStyle='#ebe0cd';g.fillRect(0,0,512,row);
  g.fillStyle='#234347';g.fillRect(126,9,74,40);g.fillRect(372,9,77,40);
  for(let i=0;i<16;i++)for(const y of [11,34]){
   g.fillStyle=i%2?'#b87552':'#995034';g.fillRect(203+i*10.5,y,8.75,11);
  }
  g.fillStyle='#c79645';g.fillRect(278,top?2:37,31,19);
  for(const x of [220,341])type(g,'↗',x,28,12,17,'#243a39');
  type(g,'LEVEL',64,15,12,71,'#154343');
  type(g,'01',64,36,27,47,'#154343');
  type(g,top?'EAST':'WEST',163,30,14,54,'#fffef6');
  type(g,top?'WEST':'EAST',410,30,14,54,'#fffef6');
  oval(g,293,top?40:16,4.2,4.2,'#133c42','#fffcec',1.2);
 }else if(t==='rooftop'){
  type(g,'B U L L O C K ’ S',256,31,46,445,'#fff4de','700','Georgia,serif');
 }else if(t==='diamond'){
  path(g,[[256,2],[284,30],[256,58],[228,30]],'#273332');
  for(let i=0;i<8;i++){
   g.save();g.translate(256,30);g.rotate(i*Math.PI/4);
   oval(g,0,-11,2.3,8,'#d8c59e');g.restore();
  }
  oval(g,256,30,3.7,3.7,'#fff6dc');
 }else{
  const ink='#fff6df';g.fillStyle='#244441';g.fillRect(0,0,512,60);
  type(g,t,256,31,37,448,ink,'700');
 }
 g.restore();
}

function tenant(g,t,i){
 const [paper,ink,label,weight='600',font='Georgia,serif']=themes[t]??[papers[i%8],inks[i%8],t];
 g.fillStyle=paper;g.fillRect(0,0,512,row);
 if(t==='Apple'){
  path(g,[[269,21],[255,10,235,19,242,34],[252,53,252,37,263,44],[269,46,274,40,275,35],[266,32,266,25,272,22]],ink);
  path(g,[[255,16],[256,10,259,7,265,7],[264,15,258,17,255,16]],ink);
 }else{
  if(t==='Foot Locker'){
   for(let a=0;a<5;a++)for(const k of [12,459]){
    g.fillStyle='#fff';g.fillRect(k+a*9,5,4,50);
   }
  }
  type(g,label,256,31,label.length>22?31:39,label.length<6?196:label.length<11?303:430,ink,weight,font);
 }
}
const fabric=['#b35040','#efd49d','#557c91','#523747','#fff8de','#294641','#daa45c','#9f7670'];
// Detailed stock sits behind the low-relief displays. Painted shadows,
// recessed walls and the real glass are separate so parallax survives.
function display(g,k){
 const food=k>=6;
 const fill=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
 fill(0,0,384,256,food?'#251e1d':k===2?'#442f3d':'#75513e');
 const pick=(i,j=0)=>fabric[(i*5+j*3+k)%8];
 for(let i=0;i<4;i++){
  const x=i*96;
  fill(x,0,94,256,'#382c2a');
  fill(x+3,17,89,221,k===2?'#c49087':k===0?'#a57154':'#795c4d');
  fill(x+15,5,65,4,'#fff6cc');
  if(food){
   fill(x+3,19,89,92,i%2?'#a64234':'#203432');
   for(let j=0;j<3;j++){
    fill(x+9,25+j*9,47+(j*21+i*5)%28,3,'#ffe9c4');
    fill(x+74,25+j*9,9,3,'#fff4df');
   }
   oval(g,x+48,78,33,20,'#f9e9c3');
   for(let j=0;j<22;j++)oval(g,x+30+37*Math.sin(j*26)*.5+16,68+j,7,3,['#b14628','#e8943a','#eac780','#64712c'][(i+k+j*j)%4]);
   fill(x+4,117,87,98,'#bdab96');
   fill(x+12,129,72,45,'#584d41');
   for(let j=0;j<4;j++)fill(x+14+j*18,160,11,9,'#282028');
   continue;
  }
  for(let j=0;j<4;j++){
   const y=66+j*54;
   fill(x+3,y,90,6,'#38221d');fill(x+3,y-1,90,3,'#e2b881');
   if(k===1)for(let l=0;l<2;l++){
    const a=x+6+l*42;
    path(g,[[a,y-20],[a+9,y-26],[a+22,y-14],[a+36,y-11],[a+39,y-4],[a,y-4]],pick(i+l,j));
    fill(a,y-6,39,4,'#fffce6');fill(a+12,y-16,8,2,'#ffe5cd');
   }else if(k===5){
    path(g,[[x+24,y-39],[x+69,y-39],[x+60,y-6],[x+34,y-6]],'#30262a');
    path(g,[[x+30,y-39],[x+47,y+8,x+62,y-39]],null,'#ffd773',2,false);oval(g,x+46,y-15,3,4,'#efd795');
   }else if(k===0||k===4){
    for(let l=0;l<4;l++)for(let a=0;a<2;a++)fill(x+8+a*42,y-9-l*10,35,8,pick(i+j+a,l));
   }else for(let l=0;l<9;l++){
    const a=x+8+9*l,h=24+((i+j*3+l*17)%17);
    fill(a,y-2-h,7,h,pick(l*l+i,j));fill(a+1,y-h+3,5,2,'#fff4d7');
    if(k===2)fill(a+1,y-8-h,5,7,'#f8db98');
   }
  }
 }
 fill(0,238,384,18,'#604636');
}
function tile(g){
 g.fillStyle='#bc836b';g.fillRect(0,0,512,512);
 for(let i=0;i<32;i++)for(let j=0;j<32;j++){
  g.fillStyle=['#a67865','#ac7d6e','#a27561','#af7968','#ad7868'][(i*i+j*17+i*j)%5];g.fillRect(i*16,j*16,15,15);
 }
 for(let i=-1;i<=2;i++)for(let j=-1;j<=2;j++){
  const a=i*256,b=j*256;
  for(const s of [-1,1])path(g,[[a,b],[a+256,b+256*s]],null,'#e2d4bf',17,false);
  path(g,[[a-16,b],[a,b-16],[a+16,b],[a,b+16]],'#853f35');
  path(g,[[a+112,b+128],[a+128,b+112],[a+144,b+128],[a+128,b+144]],'#853f35');
 }
}

export function fashionArt(site,{canvasMap,add,at,material}){
 const names=[...new Set(site.storefronts.flatMap(s=>Object.values(s.names)))];
 const identities=[...anchorNames,...centerNames,'rooftop','diamond','FOOD COURT','PARKING  ›','FASHION SQUARE','DINING TERRACE','‹  ESCALATORS  ›','FOOD COURT   ↑   LEVEL 2','North Guide','South Guide'];
 const index=[...names,...identities];
 if(index.length>4*decor/row)throw Error('Fashion Square sign sheet is full');
 const cell=i=>[i%4*512,Math.floor(i/4)*row,512,row];
 const caseCell=i=>[512+(i%4)*384,decor+Math.floor(i/4)*256,384,256];
 const atlas=canvasMap(W,H,g=>{
  const inCell=([x,y,w,h],paint)=>{
   g.save();g.beginPath();g.rect(x,y,w,h);g.clip();g.translate(x,y);paint();g.restore();
  };
  index.forEach((t,i)=>inCell(cell(i),()=>i<names.length?tenant(g,t,i):identity(g,t)));
  for(let k=0;k<8;k++)inCell(caseCell(k),()=>display(g,k));
  inCell([0,decor,512,512],()=>tile(g));
 });
 atlas.userData.driveOrder=2;
 atlas.name='Fashion Square · three decades of signs, merchandise and tile';
 const lettering=new T.MeshBasicMaterial({name:'Fashion Square shop lettering',map:atlas,toneMapped:false,alphaTest:.38});
 const windows=material('Fashion Square display shelves',0xfff4e9,{map:atlas,roughness:.8,emissiveMap:atlas,emissive:0xffe2bf,emissiveIntensity:.32});
 const flooring=material('Fashion Square diamond pavers',0xfff5e9,{map:atlas,roughness:.51});
 flooring.userData.worldDamageSupportSurface=true;
 const up=new T.Vector3(0,1,0);
 function plane([x,y,w,h],p,height,width,tall,n,m,fracX=1,fracY=1,curved=false){
  const g=new T.PlaneGeometry(width,tall,curved?16:1),uv=g.attributes.uv;
  if(curved){
   const pos=g.attributes.position;
   for(let i=0;i<pos.count;i++)pos.setZ(i,fasciaOffset(pos.getX(i)));
   g.computeVertexNormals();
  }
  for(let i=0;i<uv.count;i++)uv.setXY(i,(x+2+uv.getX(i)*(w-4)*fracX)/W,1-(y+2+(1-uv.getY(i))*(h-4)*fracY)/H);
  if(!n)g.rotateX(-Math.PI/2);
  add(g,m,at(p,height),n?new T.Quaternion().setFromAxisAngle(up,Math.atan2(n[0],n[1])):undefined);
  g.dispose();
 }
 function title(name,p,y,w,h,n,curved=false){
  const i=index.indexOf(name);
  if(i<0)throw Error('Missing Fashion Square artwork '+name);
  const bounds=cell(i);
  // Crop unused canvas at the sides for square emblems and condensed type.
  const width=name==='diamond'?64:name==='Westfield'?392:name==='macy’s'?327:name==='Bullock’s'?340:512;
  bounds[0]+=(512-width)/2;bounds[2]=width;
  plane(bounds,p,y,w,h,n,lettering,1,1,curved);
 }
 function tileFloor(bounds,y){
  // Clip the last course at every boundary. Keep the pattern in phase
  // between bridges, landings and the two inner edges of the balconies.
  const span=8/.31;
  const [w,n,e,s]=bounds;
  for(let x=site.origin[0]+Math.floor((w-site.origin[0])/span)*span;x<e-.001;x+=span)
   for(let z=site.origin[1]+Math.floor((n-site.origin[1])/span)*span;z<s-.001;z+=span){
    const l=Math.max(x,w),r=Math.min(e,x+span),a=Math.max(z,n),b=Math.min(s,z+span);
    plane([(l-x)/span*508,decor+(a-z)/span*508,512,512],[(l+r)/2,(a+b)/2],y,(r-l)*.31,(b-a)*.31,null,flooring,(r-l)/span,(b-a)/span);
   }
 }
 return {title,tileFloor,stock:(k,p,y,w,h,n)=>plane(caseCell(k),p,y,w,h,n,windows)};
}
