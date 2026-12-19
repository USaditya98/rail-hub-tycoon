function update(dt){
 simT+=dt;maintTick(dt);foreTick(dt);parkTick(dt);moodTick(dt);seasonTick(dt);flowTick(dt);routingTick();lineTick(dt);challengeTick(dt);specsTick(dt);trafficTick(dt);sigTick();spawnT-=dt;
 if(spawnT<=0){let pre=0;for(const r of riders)if(r.st==='pre'||r.st==='kio')pre++;if(deskQ.length<QN()&&pre<70+QN()&&riders.length<paxMax()){if(quick>0&&simT<1){while(quick>0){mkQueued();quick--}}if(Math.random()<Math.max(0,(45-(S.rating??70))/90))S.lost=(S.lost||0)+1;else mk(false);spawnT+=spawnI(S.lv.flow)/(ev('tour')?3:1)/period(NOW()).dm/evm('riders')/demandM()/foreRid()*parkSlow()}else spawnT=.25}
 vipT-=dt;if(vipT<=0){vipT=55+Math.random()*50;if(deskQ.length<QN())mk(true)}
 bagT-=dt;if(bagT<=0){bagT=45+Math.random()*45;let p=null;for(let k=0;k<60&&!p;k++){const c=Math.floor(Math.random()*GW),rr2=8+Math.floor(Math.random()*(GH-9));if(!grid[rr2*GW+c]){const q=ctr(c,rr2);if(Math.abs(q[0]-LAY.q.x)>16||LAY.q.dx)p=q}}if(p)bag={x:p[0],y:p[1],end:simT+20}}
 if(bag&&simT>bag.end)bag=null;
 evT-=dt;if(evT<=0){evT=100+Math.random()*70;const e=pick(EVENTS);E={k:e.k,end:simT+e.dur,n:e.n,d:e.d};toast(e.n+': '+e.d+' for '+e.dur+'s');sfx('event')}
 platN=0;for(const r of riders)if(['esc','down','up','plat','board','xfer'].includes(r.st))platN++;
 for(const r of riders){
  r.mv=0;r.age+=dt;
  switch(r.st){
  case 'pre':{if(follow(r,dt)){if(r.kio&&!r.kd){r.st='kio';r.t=0}else if(r.type==='season'||r.etk){book(r);const open=ROOMS.filter(o=>S.rooms[o.k]&&shopOpen());if(open.length&&Math.random()<RTYPES.season.shop){const o=pick(open);r.room=o;r.path=route(r.x,r.y,o.out[0],o.out[1]).concat([o.door,inside(o)]);r.st='shop'}else{r.path=route(r.x,r.y,...appr());r.st='go'}}else if(deskQ.length<QN()){deskQ.push(r);const q=qpos(deskQ.length-1);r.path=route(r.x,r.y,q[0],q[1]);r.st='q'}}break}
  case 'kio':{r.t+=dt;if(r.t>1.2){const o=r.kio;r.kd=1;if(S.rooms[o.k]){earn(roomV(o,S.rooms[o.k])*tempM()*(ev('spree')?3:1)*evm('kiosk')*(SEA?SEA.shop:1)*shopSeaM(o.k)*RTM()*(r.type==='tourist'?1.5:1),r.x,r.y-14,'#8ff0c8');sfx('shop',140);S.visits++}r.path=toDoor(r.x,r.ex);r.st='pre'}break}
  case 'q':{if(follow(r,dt)){const i=deskQ.indexOf(r),[qx,qy]=qpos(i),at=move(r,qx,qy,dt);if(i===0&&at){const n=windows();for(let w=0;w<n;w++)if(!winBusy[w]){winBusy[w]=r;deskQ.shift();r.st='buy';r.w=w;r.t=0;r.path=[[winX(w),spotY()]];break}}}break}
  case 'buy':{if(follow(r,dt)){r.t+=dt;if(r.t>=F.desk(S.lv.desk)/stf('master',.1)){winBusy[r.w]=null;book(r);earn(r.paid=fareOf(r),r.x,r.y-12);sfx('coin',110);S.served++;gainXP(1);dirt(.05);const open=ROOMS.filter(o=>S.rooms[o.k]&&shopOpen());
   if(open.length&&Math.random()<RTYPES[r.type||'commuter'].shop){const o=pick(open);r.room=o;r.path=route(r.x,r.y,o.out[0],o.out[1]).concat([o.door,inside(o)]);r.st='shop'}
   else{r.path=route(r.x,r.y,...appr());r.st='go'}}}break}
  case 'shop':{if(follow(r,dt)){r.st='in';r.t=0}break}
  case 'in':{r.t+=dt;if(r.t>1.4){const o=r.room;earn(roomV(o,S.rooms[o.k])*tempM()*(ev('spree')?3:1)*evm('shop')*(SEA?SEA.shop:1)*shopSeaM(o.k)*RTM()*(r.type==='tourist'?1.5:1),r.x,r.y-10,'#8ff0c8');sfx('shop',140);S.visits++;dirt(.04);if(r.alight){r.path=[o.door,o.out].concat(route(o.out[0],o.out[1],LAY.ent,684));r.st='leave'}else{r.path=[o.door,o.out].concat(route(o.out[0],o.out[1],...appr()));r.st='go'}}break}
  case 'go':{if(follow(r,dt)){let b=-1,bl=99;for(let g=0;g<gates();g++)if(gateQ[g].length<bl){bl=gateQ[g].length;b=g}if(bl<8){gateQ[b].push(r);r.g=b;r.st='gq'}}break}
  case 'gq':{const q=gateQ[r.g],i=q.indexOf(r),gx=gateX(r.g),at=move(r,gx,262+i*9,dt);if(i===0&&at&&!gateBusy[r.g]&&platN<PLATMAX*(S.plat3?1.8:1)){gateBusy[r.g]=1;q.shift();r.st='gate';r.t=0;platN++}break}
  case 'gate':{const gx=gateX(r.g);if(move(r,gx,252,dt)){r.t+=dt;if(r.t>=F.gate(S.lv.gate)/stf('master',.1)){gateBusy[r.g]=0;if(r.type==='season')earn(r.paid=fareOf(r),r.x,r.y-10,'#a6e3ff');else if(r.etk){earn(r.paid=fareOf(r),r.x,r.y-10,'#a6e3ff');S.served++;gainXP(1)}r.st='esc';r.ex=LAY.e.reduce((a,b)=>Math.abs(b-gx)<Math.abs(a-gx)?b:a);r.path=[[r.ex+Math.random()*12-6,242]]}}break}
  case 'esc':{if(follow(r,dt)){r.st='down';r.path=[[r.x,216]]}break}
  case 'down':{if(follow(r,dt)){let i2=false;const di=destIsl(r.dest);if(S.plat3&&di)i2=di===2;else if(S.plat3){let n1=0,n2=0;for(const q of riders)if(q.st==='plat'||q.st==='up'){if(q.isl===2)n2++;else n1++}i2=n2/(S.plat4?2:1)<n1/(S.plat2?2:1)}r.isl=i2?2:1;r.x=(r.ex||LAY.e[0])+Math.random()*12-6;r.y=i2?-98:92;r.st='up';r.path=[[r.x,i2?-64:122]]}break}
  case 'up':{if(follow(r,dt)){r.st='plat';const sp=spot();if(r.isl===2)sp[1]-=192;r.path=[sp]}break}
  case 'plat':{follow(r,dt);break}
  case 'xfer':{if(follow(r,dt)){const to=r.to;r.isl=to;r.x=pick(LAY.e)+Math.random()*12-6;r.y=to===2?-98:92;r.st='up';r.path=[[r.x,to===2?-64:122]]}break}
  case 'board':{if(follow(r,dt)){r.dead=1;r.tr.boarded++;r.tr.fares=(r.tr.fares||0)+(r.paid||0);if(r.fc)r.tr.bfc++}break}
  case 'al1':{if(follow(r,dt)){const e=pick(LAY.e),g=Math.floor(Math.random()*gates()),gx=gateX(g);r.x=e+Math.random()*10-5;r.y=216;r.st='al2';r.path=[[r.x,244],[gx,250],[gx,266]]}break}
  case 'al2':{if(follow(r,dt)){const open=ROOMS.filter(o=>S.rooms[o.k]&&shopOpen());if(open.length&&Math.random()<.35){const o=pick(open);r.room=o;r.path=route(r.x,r.y,o.out[0],o.out[1]).concat([o.door,inside(o)]);r.st='shop'}else{r.path=route(r.x,r.y,LAY.ent,684);r.st='leave'}}break}
  case 'leave':{if(follow(r,dt)){if(r.y<700){r.path=[[LAY.ent+Math.random()*20-10,700],[cl(LAY.ent+Math.random()*200-100,20,380),845]]}else r.dead=1}break}
  }
 }
 if(riders.some(r=>r.dead))riders=riders.filter(r=>!r.dead);
 setTurn();for(const T of TR)tickTrain(T,dt);trainAudio(dt);pcT-=dt;if(pcT<=0){pcT=1;platChange();evTick();achTick();opsTick()}weather(dt);
 carT-=dt;if(carT<=0){carT=2.5+Math.random()*5;const d=Math.random()<.5?1:-1;cars.push({d,x:d>0?view.L-40:view.R+40,y:d>0?846:862,v:55+Math.random()*40,c:pick(['#ffc531','#ffffff','#2f80ed','#ff5a3c','#34495e'])})}
 for(const c of cars)c.x+=c.d*c.v*dt;cars=cars.filter(c=>c.x>view.L-60&&c.x<view.R+60);
 for(const p of pops)p.t+=dt;pops=pops.filter(p=>p.t<1.1);
 for(const p of fx){p.t+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=160*dt}fx=fx.filter(p=>p.t<.9);
 for(const c of flyc)c.t+=dt;if(flyc.some(c=>c.t>=c.d+.7)){flyc=flyc.filter(c=>c.t<c.d+.7);const w=$('wallet');w.classList.add('bump');setTimeout(()=>w.classList.remove('bump'),150)}
 while(log.length&&log[0][0]<simT-60)log.shift();while(costLog.length&&costLog[0][0]<simT-60)costLog.shift();
}

