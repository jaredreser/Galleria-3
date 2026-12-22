// A storefront is specified once in the same .31 m grid as the streets.
// The short address distinguishes branches in Maps and in the location bar.
// For a rotated building, +u is right as seen from the road and +v faces it.
import {burgerLot} from './in-n-out-plan.mjs';
import {vanNuysMarket as market} from './van-nuys-market-plan.mjs';

const sites=[];
function add(id,name,kind,x,z,face,w,d,h,apron,region,address,short,view,extra={}){
 sites.push({args:[id,name,kind,x,z,face,w,d,h,apron,{corner:true,pad:3,...extra}],
  key:id,guide:[id,region,address,short],view});
}
// Camera x, z, upward pitch, vertical field of view, optional focus point.
// Public stops only. Two units share a party wall on the south side of Ventura.
add('johnny-rockets','Johnny Rockets','rockets',-1499,363,'S',68,52,5.25,9,2,'Balboa & Ventura · northwest corner','Johnny Rockets',[-1454,449,.172,56,[-1486,382]],{pad:7});
add('printing-house','The Printing House','printer',-1734,524,'N',40,44,5.36,9,2,'16938 Ventura · just west of Jerry’s','Printing House',[-1741,425,.058,42,[-1735,500]],{pad:0});
add('david-park','David Park Tae Kwon Do','dojo',-1779,524,'N',50,44,5.44,9,2,'16940 Ventura · beside The Printing House',null,[-1756,408,.046,45,[-1758,500]],{pad:0});
add('encino-76','Encino Union 76','union',-1506,548,'N',76,76,5.35,9,2,'Balboa & Ventura · southwest corner','Union 76',[-1450,431,.09,57,[-1502,531]]);
add('balboa-bank','Encino Center offices','bank-brick',-1348,354,'S',67,76,15.24,13,2,'Balboa & Ventura · northeast corner','Encino Center',[-1426,471,.185,55,[-1354,377]]);
add('continental-coin','Continental Coin & Jewelry Co.','continental',381,-1571,'S',126,66,8.56,22,5,'Sepulveda & Burbank · northwest corner','Continental Coin',[440,-1448,.121,58,[382,-1542]]);
add('sepulveda-recreation','Sepulveda Dam Recreation Area','basin-board',-1351,-1486,'W',56,26,10.08*1.3,5,3,'Burbank & Balboa · northeast corner','Recreation sign',[-1422,-1458,.193,45,[-1359,-1486]],{yaw:-1.01,pad:1,boardScale:1.3});
add('mobil-burbank','Mobil · Balboa and Burbank','mobil',-1364,-1327,'N',41,83,5.35,10,3,'Burbank & Balboa · southeast corner','Mobil',[-1397,-1447,.087,48,[-1364,-1349]]);
// Juanito’s and Comic Kid share the west-facing row at Victory.
add('juanitos','Juanito’s Taqueria','plaza-tacos',-1336,-2308,'W',52,48,6.55,25,4,'Balboa & Victory · northeast shopping center','Juanito’s',[-1434,-2272,.082,51,[-1359,-2308]],{pad:0});
add('can-am','Can-Am Recording Studios','can-am',-1715,-2159,'N',168,26,6.44,34,4,'Victory · south side west of Balboa','Can-Am Studios',[-1672,-2248,.062,47,[-1718,-2172]],{pad:4});
add('del-taco','Del Taco','del',-1484,-2522,'E',66,43,5.18,11,4,'Balboa · west side north of Victory','Del Taco',[-1405,-2482,.087,55,[-1467,-2523]]);
add('jack-in-the-box','Jack in the Box','jack',396,-2146,'E',78,64,6.68,26,5,'Sepulveda & Victory · southwest corner','Jack in the Box',[488,-2222,.115,54,[424,-2151]]);
add('mobil-victory','Mobil · Hayvenhurst and Victory','mobil',-1261,-2315,'S',65,65,5.35,8,4,'Hayvenhurst & Victory · northwest corner','Mobil',[-1237,-2229,.101,54,[-1261,-2304]]);
add('victory-76','76 · Hayvenhurst','union',-1104,-2327,'S',113,78,5.35,10,4,'Hayvenhurst & Victory · northeast corner','76',[-1198,-2228,.07,56,[-1108,-2310]]);
// Keep the walk-in restaurant, kitchen, outdoor tables and drive aisle.
// The constrained east-west dimension is shared by the mesh and its solids.
const scale=.885;
add('in-n-out-balboa','In-N-Out Burger · Balboa','in-n-out',-1329,-2855,'W',64*scale,82*scale,6.72,0,4,'Balboa & Sherman Way · northeast corner','In-N-Out',[-1427,-2831,.097,57,[-1368,-2855]],{scale,yard:burgerLot.map(q=>q*scale)});
add('balboa-cvs','CVS · Sherman Way','cvs-balboa',-1333,-2621,'W',82,60,7.6,24,4,'Balboa & Sherman Way · southeast corner','CVS',[-1423,-2688,.087,53,[-1358,-2627]],{yard:[45,12,178,84]});
add('mcdonalds-sherman','McDonald’s · Sherman Way','arches',-1521,-2616,'N',92,58,5.05,21,4,'Balboa & Sherman Way · southwest corner','McDonald’s',[-1422,-2704,.078,56,[-1507,-2635]]);
add('mobil-balboa','Mobil · Balboa and Sherman Way','mobil',-1503,-2782,'S',83,78,5.35,9,4,'Balboa & Sherman Way · northwest corner','Mobil',[-1465,-2679,.098,51,[-1501,-2772]]);
const dinerSize=[111,68,5.21,22];
add('dennys','Denny’s','dennys',-1101,-2792,'S',...dinerSize,4,'Sherman Way · north side at Hayvenhurst','Denny’s',[-1198,-2694,.096,53,[-1105,-2763]]);
add('food-4-less','Food 4 Less','food',-1269,-2595,'E',132,60,7.54,14,4,'Hayvenhurst & Sherman Way · southwest corner','Food 4 Less',[-1178,-2685,.078,55,[-1235,-2599]]);
add('mobil-flyaway','Mobil · FlyAway','mobil',-220,-2624,'N',74,69,5.35,9,4,'Sherman Way · southwest of Beeps','Mobil',[-154,-2701,.065,52,[-220,-2638]]);
add('seven-sherman','7-Eleven · Sherman Way','seven',-130,-2622,'N',76,52,4.74,17,4,'Sherman Way · across from Beeps','7-Eleven',[-182,-2706,.07,49,[-116,-2646]]);
add('toys-r-us','Toys “R” Us','toys',-29,-2603,'N',108,78,8.71,23,4,'Sherman Way · east of 7-Eleven','Toys “R” Us',[-70,-2726,.112,54,[-23,-2641]]);
add('kimberly-woods','Kimberly Woods','woods',805,-2810,'S',82,120,10.01,14,5,'Sherman Way · between the muffler shop and Fickett Towers','Kimberly Woods',[860,-2682,.127,54,[807,-2760]]);
add('99-cents','99 Cents Only Stores','discount',1015,-2160,'E',78,51,6.25,6,5,'Van Nuys & Victory · southwest corner','99¢ Only',[1091,-2220,.088,56,[1037,-2164]]);
add('country-general-store','Country General Store','western',998,-2075,'E',76,69,10.66,11,5,'6279 Van Nuys · south of Victory','Country General',[1098,-2052,.158,55,[1030,-2073]]);
add('kfc','Kentucky Fried Chicken','chicken',971,-1390,'N',96,65,5.46,24,1,'Van Nuys & Burbank · southwest corner','KFC',[1017,-1504,.132,55,[980,-1420]]);
add('mobil-van-nuys','Mobil · Van Nuys','mobil',1172,-1414,'N',93,64,5.35,5,1,'Van Nuys & Burbank · southeast corner','Mobil',[1118,-1485,.084,54,[1169,-1422]]);
add('keyes-european','Keyes European · Mercedes-Benz','benz',1179,-1348,'W',60,71,8.37,24,1,'5400 Van Nuys · between Mobil and Iceland','Mercedes-Benz',[1067,-1346,.11,47,[1148,-1348]]);
add('burger-king','Burger King','king',984,-985,'E',65,62,5.43,21,1,'Van Nuys · just north of Lamplighter','Burger King',[1101,-943,.136,51,[1016,-982]]);
add('best-buy','Best Buy','best',1680,183,'W',96,103,8.57,24,1,'Van Nuys · north of In-N-Out','Best Buy',[1544,143,.123,50,[1628,181]]);
add(market.id,market.name,'gelsons',market.x,market.z,'W',market.w,market.d,market.h,27,1,'Van Nuys · north of Best Buy','Gelson’s',[1518,52,.101,51,[1616,64]]);
add('la-fitness','LA Fitness','fitness',343,-1848,'E',132,112,9.23,53,5,'Sepulveda · between Target and Wendy’s','LA Fitness',[501,-1798,.123,54,[398,-1848]]);
add('balboa-tennis','Balboa Tennis Court','tennis',-1523,-1502,'E',76,134,8.82,4,3,'Balboa & Burbank · northwest corner','Tennis court',[-1496,-1466,-.045,56,[-1522,-1503]]);
// The two existing guide numbers after the first set of corners stay put.
export const cornerEntries=sites.map(o=>o.guide);
add('dennys-burbank','Denny’s · Burbank','dennys',394,-1393,'N',...dinerSize,1,'Burbank & Sepulveda · southwest corner','Denny’s',[455,-1501,.125,49,[407,-1429]]);
add('mobil-sepulveda','Mobil · Burbank and Sepulveda','mobil',611,-1403,'N',106,70,5.35,10,1,'Burbank & Sepulveda · southeast corner','Mobil',[542,-1493,.084,54,[600,-1436]]);
add('van-nuys-dmv','Van Nuys DMV','dmv',794,-1353,'N',156,105,4.63,37,5,'Burbank · just east of Mobil at Sepulveda','DMV',[757,-1517,.032,46,[790,-1412]],{pad:6});
add('chevys','Chevys Fresh Mex','chevys',-1586,363.5,'S',77,49,7.9,12,2,'Ventura · west of Johnny Rockets','Chevys',[-1557,468,.115,40,[-1585,386]]);
add('jerrys-deli','Jerry’s Famous Deli','jerrys',-1670,536.5,'N',85,51,5.66,10,2,'Ventura · between 76 and The Printing House','Jerry’s Deli',[-1617,422,.082,36,[-1668,508]],{pad:1});
// The two west-side pads adjoin one another. The drive-in lot stays open.
add('thrifty','Thrifty Drug Store','thrifty',377,-2636,'N',143,35,6.65,12,5,'Sherman Way · west of Sepulveda, beside Fotomat','Thrifty',[457,-2731,.049,49,[393,-2654]]);
add('fotomat','Fotomat','fotomat',249,-2639,'N',13,9,4.36,22,5,'Sherman Way · in the lot west of Thrifty','Fotomat',[232,-2690,.052,28,[248,-2641]],{pad:46, yard:[0,1,105,45]});
add('wherehouse','Wherehouse Music','records',666,-2652,'N',141,22,6.76,6,5,'15232 Sherman Way · across from the Muffler Man','Wherehouse',[666,-2734,.093,67,[666,-2663]]);
add('pep-boys','Pep Boys','pep-boys',958,-2942,'E',150,87,6.77,40,5,'Van Nuys · west side north of Sherman Way','Pep Boys',[1112,-2888,.113,51,[1004,-2931]]);
// The farm and the Mexican restaurant open onto footpaths. The south-side
// sandwich shop follows Ventura’s curb line.
add('tapia-bros','Tapia Brothers Farm','farm',-1177,-1291,'N',160,42,6.3,11,3,'Burbank & Hayvenhurst · southwest corner','Tapia Bros.',[-1129,-1392,.057,54,[-1167,-1300]]);
add('boston-market','Boston Market','boston',1159,-2636,'N',78,42,6.68,11,5,'Sherman Way & Van Nuys · southeast corner','Boston Market',[1082,-2716,.101,47,[1150,-2654]]);
add('lana-thai','Lana Thai · Lannathai Restaurant','thai',1394,63,'E',46,30,5.31,8,1,'4457 Van Nuys · across from Gelson’s','Lana Thai',[1494,28,.049,32,[1409,64]],{pad:1});
add('subway','Subway','subway',-769,604,'N',22,32,5.94,7,2,'Ventura · across from Encino Place by the car wash','Subway',[-756,526,.076,32,[-769,588]],{pad:1,yaw:Math.PI-Math.atan(.06)});
add('el-torito','El Torito · Los Encinos','lakeside',-1117,239,'W',79,32,6.4,24,2,'Los Encinos · east bank of the pond','El Torito',[-1210,239,.084,45,[-1134,239]]);
add('pho-999','Phở 999','pho',395,-2315,'E',62,74,6.73,23,5,'Victory & Sepulveda · northwest corner','Phở 999',[512,-2291,.077,46,[432,-2315]]);
export const infillEntries=sites.slice(cornerEntries.length).map(o=>o.guide);
export const cornerSites=sites;
export const cornerViews=sites.map(({key,view:[x,z,pitch,fov,look]})=>[key,[x,z],pitch,fov,look]);
