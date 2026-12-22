// ---------- offices + phase 3 systems ----------
// Station Master / Ops office (S.smo) and RPF Post (S.rpf): built in the Station tab, drawn in the right plaza (bike rack removed).
// Finance & Loans window (#finWin, S.loan {p}), timed Research & Dev projects (S.rd {act:{k,end}, done:{}}), Network Heatmap overlay
// (HEAT), Telemetry history window (#telWin, S.telH samples every 30 game min, 48 kept).
const OFFC=[{k:'smo',n:'Station Master / Ops',c:8000,d:'Control office: passengers on late trains are looked after, so delay refunds are 25% lower, and mood improves slightly.'},
 {k:'rpf',n:'RPF Post',c:12000,d:'Railway Protection Force post: fewer chain-pulling, ticketless-travel and lost-child incidents, and mood improves slightly.'}];
const officeCards=()=>OFFC.map(o=>{const c=o.c*cityM();return S[o.k]?{id:o.k,n:o.n,lv:'Built',eff:o.d}:{id:o.k,n:o.n,lv:'Not built',eff:o.d,cost:c,tag:'Build',can:S.coins>=c,act:()=>{if(S.coins<c||S[o.k])return;S.coins-=c;S[o.k]=1;toast(o.n+' opened');save()}}});
{const _items7=items;items=function(t){const a=_items7(t);if(t!=='station')return a;const i=a.findIndex(x=>x.id==='pext');a.splice(i>=0?i+1:a.length,0,...officeCards());return a}}
{const _dr=delayRefund;delayRefund=function(T){if(S.smo)T.fares=(T.fares||0)*.75;return _dr(T)}}
for(const id of ['chain','tte','child'])try{const it=INCS.find(x=>x.id===id);if(it){const w0=it.w;it.w=()=>S.rpf&&Math.random()<.4?null:w0()}}catch(e){}
bike=function(){};
function office(x,y,w,name,col){box(x+2,y+3,w,40,4,'rgba(0,0,0,.15)');box(x,y,w,40,4,MIN?'#e2e5e3':'#d7ccc8','#8d6e63',1.2);box(x,y,w,10,3,MIN?'#cfd5d2':col);
 for(let i=0;i<3;i++)box(x+8+i*(w-22)/2.4,y+16,12,10,2,'#90caf9');box(x+w/2-6,y+26,12,14,2,'#6d4c41');txt(name,x+w/2,y+7.6,5.6,'#fff','center',700)}
{const _od2=outsideDecor;outsideDecor=function(){_od2();try{if(S.smo)office(452,730,66,'STATION MASTER / OPS','#1565c0');else{ctx.setLineDash([3,3]);ctx.strokeStyle='rgba(84,110,122,.5)';ctx.strokeRect(452,730,66,40);ctx.setLineDash([])}
 if(S.rpf)office(524,730,62,'RPF POST','#b71c1c');else{ctx.setLineDash([3,3]);ctx.strokeStyle='rgba(84,110,122,.5)';ctx.strokeRect(524,730,62,40);ctx.setLineDash([])}
 if(HEAT)heatDraw()}catch(e){}}}
// ---------- Finance & Loans ----------
const LOAN=()=>S.loan||(S.loan={p:0});
const loanRate=.06;// per game day on the outstanding amount
const loanRoom=()=>Math.max(0,credit()-LOAN().p);
setInterval(()=>{try{if(startOn||!SPEED)return;const L=LOAN();if(L.p<=0)return;const i=L.p*loanRate/1440*SPEED*.5;if(S.coins>=i)spend(i,'Interest');else L.p+=i}catch(e){}},500);
function finOpen(){let w=$('finWin');if(!w){w=document.createElement('div');w.id='finWin';w.className='hubWin';document.body.appendChild(w);w.addEventListener('pointerdown',e=>{if(e.target===w){w.hidden=true;return}const b=e.target.closest('button');if(!b)return;e.preventDefault();const a=b.dataset.a,L=LOAN();
  if(a==='x'){w.hidden=true;return}
  if(a&&a[0]==='t'){const amt=Math.floor(loanRoom()*(+a.slice(1))/100);if(amt<=0){toast('No credit available');return}S.coins+=amt;L.p+=amt*1.02;toast('Loan of ₹'+fmt(amt)+' approved (2% fee)');sfx('buy')}
  if(a==='r'||a==='ra'){const amt=Math.min(S.coins,a==='ra'?L.p:L.p/4);if(amt<=0){toast('Nothing to repay');return}S.coins-=amt;L.p=Math.max(0,L.p-amt);toast('Repaid ₹'+fmt(amt));sfx('click')}
  save();finRenderW()})}w.hidden=false;finRenderW()}
function finRenderW(){const w=$('finWin');if(!w||w.hidden)return;const L=LOAN(),r=[['Tickets',revBy(0)],['Shops & services',revBy(1)],['Parking',revBy(2)]],c=[['Trains (running cost)',costMin('Trains')],['Wages',costMin('Wages')],['Upkeep',costMin('Upkeep')],['Loan interest',costMin('Interest')]];
 const row=([n,v])=>`<div class="fr"><span>${n}</span><b>₹${fmt(v)}/min</b></div>`;
 const h=`<div class="hw"><div class="hh"><b>Finance & Loans</b><button data-a="x" aria-label="Close">×</button></div>
 <div class="fg"><section><h4>Revenue</h4>${r.map(row).join('')}</section><section><h4>Costs</h4>${c.map(row).join('')}</section></div>
 <div class="fr tot"><span>Operating profit</span><b class="${incMin()<0?'neg':''}">₹${fmt(incMin())}/min</b></div>
 <h4>Credit facility</h4><div class="fr"><span>Credit limit (8 h of profit)</span><b>₹${fmt(credit())}</b></div><div class="fr"><span>Outstanding loan</span><b>₹${fmt(L.p)}</b></div><div class="fr"><span>Interest</span><b>6% per day · ₹${fmt(L.p*loanRate/1440)}/min</b></div>
 <div class="fb"><button data-a="t25">Borrow 25% · ₹${fmt(loanRoom()*.25)}</button><button data-a="t50">Borrow 50%</button><button data-a="t100">Borrow 100%</button></div>
 <div class="fb"><button data-a="r" ${L.p>0?'':'disabled'}>Repay 25%</button><button data-a="ra" ${L.p>0?'':'disabled'}>Repay all</button></div>
 <p class="hm">Loans carry a 2% arrangement fee. Interest is charged every minute; if cash runs out it is added to the loan.</p></div>`;
 if(w.dataset.h!==h){w.dataset.h=h;w.innerHTML=h}}
// ---------- Research & Dev: timed projects ----------
const RD=()=>S.rd||(S.rd={act:null,done:{}});
const RDP=[{k:'interlock',n:'Interlocking',c:25000,m:120,d:'Automatic route setting: arriving trains no longer wait at the home signal for you.',set:()=>S.interlock=1,has:()=>!!S.interlock},
 {k:'autoPlat',n:'Auto platform control',c:150000,m:240,d:'Moves a train to a free platform automatically when its own platform is still occupied.',set:()=>S.autoPlat=1,has:()=>!!S.autoPlat},
 {k:'pdm',n:'Predictive maintenance',c:60000,m:180,d:'Condition monitoring on every rake: 20% less wear per trip.'},
 {k:'pis',n:'Passenger information system',c:40000,m:120,d:'Live displays and SMS alerts: station mood improves steadily.'},
 {k:'eet',n:'Energy-efficient traction',c:90000,m:240,d:'Regenerative braking and optimised driving: running costs 10% lower.'},
 {k:'dyn',n:'Dynamic pricing',c:120000,m:300,d:'Peak-hour fares: tickets 5% dearer during rush hours.'}];
const rdHas=k=>{const p=RDP.find(x=>x.k===k);return p&&p.has?p.has():!!RD().done[k]};
setInterval(()=>{try{const r=RD();if(r.act&&NOW()>=r.act.end){const p=RDP.find(x=>x.k===r.act.k);r.done[r.act.k]=1;if(p&&p.set)p.set();toast('Research complete: '+(p?p.n:r.act.k));r.act=null;save();sig=''}
 if(rdHas('pis')&&svcOpen()&&SPEED&&typeof S.mood==='number')S.mood=Math.min(100,S.mood+.01*SPEED)}catch(e){}},1000);
{const _sp=spend;spend=function(a,l){return _sp(l==='Trains'&&rdHas('eet')?a*.9:a,l)}}
{const _fo2=fareOf;fareOf=function(r){const v=_fo2(r);return rdHas('dyn')&&/rush/i.test(period(NOW()).n)?v*1.05:v}}
{const _tt3=tickTrain,ps=new Map();tickTrain=function(T,dt){_tt3(T,dt);const was=ps.get(T);ps.set(T,T.st);if(was==='closing'&&T.st==='out'&&rdHas('pdm')&&T.ty&&S.wear)S.wear[T.ty.k]=Math.max(0,(S.wear[T.ty.k]||0)-.5)}}
rdItems=function(){const r=RD(),out=RDP.map(p=>{const own=rdHas(p.k),act=r.act&&r.act.k===p.k,c=Math.round(p.c*cityM());
  return {n:p.n,d:p.d+' · '+durTxt(p.m)+' research',st:own?'Installed':act?'Researching · '+durTxt(Math.max(0,Math.ceil(r.act.end-NOW())))+' left':'₹'+fmt(c),own,can:!own&&!r.act&&S.coins>=c,act:()=>{if(S.coins<c||r.act||own)return;S.coins-=c;r.act={k:p.k,end:NOW()+p.m};toast('Research started: '+p.n)}}});
 const e=extCard();out.push({n:'Platform extension (construction)',d:e.eff.replace(/<br>.*/,''),st:e.cost!=null?'₹'+fmt(e.cost):e.lv,can:!!e.can,own:e.cost==null,act:e.act||(()=>{})});
 const dc=items('train').find(i=>i.id==='depot');if(dc)out.push({n:'Maintenance depot (construction)',d:'Loco shed with repair bays, sidings and depot movements.',st:S.depot?'Built':'₹'+fmt(dc.cost||0),can:!S.depot&&!!dc.can,own:!!S.depot,act:dc.act||(()=>{})});
 return out};
setInterval(()=>{try{const w=$('rdWin');if(w&&!w.hidden&&RD().act)rdOpen();finRenderW();telRenderW()}catch(e){}},2000);
// ---------- Network Heatmap overlay ----------
let HEAT=false;
function heatDraw(){const g=new Map(),C=24;for(const r of riders){if(r.x==null)continue;const k=Math.floor(r.x/C)+','+Math.floor(r.y/C);g.set(k,(g.get(k)||0)+1)}
 for(const [k,n] of g){const [i,j]=k.split(',').map(Number),t=Math.min(1,n/6);ctx.fillStyle=`rgba(${Math.round(255*Math.min(1,t*2))},${Math.round(200*(1-t))},40,${.18+.35*t})`;ctx.fillRect(i*C,j*C,C,C)}
 for(const [i,T] of [TA,TB,TC,TD].entries()){if(!opened(T))continue;const isl=i<2?[70,140]:[-120,-50],n=riders.filter(r=>r.y>isl[0]&&r.y<isl[1]).length;box(IL+6,isl[0]+(i%2?2:isl[1]-isl[0]-12),70,10,2,'rgba(17,22,26,.85)');txt('Island '+(i<2?1:2)+': '+n+' waiting',IL+41,isl[0]+(i%2?9.5:isl[1]-isl[0]-4.5),5.8,'#ffd23f','center',700)}}
// ---------- Telemetry history ----------
const TELH=()=>S.telH||(S.telH=[]);let telLastT=-1;
setInterval(()=>{try{if(startOn)return;const n=NOW(),b=Math.floor(n/30);if(b===telLastT)return;telLastT=b;const h=TELH(),ot=S.sent?Math.round((S.ontime||0)/S.sent*100):100;
 const nH=THR_H.length>1?THR_H[THR_H.length-1].s-THR_H[0].s:0;h.push({t:n,rev:Math.round(revMin()),pr:Math.round(incMin()),ot,px:nH});if(h.length>48)h.shift()}catch(e){}},2000);
function chartSvg(a,k,col,lab,suf){if(a.length<2)return `<div class="ch"><b>${lab}</b><small>Collecting data…</small></div>`;const v=a.map(x=>x[k]),mn=Math.min(...v,0),mx=Math.max(...v,1),r=mx-mn||1,W=300,H=70;
 const pts=v.map((y,i)=>(i*W/(v.length-1)).toFixed(1)+','+(H-4-(y-mn)/r*(H-8)).toFixed(1)).join(' ');return `<div class="ch"><b>${lab} <em>${fmt(v[v.length-1])}${suf}</em></b><svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"><polyline points="${pts}" fill="none" stroke="${col}" stroke-width="2"/></svg><small>${hm(a[0].t)} → ${hm(a[a.length-1].t)}</small></div>`}
function telOpenW(){let w=$('telWin');if(!w){w=document.createElement('div');w.id='telWin';w.className='hubWin';document.body.appendChild(w);w.addEventListener('pointerdown',e=>{if(e.target===w||e.target.closest('[data-x]')){w.hidden=true}})}w.hidden=false;telRenderW()}
function telRenderW(){const w=$('telWin');if(!w||w.hidden)return;const h=TELH();const html=`<div class="hw wide"><div class="hh"><b>Telemetry · last 24 game hours</b><button data-x="1" aria-label="Close">×</button></div><div class="chs">${chartSvg(h,'rev','#2f80ed','Revenue','/min')}${chartSvg(h,'pr','#2fa86b','Operating profit','/min')}${chartSvg(h,'ot','#ffb300','On-time departures','%')}${chartSvg(h,'px','#8e44ad','Passengers per hour','')}</div><p class="hm">Sampled every 30 game minutes.</p></div>`;if(w.dataset.h!==html){w.dataset.h=html;w.innerHTML=html}}
// left rail: point Network Heatmap / Telemetry / Finance at the new tools
setTimeout(()=>{for(const b of document.querySelectorAll('#railL .hubL')){const n=b.textContent.trim(),c=b.cloneNode(true);b.replaceWith(c);
 c.addEventListener('click',()=>{sfx('click');if(n==='Tracks & Signals'&&typeof openSig==='function')openSig();else if(n==='Dispatch & Schedule')openTTBox();else if(n==='Network Heatmap'){HEAT=!HEAT;if(HEAT&&typeof vduSet==='function')vduSet(false);toast('Heatmap '+(HEAT?'on: passenger crowding shown on the station view':'off'))}else if(n==='Telemetry'){telOpenW()}else if(n==='Finance & Loans')finOpen()})}},0);
// automation cards in the Trains tab go through Research & Dev (no instant install)
{const _items8=items;items=function(t){const a=_items8(t);if(t!=='train')return a;return a.map(i=>{if(!/^au_/.test(i.id)||i.cost==null)return i;const k=i.id.slice(3),r=RD(),act=r.act&&r.act.k===k;
 return {...i,lv:act?'Researching':'Manual',eff:i.eff+'<br>Research it in Research & Dev.',cost:undefined,tag:undefined,label:act?'In progress':'Open R&D',can:true,act:()=>rdOpen()}})}}
