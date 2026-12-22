import {ShapeUtils,Vector2} from './vendor/three.module.min.js';
import {plazaOutline,plazaCore,plazaSteps,plazaBeds,wingRoof} from './financial-plaza-plan.mjs';
import {chrome,white,ink} from './valley-fixtures.mjs';
import {line,print} from './corner-kit.mjs';
import {path,type} from './valley-signs.mjs';

const clay=0xa35c40,shadow=0x643728;
function roof(k,ring,y){
 const triangles=ShapeUtils.triangulateShape(ring.map(p=>new Vector2(...p)),[]);
 const point=i=>[ring[i][0],y,ring[i][1]];
 for(const [a,b,c] of triangles)k.quad(point(a),point(c),point(b),null,0xb6ab9c,k.art.blank,true);
}
// Index around the outside clockwise. Return a local coordinate system for
// each face, including the two chamfers that carry the university sign.
function face(a,b){
 const dx=a[0]-b[0],dz=a[1]-b[1],w=Math.hypot(dx,dz);
 const c=dx/w,s=dz/w,u=(a[0]+b[0])/2,v=(a[1]+b[1])/2;
 return {w,angle:Math.atan2(-s,c),p:(x,y,d=0)=>[u+c*x-s*d,y,v+s*x+c*d]};
}
function glazing(k,f,y,h,ground){
 const {p,w}=f,a=w/2,b=Math.min(1.23,w*.14),l=-a+b,r=a-b;
 if(w<5)return;
 const uv=k.art.pane(ground?'store':'office',1,Math.max(2,Math.round((r-l)/3.64)));
 k.quad(p(l,y,.12),p(r,y,.12),p(r,y+h,.12),p(l,y+h,.12),ground?0xe0dcbe:0xdbeaff,uv);
 // Continuous brick reveals over and below each tier of smoked glass.
 k.quad(p(l,y+h,.06),p(r,y+h,.06),p(r,y+h,.81),p(l,y+h,.81),shadow);
 k.quad(p(l,y,.82),p(r,y,.82),p(r,y,.08),p(l,y,.08),0xb77559);
 for(const x of [l,r])k.quad(p(x,y,.09),p(x,y,.82),p(x,y+h,.82),p(x,y+h,.09),x<0?shadow:clay);
}
function wing(k,ring,base,levels,brick){
 const dy=(base?10.65:wingRoof)/3;
 roof(k,ring,base+levels*dy);
 for(let i=0;i<ring.length;i++){
  const f=face(ring[i],ring[(i+1)%ring.length]),{w,p}=f;
  const l=-w/2,r=w/2;
  k.quad(p(l,base),p(r,base),p(r,base+levels*dy),p(l,base+levels*dy),0xffffff,brick);
  for(let j=0;j<levels;j++){
   const y=base+dy*j,ground=!base&&!j;
   glazing(k,f,y+(ground?.12:.03),ground?2.81:1.77,ground);
   const bottom=y+(ground?2.93:1.8),t=y+dy;
   if(w>5)k.quad(p(l,bottom,.8),p(r,bottom,.8),p(r,t,.8),p(l,t,.8),0xffffff,brick);
  }
  if(w>5){
   // Continuous vertical brick pier at each break in the ribbon.
   for(const x of [l,r-1.12]){
    k.quad(p(x,base,.805),p(x+1.12,base,.805),p(x+1.12,base+3*dy,.805),p(x,base+3*dy,.805),clay);
   }
  }
 }
}
function lettering(k,i,y,h,uv,fraction=.9){
 const {w,p,angle}=face(plazaOutline[i],plazaOutline[i+1]);
 const [x,,z]=p(0,y,1.04);
 k.label(x,z,y,w*fraction,h,uv,0,undefined,angle);
}
function entrance(k){
 const metal=0xa8acac;
 k.block(6,44,.03,16,13,4.09,ink);
 k.wall(6,50.69,.78,15.8,2.9,k.art.pane('door',1,3));
 for(const x of [2.35,9.65]){
  for(const u of [-.55,.55])k.bar([x+u,1.71,51],[x+u,2.21,51],.047,chrome);
 }
 k.block(6,55,3.73,20,8,.89,metal);
 k.label(6,59.15,3.82,19.4,.7,line(k,'FIRST FINANCIAL PLAZA','#cecac9','#282525',189,'700','Georgia,serif'));
 k.label(6,50.88,3.25,4.77,.4,line(k,'16830',null,'#fff2d4',61));
 for(const [x,z,w,d,h] of plazaSteps){
  k.block(x,z,.03,w,d,h-.03,0x935951);
  k.slab(x,z+.53,w,.23,0xcea791,h+.01);
 }
 for(const x of [-2.8,6,14.8]){
  k.bar([x,1,59.4],[x,1.68,51.9],.067,chrome);
  for(const [z,h] of [[59.4,.14],[51.9,.81]])k.bar([x,h,z],[x,h+.87,z],.052,chrome);
 }
 const monument=print(k,'plaza-marker',165,g=>{
  g.translate(124,28);
  type(g,'FIRST FINANCIAL PLAZA',0,0,29,239,'#fff2d7','700','Georgia,serif');
 },true);
 k.block(-7,57,.75,4.1,3.5,6,0x763b33);
 // The street monument reads from bottom to top.
 k.lightPanel([-5.72,1.02,58.86],[-5.72,5.32,58.86],[-8.28,5.32,58.86],[-8.28,1.02,58.86],monument);
 k.wall(-7,58.84,5.39,4,1.26,print(k,'plaza-pillar',59,g=>{
  g.fillStyle='#d0caca';g.fillRect(-4,-4,256,64);g.scale(248/56,1);
  for(let i=0;i<3;i++){
   const d=10+i*7;
   path(g,[[d,47-i*4],[d,13+i*5],[28,5+i*5],[56-d,13+i*5],[56-d,47-i*4]],null,'#442b24',3,false);
  }
 }));
 for(const [x,z,w,d,h] of plazaBeds){
  k.block(x,z,0,w,d,h,0x915552,null,null,0x64763c);
  k.trim(()=>{
   for(let j=0;j<9;j++){
    const a=x+Math.cos(j*2.4)*w*.41,b=z+Math.sin(j*2.5)*d*.38;
    k.drum(a,b,h,.82,.9,.23,[0xd08455,0x78873a,white,0xbd4038][j%4],5,.42);
   }
  });
 }
}
export function financialPlaza(k,{yard,h}){
 const [u,v,w,d]=yard;
 const brick=print(k,'plaza-brick',121,g=>{
  g.fillStyle='#a4654a';g.fillRect(-4,-4,256,64);
  for(let i=-1;i<11;i++)for(let j=-1;j<16;j++){
   g.fillStyle=['#955238','#b16b48','#a75d3f','#a25e42','#b47153'][Math.abs(i*i+j*3+i*j)%5];
   g.fillRect(17*j+8.5*(i%2),6*i,16.1,5.2);
  }
 });
 k.slab(u,v,w,d,0xbeb29b,.017,true);
 k.slab(-12,-40,108,52,0x747777,.028);
 k.shadow(u,v,w-4,d-12,true);
 k.trim(()=>{
  for(let i=0;i<12;i++)for(const z of [-26,-57])k.slab(-65+i*9.6,z,.26,15.3,white,.042);
 });
 wing(k,plazaOutline,0,3,brick);
 wing(k,plazaCore,wingRoof,3,brick);
 k.block(11,12,h,48,23,1.74,clay,null,null,0xa89888);
 k.wall(11,23.62,h+.21,45,.62,k.art.pane('office',1,12),0,0x849097);
 k.period('early',()=>{
  lettering(k,13,20.28,1.13,print(k,'pepperdine',212,g=>{
   type(g,'PEPPERDINE UNIVERSITY',124,25,40,238,'#fff7e4','700','Georgia,serif');
   g.fillStyle='#ffedce';g.fillRect(8,46,232,2.4);
  },true));
 });
 k.period('modern',()=>{
  lettering(k,13,20.19,1.42,print(k,'campbellsville',188,g=>{
   type(g,'Campbellsville',124,17,35,238,'#fff9ee','bold','Georgia,serif');
   type(g,'U N I V E R S I T Y',124,44,18,124,'white','700','Georgia,serif');
  }));
  const gym=line(k,'E Q U I N O X',null,'#fff7e9',144);
  lettering(k,13,5.94,1.08,gym,.71);
  lettering(k,6,5.96,1.07,gym,.82);
 });
 entrance(k);
}
