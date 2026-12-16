/* ========== BAS: korta hjälpfunktioner som alla filer använder ========== */
const $=i=>document.getElementById(i),{floor,round,abs,min,max,sin,cos,PI,hypot,random,ceil,atan2,sign}=Math;
const R=(a,b)=>a+random()*(b-a),RI=(a,b)=>floor(R(a,b+1)),cl=(v,a,b)=>min(b,max(a,v)),pick=a=>a[floor(random()*a.length)];
const hash=(x,y)=>{let h=(x*374761393+y*668265263)|0;h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296};
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,TS=16;
