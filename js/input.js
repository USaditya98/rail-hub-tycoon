// ---------- input ----------
let drag=null,pinch=null;const ptrs=new Map();
const rel=e=>{const rc=cv.getBoundingClientRect();return [e.clientX-rc.left,e.clientY-rc.top]};
cv.addEventListener('pointerdown',e=>{ptrs.set(e.pointerId,rel(e));try{cv.setPointerCapture(e.pointerId)}catch(_){}
 if(ptrs.size===2){const [a,b]=[...ptrs.values()];pinch={d:Math.hypot(a[0]-b[0],a[1]-b[1])||1,z:cam.z};drag=null}
 else if(ptrs.size===1){const [x,y]=rel(e);drag={x,y,cx:cam.x,cy:cam.y,moved:false}}});
cv.addEventListener('pointermove',e=>{if(!ptrs.has(e.pointerId))return;ptrs.set(e.pointerId,rel(e));
 if(pinch&&ptrs.size>=2){const [a,b]=[...ptrs.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);zoomAt(pinch.z*d/pinch.d,(a[0]+b[0])/2,(a[1]+b[1])/2);return}
 if(!drag)return;const [x,y]=rel(e),dx=x-drag.x,dy=y-drag.y;if(Math.abs(dy)>7||Math.abs(dx)>7)drag.moved=true;if(drag.moved){cam.x=drag.cx-dx/view.s;cam.y=drag.cy-dy/view.s;clampCam()}});
const pend=e=>{if(drag&&!drag.moved&&ptrs.size===1&&e.type==='pointerup')tap(e);ptrs.delete(e.pointerId);if(ptrs.size<2)pinch=null;if(!ptrs.size)drag=null;else if(ptrs.size===1&&!drag){const [x,y]=[...ptrs.values()][0];drag={x,y,cx:cam.x,cy:cam.y,moved:true}}};
cv.addEventListener('pointerup',pend);cv.addEventListener('pointercancel',pend);
cv.addEventListener('wheel',e=>{e.preventDefault();if(e.ctrlKey||(DESK&&!e.shiftKey)){const [x,y]=rel(e);zoomAt(cam.z*Math.exp(-e.deltaY*.01),x,y)}else{cam.x+=e.deltaX/view.s;cam.y+=e.deltaY/view.s;clampCam()}},{passive:false});
$('zin').addEventListener('click',()=>zoomAt(cam.z*1.25,view.w/2,view.top+view.avail/2));
$('zout').addEventListener('click',()=>zoomAt(cam.z/1.25,view.w/2,view.top+view.avail/2));
$('fold').addEventListener('click',()=>{const p=$('panel'),m=p.classList.toggle('min');$('fold').setAttribute('aria-expanded',!m)});
function tap(e){const rc=cv.getBoundingClientRect(),x=(e.clientX-rc.left-view.ox)/view.s,y=(e.clientY-rc.top-view.oy)/view.s;
 let best=null,bd=16;for(const r of riders)if(r.vip){const dd=Math.hypot(r.x-x,r.y-y);if(dd<bd){bd=dd;best=r}}
 if(best){best.vip=false;best.c=pick(SHIRTS);S.vips++;S.gems++;const c=Math.max(50,incMin()*.5);bonus(c,best.x,best.y-14,'#ffe27a');burst(best.x,best.y);sfx('vip');toast('VIP tip · +'+fmt(c)+' coins, +1 gem');return}
 {const n=litterN();for(let i=0;i<n;i++){const [lx,ly]=LITTER[i];if(Math.hypot(lx-x,ly-y)<10){S.clean=Math.min(100,(S.clean??100)+3);burst(lx,ly);sfx('click');return}}}
 if(bag&&Math.hypot(bag.x-x,bag.y-y)<18){const c=Math.max(30,incMin()/3);S.bags=(S.bags||0)+1;bonus(c,bag.x,bag.y-14);burst(bag.x,bag.y);flyCoins(bag.x,bag.y,5);sfx('bag');toast('Lost bag returned · +'+fmt(c)+' coins');bag=null;return}
 if(foreTap(x,y))return;for(const o of ROOMS.concat(KIOSKS))if(x>=o.x&&x<=o.x+o.w&&y>=o.y&&y<=o.y+o.h+14){if(!S.rooms[o.k]&&S.coins>=o.unlock)unlockRoom(o);else openTab('rooms',o.k);renderPanel();return}
 if(Math.abs(x-LAY.d.x)<46&&y>=LAY.d.y-34&&y<=LAY.d.y+50)return openTab('station','desk');
 if(y>=212&&y<=262&&Math.abs(x-LAY.g)<75)return openTab('station','gate');
 if(y>=10&&y<70&&!S.plat2)return openTab('train','plat2');if(y>=-50&&y<10&&!S.plat3)return openTab('train','plat3');if(y>=-180&&y<-120&&!S.plat4)return openTab('train',S.plat3?'plat4':'plat3');if(y>=-120&&y<-50&&!S.plat3)return openTab('train','plat3');
 if(y<200)return openTab('train','cap');
 if(y>=680&&y<=770)return openTab('station','flow')}

$('rush').addEventListener('click',()=>{const n=Date.now();if(n>=S.rushCd&&incMin()>0){S.rushEnd=n+45e3;S.rushCd=n+225e3;sfx('event');renderHud()}});
let goalT=null;
$('goal').addEventListener('click',()=>{if(goalT)openTab(goalT.t,goalT.id)});
function nextGoal(){const c=[];for(const r of ROOMS)if(!S.rooms[r.k])c.push({n:r.name,cost:r.unlock,t:'rooms',id:r.k});{const P=PLATS.find(P=>!S[P.k]);if(P)c.push({n:P.n,cost:P.cost,t:'train',id:P.k})}for(const r of KIOSKS)if(!S.rooms[r.k])c.push({n:r.name,cost:r.unlock,t:'rooms',id:r.k});for(const tr of allTrains())if(tr.cost&&!S.fleet[tr.k])c.push({n:tr.name+' train',cost:tr.cost,t:'train',id:tr.k});
 c.sort((a,b)=>a.cost-b.cost);if(c[0])return {...c[0],have:S.coins};return {n:'Relocate to '+cityName(S.city+1),cost:goal(),have:S.earned,t:'goals',id:'move'}}

const winS=()=>60/Math.min(60,Math.max(20,simT));
const revMin=()=>{let s=0;for(const l of log)s+=l[1];return s*winS()};
const costMin=k=>{let s=0;for(const l of costLog)if(!k||l[2]===k)s+=l[1];return s*winS()};
const incMin=()=>revMin()-costMin();
const fmtS=n=>(n<0?'−':'')+fmt(Math.abs(n));
const destFor=n=>{const c=S.city%THEMES.length;let d=(n*3+1+c)%THEMES.length;if(d===c)d=(d+1)%THEMES.length;return THEMES[d].name};
const clk=m=>{m=((Math.floor(m)%1440)+1440)%1440;return String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0')};
let TF=1,ARR=5.7,OUTT=4.3;const DWELL=5;
const turnF=()=>Math.max(.6,1-.01*S.lv.freq);
function setTurn(){TF=turnF();ARR=5.7*TF;OUTT=4.3*TF}
const tTime=tr=>'Waits <em>'+(interval()*tr.wait).toFixed(1)+'s</em> · stops '+(tr.dwell*TF).toFixed(1).replace('.0','')+'s'+(tr.wait<1?' · frequent':tr.wait>1.4?' · rare':'');
function timetable(lim){const now=NOW(),f=fleet(),rows=[],fr=[];let n=G.n,pc=0;
 for(const T of TR){const pl=TNUM.get(T);if(!opened(T))continue;
  if(T.st==='away'){if(!T.nx){fr.push({pl,sched:now,dep:now});continue}const ty=T.nx;rows.push({pl,ty,dest:T.dest,sched:T.sched,delay:T.delay,dep:T.dep,chg:T.chgFrom,s:T.dep-(ty.dwell*TF)-ARR-now<1.5?'due':''})}
  else rows.push({pl,ty:T.ty,dest:T.dest,sched:T.sched,delay:T.delay,dep:T.dep,chg:T.curChg,s:T.st==='in'?'a':T.st==='stop'?'b':T.st==='closing'?'c':'d'});
  if(T.q2){const q=T.q2;rows.push({pl,ty:q.nx,dest:q.dest,sched:q.sched,delay:q.delay,dep:q.dep,chg:q.chgFrom,s:''});fr.push({pl,sched:q.sched,dep:Math.max(q.dep,now)})}else fr.push({pl,sched:T.sched,dep:Math.max(T.dep,now),nxt:T.st==='away'})}
 for(let k=0;k<8&&fr.length;k++){fr.sort((a,b)=>a.dep-b.dep);const p=fr[0],ty=f[n%f.length],hw=Math.max(Math.ceil(ARR+(ty.dwell*TF)+OUTT+1.5),Math.round(interval()*ty.wait*period(p.sched).hw)),sched=svcNext(p.sched+hw,pc++),minDep=p.dep+.3+OUTT+ARR+(ty.dwell*TF)+.6,late=sched<minDep?Math.ceil(minDep-sched):0;
  rows.push({pl:p.pl,ty,dest:destFor(n),sched,delay:late,dep:sched+late,s:''});n++;p.sched=sched;p.dep=sched+late}
 for(const c of CANC)rows.push({pl:c.pl,ty:c.ty,dest:c.dest,sched:c.sched,delay:0,dep:c.sched,s:'x',cancel:1});
 return rows.filter(e=>e.ty&&e.sched!=null).sort((a,b)=>a.dep-b.dep).slice(0,lim||6)}
