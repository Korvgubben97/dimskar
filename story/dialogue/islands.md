# Islands

Island lines, Swedish and English side by side. About two short lines on screen. The game does not read this file.

This file holds first-arrival thoughts and, where it fits, one line after the light. The old keeper's trail find on each island is in [keeper-trail.md](keeper-trail.md), and is not repeated here. Puzzle carvings are in [carvings.md](carvings.md). Existing game lines stay unless a note says they clash.

Island names stay Swedish. Arrival thoughts are toasts, once. After-light lines are toasts, once, the first time the keeper is on that island after the light.

**PROPOSED.** William can veto.

## Glitterbyxan

| When | Swedish | English |
| --- | --- | --- |
| Arrival | Sanden är blek. Något i den har hållit kvar dagen. | The sand is pale. Something in it has kept the day. |
| After the light | Kvällen blir kopparfärgad än. Sömmen kan glimma. | Evening still turns copper. The seam can still glint. |

## Gruvliga skäret

| When | Swedish | English |
| --- | --- | --- |
| Arrival | Här är tyst. Hammarna har slutat för länge sedan. | It is quiet here. The hammers stopped long ago. |
| After the light | Stenbrottet vaknar inte av sig självt. | The quarry does not wake by itself. |

## Sylttoppen

Existing jar, bird, fly-away and flock lines stay. Proposed jar change, only if the old-keeper mark is accepted:

| Swedish | English |
| --- | --- |
| En burk lingonsylt med den gamle fyrvaktarens märke. Han hann aldrig hämta den. | A jar of lingonberry jam with the old keeper's mark. He never came back for it. |

| When | Swedish | English |
| --- | --- | --- |
| Arrival | Lingon mellan stenarna. Någon plockade här varje höst. | Lingonberries among the stones. Someone picked here every autumn. |
| After the light | Ljuset hämtar inte burken. Den står kvar. | The light does not fetch the jar. It stays. |

## Klurskär

Existing lock and rune toasts stay.

| When | Swedish | English |
| --- | --- | --- |
| Arrival | Fyra stenar runt en kista. Svaret står nog någon annanstans. | Four stones around a chest. The answer is probably somewhere else. |
| After the light | Kistan står som du lämnade den. Stenarna tiger. | The chest stands as you left it. The stones are silent. |

## Nypö

| When | Swedish | English |
| --- | --- | --- |
| Arrival | Grottan gapar i berget. Små krabbor går på stranden. | The cave opens in the rock. Small crabs walk the shore. |
| After the light | Grottan är fortfarande en grotta. Stranden är tystare. | The cave is still a cave. The shore is quieter. |

## Trollö

Origin stays open. Existing sign and troll lines stay.

| When | Swedish | English |
| --- | --- | --- |
| Arrival | Skogen är tät. Något stort sover under mossan. | The forest is thick. Something large sleeps under the moss. |
| After the light | Ljuset väcker inte stenen. Skogen sover som förut. | The light does not wake the stone. The forest sleeps as before. |

## Hemskär

The keeper's sign stays.

| When | Swedish | English |
| --- | --- | --- |
| Arrival | Stugan står tom. Sängen är ändå en säng. | The cottage stands empty. The bed is still a bed. |
| After the light | Stugan är fortfarande där du sover. | The cottage is still where you sleep. |

## Sandlådan

| When | Swedish | English |
| --- | --- | --- |
| Arrival | Sanden ger efter. Små krabbor övar sig i den. | The sand gives way. Small crabs practise in it. |
| After the light | Krabborna stannar. Sanden syns bara bättre. | The crabs stay. The sand is only easier to see. |

## Skvallerskär

The weathered sign stays. Only the wind speaks.

| When | Swedish | English |
| --- | --- | --- |
| Arrival | Vinden kommer över öppet vatten. Något viskar i den. | The wind comes over open water. Something whispers in it. |
| After the light | Vinden slutar inte. Dimman talar fortfarande inte. | The wind does not stop. The fog still does not speak. |

## Varärjag

Keep the first-step thought and the old keeper's inspect line.

| When | Swedish | English |
| --- | --- | --- |
| Arrival | Dimman ligger tätare här. Var är jag? | The fog lies thicker here. Where am I? |
| After the light | Slöjan ligger kvar. Hans lykta är fortfarande släckt. | The veil remains. His lantern is still unlit. |

## Kvackholmen

Ducks stay silent. The only road from Hemskär to Fyrskär crosses here.

| When | Swedish | English |
| --- | --- | --- |
| Arrival | Vass och ankor. De springer när jag går nära. | Reeds and ducks. They run when I walk close. |
| After the light | De flyr fortfarande mina fötter. Dimman skrämde dem aldrig. | They still flee my feet. The fog never frightened them. |

## Skrothögen

| When | Swedish | English |
| --- | --- | --- |
| Arrival | Revben av vrak. Inga namn på träet. | Ribs of wrecks. No names on the wood. |
| After the light | De mörka åren är över. Revbenen är bara revben. | The dark years are over. The ribs are only ribs. |

## Fyrskär

| When | Swedish | English |
| --- | --- | --- |
| Arrival, light still dark | Tornet står mörkt. Sockeln är sprucken. | The tower stands dark. The base is cracked. |
| After the light | Fyren lyser. Dimman viker, men inte överallt. | The lighthouse shines. The fog gives way, but not everywhere. |

`fyrLit` today says the fogkins no longer dare to come here. That clashes with Varärjag. The proposed replacement is the after-light line above, and the win text in [ending.md](ending.md).

## What the developer would need

One arrival flag and one after-light flag per island on `g.fl`. Absence means not shown. Do not rename `dimskar-2`. Trail objects are listed in [keeper-trail.md](keeper-trail.md).
