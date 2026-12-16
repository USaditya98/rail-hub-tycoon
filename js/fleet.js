// ---------- train editor: per-train name, origin, destination, passenger limit, coaches, status ----------
// Stored in S.tcfg[k] = {name, from, to, lim (0.1-1), cars, paid, st:'run'|'depot'|'maint'}
const TCF=k=>(S.tcfg||(S.tcfg={}))[k]||(S.tcfg[k]={});
const tStat=k=>((S.tcfg||{})[k]||{}).st||'run';
const STAT={run:'In service',depot:'Parked in depot',maint:'In maintenance'};
function tcfgApply(t){const c=(S.tcfg||{})[t.k];if(!c)return t;const base=t.cars||3,cars=c.cars||base;return {...t,name:c.name||t.name,cars,seat:t.seat*cars/base,to:c.to||null,from:c.from||null,lim:c.lim??1}}
const coachCost=t=>Math.round(Math.max(400,(t.cost||1500)*.15));
const runningN=()=>allTrains().filter(t=>(!t.cost||S.fleet[t.k])&&tStat(t.k)==='run').length;
function maintTick(dt){if(!S.tcfg)return;for(const k in S.tcfg){const c=S.tcfg[k];if(c.st!=='maint')continue;S.wear=S.wear||{};S.wear[k]=Math.max(0,(S.wear[k]||0)-3*dt);if(S.wear[k]<=0){c.st='run';const t=allTrains().find(x=>x.k===k);toast((t?t.name:'Train')+' is back in service')}}}
let teK=null;
function openTE(k){const own=allTrains().filter(t=>!t.cost||S.fleet[t.k]);teK=k&&own.some(t=>t.k===k)?k:(teK&&own.some(t=>t.k===teK)?teK:own[0].k);
 $('teSel').innerHTML=own.map(t=>'<option value="'+t.k+'">'+t.name.replace(/</g,'')+'</option>').join('');$('teSel').value=teK;
 const here=THEMES[S.city%THEMES.length].name,cities=THEMES.map(x=>x.name).filter(n=>n!==here);
 $('teFrom').innerHTML='<option value="">Starts here ('+here+')</option>'+cities.map(n=>'<option>'+n+'</option>').join('');
 $('teTo').innerHTML='<option value="">Varies by service</option>'+cities.map(n=>'<option>'+n+'</option>').join('');teFill();$('tedit').hidden=false;$('teX').focus()}
function teFill(){const b=allTrains().find(t=>t.k===teK),t=tcfgApply(b),c=TCF(teK),base=b.cars||3,seats=Math.round(F.cap(S.lv.cap)*t.seat*tierSeat(t));
 $('teName').value=c.name||'';$('teName').placeholder=b.name;$('teFrom').value=c.from||'';$('teTo').value=c.to||'';
 $('teLim').value=Math.round((c.lim??1)*100);$('teLimV').textContent=Math.round((c.lim??1)*100)+'% · up to '+Math.max(1,Math.round(seats*(c.lim??1)))+' of '+seats+' riders';
 $('teCars').textContent=t.cars;const free=Math.max(base,c.paid||0)>t.cars;$('teAdd').disabled=t.cars>=6;$('teAdd').textContent=t.cars>=6?'Max 6':free?'Add coach (owned)':'Add coach · '+fmt(coachCost(b));$('teRem').disabled=t.cars<=2;
 $('teCN').textContent=Math.round(.7*tb()*t.cars)+' per departure';
 const w=Math.round(wear(teK)),st=tStat(teK);$('teCond').textContent=Math.round(100-w)+'%';
 for(const x of document.querySelectorAll('#teSt button'))x.setAttribute('aria-pressed',x.dataset.v===st);$('teMsg').textContent=st==='maint'?'Repairing · '+Math.ceil(w/3)+' min left':''}
function teSet(f){f(TCF(teK));sig='';teFill()}
$('teSel').addEventListener('change',e=>{teK=e.target.value;teFill()});
$('teName').addEventListener('change',e=>teSet(c=>{c.name=e.target.value.trim().slice(0,24)||undefined}));
$('teFrom').addEventListener('change',e=>teSet(c=>{c.from=e.target.value||undefined}));
$('teTo').addEventListener('change',e=>teSet(c=>{c.to=e.target.value||undefined}));
$('teLim').addEventListener('input',e=>teSet(c=>{c.lim=Math.max(.1,+e.target.value/100)}));
$('teAdd').addEventListener('click',()=>{const b=allTrains().find(t=>t.k===teK),c=TCF(teK),base=b.cars||3,cur=c.cars||base;if(cur>=6)return;
 if(cur+1>Math.max(base,c.paid||0)){const k=coachCost(b);if(S.coins<k){toast('Not enough coins for a new coach');return}S.coins-=k;c.paid=cur+1}sfx('buy');teSet(c=>{c.cars=cur+1})});
$('teRem').addEventListener('click',()=>{const b=allTrains().find(t=>t.k===teK),c=TCF(teK),cur=c.cars||b.cars||3;if(cur<=2)return;c.paid=Math.max(c.paid||0,cur);sfx('click');teSet(c=>{c.cars=cur-1})});
for(const x of document.querySelectorAll('#teSt button'))x.addEventListener('click',()=>{const v=x.dataset.v,cur=tStat(teK);if(v===cur)return;
 if(v!=='run'&&runningN()<=1){toast('Keep at least one train in service');return}if(v==='maint'&&wear(teK)<=0){toast('This train is in perfect condition');return}
 sfx('click');teSet(c=>{c.st=v});toast(allTrains().find(t=>t.k===teK).name+': '+STAT[v].toLowerCase())});
const closeTE=()=>{$('tedit').hidden=true;sig='';save()};
$('teX').addEventListener('click',closeTE);$('tedit').addEventListener('click',e=>{if(e.target.id==='tedit')closeTE()});
addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('tedit').hidden){closeTE();e.stopImmediatePropagation()}},true);
