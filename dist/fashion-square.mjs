import * as T from './vendor/three.module.min.js';
import {prepareLocalStreets,buildLocalStreets,buildJoinedWalks} from './local-street-paving.mjs';
import {clipStreetLine} from './street-geometry.mjs';
import {fashionSquare as site,fashionSquareX as X,fashionSquareZ as Z,fashionSquarePoint as A,fashionSquareBounds as R,squarePoint as pt} from './fashion-square-plan.mjs';

import {fashionArt,anchorNames} from './fashion-square-art.mjs';
import {buildGalleries} from './fashion-square-galleries.mjs';

export function buildFashionSquare(kit){
 const {material,box,panel,beam,cylinder,shape,add,at,canvasMap,snowCaps,quad}=kit;
 const draw=fn=>fn(),skip=()=>{};
 const {historic=draw,modernOnly=skip,original=skip,renovated=draw,renovatedHistoric=historic}=kit;
 const phase=(s,fn)=>(s.phase==='open'?original:s.phase==='enclosed'?renovated:draw)(fn);
 const M=.31;
 const mat=(name,color,extra={})=>material('Fashion Square '+name,color,extra);
 const cream=mat('pale anchor stone',0xd9d8cb,{roughness:.87}),white=mat('white crossbeams',0xeae9df,{side:T.DoubleSide,roughness:.77});
 const tan=mat('sandstone tile walls',0xc7b59f,{roughness:.92}),brown=mat('walnut entrance fascia',0x655447,{roughness:.83});
 const dark=mat('charcoal storefront and skylight frames',0x303a3e,{roughness:.48,metalness:.22});
 const glass=mat('closed blue gray storefront glass',0x314c54,{side:T.DoubleSide,roughness:.25,metalness:.30});
 const skylight=mat('transparent skylight glazing',0xb6dcf1,{roughness:.25,metalness:.12,transparent:true,opacity:.29,depthWrite:false,side:T.DoubleSide});
 const metal=mat('canopy and fixture metal',0x84989d,{roughness:.48,metalness:.37});
 const roof=mat('flat roof membrane',0xa3a59b,{roughness:1}),asphalt=mat('parking asphalt',0x777c79,{roughness:1});
 const paving=mat('cream concourse tile paving',0xdfd9c5,{roughness:.9}),pavingDark=mat('tile paving borders',0xada48b,{roughness:.91});
 const grass=mat('landscaped verge grass',0x8a9a72,{roughness:1}),paint=mat('parking road paint',0xeee9d6,{roughness:.95});
 const planter=mat('court planter stone',0xb4ac98,{roughness:.93}),soil=mat('planter soil',0x514a3b,{roughness:1});
 const wood=mat('court bench wood',0x967957,{roughness:.92}),bark=mat('palm bark',0x907e64,{roughness:1});
 const leaf=[0x537947,0x689147,0x386344].map((c,i)=>mat('folded palm fronds '+i,c,{roughness:.95,side:T.DoubleSide}));
 const hedge=mat('clipped planting',0x526c45,{roughness:1,flatShading:true});
 const water=mat('court fountain water',0x548f96,{roughness:.20,metalness:.24}),bronze=mat('fountain bronze',0x887652,{roughness:.42,metalness:.43});
 const glow=mat('fixture diffuser',0xe9eadb,{emissive:0xd8d6af,emissiveIntensity:.34,roughness:.62,side:T.DoubleSide});
 const displayGlass=mat('display window glazing',0xcce5ee,{side:T.DoubleSide,roughness:.14,metalness:.10,transparent:true,opacity:.13,depthWrite:false});
 const displayBack=mat('warm display interiors',0xe5d8bd,{roughness:.84});
 const stock=[0x9c3948,0x315e7f,0xd2a44c,0x506c4e,0xd1c6b2,0x634e79].map((c,i)=>mat('display merchandise '+i,c,{roughness:.71}));
 const gold=mat('jewelry and display trim',0xc49b53,{roughness:.36,metalness:.63});
 for(const m of [paving,pavingDark,grass,asphalt,paint,water])m.userData.worldDamageSupportSurface=true;
 const rectangle=b=>[[b[0],b[1]],[b[2],b[1]],[b[2],b[3]],[b[0],b[3]]];
 const flat=(b,y,m,holes=[])=>shape(rectangle(b),holes,y,m);
 const block=(b,low,high,m)=>box([(b[0]+b[2])/2,(b[1]+b[3])/2],(low+high)/2,(b[2]-b[0])*M,high-low,(b[3]-b[1])*M,m);
 // Paint is a single upward face. A solid box per parking stripe wastes
 // ten triangles, most of them hidden inside the asphalt.
 const stroke=(a,b,y,width,m)=>{
  const dx=b[0]-a[0],dz=b[1]-a[1],k=width/(2*M*Math.hypot(dx,dz));
  if(!Number.isFinite(k))return;
  const p=(v,s)=>at([v[0]-dz*k*s,v[1]+dx*k*s],y);
  quad([p(a,1),p(b,1),p(b,-1),p(a,-1)],m);
 };
 function volume(s,m){
  if(s.outline.length===4){block(s.bounds,s.bottom,s.top,m);return}
  const p=[(s.bounds[0]+s.bounds[2])/2,(s.bounds[1]+s.bounds[3])/2];
  const ring=s.outline.map(([x,z])=>new T.Vector2((x-p[0])*M,-(z-p[1])*M));
  const g=new T.ExtrudeGeometry(new T.Shape(ring),{depth:s.top-s.bottom,bevelEnabled:false});g.rotateX(-Math.PI/2);
  add(g,m,at(p,s.bottom));g.dispose();
 }
 const roads=prepareLocalStreets(site.drives);
 const parkingStroke=(a,b,y,width,m)=>{for(const [p,q] of clipStreetLine(a,b,roads.map(r=>r.clearance)))stroke(p,q,y,width,m)};
 const {tileFloor,title,stock:shelves}=fashionArt(site,kit);
 const {upper,storefronts}=site;
 const offset=(p,n,d,l=0)=>[p[0]+(n[0]*d+n[1]*l)/M,p[1]+(n[1]*d-n[0]*l)/M];
 const facade=(p,y,w,h,d,n,m)=>{
  if(d>.105)return box(p,y,w,h,d,m,Math.atan2(n[0],n[1]));
  const a=offset(p,n,d/2,-w/2),b=offset(p,n,d/2,w/2);
  quad([at(a,y-h/2),at(b,y-h/2),at(b,y+h/2),at(a,y+h/2)],m);
 };
 const tile=mat('terracotta ceramic',0xb67457,{roughness:.7});
 const brass=mat('brass handrails',0x977143,{roughness:.39,metalness:.51});
 const teal=mat('enamel green',0x284546,{roughness:.55});
 const steel=mat('tread risers',0x505458,{side:T.DoubleSide,roughness:.44,metalness:.4});
 const cladding=mat('column tile',0xeae3ce,{roughness:.74});
 const ribbon=mat('escalator rails',0x201d1b,{roughness:.6});
 const ferns=mat('indoor foliage',0x34624b,{side:T.DoubleSide,roughness:.84});
 const sand=mat('warm paving',0xe1caae,{roughness:.7});
 sand.userData.worldDamageSupportSurface=true;
 // The retained Ferrari builder owns its original asphalt/paint patch. Its
 // exact hole here prevents nearly coplanar duplicate parking surfaces.
 shape(site.outline,[site.ferrariParking.apronOutline],.005,grass);
 if(snowCaps)shape(site.outline,[site.ferrariParking.apronOutline],.011,snowCaps);
 for(const b of site.parking){
  const [x,z]=site.ferrariParking.p;
  const hasApron=x>=b[0]&&x<=b[2]&&z>=b[1]&&z<=b[3];
  flat(b,.017,asphalt,hasApron?[site.ferrariParking.apronOutline]:[]);
 }
 flat(site.southApproach,.012,asphalt);flat(site.northApproach,.012,asphalt);
 buildLocalStreets({roads,shape,panel,asphalt,paving,paint,parking:site.parking.map(b=>[rectangle(b)])});
 for(const {z,end,ferrari} of site.parkingRows)for(let x=X(1220);x<X(2230);x+=9.5){
  if(ferrari&&x>site.ferrariParking.apron[0]-7&&x<site.ferrariParking.apron[2]+7)continue;
  if(Math.abs(x-1675)<16||Math.abs(x-pt(-26.5,0)[0])<13)continue;
  parkingStroke([x,z],[x,end],.031,.075,paint);
 }
 buildJoinedWalks(site.paths,shape,.027,paving);
 flat([pt(-80,28)[0],pt(0,25.8)[1],pt(80,28)[0],pt(0,34)[1]],.024,paving);
 for(const b of site.concourse)flat(b,.034,paving);
 for(const b of site.westWalk)flat(b,.033,paving);
 // Pavement from the sidewalk to the (unmoved) Ferrari apron and entry.
 for(const dx of [-3.2,3.2])stroke(pt(dx,34),pt(dx,102),.044,.10,pavingDark);
 for(let z=370;z<420;z+=6)flat(R([1705,z,1735,z+2.5]),.043,paint);
 original(()=>{
  for(const b of [...site.concourse,...site.westWalk])flat(b,.039,sand);
  for(const z of [-6.3,6.3,-9.3,9.3])stroke(pt(-52,z),pt(40,z),.049,.17,tile);
  for(let i=-48;i<40;i+=4)stroke(pt(i,-10.8),pt(i,10.8),.051,.038,tile);
  for(const z of [-8.8,8.8])for(let i=-51;i<40;i+=4){
   const z0=Math.sign(z)*10.78;
   box(pt(i+1.9,(z+z0)/2),3.98,3.85,.11,2.09,i%3?cream:tan);
   for(const x of [i,i+1.85])beam(pt(x,z0),4.55,pt(x,z),4.07,.083,brown,true);
  }
 });
 renovated(()=>{for(const b of site.concourse)tileFloor(b,.046)});
 for(const s of site.solids)phase(s,()=>{
  switch(s.kind){
   case 'building':volume(s,s.id.includes('anchor')||s.id==='bullocks-upper'?cream:tan);break;
   case 'header':case 'fascia':volume(s,white);break;
   case 'sign':if(s.phase==='open')volume(s,cream);break;
   case 'canopy':volume(s,s.id.includes('anchor')?metal:white);break;
   case 'column':volume(s,s.id.startsWith('deck')?planter:cladding);break;
   case 'pylon':volume(s,white);break;
   case 'glass-door':volume(s,glass);break;
   case 'floor':volume(s,s.id==='parking-deck'?planter:white);break;
   case 'planter':{
    volume(s,planter);const [x,z,u,v]=s.bounds;block([x+.4,z+.4,u-.4,v-.4],s.top-.024,s.top+.005,soil);break;
   }
   case 'hvac':{
    volume(s,metal);const [x,z,u,v]=s.bounds;block(s.bounds,s.top-.065,s.top+.004,dark);
    for(let i=x+1;i<u;i+=1.2)stroke([i,z+.4],[i,v-.4],s.top+.014,.045,metal);break;
   }
   case 'light':volume(s,dark);block(s.bounds,s.bottom-.012,s.bottom+.025,glow);break;
  }
 });
 for(const r of site.roofs)phase(r,()=>{
  if(r.kind==='building')shape(r.outline,[],r.top+.006,roof);
  if(snowCaps)shape(r.outline,[],r.top+.015,snowCaps);
 });
 const south=[0,1],north=[0,-1];
 function anchorTitle(west,p,y,w,h,n){
  historic(()=>title(anchorNames[west?0:1],p,y,w,h,n));
  modernOnly(()=>title(anchorNames[west?2:3],p,y,w,h,n));
 }
 function mallTitle(p,y,w,h,n,open=false,curved=false){
  if(open){original(()=>title('Open Square',p,y,w,h,n));return}
  renovatedHistoric(()=>{
   title('diamond',offset(p,n,.013),y+h*.265,h*.415,h*.42,n);
   title('Enclosed Square',p,y-h*.19,w,h*.54,n,curved);
  });
  modernOnly(()=>title('Westfield',p,y,w,h*.88,n,curved));
 }
 for(const s of site.signs){
  const p=offset(s.p,s.normal,.068),y=s.bottom+s.height/2;
  if(s.art==='fashion-square')mallTitle(p,y,s.width,s.height,s.normal,s.phase==='open',s.curved);
  else anchorTitle(s.art==='west-anchor',p,y,s.width,s.height,s.normal);
 }
 // Streamlined end stores. The 1962 eastern anchor has a third, set-back
 // block, a rooftop blade and three progressively deeper cornices.
 for(const [x,z,w,n] of [[-65.6,22,27,south],[-67.5,-22,31,north],[71.5,21,23,south],[70,-21,26,north],
  [-83,-2,39,[-1,0]],[83,0,42,[1,0]],[52.5,16,15,south]]){
  const p=pt(x,z),east=x>0,h=east?15.6:15.2;
  const trim=(y,t,d,m)=>facade(offset(p,n,d*.46),y,w,t,d,n,m);
  trim(.3,.6,.16,planter);trim(5.17,.13,.15,metal);trim(5.41,.065,.09,tan);
  trim(9.34,.10,.09,tan);trim(h-.57,.075,.16,metal);trim(h-.21,.32,.35,white);
  for(let i=-w/2+3.8;i<w/2;i+=3.8)facade(offset(p,n,.012,i),7.4,.027,14.6,.023,n,planter);
 }
 for(const y of [16.14,17.9,18.32])box(pt(63,-1.5),y,28.38,.18,29.39,cream);
 historic(()=>{
  box(pt(63,-1.5),19.66,14.4,2.38,.53,brown);
  for(const n of [north,south])title('rooftop',pt(63,-1.5+.28*n[1]),19.68,14.12,2.13,n);
 });
 function glassEntry(p,n,w,open=0,h=3.6){
  for(const side of [-1,1]){
   const u=side*(w+open)*.25,width=(w-open)*.5,d=Math.ceil(width/1.47);
   facade(offset(p,n,.14,u),h*.5,width,h,.088,n,glass);
   for(const y of [.18,h*.7,h])facade(offset(p,n,.235,u),y,width,.094,.06,n,metal);
   for(let i=0;i<=d;i++){
    const x=u+width*(i/d-.5);
    facade(offset(p,n,.231,x),h*.5,.064,h,.1,n,dark);
    if(i>0)facade(offset(p,n,.297,x-.17),1.17,.045,.51,.045,n,brass);
   }
   facade(offset(p,n,.198,u),h*.851,width-.2,h*.21,.013,n,teal);
  }
 }
 for(const [x,z,w] of [[-66.5,22,12],[71,21,12]]){
  glassEntry(pt(x,z),south,w);
  box(pt(x,z+1.89),3.795,13,.09,3.77,cream);
  for(const a of [-4,0,4])box(pt(x+a,z+2),3.53,1.8,.05,.28,glow);
 }
 // The south pavilion extends beyond the original storefront line. The
 // through openings below the signs are actual gaps in the door banks.
 renovated(()=>{
  for(const [z,n] of [[32,south],[-22,north]]){
   glassEntry(pt(0,z),n,10.8,5.4,3.94);
   for(const x of [-5.26,5.26])box(pt(x,z+n[1]*.23),6.97,.185,6.0,.22,cladding);
   for(const [y,t,w] of [[4.16,.31,11.42],[5.52,.091,11.18],[10.45,.14,11.5],[10.72,.38,11.67]])
    box(pt(0,z+n[1]*.28),y,w,t,.42,y===5.52?metal:white);
   for(const y of [4.62,5.08])for(const x of [-4,-2,0,2,4])
    box(pt(x,z+n[1]*.20),y,1.92,.39,.06,glass);
  }
  // Vertical panel joints and the two thin reveals follow the rounded
  // front. Keeping the script slightly proud of it prevents flicker.
  const arc=site.frontArc;
  for(let i=1;i<arc.length;i++){
   const a=offset(arc[i-1],south,.009),b=offset(arc[i],south,.009);
   for(const y of [5.67,10.41])quad([at(a,y),at(b,y),at(b,y+.033),at(a,y+.033)],metal);
   if(i%2)facade(b,8.22,.018,5.201,.018,south,cladding);
  }
  glassEntry(pt(9.05,32.03),south,5.82,0,4.0);
  box(pt(9.05,32.16),7.04,5.8,3.95,.09,glass);
  for(const x of [6.18,7.63,9.05,10.47,11.9])box(pt(x,32.23),7.08,.077,4.07,.09,metal);
  for(const y of [5.2,6.86,8.94])box(pt(9.05,32.25),y,5.86,.09,.11,white);
  for(const x of [-13,13]){
   for(const dx of [-.76,.76])box(pt(x+dx,32.06),5.36,.25,10.77,.22,cladding);
   box(pt(x,32.05),5.26,1.22,9.06,.085,teal);
  }
  title('FOOD COURT',pt(9.05,32.15),9.89,5.61,.81,south);
  title('PARKING  ›',pt(-8.5,31.64),8.96,4.69,.74,north);
 });
 for(const side of [-1,1]){
  const z=22*side;
  for(const [a,b] of [[-52,-30],[-23,-5.4],[5.4,40]]){
   for(let x=a+.3;x<b-.26;x+=5.3){
    const w=Math.min(5.25,b-x);
    if(w<.85)continue;
    const pos=x+w*.5;
    if(side>0&&Math.abs(pos)<14)continue;
    box(pt(pos,z+side*.04),2.26,w-.47,3.62,.075,glass);
    box(pt(pos,z+side*.12),4.10,w-.29,.16,.41,cladding);
    for(const j of [-1,0,1])box(pt(pos+j*(w-.48)*.43,z+side*.1),2.27,.085,3.66,.09,metal);
    box(pt(pos,z+side*.14),3.31,w-.4,.09,.13,metal);
    box(pt(pos,z+side*.46),3.12,w-.16,.139,.97,teal);
   }
   box(pt((a+b)/2,z+side*.042),5.04,b-a,.27,.23,cream);
   renovated(()=>{
    box(pt((a+b)/2,z+side*.042),10.43,b-a,.32,.24,cream);
    for(let x=a+.82;x<b;x+=5.3)box(pt(x,z+side*.07),7.76,.48,5.35,.17,cream);
   });
  }
 }
 original(()=>{
  // I. Magnin's tall glazed bay is visible from the southwest lot.
  box(pt(-18.5,21.99),4.225,9,8.45,.38,cream);
  box(pt(-18.5,22.18),3.17,6.79,6.34,.14,glass);
  for(let x=-21.9;x<=-15;x+=1.14)box(pt(x,22.28),3.17,.069,6.34,.088,brass);
  for(const y of [2.41,4.36,6.34])box(pt(-18.5,22.295),y,6.83,.08,.09,brass);
  for(const x of [-22.7,-14.3])box(pt(x,22.26),4.23,.33,8.44,.27,cladding);
  title('I. MAGNIN',pt(-18.5,22.26),7.36,7.61,1.13,south);
  for(const s of [-1,1]){
   const x=s*9.7;
   box(pt(x,22.04),2.68,8.6,5.35,.28,tan);
   glassEntry(pt(x,22.16),south,7.85,0,3.6);
   box(pt(x,22.67),3.84,8.45,.21,1.27,teal);
   for(const a of [-3.5,3.5])box(pt(x+a,22.19),4.56,.58,1.2,.21,cladding);
  }
 });
 for(const n of [south,north]){
  const p=[X(1810),Z(n===south?429:421)+n[1]*.02/M];
  title('FASHION SQUARE',p,8.83,4.84,1,n);
  for(const [i,west] of [true,false].entries())anchorTitle(west,p,6.75-1.56*i,4.82,west?.85:1.1,n);
  title('PARKING  ›',p,2.22,4.61,.94,n);
  for(const y of [3.26,4.17,7.93])box(p,y,3.8,.075,.025,dark);
 }
 // The western parking bridge opens onto the upper deck. Its end rail
 // disappears with the bridge so the 1980s has a continuous parapet.
 for(const {a,b,panel:rail} of site.guards)phase(rail,()=>{
  const deck=rail.bounds[1]>=site.garage[1]-.25;
  if(deck)panel(a,b,upper+.51,1.01,.135,cream);
  else quad([at(a,upper),at(b,upper),at(b,upper+1.035),at(a,upper+1.035)],displayGlass);
  panel(a,b,upper+.055,.092,.116,deck?planter:metal);
  panel(a,b,upper+1.054,.075,.11,deck?white:brass);
  const count=Math.ceil(Math.hypot(a[0]-b[0],a[1]-b[1])*M/2.32);
  if(!deck)for(let j=0;j<count;j++){
   const t=j/count;
   box(a.map((v,i)=>v+(b[i]-v)*t),upper+.546,.037,1.01,.037,metal);
  }
 });
 for(let x=-78;x<=-7;x+=2.78)for(const z of [46.5,62.8])
  if(x< -12||z>60)stroke(pt(x,z),pt(x,z+5),upper+.013,.09,paint);
 buildGalleries({site,phase,historic,modernOnly,original,renovated,renovatedHistoric,at,add,box,beam,cylinder,panel,quad,
  tileFloor,title,shelves,glassEntry,offset,facade,stroke,block,
  white,tan,brown,dark,glass,skylight,metal,cream,wood,stock,gold,glow,displayGlass,displayBack,
  teal,steel,brass,cladding,ribbon,ferns,planter,tile,water,bronze,snowCaps});
 for(const bench of site.benches){
  const [x,z]=bench.p;box(bench.p,.44,2.3,.10,.60,wood);box([x,z+.31/M],.75,2.3,.42,.08,wood);
  for(const dx of [-.9,.9])box([x+dx/M,z],.22,.14,.44,.66,dark);
 }
 for(const r of site.roundSolids){
  if(r.kind.startsWith('fountain')||r.id.includes('-crown-'))continue;
  cylinder(r.p,(r.bottom+r.top)/2,r.radius,r.top-r.bottom,r.kind==='tree'?bark:r.kind==='pot'?planter:dark);
 }
 const f=site.fountain,ring=new T.RingGeometry(f.innerRadius,f.radius,48);ring.rotateX(-Math.PI/2);add(ring,planter,at(f.p,f.rim));ring.dispose();
 const outer=new T.CylinderGeometry(f.radius,f.radius,f.rim,48,1,true);add(outer,planter,at(f.p,f.rim/2));outer.dispose();
 const inner=new T.CylinderGeometry(f.innerRadius,f.innerRadius,f.rim-f.water,48,1,true);inner.scale(-1,1,1);add(inner,planter,at(f.p,(f.rim+f.water)/2));inner.dispose();
 cylinder(f.p,f.water/2,f.innerRadius,f.water,water,true);
 for(const palm of site.palms){
  const p=palm.p;for(let y=.9;y<palm.height-.3;y+=1.78)cylinder(p,y,.172,.035,bark);
  const grouped=[[],[],[]];
  palm.triangles.forEach((triangle,i)=>{for(const v of triangle){const p=at([v[0],v[2]],v[1]);grouped[i%3].push(p.x,p.y,p.z)}});
  for(let i=0;i<3;i++){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(grouped[i],3));g.computeVertexNormals();add(g,leaf[i]);g.dispose()}
 }
 // Irregular crowns use one small faceted primitive. Its top vertex
 // coincides with the shared flight envelope over the trunk.
 const tree=new T.OctahedronGeometry(1,0),hedgeTree=new T.IcosahedronGeometry(1,0);
 for(const [i,{p,h}] of site.islands.entries()){
  const [x,z]=p;
  add(tree,leaf[i%3],at(p,h-1.8),undefined,new T.Vector3(2.14,1.8,2.05));
  for(const d of [-1,1]){
   add(hedgeTree,leaf[(i+1+(d>0?1:0))%3],at([x+d*.79/M,z+d*(i%2?.58:-.58)/M],h-1.88),undefined,new T.Vector3(1.82,1.66,1.61));
   add(tree,hedge,at([x+d*.97/M,z],.39),undefined,new T.Vector3(1.28,.61,1.04));
  }
 }
 renovated(()=>{
  for(const {p,pot} of site.entryTrees){
   volume(pot,dark);
   box(p,.89,1.121,.081,1.121,planter);
   box(p,.937,.973,.028,.973,soil);
   add(tree,leaf[0],at(p,3.47),undefined,new T.Vector3(.84,.91,.79));
   for(const d of [-1,1])add(hedgeTree,leaf[d>0?1:2],at([p[0]+d*.431/M,p[1]-d*.195/M],3.211),undefined,new T.Vector3(.81,.83,1));
  }
 });
 tree.dispose();hedgeTree.dispose();
 const shrub=new T.IcosahedronGeometry(1,0);
 for(const p of site.planters)for(const d of [-1.4,0,1.4])add(shrub,hedge,at([p.p[0]+(p.axis==='x'?d/M:0),p.p[1]+(p.axis==='z'?d/M:0)],.63),new T.Quaternion(),new T.Vector3(.83,.41,.67));
 shrub.dispose();
 return {anchors:2,storefronts:storefronts.length,upperFronts:storefronts.filter(s=>s.level).length,palms:site.palms.length,signTextures:1};
}
