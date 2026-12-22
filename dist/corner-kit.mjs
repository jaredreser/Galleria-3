// Shared trim and artwork for the storefronts along the compact street grid.
// All art uses the street atlas. A panel is drawn in an inset 248 by 56 space.
import {type,oval} from './valley-signs.mjs';
import {asphalt,ink,steel,white,chrome,door,parkedCar} from './valley-fixtures.mjs';

export function print(k,key,width,draw,half=false){
 return k.art.tile('corner-'+key,g=>{
  g.clearRect(0,0,256,64);g.translate(4,4);
  g.textBaseline='middle';g.textAlign='center';g.lineJoin='round';g.lineCap='round';
  draw(g);
 },width,half);
}
// Long single-line subtitles share the paired 32px shelves.
export function line(k,text,bg,fg,width=152,font='900',family='Arial, sans-serif'){
 return print(k,[text,bg,fg,font,family].join(':'),width,g=>{
  if(bg){g.fillStyle=bg;g.fillRect(-4,-4,256,64)}
  type(g,text,124,30,47,239,fg,font,family);
 },width>=84);
}
export function forecourt(k,o){
 const w=o.w+2*o.pad,a=o.apron,z=o.d/2;
 k.slab(0,a/2,w,o.d+a,asphalt,.012,true);
 k.slab(0,z+Math.min(a,7)/2,w,Math.min(a,7),0xccc5b6,.028,true);
 k.shadow(0,z-.7,o.w+7,14,true);
 if(a>8)k.slab(0,z+a-1.5,w,3,0xc4bcaa,.023);
}
export function storefront(k,w,v,tint=ink,height=2.8,offset=0,doorWidth=8){
 k.block(0,v-.2,.1,w,.75,height+.16,tint);
 for(const s of [-1,1]){
  const edge=offset+s*doorWidth/2,len=w/2-edge*s-.6,u=edge+s*len/2;
  if(len<=1)continue;
  const n=Math.max(2,Math.round(len/5));
  k.wall(u,v+.26,.28,len-.2,height-.19,k.art.pane('store',1,n));
  k.trim(()=>{
   for(let i=1;i<n;i++)k.block(edge+s*len*i/n,v+.34,.24,.22,.27,height-.13,tint);
   k.block(u,v+.43,.95,len,.22,.08,tint);
  });
 }
 door(k,offset,v+.43,doorWidth,height-.13);
}
export function stripes(k,w,v,y,colors,dy=.075){
 for(const [i,tint] of colors.entries())k.block(0,v,y+dy*i,w,.64,dy,tint);
}
export function parkingRow(k,x,z,count,cars=[]){
 k.trim(()=>{
  for(let i=0;i<=count;i++)k.slab(x+(i-count*.5)*10,z,.36,17,white,.038);
 });
 for(const [i,color] of cars)parkedCar(k,x+(i-(count-1)/2)*10,z,i+1,color);
}
// Faces 0 and 1 are the main facade and the right wall. The name reads
// correctly from both sides of a perpendicular road sign.
export function panel(k,u,v,y,w,h,uv,dir=0,tint=ink,depth=1.1){
 const side=dir%2,dx=[0,1,0,-1][dir],dz=[1,0,-1,0][dir];
 k.block(u,v,y,side?depth:w,side?w:depth,h,tint);
 k.label(u+dx*(depth/2+.11),v+dz*(depth/2+.11),y+.046,w-.3,h-.092,uv,dir);
}
export function blade(k,x,z,y,w,h,draw,dir=1,tint=steel){
 k.block(x,z,0,1.17,1.17,y+.25,tint);
 k.block(x,z,.01,2.36,2.36,.46,chrome);
 for(const i of [-1,1])draw(x+i*.66*dir,z+i*.66*(1-dir),y,w,h,i===1?dir:dir+2);
}
export function disc(k,x,z,y,d,tint,dir=0,n=20){
 const side=dir%2,sign=dir>1?-1:1,hw=d/2;
 const p=(i,back=0)=>{
  const a=Math.PI*2*i/n,u=Math.cos(a)*hw*sign;
  return [x+(side?-back*sign:u),y+Math.sin(a)*hw*.31,z+(side?-u:-back*sign)];
 };
 for(let i=0;i<n;i++){
  k.quad(p(i),p(i+1),[x,y,z],null,tint);
  k.quad(p(i),p(i,1),p(i+1,1),p(i+1),tint);
 }
}
export function clock(k,x,v,y,size,dir){
 const face=print(k,'clock',76,g=>{
  g.scale(248/56,1);oval(g,28,28,27,27,'#fff8d6','#172330',1.6);
  g.translate(28,28);g.fillStyle='#273543';
  for(let i=0;i<12;i++){g.fillRect(-1,-24,2,4);g.rotate(Math.PI/6)}
  g.rotate(-1.15);g.fillRect(-1.6,-14,3.2,16);g.rotate(2.1);g.fillRect(-1,-20,2,22);
  oval(g,0,0,2.5,2.5,'#b43124');
 });
 k.label(x,v,y,size,size*.31,face,dir);
}
