/* Dimvargen: en svårare nattfiende som börjar jaga när fyrvaktaren har köpt tre öar.
   Den smyger i en ring runt dig, kryper ihop, morrar och gör sedan ett språng. Språnget tar
   två hjärtan. Efter språnget står den still en stund och är lätt att slå. Den håller sig
   undan från lyktor, och när det ljusnar drar den sig tillbaka in i dimman. Som andra
   nattfiender blir den 1 % fler och starkare för varje dag (svar() i simulering.js). */
FOE.dimvarg={hp:16,sp:34,xp:18,c:[5,8]};
const vargOK=()=>g.own.length>=4;
function vargar(dt){if(M!=over||!vargOK()||night()<=.6)return;const antal=over.en.filter(e=>e.t=='dimvarg').length,tak=round(min(3,1+floor((g.own.length-4)/3))*svar());
  if(antal>=tak||random()>=dt*(jakt()?.08:.05)*svar())return;
  for(let f=0;f<8;f++){const a=R(0,6.3),x=P.x+cos(a)*170,y=P.y+sin(a)*130;if(!over.tile[key(floor(x/TS),floor(y/TS),over)]||blocked(x,y,5))continue;
    foe(over,'dimvarg',x,y);ton(300,.5,.07,'sine',520);ton(520,.9,.06,'sine',260,.5);if(g.fl.win&&!g.fl.vargKvar){g.fl.vargKvar=g.fl.varg=1;msg(tr('vargKvar'))}if(!g.fl.varg){g.fl.varg=1;msg(tr('vargYl'))}return}}
/* w: smyger runt dig, k: kryper ihop och morrar, l: språnget, z: hämtar andan efter språnget */
function vargAI(e,dt,dx,dy,l,lam,n){const f=FOE.dimvarg;
  if(n<.1){if(e.st!='bort'){e.st='bort';e.cd=4}const r=hypot(e.x-P.x,e.y-P.y)||1;return[(e.x-P.x)/r*f.sp,(e.y-P.y)/r*f.sp]}
  if(e.st=='k'){if(e.cd<0){e.st='l';e.cd=.4;ton(180,.25,.1,'sawtooth',90)}return[0,0]}
  if(e.st=='l'){if(e.cd<0){e.st='z';e.cd=R(.9,1.3)}return[e.dx*175,e.dy*175]}
  if(e.st=='z'){if(e.cd<0){e.st='w';e.cd=R(1.2,2.2)}return[-dx/l*8,-dy/l*8]}
  for(const o of lam){const ax=e.x-(o.x+.5)*TS,ay=e.y-(o.y+.5)*TS,r=hypot(ax,ay)||1;if(r<84)return[ax/r*50,ay/r*50]}
  if(l>200)return[dx/l*f.sp,dy/l*f.sp];
  if(e.cd<0&&l<110){e.st='k';e.cd=.55;e.dx=dx/l;e.dy=dy/l;ton(90,.5,.1,'sawtooth',60);return[0,0]}
  /* runt dig på ungefär 70 pixlars avstånd */
  const v=e.a%6>3?1:-1,in_=max(-1,min(1,(l-70)/40));return[(dx/l*in_-dy/l*v)*f.sp,(dy/l*in_+dx/l*v)*f.sp]}
/* vargen bleknar bort i dimman när den kommit en bit bort i gryningen */
const vargBort=e=>e.st=='bort'&&(e.cd<0||hypot(e.x-P.x,e.y-P.y)>150);
