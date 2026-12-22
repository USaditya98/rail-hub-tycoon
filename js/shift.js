// ---------- duty shifts: take an 8-hour shift on the panel, get a shift report ----------
// S.shift {t0,t1,b:{sent,ontime,served,coins,inc}} while on duty; S.shifts history (last 10 reports). Signaller response = minutes each train
// waited at the home signal for a route (SRESP samples). The report uses Train Signal Register rows departed during the shift.
const SHIFT_LEN=480;let SRESP=new Map(),SRS=[];
function shiftStart(){if(S.shift)return;const now=NOW();S.shift={t0:now,t1:now+SHIFT_LEN,b:{sent:S.sent||0,ontime:S.ontime||0,served:S.served||0,coins:S.coins,ref:0},resp:[]};SRS=[];save();
 toast('On duty: '+hm(((now%1440)+1440)%1440)+' to '+hm((((now+SHIFT_LEN)%1440)+1440)%1440)+'. Handle every train on time.')}
setInterval(()=>{try{if(!S.shift)return;const now=NOW();for(const T of TR){if(T.awaitRoute&&!SRESP.has(T))SRESP.set(T,now);else if(!T.awaitRoute&&SRESP.has(T)){const w=now-SRESP.get(T);SRESP.delete(T);S.shift.resp.push(Math.max(0,Math.round(w*10)/10))}}
 if(now>=S.shift.t1)shiftEnd()}catch(e){}},500);
function shiftEnd(early){const sh=S.shift;if(!sh)return;const now=NOW(),rows=(S.tsr||[]).filter(r=>r.ad>=sh.t0&&r.ad<=now),n=rows.length,rt=rows.filter(r=>r.dl<=5).length,dsum=rows.reduce((a,r)=>a+r.dl,0),bc={};
 for(const r of rows)if(r.dl>0&&r.c)bc[r.c]=(bc[r.c]||0)+r.dl;const resp=sh.resp,avgR=resp.length?resp.reduce((a,b)=>a+b,0)/resp.length:0,own=(bc.OPTG||0)+(bc.TRAF||0),pp=n?rt/n*100:100;
 const score=Math.max(0,Math.min(100,Math.round(pp*.6+Math.max(0,40-avgR*8-own*.5))));const grade=score>=90?'A':score>=80?'B':score>=65?'C':score>=50?'D':'E';
 const rep={t0:sh.t0,t1:now,early:!!early,n,rt,pp:Math.round(pp),avg:n?+(dsum/n).toFixed(1):0,dsum,bc,avgR:+avgR.toFixed(1),req:resp.length,pax:(S.served||0)-sh.b.served,res:Math.round(S.coins-sh.b.coins),score,grade};
 S.shifts=[rep].concat(S.shifts||[]).slice(0,10);S.shift=null;save();shiftReport(rep)}
function shiftReport(r){proWin('shiftWin',()=>{const w=$('shiftWin');if(!w)return;const cause=Object.entries(r.bc).sort((a,b)=>b[1]-a[1]).map(([k,v])=>`<tr><td>${k}</td><td>${DCAUSE[k]||k}</td><td>${v} min</td><td>${/^(OPTG|TRAF)$/.test(k)?'Signaller / regulation':'External'}</td></tr>`).join('')||'<tr><td colspan="4" class="mut">No delay minutes during the shift.</td></tr>';
 const tile=(l,v,s,cls)=>`<div class="kt ${cls||''}"><small>${l}</small><b>${v}</b><em>${s||''}</em></div>`;
 w.innerHTML=`<div class="hw wide"><div class="hh"><b>Shift report · ${hm(((r.t0%1440)+1440)%1440)} to ${hm(((r.t1%1440)+1440)%1440)}${r.early?' (handed over early)':''}</b><button data-x="1" aria-label="Close">×</button></div>
 <div class="kg">${tile('Assessment',r.grade,'score '+r.score+' / 100',r.grade<='B'?'ok':r.grade>='D'?'bad':'')}${tile('Trains handled',r.n,'departures')}${tile('Right time',r.pp+'%',r.rt+' within 5 min',r.pp>=90?'ok':r.pp<75?'bad':'')}${tile('Average delay',r.avg+' min',r.dsum+' delay minutes')}
 ${tile('Route response',r.avgR+' min','average wait at home signal ('+r.req+' requests)',r.avgR<=1?'ok':r.avgR>3?'bad':'')}${tile('Passengers',fmt(r.pax),'tickets during the shift')}${tile('Operating result','₹'+fmt(Math.abs(r.res)),r.res<0?'loss':'surplus',r.res<0?'bad':'ok')}${tile('Delay attributable',(r.bc.OPTG||0)+(r.bc.TRAF||0)+' min','operating + traffic')}</div>
 <h4 class="kh">Delay minutes by cause</h4><table class="kpt"><thead><tr><th>Code</th><th>Cause</th><th>Minutes</th><th>Responsibility</th></tr></thead><tbody>${cause}</tbody></table>
 <p class="pofoot">Assessment: 60% right-time performance, plus up to 40 points for quick route setting and few operating or traffic delay minutes.</p></div>`})}
// VDU header: duty strip with START DUTY / HAND OVER
{const _vd=vduDraw;vduDraw=function(){const t0=vduT;_vd();if(vduT===t0||!vduOn||document.body.classList.contains('uiA'))return;const c=VDU.getContext('2d'),W=VDU.width/Math.min(2,devicePixelRatio||1),x=W*.36,y=16;
 c.font='700 11px ui-monospace,SFMono-Regular,Menlo,monospace';c.textAlign='left';
 if(!S.shift){c.fillStyle='#10181d';c.fillRect(x,y,108,22);c.strokeStyle='#ffd23f';c.lineWidth=1;c.strokeRect(x+.5,y+.5,107,21);c.fillStyle='#ffd23f';c.textAlign='center';c.fillText('START DUTY',x+54,y+15);VH.push({x,y,w:108,h:22,fn:shiftStart,tip:'Take an 8-hour shift and get a shift report'});
  const last=(S.shifts||[])[0];if(last){c.textAlign='left';c.fillStyle='#78909c';c.fillText('Last shift: '+last.grade+' · '+last.pp+'% RT',x+118,y+15)}return}
 const now=NOW(),left=Math.max(0,S.shift.t1-now),rows=(S.tsr||[]).filter(r=>r.ad>=S.shift.t0),rt=rows.filter(r=>r.dl<=5).length,pp=rows.length?Math.round(rt/rows.length*100):100;
 c.fillStyle='#10181d';c.fillRect(x,y,300,22);c.strokeStyle='#39d98a';c.strokeRect(x,y,300,22);c.fillStyle='#39d98a';c.fillText('ON DUTY',x+8,y+15);c.fillStyle='#e8eef1';
 c.fillText(Math.floor(left/60)+'h'+String(Math.floor(left%60)).padStart(2,'0')+' left · '+rows.length+' trains · '+pp+'% RT',x+72,y+15);
 c.fillStyle='#24343e';c.fillRect(x+306,y,96,22);c.fillStyle='#cfd8dc';c.textAlign='center';c.fillText('HAND OVER',x+354,y+15);VH.push({x:x+306,y,w:96,h:22,fn:()=>shiftEnd(true),tip:'End the shift now and see the report'})}}
// duty history in Goals
{const _it=items;items=function(t){const L=_it(t);if(t!=='goals')return L;const h=S.shifts||[];
 L.splice(1,0,{sec:'Duty'},{id:'duty',wide:1,n:S.shift?'On duty':'Duty shifts',lv:h.length?'Last: '+h[0].grade:'',eff:S.shift?'Shift ends at '+hm(((S.shift.t1%1440)+1440)%1440)+'.':
  (h.length?h.slice(0,5).map(r=>hm(((r.t0%1440)+1440)%1440)+'–'+hm(((r.t1%1440)+1440)%1440)+' · '+r.grade+' · '+r.pp+'% RT · '+r.n+' trains').join('<br>'):'Take an 8-hour shift on the route setting panel; you are assessed on right-time running and route setting.'),
  cost:null,act:null});return L}}
{const _cl=cmdList;cmdList=function(){const L=_cl();L.splice(1,0,S.shift?['Hand over (end shift)','Duty',()=>shiftEnd(true)]:['Start duty shift','Duty',shiftStart]);if((S.shifts||[]).length)L.splice(2,0,['Last shift report','Duty',()=>shiftReport(S.shifts[0])]);return L}}
