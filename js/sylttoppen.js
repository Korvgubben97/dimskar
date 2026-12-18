/* Sylttoppen: den gamle fyrvaktarens lingonställe. En glömd burk lingonsylt på en flat sten,
   och en gammal tjäder som vaktar den. Slår man tjädern flyger den bort för alltid, och efter
   1 till 5 dagar slår sig sex fientliga tjädrar ner runt burken. De kan besegras men kommer
   tillbaka nästa dag. Allt hänger på flaggor i g.fl och dagräknaren g.dag. */
FOE.gtjader={hp:1,sp:22,xp:0,c:[0,0]};FOE.tjader={hp:10,sp:38,xp:9,c:[2,4]};
const syltO=()=>plots.find(p=>p?.k=='l');
const burken=()=>{for(const v of over.obj.values()){const o=v.ref||v;if(o.t=='syltburk')return o}};
const burkXY=()=>{const b=burken();return b?[(b.x+1)*TS,(b.y+1.6)*TS]:null};
const paSylt=()=>M==over&&plotAt(floor(P.x/TS),floor(P.y/TS))==syltO();
const flocken=()=>g.fl.tjader&&(g.dag||1)>=g.fl.tjDag;
function sylttopp(dt){flykt=flykt.filter(k=>(k.t+=dt)<2.2);if(M!=over)return;const L=syltO(),b=burkXY();if(!L||!b||!owned(L))return;
  /* den gamla tjädern finns tills den har blivit slagen */
  if(!g.fl.tjader&&!over.en.some(e=>e.t=='gtjader')){foe(over,'gtjader',b[0]+26,b[1]+6);const e=over.en.at(-1);e.hem=b}
  /* flocken: sex tjädrar runt burken, tillbaka varje ny dag efter att de besegrats */
  if(flocken()&&!(g.fl.tjBort>=(g.dag||1))&&!over.en.some(e=>e.t=='tjader')){for(let i=0;i<6;i++){foe(over,'tjader',...tjPlats(b,i/6*6.28));over.en.at(-1).hem=b}}
  /* en tjäder som ändå står fast i en sten eller ett träd flyttas till en fri plats */
  for(const e of over.en)if(e.t=='tjader'&&tjaderStopp(e.x,e.y))[e.x,e.y]=tjPlats(b,R(0,6.3))
  if(flocken()&&!g.fl.tjSett&&paSylt()&&over.en.some(e=>e.t=='tjader')){g.fl.tjSett=1;msg(tr('tjFlock'))}}
/* den gamla tjädern stryker omkring nära burken och kliver undan när fyrvaktaren kommer nära */
function gtjaderAI(e,dt,dx,dy,l){const[hx,hy]=e.hem||[e.x,e.y],hd=hypot(hx-e.x,hy-e.y);
  if(l<30)return[-dx/l*40,-dy/l*40];
  if(hd>46)return[(hx-e.x)/hd*20,(hy-e.y)/hd*20];
  if(e.cd<0){e.cd=R(1,2.6);e.a=R(0,6.3);e.go=random()<.6}return e.go?[cos(e.a)*12,sin(e.a)*12]:[0,0]}
/* flocken anfaller fyrvaktaren på Sylttoppen och samlas annars runt burken */
function tjaderAI(e,dt,dx,dy,l){const f=FOE.tjader,[hx,hy]=e.hem||[e.x,e.y],hd=hypot(hx-e.x,hy-e.y);
  if(paSylt()&&l<150){
    /* står den fast bakom ett träd eller en sten går den åt sidan en stund och försöker igen */
    const fast=e.lx!=null&&hypot(e.x-e.lx,e.y-e.ly)<f.sp*dt*.3;e.lx=e.x;e.ly=e.y;if(fast&&!(e.sido>0)){e.sido=R(.4,.8);e.sv=random()<.5?1:-1}
    if(e.sido>0){e.sido-=dt;return[(dx/l*.3-dy/l*e.sv)*f.sp,(dy/l*.3+dx/l*e.sv)*f.sp]}
    const w=sin(e.b*5)*.4;return[(dx/l-dy/l*w)*f.sp,(dy/l+dx/l*w)*f.sp]}
  if(hd>54)return[(hx-e.x)/hd*f.sp*.6,(hy-e.y)/hd*f.sp*.6];
  if(e.cd<0){e.cd=R(.8,2);e.a=R(0,6.3)}return[cos(e.a)*8,sin(e.a)*8]}
/* en fri plats runt burken, nära vinkeln a: en tjäder som hamnar i en sten eller ett träd kan inte röra sig */
function tjPlats(b,a){for(let f=0;f<40;f++){const v=a+R(-.5,.5)*min(1,f/6)*6.28,r=R(24,46+f),x=b[0]+cos(v)*r,y=b[1]+sin(v)*r*.7;if(!tjaderStopp(x,y))return[x,y]}return[b[0],b[1]]}
const tjaderStopp=(x,y)=>plotAt(floor(x/TS),floor(y/TS))!=syltO()||blocked(x,y,5);
/* ett slag på den gamla tjädern: den flyger bort, tappar inget, och kommer aldrig tillbaka */
function tjaderFlyger(e){over.en=over.en.filter(q=>q!=e);g.fl.tjader=1;g.fl.tjDag=(g.dag||1)+RI(1,5);
  flykt.push({x:e.x,y:e.y,t:0,f:e.f});bits(e.x,e.y-10,'#2a2230',10);ton(300,.3,.1,'triangle',900);msg(tr('tjFlyger'));dirty=1;save()}
function tjaderDog(){if(!over.en.some(e=>e.t=='tjader')){g.fl.tjBort=g.dag||1;dirty=1}}
let flykt=[];
function ritaFlykt(){for(const k of flykt){const fx=k.x+(k.f?-1:1)*k.t*70,fy=k.y-k.t*60-k.t*k.t*20;sp(S.tjader[floor(k.t*10)%2],fx,fy,k.f,0,max(0,1-k.t/2.2))}}
/* Undersök på den gamla tjädern: den är ingen sak, så den letas upp för sig */
const tjaderNara=()=>M==over&&over.en.find(e=>e.t=='gtjader'&&hypot(e.x-P.x,e.y-P.y)<34);
