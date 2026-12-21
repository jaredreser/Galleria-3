// 15237 W Sherman Way. Sculpted in metres from the tops of the steel
// supports, facing +z. Only the final vertices use the lot's tracing grid.
const cotton=0xfff9ed,fold=0xe1dcd1,indigo=0x3670a7,denim=0x679ed2,
 leather=0x222735,sole=0x161922,skin=0xe9b995,shadow=0xc68b69,
 hair=0x342929,navy=0x283349;
const same=p=>p;
const cross=([x,y,z],[a,b,c])=>[y*c-z*b,z*a-x*c,x*b-y*a];
const unit=([x,y,z])=>{const r=Math.hypot(x,y,z);return [x/r,y/r,z/r]};

export function buildMufflerMan(k,{u,v,deck}){
 const post=0xe0dfd3;
 k.shadow(u,v,4.1,3.4);
 k.drum(u,v,0,1.47,1.47,.16,0x8c8982,10);
 k.drum(u,v,.15,.95,.95,deck-.29,post,12,1,false);
 k.block(u,v+.25,deck-.115,9.1,4.15,.115,0x404551);
 k.block(u,v,deck-.255,8.15,1.08,.14,post);
 for(const s of [-1,1])k.bar([u,deck-.97,v],[u+s*3.69,deck-.16,v],.121,post);
 k.trim(()=>{
  k.drum(u,v,.154,1.19,1.19,.093,0x74777b,10);
  k.drum(u,v,deck-.82,1.02,1.02,.14,0xb1b3b4,10);
  for(const s of [-1,1])k.block(u+s*2.38,v+.22,deck-.18,1.5,3.77,.074,0x66656a);
 });

 const p=([x,y,z])=>[u+x/.31,deck+y,v+z/.31];
 const face=(a,b,c,d,tint)=>k.quad(p(a),p(b),p(c),d&&p(d),tint);
 // Connect adjacent profiles with the same winding, closing only visible
 // ends. All faces join the shop's existing opaque and close-detail batches.
 function cap(ring,tint){
  for(let i=2;i<ring.length;i++)face(ring[0],ring[i-1],ring[i],null,tint);
 }
 function join(rings,color,ends=3){
  for(let i=1;i<rings.length;i++){
   const a=rings[i-1],b=rings[i],tint=typeof color==='function'?color(i):color;
   for(let j=0;j<a.length;j++){
    const q=(j+1)%a.length;
    face(a[j],a[q],b[q],b[j],tint);
   }
  }
  if(ends&1)cap(rings[0].slice().reverse(),typeof color==='function'?color(1):color);
  if(ends&2)cap(rings.at(-1),typeof color==='function'?color(rings.length-1):color);
 }
 // Rows are [height, half-width, half-depth, x, z, optional seam slope].
 // A low exponent squares the jaw, shoe box and the folds of the clothes.
 function shape(rows,color,n=12,map=same,power=1,ends=3){
  const edge=x=>Math.sign(x)*Math.abs(x)**power;
  const rim=Array.from({length:n},(_,i)=>{
   const t=2*Math.PI*i/n;
   return [edge(Math.sin(t)),edge(Math.cos(t))];
  });
  join(rows.map(([y,a,b,x=0,z=0,tilt=0])=>rim.map(([c,s])=>map([x+a*c,y,z+b*s],tilt))),color,ends);
 }
 // A variable-section curve with a local frame at each bend. Used for
 // bent arms, fingers and the upswept ends of the painted moustache.
 function sweep(path,tint,n=8,map=same,front=[0,0,1],ends=3){
  const rings=path.map(([x,y,z,r,h=r],i)=>{
   const a=path[Math.max(0,i-1)],b=path[Math.min(path.length-1,i+1)];
   const t=unit([b[0]-a[0],b[1]-a[1],b[2]-a[2]]);
   const right=unit(cross(t,front)),out=cross(right,t);
   return Array.from({length:n},(_,j)=>{
    const angle=j*2*Math.PI/n,c=r*Math.sin(angle),s=h*Math.cos(angle);
    return map([x+c*right[0]+s*out[0],y+c*right[1]+s*out[1],z+c*right[2]+s*out[2]]);
   });
  });
  join(rings,tint,ends);
 }

 // Splayed work boots. The stepped sole and the higher back of the vamp
 // are particularly visible from a driver's low angle.
 for(const s of [-1,1]){
  const foot=([x,y,z])=>[s*(.735+x*.986+z*.165),y,z*.986-x*.165];
  shape([[0,.267,.477,0,.157],[.065,.281,.493,0,.16],[.107,.267,.489,0,.16],
   [.188,.255,.467,0,.15],[.255,.248,.393,0,.092],[.315,.241,.305,0,.013],
   [.412,.228,.262,0,-.04],[.72,.244,.263,0,-.037]],i=>i<3?sole:i===3?0x343846:leather,12,foot,.72,1);
  shape([[.595,.248,.278,0,-.033],[.663,.257,.288,0,-.033],[.71,.246,.28,0,-.033]],0x30364a,12,foot,.84,0);
  // Sloping creases taper into the outside seam at the knees.
  const leg=([x,y,z],tuck)=>[s*x,y+tuck*(x-.618)*(s<0?-.72:1),z];
  shape([[.665,.302,.315,.733,-.027],[.737,.316,.326,.731,-.024],[.89,.283,.304,.712,-.023],
   [1.35,.272,.289,.668,.016],[1.632,.28,.319,.628,.053,.25],[1.716,.289,.309,.612,.043,.31],
   [1.782,.306,.335,.6,.053,.16],[1.934,.291,.341,.58,.035,-.13],[2.34,.304,.349,.51,-.021],
   [2.82,.344,.393,.387,-.018],[3.132,.346,.396,.336,-.015]],
   i=>i===1?0x4a84bb:i===5?0x659aca:denim,12,leg,.87,1);
 }
 shape([[2.769,.303,.265,0,-.04],[2.935,.599,.384],[3.15,.681,.438],[3.392,.635,.423],
  [3.456,.637,.43],[3.509,.611,.415]],i=>i>=4?indigo:denim,16,same,.81,1);

 // Open-neck service shirt with a rolled-under hem and wide short sleeves.
 shape([[3.407,.65,.424],[3.453,.709,.456],[3.522,.701,.428],[3.6,.678,.434],
  [3.72,.71,.438],[4.12,.797,.46],[4.486,.894,.493],[4.76,.947,.453],
  [4.873,.852,.413],[4.982,.506,.356],[5.045,.318,.303]],
  i=>i===1?fold:cotton,16,same,.81);
 shape([[4.86,.304,.288,0,.058],[5.28,.295,.317,0,.067],[5.43,.33,.352,0,.067]],shadow,12,same,1,0);
 for(const s of [-1,1]){
  const side=([x,y,z])=>[s*x,y,z];
  shape([[4.074,.269,.314,1.02,.034],[4.135,.288,.321,1.017,.025],[4.235,.279,.315,1,.018],
   [4.584,.285,.322,.941,-.021],[4.743,.253,.291,.886,-.04],[4.848,.14,.207,.808,-.063]],
   i=>i===1?fold:cotton,12,side);
  const opening=[[0,4.577,.52],[.104,4.733,.522],[.213,5.039,.349],[0,5.07,.394]];
  cap(opening.map(side),0xb87855);
  const collar=[[.221,5.059,.342],[.386,4.977,.376],[.463,4.593,.527],[.104,4.733,.549]].map(side);
  cap(collar.map(([x,y,z])=>[x,y-.039,z-.019]),0xbcb4a7);
  cap(collar,0xfffdf5);
  cap([[0,4.577,.52],[.104,4.733,.522],[.221,5.059,.342],[.16,4.722,.526]].map(side),fold);
 }
 k.trim(()=>{
  const button=(x,y,z,tint)=>sweep([[x,y,z,.028],[x,y,z+.026,.024]],tint,8,same,[0,1,0],2);
  for(const [y,z] of [[4.456,.497],[4.207,.478],[3.956,.463],[3.717,.45]]){
   face([-.027,y-.139,z-.012],[.045,y-.139,z-.012],[.045,y+.12,z+.012],[-.027,y+.12,z+.012],fold);
   button(.006,y,z+.007,0xc8bbaa);
  }
  for(const s of [-1,1]){
   const side=([x,y,z])=>[s*x,y,z];
   cap([[.233,4.375,.486],[.565,4.375,.416],[.534,4.096,.391],[.394,4.033,.434],[.227,4.079,.46]].map(side),0xebe5d8);
   cap([[.233,4.407,.499],[.57,4.407,.433],[.56,4.323,.428],[.389,4.271,.47],[.233,4.316,.491]].map(side),cotton);
   button(s*.397,4.314,.469,0xd2c4ad);
  }
  sweep([[-.079,3.014,.403,.006],[-.016,3.071,.431,.009],[.008,3.221,.441,.01],
   [.008,3.394,.426,.01]],0x497fab,5);
  for(const s of [-1,1]){
   const side=([x,y,z])=>[s*x,y,z];
   sweep([[.36,3.39,.377,.009],[.428,3.296,.365,.012],[.591,3.229,.252,.009]],
    0x5289ba,5,side);
   // Shallow diagonal folds at the gathered waist.
   cap([[.299,3.612,.398],[.631,3.753,.256],[.611,3.689,.268]].map(side),0xeae6d9);
  }
 });

 // The chin tips toward Sherman Way. The jaw, brows, ears and hair sit on
 // this same tilt so the face also holds together from a passing car.
 const head=([x,y,z])=>[x,5.67+.987*(y-5.67)-.16*z,.102+.16*(y-5.67)+.987*z];
 shape([[5.02,.173,.208,0,.116],[5.069,.279,.362,0,.09],[5.162,.363,.425,0,.045],
  [5.247,.392,.42,0,.031],[5.34,.38,.398,0,.026],[5.451,.393,.425,0,.016],
  [5.56,.427,.424,0,.004],[5.684,.441,.405],[5.825,.436,.444,0,-.005],
  [5.99,.397,.409,0,-.033]],
  i=>i===1?shadow:skin,16,head,.786,1);
 // A broad nose projecting forward of the cheek planes.
 shape([[5.462,.073,.058,0,.445],[5.513,.122,.115,0,.469],[5.565,.101,.081,0,.507],
  [5.766,.049,.055,0,.419],[5.827,.057,.052,0,.386]],i=>i===1?shadow:skin,8,head,.85);
 for(const s of [-1,1]){
  const side=([x,y,z])=>head([x*s,y,z]);
  shape([[5.382,.043,.048,.412,.011],[5.469,.076,.085,.43,.017],
   [5.645,.075,.09,.429,.009],[5.7,.036,.046,.404,.008]],skin,8,side);
  // Stepped sideburns and a swept-back lock under the watch cap.
  shape([[5.341,.074,.092,.328,-.198],[5.467,.112,.158,.354,-.202],
   [5.762,.127,.213,.348,-.115],[5.952,.105,.238,.331,-.082]],hair,8,side,.78);
  shape([[5.493,.034,.049,.414,.158],[5.694,.058,.093,.4,.185],
   [5.87,.077,.141,.351,.131],[5.95,.062,.18,.31,.085]],hair,8,side,.75);
  sweep([[.043,5.755,.445,.025],[.154,5.808,.442,.051],[.277,5.819,.379,.037],
   [.375,5.772,.28,.009]],hair,8,side);
  // Two independent lobes wrap around the upper lip to meet under the nose.
  sweep([[.001,5.445,.466,.063,.048],[.112,5.438,.464,.081,.061],[.22,5.405,.424,.055,.048],
   [.3,5.418,.352,.041,.031],[.356,5.46,.296,.009]],hair,9,side);
  k.trim(()=>{
   // Recessed eye sockets with an ivory sclera, upper lid and painted iris.
   const eye=([x,y,d])=>side([x,y,.414-.92*x*x+.1*(y-5.68)+d]);
   // Follow the rounded face across the brow instead of spanning the
   // eye with a single flat decal that disappears into the cheek.
   const socket=[[.058,5.679,.02],[.153,5.746,.028],[.24,5.739,.03],[.315,5.691,.021]];
   const lid=[[.066,5.676,.032],[.156,5.707,.039],[.236,5.702,.039],[.304,5.688,.032]];
   const lower=[[.069,5.67,.031],[.158,5.643,.039],[.227,5.657,.039],[.3,5.685,.032]];
   for(let j=0;j<3;j++){
    face(eye(lid[j]),eye(lid[j+1]),eye(socket[j+1]),eye(socket[j]),0xbb805e);
    face(eye(lower[j]),eye(lower[j+1]),eye(lid[j+1]),eye(lid[j]),0xffedd6);
   }
   const disk=(x,y,z,r,c)=>cap(Array.from({length:10},(_,i)=>{
    const t=i*Math.PI/5;
    return eye([x+r*Math.cos(t),y+r*Math.sin(t),z]);
   }),c);
   disk(.173,5.677,.043,.032,0x483732);
   disk(.171,5.674,.046,.025,0x1c1d28);
   disk(.162,5.685,.05,.009,0xfff9f0);
   sweep([[.064,5.673,.033,.006],[.156,5.707,.043,.014],[.236,5.702,.042,.011],[.305,5.687,.034,.004]],hair,5,eye);
   sweep([[.058,5.504,.559,.012],[.096,5.513,.531,.015],[.115,5.512,.499,.007]],0x88594a,6,side);
  });
 }
 sweep([[-.211,5.326,.395,.006],[-.112,5.302,.436,.015],[0,5.297,.441,.014],
  [.112,5.308,.433,.013],[.222,5.346,.388,.005]],0x743f35,6,head);
 shape([[5.43,.198,.165,0,-.269],[5.653,.372,.295,0,-.187],
  [5.897,.483,.444,0,-.061],[5.996,.413,.438,0,-.031]],hair,16,head,1,3);
 // A curl dips below the band above his left eyebrow.
 sweep([[.008,5.948,.403,.024],[.119,5.913,.415,.035],[.195,5.891,.396,.031],
  [.225,5.849,.393,.008]],hair,7,head);
 // The dark cap has a turned brim, a raised crown and an off-centre fold.
 shape([[5.908,.452,.482,0,-.018],[5.936,.486,.519,0,-.022],[6.035,.483,.521,-.004,-.027],
  [6.068,.446,.488,-.017,-.039],[6.154,.388,.438,-.042,-.066],[6.239,.278,.318,-.059,-.091],
  [6.278,.141,.139,-.076,-.124],[6.283,.066,.081,-.085,-.126]],
  i=>i===1?0x1b2538:i===2?0x3d4a60:i===3?0x4a5668:navy,16,head);

 // The high right palm supports the haft. The left hand hooks over it.
 // Fingers, blade and handle all use one tilted frame in front of the chest.
 const axe=([t,h,d])=>[.9726*t+.2325*h,3.91-.2325*t+.9726*h,1.123+d];
 for(const s of [-1,1]){
  const hand=([x,y,z])=>axe([s*1.08+x,-s*y,z]);
  const wrist=hand([0,-.06,-.168]);
  sweep([[s*1.009,4.17,.016,.222],[s*1.067,3.931,.031,.228],
   [s*1.124,3.759,.103,.224],[s*1.138,3.745,.27,.231],[s*1.147,3.783-.065*s,.474,.213],
   [s*1.114,3.842-.132*s,.697,.173],[...wrist,.142]],skin,10,same,[1,0,0],0);
  shape([[-.195,.148,.104,0,-.001],[-.134,.192,.192,0,-.044],
   [-.021,.181,.122,0,-.106],[.108,.121,.065,0,-.126]],skin,10,hand,.8);
  k.trim(()=>{
   for(let i=0;i<4;i++){
    const x=(i-1.5)*.091,r=i===3?.044:.049,h=i===3?.074:.104;
    sweep([[x,-.129,-.033,r],[x,-.146,.046,r],[x,-.085,.129,r],
     [x,.037,.144,r],[x,h-.01,.093,r*.93],[x,h+.009,.039,r*.72]],i%2?0xe6b18f:skin,7,hand,[1,0,0],2);
   }
   sweep([[-.125,-.033,-.155,.085],[-.183,.056,-.131,.073],[-.169,.124,-.043,.065],
    [-.11,.145,.026,.059],[-.083,.143,.06,.046]],skin,8,hand,[1,0,0],2);
  });
 }

 // Hickory handle with a palm swell and a hooked end. The head is a solid
 // single-bit axe with a flat poll, pinched cheeks and flared cutting edge.
 const haft=([a,t,b])=>axe([t,-a,b]);
 shape([[-2.369,.11,.079],[-1.62,.126,.091],[-1.3,.111,.079],[-.64,.104,.076],
  [.44,.099,.072],[1.26,.104,.077],[1.78,.12,.079,.053],[2.141,.137,.09,.062],
  [2.326,.176,.095,.021],[2.405,.141,.088,-.034]],i=>i===1?0x96512a:i===9?0x883e20:0xd2883e,10,haft);
 k.trim(()=>{
  // The end grain and wedge are exposed on the far side of the axe eye.
  cap(Array.from({length:10},(_,i)=>{
   const t=i*Math.PI/5;
   return axe([-2.371,.091*Math.sin(t),.065*Math.cos(t)]);
  }),0xe5a156);
  cap([[-.08,-.015],[.08,-.01],[.076,.009],[-.08,.011]].map(([h,d])=>axe([-2.373,h,d])),0x603e2c);
  // Follow the long straight section of the grain between his hands.
  face(axe([-.81,.016,.079]),axe([-.31,.035,.074]),axe([-.31,.024,.077]),null,0xc27733);
  face(axe([-.31,.035,.074]),axe([.12,.028,.074]),axe([.12,.018,.076]),axe([-.31,.024,.077]),0xc27733);
  face(axe([.12,.028,.074]),axe([.78,-.011,.077]),axe([.12,.018,.076]),null,0xc27733);
 });
 // Row entries give the centre height, half-width, half-thickness and
 // extra drop at the cutting edge. The lighter last strip catches the sky.
 const bit=[
  [-.915,.58,.012,.113],[-.881,.577,.021,.113],[-.759,.538,.049,.103],
  [-.726,.528,.053,.097],[-.334,.32,.119,.04],[-.183,.279,.156,0],
  [.183,.254,.166,0],[.343,.239,.134,0],[.379,.222,.122,0]
 ];
 const edge=[0xf9fcf4,0xbacce0,0x758394,0xe33926,0xb52419,0xd32a1b,0xa62117,0x652922];
 const point=(r,x,s)=>{
  const [y,w,d,curve]=bit[r];
  return axe([-2.007+w*x,y+curve*x*x,s*d*(1-.13*x*x)]);
 };
 for(let r=1;r<bit.length;r++)for(const s of [-1,1]){
  for(let j=-3;j<3;j++){
   const a=j/3,b=(j+1)/3;
   face(point(r-1,a,s),point(r-1,b,s),point(r,b,s),point(r,a,s),edge[r-1]);
  }
  face(point(r-1,s,1),point(r-1,s,-1),point(r,s,-1),point(r,s,1),r<4?0x667589:0x8c231d);
 }
 for(const r of [0,bit.length-1])for(let j=-3;j<3;j++){
  const a=j/3,b=(j+1)/3;
  face(point(r,a,-1),point(r,b,-1),point(r,b,1),point(r,a,1),r?0x61342c:0xd5dfe2);
 }
}
