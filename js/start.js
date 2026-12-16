/* ========== START: mätare, spelloop och uppstart ========== */
let hpS='';
function hud(){if(!dirty)return;dirty=0;const m=maxHp(),s=g.hp+'/'+m;if(s!=hpS){hpS=s;$('hp').innerHTML=Array.from({length:m},(_,i)=>`<img alt="" src="${URL_[i<g.hp?'hj':'hjt']}">`).join('')}$('xp').style.width=g.xp/need()*100+'%';$('lv').textContent=tr('hud.level',g.lv,SK[klass()]?.[0]);$('qt').textContent=touch?QU[g.q][0].replace(tr('holdMouse'),tr('holdTouch')):QU[g.q][0];$('coin').innerHTML=img('skarv')+g.c;
  $('mini').innerHTML=Object.keys(NAME).filter(k=>count(k)).slice(0,9).map(k=>`<span>${img(k)}${count(k)}</span>`).join('');$('pts').hidden=!g.sp;$('pts').textContent=g.sp;$('pts').className=storVantar()?'mil':'';if(panel)draw()}
let last=0;
function tick(dt){if(started&&!panel)step(dt);else time+=dt;const f=min(1,dt*7);const tx=started?P.x:P.x+sin(time*.12)*30,ty=started?P.y:P.y+(VH*.1);cam.x+=(tx-cam.x)*f;cam.y+=(ty-cam.y)*f;if(M==cave){cam.x=VW>=CV.w*TS?CV.w*TS/2:cl(cam.x,VW/2,CV.w*TS-VW/2);cam.y=VH>=CV.h*TS?CV.h*TS/2:cl(cam.y,VH/2-16,CV.h*TS-VH/2+16)}hud();$('en').style.width=g.en+'%';if(panel?.q)draw()}
function frame(t){requestAnimationFrame(frame);const dt=cl((t-last)/1000,0,.05);last=t;tick(dt||.016);render()}
function go(){audio();started=true;$('start').hidden=true;$('hud').hidden=false;dirty=1;if(!g.q&&!g.t)msg('Hemskär')}
const old=load();if(!old)fresh();$('cont').hidden=!old;
$('cont').onclick=go;let sure=0;$('new').onclick=()=>{if(old&&!sure){sure=1;$('new').textContent=tr('start.sure');return}fresh();go()};
/* språkval på startskärmen */
$('lang').onclick=e=>{const b=e.target.closest('[data-lang]');if(!b)return;sure=0;setLang(b.dataset.lang);dirty=1};
addEventListener('pagehide',save);document.addEventListener('visibilitychange',()=>{if(document.hidden){save();ac?.suspend?.()}else ac?.resume()});
size();
if(window.__test)window.__g={get g(){return g},get P(){return P},get M(){return M},set M(m){M=m},over,cave,plots,keys,mouse,tick,render,step,place,use,buy,scan,open,close,at,put,blocked,hitObj,HITTABLE,okBuild,save,load,NODE,TS,set build(b){build=b},caveSet,key,gain};
else requestAnimationFrame(frame);
