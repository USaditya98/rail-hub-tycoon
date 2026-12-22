// ---------- Train Signal Register, delay cause codes, Indian Railways terminology ----------
// Loaded after pro2.js. Each passenger train's trip is followed in T._r (svc, line clear, arrival, causes seen); on departure (delayRefund wrapper)
// a row is written to S.tsr (last 300). Cause codes are inferred from what held the train. SET().term 'std' | 'ir' switches wording.
const DCAUSE={LATE:'Late running of incoming rake',TRAF:'Traffic: route or platform occupied',OPTG:'Operating: signal not taken off in time',CREW:'Crew not available',
 SIG:'Signal held',SNT:'S&T failure',FOG:'Fog / low visibility',INC:'Unusual occurrence',PAX:'Commercial: extended dwell'};
const DPRI=['SNT','INC','CREW','OPTG','TRAF','SIG','FOG','LATE','PAX'];
const tsrDay=()=>{const d=dateOf(NOW());return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
function svcOf(T){if(!T.svc)return null;const [pl,m]=String(T.svc).split('@');const d=((+m%1440)+1440)%1440;try{return (ttList()||[]).find(x=>String(x.pl)===pl&&x.dep===d)||null}catch(e){return null}}
function tsrTrip(T){if(!T.svc)return null;if(!T._r||T._r.svc!==T.svc)T._r={svc:T.svc,c:new Set(),lc:null,arr:null,d0:T.delay||0};return T._r}
setInterval(()=>{try{for(const T of TR){if(T.frt)continue;const r=tsrTrip(T);if(!r)continue;
 if(r.d0>0)r.c.add('LATE');if(T.awaitRoute)r.c.add('OPTG');if(T.crewWait)r.c.add('CREW');if(T.rw)r.c.add('TRAF');if(T.sigHold)r.c.add('SIG');
 try{if(sigFailed(T))r.c.add('SNT')}catch(e){}if(S.isFoggy&&T.st!=='away')r.c.add('FOG');if(typeof INC!=='undefined'&&INC&&INC.T===T)r.c.add('INC');
 if(T.st==='in'&&r.lc==null)r.lc=NOW();if((T.st==='stop'||T.st==='closing')&&r.arr==null)r.arr=NOW()}}catch(e){}},500);
{const _dr=delayRefund;delayRefund=function(T){try{const r=T._r,s=svcOf(T)||{no:T.ty&&T.sched!=null&&typeof trainNo==='function'?trainNo(T.ty,T.sched):''};if(r&&T.svc&&!T.frt){const dl=Math.max(0,T.delay||0),ty=T.ty||{},dw=(ty.dwell||10)*(typeof TF==='number'?TF:1);
  let c='';if(dl>0){c=DPRI.find(k=>r.c.has(k))||'PAX'}
  S.tsr=S.tsr||[];S.tsr.unshift({d:tsrDay(),no:s.no,n:ty.name||'',fr:s.from||'',to:s.to||'',pl:TNUM.get(T),sa:(T.sched??NOW())-dw,aa:r.arr,lc:r.lc,sd:T.sched??NOW(),ad:NOW(),dl,c});
  if(S.tsr.length>300)S.tsr.length=300;T._r=null}}catch(e){}return _dr(T)}}

// ----- register window (view only, no export) -----
const TSRV={late:false};const mm=m=>m==null?'—':hm(((Math.round(m)%1440)+1440)%1440);
function tsrRender(a){if(a==='late')TSRV.late=!TSRV.late;const w=$('tsrWin');if(!w||w.hidden)return;
 const rows=(S.tsr||[]).filter(r=>!TSRV.late||r.dl>5).slice(0,80),today=tsrDay(),td=(S.tsr||[]).filter(r=>r.d===today),bc={};
 for(const r of td)if(r.dl>0&&r.c)bc[r.c]=(bc[r.c]||0)+r.dl;const tot=Object.values(bc).reduce((a,b)=>a+b,0)||1;
 const ana=Object.entries(bc).sort((a,b)=>b[1]-a[1]).map(([k,v])=>`<div class="tca"><span>${k}</span><i style="width:${Math.round(v/tot*100)}%"></i><b>${v} min</b><em>${DCAUSE[k]}</em></div>`).join('')||'<p class="mut">No delay minutes recorded today.</p>';
 const tr=rows.map(r=>`<tr class="${r.dl>5?'late':r.dl>0?'warn':''}"><td>${r.no}</td><td>${r.n}</td><td>${r.fr||''}${r.to?' → '+r.to:''}</td><td>P${r.pl}</td><td>${mm(r.sa)}</td><td>${mm(r.aa)}</td><td>${mm(r.lc)}</td><td>${mm(r.sd)}</td><td>${mm(r.ad)}</td><td>${r.dl?'+'+r.dl:'RT'}</td><td>${r.c||''}</td></tr>`).join('')
  ||'<tr><td colspan="11" class="mut">No departures recorded yet.</td></tr>';
 w.innerHTML=`<div class="hw wide"><div class="hh"><b>Train Signal Register · ${cityName(S.city)} Junction (${typeof STCODE!=='undefined'&&STCODE[cityName(S.city)]||''})</b><button data-x="1" aria-label="Close">×</button></div>
 <div class="potb"><button data-a="late" class="${TSRV.late?'on':''}">Late only (over 5 min)</button></div>
 <div class="tsrw"><table class="kpt tsr"><thead><tr><th>Train</th><th>Service</th><th>Route</th><th>Pf</th><th>Sch arr</th><th>Act arr</th><th>LC / signal off</th><th>Sch dep</th><th>Act dep</th><th>Late</th><th>Cause</th></tr></thead><tbody>${tr}</tbody></table></div>
 <h4 class="kh">Delay analysis today · minutes by cause</h4><div class="tcl">${ana}</div>
 <p class="pofoot">RT = right time. Cause is the first recorded reason in priority order: S&T failure, unusual occurrence, crew, operating, traffic, signal held, fog, late incoming rake, commercial (dwell).</p></div>`}
function tsrOpen(){proWin('tsrWin',tsrRender)}
setInterval(()=>{try{tsrRender()}catch(e){}},2000);
(()=>{const L=$('railL');if(!L)return;const b=document.createElement('button');b.type='button';b.className='hubL';b.title='Train Signal Register';
 b.innerHTML='<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M6 3h9l3 3v15H6zM9 9h6M9 13h6M9 17h4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg><span>Signal Register</span>';
 b.addEventListener('click',()=>{sfx('click');tsrOpen()});L.appendChild(b)})();
{const _cl=cmdList;cmdList=function(){const L=_cl();L.splice(2,0,['Train Signal Register','Operations',tsrOpen]);return L}}
CKEYS.splice(8,0,['R','Train Signal Register']);
addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey||(e.target.closest&&e.target.closest('input,textarea,select'))||!$('settings').hidden||(typeof startOn!=='undefined'&&startOn))return;
 if(e.key==='r'||e.key==='R'){const w=$('tsrWin');w&&!w.hidden?w.hidden=true:tsrOpen()}else if(e.key==='Escape'&&$('tsrWin'))$('tsrWin').hidden=true});

// ----- terminology: Standard or Railway (Indian Railways) wording on screen and on the map -----
const IRT=[[/Tap to let in/g,'Take off home signal'],[/\bLet in\b/g,'Take off signal'],[/\blet in\b/g,'take off signal for'],[/Clear main line/g,'Grant line clear'],[/Main line cleared/g,'Line clear granted'],
 [/Signal box/g,'SM panel'],[/signal box/g,'SM panel'],[/Route set for/g,'Signal taken off for'],[/waiting for a route/g,'awaiting signal'],[/Non-stop/g,'Run-through'],[/Through train/g,'Run-through train'],
 [/On time/g,'Right time'],[/on time/g,'right time'],[/Platform change/g,'Platform altered']];
const irOn=()=>CSET('term')==='ir';const irTx=s=>{for(const [a,b] of IRT)s=s.replace(a,b);return s};
{const _tx=txt;txt=function(s,...r){return _tx(irOn()&&typeof s==='string'?irTx(s):s,...r)}}
{const _t=toast;toast=function(m){return _t(irOn()?irTx(String(m)):m)}}
function irWalk(n){if(!irOn())return;const w=document.createTreeWalker(n||document.body,NodeFilter.SHOW_TEXT,{acceptNode:x=>x.parentElement&&/^(SCRIPT|STYLE|TEXTAREA|INPUT)$/.test(x.parentElement.tagName)?2:1});
 let t;while((t=w.nextNode())){const v=t.nodeValue,o=irTx(v);if(o!==v)t.nodeValue=o}}
new MutationObserver(ms=>{if(!irOn())return;for(const m of ms){if(m.type==='characterData')irWalk(m.target.parentElement||document.body);else for(const a of m.addedNodes)if(a.nodeType===1)irWalk(a);else if(a.nodeType===3&&a.parentElement)irWalk(a.parentElement)}})
 .observe(document.body,{childList:true,subtree:true,characterData:true});
(()=>{const g=document.querySelector('#settings .sbody section[data-tab="Gameplay"]');if(!g)return;const d=document.createElement('div');d.className='srow';
 d.innerHTML='<span>Terminology</span><div class="seg" id="cTerm"><button type="button" data-v="std">Standard</button><button type="button" data-v="ir">Railway (IR)</button></div>';
 const note=document.createElement('p');note.className='snote';note.textContent='Railway uses Indian Railways terms: take off signal, grant line clear, SM panel, right time, run-through.';
 g.insertBefore(note,g.children[1]);g.insertBefore(d,note);const el=$('cTerm'),paint=()=>{for(const b of el.children)b.setAttribute('aria-pressed',b.dataset.v===(CSET('term')||'std'))};
 el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;SET().term=b.dataset.v;paint();save();if(b.dataset.v==='ir')irWalk();else location.reload()});paint();
 const _os=openSettings;openSettings=function(){_os();paint()}})();
irWalk();
