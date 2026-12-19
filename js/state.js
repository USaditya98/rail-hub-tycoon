const def=()=>({coins:15,gems:5,city:0,earned:0,served:0,sent:0,visits:0,ups:0,vips:0,life:0,mDone:0,mid:0,missions:[],plat2:0,plat3:0,plat4:0,
 lv:{flow:0,desk:0,gate:0,walk:0,fare:0,cap:0,freq:0},rooms:Object.fromEntries(ROOMS.concat(KIOSKS).map(r=>[r.k,0])),fleet:{express:0,intercity:0,bullet:0,sleeper:0,double:0,maglev:0,heritage:0,royal:0,local:0},
 staff:{master:0,greet:0,shop:0,cond:0},rate:0,saved:Date.now(),rushEnd:0,rushCd:0,boostEnd:0,onboarding:{checkedTimetable:false,openedShop:false,usedSignalPriority:false,dismissed:false}});
let S=def();
try{const d=JSON.parse(localStorage.getItem(KEY)||'null');if(d){const D=def();S={...D,...d,lv:{...D.lv,...d.lv},rooms:{...D.rooms,...d.rooms},fleet:{...D.fleet,...d.fleet},staff:{...D.staff,...d.staff},missions:Array.isArray(d.missions)?d.missions.filter(m=>MT[m.k]):[]};if(!d.onboarding)S.onboarding={checkedTimetable:true,openedShop:true,usedSignalPriority:true,dismissed:true}}}catch(e){}

const fmt=n=>{if(!isFinite(n))return '∞';if(n<1000)return n<100&&n%1?(Math.floor(n*10)/10)+'':Math.floor(n)+'';const u=['K','M','B','T','Qa','Qi','Sx','Sp','Oc','No','Dc','Ud','Dd'];let i=-1;while(n>=1000&&i<u.length-1){n/=1000;i++}return (n<10?n.toFixed(2):n<100?n.toFixed(1):Math.floor(n))+u[i]};
const mmss=s=>{s=Math.max(0,Math.ceil(s));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
const pick=a=>a[Math.floor(Math.random()*a.length)];
const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const ms=l=>2**Math.floor(l/10);
const stf=(k,p)=>1+p*(S.staff[k]||0);
const cityM=()=>3**S.city;
const rushOn=()=>Date.now()<S.rushEnd;
const boostOn=()=>Date.now()<S.boostEnd;
let E=null;const ev=k=>E&&E.k===k&&simT<E.end;
const tempM=()=>(rushOn()?2:1)*(boostOn()?2:1);
const spawnI=l=>F.flow(l)/stf('greet',.1);
const ticket=()=>F.fare(S.lv.fare)*cityM()*stf('cond',.25)*tempM()*(ev('fare')?2:1)*evm('fare')*(S.warrant?1.25:1)*priceM()*RTM()*lvM()*comboM();
const roomV=(r,l)=>r.base*1.15**(l-1)*ms(l)*cityM()*stf('shop',.25)*lvM();
const roomCost=(r,l)=>r.unlock*.35*1.22**(l-1);
const windows=()=>1+(S.lv.desk>=10)+(S.lv.desk>=25);
const gates=()=>Math.min(5,2+Math.floor(S.lv.gate/12));
const winX=i=>{const n=windows();return LAY.d.x+(i-(n-1)/2)*24};
const gateX=i=>{const n=gates();return LAY.g+(i-(n-1)/2)*26};
const spotY=()=>LAY.d.f==='u'?LAY.d.y-10:LAY.d.y+22;
const appr=()=>LAY.ap||[LAY.g,344];
const QN=()=>LAY.q.n;
const goal=()=>1e5*40**S.city;
const localTrain=()=>{const i=S.city%THEMES.length,t=THEMES[i];return {k:'local',wait:.9,dwell:5,name:LOCALT[i],seat:2.5,fare:6,cost:300000,col:t.wallLt,door:t.wall,dk:t.wall,stripe:'#ffffff',win:'#cfeefc',local:1}};
const allTrains=()=>TRAINS.concat([localTrain()]).map(tcfgApply);
const fleet=()=>{const f=allTrains().filter(t=>(!t.cost||S.fleet[t.k])&&tStat(t.k)==='run');return f.length?f:[allTrains()[0]]};
const G={n:0};
const nextTrain=()=>{const f=fleet();return f[G.n%f.length]};
const interval=()=>F.freq(S.lv.freq)/(1+.1*(fleet().length-1))*freqM();
const PLATMAX=80;

let riders=[],deskQ=[],winBusy=[null,null,null],gateQ=[[],[],[],[],[]],gateBusy=[0,0,0,0,0],pops=[],cars=[],log=[],fx=[],flyc=[];
let pcT=3,spawnT=0,carT=1,simT=0,platN=0,vipT=40,bagT=30,evT=70,bag=null;
const mkT=(dir,y0,bY,iY,t)=>({st:'away',nx:null,sched:null,delay:0,dep:0,off:t,t,x:0,v:0,boarded:0,assigned:0,ty:null,door:0,dir,y0,bY,iY});
const TA=mkT(-1,148,138,156,4),TB=mkT(1,18,72,56,9),TC=mkT(-1,-42,-52,-34,6),TD=mkT(1,-172,-118,-134,12);
TA.isl=TB.isl=1;TC.isl=TD.isl=2;TB.req='plat2';TC.req='plat3';TD.req='plat4';const TR=[TA,TB,TC,TD],TNUM=new Map([[TA,'1'],[TB,'2'],[TC,'3'],[TD,'4']]);
const opened=T=>!T.req||!!S[T.req];
const PLATS=[{k:'plat2',n:'Platform 2',cost:15000,eff:'Opens the second track on the first island.'},{k:'plat3',n:'Platform 3',cost:6e5,eff:'Builds a second island with its own escalators and a third track.'},{k:'plat4',n:'Platform 4',cost:2.5e7,eff:'Opens the fourth track on the second island.'}];

function resetSim(){riders=[];deskQ=[];winBusy=[null,null,null];gateQ=[[],[],[],[],[]];gateBusy=[0,0,0,0,0];pops=[];fx=[];for(const T of TR){T.st='away';T.ty=null;T.nx=null;T.sched=null;T.q2=null;T.block=0;T.door=0}log=[];bag=null;E=null}

function earn(a,x,y,col){if(col==='#8ff0c8'&&typeof moodM==='function')a*=moodM();S.coins+=a;S.earned+=a;S.life+=a;log.push([simT,a,col==='#8ff0c8'?1:0]);if(x!=null&&pops.length<40)pops.push({x,y,s:'+'+fmt(a),t:0,c:col||'#ffd23f'})}
function bonus(a,x,y,col){S.coins+=a;S.earned+=a;S.life+=a;if(x!=null)pops.push({x,y,s:'+'+fmt(a),t:0,c:col||'#ffd23f'})}
function burst(x,y){for(let i=0;i<26;i++){const a=Math.random()*7,v=40+Math.random()*80;fx.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-30,t:0,c:pick(MAG)})}}
let toastT=0;function toast(m){const t=$('toast');t.textContent=m;t.classList.add('show');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('show'),2600)}

const toDoor=(x,ex)=>[[x,814],[ex,814],[ex,696],[ex,684]];
let quick=3;
function mkQueued(){const i=deskQ.length,[qx,qy]=qpos(i);const r={x:qx+Math.random()*4-2,y:qy,st:'q',ex:LAY.ent,path:[],t:0,c:pick(SHIRTS),s:pick(SKIN),bag:Math.random()<.3,ph:Math.random()*6,mv:0,age:1,vip:false,type:'commuter'};riders.push(r);deskQ.push(r)}
function mk(vip){const ex=LAY.ent+Math.random()*28-14,near=quick>0||S.served<25;if(quick>0)quick--;const sx=near?cl(ex+Math.random()*80-40,20,380):20+Math.random()*360,open=KIOSKS.filter(o=>S.rooms[o.k]&&shopOpen()),ko=!near&&open.length&&Math.random()<.45?pick(open):null;const r={x:sx,y:near?716:842,st:'pre',ex,kio:ko,path:near?[[ex,696],[ex,684]]:ko?[[sx,814],[ko.front[0]+Math.random()*10-5,ko.front[1]]]:toDoor(sx,ex),t:0,c:vip?'#ffd23f':pick(SHIRTS),s:pick(SKIN),bag:!vip&&Math.random()<.3,ph:Math.random()*6,mv:0,age:0,vip:!!vip};if(!vip)dressRider(r,riderType());else r.type='business';riders.push(r)}
function move(r,tx,ty,dt){const dx=tx-r.x,dy=ty-r.y,d=Math.hypot(dx,dy),st=46*F.walk(S.lv.walk)*dt*(r.hurry?1.6:1);if(d<=st){r.x=tx;r.y=ty;return true}r.x+=dx/d*st;r.y+=dy/d*st;r.mv=1;return false}
function follow(r,dt){while(r.path.length){const p=r.path[0];if(move(r,p[0],p[1],dt))r.path.shift();else return false}return true}
const qpos=i=>[LAY.q.x+LAY.q.dx*i,LAY.q.y+LAY.q.dy*i];
const inside=o=>[o.x+22+Math.random()*(o.w-44),o.y+32+Math.random()*(o.h-50)];
const spot=()=>{for(let k=0;k<30;k++){const x=16+Math.random()*368;if(LAY.e.every(e=>Math.abs(e-x)>24))return [x,82+Math.random()*48]}return [24,110]};
const DOORS=[40,103,167,230,294,357];

// missions
function newMission(){const have=S.missions.map(m=>m.k);const ks=Object.keys(MT).filter(k=>!have.includes(k)&&(!MT[k].req||MT[k].req()));const k=pick(ks.length?ks:['serve']),t=MT[k],d=S.mDone;
 const n=t.earn?Math.max(200,Math.round(incMin()*4)):k==='vips'?Math.min(4,1+Math.floor(d/5)):Math.round(t.b*(1+d*.3));
 return {id:++S.mid,k,start:t.s(),n,g:Math.min(8,2+Math.floor(d/4))}}
function fillMissions(){while(S.missions.length<3)S.missions.push(newMission())}

let CLK0=null;const NOW=()=>(CLK0==null?(CLK0=typeof S.clock==='number'?S.clock:480):CLK0)+simT;
const day0=()=>{if(!S.date0){const d=new Date();d.setHours(0,0,0,0);S.date0=d.getTime()}return S.date0};
const dateOf=m=>{const d=new Date(day0());d.setDate(d.getDate()+Math.floor(m/1440));return d};
const fmtDate=m=>dateOf(m).toLocaleDateString(undefined,{weekday:'short',day:'numeric',month:'short'});
const weekend=m=>{const w=dateOf(m).getDay();return w===0||w===6};
const PERIODS=[[0,5,'Night service',2,.25,.04],[5,7,'Early morning',1.2,.7,.06],[7,9.5,'Morning rush',.7,2.5,.14],[9.5,16.5,'Daytime',1,1,.07],[16.5,19,'Evening rush',.7,2.5,.14],[19,24,'Evening',1.3,.6,.05]];
const period=m=>{const h=((m/60)%24+24)%24,p=PERIODS.find(p=>h>=p[0]&&h<p[1])||PERIODS[3];if(weekend(m)&&(p[2].includes('rush')||p[2]==='Daytime'))return {n:'Weekend service',hw:1.1,dm:1.15,dp:.05};return {n:p[2],hw:p[3],dm:p[4],dp:p[5]}};
const spotIsl=i=>{const sp=spot();if(i===2)sp[1]-=192;return sp};
