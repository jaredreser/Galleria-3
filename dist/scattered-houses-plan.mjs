import {districtPalmSiteClear,districtPalms} from './district-palms-plan.mjs';
import {basinWorldBounds,basinInsideRect} from './sepulveda-basin-plan.mjs';

import {scatteredHouseFields,scatteredHousePoint,scatteredHouseLocal,scatteredHouseRoofAt,scatteredHouses,clamp,inside} from './scattered-house-layout.mjs';
export {scatteredHouseFields,scatteredHousePoint,scatteredHouseLocal,scatteredHouseRoofAt,scatteredHouses,scatteredHouseSpacing} from './scattered-house-layout.mjs';
const homes=scatteredHouses,M=.31,freeze=Object.freeze;

// Probe the entire prospective lawn and forecourt, not just the house centre.
// This reuses the existing maintained reservations and avoids changing palms.
export function scatteredHouseSiteClear(house){
 const [w,n,e,s]=house.lot;
 const nx=Math.ceil((e-w)/3.5),nz=Math.ceil((s-n)/3.5);
 for(let i=0;i<=nx;i++)for(let j=0;j<=nz;j++){
  const p=scatteredHousePoint(house,w+(e-w)*i/nx,n+(s-n)*j/nz);
  if(!districtPalmSiteClear(...p)||!basinInsideRect(...p,basinWorldBounds,-15)||
   scatteredHouseFields.some(f=>basinInsideRect(...p,f.bounds,8)))return false;
 }
 // Crown clearance keeps the existing fan palms handsome beside the houses.
 for(const palm of districtPalms){
  const [u,v]=scatteredHouseLocal(house,...palm.p);
  const closest=[clamp(u,house.roof[0],house.roof[2]),clamp(v,house.roof[1],house.roof[3])];
  if(Math.hypot(u-closest[0],v-closest[1])<palm.crown+1.3)return false;
  if(inside(u,v,house.porch,palm.radius+.8))return false;
 }
 return true;
}
// Spatial bins keep house collision proportional to nearby buildings instead
// of the size of the map. Shared parts give walking, cars and aircraft the
// same walls, roof slopes, porch headroom and chimney tops as the renderer.
const CELL=128,cells=new Map(),empty=freeze([]);
for(const h of homes)for(let x=Math.floor(h.bounds[0]/CELL);x<=Math.floor(h.bounds[2]/CELL);x++)
 for(let z=Math.floor(h.bounds[1]/CELL);z<=Math.floor(h.bounds[3]/CELL);z++){
  const key=x+','+z;if(!cells.has(key))cells.set(key,[]);cells.get(key).push(h);
 }
const nearby=(x,z)=>cells.get(Math.floor(x/CELL)+','+Math.floor(z/CELL))??empty;
function partsAt(h,u,v){
 const parts=[];
 if(inside(u,v,h.body,.035))parts.push([0,scatteredHouseRoofAt(h,u)]);
 else if(inside(u,v,h.roof)){
  const top=scatteredHouseRoofAt(h,u);parts.push([top-.14,top]);
 }
 if(inside(u,v,h.porch))parts.push([h.porchTop-.14,h.porchTop]);
 for(const [pu,pv] of h.posts)if(Math.abs(u-pu)<=.10&&Math.abs(v-pv)<=.10)parts.push([.02,h.porchTop]);
 if(h.chimney&&inside(u,v,h.chimney))parts.push([h.height,h.chimneyTop]);
 return parts;
}
export function scatteredHouseGroundBlocked(x,z,y=0,bodyHeight=1.64){
 for(const h of nearby(x,z))for(const [base,top] of partsAt(h,...scatteredHouseLocal(h,x,z)))
  if(y<top-.05&&y+bodyHeight>base+.015)return true;
 return false;
}
export function scatteredHouseSolidHeight(x,z){
 let top;
 for(const h of nearby(x,z))for(const part of partsAt(h,...scatteredHouseLocal(h,x,z)))top=Math.max(top??-Infinity,part[1]);
 return top;
}
export const scatteredHouseRoofHeight=scatteredHouseSolidHeight;
export function scatteredHouseHeight(x,z,previous,{bodyHeight=1.64,step=.46}={}){
 let floor;
 for(const h of nearby(x,z))for(const [base,top] of partsAt(h,...scatteredHouseLocal(h,x,z))){
  if(Math.abs(previous-top)<=step)floor=Math.max(floor??-Infinity,top);
  else if(previous<top-.05&&previous+bodyHeight>base+.015)return null;
 }
 return floor;
}
