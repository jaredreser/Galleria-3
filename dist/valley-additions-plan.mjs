// Coordinates are local to each facade, +v toward its entrance. Keep the
// footprint and the renderer on the same dimensions for open portals, the
// factory's change of use and the two public courtyards.
export const soundCityGate={x:36,width:36,clear:4.35};
export const galleryCourt={center:-7,radius:13.6,depth:20,post:12,entry:62,wing:43,arc:37};
export const factoryHalls=[
 [-79,0,90,192], [79,0,90,192], [0,-18,68,156]
];
export const factoryStack=[-91,-57,13];
export const valleyPlazaCore=[16,-5,45,79];
export const brewTanks=[-43,-17,9,35];
// Leave the northeast corner of the loading yard open so a long truck
// can swing clear of the boundary. The four tanks fit on the rear wing.
export function breweryBase(w,d){
 const recess=30;
 return [[0,(recess-12)/2,w,d-12-recess],[-6.5,(recess-d)/2,w-13,recess]];
}
export const brewHall=[16,5,73,85];
export const brewTowers=[[-13,5,16,103,22.24],[46,11,19,101,20.31]];
export const libraryColumns=[-64,-48,-32,-16,0,16,32,48,64];
export const muralWall={length:318,v:3,top:3.6};
export const innRoof={eave:3.35,rise:2.23};
export const squadronWings=[
 [-46,-4,93,68,4.11,2.6],[36,-13,71,50,4.35,2.26],[64,12,57,40,3.76,1.76]
];
// Open music shop. Glass displays flank a recessed double door. Each
// fixture is [center u, center v, width, depth, top], shared with the mesh.
export const musicShopPlan={
 ceiling:3.52,door:4.5,
 rear:[0,-27,56,44],sides:[[-27.35,22,1.3,54],[27.35,22,1.3,54]],
 windows:[[-15.6,48.5,22.2,1],[15.6,48.5,22.2,1]],
 counter:[-15,17,5.6,27,1.04],scores:[12,14,5.8,21,.99],
 wallCase:[-25.2,21,3,45,1.09],amp:[24.8,16,3.8,38,.59]
};
// Wide roofs with a ridge along local u. The inner walls are also solid.
function ridge(o,rect,u,v,w,d,h,rise,overhang=2){
 const north=o.face==='N',west=o.face==='W';
 rect(u,v,w,d,h+rise,false,0,(x,z)=>{
  const offset=west?o.x-x:north?o.z-z:z-o.z;
  return h+rise*(1-Math.abs(offset-v)/(d/2+overhang));
 });
}
export function addValleyFootprint(o,rect){
 const {w,d,h}=o,z=d/2;
 switch(o.kind){
  case 'coffee':
   rect(0,-3,w,d-6,3.44);rect(0,0,w+1,d,4.3,false,3.44);
   rect(0,z+2,w-11,14,3.27,false,2.65);
   break;
  case 'squadron':
   for(const piece of squadronWings)ridge(o,rect,...piece);
   // The short gable over the door runs at right angles to the main roof.
   rect(1,15,25,44,6.15,false,0,(x,z)=>6.15-Math.abs(z-o.z-1)*2.15/14);
   rect(-58,3,6,8,8.76);
   break;
  case 'brewery':
   for(const part of breweryBase(w,d))rect(...part,7.21);
   rect(...brewHall,h);
   for(const part of brewTowers)rect(...part);
   rect(-33,30,30,22,11.31);rect(24,66.3,24,13,3.6);
   rect(24,73,30,12,3.57,false,3.18);
   for(const x of brewTanks)rect(x,-54,21.6,21.6,14.41,true);
   break;
  case 'studio':{
   const {x,width,clear}=soundCityGate,l=x-width/2,r=x+width/2;
   rect((l-w/2)/2,0,l+w/2,d,h);rect((r+w/2)/2,0,w/2-r,d,h);
   rect(x,z-16,width,32,h,false,clear);
   break;
  }
  case 'galpin':
   rect(0,-22,w,d-44,h);rect(-17,40,130,46,4.2);
   rect(-17,40,137,59,h,false,4.2);
   rect(70,21,38,3,4.64);rect(70,26,36,12,2.53,false,2.39);
   for(let i=-4;i<=4;i+=2)rect(-17+i*15.1,z+4,1.05,1.38,4.32);
   break;
  case 'factory':{
   // The shopping center reuses the map parcel. Its stepped street
   // frontage and theater lobby replace the production halls in the 2000s.
   for(const r of factoryHalls)rect(...r,h,false,0,(x,z,modern)=>modern?7.91:h);
   const eraPiece=(modern,u,v,w,d,top,bottom=0,disc=false)=>
    rect(u,v,w,d,top,disc,bottom,(x,z,current)=>current===modern?top:undefined);
   eraPiece(false,0,0,68,d,h);
   const [u,v,diam]=factoryStack;
   eraPiece(false,u,v,diam,diam,24,0,true);
   for(let i=0;i<6;i++)eraPiece(false,14,-71+i*26,199,9,10.51);
   eraPiece(false,0,z+5.21,45,13,3.5,3.13);
   eraPiece(true,0,57,48,23,14.5);
   eraPiece(true,0,74,45,11,4.22);
   eraPiece(true,0,76,59,20,6.26,4.22);
   for(const s of [-1,1]){
    eraPiece(true,s*79,z+3,88,12,4.26,4);
    for(const x of [42,64,92,117])eraPiece(true,s*x,z+6,1.6,1.6,4.12);
   }
   break;
  }
  case 'tower':
   rect(0,-7,w,d-14,5.14);
   rect(...valleyPlazaCore,h);rect(16,-5,33,54,38.8);
   break;
  case 'mural':
   rect(0,0,muralWall.length,6,muralWall.top);
   rect(-144,31,18,4,2.26);
   break;
  case 'circus':
   rect(0,0,w,d,h);rect(0,z+2,w+2,12,4.3,false,3.03);
   break;
  case 'branch':
   rect(0,-6,w,d-12,h);
   rect(0,z-5,w,14,h,false,h-.48);
   for(const x of libraryColumns)rect(x,z,1.68,2.25,h);
   break;
  case 'bowl':
   rect(0,-7,w,d-14,h);
   rect(0,z-4,w,20,4.54,false,3.71);
   rect(0,z-9,44,12,3.71);
   break;
  case 'carousel':{
   const g=galleryCourt;
   rect(-g.wing,42,24,7,7.04,false,3.02);
   rect(g.wing,42.6,18.6,7.2,3.62,false,2.18);
   rect(31,16.5,6,25,3.12,false,2.25);
   rect(0,-26,w,26,h);
   for(const s of [-1,1]){
    rect(s*g.wing,12,18,54,h);
    rect(s*33,29,5,5,10.26);
    rect(s*40,14,23,55,10.07,false,3.02);
    rect(s*g.post,g.entry,2.1,2.35,4.22);
   }
   rect(0,-11,84,11,10.01,false,3.02);
   rect(0,7,2*g.arc,64,10.26,false,9.05,(x,z)=>{
    const r=((x-o.x)/g.arc)**2+((z-o.z-7)/32)**2;
    return r>=.86**2&&r<=1?10.26:undefined;
   });
   rect(12,-16,21.2,21.2,11.92,true,3.45);
   rect(0,g.entry,2*(g.post+1)+.7,2.2,5.42,false,4.22);
   // The horses turn inside the fixed fence. Follow the conical roof
   // rather than leaving the player suspended at finial height.
   const diameter=2*(g.radius+.37);
   rect(g.center,g.depth,diameter,diameter,5.82,true,0,(x,z)=>{
    const r=Math.hypot(x-o.x-g.center,z-o.z-g.depth);
    if(r<=1.21)return r<=.59?5.82:5.62;
    return Math.max(3.77,5.4-1.72*(r-1.21)/(g.radius+.2-1.21));
   });
   break;
  }
  case 'inn':
   ridge(o,rect,0,0,w,d,innRoof.eave,innRoof.rise,3);
   rect(0,z+7.5,24,14,3.67,false,2.49,(x,v)=>
    3.67-.15*(o.z-v-z-1)/13-.69*Math.abs(o.x-x)/12);
   for(const s of [-1,1])rect(40*s,-8,7,8,6.63);
   break;
  case 'music':{
   const p=musicShopPlan;
   rect(...p.rear,h);
   rect(0,0,w,d,h,false,p.ceiling);
   rect(0,z+3,w+1,8,3.56,false,3.22);
   for(const r of [...p.sides,...p.windows])rect(...r,h);
   for(const s of [-1,1]){
    rect(s*15.6,z-2.54,22.2,5.1,1.95);
    rect(s*p.door,z-2.53,.56,5,2.52);
   }
   for(const r of [p.counter,p.scores,p.wallCase,p.amp])rect(...r);
   break;
  }
  case 'wagon':
   rect(0,0,w,d,5.82,false,0,(x,v)=>3.1+2.72*Math.sqrt(Math.max(0,1-((v-o.z)/(w/2+3))**2)));
   break;
  default:return false;
 }
 return true;
}
