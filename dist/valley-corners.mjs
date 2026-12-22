import {burbankCorners} from './burbank-corners.mjs';
import {restaurantCorners} from './corner-driveins.mjs';
import {stationCorners} from './corner-stations.mjs';
import {venturaCorners} from './balboa-ventura.mjs';
import {plazaCorners} from './corner-plaza.mjs';
import {victoryCorners} from './corner-victory.mjs';
import {shermanCorners} from './corner-sherman.mjs';
import {vanNuysCorners} from './corner-van-nuys.mjs';
import {balboaTennis} from './valley-parks.mjs';
import {laFitness} from './sepulveda-gym.mjs';
import {canAm} from './can-am.mjs';
import {forecourt} from './corner-kit.mjs';
import {fieldOffice} from './van-nuys-dmv.mjs';
import {encinoRestaurants} from './encino-restaurants.mjs';
import {valleyShops} from './valley-shops.mjs';
import {valleyDining} from './valley-dining.mjs';

import {springbok} from './springbok.mjs';

const builders={springbok,...valleyDining,'can-am':canAm,fitness:laFitness,tennis:balboaTennis,dmv:fieldOffice,
 ...venturaCorners,...burbankCorners,...stationCorners,...restaurantCorners,...plazaCorners,
 ...victoryCorners,...shermanCorners,...vanNuysCorners,...encinoRestaurants,...valleyShops};
export function buildCorner(k,o){
 const draw=builders[o.kind];
 if(!draw)throw new Error('Unknown Valley corner '+o.id);
 if(!['basin-board','mobil','union','tennis','fotomat','farm','lakeside','subway','dmv'].includes(o.kind))forecourt(k,o);
 draw(k,o);
}
