/* ========== INTRO: ankomsten när man börjar en ny resa ==========
   Svart skärm med fem kort som skrivs fram en bokstav i taget (texten är tr('intro') i sprak.js, godkänd i
   story/dialogue/intro.md). Sedan tonar det svarta bort över ett långskepp utanför Hemskär, fyrvaktaren kliver
   i land och går till stigen, och skeppet seglar bort i dimman. Bara för en ny resa. Skeppet sparas inte.
   Klick, tryck, mellanslag eller Enter skriver klart kortet, en gång till går vidare. "Hoppa över" går direkt till spelet. */
const BOKSTAV=.032;/* sekunder per bokstav */
let scen=null,skeppet=null;
function intro(){const e=$('intro'),T=$('introT'),kort=tr('intro'),s={i:0,n:0,klar:0,tm:0};
  e.hidden=false;e.classList.remove('ut');$('start').hidden=true;$('hud').hidden=true;$('introHopp').textContent=tr('introSkip');
  const visa=t=>T.textContent=t,
    nasta=()=>{clearTimeout(s.tm);s.i++;s.n=0;s.klar=0;if(s.i>=kort.length)return slut(0);skriv()},
    klart=()=>{s.klar=1;visa(kort[s.i]);s.tm=setTimeout(nasta,1600)},
    skriv=()=>{const k=kort[s.i];if(s.n>=k.length)return klart();const c=k[s.n];
      /* tre punkter skrivs en i taget och blir sedan tecknet … */
      if(c=='…'&&!s.p){s.p=1;let d=0;const pr=()=>{if(++d<=3){visa(k.slice(0,s.n)+'.'.repeat(d));ton(1000,.02,.025,'square');s.tm=setTimeout(pr,200)}else{s.p=0;s.n++;visa(k.slice(0,s.n));s.tm=setTimeout(skriv,160)}};return pr()}
      s.n++;visa(k.slice(0,s.n));if(c.trim()&&s.n%2)ton(1050+random()*250,.016,.022,'square');
      s.tm=setTimeout(skriv,1000*BOKSTAV*(',;'.includes(c)?4:'.!?'.includes(c)?8:1))},
    tryck=ev=>{if(ev.target.id=='introHopp')return;if(ev.type=='keydown'&&![' ','Enter'].includes(ev.key))return;ev.preventDefault?.();if(!s.klar){clearTimeout(s.tm);s.p=0;klart()}else nasta()},
    slut=hoppa=>{clearTimeout(s.tm);e.onpointerdown=null;removeEventListener('keydown',tryck,true);$('introHopp').onclick=null;
      if(hoppa){e.classList.add('ut');setTimeout(()=>e.hidden=true,700);borja();msg(tr('hemToast'))}else ankomst()};
  e.onpointerdown=tryck;addEventListener('keydown',tryck,true);$('introHopp').onclick=ev=>{ev.stopPropagation();slut(1)};
  visa('');s.tm=setTimeout(skriv,700)}

/* hitta öppet vatten närmast starten på Hemskär, och vägen därifrån upp till stigen */
function landstigning(){const[hx,hy]=home(),tx=floor(hx/TS),ty=floor(hy/TS),vatten=(x,y)=>x>=0&&y>=0&&x<WW&&y<WH&&over.tile[y*WW+x]===0;let b=null,bd=1e9;
  for(let j=-20;j<=20;j++)for(let i=-22;i<=22;i++){const x=tx+i,y=ty+j;let ok=1;for(let q=-1;q<=1&&ok;q++)for(let p=-3;p<=3;p++)if(!vatten(x+p,y+q)){ok=0;break}const d=hypot(i,j);if(ok&&d<bd){bd=d;b=[x,y]}}
  if(!b)return null;const sx=(b[0]+.5)*TS,sy=(b[1]+.9)*TS,l=hypot(hx-sx,hy-sy);let k=0;while(k<l&&vatten(floor((sx+(hx-sx)*k/l)/TS),floor((sy+(hy-sy)*k/l)/TS)))k+=2;
  return{sx,sy,land:[sx+(hx-sx)*(k+6)/l,sy+(hy-sy)*(k+6)/l],hem:[hx,hy]}}

function ankomst(){const v=landstigning(),e=$('intro');if(!v){e.classList.add('ut');setTimeout(()=>e.hidden=true,1700);borja();msg(tr('hemToast'));return}
  const f=v.sx>v.hem[0];skeppet={x:v.sx,y:v.sy,f,a:1,seg:0,v:f?1:-1};
  P.x=v.sx+(f?-10:10);P.y=v.sy-4;cam.x=P.x;cam.y=P.y;scen={t:0,mal:[v.land,v.hem]};e.classList.add('ut');setTimeout(()=>e.hidden=true,1700)}
/* körs varje bildruta från tick: fyrvaktaren går i land, och efteråt seglar skeppet bort och bleknar */
function scenTick(dt){if(skeppet?.seg){skeppet.x+=skeppet.v*16*dt;skeppet.a-=dt/8;if(skeppet.a<=0)skeppet=null}
  if(!scen)return;scen.t+=dt;if(scen.t<1.6)return;const[mx,my]=scen.mal[0],dx=mx-P.x,dy=my-P.y,l=hypot(dx,dy),s=52*dt;
  if(l<=s){P.x=mx;P.y=my;scen.mal.shift();if(!scen.mal.length){scen=null;P.an=0;P.d=0;skeppet.seg=1;borja();msg(tr('hemToast'));return}}else{P.x+=dx/l*s;P.y+=dy/l*s}
  P.an+=dt*8;if(abs(dx)>abs(dy)){P.d=2;P.f=dx<0}else P.d=dy<0?1:0}
function ritaSkepp(k){sp(LANGSKEPP,k.x,k.y+6,!k.f,0,max(0,k.a))}
