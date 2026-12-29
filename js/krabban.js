/* Gammelkrabban. När livet tar slut ligger den stilla och tittar på fyrvaktaren, som väljer:
   Skona: krabban bär fram linsen till fyrvaktaren, lägger den vid fötterna och kryper undan. Inga skärv, ingen erfarenhet, inget dödande.
   Döda: krabban är borta, och linsen ligger kvar i boet bland skalen tills man tar den.
   Båda vägarna slutar med fyrvaktarens två tankar, i en tankebubbla medan spelet står still (tanke.js). Skonas den sitter den vid fyren när ljuset är tänt. */
function krabbStilla(e){e.hp=0;e.still=1;e.aw=1;e.kx=e.ky=0;cave.pr=[];ton(180,.3,.1,'sine',120);krabbFraga(e)}
function krabbFraga(e){e.fragat=1;show(tr('boss'),`<p>${tr('krabbStilla')}</p><div class="krabbval"><button data-a="skona">${tr('skona')}</button><button data-a="doda">${tr('doda')}</button></div>`)}
function krabbVal(a){const e=cave.en.find(q=>q.t=='boss'&&q.still);if(!e)return;close();
  if(a=='doda')die(e);
  else{e.ger=1;ton(300,.3,.06,'sine',420)}
  dirty=1;save()}
/* efter Döda: krabban är borta, och boet med linsen ligger kvar i övre salen */
function krabbDod(){g.fl.krabba='doda';cave.pr=[];if(![...cave.obj.values()].some(o=>o.t=='bo'))put(cave,14,3,{t:'bo'});tune([392,330,262],'sine');tanke(['krabbBorta'])}
function taLinsen(o){if(o.tom)return;o.tom=1;g.fl.boss=1;gain('lins',1);tune([392,523,659,784,1047]);tanke(['boLins','tanke1','tanke2']);dirty=1;save()}
/* går man ifrån krabban utan att välja, och sedan fram igen, frågar den igen */
/* Skona: krabban bär linsen i klorna fram till fyrvaktaren, lägger den vid fötterna och kryper sedan undan
   och bleknar bort. Fyrvaktaren står still medan det händer. Valet sparas först när linsen är lämnad. */
function krabbGer(e,dt){clearIn();const dx=P.x-e.x,dy=P.y-e.y,l=hypot(dx,dy)||1;
  if(e.ger==1){e.f=dx<0;if(l>34){e.x+=dx/l*22*dt;e.y+=dy/l*22*dt;return}
    e.ger=2;g.fl.krabba='skona';g.fl.boss=1;gain('lins',1);bits(P.x,P.y-4,'#bff4ff',14);pop(P.x,P.y-26,'+1 '+NAME.lins.toLowerCase(),'#bff4ff');tune([523,659,784],'sine');dirty=1;save();
    tanke(['krabbSkona'],()=>{e.st='bort';e.cd=2.6});return}
  if(e.st=='bort'){e.f=dx>0;e.x-=dx/l*16*dt;e.y-=dy/l*16*dt;if(e.cd<=0){cave.en=cave.en.filter(q=>q!=e);tanke(['tanke1','tanke2'])}}}
function krabbTick(dt){if(M!=cave||panel)return;const e=cave.en.find(q=>q.t=='boss'&&q.still);if(!e)return;if(e.ger)return krabbGer(e,dt);const d=hypot(e.x-P.x,e.y-P.y);if(d>80)e.fragat=0;else if(d<50&&!e.fragat)krabbFraga(e)}
/* grottans fasta saker som kom med valet: klorepor vid skalen, och boet om krabban dödades */
function krabbGrotta(){put(cave,15,14,{t:'klor'});if(g.fl.krabba=='doda')put(cave,14,3,{t:'bo',tom:g.fl.boss?1:0})}

/* ---------- striden (William, 2026-12-29: svårare, utan att spelarens krafter blir svagare) ----------
   Skalet stoppar alla slag. Krabban tar bara skada när den är yr, och yr blir den av att rusa in i väggen.
   Livet är delat i tre delar. När en del är slut reser den sig, och nästa del går fortare:
   del 2 skjuter fler bubblor, del 3 rusar två gånger i rad innan den blir yr.
   e.st: w går, t laddar rusningen, c rusar, s laddar bubblor, z hämtar andan, d yr */
const KRABBDEL=3,KRABBYR=3.4;
const krabbVagg=(x,y)=>x<3.4*TS||x>17.6*TS||y<3.6*TS||y>9.8*TS,krabbFas=e=>KRABBDEL-max(1,ceil(e.hp/FOE.boss.hp*KRABBDEL-1e-6));
function bubblor(e,c){for(let i=0;i<c;i++){const a=i/c*6.283+e.b;cave.pr.push({x:e.x,y:e.y-8,vx:cos(a)*62,vy:sin(a)*62,t:2.6})}ton(500,.2,.12,'square',200)}
function krabbAI(e,dt,dx,dy,l){const f=FOE.boss,fas=krabbFas(e),sikta=t=>{e.st='t';e.cd=t;e.dx=dx/l;e.dy=dy/l;ton(120,.4,.14,'sawtooth',200)};
  if(!e.aw){e.aw=1;e.cd=1.2;msg(tr('boss'))}
  if(e.st=='w'){if(e.cd<0){/* aldrig bubblor två gånger i rad */if(e.sk||random()<.6){e.sk=0;e.rus=fas==2?2:1;sikta([.75,.65,.55][fas])}else{e.sk=1;e.st='s';e.cd=.5}}const v=f.sp*[1,1.35,1.7][fas];return[dx/l*v,dy/l*v]}
  if(e.st=='t'){e.hit=sin(e.b*40)>0?.05:0;if(e.cd<0){e.st='c';e.cd=2.4}return[0,0]}
  if(e.st=='c'){const v=[150,175,200][fas],vx=e.dx*v,vy=e.dy*v,tvars=abs(vx)>=abs(vy);
    if(e.cd<0||(tvars?krabbVagg(e.x+vx*dt,e.y):krabbVagg(e.x,e.y+vy*dt))){shake=.3;bits(e.x,e.y-6,'#8d7a94',16);ton(70,.4,.2,'square',40);
      if(--e.rus>0){sikta(.4);return[0,0]}e.st='d';e.cd=KRABBYR;e.golv=f.hp*(KRABBDEL-1-fas)/KRABBDEL;pop(e.x,e.y-40,tr('krabbYr'),'#ffe36b');return[0,0]}
    return[vx,vy]}
  if(e.st=='s'){if(e.cd<0){bubblor(e,[8,12,14][fas]);e.st='z';e.cd=.8}return[0,0]}
  if(e.st=='d'){if(random()<dt*9)fx.push({x:e.x+R(-14,14),y:e.y-32,vx:R(-8,8),vy:-6,c:'#ffe36b',t:.6,s:2,g:0});if(e.cd<0)krabbRes(e);return[0,0]}
  if(e.cd<0){e.st='w';e.cd=R(.7,1.3)}return[0,0]}
/* krabban kvicknar till och stänger skalet */
function krabbRes(e){e.st='z';e.cd=.9;bubblor(e,8);ringar.push({x:e.x,y:e.y,t:0,r:34,c:'217,165,181'})}
/* skadan på krabban: ingen genom skalet, och högst en del av livet varje gång den är yr. Ger skadan som går in */
function krabbSkada(e,d){if(e.st!='d'){if(time-(e.klonk??-9)>.5){e.klonk=time;pop(e.x,e.y-30,tr('klonk'),'#cfe8ff');ton(900,.06,.1,'square',500);if(!e.tips){e.tips=1;msg(tr('krabbTips'))}}return 0}
  const kvar=e.hp-(e.golv||0);if(d<kvar)return d;if(e.golv>0)e.cd=0;return kvar}
