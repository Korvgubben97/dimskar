"""Spelar igenom hela spelet med en robot: samla, bygga, smida, grottan, bossen, fyren och sparning.

Kör från projektets rot:  python3 tests/genomspel.py
Kräver:  pip install playwright && playwright install chromium
Skärmbilder sparas i tests/bilder/ (ligger inte i git).
"""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright
ROT=Path(__file__).resolve().parent.parent;SIDA=(ROT/'index.html').as_uri();BILD=Path(__file__).parent/'bilder';BILD.mkdir(exist_ok=True)
fel=[]
def kolla(namn,ok,varde=''):
    print('OK  ' if ok else 'FEL ',namn,varde)
    if not ok: fel.append(namn)
def prova(namn,test,js):
    """Kör ett steg i spelet och prövar svaret. Ett steg som går fel blir FEL, och nästa steg körs ändå."""
    try: v=pg.evaluate(js)
    except Exception as e: return kolla(namn,False,'skriptfel: '+str(e)[:300])
    try: ok=bool(test(v))
    except Exception as e: ok,v=False,[v,repr(e)]
    kolla(namn,ok,v)
# Math.random får ett fast frö, så att boten spelar likadant varje gång. Prova ett annat frö med DIMSKAR_SEED=123.
FRO=int(os.environ.get('DIMSKAR_SEED','1'))
SLUMP='''(()=>{let s=%d>>>0;Math.random=()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}})();'''%FRO
print('frö',FRO)
with sync_playwright() as p:
    b=p.chromium.launch()
    pg=b.new_page(viewport={'width':1100,'height':700})
    pg.on('console',lambda m:print('C',m.text[:300])); pg.on('pageerror',lambda e:kolla('inga skriptfel',False,str(e)[:300]))
    pg.route('https://**',lambda r:r.abort()); pg.add_init_script(SLUMP+'window.__test=1')
    pg.goto(SIDA)
    def shot(n): pg.evaluate('()=>{__g.tick(.016);__g.render()}'); pg.screenshot(path=BILD/(n+'.png'))
    pg.evaluate('()=>{for(let i=0;i<40;i++)__g.tick(.02)}'); shot('s1')
    pg.click('#plats1'); prova('gather',lambda v:v[1].get('ved',0)>=20 and v[1].get('granit',0)>=14,'''()=>{const G=__g,g=G.g,k=G.keys;let n=0;const clr=()=>{for(const i in k)k[i]=0};
      // riktig bot: plocka upp det som ligger nära, annars gå till närmaste nod och slå
      // slöjdbänk och handelsbod kostar tillsammans 20 ved och 13 granit
      // en sak eller nod som boten inte når (till exempel en sak som landat på en sten) hoppas över en stund, så att boten inte fastnar
      while((g.inv.ved||0)<20||(g.inv.granit||0)<14){if(++n>15000)break;clr();const sak=G.drops.find(d=>d.t>.5&&Math.hypot(d.x-G.P.x,d.y-G.P.y)<70&&!(d.skip>n));const t=!sak&&G.scan(G.HITTABLE,1.5);if(sak){const dx=sak.x-G.P.x,dy=sak.y+4-G.P.y;if(Math.abs(dx)>2)k[dx>0?'d':'a']=1;if(Math.abs(dy)>2)k[dy>0?'s':'w']=1;sak.tr=(sak.tr||0)+1;if(sak.tr>180){sak.skip=n+600;sak.tr=0}}else if(t)k[' ']=1;else{let b=null,bd=1e9;for(const o of G.over.obj.values()){if(!G.NODE[o.t])continue;const p=G.plots[Math.floor(o.y/PH)*5+Math.floor(o.x/PW)];if(!p||!g.own.includes(p.i))continue;const d=Math.hypot(o.x*16+8-G.P.x,o.y*16+8-G.P.y);if(d<bd&&!(o.skip>n)){bd=d;b=o}}if(b){const dx=b.x*16+8-G.P.x,dy=b.y*16+12-G.P.y;if(Math.abs(dx)>3)k[dx>0?'d':'a']=1;if(Math.abs(dy)>3)k[dy>0?'s':'w']=1;b.tr=(b.tr||0)+1;if(b.tr>240){b.skip=n+600;b.tr=0}}}G.tick(.0167)}clr();return [n/60,g.inv,g.lv,g.q,g.en]}''')
    shot('s2')
    prova('build',lambda v:all(v[0]),'''()=>{const G=__g,g=G.g;const near=k=>{const X=Math.floor(G.P.x/16),Y=Math.floor(G.P.y/16);for(let r=1;r<7;r++)for(let y=-r;y<=r;y++)for(let x=-r;x<=r;x++)if(G.okBuild(k,X+x,Y+y))return [X+x,Y+y];return null};
      // finns ingen plats inom räckhåll (fiskenätet behöver vatten) ställer sig boten på närmaste lediga land på egen ö där det går, och bygger därifrån
      const flytta=k=>{const fx=G.P.x,fy=G.P.y,s=[];for(let y=0;y<G.over.h;y++)for(let x=0;x<G.over.w;x++){const p=G.plots[Math.floor(y/PH)*5+Math.floor(x/PW)];if(p&&G.g.own.includes(p.i)&&G.over.tile[y*G.over.w+x]==1&&!G.blocked(x*16+8,y*16+12))s.push([Math.hypot(x*16+8-fx,y*16+12-fy),x,y])}s.sort((a,b)=>a[0]-b[0]);for(const[,x,y]of s){G.P.x=x*16+8;G.P.y=y*16+12;const q=near(k);if(q)return q}G.P.x=fx;G.P.y=fy;return null};
      const put=k=>{G.build=k;const q=near(k)||flytta(k);if(!q)return 0;G.build=k;G.place(q[0],q[1]);return G.over.obj.get(q[1]*G.over.w+q[0])?.t==k?1:0};
      const r=[put('slojd'),put('bod')];Object.assign(g.inv,{ved:80,granit:80,rep:9,vass:30,tackjarn:20,glas:9,malm:20,kol:20});g.sk.push('odlare','fiskare','prutare','tandare');r.push(put('assja'),put('rokeri'),put('odl'),put('lykta'),put('nat'));for(let i=0;i<90;i++)G.tick(.0167);return [r,g.q,g.st]}''')
    shot('s3')
    pg.click('[data-tab=bygg]');shot('s4');pg.click('[data-a=close]')
    pg.evaluate('()=>{__g.g.c=5000;Object.assign(__g.g.inv,{ved:999,granit:999,vass:99,rep:99,tackjarn:99,glas:99,barnsten:99});for(const k of "lbtagd"){const p=__g.plots.find(p=>p&&p.k==k);__g.buy(p);bridge(p)}/* spelaren bygger bryggorna själv; här läggs de direkt */for(let i=0;i<200;i++)__g.tick(.0167);}')
    pg.click('[data-tab=karta]');shot('s5');pg.click('[data-a=close]')
    pg.click('[data-tab=kunskap]');shot('s6');pg.click('[data-y=stang]')
    # gå till öster via bron
    prova('walk',lambda v:v[1]>=v[3]-.1,'''()=>{const G=__g;G.P.x=(3*PW-1)*16;G.P.y=(2*PH+MY+.8)*16;let n=0;G.keys.d=1;for(;n<600*OS&&G.P.x<(3*PW+6*OS)*16;n++){const t=G.scan(G.HITTABLE,1.2);G.keys[' ']=t?1:0;G.tick(.0167)}G.keys.d=0;G.keys[' ']=0;return [n,G.P.x/16,G.P.y/16,3*PW+6*OS]}'''); shot('s7')
    pg.evaluate('()=>{const G=__g;G.g.day=.8;const[hx,hy]=inP(G.plots[12],6,9);G.P.x=hx*16;G.P.y=hy*16;for(let i=0;i<500;i++){G.tick(.0167);G.g.day=.8}}'); shot('s8')
    # nattens fiender kan knuffa bort spelaren från ässjan, så boten går och plockar upp järnet där det ligger
    prova('forge',lambda v:v[1]>v[0],'''()=>{const G=__g;let o;for(const q of G.over.obj.values())if(q.t=="assja")o=q;G.open(o);document.querySelector('[data-a=make][data-n="5"]').click();G.close();const b=G.g.st.tackjarn||0;G.P.x=(o.x+1)*16;G.P.y=(o.y+3)*16;const k=G.keys;for(let i=0;i<1900;i++){for(const j in k)k[j]=0;const d=G.drops.find(d=>d.k=='tackjarn'&&d.t>.5);if(d){const dx=d.x-G.P.x,dy=d.y+4-G.P.y;if(Math.abs(dx)>2)k[dx>0?'d':'a']=1;if(Math.abs(dy)>2)k[dy>0?'s':'w']=1}G.tick(.0167)}for(const j in k)k[j]=0;return [b,G.g.st.tackjarn||0,G.g.q]}''')
    prova('cave',lambda v:v==['cave',6],'''()=>{const G=__g;G.g.hp=7;G.g.tool=2;G.use({t:"grotta"});for(let i=0;i<30;i++)G.tick(.0167);return [G.M.id,G.M.en.length]}'''); shot('s9')
    prova('cave2',lambda v:v[3].get('g1') and v[3].get('g2'),'''()=>{const G=__g,k=G.keys;let n=0;const clr=()=>{for(const i in k)k[i]=0};const goTo=(x,y)=>{clr();const dx=x-G.P.x,dy=y-G.P.y;if(Math.abs(dx)>3)k[dx>0?'d':'a']=1;if(Math.abs(dy)>3)k[dy>0?'s':'w']=1};
      let ox=0,oy=0,st=0,om=0,sida='';
      // står boten still framför en stenpelare går den åt sidan en stund och runt den
      while(!G.g.fl.g1&&n++<4000){G.g.hp=7;const e=G.M.en.find(e=>e.t!='boss');if(!e)break;goTo(e.x,e.y);if(Math.hypot(e.x-G.P.x,e.y-G.P.y)<22)k[' ']=1;else if(om>0){om--;k[sida]=1}else if(Math.hypot(G.P.x-ox,G.P.y-oy)<.3){if(++st>30){st=0;om=40;const v=Math.abs(e.x-G.P.x)>Math.abs(e.y-G.P.y);sida=v?(n%2?'s':'w'):(n%2?'d':'a')}}else st=0;ox=G.P.x;oy=G.P.y;G.tick(.0167)}const a=n;
      clr();const bowls=[...G.cave.obj.values()].filter(o=>o.t=='skal');let sol;for(let m=0;m<16;m++){const s=bowls.map(b=>b.on);for(let i=0;i<4;i++)if(m>>i&1)for(let j=0;j<4;j++)if(Math.abs(i-j)<2)s[j]=!s[j];if(s.every(v=>v))sol=m}for(let i=0;i<4;i++)if(sol>>i&1)G.hitObj(bowls[i]);
      G.P.x=10.5*16;G.P.y=9*16;n=0;return [G.M.id,a,sol,G.g.fl]}''')
    pg.evaluate('()=>{for(let i=0;i<170;i++){__g.g.hp=7;__g.tick(.0167)}}');shot('s10')
    prova('boss',lambda v:v[1]==1 and v[3].get('boss') and v[3].get('krabba')=='doda','''()=>{const G=__g,k=G.keys;let n=0;while(!G.M.en.some(e=>e.t=='boss'&&e.still)&&n++<6000){G.g.hp=7;const e=G.M.en.find(e=>e.t=='boss');for(const i in k)k[i]=0;/* knuffas boten ut ur salen går den tillbaka genom dörren */const ute=G.P.y>9.9*16,dx=(ute?10.5*16:e.x)-G.P.x,dy=(ute&&Math.abs(dx)>4?G.P.y:e.y)-G.P.y;if(Math.hypot(dx,dy)>24||ute){k[dx>0?'d':'a']=1;k[dy>0?'s':'w']=1}k[' ']=1;G.tick(.0167)}for(const i in k)k[i]=0;document.querySelector('[data-a=doda]').click();const bo=[...G.M.obj.values()].find(o=>o.t=='bo');G.use(bo);for(let i=0;i<300;i++)G.tick(.0167);return [n/60,G.g.inv.lins,G.M.id,G.g.fl]}''')
    prova('win',lambda v:v[0].get('win') and v[1]==13,'''()=>{const G=__g;G.use({t:"ut"});for(const c of "zsvkrm"){G.g.c=5000;Object.assign(G.g.inv,{ved:999,granit:999,vass:99,rep:99,tackjarn:99,glas:99,barnsten:99});const p=G.plots.find(p=>p&&p.k==c);G.buy(p);bridge(p)}const rs=[...G.over.obj.values()].filter(o=>o.t=='runa');for(const n of [2,0,3,1])G.hitObj(rs.find(r=>r.n==n));Object.assign(G.g.inv,{glas:9,tackjarn:9,rep:9});const f=[...G.over.obj.values()].find(o=>o.t=='fyr');G.P.x=(f.x+1)*16;G.P.y=(f.y+3.4)*16;for(let i=0;i<200;i++)G.tick(.0167);G.use(f);document.querySelector('[data-a=win]').click();for(let i=0;i<100;i++)G.tick(.0167);return [G.g.fl,G.g.own.length,G.g.q]}'''); shot('s11')
    prova('save',lambda v:v[0] and v[1]==v[2],'''()=>{const G=__g,a=[...G.over.obj.values()].filter(o=>!o.ref).length;G.save();const ok=G.load();return [ok,a,[...G.over.obj.values()].filter(o=>!o.ref).length,JSON.stringify(G.g).length]}''')
    pg.set_viewport_size({'width':390,'height':780}); pg.evaluate('()=>{for(let i=0;i<30;i++)__g.tick(.0167)}'); shot('s12'); pg.click('[data-tab=kunskap]'); shot('s13')
    c=b.new_context(viewport={'width':390,'height':780},has_touch=True,is_mobile=True,device_scale_factor=2);q=c.new_page();q.on('pageerror',lambda e:kolla('inga skriptfel',False,e));q.route('https://**',lambda r:r.abort());q.goto(SIDA);q.tap('#plats1');q.wait_for_timeout(700)
    q.dispatch_event('#bS','pointerdown',{'pointerId':5});q.wait_for_timeout(900);q.screenshot(path=BILD/'s14.png');b.close()
print('Allt fungerar' if not fel else 'Fel i: '+', '.join(fel))
raise SystemExit(bool(fel))
