// Van Nuys field office, adapted from the DMV's Vanowen Street photograph.
// The covered walk and projecting car canopy are open at street level.
import {channelLetters,type} from './valley-signs.mjs';
import {print,line} from './corner-kit.mjs';
import {door,ink,white,chrome} from './valley-fixtures.mjs';
import {dmvPosts,dmvBollards} from './corner-fixtures-plan.mjs';

export function fieldOffice(k,{w,d,h}){
 const v=d/2,a=w/2,bone=0xeae7df,stone=0xb79f82,base=0x796858,green=0x16664f,blue=0x2261aa;
 const pebble=print(k,'dmv-aggregate',146,g=>{
  g.fillStyle='#a89380';g.fillRect(-4,-4,256,64);
  for(let i=0;i<1100;i++){
   g.fillStyle=['#dfc8ae','#8b7767','#796558','#ab9885'][i%4];
   g.fillRect((i*77%249)+2*Math.sin(i),56*((i*.617)%1),1.97,1);
  }
 });
 k.block(0,0,0,w,d,3.42,stone,undefined,pebble);
 k.wall(-35,v+.11,.1,80,3.22,pebble);
 k.wall(61,v+.11,.1,31.7,3.22,undefined,0,bone);
 k.block(25,v-.25,0,40,1,3.31,ink);
 k.wall(25,v+.39,.07,39.55,3.15,k.art.pane('office',1,8),0,0x859197);
 door(k,25,v+.5,13.42,2.91);
 for(const s of [-1,1]){
  const dir=s>0?1:3;
  for(let i=-2;i<=2;i++){
   const z=i*20;
   k.wall(s*(a+.29),z,.36,12,2.87,k.art.pane('office',1,3),dir,0x798281);
   k.block(s*(a+4),z-8,.04,2.07,2.18,3.43,stone);
  }
 }
 k.block(0,3,3.39,w+11,d+11,h-3.39,bone,null,null,0xacaea9);
 k.block(0,3,3.34,w+11.5,d+11.5,.09,base);
 k.block(24,v+14,3.38,53,16,h-3.38,bone);
 k.block(24,v+14,3.35,53.4,16.4,.11,base);
 // Penthouse and air handler visible above the low white roofline.
 k.block(12,-2,h,61,49,2.31,bone,null,null,0xb8b9b4);
 k.block(12,-2,h+2.19,62.2,50.2,.13,chrome);
 k.block(25,28,h,13,10,1.92,ink);
 for(const x of [20,25,30])k.block(x,33,h,.66,.46,1.94,chrome);
 for(const s of [-1,1])k.bar([25+s*5.9,h+1.92,33.3],[25+s*1.9,h,33.3],.128,chrome);
 k.slab(0,v+5,164,10,0xcac6b7,.047);
 k.slab(24,v+18,51,4.32,0xc9c8bb,.044);
 k.block(24,v+20,.021,51,.68,.12,green);
 for(const [x,z] of dmvPosts){
  k.block(x,v+z,.025,2.42,2.62,3.38,stone);
  k.block(x,v+z,.046,2.48,2.71,1.03,base);
 }
 for(const [x,len] of [[-33.5,82],[63,30]])k.block(x,v+9.65,.03,len,.63,.14,green);
 // State name stays on the cast-stone wall. Enlarge the branch name on
 // the projecting canopy for people following Burbank from either side.
 channelLetters(k,'STATE OF CALIFORNIA',-34,v+.33,2.39,1.67,.58,0x201f23);
 for(const [i,name] of ['DEPARTMENT OF','MOTOR VEHICLES'].entries())
  channelLetters(k,name,-34,v+.33,1.68-i*.7,2.27,.82,0x201f23);
 const branch=line(k,'VAN NUYS DMV',null,'#143a69',185);
 k.label(24,v+22.18,3.51,39,1.02,branch);
 for(const s of [-1,1]){
  const x=s*(a+5.65);
  k.label(x,18,3.57,35,.98,branch,s>0?1:3);
 }
 const blueplate=print(k,'dmv-directions',139,g=>{
  g.fillStyle='#19487b';g.fillRect(-4,-4,256,64);
  type(g,'DMV',48,30,41,75,'white','italic 900');
  type(g,'DRIVING',163,16,23,129,'white');
  type(g,'TEST',144,41,23,89,'white');
  g.fillStyle='white';g.fillRect(199,37,25,6);
  g.beginPath();g.moveTo(223,31);g.lineTo(240,40);g.lineTo(223,50);g.fill();
 });
 k.label(62,v+.33,1.41,21,.96,blueplate);
 k.trim(()=>{
  for(const x of dmvBollards){
   const z=v+8.8;
   k.block(x,z,.04,.62,.62,1.08,0x222727);
   k.block(x,z,.91,.65,.65,.1,0xf9be33);
  }
  for(let i=-5;i<=5;i++)k.wall(i*14,v+8.58,3.51,.09,1.1,undefined,0,chrome);
  for(let i=-2;i<=2;i++)k.wall(12+i*11,22.59,h,.16,2.17,undefined,0,chrome);
  for(let i=0;i<6;i++){
   const x=10+i*6;
   k.wall(x,v+.93,1.22,.98+i%2,.58,undefined,0,i%3===0?0xf3c471:white);
   k.wall(x,v+.99,1.59,.92+i%2,.12,undefined,0,blue);
  }
  // Keep the kerb cut by the blue spaces clear of posts.
  for(const x of [-68,-54,-44,-30]){
   k.slab(x,v+19,.38,18,blue,.052);
   if(x===-44||x===-68){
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
   k.quad([-54,.051,t],[-44,.051,t+2.51],[-44,.051,t+2.9],[-54,.051,t+.39],blue);
  }
  k.slab(-21,v+30,80,.37,0xf3c439,.055);
  for(const [x,z] of [[-10,v+20],[56,v+28]]){
   k.slab(x,z,9,1,white,.054);
   k.quad([x-4.5,.055,z-2.1],[x-4.5,.055,z+2.1],[x-9,.055,z],null,white);
  }
 });
}
