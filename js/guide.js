// ---------- Guided tutorial: a coach card that walks a new player through their first train ----------
// S.tut {s: step, done}. New saves (few departures) start it; older saves skip it. Steps advance on real game events.
let TUT=null;
function TU(){if(!S.tut)S.tut={s:0,done:(S.sent||0)>3};return S.tut}
const tutTrain=()=>TR.find(T=>opened(T)&&T.awaitRoute)||TR.find(T=>opened(T)&&T.st!=='away'&&!T.frt);
function tutLook(){const T=tutTrain();if(!T)return;const x=T.gx!=null?T.gx:T.x,w=view.R-view.L;camGo({x:x-w/2});if(typeof save==='function')save()}
const TSTEP=[
 {h:'Welcome, Station Master',p:()=>`You run ${(TH&&TH.name)||'this station'}. Trains follow a fixed timetable. You earn from tickets (each passenger pays once at the desk or gate), shops and parking.`,next:1},
 {h:'Time and money',p:()=>'1 real second = 1 game minute. The top bar shows the clock, your coins and Profit / min. Tap Profit / min any time to see where money comes from and goes.',next:1},
 {h:'Check the timetable',p:()=>'Open the departures board (the clock/board button) to see which train comes next and on which platform.',ok:()=>S.onboarding&&S.onboarding.checkedTimetable,skip:'Done'},
 {h:'A train is coming',p:()=>'Before you buy Interlocking, every route is set by hand. Wait for the next train to reach the red home signal.',ok:()=>TR.some(T=>opened(T)&&T.awaitRoute)||TR.some(T=>opened(T)&&(T.st==='in'||T.st==='stop')),fast:1},
 {h:'Set the route',p:()=>{const T=TR.find(T=>opened(T)&&T.awaitRoute);return T?`Train ${trainNo(T.nx||T.ty,T.sched)} is waiting at the red signal for P${TNUM.get(T)||''}. Tap the train or its red "Tap to let in" bubble. Every minute it waits makes it later.`:'Tap the waiting train to let it in.'},ok:()=>!TR.some(T=>opened(T)&&T.awaitRoute),look:1},
 {h:'Boarding',p:()=>'The train enters and stops. Arriving passengers get off and waiting passengers board. It leaves at its scheduled time.',ok:()=>TR.some(T=>opened(T)&&(T.st==='stop'||T.st==='closing'||T.st==='out')),look:1,fast:1},
 {h:'Keep trains on time',p:()=>'Up to 5 min late is fine. After that you refund 5% of the fares on board per minute, up to 50%. Never leave a train standing at a red signal.',ok:()=>TR.some(T=>opened(T)&&T.st==='out')||(S.sent||0)>0,fast:1},
 {h:'Earn more',p:()=>'Open the Shops tab and open a stall. Shops earn from every passenger walking past, and a happy station (mood badge) earns more.',ok:()=>S.onboarding&&S.onboarding.openedShop,skip:'Later'},
 {h:'Incidents',p:()=>'Things will go wrong: loco failures, chain pulling, cattle on the line, VIP specials. A card pops up with choices. Decide before the timer runs out, or the default happens.',next:1},
 {h:'You are ready',p:()=>`Buy Interlocking in the Trains tab to automate routes. Grow the station, keep trains on time and level up. Reward: ${Math.round(30*tb())} coins.`,next:1,end:1}];
function tutRender(){const t=TU();let el=$('tutCard');if(t.done||startOn){if(el)el.hidden=true;document.body.classList.remove('tutOn');return}
 if(!el){el=document.createElement('div');el.id='tutCard';$('stage').appendChild(el);el.addEventListener('pointerdown',e=>{const b=e.target.closest('button');if(!b)return;e.preventDefault();e.stopPropagation();tutAct(b.dataset.a)})}
 const st=TSTEP[t.s];if(!st){t.done=true;el.hidden=true;return}
 const btn=(st.next?`<button data-a="next" class="tp">${st.end?'Finish':'Next'}</button>`:'')+(st.skip?`<button data-a="next">${st.skip}</button>`:'')+(st.look?'<button data-a="look">Show me</button>':'')+(st.fast&&SPEED<3?'<button data-a="fast">Fast forward</button>':'');
 const h=`<div class="th"><b>${st.h}</b><span>${t.s+1}/${TSTEP.length}</span></div><p>${st.p()}</p><div class="tb">${btn}<button data-a="skip" class="tx">Skip tutorial</button></div>`;
 if(el.dataset.h!==h){el.dataset.h=h;el.innerHTML=h}el.hidden=false;document.body.classList.add('tutOn')}
function tutAct(a){const t=TU();sfx('click');if(a==='skip'){t.done=true;setSpeed(1);toast('Tutorial skipped. Settings → How to play has the tips.')}
 else if(a==='look')tutLook();else if(a==='fast')setSpeed(3);
 else if(a==='next'){if(TSTEP[t.s]&&TSTEP[t.s].end){t.done=true;earn(30*tb());gainXP(30);toast('Tutorial complete: +'+Math.round(30*tb())+' coins');setSpeed(1)}else t.s++}
 save();tutRender()}
function tutTick(){const t=TU();if(t.done)return;const st=TSTEP[t.s];if(st&&st.ok&&st.ok()){t.s++;if(SPEED>1&&!(TSTEP[t.s]||{}).fast)setSpeed(1);sfx('ding');if(TSTEP[t.s]&&TSTEP[t.s].look)tutLook();save()}tutRender()}
const tutActive=()=>!TU().done;
setInterval(()=>{try{tutTick()}catch(e){}},500);
// keep the old checklist out of the way while the tutorial runs
if(typeof obTick==='function'){const _ob=obTick;obTick=function(){if(tutActive()){const o=$('obCard');if(o)o.hidden=true;return}return _ob()}}
