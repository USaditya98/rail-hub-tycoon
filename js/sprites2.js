// ---------- second asset set: top-down canopies, footbridges, signals, people, station frontage, floor tiles ----------
// Loaded into SP (sprites.js). Hooks: canopy (full-length roof from canopy_s/canopy_g pieces), footbridges wrapper (fob_span over each
// bridge), sigHead (line.js: home sig_*/distant dsig_* by aspect), person (draw.js: passenger sprites with a walk cycle), floorImg
// (hall floor tile), outsideDecor wrapper (station portico at the entrance).
const SPN2=['canopy_s','canopy_t','canopy_g','fob_ramp','stair_head','esc_land','stairs_top','lift_roof','fob_span','sig_r','sig_y','sig_g','dsig_r','dsig_y','dsig_g','gantry2','ohe2',
 'st_roof','st_porch','st_facade','tile_plat','tile_floor','tile_floor2','tile_road','r_ticket2'];
const PPL=['porter','pax_m1','pax_f1','pax_m2','rpf','pax_f2','pax_biz','pax_old','cleaner'],PFR=[0,2,3,4];
for(const p of PPL)for(const f of PFR)SPN2.push(p+'_'+f);
for(const n of SPN2){const im=new Image();im.decoding='async';im.src='assets/sp/'+n+'.webp';SP[n]=im}
// canopy: corrugated roof pieces along the island, glass skylight in the middle, platform labels on top
{const _can=canopy;canopy=function(y0,y1){if(!spOk('canopy_s'))return _can(y0,y1);const x0=IL+28,x1=IR-28,h=y1-y0,seg=h*4.4,n=Math.max(1,Math.round((x1-x0)/seg)),w=(x1-x0)/n,mid=Math.floor(n/2);
 ctx.fillStyle='rgba(0,0,0,.18)';ctx.fillRect(x0+4,y0+5,x1-x0,h);
 for(let i=0;i<n;i++){const s=i===mid&&spOk('canopy_g')?'canopy_g':'canopy_s';ctx.drawImage(SP[s],x0+i*w,y0,w+1,h)}
 const top=y0<0?'4':'2',bot=y0<0?'3':'1';for(const [yy,nm] of [[y0+5.5,top],[y1-3,bot]]){box(W0/2-26,yy-6,52,8,2,'rgba(17,22,26,.85)');txt('PLATFORM '+nm,W0/2,yy-.3,5.6,'#e8f0f3','center',700)}}}
// footbridges: roofed truss deck over each bridge position
{const _fb3=footbridges;footbridges=function(){const r=_fb3();try{if(MIN||!spOk('fob_span'))return r;const xs=FB();if(!xs.length)return r;const top=S.plat3?-112:84,bot=206,len=bot-top,wd=30;
 for(const x of xs){ctx.save();ctx.translate(x,(top+bot)/2);ctx.rotate(Math.PI/2);ctx.drawImage(SP.fob_span,-len/2,-wd/2,len,wd);ctx.restore();
  if(spOk('stairs_top'))for(const yy of S.plat3?[-86,104]:[104]){const i=SP.stairs_top,h=26,w=h*i.naturalWidth/i.naturalHeight;ctx.drawImage(i,x-w/2-22,yy-h/2,w,h)}}}catch(e){}return r}}
// signals: sprite per aspect (distant signals carry the D plate)
{const _sh=sigHead;sigHead=function(x,y,a,lab){const d=/^D/.test(lab||''),n=(d?'dsig_':'sig_')+(a==='green'?'g':a==='yellow'?'y':'r');if(!spOk(n))return _sh(x,y,a,lab);
 const i=SP[n],h=d?26:30,w=h*i.naturalWidth/i.naturalHeight;ctx.drawImage(i,x-w/2,y+16-h,w,h);if(lab&&!d)txt(lab,x+w/2+2,y-6,6,'#e8f0f3','left',700)}}
// people: passenger sprites with a 4-frame walk cycle (row picked from the person's colour)
const PAX=['pax_m1','pax_f1','pax_m2','pax_f2','pax_biz','pax_old','pax_m1','pax_f2','porter'];
{const _ps=person;person=function(x,y,c,s,bag,a,vip){if(MIN)return _ps(x,y,c,s,bag,a,vip);let hsh=0;const cs=String(c||'');for(let i=0;i<cs.length;i++)hsh=(hsh*31+cs.charCodeAt(i))>>>0;
 const row=PAX[hsh%PAX.length],f=PMV?PFR[(Math.floor(simT*5+(x+y)*.21)%4+4)%4]:0,n=row+'_'+f;if(!spOk(n))return _ps(x,y,c,s,bag,a,vip);
 const i=SP[n],h=15,w=h*i.naturalWidth/i.naturalHeight;ctx.globalAlpha=a==null?1:a;ctx.fillStyle='rgba(0,0,0,.18)';ctx.beginPath();ctx.ellipse(x,y+4,3.6,1.6,0,0,7);ctx.fill();ctx.drawImage(i,x-w/2,y+4.5-h,w,h);ctx.globalAlpha=1}}
// hall floor: stone tile instead of the flat theme floor
{const _fi=floorImg,FT={};floorImg=function(t){if(MIN||!spOk('tile_floor'))return _fi(t);if(FT[t.name])return FT[t.name];const k=3,c=document.createElement('canvas');c.width=390*k;c.height=478*k;const g=c.getContext('2d');
 const ts=42*k;for(let y=0;y<c.height;y+=ts)for(let x=0;x<c.width;x+=ts)g.drawImage(SP.tile_floor,x,y,ts+1,ts+1);g.fillStyle='rgba(255,248,235,.10)';g.fillRect(0,0,c.width,c.height);return FT[t.name]=c}}
// station frontage: portico at the entrance
{const _od3=outsideDecor;outsideDecor=function(){_od3();try{if(MIN||!spOk('st_facade'))return;const i=SP.st_facade,w=210,h=w*i.naturalHeight/i.naturalWidth;ctx.drawImage(i,LAY.ent-w/2,690,w,h)}catch(e){}}}
// station roof over the hall when zoomed out (fades in below zoom 0.62; the hall stays open for management when zoomed in)
// and staff on duty: RPF patrols (RPF Post built) and cleaners sweeping the concourse (one per hired cleaner, max 3)
function staffSprite(row,x,y,moving,a){const f=moving?PFR[1+Math.floor(simT*5+x*.1)%3]:0,n=row+'_'+f;if(!spOk(n))return;const i=SP[n],h=15,w=h*i.naturalWidth/i.naturalHeight;
 ctx.globalAlpha=a==null?1:a;ctx.fillStyle='rgba(0,0,0,.2)';ctx.beginPath();ctx.ellipse(x,y+4,3.8,1.6,0,0,7);ctx.fill();ctx.drawImage(i,x-w/2,y+4.5-h,w,h);ctx.globalAlpha=1}
const pingpong=(t,a,b)=>{const L=b-a,u=((t%(2*L))+2*L)%(2*L);return a+(u<L?u:2*L-u)};
function drawStaff(){if(MIN)return;const t=simT*12;
 if(S.rpf){staffSprite('rpf',pingpong(t,40,360),640,true);staffSprite('rpf',pingpong(t*.8+150,IL+50,IR-50),112,true)}
 const nc=Math.min(3,S.cleaners||0);for(let i=0;i<nc;i++){const x=pingpong(t*.35+i*110,60,340),y=330+i*95;staffSprite('cleaner',x,y,true)}}
function drawRoof(){if(MIN||!spOk('st_roof'))return;const z=cam.z==null?1:cam.z,a=Math.max(0,Math.min(1,(.62-z)/.15));if(!a)return;
 ctx.globalAlpha=a;ctx.fillStyle='rgba(0,0,0,.22)';ctx.fillRect(10,212,390,480);const r=SP.st_roof,rh=400*r.naturalHeight/r.naturalWidth;ctx.drawImage(r,0,204,400,rh);
 if(spOk('st_porch')){const p=SP.st_porch,ph=400*p.naturalHeight/p.naturalWidth;ctx.drawImage(p,0,204+rh-6,400,ph);const rest=692-(204+rh-6+ph);if(rest>0){ctx.fillStyle='#a45a3c';ctx.fillRect(4,204+rh-6+ph,392,rest)}}
 box(W0/2-80,214,160,18,3,'rgba(17,22,26,.85)');txt(cityName(S.city).toUpperCase()+' JUNCTION',W0/2,226.5,10,'#ffd23f','center',700);ctx.globalAlpha=1}
{const _dw=drawWeather;drawWeather=function(){try{drawStaff();drawRoof()}catch(e){}return _dw()}}

// tiles: platform concrete (tile_plat below its tactile strip) and asphalt (tile_road) as world-anchored patterns
const TPAT={};
function tilePat(n,sx,sy,sw,sh,ww){if(TPAT[n])return TPAT[n];if(!spOk(n))return null;const k=4,wh=ww*sh/sw,c=document.createElement('canvas');c.width=Math.round(ww*k);c.height=Math.round(wh*k);
 c.getContext('2d').drawImage(SP[n],sx,sy,sw,sh,0,0,c.width,c.height);const p=ctx.createPattern(c,'repeat');if(p.setTransform)p.setTransform(new DOMMatrix().scale(1/k));return TPAT[n]=p}
{const _pf=platFill;platFill=function(){return (!MIN&&tilePat('tile_plat',0,82,250,167,46))||_pf()}}
{const _rf=roadFill;roadFill=function(c){return (!MIN&&tilePat('tile_road',22,0,204,249,44))||_rf(c)}}

// overhead line: portal gantries (gantry2) across both mains and cantilever masts (ohe2) outside the station, drawn above trains
{const _wf=wireFor;wireFor=function(y){if(!((y===10||y===-50)&&spOk('ohe2')))return _wf(y);
 ctx.strokeStyle='rgba(40,50,58,.3)';ctx.lineWidth=.8;ctx.beginPath();ctx.moveTo(view.L,y+30);ctx.lineTo(view.R,y+30);ctx.stroke();
 const L=Math.max(view.L,IL),R=Math.min(view.R,IR);for(let x=Math.floor(L/120)*120+60;x<R;x+=120){box(x-2,y+1,4,4,1,'#546e7a');ctx.beginPath();ctx.moveTo(x,y+3);ctx.lineTo(x,y+30);ctx.stroke()}}}
function rotImg(n,cx,cy,len,th,ang,flip){const i=SP[n];ctx.save();ctx.translate(cx,cy);ctx.rotate(ang);if(flip)ctx.scale(1,-1);ctx.drawImage(i,-len/2,-th/2,len,th);ctx.restore()}
function oheMasts(){if(!spOk('ohe2')||!spOk('gantry2'))return;const g=typeof THR==='number'?THR:560,aL=IL-g-60,aR=IR+g+60;
 for(let x=Math.floor(view.L/120)*120;x<view.R+120;x+=120){if(x>aL&&x<aR)continue;
  if(((x/120)%4+4)%4===0){rotImg('gantry2',x,10,150,20,Math.PI/2);continue}
  rotImg('ohe2',x,-34,54,22,Math.PI/2);rotImg('ohe2',x,54,54,22,-Math.PI/2,true)}}
{const _fb2=footbridges;footbridges=function(){const r=_fb2.apply(this,arguments);try{if(!MIN)oheMasts()}catch(e){}return r}}
