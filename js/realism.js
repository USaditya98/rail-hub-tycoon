// ---------- Railway realism: non-stop expresses, connections, coach position boards, platform tickets ----------
// 1) Non-stop express EXW: announced 5–8 min ahead on a main platform (P2/P3, else P1); passes only when that platform track is
//    free (T away, mainClear) and, before Interlocking, after the player taps "Clear main line" (#expBar). Every minute it is held
//    costs a fine + mood; held 20 min it is diverted (big fine). Runs as T.frt with f.exp (drawn as a passenger rake).
// 2) Connections: for a booked departure B, a train A due to arrive 6–25 min earlier on another platform becomes a planned connection
//    (B.cx). A docks before B leaves → made (fare bonus); B leaves first → missed (mood, refund). Hold B in the signal box to wait.
// 3) Coach position boards: LED boards on the platform edge show where each coach stops for the train arriving or standing.
//    coachCode(y,i,NC) gives proper compositions (GEN, S1…, B1…, A1, SLR) and is used by the train's own labels too.
// 4) Platform tickets S.ptk {p: price index}: visitors seeing off / receiving buy one at each departure; higher price = fewer visitors
//    (less crowding, mood) but more per ticket. Card in the Station tab.
const EXPS=[['12951','Mumbai Rajdhani','#8b1a1a','#f1e2c0'],['22691','Bengaluru Rajdhani','#8b1a1a','#f1e2c0'],['12007','Mysuru Shatabdi','#2b4c9b','#e7eef8'],
 ['20661','Vande Bharat','#f3f5f8','#1f5fbf'],['12245','Howrah Duronto','#e6b422','#2e7d32'],['12649','Sampark Kranti','#c0392b','#f6d365'],['12627','Karnataka Express','#2e5aa8','#dfe8f5']];
let EXW=null,LASTEXP=-999;
const expMain=()=>[TB,TC].filter(T=>opened(T))[Math.random()<.5?0:1]||[TB,TC].find(T=>opened(T))||TA;
function expWarn(now){const T=expMain();if(!T||!opened(T))return;const e=EXPS[Math.floor(Math.random()*EXPS.length)],p=TNUM.get(T);
 EXW={T,e,at:now+5+Math.random()*3,clr:!!S.interlock,held:0};
 pushAnn(null,'Non-stop · Platform '+p,`${e[0]} ${e[1]} will pass through platform ${p} at ${hm(EXW.at)} without stopping. Keep platform ${p} clear.`,`Attention please. Train number ${e[0].split('').join(' ')}, ${e[1]}, will pass through platform ${p} without stopping. Please stand well back from the platform edge.`)}
function expTick(dt){const now=NOW();
 if(!EXW){if(!S.scn&&svcOpen()&&now-LASTEXP>70+Math.random()*400&&!TR.some(T=>T.frt)&&(typeof FRW==='undefined'||!FRW)&&Math.random()<.02)expWarn(now);expBar();return}
 const T=EXW.T;if(EXW.run){if(!T.frt||!T.frt.exp){EXW=null;LASTEXP=now}expBar();return}
 if(now<EXW.at){expBar();return}
 const free=opened(T)&&T.st==='away'&&!T.frt&&mainClear(T.dir),ok=free&&(EXW.clr||S.interlock);
 if(ok){startFreight(T);const f=T.frt;if(f){const n=10+Math.floor(Math.random()*8),len=110+n*127;f.exp=1;f.n=n;f.len=len;f.x=T.dir<0?W0+LINE:-len-LINE;f.v=(W0+len)/2.5;f.c1=EXW.e[2];f.c2=EXW.e[3];f.cons=EXW.e[0]+' '+EXW.e[1];f.loco='WAP-7';
  const late=Math.floor(EXW.held);if(!late){const c=Math.round(8*tb());earn(c);toast('🚄 '+EXW.e[1]+' passed on time: +'+c+' track charges')}EXW.run=1;sfx('horn',0,{k:'express'})}}
 else{const m0=Math.floor(EXW.held);EXW.held+=dt;if(Math.floor(EXW.held)>m0){spend(Math.round(2*tb()),'Upkeep');if(typeof S.mood==='number')S.mood=Math.max(0,S.mood-.4)}
  if(EXW.held>20){spend(Math.round(30*tb()),'Upkeep');toast('🚄 '+EXW.e[1]+' diverted after 20 min: '+Math.round(30*tb())+' coins fine');EXW=null;LASTEXP=now}}
 expBar()}
function expBar(){let el=$('expBar');if(!EXW||EXW.run){if(el)el.hidden=true;return}
 if(!el){el=document.createElement('div');el.id='expBar';$('stage').appendChild(el);el.addEventListener('pointerdown',e=>{if(e.target.closest('button')&&EXW){e.preventDefault();e.stopPropagation();EXW.clr=1;sfx('click');toast('Main line cleared for '+EXW.e[0]);expBar()}})}
 const T=EXW.T,p=TNUM.get(T),left=EXW.at-NOW(),busy=!(T.st==='away'&&!T.frt),clr=EXW.clr||S.interlock;
 const h=`<b>🚄 ${EXW.e[0]} ${EXW.e[1]}</b><small>Non-stop through P${p} · ${left>0?'in '+Math.ceil(left)+' min':'<span class="bad">held '+Math.floor(EXW.held)+' min</span>'}</small>`+
  `<small class="${busy?'bad':'ok'}">${busy?'✗ Platform '+p+' occupied: send that train':'✓ Platform '+p+' clear'}</small>`+(clr?'<small class="ok">✓ Route set</small>':'<button type="button">Clear main line</button>');
 if(el.dataset.h!==h){el.dataset.h=h;el.innerHTML=h}el.hidden=false}
// express rake drawing
{const _df=drawFreight;drawFreight=function(T){const f=T.frt;if(!f||!f.exp)return _df(T);const Y0=T.y0+2,dr=T.dir;let x=f.x;
 const parts=[{w:104,loco:1}].concat(Array.from({length:f.n},()=>({w:123})));if(dr>0)parts.reverse();
 for(const p of parts){const xr=advance(T.y0,x,p.w),yA=yardOff(T.y0,x),yB=yardOff(T.y0,xr);ctx.save();ctx.translate((x+xr)/2,Y0+20+(yA+yB)/2);ctx.rotate(Math.atan2(yB-yA,xr-x));ctx.translate(-(x+p.w/2),-(Y0+20));
  if(p.loco){box(x+2,Y0+3,p.w,40,8,'rgba(0,0,0,.15)');box(x,Y0,p.w,40,dr<0?14:6,'#c62828');box(x,Y0+26,p.w,6,0,'#f5f5f5');box(dr<0?x+4:x+p.w-18,Y0+6,14,22,5,'#1f2d35');circ(dr<0?x+2:x+p.w-2,Y0+10,2.4,'#fff6b0');circ(dr<0?x+2:x+p.w-2,Y0+30,2.4,'#fff6b0')}
  else{box(x+2,Y0+3,p.w,40,6,'rgba(0,0,0,.12)');box(x,Y0,p.w,40,6,f.c1);box(x,Y0+25,p.w,5,0,f.c2);ctx.fillStyle='rgba(20,30,40,.55)';for(let i=0;i<7;i++)ctx.fillRect(x+8+i*16,Y0+8,11,12)}
  ctx.restore();x=advance(T.y0,xr,4)}}}
// 2) connections
const svcArr=A=>A.st==='away'&&A.nx&&A.dep!=null?A.dep-(A.nx.dwell||8)*(typeof TF!=='undefined'?TF:1):null;
const PREV=new Map();
function cxTick(){const now=NOW();
 for(const B of TR){if(!opened(B)||B.frt)continue;const ps=PREV.get(B);PREV.set(B,B.st);
  if(B.st==='away'&&B.nx&&B.dep!=null&&B.cxFor!==B.sched){B.cxFor=B.sched;B.cx=null;if(Math.random()<.55){
   for(const A of TR){if(A===B||!opened(A)||A.frt)continue;const ar=svcArr(A);if(ar==null)continue;const gap=B.dep-ar;if(gap>=6&&gap<=25){B.cx={A,no:trainNo(A.nx,A.sched),p:TNUM.get(A),n:3+Math.floor(Math.random()*10),ok:0};break}}}}
  const c=B.cx;if(c&&!c.ok&&(c.A.st==='stop'||c.A.st==='closing')&&B.st!=='out'){c.ok=1;const bn=trainNo(B.nx||B.ty,B.sched);
   pushAnn(null,'Connection · Platform '+TNUM.get(B),`${c.n} passengers from ${c.no} (P${c.p}) are changing to ${bn} on platform ${TNUM.get(B)}.`,`Passengers from train ${c.no.split('').join(' ')} connecting to train ${bn.split('').join(' ')}, please proceed to platform ${TNUM.get(B)}.`)}
  if(c&&B.st==='out'&&ps!=='out'){if(c.ok){const g=Math.round(c.n*tb()*.6);earn(g);toast('🔁 Connection made: '+c.n+' passengers from '+c.no+' (+'+g+')')}
   else{spend(Math.round(c.n*tb()*.3),'Trains');if(typeof S.mood==='number')S.mood=Math.max(0,S.mood-1.5);toast('🔁 Missed connection: '+c.n+' passengers from '+c.no+' left behind. Hold trains for late connections.')}B.cx=null}}}
// 3) coach position boards + compositions
function coachCode(y,i,NC){const k=y&&y.k;if(!y||y.special||k==='heritage'||k==='royal')return (CLS[k]||CLS.express)[i%6];
 if(k==='commuter'||k==='local'){if(i===2)return 'LADIES';if(i===Math.floor(NC/2)&&k==='commuter')return 'FIRST';return 'GEN'}
 if(k==='intercity'||k==='double'){return i===Math.floor(NC/2)?'C1':'D'+(i<Math.floor(NC/2)?i+1:i)}
 if(k==='bullet'||k==='maglev'){return i===1?'E1':'C'+(i<1?1:i)}
 // express / sleeper: GEN · S… · B… · A1 · GEN · SLR
 if(NC<=3)return ['GEN','S1','SLR'][i]||'GEN';if(i===NC-1)return 'SLR';if(i===0||i===NC-2)return 'GEN';
 const mid=NC-3,ns=k==='sleeper'?Math.ceil(mid*.3):Math.ceil(mid*.6),nb=Math.max(0,mid-ns-1),j=i-1;
 return j<ns?'S'+(j+1):j<ns+nb?'B'+(j-ns+1):'A1'}
{const _ct=coachTag;coachTag=function(T,y,k,NC,x,Y){const i=T.dir<0?k:NC-1-k;if(i===0&&!y.special)trainFront(T,y,x,Y);const c=coachCode(y,i,NC);
 box(x+47,Y+22,28,9,2,'rgba(20,30,40,.78)');txt(c,x+61,Y+29,c.length>4?5.5:6.5,c==='LADIES'?'#ffb3d1':/^(A\d|H\d|E\d|FIRST)$/.test(c)?'#ffe27a':'#ffffff','center')}}
function coachBoards(){if(view.s<.45)return;const now=NOW();
 for(const T of TR){if(!opened(T)||T.frt)continue;const show=T.st==='in'||T.st==='stop'||T.st==='closing'||(T.st==='away'&&T.nx&&T.dep!=null&&T.dep-now<(T.nx.dwell||8)+16);if(!show)continue;
  const y=T.st==='away'?T.nx:T.ty;if(!y)continue;const NC=ncars(y),sx=stopX({dir:T.dir,ty:y}),up=T.y0===140||T.y0===-50,by=up?T.y0-13:T.y0+64;
  for(let k=0;k<NC;k++){const cx=sx+k*127+61;if(cx<IL+10||cx>IR-10)continue;const i=T.dir<0?k:NC-1-k,c=coachCode(y,i,NC);
   box(cx-13,by,26,9,2,'#11161a');txt(c,cx,by+7,c.length>4?5:6,'#ffb300','center')}}}
{const _fb=footbridges;footbridges=function(){coachBoards();return _fb()}}
// 4) platform tickets
const PTK=[{n:'Off',v:0,e:0},{n:'₹10',v:10,e:1},{n:'₹20',v:20,e:.6},{n:'₹50',v:50,e:.25}];
function PT(){if(!S.ptk)S.ptk={p:1,sold:0,today:0,day:-1};return S.ptk}
function ptkDep(){const P=PT(),o=PTK[P.p];if(!o.v)return;const d=Math.floor(NOW()/1440);if(P.day!==d){P.day=d;P.today=0}
 const dem=(typeof demandM==='function'?demandM():1)*(S.scn?((typeof scnOf==='function'&&scnOf(S.scn.id)||{}).dem||1):1),n=Math.round((3+Math.random()*6)*dem*o.e);if(!n)return;
 earn(n*tb()*.025*o.v);P.sold+=n;P.today+=n;if(o.v===10&&n>6&&typeof S.mood==='number')S.mood=Math.max(0,S.mood-.03*n)}
function ptkCard(){const P=PT(),o=PTK[P.p],nx=PTK[(P.p+1)%PTK.length];
 return {id:'ptk',n:'Platform tickets',lv:o.n,eff:`Visitors seeing off or receiving passengers buy a platform ticket. ₹10 brings big crowds (mood drops when busy), ₹50 keeps platforms calm.<br><small>Sold today: ${fmt(P.today||0)} · all time ${fmt(P.sold||0)}</small>`,label:'Set '+nx.n,can:true,act:()=>{P.p=(P.p+1)%PTK.length;sfx('click');toast('Platform ticket: '+PTK[P.p].n);sig='';save()}}}
{const _items4=items;items=function(t){const a=_items4(t);if(t!=='station')return a;const i=a.findIndex(x=>x.id==='parking');a.splice(i>=0?i+1:a.length,0,ptkCard());return a}}
// departures feed platform tickets
{let lastSent=null;setInterval(()=>{try{if(startOn)return;if(lastSent==null)lastSent=S.sent||0;const d=(S.sent||0)-lastSent;lastSent=S.sent||0;for(let i=0;i<Math.min(d,4);i++)ptkDep();cxTick();if(SPEED>0)expTick(.25*SPEED)}catch(e){}},250)}

// 5) Platform 1 works both ways: about half its services arrive from the west on main C, switch to B over their own crossover P1W
//    (where B is still straight, before loop A branches off), run into P1 eastbound, then leave east: loop A rejoins B and the
//    crossover P1E takes them back to C. Every coach follows the rails (trkOff = yardOff + p1Off per x). The eastbound home signal
//    stands west of P1W; approach images stop there (lineTick wrapper). Crossovers are interlocked with westbound trains (xBlock).
let P1W=[-1010,-1010+XOL],P1E=[1050,1050+XOL];
function p1Off(x){if(x<=P1W[0])return -60;if(x<P1W[1])return -60*(1-ease((x-P1W[0])/XOL));if(x<=P1E[0])return 0;if(x<P1E[1])return -60*ease((x-P1E[0])/XOL);return -60}
function trkOff(T,x){return yardOff(T.y0,x)+(T.p1e?p1Off(x):0)}
{const _res=reserve;reserve=function(T){const r=_res(T);if(T===TA&&T.nx&&!T.xov&&T.sched!=null){const east=((Math.floor(T.sched)*7919)>>>0)%10<5&&!(typeof FRW!=='undefined'&&FRW&&FRW.T===TA);T.p1e=east;T.dir=east?1:-1}return r}}
// crossover track for P1 moves (drawn after main B, before trains)
function p1Xovers(){for(const [x0,up] of [[P1W[0],0],[P1E[0],1]]){if(view.R<x0-20||view.L>x0+XOL+20)continue;const pts=[];for(let i=0;i<=XOL;i+=4){const t=ease(i/XOL);pts.push([x0+i,up?40-60*t:-20+60*t])}
 for(const o of [-13,13]){ctx.lineCap='butt';for(const [w,c] of [[3.6,'#4b4f54'],[2,'#c9d0d6'],[.7,'#fff']]){ctx.strokeStyle=MIN?(w>3?'#9aa5a2':'#f0f2f1'):c;ctx.lineWidth=w;ctx.beginPath();pts.forEach(([x,y],k)=>k?ctx.lineTo(x,y+o):ctx.moveTo(x,y+o));ctx.stroke()}}
 if(MIN)continue;ctx.fillStyle='#3a3f44';for(const [fx,fy] of up?[[x0+XOL*.32,23],[x0+XOL*.68,-3]]:[[x0+XOL*.32,-3],[x0+XOL*.68,23]]){ctx.beginPath();ctx.moveTo(fx-7,fy-1.6);ctx.lineTo(fx+7,fy);ctx.lineTo(fx-7,fy+1.6);ctx.fill()}
 for(const [bx,by] of up?[[x0+8,76],[x0+XOL-20,-36]]:[[x0+8,-36],[x0+XOL-20,76]])box(bx-6,by-4,12,8,1.5,'#f2c230','#7a5d00',.8)}}
{const _tk=track;track=function(y){const r=_tk(y);if(y===10)try{p1Xovers()}catch(e){}return r}}
// interlocking: a P1 eastbound move and westbound trains never share main B between the crossovers and the station
const occ=(x,L,a,b)=>x<b&&x+L>a;
const westOn=(a,b,sts)=>TR.some(U=>U!==TA&&opened(U)&&U.ty&&U.dir<0&&!U.frt&&sts.includes(U.st)&&occ(U.x,tlen(U.ty),a,b));
const westImg=(a,b)=>TR.some(U=>U.st==='away'&&U.gx!=null&&U.nx&&(U.gd||U.dir)<0&&occ(U.gx,tlen(U.nx),a,b));
const westGhost=(a,b)=>DEPG.some(g=>g.dir<0&&occ(g.x,tlen(g.ty),a,b));
const p1West=()=>TA.p1e&&TA.ty&&TA.st==='in'&&occ(TA.x,tlen(TA.ty),P1W[0]-5,IL-220);
const p1East=()=>TA.p1e&&TA.ty&&TA.st==='out'&&occ(TA.x,tlen(TA.ty),IR+280,P1E[1]+5);
function xBlock(T){if(!T.ty||!opened(T))return false;const L=tlen(T.ty);
 if(T===TA&&T.p1e&&T.dir>0){
  if(T.st==='in'&&T.x+L<=P1W[0]+8)return westOn(P1W[0]-20,IL+20,['out'])||westGhost(P1W[0]-20,IL+20);
  if(T.st==='out'&&T.x+L<=IR+290&&T.x+L>=IR+220)return westOn(IR+260,P1E[1]+80,['in'])||westImg(IR+260,P1E[1]+160)}
 if(T!==TA&&T.dir<0){
  if(T.st==='out'&&T.x<IL+40&&T.x>IL-30)return p1West()||(TA.p1e&&TA.st==='away'&&TA.gx!=null&&TA.gx+tlen(TA.nx||TA.ty)>P1W[0]-10);
  if(T.st==='in'&&T.x<=P1E[1]+60&&T.x>P1E[1]-20)return p1East()}
 return false}
{const _tx=tickTrain;tickTrain=function(T,dt){const px=T.x;_tx(T,dt);if(T.p1e)T.yo=0;if((T.st==='in'||T.st==='out')&&xBlock(T)){T.x=px;if(T.v)T.v=Math.min(T.v,10);T.xWait=(T.xWait||0)+dt}else T.xWait=0}}
// approach images: eastbound P1 stops at its home signal before P1W; westbound images stay clear of P1E while P1 crosses there
{const _lt=lineTick;lineTick=function(dt){_lt(dt);
 if(TA.p1e&&TA.st==='away'&&TA.gx!=null){const L=tlen(TA.nx||TA.ty);TA.gx=Math.min(TA.gx,P1W[0]-L)}
 if(p1East())for(const U of TR)if(U.st==='away'&&U.gx!=null&&(U.gd||U.dir)<0)U.gx=Math.max(U.gx,P1E[1]+60)}}
