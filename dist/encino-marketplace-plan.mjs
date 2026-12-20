// The SW rotunda, angled coffee shop, east entry and sign are all local
// to infill-25. +u points toward Hayvenhurst, -v points toward Ventura.
// The same 20 m shell survives the change of tenants at 16461 Ventura.
export const rotunda=Object.freeze({u:6.25,v:-6.25,r:3.68,eave:8.14,peak:9.39});
export const monument=Object.freeze({u:13.15,v:-13.85,angle:Math.PI/4});
export const marketPalms=Object.freeze([[12.38,-7.15,11.98],[9.73,-13.32,10.74]].map(Object.freeze));
export const eastPortal=Object.freeze({u:-10,v:1.95,span:6.08,pier:2.34});
export const marketFountain=Object.freeze({u:-8.39,v:-9.25});
export const shopOutline=Object.freeze([
 [-8.33,-4.86],[-4.19,-9],[3.78,-9],
 ...Array.from({length:17},(_,i)=>{
  const a=(-132+174*i/16)*Math.PI/180;
  return [rotunda.u+rotunda.r*Math.cos(a),rotunda.v+rotunda.r*Math.sin(a)];
 }),
 [9,-3.78],[9,10],[-8.33,10],[-8.33,5],[-10,5],[-10,-1.1],[-8.33,-1.1]
].map(Object.freeze));

function signLocal(u,v){
 const dx=u-monument.u,dz=v-monument.v;
 return [(dx+dz)*Math.SQRT1_2,(dz-dx)*Math.SQRT1_2];
}
function mainRoof(u,v){
 const r=Math.hypot(u-rotunda.u,v-rotunda.v);
 if(r<=4)return rotunda.peak-(rotunda.peak-rotunda.eave)*Math.min(r/3.92,1)+.11;
 if(u>=-9.78&&u<=-7.53&&Math.abs(v-eastPortal.v)<=1.61)return 10.51;
 if(u<=-6.4&&Math.abs(v-eastPortal.v)<=3.33)return 8.55;
 if(u>5.31&&v>6.51)return 7.74;
 if(u< -6.54&&v< -2.84&&v> -6.29)return 7.55;
 return 6.54;
}
// The portico is recessed and the display cases are closed. On foot the
// visitor can step beneath the arch or pergola and approach the doors.
export function marketplaceBlocked(u,v,floor,body,vehicle){
 if(floor+body<-.05)return false;
 const h=floor+body;
 if(!vehicle){
  const [a,b]=signLocal(u,v);
  if(Math.abs(a)<2.76&&Math.abs(b)<.61&&floor<1.78)return true;
  for(const [x,z,top] of marketPalms){
   const r=Math.hypot(u-x,v-z);
   if(r<.42&&floor<top||r<1.73&&floor<top+.68&&h>top-1.1)return true;
  }
  if(Math.hypot(u-marketFountain.u,v-marketFountain.v)<1.22&&floor<1.88)return true;
 }
 if(u>11.48&&u<13.21&&v> -10.99&&v< -5.84&&floor<.96&&!vehicle)return true;
 if(u>10.22||u< -10.25||v>10.25||v< -10.22)return false;
 if(floor>=mainRoof(u,v)+.05)return false;
 if(Math.hypot(u-rotunda.u,v-rotunda.v)<3.96)return true;
 const side=u< -8.56,offset=Math.abs(v-eastPortal.v);
 if(side&&offset<3.27)return offset>1.87||h>3.01+Math.sqrt(Math.max(0,1.87**2-offset**2));
 if(u< -4&&v< -4.5&&u+v< -13.43){
  // Three pergola supports and its roof, open at sidewalk level.
  const a=(u-v-.67)*Math.SQRT1_2,b=(-u-v-13.19)*Math.SQRT1_2;
  return Math.abs(a)<3.06&&b<1.76&&(h>3.39||b>1.04&&[0,2.52].some(x=>Math.abs(Math.abs(a)-x)<.31));
 }
 return !side&&u<9.26&&v> -9.26;
}
export function marketplaceTop(u,v,vehicle){
 let y;
 if(!vehicle){
  const [a,b]=signLocal(u,v);
  if(Math.abs(a)<3.14&&b> -1.13&&b<.21)y=.37;
  if(Math.abs(a)<2.76&&Math.abs(b)<.61)y=1.78;
  if((u>11.41&&u<13.33&&v> -11.02&&v< -5.53)||(u>8&&u<10.76&&v> -11.54&&v< -9.49))y=1.245;
  for(const [x,z,h] of marketPalms)if(Math.hypot(u-x,v-z)<1.94)y=h+.93;
  if(Math.hypot(u-marketFountain.u,v-marketFountain.v)<1.22)y=1.88;
 }
 if(u>10.29||u< -10.46||v>10.26||v< -10.61)return y;
 if(Math.hypot(u-rotunda.u,v-rotunda.v)<4||
   u<9.46&&u> -8.78&&v> -9.49&&u+v> -13.69||
   u> -8.67&&u< -6.58&&v> -5.51&&v< -3.21||
   u< -8&&Math.abs(v-eastPortal.v)<3.38)return mainRoof(u,v)+.05;
 if(u+v>=-16.04&&u< -4&&v< -4.5&&Math.abs(u-v-.67)<4.66)return 4.42;
 return y;
}
