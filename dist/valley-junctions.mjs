import {balboaX,vanNuysX,shermanZ,airportHayvenhurstX,victoryZ,burbankZ} from './valley-grid.mjs';
import {venturaCenterZ} from './road-grid.mjs';

// The two detailed Ventura intersections at Sepulveda and Hayvenhurst
// already have signals. The missing leg of a tee is named by approach.
const streets={
 Balboa:['Balboa Bl',balboaX,30],Hayvenhurst:['Hayvenhurst Av',airportHayvenhurstX,23],
 Woodley:['Woodley Av',-175,18],Sepulveda:['Sepulveda Bl',501,38],
 Kester:['Kester Av',1160,18],VanNuys:['Van Nuys Bl',vanNuysX,32],Woodman:['Woodman Av',2520,19]
};
const crossings={
 Sherman:['Sherman Way',shermanZ,29],Victory:['Victory Bl',victoryZ,31],
 Burbank:['Burbank Bl',burbankZ,26],Ventura:['Ventura Bl',0,40],
 Oxnard:['Oxnard St',-2240,18],Vanowen:['Vanowen St',-3530,19],Moorpark:['Moorpark St',135,15]
};
function junction(ns,ew,missing){
 let [north,x,halfX]=streets[ns],[east,z,halfZ]=crossings[ew];
 let slope=0;
 if(ew==='Ventura'){z=venturaCenterZ(x);slope=.06}
 if(ew==='Burbank'){
  if(ns==='Balboa'){z=-1641;slope=.176}
  if(ns==='Hayvenhurst'){x=-1060;z=-1352;halfX=22}
 }
 if(ew==='Victory'&&ns==='Woodley')x=-790;
 return {north,east,x,z,halfX,halfZ,missing,slope};
}
export const valleyJunctions=[
 ...['Balboa','Hayvenhurst','Woodley','Sepulveda','Kester','VanNuys','Woodman'].map(x=>junction(x,'Sherman')),
 ...['Balboa','Sepulveda','Kester','VanNuys','Woodman'].map(x=>junction(x,'Vanowen')),
 ...['Balboa','Woodley','Sepulveda','Kester','VanNuys'].map(x=>junction(x,'Victory')),
 junction('Hayvenhurst','Victory','S'),junction('Woodman','Victory','S'),
 junction('Sepulveda','Oxnard','W'),junction('Kester','Oxnard'),junction('VanNuys','Oxnard'),
 ...['Balboa','Sepulveda','Kester','VanNuys'].map(x=>junction(x,'Burbank')),
 junction('Hayvenhurst','Burbank','N'),junction('VanNuys','Moorpark'),
 junction('Balboa','Ventura'),junction('VanNuys','Ventura')
];
