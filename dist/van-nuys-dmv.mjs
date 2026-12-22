// Van Nuys field office, adapted from the DMV's Vanowen Street photograph.
// The covered walk and projecting car canopy are open at street level.
import {channelLetters,type} from './valley-signs.mjs';
import {print,line} from './corner-kit.mjs';
import {door,ink,white,chrome} from './valley-fixtures.mjs';
import {dmvPosts,dmvBollards,dmvStalls} from './corner-fixtures-plan.mjs';

// Angled bays follow the north entrance and the return around the office.
// Only the low planted ends project into the asphalt. The car coordinates
// are also used by cornerSolids so the driving test lane stays open.
function carPark(k,yard){
 k.slab(...yard,0x797b7e,.014,true);
 k.slab(-4,0,114,108,0xbbbbb3,.025);
 k.shadow(0,0,112,109,true);
 for(const [x,z,w,d] of [[80,-54,14,6],[80,94,14,7],[-84,55,28,6],[-84,-46,28,7],[-3,106,89,3],[-3,87,89,2]]){
  k.slab(x,z,w,d,0xccc7ad,.037);
  k.slab(x,z,w-2,d-1.4,0x8c966b,.043);
 }
 dmvStalls((x,z,c,s,i,parked,last)=>{
  const p=(a,y,b)=>[x+a*c+b*s,y,z-a*s+b*c];
  // Adjacent bays share one stripe, even across an angled row.
  const half=4.825*(Math.abs(c)>Math.abs(s)?c:-s);
  for(const offset of last?[-half,half]:[-half])
   k.quad(p(offset-.13,.041,-8),p(offset+.13,.041,-8),p(offset+.13,.041,8),p(offset-.13,.041,8),0xe8e4d7);
  if(!parked)return;
  const color=[0x96352b,0xb8b9b8,0x365365,0x262c38,0xece8d3,0x805039,0x62656a][(i+Math.round(Math.abs(x)))%7];
  const hull=(w,h,n,b)=>[p(-w,h,b),p(w,h,b),p(w,h,n),p(-w,h,n)];
  const sill=hull(3,.17,-7.1,7.1),belt=hull(3,.74,-7.1,7.1),glass=hull(2.9,.74,-5.5,4),top=hull(2.48,1.43,-3.8,2.2);
  k.quad(...hull(3.51,.056,-7.66,7.66),0x4e4b45);
  k.quad(...belt,color);k.quad(...top,color);
  for(let a=0;a<4;a++){
   const b=(a+1)%4;
   k.quad(sill[a],sill[b],belt[b],belt[a],color);
   k.quad(glass[a],glass[b],top[b],top[a],a%2?0x26343b:0x384d59);
  }
  k.trim(()=>{
   for(const n of [-1,1]){
    for(const r of [4.33,-4.52]){
     // Rounded tyre faces and a recessed-looking silver wheel centre.
     const side=(h,v,rim=0)=>p(n*(3.055+rim),h,r+v);
     const edge=i=>side(.315+.303*Math.cos(i*Math.PI/4),.99*Math.sin(i*Math.PI/4));
     for(let j=1;j<7;j+=2)k.quad(edge(0),edge(j),edge(j+1),edge(j+2),0x23272b);
     const hub=(a,b)=>side(.315+a*.116,b*.389,.025);
     k.quad(hub(-1,-1),hub(-1,1),hub(1,1),hub(1,-1),0xc9c8c1);
    }
    for(const t of [-1,1]){
     const beam=(h,u)=>p(n*2+u,h,t*7.21);
     k.quad(beam(.44,-.67),beam(.44,.67),beam(.63,.67),beam(.63,-.67),t<0?0xc5322b:0xffecc6);
    }
   }
  });
 });
 // One-way arrows and a striped path to the front door.
 for(const [x,z,dx,dz] of [[54,96,0,-1],[60,-38,0,-1],[-8,-58,-1,0],[-59,4,0,1],[-54,94,0,1],[24,76,-1,0]]){
  const q=(a,b)=>[x+dx*a+dz*b,.05,z+dz*a-dx*b];
  k.quad(q(-6,-.59),q(-6,.59),q(2,.59),q(2,-.59),white);
  k.quad(q(1,-2.5),q(1,2.5),q(6,0),null,white);
 }
 for(let i=0;i<7;i++)k.slab(4,69+i*2.5,11,1.27,white,.051);
 for(const x of [-7,15])k.slab(x,76,.4,18,0xf5cd57,.052);
}
export function fieldOffice(k,{w,d,h,yard}){
 carPark(k,yard);
 const v=d/2,a=w/2,bone=0xeae7df,stone=0xb79f82,base=0x796858,green=0x16664f,blue=0x2261aa;
 const pebble=print(k,'dmv-aggregate',146,g=>{
  g.fillStyle='#a89380';g.fillRect(-4,-4,256,64);
  for(let i=0;i<1100;i++){
   g.fillStyle=['#dfc8ae','#8b7767','#796558','#ab9885'][i%4];
   g.fillRect((i*77%249)+2*Math.sin(i),56*((i*.617)%1),1.97,1);
  }
 });
 k.block(0,0,0,w,d,3.42,stone,undefined,pebble);
 k.wall(-23,v+.11,.1,45,3.22,pebble);
 k.wall(32.25,v+.11,.1,26,3.22,undefined,0,bone);
 k.block(6,v-.25,0,27,1,3.31,ink);
 k.wall(6,v+.39,.07,26.55,3.15,k.art.pane('office',1,6),0,0x859197);
 door(k,5,v+.5,10.5,2.91);
 for(const s of [-1,1]){
  const dir=s>0?1:3;
  for(let i=-2;i<=2;i++){
   const z=i*17;
   k.wall(s*(a+.29),z+.62,.36,11,2.87,k.art.pane('office',1,3),dir,0x798281);
   k.block(s*(a+4),z,.04,2.07,2.18,3.43,stone);
  }
 }
 k.block(0,3,3.39,w+11,d+11,h-3.39,bone,null,null,0xc8c8c2);
 k.block(0,3,3.34,w+11.5,d+11.5,.09,base);
 k.block(4,v+14,3.38,34.7,16,h-3.38,bone);
 k.block(4,v+14,3.35,35,16.4,.11,base);
 // Vanowen Street's square plan, projecting central roof and dark
 // braced inlet are recognisable from the freeway and in flight.
 k.block(4,0,h,38,42,2.31,bone,null,null,0xb8b9b4);
 k.block(4,0,h+2.19,38.9,43,.13,chrome);
 k.block(5,28,h,11,10,1.92,ink);
 for(const x of [.4,5,9.6])k.block(x,33,h,.66,.46,1.94,chrome);
 for(const s of [-1,1])k.bar([5+s*5,h+1.92,33.3],[5+s*1.55,h,33.3],.128,chrome);
 k.slab(0,v+5,103,10,0xcac6b7,.047);
 k.slab(4,v+18,34,4.32,0xc9c8bb,.044);
 k.block(4,v+20,.021,34,.68,.12,green);
 for(const [x,z] of dmvPosts){
  k.block(x,v+z,.025,1.82,1.92,3.38,stone);
  k.block(x,v+z,.046,1.88,2.01,1.03,base);
 }
 for(const [x,len] of [[-23,45],[30,32]])k.block(x,v+9.65,.03,len,.63,.14,green);
 channelLetters(k,'STATE OF CALIFORNIA',-25.5,v+.33,2.28,1.33,.49,0x201f23);
 for(const [i,name] of ['DEPARTMENT OF','MOTOR VEHICLES'].entries())
  channelLetters(k,name,-25.5,v+.33,1.68-i*.58,1.91,.68,0x201f23);
 const branch=line(k,'VAN NUYS DMV',null,'#143a69',185);
 k.label(4,v+22.32,3.51,31,1.02,branch);
 for(const s of [-1,1])k.label(s*(a+5.65),16,3.57,35,.98,branch,s>0?1:3);
 const blueplate=print(k,'dmv-directions',139,g=>{
  g.fillStyle='#19487b';g.fillRect(-4,-4,256,64);
  type(g,'DMV',48,30,41,75,'white','italic 900');
  type(g,'DRIVING',163,16,23,129,'white');
  type(g,'TEST',144,41,23,89,'white');
  g.fillStyle='white';g.fillRect(199,37,25,6);
  g.beginPath();g.moveTo(223,31);g.lineTo(240,40);g.lineTo(223,50);g.fill();
 });
 k.label(33,v+.33,1.41,15.8,.84,blueplate);
 k.trim(()=>{
  for(const x of dmvBollards){
   const z=v+8.8;
   k.block(x,z,.04,.62,.62,1.08,0x222727);
   k.block(x,z,.91,.65,.65,.1,0xf9be33);
  }
  for(let i=-5;i<=5;i++)k.wall(i*9,v+8.58,3.51,.09,1.1,undefined,0,chrome);
  for(let i=-2;i<=2;i++)k.wall(4+i*8,21.13,h,.16,2.17,undefined,0,chrome);
  for(let i=0;i<6;i++){
   const x=-5+i*4;
   k.wall(x,v+.93,1.22,.98+i%2,.58,undefined,0,i%3===0?0xf3c471:white);
   k.wall(x,v+.99,1.59,.92+i%2,.12,undefined,0,blue);
  }
  // Keep the kerb cut by the blue spaces clear of posts.
  for(const x of [-47,-34,-26,-13]){
   k.slab(x,v+19,.38,18,blue,.052);
   if(x===-26||x===-47){
    k.slab(x+7,v+19,5.2,5.2,blue,.051);
    const p=(a,b)=>[x+7+a,.058,v+19+b];
    for(let j=0;j<11;j++){
     const pt=(i,r)=>p(r*Math.sin(i*.42)-.4,r*Math.cos(i*.42)-.18);
     k.quad(pt(j,1.43),pt(j+1,1.43),pt(j+1,1.14),pt(j,1.14),white);
    }
    k.disk(x+6.7,v+20.91,.059,.43,.43,white,8);
    k.slab(x+6.66,v+19.83,.34,1.49,white,.059);
    k.slab(x+6,v+19.25,1.67,.35,white,.059);
    k.slab(x+5.26,v+18.63,.29,1.45,white,.059);
   }
  }
  for(let i=0;i<6;i++){
   const t=v+10+i*2.72;
   k.quad([-34,.051,t],[-26,.051,t+2.51],[-26,.051,t+2.9],[-34,.051,t+.39],blue);
  }
  k.slab(-30,v+29,39,.37,0xf3c439,.055);
 });
}
