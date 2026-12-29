# Dimskär — world

This file is the lore bible, and it holds canon only. Proposals, unused options and mismatches live in [open-questions.md](open-questions.md). The game does not read `story/`. A line here reaches the player only after it is also written into the game.

Island names and the word Dimskär stay Swedish in both languages. Player-facing lines are quoted as they stand in the code, Swedish and English side by side.

Two layers are marked below. **Existing in-game canon** is what the game already says and does. **New canon** is what William decided on 2026-12-17, and it is not on screen yet. The first decision is the fog and the crab. The second, under the same heading, is the arrival: the hero is the keeper who has just been sent, comes by longship, and finds the old keeper's cottage. The third, still under that heading, is the chief and the old keeper's rest: hövdingen sent the new keeper, and the old keeper was already gone, lost in the fog, and rests on Varärjag. Later the same day the inspect line was approved, and the drawing was set: a skeleton in a keeper's clothes, with an unlit lantern in his lap. The fourth, still the same day, is the end of the fight in the upper room: when the Old Crab's health runs out it lies still, and the keeper chooses to spare it or to slay it. Later the same day the motive was revised, and the keeper learns it from three clues, with the two thoughts after the choice. The fifth, still the same day, is Varärjag: the fog lies thickest there, the name comes from everyone who asked "var är jag?", and a thin veil stays after the lighthouse is lit. That veil is an exception to the waking of Dimskär. The wake lines are not rewritten. Later the same day he closed most of what was still open. Only Slay pays the crab's 60 skärv. A spared crab sits at the foot of the tower once the light is lit, and that is the visible reminder of the choice. The shell braziers came before the theft. The old keeper is visible as soon as Varärjag can be walked. The chief never appears. Fogkins come thickest on Varärjag, and they still come there after the light, which is a second exception. The veil never lifts. The hint on the keeper's sign stays open. Later the same day he decided Sylttoppen. It was the old keeper's lingonberry spot. A forgotten jar of lingonberry jam, with the keeper's mark on the lid, sits on a flat stone once the island can be walked. An old capercaillie waits by the jar. One hit and that bird flies away and does not return. After a random 1 to 5 in-game days, six hostile capercaillies settle on the island, gather around the jar, and return the next day if they are defeated. The new layer adds motive, history and the opening. It does not replace the lines the player can already read. Later the same day he decided Skvallerskär. A ring of hollow stones stands there. The wind whistles through them and carries gossip and whispers from the other islands. That is the source of the voices on Skvallerskär, and only the wind speaks through the stones. Nobody knows who raised them. The same day he allowed one spoken echo of the crab choice there: one whisper, once, for the branch the keeper chose. Slay's later trace is that whisper. What the other voices say, and how the keeper hears them, is not decided. Later the same day he accepted an atlas of every island, and a deep history of five eras. The builders of the lighthouse stay unnamed. Nothing in that history is older than about a hundred years. Trollö's origin was not decided. Twelve puzzles were accepted. Their structure is canon, in [quests.md](quests.md). The hint lines are still a proposal. The telling is **The archipelago**.

## Existing in-game canon

### The keeper

The hero is a little Viking lighthouse keeper. Horned helmet, red beard (`#c9542a`), and a blue tunic (`#2f74ad`) until the class they have trained most recolours it. They have no personal name.

Sources: `index.html` (the page description), `README.md` (the opening line), `js/pixelkonst.js` (the `viking` sprite and its comment).

A new journey starts on Hemskär, on the gravel path by the cottage (`js/spara.js`, `own:[12]` and `home`). The keeper sleeps in that cottage. Standing at it at evening or night skips to morning (`js/handelser.js`, `sova`, used from `stuga`). The cottage is drawn as a turf-roofed hall: dragon heads on the gables, shields by the door, a smoke hole (`js/pixelkonst.js`, `STUGA`). The placeable building Långhus / Longhouse is a different object. It gives a heart and refills energy when you stand close (`js/data.js`, `langhus`). `PLAN.md` still says you sleep in the longhouse. That mismatch is flagged in [open-questions.md](open-questions.md).

### What the game already says about the dark

The start screen:

| Swedish | English | Where |
| --- | --- | --- |
| Skärgården har slocknat | The archipelago has gone dark | `js/sprak.js`, `start.title` |
| Samla, bygg och handla. Köp öarna en efter en så lättar dimman, och tänd till sist Stora fyren. | Gather, build and trade. Buy the islands one by one to lift the fog, and at last light the Great Lighthouse. | `start.text` |

The keeper's sign on Hemskär is titled Fyrvaktarens skylt / The keeper's sign. It is the longest piece of history in the game (`js/sprak.js`, `signHome`, `homeText`):

| Swedish | English |
| --- | --- |
| Välkommen till Hemskär. Stora fyren i söder slocknade när linsen stals, och sedan dess ligger dimman tät. | Welcome to Hemskär. The Great Lighthouse in the south went dark when its lens was stolen, and the fog has lain thick ever since. |

The sign used to carry a second line of help (buy islands from the Map, bridges build themselves, beware of fogkins at night). William removed it on 2026-12-17, so the sign is only the welcome and the history. The fogkin warning now comes once, as a toast on the first evening: "Dimman tätnar. Vakta dig för dimlingar." / "The fog thickens. Beware of fogkins." (`fogWarn`, flag `dimvarn`).

The sign welcomes "you". It does not say that the keeper used to live on Hemskär, and it does not say who stole the lens.

Buying an island lifts it out of the fog. The toast is "[name] stiger ur dimman" / "[name] rises from the fog" (`rises`). On the map, an island you cannot buy yet is labelled Dimma / Fog. You may buy any island next to one you own. Bridges appear by themselves. There is no fixed island order (`js/varld.js`, `adj`, `bridge`; `js/handelser.js`, `buy`).

When the Great Lighthouse is lit, the game says (`winText`, `fyrLit`):

| Swedish | English |
| --- | --- |
| Du har väckt Dimskär. Dimlingarna är borta och ljuset syns på varje ö. | You have woken Dimskär. The fogkins are gone and the light can be seen on every island. |
| Fyren lyser över hela Dimskär. Dimlingarna vågar sig inte längre hit. | The lighthouse shines over all of Dimskär. The fogkins no longer dare to come here. |

Lighting the lighthouse clears the fogkins, and the light can be seen on every island. Islands still unbought stay unwalkable, under a thinner fog (`js/paneler.js`, `thin`, drawn in `js/ritning.js`).

**Exception, approved by William on 2026-12-17.** The sentences above stay, and so do the win lines in the table. They are not rewritten. Varärjag is the one place they do not cover. A thin veil remains over that island after the Great Lighthouse is lit, whether or not it has been bought. It is the one place the light never quite reaches. The rest of this rule is unchanged: the fogkins are gone, unbought islands stay unwalkable under a thinner fog, and the light is still said to be seen on every island. The full telling is **Varärjag, where the fog lies thickest**, under new canon.

### The thirteen islands

The map is five by five. North is the first row. `.` is sea. The string is `ISL` in `js/data.js`, read left to right in `js/varld.js` (`x` is the column from the west, `y` the row from the north, both from 0).

```text
.              .            Glitterbyxan   .            .
.              Gruvliga skäret  Sylttoppen  Klurskär     .
Nypö           Trollö       Hemskär        Sandlådan    Skvallerskär
.              Varärjag     Kvackholmen    Skrothögen   .
.              .            Fyrskär        .            .
```

Long names carry an invisible break (`U+00AD`) in `DEF`, so the map can split them. The name the player reads has no hyphen. Gruvliga skäret is the only name with a real space. Varärjag is the phrase "var är jag" written as one word. Where that question came from is new canon, under **Varärjag, where the fog lies thickest**.

What grows is the mix in `DEF` (`js/data.js`). The counts there are the mix, not a fixed number of trees. Fixed places (cottage, signs, cave, stones, the troll) are placed in `fixed` and `nyaPlatser` (`js/varld.js`).

| Name | x, y | What is there |
| --- | --- | --- |
| Glitterbyxan | 2, 0 | Amber, sand and granite, on pale ground. The north edge of the map. Under the new canon the amber is sunlight that sat down in the sand. See **The archipelago**. |
| Gruvliga skäret | 1, 1 | Iron ore, coal and granite. Grey rock. Under the new canon this is the iron that went to the tower. No carrier is named. See **The archipelago**. |
| Sylttoppen | 2, 1 | Lingonberries, with some granite, birch and reed. The ground is the green in `DEF` (`#8fa868`, `#a3b877`, `#7b9659`). Heather flowers are painted on it, the same flowers as on Skvallerskär (`js/varld.js`, the paint for islands `l` and `k`: `#b05c9c` and `#cb7cb4`). No fixed object and no text. Under the new canon it was the old keeper's lingonberry spot: a jar on a flat stone, and an old capercaillie. See **Sylttoppen**. |
| Klurskär | 3, 1 | Four rune stones around a locked chest. Granite, birch and lingonberries. Under the new canon it is a polite trick, with one blank stone outside the four. That stone is not a rune. See **The archipelago**. |
| Nypö | 0, 2 | The crab cave. Granite, coal and a little pine. Buying it brings three small crabs (`js/handelser.js`, `buy`). The west edge. The small crabs are not the Old Crab. Under the new canon the young ones drift to Sandlådan. See **The archipelago**. |
| Trollö | 1, 2 | The sleeping troll, a warning sign, troll-pines, a few ordinary pines, chanterelles, spiders. West of Hemskär. Where the troll came from is not decided. See **The archipelago**. |
| Hemskär | 2, 2 | Where you start. The cottage, the well, the gravel path, the keeper's sign. Birch, granite, lingonberries and a little reed. The centre. |
| Sandlådan | 3, 2 | Sand, with a little reed and granite. Buying it brings two small crabs. East of Hemskär. Under the new canon it is a nursery beach for those young shore crabs. See **The archipelago**. |
| Skvallerskär | 4, 2 | The weathered sign with the rune order. Amber, iron ore and birch, and heather flowers. The east edge. Under the new canon a ring of hollow stones stands here, and the wind through them is the source of the voices. See **Skvallerskär**. |
| Varärjag | 1, 3 | Pines, lingonberries and granite. One granite boulder, with three times an ordinary boulder's health, hides a chest (`js/varld.js`, island `v`, `{t:'granit',hp:NODE.granit.hp*3,secret:1}`). Breaking it says "Något gömde sig under stenen!" / "Something was hiding under the stone!" (`js/sprak.js`, `secret`). The chest id is `hem2`. Opening it pays 25 skärv and 3 amber (`js/handelser.js`). The game gives that chest no story. Under the new canon it is the old keeper's belongings, and he rests on this island. The fog lies thickest here, and a thin veil stays after the lighthouse is lit. That telling is **Varärjag, where the fog lies thickest**. |
| Kvackholmen | 2, 3 | Reeds, birch and a little lingon. Five ducks. South of Hemskär, between Hemskär and Fyrskär. Under the new canon the ducks fear feet, not the fog. See **The archipelago**. |
| Skrothögen | 3, 3 | Iron ore, coal and granite. Under the new canon the scrap is unnamed wrecks from the dark years. See **The archipelago**. |
| Fyrskär | 2, 4 | The Great Lighthouse. Granite, a little amber and reed. South of Hemskär, with Kvackholmen between them. |

The first islands you can buy from Hemskär are Trollö (west), Sylttoppen (north), Sandlådan (east) and Kvackholmen (south).

Iron ore grows on Gruvliga skäret, Skrothögen and Skvallerskär. Coal grows on Gruvliga skäret, Skrothögen and Nypö. Amber grows on Glitterbyxan, Skvallerskär and Fyrskär, and it needs an iron pick (`js/data.js`, `NODE.barn`). Chanterelles grow on Trollö. About one troll-pine in a hundred gives troll wood (`NODE.trolltall`).

### The Great Lighthouse

It stands on Fyrskär. The player-facing name is Stora fyren / The Great Lighthouse (`js/sprak.js`, `lighthouse`). The keeper's sign places it in the south, and says it went dark when its lens was stolen, and that the fog has lain thick since.

While it is dark (`fyrDark`): "Lyktan är mörk och sockeln sprucken. Med rätt delar kan den lysa igen." / "The lamp is dark and the base is cracked. With the right parts it can shine again." The repair takes the lens, 6 glass, 8 pig iron and 4 rope (`js/handelser.js`, `FYR`). The button is "Laga och tänd fyren" / "Repair and light the lighthouse". Lighting it says "Stora fyren lyser igen!" / "The Great Lighthouse shines again!"

The lens is the item Fyrlins / Lighthouse lens (`js/data.js`, `lins`). It is not for sale. There is no item key `fyrlins`. It drops when the Old Crab is defeated, and it flies to the keeper so it cannot be left in the cave (`js/handelser.js`, `die`; `js/simulering.js`). That drop is what the game does today. The choice under new canon replaces it, and it is not on screen yet.

### Fogkins

Player-facing name: dimlingar / fogkins. No one of them has a name. In code they are `dimling` (`js/pixelkonst.js`, `js/simulering.js`).

They are small pale shapes with dark eyes. They come at night, outdoors, once the keeper has reached level 2, and only while the lighthouse is dark (`js/simulering.js`, `foes`). They come toward the keeper. A lit lantern drives them off, which is what the lantern tells you: "Håller dimlingar borta och får ön att växa snabbare." / "Keeps fogkins away and makes the island grow faster." (`js/data.js`, `lykta`). At dawn they fade (`night() < 0.1` in `foes`). Sleeping until morning clears them too (`sova`). Once the lighthouse shines, no more come, and the ones still out are gone. The written reason is that they no longer dare (`fyrLit`, `winText`).

**Exception, approved by William on 2026-12-17.** This is the second exception. The first is the veil on Varärjag, under **What the game already says about the dark**. The sentences above stay, and so do `fyrLit` and `winText`. They are not rewritten. Varärjag is the one place they do not cover. Many more fogkins come there at night than on any other island, because the fog lies thickest there. That is true before the lighthouse is lit, and after it. After the light, they stop on every other island. Varärjag is the one island that stays dangerous at night. Dawn, sleep and a lit lantern still undo the ones that are out. The full telling is under **Varärjag, where the fog lies thickest**.

The keeper's sign already warns of them at night, from the first day on Hemskär.

### The cave on Nypö

The entrance is titled Krabbgrottan / The Crab Cave (`js/sprak.js`, `cave`). Inside are three rooms, one behind the other, with the way in at the bottom (`js/varld.js`, `caveSet`).

The lower room holds three small crabs and two bats. Clearing them opens a gate: "Grinden öppnas" / "The gate opens".

The middle room holds four shell braziers. The game never names them. In code they are `skal` (`js/varld.js`, `js/handelser.js`, `js/pixelkonst.js`). One is already alight. Striking one toggles it and its neighbours. When all four burn, the second gate opens, with the same line.

The upper room holds the Old Crab, Gammelkrabban / The Old Crab. It has 46 health (`js/varld.js`, `FOE.boss`). It stands at tile 10.5, 5 (`caveSet`). Entering the room shows only the name (`js/simulering.js`, `tr('boss')`, once the keeper has come up into that room, `P.y < 10*TS`). It never speaks. On defeat: "Gammelkrabban är besegrad!" / "The Old Crab is defeated!" (`boss`, `bossDown`). It drops the lighthouse lens and 60 skärv. The goal "find the lens" completes at that defeat (`js/data.js`, `QU`, the check `g.fl.boss`). The upper room has no nest.

The game says the lens was stolen. It shows that the Old Crab has it. It does not say the crab is the thief. That history is new canon, below. The ending, once its health runs out, is new canon too, under **The choice**.

### The runes

Four stones stand around a chest on Klurskär. They are shapes, not futhark: trekant / triangle, ring / ring, fyrkant / square, kryss / cross (`js/data.js`, `GL`). The order that opens the chest is square, then triangle, then cross, then ring (`ORDER`).

The order is carved on the weathered sign on Skvallerskär, titled Vittrad skylt / Weathered sign (`js/sprak.js`, `signRunes`, `runesText`):

| Swedish | English |
| --- | --- |
| Någon har ristat i träet: | Someone has carved into the wood: |
| Först fyrkant, sedan trekant, så kryss och sist ring. | First square, then triangle, then cross and last ring. |

Wrong order: "Runorna slocknar" / "The runes go dark". Right order: "Runorna svarar. Kistan är öppen!" / "The runes answer. The chest is open!" While locked: "Låst. Runorna runt om verkar viktiga" / "Locked. The runes around it seem important".

The sign says that someone carved it. It does not say who, and it does not say that the order belongs to Klurskär. The goal text is what names Klurskär.

### The troll on Trollö

No personal name. The player meets "trollet" / "the troll". It lies asleep on its front, and it has slept long enough that moss, lichen and a small pine grow on it (`js/pixelkonst.js`, `TROLL`).

The warning sign, Varningsskylt / Warning sign, says in large type: "Väck inte stenen." / "Do not wake the stone." (`trollText`).

| Moment | Swedish | English |
| --- | --- | --- |
| Listen by day | Stenen sover tungt. Är det där … en näsa? | The stone is fast asleep. Is that… a nose? |
| Listen by night | Stenen snarkar. Bäst att inte väcka den. | The stone is snoring. Best not to wake it. |
| One hit | Grrmmm… / Trollet grymtar i sömnen. Ett slag till väcker det! | Grrmmm… / The troll grumbles in its sleep. One more hit will wake it! |
| It wakes | TROLLET VAKNAR! Och det är inte glatt. | THE TROLL WAKES UP! And it is not happy. |
| The chest | Det låg en kista under trollet! | There was a chest under the troll! |
| Defeated | Trollet är besegrat! Det stelnar till sten på riktigt. | The troll is defeated! It turns to stone for real. |
| The stone afterwards | Inte ett ljud. Trollet har blivit sten på riktigt. | Not a sound. The troll has turned to stone for real. |

Fed chanterelles, with the prompt Mata / Feed (`js/trollo.js`, `TROLLMAT` is 50): "Trollet smaskar i sömnen. Kantareller: N av 50." / "The troll munches in its sleep. Chanterelles: N of 50." At 50: "Trollet vaknar, gäspar och ler. Det har fått en vän! Det tar en stor gren och följer dig." / "The troll wakes, yawns and smiles. It has made a friend! It grabs a big branch and follows you."

Nothing in the game says where the troll came from, or why it sleeps on Trollö.

### Skärv

The coin is called skärv in Swedish, even for a single coin (`js/sprak.js`, `coins`). English says coin / coins. Trading, island prices, chests and the Old Crab all pay skärv. The game never says what a skärv is, beyond the coin in your pouch.

### Names that are flavour

Thor, the valkyrie, Ragnarök, Valhalla, Fenrir, Völund, Jarl and Midas appear as skills and combinations (`js/data.js`, `SK` and `KOMBO`; English in `js/sprak.js`, `EN_DATA`). They are the names of powers. They are not people or events in the archipelago. A morning ship can arrive if the keeper has Trade fleet ("Ett skepp" / "A ship"). It is a message, not a character on the map.

## New canon (William, 2026-12-17)

Decided by William on 2026-12-17. This is canon for the story of Dimskär. It is not on screen yet.

### The fog and the crab

The first three rows are his first decision, sentence for sentence. The Swedish says the same facts. Later the same day he replaced the crab's motive. The old crab rows said the beam swept past the mouth of the cave and moved on, that the lonely crab took the lens to have a light of its own, that the braziers were its earlier attempts, and that it was lonely, not evil. Those four sentences are not canon. They are kept in [open-questions.md](open-questions.md) so they are not written into the game by accident. The span of a hundred years was in that first telling. This decision does not change the span. It changes where the beam went, and why the crab climbed.

| Swedish | English |
| --- | --- |
| Dimskär ligger där havet andas ut dimma. | Dimskär lies where the sea breathes out fog. |
| Stora fyren har alltid drivit dimman tillbaka. | The Great Lighthouse has always pushed the fog back. |
| Dimlingar är rester av dimma som blir levande i mörkret. | Fogkins are scraps of fog that come alive in the dark. |
| Varje natt, i hundra år, svepte Stora fyrens stråle in i grottan på Nypö och gav Gammelkrabban ingen ro. | Every night, for a hundred years, the beam of the Great Lighthouse swept into the cave on Nypö and gave the Old Crab no rest. |
| Därför klättrade den upp i tornet och tog linsen. | So it climbed the tower and took the lens. |
| I mörkret blev den ensam. | In the dark it grew lonely. |
| De fyra brasorna av skal är dess försök att göra ett mjukare ljus, ett som inte gjorde ont. | The four shell braziers are its attempts at a softer light, one that didn't hurt. |
| Gammelkrabban är inte ond. | The Old Crab is not evil. |

How this sits on top of the game. The fog, the theft and the braziers sit on what the game already shows. The three finds after these bullets are new lines:

- The archipelago went dark because the lens was stolen. The new canon names the theft. Every night, for a hundred years, the beam swept into the cave on Nypö and gave the Old Crab no rest. It first tried a softer light of its own, with the four shell braziers. That failed. Only then did it climb the Great Lighthouse on Fyrskär and take the lens. In the dark it grew lonely.
- Dimskär is a place where the sea breathes fog out over the islands. The Great Lighthouse has always been what pushes that fog back. With the lens gone, the fog has lain thick, which is what the keeper's sign already says.
- Fogkins are not a people and not an invasion. They are scraps of that fog, come alive in the dark. That is why they come at night, why a lantern and the dawn undo them, and why they stop once the lighthouse shines again, except on Varärjag. The game already has them flee light and end when the tower is lit. The new canon is why. The Varärjag exception is under **Fogkins**, above, and under **Varärjag, where the fog lies thickest**.
- The four shell braziers in the middle room are the crab's attempts at a softer light, one that didn't hurt. The game already has those four braziers, unnamed, and one of them is already burning. Decided by William on 2026-12-17, later the same day: those attempts came before the theft. The crab tried them first. They failed. Then it took the lens. The sentence in the table does not say "earlier". The order is this paragraph. The archived line about "earlier attempts to make its own light" is not the line to use. It stays in [open-questions.md](open-questions.md).
- The Old Crab is not evil. Loneliness is what the dark did to it, not the reason it took the lens. In the game today the only ending of the meeting is still the fight, the line "Gammelkrabban är besegrad!", and the lens on the ground. The ending that replaces that is **The choice**, below. Both branches are canon.

The keeper is not told this on Hemskär. The intro cards name no thief. Three finds carry the motive. The structure is canon. The exact sentences are proposed wording, in the dialogue files, and William has not locked the commas.

- A logbook page lies in the old keeper's hidden chest on Varärjag. Opening the chest still pays 25 skärv and 3 amber, and the toast stays. The page is added. The proposed lines are in [dialogue/old-keeper.md](dialogue/old-keeper.md).
- The brazier room has no written inscription. The crab's own claw marks sit around the shells, shaped like little suns. "Undersök" / "Inspect" shows the keeper's own thought. The proposed line is in [dialogue/old-crab.md](dialogue/old-crab.md). "Den ville bara ha lite ljus." / "It only wanted a little light." is not used.
- The two thoughts come after the choice, in both branches, so the truth lands once the keeper has already chosen. They do not play before the buttons. On Spare they follow "Gammelkrabban släpper linsen och kryper undan." On Slay they play when the lens is picked up, after "Linsen ligger bland skalen i boet." The proposed lines are in [dialogue/old-crab.md](dialogue/old-crab.md). The crab still does not speak. The thoughts are the keeper's.

Two other tellings of the theft were set aside on the same day. They are not canon. They are kept, as options B and C, in [open-questions.md](open-questions.md).

### The choice

Decided by William on 2026-12-17, after the fog and the crab. This is canon. In the game since 2026-12-17 (`js/krabban.js`): the crab lies still at 0 health, Spare and Slay are buttons, Slay leaves the lens in a nest of shells in the upper room, the claw marks can be inspected, and a spared crab sits by the tower once the light is lit. The lines are in [dialogue/old-crab.md](dialogue/old-crab.md).

The fight in the upper room still happens. The Old Crab still has 46 health, and it still never speaks. Coming into the room still shows only the name. When its health runs out, the crab lies still and looks at the keeper. The keeper chooses. The game's line for that moment is:

| Swedish | English |
| --- | --- |
| Gammelkrabban ligger stilla och tittar på dig. | The Old Crab lies still and looks at you. |

The buttons are "Skona" / "Spare" and "Döda" / "Slay".

**Slay.** The crab is gone. It disappears from the cave. The lens is not dropped by the crab. It is found in the crab's nest in the upper room, lying among the shells. Those shells are the nest. They are not the four braziers in the middle room. The nest line is:

| Swedish | English |
| --- | --- |
| Gammelkrabban är borta. | The Old Crab is gone. |
| Linsen ligger bland skalen i boet. | The lens lies among the shells in its nest. |

The second line is what the keeper reads at the nest. Picking the lens up gives Fyrlins / the Lighthouse lens (the existing item `lins`) and completes the goal "find the lens". The two thoughts play then, after the nest line, and not before the buttons. The lens stays in the nest until then. Leaving the cave and coming back does not put the crab back, and it does not take the lens away. Slaying the crab, on its own, does not complete the goal. There is no nest in the game today. The upper room holds only the crab.

**Spare.** The crab lives, and it gives up the lens. The lens is given, and the goal completes. The crab creeps away. It does not stay in the upper room, and the cave fight does not have it again. The two thoughts play after the line below, and not before the buttons.

| Swedish | English |
| --- | --- |
| Gammelkrabban släpper linsen och kryper undan. | The Old Crab lets go of the lens and creeps away. |

The line the game uses today, "Gammelkrabban är besegrad!" / "The Old Crab is defeated!", belongs to neither branch.

How this sits on the game:

- The code still ends the fight in `die` (`js/handelser.js`). At 0 health `skada` calls `die`, the crab is removed, `g.fl.boss` is set, a `lins` drop appears on the crab, the toast is `bossDown`, and 60 skärv drop with it (`FOE.boss.c` is `[60,60]`). This canon replaces that moment with the crab lying still and the two buttons. The two thoughts come after the branch, not before the buttons. On Spare they follow the spare line. On Slay they follow the nest line, at the moment the lens is picked up. Decided by William on 2026-12-17: only Slay pays those 60 skärv. Spare pays nothing. The lens is still given on Spare, and goal 9 still completes. Kaparbrev and the kill bonuses apply only on Slay. The note for the developer is under **The 60 skärv**, below.
- Goal 9 completes in the code when `g.fl.boss` is set, which is the same moment as that defeat (`js/data.js`, `QU`). Under this canon the goal completes when the lens is picked up from the nest, or when the crab is spared and the lens is given. The goal's own pay is still 80 skärv, on whichever branch completes it. That pay is not the 60.
- A save that already has `g.fl.boss` has finished the meeting the old way. The crab is already gone, and the lens was already dropped. The choice is for a meeting that has not ended. The flag is not renamed.
- `g.fl.boss` does two jobs today: `caveSet` skips the crab when it is set, and the goal check is the flag itself. On Slay those two moments are no longer the same one. The clash is in [open-questions.md](open-questions.md).
- A `lins` drop flies to the keeper, so it cannot be left in the cave (`js/simulering.js`). The nest line cannot be that drop. The lens waits in the nest until the keeper picks it up. That clash is in the same place.
- The motive is the beam that gave no rest, then the braziers, which failed, then the lens. In the dark the crab grew lonely, and it is not evil. It still never meets the old keeper. Neither branch makes it a follower. The two thoughts are the same in both branches, and they come after the branch line.
- Decided by William on 2026-12-17. Only the spare branch, and only after the Great Lighthouse is lit: the Old Crab sits at the foot of the tower on Fyrskär. It is harmless. It does not fight, and it does not follow. It is not in the cave. This is the visible reminder of the choice. There is no epilogue line, and the win text does not change. Slay leaves no crab here. Decided by William on 2026-12-17, later the same day: the spoken echo is one whisper on Skvallerskär, once, and only for the branch the keeper chose. That whisper is the single spoken reminder, for Spare and for Slay. Slay's later trace is that one whisper. The exact sentences are a proposal, in [dialogue/skvallerskar.md](dialogue/skvallerskar.md). A save with `g.fl.boss` and no `g.fl.krabba` hears neither. Before the light is lit, a spared crab has crept away. It is not already waiting on Fyrskär. The prompt is "Undersök" / "Inspect". The picture is canon. The inspect line is proposed wording, in [dialogue/old-crab.md](dialogue/old-crab.md).

| Swedish | English |
| --- | --- |
| Gammelkrabban tittar upp mot ljuset. | The Old Crab looks up at the light. |

For the developer: draw that crab at the foot of the tower on Fyrskär only if the keeper spared it, and only once `g.fl.win` is set. Do not draw it on Slay. Do not put it in the cave. Slay's later trace is the one whisper on Skvallerskär, not a crab at the tower.

**The 60 skärv.** Decided by William on 2026-12-17. Only Slay pays the crab's 60 skärv. Spare pays nothing from the crab. The lens is still given on Spare, and goal 9 still completes on Spare. Goal 9's own 80 skärv is a different pay. It still pays on both branches when the goal completes.

For the developer: do not call the old `die` pay on both buttons. The 60 is `FOE.boss.c`, `[60,60]`, paid inside `die` in `js/handelser.js`. Pay it only on Slay. Kaparbrev multiplies a coin drop by 2, 3 or 4 (`V('kapare',[2,3,4],1)`). It applies only on Slay, to that 60. It does not invent coins on Spare. Kill bonuses apply only on Slay, because Spare leaves the crab alive. Those bonuses are the kill count (`g.st.kills`), the on-kill skills that `die` may grant before the boss block (mead energy, berserker rage, a bloodthirst heart), and the 60 xp (`FOE.boss.xp`). Spare gets none of them.

### The arrival

Decided by William on 2026-12-17, the same day as the fog and the crab. The five cards are the approved text, in [dialogue/intro.md](dialogue/intro.md). Card 4 was revised on 2026-12-17 to name the chief. The other four cards are the words first approved. Who sent the keeper, and where the old keeper went, are canon under **The old keeper and the chief** below.

The hero is the new lighthouse keeper. The chief sent them to the archipelago to find out what happened to the stolen lens, and to light the Great Lighthouse again. A new game opens on a black screen. The cards play. The screen then fades in on a Viking longship at anchor off Hemskär, and the keeper steps ashore.

The cottage on Hemskär was the old keeper's cottage. He is already gone when the new keeper steps ashore. No one is there to meet them. The hall is still the furnished building the game already draws: dragon heads, shields by the door, a smoke hole. What is empty is the post, not the sprite. The new keeper sleeps there, which the game already allows.

The cards say that someone stole the lens. They name no thief. Card 4 names the chief, and no card names the old keeper. The Old Crab is still found in the cave on Nypö. The intro does not mention the crab, the cave, Nypö or Varärjag.

A journey that has already begun does not go back to the ship. The opening is for a new game. The code already keeps the first toast for that moment (`js/start.js`, `go`, only when `!g.q && !g.t`).

How this sits on the lines the game already has:

- The keeper's sign still fits, and its words stay. It welcomes "you", which is now a keeper who has just stepped ashore. It says the Great Lighthouse in the south went dark when the lens was stolen, and that the fog has lain thick ever since. That is the same history as the first three cards. The card names Fyrskär. The sign says "i söder" / "in the south". The sign names no thief, and the cards name none either.

  | Swedish | English |
  | --- | --- |
  | Välkommen till Hemskär. Stora fyren i söder slocknade när linsen stals, och sedan dess ligger dimman tät. | Welcome to Hemskär. The Great Lighthouse in the south went dark when its lens was stolen, and the fog has lain thick ever since. |

- The start screen still fits beside the cards. "Skärgården har slocknat" / "The archipelago has gone dark" is the menu. The first card is that same dark, pinned to the Great Lighthouse on Fyrskär. The menu then promises the hopeful half of the last card: gather, build, buy the islands, and light the lighthouse.

What now reads oddly, and is left as it stands:

- Under **The keeper**, above, a new journey "starts on Hemskär, on the gravel path by the cottage". That is what `home` and `fresh` in `js/spara.js` still do. Under this canon the gravel path is where play begins after the step ashore, not the first image. The paragraph is unchanged.
- The Hemskär row in the island table says "Where you start. The cottage". The cottage is now the old keeper's. The row still lists what stands there. "Where you start" is the code's spawn. The row is unchanged.
- The first toast is the word Hemskär, now the `tr` key `hemToast` (same word in both languages). The sleep overlay's Zzz is the key `sleepZ`. The Hemskär toast remains the beat after the keeper steps ashore.
- "Ett skepp" / "A ship" (`js/sprak.js`, `ship`) is the Trade fleet message about coins. It is not this longship. The longship is not a character. It sails away into the fog once the keeper is ashore, and it is not kept in the save (William, 2026-12-17).
- The page description, the README and the title Fyrvaktarens skylt / The keeper's sign still speak of one lighthouse keeper. They never say that the chief sent this one, or that another keeper had the cottage and now rests on Varärjag. That is still true of the lines in the game. Intro card 4 is where the chief is named. The sign's title can be read as the old keeper's board. The words do not say so, and they are not changed here.
- `PLAN.md` still says you sleep in the longhouse. The cottage is now also the old keeper's home, and the sprite comment still calls that building a longhouse (`js/pixelkonst.js`, `STUGA`). The mismatch was already flagged in [open-questions.md](open-questions.md). This decision does not move the bed.

### The old keeper and the chief

Decided by William on 2026-12-17, after the fog and the arrival. This is canon. The old keeper and card 4 are in the game.

The Viking chief sent the new keeper. In Swedish he is hövdingen. He has no personal name. He stands on no island. This decision gives him no sprite. Card 4 of the intro is the line that names him. The other four cards stay as they were first approved. The words are in [dialogue/intro.md](dialogue/intro.md). Decided by William on 2026-12-17, later the same day: he never appears. He stays off screen permanently. No portrait, no landing, and no message when the lighthouse is lit. Card 4 is the whole of him.

| Swedish | English |
| --- | --- |
| Hövdingen har skickat dig för att ta reda på vad som hänt. | The chief has sent you to find out what happened. |

The old keeper had already disappeared before the lens was stolen. No one was left to tend the tower on Fyrskär. That is how the Old Crab could climb it. Why it climbed is told under **The fog and the crab**: the beam swept into the cave and gave it no rest, it tried a softer light with the shell braziers, that failed, and only then did it take the lens. The crab did not meet him. It is not evil. In the dark it grew lonely.

He got lost in the fog and died on Varärjag. The island's name is already the phrase "var är jag" written as one word, above. It means roughly "where am I". William decided, the same day, that the name comes from everyone who has stood there and asked that, and that this is why he never found his way home. The fog lies thickest there. The veil that stays after the light is under **Varärjag, where the fog lies thickest**. The fog that took him is the one the sea has always breathed out. The beam pushes it back and then sweeps on, so a keeper can lose the way while the lighthouse still works. The thick dark after the theft came later. He was already gone when it settled. Sylttoppen, north of Hemskär, was where he picked lingonberries every autumn. The jar he left on a flat stone there, and the bird that waits beside it, are under **Sylttoppen**.

His skeleton rests on Varärjag. He is drawn gently, and he still wears a keeper's clothes. He is not a bare skeleton. He sits against a rock. The lantern in his lap is unlit: dark, no glow. The picture is quiet. Nothing in the drawing is there to startle. He has no personal name. The lantern stays in the drawing. It is the one he carried. It is not the lighthouse lens, and it is not the lantern the player crafts (`js/data.js`, `lykta`). It does not drop.

Looking at him uses the prompt "Undersök" / "Inspect" (`js/sprak.js`, `use.fyr`). William approved the line on 2026-12-17. The words are in [dialogue/old-keeper.md](dialogue/old-keeper.md).

| Swedish | English |
| --- | --- |
| Han sitter mot stenen med lyktan i knät. Dimman fann honom. | He sits against the stone with the lantern in his lap. The fog found him. |

For the developer: draw that clothed skeleton on Varärjag, lantern unlit in his lap. The inspect prompt is "Undersök" / "Inspect", and it shows the line above in the language the player already chose. Do not change the chest toast or the 25 skärv and 3 amber. A thin veil stays over him after the lighthouse is lit. That draw is the exception in **Varärjag, where the fog lies thickest**.

The secret chest on Varärjag holds his belongings. The game already has the chest, and this decision does not change what it pays or what it says. The boulder over it is the one in the island table: three times the health of ordinary granite, chest id `hem2`, 25 skärv and 3 amber. Breaking the boulder still says "Något gömde sig under stenen!" / "Something was hiding under the stone!" What is new is whose things they were.

The rock he sits against and the boulder over the chest are not the same stone. Decided by William on 2026-12-17: he is visible as soon as Varärjag can be walked. He sits against a rock of his own. The boulder hides only the chest. The game already draws him that way, a few steps from the boulder (`js/varld.js`, `vaktare` placed from `inP(V,10,8)`, the boulder at `inP(V,4,4)`). Keep that. Do not hide him until the boulder breaks, and do not seat him on the boulder. A logbook page in the chest is decided: it is one of the three clues, and the chest still pays 25 skärv and 3 amber. The proposed sentences are in [dialogue/old-keeper.md](dialogue/old-keeper.md). A later word from the chief is not coming. The nod in the win text is decided too, the same day: there is none. The figure on Varärjag is the nod. The win text and the keeper's sign stay. The sentence "Ljuset når även Varärjag." / "The light reaches Varärjag too." is not used. It contradicts the veil.

How this sits on what the game already says:

- The intro is in the game (`js/intro.js`), and card 4 is the chief's line above, in both languages. Cards 1, 2, 3 and 5 are untouched. The cards still name no thief, and they still leave the old keeper, Varärjag and the crab for later.
- The keeper's sign still fits a keeper who has just stepped ashore. It still does not say who sent them. The chief is named on the card, and not on the sign.
- The Old Crab's telling gains one cause for the climb being possible. The tower stood untended because the old keeper was already gone. The reason for the climb is the beam in the cave, under **The fog and the crab**. His logbook page is what he saw while the light still worked: the beam reaching the cave, and something stirring. He still never meets the crab.
- The inspect line is in the game: the prompt is "Undersök" / "Inspect" and the sentence is the pair above, shown as a toast (`js/sprak.js`, `vaktare`). The sprite is `S.vaktare` in `js/pixelkonst.js`: a skeleton in a keeper's coat and cap against a grey stone, with an unlit lantern in his lap.
- The chest toast and the drop stay. The game still does not say, in the toast, that the things were his. The inspect line is the sentence that tells who is sitting there.

Option C under the theft, in [open-questions.md](open-questions.md), once gave this chest to a lost sailor. That telling was not chosen. The chest is the old keeper's.

### Varärjag, where the fog lies thickest

Decided by William on 2026-12-17. This is canon. In the game since 2026-12-17: thicker fog on Varärjag (also when owned), a thin veil there after the light, 2.5 times as many fogkins at once and 3 times as often, after the win only there, and the first-step thought as a toast (`js/ritning.js`, `js/simulering.js`). It is an exception to the rule in **What the game already says about the dark**: lighting the Great Lighthouse wakes Dimskär. That rule is not rewritten. The win lines stay. Varärjag is the exception.

Varärjag is where the fog lies thickest in all of Dimskär. The island's name comes from everyone who has stood there and asked "var är jag?". The name was already that phrase written as one word, above. This decision is where the phrase came from. That is why the old keeper never found his way home. The beam pushes the fog back and then sweeps on, so a keeper can lose the way while the lighthouse still works. This decision names the place: the light never quite reaches Varärjag. The thick dark after the theft came later. He was already gone when it settled.

The first time the new keeper steps onto Varärjag, a toast shows the hero's thought. That the toast plays, once, is canon. The words are a proposal. William has not locked the commas. They are in [dialogue/islands.md](dialogue/islands.md).

| Swedish | English |
| --- | --- |
| Dimman ligger tätare här. Var är jag? | The fog lies thicker here. Where am I? |

The fog stays on Varärjag after the Great Lighthouse is lit. A thin veil remains over the island, the one place the light never quite reaches, where the old keeper sits. Bought islands otherwise clear. Unbought islands otherwise stay unwalkable, under the thinner fog the game already draws when the light is lit. The veil is that same fog, thinned, and it does not leave. It is not a second night, and it does not bring the thick dark of the theft back over the archipelago. Decided by William on 2026-12-17, later the same day: the veil never lifts. It stays for the whole game. No quest lights the old keeper's lantern. The lantern in his lap stays unlit.

Many more fogkins come on Varärjag at night than on any other island, because the fog lies thickest there. That is true before the lighthouse is lit, and after it. After the light, they stop everywhere else. Varärjag is the one island that stays dangerous at night. This is the second exception to the waking of Dimskär. The first is the veil. The lines that say the fogkins are gone stay as they are. They are not rewritten. Dawn, sleep and a lit lantern still clear the ones that are out.

How this sits on the game:

- Buying an island fades its fog to nothing (`js/handelser.js`, `buy`, `p.fade`; `js/simulering.js`). The toast stays "[name] stiger ur dimman" / "[name] rises from the fog" (`rises`). Varärjag does that today, so the first step is onto a clear island, and the thought would be false. The buy toast stays. The thought is a second line, the first time the keeper's feet are on the island, in the language already chosen. It is not tied to the buy button. A save that already owns Varärjag has never been shown the thought. The next time the keeper is there is the first time for that line. A new flag on `g.fl` is enough: absence means not yet shown, so old saves still load.
- Before the light, the fog on Varärjag is thicker than the fog on any other island, including after it has been bought and can be walked. That is what the thought says. Unbought islands already share one fog (`p.fog` is 1). This island is the thick one.
- Lighting the lighthouse sets `p.thin=1` only on islands the keeper does not own (`js/paneler.js`, the `win` button). Thin fog is drawn at less than half the usual fog (`js/ritning.js`, `p.fog*(p.thin?.45:.95)`). A bought island has `p.fog` 0 and no overlay. After the light, Varärjag keeps a thin veil even when it is owned. The other islands stay as the rule above describes them.
- `p.thin` is not in the save. `load` in `js/spara.js` sets `p.fog` from ownership alone (`owned` is 0, otherwise 1) and never sets `thin`, so a reload draws every unbought island in full fog again, even after a win. `g.fl.win` is inside `g`, and that is saved. Draw the veil from "this island is Varärjag" and from `g.fl.win`, and apply it again on load. Do not copy `p.thin` as a one-time flag.
- The win text and `fyrLit` still say the light can be seen on every island, and that the lighthouse shines over all of Dimskär. Those lines are not changed. The veil is what the player sees on Varärjag. It is not a new ending sentence.
- Fogkins spawn only while the lighthouse is dark (`js/simulering.js`, `!g.fl.win`), near the keeper, with a cap of `min(5,1+floor(g.own.length/2))` and a chance of `dt*.22`, and only from level 2, at night (`n>.6`). They are not tied to an island. Decided by William on 2026-12-17: Varärjag at night has many more of them than any other island, before the light and after it. After `g.fl.win` is set, spawning must still allow Varärjag at night, and nowhere else. The `!g.fl.win` guard has to let that island through. The cap and the chance on Varärjag are higher than on the other islands, both before the win and after it. Lighting the lighthouse still clears the ones already out (`over.en=[]` in the win handler). Later nights on Varärjag bring them back. A lit lantern, the dawn and sleep still undo them, including there.
- The veil never lifts. No quest lights the old keeper's lantern. It stays unlit in the drawing. It does not drop.
- The lookout tower shows ore, amber and chests on unbought islands that still have fog (`js/byggnader.js`, `syns` asks `p.fog>0` and `!owned`). A veil on an owned Varärjag is not that list. This decision does not change the tower.
- The proposal "Ljuset når även Varärjag." / "The light reaches Varärjag too." ([dialogue/old-keeper.md](dialogue/old-keeper.md)) now says the opposite of the veil. It is not to be used.

For the developer: do not edit the win lines. On Varärjag, draw a thicker fog than on the other islands, including once the keeper owns it and can walk it. After the lighthouse is lit, do not clear it. Leave a thin veil: still there, thin enough that the old keeper can be seen where he sits, and still the one place the light never quite reaches. The veil stays forever. Apply it again whenever a save loads. Do not add a quest that lights his lantern. The first time the keeper steps onto Varärjag, show the thought as a toast, Swedish or English as already chosen. The wording is still a proposal. He is already visible from the first step, against his own rock, apart from the boulder. Keep that. At night, spawn many more fogkins on Varärjag than on any other island, both before and after `g.fl.win`. After the win, spawn them only there.

### Sylttoppen

Decided by William on 2026-12-17. This is canon. In the game since 2026-12-17 (`js/sylttoppen.js`), with the proposed lines. Choices made in the code until William and Cristian say otherwise: the lid shows no mark, only a tied cloth; the flock line plays the first time the keeper is on Sylttoppen with the flock there; each of the six has 6 health, gives 1 to 3 coins and 6 xp, hurts like the other foes, and does not scale with the day. The lines are in [dialogue/islands.md](dialogue/islands.md). That the beats happen is canon. The sentences are a proposal. William has not locked the commas.

Sylttoppen was the old keeper's lingonberry spot. He picked berries there every autumn. The island is the one in the table: key `l`, north of Hemskär. Lingonberries grow there, with some granite, birch and reed. The ground is the green in `DEF`. Heather flowers are painted on that green, the same flowers as on Skvallerskär. The flowers are not the ground colour.

Once the island is bought and can be walked, a flat stone is visible. On it sits a forgotten jar of lingonberry jam. The lid bears the keeper's mark. What the mark looks like is not decided. It is in [open-questions.md](open-questions.md). Looking at the jar uses the prompt "Undersök" / "Inspect". The proposed line:

| Swedish | English |
| --- | --- |
| En burk lingonsylt med fyrvaktarens märke. Han hann aldrig hämta den. | A jar of lingonberry jam with the keeper's mark. He never came back for it. |

The jar is not an item. `NAME` and `FOOD` have lingonberries (`lingon`) and lingonberry pie (`paj`). They have no jam. Whether the jar can be taken is open, in the same file.

An old capercaillie lives on the island. In Swedish it is tjädern. In English it is the capercaillie. No personal name. It is a big black bird. The brow is red, as red as the lingonberries (`js/pixelkonst.js`, the `lingon` sprite, `#e23b3b`). It struts among the lingonberry bushes and stays close to the jar, as if it were still waiting for the old keeper to come back and share. It does not speak. Looking at it uses "Undersök" / "Inspect", and what that shows is the hero's thought. The proposed line:

| Swedish | English |
| --- | --- |
| Tjädern vaktar burken. Den kanske väntar på någon. | The capercaillie guards the jar. Perhaps it's waiting for someone. |

Decided by William on 2026-12-17: it does not flee. When the keeper comes close it steps aside, and it stays near the jar. The ducks on Kvackholmen run to the water. This bird stays.

Decided the same day: the keeper can hit it. It does not fight back. It drops nothing. One hit, and it flies away. The old bird itself does not return. The jar stays on the stone. In the time before the flock arrives, the jar stands alone. The proposed thought as the bird goes:

| Swedish | English |
| --- | --- |
| Tjädern flyger bort. Burken står ensam nu. | The capercaillie flies away. The jar stands alone now. |

Then, after a random 1 to 5 in-game days, six capercaillies settle on Sylttoppen. They are hostile. They attack the keeper on Sylttoppen. They gather around the jar. They can be defeated, and they return the next day, so the island never fully forgives. The six are a new group. They are not the old bird come back. The old one stays gone. The number six, the return and the gathering were decided by William on 2026-12-17. An earlier recommendation had been a flock of three or four. He chose six. The same day he decided the days themselves: the countdown and the flock's return use the day counter. That counter is in the game as `g.dag`. The proposed line is for the moment the keeper first finds them. Whether that is a first-visit toast or a morning toast is still open. The words:

| Swedish | English |
| --- | --- |
| Tjädrarna har kommit. De glömmer inte. | The capercaillies have come. They don't forget. |

How this sits on the game:

- `fixed` in `js/varld.js` places nothing on island `l`. The jar, the flat stone and the birds are new. There is no Sylttoppen string in `js/sprak.js`.
- The flat stone is not a granite node. Granite on the island is `granit` (`NODE.granit`, 6 health) and it can be broken for stone. Breaking that granite leaves the jar where it sits.
- Buying the island clears its fog (`owned`). The jar and the old bird are there from the moment the island can be walked.
- The old keeper's inspect is an object of type `vaktare`. The prompt is "Undersök" / "Inspect" (`use.vaktare`). Using it calls `msg(tr('vaktare'))` (`js/handelser.js`). The jar and the bird use that same prompt, and the line is a toast of the same kind. The words above are the proposals for those toasts.
- Ducks are not saved. They are made again each time the game starts (`js/djur.js`). The old capercaillie stays until it is hit. The hit, the countdown and the fact of the flock have to live in the save. `g.fl` is the flag bag inside `g` (`js/spara.js`). A save with no such flag still has the bird and the jar. Do not rename the save key `dimskar-2`.
- Decided by William on 2026-12-17: the capercaillie countdown of 1 to 5 days, and the flock's return the next day, use the day counter. That counter is `g.dag` (`js/spara.js`). A new game starts it at 1. It increases by one when `g.day` wraps (`js/simulering.js`) and by one when the keeper sleeps (`sova` in `js/handelser.js`). The HUD shows "Dag N" / "Day N" (`dayN`). The countdown is chosen once, at the hit, and kept in the save. It counts steps of `g.dag`. Closing the game does not spend it. Old saves without `g.dag` guess it from play time.
- Foes in `FOE` (`js/varld.js`) are the small crabs, the fogkins, the bats and the Old Crab. Spiders are added beside that (`js/trollo.js`, `FOE.spindel`) and `spindelStopp` keeps them on Trollö. The six are a new foe. They attack on Sylttoppen, and they stay on that island. The decision does not set their health, their coins or their xp. The old bird is not one of them: one hit, it flies, and it drops nothing.
- The flock returns the next day on that day counter. Defeating all six does not set a flag that clears the island. The old bird's absence is the flag that stays.

For the developer: draw a jar of lingonberry jam on a flat stone on Sylttoppen, visible once the island is owned. The prompt is "Undersök" / "Inspect", and the toast is the jar line in the language already chosen. The mark on the lid is not decided. Draw an old capercaillie, big and black, with a brow as red as the lingonberries (`#e23b3b`). It struts among the bushes and stays near the jar, and it steps aside when the keeper comes close. The same prompt shows the thought. It does not speak, and it does not flee. One hit plays a fly-away. Set a saved flag so the old bird never comes back, and store a random countdown of 1 to 5 days, chosen once. The countdown depends on `g.dag`, the day counter in `js/spara.js`. Do not count days from `g.day`. When `g.dag` reaches the chosen day, spawn six hostile capercaillies on Sylttoppen, gathered around the jar. They can be defeated, and the next step of `g.dag` brings six back. Show the arrival line once, as a toast, the first time the keeper is on Sylttoppen after they have settled. If the keeper is already standing there when the days run out, that is the moment. A morning toast was the other way named for that line. It is still open, in [open-questions.md](open-questions.md). The recommendation is the first visit.

### Skvallerskär

Decided by William on 2026-12-17. This is canon. It is not on screen yet.

A ring of hollow stones stands on Skvallerskär. The wind whistles through them and carries gossip and whispers from the other islands. That is the source of the voices on Skvallerskär.

The island is the one in the table: key `k`, the east edge. Sandlådan, to the west, is the only land neighbour. North, south and east are sea, so the gossip comes across the water. The ground is the olive green in `DEF` (`#9fb07a`, `#b0c089`, `#8b9d69`). Heather flowers are painted on it, the same flowers as on Sylttoppen (`js/varld.js`, the paint for islands `l` and `k`). Amber, iron ore and birch grow there. Amber still needs an iron pick (`NODE.barn`). There is no coal on this island.

The weathered sign stays. It is still titled Vittrad skylt / Weathered sign, it still says that someone carved the order into the wood, and the prompt is still "Läs" / "Read" (`js/sprak.js`, `signRunes`, `runesText`, `use.skylt`). `fixed` places it at `o('k',8,4,{t:'skylt',id:'runor'})`. The ring is not the sign, and it is not the four rune stones on Klurskär. This decision does not say who carved the sign. That question stays open. It does not say who gave the island its name. The name was already Skvallerskär.

**Decided by William on 2026-12-17.** Nobody knows who raised the stones. They keep that secret. Do not name a raiser. Naming one would also decide who carved the sign, and that question is still open.

The voices are the wind. No person stands in the ring to speak them. The old keeper does not speak them. He does not speak at all. The fogkins do not speak them. They are scraps of fog, not a people.

**Decided by William on 2026-12-17.** Only the wind speaks through the stones. The fog does not take a turn, by night or by day. There is no hour at which the sea's breath replaces the gossip.

**Decided by William on 2026-12-17.** This is an exception to the choice, under **The choice**. The stones carry one whisper for Spare and one whisper for Slay. Each plays once. Only the branch the keeper chose is heard. The spared crab at the foot of the tower on Fyrskär is the visible reminder. This whisper is the single spoken echo, for both branches. Slay's later trace is that one whisper. There is still no epilogue line, and the win text does not change. The beats are canon. The sentences are a proposal, in [dialogue/skvallerskar.md](dialogue/skvallerskar.md). A save that has `g.fl.boss` and no `g.fl.krabba` took the old ending. It hears no crab echo. Do not read that flag as Slay.

What the other voices say, and how the keeper comes to hear one, are not canon. Still open, in [open-questions.md](open-questions.md), section 14: standing in the ring and using "Undersök" / "Inspect", one whisper per `g.dag`, no wind compass, and one whisper once after the light, with no loot. The other proposed lines are in the same dialogue file.

For the developer: draw a ring of hollow stones on Skvallerskär, visible once the island can be walked. Leave the middle walkable. Keep the pictures clear of the weathered sign, and do not move the sign. Do not change `runesText`. The stones are not granite nodes. They are not mined, and they drop nothing. Do not make them four, and do not carve the Klurskär shapes on them. Do not name who raised them. The lookout tower shows ore, amber and chests. The ring is none of those, and this decision does not change the tower. Do not add a whisper spoken by the fog, and do not gate a line on `night()`. When the keeper hears a whisper here, and `g.fl.krabba` is `skona`, the spare line may play once. When it is `doda`, the slay line may play once. Never both. If `g.fl.boss` is set and `g.fl.krabba` is absent, play neither. The commas of those two lines are not locked. The other whispers are proposals. Leave old saves on `dimskar-2`. One stone in that ring has a shell wedged in it. That shell is puzzle 9, under **The twelve puzzles** in [quests.md](quests.md).

## The archipelago

Decided by William on 2026-12-17. This is canon. It is the atlas of every island, and the deep history under it. It is not on screen yet, except where an earlier decision in this file is already in the game. The twelve puzzles that sit on these places are canon in their structure. The hint lines are not. Both are in [quests.md](quests.md).

The options that were not chosen are in [open-questions.md](open-questions.md), section 15. Trollö's origin is not among the decisions. It stays open, in section 4 of that file.

### Deep history

Decided by William on 2026-12-17. Five eras. The builders of the lighthouse are unnamed. Nothing in the history is older than about a hundred years. That span is the hundred years the beam swept into the cave on Nypö. The sentence "Stora fyren har alltid drivit dimman tillbaka." / "The Great Lighthouse has always pushed the fog back." stays. "Always" is this span. It is not a time before it.

**Before the lighthouse.** Still inside that span, at the start of it. The sea already breathed fog over the skerries, and the rock, the sand and the bushes already held what they hold now. No first people are named. No god put the islands down. Whether fogkins already stood up on a dark night before the tower is not said. They are scraps of fog, not a people.

**The building of it.** A tower was raised on Fyrskär. Who raised it is not known, and this decision does not name them. The old keeper is not the builder. He kept the light. The repair the new keeper makes, the lens and 6 glass and 8 pig iron and 4 rope, is the repair. It is not a list of what the first builders used. The iron could have been cut on Gruvliga skäret. That is the theme of that island, below. It still names no carrier.

**The old keeper's years.** He kept the light from the cottage on Hemskär. He picked lingonberries on Sylttoppen every autumn and left the jar. He was already lost on Varärjag, and already dead, while the lighthouse still worked. The page in his chest is the clue that the beam reached the cave and that something down there stirred. The commas of that page are still a proposal. He never met the crab.

**The dark after the lens.** The tower stood empty, which is how the climb was possible. The crab tried the four shell braziers first. That failed. Then it took the lens. In the dark it grew lonely. It is not evil. The fog lay thick, and fogkins came at night. The wrecks on Skrothögen, below, are from this dark. They are part of this decision.

**Now.** The chief sent the new keeper. The longship brought them to Hemskär and sailed away. The work is the work the game already gives, and then the light. The veil on Varärjag stays. Fogkins stay there at night. A spared crab at the foot of the tower is the visible reminder. The whisper on Skvallerskär is the spoken echo.

### Glitterbyxan

The north edge, key `r`. Only Sylttoppen lies to the south. Pale gold ground (`#d8c08e`, `#e4cf9f`, `#c6ac7a`). Amber, sand and granite. Amber in the ground still needs an iron pick.

The amber is sunlight that sat down. It is the day's warmth, kept in the sand after the sky has moved on. It is not a shard of the lens, and it is not a skärv. A skärv stays a coin. The name is a sailors' joke for that pale shore: a pair of glittering trousers. The island is drawn like the others, a rough oval. The trousers are the name.

The mood is bright, a little foolish, warm in the hand. The mystery is a seam of amber in the open sand that is warm while the sky is copper and cold again after. Nobody buried a relic there. That seam is puzzle 1. After the light, dusk still comes, because the copper hour is `g.day` and not the fog. The seam still glints then.

### Gruvliga skäret

Key `g`. Grey rock (`#a89a94`, `#b7aaa2`, `#958783`). Iron ore, coal and granite. Sylttoppen is to the east. Trollö is to the south. The name holds both a mine and a dread.

This is the rock that fed the tower. People cut iron here and took it south. No one who carried it is named. The dread is the quiet after the hammers, not a monster in the rock. Coal is the fuel of that work. The iron is the beams.

On the east face, toward the berries, one seam is paler than the rock around it. A length of iron was taken out, and the scar never weathered even. That seam is puzzle 2. It is not the boulder on Varärjag, and it is not a secret chest. After the light the quarry does not start again by itself. Fogkins stop here, as they stop everywhere except Varärjag.

### Sylttoppen

Already decided, under **Sylttoppen** above. North of Hemskär. The jar, the old capercaillie and the flock of six stay as they are. The light does not fetch the jar and does not send the flock away.

One ring of heather near the jar is too neat to be the random paint. It is where feet stopped scratching. The old keeper did not plant it. The heather whisper on Skvallerskär, if that proposal is heard, still does not say he planted the flowers. The neat ring is puzzle 7.

Neighbours: Glitterbyxan north, Gruvliga skäret west, Klurskär east, Hemskär south.

### Klurskär

Key `s`. East of Sylttoppen, north of Sandlådan. Blue-green ground (`#7fa88a`, `#90b898`, `#6c967b`). Granite, birch and lingonberries. Four rune stones around a locked chest. The shapes are not futhark. The order is on the weathered sign on Skvallerskär. Who carved that sign stays open.

The island is a polite trick. The answer is written on another island, a wrong press only goes dark, and the chest does not bite. A fifth stone sits outside the circle. It has no shape. It was never part of the order. It is not a `runa`, and a press on it must not enter `g.fl.rs`. That stone is puzzle 4. The menu futhark in `js/pixelkonst.js` is decoration. It is not these shapes.

The sign that solves the trick is not a neighbour. It is two bridges east, past Sandlådan. After the light the chest stays as the keeper left it. The shapes do not gain a new meaning.

### Nypö

Key `d`, the west edge. Only Trollö to the east. The cave, the braziers, the Old Crab and the choice stay as they are, under **The fog and the crab** and **The choice**.

The small crabs are ordinary pinches. "Nypa" sits in the name for them, not for the Old Crab's motive. They are not the Old Crab's young. Young crabs from this shore drift to the soft sand on Sandlådan. The game already spawns shore crabs only on these two islands (`b` and `d`). The walk between them is Trollö, then Hemskär.

Three shells sit in the rock above the cave mouth. Two open outward. One is turned the wrong way. They are not the braziers, not the nest, and not a gate. They are puzzle 12. After the light the cave stays a cave. The Old Crab is not put back in it. The shore crabs still wander.

### Trollö

Key `t`, west of Hemskär. The sleeper, the sign, the troll-pines, the chanterelles and the spiders stay as the game has them. The sign calls it a stone, and the stone has a nose. That is the theme.

Where the troll came from is not decided. The question stays in [open-questions.md](open-questions.md), section 4. This decision does not choose an origin.

The back of the warning sign has scratches and a few coins. It does not say where the troll came from. That back is puzzle 8. Neighbours: Nypö west, Gruvliga skäret north, Hemskär east, Varärjag south. After the light, spiders still come. They are not fogkins. A friend stays a friend. A stone stays a stone. The light does not wake the troll.

### Hemskär

The centre, and the home after the longship. The cottage, the well, the gravel, the jetty and the sign stay as they are. The sign does not gain a line. The melancholy is the empty post. The hope is that the bed is still a bed.

The well has had no line. A reed is tied around the bucket in a plain lashing, the same lashing as on one rib on Skrothögen. It is a mend. It is not the keeper's mark, and the knot is not one of the four rune shapes. That pair is puzzle 3. Neighbours: Trollö, Sylttoppen, Sandlådan, Kvackholmen. The tower is not a neighbour. Kvackholmen is between Hemskär and Fyrskär. After the light the cottage is still where the keeper sleeps. The ship does not come back.

### Sandlådan

Key `b`, east of Hemskär. Pale sand (`#ead7a0`, `#f3e4b6`, `#dcc68b`). A little reed and granite. Buying it brings two small crabs.

It is a nursery beach. The young crabs from Nypö's shore practice pinching in sand that gives. They are not the Old Crab's young. A wooden box lies tipped in the sand. Nobody claims it. If the crabs are left alone through a day, the morning sand holds a spiral. That spiral is puzzle 5. The name means the sandbox.

Neighbours: Hemskär west, Klurskär north, Skvallerskär east, Skrothögen south. After the light the crabs do not leave, and they do not become brave. The sand is only easier to see.

### Skvallerskär

Already decided, under **Skvallerskär** above. The east edge. Only Sandlådan to the west. Gossip comes across open water. The ring and the weathered sign are two objects. The shell in one hollow stone is puzzle 9. It is not a new whisper, and it does not name a raiser. After the light the wind does not retire, and the fog still does not speak.

### Varärjag

Already decided, under **Varärjag, where the fog lies thickest**. The sleeper is to the north. The ducks are to the east. Fyrskär is not a neighbour.

Beside the old keeper's rock, not on his lantern and not on the boulder over the chest, the damp holds a bird's foot. Three toes. It is not writing. He does not speak. It does not lift the veil and it does not light the lantern. That scratch is puzzle 11. It can still be read at night after the light, because this is the night the light did not cancel.

### Kvackholmen

Key `a`. South of Hemskär, north of Fyrskär, between them. Bright green (`#86b86c`, `#99c97b`, `#70a55f`). Reeds, birch, a little lingon. Five ducks, two plumages. They quack, flee to the water, and swim back. That flee stays. They are afraid of the keeper's feet. They are not afraid of the fog. A foggy night does not empty the reeds. They have no lines, and they are not messengers.

A stone duck sits at the edge of the reeds. It does not hatch and it does not quack. It is puzzle 6. Neighbours: Hemskär north, Fyrskär south, Varärjag west, Skrothögen east. The only road from home to the tower passes this quacking. After the light they still flee the keeper. No toast is added for them when the tower is lit.

**William, updated brief.** Kvackholmen is the only way from home to the lighthouse. The old keeper's daily walk to the light went across this island. That walk is a proposed trail piece in [dialogue/keeper-trail.md](dialogue/keeper-trail.md). The ducks still have no lines.

### Skrothögen

Key `m`. Dusty mauve ground (`#a39096`, `#b3a1a4`, `#8f7d85`). Iron ore, coal and granite. Kvackholmen is to the west. Sandlådan is to the north. South and east are sea.

The scrap is wrecks from the dark years, after the lens was taken and boats could not see the next skerry. The ribs have no names. The crews are not given names. This is not the old keeper's boat. He was lost on foot, on Varärjag, while the light still worked. This is not the lost sailor who was not chosen as the thief. The wood is still good in a fire.

Three ribs, three bells, different sizes. Which rib still has a dry locker is the mystery. The bells are puzzle 10. One rib wears the lashing from the well on Hemskär. That is a shared mend, not a shared owner. After the light the wrecks stay scrap. The dark years are over, and the ribs are only ribs.

### Fyrskär

Already decided. The south edge. Only Kvackholmen to the north. The Great Lighthouse, the repair, and the spared crab at its foot once the light is lit. There is no puzzle on this island. Goal 10 is the repair. The crab, on the spare branch, is a picture. The amber here is the same mineral as on Glitterbyxan, in a smaller amount. The tower was not built of it.

### What the developer draws

The new places are the seam on Glitterbyxan, the east face on Gruvliga skäret, the blank stone on Klurskär, the three shells above the cave on Nypö, the back of the sign on Trollö, the lashing on the well and on one rib, the tipped box on Sandlådan, the shell in the ring on Skvallerskär, the scratch on Varärjag, the stone duck on Kvackholmen, and the three bells on Skrothögen. How each one is solved, what it pays, and which of today's mechanics it uses, are in [quests.md](quests.md). The hint sentences there are a proposal. Do not rename `dimskar-2`. A new field on `g.fl` is enough for each puzzle. Absence means not solved.

## PROPOSED canon (writer, 2026-12-29, under William's delegation)

Not locked. William can veto. Until he accepts a point, the locked sentences above still stand. This section does not silently rewrite them. The clashes are also in [open-questions.md](open-questions.md).

**The ending may get new lines.** This overrides the 2026-12-17 decision that there is no epilogue and that the win text stays. The sequence is in [quests.md](quests.md) and [dialogue/ending.md](dialogue/ending.md). The chief still never appears. The old keeper's lantern stays unlit. The beam slides past the veil on Varärjag. "Ljuset når även Varärjag." / "The light reaches Varärjag too." is still not used.

**Hemskär trace.** The keeper's sign stays untouched. Notches by the cottage door, one for every night, with a little carved lighthouse at the bottom. The same mark is on the jar at Sylttoppen, drawn on the cloth knot. The jar line then says the old keeper's mark.

**Fog wolves.** They are in the game and were not in this bible. William's reason: the fog that the light drives off has to go somewhere, and the wolves come with it. They also hunt in the dark between the beam's sweeps. They still hunt after the light.

**Win text.** The current win text says the fogkins are gone. That contradicts Varärjag, and fog wolves still hunt. A corrected text is proposed in [dialogue/ending.md](dialogue/ending.md). `fyrLit` has the same clash.

**No part two.** There is no second light, no voyage and no new islands. The story closes on these thirteen islands. After the raiders sail home, the beam passes over the woken islands and the keeper is at home in the cottage.

**The old keeper's trail.** One small find on each island. Proposed in [dialogue/keeper-trail.md](dialogue/keeper-trail.md). He stays unnamed. He died on Varärjag before the theft. He never met the crab. His lantern is never lit.

**Raiders.** After the light, Danish raiders come for the lens. Proposed story in [dialogue/raiders.md](dialogue/raiders.md). The trial mechanics are recorded there. They are not in `js/` on `main`.

**Puzzle carvings.** Two carvings on other islands replace the old direct hints. Proposed in [dialogue/carvings.md](dialogue/carvings.md). The twelve puzzles are not in `js/` on `main`.

**Iron thralls.** Origin unsaid. One line may say the runes are older than the workshop.

**Island lines.** Arrival thoughts and after-light lines are in [dialogue/islands.md](dialogue/islands.md). They do not decide Trollö's origin.

**Logbook page.** The page in the Varärjag chest is already canon as a find. It is still not in the game. When it is added, it is a page panel, not a 2.4 s toast.

**Clue trail, braziers after the choice, Klurskär cloth, Slay's empty stone.** Proposed in [dialogue/clues.md](dialogue/clues.md). The crab still never speaks. The reason still lands after the choice.
