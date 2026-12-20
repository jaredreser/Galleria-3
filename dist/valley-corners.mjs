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

const builders={'can-am':canAm,fitness:laFitness,tennis:balboaTennis,...venturaCorners,...burbankCorners,...stationCorners,...restaurantCorners,...plazaCorners,...victoryCorners,...shermanCorners,...vanNuysCorners};
export function buildCorner(k,o){
 const draw=builders[o.kind];
 if(!draw)throw new Error('Unknown Valley corner '+o.id);
 if(!['basin-board','mobil','union','tennis'].includes(o.kind))forecourt(k,o);
 draw(k,o);
}
