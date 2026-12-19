import {collisionParts} from './vehicle-scenery-policy.mjs';
// A compact interpretation of Los Angeles Valley College in the shared game
// geography. Horizontal positions use the .31 m tracing grid; heights, fixture
// widths and radii use metres. The campus is east of Van Nuys and north of Burbank.
// The stadium occupies the block across Victory from the quad.
import {gymnasticsBuilding,gymnasticsStops} from './gymnastics-plan.mjs';
const M=.31,F=Object.freeze,point=p=>F([...p]),rect=b=>F([...b]);
const outline=b=>F([[b[0],b[1]],[b[2],b[1]],[b[2],b[3]],[b[0],b[3]]].map(point));
const inside=(x,z,b,margin=0)=>x>=b[0]-margin&&x<=b[2]+margin&&z>=b[1]-margin&&z<=b[3]+margin;
const overlap=(y,h,bottom,top)=>y<top-.015&&y+h>bottom+.015;
const bounds=rect([1269,-3055,1999,-1535]),eastParking=rect([1921,-2012,1977,-1540]);
const athleticsBounds=rect([1409,-3055,1999,-2280]);
const grounds=F([rect([1269,-2180,1921,-1535]),athleticsBounds]);
const approach=rect([1118,-1712,1299,-1668]);
const approaches=F([approach,rect([1415,-2280,1443,-2180])]);
const publicConnector=rect([1080,-2258,1949,-2222]);
// Keep the authored athletics dimensions; rotate exactly once at the shared
// plan boundary so walls, artwork, field paint and movement use one transform.
export const valleyCollegeAthleticsPoint=(x,z)=>point([1679-(z+1870),-2670+(x-2359)]);
export const valleyCollegeAthleticsNormal=([x,z])=>point([-z,x]);
export const valleyCollegeAthleticsYaw=-Math.PI/2;
const solids=[],roundSolids=[],crowns=[],roofs=[];
const solid=(id,b,bottom,top,kind='building')=>{
 const s=F({id,bounds:rect(b),bottom,top,kind});solids.push(s);return s;
};
const support=(s)=>{roofs.push(F({id:s.id,bounds:s.bounds,height:s.top}));return s};
const mass=(id,b,top)=>support(solid(id,b,-.03,top));
const canopy=(id,b,bottom,top,posts=[])=>{
 const s=support(solid(id,b,bottom,top,'canopy'));
 const columns=posts.map((p,i)=>solid(id+'-column-'+i,[p[0]-.15/M,p[1]-.15/M,p[0]+.15/M,p[1]+.15/M],0,bottom,'column'));
 return F({...s,posts:F(posts.map(point)),columns:F(columns)});
};
const building=(id,name,b,style,volumes,door)=>F({id,name,bounds:rect(b),outline:outline(b),style,
 volumes:F(volumes),door:F({...door,p:point(door.p),normal:point(door.normal)})});

const libraryMain=mass('library-wings',[1459,-2150,1794,-2025],8.4);
const libraryCore=mass('library-rust-clerestory',[1574,-2145,1679,-2018],11.7);
const libraryRoof=canopy('library-projecting-roof',[1566,-2153,1687,-2010],11.7,12.05);
const libraryPorch=canopy('library-colonnade',[1439,-2025,1819,-1997],3.3,3.6,
 [[1464,-2001],[1539,-2001],[1709,-2001],[1794,-2001]]);
const humanities=mass('humanities',[1334,-2090,1439,-1890],4.8);
const humanitiesPorch=canopy('humanities-colonnade',[1439,-2075,1456,-1903],3.0,3.28,
 [[1452,-2060],[1452,-2010],[1452,-1960],[1452,-1910]]);
const sciences=mass('science',[1324,-1850,1474,-1752],5.3);
const sciencesPorch=canopy('science-colonnade',[1474,-1842,1492,-1760],3.0,3.28,[[1488,-1825],[1488,-1775]]);
// The gym is a hollow, enterable shell. Its actual walls, roof and equipment
// replace the former solid Arts & Humanities volume in every movement query.
const arts=gymnasticsBuilding.envelope;
solids.push(...gymnasticsBuilding.solids);
roundSolids.push(...gymnasticsBuilding.roundSolids);
roofs.push(...gymnasticsBuilding.roofs);
const artsPorch=canopy('arts-colonnade',[1819,-2105,1834,-1940],3.05,3.33,
 [[1823,-2070],[1823,-2010],[1823,-1950]]);
const unionHall=mass('student-union-glass-hall',[1824,-1760,1874,-1665],9.0);
const unionWing=canopy('student-union-gold-wing',[1694,-1755,1824,-1700],3.5,7.8,
 [[1702,-1747],[1764,-1747],[1816,-1747],[1702,-1708],[1764,-1708],[1816,-1708]]);
const unionBalcony=canopy('student-union-balcony',[1694,-1765,1824,-1755],3.28,3.5);
const unionRails=F([
 solid('union-balcony-north-rail',[1694,-1764-.045/M,1824,-1764+.045/M],3.5,4.585,'rail'),
 solid('union-balcony-west-rail',[1694-.045/M,-1765,1694+.045/M,-1755],3.5,4.585,'rail'),
 solid('union-balcony-east-rail',[1824-.045/M,-1765,1824+.045/M,-1755],3.5,4.585,'rail')
]);
const unionRoof=canopy('student-union-projecting-roof',[1817,-1767,1881,-1658],9.0,9.3);
const athleticsWing=mass('athletics-sage-wing',[2419,-2160,2709,-2070],8.7);
const athleticsHall=mass('athletics-glass-hall',[2529,-2170,2679,-2065],10.5);
const athleticsRoof=canopy('athletics-projecting-roof',[2517,-2175,2691,-2058],10.5,10.82);
const pressBox=mass('stadium-press-box',[2184,-2126,2364,-2094],6.6);

let buildings=F([
 building('library','Library & Academic Resource Center',[1459,-2150,1794,-2018],'library',[libraryMain,libraryCore],{p:[1626,-2018],normal:[0,1],width:6.3,height:2.9}),
 building('humanities','Humanities',[1334,-2090,1439,-1890],'classroom',[humanities],{p:[1439,-1970],normal:[1,0],width:3.6,height:2.65}),
 building('science','Science',[1324,-1850,1474,-1752],'classroom',[sciences],{p:[1474,-1800],normal:[1,0],width:3.6,height:2.65}),
 building('arts',gymnasticsBuilding.name,gymnasticsBuilding.bounds,'gymnastics',[arts],gymnasticsBuilding.door),
 building('student-union','Student Union',[1694,-1760,1874,-1665],'union',[unionHall,unionWing],{p:[1824,-1727],normal:[-1,0],width:4.2,height:2.9}),
 building('athletic-center','Monarch Athletic Center',[2419,-2170,2709,-2065],'athletics',[athleticsWing,athleticsHall],{p:[2594,-2065],normal:[0,1],width:6.3,height:3.15}),
 building('press-box','Monarch Stadium',[2184,-2126,2364,-2094],'press',[pressBox],{p:[2274,-2094],normal:[0,1],width:2.8,height:2.65})
]);
let canopies=F([libraryRoof,libraryPorch,humanitiesPorch,sciencesPorch,artsPorch,unionWing,unionBalcony,unionRoof,athleticsRoof]);
// Thin parapets and rooftop plant are actual shared obstacles, not invisible
// footprints stretched over the open colonnades and Union ground passage.
for(const volume of [libraryMain,humanities,sciences,unionHall,athleticsWing,pressBox]){
 const [w,n,e,s]=volume.bounds,t=.19/M;
 for(const [i,b] of [[w,n,e,n+t],[w,s-t,e,s],[w,n,w+t,s],[e-t,n,e,s]].entries())
  solid(volume.id+'-parapet-'+i,b,volume.top-.04,volume.top+.27,'parapet');
}
for(const [i,bottom,b] of [[0,8.4,[1479,-2125,1499,-2106]],[1,8.4,[1749,-2125,1770,-2106]],
 [2,4.8,[1354,-2070,1371,-2055]],[3,5.3,[1340,-1832,1357,-1818]],
 [5,8.7,[2441,-2140,2461,-2120]],[6,8.7,[2689,-2140,2700,-2120]]])
 solid('roof-plant-'+i,b,bottom,bottom+1.1,'hvac');

// Keep the planted beds and palms beside the existing walking routes.
// The Valley renderer draws the crowns in indexed batches.
const palms=F([[1589,-1960,11],[1589,-1921,13],[1674,-1960,12],[1674,-1921,11],
 [1589,-1842,12.5],[1589,-1804,10],[1519,-1924,10.5],[1774,-1920,11.5]].map(([x,z,h],i)=>{
 const p=point([x,z]),id='quad-palm-'+i;
 roundSolids.push(F({id,p,radius:.23,bottom:0,top:h,kind:'tree'}));
 crowns.push(F({id:id+'-crown',p,y:h+.25,rx:2.87,rz:2.87,ry:1.48}));
 return F({p,h,seed:i});
}));
const beds=F([[1567,-1907,34],[1698,-1907,36],[1559,-1965,27],[1708,-1965,28]].map((b,i)=>{
 const [x,z,w]=b;
 solid('quad-flower-bed-'+i,[x-w/2,z-2.4,x+w/2,z+2.4],0,.86,'planter');
 return rect(b);
}));
const quad=F({palms,beds,bounds:rect([1494,-1980,1804,-1780]),outline:outline([1494,-1980,1804,-1780]),
 lawns:F([[1504,-1973,1606,-1903],[1659,-1973,1794,-1903],[1504,-1860,1606,-1790],[1659,-1860,1794,-1847]].map(outline))});
const path=(id,points,width)=>F({id,points:F(points.map(point)),width});
let paths=F([
 path('main-college-walk',[[1299,-1690],[1631,-1690],[1631,-1990]],40),
 path('library-front-walk',[[1467,-1990],[1807,-1990]],28),
 path('quad-cross-walk',[[1467,-1882],[1847,-1882]],35),
 path('quad-west-walk',[[1499,-1990],[1499,-1740],[1631,-1740]],26),
 path('quad-east-walk',[[1807,-1990],[1807,-1840],[1669,-1840],[1669,-1740],[1631,-1740]],24),
 path('arts-walk',[[1807,-1990],[1807,-2125]],20),
 path('student-patio-walk',[[1631,-1795],[1799,-1795],[1799,-1727],[1819,-1727]],23),
 path('campus-street-crossing',[[1631,-1645],[2029,-1645]],22),
 path('stadium-west-walk',[[2029,-1645],[2029,-2060],[2164,-2060]],25),
 path('stadium-south-walk',[[2029,-1645],[2699,-1645],[2699,-2025]],25),
 path('stadium-north-walk',[[2029,-2040],[2649,-2040],[2649,-2039]],21),
 path('athletic-center-walk',[[2649,-2040],[2594,-2040],[2594,-2058]],24)
]);
let walkRoutes=F([
 F([[1118,-1690],[1359,-1690],[1631,-1690],[1631,-1990]].map(point)),
 F([[1499,-1985],[1499,-1740],[1631,-1740],[1669,-1740],[1669,-1840],[1807,-1840],[1807,-1985],[1499,-1985]].map(point)),
 F([[1631,-1795],[1799,-1795],[1799,-1727],[1819,-1727]].map(point)),
 F([[1631,-1645],[2029,-1645],[2029,-2040],[2649,-2040],[2649,-1645],[2029,-1645]].map(point)),
 F([[2029,-2040],[2594,-2040],[2594,-2058]].map(point)),
 F([[2274,-2040],[2274,-2088]].map(point))
]);
let driveRoutes=F([
 F([[1080,-1690],[1299,-1690],[1299,-1605],[1949,-1605]].map(point)),
 F([[1949,-1605],[2039,-1605],[2699,-1605],[2699,-1970]].map(point))
]);
let drives=F([
 path('college-entry-road',[[1118,-1690],[1299,-1690],[1299,-1605],[1921,-1605]],24),
 path('athletics-parking-road',[[1977,-1605],[2699,-1605],[2699,-1970]],24)
]);
let parking=F([F({bounds:rect([1329,-1648,1894,-1555]),rows:F([-1636,-1567]),x0:1359,x1:1874}),
 F({bounds:rect([1999,-1645,2719,-1555]),rows:F([-1635,-1567]),x0:2059,x1:2659})]);

// Ten 1.22 m lanes surround an ordinary football field. The central straight
// and semicircular ends form one shared path for ground paint and map display.
const trackCenter=point([2359,-1870]),trackStraight=84.39/M,innerRadius=36.5/M,laneWidth=1.22/M;
function stadiumOval(radius,segments=40){
 const [x,z]=trackCenter,half=trackStraight/2,p=[];
 for(let i=0;i<=segments;i++){const a=-Math.PI/2+i*Math.PI/segments;p.push(point([x+half+Math.cos(a)*radius,z+Math.sin(a)*radius]))}
 for(let i=0;i<=segments;i++){const a=Math.PI/2+i*Math.PI/segments;p.push(point([x-half+Math.cos(a)*radius,z+Math.sin(a)*radius]))}
 return F(p);
}
let track=F({center:trackCenter,straight:trackStraight,innerRadius,laneWidth,lanes:10,
 outline:stadiumOval(innerRadius+laneWidth*10),innerOutline:stadiumOval(innerRadius),
 laneOutlines:F(Array.from({length:11},(_,i)=>stadiumOval(innerRadius+laneWidth*i)))});
const fieldBounds=rect([2359-54.864/M,-1870-24.384/M,2359+54.864/M,-1870+24.384/M]);
let field=F({center:trackCenter,bounds:fieldBounds,outline:outline(fieldBounds),
 endZones:F([outline([fieldBounds[0],fieldBounds[1],fieldBounds[0]+9.144/M,fieldBounds[3]]),
  outline([fieldBounds[2]-9.144/M,fieldBounds[1],fieldBounds[2],fieldBounds[3]])])});
const bleachers=[];
for(const [id,b,north,steps] of [['north',[2154,-2090,2404,-2047],true,8],['south',[2209,-1698,2489,-1660],false,7]]){
 const depth=(b[3]-b[1])/steps;
 const tiers=[];
 for(let i=0;i<steps;i++){
  const z=north?b[3]-(i+1)*depth:b[1]+i*depth;
  tiers.push(support(solid(id+'-bleacher-tier-'+i,[b[0],z,b[2],z+depth],0,(i+1)*.37,'bleacher')));
 }
 bleachers.push(F({id,bounds:rect(b),north,tiers:F(tiers)}));
}

const signs=[];
function sign(id,art,p,normal,width,height,bottom,depth=.18){
 const parallel=normal[0]!==0?1:0,half=width/(2*M),thin=depth/(2*M);
 const b=parallel?[p[0]-thin,p[1]-half,p[0]+thin,p[1]+half]:[p[0]-half,p[1]-thin,p[0]+half,p[1]+thin];
 const s=solid(id,b,bottom,bottom+height,'sign');
 signs.push(F({...s,art,p:point(p),normal:point(normal),width,height,depth}));return signs.at(-1);
}
const entrySign=sign('college-entry-sign','institutional',[1371,-1722],[-1,0],10.74,3,1.05,.30);
solid('college-entry-complete-title',entrySign.bounds,.45,1.05,'sign-caption');
sign('library-institutional-sign','institutional',[1626,-2017.6],[0,1],15.036,4.2,6.2);
sign('stadium-athletic-sign','athletics',[1999,-1705],[1,0],5.4,3.6,1.1,.28);
sign('field-athletic-scoreboard','athletics',[2668,-1870],[-1,0],7.5,5,3.7,.28);
for(const s of signs.filter(s=>s.id!=='library-institutional-sign')){
 const along=s.normal[0]!==0?[0,1]:[1,0];
 for(const side of [-1,1]){
  const p=[s.p[0]+along[0]*side*s.width*.33/M,s.p[1]+along[1]*side*s.width*.33/M];
  roundSolids.push(F({id:s.id+'-post-'+side,p:point(p),radius:.13,bottom:0,top:s.bottom,kind:'sign-post'}));
 }
}
let goals=F([-1,1].map((side,i)=>{
 const x=2359+side*(54.864+1.5)/M,z=-1870,r=.095;
 roundSolids.push(F({id:'goal-post-'+i,p:point([x,z]),radius:r,bottom:0,top:3.05,kind:'goal'}));
 const span=5.64/M,bar=solid('goal-bar-'+i,[x-r/M,z-span/2-r/M,x+r/M,z+span/2+r/M],2.955,3.145,'goal');
 for(const d of [-1,1])roundSolids.push(F({id:'goal-upright-'+i+'-'+d,p:point([x,z+d*span/2]),radius:.07,bottom:3.05,top:8.6,kind:'goal'}));
 return F({p:point([x,z]),width:5.64,barHeight:3.05,top:8.6,bar});
}));
let lights=F([[2114,-2128],[2409,-2128],[2114,-1668],[2559,-1668]].map((p,i)=>{
 const pole=solid('stadium-light-column-'+i,[p[0]-.24/M,p[1]-.24/M,p[0]+.24/M,p[1]+.24/M],0,18.3,'light-column');
 const head=solid('stadium-light-head-'+i,[p[0]-1.65/M,p[1]-.28/M,p[0]+1.65/M,p[1]+.28/M],17.9,18.7,'light');
 return F({p:point(p),pole,head});
}));
let campusLamps=F([[1359,-1658],[1559,-1662],[1899,-1662],[1646,-1965],[1646,-1815],[1987,-2010],[2719,-1670]].map((p,i)=>{
 roundSolids.push(F({id:'campus-lamp-'+i,p:point(p),radius:.085,bottom:0,top:5.8,kind:'lamp'}));
 return F({p:point(p),head:solid('campus-lamp-head-'+i,[p[0]-.27/M,p[1]-.27/M,p[0]+.27/M,p[1]+.27/M],5.6,5.9,'light')});
}));
const tables=F([[1699,-1820],[1749,-1820],[1849,-1820],[1704,-1788],[1754,-1788],[1849,-1788]].map((p,i)=>{
 const base=solid('union-patio-table-'+i,[p[0]-1.16/M,p[1]-.83/M,p[0]+1.16/M,p[1]+.83/M],0,.78,'table');
 return F({p:point(p),solid:base});
}));
let benches=F([[1539,-1913],[1739,-1913],[1539,-1850],[1594,-1716],[1479,-1960],[2009,-1950]].map((p,i)=>{
 const seat=solid('campus-bench-seat-'+i,[p[0]-1.1/M,p[1]-.325/M,p[0]+1.1/M,p[1]+.325/M],0,.48,'bench');
 const back=solid('campus-bench-back-'+i,[p[0]-1.1/M,p[1]+.2575/M,p[0]+1.1/M,p[1]+.3425/M],.56,.91,'bench');
 return F({p:point(p),seat,back});
}));
const treePositions=[[1292,-2140],[1306,-1930],[1294,-1830],[1409,-2165],[1531,-1952],[1751,-1953],
 [1539,-1818],[1769,-1855],[1887,-1850],[1894,-1785],[1634,-2167],[1879,-2158],
 [1434,-1670],[1529,-1670],[1614,-1670],[1899,-1680],[2099,-2160],[1999,-1800],
 [1999,-1910],[2729,-2140],[2729,-2025],[2729,-1800],[1993,-1560],[2199,-1560],
 [2419,-1560],[2639,-1560],[1359,-1560],[1559,-1560],[1799,-1560]];
let trees=F(treePositions.map((p,i)=>{
 const height=7.8+(i%4)*.55,radius=3.2+(i%3)*.24,stem=F({id:'campus-tree-stem-'+i,p:point(p),radius:.30+(i%3)*.025,bottom:0,top:height-1.5,kind:'tree'});
 roundSolids.push(stem);
 const foliage=F([[0,0,0,1],[-1.15,.5,-.7,.77],[1.0,.3,.6,.78]].map(([dx,dz,dy,k],j)=>{
  const c=F({id:'campus-tree-crown-'+i+'-'+j,p:point([p[0]+dx/M,p[1]+dz/M]),y:height-1.4+dy,rx:radius*k,rz:radius*.9*k,ry:2.45*k});crowns.push(c);return c;
 }));
 return F({p:point(p),stem,foliage});
}));

// Apply the full-size rigid rotation to athletics only. The former outer
// parking trees use open north/east verges, leaving the long-truck turn clear.
const rotate=valleyCollegeAthleticsPoint,normal=valleyCollegeAthleticsNormal;
const isAthletic=b=>b[0]>=1977;
const rotateRect=b=>{
 const a=rotate(b[0],b[1]),c=rotate(b[2],b[3]);return rect([Math.min(a[0],c[0]),Math.min(a[1],c[1]),Math.max(a[0],c[0]),Math.max(a[1],c[1])]);
};
const worldRect=b=>isAthletic(b)?rotateRect(b):b;
function worldPoint(p,id=''){
 if(p[0]<1977)return p;
 const q=rotate(...p),tree=Number(id.match(/^campus-tree-(?:stem|crown)-(\d+)/)?.[1]);
 if(tree===22)return point([q[0]+90,q[1]]);
 const offset=tree===23?[600,-175]:tree===24?[600,-215]:tree===25?[600,-285]:null;
 return offset?point([q[0]+offset[0],q[1]+offset[1]]):q;
}
for(let i=0;i<solids.length;i++)if(isAthletic(solids[i].bounds))solids[i]=F({...solids[i],bounds:worldRect(solids[i].bounds)});
for(let i=0;i<roofs.length;i++)if(isAthletic(roofs[i].bounds))roofs[i]=F({...roofs[i],bounds:worldRect(roofs[i].bounds)});
for(let i=0;i<roundSolids.length;i++)if(roundSolids[i].p[0]>=1977)roundSolids[i]=F({...roundSolids[i],p:worldPoint(roundSolids[i].p,roundSolids[i].id)});
for(let i=0;i<crowns.length;i++)if(crowns[i].p[0]>=1977)crowns[i]=F({...crowns[i],p:worldPoint(crowns[i].p,crowns[i].id),rx:crowns[i].rz,rz:crowns[i].rx});
const solidById=new Map(solids.map(s=>[s.id,s])),roundById=new Map(roundSolids.map(s=>[s.id,s])),crownById=new Map(crowns.map(s=>[s.id,s]));
buildings=F(buildings.map(b=>b.bounds[0]<1977?b:F({...b,bounds:worldRect(b.bounds),outline:F(b.outline.map(p=>rotate(...p))),
 volumes:F(b.volumes.map(s=>solidById.get(s.id))),door:F({...b.door,p:rotate(...b.door.p),normal:normal(b.door.normal)})})));
canopies=F(canopies.map(c=>c.bounds[0]<1977?c:F({...c,...solidById.get(c.id),posts:F(c.posts.map(p=>rotate(...p))),columns:F(c.columns.map(s=>solidById.get(s.id)))})));
for(let i=0;i<signs.length;i++)if(signs[i].p[0]>=1977)signs[i]=F({...signs[i],...solidById.get(signs[i].id),p:rotate(...signs[i].p),normal:normal(signs[i].normal)});
for(let i=0;i<bleachers.length;i++)bleachers[i]=F({...bleachers[i],bounds:rotateRect(bleachers[i].bounds),
 front:normal([0,bleachers[i].north?1:-1]),tiers:F(bleachers[i].tiers.map(s=>solidById.get(s.id)))});
goals=F(goals.map(g=>F({...g,p:rotate(...g.p),bar:solidById.get(g.bar.id),
 a:rotate(g.p[0],g.p[1]-g.width/(2*M)),b:rotate(g.p[0],g.p[1]+g.width/(2*M))})));
lights=F(lights.map(l=>F({...l,p:rotate(...l.p),pole:solidById.get(l.pole.id),head:solidById.get(l.head.id)})));
campusLamps=F(campusLamps.map(l=>F({...l,p:worldPoint(l.p),head:solidById.get(l.head.id)})));
benches=F(benches.map(b=>F({...b,p:worldPoint(b.p),seat:solidById.get(b.seat.id),back:solidById.get(b.back.id),yaw:b.p[0]>=1977?valleyCollegeAthleticsYaw:0})));
trees=F(trees.map(t=>F({...t,p:worldPoint(t.p,t.stem.id),stem:roundById.get(t.stem.id),foliage:F(t.foliage.map(c=>crownById.get(c.id)))})));
track=F({...track,center:rotate(...track.center),axis:'z',outline:F(track.outline.map(p=>rotate(...p))),
 innerOutline:F(track.innerOutline.map(p=>rotate(...p))),laneOutlines:F(track.laneOutlines.map(o=>F(o.map(p=>rotate(...p)))))});
field=F({...field,center:track.center,axis:'z',bounds:rotateRect(field.bounds),outline:F(field.outline.map(p=>rotate(...p))),
 endZones:F(field.endZones.map(o=>F(o.map(p=>rotate(...p))))),
 point:(along,cross)=>rotate(2359+along/M,-1870+cross/M),length:109.728,width:48.768});
const campusLink=F([[1499,-1740],[1499,-1690],[1279,-1690],[1279,-2195],[1429,-2195],[1429,-2325],[1454,-2325]].map(point));
paths=F([...paths.slice(0,7),path('north-campus-link',campusLink,18),
 ...paths.slice(8).map(p=>F({...p,points:F(p.points.map(q=>rotate(...q)))})),
 path('gymnastics-north-entrance-walk',[[1807,-2125],[1807,-2142],[gymnasticsBuilding.doors[0].p[0],-2142],gymnasticsBuilding.doors[0].p],14),
 path('gymnastics-south-entrance-walk',[[1847,-1882],[gymnasticsBuilding.doors[1].p[0],-1882],gymnasticsBuilding.doors[1].p],14)]);
walkRoutes=F([...walkRoutes.slice(0,3),
 F(walkRoutes[3].slice(1).map(p=>rotate(...p))),...walkRoutes.slice(4).map(r=>F(r.map(p=>rotate(...p)))),campusLink]);
driveRoutes=F([driveRoutes[0],F([[1429,-2240],[1429,-3000],[1759,-3000]].map(point))]);
drives=F([drives[0],path('athletics-parking-road',[[1429,-2240],[1429,-3000],[1759,-3000]],24)]);
parking=F([parking[0],F({bounds:rect([1409,-3020,1469,-2310]),axis:'z',rows:F([1461]),z0:-2980,z1:-2350,side:-1})]);
// Stalls at the south entrance. Leave the historic van and the main
// walk behind it clear. These parked models share one collision plan.
const parkedCars=F([[2,3,6,15,21,22,29,30,35,45,49,52],[18,25,26,36,37,38,42,51,54]].flatMap((stalls,j)=>
 stalls.map((n,i)=>{
  const x=parking[0].x0+(n+.5)*9,z=parking[0].rows[j]+(j?-8.5:8.5),paint=i*2+j;
  const length=paint%3?7.7:6.9;
  solid('quad-parking-'+j+'-'+i,[x-3,z-length,x+3,z+length],0,paint%4?1.4:1.6,'parked-car');
  return F({p:point([x,z]),side:j?'N':'S',paint});
 })));
const campusOutline=F([[1409,-3055],[1999,-3055],[1999,-2280],[1443,-2280],[1443,-2180],[1921,-2180],
 [1921,-1535],[1269,-1535],[1269,-2180],[1415,-2180],[1415,-2280],[1409,-2280]].map(point));

const visitorStop=F({id:'valley-college',name:'Los Angeles Valley College',directoryName:'Los Angeles Valley College · Library and quad',
 p:point([1596,-1886]),target:point([1637,-1993]),height:0,level:0,pitch:.106,fov:58,outdoor:true,regional:true,shared:true});
const stadiumStop=F({id:'monarch-stadium',name:'Monarch Stadium',directoryName:'Monarch Stadium · Los Angeles Valley College',
 p:rotate(2274,-2088),target:track.center,height:2.96,level:0,pitch:-.04959,fov:57,outdoor:true,regional:true,shared:true});
const mapSurfaces=F([
 ...grounds.map(b=>F({outline:outline(b),color:'#b4c69a'})),
 ...approaches.map(b=>F({outline:outline(b),color:'#999e95'})),
 F({outline:outline(eastParking),color:'#b6b7a9'}),
 ...parking.map(p=>F({outline:outline(p.bounds),color:'#b6b7a9'})),
 F({outline:track.outline,color:'#618e91'}),F({outline:track.innerOutline,color:'#94ad70'}),
 F({outline:field.outline,color:'#527f4f'}),
 ...buildings.map(b=>F({outline:b.outline,color:b.style==='union'?'#cfb54c':b.style==='library'?'#bd8d73':'#ddd6c0'}))
]);
export const valleyCollege=F({id:'valley-college',name:'Los Angeles Valley College',bounds,outline:campusOutline,grounds,approach,approaches,eastParking,athleticsBounds,publicConnector,
 buildings,canopies,unionRails,quad,paths,walkRoutes,driveRoutes,drives,parking,parkedCars,track,field,bleachers:F(bleachers),signs:F(signs),goals,lights,campusLamps,tables,benches,trees,
 solids:F(solids),roundSolids:F(roundSolids),crowns:F(crowns),roofs:F(roofs),mapSurfaces,visitorStop,stadiumStop});
export const valleyCollegeStops=F([visitorStop,stadiumStop,...gymnasticsStops]);
export const valleyCollegeAthleticsContains=(x,z)=>inside(x,z,athleticsBounds);
export const valleyCollegeReservedAt=(x,z,margin=0)=>grounds.some(b=>inside(x,z,b,margin))||approaches.some(b=>inside(x,z,b,margin))||inside(x,z,eastParking,margin)||
 (x>=1270-margin&&x<=1438+margin&&z>=-2204-margin&&z<=-2180+margin);
export const valleyCollegeContains=(x,z,margin=0)=>
 (grounds.some(b=>inside(x,z,b,margin))||approaches.some(b=>inside(x,z,b,margin)))&&!inside(x,z,publicConnector,-.001);
function fixturesAt(x,z,margin=0,vehicle=false){
 return collisionParts(solids,vehicle).filter(s=>inside(x,z,s.bounds,margin/M)).concat(collisionParts(roundSolids,vehicle).filter(s=>Math.hypot(x-s.p[0],z-s.p[1])*M<s.radius+margin));
}
function crownRange(c,x,z,margin=0){
 const d=((x-c.p[0])*M/(c.rx+margin))**2+((z-c.p[1])*M/(c.rz+margin))**2;
 if(d>1)return null;const h=c.ry*Math.sqrt(1-d);return [c.y-h,c.y+h];
}
// Foliage can overhang the parcel by a few metres. That overhang is a genuine
// flight/ceiling volume without claiming the adjoining ground as campus floor.
const collisionBounds=rect([
 Math.min(bounds[0],...crowns.map(c=>c.p[0]-c.rx/M)),
 Math.min(bounds[1],...crowns.map(c=>c.p[1]-c.rz/M)),
 Math.max(bounds[2],...crowns.map(c=>c.p[0]+c.rx/M)),
 Math.max(bounds[3],...crowns.map(c=>c.p[1]+c.rz/M))
]);
const ownBleacher=(solid,id)=>id&&solid.id.startsWith(id+'-bleacher-tier-');
export function valleyCollegeGroundBlocked(x,z,y=0,bodyHeight=1.64,margin=.10,ignoreBleacher=null,vehicle=false){
 if(!inside(x,z,collisionBounds,margin/M)&&!inside(x,z,approach,margin/M))return false;
 if(fixturesAt(x,z,margin,vehicle).some(s=>!ownBleacher(s,ignoreBleacher)&&overlap(y,bodyHeight,s.bottom,s.top)))return true;
 return !vehicle&&crowns.some(c=>{const r=crownRange(c,x,z,margin);return r&&overlap(y,bodyHeight,...r)});
}
export function valleyCollegeRoofHeight(x,z){
 if(!valleyCollegeContains(x,z))return undefined;
 const surfaces=roofs.filter(s=>inside(x,z,s.bounds));return surfaces.length?Math.max(...surfaces.map(s=>s.height)):undefined;
}
export function valleyCollegeHeight(x,z,previous,{vehicle=false,bodyHeight=1.64,margin=vehicle?.035:.10,ignoreBleacher=null}={}){
 if(!valleyCollegeContains(x,z,margin/M)||!Number.isFinite(previous))return undefined;
 const step=vehicle?.56:.46;
 const surfaces=collisionParts(roofs,vehicle).filter(s=>!ownBleacher(s,ignoreBleacher)&&inside(x,z,s.bounds,s.id.includes('bleacher')||s.kind==='gym-mat'?margin/M:0)&&Math.abs(s.height-previous)<=step).sort((a,b)=>b.height-a.height);
 for(const roof of surfaces)if(!valleyCollegeGroundBlocked(x,z,roof.height,bodyHeight,margin,ignoreBleacher,vehicle))return roof.height;
 if(valleyCollegeGroundBlocked(x,z,previous,bodyHeight,margin,ignoreBleacher,vehicle))return null;
 return Math.abs(previous)<=step?0:null;
}
export const valleyCollegeBleacherAt=(x,z,margin=0)=>bleachers.find(b=>inside(x,z,b.bounds,margin/M))??null;
const bleacherHeight=(b,x,z)=>Math.max(...b.tiers.filter(t=>inside(x,z,t.bounds)).map(t=>t.top));
const bleacherGrade=b=>b.tiers.at(-1).top/((b.bounds[2]-b.bounds[0])*M);
// Only footprint probes extend the current stand beyond an open edge. This
// lets the nose leave while the wheels are still on the stairs, without
// inventing a new platform or letting cars climb a rear wall from ground.
export function valleyCollegeBleacherFootprintHeight(centerX,centerZ,centerY,x,z){
 const b=valleyCollegeBleacherAt(centerX,centerZ);if(!b||inside(x,z,b.bounds))return undefined;
 if(Math.abs(centerY-bleacherHeight(b,centerX,centerZ))>.56)return undefined;
 const [w,n,e,s]=b.bounds,edgeX=Math.max(w,Math.min(e,x)),edgeZ=Math.max(n,Math.min(s,z));
 const edge=bleacherHeight(b,edgeX,edgeZ);if(edge<=.56)return undefined;
 const beyond=Math.max(0,-(x-edgeX)*b.front[0]-(z-edgeZ)*b.front[1]);
 return edge+beyond*M*bleacherGrade(b);
}
export function valleyCollegeBleacherTransition(from,to){
 if(!from||!to||!Number.isFinite(from.y))return null;
 const b=valleyCollegeBleacherAt(from.x,from.z);if(!b||inside(to.x,to.z,b.bounds))return null;
 const surfaceY=bleacherHeight(b,from.x,from.z);
 if(surfaceY<=.56||Math.abs(from.y-surfaceY)>.56)return null;
 const dx=to.x-from.x,dz=to.z-from.z,length=Math.hypot(dx,dz);if(length<1e-8)return null;
 const grade=bleacherGrade(b)*(-dx*b.front[0]-dz*b.front[1])/length;
 return {launch:true,surfaceY,grade,pitch:Math.atan(grade),bleacherId:b.id};
}
export function valleyCollegeFlightHeight(x,z,{ignoreTrees=false,vehicle=false}={}){
 if(!inside(x,z,collisionBounds)&&!inside(x,z,approach))return undefined;
 let height=valleyCollegeContains(x,z)?0:undefined;
 for(const s of fixturesAt(x,z,0,vehicle))if(!ignoreTrees||s.kind!=='tree')height=Math.max(height??0,s.top);
 if(!ignoreTrees&&!vehicle)for(const c of crowns){const r=crownRange(c,x,z);if(r)height=Math.max(height??0,r[1])}
 return height;
}
export function valleyCollegeCeiling(x,z,floor=0,{ignoreTrees=false,vehicle=false}={}){
 if(!inside(x,z,collisionBounds)&&!inside(x,z,approach))return Infinity;
 let height=Infinity;
 for(const s of fixturesAt(x,z,0,vehicle))if((!ignoreTrees||s.kind!=='tree')&&s.bottom>floor+.02)height=Math.min(height,s.bottom);
 if(!ignoreTrees&&!vehicle)for(const c of crowns){const r=crownRange(c,x,z);if(r&&r[0]>floor+.02)height=Math.min(height,r[0])}
 return height;
}
