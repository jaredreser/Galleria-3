// A banked concrete oval with a continuous, rideable rim. Heights fall
// smoothly back to park level on the grass outside the track.
export const velodrome={x:-1628,z:-2022,rx:158,rz:95,inner:.77};
export function trackHeight(r,a){
 const amount=r<velodrome.inner?0:r>1?(1.095-r)/.095:(r-velodrome.inner)/(1-velodrome.inner);
 return Math.max(0,amount)*(.23+1.24*Math.cos(a)**2);
}
export const gardenSign={x:-654,z:-2191};
export const teePosts=[-54,-27,0,27,54];
export function rangeSolids(rect){
 // The open stalls and turf stay accessible. Only the side and end nets,
 // tee dividers, shade posts and the small sign carry a collision.
 for(const side of [-1,1])rect(side*69,-6,1.1,122,8.9);
 rect(0,-66,139,.95,8.9);
 for(const x of teePosts){
  rect(x,55,1,1,3.74);
  rect(x,43,.72,11,.72);
 }
 rect(0,50,112,19,3.86,false,3.44);
 rect(0,59.1,47,1,3.6,false,2.46);
 for(const x of [-13.5,13.5,-40.5,40.5])rect(x,43,.6,11,.72);
 rect(61,59,6,8,1.92);
}
export const gardenPool={x:-528,z:-1965,rx:142,rz:88};
export function pondRadius(a){return 1+.091*Math.cos(3*a)+.082*Math.sin(5*a)-.09*Math.sin(2*a)}
export function pondEdge(a,r=1){
 const {x,z,rx,rz}=gardenPool,t=r*pondRadius(a);
 return [x+rx*Math.cos(a)*t,z+rz*Math.sin(a)*t];
}
export const moonBridge={x:-595,z:-1969,width:11,length:181};
export function gardenBridgeHeight(z){
 const t=2*(z-moonBridge.z)/moonBridge.length;
 return .129+1.02*Math.max(0,1-t*t);
}
// Local offsets from the Van Nuys Sherman Oaks Recreation Center.
export const recreationCenter={x:1234,z:-877,courts:[[-37,-101],[37,-101]],fields:[45,204]};
export const tennisCourt={baseline:11.8872/.31,services:6.4008/.31,doubles:5.4864/.31,singles:4.1148/.31,
 net:6.4008/.31,screen:59};
function parkFixture(x,z){
 const {courts,fields}=recreationCenter;
 for(const [u,v] of courts){
  const dx=Math.abs(x-u),dz=Math.abs(z-v);
  if(dx<tennisCourt.net+.6&&dz<.85||dx<31.6&&Math.abs(dz-tennisCourt.screen)<.85)return true;
 }
 for(const v of fields){
  if(Math.abs(x)<17&&Math.abs(z-v-65)<.85)return true;
  if(Math.abs(Math.abs(x)-42)<15.4&&Math.abs(z-v-45)<4.5)return true;
 }
 return Math.abs(x+96)<1.6&&Math.abs(z+24)<20.3;
}
export function parkFloor(x,z,vehicle=false){
 if(!vehicle&&Math.abs(x-recreationCenter.x)<105&&Math.abs(z-recreationCenter.z)<298&&
  parkFixture(x-recreationCenter.x,z-recreationCenter.z))return null;
 if(Math.abs(x-velodrome.x)<velodrome.rx*1.1&&Math.abs(z-velodrome.z)<velodrome.rz*1.1){
  const q=velodrome,u=(x-q.x)/q.rx,v=(z-q.z)/q.rz,r=Math.hypot(u,v);
  if(r<1.095)return trackHeight(r,Math.atan2(v,u));
 }
 if(x<-345&&x>-710&&z<-1858&&z>-2075){
  const b=moonBridge;
  if(Math.abs(x-b.x)<=b.width/2&&Math.abs(z-b.z)<=b.length/2)return gardenBridgeHeight(z);
  if(x>=-587&&x<=-517&&z>=-2050&&z<=-2032)return .22;
  const q=gardenPool,u=(x-q.x)/q.rx,v=(z-q.z)/q.rz;
  if(!vehicle&&Math.hypot(u,v)<pondRadius(Math.atan2(v,u))){
   if(Math.hypot((x+465)/40,(z+1967)/27)<1)return .108;
   return null;
  }
 }
}
