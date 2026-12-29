# Puzzle carvings

**PROPOSED wording.** The trial version gives no direct hints. Each of the twelve puzzles has two short carvings on two other islands. William's first drafts may be rewritten if each pair still leads to the same solution.

**Checked against the code.** On `main`, and on this branch, `js/` does not contain the twelve puzzles. There is no puzzle flag, no carving, and no raider camp in the game files here. The solutions below are the canon structures in [quests.md](../quests.md), checked against the mechanics that do exist: copper dusk in `js/ritning.js` (`g.day` from 0.5 to 0.72), ducks in `js/djur.js` (`ANKOR=5`, they flee and swim, they do not fly), troll snore at `night()>0.3`, fogkin night at `night()>0.6`, and the Klurskär runes. If the trial build differs, the flags at the end of each puzzle say so.

Each carving is a **sign** or a carved face, not a 2.4 s toast. About two short lines. Island names stay Swedish.

The old direct hints in [quests.md](../quests.md) are replaced by these pairs.

## 1. Glitterbyxan — the warm amber

**Solution kept.** Inspect the seam in the copper hour.

**Carvings on** Sylttoppen and Gruvliga skäret.

| Swedish | English |
| --- | --- |
| Där bärnstenen växer sover en fläck hela dagen. | Where the amber grows, a patch sleeps all day. |
| Sanden minns solen bäst när himlen är av koppar. | Sand remembers the sun best when the sky is copper. |

Matches the copper hour already drawn in the game.

## 2. Gruvliga skäret — the pale rock

**Solution kept.** Come from the east, the sunrise side, and inspect.

**Carvings on** Sylttoppen and Trollö.

| Swedish | English |
| --- | --- |
| Gruvans grå sten vänder ryggen mot väster. | The quarry's grey stone turns its back to the west. |
| Kom från soluppgången, så visar berget sitt ansikte. | Come from the sunrise, and the rock shows its face. |

"Grey friend" is now "grey stone". The direction is unchanged.

## 3. Hemskär and Skrothögen — the same knot

**Solution kept.** Inspect both knots.

**Carvings on** Trollö and Kvackholmen.

| Swedish | English |
| --- | --- |
| Samma hand band två knutar. Den ena håller vatten. | The same hand tied two knots. One of them holds water. |
| Den andra höll ett segel, där gammalt järn hamnar. | The other held a sail, where old iron ends up. |

"One hand" does not name the old keeper. Canon says a shared mend, not a shared owner.

## 4. Klurskär — the blank stone

**Solution in canon.** Inspect the blank stone, then look under it. It is not a rune. Knocking is not the canon solution.

**Carvings on** Sylttoppen and Sandlådan.

| Swedish | English |
| --- | --- |
| Fyra stenar talar. Den femte tiger, och är ingen runa. | Four stones speak. The fifth is silent, and is no rune. |
| Se under den som tiger. Knacka inte. | Look under the one that is silent. Do not knock. |

**Flag.** William's draft said "Knock three times." That does not match the canon solution, and a knock could be read as a rune press. The stone stays blank.

## 5. Sandlådan — the spiral

**Solution kept.** Leave the crabs unhurt for a whole day. Look in the morning.

**Carvings on** Hemskär and Skvallerskär.

| Swedish | English |
| --- | --- |
| De små med klor ritar bara när ingen har slagit dem. | The small ones with claws draw only when nobody has hit them. |
| En hel dag utan slag. Titta när morgonen kommer. | A whole day without a blow. Look when morning comes. |

## 6. Kvackholmen — the stone duck

**Solution in canon.** Step back until all five sit, then inspect the stone duck. The ducks do not fly. They run to the water and swim.

**Carvings on** Hemskär and Skrothögen.

| Swedish | English |
| --- | --- |
| Fem springer till vattnet. En kan inte. | Five run to the water. One cannot. |
| När alla fem sitter igen, se på den sjätte. | When all five sit again, look at the sixth. |

**Flag.** The draft said "Five can fly" and "feel beneath the sixth." Ducks in `js/djur.js` do not fly, and the canon solution is to look at the stone duck, not to feel beneath it.

## 7. Sylttoppen — the heather ring

**Solution kept.** Look in the middle of the ring.

**Carvings on** Glitterbyxan and Hemskär.

| Swedish | English |
| --- | --- |
| På höjden där sylten står går vinden runt en ring. | On the hill where the jam stands, the wind walks around a ring. |
| Det lila är väggen. Det som söks är rummet. | The purple is the wall. What is sought is the room. |

Does not say the old keeper planted the heather.

## 8. Trollö — the back of the sign

**Solution in canon.** At night, while the troll can snore, walk around the sign and read the back. Canon does not require standing north. Origin stays untold.

**Carvings on** Nypö and Hemskär.

| Swedish | English |
| --- | --- |
| En varning har två sidor. | A warning has two sides. |
| Gå runt skylten när stenen snarkar. Läs baksidan. | Walk around the sign when the stone snores. Read the back. |

**Flag.** The draft said "read from the north" and "the giant's neighbour." North is not in the canon solution. "Giant" is now the stone, as the sign already calls it.

## 9. Skvallerskär — the blocked stone

**Solution in canon.** Free the shell in the hollow stone toward the open sea. The ring is not in `js/` yet. Canon says do not make the stones four. It does not say they are five.

**Carvings on** Sandlådan and Klurskär.

| Swedish | English |
| --- | --- |
| De ihåliga stenarna viskar. En har tappat rösten. | The hollow stones whisper. One has lost its voice. |
| Den mot öppet hav är täppt. Rör ingen annan. | The one toward the open sea is blocked. Touch no other. |

**Flag.** The draft said "Five hollow ones" and "closest to the sunrise." Five is not decided. Sunrise would mean east. Skvallerskär's open sea is east, and also north and south. The canon placement is the stone toward the open sea.

## 10. Skrothögen — the three bells

**Solution in canon.** Ring biggest, then middle, then smallest. Three bells, three rings.

**Carvings on** Kvackholmen and Sandlådan.

| Swedish | English |
| --- | --- |
| Den tunga vaknar först. Sedan den som är mindre. | The heavy one wakes first. Then the one that is smaller. |
| Sist den lilla. Tre klockor, tre slag. | Last the little one. Three bells, three rings. |

**Flag.** The draft's order is heavy, little twice, middle, heavy again. That is five rings, and it is not biggest to smallest.

## 11. Varärjag — the bird's footprint

**Solution kept.** At night, with no lantern near, inspect the footprint. It is not his writing. The veil stays.

**Carvings on** Trollö and Kvackholmen.

| Swedish | English |
| --- | --- |
| Fågeln gick genom dimman och lämnade en fot. | The bird walked through the fog and left a foot. |
| Foten syns bara i mörker. Håll lyktorna borta. | The foot shows only in darkness. Keep lanterns away. |

## 12. Nypö — the turned shell

**Solution kept.** Turn the shell that sits the wrong way. Leave the other two.

**Carvings on** Trollö and Sandlådan.

| Swedish | English |
| --- | --- |
| Tre tak över krabbans dörr. | Three roofs above the crab's door. |
| Ett tak samlar regn. Vänd det, och lämna de andra. | One roof gathers rain. Turn it, and leave the others. |

## What the developer would need

- Two carvings per puzzle, on the islands named above, or on the islands the trial already chose if that build exists.
- Each carving is readable as a sign. Not a toast.
- Do not put a carving on the puzzle's own island.
- If the trial already places carvings, keep those places and use these words only where the solution still matches.
