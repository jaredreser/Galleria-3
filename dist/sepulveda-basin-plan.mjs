import {valleyBounds} from './valley-grid.mjs';
import {collisionParts} from './vehicle-scenery-policy.mjs';
import {roundStreetPath,onStreetSurface,offsetStreetPath,streetRingArea} from './street-geometry.mjs';
// Lake Balboa, Woodley, the wildlife reserve and the dam in the basin
// north of the 101. The river separates the picnic grounds and golf courses.
const freeze=Object.freeze,M=.31,clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const point=p=>freeze([...p]),rect=b=>freeze([...b]);
export const basinBounds=rect([-1800,-2203,-255,-900]);
export const futureAirportParcel=rect([-1070,-2910,-265,-2300]);
export const basinWorldBounds=valleyBounds;
export const basinLandingClearances=freeze([
 rect([-960,-2050,-790,-1250]),rect([-550,-1170,72,-1040])
]);
export const basinLandingClearance=basinLandingClearances[0];
const physicsBounds=rect([...basinBounds.slice(0,3),-891]);
export const basinInsideRect=(x,z,b,margin=0)=>x>=b[0]-margin&&x<=b[2]+margin&&z>=b[1]-margin&&z<=b[3]+margin;
export function basinInsidePolygon(x,z,poly){
 let hit=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){
  const a=poly[i],b=poly[j];if((a[1]>z)!==(b[1]>z)&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])hit=!hit;
 }return hit;
}
export function basinSegmentDistance(x,z,a,b){
 const dx=b[0]-a[0],dz=b[1]-a[1],t=clamp(((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz||1),0,1);
 return Math.hypot(x-a[0]-dx*t,z-a[1]-dz*t);
}
export const basinPathDistance=(x,z,points)=>Math.min(...points.slice(1).map((p,i)=>basinSegmentDistance(x,z,points[i],p)));
function oval(cx,cz,rx,rz,phase=0,n=40){
 return freeze(Array.from({length:n},(_,i)=>{const a=i/n*Math.PI*2,r=1+.045*Math.sin(a*3+phase)+.025*Math.cos(a*5-phase);return point([cx+Math.cos(a)*rx*r,cz+Math.sin(a)*rz*r])}));
}
function lake(id,name,center,rx,rz,islands=[]){
 // Preserve the two inlets and the lobed eastern shore from TIGER/Line.
 const outline=id==='lake-balboa'?freeze([[-1278,-2140],[-1170,-2082],[-1150,-2196],[-1112,-2200],[-1058,-2149],[-1061,-2102],[-1135,-2020],[-1131,-1982],[-1023,-1985],[-1007,-1947],[-1026,-1912],[-1007,-1896],[-1026,-1840],[-1089,-1836],[-1112,-1894],[-1220,-1896],[-1252,-1969],[-1302,-1985],[-1330,-1926],[-1357,-1982],[-1329,-2029],[-1364,-2098],[-1334,-2158]].map(point)):oval(...center,rx,rz,id.length*.7);
 const xs=outline.map(p=>p[0]),zs=outline.map(p=>p[1]);
 return freeze({id,name,center:point(center),height:.025,outline,islands:freeze(islands),bounds:rect([Math.min(...xs),Math.min(...zs),Math.max(...xs),Math.max(...zs)])});
}
export const basinLawnPlots=freeze([
 freeze([[-1376,-2190],[-920,-2190],[-950,-1766],[-1376,-1782]].map(point)),
 freeze([[-687,-1860],[-311,-1820],[-308,-1540],[-601,-1535]].map(point)),
 freeze([[-1240,-1304],[-461,-1304],[-461,-935],[-1240,-935]].map(point))
]);
export const basinLakes=freeze([
 lake('lake-balboa','Lake Balboa',[-1179,-2018],170,180),
 lake('wildlife-lake','Wildlife Lake',[-460,-1694],118,135.36,[oval(-445,-1696.88,28,29.52,.3,24)]),
 lake('south-reserve-pond','South Reserve Pond',[-621,-1553],30,21)
]);
export const basinCreek=freeze({id:'haskell-creek',name:'Haskell Creek',halfWidth:6,height:.018,points:freeze([
 [-600,-1944],[-618,-1809],[-618,-1694],[-600,-1614],[-618,-1581],[-621,-1553]
 ].map(point))});
const road=(id,name,points,halfWidth=20,route=points)=>freeze({id,name,controlPoints:freeze(points.map(point)),points:freeze(roundStreetPath(route,halfWidth).map(p=>point(p.length===2?[...p,0]:p))),halfWidth,height:0});
export const basinRoads=freeze([
 road('basin-west-access','Sepulveda Dam entrance',[[-1320,-1420],[-1320,-1110],[-1280,-1110]],19),
 road('dam-approach','Sepulveda Dam approach',[[-1280,-1110],[-1240,-1110]],19),
 road('lake-balboa-access','Lake Balboa picnic access',[[-1420,-1758],[-1018,-1758]],13),
 road('wildlife-access','Wildlife Reserve entrance',[[-690,-1411],[-690,-1580],[-646,-1615],[-600,-1615]],12)
]);
export const basinBridges=freeze([
 freeze({id:'reserve-creek-bridge',bounds:rect([-617,-1628,-580,-1601]),height:0}),
 freeze({id:'wildlife-footbridge',bounds:rect([-614,-1624,-585,-1604]),height:.12}),
 freeze({id:'south-reserve-footbridge',bounds:rect([-634,-1595,-601,-1576]),height:.12})
]);
const loop=(lake,scale)=>freeze(lake.outline.map(([x,z])=>point([lake.center[0]+(x-lake.center[0])*scale,lake.center[1]+(z-lake.center[1])*scale])).concat([point([lake.center[0]+(lake.outline[0][0]-lake.center[0])*scale,lake.center[1]+(lake.outline[0][1]-lake.center[1])*scale])]));
const wet=([x,z])=>point([x+190,-1694+(z+2210)*.72]);
const bal=([x,z])=>point([x+61,z+302]);
// Offsetting each edge keeps the path out of the water on the two deep
// reentrant coves, where radial scaling from the lake centre cuts across.
export function balboaShoreline(distance){
 const ring=basinLakes[0].outline;
 return offsetStreetPath([ring.at(-1),...ring,ring[0],ring[1]],
  -distance*Math.sign(streetRingArea(ring))).slice(1,-1);
}
export const basinTrails=freeze([
 freeze({id:'balboa-promenade',name:'Lake Balboa promenade',width:9,points:freeze(balboaShoreline(13).map(point)),paved:true}),
 freeze({id:'wildlife-trail',name:'Wildlife Lake trail',width:6,points:loop(basinLakes[1],1.17),paved:false}),
 freeze({id:'reserve-entrance-path',name:'Reserve path',width:7,points:freeze([[-599,-1585],[-589,-1594],[-585,-1613.36],[-602,-1613.36]].map(point))}),
 freeze({id:'south-reserve-loop',name:'South Reserve trail',width:6,points:freeze([[-648,-1585],[-599,-1585],[-579,-1566],[-580,-1538],[-620,-1520],[-651,-1529],[-662,-1556],[-648,-1585]].map(point))}),
 freeze({id:'wildlife-boardwalk',name:'Birdwatching boardwalk',width:7,points:freeze([[-792,-2098],[-745,-2105],[-720,-2130]].map(wet)),height:.12})
]);
const northLaunch=freeze({id:'north',axis:'z',direction:-1,centerX:-870,halfWidth:26,startZ:-1110,lipZ:-1250,startHeight:14,height:17});
// Directional paint follows the existing southern slope into the north ramp.
// The final shorter arrow fits entirely on the flat crest; dimensions are metres.
const northApproach=freeze({centerX:northLaunch.centerX,direction:-1,startZ:-920,joinZ:northLaunch.startZ,
 arrows:freeze([-920,-950,-977,-1002,-1027,-1052,-1077,-1103].map((z,i)=>freeze({
  p:point([northLaunch.centerX,z]),width:3.4,length:i===7?3.8:5.6
 }))) });
// The east stunt uses paint on the existing level crest. No extra ramp,
// cantilever, piers or raised collision surface extends toward the freeway.
const eastLaunch=freeze({id:'east',axis:'x',direction:1,centerZ:-1110,halfWidth:13.5,startX:-645,lipX:-555,startHeight:14,height:14,
 // At 44 m/s the trailer needs ~2.12 s to clear the relocated 405.
 boost:freeze({forwardSpeed:44,verticalSpeed:9})});
export const basinDam=freeze({
 name:'Sepulveda Dam',bounds:rect([-1240,-1260,-435,-960]),crest:rect([-950,-1124,-555,-1096]),height:14,
 westToe:point([-1240,-1110,0]),westCrest:point([-950,-1110,14]),
 crestPoints:freeze([[-1240,-1110,0],[-950,-1110,14],[-555,-1110,14]].map(point)),
 launch:northLaunch,eastLaunch,launches:freeze([northLaunch,eastLaunch]),northApproach,
 apron:rect([-726,-960,-514,-891]),
 outlet:freeze({center:point([-620,-980]),width:140,depth:70}),
 serviceBridge:freeze({bounds:rect([-692,-990,-551,-977]),base:7.3,height:8.8}),
 controlHouse:freeze({bounds:rect([-714,-1160,-656,-1130]),base:14,height:20.5})
});
export const basinStructures=freeze([
 freeze({id:'dam-control-house',...basinDam.controlHouse}),
 freeze({id:'dam-service-bridge',...basinDam.serviceBridge}),
 ...Array.from({length:6},(_,i)=>freeze({id:'outlet-pier-'+i,bounds:rect([-692+i*27,-1020,-686+i*27,-948]),base:0,height:8.8}))
]);
export const basinRecreation=freeze({
 ballfield:freeze({center:point([-1584,-1563]),radius:64}),picnicArea:rect([-1299,-1816,-1039,-1774]),
 picnicTables:freeze([-1340,-1300,-1260,-1220,-1180,-1135].map(x=>bal([x,-2094]))),
 shelter:rect([-1277,-1836,-1205,-1810]),
 picnicParking:rect([-1285,-1745,-1235,-1711]),
 reserveParking:rect([-678,-1516,-643,-1470]),
 boatDock:freeze({bounds:rect([-1102,-1882,-1086,-1818]),height:.16}),
 birdLookout:freeze({bounds:rect([-544,-1650.8,-513,-1629.2]),height:.12}),
 meadow:rect([-1382,-2160,-1353,-2050])
});
export const basinBirds=freeze({
 ducks:freeze([[-1200,-2220],[-1211,-2214],[-1220,-2220],[-1285,-2355],[-1296,-2350]].map(bal).concat([[-672,-2113],[-663,-2124],[-706,-2262],[-710,-2251]].map(wet),[point([-556,-1542])])),
 egrets:freeze([wet([-737,-2162]),wet([-558,-2299]),point([-611,-1573])])
});
export const basinSigns=freeze([
 freeze({p:point([-1230,-1065]),index:3,width:7.7}),freeze({p:point([-1169,-1772]),index:1,width:7.9}),
 freeze({p:point([-572,-1584]),index:2,width:7.8,yaw:-.32}),freeze({p:point([-1234,-1235]),index:0,width:7.8,yaw:-.36}),
 freeze({p:point([-489,-1535]),index:4,width:5.5,yaw:-.3}),freeze({p:point([-1118,-2174]),index:5,width:8.5})
]);
const parkSolids=[],parkSolid=(id,bounds,base,height)=>parkSolids.push(freeze({id,bounds:rect(bounds),base,height}));
for(const [i,[x,z]] of basinRecreation.picnicTables.entries())parkSolid('picnic-table-'+i,[x-3.60,z-3.01,x+3.60,z+3.01],0,.81);
const shelter=basinRecreation.shelter;
for(const x of [shelter[0]+2,shelter[2]-2])for(const z of [shelter[1]+2,shelter[3]-2])parkSolid('picnic-shelter-post-'+x+'-'+z,[x-.39,z-.39,x+.39,z+.39],0,2.55);
parkSolid('picnic-shelter-roof',[shelter[0]-2,shelter[1]-2,shelter[2]+2,shelter[3]+2],2.52,3.2);
for(const x of [basinRecreation.birdLookout.bounds[0]+.6,basinRecreation.birdLookout.bounds[2]-.6])parkSolid('bird-lookout-rail-'+x,[x-.26,basinRecreation.birdLookout.bounds[1]+.6,x+.26,basinRecreation.birdLookout.bounds[3]-.6],.12,1.15);
export const basinParkSolids=freeze(parkSolids);
const physicalSolids=freeze([...basinStructures,...basinParkSolids]);
export const basinPlaces=freeze([
 freeze({id:'sepulveda-dam',name:'Sepulveda Dam',label:'Sepulveda Dam',kind:'basin',point:point([-1305,-1020]),spawn:point([-529,-901]),look:point([-646,-987]),area:'Sepulveda Basin',description:'Climb the western approach, then take the north jump or follow the east-facing boost arrows to leap over the 405.'}),
 freeze({id:'lake-balboa',name:'Lake Balboa',label:'Lake Balboa',kind:'basin',point:point([-1144,-1813]),spawn:point([-1100,-1838]),look:point([-1077,-1883]),height:.16,area:'Sepulveda Basin',description:'Waterfront promenade, picnic lawns and recreation grounds east of Balboa Boulevard.'}),
 freeze({id:'wildlife-lake',name:'Wildlife Lake & Reserve',label:'Wildlife Lake & Reserve',kind:'basin',point:point([-528.5,-1640]),spawn:point([-528.5,-1640]),look:point([-460,-1694]),height:.12,area:'Sepulveda Basin',description:'A quieter lake with a nesting island, reeds, birds and nature trails.'})
]);
export const basinStops=freeze(basinPlaces.map(p=>freeze({id:p.id,name:p.name,p:p.spawn,target:p.look,height:p.height??0,level:0,pitch:p.id==='sepulveda-dam'?.091:p.id==='wildlife-lake'?.014:-.077,fov:p.id==='sepulveda-dam'?63:p.id==='wildlife-lake'?66:59,outdoor:true,regional:true,shared:true})));
export function basinWaterAt(x,z){
 if(!basinInsideRect(x,z,physicsBounds))return null;
 for(const lake of basinLakes)if(basinInsideRect(x,z,lake.bounds)&&basinInsidePolygon(x,z,lake.outline)&&!lake.islands.some(p=>basinInsidePolygon(x,z,p)))return lake;
 return basinPathDistance(x,z,basinCreek.points)<basinCreek.halfWidth?basinCreek:null;
}
const launchData=(L,x,z)=>L.axis==='x'?{along:x-L.startX,length:L.lipX-L.startX,side:z-L.centerZ}:{along:L.startZ-z,length:L.startZ-L.lipZ,side:x-L.centerX};
export function basinDamLaunchAt(x,z){
 return basinDam.launches.find(L=>{const p=launchData(L,x,z);return p.along>=0&&p.along<=p.length&&Math.abs(p.side)<=L.halfWidth})??null;
}
export function basinDamSurfaceAt(x,z,{ignoreLaunch=false}={}){
 if(!ignoreLaunch){const L=basinDamLaunchAt(x,z);if(L){const p=launchData(L,x,z);return L.startHeight+(L.height-L.startHeight)*p.along/p.length}}
 const d=basinDam;if(!basinInsideRect(x,z,d.bounds))return undefined;
 const [w,n,e,s]=d.bounds,[cw,cn,ce,cs]=d.crest;
 const longitudinal=x<cw?clamp((x-w)/(cw-w),0,1):x>ce?clamp((e-x)/(e-ce),0,1):1;
 const cross=z<cn?clamp((z-n)/(cn-n),0,1):z>cs?clamp((s-z)/(s-cs),0,1):1;
 // Earth shoulders taper down to the spillway. Keep the crest level.
 return d.height*longitudinal*cross;
}
export function basinDamCeiling(x,z){
 if(basinInsideRect(x,z,basinDam.serviceBridge.bounds))return basinDam.serviceBridge.base;
 const L=basinDamLaunchAt(x,z);return L?.openUnderside?basinDamSurfaceAt(x,z)-L.thickness:Infinity;
}
export function basinDamRaisedHeight(x,z,previous,options={}){
 if(!Number.isFinite(previous)||previous<basinDam.height-.56)return undefined;
 const L=basinDamLaunchAt(x,z);if(!L||options.ignoreLaunch)return undefined;
 if(Math.abs(previous-basinDamSurfaceAt(x,z))>(options.vehicle?.56:.46))return undefined;
 return basinHeightAt(x,z,previous,options);
}
function bridgeAt(x,z){return basinBridges.find(b=>basinInsideRect(x,z,b.bounds))?.height}
function deckAt(x,z){
 if(basinInsideRect(x,z,basinDam.apron))return 0;
 for(const d of [basinRecreation.boatDock,basinRecreation.birdLookout])if(basinInsideRect(x,z,d.bounds))return d.height;
 for(const p of basinTrails)if(p.height!==undefined&&basinPathDistance(x,z,p.points)<p.width/2)return p.height;
 return undefined;
}
export function basinDamTransition(from,to){
 if(!from||!to)return null;const L=basinDamLaunchAt(from.x,from.z);if(!L)return null;
 const a=launchData(L,from.x,from.z),b=launchData(L,to.x,to.z);
 if(b.along<=a.length||b.along<=a.along||Math.abs(b.side)>L.halfWidth)return null;
 const h=basinDamSurfaceAt(from.x,from.z);if(!Number.isFinite(from.y)||Math.abs(from.y-h)>.55)return null;
 const grade=(L.height-L.startHeight)/(a.length*M)*(b.along-a.along)/Math.max(1e-8,Math.hypot(to.x-from.x,to.z-from.z));
 return {launch:true,surfaceY:L.height,grade,pitch:Math.atan(grade),launchId:L.id,boost:L.boost};
}
export function basinDamFootprintHeight(centerX,centerZ,x,z){
 const L=basinDamLaunchAt(centerX,centerZ);if(!L)return undefined;
 const p=launchData(L,x,z),beyond=p.along-p.length;
 if(beyond<=0||beyond>42||Math.abs(p.side)>L.halfWidth)return undefined;
 return L.height+beyond*(L.height-L.startHeight)/p.length;
}
export function basinRoadAt(x,z,margin=0){return basinRoads.find(r=>onStreetSurface(r,x,z,margin)||margin>0&&basinPathDistance(x,z,r.controlPoints)<=r.halfWidth+margin)}
export function basinReservedAt(x,z,margin=0){
 const launchReserved=basinDam.launches.some(L=>basinInsideRect(x,z,L.axis==='x'?[L.startX,L.centerZ-L.halfWidth,L.lipX,L.centerZ+L.halfWidth]:[L.centerX-L.halfWidth,L.lipZ,L.centerX+L.halfWidth,L.startZ],margin+4));
 return launchReserved||basinLawnPlots.some(p=>basinInsidePolygon(x,z,p)||basinPathDistance(x,z,[...p,p[0]])<margin)||basinInsideRect(x,z,futureAirportParcel,margin)||!!basinRoadAt(x,z,margin+5)||basinLandingClearances.some(b=>basinInsideRect(x,z,b,margin));
}
// Keep the shared north-neighborhood detour and airport route clear without
// importing their plan back into the basin's dependency graph.
const trees=[];
for(let row=0,z=-2175;z< -930;row++,z+=76)for(let col=0,x=-1790;x< -300;col++,x+=78){
 const px=x+Math.sin(row*3.7+col*2.4)*17,pz=z+Math.cos(row*4.1-col*1.8)*16;
 if((row+col)%4===0||!basinLawnPlots.some(p=>basinInsidePolygon(px,pz,p))||basinLandingClearances.some(b=>basinInsideRect(px,pz,b,20))||basinInsideRect(px,pz,basinDam.bounds,18)||basinRoadAt(px,pz,15)||basinWaterAt(px,pz)||pz< -1770&&px> -800||pz>-1360&&Math.abs(px+870)<39||basinInsideRect(px,pz,basinRecreation.picnicParking,20))continue;
 if(Math.abs(px+1060)<45||basinLakes.some(l=>basinPathDistance(px,pz,[...l.outline,l.outline[0]])<22)||basinTrails.some(p=>basinPathDistance(px,pz,p.points)<p.width/2+12))continue;
 if(Math.hypot(px-basinRecreation.ballfield.center[0],pz-basinRecreation.ballfield.center[1])<80||basinInsideRect(px,pz,basinRecreation.picnicArea,22))continue;
 trees.push(freeze({p:point([px,pz]),height:5.5+((row*13+col*7)%7)*.7,radius:.21,style:(row+col)%3===0?'willow':'oak'}));
}
for(const [i,p] of [[-647,-2218],[-625,-2230],[-627,-2192]].map(wet).entries())trees.push(freeze({p,height:4.4+i*.5,radius:.16,style:'willow'}));
export const basinTrees=freeze(trees);
function treeAt(x,z){return basinTrees.find(t=>Math.abs(x-t.p[0])<2&&Math.abs(z-t.p[1])<2&&Math.hypot(x-t.p[0],z-t.p[1])*M<t.radius+.14)}
export function basinSolidHeight(x,z,{ignoreTrees=false,vehicle=false}={}){
 if(!basinInsideRect(x,z,physicsBounds))return undefined;
 let h=basinDamSurfaceAt(x,z);for(const n of [bridgeAt(x,z),deckAt(x,z)])if(n!==undefined)h=Math.max(h??-Infinity,n);
 for(const s of collisionParts(physicalSolids,vehicle))if(basinInsideRect(x,z,s.bounds))h=Math.max(h??-Infinity,s.height);
 const tree=ignoreTrees||vehicle?null:treeAt(x,z);if(tree)h=Math.max(h??-Infinity,tree.height);return h;
}
export function basinHeightAt(x,z,previous,{vehicle=false,bodyHeight=1.64,ignoreLaunch=false}={}){
 if(!Number.isFinite(previous)||!basinInsideRect(x,z,physicsBounds))return undefined;
 if(collisionParts(physicalSolids,vehicle).some(s=>basinInsideRect(x,z,s.bounds)&&previous<s.height-.35&&previous+bodyHeight>s.base))return null;
 const tree=vehicle?null:treeAt(x,z);if(tree&&previous<tree.height&&previous+bodyHeight>0)return null;
 let dam=basinDamSurfaceAt(x,z,{ignoreLaunch});
 const L=basinDamLaunchAt(x,z);
 if(L?.openUnderside&&previous+bodyHeight<basinDamCeiling(x,z)-.05)dam=basinDamSurfaceAt(x,z,{ignoreLaunch:true});
 const bridge=bridgeAt(x,z),deck=deckAt(x,z),step=vehicle?.56:.46;
 const service=basinDam.serviceBridge;
 if(basinInsideRect(x,z,service.bounds)&&Math.abs(previous-service.height)<=step)return service.height;
 for(const height of [deck,bridge,dam])if(height!==undefined){if(Math.abs(height-previous)<=step)return height;if(height>previous+step)return null}
 if(!vehicle&&basinWaterAt(x,z)&&!basinRoadAt(x,z))return null;return undefined;
}
export function basinLocationAt(x,z){
 if(basinInsideRect(x,z,basinDam.bounds,20)||basinInsideRect(x,z,basinDam.apron))return 'Sepulveda Dam';
 if(basinInsideRect(x,z,[-1390,-2202,-986,-1727]))return 'Lake Balboa / Beilenson Park';
 if(basinInsideRect(x,z,[-645,-1839,-294,-1600]))return 'Wildlife Lake / Sepulveda Basin Wildlife Reserve';
 if(basinInsideRect(x,z,[-671,-1599,-565,-1509]))return 'Sepulveda Basin South Reserve';
 if(basinLawnPlots.some(p=>basinInsidePolygon(x,z,p)))return 'Sepulveda Basin Recreation Area';return null;
}
