// ---------- Incidents: random operational problems with a timed choice ----------
// About once per game day (20–28 game h; first one 1–3 h after the tutorial) in service hours (after the tutorial), one applicable incident pops up as a card (#incCard).
// Each option has a cost/reward/delay/mood effect; if the timer (45 real s while unpaused) runs out, the default (last) option runs.
// Stats in S.inc {n, ok}; next due S.incNext (game minute). Settings toggle S.set.inc (default on).
let INC=null;
const incT=()=>TR.filter(T=>opened(T)&&!T.frt&&T.ty);
const incLate=(T,m)=>{if(!T)return;T.dep+=m;if(T.sched!=null)T.delay=Math.max(0,Math.ceil(T.dep-T.sched))};
const incMood=d=>{if(typeof S.mood==='number')S.mood=Math.max(0,Math.min(100,S.mood+d))};
const incC=m=>Math.round(m*tb());
const INCS=[
 {id:'loco',ic:'🔧',h:'Loco failure',w:()=>incT().find(T=>T.st==='away'&&T.nx&&T.dep-NOW()<40),
  p:T=>`The locomotive of ${trainNo(T.nx||T.ty,T.sched)} failed at the last station. It is due on P${TNUM.get(T)}.`,
  o:T=>[{t:'Send relief loco',d:`−₹${incC(25)} · +8 min late`,f:()=>{spend(incC(25),'Upkeep');incLate(T,8)}},
        {t:'Repair on the spot',d:'free · +25 min late',f:()=>incLate(T,25)}]},
 {id:'chain',ic:'⛓️',h:'Chain pulled',w:()=>incT().find(T=>T.st==='stop'||T.st==='closing'),
  p:T=>`Someone pulled the alarm chain on ${trainNo(T.nx||T.ty,T.sched)} at P${TNUM.get(T)}.`,
  o:T=>[{t:'Send RPF to reset',d:`+2 min · fine +₹${incC(6)}`,f:()=>{incLate(T,2);earn(incC(6))}},
        {t:'Guard resets it',d:'free · +7 min late',f:()=>incLate(T,7)}]},
 {id:'ill',ic:'🚑',h:'Passenger unwell',w:()=>riders.length>8,p:()=>'A passenger collapsed on the platform. People are gathering.',
  o:()=>[{t:'Call an ambulance',d:`−₹${incC(12)} · satisfaction +4`,f:()=>{spend(incC(12),'Upkeep');incMood(4)}},
         {t:'Station first aid',d:'free · satisfaction −1',f:()=>incMood(-1)},
         {t:'Do nothing',d:'satisfaction −6',f:()=>incMood(-6)}]},
 {id:'tte',ic:'🎫',h:'Ticketless travellers',w:()=>riders.length>15,p:()=>'Staff report many passengers without tickets today.',
  o:()=>{const f=incC(10+Math.random()*25);return[{t:'Run a TTE check drive',d:`fines ≈ +₹${f} · satisfaction −2`,f:()=>{earn(f);incMood(-2)}},
         {t:'Let it go',d:'nothing happens',f:()=>{}}]}},
 {id:'cattle',ic:'🐄',h:'Cattle on the line',w:()=>incT().find(T=>T.st==='away'&&T.nx&&T.dep-NOW()<30),
  p:T=>`Cows are wandering on the track ahead of ${trainNo(T.nx||T.ty,T.sched)}.`,
  o:T=>[{t:'Send staff to clear',d:`−₹${incC(4)} · +1 min`,f:()=>{spend(incC(4),'Upkeep');incLate(T,1)}},
        {t:'Driver horns and waits',d:'free · +6 min late',f:()=>{incLate(T,6);sfx('toot',0,T.ty)}}]},
 {id:'vip',ic:'🎖️',h:'VIP special',w:()=>opened(TA)&&TA.st==='away'&&TA.nx,p:()=>'A minister\'s special needs P1 kept clear for 12 minutes.',
  o:()=>[{t:'Clear P1',d:`+₹${incC(40)} · P1 train +12 min`,f:()=>{earn(incC(40));incLate(TA,12);gainXP(10)}},
         {t:'Decline politely',d:'satisfaction −3',f:()=>incMood(-3)}]},
 {id:'rail',ic:'⚠️',h:'Cracked rail',w:()=>incT().some(T=>T.st==='away'&&T.nx),p:()=>'A patrolman found a cracked rail near the home signal.',
  o:()=>[{t:'Emergency repair',d:`−₹${incC(20)} · next trains +5 min`,f:()=>{spend(incC(20),'Upkeep');incT().filter(T=>T.st==='away'&&T.nx&&T.dep-NOW()<25).forEach(T=>incLate(T,5))}},
         {t:'Speed restriction',d:'free · next trains +3 min, small risk',f:()=>{incT().filter(T=>T.st==='away'&&T.nx&&T.dep-NOW()<40).forEach(T=>incLate(T,3));if(Math.random()<.2){spend(incC(60),'Upkeep');incMood(-5);toast('The rail broke under a train: ₹'+incC(60)+' of repairs')}}}]},
 {id:'child',ic:'🧒',h:'Lost child',w:()=>riders.length>10,p:()=>'A child has lost their parents on the concourse.',
  o:()=>[{t:'Announce and help',d:'satisfaction +4',f:()=>{incMood(4);if(typeof speakIR==='function')try{speakIR('Attention please. A lost child is waiting at the enquiry counter.')}catch(e){}}},
         {t:'Ignore',d:'satisfaction −5',f:()=>incMood(-5)}]},
 {id:'sick',ic:'🤒',h:'Driver called in sick',w:()=>nPlat()>=2&&!crewOff(),p:()=>'A loco pilot has reported sick for the next shift.'+((S.xdrivers||0)?' Your relief driver can cover.':' Without a relief driver, one platform will wait for a crew.'),
  o:()=>[{t:'Call a spare crew on overtime',d:`−₹${incC(15)} · no shortage`,f:()=>spend(incC(15),'Wages')},
         {t:'Run one crew short',d:(S.xdrivers||0)?'relief driver covers it':'3 h: one train may wait for a driver',f:()=>{S.crewSick={n:1,until:NOW()+180}}}]},
 {id:'water',ic:'🌧️',h:'Water-logging',w:()=>S.season==='monsoon',p:()=>'Heavy rain is flooding the subway and platform ends.',
  o:()=>[{t:'Run the pumps',d:`−₹${incC(15)}`,f:()=>spend(incC(15),'Upkeep')},
         {t:'Wait it out',d:'satisfaction −5, trains +2 min',f:()=>{incMood(-5);incT().filter(T=>T.st==='away'&&T.nx).forEach(T=>incLate(T,2))}}]}];
function IS(){if(!S.inc)S.inc={n:0,ok:0};return S.inc}
const incOn=()=>!S.set||S.set.inc!==0;
function incTick(){if(INC){if(SPEED>0){INC.left-=.5;const b=document.querySelector('#incCard .ib i');if(b)b.style.width=Math.max(0,INC.left/45*100)+'%'}if(INC.left<=0)incPick(INC.opts.length-1,1);return}
 if(!incOn()||startOn||(typeof tutActive==='function'&&tutActive())||!svcOpen()||SPEED===0)return;
 const now=NOW(),day=()=>now+1200+Math.random()*480;if(S.incNext==null||S.incNext-now>1800){S.incNext=S.incNext==null?now+60+Math.random()*120:day();return}if(now<S.incNext)return;
 S.incNext=day();const pool=INCS.map(i=>[i,i.w()]).filter(([,c])=>c);if(!pool.length)return;
 const [i,c]=pool[Math.floor(Math.random()*pool.length)],T=c===true?null:c;incShow(i,T)}
function incShow(i,T){const opts=i.o(T),el=incEl();INC={i,T,opts,left:45};sfx('event');
 el.innerHTML=`<div class="ih"><span>${i.ic}</span><b>${i.h}</b></div><p>${i.p(T)}</p>${opts.map((o,k)=>`<button data-k="${k}"><b>${o.t}</b><small>${o.d}</small></button>`).join('')}<div class="ib"><i></i></div><div class="id">Default if no choice: ${opts[opts.length-1].t}</div>`;el.hidden=false}
function incEl(){let el=$('incCard');if(!el){el=document.createElement('div');el.id='incCard';el.hidden=true;$('stage').appendChild(el);el.addEventListener('pointerdown',e=>{const b=e.target.closest('button');if(!b)return;e.preventDefault();e.stopPropagation();incPick(+b.dataset.k)})}return el}
function incPick(k,auto){if(!INC)return;const o=INC.opts[k],s=IS();try{o.f()}catch(e){}s.n++;if(!auto)s.ok++;if(!auto)gainXP(5);toast((auto?'Time up: ':'')+INC.i.h+' → '+o.t);sfx(auto?'click':'buy');INC=null;$('incCard').hidden=true;save()}
setInterval(()=>{try{incTick()}catch(e){}},500);
