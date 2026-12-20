// ---------- challenge: manual route setting & platform control until upgraded, station upkeep, crowding ----------
// S.interlock (auto route setting) and S.autoPlat (auto platform changes) are bought in the Trains tab.
const AUTO_UP=[{k:'interlock',n:'Interlocking',cost:25000,d:'Sets routes automatically: arriving trains no longer wait at the home signal for you.'},{k:'autoPlat',n:'Auto platform control',cost:150000,d:'Moves a train to a free platform automatically when its own platform is still occupied.'}];
const routeFree=T=>!TR.some(U=>U!==T&&opened(U)&&U.dir===T.dir&&U.st==='in');
function clearRoute(T){if(!T||!T.awaitRoute)return false;if(!routeFree(T)){toast('Route busy: a train is entering from that side');return false}T.cleared=1;T.awaitRoute=0;sfx('click');toast('Route set for train '+trainNo(T.nx,T.sched)+' to platform '+TNUM.get(T));return true}
let awaitHint=0;function awaitTick(){for(const T of TR)if(T.awaitRoute&&!T.awaitToast){T.awaitToast=1;if(awaitHint<3){awaitHint++;toast('Train '+trainNo(T.nx,T.sched)+' is waiting at the home signal for platform '+TNUM.get(T)+'. Tap it or use Clear route.')}}}
// tap a waiting train (or its home signal) on the map to clear its route
function routeTap(x,y){for(const T of TR){if(!T.awaitRoute||!opened(T))continue;const L=T.nx?tlen(T.nx):380,gx=T.gx;const onTrain=gx!=null&&x>=gx-6&&x<=gx+L+6&&y>=T.y0-6&&y<=T.y0+50,onSig=Math.abs(x-(T.p1e&&T.dir>0?P1W[0]-30:homeX(T.dir)))<30&&Math.abs(y-sigLineY(T))<22;if(onTrain||onSig)return clearRoute(T)||true}return false}
// blocked platform without auto platform control: warn and let the player choose
function blockedAlert(A,c){const key=TNUM.get(A)+'@'+c.D;if(A.blocked&&A.blocked.key===key)return;A.blocked={key,c};toast('Platform '+TNUM.get(A)+' is still occupied: train '+c.s.no+' is due. Send it to another platform in the Signal box or dashboard.')}
function sendBlocked(A,B){const b=A.blocked;if(!b||!B||B.st!=='away')return;if(done()[b.key]){A.blocked=null;return}doMove(A,B,b.c);A.blocked=null}
// station upkeep each game minute: grows with shops, platforms and forecourt, plus 12% of shop and parking takings
const upkeepH=()=>tb()*(10+4*ROOMS.concat(KIOSKS).filter(o=>S.rooms[o.k]).length+20*TR.filter(T=>opened(T)&&T!==TA).length+Object.values(S.fore||{}).reduce((a,b)=>a+b,0));
let ckAcc=0;function challengeTick(dt){if(S.interlock)for(const T of TR)if(T.awaitRoute&&!sigFailed(T)){T.awaitRoute=0;T.cleared=1}awaitTick();ckAcc+=dt;if(ckAcc<1)return;ckAcc-=1;spend(upkeepH()/60+.12*(revBy(1)+revBy(2))/60,'Upkeep');
 for(const T of TR)if(T.blocked&&!occupied(T))T.blocked=null}
const crowded=()=>{let a=0,b=0;for(const r of riders)if(r.st==='plat'){if((r.isl||1)===2)b++;else a++}return a>55||b>55};
{const _items2=items;items=function(t){const a=_items2(t);if(t!=='train')return a;const i=a.findIndex(x=>x.id==='opsdash');
 const cards=[{sec:'Automation'}].concat(AUTO_UP.map(u=>{const c=Math.round(u.cost*cityM()),own=!!S[u.k];return own?{id:'au_'+u.k,n:u.n,lv:'Installed',eff:u.d}:{id:'au_'+u.k,n:u.n,lv:'Manual',eff:u.d+'<br>Until then you do it yourself.',cost:c,tag:'Install',can:S.coins>=c,act:()=>{if(S.coins>=c&&!S[u.k]){S.coins-=c;S[u.k]=1;sfx('unlock');toast(u.n+' installed')}}}}));
 a.splice(i+1,0,...cards);return a}}
