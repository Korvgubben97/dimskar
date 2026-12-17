/* ========== TROLLÖ: TROLLET OCH SPINDLARNA ==========
   Det sovande trollet kan väckas eller bli en vän.
   - Slå det: första slaget får det att grymta, andra väcker det. Då blir det en svår strid, och där det låg finns en kista.
   - Mata det med TROLLMAT kantareller (Använd när du har kantareller): då vaknar det som vän, följer dig långsamt
     och slåss med en stor gren. Det har egen hälsa och skada. Blir det slaget vilar det en stund och reser sig sedan igen.
   Läget sparas i g.fl.troll: 'arg' = vaket och argt, 'sten' = besegrat (blir en riktig sten), 'van' = vän.
   g.fl.trollMat räknar kantarellerna och g.fl.trollHem är rutan där trollet sov. */
const TROLLMAT=50;
FOE.troll={hp:260,sp:20,xp:150,c:[60,80]};
FOE.spindel={hp:6,sp:30,xp:6,c:[1,3]};
const trollO=()=>plots.find(p=>p?.k=='t'),paTrollo=(x,y)=>plotAt(floor(x/TS),floor(y/TS))==trollO();
const kanVacka=o=>o&&o.t=='troll'&&!o.sten&&!g.fl.troll;
/* vännens hälsa och skada växer med din nivå */
const kompisMax=()=>30+4*g.lv,kompisSkada=()=>6+g.lv;
let kompis=null;

/* ---- väcka trollet ---- */
function slaTroll(o){const cx=(o.x+1)*TS,cy=(o.y+1)*TS;o.sh=.3;ton(90,.3,.14,'sawtooth',60);
  if(!o.varnad){o.varnad=1;pop(cx,cy-34,tr('trollGrumble'),'#ffd0b0');msg(tr('trollWarn'));return}
  rem(over,o);g.fl.troll='arg';g.fl.trollHem=[o.x,o.y];put(over,o.x,o.y+1,{t:'kista',id:'troll'});
  trollFiende();shake=.6;bits(cx,cy-8,'#9a8a78',24);msg(tr('trollAwake'));tune([110,98,82,73],'sawtooth');dirty=1}
function trollFiende(){const[x,y]=g.fl.trollHem;foe(over,'troll',(x+1)*TS,(y+1.7)*TS);const e=over.en[over.en.length-1];e.cd=1.2;e.sett=0}

/* ---- striden ---- */
function trollAI(e,dt,dx,dy,l){const f=FOE.troll,[hx,hy]=g.fl.trollHem,HX=(hx+1)*TS,HY=(hy+1.7)*TS,rage=e.hp<f.hp/2;
  if(!e.sett&&hypot(e.x-HX,e.y-HY)>26){e.sett=1;const k=at(hx,hy+1,over);if(k?.t=='kista'&&!k.open){msg(tr('trollChest'));pop((hx+.5)*TS,(hy+1)*TS-6,'!','#ffe36b');tune([659,784])}}
  if(!paTrollo(P.x,P.y)){/* spelaren har gått från ön: trollet går hem och läker */e.st='w';e.lyft=0;e.hp=min(f.hp,e.hp+dt*8);const h=hypot(HX-e.x,HY-e.y);return h<4?[0,0]:[(HX-e.x)/h*f.sp,(HY-e.y)/h*f.sp]}
  if(e.st=='w'){e.lyft=0;const s=f.sp*(rage?1.4:1);
    if(e.cd<0&&l<46){e.st='h';e.cd=rage?.6:.85;ton(70,.6,.12,'sawtooth',50)}
    else if(e.cd<0&&rage&&l>80){e.st='j0';e.cd=.6;e.tx=P.x;e.ty=P.y;ton(140,.5,.12,'sawtooth',260)}
    return[dx/l*s,dy/l*s]}
  if(e.st=='h'){e.lyft=1;if(e.cd<0)trollSmall(e,rage);return[0,0]}
  if(e.st=='j0'){e.lyft=1;if(e.cd<0){e.st='j';e.cd=.45;e.sx=e.x;e.sy=e.y}return[0,0]}
  if(e.st=='j'){const k=min(1,1-e.cd/.45);e.x=e.sx+(e.tx-e.sx)*k;e.y=e.sy+(e.ty-e.sy)*k;e.hopp=sin(k*PI)*26;if(e.cd<0){e.hopp=0;trollSmall(e,rage)}return[0,0]}
  e.lyft=0;if(e.cd<0){e.st='w';e.cd=R(1,1.8)}return[0,0]}
/* trollet slår i marken: allt inom ringen tar skada, också vännen */
function trollSmall(e,rage){e.st='z';e.cd=rage?.8:1.1;e.lyft=0;const r=rage?60:52;ringar.push({x:e.x,y:e.y,t:0,r,c:'190,170,140'});shake=.45;bits(e.x,e.y-4,'#9a8a78',18);ton(60,.5,.16,'square',40);
  if(hypot(P.x-e.x,(P.y-e.y)/.62)<r)hurt(2,e.x,e.y)}
/* trollet stannar på Trollö och går inte i vattnet */
const trollStopp=(x,y)=>!paTrollo(x,y)||!over.tile[key(floor(x/TS),floor(y/TS),over)];
function trollBesegrat(e){g.fl.troll='sten';for(let i=0;i<3;i++)dropIt('trollved',e.x,e.y);msg(tr('trollDown'));tune([262,330,392,523,659,784]);shake=.5;
  /* trollet stelnar till sten där det föll, om det finns plats */
  const x0=floor(e.x/TS)-1,y0=floor(e.y/TS)-1;for(let r=0;r<4;r++)for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++){if(max(abs(i),abs(j))!=r)continue;const X=x0+i,Y=y0+j;let ok=1;
    for(let b=0;b<2;b++)for(let a=0;a<2;a++){const o=at(X+a,Y+b,over);if(o&&!NODE[o.t]||!paTrollo((X+a+.5)*TS,(Y+b+.5)*TS)||!over.tile[key(X+a,Y+b,over)])ok=0}
    if(ok){for(let b=0;b<2;b++)for(let a=0;a<2;a++){const o=at(X+a,Y+b,over);if(o)rem(over,o)}put(over,X,Y,{t:'troll',id:'troll',sten:1});dirty=1;return}}}

/* ---- mata trollet ---- */
function trollAnvand(o){if(o.sten){msg(tr('trollStone'));return}
  const har=g.fl.trollMat||0,n=min(count('svamp'),TROLLMAT-har);
  if(n<=0){msg(tr(night()>.3?'trollNight':'trollDay')+(har?' '+tr('trollFedSoFar',har,TROLLMAT):''));return}
  g.inv.svamp-=n;g.fl.trollMat=har+n;const cx=(o.x+1)*TS,cy=(o.y+1)*TS;bits(cx,cy-10,'#f0b840',10);ton(300,.12,.1,'triangle',200);dirty=1;
  if(g.fl.trollMat<TROLLMAT){msg(tr('trollFed',g.fl.trollMat,TROLLMAT));return}
  rem(over,o);g.fl.troll='van';kompis={x:cx,y:(o.y+1.7)*TS,hp:kompisMax(),cd:1,hit:0,b:0,f:0,st:'f'};
  bits(cx,cy-12,'#b9f0c4',28);msg(tr('trollFriend'));tune([392,494,587,784,988])}

/* ---- vännen ---- */
function kompisTick(dt){if(g.fl.troll!='van'){kompis=null;return}
  if(!kompis){kompis={x:P.x+20,y:P.y+8,hp:kompisMax(),cd:1,hit:0,b:0,f:0,st:'f'}}
  const k=kompis,max_=kompisMax();k.b+=dt;k.cd-=dt;k.hit-=dt;k.lyft=k.cd>1.15;
  if(k.st=='vila'){k.vt-=dt;k.hp=min(max_,k.hp+dt*max_/20);if(k.vt<0&&k.hp>=max_){k.st='f';msg(tr('trollBack'))}return}
  /* närmaste fiende nära dig och trollet */
  let mal=null,md=90;for(const e of over.en){const d=hypot(e.x-k.x,e.y-k.y);if(d<md&&hypot(e.x-P.x,e.y-P.y)<170){md=d;mal=e}}
  const tx=mal?mal.x:P.x+(P.f?18:-18),ty=mal?mal.y:P.y+4,d=hypot(tx-k.x,ty-k.y);
  /* kommer du för långt bort kliver trollet ikapp utanför skärmen */
  if(hypot(P.x-k.x,P.y-k.y)>18*TS){const a=Math.atan2(k.y-P.y,k.x-P.x);k.x=P.x+cos(a)*9*TS;k.y=P.y+sin(a)*9*TS;if(!over.tile[key(floor(k.x/TS),floor(k.y/TS),over)]){k.x=P.x+14;k.y=P.y+8}}
  if(mal&&md<30){if(k.cd<0){k.cd=1.4;const r=32;ringar.push({x:k.x,y:k.y,t:0,r:24,c:'150,225,110'});ton(110,.2,.14,'square',70);for(const e of[...over.en])if(hypot(e.x-k.x,e.y-k.y)<r)skada(e,kompisSkada(),k.x,k.y)}}
  else if(d>(mal?18:30)){const s=26*(mal?1.3:1),nx=k.x+(tx-k.x)/d*s*dt,ny=k.y+(ty-k.y)/d*s*dt;if(over.tile[key(floor(nx/TS),floor(ny/TS),over)]){k.x=nx;k.y=ny;k.gar=1}else k.gar=0}else k.gar=0;
  k.f=tx<k.x;
  /* fiender som är nära tar på trollets hälsa */
  for(const e of over.en)if(e.t!='gtjader'&&k.hit<0&&hypot(e.x-k.x,e.y-k.y)<18){const n=e.t=='troll'?4:e.t=='spindel'||e.t=='dimvarg'?2:1;k.hp-=n;k.hit=.8;pop(k.x,k.y-50,'-'+n,'#ffb5a8');ton(160,.1,.1,'square',90)}
  if(k.hp<=0){k.hp=0;k.st='vila';k.vt=20;msg(tr('trollRest'))}}

/* ---- spindlarna ---- */
function spindlar(dt){if(M!=over)return;const T=trollO();if(!owned(T))return;const n=night()>.3,antal=over.en.filter(e=>e.t=='spindel').length;
  if(antal<round((n?5:3)*svar())&&random()<dt*(n?.06:.025)*svar()){const[x,y]=inP(T,RI(2,13)+.5,RI(2,11)+.5).map(v=>v*TS);if(hypot(x-P.x,y-P.y)>90&&over.tile[key(floor(x/TS),floor(y/TS),over)])foe(over,'spindel',x,y)}}
function spindelAI(e,dt,dx,dy,l){const f=FOE.spindel;
  if(e.st=='hopp'){if(e.cd<0){e.st='w';e.cd=R(.8,1.4)}return[e.vx,e.vy]}
  if(l<70){if(e.cd<0&&l<56){e.st='hopp';e.cd=.28;e.vx=dx/l*150;e.vy=dy/l*150;ton(900,.05,.05,'square',1400);return[e.vx,e.vy]}const w=sin(e.b*9)*.6;return[(dx/l-dy/l*w)*f.sp*1.2,(dy/l+dx/l*w)*f.sp*1.2]}
  if(e.cd<0){e.cd=R(.6,1.8);e.a=R(0,6.3);e.go=random()<.7}return e.go?[cos(e.a)*f.sp*.7,sin(e.a)*f.sp*.7]:[0,0]}
/* spindlarna kryper genom skogen men inte ut i vattnet eller från ön */
const spindelStopp=(x,y)=>!paTrollo(x,y)||!over.tile[key(floor(x/TS),floor(y/TS),over)];

/* varje bildruta: det arga trollet kommer tillbaka om du svimmat och går till Trollö igen */
function trollo(dt){if(M!=over)return;if(g.fl.troll=='arg'&&g.fl.trollHem&&!over.en.some(e=>e.t=='troll')&&paTrollo(P.x,P.y))trollFiende();kompisTick(dt);spindlar(dt)}

/* ritas av ritning.js: vännen går med grenen, lyfter den när den slår och sover när den vilar */
function ritaKompis(k){shad(k.x,k.y,18);if(k.st=='vila')sp(TROLL[floor(time/1.1)%2],k.x,k.y+4);else sp(k.lyft?TROLLV.vanLyft:TROLLV.van[k.gar?floor(k.b*3)%2:0],k.x,k.y+3,k.f,k.hit>.6);
  const m=kompisMax();if(k.hp<m){const w=36,x=round(k.x-view.x-w/2),y=round(k.y-view.y+6);X.fillStyle=INK;X.fillRect(x,y,w,3);X.fillStyle='#7fd06a';X.fillRect(x+1,y+1,max(0,round((w-2)*k.hp/m)),1)}}
