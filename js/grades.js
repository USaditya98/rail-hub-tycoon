// ---------- Station grades (NSG-6 → NSG-1) and scenarios ----------
// Grades follow Indian Railways' Non-Suburban Grade categories. S.grade = index 0..5 (0 = NSG-6). Promotion needs tickets sold,
// departures, on-time %, mood, platforms/upgrades and completed scenarios; pays coins+gems+XP and +2% income per grade (gradeM, via earn).
// Scenarios: timed challenges started from the Goals tab (S.scn active run, S.scnDone {id:best}). Each sets passenger demand
// (wraps SM().demandMult), may force monsoon fog, and checks goals against counters captured at the start (S.served, S.sent, S.ontime).
const GRADES=[
 {n:'NSG-6',d:'Halt station',req:{}},
 {n:'NSG-5',d:'Small town station',req:{served:400,sent:15,ot:.7}},
 {n:'NSG-4',d:'Town station',req:{served:2500,sent:60,ot:.75,mood:60,plat2:1}},
 {n:'NSG-3',d:'District station',req:{served:10000,sent:160,ot:.8,mood:62,scn:1}},
 {n:'NSG-2',d:'Major station',req:{served:35000,sent:400,ot:.84,mood:65,plat3:1,interlock:1,scn:2}},
 {n:'NSG-1',d:'Premier station',req:{served:100000,sent:1000,ot:.88,mood:70,plat4:1,scn:4}}];
const gIdx=()=>Math.max(0,Math.min(5,S.grade|0));
const gradeM=()=>1+.02*gIdx();
const otPct=()=>(S.sent||0)?(S.ontime||0)/S.sent:1;
const scnCount=()=>Object.keys(S.scnDone||{}).length;
function gReqs(g){const r=GRADES[g].req,o=[];
 if(r.served)o.push(['Tickets sold',S.served||0,r.served,fmt(r.served)]);
 if(r.sent)o.push(['Trains departed',S.sent||0,r.sent,fmt(r.sent)]);
 if(r.ot)o.push(['On-time',otPct(),r.ot,Math.round(r.ot*100)+'%',1]);
 if(r.mood)o.push(['Mood',MOOD(),r.mood,r.mood+'%']);
 if(r.plat2)o.push(['Platform 2 built',S.plat2?1:0,1,'yes']);
 if(r.plat3)o.push(['Platform 3 built',S.plat3?1:0,1,'yes']);
 if(r.plat4)o.push(['Platform 4 built',S.plat4?1:0,1,'yes']);
 if(r.interlock)o.push(['Interlocking bought',S.interlock?1:0,1,'yes']);
 if(r.scn)o.push(['Scenarios completed',scnCount(),r.scn,r.scn]);
 return o}
function gradeTick(){const g=gIdx();if(g>=5)return;const rq=gReqs(g+1);if(!rq.every(([,v,t])=>v>=t))return;
 S.grade=g+1;const G=GRADES[g+1],c=Math.round(80*tb()*(g+1));earn(c);S.gems=(S.gems||0)+g+2;gainXP(40*(g+1));sfx('unlock');
 showModal('Promoted to '+G.n,`${G.d}. Income +${Math.round((gradeM()-1)*100)}% at this station, ${g+2} gems and XP.`+(g+1<5?` Next: ${GRADES[g+2].n}.`:' Top grade reached!'),c,'Great');sig='';save()}
// income bonus for the grade
{const _earn=earn;earn=function(a,...r){return _earn(a*gradeM(),...r)}}

const SCN=[
 {id:'rush',ic:'🌅',n:'Morning Rush',g:0,dur:180,dem:1.6,d:'Office-goers flood in. Keep the locals moving.',goal:{sent:5,ot:.8,served:250},rw:[60,2]},
 {id:'monsoon',ic:'🌧️',n:'Monsoon Day',g:1,dur:300,dem:1.2,fog:1,d:'Rain and fog all day. Slower entries, unhappy crowds.',goal:{sent:8,ot:.7,mood:55},rw:[120,3]},
 {id:'diwali',ic:'🪔',n:'Diwali Homecoming',g:2,dur:420,dem:2.2,d:'Everyone is going home for the festival. Huge crowds.',goal:{sent:12,served:1500,ot:.75},rw:[250,5]},
 {id:'vip',ic:'🎖️',n:'Railway Board Inspection',g:2,dur:240,dem:1,d:'The General Manager is inspecting. Not a single late train.',goal:{sent:6,ot:1,mood:72},rw:[300,5]},
 {id:'cup',ic:'🏏',n:'Cricket Final',g:3,dur:300,dem:2.6,d:'A big match in town. Fans arrive in waves.',goal:{sent:10,served:3000,mood:60},rw:[450,7]},
 {id:'kumbh',ic:'🕉️',n:'Kumbh Mela Special',g:4,dur:600,dem:3,d:'Millions of pilgrims. The ultimate test of your station.',goal:{sent:25,served:8000,ot:.8,mood:60},rw:[900,12]}];
function scnProg(s){const c=S.scn,b=c.b,sent=(S.sent||0)-b.sent,ot=sent?((S.ontime||0)-b.ontime)/sent:1,served=(S.served||0)-b.served,o=[];
 if(s.goal.sent)o.push(['Departures',sent,s.goal.sent,s.goal.sent]);
 if(s.goal.served)o.push(['Tickets',served,s.goal.served,fmt(s.goal.served)]);
 if(s.goal.ot)o.push(['On-time',ot,s.goal.ot,Math.round(s.goal.ot*100)+'%',1]);
 if(s.goal.mood)o.push(['Mood at end',MOOD(),s.goal.mood,s.goal.mood+'%']);
 return o}
const scnOf=id=>SCN.find(s=>s.id===id);
function scnStart(id){const s=scnOf(id);if(!s||S.scn)return;S.scn={id,t0:NOW(),end:NOW()+s.dur,b:{sent:S.sent||0,ontime:S.ontime||0,served:S.served||0}};
 if(s.fog){S.isFoggy=true}sfx('event');toast(s.ic+' '+s.n+' started: '+Math.round(s.dur/60)+' game hours');S.incNext=NOW()+30+Math.random()*60;sig='';save();scnBar()}
function scnEnd(win,quit){const c=S.scn,s=scnOf(c.id);S.scn=null;if(s.fog)S.isFoggy=false;
 if(win){if(!S.scnDone)S.scnDone={};const first=!S.scnDone[s.id];S.scnDone[s.id]=(S.scnDone[s.id]||0)+1;const c2=Math.round(s.rw[0]*tb()*(first?1:.4)),g=first?s.rw[1]:0;earn(c2);S.gems=(S.gems||0)+g;gainXP(first?60:20);sfx('claim');
  showModal(s.ic+' '+s.n+' complete!',(first?'First clear! ':'')+(g?g+' gems, coins and XP.':'Coins and XP.')+' Completed scenarios count towards your station grade.',c2,'Collect')}
 else if(!quit){sfx('click');showModal(s.ic+' '+s.n+' failed','You did not meet every goal in time. Try again: watch the red signals and keep trains on time.',null,'OK')}
 sig='';save();scnBar()}
function scnTick(){if(!S.scn)return;const s=scnOf(S.scn.id);if(!s){S.scn=null;return}if(s.fog)S.isFoggy=true;
 const pr=scnProg(s),now=NOW();const early=pr.filter(p=>p[0]!=='Mood at end').every(([,v,t])=>v>=t);
 if(now>=S.scn.end)scnEnd(pr.every(([,v,t])=>v>=t));scnBar()}
// scenario demand
{const _SM=SM;SM=function(){const m=_SM();if(!S.scn)return m;const s=scnOf(S.scn.id);return s?{...m,demandMult:(m.demandMult||1)*s.dem}:m}}
const pf=(v,t,txt,pct)=>`<span class="${v>=t?'ok':''}">${pct?Math.round(v*100)+'%':fmt(Math.floor(v))} / ${txt}</span>`;
function scnBar(){let el=$('scnBar');if(!S.scn){if(el)el.hidden=true;return}const s=scnOf(S.scn.id);if(!el){el=document.createElement('div');el.id='scnBar';$('stage').appendChild(el)}
 const left=Math.max(0,S.scn.end-NOW()),h=`<b>${s.ic} ${s.n}</b><span class="tl">${Math.floor(left/60)}:${String(Math.floor(left%60)).padStart(2,'0')} left</span>`+scnProg(s).map(([n,v,t,txt,pct])=>`<small>${n} ${pf(v,t,txt,pct)}</small>`).join('');
 if(el.dataset.h!==h){el.dataset.h=h;el.innerHTML=h}el.hidden=false}
// Goals tab: grade card + scenario cards
function gradeCard(){const g=gIdx(),G=GRADES[g];if(g>=5)return {id:'grade',wide:1,n:'Station grade · '+G.n,lv:G.d,eff:`Top grade! Income +${Math.round((gradeM()-1)*100)}%.`};
 const N=GRADES[g+1],rq=gReqs(g+1),done=rq.filter(([,v,t])=>v>=t).length;
 return {id:'grade',wide:1,n:'Station grade · '+G.n,lv:G.d,prog:done/rq.length,eff:`Next: <b>${N.n}</b> (${N.d}) · income +${Math.round(.02*(g+1)*100)}%<br>`+rq.map(([n,v,t,txt,pct])=>`<span class="greq${v>=t?' ok':''}">${v>=t?'✓':'○'} ${n}: ${pf(v,t,txt,pct)}</span>`).join('')}}
function scnCards(){const g=gIdx(),a=[{sec:'Scenarios'}];for(const s of SCN){const lock=g<s.g,act=S.scn&&S.scn.id===s.id,best=(S.scnDone||{})[s.id];
 const gl=Object.entries(s.goal).map(([k,v])=>k==='sent'?v+' departures':k==='served'?fmt(v)+' tickets':k==='ot'?Math.round(v*100)+'% on time':'mood ≥ '+v).join(' · ');
 const it={id:'scn_'+s.id,n:s.ic+' '+s.n,lv:lock?'Needs '+GRADES[s.g].n:best?'Cleared ×'+best:Math.round(s.dur/60)+' h',eff:`${s.d}<br><small>Goals: ${gl}. Reward: ${Math.round(s.rw[0]*tb())} coins${best?'':', '+s.rw[1]+' gems'}.</small>`};
 if(act){it.lv='In progress';it.label='Give up';it.can=true;it.act=()=>scnEnd(false,true)}
 else if(!lock&&!S.scn){it.label='Start';it.claim=1;it.can=true;it.act=()=>scnStart(s.id)}
 a.push(it)}return a}
{const _items3=items;items=function(t){const a=_items3(t);return t==='goals'?[gradeCard(),...scnCards(),{sec:'Goals'}].concat(a):a}}
setInterval(()=>{try{if(!startOn){gradeTick();scnTick()}}catch(e){}},1000);
