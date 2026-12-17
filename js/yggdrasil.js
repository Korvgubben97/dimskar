/* ========== YGGDRASIL: kunskapsträdet ==========
   Ett enda träd för alla klasser. Världsträdet står i mitten, och varje klass har sitt eget hörn:
   Bärsärk och Strövare uppe bland grenarna, Köpman, Runmästare och Smed nere bland rötterna.
   Stigarna hänger ihop, och broar mellan hörnen gör att man kan gå över till en annan klass.
   Noder:
   - de tolv kunskaperna i varje klass (SK i data.js). Vanliga kunskaper med [a|b|c] i texten har tre steg,
     milstolpar och den legendariska har ett. Stegen sparas i g.rk, och steg 1 är det kunskapen gav förr
   - små noder längs stigarna med en liten bonus (YBON). De sparas i g.sk som s<klass>_<nummer>, broarna som b<nummer>
   En nod går att ta när den sitter ihop med något man redan har (roten i mitten räknas som tagen).
   Spelaren ser vad noderna intill har gör. Resten är dolda. */
const YE=66,YW=1200,YC=600;   /* bildpunkter per steg, världens storlek, mitten */
const YRIKT=[234,306,162,18,90]; /* riktningen för varje klass i grader (0 = höger, 90 = ned): Bärsärk, Strövare, Smed, Köpman, Runmästare */
const YVARV=[0,1,3,4,2];       /* klasserna medurs runt trädet. Broar går mellan grannar */
/* platsen för kunskap 1 till 12: [ut från mitten, åt sidan] */
const YPOS=[,[1.5,0],[2.5,-.9],[2.5,.9],[3.5,-1.35],[3.5,1.35],[4.6,-1.55],[4.6,1.55],[5.7,-1.45],[5.7,1.45],[6.8,-1.1],[6.8,1.1],[8,0]];
/* stigarna mellan kunskaperna. På varje stig sitter en liten nod */
const YSTIG=[[1,2],[1,3],[2,4],[3,5],[4,6],[5,7],[6,8],[7,9],[8,10],[9,11],[10,12],[11,12]];
/* små noder i mitten som binder ihop de två grenarna: [ut, åt sidan, kunskap, kunskap] */
const YKORS=[[4.05,0,4,5],[6.25,0,8,9]];
/* små nodernas bonusar per klass, i tur och ordning. Samma namn som utrustningens bonusar (UTR) */
const YBON=[[['skada',.5],['hj',1],['skydd',.04]],[['fart',.05],['samla',.06],['ork',.06]],[['trad',.1],['samla',.06],['ork',.06]],[['salj',.06],['xp',.06],['mat',.1]],[['tfart',.05],['tslag',.5],['tbat',2]]],YBRO=['xp',.08];
const YIKON={skada:'flamma',hj:'hj',skydd:'skold',fart:'stovel',samla:'ved',ork:'lingon',trad:'hammare',salj:'skarv',xp:'runa',mat:'paj',tfart:'stovel',tslag:'hammare',tbat:'gnista'};
const YN={},YG={},YL=[];
{
  const nod=n=>{YN[n.id]=n;YG[n.id]=[]},lank=(a,b)=>{YL.push([a,b]);YG[a].push(b);YG[b].push(a)};
  const punkt=(c,u,v)=>{const a=YRIKT[c]*PI/180;return[YC+(cos(a)*u-sin(a)*v)*YE,YC+(sin(a)*u+cos(a)*v)*YE]};
  nod({id:'rot',c:-1,x:YC,y:YC,max:1});
  SK.forEach((k,c)=>{let s=0;const sma=(u,v,a,b)=>{const id='s'+c+'_'+s,[x,y]=punkt(c,u,v);nod({id,c,x,y,max:1,b:YBON[c][s%YBON[c].length]});s++;lank(a,id);lank(id,b)};
    for(let i=1;i<13;i++){const[x,y]=punkt(c,...YPOS[i]);nod({id:k[i][0],c,i,x,y,rang:RANG[i],max:!RANG[i]&&k[i][2].includes('[')?3:1})}
    lank('rot',k[1][0]);
    for(const[a,b]of YSTIG){const[u1,v1]=YPOS[a],[u2,v2]=YPOS[b];sma((u1+u2)/2,(v1+v2)/2,k[a][0],k[b][0])}
    for(const[u,v,a,b]of YKORS)sma(u,v,k[a][0],k[b][0])});
  /* broar mellan grannar medurs. Kunskap 7 i en klass möter kunskap 6 i nästa */
  YVARV.forEach((c,i)=>{const d=YVARV[(i+1)%YVARV.length],a=(YRIKT[c]+180/YVARV.length)*PI/180,id='b'+i;nod({id,c:-1,x:YC+cos(a)*5.1*YE,y:YC+sin(a)*5.1*YE,max:1,b:YBRO});lank(SK[c][7][0],id);lank(id,SK[d][6][0])});
}
const yHar=id=>id=='rot'||has(id),yNas=id=>!yHar(id)&&YG[id].some(yHar),
  yKan=id=>g.sp>0&&(yNas(id)||has(id)&&rk(id)<YN[id].max),
  /* små noders bonus, läggs till utrustningens i utr() */
  yBonus=b=>{let s=0;for(const id of g.sk){const n=YN[id];if(n?.b?.[0]==b)s+=n.b[1]}return s},
  yRotter=()=>g.sk.filter(id=>YN[id]).length,yAlla=Object.keys(YN).length-1;
/* texten för ett steg: [a|b|c] blir värdet för steg r. alla = visa alla steg med det aktuella fetstilt */
const yText=(t,r,alla)=>t.replace(/\[([^\]]+)\]/g,(_,m)=>{const d=m.split('|');return alla?d.map((v,i)=>i==max(0,r-1)?`<b>${v}</b>`:v).join(' / '):d[max(0,r-1)]});
const yBonusText=b=>tr('bon')[b[0]](['skada','hj','tslag','tbat'].includes(b[0])?b[1]:round(b[1]*100));

/* Lägg en poäng i en nod. Firar milstolpar, den legendariska och kombinationer */
let yNy='';
function plussa(id){
  const n=YN[id];if(!n||!yKan(id))return false;const ny=!has(id);
  if(ny)g.sk.push(id);if(n.max>1)(g.rk??={})[id]=ny?1:rk(id)+1;g.sp--;yNy=id;dirty=1;
  if(id=='seg')g.hp+=ny?2:1;if(n.b?.[0]=='hj')g.hp+=n.b[1];
  const s=n.i?SK[n.c][n.i]:null;
  if(ny&&n.rang)fira(n.rang,[s[3]],s[1],yText(s[2],1),KFARG[n.c][0]);else tune(n.b?[659,880]:[523,659,880,1175]);
  if(ny&&s){const farg=k=>KFARG[SK.findIndex(c=>c.some(q=>q[0]==k))][0];for(const[kid,a,b,nm,t]of KOMBO)if((id==a||id==b)&&harKombo(kid))fira(3,[kunskap(a)[3],kunskap(b)[3]],nm,t,farg(a),farg(b))}
  return true}

/* ---------- menyn ---------- */
let yVald='',yVy={x:0,y:0,s:1},yKombo=false,ySig='';
const yE=$('ygg');
function yggOppna(){yNy='';yKombo=false;ySig='';
  if(!yVald||!YN[yVald])yVald=Object.keys(YN).find(yNas)||'rot';
  yE.hidden=false;const r=yE.getBoundingClientRect(),h=r.height-130,s=cl(r.width/1500,.6,.85);yVy={s,x:r.width/2-YC*s,y:70+h/2-YC*s};yggRita()}
function yggStang(){yE.hidden=true}
/* bygger om menyn när något har ändrats */
function yggRita(){
  const sig=[g.sk.join(),JSON.stringify(g.rk||{}),g.sp,yVald,yKombo,lang].join('|');if(sig==ySig)return;ySig=sig;
  const farg=c=>c<0?['#e8c66a','#7a5a26']:KFARG[c],ljus=id=>yHar(id);
  /* stammen, grenarna uppåt och rötterna nedåt */
  const bag=(x1,y1,x2,y2,k)=>{const mx=(x1+x2)/2,my=(y1+y2)/2,dx=x2-x1,dy=y2-y1,h=(hash(round(x1),round(y2))-.5)*.35;return`M${x1|0},${y1|0}Q${(mx-dy*h)|0},${(my+dx*h)|0} ${x2|0},${y2|0}`};
  let bak=`<circle cx="${YC}" cy="${YC}" r="${4.25*YE}" class="ring"/><circle cx="${YC}" cy="${YC}" r="${7.45*YE}" class="ring"/>`;
  /* grenar uppåt mot Bärsärk och Strövare, rötter nedåt mot Smed och Köpman. Varje gren böjer först upp eller ned och sedan ut */
  SK.forEach((_,c)=>{const ri=YRIKT[c]*PI/180,upp=sin(ri)<0,sx=YC+round(cos(ri)*16),sy=YC+(upp?-70:80);
    for(let k=0;k<5;k++){const a=(YRIKT[c]+(k-2)*11)*PI/180,ex=YC+cos(a)*8.5*YE,ey=YC+sin(a)*8.5*YE,w=22-abs(k-2)*5;
      bak+=`<path class="gren" style="stroke-width:${w}" d="M${sx},${sy}C${sx},${sy+(upp?-170:170)} ${(ex*.65+sx*.35)|0},${(ey*.8+sy*.2)|0} ${ex|0},${ey|0}"/>`}});
  bak+=`<path class="stam" d="M528,712C560,660 546,590 558,530C566,490 586,474 600,452C614,474 634,490 642,530C654,590 640,660 672,712C640,700 620,690 600,700C580,690 560,700 528,712Z"/><path class="bark" d="M580,520C584,560 576,610 584,660M618,515C614,560 624,610 616,665"/><text x="${YC}" y="${YC+64}" class="stamruna">ᚠ ᛉ ᛟ</text>`;
  const linjer=YL.map(([a,b])=>{const A=YN[a],B=YN[b],c=A.c>=0?A.c:B.c,p=ljus(a)&&ljus(b);return`<path d="${bag(A.x,A.y,B.x,B.y)}" class="${p?'p':yNas(a)&&ljus(b)||yNas(b)&&ljus(a)?'n':''}" style="--k:${farg(c)[0]}"/>`}).join('');
  const noder=Object.values(YN).map(n=>{const har=yHar(n.id),kan=yNas(n.id),syns=har||kan,typ=n.id=='rot'?'rot':n.b?'sma':n.rang==2?'leg':n.rang?'mil':'sk',r=rk(n.id),f=farg(n.c);
    const ikon=n.id=='rot'?'<em>ᛉ</em>':syns?img(n.b?YIKON[n.b[0]]:SK[n.c][n.i][3]):'<em>?</em>';
    return`<button class="yn ${typ} ${har?'har':kan?'kan':'dold'} ${n.id==yVald?'vald':''} ${n.id==yNy?'ny':''} ${har&&r>=n.max?'full':''}" data-y="${n.id}" style="left:${n.x|0}px;top:${n.y|0}px;--k:${f[0]};--m:${f[1]}" aria-label="${syns?(n.b?yBonusText(n.b):n.i?SK[n.c][n.i][1]:'Yggdrasil'):'?'}">${ikon}${n.max>1&&har?`<i>${r}/${n.max}</i>`:''}</button>`}).join('');
  /* kortet längst ned: den valda noden */
  const n=YN[yVald],har=yHar(yVald),syns=har||yNas(yVald),r=rk(yVald),s=n.i?SK[n.c][n.i]:null;
  let kort;
  if(n.id=='rot')kort=`<div class="yk-i"><em>ᛉ</em></div><div><b>Yggdrasil</b><small>${tr('yRot')}</small></div>`;
  else if(!syns)kort=`<div class="yk-i"><em>?</em></div><div><b>${n.rang?tr('rang')[n.rang]:tr('deep')}</b><small>${n.rang?tr('rangWait')[n.rang]:tr('yDold')}</small></div>`;
  else kort=`<div class="yk-i" style="--k:${farg(n.c)[0]}">${img(n.b?YIKON[n.b[0]]:s[3])}</div><div><b>${n.b?tr('ySma'):s[1]}${n.c>=0?` <span class="yklass" style="--k:${farg(n.c)[0]}">${SK[n.c][0]}</span>`:''}</b>
     <small>${n.rang?`<span class="yrang">${tr('rang')[n.rang]}</span> `:''}${n.b?yBonusText(n.b):yText(s[2],r,n.max>1)}</small>
     ${n.max>1?`<span class="ysteg">${[...Array(n.max)].map((_,i)=>`<i class="${i<r?'p':''}"></i>`).join('')} ${tr('ySteg',r,n.max)}</span>`:''}</div>
     <button class="yplus" data-y="plus" ${yKan(yVald)?'':'disabled'} aria-label="${tr('yPlus')}">+</button>`;
  yE.innerHTML=`<header><h2 id="yh">Yggdrasil</h2><span class="ypts ${g.sp?'har':''}">${tr('yPts',g.sp)}</span><span class="yrot">${tr('yRotter',yRotter(),yAlla)}</span><button data-y="kombo" aria-pressed="${yKombo}">${tr('kombo')}</button><button data-y="stang">${tr('btn.close')}</button></header>
    <div class="yv"><div class="yw" style="transform:translate(${yVy.x}px,${yVy.y}px) scale(${yVy.s})"><svg viewBox="0 0 ${YW} ${YW}" width="${YW}" height="${YW}" aria-hidden="true"><g class="bak">${bak}</g><g class="lank">${linjer}</g></svg>${noder}</div></div>
    <div class="ykort">${kort}</div>${yKombo?`<div class="ykombo">${komboHtml()}</div>`:''}<p class="ytips">${tr(touch?'yTipsTouch':'yTipsMus')}</p>`}
const yFlytta=()=>{const w=yE.querySelector('.yw');if(w)w.style.transform=`translate(${yVy.x}px,${yVy.y}px) scale(${yVy.s})`};
const yZoom=(f,cx,cy)=>{const s=cl(yVy.s*f,.3,2.2);yVy.x=cx-(cx-yVy.x)*s/yVy.s;yVy.y=cy-(cy-yVy.y)*s/yVy.s;yVy.s=s;yFlytta()};
/* mus och fingrar: dra för att flytta, hjul eller två fingrar för att zooma, klick för att välja */
{const fingrar=new Map();let drag=null,nyp=null,flyttat=0;
  yE.addEventListener('pointerdown',e=>{if(!e.target.closest('.yv'))return;fingrar.set(e.pointerId,[e.clientX,e.clientY]);try{yE.setPointerCapture(e.pointerId)}catch(x){}
    if(fingrar.size==1){drag=[e.clientX,e.clientY,yVy.x,yVy.y];flyttat=0}else if(fingrar.size==2){const[a,b]=[...fingrar.values()];nyp=[hypot(a[0]-b[0],a[1]-b[1]),yVy.s];drag=null}});
  yE.addEventListener('pointermove',e=>{if(!fingrar.has(e.pointerId))return;fingrar.set(e.pointerId,[e.clientX,e.clientY]);
    if(drag){const dx=e.clientX-drag[0],dy=e.clientY-drag[1];if(hypot(dx,dy)>6)flyttat=1;if(flyttat){yVy.x=drag[2]+dx;yVy.y=drag[3]+dy;yFlytta()}}
    else if(nyp&&fingrar.size==2){flyttat=1;const[a,b]=[...fingrar.values()];yZoom(nyp[1]*hypot(a[0]-b[0],a[1]-b[1])/nyp[0]/yVy.s,(a[0]+b[0])/2,(a[1]+b[1])/2)}});
  const upp=e=>{if(!fingrar.has(e.pointerId))return;fingrar.delete(e.pointerId);
    if(!fingrar.size){if(drag&&!flyttat){const b=document.elementFromPoint(e.clientX,e.clientY)?.closest('.yn');if(b){if(b.dataset.y==yVald&&yKan(yVald))plussa(yVald);else{yVald=b.dataset.y;ton(600,.04,.05,'triangle')}yggRita()}}drag=null;nyp=null}
    else if(fingrar.size==1){const[a]=[...fingrar.values()];drag=[a[0],a[1],yVy.x,yVy.y];nyp=null}};
  yE.addEventListener('pointerup',upp);yE.addEventListener('pointercancel',upp);
  yE.addEventListener('wheel',e=>{if(!e.target.closest('.yv'))return;e.preventDefault();yZoom(e.deltaY<0?1.12:1/1.12,e.clientX,e.clientY)},{passive:false});
  yE.addEventListener('click',e=>{const b=e.target.closest('[data-y]');if(!b||b.closest('.yv'))return;const a=b.dataset.y;
    if(a=='stang')close();if(a=='kombo'){yKombo=!yKombo;yggRita()}if(a=='plus'){plussa(yVald);yggRita()}});
  yE.addEventListener('dblclick',e=>e.preventDefault())}
