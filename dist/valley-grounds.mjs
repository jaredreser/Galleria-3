// Three landmarks away from Ventura. The building turns its concrete
// sunshades to the freeway. The diamond and gardens face opposite sides
// of Hayvenhurst. Horizontal dimensions are in .31 m grid units.
import {chrome,steel,white,cream,door,shadeTree,hedge} from './valley-fixtures.mjs';

function headquarters(k,{w,d,h}){
 const glass=0x273d43,concrete=0xc8c3b5,lime=0x738043,wall=0xe2dbc9;
 const a=w/2,b=d/2;
 k.slab(0,0,w+10,d+47,lime,.014,true);
 k.shadow(0,1,w+17,d+9,true);
 k.slab(0,b+10,w,16,0xc3bca5,.025);
 k.block(0,0,0,w-12,d-12,h-.84,glass);
 // The end spandrels of a precast screen flare in two steps. Each
 // return gets its own side face so the apertures work at grazing angles.
 function face(side,half,depth,count){
  const dx=[1,0,-1,0][side],dz=[0,-1,0,1][side];
  const p=(u,y,v)=>[u*dx-v*dz,y,u*dz+v*dx];
  const pitch=2*(half-1.9)/count;
  for(let i=0;i<=count;i++){
   const x=pitch*(i-count*.5),wide=1.67;
   for(const [y,top,v,f,t] of [[.08,4.26,depth-3.1,depth-2.46,2.12],[4.26,8.29,depth-2.41,depth-.64,wide],[8.29,12.34,depth-.64,depth+1.04,wide]]){
    if(y<1&&i%2===1)continue;
    const lo=x-t,hi=x+t;
    k.quad(p(lo,y,v),p(hi,y,v),p(hi+.36,top,f),p(lo-.36,top,f),wall);
    for(const s of [-1,1]){
     const u=x+s*t,z=u+s*.36;
     const q=[p(u,y,v),p(u,y,depth-6.2),p(z,top,depth-6.2),p(z,top,f)];
     if(s<0)q.reverse();
     k.quad(...q,concrete);
    }
   }
  }
  const x=(depth-5.94)*-dz,z=(depth-5.94)*dx;
  k.trim(()=>{
   for(const y of [1.07,5.38,9.45])k.wall(x,z,y,half*2-12,2.44,k.art.pane('office',1,8),side);
  });
 }
 face(0,a,b,16);face(1,b,a,9);face(2,a,b,16);face(3,b,a,9);
 for(const [y,f,depth] of [[.13,-3.2,.34],[3.36,-2.28,1.27],[7.29,-.48,1.37],[11.25,1.39,2.39]]){
  k.block(0,0,y,w+2*f,d+2*f,depth,concrete,null,null,0xada89d);
  k.block(0,0,y+depth-.16,w+2*f+.24,d+2*f+.24,.16,wall);
 }
 k.slab(0,0,w-6,d-6,0x928e87,h-.43,true);
 k.block(-a*.42,-b*.25,h-.51,40,32,.51,concrete);
 k.block(0,0,3.97,w-5.9,d-5.9,3.63,glass);
 door(k,0,b-5.76,17,3.16);
 // Raised letters in a warm orange lozenge framed by the lemon trees.
 const name=k.art.tile('citrus',g=>{
  g.fillStyle='#174367';g.fillRect(0,0,256,64);
  g.fillStyle='#ffc43b';g.beginPath();g.ellipse(42,34,24,21,-.4,0,Math.PI*2);g.fill();
  g.fillStyle='#96c758';g.beginPath();g.ellipse(57,11,16,5,-.42,0,Math.PI*2);g.fill();
  g.font='italic 900 53px Georgia, serif';g.textAlign='center';g.textBaseline='middle';
  g.fillStyle='#fffae6';g.fillText('Sunkist',154,35,161);
 });
 k.block(37,b+15,.22,34,4,2.11,wall);
 k.label(37,b+17.12,.57,31.2,1.48,name);
 k.label(0,b+1.53,11.49,36,1.83,name);
 for(const s of [-1,1])k.label(s*(a+1.55),0,11.49,33,1.86,name,s===1?1:3);
 for(const u of [-63,-35,63])shadeTree(k,u,b+15,8.7+u%3,7,false,10);
 k.trim(()=>{
  for(const s of [-1,1]){
   hedge(k,s*48,b+6,69,7.5,1.14);
   for(let i=0;i<4;i++){
    const u=s*(19+17*i);
    k.canopy(u,b+7,1.47,7.5,5,2.3,[0x375132,0x597839,0x88a244],i,7,false);
    for(let j=0;j<5;j++)k.drum(u+Math.sin(j*5)*4.1,b+10,1.35+.58*Math.cos(j),.49,.45,.23,0xef9420,5);
   }
  }
 });
}


// A single youth diamond. Leave the opening between the dugouts accessible
// from the walk. Long, uninterrupted chalk lines stay legible in flight.
function littleLeague(k,{w,d}){
 const field=0x79934d,soil=0xc88450,net=0x627672,green=0x215743,lemon=0xf2cd5c;
 const a=w/2,b=d/2,plate=41,step=27;
 k.slab(0,0,w,d,field,.013,true);
 function turf(x,z,r,y,color){k.disk(x,z,y,r,r,color,18)}
 const ray=(angle,r,y)=>[Math.sin(angle)*r,y,plate-Math.cos(angle)*r];
 function band(start,end,r,width,y,col){
  for(let i=0;i<28;i++){
   const u=start+(end-start)*i/28,v=start+(end-start)*(i+1)/28;
   k.quad(ray(u,r,y),ray(v,r,y),ray(v,r-width,y),ray(u,r-width,y),col);
  }
 }
 const arc=Math.PI/4;
 band(-arc,arc,101,99,.018,0x64914a);
 for(let i=0;i<6;i++)band(-arc,arc,96-i*7,3.5,.021,0x719a4f);
 band(-arc-.057,arc+.057,51,51,.025,soil);
 turf(0,plate,10,.028,soil);
 const p=(x,z)=>[x,.03,plate-z];
 k.quad(p(0,5),p(21,26),p(0,47),p(-21,26),field);
 turf(0,plate-step,6.1,.035,soil);
 for(const [x,z] of [[0,0],[-step,step],[step,step],[0,step*2]]){
  turf(x,plate-z,4,.036,soil);
  k.block(x,plate-z,.037,1.53,1.53,.081,white);
 }
 k.slab(0,plate-step,1.93,.48,white,.051);
 for(const s of [-1,1]){
  const m=arc*s;
  k.quad(ray(m-.004,101,.048),ray(m+.004,101,.048),p(s*.3,.5),p(-s*.27,.5),white);
  k.bar(ray(m,101,.016),ray(m,101,7.44),.129,lemon);
  for(const z of [plate+4.2,plate-3.9])k.slab(s*3.17,z,3.91,.38,white,.037);
  for(const x of [1.32,5.1])k.slab(s*x,plate, .34,8,white,.039);
  // The low benches are covered but open on the field side.
  const u=s*48;
  k.block(u,39,.015,36,11,.19,0xbeb59b);
  k.block(u,42,.19,35.75,1.15,2.04,green);
  k.block(u,39,2.32,37,14,.25,cream,null,null,0x35564e);
  for(const x of [-16,0,16])k.bar([u+x,.18,33],[u+x,2.38,33],.12,net);
  k.trim(()=>{
   for(let i=0;i<3;i++){
    const v=47+i*3.7;
    const y=.32+i*.48;
    k.block(u,v,y,39,1.62,.11,0xd9d6c8);
    k.block(u,v-1.66,y-.21,39,1.33,.074,chrome);
    for(const x of [-18,-6,6,18])k.bar([u+x,0,v+1],[u+x,y+.03,v-.61],.123,steel);
   }
   k.block(u,39,.54,31,1.85,.14,cream);
  });
  shadeTree(k,s*(a-8),39,9,3+s,false,10.8);
  shadeTree(k,s*(a-6),9,8+s,8,false,9.1);
  for(const v of [-49,24]){
   const x=s*77;
   k.bar([x,0,v],[x,13.2,v],.19,steel);
   for(const y of [12.37,13.12])k.block(x,v,y,12,.88,.29,net);
   k.trim(()=>{
    for(const y of [12.03,12.84])for(let j=-2;j<=2;j++){
     k.block(x+j*2.25,v,y,1.66,1.52,.69,chrome);
     k.wall(x+j*2.25,v+(v<0?.81:-.81),y+.07,1.34,.45,undefined,v<0?0:2,white);
    }
   });
  }
 }
 // Backstop with an open wire mesh. The camera can see through the net.
 for(const [x,z,u,v] of [[-24,46,-10,55],[-10,55,10,55],[10,55,24,46]]){
  for(const s of [0,.5,1])k.bar([x+(u-x)*s,0,z+(v-z)*s],[x+(u-x)*s,5.6,z+(v-z)*s],.081,net);
  for(const h of [.33,3.09,5.55])k.bar([x,h,z],[u,h,v],.069,net);
  k.trim(()=>{
   for(let i=0;i<=12;i++){
    const a=i/12,b=1-a;
    const r=(s,h)=>[x+(u-x)*s,h,z+(v-z)*s];
    k.bar(r(a,.36),r(a,5.55),.014,net);
    k.bar(r(0,.36+b*5.13),r(1,.36+b*5.13),.014,net);
   }
  });
 }
 for(let i=-12;i<12;i++){
  const [x,,z]=ray(i*arc/12,101,0),[u,,v]=ray((i+1)*arc/12,101,0),p=(x,z,y)=>[x,y,z];
  k.quad(p(x,z,0),p(u,v,0),p(u,v,1.77),p(x,z,1.77),i%4?green:0x26513e);
  k.bar(p(x,z,1.82),p(u,v,1.82),.105,lemon);
 }
 const board=k.art.tile('ballgame',g=>{
  g.fillStyle='#163b34';g.fillRect(0,0,256,64);
  g.textAlign='center';g.fillStyle='#fff5e1';g.font='bold 20px Arial';g.fillText('ENCINO LITTLE LEAGUE',128,19,239);
  g.font='bold 13px Arial';g.fillText('GUEST       INNING       HOME',128,35,228);
  g.font='bold 26px monospace';g.fillStyle='#ffd05a';
  for(const [x,score] of [[56,2],[126,5],[194,4]])g.fillText(score,x,59);
 });
 for(const x of [-15,15])k.bar([x,0,-62],[x,6,-62],.23,steel);
 k.block(0,-62,2.63,48,1.12,3.75,0x154634);
 k.label(0,-61.35,2.69,47.76,3.6,board);
 const blade=k.art.sign('ENCINO LITTLE LEAGUE','#18473b','#f7ebbf');
 k.label(0,55.17,4.36,37,1.31,blade);
 for(const s of [-1,1]){
  k.label(s*48,42.68,1.33,19,.72,k.art.sign(s<0?'VISITORS':'HOME','#1b5841','#fff2d8'));
  for(let j=0;j<6;j++){
   const p=14+j*4.6;
   const h=4.91+(p-14)*.051;
   k.quad([s*p,h,55],[s*(p+3.8),h+.19,55],[s*(p+2),h-.75,55],null,j%2?0xe86633:white);
  }
  k.bar([s*8,4.62,55],[s*40,6.25,55],.047,net);
  k.bar([s*40,0,55],[s*40,6.27,55],.072,steel);
 }
 for(const u of [-67,-42,43,66])shadeTree(k,u,-57,9+u%4,u);
}


// A compact community garden. Each run of beds shifts between bare soil,
// vegetables, poles and cut flowers. Keep the main gravel alleys open.
function allotments(k,{w,d}){
 const timber=0x876044,path=0xbba675,deep=0x3a6239,foliage=[0x597b31,0x748639,0x506a34,0x87974c,0x557358];
 const a=w/2,b=d/2;
 k.slab(0,0,w,d,0x8e995c,.012,true);
 k.slab(0,0,w-26,d-39,path,.014,true);
 k.slab(0,b-13,w-7,11,path,.018,true);
 k.slab(0,0,17,d,0xd0b589,.019,true);
 k.slab(0,-28,w,13,0xd0b589,.017,true);
 for(const s of [-1,1]){
  for(let i=0;i<3;i++)for(let j=0;j<5;j++){
   const u=s*(24+i*32),v=-84+j*36+(j>=2?10:0),seed=17*i+j*3+s;
   k.block(u,v,.02,26,30,.218,timber,null,null,0x855337);
   k.slab(u,v,24,28,0x684324,.25);
   for(let r=0;r<3;r++){
    const x=u+7.53*(r-1),n=Math.abs(seed+31*r),t=.51+.126*(n%4);
    if(n%8===0)continue;
    const c=foliage[n%5];
    k.block(x,v,.255,5.06,24.5,t-.16,c,null,null,foliage[(n+1)%5]);
    k.trim(()=>{
     if(n%4===0){
      for(const z of [v-11,v+11])k.bar([x,.22,z],[x,1.85,z],.081,timber);
      for(const h of [1.12,1.77])k.bar([x,h,v-11],[x,h,v+11],.064,c);
     }
     for(let j=0;j<4;j++){
      const z=v+j*6.2-9.3,flower=[0xe1b441,0xcf5439,0xce8282,0xe9dbc7][(n+j)%4];
      const crown=n%3===0?flower:0x96a448;
      k.canopy(x,z,t+.19,3.27,4.1,.56,[deep,c,crown],j+seed,5,false);
     }
    });
   }
  }
  const post=(x,z,h)=>k.block(x,z,.03,1.03,.86,h,timber);
  for(let i=0;i<8;i++)post((14+i*14.5)*s,b-5,1.14);
  for(const y of [.34,.89])k.block(s*65,b-5,y,102,.54,.12,timber);
  for(const z of [-100,-58,-11,34,85])shadeTree(k,(a-4)*s,z,7+Math.abs(z%4),z,s===1&&z<0);
 }
 const u=-32;
 k.block(u,b-5,.17,38,3,2.14,deep);
 k.label(u,b-3.35,.6,36,1.38,k.art.sign('SEPULVEDA GARDEN CENTER','#305237','#f7e9c8','serif'));
 k.block(u,b-5,2.31,40,4,.19,timber);
 for(const x of [-82,57,96])shadeTree(k,x,b-7,8.4+x%3,x,x<0,10);
 for(const x of [-76,-32,14,47,91])shadeTree(k,x,-b+9,10.1+x%4,x);
 // A grape arbor over the central path has no colliding overhead edge
 // for a pedestrian, and no posts in the path itself.
 for(const v of [19,43,67,91]){
  for(const s of [-1,1])k.bar([8*s,0,v],[8*s,2.74,v],.215,timber);
  k.block(0,v,2.51,20,1,.18,timber);
  k.canopy(0,v,2.93,11.2,10,.73,[0x46612c,0x678240,0x8d9b49],v,8,false);
 }
 for(const x of [-7,0,7])k.block(x,55,2.7,.63,81,.12,timber);
}

const types={sunkist:headquarters,diamond:littleLeague,plots:allotments};
export function buildGrounds(k,o){
 const draw=types[o.kind];
 if(!draw)return false;
 draw(k,o);return true;
}
