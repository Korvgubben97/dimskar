/* ========== BYGGNADER SOM GÖR NÅGOT AV SIG SJÄLVA ==========
   Runverkstaden väcker järnträlar, bikupan gör honung, bastun läker och utkikstornet visar vad dimman döljer.
   Järnträlarna sparas inte. De vaknar på nytt vid sin runverkstad varje gång spelet startar.
   Bikupans honung sparas i o.h (0 till BIHONUNG). */
const TRALFART=34,TRALBAR=6,TRALSLAG=1,BIHONUNG=3,BITID=25,BASTUTID=4,UTKIK=2; /* px/s, hur mycket en träl bär, sekunder mellan slagen, mest honung i en kupa, sekunder per honung, sekunder per hjärta i bastun, hur många öar bort tornet ser */
const tralar=new Map(),hugger=new WeakMap();   /* hugger: vilken träl som har tagit ett träd eller en sten, så att två inte går till samma (sparas inte) */
const allaTralar=()=>[...tralar.values()].flat();
const mitt=o=>[(o.x+o.w/2)*TS,(o.y+o.w/2)*TS];

function byggnader(dt){
  if(M!=over)return;
  /* rätt antal trälar för varje runverkstad: en per nivå */
  const verk=[...over.obj.values()].filter(o=>o.t=='runverk'&&!o.ref);
  for(const o of tralar.keys())if(!verk.includes(o))tralar.delete(o);
  for(const o of verk){const l=tralar.get(o)||[];const[x,y]=mitt(o);while(l.length<(o.lv||1))l.push({x:x+R(-8,8),y:y+TS,b:0,bar:[],cd:0,f:0});tralar.set(o,l);for(const t of l)tral(t,o,dt)}
  /* bikupor fylls med honung, bastun läker den som står nära */
  for(const o of over.obj.values()){if(o.ref)continue;
    if(o.t=='bikupa'&&(o.h||0)<BIHONUNG&&(o.tm=(o.tm||0)+dt)>BITID){o.tm=0;o.h=(o.h||0)+1}
    if(o.t=='bastu'){if(random()<dt*3)fx.push({x:(o.x+1.45)*TS,y:o.y*TS+3,vx:R(-3,3),vy:-14,c:'#e8eeee',t:1.1,s:2,g:0});
      const[x,y]=mitt(o);if(hypot(x-P.x,y-P.y)<56&&g.hp<maxHp()){if((P.bastu=(P.bastu||0)+dt)>BASTUTID){P.bastu=0;g.hp++;pop(P.x,P.y-30,tr('heal'),'#ff9aa8');ton(660,.15,.08,'sine',880);dirty=1}}}}
}

/* En järnträl: bär hem när den är full, plockar upp det som ligger på ön, annars hugger den närmaste träd eller sten */
function tral(t,hem,dt){
  const p=plotAt(hem.x,hem.y),[hx,hy]=mitt(hem);t.cd-=dt;
  const ga=(x,y,nara)=>{const dx=x-t.x,dy=y-t.y,l=hypot(dx,dy);if(l<=nara)return true;const s=min(l,TRALFART*dt);t.x+=dx/l*s;t.y+=dy/l*s;t.f=dx<0;t.b+=dt;return false};
  /* ingen sak att plocka och inget att hugga: gå hem med det den bär */
  if(t.bar.length>=TRALBAR||t.hem){t.hem=1;if(ga(hx,hy+TS*.6,6)){if(t.bar.length){for(const k of t.bar){if(k=='skarv')g.c++;else gain(k,1)}pop(hx,hy-TS,tr('tralHem',t.bar.length),'#bff4ff');ton(520,.1,.08,'triangle',780);t.bar=[];dirty=1}t.hem=0;t.mal=null;t.sak=null}return}
  /* plocka upp det som har legat en stund på ön */
  if(!t.sak||!drops.includes(t.sak)){t.sak=null;let b=1e9;for(const d of drops)if(d.t>1.5&&!d.tral&&d.m==over&&plotAt(floor(d.x/TS),floor(d.y/TS))==p){const l=hypot(d.x-t.x,d.y-t.y);if(l<b){b=l;t.sak=d}}if(t.sak)t.sak.tral=t}
  if(t.sak){if(ga(t.sak.x,t.sak.y,4)){drops=drops.filter(d=>d!=t.sak);t.bar.push(t.sak.k);t.sak=null}return}
  /* hugg närmaste träd eller sten som går att rå på */
  if(!t.mal||!over.obj.has(key(t.mal.x,t.mal.y,over))||over.obj.get(key(t.mal.x,t.mal.y,over))!=t.mal){t.mal=null;let b=1e9;for(const o of over.obj.values()){const n=NODE[o.t];if(o.ref||!n||o.secret||hugger.has(o)&&hugger.get(o)!=t||(n.tier||0)>g.tool||plotAt(o.x,o.y)!=p)continue;const[x,y]=mitt(o),l=hypot(x-t.x,y-t.y);if(l<b){b=l;t.mal=o}}if(t.mal)hugger.set(t.mal,t)}
  if(!t.mal){if(t.bar.length)t.hem=1;else ga(hx+R(-1,1),hy+TS*.8,10);return}
  const[x,y]=mitt(t.mal);if(!ga(x,y+5,11)||t.cd>0)return;
  t.cd=TRALSLAG;const o=t.mal,n=NODE[o.t];o.hp-=[1,2,3][g.tool];o.sh=.18;bits(x,y-4,COL[o.t]);ton(o.t=='bjork'||o.t=='tall'?190:320,.05,.06,'square',110);
  if(o.hp<=0){rem(over,o);t.mal=null;const bod={ved:finns('vedbod',p),granit:finns('stenbod',p)};bod.malm=bod.kol=bod.granit;
    for(const k in n.d){const c=RI(...n.d[k])+(bod[k]&&!(o.t=='jarn'&&k=='granit')?1:0);for(let i=0;i<c;i++)dropIt(k,x,y)}bits(x,y-6,COL[o.t],12)}
}

/* yxbilden syns en kort stund efter varje hugg. Det trälen bär ligger på axeln */
function ritaTral(t){shad(t.x,t.y+1,6);const hugg=t.mal&&t.cd>TRALSLAG-.28;sp(S.tral[hugg?2:floor(t.b*6)%2],t.x,t.y+2,t.f);if(t.bar.length)sp(I[t.bar[t.bar.length-1]],t.x+(t.f?5:-5),t.y-13)}

/* Utkikstornet: ikoner för malm, bärnsten och kistor ovanpå dimman på öarna runt tornet */
function ritaUtkik(){
  if(M!=over)return;const torn=[...over.obj.values()].filter(o=>o.t=='utkikstorn'&&!o.ref).map(o=>plotAt(o.x,o.y));if(!torn.length)return;
  const syns=p=>p&&p.fog>0&&!owned(p)&&torn.some(q=>max(abs(q.x-p.x),abs(q.y-p.y))<=UTKIK),hopp=round(sin(time*3)*1.5);
  for(const o of over.obj.values()){if(o.ref)continue;const bild=o.t=='jarn'?I.malm:o.t=='barn'?I.barnsten:o.t=='kista'&&!o.open?I.kista||S.kista[0]:null;if(!bild||!syns(plotAt(o.x,o.y)))continue;
    const[x,y]=mitt(o);sp(bild,x,y+hopp)}
}
