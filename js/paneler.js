/* ========== PANELER ========== */
const cost=c=>'<div class="cost">'+Object.keys(c).map(k=>`<span class="${count(k)<c[k]?'no':''}">${img(k)}${count(k)}/${c[k]}</span>`).join('')+'</div>';
const bimg=k=>{const s=k=='brygga'?null:S[k];return s?`<img class="b" alt="" src="${sprURL[k]??=(Array.isArray(s)?s[s.length-1]:s).toDataURL()}">`:img('ved')};
let html=null,mapPick=null;
/* Liten bild av en ö, klippt ur terrängen. Visas på kartan i mobilen i stället för namnet. */
const ISLE={},islePic=q=>`<img class="isle" alt="" src="${ISLE[q.i]??=(()=>{const c=document.createElement('canvas');c.width=64;c.height=56;const x=c.getContext('2d');x.fillStyle='#2a8d96';x.fillRect(0,0,c.width,c.height);x.drawImage(terrain,q.x*PW*TS,q.y*PH*TS,PW*TS,PH*TS,0,0,c.width,c.height);return c.toDataURL()})()}">`;
function show(t,h){panel='info';$('ph').textContent=t;$('pb').innerHTML=h;$('panel').hidden=false;clearIn();focusIn()}
const focusIn=()=>$('panel').querySelector('header button').focus({preventScroll:true});
function open(p){const n=$('panel').hidden;panel=p;$('pb').scrollTop=0;draw();$('panel').hidden=false;clearIn();if(n)focusIn();ton(600,.05,.06,'triangle')}
function close(){panel=null;$('panel').hidden=true;document.activeElement?.blur?.()}
/* Firandet när man väljer en milstolpe eller legendarisk kunskap, eller väcker en kombination. Flera ställs i kö */
let firaKo=[];
function fira(q,ikoner,namn,text,farg,farg2){firaKo.push([q,ikoner,namn,text,farg,farg2]);if(firaKo.length==1)visaFira()}
function visaFira(){const[q,ikoner,namn,text,f,f2]=firaKo[0],e=$('fira');e.className='r'+q;e.style.setProperty('--k',f);e.style.setProperty('--k2',f2||f);
  e.innerHTML=`<div class="stralar"></div><div class="kort"><p>${tr('rang')[q]}</p><div>${ikoner.map(img).join('<em>+</em>')}</div><h2 id="fh">${namn}</h2><span>${text}</span><button>${tr('take')}</button></div>`;e.hidden=false;e.querySelector('button').focus({preventScroll:true});
  ton(70,.5,.25,'sawtooth',140);tune(q>2?[330,415,494,659,831,988,1319]:q>1?[262,392,523,659,784,1047,1319,1568]:[392,523,659,784,1047]);navigator.vibrate?.(q>1?[60,40,120]:60)}
function slutaFira(){firaKo.shift();if(firaKo.length){visaFira();return}$('fira').hidden=true;$('panel').querySelector('header button').focus({preventScroll:true})}
/* väljer kunskap i i klass c och firar det som är värt att fira */
function valjKunskap(c,i){const s=SK[c][i];g.sk.push(s[0]);g.sp--;nyss=s[0];if(s[0]=='seg')g.hp+=2;
  if(RANG[i])fira(RANG[i],[s[3]],s[1],s[2],KFARG[c][0]);else tune([523,659,880,1175]);
  const farg=id=>KFARG[SK.findIndex(c=>c.some(k=>k[0]==id))][0];
  for(const[id,a,b,n,t]of KOMBO)if((s[0]==a||s[0]==b)&&harKombo(id))fira(3,[kunskap(a)[3],kunskap(b)[3]],n,t,farg(a),farg(b))}
function komboHtml(){const n=KOMBO.filter(k=>harKombo(k[0])).length;
  return`<h3 class="kh">${tr('kombo')}</h3><p class="kinfo">${tr('komboText',n,KOMBO.length)}</p><div class="kombo">${KOMBO.map(([id,a,b,namn,t])=>{const p=x=>has(x)?img(kunskap(x)[3]):'<em>?</em>',h=harKombo(id),d=has(a)||has(b);return`<div class="${h?'hel':d?'halv':''}"><span>${p(a)}+${p(b)}</span><b>${h?namn:tr(d?'komboHalv':'komboDold')}</b>${h?`<small>${t}</small>`:''}</div>`}).join('')}</div>`}
$('fira').onclick=slutaFira;
/* Verkstadens nivå överst i panelen, med knapp för att bygga ut */
function nivaHtml(o){const l=o.lv||1,n=NIVA[o.t][l-1];return`<div class="niva"><div><b>${tr('levelOf',l)}</b><small>${tr(o.t=='bod'?'lvBod':o.t=='runverk'?'lvRun':'lvVerk',l)}</small>${n?cost(n):''}</div>${n?`<button data-a="uppgr" ${can(n)?'':'disabled'}>${tr('upgrade',l+1)}</button>`:`<span class="max">${tr('maxLevel')}</span>`}</div>`}
/* Utrustning: bilder, text och vad som syns på vikingen */
const uBild={},vBild={},uImg=id=>`<img class="i" alt="" src="${uBild[id]??=utrBild(UTR[id].p.replace(/\d/,''),UTR[id].f,id.endsWith('yxa')).toDataURL()}">`,
  vapenBild=id=>vBild[id]??=utrBild('hand',UTR[id].f,id.endsWith('yxa')),
  bonusText=b=>Object.entries(b).map(([k,v])=>{v=hardat(k,v);return tr('bon')[k](k=='skada'||k=='hj'?round(v*10)/10:round(v*100))}).join(', '),
  uKost=u=>has('gesall')?Object.fromEntries(Object.entries(u.c).map(([k,v])=>[k,ceil(v/2)])):u.c,bKost=c=>has('tull')?Object.fromEntries(Object.entries(c).map(([k,v])=>[k,ceil(v*.75)])):c,
  utseende=()=>{const u={};for(const p of['hjalm','kropp','mantel','off'])if(g.eq?.[p])u[p]=UTR[g.eq[p]].f;return Object.keys(u).length?u:null};
function dockaHtml(){
  const ut=Object.keys(UTR).filter(id=>g.ut?.[id]>0);
  return`<h3 class="kh">${tr('gear')}</h3><div class="docka">`+PLATS.map(p=>{const id=g.eq?.[p];return id?`<button class="plats har" data-a="tav" data-k="${p}" title="${tr('takeOff')}">${uImg(id)}<span><b>${UTR[id].n}</b><small>${bonusText(UTR[id].b)}</small></span></button>`:`<div class="plats"><em></em><span><b>${PNAMN[p]}</b><small>${tr('empty')}</small></span></div>`}).join('')+'</div>'
   +(ut.length?ut.map(id=>`<div class="row">${uImg(id)}<div><b>${UTR[id].n}${g.ut[id]>1?' ×'+g.ut[id]:''}</b><small>${PNAMN[UTR[id].p=='ring'?'ring1':UTR[id].p]}: ${bonusText(UTR[id].b)}</small></div><div class="acts"><button data-a="tapa" data-k="${id}">${tr('putOn')}</button></div></div>`).join(''):`<p class="tips">${tr('gearHint')}</p>`)+`<h3 class="kh">${tr('materials')}</h3>`}
function taPa(id){const u=UTR[id];let p=u.p;if(p=='ring')p=!g.eq.ring1?'ring1':!g.eq.ring2?'ring2':'ring1';if(g.eq[p])g.ut[g.eq[p]]=(g.ut[g.eq[p]]||0)+1;g.ut[id]--;g.eq[p]=id;dirty=1;ton(600,.08,.1,'triangle',900)}
/* Klassträdet. Valda kunskaper och de man kan nå härnäst visar namn, ikon och text. Resten är dolda */
let valdKlass=-1,nyss='';const kFig={},kUrl={};
const klassfigur=(i,u)=>{const k=i+(u?JSON.stringify(u):'');return kFig[k]??=i<0&&!u?HJALTE:figurer(...(KFARG[i]||[,,]),u)},klassbild=i=>kUrl[i]??=klassfigur(i)[0][0].toDataURL();
function tradHtml(){
  if(valdKlass<0)valdKlass=max(0,klass());const c=valdKlass,[namn,...ks]=SK[c],x=[,50,25,75,25,75,25,75,25,75,25,75,50],y=[,1,3,3,5,5,7,7,9,9,11,11,13].map(v=>v&&v/14*100);
  const kort=SK.map(([n,...s],i)=>`<button data-a="klass" data-k="${i}" aria-pressed="${i==c}" style="--k:${KFARG[i][0]};--m:${KFARG[i][1]}"><img alt="" src="${klassbild(i)}"><b>${n}</b><span class="prick" aria-label="${s.filter(k=>has(k[0])).length}/8">${s.map((k,j)=>`<i class="${has(k[0])?'p':''} ${RANG[j+1]?'m':''}"></i>`).join('')}</span></button>`).join('');
  const streck=KRAV.flatMap((f,i)=>(f||[]).map(j=>`<line x1="${x[j]}" y1="${y[j]}" x2="${x[i]}" y2="${y[i]}" class="${has(ks[j-1][0])&&has(ks[i-1][0])?'p':''}"/>`)).join('');
  const nod=ks.map((k,j)=>{const i=j+1,kan=kanVelja(c,i),q=RANG[i],rk=q?' rang r'+q:'';return has(k[0])?`<div class="nod har${rk} ${k[0]==nyss?'ny':''}">${img(k[3])}<span><b>${k[1]}</b><small>${k[2]}</small></span></div>`:nas(c,i)?`<button class="nod ${kan?'kan':'syns'}${rk}" data-a="skill" data-k="${i}" ${kan?'':'disabled'}>${img(k[3])}<span><b>${k[1]}</b><small>${q?tr('rang')[q]+': ':''}${k[2]}</small></span></button>`:`<div class="nod dold${rk}"><em>?</em><span><b>${q?tr('rang')[q]:tr('deep')}</b>${q?`<small>${tr('rangWait')[q]}</small>`:''}</span></div>`}).join('');
  return`<div class="klasser">${kort}</div><p class="kinfo"><b>${namn}:</b> ${tr('classText')[c]}. ${g.sp?tr('skillPts',g.sp):tr('skillNone')}${tr('skillOrder')}</p><div class="trad" style="--k:${KFARG[c][0]};--m:${KFARG[c][1]}"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${streck}</svg>${nod}</div>${komboHtml()}`}
function draw(){
  let t='',h='';const p=panel;if(!p||p=='info')return;
  if(p=='bygg'){t=tr('nav.bygg');h=Object.entries(BLD).map(([k,b])=>{const l=b.sk&&!has(b.sk);return`<div class="row">${bimg(k)}<div><b>${b.n}</b><small>${l?tr('unlockWith'):b.t}</small>${cost(bKost(b.c))}</div><div class="acts"><button data-a="build" data-k="${k}" ${l||!can(bKost(b.c))||M!=over?'disabled':''}>${tr('place')}</button></div></div>`}).join('')}
  if(p=='vaska'){t=tr('nav.vaska');const a=Object.keys(NAME).filter(k=>count(k));h=dockaHtml()+`<p>${tr('tool')}<b>${tr('tools')[g.tool]}</b></p>`+(a.length?'<div class="inv">'+a.map(k=>`<div>${img(k)}<b>${count(k)}</b>${NAME[k]}${FOOD[k]?`<button data-a="eat" data-k="${k}">${tr('eat',matork(k))}</button>`:''}</div>`).join('')+'</div>':`<p>${tr('bagEmpty')}</p>`)}
  if(p=='kunskap'){t=tr('nav.kunskap');h=tradHtml()}
  if(p=='karta'){t=tr('nav.karta');const c=landCost(),he=plotAt(floor((M==over?P.x:g.x)/TS),floor((M==over?P.y:g.y)/TS));const lm=landMat();h=`<p>${tr('mapText',g.c)}</p><div class="nasta"><span>${tr('nextIsle',c)}</span>${cost(lm)}</div><div class="map">`+[...ISL].map((k,i)=>{const q=plots[i];if(!q)return'<span class="sea"></span>';if(owned(q))return`<span class="own ${q==he?'here':''} ${mapPick==i?'pick':''}" data-a="isle" data-k="${i}">${islePic(q)}<b class="nm">${q.n}</b></span>`;if(adj(q))return`<button data-a="land" data-k="${i}" aria-label="${tr('fog')}, ${tr('cost',c)}" ${g.c<c||!can(lm)?'disabled':''}>${islePic(q)}<span>${tr('cost',c)}</span></button>`;return`<span class="fog">${tr('fog')}</span>`}).join('')+`</div><p class="mapname">${plots[mapPick]&&owned(plots[mapPick])?`<b>${plots[mapPick].n}</b>`:tr('tapIsle')}</p>`}
  if(p=='meny'){t=tr('nav.meny');h=`<div class="lang" role="group" aria-label="Språk / Language" style="margin-bottom:14px">${langButtons('data-a="lang" data-k="$"')}</div><p>${tr('menuSave')}</p><p>${tr('menuKeys')}</p><div class="acts" style="justify-content:flex-start"><button data-a="mute">${tr(mute?'soundOn':'soundOff')}</button><button data-a="wipe">${tr(wipe?'wipeSure':'wipe')}</button><button data-a="hem">${tr('toStart')}</button></div>`}
  if(p.t){t=p.t=='fyr'?tr('lighthouse'):BLD[p.t].n;
    if(p.t=='bod'){const a=Object.keys(PRICE).filter(k=>count(k)),v=k=>round(PRICE[k]*(has('kramare')?1.5:1)*(1+utr('salj'))*NPRIS[(panel.lv||1)-1]*10)/10;h=a.length?a.map(k=>`<div class="row">${img(k)}<div><b>${NAME[k]}</b><small>${tr('each',count(k),v(k).toLocaleString(tr('locale')))}</small></div><div class="acts"><button data-a="sell" data-k="${k}" data-n="1">${tr('sell',1)}</button><button data-a="sell" data-k="${k}" data-n="10" ${count(k)<2?'disabled':''}>${tr('sell',min(10,max(2,count(k))))}</button></div></div>`).join(''):`<p>${tr('nothingToSell')}</p>`}
    else if(p.t=='fyr')h=g.fl.win?tr('fyrLit'):`${tr('fyrDark')}${cost(FYR)}<p></p><button data-a="win" ${can(FYR)?'':'disabled'}>${tr('fyrFix')}</button>`;
    else if(REC[p.t]){const q=p.q||[];h=REC[p.t].map((r,i)=>{if(r.tool){const ow=g.tool>=r.tool,nx=g.tool==r.tool-1;return`<div class="row"><img class="b" alt="" src="${TOOL[r.tool].toDataURL()}"><div><b>${r.n}</b><small>${r.t}</small>${ow?'':cost(r.c)}</div><div class="acts"><button data-a="tool" data-k="${i}" ${ow||!nx||!can(r.c)?'disabled':''}>${tr(ow?'done':'craft')}</button></div></div>`}
        return`<div class="row">${img(r.o)}<div><b>${NAME[r.o]}</b>${cost(r.c)}</div><div class="acts"><button data-a="make" data-k="${i}" data-n="1" ${can(r.c)?'':'disabled'}>${tr('make',1)}</button><button data-a="make" data-k="${i}" data-n="5" ${can(r.c)?'':'disabled'}>${tr('make',5)}</button></div></div>`}).join('')+Object.keys(UTR).filter(id=>UTR[id].w==p.t).map(id=>{const u=UTR[id],n=(g.ut?.[id]||0)+Object.values(g.eq||{}).filter(e=>e==id).length;return`<div class="row">${uImg(id)}<div><b>${u.n}${n?` <i class="agd">${tr('owned',n)}</i>`:''}</b><small>${PNAMN[u.p=='ring'?'ring1':u.p]}: ${bonusText(u.b)}</small>${(u.lv||1)>(p.lv||1)?`<small class="krav">${tr('needLevel',u.lv)}</small>`:cost(uKost(u))}</div><div class="acts"><button data-a="gor" data-k="${id}" ${can(uKost(u))&&(u.lv||1)<=(p.lv||1)?'':'disabled'}>${tr('makeGear')}</button></div></div>`}).join('')+`<p style="margin:12px 0 8px">${q.length?tr('working',NAME[REC[p.t][q[0]].o],q.length):tr('queueEmpty')}</p>`}
    else h=`<p>${BLD[p.t].t}</p>`;
    if(NIVA[p.t])h=nivaHtml(p)+h;
    if(BLD[p.t])h+=`<button data-a="raze" style="background:#fff;border-color:#b5d3cb">${tr('raze')}</button>`}
  $('ph').textContent=t;if(h!=html||$('pb').dataset.p!=t){$('pb').innerHTML=h;html=h;$('pb').dataset.p=t}}
let wipe=0;
$('panel').onclick=e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled)return;const k=b.dataset.k,n=+b.dataset.n,a=b.dataset.a;if(a!='wipe')wipe=0;
  if(a=='close')return close();if(a=='build'){build=k;close();hint(tr(touch?'placeTouch':'placeMouse'));return}if(a=='eat')eat(k);if(a=='isle')mapPick=+k;if(a=='klass')valdKlass=+k;if(a=='skill'&&kanVelja(valdKlass,+k))valjKunskap(valdKlass,+k);if(a!='skill')nyss='';if(a=='land'){buy(plots[k]);close();return}
  if(a=='uppgr'){const o=panel,l=o.lv||1,c=NIVA[o.t]?.[l-1];if(c&&can(c)){pay(c);o.lv=l+1;msg(tr('upgraded',BLD[o.t].n,o.lv));tune([392,523,659,784,1047]);bits((o.x+1)*TS,o.y*TS,'#ffd65c',18);xp(8)}}
  if(a=='gor'&&(UTR[k].lv||1)<=(panel.lv||1)){const u=UTR[k];pay(uKost(u));g.ut[k]=(g.ut[k]||0)+1;tune([523,659,784]);if(!g.eq[u.p=='ring'?(g.eq.ring1?'ring2':'ring1'):u.p]){taPa(k);msg(tr('wearing',u.n))}else msg(u.n+'!')}
  if(a=='tapa'&&g.ut[k]>0)taPa(k);if(a=='tav'&&g.eq[k]){g.ut[g.eq[k]]=(g.ut[g.eq[k]]||0)+1;delete g.eq[k];g.hp=min(g.hp,maxHp());dirty=1;ton(400,.08)}
  if(a=='lang')setLang(k);if(a=='hem'){save();location.reload();return}if(a=='mute'){mute=!mute;if(mg)mg.gain.value=mute?0:.5}if(a=='wipe'){if(!wipe)wipe=1;else{wipe=0;fresh();close();save();return}}
  if(a=='sell'){const c=min(n,count(k)),regn=has('guldregn')&&random()<.2,v=ceil(PRICE[k]*(has('kramare')?1.5:1)*(1+utr('salj'))*NPRIS[(panel.lv||1)-1]*c)*(regn?2:1);if(regn){msg(tr('goldRain',v));tune([784,988,1175,1568])}g.inv[k]-=c;g.c+=v;g.st.sold=(g.st.sold||0)+v;ton(900,.08,.1,'triangle',1300)}
  if(a=='make'){const r=REC[panel.t][k];for(let i=0;i<n&&can(r.c);i++){if(has('atervinn')&&random()<.2){msg(tr('free'));ton(1000,.15,.1,'triangle',1500)}else pay(r.c);(panel.q||=[]).push(+k)}ton(400,.08)}
  if(a=='tool'){const r=REC[panel.t][k];pay(r.c);g.tool=r.tool;msg(r.n+'!');tune([523,784,1047])}
  if(a=='raze'){const o=panel,c=BLD[o.t].c;for(const r of(o.q||[]))for(const[i,m]of Object.entries(REC[o.t][r].c))g.inv[i]=count(i)+m;for(const i in c)g.inv[i]=count(i)+floor(c[i]/2);rem(over,o);close();dirty=1;return}
  if(a=='win'){pay(FYR);g.fl.win=1;g.day=.8;over.en=[];close();msg(tr('winMsg'));tune([392,523,659,784,1047,1319]);for(const p of plots)if(p&&!owned(p))p.thin=1;save();const m=round(g.t/60);setTimeout(()=>show(tr('winTitle'),tr('winText',m,g.lv,g.own.length,g.st.kills||0)),3500)}
  dirty=1;draw()};
$('nav').onclick=e=>{const b=e.target.closest('[data-tab]');if(b){build=null;panel==b.dataset.tab?close():open(b.dataset.tab)}};
function hint(s){$('hint').hidden=!s;if(s)$('hint').firstChild.textContent=s}
function okBuild(k,x,y){const b=BLD[k];if(M!=over||hypot(x+b.w/2-P.x/TS,y+b.w/2-P.y/TS)>7)return false;for(let j=0;j<b.w;j++)for(let i=0;i<b.w;i++){const X=x+i,Y=y+j;if(X<0||Y<0||X>=WW||Y>=WH)return false;const t=over.tile[key(X,Y,over)],p=plotAt(X,Y);if(!owned(p)||over.obj.has(key(X,Y,over)))return false;if(b.water?t!=0:t!=1)return false;if(k!='brygga'&&P.x+5>X*TS&&P.x-5<X*TS+TS&&P.y+2>Y*TS&&P.y-4<Y*TS+TS)return false}
  if(b.water)return[[1,0],[-1,0],[0,1],[0,-1]].some(([i,j])=>over.tile[key(x+i,y+j,over)]);return true}
function place(x,y){const b=BLD[build];if(!okBuild(build,x,y)){pop((x+.5)*TS,y*TS,tr('cantBuild'),'#ffb5a8');ton(140,.1);return}pay(bKost(b.c));if(build=='brygga')over.tile[key(x,y,over)]=2;else{put(over,x,y,{t:build,...(build=='odl'?{gr:0,tm:0}:build=='nat'?{n:0,tm:0}:build=='bikupa'?{h:0,tm:0}:{})},b.w);xp(4)}g.st[build]=(g.st[build]||0)+1;bits((x+b.w/2)*TS,(y+b.w)*TS,'#e6dcc0',12);ton(180,.12,.16,'square',90);dirty=1;if(build!='brygga'&&build!='odl'&&build!='nat'&&build!='bikupa'||!can(b.c)){build=null;hint('')}save()}
