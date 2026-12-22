import {financialPlaza} from './financial-plaza.mjs';
import {buildVenturaWest} from './valley-ventura-west.mjs';
import {buildEast} from './valley-east.mjs';
import {buildNorth} from './valley-north.mjs';
import {buildGrounds} from './valley-grounds.mjs';
import {buildDistrict} from './valley-districts.mjs';
import {buildVentura} from './valley-ventura.mjs';
import {buildMotors} from './valley-motors.mjs';
import {buildCivic} from './valley-civic.mjs';
import {buildRoadside} from './valley-roadside.mjs';
import {buildCorner} from './valley-corners.mjs';
import {buildInNOut} from './in-n-out.mjs';
import {buildFamilyFun,buildComicKid} from './balboa-stops.mjs';
import {asphalt} from './valley-fixtures.mjs';
const civic=new Set(['domes','temple','pub','telco','plaza','school','church','bank','highrise','masonic','post','round','hall','court','hospital']);
const roadside=new Set(['donuts','beeps','diner','fox','cinema','screen','wagon','dogs','burgers','market','streamline','heart','liquor']);
export function buildLandmark(k,o){
 const {w,d,apron,kind}=o;
 if(kind==='range')return;
 if(kind==='financial')return financialPlaza(k,o);
 if(kind==='in-n-out')return buildInNOut(k,o);
 if(o.corner)return buildCorner(k,o);
 if(kind==='family-arcade')return buildFamilyFun(k,o);
 if(kind==='comic-shop')return buildComicKid(k,o);
 if(buildVentura(k,o)||buildGrounds(k,o))return;
 if(apron){
  k.slab(0,apron*.5,w+2*(o.pad??6),d+apron,civic.has(kind)?0xb8b5a3:asphalt,.014,true);
  k.slab(0,(d-5)*.5+apron,w+2*(o.pad??6),5,0xccc4b3,.026);
 }
 if(buildVenturaWest(k,o)||buildEast(k,o)||buildNorth(k,o)||buildDistrict(k,o))return;
 if(civic.has(kind))return buildCivic(k,o);
 if(roadside.has(kind))return buildRoadside(k,o);
 if(!['club','track','park','tillman','tea'].includes(kind))buildMotors(k,o);
}
