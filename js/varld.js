/* ========== VÄRLD ========== */
/* OS är öarnas storlek. 1 = de första små öarna, 2 = dubbelt så breda och höga.
   Allt som står på en ö (grotta, fyr, runor, skyltar) räknas om efter OS. */
const OS=2,PW=16*OS,PH=14*OS,CW=5,WW=PW*CW,WH=PH*5,MX=PW/2,MY=PH/2;
/* En plats på ö p, angiven som på en ö med OS=1 (mitten är 8,7). Ger rutor. */
const inP=(p,dx,dy)=>[p.x*PW+MX+(dx-8)*OS,p.y*PH+MY+(dy-7)*OS];
const plots=[...ISL].map((k,i)=>k=='.'?null:{i,k,x:i%5,y:floor(i/5),...DEF[k],fog:1});
const pIdx=(tx,ty)=>tx<0||ty<0||tx>=WW||ty>=WH?-1:floor(ty/PH)*5+floor(tx/PW),plotAt=(tx,ty)=>plots[pIdx(tx,ty)]||null;
const land=new Uint8Array(WW*WH);
/* Hemskär: stugan (3×3 rutor), brunnen och stigen från stugans dörr till startplatsen */
const STUGPLATS=inP(plots[12],11,4).map(round),BRUNNPLATS=inP(plots[12],10,6.5).map(round);
for(const p of plots)if(p){const cx=p.x*PW+(PW-1)/2,cy=p.y*PH+(PH-1)/2,s=p.i*1.7;for(let y=1;y<PH-1;y++)for(let x=1;x<PW-1;x++){const dx=p.x*PW+x-cx,dy=p.y*PH+y-cy,a=atan2(dy,dx),n=1+.13*sin(a*3+s)+.1*sin(a*5+s*2.3);if((dx/(6.1*OS*n))**2+(dy/(4.9*OS*n))**2<1)land[(p.y*PH+y)*WW+p.x*PW+x]=1}}
/* Bryggan där långskeppet lägger till: söder om startplatsen, en bit väster om bron så att de inte möts.
   Stigen går ner dit, och bryggan är tre plankrutor (2) ut i vattnet. Den finns i alla sparningar. */
const KAJ=(()=>{const[px,py]=inP(plots[12],8,7).map(floor),x=px-5;let y=py;while(land[(y+1)*WW+x]==1)y++;return{x,y,hem:[px,py]}})();
for(let k=1;k<=3;k++)land[(KAJ.y+k)*WW+KAJ.x]=2;
const STIG=(()=>{const[sx,sy]=STUGPLATS,[px,py]=inP(plots[12],8,7).map(floor),s=new Set(),ad=(x,y)=>s.add(y*WW+x);let x=sx+1,y=sy+3;ad(x,y);y++;ad(x,y);while(x!=px){x+=sign(px-x);ad(x,y)}while(y!=py){y+=sign(py-y);ad(x,y)}{const[px,py]=KAJ.hem;let x=px,y=py;while(x!=KAJ.x){x+=sign(KAJ.x-x);ad(x,y)}while(y<KAJ.y){y++;ad(x,y)}}return s})();
const over={w:WW,h:WH,tile:land.slice(),obj:new Map(),en:[],id:'over'};
let terrain;{
  terrain=document.createElement('canvas');terrain.width=WW*TS;terrain.height=WH*TS;const G=terrain.getContext('2d'),W=WW*TS,Hh=WH*TS,im=G.createImageData(W,Hh),D=im.data,m=new Uint8Array(W*Hh);
  const L=(x,y)=>x<0||y<0||x>=WW||y>=WH?0:land[y*WW+x]==1?1:0,rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
  for(const p of plots)if(p)p.rgb=p.g.map(rgb);
  for(let y=0;y<Hh;y++)for(let x=0;x<W;x++){const fx=x/TS-.5,fy=y/TS-.5,ix=floor(fx),iy=floor(fy),u=fx-ix,v=fy-iy;const a=(L(ix,iy)*(1-u)+L(ix+1,iy)*u)*(1-v)+(L(ix,iy+1)*(1-u)+L(ix+1,iy+1)*u)*v;m[y*W+x]=a+.07*sin(x*.31+y*.17)+.05*sin(y*.43-x*.11)>.4?1:0}
  const set=(i,c,a=255)=>{D[i*4]=c[0];D[i*4+1]=c[1];D[i*4+2]=c[2];D[i*4+3]=a};const R1=rgb('#b08e8c'),R2=rgb('#8d6f78'),R3=rgb('#6a5566');
  const sm=(x,y)=>{const a=floor(x),b=floor(y),u=x-a,v=y-b;return(hash(a,b)*(1-u)+hash(a+1,b)*u)*(1-v)+(hash(a,b+1)*(1-u)+hash(a+1,b+1)*u)*v};
  for(let y=0;y<Hh;y++)for(let x=0;x<W;x++){const i=y*W+x;if(m[i]){const p=plotAt(floor(x/TS),floor(y/TS));if(!p)continue;const n=sm(x/19,y/15),e=!m[i-W]||!m[i-1]||!m[i+1],h=hash(x,y);set(i,e?p.rgb[1]:n>.62?p.rgb[1]:n<.3?p.rgb[2]:p.rgb[0]);if(h>.992&&!e)set(i,p.rgb[h>.996?1:2])}
   else{let k=0;for(let j=1;j<=9;j++)if(y>=j&&m[i-W*j]){k=j;break}if(k&&k<8){const c=hash(floor(x/5),floor(y/6));set(i,k==1?R3:k<5?(c>.5?R1:R2):R2);if(k>6)set(i,R3)}else if(k)set(i,[220,244,240],200);
     else if(m[i+1]||m[i-1]||m[min(i+W,W*Hh-1)])set(i,[220,244,240],150)}}
  for(const p of plots)if(p)for(let n=0;n<34*OS*OS;n++){const x=floor((p.x+hash(n,p.i))*W/5),y=floor((p.y+hash(p.i+9,n))*Hh/5),i=y*W+x;if(x<4||!m[i]||!m[i+3]||!m[i+W*3])continue;const q=p.k;
    if('tHavs'.includes(q)){set(i,p.rgb[2]);set(i-W,p.rgb[2]);set(i+2,p.rgb[2]);set(i+1-W*2,p.rgb[1]);if(n%5==0)for(const o of[-W*2,-W*2+2,-W*3+1])set(i+o,[250,246,230])}
    else if('lk'.includes(q)){for(const o of[0,2,-W+1,-W*2,-W*2+3,-W+3])set(i+o,o%2?[176,92,156]:[203,124,180])}
    else if('brz'.includes(q)){if(n%3==0)for(const o of[0,1,2,-W,-W+1,-W+2,-W*2+1])set(i+o,[250,232,214])}else for(const o of[0,1,W+1,W+2])set(i+o,p.rgb[2])}
  G.putImageData(im,0,0);
  /* stigen på Hemskär: grus med lite småsten, kanterna lite ojämna */
  for(const i of STIG){const tx=i%WW,ty=floor(i/WW),X=tx*TS,Y=ty*TS,n=(dx,dy)=>STIG.has(i+dy*WW+dx);
    for(let y=0;y<TS;y++)for(let x=0;x<TS;x++){const e=min(n(-1,0)?9:x,n(1,0)?9:TS-1-x,n(0,-1)?9:y,n(0,1)?9:TS-1-y);if(e<2+hash(X+x,Y+y)*2)continue;const h=hash(X+x+7,Y+y+3);G.fillStyle=h>.93?'#e6d2a6':h<.08?'#a8895a':'#cdb07c';G.fillRect(X+x,Y+y,1,1)}}
}
/* grottan */
const CV={w:21,h:29};const cave={...CV,id:'cave',tile:new Uint8Array(CV.w*CV.h),obj:new Map(),en:[],pr:[]};
let caveImg;{const a=(x0,y0,x1,y1)=>{for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)cave.tile[y*CV.w+x]=1};a(2,2,18,9);a(10,10,10,10);a(4,11,16,17);a(10,18,10,18);a(2,19,18,25);a(10,26,10,27);for(const[x,y]of[[2,2],[18,2],[2,9],[18,9],[2,19],[18,19],[2,25],[18,25],[6,22],[14,22],[4,11],[16,11]])cave.tile[y*CV.w+x]=0;
  caveImg=document.createElement('canvas');caveImg.width=CV.w*TS;caveImg.height=CV.h*TS;const G=caveImg.getContext('2d'),r=(x,y,w,h,c)=>{G.fillStyle=c;G.fillRect(x,y,w,h)};r(0,0,999,999,'#2a2036');
  for(let y=0;y<CV.h;y++)for(let x=0;x<CV.w;x++){const X=x*TS,Y=y*TS,t=cave.tile[y*CV.w+x];if(t){r(X,Y,16,16,(x+y)%2?'#6c6380':'#665d7a');if(hash(x,y)>.6)r(X+hash(y,x)*12,Y+9,3,2,'#564d6a');if(hash(x+5,y)>.8)r(X+4,Y+4,2,1,'#8a80a0')}
    else if(y+1<CV.h&&cave.tile[(y+1)*CV.w+x]){r(X,Y,16,16,'#8d7a94');r(X,Y,16,4,'#4a3c5a');r(X,Y+9,16,1,'#6f5f7a');r(X+(y%2?5:10),Y+4,1,5,'#6f5f7a');r(X+3,Y+10,1,6,'#6f5f7a');r(X,Y+15,16,1,'#463a55')}else r(X,Y,16,16,hash(x,y)>.8?'#33283f':'#2a2036')}}

let g,M=over,P,drops=[],fx=[],fl=[],started=false,build=null,panel=null,time=0;
const key=(x,y,m=M)=>y*m.w+x;
const put=(m,x,y,o,w=1)=>{o.x=x;o.y=y;o.w=w;m.obj.set(key(x,y,m),o);for(let j=0;j<w;j++)for(let i=0;i<w;i++)if(i||j)m.obj.set(key(x+i,y+j,m),{ref:o});return o};
const at=(x,y,m=M)=>{const o=m.obj.get(key(x,y,m));return o?.ref||o};
const rem=(m,o)=>{for(let j=0;j<o.w;j++)for(let i=0;i<o.w;i++)m.obj.delete(key(o.x+i,o.y+j,m))};
const owned=p=>p&&g.own.includes(p.i),SOLID=o=>o&&(NODE[o.t]?NODE[o.t].s:!['odl','brygga','ut','klor','vag','hemg'].includes(o.t)&&!(o.t=='grind'&&o.open));
function solid(tx,ty){if(tx<0||ty<0||tx>=M.w||ty>=M.h||!M.tile[key(tx,ty)])return true;if(M==over&&!owned(plotAt(tx,ty)))return true;return SOLID(at(tx,ty))}
const blocked=(x,y,r=4)=>solid(floor((x-r)/TS),floor((y-3)/TS))||solid(floor((x+r)/TS),floor((y-3)/TS))||solid(floor((x-r)/TS),floor((y+1)/TS))||solid(floor((x+r)/TS),floor((y+1)/TS));
/* rk: hur många steg spelaren har i en kunskap (0 = inte tagen). V: värdet för det steget, eller b om kunskapen saknas */
const has=s=>g.sk.includes(s),rk=id=>has(id)?min(3,g.rk?.[id]||1):0,V=(id,a,b=0)=>rk(id)?a[rk(id)-1]:b,count=k=>g.inv[k]||0,can=c=>Object.keys(c).every(k=>count(k)>=c[k]),pay=c=>{for(const k in c)g.inv[k]-=c[k]};
/* passiva kunskaper som används på flera ställen */
/* slagets kraft: hackan, Mästersmed, Runsmed (en per sak man har på sig) och Guldfeber. Bärsärkargång dubblar */
const raseri=()=>has('bersark')&&time-(P.rus??-99)<6,kraft=()=>([1,2,4][g.tool]+(has('mastare')?1:0)+(vack('g')>=3?2:0)+(has('runsmed')?Object.values(g.eq||{}).filter(Boolean).length:0)+(has('guldfeber')?min(5,floor(g.c/100)):0))*(raseri()?2:1),matork=k=>round(FOOD[k][0]*(V('matglad',[1.5,1.75,2],1))*(1+utr('mat')));
/* utrustning: summan av bonusen b över allt vikingen har på sig. vkraft = skada mot fiender, med vapnet */
const hardat=(b,v)=>has('hardat')?(b=='hj'?ceil(v*V('hardat',[1.5,1.75,2])):v*V('hardat',[1.5,1.75,2])):v,utr=b=>{let s=yBonus(b)+vackBonus(b);for(const p in g.eq||{})s+=hardat(b,UTR[g.eq[p]]?.b[b]||0);return s},vkraft=()=>kraft()+utr('skada');
/* spelarens klass = den man har valt flest kunskaper i. Vid lika vinner den man började med. -1 = ingen än */
function klass(){let b=-1,m=0;SK.forEach((c,i)=>{const ids=c.slice(1).map(k=>k[0]),n=ids.filter(has).length,f=g.sk.findIndex(s=>ids.includes(s));if(n>m||n&&n==m&&f<g.sk.findIndex(s=>SK[b].slice(1).some(k=>k[0]==s))){m=n;b=i}});return b}
/* finns det en milstolpe eller legendarisk kunskap att välja just nu? */
/* en milstolpe eller den legendariska går att ta nu (yggdrasil.js) */
const storVantar=()=>g.sp>0&&Object.values(YN).some(n=>n.rang&&yNas(n.id));
const maxHp=()=>5+(V('seg',[2,3,4]))+utr('hj')+(finns('langhus')?1:0)+(g.fl.hemHel?2:0)+(vack('r')>=3?3:0),need=()=>round(12*1.16**(g.lv-1)),landCost=()=>round((LAND[g.own.length-1]||999)*(V('prutare',[.9,.85,.8],1)));
/* materialet nästa ö kostar. Det man aldrig har fått tag i byts mot granit, så att man inte kan fastna */
const landMat=()=>{const m={};for(const[k,v]of Object.entries(LANDMAT[g.own.length-1]||{})){const q=['tackjarn','glas','barnsten'].includes(k)&&!g.st[k]?'granit':k,n=ceil(v*(q!=k?3:1)*(V('prutare',[.9,.85,.8],1)));m[q]=(m[q]||0)+n}return m};
/* finns det en byggnad av sorten t, på ön p eller någonstans? */
const finns=(t,p)=>{for(const o of over.obj.values())if(o.t==t&&!o.ref&&(!p||plotAt(o.x,o.y)==p))return o;return null};
const adj=p=>plots.some(q=>q&&owned(q)&&abs(q.x-p.x)+abs(q.y-p.y)==1);

function spawn(p,n=1){const tot=Object.values(p.c).reduce((a,b)=>a+b,0);let c=0;for(let y=0;y<PH;y++)for(let x=0;x<PW;x++){const o=over.obj.get((p.y*PH+y)*WW+p.x*PW+x);if(o&&NODE[o.t])c++}
  for(let a=0;a<n*8&&n>0;a++){if(c>=tot*1.25*OS*OS*(p.k=='t'?1.3:1))return;const x=p.x*PW+RI(1,PW-2),y=p.y*PH+RI(1,PH-2);if(land[y*WW+x]!=1||over.obj.has(y*WW+x)||STIG.has(y*WW+x))continue;const mx=abs(x-(p.x*PW+MX))<1||abs(y-(p.y*PH+MY))<1;if(mx&&random()<.85)continue;if(P&&M==over&&hypot(P.x/TS-x-.5,P.y/TS-y-.5)<1.6)continue;
    let r=random()*tot,k;for(k in p.c)if((r-=p.c[k])<0)break;put(over,x,y,{t:k,hp:NODE[k].hp,born:time});c++;n--}}
/* broar mellan mitten av två öar. Byggs inte längre när man köper en ö (spelaren bygger bryggor själv), men testerna använder den */
function bridge(p){for(const q of plots)if(q&&owned(q)&&abs(q.x-p.x)+abs(q.y-p.y)==1){let x=p.x*PW+MX,y=p.y*PH+MY;const X=q.x*PW+MX,Y=q.y*PH+MY;while(x!=X||y!=Y){x+=sign(X-x);y+=sign(Y-y);if(!over.tile[y*WW+x])over.tile[y*WW+x]=2}}}
function fixed(){const pl=k=>plots.find(p=>p?.k==k),o=(k,dx,dy,ob,w=1)=>{const p=pl(k),[x,y]=inP(p,dx,dy).map(round);for(let j=0;j<w;j++)for(let i=0;i<w;i++)over.tile[(y+j)*WW+x+i]||=1;return put(over,x,y,ob,w)};
  o('d',6,3,{t:'grotta'},2);o('z',6,3,{t:'fyr'},2);/* runorna står tätt runt kistan, hur stor ön än är */[0,1,2,3].forEach(n=>o('s',7+([4,6,9,11][n]-7)/OS,5+([5,3,3,5][n]-5)/OS,{t:'runa',n}));o('s',7,5,{t:'kista',id:'rk',lock:1});o('k',8,4,{t:'skylt',id:'runor'});o('H',9,5,{t:'skylt',id:'hem'});o('v',4,4,{t:'granit',hp:NODE.granit.hp*3,secret:1});nyaPlatser()}
/* Platser som kom till senare. De läggs också till i gamla sparningar när de laddas.
   Står något annat än träd och sten i vägen flyttas platsen till närmaste lediga ställe. */
function laggPlats(p,x,y,ob,w){for(const v of over.obj.values()){const o=v.ref||v;if(o.t==ob.t&&o.id==ob.id)return}
    for(let r=0;r<7;r++)for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++){if(max(abs(i),abs(j))!=r)continue;const X=x+i,Y=y+j;let ok=true;
      for(let b=0;b<w&&ok;b++)for(let a=0;a<w&&ok;a++){const o=at(X+a,Y+b,over);if(o&&!NODE[o.t]||plotAt(X+a,Y+b)!=p||STIG.has((Y+b)*WW+X+a))ok=false}
      if(ok){for(let b=0;b<w;b++)for(let a=0;a<w;a++){const o=at(X+a,Y+b,over);if(o)rem(over,o);over.tile[(Y+b)*WW+X+a]||=1}return put(over,X,Y,ob,w)}}}
function nyaPlatser(){
  const lagg=laggPlats;
  const H=plots[12],T=plots.find(p=>p?.k=='t');
  lagg(H,...STUGPLATS,{t:'stuga',id:'stuga'},3);lagg(H,...BRUNNPLATS,{t:'brunn',id:'brunn'},1);
  if(!g.fl?.troll)lagg(T,...inP(T,8,6).map(round),{t:'troll',id:'troll'},2);lagg(T,...inP(T,5,8).map(round),{t:'skylt',id:'troll'},1);
  /* den gamle fyrvaktaren vilar på Varärjag, en bit från stenblocket med kistan */
  const V=plots.find(p=>p?.k=='v');if(V)lagg(V,...inP(V,10,8).map(round),{t:'vaktare',id:'vaktare'},2);
  for(const i of STIG){const o=at(i%WW,floor(i/WW),over);if(o&&NODE[o.t])rem(over,o)}
  /* skogen på Trollö är trolltallar, också i sparningar från innan de fanns */
  for(const o of over.obj.values())if(o.t=='tall'&&plotAt(o.x,o.y)==T&&random()<.8){o.t='trolltall';o.hp=NODE.trolltall.hp*o.hp/NODE.tall.hp}
  /* Sylttoppen: burken med lingonsylt på sin flata sten */
  const Ls=plots.find(p=>p?.k=='l');if(Ls)lagg(Ls,...inP(Ls,8,6).map(round),{t:'syltburk',id:'syltburk'},2);
  hemPlatser();vackPlatser();krabbVidFyren()}
/* skonades Gammelkrabban sitter den vid foten av fyren på Fyrskär när ljuset är tänt */
function krabbVidFyren(){const Z=plots.find(p=>p?.k=='z');if(Z&&g.fl?.krabba=='skona'&&g.fl?.win)laggPlats(Z,...inP(Z,8,5).map(round),{t:'gkrabba',id:'gkrabba'},2)}
function caveSet(){cave.obj.clear();cave.en=[];cave.pr=[];put(cave,10,27,{t:'ut'});put(cave,10,18,{t:'grind',id:1,open:g.fl.g1});put(cave,10,10,{t:'grind',id:2,open:g.fl.g2});[7,9,11,13].forEach((x,n)=>put(cave,x,13,{t:'skal',n,on:!!g.fl.g2||n==1}));
  if(!g.fl.g1)for(const[t,x,y]of[['krabba',5,21],['krabba',15,21],['fladdra',8,20],['fladdra',13,20],['krabba',10,20]])foe(cave,t,x*TS+8,y*TS+8);if(!g.fl.boss&&!g.fl.krabba)foe(cave,'boss',10.5*TS,5*TS);krabbGrotta()}
const FOE={krabba:{hp:4,sp:24,xp:4,c:[1,3]},dimling:{hp:4,sp:25,xp:5,c:[2,4],fly:1},fladdra:{hp:3,sp:44,xp:4,c:[1,3],fly:1},boss:{hp:60,sp:20,xp:60,c:[60,60]}};
function foe(m,t,x,y){m.en.push({t,x,y,hp:FOE[t].hp*(m==over&&(t=='dimling'||t=='spindel'||t=='dimvarg')?hpSvar()*oSvar():1),kx:0,ky:0,cd:R(.5,2),a:R(0,6),hit:0,st:'w',b:random()*9});const e=m.en.at(-1);e.mx=e.hp}
/* vägar: grusrutor som spelaren bygger. De ritas på marken, kopplas ihop med grannar
   och med stigen på Hemskär, och man går 30 % fortare på dem (och på stigen) */
const vagRuta=(x,y)=>{const i=y*WW+x,o=over.obj.get(i);return STIG.has(i)||o?.t=='vag'};
const paVag=()=>M==over&&vagRuta(floor(P.x/TS),floor((P.y-2)/TS));
const VAGBILD={};
function ritaVag(x,y){const n=(dx,dy)=>vagRuta(x+dx,y+dy),m=(n(-1,0)?1:0)|(n(1,0)?2:0)|(n(0,-1)?4:0)|(n(0,1)?8:0);
  const c=VAGBILD[m]||=(()=>{const c=document.createElement('canvas');c.width=c.height=TS;const G=c.getContext('2d');
    for(let j=0;j<TS;j++)for(let i=0;i<TS;i++){const e=min(m&1?9:i,m&2?9:TS-1-i,m&4?9:j,m&8?9:TS-1-j);if(e<1+hash(i+m*31,j)*2)continue;
      const h=hash(i+7+m,j+3);G.fillStyle=e<3?'#b39466':h>.93?'#e6d2a6':h<.08?'#a8895a':'#cdb07c';G.fillRect(i,j,1,1)}return c})();
  X.drawImage(c,round(x*TS-view.x),round(y*TS-view.y))}
