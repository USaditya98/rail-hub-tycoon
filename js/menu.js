// ---------- main menu, new game setup, credits, guided first shift (Design A) ----------
// Replaces the start screen (#start keeps its id so closeStart/startOn keep working). New game writes a fresh save for the chosen
// station and difficulty, then reloads. S.tut2 {s, done} drives the first-shift coach on the control screen.
const MENU_SCHEM=`<svg viewBox="0 0 800 420" width="100%" height="100%" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
 <g fill="none" stroke-linecap="round"><path d="M0 170H800M0 250H800" stroke="#1f2c36" stroke-width="10"/>
 <path d="M180 170C240 170 250 90 310 90H490C550 90 560 170 620 170M180 250C240 250 250 330 310 330H490C550 330 560 250 620 250" stroke="#1f2c36" stroke-width="10"/>
 <path class="mRoute" d="M0 250H180C240 250 250 330 310 330H490" stroke="#e8eef2" stroke-width="10"/></g>
 <rect x="310" y="106" width="180" height="48" rx="8" fill="#121c24"/><rect x="310" y="266" width="180" height="48" rx="8" fill="#121c24"/>
 <g font-family="Inter,system-ui,sans-serif" font-size="13" fill="#5d7080"><text x="326" y="135">PLATFORM 3 · 4</text><text x="326" y="295">PLATFORM 1 · 2</text></g>
 <g class="mTrainA"><rect x="-150" y="157" width="130" height="26" rx="6" fill="#2a1416" stroke="#ff5a5f" stroke-width="1.5"/><text x="-122" y="175" font-family="JetBrains Mono,monospace" font-size="13" font-weight="600" fill="#ff8a8d">12007</text></g>
 <g class="mTrainB"><rect x="20" y="237" width="130" height="26" rx="6" fill="#16202a" stroke="#e8eef2" stroke-width="1.5"/><text x="48" y="255" font-family="JetBrains Mono,monospace" font-size="13" font-weight="600" fill="#e8eef2">66517</text></g>
 <g><circle cx="170" cy="150" r="8" fill="#ff5a5f"/><circle cx="170" cy="230" r="8" fill="#3fd28b"/><circle cx="630" cy="190" r="8" fill="#f5b83d"/></g></svg>`;
const DIFFN=['Relaxed','Standard','Realistic'],DIFFD=['Lower refunds for late trains and fewer incidents. Good for learning.','The intended balance of delays, refunds and incidents.','Higher refunds and more frequent incidents. For experienced controllers.'];
let MN={view:'main',city:0,diff:1};
function menuInfo(){const d=startInfo();if(!d)return null;return {city:cityName(d.city||0),plat:d.plat4?4:d.plat3?3:d.plat2?2:1,money:fmt(d.coins||0),sent:d.sent||0,grade:(typeof GRADES!=='undefined'&&GRADES[d.grade||0])?GRADES[d.grade||0].n:'NSG-6'}}
function menuHTML(){const d=menuInfo();
 if(MN.view==='new'){const cities=THEMES.map((t,i)=>`<button type="button" class="mCity${MN.city===i?' on':''}" data-city="${i}"><b>${t.name}</b><small>${t.tag}</small><em>${i===0?'Recommended first station':'Income ×'+fmt(3**i)}</em></button>`).join('');
  return `<div class="mPanel"><h2>New game</h2><p class="mSub">Choose your station and how demanding the job should be.</p><h3>Station</h3><div class="mCities">${cities}</div>
  <h3>Difficulty</h3><div class="mSeg">${DIFFN.map((n,i)=>`<button type="button" data-diff="${i}" class="${MN.diff===i?'on':''}">${n}</button>`).join('')}</div><p class="mNote">${DIFFD[MN.diff]}</p>
  ${d?'<p class="mWarn">Starting a new game replaces your current station ('+d.city+').</p>':''}
  <div class="mRow"><button type="button" class="mBtn" data-m="back">Back</button><button type="button" class="mBtn pri" data-m="start">Start at ${THEMES[MN.city].name}</button></div></div>`}
 if(MN.view==='credits')return `<div class="mPanel"><h2>Credits</h2><p class="mSub">Rail Hub Tycoon: a station operations simulator set on Indian Railways.</p>
  <dl class="mCred"><dt>Game design and development</dt><dd>USaditya98</dd><dt>Built with</dt><dd>Claude (Anthropic)</dd><dt>Art</dt><dd>Station, train and people sprite sheets supplied by the owner</dd><dt>Typefaces</dt><dd>Inter, JetBrains Mono (SIL Open Font Licence)</dd><dt>Inspiration</dt><dd>Indian Railways signalling and station operations</dd></dl>
  <div class="mRow"><button type="button" class="mBtn" data-m="back">Back</button></div></div>`;
 if(MN.view==='help')return `<div class="mPanel"><h2>How to play</h2><p class="mSub">You are the station controller. Keep every train on time.</p>
  <ol class="mHelp"><li><b>Set routes.</b> Trains stop at the home signal. Press <em>Set route</em> in Action needed, or click the signal on the track diagram.</li>
  <li><b>Watch the track.</b> Red sections are occupied, white sections have a route set.</li><li><b>Dispatch.</b> Trains leave on time by themselves; press Dispatch to send one early, Hold to keep it.</li>
  <li><b>Plan.</b> The Timetable tab sets which trains run, on which platform and on which days.</li><li><b>Take a shift.</b> Start a duty shift to be assessed on punctuality and how fast you set routes.</li></ol>
  <div class="mRow"><button type="button" class="mBtn" data-m="back">Back</button></div></div>`;
 return `<nav class="mList">${d?`<button type="button" class="mBtn pri big" data-m="go"><b>Continue</b><small>${d.city} Junction · ${d.grade} · ${d.plat} platform${d.plat>1?'s':''} · ₹${d.money}</small></button>`:''}
  <button type="button" class="mBtn${d?'':' pri'} big" data-m="new"><b>New game</b><small>Choose a station and difficulty</small></button>
  <button type="button" class="mBtn" data-m="help">How to play</button><button type="button" class="mBtn" data-m="set">Settings</button><button type="button" class="mBtn" data-m="credits">Credits</button></nav>`}
function menuRender(){const el=$('start');if(!el)return;el.querySelector('.mBody').innerHTML=menuHTML();const f=el.querySelector('.mBody button.pri')||el.querySelector('.mBody button');if(f)f.focus()}
function menuStart(){const k=MN.city,s={...def(),city:k,saved:Date.now()};s.set=Object.assign({},S.set||{},{diff:MN.diff,min:1});s.tut={s:0,done:true};s.tut2={s:0,done:false};
 try{localStorage.setItem(KEY,JSON.stringify(s));localStorage.setItem('rht-view','panel')}catch(e){}booted=false;location.reload()}
showStart=function(){const old=$('start');if(old)old.remove();const el=document.createElement('div');el.id='start';el.className='aMenu';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-label','Main menu');
 el.innerHTML=`<div class="mLeft"><div class="mBrand"><i>R</i><span>RAIL HUB</span></div><h1>Station operations simulator</h1><p class="mTag">Signals, platforms, timetables and crews at an Indian Railways junction.</p><div class="mBody"></div><p class="mVer">Desktop recommended · Settings are saved on this device</p></div><div class="mRight">${MENU_SCHEM}</div>`;
 document.body.appendChild(el);startOn=true;setSpeed(0);MN.view='main';menuRender();
 el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;try{audioInit();sfx('click')}catch(_){}
  if(b.dataset.city!=null){MN.city=+b.dataset.city;return menuRender()}if(b.dataset.diff!=null){MN.diff=+b.dataset.diff;return menuRender()}
  const m=b.dataset.m;if(m==='go')closeStart();else if(m==='set')openSettings();else if(m==='start')menuStart();else if(m){MN.view=m==='back'?'main':m;menuRender()}})};
if($('start')&&startOn)showStart();

// ---------- guided first shift: a coach card that waits for the player's real actions ----------
const T2=[{t:'Welcome to the control room',b:'This is the route setting panel. The track diagram shows the main lines and your platforms. Trains move along it in real time.',next:'Continue'},
 {t:'A train needs a route',b:'When a train stops at a home signal it appears under Action needed. Press Set route to bring it into the platform.',sel:'#aSide .aAct',wait:()=>TR.some(T=>T.st==='in'||T.st==='stop'),hint:()=>{if(TR.some(T=>T.awaitRoute))return 'A train is waiting: press Set route.';let u=null;try{u=(ttUpcoming(NOW(),1)||[])[0]}catch(e){}return u?'Next train due at '+hm(((Math.round(u.dep-(u.ty?u.ty.dwell:8))%1440)+1440)%1440)+'. Use 3× speed to get there sooner.':'Waiting for the next train…'}},
 {t:'Watch the track',b:'The section turns red where the train is. When it stands at the platform, passengers board. It leaves at its booked time, or press Dispatch to send it early.',sel:'#aSide section',wait:()=>TR.some(T=>T.st==='out')||(S.sent||0)>0,hint:()=>'Waiting for the train to depart…'},
 {t:'Plan your day',b:'The Timetable tab decides which trains run, on which platform and on which days. Management holds your station, trains, staff and goals.',sel:'#aTabs',next:'Continue'},
 {t:'Take a duty shift',b:'Start a duty shift to be assessed: punctuality, average delay and how quickly you set routes. Good luck, controller.',sel:'#aSide .aDuty',next:'Finish'}];
const COACH=document.createElement('div');COACH.id='aCoach';COACH.hidden=true;document.body.appendChild(COACH);
function coachOn(){return S.tut2&&!S.tut2.done&&!startOn&&DESK}
function coachTick(){document.querySelectorAll('.aGlow').forEach(e=>e.classList.remove('aGlow'));if(!coachOn()){COACH.hidden=true;return}
 if(!vduOn)vduSet(true);const st=T2[S.tut2.s]||null;if(!st){S.tut2.done=true;save();COACH.hidden=true;return}
 if(st.wait&&st.wait()){S.tut2.s++;save();return coachTick()}
 const tg=st.sel&&document.querySelector(st.sel);if(tg)tg.classList.add('aGlow');
 const html=`<small>FIRST SHIFT · STEP ${S.tut2.s+1} OF ${T2.length}</small><b>${st.t}</b><p>${st.b}</p><div class="cRow">${st.next?`<button type="button" class="pri" data-c="next">${st.next}</button>`:`<span class="cWait">${st.hint?st.hint():''}</span>`}<button type="button" data-c="skip">Skip guide</button></div>`;
 if(COACH.dataset.k!==html){COACH.innerHTML=html;COACH.dataset.k=html}COACH.hidden=false}
COACH.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;try{sfx('click')}catch(_){}if(b.dataset.c==='skip'){S.tut2.done=true}else{S.tut2.s++;if(S.tut2.s>=T2.length)S.tut2.done=true}save();coachTick()});
setInterval(()=>{try{coachTick()}catch(e){}},500);
