// ---------- yard layout: double-track main line outside the station, 4 platform tracks inside ----------
// Mains: B (westbound, platforms 1+2 enter from the right) and C (eastbound, platforms 3+4 enter from the left) run the whole map.
// Outer tracks A and D exist only inside the station (IL..IR) and curve onto the mains through the throat (THR long).
const PEND=80,THR=560;let IL=-PEND,IR=W0+PEND;
const ease=t=>t*t*(3-2*t);
const mainOf=y0=>y0===TA.y0?TB.y0:y0===TD.y0?TC.y0:y0;
function yardOff(y0,x){const d=mainOf(y0)-y0;if(!d)return 0;const t=x>IR?(x-IR)/THR:x<IL?(IL-x)/THR:0;return d*ease(cl(t,0,1))}
function outerStraight(y){const L=Math.max(view.L,IL),R=Math.min(view.R,IR);if(R<=L)return;ctx.fillStyle=TH.bal;ctx.fillRect(L,y,R-L,60);ctx.fillStyle=TH.slp;for(let x=Math.floor(L/11)*11;x<R;x+=11)ctx.fillRect(x,y+12,5,36);ctx.fillStyle='#dfe4ea';ctx.fillRect(L,y+16,R-L,2.5);ctx.fillRect(L,y+42,R-L,2.5);if(typeof wireFor==='function')wireFor(y)}
function curve(y,ty,side){const x0=side>0?IR:IL-THR,pts=[];for(let i=0;i<=THR;i+=4){const x=x0+i,t=side>0?i/THR:1-i/THR;pts.push([x,y+(ty-y)*ease(t)])}
 ctx.fillStyle=TH.bal;for(const [x,yc] of pts)ctx.fillRect(x,yc,4.5,60);ctx.fillStyle=TH.slp;for(const [x,yc] of pts)if(Math.round(x)%11<4)ctx.fillRect(x,yc+12,4,36);
 ctx.strokeStyle='#dfe4ea';ctx.lineWidth=2.5;for(const o of [17,43]){ctx.beginPath();pts.forEach(([x,yc],i)=>i?ctx.lineTo(x,yc+o):ctx.moveTo(x,yc+o));ctx.stroke()}}
function yardCurves(){for(const [T,y,ty] of [[TD,-180,-50],[TA,140,10]]){if(!opened(T))continue;curve(y,ty,1);curve(y,ty,-1)}}
const sigLineY=T=>mainOf(T.y0)+(T.p1e&&T.dir>0?-60:0);
// distance along the curved track: the x reached after travelling L along the rail from x (cars keep their couplings on curves)
function advance(y0,x,L){if(mainOf(y0)===y0)return x+L;const st=3;let s=0,cx=x,py=yardOff(y0,x);while(s<L){const ny=yardOff(y0,cx+st),seg=Math.hypot(st,ny-py);if(s+seg>=L)return cx+st*(L-s)/seg;s+=seg;cx+=st;py=ny}return cx}
