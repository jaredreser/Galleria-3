// 4444 Van Nuys. Local u points south along the boulevard and v points
// west toward it. The extra depth and the south apron keep the drive lane
// off the street. Heights are in metres, horizontal distances in plan units.
export const burgerLot=[32,-25.5,204,174];
export const dining={
 ceiling:3.6,roof:5.24,portal:6.72,
 kitchen:[0,-24,64,34],counter:[-8,-1,43,6.3,1.04],
 fountain:[25,-2,10,7,2.18],station:[16.6,-2,3,8,1.29],
 vents:[[-12,-26],[9,-26]],
 booths:[[-24,10],[-24,22],[-24,34],[-10.5,11],[-10.5,26],[23,31]],
 patio:[[48,30],[48,-3],[48,-21],[48,-39]],
 palms:[[16,54,13.6,18],[28,56,14.1,-14]],
 rearPalms:[[-56,-94,12],[14,-95,15],[87,-96,11.7]],
 marquee:[58,51],order:[67,-23],
 windows:[-19,17],
 parking:[[-62,105,2],[-32,105,7],[28,105,4]]
};
// The same entry and canopy wrap around the west and south walls.
// Each span is measured from the portal centre along its facade.
export const entrances=[
 {u:0,v:41,dir:0,ends:[-32,32],shades:[[-20,18],[20,18]]},
 {u:32,v:11,dir:1,ends:[-30,52],shades:[[-19,17],[19,17]]}
];
export function onFacade({u,v,dir},s,t,w,d){
 if(dir===3)return [u-t,v+s,d,w];
 return dir?[u+t,v-s,d,w]:[u+s,v+t,w,d];
}
export function burgerFootprint(site,rect){
 const {w,d}=site,{ceiling,roof,portal,booths,patio,palms,parking}=dining;
 rect(0,0,w,d,roof,false,ceiling);
 rect(...dining.kitchen,roof);
 rect(-31.5,17,1,48,roof);
 rect(...dining.counter);
 rect(...dining.fountain);
 rect(...dining.station);
 for(const [u,v] of dining.vents)rect(u,v,9,7,roof+.76,false,roof);
 for(const f of entrances){
  const [a,b]=f.ends;
  for(const [l,r] of [[a,-4.25],[4.25,b]])rect(...onFacade(f,(l+r)/2,-.5,r-l,1),roof);
  rect(...onFacade(f,0,2,19,10),portal,false,3.19);
  for(const side of [-1,1])rect(...onFacade(f,side*7,4.8,4.6,4.4),portal);
  for(const [s,len] of f.shades)rect(...onFacade(f,s,1.85,len,3.7),3.77,false,2.52);
 }
 for(const [u,v] of booths)rect(u,v,10,9.3,1.21);
 for(const [u,v] of patio){
  rect(u,v,10.4,10.4,.86,true);
  rect(u,v,1,1,2.36);
  rect(u,v,12.4,12.4,2.7,true,2.18);
 }
 for(const [u,v] of palms)rect(u,v,2.6,2.6,1.35,true);
 for(const [u,v] of dining.rearPalms)rect(u,v,2.6,2.6,1.35,true);
 rect(...dining.marquee,2.6,17,2.97);
 rect(...dining.order,3.8,10,2.37);
 for(const v of dining.windows){
  rect(-33.2,v,2.4,10,2.52);
  rect(-33.85,v,3.7,13,3.77,false,2.52);
 }
 for(const [v,u,i] of parking)rect(u,v,i%3?15.4:13.8,6.2,i%4?1.41:1.61);
}
