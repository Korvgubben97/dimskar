"""Provar väckningen av öarna: kostnad, bonusar, gåvor, sparning och gamla sparningar.

Kör från projektets rot:  python3 tests/vackning.py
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
        except Exception as e: v=str(e)[:300]
        kolla(namn,v==vill,v)
    pg.evaluate('''()=>{window.alla=()=>{fresh();started=true;g.own=plots.filter(Boolean).map(p=>p.i);for(const p of plots)if(p){p.fog=0;bridge(p)}};
      window.sten=k=>[...over.obj.values()].find(o=>!o.ref&&o.t=='vacksten'&&o.id==k);window.sta=k=>{const o=sten(k);for(let j=-2;j<4;j++)for(let i=-2;i<3;i++){const q=at(o.x+i,o.y+j,over);if(q&&NODE[q.t])rem(over,q)}P.x=(o.x+.5)*TS;P.y=(o.y+1.9)*TS};
      window.E=()=>{const o=scan(anvandbar,2.1);if(o)use(o);return o?.t};window.knapp=()=>$('panel').querySelector('[data-a=vack]');
      window.rik=()=>{g.c=50000;for(const k in NAME)g.inv[k]=500;for(const k in VACK)for(const s of VACK[k].steg)if(s.utr)g.ut[s.utr]=1};
      window.vack3=k=>{sta(k);for(let i=0;i<3;i++){open(sten(k));knapp().click();while(!$('fira').hidden)slutaFira();close()}};alla()}''')
    prova('en sten på varje ö, på öns mark','return Object.keys(VACK).filter(k=>{const o=sten(k);return plotAt(o.x,o.y).k==k&&land[o.y*WW+o.x]==1}).length',13)
    prova('utan råd går det inte','sta("a");const t=E();return[t,panel?.t,knapp().disabled,vack("a")]',['vacksten','vacksten',True,0])
    prova('steg 1 kostar det som står','rik();draw();const s=VACK.a.steg[0],c=g.c,v=g.inv.vass,r=g.inv.rep;knapp().click();const f=!$("fira").hidden;slutaFira();return[vack("a"),c-g.c==s.skarv,v-g.inv.vass==s.c.vass,r-g.inv.rep==s.c.rep,f]',[1,True,True,True,True])
    prova('steg 3 kräver utrustningen i väskan','knapp().click();while(!$("fira").hidden)slutaFira();g.ut.vasskappa=0;draw();const a=knapp().disabled;g.ut.vasskappa=1;draw();knapp().click();while(!$("fira").hidden)slutaFira();const slut=!knapp();close();return[a,vack("a"),g.ut.vasskappa,slut]',[True,3,0,True])
    prova('gåvan hämtas vid stenen, högst tre morgnar','g.inv.fisk=0;E();const a=[g.inv.fisk,panel];for(let i=0;i<5;i++)nyDag();E();const c=g.inv.fisk;E();const o=!!panel;close();return[...a,c,o]',[4,None,16,True])
    prova('guldankan ger ork och följer med','g.en=20;P.x+=40;for(let i=0;i<240;i++){over.en=[];g.hp=9;tick(1/60)}return[g.en>=26,hypot(guldanka.x-P.x,guldanka.y-P.y)<40]',[True,True])
    prova('berget: slagen blir 2 hårdare','rik();const k=kraft();vack3("g");return[vack("g"),kraft()-k]',[3,2])
    prova('solstenen: 3 hjärtan till','rik();const h=maxHp();vack3("r");return[maxHp()-h,g.hp==maxHp()]',[3,True])
    prova('kraften på alla andra öar','alla();rik();const v=()=>[maxHp(),utr("skydd"),utr("mat"),utr("trad"),utr("xp"),utr("skada"),utr("fart"),utr("samla"),vackVerk()];const a=v();for(const k in VACK)if(vack(k)<3){rik();vack3(k);if(vack(k)!=3)return k}return v().map((x,i)=>round((x-a[i])*100)/100)',[5,.25,1,1,.5,5,.25,.5,1])
    prova('härden läker och fyrens öga slår','g.hp=3;foe(over,"dimling",P.x+60,P.y);const e=over.en.at(-1);e.hp=e.mx=900;for(let i=0;i<660;i++)tick(1/60);const r=[g.hp>=1,e.hp<900];over.en=[];return r',[True,True])
    prova('ön ger mer','const m=(v,k,t,s)=>{if(v)g.fl.vack=v;else delete g.fl.vack;g.sk=[];g.eq={};let n=0;const pl=hemPlot(k),[x,y]=inP(pl,8,7).map(floor);for(let i=0;i<300;i++){drops=[];const q=at(x,y,over);if(q)rem(over,q);const o=put(over,x,y,{t,hp:.1});g.tool=2;hitObj(o);n+=drops.filter(d=>d.k==s).length}drops=[];return n/300};const a=m(null,"a","vass","vass"),c=m({a:1},"a","vass","vass"),d=m({a:1},"b","vass","vass");return[a<1.8,c>3.2,d<1.8]',[True]*3)
    prova('sparas','g.fl.vack={a:3,g:2};g.fl.vackG={g:2};save();load();return[vack("a"),vack("g"),vack("r"),g.fl.vackG.g,Object.keys(VACK).filter(sten).length]',[3,2,0,2,13])
    prova('gammal sparning får stenarna','alla();for(const k in VACK)rem(over,sten(k));const n=[...over.obj.values()].filter(o=>!o.ref&&!NODE[o.t]).length;save();const ok=load();return[ok,[...over.obj.values()].filter(o=>!o.ref&&!NODE[o.t]).length-n,vackN()]',[True,13,0])
    prova('målrutan och kartan','rik();vack3("g");g.fl.win=1;g.fl.winDag=1;tick(1/60);dirty=1;hud();open("karta");mapPick=hemPlot("g").i;draw();const t=$("pb").textContent;close();return[$("qt").textContent.includes("1/13"),t.includes("väckt")]',[True,True])
    # alla texter finns på båda språken, och panelen ryms i mobilen
    prova('texter på båda språken','return["sv","en"].map(l=>["vackNamn","vackText"].every(t=>Object.keys(VACK).every(k=>TEXT[l][t][k]?.length==3)))',[True,True])
    pg.evaluate('()=>{alla();rik();g.day=.3}')
    for n in range(4):
        for k in 'Hablstgmvrkdz':
            pg.evaluate('''([k,n])=>{g.fl.vack={[k]:n};g.fl.vackG={[k]:n>1?1:0};over.en=[];sta(k);P.y+=14;cam.x=P.x;cam.y=P.y;for(let i=0;i<90;i++){over.en=[];tick(1/60)}render()}''',[k,n]);pg.screenshot(path=BILD/f'vack-{k}{n}.png')
    pg.evaluate('()=>{g.day=.85;for(let i=0;i<5;i++)tick(1/60);render()}');pg.screenshot(path=BILD/'vack-natt.png')
    pg.evaluate('()=>{g.day=.3;setLang("en");g.fl.vack={r:2};open(sten("r"))}');pg.screenshot(path=BILD/'vack-panel.png')
    pg.set_viewport_size({'width':390,'height':780});pg.evaluate('()=>{tick(1/60);render()}');pg.screenshot(path=BILD/'vack-mobil.png')
    pg.evaluate('()=>{tick(1/60);knapp().click()}');pg.wait_for_timeout(1500);pg.screenshot(path=BILD/'vack-fira.png')
    b.close()
print('Allt fungerar' if not fel else 'Fel i: '+', '.join(fel))
raise SystemExit(bool(fel))
