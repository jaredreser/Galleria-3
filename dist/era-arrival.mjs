// Only used on a change of era. Positions use the common plan grid, while
// floor heights, search radii and clearance distances below are in metres.
import {RISE,SCALE,inside,retailRooms,retailRoomActive,inCabin} from './plan.mjs';
import {fashionSquare,fashionSquareEscalator,fashionSquareContains} from './fashion-square-plan.mjs';
import {modernStairs,modernFloorHeights,modernSiteBounds,modernBuildings} from './modern-galleria-plan.mjs';
import {modernStairSurface} from './modern-circulation.mjs';
import {freewayDeck,freewayDeckHeight,westShift,freewayRamps,localRampSection} from './freeway-plan.mjs';
import {regionalBounds,regionalArrivalHeight} from './regional-roads-plan.mjs';
import {basinDam,basinDamSurfaceAt,basinLakes} from './sepulveda-basin-plan.mjs';
import {inCut,tunnelHeight} from './valley-grid.mjs';
import {wildernessObstacle} from './wilderness.mjs';
import {carBody,carExitPoint,vehicleArrivalSupport} from './driving.mjs';
import {flightArrivalHeight} from './delorean-flight.mjs';

// Only the Courtyard building's garden has access through the lobby.
const closedCourts=modernBuildings.flatMap(b=>(b.holes??[]).filter(p=>p!==b.office?.garden));
const isolatedIslands=basinLakes.flatMap(lake=>lake.islands);
const step=.34,ring=[.28,.55,.9,1.4,2,2.8,3.8,5,6.5,8.5,11,14,18,23,29,36,45,56,70,88,110,138,170];
const bounds=(x,z,[w,n,e,s])=>x>=w&&x<=e&&z>=n&&z<=s;
const directions=Array.from({length:32},(_,i)=>[Math.cos(i*Math.PI/16),Math.sin(i*Math.PI/16)]);

// Always test the real coordinates first. If a building occupies them,
// search outward, then approach its edge from the clear side. At a corner
// prefer the shortest correction over the first compass direction tested.
function nearestSpace(x,z,probe,range=Infinity){
 const exact=probe(x,z,true);
 if(exact)return exact;
 let last=0;
 for(const radius of ring){
  if(radius>range)break;
  const found=[],stride=radius<2?4:radius<10?2:1;
  for(let i=0;i<directions.length;i+=stride){
   const [u,v]=directions[i],a=x+radius*u/SCALE,b=z+radius*v/SCALE;
   if(!bounds(a,b,regionalBounds))continue;
   const hit=probe(a,b,false);
   if(hit)found.push({hit,u,v});
  }
  if(found.length){
   let best=found[0].hit,bestRadius=radius;
   for(const {hit,u,v} of found){
    let lo=last,hi=radius,result=hit;
    while(hi-lo>.12){
     const d=(lo+hi)/2;
     const next=probe(x+d*u/SCALE,z+d*v/SCALE,false);
     if(next){hi=d;result=next}else lo=d;
    }
    if(hi<bestRadius){best=result;bestRadius=hi}
    if(bestRadius-last<=.12)break;
   }
   return best;
  }
  last=radius;
 }
 return null;
}

// The stair treads, sky bridges and ground can occupy the same plan point.
// A numerical seed is only a question to the normal support resolver. It
// never supplies a floor by itself or puts the visitor on an arbitrary roof.
function levels(x,z,y,era,walking){
 if(era==='wilderness')return y===0?[0]:[y,0];
 const candidates=new Set([y,0]);
 if(walking&&era!=='brick'&&fashionSquareContains(x,z)){
  if(fashionSquare.decks.some(s=>s.phase==='enclosed'&&bounds(x,z,s.bounds)))candidates.add(fashionSquare.upper);
  const escalator=fashionSquareEscalator(x,z);
  if(escalator&&!escalator.rail)candidates.add(escalator.height);
 }
 if(walking&&bounds(x,z,modernSiteBounds)){
  if(era==='modern'){
   for(const h of modernFloorHeights)candidates.add(h);
   for(const stair of modernStairs){
    const h=modernStairSurface(stair,x,z);
    if(Number.isFinite(h))candidates.add(h);
   }
  }else{
   candidates.add(RISE);candidates.add(2*RISE);
  }
 }
 if(inCut(x,z))candidates.add(tunnelHeight(x));
 const dam=basinDamSurfaceAt(x,z);
 if(Number.isFinite(dam))candidates.add(dam);
 if(bounds(x,z,basinDam.serviceBridge.bounds))candidates.add(basinDam.serviceBridge.height);
 const road=regionalArrivalHeight(x,z,y,!walking);
 if(Number.isFinite(road))candidates.add(road);
 const local=x-westShift(z);
 for(const ramp of freewayRamps){
  const t=(z-ramp.start)/(ramp.end-ramp.start);
  if(t<0||t>1)continue;
  const cross=localRampSection(ramp,t);
  if(Math.abs(local-cross.x)<cross.halfWidth)candidates.add(cross.height);
 }
 if(z>=freewayDeck.north&&z<=freewayDeck.south&&local>=freewayDeck.west&&local<=freewayDeck.east)candidates.add(freewayDeckHeight(z));
 return [...candidates].sort((a,b)=>Math.abs(y-a)-Math.abs(y-b));
}

// A route away from the spot matters more than a symmetric exclusion
// circle. A real doorway, shop aisle or narrow bridge may have a wall on
// one side. Try straight paths, then a turn around a corner if necessary.
function canLeave(x,z,y,stand,exact,room){
 // A two-sided gap between display glass and a wall can run for metres
 // but go nowhere. Look for enough space to turn after leaving the point.
 const move=(a,b,h)=>{
  const f=stand(a,b,h);
  return f===null||Math.abs(f-h)>step?null:f;
 };
 const open=(a,b,h)=>Math.hypot(a-x,b-z)*SCALE>=2.25&&
  move(a+room,b,h)!==null&&move(a-room,b,h)!==null&&move(a,b+room,h)!==null&&move(a,b-room,h)!==null;
 const turns=[];
 for(let i=0;i<32;i+=4){
  const [dx,dz]=directions[i];
  let h=y;
  for(let j=1;j<=18;j++){
   const a=x+j*dx*.64,b=z+j*dz*.64;
   h=move(a,b,h);
   if(h===null)break;
   if(j%3===0&&open(a,b,h))return true;
   if(j===4||j===8||j===12)turns.push([a,b,h,dx,dz]);
  }
 }
 for(const [a,b,f,dx,dz] of turns)for(const sign of [-1,1]){
  let h=f;
  for(let j=1;j<=14;j++){
   const u=a+sign*j*dz*.64,v=b-sign*j*dx*.64;
   h=move(u,v,h);
   if(h===null)break;
   if(j%2===0&&open(u,v,h))return true;
  }
 }
 if(!exact)return false;
 // Before displacing someone at a winding counter, also try the actual
 // bends. A bounded search is reserved for the original position only.
 const queue=[[0,0,y]],seen=new Set([0]);
 for(let n=0;n<queue.length&&n<135;n++){
  const [i,j,h]=queue[n];
  for(const [di,dj] of [[1,0],[-1,0],[0,1],[0,-1]]){
   const u=i+di,v=j+dj,key=u*512+v;
   if(seen.has(key))continue;
   const a=x+u,b=z+v;
   const ax=a-di*.5,bz=b-dj*.5;
   // A mathematically connected slit only a few centimetres across
   // between two counters is not a practical escape with touch controls.
   if(move(ax,bz,h)===null||move(ax+.36*dj,bz-.36*di,h)===null||move(ax-.36*dj,bz+.36*di,h)===null)continue;
   const f=move(a,b,h);
   if(f===null)continue;
   if(open(a,b,f))return true;
   seen.add(key);queue.push([u,v,f]);
  }
 }
 return false;
}

export function walkEraLanding({x,z,y},era,height,blocked,{sameMall=false}={}){
 const classic=era==='brick'||era==='photo';
 function stand(a,b,seed){
  const h=height(a,b,seed);
  if(!Number.isFinite(h)||blocked(a,b,h))return null;
  if(era!=='wilderness'&&isolatedIslands.some(poly=>inside(a,b,poly)))return null;
  if(era==='modern'&&h===modernFloorHeights[0]&&closedCourts.some(poly=>inside(a,b,poly)))return null;
  // An empty bay behind a shuttered shop still has a concrete floor.
  if(classic&&retailRooms.some(r=>!retailRoomActive(r,era)&&Math.abs(h-r.level*RISE)<step&&inside(a,b,r.poly)))return null;
  return h;
 }
 const probe=(a,b,exact,local=false)=>{
  for(const seed of (local?[y]:levels(a,b,y,era,true))){
   const h=stand(a,b,seed);
   if(h===null||local&&Math.abs(h-y)>step)continue;
   // Recheck the actual destination elevation for overhead decks, ramps
   // and underground approaches. Never walk on a one-way phantom floor.
   if(h!==seed&&stand(a,b,h)!==h)continue;
   if(!exact&&[0,8,16,24].some(i=>{
    const [u,v]=directions[i],near=stand(a+u*.66,b+v*.66,h);
    return near===null||Math.abs(near-h)>step;
   }))continue;
   if((classic&&inCabin(a,b))||canLeave(a,b,h,stand,exact,era==='modern'&&h===modernFloorHeights[0]?1.65:1.05))return {x:a,z:b,y:h};
  }
  return null;
 };
 // When only a counter or an arcade cabinet has moved, a sidestep is
 // preferable to falling through two intact floors of the same building.
 if(sameMall&&classic&&bounds(x,z,modernSiteBounds)&&y>=-.34&&y<=2*RISE+.34){
  const same=nearestSpace(x,z,(a,b,exact)=>probe(a,b,exact,true),5);
  if(same)return same;
 }
 return nearestSpace(x,z,probe);
}

export function carEraLanding(car,era,blocked,walkerBlocked,{parked=false,avoid}={}){
 const modern=era==='modern',past=era==='wilderness',body=carBody(car);
 const flying=car.canFly&&car.flightMode!=='drive';
 // Driving can brush through decorative foliage. A stationary arrival
 // should start in the clear, even when the player is about to step out.
 const groundBlocked=past?(a,b,h,m)=>wildernessObstacle(a,b,h,m)||blocked(a,b,h,m):blocked;
 const ground=(x,z,h)=>vehicleArrivalSupport(car,x,z,h,groundBlocked,modern,past);
 const forward=Math.sin(car.yaw)/SCALE,north=-Math.cos(car.yaw)/SCALE;
 const probe=(x,z,exact)=>{
  if(flying){
   const y=flightArrivalHeight(car,x,z,blocked,modern,body,past);
   return y===null||avoid?.(x,z,y)?null:{x,z,y,pitch:car.pitch};
  }
  for(const seed of levels(x,z,car.y,era,false)){
   const fit=ground(x,z,seed);
   if(!fit||!Number.isFinite(fit.y))continue;
   const h=fit.y;
   if(avoid?.(x,z,h)||h!==seed&&!ground(x,z,h))continue;
   const arrival={x,z,y:h,pitch:fit.pitch};
   if(parked&&exact)return arrival;
   // The car must be able to roll forward or reverse, or let the player
   // out on foot. A ray through its centre misses clipped bumpers.
   let drive=false;
   for(const sign of [1,-1]){
    let near=h;
    for(let i=1;i<=3;i++){
     const next=ground(x+sign*forward*.34*i,z+sign*north*.34*i,near);
     if(!next||Math.abs(next.y-near)>.34)break;
     near=next.y;
     if(i===3)drive=true;
    }
    if(drive)break;
   }
   if(drive||carExitPoint({...car,...arrival,available:true,airborne:false,speed:0},era==='brick',walkerBlocked,past,modern,blocked))return arrival;
  }
  return null;
 };
 // At the site of a whole new building the time machine can hover
 // directly overhead instead of sending the player to a distant road.
 if(!parked&&!flying&&car.canFly){
  const nearby=nearestSpace(car.x,car.z,probe,2.8);
  if(nearby)return nearby;
  const h=flightArrivalHeight(car,car.x,car.z,blocked,modern,body,past);
  if(h!==null)return {x:car.x,z:car.z,y:h,pitch:0,hover:true};
 }
 return nearestSpace(car.x,car.z,probe);
}
