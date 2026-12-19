import * as T from './vendor/three.module.min.js';
import {world,SCALE} from './plan.mjs';
import {builder,addInstances} from './wilderness-mesh.mjs';
import {wildernessPoint} from './wilderness-plan.mjs';
import {farmyard,pasture,tank,trough,windpump,wagon,rails,flock,harvestFields,wash,willows} from './wilderness-ranch-plan.mjs';
import {indexExactGeometry} from './geometry-index.mjs';
import {overlayDepth} from './render-depth.mjs';

const tau=Math.PI*2,wood=0x975a32,dark=0x543a29,oak=0xb37947,iron=0x423f38,cream=0xf3e0af,red=0xa63e27;
const seed=n=>()=>((n=Math.imul(n,1664525)+1013904223>>>0)/4294967296);

function place(root,mesh,site){
 const [x,z]=world(site.p);
 mesh.position.set(x,0,z);mesh.rotation.y=site.angle||0;root.add(mesh);return mesh;
}
function batch(root,b,material,name,site,shadow=true){
 const geo=b.finish();indexExactGeometry(geo);
 const mesh=new T.Mesh(geo,material);mesh.name=name;
 mesh.castShadow=shadow;mesh.receiveShadow=true;
 if(site)place(root,mesh,site);else root.add(mesh);
 return mesh;
}
// Ellipsoids and tapered sections keep the stock and canvas sacks faceted
// like the surrounding oak crowns, without separate objects for small parts.
function oval(b,x,y,z,w,h,d,ink,n=8,m=5,tilt=0){
 const s=Math.sin(tilt),c=Math.cos(tilt),point=(i,j)=>{
  const t=i*tau/n,a=j*Math.PI/m,r=Math.sin(a),u=w*Math.cos(t)*r,v=-h*Math.cos(a);
  return [x+u*c-v*s,y+u*s+v*c,z+d*Math.sin(t)*r];
 };
 for(let j=0;j<m;j++)for(let i=0;i<n;i++){
  const a=point(i,j),p=point(i,j+1),q=point(i+1,j+1),r=point(i+1,j);
  if(!j)b.triangle(a,p,q,ink);
  else if(j===m-1)b.triangle(a,q,r,ink);
  else b.quad(a,p,q,r,ink);
 }
}
function section(b,rows,ink,n=10){
 // Rings perpendicular to X. Each station defines x,y,z and two radii.
 const rim=([x,y,z,h,d],i)=>[x,y+h*Math.cos(i*tau/n),z+d*Math.sin(i*tau/n)];
 for(let i=0;i<n;i++){
  for(let j=1;j<rows.length;j++)b.quad(rim(rows[j-1],i),rim(rows[j-1],i+1),rim(rows[j],i+1),rim(rows[j],i),ink);
  const a=rows[0],z=rows.at(-1);
  b.triangle(a.slice(0,3),rim(a,i+1),rim(a,i),ink);
  b.triangle(z.slice(0,3),rim(z,i),rim(z,i+1),ink);
 }
}
function circle(b,x,y,z,r,ink,n=22){
 for(let i=0;i<n;i++){
  const p=j=>[x+r*Math.cos(tau*j/n),y,z+r*Math.sin(tau*j/n)];
  b.triangle([x,y,z],p(i+1),p(i),ink);
 }
}
function ring(b,x,y,z,r,w,d,ink,n=24){
 const p=(i,R,h)=>[x+Math.cos(i*tau/n)*R,y+Math.sin(i*tau/n)*R,z+h];
 for(let i=0;i<n;i++){
  for(const side of [-d/2,d/2])b.quad(p(i,r,side),p(i+1,r,side),p(i+1,r-w,side),p(i,r-w,side),ink);
  for(const R of [r,r-w])b.quad(p(i,R,-d/2),p(i+1,R,-d/2),p(i+1,R,d/2),p(i,R,d/2),ink);
 }
}
function mill(root,mat){
 const site=new T.Group();site.name='Timber wind pump';place(root,site,windpump);
 const b=builder(),h=windpump.hub;
 const post=(a,c,y)=>[a*(1.31-.14*y),y,c*(1.31-.14*y)];
 for(const a of [-1,1])for(const c of [-1,1]){
  b.box(a*1.31,.13,c*1.31,.38,.26,.38,0x877462);
  b.rod(post(a,c,.16),post(a,c,h),.14,a===c?wood:oak,4);
  for(const y of [.48,2.44,4.4]){
   const u=post(a,c,y),v=post(-c,a,y),t=post(-c,a,y+1.96);
   b.rod(u,v,.09,oak,4);b.rod(u,t,.053,dark,4);b.rod(v,post(a,c,y+1.96),.045,wood,4);
  }
 }
 for(const x of [-.27,.27])b.rod([x,.1,1.41],[x,6.32,.48],.04,dark,5);
 for(let y=.34;y<6.26;y+=.34)b.box(0,y,1.42-y*.146,.58,.045,.072,oak);
 b.box(0,6.27,0,1.8,.13,1.5,dark);
 for(let j=0;j<7;j++)b.box(0,6.37,-.63+j*.21,1.88,.065,.195,oak);
 b.box(0,h-.41,0,.65,.86,.75,iron);
 b.rod([0,h,-1.1],[0,h,1.33],.122,iron,10);
 // The wooden tail and two iron stays counterbalance a direct-stroke head.
 for(const y of [-.16,.16])b.rod([0,h+y,-.6],[0,h+.3+3*y,-3.34],.048,iron,5);
 b.quad([0,h-.14,-1.86],[0,h+.59,-1.86],[0,h+.99,-3.64],[0,h-.53,-3.64],cream);
 for(const z of [-3.1,-3.39])b.quad([.009,h-.42,z],[.009,h+.84,z],[.009,h+.87,z-.13],[.009,h-.45,z-.13],red);
 b.rod([0,.3,0],[0,h-.1,0],.079,iron);
 b.box(0,.62,0,.43,1.24,.48,0x496350);
 batch(site,b,mat,'Braced timber tower, ladder and vane');
 const fan=builder(),radius=windpump.radius;
 ring(fan,0,0,0,1.68,.048,.075,dark,36);
 ring(fan,0,0,.01,.91,.056,.08,wood);
 for(let i=0;i<24;i++){
  const t=i*tau/24,p=(r,k)=>[Math.cos(t+k)*r,Math.sin(t+k)*r,.085+.54*k];
  if(i%3===0)fan.rod([0,0,0],p(1.89,0),.041,red,4);
  for(const [u,v,color] of [[.84,1.6,i%3?cream:0xd8be88],[1.6,1.81,red],[1.81,radius,cream]])
   fan.quad(p(u,-.108),p(u,.108),p(v,.108),p(v,-.108),color);
 }
 oval(fan,0,0,.09,.276,.276,.175,red,12,6);
 oval(fan,0,0,.25,.105,.105,.058,iron,9,4);
 const wheel=batch(site,fan,mat,'Painted wooden sail wheel');wheel.position.set(0,h,1.17);
 // The sun shadow map is static between scene changes.
 wheel.castShadow=false;
 return wheel;
}
function waterWorks(b){
 const [x,z]=tank;
 for(const a of [-1,1])for(const c of [-1,1]){
  b.box(x+a,.57,z+c,.23,1.14,.23,dark);
  b.rod([x+a,.16,z+c],[x-c,1.08,z+a],.082,wood,4);
 }
 b.box(x,1.07,z,3.16,.16,3.16,dark);
 const edge=(i,r,y)=>[x+r*Math.cos(i*tau/30),y,z+r*Math.sin(i*tau/30)];
 for(let i=0;i<30;i++){
  const p=(r,y)=>edge(i,r,y),q=(r,y)=>edge(i+1,r,y);
  b.quad(p(1.5,1.15),q(1.5,1.15),q(1.5,3.42),p(1.5,3.42),[wood,oak,0x99592f,0xa5683a][i%4]);
  b.quad(p(1.5,3.42),q(1.5,3.42),q(1.39,3.42),p(1.39,3.42),0xc29255);
  b.quad(p(1.39,3.42),q(1.39,3.42),q(1.39,3),p(1.39,3),dark);
  for(const y of [1.25,1.57,2.45,3.23])b.quad(p(1.517,y),q(1.517,y),q(1.517,y+.067),p(1.517,y+.067),iron);
 }
 circle(b,x,3.2,z,1.43,0x738e85,30);
 // The pump feeds a vertical riser at the back of the tank. Route the
 // trough supply below grade so a visitor can pass between the two.
 b.rod([x,0,z-1.55],[x,3.64,z-1.55],.066,iron);
 b.rod([x,3.64,z-1.55],[x,3.64,z-.97],.066,iron);
 b.rod([x,3.64,z-.97],[x,3.39,z-.97],.066,iron);
 const [u,v]=trough;
 b.rod([x,.08,v-.54],[x,.99,v-.54],.056,iron);
 b.rod([x,.99,v-.54],[x,.99,v-.13],.056,iron);
 b.rod([x,.99,v-.13],[x,.87,v-.13],.056,iron);
 for(const s of [-1,1]){
  for(let i=0;i<3;i++)b.box(u,.19+i*.23,v+s*.45,3.02,.223,.09,i===1?wood:oak);
  b.box(u,.776,v+s*.45,3.08,.059,.123,0xc29255);
  b.box(u+s*1.477,.776,v,.135,.059,.78,0xc29255);
  b.box(u+s*1.47,.42,v,.12,.69,.83,wood);
  for(const a of [-1,1])b.box(u+a*1.31,.395,v+s*.5,.078,.79,.066,dark);
 }
 b.box(u,.61,v,2.85,.04,.81,0x77938c);
}

function draughtHorse(b,x,z,coat,mane,s){
 const leg=(fore,side)=>{
  const dx=x+(fore?-.57:.66),u=z+side*(fore?.193:.205),stride=s*side*.12;
  const hip=[dx,1.26,u],knee=[dx+(fore?-.025:.142)+stride*.39,.578,u],ankle=[dx+stride,.19,u];
  const joint=fore?[dx+.064,.92,u]:[dx-.14,.88,u];
  b.rod(hip,joint,.143,coat,8);b.rod(joint,knee,.09,coat,7);
  oval(b,...knee,.082,.112,.078,coat,7,4);
  b.rod(knee,ankle,.059,side*s>0?mane:coat,7);
  oval(b,...ankle,.076,.081,.067,mane,6,4);
  const sock=side*s<0&&fore?cream:mane;
  b.rod(ankle,[dx+stride-.035,.073,u],.064,sock,6);
  oval(b,dx+stride-.065,.068,u,.112,.07,.087,0x392b26,7,4);
 };
 for(const side of [-1,1])for(const fore of [true,false])leg(fore,side);
 const station=rows=>rows.map(([u,y,ry,rz])=>[x+u,y,z,ry,rz]);
 section(b,station([[-.794,1.295,.13,.165],[-.71,1.27,.289,.26],[-.48,1.27,.38,.328],
  [-.16,1.21,.383,.343],[.25,1.196,.329,.308],[.54,1.25,.347,.341],[.737,1.22,.33,.29],[.883,1.244,.178,.151]]),coat,12);
 for(const side of [-1,1]){
  oval(b,x+.52,1.117,z+side*.185,.241,.314,.134,coat,8,5,.65);
  oval(b,x-.583,1.183,z+side*.168,.187,.291,.133,coat,8,5,-.21);
 }
 // A sloping neck with a short mane, tapered muzzle, ears and bridle.
 section(b,station([[-1.068,1.884,.145,.108],[-.93,1.804,.232,.14],[-.716,1.59,.305,.204],[-.467,1.425,.21,.238]]),coat);
 section(b,station([[-1.014,2.025,.063,.06],[-.87,1.961,.093,.104],[-.69,1.827,.078,.127],[-.52,1.65,.041,.13]]),mane,8);
 section(b,station([[-1.47,1.572,.062,.081],[-1.401,1.622,.126,.119],[-1.28,1.73,.134,.105],[-1.166,1.828,.195,.151],[-1.051,1.872,.164,.151],[-.99,1.862,.081,.083]]),coat,9);
 oval(b,x-1.418,1.56,z,.103,.097,.108,mane,7,4,.4);
 for(const side of [-1,1]){
  const at=(u,y,w)=>[x+u,y,z+side*w];
  const ear=at(-1.063,2,.08),tip=at(-1.13+s*.018,2.188,.13);
  b.triangle(at(-1.115,2,.073),ear,tip,coat);b.triangle(ear,tip,at(-1.022,2,.104),mane);
  b.triangle(at(-1.115,2,.073),at(-1.022,2,.104),tip,mane);
  oval(b,...at(-1.184,1.914,.135),.026,.026,.017,0x231f1a,6,3);
  oval(b,...at(-1.46,1.624,.083),.028,.019,.018,0x241d19,6,3);
  b.rod(at(-1.114,2.024,.097),at(-1.058,1.855,.157),.017,dark,5);
  b.rod(at(-1.058,1.855,.157),at(-1.318,1.591,.115),.016,dark,5);
  b.rod(at(-1.395,1.717,.107),at(-1.285,1.554,.109),.018,dark,5);
  b.rod(at(-.51,1.666,.08),at(-.662,1.38,.302),.054,iron);
  b.rod(at(-.662,1.38,.302),at(-.645,1.04,.225),.055,dark);
  b.rod(at(-.663,1.17,.318),at(.77,1.109,.336),.034,dark,5);
  b.rod(at(.77,1.109,.336),at(1.623,.698,.296),.018,iron,5);
  b.rod(at(.12,1.551,.055),at(.12,1.29,.339),.027,dark);
  b.rod(at(.12,1.29,.339),at(.12,.918,.236),.027,dark);
  b.rod(at(-1.319,1.59,.141),at(-.183,1.42,.364),.012,dark,4);
  b.rod(at(-.183,1.42,.364),[-1.67,1.74,side*.31],.011,dark,4);
  oval(b,...at(-.66,1.211,.334),.046,.045,.024,0xe2aa50,6,4);
 }
 section(b,station([[.729,1.45,.074,.056],[.911,1.332,.131,.094],[.991,.988,.236,.083],[1.056,.662,.202,.094],[1.145,.5,.069,.066]]),mane,7);
}
function grainCart(root,mat){
 const b=builder(),rim=0x8c3826;
 // The front axle steers under the bed. The load rests between the
 // taller rear wheels. Iron tyres and spoke ends break up their silhouettes.
 for(const [x,r] of [[-1.22,.514],[1.186,.683]]){
  b.rod([x,r,-1.04],[x,r,1.04],.107,iron,8);
  b.box(x,(1.03+r)/2,0,.17,1.03-r,1.48,rim);
  for(const s of [-1,1]){
   const z=s*.961;
   ring(b,x,r,z,r,.072,.104,rim);
   ring(b,x,r,z,r+.014,.019,.112,iron);
   for(let i=0;i<12;i++){
    const a=i*tau/12;
    b.rod([x,r,z],[x+(r-.04)*Math.cos(a),r+(r-.04)*Math.sin(a),z],.031,0xb56632,5);
   }
   b.rod([x,r,z-s*.137],[x,r,z+s*.138],.137,rim,10);
   oval(b,x,r,z+s*.138,.092,.092,.04,iron,8,4);
  }
 }
 b.box(0,1.046,0,3.74,.166,1.619,dark);
 for(let j=0;j<3;j++)for(const side of [-1,1]){
  b.box(0,1.217+j*.186,side*.781,3.73,.174,.065,j===1?0xbd8341:0xad6b34);
  b.box(side*1.82,1.217+j*.186,0,.082,.174,1.482,oak);
 }
 for(const side of [-1,1]){
  for(const u of [-1.74,-1.22,.012,1.174,1.736]){
   b.box(u,1.415,side*.835,.082,.759,.048,dark);
   b.box(u,1.663,side*.842,.107,.056,.061,iron);
  }
  b.box(-1.367,1.76,side*.521,.108,.42,.085,wood);
 }
 b.box(-1.364,1.93,0,.592,.114,1.493,0x734326);
 b.box(-1.081,2.06,0,.078,.291,1.493,wood);
 b.rod([-1.23,.565,0],[-4.8,.941,0],.068,oak,6);b.box(-2.44,.698,0,.088,.102,1.971,iron);
 const rnd=seed(799);
 for(let level=0;level<3;level++)for(let i=0;i<4-level;i++)for(const side of [-1,1]){
  const x=-.549+i*.626+level*.31,y=1.54+level*.338,z=side*(.327+rnd()*.06);
  const cloth=[0xb69c76,0xe2c999,0xd7b580,0xc5a671][Math.floor(rnd()*4)];
  oval(b,x,y,z,.353,.239,.396,cloth,9,5,rnd()*.26-.13);
  oval(b,x-.298,y+.09,z,.074,.079,.101,wood,6,3);
  b.rod([x-.341,y+.101,z],[x-.442,y+.184,z],.062,cloth,6);
 }
 draughtHorse(b,-4.08,-.557,0x6f3b23,0x32251f,1);
 draughtHorse(b,-4.08,.557,0xae6b3d,0x392822,-1);
 batch(root,b,mat,'Wheat wagon and two harnessed horses',wagon);
}


function sheepGeometry(grazing){
 const b=builder(),wool=0xe8d7af,fleece=0xd8c59e,skin=0x624c3f,hoof=0x413432;
 // Faces point +Z. The lowered head of a grazing ewe nearly meets the turf.
 for(const s of [-1,1])for(const a of [-1,1]){
  const x=s*.144,z=a*.293;
  b.rod([x,.49,z],[x,.11,z+.026*s],.054,skin,6);
  b.rod([x,.37,z],[x,.49,z],.085,fleece,6);
  b.box(x,.061,z+.027*s,.102,.112,.143,hoof);
 }
 oval(b,0,.556,0,.293,.306,.54,wool,10,6);
 oval(b,0,.596,-.34,.262,.255,.219,fleece,8,4);
 oval(b,0,.58,-.53,.081,.117,.087,wool,6,4);
 const y=grazing?.282:.811,z=grazing?.621:.503;
 oval(b,0,grazing?.43:.68,.402,.211,.219,.264,fleece,7,5);
 oval(b,0,y,z,.128,.154,.173,skin,8,5);
 oval(b,0,y-.112,z+.088,.081,.076,.128,0x503b32,7,4);
 oval(b,0,y+.112,z-.019,.146,.089,.139,wool,8,4);
 for(const s of [-1,1]){
  oval(b,s*.169,y+.055,z-.044,.118,.04,.052,skin,6,3,s*.204);
  oval(b,s*.088,y+.012,z+.132,.017,.017,.019,0x201e1b,5,3);
 }
 return b.finish();
}
function fenceAndFlock(root,mat){
 const stock=builder();
 for(const [site,[x,z],[u,v]] of rails){
  const [a,c]=world(wildernessPoint(site,x,z)),[b,d]=world(wildernessPoint(site,u,v));
  const count=Math.ceil(Math.hypot(u-x,v-z)/2.69);
  for(let i=0;i<=count;i++)stock.box(a+(b-a)*i/count,.561,c+(d-c)*i/count,.148,1.122+.06*Math.sin(2*i),.149,dark);
  for(const h of [.356,.88])stock.box((a+b)/2,h,(c+d)/2,Math.abs(u-x)+.11,.135,Math.abs(v-z)+.11,0x906544);
 }
 batch(root,stock,mat,'Split rails and open pasture gates');
 for(const down of [true,false]){
  const animals=flock.filter(e=>e.grazing===down);
  addInstances(root,down?'Grazing ewes':'Sheep and lambs',sheepGeometry(down),mat,animals,a=>[a.size,a.size,a.size]);
 }
}
function sheafGeometry(){
 const b=builder(),rnd=seed(742);
 for(let i=0;i<13;i++){
  const t=i*tau/13,r=.32+rnd()*.146,h=1.01+rnd()*.27;
  const p=(u,y,a=t)=>[u*Math.cos(a),y,u*Math.sin(a)];
  b.quad(p(r,0),p(r,0,t+.54),p(.182,.697,t+.54),p(.182,.697),i%2?0xdca850:0xc08a35);
  b.quad(p(.182,.697),p(.182,.697,t+.54),p(.23,h,t+.54),p(.23,h),i%2?0xe0ad46:0xf2c461);
  b.triangle(p(.26,h,t+.02),p(.23,h,t+.48),p(.13,h+.156,t+.12),cream);
 }
 for(let i=0;i<10;i++){
  const p=j=>[.194*Math.cos(j*tau/10),.696,.194*Math.sin(j*tau/10)];
  b.rod(p(i),p(i+1),.03,0x7f592d,4);
 }
 return b.finish();
}
function wheat(root,mat,ground){
 const rnd=seed(1887),b=builder(),stacks=[],blades=builder(),patches=[];
 // The low ridges have cut ends and irregular crowns. Stand-height detail
 // comes from small clusters of individual ears, shared across both farms.
 for(let i=0;i<23;i++){
  const x=(rnd()-.5)*1.7,z=(rnd()-.5)*1.1,h=.53+rnd()*.28,s=rnd()*.08;
  const ink=[0xe3b049,0xeac172,0xd89539,0xcf9238][i%4];
  ear(x,z,h,s,ink);
 }
 function ear(x,z,h,s,ink){
  blades.triangle([x-.023,.03,z],[x+.024,.03,z+.029],[x+s,h,z],ink);
  blades.triangle([x+s-.032,h-.13,z],[x+s+.022,h-.106,z+.032],[x+s+.033,h+.016,z],cream);
 }
 for(const [i,[a,c,e,f]] of harvestFields.entries()){
  const [x,z]=world([a,c]),[u,v]=world([e,f]),w=u-x,d=v-z;
  const strips=Math.floor(w/(i<2?.91:1.56)),run=w/strips;
  b.quad([x,.018,z],[x,.018,v],[u,.018,v],[u,.018,z],0xb79451);
  for(let j=0;j<strips;j++){
   const harvested=(i===0&&j<22)||(i===1&&j>45)||i===3||(i===4&&j<38);
   const tone=harvested?[0xb38b48,0xc6a35a,0xd3aa59]:[0xd09d42,0xdfae50,0xd5a043,0xe3b357];
   const h=harvested?.082:.43+rnd()*.15;
   const l=x+run*j,mid=l+run*.55,lo=z+.41*rnd(),hi=v-.35*rnd(),end=hi-.62*rnd();
   const line=[[l,.025,lo],[mid,h,lo+.32],[l+run,.025,lo]];
   const tip=[[l,.026,hi],[mid,h*.94,end],[l+run,.026,hi]];
   for(let k=0;k<2;k++){
    const color=tone[Math.floor(rnd()*tone.length)];
    b.quad(line[k],tip[k],tip[k+1],line[k+1],color);
   }
   b.triangle(...line,tone[0]);b.triangle(...tip,tone[1]);
   if(harvested&&j%8===3){
    for(let k=0;k<(i<2?3:4);k++){
     const p=[a+(j+.53)*run/SCALE,f-(k+.14)*d/((i<2?3:4)*SCALE)];
     stacks.push({p,angle:rnd()*tau,size:.86+rnd()*.31});
    }
   }
   if(!harvested){
    for(let k=0;k<(i<2?6:2);k++){
     const t=k===0?.008:k===1?.985:rnd();
     patches.push({p:[a+(j+.4)*run/SCALE,c+(f-c)*t],angle:rnd()*tau,size:.91+rnd()*.27});
    }
   }
  }
 }
 for(const [x,z] of [[-14,-1],[-13.19,-1.25],[-14.21,-1.74],[9,2.6],[9.84,2.98],[10.48,2.41]])
  stacks.push({p:wildernessPoint(farmyard,x,z),angle:rnd()*tau,size:.91+rnd()*.24});
 batch(root,b,ground,'Dry-farmed wheat and cut stubble',null,false);
 const heads=addInstances(root,'Wheat ears in the standing crop',blades.finish(),mat,patches,a=>[1,a.size,1]);
 heads.castShadow=false;
 addInstances(root,'Hand-tied grain sheaves',sheafGeometry(),mat,stacks,a=>[a.size,a.size,a.size]);
}


function willowGeometry(){
 const b=builder(),rnd=seed(755);
 b.rod([0,0,0],[.18,1.96,0],.255,0x62523c,8);
 for(let i=0;i<6;i++){
  const t=i*tau/6+.14,c=Math.cos(t),s=Math.sin(t),r=1.55+rnd()*.63,h=3.56+rnd()*.93;
  const u=c*r,v=s*r,branch=[.18+u*.61,2.4+rnd()*.68,v*.61];
  b.rod([.13,1.52,0],branch,.137,0x65553a,6);b.rod(branch,[u,h,v],.082,0x66553b,5);
  const color=[0x92a052,0x798c49,0x889b50][i%3];
  oval(b,u,h,v,1.526,1.02,1.465,color,7,4);
  for(let j=0;j<12;j++){
   const a=t+(j-5.5)*.247,dx=Math.cos(a),dz=Math.sin(a),length=1.47+rnd()*1.98;
   const x=u+1.28*dx,z=v+1.2*dz;
   const l=[x-dz*.34,h+.29,z+dx*.34],m=[x+dx*.43,h-.66,z+dz*.4],q=[x+dz*.34,h+.25,z-dx*.34];
   b.triangle(l,q,m,color);
   for(const sign of [-1,1])b.triangle(sign<0?l:q,m,[x+dx*.43+sign*dz*.32,h-length+.15*rnd(),z+dz*.43-sign*dx*.32],
    [color,0x94a558,0x718748,0x809349][Math.floor(rnd()*4)]);
  }
 }
 oval(b,.21,4.39,0,2.265,1.484,2.264,0x90a357,9,5);return b.finish();
}
function wadingBird(b,x,z,s,low){
 const feather=0xf0ede0;
 for(const side of [-1,1]){
  const joint=[x+.052*s,.25,z+.059*side];
  b.rod([x+.086*s*side,.028,z+.071*side],joint,.013,iron,5);
  b.rod(joint,[x-.044*s,.456,z+.06*side],.014,iron,5);
 }
 oval(b,x,.499,z,.293,.126,.101,feather,9,5,s*.094);
 for(const side of [-1,1]){
  oval(b,x+.026*s,.529,z+side*.048,.248,.112,.061,0xd9dcd7,7,4,s*.19);
  b.triangle([x+.12*s,.592,z+side*.08],[x+.372*s,.492,z],[x+.048*s,.426,z],feather);
 }
 const neck=low?[[.14,.521],[.26,.568],[.339,.537],[.48,.411],[.535,.312]]:
  [[.123,.49],[.26,.58],[.229,.692],[.171,.789],[.175,.905],[.254,.978]];
 for(let i=1;i<neck.length;i++){
  const p=j=>[x-neck[j][0]*s,neck[j][1],z];
  b.rod(p(i-1),p(i),.057-.004*i,feather,7);
  oval(b,...p(i),.045,.047,.046,feather,6,3);
 }
 const [u,h]=neck.at(-1),a=x-u*s;
 oval(b,a,h,z,.091,.057,.049,feather,8,4);
 for(const side of [-1,1])oval(b,a-.037*s,h+.009,z+.043*side,.013,.012,.008,iron,5,3);
 b.triangle([a-.056*s,h+.016,z],[a-.263*s,h-(low?.164:.034),z],[a-.052*s,h-.028,z],0xe49e30);
}
const birds=[[-1080,-1870,1,false],[-1087,-1864,-1,true],[-1066,-1883,1,false],[-1134,-1725,-1,false]];
function floodplain(root,mat,ground){
 const rnd=seed(1874),bed=builder(),b=builder(),pools=builder();
 const clusters=[],tuft=builder();
 for(let i=0;i<16;i++){
  const t=rnd()*tau,x=Math.cos(t)*rnd()*.27,z=Math.sin(t)*rnd()*.27,h=.43+rnd()*.576;
  tuft.triangle([x-.067,0,z],[x+.046,.01,z+.086],[x*2.36,h,z*2.32],[0x728043,0x858d49,0x93854a,0xa69c54][i%4]);
  if(i<4){
   tuft.rod([x,0,z],[x*1.37,h+.21,z*1.33],.012,0x8d8c4c,4);
   tuft.rod([x*1.32,h+.09,z*1.29],[x*1.43,h+.28,z*1.39],.028,0x714127,5);
  }
 }
 let last=null;
 for(let i=0;i<wash.length;i++){
  const [a,c,r,w]=wash[i],[x,z]=world([a,c]);
  const prev=wash[Math.max(0,i-1)],next=wash[Math.min(wash.length-1,i+1)];
  const dx=next[0]-prev[0],dz=next[1]-prev[1],n=Math.hypot(dx,dz);
  const p=(u,y)=>[x+u*dz/n,y,z-u*dx/n];
  const row=[p(-w,.029),p(-r,.031),p(-r*.6,.032),p(r*.54,.032),p(r,.031),p(w,.029)];
  if(last)for(let j=0;j<5;j++){
   const color=[0xc9ad77,0x8dae8d,0x659b91,0x85ac92,0xbba679][j];
   const target=j===0||j===4?bed:pools;
   target.quad(last[j],last[j+1],row[j+1],row[j],color);
  }
  for(const s of [-1,1]){
   const active=Math.sin(i*.52+s*.89)>.09;
   for(let j=0;j<(active?4:1);j++){
    const [u,,v]=p(s*(r+rnd()*1.19-.24),0);
    clusters.push({p:[a+(u-x+rnd()*1.28-.64)/SCALE,c+(v-z+rnd()*1.37-.73)/SCALE],size:active?.59+rnd()*.61:.31+rnd()*.31,angle:rnd()*tau});
   }
   if(i%2===0){
    const q=p(s*(r+.18+rnd()*1.785),.054);
    oval(b,...q,.106+rnd()*.29,.082+rnd()*.15,.153+rnd()*.19,[0x927f65,0xb6a485,0x958a71][i%3],6,3);
   }
  }
  last=row;
 }
 for(const [x,z,s,low] of birds)
  wadingBird(b,...world([x,z]),s,low);
 batch(root,bed,ground,'Floodplain sandbars',null,false);
 const water=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.37,...overlayDepth});
 batch(root,pools,water,'Seasonal pools and shallows',null,false);
 batch(root,b,mat,'Egrets and river stones');
 const cattails=addInstances(root,'Tules and cattails',tuft.finish(),mat,clusters,a=>[a.size,a.size,a.size]);
 cattails.castShadow=false;
 addInstances(root,'Streamside willows',willowGeometry(),mat,willows,a=>[a.size,a.size,a.size]);
}
export function createRanchLandscape(parent){
 const mat=new T.MeshStandardMaterial({vertexColors:true,roughness:.93,side:T.DoubleSide});
 const root=new T.Group();root.name='Wheat ranch, Los Encinos pasture and river wash';parent.add(root);
 const ground=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:1,...overlayDepth});
 const wheel=mill(root,mat),tankWork=builder();waterWorks(tankWork);
 batch(root,tankWork,mat,'Stave tank and stock trough',farmyard);
 grainCart(root,mat);fenceAndFlock(root,mat);
 wheat(root,mat,ground);floodplain(root,mat,ground);
 groundDetail(root,mat);
 // Keep the static scene idle outside viewing distance. The wheel turns
 // around its real axle and can be paused with the system motion setting.
 const hub=wheel.getWorldPosition(new T.Vector3());
 const bounds=new T.Sphere(hub,windpump.radius+.1),visible=new T.Frustum(),projection=new T.Matrix4();
 let elapsed=0;
 return (camera,dt)=>{
  if(!dt||camera.position.distanceToSquared(hub)>105*105)return false;
  // The last drawn view is current while idle. A turn or movement will
  // schedule its own frame even when the wheel is outside that view.
  projection.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);
  if(!visible.setFromProjectionMatrix(projection).intersectsSphere(bounds))return false;
  elapsed+=dt;wheel.rotation.z=(wheel.rotation.z-dt*(.69+.13*Math.sin(elapsed*.63)))%tau;
  return true;
 };
}

// Feathered soil changes and short contact shadows keep the objects
// grounded outside the small, high-resolution sun-shadow region.
function groundDetail(root,mat){
 const rnd=seed(1876),p=[],rgba=[],index=[],c=new T.Color();
 function patch([gx,gz],rx,rz,angle,ink,alpha,fade=.57,noise=.06,y=.037){
  const [x,z]=world([gx,gz]),cs=Math.cos(angle),sn=Math.sin(angle),start=p.length/3,n=16;
  c.setHex(ink);
  function vertex(u,v,a){
   p.push(x+u*cs+v*sn,y,z-u*sn+v*cs);rgba.push(c.r,c.g,c.b,a);
  }
  vertex(0,0,alpha);
  for(let j=0;j<n;j++){
   const t=j*tau/n,r=1+noise*(rnd()-.5),dx=rx*r*Math.cos(t),dz=rz*r*Math.sin(t);
   vertex(dx*fade,dz*fade,alpha*.795);vertex(dx,dz,0);
   const a=start+1+2*j,b=start+1+2*((j+1)%n);
   index.push(start,b,a,a,b,b+1,a,b+1,a+1);
  }
 }
 // The lay-by meets the Ventura trail between two worn wheel ruts.
 const soil=(site,u,v,w,d,angle=0,ink=0xaf8c5b,a=.62)=>patch(wildernessPoint(site,u,v),w,d,angle,ink,a,.67,.33,.016);
 soil(farmyard,-2,3.7,15.65,8.2,.09,0xc3965e,.77);
 soil(farmyard,-12,6.5,6.3,3.14,-.25);
 soil(farmyard,4,1.34,5.17,6.01,-.416,0xc4a677,.78);
 soil(farmyard,-4,-2.8,2.6,10,.06,0xbe9761);
 soil(farmyard,2.1,8.12,9.72,2.2,-.393,0xc09b68,.67);
 soil(pasture,-2,7.55,3.45,6.3,.046,0x9c865b,.46);
 for(const [a,c] of [[-8,5.3],[-7,-3.1],[8,3.85],[6,8.6],[8,-6]])soil(pasture,a,c,5.1,2.25,-.48,0xc0a459,.33);
 for(const s of [-1,1])for(let j=0;j<26;j++){
  const u=j*.64,t=Math.max(0,u-4);
  const v=5.13+s*.97+.24*t+.0311*t*t+.034*rnd();
  if(v<12.53)patch(wildernessPoint(farmyard,u-7,v),.68,.111,-Math.atan(t>0?.24+.0622*t:0),0x86603f,.51,.57,.14,.021);
 }
 const contact=(p,w,d,a,strength=.36)=>patch(p,w,d,a,0x342a19,strength,.5,.11,.044);
 contact(wildernessPoint(farmyard,...tank),2.26,2.07,0);contact(wildernessPoint(farmyard,...trough),1.93,.795,0,.41);
 contact(windpump.p,2.21,1.65,windpump.angle,.27);
 for(const a of [-1,1])for(const c of [-1,1])contact(wildernessPoint(windpump,a*1.31,c*1.31),.46,.44,0);
 contact(wagon.p,2.61,1.31,wagon.angle,.42);
 for(const s of [-1,1]){
  contact(wildernessPoint(wagon,-4.08,s*.557),1.81,.61,wagon.angle,.47);
  for(const x of [-1.22,1.186])contact(wildernessPoint(wagon,x,s*.961),.48,.223,wagon.angle,.59);
  for(const a of [-1,1])for(const k of [-1,1])
   contact(wildernessPoint(wagon,-4.08+a*.6,s*.557+k*.184),.27,.163,wagon.angle,.41);
 }
 for(const e of flock)contact(e.p,.449*e.size,.86*e.size,e.angle,.48);
 for(const tree of willows){
  patch(tree.p,4.32*tree.size,3.82*tree.size,tree.angle,0x58642b,.48,.52,.46,.017);
  contact(tree.p,.94,1.29,0);
 }
 for(const [x,z,s] of birds){
  contact([x,z],.44,.159,0,.26);
  for(const [r,ink] of [[.285,0xb8d8be],[.36,0x4b8278]]){
   for(let j=0;j<16;j++){
    const u=j*tau/16;
    if((j+1)%5===0)continue;
    patch([x+(r*Math.cos(u)+.024*s)/SCALE,z+.59*r*Math.sin(u)/SCALE],.075,.013,Math.atan2(-.59*Math.cos(u),-Math.sin(u)),ink,.68,.67,0,.045);
   }
  }
 }
 for(const [site,[x,z],[u,v]] of rails){
  const count=Math.ceil(Math.hypot(u-x,v-z)/2.69);
  for(let i=0;i<=count;i++)contact(wildernessPoint(site,x+(u-x)*i/count,z+(v-z)*i/count),.37,.31,0,.33);
 }
 const geometry=new T.BufferGeometry();geometry.setIndex(index);
 geometry.setAttribute('position',new T.Float32BufferAttribute(p,3));
 geometry.setAttribute('color',new T.Float32BufferAttribute(rgba,4));
 geometry.computeVertexNormals();geometry.computeBoundingSphere();
 const dirt=new T.Mesh(geometry,new T.MeshStandardMaterial({...overlayDepth,vertexColors:true,transparent:true,depthWrite:false,roughness:1}));
 dirt.name='Meadow, wagon tracks and contact shadows';dirt.renderOrder=1;root.add(dirt);

 const grass=builder(),places=[];
 for(let j=0;j<23;j++){
  const x=rnd()-.5,z=rnd()-.5,h=.1+rnd()*.326;
  const tint=[0xa19741,0x6b752d,0xb9994b,0x878239,0xd0ab5b][j%5];
  grass.triangle([x-.033,.009,z],[x+.056,.009,z+.043],[x*1.39,h,z*1.4],tint);
  if(j<3){
   grass.triangle([x,.01,z],[x+.025,.01,z+.01],[x+.085,h+.143,z],0xaa9b5e);
   grass.triangle([x+.049,h+.057,z],[x+.107,h+.061,z],[x+.12,h+.19,z+.025],0xefcb78);
  }
 }
 function tuft(p,size){places.push({p,size,angle:rnd()*tau})}
 for(const [site,[x,z],[u,v]] of rails){
  const count=Math.floor(Math.hypot(u-x,v-z)*1.44);
  for(let i=0;i<=count;i++)tuft(wildernessPoint(site,x+(u-x)*i/count+rnd()-.5,z+(v-z)*i/count+rnd()-.5),.58+rnd()*.74);
 }
 for(let i=0;i<87;i++)tuft(wildernessPoint(pasture,rnd()*29-13,rnd()*19-10),.4+rnd()*.52);
 for(const [a,b,,w] of wash)for(const side of [-1,1])if(rnd()<.8)
  tuft([a+side*(w+.47+rnd()*2.08)/SCALE,b+rnd()*4-2],1+rnd()*1.1);
 for(let i=0;i<73;i++){
  const u=-22+36*rnd(),v=-5.3+14*rnd();
  if(Math.abs(v-4.8)<3&&u<6)continue;
  tuft(wildernessPoint(farmyard,u,v),.45+rnd()*.6);
 }
 const clumps=addInstances(root,'Pasture bunchgrass and straw',grass.finish(),mat,places,a=>[a.size,a.size,a.size]);
 clumps.castShadow=false;
}
