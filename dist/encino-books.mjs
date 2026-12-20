// 16461 Ventura. Dimensions in metres in the existing store's coordinate
// system. Its address, walkable forecourt and discovery point stay fixed.
import {path,type} from './valley-signs.mjs';

// The last 512 x 64 pixels of the neighborhood atlas carry the cream
// lettering, two neon scripts and the lit display windows.
const title=[1536,448,294,64],cafe=[1830,448,110,32],music=[1830,480,110,32],books=[1940,448,108,64];
export function drawBookseller(g){
 g.save();g.clearRect(1536,448,512,64);g.translate(1536,448);
 for(const [offset,c] of [[2,'#603735'],[0,'#fff5d7']]){
  type(g,'Barnes & Noble',147,19+offset,36,282,c,'italic 900','Georgia,serif');
  type(g,'Booksellers',147,45+offset,27,172,c,'italic 700','Georgia,serif');
 }
 // Both scripts are thin continuous tubes. Draw the loops explicitly so
 // that a phone with no script font still gets the original style.
 g.save();g.translate(299,1);g.lineJoin='round';g.lineCap='round';
 const tube=p=>path(g,p,null,'#fffcdd',1.9,false);
 tube([[25,10],[36,-6,4,8,9,20],[11,26,23,17,29,14],[20,23,26,23,37,13],[36,7,18,19,26,20],[32,20,42,10,38,13],[28,26,45,19,52,14],[71,-4,53,-2,47,14],[31,38,51,22,45,16],[63,15],[68,8,50,18,59,21],[65,23,77,10,70,11],[62,12,56,31,92,14]]);
 tube([[43,12],[60,11]]);
 g.translate(0,32);
 tube([[4,22],[12,1,17,0,14,20],[30,-1,32,-1,26,21],[46,-3,46,1,39,18],[37,27,48,13,50,12],[39,28,57,15,58,12],[49,26,59,20,67,11],[71,8,64,10,66,14],[70,20,64,21,61,19],[80,11],[67,28,85,16,86,14],[93,8,95,14,92,14],[83,11,76,30,101,16]]);
 tube([[79,8],[80,7]]);
 g.restore();
 g.translate(404,0);
 const bg=g.createLinearGradient(0,0,0,64);bg.addColorStop(0,'#edc689');bg.addColorStop(.45,'#976d49');bg.addColorStop(1,'#543c38');
 g.fillStyle=bg;g.fillRect(0,0,108,64);
 for(let i=0;i<3;i++){
  const x=6+34*i;g.fillStyle='#fff3ce';g.fillRect(x,5,26,2);
  for(let j=0;j<3;j++){
   g.fillStyle='#533333';g.fillRect(x,24+j*12,29,2);
   for(let l=0;l<10;l++){
    g.fillStyle=['#894538','#e4b458','#6c867e','#e4d49c','#9e3e22'][(i+j*2+l*l)%5];
    g.fillRect(x+1+l*2.8,15+j*12+(j+l)%3,2.4,9);
   }
  }
 }
 g.fillStyle='#173c39';g.fillRect(0,51,108,13);
 g.restore();
}

export function buildBookseller({block,point,art,beam,at,quad,mat,front,plaster,stone,frame,ivory,lamp,tile,tileEdge,roof,snowCaps}){
 const rose=mat('Encino bookseller rose stucco',0xc98070,{roughness:.94,side:tile.side});
 const bronze=mat('Encino bookseller bronze',0x382a22,{roughness:.72,side:tile.side});
 const amber=mat('Encino bookseller transom',0xb27b46,{emissive:0xf2a044,emissiveIntensity:.23,side:tile.side});
 const face=(ps,m)=>quad(ps.map(([x,y,v])=>at(point(x,v),y)),m);
 const line=(a,b,r,m)=>beam(point(a[0],a[2]),a[1],point(b[0],b[2]),b[1],r,m);
 // Infill local +u is the viewer's left. The building fills the existing
 // parcel. Recess the side bays to bring the central tower forward.
 block(0,.24,3.225,20,6.45,19.52,plaster);
 block(0,.24,.26,20.07,.5,19.56,stone);
 block(0,.29,6.47,20,.055,19.41,roof);
 if(snowCaps)block(0,.29,6.505,20,.014,19.4,snowCaps);
 block(0,-7.15,4,9.74,8,5.7,rose);
 block(0,-7.15,7.91,10.05,.17,5.86,stone);
 // A complete tiled brow with arched ridges running down the slope.
 function eave(u,v,w,y,d,rise){
  const l=u-w/2,r=u+w/2,t=y+rise;
  face([[l,y,v],[r,y,v],[r,t,v+d],[l,t,v+d]],tile);
  for(const x of [l,r])face([[x,y,v],[x,y,v+d],[x,t,v+d]],tile);
  block(u,v+.03,y-.075,w,.15,.13,tile);
  const n=Math.ceil(w/.225);
  for(let i=0;i<=n;i++){
   const x=l+w*i/n;
   line([x,y,v],[x,t,v+d],.054,i%3===2?tile:tileEdge);
  }
  for(let i=1;i<4;i++)block(u,v+d*i/4,y+rise*i/4,w,.038,.036,tile);
 }
 eave(0,front-.16,10,8.06,1.42,.53);
 block(0,-6.52,8.23,9.93,.7,4.12,rose);
 // Two open bells in the little mission-style gable. Openings show
 // sky through the arch instead of black patches painted on the wall.
 block(0,-8.94,8.77,3.76,.32,.88,plaster);
 for(const x of [-1.57,0,1.57])block(x,-8.94,9.54,.48,1.28,.72,plaster);
 for(const x of [-.785,.785]){
  const pt=i=>[x+.56*Math.cos(i*Math.PI/12),9.54+.56*Math.sin(i*Math.PI/12)];
  for(let i=0;i<12;i++){
   const [l,y]=pt(i),[r,t]=pt(i+1);
   for(const z of [-9.30,-8.58])face([[l,y,z],[r,t,z],[r,10.19,z],[l,10.19,z]],ivory);
   face([[l,y,-9.30],[r,t,-9.30],[r,t,-8.58],[l,y,-8.58]],amber);
  }
 }
 block(0,-8.94,10.2,3.84,.19,.94,ivory);
 eave(0,-9.49,3.88,10.29,1.07,.29);
 function window(u,v,w,base,h,rise,entry){
  const mid=base+h,r=w/2,pts=i=>[u+r*Math.cos(i*Math.PI/20),mid+rise*Math.sin(i*Math.PI/20),v];
  block(u,v,(base+mid)/2,w,h,.068,bronze);
  art(u,v-.046,(base+mid)/2,w-.08,h-.08,books);
  for(let i=0;i<20;i++){
   const a=pts(i),b=pts(i+1);
   face([[u,mid,v],a,b],amber);line(a,b,entry?.081:.06,stone);
  }
  for(let i=-3;i<=3;i++){
   const x=r*i/3,top=mid+rise*Math.sqrt(Math.max(0,1-x*x/(r*r)));
   block(u+x,v-.086,base+(top-base)/2,.082,top-base,.064,bronze);
  }
  for(const f of [.6,1])block(u,v-.086,base+h*f,w,.079,.068,bronze);
  for(const f of [.32,.64])block(u,v-.079,mid+rise*f,w*Math.sqrt(1-f*f),.053,.056,bronze);
 }
 window(0,front-.035,5.58,.06,2.71,2.56,true);
 block(0,front-.127,1.24,2.03,2.47,.042,bronze);
 for(const s of [-1,1]){
  const u=s*7.38;
  window(u,front+.4,3.72,.47,2.43,1.17,false);
  block(u,front+.31,.41,3.96,.16,.2,stone);
  eave(u,front-.02,4.97,4.46,1.34,.54);
  eave(u,front+.17,4.97,5.91,1.3,.51);
  block(s*2.94,front-.056,1.43,.28,2.84,.25,stone);
  block(s*.48,front-.158,1.26,.877,2.28,.037,frame);
  for(const j of [.03,.94])block(s*j,front-.18,1.22,.064,2.46,.044,bronze);
  for(const y of [.14,1,2.35])block(s*.48,front-.177,y,.94,.09,.052,bronze);
  block(s*.123,front-.224,1.16,.046,.56,.056,ivory);
  const x=s*3.44;
  block(x,front-.14,2.41,.25,.52,.19,lamp);
  for(const y of [2.12,2.71])block(x,front-.138,y,.35,.093,.24,bronze);
  for(const dx of [-.11,.11])block(x+dx,front-.242,2.41,.032,.57,.042,bronze);
  for(const v of [-5.95,-2.1,1.75,5.6]){
   block(s*10.035,v,1.86,.07,1.74,2.03,frame);
   block(s*10.08,v,1.86,.043,1.8,.072,bronze);
   block(s*10.08,v,.91,.17,.125,2.22,stone);
  }
 }
 // Glazed green signboard over the west windows, facing Hayvenhurst.
 block(10.055,-.3,4.59,.17,3.11,13.9,stone);
 block(10.16,-.3,4.59,.13,2.88,13.66,bronze);
 art(10.24,-.3,4.59,12.18,2.66,title,true);
 art(0,front-.055,6.58,8.72,2.04,title);
 art(3.51,front-.05,5.19,2.08,.85,cafe);
 art(-3.5,front-.05,5.19,2.29,.81,music);
}
