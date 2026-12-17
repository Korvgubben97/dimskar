"""Provar att kombinationerna är hemliga, firas och gör det de ska.

Kör från projektets rot:  python3 tests/kombinationer.py
Kräver:  pip install playwright && playwright install chromium
Skärmbilder sparas i tests/bilder/ (ligger inte i git).
"""
from pathlib import Path
from playwright.sync_api import sync_playwright
ROT=Path(__file__).resolve().parent.parent;SIDA=(ROT/'index.html').as_uri();BILD=Path(__file__).parent/'bilder';BILD.mkdir(exist_ok=True)
fel=[]
def kolla(namn,ok,varde=''):
    print('OK  ' if ok else 'FEL ',namn,varde)
    if not ok: fel.append(namn)
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1100,'height':760});pg.on('pageerror',lambda e:kolla('inga skriptfel',False,e));pg.route('https://**',lambda r:r.abort());pg.add_init_script('window.__test=1;localStorage["dimskar-sprak"]="sv"')
    pg.goto(SIDA);pg.click('#plats1');T='()=>{for(let i=0;i<10;i++)__g.tick(.0167);__g.render()}'
    # Yggdrasil: Mästersmed sitter ihop med den lilla noden s2_3, som spelaren redan har
    pg.evaluate('()=>{__g.g.sp=1;__g.g.sk=["seg","slag","blixt","odlare","s2_1","tandare","s2_3"]}');pg.evaluate(T);pg.click('[data-tab=kunskap]')
    lack=(pg.evaluate('()=>KOMBO.filter(k=>document.getElementById("ygg").innerHTML.includes(k[3])||document.getElementById("ygg").innerHTML.includes(k[4])).map(k=>k[0])'))
    kolla('hemliga kombinationer läcker inte',lack==[],lack)
    dold=pg.evaluate('()=>{const e=document.querySelector(".yn[data-y=runsmed]");return e.classList.contains("dold")&&!e.innerHTML.includes("<img")&&!document.getElementById("ygg").innerHTML.includes(SK[2][10][1])}')
    kolla('djupa kunskaper är dolda',dold)
    pg.screenshot(path=BILD/'o1.png');pg.click('.yn[data-y=mastare]');pg.click('.yplus');print(pg.inner_text('.kort').split('\n')[:3]);pg.keyboard.press('Enter');pg.wait_for_timeout(900);print(pg.inner_text('.kort').split('\n'));pg.screenshot(path=BILD/'o2.png');pg.keyboard.press('Enter');print('stängt',not pg.is_visible('#fira'));pg.screenshot(path=BILD/'o3.png')
    kolla('poängen lades',pg.evaluate('()=>has("mastare")&&__g.g.sp==0'))
    steg=pg.evaluate('()=>{const g=__g.g,f=[g.sk,g.rk,g.hp];g.sp=3;g.sk=["seg"];g.rk={seg:1};const a=maxHp();plussa("seg");plussa("seg");const b=maxHp(),c=plussa("seg"),r=[a,b,rk("seg"),c,g.sp];[g.sk,g.rk,g.hp]=f;g.sp=0;return r}')
    kolla('kunskaper har tre steg',steg==[7,9,3,False,1],steg)
    pg.click('[data-y=stang]')
    r=pg.evaluate('''()=>{const g=__g.g,r={};const x=Math.floor(P.x/16),y=Math.floor(P.y/16);
      g.hp=5;let n0=blixtar.length,slag=0,max=0,utanfor=0;const org=hitObj;const p=plotAt(x,y);for(let i=0;i<3600;i++){const f=blixtar.length;step(1/60);if(blixtar.length>f){slag++;max=Math.max(max,blixtar.length-f);for(const b of blixtar.slice(f)){const e=b.v[b.v.length-1];if(plotAt(Math.floor(e[0]/16),Math.floor(e[1]/16))!=p)utanfor++}}}r.moln60s=slag;r.maxPerGang=max;r.utanfor=utanfor;
      const K=(a,b,f)=>{g.sk=[];const u=f();g.sk=[a,b];const m=f();return[u,m]};const tom=()=>{for(const[k,o]of[...over.obj])if(NODE[(o.ref||o).t])over.obj.delete(k)};
      r.guldblixt=[0,1].map(v=>{g.sk=v?['blixt','guldregn']:['blixt'];let n=0;for(let i=0;i<200;i++){tom();drops=[];put(over,x+3,y,{t:'tall',hp:99});blixtFran(P.x,P.y-40,at(x+3,y));n+=drops.filter(d=>d.k=='skarv').length}return n});
      r.stjarna=[0,1].map(v=>{g.sk=v?['tur','tvilling']:['tur'];tom();drops=[];const o=put(over,x+2,y,{t:'tall',hp:1e6});for(let i=0;i<400;i++)hitObj(o);return drops.length});
      r.stad=[0,1].map(v=>{g.sk=v?['dubbel','guldregn']:['dubbel'];tom();drops=[];const o=put(over,x+2,y,{t:'slojd',q:[0]},2);o.tm=9;step(.0001);rem(over,o);return drops.filter(d=>d.k=='skarv').length});
      r.eko=[0,1].map(v=>{g.sk=v?['rytm','dubbel']:['rytm'];tom();const o=put(over,x+1,y,{t:'tall',hp:100});P.tg=o;P.rytm=10;P.rytmT=1;over.en=[];strike();return 100-o.hp});
      r.yxa=[0,1].map(v=>{g.sk=v?['virvel','mastare']:['virvel'];tom();over.en=[];const o=put(over,x+2,y,{t:'tall',hp:100});for(let i=0;i<300;i++)step(1/60);return 100-o.hp});drops=[];blixtar=[];return r}''')
    kolla('åskmolnet slår ned',r['moln60s']>=6 and r['maxPerGang']<=2 and r['utanfor']==0,r)
    for n in ('guldblixt','stjarna','stad','eko','yxa'): kolla('kombination '+n,r[n][1]>r[n][0],r[n])
    pg.evaluate('''()=>{const g=__g.g;g.sk=['seg','slag','blixt','rytm','virvel','mastare'];const x=Math.floor(P.x/16),y=Math.floor(P.y/16);[['bjork',4,1],['granit',-3,-1],['tall',5,-1],['bjork',-4,2],['lingon',2,2]].forEach(([t,i,j])=>put(over,x+i,y+j,{t,hp:99}));step(.01);fl=[];moln.x=P.x-18;moln.y=P.y-48;blixtFran(moln.x,moln.y,at(x+4,y+1));moln.bl=.3;fl=[];__g.render()}''');pg.evaluate("()=>document.getElementById('msg').classList.remove('on')");pg.screenshot(path=BILD/'o4.png')
    for l in ['sv']:
        pg.evaluate('()=>{caveSet();M=cave;P.x=168;P.y=400;for(let i=0;i<600;i++){__g.g.hp=5;P.inv=1;step(1/60)}}');print('grotta ok',pg.evaluate('()=>M.id'))
    b.close()
print('Allt fungerar' if not fel else 'Fel i: '+', '.join(fel))
raise SystemExit(bool(fel))
