# Dimskär

Ett 2D-spel i pixelgrafik där en utter väcker en slocknad skärgård, ö för ö.

## Länkar

- Spelet på webben: https://claude.ai/artifact/K8tT4UK9Tz1vqod6ZUKHAJ
- Speldesign och plan: https://claude.ai/artifact/7ze7rT9KYm8VjpFp4DCMnh

Länkarna öppnas bara av den som har fått tillgång.

## Starta spelet

Dubbelklicka på `index.html`. Ingen installation behövs. Typsnitten hämtas från Google Fonts, men spelet fungerar även utan internet.

Spelet sparas i webbläsaren. En sparning från webbversionen följer inte med hit.

## Mappar och filer

| Fil | Innehåll |
| --- | --- |
| `index.html` | Sidan och menyernas struktur |
| `css/style.css` | Färger, typsnitt och layout |
| `js/bas.js` | Korta hjälpfunktioner |
| `js/pixelkonst.js` | All grafik, ritad i kod |
| `js/data.js` | Material, priser, öar, byggnader, recept, kunskaper och mål |
| `js/varld.js` | Öarnas form, grottan, kollision och var saker växer |
| `js/spara.js` | Ny resa, spara och ladda |
| `js/ljud.js` | Ljudeffekter och havsbrus |
| `js/handelser.js` | Slå, samla, strida, äta, köpa öar |
| `js/paneler.js` | Bygg, Väska, Kunskap, Karta, Meny och verkstäder |
| `js/inmatning.js` | Tangentbord, mus och pekskärm |
| `js/simulering.js` | Det som händer varje ögonblick: rörelse, tillväxt, fiender |
| `js/ritning.js` | Ritar världen, mörkret och dimman |
| `js/start.js` | Mätare, spelloop och uppstart |

Filerna laddas i den ordning som står i `index.html`. Behåll den ordningen.

## Vanliga ändringar

Nästan all balans ligger i `js/data.js`:

- **Vad öarna kostar:** `LAND`, från första till sista köpet.
- **Vad varor är värda:** `PRICE`.
- **Hur mycket ork mat ger:** `FOOD`, som [ork, hjärtan].
- **Hur sega träd och stenar är:** `hp` i `NODE`.
- **Vad byggnader kostar:** `c` i `BLD`.
- **Recept och tillverkningstid:** `REC`, där `s` är sekunder.
- **Vad som växer på varje ö:** `c` i `DEF`.

Fiendernas liv och fart står i `FOE` i `js/varld.js`. Dygnets längd är talet 240 (sekunder) i `js/simulering.js`.

### Lägga till ett nytt material

1. Rita en ikon i `I` i `js/pixelkonst.js`.
2. Ge det ett namn i `NAME` och ett pris i `PRICE` i `js/data.js`.
3. Låt något ge materialet: ett recept i `REC` eller en sak i naturen i `NODE`.

## Jobba tillsammans

Koden ligger på GitHub i `Korvgubben97/dimskar`. Grenen `main` är alltid den spelbara versionen.

**Spela på webben:** när GitHub Pages är påslaget finns spelet på `https://korvgubben97.github.io/dimskar/`. Det uppdateras en minut efter varje ändring i `main`.

### Så gör vi en ändring

1. Hämta det senaste: `git pull`.
2. Gör en egen gren för det du ska göra: `git switch -c krabbboss`.
3. Ändra, testa genom att öppna `index.html`, och spara: `git add .` och `git commit -m "Krabbbossen får en tredje attack"`.
4. Skicka upp: `git push -u origin krabbboss`.
5. Öppna en pull request på GitHub. Den andra tittar och slår ihop den till `main`.

### Regler som sparar bråk

- Jobba aldrig direkt i `main`.
- En gren per sak. Små pull requests är lättare att slå ihop.
- Säg till vilken fil du jobbar i. Ändrar ni samma rader samtidigt får ni välja vems som gäller.
- Balans (priser, recept, liv) ligger i `js/data.js`. Den filen ändras ofta, så slå ihop den snabbt.
- Vill ni skriva i samma fil samtidigt: öppna mappen i VS Code och använd tillägget Live Share.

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
