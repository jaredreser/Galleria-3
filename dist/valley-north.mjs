import {palm,shadeTree,hedge,door,parking,parkedCar,cream,white,ink,chrome,glass,steel} from './valley-fixtures.mjs';
import {type,oval,path,signFace,cabinet,neon,pitchedRoof,channelLetters} from './valley-signs.mjs';
import {squadronWings,soundCityGate,brewTanks,breweryBase,brewHall,brewTowers,factoryHalls,factoryStack} from './valley-additions-plan.mjs';

function hearts(k,{w,d,h}){
 const a=w/2,b=d/2,red=0x9d302a,cocoa=0x61362c;
 const heart=signFace(k,'hearts-coffee',120,2,(g,w,h)=>{
  const outline=[[60,107],[-55,29,30,-23,60,20],[93,-22,171,32,60,107]];
  g.translate(-4,0);path(g,outline,'#992626','#542122',5);
  path(g,outline,null,'#ff8871',1.65);
  type(g,'Heart’s',59,44,29,89,'#ffeab9','italic 700','Georgia');
  type(g,'COFFEE',60,65,10,55,'#fff0cb');
  type(g,'SHOP',60,76,9,32,'#fff0cb');
 });
 k.block(0,-3,0,w,d-6,3.44,0x947459,k.art.pane('cafe',1,13),k.art.pane('store'));
 k.block(0,-3,.04,w+.6,d-5,.85,cocoa);
 k.block(0,0,3.44,w+1,d,.74,cream);
 k.block(0,0,4.08,w+2,d+1,.22,red);
 // Thin wraparound valance with a dark fascia, and a fieldstone end wall.
 for(const s of [-1,1]){
  k.wall(s*(a+.65),0,3.58,d-3,.3,k.art.sign('COFFEE SHOP','#f3e3c5','#96322b'),s>0?1:3);
  k.block(s*(a-3),b-2,.04,6,6,3.4,0x997359);
 }
 k.wall(23,b-5.73,.09,25,3.34,k.art.pane('store',1,4));
 k.trim(()=>{
  for(let row=0;row<9;row++){
   for(const s of [-1,1])for(let i=-1;i<=1;i++){
    const x=s*(a-3)+i*1.92;
    k.wall(x,b+.13,row*.37+.11,1.84,.344,undefined,0,[0xbc9065,0x976543,0x8c654e,0xc6a17e][(row*3+i+3)%4]);
   }
  }
  for(let x=-49;x<53;x+=11)k.block(x,b-5.4,.7,.52,.87,2.76,red);
  for(let i=0;i<20;i++)k.block((i-9.5)*5.92,b+.46,3.37,5.92,.68,.23,i%2?red:cream);
  k.block(12,b-5,1.24,79,2.39,.11,red);
 });
 door(k,-32,b-5.7,8,2.76);
 k.block(0,b+2,2.65,w-11,14,.61,red);
 k.block(0,b+2,3.17,w-10,14,.1,white);
 const name=k.art.tile('hearts-valance',g=>{
  g.fillStyle='#fff0db';g.fillRect(0,0,256,64);
  for(const x of [29,226])path(g,[[x,47],[x-37,17,x-7,12,x,26],[x+12,9,x+32,23,x,47]],'#ad3228');
  type(g,'Heart’s Coffee Shop',128,33,38,155,'#92332c','italic 700','Georgia');
 },200);
 k.label(0,b+9.2,2.75,53,.82,name);
 for(const s of [-1,1]){
  k.label(40*s,b+9.18,2.78,24,.52,k.art.sign(s<0?'BREAKFAST':'LUNCH','#982d2b','#fff3d7'));
  for(const x of [18,44])k.bar([x*s,.05,b+6],[x*s,2.73,b+6],.13,cocoa);
 }
 const u=-45,v=b+38;
 k.block(u,v,.03,1.43,1.43,8.2,ink);
 for(const s of [-1,1])heart(u,v+s,6.5,15.2,4.4,s>0?0:2);
 cabinet(k,u,v,4.77,16.35,1.64,k.art.sign('COFFEE|SHOP','#f6e4c4','#a32225'),ink,1,true);
 parking(k,13,b+24,72,3);palm(k,55,b+36,12,4);
 hedge(k,u,v,14,8,.62);
}

// A small interwar display biplane sits in the restaurant garden.
// Points follow the fuselage from the engine to the tail, with a slight
// turn toward Hayvenhurst so both wings read in a passing driver's view.
function biplane(k,x,z){
 const red=0xc33120,scarlet=0xe14929,black=0x312e2a;
 const p=(l,y,s=0)=>[x+.91*l+.415*s,y,z-.415*l+.91*s];
 k.shadow(x,z,30,21);
 const frame=[[ -11,1.64,.74],[-8.6,1.62,1.82],[-4,1.55,1.99],[3,1.21,1.44],[10,.9,.63],[13,.82,.17]];
 const shell=(i,j)=>{
  const [l,y,r]=frame[i],a=Math.PI*j/4;
  return p(l,y+r*.31*Math.sin(a),r*Math.cos(a));
 };
 for(let i=0;i<frame.length-1;i++)for(let j=0;j<8;j++){
  k.quad(shell(i,j),shell(i+1,j),shell(i+1,j+1),shell(i,j+1),i===0?black:j===1&&i===2?0x713b27:red);
 }
 for(const s of [-1,1]){
  for(const [y,l,span] of [[1.14,-2.3,12.8],[2.99,-3.9,15.54]]){
   const a=p(l-3.6,y,0),b=p(l+3.1,y,0),c=p(l+2.93,y+.07,s*span),d=p(l-3.1,y+.07,s*span);
   k.quad(a,b,c,d,scarlet);
   k.quad(d,c,p(l+2.09,y+.1,s*(span+1.16)),p(l-2.13,y+.1,s*(span+1.16)),red);
   k.bar(a,d,.12,red);k.bar(b,c,.08,red);
   k.trim(()=>{
    for(let j=1;j<=7;j++)k.bar(p(l-3.22,y+.047,j*1.81*s),p(l+2.91,y+.038,j*1.81*s),.03,red);
   });
  }
  for(const v of [4,11]){
   k.bar(p(-5,1.14,s*v),p(-6.15,3.03,s*(v+1)),.07,black);
   k.bar(p(.1,1.14,s*v),p(-1.35,3.03,s*(v+1)),.07,black);
  }
  k.bar(p(-4,1.15,s*4),p(-4,3.05,s*12),.03,chrome);
  k.bar(p(-4,1.15,s*11),p(-4,3.05,s*5),.03,chrome);
  k.quad(p(7,.96),p(9.5,1,5.4*s),p(12,1,5.2*s),p(13,.82),scarlet);
  k.bar(p(-7,1),p(-5,.45,2.4*s),.096,black);
  k.bar(p(0,.95),p(-5,.45,2.4*s),.096,black);
  for(let j=0;j<10;j++){
   const pt=(i,r,f)=>p(-5+Math.sin(i*.62832)*r,.47+Math.cos(i*.62832)*r*.31,(2.3+f)*s);
   k.quad(pt(j,1.39,0),pt(j+1,1.39,0),pt(j+1,1.39,.55),pt(j,1.39,.55),black);
   k.quad(pt(j,1.39,.55),pt(j+1,1.39,.55),pt(j+1,.8,.55),pt(j,.8,.55),black);
   k.quad(pt(j,.8,.56),pt(j+1,.8,.56),p(-5,.47,s*2.86),null,red);
  }
 }
 k.quad(p(7,.91),p(10,2.32),p(12,2.33),p(13,.83),red);
 k.quad(p(10,1),p(10.94,2.22),p(11.54,2.21),p(11.22,.96),cream);
 k.bar(p(-11.6,1.69),p(-9.8,1.66),.29,chrome);
 k.bar(p(-11.7,.56,-2.23),p(-11.7,2.85,2.23),.16,0x573c24);
 k.bar(p(10.5,.84),p(12,.15),.108,black);
}

function squadron(k,o){
 const wood=0x543628,tile=0x57433a,plaster=0xe0ceb1;
 k.slab(0,o.apron/2,o.w+11,o.d+o.apron,0x879155,.022,true);
 k.slab(1,68,24,60,0xb99b79,.033,true);
 k.slab(34,49,52,8,0xb99b79,.032);
 for(const [x,z,w,d,h,rise] of squadronWings){
  k.block(x,z,0,w,d,h,plaster);
  pitchedRoof(k,x,z,w+6,d+4,h,rise,tile,plaster,wood);
  const front=z+d/2;
  k.block(x,front+.13,.05,w,1,.61,0x97503c);
  k.block(x,front+.14,h-.6,w,1,.22,wood);
  for(let j=0;j<4;j++){
   const u=x+(j-1.5)*w*.233;
   if(Math.abs(u)<16)continue;
   k.block(u,front+.6,.85,8.5,1.5,2.18,wood);
   k.wall(u,front+1.49,1,7.55,1.88,k.art.pane('cafe',1,2));
   for(const s of [-1,1])k.block(u+s*5.6,front+1,.95,2.9,.92,1.98,0x41503c);
   k.block(u,front+1.3,.77,11.24,2.1,.22,plaster);
  }
  k.trim(()=>{
   for(let j=0;j<=8;j++){
    const u=x+(j/8-.5)*w;
    k.block(u,front+.14,.11,.53,.52,h-.21,wood);
    if(j<8)k.bar([u,2.86,front+.28],[u+w/8,h-.15,front+.28],.122,wood);
   }
   for(const s of [-1,1])for(let j=0;j<4;j++)k.bar([x+s*w/2,h+.12,z+d*(j-2)/4],[x+s*w/2,h+rise,z],.118,wood);
  });
 }
 // Coursed chimney, dormers and the ivy-lined village entry.
 k.block(-58,3,0,6,8,8.76,0x954732);
 k.block(-58,3,8.35,7.38,9,.24,0xad684b);
 k.block(1,15,0,25,44,4.05,0xd7bd99);
 k.quad([-11.5,4.05,37],[13.5,4.05,37],[1,6.15,37],null,plaster);
 for(const s of [-1,1]){
  k.quad([1,6.15,40],[1+s*14,4,40],[1+s*14,4,0],[1,6.15,0],tile,k.art.blank,true);
  k.bar([1,6.15,40],[1+s*14,4,40],.28,wood);
  k.block(1+s*9,37.3,.22,1.27,2,4.31,wood);
 }
 door(k,1,37.27,10,2.73);
 k.label(1,38.5,3.12,23,1.18,k.art.sign('94TH AERO|SQUADRON','#412e22','#ffdf95','serif'));
 for(const u of [-79,-35,43,77]){
  const z=u>0?23:19;
  k.block(u,z,4.31,10,10,1.72,plaster);
  k.wall(u,z+5.15,4.62,6.7,1.19,k.art.pane('office',1,2));
  k.hip(u,z,5.97,13,13,1.08,tile,.36);
 }
 for(const x of [-87,-19,21,85]){
  const z=x>0?37:35;
  shadeTree(k,x,z,8.1+Math.cos(x),x,9.42);
  for(let j=0;j<4;j++)k.canopy(x+j*1.76,z-4,1.58+.57*j,4,3,3.53,[0x253725,0x4a6326,0x83903e],j);
 }
 biplane(k,-52,69);
 for(const s of [-1,1]){
  hedge(k,s*51,89,70,6,.7);
  k.block(1+s*11,77,.03,4,4,1.77,0x9c5638);
  k.drum(1+s*11,77,1.82,1.24,1.24,.7,0xfadd8c,6,.63);
 }
 const face=k.art.sign('94th Aero Squadron|RESTAURANT','#592d20','#ffedbf','serif');
 for(const s of [-1,1])k.block(45+s*18,73,0,2,2.1,3.39,wood);
 cabinet(k,45,73,1.1,38,2.28,face,wood,0,true);
 // Flagpole, red-and-white windsock and its bridle.
 k.bar([76,.03,57],[76,9,57],.14,chrome);
 for(let i=0;i<5;i++){
  const p=(j,l)=>[76+3.1*j,8.55-.21*j+l*(.51-j*.071),57+.86*j];
  k.quad(p(i,-1),p(i+1,-1),p(i+1,1),p(i,1),i%2?white:0xcc3925);
 }
}

function brewery(k,{w,h,d}){
 const stucco=0xe5d8bd,company=0x9a3827,slate=0x797876;
 const windows=k.art.pane('office',2,10);
 for(const [x,z,width,depth] of breweryBase(w,d)){
  k.block(x,z,0,width,depth,7.21,stucco,x===0?windows:undefined,undefined,slate);
  k.block(x,z,.06,width+.98,depth+1,1.87,0x998873);
 }
 const [cx,cz,cw,cd]=brewHall;
 k.block(cx,cz,7.21,cw,cd,h-7.21,stucco,k.art.pane('office',3,8),k.art.pane('office',3,10),slate);
 for(const [x,z,width,len,ht] of brewTowers){
  k.block(x,z,.03,width,len,ht-.03,stucco);
  k.block(x,z,ht-.65,width+.91,len+1,.52,0xd2b89b);
  k.wall(x,z+len/2+.2,9.7,5.33,ht-12,k.art.pane('office',6,2));
 }
 for(const s of [-1,1]){
  k.wall(s*(w/2+.16),5,2.8,84,3.02,k.art.pane('office',1,9),s>0?1:3);
  k.block(cx,cz,8.5+s*.3,cw+1,cd+1,.37,stucco);
 }
 for(const y of [11.1,14.6,18.2])k.block(cx,cz+1,y,cw+1,cd+1,.49,stucco);
 for(let j=0;j<7;j++)k.block(-6+j*7.4,49,7.3,1,4,10.87,stucco);
 // Stainless vessels and a pipe bridge along the north elevation.
 for(const x of brewTanks){
  k.drum(x,-54,.03,10.8,10.8,13.7,0xbbc6c4,14);
  k.drum(x,-54,13.73,10.8,10.8,.68,0xd1d4c9,14,.16);
  k.trim(()=>{
   for(const y of [7.87,11.8,13.43])k.drum(x,-54,y,11,11,.13,steel,14,1,false);
   for(const y of [9.5,14.83])k.bar([x-13,y,-54],[x+13,y,-54],.13,chrome);
   k.bar([x,12,-54],[x,15.1,-54],.22,steel);
  });
 }
 k.block(-33,30,7.21,30,22,4.1,stucco,k.art.pane('office',1,6));
 for(let i=0;i<3;i++){
  k.drum(-44+i*9,31,11.32,2.83,2.83,1.71,steel,9,.67);
  k.drum(-44+i*9,31,13,2.5,2.5,.31,slate,9);
 }
 const companySign=neon(k,'brew-roof','Budweiser',212,'#ffebbf','#ba2320');
 for(const s of [-1,1]){
  const z=s>0?41:-34;
  for(const u of [-3,10,24,36]){
   k.bar([u,18.21,z],[u,22.5,z],.12,ink);k.bar([u,21.24,z],[u,18.21,z-9*s],.1,ink);
  }
  k.label(16,z+s*.66,18.8,53,3.9,companySign,s>0?0:2);
 }
 k.label(60,9,4.04,97,1.65,k.art.sign('ANHEUSER-BUSCH','#992c1e','#fff0c9','serif'),1);
 // The low, tapered Roscoe entrance sign in the Water and Power archive.
 const bow=signFace(k,'california-home',196,2,g=>{
  const arrow=[[5,51],[11,40,66,40],[155,33,183,44],[185,48,135,106],[132,109,56,104],[7,68,5,51]];
  path(g,arrow,'#ab2023','#512929',4);
  path(g,arrow,null,'#ffdb8a',1.55);
  g.fillStyle='#f5e1b7';g.fillRect(61,3,69,35);
  type(g,'A',95,22,38,30,'#bf3421','900','Georgia');
  path(g,[[72,15],[87,13],[94,22],[118,12],[107,22],[97,31],[93,31],[77,20]],'#936028','#622c22',1.35);
  type(g,'CALIFORNIA HOME OF',94,52,11,137,'#ffecbf');
  type(g,'Budweiser',94,72,29,149,'#fff5cf','900','Georgia');
  type(g,'ANHEUSER-BUSCH, INC.',94,94,9,88,'#ffdf98');
 });
 for(const s of [-1,1]){
  k.block(-24+s*12,85,.03,1.28,1.67,4.2,company);
  bow(-24,85+s*1.04,1.71,54,8.74,s>0?0:2);
 }
 hedge(k,-24,85,58,9,.76);
 k.block(24,66.3,0,24,13,3.6,stucco);
 door(k,24,73,10);k.block(24,73,3.18,30,12,.39,company);
 for(let i=0;i<4;i++)k.block(12+i*8,85,.04,1.55,1.5,1.04,0xccac51);
 palm(k,-54,73,13,2);palm(k,50,81,15.2,4);
}

function soundCity(k,{w,d,apron,h}){
 const {x,width:t,clear}=soundCityGate,l=x-t/2,r=x+t/2,b=d/2,a=w/2;
 const bone=0xdcd4c6,earth=0x6a5446;
 // The pass-through on Cabrito is open under the header and behind
 // the office. A car can emerge into the back lot and turn either way.
 k.slab(x,0,t,d+apron,0x686664,.024);
 k.block((l-a)/2,0,0,l+a,d,h,bone);
 k.block((a+r)/2,0,0,a-r,d,h,bone);
 k.block(x,b-16,clear,t,32,h-clear,bone);
 for(const u of [-a+1,-47,-25,-4,l-.75,r+.75,a-1]){
  k.block(u,b+.31,0,1.66,2.87,h+.3,earth);
  k.block(u,b+.33,h,1.85,2.98,.39,cream);
 }
 k.block(-24,b+.1,5.99,81,1.26,.32,bone);
 for(const u of [-56,-36,-14,7]){
  k.wall(u,b+.13,4.24,16.54,1.99,k.art.pane('office',1,3));
  k.block(u,b+.2,4.06,17.4,1.28,.21,earth);
 }
 door(k,-14,b+.4,8,2.72);
 for(const s of [-1,1]){
  k.wall(s*(a+.19),0,4.13,d-9,1.76,k.art.pane('office',1,16),s>0?1:3);
  k.block(x+s*(t/2-.41),b-2,0,.72,4.78,clear,0x443b35);
 }
 const title=k.art.tile('cabrito',g=>{
  g.fillStyle='#eee5d7';g.fillRect(0,0,256,64);
  g.strokeStyle='#463932';g.lineWidth=3;g.strokeRect(5,4,246,56);
  type(g,'SOUND CITY',128,26,34,209,'#45302a','500','Georgia');
  type(g,'S    T    U    D    I    O    S',128,47,12,142,'#4a3733');
 },195);
 k.label(x,b+.65,4.53,t-.78,3.11,title);
 k.label(x,b+.8,4.34,9.9,.48,k.art.sign('15464','#42342f','#f8eccb'));
 k.trim(()=>{
  for(const s of [-1,1])for(let i=0;i<5;i++)k.bar([x+s*(t/2-.8),.12,b-6-i*5.5],[x+s*(t/2-.8),clear-.18,b-6-i*5.5],.112,steel);
  for(let i=0;i<4;i++)k.block(x,b-6-i*7,clear-.06,8,1.36,.052,0xfcdfae);
 });
 for(const u of [-64,-45,5]){
  const y=u===-45?11.9:9.38;
  k.shadow(u,b+9,15,12);
  k.canopy(u,b+9,y*.56,4.31,3.88,y*.84,[0x15271e,0x294432,0x536438],u,7);
  k.bar([u,.05,b+9],[u,3,b+9],.24,earth);
 }
 for(const u of [-55,-33,6])hedge(k,u,b+5,15,7,1.13);
 parking(k,-35,b+31,56,2,11);
 k.trim(()=>{for(const u of [l-2,r+2])k.drum(u,b+6,0,.71,.71,1.08,0xedb431,6)});
}

function galpin(k,{w,d,h}){
 const blue=0x164982,b=d/2,ivory=0xeee4c9;
 // Low glass gallery. The broad, thin roof floats on dark paired posts.
 k.block(0,-22,0,w,d-44,h,ivory,k.art.pane('office',1,16),k.art.pane('bay',1,6),0xb8b5ad);
 k.block(-17,40,0,130,46,4.2,glass,k.art.pane('store',1,16),k.art.pane('cafe',1,4));
 k.block(-17,40,4.2,137,59,1.6,ivory,null,null,0xd5cebd);
 k.block(-17,40,4.27,138,59.7,.21,0x967342);
 k.slab(-17,b+1,133,17,ivory,.027);
 for(let i=-4;i<=4;i++){
  const x=-17+i*15.1;
  k.block(x,b+.45,.02,1.01,1.45,4.19,ink);
  k.block(x+.81,b+.81,0,.24,.71,4.21,chrome);
  if(i%2===0)k.block(x,b+4,.14,1.05,1.38,4.18,ink);
 }
 channelLetters(k,'GALPIN',-19,69.92,4.54,5.82,1.24,0x163e6e);
 door(k,-9,b+.54,11,3.22);
 k.block(70,21,0,38,3,4.64,0x85583a);
 k.label(70,22.8,2.55,35,1.7,k.art.sign('Horseless|Carriage','#78412b','#ffebb1','script'));
 k.block(70,26,2.39,36,12,.14,cream);
 door(k,67,22.85,8,2.28);
 const ford=signFace(k,'galpin-oval',150,1,(g,w,h)=>{
  oval(g,w/2,h/2,w*.48,h*.454,'#0c3d7e','#dbe3e9',3);
  oval(g,w/2,h/2,w*.452,h*.395,null,'#e3edff',1.4);
  type(g,'Ford',w*.48,h*.49,39,w*.67,'#fffef3','italic 700','Georgia');
 });
 // The splayed GALPIN letters above the oval follow the 1960s Square sign.
 const x=62,z=b+23;
 k.block(x,z,.06,2.5,2.5,10.8,blue);
 for(const s of [-1,1])ford(x,z+s*1.43,7.72,30,3.75,s>0?0:2);
 const crown=k.art.tile('galpin-crown',g=>{
  g.clearRect(0,0,256,64);
  for(let j=0;j<6;j++){
   g.save();g.translate(35+j*37,28+(j-2.5)**2*1.5);g.rotate((j-2.5)*.085);
   g.fillStyle='#164779';g.fillRect(-17,-23,34,45);
   type(g,'GALPIN'[j],0,1,36,31,'#ffefd0');g.restore();
  }
 },164);
 for(const s of [-1,1])k.label(x,z+1.55*s,11,36,2.56,crown,s>0?0:2);
 k.label(21,b+.19,2.29,11,1.1,k.art.sign('OPEN','#194184','#ffe8b3'));
 for(const s of [-1,1])palm(k,s*86,b+8,12.64+1.27*s,11);
 for(let i=0;i<6;i++){
  const x=i<3?-69+i*15:7+(i-3)*15;
  k.slab(x,b+24,11,19,0xc1bca7,.031);
  parkedCar(k,x,b+24,7+i,[0x913e34,0xead6b7,0x265582,0x4f6760,0x963235,0xecba48][i]);
 }
 k.trim(()=>{
  for(const j of [-1,1]){
   const u=j===-1?-69:37;
   k.bar([u,.05,98],[u,6.7,98],.08,chrome);
   k.bar([u,6.52,98],[u+30,5.71,98],.043,steel);
   for(let i=0;i<10;i++){
    const X=u+i*3,y=6.5-i*.081;
    k.quad([X,y,98],[X+2.82,y-.076,98],[X+1.46,y-.71,98.52],null,[blue,white,0xce4026][i%3]);
   }
  }
 });
}

function assembly(k,{w,d,h}){
 const b=d/2,stone=0xc2baa4,earth=0x9c694f,clay=0xc59060;
 k.slab(0,b+28,w,51,0xa5a58f,.016);
 k.slab(0,b+30,21,63,0xd0c1a6,.029);
 for(const s of [-1,1]){
  k.slab(s*66,b+29,103,53,0x899058,.026);
  for(let i=0;i<2;i++)palm(k,s*(49+i*29),b+29,12.65+i*3,s+i);
  hedge(k,s*56,b+43,76,6,1.24);
 }
 k.period('early',()=>{
  k.block(0,0,0,w,d,h,stone,undefined,k.art.pane('office',2,10),0x978e81);
  k.block(0,0,.15,w+1,d+1,1.2,0x927f69);
  for(const y of [1.42,5.62]){
   k.wall(0,b+.13,y,w-1,2.64,k.art.pane('office',1,16));
   for(const s of [-1,1])for(let i=0;i<41;i++){
    const x=(i+1)*2.89*s;
    k.wall(x,b+.26,y,.55,2.73,undefined,0,i%4?0xc4c1ad:0xe2dbc6);
   }
   k.block(0,b+.38,y+2.62,w+1,1.32,.23,cream);
  }
  for(const s of [-1,1])k.block(s*97,b+.22,.41,4,1,8.8,stone);
  k.block(0,b+.2,4.22,167,1.63,1.56,0xf1e4c9);
  k.period('brick',()=>channelLetters(k,'CHEVROLET',0,b+1.42,4.29,9.88,1.44));
  k.period('photo',()=>channelLetters(k,'GENERAL MOTORS',0,b+1.42,4.29,7.4,1.44,0x143a5f));
  for(const s of [-1,1]){
   k.block(s*17,b,0,14,2.8,3.32,stone);
   k.block(s*15,b+6,.04,1.04,1.04,3.25,steel);
  }
  k.block(0,b+5.21,3.13,45,13,.37,cream);
  door(k,0,b+.6,15,3.03);
  const [u,v,diam]=factoryStack;
  k.drum(u,v,h,diam/2,diam/2,14.5,0x9b7155,12,.72);
  k.drum(u,v,23.21,5.1,5.1,.61,cream,12);
  for(let i=0;i<6;i++){
   const z=-71+i*26;
   k.block(14,z,9.49,199,9,1.02,0x72665d);
   k.wall(14,z+4.62,9.7,188,.68,k.art.pane('office',1,16));
  }
  k.block(101,b+18,.05,17,4,4.56,0x1c4794);
  k.label(101,b+20.25,.43,14,3.92,k.art.sign('GM','#19469c','#fff7cf'));
  for(let j=-2;j<=2;j++)parkedCar(k,-100+j*10,b+20,8-j);
 });
 k.period('modern',()=>{
  for(const [x,z,w,d] of factoryHalls){
   k.block(x,z,0,w,d,7.91,clay,null,null,0xac9681);
   k.block(x,z,.12,w+.31,d+.31,1.18,earth);
   k.block(x,z,7.13,w+2,d+2,.5,cream);
  }
  for(const s of [-1,1]){
   k.wall(s*79,b+.32,.3,80,3.7,k.art.pane('store'));
   k.block(s*79,b+3,4,88,12,.26,0x43595a);
   for(const u of [42,64,92,117])k.block(s*u,b+6,.06,1.6,1.6,4.06,earth);
   door(k,s*79,b+.43,8);
  }
  // The multiplex marks the center of the shopping plaza.
  k.block(0,57,0,48,23,14.5,0x9c4e32);
  for(let i=-3;i<=3;i++)k.block(i*6,69,.06,2.8,1.55,14.27,0xb67c4e);
  k.block(0,74,0,45,11,4.22,glass,k.art.pane('door',1,10));
  k.block(0,76,4.22,59,20,2.04,0x2a524e);
  k.label(0,86.41,4.5,51,1.51,k.art.sign('CINEMAS 16','#19423e','#fff2d3'));
  k.label(0,70.6,7.8,45,3.79,k.art.sign('THE PLANT','#9a452d','#ffdda1','shadow'));
  k.block(93,b+12,.04,39,5,5.2,earth);
  k.label(93,b+14.7,1,33,3,k.art.sign('THE PLANT','#9a452d','#ffdda1','shadow'));
 });
}

const builders={coffee:hearts,squadron,brewery,studio:soundCity,galpin,factory:assembly};
export function buildNorth(k,o){
 const draw=builders[o.kind];
 if(!draw)return false;
 draw(k,o);
 return true;
}
