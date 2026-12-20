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
  const y=T.st==='away'?T.nx:T.ty;if(!y)continue;const NC=ncars(y),sx=T.dir<0?10:10-(NC-3)*127,up=T.y0===140||T.y0===-50,by=up?T.y0-13:T.y0+64;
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

// 5) Platform 1 works both ways: about half its services arrive from the west on main C, cross to B over the left crossover and
//    run into P1 eastbound, then leave east crossing back to C (T.p1e, T.dir=1; offset T.yo −60 = C relative to B).
{const _res=reserve;reserve=function(T){const r=_res(T);if(T===TA&&T.nx&&!T.xov&&T.sched!=null){const east=((Math.floor(T.sched)*7919)>>>0)%10<5&&!(typeof FRW!=='undefined'&&FRW&&FRW.T===TA);T.p1e=east;T.dir=east?1:-1}return r}}
// crossover interlocking for P1 eastbound moves: the crossing train and conflicting westbound trains never share a crossover.
// Whoever reaches the crossover first goes; the other waits at its signal (position frozen, speed capped).
const XL=()=>[-160-XOL,-160],XR=()=>[W0+160,W0+160+XOL];
const occ=(x,L,a,b)=>x<b&&x+L>a;
function xBlock(T){if(!T.ty||!opened(T))return false;const L=tlen(T.ty),[l0,l1]=XL(),[r0,r1]=XR(),west=U=>U!==T&&opened(U)&&U.ty&&U.dir<0&&!U.frt;
 if(T.p1e&&T.dir>0){
  if(T.st==='in'&&T.x+L<l0+30&&T.x+L>l0-30)return TR.some(U=>west(U)&&U.st==='out'&&occ(U.x,tlen(U.ty),l0-10,l1+40))||DEPG.some(g=>g.dir<0&&occ(g.x,tlen(g.ty),l0-10,l1+40));
  if(T.st==='out'&&T.x+L<r0+30&&T.x+L>r0-30)return TR.some(U=>west(U)&&U.st==='in'&&occ(U.x,tlen(U.ty),r0-40,r1+10))}
 if(T.dir<0&&TA.p1e&&T!==TA&&TA.ty){const LA=tlen(TA.ty);
  if(T.st==='out'&&T.x<l1+40&&T.x>l1-10)return TA.st==='in'&&occ(TA.x,LA,l0,l1);
  if(T.st==='in'&&T.x<r1+40&&T.x>r1-10)return TA.st==='out'&&occ(TA.x,LA,r0,r1)}
 return false}
{const _tx=tickTrain;tickTrain=function(T,dt){const px=T.x;_tx(T,dt);if((T.st==='in'||T.st==='out')&&xBlock(T)){T.x=px;if(T.v)T.v=Math.min(T.v,10);T.xWait=(T.xWait||0)+dt;S.xConf=(S.xConf||0)+(T.xWait<dt*1.5?1:0)}else T.xWait=0}}
{const _tt=tickTrain;tickTrain=function(T,dt){_tt(T,dt);if(!T.p1e||!T.ty)return;const L=tlen(T.ty);
 if(T.st==='in')T.yo=-60*(1-cl((T.x+L+160+XOL)/XOL,0,1));else if(T.st==='out')T.yo=-60*cl((T.x+L-(W0+160))/XOL,0,1);else if(T.st==='stop'||T.st==='closing')T.yo=0}}
