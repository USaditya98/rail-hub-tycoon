// ---------- professional mode: no arcade / casual layer ----------
// The game is for adults: an advanced railway and platform management sim. This file removes the casual mobile-game layer:
// reward popups become one-line notices, no daily login gifts, no particle bursts or flying coins (operational pops like delay
// refunds stay), no VIP riders or lost bags to tap, no royal story, gems and gem shop hidden, emoji stripped from UI text and map
// labels, plain operational wording in dialogs.
const EMOJI=/[\p{Extended_Pictographic}\u{1F1E6}-\u{1F1FF}\u{FE0F}\u{200D}]/gu;
const plain=t=>typeof t==='string'?t.replace(EMOJI,'').replace(/\s*·\s*\+\d+ gems?/gi,'').replace(/\s{2,}/g,' ').trim():t;
// rewards: already credited when queued → show a short notice instead of a popup
showReward=function(){if(typeof startOn!=='undefined'&&startOn)return;while(rewardQ.length){const r=rewardQ.shift();if(r.days)continue;const c=r.c?' · +'+fmt(r.c):'';toast(plain(String(r.h).replace(/!+$/,''))+c)}};
// daily login gifts off
dailyCheck=function(){};
// dialogs: no illustrations, neutral buttons, no gem talk
{const _sm=showModal;showModal=function(t,p,amt,btn){const b=!btn||/collect|great|yay|awesome/i.test(btn)?'OK':btn;_sm(plain(t),plain(String(p||'').replace(/,?\s*\d+\s*gems?(,| and)?/gi,'').replace(/\s+\./g,'.')),amt,b);const a=$('mArt');if(a)a.hidden=true}}
setPopArt=function(el){if(el)el.hidden=true};
// toasts and canvas text without emoji
{const _t=toast;toast=function(m){_t(plain(m))}}
{const _x=txt;txt=function(s,...r){return _x(typeof s==='string'?s.replace(EMOJI,''):s,...r)}}
// no particle bursts, flying coins, VIP riders, lost bags or royal story
burst=function(){};
setInterval(()=>{try{fx.length=0;flyc.length=0;vipT=1e9;bagT=1e9;if(typeof bag!=='undefined'&&bag)bag=null;for(const r of riders)if(r.vip)r.vip=0}catch(e){}},250);
storyTick=function(){};try{if(S.story&&S.story.ch)S.story=null}catch(e){}
// gem shop items hidden
{const _it=items;items=function(t){return _it(t).filter(i=>i.sec||i.cur!=='gem')}}
// strip emoji from text that other modules write into the page
(()=>{const clean=n=>{if(n.nodeType===3){const v=n.nodeValue;if(EMOJI.test(v)){EMOJI.lastIndex=0;n.nodeValue=v.replace(EMOJI,'')}EMOJI.lastIndex=0}else if(n.nodeType===1&&!/^(INPUT|TEXTAREA|SCRIPT|STYLE)$/.test(n.tagName)){for(const c of n.childNodes)clean(c)}};
 clean(document.body);new MutationObserver(ms=>{for(const m of ms){if(m.type==='characterData')clean(m.target);else for(const n of m.addedNodes)clean(n)}}).observe(document.body,{subtree:true,childList:true,characterData:true})})();
// one consistent control-room look: dark interface everywhere (light only if SET().ui==='light')
try{document.documentElement.setAttribute('data-theme',(S.set&&S.set.ui)==='light'?'light':'dark')}catch(e){document.documentElement.setAttribute('data-theme','dark')}
