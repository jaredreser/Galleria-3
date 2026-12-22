// The family remembered chicken, Chinese chicken salad and pita here.
// The restaurant occupies the old video-store address in the final era.
// Keep all fixture centres matched for a time change right in the aisle.
import * as T from './vendor/three.module.min.js';
import {trace} from './modern-store-signs.mjs';
import {kooKooRoo} from './valley-tenant-traces.mjs';
function californiaKitchen(g,x,y,w,h,ink='#f8d555',tube=4){
 const s=Math.min(w/477,h/73);
 g.save();g.translate(x+(w-477*s)/2+3*s,y+(h-73*s)/2+55*s);g.scale(s,s);
 g.beginPath();g.lineCap='round';g.lineJoin='round';g.lineWidth=tube;g.strokeStyle=ink;
 const m=(...a)=>g.moveTo(...a),l=(...a)=>g.lineTo(...a),q=(...a)=>g.quadraticCurveTo(...a),c=(...a)=>g.bezierCurveTo(...a);
 m(24,-24);c(46,-64,5,-50,1,-25);c(-5,10,22,0,56,-29);
 m(52,-23);c(34,-15,24,8,51,-17);q(48,6,69,-20);
 c(92,-43,86,-65,74,-39);c(48,20,94,-18,97,-29);
 c(77,16,126,-19,124,-46);c(123,-65,106,-25,114,12);
 c(120,18,119,-22,146,-21);
 m(146,-22);c(127,-20,128,7,144,-11);c(157,-32,133,-18,152,-12);
 c(159,-10,160,-31,169,-22);q(173,-20,167,-4);
 l(192,-20);l(184,-4);q(202,-24,203,-14);c(202,4,218,-15,225,-31);
 c(215,5,232,-12,256,-26);
 m(254,-23);c(237,-16,225,4,250,-17);q(246,-5,263,-12);
 m(99,-38);l(100,-39);m(226,-40);l(227,-41);m(321,-25);l(322,-26);
 m(289,-44);q(282,-15,282,-4);m(312,-47);l(285,-18);q(290,-18,301,-4);
 q(303,-2,320,-15);q(323,6,349,-26);
 m(330,-34);q(332,-38,338,-35);q(359,-27,358,-40);
 c(348,-31,337,8,352,-5);l(367,-16);
 m(379,-23);c(348,-9,370,13,391,-17);c(421,-66,400,-61,389,-2);
 q(401,-16,402,-14);c(423,6,435,-30,425,-24);c(409,-15,418,11,445,-21);l(440,-5);
 q(454,-17,457,-14);q(464,-7,470,-11);g.stroke();g.restore();
}

// A single lightbox sheet covers the roadside sign, two window prints,
// pick-up counter, rotisserie, hanging menu and lit wall graphics.
function restaurantSigns(g,W,H){
 g.scale(W/768,H/512);
 const paper='#ffedab',wine='#96172a',ink='#2f1c18',cream='#fff5d6';
 const rect=(x,y,w,h,color)=>{g.fillStyle=color;g.fillRect(x,y,w,h)};
 const oval=(x,y,a,b,color)=>{
  g.beginPath();g.ellipse(x,y,a,b,0,0,Math.PI*2);g.fillStyle=color;g.fill();
 };
 const text=(str,x,y,size,width,color)=>{
  g.font='900 '+size+'px Arial,sans-serif';g.fillStyle=color;
  g.textAlign='center';g.textBaseline='middle';g.fillText(str,x,y,width);
 };
 rect(0,0,768,512,paper);
 rect(0,0,768,179,'#ffdd77');
 trace(g,kooKooRoo,23,22,730,150,'#b67836');
 trace(g,kooKooRoo,19,16,730,150);
 rect(0,169,768,83,wine);
 californiaKitchen(g,139,174,489,70,'#65201d',9);
 californiaKitchen(g,139,174,489,70,'#ffeb83',4);
 // Two small travel prints in the spare spaces beside the neon.
 // Repeat the logo and the plate in the windows, leaving the dining
 // room its own palm silhouettes and orange grove.
 for(const [i,x] of [4,637].entries()){
  g.save();g.translate(x,174);g.beginPath();g.rect(0,0,126,73);g.clip();
  rect(0,0,126,73,i?'#55a79d':'#fa9d45');
  oval(84,27,19,19,'#fff2a1');
  for(let j=0;j<=2;j++){
   g.beginPath();g.moveTo(-1,74);
   for(let u=-1;u<130;u+=2)g.lineTo(u,34+10*j+(8-2*j)*Math.sin(u*.065+2.64*j)+3*Math.sin(.21*u-.6*j));
   g.lineTo(129,74);g.fillStyle=(i?['#227d75','#568330','#334e31']:['#ba563d','#873d40','#4b3040'])[j];g.fill();
  }
  if(!i){
   for(const [a,b] of [[15,30],[38,21],[105,37]]){
    g.strokeStyle='#291e34';g.lineWidth=2;
    g.beginPath();g.moveTo(a-4,74);g.quadraticCurveTo(a-6,52,a,b);g.stroke();
    for(let j=0;j<9;j++){
     g.beginPath();g.moveTo(a,b);g.quadraticCurveTo(a+13*Math.cos(j*2.39),b-9+7*Math.sin(j*2.39),a+18*Math.cos(j*2.39),b+13*Math.sin(j*2.39)+4);g.stroke();
    }
   }
  }else for(const [a,b] of [[0,31],[22,18],[34,50],[110,36],[123,23]]){
   oval(a,b,20,19,'#155338');
   for(let j=0;j<6;j++){
    const u=a+11*Math.cos(j*2.38),v=b+12*Math.sin(j*2.38);
    oval(u,v,4,4,'#ffa425');oval(u-1,v-1,1.4,1.5,'#ffdf6c');
   }
  }
  g.restore();
 }
 rect(0,254,768,130,'#412d22');
 for(const [i,[head,...rows]] of [
  ['CHICKEN','Original flame broiled','Half chicken & pita','Rotisserie chicken'],
  ['SALADS','Chinese chicken salad','Caesar with chicken','Mixed greens'],
  ['SIDES','Mashed potatoes','Green beans','Macaroni & cheese']
 ].entries()){
  const x=i*256+128;
  rect(x-123,260,246,118,'#fff3d1');
  rect(x-123,260,246,31,'#a4221d');
  text(head,x,277,24,227,'#ffe790');
  for(const [j,row] of rows.entries())text(row,x,308+j*27,18,229,ink);
 }
 rect(0,384,256,128,wine);
 text('GOOD FOR YOO',128,404,27,238,paper);
 oval(128,472,94,39,'#f2a747');oval(128,469,91,39,cream);
 for(let i=0;i<24;i++)oval(173+24*Math.sin(i),465+17*Math.cos(1.7*i),9,5,i%2?'#679939':'#86ad43');
 oval(94,460,41,23,'#a24720');oval(98,455,33,19,'#db7531');
 oval(135,483,22,10,'#be5c25');oval(154,483,9,4,'#e6bc88');
 for(let j=0;j<5;j++)rect(77+j*9,444,3,24,'#963721');
 rect(256,384,256,67,wine);
 text('PICK UP',384,420,42,227,cream);
 rect(256,451,256,61,'#fcdf89');text('ORDER HERE',384,482,32,231,wine);
 rect(512,384,256,128,'#2c1f19');
 for(const j of [0,1,2]){
  const y=408+j*40;
  rect(518,y-17,244,3,'#f79a31');rect(514,y,252,3,'#d2ccad');
  for(let i=0;i<5;i++){
   const x=544+48*i;
   oval(x,y,19,13,'#9a391a');oval(x-1,y-2,17,10,'#c15b1d');oval(x-8,y-5,7,4,'#f79830');
   oval(x+7,y+7,11,5,'#a54613');oval(x+16,y+3,4,2,'#ffd08d');
  }
 }
}
export function chickenKitchen({site,material,canvasMap,block,art,surface,rod,floor,cylinder,steel,dark,glass,white,lamp}){
 const {point,shell:[w,n,e,b],sign,awning:[aw,af,ae,ab]}=site;
 const mat=(name,color,opts)=>material('Koo Koo Roo '+name,color,opts);
 const ochre=mat('stone tiles',0xd8af79),wine=mat('cherry wood',0x9f3021),gold=mat('canvas awnings',0xffbb31,{side:T.DoubleSide,emissive:0xe88a24,emissiveIntensity:.22});
 const leaf=mat('leaf green',0x769541),toast=mat('roast chicken',0xb65a19);
 const signs=new T.MeshBasicMaterial({name:'Koo Koo Roo California Kitchen',map:canvasMap(768,512,restaurantSigns),toneMapped:false});
 function print(x,z,y,width,height,u=0,v=0,sw=768,sh=250){
  art([x-width/2,z],[x+width/2,z],y,height,signs,[u/768,(u+sw)/768],1-(v+sh)/512,1-v/512);
 }
 // Glowing cream transom and bracketed yellow canopies along Ventura.
 block(0,n,3.78,e-w,1.44,.24,ochre);
 block(0,n-.15,4.08,e-w,.7,.08,lamp);
 for(let i=-8;i<=8;i++)block(.69*i,n-.2,4.08,.032,.71,.06,steel);
 block(0,n-.19,4.48,e-w+.18,.08,.24,dark);
 surface([[aw,af,3.19],[ae,af,3.19],[ae,ab,3.57],[aw,ab,3.57]],[0,1,2,0,2,3],gold);
 block(0,af,3.115,ae-aw,.19,.095,gold);block(0,af-.053,3.04,ae-aw,.037,.018,wine);
 for(const u of [-5.7,-1.2,1.2,5.7])rod(u,ab,3.46,u,af,3.14,.031,steel);
 const height=sign.top-sign.bottom;
 block(0,sign.v-sign.depth*.5,sign.bottom+height*.5,sign.width,height,sign.depth,wine);
 print(0,sign.v-sign.depth-.013,sign.bottom+height/2,sign.width-.11,height-.11);
 for(const side of [-1,1]){
  block(side*3.84,n+.145,1.37,1.54,.82,.086,steel);
  print(side*3.84,n+.093,1.37,1.46,.75,3,387,250,123);
 }
 floor(w,n,e,b,.009,ochre);
 for(let i=-7;i<=7;i++)block(i*.72,12.3,.012,.013,.003,16.2,white);
 for(let i=0;i<23;i++)block(0,n+i*.72,.012,11.36,.003,.013,white);
 for(const side of [-1,1]){
  block(side*5.63,12.3,.49,.08,.93,16.17,wine);
  block(side*5.62,12.3,1.01,.09,.11,16.17,gold);
  for(const [j,z] of [8.8,12.25,15.7].entries()){
   const x=side*5.55;
   if(j===1){
    // A narrow wood shelf frames the restaurant lettering.
    block(x,z,2.12,.085,.74,2.84,wine);
    art([x-side*.045,z+side*1.37],[x-side*.045,z-side*1.37],2.12,.61,signs,[0,1],1-167/512,.994);
   }else{
    const offset=(j-1)*side<0?6:639;
    block(x,z,2.12,.085,1.36,2.37,dark);
    art([x-side*.045,z+side*1.12],[x-side*.045,z-side*1.12],2.12,1.26,signs,[
     offset/768,(offset+121)/768],1-245/512,1-176/512);
   }
  }
 }
 // Behind glass at the back wall, two banks of spit-roasted chicken.
 const [bw,bn,be,bb]=site.backShelf;
 block(0,(bn+bb)/2,1.1,be-bw,2.2,bb-bn,dark);
 block(0,bn-.011,.5,be-bw-.06,1,.043,wine);
 for(const s of [-1,1]){
  print(s*2.55,bn-.019,1.6,3.12,1.1,514,386,252,124);
  block(s*2.55,bn-.04,1.59,.057,1.17,.046,steel);
  for(const j of [-1,1])rod(s*2.55+j*.09,bn-.07,1.33,s*2.55+j*.09,bn-.07,1.82,.017,steel);
 }
 block(0,bn-.019,1.07,be-bw+.04,.107,.36,steel);
 block(0,bn-.05,2.27,be-bw,.14,.49,gold);
 block(0,bn,3.01,8.8,1.42,.19,dark);
 print(0,bn-.106,3.01,8.68,1.36,0,255,768,127);
 print(0,bn-.041,.55,2.43,.67,260,387,248,61);
 // The checkout becomes the pick-up counter. The shelves become a deli
 // island on the left and three paired booths with divider screens on the right.
 const [cw,cn,ce,cb]=site.counter;
 block((cw+ce)/2,(cn+cb)/2,.52,ce-cw,1.04,cb-cn,wine);
 block((cw+ce)/2,(cn+cb)/2,1.09,ce-cw+.04,.1,cb-cn+.05,ochre);
 block(4.84,6.13,1.32,.43,.36,.35,dark);
 print(4.39,cn-.016,.6,1.76,.45,259,454,250,55);
 const [salad,seats]=site.racks;
 for(const {u,v,width,depth} of site.racks){
  for(const a of [-1,0,1]){
   const z=v+a*2.47;
   rod(u,z,2.73,u,z,3.83,.014,dark);
   cylinder(point(u,z),2.71,.224,.2,wine);
   cylinder(point(u,z),2.6,.206,.042,lamp);
  }
  block(u,v,.09,width-.09,.18,depth,dark);
 }
 const {u,v,depth,width}=salad;
 block(u,v,.49,width-.04,.94,depth,wine);
 block(u,v,.97,width,.09,depth,steel);
 for(let j=-4;j<=4;j++){
  const z=v+j*.81;
  block(u,z,1.02,.71,.044,.69,dark);
  block(u,z,1.054,.66,.034,.64,[toast,leaf,ochre,leaf,gold][(j+5)%5]);
  for(let i=-1;i<=1;i++)cylinder(point(u+i*.186,z+.12*Math.sin(i+j)),1.096,.087,.062,j%3===0?toast:leaf);
 }
 block(u,v,1.6,width,.052,depth,gold);
 block(u,v,1.55,.15,.051,depth-.1,lamp);
 for(const s of [-1,1]){
  block(u+s*.397,v,1.29,.017,.56,depth,glass);
  for(const j of [-1,0,1])block(u+s*.387,v+j*(depth/2-.03),1.29,.036,.56,.036,steel);
 }
 for(let i=0;i<=3;i++){
  const x=seats.u,z=v+depth*(i/3-.5);
  block(x,z,.68,width,1.33,.1,wine);
  block(x,z,1.46,width,.25,.074,glass);
  block(x,z,1.6,width,.06,.097,ochre);
  if(i===3)break;
  const m=z+depth/6;
  block(x,m,.41,.16,.71,.16,dark);
  block(x,m,.8,width,.08,.94,ochre);
  for(const s of [-1,1]){
   block(x,m+s*.98,.28,width,.33,.45,wine);
   block(x,m+s*.98,.48,width,.13,.45,leaf);
   block(x,m+s*1.16,.84,width,.78,.13,leaf);
   cylinder(point(x,m+s*.24),.86,.176,.038,white);
   if(s>0){
    cylinder(point(x-.04,m+.216),.906,.098,.065,toast);
    for(const j of [-1,1]){
     rod(x-.04+j*.055,m+.22,.915,x-.04+j*.076,m+.287,.92,.033,toast);
     rod(x-.04+j*.076,m+.287,.92,x-.04+j*.08,m+.32,.918,.012,white);
    }
    for(let k=0;k<3;k++)block(x-.078+k*.033,m+.215,.941,.006,.003,.088,wine);
   }else{
    for(let j=0;j<9;j++){
     const a=j*2.4;
     cylinder(point(x-.032+.065*Math.cos(a),m-.24+.065*Math.sin(a)),.89+j*.004,.047,.04,j%4?leaf:wine);
    }
   }
   for(let j=0;j<2;j++)cylinder(point(x+.09+j*.015,m+s*.23),.893+j*.018,.061,.02,ochre);
   cylinder(point(x+.266*s,m+s*.183),.92,.046,.17,wine);
   cylinder(point(x+.266*s,m+s*.183),1.011,.05,.019,white);
  }
 }
}
