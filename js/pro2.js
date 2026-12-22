// ---------- professional tools: platform occupancy chart (graphical working timetable), performance KPIs, operations wording ----------
// Loaded after control.js. Daily KPI log S.kpi {d: day number, n, dsum, late, ot, ref, list:[[no,name,delay,pl]]} is filled by a delayRefund wrapper.
const KPI=()=>{const d=dayN();if(!S.kpi||S.kpi.d!==d)S.kpi={d,n:0,dsum:0,late:0,ot:0,ref:0,list:[]};return S.kpi};
{const _dr=delayRefund;delayRefund=function(T){try{const k=KPI(),dl=Math.max(0,T.delay||0);k.n++;k.dsum+=dl;if(dl>5)k.late++;else k.ot++;
 if(dl>0){const sv=typeof svcOf==='function'?svcOf(T):null;k.list.push([sv?sv.no:'',T.ty?T.ty.name:'',dl,TNUM.get(T)]);k.list.sort((a,b)=>b[2]-a[2]);k.list.length=Math.min(k.list.length,8)}}catch(e){}
 const c0=S.coins,r=_dr(T);try{if(S.coins<c0)KPI().ref+=c0-S.coins}catch(e){}return r}}
// achievements are logged, not announced
{const _t=toast;toast=function(m){const s=String(m);if(/^Achievement unlocked/i.test(s)){try{EVLOG.unshift([hm(NOW()),'Milestone: '+s.replace(/^Achievement unlocked:\s*/i,'').replace(/\s*·.*$/,'')]);EVLOG.length=Math.min(EVLOG.length,30)}catch(e){}return}return _t(m)}}

// ----- shared window shell (same look as Telemetry / Finance) -----
function proWin(id,render){let w=$(id);if(!w){w=document.createElement('div');w.id=id;w.className='hubWin proWin';document.body.appendChild(w);
 w.addEventListener('pointerdown',e=>{if(e.target===w||e.target.closest('[data-x]')){w.hidden=true;return}const b=e.target.closest('[data-a]');if(b)render(b.dataset.a)})}w.hidden=false;render();return w}

// ----- platform occupancy (Gantt): planned bars from today's timetable, live/actual overlay, conflicts in red -----
const PO={span:240,off:-60};
const typeOf=k=>{try{return allTrains().find(t=>t.k===k)}catch(e){return null}};
function poBars(){const D=dayN(),day0=D*1440,list=(ttList()||[]).filter(s=>{try{return ttRuns(s,D)}catch(e){return true}}),bars=[];
 for(const s of list){const ty=typeOf(s.k),dw=Math.max(2,(ty?ty.dwell:10)*(typeof TF==='number'?TF:1)),pl=String(s.pl),T=TR.find(t=>t.svc===pl+'@'+(day0+s.dep)),done=S.ttDone&&S.ttDone[pl+'@'+(day0+s.dep)];
  const late=T&&T.delay?T.delay:0;bars.push({s,pl,a:s.dep-dw,b:s.dep,late,live:!!(T&&T.st!=='away'),done:!!done,name:ty?ty.name:s.k})}
 const by={};for(const x of bars)(by[x.pl]=by[x.pl]||[]).push(x);for(const p in by){const v=by[p].sort((a,b)=>a.a-b.a);for(let i=1;i<v.length;i++)if(v[i].a<v[i-1].b+v[i-1].late+2){v[i].cf=v[i-1].cf=true}}return bars}
function poRender(a){if(a==='prev')PO.off-=60;else if(a==='next')PO.off+=60;else if(a==='now')PO.off=-60;else if(a&&a.startsWith('span'))PO.span=+a.slice(4);
 const w=$('poWin');if(!w||w.hidden)return;const now=((NOW()%1440)+1440)%1440,t0=now+PO.off,t1=t0+PO.span,W=880,LW=46,rowH=38,plats=TR.filter(opened).map(t=>TNUM.get(t)).sort(),H=plats.length*rowH+30,X=m=>LW+(m-t0)/(t1-t0)*(W-LW);
 const bars=poBars();let g='';const step=PO.span<=240?30:PO.span<=720?60:120;
 for(let m=Math.ceil(t0/step)*step;m<=t1;m+=step){const x=X(m);g+=`<line x1="${x}" y1="18" x2="${x}" y2="${H}" stroke="#22303a"/><text x="${x+3}" y="12" fill="#78909c" font-size="10">${hm(((m%1440)+1440)%1440)}</text>`}
 plats.forEach((p,i)=>{const y=22+i*rowH;g+=`<rect x="0" y="${y}" width="${W}" height="${rowH-4}" fill="${i%2?'#121a1f':'#0f161a'}"/><text x="8" y="${y+21}" fill="#cfd8dc" font-size="12" font-weight="700">P${p}</text>`;
  for(const x of bars){if(x.pl!==p)continue;for(const sh of [-1440,0,1440]){const a=x.a+sh,b=x.b+sh;if(b+x.late<t0||a>t1)continue;const xa=Math.max(LW,X(a)),xb=Math.min(W,X(b)),xl=Math.min(W,X(b+x.late));if(xb<=LW)continue;
   const fill=x.done?'#37474f':x.live?'#1e88e5':'#2e5a73',st=x.cf?'#ff5252':'none';
   g+=`<rect x="${xa}" y="${y+4}" width="${Math.max(2,xb-xa)}" height="${rowH-12}" rx="3" fill="${fill}" stroke="${st}" stroke-width="1.5"><title>${x.s.no} ${x.name} · P${p} · arr ${hm(((x.a%1440)+1440)%1440)} dep ${hm(x.s.dep)}${x.late?' · +'+x.late+' min':''}${x.cf?' · CONFLICT':''}</title></rect>`;
   if(x.late&&xl>xb)g+=`<rect x="${xb}" y="${y+4}" width="${xl-xb}" height="${rowH-12}" fill="url(#late)"/>`;
   if(xb-xa>34)g+=`<text x="${xa+4}" y="${y+21}" fill="#e8eef1" font-size="10" font-weight="600">${x.s.no}</text>`}}});
 const nx=X(now);if(nx>=LW&&nx<=W)g+=`<line x1="${nx}" y1="16" x2="${nx}" y2="${H}" stroke="#ffd23f" stroke-width="1.5"/><text x="${nx+3}" y="${H-4}" fill="#ffd23f" font-size="10" font-weight="700">NOW</text>`;
 const cf=bars.filter(b=>b.cf&&!b.done).length,util=plats.map(p=>{const occ=bars.filter(b=>b.pl===p).reduce((s,b)=>s+(b.b-b.a)+b.late,0),o=OPS(),svc=o.a===o.b?1440:((o.b-o.a+1440)%1440)||1440;return 'P'+p+' '+Math.min(100,Math.round(occ/svc*100))+'%'}).join(' · ');
 const btn=(a,l,on)=>`<button data-a="${a}" class="${on?'on':''}">${l}</button>`;
 w.innerHTML=`<div class="hw wide"><div class="hh"><b>Platform occupancy · graphical working timetable</b><button data-x="1" aria-label="Close">×</button></div>
 <div class="potb">${btn('prev','Earlier')}${btn('now','Now')}${btn('next','Later')}<span></span>${btn('span240','4 h',PO.span===240)}${btn('span720','12 h',PO.span===720)}${btn('span1440','24 h',PO.span===1440)}</div>
 <svg viewBox="0 0 ${W} ${H}" width="100%" style="display:block;background:#0b1114;border:1px solid #22303a;border-radius:6px"><defs><pattern id="late" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="6" height="6" fill="#5a1f1f"/><rect width="3" height="6" fill="#c62828"/></pattern></defs>${g}</svg>
 <div class="pokey"><span><i style="background:#2e5a73"></i>Planned</span><span><i style="background:#1e88e5"></i>On platform / approaching</span><span><i style="background:#37474f"></i>Departed</span><span><i class="hatch"></i>Running late</span><span><i style="border:1.5px solid #ff5252"></i>Conflict (under 2 min headway)</span></div>
 <div class="pofoot">${cf?`<b class="bad">${cf} conflicting occupation${cf>1?'s':''}</b> · reassign platforms in the Signal box or Dispatch`:'<b class="ok">No platform conflicts</b>'} · Utilisation today: ${util}</div></div>`}
function poOpen(){proWin('poWin',poRender)}

// ----- KPI dashboard -----
function kpiRender(){const w=$('kpiWin');if(!w||w.hidden)return;const k=KPI(),D=dayN();let sched=0;try{sched=(ttList()||[]).filter(s=>ttRuns(s,D)).length}catch(e){}
 const pp=k.n?Math.round(k.ot/k.n*100):100,ad=k.n?(k.dsum/k.n).toFixed(1):'0.0',life=S.sent?Math.round((S.ontime||0)/S.sent*100):100,inc=incMin(),
  thr=typeof THR_H!=='undefined'&&THR_H.length?THR_H[THR_H.length-1]:null,mood=Math.round(S.mood??75),grade=(typeof GRADES!=='undefined'&&GRADES[S.grade||0])?GRADES[S.grade||0]:{n:'NSG-6',d:''};
 const tile=(l,v,sub,cls)=>`<div class="kt ${cls||''}"><small>${l}</small><b>${v}</b><em>${sub||''}</em></div>`;
 const rows=k.list.length?k.list.map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td><td>P${r[3]}</td><td class="bad">+${r[2]} min</td></tr>`).join(''):'<tr><td colspan="4" class="mut">No delayed departures today</td></tr>';
 w.innerHTML=`<div class="hw wide"><div class="hh"><b>Performance · ${cityName(S.city)} Junction · ${grade.n} ${grade.d?'('+grade.d+')':''}</b><button data-x="1" aria-label="Close">×</button></div>
 <div class="kg">${tile('Punctuality today',pp+'%','departures within 5 min',pp>=90?'ok':pp>=75?'':'bad')}${tile('Average delay',ad+' min','per departure today')}${tile('Departures',k.n+' / '+sched,'run / scheduled today')}${tile('Late departures',k.late,'over 5 min today',k.late?'bad':'ok')}
 ${tile('Punctuality (all time)',life+'%',(S.sent||0)+' departures')}${tile('Delay refunds','₹'+fmt(k.ref),'paid today',k.ref?'bad':'')}${tile('Operating result','₹'+fmt(Math.abs(inc))+'/min',inc<0?'loss':'profit',inc<0?'bad':'ok')}${tile('Passenger satisfaction',mood+'%',mood>=80?'good':mood<40?'poor':'stable',mood<40?'bad':mood>=80?'ok':'')}
 ${tile('Passengers handled',fmt(S.served||0),'tickets sold, all time')}${tile('Throughput',thr!=null?fmt(thr.s||thr[0]||0):'—','passengers, last hour')}${tile('Platforms open',TR.filter(opened).length+' / 4','')}${tile('Automation',[S.interlock?'Interlocking':'',S.autoPlat?'Auto platform':''].filter(Boolean).join(' · ')||'Manual','')}</div>
 <h4 class="kh">Worst delays today</h4><table class="kpt"><thead><tr><th>Train</th><th>Service</th><th>Pf</th><th>Delay</th></tr></thead><tbody>${rows}</tbody></table></div>`}
function kpiOpen(){proWin('kpiWin',kpiRender)}
setInterval(()=>{try{poRender();kpiRender()}catch(e){}},2000);

// ----- rail buttons, palette entries, keys -----
(()=>{const L=$('railL');if(!L)return;const ic=p=>'<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="'+p+'" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
 const add=(n,p,fn)=>{const b=document.createElement('button');b.type='button';b.className='hubL';b.innerHTML=ic(p)+'<span>'+n+'</span>';b.title=n;b.addEventListener('click',()=>{sfx('click');fn()});L.appendChild(b)};
 add('Platform Occupancy','M3 6h7M13 6h8M3 12h4M10 12h11M3 18h10M16 18h5',poOpen);add('Performance KPIs','M4 20V10M10 20V4M16 20v-7M22 20H2',kpiOpen)})();
{const _cl=cmdList;cmdList=function(){const L=_cl();L.splice(2,0,['Platform occupancy chart','Operations',poOpen],['Performance KPIs','Operations',kpiOpen]);return L}}
CKEYS.splice(6,0,['P','Platform occupancy chart'],['K','Performance KPIs']);{const el=$('cKeys');if(el)el.innerHTML='<h4>Keyboard</h4>'+CKEYS.map(([k,d])=>'<div><kbd>'+k+'</kbd><span>'+d+'</span></div>').join('')}
addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey||(e.target.closest&&e.target.closest('input,textarea,select'))||!$('settings').hidden||(typeof startOn!=='undefined'&&startOn))return;
 const k=e.key.toLowerCase();if(k==='p'){const w=$('poWin');w&&!w.hidden?w.hidden=true:poOpen()}else if(k==='k'){const w=$('kpiWin');w&&!w.hidden?w.hidden=true:kpiOpen()}else if(e.key==='Escape'){for(const id of ['poWin','kpiWin'])if($(id))$(id).hidden=true}});
