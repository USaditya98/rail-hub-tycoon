// ---------- operations hub: top bar, left/right rails, Station Telemetry & Automation panel ----------
// Desktop top bar #hubT (clock + season/temp, station + mood trend, money + rate, level + credit); left rail: Board, Tracks & Signals,
// Dispatch & Schedule, Network Heatmap, Telemetry, Finance & Loans; right rail renamed (Station Tech, Trains & Rolling Stock, Retail &
// Services, Staff & Rosters, Goals & Milestones) + Research & Dev (#rdWin). Bottom panel #telem: platform occupancy, switch
// automation, passenger throughput/efficiency, signals diagnostic, active event log. Event log EVLOG collects every toast.
const EVLOG=[],MOODH=[],THR_H=[];
{const _t=toast;toast=function(m){_t(m);try{EVLOG.unshift([hm(NOW()),String(m)]);EVLOG.length=Math.min(EVLOG.length,30)}catch(e){}}}
const SEAT={spring:28,summer:36,monsoon:26,winter:18};
const tempC=()=>{const b=SEAT[S.season]||28,h=hod()/60;return Math.round(b+5*Math.sin((h-9)/24*2*Math.PI))};
const stCode=()=>(typeof STCODE==='object'&&STCODE[cityName(S.city).replace(/ [IVX]+$/,'')])||'';
const credit=()=>Math.max(5000*cityM(),Math.round(Math.max(0,incMin())*480));
function hubSpark(a){if(a.length<2)return '';const mn=Math.min(...a),mx=Math.max(...a),r=mx-mn||1;return '<svg viewBox="0 0 60 16" width="60" height="16" aria-hidden="true"><polyline fill="none" stroke="#ffb300" stroke-width="1.6" points="'+a.map((v,i)=>(i*60/(a.length-1)).toFixed(1)+','+(14-(v-mn)/r*12).toFixed(1)).join(' ')+'"/></svg>'}
const DAYN=['SUN','MON','TUE','WED','THU','FRI','SAT'],MONN=['JAN','FEB','MAR','APR','MAY','JUNE','JULY','AUG','SEPT','OCT','NOV','DEC'];
function hubTop(){const tb=$('topbar');if(!tb)return;let el=$('hubT');if(!el){el=document.createElement('div');el.id='hubT';const b=tb.querySelector('.brand');tb.insertBefore(el,b?b.nextSibling:tb.firstChild)}
 const d=dateOf(NOW()),m=MOOD(),tr=MOODH.length>4?(m-MOODH[0]>2?'rising':m-MOODH[0]<-2?'falling':'stable'):'stable',sea=(S.season||'spring');
 const h=`<div class="hs"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 7v5l3 2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg><div><b>${DAYN[d.getDay()]}, ${d.getDate()} ${MONN[d.getMonth()]} · ${hm(NOW())}</b><small>SEASON: ${sea.toUpperCase()} · ${tempC()}°C</small></div></div>`+
  `<div class="hs"><div><b>${cityName(S.city).toUpperCase()} JUNCTION${stCode()?' ('+stCode()+')':''}</b><small>PAX SATISFACTION: ${Math.round(m)}% (${tr.toUpperCase()}) ${hubSpark(MOODH)}</small></div></div>`+
  `<div class="hs"><div><b>₹${fmt(S.coins)} <em class="${incMin()<0?'neg':''}">(${incMin()<0?'−':'+'}₹${fmt(Math.abs(incMin()))}/MIN)</em></b><small>GRADE ${(typeof GRADES!=='undefined'&&GRADES[S.grade||0])?GRADES[S.grade||0].n:'NSG-6'} · CREDIT: ₹${fmt(credit())}</small></div></div>`;
 if(el.dataset.h!==h){el.dataset.h=h;el.innerHTML=h}}
// extra top-bar tools: day/night, save, network, telemetry
(()=>{const z=$('zoom');if(!z)return;const mk=(id,title,svg,fn)=>{const b=document.createElement('button');b.type='button';b.id=id;b.title=title;b.setAttribute('aria-label',title);b.innerHTML=svg;b.addEventListener('click',e=>{e.stopPropagation();fn(b)});z.insertBefore(b,z.firstChild);return b};
 const ic=p=>'<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="'+p+'" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
 mk('hubTel','Station telemetry',ic('M4 19V9M10 19V5M16 19v-7M22 19H2'),()=>telToggle());
 mk('hubNet','Network map',ic('M5 12a7 7 0 0 1 14 0M8.5 12a3.5 3.5 0 0 1 7 0M12 16h.01'),()=>{if(typeof openNet==='function')openNet()});
 mk('hubSave','Save now',ic('M5 3h11l3 3v15H5zM8 3v6h8V3M8 21v-7h8v7'),()=>{save();toast('Game saved')});
 mk('hubDN','Day / night cycle',ic('M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10z'),b=>{const s=SET();s.night=s.night===0?1:0;b.classList.toggle('off',s.night===0);toast('Day / night cycle '+(s.night===0?'off':'on'));save()})})();
// left rail sections
(()=>{const L=$('railL');if(!L)return;const ic=p=>'<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="'+p+'" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
 const add=(n,p,fn)=>{const b=document.createElement('button');b.type='button';b.className='hubL';b.innerHTML=ic(p)+'<span>'+n+'</span>';b.title=n;b.addEventListener('click',()=>{sfx('click');fn()});L.appendChild(b)};
 const sp=L.querySelector('button span');if(sp)sp.textContent='Board';
 add('Tracks & Signals','M4 7h11l-3-3M20 17H9l3 3',()=>{if(typeof openSig==='function')openSig()});
 add('Dispatch & Schedule','M4 5h16v15H4zM4 10h16M9 3v4M15 3v4M8 14h3v3H8z',()=>openTTBox());
 add('Network Heatmap','M12 3v4M12 17v4M3 12h4M17 12h4M12 12m-3 0a3 3 0 1 0 6 0a3 3 0 1 0-6 0',()=>{if(typeof openNet==='function')openNet()});
 add('Telemetry','M3 17l5-6 4 3 6-8 3 3',()=>telToggle(true));
 add('Finance & Loans','M12 2v20M17 6H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6',()=>{openTab2('station');setTimeout(()=>{const c=document.querySelector('[data-c="fin"]');if(c)c.scrollIntoView({behavior:'smooth',block:'start'})},250)})})();
// right rail names + Research & Dev
(()=>{const R=$('railR');if(!R)return;const N={station:'Station Tech',train:'Trains & Rolling Stock',rooms:'Retail & Services',staff:'Staff & Rosters',goals:'Goals & Milestones'};
 for(const b of R.querySelectorAll('button[data-tab]')){const s=b.querySelector('span');if(s&&N[b.dataset.tab])s.textContent=N[b.dataset.tab]}
 const b=document.createElement('button');b.type='button';b.className='hubR';b.innerHTML='<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.7 3h10.6a2 2 0 0 0 1.7-3l-5-9V3M7.5 15h9" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg><span>Research & Dev</span>';b.title='Research & Dev';b.addEventListener('click',()=>{sfx('click');rdOpen()});R.appendChild(b)})();
// Research & Dev: station technology in one place
function rdItems(){const out=[];for(const u of AUTO_UP){const c=Math.round(u.cost*cityM()),own=!!S[u.k];out.push({n:u.n,d:u.d,st:own?'Installed':'₹'+fmt(c),can:!own&&S.coins>=c,own,act:()=>{if(S.coins<c||S[u.k])return;S.coins-=c;S[u.k]=1;toast(u.n+' installed')}})}
 const e=extCard();out.push({n:'Platform extension',d:e.eff.replace(/<br>.*/,''),st:e.cost!=null?'₹'+fmt(e.cost):e.lv,can:!!e.can,own:e.cost==null,act:e.act||(()=>{})});
 const dc=items('train').find(i=>i.id==='depot');if(dc)out.push({n:'Maintenance depot',d:'Loco shed with repair bays, sidings and depot movements.',st:S.depot?'Built':'₹'+fmt(dc.cost||0),can:!S.depot&&!!dc.can,own:!!S.depot,act:dc.act||(()=>{})});
 return out}
function rdOpen(){let w=$('rdWin');if(!w){w=document.createElement('div');w.id='rdWin';w.className='hubWin';document.body.appendChild(w);w.addEventListener('pointerdown',e=>{if(e.target===w){w.hidden=true;return}const b=e.target.closest('button');if(!b)return;e.preventDefault();if(b.dataset.x){w.hidden=true;return}const it=rdItems()[+b.dataset.i];if(it&&it.can){it.act();sfx('unlock');sig='';save();rdOpen()}})}
 const L=rdItems();w.innerHTML='<div class="hw"><div class="hh"><b>Research & Dev</b><button data-x="1" aria-label="Close">×</button></div><p class="hm">Station technology: signalling automation, platform length and maintenance facilities.</p>'+L.map((it,i)=>`<div class="hr"><div><b>${it.n}</b><small>${it.d}</small></div><button data-i="${i}" ${it.can?'':'disabled'} class="${it.own?'own':''}">${it.own?'✓ '+it.st:it.st}</button></div>`).join('')+'</div>';w.hidden=false}
// Station Telemetry & Automation
function telToggle(on){const s=SET();s.telem=on===true?1:on===false?0:(s.telem===0?1:0);save();telRender()}
function sigAspect(T){if(!opened(T))return 'off';if(typeof sigFailed==='function'&&sigFailed(T))return 'yel';return T.st==='in'&&!(T.hold>0)?'grn':'red'}
function telRender(){const show=(DESK||innerWidth>=860)&&SET().telem!==0&&!startOn;let el=$('telem');document.body.classList.toggle('telOn',show);if(!show){if(el)el.hidden=true;return}
 if(!el){el=document.createElement('div');el.id='telem';$('stage').appendChild(el);el.addEventListener('pointerdown',e=>{const b=e.target.closest('button,[data-sw]');if(!b)return;e.preventDefault();e.stopPropagation();if(b.dataset.x){telToggle(false);return}
  const k=b.dataset.sw;if(k==='auto'){if(S.depot){DEP().auto=DEP().auto?0:1;toast('Depot auto-send '+(DEP().auto?'on':'off'));save()}else rdOpen()}else if(k&&!S[k])rdOpen();telRender()})}
 const stl=T=>!opened(T)?['LOCKED','lk']:T.frt?['THROUGH TRAIN','oc']:T.st==='stop'||T.st==='closing'?['OCCUPIED · '+trainNo(T.ty,T.sched),'oc']:T.st==='in'?['ARRIVING','ar']:T.st==='out'?['DEPARTING','ar']:['EMPTY','em'];
 const pl=[TA,TB,TC,TD].map((T,i)=>{const [t,c]=stl(T);return `<div class="tp"><span>P${i+1}</span><i class="${c}">${t}</i></div>`}).join('');
 const sw=[['interlock','Route setting'],['autoPlat','Platform control'],['auto','Depot auto-send']].map(([k,n])=>{const on=k==='auto'?S.depot&&DEP().auto:!!S[k];return `<div class="ts"><span>${n}</span><b data-sw="${k}" class="${on?'on':''}" title="${on?'On':k==='auto'&&!S.depot?'Build the depot first':'Not installed: open Research & Dev'}"></b></div>`}).join('');
 const nH=THR_H.length>1?THR_H[THR_H.length-1].s-THR_H[0].s:0,mH=THR_H.length>1?THR_H[THR_H.length-1].m-THR_H[0].m:0,eff=nH+mH>0?Math.round(nH/(nH+mH)*100):100;
 const sg=[TA,TB,TC,TD].map((T,i)=>`<span class="sd"><i class="${sigAspect(T)}"></i>H${i+1}</span>`).join('');
 const ev=EVLOG.slice(0,4).map(([t,m])=>`<li><b>${t}</b> ${String(m).replace(/</g,'&lt;')}</li>`).join('')||'<li>No events yet</li>';
 const h=`<div class="th"><b>STATION TELEMETRY & AUTOMATION</b><button data-x="1" aria-label="Hide telemetry">×</button></div><div class="tg">`+
  `<section><h4>PLATFORM OCCUPANCY</h4><div class="tpl">${pl}</div></section>`+
  `<section><h4>SWITCH AUTOMATION</h4>${sw}</section>`+
  `<section><h4>PASSENGER THROUGHPUT</h4><div class="tt2"><b>${fmt(nH)}</b><small>passengers / last hour</small></div><div class="tbar"><i style="width:${eff}%"></i></div><small>${eff}% boarding efficiency</small></section>`+
  `<section><h4>SIGNALS DIAGNOSTIC</h4><div class="sgs">${sg}</div><small>${TR.filter(T=>opened(T)&&typeof sigFailed==='function'&&sigFailed(T)).length?'Signal failure: set routes by hand':'All signals healthy'}</small></section>`+
  `<section class="tev"><h4>ACTIVE EVENT LOG</h4><ul>${ev}</ul></section></div>`;
 if(el.dataset.h!==h){el.dataset.h=h;el.innerHTML=h}el.hidden=false}
// samplers: mood trend (every 10 game min, 24 points), throughput over the last game hour
let hubLast=-1;setInterval(()=>{try{if(startOn)return;const n=NOW();if(Math.floor(n/10)!==hubLast){hubLast=Math.floor(n/10);MOODH.push(MOOD());if(MOODH.length>24)MOODH.shift()}
 THR_H.push({t:n,s:S.served||0,m:S.missed||0});while(THR_H.length&&n-THR_H[0].t>60)THR_H.shift();if(DESK)hubTop();telRender()}catch(e){}},700);
