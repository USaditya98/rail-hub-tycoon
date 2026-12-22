// ---------- control layer: settings centre, command palette, minimap, graphics quality, difficulty, notifications, edge pan ----------
// Loaded last (after main.js). Settings live in S.set via SET(): diff 0/1/2, pauseInc, pauseRoute, notif all/imp/off, gfx 0 high/1 balanced/2 performance,
// fps, mini, edge, invZ, zoomS, panS.
const CSET=k=>{const t=SET(),d={diff:1,pauseInc:1,pauseRoute:0,notif:'all',gfx:0,fps:0,mini:1,edge:0,invZ:0,zoomS:1,panS:1};return t[k]??d[k]};
const GFX=()=>MIN?0:CSET('gfx');
const CKEYS=[['Ctrl K','Command palette'],['Space','Pause / resume'],['1 2 3','Game speed'],['W A S D','Move the map'],['+ −','Zoom'],['F','Fit whole line / back'],['I','Minimap on / off'],['Enter','Let in the train waiting longest'],
 ['Z X C V B','Station, Trains, Shops, Staff, Goals'],['T','Timetable'],['G','Signal box'],['L','Departures, log, today'],['M / N','Music / sound effects'],['O','Settings'],['Esc','Close the open window']];



// ----- settings centre: tabbed layout built around the existing sections -----
(()=>{const box=document.querySelector('#settings .sbox');if(!box)return;const secs=[...box.querySelectorAll(':scope > section')],by=t=>secs.find(s=>(s.querySelector('h3')||{}).textContent===t);
 const opsS=by('Operations'),sndS=by('Sound'),dispS=by('Display'),saveS=by('Save'),keysRow=$('sKeys')&&$('sKeys').closest('.sbtns');
 const mk=(h,html)=>{const s=document.createElement('section');s.innerHTML='<h3>'+h+'</h3>'+html;return s};
 const row=(label,ctl)=>'<label class="srow"><span>'+label+'</span>'+ctl+'</label>';
 const seg=(id,opts)=>'<div class="seg" id="'+id+'">'+opts.map(([v,l])=>'<button type="button" data-v="'+v+'">'+l+'</button>').join('')+'</div>';
 const game=mk('Gameplay','<p class="snote">Difficulty changes delay refunds and how often incidents happen.</p>'
  +'<div class="srow"><span>Difficulty</span>'+seg('cDiff',[[0,'Relaxed'],[1,'Standard'],[2,'Realistic']])+'</div>'
  +row('Pause when an incident needs a decision','<input type="checkbox" id="cPauseInc">')
  +row('Pause when a train waits for a route','<input type="checkbox" id="cPauseRoute">')
  +'<div class="srow"><span>Notifications</span>'+seg('cNotif',[['all','All'],['imp','Important'],['off','Off']])+'</div>'
  +'<p class="snote">Important shows delays, incidents, failures and trains waiting. Everything still goes to the event log.</p>');
 const ctl=mk('Controls',row('Edge panning (move the mouse to the screen edge)','<input type="checkbox" id="cEdge">')
  +row('Edge-pan speed <b id="cPanV"></b>','<input type="range" id="cPan" min="0.5" max="2" step="0.25">')
  +row('Invert mouse-wheel zoom','<input type="checkbox" id="cInv">')
  +row('Zoom sensitivity <b id="cZoomV"></b>','<input type="range" id="cZoom" min="0.5" max="2" step="0.25">')
  +'<div class="kbt" id="cKeys"></div>');
 const gfx=mk('Graphics','<div class="srow"><span>Quality</span>'+seg('cGfx',[[0,'High'],[1,'Balanced'],[2,'Performance']])+'</div>'
  +'<p class="snote">Balanced turns off smoke and rain splashes. Performance also hides platform crowds and furniture and renders at standard resolution.</p>'
  +row('Minimap','<input type="checkbox" id="cMini">')+row('Performance overlay (frame rate)','<input type="checkbox" id="cFps">'));
 // move gameplay rows out of Display
 for(const id of ['sInc','sSeason']){const r=$(id)&&$(id).closest('.srow');if(r)game.appendChild(r)}
 const st=$('sTheme');if(st){const b=st.querySelectorAll('button');if(b[0])b[0].textContent='Detailed';if(b[1])b[1].textContent='Schematic'}
 const tabs=[['Gameplay',[game]],['Operations',[opsS]],['Display',[dispS,gfx]],['Audio',[sndS]],['Controls',[ctl]],['Data',[saveS]]];
 const head=box.querySelector('.shead'),nav=document.createElement('nav'),body=document.createElement('div');nav.className='stabs';body.className='sbody';nav.setAttribute('role','tablist');
 for(const [n,list] of tabs){const b=document.createElement('button');b.type='button';b.textContent=n;b.setAttribute('role','tab');nav.appendChild(b);for(const s of list)if(s){s.dataset.tab=n;body.appendChild(s)}}
 if(keysRow)keysRow.remove();box.classList.add('tabbed');head.after(nav);nav.after(body);
 const show=n=>{for(const b of nav.children)b.setAttribute('aria-selected',b.textContent===n);for(const s of body.children)s.hidden=s.dataset.tab!==n;localStorage.setItem('rht-stab',n)};
 nav.addEventListener('click',e=>{const b=e.target.closest('button');if(b)show(b.textContent)});show(localStorage.getItem('rht-stab')||'Gameplay');
 const segBind=(id,key,num,after)=>{const el=$(id);const paint=()=>{for(const b of el.children)b.setAttribute('aria-pressed',String(b.dataset.v)===String(CSET(key)))};
  el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;SET()[key]=num?+b.dataset.v:b.dataset.v;paint();after&&after();save()});return paint};
 const chk=(id,key,after)=>{const el=$(id);el.addEventListener('change',()=>{SET()[key]=el.checked?1:0;after&&after();save()});return ()=>{el.checked=!!CSET(key)}};
 const rng=(id,key,lab)=>{const el=$(id);const p=()=>{$(lab).textContent='×'+(+CSET(key)).toFixed(2).replace(/0$/,'')};el.addEventListener('input',()=>{SET()[key]=+el.value;p()});return ()=>{el.value=CSET(key);p()}};
 const fills=[segBind('cDiff','diff',1),chk('cPauseInc','pauseInc'),chk('cPauseRoute','pauseRoute'),segBind('cNotif','notif',0),chk('cEdge','edge'),rng('cPan','panS','cPanV'),chk('cInv','invZ'),rng('cZoom','zoomS','cZoomV'),
  segBind('cGfx','gfx',1,()=>{try{resize()}catch(e){}}),chk('cMini','mini',miniVis),chk('cFps','fps',fpsVis)];
 $('cKeys').innerHTML='<h4>Keyboard</h4>'+CKEYS.map(([k,d])=>'<div><kbd>'+k+'</kbd><span>'+d+'</span></div>').join('');
 const _os=openSettings;openSettings=function(){_os();for(const f of fills)f()};})();

// ----- difficulty -----
{const _dr=delayRefund;delayRefund=function(T){if(T&&T.fares)T.fares*=[.5,1,1.6][CSET('diff')];return _dr(T)}}
let incSeen=null;setInterval(()=>{try{if(S.incNext!=null&&S.incNext!==incSeen){const f=[1.6,1,.7][CSET('diff')],now=NOW();if(f!==1&&S.incNext>now)S.incNext=now+(S.incNext-now)*f;incSeen=S.incNext}}catch(e){}},1000);

// ----- auto-pause -----
const autoPause=why=>{if(SPEED>0){setSpeed(0);toast('Paused: '+why)}};
{const _is=incShow;incShow=function(){const r=_is.apply(this,arguments);if(CSET('pauseInc'))autoPause('incident needs a decision');return r}}
const routeSeen=new Set();setInterval(()=>{if(!CSET('pauseRoute')||typeof TR==='undefined')return;for(const T of TR){if(T.awaitRoute&&!routeSeen.has(T)){routeSeen.add(T);autoPause((T.ty?T.ty.name:'Train')+' waiting for a route')}else if(!T.awaitRoute)routeSeen.delete(T)}},500);

// ----- notification filter -----
{const _t=toast,IMP=/delay|late|incident|fail|block|held|wait|miss|cancel|divert|warn|fine|refund|paused|crack|signal|unwell|chain|short|no driver|express|freight/i;
 toast=function(m){const n=CSET('notif');if(n==='all'||(n==='imp'&&IMP.test(String(m))))return _t(m);try{EVLOG.unshift([hm(NOW()),String(m)]);EVLOG.length=Math.min(EVLOG.length,30)}catch(e){}}}

// ----- graphics quality -----
{const _a=drawSmoke;drawSmoke=function(){if(GFX()>=1){PFX.length=0;return}return _a()}}
{const _a=rainFx;rainFx=function(){if(GFX()<1)return _a()}}
{const _a=drawGroups;drawGroups=function(){if(GFX()<2)return _a()}}
{const _a=drawFurniture;drawFurniture=function(){if(GFX()<2)return _a()}}

// ----- wheel: invert / sensitivity (re-dispatches a scaled event to the map's own handler) -----
(()=>{const cv=$('cv');if(!cv)return;let re=false;cv.addEventListener('wheel',e=>{if(re)return;const inv=CSET('invZ'),s=+CSET('zoomS');if(!inv&&s===1)return;e.preventDefault();e.stopImmediatePropagation();
 const ev=new WheelEvent('wheel',{deltaX:e.deltaX,deltaY:e.deltaY*s*(inv?-1:1),deltaMode:e.deltaMode,clientX:e.clientX,clientY:e.clientY,ctrlKey:e.ctrlKey,shiftKey:e.shiftKey,metaKey:e.metaKey,bubbles:true,cancelable:true});re=true;cv.dispatchEvent(ev);re=false},{capture:true,passive:false})})();

// ----- edge panning -----
let EDGE=null;(()=>{const cv=$('cv');if(!cv)return;cv.addEventListener('mousemove',e=>{const r=cv.getBoundingClientRect();EDGE={x:e.clientX-r.left,y:e.clientY-r.top,w:r.width,h:r.height}});cv.addEventListener('mouseleave',()=>{EDGE=null})})();
let edgeT=performance.now();function edgeStep(){const t=performance.now(),dt=Math.min(.05,(t-edgeT)/1000);edgeT=t;if(!CSET('edge')||!EDGE||!DESK||typeof cam==='undefined'||cam.x==null)return;const m=18,v=520*CSET('panS')*dt/(cam.z||1);
 let dx=0,dy=0;if(EDGE.x<m)dx=-v;else if(EDGE.x>EDGE.w-m)dx=v;if(EDGE.y<m)dy=-v;else if(EDGE.y>EDGE.h-m)dy=v;if(dx||dy){CAMG=null;cam.x+=dx;if(cam.y!=null)cam.y+=dy}}

// ----- minimap: whole line, station, depot, trains, viewport; click or drag to move -----
const MM=document.createElement('canvas');MM.id='miniMap';MM.width=520;MM.height=120;MM.title='Minimap: click to move the view (M)';
function miniVis(){MM.hidden=!CSET('mini')||!DESK}
(()=>{const st=$('stage');if(st)st.appendChild(MM);miniVis();const go=e=>{const r=MM.getBoundingClientRect(),fx=(e.clientX-r.left)/r.width,fy=(e.clientY-r.top)/r.height;
 camTo(MXL+fx*(MXR-MXL),-230+fy*1120)};let drag=false;MM.addEventListener('pointerdown',e=>{drag=true;MM.setPointerCapture(e.pointerId);go(e);e.stopPropagation()});MM.addEventListener('pointermove',e=>{if(drag)go(e)});MM.addEventListener('pointerup',()=>{drag=false})})();
let mmT=0;function miniDraw(){if(MM.hidden||typeof view==='undefined')return;const t=performance.now();if(t-mmT<120)return;mmT=t;const g=MM.getContext('2d'),W=MM.width,H=MM.height,X=x=>(x-MXL)/(MXR-MXL)*W,Y=y=>(y+230)/1120*H;
 g.clearRect(0,0,W,H);g.fillStyle='rgba(14,20,24,.88)';g.fillRect(0,0,W,H);
 g.fillStyle='#2c3a42';g.fillRect(X(IL),Y(-120),X(IR)-X(IL),Y(140)-Y(-120));g.fillStyle='#3d4d56';g.fillRect(X(0),Y(212),X(400)-X(0),Y(692)-Y(212));g.fillStyle='#33424a';g.fillRect(X(FXL),Y(232),X(-14)-X(FXL),Y(680)-Y(232));g.fillRect(X(414),Y(232),X(FXR)-X(414),Y(680)-Y(232));
 if(S.depot&&typeof DEPR!=='undefined'){g.fillStyle='#3b3530';g.fillRect(X(DEPR.x0),Y(DEPR.y0),X(DEPR.x1)-X(DEPR.x0),Y(DEPR.y1)-Y(DEPR.y0))}
 g.strokeStyle='#7b8a93';g.lineWidth=1.5;for(const y of [-20,40]){g.beginPath();g.moveTo(0,Y(y));g.lineTo(W,Y(y));g.stroke()}g.strokeStyle='#56656e';g.lineWidth=1;for(const y of [-150,170]){g.beginPath();g.moveTo(X(IL),Y(y));g.lineTo(X(IR),Y(y));g.stroke()}
 for(const T of TR){if(T.st==='away'&&T.gx==null)continue;const x=T.st==='away'?T.gx:T.x;if(x==null)continue;g.fillStyle=T.awaitRoute||T.rw?'#ff5252':T.st==='stop'?'#ffd23f':'#4fc3f7';g.fillRect(X(x)-3,Y(T.y0+22)-3,6,6)}
 try{if(typeof FRW!=='undefined'){for(const T of TR)if(T.frt){g.fillStyle='#b0bec5';g.fillRect(X(T.frt.x)-4,Y(T.y0+22)-2,8,4)}}}catch(e){}
 g.strokeStyle='#ffd23f';g.lineWidth=1.5;g.strokeRect(X(view.L),Y(view.T),X(view.R)-X(view.L),Y(view.B)-Y(view.T));
 g.fillStyle='#90a4ae';g.font='600 10px Inter,system-ui,sans-serif';g.fillText('WEST',6,H-6);g.textAlign='right';g.fillText('EAST',W-6,H-6);g.textAlign='left'}

// ----- performance overlay -----
const FPS=document.createElement('div');FPS.id='fpsBox';let fpsN=0,fpsT=performance.now();function fpsVis(){FPS.hidden=!CSET('fps')}
(()=>{const st=$('stage');if(st)st.appendChild(FPS);fpsVis()})();
function fpsStep(){fpsN++;const t=performance.now();if(t-fpsT>=1000){if(!FPS.hidden)FPS.textContent=Math.round(fpsN*1000/(t-fpsT))+' fps · '+(typeof riders!=='undefined'?riders.length:0)+' people · '+(typeof PFX!=='undefined'?PFX.length:0)+' particles';fpsN=0;fpsT=t}}
(function loop(){try{edgeStep();miniDraw();fpsStep()}catch(e){}requestAnimationFrame(loop)})();

// ----- command palette (Ctrl/Cmd K) -----
const letInNext=()=>{const w=TR.filter(T=>T.awaitRoute).sort((a,b)=>(a.rwAt||0)-(b.rwAt||0))[0];if(w){clearRoute(w);toast('Route set for '+(w.ty?w.ty.name:'train'))}else toast('No train is waiting for a route')};
const CPLATY={1:110,2:40,3:-80,4:-150};
function cmdList(){const L=[['Open timetable','Dispatch',()=>openTTBox()],['Open signal box','Tracks & signals',()=>openSig()],['Let in the train waiting longest','Signals',letInNext],
 ['Clear main line for the express','Signals',()=>{if(typeof EXW!=='undefined'&&EXW.on!==false){EXW.clr=true;toast('Main line cleared')}}],['Network map','Network',()=>openNet()],['Finance & loans','Finance',()=>finOpen()],
 ['Research & development','R&D',()=>rdOpen()],['Telemetry history','Telemetry',()=>telOpenW()],['Depot','Depot',()=>{if(S.depot)depOpen();else toast('Build the depot first')}],
 ['Station tab','Panel',()=>openTab2('station')],['Trains tab','Panel',()=>openTab2('train')],['Shops tab','Panel',()=>openTab2('rooms')],['Staff tab','Panel',()=>openTab2('staff')],['Goals tab','Panel',()=>openTab2('goals')],
 ['Fit whole line','View',()=>{const b=$('bFit');if(b)b.click()}],['Go to station','View',()=>camTo(200,200)],['Go to depot','View',()=>camTo(typeof DEPR!=='undefined'?(DEPR.x0+DEPR.x1)/2:-900,200)],
 ['Go to west throat','View',()=>camTo(IL-400,0)],['Go to east throat','View',()=>camTo(IR+400,0)],['Go to forecourt','View',()=>camTo(200,700)],
 ['Pause','Speed',()=>setSpeed(0)],['Speed 1×','Speed',()=>setSpeed(1)],['Speed 2×','Speed',()=>setSpeed(2)],['Speed 3×','Speed',()=>setSpeed(3)],
 ['Toggle minimap','View',()=>{SET().mini=CSET('mini')?0:1;miniVis();save()}],['Save now','Data',()=>{save();toast('Saved')}],['Settings','System',()=>openSettings()],['Keyboard shortcuts','System',()=>openSettings()]];
 for(const n of [1,2,3,4])L.push(['Go to Platform '+n,'View',()=>camTo(200,CPLATY[n])]);
 for(const T of TR)if(T.awaitRoute)L.unshift(['Let in '+(T.ty?T.ty.name:'train')+' → P'+TNUM.get(T),'Waiting',()=>clearRoute(T)]);return L}
const CP=document.createElement('div');CP.id='cmdPal';CP.hidden=true;CP.innerHTML='<div class="cpbox" role="dialog" aria-label="Command palette"><input id="cpIn" placeholder="Type a command or place…" autocomplete="off" spellcheck="false"><div id="cpList" role="listbox"></div><p class="cphint">↑↓ choose · Enter run · Esc close</p></div>';
document.body.appendChild(CP);let cpSel=0,cpItems=[];
function cpRender(){const q=$('cpIn').value.trim().toLowerCase();cpItems=cmdList().filter(([n,c])=>!q||(n+' '+c).toLowerCase().includes(q)).slice(0,12);cpSel=Math.min(cpSel,Math.max(0,cpItems.length-1));
 $('cpList').innerHTML=cpItems.map(([n,c],i)=>'<div class="cpi'+(i===cpSel?' on':'')+'" data-i="'+i+'"><span>'+n+'</span><em>'+c+'</em></div>').join('')||'<div class="cpi"><span>No match</span></div>'}
function cpOpen(){CP.hidden=false;$('cpIn').value='';cpSel=0;cpRender();$('cpIn').focus()}
function cpClose(){CP.hidden=true}
function cpRun(i){const it=cpItems[i];cpClose();if(it)try{it[2]()}catch(e){toast('Not available yet')}}
$('cpIn').addEventListener('input',()=>{cpSel=0;cpRender()});
$('cpIn').addEventListener('keydown',e=>{if(e.key==='ArrowDown'){cpSel=Math.min(cpItems.length-1,cpSel+1);cpRender();e.preventDefault()}else if(e.key==='ArrowUp'){cpSel=Math.max(0,cpSel-1);cpRender();e.preventDefault()}else if(e.key==='Enter'){cpRun(cpSel);e.preventDefault()}else if(e.key==='Escape'){cpClose();e.stopPropagation()}});
CP.addEventListener('pointerdown',e=>{const r=e.target.closest('.cpi');if(r&&r.dataset.i!=null)cpRun(+r.dataset.i);else if(e.target===CP)cpClose()});
addEventListener('keydown',e=>{const typing=e.target.closest&&e.target.closest('input,textarea,select');
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();CP.hidden?cpOpen():cpClose();return}
 if(typing||e.ctrlKey||e.metaKey||e.altKey)return;
 if(!CP.hidden||!$('settings').hidden||(typeof startOn!=='undefined'&&startOn))return;const k=e.key.toLowerCase();
 if(k==='i'){SET().mini=CSET('mini')?0:1;miniVis();save()}else if(k==='t'){openTTBox()}else if(k==='g'){openSig()}
 else if(e.key==='Enter'&&!(e.target.closest&&e.target.closest('button,a'))){letInNext()}});
// keyboard reference: the old Shortcuts button and ? open the Controls tab
{const _hm=showModal;showModal=function(t,b,...r){if(t==='Keyboard shortcuts'){openSettings();const n=[...document.querySelectorAll('.stabs button')].find(x=>x.textContent==='Controls');if(n)n.click();return}return _hm(t,b,...r)}}
