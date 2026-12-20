// Exercise the same canvas, clock and controls as the in-world cabinet.
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {resolve} from 'node:path';
import {writeFileSync} from 'node:fs';
import {createBalboaRush,rushRun,advanceRush} from '../dist/balboa-rush.mjs';

let seed=275;
const random=()=>((seed=(1664525*seed+1013904223)>>>0)/4294967296);
for(const fps of [18,30,60,90,120])for(let i=0;i<30;i++){
 const run=rushRun(random);
 for(const [j,gate] of run.course.entries()){
  assert.notEqual(gate.lane,gate.cone);
  assert(gate.lane>=-1&&gate.lane<=1&&gate.cone>=-1&&gate.cone<=1);
  if(j)assert.notEqual(gate.lane,run.course[j-1].lane);
 }
 while(!run.done){
  const gate=run.course[run.next];
  if(gate)run.lane=i%2?gate.lane:gate.cone;
  advanceRush(run,1/fps);
 }
 assert.equal(run.score,i%2?16:0);
 assert.equal(run.next,16);assert.equal(run.time,24);
}
const require=createRequire(resolve(process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES||'node_modules','rush.cjs'));
const {createCanvas}=require('@napi-rs/canvas');
const screen=createCanvas(480,272),elements=new Map([['rush-screen',screen]]);
function get(id){if(!elements.has(id))elements.set(id,new EventTarget());return elements.get(id)}
globalThis.document=new EventTarget();globalThis.window=new EventTarget();
let next=0,clock=0;
const calls=new Map();
globalThis.requestAnimationFrame=f=>{calls.set(++next,f);return next};
globalThis.cancelAnimationFrame=n=>calls.delete(n);
const cabinet=createBalboaRush(get),start=get('rush-start'),score=get('rush-score');
const capture=id=>{if(process.argv[2])writeFileSync(resolve(process.argv[2],id+'.png'),screen.toBuffer('image/png'))};
function step(n){
 for(let i=0;i<n;i++){
  assert.equal(calls.size,1);const [[id,f]]=calls;calls.delete(id);
  clock+=1000/30;f(clock);
 }
}
const key=(code,repeat=false)=>{
 const e=Object.assign(new Event('keydown',{cancelable:true}),{code,repeat});
 get('panel').dispatchEvent(e);return e.defaultPrevented;
};
cabinet.ready();assert.equal(calls.size,0);capture('ready');
assert.equal(start.textContent,'Start');assert(!key('ArrowLeft'));
start.onclick();clock=performance.now();step(29);capture('racing');
assert(key('ArrowRight'));assert(key('KeyA'));assert(!key('Escape'));
get('rush-left').onclick();step(10);capture('left');
get('rush-right').onclick();step(8);
window.dispatchEvent(new Event('blur'));assert.equal(calls.size,0);assert.equal(start.textContent,'Resume');
start.onclick();step(5);document.dispatchEvent(new Event('visibilitychange'));assert.equal(calls.size,0);
start.onclick();start.onclick();assert.equal(calls.size,0);
start.onclick();
for(let n=0;calls.size&&n<780;n++)step(1);
assert.equal(calls.size,0);assert.equal(start.textContent,'Play again');assert.match(score.textContent,/of 16 tokens/);
capture('finish');start.onclick();step(4);cabinet.close();
assert.equal(calls.size,0);assert(!key('KeyD'));assert(!key('ArrowRight'));
cabinet.ready();assert.equal(start.textContent,'Start');cabinet.close();
console.log('Balboa Rush passed 150 runs, keyboard, touch buttons, pause, blur, replay and cleanup.');
