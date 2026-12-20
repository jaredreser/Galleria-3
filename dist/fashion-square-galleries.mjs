import * as T from './vendor/three.module.min.js';
import {anchorNames} from './fashion-square-art.mjs';
import {squarePoint as pt,squareLocal as local} from './fashion-square-plan.mjs';

// Real storefront recesses and foreground merchandise provide parallax on a
// walk along either gallery. The anchor interiors end at their entrance doors.
export function buildGalleries({
 site,phase,historic,modernOnly,original,renovated,renovatedHistoric,at,add,box,beam,cylinder,panel,quad,
 tileFloor,title,shelves,glassEntry,offset,facade,stroke,block,
 white,tan,brown,dark,glass,skylight,metal,cream,wood,stock,gold,glow,displayGlass,displayBack,
 teal,steel,brass,cladding,ribbon,ferns,planter,tile,water,bronze,snowCaps
}){
 const H=site.upper;
 const vector=([x,y,z])=>at(pt(x,z),y);
 const face=(arr,mat)=>quad(arr.map(vector),mat);
 const line=([x,y,z],[x2,y2,z2],d,m)=>beam(pt(x,z),y,pt(x2,z2),y2,d,m,true);
 const planterPlant=(p,y,r)=>{
  const [x,z]=local(...p);
  for(let j=0;j<9;j++){
   const a=j*2.4,l=(.44+.26*(j%3))*r,c=Math.cos(a),s=Math.sin(a),h=y+(1.08-(j%3)*.21)*r;
   const leaf=k=>[x+l*c*.61+k*s*r*.196,y+(h-y)*.75,z+l*s*.61-k*c*r*.196];
   face([[x,y,z],leaf(-1),[x+l*c,h,z+l*s],leaf(1)],ferns);
  }
 };
 const diamond=new T.OctahedronGeometry(1);
 for(const [i,shop] of site.storefronts.entries()){
  const {p,normal:n,width:w,depth:d,level,volume,style,names}=shop;
  const y=level*H,point=(x,f)=>offset(p,n,f,x);
  const block=(x,f,h,a,b,c,m)=>facade(point(x,f),y+h,a,b,c,n,m);
  const food=shop.along;
  const drawName=name=>title(name,point(0,d+.018),y+3.859,w-.16,1.024,n);
  phase(volume,()=>{
   const lintel=food?teal:i%4===0?brown:i%3===0?cladding:white;
   block(0,d*.5,3.883,w,1.027,d,lintel);
   block(0,d*.5,.153,w,.306,d,food?wood:planter);
   block(0,d*.44,3.32,w-.05,.039,d*.84,glow);
   const wings=1+Math.floor(w/6);
   for(let j=0;j<wings;j++)shelves(style,point((j-(wings-1)/2)*w/wings,.036),y+1.803,w/wings,3.07,n);
   for(const s of [-1,1]){
    block(s*(w/2-.099),d*.5,2.25,.19,4.5,d+.018,lintel);
    block(s*(w/2-.126),d+.033,2.22,.11,4.44,.078,food?brass:cream);
   }
   if(food){
    block(0,d-.33,.59,w-.37,1.18,.64,i%2?tile:teal);
    block(0,d-.36,1.17,w-.34,.127,.78,white);
    block(0,d-.33,.5,w-.44,.065,.67,gold);
    for(const s of [-1,1]){
     block(s*1.8,d-.38,1.37,.41,.279,.31,dark);
     block(s*1.8,d-.213,1.4,.32,.125,.018,glow);
    }
    block(0,d-.35,1.48,2.48,.527,.51,displayGlass);
    for(let j=-3;j<=3;j++)block(j*.329,d-.31,1.32,.25,.18,.24,stock[(i+j)%stock.length]);
    return;
   }
   // Shallow windows and inset door glass stop at the same plane as the
   // physical display cases. Put trim in front and stock behind the pane.
   const door=Math.min(w*.135,1.33);
   block(0,d-.015,1.817,w-.37,3.04,.018,displayGlass);
   block(0,d-.6,1.71,2*door,3.3,.044,glass);
   block(0,d-.036,2.73,2*door,.083,.064,metal);
   for(const a of [-door,0,door])block(a,d+.012,1.76,.052,3.22,.073,i%3?dark:brass);
   for(const s of [-1,1]){
    block(s*.124,d+.052,1.29,.039,.75,.062,brass);
    const x=s*(door+w/2)/2;
    block(x,.46,.47,w*.27,.31,.58,i%2?displayBack:wood);
    if(style===0){
     // Garment on a head form with a brass stand and tapered skirt.
     const cloth=stock[(i*3+(s===1?1:0))%stock.length];
     block(x,.53,1.01,.049,.84,.042,brass);
     add(diamond,cloth,at(point(x,.51),y+1.85),undefined,new T.Vector3(.46,.713,.32));
     block(x,.5,1.39,.54,.54,.39,cloth);
     add(diamond,cream,at(point(x,.5),y+2.55),undefined,new T.Vector3(.17,.24,.18));
    }else if(style===1){
     for(const [j,h] of [1.01,1.77,2.53].entries()){
      block(x,.54,h-.12,1.23,.057,.53,white);
      block(x,.56,h,.76,.15,.28,stock[(i+j)%stock.length]);
      block(x-.187,.56,h+.141,.35,.15,.28,stock[(i+j)%stock.length]);
     }
    }else if(style===5){
     block(x,.5,.91,1.35,.54,.53,brown);
     block(x,.52,1.425,1.29,.52,.54,displayGlass);
     add(diamond,gold,at(point(x,.5),y+1.33),undefined,new T.Vector3(.26,.22,.135));
    }else{
     for(let j=0;j<3;j++){
      const h=.47+((j+i)%3)*.184;
      block(x+.45*(j-1),.51,.63+h/2,.369,h,.31,stock[(i+j)%stock.length]);
      block(x+.45*(j-1),.679,.67+h/2,.23,.12,.024,gold);
     }
    }
   }
  });
  // Era batches are siblings. Draw each sign once, even when only one
  // branch of the two-storey building exists in the active year.
  if(volume.phase==='enclosed'){
   if(names.photo===names.modern)renovated(()=>drawName(names.photo));
   else{
    // A dedicated 1990s branch excludes this lettering from both other eras.
    renovatedHistoric(()=>drawName(names.photo));modernOnly(()=>drawName(names.modern));
   }
  }else if(names.brick===names.modern&&names.photo===names.brick)drawName(names.brick);
  else{
   if(names.brick===names.photo)historic(()=>drawName(names.brick));
   else{original(()=>drawName(names.brick));renovatedHistoric(()=>drawName(names.photo))}
   modernOnly(()=>drawName(names.modern));
  }
 }
 diamond.dispose();
 // Glass entrance banks frame matching anchor names on both levels.
 for(const west of [true,false]){
  const x=west?-52:40,n=west?[1,0]:[-1,0],p=pt(x,0);
  glassEntry(p,n,16);
  for(const y of [3.61,H+.1])facade(offset(p,n,.208),y,19,.125,.42,n,white);
  for(const j of [-1,1])facade(offset(p,n,.116,j*8.32),5.29,.56,10.58,.46,n,cladding);
  const lowerTitle=i=>title(anchorNames[i],offset(p,n,.28),4.17,west?7.45:5.9,1.03,n);
  renovatedHistoric(()=>lowerTitle(west?0:1));modernOnly(()=>lowerTitle(west?2:3));
  renovated(()=>{
   facade(offset(p,n,.079),H+1.936,16,3.83,.135,n,glass);
   for(let j=-7;j<=7;j++)facade(offset(p,n,.23,j*1.117),H+1.74,.079,3.53,.175,n,brass);
   facade(offset(p,n,.101),H+4.65,17.18,2.59,.29,n,white);
   for(const y of [H+.18,H+2.98,H+3.32])facade(offset(p,n,.245),y,16.21,.094,.093,n,teal);
  });
  original(()=>{
   // A high blade on each end store framed the original outdoor court.
   const label=west?'The Broadway':'Bullock’s';
   title(label,offset(p,n,.22),10.6,west?14.83:11.5,2.25,n);
   for(const y of [6.2,13.8])facade(offset(p,n,.105),y,21.32,.14,.19,n,tan);
   for(const a of [-9,-7,7,9])facade(offset(p,n,.091,a),10.12,.115,7.38,.155,n,cladding);
  });
  const upperTitle=i=>title(anchorNames[i],offset(p,n,.302),H+4.52,west?10.49:7.96,1.695,n);
  renovatedHistoric(()=>upperTitle(west?0:1));modernOnly(()=>upperTitle(west?2:3));
 }
 // Two parallel bands of terracotta diamonds run the length of the mall.
 // Each deck is a separate face so none cover a void or stair lane.
 renovated(()=>{
  for(const d of site.decks){
   if(d.id==='parking-deck')continue;
   tileFloor(d.bounds,H+.012);
  }
  for(const [a,,b] of site.voids){
   for(const z of [-4.9,4.9]){
    const v=pt(0,z)[1];
    const left=[a,v],right=[b,v];
    panel(left,right,H-.19,.416,.155,white);
    panel(left,right,H-.31,.053,.169,brass);
    stroke(left,right,H+.015,.085,tan);
   }
  }
  for(const p of site.hangingGardens){
   box(p,H+.698,2.54,.448,.432,cladding);
   box(p,H+.912,2.59,.059,.47,white);
   const [x,z]=local(...p),side=Math.sign(z);
   for(const dx of [-.799,.799]){
    const support=(y,d,l)=>[x+dx+l,H+y,z+side*d];
    for(const [a,b,c,d] of [[1.064,.247,.447,.247],[.447,.247,.447,-.229],[.447,-.229,.933,-.229]])
     face([support(a,b,-.052),support(a,b,.052),support(c,d,.052),support(c,d,-.052)],steel);
   }
   for(const dx of [-.91,-.308,.308,.91])planterPlant([p[0]+dx/.31,p[1]],H+.927,.486);
  }
  // Gable ends and narrow black mullions over the arcade. Shorter runs
  // of milky fabric alternate with open glass either side of the atrium.
  for(const roof of site.slopedRoofs){
   const [w,n]=local(...roof.bounds.slice(0,2)),[e,s]=local(...roof.bounds.slice(2));
   const main=roof.axis==='z',link=roof.id==='link-gable',start=main?w:n,end=main?e:s;
   const half=main?(s-n)/2:(e-w)/2,mid=main?(s+n)/2:(w+e)/2;
   const p=(t,j,y=0)=>main?[t,y,mid+j]:[mid+j,y,t];
   const {peak,edge}=roof;
   const bays=main?30:Math.round((end-start)/2.7);
   for(const side of [-1,1]){
    const r=side*half;
    face([p(start,0,peak),p(end,0,peak),p(end,r,edge),p(start,r,edge)],skylight);
    line(p(start,r,edge-.065),p(end,r,edge-.065),.202,dark);
    for(let i=0;i<=bays;i++){
     const t=start+(end-start)*i/bays;
     line(p(t,0,peak),p(t,r,edge),.096,dark);
    }
    const y=(edge+peak)*.5;
    line(p(start,r/2,y),p(end,r/2,y),.076,dark);
   }
   line(p(start,0,peak-.045),p(end,0,peak-.045),.134,steel);
   for(const t of [start,end])face([p(t,-half,edge),p(t,0,peak),p(t,half,edge)],skylight);
   for(let i=0;i<=bays;i+=2){
    const t=start+(end-start)*i/bays;
    line(p(t,-half,edge-.23),p(t,half,edge-.23),.422,white);
    line(p(t,-half,edge-.443),p(t,half,edge-.443),.143,dark);
    if(!link)for(const u of [-3.6,-1.8,0,1.8,3.6]){
     const spot=(i,j)=>p(t+i*.058,u+j*.058,edge-.53);
     face([spot(-1,-1),spot(1,-1),spot(1,1),spot(-1,1)],glow);
    }
    if(link){
     for(const side of [-1,1])line(p(t,side*half,edge),p(t,side*half,H),.08,white);
    }
   }
   if(link)for(const side of [-1,1])face([p(start,side*half,H),p(start,side*half,edge),p(end,side*half,edge),p(end,side*half,H)],displayGlass);
   if(main)for(const j of [0,1,2,3,6,10,11,18,19,20,23,24,27,28,29]){
    const t=start+(end-start)*(j+.5)/bays;
    for(const side of [-1,1]){
     const edgeY=edge+.051;
     const corner=(x,r)=>p(t+x*1.53,r*side,edgeY+(peak-edge)*(.99-r/half));
     const point=p(t,half*side*.5,(peak+edgeY)*.5+.035);
     const corners=[corner(-1,0),corner(1,0),corner(.84,half),corner(-.84,half)];
     corners.forEach((q,i)=>face([q,corners[(i+1)%4],point],white));
    }
   }
  }
  for(const x of [-5.4,5.4])for(const s of [-1,1]){
   const dir=s<0?-1:1;
   for(const z of [12.2,16.6,21.01]){
    box(pt(x,s*z),2.21,.19,4.38,3.91,glass);
    for(const dz of [-1.99,0,1.99])box(pt(x-Math.sign(x)*.115,s*z+dz),2.26,.087,4.48,.118,brass);
   }
   if(dir>0)for(const z of [24.55,29.42]){
    box(pt(x,s*z),2.21,.19,4.36,4.74,glass);
    for(const dz of [-2.33,0,2.33])box(pt(x-Math.sign(x)*.109,z+dz),2.25,.088,4.48,.109,brass);
   }
  }
  // Recessed pinlights on the underside of each balcony. Each is a
  // two-triangle diffuser, with no runtime point lights.
  const spot=(x,z,y,r)=>face([[x-r,y,z-r],[x+r,y,z-r],[x+r,y,z+r],[x-r,y,z+r]],glow);
  for(const sign of [-1,1]){
   for(let x=-50;x<39;x+=3.25)for(const z of [6,8.54]){
    spot(x,sign*z,H-.37,.071);
    if(Math.abs(x)>6)spot(x,sign*z,10.46,.081);
   }
   for(let z=-20;z<=31;z+=2.62)if(Math.abs(z)>11){
    spot(sign*2.04,z,H-.371,.109);spot(sign*4.6,z,H-.371,.07);
   }
  }
  // The north end overlooks Riverside. On the south wall, tall transoms
  // look out toward the bridge over the parking lane.
  for(const side of [-1,1]){
   const z=side<0?-21.77:31.65;
   const size=side<0?10.35:15,mid=side<0?0:1.65;
   box(pt(mid,z),H+2.35,size,4.44,.09,glass);
   for(let j=-4;j<=4;j++)box(pt(mid+j*size/9,z-side*.065),H+2.35,.075,4.41,.072,metal);
   for(const dy of [1.1,3.63])box(pt(mid,z-side*.08),H+dy,size,.09,.08,white);
  }
  // Sign and merchandise bays break up the walk under the terrace.
  for(const side of [-1,1]){
   const n=[-side,0];
   for(const [i,z] of [-16.6,16.6,24.55,29.42].entries()){
    const p=pt(side*5.27,z);
    facade(p,2.08,3.86,2.55,.11,n,teal);
    if(i===2||i===0){
     title(side>0?'North Guide':'South Guide',offset(p,n,.07),1.93,3.67,.785,n);
     title('FASHION SQUARE',offset(p,n,.07),2.71,3.34,.61,n);
     title('‹  ESCALATORS  ›',offset(p,n,.07),1.19,3.22,.52,n);
    }else{
     shelves(side>0?2:0,offset(p,n,.074),2.11,3.64,2.32,n);
     facade(offset(p,n,.103),2.12,3.68,2.34,.037,n,displayGlass);
     facade(offset(p,n,.13),2.12,.063,2.36,.057,n,brass);
    }
   }
  }
  for(const side of [-1,1]){
   const z=side*12.04,p=pt(0,z);
   box(p,3.58,6.88,.75,.126,brass);
   for(const x of [-2.34,2.34])box(pt(x,z),4.18,.042,.54,.046,metal);
   for(const n of [[0,-1],[0,1]]){
    const name=side===n[1]?'‹  ESCALATORS  ›':side>0?'PARKING  ›':'FASHION SQUARE';
    title(name,offset(p,n,.08),3.58,6.76,.69,n);
   }
  }
  // Dining benches and four-chair tables leave a wide cross-aisle to the
  // glass parking bridge and a clear line back to the central gallery.
  for(const {p} of site.tables){
   const [x,z]=local(...p);
   box(p,H+.78,1.44,.09,1.4,displayBack);
   box(p,H+.37,.22,.73,.21,metal);
   for(const s of [-1,1])for(const a of [-.42,.42]){
    box(pt(x+a,z+s*.93),H+.33,.51,.55,.399,wood);
    box(pt(x+a,z+s*1.13),H+.69,.54,.49,.073,teal);
   }
  }
  for(const [i,k] of site.kiosks.entries()){
   const [x,z]=local(...k.p);
   box(k.p,1.1,3.08,2.2,2.75,brown);
   box(k.p,2.35,3.21,.16,2.88,brass);
   box(k.p,2.52,3.01,.18,2.68,teal);
   for(const n of [[0,1],[0,-1],[1,0],[-1,0]]){
    const r=n[1]?1.38:1.55,w=n[1]?2.89:2.53;
    shelves(i?2:5,offset(k.p,n,r),1.39,w,1.49,n);
    facade(offset(k.p,n,r+.021),1.39,w,1.5,.021,n,displayGlass);
    facade(offset(k.p,n,r+.036),.65,w,.1,.14,n,brass);
   }
  }
  for(const z of [11.45,29.95]){
   box(pt(0,z),8.54,7.84,1.095,.078,brass);
   for(const s of [-1,1])title(s<0?(z>20?'PARKING  ›':'FOOD COURT'):'DINING TERRACE',pt(0,z+s*.05),8.54,7.72,.99,[0,s]);
   for(const x of [-2.95,2.95])box(pt(x,z),9.852,.038,1.61,.039,dark);
  }
 });
 // The visible skirt, travel surface and handrails share one run and
 // rise. A continuous walk surface avoids a camera bump on every tread.
 renovated(()=>{
  for(const e of site.escalators){
   const {foot,head,run,steps,direction}=e,dx=run*direction/steps;
   for(let i=0;i<steps;i++){
    const x=foot+(i+.5)*dx,h=H*(i+1)/steps;
    box(pt(x,0),h-.091,Math.abs(dx)+.004,.18,3.93,steel);
    box(pt(x+dx*.36,0),h+.004,.038,.01,3.84,gold);
   }
   for(const z of [-2,0,2]){
    const outer=Math.abs(z)===2;
    if(outer){
     face([[foot,0,z],[head,H,z],[head,0,z]],steel);
     line([foot,.09,z],[head,H+.09,z],.18,metal);
    }
    face([[foot,.09,z],[head,H+.09,z],[head,H+.98,z],[foot,.98,z]],displayGlass);
    line([foot,.99,z],[head,H+.99,z],.103,ribbon);
    for(const [x,y] of [[foot,0],[head,H]])line([x,y,z],[x,y+1,z],.103,ribbon);
    line([foot,.187,z],[head,H+.187,z],.089,brass);
   }
   box(pt(head,0),H/2,.054,H,4,cream);
   for(const z of [-2.31,2.31]){
    box(pt(foot+direction*2.4,z),.21,4.8,.42,.6,planter);
    for(let j=0;j<7;j++)planterPlant(pt(foot+direction*(j*.62+.31),z),.4,.59);
   }
  }
 });
 // Three bronze fins around the stream return, based on the wishing
 // fountain beside the arched arcades. Each fin has an open scroll.
 const [x,z]=local(...site.fountain.p);
 for(let i=0;i<3;i++){
  const a=i*Math.PI*2/3,c=Math.cos(a),s=Math.sin(a);
  const p=(r,h)=>[x+c*r,h,z+s*r];
  const knots=[[.16,.34],[.61,.97],[.69,1.33],[.43,1.57],[.13,1.66],[.08,2.17],[.29,2.43],[.52,2.31],[.58,2.08],[.46,1.95]];
  for(let j=1;j<knots.length;j++)line(p(...knots[j-1]),p(...knots[j]),.197,bronze);
  const jet=t=>p(.47+.67*t,1.57+.59*t-1.82*t*t);
  for(let t=0;t<8;t++)line(jet(t/8),jet((t+1)/8),.029,skylight);
 }
 cylinder(site.fountain.p,1.41,.112,2.28,bronze);
 for(const palm of site.palms)planterPlant(palm.p,.62,1.14);
}
