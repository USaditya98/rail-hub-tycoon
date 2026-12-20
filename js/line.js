// ---------- long line: extended map, approach/departure along the line, home + distant signals ----------
// Timetable timing is unchanged: trains become real (st 'in') at the home signal; before that an approach image runs
// along the line (T.gx), and after leaving a departure image (DEPG) runs out to the end of the map.
let LINE=1500,MXL=-1600,MXR=2000,LHOME=680,DIST=1150;const APPW=1.3;
const DEPG=[],GAP=40;
const homeX=d=>d<0?W0+LHOME-10:-LHOME+10,distX=d=>d<0?W0+DIST:-DIST;
function lineTick(dt){const now=NOW();
 for(const T of TR){if(!opened(T)||T.st!=='away'||!T.nx||T.frt||T.xov){T.gx=null;continue}const d=T.dir,L=tlen(T.nx),F=d<0?W0+LINE+60:-L-LINE-60,tE=T.dep-T.nx.dwell*TF-ARR;
  if(T.gx==null){if(now<tE-APPW)continue;T.gx=F}T.gd=d}
 // keep spacing on each main line: approach images queue behind trains (and images) ahead of them
 for(const d of [-1,1]){const ahead=[];for(const U of TR){if(!opened(U)||U.dir!==d)continue;if(U.st==='in'&&U.ty)ahead.push({x:U.x,L:tlen(U.ty)});if(U.frt)ahead.push({x:U.frt.x,L:U.frt.len})}
  const gs=TR.filter(T=>T.gx!=null&&T.dir===d&&T.nx).sort((a,b)=>d<0?a.gx-b.gx:b.gx-a.gx);
  for(const T of gs){const L=tlen(T.nx),E=d<0?W0+LHOME:-L-LHOME,F=d<0?W0+LINE+60:-L-LINE-60,v=Math.abs(E-F)/APPW*dt;let lim=E;
   for(const o of ahead){if(d<0){if(o.x<=T.gx+1)lim=Math.max(lim,o.x+o.L+GAP)}else{if(o.x>=T.gx-1)lim=Math.min(lim,o.x-GAP-L)}}
   T.gx=d<0?Math.max(lim,T.gx-v):Math.min(lim,T.gx+v);ahead.push({x:T.gx,L})}}
 for(let i=DEPG.length-1;i>=0;i--){const g=DEPG[i];g.v=Math.min(700,g.v+dt*45/(TF*TF));g.x+=g.dir*g.v*dt;if(g.dir<0?g.x<-tlen(g.ty)-LINE-80:g.x>W0+LINE+80)DEPG.splice(i,1)}}
function lineDepart(T){if(T.ty)DEPG.push({T,ty:T.ty,x:T.x,v:Math.max(T.v||0,40),dir:T.dir,y0:T.y0,yo:T.yo||0,p1e:T.p1e,sched:T.sched})}
{const _dt=drawTrain;drawTrain=function(T){
  if(T.st==='away'&&T.gx!=null&&T.nx){const d=T.gd||T.dir;_dt({st:'in',ty:T.nx,x:T.gx,y0:T.y0,yo:T.xov?T.xdy:0,p1e:T.p1e,dir:d,door:0,boarded:0,sched:T.sched});if(T.awaitRoute)tapBubble(T,d)}
  for(const g of DEPG)if(g.T===T)_dt({st:'out',ty:g.ty,x:g.x,y0:g.y0,yo:g.yo||0,p1e:g.p1e,dir:g.dir,door:0,boarded:0,sched:g.sched});_dt(T)}}
function sigHead(x,y,a,lab){box(x-1,y+6,2,10,1,'#455a64');box(x-4,y-9,8,16,2,'#1b1b1b');circ(x,y-5,2.3,a==='red'?'#ff3b30':'#3a1010');circ(x,y,2.3,a==='yellow'?'#ffca28':'#3a3010');circ(x,y+5,2.3,a==='green'?'#39d98a':'#103a10');if(lab)txt(lab,x+6,y-4,6,'#e8f1f4','left',700)}
function lineSignals(){const busy=d=>TR.some(U=>opened(U)&&U.dir===d&&U.st==='in'&&!(U.hold>0)&&!U.xov);
 for(const T of TR){if(!opened(T))continue;const d=T.dir,y=sigLineY(T)-2,off=(T===TA||T===TD)?(d<0?16:-16):0,clear=T.st==='in'&&!(T.hold>0)&&!T.xov&&!sigFailed(T),home=sigFailed(T)&&Math.floor(simT*2)%2?'yellow':clear?'green':'red';sigHead(T.p1e&&d>0?P1W[0]-30:homeX(d)+off,y,home,'H'+TNUM.get(T))}
 for(const T of [TB,TC]){if(!opened(T)&&!(T===TC&&opened(TD)))continue;const d=T.dir;sigHead(distX(d),T.y0-2,busy(d)?'green':'yellow','D')}
 for(const s of [-1,1])for(let k=1;k<=5;k++){const x=s<0?IL-k*250:IR+k*250;box(x-6,74,12,8,1.5,'#f5f5f5','#90a4ae',.8);txt(k*.5+'',x,80.5,5.5,'#37474f','center',700)}}
// scenery along the long line
for(const side of [-1,1])for(let x=side<0?-340:740;side<0?x>-1500:x<1900;x+=side*58)for(let y=240;y<690;y+=74)if(((x*7+y*3)>>>0)%5<3)OUT.push([x+((y*13)%20),y+((x*3)%26),.85+((x+y)%3)*.12]);

// where a train held in 'in' state waits: at the home signal, or behind the train ahead on the same main
function holdX(T){const L=tlen(T.ty),d=T.dir;let lim=d<0?W0+LHOME:-L-LHOME;for(const U of TR){if(U===T||!opened(U)||U.dir!==d||U.st!=='in'||!U.ty)continue;if(d<0&&U.x<T.x)lim=Math.max(lim,U.x+tlen(U.ty)+GAP);if(d>0&&U.x>T.x)lim=Math.min(lim,U.x-GAP-L)}return lim}
const mainClear=d=>!TR.some(U=>opened(U)&&U.dir===d&&(U.gx!=null||(U.st==='in'&&(d<0?U.x>IR:U.x+tlen(U.ty)<IL))||U.frt));

// pulsing hint over a train waiting for the player to clear its route
function tapBubble(T,d){const L=tlen(T.nx),fx=d<0?T.gx:T.gx+L,y=T.y0+trkOff(T,fx)-14,a=.75+.25*Math.sin(simT*6),lab='Tap to let in · P'+TNUM.get(T),w=lab.length*4.6+16;
 ctx.globalAlpha=a;box(fx-w/2,y-12,w,16,8,'#e53935','#fff',1.2);ctx.beginPath();ctx.moveTo(fx-4,y+4);ctx.lineTo(fx+4,y+4);ctx.lineTo(fx,y+9);ctx.fillStyle='#e53935';ctx.fill();txt(lab,fx,y-1,8,'#fff','center',700);ctx.globalAlpha=1}
