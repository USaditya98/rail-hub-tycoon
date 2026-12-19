// ---------- realistic track art: ballast stones, PSC concrete sleepers, steel rails with clips and joints, turnouts ----------
let balPat=null,balKey='';
function ballastPat(){if(MIN)return null;const k=TH.bal;if(balKey===k&&balPat)return balPat;balKey=k;const c=document.createElement('canvas');c.width=64;c.height=60;const g=c.getContext('2d');g.fillStyle=k;g.fillRect(0,0,64,60);
 let s=7;const rnd=()=>(s=(s*16807)%2147483647)/2147483647;for(let i=0;i<260;i++){const x=rnd()*64,y=rnd()*60,r=.6+rnd()*1.3,v=rnd();g.fillStyle=v<.45?'rgba(0,0,0,.16)':v<.8?'rgba(255,255,255,.16)':'rgba(120,110,95,.25)';g.beginPath();g.arc(x,y,r,0,7);g.fill()}
 const sh=g.createLinearGradient(0,0,0,60);sh.addColorStop(0,'rgba(0,0,0,.22)');sh.addColorStop(.12,'rgba(0,0,0,0)');sh.addColorStop(.88,'rgba(0,0,0,0)');sh.addColorStop(1,'rgba(0,0,0,.22)');g.fillStyle=sh;g.fillRect(0,0,64,60);
 balPat=ctx.createPattern(c,'repeat');return balPat}
function railLine(path,o){ctx.lineCap='butt';for(const [w,c] of [[4,'#4b4f54'],[2.2,'#c9d0d6'],[.8,'#ffffff']]){ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();path(o);ctx.stroke()}}
function trackBand(y,L,R){if(R<=L)return;const p=ballastPat();if(p){ctx.save();ctx.translate(0,y);ctx.fillStyle=p;ctx.fillRect(L,0,R-L,60);ctx.restore()}else{ctx.fillStyle=TH.bal;ctx.fillRect(L,y,R-L,60)}
 const x0=Math.floor(L/11)*11;if(!MIN){ctx.fillStyle='rgba(0,0,0,.18)';for(let x=x0;x<R;x+=11)ctx.fillRect(x+1.5,y+11,6,40)}
 for(let x=x0;x<R;x+=11){ctx.fillStyle=MIN?TH.slp:'#a3a6a8';ctx.fillRect(x,y+10,6,40);if(!MIN){ctx.fillStyle='#8a8d90';ctx.fillRect(x,y+10,6,4);ctx.fillRect(x,y+46,6,4)}}
 for(const o of [17,43])railLine(oo=>{ctx.moveTo(L,y+oo);ctx.lineTo(R,y+oo)},o);
 if(!MIN){ctx.fillStyle='#2f3337';for(let x=x0;x<R;x+=11)for(const o of [17,43]){ctx.fillRect(x+.5,y+o-2.6,1.6,1.4);ctx.fillRect(x+3.9,y+o+1.2,1.6,1.4)}
  ctx.fillStyle='#5f666c';for(let x=Math.floor(L/130)*130;x<R;x+=130)for(const o of [17,43])ctx.fillRect(x-3,y+o-2.4,7,4.8)}}
track=function(y){trackBand(y,view.L,view.R);if(typeof wireFor==='function')wireFor(y)};
outerStraight=function(y){trackBand(y,Math.max(view.L,IL),Math.min(view.R,IR));if(typeof wireFor==='function')wireFor(y)};
// curved throat track: ballast slices, sleepers turned square to the curve, steel rails, then the turnout onto the main line
curve=function(y,ty,side){const x0=side>0?IR:IL-THR,pts=[];for(let i=0;i<=THR;i+=3){const x=x0+i,t=side>0?i/THR:1-i/THR;pts.push([x,y+(ty-y)*ease(t)])}
 const p=ballastPat();if(p){ctx.save();ctx.fillStyle=p;for(const [x,yc] of pts){ctx.setTransform(ctx.getTransform().a,0,0,ctx.getTransform().d,ctx.getTransform().e,ctx.getTransform().f);ctx.fillRect(x,yc,3.6,60)}ctx.restore()}else{ctx.fillStyle=TH.bal;for(const [x,yc] of pts)ctx.fillRect(x,yc,3.6,60)}
 for(let i=0;i<pts.length-1;i+=4){const [x,yc]=pts[i],[x2,y2]=pts[Math.min(pts.length-1,i+1)],a=Math.atan2(y2-yc,x2-x);ctx.save();ctx.translate(x+3,yc+30);ctx.rotate(a);ctx.fillStyle=MIN?TH.slp:'#a3a6a8';ctx.fillRect(-3,-20,6,40);if(!MIN){ctx.fillStyle='#8a8d90';ctx.fillRect(-3,-20,6,4);ctx.fillRect(-3,16,6,4)}ctx.restore()}
 for(const o of [17,43])railLine(oo=>pts.forEach(([x,yc],i)=>i?ctx.lineTo(x,yc+oo):ctx.moveTo(x,yc+oo)),o);
 if(MIN)return;const jx=side>0?IR+THR:IL-THR,dirX=side>0?-1:1,my=ty;
 ctx.strokeStyle='#e9eef2';ctx.lineWidth=1.4;for(const o of [17,43]){ctx.beginPath();ctx.moveTo(jx+dirX*4,my+o);ctx.lineTo(jx+dirX*46,my+o+(y<ty?-3:3));ctx.stroke()}
 ctx.fillStyle='#3a3f44';ctx.beginPath();const fx=jx+dirX*70,fy=my+(y<ty?17:43);ctx.moveTo(fx,fy-2);ctx.lineTo(fx+dirX*12,fy);ctx.lineTo(fx,fy+2);ctx.fill();
 const by=y<ty?my-8:my+62;box(jx+dirX*22-6,by-4,12,8,1.5,'#f2c230','#7a5d00',.8);ctx.fillStyle='#2f3337';ctx.fillRect(jx+dirX*22-1,by-1,2,2)};
