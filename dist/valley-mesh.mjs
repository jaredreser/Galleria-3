import * as T from './vendor/three.module.min.js';
import {cacheStaticTransform} from './static-transform.mjs';
import {compact} from './mobile-graphics.mjs';
import {createValleyArt} from './valley-art.mjs';

// Author horizontal dimensions in local plan units and vertical ones in m.
// Fold every facade, fixture and sign into indexed static, spatial batches.
// Coarse shells keep the skyline. Fine trim only renders near the camera.
const M=.31,white=0xffffff,TAU=Math.PI*2;
const side={S:[1,0],W:[0,-1],N:[-1,0],E:[0,1]};
export function createValleyMesh(parent,world){
 const art=createValleyArt(),cells=new Map(),colors=new Map(),layers=[];
 const stats={meshes:0,triangles:0,bytes:0,tiles:0};
 function paint(tint){
  if(colors.has(tint))return colors.get(tint);
  const c=new T.Color(tint),a=[c.r,c.g,c.b].map(n=>Math.round(n*255));
  colors.set(tint,a);return a;
 }
 function at(x,z,face='S',yaw=0){
  const [wx,wz]=world([x,z]),[c,s]=yaw?[Math.cos(yaw),Math.sin(yaw)]:side[face],batches={};
  let detail=false,era='all',lit=false,b;
  function layer(){
   const type=(lit?'signs':detail?'trim':'shell')+era;
   if(batches[type])return b=batches[type];
   const size=lit?250:detail?155:355;
   const id=type+':'+Math.floor(wx/size)+':'+Math.floor(wz/size);
   b=cells.get(id);
   if(!b)cells.set(id,b={type,lit,detail,era,points:[],colors:[],uv:[],index:[],snow:[]});
   batches[type]=b;
  }
  layer();
  function trim(draw){const prev=detail;detail=true;layer();draw();detail=prev;layer()}
  function period(value,draw){const prev=era;era=value;layer();draw();era=prev;layer()}
  function vertex([u,y,v],rgb,a,bv){
   b.points.push(wx+M*(c*u+s*v),y,wz+M*(-s*u+c*v));b.colors.push(rgb[0],rgb[1],rgb[2]);b.uv.push(a,bv);
  }
  function quad(a,d,e,f,tint=white,uv=art.blank,snow=false){
   const i=b.points.length/3,rgb=paint(tint);
   vertex(a,rgb,uv[0],uv[1]);vertex(d,rgb,uv[2],uv[1]);vertex(e,rgb,uv[2],uv[3]);
   b.index.push(i,i+1,i+2);
   if(f){vertex(f,rgb,uv[0],uv[3]);b.index.push(i,i+2,i+3)}
   if(snow)b.snow.push(i,f?4:3,rgb);
  }
  function slab(x,z,w,d,tint,y=.018,snow=false){
   const l=x-w/2,r=x+w/2,n=z-d/2,f=z+d/2;
   quad([l,y,f],[r,y,f],[r,y,n],[l,y,n],tint,art.blank,snow);
  }
  // Front, right, rear, left. Rotating the endpoints also keeps text readable.
  function wall(x,z,y,w,h,uv,dir=0,color=white){
   const du=[1,0,-1,0][dir]*w/2,dv=[0,-1,0,1][dir]*w/2;
   quad([x-du,y,z-dv],[x+du,y,z+dv],[x+du,y+h,z+dv],[x-du,y+h,z-dv],color,uv);
  }
  function label(...args){lit=true;layer();wall(...args);lit=false;layer()}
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
   for(const [i,j] of [[1,1],[1,-1],[-1,-1],[-1,1]])quad(pt(a,i,j),pt(a,j,-i),pt(d,j,-i),pt(d,i,j),color);
  }
  return {art,trim,period,quad,slab,wall,label,block,disk,drum,hip,bar};
 }
 function finish(){
  const {map,tileCount,restore}=art.finish();
  const walls=new T.MeshLambertMaterial({map,vertexColors:true,side:T.DoubleSide});
  const signs=new T.MeshBasicMaterial({map,vertexColors:true,side:T.DoubleSide,toneMapped:false});
  walls.name='Valley architecture';signs.name='Valley lightboxes';
  const group=cacheStaticTransform(new T.Group());group.name='San Fernando Valley streets';parent.add(group);
  stats.tiles=tileCount;
  for(const b of cells.values()){
   const g=new T.BufferGeometry();
   g.setAttribute('position',new T.Float32BufferAttribute(b.points,3));
   g.setAttribute('color',new T.Uint8BufferAttribute(b.colors,3,true));
   g.setAttribute('uv',new T.Uint16BufferAttribute(b.uv.map(n=>Math.round(n*65535)),2,true));
   g.setIndex(b.index);g.computeVertexNormals();
   // Packed normals are sufficient for flat stucco and masonry.
   g.setAttribute('normal',new T.Int8BufferAttribute(g.attributes.normal.array.map(n=>Math.round(127*n)),3,true));
   g.computeBoundingSphere();
   const mesh=cacheStaticTransform(new T.Mesh(g,b.lit?signs:walls));
   mesh.name='Valley '+b.type;mesh.receiveShadow=!b.lit;group.add(mesh);
   const reach=b.lit?(compact?165:260):b.detail?(compact?86:155):Infinity;
   layers.push({mesh,era:b.era,snow:b.snow,sphere:g.boundingSphere,reach});
   stats.meshes++;stats.triangles+=g.index.count/3;
   stats.bytes+=Object.values(g.attributes).reduce((n,a)=>n+a.array.byteLength,g.index.array.byteLength);
  }
  cells.clear();colors.clear();
  let current,position,isSnow=false;
  function update(camera){
   position=camera;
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
  return {stats,restore,update,setSnow,setEra(era){current=era;update(position)}};
 }
 return {at,finish};
}
