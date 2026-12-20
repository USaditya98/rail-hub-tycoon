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
 const row=PAX[hsh%PAX.length],f=PFR[(Math.floor(simT*5+(x+y)*.21)%4+4)%4],n=row+'_'+f;if(!spOk(n))return _ps(x,y,c,s,bag,a,vip);
 const i=SP[n],h=15,w=h*i.naturalWidth/i.naturalHeight;ctx.globalAlpha=a==null?1:a;ctx.fillStyle='rgba(0,0,0,.18)';ctx.beginPath();ctx.ellipse(x,y+4,3.6,1.6,0,0,7);ctx.fill();ctx.drawImage(i,x-w/2,y+4.5-h,w,h);ctx.globalAlpha=1}}
// hall floor: stone tile instead of the flat theme floor
{const _fi=floorImg,FT={};floorImg=function(t){if(MIN||!spOk('tile_floor'))return _fi(t);if(FT[t.name])return FT[t.name];const k=3,c=document.createElement('canvas');c.width=390*k;c.height=478*k;const g=c.getContext('2d');
 const ts=42*k;for(let y=0;y<c.height;y+=ts)for(let x=0;x<c.width;x+=ts)g.drawImage(SP.tile_floor,x,y,ts+1,ts+1);g.fillStyle='rgba(255,248,235,.10)';g.fillRect(0,0,c.width,c.height);return FT[t.name]=c}}
// station frontage: portico at the entrance
{const _od3=outsideDecor;outsideDecor=function(){_od3();try{if(MIN||!spOk('st_facade'))return;const i=SP.st_facade,w=210,h=w*i.naturalHeight/i.naturalWidth;ctx.drawImage(i,LAY.ent-w/2,690,w,h)}catch(e){}}}
