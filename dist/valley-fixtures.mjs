// Micro-models shared by the hand-built destinations and background blocks.
const TAU=Math.PI*2;
export const cream=0xf0e5c8,white=0xf4f3e4,asphalt=0x787976,steel=0x696d69,chrome=0xb3b7ae;
export const glass=0x335461,ink=0x20333b,rust=0xb1472e,grass=0x8fa462;
export function palm(k,x,z,h=12,seed=0,lean=Math.sin(seed+x)*2.1){
 const ax=x+lean;
 k.bar([x,0,z],[ax,h-.1,z],.38,0x826242);
 k.shadow(x+.5,z,10,11);k.shadow(ax+1,z-h*.34,23,20);
 k.trim(()=>k.drum(x,z,.01,1.32,1.32,1.2,0x82664c,6,.49,false));
 palmCrown(k,ax,z,h,seed);
}
export function palmCrown(k,ax,z,h,seed){
 k.drum(ax,z,h-1.52,1.46,1.46,1.49,0x694a32,5,1.74,false);
 k.trim(()=>{
  for(let j=0;j<8;j++){
   const a=j*2.4+seed,c=Math.cos(a),s=Math.sin(a);
   k.quad([ax+2*c+s,h,z+2*s-c],[ax+2*c-s,h,z+2*s+c],
    [ax+3*c,h-1.65-Math.cos(j)*.43,z+3*s],null,j%2?0x775332:0x896438);
  }
 });
 // Arch the fans at different pitches. The upper, shorter crown stays
 // upright while the skirt falls below the fibrous base of the leaves.
 for(let i=0;i<13;i++){
  const a=i*2.4+seed,dx=Math.cos(a),dz=Math.sin(a),len=(i>9?4.95:9.2)+Math.sin(i*9+seed)*1.39;
  const height=i>9?2.27:i%3===1?1.67:.75,drop=i>9?1.97:i%3===1?.22:-1.31;
  const p=(dist,w,lift)=>[ax+len*dx*dist+dz*w,h+lift,z+len*dz*dist-dx*w];
  const color=[0x405b2c,0x587131,0x708e3e,0x566e30,0x4a6a37][i%5];
  const l=p(.59,-1.74,height*.72),m=p(.56,0,height),r=p(.59,1.74,height*.72);
  k.quad(p(0,0,0),l,m,r,color);
  k.quad(l,p(1.07,0,drop),r,m,i%2?0x71833c:0x637737);
 }
}
const foliage=[
 [0x465a38,0x647936,0x879544],[0x515d31,0x687834,0x8c994f],
 [0x324d33,0x486439,0x66834b],[0x4c6335,0x647f43,0x80954d]
];
export function shadeTree(k,x,z,h=8,variant=0,r=h*1.48){
 const turn=x*.7+z+variant;
 const leaves=foliage[Math.floor(Math.abs(variant))%4];
 k.shadow(x+r*.16,z-r*.23,r*3.48,r*3.11);
 k.bar([x,0,z],[x+Math.cos(turn),h*.61,z],.39,0x695037);
 k.canopy(x,z,h*.74,r*.96,r*.88,h*.46,leaves,turn,8);
 for(let j=0;j<2;j++){
  const a=turn+2.72*j,u=x+r*.61*Math.cos(a),v=z+r*.62*Math.sin(a),y=h*(.56+j*.124);
  k.canopy(u,v,y,r*.7,r*.67,h*.32,leaves,a,6,false);
  k.trim(()=>k.bar([x,h*.26,z],[u,y,v],.197,0x705335));
 }
}
export function hedge(k,x,z,w,d,h=.76){
 k.block(x,z,.12,w,d,h,0x56713b,null,null,0x74894a);
}
export function treeWell(k,x,z,seed,h=10){
 k.slab(x,z,8,8,0xc2bfab,.041);k.slab(x,z,6.6,6.6,0x80654a,.044);
 if(seed%3)palm(k,x,z,h,seed);else shadeTree(k,x,z,h*.77,seed);
}
export function lamp(k,x,z,h=7){
 k.bar([x,0,z],[x,h,z],.14,steel);
 k.block(x,z,.04,1.7,1.7,.56,0x928870);
 k.block(x,z,h-.3,6,2,.34,ink);
 k.slab(x,z,5.7,1.8,0xffefd5,h-.32);
}
export function poleSign(k,x,z,w,h,y,art,color=ink,dir=0){
 k.block(x,z,.03,.87,.87,y+.1,color);
 k.block(x,z,y,dir?1.52:w+1,dir?w+1:1.52,h+.25,color);
 for(const i of [-1,1])k.label(x+(dir?i*.85:0),z+(dir?0:i*.85),y+.12,w,h,art,dir+(i<0?2:0));
}
export function door(k,x,z,width=8,h=2.6){
 k.wall(x,z+.12,.04,width+1,h+.2,undefined,0,ink);
 k.wall(x,z+.24,.04,width,h,k.art.pane('door',1,2));
}
// Side elevation of a wheel, with a flat contact patch. The two large
// faces and a central strip make an octagon with only six triangles.
export function wheel(k,x,z,r,side,lateral=true){
 const point=(u,y,off=0)=>lateral?[x+side*off,.032+r*(1+y),z-u*r/.31*side]:[x+u*r/.31*side,.032+r*(1+y),z+side*off];
 function strip(a,b,y,v,off,color){
  k.quad(point(-a,y,off),point(a,y,off),point(b,v,off),point(-b,v,off),color);
 }
 strip(.46,1,-1,-.43,0,0x1d2221);strip(1,1,-.43,.43,0,0x1d2221);strip(1,.46,.43,1,0,0x1d2221);
 strip(.49,.49,-.48,.48,.055,0xa8aaa1);
}
const finishes=[0x984333,0xeaddc3,0x396887,0x6c3934,0x286461,0xb0b0a7,0xe0b64b,0x322f32,0x6595a1];
// Static showroom models are deliberately much cheaper than driveable cars.
export function parkedCar(k,x,z,index=0,tint=finishes[index%finishes.length]){
 const width=index%2?5.9:6.2,length=index%3?15.4:13.8,L=length/2,W=width/2;
 const top=index%4?1.4:1.6;
 k.shadow(x,z+.35,width*1.4,length*1.34,true,.058);
 k.slab(x,z+.3,width-.15,length-.26,0x464544,.049);
 k.block(x,z,.22,width,length,.57,tint);
 const lower=(i,j)=>[x+i*(W-.16),.79,z+j*(L*.56)-.6],upper=(i,j)=>[x+i*(W-.59),top,z+j*(L*.325)-.74];
 for(const i of [-1,1]){
  k.quad(lower(-i,i),lower(i,i),upper(i,i),upper(-i,i),0x294652);
  k.quad(lower(i,i),lower(i,-i),upper(i,-i),upper(i,i),0x3a535c);
  k.wall(x+i*W,z-.6,.79,.4,top-.85,undefined,i>0?1:3,tint);
  k.wall(x+i*W*.66,z+L+.1,.48,1.33,.19,undefined,0,0xffecd0);
  k.wall(x+i*W*.65,z-L-.1,.49,1.15,.18,undefined,2,0xab2121);
  for(const j of [-1,1]){
   const a=z+j*length*.31;
   wheel(k,x+i*(W+.068),a,.287,i);
  }
 }
 k.slab(x,z-.74,width-1.1,L*.65,tint,top+.01,true);
 k.wall(x,z+L+.1,.27,width-.12,.12,undefined,0,chrome);
 k.wall(x,z+L+.15,.44,2.11,.2,undefined,0,ink);
}
export function parking(k,x,z,w,seed,step=10){
 const n=Math.floor(w/step),l=x-n*step/2;
 for(let i=0;i<=n;i++){
  const u=l+i*step;k.slab(u,z,.33,18,0xe3e0c8,.034);
  if(i===n)break;
  if((i*5+seed)%7<3)parkedCar(k,u+step/2,z,(seed+i*2)%19);
 }
}
export function arch(k,x,z,base,rise,width,tint,pieces=12){
 for(let i=0;i<pieces;i++){
  const a=Math.PI*i/pieces,b=Math.PI*(i+1)/pieces;
  k.quad([x+width*.5*Math.cos(b),base,z],[x+width*.5*Math.cos(a),base,z],
   [x+width*.5*Math.cos(a),base+rise*Math.sin(a),z],[x+width*.5*Math.cos(b),base+rise*Math.sin(b),z],tint);
 }
}
export function awning(k,x,z,y,w,d,a,b,count){
 for(let i=0;i<count;i++){
  const l=x-w/2+i*w/count,r=l+w/count,c=i%2?a:b;
  k.quad([l,y,z+d],[r,y,z+d],[r,y+.93,z],[l,y+.93,z],c);
  k.wall((l+r)/2,z+d,y-.29,r-l,.31,undefined,0,c);
 }
}
