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
