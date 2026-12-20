import {worldDamage} from './world-damage.mjs';
import {collisionParts} from './vehicle-scenery-policy.mjs';

// A compressed Fashion Square in the requested eastern game parcel. Horizontal
// positions use the .31 m grid. Heights, radii and fixture sizes are metres.
const M=.31,F=Object.freeze,P=p=>F([...p]),B=b=>F([...b]);
// Architectural coordinates compact east/west into the restored world. Fixture
// sizes, round objects, car clearances and street connections stay full-size.
export const fashionSquareScaleX=9/16;
export const fashionSquareX=x=>1360+(x-1160)*fashionSquareScaleX;
// Move the existing architecture inland, leaving the original Ventura frontage
// in place. A shared translation also carries trim, fixtures and vehicle homes.
export const fashionSquareOffsetZ=-940;
export const fashionSquareZ=z=>z+fashionSquareOffsetZ;
export const fashionSquarePoint=([x,z])=>P([fashionSquareX(x),fashionSquareZ(z)]);
export const fashionSquareBounds=([w,n,e,s])=>B([fashionSquareX(w),fashionSquareZ(n),fashionSquareX(e),fashionSquareZ(s)]);
const X=fashionSquareX,Z=fashionSquareZ,A=fashionSquarePoint,R=fashionSquareBounds;
const rect=b=>F([[b[0],b[1]],[b[2],b[1]],[b[2],b[3]],[b[0],b[3]]].map(P));
const inside=(x,z,b,pad=0)=>x>=b[0]-pad&&x<=b[2]+pad&&z>=b[1]-pad&&z<=b[3]+pad;
const overlap=(y,h,a,b)=>y<b-.015&&y+h>a+.015;
function polygonHas(poly,x,z,margin=0){
 let yes=false;
 for(let i=0,j=poly.length-1;i<poly.length;j=i++){
  const a=poly[i],b=poly[j];
  if((a[1]>z)!==(b[1]>z)&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])yes=!yes;
  {const dx=b[0]-a[0],dz=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz||1)));
   if(Math.hypot(x-a[0]-dx*t,z-a[1]-dz*t)*M<=Math.max(margin,1e-7))return true}
 }
 return yes;
}
// The shortened rear parking strip clears the 101 terminal and keeps the
// north and west entrances. Building depths remain unchanged.
const rearAisle=-1195,bounds=B([X(1160),-1215,X(2280),Z(480)]),southEntry=P([1765,-402]),northEntry=P([1830,-1265]);
const outline=rect(bounds);
const southApproach=B([1747,bounds[3],1783,southEntry[1]-18]),northApproach=B([1812,northEntry[1]+18,1848,rearAisle+18]);
const ferrariX=X(1590),ferrariApron=B([ferrariX-18,Z(338),ferrariX+18,Z(362)]);
export const fashionSquareFerrariParking=F({p:P([ferrariX,Z(350)]),yaw:Math.PI/2,apron:ferrariApron,
 apronOutline:rect(ferrariApron),
 exitRoute:F([[ferrariX,Z(350)],[ferrariX+50,Z(350)],[ferrariX+50,Z(400)],[1765,Z(400)],southEntry].map(P)),
 approachRoute:F([southEntry,[1765,Z(400)],[ferrariX,Z(400)],[ferrariX,Z(370)]].map(P))});
// The inline arcade is drawn in metres relative to the original fountain
// court. East = +x. The site's vehicle approaches stay in Valley coordinates.
const origin=A([1720,45]),upper=4.8;
export const squarePoint=(x,z)=>P([origin[0]+x/M,origin[1]+z/M]);
export const squareLocal=(x,z)=>[(x-origin[0])*M,(z-origin[1])*M];
const pt=squarePoint,area=([w,n,e,s])=>B([...pt(w,n),...pt(e,s)]);
const solids=[],roundSolids=[],roofs=[],slopedRoofs=[],buildings=[];
const solid=(id,b,bottom,top,kind='building',phase='both',poly=null)=>{
 const s=F({id,bounds:B(b),outline:poly||rect(b),bottom,top,kind,phase});solids.push(s);return s;
};
const part=(id,b,lo,hi,kind,phase,poly)=>solid(id,area(b),lo,hi,kind,phase,poly);
const supported=s=>{roofs.push(s);return s};
const mass=(id,b,lo,hi,phase='both',poly=null)=>{
 const volume=supported(part(id,b,lo,hi,'building',phase,poly));
 if(!lo)buildings.push(F({id,volume,outline:volume.outline,bounds:volume.bounds}));
 return volume;
};
// The Broadway's curved southwest corner and Bullock's recessed south
// service bay bookend the much narrower shopping street.
const westArc=F(Array.from({length:9},(_,i)=>pt(-79-4*Math.sin(i*Math.PI/16),18+4*Math.cos(i*Math.PI/16))));
mass('west-anchor',[-83,-22,-52,22],0,15.2,'both',F([pt(-83,-22),pt(-52,-22),pt(-52,22),...westArc]));
mass('east-anchor',[40,-21,83,21],0,15.6,'both',
 F([[40,-19],[57,-19],[57,-21],[83,-21],[83,21],[60,21],[60,16],[45,16],[45,18],[40,18]].map(v=>pt(...v))));
mass('bullocks-upper',[49,-16,77,13],15.6,18.45);
part('bullocks-roof-sign',[55.8,-1.765,70.2,-1.235],18.45,20.85,'sign','historic');
const hall=area([-52,-10.8,40,10.8]),court=area([-18,-10.8,8,10.8]),spine=area([-5.4,-22,5.4,32]);
const concourse=F([hall,area([-5.4,-22,5.4,-10.8]),area([-5.4,10.8,5.4,32])]);
const westWalk=F([area([-30,-22,-23,-10.8]),area([-30,10.8,-23,22])]);
const dining=area([-12,10.8,12,32]),bridge=area([-11,32,-6,45]),garage=area([-80,45,-5,69]);
const storefronts=[];
const retail=(id,b,phase='both',to=10.8)=>{
 if(phase==='enclosed')mass(id,b,0,to,phase);
 else{
  mass(id,b,0,5.35);
  mass(id+'-second',b,5.35,to,'enclosed');
 }
};
// In 1985 two cross-passages connected the open walk to the lots. The
// western one was absorbed into the new shops during the enclosure.
for(const [key,n,s] of [['north',-22,-10.8],['south',10.8,22]]){
 retail(key+'-west',[-52,n,-30,s]);
 retail(key+'-passage',[-30,n,-23,s],'enclosed');
 if(key==='north'){
  retail(key+'-middle',[-23,n,-5.4,s]);
  retail(key+'-east',[5.4,n,40,s]);
 }else{
  retail('south-middle',[-23,n,-14,s]);
  retail('south-east',[14,n,40,s]);
 }
}
// Level two opens into the entire width of the new south pavilion.
for(const [i,[w,e]] of [[-14,-5.4],[5.4,14]].entries()){
 mass('south-lane-'+i,[w,10.8,e,22],0,4.56);
 mass('pavilion-'+i,[w,22,e,32],0,4.56,'enclosed');
 mass('dining-wall-'+i,[i?12:-14,10.8,i?14:-12,32],4.56,10.8,'enclosed');
}
const decks=[],guards=[],voids=F([[-47,-23],[-18,8],[13,35]].map(([l,r])=>area([l,-4.9,r,4.9])));
const deck=(id,b,phase='enclosed')=>decks.push(part(id,b,upper-.36,upper,'floor',phase));
const guard=(a,b,phase='enclosed')=>{
 const [x,z]=a,[u,v]=b,r=.056;
 const panel=part('rail-'+guards.length,[Math.min(x,u)-r,Math.min(z,v)-r,Math.max(x,u)+r,Math.max(z,v)+r],upper,upper+1.06,'rail',phase);
 guards.push(F({a:pt(...a),b:pt(...b),panel}));
};
for(const [i,[n,s]] of [[-10.8,-4.9],[4.9,10.8]].entries())deck('balcony-'+i,[-52,n,40,s]);
for(const [i,[w,e]] of [[-52,-47],[-23,-18],[8,13],[35,40]].entries())deck('crossing-'+i,[w,-4.9,e,4.9]);
for(const [i,[left,,right]] of voids.entries()){
 const [l]=squareLocal(left,origin[1]),[r]=squareLocal(right,origin[1]);
 for(const z of [-4.9,4.9])guard([l,z],[r,z]);
 for(const x of [l,r]){
  if((i===0&&x===l)||(i===2&&x===r)){
   guard([x,-4.9],[x,-2]);guard([x,2],[x,4.9]);
  }else guard([x,-4.9],[x,4.9]);
 }
}
deck('dining-terrace',[-12,10.8,12,32]);
deck('north-crossing',[-5.4,-22,5.4,-10.8]);
deck('parking-bridge',[-11,32,-6,45]);
deck('parking-deck',[-80,45,-5,69],'both');
for(const x of [-11,-6])guard([x,32],[x,45]);
for(const [a,b] of [[[-80,45],[-11,45]],[[-6,45],[-5,45]],[[-80,45],[-80,69]],[[-5,45],[-5,69]],[[-80,69],[-5,69]]])guard(a,b,'both');
guard([-11,45],[-6,45],'open');
for(const x of [-79,-67,-55,-43,-31,-19,-6])for(const z of [46,57,68])
 part('deck-pier-'+x+'-'+z,[x-.31,z-.31,x+.31,z+.31],0,upper-.36,'column');
const escalators=F([[-36,-47],[24,35]].map(([foot,head],i)=>
 F({id:'escalator-'+i,foot,head,run:Math.abs(head-foot),direction:Math.sign(head-foot),steps:30,
  bounds:area([Math.min(foot,head),-2,Math.max(foot,head),2])})));
const tables=F([-6.25,-2.12,2.12,6.25].flatMap((x,i)=>[14.8,20.7,26.6].map((z,j)=>{
 const p=pt(x,z),id='table-'+i+'-'+j;
 const unit=part(id,[x-1.04,z-1.2,x+1.04,z+1.2],upper,upper+.93,'table','enclosed');
 return F({p,unit});
})));
part('magnin-windows',[-23,21.8,-14,22.18],0,8.45,'wall','open');
part('walk-gate-east',[5.4,21.8,14,22.18],0,5.35,'wall','open');
part('walk-gate-west',[-14,21.8,-5.4,22.18],0,5.35,'wall','open');
const headers=F([
 part('north-entrance',[-5.4,-22.16,5.4,-21.84],3.94,10.8,'header','enclosed'),
 part('south-entrance',[-6,31.7,6,32.1],3.94,10.8,'header','enclosed'),
 part('south-glass-left',[-12,31.7,-11,32.1],upper,10.8,'header','enclosed'),
 part('south-glass-right',[6,31.7,12,32.1],upper,10.8,'header','enclosed'),
 part('south-bridge-lintel',[-11,31.7,-6,32.1],8.35,10.8,'header','enclosed'),
 part('open-entrance',[-5.4,21.6,5.4,22.1],3.8,5.75,'header','open')
]);
for(const side of [-1,1]){
 const z=side*12.04;
 part('level-one-wayfinding-'+side,[-3.44,z-.063,3.44,z+.063],3.205,3.955,'sign','enclosed');
}
for(const z of [11.45,29.95])part('terrace-wayfinding-'+z,[-3.92,z-.04,3.92,z+.04],7.99,9.09,'sign','enclosed');
for(const x of [-47,-23,-18,8,13,35])for(const z of [-5.21,5.21])
 part('atrium-column-'+x+'-'+z,[x-.21,z-.21,x+.21,z+.21],0,10.82,'column','enclosed');
const cover=(id,b,bottom,top,phase='both')=>supported(part(id,b,bottom,top,'canopy',phase));
const diningCanopy=cover('main-entrance-canopy',[-5.7,32,5.7,35.2],3.55,3.78,'enclosed');
const westCanopy=cover('west-anchor-canopy',[-73,22,-60,25.8],3.55,3.85);
const eastCanopy=cover('east-anchor-canopy',[64,21,78,24.8],3.55,3.85);
for(const [xs,z] of [[[-72,-61],25],[[65,77],24]])for(const x of xs)
 part('anchor-pier-'+x,[x-.18,z-.18,x+.18,z+.18],0,3.55,'column');
for(const [i,x] of [-5.15,5.15].entries())part('main-pier-'+i,[x-.18,34.44,x+.18,34.8],0,3.55,'column','enclosed');
for(const [i,z] of [-22,32].entries())for(const s of [-1,1]){
 const x=s*4.05;
 part('lobby-window-'+i+'-'+s,[x-1.35,z-.08,x+1.35,z+.08],0,3.94,'glass-door','enclosed');
}
const gable=(id,b,axis,edge,peak)=>{
 const bounds=area(b),r=F({id,bounds,outline:rect(bounds),axis,edge,peak,thickness:.155});
 slopedRoofs.push(r);return r;
};
const centralRoof=gable('court-gabled-skylight',[-52,-5.52,40,5.52],'z',10.8,12.65);
gable('north-gable',[-5.4,-22,5.4,-5.52],'x',10.8,12.65);
gable('dining-gable',[-5.4,5.52,5.4,32],'x',10.8,12.65);
gable('link-gable',[-11,32,-6,45],'x',8.38,9.48);
const gableHeight=(r,x,z)=>{
 const i=r.axis==='x'?0:1,a=r.bounds[i],b=r.bounds[i+2],t=(i?z:x);
 return r.edge+(r.peak-r.edge)*Math.max(0,1-Math.abs(2*t-a-b)/(b-a));
};
for(const s of [-1,1]){
 const strip=(l,r)=>[s<0?-r:l,s<0?-l:r];
 const [n,v]=strip(5.52,10.8),[x,u]=strip(5.4,12);
 for(const [i,[w,e]] of [[-52,-5.4],[5.4,40]].entries())
  cover('arcade-soffit-'+s+'-'+i,[w,n,e,v],10.48,10.8,'enclosed');
 cover('dining-soffit-'+s,[x,10.8,u,32],10.48,10.8,'enclosed');
}
for(const [i,x] of [-69,53,73].entries()){
 const h=i?18.45:15.2;
 part('roof-equipment-'+i,[x-1,-10,x+1,-7.5],h,h+1.05,'hvac');
}
const fountain=F({p:pt(-4.55,0),radius:2.42,innerRadius:2.19,rim:.49,water:.34});
roundSolids.push(F({id:'court-fountain-ring',p:fountain.p,radius:fountain.radius,innerRadius:fountain.innerRadius,bottom:0,top:fountain.rim,kind:'fountain-ring'}),
 F({id:'court-fountain-basin',p:fountain.p,radius:fountain.innerRadius,bottom:0,top:fountain.water,kind:'fountain-water'}),
 F({id:'court-fountain-sculpture',p:fountain.p,radius:.77,bottom:.34,top:2.63,kind:'fountain'}));
const benches=F([[-31,2.45],[-31,-2.45],[18,2.45],[18,-2.45],[-8,-3.1],[4,3.1],[8,37],[15,37],[-10,-26],[10,-26]].map(([x,z],i)=>{
 const seat=part('bench-seat-'+i,[x-1.15,z-.33,x+1.15,z+.33],0,.49,'bench');
 const back=part('bench-back-'+i,[x-1.15,z+.27,x+1.15,z+.35],.54,.96,'bench');
 return F({p:pt(x,z),seat,back});
}));
const kiosks=F([[-21.6,0],[10.6,0]].map(([x,z],i)=>{
 const counter=part('gifts-'+i,[x-1.55,z-1.42,x+1.55,z+1.42],0,2.64,'counter','enclosed');
 return F({p:pt(x,z),counter});
}));
const bollards=F([-1,1].flatMap(side=>Array.from({length:8},(_,i)=>{
 const p=pt((i-3.5)*1.86,side>0?36:-24),r=F({id:'entrance-bollard-'+side+'-'+i,p,radius:.13,bottom:0,top:.92,kind:'bollard'});roundSolids.push(r);return r;
})));
// The shared entries and anchors retain sightlines to the perimeter road.
// Set the two rear lamps down the side aisles, clear of long-vehicle turns.
const lights=F([[1172,-200],[2272,-200],[1172,320],[2272,320],[1410,445],[1945,445],[2180,445]].map(p=>p[0]===2272?P([1988,Z(p[1])]):A(p)).map((p,i)=>{
 const r=F({id:'parking-lamp-'+i,p:P(p),radius:.095,bottom:0,top:7.5,kind:'lamp'});roundSolids.push(r);
 return F({p:P(p),head:solid('parking-lamp-head-'+i,[p[0]-.40/M,p[1]-.18/M,p[0]+.40/M,p[1]+.18/M],7.35,7.6,'light')});
}));
const westVerge=(X(1200)+14+X(1240))/2,eastVerge=(X(2250)-14+X(2200))/2;
const planters=F([[westVerge,Z(30)],[eastVerge,Z(40)],[westVerge,Z(300)],[eastVerge,Z(300)],A([1550,438]),A([2010,438])].map((p,i)=>{
 const axis=i<4?'z':'x',rx=(axis==='x'?2.2:.9)/M,rz=(axis==='x'?.9:2.2)/M;
 const s=solid('outer-planter-'+i,[p[0]-rx,p[1]-rz,p[0]+rx,p[1]+rz],0,.66,'planter');
 solid('outer-shrub-'+i,s.bounds,.66,.98,'shrub');return F({p:P(p),axis,solid:s});
}));
// Planted dividers break up the parking fields. Keep their crowns well
// away from the deck link and from both signed entrance sightlines.
const islands=F([[-78,30],[-55,29],[-36,30],[-19,28],[20,28],[37,29],[56,30],[80,29],
 [-70,-31],[-43,-31],[-16,-31],[17,-31],[41,-31],[65,-31],[-51,-59],[-11,-59],[35,-59],[61,54],[28,54]]
 .map(([x,z],i)=>{
  const p=pt(x,z),h=5.25+(i%4)*.53;
  const base=part('island-'+i,[x-1.97,z-1.01,x+1.97,z+1.01],0,.34,'planter');
  roundSolids.push(F({id:'island-stem-'+i,p,radius:.151,bottom:.33,top:h-1.1,kind:'tree'}),
   F({id:'island-crown-'+i,p,radius:2.18,bottom:h-3.31,top:h,kind:'tree'}));
  return F({p,h,base});
 }));
// Four interior fan palms share their actual folded triangles with flight and
// headroom queries, so neither leaves nor pots acquire a broad invisible box.
const palms=F([[-28.2,0],[16.35,0],[-12.4,0],[4.9,0]].map(([x,z])=>pt(x,z)).map((p,index)=>{
 const height=6.1+(index%2)*.3,triangles=[];
 const world=v=>P([p[0]+v[0]/M,height+v[1],p[1]+v[2]/M]);
 for(let j=0;j<18;j++){
  const a=j*2.39996,rx=Math.cos(a),rz=Math.sin(a),tx=-rz,tz=rx,tilt=.15+(j%5)*.19,reach=.65+(j%3)*.12;
  const hub=[rx*reach,-.05+tilt*.45,rz*reach],root=[0,-.16,0];
  const blade=(k,r,fold=0)=>{const angle=(k/6-.5)*2.2,side=Math.sin(angle)*1.02*r,away=Math.cos(angle)*1.15*r;
   return [hub[0]+tx*side+rx*away,hub[1]+away*tilt-.45*r*r+fold,hub[2]+tz*side+rz*away]};
  for(let k=0;k<6;k++){const a=blade(k,1),b=blade(k+.5,1,.055),c=blade(k+1,1);triangles.push(F([world(hub),world(a),world(b)]),F([world(hub),world(b),world(c)]))}
  triangles.push(F([world(root),world([hub[0]-.025*tx,hub[1],hub[2]-.025*tz]),world([hub[0]+.025*tx,hub[1],hub[2]+.025*tz])]));
 }
 const stem=F({id:'court-palm-stem-'+index,p:P(p),radius:.16,bottom:.65,top:height,kind:'tree'});
 const pot=F({id:'court-palm-pot-'+index,p:P(p),radius:1.25,bottom:0,top:.65,kind:'pot'});roundSolids.push(stem,pot);
 return F({p:P(p),height,stem,pot,radius:2.1,triangles:F(triangles)});
}));
// The entrance is a bowed curtain of white panels. A circular plan lets
// the lettering follow exactly the same surface as the top coping.
const arcRadius=16.48,centerZ=33.34,halfBay=5.72;
export const fasciaOffset=x=>Math.sqrt(arcRadius*arcRadius-x*x)-arcRadius;
const frontArc=F(Array.from({length:17},(_,i)=>{
 const x=(i-8)*halfBay/8;
 return pt(x,centerZ+fasciaOffset(x));
}));
const fascia=part('south-fascia',[-halfBay,32,halfBay,centerZ],5.56,10.91,'fascia','enclosed',
 F([pt(-halfBay,32),...frontArc,pt(halfBay,32)]));
const entryTrees=F([-1,1].map(side=>{
 const p=pt(side*6.71,34.03);
 const pot=part('entry-pot-'+side,[side*6.71-.533,33.497,side*6.71+.533,34.563],0,.917,'pot','enclosed');
 const trunk=F({id:'entry-trunk-'+side,p,radius:.092,bottom:.91,top:2.98,kind:'tree',phase:'enclosed'});
 const crown=F({id:'entry-crown-'+side,p,radius:1.18,bottom:2.41,top:4.38,kind:'tree',phase:'enclosed'});
 roundSolids.push(trunk,crown);
 return F({p,pot});
}));
const hangingGardens=F([-30,-15,4,21].flatMap(x=>[-1,1].map(s=>{
 const z=s*4.71;
 part('flower-box-'+x+'-'+s,[x-1.27,z-.216,x+1.27,z+.216],upper+.48,upper+1.45,'flower-pot','enclosed');
 return pt(x,z);
})));
const signs=F([
 ['main-identity',0,centerZ,1,11,3.6,6.1,'fashion-square','enclosed'],
 ['north-identity',0,-22.24,-1,10.1,3.1,5.88,'fashion-square','enclosed'],
 ['open-identity',0,22.2,1,10.2,1.64,3.98,'fashion-square','open'],
 ['west-anchor-front',-66.5,22.08,1,20.5,2.65,10.32,'west-anchor'],
 ['west-anchor-side',-83.08,0,0,22.5,2.88,10.32,'west-anchor'],
 ['east-anchor-front',71,21.08,1,16.5,3.17,10.4,'east-anchor'],
 ['east-anchor-side',83.08,0,0,20,3.4,10.7,'east-anchor'],
 ['west-anchor-north',-67,-22.08,-1,22,2.83,10.32,'west-anchor'],
 ['east-anchor-north',70,-21.08,-1,17,3.22,10.4,'east-anchor']
].map(([id,x,z,side,width,height,bottom,art,phase])=>{
 const curved=id==='main-identity';
 const p=pt(x,z),normal=P(side?[0,side]:[Math.sign(x),0]),half=width/2,t=.05;
 if(art.endsWith('anchor')){
  const west=art==='west-anchor',h=west?15.2:15.6,lip=side?.254:.146;
  const c=side?[x-half,z-lip,x+half,z+lip]:[x-lip,z-half,x+lip,z+half];
  part(id+'-cornice',c,h-.37,h-.05,'cornice');
 }else if(phase!=='open'&&!curved){
  part(id+'-cornice',[x-5.84,z-.24,x+5.84,z+.24],10.53,10.91,'cornice',phase);
 }
 const occupied=curved?F({id,phase,kind:'sign',bottom,top:bottom+height}):part(id,side?[x-half,z-t,x+half,z+t]:[x-t,z-half,x+t,z+half],bottom,bottom+height,'sign',phase);
 return F({...occupied,p,normal,width,height,art,depth:2*t,curved});
}));
// The named tenants are representative of each period. Cases project into
// the arcade, so the same record drives glass, lettering and body clearance.
function row(left,right,z,level,names,phase=level?'enclosed':'both',along=false){
 const w=(right-left)/names.length,y=level*upper,depth=along?2.05:1.02;
 names.forEach(([name,modern=name,style=0,photo=name],index)=>{
  const a=left+w*index,b=a+w,c=(a+b)/2,front=z-Math.sign(z)*depth;
  const n=P(along?[ -Math.sign(z),0]:[0,-Math.sign(z)]),p=along?pt(z,c):pt(c,z);
  const lo=Math.min(z,front),hi=Math.max(z,front);
  const id='display-shop-'+storefronts.length;
  const volume=part(id,along?[lo,a,hi,b]:[a,lo,b,hi],y,y+4.38,'shopfront',phase);
  storefronts.push(F({p,normal:n,id,width:w,level,depth,volume,style,along,
   names:F({brick:name,photo,modern})}));
 });
}
row(-52,-30,-10.8,0,[['Foot Locker','Foot Locker',1],['Silverwoods','Banana Republic'],['Desmond’s','GapKids']]);
row(-30,-23,-10.8,0,[['Ann Taylor','Ann Taylor']],'enclosed');
row(-23,-5.4,-10.8,0,[['Hoffritz','Williams Sonoma',4],['Florsheim','ALDO',1]]);
row(5.4,40,-10.8,0,[['Helft’s','SEPHORA',2],['Country Club','Victoria’s Secret',0,'Limited Express'],['Pigeons','abercrombie'],['B. Dalton','See’s Candies',4,'See’s Candies']]);
row(-52,-30,10.8,0,[['Robert’s Jewelers','Kay Jewelers',5],['Party Time','Disney Store',3]]);
row(-30,-23,10.8,0,[['The Limited','bebe']],'enclosed');
row(-23,-5.4,10.8,0,[['I. MAGNIN','Pottery Barn',4]]);
row(5.4,40,10.8,0,[['Judy’s','J.Crew'],['Lillie Rubin','Coach',5],['Rich Furniture','Crate & Barrel',4],['Thom McAn','Steve Madden',1]]);
row(-52,-5.4,-10.8,1,[['The Sharper Image','Apple',4],['Esprit','Express'],['Williams Sonoma','Sur La Table',4],['B. Dalton','Papyrus',3],['Gap','Gap']]);
row(5.4,40,-10.8,1,[['Sunglass Hut','Sunglass Hut',5],['The Body Shop','Bath & Body Works',2],['Benetton','American Eagle'],['LensCrafters','LensCrafters',5]]);
row(-52,-14,10.8,1,[['Contempo Casuals','Forever 21'],['Sam Goody','FYE',3],['Nine West','Nine West',1],['Zales','Zales',5]]);
row(14,40,10.8,1,[['Bath & Body Works','Kiehl’s',2],['Eddie Bauer','Lucky Brand'],['Naturalizer','Clarks',1]]);
row(11.05,31.7,-12,1,[['Panda Express','Panda Express',6],['Sbarro','Sbarro',7],['Orange Julius','Jamba Juice',6]],'enclosed',true);
row(11.05,31.7,12,1,[['Hot Dog on a Stick','Hot Dog on a Stick',7],['Cinnabon','Cinnabon',6],['Mrs. Fields','Wetzel’s Pretzels',7]],'enclosed',true);
const pylon=solid('fashion-square-pylon',[X(1810)-8,Z(421),X(1810)+8,Z(429)],0,10.2,'pylon');
const path=(id,points,width)=>F({id,points:F(points.map(P)),width});
const drives=F([
 path('mall-perimeter-drive',[[X(1200),rearAisle],[X(2250),rearAisle],A([2250,400]),A([1200,400]),[X(1200),rearAisle]],28),
 path('south-entrance',[[1765,southEntry[1]-18],[1765,Z(400)]],36),
 // Broad diagonal arrivals avoid a short right-angle spur against the anchor.
 path('north-entrance',[[1770,rearAisle],northEntry,[X(2250),rearAisle]],36)
]);
const driveRoutes=F([
 F([southEntry,[1765,Z(400)],A([1200,400]),[X(1200),rearAisle],[1770,rearAisle],northEntry].map(P)),
 F([northEntry,[X(2250),rearAisle],A([2250,400]),[1765,Z(400)],southEntry].map(P))
]);
const paths=F([
 path('south-front-walk',[pt(-82,38),pt(82,38)],22),path('mall-arrival-walk',[[1675,Z(450)],pt(0,22)],26),
 path('north-entry-walk',[[1675,rearAisle],pt(0,-20)],25),path('west-passage',[pt(-26.5,-33),pt(-26.5,38)],20)
]);
const walkRoutes=F([
 F([[1675,Z(440)],pt(0,28),pt(0,-25),[1675,rearAisle]].map(P)),
 F([[-50,7],[38,7],[38,-7],[-50,-7],[-50,7]].map(p=>pt(...p))),
 F([pt(-81,38),pt(81,38)])
]);
const parking=F([B([X(1175),bounds[1],X(2265),pt(0,-25.5)[1]]),B([X(1175),pt(0,26)[1],X(2265),Z(465)])]);
const parkingRows=F([
 ...[-82,-65,-57,-40].map(z=>F({z:pt(0,z)[1],end:pt(0,z+5)[1]})),
 ...[45,62,73].map(z=>F({z:pt(0,z)[1],end:pt(0,z+5)[1]})),
 F({z:Z(325),end:Z(341),ferrari:true}),F({z:Z(444),end:Z(428)})]);
const visitorStop=F({id:'fashion-square',name:'Sherman Oaks Fashion Square',directoryName:'Sherman Oaks Fashion Square · mall entrance',
 p:pt(4.45,54.5),target:pt(-1,31.5),height:0,level:0,pitch:.142,fov:65,eraOverrides:F({brick:F({target:pt(-4,21),pitch:.051,fov:47})}),outdoor:true,regional:true,shared:true});
const courtStop=F({id:'fashion-square-court',name:'Fashion Square · center court',directoryName:'Fashion Square · center court',
 p:pt(3.85,6.6),target:pt(-14.3,-2.75),height:0,level:0,pitch:.143,fov:76,outdoor:false,regional:true,shared:true});
const mapSurfaces=F([
 F({outline,color:'#bec6a7'}),...parking.map(b=>F({outline:rect(b),color:'#aeb2a7'})),
 ...buildings.map(b=>F({outline:b.outline,color:'#d8d1bb'})),...concourse.map(b=>F({outline:rect(b),color:'#eee5cf'})),
 ...voids.map(b=>F({outline:rect(b),color:'#b5d7d2'})),F({outline:rect(garage),color:'#c5bfb3'}),F({outline:rect(bridge),color:'#e8dfcc'})
]);
export const fashionSquare=F({id:'fashion-square',name:'Sherman Oaks Fashion Square',bounds,outline,southEntry,northEntry,southApproach,northApproach,
 location,buildings:F(buildings),origin,upper,concourse,westWalk,court,spine,hall,dining,bridge,garage,centralRoof,diningCanopy,eastCanopy,westCanopy,headers,
 solids:F(solids),roundSolids:F(roundSolids),roofs:F(roofs),slopedRoofs:F(slopedRoofs),fountain,benches,bollards,lights,planters,islands,palms,signs,storefronts:F(storefronts),pylon,
 decks:F(decks),guards:F(guards),voids,frontArc,fascia,entryTrees,hangingGardens,escalators,tables,kiosks,
 drives,driveRoutes,paths,walkRoutes,parking,parkingRows,mapSurfaces,visitorStop,courtStop,ferrariParking:fashionSquareFerrariParking});
export const fashionSquareStops=F([visitorStop,courtStop]);
export const fashionSquareContains=(x,z,margin=0)=>
 (inside(x,z,bounds,margin)||inside(x,z,southApproach,margin)||inside(x,z,northApproach,margin));
export const fashionSquareReservedAt=(x,z,margin=0)=>fashionSquareContains(x,z,margin+7)||inside(x,z,[1740,bounds[3],1790,southEntry[1]],margin)||inside(x,z,[1805,northEntry[1],1855,rearAisle+18],margin);
// The small static index keeps driving and landing probes local, even at
// a balcony, where several floors and pieces of furniture overlap in plan.
const cell=9/M,key=(x,z)=>Math.floor((x-bounds[0])/cell)+256*Math.floor((z-bounds[1])/cell);
const grid=new Map();
for(const s of [...solids,...roundSolids]){
 const r=s.radius/M,[w,n,e,b]=s.bounds||[s.p[0]-r,s.p[1]-r,s.p[0]+r,s.p[1]+r];
 const pad=1/M;
 for(let x=w-pad;x<=e+pad+cell;x+=cell)for(let z=n-pad;z<=b+pad+cell;z+=cell){
  const k=key(x,z);
  if(!grid.has(k))grid.set(k,[]);
  grid.get(k).push(s);
 }
}
const visible=(s,open)=>s.phase==='historic'?open||worldDamage.activeEra!=='modern':open?s.phase!=='enclosed':s.phase!=='open';
const solidAt=(s,x,z,margin=0)=>inside(x,z,s.bounds,margin/M)&&(s.outline.length===4||polygonHas(s.outline,x,z,margin));
function fixturesAt(x,z,margin=0,vehicle=false,open=false){
 const near=margin<=1?grid.get(key(x,z))||[]:[...solids,...roundSolids];
 return collisionParts(near,vehicle).filter(s=>{
  if(!visible(s,open))return false;
  if(s.bounds)return solidAt(s,x,z,margin);
  const r=Math.hypot(x-s.p[0],z-s.p[1])*M;return r<s.radius+margin&&(!s.innerRadius||r>s.innerRadius-margin);
 });
}
export function fashionSquareEscalator(x,z,margin=0){
 if(!inside(x,z,hall))return;
 const [u,v]=squareLocal(x,z);
 if(Math.abs(v)>2+margin)return;
 for(const e of escalators){
  const d=(u-e.foot)*e.direction;
  if(d<0||d>e.run)continue;
  const t=d/e.run;
  const rail=Math.abs(v)<.075+margin||Math.abs(v)>1.925-margin;
  return {height:t*upper,rail};
 }
}
export function fashionSquareInside(x,z,h=0,open=false){
 if(!fashionSquareContains(x,z)||h<-.3||h>upper+.35)return false;
 if(open)return h<.35&&(inside(x,z,hall)||westWalk.some(b=>inside(x,z,b))||inside(x,z,spine)&&z<=pt(0,22)[1])&&!fashionSquareGroundBlocked(x,z,h,1.64,.02,false,true);
 if(h>.34&&h<upper-.34&&!fashionSquareEscalator(x,z))return false;
 const here=h<.34?concourse.some(b=>inside(x,z,b)):inside(x,z,hall)||inside(x,z,spine)||inside(x,z,dining)||inside(x,z,bridge);
 return here&&!fashionSquareGroundBlocked(x,z,h,1.64,.02);
}
function location(x,z,h,open,modern){
 const [u,v]=squareLocal(x,z);
 if(!open&&h>upper-.35){
  if(inside(x,z,bridge))return 'Fashion Square · Parking bridge';
  if(inside(x,z,dining))return 'Fashion Square · Food court';
  return 'Fashion Square · Upper gallery';
 }
 if(!open&&h>.25)return 'Fashion Square · Escalators';
 if(Math.abs(u)<12&&Math.abs(v)<11)return 'Sherman Oaks Fashion Square · Center court';
 if(v>10.8)return 'Fashion Square · South entrance';
 if(v< -10.8)return 'Fashion Square · North entrance';
 if(u< -22)return 'Fashion Square · '+(modern?'Bloomingdale’s':'The Broadway');
 if(u>13)return 'Fashion Square · '+(modern?'Macy’s':'Bullock’s');
 return 'Fashion Square · '+(open?'Open-air walk':'Lower gallery');
}
function palmTops(palm,x,z){
 if(Math.hypot(x-palm.p[0],z-palm.p[1])*M>palm.radius)return [];
 const heights=[];
 for(const [a,b,c] of palm.triangles){
  const den=(b[2]-c[2])*(a[0]-c[0])+(c[0]-b[0])*(a[2]-c[2]);if(Math.abs(den)<1e-9)continue;
  const u=((b[2]-c[2])*(x-c[0])+(c[0]-b[0])*(z-c[2]))/den,v=((c[2]-a[2])*(x-c[0])+(a[0]-c[0])*(z-c[2]))/den,w=1-u-v;
  if(u>=0&&v>=0&&w>=0)heights.push(u*a[1]+v*b[1]+w*c[1]);
 }
 return heights;
}
export function fashionSquareGroundBlocked(x,z,y=0,bodyHeight=1.64,margin=.10,vehicle=false,open=false){
 if(!fashionSquareContains(x,z,margin/M))return false;
 const stair=!open&&fashionSquareEscalator(x,z,margin);
 if(stair&&(y<stair.height-.025||stair.rail&&y<stair.height+.94))return true;
 for(const s of fixturesAt(x,z,margin,vehicle,open)){
  if(stair&&s.kind==='floor'&&y>upper-.12)continue;
  if(overlap(y,bodyHeight,s.bottom,s.top))return true;
 }
 if(!open&&y+bodyHeight>8.2)for(const roof of slopedRoofs)if(inside(x,z,roof.bounds,margin/M)){
  const h=gableHeight(roof,x,z);if(overlap(y,bodyHeight,h-roof.thickness,h))return true;
 }
 if(!vehicle&&y+bodyHeight>4.8)for(const palm of palms)if(palmTops(palm,x,z).some(h=>overlap(y,bodyHeight,h-.025,h+.025)))return true;
 return false;
}
export function fashionSquareRoofHeight(x,z,open=false){
 if(!fashionSquareContains(x,z))return undefined;
 let height;
 for(const r of roofs)if(visible(r,open)&&solidAt(r,x,z))height=Math.max(height??-Infinity,r.top);
 if(!open)for(const r of slopedRoofs)if(inside(x,z,r.bounds))height=Math.max(height??-Infinity,gableHeight(r,x,z));
 if(inside(x,z,garage))height=Math.max(height??0,upper);
 return height;
}
export function fashionSquareHeight(x,z,previous,{vehicle=false,bodyHeight=1.64,margin=vehicle?.035:.10,open=false}={}){
 if(!fashionSquareContains(x,z,margin/M)||!Number.isFinite(previous))return undefined;
 const step=vehicle?.56:.46;
 const test=h=>Math.abs(h-previous)<=step&&!fashionSquareGroundBlocked(x,z,h,bodyHeight,margin,vehicle,open);
 // The two parallel lanes in each bank share the same rise. Handrails
 // divide the lanes, and a solid skirt prevents walking through the incline.
 const stair=!open&&fashionSquareEscalator(x,z,margin);
 if(stair&&!vehicle&&!stair.rail&&test(stair.height))return stair.height;
 if(Math.abs(previous-upper)<=step&&decks.some(s=>visible(s,open)&&inside(x,z,s.bounds))&&test(upper))return upper;
 if(previous>3){
  const roof=fashionSquareRoofHeight(x,z,open);
  if(roof!==undefined&&test(roof))return roof;
 }
 return test(0)?0:null;
}
export const fashionSquareCameraFixture=(x,z,y=0)=>fashionSquareContains(x,z)&&fixturesAt(x,z).some(s=>(s.kind==='lamp'||s.kind==='light')&&y<s.top+.05);
export function fashionSquareFlightHeight(x,z,{ignoreTrees=false,ignoreStreetFixtures=false,vehicle=false,open=false}={}){
 if(!fashionSquareContains(x,z))return undefined;
 let h=0;for(const s of fixturesAt(x,z,0,vehicle,open))if((!ignoreTrees||s.kind!=='tree')&&(!ignoreStreetFixtures||s.kind!=='lamp'&&s.kind!=='light'))h=Math.max(h,s.top);
 if(!open)for(const r of slopedRoofs)if(inside(x,z,r.bounds))h=Math.max(h,gableHeight(r,x,z));
 if(!ignoreTrees&&!vehicle)for(const p of palms)for(const top of palmTops(p,x,z))h=Math.max(h,top+.025);
 return h;
}
export function fashionSquareCeiling(x,z,floor=0,{ignoreTrees=false,ignoreStreetFixtures=false,vehicle=false,open=false}={}){
 if(!fashionSquareContains(x,z))return Infinity;
 let h=Infinity;for(const s of fixturesAt(x,z,0,vehicle,open))if((!ignoreTrees||s.kind!=='tree')&&(!ignoreStreetFixtures||s.kind!=='lamp'&&s.kind!=='light')&&s.bottom>floor+.02)h=Math.min(h,s.bottom);
 if(!open)for(const r of slopedRoofs)if(inside(x,z,r.bounds)){const low=gableHeight(r,x,z)-r.thickness;if(low>floor+.02)h=Math.min(h,low)}
 if(!ignoreTrees&&!vehicle)for(const p of palms)for(const top of palmTops(p,x,z))if(top-.025>floor+.02)h=Math.min(h,top-.025);
 return h;
}
