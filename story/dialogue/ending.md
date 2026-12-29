# Ending

**PROPOSED canon.** The writer made these choices under William's delegation on 2026-12-29. William can veto them. They are not locked. The game does not read this file. A line here reaches the player only after it is also written into the game.

This proposal overrides an earlier decision. On 2026-12-17 William left the win text unchanged and asked for no epilogue line (see [open-questions.md](../open-questions.md), sections 2d and 10). The ending below adds new lines, a corrected win text, and a last picture. Until he accepts it, the old decision still stands in [world.md](../world.md).

Island names and Dimskär stay Swedish in both languages. The chief stays off screen. The Old Crab never speaks. The old keeper never speaks. His lantern stays unlit. The sentence "Ljuset når även Varärjag." / "The light reaches Varärjag too." is not used.

Toasts (`#msg` in `css/style.css`) show for about 2.4 seconds. Anything the player must be able to read sits on a **panel**, a **page**, or a **sign**. The beam pictures are panels, like the intro cards: each stays until a click, a tap, Space or Enter. The win box is already a panel. The logbook pages are panels. Do not put the ending on 2.4 s toasts.

The structure is in [quests.md](../quests.md), under **PROPOSED: the ending**.

## When it plays

The keeper repairs the Great Lighthouse. The game already says "Stora fyren lyser igen!" / "The Great Lighthouse shines again!" (`winMsg`) and sets the evening (`g.day=.8` in `js/paneler.js`). Then the beam sequence plays. The win box comes after that sequence, not 3.5 seconds after the repair. A save that already has `g.fl.win` does not replay the sequence. The last goal, once this proposal is taken, is already showing.

A save with `g.fl.boss` and no `g.fl.krabba` took the old cave ending. It gets the beam, the old-keeper picture, the troll picture, a short cave line that does not choose Spare or Slay, and the second light. It does not get a spared crab, an empty stone, or a whisper.

## 1. The beam, before the win box

Five pictures, in this order. Each is a panel. The picture does the work. The caption is one or two short lines.

The cottage on Hemskär. If the notches proposal is taken, the little lighthouse at the bottom of the door can be in the picture. The keeper's sign is not in this beat, and its words stay.

| Swedish | English |
| --- | --- |
| Strålen går över stugan på Hemskär. | The beam passes over the cottage on Hemskär. |

The troll on Trollö. One caption, three pictures. Sleeping, or never woken:

| Swedish | English |
| --- | --- |
| På Trollö sover stenen. Strålen väcker den inte. | On Trollö the stone sleeps. The beam does not wake it. |

A friend (`g.fl.troll` is the friend state the game already keeps):

| Swedish | English |
| --- | --- |
| På Trollö står trollet med sin gren. Strålen går förbi. | On Trollö the troll stands with its branch. The beam passes by. |

Turned to stone:

| Swedish | English |
| --- | --- |
| På Trollö är trollet sten. Strålen går över det. | On Trollö the troll is stone. The beam passes over it. |

The ducks on Kvackholmen. They still fear feet. They are not given a fear of the light.

| Swedish | English |
| --- | --- |
| Ankorna på Kvackholmen sitter i vassen. | The ducks on Kvackholmen sit in the reeds. |

The jar on Sylttoppen. The jar stays on the stone whether the old bird is there, gone, or the flock has come. The caption does not change for the flock.

| Swedish | English |
| --- | --- |
| Burken står kvar på Sylttoppen. | The jar still stands on Sylttoppen. |

Last, Varärjag. The beam slides past the thin veil. The old keeper's lantern stays unlit. This is the last picture of the sweep. It does not say the light reaches Varärjag.

| Swedish | English |
| --- | --- |
| Strålen glider förbi slöjan på Varärjag. Hans lykta förblir släckt. | The beam slides past the veil on Varärjag. His lantern stays unlit. |

If Varärjag has never been bought, the same caption still plays. The veil is there whether or not the keeper has walked the island. The picture can stay in fog. It does not reveal him to a keeper who never went.

## 2. The ending remembers

After the sweep, still before the win box, short panels. One for the crab, one for the troll, one for the old keeper. What the player did and found chooses the line. These are pictures with a caption, not toasts.

### The crab

Spare, and the light is lit. The crab is already the picture at the foot of the tower. The caption:

| Swedish | English |
| --- | --- |
| Gammelkrabban sitter vid fyren. Den tittar upp mot ljuset. | The Old Crab sits by the lighthouse. It looks up at the light. |

Slay. No crab at the tower. The cave is quiet. This does not scold.

| Swedish | English |
| --- | --- |
| Grottan på Nypö är tyst. Linsen sitter i fyren. | The cave on Nypö is quiet. The lens sits in the lighthouse. |

Old ending, `g.fl.boss` and no `g.fl.krabba`:

| Swedish | English |
| --- | --- |
| Linsen är tillbaka i fyren. | The lens is back in the lighthouse. |

### The troll

The three troll captions in the beam, above, are the memory. They are not repeated here.

### The old keeper

Found: the keeper has inspected him, or has opened his chest, or has walked Varärjag and seen him. The game can treat a visit to Varärjag as found, since he is visible from the first step.

| Swedish | English |
| --- | --- |
| På Varärjag sitter han kvar mot stenen. Lyktan är släckt. | On Varärjag he still sits against the stone. The lantern is unlit. |

Not found: Varärjag was never walked.

| Swedish | English |
| --- | --- |
| Varärjag låg i dimman. Du såg honom aldrig. | Varärjag lay in the fog. You never saw him. |

He does not speak in either line. The lantern is not lit.

## 3. The chief is answered

The chief asked, on card 4, that the keeper find out what happened. He never appears. No portrait, no landing, no message. The answer is a page the new keeper writes in the old keeper's logbook, after the win box, or as the last page of the ending before free play. A **page panel**. The keeper's sign is not used.

Spare:

| Swedish | English |
| --- | --- |
| Linsen var hos Gammelkrabban på Nypö. | The lens was with the Old Crab on Nypö. |
| Ljuset gjorde den illa. Jag skonade den. | The light hurt it. I spared it. |
| Fyren lyser igen. Hövdingen får veta det här. | The lighthouse shines again. The chief will know this. |

Slay:

| Swedish | English |
| --- | --- |
| Linsen var hos Gammelkrabban på Nypö. | The lens was with the Old Crab on Nypö. |
| Ljuset gjorde den illa. Jag dödade den. | The light hurt it. I slew it. |
| Fyren lyser igen. Hövdingen får veta det här. | The lighthouse shines again. The chief will know this. |

Old ending, no `g.fl.krabba`:

| Swedish | English |
| --- | --- |
| Linsen är tillbaka i fyren. | The lens is back in the lighthouse. |
| Vad som hände i grottan står inte på den här sidan. | What happened in the cave is not on this page. |

The page does not say the crab is evil. It does not light the old keeper's lantern. It does not bring the chief on screen.

## 4. Corrected win text

**Contradiction, flagged.** The win text in the game today (`js/sprak.js`, `winText`) says:

| Swedish | English |
| --- | --- |
| Du har väckt Dimskär. Dimlingarna är borta och ljuset syns på varje ö. | You have woken Dimskär. The fogkins are gone and the light can be seen on every island. |

That sentence is already false for Varärjag: fogkins still come there, and a veil stays. Fog wolves (`dimvarg`) also still hunt after the light, because `vargar` in `js/dimvarg.js` never checks `g.fl.win`. The lighthouse panel `fyrLit` says the fogkins no longer dare to come here. The same clash.

**Proposed win text**, if William accepts new ending lines. The stats line and "you can keep playing" stay. The first sentence changes.

| Swedish | English |
| --- | --- |
| Du har väckt Dimskär. Ljuset driver dimman tillbaka. | You have woken Dimskär. The light drives the fog back. |
| På Varärjag ligger slöjan kvar. Dimvargarna jagar mellan svepen. | On Varärjag the veil remains. The fog wolves hunt between the sweeps. |

Proposed `fyrLit`, same facts, shorter, because that panel is the lighthouse itself:

| Swedish | English |
| --- | --- |
| Fyren lyser. Dimman viker, men inte överallt. | The lighthouse shines. The fog gives way, but not everywhere. |

Until William accepts this, do not edit those strings. The clash stays flagged in [open-questions.md](../open-questions.md).

## 5. A new last goal

Goal 11 today is "Skärgården lyser igen. Utforska fritt!" / "The archipelago shines again. Explore freely!" and its check is `()=>0`, so it never completes (`js/data.js`, `QU`).

**PROPOSAL.** After the light, the last goal becomes a pointer, still free play. It does not lock the lighthouse. The twelve puzzles stay optional. The names Öbit / Isle bit, and the shelf east of Klurskär, stay proposals from [quests.md](../quests.md).

| Swedish | English |
| --- | --- |
| Samla öbitarna. Den blanka stenen på Klurskär väntar. | Gather the isle bits. The blank stone on Klurskär is waiting. |

Whispers on Skvallerskär, if that hearing proposal is taken, are part of the same free time. They are not required by this goal sentence.

The goal can complete when twelve bits are seated and the shelf is there, if that finale is accepted. Until then it can stay open, the way goal 11 stays open now. Completing it is optional. Free play continues after.

## 6. The final image

After the win box, and after the keeper's page, one last picture. Far out at sea a second light blinks back, then goes dark. No name. No island. No explanation. Not Vilseskär. Not Kråkskär. A panel, held until the keeper clicks.

| Swedish | English |
| --- | --- |
| Långt ute till havs blinkar ett andra ljus. Sedan slocknar det. | Far out at sea a second light blinks back. Then it goes dark. |

The hook is called **A light answers**. Nothing else is said.

## What the developer would need

New, and not in the game:

- A beam sequence of five panels, after `winMsg` and before `winText`. Click to advance, like the intro. Do not use 2.4 s toasts.
- Troll state already exists (`g.fl.troll`, friend, stone). Pick the caption from that.
- Remember-panels for crab (`g.fl.krabba`), and for the old keeper (Varärjag walked, or his inspect, or chest `hem2` opened).
- Two logbook page panels, Spare and Slay, plus the old-ending page. Chief stays off screen.
- If accepted: new `winText` and `fyrLit` strings in both languages.
- If accepted: goal 11's sentence replaced, still not a lock on play.
- The second light: one panel, no new island in `ISL`.
- Flag `g.fl.slut` or similar so a reload does not replay the sequence. Absence means not yet shown. Do not rename `dimskar-2`.
- Fog wolves: leave them hunting after the light. The proposed reason is in [world.md](../world.md).
