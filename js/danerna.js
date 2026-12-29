/* ========== DANERNA: danska vikingar som slår läger när fyren är tänd (på prov) ==========
   William, 2026-12-29: danska vikingar dyker upp på öarna och bygger egna läger.
   De kommer bara när fyren är tänd (g.fl.win), och aldrig till Hemskär, Fyrskär eller Varärjag (DANINTE).
   Ett läger växer varje morgon: steg 1 tält och eld, steg 2 palissad och fler män, steg 3 fana och en skeppare.
   Varje morgon tar lägret lite skärv. De dör när de blir slagna (förut flydde de, och William undrade varför de inte dog). När alla i lägret är döda får spelaren tillbaka allt plus byte.
   De river aldrig det spelaren har byggt. Läger DANSISTA är det sista: det är störst, och sedan seglar de hem.
   Sätt DANSISTA till 0 om de ska fortsätta komma för alltid.
   Sparas i g.fl.dan: l = lägren [{k ö, x, y elden, n steg, kvar män, sk skepparen kvar, byt skärv de tagit, sist}],
   s = slagna läger, vila = morgnar till nästa landstigning, slut = de har seglat hem. Männen själva sparas inte, de ställs ut på nytt.
   Varje läger kan lämna något att hitta (danFynd). Där finns också plats för berättelsen. */
const DANSISTA=5,DANMAX=2,DANINTE='Hzv',DANMAN=[0,3,5,6],DANSTJAL=40,DANSYN=105;
Object.assign(FOE,{dan:{hp:100,sp:46,xp:35,c:[5,9]},danb:{hp:70,sp:42,xp:35,c:[5,9]},dans:{hp:900,sp:40,xp:300,c:[40,60]}});
const danLage=()=>g.fl.dan??={l:[],s:0,vila:0},danLager=()=>g.fl?.dan?.l||[],danPaO=p=>danLager().find(L=>L.k==p?.k);
const danar=e=>e.t=='dan'||e.t=='danb'||e.t=='dans',danStark=()=>1+.2*(g.fl.dan?.s||0);
let danPil=[],danFallna=[],danStart=0,danKo=[];

/* ---------- lägret: var det står och hur det växer. Rutor räknat från elden: [steg, sak, x, y, storlek] ---------- */
const DANBYGG=[[1,'eld',0,0,1],[1,'talt',-3,-2,2],[2,'talt2',2,-2,2],[2,'pal',-4,-3,1],[2,'pal',-3,-3,1],[2,'pal',-2,-3,1],[2,'pal',2,-3,1],[2,'pal',3,-3,1],[2,'pal',4,-3,1],[2,'pal',-4,-2,1],[2,'pal',4,-2,1],[3,'fana',0,-3,1],[3,'pal',-4,-1,1],[3,'pal',4,-1,1],[3,'tunna',-2,1,1],[3,'tunna',2,1,1]];
/* en öppen plats: bara land, inget som spelaren har byggt och inga fasta saker, och inte där spelaren står */
function danPlats(p){for(let n=0;n<160;n++){const x=p.x*PW+RI(6,PW-7),y=p.y*PH+RI(5,PH-5);if(P&&M==over&&hypot(P.x/TS-x,P.y/TS-y)<9)continue;let ok=true;
    for(let j=-4;j<=2&&ok;j++)for(let i=-5;i<=5;i++){const o=at(x+i,y+j,over);if(over.tile[(y+j)*WW+x+i]!=1||o&&(!NODE[o.t]||o.secret)||STIG.has((y+j)*WW+x+i)){ok=false;break}}
    if(ok)return[x,y]}return null}
function danRoj(L){for(let j=-3;j<=2;j++)for(let i=-4;i<=4;i++){const o=at(L.x+i,L.y+j,over);if(o&&NODE[o.t])rem(over,o)}}
function danBygg(L){danRoj(L);for(const[n,id,dx,dy,w]of DANBYGG){if(n>L.n)continue;const x=L.x+dx,y=L.y+dy;let ok=true;for(let j=0;j<w;j++)for(let i=0;i<w;i++)if(at(x+i,y+j,over)||P&&M==over&&hypot(P.x/TS-x-i-.5,P.y/TS-y-j-.5)<1.2)ok=false;if(ok)put(over,x,y,{t:'danl',id,o:L.k},w)}}
const danRiv=L=>{for(const o of[...over.obj.values()])if(o.t=='danl'&&o.o==L.k&&!o.ref){bits((o.x+o.w/2)*TS,(o.y+o.w)*TS-6,'#c9b48a',8);rem(over,o)}};
function danLanda(ny){const d=danLage(),fri=plots.filter(p=>p&&owned(p)&&!DANINTE.includes(p.k)&&!danPaO(p)).sort(()=>random()-.5),sista=DANSISTA&&d.s+d.l.length==DANSISTA-1;
  for(const p of fri){const q=danPlats(p);if(!q)continue;const L={k:p.k,x:q[0],y:q[1],n:sista?3:1,byt:0};if(sista)L.sist=1;d.l.push(L);danFyll(L);danBygg(L);
    danKo.push(tr(sista?'danSista':ny?'danForsta':'danLand',danNamn(L)));dirty=1;save();return L}return null}
const danNamn=L=>plots.find(p=>p?.k==L.k).n.replace(/\u00ad/g,'');
const danFyll=L=>{L.kvar=DANMAN[L.n]+(L.sist?2:0);L.sk=L.n>2?1:0;over.en=over.en.filter(e=>e.lag!=L)};
/* en ny morgon: lägren växer och tar skärv, och nya landstiger */
function danDag(){if(!g.fl.win||g.fl.dan?.slut)return;const d=danLage();
  for(const L of d.l){const n=min(DANSTJAL*L.n,g.c);g.c-=n;L.byt+=n;if(L.n<3){L.n++;danBygg(L);danKo.push(tr('danVaxer',danNamn(L),L.n))}else if(n)danKo.push(tr('danTar',danNamn(L),n));danFyll(L)}
  if(d.l.length<DANMAX&&--d.vila<=0&&(!DANSISTA||d.s+d.l.length<(d.l.length?DANSISTA-1:DANSISTA))){danLanda(!d.s&&!d.l.length);d.vila=2}}

/* ---------- männen ---------- */
function danUt(L){const har=over.en.filter(e=>e.lag==L);let man=har.filter(e=>e.t!='dans').length;const ny=(t,i)=>{const pl=[[-1,1],[1,1],[0,2],[-2,0],[2,0],[-1,-1],[1,-1],[0,-2]][i%8];foe(over,t,(L.x+.5+pl[0])*TS,(L.y+.8+pl[1])*TS);const e=over.en.at(-1);e.hp=e.mx=FOE[t].hp*danStark();e.lag=L;e.hx=e.x;e.hy=e.y;e.st='w';e.f=pl[0]>0};
  while(man<L.kvar)ny(man%3==2?'danb':'dan',man++);if(L.sk&&!har.some(e=>e.t=='dans'))ny('dans',7)}
function danAI(e,dt,dx,dy,l){const f=FOE[e.t],L=e.lag,cx=(L.x+.5)*TS,cy=(L.y+1)*TS,borta=hypot(P.x-cx,P.y-cy),chef=e.t=='dans';
  e.lyft=e.st=='k';
  if(e.st=='k'){if(e.cd<0){if(e.t=='danb'){danPil.push({x:e.x,y:e.y-8,vx:e.dx*135,vy:e.dy*135,t:1.4});ton(700,.08,.08,'triangle',300);e.st='z';e.cd=R(1.1,1.7)}else{e.st='l';e.cd=chef?.4:.24;ton(240,.14,.1,'sawtooth',120)}}return[0,0]}
  if(e.st=='l'){if(e.cd<0){e.st='z';e.cd=chef?1.1:R(.7,1.1);if(chef){ringar.push({x:e.x,y:e.y,t:0,r:34,c:'220,90,70'});shake=.2;if(hypot(P.x-e.x,(P.y-e.y)/.62)<34)hurt(2,e.x,e.y)}}return[e.dx*(chef?170:190),e.dy*(chef?170:190)]}
  if(e.st=='z'){if(e.cd<0)e.st='w';return[0,0]}
  /* skepparen blåser i hornet en gång, och två till kommer */
  if(chef&&!e.horn&&e.hp<e.mx/2){e.horn=1;L.kvar+=2;e.st='z';e.cd=1;pop(e.x,e.y-30,tr('danHorn'),'#ffe36b');ton(150,.9,.2,'sawtooth',155);ton(226,.9,.12,'sawtooth',230,.1);return[0,0]}
  /* ser dig, eller har blivit slagen. Går du långt från lägret går de tillbaka och hämtar andan */
  if(borta>230)e.arg=0;else if(l<DANSYN||e.hp<e.mx&&l<170){if(!e.arg){e.arg=1;e.cd=R(.2,.7);pop(e.x,e.y-22,'!','#ffb5a8');for(const q of over.en)if(q.lag==L&&hypot(q.x-e.x,q.y-e.y)<60&&!q.arg){q.arg=1;q.cd=R(.4,1.2)}}}
  if(!e.arg){e.hp=min(e.mx,e.hp+dt*e.mx/12);const hx=e.hx-e.x,hy=e.hy-e.y,h=hypot(hx,hy);if(h<4)return[0,0];return[hx/h*f.sp*.6,hy/h*f.sp*.6]}
  if(e.t=='danb'){if(e.cd<0&&l<150){e.st='k';e.cd=.6;e.dx=dx/l;e.dy=dy/l;return[0,0]}const v=l<70?-1:l>115?1:0,s=sin(e.b)*.5;return[(dx/l*v-dy/l*s)*f.sp,(dy/l*v+dx/l*s)*f.sp]}
  if(l<(chef?64:40)&&e.cd<0){e.st='k';e.cd=chef?.65:.45;e.dx=dx/l;e.dy=dy/l;ton(170,.2,.06,'square',220);return[0,0]}
  if(l<24)return[0,0];const s=sin(e.b*1.3+e.hx)*.45;return[(dx/l-dy/l*s)*f.sp,(dy/l+dx/l*s)*f.sp]}
/* en slagen man faller och bleknar bort. När den sista är död är lägret ditt */
function danDog(e){if(e.borta)return;e.borta=1;const L=e.lag;pop(e.x,e.y-24,tr('danDod'),'#ffb5a8');danFallna.push({x:e.x,y:e.y,t:1.8,typ:e.t,f:P.x<e.x});ton(130,.3,.12,'sawtooth',50);if(e.t=='dans')L.sk=0;else L.kvar=max(0,L.kvar-1);if(L.kvar||L.sk){save();return}
  const d=danLage(),x=(L.x+.5)*TS,y=(L.y+.5)*TS,bonus=round(120*L.n*danStark());d.l=d.l.filter(q=>q!=L);d.s++;danRiv(L);danPil=[];g.c+=L.byt;
  for(let i=0;i<min(60,bonus/5);i++)dropIt('skarv',x,y);g.c+=max(0,bonus-floor(min(60,bonus/5)));for(let i=L.n;i--;)dropIt(pick(['barnsten','tackjarn','mjod']),x,y);
  xp(60*L.n);shake=.4;ringar.push({x,y,t:0,r:90,c:'255,227,107'});tune([392,523,659,784,1047]);danKo.push(tr('danVann',danNamn(L),L.byt+bonus));
  const f=danFynd(d.s);if(f){g.ut[f]=(g.ut[f]||0)+1;fira(2,['yxa2'],UTR[f].n,tr('danFynd')+' '+bonusText(UTR[f].b),'#6b1f2a')}
  if(L.sist){d.slut=1;d.l=[];setTimeout(()=>show(tr('danSlutTitel'),tr('danSlut',d.s)),f?0:2500)}dirty=1;save()}
/* det som ligger kvar i lägret: läger 2 och det sista ger utrustning som inte går att tillverka */
const danFynd=n=>n==2?'danskold':n==DANSISTA||!DANSISTA&&n==5?'danyxa':null;

/* ---------- varje ögonblick ---------- */
function danTick(dt){if(!g.fl.win||M!=over)return;const d=danLage();
  /* de första kommer en stund efter att fyren tänts */
  if(!d.l.length&&!d.s&&!d.slut&&(danStart+=dt)>20){danStart=0;if(danLanda(1))d.vila=2}
  if(danKo.length&&time-msgTid>3){const s=danKo.shift();msg(s);ton(150,.7,.1,'sawtooth',155)}
  for(const L of d.l)if(hypot((L.x+.5)*TS-P.x,(L.y+.5)*TS-P.y)<420)danUt(L);
  danFallna=danFallna.filter(q=>(q.t-=dt)>0);
  danPil=danPil.filter(b=>{b.t-=dt;b.x+=b.vx*dt;b.y+=b.vy*dt;if(hypot(P.x-b.x,P.y-6-b.y)<8){hurt(1,b.x,b.y);return false}const o=at(floor(b.x/TS),floor((b.y+8)/TS),over);return b.t>0&&!(o&&SOLID(o)&&o.t!='danl')})}

/* ---------- bilderna: samma figur som spelaren, i rött, vitt och svart ---------- */
const DANFIG={},danFig=t=>DANFIG[t]??=t=='dans'?figurer('#2b2430','#15121a',{hjalm:'#e0a93a',kropp:'#6d6570',mantel:'#a8262e',off:'#f2ead8'}):t=='danb'?figurer('#f2ead8','#c9bda2',{hjalm:'#8a5a3a',off:'#a8262e'}):figurer('#a8262e','#6b1620',{hjalm:'#5c6470',off:'#f2ead8'});
let danYxa=null;
function ritaDan(e){const F=danFig(e.t),gar=e.arg&&e.st=='w'||hypot(e.x-e.hx,e.y-e.hy)>5&&e.st=='w',ry=!e.arg?0:abs(P.x-e.x)>abs(P.y-e.y)?2:P.y<e.y?1:0,s=F[ry][gar?floor(e.b*7)%4:0],stor=e.t=='dans';
  const v=ry==2&&P.x<e.x,m=v?-1:1;
  const vapen=()=>{if(e.t=='danb'){X.save();X.translate(round(e.x-view.x)+m*6,round(e.y-view.y)-7);X.scale(m,1);X.strokeStyle=INK;X.lineWidth=3;X.beginPath();X.arc(-3,0,7,-1.2,1.2);X.stroke();X.strokeStyle='#b07a4a';X.lineWidth=1.5;X.beginPath();X.arc(-3,0,7,-1.2,1.2);X.stroke();if(e.lyft){X.fillStyle='#fff3d6';X.fillRect(-7,-1,11,1)}X.restore();return}
    danYxa??=utrBild('hand','#c9d6dd',true);X.save();X.translate(round(e.x-view.x)+m*5,round(e.y-view.y)-(stor?10:7));X.scale(m*(stor?1.5:1),stor?1.5:1);X.rotate(e.lyft?-1.5:e.st=='l'?1.2:.35);X.drawImage(danYxa,-1,-13);X.restore()};
  shad(e.x,e.y,stor?9:6);if(ry==1)vapen();
  if(stor){const b=e.hit>0?flash(s):s,w=s.width*1.5,h=s.height*1.5;X.save();X.translate(round(e.x-view.x),round(e.y+3-view.y));X.scale(v?-1:1,1);X.drawImage(b,-w/2,-h,w,h);X.restore()}else sp(s,e.x,e.y+2,v,e.hit>0);
  if(ry!=1)vapen();if(e.lyft){X.fillStyle='#ffb5a8';X.fillRect(round(e.x-view.x),round(e.y-view.y)-(stor?38:28),2,5);X.fillRect(round(e.x-view.x),round(e.y-view.y)-(stor?31:21),2,2)}}
const taltBild=(a,b)=>spr(32,28,q=>{q.t(0,28,16,2,32,28,a);for(let i=0;i<4;i++)q.t(16,2,i*8+4,28,i*8+8,28,b);q.t(11,28,16,12,21,28,'#2a1d22').r(15,0,2,5,'#7a4b34').p('#7a4b34',13,0,14,1,18,0,17,1).r(0,27,11,1,'#0003').r(21,27,11,1,'#0003')});
S.danl={talt:taltBild('#f2ead8','#a8262e'),talt2:taltBild('#e4d8bd','#6b1f2a'),
  eld:[0,1].map(f=>spr(16,18,q=>q.r(1,14,14,3,'#5a3526').r(3,12,10,3,'#7a4b34').e(3,16,2,1.4,'#8f7f8c').e(13,16,2,1.4,'#8f7f8c').e(8,17,2,1.2,'#8f7f8c').t(3,14,f?6:9,1,13,14,'#e8652b').t(5,14,f?10:7,5,11,14,'#ffc04a').t(7,14,8,9,10,14,'#fff3b0'))),
  pal:spr(16,24,q=>{for(let i=0;i<3;i++)q.r(i*5+1,4,4,20,i%2?'#8f5a36':'#7a4b34').t(i*5+1,4,i*5+3,0,i*5+5,4,'#c98a52').r(i*5+1,5,1,18,'#a86d40');q.r(0,11,16,2,'#d9b878')}),
  fana:spr(20,40,q=>q.r(2,0,2,40,'#7a4b34').r(2,0,1,40,'#a86d40').t(4,2,20,2,4,18,'#a8262e').r(4,2,15,2,'#e0a93a').p('#15121a',7,7,8,6,9,6,10,7,8,8,9,8,7,9,6,8,11,6,9,9).r(1,37,4,3,'#6d6070')),
  tunna:spr(14,16,q=>q.e(7,4,5.4,2.4,'#a86d40').r(1,4,12,10,'#8f5a36').e(7,13,5.6,2.4,'#7a4b34').on().r(0,6,14,2,'#5c6470').r(0,11,14,2,'#5c6470').r(3,3,2,12,'#b97c4b').off())};
const danlBild=o=>o.id=='eld'?S.danl.eld[floor(time*6)%2]:S.danl[o.id];
/* den som dött ligger kvar en stund */
function ritaDanFallna(){for(const q of danFallna){const s=danFig(q.typ)[0][0],k=q.typ=='dans'?1.5:1,a=1-min(1,(1.8-q.t)*6);X.save();X.globalAlpha=min(1,q.t);X.translate(round(q.x-view.x),round(q.y-view.y));X.rotate((q.f?1:-1)*PI/2*(1-a));X.drawImage(s,-s.width/2*k,-s.height*k+(1-a)*8,s.width*k,s.height*k);X.restore()}}
function ritaDanPil(){for(const b of danPil){const l=hypot(b.vx,b.vy),x=b.x-view.x,y=b.y-view.y;for(const[c,w]of[[INK,3],['#f2ead8',1]]){X.strokeStyle=c;X.lineWidth=w;X.beginPath();X.moveTo(x-b.vx/l*5,y-b.vy/l*5);X.lineTo(x+b.vx/l*5,y+b.vy/l*5);X.stroke()}}}
/* mål och karta */
const danText=()=>{const d=g.fl.dan,n=d?.l.length;return d?.slut||!n?'':'. '+tr('danMal',n,d.l.map(danNamn).join(', '))};
