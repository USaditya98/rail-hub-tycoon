// ---------- Minimal style: blueprint-like flat look (Settings > Display > Style) ----------
// While MIN is on, every fill/stroke colour on the map canvas is remapped to a small grey palette,
// shapes get thin outlines, people become dots, and decoration/weather/night are skipped.
let MIN=false,RAW=0;
const MPAL=['#4f5b62','#9aa5a2','#d9dedc','#f0f2f1','#ffffff'],MCACHE=new Map();
function mcol(v){if(typeof v!=='string')return 'rgba(0,0,0,0)';let m=MCACHE.get(v);if(m)return m;let r,g,b,a=1;
 if(v[0]==='#'){let h=v.slice(1);if(h.length===3)h=h.replace(/./g,c=>c+c);r=parseInt(h.slice(0,2),16);g=parseInt(h.slice(2,4),16);b=parseInt(h.slice(4,6),16)}
 else{const n=v.match(/[\d.]+/g);if(!n){MCACHE.set(v,v);return v}[r,g,b]=n.map(Number);if(n[3]!=null)a=+n[3]}
 const L=(.299*r+.587*g+.114*b)/255,i=L>=.82?4:L>=.62?3:L>=.42?2:L>=.25?1:0,c=MPAL[i];
 m=a<1?'rgba('+parseInt(c.slice(1,3),16)+','+parseInt(c.slice(3,5),16)+','+parseInt(c.slice(5,7),16)+','+a+')':c;MCACHE.set(v,m);return m}
{const P=CanvasRenderingContext2D.prototype,fd=Object.getOwnPropertyDescriptor(P,'fillStyle'),sd=Object.getOwnPropertyDescriptor(P,'strokeStyle');
 Object.defineProperty(ctx,'fillStyle',{get(){return fd.get.call(this)},set(v){fd.set.call(this,MIN&&!RAW?mcol(v):v)}});
 Object.defineProperty(ctx,'strokeStyle',{get(){return sd.get.call(this)},set(v){sd.set.call(this,MIN&&!RAW?mcol(v):v)}})}
const raw=f=>{RAW++;try{f()}finally{RAW--}};
const MDOT=['#2fa86b','#2fa86b','#2fa86b','#2fa86b','#8e5bd6','#12808f'];
function setMinimal(on){MIN=!!on;document.body.classList.toggle('minimal',MIN);for(const b of document.querySelectorAll('#sTheme button'))b.setAttribute('aria-pressed',(b.dataset.v==='min')===MIN);sig=''}
// wrap drawing helpers
{const box0=box,txt0=txt,person0=person,deco0=deco,rang0=rangoli;
 box=function(x,y,w,h,r,f,st,lw){if(!MIN)return box0(x,y,w,h,r,f,st,lw);box0(x,y,w,h,Math.min(r,4),f,st||(w>=6&&h>=6?'#aab3b0':null),st?lw:.8)};
 txt=function(s,x,y,sz,c,al,wt){if(!MIN)return txt0(s,x,y,sz,c,al,wt);ctx.font='500 '+(sz*.9).toFixed(1)+'px ui-monospace,"SF Mono",Menlo,Consolas,monospace';ctx.textAlign=al||'left';ctx.fillStyle=c;ctx.fillText(typeof s==='string'?s.toUpperCase():s,x,y)};
 person=function(x,y,c,s,bag,a,vip){if(!MIN)return person0(x,y,c,s,bag,a,vip);let h=0;for(const ch of String(c))h=(h*7+ch.charCodeAt(0))%997;ctx.globalAlpha=a==null?1:a;raw(()=>circ(x,y,3.4,vip?'#8e5bd6':MDOT[h%MDOT.length]));ctx.globalAlpha=1};
 deco=function(...a){if(!MIN)return deco0(...a)};rangoli=function(){if(!MIN)return rang0()}}
