# Islands

Island lines, Swedish and English side by side. A line should stay within about two short lines on screen. The game does not read this file. A line here reaches the player only after it is also written into the game.

Island names and Dimskär stay Swedish in both languages. First-arrival thoughts are the hero's, shown once, the first time the keeper's feet are on that island. They are not the buy toast "[name] stiger ur dimman" / "[name] rises from the fog". Toasts show for about 2.4 seconds (`#msg`). A thought that short can be a toast. A sign, a page or a panel is named where the line must stay readable.

**What the game already says.** `js/data.js` (`DEF`) holds only the island names. `js/sprak.js` holds the buy toast, and then island text only where a place already speaks: Hemskär's sign, Trollö's sign and troll lines, Klurskär's locked chest and rune toasts, Nypö's cave, Skvallerskär's weathered sign, Varärjag's first step and the old keeper, Sylttoppen's jar and birds, Fyrskär's lighthouse. Glitterbyxan, Gruvliga skäret, Sandlådan, Kvackholmen and Skrothögen have no story line at all. The canon themes are in [world.md](../world.md), under **The archipelago**.

**PROPOSED, 2026-12-29.** The arrival thoughts, the new inspect lines, and the after-light lines below are proposals under William's delegation. Existing lines stay unless a note says they clash or are too long. Each such change is flagged.

A new small object is marked **NEW OBJECT**. The developer must add it. Existing objects are named.

## Glitterbyxan

No story text in the game. Amber, sand and granite. Canon: amber is sunlight that sat down in the sand. The name is a sailors' joke. The island is not drawn as trousers.

**First arrival.** Toast, once.

| Swedish | English |
| --- | --- |
| Sanden är blek. Något i den har hållit kvar dagen. | The sand is pale. Something in it has kept the day. |

**Inspect.** **NEW OBJECT:** a seam of amber in the open sand, not a `barn` node. Puzzle 1 already asks for this seam. Inspect by day:

| Swedish | English |
| --- | --- |
| Stenen är sval. Den ser ut som vanlig sand. | The stone is cool. It looks like ordinary sand. |

**After the light.** Dusk still comes. In the copper hour the same seam:

| Swedish | English |
| --- | --- |
| Kvällen är kopparfärgad. Sömmen glimmar än. | The evening is copper. The seam still glints. |

Do not call the amber a piece of the lens, and do not call it a skärv.

## Gruvliga skäret

No story text in the game. Iron, coal and granite. Canon: the quiet quarry. The iron could have gone to the tower. No carrier is named.

**First arrival.**

| Swedish | English |
| --- | --- |
| Här är tyst. Hammarna har slutat för länge sedan. | It is quiet here. The hammers stopped long ago. |

**Inspect.** **NEW OBJECT:** the pale cut on the east face, toward Sylttoppen. Puzzle 2. Not the Varärjag boulder.

| Swedish | English |
| --- | --- |
| Ett ljust ärr i berget. Järnet togs härifrån. | A pale scar in the rock. The iron was taken from here. |

Do not name who carried it.

**After the light.**

| Swedish | English |
| --- | --- |
| Stenbrottet vaknar inte av sig självt. | The quarry does not wake by itself. |

## Sylttoppen

Already has lines, in the game. Canon: the old keeper's lingonberry spot, the jar, the old capercaillie, the flock of six.

**First arrival.** New. The existing jar and bird lines stay.

| Swedish | English |
| --- | --- |
| Lingon mellan stenarna. Någon plockade här varje höst. | Lingonberries among the stones. Someone picked here every autumn. |

**Inspect.** The jar and the bird already have inspect lines. Keep them. The proposed jar wording, if the lighthouse mark is accepted, is below. That is a change to a line already in the game, flagged because the player is also a keeper.

Existing:

| Swedish | English |
| --- | --- |
| En burk lingonsylt med fyrvaktarens märke. Han hann aldrig hämta den. | A jar of lingonberry jam with the keeper's mark. He never came back for it. |

Proposed:

| Swedish | English |
| --- | --- |
| En burk lingonsylt med den gamle fyrvaktarens märke. Han hann aldrig hämta den. | A jar of lingonberry jam with the old keeper's mark. He never came back for it. |

Bird, fly-away and flock lines stay as they are. They do not clash, and they are not too long.

**After the light.**

| Swedish | English |
| --- | --- |
| Ljuset hämtar inte burken. Den står kvar. | The light does not fetch the jar. It stays. |

The flock is not sent away by the light.

## Klurskär

Existing text: locked chest, wrong order, right order. Canon: a polite trick. The answer is on Skvallerskär. A fifth stone outside the four has no shape. It is not a rune.

**First arrival.**

| Swedish | English |
| --- | --- |
| Fyra stenar runt en kista. Svaret står nog någon annanstans. | Four stones around a chest. The answer is probably somewhere else. |

**Inspect.** The four rune stones keep their existing use. **NEW OBJECT:** the blank fifth stone, not type `runa`. Puzzle 4.

| Swedish | English |
| --- | --- |
| Stenen utanför ringen har ingen form. Den hör inte till gåtan. | The stone outside the ring has no shape. It is not part of the riddle. |

**After the light.**

| Swedish | English |
| --- | --- |
| Kistan står som du lämnade den. Stenarna tiger. | The chest stands as you left it. The stones are silent. |

Existing lines "Låst. Runorna runt om verkar viktiga" / "Locked. The runes around it seem important", "Runorna slocknar" / "The runes go dark" and "Runorna svarar. Kistan är öppen!" / "The runes answer. The chest is open!" stay. They do not clash.

## Nypö

Existing text: cave name, gate, crab choice. Canon: the cave, the braziers, the Old Crab. Small shore crabs are not the Old Crab's young.

**First arrival.**

| Swedish | English |
| --- | --- |
| Grottan gapar i berget. Små krabbor går på stranden. | The cave opens in the rock. Small crabs walk the shore. |

**Inspect.** The cave mouth already exists (`grotta`). A look at the mouth, before entering, can be a new prompt on that object. Do not change "Gå in" / "Enter" as the way in. A second look:

| Swedish | English |
| --- | --- |
| Mörkt där inne. Något har gått ut och in. | Dark in there. Something has gone in and out. |

Do not name the theft on this line.

**After the light.** The Old Crab is not put back.

| Swedish | English |
| --- | --- |
| Grottan är fortfarande en grotta. Stranden är tystare. | The cave is still a cave. The shore is quieter. |

## Trollö

Existing text: warning sign, listen, wake, feed, friend, stone. Origin is **OPEN**. These lines are mood only. They do not say where the troll came from.

**First arrival.**

| Swedish | English |
| --- | --- |
| Skogen är tät. Något stort sover under mossan. | The forest is thick. Something large sleeps under the moss. |

**Inspect.** The warning sign already exists. Its front stays "Väck inte stenen." / "Do not wake the stone." That line is short and fits. Listen lines stay. A look at a troll-pine, existing node, no new object required:

| Swedish | English |
| --- | --- |
| Tallen är seg. Barken luktar mossa och sömn. | The pine is tough. The bark smells of moss and sleep. |

**After the light.** Spiders still come. The light does not wake the troll.

| Swedish | English |
| --- | --- |
| Ljuset väcker inte stenen. Skogen sover som förut. | The light does not wake the stone. The forest sleeps as before. |

If the troll is a friend, or stone, the arrival thought can stay. It does not decide an origin. Options are in [open-questions.md](../open-questions.md), section 4.

## Hemskär

Existing text: the keeper's sign, the Hemskär toast, sleep. Canon: the centre, the old keeper's cottage, the empty post. The sign stays untouched.

**First arrival.** The first toast is already the word Hemskär. A second thought, once, after that:

| Swedish | English |
| --- | --- |
| Stugan står tom. Sängen är ändå en säng. | The cottage stands empty. The bed is still a bed. |

**Inspect.** The well exists and has no line. Give it "Undersök" / "Inspect". The reed lashing is puzzle 3. The inspect can stay the puzzle hint, or this quieter line before the puzzle is known:

| Swedish | English |
| --- | --- |
| Hinken har ett vasstrå knutet om sig. En lagning. | The bucket has a reed tied around it. A mend. |

**NEW OBJECT**, from the ending brief: notches by the cottage door. The sign is not this object.

| Swedish | English |
| --- | --- |
| Skåror vid dörren, en för varje natt. Längst ner en liten fyr. | Notches by the door, one for every night. At the bottom, a little lighthouse. |

**After the light.**

| Swedish | English |
| --- | --- |
| Stugan är fortfarande där du sover. Skeppet kommer inte tillbaka. | The cottage is still where you sleep. The ship does not come back. |

The sign's words stay: "Välkommen till Hemskär. Stora fyren i söder slocknade när linsen stals, och sedan dess ligger dimman tät." / "Welcome to Hemskär. The Great Lighthouse in the south went dark when its lens was stolen, and the fog has lain thick ever since."

## Sandlådan

No story text. Buying it brings two small crabs. Canon: a nursery beach. The young crabs from Nypö's shore practise here. They are not the Old Crab's young.

**First arrival.**

| Swedish | English |
| --- | --- |
| Sanden ger efter. Små krabbor övar sig i den. | The sand gives way. Small crabs practise in it. |

**Inspect.** **NEW OBJECT:** the tipped wooden box. Nobody claims it.

| Swedish | English |
| --- | --- |
| En trälåda ligger stjälpt. Ingen gör anspråk på den. | A wooden box lies tipped over. Nobody claims it. |

**After the light.**

| Swedish | English |
| --- | --- |
| Krabborna stannar. Sanden syns bara bättre. | The crabs stay. The sand is only easier to see. |

Do not call them the Old Crab's children.

## Skvallerskär

Existing text: the weathered sign and the rune order. Canon: a ring of hollow stones, wind as the only voice, nobody knows who raised them. The ring is not in the game yet.

**First arrival.**

| Swedish | English |
| --- | --- |
| Vinden kommer över öppet vatten. Något viskar i den. | The wind comes over open water. Something whispers in it. |

**Inspect.** The sign stays "Läs" / "Read", and `runesText` stays. **NEW OBJECT:** the ring of hollow stones. Inspect in the ring. The hearing proposal is still open. One arrival-safe line, not a daily whisper:

| Swedish | English |
| --- | --- |
| Stenarna är ihåliga. Vinden går igenom dem. | The stones are hollow. The wind goes through them. |

Do not name a raiser. Do not repeat the rune order.

**After the light.**

| Swedish | English |
| --- | --- |
| Vinden slutar inte. Dimman talar fortfarande inte. | The wind does not stop. The fog still does not speak. |

## Varärjag

Existing text: first-step thought, secret boulder, old keeper. Canon: thickest fog, the name from "var är jag?", a veil that never lifts, fogkins still at night.

**First arrival.** Already in the game. Keep it. It fits, and it is not too long.

| Swedish | English |
| --- | --- |
| Dimman ligger tätare här. Var är jag? | The fog lies thicker here. Where am I? |

**Inspect.** The old keeper's line stays. It was approved.

| Swedish | English |
| --- | --- |
| Han sitter mot stenen med lyktan i knät. Dimman fann honom. | He sits against the stone with the lantern in his lap. The fog found him. |

The chest page is a **page panel**, in [old-keeper.md](old-keeper.md). Not a toast.

**After the light.** The veil stays. Do not write that the light reaches Varärjag.

| Swedish | English |
| --- | --- |
| Slöjan ligger kvar. Hans lykta är fortfarande släckt. | The veil remains. His lantern is still unlit. |

## Kvackholmen

No story text. Five ducks. Canon: they fear the keeper's feet, not the fog. They have no lines of their own. The arrival thought is the keeper's, not a duck speaking.

**First arrival.**

| Swedish | English |
| --- | --- |
| Vass och ankor. De lyfter när jag går nära. | Reeds and ducks. They lift when I walk close. |

**Inspect.** **NEW OBJECT:** the stone duck at the edge of the reeds. Puzzle 6. The live ducks stay without lines.

| Swedish | English |
| --- | --- |
| En anka av sten. Den kvackar inte, och den flyr inte. | A duck of stone. It does not quack, and it does not flee. |

**After the light.**

| Swedish | English |
| --- | --- |
| De flyr fortfarande mina fötter. Dimman skrämde dem aldrig. | They still flee my feet. The fog never frightened them. |

Do not add a toast for the ducks when the tower is lit, beyond this optional first step after the light, once.

## Skrothögen

No story text. Iron, coal, granite. Canon: unnamed wrecks from the dark years. Not the old keeper's boat.

**First arrival.**

| Swedish | English |
| --- | --- |
| Revben av vrak. Inga namn på träet. | Ribs of wrecks. No names on the wood. |

**Inspect.** **NEW OBJECT:** one rib. The bells are puzzle 10. This look is only the wreck.

| Swedish | English |
| --- | --- |
| Träet är gott nog för en eld. Åren var mörka. | The wood is still good for a fire. The years were dark. |

Do not name a crew. Do not make this the old keeper's boat.

**After the light.**

| Swedish | English |
| --- | --- |
| De mörka åren är över. Revbenen är bara revben. | The dark years are over. The ribs are only ribs. |

## Fyrskär

Existing text: dark lamp, repair, lit lamp. Canon: the Great Lighthouse. A spared crab sits at the foot once the light is lit.

**First arrival.**

| Swedish | English |
| --- | --- |
| Tornet står mörkt. Sockeln är sprucken. | The tower stands dark. The base is cracked. |

If the keeper first walks Fyrskär after the light, use the after-light line instead.

**Inspect.** The lighthouse already uses "Undersök" / "Inspect" and opens the repair panel. Keep `fyrDark`. The empty lens frame, before the repair, can be a second look. **NEW OBJECT** only if the frame is not already part of the dark lamp drawing: shell grit, from [clues.md](clues.md).

| Swedish | English |
| --- | --- |
| I den tomma linsramen sitter skalgrus. | Shell grit sits in the empty lens frame. |

**After the light.** `fyrLit` today says the fogkins no longer dare to come here. That clashes with Varärjag, and fog wolves still hunt. Flagged. Proposed replacement, also in [ending.md](ending.md):

| Swedish | English |
| --- | --- |
| Fyren lyser. Dimman viker, men inte överallt. | The lighthouse shines. The fog gives way, but not everywhere. |

Spare, inspect the crab, existing line, keep:

| Swedish | English |
| --- | --- |
| Gammelkrabban tittar upp mot ljuset. | The Old Crab looks up at the light. |

Slay, proposed empty stone, in [clues.md](clues.md).

## What already exists, and what changes

| Island | Text in the game today | Change proposed here |
| --- | --- | --- |
| Glitterbyxan | None | Arrival, seam inspect, copper-hour line. New object. |
| Gruvliga skäret | None | Arrival, east-face inspect, after-light. New object. |
| Sylttoppen | Jar, bird, fly-away, flock | Arrival and after-light added. Jar line revised only if the old-keeper mark is accepted. |
| Klurskär | Lock and rune toasts | Arrival, blank-stone inspect, after-light. New object. Existing toasts stay. |
| Nypö | Cave and crab | Arrival, cave-mouth look, after-light. Existing cave lines stay. |
| Trollö | Sign and troll | Arrival, troll-pine look, after-light. Existing lines stay. Origin not decided. |
| Hemskär | Sign, toast, sleep | Arrival, well inspect, notches. Sign stays. |
| Sandlådan | None | Arrival, box inspect, after-light. New object. |
| Skvallerskär | Weathered sign | Arrival, ring inspect, after-light. Sign stays. Ring is new. |
| Varärjag | First step, keeper, chest toast | After-light line added. Existing lines stay. |
| Kvackholmen | None | Arrival, stone duck, after-light. New object. Ducks stay silent. |
| Skrothögen | None | Arrival, rib inspect, after-light. New object. |
| Fyrskär | Dark lamp, lit lamp | Arrival, grit look. `fyrLit` proposed change, flagged. |

For the developer: first-arrival thoughts need a flag per island on `g.fl`. Absence means not yet shown. Old saves still load. Do not rename `dimskar-2`. After-light lines play once, the first time the keeper is on that island after `g.fl.win`, or on inspect where the table says inspect. Do not put a long line on a 2.4 s toast.
