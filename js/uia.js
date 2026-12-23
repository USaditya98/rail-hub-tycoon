// ---------- Design A for the whole game: control-centre header tabs, header KPIs, right column (action needed, arrivals, event log) ----------
document.body.classList.add('uiA');
// header tabs + KPIs inside the desktop top bar
function aInit(){const H=$('hubT');if(!H||$('aTabs'))return;const tabs=document.createElement('div');tabs.id='aTabs';
 const T=[['Control',()=>{vduSet(true);for(const id of ['panel','side'])if($(id).classList.contains('open'))drawer(id,false)}],['Station',()=>vduSet(false)],['Timetable',()=>openTTBox()],['Management',()=>openTab2('station')],['Analytics',()=>kpiOpen()]];
 for(const [n,fn] of T){const b=document.createElement('button');b.type='button';b.textContent=n;b.addEventListener('click',()=>{try{sfx('click')}catch(e){}fn();aTabSync()});tabs.appendChild(b)}
 const kp=document.createElement('div');kp.id='aKpi';const br=document.createElement('div');br.id='aBrand';H.after(br);br.after(tabs);tabs.after(kp);aKpi()}
setInterval(()=>{try{aInit();aKpi()}catch(e){}},1000);aInit();
function aTabSync(){const on=vduOn?'Control':'Station';for(const b of document.querySelectorAll('#aTabs button'))b.classList.toggle('on',b.textContent===on)}
function aKpi(){const el=$('aKpi');if(!el)return;let k={n:0,ot:0};try{k=KPI()}catch(e){}const pp=k.n?Math.round(k.ot/k.n*100)+'%':'—';
 const duty=S.shift?(()=>{const l=Math.max(0,S.shift.t1-NOW());return Math.floor(l/60)+'h '+String(Math.floor(l%60)).padStart(2,'0')+'m left'})():'Off duty';
 const md=Math.round(S.mood??75),br=$('aBrand');if(br)br.innerHTML=`<i>R</i><div><b>${cityName(S.city)} Junction</b><small>${(typeof STCODE!=='undefined'&&STCODE[cityName(S.city)])||''} · ${(typeof GRADES!=='undefined'&&GRADES[S.grade||0])?GRADES[S.grade||0].n:'NSG-6'}</small></div>`;
 el.innerHTML=`<div>Punctuality <b class="${k.n&&k.ot/k.n<.8?'bad':'ok'}">${pp}</b></div><div>Satisfaction <b class="${md<50?'bad':''}">${md}%</b></div>${S.shift?`<div>Duty <b>${duty}</b></div>`:''}<div>Budget <b>₹${fmt(S.coins)}</b></div><div class="clk">${hm(((NOW()%1440)+1440)%1440)}</div>`;aTabSync()}
// right column on the control screen
const AS=document.createElement('aside');AS.id='aSide';(()=>{const st=$('stage');if(st)st.appendChild(AS)})();
AS.addEventListener('click',e=>{const b=e.target.closest('button[data-a]');if(!b)return;const T=TR[+b.dataset.t];try{sfx('click')}catch(_){}
 if(b.dataset.a==='route'&&T)clearRoute(T);else if(b.dataset.a==='hold'&&T){T.sigHold=1;toast('Home signal P'+TNUM.get(T)+' kept at danger')}
 else if(b.dataset.a==='go'&&T&&T.st==='stop'){T.dep=NOW()+.6;T.delay=Math.max(0,Math.ceil(T.dep-T.sched));toast('Right away: '+tno(T))}else if(b.dataset.a==='exp'){if(typeof EXW!=='undefined')EXW.clr=true}
 else if(b.dataset.a==='duty'){S.shift?shiftEnd(true):shiftStart()}aSide()});
function aSide(){AS.hidden=!vduOn;if(!vduOn)return;const w=TR.filter(T=>T.awaitRoute).sort((a,b)=>(a.rwAt||0)-(b.rwAt||0))[0];let act='';
 const ex=typeof EXW!=='undefined'&&EXW&&EXW.on&&!EXW.clr&&!S.interlock;
 if(w){const p=TNUM.get(w),i=TR.indexOf(w);act=`<div class="aAct"><small>ACTION NEEDED</small><b>${tno(w)} ${(w.ty||w.nx||{}).name||''} at home signal H${p}</b><p>Platform ${p} route requested${w.delay?' · running '+w.delay+' min late':''}.</p><div class="aBtns"><button data-a="route" data-t="${i}" class="pri">Set route to P${p}</button><button data-a="hold" data-t="${i}">Hold</button></div></div>`}
 else if(ex)act=`<div class="aAct"><small>ACTION NEEDED</small><b>Non-stop express approaching</b><p>Clear the main line so it can run through.</p><div class="aBtns"><button data-a="exp" class="pri">Clear main line</button></div></div>`;
 else act=`<div class="aOk"><b>No action needed</b><p>${S.interlock?'Interlocking is setting routes automatically.':'Trains will appear here when they need a route.'}</p></div>`;
 const ready=TR.filter(T=>T.st==='stop'&&opened(T));const plat=TR.filter(opened).map(T=>{const i=TR.indexOf(T),s=T.st==='stop'?'At platform · dep '+hm(((Math.round(T.dep)%1440)+1440)%1440):T.st==='in'?'Arriving':T.st==='closing'?'Doors closing':T.st==='out'?'Departing':'Clear';
  return `<div class="aRow"><span class="m">P${TNUM.get(T)}</span><span class="m">${T.st==='away'?'—':tno(T)}</span><span class="mu">${s}${T.st!=='away'&&T.delay?' · +'+T.delay:''}</span>${T.st==='stop'?`<button data-a="go" data-t="${i}" class="sm">Dispatch</button>`:'<span></span>'}</div>`}).join('');
 let up=[];try{up=ttUpcoming(NOW(),5)||[]}catch(e){}
 const arr=up.map(r=>{const ty=r.ty||{};return `<div class="aRow"><span class="m wh">${hm(((Math.round(r.dep??r.sched)%1440)+1440)%1440)}</span><span class="m">${ty.k&&r.sched!=null?trainNo(ty,r.sched):''}</span><span class="mu">${(ty.name||'')} · ${r.dest||''}</span><span>P${r.pl}</span></div>`}).join('')||'<p class="mu">No arrivals scheduled</p>';
 const log=(typeof EVLOG!=='undefined'?EVLOG:[]).slice(0,6).map(([t,m])=>`<div class="aLog"><span class="m">${t}</span> ${String(m).replace(/</g,'&lt;')}</div>`).join('')||'<p class="mu">Nothing yet</p>';
 AS.innerHTML=act+`<section><h3>Platforms</h3>${plat}</section><section><h3>Next arrivals</h3>${arr}</section><section><h3>Event log</h3>${log}</section>
 <button data-a="duty" class="aDuty">${S.shift?'Hand over shift':'Start duty shift'}</button>`}
setInterval(()=>{try{aSide()}catch(e){}},700);
{const _vs=vduSet;vduSet=function(on){_vs(on);try{aSide();aTabSync()}catch(e){}}}
// money wording: coins/gems → ₹ everywhere (toasts, log, panel cards, windows)
const aMoney=s=>s.replace(/(\d[\d.,]*\s?[KMBL]?)\s*coins?\b/g,'₹$1').replace(/,?\s*(\+)?\d+\s*gems?\b/g,'').replace(/\bcoins\b/g,'money');
{const _t=toast;toast=function(m){return _t(typeof m==='string'?aMoney(m):m)}}
function aWalk(n){const w=document.createTreeWalker(n||document.body,NodeFilter.SHOW_TEXT,{acceptNode:x=>x.parentElement&&/^(SCRIPT|STYLE|TEXTAREA|INPUT)$/.test(x.parentElement.tagName)?2:1});let t;
 while((t=w.nextNode())){const v=t.nodeValue;if(!/coin|gem/i.test(v))continue;const o=aMoney(v);if(o!==v)t.nodeValue=o}}
new MutationObserver(ms=>{for(const m of ms){if(m.type==='characterData'){if(m.target.parentElement)aWalk(m.target.parentElement)}else for(const a of m.addedNodes)if(a.nodeType===1)aWalk(a);else if(a.nodeType===3&&a.parentElement)aWalk(a.parentElement)}}).observe(document.body,{childList:true,subtree:true,characterData:true});
aWalk();try{for(const e of EVLOG)e[1]=aMoney(String(e[1]))}catch(e){}
