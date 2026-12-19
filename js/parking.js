// ---------- Module 3: parking & drop-off capacity ----------
// S.parking = {twoWheelers|autos|cars: {slots, occupied, fee, upgradeCost, upgradeStep}}. Fees and costs are base values × cityM().
const PK_DEF={twoWheelers:{slots:20,occupied:0,fee:10,upgradeCost:250,upgradeStep:10},autos:{slots:6,occupied:0,fee:20,upgradeCost:400,upgradeStep:4},cars:{slots:4,occupied:0,fee:40,upgradeCost:600,upgradeStep:4}};
const PK_INFO={twoWheelers:{n:'Two-Wheelers',s:'2W',arr:.015,stay:480},autos:{n:'Autos / Taxis',s:'Auto',arr:.02,stay:12},cars:{n:'Cars',s:'Car',arr:.003,stay:480}};
function PK(){const had=S.parking&&typeof S.parking==='object',p=had?S.parking:(S.parking={});if(typeof p.built!=='boolean')p.built=had&&((S.served||0)>300||(S.city||0)>0);for(const k in PK_DEF){if(k==='built')continue;const d=PK_DEF[k];p[k]={...d,...(p[k]||{})};for(const f in d)if(typeof p[k][f]!=='number'||!isFinite(p[k][f]))p[k][f]=d[f];p[k].occupied=Math.min(p[k].occupied,p[k].slots)}return p}
const pkOcc=()=>{const p=PK();if(!p.built)return 0;let o=0,s=0;for(const k in PK_DEF){o+=p[k].occupied;s+=p[k].slots}return s?o/s:0};
const pkFull=()=>pkOcc()>=.9;
const parkSlow=()=>pkFull()?1/.85:1;
function revLog(a,cat){if(!(a>0))return;S.coins+=a;S.earned+=a;S.life+=a;log.push([simT,a,cat])}
let pkAcc=0;
function parkTick(dt){pkAcc+=dt;if(pkAcc<1)return;pkAcc-=1;if(!PK().built)return;const p=PK(),open=svcOpen(),dm=period(NOW()).dm,ff=cl(F.freq(0)/Math.max(.1,interval()),.7,2);
 for(const k in PK_DEF){const v=p[k],I=PK_INFO[k];let out=0;for(let i=0;i<v.occupied;i++)if(Math.random()<1/I.stay)out++;v.occupied-=out;
  if(!open)continue;let n=0;const lam=I.arr*dm*ff;for(let x=lam;x>0;x--)if(Math.random()<Math.min(1,x))n++;
  for(let i=0;i<n;i++){if(v.occupied<v.slots){v.occupied++;revLog(v.fee*cityM(),2)}else S.pkLost=(S.pkLost||0)+1}}}
function pkUpgrade(k){const v=PK()[k],c=Math.round(v.upgradeCost*cityM());if(S.coins<c){toast('Not enough coins');return}S.coins-=c;v.slots+=v.upgradeStep;v.upgradeCost=Math.round(v.upgradeCost*1.5);sfx('buy');gainXP(5);toast(PK_INFO[k].n+': '+v.slots+' slots');sig=''}
const PK_BUILD=1500;function pkCard(){const p=PK(),full=pkFull();if(!p.built){const c=Math.round(PK_BUILD*cityM());return {id:'parking',wide:1,n:'Parking & Drop-Off',lv:'Not built',eff:'Build a car park, auto bay and two-wheeler stand. Vehicles then pay a fee for every slot they use, and more passengers can reach the station.',cost:c,tag:'Build',can:S.coins>=c,act:()=>{if(S.coins>=c&&!PK().built){S.coins-=c;PK().built=true;sfx('unlock');toast('Parking & Drop-Off is open');sig=''}}}}let h=full?'<span class="pkfull">Parking full · fewer passengers arrive</span>':'';
 for(const k in PK_DEF){const v=p[k],r=v.occupied/v.slots,c=Math.round(v.upgradeCost*cityM());h+='<div class="pkrow"><span class="pkn">'+PK_INFO[k].n+'</span><span class="pkbar"><i class="'+(r>=1?'r':r>=.75?'a':'')+'" style="width:'+Math.round(r*100)+'%"></i></span><span class="pkc">'+v.occupied+'/'+v.slots+'</span><button type="button" class="pkup" data-pk="'+k+'"'+(S.coins<c?' disabled':'')+'>+'+v.upgradeStep+' · <i class="coin"></i>'+fmt(c)+'</button></div>'}
 return {id:'parking',wide:1,n:'Parking & Drop-Off',lv:Math.round(pkOcc()*100)+'% full',eff:h+'<small class="pkfee">Fees: 2W '+fmt(p.twoWheelers.fee*cityM())+' · Auto '+fmt(p.autos.fee*cityM())+' · Car '+fmt(p.cars.fee*cityM())+' per vehicle</small>',nodot:1}}
{const _items1=items;items=function(t){const a=_items1(t);if(t!=='station')return a;const i=a.findIndex(x=>x.id==='fin');a.splice(i>=0?i+1:a.length,0,pkCard());return a}}
$('cards').addEventListener('pointerdown',e=>{const b=e.target.closest('.pkup');if(b&&!b.disabled){e.preventDefault();pkUpgrade(b.dataset.pk)}});
$('cards').addEventListener('click',e=>{const b=e.target.closest('.pkup');if(b&&!b.disabled&&e.detail===0)pkUpgrade(b.dataset.pk)});
function pkPills(){const p=PK();if(!p.built)return '<span class="pkpill">Parking not built</span>';return Object.keys(PK_DEF).map(k=>{const v=p[k],r=v.occupied/v.slots;return '<span class="pkpill'+(r>=1?' r':r>=.75?' a':'')+'">'+PK_INFO[k].s+' '+v.occupied+'/'+v.slots+'</span>'}).join('')}
