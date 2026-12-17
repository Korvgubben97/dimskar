/* ========== SPRÅK: svenska och engelska ==========
   Spelaren väljer språk på startskärmen, och valet sparas i webbläsaren.
   - Namn och texter i data.js står på svenska. Samma saker på engelska står i EN_DATA.
   - All annan text står i TEXT, med samma nyckel på båda språken.
   - I koden hämtas text med tr('nyckel'), eller tr('nyckel', tal) när texten tar ett värde.
   - I index.html har element med text attributet data-t="nyckel".
   Öarnas namn och Dimskär är egennamn och står på svenska i båda språken. */
const SPRAK='dimskar-sprak';
let lang=(()=>{try{const s=localStorage.getItem(SPRAK);if(s=='sv'||s=='en')return s}catch(e){}return /^sv/i.test(navigator.language||'')?'sv':'en'})();

const EN_DATA={
  NAME:{ved:'Wood',trollved:'Troll wood',granit:'Granite',lingon:'Lingonberries',svamp:'Chanterelles',vass:'Reeds',malm:'Iron ore',kol:'Coal',sand:'Sand',barnsten:'Amber',potatis:'Potatoes',fisk:'Fish',tackjarn:'Pig iron',glas:'Glass',rep:'Rope',rokt:'Smoked fish',paj:'Lingonberry pie',honung:'Honey',mjod:'Mead',lins:'Lighthouse lens'},
  /* byggnad: [namn, beskrivning] */
  BLD:{
    slojd:['Workbench','Makes rope and better tools.'],
    bod:['Trading post','Sell what you have gathered for coins.'],
    assja:['Forge','Smelts ore, burns coal and blows glass.'],
    nat:['Fishing net','Placed in the water. Catches fish on its own.'],
    rokeri:['Smokehouse','Cooks food that gives lots of energy.'],
    odl:['Planter box','Grows potatoes again and again.'],
    lykta:['Lantern','Keeps fogkins away and makes the island grow faster.'],
    brygga:['Jetty','A walkable tile over water.'],
    vedbod:['Woodshed','Trees on this island give 1 extra wood.'],stenbod:["Stonecutter's hut",'Stone, ore and coal on this island give 1 extra.'],langhus:['Longhouse','+1 heart. Stand close and your energy refills by itself.'],
    runverk:['Rune workshop','Wakes an iron thrall that chops trees and stone on the island and carries it to the storehouse. The workshop itself holds 20 items.'],bikupa:['Beehive','The bees make honey on their own. Honey sells well and becomes mead in the smokehouse.'],
    utkikstorn:['Lookout tower','Shows where ore, amber and chests are on the islands around.'],bastu:['Sauna','Stand close and you heal one heart at a time.'],forrad:['Storehouse','The iron thralls leave what they chop and slay here. Open it and take what you want.']},
  /* verktyg från slöjdbänken: [namn, beskrivning] */
  TOOLS:{1:['Iron pick','Twice the strength. Breaks amber.'],2:['Amber pick','Four times the strength.']},
  /* klasser: [klassens namn, [namn, beskrivning] ×8], i samma ordning som SK */
  SK:[
    ['Berserker',['Tough','[+2|+3|+4] hearts'],['Hard hits','[×2|×2.5|×3] damage against enemies'],['Fury','Hits take [40|50|60]% less time when you have 2 hearts or less'],["Thor's lightning",'Hits can throw lightning that leaps between everything nearby'],['Whirlwind','Hit every enemy around you'],['Victory rush','Every [fifth|fourth|third] enemy you defeat gives 1 heart'],['Iron skin','Protected [2|2.5|3] times as long after being hit'],['Mead horn','Every defeated enemy gives [15|25|35] energy'],['Shieldmaiden','[25|32|40]% chance to block a hit'],['Berserker rage','Defeating an enemy makes you hit twice as hard for 6 seconds'],['The valkyrie','A valkyrie saves you when you faint. At most once every three minutes'],['Ragnarok','Every tenth hit shakes the ground and crushes everything around you']],
    ['Ranger',['Picker','[50|70|90]% chance of +1 of everything you gather'],['Long arms','You pick things up from [2.4|3|3.8] times as far away'],['Quick','Run [25|35|45]% faster'],['Work rhythm','Each hit makes the next one a little faster'],['Bullseye','Every fourth hit does triple damage'],['Tireless','Each hit costs [half|40%|30%] of the energy'],['Gift of the forest','Trees and stones you break give energy back [15|22|30]% of the time'],['Light feet',"You don't slow down when you swing"],["Squirrel's zeal",'Everything you pick up gives [1|2|3] experience'],['Gale','Every hit sends a gust three tiles ahead that hits everything in its path'],['Harvest feast','Every fifteenth thing you break drops three times as much'],['Harvest storm','When a tree or stone breaks, trees and stones up to two tiles away take a double hit']],
    ['Smith',['Grower','Blueprint: planter box'],['Fisher','Blueprints: fishing net and smokehouse'],['Lamplighter','Blueprint: lantern'],['Steady hand','Chance of one extra when you make something'],['Master smith','Your pick hits 1 harder'],['Nimble hands','Workshops work [2|2.5|3] times as fast'],['No waste','[20|30|40]% chance that making something costs nothing'],['Journeyman','Equipment costs [50|60|70]% less to craft'],['Tempered steel','Equipment bonuses are [50|75|100]% stronger'],['Runesmith','Every item you wear makes your hits 1 harder'],['Masterpiece','Every fifth item from a workshop becomes three'],['Eternal embers','A finished item can complete the whole queue at once']],
    ['Merchant',['Haggler','New islands cost [20|30|40]% less'],['Trader','Sell for [50|75|100]% more'],['Treasure nose','Trees and stones have a [10|15|20]% chance to give coins'],['Twin luck','Items you pick up can be doubled'],['Golden rain','A sale can pay double'],['Interest','Every morning your coins grow by [5|7|9]%, at most [40|60|80]'],['Packed lunch','Food gives [50|75|100]% more energy'],['Letter of marque','Enemies drop [2|3|4] times as many coins'],['Toll-free','Buildings cost [25|35|45]% less'],['Trade fleet','Every morning a ship brings 10 coins for each island you own'],['Gold fever','Your hits get 1 harder for every 100 coins you have, up to 5'],['Jarl','Everything on your islands grows faster']],
    ['Runemaster',['Oiled joints','Iron thralls walk [15|25|35]% faster'],['Strong arms','Iron thralls chop [1|2|3] harder'],['Carrying basket','Iron thralls carry [8|10|12] items instead of 6'],['Fast charge','Iron thralls recharge their batteries in half the time'],['Fourth thrall','Every rune workshop wakes one more iron thrall'],['Big batteries','Iron thralls work for [25|30|35] seconds before they rest'],["Thrall's luck",'[10|20|30]% chance that what the thralls break gives double'],['Learning runes','Every item the thralls carry home gives [1|2|3] experience'],['Mountain thrall','Iron thralls break ore and amber even if your pick cannot'],['Iron guard','Iron thralls hit fog wisps and crabs that come close to them'],['Rune cart','Iron thralls pull a cart and carry twice as much per trip to the storehouse'],['Eternal spark','Iron thralls never need to rest']]],
  /* utrustning: platser och saker, samma nycklar som PNAMN och UTR i data.js */
  PNAMN:{hand:'Main hand',off:'Off hand',hjalm:'Helmet',kropp:'Body armour',mantel:'Cape',balte:'Belt',skor:'Boots',ring1:'Ring',ring2:'Ring',amulett:'Amulet'},
  UTR:{trollskold:'Troll shield',lavkappa:'Lichen cloak',trollamulett:'Troll amulet',rotring:'Root ring',trollyxa:'Troll axe',trasvard:'Wooden sword',traskold:'Wooden shield',repbalte:'Rope belt',vasskappa:'Reed cloak',naverskor:'Birch bark shoes',lingonband:'Lingonberry necklace',jarnsvard:'Iron sword',jarnskold:'Iron shield',jarnhjalm:'Iron helmet',brynja:'Chain mail',jarnskor:'Iron boots',spanne:'Iron buckle belt',glasring:'Glass ring',barnring:'Amber ring',barnamulett:'Amber amulet',barnyxa:'Amber axe',barnhjalm:'Amber helmet',jarlskappa:"Jarl's cape"},
  /* kombinationer: id: [namn, beskrivning] */
  KOMBO:{askmoln:['The thundercloud','A little cloud follows you and strikes random things on the island'],yxvirvel:['The axe whirl','An axe circles you and chops everything it meets'],stjarna:['The lucky star','Every bullseye drops a random item'],stad:['The golden anvil','Everything you make also gives coins'],guldblixt:['Golden lightning','Whatever your lightning hits can drop coins'],eko:['The echo strike','In full rhythm every hit lands twice'],
    fenrir:['The Fenris wolf','During berserker rage every hit throws lightning'],valhall:["Valhalla's gate",'When the valkyrie saves you, a storm strikes down every enemy around you'],
    tromb:['The whirlwind','The gust blows in all four directions'],askvind:['Thunder wind','The gust ends in a bolt of lightning'],
    skordemane:['Harvest moon','In full rhythm every fifth thing you break becomes a harvest feast'],guldskord:['Golden harvest','The harvest feast also drops a pile of coins'],
    runlycka:['Luck of the runes','Lucky hits deal five times the damage instead of three'],volund:["Völund's forge",'Workshops work four times as fast'],
    tvillingskepp:['The twin ships','Two ships arrive every morning'],midas:['The Midas touch','Every hit on trees and stones can drop coins']},
  /* mål, i samma ordning som QU */
  QU:['Gather 8 wood and 5 granite. Hold the mouse button or space.','Open Build and place a workbench.','Build a trading post.','Sell goods at the trading post and buy your first island on the map.',
    'Find out where there is iron ore and coal.','Build a forge and smelt 4 pig iron.','Craft an iron pick at the workbench.','Solve the riddle of the runes on Klurskär.','Find the lighthouse lens in the cave on Nypö.',
    'Repair the Great Lighthouse on Fyrskär.','The archipelago shines again. Explore freely!'],
  GL:['triangle','ring','square','cross']};

const TEXT={
sv:{
  locale:'sv-SE',
  canvas:'Spelvärlden Dimskär',
  'hud.energy':'Ork','hud.goal':'Mål','hud.level':(n,k)=>'Nivå '+n+(k?', '+k:''),
  'btn.use':'Använd','btn.hit':'Slå','btn.close':'Stäng',
  'nav.bygg':'Bygg','nav.vaska':'Väska','nav.kunskap':'Kunskap','nav.karta':'Karta','nav.meny':'Meny',
  'start.title':'Skärgården har slocknat','start.text':'Samla, bygg och handla. Köp öarna en efter en så lättar dimman, och tänd till sist Stora fyren.',
  'start.cont':'Fortsätt','start.new':'Ny resa','start.lang':'Språk',slot:n=>'Plats '+n,slotEmpty:'Tom',slotInfo:(lv,n,m)=>`Nivå ${lv} · ${n} öar · ${m} min`,slotDelete:'Radera',slotSure:'Säker? Radera',toStart:'Till startskärmen',
  sleepDay:'Du är inte trött än. Kom tillbaka när det blir kväll.',morning:'God morgon!',dayN:n=>'Dag '+n,trollDay:'Stenen sover tungt. Är det där … en näsa?',trollNight:'Stenen snarkar. Bäst att inte väcka den.',signTroll:'Varningsskylt',trollGrumble:'Grrmmm…',trollWarn:'Trollet grymtar i sömnen. Ett slag till väcker det!',trollAwake:'TROLLET VAKNAR! Och det är inte glatt.',trollChest:'Det låg en kista under trollet!',trollDown:'Trollet är besegrat! Det stelnar till sten på riktigt.',trollStone:'Inte ett ljud. Trollet har blivit sten på riktigt.',trollFed:(n,m)=>'Trollet smaskar i sömnen. Kantareller: '+n+' av '+m+'.',trollFedSoFar:(n,m)=>'(Kantareller: '+n+' av '+m+')',trollFriend:'Trollet vaknar, gäspar och ler. Det har fått en vän! Det tar en stor gren och följer dig.',trollRest:'Trollet är utslaget och tar en tupplur. Det reser sig snart igen.',trollBack:'Trollet har vilat klart och följer dig igen.','use.trollMat':'Mata',trollText:'<p class="px" style="font-size:24px">Väck inte stenen.</p>',
  holdMouse:'Håll ned musknappen eller mellanslag.',holdTouch:'Håll ned Slå.',
  coins:n=>'skärv',cost:n=>n+' skärv',
  levelUp:n=>'Nivå '+n+'! 2 poäng att lägga i Yggdrasil',yRot:'Världsträdet. Härifrån växer alla klasser. Lägg poäng i det som sitter ihop med något du redan har.',yDold:'Ta noderna bredvid för att se vad som finns här.',ySma:'Liten nod',ySteg:(r,m)=>'Steg '+r+' av '+m,yPlus:'Lägg en poäng',yPts:n=>n?'Poäng att lägga: '+n:'Inga poäng att lägga',yRotter:(n,m)=>'Väckta rötter: '+n+' / '+m,yTipsMus:'Dra för att flytta, hjulet zoomar. Klicka för att välja, klicka igen eller tryck + för att lägga en poäng.',yTipsTouch:'Dra för att flytta, nyp för att zooma. Tryck för att välja, tryck igen eller på + för att lägga en poäng.',
  needPick:'Kräver järnhacka',lucky:'Träff!',secret:'Något gömde sig under stenen!',
  runesOff:'Runorna slocknar',runesOn:'Runorna svarar. Kistan är öppen!',gate:'Grinden öppnas',
  tired:'Du är trött. Ät med Q',tiredTouch:'Du är trött. Ät något ur väskan',
  boss:'Gammelkrabban',bossDown:'Gammelkrabban är besegrad!',
  faintLost:n=>'Du svimmade och tappade '+n+' skärv',faintHome:'Du svimmade och vaknar hemma',
  noFood:'Du har ingen mat',full:'Du är mätt',energy:n=>'+'+n+' ork',
  short:n=>'Det fattas '+n+' skärv',rises:s=>s+' stiger ur dimman',
  signRunes:'Vittrad skylt',signHome:'Fyrvaktarens skylt',
  runesText:(a,b,c,d)=>`<p>Någon har ristat i träet:</p><p class="px" style="font-size:24px">Först ${a}, sedan ${b}, så ${c} och sist ${d}.</p>`,
  intro:['Stora fyren på Fyrskär har slocknat.','Någon har stulit linsen.','Sedan dess ligger dimman tät över skärgården.','Hövdingen har skickat dig för att ta reda på vad som hänt.','…och tända ljuset igen.'],introSkip:'Hoppa över',hemToast:'Hemskär',sleepZ:'Zzz',fogWarn:'Dimman tätnar. Vakta dig för dimlingar.',homeText:'<p>Välkommen till Hemskär. Stora fyren i söder slocknade när linsen stals, och sedan dess ligger dimman tät.</p>',
  locked:'Låst. Runorna runt om verkar viktiga',cave:'Krabbgrottan',goalDone:n=>'Mål klart, +'+n+' skärv',
  'use.slojd':'Slöjda','use.assja':'Smid','use.bod':'Handla','use.rokeri':'Laga mat','use.kista':'Öppna','use.skylt':'Läs','use.grotta':'Gå in','use.fyr':'Undersök','use.vaktare':'Undersök','use.bo':'Undersök','use.klor':'Undersök','use.gkrabba':'Undersök','use.syltburk':'Undersök',syltburk:'En burk lingonsylt med fyrvaktarens märke. Han hann aldrig hämta den.',tjVaktar:'Tjädern vaktar burken. Den kanske väntar på någon.',tjFlyger:'Tjädern flyger bort. Burken står ensam nu.',tjFlock:'Tjädrarna har kommit. De glömmer inte.',krabbStilla:'Gammelkrabban ligger stilla och tittar på dig.',skona:'Skona',doda:'Döda',krabbBorta:'Gammelkrabban är borta.',boLins:'Linsen ligger bland skalen i boet.',krabbSkona:'Gammelkrabban släpper linsen och kryper undan.',tanke1:'Fyrens ljus nådde ända hit ner, natt efter natt.',tanke2:'Den ville bara ha ett ljus som inte gjorde ont.',klor:'Klorepor runt skalen, som små solar. Någon har försökt rita ett ljus.',krabbFyr:'Gammelkrabban tittar upp mot ljuset.',varTanke:'Dimman ligger tätare här. Var är jag?',vaktare:'Han sitter mot stenen med lyktan i knät. Dimman fann honom.','use.ut':'Gå ut','use.lykta':'Lykta','use.odl':'Odling','use.nat':'Nät','use.stuga':'Sov','use.troll':'Lyssna',
  unlockWith:'Hemlig ritning. Gömd i något av klassträden',place:'Placera',
  shortMat:'Du har inte allt material ön kostar',nextIsle:n=>`Nästa ö kostar ${n} skärv och:`,levelOf:n=>'Nivå '+n+' av 3',maxLevel:'Fullt utbyggd',upgrade:n=>'Bygg ut till nivå '+n,
  upgraded:(b,n)=>b+' är nu nivå '+n+'!',needLevel:n=>'Kräver nivå '+n,lvVerk:n=>['Arbetar i vanlig takt.','Arbetar 1,5 gånger så snabbt.','Arbetar dubbelt så snabbt.'][n-1]+(n<3?' Nästa nivå: snabbare'+(n==1?' och utrustning av järn.':' och utrustning av bärnsten.'):''),lvBod:n=>['Vanliga priser.','Betalar 15 % mer.','Betalar 30 % mer.'][n-1],lvRun:n=>['En järnträl arbetar här.','Två järnträlar arbetar här.','Tre järnträlar arbetar här.'][n-1]+(n<3?' Nästa nivå: en till.':''),tralHem:n=>'Järnträlen lämnade '+n+(n==1?' sak':' saker'),lvForrad:n=>'Rymmer '+FORRAD[n-1]+' saker.'+(n<3?' Nästa nivå: '+FORRAD[n]+'.':''),lagerFullt:'Förrådet är fullt! Järnträlarna väntar.',lager:(n,m)=>n+' av '+m+' platser används',lagerTomt:'Här ligger inget än. Järnträlarna lämnar det de fäller och slår här.',taAllt:'Ta allt',taSort:n=>'Ta '+n,skarvNamn:'Skärv','use.runverk':'Öppna','use.forrad':'Öppna',heal:'+1 hjärta',honey:n=>'+'+n+' honung',
  rage:'Bärsärkargång!',valkyrie:'En valkyria räddar dig!',feast:'Skördefest!',ship:n=>`Ett skepp lägger till med ${n} skärv`,
  gear:'Utrustning',makeGear:'Tillverka',materials:'Material',empty:'Tom',putOn:'Ta på',takeOff:'Klicka för att ta av',owned:n=>n+' st',wearing:n=>'Du tog på dig '+n.toLowerCase()+'!',block:'Parerat!',
  gearHint:'Tillverka utrustning vid slöjdbänken och ässjan. Den hamnar här och tas på direkt om platsen är tom.',
  bon:{skada:v=>'+'+v+' skada mot fiender',hj:v=>'+'+v+(v>1?' hjärtan':' hjärta'),skydd:v=>v+' % chans att parera',fart:v=>'+'+v+' % fart',ork:v=>'slag kostar '+v+' % mindre ork',samla:v=>v+' % chans till +1 när du samlar',salj:v=>'sälj för '+v+' % mer',xp:v=>'+'+v+' % erfarenhet',mat:v=>'mat ger '+v+' % mer ork',trad:v=>'träd tar '+v+' % mer skada',tfart:v=>'järnträlarna går '+v+' % fortare',tslag:v=>'järnträlarna hugger +'+v+' hårdare',tbat:v=>'järnträlarna arbetar '+v+' s längre'},
  tool:'Verktyg: ',tools:['Stenhacka','Järnhacka','Bärnstenshacka'],eat:n=>'Ät, +'+n+' ork',bagEmpty:'Tom än så länge. Börja med att hugga en björk.',
  skillPts:n=>`Du har <b>${n}</b> att välja. `,skillNone:'Gå upp i nivå för att lära dig mer. ',skillOrder:'Följ en väg nedåt. Du ser vad en kunskap gör när du kan nå den.',
  classText:['Strid och tålighet','Samla mer och röra sig fritt','Ritningar och hantverk','Handel och rikedom','Järnträlarna och deras runor'],deep:'Dold',rang:['','Milstolpe','Legendarisk','Kombination'],kombo:'Kombinationer',komboText:(n,m)=>`Vissa milstolpar väcker något nytt tillsammans, även mellan klasser. Du har hittat <b>${n}</b> av ${m}.`,komboDold:'Oupptäckt',komboHalv:'Något saknas',rangWait:['','En stor kraft väntar','Klassens starkaste kraft'],take:'Ta emot kraften',levelMil:n=>'Nivå '+n+'! En milstolpe väntar',doubled:'Dubbelt!',quake:'Ragnarök!',rhythm:'Full rytm!',free:'Gratis!',allDone:'Evig glöd! Hela kön klar',goldRain:n=>'Guldregn! +'+n+' skärv',interest:n=>'God morgon! +'+n+' skärv i ränta',
  mapText:n=>`Du har <b>${n}</b> skärv. Öar som gränsar till dina kan köpas.`,fog:'Dimma',tapIsle:'Tryck på en ö för att se vad den heter.',
  menuSave:'Spelet sparas av sig självt i den här webbläsaren.',
  menuKeys:'<b>Gå:</b> WASD eller piltangenter. <b>Slå:</b> håll musknappen eller mellanslag. <b>Använd:</b> E. <b>Ät:</b> Q. <b>Bygg:</b> B. <b>Karta:</b> M.',
  soundOn:'Slå på ljud',soundOff:'Stäng av ljud',wipeSure:'Säker? Tryck igen för att börja om',wipe:'Börja om från början',
  lighthouse:'Stora fyren',each:(n,v)=>n+' st, '+v+' skärv styck',sell:n=>'Sälj '+n,nothingToSell:'Du har inget att sälja just nu.',
  fyrLit:'<p>Fyren lyser över hela Dimskär. Dimlingarna vågar sig inte längre hit.</p>',fyrDark:'<p>Lyktan är mörk och sockeln sprucken. Med rätt delar kan den lysa igen.</p>',fyrFix:'Laga och tänd fyren',
  done:'Klar',craft:'Slöjda',make:n=>'Gör '+n,working:(s,n)=>`Arbetar med ${s.toLowerCase()}, ${n} kvar i kön.`,queueEmpty:'Kön är tom.',raze:'Riv, få tillbaka hälften',kat:{alla:'Alla',prod:'Produktion',mat:'Odling och mat',handel:'Handel och förråd',hem:'Hem och bonus',on:'Ön'},razeSure:b=>'Är du säker? '+b+' rivs och du får tillbaka hälften av materialet.',razeYes:'Ja, riv',razeNo:'Avbryt',
  placeTouch:'Tryck där det ska stå',placeMouse:'Klicka där det ska stå. Esc avbryter',cantBuild:'Går inte här',
  winMsg:'Stora fyren lyser igen!',winTitle:'Stora fyren lyser',
  winText:(m,lv,n,k)=>`<p>Du har väckt Dimskär. Dimlingarna är borta och ljuset syns på varje ö.</p><p><b>${m}</b> minuter, nivå <b>${lv}</b>, <b>${n}</b> av 13 öar och <b>${k}</b> besegrade fiender.</p><p>Du kan fortsätta spela så länge du vill.</p>`},
en:{
  locale:'en-GB',
  canvas:'The world of Dimskär',
  'hud.energy':'Energy','hud.goal':'Goal','hud.level':(n,k)=>'Level '+n+(k?', '+k:''),
  'btn.use':'Use','btn.hit':'Hit','btn.close':'Close',
  'nav.bygg':'Build','nav.vaska':'Bag','nav.kunskap':'Skills','nav.karta':'Map','nav.meny':'Menu',
  'start.title':'The archipelago has gone dark','start.text':'Gather, build and trade. Buy the islands one by one to lift the fog, and at last light the Great Lighthouse.',
  'start.cont':'Continue','start.new':'New journey','start.lang':'Language',slot:n=>'Slot '+n,slotEmpty:'Empty',slotInfo:(lv,n,m)=>`Level ${lv} · ${n} ${n==1?'island':'islands'} · ${m} min`,slotDelete:'Delete',slotSure:'Sure? Delete',toStart:'Back to start screen',
  sleepDay:"You're not sleepy yet. Come back in the evening.",morning:'Good morning!',dayN:n=>'Day '+n,trollDay:'The stone is fast asleep. Is that… a nose?',trollNight:'The stone is snoring. Best not to wake it.',signTroll:'Warning sign',trollGrumble:'Grrmmm…',trollWarn:'The troll grumbles in its sleep. One more hit will wake it!',trollAwake:'THE TROLL WAKES UP! And it is not happy.',trollChest:'There was a chest under the troll!',trollDown:'The troll is defeated! It turns to stone for real.',trollStone:'Not a sound. The troll has turned to stone for real.',trollFed:(n,m)=>'The troll munches in its sleep. Chanterelles: '+n+' of '+m+'.',trollFedSoFar:(n,m)=>'(Chanterelles: '+n+' of '+m+')',trollFriend:'The troll wakes, yawns and smiles. It has made a friend! It grabs a big branch and follows you.',trollRest:'The troll is knocked out and takes a nap. It will get up again soon.',trollBack:'The troll is rested and follows you again.','use.trollMat':'Feed',trollText:'<p class="px" style="font-size:24px">Do not wake the stone.</p>',
  holdMouse:'Hold the mouse button or space.',holdTouch:'Hold Hit.',
  coins:n=>n==1?'coin':'coins',cost:n=>n+(n==1?' coin':' coins'),
  levelUp:n=>'Level '+n+'! 2 points to spend in Yggdrasil',yRot:'The world tree. Every class grows from here. Spend points on what connects to something you already have.',yDold:'Take the nodes next to it to see what is here.',ySma:'Small node',ySteg:(r,m)=>'Rank '+r+' of '+m,yPlus:'Spend a point',yPts:n=>n?'Points to spend: '+n:'No points to spend',yRotter:(n,m)=>'Roots awakened: '+n+' / '+m,yTipsMus:'Drag to move, the wheel zooms. Click to choose, click again or press + to spend a point.',yTipsTouch:'Drag to move, pinch to zoom. Tap to choose, tap again or press + to spend a point.',
  needPick:'Needs an iron pick',lucky:'Lucky hit!',secret:'Something was hiding under the stone!',
  runesOff:'The runes go dark',runesOn:'The runes answer. The chest is open!',gate:'The gate opens',
  tired:"You're tired. Eat with Q",tiredTouch:"You're tired. Eat something from your bag",
  boss:'The Old Crab',bossDown:'The Old Crab is defeated!',
  faintLost:n=>'You fainted and dropped '+n+(n==1?' coin':' coins'),faintHome:'You fainted and woke up at home',
  noFood:'You have no food',full:"You're full",energy:n=>'+'+n+' energy',
  short:n=>'You need '+n+(n==1?' more coin':' more coins'),rises:s=>s+' rises from the fog',
  signRunes:'Weathered sign',signHome:"The keeper's sign",
  runesText:(a,b,c,d)=>`<p>Someone has carved into the wood:</p><p class="px" style="font-size:24px">First ${a}, then ${b}, then ${c} and last ${d}.</p>`,
  intro:['The Great Lighthouse on Fyrskär has gone dark.','Someone has stolen its lens.','Since then, fog has lain thick over the archipelago.','The chief has sent you to find out what happened.','…and light it once more.'],introSkip:'Skip',hemToast:'Hemskär',sleepZ:'Zzz',fogWarn:'The fog thickens. Beware of fogkins.',homeText:'<p>Welcome to Hemskär. The Great Lighthouse in the south went dark when its lens was stolen, and the fog has lain thick ever since.</p>',
  locked:'Locked. The runes around it seem important',cave:'The Crab Cave',goalDone:n=>'Goal complete, +'+n+' coins',
  'use.slojd':'Craft','use.assja':'Forge','use.bod':'Trade','use.rokeri':'Cook','use.kista':'Open','use.skylt':'Read','use.grotta':'Enter','use.fyr':'Inspect','use.vaktare':'Inspect','use.bo':'Inspect','use.klor':'Inspect','use.gkrabba':'Inspect','use.syltburk':'Inspect',syltburk:"A jar of lingonberry jam with the keeper's mark. He never came back for it.",tjVaktar:"The capercaillie guards the jar. Perhaps it's waiting for someone.",tjFlyger:'The capercaillie flies away. The jar stands alone now.',tjFlock:"The capercaillies have come. They don't forget.",krabbStilla:'The Old Crab lies still and looks at you.',skona:'Spare',doda:'Slay',krabbBorta:'The Old Crab is gone.',boLins:'The lens lies among the shells in its nest.',krabbSkona:'The Old Crab lets go of the lens and creeps away.',tanke1:'The lighthouse beam reached all the way down here, night after night.',tanke2:"It only wanted a light that didn't hurt.",klor:'Claw marks around the shells, like little suns. Someone tried to draw a light.',krabbFyr:'The Old Crab looks up at the light.',varTanke:'The fog lies thicker here. Where am I?',vaktare:'He sits against the stone with the lantern in his lap. The fog found him.','use.ut':'Exit','use.lykta':'Lantern','use.odl':'Garden','use.nat':'Net','use.stuga':'Sleep','use.troll':'Listen',
  unlockWith:'Secret blueprint. Hidden in one of the class trees',place:'Place',
  shortMat:"You don't have all the materials the island costs",nextIsle:n=>`The next island costs ${n} coins and:`,levelOf:n=>'Level '+n+' of 3',maxLevel:'Fully upgraded',upgrade:n=>'Upgrade to level '+n,
  upgraded:(b,n)=>b+' is now level '+n+'!',needLevel:n=>'Needs level '+n,lvVerk:n=>['Works at normal speed.','Works 1.5 times as fast.','Works twice as fast.'][n-1]+(n<3?' Next level: faster'+(n==1?', and iron equipment.':', and amber equipment.'):''),lvBod:n=>['Normal prices.','Pays 15% more.','Pays 30% more.'][n-1],lvRun:n=>['One iron thrall works here.','Two iron thralls work here.','Three iron thralls work here.'][n-1]+(n<3?' Next level: one more.':''),tralHem:n=>'The iron thrall left '+n+(n==1?' item':' items'),lvForrad:n=>'Holds '+FORRAD[n-1]+' items.'+(n<3?' Next level: '+FORRAD[n]+'.':''),lagerFullt:'The storehouse is full! The iron thralls are waiting.',lager:(n,m)=>n+' of '+m+' spaces used',lagerTomt:'Nothing here yet. The iron thralls leave what they chop and slay here.',taAllt:'Take all',taSort:n=>'Take '+n,skarvNamn:'Coins','use.runverk':'Open','use.forrad':'Open',heal:'+1 heart',honey:n=>'+'+n+' honey',
  rage:'Berserker rage!',valkyrie:'A valkyrie saves you!',feast:'Harvest feast!',ship:n=>`A ship arrives with ${n} coins`,
  gear:'Equipment',makeGear:'Craft',materials:'Materials',empty:'Empty',putOn:'Put on',takeOff:'Click to take off',owned:n=>n+' owned',wearing:n=>'You put on the '+n.toLowerCase()+'!',block:'Blocked!',
  gearHint:'Craft equipment at the workbench and the forge. It ends up here and is put on right away if the slot is empty.',
  bon:{skada:v=>'+'+v+' damage against enemies',hj:v=>'+'+v+(v>1?' hearts':' heart'),skydd:v=>v+'% chance to block',fart:v=>'+'+v+'% speed',ork:v=>'hits cost '+v+'% less energy',samla:v=>v+'% chance of +1 when gathering',salj:v=>'sell for '+v+'% more',xp:v=>'+'+v+'% experience',mat:v=>'food gives '+v+'% more energy',trad:v=>'trees take '+v+'% more damage',tfart:v=>'iron thralls walk '+v+'% faster',tslag:v=>'iron thralls chop +'+v+' harder',tbat:v=>'iron thralls work '+v+' s longer'},
  tool:'Tool: ',tools:['Stone pick','Iron pick','Amber pick'],eat:n=>'Eat, +'+n+' energy',bagEmpty:'Empty so far. Start by chopping a birch.',
  skillPts:n=>`You have <b>${n}</b> to choose. `,skillNone:'Level up to learn more. ',skillOrder:'Follow a path downwards. You see what a skill does once you can reach it.',
  classText:['Combat and toughness','Gather more and roam free','Blueprints and crafting','Trade and wealth','The iron thralls and their runes'],deep:'Hidden',rang:['','Milestone','Legendary','Combination'],kombo:'Combinations',komboText:(n,m)=>`Some milestones awaken something new together, even across classes. You have found <b>${n}</b> of ${m}.`,komboDold:'Undiscovered',komboHalv:'Something is missing',rangWait:['','A great power awaits',"The strongest power of the class"],take:'Take the power',levelMil:n=>'Level '+n+'! A milestone awaits',doubled:'Doubled!',quake:'Ragnarok!',rhythm:'Full rhythm!',free:'Free!',allDone:'Eternal embers! The whole queue is done',goldRain:n=>'Golden rain! +'+n+' coins',interest:n=>'Good morning! +'+n+(n==1?' coin':' coins')+' in interest',
  mapText:n=>`You have <b>${n}</b> ${n==1?'coin':'coins'}. Islands next to yours can be bought.`,fog:'Fog',tapIsle:'Tap an island to see its name.',
  menuSave:'The game saves itself in this browser.',
  menuKeys:'<b>Walk:</b> WASD or arrow keys. <b>Hit:</b> hold the mouse button or space. <b>Use:</b> E. <b>Eat:</b> Q. <b>Build:</b> B. <b>Map:</b> M.',
  soundOn:'Turn sound on',soundOff:'Turn sound off',wipeSure:'Sure? Press again to start over',wipe:'Start over from the beginning',
  lighthouse:'The Great Lighthouse',each:(n,v)=>n+' in bag, '+v+(v==1?' coin':' coins')+' each',sell:n=>'Sell '+n,nothingToSell:'You have nothing to sell right now.',
  fyrLit:'<p>The lighthouse shines over all of Dimskär. The fogkins no longer dare to come here.</p>',fyrDark:'<p>The lamp is dark and the base is cracked. With the right parts it can shine again.</p>',fyrFix:'Repair and light the lighthouse',
  done:'Done',craft:'Craft',make:n=>'Make '+n,working:(s,n)=>`Working on ${s.toLowerCase()}, ${n} left in the queue.`,queueEmpty:'The queue is empty.',raze:'Demolish, get half back',kat:{alla:'All',prod:'Production',mat:'Farming and food',handel:'Trade and storage',hem:'Home and bonus',on:'Island'},razeSure:b=>'Are you sure? The '+b.toLowerCase()+' will be torn down and you get half the materials back.',razeYes:'Yes, demolish',razeNo:'Cancel',
  placeTouch:'Tap where it should go',placeMouse:'Click where it should go. Esc cancels',cantBuild:"Can't build here",
  winMsg:'The Great Lighthouse shines again!',winTitle:'The Great Lighthouse shines',
  winText:(m,lv,n,k)=>`<p>You have woken Dimskär. The fogkins are gone and the light can be seen on every island.</p><p><b>${m}</b> minutes, level <b>${lv}</b>, <b>${n}</b> of 13 islands and <b>${k}</b> enemies defeated.</p><p>You can keep playing for as long as you like.</p>`}};

/* Knapparna för språkval, med flaggor. Används på startskärmen och i Meny.
   a är extra attribut till varje knapp, till exempel data-a="lang" i Meny. */
let flagN=0;
const FLAG={
  sv:()=>'<svg viewBox="0 0 16 10" aria-hidden="true"><rect width="16" height="10" fill="#006aa7"/><rect x="5" width="2" height="10" fill="#fecc02"/><rect y="4" width="16" height="2" fill="#fecc02"/></svg>',
  en:()=>{const id='uk'+(++flagN);return`<svg viewBox="0 0 60 30" aria-hidden="true"><clipPath id="${id}"><path d="M30,15h30v15zv15h-30zh-30v-15zv-15h30z"/></clipPath><rect width="60" height="30" fill="#012169"/><path d="M0,0L60,30M60,0L0,30" stroke="#fff" stroke-width="6"/><path d="M0,0L60,30M60,0L0,30" clip-path="url(#${id})" stroke="#c8102e" stroke-width="4"/><path d="M30,0v30M0,15h60" stroke="#fff" stroke-width="10"/><path d="M30,0v30M0,15h60" stroke="#c8102e" stroke-width="6"/></svg>`}};
/* Vikingapanelens huvud, samma för alla menyer: drakhuvuden runt rubriken, knutband, runrad och en sköld med ett kryss som stänger (ordet Stäng finns kvar för skärmläsare).
   stang är knappens attribut, till exempel data-a="close" */
const vikHuvud=(id,titel,stang)=>`<header class="vhuvud"><h2 id="${id}">${titel}</h2><button class="vstang" ${stang} data-ta="btn.close" aria-label="${tr('btn.close')}"><span class="sr" data-t="btn.close">${tr('btn.close')}</span></button></header>`;
/* Siffror i pixeltypsnittet är svåra att läsa (5 ser ut som S). nr() lägger siffrorna i en text i <span class="nr">, som har ett tydligare typsnitt */
const nr=s=>String(s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c])).replace(/\d+(?:[.,:]\d+)*/g,'<span class="nr">$&</span>');
const langButtons=(a='')=>[['sv','SWE','Svenska'],['en','ENG','English']].map(([l,k,n])=>`<button data-lang="${l}" lang="${l}" aria-label="${k}, ${n}" aria-pressed="${l==lang}" ${a.replace('$',l)}>${FLAG[l]()}${k}</button>`).join('');
$('lang').innerHTML=langButtons();

function tr(k,...a){const s=TEXT[lang][k]??TEXT.sv[k];return typeof s=='function'?s(...a):s}

/* Svenskan ur data.js sparas här, så att man kan byta fram och tillbaka */
const SV_DATA={NAME:{...NAME},BLD:Object.fromEntries(Object.entries(BLD).map(([k,b])=>[k,[b.n,b.t]])),TOOLS:Object.fromEntries(REC.slojd.filter(r=>r.tool).map(r=>[r.tool,[r.n,r.t]])),
  SK:SK.map(([n,...s])=>[n,...s.map(k=>[k[1],k[2]])]),QU:QU.map(q=>q[0]),GL:[...GL],PNAMN:{...PNAMN},UTR:Object.fromEntries(Object.entries(UTR).map(([k,u])=>[k,u.n])),KOMBO:Object.fromEntries(KOMBO.map(k=>[k[0],[k[3],k[4]]]))};
function useData(d){Object.assign(NAME,d.NAME);for(const k in d.BLD)[BLD[k].n,BLD[k].t]=d.BLD[k];for(const r of REC.slojd)if(r.tool)[r.n,r.t]=d.TOOLS[r.tool];
  SK.forEach((c,i)=>{c[0]=d.SK[i][0];for(let j=1;j<c.length;j++)[c[j][1],c[j][2]]=d.SK[i][j]});QU.forEach((q,i)=>q[0]=d.QU[i]);d.GL.forEach((w,i)=>GL[i]=w);for(const k of KOMBO)[k[3],k[4]]=d.KOMBO[k[0]];Object.assign(PNAMN,d.PNAMN);for(const k in UTR)UTR[k].n=d.UTR[k]}
function setLang(l){lang=l;try{localStorage.setItem(SPRAK,l)}catch(e){}useData(l=='en'?EN_DATA:SV_DATA);document.documentElement.lang=l;
  for(const e of document.querySelectorAll('[data-t]'))e.textContent=tr(e.dataset.t);for(const e of document.querySelectorAll('[data-ta]'))e.setAttribute('aria-label',tr(e.dataset.ta));$('c').setAttribute('aria-label',tr('canvas'));
  for(const b of document.querySelectorAll('[data-lang]'))b.setAttribute('aria-pressed',b.dataset.lang==l)}
setLang(lang);
