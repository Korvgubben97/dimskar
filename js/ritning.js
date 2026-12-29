/* ========== RITNING ========== */
const X=cv.getContext('2d'),OC=$('o'),Y=OC.getContext('2d'),dk=document.createElement('canvas'),K=dk.getContext('2d');let Z=3,dpr=1,VW=0,VH=0;
function size(){dpr=min(devicePixelRatio||1,2);const w=innerWidth,h=innerHeight;Z=max(2,round(min(w/300,h/205)*2)/2);if(Z*dpr%1)Z=max(2,floor(Z*dpr)/dpr);VW=ceil(w/Z);VH=ceil(h/Z);cv.width=dk.width=VW;cv.height=dk.height=VH;cv.style.width=VW*Z+'px';cv.style.height=VH*Z+'px';OC.width=w*dpr;OC.height=h*dpr;X.imageSmoothingEnabled=false}
addEventListener('resize',size);
const white={};const flash=s=>white[s.__id??=random()]??=tint(s,'#fff');
function sp(s,cx,by,f=0,hit=0,a=1){const x=round(cx-s.width/2-view.x),y=round(by-s.height-view.y);if(x>VW||y>VH||x<-s.width||y<-s.height)return;const i=hit?flash(s):s;X.globalAlpha=a;if(f){X.save();X.translate(x+s.width,y);X.scale(-1,1);X.drawImage(i,0,0);X.restore()}else X.drawImage(i,x,y);X.globalAlpha=1}
const shad=(x,y,r)=>{X.fillStyle='#0f2a3440';const a=round(x-view.x),b=round(y-view.y);X.fillRect(a-r,b-1,r*2,3);X.fillRect(a-r+1,b-2,r*2-2,5)};
/* gul siluett av verktyget för glöden vid tajmningshugg, görs en gång per bild */
const gulCache=new WeakMap();
function gulSiluett(T){let c=gulCache.get(T);if(!c){c=document.createElement('canvas');c.width=T.width;c.height=T.height;const k=c.getContext('2d');k.drawImage(T,0,0);k.globalCompositeOperation='source-in';k.fillStyle='#ffe36b';k.fillRect(0,0,c.width,c.height);gulCache.set(T,c)}return c}
function render(){
  const sx=shake&&!calm?round(R(-2,2)):0,sy=shake&&!calm?round(R(-2,2)):0;
  /* Kameran räknas från spelarens avrundade läge. Annars avrundas spelaren och kameran åt olika håll och spelaren skakar när den går. */
  view.x=round(P.x)-round(P.x-cam.x+VW/2)+sx;view.y=round(P.y)-round(P.y-cam.y+VH/2+4)+sy;
  if(M==over){
    X.fillStyle='#2a8d96';X.fillRect(0,0,VW,VH);
    const t=floor(time*2.2);for(let y=floor(view.y/10);y<=(view.y+VH)/10;y++)for(let x=floor(view.x/22);x<=(view.x+VW)/22;x++){const h=hash(x,y);if(h>.45){const p=(t+floor(h*40))%14;if(p<7){X.fillStyle=h>.8?'#7fd0c8':'#41a6ab';const w=[2,4,6,7,6,4,2][p];X.fillRect(x*22+floor(h*97%16)-view.x-(w>>1),y*10+floor(h*53%7)-view.y,w,1)}}}
    X.drawImage(terrain,view.x,view.y,VW,VH,0,0,VW,VH);ritaVack();
  }else{X.fillStyle='#2a2036';X.fillRect(0,0,VW,VH);X.drawImage(caveImg,-view.x,-view.y)}
  const x0=max(0,floor(view.x/TS)-2),x1=min(M.w-1,floor((view.x+VW)/TS)+2),y0=max(0,floor(view.y/TS)-1),y1=min(M.h-1,floor((view.y+VH)/TS)+5),L=[];
  for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const k=key(x,y);
    if(M.tile[k]==2){const a=x*TS-view.x,b=y*TS-view.y,v=(x>0&&M.tile[k-1])||(x<M.w-1&&M.tile[k+1])?0:1;X.fillStyle='#173038';X.fillRect(a,b+14,16,4);for(let i=0;i<4;i++){X.fillStyle=i%2?'#b97c4b':'#c98a52';v?X.fillRect(a+1,b+i*4,14,3):X.fillRect(a+i*4,b+1,3,14);X.fillStyle='#7a4b34';v?X.fillRect(a+1,b+i*4+3,14,1):X.fillRect(a+i*4+3,b+1,1,14)}}
    const o=M.obj.get(k);if(o?.t=='vag'){ritaVag(x,y);continue}if(o&&!o.ref)L.push([(y+o.w)*TS-(o.t=='odl'?14:o.t=='ut'||o.t=='hemg'?99:0),o])}
  for(const d of drops)L.push([d.y,d,1]);for(const e of M.en)L.push([e.y+2,e,2]);if(M==over)for(const a of ankor)L.push([a.y+2,a,4]);if(M==over&&kompis)L.push([kompis.y+2,kompis,5]);if(M==over&&guldanka)L.push([guldanka.y+2,guldanka,4]);if(M==over&&skeppet)L.push([skeppet.y,skeppet,6]);if(M==over)for(const t of allaTralar())L.push([t.y+2,t,7]);L.push([P.y+2,P,3]);L.sort((a,b)=>a[0]-b[0]);
  const tg=!panel&&!build&&started?target():null;
  for(const[,o,k]of L){
    if(!k){const cx=(o.x+o.w/2)*TS+(o.sh>0?sin(o.sh*70)*1.5:0),by=(o.y+o.w)*TS;let s=S[o.t];if(o.t=='odl')s=s[o.gr];else if(o.t=='nat')s=s[o.n>0?1:0];else if(o.t=='kista')s=s[o.open?1:0];else if(o.t=='bo')s=s[o.tom?1:0];else if(o.t=='runa')s=s[o.n][g.fl.runes||g.fl.rs?.includes(o.n)?1:0];else if(o.t=='fyr')s=s[g.fl.win?1:0];else if(o.t=='skal')s=s[o.on?1:0];else if(o.t=='bikupa')s=s[o.h>0?1:0];else if(o.t=='stuga')s=STUGA[night()>.15?1:0];else if(o.t=='brunn')s=BRUNN;else if(o.t=='hem'||o.t=='hemg'){s=hemBild(o);if(!s)continue;if(o.id=='femte')ritaKoppar(o)}else if(o.t=='danl')s=danlBild(o);else if(o.t=='vacksten')s=s[o.id][vack(o.id)];else if(o.t=='troll')s=o.sten?TROLLSTEN:TROLL[night()>.3&&floor(time/1.1)%2?1:0];else if(o.t=='grind'&&o.open)continue;
      if(NODE[o.t]?.s||['runa','skylt','lykta','kista','brunn','vacksten'].includes(o.t))shad(cx,by-2,o.t=='trolltall'?11:o.t=='bjork'||o.t=='tall'?8:7);else if(o.w==2)shad(cx,by-1,15);else if(o.w==3)shad(cx,by-1,23);
      const ag=o.born?min(1,(time-o.born)*3):1;if(ag<1){X.save();X.translate(round(cx-view.x),round(by-view.y));X.scale(ag,ag);X.drawImage(s,-s.width/2,-s.height);X.restore()}else{const behind=(o.t=='bjork'||o.t=='tall'||o.t=='fyr'||o.t=='stuga'||o.t=='utkikstorn')&&P.y<by-4&&P.y>by-s.height+6&&abs(P.x-cx)<s.width/2;sp(s,cx,by,0,0,behind?.55:1);if(o.lv>1)for(let i=1;i<o.lv;i++){const mx=round(cx-view.x)+(i==1?(o.lv>2?-6:-2):2),my=round(by-s.height-view.y)-3;X.fillStyle=INK;X.fillRect(mx-1,my-1,6,6);X.fillStyle='#ffd65c';X.fillRect(mx,my,4,4);X.fillStyle='#fff3b0';X.fillRect(mx,my,2,1)}}
      if(o.t=='vacksten')ritaVackGava(o);
      if(o==tg){const a=round(o.x*TS-view.x),b=round(o.y*TS-view.y),w=o.w*TS-1;X.fillStyle='#fff';for(const[i,j,u,v]of[[0,0,1,1],[w,0,-1,1],[0,w,1,-1],[w,w,-1,-1]]){X.fillRect(a+i+(u<0?-3:0),b+j,4,1);X.fillRect(a+i,b+j+(v<0?-3:0),1,4)}const n=NODE[o.t];if(n&&o.hp<n.hp){X.fillStyle=INK;X.fillRect(a+1,b+18,14,3);X.fillStyle='#ffd65c';X.fillRect(a+2,b+19,max(1,round(12*min(1,o.hp/n.hp))),1)}}}
    else if(k==1){shad(o.x,o.y+1,3);sp(I[o.k],o.x,o.y+2-o.z-(o.t>.8?abs(sin(o.t*4))*2:0))}
    else if(k==4)ritaAnka(o);
    else if(k==5)ritaKompis(o);
    else if(k==6)ritaSkepp(o);
    else if(k==7)ritaTral(o);
    else if(k==2&&danar(o)){ritaDan(o);if(o.hp<o.mx){const w=o.t=='dans'?34:16;X.fillStyle=INK;X.fillRect(round(o.x-view.x-w/2),round(o.y-view.y+5),w,3);X.fillStyle='#e2463a';X.fillRect(round(o.x-view.x-w/2)+1,round(o.y-view.y+6),max(0,round((w-2)*o.hp/o.mx)),1)}}
    else if(k==2){const f=floor(o.b*6)%2;if(o.t=='boss'||o.t=='troll')shad(o.x,o.y,20);else shad(o.x,o.y+1,o.t=='dimvarg'?11:6);const fly=o.t=='dimling'||o.t=='fladdra';sp(o.t=='troll'?(o.lyft?TROLLV.argLyft:TROLLV.arg[floor(o.b*3)%2]):S[o.t][o.t=='dimvarg'&&(o.st=='k'||o.st=='z')?2:o.t=='dimvarg'&&o.st=='l'?0:f],o.x,o.y+3-(fly?5+sin(o.b*4)*2:0)-(o.hopp||0),o.f,o.hit>0,o.t=='dimling'?.88:o.st=='bort'?max(.2,min(1,o.cd/2)):1);if(o.t=='boss'&&o.ger==1){const ly=o.y+4+sin(time*5);X.fillStyle='#bff4ff40';X.beginPath();X.arc(round(o.x-view.x),round(ly-6-view.y),10+sin(time*3)*1.5,0,7);X.fill();sp(I.lins,o.x,ly)}if(o.hp<(o.mx||FOE[o.t].hp)&&!o.still){const w=o.t=='boss'||o.t=='troll'?40:o.t=='dimvarg'?22:14;X.fillStyle=INK;X.fillRect(round(o.x-view.x-w/2),round(o.y-view.y+5),w,3);X.fillStyle='#e2463a';X.fillRect(round(o.x-view.x-w/2)+1,round(o.y-view.y+6),max(0,round((w-2)*o.hp/(o.mx||FOE[o.t].hp))),1)}}
    else{shad(P.x,P.y,6);if(P.inv>0&&floor(time*14)%2)continue;const fr=floor(P.an)%4,sw=P.sw>0?1-P.sw/.3:-1,T=g.eq?.hand&&time-(P.vap??-9)<1.5?vapenBild(g.eq.hand):TOOL[g.tool],dr=()=>{X.save();X.translate(round(P.x-view.x)+(P.d==2?(P.f?-5:5):P.d?-5:5),round(P.y-view.y)-7);const m=P.d==2?(P.f?-1:1):1;X.scale(m,1);X.rotate(sw>=0?-1.5+min(1,sw*1.8)*2.6:.35);if(P.fon>0&&P.sw<=0&&!(mouse.down||keys[' ']||bs)){const S=gulSiluett(T);for(const[a,b]of[[-2,-13],[0,-13],[-1,-14],[-1,-12]])X.drawImage(S,a,b)}X.drawImage(T,-1,-13);X.restore()};if(P.d==1)dr();sp(klassfigur(klass(),utseende())[P.d][fr],P.x,P.y+2,P.d==2&&P.f);if(P.d!=1)dr()}
  }
  if(M==over){ritaFlykt();ritaDanFallna();ritaDanPil()}
  for(const b of M==cave?cave.pr:[])sp(S.bubbla,b.x,b.y+4);
  for(const f of fx){X.fillStyle=f.c;X.fillRect(round(f.x-view.x),round(f.y-view.y),f.s,f.s)}
  for(const b of ringar){const k=b.t/.45;const r=8+(b.r||46)*k;X.strokeStyle=`rgba(${b.c||'255,227,107'},${1-k})`;X.lineWidth=3;X.beginPath();X.ellipse(round(b.x-view.x),round(b.y-view.y),r,r*.62,0,0,7);X.stroke()}
  ritaKombo();
  const ritaBlixt=()=>{for(const b of blixtar)for(const[c,s]of[['#49c7f2',3],['#ffffff',1]]){X.fillStyle=c;for(let i=1;i<b.v.length;i++){const[ax,ay]=b.v[i-1],[bx,by]=b.v[i],n=ceil(hypot(bx-ax,by-ay));for(let j=0;j<=n;j++)X.fillRect(round(ax+(bx-ax)*j/n-view.x)-(s>>1),round(ay+(by-ay)*j/n-view.y)-(s>>1),s,s)}}};
  if(build){const[x,y]=touch?front():mouse.on?mouseTile():front(),b=BLD[build],ok=okBuild(build,x,y);X.globalAlpha=.4;X.fillStyle=ok?'#b9f0c4':'#e2463a';X.fillRect(x*TS-view.x,y*TS-view.y,b.w*TS,b.w*TS);X.globalAlpha=1;const s=S[build];if(s)sp(Array.isArray(s)?s[0]:s,(x+b.w/2)*TS,(y+b.w)*TS,0,0,.75)}
  /* mörker */
  const n=M==cave?.9:night();if(n>0){K.globalCompositeOperation='source-over';K.clearRect(0,0,VW,VH);K.fillStyle=M==cave?`rgba(14,8,30,${.62})`:`rgba(14,22,66,${n*.6})`;K.fillRect(0,0,VW,VH);K.globalCompositeOperation='destination-out';
    const hole=(x,y,r)=>{x=round(x-view.x);y=round(y-view.y);if(x<-r||y<-r||x>VW+r||y>VH+r)return;const q=K.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,'#000d');q.addColorStop(.5,'#0008');q.addColorStop(1,'#0000');K.fillStyle=q;K.fillRect(x-r,y-r,r*2,r*2)};hole(P.x,P.y-8,(M==cave?84:56)*(vack('r')>=3?1.7:1));
    for(const[,o,k]of L)if(!k){if(o.t=='danl'&&o.id=='eld')hole((o.x+.5)*TS,o.y*TS,96);if(o.t=='vacksten'&&vack(o.id))hole((o.x+.5)*TS,o.y*TS,24+26*vack(o.id));if(o.t=='lykta')hole((o.x+.5)*TS,o.y*TS,84);if(o.t=='assja')hole((o.x+1)*TS,(o.y+1.5)*TS,40);if(o.t=='skal'&&o.on)hole((o.x+.5)*TS,o.y*TS,48);if(o.t=='bod')hole((o.x+1)*TS,(o.y+1)*TS,32);if(o.t=='stuga')for(const[wx,wy]of STUGFONSTER)hole((o.x+1.5)*TS-25+wx,(o.y+3)*TS-51+wy+6,40)}
    if(g.fl.win&&M==over){const fo=[...over.obj.values()].find(o=>o.t=='fyr'),fx_=(fo.x+1)*TS-view.x,fy=(fo.y-2)*TS-view.y,a=calm?-1.8:time*.5;hole(fx_+view.x,fy+view.y,120);K.fillStyle='#000a';for(const q of[a,a+PI]){K.beginPath();K.moveTo(fx_,fy);K.lineTo(fx_+cos(q-.12)*1400,fy+sin(q-.12)*1400);K.lineTo(fx_+cos(q+.12)*1400,fy+sin(q+.12)*1400);K.fill()}}
    X.drawImage(dk,0,0);if(n>.3)for(const[,o,k]of L)if(!k&&o.t=='lykta'){X.fillStyle='#ffdf7a22';X.beginPath();X.arc((o.x+.5)*TS-view.x,o.y*TS-view.y,26,0,7);X.fill()}
    /* varmt sken från stugans fönster */if(n>.15)for(const[,o,k]of L)if(!k&&o.t=='stuga')for(const[wx,wy]of STUGFONSTER){X.fillStyle=`rgba(255,200,90,${.16*n})`;X.beginPath();X.ellipse(round((o.x+1.5)*TS-25+wx-view.x),round((o.y+3)*TS-51+wy+8-view.y),14,7,0,0,7);X.fill()}}
  else if(M==over){const d=g.day,w=cl(min((d-.5)/.1,(.72-d)/.1),0,1);if(w>0){X.fillStyle=`rgba(255,120,60,${w*.14})`;X.fillRect(0,0,VW,VH)}}
  ritaBlixt();
  /* dimma */
  if(M==over)for(const p of plots)if(p&&(p.fog>0||p.k=='v')){const a=p.x*PW*TS-view.x,b=p.y*PH*TS-view.y,w=PW*TS,h=PH*TS;if(a>VW+20||b>VH+20||a+w<-20||b+h<-20)continue;/* Varärjag: tjockare dimma även när ön är din, och en tunn slöja som aldrig lyfter när fyren är tänd */X.globalAlpha=max(p.fog*(p.thin?.45:.95),p.k=='v'?(g.fl.win?.28:.5):0);if(X.globalAlpha<=0)continue;X.fillStyle='#c3d8d8';const pu=[];const nx=17*OS,ny=15*OS;for(let i=0;i<=nx;i++)pu.push([a+i*w/nx,b+4],[a+i*w/nx,b+h-4]);for(let i=1;i<ny;i++)pu.push([a+4,b+i*h/ny],[a+w-4,b+i*h/ny]);X.beginPath();X.rect(a+4,b+4,w-8,h-8);for(const[i,q]of pu.entries()){const r=9+3*sin(time*.8+i*1.9);X.moveTo(q[0]+r,q[1]);X.arc(round(q[0]),round(q[1]),r,0,7)}X.fill('nonzero');
    X.fillStyle='#d8e7e4';for(let i=0;i<9*OS*OS;i++){const r=14+hash(i,p.i)*16,q=a+24+hash(p.i,i)*(w-50)+sin(time*.25+i)*8,z=b+22+hash(i+3,p.i)*(h-44);X.beginPath();X.ellipse(round(q),round(z),r*1.5,r*.6,0,0,7);X.fill()}X.globalAlpha=1}
  ritaUtkik();
  /* förloppsbar under byggnader som tillverkar något, i ett eget pass efter allt annat så att inget täcker den, inte heller nattmörkret */
  if(M==over)for(const o of over.obj.values())if(!o.ref&&o.q?.length&&REC[o.t]){const r=REC[o.t][o.q[0]];if(!r?.s)continue;const x=round((o.x+o.w/2)*TS-view.x)-11,y=round((o.y+o.w)*TS-view.y)+2;if(x<-24||y<-6||x>VW||y>VH)continue;
    const fw=floor(20*cl((o.tm||0)/r.s,0,1));X.fillStyle=INK;X.fillRect(x,y,22,5);X.fillStyle='#2b1d27';X.fillRect(x+1,y+1,20,3);
    if(fw>0){X.fillStyle='#e8652b';X.fillRect(x+1,y+1,fw,3);X.fillStyle='#ff9d5c';X.fillRect(x+1,y+1,fw,1);X.fillStyle='#b4431c';X.fillRect(x+1,y+3,fw,1)}}
  /* Flyt: en liten gul bar ovanför spelaren som krymper från 10 s till 0 */
  if(P?.flyt>0){const x=round(P.x-view.x)-6,y=round(P.y-view.y)-24;X.fillStyle=INK;X.fillRect(x-1,y-1,14,4);X.fillStyle='#ffe36b';X.fillRect(x,y,ceil(12*min(1,P.flyt/10)),2)}
  /* text i full upplösning */
  Y.setTransform(dpr,0,0,dpr,0,0);Y.clearRect(0,0,innerWidth,innerHeight);Y.textAlign='center';Y.lineJoin='round';
  /* text i världen: mörk halvgenomskinlig platta bakom och tjock kontur, så att den syns ovanpå figurer. Hålls innanför skärmkanterna */
  const tx=(s,x,y,c,z,a=1)=>{Y.font=`700 ${z}px "Tiny5","Pixelify Sans","Atkinson Hyperlegible",sans-serif`;const w=Y.measureText(s).width,m=8;x=(x-view.x)*Z;y=(y-view.y)*Z;if(x<-w/2||x>innerWidth+w/2||y<0||y>innerHeight+z)return;x=cl(x,w/2+m,innerWidth-w/2-m);y=cl(y,z+m,innerHeight-m);
    Y.globalAlpha=a*.55;Y.fillStyle='#140c06';Y.beginPath();Y.roundRect?Y.roundRect(x-w/2-6,y-z*.86,w+12,z*1.18,6):Y.rect(x-w/2-6,y-z*.86,w+12,z*1.18);Y.fill();
    Y.globalAlpha=a;Y.lineWidth=6;Y.strokeStyle=INK;Y.strokeText(s,x,y);Y.fillStyle=c;Y.fillText(s,x,y);Y.globalAlpha=1};
  /* till höger om förloppsbaren: varans namn och sekunder kvar, med samma hastighet som simuleringen */
  if(M==over){Y.textAlign='left';Y.textBaseline='middle';Y.font='700 13px "Pixelify Sans","Atkinson Hyperlegible",sans-serif';Y.lineWidth=4;Y.strokeStyle=INK;Y.fillStyle='#fff3d6';
    for(const o of over.obj.values())if(!o.ref&&o.q?.length&&REC[o.t]){const r=REC[o.t][o.q[0]];if(!r?.s)continue;const fart=NFART[(o.lv||1)-1]*V('flink',[2,2.5,3],1)*(harKombo('volund')?4:1)*vackVerk(),
      s=NAME[r.o]+' '+ceil(max(0,r.s-(o.tm||0))/fart)+'s',x=(round((o.x+o.w/2)*TS-view.x)-11+23)*Z+2,y=(round((o.y+o.w)*TS-view.y)+2+2.5)*Z;if(x>innerWidth||y<0||y>innerHeight+8)continue;
      Y.strokeText(s,x,y);Y.fillText(s,x,y)}
    Y.textAlign='center';Y.textBaseline='alphabetic'}
  if(started){if(M==over)for(const p of plots)if(p&&!owned(p)&&adj(p)){tx(p.n.replace(/\u00ad/g,''),(p.x+.5)*PW*TS,(p.y+.47)*PH*TS,'#fff',24);tx(tr('cost',landCost()),(p.x+.5)*PW*TS,(p.y+.47)*PH*TS+26/Z,g.c>=landCost()?'#ffe36b':'#d6e4e4',19)}
    for(const f of fl)tx(f.s,f.x,f.y-f.t*12,f.c,17,min(1,(1.3-f.t)*3));
    if(!panel&&!build){const o=scan(o=>anvandbar(o)&&!(o.t=='kista'&&o.open)&&!(o.t=='bo'&&o.tom)&&!['odl','nat','lykta','vag'].includes(o.t),2.1);const tj=!o&&tjaderNara();if(tj)tx((touch?'':'E  ')+tr('use.syltburk'),tj.x,tj.y+14,'#ffe36b',17);if(o)tx((touch?'':'E  ')+tr(o.t=='troll'&&!o.sten&&count('svamp')?'use.trollMat':'use.'+o.t),(o.x+o.w/2)*TS,(o.y+o.w)*TS+14,'#ffe36b',17)}}
}
