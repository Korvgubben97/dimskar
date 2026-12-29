/* ========== PANELER ========== */
/* kostnad: grön när man har nog, röd när det saknas */
const cost=c=>'<div class="cost">'+Object.keys(c).map(k=>`<span class="${count(k)<c[k]?'no':'ok'}">${img(k)}${count(k)}/${c[k]}</span>`).join('')+'</div>';
const bimg=k=>{const s=k=='brygga'?null:S[k];return s?`<img class="b" alt="" src="${sprURL[k]??=(Array.isArray(s)?s[s.length-1]:s).toDataURL()}">`:img('ved')};
let html=null,mapPick=null;
/* Liten bild av en ö, klippt ur terrängen. Visas på kartan i mobilen i stället för namnet. */
const ISLE={},islePic=q=>`<img class="isle" alt="" src="${ISLE[q.i]??=(()=>{const c=document.createElement('canvas');c.width=64;c.height=56;const x=c.getContext('2d');x.fillStyle='#2a8d96';x.fillRect(0,0,c.width,c.height);x.drawImage(terrain,q.x*PW*TS,q.y*PH*TS,PW*TS,PH*TS,0,0,c.width,c.height);return c.toDataURL()})()}">`;
function show(t,h){panel='info';$('ph').textContent=t;$('pb').innerHTML=h;$('panel').hidden=false;clearIn();focusIn()}
const focusIn=()=>$('panel').querySelector('header button').focus({preventScroll:true});
$('panel').insertAdjacentHTML('afterbegin',vikHuvud('ph','','data-a="close"'));
function open(p){if(p=='kunskap'){if(panel)close();panel=p;clearIn();yggOppna();ton(600,.05,.06,'triangle');return}yggStang();const n=$('panel').hidden;panel=p;$('pb').scrollTop=0;draw();$('panel').hidden=false;clearIn();if(n)focusIn();ton(600,.05,.06,'triangle')}
function close(){panel=null;rivFraga=null;$('panel').hidden=true;yggStang();document.activeElement?.blur?.()}
/* Firandet när man väljer en milstolpe eller legendarisk kunskap, eller väcker en kombination. Flera ställs i kö */
let firaKo=[];
function fira(q,ikoner,namn,text,farg,farg2){firaKo.push([q,ikoner,namn,text,farg,farg2]);if(firaKo.length==1)visaFira()}
function visaFira(){const[q,ikoner,namn,text,f,f2]=firaKo[0],e=$('fira');e.className='r'+q;e.style.setProperty('--k',f);e.style.setProperty('--k2',f2||f);
  e.innerHTML=`<div class="stralar"></div><div class="kort"><p>${tr('rang')[q]}</p><div>${ikoner.map(img).join('<em>+</em>')}</div><h2 id="fh">${namn}</h2><span>${text}</span><button>${tr('take')}</button></div>`;e.hidden=false;e.querySelector('button').focus({preventScroll:true});
  ton(70,.5,.25,'sawtooth',140);tune(q>2?[330,415,494,659,831,988,1319]:q>1?[262,392,523,659,784,1047,1319,1568]:[392,523,659,784,1047]);navigator.vibrate?.(q>1?[60,40,120]:60)}
function slutaFira(){firaKo.shift();if(firaKo.length){visaFira();return}$('fira').hidden=true;(panel=='kunskap'?$('ygg'):$('panel')).querySelector('header button')?.focus({preventScroll:true})}
function komboHtml(){const n=KOMBO.filter(k=>harKombo(k[0])).length;
  return`<h3 class="kh">${tr('kombo')}</h3><p class="kinfo">${tr('komboText',n,KOMBO.length)}</p><div class="kombo">${KOMBO.map(([id,a,b,namn,t])=>{const p=x=>has(x)?img(kunskap(x)[3]):'<em>?</em>',h=harKombo(id),d=has(a)||has(b);return`<div class="${h?'hel':d?'halv':''}"><span>${p(a)}+${p(b)}</span><b>${h?namn:tr(d?'komboHalv':'komboDold')}</b>${h?`<small>${t}</small>`:''}</div>`}).join('')}</div>`}
$('fira').onclick=slutaFira;
/* Verkstadens nivå överst i panelen, med knapp för att bygga ut */
function nivaHtml(o){const l=o.lv||1,n=NIVA[o.t][l-1];return`<div class="niva"><div><b>${tr('levelOf',l)}</b><small>${tr(o.t=='bod'?'lvBod':o.t=='runverk'?'lvRun':o.t=='forrad'?'lvForrad':'lvVerk',l)}</small>${n?cost(n):''}</div>${n?`<button data-a="uppgr" ${can(n)?'':'disabled'}>${tr('upgrade',l+1)}</button>`:`<span class="max">${tr('maxLevel')}</span>`}</div>`}
/* Förrådshuset och runverkstaden: det järnträlarna har lämnat. Man tar en sort i taget eller allt på en gång */
function lagerHtml(o){const inv=o.inv||{},a=Object.keys(inv).filter(k=>inv[k]>0),n=lagerN(o),m=lagerMax(o);
  return`<p>${BLD[o.t].t}</p><div class="lager"><span>${tr('lager',n,m)}</span><i><em style="width:${round(min(1,n/m)*100)}%"></em></i>${a.length?`<button data-a="taAllt">${tr('taAllt')}</button>`:''}</div>`
   +(a.length?a.map(k=>`<div class="row">${img(k)}<div><b>${k=='skarv'?tr('skarvNamn'):NAME[k]}</b><small>×${inv[k]}</small></div><div class="acts"><button data-a="ta" data-k="${k}">${tr('taSort',inv[k])}</button></div></div>`).join(''):`<p class="tips">${tr('lagerTomt')}</p>`)}
function taLager(o,sorter){const inv=o.inv||{};let n=0;for(const k of sorter){const c=inv[k]||0;if(!c)continue;if(k=='skarv')g.c+=c;else gain(k,c);delete inv[k];n+=c}if(n){ton(700,.08,.1,'triangle',1000);dirty=1}}
/* Utrustning: bilder, text och vad som syns på vikingen */
const uBild={},vBild={},uImg=id=>`<img class="i" alt="" src="${uBild[id]??=utrBild(UTR[id].p.replace(/\d/,''),UTR[id].f,id.endsWith('yxa')).toDataURL()}">`,
  vapenBild=id=>vBild[id]??=utrBild('hand',UTR[id].f,id.endsWith('yxa')),
  bonusText=b=>Object.entries(b).map(([k,v])=>{v=hardat(k,v);return tr('bon')[k](k=='skada'||k=='hj'?round(v*10)/10:round(v*100))}).join(', '),
  uKost=u=>has('gesall')?Object.fromEntries(Object.entries(u.c).map(([k,v])=>[k,ceil(v*V('gesall',[.5,.4,.3]))])):u.c,bKost=c=>has('tull')?Object.fromEntries(Object.entries(c).map(([k,v])=>[k,ceil(v*V('tull',[.85,.75,.65]))])):c,
  utseende=()=>{const u={};for(const p of['hjalm','kropp','mantel','off'])if(g.eq?.[p])u[p]=UTR[g.eq[p]].f;return Object.keys(u).length?u:null};
function dockaHtml(){
  const ut=Object.keys(UTR).filter(id=>g.ut?.[id]>0);
  return`<h3 class="kh">${tr('gear')}</h3><div class="docka">`+PLATS.map(p=>{const id=g.eq?.[p];return id?`<button class="plats har" data-a="tav" data-k="${p}" title="${tr('takeOff')}">${uImg(id)}<span><b>${UTR[id].n}</b><small>${bonusText(UTR[id].b)}</small></span></button>`:`<div class="plats"><em></em><span><b>${PNAMN[p]}</b><small>${tr('empty')}</small></span></div>`}).join('')+'</div>'
   +(ut.length?ut.map(id=>`<div class="row">${uImg(id)}<div><b>${UTR[id].n}${g.ut[id]>1?' ×'+g.ut[id]:''}</b><small>${PNAMN[UTR[id].p=='ring'?'ring1':UTR[id].p]}: ${bonusText(UTR[id].b)}</small></div><div class="acts"><button data-a="tapa" data-k="${id}">${tr('putOn')}</button></div></div>`).join(''):`<p class="tips">${tr('gearHint')}</p>`)+`<h3 class="kh">${tr('materials')}</h3>`}
function taPa(id){const u=UTR[id];let p=u.p;if(p=='ring')p=!g.eq.ring1?'ring1':!g.eq.ring2?'ring2':'ring1';if(g.eq[p])g.ut[g.eq[p]]=(g.ut[g.eq[p]]||0)+1;g.ut[id]--;g.eq[p]=id;dirty=1;ton(600,.08,.1,'triangle',900)}
/* Klassens figur, med kolt i klassens färg. Kunskapsträdet finns i yggdrasil.js */
const kFig={},kUrl={};
const klassfigur=(i,u)=>{const k=i+(u?JSON.stringify(u):'');return kFig[k]??=i<0&&!u?HJALTE:figurer(...(KFARG[i]||[,,]),u)},klassbild=i=>kUrl[i]??=klassfigur(i)[0][0].toDataURL();
function draw(){
  let t='',h='';const p=panel;if(!p||p=='info')return;if(p=='kunskap'){yggRita();return}
  /* Bygg: flikar överst, en per kategori plus Alla */
  if(p=='bygg'){t=tr('nav.bygg');h=`<div class="flikar" role="tablist">${['alla',...KATER].map(k=>`<button role="tab" data-a="flik" data-k="${k}" aria-selected="${k==byggFlik}">${tr('kat')[k]}</button>`).join('')}</div>`+Object.entries(BLD).filter(([k])=>byggFlik=='alla'||BKAT[k]==byggFlik).map(([k,b])=>{const l=b.sk&&!has(b.sk);return`<div class="row">${bimg(k)}<div><b>${b.n}</b><small>${l?tr('unlockWith'):b.t}</small>${cost(bKost(b.c))}</div><div class="acts"><button data-a="build" data-k="${k}" ${l||!can(bKost(b.c))||M!=over?'disabled':''}>${tr('place')}</button></div></div>`}).join('')}
  if(p=='vaska'){t=tr('nav.vaska');const a=Object.keys(NAME).filter(k=>count(k));h=dockaHtml()+`<p>${tr('tool')}<b>${tr('tools')[g.tool]}</b></p>`+(a.length?'<div class="inv">'+a.map(k=>`<div>${img(k)}<b>${count(k)}</b>${NAME[k]}${FOOD[k]?`<button data-a="eat" data-k="${k}">${tr('eat',matork(k))}</button>`:''}</div>`).join('')+'</div>':`<p>${tr('bagEmpty')}</p>`)}
  if(p=='karta'){t=tr('nav.karta');const c=landCost(),he=plotAt(floor((M==over?P.x:g.x)/TS),floor((M==over?P.y:g.y)/TS));const lm=landMat();h=(plots.some(q=>q&&!owned(q))?`<p>${tr('mapText',g.c)}</p><div class="nasta"><span>${tr('nextIsle',c)}</span>${cost(lm)}</div>`:`<p>${tr('allIsles')}</p>`)+`<div class="map">`+[...ISL].map((k,i)=>{const q=plots[i];if(!q)return'<span class="sea"></span>';if(owned(q))return`<span class="own ${q==he?'here':''} ${mapPick==i?'pick':''}" data-a="isle" data-k="${i}">${islePic(q)}<b class="nm">${danPaO(q)?'⚔ ':''}${q.n}</b></span>`;if(adj(q))return`<button data-a="land" data-k="${i}" aria-label="${tr('fog')}, ${tr('cost',c)}" ${g.c<c||!can(lm)?'disabled':''}>${islePic(q)}<span>${tr('cost',c)}</span></button>`;return`<span class="fog">${tr('fog')}</span>`}).join('')+`</div><p class="mapname">${plots[mapPick]&&owned(plots[mapPick])?`<b>${plots[mapPick].n}</b>${VACK[plots[mapPick].k]?' · '+tr('vackKarta',vack(plots[mapPick].k)):''}${danPaO(plots[mapPick])?' · '+tr('danKarta',danPaO(plots[mapPick]).n):''}<br>${hemKarta(plots[mapPick].k)}`:tr('tapIsle')}</p>`+ledLista()}
  if(p=='meny'){t=tr('nav.meny');h=`<div class="lang" role="group" aria-label="Språk / Language" style="margin-bottom:14px">${langButtons('data-a="lang" data-k="$"')}</div><p>${tr('menuSave')}</p><p>${tr('menuKeys')}</p><div class="acts" style="justify-content:flex-start"><button data-a="mute">${tr(mute?'soundOn':'soundOff')}</button><button data-a="wipe">${tr(wipe?'wipeSure':'wipe')}</button><button data-a="hem">${tr('toStart')}</button></div>`}
  if(p.t){t=p.t=='fyr'?tr('lighthouse'):p.t=='vacksten'?tr('vackTitel',plots.find(q=>q?.k==p.id).n.replace(/\u00ad/g,'')):BLD[p.t].n;
    if(p.t=='bod'){const a=Object.keys(PRICE).filter(k=>count(k)),v=k=>round(PRICE[k]*(V('kramare',[1.25,1.5,1.75],1))*(1+utr('salj'))*NPRIS[(panel.lv||1)-1]*10)/10;h=a.length?a.map(k=>`<div class="row">${img(k)}<div><b>${NAME[k]}</b><small>${tr('each',count(k),v(k).toLocaleString(tr('locale')))}</small></div><div class="acts"><button data-a="sell" data-k="${k}" data-n="1">${tr('sell',1)}</button><button data-a="sell" data-k="${k}" data-n="10" ${count(k)<2?'disabled':''}>${tr('sell',min(10,max(2,count(k))))}</button></div></div>`).join(''):`<p>${tr('nothingToSell')}</p>`}
    else if(p.t=='fyr')h=g.fl.win?tr('fyrLit'):`${tr('fyrDark')}${cost(FYR)}<p></p><button data-a="win" ${can(FYR)?'':'disabled'}>${tr('fyrFix')}</button>`;
    else if(p.t=='vacksten')h=vackHtml(p);
    else if(REC[p.t]){const q=p.q||[];h=REC[p.t].map((r,i)=>{if(r.tool){const ow=g.tool>=r.tool,nx=g.tool==r.tool-1;return`<div class="row"><img class="b" alt="" src="${TOOL[r.tool].toDataURL()}"><div><b>${r.n}</b><small>${r.t}</small>${ow?'':cost(r.c)}</div><div class="acts"><button data-a="tool" data-k="${i}" ${ow||!nx||!can(r.c)?'disabled':''}>${tr(ow?'done':'craft')}</button></div></div>`}
        return`<div class="row">${img(r.o)}<div><b>${NAME[r.o]}</b>${cost(r.c)}</div><div class="acts"><button data-a="make" data-k="${i}" data-n="1" ${can(r.c)?'':'disabled'}>${tr('make',1)}</button><button data-a="make" data-k="${i}" data-n="5" ${can(r.c)?'':'disabled'}>${tr('make',5)}</button></div></div>`}).join('')+Object.keys(UTR).filter(id=>UTR[id].w==p.t).map(id=>{const u=UTR[id],n=(g.ut?.[id]||0)+Object.values(g.eq||{}).filter(e=>e==id).length;return`<div class="row">${uImg(id)}<div><b>${u.n}${n?` <i class="agd">${tr('owned',n)}</i>`:''}</b><small>${PNAMN[u.p=='ring'?'ring1':u.p]}: ${bonusText(u.b)}</small>${(u.lv||1)>(p.lv||1)?`<small class="krav">${tr('needLevel',u.lv)}</small>`:cost(uKost(u))}</div><div class="acts"><button data-a="gor" data-k="${id}" ${can(uKost(u))&&(u.lv||1)<=(p.lv||1)?'':'disabled'}>${tr('makeGear')}</button></div></div>`}).join('')+`<p style="margin:12px 0 8px">${q.length?tr('working',NAME[REC[p.t][q[0]].o],q.length):tr('queueEmpty')}</p>`}
    else if(p.t=='forrad'||p.t=='runverk')h=lagerHtml(p);
    else h=`<p>${BLD[p.t].t}</p>`;
    if(NIVA[p.t])h=nivaHtml(p)+h;
    /* rivning frågar först: Är du säker? */
    if(BLD[p.t])h+=rivFraga==p?`<div class="rivfraga" role="alert"><p>${tr('razeSure',BLD[p.t].n)}</p><div class="acts"><button data-a="rivJa" class="riv">${tr('razeYes')}</button><button data-a="rivNej">${tr('razeNo')}</button></div></div>`:`<button data-a="raze" class="riv">${tr('raze')}</button>`}
  $('ph').textContent=t;if(h!=html||$('pb').dataset.p!=t){$('pb').innerHTML=h;html=h;$('pb').dataset.p=t}}
let wipe=0,rivFraga=null,byggFlik='alla';
$('panel').onclick=e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled)return;const k=b.dataset.k,n=+b.dataset.n,a=b.dataset.a;if(a!='wipe')wipe=0;
  if(a=='close')return close();if(a=='build'){build=k;close();hint(tr(touch?'placeTouch':'placeMouse'));return}if(a=='eat')eat(k);if(a=='isle')mapPick=+k;if(a=='land'){buy(plots[k]);close();return}
  if(a=='uppgr'){const o=panel,l=o.lv||1,c=NIVA[o.t]?.[l-1];if(c&&can(c)){pay(c);o.lv=l+1;msg(tr('upgraded',BLD[o.t].n,o.lv));tune([392,523,659,784,1047]);bits((o.x+1)*TS,o.y*TS,'#ffd65c',18);xp(8)}}
  if(a=='gor'&&(UTR[k].lv||1)<=(panel.lv||1)){const u=UTR[k];pay(uKost(u));g.ut[k]=(g.ut[k]||0)+1;tune([523,659,784]);if(!g.eq[u.p=='ring'?(g.eq.ring1?'ring2':'ring1'):u.p]){taPa(k);msg(tr('wearing',u.n))}else msg(u.n+'!')}
  if(a=='tapa'&&g.ut[k]>0)taPa(k);if(a=='tav'&&g.eq[k]){g.ut[g.eq[k]]=(g.ut[g.eq[k]]||0)+1;delete g.eq[k];g.hp=min(g.hp,maxHp());dirty=1;ton(400,.08)}
  if(a=='lang')setLang(k);if(a=='hem'){save();location.reload();return}if(a=='mute'){mute=!mute;if(mg)mg.gain.value=mute?0:.5}if(a=='wipe'){if(!wipe)wipe=1;else{wipe=0;fresh();close();save();return}}
  if(a=='sell'){const c=min(n,count(k)),regn=has('guldregn')&&random()<.2,/* bråkdelen sparas till nästa försäljning, så att det inte lönar sig att sälja en i taget */exakt=PRICE[k]*(V('kramare',[1.25,1.5,1.75],1))*(1+utr('salj'))*NPRIS[(panel.lv||1)-1]*c+(g.ore||0),hel=floor(exakt+1e-6),v=hel*(regn?2:1);g.ore=max(0,exakt-hel);if(regn){msg(tr('goldRain',v));tune([784,988,1175,1568])}g.inv[k]-=c;g.c+=v;g.st.sold=(g.st.sold||0)+v;ton(900,.08,.1,'triangle',1300)}
  if(a=='make'){const r=REC[panel.t][k];/* qf minns vilka som var gratis (Inget spill), så att rivning bara ger tillbaka det man betalat */const qf=panel.qf??=(panel.q||[]).map(()=>0);for(let i=0;i<n&&can(r.c);i++){const fri=random()<V('atervinn',[.2,.3,.4]);qf.push(fri?1:0);if(fri){msg(tr('free'));ton(1000,.15,.1,'triangle',1500)}else pay(r.c);(panel.q||=[]).push(+k)}ton(400,.08)}
  if(a=='tool'){const r=REC[panel.t][k];pay(r.c);g.tool=r.tool;msg(r.n+'!');tune([523,784,1047])}
  if(a=='ta')taLager(panel,[k]);if(a=='taAllt')taLager(panel,Object.keys(panel.inv||{}));
  if(a=='raze'){rivFraga=panel;ton(200,.08,.08,'square',140)}if(a=='rivNej')rivFraga=null;
  if(a=='flik'){byggFlik=k;$('pb').scrollTop=0}
  if(a=='rivJa'&&rivFraga==panel){rivFraga=null;const o=panel,c=BLD[o.t].c;taLager(o,Object.keys(o.inv||{}));for(const[j,r]of(o.q||[]).entries())if(!o.qf?.[j])for(const[i,m]of Object.entries(REC[o.t][r].c))g.inv[i]=count(i)+m;for(const i in c)g.inv[i]=count(i)+floor(c[i]/2);rem(over,o);close();dirty=1;return}
  if(a=='vack')vackUpp(panel);
  if(a=='skona'||a=='doda')return krabbVal(a);
  if(a=='win'){pay(FYR);g.fl.win=1;g.fl.winDag=g.dag||1;krabbVidFyren();g.day=.8;over.en=[];close();msg(tr('winMsg'));tune([392,523,659,784,1047,1319]);for(const p of plots)if(p&&!owned(p))p.thin=1;save();const m=round(g.t/60);setTimeout(()=>show(tr('winTitle'),tr('winText',m,g.lv,g.own.length,g.st.kills||0)),3500)}
  dirty=1;draw()};
$('nav').onclick=e=>{const b=e.target.closest('[data-tab]');if(b){build=null;panel==b.dataset.tab?close():open(b.dataset.tab)}};
function hint(s){$('hint').hidden=!s;if(s)$('hint').firstChild.textContent=s}
/* Byggnadernas bilder är ofta högre än rutorna de står på. En ny byggnad får inte placeras så att bilden överlappar en annan byggnads bild.
   Vägar och bryggor ligger platt på marken och räknas inte. */
const HUS=new Set(['stuga','brunn','fyr']),husBild=t=>{let s=t=='stuga'?STUGA[0]:t=='brunn'?BRUNN:S[t];return Array.isArray(s)?husBild0(s):s},husBild0=s=>Array.isArray(s)?husBild0(s[0]):s,
  husRuta=(t,x,y,w)=>{const s=husBild(t);if(!s)return null;const cx=(x+w/2)*TS,by=(y+w)*TS;return[cx-s.width/2+1,by-s.height+1,cx+s.width/2-1,by]};
function husKrock(k,x,y,w){const r=husRuta(k,x,y,w);if(!r)return false;const sett=new Set();
  for(let j=y-5;j<=y+w+5;j++)for(let i=x-4;i<=x+w+4;i++){const o=i>=0&&j>=0&&i<WW&&j<WH&&at(i,j,over);if(!o||sett.has(o)||!(BLD[o.t]||HUS.has(o.t))||o.t=='brygga'||o.t=='vag')continue;sett.add(o);
    const q=husRuta(o.t,o.x,o.y,o.w);if(q&&r[0]<q[2]&&q[0]<r[2]&&r[1]<q[3]&&q[1]<r[3])return true}return false}
function okBuild(k,x,y){const b=BLD[k];if(M!=over||hypot(x+b.w/2-P.x/TS,y+b.w/2-P.y/TS)>7)return false;if(k!='brygga'&&k!='vag'&&husKrock(k,x,y,b.w))return false;for(let j=0;j<b.w;j++)for(let i=0;i<b.w;i++){const X=x+i,Y=y+j;if(X<0||Y<0||X>=WW||Y>=WH)return false;const t=over.tile[key(X,Y,over)],p=plotAt(X,Y);if(!owned(p)||over.obj.has(key(X,Y,over)))return false;if(b.water?t!=0:t!=1)return false;if(k!='brygga'&&P.x+5>X*TS&&P.x-5<X*TS+TS&&P.y+2>Y*TS&&P.y-4<Y*TS+TS)return false}
  if(b.water)return[[1,0],[-1,0],[0,1],[0,-1]].some(([i,j])=>over.tile[key(x+i,y+j,over)]);return true}
function place(x,y){const b=BLD[build];if(!okBuild(build,x,y)){pop((x+.5)*TS,y*TS,tr('cantBuild'),'#ffb5a8');ton(140,.1);return}pay(bKost(b.c));if(build=='brygga')over.tile[key(x,y,over)]=2;else{put(over,x,y,{t:build,...(build=='odl'?{gr:0,tm:0}:build=='nat'?{n:0,tm:0}:build=='bikupa'?{h:0,tm:0}:{})},b.w);xp(4)}g.st[build]=(g.st[build]||0)+1;bits((x+b.w/2)*TS,(y+b.w)*TS,'#e6dcc0',12);ton(180,.12,.16,'square',90);dirty=1;if(build!='brygga'&&build!='odl'&&build!='nat'&&build!='bikupa'||!can(b.c)){build=null;hint('')}save()}
