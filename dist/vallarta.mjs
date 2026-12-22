// The former toy warehouse on Sherman Way. Both eras retain the same
// footprint, parking stalls, sign uprights and piers beside the storefront.
import {trace} from './modern-store-signs.mjs';
import {vallarta as logo} from './valley-tenant-traces.mjs';
import {print,line} from './corner-kit.mjs';
import {white,door} from './valley-fixtures.mjs';
import {signFace,path} from './valley-signs.mjs';

const stucco=0xfff9e9,iron=0x372c29,tile=0xb4c8cd;
function azulejo(k){
 return print(k,'vallarta-tile',113,g=>{
  g.fillStyle='#f3eedc';g.fillRect(-4,-4,256,64);
  g.scale(248/112,1);
  for(let i=0;i<=8;i++)for(let j=0;j<=4;j++){
   const u=i*14,v=j*14;
   g.save();g.translate(u,v);
   path(g,[[0,-7],[3,-3],[7,0],[3,3],[0,7],[-3,3],[-7,0],[-3,-3]],'#286389');
   path(g,[[0,-3],[3,0],[0,3],[-3,0]],'#f7f6ea');
   g.fillStyle='#6c9eb4';g.fillRect(5,5,4,4);
   g.restore();
  }
 });
}
function lamp(k,x,v){
 k.bar([x,3.75,v],[x,4.11,v+1.19],.065,iron);
 k.bar([x,4.11,v+1.19],[x,3.91,v+2.08],.065,iron);
 k.drum(x,v+2.08,3.75,.77,.77,.17,iron,7,.46);
 k.disk(x,v+2.08,3.75,.65,.65,0xffeca9,7);
}
function bay(k,x,v,uv){
 // Shallow arched recess with blue and white tile below the spring line.
 k.wall(x,v+.1,.08,10.1,3.95,undefined,0,0xe7dfcb);
 k.wall(x,v+.22,.12,9.78,2.39,uv);
 const pt=(i,depth,dy=0)=>[x+5.08*(i/4-1),3.68+.43*(1-(i/4-1)**2)+dy,v+depth];
 for(let i=0;i<8;i++){
  const a=pt(i,1.37),b=pt(i+1,1.37);
  k.quad(a,b,[b[0],4.34,b[2]],[a[0],4.34,a[2]],stucco);
  k.quad(pt(i,.14),pt(i+1,.14),b,a,tile);
 }
 for(const s of [-1,1])k.quad([x+5.05*s,.03,v],[x+5.05*s,.03,v+1.37],pt(4+4*s,1.37),pt(4+4*s,.13),stucco);
}
export function buildVallarta(k,{w,d,h}){
 const v=d/2,uv=azulejo(k);
 const name=signFace(k,'vallarta',256,2,(g,w,h)=>{g.scale(1,h/71);trace(g,logo,0,0,w,71)});
 k.block(0,0,0,w,d,6.98,stucco,null,null,0xcac6b7);
 k.block(0,v-4,3.18,w+1.03,13,h-3.18,stucco);
 k.block(0,v-4,h-.13,w+1.7,13.5,.18,iron);
 k.block(0,v+3.11,4.31,61,4.7,3.93,stucco);
 k.block(0,v+3.21,4.31,62,5.03,.18,iron);
 k.block(0,v+3.18,8.12,63,5.04,.17,iron);
 name(0,v+5.67,4.58,39.44,3.48);
 for(let i=-2;i<=2;i++)bay(k,i*10.85,v+2.67,uv);
 // The central tiled wall sits between two glazed entries.
 k.wall(0,v+2.64,.03,54.4,3.21,undefined,0,stucco);
 for(let j=-2.5;j<=2.5;j++){
  const u=j*10.85;
  k.block(u,v+3.45,.03,.83,1.36,4.31,stucco);
  k.bar([u,4.56,v+5.69],[u,5.25,v+5.69],.095,iron);
  lamp(k,u,v+4.1);
 }
 for(const s of [-1,1]){
  const side=s===1?1:3,x=43.55*s;
  k.block(31.5*s,v+4.34,0,8.43,1.31,5.95,stucco);
  k.wall(31.5*s,v+5.07,.1,7.87,2.47,uv);
  k.wall(x,v+.11,.14,15.65,5.82,k.art.pane('store',1,4));
  door(k,x,v+.41,11,2.77);
  k.wall(x,v+2.62,3.36,15,3.15,uv);
  k.block(x,v+3.25,3.02,18.2,4.96,.36,iron);
  k.block(x,v+2.49,6.42,18.2,1.44,.17,iron);
  name(s*(w/2+.61),-16,3.36,39,3.41,side);
  for(const [i,t] of ['TORTILLERIA','PANADERIA'].entries())
   k.label(s*(w/2+.64),13+i*14,4.8,13.44,.95,line(k,t,null,'#b51d29',134),side);
  // Dark louvered return at both end walls, visible from passing cars.
  k.wall(s*(w/2+.69),v-4,3.31,8,4.2,undefined,side,iron);
  k.trim(()=>{
   for(let i=0;i<15;i++)k.wall(s*(w/2+.81),v-4,3.46+i*.26,8,.1,undefined,side,0x926f58);
   for(const j of [-1,1])k.block(x+j*4.1,v+2,.02,.52,.52,.92,0xf8b926);
  });
 }
 // Keep the existing low-profile road sign on its two steel posts.
 const x=-45,z=v+13;
 for(const s of [-1,1])k.block(x,z+s*8,0,1.29,1.45,5.4,iron);
 k.block(x,z,5.26,2.07,26.5,3.45,white);
 k.block(x,z,5.26,2.14,26.6,.19,0x0c8c50);
 for(const s of [-1,1])name(x+s*1.16,z,5.5,25.12,2.31,s===1?1:3);
}
