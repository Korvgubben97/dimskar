/* ========== INMATNING ========== */
const keys={},mouse={x:0,y:0,on:0,down:0};let touch=matchMedia('(pointer:coarse)').matches,joy=[0,0],bs=0;
const clearIn=()=>{for(const k in keys)keys[k]=0;mouse.down=0;bs=0};
const front=()=>[floor(P.x/TS)+[0,0,P.f?-1:1][P.d]*(1)+0,floor((P.y-4)/TS)+[1,-1,0][P.d]];
addEventListener('keydown',e=>{if(!started||tankeNu)return;if(!$('fira').hidden){if(/^(Escape|Enter| |e|E)$/.test(e.key)&&!e.repeat){e.preventDefault();slutaFira()}return}const k=e.key.length==1?e.key.toLowerCase():e.key;if(k=='Escape'){if(build){build=null;hint('')}else if(panel)close();else open('meny');return}
  if(panel){if({b:'bygg',i:'vaska',k:'kunskap',m:'karta'}[k]==panel||(k=='e'&&panel))close();return}
  if(/^(Arrow|\s$)/.test(k))e.preventDefault();if(e.repeat)return;keys[k]=1;if(k==' ')P.tryck=1;if(k=='e')build?place(...front()):use(scan(o=>USE[o.t],2.1));if(k==' '&&build)place(...front());if(k=='q')eat();const t={b:'bygg',i:'vaska',k:'kunskap',m:'karta'}[k];if(t)open(t)});
addEventListener('keyup',e=>{keys[e.key.length==1?e.key.toLowerCase():e.key]=0});addEventListener('blur',clearIn);
const cv=$('c'),mv=e=>{mouse.x=e.clientX;mouse.y=e.clientY;mouse.on=e.pointerType=='mouse';touch=!mouse.on};
cv.addEventListener('pointermove',mv);cv.addEventListener('pointerdown',e=>{if(!started)return;mv(e);if(panel){close();return}if(e.button==2){build=null;hint('');return}const[x,y]=mouseTile();if(build){place(x,y);return}
  if(M==over){const p=plotAt(x,y);if(p&&!owned(p)&&adj(p)){open('karta');return}}const o=x>=0&&y>=0&&x<M.w&&y<M.h&&at(x,y);P.valt=kanVacka(o)?o:null;if(o&&!HITTABLE(o)&&!P.valt&&USE[o.t]&&hypot(o.x+o.w/2-P.x/TS,o.y+o.w/2-P.y/TS)<3.2){use(o);return}if(!touch||HITTABLE(o)||P.valt){mouse.down=1;P.tryck=1}});
addEventListener('pointerup',()=>{mouse.down=0;if(P)P.valt=null});addEventListener('contextmenu',e=>e.preventDefault());
{const s=$('stick'),n=s.firstChild,m=e=>{const r=s.getBoundingClientRect();let x=(e.clientX-r.left-r.width/2)/46,y=(e.clientY-r.top-r.height/2)/46,l=hypot(x,y);if(l>1){x/=l;y/=l}joy=l<.2?[0,0]:[x,y];n.style.transform=`translate(${x*34}px,${y*34}px)`},z=()=>{joy=[0,0];n.style.transform=''};let id=null;
 s.addEventListener('pointerdown',e=>{id=e.pointerId;try{s.setPointerCapture(id)}catch(x){}m(e)});s.addEventListener('pointermove',e=>{if(e.pointerId==id)m(e)});for(const k of['pointerup','pointercancel'])s.addEventListener(k,()=>{id=null;z()});
 $('bS').addEventListener('pointerdown',e=>{e.preventDefault();build?place(...front()):(bs=1,P&&(P.tryck=1))});for(const k of['pointerup','pointercancel','pointerleave'])$('bS').addEventListener(k,()=>bs=0);$('bE').addEventListener('pointerdown',e=>{e.preventDefault();use(scan(o=>USE[o.t],2.1))})}
