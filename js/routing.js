// ---------- routing upgrades: C–B crossover, freight warnings, royal buffer, crew badge, lounge ----------
// 1. Crossover: when platform A (3 or 2) is still occupied as its next service is due and the neighbour B is free,
//    the service is booked on B and enters from A's side, crossing over at 0.6x speed (T.xov, T.xdir, T.xdy, T.yo).
let FRW=null;
const occupied=T=>T.st==='in'||T.st==='stop'||T.st==='closing';
function xovTick(){if(!S.plat2||!S.plat3)return;const now=NOW();
 for(const [A,B] of [[TC,TB],[TB,TC]]){if(!occupied(A)||B.st!=='away'||B.xov||B.frt||(FRW&&FRW.T===B)||!opened(B))continue;const pA=TNUM.get(A),c=ttNext(pA,now);if(!c)continue;
  const ty=tyOf(c.s.k);if(!ty||tStat(ty.k)!=='run'||(ty.cost&&!S.fleet[ty.k]))continue;const enter=c.D-ty.dwell*TF-ARR;if(enter-now>4||A.dep+OUTT<enter)continue;
  if(B.nx&&B.dep-B.nx.dwell*TF-ARR<c.D+8)continue;
  done()[pA+'@'+c.D]=1;if(B.nx)B.q2={nx:B.nx,seq:B.seq,dest:B.dest,sched:B.sched,delay:B.delay,dep:B.dep,chgFrom:B.chgFrom,svc:B.svc};
  const minDep=now+ARR*1.4+ty.dwell*TF+.6;B.nx=ty;B.seq=G.n++;B.dest=c.s.to;B.svc=pA+'@'+c.D;B.sched=c.D;B.delay=c.D<minDep?Math.ceil(minDep-c.D):0;B.dep=c.D+B.delay;
  B.xov=1;B.xdir=A.dir;B.xdy=A.y0-B.y0;B.chgFrom=pA;announceChange(B,pA,'ops');if(A.isl!==B.isl)xferRiders(A.isl,B.isl,6);S.xovers=(S.xovers||0)+1;
  toast('Crossover: train '+trainNo(ty,c.D)+' runs to platform '+TNUM.get(B)+' (platform '+pA+' is occupied)');break}}
function xovY(T){if(!T.xov)return;let p;if(T.dir<0)p=cl((540-T.x)/120,0,1);else p=cl((T.x+tlen(T.ty)+170)/130,0,1);T.yo=T.xdy*(1-p)}
// 2. Freight warning: freight is announced 3-6 min ahead; the signal box shows a countdown
function warnFreight(T,now){if(FRW)return;FRW={T,at:now+3+Math.random()*3};const p=TNUM.get(T);pushAnn(null,'Freight warning · Platform '+p,'A through freight train will pass platform '+p+' in about '+Math.round(FRW.at-now)+' minutes. Hold or move trains due on platform '+p+'.','Attention please. A through freight train will pass platform '+p+' shortly. Please stand well back from the platform edge.')}
function frwTick(){if(!FRW)return;const T=FRW.T,now=NOW();if(now<FRW.at)return;if(opened(T)&&T.st==='away'&&!T.frt){startFreight(T);FRW=null}else if(now>FRW.at+8)FRW=null}
// 6. Royal train buffer on platform 1
const royalDue=()=>{const st=S.story;return st&&st.ch===4&&!st.arrived&&st.at?st.at:null};
const royalWin=D=>{const a=royalDue();return a!=null&&Math.abs(D-a)<15};
let royalWarned=0;function royalTick(){const a=royalDue();if(a!=null&&a-NOW()<20&&TA.platHold){TA.platHold=0;if(!royalWarned){royalWarned=1;toast('Platform 1 hold released: the Maharaja Express is due')}}}
// 5. First-class (AC) lounge
const loungeOpen=()=>!!S.rooms.lounge&&shopOpen();
function routingTick(){xovTick();frwTick();royalTick()}
