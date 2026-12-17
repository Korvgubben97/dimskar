/* Gammelkrabban. När livet tar slut ligger den stilla och tittar på fyrvaktaren, som väljer:
   Skona: krabban släpper linsen och kryper undan. Inga skärv, ingen erfarenhet, inget dödande.
   Döda: krabban är borta, och linsen ligger kvar i boet bland skalen tills man tar den.
   Båda vägarna slutar med fyrvaktarens två tankar. Skonas den sitter den vid fyren när ljuset är tänt. */
function krabbStilla(e){e.hp=0;e.still=1;e.aw=1;e.kx=e.ky=0;cave.pr=[];ton(180,.3,.1,'sine',120);krabbFraga(e)}
function krabbFraga(e){e.fragat=1;show(tr('boss'),`<p>${tr('krabbStilla')}</p><div class="krabbval"><button data-a="skona">${tr('skona')}</button><button data-a="doda">${tr('doda')}</button></div>`)}
function krabbVal(a){const e=cave.en.find(q=>q.t=='boss'&&q.still);if(!e)return;close();
  if(a=='doda')die(e);
  else{cave.en=cave.en.filter(q=>q!=e);bits(e.x,e.y-6,'#d9a5b5',10);g.fl.krabba='skona';g.fl.boss=1;gain('lins',1);msg(tr('krabbSkona'));tune([523,659,784],'sine');tankar()}
  dirty=1;save()}
/* efter Döda: krabban är borta, och boet med linsen ligger kvar i övre salen */
function krabbDod(){g.fl.krabba='doda';cave.pr=[];if(![...cave.obj.values()].some(o=>o.t=='bo'))put(cave,14,3,{t:'bo'});msg(tr('krabbBorta'));tune([392,330,262],'sine')}
function taLinsen(o){if(o.tom)return;o.tom=1;g.fl.boss=1;gain('lins',1);msg(tr('boLins'));tune([392,523,659,784,1047]);tankar();dirty=1;save()}
function tankar(){setTimeout(()=>msg(tr('tanke1')),3600);setTimeout(()=>msg(tr('tanke2')),7400)}
/* går man ifrån krabban utan att välja, och sedan fram igen, frågar den igen */
function krabbTick(){if(M!=cave||panel)return;const e=cave.en.find(q=>q.t=='boss'&&q.still);if(!e)return;const d=hypot(e.x-P.x,e.y-P.y);if(d>80)e.fragat=0;else if(d<50&&!e.fragat)krabbFraga(e)}
/* grottans fasta saker som kom med valet: klorepor vid skalen, och boet om krabban dödades */
function krabbGrotta(){put(cave,15,14,{t:'klor'});if(g.fl.krabba=='doda')put(cave,14,3,{t:'bo',tom:g.fl.boss?1:0})}
