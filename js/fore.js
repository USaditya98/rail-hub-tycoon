// ---------- station forecourt: buildable areas left and right of the hall ----------
// S.fore[k] = level. Each earns income every game minute; auto stand and bus stop also bring more riders.
const FXL=-190,FXR=590;
const FORE=[
 {k:'auto',name:'Auto-rickshaw stand',x:-186,y:232,w:172,h:122,unlock:800,inc:4,rid:.08,d:'Autos drop passengers at the door: more riders and a stand fee.'},
 {k:'bus',name:'Bus stop',x:-186,y:372,w:172,h:118,unlock:6000,inc:10,rid:.12,d:'City buses bring commuters: lots more riders.'},
 {k:'park',name:'Parking lot',x:-186,y:508,w:172,h:172,unlock:25000,inc:90,d:'Parking fees from cars and two-wheelers.'},
 {k:'food',name:'Food plaza',x:414,y:232,w:172,h:150,unlock:3000,inc:14,d:'Dosa, chaat and chai stalls outside the station.'},
 {k:'cloak',name:'Cloak room',x:414,y:400,w:172,h:110,unlock:15000,inc:45,d:'Left-luggage counter: travellers pay to store bags.'},
 {k:'ads',name:'Ad hoardings',x:414,y:528,w:172,h:152,unlock:80000,inc:260,d:'Advertisers pay to put up hoardings.'}];
const FL=k=>(S.fore||{})[k]||0;
const foreV=(o,l)=>o.inc*1.15**(l-1)*ms(l)*cityM()*lvM();
const foreCost=(o,l)=>Math.round(o.unlock*.4*1.19**(l-1));
const foreRid=()=>1+Math.min(.6,FORE.reduce((a,o)=>a+(o.rid&&FL(o.k)?o.rid+.01*(FL(o.k)-1):0),0));
let foreAcc=0;
function foreTick(dt){foreAcc+=dt;if(foreAcc<1)return;foreAcc-=1;for(const o of FORE){const l=FL(o.k);if(l)earn(foreV(o,l),o.x+o.w/2,o.y+40,'#8ff0c8')}}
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
 if(!l){box(o.x,o.y,o.w,o.h,8,'rgba(255,255,255,.45)','rgba(255,255,255,.8)',2);txt(o.name,o.x+10,o.y+16,10,'#55707a');lock(cx,cy-12);const can=S.coins>=o.unlock,pw=84,py=cy+8;box(cx-pw/2,py,pw,22,7,can?'#2f80ed':'#9fb2c2');if(can)box(cx-pw/2,py+19,pw,3,1.5,'#1d5fbf');coin(cx-pw/2+13,py+11,6);txt(fmt(o.unlock),cx+7,py+15.5,12.5,'#fff','center',700);continue}
 const t=simT;
 if(o.k==='auto'){box(o.x,o.y,o.w,o.h,8,'#5b6670');ctx.fillStyle='rgba(255,255,255,.5)';for(let i=1;i<5;i++)ctx.fillRect(o.x+i*o.w/5,o.y+28,1.5,62);const n=Math.min(8,2+Math.floor(l/2));for(let i=0;i<n;i++)auto(o.x+o.w/10+(i%4)*o.w/5+o.w/10-17+17,o.y+46+Math.floor(i/4)*30,AC[i%4]);
  ctx.fillStyle='#ffd23f';ctx.fillRect(o.x+6,o.y+o.h-24,o.w-12,1.5);const ax=o.x+10+((t*28)%(o.w-20));auto(ax,o.y+o.h-12);fp(o.x+o.w-14,o.y+40,'#e17055');fp(o.x+o.w-14,o.y+52,'#0984e3')}
 else if(o.k==='bus'){box(o.x,o.y,o.w,o.h,8,'#7f8c8d');box(o.x,o.y+58,o.w,40,0,'#4b555e');ctx.fillStyle='#f5f6fa';for(let x=o.x+8;x<o.x+o.w-8;x+=18)ctx.fillRect(x,o.y+77,9,2);box(o.x+18,o.y+28,92,20,4,'#2f80ed');box(o.x+22,o.y+40,84,5,2,'#8a6a4a');
  const wn=Math.min(9,2+l);for(let i=0;i<wn;i++)fp(o.x+26+i*9,o.y+52,CC[i%8]);const p=(t%40)/40;if(p<.75){const bx=p<.25?o.x-60+(p/.25)*(o.w/2+30):p<.55?cx-30:cx-30+((p-.55)/.2)*(o.w/2+90);ctx.save();ctx.beginPath();ctx.rect(o.x,o.y,o.w,o.h);ctx.clip();box(bx,o.y+64,64,26,5,'#d63031');for(let i=0;i<5;i++)box(bx+5+i*11.5,o.y+68,8,8,2,'#cfeefc');box(bx+52,o.y+80,8,6,2,'#ffd23f');ctx.restore()}}
 else if(o.k==='park'){box(o.x,o.y,o.w,o.h,8,'#5b6670');ctx.fillStyle='rgba(255,255,255,.7)';for(const ry of [o.y+30,o.y+104])for(let i=0;i<=5;i++)ctx.fillRect(o.x+8+i*31,ry,1.5,40);const n=Math.min(10,3+l);for(let i=0;i<n;i++){const r=Math.floor(i/5),c=i%5;car(o.x+24+c*31,(r?o.y+124:o.y+50),CC[(i*3+1)%8])}
  box(o.x+o.w-30,o.y+82,24,16,3,'#2f80ed');txt('P',o.x+o.w-18,o.y+94,11,'#fff','center',700);ctx.fillStyle=Math.sin(t*.8)>0?'#e74c3c':'#ecf0f1';ctx.fillRect(o.x+8,o.y+89,o.w-44,2.5)}
 else if(o.k==='food'){box(o.x,o.y,o.w,o.h,8,'#f1e4cc');const st=[['Dosa','#e17055'],['Chaat','#00b894'],['Chai','#fdcb6e']];st.forEach(([n,c],i)=>{const sx=o.x+10+i*54;for(let j=0;j<5;j++)box(sx+j*10,o.y+26,10,10,0,j%2?'#fff':c);box(sx,o.y+36,48,14,2,'#8a6a4a');txt(n,sx+24,o.y+46,7.5,'#fff','center',700)});
  const nt=Math.min(6,2+Math.floor(l/2));for(let i=0;i<nt;i++){const tx=o.x+28+(i%3)*58,ty=o.y+80+Math.floor(i/3)*42;circ(tx,ty,9,'#fff');circ(tx,ty,9.5,'rgba(0,0,0,.08)');circ(tx,ty,8,'#ffffff');fp(tx-13,ty,CC[i%8]);fp(tx+13,ty,CC[(i+3)%8]);circ(tx,ty,2,'#c0392b')}}
 else if(o.k==='cloak'){box(o.x,o.y,o.w,o.h,8,'#d9c7a8');box(o.x,o.y,o.w,24,8,'#a1887f');box(o.x+12,o.y+34,o.w-24,8,2,'#6d4c41');box(o.x+12,o.y+60,o.w-24,8,2,'#6d4c41');const n=Math.min(16,4+l);for(let i=0;i<n;i++)box(o.x+16+(i%8)*18,o.y+(i<8?26:52),12,9,2,CC[(i*5)%8]);box(cx-24,o.y+80,48,14,3,'#13232b');txt('Cloak room',cx,o.y+90,7,'#ffd23f','center',700);fp(cx+34,o.y+96,'#6c5ce7')}
 else if(o.k==='ads'){box(o.x,o.y,o.w,o.h,8,TH.ground);const ads=[['₹99 SALE','#e84393'],['CHAI','#e17055'],['5G','#0984e3'],['YATRA','#00b894']],n=Math.min(4,1+Math.floor(l/4));for(let i=0;i<Math.max(2,n);i++){const bx=o.x+10+(i%2)*80,by=o.y+30+Math.floor(i/2)*60,[w,c]=ads[(i+Math.floor(t/20))%4],on=i<n;
  box(bx+30,by+38,4,10,1,'#5d6b73');box(bx,by,72,40,3,on?c:'#cfd8dc','#2d3436',2);if(on){circ(bx+16,by+20,9,'rgba(255,255,255,.35)');txt(w,bx+44,by+24,9,'#fff','center',700)}else txt('To let',bx+36,by+24,8,'#78909c','center')}}
 foreLabel(o,l)}}
