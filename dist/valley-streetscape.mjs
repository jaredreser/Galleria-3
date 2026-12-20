import {buildWayfinding} from './valley-wayfinding.mjs';
import {buildCampusGrounds} from './valley-campus.mjs';
import {buildRiverBanks} from './valley-river.mjs';
import {buildEdges} from './valley-edges.mjs';
import {buildWesternVentura} from './western-ventura.mjs';
import {buildYards} from './valley-yards.mjs';
import {westScenery,valleyLots} from './valley-places-plan.mjs';
import {createValleyMesh} from './valley-mesh.mjs';
import {buildBlock} from './valley-storefronts.mjs';
import {buildLandmark} from './valley-landmarks.mjs';
import {buildGardens} from './valley-gardens.mjs';
import {buildStreets} from './valley-streets.mjs';

export function buildValley(parent,world){
 const {at,finish}=createValleyMesh(parent,world);
 for(const o of valleyLots){
  const draw=o.name?buildLandmark:buildBlock;
  draw(at(o.x,o.z,o.face,o.yaw,o.scale),o);
 }
 buildWesternVentura(at,westScenery);
 buildGardens(at);
 buildStreets(at);
 buildWayfinding(at);
 buildYards(at);
 buildEdges(at);
 buildCampusGrounds(at);
 buildRiverBanks(at);
 return finish();
}
