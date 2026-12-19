import {basinWorldBounds} from './sepulveda-basin-plan.mjs';

// Keep the distant landmark anchored to the same sampled silhouette as the
// existing mountain scenery. Plan coordinates are north-up; heights are metres.
export const ridgeSegments=120;
// Carry all scenery, including the stylized mountains, beyond the first
// intersection of the view ray with the enlarged world's padded perimeter.
export function northernSceneryExpansion(dx,dz){
 const [w,n,e,s]=basinWorldBounds,edgeX=dx>=0?e+450:w-450;
 const rx=Math.abs(dx)<1e-8?Infinity:(edgeX-360)/dx;
 const rz=Math.abs(dz)<1e-8?Infinity:((dz<0?n-700:s+450)-385)/dz;
 return Math.max(0,Math.min(rx,rz)-2700);
}
// West-to-east elevation samples (metres) from the three transects in
// tools/reference/valley/extras.json. Blend the two sides on the east
// and west horizons. Compress relief along with horizontal distance.
const santaMonica=[529,484,494,508,457,433,403,433,408,381,330,380,366,340,325,400,368,368,344];
const south=[553,511,494,453,425,424,408,433,407,413,394,390,401,387,383,382,402,368,344];
const north=[552,567,638,694,712,820,905,884,969,1050,1025,954,998,1095,1150,1179,1104,1208,1151];
const clamp=t=>Math.min(1,Math.max(0,t));
function profile(samples,x){
 const u=clamp((x+1)*.5)*(samples.length-1),i=Math.min(samples.length-2,Math.floor(u));
 return samples[i]+(samples[i+1]-samples[i])*(u-i);
}
export const ridgeColors=[0x798a9b,0x737e79,0x707850];
export function ridgeVertex(layer,index){
 const angle=(index%ridgeSegments)/ridgeSegments*Math.PI*2;
 const dx=Math.sin(angle),dz=Math.cos(angle),phase=layer*2.18;
 const fold=Math.sin(11*angle+phase)+.56*Math.sin(21*angle+phase)+.29*Math.cos(49*angle);
 const radius=4300-layer*800+northernSceneryExpansion(dx,dz)+45*fold;
 const bearing=Math.sin(angle+.072*(layer-1));
 const n=(profile(north,bearing)-220)*[.38,.27,.151][layer];
 const s=(profile(layer===2?south:santaMonica,bearing)-190)*[.745,.626,.437][layer];
 const sides=1-Math.abs(dz),t=clamp(.5-dz*1.65);
 const height=(s+(n-s)*t)*(1-sides*sides*.54)+12*fold+9*Math.cos(angle*6+phase)+8;
 return {p:[360+radius*dx,385+radius*dz],height,angle,radius};
}
// Bring foothills forward on the spurs and back in ravines. Keeping the
// crest and face together also anchors the lookout in both world variants.
export function ridgeSection(layer,i){
 const {p,angle:a,height:h,radius:r}=ridgeVertex(layer,i);
 const run=(layer===2?185:550)+Math.sin(15*a+layer)*40;
 const at=(d,f)=>[[360+(r-d)*Math.sin(a),385+(r-d)*Math.cos(a)],f];
 return [[p,h],at(run*.53,h*(.49+.14*Math.sin(25*a+layer))),at(run,-3)];
}

// San Vicente's former Nike radar/control tower has a broad, square platform
// on a southwest peak, beyond the playable map, distinct from palm crowns.
// This is a compressed scenic placement, not a surveyed geographic coordinate.
const summit=ridgeVertex(2,107);
export const nikeRadarLandmark=Object.freeze({
 id:'san-vicente-nike-tower',p:Object.freeze(summit.p),baseHeight:summit.height-.18,
 height:16.2,platformHeight:13.8,platformWidth:12.4,postRadius:.54
});
