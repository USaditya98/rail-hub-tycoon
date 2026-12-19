// ---------- Module 5: four-season cycle (spring, summer, monsoon, winter) with winter morning fog ----------
// S.season, S.isFoggy, S.seaDay (game day the season began), S.seaMode ('auto' or a fixed season). Seasons rotate every SEA_DAYS game days.
const SEASON_ORDER=['spring','summer','monsoon','winter'],SEA_DAYS=3;
const SEA_MODS={spring:{dwellMult:1,entrySpeedMult:1,hotShopMult:1,coldShopMult:1,wearMult:1,demandMult:1.05},summer:{dwellMult:1,entrySpeedMult:1,hotShopMult:.9,coldShopMult:1.25,wearMult:1.1,demandMult:1},
 monsoon:{dwellMult:1.15,entrySpeedMult:.9,hotShopMult:1.15,coldShopMult:.85,wearMult:1.05,demandMult:.95},winter:{dwellMult:1.05,entrySpeedMult:.9,hotShopMult:1.2,coldShopMult:.8,wearMult:1,demandMult:1.1}};
const SEA_UI={spring:{n:'Spring',i:'🌸',t:'+5% riders',tour:.25},summer:{n:'Summer',i:'☀️',t:'+25% cold treats',tour:.5},monsoon:{n:'Monsoon',i:'🌧️',t:'+15% tea',tour:.15},winter:{n:'Winter',i:'❄️',t:'+20% tea',tour:.2}};
const NEUTRAL={dwellMult:1,entrySpeedMult:1,hotShopMult:1,coldShopMult:1,wearMult:1,demandMult:1};
const HOT_SHOPS=['cafe','bakery','food'],COLD_SHOPS=['icecream'];
function seaFix(){if(!SEASON_ORDER.includes(S.season))S.season='spring';if(typeof S.isFoggy!=='boolean')S.isFoggy=false;if(typeof S.seaDay!=='number')S.seaDay=dayN();if(S.seaMode!=='auto'&&!SEASON_ORDER.includes(S.seaMode))S.seaMode='auto'}
const fxOn=()=>SET().wx!==0;
function SM(){seaFix();if(!fxOn())return NEUTRAL;const m={...SEA_MODS[S.season]};if(S.isFoggy){m.entrySpeedMult=.8;m.dwellMult=1.1}return m}
const shopSeaM=k=>{const m=SM();return HOT_SHOPS.includes(k)?m.hotShopMult:COLD_SHOPS.includes(k)?m.coldShopMult:1};
const fogDay=d=>((d*2654435761)>>>0)%1000/1000<((typeof SEASON_SPECS!=='undefined'&&SEASON_SPECS[S.season])||{fogChance:.35}).fogChance;
let seaAcc=0;
function seasonTick(dt){seaAcc+=dt;if(seaAcc<1)return;seaAcc-=1;seaFix();const d=dayN();
 if(S.seaMode==='auto'){if(d-S.seaDay>=SEA_DAYS){S.season=SEASON_ORDER[(SEASON_ORDER.indexOf(S.season)+1)%4];S.seaDay=d;const u=SEA_UI[S.season];toast(u.i+' '+u.n+' has arrived · '+u.t);pushAnn(null,'Season change',u.n+' has arrived at the station: '+u.t+'.','Attention please. '+u.n+' has arrived. Please plan your journeys accordingly.')}}
 else S.season=S.seaMode;
 const h=((NOW()/60)%24+24)%24,fog=h>=5&&h<8.5&&fogDay(d);if(fog!==S.isFoggy){S.isFoggy=fog;if(fog&&fxOn())toast('🌫️ Dense fog this morning · trains enter slowly')}}
// the old date-based seasons now follow the cycle; Christmas and New Year's Eve still overlay
{const _so=seasonOf;seasonOf=function(m){const o=_so(m),u=SEA_UI[S.season]||SEA_UI.spring,hol=o.xmas||o.ny;return {n:hol?o.n:u.n+(S.isFoggy?' · fog':''),riders:hol?o.riders:1,shop:hol?o.shop:1,tour:hol?o.tour:u.tour,xmas:o.xmas,ny:o.ny}}}
const seaWx=()=>fxOn()&&S.season==='monsoon'?'rain':null;
// ambient tint (Colourful only) and fog haze
function seaTint(L,T,W,H){if(MIN||!fxOn())return;const c={spring:'rgba(150,210,110,.05)',summer:'rgba(255,190,70,.07)',monsoon:'rgba(60,90,130,.10)',winter:'rgba(225,238,255,.09)'}[S.season];ctx.fillStyle=c;ctx.fillRect(L,T,W,H);
 if(S.isFoggy){const t=simT*.05;for(let i=0;i<3;i++){ctx.fillStyle='rgba(236,240,243,'+(.16+.05*Math.sin(t+i))+')';ctx.fillRect(L,T,W,H)}}}
// season pill + popover
const seaB=document.createElement('div');seaB.id='seaB';seaB.className='pill';seaB.tabIndex=0;seaB.setAttribute('role','button');$('stage').appendChild(seaB);
const seaPop=document.createElement('div');seaPop.id='seaPop';seaPop.hidden=true;seaPop.setAttribute('role','tooltip');document.body.appendChild(seaPop);let seaPin=false;
const seaPct=v=>(v>=1?'+':'−')+Math.round(Math.abs(v-1)*100)+'%';
function seaRender(){seaFix();const u=SEA_UI[S.season],fog=S.isFoggy,txt0=!fxOn()?'effects off':fog?'Fog −20% entry':u.t;const h0=(fog?'🌫️':u.i)+' <b>'+u.n+'</b><span class="st"> · '+txt0+'</span>';if(seaB.dataset.h!==h0){seaB.dataset.h=h0;seaB.innerHTML=h0}seaB.setAttribute('aria-label','Season: '+u.n+', '+txt0);
 if(seaPop.hidden)return;const m=SM(),row=(l,v)=>'<div class="fr"><span>'+l+'</span><b class="'+(v>1?'pos':v<1?'neg':'')+'">'+(v===1?'×1.00':'×'+v.toFixed(2))+'</b></div>';
 seaPop.innerHTML='<b>'+u.n+(fog?' · morning fog':'')+'</b>'+(fxOn()?'':'<p>Weather effects are off, so seasons don’t change anything.</p>')+row('Riders',m.demandMult)+row('Tea & sweets',m.hotShopMult)+row('Kulfi (cold)',m.coldShopMult)+row('Boarding time',m.dwellMult)+row('Entry speed',m.entrySpeedMult)+row('Train wear',m.wearMult)+(typeof SEASON_SPECS!=='undefined'?'<div class="fr"><span>Fog mornings</span><b>'+Math.round(SEASON_SPECS[S.season].fogChance*100)+'%</b></div><div class="fr"><span>Signal failures</span><b>'+Math.round(SEASON_SPECS[S.season].sigFailChance*100)+'%/h</b></div>':'')+'<p>'+(S.seaMode==='auto'?'Next season in '+Math.max(0,SEA_DAYS-(dayN()-S.seaDay))+' day(s)':'Fixed in Settings')+'</p>';
 const r=seaB.getBoundingClientRect(),w=seaPop.offsetWidth;seaPop.style.left=Math.max(8,Math.min(innerWidth-w-8,r.left+r.width/2-w/2))+'px';seaPop.style.top=(r.bottom+6)+'px'}
const seaShow=on=>{seaPop.hidden=!on;seaRender()};
seaB.addEventListener('mouseenter',()=>{if(!seaPin)seaShow(true)});seaB.addEventListener('mouseleave',()=>{if(!seaPin)seaShow(false)});
seaB.addEventListener('click',e=>{e.stopPropagation();seaPin=!seaPin||seaPop.hidden;seaShow(seaPin)});
seaB.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();seaPin=seaPop.hidden;seaShow(seaPin)}});
document.addEventListener('click',()=>{if(seaPin){seaPin=false;seaShow(false)}});
$('sSeason').addEventListener('change',e=>{S.seaMode=e.target.value;if(S.seaMode!=='auto')S.season=S.seaMode;else S.seaDay=dayN();seaRender();save()});
seaFix();
