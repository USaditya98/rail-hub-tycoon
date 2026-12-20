// ---------- real train system: fixed daily timetable, live running map, signal box ----------
// S.tt2 = {mode:'auto'|'custom', list:[{no,k,dep,pl,from,to}]}; dep = minute of day. Auto mode rebuilds from upgrades.
const TT=()=>S.tt2||(S.tt2={mode:'auto',list:[]});
let ttAuto=[],ttSig='',ttMap=new Map();
const md=m=>((Math.round(m)%1440)+1440)%1440;
function ttBuild(){const o=OPS(),f=fleet(),plats=TR.filter(opened),day=(()=>{const d=dayN();for(let i=0;i<7;i++)if(!weekend((d+i)*1440+600))return (d+i)*1440;return d*1440})();// fixed weekday pattern: same trips and numbers every day
if(!f.length||!plats.length)return [];
 const a=o.a===o.b?0:o.a,span=o.a===o.b?1440:(((o.b-o.a)%1440)+1440)%1440||1440,raw=[];let n=0;
 plats.forEach((T,pi)=>{let m=a+2+pi*4;while(m<a+span-3){const ty=f[n%f.length];n++;raw.push({k:ty.k,dep:md(m),pl:TNUM.get(T),o:m});m+=Math.max(Math.ceil(ARR+ty.dwell*TF+OUTT+1.5),Math.round(interval()*ty.wait*period(day+m).hw),18)}});
 raw.sort((x,y)=>x.o-y.o);const keep=o.day>0?raw.slice(0,o.day):raw,cnt={},here=cityName(S.city),cs=cityRoutes().far;
 const near=cityRoutes().loc;return keep.map((s,i)=>{const ty=f.find(t=>t.k===s.k),c=cnt[s.k]=(cnt[s.k]||0)+1,loc=s.k==='commuter'||ty.local,pool=s.k==='commuter'?ttNear2():loc?near:cs,to=ty.to||pool[(s.k==='commuter'?c:i*3+1)%pool.length],oth=loc?near.filter(n=>n!==to):near.includes(to)?cs:near;let fr=ty.from||(i%5<3||!oth.length?here:oth[(i*7+4)%oth.length]);if(fr===to)fr=here;
  return {no:String((TNB[s.k]||11001)+2*(c-1)).padStart(5,'0'),k:s.k,dep:s.dep,pl:s.pl,from:fr,to}}).sort((x,y)=>x.dep-y.dep)}
function ttList(){const t=TT();if(t.mode==='custom')return t.list;const o=OPS(),sig=[fleet().map(x=>x.k).join(),TR.filter(opened).length,Math.round(interval()*10),o.a,o.b,o.day,o.f,TF].join('|');
 if(sig!==ttSig){ttSig=sig;ttAuto=ttBuild();ttMap=new Map(ttAuto.map(s=>[s.k+'@'+s.dep,s]))}
 // manual timetable only: the automatic list is used once as a starter, then it is the player's own list
 if(ttAuto.length){const per={};t.list=ttAuto.filter(s=>(per[s.k]=(per[s.k]||0)+1)<=tLim(s.k)).map(s=>({...s}));t.mode='custom';TAC.key='';t.list=t.list.filter(s=>[0,1,2,3,4,5,6].some(w=>ttAllowed(s,w)));TAC.key='';return t.list}return ttAuto}
const svcAt=(ty,sched)=>{if(!ty||sched==null)return null;const l=ttList();if(TT().mode==='custom')return l.find(s=>s.k===ty.k&&s.dep===md(sched));return ttMap.get(ty.k+'@'+md(sched))};
const tyOf=k=>allTrains().find(t=>t.k===k);
const done=()=>S.ttDone||(S.ttDone={});
function ttNext(p,now){let best=null;const d0=dayN();for(const s of ttList()){if(s.pl!==p)continue;const ty=tyOf(s.k);if(!ty)continue;const lead=ARR+ty.dwell*TF+.6;let D=d0*1440+s.dep;if(D<now+lead)D+=1440;for(let i=0;i<8&&(!ttRuns(s,D)||done()[s.pl+'@'+D]);i++)D+=1440;if(p==='1'&&royalWin(D))continue;if(!best||D<best.D)best={s,D}}return best}
const _res0=reserve;
reserve=function(T){const now=NOW(),st0=S.story;if(T===TA&&st0&&st0.ch===4&&!st0.arrived&&!st0.sent&&st0.at&&st0.at-now<=interval()*1.4+12)return _res0(T);
 if((T.idleTill||0)>simT){T.nx=null;return}const p=TNUM.get(T),c=ttNext(p,now);if(!c){T.nx=null;T.idleTill=simT+2;return}const {s,D}=c,key=p+'@'+D,dn=done();dn[key]=1;
 const ks=Object.keys(dn);if(ks.length>600)for(const k of ks.slice(0,300))delete dn[k];
 const ty=tyOf(s.k);if(!ty||(ty.cost&&!S.fleet[ty.k])||tStat(ty.k)!=='run'){T.nx=null;return}
 T.nx=ty;T.chgFrom=null;T.seq=G.n++;T.dest=s.to;T.svc=key;
 const P=period(D),minDep=Math.max(now+ARR+ty.dwell*TF+.6,T.block||0);T.block=0;let late=D<minDep?Math.ceil(minDep-D):0;
 if(Math.random()<P.dp*.35*evm('delay'))late+=CEV&&CEV.k==='storm'?2+Math.floor(Math.random()*7):1+Math.floor(Math.random()*3);
 T.sched=D;T.delay=late;T.dep=D+late;const w=wear(ty.k);let why=null;if(Math.random()<Math.max(0,(w-55)/160))why='a train fault';else if(CEV&&CEV.k==='storm'&&Math.random()<.1)why='severe weather';
 if(why){cancelTrain(T,ty,why);T.nx=null;return}if(late>0)announce(T,ty,late)};
// upcoming services for the departures board
function ttUpcoming(now,n,rows){const act=new Set();for(const T of TR){if(T.svc)act.add(T.svc);if(T.q2&&T.q2.svc)act.add(T.q2.svc)}const out=[],d0=dayN();
 for(const s of ttList()){if(!TR.some(T=>opened(T)&&TNUM.get(T)===s.pl))continue;const ty=tyOf(s.k);if(!ty)continue;let D=d0*1440+s.dep;if(D<now)D+=1440;for(let i=0;i<8&&(!ttRuns(s,D)||act.has(s.pl+'@'+D)||done()[s.pl+'@'+D]);i++)D+=1440;
  if(tStat(s.k)!=='run'||(ty.cost&&!S.fleet[ty.k]))continue;out.push({pl:s.pl,ty,dest:s.to,sched:D,delay:0,dep:D,s:''})}
 return out.sort((a,b)=>a.dep-b.dep).slice(0,n)}
// ---------- timetable dialog ----------
function openTTBox(){ttFillAdd();ttRender();$('ttbox').hidden=false;$('ttbX').focus()}
function ttFillAdd(){const own=fleet(),here=cityName(S.city),cs=cityRoutes().all;
 $('taTy').innerHTML=own.map(t=>'<option value="'+t.k+'">'+t.name.replace(/</g,'')+'</option>').join('');
 $('taPl').innerHTML=TR.filter(opened).map(T=>'<option>'+TNUM.get(T)+'</option>').join('');
 $('taFr').innerHTML=[here].concat(cs).map(c=>'<option>'+c+'</option>').join('');$('taTo').innerHTML=cs.map(c=>'<option>'+c+'</option>').join('');$('taTo').selectedIndex=Math.min(2,cs.length-1)}
let TTF='';
function ttRender(){const t=TT(),l=ttList();for(const b of document.querySelectorAll('#ttMode button'))b.setAttribute('aria-pressed',b.dataset.v===t.mode);
 const live=s=>{const ty=tyOf(s.k);return ty&&!(tStat(s.k)!=='run'||(ty.cost&&!S.fleet[ty.k]))},per={};l.forEach(s=>{if(live(s))per[s.k]=(per[s.k]||0)+1});const nT=Object.keys(per).length,nTr=Object.values(per).reduce((a,b)=>a+b,0);
 const cap=ttCap(),busiest=ttMaxDay(l);$('ttbN').innerHTML='<b>'+nTr+' trips</b> (busiest day '+busiest+' of <b>'+cap+'</b> allowed) by <b>'+nT+' train'+(nT===1?'':'s')+'</b> you own'+' · your own timetable';
 let fl=$('ttFil');if(!fl){fl=document.createElement('div');fl.id='ttFil';const tb=$('ttbRows').closest('table');tb.parentNode.insertBefore(fl,tb);fl.addEventListener('click',e=>{const c=e.target.closest('button');if(!c)return;if(c.dataset.a==='fill'){ttFill(TTF);return}if(c.dataset.a==='clr'){const l=ttCustom(),n0=l.length;for(let i=l.length-1;i>=0;i--)if(l[i].k===TTF)l.splice(i,1);toast('Removed '+(n0-l.length)+' trips');sig='';ttRender();return}TTF=c.dataset.k;sfx('click');ttRender()})}
 if(TTF&&!l.some(s=>s.k===TTF))TTF='';const ks=[...new Set(l.map(s=>s.k))];
 const own=fleet().map(t=>t.k);for(const k of own)if(!ks.includes(k))ks.push(k);
 fl.innerHTML='<p class="ttx">Each row is one <b>trip</b>. A train you own runs several trips a day, and every trip gets its own number (odd numbers, as on Indian Railways). The timetable only changes when you add or remove trips. Tap a train to see only its trips.</p>'+
  '<button type="button" data-k=""'+(TTF?'':' class="on"')+'>All trips · '+l.length+'</button>'+ks.map(k=>{const ty=tyOf(k);if(!ty)return '';const n=l.filter(s=>s.k===k).length,off=!per[k];return '<button type="button" data-k="'+k+'"'+(TTF===k?' class="on"':'')+'><i class="tdot" style="background:'+ty.col+'"></i>'+ty.name.replace(/</g,'')+' · '+n+' trip'+(n===1?'':'s')+' (max '+tLim(k)+'/day)'+(off&&n?' (parked)':'')+'</button>'}).join('')+'<span class="ttact"><button type="button" data-a="fill">＋ Fill free slots'+(TTF?' for '+((tyOf(TTF)||{}).name||''):'')+'</button>'+(TTF?'<button type="button" data-a="clr">Remove all its trips</button>':'')+'</span>';
 const idx={},tot={};l.forEach(s=>tot[s.k]=(tot[s.k]||0)+1);
 $('ttbRows').innerHTML=l.map((s,i)=>{const ty=tyOf(s.k);if(!ty)return '';idx[s.k]=(idx[s.k]||0)+1;if(TTF&&s.k!==TTF)return '';const ovr=[0,1,2,3,4,5,6].every(w=>!((s.days??127)>>w&1)||!ttAllowed(s,w)),wy=ovr?[0,1,2,3,4,5,6].map(w=>ttWhy(s,w)).find(Boolean):'',off=!live(s)||ovr;return '<tr'+(off?' class="off"':'')+'><td class="num">'+s.no+'</td><td><i class="tdot" style="background:'+ty.col+'"></i>'+ty.name+'<small class="trip">trip '+idx[s.k]+' of '+tot[s.k]+(ovr?(wy==='busy'?' · train still away on another trip':' · over the train\'s daily limit'):'')+'</small></td><td>'+s.from+' → '+s.to+'<small class="km">'+ttEst(s)+'</small><button type="button" class="dd" data-d="'+i+'" title="Tap to change running days">'+ttDaysLab(s.days)+'</button></td><td class="num">'+clk(s.dep-ty.dwell*TF)+'</td><td class="num">'+clk(s.dep)+'</td><td class="num">'+s.pl+'</td><td><button type="button" class="del" data-i="'+i+'" aria-label="Remove '+s.no+'">✕</button></td></tr>'}).join('')}
function ttCustom(){const t=TT();if(t.mode!=='custom'){t.list=ttList().map(s=>({...s}));t.mode='custom'}return t.list}
$('ttbRows').addEventListener('click',e=>{const b=e.target.closest('.del');if(!b)return;const l=ttCustom();l.splice(+b.dataset.i,1);sfx('click');ttRender();sig=''});
const ttGap=ty=>Math.ceil(ARR+ty.dwell*TF+OUTT);
const ttBusy=(l,pl,dep,ty,m=127)=>l.some(s=>s.pl===pl&&((s.days??127)&m)&&Math.abs(((s.dep-dep+720)%1440+1440)%1440-720)<ttGap(ty));
function ttAddSvc(k,dep,pl,fr,to){const l=ttCustom(),nums=l.filter(s=>s.k===k).map(s=>+s.no),no=String(nums.length?Math.max(...nums)+2:(TNB[k]||11001)).padStart(5,'0');const dm=+(($('taDays')||{}).value||127);l.push(dm===127?{no,k,dep,pl,from:fr,to}:{no,k,dep,pl,from:fr,to,days:dm});l.sort((a,b)=>a.dep-b.dep);sfx('buy');toast('Train '+no+' added at '+clk(dep)+' on platform '+pl);$('taSug').innerHTML='';ttRender();sig=''}
$('taAdd').addEventListener('click',()=>{const k=$('taTy').value,dep=toM($('taDep').value||'06:00'),pl=$('taPl').value,fr=$('taFr').value,to=$('taTo').value;if(!k||!pl)return;if(fr===to){toast('Origin and destination must differ');return}
 const l=ttList(),ty=tyOf(k),dm=+(($('taDays')||{}).value||127);if(!ttCapOk(l,dm)||!tLimOk(l,k,dm))return;if(!ttFits(l,{no:'00000',k,dep,pl,from:fr,to,days:dm})){toast(ty.name+' is still away on a round trip then ('+durTxt(rakeMin({k,to}))+' to '+to+' and back). Pick another time, other days or another train.');return}if(!ttBusy(l,pl,dep,ty,dm)){ttAddSvc(k,dep,pl,fr,to);return}
 const opts=[];for(const T of TR.filter(opened)){const p=TNUM.get(T);if(p!==pl&&!ttBusy(l,p,dep,ty))opts.push([p,dep])}for(let d=1;d<=180;d++){const t=(dep+d)%1440;if(!ttBusy(l,pl,t,ty)){opts.push([pl,t]);break}}
 $('taSug').innerHTML='<span>Platform '+pl+' is busy at '+clk(dep)+'.</span>'+(opts.length?opts.slice(0,3).map(([p,t])=>'<button type="button" data-p="'+p+'" data-t="'+t+'">Pf '+p+' at '+clk(t)+'</button>').join(''):'<span> No free slot nearby.</span>');
 $('taSug').onclick=e=>{const b=e.target.closest('button');if(b)ttAddSvc(k,+b.dataset.t,b.dataset.p,fr,to)}});
for(const b of document.querySelectorAll('#ttMode button'))b.addEventListener('click',()=>{const t=TT();if(b.dataset.v==='auto'){t.mode='auto';ttSig=''}else ttCustom();sfx('click');ttRender();sig=''});
const closeTTB=()=>{$('ttbox').hidden=true;save()};$('ttbX').addEventListener('click',closeTTB);
// ---------- live running map ----------
const GEO={Mysuru:[12.3,76.64],Goa:[15.27,73.96],Shimla:[31.1,77.17],Jaisalmer:[26.92,70.9],Shillong:[25.57,91.88],Mumbai:[18.94,72.84],Amritsar:[31.63,74.87],Munnar:[10.09,77.06],Leh:[34.15,77.58],Bengaluru:[12.97,77.59]};
const SPD={commuter:55,local:50,express:65,intercity:75,bullet:95,sleeper:90,double:75,maglev:110,heritage:25,royal:60};
const INDIA=[[68.2,23.7],[70,20.8],[72.6,21],[72.9,19],[73.5,16],[74.8,12.8],[76.3,9.5],[77.5,8.1],[78.2,8.9],[79.9,10.3],[80.3,13],[80.1,15.5],[82.3,16.6],[84.8,19.3],[86.9,21.2],[88.2,21.6],[89,22],[88.9,24.3],[89.8,25.9],[92,24.9],[92.4,23.5],[93.4,24],[94.2,25.5],[95.2,26.6],[96.1,27.3],[97.3,28.2],[95.9,29.4],[94,28],[92.5,27.8],[91.6,27],[89.8,26.7],[88.1,27.9],[88,26.4],[86,27.4],[84.1,27.5],[81,28.9],[80.1,30.6],[78.9,31.3],[78.7,32.6],[80,35.5],[77.8,35.5],[76,36],[74.5,35],[73.8,34.4],[74.3,33],[75,32.5],[74.6,31],[73.9,30],[73.3,29],[71,27.9],[70,26.5],[69.5,25]];
const PX=([lat,lon])=>[(lon-67.5)/30.5*300+10,(37-lat)/30*330+8];
const kmBetween=(a,b)=>{const R=6371,r=Math.PI/180,[la1,lo1]=GEO[a]||[0,0],[la2,lo2]=GEO[b]||[0,0],x=Math.sin((la2-la1)*r/2)**2+Math.cos(la1*r)*Math.cos(la2*r)*Math.sin((lo2-lo1)*r/2)**2;return Math.round(2*R*Math.asin(Math.sqrt(x))*1.25)};
function running(){const now=NOW(),here=cityName(S.city),out=[],d0=dayN();
 for(const s of ttList()){const ty=tyOf(s.k);if(!ty||tStat(s.k)!=='run'||(ty.cost&&!S.fleet[ty.k]))continue;const sp=locoSpd(s.k);
  for(const dd of [-1,0,1]){const D=(d0+dd)*1440+s.dep,T=TR.find(T=>T.svc===s.pl+'@'+D),late=T?T.delay||0:0,arr=D-ty.dwell*TF+late,dk=kmBetween(s.from,here),tin=dk/sp*60;
   if(now>=arr-tin&&now<arr){const f=(now-(arr-tin))/tin;out.push({s,ty,dir:'in',city:s.from,f,km:Math.round(dk*(1-f)),eta:arr,late})}
   const dep=D+late,dk2=kmBetween(here,s.to),tout=dk2/sp*60;if(now>=dep&&now<dep+tout){const f=(now-dep)/tout;out.push({s,ty,dir:'out',city:s.to,f,km:Math.round(dk2*f),eta:dep+tout,late})}}}
 return out.sort((a,b)=>a.eta-b.eta)}
function netRender(){const here=cityName(S.city),H=PX(GEO[here]||[20,78]),run=running();
 let g='<path d="M'+INDIA.map(p=>PX([p[1],p[0]]).map(v=>v.toFixed(1)).join(' ')).join('L')+'Z" fill="#e8f1e4" stroke="#b5c9ad" stroke-width="1.5"/>';
 for(const c in GEO){if(c===here)continue;const P=PX(GEO[c]);g+='<path d="M'+H[0]+' '+H[1]+'L'+P[0]+' '+P[1]+'" stroke="#8d6e63" stroke-width="2.2" stroke-dasharray="1 0" opacity=".55"/><path d="M'+H[0]+' '+H[1]+'L'+P[0]+' '+P[1]+'" stroke="#fff" stroke-width="1" stroke-dasharray="2 4" opacity=".8"/>'}
 for(const c in GEO){const P=PX(GEO[c]),me=c===here;g+='<circle cx="'+P[0]+'" cy="'+P[1]+'" r="'+(me?7:4.5)+'" fill="'+(me?'#ff5a3c':'#13232b')+'" stroke="#fff" stroke-width="1.5"/><text x="'+(P[0]+7)+'" y="'+(P[1]+4)+'" font-size="'+(me?11:9.5)+'" font-weight="700" fill="#13232b">'+c+'</text>'}
 let lab=0;for(const r of run.slice(0,24)){const A=PX(GEO[r.dir==='in'?r.city:here]),B=PX(GEO[r.dir==='in'?here:r.city]),x=A[0]+(B[0]-A[0])*r.f,y=A[1]+(B[1]-A[1])*r.f;g+='<g><circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="5" fill="'+r.ty.col+'" stroke="#13232b" stroke-width="1.2"/>'+(Math.hypot(x-H[0],y-H[1])>28&&lab++<8?'<text x="'+(x+6).toFixed(1)+'" y="'+(y-5).toFixed(1)+'" font-size="7.5" fill="#13232b">'+r.s.no+'</text>':'')+'</g>'}
 $('netSvg').innerHTML=g;if(typeof pkPills==='function')$('netPark').innerHTML=pkPills();
 $('netList').innerHTML=run.length?run.slice(0,14).map(r=>'<li><i class="tdot" style="background:'+r.ty.col+'"></i><b>'+r.s.no+' '+r.ty.name+'</b> <small>'+locoOf(r.s.k).c+'</small><span>'+(r.dir==='in'?'From '+r.city+' · '+fmt(r.km)+' km away · arrives '+clk(r.eta):'To '+r.city+' · '+fmt(r.km)+' km covered · reaches '+clk(r.eta))+(r.late?' · <em>'+r.late+' min late</em>':' · on time')+'</span></li>').join(''):'<li>No trains running right now.</li>'}
let netIv=0;function openNet(){netRender();$('netbox').hidden=false;$('netX').focus();clearInterval(netIv);netIv=setInterval(()=>{if($('netbox').hidden){clearInterval(netIv);return}netRender()},1000)}
$('netX').addEventListener('click',()=>{$('netbox').hidden=true});
// ---------- signal box ----------
function sigTick(){for(const d of [-1,1]){const side=TR.filter(T=>opened(T)&&T.dir===d&&T.st==='in'),wait=side.filter(T=>T.rw);if(!wait.length)continue;if(!side.some(T=>!T.rw)){wait.sort((a,b)=>(b.prio||0)-(a.prio||0)||(a.rwAt||0)-(b.rwAt||0));const g=wait.shift();g.rw=0;g.hold=0}for(const T of wait)T.hold=Math.max(T.hold,.05)}
 for(const T of TR){if(T.st!=='away'){T.awaitRoute=0}if(T.st!=='in')T.rw=0;if(T.st==='out')T.prio=0;if(T.st!=='away')T.sigHold=0;if(T.st!=='stop')T.platHold=0;
 if(T.st==='away'&&T.nx&&(T.sigHold||T.awaitRoute)){const need=NOW()+ARR+T.nx.dwell*TF+1;if(T.dep<need){T.dep=need;T.delay=Math.max(0,Math.ceil(T.dep-T.sched))}}
 if(T.st==='stop'&&T.platHold&&T.dep<NOW()+1){T.dep=NOW()+1;T.delay=Math.max(0,Math.ceil(T.dep-T.sched))}}}
function aspect(T){if(T.awaitRoute)return ['red',(sigFailed(T)?'Signal failure: ':'')+'Waiting for you to clear the route'];if(sigFailed(T))return ['red','Signal failure · set routes by hand'];if(T.crewWait)return ['red','No driver available'];if(FRW&&FRW.T===T)return ['yellow',(FRW.cons?FRW.cons.name+' ('+FRW.cons.loco+')':'Freight')+' through in '+Math.max(1,Math.ceil(FRW.at-NOW()))+' min'];if(T.sigHold)return ['red','Held at signal'];if(T.rw)return ['red','Waiting for a clear route'+(T.prio?' · priority':'')];if(T.st==='away'&&T.nx&&T.dep-T.nx.dwell*TF-ARR-NOW()<6)return ['yellow','Route set, train approaching'];if(T.st==='away')return ['green','Line clear'];if(T.st==='in')return ['yellow','Train entering'];return ['red','Platform occupied']}
function sigRender(){const rows=TR.filter(opened).map(T=>{const p=TNUM.get(T),[c,a]=aspect(T),ty=T.st==='away'?T.nx:T.ty,no=ty?trainNo(ty,T.sched):'';let info=ty?no+' '+ty.name+' · '+(T.st==='away'?'due '+clk(T.dep):T.st==='in'?'arriving':T.st==='stop'?'boarding, departs '+clk(T.dep):'departing')+(T.delay?' (+'+T.delay+')':''):'No train scheduled';
  let btn='';if(((T.st==='away'&&T.nx)||T.st==='in')&&!(T.nx||T.ty).special)btn+='<button type="button" class="pri'+(T.prio?' on':'')+'" data-a="pri" data-p="'+p+'" aria-pressed="'+!!T.prio+'" title="Priority: released first when the route clears">'+(T.prio?'★':'☆')+' Priority</button>';if(T.st==='away'&&T.nx&&!T.nx.special){btn+='<button type="button" data-a="sig" data-p="'+p+'">'+(T.sigHold?'Clear signal':'Hold at signal')+'</button>';const others=TR.filter(U=>U!==T&&opened(U)&&U.st==='away');if(others.length)btn+='<select data-a="mv" data-p="'+p+'" aria-label="Move to platform"><option value="">Move to…</option>'+others.map(U=>'<option value="'+TNUM.get(U)+'">Platform '+TNUM.get(U)+'</option>').join('')+'</select>'}
  if(T.crewWait)btn='<span class="crewb">No driver</span>'+btn;if(T.awaitRoute)btn='<button type="button" class="clr" data-a="clr" data-p="'+p+'"'+(routeFree(T)?'':' disabled title="Route busy"')+'>Clear route</button>'+btn;if(T.blocked){const fr=TR.filter(B=>B!==T&&opened(B)&&B.st==='away'&&!B.nx);btn+=fr.length?'<select data-a="snd" data-p="'+p+'" aria-label="Send blocked train"><option value="">Send '+T.blocked.c.s.no+' to…</option>'+fr.map(B=>'<option value="'+TNUM.get(B)+'">Platform '+TNUM.get(B)+'</option>').join('')+'</select>':'<span class="crewb">'+T.blocked.c.s.no+' blocked</span>'}if(T.st==='stop'){const rl=p==='1'&&royalDue()!=null&&royalDue()-NOW()<20;btn+='<button type="button" data-a="ph" data-p="'+p+'"'+(rl?' disabled title="The Maharaja Express is due"':'')+'>'+(T.platHold?'Release':'Hold at platform')+'</button><button type="button" data-a="go" data-p="'+p+'"'+(NOW()<(T.arrAt||0)+1.5?' disabled':'')+'>Send now</button>'}
  return '<div class="sigrow"><span class="asp '+c+'" title="'+a+'"></span><div><b>Platform '+p+'</b><small>'+info+'<br>'+a+'</small></div><div class="sbtns">'+btn+'</div></div>'}).join('');
 if($('sigRows').dataset.h!==rows){$('sigRows').dataset.h=rows;$('sigRows').innerHTML=rows}}
const TP=p=>TR.find(T=>TNUM.get(T)===String(p));
$('sigRows').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const T=TP(b.dataset.p);if(!T)return;sfx('click');
 if(b.dataset.a==='clr'){clearRoute(T)}
 else if(b.dataset.a==='pri'){T.prio=T.prio?0:1;toast('Platform '+b.dataset.p+(T.prio?' train has priority':' priority removed'))}
 else if(b.dataset.a==='sig'){T.sigHold=T.sigHold?0:1;toast('Platform '+b.dataset.p+' signal '+(T.sigHold?'set to danger':'cleared'))}
 else if(b.dataset.a==='ph'){T.platHold=T.platHold?0:1}
 else if(b.dataset.a==='go'&&T.st==='stop'){T.dep=NOW()+.6;T.delay=Math.max(0,Math.ceil(T.dep-T.sched));toast('Right away! Train '+trainNo(T.ty,T.sched)+' is leaving')}sigRender()});
$('sigRows').addEventListener('change',e=>{const s=e.target.closest('select');if(!s||!s.value)return;if(s.dataset.a==='snd'){sendBlocked(TP(s.dataset.p),TP(s.value));sigRender();return}const A=TP(s.dataset.p),B=TP(s.value);if(!A||!B||!A.nx||A.st!=='away'||B.st!=='away')return;
 if(B.nx)swapPlat(A,B,'ops');else{const K=['nx','seq','dest','sched','delay','dep','svc'];for(const k of K)B[k]=A[k];B.chgFrom=TNUM.get(A);A.nx=null;A.svc=null;A.idleTill=simT+3;const md0=NOW()+ARR+B.nx.dwell*TF+.6;if(B.dep<md0){const x=Math.ceil(md0-B.dep);B.delay+=x;B.dep+=x}announceChange(B,TNUM.get(A),'ops');followTrain(B);S.pchg=(S.pchg||0)+1}
 sfx('buy');sigRender()});
let sigIv=0;function openSig(){$('sigRows').dataset.h='';sigRender();$('sigbox').hidden=false;$('sigX').focus();clearInterval(sigIv);sigIv=setInterval(()=>{if($('sigbox').hidden){clearInterval(sigIv);return}sigRender()},500)}
$('sigX').addEventListener('click',()=>{$('sigbox').hidden=true});
for(const [b,f] of [['bTTb',openTTBox],['bNet',openNet],['bSig',openSig]])$(b).addEventListener('click',()=>{sfx('click');f()});
addEventListener('keydown',e=>{if(e.key!=='Escape')return;for(const id of ['ttbox','netbox','sigbox'])if(!$(id).hidden){$(id).hidden=true;if(id==='ttbox')save();e.stopImmediatePropagation();return}},true);
for(const id of ['ttbox','netbox','sigbox'])$(id).addEventListener('click',e=>{if(e.target.id===id){$(id).hidden=true;if(id==='ttbox')save()}});
// delay refund: 5 min grace, then 5% of the fares on board per extra minute, at most 50%; booked as negative ticket income
function delayRefund(T){const late=T.delay||0,pct=Math.min(.5,Math.max(0,late-5)*.05),f=T.fares||0;T.fares=0;if(!pct||!f)return;const a=Math.min(S.coins,f*pct);if(!(a>0))return;
 S.coins-=a;S.earned-=a;S.life-=a;log.push([simT,-a,0]);S.refunds=(S.refunds||0)+a;if(pops.length<40)pops.push({x:200,y:T.y0+24,s:'−'+fmt(a)+' delay refund ('+Math.round(pct*100)+'%)',t:0,c:'#ff8a65'})}

// fill free platform slots with trips for one train (or every train in service), spaced like a normal timetable
function ttFill(k){const here0=cityName(S.city),l=ttCustom(),o=OPS(),types=fleet().filter(t=>!k||t.k===k),plats=TR.filter(opened);if(!types.length){toast('That train is not in service');return}
 const a=o.a===o.b?0:o.a,span=o.a===o.b?1440:(((o.b-o.a)%1440)+1440)%1440||1440;let added=0,n=0;
 plats.forEach((T,pi)=>{const pl=TNUM.get(T);let m=a+2+pi*4;while(m<a+span-3){const ty=types[n%types.length],dep=md(m);
  const R=cityRoutes(),loc=ty.k==='commuter'||ty.local,pool=ty.k==='commuter'?ttNear2():loc?R.loc:R.far,to=ty.to||pool[(l.length*3+1)%pool.length]||R.all[0];if(!ttBusy(l,pl,dep,ty)&&ttCapOk(l,127,1)&&tLimOk(l,ty.k,127,1)&&ttFits(l,{no:'00000',k:ty.k,dep,pl,from:here0,to})){const nums=l.filter(s=>s.k===ty.k).map(s=>+s.no);
   l.push({no:String(nums.length?Math.max(...nums)+2:(TNB[ty.k]||11001)).padStart(5,'0'),k:ty.k,dep,pl,from:ty.from||cityName(S.city),to,_new:1});added++;n++}
  m+=Math.max(Math.ceil(ARR+ty.dwell*TF+OUTT+1.5),Math.round(interval()*ty.wait),18)}});
 l.sort((x,y)=>x.dep-y.dep);
 // drop new trips that ended up unable to run (a later-added, earlier trip can keep the train away)
 for(let it=0;it<10;it++){TAC.key='';const bad=l.filter(x=>x._new&&![0,1,2,3,4,5,6].some(w=>((x.days??127)>>w&1)&&ttAllowed(x,w)));if(!bad.length)break;for(const x of bad){l.splice(l.indexOf(x),1);added--}}
 for(const x of l)delete x._new;TAC.key='';
 sfx(added?'buy':'click');toast(added?'Added '+added+' trips':'No free slots left that your trains can make');sig='';ttRender()}
// reminders: a train in service or an open platform with no trips
{const W=new Set();setInterval(()=>{try{if(startOn||TT().mode!=='custom')return;const l=TT().list;
 for(const t of fleet())if(!l.some(s=>s.k===t.k)&&!W.has(t.k)){W.add(t.k);toast('🚆 '+t.name+' has no trips yet. Open the Daily timetable and tap Fill free slots.');return}
 for(const T of TR.filter(opened)){const p=TNUM.get(T);if(!l.some(s=>s.pl===p)&&!W.has('p'+p)){W.add('p'+p);toast('Platform '+p+' has no trips yet. Add trips for it in the Daily timetable.');return}}}catch(e){}},4000)}

// ---------- running days + daily trip limit ----------
// s.days: 7-bit mask, bit 0 = Sunday … bit 6 = Saturday (missing = daily). ttRuns(s,D) for an absolute minute D.
// Daily trip limit ttCap() grows with station level and grade; the old "Trains per day" setting is gone (OPS().day forced to 0).
const DAYP=[[127,'Daily'],[62,'Mon–Fri'],[65,'Sat & Sun'],[42,'Mon, Wed, Fri'],[84,'Tue, Thu, Sat'],[1,'Sundays']];
const ttDaysLab=m=>{m=m??127;const p=DAYP.find(x=>x[0]===m);return p?p[1]:['Su','Mo','Tu','We','Th','Fr','Sa'].filter((_,i)=>m>>i&1).join(' ')};
function ttRuns(s,D){const m=s.days??127,w=dateOf(D).getDay();return (m===127||!!(m>>w&1))&&ttAllowed(s,w)}
const ttCap=()=>45+5*Math.max(0,(S.slv||1)-1)+10*(S.grade|0);
const ttDayCount=(l,dow)=>l.filter(s=>(s.days??127)>>dow&1).length;
const ttMaxDay=l=>Math.max(0,...[0,1,2,3,4,5,6].map(d=>ttDayCount(l,d)));
function ttCapOk(l,m,quiet){const cap=ttCap();for(let d=0;d<7;d++)if(m>>d&1&&ttDayCount(l,d)>=cap){if(!quiet)toast('Daily trip limit ('+cap+') reached. Level up your station or raise its grade to run more trips.');return false}return true}
// days picker in the add form
(()=>{const pl=$('taPl');if(!pl||$('taDays'))return;const sel=document.createElement('select');sel.id='taDays';sel.setAttribute('aria-label','Running days');sel.innerHTML=DAYP.map(([v,n])=>'<option value="'+v+'">'+n+'</option>').join('');pl.insertAdjacentElement('afterend',sel)})();
// tap a trip's days label to cycle through the presets
$('ttbRows').addEventListener('click',e=>{const b=e.target.closest('.dd');if(!b)return;e.stopPropagation();const l=ttCustom(),s=l[+b.dataset.d];if(!s)return;const cur=s.days??127,i=DAYP.findIndex(x=>x[0]===cur),nx=DAYP[(i+1)%DAYP.length][0];
 const rest=l.filter(x=>x!==s);if(!ttCapOk(rest,nx)||!tLimOk(rest,s.k,nx))return;if(nx===127)delete s.days;else s.days=nx;sfx('click');ttRender();sig=''});
// the old trains-per-day setting is replaced by the level/grade limit
try{OPS().day=0;OPS().f=1;const r=$('oDay');if(r&&r.closest('.srow'))r.closest('.srow').style.display='none'}catch(e){}
setInterval(()=>{try{const o=OPS();if(o.day)o.day=0;if(o.f!==1)o.f=1}catch(e){}},5000);

// ---------- per-train daily limit ----------
// A rake can only work so many trips a day: TLIM by type, +1 per 2 station levels above 1 and +1 per grade. Trips beyond a train's
// limit on a weekday (in departure order) don't run (ttAllowed, cached per list/level/grade); add, fill and day changes are checked.
const TLIM={commuter:24,local:16,express:8,intercity:8,bullet:10,sleeper:4,double:10,maglev:12,heritage:6,royal:2};
const tLim=k=>(TLIM[k]||8)+Math.floor(Math.max(0,(S.slv||1)-1)/2)+(S.grade|0);
// ---------- distance: round-trip rake usage ----------
// A trip keeps its train busy from departure for its round trip: there and back at the type's speed (SPD, km/h), compressed to game
// time by JT, plus a turnaround. tripKm uses real rail distance (kmBetween, already ×1.25) from this station to the destination.
const JT=1,tSpd=k=>Math.max(20,Math.min(SPD[k]||60,typeof locoSpd==='function'?locoSpd(k):999)),oneWay=s=>Math.round(tripKm(s)/tSpd(s.k)*60),tripKm=s=>Math.max(8,kmBetween(cityName(S.city).replace(/ [IVX]+$/,''),s.to)||40);
function rakeMin(s){const km=tripKm(s),v=tSpd(s.k),turn=km<200?10:km<800?30:60;return Math.max(25,Math.round(JT*2*km/v*60)+turn)}
const plusD=(m)=>{const d=Math.floor(m/1440);return d>0?' (+'+d+')':''};
const ttEst=s=>{const ow=oneWay(s),rt=rakeMin(s);return tripKm(s)+' km at '+tSpd(s.k)+' km/h · arrives '+s.to+' '+clk((s.dep+ow)%1440)+plusD(s.dep+ow)+' · back here '+clk((s.dep+rt)%1440)+plusD(s.dep+rt)};
const durTxt=m=>m>=1440?(m/1440).toFixed(m>=2880?0:1).replace('.0','')+' day'+(m>=2880?'s':''):m>=60?Math.floor(m/60)+' h'+(m%60?' '+m%60+' m':''):m+' m';
let TAC={key:'',set:null,why:null};
// which trip occurrences actually run each weekday: in week order, a train starts a trip only when it is back from the last one
// and is under its daily limit (two passes over the week so Saturday's long trips block Sunday)
function ttAllowed(s,w){const l=TT().list||[],key=l.length+'|'+(S.slv||1)+'|'+(S.grade|0)+'|'+l.reduce((a,x)=>a+x.dep+(x.days??127)*3+x.to.length*7,0);
 if(TAC.key!==key){const set=new Set(),why=new Map(),ev=[];for(const x of l)for(let d=0;d<7;d++)if((x.days??127)>>d&1)ev.push({x,d,t:d*1440+x.dep});ev.sort((a,b)=>a.t-b.t);
  for(let pass=0;pass<2;pass++){const busy={},cnt={};for(const e of ev){const k=e.x.k,t=e.t+pass*10080,ck=k+'#'+e.d;const id=e.x.no+'#'+k+'#'+e.d;
   if((busy[k]??-1e9)>t){if(pass)why.set(id,'busy');continue}if((cnt[ck]||0)>=tLim(k)){if(pass)why.set(id,'limit');continue}
   cnt[ck]=(cnt[ck]||0)+1;busy[k]=t+rakeMin(e.x);if(pass)set.add(id)}}TAC={key,set,why}}
 return TAC.set.has(s.no+'#'+s.k+'#'+w)}
const ttWhy=(s,w)=>TAC.why&&TAC.why.get(s.no+'#'+s.k+'#'+w);
// would a new trip run on at least one of its days?
function ttFits(l,trip){const keep=TT().list;TT().list=l.concat([trip]);TAC.key='';let ok=false;for(let d=0;d<7;d++)if((trip.days??127)>>d&1&&ttAllowed(trip,d))ok=true;TT().list=keep;TAC.key='';return ok}
function tLimOk(l,k,m,quiet){const lim=tLim(k);for(let d=0;d<7;d++)if(m>>d&1&&l.filter(x=>x.k===k&&(x.days??127)>>d&1).length>=lim){if(!quiet){const ty=tyOf(k);toast((ty?ty.name:'This train')+' can run at most '+lim+' trips a day. Buy another train or level up to raise it.')}return false}return true}

// ---------- distance fares ----------
// Ticket price × distance factor to the passenger's destination: 0.8 + km/150 (Mandya ≈1.1, Bengaluru ≈1.9, Chennai ≈5, Varanasi ≈20).
const distF=dest=>{if(!dest)return 1;const km=kmBetween(cityName(S.city).replace(/ [IVX]+$/,''),dest);return km?Math.min(25,.8+km/150):1};
{const _fo=fareOf;fareOf=function(r){return _fo(r)*distF(r.dest)}}
// add form: suggest running days for long routes
(()=>{const sug=()=>{const k=$('taTy').value,to=$('taTo').value,sel=$('taDays');if(!k||!to||!sel)return;const R=rakeMin({k,to});sel.value=R>2880?'1':R>1440?'42':'127'};
 for(const id of ['taTy','taTo'])$(id).addEventListener('change',sug)})();

// live estimate under the add form: arrival at the destination and when the train is back, from distance and the train's speed
(()=>{const box=$('taSug');if(!box||$('taEst'))return;const e=document.createElement('div');e.id='taEst';box.insertAdjacentElement('beforebegin',e);
 const upd=()=>{const k=$('taTy').value,to=$('taTo').value,dep=toM($('taDep').value||'06:00');if(!k||!to){e.textContent='';return}const ty=tyOf(k),s={k,to,dep};
  e.innerHTML='⏱ <b>'+clk(dep)+' '+cityName(S.city)+' → '+to+' '+clk((dep+oneWay(s))%1440)+plusD(dep+oneWay(s))+'</b> · '+tripKm(s)+' km at '+tSpd(k)+' km/h ('+durTxt(oneWay(s))+' each way) · '+(ty?ty.name:'train')+' back here '+clk((dep+rakeMin(s))%1440)+plusD(dep+rakeMin(s))};
 for(const id of ['taTy','taTo','taDep'])$(id).addEventListener('input',upd),$(id).addEventListener('change',upd);
 const _o=openTTBox;openTTBox=function(){_o();upd()}})();

// suburban services run short hops: the two nearest local stations
function ttNear2(){const here=cityName(S.city).replace(/ [IVX]+$/,''),L=cityRoutes().loc.slice().sort((a,b)=>kmBetween(here,a)-kmBetween(here,b));return L.slice(0,2).length?L.slice(0,2):cityRoutes().all.slice(0,2)}
