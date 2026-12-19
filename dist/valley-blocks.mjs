// Short, authored runs of frontage give each boulevard a different rhythm.
// The dimensions are in plan units. The setback is measured from the curb,
// with a little variation for driveways, awnings and apartment gardens.
export const valleyBlocks=[];
const types={
 r:['bungalow',50,3.4],a:['stucco',69,7.3],b:['brick',74,9.4],
 c:['store',61,4.6],s:['strip',74,5.7],w:['warehouse',91,6.9],
 g:['garage',69,5.2],o:['office',80,11.8],m:['motel',74,7.9]
};
function row(face,curb,start,end,pattern,lotDepth=Infinity){
 const ns=face==='E'||face==='W',sign=face==='E'||face==='S'?-1:1;
 const span=(end-start)/pattern.length;
 for(let i=0;i<pattern.length;i++){
  if(pattern[i]===' ')continue;
  const [kind,depth,height]=types[pattern[i]];
  // Seed in street space so inserting a shop cannot recolor the next block.
  const seed=Math.abs(curb*7+start*23+i*37),apron=(kind==='store'?11:kind==='bungalow'?21:kind==='office'?27:32)+seed%10;
  const d=Math.min(lotDepth-apron,depth+seed%9-5),w=Math.floor(span)-(kind==='bungalow'?26:kind==='store'?9:18);
  const along=start+span*(i+.5),cross=curb+sign*(apron+d/2);
  const h=height+(kind==='office'?seed%4*3.1:kind==='stucco'?seed%2*3:seed%6*.14);
  valleyBlocks.push([kind,ns?cross:along,ns?along:cross,face,w,d,h,apron,{pad:3,seed}]);
 }
}
// Encino. The green strip between the freeway and Burbank is kept open.
row('W',-1813,-1156,-838,'aarr');
row('E',-1887,-1260,-800,'brarr');
row('E',-1887,-340,-273,'r');
row('E',-1887,-137,-14,'a');
row('W',-1813,-330,-187,'a');
row('N',-736,-2258,-2012,'rrr');
row('S',-799,-1625,-1450,'rra');
row('S',-797,-2230,-2020,'rrr');
row('N',55,-2216,-1900,'rrra');
row('S',-2,-1753,-1140,'  rarrar');
// Keep a straight approach to the north launch from behind Ventura.
row('S',-544,-1040,-740,'rr a');
row('N',-379,-1024,-897,'rr');
row('N',-379,-841,-666,'rra');
row('S',-10,-1013,-900,'rr');
row('S',-10,-840,-690,'ar');
row('E',-1090,-346,-156,'rr');
row('N',495,-1784,-1607,'sc');
row('N',532,-1285,-1117,'ar');
row('E',-2264,889,1367,'rrrrr');
row('W',-2036,866,1038,'rr');
row('W',-2036,1081,1402,'arrr');
// West Valley industrial streets and the short shopping strips at Sherman.
row('W',-2270,-3047,-2711,'aaw');
row('E',-1887,-3039,-2425,'rrarraa');
row('S',-3564,-2266,-1909,'rsar');
row('N',-3834,-2260,-1906,'rrrrr');
row('N',-4108,-2270,-1898,'scs');
row('S',-4190,-2261,-2025,'gs');
row('N',-4418,-1814,-1485,'raar');
row('S',-4190,-1811,-1490,'sccs');
row('N',-4109,-1690,-1486,'sg');
row('W',-1812,-4012,-3814,'am');
row('W',-1812,-3757,-3561,'rr');
row('S',-3820,-1435,-1238,'wg');
row('N',-4109,-1429,-1238,'ww');
row('S',-4191,-1418,-1281,'g');
row('W',-1160,-3693,-3180,'wwag');
row('E',-1250,-3498,-3170,'cgas');
row('N',-3497,-1785,-1394,'rrarr');
row('S',-3153,-1797,-1390,'rars');
// Vanowen, Sepulveda and the long blocks west of the civic center.
row('E',455,-4426,-4205,'gc');
row('W',551,-4430,-4207,'mc');
row('S',-4191,678,872,'cc');
row('S',-4191,1200,1613,'scca');
row('N',-4109,554,924,'mscc');
row('N',-4109,1200,1616,'aasc');
row('N',-4109,1840,2008,'s');
row('S',-4189,2090,2475,'gocs');
row('N',-4106,2308,2477,'ar');
row('S',-4191,2565,2840,'aca');
row('N',-4107,2565,2844,'sag');
row('N',-4421,1182,1614,'aarr');
row('N',-4420,2095,2481,'wgg');
row('E',453,-3980,-3570,'mgsg');
row('W',552,-3984,-3587,'gaa');
row('E',1115,-3943,-3586,'ara');
row('W',1197,-3949,-3571,'rrarra');
row('E',1621,-3989,-3586,'amcc');
row('W',1698,-3992,-3583,'mcag');
row('S',-3561,1343,1506,'rr');
row('S',-3560,1840,2010,'ar');
row('S',-3727,2080,2483,'rrarr');
row('N',-3952,2080,2483,'rrrar');
row('S',-3728,2564,2824,'raa');
row('N',-3948,2564,2824,'rrr');
row('W',554,-3494,-3161,'ocg');
row('E',454,-3495,-3158,'sam');
row('N',-3495,691,1127,'sarr');
row('S',-3152,691,1126,'arsc');
row('N',-3493,1197,1442,'rrr');
row('S',-3149,1195,1480,'mcc');
row('N',-3495,1855,2012,'rra');
row('S',-3150,1700,1844,'s');
row('S',-3149,2080,2491,'acsc');
row('S',-3149,2556,2840,'ssa');
row('N',-3069,108,456,'wsc');
row('W',551,-3068,-2643,'mbga');
row('E',454,-2950,-2700,'ag');
row('W',1192,-3059,-2922,'a');
row('S',-2912,1853,2016,'ar');
row('N',-2846,1196,1604,'obac');
row('S',-2610,1210,1515,'rrra');
row('S',-2611,713,1125,'rrarr');
row('N',-2548,706,1122,'aasr');
row('S',-2277,698,955,'rag');
row('W',552,-2524,-2294,'ga');
row('N',-2204,566,1118,'sasac');
row('N',-2205,1192,1320,'w');
row('E',454,-2364,-1837,'sagag');
row('W',100,-2371,-1850,'wwgw');
row('E',1124,-2084,-1543,'gora');
row('E',1314,-2073,-1553,'aara');
row('S',-1518,1400,1612,'ss');
row('W',1699,-1875,-1730,'s');
// Sherman Oaks and the edges of Valley Glen.
row('S',-1522,-178,231,'amc');
row('N',-1438,-148,-16,'m');
row('S',-1341,568,1127,'rrarrs');
row('S',-1341,1377,1620,'arc');
row('N',-1274,595,1115,'  arr');
row('S',-925,805,1122,'rrra');
row('E',1125,-870,-779,'r');
row('W',1200,-1267,-880,'arar');
row('N',-1281,1374,1617,'ar');
row('S',-1516,2716,2848,'g');
row('W',2784,-1233,-479,'arrarrrr',83); // Shallow lots along the eastern boundary.
row('S',90,1201,1354,'rr');
row('S',90,1387,1630,'rrr');
row('N',176,1211,1610,'rrac');
row('E',1618,316,503,'ac');
row('N',173,1943,2228,'rrar');
row('N',177,2294,2430,'a');
row('N',173,2509,2815,'ara');
row('S',599,1921,2225,'scc');
row('S',618,2292,2435,'c');
row('S',635,2504,2848,'osc');
row('W',1697,380,510,'c');
row('N',721,1713,2268,'ccmaos');
row('N',753,2315,2790,'ascss');
row('N',923,1705,2304,'rarrrra');
row('S',1170,1708,2288,'rrarrrr');
row('S',1366,1726,2301,'rrarrra');
row('S',1366,2340,2588,'rrr');
row('E',2790,922,1431,'raarra',69);
// The gently rising edge below Mulholland. Keep the existing house IDs
// stable by appending the short rows to the original frontage list.
row('E',-1749,743,1016,'rrr');
row('W',-1675,761,1028,'rrr',70);
row('S',643,-1911,-1777,'rr');
row('N',697,-1983,-1831,'rr');
row('E',-1788,1129,1397,'rrr');
row('N',925,2361,2607,'rrr');
row('S',1165,2361,2607,'rrr');
row('W',2654,936,1362,'rrrrr',65);
row('N',1413,1772,2273,'rrarrra');
row('N',1413,2345,2598,'rrr');
