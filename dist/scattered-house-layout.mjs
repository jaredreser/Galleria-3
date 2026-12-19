// One acre is 4,046.856 m². The informal 63.6 m spacing is measured in the
// game's existing metres, not map-grid units. Named destinations and public
// routes keep their own reservations; empty lawn never changes map bounds.
const M=.31,freeze=Object.freeze;
export const scatteredHouseSpacing=Math.sqrt(4046.8564224);
const step=scatteredHouseSpacing/M;
const rect=b=>[[b[0],b[1]],[b[2],b[1]],[b[2],b[3]],[b[0],b[3]]];
export const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
const hash=(row,col,salt=0)=>{const n=Math.sin(row*127.1+col*311.7+salt*74.7)*43758.5453;return n-Math.floor(n)};
export const scatteredHouseFields=freeze([
 // Keep a broad central green between the restored northwest homes.
 freeze({id:'northwest-meadow',bounds:freeze([-1210,-2340,-760,-2260])}),
 freeze({id:'southeast-meadow',bounds:freeze([810,1135,1190,1470])})
]);

export function scatteredHousePoint(house,u,v){
 const c=Math.cos(house.yaw),s=Math.sin(house.yaw);
 return [house.p[0]+(c*u+s*v)/M,house.p[1]+(-s*u+c*v)/M];
}
export function scatteredHouseLocal(house,x,z){
 const c=Math.cos(house.yaw),s=Math.sin(house.yaw),dx=(x-house.p[0])*M,dz=(z-house.p[1])*M;
 return [c*dx-s*dz,s*dx+c*dz];
}
const bounds=poly=>[Math.min(...poly.map(p=>p[0])),Math.min(...poly.map(p=>p[1])),Math.max(...poly.map(p=>p[0])),Math.max(...poly.map(p=>p[1]))];
export const inside=(u,v,b,margin=0)=>u>=b[0]-margin&&u<=b[2]+margin&&v>=b[1]-margin&&v<=b[3]+margin;
export function scatteredHouseRoofAt(house,u){
 const span=house.width/2+house.eave;
 return house.height+.15+house.roofLift*(house.style==='midcentury'?clamp((u+span)/(2*span),0,1):1-clamp(Math.abs(u)/span,0,1));
}
// Align the existing porches with the short streets and garden courts
// beyond Ventura. Each entry gives degrees about Y and the distance from
// the centre of the house to the nearest edge of its drive in plan units.
const southFronts={
 '20,0':[176,88],'20,1':[186,98],
 '21,0':[348,95],'21,3':[90,110],'21,12':[88,63],'21,13':[183,79],'21,15':[180,65],
 '22,0':[177,89],'22,5':[180,59],'22,6':[180,60],'22,8':[180,74],'22,9':[180,72],'22,15':[262,58],
 '23,0':[357,95],'23,1':[180,102],'23,2':[267,53],'23,3':[0,97],
 '23,5':[0,106],'23,6':[0,95],'23,8':[0,94],'23,11':[270,86],'23,14':[359,89],
 '24,0':[0,85],'24,1':[0,96],'24,4':[0,95],'24,5':[0,87],
 '24,8':[0,49],'24,10':[0,57],'24,11':[0,64],'24,14':[0,90],'24,15':[0,94]
};
function makeHouse(row,col,p){
 const style=['ranch','spanish','midcentury','craftsman'][(row*3+col)%4];
 const front=southFronts[row+','+col];
 const h={id:'scattered-house-'+row+'-'+col,row,col,p:freeze(p),style,
  frontEdge:front?.[1],yaw:front?front[0]*Math.PI/180:
   row<18||row===23&&col===15?([-573,-3620].includes(p[1])?Math.PI:0):(Math.round(hash(row,col,2)*3)*Math.PI/2)+(hash(row,col,3)-.5)*.18,
  width:[13.4,11.8,14.6,11.4][(row*3+col)%4],depth:9.5+hash(row,col,4)*2.0,
  height:style==='spanish'?3.35:3.05,eave:.42,roofLift:style==='midcentury'?1.0:style==='spanish'?1.2:1.65,
  palette:(row+col*3)%6,roofPalette:(row+col)%3};
 const w=h.width/2,d=h.depth/2;
 h.body=freeze([-w,-d,w,d]);h.roof=freeze([-w-h.eave,-d-h.eave,w+h.eave,d+h.eave]);
 h.porch=freeze([-w+1.0,-d-1.75,-w+5.4,-d+.12]);
 h.porchTop=2.74;
 h.posts=freeze([[-w+1.17,-d-1.57],[-w+5.23,-d-1.57]].map(freeze));
 h.chimney=style==='midcentury'?null:freeze([w-2.2,d-2.55,w-1.35,d-1.55]);
 h.chimneyTop=h.height+h.roofLift+.64;
 h.lot=freeze([-w-5.5,-d-7,w+5.5,d+5.5]);
 h.outline=freeze(rect(h.body).map(p=>freeze(scatteredHousePoint(h,...p))));
 h.lotOutline=freeze(rect(h.lot).map(p=>freeze(scatteredHousePoint(h,...p))));
 h.bounds=freeze(bounds(h.lotOutline));
 h.highest=h.chimney?h.chimneyTop:h.height+.15+h.roofLift;
 return freeze(h);
}
// The accepted cells are an authored, stable layout. Full-lot reservations are
// checked in tools/check-scattered-houses.mjs, not rescanned during page load.
// Retain the southern lattice and use closer street frontage spacing by
// the basin and airport. Original row/column IDs keep each house's design.
// This preserves deterministic identities and avoids a costly browser startup.
const acceptedCells=freeze([
 [6,0],[6,6],[6,7],[6,8],[6,9],[6,11],
 [7,6],[7,7],[7,9],[7,11],
 [8,6],[8,7],[8,8],[8,9],
 [9,0],[9,7],[9,8],
 [10,11],
 [11,0],[11,5],[11,11],
 [14,11],
 [17,0],[17,1],[17,2],
 [18,1],[18,3],[18,4],[18,5],[18,6],
 [20,0],[20,1],
 [21,0],[21,3],[21,12],[21,13],[21,15],
 [22,0],[22,5],[22,6],[22,8],[22,9],[22,15],
 [23,0],[23,1],[23,2],[23,3],[23,5],[23,6],[23,8],[23,11],[23,14],[23,15],
 [24,0],[24,1],[24,4],[24,5],[24,8],[24,10],[24,11],[24,14],[24,15],
 [5,0],[7,2],[7,3],[5,5],[7,0],[9,2],[7,4],[7,5]
]);
// The rows at the old airport and basin have moved to residential
// streets. Keep each model's original stable house ID and dimension seed.
const movedCells=acceptedCells.filter(([r,c])=>r<18||r===23&&c===15);
const replacementLots=[
 ...[-2180,-2070,-1960,-1740,-1630,-1520,-1410,-1300,-1190].map(x=>[x,-573]),
 ...[-2170,-2060,-1950,-1740,-1630,-1520,-1410,-1300,-1190].map(x=>[x,-397]),
 ...[2122,2225,2328,2431,2600,2700,2800].map(x=>[x,-3440]),
 ...[2122,2225,2328,2431,2600,2700,2800].map(x=>[x,-3620]),
 ...[2140,2245,2350,2455,2560,2665,2770].map(x=>[x,-4050])
];
const authoredHouseCenters=freeze(Object.fromEntries([['18,3',[-946,183]],['18,5',[-580,60]],
 ...movedCells.map(([r,c],i)=>[r+','+c,replacementLots[i]])]));
const homes=acceptedCells.map(([row,col])=>makeHouse(row,col,authoredHouseCenters[row+','+col]??[
 -1650+100+col*step+(hash(row,col,0)-.5)*23,
 -3600+100+row*step+(hash(row,col,1)-.5)*23
]));
export const scatteredHouses=freeze(homes);
