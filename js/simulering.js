/* ========== SIMULERING ========== */
let dirty=1,shake=0,saveT=0;const cam={x:0,y:0},view={x:0,y:0};
/* varje ny dag blir nattens fiender 1 % fler, snabbare att dyka upp och tåligare (dag 1 = 1) */
const svar=()=>1+.01*((g.dag||1)-1);
/* fiendernas hälsa: 1 % mer per dag, och efter att fyren tänts 10 % mer för varje ny dag därefter */
const hpSvar=()=>{const d=g.dag||1,w=g.fl.winDag;return w?1+.01*(w-1)+.1*max(0,d-w):svar()};
/* nätterna blir hårdare när du äger mer: 12 % mer hälsa för varje ö efter den fjärde. Från åtta öar jagar
   vargarna oftare och biter hårdare. Bytet växer med fiendens hälsa, upp till fyra gånger (William, 2026-12-29) */
const oSvar=()=>1+.12*max(0,g.own.length-4),jakt=()=>g.own.length>=8,byte=e=>cl((e.mx||0)/FOE[e.t].hp,1,4);
/* en ny dag: dagräknaren, ränta och handelsflotta. Används både när natten går av sig själv och när man sover.
   Ger texterna som ska visas */
function nyDag(){hemDag(g.dag||1);vackDag();danDag();g.dag=(g.dag||1)+1;dirty=1;const t=[tr('dayN',g.dag)],n=min(V('ranta',[40,60,80]),floor(g.c*V('ranta',[.05,.07,.09])));if(n){g.c+=n;t.push(tr('interest',n))}
  if(has('handelsflotta')){const s=10*g.own.length*(harKombo('tvillingskepp')?2:1);g.c+=s;t.push(tr('ship',s));tune([392,523,659,784])}return t}
const night=()=>{const d=g.day;return cl(min((d-.62)/.1,(1-d)/.08),0,1)};
function step(dt){
  time+=dt;g.t+=dt;if(M==over&&g.en<100&&(P.vila=(P.vila||0)+dt)>.5){P.vila=0;for(const l of over.obj.values())if(l.t=='langhus'&&!l.ref&&hypot((l.x+1)*TS-P.x,(l.y+1)*TS-P.y)<70){g.en=min(100,g.en+3);dirty=1;break}}g.day+=dt/240;if(g.day>=1){g.day-=1;msg(nyDag().at(-1))}shake=max(0,shake-dt);
  let ix=(keys.d||keys.ArrowRight?1:0)-(keys.a||keys.ArrowLeft?1:0)+joy[0],iy=(keys.s||keys.ArrowDown?1:0)-(keys.w||keys.ArrowUp?1:0)+joy[1];const il=hypot(ix,iy);if(il>1){ix/=il;iy/=il}
  const sp=78*(paVag()?1.3:1)*(V('simmare',[1.25,1.35,1.45],1))*(1+utr('fart'))*(P.sw>0&&!has('lattfot')?.55:1);P.kx=(P.kx||0)*.86;P.ky=(P.ky||0)*.86;const vx=ix*sp+P.kx,vy=iy*sp+P.ky,nx=P.x+vx*dt,ny=P.y+vy*dt;if(!blocked(nx,P.y))P.x=nx;else if(blocked(P.x,P.y)&&!blocked(P.x,P.y+9))P.y+=1;if(!blocked(P.x,ny))P.y=ny;
  if(il>.1){if(P.sw<=0)face(ix,iy);P.an+=dt*9}else P.an=0;P.inv-=dt;
  /* tajmningshugg: ett nytt tryck mitt i ett slag är en miss, och trycket förbrukas samma tick */if(P.tryck&&P.sw>0)P.serie=0;if((mouse.down||keys[' ']||bs)&&!build)swing();P.tryck=0;if(P.fon>0)P.fon-=dt;if(P.flyt>0)P.flyt-=dt;if(P.rytm&&(P.rytmT-=dt)<0)P.rytm=P.full=0;blixtar=blixtar.filter(b=>(b.t-=dt)>0);ringar=ringar.filter(b=>(b.t+=dt)<.45);if(P.sw>0){P.sw-=dt;if(P.hitT>0&&(P.hitT-=dt)<=0)strike();if(P.sw<=0&&NODE[P.tg?.t])P.fon=.25}
  /* öar växer */
  for(const p of plots)if(p){if(p.fade){p.fog=max(0,p.fog-dt*.7);if(!p.fog)p.fade=0}if(owned(p)&&(p.tm-=dt*(p.lit?1.8:1)*(has('jarl')?1.5:1))<0){p.tm=R(5,8);spawn(p,finns('runverk',p)?.lv||1);p.lit=[...over.obj.values()].some(o=>o.t=='lykta'&&plotAt(o.x,o.y)==p)}}
  for(const o of over.obj.values())if(!o.ref){if(o.sh>0)o.sh-=dt;if(o.q?.length){o.tm=(o.tm||0)+dt*NFART[(o.lv||1)-1]*(V('flink',[2,2.5,3],1))*(harKombo('volund')?4:1)*vackVerk();let r=REC[o.t][o.q[0]];if(random()<dt*5)fx.push({x:(o.x+(o.t=='assja'?1.45:1.3))*TS,y:(o.y)*TS,vx:R(-4,4),vy:-18,c:'#e8eeee',t:.9,s:2,g:0});if(o.tm>=r.s){o.tm=0;o.q.shift();o.qf?.shift();const klara=[r];if(has('eldglod')&&o.q.length&&random()<.15){klara.push(...o.q.splice(0).map(i=>REC[o.t][i]));o.qf=[];msg(tr('allDone'));tune([523,784,1047])}for(r of klara)stad(o);for(r of klara)for(let i=has('mastarverk')&&(g.st.verk=(g.st.verk||0)+1)%5==0?3:has('dubbel')&&random()<.3?2:1;i--;){const d={k:r.o,x:(o.x+1)*TS,y:(o.y+2.3)*TS,vx:R(-20,20),vy:R(4,18),z:6,vz:60,t:0,m:over};if(M==over)drops.push(d);else gain(r.o,1)}g.st['gjort_'+r.o]=1;if(M==over)ton(660,.1,.06,'triangle',990);dirty=1}}
    if(o.t=='odl'&&o.gr<2){o.tm+=dt;if(o.tm>22){o.tm=0;o.gr++}}if(o.t=='nat'&&o.n<4){o.tm+=dt;if(o.tm>18){o.tm=0;o.n++}}}
  if(M==cave)for(const o of cave.obj.values())if(o.sh>0)o.sh-=dt;
  /* saker på marken */
  /* Saker dras inte längre till spelaren. Det som ligger inom räckhåll plockas upp (Långa armar ger längre räckhåll). Järnträlarna bär hem resten.
     Fyrlinsen flyger ändå till spelaren, så att den inte blir kvar i grottan. */
  const mag=V('magnet',[34,44,54],14);drops=drops.filter(d=>{d.t+=dt;d.z+=d.vz*dt;d.vz-=260*dt;if(d.z<0){d.z=0;d.vz=d.vz<-40?-d.vz*.4:0}d.vx*=.94;d.vy*=.94;const dx=P.x-d.x,dy=P.y-4-d.y,l=hypot(dx,dy)||1;if(d.t>.45&&(l<mag||d.k=='lins')){const s=d.k=='lins'?170:260;d.x+=dx/l*s*dt;d.y+=dy/l*s*dt}else{d.x+=d.vx*dt;d.y+=d.vy*dt}
    if(d.t>.4&&l<9){if(has('ekorre'))xp(V('ekorre',[1,2,3]));if(d.k=='skarv'){g.c++;ton(1100,.06,.06,'triangle',1500)}else{let n=1;if(has('tvilling')&&d.k!='lins'&&random()<.2){n=2;pop(P.x,P.y-34,tr('doubled'),'#ffc04a');ton(1200,.12,.08,'triangle',1800)}gain(d.k,n);ton(700+random()*120,.05,.05,'triangle',1000)}const q=fl.find(f=>f.k==d.k&&f.t<.6);if(q){q.n++;q.t=min(q.t,.2);q.s='+'+q.n+' '+(q.k=='skarv'?tr('coins',q.n):q.nm)}else{const nm=d.k=='skarv'?tr('coins',1):NAME[d.k].toLowerCase();fl.push({x:P.x,y:P.y-24-fl.filter(f=>f.k&&f.t<.5).length*7,s:'+1 '+nm,nm,k:d.k,n:1,c:d.k=='skarv'?'#ffe36b':'#fff',t:0})}dirty=1;return false}return true});
  fx=fx.filter(f=>{f.t-=dt;f.x+=f.vx*dt;f.y+=f.vy*dt;f.vy+=(f.g??220)*dt;return f.t>0});fl=fl.filter(f=>(f.t+=dt)<1.3);
  foes(dt);kombon(dt);djur(dt);byggnader(dt);leaveCheck();krabbTick(dt);sylttopp(dt);vargar(dt);hemTick();vackTick(dt);danTick(dt);
  if(!g.fl.dimvarn&&M==over&&night()>.3){g.fl.dimvarn=1;msg(tr("fogWarn"))}
  if(!g.fl.vsteg&&M==over&&plotAt(floor(P.x/TS),floor(P.y/TS))?.k=='v'){g.fl.vsteg=1;tanke(['varTanke'])}
  /* tänds fyren innan alla mål är klara hoppar målrutan till det sista */
  if(g.fl.win&&g.q<QU.length-1){g.q=QU.length-1;dirty=1}
  const q=QU[g.q];if(q[1]()){g.c+=q[2];g.q++;if(q[2]){msg(tr('goalDone',q[2]));tune([659,784,988])}dirty=1}
  if((saveT+=dt)>12){saveT=0;save()}
}
function foes(dt){
  /* på Varärjag ligger dimman tätast: där kommer många fler dimlingar, och efter att fyren tänts kommer de bara dit */
  const n=night(),vj=M==over&&plotAt(floor(P.x/TS),floor(P.y/TS))?.k=='v';if(M==over&&(!g.fl.win||vj)&&n>.6&&over.en.filter(e=>e.t=='dimling').length<round(min(5,1+floor(g.own.length/2))*(vj?2.5:1)*svar())&&random()<dt*.22*(vj?3:1)*svar()&&g.lv>1){const a=R(0,6.3),x=P.x+cos(a)*150,y=P.y+sin(a)*120;foe(over,'dimling',x,y)}
  if(M==over&&random()<dt*.02){const p=plots.find(p=>p&&owned(p)&&p.k==pick(['b','d']));if(p&&over.en.filter(e=>e.t=='krabba').length<4)foe(over,'krabba',...inP(p,RI(5,10)+.5,RI(5,9)+.5).map(v=>v*TS))}
  const lam=M==over?[...over.obj.values()].filter(o=>o.t=='lykta'):[];
  for(const e of[...M.en]){const f=FOE[e.t];e.hit-=dt;e.cd-=dt;e.b+=dt;const dx=P.x-e.x,dy=P.y-e.y,l=hypot(dx,dy)||1;let vx=0,vy=0;
    if(e.t=='krabba'){if(l<66){vx=dx/l*f.sp*1.25;vy=dy/l*f.sp*1.25}else{if(e.cd<0){e.cd=R(1,2.6);e.a=R(0,6.3);e.go=random()<.6}if(e.go){vx=cos(e.a)*f.sp;vy=sin(e.a)*f.sp*.4}}}
    if(e.t=='dimling'){const w=sin(e.b*2)*.5;vx=(dx/l-dy/l*w)*f.sp;vy=(dy/l+dx/l*w)*f.sp;for(const o of lam){const ax=e.x-(o.x+.5)*TS,ay=e.y-(o.y+.5)*TS,r=hypot(ax,ay);if(r<84){vx=ax/r*50;vy=ay/r*50}}if(n<.1){e.hp-=dt*4;if(e.hp<=0){M.en=M.en.filter(q=>q!=e);bits(e.x,e.y-8,'#e8f4f8',8);continue}}}
    if(e.t=='fladdra'){if(l<130){const s=sin(e.b*3);vx=dx/l*f.sp+cos(e.b*5)*30*s;vy=dy/l*f.sp+sin(e.b*4)*36}}
    if(e.t=='boss'&&e.still)continue;if(e.t=='boss'&&P.y<10*TS)[vx,vy]=krabbAI(e,dt,dx,dy,l);
    if(danar(e))[vx,vy]=danAI(e,dt,dx,dy,l);if(e.t=='troll')[vx,vy]=trollAI(e,dt,dx,dy,l);if(e.t=='spindel')[vx,vy]=spindelAI(e,dt,dx,dy,l);if(e.t=='tjader')[vx,vy]=tjaderAI(e,dt,dx,dy,l);if(e.t=='gtjader')[vx,vy]=gtjaderAI(e,dt,dx,dy,l);if(e.t=='dimvarg'){[vx,vy]=vargAI(e,dt,dx,dy,l,lam,n);if(vargBort(e)){M.en=M.en.filter(q=>q!=e);bits(e.x,e.y-6,'#e8f4f8',10);continue}}
    vx+=e.kx;vy+=e.ky;e.kx*=.87;e.ky*=.87;const bl=(x,y)=>{if(f.fly&&M==over)return false;if(e.t=='troll')return trollStopp(x,y);if(e.t=='spindel')return spindelStopp(x,y);if(e.t=='tjader'||e.t=='gtjader')return tjaderStopp(x,y);if(e.t=='boss')return krabbVagg(x,y);return blocked(x,y,5)};if(!bl(e.x+vx*dt,e.y))e.x+=vx*dt;else e.a+=2;if(!bl(e.x,e.y+vy*dt))e.y+=vy*dt;e.f=dx<0;
    if(e.t!='gtjader'&&hypot(dx,dy)<(e.t=='boss'?19:e.t=='troll'?16:e.t=='dimvarg'?12:danar(e)?13:10)&&!(danar(e)&&e.st!='l')&&!(e.t=='troll'&&e.st=='j')&&!(e.t=='boss'&&e.st=='d'))hurt(e.t=='dimvarg'&&e.st=='l'?(jakt()?3:2):e.t=='boss'&&e.st=='c'||danar(e)?2:1,e.x,e.y)}
  if(M==cave)cave.pr=cave.pr.filter(b=>{b.t-=dt;b.x+=b.vx*dt;b.y+=b.vy*dt;if(hypot(P.x-b.x,P.y-6-b.y)<8){hurt(1,b.x,b.y);return false}return b.t>0&&!!cave.tile[key(floor(b.x/TS),floor(b.y/TS),cave)]});
}
