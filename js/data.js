/* ========== DATA ========== */
const NAME={ved:'Ved',granit:'Granit',lingon:'Lingon',vass:'Vass',malm:'Järnmalm',kol:'Kol',sand:'Sand',barnsten:'Bärnsten',potatis:'Potatis',fisk:'Fisk',tackjarn:'Tackjärn',glas:'Glas',rep:'Rep',rokt:'Rökt fisk',paj:'Lingonpaj',lins:'Fyrlins'};
const PRICE={ved:1,granit:1,lingon:2,vass:2,malm:4,kol:3,sand:2,barnsten:14,potatis:3,fisk:5,tackjarn:12,glas:10,rep:7,rokt:14,paj:20};
const FOOD={lingon:[8,0],potatis:[12,0],rokt:[45,1],paj:[70,2]};
const NODE={bjork:{hp:4,d:{ved:[2,3]},xp:2,s:1},tall:{hp:6,d:{ved:[3,5]},xp:3,s:1},granit:{hp:5,d:{granit:[2,3]},xp:2,s:1},lingon:{hp:1,d:{lingon:[1,3]},xp:1},vass:{hp:2,d:{vass:[1,3]},xp:1},jarn:{hp:8,d:{malm:[1,2],granit:[0,1]},xp:5,s:1},kolb:{hp:7,d:{kol:[2,3]},xp:4,s:1},sand:{hp:3,d:{sand:[2,3]},xp:2},barn:{hp:16,d:{barnsten:[1,2]},xp:12,s:1,tier:1}};
/* \u00ad i öarnas namn är osynliga brytpunkter, så att långa namn kan delas på kartan */
const ISL='..r...gls.dtHbk.vam...z..',DEF={
 H:{n:'Hem\u00adskär',g:['#7fb56a','#93c679','#6aa45c'],c:{bjork:5,granit:5,lingon:3,vass:1}},t:{n:'Trollö',g:['#5f9a67','#6fac72','#4f8a5c'],c:{tall:9,granit:2,lingon:2}},
 l:{n:'Sylt\u00adtoppen',g:['#8fa868','#a3b877','#7b9659'],c:{lingon:7,granit:2,bjork:2,vass:3}},b:{n:'Sand\u00adlådan',g:['#ead7a0','#f3e4b6','#dcc68b'],c:{sand:8,vass:2,granit:2}},a:{n:'Kvack\u00adholmen',g:['#86b86c','#99c97b','#70a55f'],c:{vass:8,bjork:4,lingon:1}},
 g:{n:'Gruvliga skäret',g:['#a89a94','#b7aaa2','#958783'],c:{jarn:6,kolb:5,granit:4}},m:{n:'Skrot\u00adhögen',g:['#a39096','#b3a1a4','#8f7d85'],c:{jarn:7,kolb:4,granit:3}},s:{n:'Klur\u00adskär',g:['#7fa88a','#90b898','#6c967b'],c:{granit:4,bjork:3,lingon:2}},
 v:{n:'Var\u00adär\u00adjag',g:['#679f62','#78b06d','#578f57'],c:{tall:6,lingon:4,granit:2}},r:{n:'Glitter\u00adbyxan',g:['#d8c08e','#e4cf9f','#c6ac7a'],c:{barn:4,sand:5,granit:3}},d:{n:'Nypö',g:['#8d8796','#9d97a4','#7b7586'],c:{granit:5,kolb:3,tall:1}},
 k:{n:'Skvaller\u00adskär',g:['#9fb07a','#b0c089','#8b9d69'],c:{barn:2,jarn:3,bjork:3}},z:{n:'Fyr\u00adskär',g:['#b39d98','#c3aea6','#9f8985'],c:{granit:5,barn:1,vass:2}}};
/* Priserna är 10 % högre sedan öarna blev dubbelt så stora (OS=2), så att spelet går lika fort som förut */
const LAND=[15,35,60,100,150,210,285,375,475,585,715,880];
const BLD={slojd:{n:'Slöjdbänk',w:2,c:{ved:8,granit:5},t:'Gör rep och bättre verktyg.'},bod:{n:'Handelsbod',w:2,c:{ved:12,granit:8},t:'Sälj det du samlat för skärv.'},assja:{n:'Ässja',w:2,c:{granit:18,ved:8},t:'Smälter malm, bränner kol och blåser glas.'},
 nat:{n:'Fiskenät',w:1,c:{rep:2,ved:4},t:'Ställs i vattnet. Fångar fisk på egen hand.',sk:'fiskare',water:1},rokeri:{n:'Rökeri',w:2,c:{ved:16,granit:8,tackjarn:2},t:'Lagar mat som ger mycket ork.',sk:'fiskare'},odl:{n:'Odlingslåda',w:1,c:{ved:6,vass:4},t:'Ger potatis om och om igen.',sk:'odlare'},
 lykta:{n:'Lykta',w:1,c:{tackjarn:1,glas:1,ved:2},t:'Håller dimlingar borta och får ön att växa snabbare.',sk:'tandare'},brygga:{n:'Brygga',w:1,c:{ved:3},t:'En gångbar ruta över vatten.',water:1}};
const REC={slojd:[{o:'rep',n:1,c:{vass:3},s:2},{tool:1,c:{tackjarn:4,rep:2,ved:8},n:'Järnhacka',t:'Dubbel kraft. Rår på bärnsten.'},{tool:2,c:{barnsten:6,tackjarn:4,rep:3},n:'Bärnstenshacka',t:'Fyra gånger kraften.'}],
 assja:[{o:'tackjarn',n:1,c:{malm:2,kol:1},s:5},{o:'glas',n:1,c:{sand:2,kol:1},s:5},{o:'kol',n:1,c:{ved:3},s:4}],rokeri:[{o:'rokt',n:1,c:{fisk:1,ved:1},s:5},{o:'paj',n:1,c:{lingon:4,potatis:1,ved:1},s:7}]};
/* Klasser: [namn, åtta passiva kunskaper som [id, namn, beskrivning, ikon]].
   Trädet är lika för alla klasser. Plats 4 och 5 är milstolpar och plats 8 är legendarisk (se RANG).
   Spelaren ser vad en kunskap gör när den går att nå (vägen dit är öppen). Resten är dolda. Id:n sparas, så byt inte namn på dem. */
const SK=[
 ['Bärsärk',['seg','Seglivad','+2 hjärtan','hj'],['slag','Hårda slag','Dubbel skada mot fiender','yxa'],['vrede','Vrede','Slår fortare när du har 2 hjärtan eller färre','flamma'],
  ['blixt','Tors blixt','Slag kan kasta en blixt som hoppar mellan allt i närheten','blixt'],['virvel','Virvelslag','Slår alla fiender runt om dig','yxa2'],
  ['blodtorst','Segerrus','Var femte besegrad fiende ger 1 hjärta','hj'],['taggar','Järnskinn','Skyddad längre efter en träff','skold'],['ragnarok','Ragnarök','Vart tionde slag skakar marken och krossar allt omkring dig','vag']],
 ['Strövare',['plockare','Plockare','Chans till +1 av allt du samlar','ved'],['magnet','Långa armar','Saker dras till dig på långt håll','magnet'],['simmare','Snabb','Spring 25 % fortare','stovel'],
  ['rytm','Arbetsrytm','Varje träff gör nästa slag lite snabbare','rytm'],['tur','Fullträff','Var fjärde träff gör trippel skada','klover'],
  ['uthallig','Uthållig','Varje slag kostar halva orken','rokt'],['gava','Skogens gåva','Det du fäller ger ibland ork tillbaka','lingon'],['skordare','Skördestorm','Det du fäller skadar allt som står intill','yxa1']],
 ['Smed',['odlare','Odlare','Ritning: odlingslåda','potatis'],['fiskare','Fiskare','Ritningar: fiskenät och rökeri','fisk'],['tandare','Lykttändare','Ritning: lykta','glas'],
  ['dubbel','Säker hand','Chans att få en extra när du tillverkar något','rep'],['mastare','Mästersmed','Din hacka slår 1 hårdare','hammare'],
  ['flink','Flinka händer','Verkstäder arbetar dubbelt så snabbt','tackjarn'],['atervinn','Inget spill','Ibland kostar en tillverkning ingenting','granit'],['eldglod','Evig glöd','En färdig sak kan göra klart hela kön på en gång','flamma']],
 ['Köpman',['prutare','Prutare','Nya öar kostar 20 % mindre','skarv'],['kramare','Krämare','Sälj för 50 % mer','skarv'],['fynd','Skattletare','Ibland ligger det skärv i träd och stenar','barnsten'],
  ['tvilling','Tvillinglycka','Saker du plockar upp kan dubbleras','tvilling'],['guldregn','Guldregn','En försäljning kan ge dubbelt betalt','guld'],
  ['ranta','Ränta','Varje morgon växer dina skärv lite','skarv'],['matglad','Matsäck','Mat ger 50 % mer ork','paj'],['jarl','Jarl','Allt på dina öar växer fortare','krona']]];
/* vilka kunskaper som öppnar varje plats i trädet (nummer i listan ovan, tomt = från start) */
const KRAV=[,[],[1],[1],[2],[3],[4],[5],[6,7]];
/* platsens rang: 0 = vanlig, 1 = milstolpe, 2 = legendarisk. Styr ramen och firandet */
const RANG=[,0,0,0,1,1,0,0,2];
/* Kombinationer: [id, kunskap, kunskap, namn, beskrivning]. Vaknar när spelaren har båda milstolparna.
   Effekterna finns i kombo.js */
const KOMBO=[
 ['askmoln','blixt','rytm','Åskmolnet','Ett litet moln följer dig och slår ned i slumpade saker på ön'],
 ['yxvirvel','virvel','mastare','Yxvirveln','En yxa kretsar runt dig och hugger allt den möter'],
 ['stjarna','tur','tvilling','Lyckostjärnan','Varje fullträff släpper ett slumpat föremål'],
 ['stad','dubbel','guldregn','Gyllene städet','Allt du tillverkar ger också skärv'],
 ['guldblixt','blixt','guldregn','Guldblixten','Det dina blixtar träffar kan släppa skärv'],
 ['eko','rytm','tvilling','Ekoslaget','I full rytm träffar varje slag två gånger']];
/* klassens färger: [ljus, mörk]. Vikingen får samma färg på kolten */
const KFARG=[['#a83246','#6b1c2e'],['#3d7f49','#245433'],['#9a5f26','#633a14'],['#6d4ca6','#452d73']];
const QU=[['Samla 8 ved och 5 granit. Håll ned musknappen eller mellanslag.',()=>g.inv.ved>=8&&g.inv.granit>=5||g.st.slojd,5],['Öppna Bygg och ställ ut en slöjdbänk.',()=>g.st.slojd,5],['Bygg en handelsbod.',()=>g.st.bod,8],['Sälj varor i boden och köp din första ö på kartan.',()=>g.own.length>1,10],
 ['Ta reda på var det finns järnmalm och kol.',()=>g.st.malm>0,15],['Bygg en ässja och smält 4 tackjärn.',()=>g.st.tackjarn>=4,20],['Slöjda en järnhacka vid slöjdbänken.',()=>g.tool>0,30],['Lös runornas gåta på Klurskär.',()=>g.fl.runes,50],['Hitta fyrlinsen i grottan på Nypö.',()=>g.fl.boss,80],
 ['Laga Stora fyren på Fyrskär.',()=>g.fl.win,0],['Skärgården lyser igen. Utforska fritt!',()=>0,0]];
const ORDER=[2,0,3,1],GL=['trekant','ring','fyrkant','kryss'];
