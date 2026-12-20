// The sign atlas is made of 64px-high bands. Stack matching slices on
// shaped pole signs to keep round lettering and fine neon lines legible.
// The extra four pixels at each edge are painted across the seam as well.
export function signBands(k,key,width,rows,paint){
 const w=width-8,h=56*rows;
 return Array.from({length:rows},(_,i)=>k.art.tile(key+'-'+i,g=>{
  g.scale(256/width,1);g.clearRect(0,0,width,64);
  g.translate(4,4-i*56);paint(g,w,h);
 },width));
}
export function signFace(k,key,width,rows,paint){
 const panels=signBands(k,key,width,rows,paint);
 return (x,z,y,span,height,side=0,turn=0)=>{
  for(let i=0;i<rows;i++)k.label(x,z,y+height*(rows-i-1)/rows,span,height/rows,panels[i],side,undefined,turn);
 };
}
export function type(g,text,x,y,size,width,color,face='900',family='Arial, sans-serif'){
 g.save();g.translate(x,y);g.fillStyle=color;g.font=face+' '+size+'px '+family;
 const scale=Math.min(width/Math.max(g.measureText(text).width,1),1.36);
 g.scale(scale,1);g.textAlign='center';g.textBaseline='middle';g.fillText(text,0,0);g.restore();
}
export function oval(g,x,y,w,h,fill,stroke,line=1){
 g.beginPath();g.ellipse(x,y,w,h,0,0,Math.PI*2);
 if(fill){g.fillStyle=fill;g.fill()}
 if(stroke){g.strokeStyle=stroke;g.lineWidth=line;g.stroke()}
}
export function path(g,points,fill,stroke,line=1,close=true){
 g.beginPath();g.moveTo(...points[0]);
 for(const p of points.slice(1)){
  if(p.length===2)g.lineTo(...p);
  else if(p.length===4)g.quadraticCurveTo(...p);
  else g.bezierCurveTo(...p);
 }
 if(close)g.closePath();
 if(fill){g.fillStyle=fill;g.fill()}
 if(stroke){g.strokeStyle=stroke;g.lineWidth=line;g.stroke()}
}
// A continuous plane for painted lettering with a wood or metal beam
// directly behind it. Back lettering reads left-to-right on a two-sided sign.
export function cabinet(k,x,z,y,w,h,uv,tint,side=0,back=false,depth=1.5){
 k.block(x,z,y,side?depth:w+.7,side?w+.7:depth,h,tint);
 const offset=depth/2+.12;
 for(const dir of back?[1,-1]:[1]){
  k.label(x+(side?dir*offset:0),z+(side?0:dir*offset),y+.065,w,h-.13,uv,dir===1?side:side+2);
 }
}
export function neon(k,key,text,width,fg,accent,face='italic 700',family='Georgia, serif'){
 return k.art.tile(key,g=>{
  g.clearRect(0,0,256,64);
  g.font=face+' 46px '+family;g.textAlign='center';g.textBaseline='middle';
  g.translate(128,34);g.scale(Math.min(226/Math.max(g.measureText(text).width,1),1.6),1);
  g.lineJoin='round';
  g.strokeStyle=accent;g.lineWidth=6;g.strokeText(text,0,1);
  g.fillStyle=fg;g.fillText(text,0,0);
 },width);
}
export function pitchedRoof(k,x,z,w,d,h,rise,tint,wall,fascia){
 const peak=[x-w/2,h+rise,z],far=[x+w/2,h+rise,z];
 for(const s of [-1,1]){
  const a=[x-w/2,h,z+s*d/2],b=[x+w/2,h,z+s*d/2];
  if(s>0)k.quad(a,b,far,peak,tint,k.art.blank,true);
  else k.quad(b,a,peak,far,tint,k.art.blank,true);
  const p=s>0?far:peak;
  k.quad([p[0],h,z+s*d/2],[p[0],h,z-s*d/2],p,null,wall);
  k.bar(a,b,.17,fascia);k.bar(b,far,.15,fascia);k.bar(a,peak,.15,fascia);
 }
}

// Individual channel letters can have wide tracking without stretching
// their faces or forcing the whole name into one distant mip level.
export function channelLetters(k,text,x,z,y,spacing,height,color=0x27363a,side=0){
 const abc='ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
 const stride=6;
 for(const [i,ch] of [...text].entries()){
  const j=abc.indexOf(ch);
  if(j<0)continue;
  const start=j-j%stride,letters=abc.slice(start,start+stride);
  const uv=k.art.tile('channels-'+start,g=>{
   g.clearRect(0,0,256,64);
   for(let a=0;a<stride;a++)type(g,letters[a],4+248*(a+.5)/stride,34,54,34,'#ffffff');
  },190);
  const du=(uv[2]-uv[0])/stride,u=uv[0]+(j%stride)*du;
  const delta=(i-(text.length-1)/2)*spacing;
  const offset=[1,0,-1,0][side],turn=[0,-1,0,1][side];
  k.label(x+delta*offset,z+delta*turn,y,height*2.66,height,[u,uv[1],u+du,uv[3]],side,color);
 }
}
