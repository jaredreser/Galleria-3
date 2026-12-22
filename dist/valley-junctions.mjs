import {balboaX,vanNuysX,vanNuysVenturaX,shermanZ,airportHayvenhurstX,hayvenhurstTurn,victoryZ,burbankZ} from './valley-grid.mjs';
import {venturaCenterZ} from './road-grid.mjs';

// Ventura at Sepulveda and at Hayvenhurst have their original hand-built
// signals. The remaining fourteen crossings share one set of street blades.
const streets=[
 ['Balboa Bl',balboaX,30],['Hayvenhurst Av',airportHayvenhurstX,23],
 ['Sepulveda Bl',501,38],['Van Nuys Bl',vanNuysX,32]
];
const crossings=[
 ['Sherman Way',shermanZ,29],['Victory Bl',victoryZ,31],
 ['Burbank Bl',burbankZ,26],['Ventura Bl',0,40]
];
export const valleyJunctions=crossings.flatMap(([east,cz,halfZ],row)=>
 streets.flatMap(([north,baseX,w],col)=>{
  if(row===3&&(col===1||col===2))return [];
  const hay=col===1,ventura=row===3;
  if(hay&&row===2)return [{north:'Balboa Bl',east:'Hayvenhurst Av',x:balboaX,z:hayvenhurstTurn.z,
   halfX:30,halfZ:hayvenhurstTurn.halfWidth,missing:'W',slope:0}];
  const x=ventura&&col===3?vanNuysVenturaX:baseX;
  const z=ventura?venturaCenterZ(x):row===2&&col===0?-1420:cz;
  return [{north,east,x,z,halfX:w,halfZ,
   missing:hay?['','S'][row]:null,slope:ventura?.06:0}];
 }));
