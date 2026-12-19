// ---------- station detail (reference layout step 1): canopies, footbridges, platform kit, catenary, crossovers ----------
// Islands: island 1 y 70..140 (tracks B above, A below), island 2 y -120..-50 (tracks D above, C below).
const FBW=16;
function FB(){const out=[];for(const c of [[92,70,114,148],[308,330,286,252]]){const x=c.find(x=>LAY.e.every(e=>Math.abs(e-x)>36));if(x!=null)out.push(x)}return out}
function canopy(y0,y1){const xs=[110,290];box(xs[0],y0,xs[1]-xs[0],y1-y0,4,'rgba(60,85,96,.16)','rgba(40,60,70,.35)',1);ctx.fillStyle='rgba(40,60,70,.18)';ctx.fillRect(xs[0],(y0+y1)/2-1,xs[1]-xs[0],2);for(let x=xs[0]+18;x<xs[1];x+=18)ctx.fillRect(x,y0,1,y1-y0)}
const kitSpot=(cands,y,avoid)=>cands.find(x=>LAY.e.every(e=>Math.abs(e-x)>32)&&FB().every(b=>Math.abs(b-x)>22)&&avoid.every(a=>Math.abs(a-x)>26));
function vending(x,y){box(x-5,y-7,10,13,2,'#c62828','#7f1d1d',1);box(x-3.5,y-5,7,5,1,'#cfeefc');circ(x+2.5,y+3,1.1,'#ffd23f')}
function booth(x,y,lab){box(x-11,y-9,22,17,3,'#e9dcc4','#8d6e63',1.2);box(x-12,y-11,24,5,2,'#1f6f78');box(x-3,y+2,6,6,1,'#5d4037');txt(lab,x,y-0.5,4.8,'#13232b','center',700)}
function platKit(isl){const yA=isl===1?96:-94,yB=isl===1?120:-70,boards=isl===1?[140,260]:[];const v=kitSpot([176,224,124,276,160,240],yA,boards);if(v!=null)vending(v,yA);const b=kitSpot([236,164,276,124,200],yB,boards.concat(v!=null?[v]:[]));if(b!=null)booth(b,yB,isl===1?'ENQUIRY':'TTE ROOM')}
function wireFor(y){const T=y===140?TA:y===10?TB:y===-50?TC:y===-180?TD:null;if(!T||(!opened(T)&&(T===TA||T===TD)))return;const outer=T===TA||T===TD,L=outer?Math.max(view.L,IL):view.L,R=outer?Math.min(view.R,IR):view.R;ctx.strokeStyle='rgba(40,50,58,.3)';ctx.lineWidth=.8;ctx.beginPath();ctx.moveTo(L,y+30);ctx.lineTo(R,y+30);ctx.stroke();for(let x=Math.floor(L/120)*120+60;x<R;x+=120){box(x-2,y+1,4,4,1,'#546e7a');ctx.beginPath();ctx.moveTo(x,y+3);ctx.lineTo(x,y+30);ctx.stroke()}}
const XOL=240;function xover(){if(!S.plat2||!S.plat3)return;for(const x0 of [-160-XOL,W0+160]){const pts=[];for(let i=0;i<=XOL;i+=4){const t=i/XOL;pts.push([x0+i,-20+60*ease(t)])}
 for(const o of [-13,13]){ctx.lineCap='butt';for(const [w,c] of [[3.6,'#4b4f54'],[2,'#c9d0d6'],[.7,'#fff']]){ctx.strokeStyle=MIN?(w>3?'#9aa5a2':'#f0f2f1'):c;ctx.lineWidth=w;ctx.beginPath();pts.forEach(([x,y],k)=>k?ctx.lineTo(x,y+o):ctx.moveTo(x,y+o));ctx.stroke()}}
 if(MIN)continue;ctx.fillStyle='#3a3f44';for(const [fx,fy] of [[x0+XOL*.32,-3],[x0+XOL*.68,23]]){ctx.beginPath();ctx.moveTo(fx-7,fy-1.6);ctx.lineTo(fx+7,fy);ctx.lineTo(fx-7,fy+1.6);ctx.fill()}
 for(const [bx,by] of [[x0+8,-36],[x0+XOL-20,76]])box(bx-6,by-4,12,8,1.5,'#f2c230','#7a5d00',.8)}}
function footbridges(){const xs=FB();if(!xs.length)return;const top=S.plat3?-112:84;
 for(const x of xs){const l=x-FBW/2;box(l+2,top+3,FBW,206-top,3,'rgba(0,0,0,.18)');box(l,top,FBW,206-top,3,'#90a4ae','#455a64',1.4);box(l+3,top+2,FBW-6,202-top,2,'rgba(190,225,240,.85)');ctx.fillStyle='rgba(69,90,100,.45)';for(let y=top+10;y<204;y+=12)ctx.fillRect(l+3,y,FBW-6,1);
  for(const [y0,h] of S.plat3?[[-114,30],[82,30]]:[[82,30]]){const sx=x<200?x+FBW/2+1:x-FBW/2-11;box(sx,y0,10,h,2,'#b0bec5','#607d8b',1);ctx.fillStyle='#78909c';for(let y=y0+3;y<y0+h;y+=3.5)ctx.fillRect(sx+1,y,8,1)}}}
// ---------- step 2: brick facade, storefront awnings, waiting area and toilets ----------
function facade(){const y0=192,y1=214;box(0,y0,400,y1-y0,0,'#a65a3c');ctx.fillStyle='rgba(255,232,205,.35)';for(let y=y0+4;y<y1;y+=4)ctx.fillRect(0,y,400,1);for(let y=y0,r=0;y<y1;y+=4,r++)for(let x=(r%2)*5;x<400;x+=10)ctx.fillRect(x,y,1,4);
 box(0,y0-2,400,3,0,'#7b3f25');box(0,y1-2,400,3,0,'#7b3f25');
 const doors=LAY.e.slice();for(let x=24;x<390;x+=30){if(doors.some(e=>Math.abs(e-x)<30))continue;arch(x,y0+4,9,14,'#cfe6f0','#5d3a24')}
 for(const e of doors)arch(e,y0+2,30,20,'#3b2a2a','#5d3a24');
 ctx.fillStyle='#a65a3c';ctx.fillRect(0,214,5,476);ctx.fillRect(395,214,5,476);ctx.fillStyle='rgba(255,232,205,.3)';for(let y=218;y<690;y+=5){ctx.fillRect(0,y,5,1);ctx.fillRect(395,y,5,1)}}
function arch(cx,y,w,h,fill,frame){const r=w/2;ctx.beginPath();ctx.moveTo(cx-r,y+h);ctx.lineTo(cx-r,y+r);ctx.arc(cx,y+r,r,Math.PI,0);ctx.lineTo(cx+r,y+h);ctx.closePath();ctx.fillStyle=fill;ctx.fill();ctx.strokeStyle=frame;ctx.lineWidth=1.4;ctx.stroke()}
const AWN=['#e53935','#1e88e5','#43a047','#fb8c00','#8e24aa','#00897b','#f4511e','#3949ab'];
function storefront(o){const c=AWN[ROOMS.indexOf(o)%AWN.length]||'#e53935',s=o.side,d=6,n=8;ctx.save();
 if(s==='b'||s==='t'){const L=o.w*.7,x0=o.x+(o.w-L)/2,y=s==='b'?o.y+o.h:o.y-d;for(let i=0;i<n;i++){ctx.fillStyle=i%2?'#fff':c;ctx.fillRect(x0+i*L/n,y,L/n+.5,d)}for(let i=0;i<n;i++)circ(x0+(i+.5)*L/n,s==='b'?y+d:y,L/n/2,i%2?'#fff':c)}
 else{const L=o.h*.6,y0=o.y+(o.h-L)/2,x=s==='r'?o.x+o.w:o.x-d;for(let i=0;i<n;i++){ctx.fillStyle=i%2?'#fff':c;ctx.fillRect(x,y0+i*L/n,d,L/n+.5)}for(let i=0;i<n;i++)circ(s==='r'?x+d:x,y0+(i+.5)*L/n,L/n/2,i%2?'#fff':c)}
 ctx.restore()}
// free floor for the waiting area and toilets, worked out once per layout
let amenK=null,amen=[];
function amenities(){const k=themeIdx();if(amenK===k)return amen;amenK=k;amen=[];const occ=[];const add=(x,y,w,h)=>occ.push([x,y,w,h]);
 for(const o of ROOMS)add(o.x-8,o.y-10,o.w+16,o.h+20);for(const o of LAY.o||[])add(o[1]-6,o[2]-6,o[3]+12,o[4]+12);
 add(LAY.d.x-48,LAY.d.y-28,96,60);const q=LAY.q;for(let i=0;i<q.n;i++)add(q.x+q.dx*i-16,q.y+q.dy*i-16,32,32);add(LAY.g-75,230,150,40);for(const e of LAY.e)add(e-24,212,48,44);
 add(LAY.ent-26,600,52,92);if(LAY.ap)add(LAY.ap[0]-22,LAY.ap[1]-22,44,44);
 const hit=(x,y,w,h)=>occ.some(r=>x<r[0]+r[2]&&x+w>r[0]&&y<r[1]+r[3]&&y+h>r[1]);
 add(LAY.g-60,226,120,Math.max(0,LAY.d.y+40-226));for(const [w,h,kind] of [[31,28,'seats'],[34,30,'wc']]){let got=null;for(let y=LAY.d.y+40;y<=650&&!got;y+=4)for(let x=140;x<=260-w&&!got;x+=4)if(!hit(x,y,w,h))got=[x,y];
  for(let y=240;y<=650&&!got;y+=6)for(let x=10;x<=390-w&&!got;x+=6)if(!hit(x,y,w,h))got=[x,y];if(got){amen.push({kind,x:got[0],y:got[1],w,h});add(got[0]-8,got[1]-8,w+16,h+16)}}
 return amen}
function drawAmenities(){for(const a of amenities()){if(a.kind==='seats'){box(a.x,a.y,a.w,a.h,3,'rgba(0,0,0,.05)');for(let r=0;r<3;r++)for(let c=0;c<4;c++){const x=a.x+2+c*7.2,y=a.y+3+r*9;box(x,y,6,6,1.5,'#1e88e5');box(x,y,6,2,1,'#1565c0')}}
 else{box(a.x,a.y,a.w,a.h,3,'#eceff1','#90a4ae',1.4);ctx.fillStyle='#90a4ae';ctx.fillRect(a.x+a.w/2-.5,a.y+2,1,a.h-10);box(a.x+a.w/2-11,a.y+a.h-4,8,4,0,'#fff');box(a.x+a.w/2+3,a.y+a.h-4,8,4,0,'#fff');box(a.x+a.w/2-9,a.y+5,18,10,2,'#1f6f78');txt('WC',a.x+a.w/2,a.y+12.6,6.5,'#fff','center',700);circ(a.x+8,a.y+a.h/2+2,2.6,'#1e88e5');circ(a.x+a.w-8,a.y+a.h/2+2,2.6,'#ec407a')}}}
// ---------- step 3: plaza (fountain, benches, bike racks), crossings, traffic lights, street lamps ----------
function fountain(x,y){circ(x,y+2,25,'rgba(0,0,0,.08)');circ(x,y,24,'#b0bec5');circ(x,y,20,'#81d4fa');circ(x,y,13,'rgba(255,255,255,.25)');circ(x,y,5,'#90a4ae');
 for(let i=0;i<10;i++){const a=i*Math.PI/5+simT*.4,k=(simT*1.3+i/10)%1,r=4+k*13;ctx.globalAlpha=1-k;circ(x+Math.cos(a)*r,y+Math.sin(a)*r,1.6,'#ffffff');ctx.globalAlpha=1}}
function bike(x,y,c){ctx.strokeStyle='#37474f';ctx.lineWidth=1.2;ctx.beginPath();ctx.arc(x,y-5,3.2,0,7);ctx.stroke();ctx.beginPath();ctx.arc(x,y+5,3.2,0,7);ctx.stroke();ctx.strokeStyle=c;ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(x,y-5);ctx.lineTo(x,y+5);ctx.stroke()}
function outsideDecor(){if(MIN)return;const dl=TH.deco;deco(dl,-40,760,1.1);deco(dl,440,760,1.1);
 fountain(-100,758);bench(-152,724,28);bench(-152,790,28);bench(-76,724,28);bench(-76,790,28);
 box(458,744,86,4,2,'#607d8b');for(let i=0;i<7;i++)bike(464+i*12.5,754,['#e53935','#1e88e5','#43a047','#fb8c00','#8e24aa','#00897b','#fdd835'][i]);bench(466,792,28);bench(510,792,28)}
function zebraV(x0,x1,y0,y1){ctx.fillStyle='rgba(255,255,255,.92)';for(let x=x0;x<x1;x+=7)ctx.fillRect(x,y0,4,y1-y0)}
function zebraH(x0,x1,y0,y1){ctx.fillStyle='rgba(255,255,255,.92)';for(let y=y0;y<y1;y+=6)ctx.fillRect(x0,y,x1-x0,3.5)}
function tlight(x,y,green){box(x-1,y,2,12,1,'#455a64');box(x-3.5,y-12,7,14,2,'#263238');circ(x,y-8,2,green?'#3a1010':'#ff3b30');circ(x,y-3,2,green?'#39d98a':'#103a10')}
function streetDecor(){const EN=LAY.ent,go=(simT%8)<4;
 zebraH(EN-22,EN+22,832,870);tlight(EN-28,822,!go);tlight(EN+28,880,!go);
 if(S.fore&&(FL('auto')||FL('bus')||FL('park')))zebraV(RX-13,RX+13,808,824);if(S.fore&&(FL('food')||FL('cloak')||FL('ads')))zebraV(RX2-13,RX2+13,808,824);
 for(let x=Math.floor(view.L/90)*90+45;x<view.R;x+=90){if(Math.abs(x-EN)<40||Math.abs(x-RX)<24||Math.abs(x-RX2)<24)continue;box(x-1.5,812,3,12,1,'#546e7a');lamp(x,812)}}
