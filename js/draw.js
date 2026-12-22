// ---------- drawing ----------
const view={s:1,ox:0,oy:0,L:0,R:W0,T:0,B:800,d:1,top:50,avail:500,w:0,h:0};
const cam={x:null,y:-30,z:null};
function rr(x,y,w,h,r){ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath()}
function box(x,y,w,h,r,f,st,lw){rr(x,y,w,h,r);if(f){ctx.fillStyle=f;ctx.fill()}if(st){ctx.strokeStyle=st;ctx.lineWidth=lw||1;ctx.stroke()}}
function circ(x,y,r,f){ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fillStyle=f;ctx.fill()}
function txt(s,x,y,sz,c,al,wt){ctx.font=(wt||600)+' '+sz+'px Inter,"Segoe UI",Roboto,system-ui,sans-serif';ctx.textAlign=al||'left';ctx.fillStyle=c;ctx.fillText(s,x,y)}
function coin(x,y,r){circ(x,y,r,'#e9a300');circ(x,y,r*.72,'#ffc531')}
let PMV=false,PDIR=0;
function pdirTrack(o){if(o._ox!=null){const dx=o.x-o._ox,dy=o.y-o._oy;if(Math.abs(dx)+Math.abs(dy)>.02)o._d=Math.abs(dx)>Math.abs(dy)*1.2?(dx>0?3:2):(dy>0?0:1)}o._ox=o.x;o._oy=o.y;return o._d||0}
function platFill(){return TH.plat}
function roadFill(c){return c}
function person(x,y,c,s,bag,a,vip){ctx.globalAlpha=a==null?1:a;ctx.beginPath();ctx.ellipse(x,y+3.6,4.2,2,0,0,7);ctx.fillStyle='rgba(0,0,0,.16)';ctx.fill();
 if(vip){const g=.5+.5*Math.sin(simT*5);ctx.globalAlpha*=.35+.3*g;circ(x,y-1,9,'#ffe27a');ctx.globalAlpha=a==null?1:a}
 if(bag==='p')box(x-4,y-3,8,5,2,'#e17055');else if(bag==='b')box(x+3,y,5,4,1,'#1d1d1d');else if(bag)box(x+3,y-1,4,5,1,'#6d4c41');circ(x,y,4.2,c);attire(x,y,c,s);
 if(vip){ctx.fillStyle='#ffb703';ctx.beginPath();ctx.moveTo(x-3,y-6.5);ctx.lineTo(x-3,y-9.5);ctx.lineTo(x-1.5,y-8);ctx.lineTo(x,y-10);ctx.lineTo(x+1.5,y-8);ctx.lineTo(x+3,y-9.5);ctx.lineTo(x+3,y-6.5);ctx.fill()}
 ctx.globalAlpha=1}
function tree(x,y,r){circ(x+1.5,y+2,r,'rgba(0,0,0,.12)');circ(x,y,r,'#3aa55d');circ(x-r*.3,y-r*.3,r*.55,'#5cc27a')}

function deco(k,x,y,s){s=s||1;const snow=TH.wx==='snow';
 if(k==='round')return tree(x,y,9*s);
 if(k==='palm'){ctx.strokeStyle='#8d6e4a';ctx.lineWidth=3*s;ctx.beginPath();ctx.moveTo(x-2*s,y+8*s);ctx.quadraticCurveTo(x+3*s,y,x,y-6*s);ctx.stroke();for(let i=0;i<6;i++){const a=i/6*7+.3;ctx.beginPath();ctx.ellipse(x+Math.cos(a)*7*s,y-6*s+Math.sin(a)*5*s,8*s,2.6*s,a,0,7);ctx.fillStyle=i%2?'#2e9e57':'#4fbf6e';ctx.fill()}circ(x,y-6*s,2.2*s,'#7a5a2a');return}
 if(k==='pine'){circ(x+1.5,y+3*s,8*s,'rgba(0,0,0,.12)');for(let i=0;i<3;i++){const w=(11-i*3)*s,yy=y+(4-i*6)*s;ctx.fillStyle=i%2?'#2f7d4f':'#256b43';ctx.beginPath();ctx.moveTo(x-w,yy);ctx.lineTo(x+w,yy);ctx.lineTo(x,yy-9*s);ctx.fill();if(snow){ctx.fillStyle='#fff';ctx.beginPath();ctx.moveTo(x-w*.35,yy-6*s);ctx.lineTo(x+w*.35,yy-6*s);ctx.lineTo(x,yy-9*s);ctx.fill()}}return}
 if(k==='cactus'){box(x-3*s,y-10*s,6*s,18*s,3*s,'#4f9a4a');box(x-9*s,y-4*s,4*s,8*s,2*s,'#5aa855');box(x+5*s,y-7*s,4*s,8*s,2*s,'#5aa855');circ(x,y-10*s,2*s,'#ff7aa8');return}
 if(k==='blossom'){circ(x+1.5,y+2,9*s,'rgba(0,0,0,.12)');for(const [dx,dy,r,c] of [[0,0,9,'#f4a6c4'],[-4,-3,5,'#ffc9de'],[4,2,5,'#ef8fb5'],[2,-5,4,'#fff0f6']])circ(x+dx*s,y+dy*s,r*s,c);return}
 if(k==='autumn'){circ(x+1.5,y+2,9*s,'rgba(0,0,0,.12)');for(const [dx,dy,r,c] of [[0,0,9,'#e0702e'],[-4,-3,5,'#f2a33a'],[4,2,5,'#c9452a'],[2,-5,3.5,'#ffd06a']])circ(x+dx*s,y+dy*s,r*s,c);return}
 if(k==='jungle'){for(let i=0;i<7;i++){const a=i/7*7;ctx.beginPath();ctx.ellipse(x+Math.cos(a)*6*s,y+Math.sin(a)*5*s,9*s,3.4*s,a,0,7);ctx.fillStyle=i%2?'#1f6b34':'#2f8a45';ctx.fill()}circ(x,y,3*s,'#185a2a');return}
 if(k==='neon'){box(x-1.5,y-12*s,3,20*s,1.5,'#4a4d63');const c=Math.floor(x/40)%2?'#ff4fd8':'#3ff0ff';ctx.strokeStyle=c;ctx.lineWidth=2.4;ctx.beginPath();ctx.arc(x,y-14*s,6*s,0,7);ctx.stroke();glow(x,y-14*s,22*s,c,.4);return}
 if(k==='holo'){box(x-5*s,y-2*s,10*s,8*s,2,'#cfdde4');const h=.5+.5*Math.sin(simT*3+x);ctx.globalAlpha=.35+.25*h;box(x-4*s,y-22*s,8*s,20*s,3,'#2ec4d6');ctx.globalAlpha=1;circ(x,y-24*s,3*s,'#8ff4ff');return}
}
function drawKiosk(o){const lv=S.rooms[o.k],{x,y,w,h}=o,cx=x+w/2;
 if(!lv){ctx.setLineDash([4,3]);box(x,y,w,h,5,'rgba(255,255,255,.45)','#a9b8bd',1.5);ctx.setLineDash([]);txt(o.name,cx,y+12,7.5,'#5f7880','center');const can=S.coins>=o.unlock;box(cx-26,y+20,52,18,6,can?'#2f80ed':'#9fb2c2');coin(cx-17,y+29,4.5);txt(fmt(o.unlock),cx+5,y+33,9.5,'#fff','center',700);return}
 box(x+2,y+4,w,h,5,'rgba(0,0,0,.14)');
 if(o.kind==='truck'){box(x,y+6,w,h-12,7,o.col);box(x+w-17,y+10,13,13,3,'#cfeefc');box(x+5,y+12,w-26,14,2,'#fff8e6');for(let i=0;i<3;i++)circ(x+11+i*9,y+19,2.6,['#d98e3f','#ff5a3c','#6ab04c'][i]);circ(x+12,y+h-6,5,'#2b2b2b');circ(x+w-12,y+h-6,5,'#2b2b2b');circ(x+12,y+h-6,2,'#9aa');circ(x+w-12,y+h-6,2,'#9aa')}
 else{box(x,y+10,w,h-10,4,o.floor,'#d8c8b0',1);for(let i=0;i<6;i++){ctx.fillStyle=i%2?'#ffffff':o.col;ctx.fillRect(x+i*w/6,y,w/6+.5,12)}ctx.fillStyle='rgba(0,0,0,.12)';ctx.fillRect(x,y+12,w,2);
  if(o.kind==='ice')for(let i=0;i<3;i++){const ix=x+13+i*16;ctx.fillStyle='#e0a65a';ctx.beginPath();ctx.moveTo(ix-4,y+28);ctx.lineTo(ix+4,y+28);ctx.lineTo(ix,y+40);ctx.fill();circ(ix,y+26,4.6,['#ff8fb1','#8ff0c8','#8d5b3e'][i])}
  else if(o.kind==='flower')for(let i=0;i<4;i++){const ix=x+9+i*13;box(ix-4,y+32,9,9,2,'#8d6e63');for(let j=0;j<3;j++)circ(ix-2+j*2.5,y+27+(j%2)*3,2.4,MAG[(i+j)%6])}
  else{for(let i=0;i<4;i++)box(x+7+i*12,y+26,9,12,2,MAG[(i+S.city)%6]);circ(x+w-9,y+20,4,o.col)}}
 box(cx-31,y+h+2,62,12,6,'rgba(19,35,43,.85)');txt(o.name,cx-4,y+h+10.5,6.4,'#fff','center');txt(lv,cx+25,y+h+10.5,6.4,'#ffd23f','center',700)}
function obst(o){const [t,x,y,w,h,f]=o,cx=x+w/2,cy=y+h/2;
 if(t==='pond'){box(x+2,y+3,w,h,14,'rgba(0,0,0,.08)');box(x,y,w,h,14,'#5cc3e6','#3a9cc4',3);ctx.strokeStyle='rgba(255,255,255,.55)';ctx.lineWidth=1.2;for(let i=0;i<3;i++){const k=(simT*.5+i/3)%1;ctx.globalAlpha=1-k;ctx.beginPath();ctx.ellipse(cx+(i-1)*14,cy+(i%2?16:-12),4+k*12,2+k*6,0,0,7);ctx.stroke()}ctx.globalAlpha=1;
  for(const [a,b] of [[.25,.3],[.7,.65],[.35,.8]]){circ(x+w*a,y+h*b,5,'#4caf50');circ(x+w*a+2,y+h*b-1,1.6,'#ffb3cf')}
  if(f){box(cx-14,y-2,28,14,3,'#8a9a8a');ctx.fillStyle='rgba(255,255,255,.8)';for(let i=0;i<4;i++)ctx.fillRect(cx-10+i*6,y+((simT*30+i*5)%14),2,5)}return}
 if(t==='fountain'){circ(cx+2,cy+3,w/2,'rgba(0,0,0,.1)');circ(cx,cy,w/2,'#d9cdb4');circ(cx,cy,w/2-6,'#7fd3f0');circ(cx,cy,8,'#d9cdb4');for(let i=0;i<8;i++){const a=i/8*7+simT,k=(simT*1.4+i*.13)%1;circ(cx+Math.cos(a)*(8+k*16),cy+Math.sin(a)*(8+k*16)-k*(1-k)*14,1.6,'rgba(255,255,255,.9)')}return}
 if(t==='xtree'){box(x+6,y+h-14,w-12,14,3,'#8d5b3e');deco('pine',cx,y+h-14,2.4);for(let i=0;i<6;i++)circ(cx+Math.sin(i*2.1)*12,y+18+i*5,1.8,i%2?'#ff5a3c':'#ffd23f');circ(cx,y+2,3,'#ffd23f');return}
 if(t==='garden'){box(x,y,w,h,4,'#efe4c8','#8d6e4a',3);ctx.strokeStyle='#d8c9a3';ctx.lineWidth=1;for(let yy=y+8;yy<y+h-4;yy+=6){ctx.beginPath();for(let xx=x+4;xx<x+w-4;xx+=4)ctx.lineTo(xx,yy+Math.sin(xx*.15)*1.5);ctx.stroke()}
  for(const [a,b,r] of [[.3,.35,8],[.7,.6,10],[.45,.8,6]]){circ(x+w*a+1.5,y+h*b+2,r,'rgba(0,0,0,.15)');circ(x+w*a,y+h*b,r,'#7d8590');circ(x+w*a-2,y+h*b-2,r*.45,'#9aa3ad')}return}
 if(t==='pillar'){circ(cx+1.5,cy+2,w/2+2,'rgba(0,0,0,.15)');circ(cx,cy,w/2+2,TH.wall);circ(cx,cy,w/2-1,TH.wallLt);if(TH.deco==='neon')glow(cx,cy,18,'#ff4fd8',.3);return}
 if(t==='crate'){box(x,y,w,h,3,'#a0703f','#7a5230',1.5);for(const [a,b] of [[.3,.35],[.7,.4],[.5,.7]])circ(x+w*a,y+h*b,4.2,'#e8772e');return}
 if(t==='statue'){box(x,y+h-12,w,12,3,'#9fb3c8');ctx.globalAlpha=.8;ctx.fillStyle='#bfe6ff';ctx.beginPath();ctx.moveTo(cx,y-6);ctx.lineTo(x+w-6,cy);ctx.lineTo(cx,y+h-10);ctx.lineTo(x+6,cy);ctx.fill();ctx.globalAlpha=1;ctx.strokeStyle='#fff';ctx.lineWidth=1;ctx.stroke();glow(cx,cy,26,'rgba(160,220,255,1)',.25);return}
 if(t==='globe'){box(x+4,y+h-10,w-8,10,3,'#cfdde4');ctx.strokeStyle='#2ec4d6';ctx.lineWidth=1.6;ctx.globalAlpha=.85;ctx.beginPath();ctx.arc(cx,cy-4,w/2-4,0,7);ctx.stroke();ctx.beginPath();ctx.ellipse(cx,cy-4,Math.abs(Math.cos(simT))*(w/2-4),w/2-4,0,0,7);ctx.stroke();ctx.globalAlpha=1;glow(cx,cy-4,28,'#2ec4d6',.3);return}
}
function glow(x,y,r,c,a){const g=ctx.createRadialGradient(x,y,1,x,y,r);g.addColorStop(0,c);g.addColorStop(1,'rgba(0,0,0,0)');ctx.globalAlpha=a;ctx.fillStyle=g;ctx.fillRect(x-r,y-r,r*2,r*2);ctx.globalAlpha=1}
function planter(x,y){if(TH.deco==='neon'||TH.deco==='holo'){deco(TH.deco,x,y,1);return}box(x-14,y-10,28,20,5,TH.deco==='cactus'?'#d08a5a':'#c9b79c',TH.deco==='cactus'?'#a96a3e':'#b09c7e',1.5);deco(TH.deco,x,y-1,TH.deco==='round'?1:.9)}
const FLOOR={};
function floorImg(t){if(FLOOR[t.name])return FLOOR[t.name];const k=3,c=document.createElement('canvas');c.width=390*k;c.height=478*k;const g=c.getContext('2d');g.scale(k,k);g.fillStyle=t.floor;g.fillRect(0,0,390,478);g.fillStyle=t.floor2;g.strokeStyle=t.floor2;
 const W=390,H=478;
 if(t.fs==='tile'){for(let x=15;x<W;x+=20)g.fillRect(x,0,1,H);for(let y=20;y<H;y+=20)g.fillRect(0,y,W,1)}
 else if(t.fs==='check'){for(let y=0;y<H;y+=20)for(let x=0;x<W;x+=20)if(((x+y)/20)%2)g.fillRect(x,y,20,20)}
 else if(t.fs==='plank'){for(let r=0,y=0;y<H;r++,y+=12){g.fillStyle=r%2?t.floor2:t.floor;g.fillRect(0,y,W,12);g.fillStyle='rgba(0,0,0,.09)';g.fillRect(0,y+11.4,W,.8);for(let x=(r*37)%70;x<W;x+=70)g.fillRect(x,y,.8,12)}}
 else if(t.fs==='diamond'){g.lineWidth=1.2;g.beginPath();for(let x=-H;x<W+H;x+=22){g.moveTo(x,0);g.lineTo(x+H,H);g.moveTo(x,H);g.lineTo(x+H,0)}g.stroke()}
 else if(t.fs==='tatami'){g.lineWidth=1.4;for(let y=0;y<H;y+=40)for(let x=0;x<W;x+=40){const v=((x+y)/40)%2;g.strokeRect(x+1,y+1,v?19:38,v?38:19);g.strokeRect(v?x+21:x+1,v?y+1:y+21,v?18:38,v?38:18)}}
 else if(t.fs==='grid'){for(let x=15;x<W;x+=20)g.fillRect(x,0,1,H);for(let y=20;y<H;y+=20)g.fillRect(0,y,W,1);g.fillStyle='rgba(178,107,255,.55)';for(let x=55;x<W;x+=80)g.fillRect(x,0,1.5,H);for(let y=60;y<H;y+=80)g.fillRect(0,y,W,1.5)}
 else if(t.fs==='stone'){g.fillStyle=t.floor2;g.fillRect(0,0,W,H);g.fillStyle=t.floor;for(let r=0,y=0;y<H;r++,y+=15)for(let x=(r%2)*11-11;x<W;x+=22)g.fillRect(x+1,y+1,20,13)}
 else if(t.fs==='marble'){for(let y=0;y<H;y+=40)for(let x=0;x<W;x+=40)if(((x+y)/40)%2)g.fillRect(x,y,40,40);g.strokeStyle='rgba(120,140,170,.22)';g.lineWidth=.8;for(let i=0;i<26;i++){const x=(i*97)%W,y=(i*61)%H;g.beginPath();g.moveTo(x,y);g.bezierCurveTo(x+12,y+8,x+4,y+20,x+22,y+30);g.stroke()}}
 else if(t.fs==='hex'){g.lineWidth=1;g.beginPath();const r=11,hw=r*Math.sqrt(3);for(let row=0,y=0;y<H+r;row++,y+=r*1.5)for(let x=(row%2)*hw/2;x<W+hw;x+=hw){for(let i=0;i<6;i++){const a=Math.PI/3*i+Math.PI/6,px=x+r*Math.cos(a),py=y+r*Math.sin(a);i?g.lineTo(px,py):g.moveTo(px,py)}g.closePath()}g.stroke()}
 return FLOOR[t.name]=c}
const OUT=[];for(const side of [-1,1])for(let y=225;y<690;y+=62)for(let j=0;j<3;j++)OUT.push([side<0?-214-j*52-((y*7)%20):614+j*52+((y*11)%20),y+((j*23)%30),.9+((y+j)%3)*.15]);
let WX=[];
const wxKind=()=>CEV&&CEV.fx&&CEV.fx!=='fog'?CEV.fx:(seaWx()||TH.wx);
function weather(dt){const k=wxKind();if(!k||RM||SET().wx===0||MIN){WX=[];return}if(WX.k!==k){WX=[];WX.k=k}const n=(k==='rain'||k==='sand'?90:60)*(CEV&&CEV.k==='storm'?1.8:1),{L,R,T,B}=view;
 while(WX.length<n)WX.push({x:L+Math.random()*(R-L),y:T+Math.random()*(B-T),p:Math.random()*6,c:k==='leaves'?pick(['#e0702e','#f2a33a','#c9452a']):k==='petals'?pick(['#f7b3cc','#ffd6e5']):k==='sand'?pick(['#d9a35c','#e8bf7a']):'#fff'});
 for(const w of WX){if(k==='sand'){w.x+=220*dt;w.y+=25*dt}else if(k==='rain'){w.y+=300*dt;w.x-=40*dt}else{w.y+=(k==='snow'?24:30)*dt;w.x+=Math.sin(simT*1.5+w.p)*14*dt+(k==='snow'?0:10*dt)}if(w.y>B+10||w.x<L-20||w.x>R+20){w.y=T-10;w.x=L+Math.random()*(R-L+40)}}}
function drawWeather(){const k=wxKind();if(!k||SET().wx===0||MIN)return;for(const w of WX){if(k==='sand'){ctx.fillStyle=w.c;ctx.fillRect(w.x,w.y,5,1.6)}else if(k==='rain'){ctx.strokeStyle='rgba(200,220,255,.55)';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(w.x,w.y);ctx.lineTo(w.x+2.4,w.y-10);ctx.stroke()}else if(k==='snow')circ(w.x,w.y,1.2+(w.p%1.4),'rgba(255,255,255,.9)');else{ctx.save();ctx.translate(w.x,w.y);ctx.rotate(simT*2+w.p);ctx.fillStyle=w.c;ctx.beginPath();ctx.ellipse(0,0,3,1.7,0,0,7);ctx.fill();ctx.restore()}}}
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
let TH=THEMES[0],lastBg='';
function bench(x,y,w){box(x,y,w,7,2,'#8d6e63');box(x+2,y+1.5,w-4,4,1.5,'#a1887f')}
function lock(x,y){ctx.strokeStyle='#bfcbce';ctx.lineWidth=4;ctx.beginPath();ctx.arc(x,y-2,8,Math.PI,0);ctx.stroke();box(x-12,y-2,24,19,4,'#ccd7da');circ(x,y+5,2.6,'#a9b7bb');ctx.fillRect(x-1,y+5,2,6)}
function lamp(x,y){const g=ctx.createRadialGradient(x,y,1,x,y,22);g.addColorStop(0,'rgba(255,236,160,.55)');g.addColorStop(1,'rgba(255,236,160,0)');ctx.fillStyle=g;ctx.fillRect(x-22,y-22,44,44);circ(x,y,3.2,'#5b6b75');circ(x,y,1.8,'#fff3c4')}
function escal(x,y,w,h,dir){box(x-3,y,w+6,h,3,'#5b6b75');box(x,y,w,h,2,'#aab6bf');ctx.save();rr(x,y,w,h,2);ctx.clip();ctx.fillStyle='#8a97a1';const o=((simT*14*dir)%5+5)%5;for(let yy=y-5+o;yy<y+h;yy+=5)ctx.fillRect(x,yy,w,1.6);ctx.restore();ctx.fillStyle='#37474f';ctx.fillRect(x+w/2-1,y,2,h)}
function track(y){ctx.fillStyle=TH.bal;ctx.fillRect(view.L,y,view.R-view.L,60);ctx.fillStyle=TH.slp;for(let x=Math.floor(view.L/11)*11;x<view.R;x+=11)ctx.fillRect(x,y+12,5,36);ctx.fillStyle='#dfe4ea';ctx.fillRect(view.L,y+16,view.R-view.L,2.5);ctx.fillRect(view.L,y+42,view.R-view.L,2.5);if(typeof wireFor==='function')wireFor(y)}

const FURN={
 news(o){for(let i=0;i<3;i++){const x=o.x+10+i*37,y=o.y+22;box(x,y,31,12,2,'#b9c9de');for(let j=0;j<5;j++){ctx.fillStyle=MAG[(i*2+j)%6];ctx.fillRect(x+2+j*5.6,y+2,4.4,8)}}
  for(let i=0;i<2;i++){const x=o.x+14+i*44,y=o.y+58;box(x,y,34,11,2,'#b9c9de');for(let j=0;j<6;j++){ctx.fillStyle=MAG[(i+j)%6];ctx.fillRect(x+2+j*5.2,y+2,4,7)}}
  box(o.x+o.w-40,o.y+o.h-30,32,13,3,'#1f6f78');person(o.x+o.w-24,o.y+o.h-36,'#2f80ed','#f6cfa4')},
 lounge(o){for(const [x,y] of [[o.x+12,o.y+24],[o.x+70,o.y+24]]){box(x,y,44,15,5,'#7d5bc4');box(x+3,y+3,18,9,3,'#9b7be0');box(x+23,y+3,18,9,3,'#9b7be0')}
  box(o.x+40,o.y+52,40,16,8,'#d7c4a3');circ(o.x+52,o.y+60,2.5,'#fff');circ(o.x+66,o.y+60,2.5,'#fff');
  box(o.x+12,o.y+76,14,10,4,'#7d5bc4');box(o.x+94,o.y+76,14,10,4,'#7d5bc4');tree(o.x+o.w-14,o.y+o.h-16,7)},
 cafe(o){box(o.x+o.w-20,o.y+22,12,o.h-36,3,'#8d5b3e');box(o.x+o.w-19,o.y+28,10,12,2,'#455a64');circ(o.x+o.w-14,o.y+50,2.4,'#fff');
  const st=(simT*20)%10;ctx.fillStyle='rgba(255,255,255,.7)';ctx.fillRect(o.x+o.w-15,o.y+22-st*.6,1.5,3);
  for(const [x,y] of [[o.x+30,o.y+40],[o.x+72,o.y+40],[o.x+30,o.y+84],[o.x+72,o.y+84]]){circ(x-11,y,3.6,'#e07a5f');circ(x+11,y,3.6,'#e07a5f');circ(x,y,8,'#fff');ctx.strokeStyle='#e2c3a5';ctx.lineWidth=1.5;ctx.stroke();circ(x+2,y-1,2.2,'#8d5b3e')}},
 mart(o){for(let i=0;i<3;i++){const y=o.y+26+i*24;box(o.x+12,y,78,9,2,'#d2dbde');for(let j=0;j<11;j++)circ(o.x+17+j*7,y+4.5,2.4,MAG[(i+j)%6])}
  box(o.x+o.w-30,o.y+o.h-30,20,14,3,'#1f6f78');box(o.x+o.w-27,o.y+o.h-27,8,5,1,'#8fd3ff')},
 bakery(o){box(o.x+10,o.y+20,84,13,3,'#c8a27a');for(let j=0;j<7;j++){ctx.beginPath();ctx.ellipse(o.x+17+j*11.5,o.y+26.5,4.6,3.2,0,0,7);ctx.fillStyle=j%2?'#d98e3f':'#e8b56a';ctx.fill()}
  for(const x of [o.x+34,o.x+78]){circ(x,o.y+56,7,'#fff');ctx.strokeStyle='#e2c3a5';ctx.lineWidth=1.5;ctx.stroke();circ(x-10,o.y+56,3.2,'#e07a5f');circ(x+10,o.y+56,3.2,'#e07a5f')}
  box(o.x+o.w-24,o.y+20,14,13,3,'#1f6f78')},
 gift(o){for(let i=0;i<2;i++){const y=o.y+20+i*28;box(o.x+40,y,76,12,2,'#e9c9d6');for(let j=0;j<8;j++){const x=o.x+43+j*9;ctx.fillStyle=MAG[(i+j)%6];ctx.fillRect(x,y+2,7,8);ctx.fillStyle='rgba(255,255,255,.85)';ctx.fillRect(x+3,y+2,1.2,8);ctx.fillRect(x,y+5.4,7,1.2)}}
  box(o.x+12,o.y+o.h-22,22,12,3,'#1f6f78')},
 books(o){for(let i=0;i<2;i++){const y=o.y+20+i*20;box(o.x+10,y,90,11,2,'#8d6e63');for(let j=0;j<21;j++){ctx.fillStyle=MAG[(i*3+j)%6];ctx.fillRect(o.x+12+j*4.1,y+1.5,3,8)}}
  box(o.x+20,o.y+62,15,12,4,'#e07a5f');box(o.x+58,o.y+62,15,12,4,'#16a085');circ(o.x+46,o.y+68,5,'#d7c4a3')},
 arcade(o){for(let j=0;j<4;j++){const x=o.x+44+j*19;box(x,o.y+20,15,20,3,'#3d348b');const h=(Math.sin(simT*6+j*1.7)+1)/2;box(x+2.5,o.y+23,10,8,1.5,`hsl(${(simT*80+j*90)%360},80%,${55+h*15}%)`);circ(x+5,o.y+35,1.4,'#ff5a3c');circ(x+10,o.y+35,1.4,'#ffd23f')}
  box(o.x+50,o.y+52,26,22,4,'#e84393');box(o.x+54,o.y+55,18,10,2,'#cfeefc');box(o.x+86,o.y+54,24,18,9,'#2f80ed')}
};
function drawRoom(o){const lv=S.rooms[o.k],cx=o.x+o.w/2,cy=o.y+o.h/2;
 if(lv){box(o.x+2,o.y+3,o.w,o.h,6,'rgba(0,0,0,.08)');box(o.x,o.y,o.w,o.h,6,o.floor,TH.wall,3);ctx.fillStyle=o.floor;const [dx,dy]=o.door;if(o.side==='b'||o.side==='t')ctx.fillRect(dx-11,dy-3,22,6);else ctx.fillRect(dx-3,dy-11,6,22);
  if(!(typeof spRoom==='function'&&spRoom(o))){ctx.save();ctx.translate(o.x,o.y);ctx.scale(o.w/126,o.h/o.nh);FURN[o.k]({x:0,y:0,w:126,h:o.nh});ctx.restore()}txt(o.name,o.x+8,o.y+14,10,TH.wall);box(o.x+o.w-34,o.y+5,28,13,6.5,TH.wall);txt('Lv '+lv,o.x+o.w-20,o.y+14.5,8.5,'#fff','center');if(ROOMS.includes(o))storefront(o);if(!shopOpen()){box(o.x,o.y,o.w,o.h,6,'rgba(20,35,45,.5)');txt('Closed',cx,cy-2,13,'#fff','center');txt('Opens '+hm(OPS().sa),cx,cy+13,9,'#dfe9ec','center')}}
 else{box(o.x,o.y,o.w,o.h,6,'rgba(38,52,60,.28)','rgba(125,143,151,.9)',1.2);txt(o.name,o.x+8,o.y+14,10,'#f1f5f7');lock(cx,cy-(o.h<100?8:14));const can=S.coins>=o.unlock,pw=78,py=cy+(o.h<100?6:10);
  box(cx-pw/2,py,pw,20,4,can?'#1f3540':'#5d6f78','rgba(0,0,0,.25)',1);txt('₹'+fmt(o.unlock),cx,py+14,11,can?'#ffd23f':'#e3eaed','center',700)}}

function drawTrain(T){if(T.st==='away'||!T.ty)return;const y=T.ty,Y0=T.y0+(T.yo||0),dr=T.dir;
 const NC=ncars(y);for(let k=0,cx0=T.x;k<NC;k++){const x=cx0,xr=advance(T.y0,x,123),Y=Y0,yA=trkOff(T,x),yB=trkOff(T,xr);cx0=advance(T.y0,xr,4);ctx.save();ctx.translate((x+xr)/2,Y0+22+(yA+yB)/2);ctx.rotate(Math.atan2(yB-yA,xr-x));ctx.translate(-(x+61.5),-(Y0+22));const front=dr<0?k===0:k===NC-1;if(typeof spCoach==='function'&&spCoach(T,y,k,NC,x,Y,dr)){ctx.restore();continue}if(k<NC-1){ctx.fillStyle='#6b7680';ctx.fillRect(x+122,Y+15,7,14)}
  box(x+2,Y+3,123,44,10,'rgba(0,0,0,.15)');
  rr(x,Y,123,44,front?16:8);ctx.fillStyle=y.col;ctx.fill();if(y.k==='bullet'||y.mag){ctx.strokeStyle='#c9d3de';ctx.lineWidth=1;ctx.stroke()}if(y.mag){ctx.globalAlpha=.5+.3*Math.sin(simT*8);ctx.fillStyle='#ff2e63';ctx.fillRect(x+6,Y+44,111,2.5);ctx.globalAlpha=1}
  if(front){const cx=dr<0?x+3:x+108;box(cx,Y+5,12,34,6,'#1f2d35');const hx=dr<0?x+1:x+122;circ(hx,Y+9,2.4,'#fff6b0');circ(hx,Y+35,2.4,'#fff6b0');const g=ctx.createRadialGradient(hx,Y+22,1,hx,Y+22,30);g.addColorStop(0,'rgba(255,246,176,.35)');g.addColorStop(1,'rgba(255,246,176,0)');ctx.fillStyle=g;ctx.fillRect(hx-30,Y-8,60,60)}
  ctx.fillStyle=y.stripe;ctx.fillRect(x+4,Y+32,115,4);ctx.fillStyle=y.dk;ctx.fillRect(x+4,Y+40,115,2);
  const rows=y.deck?[[Y+5,7],[Y+15,7]]:[[Y+7,13]];for(const [wy,wh] of rows){for(const wx of [x+40,x+52,x+64,x+76])box(wx-4,wy,10,wh,2.5,y.win);if(!(front&&dr>0))box(x+100,wy,14,wh,2.5,y.win);if(!(front&&dr<0))box(x+8,wy,14,wh,2.5,y.win)}
  if(y.steam&&front){const cx2=dr<0?x+20:x+103;box(cx2-4,Y-6,8,10,2,'#1b1b1b');if(T.st!=='stop')for(let i=0;i<3;i++){const k=((simT*1.6+i/3)%1);ctx.globalAlpha=.6*(1-k);circ(cx2-dr*k*30,Y-8-k*16,4+k*8,'#eeeeee')}ctx.globalAlpha=1}
  for(const dx of [x+30,x+93]){box(dx-6,Y+4,12,38,2,y.door);const o=T.door*5.5;if(o>.2)ctx.fillStyle='#3b2a2a',ctx.fillRect(dx-o,Y+5,o*2,36);ctx.fillStyle=y.dk;ctx.fillRect(dx-.5-o,Y+5,1,36);ctx.fillRect(dx-.5+o,Y+5,1,36)}
  if(y.special&&k===1){ctx.fillStyle='#ffd23f';ctx.beginPath();const cx3=x+61,cy3=Y+22;ctx.moveTo(cx3-12,cy3+6);ctx.lineTo(cx3-12,cy3-6);ctx.lineTo(cx3-6,cy3);ctx.lineTo(cx3,cy3-9);ctx.lineTo(cx3+6,cy3);ctx.lineTo(cx3+12,cy3-6);ctx.lineTo(cx3+12,cy3+6);ctx.fill()}
  coachTag(T,y,k,NC,x,Y);const cap=Math.max(1,F.cap(S.lv.cap)*y.seat),seated=Math.min(6,Math.floor(T.boarded/cap*6+(T.boarded?1:0))-k*2);for(let j=0;j<Math.max(0,Math.min(2,seated));j++)circ(x+43+j*24,Y+13,2.6,'#f6cfa4');ctx.restore()}
}
function status(T){if(!opened(T))return 'Platform '+TNUM.get(T)+' closed';return T.st==='away'?(T.nx?T.nx.name+' '+clk(T.sched)+(T.delay?' +'+T.delay:''):'—'):(T.st==='stop'||T.st==='closing')?T.ty.name+' boarding':T.st==='in'?T.ty.name+' arriving':'Departing'}

function resize(){const w=cv.clientWidth,h=cv.clientHeight,d=Math.min((typeof S!=='undefined'&&S.set&&S.set.gfx===2)?1:2.5,window.devicePixelRatio||1);if(cv.width!==Math.round(w*d)||cv.height!==Math.round(h*d)){cv.width=Math.round(w*d);cv.height=Math.round(h*d)}
 const top=DESK?6:50,avail=h-top,fit=avail/FH,s0=Math.min(w/W0,Math.max(fit,1.15));if(cam.z==null)cam.z=DESK?cl((w/1300)/s0,.6,2.4):w<600?1.3:1;const s=s0*cam.z;view.s0=s0;view.s=s;view.d=d;view.top=top;view.avail=avail;view.w=w;view.h=h;clampCam();
 view.ox=-cam.x*s;view.oy=top-cam.y*s;view.L=cam.x;view.R=cam.x+w/s;view.T=cam.y-top/s;view.B=cam.y+avail/s}
function clampCam(){const s=view.s,visW=view.w/s,vis=view.avail/s;cam.x=visW>=MXR-MXL?(W0-visW)/2:cam.x==null?(W0-visW)/2:cl(cam.x,MXL,MXR-visW);cam.y=vis>=FH?YMIN-(vis-FH)/2:cl(cam.y,YMIN,YMAX-vis)}
function zoomAt(nz,sx,sy){const s=view.s,wx=cam.x+sx/s,wy=cam.y+(sy-view.top)/s;cam.z=cl(nz,typeof zFit==='function'?Math.min(.5,zFit()):.5,2.4);view.s=view.s0*cam.z;cam.x=wx-sx/view.s;cam.y=wy-(sy-view.top)/view.s;clampCam()}
const w2s=(x,y)=>[view.ox+x*view.s,view.oy+y*view.s];
function flyCoins(x,y,n){const [sx,sy]=w2s(x,y),sr=stage.getBoundingClientRect(),cr=$('cIco').getBoundingClientRect(),tx=cr.left-sr.left+8,ty=cr.top-sr.top+8;for(let i=0;i<n;i++)flyc.push({sx:sx+(Math.random()*60-30),sy:sy+(Math.random()*20-10),tx,ty,t:0,d:i*.05})}

function draw(){if(typeof camStep==='function')camStep();
 resize();const {s,d,L,R}=view,Tp=view.T,B=view.B,cw=R-L;
 ctx.setTransform(d,0,0,d,0,0);ctx.clearRect(0,0,cv.width,cv.height);
 ctx.setTransform(d*s,0,0,d*s,d*view.ox,d*view.oy);
 applyLayout(themeIdx());TH=theme();if(lastBg!==TH.ground){lastBg=TH.ground;stage.style.background=TH.ground}
 ctx.fillStyle=TH.ground;ctx.fillRect(L,Tp,cw,B-Tp);
 if(TH.water){ctx.fillStyle='#5cc3e6';for(const x0 of [L,FXR+8]){const x1=x0===L?FXL-8:R;if(x1>x0)ctx.fillRect(x0,212,x1-x0,490)}ctx.strokeStyle='rgba(255,255,255,.6)';ctx.lineWidth=1.5;for(let y=230;y<690;y+=22)for(const [a,b2] of [[L,FXL-12],[FXR+12,R]]){if(b2<=a)continue;ctx.beginPath();for(let x=a;x<b2;x+=6)ctx.lineTo(x,y+Math.sin(x*.15+simT*2+y)*2);ctx.stroke()}}
 ctx.fillStyle=TH.sky;ctx.fillRect(L,Tp,cw,-178-Tp);
 if(TH.aurora){for(let i=0;i<3;i++){ctx.beginPath();for(let x=L;x<=R;x+=8)ctx.lineTo(x,-14+i*6+Math.sin(x*.03+simT*.6+i)*6);ctx.strokeStyle=i===1?'rgba(180,120,255,.35)':'rgba(90,255,170,.4)';ctx.lineWidth=6;ctx.stroke()}}
 for(let x=Math.floor(L/22)*22;x<R;x+=22){const h=12+Math.abs(Math.sin(x*.37))*30;ctx.fillStyle=x%44?TH.b1:TH.b2;ctx.fillRect(x,-178-h,20,h);ctx.fillStyle='rgba(255,255,255,.35)';for(let wy=-178-h+4;wy<-182;wy+=6)ctx.fillRect(x+4,wy,3,2),ctx.fillRect(x+12,wy,3,2)}
 // upper island: track D, island 2, track C
 yardCurves();outerStraight(-180);track(-50);track(10);xover();
 ctx.fillStyle=platFill();ctx.fillRect(IL,-120,IR-IL,70);ctx.fillStyle='#ffd23f';ctx.fillRect(IL,-118,IR-IL,3);ctx.fillRect(IL,-55,IR-IL,3);
 ctx.fillStyle='rgba(0,0,0,.06)';for(let x=IL;x<IR;x+=40)ctx.fillRect(x,-115,1,60);
 if(S.plat3){canopy(-110,-60);for(const e of LAY.e){escal(e-14,-104,28,30,-1);box(e-28,-106,56,4,2,'#37474f')}bench(24,-90,30);bench(346,-90,30);pillars(-110,-62);platKit(2);for(const x of [100,300])if(LAY.e.every(e=>Math.abs(e-x)>36)&&FB().every(b=>Math.abs(b-x)>22))lamp(x,-86)}
 for(const [k,y0,lab] of [['plat3',-50,'Platform 3'],['plat4',-180,'Platform 4']])if(!S[k]){ctx.fillStyle='rgba(70,80,90,.35)';ctx.fillRect(IL,y0,IR-IL,60);box(150,y0+21,100,18,9,'rgba(19,35,43,.55)');txt(lab+' · locked',200,y0+33.5,7.5,'#fff','center')}
 if(!S.plat3){ctx.fillStyle='rgba(120,110,90,.25)';ctx.fillRect(IL,-120,IR-IL,70);for(let x=Math.floor(IL/16)*16;x<IR;x+=16){ctx.fillStyle=(x/16)%2?'#ffb703':'#2b2b2b';ctx.fillRect(x,-62,16,4);ctx.fillRect(x,-118,16,4)}for(const x of [80,200,320]){ctx.fillStyle='#ff7a1a';ctx.beginPath();ctx.moveTo(x-6,-78);ctx.lineTo(x+6,-78);ctx.lineTo(x,-94);ctx.fill();ctx.fillStyle='#fff';ctx.fillRect(x-3,-88,6,2)}box(126,-100,148,18,6,'#13232b');txt('Island 2 · coming soon',200,-87.5,9,'#ffd23f','center')}
 // track B

 if(!S.plat2){ctx.fillStyle='rgba(70,80,90,.35)';ctx.fillRect(IL,10,IR-IL,60);for(let x=Math.floor(IL/16)*16;x<IR;x+=16){ctx.fillStyle=(x/16)%2?'#ffd23f':'#2b2b2b';ctx.fillRect(x,64,16,4)}
  box(150,30,100,18,9,'rgba(19,35,43,.55)');txt('Platform 2 · locked',200,42.5,7.5,'#fff','center')}
 // island
 ctx.fillStyle=platFill();ctx.fillRect(IL,70,IR-IL,70);ctx.fillStyle='#ffd23f';ctx.fillRect(IL,72,IR-IL,3);ctx.fillRect(IL,135,IR-IL,3);
 ctx.fillStyle='rgba(0,0,0,.06)';for(let x=IL;x<IR;x+=40)ctx.fillRect(x,75,1,60);canopy(80,130);
 for(const e of LAY.e){escal(e-14,86,28,30,-1);box(e-28,84,56,4,2,'#37474f')}
 bench(24,100,30);bench(346,100,30);pillars(80,128);nameBoard();platKit(1);for(const x of [100,300])if(LAY.e.every(e=>Math.abs(e-x)>36)&&FB().every(b=>Math.abs(b-x)>22))lamp(x,104);
 // track A
 outerStraight(140);for(const T of [TD,TC,TB,TA]){drawTrain(T);drawFreight(T)}for(const T of TR){if(!opened(T))continue;const sx=T.dir<0?390:10,sy=T.y0-6;box(sx-3,sy-1,7,13,2,'#1b1b1b');const red=T.st!=='away'||!!T.frt||T.hold>0||!!T.sigHold;circ(sx+.5,sy+2.5,2.2,red?'#ff3b30':'#3a1010');circ(sx+.5,sy+8,2.2,red?'#103a10':'#39d98a')}lineSignals();footbridges();
 // wall
 ctx.fillStyle=TH.wall;ctx.fillRect(0,200,400,12);ctx.fillRect(0,200,5,498);ctx.fillRect(395,200,5,498);facade();
 box(12,198,120,16,3,'#13232b');txt('P1 · '+status(TA),72,209.5,8.5,'#ffd23f','center');
 box(268,198,120,16,3,'#13232b');txt('P2 · '+status(TB),328,209.5,8.5,S.plat2?'#8fe3ff':'#8a9aa3','center');
 // hall
 if(MIN){ctx.fillStyle='#fff';ctx.fillRect(5,212,390,478)}else ctx.drawImage(floorImg(TH),5,212,390,478);drawAmenities();
 const G0=LAY.g-70,G1=LAY.g+70;ctx.fillStyle='rgba(0,0,0,.06)';ctx.fillRect(G0,212,140,40);ctx.fillStyle='#90a4ae';ctx.fillRect(G0-1.5,212,3,40);ctx.fillRect(G1-1.5,212,3,40);
 for(const e of LAY.e){escal(e-14,214,28,30,1);box(e-28,212,56,4,2,'#37474f')}
 for(const o of LAY.o)obst(o);
 // gate line
 const ng=gates();ctx.fillStyle='#90a4ae';ctx.fillRect(G0,250,140,3);
 for(let i=0;i<ng;i++){const gx=gateX(i);ctx.fillStyle=TH.floor;ctx.fillRect(gx-9,249,18,5);box(gx-12,245,5,12,1.5,'#37474f');box(gx+7,245,5,12,1.5,'#37474f');circ(gx-9.5,247,1.6,gateBusy[i]?'#ffb703':'#39d98a');ctx.fillStyle='#607d8b';if(gateBusy[i])ctx.fillRect(gx-7,246,2,9);else ctx.fillRect(gx-7,250,14,2)}
 for(const x of [G0,G1])circ(x,251.5,3,'#607d8b');
 for(const o of ROOMS)drawRoom(o);
 {const q=LAY.q,ex=q.x+q.dx*(q.n-1),ey=q.y+q.dy*(q.n-1),px=q.dy?11:0,py=q.dx?11:0,len=Math.hypot(ex-q.x,ey-q.y);ctx.strokeStyle='rgba(31,111,120,.35)';ctx.lineWidth=1.2;
  for(const sg of [-1,1]){ctx.beginPath();ctx.moveTo(q.x+px*sg,q.y+py*sg);ctx.lineTo(ex+px*sg,ey+py*sg);ctx.stroke();for(let k=0;k<=len;k+=38){const f=len?k/len:0;circ(q.x+(ex-q.x)*f+px*sg,q.y+(ey-q.y)*f+py*sg,2.2,'#7b8f96')}}}
 {const d=LAY.d,up=d.f==='u',nw=windows(),sy=up?d.y+34:d.y-30;box(d.x-40,sy,80,14,3,MIN?TH.wall:'rgba(17,22,26,.86)');txt('Ticketing / UTS',d.x,sy+10,8,MIN?'#fff':'#e8eef1','center',700);
  const clerks=()=>{for(let i=0;i<nw;i++){const busy=winBusy[i]&&winBusy[i].st==='buy'&&!winBusy[i].path.length;person(winX(i),(up?d.y+20:d.y-4)+(busy?Math.sin(simT*10)*.6:0),TH.wall,'#e0ac69')}};
  if(!up)clerks();box(d.x-42,d.y,84,12,4,TH.wall);box(d.x-42,up?d.y+8:d.y,84,4,2,TH.wallLt);for(let i=0;i<nw;i++)box(winX(i)-5,d.y+3,10,6,1.5,'#cfeefc');if(up)clerks()}
 // entrance
 const EN=LAY.ent;ctx.fillStyle=TH.wall;ctx.fillRect(0,690,EN-32,9);ctx.fillRect(EN+32,690,400-EN-32,9);
 ctx.fillStyle='#bfe9f7';ctx.fillRect(EN-32,691,64,7);ctx.fillStyle='#8fd0e6';ctx.fillRect(EN-1,691,2,7);
 ctx.fillStyle=TH.plaza;ctx.fillRect(L,699,cw,127);ctx.fillStyle=TH.plaza2;for(let x=Math.floor(L/24)*24;x<R;x+=24)ctx.fillRect(x,699,1,127);ctx.fillStyle='rgba(0,0,0,.05)';ctx.fillRect(L,808,cw,12);
 {const sx=cl(EN,60,340);box(sx-54,704,108,15,5,'#13232b');txt(TH.name+' Central',sx,715,9.5,'#fff','center')}
 for(const o of KIOSKS)drawKiosk(o);
 if(S.toilets){const wx=cl(LAY.ent+48,30,360);box(wx-10,676,20,11,3,'#2f80ed');txt('WC',wx,684.5,7,'#fff','center',700)}
 if(S.bins)for(const [bx,by] of [[LAY.d.x-52,LAY.d.y+6],[LAY.d.x+52,LAY.d.y+6]])if(bx>8&&bx<392){box(bx-3,by-4,6,8,2,'#2d3436');ctx.fillStyle='#00b894';ctx.fillRect(bx-3,by-4,6,2)}
 if(S.lifts)for(const e of LAY.e){box(e+16,216,12,14,2,'rgba(190,230,255,.85)','#5b6b75',1);txt('↕',e+22,226,8,'#2d3436','center',700)}
 {const n=litterN();for(let i=0;i<n;i++){const [lx,ly,k]=LITTER[i];if(k===0)box(lx-2.5,ly-2,5,4,1,'#dfe6e9');else if(k===1)circ(lx,ly,2.2,'#b2bec3');else{ctx.fillStyle='#e17055';ctx.fillRect(lx-1,ly-3,2.5,5)}}}
 if(SEA&&SEA.xmas){for(let i=0,x=10;x<392;x+=13,i++){const on=(Math.floor(simT*2)+i)%3!==0;circ(x,214,1.8,on?MAG[i%6]:'#555')}}
 if(BUS){const bx=330;box(bx-44,838,88,22,5,'#fdcb6e','#c49a2c',1.5);for(let i=0;i<5;i++)box(bx-38+i*15,841,11,7,2,'#2d3436');txt('Rail replacement',bx,857,7,'#2d3436','center',700)}
 for(const [x,y,sc] of OUT)if(x>L-20&&x<R+20&&!(TH.water&&y<690))deco(TH.deco,x,y,sc);outsideDecor();rangoli();drawFore();
 ctx.fillStyle='#cfd4da';ctx.fillRect(L,826,cw,4);ctx.fillStyle=roadFill('#5f6873');ctx.fillRect(L,830,cw,Math.max(40,B-830));
 ctx.fillStyle='#e9edf1';for(let x=Math.floor(L/26)*26;x<R;x+=26)ctx.fillRect(x,853,13,2);streetDecor();drawTraffic();
 for(const c of cars){box(c.x-14,c.y-6,28,12,4,c.c);box(c.x+(c.d>0?-2:-10),c.y-4.5,12,9,2,'rgba(30,50,60,.55)')}
 // bag
 if(bag){const b=Math.sin(simT*5)*1.5,a=bag.end-simT<4?.5+.5*Math.sin(simT*14):1;ctx.globalAlpha=a;circ(bag.x,bag.y+6,7,'rgba(0,0,0,.12)');box(bag.x-7,bag.y-6+b,14,11,3,'#8d5b3e');box(bag.x-3,bag.y-9+b,6,4,2,null,'#5d3b28',1.5);ctx.fillStyle='#ffd23f';ctx.fillRect(bag.x-7,bag.y-1+b,14,2);
  box(bag.x+4,bag.y-22+b,12,12,6,'#ff5a3c');txt('!',bag.x+10,bag.y-12.5+b,10,'#fff','center',700);ctx.globalAlpha=1}
 // track countdowns
 {for(const [T,cy,pl] of [[TA,170,'1'],[TB,40,'2'],[TC,-20,'3'],[TD,-150,'4']]){if(!opened(T))continue;if(T.st!=='away')continue;if(!T.nx)continue;const nt=T.nx,lab='P'+pl+' · '+nt.name+' '+clk(T.sched)+(T.delay?' (+'+T.delay+' late)':'')+' · in '+mmss(T.dep-(nt.dwell*TF)-ARR-NOW());ctx.font='600 10px Inter,"Segoe UI",Roboto,system-ui,sans-serif';const w=ctx.measureText(lab).width+26;
  box(200-w/2,cy-10,w,20,10,'rgba(19,35,43,.88)');circ(200-w/2+11,cy,4,nt.col);txt(lab,200+7,cy+3.5,10,'#ffd23f','center')}}
 // riders
 const list=riders.slice().sort((a,b)=>a.y-b.y);
 for(const r of list){const bob=r.mv?Math.sin(simT*14+r.ph)*.6:0;let a=Math.min(1,r.age*3);if(r.st==='down')a*=cl((r.y-216)/24,0,1);if(r.st==='up')a*=cl((r.y-(r.isl===2?-98:92))/22,0,1);if(r.acc){ctx.globalAlpha=a;if(r.acc==='wheel'){ctx.strokeStyle='#636e72';ctx.lineWidth=1.4;ctx.beginPath();ctx.arc(r.x,r.y+2,5,0,7);ctx.stroke()}else box(r.x+4,r.y-1,7,6,2,'#74b9ff');ctx.globalAlpha=1}PMV=!!r.mv;PDIR=pdirTrack(r);person(r.x,r.y+bob,r.c,r.s,r.bag,a,r.vip);PMV=false;PDIR=0;if(r.tcol&&(r.st==='plat'||r.st==='board'||r.st==='up')){ctx.globalAlpha=a;circ(r.x,r.y-10,1.8,r.tcol);ctx.globalAlpha=1}}
 for(const p of fx){ctx.globalAlpha=1-p.t/.9;ctx.fillStyle=p.c;ctx.fillRect(p.x-2,p.y-2,4,4)}
 for(const p of pops){if(p.s[0]==='+')continue;const a=1-Math.max(0,p.t-.6)/.5,y=p.y-p.t*20;ctx.globalAlpha=Math.max(0,a);ctx.font='700 12px Inter,"Segoe UI",Roboto,system-ui,sans-serif';ctx.textAlign='center';ctx.lineWidth=3;ctx.strokeStyle='rgba(20,40,48,.85)';ctx.strokeText(p.s,p.x,y);ctx.fillStyle=p.c;ctx.fillText(p.s,p.x,y)}
 ctx.globalAlpha=1;
 drawWeather();
 if(CEV){if(CEV.fx==='fog'){ctx.fillStyle='rgba(236,241,246,.42)';ctx.fillRect(L,Tp,cw,B-Tp)}else if(CEV.fx==='sand'){ctx.fillStyle='rgba(225,165,90,.2)';ctx.fillRect(L,Tp,cw,B-Tp)}else if(CEV.k==='storm'){ctx.fillStyle='rgba(30,40,60,.14)';ctx.fillRect(L,Tp,cw,B-Tp);if(CEV.fx==='rain'&&!RM&&Math.sin(simT*1.7)>.995){ctx.fillStyle='rgba(255,255,255,.35)';ctx.fillRect(L,Tp,cw,B-Tp)}}
  if(CEV.k==='fest'){for(const yb of [216,702]){ctx.strokeStyle='rgba(60,60,60,.5)';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(8,yb);ctx.lineTo(392,yb);ctx.stroke();for(let i=0,x=10;x<390;x+=14,i++){ctx.fillStyle=MAG[i%6];ctx.beginPath();ctx.moveTo(x,yb);ctx.lineTo(x+10,yb);ctx.lineTo(x+5,yb+9);ctx.fill()}}}
  if(CEV.k==='market'){box(140,820,120,15,6,'#ff5a3c');txt('Weekend market today',200,831,9,'#fff','center')}}
 const hh=((NOW()/60)%24+24)%24,dk=hh<5?.4:hh<6.5?.4*(6.5-hh)/1.5:hh<18.5?0:hh<20.5?.4*(hh-18.5)/2:.4,NA=SET().night===0||MIN?0:Math.max(TH.night||0,dk);
 seaTint(L,Tp,cw,B-Tp);{const tw=Math.max(0,1-Math.abs(hh-6.2)/1.2,1-Math.abs(hh-18.8)/1.2);if(tw>0){ctx.fillStyle='rgba(255,140,60,'+(tw*.12)+')';ctx.fillRect(L,Tp,cw,B-Tp)}}
 if(NA>.02){ctx.fillStyle='rgba(12,14,48,'+NA+')';ctx.fillRect(L,Tp,cw,B-Tp);ctx.globalCompositeOperation='lighter';for(const [x,y] of [[60,104],[140,104],[260,104],[340,104]].concat(S.plat3?[[60,-86],[340,-86]]:[]))glow(x,y,30,'rgba(255,220,140,1)',.35);for(const o of ROOMS)if(S.rooms[o.k])glow(o.x+o.w/2,o.y+o.h/2,60,'rgba(255,214,150,1)',.18);if(TH.deco==='neon'){for(const [x,y,c] of [[60,712,'#ff4fd8'],[340,712,'#3ff0ff'],[200,205,'#b26bff']])glow(x,y,40,c,.35)}for(const T of TR)if(T.ty&&T.st!=='away'){const hx=T.dir<0?T.x:T.x+tlen(T.ty);glow(hx,T.y0+22,60,'rgba(255,240,180,1)',.4)}ctx.globalCompositeOperation='source-over'}
 if(rushOn()||boostOn()){ctx.fillStyle='rgba(255,183,3,.08)';ctx.fillRect(L,Tp,cw,B-Tp)}
 // screen space
 ctx.setTransform(d,0,0,d,0,0);
 if(!SPEED){const t='Paused · press Space or Play',wd=200;box(view.w/2-wd/2,view.top+10,wd,30,10,'rgba(19,35,43,.9)');txt(t,view.w/2,view.top+30,14,'#ffd23f','center',700)}
 for(const c of flyc){const k=cl((c.t-c.d)/.7,0,1);if(k<=0)continue;const e=k*k*(3-2*k),x=c.sx+(c.tx-c.sx)*e,y=c.sy+(c.ty-c.sy)*e-Math.sin(k*Math.PI)*40;coin(x,y,6)}
 const vis=view.avail/s;if(vis<FH){const bh=Math.max(30,view.avail*vis/FH),by=view.top+(view.avail-bh)*(cam.y-YMIN)/(FH-vis);box(view.w-6,by,3,bh,1.5,'rgba(20,40,48,.35)')}
 const visW=view.w/s;if(visW<MXR-MXL){const bw=Math.max(30,view.w*visW/(MXR-MXL)),bx=(view.w-bw)*cl((cam.x-MXL)/(MXR-MXL-visW),0,1);box(bx,view.h-5,bw,3,1.5,'rgba(20,40,48,.35)')}
}

