import {tunnel,tunnelHeight} from './valley-grid.mjs';

// Cut and cover. Both approaches are real openings in the terrain. The
// airport continues across at grade, with an independent road below it.
export function buildShermanUnderpass({material,box,at,quad,beam,sign,asphalt,curb,buff,paint,gold,iron,metal,glow}){
 const {west,westPortal:a,eastPortal:b,east,z,halfWidth:w,ceiling,floor}=tunnel;
 const pavement=material('Sherman Way covered asphalt',0x34383a,{roughness:.99});
 pavement.userData.worldDamageSupportSurface=true;
 const tile=material('Sherman Way tunnel tiles',0x8e928a,{roughness:.72});
 const fascia=material('VNY blue trim',0x315468,{roughness:.72});
 const deck=(x,u,d=0)=>at([x,z+u],tunnelHeight(x)+.012+d);
 const strip=(x,y,u,v,mat,h=0)=>quad([deck(x,u,h),deck(x,v,h),deck(y,v,h),deck(y,u,h)],mat);
 const stations=[west,a,b,east].flatMap((x,i)=>i===3?[x]:Array.from({length:i===1?32:24},(_,j)=>x+([a,b,east][i]-x)*j/(i===1?32:24)));
 for(let i=1;i<stations.length;i++){
  const x=stations[i-1],y=stations[i],roof=x>=a&&y<=b;
  strip(x,y,-w,w,roof?pavement:asphalt);
  if(roof){
   if(i%2===0)box([x,z],ceiling-.06,.18,.12,2*w*.31,metal);
   for(const off of [-9,9]){
    box([(x+y)/2,z+off],ceiling-.061,(y-x)*.31,.12,.49,iron);
    box([(x+y)/2,z+off],ceiling-.128,(y-x)*.31-.44,.046,.21,glow);
   }
  }
  for(const side of [-1,1]){
   const u=side*w,edge=side<0?u:u-3;
   strip(x,y,edge,edge+3,curb,.085);
   strip(x,y,side*.75-.21,side*.75+.21,gold,.013);
   if(i%2)strip(x,y,side*13-.19,side*13+.19,paint,.012);
   strip(x,y,side*25-.2,side*25+.2,paint,.012);
   const wall=[deck(x,u),deck(y,u),at([y,z+u],roof?ceiling:.62),at([x,z+u],roof?ceiling:.62)];
   quad(side===1?wall.reverse():wall,roof?tile:curb);
   if(roof){
    const band=(dy,h,mat)=>box([(x+y)/2,z+u-side*.118],floor+dy,(y-x)*.31,h,.063,mat);
    band(.55,.93,iron);
    band(1.2,.26,fascia);band(1.42,.08,paint);
    band(4.68,.54,fascia);
    if(i%2===0)box([x,z+u-side*.26],floor+.72,.29,.16,.053,gold);
   }else{
    box([x,z+u-side*.16],(tunnelHeight(x)+.6)*.5,.053,.62-tunnelHeight(x),.062,buff);
    if(i%3===0)box([x,z+u-side*.32],tunnelHeight(x)+.52,.19,.13,.06,gold);
   }
   if(!roof)beam([x,z+u],.62,[y,z+u],.62,.26,buff,true);
   if(roof&&i%3===0){
    box([(x+y)/2,z+u-side*.3],-3.1,.055,4.95,.28,curb);
    box([(x+y)/2,z+side*21],ceiling-.085,2.25,.12,.41,glow);
   }
  }
 }
 box([(a+b)/2,z],-.39,(b-a)*.31,.42,w*2*.31,iron);
 for(const [x,facing] of [[a,-1],[b,1]]){
  box([x,z],.22,.92,1.64,(w*2+4)*.31,buff);
  box([x+facing*1.6,z],.24,.09,1.16,13.6,iron);
  box([x,z],1.07,1.15,.17,(w*2+5)*.31,fascia);
  for(let offset=-24;offset<=24;offset+=6){
   beam([x,z+offset],1,[x,z+offset],2.12,.038,metal);
  }
  beam([x,z-w],1.58,[x,z+w],1.58,.04,metal);
  const front=x+facing*1.8;
  sign([front,z+facing*21],[front,z-facing*21],.24,1,'VAN NUYS AIRPORT   •   SHERMAN WAY',7);
  for(const side of [-1,1]){
   box([x,z+side*w],-2.43,.95,6.73,.56,curb);
   box([x+facing*1.62,z+side*w],floor+1.65,.095,3,.79,iron);
   for(let j=0;j<5;j++){
    const p=[x+facing*1.84,z+side*(w-1.2)],q=[p[0],z+side*(w+1.2)],h=floor+.27+j*.56;
    beam(p,h,q,h+.39,.18,gold,true);
   }
   const marker=[x+facing*1.65,z+side*25.6];
   box(marker,.15,.099,1.03,1.02,iron);
   for(const flip of [-1,1])beam([x+facing*1.87,marker[1]+flip*1.2],.49,[x+facing*1.87,marker[1]],-.15,.13,gold,true);
   beam([x,z+side*w],1,[x,z+side*w],2.18,.05,metal);
  }
  beam([x,z-w],2.12,[x,z+w],2.12,.06,metal);
 }
}
