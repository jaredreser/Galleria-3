import * as T from './vendor/three.module.min.js';
import {paintAnchorStoreSign} from './anchor-store-signs.mjs';
import {paintCanvas} from './mobile-graphics.mjs';
import {cacheStaticTransform} from './static-transform.mjs';
import {departments,salesFloors} from './robinsons-sales-plan.mjs';

// Three illustrated department cards and a gift-box print. The type uses the
// store's original mark. These are new illustrations, not surviving ads.
function campaign(g,i){
 const bg=['#4e1e30','#15625a','#244670','#8d343e'][i],paper='#fff1d1',gold='#e6b466';
 function oval(x,y,w,h,c,a=0){
  g.save();g.translate(x,y);g.rotate(a);g.scale(w,h);g.fillStyle=c;
  g.beginPath();g.arc(0,0,1,0,Math.PI*2);g.fill();g.restore();
 }
 function path(c,...points){
  g.fillStyle=c;g.beginPath();g.moveTo(...points[0]);
  for(const p of points.slice(1))g.lineTo(...p);
  g.closePath();g.fill();
 }
 function stripe(x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h)}
 const plum='#422032',peach='#ed9e87',red='#d83e51',aqua='#56c4bb';
 stripe(0,0,256,512,bg);
 for(const t of [10,15]){g.lineWidth=1;g.strokeStyle=gold;g.strokeRect(t,t,256-t*2,512-t*2)}
 g.save();g.translate(25,38);
 paintAnchorStoreSign(g,206,43,'robinsons',{aspect:206/43,background:bg,ink:paper});g.restore();
 g.beginPath();g.rect(25,105,206,275);g.clip();
 stripe(25,105,206,275,i===3?gold:peach);
 if(i===0){ // Cut crystal and the atomizer bulb.
  oval(108,197,117,105,'#fdd1a1');
  path(plum,[25,331],[231,252],[231,380],[25,380]);
  oval(122,334,77,12,bg);oval(118,285,54,52,gold);
  oval(118,287,45,45,'#ce5a34');oval(118,277,39,34,'#ed8945');
  stripe(91,268,54,39,paper);stripe(96,282,44,2,plum);stripe(103,290,30,1,plum);
  for(const y of [201,209,217,225,233])stripe(102,y,32,6,bg);
  stripe(112,187,53,8,gold);oval(118,189,20,12,paper);
  g.strokeStyle=plum;g.lineWidth=6;g.beginPath();g.moveTo(158,191);g.bezierCurveTo(219,178,212,203,201,226);g.stroke();
  oval(196,247,17,30,bg,.3);
  path(paper,[57,170],[63,204],[83,210],[63,216],[57,249],[52,216],[32,210],[52,204]);
 }else if(i===1){ // Hat, scarf and sweeping lapels.
  oval(134,248,164,161,'#f2c2a2');
  path(plum,[22,382],[27,321],[98,284],[89,221],[85,175],[161,145],[196,184],[180,265],[157,282],[231,316],[232,382]);
  path(paper,[112,228],[167,205],[171,226],[181,242],[170,245],[163,264],[138,268],[144,299],[99,316]);
  path(red,[149,251],[168,250],[162,256]);
  oval(120,180,60,46,bg,-.27);oval(111,216,117,24,plum,-.27);
  oval(96,229,7,12,gold);
  path(aqua,[65,275],[155,302],[106,325],[37,343]);
  path(red,[107,315],[223,290],[156,330],[175,385],[152,383]);
  path(paper,[61,308],[103,332],[106,380],[92,402]);
 }else if(i===2){
  stripe(25,105,206,275,aqua);
  for(const [x,y] of [[34,213],[196,147],[197,317],[35,350]]){
   oval(x+26,y,33,12,paper);oval(x+24,y-9,14,15,paper);oval(x+8,y,18,10,paper);
  }
  path(plum,[70,228],[119,287],[138,287],[192,228],[146,297],[112,297]);
  oval(131,207,67,77,red);oval(131,207,44,77,gold);oval(131,207,22,77,red);
  stripe(113,290,36,27,plum);stripe(110,292,42,7,gold);
 }else{
  path(red,[25,116],[231,201],[231,381],[25,381]);
  for(const [x,y,w,c] of [[55,264,139,plum],[68,210,113,aqua]]){
   stripe(x,y,w,54,c);stripe(x-5,y,w+10,11,paper);stripe(115,y,22,54,red);
  }
  for(const s of [-1,1]){
   oval(125+s*20,190,35,16,red,-s*.68);oval(125+s*22,187,23,7,gold,-s*.68);
  }
 }
}

// A single sheet supplies the inset brass signs, little sale cards and
// department names on the windows. The type is sized for
// eye-level reading from the central aisle.
function departmentArt(){
 const sheet=paintCanvas(1024,1024,g=>{
  const ink=['#482331','#104544','#254269'],light=['#f4d1ae','#ebd6ab','#f6d992'];
  const names=[...departments.flat(),'Gift Wrap','Customer Service','New Arrivals','Sale'];
  for(let i=0;i<names.length;i++){
   const f=Math.min(2,i>>2),x=i%2*512,y=(i>>1)*64;
   const bg=i===15?'#aa2436':i>=12?'#462633':ink[f];
   g.fillStyle=bg;g.fillRect(x,y,512,64);
   g.fillStyle=light[f];g.fillRect(x+5,y+4,502,1);g.fillRect(x+5,y+58,502,1);
   g.textAlign='center';g.textBaseline='middle';
   g.font=i===15?'bold italic 49px Georgia, serif':'italic 44px Georgia, serif';
   g.fillStyle='#fff3d2';g.fillText(names[i],x+256,y+34,437);
   for(const end of [-1,1]){
    g.save();g.translate(x+256+end*230,y+32);g.rotate(Math.PI/4);g.fillStyle=light[f];
    g.fillRect(-4,-4,8,8);g.restore();
   }
  }
  const lines=['Fragrance','The Collection','Young World','Fine Gifts'];
  for(let i=0;i<4;i++){
   g.save();g.translate(i*256,512);g.save();campaign(g,i);g.restore();
   g.font='italic 29px Georgia, serif';g.fillStyle='#fff1d1';g.fillText(lines[i],128,430,205);
   g.font='16px Arial, sans-serif';g.fillText('SHERMAN OAKS',128,465,170);
   g.restore();
  }
 });
 const map=new T.CanvasTexture(sheet);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;map.name='Robinson’s • department lettering';
 const ink=new T.MeshBasicMaterial({map,toneMapped:false});ink.name='Robinson’s • signs';
 const cards=Array.from({length:20},(_,i)=>{
  const item=new T.PlaneGeometry(),uv=item.attributes.uv;
  const [x,y,w,h]=i<16?[512*(i%2),64*(i>>1),512,64]:[(i-16)*256,512,256,512];
  for(let k=0;k<uv.count;k++)uv.setXY(k,(x+2+(w-4)*uv.getX(k))/1024,1-(y+2+(h-4)*(1-uv.getY(k)))/1024);
  return item;
 });
 return {cards,ink};
}

export function buildRobinsonsSales({scene,at,add:merge,material,variant,emit,combinePaints,glow,cream,brass,wood,black,whiteGlass,SCALE,RISE}){
 const {cards,ink}=departmentArt();
 const paint=(label,color)=>material('Robinson’s • '+label,color);
 const wine=paint('claret',0x642a40),moss=paint('bottle green',0x185149);
 const navy=paint('navy',0x283958),blush=paint('dusty rose',0xda9990),oat=paint('oatmeal',0xe3d4bd);
 const pine=paint('sage',0x71a19a),indigo=paint('cornflower',0x477ab6),coral=paint('vermillion',0xc33340);
 const butter=paint('buttercup',0xeba942),pink=paint('fuchsia',0xd4527c),fawn=paint('saddle',0xb87841);
 const cherry=paint('cherry veneer',0x643526),umber=paint('ebony',0x342126),linen=paint('linen',0xf8efd9);
 const rug=paint('peach carpet',0xc79585),teal=paint('wool carpet',0x386666),slate=paint('petrol carpet',0x4a5774);
 const floorColor=[wine,moss,navy],velour=[rug,teal,slate],accent=[blush,pine,butter];
 const garments=[
  [fawn,umber,wine,moss,blush,cream,navy],
  [wine,coral,blush,moss,pine,navy,linen],
  [indigo,coral,butter,pine,pink,linen,navy]
 ];
 const axis=new T.Vector3(0,1,0);
 const ball=new T.SphereGeometry(1,8,5),can=new T.CylinderGeometry(1,1,1,10);
 const pole=new T.CylinderGeometry(1,1,1,6,1,true);
 const soft=new T.CylinderGeometry(.85,1,1,8);
 const handle=new T.TorusGeometry(1,.118,4,8,Math.PI);
 const shapes=[ball,...cards];
 const angle=yaw=>new T.Quaternion().setFromAxisAngle(axis,yaw);
 const vec=(x,y,z)=>new T.Vector3(x,y,z);

 // Tapered sections give the garments a real back and hem. The same
 // lightweight pattern fits a brass dress form or hangs flat on a rail.
 function profile(rows){
  const data=[],index=[];
  for(const [j,[y,x,d]] of rows.entries()){
   for(const [xx,zz] of [[-x,-d],[-x,d],[x,d],[x,-d]])data.push(xx,y,zz);
   if(j)for(let k=0;k<4;k++){
    const a=4*(j-1)+k,b=4*(j-1)+(k+1)%4;
    index.push(a,b,a+4,b,b+4,a+4);
   }
  }
  const end=rows.length*4-4;index.push(0,2,1,2,0,3,end,end+1,end+2,end,end+2,end+3);
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(data,3));
  geo.setIndex(index);geo.computeVertexNormals();shapes.push(geo);return geo;
 }
 const jacket=profile([[0,.211,.07],[.342,.185,.087],[.55,.252,.102],[.65,.071,.072]]);
 const frock=profile([[0,.327,.223],[.43,.223,.169],[.655,.152,.101],[.899,.227,.145],[1.03,.216,.105],[1.1,.085,.08]]);
 const bag=profile([[0,.193,.081],[.215,.161,.064],[.252,.161,.064]]);
 const sleeve=profile([[0,.061,.061],[.405,.08,.086]]);

 // Reuse the small shapes on the shelves and racks. Keep lettering, glass,
 // luminaires and one-off modelling in the existing material batches.
 const cube=new T.BoxGeometry(),repeated=new Set([cube,can,pole,soft,handle,bag,jacket,sleeve]);
 const paintFinish=new T.MeshStandardMaterial({roughness:.74,metalness:.035});
 paintFinish.name='Robinson’s • merchandise';
 const copies=new Map();
 function add(g,m,p,q,s){
  if(!repeated.has(g)||m===glow||m===whiteGlass)return merge(g,m,p,q,s);
  const finish=m===brass?brass:paintFinish;
  let group=copies.get(g);
  if(!group)copies.set(g,group=new Map());
  if(!group.has(finish))group.set(finish,[]);
  group.get(finish).push({matrix:new T.Matrix4().compose(p,q,s),color:m.color});
 }
 function box(p,y,w,h,d,m,turn=0){add(cube,m,at(p,y),angle(turn),vec(w,h,d))}
 function fixtures(parent){
  for(const [g,finishes] of copies)for(const [finish,items] of finishes){
   const part=new T.InstancedMesh(g,finish,items.length);
   for(let i=0;i<items.length;i++){
    part.setMatrixAt(i,items[i].matrix);
    if(finish===paintFinish)part.setColorAt(i,items[i].color);
   }
   part.computeBoundingBox();part.computeBoundingSphere();part.receiveShadow=true;
   parent.add(cacheStaticTransform(part));
  }
  copies.clear();
 }

 function piece({p,f,yaw=0,w,d,dept=0,type}){
  const base=f*RISE,c=Math.cos(yaw),s=Math.sin(yaw),tone=floorColor[f];
  const color=garments[f],size=f===2?.77:1,ceiling=p[1]>425?4.405:4.76;
  const pos=(x,z)=>[p[0]+(x*c+z*s)/SCALE,p[1]+(z*c-x*s)/SCALE];
  const b=(x,y,z,width,height,depth,m,turn=0)=>box(pos(x,z),base+y,width,height,depth,m,yaw+turn);
  const part=(geo,x,y,z,w,h,d,m,turn=0)=>add(geo,m,at(pos(x,z),base+y),angle(yaw+turn),vec(w,h,d));
  const rod=(x,z,low,high,r,m=brass)=>part(pole,x,(low+high)/2,z,r,high-low,r,m);
  const disc=(x,y,z,r,h,m)=>part(can,x,y,z,r,h,r,m);
  const globe=(x,y,z,r,m)=>part(ball,x,y,z,r,r,r,m);
  const label=(i,x,y,z,width,turn=0)=>part(cards[i],x,y,z,width,width*.132,1,ink,turn);
  const col=i=>color[(i+Math.round(p[0]/13)+dept*2)%color.length];
  const header=(i,x,y,z,width)=>{
   b(x,y,z,width+.091,width*.132+.078,.092,brass);
   label(i,x,y,z+.048,width);label(i,x,y,z-.048,width,Math.PI);
  };
  function rugBase(width,depth,m=velour[f]){
   b(0,.02,0,width+.13,.015,depth+.13,brass);
   b(0,.031,0,width,.011,depth,m);
  }
  function purse(x,y,z,m,k=1){
   part(bag,x,y,z,k,k,k,m);
   part(handle,x,y+.25*k,z,.116*k,.131*k,.083*k,fawn);
   b(x,y+.192*k,z+.072*k,.319*k,.085*k,.022*k,m);
   b(x,y+.151*k,z+.088*k,.055*k,.033*k,.016*k,brass);
  }
  function dress(x,y,z,m,k=1,hat=false){
   disc(x,y+.027,z,.23*k,.047,brass);
   rod(x,z,y+.05,y+.685*k,.017);
   const hem=y+.372*k;
   part(frock,x,hem,z,k,k,k,m);
   b(x,hem+.66*k,z,.321*k,.054*k,.232*k,umber);
   b(x,hem+.66*k,z+.128*k,.067*k,.049*k,.025*k,brass);
   disc(x,hem+1.132*k,z,.08*k,.098*k,oat);
   if(hat){
    disc(x,hem+1.215*k,z,.239*k,.046*k,fawn);
    disc(x,hem+1.279*k,z,.129*k,.102*k,fawn);
    disc(x,hem+1.254*k,z,.132*k,.047*k,wine);
   }else globe(x,hem+1.197*k,z,.042*k,brass);
   for(const side of [-1,1]){
    const rotation=angle(yaw).multiply(new T.Quaternion().setFromAxisAngle(vec(0,0,1),side*.34));
    add(sleeve,m,at(pos(x+side*.364*k,z),base+hem+.57*k),rotation,vec(1.08*k,1.01*k,1.06*k));
   }
  }

  function folded(x,y,z,index,layers=3){
   for(let i=0;i<layers;i++){
    const m=col(i+index);
    b(x+.013*(i%2),y+.042+.079*i,z,.444,.071,.34,m);
    b(x-.115,y+.043+.079*i,z+.174,.068,.032,.009,cream);
   }
   b(x,y+layers*.079+.004,z-.104,.151,.018,.121,linen);
  }
  function shoe(x,y,z,m){
   part(soft,x,y+.054,z-.026,.202,.076,.092,m);
   b(x-.094,y+.114,z-.026,.159,.09,.142,m);
   b(x-.11,y+.164,z-.026,.115,.014,.094,oat);
   b(x,y+.018,z-.026,.324,.031,.133,umber);
  }
  function parcel(x,y,z,k,m){
   const a=.342*k,h=.238*k,t=.285*k;
   b(x,y+h/2,z,a,h,t,m);b(x,y+h,z,a+.015,.054,t+.015,linen);
   b(x,y+h/2+.014,z,.046,h+.04,t+.023,brass);
   b(x,y+h+.031,z,a+.015,.012,.046,brass);
  }
  function toy(x,y,z,k,m,style=0){
   if(style===1){ // A ring stacker on a natural wood spindle.
    disc(x,y+.025*k,z,.164*k,.05*k,fawn);
    rod(x,z,y+.034*k,y+.383*k,.023*k,oat);
    for(let j=0;j<4;j++)disc(x,y+(.084+.074*j)*k,z,(.165-.024*j)*k,.066*k,[coral,butter,pine,indigo][j]);
    globe(x,y+.398*k,z,.056*k,coral);
    return;
   }
   if(style===2){ // Twin-wing airplane with a brass propeller.
    part(soft,x,y+.163*k,z,.219*k,.132*k,.076*k,m);
    b(x-.175*k,y+.26*k,z,.094*k,.12*k,.031*k,coral);
    b(x-.148*k,y+.204*k,z,.098*k,.026*k,.21*k,m);
    for(const t of [.107,.274])b(x+.036*k,y+t*k,z,.147*k,.025*k,.48*k,butter);
    for(const side of [-1,1])rod(x+.049*k,z+.16*side*k,y+.11*k,y+.27*k,.012*k,umber);
    b(x+.217*k,y+.162*k,z,.023*k,.235*k,.048*k,brass);
    b(x,y+.05*k,z,.333*k,.084*k,.142*k,linen);
    return;
   }
   const wheel=black;
   b(x,y+.112*k,z,.449*k,.112*k,.224*k,m);
   b(x-.076*k,y+.23*k,z,.235*k,.129*k,.207*k,m);
   b(x-.076*k,y+.234*k,z+.106*k,.171*k,.09*k,.021*k,navy);
   for(const side of [-1,1])for(const t of [-1,1]){
    const q=angle(yaw).multiply(new T.Quaternion().setFromAxisAngle(vec(1,0,0),Math.PI/2));
    add(can,wheel,at(pos(x+t*.138*k,z+side*.11*k),base+y+.063*k),q,vec(.069*k,.04*k,.069*k));
   }
  }
  function bottles(x,y,z,i){
   const h=.215+.065*(i%3);
   part(soft,x,y+h/2,z,.074,h,.055,i%2?blush:butter);
   disc(x,y+h+.024,z,.044,.061,i%2?brass:moss);
   b(x,y+h*.47,z+.058,.081,.062,.008,linen);
   b(x+.145,y+.147,z-.03,.11,.294,.136,col(i));
   b(x+.145,y+.163,z+.042,.114,.085,.014,brass);
  }
  function goods(x,y,z,i){
   if(f===1&&dept===2)return shoe(x,y,z,col(i));
   if(f===1&&dept===0&&i%3===0)return purse(x,y,z,col(i+3),1.02);
   if(f===1&&dept===3&&i%2)return parcel(x,y,z,1.2,col(i));
   if(f===1||f===2&&dept===1)return folded(x,y,z,i,2+i%3);
   if(f===2&&dept===2)return toy(x,y,z,.97,col(i),i%3);
   if(f===0&&dept===2&&i%3===0)return parcel(x,y,z,.973,col(i));
   if(f===0&&dept===2)return bottles(x,y,z,i);
   if(dept===3)return parcel(x,y,z,1.04+i%2*.36,col(i));
   if(f===2){
    if(i%3===1)return toy(x,y,z,1,col(i),1);
    b(x,y+.177,z,.347,.354,.339,col(i));
    b(x,y+.175,z+.172,.288,.301,.016,oat);
    part(ball,x,y+.175,z+.18,.089,.093,.017,col(i+2));return;
   }
   if(dept===1&&i%2){
    disc(x,y+.098,z,.187,.191,col(i));
    disc(x,y+.20,z,.20,.056,linen);
    disc(x,y+.174,z,.19,.046,brass);
   }else purse(x,y,z,col(i),.96+.15*(i%2));
  }
  function canopy(height){
   for(const side of [-1,1])rod(side*(w/2-.19),0,height,ceiling,.014);
   b(0,height,0,w+.08,.118,d+.14,cherry);
   b(0,height-.07,0,w-.11,.025,d-.05,glow);
   b(0,height+.078,0,w+.12,.043,d+.18,brass);
  }
  if(type==='column'){
   const r=w*.47;
   disc(0,ceiling/2,0,r,ceiling,linen);disc(0,.131,0,r+.028,.26,cherry);
   for(const y of [.29,2.99,3.12,ceiling-.39])disc(0,y,0,r+.035,.048,brass);
   disc(0,ceiling-.177,0,r+.11,.286,oat);
   disc(0,ceiling-.03,0,r+.27,.066,cream);
  }else if(type==='case'){
   // Back-lit built-ins with a single continuous cornice and mirrored returns.
   b(0,1.868,-d/2+.055,w,3.70,.106,cherry);
   b(0,1.742,-d/2+.125,w-.21,2.82,.041,tone);
   const sections=w>6?4:3;
   for(let i=0;i<=sections;i++){
    const x=(i/sections-.5)*(w-.056);
    b(x,1.657,0,.064,3.265,d-.052,wood);
    b(x,1.657,d/2-.012,.036,3.26,.035,brass);
   }
   for(const h of [.44,1.346,2.228]){
    b(0,h,0,w-.063,.069,d-.062,linen);
    b(0,h-.024,d*.5-.031,w-.06,.036,.022,brass);
   }
   b(0,.224,0,w-.05,.418,d-.131,oat);
   b(0,.059,0,w,.098,d-.104,cherry);
   for(let j=0;j<sections;j++){
    const x=((j+.5)/sections-.5)*(w-.056);
    for(let i=0;i<3;i++){
     const y=[.475,1.381,2.263][i];
     for(const k of [-1,1])goods(x+k*.332,y,.011,i+j*2+(k===1?1:0));
    }
   }
   b(0,3.415,0,w+.147,.53,d+.03,cherry);b(0,3.123,0,w-.20,.044,d*.60,glow);
   b(0,3.711,0,w+.20,.073,d+.108,brass);header(f*4+dept,0,3.42,d*.5+.042,3.48);
  }else if(type==='window'){
   // The sign spans the centre, leaving a real walk-through between the
   // windows. Polished kickplates and a backdrop hide the back of the form.
   b(0,.173,0,w,.303,d,cherry);b(0,.338,0,w+.022,.042,d+.018,brass);
   b(0,.382,0,w-.034,.046,d-.039,oat);
   b(0,1.674,-d/2+.047,w,2.92,.09,tone);
   b(0,1.657,-d/2+.098,w-.223,2.566,.029,velour[f]);
   for(const x of [-w*.5+.039,w*.5-.039]){
    b(x,1.81,0,.074,3.029,d,cherry);
    b(x,1.81,d*.5,.038,3.025,.048,brass);
   }
   for(const h of [2.81,2.91,3.004])b(0,h,-d/2+.126,w-.205,.026,.018,brass);
   b(0,3.046,0,w,.123,d,linen);
   b(0,2.969,0,w-.20,.049,.64,glow);
   b(0,1.699,d*.5-.025,w-.096,2.605,.016,whiteGlass);
   disc(-.54,.526,0,.598,.24,oat);disc(-.54,.659,0,.61,.036,brass);
   dress(-.54,.678,0,dept?coral:col(3),f===2?.99:1.196,!dept&&f!==2);
   for(let i=0;i<2;i++){
    const x=.337+.643*i,h=.59+.444*i;
    b(x,.405+h/2,-.032,.56,h,.58,linen);b(x,.405+h,-.032,.59,.044,.624,brass);
    if(f===2)toy(x,h+.427,-.023,1.14,col(i+1),i+dept);
    else purse(x,h+.427,0,col(i+1),1.234);
   }
   header(4*f+dept,0,.171,d*.5+.015,1.916);
   header(4*f+dept,0,2.735,-d*.5-.046,2.712);
   const rear=-d*.5;
   b(0,1.41,rear-.021,1.113,2.137,.044,brass);
   part(cards[16+(dept?3:f)],0,1.41,rear-.045,1.027,2.053,1,ink,Math.PI);
   for(const side of [-1,1])for(const offset of [.76,1.42,1.47]){
    b(offset*side,1.406,rear-.01,.019,2.116,.03,brass);
   }
  }else if(type==='island'){
   rugBase(w+.573,d+.545);
   b(0,.189,0,w,.304,d,cherry);b(0,.341,0,w+.029,.042,d+.029,brass);
   b(0,.371,0,w,.04,d,linen);b(0,1.186,0,w-.113,1.612,.099,tone);
   for(const h of [.885,1.511])b(0,h,0,w,.062,d-.119,linen);
   for(let k=0;k<5;k++)for(let j=0;j<2;j++)for(const sign of [-1,1]){
    goods((k-2)*.588,(j?1.511:.885)+.031,sign*.384,k+j+(sign===1?2:0));
   }
   header(4*f+dept,0,2.216,0,w-.163);canopy(2.835);
  }else if(type==='desk'||type==='wrap'){
   rugBase(w+.423,d+.635);
   b(0,.502,0,w,.956,d,cherry);
   for(const sign of [-1,1])for(let k=-1;k<=1;k++){
    b(k*w/3,.512,sign*d/2,w/3-.083,.702,.014,oat);
    b(k*w/3,.811,sign*(d/2+.018),.226,.018,.035,brass);
   }
   b(0,1.007,0,w+.113,.083,d+.088,linen);
   b(0,.945,0,w+.07,.049,d+.046,brass);
   b(w*.258,1.13,.02,.52,.161,.441,umber);
   b(w*.258,1.285,-.113,.46,.189,.207,oat);
   b(w*.258,1.31,-.011,.303,.084,.027,moss);
   for(let i=0;i<4;i++)b(w*.258,1.219,.042+i*.043,.382,.022,.022,i<3?cream:coral);
   for(let i=0;i<2;i++)parcel(-.925+.475*i,1.052,-.014,1.23-i*.32,col(i));
   for(const k of [-1,1])rod(k*1.26,-.331,2.818,ceiling,.014);
   header(type==='desk'?13:12,0,2.81,-.331,2.982);
   if(type==='wrap')for(let i=0;i<3;i++){
    const x=-1.24+i*.16;
    disc(x,1.41,-.48,.06,.725+i*.17,[coral,moss,butter][i]);
    disc(x,1.63,-.48,.063,.105,brass);
   }
  }else if(type==='table'){
   rugBase(w+.63,d+.62);
   for(const k of [-1,1])for(const t of [-1,1])b(k*(w/2-.216),.455,t*(d/2-.17),.079,.849,.079,brass);
   b(0,.235,0,w-.19,.058,d-.13,cherry);
   b(0,.85,0,w,.116,d,cherry);b(0,.924,0,w+.018,.033,d+.016,brass);
   b(0,.952,0,w-.047,.03,d-.036,linen);
   for(let k=-2;k<=2;k++)goods(k*.529,.97,.18,k+3);
   b(0,1.068,-.272,w-.16,.20,.476,tone);
   for(let k of [-1,1])goods(k*.743,1.17,-.278,k+4);
   rod(0,-.25,1.165,1.574,.018);header(dept?15:14,0,1.642,-.25,dept?.886:1.261);
  }else if(type==='rounder'||type==='rack'){
   const round=type==='rounder',high=f===1?1.676:1.378;
   if(round){
    disc(0,.078,0,.705,.091,cherry);rod(0,0,.041,high+.451,.032);
    disc(0,high,0,.786,.076,brass);disc(0,high+.073,0,.725,.085,oat);
    header(15,0,high+.41,0,.831);
   }else{
    for(const k of [-1,1]){
     const x=k*(w/2-.134);
     b(x,.081,0,.292,.11,d-.054,cherry);rod(x,0,.091,high,.03);
     globe(x,high,0,.045,brass);
    }
    b(0,high,0,w-.249,.052,.042,brass);
   }
   const count=round?19:13;
   for(let i=0;i<count;i++){
    const turn=round?i*Math.PI*2/count:Math.PI*.421;
    const x=round?Math.sin(turn)*.715:(i/(count-1)-.5)*(w-.464),z=round?Math.cos(turn)*.715:0;
    const face=round?turn+Math.PI*.446:turn;
    const h=high-.811*size,shade=col(Math.floor(i/3)+1);
    rod(x,z,high-.17*size,high-.001,.009);
    part(jacket,x,h,z,size,size,size*.75,shade,face);
    b(x,h+.651*size,z,.132*size,.042,.091,linen,face);
    if(i%3===0||i===count-1){
     for(const dir of [-1,1]){
      const offset=dir*.238*size;
      part(sleeve,x+Math.cos(face)*offset,h+.111*size,z-Math.sin(face)*offset,size,size,.61*size,shade,face);
     }
    }
   }
  }else if(type==='bench'){
   rugBase(w+.42,d+.395);
   for(const side of [-1,1]){
    b(side*.847,.197,0,.113,.312,.758,cherry);
    b(side*.847,.102,0,.134,.066,.761,brass);
   }
   b(0,.32,0,w,.124,d,cherry);
   for(let i=-1;i<=1;i++)b(i*w/3,.449,0,w/3-.018,.179,d-.026,accent[f]);
  }
 }
 // Smaller warm pools of colour within the large existing sales floor.
 // Leave a generous unbroken route through each room and past the stair.
 function room(f){
  const y=f*RISE;
  function b(x,h,z,w,depth,t,m){box([x,z],y+h,w,t,depth,m)}
  const c=floorColor[f];
  function lighting(cx,cz,w,d,height){
   b(cx,height,cz,w,d,.131,oat);
   b(cx,height-.059,cz,w-.124,d-.118,.064,cherry);
   b(cx,height-.096,cz,w-.235,d-.226,.027,glow);
   for(const k of [-1,0,1])b(cx+k*w/4/SCALE,height-.115,cz,.032,d-.112,.041,brass);
  }
  // A low walnut dado turns the corner behind the stairs. Each bay
  // has its own prints, fluted pilasters and integrated picture lights.
  function bay(x,z,turn,width,print){
   const theta=turn*Math.PI/2,s=Math.sin(theta),c=Math.cos(theta);
   const p=(u,v)=>[x+(c*u+s*v)/SCALE,z+(c*v-s*u)/SCALE];
   const panel=(u,h,v,w,t,d,m)=>box(p(u,v),y+h,w,t,d,m,theta);
   panel(0,1.996,.096,width,3.97,.044,oat);
   panel(0,.372,.127,width,.71,.042,cherry);
   for(const h of [.124,.67,3.96])panel(0,h,.159,width,.052,.048,brass);
   panel(0,4.083,.156,width+.02,.186,.152,cherry);
   for(const side of [-1,1]){
    const u=(width/2-.297)*side;
    panel(u,2.023,.158,.457,3.959,.118,cherry);
    for(const offset of [-.147,0,.147])panel(u+offset,2.023,.225,.02,3.919,.026,brass);
   }
   const count=width>8?3:1;
   for(let n=0;n<count;n++){
    const a=(n-(count-1)/2)*2.437;
    panel(a,2.255,.158,1.516,2.793,.074,brass);
    panel(a,2.255,.205,1.448,2.724,.025,linen);
    add(cards[16+(n===1||count===1?print:(print+n+1)%4)],ink,at(p(a,.221),y+2.255),angle(theta),vec(1.256,2.512,1));
    panel(a,3.791,.244,1.278,.102,.245,brass);panel(a,3.732,.265,1.205,.03,.152,glow);
   }
  }
  bay([280,284,282][f],402,-1,11.74,f);
  if(f)bay(202,424.68,2,8.573,f);
  bay([128,132,109][f],f===1?417.8:413.1,1,f===1?5.884:6.321,f);
  // Ceiling coves above the main aisle, clear of all signs and stairs.
  for(const z of [385,402,417])lighting(200,z,3.923,1.08,4.661);
  for(const x of [144,178,218,268])for(const z of [390,412])lighting(x,z,3.371,.791,4.634);
  for(const side of [-1,1]){
   const x=200+side*6.38;
   b(x,.022,401,.111,14.3,.017,brass);
   b(x+side*.61,.022,401,.234,14.3,.017,c);
   b(x+side*.966,.022,401,.025,14.3,.017,brass);
  }
  // Broad colour fields set off the fixture groups from the centre aisle.
  for(const [cx,cz,w,d] of [[161,401,18.8,11.94],[216,402,6.2,10.78],[267,403,6.56,9.47]]){
   b(cx,.012,cz,w,d,.01,velour[f]);
   for(const side of [-1,1]){
    b(cx+side*(w/2-.17)/SCALE,.018,cz,.085,d-.343,.009,c);
    b(cx,.018,cz+side*(d/2-.17)/SCALE,w-.343,.086,.009,c);
   }
  }
  // Two-tier brass and opal clusters flank the entrance.
  for(const side of [-1,1]){
   const x=200+side*13.63;
   for(const k of [-1,0,1]){
    const p=[x+k*1.04,374.85],h=2.537+Math.abs(k)*.259;
    add(pole,brass,at(p,y+(4.74+h)/2),angle(0),vec(.012,4.74-h,.012));
    add(ball,glow,at(p,y+h),angle(0),vec(.19,.2,.19));
    b(p[0],h+.183,p[1],.113,.113,.07,brass);
    add(can,brass,at(p,y+h-.025),angle(0),vec(.193,.014,.193));
   }
  }
  // The tall side of the Ventura room once read as an empty wall.
  if(f===0){
   for(const z of [441,465,488]){
    for(const x of [83,126,157,200,244,273])lighting(x,z,3.72,.855,4.313);
   }
   for(const side of [-1,1]){
    const x=200+side*6.38;
    b(x,.018,463,.111,23.36,.014,brass);
    b(x+side*.61,.018,463,.234,23.36,.014,wine);
    b(x+side*.97,.018,463,.025,23.36,.014,brass);
   }
   for(const [cx,w] of [[122,35.86],[257,21.7]]){
    b(cx,.008,466,w,15.84,.003,velour[f]);
    for(const side of [-1,1]){
     b(cx,.019,466+side*24.95,w-.43,.086,.009,wine);
     b(cx+side*(w/2-.203)/SCALE,.019,466,.086,15.54,.009,wine);
    }
   }
  }
 }
 for(let f=0;f<3;f++){
  const batch=new Map();
  variant(batch,()=>{room(f);for(const spec of salesFloors[f])piece(spec)});
  const parts=new T.Group(),level=new T.LOD();
  level.name='Robinson’s • Level '+(f+1);
  emit(combinePaints(batch),parts,false);fixtures(parts);
  // Keep whole departments together. Nothing needs a per-frame pose.
  level.position.copy(at([200,f?399:437],f*RISE+1.65));
  parts.position.copy(level.position).multiplyScalar(-1);
  level.addLevel(cacheStaticTransform(parts),0);
  // These radii cover every aisle from its farthest entrance, but exclude
  // all three floors from the initial elevator-court camera.
  level.addLevel(cacheStaticTransform(new T.Group()),f?46:58,.035);
  scene.add(cacheStaticTransform(level));
 }
 for(const g of shapes)if(!repeated.has(g))g.dispose();
}
