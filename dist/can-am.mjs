import {studioEntrances,studioParking} from './corner-fixtures-plan.mjs';
import {parkedCar,ink} from './valley-fixtures.mjs';
import {type,oval} from './valley-signs.mjs';
import {print,panel} from './corner-kit.mjs';

// Can-Am was tucked into a row of industrial units. Model the long face,
// the repeated tiled hoods and the shadow under each eave as one row.
function hood(k,x,z,tiles){
 const terra=0xb7502c;
 const pt=(s,f,p=0)=>[x+s*(9.55+f*.95),6.26-3.42*f,z+.38+7.42*f**1.21+p];
 for(let i=0;i<10;i++){
  const a=i/10,b=(i+1)/10;
  k.quad(pt(-1,b,.18),pt(1,b,.18),pt(1,a),pt(-1,a),0xfff6dc,tiles);
  const edge=s=>{const [u,y,v]=pt(s,b,.18);return [u,y-.055,v-.18]};
  k.quad(edge(-1),edge(1),pt(1,b,.18),pt(-1,b,.18),0x88402a);
 }
 for(const s of [-1,1]){
  k.quad([x+9.55*s,2.74,z+.18],pt(s,1),pt(s,0),null,0x8f4026);
  k.bar(pt(s,0),pt(s,1),.17,terra);
  k.bar([x+s*7.8,2.14,z+.23],[x+s*7.8,2.81,z+5],.081,ink);
 }
 k.block(x,z+4.05,2.72,21,7.9,.12,0x562f25);
 k.shadow(x,z+2.4,23,13,true);
}
function studioSign(k){
 return print(k,'can-am',222,g=>{
  const gold='#f8c16e',black='#211e22';
  g.fillStyle=black;g.fillRect(-4,-4,256,64);
  for(const x of [17,48]){
   oval(g,x,24,15,15,gold);
   oval(g,x,24,4,4,black);
   for(let i=0;i<5;i++){
    const a=i*Math.PI*.4;
    oval(g,x+9.4*Math.cos(a),24+9.4*Math.sin(a),3.29,3.29,black);
   }
  }
  g.beginPath();g.moveTo(3,29);g.lineTo(12,45);g.lineTo(53,45);g.lineTo(62,29);
  g.lineWidth=2.4;g.strokeStyle=gold;g.stroke();
  type(g,'CAN-AM',156,18,40,169,'#fff5de','italic 900');
  type(g,'RECORDING STUDIOS',156,46,15.6,173,gold);
 });
}
export function canAm(k,{w,d,h}){
 const z=d/2,brown=0x91614b,sill=0x674433;
 const tiles=print(k,'can-am-tiles',154,g=>{
  g.fillStyle='#a94222';g.fillRect(-4,-4,256,64);
  // One overlapping course of Spanish tile, in relief on each hood.
  for(let i=0;i<24;i++){
   const x=i*248/24;
   for(const [a,c] of [[0,'#97402a'],[1,'#e98853'],[4,'#ffc287'],[5,'#e48048'],[7,'#bd5934']]){
    g.fillStyle=c;g.fillRect(x+a,-4,11-a,64);
   }
  }
  g.fillStyle='#50251070';g.fillRect(-4,0,256,6);
 });
 k.block(0,0,0,w,d,h,brown,undefined,undefined,0x998778);
 k.block(0,0,h-.12,w+.46,d+.46,.12,0xb1886c);
 k.wall(0,z+.09,.15,w,.26,undefined,0,sill);
 k.trim(()=>{
  for(let i=1;i<22;i++)k.wall(0,z+.07,i*.29,w,.016,undefined,0,0x75503f);
  for(let i=0;i<8;i++)k.wall(-w/2+(i+.5)*21,z+.08,0,.067,h-.18,undefined,0,0x674231);
  for(let i=0;i<16;i++)k.slab((i-7.5)*10,z+17,.32,17,0xece5d4,.035);
 });
 for(const x of studioEntrances){
  k.block(x,z+.23,.03,16.88,.26,2.72,0x332923);
  k.wall(x,z+.39,.19,16.24,2.44,k.art.pane('door',1,4),0,0x988d7d);
  for(const u of [-4,0,4])k.block(x+u,z+.45,.09,.27,.32,2.55,0x352d2a);
  k.wall(x-2,z+.61,1.13,.23,.34,undefined,0,0xcba783);
  hood(k,x,z,tiles);
 }
 for(const x of [-41,1,43]){
  k.block(x,z+.32,.06,13.34,.39,4.14,0x584036);
  k.wall(x,z+.56,.06,12.29,3.93,undefined,0,0x9e9183);
  k.trim(()=>{
   for(let i=0;i<24;i++)k.wall(x,z+.61,.14+i*.16,12.25,.041,undefined,0,0x7c7167);
  });
  for(const s of [-1,1]){
   k.block(x+7.59*s,z+.72,3.96,.71,1.43,.36,0x473938);
   k.block(x+7.59*s,z+.86,3.85,.68,1.02,.14,0xffe1a0);
  }
 }
 // A compact tape-reel plaque keeps the studio legible from both lanes.
 panel(k,1,z+.91,4.36,21.85,1.82,studioSign(k),0,0x412b22);
 for(const x of [-70,-54]){
  k.drum(x,z+7,0,.44,.44,1.05,0xe0ab45,8);
  k.drum(x,z+7,.77,.46,.46,.11,0xffeb9e,8,1,false);
 }
 for(const x of [-15,-8,60]){
  k.block(x,z+8,0,1.3,1.3,.079,ink);
  k.drum(x,z+8,.08,.63,.63,.63,0xeb5b16,7,.18);
  k.drum(x,z+8,.39,.39,.39,.113,0xf4e2c9,7,.71,false);
 }
 for(const [x,i,c] of studioParking)parkedCar(k,x,z+17,i,c);
}
