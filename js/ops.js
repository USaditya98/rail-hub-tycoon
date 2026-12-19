// ---------- operations: service hours, frequency, trains per day, passenger limit, shop hours ----------
// Times are minutes of the day; equal start and end means open 24 hours.
const OPS=()=>S.ops||(S.ops={a:0,b:0,f:1,day:0,pax:340,sa:0,sb:0});
const hod=()=>((NOW()%1440)+1440)%1440;
const inWin=(m,a,b)=>a===b||(a<b?m>=a&&m<b:m>=a||m<b);
const svcOpen=()=>inWin(hod(),OPS().a,OPS().b);
const shopOpen=()=>inWin(hod(),OPS().sa,OPS().sb);
const dayN=()=>Math.floor(NOW()/1440);
const trToday=()=>OPS().dn===dayN()?OPS().dc||0:0;
const dayFull=()=>OPS().day>0&&trToday()>=OPS().day;
const canRun=()=>svcOpen()&&!dayFull();
function countRun(){const o=OPS(),d=dayN();if(o.dn!==d){o.dn=d;o.dc=0}o.dc++}
const paxMax=()=>OPS().pax||340;
const freqM=()=>OPS().f||1;
const hm=m=>(m=Math.floor(m),String(Math.floor(m/60)%24).padStart(2,'0')+':'+String(m%60).padStart(2,'0'));
const toM=v=>{const [h,m]=(v||'0:0').split(':').map(Number);return (h*60+(m||0))%1440};
let opsWas=null;
function opsTickUi(){if(!booted)return;const run=canRun(),sh=shopOpen(),k=run+'|'+sh;if(opsWas!=null&&k!==opsWas){const [r0,s0]=opsWas.split('|');
  if(String(run)!==r0)toast(run?'Station open · first train is on its way':dayFull()?'Daily train limit reached · no more trains today':'Service closed · trains return at '+hm(OPS().a));
  else if(String(sh)!==s0)toast(sh?'Shops are now open':'Shops closed · they open again at '+hm(OPS().sa))}opsWas=k;
 if(!$('settings').hidden)opsNow()}
function opsNow(){$('oNow').textContent='Today: '+trToday()+(OPS().day?' of '+OPS().day:'')+(trToday()===1&&!OPS().day?' train · ':' trains · ')+riders.length+' people in station · trains '+(canRun()?'running':'stopped')+' · shops '+(shopOpen()?'open':'closed')}
function opsFill(){const o=OPS();$('oSvcA').value=hm(o.a);$('oSvcB').value=hm(o.b);$('oShopA').value=hm(o.sa);$('oShopB').value=hm(o.sb);$('oDay').value=o.day;$('oPax').value=o.pax;$('oPaxV').textContent=o.pax;
 for(const b of document.querySelectorAll('#oFreq button'))b.setAttribute('aria-pressed',+b.dataset.v===o.f);opsNow()}
for(const [id,k] of [['oSvcA','a'],['oSvcB','b'],['oShopA','sa'],['oShopB','sb']])$(id).addEventListener('change',e=>{OPS()[k]=toM(e.target.value);opsNow()});
$('oDay').addEventListener('change',e=>{OPS().day=+e.target.value;opsNow()});
$('oPax').addEventListener('input',e=>{OPS().pax=+e.target.value;$('oPaxV').textContent=e.target.value});
for(const b of document.querySelectorAll('#oFreq button'))b.addEventListener('click',()=>{OPS().f=+b.dataset.v;opsFill()});
$('oReal').addEventListener('click',()=>{Object.assign(OPS(),{a:300,b:30,sa:360,sb:1320});opsFill();toast('Real-world hours: trains 05:00 to 00:30, shops 06:00 to 22:00')});
// fare paid once, at the desk or gate: base by rider type plus a share that depends on the booked train
function fareOf(r){const t=r.bty,f=t?t.fare*tierFare(t):1,base=r.type==='season'?.7:RTYPES[r.type||'commuter'].pay;return ticket()*(base+.6*f+(r.type==='business'&&t&&ncars(t)>=4?.9*f:0))*(r.type==='business'&&loungeOpen()?1.1:1)*rakeFare(t)}
// next time a projected train may run: inside service hours and under today's train limit
function svcNext(m,k){const o=OPS();let t=m;if(o.a!==o.b){const h=((t%1440)+1440)%1440;if(!inWin(h,o.a,o.b))t+=((o.a-h)%1440+1440)%1440}
 if(o.day>0&&Math.floor(t/1440)===dayN()&&trToday()+k>=o.day)t=(dayN()+1)*1440+(o.a!==o.b?o.a:0);return t}
// profit breakdown popover under Profit / min: Tickets + Shops - Coaches - Staff
const revBy=k=>{let s=0;for(const l of log)if((l[2]||0)===k)s+=l[1];return s*winS()};
const finPop=document.createElement('div');finPop.id='finPop';finPop.hidden=true;finPop.setAttribute('role','tooltip');document.body.appendChild(finPop);
let finPin=false;
function finRender(){if(finPop.hidden)return;const t=revBy(0),sh=revBy(1),pk=revBy(2),co=costMin('Trains'),st=costMin('Wages'),uk=costMin('Upkeep'),p=t+sh+pk-co-st-uk,row=(l,v,c)=>'<div class="fr"><span>'+l+'</span><b class="'+c+'">'+(c==='neg'?'−':'+')+fmt(Math.abs(v))+'</b></div>';
 let tip='';if(p<0)tip=co>t+sh+pk?'Coaches cost more than you earn. Run fewer or shorter trains, or raise ticket prices.':st>t*.5?'Staff wages are high for your income. Cut drivers or cleaners you don\'t need.':'Grow ticket sales and open more shops.';else if(co>t*.6)tip='Coaches eat most of your ticket money. Fuller trains pay better.';
 finPop.innerHTML='<div class="fh">Per minute</div>'+row('Tickets',t,'pos')+row('Shops',sh,'pos')+row('Parking',pk,'pos')+row('Coaches',-co,'neg')+row('Staff',-st,'neg')+row('Upkeep',-uk,'neg')+'<div class="fr tot"><span>Profit</span><b class="'+(p<0?'neg':'pos')+'">'+(p<0?'−':'+')+fmt(Math.abs(p))+'</b></div>'+(tip?'<p>'+tip+'</p>':'');
 const pill=document.querySelector('.pill.inc'),r=pill.getBoundingClientRect(),w=finPop.offsetWidth;finPop.style.left=Math.max(8,Math.min(innerWidth-w-8,r.left+r.width/2-w/2))+'px';finPop.style.top=(r.bottom+6)+'px'}
function finShow(on){finPop.hidden=!on;finRender()}
{const pill=document.querySelector('.pill.inc');pill.style.cursor='pointer';pill.setAttribute('tabindex','0');pill.setAttribute('aria-label','Profit per minute. Show breakdown');
 pill.addEventListener('mouseenter',()=>{if(!finPin)finShow(true)});pill.addEventListener('mouseleave',()=>{if(!finPin)finShow(false)});
 pill.addEventListener('click',e=>{e.stopPropagation();finPin=!finPin||finPop.hidden;finShow(finPin)});
 pill.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();finPin=finPop.hidden;finShow(finPin)}});
 document.addEventListener('click',()=>{if(finPin){finPin=false;finShow(false)}});addEventListener('keydown',e=>{if(e.key==='Escape'&&!finPop.hidden){finPin=false;finShow(false)}})}
