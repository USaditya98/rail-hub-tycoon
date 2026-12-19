// ---------- Train & Platform Operations Dashboard (top of the Trains tab) ----------
// Lives in its own #opsDash container inside the 'opsdash' card, so renderPanel never wipes inputs.
// Structure rebuilds only when its key changes and nothing inside has focus; live bits update in place.
const OD={view:'trains',filter:'all',key:''};
const odLive=k=>TR.filter(T=>opened(T)&&((T.st!=='away'&&T.ty&&T.ty.k===k)||(T.st==='away'&&T.nx&&T.nx.k===k)));
const odWait=T=>(T.delay||0)>0||T.rw||T.crewWait;
const odDelay=d=>!d?'<span class="odb ok">On time</span>':'<span class="odb '+(d>=6?'red':'amb')+'">+'+d+'m</span>';
const odState=T=>T.st==='stop'?'boarding':T.st==='in'?'arriving':T.st==='closing'?'doors closing':T.st==='out'?'departing':'due '+clk(T.dep);
function odBadges(T){let h=odDelay(T.delay||0);if(T.awaitRoute)h+='<span class="odb red">At signal</span>';if(sigFailed(T))h+='<span class="odb red">Signal failure</span>';if(T.crewWait)h+='<span class="odb red">No driver</span>';if(T.sigHold)h+='<span class="odb amb">Held (Sig)</span>';if(T.platHold)h+='<span class="odb amb">Held (Plat)</span>';if(T.rw)h+='<span class="odb amb">Route wait</span>';if(T.xov||T.chgFrom)h+='<span class="odb xov">Xov '+(T.chgFrom||T.curChg||'?')+'→'+TNUM.get(T)+'</span>';if(FRW&&FRW.T===T)h+='<span class="odb amb">Freight '+Math.max(1,Math.ceil(FRW.at-NOW()))+'m</span>';return h}
function odCtl(T){const p=TNUM.get(T),ty=T.st==='away'?T.nx:T.ty;if(!ty||ty.special)return '';let h='';if(T.awaitRoute)h+='<button type="button" class="odc clr" data-od="clr" data-p="'+p+'"'+(routeFree(T)?'':' disabled')+'>Clear route</button>';
 if(T.st==='away'||T.st==='in')h+='<button type="button" class="odc'+(T.prio?' on':'')+'" data-od="prio" data-p="'+p+'" aria-pressed="'+!!T.prio+'">'+(T.prio?'★':'☆')+' Priority</button>';
 if(T.st==='away')h+='<button type="button" class="odc'+(T.sigHold?' on':'')+'" data-od="sig" data-p="'+p+'">'+(T.sigHold?'Release':'Hold')+'</button>';
 else if(T.st==='stop')h+='<button type="button" class="odc'+(T.platHold?' on':'')+'" data-od="plat" data-p="'+p+'">'+(T.platHold?'Release':'Hold')+'</button>';return h}
function odLiveHTML(k){const L=odLive(k);if(!L.length)return '<span class="odmute">Not at the station now</span>';
 return L.map(T=>'<div class="odlive"><b>P'+TNUM.get(T)+'</b> '+trainNo(T.st==='away'?T.nx:T.ty,T.sched)+' · '+odState(T)+' '+odBadges(T)+'<span class="odctl">'+odCtl(T)+'</span></div>').join('')}
const odCities=()=>{const here=cityName(S.city);return THEMES.map(t=>t.name).filter(n=>n!==here)};
function odOwned(){return allTrains().filter(t=>!t.cost||S.fleet[t.k])}
function odPass(k){const L=odLive(k),st=tStat(k);switch(OD.filter){case 'active':return L.some(T=>T.st!=='away');case 'wait':return L.some(odWait);case 'depot':return st==='depot';case 'maint':return st==='maint';default:return true}}
function odTrains(){const cs=odCities(),rows=odOwned().filter(t=>odPass(t.k));if(!rows.length)return '<p class="odmute">No trains match this filter.</p>';
 return rows.map(t=>{const c=TCF(t.k),b=allTrains().find(x=>x.k===t.k),base=b.cars||3,cars=t.cars,st=tStat(t.k),w=Math.round(wear(t.k)),lim=Math.round((c.lim??1)*100),opt=(v,sel,lab)=>'<option value="'+v+'"'+(sel?' selected':'')+'>'+lab+'</option>';
  return '<div class="odrow" data-k="'+t.k+'"><div class="odl1"><i class="tdot" style="background:'+t.col+'"></i><input class="odname" data-od="name" data-k="'+t.k+'" value="'+(c.name||'').replace(/"/g,'&quot;')+'" placeholder="'+b.name+'" maxlength="24" aria-label="Train name">'
  +'<select data-od="st" data-k="'+t.k+'" aria-label="Status">'+opt('run',st==='run','In service')+opt('depot',st==='depot','Depot')+opt('maint',st==='maint','Maint')+'</select>'
  +'<span class="odcond" title="Condition '+(100-w)+'%"><i class="'+(w>60?'r':w>40?'a':'')+'" style="width:'+(100-w)+'%"></i></span></div>'
  +'<div class="odl2"><select data-od="from" data-k="'+t.k+'" aria-label="From">'+opt('',!c.from,'From: auto')+cs.map(n=>opt(n,c.from===n,n)).join('')+'</select><span>→</span><select data-od="to" data-k="'+t.k+'" aria-label="To">'+opt('',!c.to,'To: varies')+cs.map(n=>opt(n,c.to===n,n)).join('')+'</select>'
  +'<label class="odlim">Cap <input type="number" min="10" max="100" step="10" value="'+lim+'" data-od="lim" data-k="'+t.k+'" aria-label="Passenger limit percent">%</label>'
  +'<span class="odcars"><button type="button" data-od="car-" data-k="'+t.k+'"'+(cars<=2?' disabled':'')+' aria-label="Remove coach">−</button><b>'+cars+'</b><button type="button" data-od="car+" data-k="'+t.k+'"'+(cars>=6?' disabled':'')+' aria-label="Add coach">+</button><small title="Running cost per departure">'+fmt(.7*tb()*cars)+'/dep</small></span></div>'
  +'<div class="odl2 odloco"><span>Loco</span>'+locoSelect(t.k)+'<small>'+CAT_N[locoOf(t.k).cat]+' · '+locoOf(t.k).hp.toLocaleString()+' hp · '+locoOf(t.k).v+' km/h'+(locoOf(t.k).regen?' · regen':'')+'</small></div>'+'<div class="odl2 odloco"><span>Coaches</span>'+rakeSelect(t.k)+'<small>'+rakeInfo(t.k)+'</small></div><div class="odl3" data-live="'+t.k+'"></div></div>'}).join('')}
function odPlats(){const now=NOW();return TR.map((T,i)=>{const p=TNUM.get(T),open=opened(T),side=T.dir<0?'Right entry':'Left entry',busy=TR.some(U=>U!==T&&opened(U)&&U.dir===T.dir&&U.st==='in');
  if(!open){const P=PLATS[i-1];return '<div class="odlane locked"><div class="odlh"><b>Platform '+p+'</b><span>'+side+'</span></div><p class="odmute">Locked</p><button type="button" class="odbuild" data-od="build" data-i="'+(i-1)+'"'+(S.coins<P.cost?' disabled':'')+'>Build · <i class="coin"></i>'+fmt(P.cost)+'</button></div>'}
  const lock=T.st==='in'||T.st==='stop',ups=odUpcoming(p,now,3),others=TR.filter(U=>U!==T&&opened(U)).map(U=>TNUM.get(U));
  return '<div class="odlane'+(busy?' busy':'')+'"><div class="odlh"><b>Platform '+p+'</b><span class="'+(busy?'odbusy':'')+'">'+side+(busy?' · busy':'')+'</span></div><div class="odcur" data-lane="'+p+'"></div>'
  +'<ul class="odup">'+(ups.length?ups.map(u=>'<li class="'+u.cf+'"'+(u.cf?' title="Conflict: another service uses platform '+p+' too close to this time"':'')+'><span>'+clk(u.s.dep)+'</span><b>'+u.s.no+'</b><span class="odn">'+u.ty.name+'</span><select data-od="re" data-no="'+u.s.no+'" data-dep="'+u.s.dep+'"'+(lock?' disabled title="Locked while a train is at this platform"':'')+' aria-label="Reassign platform"><option value="">Pf '+p+'</option>'+others.map(o=>'<option value="'+o+'">→ Pf '+o+'</option>').join('')+'</select></li>').join(''):'<li class="odmute">No upcoming services</li>')+'</ul></div>'}).join('')}
function odUpcoming(p,now,n){const l=ttList(),d0=dayN(),out=[];for(const s of l){if(s.pl!==p)continue;const ty=tyOf(s.k);if(!ty)continue;let D=d0*1440+s.dep;if(D<now)D+=1440;out.push({s,ty,D})}out.sort((a,b)=>a.D-b.D);
 return out.slice(0,n).map(u=>{let cf='';for(const o of l){if(o===u.s||o.pl!==p)continue;const g=Math.abs(((o.dep-u.s.dep+720)%1440+1440)%1440-720);if(g<ARR)cf='cfr';else if(g<ttGap(u.ty)&&!cf)cf='cfa'}return {...u,cf}})}
function odCur(p){const T=TR.find(U=>TNUM.get(U)===p);if(!T||!opened(T))return '';const bl=T.blocked?'<div class="odlive"><span class="odb red">'+T.blocked.c.s.no+' blocked</span>'+TR.filter(B=>B!==T&&opened(B)&&B.st==='away'&&!B.nx).map(B=>'<button type="button" class="odc" data-od="snd" data-p="'+p+'" data-to="'+TNUM.get(B)+'">Send to Pf '+TNUM.get(B)+'</button>').join('')+'</div>':'';const ty=T.st==='away'?T.nx:T.ty;if(!ty)return bl+'<span class="odmute">No train booked</span>';
 return bl+'<div class="odlive"><i class="tdot" style="background:'+ty.col+'"></i><b>'+trainNo(ty,T.sched)+'</b> '+ty.name+' · '+odState(T)+' '+odBadges(T)+'<span class="odctl">'+odCtl(T)+'</span></div>'}
function odHead(){const f=[['all','All'],['active','Active'],['wait','Waiting / Delayed'],['depot','Depot'],['maint','Maint']];
 return '<div class="odhead"><div class="seg odview">'+[['trains','Trains'],['plats','Platforms']].map(([v,l])=>'<button type="button" data-od="view" data-v="'+v+'" aria-pressed="'+(OD.view===v)+'">'+l+'</button>').join('')+'</div><button type="button" class="odadd" data-od="add">+ Add train</button></div>'
 +'<div class="odpills">'+f.map(([v,l])=>'<button type="button" data-od="filter" data-v="'+v+'" aria-pressed="'+(OD.filter===v)+'">'+l+'</button>').join('')+'</div>'}
function opsRender(){if(tab!=='train')return;const card=document.querySelector('[data-c="opsdash"]');if(!card)return;let el=$('opsDash');if(!el||!card.contains(el)){el=document.createElement('div');el.id='opsDash';card.appendChild(el);OD.key=''}
 const key=[OD.view,OD.filter,odOwned().map(t=>t.k).join(),JSON.stringify(S.tcfg||{}),JSON.stringify(S.wear||{}),TR.map(T=>opened(T)).join(),OD.view==='plats'?ttList().length+'|'+TR.map(T=>T.st==='in'||T.st==='stop'?1:0).join()+'|'+Math.floor(NOW()/5):'',OD.filter==='all'||OD.view==='plats'?'':TR.map(T=>T.st+(T.nx&&T.nx.k)+(T.ty&&T.ty.k)+odWait(T)).join(),Math.floor(Math.log10(S.coins+1)*4)].join('#');
 if(key!==OD.key&&!el.contains(document.activeElement)){OD.key=key;el.innerHTML=odHead()+'<div class="odbody">'+(OD.view==='trains'?odTrains():odPlats())+'</div>'}
 for(const x of el.querySelectorAll('[data-live]')){const h=odLiveHTML(x.dataset.live);if(x.dataset.h!==h){x.dataset.h=h;x.innerHTML=h}}
 for(const x of el.querySelectorAll('[data-lane]')){const h=odCur(x.dataset.lane);if(x.dataset.h!==h){x.dataset.h=h;x.innerHTML=h}}}
const odT=p=>TR.find(T=>TNUM.get(T)===String(p));
function odSetCars(k,d){const b=allTrains().find(t=>t.k===k),c=TCF(k),base=b.cars||3,cur=c.cars||base,nx=cur+d;if(nx<2||nx>6)return;
 if(d>0&&nx>Math.max(base,c.paid||0)){const cost=coachCost(b);if(S.coins<cost){toast('Not enough coins for a new coach');return}S.coins-=cost;c.paid=nx}if(d<0)c.paid=Math.max(c.paid||0,cur);c.cars=nx;sfx(d>0?'buy':'click')}
function odSetStatus(k,v,sel){const cur=tStat(k);if(v===cur)return;if(v!=='run'&&runningN()<=1){toast('Keep at least one train in service');sel.value=cur;return}if(v==='maint'&&wear(k)<=0){toast('This train is in perfect condition');sel.value=cur;return}TCF(k).st=v;sfx('click');toast(allTrains().find(t=>t.k===k).name+': '+STAT[v].toLowerCase())}
function odReassign(no,dep,pl){const l=ttCustom(),s=l.find(x=>x.no===no&&x.dep===dep);if(!s)return;const ty=tyOf(s.k);if(ttBusy(l.filter(x=>x!==s),pl,dep,ty)){toast('Platform '+pl+' is busy then');return}s.pl=pl;sfx('buy');toast('Train '+no+' moved to platform '+pl+' (timetable is now Custom)')}
function odAct(e,t){const b=t.closest('[data-od]');if(!b||b.disabled)return false;const a=b.dataset.od,k=b.dataset.k;
 if(a==='view'){OD.view=b.dataset.v;OD.key=''}else if(a==='filter'){OD.filter=b.dataset.v;OD.key=''}else if(a==='add')openTTBox();
 else if(a==='clr')clearRoute(odT(b.dataset.p));
 else if(a==='snd')sendBlocked(odT(b.dataset.p),odT(b.dataset.to));
 else if(a==='prio'){const T=odT(b.dataset.p);if(T)T.prio=T.prio?0:1}else if(a==='sig'){const T=odT(b.dataset.p);if(T)T.sigHold=T.sigHold?0:1}else if(a==='plat'){const T=odT(b.dataset.p);if(T)T.platHold=T.platHold?0:1}
 else if(a==='car+'||a==='car-')odSetCars(k,a==='car+'?1:-1);
 else if(a==='build'){const i=+b.dataset.i,P=PLATS[i],T=TR[i+1];if(S.coins>=P.cost&&!S[P.k]){S.coins-=P.cost;S[P.k]=1;T.st='away';T.nx=null;T.sched=null;T.off=1;burst(200,T.y0+22);sfx('unlock');toast(P.n+' is open')}}
 else return false;sfx('click');sig='';opsRender();save();return true}
document.addEventListener('pointerdown',e=>{if(!e.target.closest('#opsDash'))return;const b=e.target.closest('button[data-od]');if(b&&odAct(e,b))e.preventDefault()});
document.addEventListener('click',e=>{if(e.detail!==0||!e.target.closest('#opsDash'))return;const b=e.target.closest('button[data-od]');if(b)odAct(e,b)});
document.addEventListener('change',e=>{const t=e.target;if(!t.closest||!t.closest('#opsDash'))return;const a=t.dataset.od,k=t.dataset.k;
 if(a==='name')TCF(k).name=t.value.trim().slice(0,24)||undefined;else if(a==='from')TCF(k).from=t.value||undefined;else if(a==='to')TCF(k).to=t.value||undefined;
 else if(a==='lim'){const v=cl(Math.round(+t.value/10)*10||100,10,100);t.value=v;TCF(k).lim=v/100}else if(a==='st')odSetStatus(k,t.value,t);else if(a==='rake'){TCF(k).rake=t.value;sfx('buy');toast(allTrains().find(x=>x.k===k).name+': '+COACH_SPECS[t.value].label)}else if(a==='loco'){if(!setLoco(k,t.value))t.value=locoOf(k).c}else if(a==='re'&&t.value)odReassign(t.dataset.no,+t.dataset.dep,t.value);else return;
 OD.key='';sig='';save();t.blur();opsRender()});
