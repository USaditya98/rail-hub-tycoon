// ---------- visual pass for an adult audience: schematic title screen, no padlocks, quieter map, minimap out of the way ----------
const SCHEM='<svg viewBox="0 0 460 150" width="100%" height="150" aria-hidden="true" style="display:block"><rect width="460" height="150" fill="#0b1114"/>'
 +'<g stroke="#2a3942" stroke-width="1">'+Array.from({length:23},(_,i)=>`<line x1="${i*20}" y1="0" x2="${i*20}" y2="150"/>`).join('')+'</g>'
 +'<g fill="none" stroke="#90a4ae" stroke-width="2"><path d="M0 62H460M0 92H460"/><path d="M90 62C130 62 140 32 180 32H280C320 32 330 62 370 62" /><path d="M90 92C130 92 140 122 180 122H280C320 122 330 92 370 92"/></g>'
 +'<g fill="#1c2a33" stroke="#3d4f59"><rect x="180" y="40" width="100" height="14" rx="2"/><rect x="180" y="100" width="100" height="14" rx="2"/></g>'
 +'<rect x="196" y="58" width="68" height="8" rx="2" fill="#1e88e5"/><rect x="300" y="88" width="56" height="8" rx="2" fill="#ffd23f"/>'
 +'<g><circle cx="70" cy="54" r="4" fill="#ff5252"/><circle cx="390" cy="100" r="4" fill="#39d98a"/><circle cx="160" cy="24" r="3" fill="#ffd23f"/></g>'
 +'<g fill="#78909c" font-family="ui-monospace,Menlo,monospace" font-size="9"><text x="186" y="50">P3 · P4</text><text x="186" y="110">P1 · P2</text><text x="8" y="140">UP MAIN / DN MAIN</text><text x="372" y="140">MYS</text></g></svg>';
function startLook(){const el=$('start');if(!el)return;const a=el.querySelector('.start-art');if(a)a.innerHTML=SCHEM;const t=el.querySelector('.sttag');if(t)t.textContent='Station operations simulator. Timetables, signalling, platforms, crews and passengers on Indian Railways.';
 const s=el.querySelector('.stsave span');if(s)s.textContent=s.textContent.replace(/Station level \d+ · /,'').replace(/ coins/,' ₹')}
{const _ss=showStart;showStart=function(){const r=_ss.apply(this,arguments);try{startLook()}catch(e){}return r}}startLook();
// locked areas: a quiet label instead of a padlock
lock=function(x,y){if(MIN){ctx.strokeStyle='#bfcbce';return}txt('NOT BUILT',x,y+6,7,'#90a4ae','center',700)};
// minimap hides while a side drawer covers the map
{const _mv=miniVis;miniVis=function(){_mv();const o=['panel','side'].some(i=>$(i)&&$(i).classList.contains('open'));if(o)MM.hidden=true}}
setInterval(()=>{try{miniVis()}catch(e){}},400);
// ---------- side panel trimmed to railway operations: no speed/multiplier upgrades, no tycoon extras ----------
// Hidden cards keep their saved levels (nothing is lost); staff cards move to the Staff tab.
const PHIDE={station:['parking','ptk','flow','desk','gate','walk','offpk','toilets','bins','lifts','drivers','cleaners','smo','rpf'],train:['fare','cap','freq'],
 rooms:['icecream','flowers','foodtruck','local'],goals:['move','install','tour']};
{const _it=items;items=function(t){let L=_it(t);
 if(t==='staff'){const st=_it('station'),pick=id=>st.find(i=>i.id===id);return [{sec:'Train crew'},pick('drivers'),{sec:'Station staff'},pick('smo'),pick('rpf'),pick('cleaners')].filter(Boolean)}
 const h=new Set(PHIDE[t]||[]);L=L.filter(i=>!(i.id&&(h.has(i.id)||(t==='goals'&&(/^m\d/.test(i.id)||/^a_/.test(i.id))))));
 if(t==='rooms'&&KIOSKS)L=L.filter(i=>!KIOSKS.some(k=>k.k===i.id));
 L=L.filter(i=>!(i.sec&&/^(Boosts|Goals|Next city|Achievements|Upgrades|Street kiosks|Timing)/.test(i.sec)));
 return L.filter((i,k,a)=>!(i.sec&&(k===a.length-1||a[k+1].sec)))}}
// ---------- unified naming on the rails ----------
const RAILN={'Station Tech':'Station','Trains & Rolling Stock':'Trains','Retail & Services':'Commercial','Staff & Rosters':'Staff','Goals & Milestones':'Goals','Research & Dev':'R&D',
 'Tracks & Signals':'Signal box','Dispatch & Schedule':'Timetable','Network Heatmap':'Heatmap','Finance & Loans':'Finance','Platform Occupancy':'Occupancy','Performance KPIs':'KPIs','Signal Register':'Register'};
function railNames(){for(const sp of document.querySelectorAll('#railL button span,#railR button span')){const t=sp.textContent.trim();if(RAILN[t]){sp.parentElement.title=sp.parentElement.title||t;sp.textContent=RAILN[t]}}}
railNames();setTimeout(railNames,50);setTimeout(railNames,600);

// unbuilt street kiosks are no longer offered: do not draw their placeholders
{const _dk2=drawKiosk;drawKiosk=function(o){if(!S.rooms[o.k])return;return _dk2(o)}}
