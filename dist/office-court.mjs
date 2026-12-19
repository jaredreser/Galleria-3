// A walkable ground-floor route under the traced office and cafe roofs.
// Furniture, walls and doors use the same plan as the landing checks.
import * as T from './vendor/three.module.min.js';
import {officeCourt as plan} from './office-court-plan.mjs';

// Fine aggregate, pearl tile and narrow joints, repeated in world space.
// One 64 KiB tile, allocated only when the rebuilt Galleria is visited.
function terrazzoMap(){
 const size=128,pixels=new Uint8Array(size*size*4);
 let seed=2002;
 const sample=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 for(let row=0;row<size;row++)for(let col=0;col<size;col++){
  const grid=Math.min(row%64,col%64),tile=(row>=64)!==(col>=64)?5:-2;
  const shade=Math.round(tile+sample()*7-4+(sample()<.07?sample()*48-31:0)-(grid===0?32:grid===1?5:0));
  const i=(row*size+col)*4;
  pixels[i]=Math.min(255,222+shade);pixels[i+1]=214+shade;pixels[i+2]=196+shade;pixels[i+3]=255;
 }
 const map=new T.DataTexture(pixels,size,size,T.RGBAFormat);
 map.name='Pearl terrazzo';map.wrapS=map.wrapT=T.RepeatWrapping;
 map.repeat.set(.53,.53);map.colorSpace=T.SRGBColorSpace;map.minFilter=T.LinearMipmapLinearFilter;
 map.magFilter=T.LinearFilter;map.generateMipmaps=true;map.anisotropy=4;map.needsUpdate=true;
 return map;
}

export function buildOfficeCourt({at,box,cyl,panel,beam,quad,floor,add,crown,mat,stone,cream,graphite,silver,
 glass,darkGlass,railGlass,darkPaving,timber,bark,leaf,lightLeaf,pot,soil,lamps}){
 const {floor:base,ceiling,rooms,garden,roomWalls,gardenWalls,fixtures,doors}=plan;
 const [left,north,right,south]=plan.patio;
 const gold=mat('2000s brushed brass',0xc1974f,{roughness:.48,metalness:.21});
 const stoneFloor=mat('2000s lobby terrazzo',0xffffff,{map:terrazzoMap(),roughness:.54});
 const [lobby,corridor]=rooms,y=base+.022;
 const metre=.31,offset=([x,z],dx,dz)=>[x+dx/metre,z+dz/metre];
 const middle=(a,b,t=.5)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
 const length=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1])*metre;
 const outline=([w,n,e,s])=>[[w,n],[e,n],[e,s],[w,s]];
 const edges=(points,fn)=>points.forEach((p,i)=>fn(p,points[(i+1)%points.length]));
 const rim=(poly,h,d,w,m)=>edges(poly,(a,b)=>panel(a,b,h,d,w,m));
 // Terrazzo, inlaid borders and a shaded soffit. The existing plaza
 // extends beneath these rooms, including the open-to-sky garden.
 floor(lobby,[garden],y,stoneFloor);floor(corridor,[],y,stoneFloor);
 floor(garden,[],y,stone);
 for(let i=1;i<=4;i++)rim(outline([left+i*1.12,north+i*1.12,right-i*1.12,south-i*1.12]),y+.004,.009,i===1?.28:.036,i===1?cream:darkPaving);
 for(const k of [1.4,2.1])rim(outline([left-k,north-k,right+k,south+k]),y+.004,.009,k<2?.21:.048,k<2?darkPaving:gold);
 rim(outline([131,133,229,235]),y+.006,.012,.12,darkPaving);
 // Downward-facing ceiling panels leave the real courtyard void open.
 function soffit(a,b,c,d){
  const p=outline([a,b,c,d]).map(q=>at(q,ceiling));
  quad(p,cream);
 }
 soffit(lobby[0][0],lobby[0][1],lobby[2][0],north);
 soffit(lobby[0][0],north,left,south);
 soffit(right,north,lobby[2][0],south);
 soffit(lobby[0][0],south,lobby[2][0],lobby[2][1]);
 soffit(corridor[0][0],corridor[0][1],corridor[2][0],corridor[2][1]);
 quad([at([corridor[0][0],corridor[2][1]],ceiling),...corridor.slice(2).map(p=>at(p,ceiling))],cream);
 // Ribs frame the ceiling. The two long strips lead into the office lobby.
 for(const k of [2.1,3.1])rim(outline([left-k,north-k,right+k,south+k]),ceiling-.11,.24,.14,k>3?lamps:timber);
 for(const x of [141,161,180,199,218])for(const z of [140,153,169,187,205,218,232]){
  if((x>left-4&&x<right+4&&z>north-5&&z<south+4)||(x===180&&z===232))continue;
  box([x,z],ceiling-.055,2.06,.13,.86,cream);
  box([x,z],ceiling-.131,1.78,.03,.66,lamps);
 }
 for(const z of [150.1,160.95]){
  panel([223,z],[294,z],ceiling-.14,.25,.21,timber);
  panel([223,z],[294,z],ceiling-.28,.045,.15,lamps);
  panel([232,z],[294,z],y+.004,.01,.14,darkPaving);
 }
 // A stepped opal pendant picks out the south entrance over the
 // original elevator position. Its lower edge clears the door lintel.
 const centre=[172,232];
 cyl(centre,ceiling-.038,1.65,.085,timber,true);
 cyl(centre,ceiling-.095,1.54,.046,gold,true);
 cyl(centre,ceiling-.124,1.44,.025,cream,true);
 for(let i=0;i<8;i++){
  const t=i*Math.PI*.25,p=offset(centre,1.1*Math.cos(t),1.1*Math.sin(t));
  beam(p,ceiling-.13,p,ceiling-.52,.024,gold);
 }
 for(const [r,drop] of [[1.29,.52],[.92,.73],[.55,.94]]){
  cyl(centre,ceiling-drop,r,.069,gold,true);
  cyl(centre,ceiling-drop-.118,r-.046,.17,lamps,true);
  cyl(centre,ceiling-drop-.196,r-.029,.033,gold,true);
 }
 cyl(centre,ceiling-1.166,.478,.05,lamps,true);
 // Timber panels alternate with recessed smoked-glass office doors.
 for(const [a,b] of roomWalls){
  const l=length(a,b),sections=Math.max(1,Math.round(l/2.7)),hall=a[0]===232&&a[1]===b[1];
  panel(a,b,(base+ceiling)/2,ceiling-base,.102,cream);
  panel(a,b,base+.18,.36,.16,graphite);
  panel(a,b,ceiling-.47,.86,.156,timber);
  panel(a,b,ceiling-.92,.04,.18,gold);
  for(let i=0;i<sections;i++){
   const lo=i/sections,hi=(i+1)/sections;
   const p=t=>middle(a,b,lo+(hi-lo)*t);
   if(hall&&i>=2&&i<=4&&a[1]<150){
    panel(p(.045),p(.955),base+1.57,3.14,.175,graphite);
    panel(p(.10),p(.9),base+1.36,2.68,.196,silver);
    panel(p(.495),p(.505),base+1.36,2.68,.214,graphite);
    panel(p(.43),p(.57),base+2.919,.154,.215,lamps);
    continue;
   }
   if(l<3)continue;
   panel(p(.01),p(.99),base+1.86,3,.145,i%4===2?timber:darkGlass);
   if(i%4===2){
    for(let j=1;j<10;j++)panel(p(j/10-.01),p(j/10+.01),base+1.86,3,.17,stone);
   }else{
    panel(p(.04),p(.96),base+1.72,.08,.17,silver);
    panel(p(.482),p(.518),base+1.86,3,.176,silver);
    panel(p(.04),p(.96),base+2.86,.47,.168,glass);
   }
  }
 }
 for(const [a,b] of gardenWalls){
  const n=Math.ceil(length(a,b)/2.45);
  panel(a,b,base+.15,.3,.25,stone);
  panel(a,b,base+1.96,3.38,.025,railGlass);
  panel(a,b,base+3.87,.9,.18,timber);
  panel(a,b,base+2.96,.085,.12,graphite);
  for(let j=0;j<=n;j++)box(middle(a,b,j/n),base+1.96,.098,3.74,.098,graphite);
 }
 // Only lintels, jambs and thresholds span the four real doorways.
 for(const {a,b} of doors){
  for(const p of [a,b]){
   box(p,base+1.78,.21,3.56,.21,graphite);
   box(p,base+.22,.29,.44,.29,silver);
  }
  panel(a,b,base+3.63,1.32,.33,stone);
  panel(a,b,base+3,.14,.38,gold);
  panel(a,b,base+2.91,.048,.34,lamps);
  panel(a,b,base+.035,.038,.27,gold);
 }
 // Two framed reliefs behind the seats. Sloping bands of brass, wood
 // and green ceramic echo the foothills above the Valley.
 function relief(x,z,along,tones){
  const p=(u,d)=>offset([x,z],along?u:d,along?-d:u);
  panel(p(-2.64,.11),p(2.64,.11),base+1.99,1.87,.057,gold);
  panel(p(-2.57,.15),p(2.57,.15),base+1.99,1.74,.042,cream);
  for(let row=0;row<3;row++){
   const values=Array.from({length:11},(_,i)=>base+2.38-row*.392+.18*Math.sin(i*1.61+row+z)+.12*Math.cos(i*2.2-row));
   for(let j=0;j<10;j++){
    const d=.18+.009*row,a=p((j-5)*.501,d),b=p((j-4)*.501,d);
    quad([at(b,base+1.15),at(a,base+1.15),at(a,values[j]),at(b,values[j+1])],tones[row]);
   }
  }
 }
 relief(193,lobby[2][1],true,[timber,glass,pot]);
 relief(lobby[0][0],175,false,[darkPaving,leaf,darkGlass]);
 // Seat walls, a reception desk and two raised planting beds.
 const foliage=(p,h,r,t,m)=>add(crown,m,at(p,h),new T.Quaternion(),new T.Vector3(r,t,r*.95));
 for(const {type,p,width,depth} of fixtures){
  if(type==='column'){
   cyl(p,base+2.17,.235,4.34,stone);
   cyl(p,base+.19,.256,.37,silver);
   cyl(p,ceiling-.18,.31,.34,timber);
   cyl(p,ceiling-.39,.286,.085,lamps);
  }else if(type==='bench'){
   for(const k of [-1,1]){
    box(offset(p,k*1.22,0),base+.26,.22,.47,.69,graphite);
    box(offset(p,k*1.22,.31),base+.60,.094,.46,.065,graphite);
   }
   for(let i=0;i<5;i++)box(offset(p,0,-.29+i*.143),base+.48,width,.095,.125,timber);
   for(let i=0;i<2;i++)box(offset(p,0,.32),base+.68+i*.162,width,.14,.076,timber);
  }else if(type==='tree'){
   box(p,base+.28,width,.56,depth,darkPaving);
   box(p,base+.56,width+.03,.09,depth+.03,cream);
   box(p,base+.616,width-.27,.042,depth-.27,soil);
   beam(p,base+.55,p,base+3.43,.155,bark);
   for(let j=0;j<9;j++){
    const a=j*2.39996,u=Math.cos(a),v=Math.sin(a),t=offset(p,u*1.21,v*1.21);
    const h=base+3.35+(j%4)*.41;
    beam(p,h-1.56,t,h,.083,bark);
    foliage(t,h,.99,.84,j%3?leaf:lightLeaf);
    foliage(offset(t,u*.56,v*.56),h+.29,.56,.49,j%2?lightLeaf:leaf);
    foliage(offset(p,u*.76,v*.76),base+.78,.31,.25,j%2?leaf:lightLeaf);
   }
   foliage(p,base+4.82,1.34,1.04,lightLeaf);
  }else if(type==='pot'){
   cyl(p,base+.42,.41,.78,pot);cyl(p,base+.79,.45,.116,gold);
   for(let j=0;j<6;j++)foliage(offset(p,.23*Math.sin(j*2.4),.23*Math.cos(j*2.4)),base+1.08+j*.046,.27,.34,j%3?leaf:lightLeaf);
  }else if(type==='desk'){
   box(p,base+.6,width-.15,1,depth-.21,timber);box(p,base+.14,width-.1,.2,depth-.15,graphite);
   box(p,base+1.12,width,.12,depth,cream);
   for(let j=0;j<3;j++)box(offset(p,-.52,0),base+.43+j*.21,.033,.037,depth-.24,gold);
   for(const k of [-1,1]){
    const q=offset(p,.24,k*1.37);
    box(q,base+1.28,.14,.23,.17,graphite);box(q,base+1.57,.104,.4,.67,graphite);
    box(offset(q,.056,0),base+1.57,.017,.34,.6,glass);
   }
  }else if(type==='seat'){
   cyl(p,base+.28,.09,.56,silver);box(p,base+.56,.64,.13,.66,darkGlass);
   box(offset(p,.28,0),base+.85,.10,.58,.65,darkGlass);
  }
 }

 // Inlaid bronze arrows lead from either side of the garden to the
 // through lobby. No extra sign textures or per-frame animations.
 function arrow(x,z,angle){
  const c=Math.cos(angle),s=Math.sin(angle);
  const p=(u,v)=>offset([x,z],u*c-v*s,u*s+v*c);
  box([x,z],y+.007,.84,.018,.89,pot,-angle);
  for(const k of [-1,1])panel(p(-.14,.28*k),p(.11,0),y+.022,.012,.108,gold);
 }
 for(const x of [144,162,178,194,209])arrow(x,215,0);
 for(const x of [152,174,193,214,233,251,269,286])arrow(x,156,0);
 for(const z of [175,193])arrow(158,z,-Math.PI/2);
 for(const z of [201,187,172])arrow(212,z,-Math.PI/2);
 arrow(169,229,-Math.PI/2);arrow(193,184,0);
 // Suspended signs mark the public exit and its last turn.
 function marker(x,z,toEast,turn=false){
  const p=(u=0,v=0)=>offset([x,z],toEast?v:u,toEast?u:v);
  const h=base+3.13;
  panel(p(-1.05),p(1.05),h,.5,.091,pot);
  panel(p(-1.05),p(1.05),h-.255,.027,.09,gold);
  for(const side of [-.83,.83])beam(p(side),h+.23,p(side),ceiling,.019,graphite);
  // The reader faces east along the passage or north in the garden hall.
  const line=(x0,y0,x1,y1)=>beam(p(x0-.12,toEast?-.06:.06),h+y0,p(x1-.12,toEast?-.06:.06),h+y1,.036,lamps,true);
  const strokes=[
   [[0,0],[0,1],[.72,1],[.72,.51],[0,.51]],
   [[0,1],[0,0],[.68,0]],
   [[0,0],[.38,1],[.76,0],null,[.19,.43],[.57,.43]],
   [[0,1],[.74,1],[0,0],[.74,0]],
   [[0,0],[.38,1],[.76,0],null,[.19,.43],[.57,.43]]
  ];
  strokes.forEach((points,i)=>{
   for(let j=1;j<points.length;j++){
    const a=points[j-1],b=points[j];
    if(a&&b)line(-.69+.274*i+.236*a[0],.236*a[1]-.118,-.69+.274*i+.236*b[0],.236*b[1]-.118);
   }
  });
  if(turn){
   line(.75,0,1.03,0);line(.87,.12,.75,0);line(.87,-.12,.75,0);
  }else if(toEast){
   line(.9,-.116,.9,.128);line(.78,.012,.9,.128);line(1.02,.012,.9,.128);
  }else{
   line(.75,0,1.03,0);line(.91,.12,1.03,0);line(.91,-.12,1.03,0);
  }
 }
 marker(207,215,true,true);
 marker(158,164,false);marker(214,164,false);
 marker(238,155.5,true);marker(292.5,156.6,true);
}
