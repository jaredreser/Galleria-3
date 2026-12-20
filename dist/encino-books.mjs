import * as T from './vendor/three.module.min.js';
import {path,type,oval} from './valley-signs.mjs';
import {drawStarbucksBadge} from './modern-store-signs.mjs';
import {drawRetailBrand} from './retail-branding.mjs';
import {eastPortal,rotunda,marketPalms,monument,marketFountain,shopOutline} from './encino-marketplace-plan.mjs';

// The existing neighborhood atlas already reserves two half-kilopixel
// strips for this property. Use one for the three exterior brands, the
// other for the original lettering, bent tube scripts and lit stock.
const pharmacy=[0,384,358,64],mark=[1,386,186,49.5],coffee=[360,384,152,27],grocery=[360,411,152,37];
const title=[1536,448,294,64],cafe=[1830,448,88,32],music=[1830,480,88,32],badge=[1918,452,54,54],books=[1972,448,76,64];
export function drawBookseller(g){
 g.save();g.clearRect(0,384,512,64);g.translate(0,384);
 // Real CVS heart and capitals, with the flush lower-case pharmacy
 // extension used above the parking-lot arch.
 g.shadowOffsetX=2;g.shadowOffsetY=3;g.shadowColor='#4f2c29';
 drawRetailBrand(g,'cvs',4,6,182,43);
 type(g,'pharmacy',271,28,35,164,'#cc0015','700','Arial');
 g.shadowColor='transparent';
 type(g,'STARBUCKS COFFEE',436,14,15.5,143,'#00724a','900','Arial');
 oval(g,436,45,55,15,'#a81d27','#fff4d7',1.8);
 type(g,'Ralphs',436,46,25,92,'#fff6da','italic 700','Georgia,serif');
 g.restore();
 g.save();g.clearRect(1536,448,512,64);g.translate(1536,448);
 for(const [offset,c] of [[2,'#603735'],[0,'#fff5d7']]){
  type(g,'Barnes & Noble',147,19+offset,36,282,c,'italic 900','Georgia,serif');
  type(g,'Booksellers',147,45+offset,27,172,c,'italic 700','Georgia,serif');
 }
 // Both scripts are thin continuous tubes. Draw the loops explicitly so
 // that a phone with no script font still gets the original style.
 g.save();g.translate(298,1);g.scale(.79,1);g.lineJoin='round';g.lineCap='round';
 const tube=p=>path(g,p,null,'#fffcdd',1.9,false);
 tube([[25,10],[36,-6,4,8,9,20],[11,26,23,17,29,14],[20,23,26,23,37,13],[36,7,18,19,26,20],[32,20,42,10,38,13],[28,26,45,19,52,14],[71,-4,53,-2,47,14],[31,38,51,22,45,16],[63,15],[68,8,50,18,59,21],[65,23,77,10,70,11],[62,12,56,31,92,14]]);
 tube([[43,12],[60,11]]);
 g.translate(0,32);
 tube([[4,22],[12,1,17,0,14,20],[30,-1,32,-1,26,21],[46,-3,46,1,39,18],[37,27,48,13,50,12],[39,28,57,15,58,12],[49,26,59,20,67,11],[71,8,64,10,66,14],[70,20,64,21,61,19],[80,11],[67,28,85,16,86,14],[93,8,95,14,92,14],[83,11,76,30,101,16]]);
 tube([[79,8],[80,7]]);
 g.restore();
 // Reuse the 1992 Galleria medallion on the tile-capped coffee tower.
 drawStarbucksBadge(g,384,6,50);
 g.translate(436,0);g.scale(76/108,1);
 const bg=g.createLinearGradient(0,0,0,64);bg.addColorStop(0,'#edc689');bg.addColorStop(.45,'#976d49');bg.addColorStop(1,'#543c38');
 g.fillStyle=bg;g.fillRect(0,0,108,64);
 for(let i=0;i<3;i++){
  const x=6+34*i;g.fillStyle='#fff3ce';g.fillRect(x,5,26,2);
  for(let j=0;j<3;j++){
   g.fillStyle='#533333';g.fillRect(x,24+j*12,29,2);
   for(let l=0;l<10;l++){
    g.fillStyle=['#894538','#e4b458','#6c867e','#e4d49c','#9e3e22'][(i+j*2+l*l)%5];
    g.fillRect(x+1+l*2.8,15+j*12+(j+l)%3,2.4,9);
   }
  }
 }
 g.fillStyle='#173c39';g.fillRect(0,51,108,13);
 g.restore();
}


export function buildMarketplace({box,point,yaw,art,at,quad,shape,add,mat,
 plaster,stone,frame,ivory,lamp,tile,tileEdge,brick,roof,snowCaps,historic,modernOnly}){
 const paint=(name,color,opts={})=>mat('Encino Marketplace '+name,color,{side:T.DoubleSide,roughness:.8,...opts});
 const stucco=paint('warm stucco',0xd4d0c8),linen=paint('limestone trim',0xffeed1);
 const soffit=paint('shaded portico',0x978877);
 const rose=paint('bookseller rose',0xa86861),gray=paint('driftwood',0xbec0bd);
 const bronze=paint('bronze storefront frames',0x312a25,{metalness:.39,roughness:.54});
 const dark=paint('shaded window jambs',0x262625),teal=paint('spoke glass',0x354f51);
 const hunter=paint('bookshop enamel',0x153c31),glass=paint('pharmacy glass',0x385263,{metalness:.24,roughness:.27});
 const amber=paint('shop light',0xb78350,{emissive:0xffbd66,emissiveIntensity:.18});
 const red=paint('barrel tile ridges',0xbf7350),terra=paint('turret brick',0x9f5940),grout=paint('joints',0xc89575);
 const gold=paint('gold trim',0xbf995c,{metalness:.4}),green=paint('palm fronds',0x526a36);
 const water=paint('fountain basin',0x408888),bark=paint('palm bark',0x806449);
 const wall=paint('rounded corner plaster',0xcac9c0);
 const sin=Math.sin,cos=Math.cos,PI=Math.PI;
 const V=([u,v,h])=>at(point(u,v),h);
 const panel=(a,b,c,d,m)=>quad([a,b,c,d].map(V),m);
 const drum=(u,v,h,top,bottom,height,m,n=16)=>{
  const g=new T.CylinderGeometry(top,bottom,height,n);
  add(g,m,at(point(u,v),h),new T.Quaternion().setFromAxisAngle(new T.Vector3(0,1,0),yaw));
  g.dispose();
 };
 // Every facade uses the same left, up and outward coordinates, including
 // the angled coffee bay, the four curved bays and the roadside monument.
 function plane(u,v,nx=0,nz=-1){
  const t=[-nz,nx];
  const pos=(x,z=0)=>[u+x*t[0]+nx*z,v+x*t[1]+nz*z];
  const p=(x,y,z=0)=>[...pos(x,z),y];
  const draw=(vertices,m)=>panel(...vertices.map(args=>p(...args)),m);
  const block=(x,y,z,w,h,d,m)=>box(point(...pos(x,z)),y,w,h,d,m,yaw-Math.atan2(t[1],t[0]));
  const print=(x,y,z,w,h,s)=>art(...pos(x,z),y,w,h,s,t);
  const rect=(x,y,z,w,h,m)=>draw([[x+w/2,y-h/2,z],[x-w/2,y-h/2,z],[x-w/2,y+h/2,z],[x+w/2,y+h/2,z]],m);
  const course=(x,y,z,w,h,d,rise)=>{
   // S-shaped clay tiles over a dark shadow line, with capping courses
   // climbing the roof pitch. Both sides of the eave are closed.
   const l=x-w/2,r=x+w/2,high=y+rise;
   draw([[l,y,z],[r,y,z],[r,high,z-d],[l,high,z-d]],tile);
   for(const k of [l,r])draw([[k,y,z],[k,y,z-d],[k,high,z-d],[k,high,z-d]],red);
   block(x,y-h/2,z-.04,w,h,.16,red);
   block(x,y-h-.038,z-.08,w-.07,.074,.14,stone);
   const count=Math.round(w/.177);
   for(let j=0;j<count;j++){
    const a=l+(j+.5)*w/count;
    draw([[a-.059,y+.008,z],[a,y+.071,z],[a,high+.06,z-d],[a-.059,high+.009,z-d]],tileEdge);
    draw([[a,y+.071,z],[a+.057,y+.008,z],[a+.057,high+.009,z-d],[a,high+.06,z-d]],j%3?red:tile);
   }
   for(const f of [.33,.66])draw([[l,y+rise*f+.067,z-d*f],[r,y+rise*f+.067,z-d*f],
    [r,y+rise*f+.086,z-d*f-.046],[l,y+rise*f+.086,z-d*f-.046]],tile);
  };
  function arch(x,z,w,spring,rise,depth,top,{lip=.112,fill=stucco,inset=stone,key=true,n=14}={}){
   const r=w/2;
   const xy=(j,l=0)=>[x+(r+l)*cos(PI*j/n),spring+(rise+l)*sin(PI*j/n)];
   for(let j=0;j<n;j++){
    const a=xy(j),b=xy(j+1),c=xy(j,lip),d=xy(j+1,lip);
    draw([[...a,z],[...b,z],[...b,z-depth],[...a,z-depth]],inset);
    if(fill)draw([[...a,z],[...b,z],[b[0],top,z],[a[0],top,z]],fill);
    draw([[...a,z+.063],[...b,z+.063],[...d,z+.063],[...c,z+.063]],linen);
    draw([[...a,z],[...b,z],[...b,z+.063],[...a,z+.063]],ivory);
    draw([[...c,z],[...d,z],[...d,z+.063],[...c,z+.063]],stucco);
   }
   if(key)block(x,spring+rise+.038,z+.082,.216,.237,.097,linen);
  }
  function lampAt(x,y,z){
   block(x,y,z,.205,.385,.15,lamp);
   for(const a of [-1,1]){
    block(x+a*.108,y,z+.076,.026,.417,.048,bronze);
    block(x,y+a*.226,z,.29,.069,.225,bronze);
   }
   block(x,y+.345,z-.01,.075,.26,.085,bronze);
  }
  function brickwork(x,z,w,h,d){
   block(x,h/2,z-d*.5,w,h,d,brick);
   for(let j=1;j<h/.179;j++)rect(x,.179*j,z+.004,w,.014,grout);
   for(let j=0;j<6;j++)rect(x+(j-2.5)*w/6,h-.055,z+.007,.014,.13,terra);
   block(x,h+.012,z-d*.5,w+.104,.118,d+.082,linen);
   block(x,h-.107,z-d*.5,w+.086,.105,d+.061,terra);
  }
  function window(x,z,w,spring,rise,entry=false){
   const h=spring+rise,yy=entry?1.24:1.42;
   rect(x,h*.5,z,w,h,dark);
   // A slight reveal puts the shelves and gridded doors behind the real
   // arch. The entry's glass wall is recessed by the entire portico depth.
   historic(()=>{
    rect(x,h*.5,z+.012,w-.065,h-.055,amber);
    print(x,yy,z+.031,w-.09,entry?2.29:2.52,books);
   });
   modernOnly(()=>{
    rect(x,h*.5,z+.012,w-.063,h-.054,glass);
    rect(x,2.08,z+.016,w-.08,.091,metalBlue);
    for(let j=-1;j<=1;j++)rect(x+j*w/3,.78,z+.019,w*.28,.48,teal);
   });
   const divisions=entry?6:4;
   for(let i=0;i<=divisions;i++){
    const f=i/divisions*2-1,m=spring+rise*Math.sqrt(1-f*f);
    block(x+w*.5*f,m/2,z+.055,.048,m,.076,bronze);
   }
   for(const y of [.14,entry?2.54:2.24,spring])block(x,y,z+.075,w,.063,.069,bronze);
   for(const f of [.37,.69])block(x,spring+f*rise,z+.074,w*Math.sqrt(1-f*f),.052,.067,bronze);
   if(entry)for(const d of [-1,1]){
    block(x+d*.589,1.26,z+.112,1.166,2.47,.069,bronze);
    block(x+d*.589,1.27,z+.164,.998,2.24,.061,teal);
    for(const yy of [.28,1.23,2.33])block(x+d*.589,yy,z+.214,1.038,.072,.054,bronze);
    block(x+d*.176,1.21,z+.248,.047,.487,.056,gold);
   }
  }
  return {pos,p,draw,block,print,rect,course,arch,lampAt,brickwork,window};
 }
 const metalBlue=paint('blue transom',0x859799),woodShade=paint('pergola beams',0x73513b);

 // A continuous roof and rear wall seal the shell without filling the
 // arch reveals, turret corners or the diagonal opening to the cafe.
 // The east side is a short parking court in the space before FedEx.
 const pave=(pts,y,m)=>shape(pts.map(p=>point(...p)),[],y,m);
 pave([[-16.6,-16.58],[-10.81,-16.58],[-10.81,10.8],[-16.6,10.8]],.004,roof);
 for(const v of [-12.9,-10.23,-7.56,-4.89,-2.22,6.73,9.4])
  pave([[-16.28,v],[-11.36,v],[-11.36,v+.07],[-16.28,v+.07]],.012,plaster);
 pave([[10.8,-16.56],[16.68,-16.56],[16.73,10.8],[10.8,10.8]],.006,green);
 const baseOutline=[[-8.07,-4.58],[-3.98,-8.65],[6.28,-8.65],[8.64,-6.21],[8.64,9.75],[-8.07,9.75]];
 const core=baseOutline.map(p=>point(...p));
 shape(core,[],6.01,roof);
 shape(shopOutline.map(p=>point(...p)),[],.027,stone);
 for(const [i,a] of baseOutline.entries()){
  const b=baseOutline[(i+1)%baseOutline.length];
  panel([...a,0],[...b,0],[...b,6],[...a,6],stucco);
 }
 const north=plane(.32,10,0,1);
 north.block(0,3,0,17.36,6,.06,stucco);
 north.course(0,5.73,.12,17.52,.09,1.53,.68);
 north.block(1,1.2,.062,1.5,2.4,.08,frame);
 for(const a of [-1,1])north.block(5*a,2.67,.07,3.33,1.19,.088,teal);
 if(snowCaps)shape(core,[],6.025,snowCaps);
 function arcade(b,w,n,{low=false,logo=false,west=false}={}){
  const bay=w/n,top=low?4.72:5.76;
  b.block(0,(top+3.55)/2,-.298,w,top-3.55,.596,stucco);
  for(let i=0;i<n;i++){
   const x=(i-(n-1)/2)*bay,width=bay-.413;
   b.window(x,-.25,width+.06,2.54,.87);
   b.arch(x,.036,width,2.54,.867,.275,3.63);
   b.block(x,.137,.03,width+.16,.26,.207,stone);
  }
  for(let i=0;i<=n;i++){
   const x=(i-n/2)*bay;
   b.block(x,2.79,-.1,.419,1.76,.281,stucco);
   b.brickwork(x,.123,.441,2.37,.42);
   if(i%2===0||west)b.lampAt(x,2.24,.245);
  }
  // The lower arcade on the parking side has two rows of red tile.
  b.course(0,5.76,.242,w+.31,.132,1.43,.658);
  if(low){
   b.block(0,5.28,-.47,w,1.01,.56,plaster);
   b.course(0,4.57,.38,w+.23,.11,.91,.522);
  }
  if(logo){
   const a=west?0:-.92;
   historic(()=>{
    b.block(a,4.61,.068,6.16,1.53,.136,hunter);
    for(const y of [3.924,5.297])b.rect(a,y,.14,6.03,.027,gold);
    b.print(a,4.656,.181,5.94,5.94*60/290,title);
   });
   modernOnly(()=>b.print(a,4.61,.142,west?5.18:4.125,(west?5.18:4.125)/4,mark));
  }
 }
 const ventura=plane(-.2,-9),hayvenhurst=plane(9,1.51,1,0);
 arcade(ventura,7.98,3,{logo:true});
 arcade(hayvenhurst,10.56,4,{logo:true,west:true});
 // Small stepped tower at the north end of the Hayvenhurst wing.
 const northwest=plane(9,8.34,1,0);
 northwest.block(0,3.57,-1.64,3.32,7.14,3.3,stucco);
 northwest.window(0,.044,2.36,2.53,1.047);
 northwest.arch(0,.352,2.28,2.53,1.04,.34,4.04);
 for(const s of [-1,1])northwest.brickwork(s*1.39,.342,.51,2.62,.45);
 northwest.block(0,5.46,.048,2.33,1.41,.08,teal);
 for(let i=-2;i<=2;i++)northwest.block(i*.51,5.46,.112,.053,1.45,.039,bronze);
 northwest.course(0,7.12,.18,3.37,.1,2.42,.492);
 const parking=plane(eastPortal.u,eastPortal.v,-1,0);
 arcade(plane(-8.33,-2.97,-1,0),3.8,2,{low:true});
 arcade(plane(-8.33,7.52,-1,0),4.94,2);
 // View from the parking lot. The portico has a full-height front arch
 // plus two smaller open returns. The keystone and lanterns stand proud.
 const w=eastPortal.span;
 parking.window(0,-1.72,5.11,3.49,1.66,true);
 parking.block(0,6.96,-1.78,w,2.81,3.48,stucco);
 parking.block(0,5.42,-.867,w,.464,1.684,gray);
 const stuccoFront=finish=>{
  parking.arch(0,.02,4.14,3,2.084,1.464,5.63,{lip:.161,fill:finish,inset:soffit,n:22});
  parking.rect(0,6.714,.04,w,2.316,finish);
  for(const s of [-1,1])parking.rect(s*2.555,4.344,.042,.979,2.69,finish);
 };
 historic(()=>stuccoFront(rose));modernOnly(()=>stuccoFront(gray));
 for(const s of [-1,1]){
  parking.brickwork(s*2.555,.107,.97,2.994,.634);
  parking.lampAt(s*2.555,2.56,.298);
  const ret=plane(-9.036,eastPortal.v-s*w*.5,0,-s);
  ret.arch(0,0,1.343,2.68,.74,.438,5.59,{lip:.084,n:10});
  ret.block(0,4.74,-.27,1.9,1.7,.514,stucco);
  ret.block(-s*.764,1.49,-.235,.31,2.99,.47,brick);
 }
 for(const [y,d,a,m] of [[7.879,.145,6.24,linen],[8.026,.118,6.41,stone],[8.205,.11,6.58,linen]])
  parking.block(0,y,-1.54,a,d,3.52,m);
 parking.course(0,8.28,.244,6.5,.111,1.17,.182);
 for(let i=-11;i<=11;i++)parking.block(i*.268,8.107,.216,.133,.112,.101,ivory);
 historic(()=>{
  parking.print(0,6.92,.092,5.55,5.55*60/290,title);
  parking.print(1.974,5.507,.102,1.486,.634,cafe);
  parking.print(-1.954,5.507,.102,1.587,.659,music);
 });
 modernOnly(()=>parking.print(0,6.941,.139,5.646,5.646/5.9,pharmacy));
 // Open twin arches with a square return on each side, capped with tiles.
 const belfry=plane(-9.446,eastPortal.v,-1,0);
 belfry.block(0,8.663,-.72,2.72,.651,1.44,stucco);
 for(const x of [-1.14,0,1.14])belfry.block(x,9.53,-.716,.442,1.174,1.431,plaster);
 for(const x of [-.57,.57]){
  belfry.arch(x,0,.698,9.459,.402,1.43,10.104,{lip:.067,key:false,n:9});
  belfry.arch(x,-1.428,.698,9.459,.402,.015,10.104,{lip:.055,key:false,n:9});
 }
 belfry.block(0,10.099,-.71,2.93,.145,1.664,plaster);
 belfry.course(0,10.149,.16,2.987,.051,1.69,.269);
 // Southwest rotunda. Four arches on 43.5° centers sit under the little
 // iron sunbursts. The street lettering belongs on the flanking walls.
 const {u:cx,v:cz,r,eave,peak}=rotunda;
 const ring=(a,rad,h)=>[cx+cos(a)*rad,cz+sin(a)*rad,h];
 drum(cx,cz,2.075,3.038,3.038,4.15,dark,32);
 drum(cx,cz,6.02,r,r,4.12,wall,48);
 drum(cx,cz,8.026,3.84,3.735,.195,linen,48);
 drum(cx,cz,8.148,3.915,3.915,.097,terra,48);
 drum(cx,cz,(eave+peak)/2,.221,3.929,peak-eave,tile,48);
 drum(cx,cz,peak,.148,.251,.093,stone);
 for(let j=0;j<88;j++){
  const a=j*2*PI/88;
  panel(ring(a-.014,3.925,8.198),ring(a+.014,3.925,8.198),ring(a+.014,.263,9.425),ring(a-.014,.263,9.425),j%2?red:tileEdge);
 }
 const step=43.5*PI/180,first=-132*PI/180;
 const half=r*sin(step/2),rad=r*cos(step/2);
 for(let j=0;j<=4;j++){
  const a=first+j*step,[u,v]=ring(a,r,0);
  drum(u,v,1.28,.254,.307,2.56,brick);
  for(const [h,rr] of [[.116,.344],[2.438,.322],[2.563,.358]])drum(u,v,h,rr,rr,.092,linen,10);
  if(j===4)break;
  const b=a+step*.5,[x,z]=ring(b,rad,0);
  const bay=plane(x,z,cos(b),sin(b));
  bay.window(0,-.238,2*half-.293,2.55,1.16);
  bay.arch(0,0,2*half-.39,2.556,1.156,.264,4.125,{lip:.12,fill:wall,inset:stone});
  for(const s of [-1,1])bay.block(s*(half-.086),3.301,-.116,.194,1.598,.231,wall);
  // Spokes and split panes stand forward of the circular plaster drum.
  const d=r-rad;
  bay.block(0,6.89,d-.015,1.041,1.073,.112,stone);
  bay.rect(0,6.89,d+.055,.9,.94,teal);
  for(let i=0;i<4;i++){
   const q=(i*PI)/4,D=i%2?.645:.458;
   const bar=(s,t)=>[D*cos(q)*s-.022*t*sin(q),6.89+D*sin(q)*s+.022*t*cos(q),d+.064];
   bay.draw([bar(-1,1),bar(1,1),bar(1,-1),bar(-1,-1)],bronze);
  }
  for(const s of [-1,1]){
   bay.rect(.456*s,6.89,d+.063,.048,.981,bronze);
   bay.rect(0,6.89+.466*s,d+.063,.95,.047,bronze);
  }
 }
 // Diagonal coffee corner, stepped brick piers, slatted pergola and
 // little fountain, as seen from the south end of the actual arcade.
 const k=Math.SQRT1_2,shop=plane(-6.26,-6.93,-k,-k);
 shop.window(0,-.16,5.26,2.94,.8,true);
 shop.block(0,4.816,-.357,5.83,2.31,.697,stucco);
 shop.course(0,5.754,.233,5.93,.095,1.49,.65);
 for(const s of [-1,0,1]){
  shop.brickwork(s*2.52,1.577,.38,2.374,.402);
  shop.block(s*2.52,2.932,1.38,.37,1,.399,linen);
 }
 for(let i=-6;i<=6;i++)shop.block(i*.47,3.628,.907,.091,.192,2.03,woodShade);
 shop.block(0,3.416,1.63,6.033,.226,.263,stone);
 shop.block(0,3.833,1.596,6.13,.209,.278,linen);
 shop.print(0,4.078,1.795,5.79,.788,coffee);
 const smallTower=plane(-8.45,-4.36,-1,0);
 smallTower.block(0,5.273,-.773,2.03,3.83,1.538,stucco);
 smallTower.block(0,7.253,-.753,2.259,.237,1.732,linen);
 smallTower.course(0,7.321,.099,2.245,.043,.92,.128);
 // The oculus on the little tower looks toward the coffee shop.
 const disk=new T.CylinderGeometry(.589,.589,.135,32);
 disk.rotateZ(PI/2);
 add(disk,linen,at(point(-8.519,-4.36),5.771),new T.Quaternion().setFromAxisAngle(new T.Vector3(0,1,0),yaw));
 add(disk,teal,at(point(-8.563,-4.36),5.771),new T.Quaternion().setFromAxisAngle(new T.Vector3(0,1,0),yaw),new T.Vector3(1,.772,.772));
 disk.dispose();
 smallTower.print(0,5.771,.195,1.129,1.129,badge);
 const {u:fu,v:fv}=marketFountain;
 for(const [y,a,b,h,m] of [[.1,1.04,1.13,.2,stone],[.245,.94,1,.16,gray],[.364,.994,.971,.126,linen],[.414,.899,.899,.045,water],
  [.89,.142,.274,1.07,stone],[.893,.625,.285,.22,gray],[1.003,.644,.64,.067,stone],[1.35,.133,.181,.701,stone],[1.439,.444,.205,.16,gray],[1.546,.447,.446,.067,stone],[1.756,.085,.152,.156,bronze]])
  drum(fu,fv,y,a,b,h,m,10);
 const shrub=new T.IcosahedronGeometry(1,0);
 for(const [u,v,s] of [[12.32,-6.45,.69],[12.39,-7.69,.81],[12.38,-8.84,.88],[12.26,-10.04,.65],
  [9.88,-10.61,.75],[8.84,-10.49,.59],[9.68,-13.37,.61]]){
  add(shrub,green,at(point(u,v),.32),undefined,new T.Vector3(.87,s,.84));
 }
 const {u,v,angle}=monument,sign=plane(u,v,sin(angle),-cos(angle));
 for(let j=-3;j<=3;j++)add(shrub,hunter,at(point(...sign.pos(j*.828,.419)),.084),undefined,new T.Vector3(.701,.293,.635));
 shrub.dispose();
 sign.block(0,.42,0,5.26,.787,.53,stucco);
 sign.block(0,.16,0,5.41,.174,.69,stone);
 // Curved curb directory with the grocery anchor centered above the other two.
 const top=t=>.864+.19*(1-t*t)+.651*Math.exp(-6*t*t);
 for(let i=0;i<32;i++){
  const a=i/16-1,b=(i+1)/16-1,x=a*2.63,y=b*2.63,l=top(a),m=top(b);
  for(const z of [-.264,.264]){
   sign.draw([[x,.78,z],[y,.78,z],[y,m,z],[x,l,z]],linen);
   sign.draw([[x,l-.048,z*1.05],[y,m-.048,z*1.05],[y,m+.031,z*1.05],[x,l+.031,z*1.05]],tile);
  }
  sign.draw([[x,l,-.273],[x,l,.273],[y,m,.273],[y,m,-.273]],stone);
 }
 sign.print(0,1.11,.293,2.586,.65,grocery);
 sign.print(-1.57,.597,.302,1.89,.282,coffee);
 modernOnly(()=>sign.print(1.514,.597,.32,1.88,.347,pharmacy));
 historic(()=>{
  sign.block(1.51,.595,.277,2,.495,.036,hunter);
  sign.print(1.51,.61,.32,1.964,.439,title);
 });
 for(const [u,v,h] of marketPalms){
  drum(u,v,.144,.391,.418,.239,stone,12);
  drum(u,v,h/2,.108,.189,h,bark,9);
  drum(u,v,h-.477,.272,.165,.83,bronze,9);
  for(let i=0;i<22;i++){
   const a=i*2.4,L=.87+(i%4)*.334,tip=-1.08+.294*(i%7);
   const p=(d,y,w=0)=>[u+d*L*cos(a)+w*sin(a),v+d*L*sin(a)-w*cos(a),h+y];
   for(const s of [-1,1]){
    const a=p(.47,.476+.14*tip),b=p(.52,.391+.14*tip,s*.235);
    panel(p(0,-.271),a,b,p(.17,.119,s*.102),i%3?green:hunter);
    panel(a,p(1,tip),p(.72,.24+tip*.405,s*.178),b,i%3?green:hunter);
   }
  }
 }
}
