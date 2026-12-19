// ---------- data presets: coach rakes, SBC–MYS corridor, freight consists, season specs ----------
const COACH_SPECS={
 LHB_EC_CC:{label:'LHB AC Chair Car (EC/CC)',seatsPerCoach:72,firstClassShare:.25,boardingSpeedMult:1.10,fareMult:1.45,upkeepPerCoach:160,lengthM:24},
 LHB_MIXED:{label:'LHB Mixed (SL/3A/2S/GEN)',seatsPerCoach:84,firstClassShare:.25,boardingSpeedMult:1.00,fareMult:1.15,upkeepPerCoach:120,lengthM:24},
 ICF_GEN:{label:'ICF Unreserved / 2S',seatsPerCoach:90,firstClassShare:0,boardingSpeedMult:.90,fareMult:.90,upkeepPerCoach:95,lengthM:22.3},
 MEMU_CAR:{label:'MEMU Commuter',seatsPerCoach:110,firstClassShare:0,boardingSpeedMult:1.25,fareMult:.85,upkeepPerCoach:85,lengthM:21.3},
 LUXURY_LHB:{label:'Luxury Suites (Maharaja)',seatsPerCoach:10,firstClassShare:1,boardingSpeedMult:.80,fareMult:3.50,upkeepPerCoach:280,lengthM:24}};
const RAKE_BASE=COACH_SPECS.LHB_MIXED;
const RAKE_DEF={commuter:'MEMU_CAR',local:'MEMU_CAR',express:'LHB_MIXED',intercity:'LHB_MIXED',bullet:'LHB_EC_CC',sleeper:'LHB_EC_CC',double:'LHB_EC_CC',maglev:'LHB_EC_CC',heritage:'ICF_GEN',royal:'LUXURY_LHB'};
const rakeKey=k=>{const r=((S.tcfg||{})[k]||{}).rake;return COACH_SPECS[r]?r:(RAKE_DEF[k]||'LHB_MIXED')};
const rakeOf=k=>COACH_SPECS[rakeKey(k)];
const rakeSeat=ty=>ty?rakeOf(ty.k).seatsPerCoach/RAKE_BASE.seatsPerCoach:1;
const rakeFare=ty=>ty?rakeOf(ty.k).fareMult/RAKE_BASE.fareMult:1;
const rakeCost=ty=>ty?rakeOf(ty.k).upkeepPerCoach/RAKE_BASE.upkeepPerCoach:1;
const rakeBoard=ty=>ty?rakeOf(ty.k).boardingSpeedMult:1;
const rakeFC=ty=>ty?rakeOf(ty.k).firstClassShare:0;
const rakeSelect=k=>{const cur=rakeKey(k);return '<select data-od="rake" data-k="'+k+'" aria-label="Coach type">'+Object.entries(COACH_SPECS).map(([id,r])=>'<option value="'+id+'"'+(id===cur?' selected':'')+'>'+r.label+'</option>').join('')+'</select>'};
const rakeInfo=k=>{const r=rakeOf(k);return r.seatsPerCoach+' seats/coach · '+Math.round(r.firstClassShare*100)+'% first · fare ×'+(r.fareMult/RAKE_BASE.fareMult).toFixed(2)+' · boarding ×'+r.boardingSpeedMult.toFixed(2)+' · '+r.lengthM+' m'};
// SBC–MYS corridor
const CORRIDOR=[{code:'SBC',name:'KSR Bengaluru',km:0,major:1},{code:'KGI',name:'Kengeri',km:12},{code:'RMGM',name:'Ramanagaram',km:45},{code:'CPT',name:'Channapatna',km:56},{code:'MAD',name:'Maddur',km:75},{code:'MYA',name:'Mandya',km:93,major:1},{code:'PANP',name:'Pandavapura',km:119},{code:'S',name:'Srirangapatna',km:124},{code:'MYS',name:'Mysuru Junction',km:139,major:1}];
const corOn=()=>['Mysuru','Bengaluru'].includes(cityName(S.city));
const corNear=km=>CORRIDOR.reduce((a,b)=>Math.abs(b.km-km)<Math.abs(a.km-km)?b:a);
function corTrains(){const here=cityName(S.city),other=here==='Mysuru'?'Bengaluru':'Mysuru',out=[];for(const r of running()){if(r.city!==other)continue;
 const fromSBC=here==='Mysuru'?(r.dir==='in'?r.f:1-r.f):(r.dir==='in'?1-r.f:r.f);out.push({...r,km:Math.round(fromSBC*139)})}return out}
function corRender(){const el=$('corBox');if(!el||el.hidden)return;const W=620,X=km=>20+km/139*(W-40),tr=corTrains();
 let g='<line x1="20" y1="60" x2="'+(W-20)+'" y2="60" stroke="#8d6e63" stroke-width="4"/><line x1="20" y1="60" x2="'+(W-20)+'" y2="60" stroke="#fff" stroke-width="1.2" stroke-dasharray="3 5"/>';
 CORRIDOR.forEach((s,i)=>{const x=X(s.km),up=i%2;g+='<circle cx="'+x+'" cy="60" r="'+(s.major?6:4)+'" fill="'+(s.major?'#13232b':'#fff')+'" stroke="#13232b" stroke-width="1.5"/><text x="'+x+'" y="'+(up?40:86)+'" text-anchor="middle" font-size="'+(s.major?10:8.5)+'" font-weight="'+(s.major?700:500)+'" fill="#13232b">'+s.code+'</text><text x="'+x+'" y="'+(up?30:97)+'" text-anchor="middle" font-size="7.5" fill="#56707a">'+s.km+' km</text>'});
 for(const r of tr){const x=X(r.km);g+='<circle cx="'+x+'" cy="60" r="5.5" fill="'+r.ty.col+'" stroke="#13232b" stroke-width="1.2"/>'}
 $('corSvg').innerHTML=g;$('corList').innerHTML=tr.length?tr.map(r=>{const n=corNear(r.km);return '<li><i class="tdot" style="background:'+r.ty.col+'"></i><b>'+r.s.no+' '+r.ty.name+'</b> <small>'+locoOf(r.s.k).c+'</small><span>near '+n.name+' ('+n.code+', km '+r.km+') · '+(r.dir==='in'?'arriving ':'reaches ')+clk(r.eta)+(r.late?' · <em>'+r.late+' min late</em>':'')+'</span></li>'}).join(''):'<li>No trains on the Bengaluru–Mysuru line right now.</li>'}
// freight consists
const FREIGHT_SPECS=[{id:'CONCOR',name:'Container Freight (BOXN/BLC)',loco:'WAG-9',coaches:40,passSpeedKmh:75,blockTimeMin:2.4},{id:'COAL',name:'Coal Rake (BOXN)',loco:'WAG-7',coaches:58,passSpeedKmh:60,blockTimeMin:3.1},{id:'CEMENT',name:'Cement Express (BCN)',loco:'WDG-4',coaches:42,passSpeedKmh:65,blockTimeMin:2.7},{id:'PARCEL',name:'Parcel Express (VPU)',loco:'WAP-4',coaches:18,passSpeedKmh:100,blockTimeMin:1.6}];
function frtConsist(T,c){const f=T.frt;if(!f||!c)return;const n=cl(Math.round(c.coaches/3),6,20),len=110+n*70;f.n=n;f.len=len;f.x=T.dir<0?W0+LINE:-len-LINE;f.cols=Array.from({length:n},()=>pick(['#7f8c8d','#8d6e63','#c0392b','#2980b9','#6d4c41']));f.v=(W0+len)/c.blockTimeMin;f.cons=c.name;f.loco=c.loco}
// seasons: fog chance (any season) and signal failures
const SEASON_SPECS={spring:{wearMult:1,fogChance:.05,sigFailChance:.03},summer:{wearMult:1.1,fogChance:.02,sigFailChance:.04},monsoon:{wearMult:1.25,fogChance:.15,sigFailChance:.12},winter:{wearMult:1.05,fogChance:.35,sigFailChance:.05}};
for(const k in SEASON_SPECS)SEA_MODS[k].wearMult=SEASON_SPECS[k].wearMult;
let SIGF=null;const sigFailed=T=>!!SIGF&&SIGF.T===T&&NOW()<SIGF.until;
let sfAcc=0;function specsTick(dt){sfAcc+=dt;if(sfAcc<1)return;sfAcc-=1;const now=NOW();if(SIGF&&now>=SIGF.until){toast('Signal at platform '+TNUM.get(SIGF.T)+' repaired');SIGF=null}
 if(!SIGF&&svcOpen()&&fxOn()&&Math.random()<(SEASON_SPECS[S.season]||SEASON_SPECS.spring).sigFailChance/60){const ps=TR.filter(opened);if(!ps.length)return;const T=pick(ps);SIGF={T,until:now+15};
  pushAnn(null,'Signal failure · Platform '+TNUM.get(T),'The home signal for platform '+TNUM.get(T)+' has failed. Trains must be cleared by hand for about 15 minutes.','Attention please. Due to a signal failure, trains to platform '+TNUM.get(T)+' may be delayed.')}}
{const _fv=flowView;flowView=function(v){_fv(v==='cor'?'net':v);const cor=v==='cor';$('corBox').hidden=!cor;if(cor){$('netSvg').parentElement.hidden=true;corRender()}for(const b of document.querySelectorAll('#netTabs button'))b.setAttribute('aria-selected',b.dataset.v===v)}}
{const _nr=netRender;netRender=function(){_nr();$('corTab').hidden=!corOn();if(!corOn()&&!$('corBox').hidden)flowView('net');corRender()}}
