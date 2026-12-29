/* ========== HÄNDELSER ========== */
const pop=(x,y,s,c='#fff')=>fl.push({x,y,s,c,t:0});
function msg(s){msgTid=time;const e=$('msg');e.textContent=s;e.classList.remove('on');e.offsetWidth;e.classList.add('on')}
const bits=(x,y,c,n=6)=>{for(let i=0;i<n;i++)fx.push({x,y,vx:R(-45,45),vy:R(-70,-15),c,t:R(.3,.6),s:RI(1,2)})};
function gain(k,n){g.inv[k]=count(k)+n;g.st[k]=(g.st[k]||0)+n;dirty=1}
function xp(n){g.xp+=n*(1+utr('xp'));while(g.xp>=need()){g.xp-=need();g.lv++;g.sp+=2;g.hp=maxHp();msg(tr(storVantar()?'levelMil':'levelUp',g.lv));tune([523,659,784,1047])}dirty=1}
function dropIt(k,x,y){const a=R(0,6.3),s=R(18,42);drops.push({k,x,y,vx:cos(a)*s,vy:sin(a)*s*.7,z:4,vz:R(50,80),t:0,m:M})}
const TRAD=new Set(['bjork','tall','trolltall']);
const COL={bjork:'#79bd57',tall:'#2f7c68',trolltall:'#215a50',granit:'#b9a3a4',jarn:'#e88a4a',kolb:'#20242f',barn:'#ffc04a',lingon:'#e23b3b',svamp:'#f0a830',vass:'#b7c267',sand:'#f4e2b0'};
function hitObj(o,kedja,m=1){
  if(o.t=='troll'){if(!kedja&&kanVacka(o))slaTroll(o);return}
  const cx=(o.x+o.w/2)*TS,cy=(o.y+o.w/2)*TS;
  if(NODE[o.t]){const n=NODE[o.t];if(n.tier&&g.tool<n.tier){pop(cx,cy-12,tr('needPick'));ton(140,.08);return}
    let d=m*kraft()*(g.en<=0?.5:1)*(TRAD.has(o.t)?1+utr('trad'):1);if(has('tur')&&random()<.25){d*=harKombo('runlycka')?5:3;pop(cx,cy-14,tr('lucky'),'#ffe36b');if(!kedja)stjarna(cx,cy)}o.hp-=d;o.sh=.18;if(harKombo('midas')&&random()<.12)dropIt('skarv',cx,cy);bits(cx,cy-4,COL[o.t]);ton(o.t=='bjork'||o.t=='tall'?170:o.t=='trolltall'?120:300,.07,.12,'square',90);
    if(o.hp<=0){rem(M,o);const pa=M==over?plotAt(o.x,o.y):null,bod=pa&&{ved:finns('vedbod',pa),granit:finns('stenbod',pa)};if(bod)bod.malm=bod.kol=bod.granit;
      for(const k in n.d){const c=RI(...n.d[k])+(bod?.[k]&&!(o.t=='jarn'&&k=='granit')?1:0)+vackGer(pa,k)+(random()<V('plockare',[.5,.7,.9])?1:0)+(random()<utr('samla')?1:0);for(let i=0;i<c;i++)dropIt(k,cx,cy)}
      for(const k in n.sall||{})if(random()<n.sall[k]){dropIt(k,cx,cy);bits(cx,cy-8,'#b9f0c4',18);pop(cx,cy-22,NAME[k]+'!','#b9f0c4');tune([659,880,1175])}
      if(n.s&&random()<FYNDCHANS)sallsyntFynd(o,cx,cy);
      if(has('skordefest')&&(g.st.fall=(g.st.fall||0)+1)%(harKombo('skordemane')&&P.full?5:15)==0){for(const k in n.d)for(let i=RI(...n.d[k])*2;i--;)dropIt(k,cx,cy);if(harKombo('guldskord'))for(let i=6;i--;)dropIt('skarv',cx,cy);pop(cx,cy-22,tr('feast'),'#ffd65c');tune([523,659,784,1047]);ringar.push({x:cx,y:cy,t:0,r:22,c:'255,214,92'})}
      xp(n.xp);if(random()<V('fynd',[.1,.15,.2]))for(let i=2;i--;)dropIt('skarv',cx,cy);if(random()<V('gava',[.15,.22,.3])){g.en=min(100,g.en+6);pop(cx,cy-20,tr('energy',6),'#b9f0c4')}if(has('skordare')&&!kedja){ringar.push({x:cx,y:cy,t:0,r:30,c:'150,225,110'});ton(260,.18,.12,'triangle',120);for(let j=-2;j<3;j++)for(let i=-2;i<3;i++){const q=at(o.x+i,o.y+j);if(q&&q!=o&&NODE[q.t]&&g.tool>=(NODE[q.t].tier||0))hitObj(q,1,2)}}bits(cx,cy-6,COL[o.t],12);ton(420,.12,.1,'triangle',700);
      if(o.secret){put(M,o.x,o.y,{t:'kista',id:'hem2'});msg(tr('secret'));tune([392,523,659])}}}
  else if(o.t=='odl'&&o.gr>=2){o.gr=0;o.tm=0;for(let i=RI(2,3)+(random()<V('plockare',[.5,.7,.9])?1:0);i--;)dropIt('potatis',cx,cy);xp(2);ton(420,.1,.1,'triangle',700)}
  else if(o.t=='bikupa'&&o.h>0){for(let i=o.h+(random()<V('plockare',[.5,.7,.9])?1:0);i--;)dropIt('honung',cx,cy);pop(cx,cy-16,tr('honey',o.h),'#ffd65c');o.h=0;o.tm=0;xp(2);ton(520,.1,.1,'triangle',800)}
  else if(o.t=='nat'&&o.n>0){while(o.n-->0)dropIt('fisk',P.x,P.y-6);o.n=0;xp(3);ton(420,.1,.1,'triangle',700)}
  else if(o.t=='runa'&&!g.fl.runes){const s=g.fl.rs||(g.fl.rs=[]);if(s.includes(o.n))return;s.push(o.n);ton([392,494,587,740][o.n],.5,.16,'sine');if(s.some((v,i)=>v!=ORDER[i])){if(s.length==4||s[s.length-1]!=ORDER[s.length-1])setTimeout(()=>{g.fl.rs=[];msg(tr('runesOff'));ton(160,.3,.1,'square',80)},500)}else if(s.length==4){g.fl.runes=1;for(const q of over.obj.values())if(q.id=='rk')q.lock=0;msg(tr('runesOn'));tune([523,659,784,1047,1319])}}
  else if(o.t=='skal'&&!g.fl.g2){for(const q of cave.obj.values())if(q.t=='skal'&&abs(q.n-o.n)<=1)q.on=!q.on;ton(500,.15,.12,'sine',800);if([...cave.obj.values()].every(q=>q.t!='skal'||q.on)){g.fl.g2=1;gates();msg(tr('gate'))}}
}
/* sällsynta fynd när spelaren fäller träd eller sten för hand (3 %). Räknas inte med plockare, samla, vedbod, skördefest eller fynd.
   Bärnsten bara om man har stenhacka eller redan hittat bärnsten, annars blir öarna dyrare i förtid (landMat i varld.js) */
let FYNDCHANS=.03;
function sallsyntFynd(o,cx,cy){const bs=g.tool>=1||g.st.barnsten,L=TRAD.has(o.t)?[['honung',2,5],['trollved',1,2],['runsten',0,3]]:[[bs?'barnsten':'malm',bs?1:2,4],['malm',2,3],['runsten',0,3]];
  let r=random()*L.reduce((s,v)=>s+v[2],0);const[k,c]=L.find(v=>(r-=v[2])<0)||L[0];
  if(k=='runsten'){const N=NODE[o.t].xp*5;xp(N);pop(cx,cy-30,tr('runsten',N),'#ffe36b')}else{for(let i=c;i--;)dropIt(k,cx,cy);pop(cx,cy-30,NAME[k]+'!','#ffe36b')}
  bits(cx,cy-8,'#ffe36b',24);tune([784,988,1319]);ringar.push({x:cx,y:cy,t:0,r:22,c:'255,227,107'})}
function gates(){for(const o of cave.obj.values())if(o.t=='grind')o.open=g.fl['g'+o.id];tune([196,262,330],'square')}
const HITTABLE=o=>o&&(NODE[o.t]||o.t=='odl'&&o.gr>=2||o.t=='nat'&&o.n>0||o.t=='bikupa'&&o.h>0||o.t=='runa'&&!g.fl.runes||o.t=='skal'&&!g.fl.g2);
/* Saker man kan använda. Texten som visas står i sprak.js (use.…) */
const USE={slojd:'Slöjda',assja:'Smid',bod:'Handla',rokeri:'Laga mat',kista:'Öppna',skylt:'Läs',grotta:'Gå in',fyr:'Undersök',brunn:'Undersök',hem:'Undersök',hemg:'Undersök',vaktare:'Undersök',vacksten:'Undersök',ut:'Gå ut',lykta:'Lykta',vag:'Väg',odl:'Odling',nat:'Nät',stuga:'Sov',bo:'Undersök',klor:'Undersök',gkrabba:'Undersök',syltburk:'Undersök',troll:'Lyssna',runverk:'Öppna',forrad:'Öppna'};
function scan(test,rng){let b=null,bs=1e9;const px=P.x/TS,py=(P.y-4)/TS,dx=[0,0,P.f?-1:1][P.d],dy=[1,-1,0][P.d],n=ceil(rng)+1;for(let y=floor(py)-n;y<=py+n;y++)for(let x=floor(px)-n;x<=px+n;x++){if(x<0||y<0||x>=M.w||y>=M.h)continue;const o=at(x,y);if(!o||!test(o))continue;const ox=o.x+o.w/2-px,oy=o.y+o.w/2-py,d=hypot(ox,oy)-(o.w-1)*.5;if(d>rng)continue;const s=d-.5*(ox*dx+oy*dy)/(d+.5);if(s<bs){bs=s;b=o}}return b}
const mouseTile=()=>[floor((mouse.x/Z+view.x)/TS),floor((mouse.y/Z+view.y)/TS)];
function target(){if(P.valt&&at(P.valt.x,P.valt.y)==P.valt&&hypot(P.valt.x+1-P.x/TS,P.valt.y+1-(P.y-4)/TS)<2.8)return P.valt;if(mouse.on&&!touch){const[x,y]=mouseTile(),o=x>=0&&y>=0&&x<M.w&&y<M.h&&at(x,y);if(kanVacka(o)&&hypot(o.x+1-P.x/TS,o.y+1-(P.y-4)/TS)<2.8)return o;if(HITTABLE(o)&&hypot(o.x+.5-P.x/TS,o.y+.5-(P.y-4)/TS)<2.4)return o}return scan(HITTABLE,1.75)}
function swing(){
  if(P.sw>0||build)return;P.sw=(g.en>0?.3:.5)*(has('vrede')&&g.hp<=2?V('vrede',[.6,.5,.4]):1)/(1+.06*(P.rytm||0));const ork=(V('uthallig',[.22,.18,.14],.45))*(1-min(.8,utr('ork')));P.hitT=.1;/* ett nytt tryck medan fönstret är öppet blir ett perfekt slag */P.perf=P.tryck&&P.fon>0?1:0;if(P.perf)P.fon=0;const t=target(),e=M.en.filter(e=>hypot(e.x-P.x,e.y-P.y)<(e.t=='boss'||e.t=='troll'?38:28)).sort((a,b)=>hypot(a.x-P.x,a.y-P.y)-hypot(b.x-P.x,b.y-P.y))[0];P.tg=t;/* Flyt: 50 % snabbare hugg mot träd och sten */if(P.flyt>0&&t&&NODE[t.t])P.sw/=1.5;if(e)P.vap=time;else if(t)P.vap=-9;if(e)face(e.x-P.x,e.y-P.y);else if(t){const dx=t.x+t.w/2-P.x/TS,dy=t.y+t.w/2-(P.y-4)/TS;face(dx,dy)}else if(mouse.on&&mouse.down&&!touch)face(mouse.x/Z+view.x-P.x,mouse.y/Z+view.y-P.y+6);if(g.en>0&&g.en<=ork)msg(tr(touch?'tiredTouch':'tired'));g.en=max(0,g.en-ork);ton(700,.05,.03,'sawtooth',300)}
const face=(x,y)=>{if(abs(x)>=abs(y)){P.d=2;P.f=x<0}else P.d=y<0?1:0};
/* skada en fiende och knuffa den bort från (x,y) */
function skada(e,d,x,y){if(e.still)return;if(e.t=='gtjader'){tjaderFlyger(e);return}if(e.t=='boss'){d=krabbSkada(e,d);if(!d)return}e.hp-=d;e.hit=.15;const ex=e.x-x,ey=e.y-y,l=hypot(ex,ey)||1,k=e.t=='boss'?0:e.t=='troll'?6:e.t=='dimvarg'?60:e.t=='dans'?25:130;e.kx=ex/l*k;e.ky=ey/l*k;pop(e.x,e.y-16,''+round(d*10)/10,'#ffe36b');ton(220,.08,.14,'square',110);if(e.hp<=0){if(e.t=='boss')krabbStilla(e);else die(e)}}
/* allt som går att slå inom r pixlar: fiender och saker i naturen på egna öar, närmast först */
function inom(x,y,r){const a=[],n=ceil(r/TS);for(const e of M.en){const d=hypot(e.x-x,e.y-6-y);if(d<r)a.push({e,x:e.x,y:e.y-6,d})}
  const tx=floor(x/TS),ty=floor(y/TS);for(let j=ty-n;j<=ty+n;j++)for(let i=tx-n;i<=tx+n;i++){if(i<0||j<0||i>=M.w||j>=M.h)continue;const o=at(i,j);if(!o||!NODE[o.t]||g.tool<(NODE[o.t].tier||0)||M==over&&!owned(plotAt(i,j)))continue;const X=(i+.5)*TS,Y=(j+.4)*TS,d=hypot(X-x,Y-y);if(d<r)a.push({o,x:X,y:Y,d})}
  return a.sort((p,q)=>p.d-q.d)}
let blixtar=[],ringar=[];
/* Tors blixt: hoppar till närmaste nya mål upp till fyra gånger */
function kastaBlixt(x,y){const tagna=new Set();for(let n=0;n<4;n++){const m=inom(x,y,n?56:72).find(q=>!tagna.has(q.o||q.e)&&(n||q.d>14));if(!m)break;tagna.add(m.o||m.e);
    const v=[[x,y]];for(let i=1;i<6;i++)v.push([x+(m.x-x)*i/6+R(-5,5),y+(m.y-y)*i/6+R(-5,5)]);v.push([m.x,m.y]);blixtar.push({v,t:.28+n*.05});bits(m.x,m.y,'#bff4ff',8);
    blixtTraff(m.o||m.e);x=m.x;y=m.y}
  if(tagna.size){ton(1500,.16,.12,'sawtooth',180);ton(90,.3,.14,'square',45)}return tagna.size}
/* det som kan hända efter varje träff */
function efterSlag(){
  if(has('rytm')){P.rytm=min(10,(P.rytm||0)+1);P.rytmT=1.5;if(P.rytm==10&&!P.full){P.full=1;pop(P.x,P.y-26,tr('rhythm'),'#b9e07a');ton(880,.12,.1,'triangle',1320)}}
  if(has('blixt')&&random()<.2||harKombo('fenrir')&&raseri()){const t=P.tg&&!M.en.some(e=>e.hit>0)?[(P.tg.x+.5)*TS,(P.tg.y+.4)*TS]:[P.x,P.y-6];kastaBlixt(...t)}
  if(has('ragnarok')&&(P.slag=(P.slag||0)+1)>=10){P.slag=0;ringar.push({x:P.x,y:P.y,t:0});shake=.35;pop(P.x,P.y-28,tr('quake'),'#ffe36b');ton(70,.6,.3,'sawtooth',28);ton(140,.35,.2,'square',40);for(const m of inom(P.x,P.y-4,52))m.o?at(m.o.x,m.o.y)==m.o&&hitObj(m.o,1,3):skada(m.e,vkraft()*3,P.x,P.y)}}
function strike(){const dx=[0,0,P.f?-1:1][P.d],dy=[1,-1,0][P.d];let any=0;const runt=has('virvel');for(const e of[...M.en]){const r=(e.t=='boss'||e.t=='troll'?36:25)+(runt?9:0),ex=e.x-P.x,ey=e.y-P.y;if(hypot(ex,ey)<r&&(runt||ex*dx+ey*dy>-10)){let d=vkraft()*(V('slag',[2,2.5,3],1));any=1;skada(e,d,P.x,P.y)}}if(!any&&P.tg&&at(P.tg.x,P.tg.y)==P.tg){any=1;if(NODE[P.tg.t])perfektHugg(P.tg);else hitObj(P.tg);eko(P.tg)}if(any)efterSlag();if(has('stormvind'))vindpust(dx,dy)}
/* tajmningshugg: ett perfekt slag ger dubbel skada, fem i rad ger Flyt i 10 sekunder */
function perfektHugg(o){if(!P.perf||g.tool<(NODE[o.t].tier||0)){hitObj(o);P.serie=0;return}
  const cx=(o.x+o.w/2)*TS,cy=(o.y+o.w/2)*TS;hitObj(o,0,2);P.serie++;pop(cx,cy-18,tr('perfekt'),'#ffe36b');shake=.08;ton(990,.06,.1,'triangle',1480);
  if(P.serie>=5){P.flyt=10;P.serie=0;pop(P.x,P.y-30,tr('flyt'),'#ffe36b');tune([659,880,1175]);ringar.push({x:P.x,y:P.y,t:0,r:30,c:'255,227,107'})}}
/* Stormvind: en vindpust tre rutor framåt som träffar träd, sten och fiender. Tromben blåser åt fyra håll, Åskvinden slutar med en blixt */
function vindpust(dx,dy){const tx=floor(P.x/TS),ty=floor((P.y-4)/TS),dirs=harKombo('tromb')?[[1,0],[-1,0],[0,1],[0,-1]]:[[dx,dy]];
  for(const[a,b]of dirs){for(let k=1;k<=3;k++){const x=tx+a*k,y=ty+b*k,o=at(x,y),px=(x+.5)*TS,py=(y+.5)*TS;if(M==over&&!owned(plotAt(x,y)))break;if(o&&o!=P.tg&&NODE[o.t]&&g.tool>=(NODE[o.t].tier||0))hitObj(o,1);
    for(const e of[...M.en])if(hypot(e.x-px,e.y-py)<14)skada(e,vkraft(),P.x,P.y);for(let i=3;i--;)fx.push({x:px+R(-5,5),y:py+R(-5,5),vx:a*70,vy:b*70-6,c:'#e8f7ff',t:.4,s:2,g:0})}
    if(harKombo('askvind'))kastaBlixt((tx+a*3+.5)*TS,(ty+b*3+.4)*TS)}ton(500,.1,.04,'sawtooth',900)}
function die(e){const f=FOE[e.t];M.en=M.en.filter(q=>q!=e);bits(e.x,e.y-6,'#fff',14);hemKrabba(e);for(let i=round(RI(...f.c)*V('kapare',[2,3,4],1)*(M==over?byte(e):1));i-->0;)dropIt('skarv',e.x,e.y);g.st.kills=(g.st.kills||0)+1;if(has('mjod')){g.en=min(100,g.en+V('mjod',[15,25,35]));pop(P.x,P.y-30,tr('energy',15),'#b9f0c4')}if(has('bersark')){if(!raseri())pop(P.x,P.y-36,tr('rage'),'#ff8a5c');P.rus=time}if(has('blodtorst')&&g.st.kills%V('blodtorst',[5,4,3])==0&&g.hp<maxHp()){g.hp++;pop(P.x,P.y-24,'+1 ♥','#ff9d90')}xp(round(f.xp*(M==over?byte(e):1)));
  if(e.t=='troll')trollBesegrat(e);if(e.t=='tjader')tjaderDog();
  if(e.lag)danDog(e);
  if(e.t=='boss')krabbDod();
  if(M==cave&&!g.fl.g1&&!M.en.some(q=>q.t!='boss')){g.fl.g1=1;gates();msg(tr('gate'))}}
function hurt(n,x,y){if(P.inv>0)return;if(random()<utr('skydd')+(V('skoldmo',[.25,.32,.4]))){P.inv=.6;pop(P.x,P.y-24,tr('block'),'#cfe8ff');ton(900,.08,.1,'square',600);return}P.inv=V('taggar',[2,2.5,3],1.1);g.hp-=n;const l=hypot(P.x-x,P.y-y)||1;P.kx=(P.x-x)/l*140;P.ky=(P.y-y)/l*140;ton(200,.25,.16,'sawtooth',70);shake=.25;dirty=1;if(g.hp<=0&&has('valkyria')&&g.t-(g.valk??-999)>180){g.valk=g.t;g.hp=maxHp();P.inv=2;msg(tr('valkyrie'));tune([523,659,784,1047,1319]);bits(P.x,P.y-10,'#eef6ff',24);
    if(harKombo('valhall')){ringar.push({x:P.x,y:P.y,t:0,r:70,c:'200,230,255'});for(const e of[...M.en])if(hypot(e.x-P.x,e.y-P.y)<100)skada(e,40,P.x,P.y)}}
  if(g.hp<=0){const c=floor(g.c*.1);g.c-=c;g.hp=maxHp();g.en=60;[g.x,g.y]=home();enter();over.en=[];P.inv=2;msg(c?tr('faintLost',c):tr('faintHome'))}}
function eat(k){const list=k?[k]:['lingon','potatis','svamp','honung','rokt','paj','mjod'];k=list.find(q=>count(q)>0);if(!k){msg(tr('noFood'));return}const h=FOOD[k][1],e=matork(k);if(g.en>=99&&(!h||g.hp>=maxHp())){msg(tr('full'));return}g.inv[k]--;g.en=min(100,g.en+e);g.hp=min(maxHp(),g.hp+h);ton(500,.08,.1,'triangle',800);pop(P.x,P.y-22,tr('energy',e),'#b9f0c4');dirty=1}
function buy(p){if(owned(p)||!adj(p))return;const c=landCost(),m=landMat();if(g.c<c){msg(tr('short',c-g.c));ton(140,.12);return}if(!can(m)){msg(tr('shortMat'));ton(140,.12);return}g.c-=c;pay(m);g.own.push(p.i);p.fade=1;msg(tr('rises',p.n)+'. '+tr('byggBro'));tune([330,440,554,659]);dirty=1;if(p.k=='b')for(let i=0;i<2;i++)foe(over,'krabba',...inP(p,8+i*2,9).map(v=>v*TS));if(p.k=='d')for(let i=0;i<3;i++)foe(over,'krabba',...inP(p,6+i*2,8).map(v=>v*TS));save()}
function use(o){
  if(!o){if(tjaderNara())msg(tr('tjVaktar'));return}if(hemAnv(o))return;if(o.t=='vacksten'){vackAnv(o);return}if(BLD[o.t]){open(o);return}
  if(o.t=='skylt'&&o.id.startsWith('led-')){lasPlanka(o);return}
  if(o.t=='skylt'){if(o.id=='troll')show(tr('signTroll'),tr('trollText'));else show(tr(o.id=='runor'?'signRunes':'signHome'),o.id=='runor'?tr('runesText',...ORDER.map(i=>GL[i])):tr('homeText'))}
  if(o.t=='stuga')sova();if(o.t=='bo')taLinsen(o);if(o.t=='klor')msg(tr('klor'));if(o.t=='gkrabba')msg(tr('krabbFyr'));if(o.t=='syltburk')msg(tr('syltburk'));if(o.t=='vaktare')msg(tr('vaktare'));if(o.t=='troll')trollAnvand(o);
  if(o.t=='kista'){if(o.open)return;if(o.lock){msg(tr('locked'));return}o.open=1;const x=(o.x+.5)*TS,y=(o.y+1.2)*TS;for(let i=0;i<(o.id=='rk'?40:o.id=='troll'?50:25);i++)dropIt('skarv',x,y);for(let i=0;i<(o.id=='rk'?6:o.id=='troll'?4:3);i++)dropIt('barnsten',x,y);if(o.id=='troll')for(let i=0;i<2;i++)dropIt('trollved',x,y);tune([523,659,784,1047])}
  if(o.t=='grotta'){g.x=P.x;g.y=P.y+4;caveSet();M=cave;P.x=10.5*TS;P.y=25.5*TS;drops=[];fx=[];cam.x=P.x;cam.y=P.y;msg(tr('cave'));ton(110,.6,.14,'sine',60)}
  if(o.t=='ut'){M=over;P.x=g.x;P.y=g.y;drops=[];fx=[];cam.x=P.x;cam.y=P.y}
  if(o.t=='fyr')open(o)}
function leaveCheck(){if(M==cave&&P.y>27*TS)use({t:'ut'})}
const FYR={lins:1,glas:6,tackjarn:8,rep:4};
/* Sova i stugan: hoppar över natten. Går bara på kvällen och natten. Man vaknar utvilad. */
let sover=0;
function sova(){if(sover)return;if(g.day<.6){msg(tr('sleepDay'));return}sover=1;const e=$('sov');e.hidden=false;e.offsetWidth;e.classList.add('on');tune([392,330,262],'sine');
  setTimeout(()=>{g.day=.05;const nytt=nyDag();g.en=100;g.hp=maxHp();over.en=over.en.filter(e=>e.t!='dimling'&&e.t!='dimvarg');dirty=1;save();e.classList.remove('on');setTimeout(()=>{e.hidden=true;sover=0;msg((nytt.length>1?'':tr('morning')+' ')+nytt.join('. '));tune([523,659,784])},900)},1600)}
