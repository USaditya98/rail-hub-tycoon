// ---------- Module 4: station mood / crowd patience ----------
// S.mood 0..100 (default 75). Ticks each game minute during service hours; scales shop-type income via moodM().
const MOOD=()=>{if(typeof S.mood!=='number'||!isFinite(S.mood))S.mood=75;return S.mood=cl(S.mood,0,100)};
const moodM=()=>{const m=MOOD();return m>=80?1.15:m<40?.8:1};
const moodLab=()=>{const m=MOOD();return m>=80?'Happy crowd':m<40?'Frustrated crowd':'Calm crowd'};
const MNEG={delay:0,shops:0,park:0,crowd:0};let moodAcc=0;MOOD();
const lateHeld=()=>TR.filter(T=>opened(T)&&(T.delay||0)>=6&&(T.st==='in'||(T.st==='away'&&T.nx&&T.dep-T.nx.dwell*TF-ARR-NOW()<1))).length;
function moodTick(dt){moodAcc+=dt;if(moodAcc<1)return;moodAcc-=1;let m=MOOD();for(const k in MNEG)MNEG[k]*=.9;if(!svcOpen()){S.mood=m;return}
 m+=(70-m)*.02;const d=lateHeld();if(d){m-=.4*d;MNEG.delay+=.4*d}
 if(!ROOMS.concat(KIOSKS).some(o=>S.rooms[o.k]&&shopOpen())){m-=.2;MNEG.shops+=.2}
 if(typeof pkFull==='function'&&pkFull()){m-=.15;MNEG.park+=.15}if(loungeOpen()&&riders.some(r=>r.type==='business'))m+=.05;if(crowded()){m-=.3;MNEG.crowd+=.3}S.mood=cl(m,0,100)}
function moodDep(T){if(!T.delay&&!T.ty.special)S.mood=cl(MOOD()+.5,0,100)}
function moodTop(){const k=Object.keys(MNEG).reduce((a,b)=>MNEG[b]>MNEG[a]?b:a);return MNEG[k]>.05?{delay:'Delayed trains',shops:'No open shops',park:'Parking full',crowd:'Crowded platforms'}[k]:null}
// badge + popover
const moodB=document.createElement('div');moodB.id='moodB';moodB.className='pill';moodB.tabIndex=0;moodB.setAttribute('role','button');moodB.innerHTML='<small>Mood</small><b id="moodV">75%</b><span class="mbar"><i id="moodI"></i></span>';$('stage').appendChild(moodB);
const moodPop=document.createElement('div');moodPop.id='moodPop';moodPop.hidden=true;moodPop.setAttribute('role','tooltip');document.body.appendChild(moodPop);let moodPin=false;
function moodRender(){const m=Math.round(MOOD()),c=m>=80?'g':m<40?'r':'a';$('moodV').textContent=m+'%';$('moodI').style.width=m+'%';moodB.className='pill mood-'+c;moodB.setAttribute('aria-label','Station mood '+m+' percent');
 if(moodPop.hidden)return;const t=moodTop(),mm=moodM();moodPop.innerHTML='<b>'+moodLab()+' · '+m+'%</b><div>Shop sales ×'+mm.toFixed(2).replace(/0$/,'')+'</div><div class="'+(t?'neg':'ok')+'">'+(t?'Main problem: '+t:'No complaints right now')+'</div>';
 const r=moodB.getBoundingClientRect(),w=moodPop.offsetWidth;moodPop.style.left=Math.max(8,Math.min(innerWidth-w-8,r.left+r.width/2-w/2))+'px';moodPop.style.top=(r.bottom+6)+'px'}
const moodShow=on=>{moodPop.hidden=!on;moodRender()};
moodB.addEventListener('mouseenter',()=>{if(!moodPin)moodShow(true)});moodB.addEventListener('mouseleave',()=>{if(!moodPin)moodShow(false)});
moodB.addEventListener('click',e=>{e.stopPropagation();moodPin=!moodPin||moodPop.hidden;moodShow(moodPin)});
moodB.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();moodPin=moodPop.hidden;moodShow(moodPin)}});
document.addEventListener('click',()=>{if(moodPin){moodPin=false;moodShow(false)}});
