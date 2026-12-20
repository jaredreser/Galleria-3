import {stationPlan} from './corner-fixtures-plan.mjs';
import {asphalt,ink,chrome,white,door} from './valley-fixtures.mjs';
import {type,oval} from './valley-signs.mjs';
import {print,line} from './corner-kit.mjs';

export function canopy(k,o){
 const {w,d,apron}=o;
 const {union,shop:[,sv,sw,sd],roof:[,v,rw,rd],sign:[x,z],pumps,side}=stationPlan(o);
 const red=0xc52422,blue=0x16458a,orange=0xf85b13,snow=0xfafaf1,concrete=0xbfbeb6;
 const band=union?red:blue,badge=print(k,union?'76':'mobil',union?74:144,g=>{
  if(union){
   g.scale(248/56,1);oval(g,28,28,27,27,'#f25416');
   g.font='italic 900 37px Arial';g.lineWidth=3;g.strokeStyle='#fffdee';g.strokeText('76',27,29);
   g.fillStyle='#14388a';g.fillText('76',27,29);
  }else{
   g.fillStyle='#fffcf5';g.fillRect(-4,-4,256,64);
   g.save();g.translate(126,31);g.scale(1.66,1);
   g.font='900 54px Arial,sans-serif';g.textAlign='left';
   let u=-g.measureText('Mobil').width/2;
   for(const letter of 'Mobil'){
    g.fillStyle=letter==='o'?'#d72223':'#05428d';
    g.fillText(letter,u,0);u+=g.measureText(letter).width;
   }
   g.restore();
  }
 });
 k.slab(0,apron/2,w+4,d+apron,asphalt,.013,true);
 k.slab(0,v,rw+3,rd+6,concrete,.023,true);
 k.block(0,sv,0,sw,sd,4.02,white,null,null,0xa4aba8);
 const edge=sv+sd/2;
 k.block(0,sv,2.94,sw+1.24,sd+1.69,1.08,band);
 k.block(0,sv,3.89,sw+1.63,sd+2,.15,snow);
 k.wall(-sw*.19,edge+.14,.16,sw*.54,2.57,k.art.pane('store',1,7));
 door(k,-sw*.11,edge+.24,7);
 k.wall(sw*.276,edge+.14,.12,sw*.36,2.67,k.art.pane('bay',1,2));
 k.label(-sw*.16,edge+1,3.04,sw*.6,.76,line(k,union?'UNION SERVICE':'Mobil Mart',null,'#fffbf4',136));
 k.shadow(0,v,rw+6,rd+16,true);
 k.block(0,v,4.47,rw,rd,.88,snow,null,null,0xbac0bd);
 k.block(0,v,4.48,rw+.39,rd+.39,union?.69:.17,band);
 k.block(0,v,5.16,rw+.57,rd+.57,.083,union?0xa21719:blue);
 const along=union?4.3:13.3;
 for(let dir=0;dir<4;dir++){
  const s=dir>=2?-1:1,signX=dir%2?s*(rw/2+.45):s*(-rw/2+10),signZ=dir%2?0:s*(rd/2+.45);
  if(union)k.label(signX,v+signZ,4.29,along,1.32,badge,dir);
  else k.label(signX,v+signZ,4.64,along,.57,badge,dir);
 }
 const fuel=print(k,'fuel-choices',78,g=>{
  g.fillStyle='#1f2529';g.fillRect(-4,-4,256,64);
  g.fillStyle='#b5ceb9';g.fillRect(64,1,120,24);type(g,'8.88',124,14,22,93,'#1d3228');
  for(let i=0;i<3;i++){
   g.fillStyle=['#f0ce15','#eb8a1b','#e4522c'][i];g.fillRect(82*i+7,31,71,24);
   type(g,String(87+i*2),82*i+42,44,21,66,'#201e19');
  }
 });
 for(const [u,b] of pumps){
  k.block(u,b,.03,5.1,18,.17,0xd3d0c5);
  k.block(u,b,.16,2.6,2.53,4.35,snow);
  k.block(u,b,.15,2.71,2.6,.9,band);
  k.trim(()=>{
   for(const s of [-1,1]){
    k.block(u,b+s*8.4,.15,3.48,.61,.58,0x8b928f);
    const y=b+s*4.93;
    k.block(u,y,.19,2.61,3.83,1.71,snow);
    k.block(u,y,.22,2.74,3.95,.55,band);
    k.block(u,y,1.79,2.85,4.02,.21,union?orange:red);
    for(const dir of [1,3]){
     const a=u+(dir===1?1.37:-1.37);
     k.label(a,y,.94,3.37,.67,fuel,dir);
     k.bar([a,1.67,y+1.5],[a,.53,y+2.12],.062,ink);
     k.bar([a,.53,y+2.12],[a,.36,y+1.34],.062,ink);
     k.bar([a,.36,y+1.34],[a,1.33,y+1.06],.062,ink);
    }
    const lx=u+s*6;
    k.lightPanel([lx-3,4.458,b+1.2],[lx+3,4.458,b+1.2],[lx+3,4.458,b-1.2],[lx-3,4.458,b-1.2],k.art.blank);
   }
  });
 }
 // Four readable sides of the orange ball and the white Mobil stack.
 k.block(x,z,.01,1.34,1.34,8.33,union?chrome:blue);
 if(union){
  const radius=4.78;
  for(let j=0;j<8;j++){
   const a=Math.PI*(j/8-.5),b=a+Math.PI/8,q=Math.max(.006,Math.cos(a));
   k.drum(x,z,9.36+1.49*Math.sin(a),q*radius,q*radius,1.49*(Math.sin(b)-Math.sin(a)),orange,16,Math.max(0,Math.cos(b))/q,false);
  }
  // Two curved number faces follow the ball even when seen obliquely.
  const [l,b,r,t]=badge;
  for(const offset of [0,Math.PI]){
   const point=(i,j)=>{
    const a=side*.62+offset+(i/8-.5)*1.83,f=(j/6-.5)*1.81,R=4.841*Math.cos(f);
    return [x+R*Math.sin(a),9.36+1.501*Math.sin(f),z+R*Math.cos(a)];
   };
   for(let j=0;j<6;j++)for(let i=0;i<8;i++){
    const uv=[l+(r-l)*i/8,b+(t-b)*j/6,l+(r-l)*(i+1)/8,b+(t-b)*(j+1)/6];
    k.lightPanel(point(i,j),point(i+1,j),point(i+1,j+1),point(i,j+1),uv);
   }
  }
 }else{
  k.block(x,z,6.89,17.2,2.39,2.47,snow);
  k.block(x,z,4,13.2,1.87,2.89,blue);
  for(const i of [-1,1]){
   const dir=i>0?0:2;
   k.label(x,z+i*1.27,6.94,16.36,2.33,badge,dir);
   k.label(x,z+i*1.06,4.08,12.65,2.74,print(k,'mobil-grades',96,g=>{
    for(const [j,grade] of ['Regular','Plus','Super'].entries()){
     g.fillStyle=['#0b488a','#123773','#b2242c'][j];g.fillRect(-4,j*19,256,18);
     type(g,grade,78,j*19+10,16,144,'#ffffff');
     type(g,['87','89','91'][j],203,j*19+10,18,64,'#ffe379');
    }
   }),dir);
  }
 }
 k.trim(()=>{
  const u=-side*w*.41;
  k.block(u,z,0,6.1,1.81,.76,0xf1eee4);
  k.label(u,z+1,.11,6,.55,k.art.sign('AIR','#315587'));
 });
}
export const stationCorners={union:canopy,mobil:canopy};
