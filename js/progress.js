// ---------- progression: station level, on-time combo, daily streak, reward crates ----------
// Station level (S.slv) and XP stay when you relocate; each level adds +3% to all income.
const xpNeed=l=>Math.round(40*1.32**(l-1)+20*l);
const lvM=()=>1+Math.min(.4,.015*((S.slv||1)-1));
const comboM=()=>1+.01*Math.min(15,S.combo||0);
const LVGIFT=l=>l%10===0?{g:25,t:'Milestone crate'}:l%5===0?{g:10,t:'Big crate'}:{g:2+Math.floor(l/4)};
let xpFlash=0;
function gainXP(n){if(!booted||!(n>0))return;S.xp=(S.xp||0)+n;S.slv=S.slv||1;xpFlash=.6;
 while(S.xp>=xpNeed(S.slv)){S.xp-=xpNeed(S.slv);S.slv++;const r=LVGIFT(S.slv),c=Math.max(10*tb(),incMin()*(2+S.slv*.5));S.gems+=r.g;bonus(c);sfx('unlock');burst(200,cam.y+140);
  rewardQ.push({art:'level',h:'Station level '+S.slv+'!',p:'All income is now +'+Math.round((lvM()-1)*100)+'% for good, in every city.'+(r.t?' You opened a '+r.t.toLowerCase()+'.':''),c,g:r.g})}}
// on-time combo: each on-time departure +2% fare income (max +50%); a late train resets it
function depDone(T){const ok=!T.delay;if(ok){S.combo=(S.combo||0)+1;if([5,10,25,50,100].includes(S.combo)){sfx('gem');S.gems+=S.combo>=25?5:2;toast(S.combo+' on-time trains in a row · +'+(S.combo>=25?5:2)+' gems')}S.bestCombo=Math.max(S.bestCombo||0,S.combo)}else{if((S.combo||0)>=5)toast('Late train · on-time streak of '+S.combo+' lost');S.combo=0}
 gainXP((ok?8:3)+Math.min(30,T.boarded||0))}
// daily login streak
const DAILY=[[3,10],[4,15],[5,20],[6,30],[8,40],[10,50],[20,90]];
const dayKey=d=>d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();
function dailyCheck(){const today=dayKey(new Date());if(S.lastDay===today)return;const y=new Date();y.setDate(y.getDate()-1);
 S.streak=S.lastDay===dayKey(y)?(S.streak||0)+1:1;S.lastDay=today;const [g,m]=DAILY[(S.streak-1)%7],c=Math.max(15*tb(),incMin()*m*.3);S.gems+=g;bonus(c);
 rewardQ.push({art:'daily',h:'Day '+S.streak+' login bonus',p:(S.streak>1?S.streak+' days in a row. ':'')+'Come back tomorrow for a bigger one'+((S.streak%7)===6?': day 7 is the big one!':'.'),c,g,days:1})}
// free crate every 30 real minutes
const CRATE=30*60e3;
const crateReady=()=>Date.now()>=(S.crateAt||0);
function openCrate(){if(!crateReady())return;S.crateAt=Date.now()+CRATE;S.crates=(S.crates||0)+1;const roll=Math.random(),im=Math.max(2,incMin());let r;
 if(roll<.08){const c=im*120;bonus(c);S.gems+=15;r={art:'jackpot',h:'Jackpot crate!',p:'Two hours of income and a pile of gems.',c,g:15}}
 else if(roll<.3){const g=3+Math.floor(Math.random()*6);S.gems+=g;r={art:'gem',h:'Gem crate',p:'Spend gems on staff and boosts.',g}}
 else if(roll<.45){S.boostEnd=Math.max(Date.now(),S.boostEnd||0)+10*60e3;r={art:'boost',h:'Boost crate',p:'Double income for the next 10 minutes.'}}
 else{const c=im*(15+Math.floor(Math.random()*30));bonus(c);r={art:'coin',h:'Coin crate',p:'A bag of fares from the lost and found.',c}}
 sfx('claim');flyCoins(200,400,8);gainXP(15);rewardQ.push(r);showReward()}
// reward popup queue (waits for the welcome-back box)
const rewardQ=[];
function showReward(){if(!rewardQ.length||(typeof startOn!=='undefined'&&startOn)||!$('modal').hidden||!$('reward').hidden||!$('settings').hidden)return;const r=rewardQ.shift();setPopArt($('rwArt'),r.art);$('rwH').textContent=r.h;$('rwP').textContent=r.p;
 $('rwC').hidden=!r.c;$('rwCn').textContent=fmt(r.c||0);$('rwG').hidden=!r.g;$('rwGn').textContent='+'+(r.g||0);
 const d=$('rwDays');d.hidden=!r.days;if(r.days){const k=(S.streak-1)%7;d.innerHTML=DAILY.map((x,i)=>'<span class="'+(i<k?'got':i===k?'now':'')+'"><small>Day '+(i+1)+'</small>'+x[0]+'<i class="gem"></i></span>').join('')}
 $('reward').hidden=false;$('rwBtn').focus()}
$('rwBtn').addEventListener('click',()=>{sfx('click');$('reward').hidden=true;save();setTimeout(showReward,350)});
$('pCrate').addEventListener('click',openCrate);
function renderProg(){const l=S.slv||1,n=xpNeed(l);$('pLv').textContent=l;$('pBar').style.width=Math.min(100,100*(S.xp||0)/n)+'%';
 $('pXp').textContent=fmt(S.xp||0)+' / '+fmt(n)+' XP';$('prog').classList.toggle('pulse',xpFlash>0);xpFlash=Math.max(0,xpFlash-.2);
 const c=S.combo||0,ce=$('pCombo');ce.hidden=c<2;ce.textContent='On time ×'+c;ce.title='On-time streak: +'+Math.round((comboM()-1)*100)+'% fares. A late train resets it.';
 const b=$('pCrate'),ok=crateReady();b.classList.toggle('ready',ok);b.textContent=ok?'Free crate!':mmss(((S.crateAt||0)-Date.now())/1000);b.disabled=!ok;
 $('prog').title='Station level '+l+': +'+Math.round((lvM()-1)*100)+'% income in every city. Earn XP by sending trains, serving riders and upgrading.';showReward()}
