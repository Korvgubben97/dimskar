/* ========== SPARA ========== */
/* Byt nummer när sparningen inte längre passar spelet. Gamla sparningar glöms då. */
const SAVE='dimskar-2';
/* Tre sparplatser. Plats 1 använder SAVE, så sparningar från innan platserna fanns hamnar där. */
let plats=1;const nyckel=n=>n==1?SAVE:SAVE+'-plats'+n;try{localStorage.removeItem('dimskar-1')}catch(e){}
/* Startplatsen på Hemskär, mitt i en ruta som på de små öarna */
const home=()=>{const[x,y]=inP(plots[12],8,7);return[(x+.5)*TS,(y+.6)*TS]};
function fresh(){g={own:[12],inv:{},dag:1,c:0,lv:1,xp:0,sp:0,sk:[],rk:{},yg:1,tool:0,eq:{},ut:{},q:0,st:{},fl:{},day:.12,en:100,hp:5,t:0,x:home()[0],y:home()[1]};over.tile.set(land);over.obj.clear();over.en=[];fixed();for(const p of plots)if(p){p.fog=owned(p)?0:1;p.tm=3;spawn(p,(owned(p)?16:14)*OS*OS*(p.k=='t'?1.8:1))}enter()}
function enter(){M=over;P={x:g.x,y:g.y,d:0,f:0,an:0,sw:0,inv:0,vx:0,vy:0,fon:0,tryck:0,perf:0,serie:0,flyt:0};drops=[];fx=[];fl=[];cam.x=P.x;cam.y=P.y;build=null;caveSet()}
function save(){if(!started)return;const o=[];for(const[k,v]of over.obj)if(!v.ref){const{x,y,w,born,sh,...r}=v;o.push([k,w,r])}if(M==over){g.x=P.x;g.y=P.y}try{localStorage.setItem(nyckel(plats),JSON.stringify({g,o,b:[...over.tile].flatMap((t,i)=>t==2?[i]:[])}))}catch(e){}}
function load(){try{const s=JSON.parse(localStorage.getItem(nyckel(plats)));if(!s?.g)return false;g=s.g;g.eq??={};g.ut??={};/* sparningar från före dagräknaren: gissa dagen från speltiden */g.dag??=max(1,1+floor((g.t||0)/240));/* sparningar där fyren tändes före tioprocentsdagarna: räkna från i dag */if(g.fl?.win&&!g.fl.winDag)g.fl.winDag=g.dag;g.rk??={};if(!g.yg){g.yg=1;g.sp+=g.lv-1}over.tile.set(land);over.obj.clear();over.en=[];fixed();over.obj.clear();for(const[k,w,r]of s.o)put(over,k%WW,floor(k/WW),r,w);for(const i of s.b)over.tile[i]=2;nyaPlatser();for(const p of plots)if(p){p.fog=owned(p)?0:1;p.tm=3}enter();return true}catch(e){return false}}
