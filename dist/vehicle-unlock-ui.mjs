import {vehicleUnlockMessage} from './vehicle-unlock-data.mjs';
import {vehicleLocationHint} from './vehicle-location-data.mjs';

export const VEHICLE_UNLOCK_SECONDS=6;
const fadeSeconds=.3;

// Driven by the existing game clock. No timers, animation loop, focus changes
// or input handlers are needed. Delayed notices share one summary.
export function createVehicleUnlockUI({root,view=root?.querySelector('.view'),isBlocked=()=>false}){
 const doc=root?.ownerDocument;
 if(!doc||!view)throw new TypeError('Vehicle unlock messages need the game root and view');
 const notice=doc.createElement('p');notice.id='vehicle-unlock-notice';
 notice.className='vehicle-unlock-notice';notice.hidden=true;
 notice.setAttribute('aria-hidden','true');
 const message=doc.createElement('span');message.className='vehicle-unlock-message';
 const cue=doc.createElement('span');cue.className='vehicle-unlock-cue';
 notice.append(message,doc.createTextNode('\n'),cue);
 const announcement=doc.createElement('span');announcement.id='vehicle-unlock-announcement';
 announcement.className='vehicle-unlock-announcement';announcement.setAttribute('role','status');
 announcement.setAttribute('aria-live','polite');announcement.setAttribute('aria-atomic','true');
 view.append(notice,announcement);
 const dialog=root.querySelector('#panel'),recovery=root.querySelector('#graphics-recovery');
 const timeNotice=root.querySelector('#time-travel-notice');
 const seen=new Set();let pending=null,current=0,elapsed=0,destroyed=false;
 const hidden=value=>{if(notice.hidden!==value)notice.hidden=value};
 const blocked=()=>doc.hidden||root.classList.contains('filming')||Boolean(dialog?.open)||
  Boolean(recovery&&!recovery.hidden)||Boolean(timeNotice&&!timeNotice.hidden)||isBlocked();

 function enqueue(rewards=[]){
  if(destroyed||!Array.isArray(rewards))return 0;
  let added=0;
  for(const reward of rewards){
   const id=reward?.id,text=typeof id==='string'?vehicleUnlockMessage(id):'';
   if(!text||seen.has(id))continue;
   seen.add(id);added++;
   pending={id,text,seconds:reward.seconds,count:(pending?.count??current)+1};
  }
  return added;
 }
 function begin(){
  // Several rewards may become visible together when leaving the 1880s,
  // a long arcade game or filming mode. Don't replay six-second popups.
  const {count,id,text,seconds}=pending;
  current=count;pending=null;elapsed=0;
  if(count>1){
   message.textContent=`${count} vehicles unlocked`;
   cue.textContent='Open Explored for their parking clues.';
   delete notice.dataset.vehicleId;delete notice.dataset.unlockSeconds;
  }else{
   message.textContent=text;cue.textContent=vehicleLocationHint(id);notice.dataset.vehicleId=id;
   if(Number.isFinite(seconds))notice.dataset.unlockSeconds=String(seconds);
   else delete notice.dataset.unlockSeconds;
  }
  notice.dataset.phase='show';hidden(false);
  announcement.textContent=notice.textContent;
 }
 function advance(dt=0){
  if(destroyed)return false;
  // Keep the remaining dwell time and any updates while a reader, recovery
  // view, time-travel reminder or recording interface has priority.
  if(blocked()){hidden(true);return false}
  if(pending){begin();return true}
  const seconds=Number.isFinite(dt)&&dt>0?dt:0;
  if(current){
   hidden(false);elapsed+=seconds;
   if(elapsed>=VEHICLE_UNLOCK_SECONDS){
    current=0;hidden(true);announcement.textContent='';
   }else if(elapsed>=VEHICLE_UNLOCK_SECONDS-fadeSeconds&&notice.dataset.phase!=='fade')notice.dataset.phase='fade';
   return !notice.hidden;
  }
  return false;
 }
 function clear(){
  pending=null;seen.clear();current=0;elapsed=0;
  hidden(true);message.textContent='';cue.textContent='';announcement.textContent='';
  delete notice.dataset.vehicleId;delete notice.dataset.unlockSeconds;delete notice.dataset.phase;
 }
 function destroy(){if(destroyed)return;clear();destroyed=true;notice.remove();announcement.remove()}
 return {enqueue,advance,clear,destroy};
}
