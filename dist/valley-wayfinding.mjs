// Direction signs on the four drivable connectors. In this part of the
// Valley, US 101 North runs west toward Ventura. At each split, the right
// panel points to the only connecting lane modeled in the game.
import {regionalRoads} from './regional-roads-plan.mjs';
import {freewayDeck,freewayDeckHeight,westShift} from './freeway-plan.mjs';

const silver=0xb8bab5,steel=0x7c8380;
const destinations={
 ventura:['101','NORTH','Ventura'],
 la:['101','SOUTH','Los Angeles'],
 sacramento:['405','NORTH','Sacramento'],
 santaMonica:['405','SOUTH','Santa Monica']
};
function panel(k,id,turn){
 const [route,dir,town]=destinations[id],interstate=route==='405';
 return k.art.tile('guide-'+id+turn,g=>{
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
 });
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
  k.label(u,1.43,base+.048,width-.19,2.08,panel(k,key,i===1));
  k.trim(()=>{
   for(const j of [-1,1]){
    const a=u+width*j*.33;
    k.bar([a,base+.13,1.1],[a,base-.22,3.16],.077,steel);
    k.block(a,3.12,base-.23,3.14,.71,.14,silver);
   }
  });
 }
}
export function buildWayfinding(at){for(const spec of gantries)gantry(at,spec)}
