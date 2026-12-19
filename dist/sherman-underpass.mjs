import {tunnel,tunnelHeight} from './valley-grid.mjs';

// Cut and cover. Both approaches are real openings in the terrain. The
// airport continues across at grade, with an independent road below it.
export function buildShermanUnderpass({box,at,quad,beam,sign,asphalt,curb,buff,paint,gold,iron,metal,glow}){
 const {west,westPortal:a,eastPortal:b,east,z,halfWidth:w,ceiling,floor}=tunnel;
 const deck=(x,u,d=0)=>at([x,z+u],tunnelHeight(x)+.012+d);
 const strip=(x,y,u,v,mat,h=0)=>quad([deck(x,u,h),deck(x,v,h),deck(y,v,h),deck(y,u,h)],mat);
 const stations=[west,a,b,east].flatMap((x,i)=>i===3?[x]:Array.from({length:i===1?32:24},(_,j)=>x+([a,b,east][i]-x)*j/(i===1?32:24)));
 for(let i=1;i<stations.length;i++){
  const x=stations[i-1],y=stations[i],roof=x>=a&&y<=b;
  strip(x,y,-w,w,asphalt);
  for(const side of [-1,1]){
   const u=side*w,edge=side<0?u:u-3;
   strip(x,y,edge,edge+3,curb,.085);
   strip(x,y,side*.75-.21,side*.75+.21,gold,.013);
   if(i%2)strip(x,y,side*13-.19,side*13+.19,paint,.012);
   strip(x,y,side*25-.2,side*25+.2,paint,.012);
   const wall=[deck(x,u),deck(y,u),at([y,z+u],roof?ceiling:.62),at([x,z+u],roof?ceiling:.62)];
   quad(side===1?wall.reverse():wall,roof?buff:curb);
   if(!roof)beam([x,z+u],.62,[y,z+u],.62,.26,buff,true);
   if(roof&&i%3===0){
    box([(x+y)/2,z+u-side*.3],-3.1,.055,4.95,.28,curb);
    box([(x+y)/2,z+side*21],ceiling-.085,2.25,.12,.41,glow);
   }
  }
 }
 box([(a+b)/2,z],-.39,(b-a)*.31,.42,w*2*.31,curb);
 for(const [x,facing] of [[a,-1],[b,1]]){
  box([x,z],.22,.92,1.64,(w*2+4)*.31,buff);
  box([x+facing*1.6,z],.24,.09,1.16,13.6,iron);
  const front=x+facing*1.8;
  sign([front,z+facing*21],[front,z-facing*21],.24,1,'VAN NUYS AIRPORT   •   SHERMAN WAY',7);
  for(const side of [-1,1]){
   box([x,z+side*w],-2.43,.95,6.73,.56,curb);
   for(let j=0;j<5;j++)box([x+facing*1.6,z+side*w],floor+.5+j*.53,.09,.26,.55,gold);
   beam([x,z+side*w],1,[x,z+side*w],2.18,.05,metal);
  }
  beam([x,z-w],2.12,[x,z+w],2.12,.06,metal);
 }
}
