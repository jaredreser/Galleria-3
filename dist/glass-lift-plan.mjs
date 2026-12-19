import {gridMetres} from './district-plan.mjs';
import {mallFloorRise as rise} from './north-garage-stairs.mjs';

// In local metres u runs across the door and v points back to the landing.
// The projecting bay faces the north court, almost parallel to the escalators.
export const liftCenter=[172,232],liftYaw=.36;
const c=Math.cos(liftYaw),s=Math.sin(liftYaw);
export const liftPoint=(u,v)=>[liftCenter[0]+(u*c+v*s)/gridMetres,liftCenter[1]+(v*c-u*s)/gridMetres];
export function liftLocal(x,z){
 const dx=(x-liftCenter[0])*gridMetres,dz=(z-liftCenter[1])*gridMetres;
 return [dx*c-dz*s,dx*s+dz*c];
}

// Four front lights meet at a fine centre stile. The short rectangular
// returns slide between the round piers. The entrance is on the other side.
export const liftBay=[[-1.045,.866],[-1.045,-.49],[-.70,-1.145],[0,-1.445],[.70,-1.145],[1.045,-.49],[1.045,.866]];
export const liftHalfWidth=1.76,liftFace=1.32,liftSill=.99;
export const earlyGuard=[[-2.066,.35],[-2.066,-1.161],[-1.24,-1.64],[1.24,-1.64],[2.066,-1.161],[2.066,.35]];
export const lateGuard=[[-2.884,.35],[-2.884,-1.17],[-1.54,-2.23],[1.54,-2.23],[2.884,-1.17],[2.884,.35]];
export const deskRadius=2.012,deskPivot=-.974,deskAngle=.88;
export const liftDock=[[-liftHalfWidth,liftSill],[liftHalfWidth,liftSill],[liftHalfWidth,8.6],[-liftHalfWidth,8.6]].map(p=>liftPoint(...p));
// The waiting area stays on the bridge. A person on the court side of the
// glass cannot board through the handrail or move the car from the desk.
export function nearLift(x,z){
 if(Math.abs(x-liftCenter[0])>13||Math.abs(z-liftCenter[1])>18)return false;
 const [u,v]=liftLocal(x,z);
 return Math.abs(u)<1.41&&v>=liftSill&&v<5.05;
}
function aboard(u,v){
 const w=Math.abs(u);
 if(v>liftSill||v< -1.10||w>.81)return false;
 if(v>.48)return w<=.48;
 return v>-.32||v>=Math.max(-1.10+w*.415,-1.98+w*1.87);
}
export function inCabin(x,z){
 if(Math.abs(x-liftCenter[0])>6||Math.abs(z-liftCenter[1])>6)return false;
 return aboard(...liftLocal(x,z));
}
export function liftSupport(x,z,previous,height,original,railEnds){
 // The far end of the Level 3 bridge is over 25 grid units south.
 if(Math.abs(x-liftCenter[0])>17||z<liftCenter[1]-14||z>liftCenter[1]+30)return;
 const [u,v]=liftLocal(x,z),w=Math.abs(u);
 if(aboard(u,v))return Math.abs(height-previous)<.22?height:null;
 if(w<2.07&&v<=liftFace+.15&&v> -1.01){
  if(v>liftSill&&w<=.48){
   if(v<1.156&&Math.abs(height-previous)>=.22)return null;
   return;
  }
  return null;
 }
 // Ground-level guard and planted pots (1981) or the curved desk (1993).
 if(Math.abs(previous)<.34&&v<=.54){
  const [,corner,front]=original?earlyGuard:lateGuard;
  const slope=(corner[1]-front[1])/(front[0]-corner[0]);
  if(w<-corner[0]+.154&&v>=front[1]-.166+slope*Math.max(0,w+front[0]))return null;
  if(!original&&w<deskRadius*Math.sin(deskAngle)+.24&&Math.hypot(u,v-deskPivot)<deskRadius+.33)return null;
  if(original&&v> -2.12&&w<1.98&&w>.80)return null;
 }
 // Keep the eye off the handrails even over the last sliver of slab.
 const ends=railEnds[Math.round(previous/rise)];
 if(ends&&w>liftHalfWidth-.29&&w<liftHalfWidth+.15&&v>=liftFace&&v<ends[Number(u>0)]+.1)return null;
 // Do not allow a walker in an upper opening beside the moving car.
 if(previous>rise-.34&&w<=1.20&&v>=-1.5&&v<liftSill)return null;
}
