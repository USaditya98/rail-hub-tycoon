// ---------- clock events ----------
const FEST=['Mysuru Dasara','Goa Carnival','Shimla Winter Carnival','Jaisalmer Desert Festival','Shillong Cherry Blossom Festival','Mumbai Ganesh Utsav','Amritsar Baisakhi','Munnar Onam Festival','Leh Hemis Festival','Bengaluru Tech Summit'];
const STORM=[null,{n:'Sea fog',fx:'fog'},{n:'Snowstorm',fx:'snow'},{n:'Sandstorm',fx:'sand'},null,{n:'Thunderstorm',fx:'rain'},{n:'Autumn gale',fx:'leaves'},{n:'Thunderstorm',fx:'rain'},{n:'Snowstorm',fx:'snow'},null];
let CEV=null,lastEvK='';
function clockEv(m){const day=Math.floor(m/1440),h=((m/60)%24+24)%24,w=dateOf(m).getDay(),ci=S.city%THEMES.length;
 if(w===3&&h>=8&&h<22)return {k:'fest',n:FEST[ci],d:'more riders, shops ×2, fares ×1.5',until:'22:00',riders:1.5,shop:2,kiosk:2,fare:1.5,delay:1};
 if((w===0||w===6)&&h>=10&&h<17)return {k:'market',n:'Weekend market',d:'street kiosks ×3, more riders',until:'17:00',riders:1.25,shop:1,kiosk:3,fare:1,delay:1};
 if(day%3===1&&h>=15&&h<20){const st=STORM[ci]||{n:'Signal failure',fx:null};return {k:'storm',n:st.n,d:'trains may be delayed',until:'20:00',riders:.85,shop:1.2,kiosk:.6,fare:1,delay:4,fx:st.fx}}
 return null}
const evm=k=>CEV?CEV[k]:1;
function evTick(){CEV=clockEv(NOW());const k=CEV?CEV.k+CEV.n:'';if(k===lastEvK)return;const was=lastEvK;lastEvK=k;if(!CEV){if(was)toast('Special conditions have ended');return}
 if(!was&&simT<2)return evQuiet();
 if(CEV.k==='fest'){S.fests=(S.fests||0)+1;pushAnn(null,'Festival day','Today is the '+CEV.n+'! More riders, shops earn double and fares are up 50% until 22:00.','Good morning. Today is the '+CEV.n+'. Expect busier trains and a lively station. Enjoy the festival.')}
 else if(CEV.k==='market')pushAnn(null,'Weekend market','The weekend market is open on the plaza until 17:00. Street kiosks earn triple.','The weekend market is now open on the station plaza until 5 pm.');
 else{S.storms=(S.storms||0)+1;const why=CEV.n==='Signal failure'?'a signal failure':CEV.n.toLowerCase()+' conditions';pushAnn(null,'Service alert · '+CEV.n,CEV.n+' until 20:00. Trains may be delayed, so please allow extra time.','Attention please. Due to '+why+', services may be subject to delay. Please listen for further announcements.')}
 sfx('event')}
function evQuiet(){if(CEV&&CEV.k==='fest')S.fests=(S.fests||0)+1;if(CEV&&CEV.k==='storm')S.storms=(S.storms||0)+1}
// ---------- train upgrades ----------
const tLv=ty=>(S.tl||{})[ty.k]||0;
const tierFare=ty=>1+.12*tLv(ty);
const tierSeat=ty=>1+.1*Math.floor(tLv(ty)/5);
const tUpCost=(tr,l)=>Math.max(300,(tr.cost||800)*.4)*1.36**l;
// ---------- achievements ----------
const ACH=[
 ['first','First ticket','Sell your first ticket',1,()=>[S.served,1]],
 ['t1k','Busy booth','Sell 1,000 tickets',3,()=>[S.served,1000]],
 ['t100k','Ticket empire','Sell 100,000 tickets',8,()=>[S.served,1e5]],
 ['tr100','On the move','Send off 100 trains',3,()=>[S.sent,100]],
 ['tr1k','Rail network','Send off 1,000 trains',6,()=>[S.sent,1000]],
 ['ontime','Like clockwork','Run 50 trains that leave exactly on time',4,()=>[S.ontime||0,50]],
 ['rush','Rush hour hero','Get through a whole rush hour with no missed trains',5,()=>[S.rushOK||0,1]],
 ['night','Night owl','Keep the station running through a whole night',3,()=>[S.nights||0,1]],
 ['plat4','Four platforms','Open all 4 platforms',5,()=>[1+(S.plat2?1:0)+(S.plat3?1:0)+(S.plat4?1:0),4]],
 ['shops','Shopping centre','Open all 12 shops in one city',5,()=>[ROOMS.concat(KIOSKS).filter(r=>S.rooms[r.k]).length,12]],
 ['fleet','Full fleet','Own all 10 trains in one city',6,()=>[fleet().length,10]],
 ['upg','First class','Upgrade any train to Lv 10',4,()=>[Math.max(0,...Object.values(S.tl||{})),10]],
 ['vip','Red carpet','Tap 10 VIP riders',3,()=>[S.vips,10]],
 ['bags','Lost and found','Return 10 lost bags',3,()=>[S.bags||0,10]],
 ['miss','Mission ace','Complete 10 missions',4,()=>[S.mDone,10]],
 ['staff','Top staff','Train a staff member to Lv 5',4,()=>[Math.max(...Object.values(S.staff)),5]],
 ['pchg','Platform shuffle','See 10 platform changes',2,()=>[S.pchg||0,10]],
 ['fest','Festival fan','Run your station on a festival day',3,()=>[S.fests||0,1]],
 ['storm','Weather the storm','Keep running through a storm or service alert',3,()=>[S.storms||0,1]],
 ['m1','Millionaire','Earn 1M coins in total',2,()=>[S.life,1e6]],
 ['b1','Billionaire','Earn 1B coins in total',6,()=>[S.life,1e9]],
 ['city3','Moving on','Reach your third city',5,()=>[S.city+1,3]],
 ['tour','World tour','Visit all 10 cities',12,()=>[S.city+1,10]],
 ['royal','Royal welcome','Complete the royal visit story',8,()=>[S.story&&S.story.done?1:0,1]]
];
let RT={on:false},NT=false;
function achTick(){S.ach=S.ach||{};const p=period(NOW()).n,h=((NOW()/60)%24+24)%24;
 if(/rush/.test(p)){if(!RT.on)RT={on:true,m:S.missed||0,s:S.sent}}else if(RT.on){if((S.missed||0)===RT.m&&S.sent-RT.s>=3)S.rushOK=(S.rushOK||0)+1;RT.on=false}
 if(h<1)NT=true;if(NT&&h>=5&&h<6){S.nights=(S.nights||0)+1;NT=false}
 for(const [id,n,d,g,f] of ACH){if(S.ach[id])continue;const [c,t]=f();if(c>=t){S.ach[id]=1;S.gems+=g;sfx('claim');toast('Achievement unlocked: '+n+' · +'+g+' gems');burst(200,cam.y+120);break}}
 storyTick()}
// ---------- royal visit story ----------
const STORY=[null,
 {n:'Polish the station',d:'A letter from the palace! Royal guests are coming. Open 6 shops or kiosks in this city.',g:3,p:()=>[ROOMS.concat(KIOSKS).filter(r=>S.rooms[r.k]).length,6]},
 {n:'Room for royalty',d:'The Maharaja Express needs space. Have at least 2 platforms open.',g:3,p:()=>[1+(S.plat2?1:0)+(S.plat3?1:0)+(S.plat4?1:0),2]},
 {n:'Clockwork service',d:'Show the palace a punctual railway. Run 20 trains that leave exactly on time.',g:4,p:()=>[(S.ontime||0)-(S.story.b||0),20]},
 {n:'The Maharaja Express',d:'',g:15,p:()=>[S.story.arrived?1:0,1]}];
const ROYAL={k:'royalsp',cars:5,name:'Maharaja Express',seat:3,fare:40,wait:1,dwell:10,cost:0,col:'#5a1e3a',door:'#4a1830',dk:'#ffd23f',stripe:'#ffd23f',win:'#ffe9b0',special:1};
function storyTick(){if(!S.story){if(S.city>=1||S.life>=5e4){S.story={ch:1,b:0};showModal('A letter from the palace','Royal guests will visit your station aboard the Maharaja Express. Get ready in four chapters: look for the Royal visit card in the Goals tab.',null,'Let’s get ready');sfx('event')}return}
 const st=S.story;if(st.done||st.ch!==4)return;if(!st.at)st.at=Math.ceil((NOW()+45)/60)*60;if(!st.arrived&&NOW()>st.at+40){st.at=Math.ceil((NOW()+30)/60)*60;st.sent=0}}
function storyItem(){const st=S.story;if(!st)return null;if(st.done)return {id:'story',wide:1,n:'Royal visit complete',lv:'Royal warrant',eff:'The royal guests loved your station. Royal warrant: every fare is 25% higher, in every city, forever.'};
 const c=STORY[st.ch],[a,t]=c.p(),ok=a>=t,d=st.ch===4?(st.arrived?'The Maharaja Express arrived! Claim your royal reward.':'The Maharaja Express is due at platform 1 at '+clk(st.at||NOW())+' on '+fmtDate(st.at||NOW())+'. Keep platform 1 running to welcome it.'):c.d;
 return {id:'story',wide:1,n:'Royal visit · Chapter '+st.ch+' of 4: '+c.n,lv:'+'+c.g+' gems'+(st.ch===4?' + Royal warrant':''),eff:d,prog:Math.min(1,Math.max(0,a)/t),label:ok?'Claim':'In progress',claim:1,ready:ok,can:ok,act:()=>{if(!ok)return;S.gems+=c.g;sfx('claim');burst(200,cam.y+150);
  if(st.ch===4){st.done=true;S.warrant=1;const b=Math.max(500,incMin()*10);bonus(b);showModal('Royal warrant granted','The royal guests loved your station. Every fare is now 25% higher in every city.',null,'Wonderful')}else{st.ch++;if(st.ch===3)st.b=S.ontime||0;toast('Chapter '+st.ch+': '+STORY[st.ch].n)}}}}
// ---------- realism: riders, rating, money, operations ----------
const RTYPES={commuter:{n:'Commuter',pay:1,shop:.55},tourist:{n:'Tourist',pay:1.6,shop:.9},business:{n:'Business',pay:2.5,shop:.45},season:{n:'Season ticket',pay:0,shop:.45}};
function seasonOf(m){const d=dateOf(m),mo=d.getMonth(),dd=d.getDate(),h=((m/60)%24+24)%24;
 if((mo===11&&dd===31&&h>=20)||(mo===0&&dd===1&&h<3))return {n:'New Year’s Eve',riders:1.8,shop:1.3,tour:.5,xmas:1,ny:1};
 if(mo===11)return {n:'Christmas season',riders:1.1,shop:1.4,tour:.35,xmas:1};
 if(mo<=1)return {n:'Winter',riders:.9,shop:1,tour:.2};
 if(mo<=4)return {n:'Spring',riders:1,shop:1,tour:.25};
 if(mo<=7)return {n:'Summer holidays',riders:1.1,shop:1.15,tour:.5};
 return {n:'Autumn',riders:1,shop:1,tour:.2}}
let SEA=null;
function riderType(){const p=period(NOW()).n,tour=(SEA?SEA.tour:.25)*(/rush/.test(p)?.3:1)*(weekend(NOW())?1.6:1);if(Math.random()<tour)return 'tourist';const q=Math.random();
 if(/rush/.test(p))return q<.5?'commuter':q<.82?'season':'business';if(p==='Night service')return q<.75?'commuter':'season';return q<.6?'commuter':q<.75?'season':'business'}
function dressRider(r,type){r.type=type;r.etk=(type==='commuter'&&Math.random()<.5)||(type==='business'&&Math.random()<.6);if(type==='business'){r.c=pick(['#2c3e50','#34495e','#4a4a4a']);r.bag='b'}else if(type==='tourist'){r.c=pick(['#ff8a00','#e84393','#00b894','#fdcb6e']);r.bag='p'}
 if(S.lifts&&Math.random()<.12)r.acc=pick(['wheel','pram'])}
// destinations and booking
let DESTS=new Set(),BOOK=[];
function refreshDests(){BOOK=timetable(10).filter(e=>e.s!=='d'&&e.s!=='c'&&!e.cancel);DESTS=new Set(BOOK.map(e=>e.dest))}
function book(r){const now=NOW(),pool=BOOK.filter(e=>e.dep-now>6),src=(pool.length?pool:BOOK).slice(0,4);if(!src.length){r.dest=null;r.tcol=null;return}const e=r.type==='tourist'?src[Math.min(src.length-1,Math.floor(Math.random()**1.7*Math.min(3,src.length)))]:Math.random()<.8?src[0]:src[Math.min(src.length-1,1)];r.dest=e.dest;r.tcol=e.ty.col;r.bty=e.ty}
function destIsl(dest){if(!dest)return 0;for(const T of TR){if(!opened(T)||T.dest!==dest)continue;if(T.st==='away'?T.nx:T.st==='in'||T.st==='stop')return T.isl}return 0}
// rating
const RTM=()=>.8+.4*(S.rating??70)/100;
const EVL={miss:[],canc:[],del:[],brd:[]};let RB={};
function rateTick(){const now=NOW();for(const k in EVL)EVL[k]=EVL[k].filter(t=>now-t[0]<120);
 const isl=S.plat3?2:1,q=Math.max(0,(deskQ.length/QN()-.6)/.4)*15,cr=Math.max(0,(platN/(PLATMAX*isl)-.55)/.45)*20,mi=(()=>{const m=EVL.miss.reduce((a,b)=>a+b[1],0),bd=EVL.brd.reduce((a,b)=>a+b[1],0);return Math.min(20,60*m/(m+bd+10))})(),
  de=EVL.del.length?Math.min(15,EVL.del.reduce((a,b)=>a+b[1],0)/EVL.del.length*3):0,dirt=(100-(S.clean??100))*.3,ca=Math.min(15,EVL.canc.length*5),fac=(S.toilets?5:0)+(S.lifts?5:0)+(S.bins?3:0);
 const tgt=cl(92-q-cr-mi-de-dirt-ca+fac,0,100);S.rating=(S.rating??70)+(tgt-(S.rating??70))*.06;RB={q,cr,mi,de,dirt,ca,fac}}
const stars=()=>{const n=Math.round((S.rating??70)/20);return '★'.repeat(n)+'☆'.repeat(5-n)};
// fares and demand
const FP=[{n:'Budget',p:.8,d:1.2},{n:'Standard',p:1,d:1},{n:'Premium',p:1.3,d:.78}];
const fpol=()=>FP[S.fp??1],offpk=()=>!!S.offpk&&!/rush/.test(period(NOW()).n);
const priceM=()=>fpol().p*(offpk()?.7:1);
const demandM=()=>(SEA?SEA.riders:1)*(typeof SM==='function'?SM().demandMult:1)*fpol().d*(offpk()?1.25:1)*(S.lifts?1.12:1)*(S.toilets?1.04:1);
// money out
const costLog=[];const tb=()=>F.fare(S.lv.fare)*cityM();
function spend(a,label){a=Math.min(a,S.coins);if(!(a>0))return;S.coins-=a;costLog.push([simT,a,label])}
const depCost=T=>ncars(T.ty)*2*tb()*locoCostM(T.ty)*rakeCost(T.ty);
const wageD=()=>12*tb(),wageC=()=>6*tb();
// drivers, cleaners, depot, wear
const inService=()=>TR.filter(T=>opened(T)&&T.st!=='away').length;
const nPlat=()=>1+(S.plat2?1:0)+(S.plat3?1:0)+(S.plat4?1:0);
const crewOff=()=>{const c=S.crewSick;return c&&NOW()<c.until?c.n:0};
const drivers=()=>Math.max(1,nPlat()-crewOff())+(S.xdrivers||0);
const hireD=()=>2500*2**(S.xdrivers||0),hireC=()=>1500*1.8**(S.cleaners||0);
const wear=k=>(S.wear||{})[k]||0;
const svcCost=tr=>Math.max(200,(tr.cost||800)*.05);
// cancellations, buses, freight
let CANC=[],BUS=null,LASTFRT=-1e9;
function cancelTrain(T,ty,why){logCanc(T,ty,why);CANC.push({pl:TNUM.get(T),ty,dest:T.dest,sched:T.sched,until:T.sched+6});EVL.canc.push([NOW(),1]);S.canc=(S.canc||0)+1;if(why==='severe weather')BUS={until:NOW()+45};
 pushAnn(null,'Cancelled · Platform '+TNUM.get(T),'The '+clk(T.sched)+' '+ty.name+' to '+T.dest+' has been cancelled due to '+why+'. Please take the next service'+(BUS?' or the replacement bus outside.':'.'),'We are sorry to announce that the '+clk(T.sched).replace(':',' ')+' '+ty.name+' service to '+T.dest+' has been cancelled. This is due to '+why+'. '+(BUS?'A replacement bus service is operating from the station forecourt. ':'')+'We apologise for the disruption to your journey.',true)}
function startFreight(T){const n=6+Math.floor(Math.random()*5),len=110+n*70;T.frt={x:T.dir<0?W0+LINE:-len-LINE,len,n,v:230,cols:Array.from({length:n},()=>pick(['#c0392b','#2980b9','#27ae60','#f39c12','#8e44ad','#7f8c8d']))};
 pushAnn(null,'Through train · Platform '+TNUM.get(T),'The train approaching platform '+TNUM.get(T)+' does not stop here. Please stand well back from the platform edge.','The train now approaching platform '+TNUM.get(T)+' does not stop here. Please stand well back from the edge of platform '+TNUM.get(T)+'.',true);sfx('toot',0,{k:'freight'})}
function freightTick(T,dt){const f=T.frt;if(!f)return;f.x+=T.dir*f.v*dt*(f.x>W0+40||f.x+f.len<-40?3:1);if(T.dir<0?f.x<-f.len-LINE:f.x>W0+LINE){logFrt(T,f);T.frt=null;LASTFRT=NOW();const fee=tb()*6;bonus(fee,200,T.y0+20,'#cfe0e6');S.freight=(S.freight||0)+1}}
function drawFreight(T){const f=T.frt;if(!f)return;const Y0=T.y0+2,dr=T.dir;let x=f.x;const parts=[{w:104,loco:1}].concat(f.cols.map(c=>({w:66,c})));if(dr>0)parts.reverse();
 for(const p of parts){const xr=advance(T.y0,x,p.w),Y=Y0,yA=yardOff(T.y0,x),yB=yardOff(T.y0,xr);ctx.save();ctx.translate((x+xr)/2,Y0+20+(yA+yB)/2);ctx.rotate(Math.atan2(yB-yA,xr-x));ctx.translate(-(x+p.w/2),-(Y0+20));if(p.loco){box(x+2,Y+3,p.w,40,8,'rgba(0,0,0,.15)');box(x,Y,p.w,40,dr<0?12:6,'#8b2e2e');ctx.fillStyle='#ffd23f';for(let i=0;i<4;i++)ctx.fillRect(x+8+i*24,Y+30,14,4);box(dr<0?x+4:x+p.w-18,Y+6,14,26,5,'#1f2d35');circ(dr<0?x+2:x+p.w-2,Y+10,2.4,'#fff6b0');circ(dr<0?x+2:x+p.w-2,Y+30,2.4,'#fff6b0')}
  else{box(x,Y+16,p.w,8,2,'#4a4a4a');box(x+3,Y+2,p.w-6,36,2,p.c);ctx.fillStyle='rgba(255,255,255,.18)';for(let i=0;i<5;i++)ctx.fillRect(x+8+i*11,Y+4,2,32)}ctx.restore();x=advance(T.y0,xr,4)}}
// litter
let LITTER=[];function seedLitter(){LITTER=[];let sd=LI*97+13;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;for(let k=0;k<400&&LITTER.length<40;k++){const c=Math.floor(rnd()*GW),r=8+Math.floor(rnd()*(GH-10));if(!grid[r*GW+c]){const q=ctr(c,r);LITTER.push([q[0]+rnd()*4-2,q[1]+rnd()*4-2,Math.floor(rnd()*3)])}}}
const litterN=()=>Math.min(LITTER.length,Math.floor((100-(S.clean??100))/3.5));
function dirt(a){S.clean=Math.max(0,(S.clean??100)-a*(S.bins?.5:1)*(1+riders.length/250))}
function opsTick(){SEA=seasonOf(NOW());refreshDests();rateTick();
 spend((drivers()*wageD()+(S.cleaners||0)*wageC())/60,'Wages');
 S.clean=Math.min(100,(S.clean??100)+(S.cleaners||0)*.35);
 if(S.depot&&S.wear)for(const k in S.wear)S.wear[k]=Math.max(0,S.wear[k]-.25);
 CANC=CANC.filter(c=>c.until>NOW());if(BUS&&NOW()>BUS.until)BUS=null;
 const now=NOW();let xf=0;const cd=new Set(CANC.map(c=>c.dest));
 for(const r of riders){if(!r.dest||r.alight)continue;if(!DESTS.has(r.dest)){if((r.st==='plat'||r.st==='up')&&!cd.has(r.dest)){S.missed=(S.missed||0)+1;EVL.miss.push([now,1])}book(r);continue}
  if(r.st==='plat'&&!r.path.length&&xf<6&&S.plat3){const i=destIsl(r.dest);if(i&&i!==(r.isl||1)){r.st='xfer';r.hurry=1;r.to=i;r.path=[[pick(LAY.e)+Math.random()*16-8,(r.isl||1)===2?-80:110]];xf++}}}
 const len0=110+10*70+60,frtOK=!FRW&&!TR.some(T=>T.frt)&&now-LASTFRT>45&&!/rush/.test(period(now).n);for(const T of TR){if(!frtOK||!opened(T)||T.st!=='away'||!T.nx||T.frt)continue;const ahead=T.dep-(T.nx.dwell*TF)-ARR-now;if(ahead>(W0+len0)/230+11&&Math.random()<.03){warnFreight(T,now);break}}}
