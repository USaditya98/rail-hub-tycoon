// ---------- Railway depot (loco shed) west of the station ----------
// Needs S.depot (Maintenance depot, Trains tab). Lead track leaves main B at DLX into a straight ladder feeding 5 lines (DY): 2 stabling, 2 pit lines, 1 sick line.
// S.dep {lv 1–3 = repair bays, wash, auto}. Trains in maintenance (tcfg st 'maint') take a bay (first `lv`, others queue) and repair
// at 3×DREP[lv] %/game min (replaces maintTick); parked trains ('depot') and, outside service hours, idle trains stand in the sidings.
// Wash plant: small mood lift. Auto-maintenance sends running trains at ≥70% wear when a bay is free. Window #depWin (tap the depot).
let DX0=-1470,DLX=-720;const DREP=[1,1.6,2.4];
let DEPR={x0:-1500,x1:-740,y0:100,y1:520};
function DEP(){if(!S.dep)S.dep={lv:1,wash:0,auto:0};return S.dep}
const owned=()=>allTrains().filter(t=>!t.cost||S.fleet[t.k]);
function depPlan(){const d=DEP(),mv=k=>ECS.some(e=>e.k===k)||ECSQ.some(q=>q.k===k&&q.kind==='in');
 const m=owned().filter(t=>tStat(t.k)==='maint'&&!mv(t.k)),pk=owned().filter(t=>tStat(t.k)==='depot'&&!mv(t.k));
 const night=owned().filter(t=>tStat(t.k)==='run'&&STAB()[t.k]&&!mv(t.k)),rows=[];
 m.forEach((t,i)=>rows.push({t,s:i<d.lv?'repair':'queued'}));pk.forEach(t=>rows.push({t,s:'parked'}));night.forEach(t=>rows.push({t,s:'night'}));
 const sid=[null,null,null,null,null];for(const e of ECS)if(e.kind==='in')sid[e.slot]={res:1};
 rows.filter(r=>r.s==='repair').forEach((r,i)=>{if(!sid[DBAY[i]])sid[DBAY[i]]=r});
 for(const r of rows){if(sid.includes(r))continue;const pref=SLOT.has(r.t.k)?[SLOT.get(r.t.k),0,1,4,3,2]:[0,1,4,3,2];const i=pref.find(j=>!sid[j]);if(i==null)break;sid[i]=r;SLOT.set(r.t.k,i)}
 return {rows,sid:sid.map(x=>x&&x.res?null:x)}}
// replace repairs: bays limit and repair speed
maintTick=function(dt){if(!S.tcfg)return;const d=DEP(),list=owned().filter(t=>tStat(t.k)==='maint');S.wear=S.wear||{};
 list.forEach((t,i)=>{if(i>=d.lv)return;const k=t.k;if(ECS.some(e=>e.k===k)||ECSQ.some(q=>q.k===k))return;S.wear[k]=Math.max(0,(S.wear[k]||0)-3*DREP[d.lv-1]*dt);if(S.wear[k]<=0){TCF(k).st='run';toast(t.name+' is back in service from the depot')}})};
function depTick(){if(!S.depot||!SPEED)return;const d=DEP();if(d.wash&&svcOpen()&&typeof S.mood==='number')S.mood=Math.min(100,S.mood+.01);
 if(d.auto){const busy=owned().filter(t=>tStat(t.k)==='maint').length;if(busy<d.lv)for(const t of owned()){if(tStat(t.k)==='run'&&wear(t.k)>=70&&runningN()>1){TCF(t.k).st='maint';toast('🔧 '+t.name+' sent to the depot ('+Math.round(wear(t.k))+'% worn)');break}}}}
// ---- drawing ----
// Track layer (drawn before main B via the track() wrapper, so it never covers trains): yard ground, lead off main B, straight ladder,
// 5 lines DSY: 0–1 stabling (1 has the wash plant), 2–3 pit lines (bays 1–2), 4 sick line with crane (bay 3); shed floor, pits, walkways.
// Top layer (outsideDecor): rakes, shed walls/columns/trusses, crane, wash gantry, OHE masts, buffers, buildings, fence.
const DY=[185,235,285,335,385],DBAY=[2,3,4],DG=14;let SH={x0:-1430,x1:-1110,y0:258,y1:412};
let LAD0=[-900,150],LAD1=[-1030,362];const lx=y=>LAD0[0]+(y-LAD0[1])*(LAD1[0]-LAD0[0])/(LAD1[1]-LAD0[1]);
// all paths drawn in three passes (ballast, sleepers, rails) so no path's ballast covers another path's rails
function railPaths(list,g){const P=typeof ballastPat==='function'&&!MIN?ballastPat():null;ctx.lineJoin='round';ctx.lineCap='round';
 const nrm=(pts,i)=>{const n=pts.length,[a,b]=pts[Math.min(n-1,i+1)],[p,q]=pts[Math.max(0,i-1)],dx=a-p,dy=b-q,l=Math.hypot(dx,dy)||1;return [-dy/l,dx/l]};
 ctx.strokeStyle=P||(MIN?'#d5d9d6':TH.bal||'#9a9a92');ctx.lineWidth=g*2.5;for(const pts of list){ctx.beginPath();pts.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.stroke()}
 ctx.lineCap='butt';ctx.strokeStyle=MIN?'#c3c8c5':'#a7a49c';ctx.lineWidth=2.6;for(const pts of list){let acc=0;for(let i=1;i<pts.length;i++){const [x,y]=pts[i],[px,py]=pts[i-1];acc+=Math.hypot(x-px,y-py);if(acc<7)continue;acc=0;const [nx,ny]=nrm(pts,i);ctx.beginPath();ctx.moveTo(x-nx*g*.95,y-ny*g*.95);ctx.lineTo(x+nx*g*.95,y+ny*g*.95);ctx.stroke()}}
 for(const [w,c] of [[2,MIN?'#8f9895':'#5d666c'],[.9,MIN?'#b9c0bd':'#d4dade']])for(const pts of list)for(const sd of [-1,1]){ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();pts.forEach(([x,y],i)=>{const [nx,ny]=nrm(pts,i),X=x+nx*g*.5*sd,Y=y+ny*g*.5*sd;i?ctx.lineTo(X,Y):ctx.moveTo(X,Y)});ctx.stroke()}}
const bez=(a,b,c,d,n=28)=>Array.from({length:n+1},(_,i)=>{const t=i/n,u=1-t;return [u*u*u*a[0]+3*u*u*t*b[0]+3*u*t*t*c[0]+t*t*t*d[0],u*u*u*a[1]+3*u*u*t*b[1]+3*u*t*t*c[1]+t*t*t*d[1]]});
const seg=(a,b,st=6)=>{const n=Math.max(2,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/st));return Array.from({length:n+1},(_,i)=>[a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n])};
let DGEO=null;
function depGeo(){if(DGEO)return DGEO;const ux=LAD0[0]-LAD1[0],uy=LAD0[1]-LAD1[1],ul=Math.hypot(ux,uy),u=[ux/ul,uy/ul],J=[],xe=[],conn=[];
 DY.forEach((y,i)=>{const jy=i===DY.length-1?LAD1[1]:Math.max(LAD0[1]+4,y-34),j=[lx(jy),jy],x=lx(y)-70;J.push(j);xe.push(x);conn.push(bez([x,y],[x+40,y],[j[0]-u[0]*30,j[1]-u[1]*30],j,14))});
 return DGEO={u,J,xe,conn,lead:bez([DLX,40],[DLX-80,40],[LAD0[0]+u[0]*70,LAD0[1]+u[1]*70],LAD0)}}
function depotTracks(){if(!S.depot||view.R<DEPR.x0||view.L>DEPR.x1+80)return;
 // yard ground + shed floor
 box(DEPR.x0,100,DEPR.x1-DEPR.x0-60,330,10,MIN?'#eef0ee':'rgba(160,150,128,.30)');
 box(SH.x0,SH.y0,SH.x1-SH.x0,SH.y1-SH.y0,2,MIN?'#e4e7e5':'#cfd2cf');
 const g=depGeo(),paths=[g.lead,seg(LAD0,LAD1)];DY.forEach((y,i)=>{paths.push(seg([DX0,y],[g.xe[i],y]));paths.push(g.conn[i])});
 railPaths(paths,DG);
 // pits on pit lines, walkways between shed lines
 for(const i of [2,3]){box(SH.x0+8,DY[i]-4,SH.x1-SH.x0-16,8,1,'#3b4146')}
 for(const y of [(DY[2]+DY[3])/2,(DY[3]+DY[4])/2]){box(SH.x0+6,y-6,SH.x1-SH.x0-12,12,2,MIN?'#f2f4f3':'#e6e7e3');box(SH.x0+6,y-6,SH.x1-SH.x0-12,1.5,0,'#ffd23f');box(SH.x0+6,y+4.5,SH.x1-SH.x0-12,1.5,0,'#ffd23f')}}
{const _tk=track;track=function(y){if(y===10)try{depotTracks()}catch(e){}return _tk(y)}}
function rake(t,x,y,lab,col){const NC=Math.min(6,ncars(t)),w=58;box(x+1,y-7,24,15,4,'rgba(0,0,0,.15)');box(x,y-8,24,16,5,'#c62828');box(x,y-1,24,3,0,'#f5f5f5');
 for(let i=0;i<NC;i++){const cx=x+26+i*(w+2);box(cx,y-8,w,16,3,t.col||'#2e5aa8');box(cx,y-1,w,2.5,0,t.stripe||'#fff');ctx.fillStyle='rgba(20,30,40,.45)';for(let j=0;j<5;j++)ctx.fillRect(cx+5+j*10.5,y-5.5,7,4)}
 const lw=Math.max(72,lab.length*4.2);box(x+28,y-21,lw,10,3,'rgba(19,35,43,.85)');txt(lab,x+28+lw/2,y-13.5,6,col||'#fff','center',700)}
function drawDepot(){if(!S.depot||view.R<DEPR.x0||view.L>DEPR.x1+80)return;const d=DEP();
 // boundary fence
 ctx.strokeStyle='rgba(84,110,122,.55)';ctx.lineWidth=1;ctx.setLineDash([4,3]);ctx.strokeRect(DEPR.x0+4,104,DEPR.x1-DEPR.x0-68,410);ctx.setLineDash([]);
 // buffer stops
 for(const y of DY){box(DX0-8,y-9,8,18,1.5,'#c62828');box(DX0-8,y-2,8,4,0,'#fff')}
 // shunt signal at the ladder entry + point machine at the turnout
 box(DLX-30,62,10,7,1,'#455a64');circ(LAD0[0]+22,LAD0[1]-26,5,'#fafafa');circ(LAD0[0]+22,LAD0[1]-26,2.2,'#e53935');box(LAD0[0]+21,LAD0[1]-21,2,10,0,'#607d8b');
 // rakes
 const {sid}=depPlan();sid.forEach((r,i)=>{if(!r)return;const lab=r.s==='repair'?'🔧 '+r.t.name+' · '+Math.round(100-wear(r.t.k))+'%':r.s==='queued'?r.t.name+' · queued':r.s==='parked'?r.t.name+' · parked':r.t.name+' · night';rake(r.t,DX0+6,DY[i],lab,r.s==='repair'?'#7ef0b0':r.s==='queued'?'#ffd23f':'#fff')});
 // OHE masts along the stabling lines
 if(!MIN)for(const y of [DY[0]-16,DY[1]+16])for(let x=DX0+40;x<lx(y)-30;x+=120){box(x-1.5,y-1.5,3,3,0,'#78909c')}
 // wash plant on line 1
 if(d.wash){const wx=lx(DY[1])-110,wy=DY[1];box(wx,wy-15,4,30,1,'#607d8b');box(wx+26,wy-15,4,30,1,'#607d8b');box(wx,wy-17,30,4,1,'#455a64');if(!MIN){ctx.fillStyle='rgba(100,181,246,.65)';for(let i=0;i<7;i++){const t=(simT*3+i*.37)%1;ctx.fillRect(wx+4+i*3.4,wy-11+t*22,1.5,3)}}txt('WASH',wx+15,wy+22,5.5,'#1565c0','center',700)}
 // shed: long walls, back wall, columns, roof trusses (open top so trains stay visible)
 const {x0,x1,y0,y1}=SH;ctx.globalAlpha=MIN?.12:.16;box(x0,y0,x1-x0,y1-y0,0,'#37474f');ctx.globalAlpha=1;
 ctx.strokeStyle='rgba(55,71,79,.35)';ctx.lineWidth=1;for(let x=x0+32;x<x1;x+=32){ctx.beginPath();ctx.moveTo(x,y0);ctx.lineTo(x,y1);ctx.stroke()}
 box(x0,y0-5,x1-x0,5,1,'#455a64');box(x0,y1,x1-x0,5,1,'#455a64');box(x0-5,y0-5,5,y1-y0+10,1,'#455a64');for(let x=x0;x<=x1;x+=32){box(x-2,y0-6,4,7,1,'#263238');box(x-2,y1-1,4,7,1,'#263238')}
 // overhead crane over the sick line
 const cx=x0+120+Math.sin(simT*.3)*40;box(x0+4,DY[4]-22,x1-x0-8,2,0,'#8d6e63');box(x0+4,DY[4]+20,x1-x0-8,2,0,'#8d6e63');box(cx-6,DY[4]-24,12,48,2,'#ffb300','#c98d00',1);box(cx-4,DY[4]-3,8,6,1,'#37474f');
 // bay labels at the shed mouth
 ['Pit 1','Pit 2','Sick line'].forEach((n,i)=>{const on=i<d.lv,y=DY[DBAY[i]];box(x1+4,y-12,38,9,2,on?'rgba(19,35,43,.85)':'rgba(120,144,156,.8)');txt(n+(on?'':' 🔒'),x1+23,y-5.5,5.5,on?'#ffe082':'#eceff1','center',700)});
 box(x0,y0-22,150,13,3,'#13232b');const tag=(typeof STCODE==='object'&&STCODE[cityName(S.city)])||'';txt('LOCO SHED'+(tag?' · '+tag:''),x0+75,y0-12.5,7,'#ffd23f','center',700);
 // fuel tanks + sand house between the main line and the yard
 if(!MIN){for(let i=0;i<2;i++){box((DEPR.x0+40)+i*40,112,34,20,8,'#cfd8dc','#90a4ae',1);txt('HSD',(DEPR.x0+57)+i*40,125,5.5,'#455a64','center',700)}box((DEPR.x0+130),112,46,22,3,'#bcaaa4','#8d6e63',1);txt('Sand',(DEPR.x0+153),126,5.5,'#4e342e','center',700)}
 // office + stores below the yard
 box((DEPR.x0+20),440,140,60,5,MIN?'#e2e5e3':'#d7ccc8','#8d6e63',1.5);box((DEPR.x0+20),440,140,11,3,MIN?'#cfd5d2':'#a1887f');txt('Depot office',(DEPR.x0+90),448,6.5,'#fff','center',700);for(let i=0;i<5;i++)box((DEPR.x0+30)+i*26,460,15,12,2,'#90caf9');box((DEPR.x0+82),480,18,20,2,'#6d4c41');
 box((DEPR.x0+180),450,90,46,4,MIN?'#e2e5e3':'#cfd8dc','#78909c',1.2);txt('Stores',(DEPR.x0+225),477,6.5,'#455a64','center',700);
 txt('Tap to open the depot',(DEPR.x0+DEPR.x1)/2-30,512,7,'#37474f','center',600)}
{const _od=outsideDecor;outsideDecor=function(){_od();try{drawDepot()}catch(e){}}}
// clear trees from the depot yard once built
function depTrees(){if(!S.depot)return;for(let i=OUT.length-1;i>=0;i--){const [x,y]=OUT[i];if(x>DEPR.x0-20&&x<DEPR.x1&&y>DEPR.y0&&y<DEPR.y1+30)OUT.splice(i,1)}}
// tap
{const _rt=routeTap;routeTap=function(x,y){if(S.depot&&x>DEPR.x0&&x<DEPR.x1-60&&y>DEPR.y0&&y<DEPR.y1){depOpen();return true}return _rt(x,y)}}
// ---- window ----
const DUP=[null,{n:'Bay 2 + pit line',c:40000},{n:'Bay 3 + overhead crane',c:120000}];
function depOpen(){let w=$('depWin');if(!w){w=document.createElement('div');w.id='depWin';w.hidden=true;document.body.appendChild(w);w.addEventListener('pointerdown',depAct)}w.hidden=false;depRender();sfx('click')}
function depRender(){const w=$('depWin');if(!w||w.hidden)return;const d=DEP(),{rows}=depPlan(),st=k=>tStat(k);
 const up=d.lv<3?`<button data-a="lv">${DUP[d.lv].n} · ${fmt(DUP[d.lv].c*cityM())}</button>`:'<span class="dm">All 3 bays built</span>';
 const tr=owned().map(t=>{const wv=Math.round(wear(t.k)),s=st(t.k),r=rows.find(x=>x.t.k===t.k),mvE=ECS.find(e=>e.k===t.k)||ECSQ.find(q=>q.k===t.k),lab=mvE?(mvE.kind==='in'?'🚂 Running to the depot (ECS)':'🚂 Leaving the depot (ECS)'):s==='maint'?(r&&r.s==='repair'?'In bay · repairing':'Queued for a bay'):s==='depot'?'Parked in depot':STAB()[t.k]?'Stabled for the night':'In service';
  return `<tr><td><b>${t.name}</b><small>${lab}</small></td><td><span class="cb"><i style="width:${100-wv}%;background:${wv>70?'#e53935':wv>40?'#ffb300':'#2fa86b'}"></i></span><small>${100-wv}%</small></td><td>`+
   (s!=='maint'?`<button data-a="m" data-k="${t.k}" ${wv<=0?'disabled':''}>Repair</button>`:'')+(s!=='depot'?`<button data-a="p" data-k="${t.k}">Park</button>`:'')+(s!=='run'?`<button data-a="r" data-k="${t.k}">To service</button>`:'')+'</td></tr>'}).join('');
 const h=`<div class="dw"><div class="dh"><b>🛠️ Loco shed · ${d.lv} bay${d.lv>1?'s':''}</b><button data-a="x" aria-label="Close">×</button></div>
 <p class="dm">Parked or repair trains finish their trip, then run empty (ECS) into the depot; trains returned to service run out to the station. Trains in a bay are repaired (${Math.round(3*DREP[d.lv-1])}% per game minute). Extra trains wait for a free bay. Parked trains rest in the sidings and idle trains stable here at night.</p>
 <table>${tr}</table>
 <div class="du">${up}${d.wash?'<span class="dm">✓ Wash plant (mood +)</span>':`<button data-a="w">Wash plant · ${fmt(25000*cityM())}</button>`}
 <label class="dm"><input type="checkbox" data-a="auto" ${d.auto?'checked':''}> Auto-send trains at 70% wear</label><button data-a="go">Show on map</button></div></div>`;
 if(w.dataset.h!==h){w.dataset.h=h;w.innerHTML=h}}
function depAct(e){const b=e.target.closest('[data-a]'),w=$('depWin');if(!b){if(e.target===w){w.hidden=true}return}const a=b.dataset.a,k=b.dataset.k,d=DEP();
 if(a==='auto'){setTimeout(()=>{d.auto=b.checked?1:0;save()},0);return}e.preventDefault();
 if(a==='x'){w.hidden=true;return}
 if(a==='go'){camGo({x:DEPR.x0+20,y:60});w.hidden=true;return}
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

// ---------- real depot movements: empty coaching stock (ECS) ----------
// A status change (window, dashboard, auto-send, repair done) queues a move (ECSQ). 'in': once the train is no longer working a trip,
// the empty rake leaves the station's west end on main B, takes the depot turnout, runs down the ladder into its line (scale 1 → 0.5
// along the lead). 'out': the reverse, ending at the station. Night: at service close running trains stable here (S.stab), and run out
// when service opens. One ECS on the main line at a time; it waits for westbound departures/images/ghosts and the eastbound P1 move,
// and those wait for it (tickTrain wrapper).
const ECS=[],ECSQ=[],SLOT=new Map();let EX0=-120;
const STAB=()=>S.stab||(S.stab={});
const ecsLen=t=>(Math.min(6,ncars(t))+1)*127;
function ecsPath(slot){const g=depGeo(),y=DY[slot],m=seg([EX0,40],[DLX,40],8),lad=seg(LAD0,g.J[slot],6),cn=g.conn[slot].slice().reverse(),sd=seg([g.xe[slot],y],[DX0+10,y],8);
 const pts=m.concat(g.lead.slice(1),lad.slice(1),cn.slice(1),sd.slice(1)),c=[0];for(let i=1;i<pts.length;i++)c.push(c[i-1]+Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]));
 const len=a=>a.reduce((s,p,i)=>i?s+Math.hypot(p[0]-a[i-1][0],p[1]-a[i-1][1]):0,0);const mEnd=len(m),lEnd=mEnd+len(g.lead);return {pts,c,L:c[c.length-1],mEnd,lEnd}}
function ecsAt(P,d){d=Math.max(0,Math.min(P.L,d));let lo=0,hi=P.c.length-1;while(hi-lo>1){const md=(lo+hi)>>1;if(P.c[md]<=d)lo=md;else hi=md}const t=(d-P.c[lo])/((P.c[hi]-P.c[lo])||1),[x0,y0]=P.pts[lo],[x1,y1]=P.pts[hi];return [x0+(x1-x0)*t,y0+(y1-y0)*t,Math.atan2(y1-y0,x1-x0)]}
const ecsSc=(P,dIn)=>dIn<=P.mEnd?1:dIn>=P.lEnd?.5:1-.5*(dIn-P.mEnd)/(P.lEnd-P.mEnd);
const dIn=(e,d)=>e.kind==='in'?d:e.P.L-d;
function ecsOnMain(e){const L=ecsLen(e.t);if(e.kind==='in')return e.s>0&&e.s-L<e.P.lEnd;const f=e.P.L-e.s;return f<e.P.lEnd&&e.s-L<e.P.L&&e.go2}
const anyOnMain=()=>ECS.some(ecsOnMain);
function westBusy(a,b){return TR.some(U=>opened(U)&&U.ty&&U.dir<0&&!U.frt&&U.st==='out'&&U.x<b&&U.x+tlen(U.ty)>a)||DEPG.some(g=>g.dir<0&&g.x<b&&g.x+tlen(g.ty)>a)}
const p1Busy=()=>TA.p1e&&((TA.st==='in'&&TA.ty&&TA.x+tlen(TA.ty)>P1W[0]-5&&TA.x<IL-220)||(TA.st==='away'&&TA.gx!=null));
function freeSlot(maint){const {sid}=depPlan(),used=new Set(ECS.filter(e=>e.kind==='in').map(e=>e.slot));const ok=j=>!sid[j]&&!used.has(j);
 const d=DEP(),bays=DBAY.slice(0,d.lv);return (maint?bays.concat([0,1,4,3,2]):[0,1,4,3,2]).find(ok)}
function ecsQueue(k,kind,why){if(!S.depot||ECSQ.some(q=>q.k===k&&q.kind===kind)||ECS.some(e=>e.k===k&&e.kind===kind))return;
 // a later booked trip of a train going to the depot is dropped (it will be rebooked with another train)
 if(kind==='in')for(const T of TR)if(T.st==='away'&&T.nx&&T.nx.k===k&&T.gx==null){T.nx=null;T.sched=null}
 ECSQ.push({k,kind,why})}
function ecsSpawn(){for(let i=0;i<ECSQ.length;i++){const q=ECSQ[i],t=allTrains().find(x=>x.k===q.k);if(!t){ECSQ.splice(i--,1);continue}
  if(anyOnMain()||ECS.length>=3)return;
  if(q.kind==='in'){if(TR.some(T=>opened(T)&&T.st!=='away'&&T.ty&&T.ty.k===q.k)||TR.some(T=>T.st==='away'&&T.gx!=null&&T.nx&&T.nx.k===q.k))continue;
   if(westBusy(DLX-200,EX0+80)||p1Busy())return;const slot=freeSlot(tStat(q.k)==='maint');if(slot==null)continue;
   ECS.push({k:q.k,t,kind:'in',why:q.why,slot,P:ecsPath(slot),s:0});ECSQ.splice(i,1);toast('🚂 ECS: '+t.name+' running empty to the depot');return}
  else{const {sid}=depPlan(),slot=sid.findIndex(r=>r&&r.t.k===q.k);const sl=slot>=0?slot:(SLOT.has(q.k)?SLOT.get(q.k):0);
   ECS.push({k:q.k,t,kind:'out',why:q.why,slot:sl,P:ecsPath(sl),s:0});ECSQ.splice(i,1);SLOT.delete(q.k);toast('🚂 ECS: '+t.name+' leaving the depot');return}}}
function ecsTick(dt){if(!S.depot){ECS.length=0;ECSQ.length=0;return}ecsSpawn();
 for(let i=ECS.length-1;i>=0;i--){const e=ECS[i],L=ecsLen(e.t);
  if(e.kind==='out'&&!e.go2&&e.s>=e.P.L-e.P.lEnd-6){if(ECS.some(o=>o!==e&&ecsOnMain(o))||westBusy(DLX-120,EX0+140)||p1Busy())continue;e.go2=1}
  const sc=ecsSc(e.P,dIn(e,e.s)),v=sc>.8?280:130;e.s+=v*dt;
  if(e.kind==='in'&&e.s>=e.P.L){ECS.splice(i,1);SLOT.set(e.k,e.slot);if(e.why==='night')STAB()[e.k]=1;if(e.why==='back')ecsQueue(e.k,'out','svc');sfx('hiss',300)}
  else if(e.kind==='out'&&e.s-L>=e.P.L){ECS.splice(i,1);delete STAB()[e.k];toast('🚂 '+e.t.name+' is at the station, ready for service')}}}
function ecsDraw(){for(const e of ECS){const L=ecsLen(e.t);let d=Math.min(e.s,e.P.L);const n=Math.min(6,ncars(e.t))+1;let first=null;
  for(let u=0;u<n;u++){const di=dIn(e,d),sc=ecsSc(e.P,di),len=127*sc,mid=d-len/2;d-=len;if(mid<0||mid>e.P.L)continue;const [x,y,a]=ecsAt(e.P,e.kind==='in'?mid:e.P.L-mid);
   ctx.save();ctx.translate(x,y);ctx.rotate(e.kind==='in'?a:a+Math.PI);ctx.scale(sc,sc);const w=123,h=40;
   if(u===0){box(-w/2,-h/2,w,h,10,'#c62828');box(-w/2,4,w,6,0,'#f5f5f5');box(w/2-20,-h/2+6,16,22,4,'#1f2d35');first=[x,y]}
   else{box(-w/2,-h/2,w,h,7,e.t.col||'#2e5aa8');box(-w/2,4,w,5,0,e.t.stripe||'#fff');ctx.fillStyle='rgba(20,30,40,.45)';for(let j=0;j<7;j++)ctx.fillRect(-w/2+8+j*16,-h/2+7,11,12)}
   ctx.restore()}
  if(first){box(first[0]-34,first[1]-34,68,12,3,'rgba(19,35,43,.88)');txt('ECS · '+e.t.name,first[0],first[1]-25.5,6.5,'#ffd23f','center',700)}}}
// status watcher: any change (window, dashboard, auto-send, repair done) queues the matching move; service open/close = night stabling
const LASTST=new Map();let ecsOpen=null;
function ecsWatch(){if(!S.depot)return;for(const t of owned()){const st=tStat(t.k),was=LASTST.get(t.k);LASTST.set(t.k,st);if(was==null||was===st)continue;
  if(was==='run'&&st!=='run'){ECSQ.splice(0,ECSQ.length,...ECSQ.filter(q=>!(q.k===t.k&&q.kind==='out')));if(STAB()[t.k])delete STAB()[t.k];else ecsQueue(t.k,'in',st)}
  else if(was!=='run'&&st==='run'){ECSQ.splice(0,ECSQ.length,...ECSQ.filter(q=>!(q.k===t.k&&q.kind==='in')));const mv=ECS.find(e=>e.k===t.k&&e.kind==='in');if(mv){mv.why=svcOpen()?'back':'night'}else if(!STAB()[t.k]||svcOpen())ecsQueue(t.k,'out','svc')}}
 const op=svcOpen();if(ecsOpen==null){ecsOpen=op;return}if(op===ecsOpen)return;ecsOpen=op;
 if(!op){for(const t of owned())if(tStat(t.k)==='run'&&!STAB()[t.k])ecsQueue(t.k,'in','night')}
 else{for(const k in STAB())if(tStat(k)==='run')ecsQueue(k,'out','night')}}
{const _lt2=lineTick;lineTick=function(dt){_lt2(dt);try{ecsWatch();ecsTick(dt)}catch(e){}}}
{const _df2=drawFreight;drawFreight=function(T){_df2(T);if(T===TA)try{ecsDraw()}catch(e){}}}
{const _tx2=tickTrain;tickTrain=function(T,dt){const px=T.x;_tx2(T,dt);if(!ECS.length)return;
 const hold=(T.dir<0&&T!==TA||T===TA&&!T.p1e)&&T.st==='out'&&T.x<IL+40&&T.x>IL-30&&anyOnMain()||T===TA&&T.p1e&&T.st==='in'&&T.ty&&T.x+tlen(T.ty)<=P1W[0]+8&&anyOnMain();
 if(hold){T.x=px;if(T.v)T.v=Math.min(T.v,10)}}}
