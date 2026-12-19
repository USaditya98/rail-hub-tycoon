// ---------- Indian Railways locomotives (codes: gauge W/Y/Z/N, power A/C/D/…, role P/G/M/S/U) ----------
// Each train type runs behind a locomotive (S.tcfg[k].loco). Specs drive acceleration (out of the platform), running-map speed,
// wear, running cost (fuel, regen braking, head-on generation) and a mood lift for steam. Freight gets goods locos.
const LOCOS=[
 ['WAP-1','e','Passenger',3760,130,{gauge:'W',st:'limited',wc:'Co-Co',n:'Older express engine, still in limited service'}],
 ['WAP-4','e','Passenger',5350,140,{gauge:'W',wc:'Co-Co',kg:112,te:302,n:'Classic express/mail workhorse'}],
 ['WAP-5','e','Passenger',6000,160,{gauge:'W',wc:'Bo-Bo',regen:1,hog:1,n:'High-speed Bo-Bo engine (Shatabdi, Gatimaan)'}],
 ['WAP-7','e','Passenger',6350,140,{gauge:'W',wc:'Co-Co',kg:123,te:322.4,regen:1,hog:1,n:"India's primary modern passenger engine"}],
 ['WAG-5','e','Goods',3900,80,{gauge:'W',n:'Older freight class'}],['WAG-7','e','Goods',5000,100,{gauge:'W',n:'Heavy freight workhorse'}],
 ['WAG-9','e','Goods',6000,100,{gauge:'W',regen:1,n:'Backbone of Indian freight'}],['WAG-9HH','e','Goods',9000,100,{gauge:'W',regen:1,n:'High-power freight'}],
 ['WAG-12B','e','Goods',12000,120,{gauge:'W',regen:1,wc:'2(Bo-Bo)',n:'Alstom twin-section heavy freight'}],['WAG D-9','e','Goods',9000,120,{gauge:'W',regen:1,n:'Siemens 9,000 hp freight'}],
 ['WCAG-1','x','Goods',4800,100,{gauge:'W',n:'Dual DC/AC freight'}],['WDAP-5','x','Passenger',5500,140,{gauge:'W',st:'trials',regen:1,hog:1,n:'Dual diesel / AC electric'}],
 ['WDM-3A','d','Mixed',3100,120,{gauge:'W',kg:113,acc:.68,wear:1.15,n:'Upgraded WDM-2 for branch and express lines'}],['WDM-3D','d','Mixed',3300,120,{gauge:'W',n:'Later ALCo-design mixed loco'}],
 ['WDP-3A','d','Passenger',3100,130,{gauge:'W',n:'Dual-cab passenger diesel'}],['WDP-4D','d','Passenger',4500,135,{gauge:'W',kg:123,te:429.4,acc:.72,wear:1.05,n:'Modern dual-cab EMD passenger diesel'}],
 ['WDG-4','d','Goods',4500,100,{gauge:'W',acc:.55,wear:1.2,n:'Main modern EMD freight diesel'}],['WDG-4G','d','Goods',4500,100,{gauge:'W',n:'GE Evolution freight diesel'}],['WDG-6G','d','Goods',6000,100,{gauge:'W',n:'GE 6,000 hp heavy freight'}],
 ['WP','s','Passenger',1500,105,{gauge:'W',st:'heritage',wc:'4-6-2',acc:.48,wear:1.45,mood:.8,n:'Iconic express passenger steam loco'}],
 ['WG','s','Goods',1600,75,{gauge:'W',st:'heritage',acc:.4,wear:1.5,n:'Heavy freight steam loco'}],
 ['MEMU','u','Commuter',3200,110,{regen:1,hog:1,acc:1.1,wear:1,n:'Fast off the mark for suburban stops'}],
 ['EMU / DEMU','u','Commuter',2400,100,{n:'Motors under the coaches for frequent stops'}],
 ['Vande Bharat','u','Semi-High-Speed Passenger',6400,160,{regen:1,hog:1,acc:1.05,n:'Semi-high-speed EMU (Train 18)'}]
].map(([c,cat,role,hp,v,o])=>({c,cat,role,hp,v,gauge:o.gauge||'W',st:o.st||'in_service',wc:o.wc||'',regen:!!o.regen,hog:!!o.hog,
  acc:o.acc??({e:.8,x:.75,d:.66,s:.45,u:1.05}[cat]),wear:o.wear??({e:1,x:1.05,d:1.12,s:1.45,u:1}[cat]),mood:o.mood||0,n:o.n}));
const CAT_N={e:'AC electric',x:'Dual mode',d:'Diesel',s:'Steam',u:'Multiple unit'};
const LOCO_DEF={commuter:'MEMU',local:'EMU / DEMU',express:'WAP-4',intercity:'WAP-7',bullet:'WAP-5',sleeper:'WAP-7',double:'WAP-7',maglev:'Vande Bharat',heritage:'WP',royal:'WDP-4D'};
const LOCO_PAX=LOCOS.filter(l=>l.role!=='Goods'),LOCO_GOODS=LOCOS.filter(l=>l.role==='Goods'&&l.cat!=='s');
const locoOf=k=>{const c=((S.tcfg||{})[k]||{}).loco||LOCO_DEF[k]||'WAP-7';return LOCOS.find(l=>l.c===c)||LOCOS.find(l=>l.c==='WAP-7')};
const locoAcc=ty=>ty?cl(locoOf(ty.k).acc/.8,.5,1.4):1;
const locoWear=ty=>ty?locoOf(ty.k).wear:1;
const locoCostM=ty=>{if(!ty)return 1;const l=locoOf(ty.k);return {e:1,x:1.1,d:1.25,s:1.5,u:.9}[l.cat]*(l.regen?.9:1)*(l.hog?.95:1)};
const locoSpd=k=>Math.round(locoOf(k).v*.6);
const locoPrice=l=>Math.round(l.hp*2*cityM());
const locoTag=l=>l.c+' · '+CAT_N[l.cat]+' · '+l.hp.toLocaleString()+' hp · '+l.v+' km/h';
function setLoco(k,c){const l=LOCOS.find(x=>x.c===c);if(!l||!LOCO_PAX.includes(l))return false;if(locoOf(k).c===c)return true;const owned=(TCF(k).locos||[]);
 if(c!==LOCO_DEF[k]&&!owned.includes(c)){const p=locoPrice(l);if(S.coins<p){toast('Not enough coins for a '+c+' ('+fmt(p)+')');return false}S.coins-=p;TCF(k).locos=owned.concat([c])}
 TCF(k).loco=c;sfx('buy');toast(allTrains().find(t=>t.k===k).name+' now hauled by '+c);return true}
function locoDepart(T){const l=T.ty&&locoOf(T.ty.k);if(l&&l.mood&&typeof MOOD==='function')S.mood=cl(MOOD()+.5*l.mood,0,100)}
const locoSelect=k=>{const cur=locoOf(k).c,own=TCF(k).locos||[];return '<select data-od="loco" data-k="'+k+'" aria-label="Locomotive" title="'+locoTag(locoOf(k)).replace(/"/g,'')+'">'+LOCO_PAX.map(l=>'<option value="'+l.c+'"'+(l.c===cur?' selected':'')+'>'+l.c+(l.c===LOCO_DEF[k]||own.includes(l.c)?'':' · '+fmt(locoPrice(l)))+'</option>').join('')+'</select>'};
