// Period scenery on the common plan. The farmyards, stock and seasonal
// channel are interpretations of the Valley, not claims about exact parcels.
import {SCALE} from './plan.mjs';
import {riverCenterZ} from './regional-roads-plan.mjs';
import {wildernessPoint,wildernessLocal} from './wilderness-plan.mjs';

export const farmyard={p:[319,530],angle:0};
export const pasture={p:[-1190,519],angle:0};
export const wagon={p:wildernessPoint(farmyard,-6.8,5.7),angle:.13};
export const windpump={p:farmyard.p,angle:-.48,hub:7.28,radius:1.99};
export const tank=[5.3,-.4],trough=[4.3,3.85];
export const harvestFields=[
 // South-facing rows behind the pump, then longer strips on the open
 // ground near the future Van Nuys wheat lands.
 [222,393,404,494],[411,396,598,514],
 [536,-1640,785,-1320],[796,-1640,1118,-1320],[549,-1302,933,-1130]
];
// Each rail run has an opening. The trail, ford and old store approach
// remain completely clear, as does the path to the de la Ossa adobe.
export const rails=[
 [pasture,[-14,9],[-5,9]],[pasture,[1,9],[16,9]],
 [pasture,[-14,-10],[-14,9]],[pasture,[16,-10],[16,9]],
 [pasture,[-14,-10],[5,-10]],[pasture,[9,-10],[16,-10]],
 [farmyard,[9,1],[23,1]],[farmyard,[-24,-6],[-11,-6]]
];
export const flock=[
 [-9.8,4.5,.25,1],[-7.6,3.6,-2.18,.95],[-7.25,4.8,-1.3,.62],
 [-10.6,-1.8,.87,.95],[-4.4,-4.2,2.89,1],[-1.15,.6,-2.3,.92],
 [1.25,-1.85,-.58,1.1],[2.15,-2.75,-1.1,.63],[6.9,-6.35,1.74,1],
 [5.1,6.2,1.41,1.03],[6.2,5.6,2,.58],[9.7,2.85,2.6,1],[11.3,4.4,-.6,1.04],
 [13.2,-4.25,-1.7,.93]
].map(([u,v,angle,size],i)=>({p:wildernessPoint(pasture,u,v),angle,size,grazing:i%3!==0}));

// A seasonally wet side channel on the floodplain where the artificial
// recreation lake will be. Heights stay fordable just like the original wash.
// Nodes give grid x,z, half-width of water and half-width of sand in metres.
const bends=[[-1230,-2085,.08,1],[-1188,-2030,.45,4],[-1192,-1990,1.2,5],
 [-1155,-1968,1.8,6],[-1110,-1933,.42,4],[-1094,-1912,2.1,7],[-1079,-1884,6.8,10],
 [-1086,-1853,3.1,6],[-1070,-1825,1.1,5],[-1086,-1789,.48,4],
 [-1122,-1755,1.5,6],[-1130,-1722,2.4,6],[-1114,riverCenterZ(-1114),1.25,4]];
export const wash=[];
for(let i=0;i<bends.length-1;i++){
 const a=bends[Math.max(0,i-1)],b=bends[i],c=bends[i+1],d=bends[Math.min(i+2,bends.length-1)];
 for(let j=0;j<6;j++){
  const t=j/6;
  const p=b.map((v,k)=>k<2?v+.5*t*(c[k]-a[k]+t*(2*a[k]-5*v+4*c[k]-d[k]+t*(3*(v-c[k])+d[k]-a[k]))):
   (v+(c[k]-v)*t*t*(3-2*t))*(1+.061*Math.sin((i*6+j)*(k+1)*.51)));
  wash.push(p);
 }
}
wash.push(bends.at(-1));
export const willows=[[-1151,-2015],[-1179,-1936],[-1057,-1930],[-1035,-1880],[-1120,-1865],[-1044,-1821],[-1115,-1806],[-1169,-1744]]
 .map((p,i)=>({p,angle:i*2.39,size:[1.15,.86,1,.96,1.08,.8,.94,1.17][i]}));

// Horizontal box dimensions and height in metres. Use the very same pivots
// as the rendered cart, livestock and fencing to keep escape routes aligned.
const obstacles=[];
function box(site,u,v,w,d,top,base=0){
 const p=wildernessPoint(site,u,v),a=site.angle||0;
 obstacles.push({p,angle:a,w:w/2,d:d/2,top,base,r:(w+d)/2});
}
box(windpump,0,0,2.88,2.88,7.65);
box(windpump,0,1.1,windpump.radius*2,.36,windpump.hub+windpump.radius,windpump.hub-windpump.radius);
box(windpump,0,-2.23,.17,2.96,windpump.hub+1,windpump.hub-.6);
box(farmyard,...tank,3.24,3.24,3.71);box(farmyard,...trough,3.08,1.16,1.05);
box(wagon,0,0,4.05,2.2,2.68);
box(wagon,-3.61,0,3.71,2.26,2.14);
for(const [site,[x,z],[u,v]] of rails)box(site,(x+u)/2,(z+v)/2,Math.abs(x-u)+.17,Math.abs(z-v)+.17,1.18);
for(const sheep of flock)box(sheep,0,.11*sheep.size,.58*sheep.size,1.44*sheep.size,sheep.size*1.06);
for(const tree of willows)box(tree,0,0,.55,.55,4.8*tree.size);
function topAt(x,z,h,pad,air){
 if(x< -1260||x>420||z< -2060||z>570||z> -1690&&z<477||x> -1010&&x<225)return 0;
 let top=0;
 for(const obj of obstacles){
  if(Math.abs(x-obj.p[0])*SCALE>obj.r+pad||Math.abs(z-obj.p[1])*SCALE>obj.r+pad)continue;
  if(!air&&(h>obj.top||h<obj.base-.25))continue;
  const [u,v]=wildernessLocal(obj,x,z);
  if(Math.abs(u)<=obj.w+pad&&Math.abs(v)<=obj.d+pad)top=Math.max(top,obj.top);
 }
 if(air)for(const tree of willows)if(Math.hypot(x-tree.p[0],z-tree.p[1])*SCALE<3.75*tree.size)top=Math.max(top,6.1*tree.size);
 return top;
}
export const ranchObstacle=(x,z,h,margin=0)=>topAt(x,z,h,.18+Math.max(0,margin),false)>0;
export const ranchSolidHeight=(x,z)=>topAt(x,z,0,.09,true);
export function ranchReserved(x,z,r){
 return harvestFields.some(([a,b,c,d])=>x>=a&&x<=c&&z>=b&&z<=d)||
  Math.hypot(x-farmyard.p[0],z-farmyard.p[1])*SCALE<12.7+r||
  Math.hypot(x-pasture.p[0],z-pasture.p[1])*SCALE<14+r||
  wash.some(([a,b,,width])=>Math.hypot(x-a,z-b)*SCALE<width+r);
}
export function ranchName(x,z){
 if(x>195&&x<625&&z>370&&z<600)return 'Wheat harvest · Ventura trail';
 if(x>505&&x<1150&&z> -1675&&z< -1100)return 'Valley wheat fields';
 if(x> -1260&&x< -1120&&z>450&&z<590)return 'Sheep pasture · Rancho Los Encinos';
 if(x> -1310&&x< -974&&z> -2120&&z< -1650)return 'Seasonal wash · Future Lake Balboa';
 if(Math.abs(z-riverCenterZ(x))<47)return 'Los Angeles River';
 return '';
}
