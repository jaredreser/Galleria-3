import {diningSolids} from './valley-dining-plan.mjs';
import {tennisCourt} from './valley-recreation-plan.mjs';
import {groceryFootprints} from './gelsons-groceries.mjs';
import {vanNuysMarket,marketLocal,serviceCounters} from './van-nuys-market-plan.mjs';

// Horizontal sizes are plan units. Heights are metres. The same pump,
// pylon, canopy and service bay positions are used for drawing and travel.
export function stationPlan({id,w,d,kind}){
 const north=id==='mobil-van-nuys'||id==='mobil-flyaway'||id==='mobil-burbank'||id==='encino-76';
 const signLeft=id==='mobil-victory'||id==='victory-76'?id==='victory-76':north;
 const side=signLeft?-1:1;
 const span=Math.min(w-6,86),gap=Math.min(15,span*.236);
 return {
  side,union:kind==='union',sign:[side*(w/2-7.4),d/2-3],
  roof:[0,6,span,Math.min(35,d-34)],shop:[0,10-d/2,Math.min(w-8,76),20],
  pumps:[[-gap,6],[gap,6]]
 };
}
export function stationSolids(o,rect){
 const {union,shop,roof,pumps,sign:[u,v]}=stationPlan(o);
 rect(...shop,4.02);
 rect(...roof,5.35,false,4.47);
 for(const [x,z] of pumps)rect(x,z,5.1,18,4.55);
 rect(u,v,1.38,1.38,8.34);
 if(union)rect(u,v,9.66,9.66,10.86,true,7.86);
 else{
  rect(u,v,17.2,2.39,9.36,false,6.89);
  rect(u,v,13.2,1.87,6.89,false,4);
 }
}

export const diners={
 arches:{high:9.86,shape:0xb6291f},king:{high:9.39,shape:0x894f27},
 del:{high:8.91,shape:0xdf5821},dennys:{high:9.62,shape:0x9e301f},
 chicken:{high:12.12,shape:0xd32124},jack:{high:10.22,shape:0xed1a3b}
};
export const dinerSpan=kind=>({del:17.94,dennys:17.58,chicken:20.04,jack:15.26})[kind]??13.8;
export function dinerPost({id,w,d,apron}){
 const side=['mcdonalds-sherman','mcdonalds-sepulveda','kfc','dennys','dennys-burbank','del-taco','burger-king'].includes(id)?-1:1;
 return [side*(w/2-6.4),d/2+apron-3.9];
}
export function dinerSolids(o,rect){
 const [u,v]=dinerPost(o),spec=diners[o.kind];
 rect(0,0,o.w,o.d,o.h);
 const span=dinerSpan(o.kind);
 if(o.kind==='chicken'){
  for(const r of [-6.3,6.3])rect(u+r*Math.cos(.58),v+r*Math.sin(.58),1.34,1.34,5.9);
 }else rect(u,v,1.34,1.34,5.9);
 rect(u,v,span,span,spec.high,true,5.23);
 if(o.kind==='jack'){
  for(const s of [-1,1]){
   rect(s*26,o.d/2+6,19,3,.74);
   for(const x of [s*21,s*34])rect(x,o.d/2+.84,1.7,2.19,3);
  }
  rect(0,0,o.w+5,o.d+5,o.h,false,3);
 }
 if(o.kind==='del')for(const s of [-1,1])rect(s*18,o.d/2+1,1.34,2.5,2.74);
}
export const studioEntrances=[-62,-20,22,64];
export const studioParking=[[-49,1,0xb6baba],[31,4,0x186552],[71,3,0x7c3b34]];
// The former burger pad is an open parking aisle beside the pharmacy.
export const pharmacyStalls=[[1,0x476477],[4,0xe8dfc8],[6,0xb56e44]];
export const gymParking=[[25,1,0x4d6873],[45,2,0xaca9a1],[-25,3,0xb8a661],[-55,4,0x6c3538]];
export const marketStalls=[[0,0x375c70],[2,0xaea995]];
export const showroomRow=[[0,0x202933],[1,0xc9cacb],[3,0x4b535c],[4,0xd6d4d0]];
export const showroomFront=(u,v)=>v-9*(u/30)**2;
export const dmvPosts=[[-43,6.1],[-8,6.1],[17,6.1],[43,6.1],[-9.3,18],[17.3,18]];
export const dmvBollards=[-40,-34,-28,-22,-16,-10,-4,13,19,25,31,37,43];
// u runs west on the north-facing lot. Tilt the stalls along the loop.
// Centre of first parking space, number, direction, slant and occupied bays.
export const dmvRows=[
 [80,-42,14,true,.44,[0,3,4,9,12]],
 [-77,-35,9,true,-.46,[1,4,7]],
 [-92,-35,9,true,.46,[2,5,6,8]],
 [-93,82,3,false,-.44,[0,2]],
 [-39,97,9,false,-.46,[0,8]],
 [-71,-74,16,false,.47,[0,4,8,10,13]]
];
export function dmvStalls(draw){
 for(const [a,b,n,side,slant,parked] of dmvRows){
  const angle=slant+(side?Math.PI/2:0),c=Math.cos(angle),s=Math.sin(angle);
  for(let i=0;i<n;i++)draw(a+(side?0:i*9.65),b+(side?i*9.65:0),c,s,i,parked.includes(i),i===n-1);
 }
}
export const pepStalls=[[-54,1,0x842421],[-24,2,0xdecba0],[64,3,0x315c8b]];

// Follow the actual street furniture. In particular, a landscaped lot,
// covered entrance or balcony should not act like a solid building.
export function cornerSolids(o,rect){
 if(diningSolids(o,rect))return;
 const {w,d,h,kind,id}=o,v=d/2;
 const over=(x,z,w,d,bottom,top)=>rect(x,z,w,d,top,false,bottom);
 const car=(x,z,i=1)=>rect(x,z,i%2?5.9:6.2,i%3?15.4:13.8,i%4?1.4:1.6);
 if(diners[kind])return dinerSolids(o,rect);
 if(kind==='union'||kind==='mobil')return stationSolids(o,rect);
 if(kind==='springbok'){
  rect(0,0,w,d,4.12);
  over(0,-4,w-8,45,4.1,4.58);over(12,-5,28,16,4.56,5.34);
  over(0,v+3,w+1,10,3.2,4.5);
  rect(-22.5,v+11,45,1.74,1.67);rect(27.5,v+11,35,1.74,1.67);
  for(const u of [-38,-26,24,32,39])rect(u,v+8,4.82,4.82,2.92);
  for(const s of [-1,1]){
   rect(s*(w/2-1),v+5,2.5,10,3.32);rect(s*(w/2-3),v+10,5,3.6,1.67);
  }
  return;
 }
 if(kind==='dmv'){
  rect(0,0,w,d,3.42);
  over(0,3,w+11.5,d+11.5,3.34,h);
  over(4,v+14,35,16.4,3.35,h);
  rect(4,0,38.9,43,h+2.32);
  rect(5,28,11,10,h+1.92);
  for(const [x,z] of dmvPosts)rect(x,v+z,1.88,2.01,3.43);
  for(const x of dmvBollards)rect(x,v+8.8,.65,.65,1.12);
  for(const s of [-1,1])for(let j=-2;j<=2;j++)rect(s*(w/2+4),j*17,2.07,2.18,3.47);
  dmvStalls((u,v,c,s,i,parked)=>{
   if(!parked)return;
   const dx=3*Math.abs(c)+7.1*Math.abs(s),dz=7.1*Math.abs(c)+3*Math.abs(s);
   rect(u,v,dx*2,dz*2,1.43,false,0,(x,z)=>{
    const a=o.x-x-u,b=o.z-z-v;
    if(Math.abs(c*a-s*b)<=3&&Math.abs(s*a+c*b)<=7.1)return 1.43;
   });
  });
  return;
 }
 if(kind==='chevys'){
  rect(0,0,w,d,5.42);
  rect(-23,v-6.5,25.64,16.7,h);
  over(13,v-1,51,3.04,3.34,6.72);
  over(14.5,v+4.8,51.3,9,2.77,3.79);
  for(const x of [-9,7,22,37])rect(x,v+8,1.08,1.13,3.44);
  rect(-24,v+8.14,29.5,1.76,1.01);rect(22,v+8.15,30,.85,1.01);
  for(const [x,z] of [[-30,2],[-16,2],[11,4],[27,4]])rect(x,v+z,8.38,3.26,.83);
  return;
 }
 if(kind==='jerrys'){
  rect(0,0,w,d,3.75);
  over(0,0,w+4,d+6,3.48,3.87);
  rect(0,0,w+5,d+7,h,false,3.87,(x,z)=>3.87+(h-3.87)*Math.max(0,
   Math.min(1-2*Math.abs(z-o.z)/(d+7),(1-2*Math.abs(x-o.x)/(w+5))/.35)));
  rect(-23,0,9.5,9.5,7.82);rect(8,4,29,6.2,5.89);
  over(10,v+2.25,52,2.36,3.4,4.38);
  for(const u of [-16,-4,8,20,32])over(u,v+1.55,11.32,3.06,2.54,3.33);
  rect(11,v+6.34,60.3,4.8,1.19);
  rect(-23,v+6,1.06,1.06,6.27);
  over(-23,v+6,7.1,12.1,4.76,8.58);over(-21.3,v+9.6,3.5,5.4,3.36,5);
  return;
 }
 if(kind==='fotomat'){
  rect(0,0,w,d,2.28);
  for(const s of [-1,1]){
   rect(s*7.93,0,2.66,7.12,.96);
   over(0,s*(v+.13),4.13,2.25,.89,.98);
  }
  over(0,0,18.62,13.62,2.25,2.7);
  // Both serving lanes pass under the eaves. Land on the roof itself
  // when flying, including the four sloping faces around the flat top.
  rect(0,0,19.96,14.94,h,false,2.65,(x,z)=>2.74+.54*Math.max(0,Math.min(3,
   (9.85-Math.abs(o.x-x))/1.9,(7.34-Math.abs(o.z-z))/1.72)));
  return;
 }
 if(kind==='pep-boys'){
  rect(0,0,w,d,h);
  over(0,2,w+1.67,d+5,3.45,h+.05);
  over(-48,v-7,26.87,3.26,h,15.99);
  for(const u of [-22,11])rect(u,v+4,2.54,2.54,1.12,true);
  for(const [u,i] of pepStalls)car(u,v+20,i);
  return;
 }
 if(kind==='records'){
  rect(0,0,w,d,h);
  over(0,v+1.78,w+1.53,3.63,2.83,h+.03);
  for(const u of [-65,-36,-8,8,36,65])rect(u,v+2.36,1.01,1.24,2.9);
  return;
 }
 if(kind==='thrifty'){
  rect(0,0,w,d,h);
  over(0,v+3.18,w+1.64,6.5,3.11,h+.03);
  over(-65,v+9.2,1.64,9.6,2.26,9);
  over(0,v+1.4,18,2.59,2.55,3.12);
  for(const u of [-62,-11,11,64])rect(u,v+4.65,1.25,1.53,3.15);
  rect(44,v+1.93,31,3.3,1.12);
  return;
 }
 if(kind==='can-am'){
  rect(0,0,w,d,h);
  for(const x of studioEntrances)over(x,v+4,21,8,2.72,6.27);
  for(const [x,i] of studioParking)car(x,v+17,i);
  for(const x of [-70,-54])rect(x,v+7,.87,.87,1.05);
  return;
 }
 if(kind==='tennis'){
  rect(0,0,2*tennisCourt.net+1,.75,1.14);
  for(const s of [-1,1]){
   rect(0,s*tennisCourt.screen,62,.6,2.38);
   rect(32,s*32,1.6,1.6,9.28);
   rect(-31,s*33,1.6,1.6,9.28);
   rect(s*29,0,3,15,1.13);
  }
  return;
 }
 if(kind==='fitness'){
  rect(0,-6,w,d-12,h);
  rect(0,v-6,w,12,5.84);
  rect(0,v-2,54,16,10.11,false,5.76);
  over(0,v+2,37,8.5,2.96,3.25);
  for(const s of [-1,1]){
   rect(s*23,v+1,7.8,2,6.2);
   rect(s*44,v+4,31,4,1.02);
    }
  for(const [x,i] of gymParking)car(x,v+19,i);
  return;
 }
 if(kind==='basin-board'){
  const s=o.boardScale;
  const panel=(u,v,w,d,b,t)=>over(u*s,v*s,w*s,d*s,b*s,t*s);
  for(const u of [-11.18,.58])panel(u,6,1.12,1.47,0,10.126);
  for(const u of [-16.1,-14.76])panel(u,2,.76,1.25,0,8.4);
  panel(-15.43,4.27,2.09,6,2.18,2.9);
  panel(-5.3,5.93,10.94,1.26,2.74,10.01);
  panel(0,7.13,35,1.47,1.92,2.854);
  rect(-19.7,11.94,8.77,1.84,1.03);
  return;
 }
 if(kind==='woods'){
  rect(0,12-v,w,24,h);
  for(const s of [-1,1]){
   const x=s*(w/2-12);
   rect(x,12,24,d-24,h);
   rect(s*13,v+4,3,3,3.56);
   rect(x,v+5.7,24,6,1.26);
   rect(s*13,31,7,26,.92);
   over(x,v+1.52,19,4,2.84,6.81);
   for(const z of [-18,10,38])over(s*15,z,4,20,2.84,6.73);
  }
  over(0,v+4,30,8,3.03,4.2);
  over(0,v+6.55,30.3,1.5,2.62,4.73);
  return;
 }
 if(kind==='benz'){
  // Facing west. Project along Van Nuys onto the arcing window line.
  rect(0,0,w,d,h,false,0,(x,z)=>o.x-x<=showroomFront(z-o.z,v)?h:undefined);
  over(0,v-1.5,w,15,6.48,8.13);
  for(const s of [-1,1])rect(s*23,showroomFront(23,v)+5,1.07,1.07,6.62);
  rect(-26,v+16,1.7,1.59,6.43);
  rect(-26,v+16,13.3,13.3,10.25,true,6.1);
  for(const [i] of showroomRow)car((i-2)*10,v+12.6,i+1);
  return;
 }
 if(kind!=='gelsons')rect(0,0,w,d,kind==='best'?6.33:kind==='toys'?6.98:h);
 switch(kind){
  case 'continental':
   for(const s of [-1,1])rect(-52+s*9.5,v+13,2.1,2.95,9.21);
   over(-52,v+13,26,2.96,8.1,15.4);
   break;
  case 'rockets':
   rect(25,17,17,17,8.84);
   for(const s of [-1,1])over(-7+s*5.5,16,2.1,3.7,h,9.61);
   over(-7,16,34,2.6,9.35,14.44);
   for(const x of [-23,9])rect(x,v+6.8,4.1,4.1,2.83,true);
   break;
  case 'seven':{
   const s=id==='seven-sherman'?1:-1,x=s*(w/2-4.2);
   rect(x,v+6.5,1.6,1.6,4.56);
   rect(x,v+6.5,14.92,14.92,8.98,true,4.3);
   rect(s*(w/2-10),v+1.8,9,3.44,1.92);
   over(0,0,w+3.44,d+5,2.98,h);
   break;
  }
  case 'plaza-tacos':
   for(const x of [-24,-8,8,24])rect(x,v+7.53,2.64,2.74,3.84);
   over(0,v+7.52,w,3.12,3.61,4.31);
   over(0,v+1,22,18,3.7,7.34);
   for(const s of [-1,1])rect(-19+s*6.66,v+20,1.12,1.99,7.45);
   over(-19,v+20,15,2.29,2.77,7.61);
   break;
  case 'cvs-balboa':
   if(!o.compactLot)for(const [index] of pharmacyStalls)car(91+(index-3.5)*10,-16,index+1);
   if(!o.compactLot)for(const [u,v] of [[52,43],[123,43],[130,-5]])rect(u,v,5,5,.85);
   for(const s of [-1,1])rect(s*18.95,v+2.42,3.68,5,4.04);
   over(0,v+3.55,43,6.22,3.47,h);
   break;
  case 'food':
   over(0,v+2.22,w+2,13,3.08,4.04);
   over(0,v-2,65,16,3.57,h);
   for(const s of [-1,1]){
    rect(s*51,v+1,3.52,3.27,5.22);
    rect(s*33.75,v+2.65,25.5,4.31,1.12);
   }
   break;
  case 'toys':
   over(0,v-4,w+1,13,2.9,h);
   over(0,v+3,89,5.4,3.15,8.26);
   for(const s of [-1,1]){
    rect(s*31.5,v+4.34,8.43,1.31,5.95);
    rect(-45,v+13+s*8,1.29,1.45,5.4);
    car(s*30,v+14,s<0?1:2);
   }
   over(-45,v+13,2.07,26.5,5.26,8.71);
   break;
  case 'best':
   rect(0,v-.37,56,10.64,h+1.85,false,0,(x,z)=>h+1.85*(1-Math.abs(z-o.z)/28));
   over(0,v+6.12,56,6.97,3.01,3.72);
   for(const s of [-1,1])car(s*37,v+14,s<0?1:2);
   break;
  case 'gelsons':{
   const {ceiling,portal,jamb}=vanNuysMarket;
   over(0,0,w,d,ceiling,h);
   rect(0,-v+.55,w,1.1,ceiling);
   for(const s of [-1,1]){
    rect(s*(w/2-.55),0,1.1,d,ceiling);
    rect(s*(w+portal)/4,v-.5,(w-portal)/2,1.42,ceiling);
    rect(s*26.66,v+6,.69,.73,2.25);
   }
   over(0,v-.5,portal,1.42,jamb,ceiling);
   for(const item of groceryFootprints){
    rect(...marketLocal(item.u,item.v),2*(item.d+.13)/.31,2*(item.w+.13)/.31,item.height);
   }
   for(const [u,z] of serviceCounters)rect(u,z,9,41,1.53);
   over(0,v+3.12,54.46,6.42,2.18,4.07);
   rect(37,v+18,33,3.26,1.85);
   car(-38,v+16.59);
   for(const [i] of marketStalls)car((i-3.5)*10,96,i+1);
   break;
  }
  case 'western':
   rect(w/2-12,v-12,24.6,24.6,10.91);
   over(0,v+2.26,w,4.51,2.62,3.23);
   over(w/2+2.26,0,4.51,d,2.62,3.23);
   break;
  case 'printer':
   over(0,v+1.4,w,4.9,3.02,5);
   break;
  case 'dojo':
   over(0,v+1.74,48,3.79,3.47,4.24);
   break;
 }
}
