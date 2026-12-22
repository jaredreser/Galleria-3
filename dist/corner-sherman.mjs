import {buildVallarta} from './vallarta.mjs';
import {white,hedge,palm,shadeTree} from './valley-fixtures.mjs';
import {oval,path,type,signFace,cabinet} from './valley-signs.mjs';
import {print,storefront,line,parkingRow} from './corner-kit.mjs';

const colors=['#ea2529','#fb9020','#29a849','#156fc0','#ffde12','#25a65d','#ed2f26'];
// Paint the old, irregular letterforms individually, including the inward
// facing R and its two quotation marks. The pylon uses the same outlines.
function letters(g,w,h){
 g.scale(w/431,h/100);
 g.lineCap='round';g.lineJoin='round';
 const paint=(idx,x,y,a,fn)=>{
  g.save();g.translate(x,y);g.rotate(a);
  for(const [tint,stroke] of [['#41265a',10],['#fffceb',7],[colors[idx],1]]){
   const pen=(p,weight)=>path(g,p,null,tint,weight+stroke,false);
   fn(pen);
  }
  g.restore();
 };
 paint(0,34,47,-.11,pen=>{pen([[-22,-25],[22,-25]],17);pen([[0,-24],[0,28]],19)});
 paint(1,90,53,.16,pen=>pen([[0,-23],[28,-23,27,21,1,23],[-27,24,-29,-23,0,-23]],16));
 paint(2,142,49,-.12,pen=>{pen([[-19,-26],[0,0],[20,-28]],17);pen([[0,0],[1,26]],17)});
 function s(pen){
  pen([[14,-20],[-16,-34,-30,-5,-2,1],[29,7,15,35,-17,22]],16.7);
 }
 paint(3,191,50,.21,s);
 paint(4,266,51,.08,pen=>{
  pen([[16,29],[17,-32],[3,-35,-25,-36,-20,-12],[-17,2,4,0,16,-2]],19);
  pen([[2,0],[-22,32]],19);
 });
 paint(5,344,52,-.11,pen=>pen([[-20,-23],[-20,4],[-20,35,20,35,20,4],[20,-25]],17));
 paint(6,401,48,.17,s);
 for(const a of [-1,1])for(const b of [0,1]){
  const x=266+a*(35+b*9);
  path(g,[[x,9],[x+a*7,9],[x+a*3,24],[x-a*2,24]],'#ffdd17','#fff6be',1.7);
 }
}
const spectrum=[0xd82726,0xeb7620,0xffce12,0x37a345,0x2095d2,0x564b98];
function playWindow(g){
 g.fillStyle='#194267';g.fillRect(-4,-4,256,64);
 // A train and stacked toy blocks in the ground-floor display.
 for(let j=0;j<3;j++){
  const x=j*36+10;
  g.fillStyle=colors[j];g.fillRect(x,15,33,33);
  type(g,'ABC'[j],x+16,34,26,25,'#fffdeb');
 }
 for(let j=0;j<3;j++){
  const x=134+j*40;
  g.fillStyle=colors[2-j];g.fillRect(x-8,23,35,16);
  if(j===0){
   g.fillRect(x+10,8,17,20);g.fillRect(x-6,13,7,14);
   g.fillStyle='#ffcc00';g.fillRect(x+5,6,26,5);
  }
  for(let i=0;i<2;i++)oval(g,x+i*18,40,6,6,'#27263a','#fcd036',2.6);
 }
}
function toys(k,o){
 k.period('early',()=>toyStore(k,o));
 k.period('modern',()=>buildVallarta(k,o));
 for(const s of [-1,1])parkingRow(k,s*25,o.d/2+14,2,s===1?[[1,0x3066a4]]:[[0,0x8e3633]]);
}
function toyStore(k,{d,w,h}){
 const v=d/2,rafter=0x60412d,red=0xb92626,cream=0xfff3cc;
 const logo=signFace(k,'toy-letters',256,2,letters);
 const toys=print(k,'toy-blocks',154,playWindow);
 const lineUp=line(k,'THE WORLD’S BIGGEST TOY STORE',null,'#fff9dc',253,'900');
 // Brown battens, deep white fascia and nested rainbow stripes that fold
 // down to flank the entry. Continue the marquee on both end elevations.
 k.block(0,0,.02,w,d,6.96,0xae8b65,null,null,0xa39689);
 k.block(0,0,.02,w+.6,d+.6,1.1,0x8a482d);
 k.block(0,v-4,2.9,w+1.03,13,h-2.9,rafter);
 k.block(0,v-4,h-.24,w+2,14,.26,0x462b22);
 for(let i=0;i<6;i++){
  const c=spectrum[5-i],x=28+i*1.4,y=3.5+i*.41;
  k.block(0,v+4.34,y,x*2+1.43,1.31,.43,c);
  for(const a of [-1,1])k.block(a*x,v+4.34,.04,1.43,1.31,y,c);
 }
 k.trim(()=>{
  for(let i=-52;i<=52;i+=2.12)k.block(i,v+2.62,3.12,.48,.33,h-3.35,0x795043);
 });
 k.block(0,v+2.51,4.05,89,6.4,4.21,cream);
 k.block(0,v+2.5,3.15,76,6.21,.98,red);
 k.label(0,v+5.83,3.23,62,.83,lineUp);
 logo(0,v+5.88,4.17,74,3.95);
 // Warehouse entrance split into in and out doors under the overhang.
 storefront(k,52,v,0x184379,3.06,0,16.3);
 k.block(0,v+.9,.06,.68,1.42,2.98,red);
 for(const a of [-1,1]){
  const side=a===1?1:3;
  k.block(a*43.98,v+.67,.08,16.56,1.73,3.89,cream);
  k.wall(a*43.98,v+1.64,.57,14.9,2.83,k.art.pane('store',1,3));
  k.label(a*43.98,v+1.78,.91,14.4,1.96,toys);
  k.block(a*4.38,v+1.45,2.25,7.15,.38,.62,a===1?red:0x238041);
  k.label(a*4.38,v+1.81,2.27,6.96,.56,line(k,a===1?'EXIT':'ENTER',null,'#ffffff',67));
  k.block(a*(w/2+.6),-1,2.71,1.81,61,3.87,cream);
  k.block(a*(w/2+.6),-1,2.41,1.85,61,.39,red);
  logo(a*(w/2+1.72),-1,2.83,55,3.62,side);
  for(let i=0;i<6;i++)k.block(a*(w/2+.57),31+i*1.23,.05,1.64,1.29,6.85,spectrum[i]);
 }
 const x=-45,z=v+13;
 for(const s of [-1,1])k.block(x,z+s*8,0,1.29,1.45,5.4,rafter);
 k.block(x,z,6.02,2.07,26.5,2.69,cream);
 for(const s of [-1,1])logo(x+s*1.16,z,6.12,25.79,2.47,s===1?1:3);
 for(let i=0;i<6;i++)k.block(x,z,5.26+i*.13,2.09,26.5,.132,spectrum[5-i]);
}
function woods(k,{w,d,h}){
 const x=w/2-12,z=d/2,ivory=0xecd7b9,tile=0x99553c,walnut=0x56392c;
 const sign=print(k,'woods',242,g=>{
  g.fillStyle='#1b4434';g.fillRect(-4,-4,256,64);
  g.lineWidth=1.5;g.strokeStyle='#d6bf7f';g.strokeRect(1,1,246,54);
  type(g,'Kimberly Woods',124,22,32,233,'#ffe596','italic 900','Georgia,serif');
  type(g,'A P A R T M E N T S',124,45,12,149,'#fff9d2');
 });
 const windows=k.art.pane('condo',3,12);
 k.slab(0,0,w,d,0x799257,.035,true);
 k.block(0,12-z,0,w,24,8.79,ivory,windows,k.art.pane('condo',3,5));
 k.hip(0,12-z,8.78,w+3,29,h-8.78,tile);
 k.slab(0,11,25,74,0xd8caad,.048,true);
 k.slab(0,7.5,18.41,33.74,white,.051);
 k.slab(0,7.5,16,31,0x3887aa,.054);
 k.slab(0,56,15,36,0xc9bda3,.046,true);
 for(const s of [-1,1]){
  const u=s*x;
  k.block(u,12,0,24,d-24,8.84,ivory);
  k.hip(u,12,8.79,27,d-21,h-8.79,tile,.08);
  k.wall(u,z+.11,.29,23,8.3,k.art.pane('condo',3,3));
  for(const a of [-1,1])k.wall(u+a*12.1,12,.18,d-25,8.48,windows,a===1?1:3);
  k.trim(()=>{
   for(let j=0;j<3;j++){
    const y=.24+j*2.84;
    for(const a of [-1,1]){
     k.block(u+a*12.24,12,y, .44,d-25,.14,white);
     for(let i=-4;i<=4;i++)k.block(u+a*12.28,12+i*9.49,y, .46,.59,2.78,ivory);
    }
    k.block(u,z+.22,y,23.75,.38,.13,white);
    for(const x of [-3.85,3.85])k.block(u+x,z+.22,y,.44,.45,2.79,ivory);
   }
  });
  // Projecting balconies on both the street and the pool court.
  for(let j=1;j<3;j++){
   const y=j*2.84;
   k.block(u,z+1.52,y,19,4,.18,walnut);
   k.block(u,z+3.4,y+1.02,19,.41,.1,walnut);
   k.trim(()=>{for(let i=-8;i<=8;i++)k.block(u+i,z+3.4,y+.07,.18,.2,1,walnut)});
   for(const a of [-1,0,1]){
    const t=10+a*28;
    k.block(s*15,t,y,4,20,.18,walnut);
    k.block(s*13.1,t,y+.93,.33,20,.12,walnut);
    for(const r of [-1,1])k.block(s*13.1,t+r*9.8,y,.38,.4,.97,walnut);
   }
  }
  hedge(k,u,z+5.7,24,6,1.14);
  hedge(k,s*13,31,7,26,.8);
  palm(k,s*13.5,z-4,10.23+s*.96,s);
  shadeTree(k,s*12.96,-23,6.58,s,6.3);
  k.block(s*13,z+4,.03,3,3,3.57,ivory);
  k.block(s*13,z+4,.04,3.4,3.4,.88,walnut);
 }
 k.block(0,z+3.91,3.03,29,4.06,.52,walnut);
 k.hip(0,z+4,3.55,30,8,.65,tile,.73);
 cabinet(k,0,z+6.55,2.62,30.3,2.11,sign,walnut);
}
export const shermanCorners={toys,woods};
