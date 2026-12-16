// ---------- installable app ----------
let instEvt=null;const standalone=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
const isIOS=/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
function installHelp(){const u=navigator.userAgent,an=/Android/i.test(u),ed=/Edg\//.test(u),ff=/Firefox\//.test(u),sm=/SamsungBrowser/.test(u),mac=/Macintosh/.test(u)&&!isIOS,sf=mac&&/Safari\//.test(u)&&!/Chrome|Edg|Firefox/.test(u);
 if(isIOS)return ['Add to Home Screen','Tap the Share button (the square with an arrow), scroll down and choose Add to Home Screen, then tap Add. This works in Safari, Chrome and Edge on iPhone and iPad.'];
 if(ed&&!an)return ['Install with Edge','Open the ⋯ menu, then Apps (or More tools, then Apps), then Install this site as an app. You can also click the App available icon at the right end of the address bar. If neither appears, your organization may have turned off installing apps in Edge (check edge://management), or the app is already installed (check edge://apps).'];
 if(ed&&an)return ['Install with Edge','Open the ⋯ menu at the bottom and choose Add to phone or Install app.'];
 if(sm)return ['Install with Samsung Internet','Open the menu, choose Add page to, then Home screen.'];
 if(ff&&an)return ['Install with Firefox','Open the ⋮ menu and choose Install.'];
 if(ff)return ['Firefox can’t install apps','Firefox on computers doesn’t support installing web apps. Open this page in Chrome or Edge to install it, or keep playing here.'];
 if(sf)return ['Add to Dock','In Safari’s menu bar choose File, then Add to Dock.'];
 if(an)return ['Install with Chrome','Open the ⋮ menu and choose Install app or Add to Home screen.'];
 return ['Install with Chrome','Click the install icon at the right end of the address bar, or open the ⋮ menu, then Cast, save and share, then Install page as app. If it is missing, your organization may have turned off installing apps, or the app is already installed.']}
function doInstall(){if(instEvt){instEvt.prompt();instEvt.userChoice.finally(()=>{instEvt=null;sig=''});return}const [t,p]=installHelp();showModal(t,p,null,'Got it')}
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();instEvt=e;sig='';try{if(!sessionStorage.rhInstHint){sessionStorage.rhInstHint=1;setTimeout(()=>toast('Tip: install Rail Hub as an app with the green button'),2500)}}catch(_){}});
window.addEventListener('appinstalled',()=>{instEvt=null;sig='';toast('Rail Hub Tycoon is installed')});
if('serviceWorker' in navigator&&(location.protocol==='https:'||location.hostname==='localhost'))try{navigator.serviceWorker.register('sw.js').catch(()=>{})}catch(e){}

// ---------- audio ----------
const AU={ctx:null,last:{},nextT:0,step:0};
const mf=m=>440*2**((m-69)/12);
function audioInit(){if(AU.ctx){if(AU.ctx.state==='suspended'&&!document.hidden)AU.ctx.resume().catch(()=>{});return}
 const C=window.AudioContext||window.webkitAudioContext;if(!C)return;try{AU.ctx=new C()}catch(e){return}
 const c=AU.ctx,comp=c.createDynamicsCompressor();AU.m=c.createGain();AU.m.gain.value=.9;AU.m.connect(comp);comp.connect(c.destination);
 AU.fx=c.createGain();AU.fx.gain.value=S.sfx===0?0:.55*volF('sfx');AU.fx.connect(AU.m);
 AU.mu=c.createGain();AU.mu.gain.value=S.mus===0?0:.17*volF('mus');AU.mu.connect(AU.m);
 const nb=c.createBuffer(1,c.sampleRate,c.sampleRate),dd=nb.getChannelData(0);for(let i=0;i<dd.length;i++)dd[i]=Math.random()*2-1;AU.nb=nb;
 AU.nextT=c.currentTime+.1;AU.step=0;setInterval(musicTick,60)}
function toneAt(t,f,d,type,v,dest,o){const c=AU.ctx;o=o||{};const os=c.createOscillator(),g=c.createGain();os.type=type||'sine';os.frequency.setValueAtTime(f,t);if(o.to)os.frequency.exponentialRampToValueAtTime(o.to,t+d);
 const a=o.a||.005;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+d);let n=os;if(o.lp){const fl=c.createBiquadFilter();fl.type='lowpass';fl.frequency.value=o.lp;os.connect(fl);n=fl}n.connect(g);g.connect(dest||AU.fx);os.start(t);os.stop(t+d+.05)}
function noiseAt(t,d,v,dest,type,fq){const c=AU.ctx,src=c.createBufferSource(),fl=c.createBiquadFilter(),g=c.createGain();src.buffer=AU.nb;fl.type=type||'highpass';fl.frequency.value=fq||6000;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);src.connect(fl);fl.connect(g);g.connect(dest||AU.fx);src.start(t,Math.random()*.5);src.stop(t+d+.05)}
const tn=(t0,...a)=>toneAt(AU.ctx.currentTime+t0,...a);
const SFX={
 coin(){tn(0,1568,.07,'square',.04,0,{lp:3500});tn(.05,2093,.11,'square',.04,0,{lp:3500})},
 shop(){tn(0,1319,.1,'triangle',.11);tn(.06,1760,.16,'triangle',.11)},
 buy(){[523,659,784,1047].forEach((f,i)=>tn(i*.045,f,.14,'triangle',.16))},
 unlock(){[523,659,784,1047,1319].forEach((f,i)=>tn(i*.08,f,.32,'triangle',.18));tn(0,131,.6,'sine',.2);noiseAt(AU.ctx.currentTime+.32,.4,.05,0,'highpass',8000)},
 horn(ty){const t=AU.ctx.currentTime;if(ty&&ty.steam){whistle(t,1.3);return}if(ty&&(ty.mag||ty.k==='bullet')){tn(0,880,.5,'sine',.08);tn(.18,1175,.7,'sine',.07);return}airHorn(t,.9,ty&&ncars(ty)>=4?[233,294,349]:[311,370,466])},
 toot(ty){const t=AU.ctx.currentTime;if(ty&&ty.steam)whistle(t,.6);else if(ty&&ty.k==='freight')airHorn(t,1.4,[196,247,294]);else airHorn(t,.35,[233,294,349])},
 hiss(){const t=AU.ctx.currentTime;noiseAt(t,1.1,.13,0,'highpass',2600);noiseAt(t+.05,.5,.05,0,'bandpass',900)},
 beeps(){for(let i=0;i<3;i++)tn(i*.22,1046,.12,'square',.035,0,{lp:2600,a:.004})},
 ding(){tn(0,880,.5,'sine',.13);tn(.22,698,.65,'sine',.13)},
 depart(){const t=AU.ctx.currentTime;for(let i=0;i<4;i++)noiseAt(t+i*.16,.09,.12,0,'lowpass',600);[1568,1760,2093,2637].forEach((f,i)=>tn(.25+i*.06,f,.12,'square',.035,0,{lp:4000}))},
 vip(){[1047,1319,1568,2093,2637].forEach((f,i)=>tn(i*.05,f,.22,'sine',.13))},
 bag(){tn(0,400,.12,'square',.07,0,{to:900,lp:2000});tn(.1,1200,.16,'triangle',.12)},
 claim(){[784,988,1175].forEach((f,i)=>tn(i*.09,f,.16,'square',.06,0,{lp:3000}));tn(.3,1568,.5,'triangle',.16);tn(.3,784,.5,'triangle',.1)},
 event(){[659,784,988,1319].forEach((f,i)=>tn(i*.09,f,.25,'triangle',.14))},
 gem(){tn(0,1760,.15,'sine',.12);tn(.07,2637,.3,'sine',.1)},
 click(){tn(0,700,.04,'square',.03,0,{lp:2500})},
 chime(){tn(0,659,.9,'sine',.16,0,{a:.01});tn(.38,523,.9,'sine',.16,0,{a:.01});tn(.76,392,1.3,'sine',.16,0,{a:.01})}
};
function sfx(k,thr,arg){if(!AU.ctx||S.sfx===0||AU.ctx.state!=='running')return;const n=performance.now();if(thr&&n-(AU.last[k]||0)<thr)return;AU.last[k]=n;try{SFX[k](arg)}catch(e){}}
function airHorn(t,dur,fs){const c=AU.ctx;for(const f of fs){const o=c.createOscillator(),fl=c.createBiquadFilter(),g=c.createGain();o.type='sawtooth';o.frequency.setValueAtTime(f*1.015,t);o.frequency.linearRampToValueAtTime(f,t+.12);o.frequency.linearRampToValueAtTime(f*.985,t+dur);fl.type='lowpass';fl.frequency.value=1700;fl.Q.value=2;
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.035,t+.07);g.gain.setValueAtTime(.035,t+dur-.12);g.gain.linearRampToValueAtTime(0,t+dur);o.connect(fl);fl.connect(g);g.connect(AU.fx);o.start(t);o.stop(t+dur+.05)}}
function whistle(t,dur){const c=AU.ctx;for(const f of [587,740,880]){const o=c.createOscillator(),g=c.createGain();o.type='sine';o.frequency.setValueAtTime(f*.97,t);o.frequency.linearRampToValueAtTime(f,t+.15);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.05,t+.12);g.gain.setValueAtTime(.05,t+dur-.2);g.gain.linearRampToValueAtTime(0,t+dur);o.connect(g);g.connect(AU.fx);o.start(t);o.stop(t+dur+.05)}noiseAt(t,dur,.04,0,'bandpass',1400)}
const TSND=new Map();
function mkTAudio(){const c=AU.ctx,out=c.createGain();out.connect(AU.fx);
 const nz=c.createBufferSource();nz.buffer=AU.nb;nz.loop=true;const rumF=c.createBiquadFilter();rumF.type='lowpass';rumF.frequency.value=200;const rum=c.createGain();rum.gain.value=0;nz.connect(rumF);rumF.connect(rum);rum.connect(out);nz.start();
 const motO=c.createOscillator();motO.type='sawtooth';motO.frequency.value=90;const motF=c.createBiquadFilter();motF.type='lowpass';motF.frequency.value=900;const mot=c.createGain();mot.gain.value=0;motO.connect(motF);motF.connect(mot);mot.connect(out);motO.start();
 const humO=c.createOscillator();humO.type='triangle';humO.frequency.value=100;const hum=c.createGain();hum.gain.value=0;humO.connect(hum);hum.connect(out);humO.start();
 const sqO=c.createOscillator();sqO.type='sine';sqO.frequency.value=3200;const lfo=c.createOscillator();lfo.frequency.value=6.5;const lg=c.createGain();lg.gain.value=110;lfo.connect(lg);lg.connect(sqO.frequency);lfo.start();const sq=c.createGain();sq.gain.value=0;sqO.connect(sq);sq.connect(out);sqO.start();
 return {rum,rumF,mot,motO,hum,sq,acc:0}}
function clack(v){const t=AU.ctx.currentTime;for(const d of [0,.075]){toneAt(t+d,110,.09,'sine',.16*v,AU.fx,{to:55});noiseAt(t+d,.05,.1*v,AU.fx,'lowpass',1100)}}
function chuff(v){const t=AU.ctx.currentTime;noiseAt(t,.2,.2*v,AU.fx,'bandpass',650);toneAt(t,75,.14,'sine',.1*v,AU.fx,{to:40})}
function trainAudio(dt){const c=AU.ctx;if(!c||c.state!=='running')return;const t=c.currentTime;
 for(const T of TR){const on=S.sfx!==0&&opened(T)&&T.st!=='away'&&!!T.ty;let o=TSND.get(T);if(!o){if(!on&&!T.frt)continue;o=mkTAudio();TSND.set(T,o)}
  const sp=on?Math.abs(T.x-(T.px==null?T.x:T.px))/Math.max(dt,1e-3):0;T.px=T.x;const vis=T.y0+50>view.T&&T.y0<view.B?1:.25,k=Math.min(1,sp/160),mag=on&&T.ty.mag,steam=on&&T.ty.steam,mov=T.st==='in'||T.st==='out';
  o.rum.gain.setTargetAtTime(on&&mov?(mag?.04:.06+.22*k)*vis:0,t,.12);o.rumF.frequency.setTargetAtTime(150+(mag?1400:500)*k,t,.12);
  o.mot.gain.setTargetAtTime(on&&mov&&!steam?(mag?.035:.022)*(.3+k)*vis:0,t,.15);o.motO.frequency.setTargetAtTime((mag?260:70)+(mag?900:420)*k,t,.15);
  o.hum.gain.setTargetAtTime(on&&(T.st==='stop'||T.st==='closing')&&!steam?.018*vis:0,t,.3);
  o.sq.gain.setTargetAtTime(on&&T.st==='in'&&sp>5&&sp<55&&!mag?.03*vis:0,t,.06);
  if(T.frt&&vis>.5&&S.sfx!==0){o.facc=(o.facc||0)+T.frt.v*dt;while(o.facc>=55){o.facc-=55;clack(.9)}}
  if(on&&mov&&!mag&&vis>.5&&sp>2){o.acc+=sp*dt;const step=steam?34:60;let n=0;while(o.acc>=step&&n<3){o.acc-=step;n++;steam?chuff(Math.min(1,.5+k)):clack(.5+.5*k)}if(o.acc>step)o.acc=0}}}
const CH=[[60,64,67],[55,59,62],[57,60,64],[53,57,60]],BS=[36,31,33,29];
const MEL=[[[76,0,79,0,81,79,76,0],[74,0,79,0,74,72,74,0],[72,0,76,0,79,76,72,0],[69,0,72,0,74,72,69,0]],
 [[79,81,79,76,0,76,74,0],[74,76,74,71,0,67,71,0],[72,74,76,0,79,0,76,0],[77,76,74,72,0,69,72,0]]];
function musicTick(){const c=AU.ctx;if(!c||c.state!=='running')return;if(S.mus===0){AU.nextT=c.currentTime+.1;return}
 const st=60/(rushOn()?112:96)/2;
 while(AU.nextT<c.currentTime+.25){const i=AU.step,bar=Math.floor(i/8)%4,s=i%8,sec=Math.floor(i/32)%2,t=AU.nextT,D=AU.mu;
  if(s===0)for(const m of CH[bar])toneAt(t,mf(m),st*8,'triangle',.05,D,{a:.25,lp:1400});
  if(s===0||s===3||s===4||s===6)toneAt(t,mf(BS[bar]+12),st*1.6,'sine',.2,D,{a:.01});
  const m=MEL[sec][bar][s];if(m&&!(Math.floor(i/64)%2&&sec===0&&s>4)){toneAt(t,mf(m),st*1.5,'square',.05,D,{lp:1900});toneAt(t+st*1.5,mf(m),st*1.2,'square',.018,D,{lp:1500})}
  if(s===0||s===4)toneAt(t,120,.14,'sine',.35,D,{to:45});
  if(s===2||s===6)noiseAt(t,.12,.07,D,'bandpass',1800);
  noiseAt(t,.03,s%2?.05:.025,D,'highpass',7500);
  AU.nextT+=st;AU.step++}}
const SET=()=>S.set||(S.set={});
const volF=k=>(SET()[k+'V']??80)/80;
function setSnd(k,on){S[k]=on?1:0;const b=$(k==='mus'?'bMus':'bSfx');b.classList.toggle('off',!on);b.setAttribute('aria-pressed',on);if(AU.ctx){const g=k==='mus'?AU.mu:AU.fx;g.gain.setTargetAtTime(on?(k==='mus'?.17:.55)*volF(k):0,AU.ctx.currentTime,.05)}save()}
document.addEventListener('pointerdown',audioInit,true);document.addEventListener('keydown',audioInit,true);
$('bMus').addEventListener('click',()=>{audioInit();setSnd('mus',S.mus===0)});
$('bSfx').addEventListener('click',()=>{audioInit();setSnd('sfx',S.sfx===0);sfx('click')});

