"""Provar danernas läger: landstigning, tillväxt, stöld, strid, slut, sparning och gamla sparningar.

Kör från projektets rot:  python3 tests/danerna.py
Kräver:  pip install playwright && playwright install chromium
"""
from pathlib import Path
from playwright.sync_api import sync_playwright
ROT=Path(__file__).resolve().parent.parent;SIDA=(ROT/'index.html').as_uri();BILD=Path(__file__).parent/'bilder';BILD.mkdir(exist_ok=True)
fel=[]
def kolla(namn,ok,varde=''):
    print('OK  ' if ok else 'FEL ',namn,varde)
    if not ok: fel.append(namn)
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1100,'height':700});pg.on('pageerror',lambda e:kolla('inga skriptfel',False,str(e)[:300]))
    pg.route('https://**',lambda r:r.abort());pg.add_init_script('window.__test=1;localStorage["dimskar-sprak"]="sv"');pg.goto(SIDA);pg.click('#plats1')
    def prova(namn,js,vill):
        try: v=pg.evaluate('()=>{'+js+'}')
        except Exception as e: v=str(e)[:400]
        kolla(namn,v==vill if not callable(vill) else bool(vill(v)),v)
    pg.evaluate('''()=>{window.alla=win=>{fresh();started=true;g.own=plots.filter(Boolean).map(p=>p.i);for(const p of plots)if(p){p.fog=0;bridge(p)}if(win){g.fl.win=1;g.fl.winDag=1;g.q=QU.length-1}};
      window.vanta=s=>{for(let i=0;i<s*60;i++){g.day=.2;tick(1/60)}};window.sluta=()=>{while(!$('fira').hidden)slutaFira();if(panel)close()};
      /* boten: går mot närmaste man i lägret och slår. vaja = går åt sidan när någon laddar ett hugg */
      window.slass=(L,vaja,odod,max=240)=>{const hem=[(L.x+.5)*TS,(L.y+4)*TS];[P.x,P.y]=hem;let n=0,svim=0,tr=0;const fore=g.t;while(danLager().includes(L)&&n++<max*60){g.day=.2;if(odod)g.hp=maxHp();const e=over.en.filter(e=>e.lag==L).sort((a,b)=>hypot(a.x-P.x,a.y-P.y)-hypot(b.x-P.x,b.y-P.y))[0];for(const k in keys)keys[k]=0;
          if(e){let dx=e.x-P.x,dy=e.y-P.y;const l=hypot(dx,dy);const hot=vaja&&(e.st=='k'||e.st=='l')&&e.t!='danb'&&l<60;if(hot)[dx,dy]=[-dy,dx];if(l>20||hot){if(abs(dx)>3)keys[dx>0?'d':'a']=1;if(abs(dy)>3)keys[dy>0?'s':'w']=1}if(l<30&&!hot)keys[' ']=1}
          const x=P.x,y=P.y;tick(1/60);if(hypot(P.x-x,P.y-y)>60){svim++;if(svim>5)break;[P.x,P.y]=hem}
          /* fastnar boten bakom ett tält ställs den vid elden */if(hypot(P.x-x,P.y-y)<.1&&!keys[' ']){if(++tr>90){tr=0;const e=over.en.find(e=>e.lag==L);if(e){P.x=e.x;P.y=e.y+14}}}else tr=0}
        for(const k in keys)keys[k]=0;return[round(n/60),svim,!danLager().includes(L)]};
      window.rustad=()=>{Object.assign(g,{tool:2,lv:30,sk:['seg','slag','vrede'],rk:{seg:3,slag:2},eq:{hand:'barnyxa',off:'jarnskold',hjalm:'barnhjalm',kropp:'brynja',skor:'jarnskor'}});g.hp=maxHp()};
      window.svag=()=>{Object.assign(g,{tool:1,lv:12,sk:['seg'],rk:{},eq:{hand:'jarnsvard',hjalm:'jarnhjalm'}});g.hp=maxHp()}}''')
    prova('inga daner innan fyren lyser','alla();for(let i=0;i<6;i++)nyDag();vanta(30);return danLager().length',0)
    prova('de landar en stund efter vinsten','alla(1);vanta(25);const L=danLager()[0];return[danLager().length,L.n,DANINTE.includes(L.k),[...over.obj.values()].filter(o=>o.t=="danl"&&!o.ref).length]',[1,1,False,2])
    prova('de landar aldrig på Hemskär, Fyrskär eller Varärjag','const s=new Set();for(let i=0;i<60;i++){for(const L of danLager())danRiv(L);g.fl.dan={l:[],s:0,vila:0};const L=danLanda(1);if(L)s.add(L.k)}return[s.size>4,[...DANINTE].some(k=>s.has(k))]',[True,False])
    prova('de river inget som är byggt','alla(1);const hus=[];for(const pl of plots)if(pl)for(let y=0;y<PH;y+=5)for(let x=0;x<PW;x+=6){const X=pl.x*PW+x,Y=pl.y*PH+y;if(land[Y*WW+X]==1&&!at(X,Y,over))hus.push(put(over,X,Y,{t:"lykta"}))}for(let i=0;i<8;i++){danDag()}return[hus.every(o=>at(o.x,o.y,over)==o),hus.length>50]',[True,True])
    prova('lägret växer varje morgon och tar skärv','alla(1);g.c=1000;danLanda(1);g.fl.dan.vila=9;const L=danLager()[0],v=[];for(let i=0;i<3;i++){nyDag();v.push(L.n,L.kvar,L.sk,L.byt)}return[...v,g.c]',[2,5,0,40,3,6,1,120,3,6,1,240,760])
    prova('slagna män är borta, och kommer inte tillbaka förrän i morgon','rustad();const L=danLager()[0];P.x=(L.x+.5)*TS;P.y=(L.y+6)*TS;vanta(.1);const a=over.en.filter(e=>e.lag==L).length;die(over.en.find(e=>e.t=="dan"));over.en=[];vanta(.1);const c=over.en.filter(e=>e.lag==L).length;nyDag();vanta(.1);return[a,c,over.en.filter(e=>e.lag==L).length]',[7,6,7])
    prova('sparas','save();const f=JSON.stringify(g.fl.dan),n=[...over.obj.values()].filter(o=>o.t=="danl"&&!o.ref).length;const ok=load();return[ok,JSON.stringify(g.fl.dan)==f,[...over.obj.values()].filter(o=>o.t=="danl"&&!o.ref).length==n&&n>10]',[True,True,True])
    prova('ett slaget läger ger allt tillbaka och lämnar inget kvar','const c=g.c,L=danLager()[0],byt=L.byt;for(const L of danLager()){P.x=(L.x+.5)*TS;P.y=(L.y+3)*TS;vanta(.1)}for(let i=0;i<20&&danLager().includes(L);i++){const e=over.en.find(e=>e.lag==L);if(e)die(e);else vanta(.1)}sluta();return[danLager().length,g.fl.dan.s,g.c-c>=byt,[...over.obj.values()].some(o=>o.t=="danl")]',[0,1,True,False])
    # varje dan går att nå och slå ihjäl med spelarens egna slag, på alla öar de landar på
    prova('alla daner går att nå och döda','rustad();const fel=[],n={dan:0,danb:0,dans:0};for(let v=0;v<30;v++){alla(1);rustad();const L=danLanda(1);L.n=3;danBygg(L);danFyll(L);P.x=(L.x+.5)*TS;P.y=(L.y+2.6)*TS;let k=0;while(danLager().includes(L)&&k++<12000){g.day=.2;g.hp=maxHp();g.en=100;const e=over.en.filter(e=>e.lag==L).sort((a,b)=>hypot(a.x-P.x,a.y-P.y)-hypot(b.x-P.x,b.y-P.y))[0];for(const q in keys)keys[q]=0;if(e){const sett=new Map(),s=(floor(P.y/TS))*WW+floor(P.x/TS),m=floor((e.y-1)/TS)*WW+floor(e.x/TS),ko=[s];sett.set(s,-1);for(let i=0;i<ko.length&&!sett.has(m);i++)for(const q of grannar(ko[i]))if(q>=0&&!sett.has(q)&&!solid(q%WW,floor(q/WW))){sett.set(q,ko[i]);ko.push(q)}if(!sett.has(m)&&hypot(e.x-P.x,e.y-P.y)>24){if(++e.onadd>240||!(e.onadd??=1)){fel.push([L.k,e.t,"onåbar"]);break}}else e.onadd=1;let q=m;while(sett.has(q)&&sett.get(q)!=s&&sett.get(q)!=-1)q=sett.get(q);const nara=hypot(e.x-P.x,e.y-P.y)<24,tx=nara?e.x:(q%WW+.5)*TS,ty=nara?e.y:(floor(q/WW)+.6)*TS;if(abs(tx-P.x)>1.5)keys[tx>P.x?"d":"a"]=1;if(abs(ty-P.y)>1.5)keys[ty>P.y?"s":"w"]=1;if(nara)keys[" "]=1}const fore=over.en.filter(e=>e.lag==L);tick(1/60);for(const e of fore)if(e.borta&&!e.rak){e.rak=1;n[e.t]++}}if(danLager().includes(L))fel.push([L.k,L.kvar,L.sk,over.en.filter(e=>e.lag==L).map(e=>e.t+round(e.hp)).join()]);sluta()}for(const q in keys)keys[q]=0;return[fel,n.dans]',[[],30])
    # hela följden: fem läger, fynden, och sedan seglar de hem
    pg.evaluate('()=>{alla(1);rustad();g.c=500}')
    r=pg.evaluate('''()=>{const v=[];for(let d=0;d<60&&!g.fl.dan?.slut;d++){nyDag();sluta();for(const L of[...danLager()])if(L.n>1||L.sist||d>50){const s=[L.n,!!L.sist,...slass(L,1)];v.push(s);sluta()}}return[v,!!g.fl.dan.slut,g.fl.dan.s,Object.keys(g.ut)]}''')
    kolla('hela följden',r[1] and r[2]==5 and len(r[0])==5 and r[0][-1][1] and 'danyxa' in r[3] and 'danskold' in r[3],r)
    pg.wait_for_timeout(2700);prova('de seglar hem och kommer inte tillbaka','const p=panel=="info"&&$("ph").textContent==tr("danSlutTitel");sluta();for(let i=0;i<9;i++)nyDag();vanta(25);return[p,danLager().length]',[True,0])
    # hur svårt är det? tio försök var
    for namn,rust,vaja in [('rustad som väjer','rustad',1),('rustad som står still','rustad',0),('svag som väjer','svag',1)]:
        r=pg.evaluate('''([rust,vaja])=>{const v=[];for(const steg of[1,3]){let vann=0,utan=0,tid=0;for(let i=0;i<10;i++){alla(1);window[rust]();const L=danLanda(1);L.n=steg;danBygg(L);danFyll(L);const s=slass(L,vaja);sluta();vann+=s[2]?1:0;utan+=s[2]&&!s[1]?1:0;tid+=s[0]}v.push([steg,'klarat',vann,'utan att svimma',utan,'sekunder',round(tid/10)])}return v}''',[rust,vaja]);print('    ',namn,r)
    # bilder
    for n in (1,2,3):
        pg.evaluate('''n=>{if(n==1){alla(1);rustad();window.L=danLanda(1)}L.n=n;danBygg(L);danFyll(L);P.x=(L.x+.5)*TS;P.y=(L.y+5.5)*TS;for(let j=-2;j<9;j++)for(let i=-6;i<7;i++){const o=at(L.x+i,L.y+j,over);if(o&&NODE[o.t])rem(over,o)}for(let i=0;i<45;i++){g.hp=maxHp();tick(1/60)}cam.x=P.x;cam.y=P.y-20;render()}''',n);pg.screenshot(path=BILD/f'dan{n}.png')
    pg.evaluate('()=>{g.day=.85;for(let i=0;i<40;i++){g.hp=maxHp();tick(1/60)}render()}');pg.screenshot(path=BILD/'dan-natt.png')
    pg.evaluate('()=>{open("karta");mapPick=L?plots.findIndex(p=>p?.k==L.k):0;g.fl.hh=["klockor"];draw()}');pg.screenshot(path=BILD/'dan-karta.png')
    b.close()
print('Allt fungerar' if not fel else 'Fel i: '+', '.join(fel))
raise SystemExit(bool(fel))
