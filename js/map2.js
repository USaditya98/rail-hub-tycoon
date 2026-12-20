// ---------- map phase 2: names and station details from the reference layout ----------
// Facility names as on a real Indian Railways junction (generic, no brands), full-length platform canopies with columns and
// hanging indicator boards, heritage steam locomotive on a plinth in the forecourt garden (replaces the fountain).
const RNAME={news:'Bookstall',lounge:'AC Exec. Lounge',cafe:'Refreshments',mart:'Pharmacy',bakery:'Retiring Rooms',gift:'ODOP Handicrafts',books:'Parcel Office',arcade:'Restrooms (Paid)'};
for(const r of ROOMS)if(RNAME[r.k])r.name=RNAME[r.k];
const FNAME={auto:'Auto-rickshaw Bay',bus:'Bus Terminus',park:'Parking',food:'Food Plaza',cloak:'Cloak Room',ads:'Advertising Hoardings'};
try{for(const f of FORE)if(FNAME[f.k])f.name=FNAME[f.k]}catch(e){}
// full-length canopy: dark roof band along the island centre, columns, hanging train indicator boards
canopy=function(y0,y1){const x0=IL+28,x1=IR-28,h=y1-y0,cy=(y0+y1)/2;
 ctx.fillStyle='rgba(0,0,0,.10)';ctx.fillRect(x0+3,y0+3,x1-x0,h);
 box(x0,y0,x1-x0,h,3,MIN?'#cfd5d3':'#46565e',MIN?'#aab2af':'#2f3b41',1);
 ctx.fillStyle=MIN?'rgba(255,255,255,.35)':'rgba(255,255,255,.10)';ctx.fillRect(x0,cy-1,x1-x0,2);
 ctx.fillStyle=MIN?'rgba(0,0,0,.08)':'rgba(0,0,0,.18)';for(let x=x0+16;x<x1;x+=16)ctx.fillRect(x,y0,1,h);
 for(let x=x0+40;x<x1-20;x+=120){box(x-2,cy-2,4,4,1,'#263238')}
 const top=y0<0?'4':'2',bot=y0<0?'3':'1';for(const [yy,n] of [[y0+5.5,top],[y1-3,bot]]){box(W0/2-26,yy-6,52,8,2,'rgba(17,22,26,.85)');txt('PLATFORM '+n,W0/2,yy-.3,5.6,'#e8f0f3','center',700)}
 if(!MIN)for(let x=x0+70;x<x1-40;x+=180){box(x-12,cy-6,24,8,1.5,'#11161a');ctx.fillStyle='#ffb300';ctx.fillRect(x-9,cy-3.5,18,1.6);ctx.fillRect(x-9,cy-.8,12,1.6)}};
// heritage steam locomotive display in the garden
fountain=function(x,y){box(x-46,y-22,92,44,6,MIN?'#e6ebe8':'#7cb342','#558b2f',1);box(x-38,y+6,76,7,2,'#9e9e9e','#757575',1);
 if(MIN){box(x-30,y-10,60,14,3,'#90a4ae');return}
 box(x-30,y-12,44,16,4,'#263238');box(x+14,y-16,14,20,2,'#37474f');box(x-26,y-18,6,7,1,'#212121');box(x-34,y-8,4,10,1,'#c62828');
 for(const wx of [-20,-6,8])circ(x+wx,y+5,4.2,'#b71c1c');box(x-30,y-4,44,2,0,'#ffd23f');txt('Heritage steam loco',x,y+24,6.5,'#33691e','center',700)};
