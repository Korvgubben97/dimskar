/* ========== DJUR: ankor på Kvackholmen och trollstenen på Trollö ==========
   Ankorna sitter där det växer mest vass. Kommer spelaren nära reser de sig,
   kvackar och springer till närmaste vatten. När spelaren har gått därifrån
   simmar de tillbaka och sätter sig vid vassen igen.
   Ankorna sparas inte. De dyker upp på nytt varje gång spelet startar. */
const ANKOR=5,SKRAMS=70,LUGN=150;   /* antal, hur nära (px) de blir rädda, hur långt bort spelaren ska vara innan de kommer tillbaka */
let ankor=[];
const kvack=()=>{ton(560,.07,.06,'sawtooth',400);ton(500,.08,.05,'sawtooth',350,.11)};
const vatten=(x,y)=>{const tx=floor(x/TS),ty=floor(y/TS);return tx>=0&&ty>=0&&tx<WW&&ty<WH&&over.tile[ty*WW+tx]==0};
/* Var på ön vassen står tätast. Ger en plats i pixlar, eller öns mitt om vassen är slut. */
function vassHem(p){const v=[];for(const o of over.obj.values())if(!o.ref&&o.t=='vass'&&plotAt(o.x,o.y)==p)v.push(o);
  if(!v.length){const[x,y]=inP(p,8,7);return[(x+.5)*TS,(y+.5)*TS]}
  let b=v[0],bn=-1;for(const o of v){const n=v.filter(q=>hypot(q.x-o.x,q.y-o.y)<=3).length;if(n>bn){bn=n;b=o}}return[(b.x+.5)*TS,(b.y+.5)*TS]}
/* En plats på land nära (x,y), högst r rutor bort */
function landNara(x,y,r){for(let i=0;i<30;i++){const a=R(0,6.3),d=R(.6,r)*TS,nx=x+cos(a)*d,ny=y+sin(a)*d,tx=floor(nx/TS),ty=floor(ny/TS);if(tx>=0&&ty>=0&&tx<WW&&ty<WH&&over.tile[ty*WW+tx]==1&&!SOLID(at(tx,ty,over)))return[nx,ny]}return[x,y]}
/* Vatten att fly till: nära ankan, men helst inte förbi spelaren */
function narVatten(x,y){const tx=floor(x/TS),ty=floor(y/TS),da=hypot(P.x-x,P.y-y);let b=null,bd=1e9;
  for(let j=-14;j<=14;j++)for(let i=-14;i<=14;i++){const X=tx+i,Y=ty+j;if(X<0||Y<0||X>=WW||Y>=WH||over.tile[Y*WW+X]!=0)continue;const wx=(X+.5)*TS,wy=(Y+.5)*TS,d=hypot(i,j)+(hypot(P.x-wx,P.y-wy)<da+TS?8:0);if(d<bd){bd=d;b=[wx,wy]}}return b}
function skapaAnkor(){const p=plots.find(p=>p?.k=='a');ankor=[];if(!p)return;const[hx,hy]=vassHem(p);
  for(let i=0;i<ANKOR;i++){const[x,y]=landNara(hx,hy,2.5);ankor.push({p,x,y,tx:x,ty:y,st:'sitt',t:R(1,5),f:random()<.5,b:random()*9,sort:i%2})}}
const gaMot=(a,x,y,fart,dt)=>{const dx=x-a.x,dy=y-a.y,l=hypot(dx,dy);if(l<1)return true;const s=min(l,fart*dt);a.x+=dx/l*s;a.y+=dy/l*s;if(abs(dx)>.5)a.f=dx<0;return l<=s+.5};
function djur(dt){
  trollSnark(dt);trollo(dt);if(M!=over)return;if(!ankor.length)skapaAnkor();
  for(const a of ankor){a.b+=dt;a.t-=dt;const d=hypot(P.x-a.x,P.y-a.y),simmar=vatten(a.x,a.y);
    if(a.st!='fly'&&a.st!='sim'&&d<SKRAMS&&owned(a.p)){const v=narVatten(a.x,a.y);if(v){a.st='fly';[a.tx,a.ty]=v;a.f=v[0]<a.x;if(started)kvack()}}
    /* medan gåtan med stenankan pågår sitter de kvar, så att alla fem hinner sätta sig */
    if(a.st=='sitt'&&a.t<0&&(g.fl.ankSitt||!g.fl.hh?.includes('anka'))){a.st='ga';[a.tx,a.ty]=landNara(...vassHem(a.p),2.5);a.t=R(4,9)}
    else if(a.st=='ga'){if(gaMot(a,a.tx,a.ty,12,dt)){a.st='sitt';a.t=R(3,8)}}
    else if(a.st=='fly'){if(gaMot(a,a.tx,a.ty,58,dt)||simmar&&vatten(a.tx,a.ty)&&hypot(a.tx-a.x,a.ty-a.y)<TS*.7){a.st='sim';a.t=R(5,8)}}
    else if(a.st=='sim'){
      /* simmar bort från spelaren, men bara på vatten */
      const ux=a.x-P.x,uy=a.y-P.y,l=hypot(ux,uy)||1,s=(d<SKRAMS*1.3?22:5)*dt,nx=a.x+(d<SKRAMS*1.3?ux/l:cos(a.b*.3))*s,ny=a.y+(d<SKRAMS*1.3?uy/l:sin(a.b*.4)*.5)*s;
      if(vatten(nx,ny)){if(abs(nx-a.x)>.01)a.f=nx<a.x;a.x=nx;a.y=ny}
      if(d<LUGN)a.t=max(a.t,4);else if(a.t<0){a.st='hem';[a.tx,a.ty]=landNara(...vassHem(a.p),2.5)}}
    else if(a.st=='hem'){if(gaMot(a,a.tx,a.ty,14,dt)){a.st='sitt';a.t=R(3,8)}}}}
function ritaAnka(a){const s=ANKA[a.sort],v=vatten(a.x,a.y),spring=a.st=='fly'||a.st=='hem'&&!v||a.st=='ga';
  const bild=v?s[3]:spring?s[1+floor(a.b*(a.st=='fly'?10:5))%2]:s[0];if(!v)shad(a.x,a.y,4);sp(bild,a.x,a.y+2+(v?sin(a.b*3)*.6:0),a.f)}
/* Trollstenen snarkar på natten: z stiger upp, och står man nära hörs snarkningen */
let trollZ=0,trollet=null;
function trollSnark(dt){if(M!=over||night()<.3)return;if(!trollet||at(trollet.x,trollet.y,over)!=trollet)trollet=[...over.obj.values()].find(o=>o.t=='troll');if(!trollet||trollet.sten)return;
  const x=(trollet.x+1)*TS,y=trollet.y*TS,d=hypot(P.x-x,P.y-y);if(d>14*TS||(trollZ-=dt)>0)return;trollZ=2.2;
  fl.push({x:x-12,y:y+8,s:'z',c:'#dfeef0',t:0});setTimeout(()=>fl.push({x:x-6,y:y+2,s:'Z',c:'#dfeef0',t:0}),450);
  if(d<7*TS&&started){const v=.06*(1-d/(7*TS));ton(85,1,v,'sawtooth',60);ton(70,.8,v*.8,'triangle',55,1.1)}}
