// ---------- train log ----------
const TLOG=[];let ttView='dep';
function dayStat(){const d=Math.floor(NOW()/1440);if(!S.day||S.day.d!==d){if(S.day)S.yday=S.day;S.day={d,by:{},frt:0,alight:0,canc:0,chg:0}}return S.day}
function byT(n){const st=dayStat();return st.by[n]||(st.by[n]={dep:0,brd:0,late:0,canc:0,lateMin:0})}
function tlog(kind,o){TLOG.unshift({t:NOW(),kind,...o});if(TLOG.length>80)TLOG.length=80}
function logDep(T){const b=byT(T.ty.name);b.dep++;b.brd+=T.boarded||0;if(T.delay>=3){b.late++;b.lateMin+=T.delay}tlog('dep',{name:T.ty.name,col:T.ty.col,pl:TNUM.get(T),dest:T.dest,brd:T.boarded||0,fc:T.bfc||0,delay:T.delay||0,seats:Math.round(F.cap(S.lv.cap)*T.ty.seat*tierSeat(T.ty))})}
function logArr(T,n){dayStat().alight+=n;tlog('arr',{name:T.ty.name,col:T.ty.col,pl:TNUM.get(T),dest:T.dest,off:n,delay:T.delay||0})}
function logCanc(T,ty,why){byT(ty.name).canc++;dayStat().canc++;tlog('canc',{name:ty.name,col:ty.col,pl:TNUM.get(T),dest:T.dest,why,sched:T.sched})}
function logFrt(T,f){dayStat().frt++;tlog('frt',{name:'Freight',col:'#8b2e2e',pl:TNUM.get(T),wag:f.n})}
function logChg(A,B){dayStat().chg++;tlog('chg',{name:B.nx?B.nx.name:'Train',col:B.nx?B.nx.col:'#999',pl:TNUM.get(B),from:TNUM.get(A),dest:B.dest,sched:B.sched})}
function renderLog(){const tr=TLOG.slice(0,40).map(e=>{const d=e.kind==='dep'?'<b>Departed</b> to '+e.dest+' · '+e.brd+'/'+e.seats+' riders'+(e.fc?' ('+e.fc+' first class)':'')+(e.delay?' · <b>+'+e.delay+' min late</b>':' · on time'):
  e.kind==='arr'?'<b>Arrived</b> · '+e.off+' got off'+(e.delay?' · running '+e.delay+' min late':''):
  e.kind==='canc'?'<b>Cancelled</b> '+clk(e.sched)+' to '+e.dest+' · '+e.why:
  e.kind==='frt'?'<b>Freight passed</b> · '+e.wag+' wagons, did not stop':
  '<b>Platform change</b> '+clk(e.sched)+' to '+e.dest+' · '+e.from+' → '+e.pl;
  return '<tr><td>'+clk(e.t)+'</td><td class="tn"><i style="background:'+e.col+'"></i>'+e.name+'</td><td class="pl">'+e.pl+'</td><td class="ev">'+d+'</td></tr>'}).join('');
 $('ttLog').innerHTML=tr?'<table><thead><tr><th>Time</th><th>Train</th><th>Plat.</th><th>What happened</th></tr></thead><tbody>'+tr+'</tbody></table>':'<p class="ttsum">No train movements yet this session. Arrivals, departures, cancellations, platform changes and freight trains will appear here.</p>'}
function renderDay(){const st=dayStat(),rows=Object.entries(st.by).sort((a,b)=>b[1].dep-a[1].dep);let D=0,B=0,Lt=0,C=0,LM=0;
 const body=rows.map(([n,b])=>{D+=b.dep;B+=b.brd;Lt+=b.late;C+=b.canc;LM+=b.lateMin;return '<tr><td class="tn">'+n+'</td><td class="num">'+b.dep+'</td><td class="num">'+fmt(b.brd)+'</td><td class="num">'+b.late+'</td><td class="num">'+b.canc+'</td></tr>'}).join('');
 const ot=D?Math.round(100*(D-Lt)/D):100,y=S.yday,yd=y?Object.values(y.by).reduce((a,b)=>a+b.dep,0):0;
 $('ttDay').innerHTML='<table><thead><tr><th>Train</th><th style="text-align:right">Runs</th><th style="text-align:right">Riders</th><th style="text-align:right">Late</th><th style="text-align:right">Cancelled</th></tr></thead><tbody>'+(body||'<tr><td colspan="5" class="ev">No departures yet today.</td></tr>')+(rows.length?'<tr class="tot"><td>Total</td><td class="num">'+D+'</td><td class="num">'+fmt(B)+'</td><td class="num">'+Lt+'</td><td class="num">'+C+'</td></tr>':'')+'</tbody></table>'+
  '<p class="ttsum">'+fmtDate(st.d*1440)+' so far: on time '+ot+'% (under 3 min late)'+(Lt?' · average delay '+(LM/Lt).toFixed(1)+' min':'')+' · freight trains '+st.frt+' · platform changes '+st.chg+' · '+fmt(st.alight)+' riders arrived'+(y?'<br>Yesterday: '+yd+' departures, '+y.frt+' freight trains, '+y.canc+' cancelled.':'')+'</p>'}
function setTTView(v){ttView=v;for(const b of document.querySelectorAll('#tt .ttv button'))b.setAttribute('aria-selected',b.dataset.v===v);$('ttDep').hidden=v!=='dep';$('ttLog').hidden=v!=='log';$('ttDay').hidden=v!=='day';$('ttTitle').textContent=v==='dep'?'Departures':v==='log'?'Train log':'Today';renderTT()}
for(const b of document.querySelectorAll('#tt .ttv button'))b.addEventListener('click',()=>{sfx('click');setTTView(b.dataset.v)});
function renderTT(){if($('tt').hidden)return;const now=NOW();$('ttClock').textContent=clk(now);$('ttPer').textContent=fmtDate(now)+' · '+(CEV?CEV.n:period(now).n)+(SEA?' · '+SEA.n:'');
 if(ttView==='log'){renderLog();return}if(ttView==='day'){renderDay();return}
 $('ttRows').innerHTML=timetable().map(e=>{const st=e.s==='x'?['late','Cancelled']:e.crew?['late','No driver']:e.s==='b'?['b','Boarding']:e.s==='a'?['a','Arriving']:e.s==='c'?['d','Departing']:e.s==='d'?['d','Departed']:e.delay?[e.delay>=6?'late':'warn','<span class="bdg">+'+e.delay+'</span> Exp '+clk(e.dep)]:e.s==='due'?['a','Due']:['ok','On time'];
  return '<tr><td>'+clk(e.sched)+'</td><td class="tn"><i style="background:'+e.ty.col+'"></i><b class="tno">'+trainNo(e.ty,e.sched)+'</b> '+e.ty.name+(e.chg?' <span class="pcb">Pf '+e.chg+' → '+e.pl+'</span>':'')+'</td><td class="to">'+e.dest+'</td><td class="pl'+(e.chg?' chg':'')+'">'+e.pl+''+'</td><td class="st '+st[0]+'">'+st[1]+'</td></tr>'}).join('')}
function setTT(on){$('tt').hidden=!on;$('bTT').classList.toggle('on',on);$('bTT').setAttribute('aria-pressed',on);S.tt=on?1:0;renderTT()}
$('bTT').addEventListener('click',()=>{sfx('click');setTT($('tt').hidden)});
$('ttX').addEventListener('click',()=>setTT(false));
const ANNQ=[];let annUntil=0,annHide=0,lastAnn='';
function xferRiders(from,to,n){for(const r of riders){if(n<=0)break;if(r.st==='plat'&&(r.isl||1)===from&&Math.random()<.6){const e=pick(LAY.e);r.st='xfer';r.hurry=1;r.to=to;r.path=[[e+Math.random()*16-8,from===2?-80:110]];n--}}}
function platChange(){return;if(!S.plat2)return;const now=NOW(),open=TR.filter(T=>opened(T)&&T.st==='away'&&T.nx&&!T.nx.special&&T.sched!=null&&!T.q2&&!T.chgFrom&&T.dep-(T.nx.dwell*TF)-ARR>now+1.5);if(open.length<2)return;
 const late=open.filter(T=>T.delay>=2);if(late.length&&Math.random()<.3){const A=pick(late),B=pick(open.filter(T=>T!==A));swapPlat(A,B,'late');return}
 if(Math.random()<.035){const A=pick(open),B=pick(open.filter(T=>T!==A));swapPlat(A,B,'ops')}}
function swapPlat(A,B,why){const pa=TNUM.get(A),pb=TNUM.get(B),K=['nx','seq','dest','sched','delay','dep','svc','prio'],a={},b={};for(const k of K){a[k]=A[k];b[k]=B[k]}
 for(const k of K){A[k]=b[k];B[k]=a[k]}A.chgFrom=pb;B.chgFrom=pa;
 for(const T of [A,B]){const md=NOW()+ARR+(T.nx.dwell*TF)+.6;if(T.dep<md){const x=Math.ceil(md-T.dep);T.delay+=x;T.dep+=x}}
 logChg(A,B);logChg(B,A);announceChange(B,pa,why);announceChange(A,pb,why);followTrain(A);followTrain(B);S.pchg=(S.pchg||0)+1}
function movePlat(A,B,why,kd){const pa=TNUM.get(A),bd=Math.max(B.delay,kd||0);B.q2={nx:B.nx,seq:B.seq,dest:B.dest,sched:B.sched,delay:bd,dep:B.sched+bd,chgFrom:B.chgFrom,svc:B.svc};
 Object.assign(B,{nx:A.nx,seq:A.seq,dest:A.dest,sched:A.sched,delay:0,dep:A.sched,chgFrom:pa,svc:A.svc});A.svc=null;
 A.block=A.dep;A.nx=null;announceChange(B,pa,why);
 followTrain(B);S.pchg=(S.pchg||0)+1}
function announceChange(T,from,why){const ty=T.nx;if(!ty)return;const pl=TNUM.get(T);
 const head='Platform change · now Platform '+pl;
 const short='The '+clk(T.sched)+' '+trainNo(ty,T.sched)+' '+ty.name+' to '+T.dest+' will now depart from platform '+pl+', not platform '+from+(T.delay?'. Expected '+clk(T.dep)+'.':'.');
 const speech='Attention please. Platform alteration. The '+clk(T.sched).replace(':',' ')+' '+ty.name+' service to '+T.dest+' will now depart from platform '+pl+', not platform '+from+'. '+(why==='late'?'This is due to the late running of a service. ':'This is due to operational reasons. ')+(T.delay?'This service is expected to depart at '+clk(T.dep).replace(':',' ')+'. ':'')+'Passengers for '+T.dest+', please make your way to platform '+pl+'.';
 {const [en,hn]=irSay('chg',T,ty,{from});pushAnn(T,head,short,en,true,hn)}}
function announce(T,ty,late,again,why){if(!ty||!opened(T))return;const pl=TNUM.get(T),m=late===1?'minute':'minutes';
 const head=(again?'Late arrival':'Delay')+' · Platform '+pl;
 const short='The '+clk(T.sched)+' '+trainNo(ty,T.sched)+' '+ty.name+' to '+T.dest+' is '+(again?'now ':'')+'delayed by about '+late+' '+m+(why?' due to '+why:'')+'. Now expected '+clk(T.dep)+'.';
 const speech='Attention please. The '+clk(T.sched).replace(':',' ')+' '+ty.name+' service to '+T.dest+', from platform '+pl+', is '+(again?'now ':'')+'delayed by approximately '+late+' '+m+'. '+(why?'This is due to '+why+'. ':'')+'We apologise for any inconvenience this may cause.';
 {const [en,hn]=irSay('late',T,ty,{late});pushAnn(T,head,short,en,false,hn)}}
function pushAnn(T,head,short,speech,front,hi){if(T)for(let i=ANNQ.length-1;i>=0;i--)if(ANNQ[i].T===T)ANNQ.splice(i,1);if(ANNQ.length>=4)ANNQ.pop();const it={T,sched:T&&T.sched,dep:T&&T.dep,head,short,speech,hi,chg:!!front};front?ANNQ.unshift(it):ANNQ.push(it)}
function annTick(){const n=Date.now();if(annHide&&n>annHide){$('ann').classList.remove('show');annHide=0}
 while(ANNQ.length&&ANNQ[0].T&&(ANNQ[0].T.sched!==ANNQ[0].sched||NOW()>ANNQ[0].dep-1))ANNQ.shift();if(!ANNQ.length||n<annUntil)return;const a=ANNQ.shift();$('ann').classList.toggle('chg',a.chg);$('annH').textContent=a.head;$('annT').textContent=a.short;$('ann').classList.add('show');
 lastAnn=a.short;$('ttAnn').innerHTML='';const sp=document.createElement('span');sp.textContent='Platform announcement: '+a.short;$('ttAnn').appendChild(sp);
 sfx('chime');let dur=6000;
 if(S.voice!==0&&S.sfx!==0&&window.speechSynthesis&&AU.ctx&&AU.ctx.state==='running'){try{setTimeout(()=>{try{speakIR(a)}catch(e){}},1500);dur=Math.min(a.hi&&hiVoice?16000:9000,Math.max(dur,1500+(a.speech.length+(a.hi&&hiVoice?a.hi.length:0))*45))}catch(e){}}
 annHide=n+dur;annUntil=n+dur+800}
function setVoice(on){S.voice=on?1:0;$('ttV').setAttribute('aria-pressed',on);$('ttV').textContent=on?'Voice on':'Voice off';if(!on&&window.speechSynthesis)try{speechSynthesis.cancel()}catch(e){}}
$('bInst').addEventListener('click',()=>{sfx('click');doInstall()});
$('ttV').addEventListener('click',()=>{audioInit();setVoice(S.voice===0)});
function renderHud(){$('bInst').hidden=standalone();renderTT();annTick();$('coins').textContent=fmt(S.coins);$('gems').textContent=fmt(S.gems);{const v=incMin();$('inc').textContent=fmtS(v);$('inc').parentElement.style.color=v<0?'#d63031':''}$('cityName').textContent=cityName(S.city);$('cityTag').textContent=fmtDate(NOW())+' · '+clk(NOW());$('cityTag').title=period(NOW()).n;
 const n=Date.now(),b=$('rush'),earning=incMin()>0;if(!earning&&n>=S.rushEnd){b.disabled=true;b.className='';b.textContent='Boost after first sale'}else if(n<S.rushEnd){b.disabled=true;b.className='on';b.textContent='Boost ×2 · '+mmss((S.rushEnd-n)/1000)}else if(n<S.rushCd){b.disabled=true;b.className='';b.textContent='Boost in '+mmss((S.rushCd-n)/1000)}else{b.disabled=false;b.className='';b.textContent='Boost ×2'}
 goalT=nextGoal();$('goalName').textContent=goalT.n+' · '+fmt(goalT.cost);$('goalBar').style.width=Math.min(100,goalT.have/goalT.cost*100)+'%'}

var booted;
function save(){if(!booted)return;S.saved=Date.now();S.clock=NOW();if(simT>20){S.rate=incMin()/60/tempM();S.rateShop=Math.max(0,(revBy(1)+revBy(2))/60/tempM())}try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
let pending=0;
function showModal(t,p,amt,btn){setPopArt($('mArt'),/^Welcome back/.test(t)?'away':/^Welcome to/.test(t)?'city':/palace|royal|maharaja/i.test(t+p)?'royal':/achievement/i.test(t)?'trophy':null);$('mTitle').textContent=t;$('mText').textContent=p;$('mAmt').parentElement.style.display=amt==null?'none':'';$('mAmt').textContent=fmt(amt||0);$('mBtn').textContent=btn||'Collect';$('modal').hidden=false;$('mBtn').focus()}
$('mBtn').addEventListener('click',()=>{if(pending){sfx('claim');S.coins+=pending;S.earned+=pending;S.life+=pending;pending=0}$('modal').hidden=true;renderHud()});
function offline(){const gap=(Date.now()-S.saved)/1000;if(gap>1){if(CLK0==null)CLK0=(typeof S.clock==='number'?S.clock:480)+gap;else CLK0+=gap;if(gap>5&&typeof TR!=='undefined'){for(const T of TR){if(T.st==='away'||T.st==='in'){T.st='away';T.nx=null;T.sched=null;T.ty=null;T.q2=null;T.off=2+Math.random()*4}else T.sched=null}ANNQ.length=0;lastEvK=''}}if(gap>30){const auto=!!S.interlock,pct=auto?(S.autoPlat?.35:.25):.2,capH=auto?(S.autoPlat?3:2):1,base=auto?Math.max(0,S.rate||0):(S.rateShop||0),t=Math.min(gap,capH*3600);pending=base*t*pct;const h=Math.floor(gap/3600),m=Math.floor(gap%3600/60),away=(h?h+'h ':'')+m+'m';
 if(pending>0)showModal('Welcome back',auto?'You were away '+away+'. With Interlocking your trains kept running unattended at '+Math.round(pct*100)+'% of your profit rate (up to '+capH+' h counted).':'You were away '+away+'. Routes are set by hand, so trains waited at the signals. Only shops and parking earned, at 20% (up to 1 h counted). Buy Interlocking to keep trains running.',pending)}S.saved=Date.now()}
document.addEventListener('visibilitychange',()=>{if(document.hidden){save();if(AU.ctx)AU.ctx.suspend().catch(()=>{});try{window.speechSynthesis&&speechSynthesis.cancel()}catch(e){}}else{offline();if(AU.ctx)AU.ctx.resume().catch(()=>{})}});
window.addEventListener('pagehide',save);

