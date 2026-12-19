// ---------- station detail (reference layout step 1): canopies, footbridges, platform kit, catenary, crossovers ----------
// Islands: island 1 y 70..140 (tracks B above, A below), island 2 y -120..-50 (tracks D above, C below).
const FBW=16;
function FB(){const out=[];for(const c of [[92,70,114],[308,330,286]]){const x=c.find(x=>LAY.e.every(e=>Math.abs(e-x)>36));if(x!=null)out.push(x)}return out}
function canopy(y0,y1){const xs=[110,290];box(xs[0],y0,xs[1]-xs[0],y1-y0,4,'rgba(60,85,96,.16)','rgba(40,60,70,.35)',1);ctx.fillStyle='rgba(40,60,70,.18)';ctx.fillRect(xs[0],(y0+y1)/2-1,xs[1]-xs[0],2);for(let x=xs[0]+18;x<xs[1];x+=18)ctx.fillRect(x,y0,1,y1-y0)}
const kitSpot=(cands,y,avoid)=>cands.find(x=>LAY.e.every(e=>Math.abs(e-x)>32)&&FB().every(b=>Math.abs(b-x)>22)&&avoid.every(a=>Math.abs(a-x)>26));
function vending(x,y){box(x-5,y-7,10,13,2,'#c62828','#7f1d1d',1);box(x-3.5,y-5,7,5,1,'#cfeefc');circ(x+2.5,y+3,1.1,'#ffd23f')}
function booth(x,y,lab){box(x-11,y-9,22,17,3,'#e9dcc4','#8d6e63',1.2);box(x-12,y-11,24,5,2,'#1f6f78');box(x-3,y+2,6,6,1,'#5d4037');txt(lab,x,y-0.5,4.8,'#13232b','center',700)}
function platKit(isl){const yA=isl===1?96:-94,yB=isl===1?120:-70,boards=isl===1?[140,260]:[];const v=kitSpot([176,224,124,276,160,240],yA,boards);if(v!=null)vending(v,yA);const b=kitSpot([236,164,276,124,200],yB,boards.concat(v!=null?[v]:[]));if(b!=null)booth(b,yB,isl===1?'ENQUIRY':'TTE ROOM')}
function overhead(){const top=S.plat3?-180:10,ys=[[140,TA],[10,TB],[-50,TC],[-180,TD]].filter(([,T])=>opened(T)).map(([y])=>y);ctx.strokeStyle='rgba(40,50,58,.35)';ctx.lineWidth=.8;
 for(const y of ys){ctx.beginPath();ctx.moveTo(view.L,y+30);ctx.lineTo(view.R,y+30);ctx.stroke()}
 for(let x=Math.floor(view.L/120)*120+60;x<view.R;x+=120){for(const y of ys){box(x-2,y+1,4,4,1,'#546e7a');ctx.beginPath();ctx.moveTo(x,y+3);ctx.lineTo(x,y+30);ctx.stroke()}}}
function xover(){if(!S.plat2||!S.plat3)return;const ux=.759,uy=.651,nx=-uy,ny=ux;for(const x0 of [-120,440]){const len=92;ctx.strokeStyle=TH.slp;ctx.lineWidth=5;for(let t=4;t<len;t+=11){const cx=x0+ux*t,cy=-20+uy*t;ctx.beginPath();ctx.moveTo(cx-nx*17,cy-ny*17);ctx.lineTo(cx+nx*17,cy+ny*17);ctx.stroke()}ctx.strokeStyle='#dfe4ea';ctx.lineWidth=2.5;for(const o of [-12,12]){ctx.beginPath();ctx.moveTo(x0+nx*o,-20+ny*o);ctx.lineTo(x0+ux*len+nx*o,-20+uy*len+ny*o);ctx.stroke()}}}
function footbridges(){const xs=FB();if(!xs.length)return;const top=S.plat3?-112:84;
 for(const x of xs){const l=x-FBW/2;box(l+2,top+3,FBW,206-top,3,'rgba(0,0,0,.18)');box(l,top,FBW,206-top,3,'#90a4ae','#455a64',1.4);box(l+3,top+2,FBW-6,202-top,2,'rgba(190,225,240,.85)');ctx.fillStyle='rgba(69,90,100,.45)';for(let y=top+10;y<204;y+=12)ctx.fillRect(l+3,y,FBW-6,1);
  for(const [y0,h] of S.plat3?[[-114,30],[82,30]]:[[82,30]]){const sx=x<200?x+FBW/2+1:x-FBW/2-11;box(sx,y0,10,h,2,'#b0bec5','#607d8b',1);ctx.fillStyle='#78909c';for(let y=y0+3;y<y0+h;y+=3.5)ctx.fillRect(sx+1,y,8,1)}}}
