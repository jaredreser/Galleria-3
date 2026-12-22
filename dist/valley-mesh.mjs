import * as T from './vendor/three.module.min.js';
import {cacheStaticTransform} from './static-transform.mjs';
import {compact} from './mobile-graphics.mjs';
import {createValleyArt} from './valley-art.mjs';

// Author horizontal dimensions in local plan units and vertical ones in m.
// Fold every facade, fixture and sign into indexed static, spatial batches.
// Coarse shells keep the skyline. Fine trim only renders near the camera.
const M=.31,white=0xffffff,TAU=Math.PI*2;
const side={S:[1,0],W:[0,-1],N:[-1,0],E:[0,1]};
// Grow per-cell typed arrays only as needed. Keep UVs and vertex colours
// packed even while building, especially during the first mobile frame.
class VertexBatch{
 constructor(type,lit,detail,era,shadow){
  Object.assign(this,{type,lit,detail,era,shadow});
  this.snow=[];this.count=0;this.used=0;this.reserve(192);
 }
 reserve(n){
  const allocate=(Type,length,prior)=>{
   const data=new Type(length);
   if(prior)data.set(prior);return data;
  };
  this.capacity=n;
  this.points=allocate(Float32Array,n*3,this.points);
  this.colors=allocate(Uint8Array,n*3,this.colors);
  this.uv=allocate(Uint16Array,n*2,this.uv);
  if(!this.index)this.index=new Uint16Array(n*1.5);
 }
 room(vertices,indices){
  if(this.count+vertices>this.capacity)this.reserve(Math.max(this.capacity*2,this.count+vertices));
  if(this.used+indices>this.index.length){
   const next=new Uint16Array(Math.max(this.index.length*2,this.used+indices));
   next.set(this.index);this.index=next;
  }
 }
 face(four){
  const i=this.count;
  this.room(4,6);
  const a=this.index,j=this.used;
  a[j]=i;a[j+1]=i+1;a[j+2]=i+2;
  if(four){a[j+3]=i;a[j+4]=i+2;a[j+5]=i+3}
  this.used+=four?6:3;
  return i;
 }
 vertex(x,y,z,rgb,u,v){
  const i=this.count++,j=3*i;
  this.points[j]=x;this.points[j+1]=y;this.points[j+2]=z;
  this.colors[j]=rgb[0];this.colors[j+1]=rgb[1];this.colors[j+2]=rgb[2];
  this.uv[i*2]=Math.round(u*65535);this.uv[i*2+1]=Math.round(v*65535);
 }
 geometry(){
  if(this.count>65535)throw new RangeError('Valley scenery cell exceeds 16-bit indices');
  const g=new T.BufferGeometry(),n=this.count;
  g.setAttribute('position',new T.BufferAttribute(this.points.slice(0,n*3),3));
  g.setAttribute('color',new T.BufferAttribute(this.colors.slice(0,n*3),3,true));
  g.setAttribute('uv',new T.BufferAttribute(this.uv.slice(0,n*2),2,true));
  g.setIndex(new T.BufferAttribute(this.index.slice(0,this.used),1));
  if(!this.lit&&!this.shadow){
   g.computeVertexNormals();
   // Avoid the intermediate array created by TypedArray.from(iterable).
   const normals=g.attributes.normal.array,packed=new Int8Array(normals.length);
   for(let i=0;i<normals.length;i++)packed[i]=Math.round(127*normals[i]);
   g.setAttribute('normal',new T.BufferAttribute(packed,3,true));
  }
  g.computeBoundingSphere();
  return g;
 }
}
export function createValleyMesh(parent,world){
 const art=createValleyArt(),cells=new Map(),colors=new Map(),layers=[];
 const rotors=[];
 let pivot,angle=0;
 const stats={meshes:0,triangles:0,bytes:0,tiles:0};
 function paint(tint){
  if(colors.has(tint))return colors.get(tint);
  const c=new T.Color(tint),a=[c.r,c.g,c.b].map(n=>Math.round(n*255));
  colors.set(tint,a);return a;
 }
 function at(x,z,face='S',yaw=0,scale=1){
  const unit=M*scale;
  const [wx,wz]=world([x,z]),[c,s]=yaw?[Math.cos(yaw),Math.sin(yaw)]:side[face],batches={};
  let detail=false,era='all',lit=false,shade=false,moving='',b;
  function layer(){
   const type=moving+(shade?'shade':lit?'signs':detail?'trim':'shell')+era;
   if(batches[type])return b=batches[type];
   const size=shade?285:lit?250:detail?155:355;
   const id=type+':'+Math.floor(wx/size)+':'+Math.floor(wz/size);
   b=cells.get(id);
   if(!b)cells.set(id,b=new VertexBatch(type,lit,detail,era,shade));
   if(moving)b.moving=moving;
   batches[type]=b;
  }
  layer();
  function trim(draw){const prev=detail;detail=true;layer();draw();detail=prev;layer()}
  function period(value,draw){const prev=era;era=value;layer();draw();era=prev;layer()}
  function turntable(u,v,part,draw){
   pivot??=new T.Vector3(wx+M*(c*u+s*v),0,wz+M*(-s*u+c*v));
   moving=part;layer();draw();moving='';layer();
  }
  function vertex([u,y,v],rgb,a,bv){
   b.vertex(wx+unit*(c*u+s*v),y,wz+unit*(-s*u+c*v),rgb,a,bv);
  }
  function quad(a,d,e,f,tint=white,uv=art.blank,snow=false){
   const i=b.face(!!f),rgb=paint(tint);
   vertex(a,rgb,uv[0],uv[1]);vertex(d,rgb,uv[2],uv[1]);vertex(e,rgb,uv[2],uv[3]);
   if(f)vertex(f,rgb,uv[0],uv[3]);
   if(snow)b.snow.push(i,f?4:3,rgb);
  }
  // The crowns share vertices and normals around each irregular ring.
  // Branch tips shade the underside and sunlit leaves lighten the top.
  function canopy(x,z,y,rx,rz,height,colors,seed,n=7,wide=true){
   const N=wide?3:2,base=b.count,uv=art.blank;
   b.room(n*N+2,n*N*6);
   const add=(point,tint)=>vertex(point,paint(tint),uv[0],uv[1]);
   const tri=(i,j,k)=>{
    b.index[b.used++]=i;b.index[b.used++]=j;b.index[b.used++]=k;
   };
   add([x,y-height*.61,z],colors[0]);
   for(let j=0;j<N;j++){
    const f=j/(N-1),w=j===0?.77:j===N-1?.69:1;
    for(let i=0;i<n;i++){
     const a=i*TAU/n+seed+.19*j,r=w*(1+.113*Math.cos(i*9.4+j+seed));
     const lift=.75*f-.31+.135*Math.sin(i*9.11+seed+j);
     add([x+rx*(r*Math.cos(a)+.09*f),y+height*lift,z+rz*(r*Math.sin(a)-.06*f)],
      colors[j===0?0:j===N-1&&Math.cos(i+seed)>.1?2:1]);
    }
   }
   const top=b.count;
   add([x+.16*rx,y+.73*height,z-.15*rz],colors[2]);
   for(let i=0;i<n;i++){
    let a=base+1+i,d=base+1+(i+1)%n;
    tri(base,a,d);
    for(let j=1;j<N;j++){tri(a,a+n,d+n);tri(a,d+n,d);a+=n;d+=n}
    tri(a,top,d);
   }
  }
  function shadow(x,z,w,d,rect=false,y=.058){
   const l=x-w/2,r=x+w/2,n=z-d/2,f=z+d/2;
   shade=true;layer();
   quad([l,y,f],[r,y,f],[r,y,n],[l,y,n],white,rect?art.contact:art.shade);
   shade=false;layer();
  }
  function slab(x,z,w,d,tint,y=.018,snow=false){
   const l=x-w/2,r=x+w/2,n=z-d/2,f=z+d/2;
   quad([l,y,f],[r,y,f],[r,y,n],[l,y,n],tint,art.blank,snow);
  }
  // Front, right, rear, left. Rotating the endpoints also keeps text readable.
  function wall(x,z,y,w,h,uv,dir=0,color=white,turn=0){
   const du=(turn?Math.cos(turn+dir*Math.PI/2):[1,0,-1,0][dir])*w/2;
   const dv=(turn?-Math.sin(turn+dir*Math.PI/2):[0,-1,0,1][dir])*w/2;
   quad([x-du,y,z-dv],[x+du,y,z+dv],[x+du,y+h,z+dv],[x-du,y+h,z-dv],color,uv);
  }
  // The transparent batch already contains a neutral 40% tint. Sample
  // its centre for clear windows with a real view into the room.
  function tintedPane(x,z,y,w,h,dir){
   const [a,b,c,d]=art.shade,u=(a+c)/2,v=(b+d)/2;
   shade=true;layer();wall(x,z,y,w,h,[u,v,u,v],dir);shade=false;layer();
  }
  function label(...args){lit=true;layer();wall(...args);lit=false;layer()}
  // A strip of bulbs can also face down, under a ceiling.
  function lightPanel(a,d,e,f,uv){
   lit=true;layer();quad(a,d,e,f,white,uv);lit=false;layer();
  }
  function block(x,z,y,w,d,h,tint,front,side,roof=tint){
   if(front||side){
    wall(x,z+d/2,y,w,h,front,0,front?white:tint);
    wall(x,z-d/2,y,w,h,side,2,side?white:tint);
    for(const k of [-1,1])wall(x+k*w/2,z,y,d,h,side,k===1?1:3,side?white:tint);
   }else{
    const l=x-w/2,r=x+w/2,n=z-d/2,f=z+d/2,t=y+h;
    quad([l,y,f],[r,y,f],[r,t,f],[l,t,f],tint);
    quad([r,y,n],[l,y,n],[l,t,n],[r,t,n],tint);
    quad([r,y,f],[r,y,n],[r,t,n],[r,t,f],tint);
    quad([l,y,n],[l,y,f],[l,t,f],[l,t,n],tint);
   }
   slab(x,z,w,d,roof,y+h,true);
   if(y>.19)quad([x-w/2,y,z-d/2],[x+w/2,y,z-d/2],[x+w/2,y,z+d/2],[x-w/2,y,z+d/2],tint);
  }
  function disk(x,z,y,rx,rz,color,count=20,irregular=0){
   const pt=i=>{
    const a=i/count*TAU,f=1+irregular*(Math.cos(3*a+x)+Math.sin(5*a+z));
    return [x+rx*Math.cos(a)*f,y,z-rz*Math.sin(a)*f];
   };
   let prev=pt(1);const first=pt(0);
   for(let i=2;i<count;i++){const p=pt(i);quad(first,prev,p,null,color);prev=p}
  }
  function drum(x,z,y,rx,rz,h,color,count=16,factor=1,top=true){
   const pt=(a,r,y)=>[x+rx*r*Math.sin(a),y,z+rz*r*Math.cos(a)];
   for(let i=0;i<count;i++){
    const a=TAU*i/count,d=TAU*(i+1)/count;
    quad(pt(a,1,y),pt(d,1,y),pt(d,factor,y+h),factor?pt(a,factor,y+h):null,color);
   }
   if(top&&factor)disk(x,z,y+h,rx*factor,rz*factor,color,count);
  }
  function hip(x,z,y,w,d,h,tint,peak=.63){
   const point=(u,v)=>[x+u*w/2,y,z+v*d/2],l=[x-w*peak/2,y+h,z],r=[x+w*peak/2,y+h,z];
   quad(point(-1,1),point(1,1),r,l,tint,art.blank,true);
   quad(point(1,-1),point(-1,-1),l,r,tint,art.blank,true);
   quad(point(1,1),point(1,-1),r,null,tint,art.blank,true);
   quad(point(-1,-1),point(-1,1),l,null,tint,art.blank,true);
  }
  // Square posts, sloping supports, trusses and lamp arms. Width is in m.
  function bar(a,d,width,color){
   const x=(d[0]-a[0])*M,y=d[1]-a[1],z=(d[2]-a[2])*M;
   const len=Math.hypot(x,y,z),r=width/2,flat=Math.hypot(x,z);
   if(len<.00001)return;
   const u=flat?z/flat:1,v=flat?-x/flat:0;
   function pt(p,i,j){return [p[0]+r*(i*u+j*v*y/len)/M,p[1]+r*j*flat/len,p[2]+r*(i*v-j*u*y/len)/M]}
   // Brackets, wires and thin railings share a double-sided material.
   // Cross two diagonal planes through the same four corners, retaining
   // the silhouette at every angle with half the indices and vertices.
   if(width<=.074){
    for(const j of [-1,1])quad(pt(a,1,j),pt(a,-1,-j),pt(d,-1,-j),pt(d,1,j),color);
    return;
   }
   for(const [i,j] of [[1,1],[1,-1],[-1,-1],[-1,1]])quad(pt(a,i,j),pt(a,j,-i),pt(d,j,-i),pt(d,i,j),color);
  }
  return {art,trim,period,turntable,quad,canopy,slab,shadow,wall,tintedPane,label,lightPanel,block,disk,drum,hip,bar};
 }
 function finish(){
  const {map,tileCount,restore}=art.finish();
  const walls=new T.MeshLambertMaterial({map,vertexColors:true,side:T.DoubleSide});
  // Cutout signs use an outward-facing panel on each readable side.
  // Culling the back avoids reversed letters showing through a curved edge.
  const signs=new T.MeshBasicMaterial({map,vertexColors:true,toneMapped:false,alphaTest:.4});
  walls.name='Valley architecture';signs.name='Valley lightboxes';
  // A small warm fill from the bulbs under the canopy, sharing the atlas
  // and shader with the walls. No per-fragment point lights or shadow maps.
  const carousel=walls.clone();carousel.name='Encino Place carousel';
  carousel.emissive.setHex(0x351e0a);
  const group=cacheStaticTransform(new T.Group());group.name='San Fernando Valley streets';parent.add(group);
  stats.tiles=tileCount;
  const ambient=new T.MeshBasicMaterial({map,transparent:true,depthWrite:false,toneMapped:false,polygonOffset:true,polygonOffsetUnits:-1});
  ambient.name='Valley ground shade';
  for(const b of cells.values()){
   if(!b.used)continue;
   const g=b.geometry();
   const mesh=cacheStaticTransform(new T.Mesh(g,b.shadow?ambient:b.lit?signs:b.moving?carousel:walls));
   mesh.name='Valley '+b.type;mesh.receiveShadow=!b.lit&&!b.shadow;group.add(mesh);
   const reach=b.shadow?(compact?68:120):b.lit?(compact?165:260):b.detail?(compact?86:155):Infinity;
   if(b.moving)rotors.push({mesh,lift:b.moving==='odd'?1:b.moving==='even'?-1:0});
   layers.push({mesh,era:b.era,snow:b.snow,sphere:g.boundingSphere,reach});
   stats.meshes++;stats.triangles+=g.index.count/3;
   stats.bytes+=Object.values(g.attributes).reduce((n,a)=>n+a.array.byteLength,g.index.array.byteLength);
  }
  cells.clear();colors.clear();
  let current,position,isSnow=false;
  function update(camera,visible=true){
   position=camera;group.visible=visible;
   if(!visible)return;
   for(const {mesh,era,sphere,reach} of layers){
    const active=era==='all'||era===current||era==='late'&&current!=='brick'||era==='early'&&current!=='modern';
    mesh.visible=active&&(!camera||sphere.center.distanceToSquared(camera)<(reach+sphere.radius)**2);
   }
  }
  function setSnow(value){
   if(value===isSnow)return;isSnow=value;
   for(const {snow,mesh} of layers){
    if(!snow.length)continue;
    const a=mesh.geometry.attributes.color;
    for(let i=0;i<snow.length;i+=3){
     const rgb=value?[211,224,231]:snow[i+2];
     for(let j=0;j<snow[i+1];j++)a.array.set(rgb,(snow[i]+j)*3);
    }
    a.needsUpdate=true;
   }
  }
  // Only the carousel turns. Keep its four batches in the normal atlas
  // and move whole meshes about the common pivot. No geometry uploads,
  // timers or forced frames away from the court or while looking away.
  function advanceCarousel(camera,dt){
   if(!pivot||!group.visible||!dt)return false;
   const dx=camera.position.x-pivot.x,dz=camera.position.z-pivot.z;
   if(dx*dx+dz*dz>36*36||Math.abs(camera.position.y)>15)return false;
   const m=camera.matrixWorld.elements;
   if(dx*m[8]+dz*m[10]+(camera.position.y-2)*m[9]<-4.5)return false;
   angle=(angle+dt*.44)%TAU;
   const c=1-Math.cos(angle),s=Math.sin(angle),lift=Math.sin(5*angle)*.113;
   const x=pivot.x*c-pivot.z*s,z=pivot.z*c+pivot.x*s;
   for(const {mesh,lift:phase} of rotors){
    mesh.matrix.makeRotationY(angle).setPosition(x,lift*phase,z);
    mesh.matrixWorldNeedsUpdate=true;
   }
   return true;
  }
  return {stats,restore,update,setSnow,advanceCarousel,setEra(era){current=era;update(position,group.visible)}};
 }
 return {at,finish};
}
