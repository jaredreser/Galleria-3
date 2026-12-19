import {buildMotors} from './valley-motors.mjs';
import {buildCivic} from './valley-civic.mjs';
import {buildRoadside} from './valley-roadside.mjs';
import {asphalt} from './valley-fixtures.mjs';
const civic=new Set(['school','church','bank','highrise','masonic','post','round','hall','court','hospital']);
const roadside=new Set(['donuts','beeps','diner','fox','cinema','screen','wagon','dogs','burgers','tile','market','streamline','heart','liquor']);
export function buildLandmark(k,o){
 const {w,d,apron,kind}=o;
 if(apron){
  k.slab(0,apron*.5,w+2*(o.pad??6),d+apron,civic.has(kind)?0xb8b5a3:asphalt,.014,true);
  k.slab(0,(d-5)*.5+apron,w+2*(o.pad??6),5,0xccc4b3,.026);
 }
 if(civic.has(kind))return buildCivic(k,o);
 if(roadside.has(kind))return buildRoadside(k,o);
 if(!['club','track','park','tillman','tea'].includes(kind))buildMotors(k,o);
}
