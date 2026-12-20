import {type,oval,path} from './valley-signs.mjs';

// Locally painted on the existing Valley sheet. Small pieces fill the gaps
// next to other road signs. No new texture, font or material is required.
const red='#c91322',dark='#8c1316',yellow='#ffe018',white='#fffdf3';
function slice(uv,from,to){
 const [a,b,c,d]=uv;
 return [a,d-(d-b)*to,c,d-(d-b)*from];
}
function arrow(g){
 path(g,[[52,54],[9,4],[96,16],[95,11],[107,21],[99,27],[98,23],[27,14],[64,53]],yellow,'#b87908',1.6);
 path(g,[[12,5],[95,17],[95,19],[23,10]],'#fff788');
}
function palm(g){
 g.fillStyle='#fff8ea';g.fillRect(0,0,256,64);
 g.fillStyle=red;
 for(const y of [7,54])g.fillRect(0,y,256,3);
 g.translate(128,0);g.scale(6.8,1);
 path(g,[[-1,50],[0,36,-3,25],[-1.5,25],[2,32,2,50]],red);
 for(const d of [-1,1]){
  g.save();g.scale(d,1);
  path(g,[[-2,26],[6,6,14,26],[9,21],[10,25],[5,22],[6,27],[2,23]],red);
  path(g,[[-2,24],[11,20,11,38],[7,32],[6,35],[3,28],[1,32]],red);
  g.restore();
 }
}
function menu(g){
 g.fillStyle=white;g.fillRect(0,0,256,64);
 g.fillStyle=red;g.fillRect(0,0,256,16);
 type(g,'B U R G E R S',57,10,11,96,white);
 type(g,'FRIES',150,10,11,47,white);
 type(g,'SHAKES',213,10,11,62,white);
 for(const x of [119,181])g.fillRect(x,18,1,42);
 const lines=['Double-Double','Cheeseburger','Hamburger'];
 lines.forEach((text,i)=>{
  type(g,text,72,23+10.4*i,10,81,'#392822');
  const y=19+10*i;
  g.fillStyle='#ebad4e';g.fillRect(11,y,19,8);
  for(const [n,ink] of ['#ae2d1b','#4a6b2b','#633629'].entries()){
   g.fillStyle=ink;g.fillRect(10,y+2+1.5*n,21,1.5);
  }
 });
 for(let i=0;i<9;i++){
  g.fillStyle=i%2?'#ffbc29':'#ed9326';g.fillRect(132+i*4,20+4*Math.sin(i),3.5,18);
 }
 path(g,[[130,31],[169,31],[165,47],[135,47]],red);
 type(g,'FRIES',150,39,8,30,white);
 for(let i=0;i<3;i++){
  const x=192+i*18;
  path(g,[[x-7,25],[x+7,25],[x+5,47],[x-5,47]],['#7b463a','#ffdbb0','#ec7c81'][i],dark,.9);
  g.fillStyle=red;g.fillRect(x+1,17,2,8);g.fillRect(x-7,31,14,4);
  oval(g,x,25,8,1.6,white,dark,.6);
 }
 type(g,'100% PURE BEEF',62,55,8,97,red);
 type(g,'FRESH CUT',150,55,8,52,red);
 type(g,'REAL ICE CREAM',215,55,8,61,red);
}
export function burgerArt(k,address='4444'){
 const tile=(id,w,draw)=>k.art.tile('in-n-out-'+id,g=>{
  g.clearRect(0,0,256,64);draw(g);
 },w);
 const portal=tile('portal',118,g=>{
  g.scale(256/116,1);g.translate(4,4);
  arrow(g);
  type(g,'IN-N-OUT',54,36,22,106,'#a50913');
 });
 const pylon=tile('pylon',140,g=>{
  g.scale(256/140,1);g.translate(4,4);
  // The arrow sits above both lines. Flip just the arrow on the far
  // face so that it points into the lot from either direction.
  path(g,[[41,21],[8,2],[116,10],[114,4],[131,14],[116,20],[117,16],[36,10],[56,21]],yellow,'#b87908',1.25);
  path(g,[[14,3],[117,11],[118,13],[36,8]],'#fff788');
  g.fillStyle=dark;g.fillRect(0,21,132,35);
  g.fillStyle=red;g.fillRect(1,22,130,33);
  type(g,'IN-N-OUT',66,31,19,125,white);
  type(g,'B U R G E R',66,47,16,125,white);
 });
 const words=tile('digits-'+address,54,g=>{
  g.scale(256/54,1);
  type(g,address,27,16,26,44,'#a50913');
  g.fillStyle=red;g.fillRect(0,32,256,32);
  type(g,'DRIVE',27,41,13,43,white);
  type(g,'THRU',27,53,13,43,white);
 });
 const service=tile('windows',50,g=>{
  g.scale(256/50,1);
  g.fillStyle=red;g.fillRect(0,0,50,64);
  type(g,'1  PAY',25,17,14,39,white);
  type(g,'2  PICK UP',25,46,14,39,white);
 });
 const top=slice(pylon,0,21/56),[a,b,c,d]=top;
 return {portal,arrow:[top,[c,b,a,d]],pylon:slice(pylon,21/56,1),
  address:slice(words,0,.43),drive:slice(words,.53,1),
  windows:[slice(service,0,.46),slice(service,.52,.98)],
  palm:tile('palm',38,palm),menu:tile('menu',218,menu)};
}
