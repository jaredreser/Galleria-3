import {signFace,path,oval,type} from './valley-signs.mjs';
import {door,parking,palm,white,steel} from './valley-fixtures.mjs';

// The arched cream backplate stops short of the ends of LAND. Two
// horizontal rails carry the deep return on the individual mint letters.
function iceLetters(g){
 const plate='#d4b37d',edge='#725834',dark='#18271f';
 path(g,[[20,94],[20,65],[20,27,89,22],[158,27,158,65],[158,94],[158,102,150,102],[28,102],[20,102,20,94]],plate,edge,2);
 for(const x of [40,76,111,136]){
  g.fillStyle='#b1a06e';g.fillRect(x,41,6,54);
 }
 for(const [x,y] of [[31,32],[7,74]]){
  g.fillStyle=edge;g.fillRect(x,y,178-2*x,14);
  g.fillStyle='#f7e4c0';g.fillRect(x,y,178-2*x,11);
 }
 // Round the serif tips and draw in the shadow, gilded lip and face
 // separately. The cutouts remain clear all the way through to the rails.
 for(const [s,y,w] of [['ICE',27,110],['LAND',76,166]]){
  g.save();g.translate(89,y);g.font='900 54px Georgia, serif';g.textAlign='center';g.textBaseline='middle';
  g.scale(w/g.measureText(s).width,1);g.lineJoin='round';
  for(const [x,b,ink,border,thick] of [[-3,7,dark,dark,3],[-1,4,'#374832',dark,3],[0,0,'#d3f6da','#937231',2.9],[0,-.3,'#d3f6da','#d3f6da',.84]]){
   g.strokeStyle=border;g.lineWidth=thick;g.strokeText(s,x,b);g.fillStyle=ink;g.fillText(s,x,b);
  }
  g.restore();
 }
}
// Painted on the rink siding. The different poses follow the four
// figures on the original mural, including the little skater in a spin.
function rinkMural(g){
 g.fillStyle='#fff7df';g.fillRect(0,0,256,64);
 const blue='#4b88b5',green='#478679';
 path(g,[[17,60],[23,34,47,30],[47,34],[256,26],[256,28],[50,40],[22,42]],blue);
 path(g,[[12,49],[15,45],[251,34],[256,40]],blue);
 path(g,[[142,41],[256,34],[256,39],[156,41]],green);
 path(g,[[16,60],[18,53],[30,51],[252,46],[256,51],[37,51],[26,54],[25,61]],green);
 path(g,[[28,55],[94,70],[256,60],[256,55],[118,51],[44,51],[83,56]],blue);
 type(g,'ICE SKATING RINK',145,18,23.5,184,'#d84c30','900','Georgia, serif');
 const skater=(x,y,ink,body,arms,legs,hair=ink)=>{
  g.save();g.translate(x,y);g.lineJoin='round';g.lineCap='round';
  for(const [a,b,c,d] of legs){
   path(g,[[0,8],[a,b],[c,d]],null,ink,2,false);
   path(g,[[c-1,d+1],[c+2,d+1],[c+3,d]],null,'#334a61',.6,false);
  }
  path(g,arms,null,ink,1.9,false);path(g,body,ink);
  oval(g,0,0,2.5,2.95,hair);oval(g,.66,.36,1.66,2.1,ink);g.restore();
 };
 skater(32,20,'#f6c273',[[-2,2],[2,2],[2,8],[5,13],[-4,12],[-2,7]],[[-1,3],[-4,10],[2,7],[3,2]],[[1,17,2,25],[-1,17,-2,24]],'#8c4938');
 skater(82,30,'#1ab599',[[-2,2],[2,2],[-3,12],[-6,13]],[[-9,3],[-4,4],[0,3],[7,6]],[[-5,15,-6,19],[-3,14,-4,17]]);
 skater(128,32,'#b93d6d',[[-2,2],[2,2],[1,5],[5,10],[-6,10],[-3,5]],[[-6,6],[0,3],[5,1],[1,-1]],[[0,13,3,19],[-3,14,-4,18]]);
 skater(197,31,'#f0a164',[[-2,2],[2,2],[4,11],[-1,11]],[[-5,10],[-2,3],[1,3],[8,7]],[[3,15,4,21],[0,17,1,22]]);
}

export function buildIceland(k,{w,d,h}){
 const z=d/2,west=w/2,blue=0x587fb3,base=0x244775,trim=0x305687;
 const letters=signFace(k,'iceland-pole',186,2,iceLetters);
 k.block(0,0,0,w,d,h-.18,blue,null,null,0x989c9e);
 k.block(0,0,.02,w+.55,d+.55,1.29,base);
 k.block(0,0,h-.23,w+5,d+5,.24,trim,null,null,0xbabfc6);
 k.trim(()=>{
  for(let i=0;i<13;i++){
   k.wall(west+.07,0,1.36+i*.416,d,.035,undefined,1,0x47689a);
   k.wall(0,z+.08,1.36+i*.416,w,.035,undefined,0,0x47689a);
  }
  for(let i=-13;i<=13;i++)k.block(west+1,i*4,6.55,2.8,.37,.33,trim);
  for(let i=-22;i<=22;i++)k.block(i*4,z+1,6.55,.4,3,.33,trim);
 });
 // The photographed sign was on a post. Repeat its face on the long
 // west wall so both the name and the painted rink panel read from Van Nuys.
 letters(west+1.11,32,1.35,22.4,4.32,1);
 k.block(west+.54,-11,1.42,1.1,58.7,4.23,base);
 k.label(west+1.26,-11,1.51,58,4.06,k.art.tile('iceland-rink',rinkMural),1);
 k.block(west+1.64,-10,.02,3.33,62,.68,base);
 k.slab(west+1.65,-10,2.43,61,0x625548,.71);
 k.trim(()=>{
  for(const v of [-32,-18,2,10])k.canopy(west+1.65,v,.85,1.46,3,.81,[0x274331,0x42603c,0x557344],v);
  for(const v of [-31,-10,10,32]){
   k.bar([west,6.41,v],[west+3.1,6.41,v],.076,steel);
   for(const a of [-.78,.78]){
    k.drum(west+3,v+a,6.08,.61,.61,.34,steel,7,.54);
    k.disk(west+3,v+a,6.07,.53,.53,white,7);
   }
  }
 });
 // Keep the entrance and its illuminated reader facing the north lot.
 k.block(0,z,.01,75,8,5,white,k.art.pane('office',2,8));
 k.block(0,z+2,4.78,78,9,.28,trim);
 k.label(0,z+4.26,3.17,57,1.4,k.art.sign('ICE SKATING','#265583','#feffff'));
 door(k,0,z+4.4,14);
 for(const i of [-1,1]){
  if(i===-1)parking(k,-58,z+23,63,6+i);
  palm(k,i*86,z+(i===-1?53:11),15+i,i);
  k.block(i*37,z+3.9,.05,2,1.23,4.77,trim);
 }
 k.drum(-72,z+53,0,1.1,1.1,5.73,0xe9d8af,9);
 k.block(-72,z+53,5.36,12,1.9,2.4,0xb29963);
 for(const i of [-1,1])letters(-72,z+53+i*1.13,4.69,21,4.1,i===1?0:2);
}
