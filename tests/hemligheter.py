"""Provar de tolv hemligheterna, krabbans strid, nätterna och gamla sparningar.

Kör från projektets rot:  python3 tests/hemligheter.py
Kräver:  pip install playwright && playwright install chromium
"""
from pathlib import Path
from playwright.sync_api import sync_playwright
ROT=Path(__file__).resolve().parent.parent;SIDA=(ROT/'index.html').as_uri()
fel=[]
def kolla(namn,ok,varde=''):
    print('OK  ' if ok else 'FEL ',namn,varde)
    if not ok: fel.append(namn)
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1100,'height':700});pg.on('pageerror',lambda e:kolla('inga skriptfel',False,str(e)[:300]))
    pg.route('https://**',lambda r:r.abort());pg.add_init_script('window.__test=1;localStorage["dimskar-sprak"]="sv"');pg.goto(SIDA);pg.click('#plats1')
    def prova(namn,js,vill):
        try: v=pg.evaluate('()=>{'+js+'}')
        except Exception as e: v=str(e)[:300]
        kolla(namn,v==vill,v)
    # alla öar, utan träd och fiender. Stå vid en sak och tryck E på riktigt
    pg.evaluate('''()=>{window.alla=()=>{fresh();started=true;g.own=plots.filter(Boolean).map(p=>p.i);for(const p of plots)if(p){p.fog=0;bridge(p)}for(const[k,o]of[...over.obj])if(NODE[(o.ref||o).t]&&!(o.ref||o).secret)over.obj.delete(k)};
      window.sak=id=>[...over.obj.values()].find(o=>!o.ref&&o.id==id);window.sta=(id,dx=0,dy=1.4)=>{const o=sak(id);P.x=(o.x+o.w/2+dx)*TS;P.y=(o.y+o.w/2+dy)*TS};
      window.E=()=>{const o=scan(anvandbar,2.1);if(o)use(o);return !!o};window.vanta=s=>{for(let i=0;i<s*60;i++){g.hp=9;over.en=[];tick(1/60)}};alla()}''')
    prova('kopparstund','sta("stund",0,.5);g.day=.3;E();const a=hemLost("stund");g.day=.6;E();return[a,hemLost("stund"),g.inv.barnsten]',[False,True,1])
    prova('östra sidan','sta("ost",-1.2,.2);E();const a=hemLost("ost");sta("ost",1.2,.2);E();return[a,hemLost("ost"),g.inv.malm]',[False,True,4])
    prova('samma knut','const c=g.c;sta("brunn");E();E();const a=hemLost("knut");sta("vrak");E();return[a,hemLost("knut"),g.c-c]',[False,True,20])
    prova('blanka stenen','const c=g.c;sta("femte");E();E();const a=hemLost("femte");E();return[a,hemLost("femte"),g.c-c,!!g.fl.rs?.length]',[False,True,15,False])
    prova('spiralen','g.dag=5;nyDag();delete g.fl.spiral;foe(over,"krabba",...(()=>{const o=sak("lada");return[(o.x+.5)*TS,(o.y+2)*TS]})());die(over.en.at(-1));nyDag();const a=!!g.fl.spiral;nyDag();const d=!!g.fl.spiral;sta("spiral",0,.6);E();return[a,d,hemLost("spiral"),g.inv.glas]',[False,True,True,1])
    prova('stenankan','sta("anka");g.day=.2;vanta(8);g.fl.ankSitt=0;E();const a=hemLost("anka");const p=hemPlot("a");[P.x,P.y]=inP(p,13,5).map(v=>v*TS);let n=0;while(!g.fl.ankSitt&&n++<400){/* simmar ankorna kvar nära spelaren går man till en annan sida av ön */if(n%30==0)[P.x,P.y]=inP(p,...[[4,9],[8,3],[13,5]][n/30%3|0]).map(v=>v*TS);vanta(1)}sta("anka");E();return[a,!!g.fl.ankSitt,hemLost("anka")]',[False,True,True])
    prova('ljungringen','sta("ljung",0,.2);E();return[hemLost("ljung"),g.inv.lingon]',[True,8])
    prova('baksidan','const o=[...over.obj.values()].find(o=>o.t=="skylt"&&o.id=="troll");const v=[];for(const[d,dy]of[[.3,-1],[.8,1.4],[.8,-1]]){g.day=d;P.x=(o.x+.5)*TS;P.y=(o.y+.5+dy)*TS;use(o);close();v.push(hemLost("baksida"))}return v',[False,False,True])
    prova('visselstenen: fel sten tystar alla till nästa morgon','const v=[];for(const i of[2,0]){use(sak("hal"+i));v.push(hemLost("hal"))}g.dag++;use(sak("hal0"));return[...v,hemLost("hal")]',[False,False,True])
    prova('klockorna','const v=[];for(const r of[[0,1,2],[2,1,0,0,2],[0,2,2,1,0]]){g.fl.klock=[];for(const n of r){const o=sak("klocka"+n);use(o)}v.push(hemLost("klockor"))}return[...v,g.inv.kol]',[False,False,True,2])
    prova('repan','sta("repa",0,.5);g.day=.3;const a=E();g.day=.8;const o=sak("repa"),l=put(over,o.x+3,o.y,{t:"lykta"});const b=E();rem(over,l);E();return[a,b,hemLost("repa")]',[False,False,True])
    prova('skalet','use(sak("skal0"));use(sak("skal2"));const a=hemLost("skal");g.dag++;use(sak("skal2"));return[a,hemLost("skal")]',[False,True])
    prova('två ristningar till varje gåta, aldrig på gåtans egen ö och aldrig på samma','return HEM.filter(id=>{const o=[1,2].map(i=>sak("led-"+id+i)).map(o=>o&&plotAt(o.x,o.y).k);return o[0]&&o[1]&&o[0]!=o[1]&&!o.some(k=>HEMO[k]==id)&&!(id=="knut"&&o.includes("m"))&&["sv","en"].every(l=>TEXT[l]["led."+id+1]&&TEXT[l]["led."+id+2])}).length',12)
    prova('ingen ristning står så att den tar platsen från något annat','const L=[...over.obj.values()].filter(o=>!o.ref&&o.id?.startsWith?.("led-"));return L.filter(o=>[...over.obj.values()].some(q=>!q.ref&&q!=o&&q.t!="hemg"&&q.id!=null&&q.t!="danl"&&hypot(q.x+q.w/2-o.x-.5,q.y+q.w/2-o.y-.5)<2.5)).map(o=>o.id)',[])
    prova('klockorna hänger långt isär','const k=[0,1,2].map(i=>sak("klocka"+i));return[[0,1],[1,2],[0,2]].every(([a,b])=>hypot(k[a].x-k[b].x,k[a].y-k[b].y)>8)',True)
    prova('ristningen hamnar under kartan tills gåtan är löst','const h=g.fl.hem;g.fl.hem=[];use(sak("led-klockor2"));close();open("karta");const a=$("pb").textContent.includes(tr("led.klockor2"));close();g.fl.hem=["klockor"];open("karta");const b=$("pb").textContent.includes(tr("led.klockor2"));close();g.fl.hem=h;return[a,b]',[True,False])
    prova('tolv av tolv och skålen','const h=maxHp();sta("femte");E();return[hemN(),!!g.fl.hemHel,maxHp()-h]',[12,True,2])
    prova('hemligheter syns i målet efter vinsten','g.fl.win=1;g.fl.winDag=1;g.q=7;vanta(.1);return[g.q,$("qt").textContent.includes("12/12")]',[10,True])
    prova('hemligheter sparas','save();load();return[hemN(),!!g.fl.hemHel,[...over.obj.values()].filter(o=>!o.ref&&(o.t=="hem"||o.t=="hemg")).length]',[12,True,20])
    # en sparning från innan hemligheterna fanns
    prova('gammal sparning','alla();for(const o of[...over.obj.values()])if(!o.ref&&(o.t=="hem"||o.t=="hemg"))rem(over,o);const x=[...over.obj.values()].filter(o=>!o.ref&&!NODE[o.t]).length;save();const ok=load();const y=[...over.obj.values()].filter(o=>!o.ref&&!NODE[o.t]&&o.t!="hem"&&o.t!="hemg").length;vanta(1);return[ok,x==y,hemN(),!!sak("ljung")]',[True,True,0,True])
    # de sex småfelen
    prova('kartan när alla öar är köpta','open("karta");const t=$("pb").textContent;close();return[t.includes("999"),t.includes(tr("allIsles"))]',[False,True])
    prova('sömn ger morgonens skärv','g.c=500;g.sk=["ranta","handelsflotta"];nyDag();return g.c',500+25+130)
    prova('sälja en i taget lönar sig inte','const v=[];for(const n of[1,10]){g.sk=["kramare"];g.c=0;g.ore=0;g.inv={ved:100};panel={t:"bod",lv:1};draw();for(let i=0;i<100&&count("ved");i++)$("panel").querySelector(`[data-a=sell][data-k=ved][data-n="${n}"]`).click();v.push(g.c)}close();return v',[125,125])
    prova('rivning ger inte mer än man lade in','g.sk=["atervinn"];g.rk={atervinn:3};g.inv={malm:200,kol:100};const o=put(over,2,2,{t:"assja"},2);panel=o;draw();for(let i=0;i<20;i++)$("panel").querySelector("[data-a=make][data-n=\\"5\\"]").click();for(const a of["raze","rivJa"])$("panel").querySelector(`[data-a=${a}]`).click();return g.inv.malm',200)
    # nätterna: tåligare fiender och större byte när man äger mer
    prova('nätterna växer','over.en=[];g.dag=1;g.fl={};const v=[];for(const n of[4,13]){g.own=g.own.concat(plots.filter(Boolean).map(p=>p.i)).slice(0,n);foe(over,"dimvarg",0,0);v.push(round(over.en.at(-1).hp),byte(over.en.at(-1))>1)}over.en=[];return v',[16,False,33,True])
    # krabban: skalet håller, yr efter rusning, och tar minst tre omgångar även med de starkaste krafterna
    r=pg.evaluate('''()=>{const ut={};for(const[namn,u]of Object.entries({svag:{tool:1,sk:[],eq:{hand:'jarnsvard'}},stark:{tool:2,sk:['seg','slag','vrede','blixt','virvel','ragnarok','stormvind'],rk:{slag:3,seg:3},eq:{hand:'barnyxa'}}})){
      alla();Object.assign(g,{tool:u.tool,sk:u.sk,rk:u.rk||{},eq:u.eq});g.fl.g1=g.fl.g2=1;use([...over.obj.values()].find(o=>o.t=='grotta'));P.x=10.5*TS;P.y=9*TS;const e=M.en.find(e=>e.t=='boss');skada(e,99,P.x,P.y);const skal=e.hp;let yr=0,f='',n=0;
      while(!e.still&&n++<18000){g.hp=9;/* knuffas boten ut ur salen går den tillbaka genom dörren */const ute=P.y>9.9*TS,dx=(ute?10.5*TS:e.x)-P.x,dy=(ute&&abs(dx)>4?P.y:e.y)-P.y,l=hypot(dx,dy);for(const k in keys)keys[k]=0;if(l>24||ute){keys[dx>0?'d':'a']=1;keys[dy>0?'s':'w']=1}keys[' ']=l<36?1:0;tick(1/60);if(e.st=='d'&&f!='d')yr++;f=e.st}
      for(const k in keys)keys[k]=0;ut[namn]=[skal,yr,round(n/60),!!e.still];close()}return ut}''')
    for n in r: kolla('krabban, '+n+' spelare',r[n][0]==60 and r[n][1]>=3 and r[n][2]<120 and r[n][3],r[n])
    b.close()
print('Allt fungerar' if not fel else 'Fel i: '+', '.join(fel))
raise SystemExit(bool(fel))
