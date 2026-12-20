// ---------- routing upgrades: C–B crossover, freight warnings, royal buffer, crew badge, lounge ----------
// 1. Crossover: when platform A (3 or 2) is still occupied as its next service is due and the neighbour B is free,
//    the service is booked on B and enters from A's side, crossing over at 0.6x speed (T.xov, T.xdir, T.xdy, T.yo).
let FRW=null;
const occupied=T=>T.st==='in'||T.st==='stop'||T.st==='closing';
// passengers booked on a train follow it to its new island, unless another train to the same place is due on theirs
function followTrain(T){const dest=T.dest;if(!dest)return;for(const r of riders){if(r.dest!==dest||(r.isl||1)===T.isl||(r.st!=='plat'&&r.st!=='up'))continue;const from=r.isl||1;
 if(TR.some(U=>U!==T&&opened(U)&&U.isl===from&&U.dest===dest&&(U.nx||U.st!=='away')))continue;const e=pick(LAY.e);r.st='xfer';r.hurry=1;r.to=T.isl;r.path=[[e+Math.random()*16-8,from===2?-80:110]]}}
// platform change only when it helps: A is still occupied as its next service is due and B is free.
// Same-island platforms are preferred (no walking); P3<->P2 use the visible crossover, other pairs change at the station approach.
function xovTick(){if(!S.plat2)return;const now=NOW();
 for(const A of TR){if(!opened(A)||!occupied(A))continue;const pA=TNUM.get(A),c=ttNext(pA,now);if(!c)continue;const ty=tyOf(c.s.k);if(!ty||tStat(ty.k)!=='run'||(ty.cost&&!S.fleet[ty.k]))continue;
  const enter=c.D-ty.dwell*TF-ARR;if(enter-now>4||A.dep+OUTT<enter)continue;
  const free=TR.filter(B=>B!==A&&opened(B)&&B.st==='away'&&!B.xov&&!B.frt&&!(FRW&&FRW.T===B)&&!(B.nx&&B.dep-B.nx.dwell*TF-ARR<c.D+8)&&!(TNUM.get(B)==='1'&&royalWin(c.D)));if(!free.length)continue;
  const xp=B=>(A===TC&&B===TB)||(A===TB&&B===TC),rank=B=>(B.isl===A.isl?0:2)+(xp(B)?0:1);free.sort((x,y)=>rank(x)-rank(y));const B=free[0],viaX=(A===TC&&B===TB)||(A===TB&&B===TC);
  if(!S.autoPlat){blockedAlert(A,c);continue}doMove(A,B,c);break}}
function xovY(T){if(!T.xov)return;let p;if(T.dir<0)p=cl((IR+80+XOL-T.x)/XOL,0,1);else p=cl((T.x+tlen(T.ty)-(IL-80-XOL))/XOL,0,1);T.yo=T.xdy*(1-p)}
// 2. Freight warning: freight is announced 3-6 min ahead; the signal box shows a countdown
function warnFreight(T,now){if(FRW)return;const cons=pick(FREIGHT_SPECS);FRW={T,at:now+3+Math.random()*3,cons,loco:LOCOS.find(l=>l.c===cons.loco)||pick(LOCO_GOODS)};const p=TNUM.get(T);pushAnn(null,'Freight warning · Platform '+p,'A '+cons.name+' hauled by '+cons.loco+' will pass platform '+p+' in about '+Math.round(FRW.at-now)+' minutes. Hold or move trains due on platform '+p+'.','Attention please. A through freight train will pass platform '+p+' shortly. Please stand well back from the platform edge.')}
function frwTick(){if(!FRW)return;const T=FRW.T,now=NOW();if(now<FRW.at)return;if(opened(T)&&T.st==='away'&&!T.frt&&mainClear(T.dir)){startFreight(T);if(T.frt)frtConsist(T,FRW.cons);FRW=null}else if(now>FRW.at+8)FRW=null}
// 6. Royal train buffer on platform 1
const royalDue=()=>{const st=S.story;return st&&st.ch===4&&!st.arrived&&st.at?st.at:null};
const royalWin=D=>{const a=royalDue();return a!=null&&Math.abs(D-a)<15};
let royalWarned=0;function royalTick(){const a=royalDue();if(a!=null&&a-NOW()<20&&TA.platHold){TA.platHold=0;if(!royalWarned){royalWarned=1;toast('Platform 1 hold released: the Maharaja Express is due')}}}
// 5. First-class (AC) lounge
const loungeOpen=()=>!!S.rooms.lounge&&shopOpen();
function routingTick(){xovTick();frwTick();royalTick()}

function doMove(A,B,c){const now=NOW(),pA=TNUM.get(A),ty=tyOf(c.s.k),viaX=(A===TC&&B===TB)||(A===TB&&B===TC);
 done()[pA+'@'+c.D]=1;if(B.nx)B.q2={nx:B.nx,seq:B.seq,dest:B.dest,sched:B.sched,delay:B.delay,dep:B.dep,chgFrom:B.chgFrom,svc:B.svc};
  const minDep=now+ARR*(viaX?1.4:1)+ty.dwell*TF+.6;B.nx=ty;B.seq=G.n++;B.dest=c.s.to;B.svc=pA+'@'+c.D;B.sched=c.D;B.delay=c.D<minDep?Math.ceil(minDep-c.D):0;B.dep=c.D+B.delay;B.chgFrom=pA;
  if(viaX){B.xov=1;B.xdir=A.dir;B.xdy=A.y0-B.y0;S.xovers=(S.xovers||0)+1}announceChange(B,pA,'ops');followTrain(B);S.pchg=(S.pchg||0)+1;
  toast((viaX?'Crossover: ':'Platform change: ')+'train '+trainNo(ty,c.D)+' now at platform '+TNUM.get(B)+' (platform '+pA+' is occupied)');}
