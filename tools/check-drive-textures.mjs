// Simulate browser idle tickets and an actual material shared by several
// meshes. Never let the preloader steal an active frame from the player.
import assert from 'node:assert/strict';
import {prepareDriveTextures} from '../dist/drive-textures.mjs';

let allowed=true,visits=0;
const jobs=[],sent=[];
const host={requestIdleCallback:cb=>jobs.push(cb),navigator:{deviceMemory:8}};
const renderer={initTexture:map=>sent.push(map)};
const maps=[4,1,3,2,0].map(driveOrder=>({userData:{driveOrder}}));
const scene={traverse(visit){
 visits++;visit({});
 for(const map of [...maps,...maps.slice(0,2)])visit({material:{map}});
}};
const allowedNow=()=>allowed;
for(const disabled of [{},{...host,navigator:{deviceMemory:2}},{...host,matchMedia:()=>({matches:true})}]){
 assert.equal(prepareDriveTextures(renderer,scene,allowedNow,disabled),undefined);
}
assert.equal(prepareDriveTextures({},scene,allowedNow,host),undefined);
assert.equal(visits,0);
const run=prepareDriveTextures(renderer,scene,allowedNow,host);
function use(ms=16){
 assert.equal(jobs.length,1,'One pending job at a time');
 jobs.shift()({timeRemaining:()=>ms});
}
run(0,true);run(500,true);run(510,false);run(1000,true);
assert.equal(jobs.length,0,'Moving postpones work');
run(1031,true);run(1300,true);run(1310,false);use();
run(1900,true);allowed=false;use();allowed=true;
run(2200,true);use(3);
assert.equal(sent.length,0,'Ignore interrupted, hidden and short idle windows');
assert.equal(visits,0);
for(let i=0;i<4;i++){
 assert(run(2500+300*i,true));
 use();assert.equal(sent.length,i+1);
}
assert.equal(visits,1);
assert.deepEqual(sent,[maps[1],maps[3],maps[2],maps[0]]);
assert(!run(4000,true));assert(!jobs.length);
const broken=prepareDriveTextures({initTexture(){throw Error('Driver unavailable')}},scene,allowedNow,host);
broken(0,true);broken(550,true);use();assert(!broken(1200,true));
const canceled=prepareDriveTextures(renderer,scene,allowedNow,{requestIdleCallback(){throw Error('Idle unavailable')}});
canceled(0,true);assert(!canceled(550,true));
console.log('Idle texture checks passed. Four shared maps, one upload per quiet window.');
