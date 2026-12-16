/* ========== HÄNDELSER ========== */
const pop=(x,y,s,c='#fff')=>fl.push({x,y,s,c,t:0});
function msg(s){const e=$('msg');e.textContent=s;e.classList.remove('on');e.offsetWidth;e.classList.add('on')}
const bits=(x,y,c,n=6)=>{for(let i=0;i<n;i++)fx.push({x,y,vx:R(-45,45),vy:R(-70,-15),c,t:R(.3,.6),s:RI(1,2)})};
function gain(k,n){g.inv[k]=count(k)+n;g.st[k]=(g.st[k]||0)+n;dirty=1}
function xp(n){g.xp+=n;while(g.xp>=need()){g.xp-=need();g.lv++;g.sp++;g.hp=maxHp();msg('Nivå '+g.lv+'! Ny kunskap att välja');tune([523,659,784,1047])}dirty=1}
function dropIt(k,x,y){const a=R(0,6.3),s=R(18,42);drops.push({k,x,y,vx:cos(a)*s,vy:sin(a)*s*.7,z:4,vz:R(50,80),t:0,m:M})}
const COL={bjork:'#79bd57',tall:'#2f7c68',granit:'#b9a3a4',jarn:'#e88a4a',kolb:'#20242f',barn:'#ffc04a',lingon:'#e23b3b',vass:'#b7c267',sand:'#f4e2b0'};
function hitObj(o){
  const cx=(o.x+o.w/2)*TS,cy=(o.y+o.w/2)*TS;
  if(NODE[o.t]){const n=NODE[o.t];if(n.tier&&g.tool<n.tier){pop(cx,cy-12,'Kräver järnhacka');ton(140,.08);return}
    let d=[1,2,4][g.tool]*(g.en<=0?.5:1);if(has('tur')&&random()<.25){d*=3;pop(cx,cy-14,'Träff!','#ffe36b')}o.hp-=d;o.sh=.18;bits(cx,cy-4,COL[o.t]);ton(o.t=='bjork'||o.t=='tall'?170:300,.07,.12,'square',90);
    if(o.hp<=0){rem(M,o);for(const k in n.d){const c=RI(...n.d[k])+(has('plockare')?1:0);for(let i=0;i<c;i++)dropIt(k,cx,cy)}xp(n.xp);bits(cx,cy-6,COL[o.t],12);ton(420,.12,.1,'triangle',700);
      if(o.secret){put(M,o.x,o.y,{t:'kista',id:'hem2'});msg('Något gömde sig under stenen!');tune([392,523,659])}}}
  else if(o.t=='odl'&&o.gr>=2){o.gr=0;o.tm=0;for(let i=RI(2,3)+(has('plockare')?1:0);i--;)dropIt('potatis',cx,cy);xp(2);ton(420,.1,.1,'triangle',700)}
  else if(o.t=='nat'&&o.n>0){while(o.n-->0)dropIt('fisk',P.x,P.y-6);o.n=0;xp(3);ton(420,.1,.1,'triangle',700)}
  else if(o.t=='runa'&&!g.fl.runes){const s=g.fl.rs||(g.fl.rs=[]);if(s.includes(o.n))return;s.push(o.n);ton([392,494,587,740][o.n],.5,.16,'sine');if(s.some((v,i)=>v!=ORDER[i])){if(s.length==4||s[s.length-1]!=ORDER[s.length-1])setTimeout(()=>{g.fl.rs=[];msg('Runorna slocknar');ton(160,.3,.1,'square',80)},500)}else if(s.length==4){g.fl.runes=1;for(const q of over.obj.values())if(q.id=='rk')q.lock=0;msg('Runorna svarar. Kistan är öppen!');tune([523,659,784,1047,1319])}}
  else if(o.t=='skal'&&!g.fl.g2){for(const q of cave.obj.values())if(q.t=='skal'&&abs(q.n-o.n)<=1)q.on=!q.on;ton(500,.15,.12,'sine',800);if([...cave.obj.values()].every(q=>q.t!='skal'||q.on)){g.fl.g2=1;gates();msg('Grinden öppnas')}}
}
function gates(){for(const o of cave.obj.values())if(o.t=='grind')o.open=g.fl['g'+o.id];tune([196,262,330],'square')}
const HITTABLE=o=>o&&(NODE[o.t]||o.t=='odl'&&o.gr>=2||o.t=='nat'&&o.n>0||o.t=='runa'&&!g.fl.runes||o.t=='skal'&&!g.fl.g2);
const USE={slojd:'Slöjda',assja:'Smid',bod:'Handla',rokeri:'Laga mat',kista:'Öppna',skylt:'Läs',grotta:'Gå in',fyr:'Undersök',ut:'Gå ut',lykta:'Lykta',odl:'Odling',nat:'Nät'};
function scan(test,rng){let b=null,bs=1e9;const px=P.x/TS,py=(P.y-4)/TS,dx=[0,0,P.f?-1:1][P.d],dy=[1,-1,0][P.d],n=ceil(rng)+1;for(let y=floor(py)-n;y<=py+n;y++)for(let x=floor(px)-n;x<=px+n;x++){if(x<0||y<0||x>=M.w||y>=M.h)continue;const o=at(x,y);if(!o||!test(o))continue;const ox=o.x+o.w/2-px,oy=o.y+o.w/2-py,d=hypot(ox,oy)-(o.w-1)*.5;if(d>rng)continue;const s=d-.5*(ox*dx+oy*dy)/(d+.5);if(s<bs){bs=s;b=o}}return b}
const mouseTile=()=>[floor((mouse.x/Z+view.x)/TS),floor((mouse.y/Z+view.y)/TS)];
function target(){if(mouse.on&&!touch){const[x,y]=mouseTile(),o=x>=0&&y>=0&&x<M.w&&y<M.h&&at(x,y);if(HITTABLE(o)&&hypot(o.x+.5-P.x/TS,o.y+.5-(P.y-4)/TS)<2.4)return o}return scan(HITTABLE,1.75)}
function swing(){
  if(P.sw>0||build)return;P.sw=g.en>0?.3:.5;P.hitT=.1;const t=target(),e=M.en.filter(e=>hypot(e.x-P.x,e.y-P.y)<(e.t=='boss'?38:28)).sort((a,b)=>hypot(a.x-P.x,a.y-P.y)-hypot(b.x-P.x,b.y-P.y))[0];P.tg=t;if(e)face(e.x-P.x,e.y-P.y);else if(t){const dx=t.x+t.w/2-P.x/TS,dy=t.y+t.w/2-(P.y-4)/TS;face(dx,dy)}else if(mouse.on&&mouse.down&&!touch)face(mouse.x/Z+view.x-P.x,mouse.y/Z+view.y-P.y+6);if(g.en>0&&g.en<=.45)msg(touch?'Du är trött. Ät något ur väskan':'Du är trött. Ät med Q');g.en=max(0,g.en-.45);ton(700,.05,.03,'sawtooth',300)}
const face=(x,y)=>{if(abs(x)>=abs(y)){P.d=2;P.f=x<0}else P.d=y<0?1:0};
function strike(){const dx=[0,0,P.f?-1:1][P.d],dy=[1,-1,0][P.d];let any=0;for(const e of M.en){const r=e.t=='boss'?36:25,ex=e.x-P.x,ey=e.y-P.y;if(hypot(ex,ey)<r&&(ex*dx+ey*dy>-10)){let d=[1,2,4][g.tool]*(has('slag')?2:1);e.hp-=d;e.hit=.15;const l=hypot(ex,ey)||1,k=e.t=='boss'?20:130;e.kx=ex/l*k;e.ky=ey/l*k;pop(e.x,e.y-16,''+d,'#ffe36b');ton(220,.08,.14,'square',110);any=1;if(e.hp<=0)die(e)}}if(!any&&P.tg&&at(P.tg.x,P.tg.y)==P.tg)hitObj(P.tg)}
function die(e){const f=FOE[e.t];M.en=M.en.filter(q=>q!=e);bits(e.x,e.y-6,'#fff',14);for(let i=RI(...f.c);i--;)dropIt('skarv',e.x,e.y);g.st.kills=(g.st.kills||0)+1;xp(f.xp);
  if(e.t=='boss'){g.fl.boss=1;cave.pr=[];dropIt('lins',e.x,e.y);msg('Gammelkrabban är besegrad!');tune([392,523,659,784,1047])}
  if(M==cave&&!g.fl.g1&&!M.en.some(q=>q.t!='boss')){g.fl.g1=1;gates();msg('Grinden öppnas')}}
function hurt(n,x,y){if(P.inv>0)return;P.inv=1.1;g.hp-=n;const l=hypot(P.x-x,P.y-y)||1;P.kx=(P.x-x)/l*140;P.ky=(P.y-y)/l*140;ton(200,.25,.16,'sawtooth',70);shake=.25;dirty=1;if(g.hp<=0){const c=floor(g.c*.1);g.c-=c;g.hp=maxHp();g.en=60;g.x=(2*PW+8.5)*TS;g.y=(2*PH+7.6)*TS;enter();over.en=[];P.inv=2;msg(c?'Du svimmade och tappade '+c+' skärv':'Du svimmade och vaknar hemma')}}
function eat(k){const list=k?[k]:['lingon','potatis','rokt','paj'];k=list.find(q=>count(q)>0);if(!k){msg('Du har ingen mat');return}const[e,h]=FOOD[k];if(g.en>=99&&(!h||g.hp>=maxHp())){msg('Du är mätt');return}g.inv[k]--;g.en=min(100,g.en+e);g.hp=min(maxHp(),g.hp+h);ton(500,.08,.1,'triangle',800);pop(P.x,P.y-22,'+'+e+' ork','#b9f0c4');dirty=1}
function buy(p){if(owned(p)||!adj(p))return;const c=landCost();if(g.c<c){msg('Det fattas '+(c-g.c)+' skärv');ton(140,.12);return}g.c-=c;g.own.push(p.i);bridge(p);p.fade=1;msg(p.n+' stiger ur dimman');tune([330,440,554,659]);dirty=1;if(p.k=='b')for(let i=0;i<2;i++)foe(over,'krabba',(p.x*PW+8+i*2)*TS,(p.y*PH+9)*TS);if(p.k=='d')for(let i=0;i<3;i++)foe(over,'krabba',(p.x*PW+6+i*2)*TS,(p.y*PH+8)*TS);save()}
function use(o){
  if(!o)return;if(BLD[o.t]){open(o);return}
  if(o.t=='skylt'){show(o.id=='runor'?'Vittrad skylt':'Fyrvaktarens skylt',o.id=='runor'?`<p>Någon har ristat i träet:</p><p class="px" style="font-size:24px">Först ${GL[ORDER[0]]}, sedan ${GL[ORDER[1]]}, så ${GL[ORDER[2]]} och sist ${GL[ORDER[3]]}.</p>`:'<p>Välkommen till Hemskär. Stora fyren i söder slocknade när linsen stals, och sedan dess ligger dimman tät.</p><p>Köp öar från Karta. Broar byggs av sig själva. Vakta dig för dimlingar om natten.</p>')}
  if(o.t=='kista'){if(o.open)return;if(o.lock){msg('Låst. Runorna runt om verkar viktiga');return}o.open=1;const x=(o.x+.5)*TS,y=(o.y+1.2)*TS;for(let i=0;i<(o.id=='rk'?40:25);i++)dropIt('skarv',x,y);for(let i=0;i<(o.id=='rk'?6:3);i++)dropIt('barnsten',x,y);tune([523,659,784,1047])}
  if(o.t=='grotta'){g.x=P.x;g.y=P.y+4;caveSet();M=cave;P.x=10.5*TS;P.y=25.5*TS;drops=[];fx=[];cam.x=P.x;cam.y=P.y;msg('Krabbgrottan');ton(110,.6,.14,'sine',60)}
  if(o.t=='ut'){M=over;P.x=g.x;P.y=g.y;drops=[];fx=[];cam.x=P.x;cam.y=P.y}
  if(o.t=='fyr')open(o)}
function leaveCheck(){if(M==cave&&P.y>27*TS)use({t:'ut'})}
const FYR={lins:1,glas:6,tackjarn:8,rep:4};
