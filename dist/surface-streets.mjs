import * as T from './vendor/three.module.min.js';
import {overlayDepth} from './render-depth.mjs';
import {surfaceStreetNetwork,surfaceStreetHeight,principalStreetRegions} from './surface-streets-plan.mjs';
import {streetShapes,clipStreetLine,offsetStreetPath,streetDashes} from './street-geometry.mjs';

// Shared static pavement and shoulder boundaries replace per-segment slabs.
// Surface triangles are subdivided only where a short junction grade needs it.
export function buildSurfaceStreets({add,at,shape,material,asphalt,buff,paint,gold}){
 const network=surfaceStreetNetwork();
 const road=material('Street pavement asphalt',0xffffff,{map:asphalt.map,roughness:.96});
 const shoulder=material('Street shoulder paving',buff.color.getHex(),{roughness:.96});
 const edgePaint=material('Street edge road paint',paint.color.getHex(),{roughness:.85,...overlayDepth});
 const centerPaint=material('Street center lane paint',gold.color.getHex(),{roughness:.85,...overlayDepth});
 const mesh=(positions,mat)=>{
  if(!positions.length)return;
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(positions,3));
  const uv=[];for(let i=0;i<positions.length;i+=3)uv.push(positions[i],positions[i+2]);
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.computeVertexNormals();add(g,mat);g.dispose();
 };
 function surface(rings,mat,offset=0){
  // Keep the cached height on each temporary vertex. A grade break
  // may reuse the same endpoint through eighteen levels of subdivision.
  const positions=[],heights=new Map();
  function vertex(x,z){
   const key=x.toFixed(5)+','+z.toFixed(5);
   let y=heights.get(key);
   if(y===undefined){y=surfaceStreetHeight(x,z)+offset;heights.set(key,y)}
   return [x,z,y];
  }
  const mid=(a,b)=>vertex((a[0]+b[0])/2,(a[1]+b[1])/2);
  const triangle=(a,b,c,depth=0)=>{
   const ab=mid(a,b),bc=mid(b,c),ca=mid(c,a);
   const errors=[Math.abs(ab[2]-(a[2]+b[2])/2),Math.abs(bc[2]-(b[2]+c[2])/2),Math.abs(ca[2]-(c[2]+a[2])/2)];
   if(depth<18&&Math.max(...errors)>.002){
    // Bisect only the edge crossing a grade break. Four-way refinement of a
    // very long, thin street triangle would waste thousands of flat faces.
    const edge=errors.indexOf(Math.max(...errors));
    if(edge===0){triangle(a,ab,c,depth+1);triangle(ab,b,c,depth+1)}
    else if(edge===1){triangle(a,b,bc,depth+1);triangle(a,bc,c,depth+1)}
    else{triangle(a,b,ca,depth+1);triangle(ca,b,c,depth+1)}
    return;
   }
   for(const p of [a,c,b]){const q=at(p,p[2]);positions.push(q.x,q.y,q.z)}
  };
  for(const {outline,holes} of streetShapes(rings)){
   const path=p=>p.map(q=>new T.Vector2(...q)),s=new T.Shape(path(outline));s.holes=holes.map(h=>new T.Path(path(h)));
   const g=new T.ShapeGeometry(s),p=g.attributes.position,indices=g.index.array;
   const points=new Array(p.count);
   const point=j=>points[j]??=vertex(p.getX(j),p.getY(j));
   for(let i=0;i<indices.length;i+=3)triangle(point(indices[i]),point(indices[i+1]),point(indices[i+2]));
   g.dispose();
  }
  mesh(positions,mat);
 }
 for(const {outline,holes} of streetShapes(network.principal))shape(outline,holes,-.111,road);
 surface(network.pavement,road);surface(network.shoulders,shoulder,-.008);
 const white=[],yellow=[];
 function line(a,b,width,positions){
  const dx=b[0]-a[0],dz=b[1]-a[1],length=Math.hypot(dx,dz);if(length<.02)return;
  // Width is metres, while a/b use the .31 m plan grid.
  const nx=-dz/length*width/.62,nz=dx/length*width/.62;
  const points=[[a[0]-nx,a[1]-nz],[b[0]-nx,b[1]-nz],[b[0]+nx,b[1]+nz],[a[0]+nx,a[1]+nz]];
  for(const i of [0,2,1,0,3,2]){const p=points[i],q=at(p,surfaceStreetHeight(...p)+.014);positions.push(q.x,q.y,q.z)}
 }
 const unmarked=new Set(['lake-balboa-access','wildlife-access','dam-approach']);
 const residential=new Set(['adlon','bosque','empress','dickens','greenleaf','longridge','kester-south','encino-park','ranch']);
 for(const own of network.roads){
  if(residential.has(own.road.id))continue;
  const {road}=own,others=network.roads.filter(r=>r!==own).map(r=>r.paintClearance);
  const exclusions=[...principalStreetRegions,...network.airport,...network.localConnections,...others];
  const boulevard=road.halfWidth>=22;
  if(!unmarked.has(road.id))for(const offset of boulevard||road.id==='basin-west-access'?[-.76,.76]:[0]){
   const path=offsetStreetPath(road.points,offset);
   const runs=boulevard?path.slice(1).map((b,i)=>[path[i],b]):streetDashes(path);
   for(const [a,b] of runs)for(const [p,q] of clipStreetLine(a,b,exclusions))line(p,q,boulevard?.14:.11,yellow);
  }
  if(boulevard&&road.halfWidth>23)for(const side of [-1,1]){
   const lane=offsetStreetPath(road.points,side*road.halfWidth*.49);
   for(const [a,b] of streetDashes(lane,{spacing:35,length:12}))for(const [p,q] of clipStreetLine(a,b,exclusions))line(p,q,.14,white);
  }
  for(const side of [-1,1]){
   const points=offsetStreetPath(road.points,side*(road.halfWidth-1.4));
   for(let i=1;i<points.length;i++)for(const [a,b] of clipStreetLine(points[i-1],points[i],[...exclusions,own.inner]))line(a,b,.085,white);
  }
 }
 mesh(white,edgePaint);mesh(yellow,centerPaint);
 return {roads:network.roads.length,pavementRings:network.pavement.length,shoulderRings:network.shoulders.length};
}
