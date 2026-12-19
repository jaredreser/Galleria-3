// In the basin the river runs between vegetated banks. Downstream of
// Sepulveda Dam a narrow low-flow channel crosses jointed concrete.
// Use the same cross-sections as the base surface and keep all plants
// below the lip, leaving paths, bridge decks and runway approaches open.
import {regionalRiverBridges} from './regional-access-plan.mjs';
import {riverPoints,riverHalfWidth as rim,waterHalfWidth as flow,riverbedHeight as bed,riverBedHalf as toe,riverRim} from './regional-roads-plan.mjs';

const rust=0x80724d,silt=0x9e906c;
const bank=v=>bed+Math.max(0,Math.abs(v)-toe)*(riverRim-bed)/(rim-toe);
export function buildRiverBanks(at){
 for(let i=1;i<riverPoints.length;i++){
  const [x,z]=riverPoints[i-1],[bx,bz]=riverPoints[i],dx=bx-x,dz=bz-z;
  const k=at(x,z),basin=x< -765&&x> -1890;
  const pt=(t,v,h)=>[dx*t,bank(v)+h,dz*t+v];
  function band(t,u,v,w,color,h=.019,endV=v,endW=w){
   if(v>w)k.quad(pt(t,w,h),pt(t,v,h),pt(u,endV,h),pt(u,endW,h),color);
   else k.quad(pt(t,v,h),pt(t,w,h),pt(u,endW,h),pt(u,endV,h),color);
  }
  for(const side of [-1,1]){
   if(basin){
    const width=j=>13.2+Math.sin(j*1.64+side)*3.1;
    band(0,1,0,side*width(i-1),0x387673,.044,0,side*width(i));
    band(0,1,side*width(i-1),side*toe,i%3?rust:silt,.035,side*width(i),side*toe);
    band(0,1,side*toe,side*rim,i%4?0x788353:0x8a8c59);
   }else{
    // Dark wet shoulders taper out into the dry floor.
    const edge=j=>side*(flow+1.3+Math.sin(j+side)*.58);
    band(0,1,side*(flow-.04),edge(i-1),0x768483,.028,side*(flow-.04),edge(i));
    band(0,1,side*(toe-.48),side*toe,0x8c8c7f);
    band(0,1,side*(rim-1.65),side*(rim-.05),0x888779);
   }
  }
  // Leave the complete bridge envelope clear of the taller bank plants.
  if(regionalRiverBridges.some(({bounds:[w,n,e,s]})=>x<e+5&&bx>w-5&&
   Math.min(z,bz)<s+rim&&Math.max(z,bz)>n-rim))continue;
  k.trim(()=>{
   if(basin){
    const leaves=[0x45572d,0x657e41,0x91a34b];
    for(let j=0;j<5;j++){
     const seed=i*7+j,t=.12+.18*j,side=seed%2?1:-1;
     const [a,y,b]=pt(t,side*(22+Math.sin(seed*3.57)*5),0);
     k.canopy(a,b,y+.34,5+2*Math.sin(seed),3.8,1.28+.51*Math.cos(seed),leaves,seed,5,false);
     const [u,v,w]=pt(t,side*15.7,.05);
     for(const dir of [-1,1]){
      k.quad([u-1.1,v,w],[u+1.1,v,w],[u+dir*2,v+.89,w+side*2],null,dir>0?0xa29f4c:0x647335);
     }
    }
   }else{
    // One transverse expansion joint approximately every five metres.
    const n=Math.max(1,Math.round(Math.hypot(dx,dz)/17));
    for(let j=0;j<n;j++)for(const side of [-1,1]){
     const a=j/n,b=a+.012/n;
     band(a,b,side*(flow+1.43),side*(toe-.48),0x87877d,.025);
     band(a,b,side*toe,side*(rim-1.65),0x85867b,.025);
    }
    if(x>-660&&dx>39&&i%3===1){
     // Recessed storm drains, grate and the mineral streak below each.
     const f=i%2===1?1:-1;
     band(.28,.67,f*25.3,f*33.1,0x85837c,.033);
     band(.33,.62,f*26.4,f*32.2,0x343b36,.048);
     for(let j=0;j<7;j++)band(.34+j*.044,.351+j*.044,f*26.4,f*32.2,0x66665c,.058);
     band(.34,.6,f*toe,f*26.4,0x919788,.034);
    }
   }
   // Short broken crests catch the sky across the flow.
   for(let j=0;j<12;j++){
    const q=i*12+j,t=.035+j*.078,v=4.7*Math.cos(q*2.481);
    const width=.31+.87*Math.sin(q*1.83)**2;
    const lean=.006+.027*Math.sin(q*3.161),d=.008+.014*Math.cos(q*6.43)**2;
    const color=[0x609c9c,0x518b90,0x417f87,0x397280,0x719e9b][q%5];
    k.quad(pt(t-lean,v-width,.063),pt(t,v+.15,.063),pt(t+lean*.63,v+width,.063),
     pt(t+d,v,.063),color);
   }
  });
 }
}
