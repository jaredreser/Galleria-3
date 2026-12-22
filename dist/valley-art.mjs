import * as T from './vendor/three.module.min.js';
import {paintCanvas} from './mobile-graphics.mjs';

// A single small texture holds the original shop signs, street blades and
// stylized glazing. All lettering is painted locally, including on mobile.
export function createValleyArt(){
 const tw=2048,th=2048,w=256,h=64,cache=new Map(),tiles=[],rows=[];
 let cells=0;
 function tile(key,draw,width=w,half=false){
  if(cache.has(key))return cache.get(key);
  // Each 64px shelf has two lanes. Long single lines of type can share
  // the shelf at full horizontal resolution. Artwork, glazing and
  // multi-line signs keep the full height, including across band seams.
  if(!Number.isInteger(width)||width<9||width>w)throw Error('Invalid Valley sign width');
  const start=half?Math.min:Math.max;
  // A pair of labels can leave slightly different end points. A full
  // tile starts past both ends, wasting at most one narrow gutter.
  let row=rows.findIndex(([a,b])=>(half||Math.abs(a-b)<=16)&&start(a,b)+width<=tw);
  if(row<0){row=rows.length;rows.push([0,0])}
  const lanes=rows[row],lane=half&&lanes[1]<lanes[0]?1:0;
  const x=start(...lanes),y=row*h+lane*h/2,scale=half ? .5 : 1;
  if((row+1)*h>th)throw Error('Valley sign sheet full at '+key);
  lanes[lane]=x+width;
  if(!half)lanes[1]=x+width;
  cells=Math.max(cells,(tw/w)*row+Math.ceil((x+width)/w));
  const uv=[(x+4)/tw,1-(y+(h-4)*scale)/th,(x+width-4)/tw,1-(y+4*scale)/th];
  cache.set(key,uv);tiles.push({x,y,width,scale,draw});return uv;
 }
 const blank=tile('white',g=>{g.fillStyle='#fff';g.fillRect(0,0,w,h)},24);
 blank[0]=blank[2]=12/tw;blank[1]=blank[3]=1-.5*h/th;
 // Contact pools add depth in Performance mode without shadow-map draws.
 const shade=tile('shade',g=>{
  g.clearRect(0,0,w,h);g.translate(128,32);g.scale(4,1);
  const radial=g.createRadialGradient(0,0,0,0,0,27);
  radial.addColorStop(0,'rgba(22,31,35,.4)');radial.addColorStop(.58,'rgba(23,31,35,.26)');
  radial.addColorStop(1,'rgba(16,29,39,0)');g.fillStyle=radial;g.fillRect(-32,-32,64,64);
 },112);
 const contact=tile('contact',g=>{
  g.clearRect(0,0,w,h);g.fillStyle='rgba(20,27,35,.052)';
  for(let i=0;i<10;i++)g.fillRect(4+i*2.1,5+i,248-4.2*i,54-i*2);
 },96);
 function sign(label,bg='#183951',fg='#fff9da',style='bold'){
  // Keep full-width custom artwork and pack single lines in paired lanes. Size
  // shorter signs by their longest line to leave room for other facades.
  const rows=String(label).split('|'),letters=Math.max(...rows.map(row=>row.length));
  // Size the texture by ink, without changing the type or proportions
  // on the actual buildings. Narrow glyphs need fewer horizontal texels.
  const pixels=row=>10*row.length-5*(row.match(/ /g)||[]).length-4*(row.match(/[iIl1.,’]/g)||[]).length;
  const width=style==='letter'?62:Math.min(letters<=12?128:w,Math.max(58,12+Math.max(...rows.map(pixels))));
  return tile([label,bg,fg,style].join('|'),g=>{
   g.fillStyle=bg;g.fillRect(0,0,w,h);
   const street=style==='street',script=style==='script',cinema=style==='cinema',framed=style==='frame'||street;
   if(framed){g.lineWidth=1.7;g.strokeStyle=fg;g.strokeRect(8,8,w-16,h-16)}
   if(cinema){
    g.fillStyle='#231b252b';
    for(let i=5;i<62;i+=7)g.fillRect(3,i,250,1);
   }
   for(let i=0;i<rows.length;i++){
    const size=(rows.length>1?24:street?34:script?42:39);
    g.font=(script?'italic 700 ':style==='thin'?'500 ':'900 ')+size+'px '+(script||style==='serif'?'Georgia,serif':'Arial,sans-serif');
    g.textAlign='center';g.textBaseline='middle';
    g.save();g.translate(w/2,h/2+(i-(rows.length-1)/2)*25+1.5);
    const width=g.measureText(rows[i]).width;
    g.scale(Math.min(style==='letter'?4.2:1.34,(street?222:229)/Math.max(1,width)),1);
    if(script||style==='shadow'){
     g.fillStyle='#20152577';g.fillText(rows[i],2,2);
    }
    g.fillStyle=fg;g.fillText(rows[i],0,0);g.restore();
   }
  },width,rows.length===1&&letters>=11&&(style==='bold'||style==='serif'));
 }
 function pane(type='store',rows=1,count=8){
  // Reuse the same painted row for different window counts. Each row
  // starts on a pane boundary. Keep close-up doors at full width.
  const cols=type==='door'&&count<=3?count:
   Math.max(count,type==='condo'||type==='office'&&rows>2?12:
    type==='bay'||type==='shop'||type==='cafe'&&rows>1?6:16);
  const uv=windowStrip(type,rows,cols);
  return count===cols?uv:[uv[0],uv[1],uv[0]+(uv[2]-uv[0])*count/cols,uv[3]];
 }
 function windowStrip(type,rows,cols){
  return tile('pane-'+type+rows+'-'+cols,g=>{
   const shop=type==='store'||type==='cafe',a=type==='condo',door=type==='door',bay=type==='bay';
   g.fillStyle=a?'#f5ebd6':bay?'#dfdaca':'#1b343e';g.fillRect(0,0,w,h);
   const dx=248/cols,dy=56/rows;
   for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){
    const x=4+i*dx,y=4+j*dy,alt=(i*17+j*11)%7;
    if(bay){
     g.fillStyle='#999687';g.fillRect(x,y,2,dy);
     for(let k=5;k<dy;k+=8)g.fillRect(x,y+k,dx,1);
     g.fillStyle='#36555f';g.fillRect(x+6,y+dy*.27,dx-10,dy*.15);
     continue;
    }
    const grad=g.createLinearGradient(x,y,x+dx*.13,y+dy);
    grad.addColorStop(0,shop?'#214154':'#315462');
    grad.addColorStop(.37,alt%3?'#668894':'#85a3a8');
    grad.addColorStop(.49,'#879f9c');
    grad.addColorStop(.51,shop?'#41616a':'#3f6068');
    grad.addColorStop(1,shop?'#172638':'#243c4d');
    const mx=a?dx*.19:1.5,my=a?dy*.17:1;
    g.fillStyle=alt===1&&!door&&!shop?'#c2b499':grad;g.fillRect(x+mx,y+my,dx-2*mx,dy-2*my);
    g.fillStyle='#14252e68';g.fillRect(x+mx,y+my,dx-2*mx,dy*.13);
    g.fillStyle='#fff7dc5e';g.fillRect(x+dx*.5,y+my,1.1,dy-2*my);
    if(a&&alt%2)for(let l=0;l<6;l++)g.fillRect(x+mx,y+my+l*dy*.077,dx-2*mx,1);
    if(shop){
     g.fillStyle='#f2db9f';g.fillRect(x+dx*.18,y+5,dx*.62,1.2);
     for(let k=0;k<3;k++){
      g.fillStyle=['#d36f45','#a38654','#ecdfbe','#8bafab','#eba05f'][(i*3+k)%5];
      g.fillRect(x+dx*(.15+.25*k),y+dy*.67+(alt%3)*2,dx*.19,dy*.13);
     }
     g.fillStyle=type==='cafe'?'#c98359':'#7d8c86';g.fillRect(x+1,y+dy*.85,dx-2,1.8);
    }
    if(door){
     g.fillStyle='#dfceaa';g.fillRect(x+(i?dx*.12:dx*.84),y+dy*.42,3,dy*.26);
     g.fillStyle='#879697';g.fillRect(x,y+dy-4,dx,3);
    }
   }
   if(bay)return;
   g.save();g.beginPath();g.moveTo(0,4);g.lineTo(120,4);g.lineTo(42,60);g.lineTo(0,60);g.closePath();g.fillStyle='#d9fdff18';g.fill();g.restore();
  // Leave the full sign resolution for lettering. Repeated windows need
 // just 12 horizontal pixels per pane, with at least 104 for close-up doors.
 },Math.min(w,Math.max(104,12*cols+8)));
 }
 function paint(g){
  for(const t of tiles){
   g.save();g.translate(t.x,t.y);g.scale(t.width/w,t.scale);g.beginPath();g.rect(0,0,w,h);g.clip();t.draw(g);g.restore();
  }
 }
 return {blank,sign,pane,tile,shade,contact,finish(){
  const map=new T.CanvasTexture(paintCanvas(tw,th,paint));
  map.userData.driveOrder=1;
  map.name='Valley street lettering and windows';map.colorSpace=T.SRGBColorSpace;
  map.anisotropy=4;
  return {map,tileCount:cells,restore(){
   const c=map.image,g=c.getContext('2d');g.save();g.setTransform(c.width/tw,0,0,c.height/th,0,0);paint(g);g.restore();map.needsUpdate=true;
  }};
 }};
}
