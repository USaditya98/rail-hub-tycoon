const $=id=>document.getElementById(id);
const cv=$('cv'),ctx=cv.getContext('2d'),stage=$('stage');
const W0=400,KEY='railhub-idle-v1',YMIN=-210,YMAX=850,FH=YMAX-YMIN;
const THEMES=[
 {name:'Mysuru',tag:'Garden city',ground:'#a8d5a2',sky:'#9fd6ea',b1:'#7fbdd4',b2:'#8cc6da',wall:'#1f6f78',wallLt:'#47b3bc',floor:'#f7eedb',floor2:'#efe1c4',fs:'tile',plat:'#e2e6eb',plaza:'#ebe5d8',plaza2:'#e0d8c7',bal:'#9097a1',slp:'#7b6a58',deco:'round'},
 {name:'Goa',tag:'Seaside',ground:'#f1dfb0',sky:'#8fd8f0',b1:'#5fb8d6',b2:'#78c8e0',wall:'#1d4e89',wallLt:'#3f86d4',floor:'#f4f9fb',floor2:'#d9edf4',fs:'check',plat:'#e6eef2',plaza:'#f6ead0',plaza2:'#ead9b4',bal:'#a99f8e',slp:'#8a6f55',deco:'palm',water:1},
 {name:'Shimla',tag:'Snowy mountains',ground:'#eef4f8',sky:'#c9dceb',b1:'#9fb8cc',b2:'#b3c8d8',wall:'#2c3e66',wallLt:'#5674b0',floor:'#e9d4b3',floor2:'#d9bd94',fs:'plank',plat:'#dfe6ed',plaza:'#f4f7fa',plaza2:'#e1e8ef',bal:'#8d96a3',slp:'#6b5a4a',deco:'pine',wx:'snow'},
 {name:'Jaisalmer',tag:'Desert fort',ground:'#f0c98a',sky:'#ffd8a0',b1:'#e0a868',b2:'#eab97c',wall:'#b4532a',wallLt:'#e07a4a',floor:'#f8e7c8',floor2:'#e6c896',fs:'diamond',plat:'#efe1c8',plaza:'#f3d9aa',plaza2:'#e6c48b',bal:'#b59a78',slp:'#8a6a48',deco:'cactus'},
 {name:'Shillong',tag:'Blossom hills',ground:'#b9dcae',sky:'#ffe0ec',b1:'#e8b3c8',b2:'#f0c4d4',wall:'#8e2b3a',wallLt:'#c94a5e',floor:'#eef0d8',floor2:'#cfd4a8',fs:'tatami',plat:'#ebe4e6',plaza:'#efe6e0',plaza2:'#e0d2c8',bal:'#958c94',slp:'#6b4a3a',deco:'blossom',wx:'petals'},
 {name:'Mumbai',tag:'City of lights',ground:'#25283d',sky:'#14162a',b1:'#2b2f55',b2:'#363b6b',wall:'#7b2ff7',wallLt:'#b26bff',floor:'#2e3148',floor2:'#41466a',fs:'grid',plat:'#3a3d55',plaza:'#2b2e45',plaza2:'#363a55',bal:'#4a4d63',slp:'#2f3142',deco:'neon',wx:'rain',night:.38},
 {name:'Amritsar',tag:'Harvest fields',ground:'#c9b26a',sky:'#f6d9b0',b1:'#d39a6a',b2:'#e0ad80',wall:'#7a3b1d',wallLt:'#b2602f',floor:'#f6e6cf',floor2:'#e9cfa9',fs:'check',plat:'#e6e0d8',plaza:'#ece0cc',plaza2:'#dccbb0',bal:'#9a9086',slp:'#6b4f3a',deco:'autumn',wx:'leaves'},
 {name:'Munnar',tag:'Rainforest hills',ground:'#4f9a5a',sky:'#a6d4c0',b1:'#6aa88f',b2:'#7fb8a0',wall:'#2f5d3a',wallLt:'#4f8f5e',floor:'#e4e2d6',floor2:'#c4c0a8',fs:'stone',plat:'#d9ddd6',plaza:'#d8d6c8',plaza2:'#c4c1b0',bal:'#7d8579',slp:'#5a4a3a',deco:'jungle',wx:'rain'},
 {name:'Leh',tag:'Himalayan night',ground:'#dfe8f2',sky:'#0e1a3a',b1:'#1c2b55',b2:'#24366a',wall:'#1b3a5c',wallLt:'#3d6ea3',floor:'#e8eef5',floor2:'#d0dbe8',fs:'marble',plat:'#d6dee8',plaza:'#eef3f8',plaza2:'#d9e2ec',bal:'#7d8796',slp:'#55606e',deco:'pine',wx:'snow',night:.24,aurora:1},
 {name:'Bengaluru',tag:'City of tomorrow',ground:'#d7eef0',sky:'#bfe9f5',b1:'#9cd6e8',b2:'#b4e2f0',wall:'#0f8b9c',wallLt:'#2ec4d6',floor:'#fbfdfe',floor2:'#cfe6ee',fs:'hex',plat:'#eef4f7',plaza:'#f2f8fa',plaza2:'#dcebf0',bal:'#a3adb7',slp:'#8a96a3',deco:'holo'}
];
const ROMAN=['','','II','III','IV','V','VI','VII','VIII','IX','X'];
const cityName=i=>THEMES[i%THEMES.length].name+(i>=THEMES.length?' '+(ROMAN[Math.floor(i/THEMES.length)+1]||Math.floor(i/THEMES.length)+1):'');
let preview=null;
const themeIdx=()=>preview&&Date.now()<preview.end?preview.i:S.city%THEMES.length;
const theme=()=>THEMES[themeIdx()];
const SHIRTS=['#ff5a3c','#2f80ed','#ffb703','#8e5bd6','#16a085','#e84393','#34495e','#f39c12','#00a8c6','#6ab04c'];
const SKIN=['#f6cfa4','#e0ac69','#c68642','#8d5524','#ffdbac'];
const MAG=['#ff5a3c','#2f80ed','#ffb703','#16a085','#e84393','#8e5bd6'];
const ROOMS=[
 {k:'news',name:'Newspaper stall',nh:110,base:3,unlock:60,floor:'#e8f0fd'},
 {k:'lounge',name:'AC lounge',nh:110,base:10,unlock:500,floor:'#f2e9fd'},
 {k:'cafe',name:'Chai cafe',nh:120,base:32,unlock:4000,floor:'#fff0e2'},
 {k:'mart',name:'Kirana store',nh:120,base:110,unlock:32000,floor:'#e5f6ea'},
 {k:'bakery',name:'Sweet shop',nh:80,base:380,unlock:150000,floor:'#fff6d6'},
 {k:'gift',name:'Handicrafts',nh:80,base:1300,unlock:1.2e6,floor:'#ffe8f1'},
 {k:'books',name:'Book stall',nh:84,base:4500,unlock:9e6,floor:'#f3ece2'},
 {k:'arcade',name:'Game zone',nh:84,base:16000,unlock:7e7,floor:'#ebe7ff'}
];
// station floor plans, one per city: g gate centre, e escalators, d desk (f: d faces down, u faces up), q queue lane, ent entrance x, o obstacles, r rooms [x,y,w,h,door side]
const LAYOUTS=[
 {n:'Classic hall',g:200,e:[200],d:{x:200,y:366,f:'d'},q:{x:200,y:404,dx:0,dy:10.5,n:18},ent:200,o:[],
  r:{news:[262,224,126,110,'b'],lounge:[12,224,126,110,'b'],cafe:[262,370,126,120,'l'],mart:[12,370,126,120,'r'],bakery:[12,502,126,80,'r'],gift:[262,502,126,80,'l'],books:[12,594,126,84,'r'],arcade:[262,594,126,84,'l']}},
 {n:'Lagoon promenade',g:110,e:[110],d:{x:200,y:400,f:'d'},q:{x:200,y:438,dx:0,dy:10.5,n:16},ent:200,o:[['pond',184,226,60,100]],
  r:{news:[268,222,120,98,'l'],lounge:[268,330,120,98,'l'],cafe:[268,438,120,98,'l'],gift:[268,546,120,64,'l'],arcade:[268,618,120,64,'l'],mart:[12,362,118,104,'r'],bakery:[12,478,118,82,'r'],books:[12,572,118,82,'r']}},
 {n:'Mountain lodge',g:290,e:[290],d:{x:200,y:420,f:'d'},q:{x:200,y:458,dx:0,dy:10.5,n:15},ent:200,o:[['xtree',164,232,50,56]],
  r:{news:[12,222,120,98,'r'],lounge:[12,330,120,98,'r'],mart:[12,438,120,98,'r'],books:[12,546,120,64,'r'],arcade:[12,618,120,64,'r'],cafe:[270,362,118,104,'l'],bakery:[270,478,118,82,'l'],gift:[270,572,118,82,'l']}},
 {n:'Oasis court',g:200,e:[200],d:{x:200,y:372,f:'d'},q:{x:200,y:410,dx:0,dy:10.5,n:11},ent:200,o:[['fountain',165,548,70,70]],
  r:{lounge:[12,222,120,120,'r'],bakery:[12,354,120,80,'r'],mart:[12,446,120,110,'r'],books:[12,568,120,100,'r'],news:[268,222,120,100,'l'],gift:[268,334,120,80,'l'],cafe:[268,426,120,120,'l'],arcade:[268,558,120,110,'l']}},
 {n:'Zen garden hall',g:200,e:[170,230],d:{x:212,y:352,f:'d'},q:{x:172,y:376,dx:-10.5,dy:0,n:14},ent:200,ap:[200,330],o:[['garden',158,450,84,100]],
  r:{lounge:[12,222,120,134,'r'],mart:[12,394,120,104,'r'],books:[12,510,120,80,'r'],bakery:[12,602,120,80,'r'],news:[270,222,118,110,'l'],cafe:[270,396,118,104,'l'],gift:[270,512,118,80,'l'],arcade:[270,604,118,80,'l']}},
 {n:'Underground hub',g:200,e:[170,230],d:{x:200,y:470,f:'u'},q:{x:200,y:444,dx:0,dy:-10.5,n:9},ent:70,o:[['pillar',150,566,12,12],['pillar',238,566,12,12],['pillar',150,636,12,12],['pillar',238,636,12,12]],
  r:{news:[12,222,120,96,'r'],lounge:[12,330,120,96,'r'],mart:[12,438,120,100,'r'],books:[12,550,120,76,'r'],cafe:[270,222,118,110,'l'],gift:[270,344,118,80,'l'],bakery:[270,436,118,80,'l'],arcade:[270,528,118,150,'l']}},
 {n:'Market hall',g:300,e:[300],d:{x:196,y:400,f:'d'},q:{x:196,y:438,dx:0,dy:10.5,n:15},ent:196,o:[['crate',146,636,22,22],['crate',226,636,22,22]],
  r:{news:[12,222,120,96,'r'],lounge:[12,328,120,110,'r'],mart:[12,448,120,110,'r'],bakery:[12,568,120,110,'r'],books:[156,222,68,74,'b'],cafe:[270,362,118,100,'l'],gift:[270,472,118,90,'l'],arcade:[270,572,118,110,'l']}},
 {n:'Greenhouse',g:200,e:[200],d:{x:200,y:560,f:'d'},q:{x:200,y:598,dx:0,dy:10.5,n:8},ent:330,o:[['pond',155,374,90,108,1]],
  r:{lounge:[12,222,120,104,'r'],mart:[12,336,120,104,'r'],cafe:[12,450,120,104,'r'],books:[12,566,120,110,'r'],news:[268,222,120,96,'l'],bakery:[268,328,120,80,'l'],gift:[268,418,120,84,'l'],arcade:[268,512,120,110,'l']}},
 {n:'Ice palace',g:200,e:[150,250],d:{x:200,y:372,f:'d'},q:{x:200,y:410,dx:0,dy:10.5,n:14},ent:200,o:[['statue',182,598,36,36],['pillar',128,440,12,12],['pillar',260,440,12,12]],
  r:{news:[12,222,104,110,'r'],lounge:[12,344,104,110,'r'],mart:[12,466,104,104,'r'],books:[12,582,104,96,'r'],cafe:[284,222,104,110,'l'],gift:[284,344,104,90,'l'],bakery:[284,446,104,90,'l'],arcade:[284,548,104,130,'l']}},
 {n:'Ring concourse',g:200,e:[200],d:{x:200,y:356,f:'d'},q:{x:252,y:380,dx:10.5,dy:0,n:13},ent:200,ap:[200,334],o:[['globe',180,628,40,40]],
  r:{lounge:[12,222,118,110,'b'],news:[270,222,118,108,'b'],mart:[12,404,112,86,'t'],cafe:[144,404,112,86,'t'],bakery:[276,404,112,86,'t'],gift:[12,510,112,86,'b'],books:[144,510,112,86,'b'],arcade:[276,510,112,86,'b']}}
];
let LAY=LAYOUTS[0],LI=-1,grid=null;const PC=new Map();
const CS=6,GX0=5,GY0=212,GW=65,GH=80;
const cellOf=(x,y)=>[cl(Math.floor((x-GX0)/CS),0,GW-1),cl(Math.floor((y-GY0)/CS),0,GH-1)];
const ctr=(c,r)=>[GX0+c*CS+CS/2,GY0+r*CS+CS/2];
function buildGrid(){grid=new Uint8Array(GW*GH);const blk=(x,y,w,h,p)=>{const c0=Math.max(0,Math.floor((x-p-GX0)/CS)),c1=Math.min(GW-1,Math.floor((x+w+p-GX0)/CS)),r0=Math.max(0,Math.floor((y-p-GY0)/CS)),r1=Math.min(GH-1,Math.floor((y+h+p-GY0)/CS));for(let r=r0;r<=r1;r++)for(let c=c0;c<=c1;c++)grid[r*GW+c]=1};
 for(const o of ROOMS)blk(o.x,o.y,o.w,o.h,3);const d=LAY.d;if(d.f==='u')blk(d.x-44,d.y,88,30,2);else blk(d.x-44,d.y-12,88,26,2);
 blk(LAY.g-72,205,144,52,1);for(const o of LAY.o)blk(o[1],o[2],o[3],o[4],3)}
function applyLayout(i){if(LI===i)return;LI=i;LAY=LAYOUTS[i];for(const o of ROOMS){const r=LAY.r[o.k];o.x=r[0];o.y=r[1];o.w=r[2];o.h=r[3];o.side=r[4];const cx=o.x+o.w/2,cy=o.y+o.h/2;
  if(o.side==='b'){o.door=[cx,o.y+o.h];o.out=[cx,o.y+o.h+13]}else if(o.side==='t'){o.door=[cx,o.y];o.out=[cx,o.y-13]}else if(o.side==='l'){o.door=[o.x,cy];o.out=[o.x-13,cy]}else{o.door=[o.x+o.w,cy];o.out=[o.x+o.w+13,cy]}}
{const xs=KX.filter(x=>x+58<LAY.ent-36||x>LAY.ent+36).slice(0,4);KIOSKS.forEach((o,j)=>{o.x=xs[j];o.y=734;o.w=58;o.h=46;o.front=[o.x+29,802]});KIOSKS[3].name=KSIG[i];KIOSKS[3].col=THEMES[i].wall;KIOSKS[3].floor=THEMES[i].floor}
 buildGrid();seedLitter();PC.clear();if(typeof resetSim==='function'&&TA)resetSim()}
function nearestFree(c,r){if(!grid[r*GW+c])return [c,r];for(let k=1;k<10;k++)for(let dr=-k;dr<=k;dr++)for(let dc=-k;dc<=k;dc++){if(Math.max(Math.abs(dc),Math.abs(dr))!==k)continue;const nc=c+dc,nr=r+dr;if(nc>=0&&nr>=0&&nc<GW&&nr<GH&&!grid[nr*GW+nc])return [nc,nr]}return [c,r]}
function lineFree(x1,y1,x2,y2){const d=Math.hypot(x2-x1,y2-y1),n=Math.max(1,Math.ceil(d/3)),[sc,sr]=cellOf(x1,y1),[ec,er]=cellOf(x2,y2);for(let k=1;k<n;k++){const x=x1+(x2-x1)*k/n,y=y1+(y2-y1)*k/n;if(y<212||y>690||x<5||x>395)return false;const [c,r]=cellOf(x,y);if((c===sc&&r===sr)||(c===ec&&r===er))continue;if(grid[r*GW+c])return false}return true}
const ncars=ty=>Math.min(ty&&ty.cars||3,typeof platCap==='function'&&!(ty&&ty.special)?platCap():99),tlen=ty=>ncars(ty)*127-4,stopX=T=>{const L=tlen(T.ty);if(T.dir<0)return 10+L<=IR-10?10:Math.max(IL+10,IR-10-L);const F=387;return F-L>=IL+10?F-L:Math.min(IR-10,IL+10+L)-L};
const NB=[[1,0,1],[-1,0,1],[0,1,1],[0,-1,1],[1,1,1.414],[1,-1,1.414],[-1,1,1.414],[-1,-1,1.414]];
function astar(sc,sr,gc,gr){const N=GW*GH,g=new Float32Array(N).fill(1e9),par=new Int32Array(N).fill(-1),done=new Uint8Array(N),s=sr*GW+sc,t=gr*GW+gc;g[s]=0;
 const hf=i=>{const dx=Math.abs(i%GW-gc),dy=Math.abs(((i/GW)|0)-gr);return Math.max(dx,dy)+.414*Math.min(dx,dy)};
 const H=[[hf(s),s]],push=e=>{H.push(e);let i=H.length-1;while(i){const p=(i-1)>>1;if(H[p][0]<=H[i][0])break;[H[p],H[i]]=[H[i],H[p]];i=p}},pop=()=>{const top=H[0],l=H.pop();if(H.length){H[0]=l;let i=0;for(;;){const a=2*i+1,b=a+1;let m=i;if(a<H.length&&H[a][0]<H[m][0])m=a;if(b<H.length&&H[b][0]<H[m][0])m=b;if(m===i)break;[H[m],H[i]]=[H[i],H[m]];i=m}}return top};
 while(H.length){const [,i]=pop();if(i===t)break;if(done[i])continue;done[i]=1;const c=i%GW,r=(i/GW)|0;
  for(const [dc,dr,w] of NB){const nc=c+dc,nr=r+dr;if(nc<0||nr<0||nc>=GW||nr>=GH)continue;const j=nr*GW+nc;if(grid[j]||done[j])continue;if(dc&&dr&&(grid[r*GW+nc]||grid[nr*GW+c]))continue;const ng=g[i]+w;if(ng<g[j]){g[j]=ng;par[j]=i;push([ng+hf(j),j])}}}
 if(s!==t&&par[t]<0)return null;const out=[];for(let i=t;i!==s;i=par[i])out.push(i);return out.reverse()}
function route(ax,ay,bx,by){if(lineFree(ax,ay,bx,by))return [[bx,by]];let [sc,sr]=cellOf(ax,ay),[gc,gr]=cellOf(bx,by);[sc,sr]=nearestFree(sc,sr);[gc,gr]=nearestFree(gc,gr);const key=sc+','+sr+'>'+gc+','+gr;let pts=PC.get(key);
 if(pts===undefined){const p=astar(sc,sr,gc,gr);pts=p?p.map(i=>ctr(i%GW,(i/GW)|0)):null;PC.set(key,pts)}
 if(!pts)return [[bx,by]];const res=[];let cx=ax,cy=ay,i=0;while(i<pts.length){let j=pts.length-1;while(j>i&&!lineFree(cx,cy,pts[j][0],pts[j][1]))j--;res.push(pts[j]);[cx,cy]=pts[j];i=j+1}res.push([bx,by]);return res}
const freeAt=(x,y)=>{const [c,r]=cellOf(x,y);return !grid[r*GW+c]};
function validate(){const out=[];for(let i=0;i<LAYOUTS.length;i++){LI=-1;applyLayout(i);const bad=m=>out.push(THEMES[i].name+': '+m);
 const ok=(a,b,lab)=>{let [sc,sr]=nearestFree(...cellOf(...a)),[gc,gr]=nearestFree(...cellOf(...b));if(!astar(sc,sr,gc,gr))bad('no route '+lab)};
 for(let k=0;k<LAY.q.n;k++){const p=qpos(k);if(!freeAt(...p))bad('queue slot '+k+' blocked')}
 for(let g=0;g<5;g++)for(let k=0;k<8;k++){const x=LAY.g+(g-2)*26,y=262+k*9;if(!freeAt(x,y))bad('gate lane blocked '+g+','+k)}
 if(!freeAt(...appr()))bad('approach blocked');for(let w=0;w<3;w++){const x=LAY.d.x+(w-1)*24;if(!freeAt(x,spotY()))bad('spot '+w+' blocked')}
 for(let a=0;a<ROOMS.length;a++)for(let b=a+1;b<ROOMS.length;b++){const A=ROOMS[a],B=ROOMS[b];if(A.x<B.x+B.w&&B.x<A.x+A.w&&A.y<B.y+B.h&&B.y<A.y+A.h)bad('overlap '+A.k+' '+B.k)}
 for(const o of ROOMS){if(o.x<5||o.y<212||o.x+o.w>395||o.y+o.h>688)bad('out of hall '+o.k);if(!freeAt(...o.out))bad('door blocked '+o.k);ok([LAY.d.x,spotY()],o.out,'desk>'+o.k);ok(o.out,appr(),o.k+'>gates')}
 ok([LAY.ent,684],qpos(LAY.q.n-1),'entrance>queue');ok([LAY.ent,684],qpos(0),'entrance>queue0')}
 LI=-1;return out}
const TRAINS=[
 {k:'commuter',wait:1,dwell:8,name:'Suburban Local',seat:1,fare:1,cost:0,col:'#ff5a3c',door:'#e8492a',dk:'#c43a20',stripe:'#ffffff',win:'#cfeefc'},
 {k:'express',wait:0.85,dwell:10,name:'Mail Express',seat:1.5,fare:2,cost:2000,col:'#2f80ed',door:'#2a72d6',dk:'#1d5fbf',stripe:'#ffffff',win:'#cfeefc'},
 {k:'intercity',cars:4,wait:1.2,dwell:12,name:'Intercity Express',seat:2,fare:3,cost:40000,col:'#16a085',door:'#13917a',dk:'#0e7a63',stripe:'#ffd23f',win:'#d4f5ee'},
 {k:'bullet',cars:4,wait:0.7,dwell:8,name:'Shatabdi',seat:2.5,fare:5,cost:600000,col:'#f4f7fb',door:'#dfe6ee',dk:'#2f80ed',stripe:'#2f80ed',win:'#2b3f55'},
 {k:'sleeper',cars:5,wait:1.6,dwell:15,name:'Rajdhani Sleeper',seat:3,fare:8,cost:8e6,col:'#6c4fc4',door:'#6045b0',dk:'#4b3591',stripe:'#ffd23f',win:'#e3dbff'},
 {k:'double',cars:4,wait:1.3,dwell:12,name:'Double Decker',seat:4,fare:12,cost:1.2e8,col:'#ffb703',door:'#f0a500',dk:'#b07800',stripe:'#ffffff',win:'#cfeefc',deck:1},
 {k:'maglev',cars:4,wait:0.6,dwell:6,name:'Vande Bharat',seat:5,fare:18,cost:2e9,col:'#e8edf2',door:'#d5dde5',dk:'#ff2e63',stripe:'#ff2e63',win:'#1d2b3a',mag:1},
 {k:'heritage',cars:4,wait:1.8,dwell:15,name:'Heritage Toy Train',seat:4,fare:30,cost:3e10,col:'#2d4a35',door:'#25402c',dk:'#c9a227',stripe:'#c9a227',win:'#f3e3b5',steam:1},
 {k:'royal',cars:5,wait:2,dwell:20,name:'Maharaja Express',seat:6,fare:50,cost:5e11,col:'#5a1e3a',door:'#4a1830',dk:'#ffd23f',stripe:'#ffd23f',win:'#ffe9b0'}
];
const LOCALT=['Mysuru MEMU','Konkan Coastal','Shimla Mountain Rail','Desert Queen','Shillong Passenger','Mumbai Fast Local','Golden Temple Mail','Munnar Hill Express','Ladakh Night Mail','Namma Metro Link'];
const KSIG=['Mysore pak stall','Coconut water','Kahwa stall','Camel milk tea','Momo stall','Vada pav stall','Lassi stand','Banana chips','Butter tea stall','Filter coffee'];
const KIOSKS=[
 {k:'icecream',name:'Kulfi cart',kind:'ice',base:6,unlock:250,floor:'#ffe3ec',col:'#ff8fb1'},
 {k:'flowers',name:'Garland stall',kind:'flower',base:20,unlock:2500,floor:'#ffe9e3',col:'#ff5a3c'},
 {k:'foodtruck',name:'Chaat cart',kind:'truck',base:70,unlock:20000,floor:'#fff3d6',col:'#ffb703'},
 {k:'local',name:'Local shop',kind:'local',base:240,unlock:120000,floor:'#eef',col:'#1f6f78'}
];
const KX=[6,72,138,204,270,336];
const STAFF=[
 {k:'master',n:'Station master',d:l=>'Desk and gates '+(10*l)+'% faster'},
 {k:'greet',n:'Greeter',d:l=>(10*l)+'% more riders arrive'},
 {k:'shop',n:'Shop manager',d:l=>'Shops earn +'+(25*l)+'%'},
 {k:'cond',n:'Conductor',d:l=>'Train fares +'+(25*l)+'%'}
];
const SCOST=[5,10,20,40,80];
const EVENTS=[{k:'tour',n:'Group booking',d:'3× passenger arrivals',dur:15},{k:'spree',n:'Retail peak',d:'3× retail income',dur:20},{k:'fare',n:'Festival surge pricing',d:'2× fares',dur:20}];
const MSL=[[10,1],[25,2],[50,3],[100,5],[150,5],[200,8]];
const P2COST=15000;
const F={flow:l=>Math.max(.2,2.2*.955**l),desk:l=>Math.max(.15,1.6*.95**l),gate:l=>Math.max(.12,1.1*.95**l),walk:l=>1+.06*l,fare:l=>1.13**l,cap:l=>8+2*l,freq:l=>Math.max(18,50*.975**l)};
const UPS={
 station:[
  {k:'flow',n:'Entrance flow',b:8,g:1.15,m:80,v:l=>60/spawnI(l),f:v=>Math.round(v)+' riders/min'},
  {k:'desk',n:'Ticket desk',b:12,g:1.16,m:80,v:l=>F.desk(l)/stf('master',.1),f:v=>v.toFixed(2)+'s a ticket',note:'New window at Lv 10 and 25'},
  {k:'gate',n:'Gate speed',b:20,g:1.16,m:80,v:l=>F.gate(l)/stf('master',.1),f:v=>v.toFixed(2)+'s a rider',note:'New gate every 12 levels'},
  {k:'walk',n:'Moving walkways',b:60,g:1.3,m:25,v:F.walk,f:v=>Math.round(v*100)+'% walk speed'}
 ],
 train:[
  {k:'fare',n:'Ticket price',b:15,g:1.19,m:300,v:l=>F.fare(l)*cityM()*stf('cond',.25),f:v=>fmt(v)+' a ticket'},
  {k:'cap',n:'Carriage capacity',b:40,g:1.18,m:60,v:F.cap,f:v=>v+' seats'},
  {k:'freq',n:'Departures',b:50,g:1.22,m:40,v:l=>F.freq(l)/(1+.1*(fleet().length-1)),f:v=>'every '+v.toFixed(1)+'s',note:'Daytime wait per platform. Each level also makes arriving, boarding and departing 1% quicker (up to 40%), so rush hours fit more trains'}
 ]
};
const MT={
 serve:{s:()=>S.served,t:n=>'Sell '+fmt(n)+' tickets',b:40},
 sent:{s:()=>S.sent,t:n=>'Send off '+n+' trains',b:5},
 visits:{s:()=>S.visits,t:n=>'Shoppers buy '+fmt(n)+' times',b:30,req:()=>ROOMS.some(r=>S.rooms[r.k])},
 ups:{s:()=>S.ups,t:n=>'Buy '+n+' upgrade levels',b:10},
 vips:{s:()=>S.vips,t:n=>'Tap '+n+' VIP rider'+(n>1?'s':''),b:1},
 life:{s:()=>S.life,t:n=>'Earn '+fmt(n)+' coins',earn:1}
};

