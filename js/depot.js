// ---------- Railway depot (loco shed) west of the station ----------
// Needs S.depot (Maintenance depot, Trains tab). Lead track leaves main B at DLX and fans into 4 sidings (DSY) under a loco shed.
// S.dep {lv 1–3 = repair bays, wash, auto}. Trains in maintenance (tcfg st 'maint') take a bay (first `lv`, others queue) and repair
// at 3×DREP[lv] %/game min (replaces maintTick); parked trains ('depot') and, outside service hours, idle trains stand in the sidings.
// Wash plant: small mood lift. Auto-maintenance sends running trains at ≥70% wear when a bay is free. Window #depWin (tap the depot).
const DX0=-1480,DX1=-1060,DLX=-700,DSY=[190,250,310,370],DREP=[1,1.6,2.4],DSHED=[-1440,-1180];
const DEPR={x0:-1500,x1:-660,y0:120,y1:520};
function DEP(){if(!S.dep)S.dep={lv:1,wash:0,auto:0};return S.dep}
const owned=()=>allTrains().filter(t=>!t.cost||S.fleet[t.k]);
function depPlan(){const d=DEP(),m=owned().filter(t=>tStat(t.k)==='maint'),pk=owned().filter(t=>tStat(t.k)==='depot');
 const night=!svcOpen()?owned().filter(t=>tStat(t.k)==='run'):[],rows=[];
 m.forEach((t,i)=>rows.push({t,s:i<d.lv?'repair':'queued'}));pk.forEach(t=>rows.push({t,s:'parked'}));night.forEach(t=>rows.push({t,s:'night'}));
 const sid=[null,null,null,null];let q=rows.filter(r=>r.s==='repair');q.forEach((r,i)=>sid[i]=r);
 for(const r of rows){if(r.s==='repair')continue;const i=sid.findIndex((v,j)=>!v&&(j>=d.lv||!q.length));if(i<0)break;sid[i]=r}return {rows,sid}}
// replace repairs: bays limit and repair speed
maintTick=function(dt){if(!S.tcfg)return;const d=DEP(),list=owned().filter(t=>tStat(t.k)==='maint');S.wear=S.wear||{};
 list.forEach((t,i)=>{if(i>=d.lv)return;const k=t.k;S.wear[k]=Math.max(0,(S.wear[k]||0)-3*DREP[d.lv-1]*dt);if(S.wear[k]<=0){TCF(k).st='run';toast(t.name+' is back in service from the depot')}})};
function depTick(){if(!S.depot||!SPEED)return;const d=DEP();if(d.wash&&svcOpen()&&typeof S.mood==='number')S.mood=Math.min(100,S.mood+.01);
 if(d.auto){const busy=owned().filter(t=>tStat(t.k)==='maint').length;if(busy<d.lv)for(const t of owned()){if(tStat(t.k)==='run'&&wear(t.k)>=70&&runningN()>1){TCF(t.k).st='maint';toast('🔧 '+t.name+' sent to the depot ('+Math.round(wear(t.k))+'% worn)');break}}}}
// ---- drawing ----
function pathTrack(pts,g){const n=pts.length;ctx.lineJoin='round';ctx.lineCap='round';ctx.strokeStyle=MIN?'#d5d9d6':(TH.bal||'#9a9a92');ctx.lineWidth=g*2.4;ctx.beginPath();pts.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.stroke();
 ctx.fillStyle=MIN?'#bfc5c2':'#8a8178';for(let i=0;i<n-1;i+=2){const [x,y]=pts[i],[a,b]=pts[i+1],dx=a-x,dy=b-y,l=Math.hypot(dx,dy)||1,nx=-dy/l,ny=dx/l;ctx.save();ctx.translate(x,y);ctx.rotate(Math.atan2(ny,nx));ctx.fillRect(-g*1.05,-1.6,g*2.1,3.2);ctx.restore()}
 for(const s of [-1,1]){ctx.strokeStyle=MIN?'#9aa3a0':'#c9d1d6';ctx.lineWidth=1.6;ctx.beginPath();pts.forEach(([x,y],i)=>{const [a,b]=pts[Math.min(n-1,i+1)],[p,q]=pts[Math.max(0,i-1)],dx=a-p,dy=b-q,l=Math.hypot(dx,dy)||1,X=x-dy/l*g*.5*s,Y=y+dx/l*g*.5*s;i?ctx.lineTo(X,Y):ctx.moveTo(X,Y)});ctx.stroke()}}
const bez=(a,b,c,d,n=24)=>Array.from({length:n+1},(_,i)=>{const t=i/n,u=1-t;return [u*u*u*a[0]+3*u*u*t*b[0]+3*u*t*t*c[0]+t*t*t*d[0],u*u*u*a[1]+3*u*u*t*b[1]+3*u*t*t*c[1]+t*t*t*d[1]]});
const line2=(x0,x1,y)=>{const p=[];for(let x=x0;x<=x1;x+=6)p.push([x,y]);return p};
function rake(t,x,y,lab,col){const NC=Math.min(6,ncars(t)),w=58;box(x+1,y-8,24,17,4,'rgba(0,0,0,.15)');box(x,y-9,24,17,5,'#c62828');box(x,y-1,24,3,0,'#f5f5f5');
 for(let i=0;i<NC;i++){const cx=x+26+i*(w+2);box(cx,y-9,w,17,3,t.col||'#2e5aa8');box(cx,y-1,w,2.5,0,t.stripe||'#fff');ctx.fillStyle='rgba(20,30,40,.45)';for(let j=0;j<5;j++)ctx.fillRect(cx+5+j*10.5,y-6,7,4)}
 const lw=Math.max(70,lab.length*4.3);box(x+20,y-22,lw,10,3,'rgba(19,35,43,.85)');txt(lab,x+20+lw/2,y-14.5,6,col||'#fff','center',700)}
function drawDepot(){if(!S.depot||view.R<DEPR.x0||view.L>DEPR.x1)return;const d=DEP();
 // ground / yard
 box(DEPR.x0,DEPR.y0+30,DEPR.x1-DEPR.x0-40,DEPR.y1-DEPR.y0-30,14,MIN?'#eef0ee':'rgba(150,140,120,.28)');
 // lead from main B and fan into sidings
 pathTrack(bez([DLX,39],[DLX-120,39],[-860,120],[-960,200]),18);
 for(const y of DSY){pathTrack(bez([-960,200],[-1000,220],[DX1+40,y],[DX1,y],12),18);pathTrack(line2(DX0,DX1,y),18);box(DX0-6,y-9,6,18,1,'#7b4a2a')}
 // points machine + depot signal on the lead
 box(DLX-24,58,10,7,1,'#455a64');sigHead(-900,150,'red','');
 // fuel tanks + office + sign
 if(!MIN)for(let i=0;i<2;i++){box(-1440+i*44,92,38,22,9,'#cfd8dc','#90a4ae',1);txt('HSD',-1421+i*44,106,6,'#455a64','center',700)}
 box(-1470,420,150,70,6,MIN?'#e2e5e3':'#d7ccc8','#8d6e63',1.5);box(-1470,420,150,12,4,MIN?'#cfd5d2':'#a1887f');for(let i=0;i<5;i++)box(-1458+i*27,442,16,14,2,'#90caf9');box(-1405,466,20,24,2,'#6d4c41');txt('Depot office',-1395,437,7,'#fff','center',700);
 const tag=(typeof STCODE==='object'&&STCODE[cityName(S.city)])||'';box(-1300,430,120,26,5,'#13232b');txt('LOCO SHED'+(tag?' · '+tag:''),-1240,447,8,'#ffd23f','center',700);
 // rakes
 const {sid}=depPlan();sid.forEach((r,i)=>{if(!r)return;const lab=r.s==='repair'?'🔧 '+r.t.name+' · '+Math.round(100-wear(r.t.k))+'%':r.s==='queued'?r.t.name+' · queued':r.s==='parked'?r.t.name+' · parked':r.t.name+' · night';rake(r.t,DX0+10,DSY[i],lab,r.s==='repair'?'#7ef0b0':r.s==='queued'?'#ffd23f':'#fff')});
 // wash plant on the last siding
 if(d.wash){const wx=-1130,wy=DSY[3];box(wx,wy-16,6,32,1,'#607d8b');box(wx+30,wy-16,6,32,1,'#607d8b');box(wx,wy-18,36,5,1,'#455a64');if(!MIN){ctx.fillStyle='rgba(100,181,246,.6)';for(let i=0;i<8;i++){const t=(simT*3+i*.37)%1;ctx.fillRect(wx+4+i*3.6,wy-12+t*24,1.6,3)}}txt('WASH',wx+18,wy+24,6,'#1565c0','center',700)}
 // shed: walls + roof over bays (siding 0..2), drawn above rakes
 const [s0,s1]=DSHED,ty0=DSY[0]-26,ty1=DSY[2]+24;ctx.globalAlpha=MIN?.25:.32;box(s0,ty0,s1-s0,ty1-ty0,4,MIN?'#cfd5d2':'#5d6d74');ctx.globalAlpha=1;
 ctx.strokeStyle='rgba(55,71,79,.55)';ctx.lineWidth=1.2;for(let x=s0+30;x<s1;x+=30){ctx.beginPath();ctx.moveTo(x,ty0);ctx.lineTo(x,ty1);ctx.stroke()}
 box(s0,ty0-6,s1-s0,6,2,'#37474f');box(s0,ty1,s1-s0,6,2,'#37474f');box(s0-6,ty0-6,6,ty1-ty0+12,2,'#37474f');
 for(let i=0;i<3;i++){const y=DSY[i],on=i<d.lv;box(s1-2,y-14,8,28,2,on?'#ffb300':'#78909c');txt('Bay '+(i+1)+(on?'':' 🔒'),s1-34,y+4,6.5,on?'#ffe082':'#cfd8dc','center',700)}
 txt('Tap to open the depot',(DEPR.x0+DEPR.x1)/2,DEPR.y1+12,7,'#37474f','center',600)}
{const _od=outsideDecor;outsideDecor=function(){_od();try{drawDepot()}catch(e){}}}
// clear trees from the depot yard once built
function depTrees(){if(!S.depot)return;for(let i=OUT.length-1;i>=0;i--){const [x,y]=OUT[i];if(x>DEPR.x0-20&&x<DEPR.x1&&y>DEPR.y0&&y<DEPR.y1+30)OUT.splice(i,1)}}
// tap
{const _rt=routeTap;routeTap=function(x,y){if(S.depot&&x>DEPR.x0&&x<DEPR.x1&&y>DEPR.y0+20&&y<DEPR.y1){depOpen();return true}return _rt(x,y)}}
// ---- window ----
const DUP=[null,{n:'Bay 2 + pit line',c:40000},{n:'Bay 3 + overhead crane',c:120000}];
function depOpen(){let w=$('depWin');if(!w){w=document.createElement('div');w.id='depWin';w.hidden=true;document.body.appendChild(w);w.addEventListener('pointerdown',depAct)}w.hidden=false;depRender();sfx('click')}
function depRender(){const w=$('depWin');if(!w||w.hidden)return;const d=DEP(),{rows}=depPlan(),st=k=>tStat(k);
 const up=d.lv<3?`<button data-a="lv">${DUP[d.lv].n} · ${fmt(DUP[d.lv].c*cityM())}</button>`:'<span class="dm">All 3 bays built</span>';
 const tr=owned().map(t=>{const wv=Math.round(wear(t.k)),s=st(t.k),r=rows.find(x=>x.t.k===t.k),lab=s==='maint'?(r&&r.s==='repair'?'In bay · repairing':'Queued for a bay'):s==='depot'?'Parked in depot':'In service';
  return `<tr><td><b>${t.name}</b><small>${lab}</small></td><td><span class="cb"><i style="width:${100-wv}%;background:${wv>70?'#e53935':wv>40?'#ffb300':'#2fa86b'}"></i></span><small>${100-wv}%</small></td><td>`+
   (s!=='maint'?`<button data-a="m" data-k="${t.k}" ${wv<=0?'disabled':''}>Repair</button>`:'')+(s!=='depot'?`<button data-a="p" data-k="${t.k}">Park</button>`:'')+(s!=='run'?`<button data-a="r" data-k="${t.k}">To service</button>`:'')+'</td></tr>'}).join('');
 const h=`<div class="dw"><div class="dh"><b>🛠️ Loco shed · ${d.lv} bay${d.lv>1?'s':''}</b><button data-a="x" aria-label="Close">×</button></div>
 <p class="dm">Trains in a bay are repaired (${Math.round(3*DREP[d.lv-1])}% per game minute). Extra trains wait for a free bay. Parked trains rest in the sidings and idle trains stable here at night.</p>
 <table>${tr}</table>
 <div class="du">${up}${d.wash?'<span class="dm">✓ Wash plant (mood +)</span>':`<button data-a="w">Wash plant · ${fmt(25000*cityM())}</button>`}
 <label class="dm"><input type="checkbox" data-a="auto" ${d.auto?'checked':''}> Auto-send trains at 70% wear</label><button data-a="go">Show on map</button></div></div>`;
 if(w.dataset.h!==h){w.dataset.h=h;w.innerHTML=h}}
function depAct(e){const b=e.target.closest('[data-a]'),w=$('depWin');if(!b){if(e.target===w){w.hidden=true}return}const a=b.dataset.a,k=b.dataset.k,d=DEP();
 if(a==='auto'){setTimeout(()=>{d.auto=b.checked?1:0;save()},0);return}e.preventDefault();
 if(a==='x'){w.hidden=true;return}
 if(a==='go'){cam.x=-1480;cam.y=60;w.hidden=true;return}
 if(a==='lv'&&d.lv<3){const c=DUP[d.lv].c*cityM();if(S.coins<c){toast('Not enough coins');return}S.coins-=c;d.lv++;sfx('unlock');toast('Depot: '+DUP[d.lv-1].n+' built')}
 if(a==='w'&&!d.wash){const c=25000*cityM();if(S.coins<c){toast('Not enough coins');return}S.coins-=c;d.wash=1;sfx('unlock');toast('Wash plant built')}
 if(k){const cur=tStat(k);if(a!=='r'&&cur==='run'&&runningN()<=1){toast('Keep at least one train in service');return}
  if(a==='m'){if(wear(k)<=0){toast('This train is in perfect condition');return}TCF(k).st='maint'}else if(a==='p')TCF(k).st='depot';else if(a==='r')TCF(k).st='run';sfx('click')}
 sig='';save();depRender()}
// Trains tab: the built depot card opens the window
{const _items5=items;items=function(t){const a=_items5(t);if(t!=='train'||!S.depot)return a;const i=a.findIndex(x=>x.id==='depot');const d=DEP(),m=owned().filter(x=>tStat(x.k)==='maint').length;
 const c={id:'depot',n:'Railway depot',lv:d.lv+' bay'+(d.lv>1?'s':''),eff:`Loco shed west of the station. ${m?m+' train'+(m>1?'s':'')+' in maintenance.':'All trains in service.'} Trains wear half as fast.`,label:'Open depot',can:true,nodot:1,act:depOpen};
 if(i>=0)a[i]=c;else a.push(c);return a}}
setInterval(()=>{try{if(startOn)return;depTrees();depTick();depRender()}catch(e){}},1000);
