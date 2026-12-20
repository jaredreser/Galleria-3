// Stable reward identities, independent of scene geometry and display copy.
// The DeLorean and local service/tribute vehicles remain available at the start.
const rewardIds=[
 'ecto-1','a-team-van','tmnt-van','kitt','jurassic-explorer','mystery-machine',
 'simpsons-sedan','inspectormobile','kaneda-bike','batmobile-1989','optimus-prime',
 'airwolf','ferris-ferrari','cobra-hiss','benny-cab','thundertank'
];
// Four short first legs, then a steady two minutes between rewards.
// Both time and distinct goals matter. No burst of discoveries can skip a leg.
export const vehicleUnlockSteps=Object.freeze(rewardIds.map((id,i)=>{
 const number=i+1,interval=i<4?90:120;
 return Object.freeze({id,interval,seconds:90*Math.min(number,4)+120*Math.max(0,number-4),goals:number*2});
}));
const rewards=new Map(vehicleUnlockSteps.map(step=>[step.id,step]));
export const isRewardVehicle=id=>rewards.has(id);
export const vehicleUnlockStep=id=>rewards.get(id);
export function playTimeLabel(seconds){
 const n=Math.ceil(Math.max(0,seconds));
 return Math.floor(n/60)+':'+String(n%60).padStart(2,'0');
}
