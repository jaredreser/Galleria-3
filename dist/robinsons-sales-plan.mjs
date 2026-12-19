import {gridMetres} from './district-plan.mjs';
import {mallFloorRise as rise} from './north-garage-stairs.mjs';

// Reconstructed selling floors in the existing shell. Dimensions are metres,
// positions use the mall grid. The island behind each entrance leaves the
// centre route open, including the full north/south passage to Ventura.
export const departments=[
 ['Handbags','Accessories','Cosmetics','Fine Gifts'],
 ['The Pink Room','Sportswear','Shoe Salon','Designer Dresses'],
 ['Children’s Center','Young World','Toyland','Baby Shop']
];
const byFloor=[[],[],[]];
function place(f,type,dept,x,z,w,d,turn=0){
 const yaw=turn*Math.PI/2;
 byFloor[f].push({f,type,dept,p:[x,z],w,d,yaw,dx:((turn%2?d:w)*.5+.16)/gridMetres,dz:((turn%2?w:d)*.5+.16)/gridMetres});
}
for(let f=0;f<3;f++){
 // The first pair are display windows in the two wings of the fascia.
 for(const side of [-1,1])place(f,'window',side<0?0:1,200+side*10.7,378.85,3.38,1.53,2);
 place(f,'case',0,155, f===2?371.9:f===1?380.4:373.1,6.48,.95);
 place(f,'case',1,253, f===1?384:371.95,6.48,.76);
 // The exterior enamel wall at 425 is inside the two upper outlines.
 const south=422.73;
 place(f,'case',2,156,south,6.48,.95,2);
 place(f,'case',3,269,south,5.44,.95,2);
 // The east cross aisle is kept clear from x 219 to the stair entrance.
 place(f,'column',0,176,402,.88,.88);
 place(f,'column',1,219,406,.88,.88);
 place(f,'table',0,185,390,3.02,1.37);
 place(f,'table',1,214,391.5,2.84,1.38,2);
 place(f,'desk',2,186,414,3.46,1.11);
 place(f,'island',3,266,401,3.35,1.56,1);
 place(f,'island',2,148,407,3.35,1.56,3);
}
place(0,'table',2,161,395,3.23,1.5,1);
place(0,'wrap',3,213,416,3.05,1.45,2);
// The deep boulevard room already has six fragrance, jewellery and watch
// islands. These new displays stand in the open side aisles between them.
for(const [type,dept,x,z,w,d,turn] of [
 ['island',0,87,451,3.5,1.84,1],['table',1,121,442,3.67,1.46,2],
 ['table',0,149,459,3.43,1.49,1],['wrap',3,153,482,3.33,1.55,0],
 ['island',2,239,456,3.33,1.68,3],['table',1,267,486,3.55,1.51,2],
 ['case',0,95,498,7.11,.95,2],['case',3,247,498,6.84,.95,2],
 ['desk',3,90,481,3.66,1.14,0]
])place(0,type,dept,x,z,w,d,turn);
for(const x of [105,166,233,283])for(const z of [443,478])place(0,'column',0,x,z,.77,.77);
for(let f=1;f<3;f++){
 place(f,'rounder',0,164,394,1.99,1.99);
 place(f,'rounder',1,214,415,2.08,2.08);
 place(f,'rack',3,187,403,3.41,1.11,1);
 place(f,'rack',1,151,391.75,3.21,1.11,2);
 place(f,'bench',2,163,411,2.34,1.03,1);
 place(f,'rack',3,227,421.9,3.12,1.11,2);
 place(f,'table',2,132,392,3.04,1.44,3);
}
export const salesFloors=byFloor;
export function salesFixture(x,z,previous){
 if(z<368||z>501||x<55||x>301)return false;
 const floor=Math.round(previous/rise);
 if(!byFloor[floor]||Math.abs(floor*rise-previous)>.34)return false;
 // Only the ground floor continues through the opening to Ventura.
 if(floor>0&&z>=423.59&&z<=429&&x>=108&&x<=284)return true;
 for(const {p,dx,dz} of byFloor[floor])if(Math.abs(x-p[0])<dx&&Math.abs(z-p[1])<dz)return true;
 return false;
}
