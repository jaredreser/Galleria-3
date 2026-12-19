import * as T from './vendor/three.module.min.js';
import {liftDeckEnd,RISE} from './plan.mjs';
import {liftPoint as point,liftYaw,liftBay,liftFace,liftHalfWidth,liftSill,earlyGuard,lateGuard,deskRadius,deskPivot,deskAngle} from './glass-lift-plan.mjs';

// A small straight-bond ceramic repeat. Colour varies by tile only, so a
// seam on a pier lines up with its neighbour on the long side of the shaft.
const pitch=RISE/20;
function ceramicMap(){
 const canvas=document.createElement('canvas');
 canvas.width=canvas.height=256;
 const g=canvas.getContext('2d');
 g.fillStyle='#756f69';g.fillRect(0,0,256,256);
 for(let j=0;j<4;j++)for(let i=0;i<8;i++){
  const x=i*32,y=j*64,value=187+(i*11+j*13+i*j*17)%15;
  const wash=g.createLinearGradient(x,0,x+32,0);
  for(const [t,n] of [[0,-38],[.071,17],[.16,3],[.75,0],[.93,-8],[1,-45]]){
   const v=value+n;wash.addColorStop(t,'rgb('+v+','+(v+1)+','+(v-4)+')');
  }
  g.fillStyle=wash;g.fillRect(x+1,y+1,30,62);
  g.fillStyle='#fff8e94d';g.fillRect(x+2,y+1,28,1.35);
  g.fillStyle='#362a2826';g.fillRect(x+1,y+61,30,1.7);
 }
 const map=new T.CanvasTexture(canvas);
 map.name='Upright ceramic courses';map.colorSpace=T.SRGBColorSpace;
 map.wrapS=map.wrapT=T.RepeatWrapping;map.anisotropy=4;return map;
}

// The narrow chrome returns reflect alternating bands of skylight, shopfront
// and railing. Keep the reflected shapes on the metal, clear of the glazing.
function mirrorMap(){
 const canvas=document.createElement('canvas');
 canvas.width=128;canvas.height=512;
 const g=canvas.getContext('2d'),sky=g.createLinearGradient(0,0,0,512);
 for(const [y,tone] of [[0,'#bfd1dc'],[.12,'#f6f8ef'],[.25,'#817a6b'],[.35,'#342e2d'],[.51,'#dce5ec'],[.66,'#595653'],[.84,'#343033'],[1,'#ddd4c5']])sky.addColorStop(y,tone);
 g.fillStyle=sky;g.fillRect(0,0,128,512);
 for(let i=0;i<3;i++){
  g.save();g.translate(0,82+i*158);g.transform(1,i%2?.18:-.15,0,1,0,0);
  for(const [y,h,color] of [[-34,25,'#59473b60'],[-13,12,'#1a1f24ad'],[-10,3,'#ebcf94aa'],[16,4,'#565b66'],[21,26,'#404850ad'],[48,7,'#252832bb'],[56,21,'#f3eee5cc'],[77,3,'#f7f5ef']]){
   g.fillStyle=color;g.fillRect(0,y,128,h);
  }
  for(let x=13;x<128;x+=38){
   g.fillStyle='#27333e';g.fillRect(x,16,4,34);
   g.fillStyle='#fcf8dd';g.fillRect(x,-4,8,3);
  }
  g.restore();
 }
 const light=g.createLinearGradient(0,0,128,0);
 for(const [t,color] of [[0,'#212633d0'],[.04,'#fffffff4'],[.09,'#ffffff23'],[.67,'#acbbc929'],[.93,'#eaf8ff9d'],[1,'#2527329a']])light.addColorStop(t,color);
 g.fillStyle=light;g.fillRect(0,0,128,512);
 const map=new T.CanvasTexture(canvas);
 map.name='Court reflected in mirror returns';map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;return map;
}

// One continuous reflection spans the bay. The light diagonals pick up
// the pitched skylight, while the reflection map follows the viewer.
function skylightGlass(){
 const c=document.createElement('canvas');c.width=384;c.height=192;
 const g=c.getContext('2d'),sky=g.createLinearGradient(0,0,0,192);
 for(const [p,tint] of [[0,'#9fb2c2'],[.39,'#9eb2c4'],[.63,'#829da6'],[.66,'#445057'],[.79,'#323f44'],[1,'#738486']])sky.addColorStop(p,tint);
 g.fillStyle=sky;g.fillRect(0,0,384,192);
 // The facets break the lines of the trusses at each vertical stile.
 for(const side of [-1,1]){
  g.save();g.translate(192,0);g.scale(side,1);
  function line(points,tone,w){
   g.lineWidth=w;g.strokeStyle=tone;g.beginPath();g.moveTo(...points[0]);
   for(const p of points.slice(1))g.lineTo(...p);g.stroke();
  }
  for(const path of [
   [[54,-3],[4,127]],[[64,6],[125,113]],[[63,67],[101,130]],[[15,134],[54,184]]
  ]){
   line(path,'#d9e1dab0',6);
   line(path,'#151c2ade',4);
  }
  line([[0,114],[64,147],[130,127],[192,148]],'#283339cb',18);
  line([[0,128],[64,161],[130,141],[192,162]],'#edebdee5',3);
  line([[0,132],[64,164],[130,144],[192,166]],'#808880ac',4);
  g.fillStyle='#11233170';g.fillRect(128,0,64,192);
  for(let x=0;x<128;x+=64){
   g.fillStyle='#e5ebe721';g.fillRect(x+3,0,2,192);
   g.fillStyle='#1d202630';g.fillRect(x+58,0,5,192);
  }
  g.restore();
 }
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.name='Bay glass • roof lines';return map;
}

function floorLens(){
 const c=document.createElement('canvas');c.width=256;c.height=64;
 const ink=c.getContext('2d'),map=new T.CanvasTexture(c);
 map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;map.name='Glass lift position lamps';
 const mat=new T.MeshBasicMaterial({map,toneMapped:false});mat.name='Glass lift floor indicator';
 let shown=-1;
 function show(height){
  const floor=Math.round(height/RISE);if(shown===floor)return;
  shown=floor;
  ink.fillStyle='#211a16';ink.fillRect(0,0,256,64);
  ink.textAlign='center';ink.textBaseline='middle';ink.font='bold 46px Arial';
  for(let i=0;i<3;i++){
   const x=12+i*79,lit=i===floor;
   ink.fillStyle='#544437';ink.fillRect(x,6,74,52);
   ink.fillStyle=lit?'#e6a550':'#36302b';ink.fillRect(x+2,8,70,48);
   ink.fillStyle=lit?'#fff4cb':'#938071';ink.fillText(String(i+1),x+37,34);
  }
  map.needsUpdate=true;
 }
 return {mat,show};
}

export function buildGlassLift({scene,add,at,box,beam,panel,cylinder,shape,quad,variant,emit,material,glassGuard,
 original,renovated,cream,rail,trim,black,glow,mirror,darkRail,guardBrass,tiles,reflections,soil,leaf,lilyBlade}){
 const ceramic=ceramicMap();
 const backing=material('Lift • hoistway panels',0xf1eee4,{roughness:.54,metalness:.18});
 const glaze={map:ceramic,roughness:.31,metalness:.07,envMap:reflections,envMapIntensity:.22,side:T.DoubleSide};
 const grey=material('Lift • pearl grey tile',0xe1e5ea,glaze);
 const ruby=material('Lift • oxblood course',0xd61433,{...glaze,roughness:.15,metalness:.21,envMapIntensity:.38});
 const enamel=material('Lift • red enamel reveal',0x931325,{metalness:.25,roughness:.21,envMap:reflections,envMapIntensity:.32});
 const white=material('Lift • porcelain cab',0xf5f2ed,{metalness:.15,roughness:.34,envMap:reflections,envMapIntensity:.33});
 const silver=material('Lift • satin doors',0xdddcd6,{metalness:.37,roughness:.32,envMap:reflections,envMapIntensity:.45});
 const smoke=material('Lift • observation glass',0xffffff,{map:skylightGlass(),transparent:true,opacity:.54,depthWrite:false,side:T.BackSide,roughness:.11,metalness:.28,envMap:reflections,envMapIntensity:.74});
 // A rider looks through much less reflected skylight from the inside.
 const clear=material('Lift • view from inside',0xc1d4df,{transparent:true,opacity:.13,depthWrite:false,roughness:.14,metalness:.08,envMap:reflections,envMapIntensity:.3});
 const dark=material('Lift • deep teal cab',0x225052,{roughness:.20,metalness:.4,envMap:reflections,envMapIntensity:.64});
 const metal=material('Lift • mirrored piers',0xffffff,{map:mirrorMap(),roughness:.11,metalness:.39,envMap:reflections,envMapIntensity:.82,side:T.DoubleSide});
 const limestone=material('Lift • limestone veneer',0xe1ceaf,{roughness:.41,metalness:.08});
 const shadow=material('Lift • warm soffit',0x644239,{roughness:.61,side:T.DoubleSide});
 const lens=floorLens(),lamp=new T.PlaneGeometry(1,1),axis=new T.Vector3(0,1,0);
 const yaw=theta=>new T.Quaternion().setFromAxisAngle(axis,liftYaw+theta);
 const P=([u,v],y)=>at(point(u,v),y);
 const B=(u,y,v,w,h,d,m,turn=0)=>box(point(u,v),y,w,h,d,m,liftYaw+turn);
 const C=(u,y,v,r,h,m)=>cylinder(point(u,v),y,r,h,m,true);
 const bar=(a,b,y,h,d,m)=>panel(point(...a),point(...b),y,h,d,m);
 const pipe=(a,y,b,by,r,m)=>beam(point(...a),y,point(...b),by,r,m);
 const cover=(p,y,m)=>shape(p.map(a=>point(...a)),[],y,m);
 function indicator(v,y,size){
  B(0,y,v-.014,size+.046,size*.25+.035,.026,black);
  add(lamp,lens.mat,P([0,v+.004],y),yaw(0),new T.Vector3(size,size*.25,1));
 }
 // A strip carries true-length UVs around rounded ends. Only the angle at
 // each tile joint needs geometry. Individual ceramic faces share one batch.
 function strip(path,lo,hi,mat,tiles=1,courses=1,start=0){
  const pos=[],uv=[],indices=[],n=path.length-1;
  for(const [i,p] of path.entries()){
   const u=(start+tiles*i/n)/(mat===metal||mat===smoke?1:8);
   pos.push(...P(p,lo).toArray(),...P(p,hi).toArray());uv.push(u,0,u,mat===metal||mat===smoke?1:courses/4);
   if(i){const j=2*i;indices.push(j-2,j,j+1,j-2,j+1,j-1)}
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(indices);
  g.computeVertexNormals();add(g,mat);if(mat===smoke)add(g,clear);g.dispose();
 }
 const arc=(u,v,r,from,to,n)=>Array.from({length:n+1},(_,i)=>{
  const a=from+(to-from)*i/n;return [u+r*Math.cos(a),v+r*Math.sin(a)];
 });
 const tile=(a,b,low,high,count)=>strip([a,b],low*pitch,high*pitch,grey,count,high-low);
 const top=2*RISE+13*pitch,cap=top+2.95*pitch;
 const cab=new T.Group();cab.name='Glass lift • moving car';scene.add(cab);
 const landing=new T.Group();landing.name='Glass lift • landing doors';scene.add(landing);
 const carTrim=[];
 function batch(parent,name,draw){
  const parts=new Map(),group=new T.Group();group.name=name;parent.add(group);
  variant(parts,draw);emit(parts,group,false);return group;
 }

 // The two glazed half-rounds run uninterrupted to the top. The red course
 // wraps only the exposed noses, level with each balcony, below the handrail.
 variant(original,()=>{
  for(const side of [-1,1]){
   const nose=arc(side*1.50,-.40,.425,Math.PI,2*Math.PI,12);
   for(let f=0;f<3;f++){
    const base=f*RISE;
    strip(nose,base,base+pitch,ruby,12,1);
    strip(nose,base+pitch,f===2?cap:base+RISE,grey,12,f===2?15:19);
   }
   const edge=side*1.925;
   const corner=arc(side*1.695,1.09,.230,side>0?0:Math.PI,Math.PI/2,3);
   strip([[edge,-.40],[edge,1.09]],0,top,grey,13,53);
   strip(corner,0,top,grey,3,53);
   strip([[edge,-.40],[edge,.29]],top,cap,grey,6,3);
   strip([[side*1.075,-.40],[side*1.075,.97]],0,cap,grey,12,56);
   // The inner rails stand proud of the grey so the reveal reads in shade.
   B(side*1.142,cap/2,-.49,.137,cap,.69,white);
   B(side*1.065,cap/2,-.284,.027,cap,.094,black);
   cover(nose,cap,grey);
   B(side*1.50,cap-.039,-.045,.85,.078,.71,cream);
   tile([side*.904,liftFace],[side*1.695,liftFace],0,53,7);
  }
  B(0,top+.375,.803,3.843,.75,1.038,cream);
  B(0,top+.008,1.321,3.56,.022,.012,darkRail);
  B(0,cap-.045,-.26,2.22,.09,1.092,white);
  B(0,top+.397,.275,2.12,.736,.037,backing);
  for(let f=0;f<3;f++){
   const row=f*20,y=f*RISE,high=f===2?53:row+20;
   // Three tile courses above a splayed, recessed head on the top landing.
   tile([-.904,liftFace],[.904,liftFace],row+10,high,16);
   for(const side of [-1,1]){
    tile([side*.904,liftFace],[side*.762,1.02],row,row+10,3);
    tile([side*.762,1.02],[side*.628,1.02],row,row+10,1);
    B(side*.622,y+1.137,.995,.106,2.274,.115,enamel);
    B(side*.558,y+1.104,1.001,.026,2.208,.065,black);
    B(side*.640,y+1.137,1.055,.009,2.27,.005,ruby);
   }
   tile([-.762,1.02],[.762,1.02],row+8.83,row+10,14);
   B(0,y+10*pitch-.02,1.17,1.814,.045,.317,shadow);
   B(0,y+2.251,1.005,1.349,.096,.114,enamel);
   B(0,y+2.186,.999,1.14,.037,.059,black);
   indicator(1.046,y+2.414,.414);
  }
 });
 variant(renovated,()=>{
  // The mirror returns are flat. On the landing face only, limestone and
  // dark reveals replace the original continuous grey tile.
  const h=cap-.08;
  for(const side of [-1,1]){
   const a=side*1.105,b=side*1.93;
   strip([[b,-.75],[a,-.75]],0,h,metal,1,1,0);
   strip([[b,.37],[b,-.75]],0,h,metal,-side,1,side>0?1:0);
   B(side*1.531,h/2,-.15,.79,h,1.19,mirror);
   for(const x of [a,b])B(x,h/2,-.751,.036,h,.045,mirror);
   for(let j=1;j<10;j++)B(side*1.517,j*h/10,-.757,.818,.012,.014,darkRail);
   B(side*1.317,h/2,1.185,1.217,h,.265,limestone);
   B(side*1.114,h/2,.117,.074,h,1.732,mirror);
   B(side*1.084,h/2,.096,.033,h,1.653,mirror);
   B(side*1.53,h/2,.744,.78,h,.644,limestone);
   for(let j=1;j<5;j++)B(side*(.71+j*.243),h/2,1.319,.008,h,.004,trim);
   B(side*.669,h/2,1.058,.124,h,.144,darkRail);
   B(side*.601,h/2,.997,.038,h,.12,mirror);
  }
  for(let f=0;f<3;f++){
   const y=f*RISE,block=(f===2?h-y:RISE)-2.265;
   B(0,y+2.265+block/2,1.18,1.419,block,.275,limestone);
   for(let k=0;k<5;k++){
    const cy=y+.069+k*.556;
    for(const side of [-1,1]){
     B(side*1.317,cy,liftFace,1.23,.065,.026,darkRail);
     B(side*1.929,cy,.862,.019,.065,.935,darkRail);
     B(side*.703,cy,1.212,.016,.065,.214,darkRail);
    }
   }
   B(0,y+2.293,1.202,1.433,.065,.258,darkRail);
   indicator(liftFace+.038,y+2.965,.41);
  }
  B(0,h,.271,3.866,.066,2.074,mirror);
  B(0,h-.011,1.312,3.866,.058,.052,darkRail);
  for(let f=0;f<3;f++){
   const low=f*RISE+2.25,high=f===2?h:(f+1)*RISE;
   B(0,(low+high)/2,.887,.016,high-low,.023,trim);
  }
 });
 // Shared inner wall, call plates and sills. The broad panel above each
 // header is visible in the open hoistway when the cab is on another floor.
 for(let f=0;f<3;f++){
  const y=f*RISE,h=f===2?cap-y:RISE;
  B(0,y+2.223+(h-2.223)/2,.951,2.17,h-2.223,.105,backing);
  B(0,y+h-.014,.893,2.17,.017,.014,trim);
  for(const side of [-1,1]){
   B(side*.992,y+h/2,.854,.033,h,.085,trim);
  }
  B(0,y+.014,.895,2.15,.027,.018,trim);
  B(0,y+2.232,.889,2.171,.034,.027,darkRail);
  for(const side of [-1,1]){
   B(side*.873,y+1.115,.955,.42,2.23,.111,backing);
   B(side*.688,y+1.115,.884,.018,2.23,.039,trim);
   B(side*1.046,y+h/2,.859,.043,h,.141,mirror);
  }
  B(0,y+.018,1.011,1.348,.037,.294,trim);
  for(const v of [.926,.966,1.009])B(0,y+.04,v,1.31,.007,.01,black);
  B(1.026,y+1.137,liftFace+.015,.112,.36,.035,trim);
  for(const direction of [-1,1]){
   if(f===0&&direction<0||f===2&&direction>0)continue;
   const by=y+1.137+direction*.061;
   B(1.026,by,liftFace+.036,.07,.069,.018,darkRail);
   for(const side of [-1,1])B(1.026+side*.011,by,liftFace+.05,.017,.011,.008,glow);
   B(1.026,by+direction*.01,liftFace+.05,.015,.014,.008,glow);
  }
 }
 const gates=[];
 for(const side of [-1,1])for(let f=0;f<3;f++){
  const y=RISE*f;
  const pair=batch(landing,'Level '+(f+1)+(side<0?' left':' right'),()=>{
   B(side*.332,y+1.117,.94,.663,2.215,.066,silver);
   B(side*.007,y+1.117,.94,.014,2.215,.075,darkRail);
   B(side*.625,y+1.117,.904,.018,2.215,.014,trim);
   B(side*.339,y+1.117,.904,.009,2.215,.008,trim);
  });
  gates.push({pair,side,y});
 }

 // Glazing, slim fascias and furniture travel with the car. The scenery stays
 // visible through the entire height of the four main panes.
 const perimeter=liftBay.map(p=>[...p]),inset=(p,n)=>[p[0]*n,p[1]*n];
 const inner=perimeter.map(p=>inset(p,.90));
 batch(cab,'Observation bay',()=>{
  cover(perimeter,-.425,shadow);
  cover(perimeter,.042,shadow);
  cover(inner,.047,black);
  cover(perimeter,2.90,backing);
  // Reverse the underside of the ceiling so it can be seen from the floor.
  for(let i=1;i<perimeter.length-1;i++)quad([P(perimeter[0],2.305),P(perimeter[i],2.305),P(perimeter[i+1],2.305)],cream);
  for(const side of [-1,1]){
   B(side*.856,1.334,.846,.375,3.113,.057,white);
   B(side*.692,1.27,.796,.041,2.54,.065,darkRail);
   B(side*.91,1.321,.798,.147,.61,.03,black);
   for(let i=0;i<3;i++){
    const h=1.193+i*.119;
    B(side*.91,h,.775,.086,.088,.021,trim);
    B(side*.91,h,.761,.046,.046,.012,glow);
   }
  }
  B(0,2.556,.832,2.074,.688,.069,trim);
  B(0,-.2,.829,2.09,.451,.074,shadow);
  B(0,.026,.79,1.371,.047,.17,silver);
  for(let i=0;i<4;i++)B(0,.055,.73+i*.036,1.39,.012,.014,trim);
  for(let i=0;i<perimeter.length-1;i++){
   const a=perimeter[i],b=perimeter[i+1],r=inner[i],t=inner[i+1];
   strip([a,b],.199,2.209,smoke,1/6,1,i/6);
   pipe(r,.976,t,.976,.031,trim);
   pipe(r,.976,a,.976,.018,trim);
   bar(a,b,.203,.033,.081,darkRail);
   bar(a,b,2.199,.035,.081,darkRail);
  }
  for(const [x,z] of [[-.72,.4],[0,.4],[.72,.4],[-.42,-.1],[.42,-.1],[-.53,-.61],[.53,-.61],[0,-.833]]){
   C(x,2.299,z,.074,.026,black);C(x,2.283,z,.048,.014,glow);
  }
  C(-.69,-.434,.05,.105,.027,black);C(.69,-.434,.05,.105,.027,black);
  B(0,-.467,0,.96,.09,.668,black);
  // Position lights inside are at the header, above the entry.
  B(0,2.259,.787,.449,.124,.028,black);
  add(lamp,lens.mat,P([0,.769],2.259),yaw(Math.PI),new T.Vector3(.393,.098,1));
 });
 for(const after of [false,true]){
  carTrim.push(batch(cab,after?'1993 • petrol and steel':'1981 • faceted ivory',()=>{
   const body=after?dark:white;
   for(let i=0;i<perimeter.length;i++){
    const a=perimeter[i],b=perimeter[i+1],r=inner[i];
    B(a[0],1.234,a[1],after?.054:.084,3.332,after?.054:.084,body);
    // Cover the joint at the outside mitre of each fascia.
    for(const [cy,h] of [[-.115,.627],[2.55,.708]])B(a[0],cy,a[1],.091,h,.091,body);
    if(!b)continue;
    const t=inner[i+1];
    bar(a,b,-.115,.627,.085,body);
    bar(a,b,2.55,.708,.085,body);
    bar(a,b,2.317,.012,.089,after?mirror:trim);
    if(!after){
     pipe(r,3.035,t,3.035,.016,rail);
     pipe(r,2.90,r,3.033,.014,rail);
    }else{
     bar(a,b,.32,.234,.056,dark);
     bar(a,b,2.122,.17,.052,dark);
     bar(a,b,-.41,.045,.091,mirror);
    }
   }
   if(!after)pipe(inner.at(-1),3.035,inner[0],3.035,.016,rail);
  }));
 }
 const doors=[-1,1].map(side=>batch(cab,side<0?'Left car door':'Right car door',()=>{
  B(side*.335,1.119,.778,.668,2.18,.038,silver);
  B(side*.011,1.119,.776,.021,2.18,.044,darkRail);
 }));
 // Telescoping hydraulic ram. The bottom stays at the pit while its head
 // follows the central mount on the polygonal underside.
 const ram=new T.Mesh(new T.CylinderGeometry(.106,.106,1,18),mirror);
 ram.name='Observation lift • ram';ram.position.copy(P([0,0],0));scene.add(ram);
 C(0,.016,0,.263,.022,black);C(0,.029,0,.176,.009,mirror);

 // The travelling flex is tied near the middle storey. With one end
 // moving, its return bend travels at half the speed of the car.
 const conduit=new T.Group();conduit.name='Lift • travelling cable';scene.add(conduit);
 const flexRadius=.275;
 const strand=new T.CylinderGeometry(.012,.012,1,6,1,true);
 const drop=new T.Mesh(strand,darkRail),tail=new T.Mesh(strand,darkRail);
 const bend=new T.Mesh(new T.TorusGeometry(flexRadius,.012,5,16,Math.PI),darkRail);
 bend.rotation.set(0,liftYaw,Math.PI,'YXZ');
 conduit.add(drop,tail,bend);
 const cableAt=(height)=>{
  const y=Math.max(.3,height/2-.13),mount=height-.398;
  conduit.visible=mount>y;
  drop.position.copy(P([-.931,.856],(y+RISE)/2));drop.scale.y=RISE-y;
  tail.position.copy(P([-.931+flexRadius*2,.856],(y+mount)/2));tail.scale.y=Math.max(.001,mount-y);
  bend.position.copy(P([-.931+flexRadius,.856],y));
 };

 // Carry the south balcony to the threshold. End each side at its own
 // intersection with the angled slab, leaving the two open ends accessible.
 for(let f=1;f<3;f++){
  const y=f*RISE;
  const end=u=>liftDeckEnd(f,u);
  const w=liftHalfWidth;
  const deck=[[-w,liftSill],[w,liftSill]];
  for(let i=0;i<=16;i++){
   const u=w-i*w/8;
   deck.push([u,end(u)+.17]);
  }
  cover(deck,y+.017,tiles);
  for(let i=1;i<deck.length-1;i++)quad([P(deck[0],y-.32),P(deck[i],y-.32),P(deck[i+1],y-.32)],cream);
  for(const side of [-1,1]){
   const u=side*w,far=end(u);
   const a=[u,liftFace],b=[u,far];
   bar([u,liftSill],b,y-.153,.336,.072,cream);
   variant(original,()=>{
    const n=Math.ceil((far-liftFace)/1.28);
    const railU=u-side*.07;
    for(let i=0;i<=n;i++){
     const p=liftFace+(far-liftFace)*i/n;
     pipe([railU,p],y+.042,[railU,p],y+.958,.025,rail);
     pipe([railU,p],y+.958,[u-side*.16,p],y+1.064,.026,rail);
    }
    for(const h of [.222,.431,.641,.85,1.067]){
     const x=h>1?u-side*.16:railU;
     pipe([x,liftFace],y+h,[x,far],y+h,h>1?.043:.019,rail);
    }
    // The pale pavers turn up at the toe of the railing.
    const nTiles=Math.ceil((far-liftFace)/.18);
    for(let j=0;j<nTiles;j++){
     const z=liftFace+(far-liftFace)*j/nTiles,d=(far-liftFace)/nTiles-.006;
     const start=u-side*.32,outer=u-side*.006;
     bar([start,z+d/2],[outer,z+d/2],y+.038,.032,d,cream);
     bar([outer,z+d/2],[u+side*.012,z+d/2],y+.074,.105,d,cream);
    }
   });
   variant(renovated,()=>{
    glassGuard(point(...a),point(...b),y);
    const n=Math.ceil((far-liftFace)/1.42);
    for(let i=0;i<=n;i++){
     const v=liftFace+(far-liftFace)*i/n;
     B(u,y+.539,v,.044,.978,.045,darkRail);
    }
    bar(a,b,y+.056,.081,.184,darkRail);
   });
  }
 }
 // The pit guard folds around the bay. Pots sit outside the white pipes in
 // the early photograph. The later concierge counter overlaps the front rail.
 variant(original,()=>{
  for(let i=0;i<earlyGuard.length-1;i++){
   const a=earlyGuard[i],b=earlyGuard[i+1];
   for(const h of [.19,.414,.638,.862,1.08])pipe(a,h,b,h,h>1?.038:.018,rail);
   pipe(a,.012,a,1.08,.023,rail);
   if(i===2)pipe([0,-1.64],.012,[0,-1.64],1.08,.023,rail);
   if(i===4)pipe(b,.012,b,1.08,.023,rail);
  }
  for(const [index,[u,v]] of [[-1.71,-1.778],[-1.117,-1.945],[1.181,-1.91],[1.766,-1.75]].entries()){
   const h=.369+(index%2)*.092;
   C(u,h*.5,v,.214,h,cream);C(u,h,v,.221,.042,white);C(u,h+.026,v,.187,.011,soil);
   for(let i=0;i<14;i++){
    const turn=2.4*i+index,r=.087*(i%3)*.47,len=.22+(i%6)*.052;
    add(lilyBlade,leaf[i%leaf.length],P([u+Math.cos(turn)*r,v-Math.sin(turn)*r],h+.034),yaw(turn),
     new T.Vector3(len,.23+.041*(i%7),len));
   }
  }
 });
 variant(renovated,()=>{
  // The remodel widened the glass rail around a dark inset. Two angled
  // wings meet the curved pink counter, clear of the hydraulic mount.
  const desk=material('Lift • rose information counter',0xe6aabd,{roughness:.26});
  const ivory=material('Lift • curved fascia',0xe9dbd2,{roughness:.39});
  const skirt=material('Lift • stone pit surround',0x183532,{roughness:.28,envMap:reflections});
  cover(lateGuard,.012,skirt);
  for(let i=0;i<lateGuard.length-1;i++){
   const a=lateGuard[i],b=lateGuard[i+1];
   if(i!==2)glassGuard(point(...a),point(...b),.015);
   bar(a,b,.064,.115,.145,darkRail);
   B(a[0],.535,a[1],.056,.99,.049,darkRail);
   if(i===4)B(b[0],.535,b[1],.056,.99,.049,darkRail);
  }
  const curve=(angle,r)=>[r*Math.sin(angle),deskPivot-r*Math.cos(angle)];
  // Each sector shares its two ends with its neighbours, including on the
  // underside of the lip. No overlapping boxes or gaps between the panels.
  function arcPanel(radius,depth,lo,hi,m){
   const edge=(theta,side,y)=>P(curve(theta,radius+side*depth/2),y);
   for(let i=0;i<24;i++){
    const a=(i-12)*deskAngle/12,b=(i-11)*deskAngle/12;
    const p=[edge(a,1,lo),edge(a,1,hi),edge(a,-1,hi),edge(a,-1,lo)];
    const q=[edge(b,1,lo),edge(b,1,hi),edge(b,-1,hi),edge(b,-1,lo)];
    for(let j=0;j<4;j++)quad([p[j],p[(j+1)%4],q[(j+1)%4],q[j]],m);
    if(i===0)quad([...p].reverse(),m);
    if(i===23)quad(q,m);
   }
  }
  arcPanel(deskRadius-.045,.151,.013,.153,darkRail);
  arcPanel(deskRadius,.137,.149,1.115,ivory);
  for(const y of [.343,.617,.891])arcPanel(deskRadius+.068,.016,y,y+.016,trim);
  arcPanel(deskRadius-.054,.434,1.111,1.19,desk);
  for(const theta of [-.721,.704]){
   const [x,z]=curve(theta,deskRadius-.052),turn=-theta;
   B(x,1.279,z,.286,.175,.154,darkRail,turn);
   for(let i=-1;i<2;i++){
    B(x+i*.071*Math.cos(theta),1.413-Math.abs(i)*.034,z+i*.071*Math.sin(theta),
     .071,.204,.058,[cream,dark,desk][i+1],turn);
   }
  }
  const [x,v]=curve(.24,deskRadius-.071);
  B(x,1.236,v,.251,.089,.192,black,-.24);
  B(x,1.297,v+.022,.291,.052,.062,darkRail,-.24);
  for(let k=-1;k<=1;k++)B(x+k*.053,1.288,v-.041,.039,.013,.021,trim,-.24);
  for(let k=0;k<3;k++)B(-.45+.023*k,1.198+k*.016,v,.23,.016,.139,k===2?white:dark,.086*k);
 });
 // The outer door pair stays at its own landing. Off-floor doors never
 // part when the car passes the middle level on a through ride.
 function slide(group,amount){
  group.position.x=amount*Math.cos(liftYaw);group.position.z=-amount*Math.sin(liftYaw);
 }
 function moveCabin(height,fraction=1){
  cab.position.y=height;lens.show(height);cableAt(height);
  const gap=Math.max(0,Math.min(1,fraction));
  const travel=.668*gap*gap*(3-2*gap);
  for(const {pair,y,side} of gates)slide(pair,Math.abs(y-height)<.001?side*travel:0);
  slide(doors[0],-travel);slide(doors[1],travel);
  const length=Math.max(.001,height-.51);
  ram.visible=length>.024;ram.position.y=length*.5;ram.scale.y=length;
 }
 function setFinish(after){
  carTrim[0].visible=!after;carTrim[1].visible=!!after;
  backing.color.set(after?0x9ca6b4:0xf0eee8);
  silver.color.set(after?0x8994a0:0xdddcd6);
  smoke.color.set(after?0x5d9d91:0xfcfdff);smoke.opacity=after?.63:.55;
  clear.color.set(after?0x71aba6:0xc1d4df);clear.opacity=after?.21:.13;
 }
 // Both ground-level reference views have the car on the middle storey.
 lamp.dispose();moveCabin(RISE);
 return {moveCabin,setFinish};
}
