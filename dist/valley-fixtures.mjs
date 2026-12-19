// Micro-models shared by the hand-built destinations and background blocks.
const TAU=Math.PI*2;
export const cream=0xf0e5c8,white=0xf4f3e4,asphalt=0x787976,steel=0x696d69,chrome=0xb3b7ae;
export const glass=0x335461,ink=0x20333b,rust=0xb1472e,grass=0x8fa462;
export function palm(k,x,z,h=12,seed=0){
 const lean=Math.sin(seed+x)*2.1;
 k.bar([x,0,z],[x+lean,h-.1,z],.38,0x826242);
 k.drum(x+lean,z,h-1.27,1.6,1.6,1.4,0x59472b,5,1.55,false);
 for(let i=0;i<9;i++){
  const a=i*TAU/9+seed,dx=Math.cos(a),dz=Math.sin(a),len=8+Math.cos(i*4+seed)*2.2;
  const height=i%3===1?1.82:.94,drop=i%3===1?.42:-1.1;
  const p=(dist,w,lift)=>[x+lean+len*dx*dist+dz*w,h+lift,z+len*dz*dist-dx*w];
  const color=[0x435c27,0x597535,0x749343,0x556e31,0x5c7437][i%5];
  k.quad(p(0,0,0),p(.55,-2,height*.64),p(1,0,drop),p(.55,0,height),color);
  k.quad(p(0,0,0),p(.55,0,height),p(1,0,drop),p(.55,2,height*.64),i%2?0x77883f:0x647738);
 }
}
export function shadeTree(k,x,z,h=8,variant=0){
 const trunk=h*.44,r=h*1.46;
 k.bar([x,0,z],[x,trunk+.5,z],.47,0x70503a);
 k.drum(x,z,trunk-.65,r*.57,r*.58,h*.32,[0x53682d,0x536437,0x3c5b35,0x58723d][variant%4],6,1.82,false);
 k.drum(x,z,trunk-.65+h*.32,r*1.037,r*1.055,h*.26,[0x708641,0x7f903d,0x63804b,0x86954f][variant%4],6,.54);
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
const finishes=[0x984333,0xeaddc3,0x396887,0x6c3934,0x286461,0xb0b0a7,0xe0b64b,0x322f32,0x6595a1];
// Static showroom models are deliberately much cheaper than driveable cars.
export function parkedCar(k,x,z,index=0,tint=finishes[index%finishes.length]){
 const width=index%2?5.9:6.2,length=index%3?15.4:13.8,L=length/2,W=width/2;
 const top=index%4?1.4:1.6;
 k.slab(x,z+.3,width+.8,length+.7,0x434544,.049);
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
   k.wall(x+i*(W+.06),a,.03,1.88,.56,undefined,i>0?1:3,0x1d2221);
   k.wall(x+i*(W+.13),a,.14,1,.29,undefined,i>0?1:3,chrome);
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
