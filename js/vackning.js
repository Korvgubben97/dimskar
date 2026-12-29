/* ========== VÄCKNING: alla tretton öar kan väckas i tre steg ==========
   Varje ö i VACK har en väckarsten. Varje steg kostar skärv, material och ibland en sak av utrustning (en som ligger i väskan).
   Varje steg ändrar hur ön ser ut och ger en bonus som stannar för alltid.
     steg 1: ön ger mer (ger), läggs på i hitObj och hos järnträlarna
     steg 2: en gåva varje morgon (gava). Den ligger kvar vid stenen, högst VACKDAGAR morgnar, och hämtas där
     steg 3: en kraft som följer spelaren överallt. De flesta är en vanlig bonus (kraft, läggs på i utr()). Resten: orken, läkningen och
       fyrens öga i vackTick, slagen och hjärtana i varld.js, ljuset i render() och verkstäderna (vackVerk)
   Sparas i g.fl.vack ({ö: steg}) och g.fl.vackG ({ö: gåvor som väntar}). Saknas de är inget väckt, så gamla sparningar fungerar.
   Varje ö har en rad i VACK, bilder i VDEK och texter i sprak.js (vackNamn och vackText). */
/* f = runornas och gnistornas färg, m = mörk färg på kortet när ön vaknar */
const VACKDAGAR=3,VACK={
 H:{f:'#ffd257',m:'#7a4a12',plats:[5,6],ger:{ved:1,granit:1},gava:{paj:1,potatis:4},
  steg:[{skarv:100,c:{ved:30,granit:20}},{skarv:900,c:{ved:60,rep:8,lingon:30}},{skarv:4000,c:{ved:120,glas:10,honung:10},utr:'spanne'}]},
 a:{f:'#f2a7c8',m:'#7d3b5e',plats:[10,5],ger:{vass:2,lingon:2},gava:{fisk:4,honung:2},
  steg:[{skarv:150,c:{vass:30,rep:5}},{skarv:1200,c:{honung:8,glas:6,lingon:40}},{skarv:5000,c:{honung:20,glas:12,svamp:20},utr:'vasskappa'}]},
 b:{f:'#ff9d7a',m:'#8a3f2a',plats:[10,5],ger:{sand:2,vass:1},gava:{glas:3},
  steg:[{skarv:150,c:{sand:30,vass:15}},{skarv:1000,c:{sand:60,glas:6}},{skarv:4200,c:{sand:100,glas:15},utr:'glasring'}],kraft:{skydd:.25}},
 l:{f:'#c98af0',m:'#5a3580',plats:[5.5,6],ger:{lingon:2,vass:1},gava:{paj:2},
  steg:[{skarv:200,c:{lingon:40,rep:5}},{skarv:1400,c:{lingon:80,honung:8}},{skarv:4800,c:{lingon:120,honung:15,glas:8},utr:'lingonband'}],kraft:{hj:2,mat:1}},
 t:{f:'#8ff0b0',m:'#1f5a3c',plats:[10,9],ger:{ved:2,svamp:1},gava:{trollved:1},
  steg:[{skarv:250,c:{ved:60,svamp:10}},{skarv:1500,c:{ved:120,svamp:25,rep:10}},{skarv:5000,c:{ved:200,svamp:40,tackjarn:10},utr:'traskold'}],kraft:{trad:1}},
 s:{f:'#7fd8ff',m:'#1d5470',plats:[5.5,9],ger:{granit:2,ved:1},gava:{granit:10,ved:10},
  steg:[{skarv:350,c:{granit:60,rep:4}},{skarv:2000,c:{granit:120,glas:8}},{skarv:6000,c:{granit:200,barnsten:8},utr:'barnamulett'}],kraft:{xp:.5}},
 g:{f:'#ff8a4a',m:'#8a3518',plats:[6,6],ger:{malm:1,kol:1},gava:{tackjarn:4},
  steg:[{skarv:400,c:{malm:30,kol:20}},{skarv:2500,c:{tackjarn:20,granit:120}},{skarv:7000,c:{tackjarn:40,barnsten:10},utr:'brynja'}]},
 m:{f:'#e8b45c',m:'#6e4a1c',plats:[7.3,7.5],ger:{malm:1,kol:1},gava:{rep:3,kol:6},
  steg:[{skarv:400,c:{malm:30,rep:6}},{skarv:2400,c:{tackjarn:15,rep:12,kol:30}},{skarv:6500,c:{tackjarn:35,glas:12,rep:15},utr:'jarnhjalm'}]},
 v:{f:'#a9e6ff',m:'#2c4a6a',plats:[7,5],ger:{ved:1,lingon:1},gava:{honung:3,svamp:3},
  steg:[{skarv:450,c:{ved:60,lingon:30}},{skarv:2600,c:{glas:12,honung:10,ved:100}},{skarv:7000,c:{glas:20,tackjarn:20,barnsten:8},utr:'jarnsvard'}],kraft:{skada:5}},
 r:{f:'#ffc04a',m:'#80500c',plats:[7,5],ger:{barnsten:1,sand:2},gava:{barnsten:2},
  steg:[{skarv:600,c:{sand:40,glas:8}},{skarv:3000,c:{barnsten:12,glas:15}},{skarv:9000,c:{barnsten:25,tackjarn:20},utr:'barnring'}]},
 k:{f:'#d6f0a0',m:'#4a5e22',plats:[5,7],ger:{malm:1,barnsten:1},gava:{malm:8},
  steg:[{skarv:600,c:{malm:30,ved:60}},{skarv:3000,c:{malm:60,rep:12}},{skarv:8000,c:{barnsten:15,rep:20},utr:'jarnskor'}],kraft:{fart:.25}},
 d:{f:'#b79aff',m:'#46307a',plats:[10,8],ger:{granit:1,kol:1},gava:{kol:8,granit:5},
  steg:[{skarv:600,c:{granit:60,kol:30}},{skarv:3200,c:{granit:120,kol:60,glas:8}},{skarv:8500,c:{barnsten:15,tackjarn:30},utr:'jarnskold'}],kraft:{samla:.5}},
 z:{f:'#fff0a8',m:'#7a5a10',plats:[11,7],ger:{granit:1,barnsten:1,vass:1},gava:{tackjarn:2,glas:2},
  steg:[{skarv:1000,c:{granit:80,glas:10}},{skarv:5000,c:{tackjarn:30,glas:20}},{skarv:15000,c:{tackjarn:50,glas:30,barnsten:25},utr:'barnyxa'}]}};
/* kraften på steg 3 som en vanlig bonus (samma namn som i UTR), räknas in i utr() */
const vackBonus=b=>{let s=0;for(const k in g.fl?.vack||{})if(g.fl.vack[k]>=3)s+=VACK[k]?.kraft?.[b]||0;return s};
const vack=k=>g.fl?.vack?.[k]||0,vackVerk=()=>vack('m')>=3?2:1,vackN=()=>Object.keys(VACK).filter(k=>vack(k)>=3).length;
/* så många extra av saken s ett träd eller en sten på ön p ger */
const vackGer=(p,s)=>p&&VACK[p.k]&&vack(p.k)?VACK[p.k].ger[s]||0:0;
function vackPlatser(){for(const k in VACK){const p=plots.find(p=>p?.k==k);if(p)laggPlats(p,...inP(p,...VACK[k].plats).map(round),{t:'vacksten',id:k},1)}}

/* ---------- betala och väcka ---------- */
const vackKan=s=>g.c>=s.skarv&&can(s.c)&&(!s.utr||g.ut?.[s.utr]>0);
function vackHtml(o){const k=o.id,v=VACK[k],n=vack(k),s=v.steg[n],t=tr('vackText')[k];
  return`<p>${tr('vackInfo')}</p>`+v.steg.map((_,i)=>`<div class="row">${img(i<n?'runa':'skarv')}<div><b>${tr('vackSteg',i+1)}${i<n?' ✓':''}</b><small>${t[i]}</small></div></div>`).join('')
   +(s?`<div class="cost"><span class="${g.c<s.skarv?'no':'ok'}">${img('skarv')}${g.c}/${s.skarv}</span></div>${cost(s.c)}${s.utr?`<div class="cost"><span class="${g.ut?.[s.utr]>0?'ok':'no'}">${uImg(s.utr)}${UTR[s.utr].n} ${g.ut?.[s.utr]||0}/1</span></div>${g.ut?.[s.utr]>0?'':`<p class="tips">${tr('vackUtr')}</p>`}`:''}<p></p><button data-a="vack" ${vackKan(s)?'':'disabled'}>${tr('vackKnapp',n+1)}</button>`:`<p><b>${tr('vackKlar')}</b></p>`)}
function vackUpp(o){const k=o.id,n=vack(k),s=VACK[k].steg[n];if(!s||!vackKan(s))return;
  g.c-=s.skarv;pay(s.c);if(s.utr)g.ut[s.utr]--;(g.fl.vack??={})[k]=n+1;if(n==1)(g.fl.vackG??={})[k]=1;if(n==2)g.hp=maxHp();
  const x=(o.x+.5)*TS,y=(o.y+.5)*TS;shake=.4;for(const r of[60,110,170])ringar.push({x,y,t:0,r,c:'255,240,190'});bits(x,y-10,VACK[k].f,30);xp(40*(n+1));dirty=1;save();
  fira(4,['runa'],tr('vackNamn')[k][n],tr('vackText')[k][n],VACK[k].m)}
/* stenen: en gåva som väntar hämtas först, annars öppnas panelen */
function vackAnv(o){const k=o.id,n=g.fl.vackG?.[k]||0;if(!n){open(o);return}g.fl.vackG[k]=0;const s=[];
  for(const[q,a]of Object.entries(VACK[k].gava)){gain(q,a*n);s.push('+'+a*n+' '+NAME[q].toLowerCase())}
  msg(tr('vackGava')+' '+s.join(', '));bits((o.x+.5)*TS,o.y*TS,VACK[k].f,16);tune([523,659,880]);save()}
function vackDag(){for(const k in VACK)if(vack(k)>=2)(g.fl.vackG??={})[k]=min(VACKDAGAR,(g.fl.vackG[k]||0)+1)}

/* ---------- varje ögonblick: ledtråd, gnistor och guldankan ---------- */
let guldanka=null;
function vackTick(dt){
  if(vack('a')>=3&&g.en<100){P.ankork=(P.ankork||0)+dt;if(P.ankork>.5){P.ankork=0;g.en=min(100,g.en+1);dirty=1}}
  /* Hemmets härd: ett hjärta var tionde sekund, överallt */
  if(vack('H')>=3&&g.hp<maxHp()&&(P.hard=(P.hard||0)+dt)>10){P.hard=0;g.hp++;pop(P.x,P.y-30,tr('heal'),'#ff9aa8');dirty=1}
  /* Fyrens öga: ljuset slår mot närmaste fiende */
  if(vack('z')>=3&&(P.fyrT=(P.fyrT||0)-dt)<0){let b=null,bl=95;for(const e of M.en){const l=hypot(e.x-P.x,e.y-P.y);if(l<bl&&!e.still&&e.t!='gtjader'){b=e;bl=l}}if(b){P.fyrT=2.5;blixtFran(P.x,P.y-60,b)}else P.fyrT=.3}
  if(M!=over)return;
  if(vack('a')>=3){const a=guldanka||={x:P.x-14,y:P.y+4,sort:2,st:'sitt',b:0,f:0},l=hypot(P.x-a.x,P.y-a.y);a.b+=dt;if(l>220){a.x=P.x-14;a.y=P.y+4}else if(l>26){a.st='ga';gaMot(a,P.x,P.y,l>60?150:80,dt)}else a.st='sitt'}else guldanka=null;
  const p=plotAt(floor(P.x/TS),floor(P.y/TS)),v=p&&owned(p)&&VACK[p.k];if(!v)return;const n=vack(p.k);
  if(n>1&&random()<dt*n*2){const x=P.x+R(-150,150),y=P.y+R(-90,90);if(plotAt(floor(x/TS),floor(y/TS))==p&&!vatten(x,y))fx.push({x,y,vx:R(-4,4),vy:R(-16,-8),c:v.f,t:R(.8,1.6),s:n>2?2:1,g:0})}
  if(!g.fl.vackSagt&&time-msgTid>4)for(const o of over.obj.values())if(o.t=='vacksten'&&o.id==p.k&&hypot((o.x+.5)*TS-P.x,(o.y+.5)*TS-P.y)<64){g.fl.vackSagt=1;msg(tr('vackNara'))}}

/* ---------- bilderna ---------- */
/* väckarstenen: tre runor som tänds en i taget. S.vacksten[ö][steg] */
const vackstenBild=(f,n)=>spr(18,30,q=>{q.r(3,6,12,23,'#7d7079').e(9,7,6,6,'#7d7079').r(1,25,16,5,'#6d6070').on().r(3,2,3,24,'#94868d').r(13,4,2,22,'#655a68').r(1,28,16,2,'#564d5c').p('#8fa04a',2,25,3,24,14,26,15,25,4,26).off();
  const rn=[[9,7,8,8,10,8,7,9,11,9,9,8,9,9,9,10],[8,13,8,14,8,15,8,16,9,14,10,13,9,15,10,16],[9,19,8,20,10,20,9,21,8,22,10,22,9,23,9,20]];rn.forEach((r,i)=>q.p(i<n?f:'#4d4453',...r));if(n>2)q.p('#fff6d0',9,8,9,14,9,21)});
Object.assign(S,{vacksten:Object.fromEntries(Object.entries(VACK).map(([k,v])=>[k,[0,1,2,3].map(n=>vackstenBild(v.f,n))]))});
/* det som växer fram på marken: [på land, i vattnet vid stranden]. Fler syns för varje steg */
const blomtuva=(a,b)=>spr(15,12,q=>{for(const[x,y]of[[3,4],[10,3],[7,8],[12,8]])q.p('#4a7d56',x,y+2,x,y+3,x-1,y+3).p(a,x,y-1,x-1,y,x+1,y).p(b,x,y+1).p('#ffe36b',x,y)},0);
const kristall=(a,b,l)=>spr(10,11,q=>q.t(1,11,4,1,6,11,a).t(5,11,8,4,10,11,b).p(l,4,4,4,5,3,7,8,7)),glimt=(a,b)=>spr(7,7,q=>q.p(a,3,0,3,1,3,5,3,6,0,3,1,3,5,3,6,3).p(b,3,2,2,3,3,3,4,3,3,4),0),
  svampar=(a,b)=>spr(13,10,q=>q.r(3,5,2,5,'#e9e2cf').r(9,7,1,3,'#e9e2cf').e(4,4,3.4,2.2,a).e(9.5,6.4,2,1.4,a).p(b,3,3,5,4,9,6)),
  snacka=(a,b)=>spr(9,8,q=>q.t(0,3,8,3,4,8,a).e(4,3,4,2.4,a).p(b,4,2,4,3,4,4,2,2,3,4,6,2,5,4)),stjarnfisk=(a,b)=>spr(9,9,q=>q.t(4,0,2,5,6,5,a).t(0,3,8,3,4,7,a).t(1,9,4,3,5,6,a).t(7,9,3,6,4,3,a).p(b,4,3,4,5,2,4,6,4)),
  runmark=(a,r)=>spr(9,9,q=>q.p('#0f2a3440',...r.flatMap((v,i)=>i%2?[v+1]:[v])).p(a,...r),0),
  mynt=(a,b)=>spr(9,7,q=>q.e(4,3,3.6,2.8,a).e(4,3,2,1.4,b)),fro=(a,b)=>spr(9,13,q=>q.r(4,6,1,7,'#4a7d56').e(4,3,3,3,a).p(b,4,3,3,1,6,2,2,4,5,5),0);
const VDEK={
 H:[[blomtuva('#ffd257','#e0a02a'),blomtuva('#e2463a','#a82c24'),blomtuva('#ffffff','#cfd8e6')]],
 a:[[blomtuva('#f2a7c8','#d8769f'),blomtuva('#ffffff','#cfd8e6'),blomtuva('#c9a4ee','#9a70c9')],
   [spr(12,8,q=>q.e(6,5,5,2.4,'#3f8a5a').on().e(5,4,3,1.2,'#5cab70').off().p('#f2a7c8',6,1,5,2,7,2,4,3,8,3,5,3,7,3).p('#fff3c0',6,2,6,3),0),spr(9,6,q=>q.e(4,3,4,2,'#3f8a5a').on().e(3,2,2,1,'#5cab70'),0)]],
 b:[[snacka('#f6c9b0','#e08a6a'),stjarnfisk('#ff9d7a','#ffd0b8'),snacka('#f6ead0','#d9b99a')]],
 l:[[blomtuva('#c98af0','#9458c0'),blomtuva('#cb7cb4','#8f4a7c'),blomtuva('#e23b3b','#a82424')]],
 t:[[svampar('#4ec98a','#d6ffe6'),svampar('#f0a830','#ffe6a0'),glimt('#8ff0b0','#ffffff')]],
 s:[[runmark('#7fd8ff',[4,0,3,1,5,1,2,2,6,2,4,3,4,4,4,5,4,6,4,7]),runmark('#7fd8ff',[2,1,2,2,2,3,2,4,2,5,2,6,3,3,4,2,5,1,3,4,4,5,5,6]),blomtuva('#7fd8ff','#4aa0c8')]],
 g:[[spr(16,9,q=>q.p('#6a3a34',1,4,2,3,3,4,4,5,5,4,6,3,7,3,8,4,9,5,10,5,11,4,12,3,13,4,8,5,7,6,6,7).p('#ff8a4a',2,4,4,4,6,4,8,3,10,4,12,4,7,5).p('#ffd65c',5,5,9,4,11,5),0),spr(10,8,q=>q.t(1,8,3,1,5,8,'#c8553a').t(5,8,7,3,9,8,'#ff8a4a').p('#ffd65c',3,3,3,4,7,5))]],
 m:[[mynt('#c98a2a','#ffd65c'),kristall('#a9683a','#7a4b34','#e8b45c'),glimt('#e8b45c','#fff3b0')]],
 v:[[blomtuva('#a9e6ff','#6aa8d0'),glimt('#a9e6ff','#ffffff'),svampar('#6f9fc8','#e6f8ff')]],
 r:[[spr(10,11,q=>q.t(1,11,4,1,6,11,'#f0981f').t(5,11,8,4,10,11,'#c9701a').p('#ffe08a',4,4,4,5,3,7,8,7)),spr(7,7,q=>q.p('#ffe08a',3,0,3,1,3,5,3,6,0,3,1,3,5,3,6,3).p('#fff6d0',3,2,2,3,3,3,4,3,3,4),0)]],
 k:[[fro('#f4f8ea','#c9d8b0'),blomtuva('#d6f0a0','#9ac25a'),fro('#ffffff','#d6f0a0')]],
 d:[[kristall('#8a6ae0','#5e44a8','#d8c8ff'),kristall('#b79aff','#7a5ac8','#ffffff'),glimt('#b79aff','#ffffff')]],
 z:[[glimt('#fff0a8','#ffffff'),blomtuva('#fff0a8','#e0b84a'),kristall('#ffd65c','#c98a2a','#fff6d0')]]};
const vackLista={};
function vackDekor(k){return vackLista[k]??=(()=>{const p=plots.find(p=>p?.k==k),d=VDEK[k],a=[],tat='aHlk'.includes(k)?.3:.17;
  for(let y=1;y<PH-1;y++)for(let x=1;x<PW-1;x++){const X_=p.x*PW+x,Y_=p.y*PH+y,h=hash(X_+3,Y_+11),l=land[Y_*WW+X_]==1,strand=!l&&[[2,0],[-2,0],[0,2],[0,-3],[1,1],[-1,1]].some(([i,j])=>land[(Y_+j)*WW+X_+i]==1);
    const s=l?d[0]:strand&&d[1]?d[1]:null;if(s&&h<(l?tat:.5))a.push({x:X_*TS+3+hash(X_,Y_)*10,y:Y_*TS+(l?8:12)+hash(Y_,X_)*6,h:h/(l?tat:.5),s:s[floor(hash(X_+7,Y_)*s.length)]})}return a})()}
function ritaVack(){for(const k in VACK){const n=vack(k);if(!n)continue;const p=plots.find(p=>p?.k==k);if(p.x*PW*TS>view.x+VW||(p.x+1)*PW*TS<view.x||p.y*PH*TS>view.y+VH||(p.y+1)*PH*TS<view.y)continue;for(const d of vackDekor(k))if(d.h<n/3)sp(d.s,d.x,d.y)}}
/* gåvan som väntar: ett litet knyte som gungar över stenen */
function ritaVackGava(o){if(g.fl.vackG?.[o.id])sp(I[Object.keys(VACK[o.id].gava)[0]],(o.x+.5)*TS,o.y*TS-16+sin(time*3)*2)}
