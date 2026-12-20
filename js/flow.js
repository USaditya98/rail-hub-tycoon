// ---------- Module 6a: Station flow view in the Live running window (schematic passenger dots) ----------
// Platforms at the top, concourse shops in the middle, entry/parking at the bottom. Ticks only while visible, on the game clock.
const FLW=330,FLH=300,FD=[];let flowOn=false,flowAcc=0,flowRAF=0;
const fcv=document.createElement('canvas');fcv.id='flowCv';fcv.width=FLW*2;fcv.height=FLH*2;fcv.hidden=true;fcv.setAttribute('role','img');fcv.setAttribute('aria-label','Passengers moving from the entrance to shops and platforms');
const flx=fcv.getContext('2d');
const flowPlats=()=>TR.filter(opened);
const platY=T=>{const ps=flowPlats(),i=ps.indexOf(T);return 26+i*(110/Math.max(1,ps.length))+8};
const flowShops=()=>ROOMS.map((o,i)=>({o,x:28+(i%4)*76,y:150+Math.floor(i/4)*44,open:!!S.rooms[o.k]&&shopOpen()}));
const trainHere=T=>T.st==='in'||T.st==='stop'||T.st==='closing'||(T.st==='away'&&T.nx&&T.dep-T.nx.dwell*TF-ARR-NOW()<30);
function flowTarget(d){const ps=flowPlats().filter(trainHere);if(!ps.length)return false;const T=d.T&&ps.includes(d.T)?d.T:pick(ps);d.T=T;d.tx=30+Math.random()*270;d.ty=platY(T)+Math.random()*8-4;d.st='plat';return true}
function flowTick(dt){if(!flowOn||!svcOpen())return;const want=Math.min(50,Math.round(8+riders.length*.25));flowAcc+=dt;
 while(flowAcc>.25){flowAcc-=.25;if(FD.length<want){const sh=flowShops().filter(s=>s.open),d={x:20+Math.random()*290,y:FLH-18,c:pick(['#8fa9b8','#a3b7a0','#c2a98f','#b0a3c9']),sp:55+Math.random()*25,st:'go'};
  if(sh.length&&Math.random()<.4){const s=pick(sh);d.tx=s.x+Math.random()*50;d.ty=s.y+10+Math.random()*12;d.st='shop';d.wait=.6+Math.random()*1.4}else if(!flowTarget(d)){d.tx=40+Math.random()*250;d.ty=230+Math.random()*12;d.st='lobby'}FD.push(d)}}
 for(let i=FD.length-1;i>=0;i--){const d=FD[i];if(d.st==='gone'){d.a=(d.a??1)-dt*2;if(d.a<=0)FD.splice(i,1);continue}
  const dx=d.tx-d.x,dy=d.ty-d.y,L=Math.hypot(dx,dy),s=d.sp*dt*(d.T&&(d.T.chgFrom||d.T.curChg)?1.6:1);if(L>s){d.x+=dx/L*s;d.y+=dy/L*s;continue}d.x=d.tx;d.y=d.ty;
  if(d.st==='shop'){d.wait-=dt;if(d.wait<=0&&!flowTarget(d)){d.tx=40+Math.random()*250;d.ty=230+Math.random()*12;d.st='lobby'}}
  else if(d.st==='lobby'){flowTarget(d)}
  else if(d.st==='plat'&&(d.T.st==='out'||d.T.st==='away'&&!d.T.nx))d.st='gone'}}
function flowDraw(){if(!flowOn)return;const m=MIN,ink=m?'#2f3a40':'#13232b';flx.setTransform(2,0,0,2,0,0);flx.clearRect(0,0,FLW,FLH);flx.fillStyle=m?'#ffffff':'#eef3f5';flx.fillRect(0,0,FLW,FLH);
 const r=(x,y,w,h,f,s)=>{flx.beginPath();flx.roundRect(x,y,w,h,4);if(f){flx.fillStyle=f;flx.fill()}if(s){flx.strokeStyle=s;flx.lineWidth=1;flx.stroke()}};
 const t=(s,x,y,c,sz=9,al='left')=>{flx.font='600 '+sz+'px '+(m?'ui-monospace,Menlo,monospace':'Inter,"Segoe UI",Roboto,system-ui,sans-serif');flx.fillStyle=c;flx.textAlign=al;flx.fillText(m?s.toUpperCase():s,x,y)};
 t('Platforms',10,16,m?'#7b8689':'#56707a');for(const T of flowPlats()){const y=platY(T);r(10,y-8,310,16,m?'#f0f2f1':'#dfe6ea',m?'#c9d1cf':null);t('P'+TNUM.get(T),16,y+3,ink,8.5);
  if(trainHere(T)&&T.st!=='away'){const ty=T.ty;r(40,y-6,90+ncars(ty)*14,12,m?'#9aa5a2':ty.col,null);t(trainNo(ty,T.sched)+' '+ty.name,46,y+3,m?'#fff':'#fff',7.5)}else if(T.st==='away'&&T.nx&&trainHere(T))t('due '+clk(T.dep),40,y+3,m?'#7b8689':'#56707a',7.5)}
 t('Concourse shops',10,140,m?'#7b8689':'#56707a');for(const s of flowShops())r(s.x,s.y,62,34,s.open?(m?'#ffffff':'#fff6dc'):(m?'#f4f5f4':'#e4e9ec'),s.open?(m?'#2f3a40':'#e0b84a'):(m?'#d5dbd9':'#c9d3d8'));
 for(const s of flowShops())t(s.o.name.length>11?s.o.name.slice(0,10)+'…':s.o.name,s.x+4,s.y+11,s.open?ink:(m?'#b0b8b5':'#9aabb2'),7.5);
 r(10,FLH-30,310,22,m?'#f0f2f1':'#dfe6ea',m?'#c9d1cf':null);t('Entry · Parking',165,FLH-15,m?'#7b8689':'#56707a',8.5,'center');
 for(const d of FD){flx.globalAlpha=d.a??1;const nearShop=d.st==='shop';flx.beginPath();flx.arc(d.x,d.y,nearShop?3.2:2.6,0,7);flx.fillStyle=m?(nearShop?'#9aa5a2':'#4f5b62'):(nearShop?'#ffb300':d.c);flx.fill();if(nearShop&&!m){flx.strokeStyle='#fff';flx.lineWidth=1;flx.stroke()}}flx.globalAlpha=1;
 if(!svcOpen()){flx.fillStyle='rgba(19,35,43,.55)';flx.fillRect(0,0,FLW,FLH);t('Service closed · passengers paused',FLW/2,FLH/2,'#fff',11,'center')}
 flowRAF=requestAnimationFrame(flowDraw)}
function flowView(v){flowOn=v==='flow';$('netSvg').parentElement.hidden=flowOn;fcv.hidden=!flowOn;for(const b of document.querySelectorAll('#netTabs button'))b.setAttribute('aria-selected',b.dataset.v===v);cancelAnimationFrame(flowRAF);if(flowOn)flowDraw()}
$('netPark').after(fcv);for(const b of document.querySelectorAll('#netTabs button'))b.addEventListener('click',()=>{sfx('click');flowView(b.dataset.v)});
new MutationObserver(()=>{if($('netbox').hidden){flowOn=false;cancelAnimationFrame(flowRAF)}else if(!fcv.hidden){flowOn=true;flowDraw()}}).observe($('netbox'),{attributes:true,attributeFilter:['hidden']});
// ---------- Module 6b: first-minute onboarding checklist ----------
const OB_STEPS=[['checkedTimetable','Open the Daily Timetable'],['openedShop','Open or upgrade a shop stall'],['usedSignalPriority','Set Priority on a train in the Signal Box']];
const OB=()=>{const o=S.onboarding&&typeof S.onboarding==='object'?S.onboarding:(S.onboarding={checkedTimetable:true,openedShop:true,usedSignalPriority:true,dismissed:true});for(const [k] of OB_STEPS)o[k]=!!o[k];o.dismissed=!!o.dismissed;return o};
const obCard=document.createElement('div');obCard.id='obCard';$('stage').appendChild(obCard);let obOpen=innerWidth>=600;
function obTick(){const o=OB();if(o.dismissed){obCard.hidden=true;return}
 if(!o.checkedTimetable&&!$('ttbox').hidden)o.checkedTimetable=true;if(!o.openedShop&&ROOMS.concat(KIOSKS).some(r=>S.rooms[r.k]))o.openedShop=true;if(!o.usedSignalPriority&&TR.some(T=>T.prio))o.usedSignalPriority=true;
 const n=OB_STEPS.filter(([k])=>o[k]).length;if(n===3&&!o.rewarded){o.rewarded=true;bonus(20*cityM());gainXP(25);sfx('claim');toast('Getting started complete · +'+fmt(20*cityM())+' coins, +25 XP')}
 const h='<button type="button" class="obh" data-ob="toggle" aria-expanded="'+obOpen+'"><b>Getting started</b><span>'+n+'/3</span><i>'+(obOpen?'▾':'▸')+'</i></button>'+(obOpen?'<ol>'+OB_STEPS.map(([k,l],i)=>'<li class="'+(o[k]?'done':'')+'"><button type="button" data-ob="'+i+'">'+(o[k]?'✓':(i+1))+'</button><span>'+l+'</span></li>').join('')+'</ol>'+(n===3?'<div class="obdone">All done! You earned a bonus. <button type="button" data-ob="dismiss">Dismiss</button></div>':'<button type="button" class="obskip" data-ob="dismiss">Hide checklist</button>'):'');
 if(obCard.dataset.h!==h){obCard.dataset.h=h;obCard.innerHTML=h}obCard.hidden=false}
obCard.addEventListener('click',e=>{const b=e.target.closest('[data-ob]');if(!b)return;const a=b.dataset.ob;sfx('click');
 if(a==='toggle')obOpen=!obOpen;else if(a==='dismiss'){OB().dismissed=true;save()}else if(a==='0')openTTBox();else if(a==='1')openTab('rooms',(ROOMS.find(r=>!S.rooms[r.k])||ROOMS[0]).k);else if(a==='2')openSig();obTick()});
