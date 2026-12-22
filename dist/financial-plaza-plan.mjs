// Generalised from the county building outline at 16830 Ventura. The lot
// faces north, so local +u runs west along Ventura and +v toward the street.
// Compress the east wing and open the entry notch between the two towers.
import {insideStreetRing} from './street-geometry.mjs';
export const plazaOutline=[
 [-68,34],[-61,-15],[-22,-12],[36,-7],[48,-22],[53,-55],[75,-54],[82,-36],
 [79,-19],[66,-4],[65,2],[46,29],[42,29],[42,41],[22,59],[16,59],[12,42],
 [0,42],[-13,56],[-21,56],[-29,39],[-36,53],[-41,53],[-45,37],[-49,37],
 [-58,51],[-63,51]
];
export const plazaCore=[...plazaOutline.slice(10,21),plazaOutline[2],plazaOutline[3]];
export const wingRoof=11.15;
export const plazaSteps=[0,1,2,3,4,5].map(i=>[6,59-i*1.5,18,1.5,.135*(i+1)]);
export const plazaBeds=[[-7,56,6,15,.78],[20,62,7,5,.78],[48,25,6,17,.65],[-48,47,5,11,.55],[72,6,9,12,.63]];
export function plazaSolids(o,rect){
 rect(...o.yard,o.h,false,0,(x,z)=>{
  const u=o.x-x,v=o.z-z;
  if(insideStreetRing(u,v,plazaCore))return o.h;
  if(insideStreetRing(u,v,plazaOutline))return wingRoof;
 });
 rect(11,12,48,23,o.h+1.74);
 rect(6,44,16,13,4.12);
 rect(6,55,20,8,4.62,false,3.73);
 for(const b of [...plazaSteps,...plazaBeds])rect(...b);
 rect(-7,57,4.1,3.5,6.75);
}
