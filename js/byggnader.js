/* ========== BYGGNADER SOM GÖR NÅGOT AV SIG SJÄLVA ==========
   Runverkstaden väcker järnträlar, bikupan gör honung, bastun läker och utkikstornet visar vad dimman döljer.
   Järnträlarna sparas inte. De vaknar på nytt vid sin runverkstad varje gång spelet startar.
   Trälarna arbetar TRALAKT sekunder och vilar sedan TRALVILA sekunder för att ladda batterierna.
   Klassen Runmästare (SK i data.js) gör dem snabbare, starkare och till sist outtröttliga.
   Bikupans honung sparas i o.h (0 till BIHONUNG).
   Trälarna lämnar det de bär i närmaste förrådshus med plats (på samma ö eller en ö bredvid), annars i runverkstaden.
   Det som ligger i ett förråd sparas i o.inv. När allt är fullt står trälarna vid verkstaden och väntar. */
const TRALFART=34,TRALBAR=6,TRALSLAG=1,TRALAKT=20,TRALVILA=5,BIHONUNG=3,BITID=40,BASTUTID=4,UTKIK=2; /* px/s, hur mycket en träl bär, sekunder mellan slagen, mest honung i en kupa, sekunder per honung, sekunder per hjärta i bastun, hur många öar bort tornet ser */
const tralar=new Map(),hugger=new WeakMap();let fulltSagt=-99;   /* hugger: vilken träl som har tagit ett träd eller en sten, så att två inte går till samma (sparas inte) */
const allaTralar=()=>[...tralar.values()].flat();
const mitt=o=>[(o.x+o.w/2)*TS,(o.y+o.w/2)*TS],kvar=o=>over.obj.get(key(o.x,o.y,over))==o;
/* förråd: förrådshuset och runverkstadens egen lilla plats */
const lagerMax=o=>o.t=='forrad'?FORRAD[(o.lv||1)-1]:VERKLAGER,lagerN=o=>Object.values(o.inv||{}).reduce((a,b)=>a+b,0),lagerPlats=o=>lagerMax(o)-lagerN(o);
/* Öarna hänger ihop med bryggor som spelaren bygger själv. En träl går bara på land och bryggor på öar som är dina.
   Går det inte rakt fram letar den upp en väg ruta för ruta (bredden först) och följer den. */
const gangbar=i=>i>=0&&i<WW*WH&&over.tile[i]>0&&owned(plots[pIdx(i%WW,floor(i/WW))]),ruta=(x,y)=>floor(y/TS)*WW+floor(x/TS),
  grannar=j=>{const x=j%WW;return[x>0?j-1:-1,x<WW-1?j+1:-1,j-WW,j+WW]};
/* vilka rutor som hänger ihop, räknas om när du köper en ö eller bygger en brygga */
let delNyckel='',delar=null;
function landDelar(){let n=0;for(const t of over.tile)if(t==2)n++;const k=g.own.length+':'+n;if(k==delNyckel)return delar;delNyckel=k;delar=new Int32Array(WW*WH).fill(-1);let c=0;
  for(let i=0;i<WW*WH;i++)if(delar[i]<0&&gangbar(i)){const ko=[i];delar[i]=c;while(ko.length)for(const q of grannar(ko.pop()))if(gangbar(q)&&delar[q]<0){delar[q]=c;ko.push(q)}c++}return delar}
const nasbar=(ax,ay,bx,by)=>{const d=landDelar(),a=d[ruta(ax,ay)];return a>=0&&a==d[ruta(bx,by)]};
/* går det att gå rakt fram utan att kliva i vattnet? */
const rakt=(ax,ay,bx,by)=>{const l=hypot(bx-ax,by-ay),n=ceil(l/6);for(let k=1;k<n;k++)if(!gangbar(ruta(ax+(bx-ax)*k/n,ay+(by-ay)*k/n)))return false;return true};
function tralStig(ax,ay,bx,by){const s=ruta(ax,ay),m=ruta(bx,by);if(!gangbar(m))return null;const fr=new Int32Array(WW*WH).fill(-1);fr[s]=s;const ko=[s];let h=0;
  while(h<ko.length){const j=ko[h++];if(j==m)break;for(const q of grannar(j))if(gangbar(q)&&fr[q]<0){fr[q]=j;ko.push(q)}}if(fr[m]<0)return null;
  const v=[];for(let j=m;j!=s;j=fr[j])v.push([(j%WW+.5)*TS,(floor(j/WW)+.5)*TS]);return v.reverse()}
function lagerFor(t,hem){const p=plotAt(hem.x,hem.y);let b=null,bl=1e9;
  for(const o of over.obj.values()){if(o.ref||o.t!='forrad'||lagerPlats(o)<=0)continue;const q=plotAt(o.x,o.y);if(!q||!p||max(abs(q.x-p.x),abs(q.y-p.y))>1||q!=p&&!nasbar(...mitt(hem),...mitt(o)))continue;const[x,y]=mitt(o),l=hypot(x-t.x,y-t.y);if(l<bl){bl=l;b=o}}
  return b||(lagerPlats(hem)>0?hem:null)}
/* trälarnas värden med Runmästarens kunskaper och små noder */
const tralFart=()=>TRALFART*(1+V('oljad',[.15,.25,.35])+yBonus('tfart')),tralBar=()=>V('barkorg',[8,10,12],TRALBAR)*(has('runsand')?2:1),
  tralAkt=()=>V('storbatteri',[25,30,35],TRALAKT)+yBonus('tbat'),tralVila=()=>TRALVILA*(has('snabbladd')?.5:1),
  tralSlag=()=>[1,2,3][g.tool]+V('starka',[1,2,3])+yBonus('tslag'),tralFiende=e=>!['boss','troll'].includes(e.t)&&e.hp>0;

function byggnader(dt){
  if(M!=over)return;
  /* rätt antal trälar för varje runverkstad: en per nivå */
  const verk=[...over.obj.values()].filter(o=>o.t=='runverk'&&!o.ref);
  for(const o of tralar.keys())if(!verk.includes(o))tralar.delete(o);
  for(const o of verk){const l=tralar.get(o)||[];const[x,y]=mitt(o);while(l.length<(o.lv||1)+(has('extratral')?1:0))l.push({x:x+R(-8,8),y:y+TS,b:0,bar:[],cd:0,f:0,akt:tralAkt(),vila:0});tralar.set(o,l);for(const t of l)tral(t,o,dt)}
  /* bikupor fylls med honung, bastun läker den som står nära */
  for(const o of over.obj.values()){if(o.ref)continue;
    if(o.t=='bikupa'&&(o.h||0)<BIHONUNG&&(o.tm=(o.tm||0)+dt)>BITID){o.tm=0;o.h=(o.h||0)+1}
    if(o.t=='bastu'){if(random()<dt*3)fx.push({x:(o.x+1.45)*TS,y:o.y*TS+3,vx:R(-3,3),vy:-14,c:'#e8eeee',t:1.1,s:2,g:0});
      const[x,y]=mitt(o);if(hypot(x-P.x,y-P.y)<56&&g.hp<maxHp()){if((P.bastu=(P.bastu||0)+dt)>BASTUTID){P.bastu=0;g.hp++;pop(P.x,P.y-30,tr('heal'),'#ff9aa8');ton(660,.15,.08,'sine',880);dirty=1}}}}
}

/* En järnträl: bär hem när den är full, plockar upp det som ligger på ön, annars hugger den närmaste träd eller sten */
function tral(t,hem,dt){
  const p=plotAt(hem.x,hem.y),[hx,hy]=mitt(hem);t.cd-=dt;
  /* vila: står still och laddar batterierna. Evig gnista tar bort vilan */
  if(t.vila>0){if(has('evig'))t.vila=0;else{t.vila-=dt;if(t.vila<=0){t.akt=tralAkt();ton(880,.08,.05,'triangle',1320)}return}}
  if(!has('evig')&&(t.akt-=dt)<=0){t.vila=tralVila();ton(300,.2,.05,'sine',150);return}
  /* rakt fram om det går, annars längs en stig över land och bryggor. Finns ingen väg står trälen still */
  const ga=(x,y,nara)=>{let mx=x,my=y,stig=0;
    if(!rakt(t.x,t.y,x,y)){const m=ruta(x,y);if(t.stigMal!=m||!t.stig){if((t.stigT=(t.stigT||0)-dt)>0)return false;t.stigT=.5;t.stigMal=m;t.stig=tralStig(t.x,t.y,x,y)}
      if(!t.stig)return false;while(t.stig.length&&hypot(t.stig[0][0]-t.x,t.stig[0][1]-t.y)<2)t.stig.shift();if(t.stig.length){[mx,my]=t.stig[0];stig=1}}else t.stig=null;
    const dx=mx-t.x,dy=my-t.y,l=hypot(dx,dy);if(!stig&&l<=nara)return true;if(l<.01)return false;const s=min(l,tralFart()*dt);t.x+=dx/l*s;t.y+=dy/l*s;t.f=dx<0;t.b+=dt;return false};
  /* ingen sak att plocka och inget att hugga: gå hem med det den bär */
  /* Järnvakten: slå fiender som kommer nära */
  if(has('tralvakt')){const e=over.en.find(e=>tralFiende(e)&&hypot(e.x-t.x,e.y-t.y)<70);if(e){if(ga(e.x,e.y,12)&&t.cd<=0){t.cd=.8;t.hugg=time;skada(e,2+tralSlag(),t.x,t.y)}return}}
  /* full korg: bär till förrådet. Finns ingen plats någonstans står trälen vid verkstaden och väntar */
  if(t.bar.length>=tralBar()||t.hem){t.hem=1;if(!t.bar.length){t.hem=0;t.vantar=0;return}
    if(t.lager&&(!kvar(t.lager)||lagerPlats(t.lager)<=0))t.lager=null;
    if(!t.lager&&(!t.inget||(t.sok=(t.sok||0)-dt)<=0)){t.sok=.5;t.lager=lagerFor(t,hem);t.inget=!t.lager}
    if(!t.lager){if(!t.vantar&&time-fulltSagt>30){fulltSagt=time;msg(tr('lagerFullt'))}t.vantar=1;ga(hx,hy+TS*.8,10);return}
    t.vantar=0;const o=t.lager,[lx,ly]=mitt(o);
    if(ga(lx,ly+TS*.6,6)){const inv=o.inv||(o.inv={});let n=0;while(t.bar.length&&lagerPlats(o)>0){const k=t.bar.shift();inv[k]=(inv[k]||0)+1;n++}
      if(n){if(has('gnistor'))xp(n*V('gnistor',[1,2,3]));pop(lx,ly-TS,tr('tralHem',n),'#bff4ff');ton(520,.1,.08,'triangle',780);dirty=1}
      t.lager=null;if(!t.bar.length){t.hem=0;t.mal=null;t.sak=null}}
    return}
  /* plocka upp det som har legat en stund på ön */
  if(!t.sak||!drops.includes(t.sak)){t.sak=null;let b=1e9;for(const d of drops)if(d.t>1.5&&!d.tral&&d.m==over&&plotAt(floor(d.x/TS),floor(d.y/TS))==p){const l=hypot(d.x-t.x,d.y-t.y);if(l<b){b=l;t.sak=d}}if(t.sak)t.sak.tral=t}
  if(t.sak){if(ga(t.sak.x,t.sak.y,4)){const k=t.sak.k;drops=drops.filter(d=>d!=t.sak);t.sak=null;
    t.bar.push(k)}return}
  /* hugg närmaste träd eller sten som går att rå på */
  if(!t.mal||!over.obj.has(key(t.mal.x,t.mal.y,over))||over.obj.get(key(t.mal.x,t.mal.y,over))!=t.mal){t.mal=null;let b=1e9;for(const o of over.obj.values()){const n=NODE[o.t];if(o.ref||!n||o.secret||hugger.has(o)&&hugger.get(o)!=t||(n.tier||0)>g.tool&&!has('bergtral')||plotAt(o.x,o.y)!=p)continue;const[x,y]=mitt(o),l=hypot(x-t.x,y-t.y);if(l<b){b=l;t.mal=o}}if(t.mal)hugger.set(t.mal,t)}
  if(!t.mal){if(t.bar.length)t.hem=1;else ga(hx+R(-1,1),hy+TS*.8,10);return}
  const[x,y]=mitt(t.mal);if(!ga(x,y+5,11)||t.cd>0)return;
  t.cd=TRALSLAG;t.hugg=time;const o=t.mal,n=NODE[o.t];o.hp-=tralSlag();o.sh=.18;bits(x,y-4,COL[o.t]);ton(o.t=='bjork'||o.t=='tall'?190:320,.05,.06,'square',110);
  if(o.hp<=0){rem(over,o);t.mal=null;const bod={ved:finns('vedbod',p),granit:finns('stenbod',p)};bod.malm=bod.kol=bod.granit;
    const dubbelt=random()<V('trallycka',[.1,.2,.3]);if(dubbelt)pop(x,y-18,'×2','#6fe0ff');
    for(const k in n.d){const c=(RI(...n.d[k])+(bod[k]&&!(o.t=='jarn'&&k=='granit')?1:0)+vackGer(p,k))*(dubbelt?2:1);for(let i=0;i<c;i++)dropIt(k,x,y)}bits(x,y-6,COL[o.t],12)}
}

/* yxbilden syns en kort stund efter varje hugg. Det trälen bär ligger på axeln, eller i kärran med Runkärra */
/* En vilande träl står still med ett batteri över huvudet som fylls på. En träl som väntar på plats i förrådet har ett rött utropstecken */
function ritaTral(t){const k=t.bar[t.bar.length-1],karra=has('runsand');
  if(karra){const wx=t.x+(t.f?11:-11),x=round(wx-view.x),y=round(t.y-view.y),r=floor(t.b*8)%2;shad(wx,t.y+1,6);X.fillStyle='#5a3526';X.fillRect(t.f?x-9:x+5,y-5,5,1);
    X.fillStyle=INK;X.fillRect(x-6,y-9,12,7);X.fillStyle='#8f5a36';X.fillRect(x-5,y-8,10,5);X.fillStyle='#a86d40';X.fillRect(x-5,y-8,10,1);X.fillStyle='#6fe0ff';X.fillRect(x-1,y-6,2,1);
    for(const hx of[x-4,x+2]){X.fillStyle=INK;X.fillRect(hx-1,y-3,4,4);X.fillStyle='#6b6570';X.fillRect(hx+r,y-2,1,1);X.fillRect(hx+1-r,y-1,1,1)}if(k)sp(I[k],wx,t.y-6)}
  shad(t.x,t.y+1,6);const hugg=time-(t.hugg??-9)<.28;sp(S.tral[t.vila>0?0:hugg?2:floor(t.b*6)%2],t.x,t.y+2,t.f,0,t.vila>0?.8:1);if(k&&!karra)sp(I[k],t.x+(t.f?5:-5),t.y-13);
  if(t.vantar&&floor(time*2)%2){const x=round(t.x-view.x),y=round(t.y-view.y)-31;X.fillStyle=INK;X.fillRect(x-2,y-1,5,10);X.fillStyle='#ff6b5a';X.fillRect(x-1,y,3,5);X.fillRect(x-1,y+6,3,2)}
  if(t.vila>0){const x=round(t.x-view.x)-6,y=round(t.y-view.y)-30,f=1-t.vila/tralVila();X.fillStyle=INK;X.fillRect(x-1,y-1,14,6);X.fillRect(x+13,y+1,2,2);X.fillStyle='#173f4a';X.fillRect(x,y,12,4);X.fillStyle=floor(time*4)%2?'#6fe0ff':'#bff4ff';X.fillRect(x,y,max(1,round(12*f)),4)}}

/* Utkikstornet: ikoner för malm, bärnsten och kistor ovanpå dimman på öarna runt tornet */
function ritaUtkik(){
  if(M!=over)return;const torn=[...over.obj.values()].filter(o=>o.t=='utkikstorn'&&!o.ref).map(o=>plotAt(o.x,o.y));if(!torn.length)return;
  const syns=p=>p&&p.fog>0&&!owned(p)&&torn.some(q=>max(abs(q.x-p.x),abs(q.y-p.y))<=UTKIK),hopp=round(sin(time*3)*1.5);
  for(const o of over.obj.values()){if(o.ref)continue;const bild=o.t=='jarn'?I.malm:o.t=='barn'?I.barnsten:o.t=='kista'&&!o.open?I.kista||S.kista[0]:null;if(!bild||!syns(plotAt(o.x,o.y)))continue;
    const[x,y]=mitt(o);sp(bild,x,y+hopp)}
}
