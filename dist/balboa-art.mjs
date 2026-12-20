import {path,type,oval} from './valley-signs.mjs';

// The surviving Granada Hills lightbox has two very different alphabets.
// The red caps are cut at angles, including both of the mismatched Fs.
// ARCADE has ball terminals and little spurs halfway down each stem.
function arcadeMarquee(g){
 g.fillStyle='#fffaf4';g.fillRect(0,0,256,64);
 const letters={
  F:[[[0,3],[12,0],[12,6],[5,7],[5,15],[10,14],[10,20],[5,21],[5,37],[1,35]]],
  A:[[[0,35],[3,2],[11,0],[13,36],[9,34],[8,27],[4,26],[3,34]],[[5,21],[8,21],[6.6,9]]],
  M:[[[0,35],[0,3],[4,0],[8,19],[12,5],[15,7],[15,35],[11,37],[11,24],[8,34],[4,23],[4,37]]],
  I:[[[0,2],[4.6,0],[5.6,34],[1,33]]],
  L:[[[0,3],[5,0],[5,29],[10,28],[11,32],[2,35]]],
  Y:[[[0,6],[4,5],[8,17],[10,0],[15,1],[10,25],[11,36],[6,34],[6,26]]],
  U:[[[0,2],[4,0],[4,26],[5,33,7,26],[7,0],[11,2],[11,27],[11,36,5.6,36],[0,36,0,27]]],
  N:[[[0,2],[4,0],[8,17],[8,-1],[12,2],[12,34],[8,37],[4,21],[4,36],[1,34]]]
 };
 for(const [ch,x,angle] of [['F',11,-.14],['A',24,-.025],['M',38,.016],['I',54,-.045],['L',61,-.086],['Y',71,.107],['F',89,-.15],['U',103,-.013],['N',116,-.06]]){
  g.save();g.translate(10+(x-10)*.957,14);g.rotate(angle);g.scale(.88,1);
  letters[ch].forEach((p,i)=>path(g,p,i?'#fffaf4':'#df231c'));
  g.restore();
 }
 const blue='#131f4b',line=(p,w=3.1)=>path(g,p,null,blue,w,false);
 g.lineCap='round';g.lineJoin='round';
 function terminal(x,y){oval(g,x,y,1.73,2.37,blue)}
 function foot(x,y){line([[x-3,y],[x+3,y]],2.1);terminal(x-3,y);terminal(x+3,y)}
 for(const [ch,x] of [['A',134],['R',154],['C',174],['A',192],['D',212],['E',231]]){
  g.save();g.translate(x,14);g.scale(.94,1);
  if(ch==='A'){
   line([[1,36],[8,0],[16,36]]);line([[5,20],[12,20]],2);
   foot(1,36);foot(16,36);foot(8,0);
  }else if(ch==='C'){
   line([[13,7],[12,-4,1,-3,1,18],[1,37,11,41,14,31]],3.6);
   line([[13,0],[13,11]],2.4);terminal(14,0);terminal(13,11);terminal(14,31);
  }else{
   line([[3,0],[3,36]],3.5);foot(3,0);foot(3,36);
   path(g,[[0,18],[3,15],[6,18],[3,21]],blue);
   if(ch==='D')line([[3,0],[11,-2,14,4,14,18],[14,32,11,38,3,36]],3.4);
   if(ch==='R'){
    line([[3,0],[17,-4,17,19,6,18],[3,18]]);
    line([[6,18],[13,17,10,39,15,36]]);terminal(15,36);
   }
   if(ch==='E'){
    line([[4,0],[12,0],[14,7]]);line([[4,36],[12,36],[14,29]]);
    line([[4,18],[10,18]],2.6);terminal(14,7);terminal(14,29);terminal(10,18);
   }
  }
  g.restore();
 }
}
function comicMarquee(g){
 g.clearRect(0,0,256,64);
 const points=[];
 for(let i=0;i<50;i++){
  const a=i*Math.PI/25,r=i%2?.76:1;
  points.push([128+119*Math.cos(a)*r,32+26.4*Math.sin(a)*r]);
 }
 path(g,points,'#ee372b','#172142',2);
 for(let i=0;i<52;i++){
  const a=i*Math.PI/26;
  oval(g,128+90*Math.cos(a),32+20*Math.sin(a),1.2,1.2,'#8f233a');
 }
 g.translate(128,31);g.rotate(-.026);g.transform(1,0,-.126,1,0,0);
 g.font='900 44px Arial,sans-serif';g.scale(208/g.measureText('COMIC KID').width,1);
 g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';
 for(const [x,y,border,width,ink] of [[2,3,'#131e39',8,'#131e39'],[0,0,'#fff6d4',6,'#ffcc22'],[0,0,'#131e39',3.5,'#ffda32']]){
  g.strokeStyle=border;g.lineWidth=width;g.strokeText('COMIC KID',x,y);g.fillStyle=ink;g.fillText('COMIC KID',x,y);
 }
}
// A packed strip is still a single texture sample per screen. Use inset
// coordinates for every cell to keep unrelated art out of the mip levels.
function strip(k,id,width,draw){
 const [l,b,r,t]=k.art.tile(id,g=>{
  g.scale(256/(width+8),1);
  g.fillStyle='#111420';g.fillRect(0,0,width+8,64);g.translate(4,4);draw(g);
 },width+8);
 return (x,y,w,h)=>[l+x/width*(r-l),t-(y+h)/56*(t-b),l+(x+w)/width*(r-l),t-y/56*(t-b)];
}
function windows(k){
 const crop=strip(k,'balboa-windows',112,g=>{
  type(g,'ATM',24,9,15,42,'#59ff77','700');
  type(g,'OPEN',79,9,15,52,'#fe5e37','700');
  g.fillStyle='#f4e8c5';g.fillRect(0,18,47,16);
  type(g,'10363',24,26.5,15,41,'#191621','italic 900');
  type(g,'CHANGE',81,26,13,57,'#ffcc3f');
  g.fillStyle='#ad1c26';g.fillRect(0,37,112,19);
  type(g,'S N A C K S',56,47,16,101,'#fff1d2');
 });
 return {atm:crop(1,1,46,15),open:crop(51,1,58,15),number:crop(2,19,43,14),
  change:crop(50,19,60,14),snacks:crop(1,39,110,16)};
}
function skyline(g){
 for(const [y,col] of [[0,'#341f3a'],[9,'#8e2847'],[14,'#ef473d'],[20,'#ff843d'],[25,'#ffc251']]){
  g.fillStyle=col;g.fillRect(0,y,256,64-y);
 }
 oval(g,68,32,17,17,'#ffdf67');
 for(let i=0;i<22;i++){
  const x=i*12,y=17+((i+12)*(i+4)*5)%23;
  g.fillStyle='#101320';g.fillRect(x,y,14,60-y);
  if(i%3===0){g.fillRect(x+4,y-3,6,4);g.fillRect(x+7,y-6,1,6)}
  g.fillStyle='#ffbf46';
  for(let j=0;j<3;j++)for(let yy=y+3;yy<55;yy+=4)if((yy*3+i+j*5)%11<6)g.fillRect(x+2+j*3.6,yy,1.55,2.1);
 }
}

// Small original cabinet designs. These are luminous scenery, so the
// arcade adds no new per-frame canvas paints or moving lights.
function games(k){
 const names=['NOVA','RUSH','WAVE','PEAK','TILT','VOLT'];
 const ink=['#f03578','#f79531','#29cafd','#4aedb5','#8564f6','#dc294a'];
 const crop=strip(k,'balboa-games',228,g=>{
  for(let i=0;i<6;i++){
   g.save();g.translate(i*38,0);
   const tint=ink[i],accent=ink[(i+3)%6];
   g.fillStyle=tint;g.fillRect(1,0,36,13);
   type(g,names[i],19,7,12,32,'#fffbd4','italic 900');
   g.fillStyle='#101328';g.fillRect(1,16,36,32);
   for(let j=0;j<19;j++){
    g.fillStyle=j%2?tint:'#fffae2';g.fillRect(4+(j*19+i)%29,19+(j*j*5)%23,1,1);
   }
   if(i%3===0){
    oval(g,17,29,6,6,tint);path(g,[[6,32],[27,26]],null,accent,1,false);
    path(g,[[25,35],[29,42],[25,41],[21,42]],'#fffbda');
    for(let j=0;j<3;j++){g.fillStyle=tint;g.fillRect(25,25+j*3,1,2)}
   }else if(i%3===1){
    oval(g,23,27,6,6,tint);
    path(g,[[3,31],[11,25],[16,31],[20,26],[29,31],[35,28],[35,43],[3,43]],accent);
    path(g,[[7,44],[19,31],[21,31],[31,44]],'#292346');
    g.fillStyle='#ffdf51';g.fillRect(14,39,9,4);g.fillRect(16,37,5,2);
   }else{
    for(let j=0;j<4;j++)for(let q=0;q<6;q++)if((q+j*i)%5!==2){
     g.fillStyle=j%2?tint:accent;g.fillRect(4+q*5,20+j*4,4,3);
    }
    g.fillStyle='#fffae2';g.fillRect(23,37,2,2);g.fillRect(11,42,11,2);
   }
   g.fillStyle='#362f4c';g.fillRect(3,49,32,7);
   for(const x of [12,22]){g.fillStyle='#ff4720';g.fillRect(x,50,4,5)}
   g.restore();
  }
 });
 return names.map((_,i)=>({panel:crop(i*38+2,1,34,11),screen:crop(i*38+2,17,34,29),coins:crop(i*38+4,50,30,5)}));
}
export function arcadeArt(k){
 return {title:k.art.tile('family-fun-arcade',arcadeMarquee),street:k.art.tile('arcade-sunset',skyline,166),
  games:games(k),...windows(k)};
}
export function comicArt(k){
 const names=['ORBIT','BOOM!','DUSK','BOLT','HAZE','REX','VOID','SUN'];
 const crop=strip(k,'comic-covers',200,g=>{
  const c=['#10aab2','#fb5538','#4780cc','#eba828','#773682','#299664','#c83354','#ffd832'];
  names.forEach((name,i)=>{
   g.save();g.translate(i*25+1,0);
   g.fillStyle=c[i];g.fillRect(0,0,23,35);
   g.fillStyle='#1d2340';g.fillRect(1,1,21,8);
   type(g,name,11.5,5.5,9,20,'#fff9c5','italic 900');
   oval(g,12,21,8,9,c[(i+3)%8]);
   if(i===0){
    oval(g,10,21,6.4,6.4,'#6e3783');path(g,[[2,25],[16,22],[21,16]],null,'#fff3b1',2,false);
   }else if(i===1){
    path(g,[[3,17],[9,18],[11,11],[14,17],[20,14],[16,22],[21,26],[13,25],[8,31],[8,26],[1,25],[6,22]],'#fff19d','#151b31');
   }else if(i===5){
    path(g,[[4,29],[7,13],[15,12],[21,18],[14,20],[11,18],[16,23],[13,31]],'#223d32');
    oval(g,12,15,1,1,'#f7e23a');
   }else if(i===7){
    oval(g,12,21,6,6,'#fffec7');
    for(let j=0;j<4;j++)g.fillRect(0,22+3*j,23,j*.55+1);
   }else if(i===3){
    path(g,[[14,10],[5,23],[10,22],[8,32],[19,17],[14,18]],'#ffe885','#191332',.8);
   }else if(i===4){
    path(g,[[10,12],[19,22],[11,29],[3,21]],'#3d2856','#ffe0b7',1.3);
    oval(g,11,21,5,2,'#ffb52c');oval(g,11,21,1.3,2,'#341b52');
   }else{
    path(g,[[2,30],[12,14],[16,27],[22,31]],'#17223f');oval(g,12,21,1.7,1.7,'#faf0c0');
   }
   g.fillStyle='#fffbeb';g.fillRect(1,29,6,5);
   for(const x of [2,3,4,6]){g.fillStyle='#361b31';g.fillRect(x,30,.58,3)}
   g.restore();
  });
  g.fillStyle='#ae1f20';g.fillRect(0,38,98,18);
  type(g,'NEW THIS WEEK',49,48,15,92,'#fff5d1');
  g.fillStyle='#153569';g.fillRect(101,38,99,18);
  type(g,'BACK ISSUES',150,48,15,92,'#ffedcb');
 });
 const books=strip(k,'back-issues',104,g=>{
  const c=['#2a3549','#c56c41','#f5cc66','#3f7e78','#8d403c','#ecd898'];
  for(let i=0;i<34;i++){
   const y=i%2*28,x=i%17*4,h=16+i*7%11;
   g.fillStyle=c[(i+Math.floor(i/4)*3)%c.length];g.fillRect(x,y+27-h,3.54,h);
   g.fillStyle=c[5];g.fillRect(x,y+29-h,3.54,1);g.fillRect(x,y+22,3.54,2);
  }
  g.fillStyle='#f8bf38';g.fillRect(70,0,34,56);
  path(g,[[71,39],[78,29],[71,16],[81,20],[84,3],[90,19],[101,8],[96,25],[103,32],[94,34],[95,48],[86,39],[80,53],[80,36]],'#c6222d','#151c3b',1.4);
  g.translate(87,28);g.rotate(-.22);
  type(g,'POW!',0,1,16,30,'#191c38','italic 900');type(g,'POW!',0,-1,16,30,'#fff8db','italic 900');
 });
 return {title:k.art.tile('comic-kid',comicMarquee),covers:names.map((_,i)=>crop(25*i+1.5,1,22,33)),
  spines:[books(1,1,66,26),books(1,29,66,26)],poster:books(71,1,32,54),
  rack:crop(1,1,198,33),arrivals:crop(1,39,96,16),back:crop(102,39,97,16),open:windows(k).open};
}
