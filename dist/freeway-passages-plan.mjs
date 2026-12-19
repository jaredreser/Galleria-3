import {victoryZ,shermanZ,burbankZ} from './valley-grid.mjs';
// Additional ground-level vehicle routes preserve the historic Camarillo
// foot passage and its era-specific closure. Positions use the district grid.
const freeze=Object.freeze;
export const freewayVehiclePassages=freeze([
 freeze({id:'basin-underpass',name:'Burbank Boulevard',z:burbankZ,halfWidth:33}),
 freeze({id:'victory-underpass',name:'Victory Boulevard',z:victoryZ,halfWidth:35}),
 freeze({id:'sherman-underpass',name:'Sherman Way',z:shermanZ,halfWidth:35})
]);
export const freewayPassageAtZ=(z,margin=0)=>freewayVehiclePassages.find(p=>Math.abs(z-p.z)<p.halfWidth-margin);
