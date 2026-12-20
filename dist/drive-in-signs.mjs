import {sun,del,taco,jack,background,portrait,kentucky,fried,chicken} from './drive-in-artwork.mjs';
import {path} from './valley-signs.mjs';

// The paint is shared by both sides of the pylon and reused on the building.
// Keep the curves in canvas coordinates, including the counters of the letters.
function ink(g,contours,color){
 g.beginPath();
 for(const [first,...segments] of contours){
  g.moveTo(...first);
  for(const p of segments){
   if(p.length===2)g.lineTo(...p);
   else if(p.length===4)g.quadraticCurveTo(...p);
   else g.bezierCurveTo(...p);
  }
  g.closePath();
 }
 g.fillStyle=color;
 g.fill('evenodd');
}
function fit(g,[a,b,c,d],x,y,w,h,paint){
 g.save();g.translate(x,y);g.scale(w/(c-a),h/(d-b));g.translate(-a,-b);
 paint();g.restore();
}
const box=[0,0,386,386],blue='#0091bc',white='#fff';
function jackMark(g,x,y,size){
 fit(g,box,x,y,size,size,()=>{for(const [color,curves] of jack)ink(g,curves,color)});
}
export function jackPole(g,w,h){
 g.scale(w/100,h/100);
 jackMark(g,0,0,100);
}
export function jackCabinet(g,w,h){
 // The wall installation has an upright red square. Its lettering runs uphill.
 g.scale(w/100,h/100);
 g.fillStyle=white;g.fillRect(-2,-2,104,104);
 g.translate(50,50);g.rotate(Math.atan(42.236/122.929));
 jackMark(g,-57,-57,114);
}
function tacoMark(g,stack){
 // One set of contours for both the long fascia and the stacked road sign.
 const disk=stack?[49,33,290,290]:[139,40,203,203];
 const top=stack?[378,56,645,242]:[374,54,470,176];
 const lower=stack?[56,347,971,264]:[875,44,718,194];
 fit(g,[278,80,684,486],...disk,()=>{for(const [c,p] of sun)ink(g,p,c)});
 fit(g,[748,108,1688,460],...top,()=>ink(g,del,white));
 fit(g,[1750,88,3186,476],...lower,()=>ink(g,taco,white));
}
export function tacoPole(g,w,h){
 g.scale(w/1077,h/657);
 g.fillStyle=blue;g.fillRect(-40,-34,1157,725);
 tacoMark(g,true);
}
export function tacoFascia(g,w,h){
 g.scale(w/1739,h/287);
 path(g,[[0,0],[1739,0],[1570,287],[169,287]],blue);
 tacoMark(g,false);
}
const head=[17,185,1118,1951],k=[1236,225,3823,931],f=[1247,832,2702,1356],c=[1238,1395,3386,1974];
const dark='#1b1614',red='#c21b25';
function seal(g){
 ink(g,background,white);
 ink(g,portrait,dark);
}
function lettering(g,color){
 for(const word of [kentucky,fried,chicken])ink(g,word,color);
}
export function kentuckyPole(g,w,h){
 g.scale(w/200,h/112);
 // Molded red cabinet and double pinstripe below the striped bucket.
 for(const [i,color] of [[0,'#5c2522'],[2,red],[5,white],[7.4,red]]){
  const r=10-i*.6,a=i+r,b=200-a,d=112-a;
  path(g,[[a,i],[b,i],[200-i,i,200-i,a],[200-i,d],[200-i,112-i,b,112-i],
   [a,112-i],[i,112-i,i,d],[i,a],[i,i,a,i]],color);
 }
 fit(g,[17,185,3823,1974],14,16,172,80,()=>{seal(g);lettering(g,white)});
}
export function kentuckyFascia(g,w,h){
 // Lay out the three original words in one line for the low fascia.
 g.scale(w/6860,h/756);
 for(const [word,b,x,y,width,height] of [
  [kentucky,k,0,35,2587,706],[fried,f,2887,35,1455,524],[chicken,c,4662,0,2148,579]
 ])fit(g,b,x,y,width,height,()=>ink(g,word,red));
}
export function bucketFace(g,w,h){
 g.scale(w/100,h/100);
 // Unrolled half of the drum. The taper comes from the shell geometry.
 g.fillStyle=white;g.fillRect(-6,-6,112,112);
 g.fillStyle=red;
 for(let i=0;i<6;i++){
  const x=[-5,9,24,66,81,96][i];
  g.fillRect(x,-1,10,60);
 }
 fit(g,head,38,2,24,58,()=>seal(g));
 fit(g,k,33,61,34,16.4,()=>ink(g,kentucky,dark));
 fit(g,f,22,77,19,11.2,()=>ink(g,fried,dark));
 fit(g,c,43,76,31,12.2,()=>ink(g,chicken,dark));
}
