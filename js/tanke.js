/* ========== TANKAR: fyrvaktarens tankar som en tankebubbla ==========
   Spelet står still, skärmen mörknar lite och texten skrivs fram en bokstav i taget i en tankebubbla
   ovanför fyrvaktaren, som i introt. Klick, tryck, mellanslag eller Enter skriver klart, en gång till går
   vidare. Annars går den vidare av sig själv en stund efter att texten är klar.
   tanke(['nyckel',...]) visar texterna efter varandra. Används efter valet vid Gammelkrabban och på Varärjag. */
let tankeNu=null;
function tanke(nycklar,klar){const e=$('tanke'),T=$('tankeT'),kort=nycklar.map(k=>tr(k));
  if(tankeNu){tankeNu.kort.push(...kort);return}
  clearIn();
  /* bubblan står ovanför fyrvaktarens huvud, och de små ringarna pekar ner mot honom */
  const b=e.querySelector('.bubbla'),hx=(P.x-view.x)*Z,hy=(P.y-28-view.y)*Z,w=min(560,innerWidth-40);
  b.style.left=cl(hx,w/2+20,innerWidth-w/2-20)+'px';b.style.bottom=max(innerHeight-hy+64,0)+'px';b.style.setProperty('--px',(hx-cl(hx,w/2+20,innerWidth-w/2-20))+'px');
  const s=tankeNu={kort,i:0,n:0,klar:0,tm:0};e.hidden=false;e.classList.remove('ut');
  const visa=t=>T.textContent=t,
    nasta=()=>{clearTimeout(s.tm);s.i++;s.n=0;s.klar=0;if(s.i>=s.kort.length)return slut();visa('');s.tm=setTimeout(skriv,250)},
    klart=()=>{s.klar=1;visa(s.kort[s.i]);e.classList.add('klar');s.tm=setTimeout(nasta,2600)},
    skriv=()=>{e.classList.remove('klar');const k=s.kort[s.i];if(s.n>=k.length)return klart();const c=k[s.n];
      s.n++;visa(k.slice(0,s.n));if(c.trim()&&s.n%2)ton(820+random()*180,.016,.018,'triangle');
      s.tm=setTimeout(skriv,1000*BOKSTAV*1.3*(',;'.includes(c)?4:'.!?'.includes(c)?8:1))},
    tryck=ev=>{if(ev.type=='keydown'){if(![' ','Enter','Escape','e','E'].includes(ev.key)||ev.repeat)return;ev.preventDefault()}
      if(!s.klar){clearTimeout(s.tm);klart()}else nasta()},
    slut=()=>{removeEventListener('keydown',tryck,true);e.onpointerdown=null;e.classList.add('ut');tankeNu=null;clearIn();setTimeout(()=>{if(!tankeNu)e.hidden=true},500);klar?.()};
  e.onpointerdown=ev=>{ev.preventDefault();tryck(ev)};addEventListener('keydown',tryck,true);visa('');s.tm=setTimeout(skriv,500)}
