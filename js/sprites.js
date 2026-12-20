// ---------- sprite art from the supplied asset sheets (assets/sp/*.webp, cut by tools; manifest assets/sp/manifest.json) ----------
// Trains (locos WAP-7/WAP-4/WAG, Vande Bharat cars, LHB and ICF coaches, WDM/WDS diesels, BOXN/BCN/tank/flat wagons), road vehicles
// (autos, taxis, cars, buses, vans, trucks), station room interiors, forecourt garden (steam loco display), platform amenities.
// Drawn through hooks: spCoach (draw.js drawTrain), spRoom (draw.js drawRoom), spVeh (fore.js drawVeh), drawFreight wrapper,
// fountain override, amenities via the footbridges wrapper. Falls back to the vector art while loading and in Minimal style.
const SPN=['wap7','wap4','wag','vb_front','vb_mid','vb_end','lhb_eog','lhb_a','lhb_b','lhb_c','icf_gen','icf_ac','icf_slr','wdm','wds','boxn','bcn','tank','flat',
 'auto','auto_b','taxi','car_w','car_s','bus_red','bus_white','bus_green','bus_long','van','truck','car_s2','car_w2','car_w3','car_r','car_g','car_gr','suv_w','suv_g',
 'park_ang','park_str','shelter','steam','fountain','planter','bench_s','statue','bush','palm',
 'r_ticket','r_lounge','r_food','r_cloak','r_parcel','r_security','r_crafts','r_pharmacy','r_books',
 'canopy','canopy_glass','fob','escalator','lift','stairs','ohe','gantry','signal','signal2','turnout','relay','bench','bench2','water','hydrant','bins','display','clock','kiosk','kiosk_open'];
const SP={};for(const n of SPN){const im=new Image();im.decoding='async';im.src='assets/sp/'+n+'.webp';SP[n]=im}
const spOk=n=>{const i=SP[n];return i&&i.complete&&i.naturalWidth>0&&!MIN};
// draw an image fitted to width w, centred vertically on cy; flip mirrors it horizontally
function spImg(n,x,cy,w,flip,hMax){const i=SP[n],h=Math.min(hMax||999,w*i.naturalHeight/i.naturalWidth);if(flip){ctx.save();ctx.translate(x+w,0);ctx.scale(-1,1);ctx.drawImage(i,0,cy-h/2,w,h);ctx.restore()}else ctx.drawImage(i,x,cy-h/2,w,h);return h}
function coachSprite(y,i,NC){const k=y.k,last=i===NC-1;
 if(y.special&&k==='royal')return null;
 if(k==='bullet'||k==='maglev'||y.mag)return i===0?'vb_front':last?'vb_end':'vb_mid';
 if(k==='commuter'||k==='local')return last||i===0?'icf_slr':i%3===1?'icf_ac':'icf_gen';
 if(k==='heritage')return i===0?'wds':'icf_gen';
 if(k==='sleeper')return i===0?'wap4':last?'icf_slr':'icf_ac';
 const loco=k==='intercity'||k==='double'?'wap4':'wap7';if(i===0)return loco;if(last)return 'lhb_eog';return ['lhb_a','lhb_b','lhb_c'][i%3]}
function spCoach(T,y,k,NC,x,Y,dr){const i=dr<0?k:NC-1-k,n=coachSprite(y,i,NC);if(!n||!spOk(n))return false;
 box(x+3,Y+8,121,34,6,'rgba(0,0,0,.16)');spImg(n,x,Y+22,123,dr>0,40);
 if(!/^(wap|wag|wd)/.test(n)&&typeof coachCode==='function'){const c=coachCode(y,i,NC);box(x+47,Y+26,28,9,2,'rgba(20,30,40,.8)');txt(c,x+61,Y+33,c.length>4?5.5:6.5,'#fff','center')}
 if(/^(wap|wag)/.test(n)&&T&&T.sched!=null){const no=trainNo(y,T.sched);box(x+40,Y+9,44,9,2,'rgba(17,22,26,.85)');txt(no,x+62,Y+16,6.5,'#ffd23f','center',700)}
 return true}
// freight and non-stop express rakes
{const _df3=drawFreight;drawFreight=function(T){const f=T.frt;if(!f||MIN||!spOk('wag'))return _df3(T);const Y0=T.y0+2,dr=T.dir;let x=f.x;
 const vb=f.exp&&/Vande/.test(f.cons||''),n=f.n||8,parts=[];
 if(f.exp){parts.push({w:vb?123:110,s:vb?'vb_front':'wap7'});for(let i=0;i<n;i++)parts.push({w:123,s:vb?(i===n-1?'vb_end':'vb_mid'):i===n-1?'lhb_eog':['lhb_a','lhb_b','lhb_c'][i%3]})}
 else{const lc=/^(WDG|WDM)/.test(f.loco||'')?(spOk('l_wdm3a')?'l_wdm3a':'wdm'):'wag';parts.push({w:104,s:lc});(f.cols||[]).forEach((c,i)=>parts.push({w:66,s:['boxn','bcn','tank','flat','w_hopper'][(i*7+(c||'').length)%(spOk('w_hopper')?5:4)]}))}
 if(dr>0)parts.reverse();
 for(const p of parts){const xr=advance(T.y0,x,p.w),yA=yardOff(T.y0,x),yB=yardOff(T.y0,xr);ctx.save();ctx.translate((x+xr)/2,Y0+20+(yA+yB)/2);ctx.rotate(Math.atan2(yB-yA,xr-x));ctx.translate(-(x+p.w/2),-(Y0+20));
  if(spOk(p.s))spImg(p.s,x,Y0+20,p.w,dr>0,40);else box(x,Y0,p.w,40,6,'#777');ctx.restore();x=advance(T.y0,xr,4)}}}
// station rooms: interior art inside the room, below its name row
const RSP={news:'r_books',lounge:'r_lounge',cafe:'r_food',mart:'r_pharmacy',bakery:'r_cloak',gift:'r_crafts',books:'r_parcel'};
function spRoom(o){const n=RSP[o.k];if(!n||!spOk(n))return false;const i=SP[n],x0=o.x+3,y0=o.y+19,w=o.w-6,h=o.h-22,s=Math.min(w/i.naturalWidth,h/i.naturalHeight),dw=i.naturalWidth*s,dh=i.naturalHeight*s;
 ctx.drawImage(i,x0+(w-dw)/2,y0+(h-dh)/2,dw,dh);return true}
// road vehicles (top-down sprites face up; the vehicle's frame faces +x)
const CARS=['car_w','car_s','car_s2','car_w2','car_w3','car_r','car_g','suv_w','suv_g','taxi'];
function spVeh(v){if(MIN)return false;let n,L,W2;
 if(v.k==='auto'){n=(v.c||'').length%2?'auto':'auto_b';L=20;W2=13}else if(v.k==='bus'){n=['bus_red','bus_white','bus_green','bus_long'][((v.id||0)+(v.c||'').length)%4];if(!spOk(n))return false;spImg(n,-29,0,58,false,22);return true}
 else if(v.k==='van'){n='van';L=28;W2=15}else{if(!v.spk)v.spk=CARS[Math.floor(Math.random()*CARS.length)];n=v.spk;L=24;W2=13}
 if(!spOk(n))return false;ctx.rotate(Math.PI/2);ctx.drawImage(SP[n],-W2/2,-L/2,W2,L);return true}
// garden: heritage steam loco on its plinth
{const _fn=fountain;fountain=function(x,y){if(!spOk('steam'))return _fn(x,y);spImg('steam',x-70,y,140,false,44);txt('Heritage steam loco',x,y+28,6.5,'#33691e','center',700)}}
// platform amenities on both islands (benches, kiosk, clock, water booth, bins), kept clear of escalators and footbridges
function amenityRow(yc){if(spOk('canopy_s'))return;const xs=[],blk=[...(LAY.e||[]),...(typeof FB==='function'?FB():[])];const items=['bench','kiosk_open','clock','water','bench','bins','bench2','kiosk','bench','display'];let j=0;
 for(let x=IL+50;x<IR-40;x+=58){if(blk.some(b=>Math.abs(b-x)<34))continue;const n=items[j++%items.length];if(!spOk(n))continue;const i=SP[n],h=n==='clock'?20:14,w=h*i.naturalWidth/i.naturalHeight;ctx.drawImage(i,x-w/2,yc-h/2,w,h)}}
{const _fb2=footbridges;footbridges=function(){try{if(!MIN){amenityRow(118);if(S.plat3)amenityRow(-72)}}catch(e){}return _fb2()}}
// forecourt: bus terminus (shelter + bus at the stand) and parking (bay tiles + parked cars by occupancy)
{const _dfo=drawFore;drawFore=function(){_dfo();if(MIN)return;try{
 const bus=FORE.find(o=>o.k==='bus'),pk=FORE.find(o=>o.k==='park');
 if(bus&&FL('bus')&&spOk('shelter')){const {x,y,w,h}=bus;box(x+3,y+18,w-6,h-21,4,'#cfd5d8');spImg('shelter',x+5,y+40,w-10,false,44);
  if(spOk('bus_red')){const n=['bus_red','bus_white','bus_green'][Math.floor(NOW()/45)%3];if(Math.floor(NOW()/15)%3!==2)spImg(n,x+18,y+h-24,w-36,false,38)}}
 if(pk&&FL('park')&&spOk('park_str')){const {x,y,w,h}=pk;box(x+3,y+18,w-6,h-21,4,'#9aa0a6');const tw=w-8,rows=[y+22,y+22+(h-26)/2];let th=0;for(const ry of rows)th=spImg('park_str',x+4,ry+(h-26)/4,tw,false,(h-26)/2);
  const p=typeof PK==='function'?PK():null,occ=p?Math.min(1,((p.cars.occupied||0)+(p.autos.occupied||0))/Math.max(1,p.cars.slots+p.autos.slots)):.5,bays=8,n=Math.round(occ*bays);
  for(let i=0;i<n;i++){const r=i<4?0:1,c=i%4,bw=tw/5,cxp=x+4+bw*(c+1),cyp=rows[r]+(h-26)/4,cn=CARS[(i*3+(S.city||0))%CARS.length];if(spOk(cn)){const cw=Math.min(bw*.62,14),ch=cw*1.85;ctx.drawImage(SP[cn],cxp-cw/2,cyp-ch/2,cw,ch)}}}}catch(e){}}}
// consistency: trees and plants from the sprite sheet instead of flat circles
{const _deco=deco;deco=function(k,x,y,s){s=s||1;const n=k==='palm'?'palm':k==='round'||k==='pine'||k==='bush'?'bush':null;if(!n||!spOk(n)||TH.wx==='snow')return _deco(k,x,y,s);
 const i=SP[n],h=(n==='palm'?30:24)*s,w=h*i.naturalWidth/i.naturalHeight;ctx.fillStyle='rgba(0,0,0,.16)';ctx.beginPath();ctx.ellipse(x+2,y+h*.32,w*.42,h*.16,0,0,7);ctx.fill();ctx.drawImage(i,x-w/2,y-h*.62,w,h)}}
// consistency: autos waiting in the Auto-rickshaw Bay
{const _dfo2=drawFore;drawFore=function(){_dfo2();if(MIN)return;try{const a=FORE.find(o=>o.k==='auto');if(!a||!FL('auto')||!spOk('auto'))return;const n=Math.min(6,2+FL('auto')*2),bw=(a.w-16)/6;
 for(let i=0;i<n;i++){const s=i%2?'auto_b':'auto',x=a.x+8+bw*(i+.5),y=a.y+a.h-30;ctx.drawImage(SP[s],x-7,y-12,14,24)}}catch(e){}}}
