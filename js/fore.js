// ---------- station forecourt: buildable areas left and right of the hall ----------
// S.fore[k] = level. Each earns income every game minute; auto stand and bus stop also bring more riders.
const FXL=-190,FXR=590;
const FORE=[
 {k:'auto',name:'Auto-rickshaw stand',x:-158,y:232,w:144,h:122,unlock:800,inc:4,rid:.08,d:'Autos drop passengers at the door: more riders and a stand fee.'},
 {k:'bus',name:'Bus stop',x:-158,y:372,w:144,h:118,unlock:6000,inc:10,rid:.12,d:'City buses bring commuters: lots more riders.'},
 {k:'park',name:'Parking lot',x:-158,y:508,w:144,h:172,unlock:25000,inc:90,d:'Parking fees from cars and two-wheelers.'},
 {k:'food',name:'Food plaza',x:414,y:232,w:144,h:150,unlock:3000,inc:14,d:'Dosa, chaat and chai stalls outside the station.'},
 {k:'cloak',name:'Cloak room',x:414,y:400,w:144,h:110,unlock:15000,inc:45,d:'Left-luggage counter: travellers pay to store bags.'},
 {k:'ads',name:'Ad hoardings',x:414,y:528,w:144,h:152,unlock:80000,inc:260,d:'Advertisers pay to put up hoardings.'}];
const FL=k=>(S.fore||{})[k]||0;
const foreV=(o,l)=>o.inc*.6*1.15**(l-1)*ms(l)*cityM()*lvM();
const foreCost=(o,l)=>Math.round(o.unlock*.4*1.22**(l-1));
const foreRid=()=>1+Math.min(.6,FORE.reduce((a,o)=>a+(o.rid&&FL(o.k)?o.rid+.01*(FL(o.k)-1):0),0));
let foreAcc=0;
function foreTick(dt){foreAcc+=dt;if(foreAcc<1)return;foreAcc-=1;for(const o of FORE){const l=FL(o.k);if(l)earn(foreV(o,l)*shopSeaM(o.k),o.x+o.w/2,o.y+40,'#8ff0c8')}}
function buyFore(o,n,c){S.fore=S.fore||{};const l=FL(o.k);if(S.coins<c)return;S.coins-=c;if(!l){S.fore[o.k]=1;burst(o.x+o.w/2,o.y+o.h/2);sfx('unlock');toast(o.name+' is open')}else S.fore[o.k]=gainLv(o.name,l,l+n);sig=''}
function foreItems(){return [{sec:'Station forecourt'}].concat(FORE.map(o=>{const l=FL(o.k);if(!l)return {id:'f_'+o.k,n:o.name,lv:'Locked',eff:o.d+'<br>Earns '+fmt(foreV(o,1))+'/min'+(o.rid?' · +'+Math.round(o.rid*100)+'% riders':''),cost:o.unlock,tag:'Build',can:S.coins>=o.unlock,act:()=>buyFore(o,1,o.unlock)};
 const [n,c]=bulk(q=>foreCost(o,q),l,60),mx=l>=60;return {id:'f_'+o.k,n:o.name,lv:mx?'Max':'Lv '+l,eff:fmt(foreV(o,l))+'/min'+(mx?'':' → <em>'+fmt(foreV(o,l+n))+'</em>')+(o.rid?'<br>+'+Math.round((o.rid+.01*(l-1))*100)+'% riders':'')+'<br>Doubles every 10 levels'+(mx?'':msTxt(l)),cost:mx?null:c,tag:n>1?'×'+n:'',can:!mx&&S.coins>=c,mx,act:()=>buyFore(o,n,c)}}))}
const _items0=items;items=function(t){const a=_items0(t);return t==='rooms'?a.concat(foreItems()):a};
const foreAt=(x,y)=>FORE.find(o=>x>=o.x&&x<=o.x+o.w&&y>=o.y&&y<=o.y+o.h);
function foreTap(x,y){const o=foreAt(x,y);if(!o)return false;if(!FL(o.k)&&S.coins>=o.unlock)buyFore(o,1,o.unlock);else openTab('rooms','f_'+o.k);renderPanel();return true}
function foreHit(x,y){const o=foreAt(x,y);if(!o)return null;const l=FL(o.k);return l?[o.name,'Level '+l+' · '+fmt(foreV(o,l))+'/min','Click to upgrade in Shops']:[o.name,'Locked · '+fmt(o.unlock)+' to build','Click to build']}
// drawing
function auto(x,y,c){box(x-10,y-6,20,12,4,'rgba(0,0,0,.15)');box(x-10,y-7,20,12,4,'#1e8f4a');box(x-6,y-6,12,10,3,c||'#ffd23f');circ(x+8,y-1,1.4,'#fff6b0')}
function car(x,y,c){box(x-8,y-13,16,26,4,c);box(x-6,y-8,12,7,2,'rgba(30,45,55,.75)');box(x-6,y+4,12,5,2,'rgba(30,45,55,.6)')}
function foreLabel(o,l){box(o.x+6,o.y+6,o.name.length*5.2+14,15,7.5,'#13232b');txt(o.name,o.x+13,o.y+16.5,8.5,'#fff','left',700);box(o.x+o.w-34,o.y+7,28,13,6.5,TH.wall);txt('Lv '+l,o.x+o.w-20,o.y+16.5,8.5,'#fff','center')}
const fp=(x,y,c)=>person(x,y,c,'#f1c27d');
const AC=['#ffd23f','#ffd23f','#7ed957','#ffd23f'],CC=['#e74c3c','#3498db','#ecf0f1','#2c3e50','#f39c12','#95a5a6','#8e44ad','#16a085'];
function drawFore(){const {L,R}=view;for(const o of FORE){if(o.x+o.w<L-10||o.x>R+10)continue;const l=FL(o.k),cx=o.x+o.w/2,cy=o.y+o.h/2;
 if(!l){box(o.x,o.y,o.w,o.h,6,'rgba(38,52,60,.30)','rgba(125,143,151,.9)',1.2);txt(o.name,o.x+10,o.y+16,10,'#f1f5f7');lock(cx,cy-12);const can=S.coins>=o.unlock,pw=84,py=cy+8;box(cx-pw/2,py,pw,20,4,can?'#1f3540':'#5d6f78','rgba(0,0,0,.25)',1);txt('₹'+fmt(o.unlock),cx,py+14,11,can?'#ffd23f':'#e3eaed','center',700);continue}
 const t=simT;
 if(o.k==='auto'){box(o.x,o.y,o.w,o.h,6,'#5b6670');ctx.fillStyle='#ffd23f';ctx.fillRect(o.x+4,297,o.w-8,2);ctx.fillStyle='rgba(255,255,255,.55)';for(let x=o.x+14;x<o.x+o.w-20;x+=24)ctx.fillRect(x,259,1.5,26);arrow(o.x+o.w-40,272,1);arrow(o.x+40,322,-1);box(o.x+o.w-30,o.y+24,24,14,3,'#ffd23f');txt('Prepaid',o.x+o.w-18,o.y+33.5,5.5,'#13232b','center',700)}
 else if(o.k==='bus'){box(o.x,o.y,o.w,o.h,6,'#5b6670');box(o.x+14,o.y+26,o.w-50,14,4,'#2f80ed');box(o.x+18,o.y+36,o.w-58,4,2,'#8a6a4a');txt('BUS STOP',o.x+o.w-40,o.y+35,6.5,'#fff','right',700);ctx.fillStyle='#ffd23f';for(let x=o.x+34;x<o.x+o.w-30;x+=14)ctx.fillRect(x,o.y+48,8,2);arrow(o.x+o.w-50,430,1);arrow(o.x+50,470,-1);
  const wn=Math.min(8,2+Math.floor(l/2));for(let i=0;i<wn;i++)fp(o.x+22+i*9,o.y+44-((i%2)*3),CC[i%8])}
 else if(o.k==='park'){box(o.x,o.y,o.w,o.h,6,'#5b6670');ctx.fillStyle='rgba(255,255,255,.75)';for(const [y0,h] of [[540,32],[616,32]])for(let i=0;i<=5;i++)ctx.fillRect(PBX0-13+i*26,y0,1.5,h);ctx.fillRect(PBX0-13,572,130,1.5);ctx.fillRect(PBX0-13,616,130,1.5);for(let i=0;i<2;i++){box(PBX0-11+i*26,617.5,23,29,0,'rgba(30,136,229,.55)');txt('♿',PBX0-.5+i*26,640,10,'#fff','center',700)}
  box(o.x+4,604,18,14,3,'#2f80ed');txt('P',o.x+13,614.5,9,'#fff','center',700);const open=VEH.some(v=>Math.hypot(v.x-(o.x+2),v.y-594)<26);ctx.save();ctx.translate(o.x+12,584);ctx.rotate(open?-1.35:0);ctx.fillStyle='#e74c3c';ctx.fillRect(0,-1.5,26,3);ctx.fillStyle='#fff';ctx.fillRect(6,-1.5,5,3);ctx.fillRect(17,-1.5,5,3);ctx.restore()}
 else if(o.k==='food'){box(o.x,o.y,o.w,o.h,6,'#f1e4cc');FST.forEach(([n,c],i)=>{const sx=o.x+8+i*45;fp(sx+20,o.y+26,'#ffffff');for(let j=0;j<4;j++)box(sx+j*10,o.y+30,10,8,0,j%2?'#fff':c);box(sx,o.y+38,40,13,2,'#8a6a4a');txt(n,sx+20,o.y+47.5,7,'#fff','center',700)});
  for(const t of ftables(l)){circ(t[0],t[1],9.5,'rgba(0,0,0,.08)');circ(t[0],t[1],8.5,'#ffffff');circ(t[0],t[1],2,'#c0392b')}}
 else if(o.k==='cloak'){box(o.x,o.y,o.w,o.h,8,'#d9c7a8');box(o.x,o.y,o.w,24,8,'#a1887f');box(o.x+12,o.y+34,o.w-24,8,2,'#6d4c41');box(o.x+12,o.y+60,o.w-24,8,2,'#6d4c41');const n=Math.min(14,4+l);for(let i=0;i<n;i++)box(o.x+16+(i%7)*17,o.y+(i<7?26:52),12,9,2,CC[(i*5)%8]);box(cx-24,o.y+80,48,14,3,'#13232b');txt('Cloak room',cx,o.y+90,7,'#ffd23f','center',700);fp(cx+34,o.y+96,'#6c5ce7')}
 else if(o.k==='ads'){box(o.x,o.y,o.w,o.h,8,TH.ground);const ads=[['₹99 SALE','#e84393'],['CHAI','#e17055'],['5G','#0984e3'],['YATRA','#00b894']],n=Math.min(4,1+Math.floor(l/4));for(let i=0;i<Math.max(2,n);i++){const bx=o.x+8+(i%2)*68,by=o.y+30+Math.floor(i/2)*60,[w,c]=ads[(i+adShift)%4],on=i<n;
  box(bx+28,by+38,4,10,1,'#5d6b73');box(bx,by,60,40,3,on?c:'#cfd8dc','#2d3436',2);if(on){circ(bx+13,by+20,8,'rgba(255,255,255,.35)');txt(w,bx+38,by+24,8.5,'#fff','center',700)}else txt('To let',bx+30,by+24,8,'#78909c','center')}}
 foreLabel(o,l)}}
// ---------- moving traffic: autos, buses, cars and their passengers ----------
// Left-hand traffic. Service road at x RX; street lanes y 864 (eastbound) and 842 (westbound).
const RX=-173,NBL=RX-6,SBL=RX+6,EB=864,WB=842,OFF=-1560,PBX0=-140;
const VEH=[],WALK=[];let vT={auto:1,bus:2,car:1};
const PBAY=[];for(let i=0;i<5;i++){PBAY.push({x:PBX0+i*26,y:556,ay:594});PBAY.push({x:PBX0+i*26,y:632,ay:594})}
const ASLOT=[-48,-72,-96,-120,-144];
function arrow(x,y,d){ctx.fillStyle='rgba(255,255,255,.6)';ctx.beginPath();ctx.moveTo(x+8*d,y);ctx.lineTo(x-4*d,y-5);ctx.lineTo(x-4*d,y+5);ctx.fill()}
const inPath=y=>[[OFF,EB],[NBL,EB],[NBL,y]],outPath=y=>[[SBL,y],[SBL,WB],[OFF,WB]];
const ENT=()=>[LAY.ent+(Math.random()*20-10),700];
function walkTo(x,y,toStation,c,done){const e=ENT(),p=[[x,y],[-6,y],[-6,714],[e[0],714],e];if(!toStation)p.reverse();const s=p.shift();WALK.push({x:s[0],y:s[1],path:p,c:c||pick(CC),done,sp:26+Math.random()*8})}
function spawnVeh(){const now=simT;
 if(FL('auto')&&now>vT.auto){vT.auto=now+Math.max(1.5,7-FL('auto')*.25)*(.6+Math.random()*.8)/period(NOW()).dm**.5;const used=VEH.filter(v=>v.k==='auto'&&v.slot!=null).map(v=>v.slot),sl=ASLOT.find(x=>!used.includes(x));
  if(sl!=null)VEH.push({k:'auto',x:OFF,y:EB,a:0,sp:70,slot:sl,path:inPath(272).concat([[sl,272]]),st:'in',c:pick(AC)})}
 if(FL('bus')&&now>vT.bus&&!VEH.some(v=>v.k==='bus')){vT.bus=now+Math.max(8,22-FL('bus')*.6);VEH.push({k:'bus',x:OFF,y:EB,a:0,sp:50,path:inPath(430).concat([[-82,430]]),st:'in'})}
 if(FL('park')&&now>vT.car){vT.car=now+Math.max(2,9-FL('park')*.3)*(.6+Math.random()*.8);const cap=Math.min(10,4+Math.floor(FL('park')/2)),used=VEH.filter(v=>v.bay).map(v=>v.bay),b=PBAY.slice(0,cap).find(b=>!used.includes(b));
  if(b)VEH.push({k:'car',x:OFF,y:EB,a:0,sp:80,bay:b,path:inPath(594).concat([[b.x,594],[b.x,b.y]]),st:'in',c:pick(CC)})}}
function stepTo(o,dt){if(!o.path.length)return true;const [tx,ty]=o.path[0],dx=tx-o.x,dy=ty-o.y,d=Math.hypot(dx,dy),st=o.sp*dt;
 if(d>.01&&o.a!=null){let ta=Math.atan2(dy,dx)+(o.rev?Math.PI:0),da=((ta-o.a+Math.PI*3)%(Math.PI*2))-Math.PI;o.a+=da*Math.min(1,dt*10)}
 if(d<=st){o.x=tx;o.y=ty;o.path.shift();return !o.path.length}o.x+=dx/d*st;o.y+=dy/d*st;return false}
function trafficTick(dt){if(!S.fore)return;spawnVeh();rightTick(dt);
 for(let i=VEH.length-1;i>=0;i--){const v=VEH[i];
  if(v.st==='in'){if(stepTo(v,dt)){v.st='wait';
    if(v.k==='van'){v.t=3;vanArrive(v)}
    else if(v.k==='auto'){v.t=3+Math.random()*4;walkTo(v.x,v.y+10,true);walkTo(v.x,v.y+10,false,null,()=>{v.t=Math.min(v.t,.3)})}
    else if(v.k==='bus'){v.t=4;const n=3+Math.floor(Math.random()*4);for(let k=0;k<n;k++)setTimeout(()=>walkTo(v.x+20-k*8,v.y-14,true),k*250)}
    else{v.t=20+Math.random()*60;walkTo(v.x+10,v.y,true)}}}
  else if(v.st==='wait'){v.t-=dt;if(v.t<=0){
    if(v.k==='van'){v.st='out';v.rev=0;v.path=[[RX2+6,v.y],[RX2+6,EB],[1960,EB]]}
    else if(v.k==='auto'){v.st='out';v.slot=null;v.path=[[-24,272],[-24,322]].concat(outPath(322))}
    else if(v.k==='bus'){v.st='out';v.path=[[-28,430],[-28,470]].concat(outPath(470))}
    else{v.st='back';v.t=1e9;walkTo(v.x+10,v.y,false,null,()=>{v.st='out';v.rev=1;v.path=[[v.bay.x,594]];v.bay=null;v.unrev=1})}}}
  else if(v.st==='out'){if(stepTo(v,dt)){if(v.unrev){v.unrev=0;v.rev=0;v.path=outPath(594)}else VEH.splice(i,1)}}}
 for(let i=WALK.length-1;i>=0;i--){const w=WALK[i];if(stepTo(w,dt)){WALK.splice(i,1);if(w.done)w.done()}}
 if(WALK.length>60)WALK.splice(0,WALK.length-60)}
function drawVeh(v){ctx.save();ctx.translate(v.x,v.y);ctx.rotate(v.a);if(typeof spVeh==='function'&&spVeh(v)){ctx.restore();return}
 if(v.k==='auto'){box(-10,-6,20,12,4,'rgba(0,0,0,.18)');box(-10,-7,20,13,4,'#1e8f4a');box(-8,-6,13,11,3,v.c);box(4,-5,4,10,1.5,'rgba(30,45,55,.7)');circ(9.5,0,1.3,'#fff6b0')}
 else if(v.k==='bus'){box(-29,-8,58,18,4,'rgba(0,0,0,.18)');box(-29,-9,58,18,4,'#d63031');box(-26,-6,48,12,3,'#e8564a');for(let k=0;k<5;k++)box(-24+k*9.5,-8.5,6,2,1,'#cfeefc'),box(-24+k*9.5,6.5,6,2,1,'#cfeefc');box(23,-7,5,14,1.5,'#cfeefc')}
 else if(v.k==='van'){box(-14,-7,28,15,3,'rgba(0,0,0,.18)');box(-14,-7.5,28,15,3,'#f5f6fa');box(-14,-7.5,18,15,2,'#3498db');box(6,-6,6,12,2,'rgba(30,45,55,.75)');txt(v.job==='ads'?'ADS':'FOOD',-5,3,5.5,'#fff','center',700)}
 else{box(-12,-6,24,13,4,'rgba(0,0,0,.18)');box(-12,-6.5,24,13,4,v.c);box(2,-5,5,10,2,'rgba(30,45,55,.75)');box(-9,-5,4,10,2,'rgba(30,45,55,.6)');if(v.st==='out'&&!v.rev){circ(12,-4,1.2,'#fff6b0');circ(12,4,1.2,'#fff6b0')}}
 ctx.restore()}
function drawTraffic(){if(!S.fore)return;const lt=FL('auto')||FL('bus')||FL('park'),rt=FL('food')||FL('cloak')||FL('ads');if(rt){box(RX2-13,226,26,604,0,'#4b555e');ctx.fillStyle='#f5f6fa';for(let y=232;y<826;y+=18)ctx.fillRect(RX2-.75,y,1.5,9);box(400,226,14,470,0,'#d8cfc0');ctx.fillStyle='rgba(0,0,0,.08)';for(let y=232;y<696;y+=12)ctx.fillRect(400,y,14,1);box(LAY.ent,706,414-LAY.ent,16,0,'#d8cfc0')}
 for(const z of SIT)fp(z.x,z.y,z.c);if(!lt){for(const v of VEH)drawVeh(v);{PMV=true;for(const w of WALK){PDIR=pdirTrack(w);person(w.x,w.y,w.c,'#f1c27d',w.bag)}PMV=false;PDIR=0};return}
 box(RX-13,226,26,604,0,roadFill('#4b555e'));ctx.fillStyle='#f5f6fa';for(let y=232;y<826;y+=18)ctx.fillRect(RX-.75,y,1.5,9);box(-14,226,14,470,0,'#d8cfc0');ctx.fillStyle='rgba(0,0,0,.08)';for(let y=232;y<696;y+=12)ctx.fillRect(-14,y,14,1);box(-14,706,LAY.ent+24,16,0,'#d8cfc0');
 for(const v of VEH)drawVeh(v);{PMV=true;for(const w of WALK){PDIR=pdirTrack(w);person(w.x,w.y,w.c,'#f1c27d',w.bag)}PMV=false;PDIR=0}}
// right side: food plaza customers, cloak room travellers, delivery and poster vans
const RX2=573,FST=[['Dosa','#e17055'],['Chaat','#00b894'],['Chai','#fdcb6e']],SIT=[];let adShift=0,rT={food:1,cloak:2,van:6};
const FO=k=>FORE.find(o=>o.k===k);
function ftables(l){const o=FO('food'),n=Math.min(6,2+Math.floor(l/2)),r=[];for(let i=0;i<n;i++)r.push([o.x+26+(i%3)*46,o.y+80+Math.floor(i/3)*40]);return r}
function walkR(x,y,toStation,c,done,bag){const e=ENT(),p=[[x,y],[407,y],[407,714],[e[0],714],e];if(!toStation)p.reverse();const st=p.shift();WALK.push({x:st[0],y:st[1],path:p,c:c||pick(CC),done,bag,sp:24+Math.random()*8})}
function rightTick(dt){const now=simT;for(let i=SIT.length-1;i>=0;i--){const z=SIT[i];z.t-=dt;if(z.t<=0){SIT.splice(i,1);walkR(z.x,z.y,true,z.c)}}
 const fl=FL('food');if(fl&&now>rT.food){rT.food=now+Math.max(.8,4-fl*.12)*(.5+Math.random());const seats=[];for(const t of ftables(fl))seats.push([t[0]-13,t[1]],[t[0]+13,t[1]]);const used=SIT.map(z=>z.x+','+z.y).concat(WALK.filter(w=>w.seat).map(w=>w.seat)),fr=seats.filter(p=>!used.includes(p[0]+','+p[1]));
  if(fr.length){const p=pick(fr),c=pick(CC),key=p[0]+','+p[1];walkR(p[0],p[1],false,c,()=>SIT.push({x:p[0],y:p[1],c,t:4+Math.random()*8}));WALK[WALK.length-1].seat=key}}
 const cl=FL('cloak');if(cl&&now>rT.cloak){rT.cloak=now+Math.max(1.5,6-cl*.2)*(.5+Math.random());const o=FO('cloak'),c=pick(CC),x=o.x+o.w/2-20+Math.random()*16,y=o.y+o.h-8;walkR(x,y,false,c,()=>walkR(x,y,true,c,null,Math.random()<.3),true)}
 if((fl||FL('ads'))&&now>rT.van&&!VEH.some(v=>v.k==='van')){rT.van=now+Math.max(10,25-(fl+FL('ads'))*.4);const job=FL('ads')&&(!fl||Math.random()<.35)?'ads':'food',o=FO(job),y=job==='food'?o.y+64:o.y+o.h/2;
  VEH.push({k:'van',job,x:1960,y:WB,a:Math.PI,sp:60,path:[[RX2-6,WB],[RX2-6,y],[o.x+o.w-16,y]],st:'in'})}}
function vanArrive(v){const o=FO(v.job);if(v.job==='food'){FST.forEach((x,i)=>{const sx=o.x+28+i*45;WALK.push({x:v.x,y:v.y,path:[[sx,o.y+58],[v.x-4,v.y]],c:'#8a6a4a',bag:true,sp:22})});v.t=4}
 else{const w={x:v.x,y:v.y,path:[[o.x+40,o.y+78],[v.x-4,v.y]],c:'#f39c12',sp:22};WALK.push(w);setTimeout(()=>{adShift++},1600);v.t=4}}
