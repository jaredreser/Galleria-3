import {valleyBounds} from './valley-grid.mjs';
import {venturaCenterZ} from './road-grid.mjs';
import {buildVenturaWest} from './valley-ventura-west.mjs';
import {palm,hedge,parkedCar,asphalt} from './valley-fixtures.mjs';
import {oval} from './valley-signs.mjs';
import {print} from './corner-kit.mjs';

// Fleetwood Square, 19611 Ventura. The storefronts form the bumper of
// a pink Cadillac, with a projecting grille and four round light wells.
function fleetwood(k,{d,w,h}){
 const z=d/2,pink=0xf89faf,rose=0xd37587,lip=0xffbfbd,metal=0xb5a394;
 k.block(0,-3.5,0,w,d-7,h-1.36,rose,undefined,k.art.pane('office',2,9),0xab958b);
 k.block(0,z-4,3.35,w,9,5.78,pink);
 k.block(0,z+.2,3.34,w,.85,.21,rose);
 k.block(0,z-4,8.96,w,9.5,.19,lip);
 // Deeply recessed lobby. Each tenant has a separate transom and door.
 for(const [x,span,name] of [[-36,32,'Head to Toe|Wigs & Boutique'],[-8,22,'MEDICAL|SUPPLY'],[24,39,'REPLACEMENT|WINDOWS']]){
  k.wall(x,z-6.86,.14,span,3.06,k.art.pane('store',1,6));
  k.wall(x,z-6.68,.07,6.62,2.64,k.art.pane('door',1,2));
  k.block(x+span/2+.65,z-2.7,0,1.42,6.4,3.49,rose);
  k.label(x,z+.79,3.65,span*.89,1.08,k.art.sign(name,'#f99aac','#5c213e',x<0?'serif':'bold'));
 }
 k.block(0,z-1,4.82,48,5,h-4.82,pink);
 k.block(0,z+.43,5.26,46,3,3.34,0x1e2429);
 k.block(0,z+.42,5.02,48,4,.24,lip);
 k.block(0,z+.43,8.61,47,3.63,.15,rose);
 for(let j=-4;j<5;j++)k.block(j*4.57,z+2.04,5.26,.27,.27,3.34,metal);
 for(let j=1;j<6;j++)k.block(0,z+2.18,5.26+j*.55,46,.34,.067,0xbabbb7);
 const lamps=print(k,'headlights',144,g=>{
  g.fillStyle='#434739';g.fillRect(-4,-4,256,64);
  for(const x of [63,185]){
   oval(g,x,28,55,27,'#baa370','#282e27',1.8);
   oval(g,x,28,49,24,'#dece90','#fff4ca',2.1);
   oval(g,x,28,41,21,'#f7dda2','#ac8e68',1.7);
   oval(g,x-12,20,18,9,'#fff2cc');
  }
  g.fillStyle='#20303460';
  for(let i=0;i<25;i++)g.fillRect(i*10,-2,2,61);
  for(let j=1;j<8;j++)g.fillRect(-2,j*7,252,.75);
 });
 for(const s of [-1,1]){
  const x=s*37;
  k.block(x,z+.62,5.52,23,.64,2.96,0x9f635b);
  k.label(x,z+1,5.67,21.7,2.64,lamps);
  k.block(x,z+1,5.37,23.34,1.04,.18,lip);
  k.block(x,z+1,8.45,23.34,1.04,.15,lip);
  // Raised end fins, with the fluted trim wrapping around the corner.
  k.block(52*s,z-4.1,3.21,6,15,7.28,pink);
  const p=(w/2)*s;
  k.quad([49*s,10.48,z-11.6],[p,11.43,z-11.6],[p,11.43,z+3.4],[49*s,10.48,z+3.4],lip);
  k.quad([49*s,10.47,z+3.4],[p,10.47,z+3.4],[p,11.43,z+3.4],null,pink);
  k.wall(p,z-4.1,10.47,15,.96,undefined,s>0?1:3,rose);
  for(let j=0;j<4;j++)k.block(52*s,z-4,5.82+j*.253,6.31,15.1,.084,rose);
  k.block(s*51,z-3.5,.01,1.93,4.3,3.4,pink);
  hedge(k,s*50,z+7,9,6,.94);
  parkedCar(k,s*35,z+6.5,s+2,s<0?0x98ae98:0xb7373a);
 }
 // The winged crest and the original narrow, perpendicular pylon are
 // intentionally small. Read the building itself first from Ventura.
 for(const s of [-1,1])k.bar([0,9.39,z+1.6],[s*5,9.71,z+1.6],.115,0xb9925a);
 k.block(0,z+1.67,9.35,2.35,.31,.61,0xe0ba6e);
 for(const [i,tint] of [0x872935,0x283b5f,0xe8be6c].entries())k.block(0,z+1.91,9.44+i*.15,1.58,.28,.11,tint);
 k.block(-50,z+10,0,1.15,1.15,10.42,0xd6c4ac);
 k.block(-50,z+10,4.88,2.3,8,5.65,lip);
 for(const s of [-1,1])k.label(-50+1.27*s,z+10,6.75,7.7,1.96,k.art.sign('FLEETWOOD|SQUARE','#5d3439','#fef2bf','serif'),s>0?1:3);
 k.shadow(0,z-3,w+2,12,true);
}

// Only the scenery crosses the boundary. Keep the original barricades,
// pedestrian stops, road graph and flight limits on the playable side.
export function buildWesternVentura(at,sites){
 const x=valleyBounds[0],k=at(x,venturaCenterZ(x)),end=312;
 const band=(a,b,y,tint,start=0,finish=end)=>{
  const pt=(u,v)=>[-u,y,venturaCenterZ(x-u)-venturaCenterZ(x)+v];
  k.quad(pt(finish,b),pt(start,b),pt(start,a),pt(finish,a),tint);
 };
 k.slab(-end/2,-6,end,490,0xacaa83,.003,true);
 band(-40,40,.031,0x686a69);
 for(const s of [-1,1]){
  band(40*s,46*s,.044,0xcec5b1);
  band(.51*s,1.01*s,.048,0xe6b84a);
  for(const v of [14,27])for(let i=5;i<end-7;i+=21)band(v*s,(v+.39)*s,.05,0xeee9cf,i,i+7);
  for(let j=0;j<4;j++)palm(k,-153-j*43,s*(54+j%2*7)-12,11+j%3*2.4,j+7*s);
  hedge(k,-184,s*86-12,86,29,3);
 }
 for(const o of sites){
  const b=at(o.x,o.z,o.face),{w,d,apron}=o;
  b.slab(0,apron/2,w+12,d+apron,asphalt,.014,true);
  b.slab(0,(d-5)/2+apron,w+12,5,0xccc4b3,.026);
  if(o.kind==='bowl')buildVenturaWest(b,o);
  else fleetwood(b,o);
 }
}
