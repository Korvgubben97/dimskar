/* ========== DATA ========== */
const NAME={ved:'Ved',trollved:'Trollved',granit:'Granit',lingon:'Lingon',svamp:'Kantareller',vass:'Vass',malm:'Järnmalm',kol:'Kol',sand:'Sand',barnsten:'Bärnsten',potatis:'Potatis',fisk:'Fisk',tackjarn:'Tackjärn',glas:'Glas',rep:'Rep',rokt:'Rökt fisk',paj:'Lingonpaj',lins:'Fyrlins',honung:'Honung',mjod:'Mjöd'};
const PRICE={ved:1,trollved:30,granit:1,lingon:2,svamp:4,vass:2,malm:4,kol:3,sand:2,barnsten:14,potatis:3,fisk:5,tackjarn:12,glas:10,rep:7,rokt:14,paj:20,honung:7,mjod:24};
const FOOD={lingon:[8,0],svamp:[14,0],potatis:[12,0],rokt:[45,1],paj:[70,2],honung:[20,0],mjod:[80,2]};
const NODE={bjork:{hp:5,d:{ved:[1,2]},xp:2,s:1},tall:{hp:7,d:{ved:[2,3]},xp:3,s:1},trolltall:{hp:16,d:{ved:[3,5]},xp:7,s:1,sall:{trollved:.01}},granit:{hp:6,d:{granit:[1,2]},xp:2,s:1},lingon:{hp:1,d:{lingon:[1,2]},xp:1},svamp:{hp:1,d:{svamp:[1,2]},xp:1},vass:{hp:2,d:{vass:[1,2]},xp:1},jarn:{hp:10,d:{malm:[1,1],granit:[0,1]},xp:5,s:1},kolb:{hp:8,d:{kol:[1,2]},xp:4,s:1},sand:{hp:3,d:{sand:[1,2]},xp:2},barn:{hp:18,d:{barnsten:[1,1]},xp:12,s:1,tier:1}};
/* \u00ad i öarnas namn är osynliga brytpunkter, så att långa namn kan delas på kartan */
const ISL='..r...gls.dtHbk.vam...z..',DEF={
 H:{n:'Hem\u00adskär',g:['#7fb56a','#93c679','#6aa45c'],c:{bjork:5,granit:5,lingon:3,vass:1}},t:{n:'Trollö',g:['#5f9a67','#6fac72','#4f8a5c'],c:{trolltall:16,tall:3,granit:2,lingon:2,svamp:3}},
 l:{n:'Sylt\u00adtoppen',g:['#8fa868','#a3b877','#7b9659'],c:{lingon:7,granit:2,bjork:2,vass:3}},b:{n:'Sand\u00adlådan',g:['#ead7a0','#f3e4b6','#dcc68b'],c:{sand:8,vass:2,granit:2}},a:{n:'Kvack\u00adholmen',g:['#86b86c','#99c97b','#70a55f'],c:{vass:8,bjork:4,lingon:1}},
 g:{n:'Gruvliga skäret',g:['#a89a94','#b7aaa2','#958783'],c:{jarn:6,kolb:5,granit:4}},m:{n:'Skrot\u00adhögen',g:['#a39096','#b3a1a4','#8f7d85'],c:{jarn:7,kolb:4,granit:3}},s:{n:'Klur\u00adskär',g:['#7fa88a','#90b898','#6c967b'],c:{granit:4,bjork:3,lingon:2}},
 v:{n:'Var\u00adär\u00adjag',g:['#679f62','#78b06d','#578f57'],c:{tall:6,lingon:4,granit:2}},r:{n:'Glitter\u00adbyxan',g:['#d8c08e','#e4cf9f','#c6ac7a'],c:{barn:4,sand:5,granit:3}},d:{n:'Nypö',g:['#8d8796','#9d97a4','#7b7586'],c:{granit:5,kolb:3,tall:1}},
 k:{n:'Skvaller\u00adskär',g:['#9fb07a','#b0c089','#8b9d69'],c:{barn:2,jarn:3,bjork:3}},z:{n:'Fyr\u00adskär',g:['#b39d98','#c3aea6','#9f8985'],c:{granit:5,barn:1,vass:2}}};
/* Priserna är 10 % högre sedan öarna blev dubbelt så stora (OS=2), så att spelet går lika fort som förut */
const LAND=[15,35,60,110,190,310,480,720,1050,1450,1950,2600];
/* material som varje ö kostar utöver skärv, i samma ordning som LAND. Tackjärn, glas och bärnsten krävs först när
   man har fått tag i dem någon gång. Innan dess kostar ön granit i stället (se landMat i varld.js) */
const LANDMAT=[{ved:10},{ved:15,granit:8},{ved:20,granit:12,vass:6},{ved:25,granit:15,rep:3},{granit:20,rep:5,tackjarn:2},{ved:35,rep:6,tackjarn:4},
 {granit:60,tackjarn:6,glas:2},{ved:90,rep:8,glas:4},{ved:60,granit:60,tackjarn:10,glas:4,rep:8},{granit:80,tackjarn:12,barnsten:2},{ved:120,granit:40,glas:6,barnsten:4},{ved:100,granit:100,tackjarn:16,glas:8,barnsten:6}];
const BLD={slojd:{n:'Slöjdbänk',w:2,c:{ved:8,granit:5},t:'Gör rep och bättre verktyg.'},bod:{n:'Handelsbod',w:2,c:{ved:12,granit:8},t:'Sälj det du samlat för skärv.'},assja:{n:'Ässja',w:2,c:{granit:18,ved:8},t:'Smälter malm, bränner kol och blåser glas.'},
 nat:{n:'Fiskenät',w:1,c:{rep:2,ved:4},t:'Ställs i vattnet. Fångar fisk på egen hand.',sk:'fiskare',water:1},rokeri:{n:'Rökeri',w:2,c:{ved:16,granit:8,tackjarn:2},t:'Lagar mat som ger mycket ork.',sk:'fiskare'},odl:{n:'Odlingslåda',w:1,c:{ved:6,vass:4},t:'Ger potatis om och om igen.',sk:'odlare'},
 vag:{n:'Väg',w:1,c:{granit:2},t:'En grusad väg. Du går fortare på den.'},lykta:{n:'Lykta',w:1,c:{tackjarn:1,glas:1,ved:2},t:'Håller dimlingar borta och får ön att växa snabbare.',sk:'tandare'},brygga:{n:'Brygga',w:1,c:{ved:1},t:'En gångbar ruta över vatten.',water:1},
 vedbod:{n:'Vedbod',w:2,c:{ved:20,granit:6},t:'Träd på den här ön ger 1 ved extra.'},stenbod:{n:'Stenhuggarbod',w:2,c:{granit:20,ved:10},t:'Sten, malm och kol på den här ön ger 1 extra.'},
 langhus:{n:'Långhus',w:2,c:{ved:40,granit:20,rep:4},t:'+1 hjärta. Står du nära fylls orken på av sig själv.'},
 runverk:{n:'Runverkstad',w:2,c:{granit:30,ved:20,tackjarn:6,glas:2},t:'Väcker en järnträl som hugger träd och sten på ön och bär det till förrådshuset. Verkstaden rymmer själv 20 saker.'},
 bikupa:{n:'Bikupa',w:1,c:{ved:10,vass:6},t:'Bina gör honung av sig själva. Honung säljs dyrt och blir mjöd i rökeriet.'},
 utkikstorn:{n:'Utkikstorn',w:2,c:{ved:30,granit:10,rep:3},t:'Visar var malm, bärnsten och kistor finns på öarna runt omkring.'},
 bastu:{n:'Bastu',w:2,c:{ved:30,granit:15,tackjarn:2},t:'Står du nära läker du ett hjärta i taget.'},
 forrad:{n:'Förrådshus',w:2,c:{ved:30,granit:15,rep:3},t:'Järnträlarna lämnar här det de fäller och slår. Öppna och ta det du vill ha.'}};
/* Byggnadernas kategorier, som flikar i Bygg. Namnen står i sprak.js (kat). En byggnad som saknas här syns bara under Alla */
const KATER=['prod','mat','handel','hem','on'],
 BKAT={slojd:'prod',assja:'prod',rokeri:'prod',runverk:'prod',odl:'mat',nat:'mat',bikupa:'mat',bod:'handel',forrad:'handel',vedbod:'hem',stenbod:'hem',langhus:'hem',bastu:'hem',brygga:'on',vag:'on',lykta:'on',utkikstorn:'on'};
/* Verkstäder kan byggas ut till nivå 3. NIVA[byggnad] = [kostnad för nivå 2, kostnad för nivå 3].
   Verkstäder arbetar 1,5 och 2 gånger så snabbt, boden betalar 15 och 30 % mer och runverkstaden väcker 2 och 3 järnträlar och förrådshuset rymmer 200 och 400 saker. Utrustning av järn kräver ässja nivå 2 och av bärnsten nivå 3 */
const NIVA={slojd:[{ved:25,granit:10,rep:4},{ved:40,tackjarn:6,rep:8}],assja:[{granit:30,ved:10,tackjarn:4},{granit:50,tackjarn:10,glas:4}],
 rokeri:[{ved:30,granit:15,tackjarn:3},{ved:40,tackjarn:6,glas:3}],bod:[{ved:30,granit:20,rep:4},{ved:40,tackjarn:6,glas:4}],
 runverk:[{granit:30,tackjarn:8,glas:3},{tackjarn:12,glas:4,barnsten:4}],forrad:[{ved:40,granit:25,tackjarn:4},{ved:60,tackjarn:10,glas:3}]},NFART=[1,1.5,2],NPRIS=[1,1.15,1.3];
/* Hur många saker förrådshuset rymmer på nivå 1, 2 och 3, och hur många runverkstaden själv rymmer */
const FORRAD=[100,200,400],VERKLAGER=20;
const REC={slojd:[{o:'rep',n:1,c:{vass:3},s:2},{tool:1,c:{tackjarn:4,rep:2,ved:8},n:'Järnhacka',t:'Dubbel kraft. Rår på bärnsten.'},{tool:2,c:{barnsten:6,tackjarn:4,rep:3},n:'Bärnstenshacka',t:'Fyra gånger kraften.'}],
 assja:[{o:'tackjarn',n:1,c:{malm:2,kol:1},s:5},{o:'glas',n:1,c:{sand:2,kol:1},s:5},{o:'kol',n:1,c:{ved:3},s:4}],rokeri:[{o:'rokt',n:1,c:{fisk:1,ved:1},s:5},{o:'paj',n:1,c:{lingon:4,potatis:1,ved:1},s:7},{o:'mjod',n:1,c:{honung:2,ved:1},s:6}]};
/* Klasser: [namn, tolv passiva kunskaper som [id, namn, beskrivning, ikon]].
   Trädet är lika för alla klasser. Plats 4, 5, 10 och 11 är milstolpar och plats 12 är legendarisk (se RANG).
   Platserna 8 till 11 kom till senare. Den legendariska låg förut på plats 8, men id:t är detsamma.
   Spelaren ser vad en kunskap gör när den går att nå (vägen dit är öppen). Resten är dolda. Id:n sparas, så byt inte namn på dem.
   [a|b|c] i texten betyder tre steg: värdet för steg 1, 2 och 3. Var kunskaperna sitter i trädet står i yggdrasil.js */
const SK=[
 ['Bärsärk',['seg','Seglivad','[+2|+3|+4] hjärtan','hj'],['slag','Hårda slag','[×2|×2,5|×3] skada mot fiender','yxa'],['vrede','Vrede','Slagen tar [40|50|60] % kortare tid när du har 2 hjärtan eller färre','flamma'],
  ['blixt','Tors blixt','Slag kan kasta en blixt som hoppar mellan allt i närheten','blixt'],['virvel','Virvelslag','Slår alla fiender runt om dig','yxa2'],
  ['blodtorst','Segerrus','Var [femte|fjärde|tredje] besegrad fiende ger 1 hjärta','hj'],['taggar','Järnskinn','Skyddad [2|2,5|3] gånger så länge efter en träff','skold'],
  ['mjod','Mjödhornet','Varje besegrad fiende ger [15|25|35] ork','horn'],['skoldmo','Sköldmö','[25|32|40] % chans att parera en träff','skold'],
  ['bersark','Bärsärkargång','Besegrar du en fiende slår du dubbelt så hårt i 6 sekunder','flamma'],['valkyria','Valkyrian','En valkyria räddar dig när du svimmar. Högst en gång var tredje minut','vinge'],
 ['ragnarok','Ragnarök','Vart tionde slag skakar marken och krossar allt omkring dig','vag']],
 ['Strövare',['plockare','Plockare','[50|70|90] % chans till +1 av allt du samlar','ved'],['magnet','Långa armar','Du plockar upp saker på [2,4|3|3,8] gånger så långt håll','magnet'],['simmare','Snabb','Spring [25|35|45] % fortare','stovel'],
  ['rytm','Arbetsrytm','Varje träff gör nästa slag lite snabbare','rytm'],['tur','Fullträff','Var fjärde träff gör trippel skada','klover'],
  ['uthallig','Uthållig','Varje slag kostar [hälften|40 %|30 %] av orken','rokt'],['gava','Skogens gåva','Det du fäller ger ork tillbaka [15|22|30] % av gångerna','lingon'],
  ['lattfot','Lätta fötter','Du saktar inte ned när du slår','stovel'],['ekorre','Ekorrens flit','Allt du plockar upp ger [1|2|3] erfarenhet','ved'],
  ['stormvind','Stormvind','Varje slag blåser en vindpust tre rutor framåt som träffar allt i vägen','vind'],['skordefest','Skördefest','Var femtonde sak du fäller släpper tre gånger så mycket','potatis'],
 ['skordare','Skördestorm','När ett träd eller en sten går sönder får träd och stenar upp till två rutor bort en dubbel träff','yxa1']],
 ['Smed',['odlare','Odlare','Ritning: odlingslåda','potatis'],['fiskare','Fiskare','Ritningar: fiskenät och rökeri','fisk'],['tandare','Lykttändare','Ritning: lykta','glas'],
  ['dubbel','Säker hand','Chans att få en extra när du tillverkar något','rep'],['mastare','Mästersmed','Din hacka slår 1 hårdare','hammare'],
  ['flink','Flinka händer','Verkstäder arbetar [2|2,5|3] gånger så snabbt','tackjarn'],['atervinn','Inget spill','[20|30|40] % chans att en tillverkning inte kostar något','granit'],
  ['gesall','Gesällprov','Utrustning kostar [50|60|70] % mindre att tillverka','tackjarn'],['hardat','Härdat stål','Utrustningens bonusar blir [50|75|100] % starkare','skold'],
  ['runsmed','Runsmed','Varje sak du har på dig gör dina slag 1 hårdare','runa'],['mastarverk','Mästerverk','Var femte sak från en verkstad blir tre','lins'],
 ['eldglod','Evig glöd','En färdig sak kan göra klart hela kön på en gång','flamma']],
 ['Köpman',['prutare','Prutare','Nya öar kostar [10|15|20] % mindre','skarv'],['kramare','Krämare','Sälj för [25|50|75] % mer','skarv'],['fynd','Skattletare','Träd och stenar har [10|15|20] % chans att ge skärv','barnsten'],
  ['tvilling','Tvillinglycka','Saker du plockar upp kan dubbleras','tvilling'],['guldregn','Guldregn','En försäljning kan ge dubbelt betalt','guld'],
  ['ranta','Ränta','Varje morgon växer dina skärv med [5|7|9] %, högst [40|60|80]','skarv'],['matglad','Matsäck','Mat ger [50|75|100] % mer ork','paj'],
  ['kapare','Kaparbrev','Fiender tappar [2|3|4] gånger så mycket skärv','skarv'],['tull','Tullfrihet','Byggnader kostar [15|25|35] % mindre','guld'],
  ['handelsflotta','Handelsflottan','Varje morgon kommer ett skepp med 10 skärv för varje ö du äger','skepp'],['guldfeber','Guldfeber','Dina slag blir 1 hårdare för varje 100 skärv du har, upp till 5','guld'],
 ['jarl','Jarl','Allt på dina öar växer fortare','krona']],
 /* Runmästare: gör runverkstadens järnträlar bättre. Trälarna byggs fortfarande i runverkstaden */
 ['Runmästare',['oljad','Oljade leder','Järnträlarna går [15|25|35] % fortare','stovel'],['starka','Starka armar','Järnträlarna hugger [1|2|3] hårdare','hammare'],['barkorg','Bärkorg','Järnträlarna bär [8|10|12] saker i stället för 6','ved'],
  ['snabbladd','Snabbladdning','Järnträlarna laddar upp batterierna på halva tiden','gnista'],['extratral','Fjärde trälen','Varje runverkstad väcker en järnträl till','tral'],
  ['storbatteri','Stora batterier','Järnträlarna arbetar [25|30|35] sekunder innan de vilar','gnista'],['trallycka','Trälens lycka','[10|20|30] % chans att det trälarna fäller ger dubbelt','klover'],
  ['gnistor','Lärande runor','Varje sak trälarna bär hem ger [1|2|3] erfarenhet','runa'],['bergtral','Bergträl','Järnträlarna rår på malm och bärnsten även om din hacka inte gör det','tral'],
  ['tralvakt','Järnvakten','Järnträlarna slår dimlingar och krabbor som kommer nära dem','skold'],['runsand','Runkärra','Järnträlarna drar en kärra och bär dubbelt så mycket per tur till förrådet','runa'],
 ['evig','Evig gnista','Järnträlarna behöver aldrig vila','gnista']]];
/* platsens rang: 0 = vanlig, 1 = milstolpe, 2 = legendarisk. Styr ramen och firandet */
const RANG=[,0,0,0,1,1,0,0,0,0,1,1,2];
/* Kombinationer: [id, kunskap, kunskap, namn, beskrivning]. Vaknar när spelaren har båda milstolparna.
   Varje milstolpe ingår i högst två kombinationer, så att det inte vaknar många på en gång (Cristian, 2026-12-16).
   Effekterna finns i kombo.js */
const KOMBO=[
 ['askmoln','blixt','mastare','Åskmolnet','Ett litet moln följer dig och slår ned i slumpade saker på ön'],
 ['yxvirvel','virvel','mastare','Yxvirveln','En yxa kretsar runt dig och hugger allt den möter'],
 ['stjarna','tur','tvilling','Lyckostjärnan','Varje fullträff släpper ett slumpat föremål'],
 ['stad','dubbel','guldregn','Gyllene städet','Allt du tillverkar ger också skärv'],
 ['guldblixt','blixt','guldregn','Guldblixten','Det dina blixtar träffar kan släppa skärv'],
 ['eko','rytm','dubbel','Ekoslaget','I full rytm träffar varje slag två gånger'],
 ['fenrir','bersark','runsmed','Fenrisulven','Under bärsärkargång kastar varje slag en blixt'],
 ['valhall','valkyria','virvel','Valhalls port','När valkyrian räddar dig slår en storm ned alla fiender omkring dig'],
 ['tromb','stormvind','bersark','Tromben','Vindpusten blåser åt alla fyra håll'],
 ['askvind','stormvind','valkyria','Åskvinden','Vindpusten slutar med en blixt'],
 ['skordemane','skordefest','rytm','Skördemånen','I full rytm blir var femte sak du fäller en skördefest'],
 ['guldskord','skordefest','guldfeber','Gyllene skörden','Skördefesten släpper också en hög skärv'],
 ['runlycka','runsmed','tur','Runornas lycka','Fullträffar gör fem gånger skadan i stället för tre'],
 ['volund','mastarverk','handelsflotta','Völunds smedja','Verkstäder arbetar fyra gånger så snabbt'],
 ['tvillingskepp','handelsflotta','tvilling','Tvillingskeppen','Två skepp kommer varje morgon'],
 ['midas','guldfeber','mastarverk','Midasslaget','Varje slag mot träd och sten kan släppa skärv']];
/* klassens färger: [ljus, mörk]. Vikingen får samma färg på kolten */
const KFARG=[['#a83246','#6b1c2e'],['#3d7f49','#245433'],['#9a5f26','#633a14'],['#6d4ca6','#452d73'],['#2f86a8','#1b5068']];
/* mål: [text, när det är klart, skärv i belöning, och grotta om målet hör till grottan (då syns det i grottan)] */
const QU=[['Samla 8 ved och 5 granit. Håll ned musknappen eller mellanslag.',()=>g.inv.ved>=8&&g.inv.granit>=5||g.st.slojd,5],['Öppna Bygg och ställ ut en slöjdbänk.',()=>g.st.slojd,5],['Bygg en handelsbod.',()=>g.st.bod,8],['Sälj varor i boden och köp din första ö på kartan.',()=>g.own.length>1,10],
 ['Ta reda på var det finns järnmalm och kol.',()=>g.st.malm>0,15],['Bygg en ässja och smält 4 tackjärn.',()=>g.st.tackjarn>=4,20],['Slöjda en järnhacka vid slöjdbänken.',()=>g.tool>0,30],['Lös runornas gåta på Klurskär.',()=>g.fl.runes,50],['Hitta fyrlinsen i grottan på Nypö.',()=>g.fl.boss,80,'grotta'],
 ['Laga Stora fyren på Fyrskär.',()=>g.fl.win,0],['Skärgården lyser igen. Utforska fritt!',()=>0,0]];
const ORDER=[2,0,3,1],GL=['trekant','ring','fyrkant','kryss'];
/* ========== UTRUSTNING ==========
   Platser på vikingen. Ring finns två gånger: ring1 och ring2 tar båda en ring.
   UTR: id: {n namn, p plats, w verkstad, c kostnad, b bonus, f färg på vikingen}. Id:n sparas, så byt inte namn på dem.
   Bonusar (summeras över allt man har på sig, se utr() i varld.js):
   skada = mer skada mot fiender, hj = fler hjärtan, skydd = chans att parera en träff, fart = springa fortare,
   ork = slag kostar mindre ork, samla = chans till +1 när man samlar, salj = sälja dyrare, xp = mer erfarenhet, mat = mat ger mer ork,
   trad = träd tar mer skada (0.5 = 50 % mer) */
const PLATS=['hand','off','hjalm','kropp','mantel','balte','skor','ring1','ring2','amulett'];
const PNAMN={hand:'Huvudhand',off:'Andra handen',hjalm:'Hjälm',kropp:'Rustning',mantel:'Mantel',balte:'Bälte',skor:'Skor',ring1:'Ring',ring2:'Ring',amulett:'Amulett'};
const UTR={
 trasvard:{n:'Träsvärd',p:'hand',w:'slojd',c:{ved:8,rep:1},b:{skada:1},f:'#c08a52'},
 traskold:{n:'Träsköld',p:'off',w:'slojd',c:{ved:10,rep:2},b:{skydd:.15},f:'#a8703f'},
 repbalte:{n:'Repbälte',p:'balte',w:'slojd',c:{rep:3,vass:4},b:{ork:.1},f:'#b48a5a'},
 vasskappa:{n:'Vasskappa',p:'mantel',w:'slojd',c:{vass:12,rep:2},b:{fart:.1},f:'#b7a557'},
 naverskor:{n:'Näverskor',p:'skor',w:'slojd',c:{ved:6,vass:6,rep:1},b:{fart:.1},f:'#c9a77a'},
 lingonband:{n:'Lingonband',p:'amulett',w:'slojd',c:{lingon:10,rep:2},b:{mat:.3},f:'#d8433a'},
 /* ligger i danernas läger och går inte att tillverka (w saknas) */
 danskold:{n:'Dansk sköld',p:'off',c:{},b:{skydd:.35,hj:1},f:'#f2ead8'},
 danyxa:{n:'Skepparens yxa',p:'hand',c:{},b:{skada:9},f:'#d94a4a'},
 jarnsvard:{lv:2,n:'Järnsvärd',p:'hand',w:'assja',c:{tackjarn:4,ved:2},b:{skada:3},f:'#c9d6dd'},
 jarnskold:{lv:2,n:'Järnsköld',p:'off',w:'assja',c:{tackjarn:4,ved:4},b:{skydd:.3},f:'#8796a0'},
 jarnhjalm:{lv:2,n:'Järnhjälm',p:'hjalm',w:'assja',c:{tackjarn:3},b:{hj:1},f:'#7d8f9b'},
 brynja:{lv:2,n:'Ringbrynja',p:'kropp',w:'assja',c:{tackjarn:6,rep:2},b:{hj:2},f:'#8e9ca6'},
 jarnskor:{lv:2,n:'Järnstövlar',p:'skor',w:'assja',c:{tackjarn:3,rep:1},b:{fart:.15,hj:1},f:'#7d8f9b'},
 spanne:{lv:2,n:'Järnspänne',p:'balte',w:'assja',c:{tackjarn:2,rep:2},b:{ork:.35},f:'#9fb0ba'},
 glasring:{lv:2,n:'Glasring',p:'ring',w:'assja',c:{glas:2,tackjarn:1},b:{samla:.2},f:'#8fd3e6'},
 barnring:{lv:3,n:'Bärnstensring',p:'ring',w:'assja',c:{barnsten:3,tackjarn:1},b:{salj:.25},f:'#f0981f'},
 barnamulett:{lv:3,n:'Bärnstensamulett',p:'amulett',w:'assja',c:{barnsten:5,rep:1},b:{xp:.3},f:'#f0981f'},
 barnyxa:{lv:3,n:'Bärnstensyxa',p:'hand',w:'assja',c:{barnsten:6,tackjarn:4},b:{skada:6},f:'#f0981f'},
 barnhjalm:{lv:3,n:'Bärnstenshjälm',p:'hjalm',w:'assja',c:{barnsten:4,tackjarn:2},b:{hj:2},f:'#e9a23a'},
 /* trollved: ungefär en trolltall av hundra ger en bit (sall i NODE) */
 trollskold:{n:'Trollsköld',p:'off',w:'slojd',c:{trollved:1,ved:10,rep:2},b:{skydd:.25,hj:1},f:'#4e6a44'},
 lavkappa:{n:'Lavkappa',p:'mantel',w:'slojd',c:{trollved:1,vass:8,rep:2},b:{fart:.15,ork:.15},f:'#8fa28a'},
 trollamulett:{n:'Trollamulett',p:'amulett',w:'slojd',c:{trollved:1,lingon:6,rep:1},b:{trad:.5},f:'#5f8f4a'},
 rotring:{n:'Rotring',p:'ring',w:'slojd',c:{trollved:1,glas:1},b:{samla:.2,trad:.25},f:'#6b4a30'},
 trollyxa:{n:'Trollyxa',p:'hand',w:'assja',c:{trollved:2,tackjarn:4},b:{skada:4,trad:1},f:'#4e6a44'},
 jarlskappa:{lv:3,n:'Jarlens mantel',p:'mantel',w:'assja',c:{barnsten:3,glas:2,rep:4},b:{fart:.15,salj:.15},f:'#8a2f9a'}};
