// The public guide links the original restaurants. Each face is drawn on
// the same shared sheet as the boulevard. No image loads while driving.
import {signFace,type,path} from './valley-signs.mjs';
import {print} from './corner-kit.mjs';
import {trace,paintModernStoreSign} from './modern-store-signs.mjs';
import {homeStyle,sandwich,sandwich02,pizzaDiamond,lannathai,chinChin} from './valley-dining-traces.mjs';

function emblem(k,key,width,rows,art){
 return signFace(k,'dining-'+key,width,rows,(g,w,h)=>trace(g,art,0,0,w,h));
}
export const marketBadge=k=>emblem(k,'home-style',194,2,homeStyle);
export const pizzaLogo=k=>emblem(k,'pizza',154,2,pizzaDiamond);
export const chinLogo=k=>emblem(k,'chopsticks',144,2,chinChin);
export const toritoLogo=k=>print(k,'lakeside',240,g=>paintModernStoreSign(g,'EL TORITO',248,56,4.35));

export function subLogo(k){
 const early=emblem(k,'arrows',230,1,sandwich);
 const late=emblem(k,'arrows-02',219,1,sandwich02);
 k.period('early',()=>early(0,16.97,4.19,20.6,1.4));
 k.period('modern',()=>late(0,16.97,4.01,20.6,1.8));
}
export function cpkLetters(k){
 return print(k,'pizza-letters',256,g=>{
  // Projected yellow channel letters with dark returns, above the terrace.
  g.translate(124,27);g.transform(1,0,-.15,1,0,0);
  g.lineWidth=4;g.strokeStyle='#4a2816';
  g.font='900 44px Arial,sans-serif';
  g.scale(234/g.measureText('CALIFORNIA PIZZA KITCHEN').width,1);
  for(const i of [4,2,0]){
   g.strokeText('CALIFORNIA PIZZA KITCHEN',i,i);
   g.fillStyle=i?'#704110':'#ffdc03';g.fillText('CALIFORNIA PIZZA KITCHEN',i,i);
  }
 });
}
export function chinAwning(k){
 return print(k,'chinese-cafe',199,g=>{
  g.fillStyle='#b01221';g.fillRect(-4,-4,256,64);
  type(g,'CHIN CHIN',124,21,39,210,'#ffeed5');
  type(g,'A   C H I N E S E   C A F E',124,47,14,191,'#ffde98','bold');
 });
}
const flowerInk='#ef5e2f',coffee='#281915';
function flower(g,x,y,r){
 g.save();g.translate(x,y);g.scale(r/100,r/100);
 for(let i=0;i<4;i++){
  g.rotate(Math.PI/2);
  for(const s of [-1,1]){
   g.save();g.scale(s,1);
   path(g,[[3,-100],[19,-88,23,-81,19,-72],[26,-76,23,-83],[53,-63,34,-39,24,-28],[16,-33,7,-33],[30,-55,3,-66]],flowerInk);
   path(g,[[3,-58],[20,-43,10,-36,3,-36]],flowerInk);
   path(g,[[2,-26],[13,-26,16,-21],[2,-5]],flowerInk);g.restore();
  }
 }
 g.restore();
}
export function thaiSigns(k){
 return {
  name:print(k,'lannathai',244,g=>{
   g.fillStyle=coffee;g.fillRect(-4,-4,256,64);trace(g,lannathai,0,2,248,52);
  }),
  pole:signFace(k,'lanna-pole',120,2,(g,w,h)=>{
   g.fillStyle=coffee;g.fillRect(-3,-3,w+6,h+6);
   g.strokeStyle='#daaf69';g.lineWidth=1.6;g.strokeRect(3,3,w-6,h-6);
   flower(g,w/2,43,36);trace(g,lannathai,7,80,98,24);
  })
 };
}
export function noodleSigns(k){
 const panels=[['Vietnamese Noodle House','Bò Bảy Món'],['Vietnamese Restaurant','7 Courses of Beef']];
 return panels.map(([left,right],i)=>print(k,'pho-panel-'+i,238,g=>{
  path(g,[[0,9],[8,0],[240,0],[248,9],[248,47],[240,56],[8,56],[0,47]],'#fff5d9','#27493d',3.25);
  type(g,'PHỞ  999',124,22,30,186,'#ae1725','bold','Georgia,serif');
  type(g,left,75,44,14,119,'#115282','italic 900');
  type(g,'★',142,43,12,11,'#ae1725');
  type(g,right,190,44,14,83,'#115282','italic 900');
 }));
}
export function phoNeon(k,i){
 const rows=i?['7','COURSES','OF BEEF']:['PHO 999','VIETNAMESE','RESTAURANT'];
 return print(k,'pho-neon-'+i,86,g=>{
  g.fillStyle='#18262d';g.fillRect(-4,-4,256,64);
  for(const [j,txt]of rows.entries())type(g,txt,124,10+18*j,17,224,['#ff6551','#56fea1','#70c6ff'][j],'bold');
 });
}
