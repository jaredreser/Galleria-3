import {courtDining} from './encino-court-dining.mjs';
import {musicShop} from './valley-music.mjs';
import {venturaCenterZ} from './road-grid.mjs';
import {palm,shadeTree,hedge,door,parkedCar,cream,white,chrome,ink,steel,glass} from './valley-fixtures.mjs';
import {channelLetters,signFace,type,oval,path,pitchedRoof,cabinet} from './valley-signs.mjs';
import {galleryCourt,innRoof} from './valley-additions-plan.mjs';

function valleyInn(k,{w,d}){
 const {eave,rise}=innRoof,wall=0xe7cf9e,wood=0x4b3222,red=0x852833,slate=0x585445;
 const b=d/2;
 k.block(0,0,0,w,d,eave,wall);
 k.block(0,0,.02,w+.57,d+.79,.46,0x725340);
 pitchedRoof(k,0,0,w+2,d+6,eave,rise,slate,wall,wood);
 for(const s of [-1,1]){
  k.block(s*49,0,3.43,1.36,d+4,.26,wood);
  for(const x of [14,31,49]){
   k.block(s*x,b+.33,.13,1.4,1.39,3.32,wood);
   k.bar([s*x,2.58,b+.46],[s*x-3*s,3.3,b+.46],.16,wood);
   k.bar([s*x,2.58,b+.46],[s*x+3*s,3.3,b+.46],.16,wood);
  }
  for(const u of [23,40]){
   const x=s*u;
   k.block(x,b+.23,.93,11,1.12,1.44,wood);
   k.wall(x,b+.93,1.08,9.77,1.13,k.art.pane('cafe',1,2));
   k.block(x,b+1.16,.79,13,2.48,.24,wood);
   hedge(k,x,b+1.16,12.2,1.68,1.03);
   k.trim(()=>{
    for(let j=0;j<7;j++){
     k.drum(x+j*1.55-4.7,b+1.5,1.01,.58,.71,.13,j%3?0xb03239:0xeacd94,5);
    }
   });
  }
  k.block(s*11.5,b+4,.05,1.26,1.46,2.61,wood);
  k.bar([s*11.5,2.55,b+4],[s*11.5,3.34,b+.55],.095,wood);
  k.wall(s*52.26,2,1.02,42,1.46,k.art.pane('cafe',1,4),s>0?1:3);
  k.block(40*s,-8,2.06,6,7,4.57,0x936242);
  k.block(40*s,-8,6.4,7,8,.22,0xaa7755);
 }
 k.trim(()=>{
  for(let j=0;j<8;j++){
   const t=(j+.5)/8;
   k.bar([-52,eave+t*rise+.014,35*(1-t)],[52,eave+t*rise+.014,35*(1-t)],.032,0x454535);
  }
 });
 door(k,0,b+.38,9,2.48);
 // Wine-red porte cochere with a peaked front and striped valance.
 for(const s of [-1,1]){
  k.quad([0,3.67,b+1],[0,3.52,b+14],[s*12,2.83,b+14],[s*12,2.98,b+1],red);
  k.block(s*11,b+13,0,.67,.74,2.82,wood);
  k.quad([0,3.53,b+14],[s*12,2.83,b+14],[0,2.83,b+14],null,red);
  for(const x of [7,11]){
   k.drum(s*x,b+10,.04,1.53,1.53,.83,0x98563e,8,1.36);
   k.canopy(s*x,b+10,1.25,2.51,2.27,1.23,[0x263823,0x465835,0x758a43],x);
  }
 }
 k.block(0,b+14,2.49,24,1,.36,red);
 k.label(0,b+14.66,2.49,18.28,.63,k.art.sign('Valley Inn','#842530','#ffe7af','script'));
 for(const u of [-22,-10,2,14,24]){
  k.bar([u,5.32,0],[u,9.31,0],.12,ink);
  k.bar([u,8.53,0],[u,4.53,-17],.12,ink);
 }
 cabinet(k,0,0,7.32,53,2.27,k.art.sign('VALLEY INN','#3e4433','#f5dfae','serif'),ink,0,true);
 k.slab(0,b+16,18,32,0xbb9271,.03);
 for(const s of [-1,1]){
  hedge(k,32*s,b+6,28,6,.59);
  shadeTree(k,51*s,b+17,9+s,4+s,8.7);
 }
}


function bowl(k,{w,d,h}){
 const b=d/2,a=w/2,tan=0xd2ae7b,blue=0x214f75,red=0x96342b;
 k.block(0,-7,0,w,d-14,h,tan,undefined,k.art.pane('office',1,8),0xbda383);
 k.block(0,-7,4.58,w+.9,d-13,1.49,0xfbda9f);
 k.block(0,-7,6.08,w+1,d-13,.25,blue);
 k.wall(0,b-13.78,.2,93,3.95,k.art.pane('store',1,14));
 k.block(0,b-9,.03,44,12,3.68,glass,k.art.pane('door',1,6));
 k.block(0,b-4,3.71,w,20,.83,blue);
 k.block(0,b-4,4.31,w+1,20.78,.21,0x80b6bd);
 for(const s of [-1,1]){
  for(const u of [28,46])k.bar([u*s,.08,b-4],[(u+4)*s,3.78,b+5],.32,red);
  k.label(36*s,b+6.3,3.84,23,.61,k.art.sign(s<0?'COFFEE SHOP':'COCKTAILS','#224e70','#fedb9c'));
  hedge(k,s*42,b+14,16,7,.52);
  k.wall(s*(a+.57),0,4.98,59,1.16,k.art.sign('CORBIN BOWL','#eed19a','#154269'),s>0?1:3);
  parkedCar(k,s*32,b+22,s+2);
 }
 k.label(0,b+6.34,3.86,33,.72,k.art.sign('CORBIN BOWL','#224e70','#fff6d6','serif'));
 // The 1958 rooftop sign has two raked uprights, a sweeping blue
 // panel, script name and four separate round BOWL cabinets.
 for(const u of [-21,18]){
  k.bar([u,6.15,b-32],[u+4.2,14.53,b-32],.31,blue);
  k.bar([u-8,6.17,b-45],[u+2.4,11.91,b-32],.16,steel);
  k.bar([u+4,6.14,b-32],[u,10.11,b-32],.147,blue);
 }
 const script=signFace(k,'corbin-neon',192,2,g=>{
  const wing=[[5,47],[79,29],[174,20],[156,81],[40,80]];
  path(g,wing,'#215386','#102c47',4);
  path(g,wing,null,'#86e2ff',1.74);
  oval(g,92,53,36,36,'#18283e','#4183ae',1.45);
  for(const [x,y] of [[78,31],[84,26],[89,33]])oval(g,x,y,2.57,2.57,'#ffe59f');
  path(g,[[142,28],[135,19,143,6,148,7],[154,9,151,19,150,25],[161,43,156,62,138,59],[131,52,136,39]],'#fff9d7','#18283e',1.69);
  for(const y of [24,28])path(g,[[140,y],[151,y+1]],null,'#cb382f',2.47,false);
  g.save();g.translate(81,52);g.rotate(-.15);
  type(g,'Corbin',-1,3,45,137,'#833534','italic 700','Georgia');
  type(g,'Corbin',0,0,45,134,'#ffba85','italic 700','Georgia');
  g.restore();
 });
 for(const s of [-1,1])script(0,b-32+s*.87,8.36,59,6.22,s>0?0:2);
 for(const [i,c] of [...'BOWL'].entries()){
  const u=(i-1.5)*10.6;
  const badge=signFace(k,'bowl-'+c,68,1,g=>{
   oval(g,30,28,28,26,'#fff7cf','#19446b',2.85);
   type(g,c,30,29,39,34,'#245182');
  });
  k.bar([u,8.61,b-32],[u,11.1,b-32],.27,blue);
  for(const s of [-1,1])badge(u*s,b-32+s*1.43,7.31,10.82,3.31,s>0?0:2);
 }
 for(const x of [-46,44])palm(k,x,b-14,15+(x<0?2:0),x,-2);
 k.slab(0,b+10,41,15,0xbaab89,.025,true);
}

// Small carved horses on two alternating lifts. Tangent, vertical and
// radial axes are in metres, so the anatomy stays proportional on the grid.
function horse(k,x,z,a,i){
 const c=Math.cos(a),s=Math.sin(a),r=8.9;
 const p=(u,y,v=0)=>[x+c*u/.31+s*(r+v/.31),y,z-s*u/.31+c*(r+v/.31)];
 const coat=[0xffefd0,0xbc6233,0xe3cd98,0x443636,0xf3dfb3,0xa05532,0xf3e5ba,0x784738][i];
 const mane=i===3?0x342524:i%2?0x502d20:0xb18b57,hoof=0x302a2a,gold=0xffbf43,red=i%2?0xb43d2d:0x27687d;
 // Taper at the shoulder and neck. Add a sloping brow, nose and jaw.
 const torso=[[-.7,1.46,.11,.13],[-.46,1.42,.29,.27],[.03,1.4,.33,.28],[.41,1.44,.29,.24],[.57,1.54,.12,.13]];
 const neck=[[.31,1.52,.29,.24],[.53,1.78,.236,.164],[.61,2.03,.19,.14],[.7,2.11,.114,.116]];
 function form(rows,vertical=false){
  function point(j,k){
   const [u,y,t,w]=rows[j],h=Math.sin(k*Math.PI/3)*t;
   return p(u+(vertical?h:0),y+(vertical?0:h),w*Math.cos(k*Math.PI/3));
  }
  for(let j=0;j<rows.length-1;j++)for(let l=0;l<6;l++)k.quad(point(j,l),point(j+1,l),point(j+1,l+1),point(j,l+1),coat);
  for(const j of [0,rows.length-1]){
   k.quad(point(j,0),point(j,1),point(j,2),point(j,3),coat);
   k.quad(point(j,0),point(j,3),point(j,4),point(j,5),coat);
  }
 }
 form(torso);form(neck,true);
 form([[.54,2,.106,.1],[.735,2.017,.194,.132],[.974,1.847,.123,.088],[1.067,1.798,.116,.073]]);
 for(const side of [-1,1]){
  k.quad(p(.596,2.09,.1*side),p(.56,2.35,.106*side),p(.74,2.12,.08*side),null,coat);
  k.bar(p(.77,2.043,.14*side),p(.807,2.042,.14*side),.051,hoof);
  k.bar(p(.905,1.75,.092*side),p(1.02,1.937,.092*side),.046,red);
  k.bar(p(.736,2.163,.108*side),p(.776,1.89,.127*side),.039,red);
  k.bar(p(.96,1.81,.129*side),p(.06,1.708,.3*side),.022,mane);
  const saddle=side*.27;
  k.quad(p(-.4,1.41,saddle),p(.21,1.37,saddle),p(.23,1.76,.15*side),p(-.38,1.75,.17*side),red);
  k.bar(p(-.39,1.4,saddle),p(.21,1.36,saddle),.038,gold);
  k.bar(p(-.08,1.56,.31*side),p(-.1,1.22,.31*side),.035,mane);
  k.bar(p(-.18,1.21,.31*side),p(.04,1.21,.31*side),.055,gold);
  for(const front of [false,true]){
   const forward=side===(i%2?1:-1),t=.175*side;
   const joint=front?p(.4,1.34,t):p(-.47,1.42,t);
   const knee=front?p(forward?.77:.41,forward?1.12:.94,t):p(forward?-.54:-.77,.95,t);
   const toe=front?p(forward?.798:.179,forward?.81:.59,t):p(forward?-.31:-.92,forward?.58:.72,t);
   k.bar(joint,knee,.128,coat);k.bar(knee,toe,.087,coat);
   k.bar(toe,[toe[0]+.21*c,toe[1]-.086,toe[2]-.21*s],.113,hoof);
  }
 }
 k.bar(p(-.365,1.72),p(.15,1.74),.195,mane);
 k.bar(p(-.62,1.57),p(-.9,1.35),.15,mane);
 k.bar(p(-.9,1.35),p(-1.03,.89),.109,mane);
 for(let j=0;j<6;j++)k.bar(p(.19+.054*j,1.77+.067*j),p(.045+.053*j,1.65+.074*j),.094,mane);
}

function merryGoRound(k){
 const {center:x,depth:z,radius:r}=galleryCourt,ruby=0xa22c31,brass=0xc68b45,pink=0xea8594;
 const pt=(a,r,h)=>[x+Math.sin(a)*r,h,z+Math.cos(a)*r];
 k.shadow(x,z,37,31);
 k.drum(x,z,.032,r,r,.25,0x364b61,24);
 k.drum(x,z,.282,r,r,.086,brass,24);
 // The fence stays still as the platform, figures and valance rotate.
 for(let i=0;i<24;i++){
  const a=i*Math.PI/12,b=a+Math.PI/12;
  k.bar(pt(a,r+.37,.09),pt(a,r+.37,1.01),.052,chrome);
  k.bar(pt(a,r+.37,1.01),pt(b,r+.37,1.01),.063,white);
  k.bar(pt(a,r+.37,.28),pt(b,r+.37,.28),.061,chrome);
  k.trim(()=>{
   for(let q=1;q<=3;q++){
    const t=a+(b-a)*q/4;
    k.bar(pt(t,r+.37,.09),pt(t,r+.37,1.02),.029,chrome);
   }
  });
 }
 const festoon=k.art.tile('carousel-bulbs',g=>{
  g.fillStyle='#93502b';g.fillRect(0,0,256,64);
  for(let i=0;i<8;i++){
   const u=19.5+31*i;
   oval(g,u,32,15,27,'#ecad4b');
   oval(g,u,32,10,21,'#fff2b6');
   oval(g,u,32,6,13,'#fffef2');
  }
 },112);
 const mirror=k.art.tile('carousel-mirror',g=>{
  g.fillStyle='#273c53';g.fillRect(0,0,256,64);
  path(g,[[129,2],[249,32],[129,62],[7,32]],'#f3db99','#b57625',5);
  path(g,[[129,9],[217,32],[129,55],[37,32]],'#add6df','#fff4ce',3);
  path(g,[[134,15],[172,24],[80,40]],'#fff7ce');
  for(const x of [21,235])oval(g,x,32,9,3,'#ee392c');
 },71);
 const valance=k.art.tile('merry-go-round',g=>{
  g.clearRect(0,0,256,64);
  const gold='#e9af4b',cream='#fff2cb',rust='#922d32';
  path(g,[[0,8],[52,20,83,11],[126,-5,173,11],[208,21,256,8],[256,51],[197,33,147,55],[125,66,95,55],[50,35,0,51]],cream,rust,4);
  oval(g,128,30,77,21,cream,gold,5);oval(g,128,30,62,16,'#36576b',rust,3);
  for(const x of [21,235])oval(g,x,30,15,13,rust,gold,4);
  for(let i=0;i<9;i++)oval(g,76+i*13,27+6*Math.cos(i*.8),4.74,5.8,i%2?gold:'#f47669');
 },143);
 k.turntable(x,z,'canopy',()=>{
  k.drum(x,z,.37,4.2,4.2,3.04,ruby,12,.74);
  for(const y of [.42,1,2,3.24])k.drum(x,z,y,4.4-.28*y,4.4-.28*y,.12,brass,12,1);
  k.drum(x,z,3.39,r,r,.38,0xe5b45a,16);
  // Mirrors and warm lamps follow the spindle. Each string of eight
  // bulbs is a single quad in the already rotating valance batch.
  for(let j=0;j<12;j++){
   const a=(j+.5)*Math.PI/6;
   k.label(x+4*Math.sin(a),z+4*Math.cos(a),.68,1.81,1.12,mirror,0,white,a);
  }
  for(let j=0;j<16;j++){
   const a=j*Math.PI/8,b=a+Math.PI/8,mid=(a+b)/2;
   const q=(r,u)=>[x+r*Math.sin(a)+u*Math.cos(a),3.376,z+r*Math.cos(a)-u*Math.sin(a)];
   k.lightPanel(q(4,.19),q(13.2,.19),q(13.2,-.19),q(4,-.19),festoon);
   k.label(x+13.49*Math.sin(mid),z+13.49*Math.cos(mid),3.05,5.21,.105,festoon,0,white,mid);
   k.quad(pt(a,r+.2,3.68),pt(b,r+.2,3.68),pt(b,1.21,5.4),pt(a,1.21,5.4),j%2?pink:cream,k.art.blank,true);
   k.bar(pt(a,r+.16,3.69),pt(a,1.21,5.43),.045,cream);
   k.label(x+13.58*Math.sin((a+b)/2),z+13.58*Math.cos((a+b)/2),3.1,5.53,.93,valance,0,white,(a+b)/2);
   k.bar(pt(a,3.55,1.86),pt(b,3.25,3.28),.2,j%2?brass:cream);
   if(j%2===0)k.bar(pt(a,8.9,.34),pt(a,8.9,3.52),.066,brass);
  }
  k.drum(x,z,5.4,1.2,1.2,.22,brass,10,.42);
  k.drum(x,z,5.62,.59,.59,.2,cream,8,.12);
 });
 for(let j=0;j<2;j++)k.turntable(x,z,j?'odd':'even',()=>{
  for(let i=j;i<8;i+=2)horse(k,x,z,i*Math.PI/4,i);
 });
}

function encinoPlace(k,{x,z,w,h}){
 const {wing,arc,entry}=galleryCourt;
 const tile=0xb49079,blue=0x315569,yellow=0xefb230,plaster=0xeee1c9;
 // A U-shaped arcade, open to the sky. Glass railings on the middle
 // level and a yellow canopy lead back to the central stair turret.
 k.slab(0,7,w+8,93,tile,.023);
 k.block(0,-26,0,w,26,h,plaster);
 for(const [y,ht] of [[.12,3.17],[3.76,2.36],[7.38,2.19]]){
  k.wall(0,-12.79,y,99,ht,k.art.pane('store',1,16));
  for(const s of [-1,1]){
   if(y<1)k.block(s*wing,12,0,18,54,h,plaster);
   k.wall(33.82*s,13,y,48,ht,k.art.pane('cafe',1,6),s>0?3:1);
   k.wall(s*wing,39.13,y,16.2,ht,k.art.pane('cafe',1,4));
  }
 }
 for(const y of [3.02,6.15,9.53]){
  k.block(0,-11,y,84,11,.48,plaster);
  for(const s of [-1,1]){
   k.block(s*40,14,y,23,55,.54,plaster);
   k.block(s*wing,38,y,19,4,.51,plaster);
  }
 }
 for(const s of [-1,1]){
  for(let j=0;j<5;j++){
   k.block((j+1)*9*s,-11,.05,1.06,2,h,white);
   k.block(32*s,j*11-8,.05,1.72,1.34,h,white);
  }
  k.block(s*33,29,0,5,5,10.26,plaster);
  k.block(s*33,29,9.12,6,6,.25,white);
  for(const y of [3.36,4.23]){
   k.bar([s*29,y,-5],[s*29,y,40],.055,ink);
   k.bar([s*8,y,-5],[s*29,y,-5],.055,ink);
  }
  for(let j=0;j<6;j++){
   k.bar([s*29,3.39,-5+j*9],[s*29,4.25,-5+j*9],.05,ink);
   k.bar([s*(8+j*4.2),3.39,-5],[s*(8+j*4.2),4.25,-5],.05,ink);
  }
  if(s<0)for(let j=0;j<14;j++){
   const x=wing*s-8.4+j*1.2;
   k.quad([x,2.47,46],[x+1.2,2.47,46],[x+1.2,3.14,39],[x,3.14,39],j%2?blue:white);
  }
  door(k,s*wing,39.25,7,2.41);
 }
 k.drum(12,-16,3.45,10.6,10.6,7.18,plaster,24);
 k.drum(12,-16,10.63,11,11,.43,cream,24,.67);
 k.drum(12,-16,11.06,7.38,7.38,.65,plaster,16,.71);
 k.drum(12,-16,11.71,5.23,5.23,.21,cream,16,.18);
 door(k,12,-12.6,10,2.62);
 for(let i=0;i<10;i++){
  const p=(j,v)=>[12-5.3*Math.cos(j*.31416),2.8+1.81*Math.sin(j*.31416)-.029*v,v-5];
  k.quad(p(i,20),p(i+1,20),p(i+1,-8),p(i,-8),i%2?0xffca4e:yellow);
 }
 for(const s of [-1,1])k.bar([12+5.3*s,.11,14],[12+5.3*s,2.22,14],.095,ink);
 const pt=(a,r,y)=>[arc*r*Math.sin(a),y,7+32*r*Math.cos(a)];
 for(let i=0;i<48;i++){
  const a=i*Math.PI/24,b=a+Math.PI/24;
  for(const r of [1,.86])k.quad(pt(a,r,9.05),pt(b,r,9.05),pt(b,r,10.26),pt(a,r,10.26),r===1?plaster:cream);
  for(const y of [9.05,10.26])k.quad(pt(a,.86,y),pt(b,.86,y),pt(b,1,y),pt(a,1,y),plaster);
 }
 // Follow the sweep of the beam with individually placed letters.
 for(const [i,ch] of [...'ENCINO PLACE'].entries()){
  const a=(i-5.5)*.087;
  channelLetters(k,ch,(arc+.6)*Math.sin(a),7+32.46*Math.cos(a),9.18,2.7,.91,0x483631);
 }
 for(const s of [-1,1]){
  k.drum(s*30,41,0,6,6,.59,cream,14);
  k.disk(s*30,41,.62,5.6,5.6,0x89644c);
  palm(k,s*30,41,12.4+s,6+s);
  k.bar([s*23,.05,34],[s*23,3.49,34],.102,ink);
  k.drum(s*23,34,3.36,1.23,1.23,.65,0xf3deb3,6,1.22);
  k.drum(s*23,34,4.01,1.84,1.84,.26,ink,6,.12);
 }
 k.block(24,8,.1,16,12,.33,cream);
 hedge(k,24,8,14,10,.81);
 k.trim(()=>{
  for(let i=0;i<10;i++)k.canopy(18+i*1.25,11,.91,1.02,1.21,.37,[0xad3538,0xe05d32,0xffb633],i,5,false);
  for(let i=0;i<3;i++){
   const v=16+7*i;
   k.block(-27,v,.04,3.7,6.88,.53,0x5a4739);
   k.block(-29,v,.11,.44,6.88,1.04,0x715447);
  }
 });
 courtDining(k,wing);
 merryGoRound(k);
 // Keep the arcade just east of Marshalls, clear of the dam jump approach.
 const half=galleryCourt.post;
 const edge=u=>venturaCenterZ(x+u)-z-40;
 function strip(l,r,y,color){
  k.quad([l,y,edge(l)],[r,y,edge(r)],[r,y,52],[l,y,52],color);
 }
 strip(-half-1.5,half+1.5,.021,0xc39d84);
 for(const s of [-1,1]){
  strip(s*half-.5,s*half+.5,.028,0xf4d997);
  hedge(k,s*(half-1),56,3.5,7,.58);
  k.block(s*half,entry,.04,1.6,2,4.18,cream);
  k.block(s*half,entry,.04,2.1,2.35,.41,tile);
  k.block(s*half,entry,4.05,2.1,2.35,.17,tile);
 }
 // Keep both faces out in front of the supports.
 const panel=k.art.tile('encino-entry',g=>{
  g.fillStyle='#f8edcf';g.fillRect(0,0,256,64);
  g.fillStyle='#c68d55';g.fillRect(4,6,248,3);g.fillRect(4,55,248,3);
  type(g,'Encino Place',128,31,42,216,'#593423','italic bold','Georgia, serif');
 },224);
 cabinet(k,0,entry,4.22,2*(half+1),1.2,panel,cream,0,true,2.2);
}
const builders={inn:valleyInn,bowl,carousel:encinoPlace,music:musicShop};
export function buildVenturaWest(k,o){
 const draw=builders[o.kind];
 if(!draw)return false;
 draw(k,o);
 return true;
}
