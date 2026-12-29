/* ========== START: mätare, spelloop och uppstart ========== */
let hpS='';
function hud(){if(!dirty)return;dirty=0;const m=maxHp(),s=g.hp+'/'+m;if(s!=hpS){hpS=s;$('hp').innerHTML=Array.from({length:m},(_,i)=>`<img alt="" src="${URL_[i<g.hp?'hj':'hjt']}">`).join('')}$('xp').style.width=g.xp/need()*100+'%';$('lv').textContent=tr('hud.level',g.lv,SK[klass()]?.[0]);$('qt').textContent=(touch?QU[g.q][0].replace(tr('holdMouse'),tr('holdTouch')):QU[g.q][0])+(g.fl.win&&g.q==QU.length-1?' '+tr('hemAntal',hemN(),HEM.length)+'. '+tr('vackAntal',vackN(),Object.keys(VACK).length)+danText():'');$('coin').innerHTML=img('skarv')+g.c;$('dag').textContent=tr('dayN',g.dag||1);$('coin').dataset.namn=tr('skarvNamn');
  $('mini').innerHTML=Object.keys(NAME).filter(k=>count(k)).slice(0,9).map(k=>`<span data-namn="${NAME[k]}">${img(k)}${count(k)}</span>`).join('');$('pts').hidden=!g.sp;$('pts').textContent=g.sp;$('pts').className=storVantar()?'mil':'';if(panel)draw()}
/* namnet på en resurs syns i en lapp när man hovrar med musen eller håller fingret på ikonen */
{const lapp=$('namnlapp');let tid=0;
  const visa=e=>{const el=document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-namn]');if(!el){lapp.hidden=true;return}const r=el.getBoundingClientRect();lapp.textContent=el.dataset.namn;lapp.style.top=r.top+r.height/2+'px';lapp.style.right=innerWidth-r.left+8+'px';lapp.hidden=false};
  $('tr').addEventListener('pointermove',e=>{if(e.pointerType=='mouse')visa(e)});
  $('tr').addEventListener('pointerleave',e=>{if(e.pointerType=='mouse')lapp.hidden=true});
  $('tr').addEventListener('pointerdown',e=>{visa(e);clearTimeout(tid);if(e.pointerType!='mouse')tid=setTimeout(()=>lapp.hidden=true,1600)})}
let last=0;
function tick(dt){if(started&&!panel&&!tankeNu)step(dt);else time+=dt;scenTick(dt);const f=started&&!scen?1:min(1,dt*7);const tx=started||scen?P.x:P.x+sin(time*.12)*30,ty=started||scen?P.y:P.y+(VH*.1);cam.x+=(tx-cam.x)*f;cam.y+=(ty-cam.y)*f;if(M==cave){cam.x=VW>=CV.w*TS?CV.w*TS/2:cl(cam.x,VW/2,CV.w*TS-VW/2);cam.y=VH>=CV.h*TS?CV.h*TS/2:cl(cam.y,VH/2-16,CV.h*TS-VH/2+16)}hud();$('en').style.width=g.en+'%';
  /* målrutan: i grottan syns bara ett mål som hör till grottan, och under striden mot bossen syns den inte alls */
  const qd=M==cave&&(QU[g.q]?.[3]!='grotta'||M.en.some(e=>e.t=='boss'&&e.aw&&e.hp>0));if($('quest').hidden!=qd)$('quest').hidden=qd;if(panel?.q)draw()}
function frame(t){requestAnimationFrame(frame);const dt=cl((t-last)/1000,0,.05);last=t;tick(dt||.016);render()}
/* ny = en ny resa: då spelas introt först (inte i testerna) */
function go(ny){audio();if(ny&&!window.__test)return intro();borja();if(!g.q&&!g.t)msg(tr('hemToast'))}
function borja(){started=true;$('start').hidden=true;$('hud').hidden=false;dirty=1}
/* Startskärmen: tre sparplatser. Den senast spelade laddas i bakgrunden. */
const VALD='dimskar-plats',info=n=>{try{return JSON.parse(localStorage.getItem(nyckel(n)))?.g||null}catch(e){return null}};
let laddad=0,radera=0;
function visaPlatser(){$('slots').innerHTML=[1,2,3].map(n=>{const s=info(n);return`<div class="slot"><b>${tr('slot',n)}</b><small>${s?tr('slotInfo',s.lv,s.own.length,round(s.t/60)):tr('slotEmpty')}</small><div class="sb"><button id="plats${n}" data-p="${n}">${tr(s?'start.cont':'start.new')}</button>${s?`<button class="del" data-del="${n}">${tr(radera==n?'slotSure':'slotDelete')}</button>`:''}</div></div>`}).join('')}
$('slots').onclick=e=>{const b=e.target.closest('button');if(!b)return;
  if(b.dataset.del){const n=+b.dataset.del;if(radera!=n){radera=n;visaPlatser();return}radera=0;try{localStorage.removeItem(nyckel(n))}catch(x){}if(laddad==n){laddad=0;fresh()}visaPlatser();return}
  const n=+b.dataset.p,ny=!info(n);plats=n;try{localStorage.setItem(VALD,n)}catch(x){}if(ny)fresh();else if(laddad!=n&&!load())fresh();laddad=n;go(ny)};
plats=[1,2,3].includes(+localStorage.getItem(VALD))?+localStorage.getItem(VALD):1;if(info(plats)&&load())laddad=plats;else fresh();visaPlatser();
/* språkval på startskärmen */
$('lang').onclick=e=>{const b=e.target.closest('[data-lang]');if(!b)return;radera=0;setLang(b.dataset.lang);visaPlatser();dirty=1};
addEventListener('pagehide',save);document.addEventListener('visibilitychange',()=>{if(document.hidden){save();ac?.suspend?.()}else ac?.resume()});
size();
if(window.__test)window.__g={get g(){return g},get P(){return P},get M(){return M},set M(m){M=m},over,cave,plots,keys,mouse,tick,render,step,place,use,buy,scan,open,close,at,put,blocked,hitObj,HITTABLE,okBuild,save,load,NODE,TS,set build(b){build=b},caveSet,key,gain,get drops(){return drops}};
else requestAnimationFrame(frame);
