// ---------- phone play helpers (not desktop) ----------
// #mBar at the bottom of the map: jump chips (Station, West, East, Depot) and one big action button for whatever needs the player
// now: a train waiting for a manual route (clearRoute), or a non-stop express waiting for "Clear main line". The bottom panel starts
// folded and folds again when the map is touched. Bigger text/buttons are in style.css under body.mob.
const isMob=()=>!DESK&&innerWidth<900;
function camTo(cx,cy){const w=view.R-view.L,h=view.B-view.T;camGo({x:cx-w/2,y:cy!=null?cy-h*.35:undefined})}
function mJump(k){if(k==='st')camTo(W0/2,60);else if(k==='w')camTo(IL-420,10);else if(k==='e')camTo(IR+420,10);else if(k==='d'&&S.depot)camTo((DEPR.x0+DEPR.x1)/2,220);sfx('click')}
function mWait(){return TR.filter(T=>opened(T)&&T.awaitRoute&&T.nx).sort((a,b)=>(a.sched||0)-(b.sched||0))[0]}
function mRender(){let el=$('mBar');const on=isMob()&&!startOn;document.body.classList.toggle('mob',on);if(!on){if(el)el.hidden=true;return}
 if(!el){el=document.createElement('div');el.id='mBar';$('stage').appendChild(el);el.addEventListener('pointerdown',e=>{const b=e.target.closest('button');if(!b)return;e.preventDefault();e.stopPropagation();const a=b.dataset.a;
  if(a==='go'){const T=mWait();if(T){const L=tlen(T.nx),x=T.gx!=null?T.gx+L/2:(T.dir<0?W0+LHOME:-LHOME);camTo(x,T.y0)}}
  else if(a==='let'){const T=mWait();if(T&&clearRoute(T))mRender()}
  else if(a==='xl'){if(typeof EXW!=='undefined'&&EXW){EXW.clr=1;sfx('click');toast('Main line cleared for '+EXW.e[0])}}
  else mJump(a);mRender()})}
 const T=mWait(),n=TR.filter(U=>opened(U)&&U.awaitRoute).length,ex=typeof EXW!=='undefined'&&EXW&&!EXW.run&&!EXW.clr&&!S.interlock;
 const act=T?'<button data-a="let" class="mAct">🚦 Let in '+trainNo(T.nx,T.sched)+' → P'+TNUM.get(T)+(n>1?' <small>+'+(n-1)+' waiting</small>':'')+'</button><button data-a="go" class="mEye" aria-label="Show the waiting train">👁</button>':
  ex?'<button data-a="xl" class="mAct">🚄 Clear main line · '+EXW.e[0]+'</button>':'';
 const h='<div class="mj"><button data-a="st">🏠 Station</button><button data-a="w">⬅ West</button><button data-a="e">East ➡</button>'+(S.depot?'<button data-a="d">🛠 Depot</button>':'')+'</div>'+(act?'<div class="ma">'+act+'</div>':'');
 if(el.dataset.h!==h){el.dataset.h=h;el.innerHTML=h}el.hidden=false}
setInterval(()=>{try{mRender()}catch(e){}},400);
// bottom panel: folded on phones at start, and folds again when the map is touched
(()=>{const fold=()=>{const p=$('panel');if(isMob()&&p&&!p.classList.contains('min')){p.classList.add('min');const f=$('fold');if(f)f.setAttribute('aria-expanded','false')}};
 setTimeout(fold,600);const cv=$('cv');if(cv)cv.addEventListener('pointerdown',fold);
 for(const t of document.querySelectorAll('.tabs button'))t.addEventListener('click',()=>{const p=$('panel');if(isMob()&&p&&p.classList.contains('min')){p.classList.remove('min');const f=$('fold');if(f)f.setAttribute('aria-expanded','true')}})})();
