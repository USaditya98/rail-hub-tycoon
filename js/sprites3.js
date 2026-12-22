// ---------- third asset set: 4-direction people and staff, seated/waiting groups, station buildings, platform furniture,
// track gang, forecourt vehicles, smoke/steam, headlights, rain ripples ----------
// Sheets in assets/src (people4, sitting, buildings2, furniture, trackyard, trains2, forecourt2, effects) cut into assets/sp.
const SPN3=["grp_a", "grp_fam", "sit4", "sit1", "sit2", "sit3", "sit_case", "sit_mat", "sit_lounge", "wait1", "wait2", "wait3", "grp_b", "b_smo", "b_cabin", "b_rpf", "b_parcel", "b_quarters", "b_toilet", "b_wtower", "b_subst", "b_smo_n", "b_roof_n", "f_ind2", "f_board", "f_cctv", "f_ind1", "f_tte", "f_sign", "f_enq", "f_ramp", "f_trolley", "f_trolley_l", "f_parcel", "f_fire", "f_taps", "f_bin_b", "f_bin_g", "f_tactile", "t_turn", "t_buffer", "t_lc_open", "t_lc_shut", "t_tower", "t_pway", "t_point", "t_sb_round", "t_sb_warn", "t_sb_blank", "t_flag_r", "t_flag_g", "t_man1", "t_man2", "t_barrier", "t_lamp_r", "t_lamp_g", "l_wdm3a", "c_yel", "w_hopper", "c_lhb_r", "c_icf_b", "panto_up", "panto_dn", "v_booth", "v_amb", "v_jeep", "v_truck", "v_mail", "bk_r", "bk_y", "sc_r", "sc_y", "pk_t1", "cr1", "cr2", "bk_b", "bk_k", "sc_b", "sc_w", "pk_t2", "cart_tea", "au_shelter", "cart_snack", "cart_fruit", "cart_dosa", "banyan", "sign_taxi", "sign_bus", "q_man_0", "q_man_1", "q_man_2", "q_man_3", "q_man_4", "q_man_5", "q_man_6", "q_man_7", "q_wom_0", "q_wom_1", "q_wom_2", "q_wom_3", "q_wom_4", "q_wom_5", "q_wom_6", "q_wom_7", "q_eld_0", "q_eld_1", "q_eld_2", "q_eld_3", "q_eld_4", "q_eld_5", "q_eld_6", "q_eld_7", "q_stu_0", "q_stu_1", "q_stu_2", "q_stu_3", "q_stu_4", "q_stu_5", "q_stu_6", "q_stu_7", "q_biz_0", "q_biz_1", "q_biz_2", "q_biz_3", "q_biz_4", "q_biz_5", "q_biz_6", "q_biz_7", "q_por_0", "q_por_1", "q_por_2", "q_por_3", "q_por_4", "q_por_5", "q_por_6", "q_por_7", "q_rpf_0", "q_rpf_1", "q_rpf_2", "q_rpf_3", "q_rpf_4", "q_rpf_5", "q_rpf_6", "q_rpf_7", "q_cln_0", "q_cln_1", "q_cln_2", "q_cln_3", "q_cln_4", "q_cln_5", "q_cln_6", "q_cln_7", "q_tte_0", "q_tte_1", "q_tte_2", "q_tte_3", "q_tte_4", "q_tte_5", "q_tte_6", "q_tte_7", "q_stm_0", "q_stm_1", "q_stm_2", "q_stm_3", "q_stm_4", "q_stm_5", "q_stm_6", "q_stm_7", "q_lp_0", "q_lp_1", "q_lp_2", "q_lp_3", "q_lp_4", "q_lp_5", "q_lp_6", "q_lp_7", "q_ven_0", "q_ven_1", "q_ven_2", "q_ven_3", "q_ven_4", "q_ven_5", "q_ven_6", "q_ven_7", "q_whl_0", "q_whl_1", "q_whl_2", "q_whl_3", "q_whl_4", "q_whl_5", "q_whl_6", "q_whl_7", "e_rain_0", "e_rain_1", "e_rain_2", "e_rain_3", "e_rain_4", "e_rain_5", "e_rain_6", "e_rain_7", "e_rain_8", "e_rain_9", "e_rain_10", "e_fog_0", "e_fog_1", "e_fog_2", "e_fog_3", "e_fog_4", "e_fog_5", "e_fog_6", "e_steam_0", "e_steam_1", "e_steam_2", "e_steam_3", "e_steam_4", "e_steam_5", "e_steam_6", "e_steam_7", "e_steam_8", "e_dsl_0", "e_dsl_1", "e_dsl_2", "e_dsl_3", "e_dsl_4", "e_dsl_5", "e_dsl_6", "e_dsl_7", "e_dsl_8", "e_spark_0", "e_spark_1", "e_spark_2", "e_spark_3", "e_spark_4", "e_spark_5", "e_spark_6", "e_spark_7", "e_ico_0", "e_ico_1", "e_ico_2", "e_ico_3", "e_ico_4", "e_ico_5", "e_ico_6", "e_ico_7", "e_ico_8", "e_ico_9", "e_ico_10", "e_ico_11", "e_hl_0"];
for(const n of SPN3){const im=new Image();im.decoding='async';im.src='assets/sp/'+n+'.webp';SP[n]=im}
const sp3=(n,x,y,w,a,flip)=>{if(!spOk(n))return 0;const i=SP[n],h=w*i.naturalHeight/i.naturalWidth;ctx.globalAlpha=a==null?1:a;
 if(flip){ctx.save();ctx.translate(x,0);ctx.scale(-1,1);ctx.drawImage(i,-w/2,y-h,w,h);ctx.restore()}else ctx.drawImage(i,x-w/2,y-h,w,h);ctx.globalAlpha=1;return h};
function nightAmt(){if(SET().night===0||MIN)return 0;const hh=((NOW()/60)%24+24)%24;return Math.max(TH.night||0,hh<5?.4:hh<6.5?.4*(6.5-hh)/1.5:hh<18.5?0:hh<20.5?.4*(hh-18.5)/2:.4)}

// people in four directions (PDIR from draw.js: 0 down/front, 1 up/back, 2 left, 3 right). Columns: 0/1 front stand/walk,
// 2/3 back stand/walk, 4/5 side stand/walk (facing left; mirrored for right). Front/back walks mirror the walk frame for the other step.
const QT=['man','wom','eld','stu','biz','man','wom','stu','biz','eld','por','wom','man'];
function qDraw(type,x,y,dir,mv,a,h){const st=mv?Math.floor(simT*4.5+(x*.13+y*.07))%4:0;let c,fl=false;
 if(dir===2||dir===3){c=st%2?5:4;fl=dir===3}else{c=(dir===1?2:0)+(st%2);fl=st===3}
 const n='q_'+type+'_'+c;if(!spOk(n))return false;const i=SP[n],hh=h||16,w=hh*i.naturalWidth/i.naturalHeight;ctx.globalAlpha=a==null?1:a;
 ctx.fillStyle='rgba(0,0,0,.18)';ctx.beginPath();ctx.ellipse(x,y+4,type==='whl'?6:3.6,1.6,0,0,7);ctx.fill();
 if(fl){ctx.save();ctx.translate(x,0);ctx.scale(-1,1);ctx.drawImage(i,-w/2,y+4.5-hh,w,hh);ctx.restore()}else ctx.drawImage(i,x-w/2,y+4.5-hh,w,hh);ctx.globalAlpha=1;return true}
{const _p3=person;person=function(x,y,c,s,bag,a,vip){if(MIN)return _p3(x,y,c,s,bag,a,vip);let hsh=0;const cs=String(c||'')+(s||'');for(let i=0;i<cs.length;i++)hsh=(hsh*31+cs.charCodeAt(i))>>>0;
 const t=hsh%61===7?'whl':QT[hsh%QT.length];if(!qDraw(t,x,y,PDIR,PMV,a,t==='whl'?15:16))return _p3(x,y,c,s,bag,a,vip)}}
// staff on duty
const ppDir=(t,a,b)=>{const L=b-a,u=((t%(2*L))+2*L)%(2*L);return u<L?3:2};
drawStaff=function(){if(MIN)return;const t=simT*12,sv=typeof svcOpen!=='function'||svcOpen();
 if(S.rpf){qDraw('rpf',pingpong(t,40,360),640,ppDir(t,40,360),true);qDraw('rpf',pingpong(t*.8+150,IL+50,IR-50),112,ppDir(t*.8+150,IL+50,IR-50),true)}
 const nc=Math.min(3,S.cleaners||0);for(let i=0;i<nc;i++){const tt=t*.35+i*110;qDraw('cln',pingpong(tt,60,340),330+i*95,ppDir(tt,60,340),true)}
 if(S.smo)qDraw('stm',pingpong(t*.3,IL+120,IR-120),128,ppDir(t*.3,IL+120,IR-120),true);
 for(const [T,yy] of [[TA,98],[TB,82],[TC,-62],[TD,-108]])if(T&&T.st==='stop'&&opened(T))qDraw('tte',(IL+IR)/2+(T===TA||T===TD?-46:46),yy,0,false);
 if(sv){qDraw('por',pingpong(t*.55+40,IL+30,IR-30),90,ppDir(t*.55+40,IL+30,IR-30),true);
  if(S.plat3&&Object.values(S.rooms||{}).some(Boolean))qDraw('ven',pingpong(t*.4+80,IL+40,IR-40),-80,ppDir(t*.4+80,IL+40,IR-40),true)}}

// seated and waiting groups on the islands, more as the crowd grows
const GSP=['sit1','wait1','grp_b','sit2','sit_case','wait2','sit3','grp_a','sit_mat','wait3','sit4','grp_fam','sit_lounge'];
function islandCrowd(){let a=0,b=0;for(const r of riders)if(r.st==='plat'){if(r.isl===2)b++;else a++}return [a,b]}
function drawGroups(){const [a,b]=islandCrowd(),xs=[IL+70,IR-70,IL+150,IR-150,W0/2-40,W0/2+40,IL+230,IR-230];
 for(const [n,yb,ok] of [[a,128,true],[b,-58,S.plat3]]){if(!ok)continue;const g=Math.min(xs.length,Math.floor(n/5));
  for(let i=0;i<g;i++){const s=GSP[(i*5+(yb>0?0:3))%GSP.length],w=/^sit[1-4]$/.test(s)?26:/grp/.test(s)?24:/sit_/.test(s)?20:9;sp3(s,xs[i],yb,w)}}}

// platform furniture (drawn above the canopy, like the passengers)
function drawFurniture(){for(const [y0,ok,i1] of [[70,true,true],[-120,S.plat3,false]]){if(!ok)continue;const cy=y0+35;
 sp3('f_ind1',IL+60,cy-6,28);sp3('f_ind1',IR-60,cy-6,28);sp3('f_bin_g',IL+104,y0+64,6);sp3('f_bin_b',IL+111,y0+64,6);sp3('f_fire',IR-104,y0+64,13);
 sp3('f_cctv',W0/2-118,y0+30,6);sp3('f_trolley_l',IL+22,y0+30,15);
 if(i1){sp3('f_tte',W0/2+118,y0+66,15);sp3('f_parcel',IR-24,y0+30,17)}else sp3('f_taps',IL+30,y0+66,17)}}

// railway buildings along the line east of the station and the permanent-way gang to the west
function lineBuildings(){if(MIN)return;const E=IR+(typeof THR==='number'?THR:560),n=nightAmt()>.15;
 const B=[['b_cabin',E+150,150,64],['b_subst',E+420,172,104],['b_wtower',E+610,166,46],['b_quarters',E+800,176,104]];
 for(const [s,x,y,w] of B)if(x>view.L-120&&x<view.R+120)sp3(s,x,y,w);
 if(view.L<E+160&&view.R>E+100){box(E+124,154,52,9,2,'rgba(17,22,26,.8)');txt('SIGNAL CABIN',E+150,160.5,5.5,'#ffd23f','center',700)}
 const W=IL-(typeof THR==='number'?THR:560)-560;if(W>view.L-150&&W<view.R+150){sp3('t_pway',W,140,70);sp3('t_barrier',W+52,128,16);sp3('t_flag_r',W-44,92,9);
  sp3(Math.floor(simT*2)%2?'t_man1':'t_man2',W+20,108,13);sp3('t_man2',W-18,110,13,1,true);sp3('t_sb_warn',W-80,90,5)}
 if(view.R>E+20&&view.L<E+60)sp3('t_sb_round',E+40,-60,5)}

// forecourt: taxi booth, rickshaws, auto shelter, signs, food carts, two-wheelers, police jeep
function foreSprites(){if(MIN)return;
 if(FL('auto')){sp3('au_shelter',-110,300,44);sp3('v_booth',-30,300,16);sp3('cr1',-140,350,15);sp3('cr2',-124,352,15,1,true);sp3('sign_taxi',-22,262,10)}
 if(FL('bus'))sp3('sign_bus',-22,404,6);
 try{const P=PK();if(P.built){const n=Math.min(12,Math.round((P.twoWheelers?P.twoWheelers.occupied/(P.twoWheelers.slots||1):.5)*12)),B=['bk_r','sc_y','bk_b','sc_w','bk_k','sc_r','bk_y','sc_b'];
  for(let i=0;i<n;i++)sp3(B[i%8],-150+i*11.5,676,12)}}catch(e){}
 if(S.rpf)sp3('v_jeep',570,812,28)}

// smoke, steam and headlights. Loco positions are captured from spImg (device space) and turned into world particles.
const LOCOQ=[],PFX=[];let pfxT=0;
{const _si=spImg;spImg=function(n,x,cy,w,flip,hMax){const h=_si(n,x,cy,w,flip,hMax);try{if(!MIN&&/^(wdm|wds|l_wdm3a|steam)$/.test(n)){const m=ctx.getTransform(),ex=flip?x+w*.72:x+w*.28,ey=cy-h/2+2;
  LOCOQ.push({p:m.transformPoint(new DOMPoint(ex,ey)),k:n==='steam'?'steam':'dsl'})}}catch(e){}return h}}
function smokeTick(){const B=ctx.getTransform().inverse(),dt=Math.max(0,Math.min(.2,simT-pfxT));pfxT=simT;
 for(const q of LOCOQ){if(Math.random()<(q.k==='steam'?.06:.12)*Math.min(4,dt*60)){const w=B.transformPoint(q.p);PFX.push({x:w.x,y:w.y,t:0,k:q.k,vx:(Math.random()-.5)*6,s:.7+Math.random()*.6})}}LOCOQ.length=0;
 for(let i=PFX.length-1;i>=0;i--){const p=PFX[i];p.t+=dt;p.x+=p.vx*dt+4*dt;p.y-=10*dt;if(p.t>2.2)PFX.splice(i,1)}if(PFX.length>160)PFX.splice(0,PFX.length-160)}
const DKC={};function darkFx(n){if(DKC[n])return DKC[n];const i=SP[n],c=document.createElement('canvas');c.width=i.naturalWidth;c.height=i.naturalHeight;const g=c.getContext('2d');
 g.drawImage(i,0,0);g.globalCompositeOperation='source-atop';g.fillStyle='rgba(38,38,40,.62)';g.fillRect(0,0,c.width,c.height);return DKC[n]=c}
function drawSmoke(){for(const p of PFX){const f=Math.min(8,Math.floor(p.t/2.2*9)),n=(p.k==='steam'?'e_steam_':'e_dsl_')+f;if(!spOk(n))continue;
 const img=p.k==='dsl'?darkFx(n):SP[n],w=(8+p.t*10)*p.s,h=w*img.height/img.width;ctx.globalAlpha=Math.max(0,.85-p.t/2.6);ctx.drawImage(img,p.x-w/2,p.y-h,w,h)}ctx.globalAlpha=1}
// headlight beams: the night overlay calls glow() at each train's nose
{const _gl=glow;glow=function(x,y,r,c,a){const res=_gl(x,y,r,c,a);try{if(r===60&&c==='rgba(255,240,180,1)'&&spOk('e_hl_0')){const T=TR.find(t=>Math.abs(t.y0+22-y)<.5&&t.st!=='away');if(T){const i=SP.e_hl_0,w=150,h=w*i.naturalHeight/i.naturalWidth;
  ctx.save();ctx.globalAlpha=.75;ctx.translate(x,y);if(T.dir<0)ctx.scale(-1,1);ctx.drawImage(i,-6,-h/2,w,h);ctx.restore()}}}catch(e){}return res}}
// rain: splash ripples on the plaza and platform ends while it rains
function rainFx(){if(SET().wx===0||wxKind()!=='rain')return;for(let i=0;i<14;i++){const x=((i*97)%420)-10,y=i%2?700+(i*37)%110:i%3?104:-86,f=5+((Math.floor(simT*3)+i)%5),n='e_rain_'+f;if(spOk(n))sp3(n,x,y,9,.7)}}

{const _dw3=drawWeather;drawWeather=function(){try{if(!MIN){smokeTick();drawSmoke();drawFurniture();drawGroups();rainFx()}}catch(e){}return _dw3()}}
{const _od3=outsideDecor;outsideDecor=function(){_od3();try{lineBuildings()}catch(e){}}}
{const _fd3=drawFore;drawFore=function(){const r=_fd3.apply(this,arguments);try{foreSprites()}catch(e){}return r}}
// Station Master office and RPF post buildings (ops3 office())
{const _of=office;office=function(x,y,w,name,col){const s=/RPF/.test(name)?'b_rpf':(nightAmt()>.15&&spOk('b_smo_n')?'b_smo_n':'b_smo');if(!spOk(s))return _of(x,y,w,name,col);
 sp3(s,x+w/2,y+42,w+8);box(x+w/2-30,y+42,60,8,2,'rgba(17,22,26,.82)');txt(name.replace(' / OPS',''),x+w/2,y+48,5,'#ffd23f','center',700)}}

// ---------- consistent facility styling: interiors fill the room, compact dark name tags, paved forecourt areas ----------
function tag(x,y,name,lv){const w=name.length*4.7+(lv?30:12);box(x,y,w,13,3,'rgba(17,22,26,.86)');txt(name,x+5,y+9.4,7.5,'#e8eef1','left',700);if(lv)txt('L'+lv,x+w-5,y+9.4,7,'#ffd23f','right',700)}
foreLabel=function(o,l){tag(o.x+5,o.y+5,o.name,l)};
{const _dr=drawRoom;drawRoom=function(o){const lv=S.rooms[o.k],n=typeof RSP!=='undefined'&&RSP[o.k];if(lv&&!MIN&&!n&&ROOMS.includes(o)&&spOk('f_taps')){roomPlain(o,lv);return}if(!lv||MIN||!n||!spOk(n))return _dr(o);
 const i=SP[n],s=Math.max(o.w/i.naturalWidth,o.h/i.naturalHeight),dw=i.naturalWidth*s,dh=i.naturalHeight*s;
 box(o.x+2,o.y+3,o.w,o.h,4,'rgba(0,0,0,.25)');ctx.save();rr(o.x,o.y,o.w,o.h,4);ctx.clip();ctx.fillStyle='#2a3238';ctx.fillRect(o.x,o.y,o.w,o.h);
 ctx.drawImage(i,o.x+(o.w-dw)/2,o.y+(o.h-dh)/2,dw,dh);ctx.fillStyle='rgba(10,16,20,.10)';ctx.fillRect(o.x,o.y,o.w,o.h);ctx.restore();
 box(o.x,o.y,o.w,o.h,4,null,'#1b252b',2);tag(o.x+5,o.y+5,o.name,lv);
 if(!shopOpen()){const cx=o.x+o.w/2,cy=o.y+o.h/2;box(o.x,o.y,o.w,o.h,4,'rgba(12,18,22,.62)');txt('Closed',cx,cy-2,11,'#fff','center',700);txt('Opens '+hm(OPS().sa),cx,cy+12,8,'#cfd8dc','center')}}}
function roomPlain(o,lv){box(o.x+2,o.y+3,o.w,o.h,4,'rgba(0,0,0,.25)');box(o.x,o.y,o.w,o.h,4,paveFill(),'#1b252b',2);box(o.x+6,o.y+22,o.w-12,3,1,'#37474f');
 sp3('f_taps',o.x+o.w*.36,o.y+o.h*.72,o.w*.5);sp3('f_bin_g',o.x+o.w*.78,o.y+o.h*.72,9);sp3('f_bin_b',o.x+o.w*.86,o.y+o.h*.72,9);box(o.x+o.w-34,o.y+o.h-24,26,14,2,'rgba(17,22,26,.85)');txt('WC',o.x+o.w-21,o.y+o.h-14,7,'#ffd23f','center',700);tag(o.x+5,o.y+5,o.name,lv);
 if(!shopOpen()){box(o.x,o.y,o.w,o.h,4,'rgba(12,18,22,.62)');txt('Closed',o.x+o.w/2,o.y+o.h/2,11,'#fff','center',700)}}
// plaza kiosks: food carts when open, slate placeholders when not
{const _dk=drawKiosk;drawKiosk=function(o){if(MIN||!spOk('cart_tea'))return _dk(o);const lv=S.rooms[o.k],{x,y,w,h}=o,cx=x+w/2,i=KIOSKS.indexOf(o);
 if(!lv){box(x,y,w,h,3,'rgba(38,52,60,.28)','rgba(125,143,151,.8)',1);txt(o.name,cx,y+11,6.5,'#e3eaed','center',700);const can=S.coins>=o.unlock;box(cx-24,y+h-18,48,13,3,can?'#1f3540':'#5d6f78');txt('₹'+fmt(o.unlock),cx,y+h-8.5,7.5,can?'#ffd23f':'#e3eaed','center',700);return}
 sp3(['cart_tea','cart_snack','cart_dosa','cart_fruit'][i%4],cx,y+h,Math.min(w,h*1.1));tag(x,y-6,o.name,lv)}}
const PAVE={};function paveFill(){if(PAVE.p||!spOk('tile_floor'))return PAVE.p||'#4a5258';const k=3,c=document.createElement('canvas');c.width=c.height=36*k;const g=c.getContext('2d');g.drawImage(SP.tile_floor,0,0,c.width,c.height);g.fillStyle='rgba(30,36,40,.28)';g.fillRect(0,0,c.width,c.height);
 const p=ctx.createPattern(c,'repeat');if(p.setTransform)p.setTransform(new DOMMatrix().scale(1/k));return PAVE.p=p}
const ADS=[['FILTER COFFEE','since 1952'],['SILK SAREES','pure Mysore silk'],['HOME LOANS','8.4% p.a.'],['5G MOBILE','unlimited data']];
function foreAreas(){if(MIN)return;for(const o of FORE){const l=FL(o.k);if(!l||o.x+o.w<view.L-10||o.x>view.R+10)continue;const cx=o.x+o.w/2;
 if(o.k==='food'&&spOk('cart_tea')){box(o.x,o.y,o.w,o.h,4,paveFill(),'#1b252b',1.5);['cart_tea','cart_snack','cart_dosa','cart_fruit'].forEach((c,i)=>sp3(c,o.x+20+i*35,o.y+56,30));
  for(const t of ftables(l)){circ(t[0],t[1]+1.5,8,'rgba(0,0,0,.25)');circ(t[0],t[1],7,'#6d4c41');circ(t[0],t[1],5.2,'#8d6e63');for(const dx of [-12,12])box(t[0]+dx-3,t[1]-3,6,6,1.5,'#455a64')}tag(o.x+5,o.y+5,o.name,l)}
 else if(o.k==='cloak'&&spOk('f_enq')){box(o.x,o.y,o.w,o.h,4,paveFill(),'#1b252b',1.5);box(o.x+8,o.y+22,o.w-16,4,1,'#37474f');sp3('f_enq',cx,o.y+66,52);
  for(let i=0;i<Math.min(3,1+Math.floor(l/3));i++)sp3('f_trolley_l',o.x+22+i*24,o.y+o.h-8,20);sp3('f_parcel',o.x+o.w-26,o.y+o.h-8,24);tag(o.x+5,o.y+5,o.name,l)}
 else if(o.k==='ads'){const n=Math.min(4,1+Math.floor(l/4));box(o.x,o.y,o.w,o.h,4,TH.ground);box(o.x,o.y,o.w,o.h,4,'rgba(20,30,36,.18)','#1b252b',1);
  for(let i=0;i<4;i++){const bx=o.x+38+(i%2)*68,by=o.y+30+Math.floor(i/2)*62,on=i<n;box(bx-16,by+30,3,16,1,'#5d6b73');box(bx+13,by+30,3,16,1,'#5d6b73');box(bx-29,by+2,60,30,2,'rgba(0,0,0,.25)');
   box(bx-30,by,60,30,2,on?'#1c2429':'#3a464d','#5d6b73',1.5);
   if(on){const [a,b]=ADS[(i+adShift)%4];ctx.fillStyle='#ffd23f';ctx.fillRect(bx-30,by+24,60,2);txt(a,bx,by+13,7,'#f1f5f7','center',700);txt(b,bx,by+21,5.5,'#ffd23f','center')}else txt('TO LET',bx,by+18,6.5,'#90a4ae','center',700)}tag(o.x+5,o.y+5,o.name,l)}}}
{const _fd4=drawFore;drawFore=function(){const r=_fd4.apply(this,arguments);try{foreAreas()}catch(e){}return r}}
{const _rg=rangoli;rangoli=function(){if(MIN)return _rg.apply(this,arguments)}}
// hall amenities: bench sprites instead of blue seat grids, a dark WC sign instead of the white card
{const _am=drawAmenities;drawAmenities=function(){if(MIN||!spOk('sit1'))return _am();for(const a of amenities()){if(a.kind==='seats'){sp3('sit1',a.x+a.w/2,a.y+a.h*.5,a.w);sp3('sit3',a.x+a.w/2,a.y+a.h,a.w)}
 else{box(a.x,a.y,a.w,a.h,3,'#2a3238','#1b252b',1.5);box(a.x+a.w/2-12,a.y+a.h/2-7,24,14,2,'rgba(17,22,26,.9)');txt('WC',a.x+a.w/2,a.y+a.h/2+3,7.5,'#ffd23f','center',700)}}}}
