// ---------- VDU control panel: the main operating screen (schematic interlocking display) ----------
// Full-stage canvas #vdu over the map. Track diagram (mains, loops, platforms, crossovers) laid out piecewise from world x; track sections
// light red when occupied and white when a route is set; home, starter and distant signals show real aspects; train describer labels follow
// every train (approach images, platform trains, departures, freight). Click a home signal: set route (or put to danger / clear); click a
// starter: dispatch the standing train; right-click a starter: hold at platform. Route requests and platform status are listed below.
// Toggle with V or the MAP / PANEL switch; choice kept in localStorage rht-view (desktop defaults to the panel).
const VDU=document.createElement('canvas');VDU.id='vdu';let vduOn=false,VH=[],vduHov=null,vduT=0;
const VSW=document.createElement('div');VSW.id='vduSw';VSW.innerHTML='<button type="button" data-v="panel">PANEL</button><button type="button" data-v="map">MAP</button>';
(()=>{const st=$('stage');if(!st)return;st.appendChild(VDU);st.appendChild(VSW);
 VSW.addEventListener('click',e=>{const b=e.target.closest('button');if(b)vduSet(b.dataset.v==='panel')});
 vduSet(DESK&&localStorage.getItem('rht-view')!=='map')})();
function vduSet(on){vduOn=!!on;VDU.hidden=!vduOn;localStorage.setItem('rht-view',vduOn?'panel':'map');for(const b of VSW.children)b.setAttribute('aria-pressed',(b.dataset.v==='panel')===vduOn);
 document.body.classList.toggle('vduOn',vduOn);try{miniVis()}catch(e){}}
{const _mv=miniVis;miniVis=function(){_mv();if(vduOn)MM.hidden=true}}

const VC={bg:'#070b0e',grid:'#0f171c',trk:'#55636c',occ:'#ff4040',rt:'#e8e8e8',plat:'#1a252c',txt:'#9fb0b8',amb:'#ffd23f',grn:'#39d98a',red:'#ff4040',yel:'#ffca28'};
function vduGeo(W,H){const g=typeof THR==='number'?THR:560,bx=[MXL,IL-g,IL,IR,IR+g,MXR],fx=[.04,.25,.35,.65,.75,.96];
 const X=x=>{x=Math.max(MXL,Math.min(MXR,x));for(let i=0;i<5;i++)if(x<=bx[i+1]){const t=(x-bx[i])/((bx[i+1]-bx[i])||1);return (fx[i]+t*(fx[i+1]-fx[i]))*W}return fx[5]*W};
 const top=176,h=Math.min(290,H*.4),R={D:top+h*.12,C:top+h*.38,B:top+h*.62,A:top+h*.88};return {X,R,g,top,h}}
const rowOf=T=>T===TA?'A':T===TB?'B':T===TC?'C':'D';
const tno=T=>{try{const s=typeof svcOf==='function'?svcOf(T):null;const ty=T.ty||T.nx;return s?s.no:(ty&&T.sched!=null?trainNo(ty,T.sched):'')}catch(e){return ''}};
function vduOcc(){// occupied extents per row: [x0,x1,label,T,kind]
 const o={A:[],B:[],C:[],D:[]};
 for(const T of TR){const ty=T.ty||T.nx;if(!ty)continue;const L=typeof tlen==='function'?tlen(ty):300;
  if(T.st!=='away')o[rowOf(T)].push([T.x,T.x+L,tno(T),T,'p']);
  else if(T.gx==null&&T.awaitRoute){const hx=T.p1e&&T.dir>0&&typeof P1W!=='undefined'?P1W[0]-30:homeX(T.dir),r=T.dir>0?'C':'B';o[r].push([T.dir>0?hx-L:hx,T.dir>0?hx:hx+L,tno(T),T,'a'])}
  else if(T.gx!=null){const r=T.dir>0?'C':'B';o[r].push([T.dir>0?T.gx-L:T.gx,T.dir>0?T.gx:T.gx+L,tno(T),T,'a'])}
  if(T.frt){const f=T.frt,n=((f.cols||[]).length||f.n||8),Lf=104+n*70,r=T.y0<0?'C':'B';o[r].push([T.dir>0?f.x-Lf:f.x,T.dir>0?f.x:f.x+Lf,f.exp?'EXP':'GDS',T,'f'])}}
 try{for(const d of DEPG){const L=d.ty&&typeof tlen==='function'?tlen(d.ty):300,r=d.dir>0?'C':'B';o[r].push([d.x,d.x+L,d.ty&&d.sched!=null?trainNo(d.ty,d.sched):'',null,'d'])}}catch(e){}
 return o}
function vduDraw(){if(!vduOn)return;const t=performance.now();if(t-vduT<66)return;vduT=t;const st=$('stage'),dpr=Math.min(2,devicePixelRatio||1),W=st.clientWidth,H=st.clientHeight;
 if(VDU.width!==Math.round(W*dpr)||VDU.height!==Math.round(H*dpr)){VDU.width=Math.round(W*dpr);VDU.height=Math.round(H*dpr)}
 const c=VDU.getContext('2d');c.setTransform(dpr,0,0,dpr,0,0);VH=[];const G=vduGeo(W,H),X=G.X,R=G.R,blink=Math.floor(t/400)%2;
 c.fillStyle='#090d10';c.fillRect(0,0,W,H);
 const F=(s,w)=>c.font=(w||500)+' '+s+'px Inter,system-ui,"Segoe UI",Roboto,sans-serif',M=(s,w)=>c.font=(w||500)+' '+s+'px ui-monospace,SFMono-Regular,Menlo,Consolas,monospace',T2=(s,x,y,col,al)=>{c.fillStyle=col;c.textAlign=al||'left';c.fillText(s,x,y)};
 const card=(x,y,w,h,title)=>{c.fillStyle='#0d1418';c.strokeStyle='#1f2b32';c.lineWidth=1;c.beginPath();c.roundRect(x+.5,y+.5,w,h,8);c.fill();c.stroke();if(title){F(10.5,600);c.letterSpacing='1.2px';T2(title.toUpperCase(),x+14,y+20,'#6b7d86');c.letterSpacing='0px'}};
 F(17,600);T2(cityName(S.city)+' Junction'+(typeof STCODE!=='undefined'&&STCODE[cityName(S.city)]?' ('+STCODE[cityName(S.city)]+')':''),18,30,'#e8eef1');
 F(11.5,500);T2('Route setting · '+(S.interlock?'Interlocked':'Manual route setting')+(S.autoPlat?' · Auto platforming':'')+' · '+['Relaxed','Standard','Realistic'][CSET('diff')],18,48,S.interlock?VC.grn:VC.amb);
 M(24,600);T2(hm(((NOW()%1440)+1440)%1440),W-18,32,'#e8eef1','right');F(11);T2(dateOf(NOW()).toLocaleDateString('en-GB',{weekday:'short',day:'2-digit',month:'short'}),W-18,48,VC.txt,'right');
 // KPI tiles
 {let k={n:0,ot:0,dsum:0};try{k=KPI()}catch(e){}const atP=TR.filter(T=>T.st==='stop'||T.st==='closing').length,wt=TR.filter(T=>T.awaitRoute).length;let nx='—';try{const u=(ttUpcoming(NOW(),1)||[])[0];if(u){const m=Math.round(u.dep-(u.ty?u.ty.dwell:8)-NOW()%1440);nx=(m<0?m+1440:m)+' min'}}catch(e){}
  const tiles=[['On time today',k.n?Math.round(k.ot/k.n*100)+'%':'—',k.n+' departures',k.n&&k.ot/k.n<.8?VC.red:VC.grn],['At platforms',String(atP),'trains standing','#e8eef1'],['Waiting for route',String(wt),S.interlock?'automatic':'needs you',wt?VC.amb:'#e8eef1'],['Next arrival',nx,'scheduled','#e8eef1'],['Delay today',(k.dsum||0)+' min','all departures',(k.dsum||0)>20?VC.red:'#e8eef1']];
  const tw=(W-36-8*(tiles.length-1))/tiles.length;tiles.forEach(([l,v,sb,col],i)=>{const x=18+i*(tw+8),y=64;card(x,y,tw,60);F(10,600);c.letterSpacing='1px';T2(l.toUpperCase(),x+12,y+18,'#6b7d86');c.letterSpacing='0px';F(20,600);T2(v,x+12,y+44,col);F(10.5);T2(sb,x+tw-12,y+44,'#6b7d86','right')})}
 card(14,G.top-40,W-28,G.h+74,'Track diagram');
 // platforms
 c.fillStyle=VC.plat;const pIL=X(IL),pIR=X(IR);c.fillRect(pIL,R.D+7,pIR-pIL,R.C-R.D-14);c.fillRect(pIL,R.B+7,pIR-pIL,R.A-R.B-14);
 F(10,700);c.fillStyle='#78909c';c.textAlign='left';
 for(const [r,n,T] of [['D','P4',TD],['C','P3',TC],['B','P2',TB],['A','P1',TA]]){const y=r==='D'?R.D+18:r==='C'?R.C-10:r==='B'?R.B+18:R.A-10;T2(n+(opened(T)?'':' · NOT IN USE'),pIL+6,y,opened(T)?'#90a4ae':'#4b5a63')}
 // tracks: sections per row
 const occ=vduOcc(),secs=[[MXL,IL-G.g],[IL-G.g,IL],[IL,IR],[IR,IR+G.g],[IR+G.g,MXR]];
 const rtSet=(row,side)=>TR.some(T=>T.st==='in'&&!(T.hold>0)&&rowOf(T)===row);
 const segCol=(row,a,b,mainRow)=>{const hit=(occ[row]||[]).concat(mainRow?occ[mainRow]||[]:[]).some(o=>o[1]>a&&o[0]<b);return hit?VC.occ:VC.trk};
 c.lineCap='round';
 const line=(x0,y0,x1,y1,col,w)=>{c.strokeStyle=col;c.lineWidth=w||4;c.beginPath();c.moveTo(x0,y0);c.lineTo(x1,y1);c.stroke()};
 for(const row of ['C','B'])for(const [a,b] of secs){const y=R[row];let col=segCol(row,a,b);if(col===VC.trk&&a>=IL-G.g&&b<=IR+G.g&&rtSet(row))col=VC.rt;line(X(a)+3,y,X(b)-3,y,col)}
 for(const [row,main,T] of [['D','C',TD],['A','B',TA]]){const on=opened(T),dim='#2b363d';const y=R[row],ym=R[main];
  const col=(a,b)=>!on?dim:(occ[row].some(o=>o[1]>a&&o[0]<b)?VC.occ:(rtSet(row)?VC.rt:VC.trk));
  line(X(IL-G.g)+3,ym,X(IL)-3,y,col(IL-G.g,IL));line(X(IL)+3,y,X(IR)-3,y,col(IL,IR));line(X(IR)+3,y,X(IR+G.g)-3,ym,col(IR,IR+G.g))}
 try{if(typeof P1W!=='undefined'){line(X(P1W[0]),R.C,X(P1W[1]),R.B,TA.p1e&&TA.st==='in'?VC.rt:'#3a474f',3)}if(typeof P1E!=='undefined'){line(X(P1E[0]),R.B,X(P1E[1]),R.C,'#3a474f',3)}}catch(e){}
 // section joints
 c.fillStyle=VC.bg;for(const row of ['A','B','C','D'])for(const [a] of secs.slice(1)){c.fillRect(X(a)-1.5,R[row]-4,3,8)}
 F(9);T2('DN MAIN  →  towards '+((cityRoutes&&cityRoutes().far||[])[0]||'east').toUpperCase(),X(MXR)-4,R.C-10,'#56656e','right');T2('←  UP MAIN  towards '+((cityRoutes&&cityRoutes().loc||[])[0]||'west').toUpperCase(),X(MXL)+4,R.B+18,'#56656e');
 // signals
 const sig=(x,y,asp,lab,up,fn,tip)=>{const yy=y+(up?-14:14);c.strokeStyle='#90a4ae';c.lineWidth=1.5;c.beginPath();c.moveTo(x,y+(up?-5:5));c.lineTo(x,yy);c.stroke();
  const col=asp==='grn'?VC.grn:asp==='yel'?VC.yel:asp==='off'?'#3a474f':VC.red;c.fillStyle='#0b1114';c.beginPath();c.arc(x,yy+(up?-6:6),6.5,0,7);c.fill();c.fillStyle=col;c.beginPath();c.arc(x,yy+(up?-6:6),4.6,0,7);c.fill();
  F(9,700);T2(lab,x,yy+(up?-16:22),'#90a4ae','center');if(fn)VH.push({x:x-11,y:yy+(up?-14:-2),w:22,h:18,fn,tip})};
 const homeOf=T=>T.p1e&&T.dir>0&&typeof P1W!=='undefined'?P1W[0]-30:homeX(T.dir);
 let hi={'1':0,'-1':0};
 for(const T of [TD,TC,TB,TA]){if(!opened(T))continue;const d=T.dir,main=d>0?'C':'B',k=String(d),off=(hi[k]++)*16,hx=X(homeOf(T))+(d>0?-off:off);
  const asp=sigFailed(T)&&blink?'yel':(T.st==='in'&&!(T.hold>0)&&!T.xov)?'grn':'red';const p=TNUM.get(T);
  sig(hx,R[main],asp,'H'+p,main==='C',(e)=>{if(T.awaitRoute)clearRoute(T);else{T.sigHold=T.sigHold?0:1;toast('Home signal P'+p+(T.sigHold?' put to danger':' cleared'))}},
   T.awaitRoute?'Set route: '+tno(T)+' into P'+p:(T.sigHold?'Clear home signal P'+p:'Put home signal P'+p+' to danger'));
  if(T.awaitRoute&&blink){c.strokeStyle=VC.amb;c.lineWidth=2;c.strokeRect(hx-13,R[main]+(main==='C'?-40:10),26,30)}
  // starter at the exit end
  const sx=X(d>0?IR:IL)+(d>0?-8:8),row=rowOf(T),sa=(T.st==='out'||T.st==='closing')?'grn':'red';
  sig(sx,R[row],sa,'S'+p,row==='D'||row==='C'?true:false,(e)=>{if(e&&e.button===2){T.platHold=T.platHold?0:1;toast('P'+p+(T.platHold?' held at platform':' released'));return}
   if(T.st==='stop'){T.dep=NOW()+.6;T.delay=Math.max(0,Math.ceil(T.dep-T.sched));toast('Starter P'+p+' off: '+tno(T)+' right away')}else toast('No train ready on P'+p)},
   T.st==='stop'?'Dispatch '+tno(T)+' (right-click: hold)':'Starter P'+p+' (right-click: hold)')}
 for(const [d,row] of [[1,'C'],[-1,'B']]){const busy=TR.some(U=>opened(U)&&U.dir===d&&U.st==='in'&&!(U.hold>0)&&!U.xov);sig(X(distX(d)),R[row],busy?'grn':'yel','D',row==='C',null)}
 // train describer
 M(11,700);for(const row of ['A','B','C','D'])for(const o of occ[row]){const [a,b,lab,T,kind]=o;if(!lab)continue;const cx=Math.max(30,Math.min(W-30,X((a+b)/2))),y=R[row]+(row==='D'||row==='C'?-26:12);
  const late=T&&T.delay>5,wait=T&&T.awaitRoute;c.fillStyle='#000';c.fillRect(cx-26,y,52,15);c.strokeStyle=wait&&blink?VC.amb:'#2f404a';c.lineWidth=1;c.strokeRect(cx-26,y,52,15);
  T2(lab,cx,y+11,kind==='f'?'#b0bec5':late?VC.red:kind==='d'?'#78909c':VC.amb,'center')}
 // lower boards: route requests and platform status
 const y0=G.top+G.h+80;card(14,y0-28,W*.34-20,H-y0-20,'Route requests');card(W*.36-10,y0-28,W*.36,H-y0-20,'Platforms');card(W*.72-8,y0-28,W*.28-6,H-y0-20,'Next arrivals');
 const req=TR.filter(T=>T.awaitRoute);F(12,600);
 if(!req.length)T2(S.interlock?'Interlocking sets routes automatically':'No trains waiting',18,y0+22,'#56656e');
 req.forEach((T,i)=>{const y=y0+18+i*30;c.fillStyle='#10181d';c.fillRect(18,y,W*.33-30,24);c.strokeStyle=blink?VC.amb:'#2f404a';c.strokeRect(18,y,W*.33-30,24);
  T2(tno(T)+'  '+((T.ty||T.nx||{}).name||'')+'  → P'+TNUM.get(T),26,y+16,'#e8eef1');const bx=18+W*.33-30-86;c.fillStyle='#ffd23f';c.fillRect(bx,y+3,80,18);F(10,700);T2('SET ROUTE',bx+40,y+15.5,'#11181d','center');F(12,600);
  VH.push({x:bx,y:y+3,w:80,h:18,fn:()=>clearRoute(T),tip:'Set route for '+tno(T)})});
 const pl=[TA,TB,TC,TD].filter(opened);pl.forEach((T,i)=>{const y=y0+18+i*30,x=W*.36,w=W*.34;c.fillStyle='#10181d';c.fillRect(x,y,w,24);c.strokeStyle='#22303a';c.strokeRect(x,y,w,24);
  const s=T.st==='stop'?'AT PF · dep '+hm(((Math.round(T.dep)%1440)+1440)%1440):T.st==='in'?'ARRIVING':T.st==='closing'?'DOORS CLOSING':T.st==='out'?'DEPARTING':'clear',lab=T.st==='away'?'':tno(T);
  F(12,700);T2('P'+TNUM.get(T),x+8,y+16,'#cfd8dc');F(12,500);T2(lab+'  '+s+(T.st!=='away'&&T.delay?'  +'+T.delay:''),x+40,y+16,T.st==='away'?'#56656e':T.delay>5?VC.red:'#e8eef1');
  if(T.st==='stop'){const B=[['DISPATCH','#1e88e5',()=>{T.dep=NOW()+.6;T.delay=Math.max(0,Math.ceil(T.dep-T.sched));toast('Right away: '+tno(T))}],[T.platHold?'RELEASE':'HOLD','#24343e',()=>{T.platHold=T.platHold?0:1}]];
   B.forEach(([l,col,fn],j)=>{const xx=x+w-150+j*76;c.fillStyle=col;c.fillRect(xx,y+3,70,18);F(10,700);T2(l,xx+35,y+15.5,'#fff','center');VH.push({x:xx,y:y+3,w:70,h:18,fn,tip:l+' '+tno(T)})})}});
 let up=[];try{up=ttUpcoming(NOW(),6)||[]}catch(e){}F(12,500);
 up.slice(0,6).forEach((r,i)=>{const y=y0+18+i*30,x=W*.72,w=W*.26,ty=r.ty||{},no=ty.k&&r.sched!=null?trainNo(ty,r.sched):'',tm=hm(((Math.round(r.dep??r.sched)%1440)+1440)%1440);
  c.fillStyle='#10181d';c.fillRect(x,y,w,24);c.strokeStyle='#22303a';c.strokeRect(x,y,w,24);F(12,700);T2(tm,x+8,y+16,VC.amb);F(12,500);T2(no,x+56,y+16,'#e8eef1');
  T2(((ty.name||'')+' → '+(r.dest||'')).slice(0,22),x+108,y+16,'#9fb0b8');T2('P'+r.pl+(r.delay?'  +'+r.delay:''),x+w-8,y+16,r.delay>5?VC.red:'#90a4ae','right')});
 F(10);T2('Click a home signal to set the route · click a starter to dispatch · right-click a starter to hold · V switches to the station view',18,H-14,'#56656e');
 if(vduHov){const h=vduHov;F(11,600);const w=c.measureText(h.tip).width+16;let x=h.x+h.w+6,y=h.y-4;if(x+w>W)x=h.x-w-6;c.fillStyle='rgba(17,24,29,.96)';c.fillRect(x,y,w,20);c.strokeStyle='#2f404a';c.strokeRect(x,y,w,20);T2(h.tip,x+8,y+14,'#e8eef1')}}
(function vloop(){try{vduDraw()}catch(e){}requestAnimationFrame(vloop)})();
const vHit=e=>{const r=VDU.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;return VH.find(h=>x>=h.x&&x<=h.x+h.w&&y>=h.y&&y<=h.y+h.h)};
VDU.addEventListener('pointerdown',e=>{const h=vHit(e);if(h){e.preventDefault();try{audioInit();sfx('click')}catch(_){}h.fn(e);vduT=0}});
VDU.addEventListener('contextmenu',e=>{e.preventDefault()});
VDU.addEventListener('pointermove',e=>{const h=vHit(e);vduHov=h||null;VDU.style.cursor=h?'pointer':'default'});
addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey||(e.target.closest&&e.target.closest('input,textarea,select'))||!$('settings').hidden||(typeof startOn!=='undefined'&&startOn))return;if(e.key==='v'||e.key==='V')vduSet(!vduOn)});
CKEYS.splice(1,0,['V','Panel / station view']);
{const _cl=cmdList;cmdList=function(){const L=_cl();L.unshift(['Route setting panel','View',()=>vduSet(true)],['Station view (map)','View',()=>vduSet(false)]);return L}}
