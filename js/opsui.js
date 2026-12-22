// ---------- "modern ops software" look: dark flat ops map instead of illustrated art, slim top bar ----------
// The Schematic style (minimal.js, MIN) becomes the default station view with a dark palette; the light UI restyle of body.minimal is not used.
MPAL.splice(0,5,'#0c1215','#141e24','#1c2930','#263640','#34474f');MCACHE.clear();
{const _sm=setMinimal;setMinimal=function(on){_sm(on);document.body.classList.remove('minimal')}}
if(SET().min==null){SET().min=1}setMinimal(SET().min===1);
// text stays readable: light colours → near white, others → muted grey
const opsTxtC=c=>{if(typeof c!=='string')return '#cfd8dc';let r=200,g=200,b=200;if(c[0]==='#'){let h=c.slice(1);if(h.length===3)h=h.replace(/./g,x=>x+x);r=parseInt(h.slice(0,2),16);g=parseInt(h.slice(2,4),16);b=parseInt(h.slice(4,6),16)}else{const n=c.match(/[\d.]+/g);if(n)[r,g,b]=n.map(Number)}
 const L=(.299*r+.587*g+.114*b)/255,warm=r>200&&g>150&&b<120;return warm?'#ffd23f':L>.55?'#d5dde1':'#8fa1aa'};
{const _tx=txt;txt=function(s,x,y,sz,c,al,wt){if(!MIN)return _tx(s,x,y,sz,c,al,wt);raw(()=>_tx(s,x,y,sz,opsTxtC(c),al,wt))}}
// signals keep their real aspect colours
{const _sh=sigHead;sigHead=function(...a){if(!MIN)return _sh(...a);raw(()=>_sh(...a))}}
// slim top bar: zoom, music, sound, install, day/night and network live in Settings / the rails
document.body.classList.add('opsui');
