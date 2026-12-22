// A local discovery journal. The catalog supplies stable IDs; names and
// unrevealed locations are not written to storage or needed for scoring.
import {vehicleUnlockSteps,isRewardVehicle} from './vehicle-unlocks.mjs';
const version=3;
const groupCatalog=Object.freeze({
 areas:'areas',sights:'sights',readings:'readings',interactions:'interactions',props:'props',eggs:'eggs',cars:'cars',
 specialFound:'specials',specialDriven:'specials',eras:'eras',portals:'portals'
});
const groups=Object.keys(groupCatalog);
const labels=Object.freeze({
 areas:'Places explored',sights:'Valley landmarks',readings:'History and stories',interactions:'Things to try',props:'Movie props',eggs:'Easter eggs',
 cars:'Cars driven',specials:'Specialty vehicles',travel:'Time travel and portals'
});
function defaultStorage(){try{return globalThis.localStorage||null}catch{return null}}
function catalogIds(items){
 return new Set((Array.isArray(items)?items:[]).map(item=>typeof item==='string'?item:item?.id)
  .filter(id=>typeof id==='string'&&id.length>0));
}

export function createExplorationProgress({catalog={},storage=defaultStorage(),
 storageKey='galleria-exploration-v1'}={}){
 const allowed=Object.fromEntries(groups.map(group=>[group,catalogIds(catalog[groupCatalog[group]])]));
 const found=Object.fromEntries(groups.map(group=>[group,new Set()]));
 const unlockedVehicles=new Set(),pendingUnlocks=[];
 const rewards=vehicleUnlockSteps.filter(step=>allowed.specialFound.has(step.id));
 const nextStep=()=>rewards.find(step=>!unlockedVehicles.has(step.id));
 let resetRevision=0,next,vehicleSeconds=0,unsavedSeconds=0;
 let dirty=false,persistenceSuspensions=0;
 let storageAvailable=!!storage&&typeof storage.getItem==='function'&&typeof storage.setItem==='function';
 let futureVersion=false;
 const ratio=(n,total)=>total===0?1:Math.min(1,n/total);
 const has=(group,id)=>Object.hasOwn(found,group)&&found[group].has(id);
 function encoded(){
  return JSON.stringify({version,vehicleSeconds,
   discovered:Object.fromEntries(groups.map(group=>[group,[...found[group]]])),
   unlockedVehicles:vehicleUnlockSteps.filter(step=>unlockedVehicles.has(step.id)).map(step=>step.id)});
 }
 function flush(){
  if(persistenceSuspensions)return false;
  if(!dirty)return storageAvailable;
  if(futureVersion||!storage||typeof storage.setItem!=='function'){storageAvailable=false;return false}
  try{storage.setItem(storageKey,encoded());storageAvailable=true;dirty=false;unsavedSeconds=0;return true}
  catch{storageAvailable=false;return false}
 }
 // A writable check uses the journal itself, rather than a temporary key.
 // Do not overwrite a journal produced by a newer version of the game.
 if(storageAvailable){
  try{
   const saved=storage.getItem(storageKey);
   let data=null;
   if(saved){try{data=JSON.parse(saved)}catch{/* Start a fresh, valid journal. */}}
   if(data&&Number.isFinite(data.version)&&data.version>version){futureVersion=true;storageAvailable=false}
   else{
    if(data?.version===1||data?.version===2||data?.version===version){
     // Retain earned vehicles and visits. The old single Valley reading
     // flag cannot tell us which card was opened, unlike the two histories.
     for(const group of groups){
      const ids=data.discovered?.[group];
      if(!Array.isArray(ids))continue;
      for(const id of ids){
       if(allowed[group].has(id))found[group].add(id);
       // A saved visit to the former Ventura cleaners still counts at this address.
       else if(group==='sights'&&id==='encino-cleaners'&&allowed.sights.has('chevys'))found.sights.add('chevys');
       else if(data.version<3&&group==='interactions'&&allowed.readings.has(id)&&
        (id==='read-galleria-history'||id==='read-los-encinos'))found.readings.add(id);
      }
     }
     for(const id of found.specialDriven)found.specialFound.add(id);
     if(data.version>=2&&Array.isArray(data.unlockedVehicles))
      for(const id of data.unlockedVehicles)if(isRewardVehicle(id)&&allowed.specialFound.has(id))unlockedVehicles.add(id);
     if(data.version===version&&Number.isFinite(data.vehicleSeconds)&&data.vehicleSeconds>=0)
      vehicleSeconds=Math.min(nextStep()?.interval??0,data.vehicleSeconds);
    }
    dirty=true;
   }
  }catch{storageAvailable=false}
 }
 // Restoring a save and recording a visit never grant or queue a car.
 next=nextStep();flush();
 function discover(group,id){
  if(!Object.hasOwn(allowed,group)||!allowed[group].has(id))return false;
  let changed=false;
  if(!found[group].has(id)){found[group].add(id);changed=true}
  if(group==='specialDriven'&&!found.specialFound.has(id)){found.specialFound.add(id);changed=true}
  if(changed){dirty=true;flush()}
  return changed;
 }
 // Count each distinct goal once, so the fraction beside the checklist is
 // exactly the score. Even the final unread card keeps the meter below 100%.
 const totalGoals=groups.reduce((sum,g)=>sum+allowed[g].size,0);
 const discoveredCount=()=>groups.reduce((sum,g)=>sum+found[g].size,0);
 function scoring(){
  const counts=Object.fromEntries(groups.map(group=>[group,{found:found[group].size,total:allowed[group].size}]));
  function category(id,...parts){
   const n=parts.reduce((sum,g)=>sum+counts[g].found,0);
   const total=parts.reduce((sum,g)=>sum+counts[g].total,0);
   return {id,label:labels[id],found:n,total,progress:ratio(n,total),
    weight:totalGoals?100*total/totalGoals:0,points:totalGoals?100*n/totalGoals:0};
  }
  const categories=['areas','sights','readings','interactions','props','eggs','cars'].map(id=>category(id,id));
  categories.push(category('specials','specialFound','specialDriven'),category('travel','eras','portals'));
  const totalFound=discoveredCount(),rawPercent=totalGoals?100*totalFound/totalGoals:100;
  return {percent:Math.floor(rawPercent),rawPercent,totalFound,totalGoals,categories,counts};
 }
 // The activity clock supplies bounded frame deltas. Bank at most the
 // current leg while short on goals. Never turn a backlog into a parade.
 function advanceVehicleTime(seconds){
  if(!next||persistenceSuspensions||!Number.isFinite(seconds)||seconds<=0||seconds>2)return false;
  if(vehicleSeconds<next.interval){
   const add=Math.min(seconds,next.interval-vehicleSeconds);
   vehicleSeconds+=add;unsavedSeconds+=add;dirty=true;
   if(next.interval-vehicleSeconds<1e-8)vehicleSeconds=next.interval;
  }
  if(vehicleSeconds>=next.interval&&discoveredCount()>=next.goals){
   unlockedVehicles.add(next.id);pendingUnlocks.push(next);
   next=nextStep();vehicleSeconds=0;dirty=true;flush();return true;
  }
  // Limit synchronous storage work even when writes are blocked.
  if(unsavedSeconds>=10){unsavedSeconds=0;flush()}
  return false;
 }
 function restartVehicleRewards(){
  unlockedVehicles.clear();pendingUnlocks.length=0;
  next=nextStep();vehicleSeconds=0;dirty=true;return flush();
 }
 function snapshot(){
  const score=scoring();
  return {...score,nextVehicle:next?{...next,secondsLeft:Math.ceil(next.interval-vehicleSeconds),
    goalsLeft:Math.max(0,next.goals-score.totalFound)}:null,
   discovered:Object.fromEntries(groups.map(group=>[group,[...found[group]]])),
   unlockedVehicles:vehicleUnlockSteps.filter(step=>unlockedVehicles.has(step.id)).map(step=>step.id),
   storageAvailable,sessionOnly:!storageAvailable};
 }
 function reset(){
  for(const group of groups)found[group].clear();
  resetRevision++;return restartVehicleRewards();
 }
 function suspendPersistence(){
  persistenceSuspensions++;let active=true;
  return ()=>{
   if(!active)return;active=false;persistenceSuspensions--;
   if(!persistenceSuspensions)try{flush()}catch{/* A failed restart still releases the save suspension. */}
  };
 }
 return {discover,has,snapshot,flush,reset,suspendPersistence,advanceVehicleTime,restartVehicleRewards,
  isVehicleUnlocked:id=>!isRewardVehicle(id)||unlockedVehicles.has(id),
  takeVehicleUnlocks:()=>pendingUnlocks.splice(0),
  get resetRevision(){return resetRevision}};
}
