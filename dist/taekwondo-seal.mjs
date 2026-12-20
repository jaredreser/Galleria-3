// The window decal at Tony Yoo's L.A. Taekwondo Center. The paths are
// drawn in the plane of the glass, with no photographic glare or background.
import {oval,path} from './valley-signs.mjs';

const black='#111116',ivory='#fff8e6';
// Rounded, hand-lettered strokes on the foil ring.
const letters={
 T:[[[-14,-13],[14,-13]],[[0,-13],[0,13]]],
 A:[[[-13,13],[0,-13],[13,13]],[[-9,6],[8,6]]],
 E:[[[11,-13],[-11,-13],[-11,13],[11,13]],[[-11,0],[8,0]]],
 K:[[[-11,-13],[-11,13]],[[12,-13],[-10,3],[12,13]]],
 W:[[[-16,-13],[-10,13],[0,-2],[10,13],[16,-13]]],
 N:[[[-12,13],[-12,-13],[12,13],[12,-13]]],
 D:[[[-11,13],[-11,-13],[-4,-13],[19,-14,19,13,-4,13],[-11,13]]],
 Y:[[[-13,-13],[0,1],[12,-13]],[[0,1],[0,13]]],
 '’':[[[-2,-13],[4,-13,1,-7,-3,-4]]],
 S:[[[11,-11],[0,-17,-11,-13,-10,-6],[-9,1,11,-2,11,6],[11,13,0,17,-11,11]]]
};
function inscription(g,text,start,step,below){
 g.save();g.lineCap='round';g.lineJoin='round';
 for(const [i,c] of Array.from(text).entries()){
  if(c===' ')continue;
  g.save();g.rotate((start+i*step)*Math.PI/180);
  g.translate(0,below?260:-261);
  if(below)g.scale(1.13,1);
  if(c==='O')oval(g,0,0,14,13,null,black,5);
  else for(const p of letters[c])path(g,p,null,black,5.1,false);
  g.restore();
 }
 g.restore();
}
function sideLetters(g){
 // Outlined strokes keep the vertical Korean lettering legible on systems
 // that have no Hangul fonts.
 g.lineJoin='round';g.lineCap='round';
 const stroke=(...points)=>path(g,points,null,black,5.4,false);
 stroke([-271,-40],[-271,-15],[-255,-15]);
 stroke([-275,32],[-264,9],[-254,32]);stroke([-272,25],[-257,25]);
 // 태
 stroke([258,-48],[244,-48],[244,-25],[257,-25]);stroke([244,-37],[256,-37]);
 stroke([264,-51],[264,-22]);stroke([264,-37],[273,-37]);stroke([273,-52],[273,-20]);
 // 권
 stroke([245,-6],[257,-6],[255,5]);stroke([241,5],[260,4]);stroke([251,5],[251,12]);
 stroke([259,11],[270,11]);stroke([270,-8],[270,16]);stroke([249,17],[249,24],[270,24]);
 // 도
 stroke([267,36],[246,36],[246,50],[267,50]);stroke([257,50],[257,62]);stroke([240,63],[273,63]);
}
export function drawTaekwondoSeal(g,w,h){
 g.save();g.translate(w/2,h/2);g.scale(w/610,h/610);
 const gold=g.createLinearGradient(-76,-300,83,290);
 for(const [t,c] of [[0,'#efd793'],[.34,'#fff5b9'],[.62,'#c39a54'],[.84,'#ffeabd'],[1,'#cfa862']])gold.addColorStop(t,c);
 oval(g,0,0,301,301,black);oval(g,0,0,287,287,gold);oval(g,0,0,231,231,black);
 inscription(g,"TONY YOO’S",-43,9.5,false);
 inscription(g,'TAEKWONDO',42,-10.5,true);
 sideLetters(g);
 // The head, folded lapel, long raised leg and heel divide the black disk.
 g.save();g.translate(-620,-497);
 oval(g,587,329,30,30,ivory);
 path(g,[[491,430],[551,388,674,345,760,325],[773,335],[672,365,573,417,524,454],
  [511,467,519,467,529,462],[568,438,610,421,651,406],[605,437,551,478,510,518]],ivory);
 path(g,[[566,491],[627,433,723,385,782,356],[794,370],[708,413,646,473,609,529],
  [594,510,583,500,566,491]],ivory);
 path(g,[[558,503],[573,514,592,532,599,543],[588,578],[572,551,565,530,558,503]],ivory);
 path(g,[[516,537],[546,507],[550,548,563,577,584,605],[586,649,597,694,619,727],
  [605,726,587,727,572,720]],ivory);
 g.restore();g.restore();
}
