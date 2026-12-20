// ---------- platform extension ----------
// S.pext 0–3 lengthens every platform by PXS px (2 coaches) at each end per level: platCap() = 4 / 8 / 12 / 16 coaches.
// applyExt() moves everything that hangs off the platform ends outward together: station ends IL/IR (yard curves follow), home and
// distant signals, line length and map edges, the P1 crossovers and the depot. Trains longer than the platforms run with platCap()
// coaches (ncars in data.js) until extended; stopX keeps the whole rake alongside the platform.
const PXS=256,PEXT_COST=[0,20000,80000,300000],platE=()=>PXS*Math.max(0,Math.min(3,S.pext|0));
const platCap=()=>Math.floor((W0+160+2*platE()-20)/127);
let EXTNOW=-1;
function applyExt(){const E=platE();if(E===EXTNOW)return;EXTNOW=E;
 IL=-80-E;IR=W0+80+E;LHOME=680+E;DIST=1150+E;LINE=1500+E;MXL=-1600-E;MXR=2000+E;
 P1W=[-1010-E,-1010-E+XOL];P1E=[1050+E,1050+E+XOL];
 DX0=-1470-E;DLX=-720-E;DEPR={x0:-1500-E,x1:-740-E,y0:100,y1:520};SH={x0:-1430-E,x1:-1110-E,y0:258,y1:412};LAD0=[-900-E,150];LAD1=[-1030-E,362];EX0=-120-E;
 if(typeof DGEO!=='undefined')DGEO=null;if(typeof TAC!=='undefined')TAC.key='';if(typeof sig!=='undefined')sig=''}
function extCard(){const l=S.pext|0,cap=platCap(),long=owned().filter(t=>(t.cars||3)>cap&&!t.special);
 const note=long.length?'<br><span class="ms">'+long.map(t=>t.name+' ('+(t.cars||3)+')').join(', ')+' run with only '+cap+' coaches until extended.</span>':'';
 if(l>=3)return {id:'pext',n:'Platform length',lv:cap+' coaches',eff:'Every platform is at full length.'+note};
 const c=PEXT_COST[l+1]*cityM();return {id:'pext',n:'Platform extension',lv:cap+' coaches',eff:'Platforms fit '+cap+' coaches. Extend every platform by 2 coaches at each end to fit '+Math.floor((W0+160+2*PXS*(l+1)-20)/127)+'. Signals, crossovers and the depot move out with them.'+note,cost:c,tag:'Extend',can:S.coins>=c,act:()=>{if(S.coins<c)return;S.coins-=c;S.pext=l+1;applyExt();sfx('unlock');toast('Platforms extended: they now fit '+platCap()+' coaches');save()}}}
{const _items6=items;items=function(t){const a=_items6(t);if(t!=='station')return a;const i=a.findIndex(x=>x.id==='ptk');a.splice(i>=0?i+1:a.length,0,extCard());return a}}
applyExt();setInterval(()=>{try{applyExt()}catch(e){}},1000);
