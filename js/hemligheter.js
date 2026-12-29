/* ========== HEMLIGHETER: tolv små gåtor, en på varje ö utom Fyrskär ==========
   Gåtorna är beslutade och beskrivna i story/quests.md (The twelve puzzles). Ingen av dem krävs för att tända fyren.
   Sakerna är av typen 'hem' (i vägen) eller 'hemg' (ligger på marken), och o.id säger vilken. Bilderna står i HB.
   Lösta gåtor sparas i g.fl.hem (en lista med id:n ur HEM). Saknas listan är inget löst, så gamla sparningar fungerar.
   Texterna står i sprak.js: h.<id> är svaret, hh.<id> är det man ser när man undersöker för tidigt. Det säger bara vad som står där, aldrig vad man ska göra.
   Den blanka stenen på Klurskär har tolv koppar runt sig. Undersök den för att sätta dit bitarna (stenRing). */
const HEM=['stund','ost','knut','femte','spiral','anka','ljung','baksida','hal','klockor','repa','skal'];
const hemLost=id=>!!g.fl.hem?.includes(id),hemN=()=>g.fl.hem?.length||0,hemPlot=k=>plots.find(p=>p?.k==k);
const varm=()=>g.day>.5&&g.day<.72;            /* kopparhimlen, samma tid som ritning.js målar den */
const LYKTR=84;                                /* så långt når en lyktas sken, som i foes() */

/* Gåtorna säger inget om sig själva (William, 2026-12-29: de var för lätta). Ledtråden till varje gåta är delad i två
   ristningar på två andra öar (LEDPLATS: gåta: [[ö, x, y], [ö, x, y]]), och spelaren får själv lista ut vilka som hör ihop.
   Texterna är led.<id>1 och led.<id>2 i sprak.js. De man har läst sparas i g.fl.led och står under kartan i den ordning man hittade dem. */
const LEDPLATS={anka:[['H',5,9],['s',9,3.5]],klockor:[['a',11,8.5],['k',6,10]],baksida:[['b',10.5,8.5],['H',12,9]],spiral:[['t',12,7],['g',5,9]],stund:[['l',5,7.5],['d',5,8]],ljung:[['g',9,9],['a',6,5]],
 femte:[['r',5,7.5],['b',5,6]],ost:[['s',4.5,7],['r',11,5]],hal:[['d',11,6],['t',5,4.5]],knut:[['k',11.5,5.5],['v',12,6]],repa:[['m',5,5],['l',11,4.5]],skal:[['v',5,8],['m',5,10]]};
const HEMO={r:'stund',g:'ost',H:'knut',s:'femte',b:'spiral',a:'anka',l:'ljung',t:'baksida',k:'hal',m:'klockor',v:'repa',d:'skal'};
/* klockorna ska ringas som en liten melodi. 0 är störst, 2 är minst */
const MELODI=[0,2,2,1,0];
const hemKarta=k=>HEMO[k]?tr(hemLost(HEMO[k])?'ledLost':'ledKvar'):'';
function ledLista(){const a=(g.fl.led||[]).filter(i=>!hemLost(i.slice(0,-1)));return`<h3 class="kh">${tr('ledRubrik')}</h3><p class="kinfo">${tr('ledAntal',g.fl.led?.length||0,HEM.length*2)}</p>${a.map(i=>`<p class="ristning">${tr('led.'+i)}</p>`).join('')}`}
function lasPlanka(o){const id=o.id.slice(4);if(!g.fl.led?.includes(id)){(g.fl.led??=[]).push(id);dirty=1;save()}show(tr('ledPlanka'),`<p class="ristning">${tr('led.'+id)}</p><p class="tips">${tr('ledSpar')}</p>`)}
/* några gåtor går inte att prova sig igenom: fel val, och de tiger till nästa morgon */
const hemTyst=id=>g.fl.tyst?.[id]==(g.dag||1),hemFel=id=>{(g.fl.tyst??={})[id]=g.dag||1;ton(110,.3,.12,'square',70);msg(tr('hemFel'));save()};

/* ---------- platserna. Läggs också till i gamla sparningar ---------- */
function hemPlatser(){const l=(k,dx,dy,id,t='hem',w=1)=>{const p=hemPlot(k);if(p)laggPlats(p,...inP(p,dx,dy).map(round),{t,id},w)};
  l('r',10,8.5,'stund','hemg');l('g',11,6,'ost');l('m',10.5,9,'vrak');l('s',11,8,'femte');
  l('b',6,9,'lada');l('b',7,9.3,'spiral','hemg',2);l('a',5,8.5,'anka');l('l',10.5,8,'ljung','hemg',2);
  /* fem ihåliga stenar i ring på Skvallerskär. Den mot öppna havet (öster) har ett skal i hålet */
  for(let i=0;i<5;i++){const a=i/5*2*PI;l('k',9+cos(a)*1.7,8.2+sin(a)*1.5,'hal'+i)}
  /* klockorna hänger utspridda (William, 2026-12-29). Sparningar där de hängde bredvid varandra flyttas isär */
  {const k=[0,1,2].map(i=>[...over.obj.values()].find(o=>!o.ref&&o.id=='klocka'+i));if(k[0]&&k[1]&&hypot(k[0].x-k[1].x,k[0].y-k[1].y)<6)for(const o of k)if(o)rem(over,o)}
  l('m',4.2,8.5,'klocka0');l('m',8.4,3.8,'klocka1');l('m',12,6,'klocka2');
  /* ristningarna: två till varje gåta, aldrig på gåtans egen ö */
  for(const id in LEDPLATS)LEDPLATS[id].forEach((q,i)=>l(...q,'led-'+id+(i+1),'skylt'));l('v',11.5,9,'repa','hemg');
  for(let i=0;i<3;i++){const p=hemPlot('d'),[x,y]=inP(p,6,3).map(round);laggPlats(p,x-1+i*1.5|0,y-1,{t:'hem',id:'skal'+i},1)}}

/* ---------- lösa och betala ---------- */
function hemKlar(id,skarv,sak,n){if(hemLost(id))return;(g.fl.hem??=[]).push(id);if(skarv)g.c+=skarv;if(sak)gain(sak,n);
  const s=[skarv?'+'+skarv+' '+tr('coins',skarv):'',sak?'+'+n+' '+NAME[sak].toLowerCase():''].filter(Boolean).join(', ');
  msg(tr('h.'+id));pop(P.x,P.y-26,s,'#ffe36b');bits(P.x,P.y-10,'#ffe36b',14);tune([523,659,880,1047]);xp(10+2*g.lv);dirty=1;save();
  if(hemN()==1)setTimeout(()=>msg(tr('hemForsta')),4200)}
/* Den blanka stenen: första och andra gången är gåtan, sedan sätter man dit bitarna */
function stenRing(){if(!hemLost('femte')){if((g.fl.femteN=(g.fl.femteN||0)+1)<3){msg(tr('hh.femte'));return}hemKlar('femte',15);return}
  const n=hemN(),f=g.fl.hemSatt||0;g.fl.hemSatt=n;dirty=1;ton(520,.12,.1,'sine',780);
  if(n>=12&&!g.fl.hemHel){g.fl.hemHel=1;g.c+=15;gain('barnsten',1);g.hp=maxHp();shake=.3;ringar.push({x:P.x,y:P.y,t:0,r:70,c:'255,214,92'});tune([392,523,659,784,1047,1319]);msg(tr('hemHel'));setTimeout(()=>msg(tr('hemSkal')),4200)}
  else if(n>=8&&f<8){g.c+=10;msg(tr('hem8'));tune([523,659,784])}
  else if(n>=4&&f<4){msg(tr('hem4'));ton(1200,.04,.1,'square')}
  else msg(tr('hemRing',n));save()}

/* ---------- vad som syns och går att använda just nu ---------- */
const lyktaNara=(x,y)=>[...over.obj.values()].some(o=>o.t=='lykta'&&hypot((o.x+.5)*TS-x,(o.y+.5)*TS-y)<LYKTR);
function hemSyns(o){if(o.id=='spiral')return !!g.fl.spiral&&!hemLost('spiral');
  if(o.id=='repa')return !hemLost('repa')&&night()>.6&&!lyktaNara((o.x+.5)*TS,(o.y+.5)*TS);return true}
function hemKan(o){const id=o.id;if(o.t=='brunn')return !hemLost('knut');
  if(o.t!='hem'&&o.t!='hemg')return true;if(!hemSyns(o))return false;
  if(id=='femte')return true;if(id=='vrak')return !hemLost('knut');if(id=='lada')return !hemLost('spiral');
  if(id[0]=='h')return !hemLost('hal');if(id.startsWith('klocka'))return !hemLost('klockor');
  if(id.startsWith('skal'))return !hemLost('skal');return !hemLost(id)}
const anvandbar=o=>USE[o.t]&&hemKan(o);

/* ---------- använda ---------- sant om saken var en hemlighet */
function hemAnv(o){const id=o.id;
  /* baksidan av varningsskylten på Trollö, bara på natten och bakifrån (norr om skylten) */
  if(o.t=='skylt'&&id=='troll'&&night()>.3&&P.y<(o.y+.6)*TS&&!hemLost('baksida')){hemKlar('baksida',10);return true}
  if(o.t!='hem'&&o.t!='hemg'&&o.t!='brunn')return false;if(!hemKan(o))return true;
  if(o.t=='brunn'||id=='vrak'){const k=id=='vrak'?'knutV':'knutB',a=id=='vrak'?'knutB':'knutV';
    if(g.fl[k])msg(tr('knutSedd'));else{g.fl[k]=1;ton(420,.1,.1,'triangle',600);if(g.fl[a])hemKlar('knut',20);else{msg(tr(id=='vrak'?'hh.vrak':'hh.brunn'));save()}}}
  else if(id=='femte')stenRing();
  else if(id=='stund')varm()?hemKlar('stund',0,'barnsten',1):msg(tr('hh.stund'));
  else if(id=='ost')P.x>(o.x+.9)*TS?hemKlar('ost',0,'malm',4):msg(tr('hh.ost'));   /* bara från östra sidan */
  else if(id=='lada')msg(tr('hh.spiral'));
  else if(id=='spiral')hemKlar('spiral',0,'glas',1);
  else if(id=='anka')g.fl.ankSitt?hemKlar('anka',15):msg(tr('hh.anka'));
  else if(id=='ljung')hemKlar('ljung',0,'lingon',8);
  else if(id.startsWith('hal')&&hemTyst('hal')||id.startsWith('skal')&&hemTyst('skal'))msg(tr('hemTiger'));
  else if(id.startsWith('hal')&&id!='hal0')hemFel('hal');
  else if(id.startsWith('skal')&&id!='skal2')hemFel('skal');
  else if(id=='hal0'){ton(900,.5,.1,'sine',1700);ton(1700,.6,.07,'sine',1100,.5);hemKlar('hal',8)}
  else if(id=='repa')hemKlar('repa',10);
  else if(id=='skal2')hemKlar('skal',10);
  else if(id.startsWith('klocka'))klocka(+id[6],o);
  return true}
/* klockorna: 0 är störst och lägst, 2 är minst. Efter fem slag är det rätt eller tyst, och inget däremellan säger vilket */
function klocka(n,o){ton([196,294,440][n],1.1,.18,'sine');ton([392,588,880][n],.7,.06,'sine');o.sh=.35;const r=g.fl.klock||(g.fl.klock=[]);
  r.push(n);dirty=1;if(r.length<MELODI.length)return;g.fl.klock=[];if(r.some((v,i)=>v!=MELODI[i]))setTimeout(()=>{ton(110,.3,.12,'square',70);msg(tr('tystnar'))},450);
  else{gain('kol',2);hemKlar('klockor',20)}}

/* ---------- varje ögonblick ---------- */
let msgTid=-9;
const HNARA={r:['stund',['stund']],g:['ost',['ost']],s:['femte',['femte']],b:['spiral',['lada']],a:['anka',['anka']],l:['ljung',['ljung']],k:['hal',['hal0']],m:['klockor',['klocka0','klocka1','klocka2']],v:['repa',['repa']],d:['skal',['skal1']],t:['baksida',['troll']]};
function hemTick(){if(M!=over||floor(time*4)==floor((time-.017)*4))return;
  /* ankorna: spelaren har varit vid stenankan, är inte för nära men kan se dem, och alla fem sitter */
  if(!g.fl.ankSitt&&g.fl.hh?.includes('anka')&&ankor.length&&ankor.every(a=>{const d=hypot(a.x-P.x,a.y-P.y);return a.st=='sitt'&&d>SKRAMS&&d<400})){g.fl.ankSitt=1;ton(660,.15,.08,'sine',880)}
  const p=plotAt(floor(P.x/TS),floor(P.y/TS));if(!owned(p))return;
  const h=HNARA[p.k];if(!h||hemLost(h[0])||time-msgTid<4)return;if(g.fl.hh?.includes(h[0]))return;
  for(const o of over.obj.values())if(!o.ref&&h[1].includes(o.id)&&(o.t!='troll')&&plotAt(o.x,o.y)==p&&hypot((o.x+.5)*TS-P.x,(o.y+.5)*TS-P.y)<64){(g.fl.hh??=[]).push(h[0]);return}}
/* en ny dag: har ingen krabba dödats på Sandlådan under dagen som gick ligger en spiral i sanden */
function hemDag(dagen){const b=hemPlot('b');if(owned(b)&&g.fl.bDag&&g.fl.krDag!=dagen)g.fl.spiral=1;if(owned(b))g.fl.bDag=1}
function hemKrabba(e){if(e.t=='krabba'&&plotAt(floor(e.x/TS),floor(e.y/TS))?.k=='b')g.fl.krDag=g.dag||1}

/* ---------- bilderna ---------- */
const HS1='#8f7f8c',HS2='#b9a3a4',HS3='#e2c9c0';
const hal=pl=>spr(16,24,q=>{q.r(2,7,12,17,HS1).e(8,7,6,6,HS1).on().r(2,1,4,23,HS2).p(HS3,4,3,5,2,4,8).p('#6d6070',12,18,10,21,5,20).off().e(8,9,2.8,3.4,pl?'#f6ead0':'#2a2036');if(pl)q.p('#d9b99a',7,8,8,10,9,8,6,10).p('#fff',7,7)});
const klockbild=n=>{const r=[5,3.8,2.6][n];return spr(18,28,q=>{q.r(2,3,3,25,'#7a4b34').r(3,1,11,3,'#8f5a36').r(13,3,2,4,'#7a4b34').p('#b07a4a',4,1,7,1,10,1).r(2,8,1,18,'#5a3526');q.e(11,8+r,r,r,'#c98a2a').r(round(11-r),round(8+r),round(r*2)+1,round(r),'#c98a2a').on().e(10,7+r,r*.5,r*.7,'#ffd65c').off().r(11,round(9+r*2),1,2,'#5a3526');if(n==0)q.r(1,20,8,7,'#8f5a36').r(1,22,8,1,'#5a3526').p('#e0a93a',5,24)})};
const strandskal=v=>spr(12,14,q=>{q.e(6,9,5.6,4.6,HS1).on().e(5,7,4,2.5,HS2).off();v?q.t(6,2,1,10,11,10,'#f6ead0').p('#d9a08a',6,5,4,8,8,8,6,8):q.t(1,3,11,3,6,11,'#f6ead0').p('#d9a08a',6,8,4,5,8,5,6,5)});
const HB={
 stund:[0,1].map(v=>spr(16,10,q=>{q.e(8,6,7,3,v?'#e8b45c':'#dcc490').p(v?'#ffe08a':'#e9d6a8',4,5,7,7,11,5).p(v?'#e8921d':'#cdb27a',6,5,9,6,10,7,5,7)},0)),
 ost:spr(16,16,q=>q.e(8,10,7.4,5.6,'#7d7079').on().e(6,7,5,3.4,'#94868d').off().r(12,6,3,8,'#e6dcd6').p('#c9b6ae',12,8,13,11,14,7).p('#e88a4a',13,9,14,12)),
 vrak:spr(18,26,q=>q.r(3,6,4,20,'#7a4b34').t(3,8,12,0,14,4,'#7a4b34').t(3,8,14,4,7,10,'#8f5a36').r(3,8,1,18,'#5a3526').r(2,14,6,1,'#d9b878').r(2,16,6,1,'#d9b878').p('#a88246',3,15,5,15,7,15)),
 femte:spr(14,20,q=>q.r(1,4,12,16,HS1).e(7,5,6,5,HS1).on().r(1,0,4,20,HS2).p(HS3,3,3,4,2).p('#6d6070',10,16,9,10)),
 lada:spr(18,14,q=>q.t(0,13,4,2,18,9,'#a86d40').t(0,13,18,9,16,14,'#8f5a36').t(3,12,6,5,14,9,'#3a2a2a').p('#e6b075',5,3,9,5,13,7).e(3,13,3,1.4,'#ecd69c')),
 spiral:spr(30,24,q=>{for(let a=0;a<17;a+=.12){const r=1+a*.62;q.p('#a87f3c',round(15+cos(a)*r),round(12+sin(a)*r*.8))}},0),
 anka:spr(14,12,q=>q.e(6,8,5,3,HS1).e(10,4,2.4,2.4,HS1).on().e(5,7,3.6,1.6,HS2).p(HS3,9,3,4,6).off().r(12,4,2,1,HS2).p('#6d8a4e',2,10,8,10)),
 ljung:spr(30,24,q=>{for(let i=0;i<14;i++){const a=i/14*6.283,x=round(15+cos(a)*12),y=round(12+sin(a)*9);q.p('#4a7d56',x,y+1,x+1,y+1).p('#b05c9c',x,y,x-1,y).p('#cb7cb4',x+1,y,x,y-1)}},0),
 hal:[hal(0),hal(1)],klocka:[0,1,2].map(klockbild),skal:[strandskal(0),strandskal(1)],
 repa:spr(14,12,q=>q.p('#eaf6ff',7,11,7,10,7,9,7,8,6,7,5,6,4,5,3,4,7,7,7,6,7,5,7,4,7,3,8,7,9,6,10,5,11,4),0)};
function hemBild(o){if(!hemSyns(o))return null;const id=o.id;
  if(id=='stund')return hemLost(id)?null:HB.stund[varm()?1:0];if(id=='ljung')return HB.ljung;
  if(id.startsWith('hal'))return HB.hal[0];if(id.startsWith('klocka'))return HB.klocka[id[6]];
  if(id.startsWith('skal'))return HB.skal[id=='skal2'&&!hemLost('skal')?1:0];return HB[id]}
/* de tolv kopparna i marken runt den blanka stenen. Fyllda koppar har öns färg */
function ritaKoppar(o){const cx=(o.x+.5)*TS-view.x,cy=(o.y+.8)*TS-view.y,n=g.fl.hemSatt||0,f=['#f0981f','#d9dde2','#b7c267','#e9e2cf','#f3e4b6','#8fa04a','#cb7cb4','#4e6a44','#f6ead0','#c98a2a','#a9a3a5','#f0b6a0'];
  for(let i=0;i<12;i++){const a=i/12*2*PI-PI/2,x=round(cx+cos(a)*21),y=round(cy+sin(a)*13),k=(g.fl.hem||[])[i],fyllt=i<n&&k;X.fillStyle=INK;X.fillRect(x-2,y-1,5,3);X.fillStyle=fyllt?f[HEM.indexOf(k)]:'#4a5a50';X.fillRect(x-1,y-1,3,2);if(fyllt&&n>=8){X.fillStyle='#fff6d0';X.fillRect(x-1,y-1,1,1)}}}
