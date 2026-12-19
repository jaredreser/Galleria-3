// Ground-floor access through the Courtyard building. See the first-floor
// leasing plan linked in modern-footprints. Keep both traced footprints,
// their roofs, the existing storefronts and upper levels intact.
import {tracedModernBuildings} from './modern-footprints.mjs';
const office=tracedModernBuildings.find(b=>b.id==='north-offices');
const cafes=tracedModernBuildings.find(b=>b.id==='north-food-front');
// An inset shopfront below the cinema overhang gives the service lane
// walking width, including the old elevator call button's position. The
// upper storeys follow the full outline. Offsets are in plan units.
export const cinemaWalk=tracedModernBuildings.find(b=>b.id==='retail-rotunda-west').poly.map(([x,z],i)=>
 [x+(i===7||i===8?3:0),z+(i===6||i===7?2.2:i===8||i===9?4.4:0)]);
const garden=office.holes[0];
const [[left,south],[,north],[right]]=garden;
const west=128,east=232,back=130,front=office.poly[9][1],hallN=148,hallS=163;
const [a,b]=cafes.poly.slice(8,10);
const facadeX=z=>a[0]+(b[0]-a[0])*(z-a[1])/(b[1]-a[1]);
const pointInGap=(p,axis,lo,hi)=>p[axis]>=lo&&p[axis]<=hi;
const rectangle=([w,n,e,s])=>[[w,n],[e,n],[e,s],[w,s]];
const outer=[[west,back],[east,back],[east,hallN],[a[0],hallN],a,[facadeX(hallS),hallS],[east,hallS],[east,front],[west,front]];
const patio=[left,north,right,south];
const doors=[
 // The south service passage beside the old elevator coordinates.
 {a:[160,front],b:[177,front],axis:0},
 // The existing Starbucks sign is one bay north of the public exit.
 {a:[facadeX(153),153],b:[facadeX(160.6),160.6],axis:1},
 {a:[181,south],b:[194,south],axis:0},
 {a:[right,178],b:[right,191],axis:1}
];
const [service,plaza,courtSouth,courtEast]=doors;
const roomWalls=[
 [[west,back],[east,back]],[[west,back],[west,front]],
 [[west,front],office.poly[10]],[[east,back],[east,hallN]],
 [[east,hallS],[east,front]],[[east,hallN],outer[3]],[[east,hallS],outer[5]]
];
const gardenWalls=[
 [[left,north],[right,north]],[[left,north],[left,south]],
 [[left,south],courtSouth.a],[courtSouth.b,[right,south]],
 [[right,north],courtEast.a],[courtEast.b,[right,south]]
];
const walls=[...roomWalls,...gardenWalls,
 [office.poly[10],service.a],[service.b,[east,front]],
 [outer[3],a],[a,plaza.a],[plaza.b,outer[5]]];
// The joints on either side of the passage cross two different building
// rings. Both the mesh clipping and ground probes use these same extents.
function gap(id,p,q){
 const near=(u,v)=>Math.abs(u-v)<.01;
 if(id===office.id){
  if(near(p[1],front)&&near(q[1],front))return [0,service.a[0],service.b[0]];
  if(near(p[0],office.poly[9][0])&&near(q[0],office.poly[9][0]))return [1,hallN,hallS];
 }
 if(id===cafes.id){
  if(near(p[0],cafes.poly[0][0])&&near(q[0],cafes.poly[0][0]))return [1,hallN,hallS];
  if(p===a&&q===b)return [1,plaza.a[1],plaza.b[1]];
 }
}
export function officeFrontage(id,p,q){
 const opening=gap(id,p,q);
 if(!opening)return null;
 const [axis,lo,hi]=opening;
 const at=k=>p.map((v,i)=>v+(q[i]-v)*(k-p[axis])/(q[axis]-p[axis]));
 const ranges=p[axis]<q[axis]?[[p,at(lo)],[at(hi),q]]:[[p,at(hi)],[at(lo),q]];
 return {ranges,opening:p=>pointInGap(p,axis,lo,hi)};
}

// Public passages frame the garden. Leave the old lift and food-court
// positions clear, including the view from the original Elevator court stop.
const fixtures=[];
function add(type,p,width,depth,height){
 const [x,z]=p,dx=width/.62,dz=depth/.62;
 fixtures.push({type,p,width,depth,height,bounds:[x-dx,z-dz,x+dx,z+dz]});
}
for(const x of [151,170,209,224])for(const z of [149,201.6,224.7]){
 if(x===170&&z===224.7||x===209&&z===201.6)continue;
 add('column',[x,z],.49,.49,4.4);
}
for(const p of [[180,167],[199,190]])add('tree',p,2.24,2.24,.59);
for(const p of [[159,233.3],[180,233.3],[135,139],[168,163],[203,205],[219,144],[222,231]])add('pot',p,.91,.91,1.55);
for(const p of [[145,235.8],[193,235.8],[194,134],[178,203.8],[150,134]])add('bench',p,3.08,.76,.89);
add('desk',[218.4,195],1.17,5.4,1.81);
add('seat',[225,195],.67,.72,.94);
export const officeCourt={
 floor:1.2,ceiling:5.55,outer,garden,patio,doors,walls,roomWalls,gardenWalls,fixtures,
 rooms:[rectangle([west,back,east,front]),[outer[2],outer[3],a,outer[5],outer[6]]],
 // Sleeves overlap each edge of the original shell, including the wall
 // margin just outside it. Leave the actual doorposts solid.
 entries:[[service.a[0],front-1,service.b[0],front+1.9],[295,plaza.a[1],301,plaza.b[1]]],
 forBuilding:id=>id===office.id||id===cafes.id
};
export function officeLocation(x,z,h){
 if(Math.abs(h-officeCourt.floor)>.3||x<west||z<back||z>front)return '';
 if(x>=left&&x<=right&&z>=north&&z<=south)return 'Courtyard garden';
 if(x<=east)return 'Courtyard building';
 if(z>=hallN&&z<=hallS&&x<=(z<=a[1]?a[0]:facadeX(z)))return 'Office lobby';
 return '';
}
