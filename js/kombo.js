/* ========== KOMBINATIONER: två milstolpar som väcker något nytt tillsammans ==========
   Listan står i KOMBO i data.js. harKombo('id') är sant när spelaren har båda kunskaperna. */
const harKombo=id=>{const k=KOMBO.find(k=>k[0]==id);return has(k[1])&&has(k[2])};
const kunskap=id=>SK.flatMap(c=>c.slice(1)).find(k=>k[0]==id);
let moln=null,yxa=null;

/* Åskmolnet: följer spelaren och slår ned i en eller två slumpade saker på samma ö */
function askmoln(dt){
  if(!harKombo('askmoln')){moln=null;return}
  moln??={x:P.x,y:P.y-50,t:3,bl:0};moln.bl-=dt;const f=min(1,dt*2.2);moln.x+=(P.x-(P.d==2&&!P.f?18:-18)-moln.x)*f;moln.y+=(P.y-48-moln.y)*f;
  if((moln.t-=dt)>0)return;moln.t=R(5,7);
  let mal;if(M==over){const p=plotAt(floor(P.x/TS),floor(P.y/TS));if(!owned(p))return;mal=[];for(let y=p.y*PH;y<(p.y+1)*PH;y++)for(let x=p.x*PW;x<(p.x+1)*PW;x++){const o=at(x,y,over);if(o&&NODE[o.t]&&g.tool>=(NODE[o.t].tier||0))mal.push(o)}}else mal=M.en.filter(e=>hypot(e.x-P.x,e.y-P.y)<110);
  for(let n=RI(1,2);n--&&mal.length;){const m=mal.splice(floor(random()*mal.length),1)[0];blixtFran(moln.x,moln.y+4,m);moln.bl=.3}
}
/* en blixt från en punkt till en sak (o.t i NODE) eller en fiende */
function blixtFran(x,y,m){const sak=!!NODE[m.t],X=sak?(m.x+.5)*TS:m.x,Y=sak?(m.y+.4)*TS:m.y-6,v=[[x,y]];for(let i=1;i<7;i++)v.push([x+(X-x)*i/7+R(-6,6),y+(Y-y)*i/7+R(-5,5)]);v.push([X,Y]);blixtar.push({v,t:.34});bits(X,Y,'#bff4ff',10);ton(1300,.14,.09,'sawtooth',160);ton(80,.35,.13,'square',40);blixtTraff(m)}
/* Guldblixten: allt en blixt träffar kan släppa skärv */
function blixtTraff(m){const sak=!!NODE[m.t];if(harKombo('guldblixt')&&random()<.5)dropIt('skarv',sak?(m.x+.5)*TS:m.x,sak?(m.y+.5)*TS:m.y);sak?hitObj(m,1):skada(m,vkraft(),P.x,P.y)}

/* Yxvirveln: en yxa som kretsar runt spelaren och hugger det den möter */
function yxvirvel(dt){
  if(!harKombo('yxvirvel')){yxa=null;return}
  yxa??={a:0,nar:new Map()};yxa.a+=dt*4.2;yxa.x=P.x+cos(yxa.a)*30;yxa.y=P.y-6+sin(yxa.a)*22;
  for(const m of inom(yxa.x,yxa.y,11)){const k=m.o||m.e;if(time-(yxa.nar.get(k)??-9)<.6)continue;yxa.nar.set(k,time);m.o?hitObj(m.o,1):skada(m.e,vkraft(),P.x,P.y)}
  if(yxa.nar.size>60)yxa.nar.clear()}
/* Lyckostjärnan: en fullträff släpper ett slumpat föremål */
const stjarna=(x,y)=>{if(harKombo('stjarna')){dropIt(random()<.06?'barnsten':pick(['ved','granit','lingon','vass','malm','kol','sand','potatis']),x,y);bits(x,y-8,'#ffe36b',8)}};
/* Gyllene städet: allt du tillverkar ger också skärv */
const stad=o=>{if(!harKombo('stad'))return;if(M==over)for(let i=2;i--;)dropIt('skarv',(o.x+1)*TS,(o.y+2.2)*TS);else g.c+=2};
/* Ekoslaget: i full rytm träffar varje slag två gånger */
const eko=o=>{if(harKombo('eko')&&P.rytm>=10&&at(o.x,o.y)==o){pop((o.x+.5)*TS,o.y*TS-6,'×2','#b9e07a');hitObj(o,1)}};

function kombon(dt){askmoln(dt);yxvirvel(dt)}
function ritaKombo(){
  if(yxa){X.save();X.translate(round(yxa.x-view.x),round(yxa.y-view.y));X.rotate(yxa.a*3);X.drawImage(TOOL[g.tool],-7,-7);X.restore()}
  if(moln){if(M==over)shad(moln.x,moln.y+50,8);sp(S.moln[moln.bl>0?1:0],moln.x,moln.y+8+sin(time*2)*2)}}
