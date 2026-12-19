import {victoryZ,shermanZ,burbankZ} from './valley-grid.mjs';
// Additional ground-level vehicle routes preserve the historic Camarillo
// foot passage and its era-specific closure. Positions use the district grid.
const freeze=Object.freeze;
export const freewayVehiclePassages=freeze([
 freeze({id:'basin-underpass',name:'Burbank Boulevard',z:burbankZ,halfWidth:33}),
 freeze({id:'victory-underpass',name:'Victory Boulevard',z:victoryZ,halfWidth:35}),
 freeze({id:'vanowen-underpass',name:'Vanowen Street',z:-3530,halfWidth:24}),
 freeze({id:'sherman-underpass',name:'Sherman Way',z:shermanZ,halfWidth:35}),
 // Align with the East Valley street, leaving the historic foot passage
 // separate and restoring solid retaining fill at the former z=-300 portal.
 freeze({id:'north-neighborhood-underpass',name:'Recreation access',z:-415,halfWidth:18}),
 freeze({id:'south-neighborhood-underpass',name:'South neighborhood',z:1100,halfWidth:18})
]);
export const freewayPassageAtZ=(z,margin=0)=>freewayVehiclePassages.find(p=>Math.abs(z-p.z)<p.halfWidth-margin);
