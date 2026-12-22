// Condensed control points traced from LA County TIGER/Line 2025.
// See tools/reference/valley for the original geographic relationships.
// Positions use the existing .31 m plan grid. North is negative Z. The
// Galleria block keeps its full size, including the ramps and parking decks.
export const valleyBounds=Object.freeze([-1815,-3090,2035,1480]);
export const balboaX=-1420,vanNuysX=1080,vanNuysVenturaX=1560,victoryZ=-2240,shermanZ=-2700,burbankZ=-1480;
export const airportHayvenhurstX=-1200;
// From Ventura, bend west along the south edge of the dam, short of
// the embankment. The T and the road share the same curb coordinates.
export const hayvenhurstTurn={x:-1060,z:-884,halfWidth:22,radius:60};
export const north405=valleyBounds[1]+50;
export const tunnel=Object.freeze({z:shermanZ,west:-1150,westPortal:-935,eastPortal:-435,east:-220,
 halfWidth:29,floor:-5.8,ceiling:-.6});
export function tunnelHeight(x){
 const t=Math.max(0,Math.min(1,(x-tunnel.west)/(tunnel.westPortal-tunnel.west),(tunnel.east-x)/(tunnel.east-tunnel.eastPortal)));
 // Ease the breakover points, retaining a steady grade for the middle.
 return tunnel.floor*(t<.16?t*t/.32:t>.84?.84-(1-t)*(1-t)/.32:t-.08)/.84;
}
export const inCut=(x,z)=>x>tunnel.west&&x<tunnel.east&&Math.abs(z-tunnel.z)<=tunnel.halfWidth;
export function tunnelSupport(x,z,previous,height=1.64){
 if(!inCut(x,z))return undefined;
 const covered=x>=tunnel.westPortal&&x<=tunnel.eastPortal;
 if(covered&&previous>tunnel.ceiling)return undefined;
 if(Math.abs(z-tunnel.z)>tunnel.halfWidth-1.5)return null;
 const h=tunnelHeight(x);
 if(covered&&h+height>tunnel.ceiling-.08)return null;
 return Math.abs(previous-h)<.6?h:null;
}
export function tunnelCeiling(x,z,previous){
 return previous<tunnel.ceiling&&inCut(x,z)&&x>=tunnel.westPortal&&x<=tunnel.eastPortal?tunnel.ceiling:Infinity;
}
export const tunnelCuts=[[tunnel.west,tunnel.westPortal],[tunnel.eastPortal,tunnel.east]].map(([w,e])=>[
 [w,tunnel.z-tunnel.halfWidth],[e,tunnel.z-tunnel.halfWidth],[e,tunnel.z+tunnel.halfWidth],[w,tunnel.z+tunnel.halfWidth]
]);
