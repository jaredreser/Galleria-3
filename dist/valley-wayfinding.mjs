// Direction signs on the four drivable connectors. In this part of the
// Valley, US 101 North runs west toward Ventura. At each split, the right
// panel points to the only connecting lane modeled in the game.
import {regionalRoads} from './regional-roads-plan.mjs';
import {freewayDeck,freewayDeckHeight,westShift} from './freeway-plan.mjs';
import {regionalAccessRoads} from './regional-access-plan.mjs';
import {valleyBounds} from './valley-grid.mjs';
import {sepulvedaCenterX,venturaCenterZ} from './road-grid.mjs';
import {hedge,palm,shadeTree} from './valley-fixtures.mjs';

const silver=0xb8bab5,steel=0x7c8380;
const destinations={
 ventura:['101','NORTH','Ventura'],
 la:['101','SOUTH','Los Angeles'],
 sacramento:['405','NORTH','Sacramento'],
 santaMonica:['405','SOUTH','Santa Monica']
};
// The route shield and destination are identical on both signs. Keep
// them at full resolution, giving the two arrows their own narrow strip.
function panel(k,id,turn,u,z,y,width,h){
 const [route,dir,town]=destinations[id],interstate=route==='405';
 function paint(g){
  const paper='#fffdec';
  g.fillStyle='#086646';g.fillRect(0,0,256,64);
  g.lineWidth=1.56;g.strokeStyle=paper;g.strokeRect(7,7,242,50);
  function text(label,x,y,size,width,ink=paper){
   g.save();g.translate(x,y);g.fillStyle=ink;g.textAlign='center';g.textBaseline='middle';
   g.font='700 '+size+'px Arial, sans-serif';
   g.scale(Math.min(1.07,width/Math.max(g.measureText(label).width,1)),1);
   g.fillText(label,0,0);g.restore();
  }
  // The US and Interstate shields have different crowns.
  g.fillStyle=paper;g.beginPath();
  if(interstate){
   g.moveTo(13,16);g.quadraticCurveTo(23,20,34,13);
   g.quadraticCurveTo(44,20,55,16);g.quadraticCurveTo(55,44,34,52);
   g.quadraticCurveTo(13,44,13,16);g.fill();
   g.save();g.clip();g.fillStyle='#23538f';g.fillRect(14,24,40,25);
   g.fillStyle='#b14532';g.fillRect(14,13,40,9);g.restore();
   text(route,34,34,17,36);
  }else{
   g.moveTo(13,19);g.lineTo(19,13);g.quadraticCurveTo(26,17,34,12);
   g.quadraticCurveTo(41,17,49,13);g.lineTo(55,19);
   g.bezierCurveTo(46,28,68,42,34,51);g.bezierCurveTo(0,42,22,28,13,19);g.fill();
   text(route,34,32,19,39,'#162c2a');
  }
  text(dir,134,19,13,89);text(town,134,40,24,148);
  g.save();g.translate(227,33);if(turn)g.rotate(-Math.PI*.75);
  g.fillStyle=paper;g.beginPath();
  for(const [i,[x,y]] of [[-3,-11],[3,-11],[3,1],[10,1],[0,12],[-10,1],[-3,1]].entries()){
   if(i===0)g.moveTo(x,y);else g.lineTo(x,y);
  }
  g.closePath();g.fill();g.restore();
 }
 const name=k.art.tile('guide-'+id,g=>{g.scale(256/216,1);paint(g)},216);
 const arrow=k.art.tile('guide-turn-'+turn,g=>{g.scale(256/48,1);g.translate(-208,0);paint(g)},48);
 const dw=width*40/248;
 k.label(u-dw/2,z,y,width-dw,h,name);
 k.label(u+(width-dw)/2,z,y,dw,h,arrow);
}
// Use the actual deck samples for height and heading. Offsets are applied
// before the first merge segment, while both shoulders are still solid.
function mount(id,advance,through,exit){
 const ramp=regionalRoads.find(r=>r.id===id),[a,b]=ramp.points;
 let x,z,h,dx,dz,w;
 if(id==='north-to-east'||id==='north-to-west'){
  z=a[1]-Math.sign(b[1]-a[1])*advance;
  x=westShift(z)+(freewayDeck.west+freewayDeck.east)/2;
  h=freewayDeckHeight(z);dz=Math.sign(b[1]-a[1]);
  dx=(westShift(z+10)-westShift(z-10))/20*dz;
  w=(freewayDeck.east-freewayDeck.west)/2/Math.hypot(dx,dz);
 }else{
  const road=regionalRoads.find(r=>r.id==='us101'),axis=Math.sign(b[0]-a[0]);
  x=a[0]-axis*advance;
  const i=road.points.findIndex(p=>p[0]>=x),p=road.points[i-1],q=road.points[i];
  const t=(x-p[0])/(q[0]-p[0]);
  z=p[1]+t*(q[1]-p[1]);h=p[2]+t*(q[2]-p[2]);w=road.halfWidth;
  dx=axis;dz=(q[1]-p[1])/(q[0]-p[0])*axis;
 }
 return {id,x,z,h,w,through,exit,yaw:Math.atan2(-dx,-dz)};
}
export const gantries=[
 mount('north-to-east',143,'sacramento','la'),
 mount('north-to-west',216,'santaMonica','ventura'),
 mount('east-to-north',197,'ventura','sacramento'),
 mount('west-to-south',224,'la','santaMonica')
];
function gantry(at,{x,z,h,w,yaw,through,exit}){
 const k=at(x,z,'S',yaw),base=h+5.66,top=base+2.28;
 for(const s of [-1,1]){
  const u=w*s;
  k.block(u,0,h+.18,1.43,1.41,.76,steel);
  k.bar([u,h+.54,0],[u,top,0],.26,silver);
  k.bar([u,h+4.73,0],[u-5.65*s,base+.32,0],.16,steel);
 }
 for(const y of [base+.32,top-.18])k.bar([-w,y,0],[w,y,0],.174,silver);
 k.trim(()=>{
  const steps=24;
  for(let j=0;j<steps;j++){
   const u=w*(2*j/steps-1),v=u+w*2/steps;
   k.bar([u,j%2?top-.18:base+.32,0],[v,j%2?base+.32:top-.18,0],.089,steel);
  }
 });
 for(const [i,key] of [through,exit].entries()){
  const width=w*.54,u=(i?.799:.237)*w;
  k.block(u,1,base,width,.61,2.18,steel);
  panel(k,key,i===1,u,1.43,base+.048,width-.19,2.08);
  k.trim(()=>{
   for(const j of [-1,1]){
    const a=u+width*j*.33;
    k.bar([a,base+.13,1.1],[a,base-.22,3.16],.077,steel);
    k.block(a,3.12,base-.23,3.14,.71,.14,silver);
   }
  });
 }
}

// The picnic road and airport approach have similar widths. Give each
// entrance a distinct, double-sided landmark readable along the boulevard.
export const entranceBoards=[
 {id:'lake-balboa',name:'LAKE BALBOA',x:-1355,z:-1790},
 {id:'van-nuys-airport',name:'VAN NUYS AIRPORT',x:-1144,z:-2453}
];
function entrance(at,{x,z,name,id}){
 const k=at(x,z),lake=id==='lake-balboa',color=lake?0x533721:0x12476a;
 const light=lake?0xe8be82:0xf6f1db,base=lake?0xb1865e:0xc3baaa;
 const sign=k.art.sign(name,lake?'#294833':'#104666',lake?'#ffe6a3':'#fffce3',lake?'serif':'bold');
 k.slab(0,0,49,19,lake?0x81954e:0x828d51,.021);
 k.shadow(0,0,52,15,true);
 k.block(0,0,0,40,6,.61,base);
 k.block(0,0,.61,37,3.8,1.87,color);
 k.block(0,0,2.48,38.5,4.75,.12,light);
 for(const dir of [-1,1]){
  k.label(0,dir*2.04,.74,35.8,1.6,sign,dir>0?0:2);
  if(lake)k.block(19*dir,0,.43,2,4.6,2.36,color);
  else k.block((18+dir)*dir,0,0,2.1,4.6,dir<0?4.6:3.03,light);
  k.trim(()=>{
   for(let i=-2;i<=2;i++){
    k.canopy(i*8,dir*5.5,.41,5.16,3,.76,[0x354228,0x66722c,0x899348],i*dir,6,false);
    k.block(i*8,dir*3.05,.05,.23,.17,.46,0x9c886b);
   }
  });
 }
 if(lake){
  shadeTree(k,39,-19,9.2,3);
  shadeTree(k,57,-6,7.5,6);
  hedge(k,32,5,14,6,.65);
 }else{
  for(const u of [30,56])palm(k,u,2,12+u%5,u);
  hedge(k,43,1,39,6,.69);
  k.block(-19,0,4.6,2.1,4.6,.31,0xe8842b);
  for(let i=0;i<3;i++)k.block(-19,0,3.12+.4*i,2.5,4.95,.19,color);
 }
}

// Only the ends at the actual edge of the playable terrain are closed.
// Keep every turn, internal T junction and freeway landing unobstructed.
const [west,north,east,south]=valleyBounds;
const perimeter=[...regionalAccessRoads,
 {id:'ventura',halfWidth:40,points:[west,east].map(x=>[x,venturaCenterZ(x)])},
 {id:'sepulveda',halfWidth:38,points:[north,south].map(z=>[sepulvedaCenterX(z),z])}
];
export const roadEnds=perimeter.flatMap(({points,halfWidth,id})=>{
 const ends=[];
 for(const [x,z] of [points[0],points.at(-1)]){
  const face=x===west?'E':x===east?'W':z===north?'S':z===south?'N':null;
  if(face)ends.push({x,z,face,id,halfWidth});
 }
 return ends;
});
function barricade(at,{x,z,face,halfWidth}){
 const k=at(x,z,face),post=0x777970,white=0xfff9eb;
 const warning=k.art.sign('ROAD CLOSED','#fffdf5','#191c22','frame');
 const stripes=k.art.tile('barricade',g=>{
  g.fillStyle='#fff8e7';g.fillRect(0,0,256,64);
  g.fillStyle='#ec5915';
  for(let i=-1;i<9;i++){
   const x=i*31;
   g.beginPath();g.moveTo(x,0);g.lineTo(x+15,0);g.lineTo(x,64);g.lineTo(x-15,64);g.fill();
  }
 });
 // The near side stays just beyond the physical stop in every lane.
 const count=halfWidth>23?4:2,span=2*halfWidth/count;
 for(let i=0;i<count;i++){
  const u=span*(i+.5-count/2);
  for(const v of [-1,1]){
   const p=u+v*(span*.39);
   k.bar([p,0,-2.7],[p,1.51,-2.7],.094,post);
   k.trim(()=>k.block(p,-2.7,0,1.15,4,.11,post));
  }
  for(const y of [.31,.77,1.23])k.wall(u,-2.43,y,span-.48,.24,stripes);
 }
 for(const u of [-halfWidth*.92,halfWidth*.92]){
  k.block(u,-2.66,1.46,.8,.63,.21,0x564b34);
  k.block(u,-2.66,1.65,.74,.55,.21,0xffa514);
 }
 k.block(0,-2.15,.69,10.6,.36,1.06,white);
 k.label(0,-1.91,.71,10.53,1.02,warning);
}
export function buildWayfinding(at){
 for(const spec of gantries)gantry(at,spec);
 for(const spec of entranceBoards)entrance(at,spec);
 for(const spec of roadEnds)barricade(at,spec);
}
