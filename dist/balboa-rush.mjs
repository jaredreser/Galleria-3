// A short original cabinet game. All clocks, listeners and art belong
// to the open cabinet. No progress data or 3D scene state is modified.
const total=16,goal=10,finish=24;
export function rushRun(random=Math.random){
 let lane=0;
 const course=Array.from({length:total},(_,i)=>{
  const other=lane;lane=(other+1+(random()<.5?1:2))%3-1;
  // Start at the centre, then vary the route one or two lanes at a time.
  const cone=(lane+1+(random()<.5?1:2))%3-1;
  return {lane,cone,time:2+i*1.65-.016*i*i};
 });
 return {time:0,lane:0,steer:0,course,next:0,score:0,flash:0,done:false};
}
export function advanceRush(run,dt){
 if(run.done)return;
 run.time=Math.min(finish,run.time+dt);
 run.steer+=Math.sign(run.lane-run.steer)*Math.min(Math.abs(run.lane-run.steer),dt*7);
 while(run.next<total&&run.course[run.next].time<=run.time){
  const {lane,cone}=run.course[run.next++];
  const change=lane===run.lane?1:cone===run.lane?-1:0;
  run.score=Math.max(0,run.score+change);run.flash=change;
 }
 run.done=run.time>=finish;
}
function scenery(g){
 const rect=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))};
 const poly=(pts,c)=>{
  g.fillStyle=c;g.beginPath();for(const [x,y] of pts)g.lineTo(Math.round(x),Math.round(y));g.closePath();g.fill();
 };
 const disk=(x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,2*Math.PI);g.fill()};
 const text=(str,x,y,size,c,face='900',limit=470)=>{
  g.font=face+' '+size+'px Arial, sans-serif';g.fillStyle=c;g.textAlign='center';g.textBaseline='middle';g.fillText(str,Math.round(x),Math.round(y),limit);
 };
 const cyan='#82fff5',gold='#ffe974',shadow='#1c153a',horizon=111;
 const sky=g.createLinearGradient(0,14,0,horizon);sky.addColorStop(0,'#2f2070');sky.addColorStop(.48,'#e5437e');sky.addColorStop(1,'#ffac4a');
 const road=g.createLinearGradient(0,horizon,0,272);road.addColorStop(0,'#704167');road.addColorStop(1,'#211a3a');
 const ridge=[0,10,8,18,29,17,15,21,6,10,5,7,6,0,12,9,17,16,33,14,16,7,14,11,20];
 function palm(x,y,h,side){
  const c='#23183b';
  g.save();g.translate(x,y);g.scale(h/115*side,h/115);
  poly([[-4,0],[3,0],[-2,-63],[-10,-109],[-13,-109],[-6,-62]],c);
  g.translate(-11,-107);
  for(let i=0;i<7;i++){
   g.rotate(.897);
   poly([[0,0],[13,-7],[25,-6],[39,2],[25,-1],[27,3],[18,-2],[20,2],[10,-1]],c);
  }
  g.restore();
 }
 function car(x,y,lean){
  g.save();g.translate(Math.round(x),y);g.transform(1,0,lean,1,0,0);
  const black='#110e26',red='#e52c4e';
  rect(-40,-3,80,7,black);
  for(const u of [-34,22])rect(u,-13,12,16,black);
  poly([[-36,-6],[-36,-22],[-24,-37],[24,-37],[36,-22],[36,-6]],red);
  poly([[-30,-22],[-22,-34],[22,-34],[30,-22]],'#273357');
  poly([[-20,-25],[-18,-31],[16,-31],[18,-29]],'#7b6aa7');
  rect(-37,-16,74,11,'#952442');rect(-39,-8,78,3,'#ff5480');
  rect(-38,-24,76,3,'#ff916a');rect(-33,-18,66,8,black);
  rect(-9,-16,18,6,'#fff5b9');rect(-3,-37,6,3,gold);
  for(const u of [-30,-22,16,24])rect(u,-16,6,4,'#ff5d43');
  g.restore();
 }
 function token(x,y,r){
  disk(x,y-r,r,'#ef8032');disk(x,y-r,r*.86,gold);disk(x,y-r,r*.68,'#dd7d1c');
  poly(Array.from({length:10},(_,i)=>{
   const a=i*Math.PI/5,b=r*(i%2?.29:.64);return [x+b*Math.sin(a),y-r-b*Math.cos(a)];
  }),'#fff8ad');
 }
 function cone(x,y,r){
  poly([[x-r,y],[x-r*.12,y-r*2.65],[x+r*.12,y-r*2.65],[x+r,y]],'#ff4a25');
  for(const f of [.66,1.55])rect(x-r*(1-f*.35),y-r*f,2*r*(1-f*.35),r*.37,'#fff4cb');
  rect(x-1.28*r,y-.23*r,2.56*r,.34*r,shadow);
 }
 function render(run,mode){
  const {time,course,steer,next,score,done}=run;
  const drift=Math.sin(time*.71)*24;
  rect(0,0,480,112,sky);
  disk(240+drift,89,49,gold);
  for(let i=0;i<6;i++)rect(190+drift,61+i*8,100,1+i*.63,'#ff7a58');
  poly(ridge.map((n,i)=>[20*i,horizon-n-13]).concat([[480,113],[0,113]]),'#834077');
  for(let i=0;i<43;i++){
   const x=i*12-8,h=5+(i*13)%17;
   rect(x,112-h,12,h,'#512a56');
   if(i%3===0)rect(x+3,107-h,2,6,shadow);
   for(let j=0;j<3;j++)if(i%4!==1)rect(x+2+3*j,115-h,1,2,gold);
  }
  rect(0,horizon,480,162,'#2d1f43');
  const point=(lane,f)=>[240+drift*(1-f)+lane*(13+128*f),horizon+165*f];
  const band=(a,b,f,h,c)=>poly([point(a,f),point(b,f),point(b,h),point(a,h)],c);
  band(-1.58,1.58,0,1,road);
  for(const sign of [-1,1]){
   band(1.48*sign,1.58*sign,0,1,'#fb5683');
   for(let i=0;i<12;i++){
    const t=(i+(time*3)%1)/12,f=t*t,h=(t+.044)**2;
    band(.49*sign,.524*sign,f,h,'#ffe6a6');
    band(1.48*sign,1.58*sign,f,h,'#fff6c4');
   }
   for(let i=0;i<7;i++){
    const f=((i+(time*1.28)%1)/7)**2;
    const [x,y]=point(2.12*sign,f);palm(x,y,20+f*290,sign);
   }
  }
  if(mode==='running'){
   const leg=Math.min(3,Math.floor(time/6));
   rect(371,75,99,24,'#d8ffef');rect(373,77,95,20,'#166555');
   text(['VENTURA','BURBANK','VICTORY','SHERMAN WAY'][leg],420,87,12,'#ebfff6','900',89);
   for(const x of [383,458])rect(x,99,2,19,'#a1abab');
  }
  for(let i=next+1;i>=next;i--){
   const gate=course[i];if(!gate)continue;
   const f=1-(gate.time-time)/2.27;if(f<0)continue;
   const scale=.08+.92*f*f,r=16*scale;
   const [x,y]=point(gate.lane,f*f*.73),[cx]=point(gate.cone,f*f*.73);
   token(x,y,r);cone(cx,y,r);
  }
  if(!done&&next>0&&time-course[next-1].time<.43&&run.flash){
   text(run.flash>0?'+1':'−1',240+100*steer,176,22,run.flash>0?gold:'#ff8583');
  }
  car(240+100*steer,243,-(run.lane-steer)*.12);
  rect(0,0,480,28,shadow);
  text('TOKENS  '+String(score).padStart(2,'0')+'/16',80,15,14,gold);
  text('BALBOA',240,15,15,cyan,'italic 900');
  text(String(Math.ceil(finish-time)).padStart(2,'0')+' SEC',418,15,14,'#fff0d7');
  if(mode!=='running'){
   rect(0,32,480,240,'#17102473');rect(85,81,310,94,'#211832ec');
   rect(85,81,310,3,cyan);rect(85,172,310,3,'#f14475');
   const title=mode==='ready'?'RUSH':mode==='paused'?'PAUSED':score>=goal?'YOU WIN':'FINISH';
   for(const [n,c] of [[4,'#cd375c'],[0,gold]])text(title,240+n,118+n,50,c,'italic 900',274);
   const sub=done?score+' TOKENS   /   '+total:mode==='ready'?'COLLECT 10 GOLD TOKENS':'PRESS RESUME';
   text(sub,240,154,14,cyan);
  }
 }
 return render;
}

export function createBalboaRush($){
 const canvas=$('rush-screen'),button=$('rush-start'),status=$('rush-score');
 const render=scenery(canvas.getContext('2d',{alpha:false}));
 let run,mode='closed',frame=0,last=0;
 function state(value){
  cancelAnimationFrame(frame);mode=value;
  button.textContent={ready:'Start',running:'Pause',paused:'Resume',finished:'Play again'}[mode];
  $('rush-left').disabled=$('rush-right').disabled=mode!=='running';
  status.textContent=mode==='finished'?run.score+' of '+total+' tokens. '+(run.score>=goal?'You win!':'Try for '+goal+'.'):
   mode==='paused'?'Paused with '+run.score+' tokens.':mode==='running'?'Driving north on Balboa.':'Ready to play.';
  render(run,mode);
 }
 function tick(now){
  if(mode!=='running')return;
  // Background tabs and long frame stalls must never skip an entire gate.
  advanceRush(run,Math.min(.083,Math.max(0,(now-last)*.001)));last=now;
  if(run.done){state('finished');return}
  render(run,mode);frame=requestAnimationFrame(tick);
 }
 function steer(step){
  if(mode==='running')run.lane=Math.max(-1,Math.min(1,run.lane+step));
 }
 function pause(){if(mode==='running')state('paused')}
 function key(e){
  if(e.altKey||e.ctrlKey||e.metaKey||mode!=='running')return;
  if(['KeyA','KeyD','ArrowLeft','ArrowRight'].includes(e.code)){
   e.preventDefault();
   if(!e.repeat)steer(['KeyA','ArrowLeft'].includes(e.code)?-1:1);
  }
 }
 $('rush-left').onclick=()=>steer(-1);$('rush-right').onclick=()=>steer(1);
 button.onclick=()=>{
  if(mode==='closed')return;
  if(mode==='running'){pause();return}
  if(mode==='finished')run=rushRun();
  state('running');last=performance.now();frame=requestAnimationFrame(tick);
 };
 return {
  ready(){
   run=rushRun();state('ready');
   $('panel').addEventListener('keydown',key);
   document.addEventListener('visibilitychange',pause);window.addEventListener('blur',pause);
  },
  close(){
   if(mode==='closed')return;
   cancelAnimationFrame(frame);mode='closed';
   $('panel').removeEventListener('keydown',key);
   document.removeEventListener('visibilitychange',pause);window.removeEventListener('blur',pause);
  }
 };
}
