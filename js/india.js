// ---------- Indian Railways touches: train numbers, coach classes, bilingual announcements, nameboard ----------
const HI={Mysuru:'मैसूरु',Goa:'गोवा',Shimla:'शिमला',Jaisalmer:'जैसलमेर',Shillong:'शिलांग',Mumbai:'मुंबई',Amritsar:'अमृतसर',Munnar:'मुन्नार',Leh:'लेह',Bengaluru:'बेंगलुरु',
 'Suburban Local':'उपनगरीय लोकल','Mail Express':'मेल एक्सप्रेस','Intercity Express':'इंटरसिटी एक्सप्रेस',Shatabdi:'शताब्दी एक्सप्रेस','Rajdhani Sleeper':'राजधानी एक्सप्रेस','Double Decker':'डबल डेकर एक्सप्रेस','Vande Bharat':'वंदे भारत एक्सप्रेस','Heritage Toy Train':'हेरिटेज टॉय ट्रेन','Maharaja Express':'महाराजा एक्सप्रेस',the_Palace:'राजमहल'};
const hi=s=>HI[s]||HI[String(s).replace(/ /g,'_')]||s;
const STCODE={Mysuru:'MYS',Goa:'MAO',Shimla:'SML',Jaisalmer:'JSM',Shillong:'SHLG',Mumbai:'CSMT',Amritsar:'ASR',Munnar:'MNR',Leh:'LEH',Bengaluru:'SBC'};
// 5-digit numbers by service type (locals 6xxxx/5xxxx, mail/express 1xxxx, premium 12xxx/2xxxx, specials 0xxxx)
const TNB={commuter:66501,local:56301,express:16301,intercity:12601,bullet:12001,sleeper:12431,double:12931,maglev:20601,heritage:52541,royal:4001};
const trainNo=(ty,sched)=>{if(!ty)return '';{const s=typeof svcAt==='function'&&svcAt(ty,sched);if(s)return s.no}const b=TNB[ty.k]||11001;return String(b+(ty.special?0:((Math.floor(sched||0)*7)%40)*2)).padStart(5,'0')};
const fromOf=(ty,dest,sched)=>{{const s=typeof svcAt==='function'&&svcAt(ty,sched);if(s)return s.from}if(ty&&ty.from)return ty.from;const here=cityName(S.city),c=THEMES.map(t=>t.name).filter(n=>n!==here&&n!==dest);return c[Math.floor(sched||0)%c.length]};
const digits=n=>String(n).split('').join(' ');
// coach classes, counted from the engine end
const CLS={commuter:['GEN','LADIES','GEN','FIRST','GEN','GEN'],local:['GEN','GEN','GEN','GEN','GEN','GEN'],express:['GEN','S1','S2','B1','S3','GEN'],intercity:['D1','D2','C1','D3','D4','D5'],
 bullet:['C1','C2','E1','C3','C4','C5'],sleeper:['B1','B2','A1','H1','B3','B4'],double:['C1','C2','C3','C4','C5','C6'],maglev:['C1','C2','E1','C3','C4','C5'],heritage:['FC','FC','FC','FC','FC','FC'],royal:['MHJ','MHJ','MHJ','MHJ','MHJ','MHJ']};
function coachTag(T,y,k,NC,x,Y){const i=T.dir<0?k:NC-1-k;if(i===0&&!y.special)trainFront(T,y,x,Y);const c=(CLS[y.k]||CLS.express)[i%6];box(x+47,Y+22,28,9,2,'rgba(20,30,40,.78)');txt(c,x+61,Y+29,6.5,c==='LADIES'?'#ffb3d1':c[0]==='A'||c[0]==='H'||c[0]==='E'||c==='FIRST'?'#ffe27a':'#ffffff','center')}
// yellow station nameboard on the island platform (Hindi above English, code below)
function nameBoard(){const n=cityName(S.city);const xs=[140,260,170,230,60,340].filter(x=>LAY.e.every(e=>Math.abs(e-x)>58)&&[100,300].every(l=>Math.abs(l-x)>34||!LAY.e.every(e=>Math.abs(e-l)>36))&&[24,346].every(b=>Math.abs(b-x)>45)).slice(0,2);for(const x of xs){box(x-2,118,4,14,1,'#5d6b73');box(x-27,95,54,26,3,'#ffd400','#1b1b1b',1.5);txt(hi(n),x,105,8,'#111','center');txt(n.toUpperCase(),x,114.5,8.5,'#111','center');txt(STCODE[n]||'',x+24,119,5,'#333','right')}}
// announcement text in Indian Railways style; returns [english, hindi]
function irSay(kind,T,ty,o){const no=digits(trainNo(ty,T.sched)),to=T.dest,fr=fromOf(ty,to,T.sched),pl=TNUM.get(T),nm=ty.name;
 const en='May I have your attention please. Train number '+no+', '+nm+' from '+fr+' to '+to+', ';
 const hn='यात्रीगण कृपया ध्यान दें। गाड़ी संख्या '+no+', '+hi(fr)+' से चलकर '+hi(to)+' को जाने वाली '+hi(nm)+', ';
 if(kind==='arr')return [en+'is arriving on platform number '+pl+'.',hn+'प्लेटफॉर्म संख्या '+pl+' पर आ रही है।'];
 if(kind==='late')return [en+'scheduled to depart at '+clk(T.sched).replace(':',' ')+', is running late by approximately '+o.late+' minutes. The inconvenience caused is deeply regretted.',hn+'अपने निर्धारित समय से लगभग '+o.late+' मिनट की देरी से चल रही है। आपको हुई असुविधा के लिए हमें खेद है।'];
 return [en+'will now arrive on platform number '+pl+' instead of platform number '+o.from+'. The inconvenience caused is deeply regretted.',hn+'अब प्लेटफॉर्म संख्या '+o.from+' के स्थान पर प्लेटफॉर्म संख्या '+pl+' पर आएगी। आपको हुई असुविधा के लिए हमें खेद है।']}
function annArr(T){if(!T.ty||T.ty.special||!opened(T))return;const [en,hn]=irSay('arr',T,T.ty);pushAnn(T,'Arriving · Platform '+TNUM.get(T),'Train '+trainNo(T.ty,T.sched)+' '+T.ty.name+' from '+fromOf(T.ty,T.dest,T.sched)+' to '+T.dest+' is arriving on platform '+TNUM.get(T)+'.',en,false,hn)}
let hiVoice=null;const pickHi=()=>{try{hiVoice=speechSynthesis.getVoices().find(v=>/^hi/i.test(v.lang))||null}catch(e){}};
if(window.speechSynthesis){pickHi();speechSynthesis.addEventListener&&speechSynthesis.addEventListener('voiceschanged',pickHi)}
function speakIR(a){speechSynthesis.cancel();if(a.hi&&hiVoice){const h=new SpeechSynthesisUtterance(a.hi);h.voice=hiVoice;h.lang=hiVoice.lang;h.rate=.95;h.volume=.9;speechSynthesis.speak(h)}
 const u=new SpeechSynthesisUtterance(a.speech);u.rate=.95;u.volume=.9;u.lang='en-IN';speechSynthesis.speak(u)}
// people in Indian dress: sari (gold border + bun), kurta, turban, topi, dupatta; chosen from the shirt/skin pair
const ATT=new Map(),TURB=['#ff9800','#e53935','#f9a825','#ec407a'];
function attire(x,y,c,s){let k=ATT.get(c+s);if(k==null){let h=0;for(const ch of c+s)h=(h*31+ch.charCodeAt(0))>>>0;k=h%7;ATT.set(c+s,k)}
 if(k===0){ctx.strokeStyle='#ffd23f';ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(x-3.4,y-2.4);ctx.quadraticCurveTo(x+.8,y-.2,x+2.6,y+3.4);ctx.stroke();circ(x,y-4.9,3,'#2b1d14');circ(x,y-7.4,1.5,'#2b1d14');circ(x,y-4,2.3,s);return}
 if(k===1){ctx.fillStyle='rgba(255,255,255,.8)';ctx.fillRect(x-.5,y-2.6,1,4.6)}
 if(k===4){ctx.strokeStyle=TURB[(c.length+s.length)%4];ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(x-4,y-1.4);ctx.quadraticCurveTo(x,y+1,x+4,y-1.4);ctx.stroke()}
 circ(x,y-4.4,2.8,s);
 if(k===2){circ(x,y-5.3,2.7,TURB[c.charCodeAt(1)%4]);ctx.strokeStyle='rgba(255,255,255,.55)';ctx.lineWidth=.7;ctx.beginPath();ctx.arc(x,y-5.3,1.6,3.4,6);ctx.stroke()}
 else if(k===3){ctx.fillStyle='#f5f5f5';ctx.fillRect(x-2.6,y-7.2,5.2,2.2)}}
// front of the train: warning chevrons on the nose and a number plate
function trainFront(T,y,x,Y){const tip=T.dir<0?x:x+117;for(let j=0;j<5;j++){ctx.fillStyle=j%2?'#1b1b1b':'#ffd23f';ctx.fillRect(tip,Y+26+j*3,6,3)}
 const px=T.dir<0?x+18:x+76;box(px,Y+3,30,8,2,'#13232b');txt(trainNo(y,T.sched),px+15,Y+9.3,6.2,'#ffd23f','center',700)}
// platform pillars and an entrance rangoli
function pillars(ya,yb){for(const x of [56,144,256,344])if(LAY.e.every(e=>Math.abs(e-x)>34))for(const y of [ya,yb]){box(x-3,y-2,7,7,1.5,'rgba(0,0,0,.12)');box(x-3.5,y-3,7,7,1.5,'#b0bec5','#90a4ae',1)}}
function rangoli(){const x=LAY.ent,y=752,P=['#e53935','#ffb300','#43a047','#1e88e5','#8e24aa'];circ(x,y,15,'rgba(255,255,255,.55)');for(let i=0;i<8;i++){const a=i*Math.PI/4;circ(x+Math.cos(a)*10,y+Math.sin(a)*10,3.6,P[i%5])}for(let i=0;i<8;i++){const a=i*Math.PI/4+Math.PI/8;circ(x+Math.cos(a)*6,y+Math.sin(a)*6,2,'#fff')}circ(x,y,3.4,'#ffb300');circ(x,y,1.5,'#e53935')}
