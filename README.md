# Dimskär

Ett 2D-spel i pixelgrafik där en liten viking väcker en slocknad skärgård, ö för ö.

## Spela

Spelet ligger på https://korvgubben97.github.io/dimskar/ när GitHub Pages är påslaget (Settings → Pages → Branch: main, / (root)). Sidan uppdateras ungefär en minut efter varje ändring i `main`.

## Starta spelet

Dubbelklicka på `index.html`. Ingen installation behövs. Typsnitten hämtas från Google Fonts, men spelet fungerar även utan internet.

Spelet sparas i webbläsaren. En sparning från webbversionen följer inte med hit.

## Mappar och filer

| Fil | Innehåll |
| --- | --- |
| `index.html` | Sidan och menyernas struktur |
| `css/style.css` | Färger, typsnitt och layout. Alla menyer delar vikingapanelen (`.vik`, `.vhuvud`, `.vstang`): snidat trä med järnbeslag och pergament |
| `js/bas.js` | Korta hjälpfunktioner |
| `js/pixelkonst.js` | All grafik, ritad i kod, även menyernas trä, knutband, järnhörn och drakhuvuden |
| `js/data.js` | Material, priser, öar, byggnader, recept, utrustning, klasser, kunskaper och mål |
| `js/sprak.js` | Språkval och all text på svenska och engelska. Här finns också `vikHuvud()`, huvudet som alla menyer delar |
| `js/varld.js` | Öarnas form, grottan, kollision och var saker växer |
| `js/spara.js` | Ny resa, spara och ladda, tre sparplatser |
| `js/ljud.js` | Ljudeffekter och havsbrus |
| `js/handelser.js` | Slå, samla, strida, äta, köpa öar |
| `js/kombo.js` | Kombinationer av två milstolpar, till exempel åskmolnet |
| `js/yggdrasil.js` | Kunskapsträdet Yggdrasil: noder, stigar, steg och helskärmsmenyn där man lägger poäng |
| `js/djur.js` | Ankorna på Kvackholmen och det snarkande trollet på Trollö |
| `js/trollo.js` | Trollö: striden mot trollet, kistan under det, trollet som vän och spindlarna |
| `js/krabban.js` | Gammelkrabbans val (skona eller döda), boet med linsen, klorepor i grottan och krabban vid fyren |
| `js/sylttoppen.js` | Sylttoppen: burken med lingonsylt, den gamla tjädern och flocken med sex tjädrar |
| `js/hemligheter.js` | De tolv hemligheterna, en på varje ö utom Fyrskär, och kopparna runt den blanka stenen på Klurskär |
| `js/vackning.js` | Väckningen av alla tretton öar: väckarstenen, tre steg per ö, kostnad, bonusar, morgongåvor och hur ön förändras (`VACK`) |
| `js/danerna.js` | Danska vikingar efter att fyren tänts: lägren, männen, skepparen och bytet |
| `js/dimvarg.js` | Dimvargen: en svårare nattfiende som kommer när du köpt tre öar |
| `js/byggnader.js` | Byggnader som gör något själva: runverkstadens järnträlar, förrådshuset de lämnar saker i, bikupan, bastun och utkikstornet |
| `js/paneler.js` | Bygg, Väska, Kunskap, Karta, Meny och verkstäder |
| `js/inmatning.js` | Tangentbord, mus och pekskärm |
| `js/simulering.js` | Det som händer varje ögonblick: rörelse, tillväxt, fiender |
| `js/ritning.js` | Ritar världen, mörkret och dimman |
| `js/intro.js` | Introt för en ny resa: texten som skrivs fram, långskeppet och steget i land |
| `js/tanke.js` | Fyrvaktarens tankar i en tankebubbla: spelet står still och texten skrivs fram (efter Gammelkrabban och på Varärjag) |
| `js/start.js` | Mätare, spelloop, uppstart och sparplatserna på startskärmen |

Filerna laddas i den ordning som står i `index.html`. Behåll den ordningen.

## Vanliga ändringar

Nästan all balans ligger i `js/data.js`:

- **Vad öarna kostar:** `LAND` (skärv) och `LANDMAT` (material), från första till sista köpet.
- **Hur mycket träd och sten ger:** `d` i `NODE`.
- **Verkstädernas nivåer:** `NIVA` (kostnad), `NFART` (fart) och `NPRIS` (bodens priser). Vedbod, stenhuggarbod och långhus står i `BLD`, och deras effekt finns där de används: sök efter `finns(`.
- **Vad varor är värda:** `PRICE`.
- **Hur mycket ork mat ger:** `FOOD`, som [ork, hjärtan].
- **Hur sega träd och stenar är:** `hp` i `NODE`.
- **Vad byggnader kostar:** `c` i `BLD`.
- **Recept och tillverkningstid:** `REC`, där `s` är sekunder.
- **Vad som växer på varje ö:** `c` i `DEF`.

Hur stora öarna är står i `OS` i `js/varld.js` (1 = små, 2 = dubbelt så stora). Ändras storleken, byt nummer på `SAVE` i `js/spara.js`, för gamla sparningar passar inte längre.

Fiendernas liv och fart står i `FOE` i `js/varld.js`. Dygnets längd är talet 240 (sekunder) i `js/simulering.js`. Hur mycket erfarenhet en nivå kräver står i `need` i `js/varld.js`.

### Utrustning

Vikingen har tio platser: huvudhand, andra handen, hjälm, rustning, mantel, bälte, skor, två ringar och amulett. Allt tillverkas vid slöjdbänken eller ässjan och står i `UTR` i `js/data.js`: plats, verkstad, kostnad, bonus och färg. Bonusarna läggs ihop i `utr()` i `js/varld.js`. Vapnet i huvudhanden byts in automatiskt när man slår mot en fiende, annars håller vikingen hackan. Hjälm, rustning, mantel och sköld syns på vikingen. Engelska namn står i `EN_DATA.UTR` i `js/sprak.js`. Byt inte id på en sak, för de sparas i spelarnas resor.

### Klasser och kunskaper

`SK` i `js/data.js` har fem klasser med tolv passiva kunskaper var. Den femte, Runmästare, gör runverkstadens järnträlar bättre (`js/byggnader.js`). Plats 4, 5, 10 och 11 är milstolpar och plats 12 är legendarisk. `RANG` säger vilka platser som är milstolpar eller legendariska, och `KFARG` ger klassens färger. Engelska namn står i `EN_DATA.SK` i `js/sprak.js`, i samma ordning.

`KOMBO` i `js/data.js` listar vilka två milstolpar som väcker en kombination. Effekten skrivs i `js/kombo.js` och den engelska texten i `EN_DATA.KOMBO`.

Alla klasser sitter i ett gemensamt träd, Yggdrasil, i `js/yggdrasil.js`. Där står var noderna sitter (`YPOS`), stigarna mellan dem (`YSTIG`, `YKORS`), broarna mellan klasserna och de små nodernas bonusar (`YBON`). En nod går att ta när den sitter ihop med något man redan har. Varje nivå ger 2 poäng.

Vanliga kunskaper med `[a|b|c]` i texten har tre steg. Stegen sparas i `g.rk`, och `V('id',[a,b,c],utan)` ger värdet för spelarens steg. Steg 1 är det kunskapen gav innan stegen fanns.

Vad en kunskap gör ligger där effekten händer. Sök efter `has('id')` eller `V('id'`, till exempel `has('virvel')`. Byt inte id på en kunskap, för de sparas i spelarnas resor.

### Lägga till ett nytt material

1. Rita en ikon i `I` i `js/pixelkonst.js`.
2. Ge det ett namn i `NAME` och ett pris i `PRICE` i `js/data.js`.
3. Låt något ge materialet: ett recept i `REC` eller en sak i naturen i `NODE`.

### Ändra eller lägga till text

Spelet finns på svenska och engelska. Spelaren väljer SWE eller ENG på startskärmen eller i Meny.

- Namn på material, byggnader, kunskaper och mål står på svenska i `js/data.js`. Samma sak på engelska står i `EN_DATA` i `js/sprak.js`.
- All annan text står i `TEXT` i `js/sprak.js`, med samma nyckel under `sv` och `en`. I koden hämtas den med `tr('nyckel')`.
- Lägger du till ett material eller en byggnad, ge den ett engelskt namn i `EN_DATA` också.

## Testa

`python3 tests/genomspel.py` låter en robot spela igenom hela spelet, `python3 tests/kombinationer.py` provar kombinationerna och `python3 tests/hemligheter.py` provar hemligheterna, krabban och nätterna. Installera först med `pip install playwright` och `playwright install chromium`.

## Jobba tillsammans

Koden ligger på GitHub i `Korvgubben97/dimskar`. Vad som är klart och vad som kommer härnäst står i `PLAN.md`. Hur ni delar upp arbetet bestämmer ni själva.

## Kontroller

| Handling | Dator |
| --- | --- |
| Gå | WASD eller piltangenter |
| Slå och samla | Håll musknappen eller mellanslag |
| Använd | E |
| Ät | Q |
| Bygg, Väska, Kunskap, Karta | B, I, K, M |
| Meny, avbryt | Esc |

På pekskärm finns styrspak och knappar på skärmen.
