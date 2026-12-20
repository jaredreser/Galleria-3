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
 // Reserve the airfield and the open plot among the foothill houses.
 freeze({id:'northwest-meadow',bounds:freeze([-1074,-2565,-1010,-2460])}),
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
// Align the existing porches with the lawns and garden courts
// beyond Ventura. Each entry gives degrees about Y and the distance from
// the centre of the house to the nearest edge of its drive in plan units.
const southFronts={
 '21,3':[90,110],'21,12':[88,63],'21,13':[183,79],
 '23,1':[180,102],'23,2':[267,53],'23,3':[0,97],
 '23,5':[0,106],'23,6':[0,95],'23,8':[0,94],'23,14':[359,89],
 '24,0':[0,85],'24,1':[0,96],'24,4':[0,95],'24,5':[0,87],
 '24,8':[0,49],'24,10':[0,57],'24,11':[0,64],'24,14':[0,90],'24,15':[0,94]
};
function makeHouse(row,col,p,facing){
 const style=['ranch','spanish','midcentury','craftsman'][(row*3+col)%4];
 const front=facing??southFronts[row+','+col];
 const h={...(facing?{boulevard:true}:{}),id:'scattered-house-'+row+'-'+col,row,col,p:freeze(p),style,
  frontEdge:front?.[1],yaw:front?front[0]*Math.PI/180:
   (Math.round(hash(row,col,2)*3)*Math.PI/2)+(hash(row,col,3)-.5)*.18,
  width:[13.4,11.8,14.6,11.4][(row*3+col)%4],depth:9.5+hash(row,col,4)*2.0,
  height:style==='spanish'?3.35:3.05,eave:.42,roofLift:style==='midcentury'?1.0:style==='spanish'?1.2:1.65,
  palette:(row+col*(facing?5:3))%6,roofPalette:(row+col)%3};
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
// Keep the established house designs along the foothills. The old
// perimeter subdivisions have given way to the eight main streets.
const retained=[
 [18,3,-946,183],[18,4],[18,5,-580,60],[18,6],
 [21,3],[21,12],[21,13],[22,5],[22,6],[22,8],[22,9],
 [23,1],[23,2],[23,3],[23,5],[23,6],[23,8],[23,11],[23,14],
 [24,0],[24,1],[24,4],[24,5],[24,8],[24,10],[24,11],[24,14],[24,15,1538,1409]
];
const foothills=retained.map(([row,col,x,z])=>makeHouse(row,col,x!==undefined?[x,z]:[
 -1650+100+col*step+(hash(row,col,0)-.5)*23,
 -3600+100+row*step+(hash(row,col,1)-.5)*23
]));

// Infill only the open stretches between Ventura and Burbank. Distance
// from the curb, roof, front garden and driveway all use the same heading.
function frontage(row,x,halfWidth,plots){
 return plots.map(([side,z,edge],i)=>makeHouse(row,i,
  [x+side*(halfWidth+edge),z],[side*90,edge]));
}
// Face across the diagonal segment of Van Nuys rather than due east/west.
function bend(i,x,side,edge){
 const slope=124/245,z=-112+(x-1200)*slope;
 const offset=side*(32+edge)/Math.hypot(1,slope);
 return makeHouse(33,i,[x+slope*offset,z-offset],[(side>0?180:0)-Math.atan(slope)*180/Math.PI,edge]);
}
export const boulevardHomes=freeze([
 ...frontage(30,-1420,30,[[-1,-988,56],[-1,-871,62],[-1,-753,54],[1,-748,60],[1,-280,59],[-1,10,57]]),
 ...frontage(31,-1060,22,[[-1,-309,58],[1,-352,63],[1,-232,54],[-1,-118,66],[1,-101,57]]),
 ...frontage(32,1080,32,[[-1,-1270,54],[-1,-326,55]]),
 bend(0,1251,-1,65),bend(1,1281,1,63),bend(2,1387,1,64)
]);
export const scatteredHouses=freeze([...foothills,...boulevardHomes]);
