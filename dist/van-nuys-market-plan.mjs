// Local storefront u runs south, v faces west toward Van Nuys. The original
// Encino grocery runs use metres east and south, aligned with Ventura there.
// Align their main aisle with the doors and the coolers with the back wall.
export const vanNuysMarket=Object.freeze({
 id:'gelsons-van-nuys',name:'Gelson’s · Van Nuys',x:1590,z:-20,w:116,d:105,h:6.4,
 ceiling:5.58,portal:10.65,jamb:2.45,
});
const {x,z,w,d,ceiling}=vanNuysMarket;
export const serviceCounters=[[-52,9,'BAKERY'],[52,9,'DELI']];
export const marketLocal=(east,south)=>[(south-17.65)/.31,1.1-d/2+(36.8-east)/.31];
export function vanNuysGroceryPoint(east,south){
 const [u,v]=marketLocal(east,south);
 return [x-v,z+u];
}
export function insideVanNuysMarket(gx,gz,y){
 return y>=-.32&&y<ceiling&&Math.abs(gx-x)<d/2&&Math.abs(gz-z)<w/2;
}
