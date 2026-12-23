// ---------- desktop mode ----------
const DESKQ=matchMedia('(min-width:1100px) and (pointer:fine), (min-width:1300px)');let DESK=false;
const MOV=[['#wallet','tbMoney'],['.hud .pill.inc','tbMoney'],['#moodB','tbMoney'],['.pill.city','tbCity'],['#seaB','tbCity'],['#prog','tbCity'],['#goal','tbGoal'],['#rush','tbGoal'],['#zoom','tbTools'],['#tt','sideTT']];
const HOME=new Map();
function setDesk(on){DESK=on;document.body.classList.toggle('desk',on);if(!on){$('panel').classList.remove('open');$('side').classList.remove('open')}for(const [sel,to] of MOV){const el=document.querySelector(sel)||[...HOME.keys()].find(e=>e.matches&&e.matches(sel.replace('.hud ','')));if(!el)continue;if(!HOME.has(el))HOME.set(el,[el.parentNode,el.nextSibling]);if(on)$(to).appendChild(el);else{const [pa,nx]=HOME.get(el);pa.insertBefore(el,nx&&nx.parentNode===pa?nx:null)}}
 if(on)$('tt').hidden=false;else $('tt').hidden=!S.tt;cam.z=null;cam.x=null;sig='';resize();renderTT()}
DESKQ.addEventListener('change',e=>setDesk(e.matches));
// drawers and rails
function railSync(){for(const b of document.querySelectorAll('#railR button'))b.setAttribute('aria-pressed',$('panel').classList.contains('open')&&tab===b.dataset.tab);for(const b of document.querySelectorAll('#railL button:not(.hubL)'))b.setAttribute('aria-pressed',$('side').classList.contains('open'))}
function drawer(id,v){$(id).classList.toggle('open',v);railSync()}
function closeDrawers(){drawer('panel',false);drawer('side',false)}
function openTab2(t){if($('panel').classList.contains('open')&&tab===t){drawer('panel',false);return}document.querySelector('.tabs button[data-t="'+t+'"]').click();drawer('panel',true)}
for(const b of document.querySelectorAll('#railR button[data-tab]'))b.addEventListener('click',()=>{sfx('click');openTab2(b.dataset.tab)});
for(const b of document.querySelectorAll('#railL button:not(.hubL)'))b.addEventListener('click',()=>{sfx('click');drawer('side',!$('side').classList.contains('open'))});
function railDots(){for(const b of document.querySelectorAll('#railR button')){const tb=document.querySelector('.tabs button[data-t="'+b.dataset.tab+'"]');b.classList.toggle('dot',!!tb&&(tb.classList.contains('dot')||(b.dataset.tab===tab&&!$('panel').classList.contains('open')&&items(tab).some(i=>i.can&&!i.nodot))))}}
// game speed
let SPEED=1,lastSpeed=1;
function setSpeed(v){SPEED=v;if(v)lastSpeed=v;for(const b of document.querySelectorAll('#speed button'))b.setAttribute('aria-pressed',+b.dataset.s===v)}
for(const b of document.querySelectorAll('#speed button'))b.addEventListener('click',()=>{sfx('click');setSpeed(+b.dataset.s)});
// keyboard
const KEYS=new Set();
const HELP='Space: pause or resume\n1, 2, 3: game speed\nW A S D or arrow keys: move the map\n+ and −: zoom (or the mouse wheel)\nZ X C V B: Station, Trains, Shops, Staff, Goals tabs\nL: switch departures, log and today\nM: music on or off\nN: sound effects on or off\nO: settings\nEsc: close this window\n\nMouse: drag to pan, scroll to zoom, hover anything for details, click shops and trains to manage them.';
addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey||(e.target.closest&&e.target.closest('input,textarea,select')))return;const k=e.key.toLowerCase();
 if(k==='escape'){if(!$('modal').hidden)$('mBtn').click();else if(DESK)closeDrawers();return}
 if(!$('modal').hidden)return;
 if(k===' '){e.preventDefault();setSpeed(SPEED?0:lastSpeed);return}
 if(k==='1'||k==='2'||k==='3'){setSpeed(+k);return}
 if(['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright'].includes(k)){e.preventDefault();KEYS.add(k);return}
 if(k==='+'||k==='='){zoomAt(cam.z*1.2,view.w/2,view.top+view.avail/2);return}
 if(k==='-'||k==='_'){zoomAt(cam.z/1.2,view.w/2,view.top+view.avail/2);return}
 const tabs={z:'station',x:'train',c:'rooms',v:'staff',b:'goals'};if(tabs[k]){if(DESK)openTab2(tabs[k]);else document.querySelector('.tabs button[data-t="'+tabs[k]+'"]').click();return}
 if(k==='l'&&DESK&&!$('side').classList.contains('open')){drawer('side',true);return}if(k==='l'){setTTView(ttView==='dep'?'log':ttView==='log'?'day':'dep');if(!DESK&&$('tt').hidden)setTT(true);return}
 if(k==='m'){$('bMus').click();return}if(k==='n'){$('bSfx').click();return}
 if(k==='?'||k==='/'){showModal('Keyboard shortcuts',HELP,null,'Close');return}});
addEventListener('keyup',e=>KEYS.delete(e.key.toLowerCase()));addEventListener('blur',()=>KEYS.clear());
$('bHelp').addEventListener('click',()=>showModal('Keyboard shortcuts',HELP,null,'Close'));
function keyPan(dt){if(!KEYS.size)return;const v=700*dt/view.s;let dx=0,dy=0;if(KEYS.has('a')||KEYS.has('arrowleft'))dx-=v;if(KEYS.has('d')||KEYS.has('arrowright'))dx+=v;if(KEYS.has('w')||KEYS.has('arrowup'))dy-=v;if(KEYS.has('s')||KEYS.has('arrowdown'))dy+=v;cam.x+=dx;cam.y+=dy;clampCam()}
// hover tooltips
const STN={in:'Arriving',stop:'Boarding',closing:'Doors closing',out:'Departing'};
function hitInfo(x,y){
 for(const T of TR){if(!opened(T))continue;if(T.frt&&y>=T.y0&&y<=T.y0+44&&x>=T.frt.x&&x<=T.frt.x+T.frt.len)return ['Freight train','Platform '+TNUM.get(T)+' track, not stopping',T.frt.n+' container wagons','Pays a track fee as it passes'];
  if(T.ty&&T.st!=='away'&&y>=T.y0&&y<=T.y0+44&&x>=T.x&&x<=T.x+tlen(T.ty)){const ty=T.ty,seats=Math.round(F.cap(S.lv.cap)*ty.seat*tierSeat(ty));return [ty.name,'To '+T.dest+' · Platform '+TNUM.get(T),STN[T.st]+(T.delay?' · '+T.delay+' min late':' · on time'),'Riders '+(T.boarded||0)+(T.st==='stop'?' boarding':'')+' / '+seats+' seats',ncars(ty)+' coaches'+(ty.special?'':' · condition '+Math.round(100-wear(ty.k))+'%')]}
  if(y>=T.y0-8&&y<=T.y0+52&&T.st==='away'&&T.nx)return ['Platform '+TNUM.get(T),'Next: '+T.nx.name+' to '+T.dest,'Due '+clk(T.sched)+(T.delay?' · expected '+clk(T.dep):''),T.crewWait?'Waiting for a driver':'Signal green']}
 let br=null,bd=8;for(const r of riders){const d=Math.hypot(r.x-x,r.y-y);if(d<bd){bd=d;br=r}}
 if(br){const t=RTYPES[br.type||'commuter'];return [br.vip?'VIP rider (click for a tip)':t.n,br.alight?'Arrived by train, heading out':br.dest?'Travelling to '+br.dest:'Buying a ticket',br.acc?(br.acc==='wheel'?'Wheelchair user':'With a pram'):'']}
 {const fh=foreHit(x,y);if(fh)return fh}for(const o of ROOMS.concat(KIOSKS))if(x>=o.x&&x<=o.x+o.w&&y>=o.y&&y<=o.y+o.h+14){const lv=S.rooms[o.k];return lv?[o.name,'Level '+lv+' · '+fmt(roomV(o,lv))+' a visit','Click to upgrade in Shops']:[o.name,'Locked · '+fmt(o.unlock)+' to open','Click to unlock']}
 const d=LAY.d;if(Math.abs(x-d.x)<46&&y>=d.y-34&&y<=d.y+50)return ['Ticket desk',windows()+' window'+(windows()>1?'s':'')+' · '+(F.desk(S.lv.desk)/stf('master',.1)).toFixed(2)+'s a ticket','Queue '+deskQ.length+' / '+QN(),'Click to upgrade'];
 if(y>=212&&y<=262&&Math.abs(x-LAY.g)<75)return ['Ticket gates',gates()+' gates · '+(F.gate(S.lv.gate)/stf('master',.1)).toFixed(2)+'s a rider','Waiting '+gateQ.reduce((a,q)=>a+q.length,0),'Click to upgrade'];
 return null}
let tipXY=null;
cv.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||drag&&drag.moved){$('tip').style.display='none';tipXY=null;return}const [sx,sy]=rel(e);tipXY=[sx,sy];showTip()});
cv.addEventListener('pointerleave',()=>{tipXY=null;$('tip').style.display='none'});
function showTip(){const t=$('tip');if(!tipXY||SET().tips===0){t.style.display='none';return}const [sx,sy]=tipXY,inf=hitInfo((sx-view.ox)/view.s,(sy-view.oy)/view.s);if(!inf){t.style.display='none';cv.style.cursor='';return}
 cv.style.cursor='pointer';t.replaceChildren();const b=document.createElement('b');b.textContent=inf[0];t.appendChild(b);for(const l of inf.slice(1))if(l){const sp=document.createElement('span');sp.textContent=l;t.appendChild(sp)}
 t.style.display='block';const W=t.offsetWidth,H=t.offsetHeight;t.style.left=Math.min(sx+16,view.w-W-8)+'px';t.style.top=Math.min(sy+16,view.h-H-8)+'px'}
// at a glance
function renderGlance(){if(!DESK)return;const v=incMin(),isl=S.plat3?2:1,rows=[['Station rating',Math.round(S.rating??70)+'%'],['Profit',fmtS(v)+'/min'],['Passengers in station',riders.length],['Waiting on platforms',platN],['Trains running',inService()+' / '+drivers()+' drivers'],['Cleanliness',Math.round(S.clean??100)+'%'],['Conditions',CEV?CEV.n:period(NOW()).n],['Season',SEA?SEA.n:'—']];
 const g=$('glance');g.replaceChildren();const h=document.createElement('h3');h.textContent='Station at a glance';g.appendChild(h);for(const [a,b] of rows){const s1=document.createElement('span');s1.textContent=a;const b1=document.createElement('b');b1.textContent=b;if(a==='Profit'&&v<0)b1.style.color='#ff8a65';g.append(s1,b1)}}
// ---------- settings ----------
function applyScale(){const v=SET().scale||1;for(const id of ['panel','side'])$(id).style.zoom=v===1?'':v;document.querySelector('.hud').style.zoom=v===1?'':v;for(const b of document.querySelectorAll('#sScale button'))b.setAttribute('aria-pressed',+b.dataset.v===v)}
function openSettings(){const t=SET();$('sMus').checked=S.mus!==0;$('sSfx').checked=S.sfx!==0;$('sMusV').value=t.musV??80;$('sSfxV').value=t.sfxV??80;$('sVoice').checked=S.voice!==0;$('sWx').checked=t.wx!==0;$('sInc').checked=t.inc!==0;$('sNight').checked=t.night!==0;$('sTips').checked=t.tips!==0;$('sCode').value='';$('sSeason').value=S.seaMode||'auto';opsFill();$('sMsg').textContent='';applyScale();$('settings').hidden=false;$('setX').focus()}
const closeSettings=()=>{$('settings').hidden=true;save()};
$('bSet').addEventListener('click',()=>{audioInit();sfx('click');openSettings()});$('setX').addEventListener('click',closeSettings);
$('settings').addEventListener('click',e=>{if(e.target.id==='settings')closeSettings()});
$('sMus').addEventListener('change',e=>setSnd('mus',e.target.checked));$('sSfx').addEventListener('change',e=>setSnd('sfx',e.target.checked));
for(const k of ['mus','sfx'])$('s'+k[0].toUpperCase()+k.slice(1)+'V').addEventListener('input',e=>{SET()[k+'V']=+e.target.value;setSnd(k,S[k]!==0)});
$('sVoice').addEventListener('change',e=>setVoice(e.target.checked));
for(const [id,key] of [['sWx','wx'],['sInc','inc'],['sNight','night'],['sTips','tips']])$(id).addEventListener('change',e=>{SET()[key]=e.target.checked?1:0});
for(const b of document.querySelectorAll('#sTheme button'))b.addEventListener('click',()=>{SET().min=b.dataset.v==='min'?1:0;setMinimal(SET().min===1);save()});
for(const b of document.querySelectorAll('#sScale button'))b.addEventListener('click',()=>{SET().scale=+b.dataset.v;applyScale()});
const enc=o=>btoa(unescape(encodeURIComponent(JSON.stringify(o)))),dec=t=>JSON.parse(decodeURIComponent(escape(atob(t.trim()))));
$('sExport').addEventListener('click',async()=>{save();const c=enc(S);$('sCode').value=c;$('sCode').select();try{await navigator.clipboard.writeText(c);$('sMsg').textContent='Save code copied. Keep it somewhere safe.'}catch(e){$('sMsg').textContent='Select the code above and copy it.'}});
$('sImport').addEventListener('click',()=>{try{const o=dec($('sCode').value);if(typeof o!=='object'||!('coins' in o)||!o.lv)throw 0;o.saved=Date.now();localStorage.setItem(KEY,JSON.stringify(o));booted=false;location.reload()}catch(e){$('sMsg').textContent='That code could not be read. Paste the whole save code and try again.'}});
let rstArm=0;$('sReset').addEventListener('click',()=>{if(!rstArm){rstArm=1;$('sReset').textContent='Tap again to wipe everything';setTimeout(()=>{rstArm=0;$('sReset').textContent='Reset progress'},3500);return}localStorage.removeItem(KEY);booted=false;location.reload()});
$('sKeys').addEventListener('click',()=>{closeSettings();showModal('Keyboard shortcuts',HELP,null,'Close')});
addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('settings').hidden){closeSettings();e.stopImmediatePropagation();return}if(e.ctrlKey||e.metaKey||e.altKey||(e.target.closest&&e.target.closest('input,textarea')))return;if(e.key.toLowerCase()==='o'&&$('settings').hidden&&$('modal').hidden)openSettings()},true);
let last=performance.now(),uiT=0,svT=0;
function frame(now){const dt=Math.min(.1,(now-last)/1000);last=now;for(let i=0;i<SPEED;i++)update(dt);keyPan(dt);draw();uiT+=dt;svT+=dt;if(uiT>.2){uiT=0;renderHud();renderPanel();renderGlance();renderProg();opsTickUi();finRender();moodRender();seaRender();obTick();opsRender();if(DESK){railDots();railSync()}if(tipXY)showTip()}if(svT>5){svT=0;save()}requestAnimationFrame(frame)}
setSnd('mus',S.mus!==0);setSnd('sfx',S.sfx!==0);setVoice(S.voice!==0);applyScale();setMinimal(SET().min===1);applyLayout(themeIdx());setTT(S.tt!=null?!!S.tt:innerWidth>=860);setSpeed(1);if(DESKQ.matches)setDesk(true);fillMissions();offline();booted=true;if(S.crateAt==null)S.crateAt=Date.now()+120e3;dailyCheck();renderProg();resize();renderHud();renderPanel();requestAnimationFrame(frame);showStart();
setTimeout(()=>toast(DESK?'Scroll to zoom · drag or WASD to pan · press ? for shortcuts':'Drag to move around · pinch or +/− to zoom'),1200);
if(document.fonts)document.fonts.ready.then(()=>{sig='';renderPanel()});

// phones: right-hand rail collapses to Timetable + a ⋯ menu
(()=>{const z=$('zoom');if(!z)return;const b=document.createElement('button');b.type='button';b.id='bMore';b.setAttribute('aria-label','More');b.setAttribute('aria-expanded','false');b.textContent='⋯';z.appendChild(b);
 b.addEventListener('click',e=>{e.stopPropagation();const o=z.classList.toggle('open');b.setAttribute('aria-expanded',o);b.textContent=o?'×':'⋯'});
 document.addEventListener('pointerdown',e=>{if(z.classList.contains('open')&&!z.contains(e.target)){z.classList.remove('open');b.textContent='⋯';b.setAttribute('aria-expanded','false')}})})();

// phones: one simple top bar — wallet | city | mood | season | level | profit
function hudOrder(){if(DESK)return;const h=document.querySelector('.hud');if(!h)return;for(const sel of ['#wallet','.pill.city','#moodB','#seaB','#prog','.pill.inc']){const el=document.querySelector(sel);if(el){h.appendChild(el);if(typeof HOME!=='undefined'&&HOME.has(el))HOME.set(el,[h,null])}}}
{const _sd=setDesk;setDesk=function(on){_sd(on);hudOrder()}}
hudOrder();

// tablets / phones in landscape: toggle the side panel (state in localStorage; short screens start closed)
(()=>{const b=document.createElement('button');b.type='button';b.id='pTog';$('stage').appendChild(b);
 const set=c=>{document.body.classList.toggle('pclosed',c);b.textContent=c?'‹':'›';b.setAttribute('aria-label',c?'Show panel':'Hide panel');try{localStorage.setItem('rht-pc',c?'1':'0')}catch(e){}};
 let v=null;try{v=localStorage.getItem('rht-pc')}catch(e){}set(v==null?innerHeight<600:v==='1');
 b.addEventListener('click',e=>{e.stopPropagation();set(!document.body.classList.contains('pclosed'))});
 // opening a tab from elsewhere re-opens the panel
 for(const t of document.querySelectorAll('.tabs button'))t.addEventListener('click',()=>{if(!DESK)set(false)})})();

// whole-map zoom: zoom out until the full line fits; ⤢ button toggles fit / previous view
function zFit(){return view.s0?(view.w/(MXR-MXL+120))/view.s0:.5}
(()=>{const z=$('zoom');if(!z)return;const b=document.createElement('button');b.type='button';b.id='bFit';b.title='Fit the whole map (F)';b.setAttribute('aria-label','Fit the whole map');b.textContent='⤢';z.insertBefore(b,$('zin')||null);let prev=null;
 const fit=()=>{if(prev){camGo({z:prev.z,x:prev.x,y:prev.y});prev=null;b.classList.remove('on')}else{prev={z:cam.z,x:cam.x,y:cam.y};const z=zFit(),vw=view.w/(view.s0*z);camGo({z,x:(MXL+MXR)/2-vw/2});b.classList.add('on')}sfx('click')};
 b.addEventListener('click',e=>{e.stopPropagation();fit()});
 addEventListener('keydown',e=>{if((e.key==='f'||e.key==='F')&&!e.ctrlKey&&!e.metaKey&&!(e.target&&/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)))fit()})})();
// desktop drawers: a visible close tab on the open panel's edge, and Esc closes them
(()=>{for(const [id,side] of [['side','l'],['panel','r']]){const d=$(id);if(!d)continue;const x=document.createElement('button');x.type='button';x.className='drX drX'+side;x.textContent=side==='l'?'‹':'›';x.setAttribute('aria-label','Close panel');x.title='Close panel (Esc)';d.appendChild(x);
  x.addEventListener('click',e=>{e.stopPropagation();drawer(id,false)})}
 addEventListener('keydown',e=>{if(e.key==='Escape'&&DESK&&$('settings').hidden){const o=['panel','side'].filter(i=>$(i).classList.contains('open'));if(o.length){drawer(o[0],false);e.preventDefault()}}})})();

// smooth camera: camGo({x,y,z}) glides there (ease-out, ~0.45 s); any drag/scroll/pinch on the map takes over at once
let CAMG=null;
function camGo(t){if(cam.x==null)cam.x=view.L;if(cam.z==null)cam.z=1;const from={x:cam.x,y:cam.y,z:cam.z};CAMG={from,to:{x:t.x??from.x,y:t.y??from.y,z:t.z??from.z},t0:performance.now(),d:450}}
function camStep(){if(!CAMG)return;const g=CAMG,k=Math.min(1,(performance.now()-g.t0)/g.d),e=1-Math.pow(1-k,3);
 cam.z=g.from.z+(g.to.z-g.from.z)*e;cam.x=g.from.x+(g.to.x-g.from.x)*e;cam.y=g.from.y+(g.to.y-g.from.y)*e;if(k>=1)CAMG=null}
(()=>{const cv=$('cv');if(!cv)return;const stop=()=>{CAMG=null};cv.addEventListener('pointerdown',stop);cv.addEventListener('wheel',stop,{passive:true})})();
