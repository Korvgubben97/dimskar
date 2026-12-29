# Ending

**PROPOSED.** Two endings, in a row. Lighting the lighthouse answers what happened to the lens. Sending the raiders home answers who looks after the light now. William can veto. The game does not read this file.

There is no part two. No second light. No voyage. No new islands.

This still overrides the 2026-12-17 decision that the win text stays and that there is no epilogue, if William accepts new ending lines. Until then that older decision stands.

Island names and Dimskär stay Swedish. The chief stays off screen. The Old Crab never speaks. The old keeper never speaks. His lantern stays unlit. "Ljuset når även Varärjag." / "The light reaches Varärjag too." is not used.

Toasts last about 2.4 seconds. The beam, the memories, the logbook page, the captain's last line and the closing image are **panels** or **pages**.

Raider lines are in [raiders.md](raiders.md). The trail is in [keeper-trail.md](keeper-trail.md).

## First ending: the light

After the repair, before the win box.

### The beam

| Swedish | English |
| --- | --- |
| Strålen går över stugan på Hemskär. | The beam passes over the cottage on Hemskär. |

Troll asleep:

| Swedish | English |
| --- | --- |
| På Trollö sover stenen. Strålen väcker den inte. | On Trollö the stone sleeps. The beam does not wake it. |

Troll friend:

| Swedish | English |
| --- | --- |
| På Trollö står trollet med sin gren. Strålen går förbi. | On Trollö the troll stands with its branch. The beam passes by. |

Troll stone:

| Swedish | English |
| --- | --- |
| På Trollö är trollet sten. Strålen går över det. | On Trollö the troll is stone. The beam passes over it. |

| Swedish | English |
| --- | --- |
| Ankorna på Kvackholmen sitter i vassen. | The ducks on Kvackholmen sit in the reeds. |
| Burken står kvar på Sylttoppen. | The jar still stands on Sylttoppen. |
| Strålen glider förbi slöjan på Varärjag. Hans lykta förblir släckt. | The beam slides past the veil on Varärjag. His lantern stays unlit. |

### What the ending remembers

Spare:

| Swedish | English |
| --- | --- |
| Gammelkrabban sitter vid fyren. Den tittar upp mot ljuset. | The Old Crab sits by the lighthouse. It looks up at the light. |

Slay:

| Swedish | English |
| --- | --- |
| Grottan på Nypö är tyst. Linsen sitter i fyren. | The cave on Nypö is quiet. The lens sits in the lighthouse. |

Old cave ending, no `g.fl.krabba`:

| Swedish | English |
| --- | --- |
| Linsen är tillbaka i fyren. | The lens is back in the lighthouse. |

Old keeper found:

| Swedish | English |
| --- | --- |
| På Varärjag sitter han kvar mot stenen. Lyktan är släckt. | On Varärjag he still sits against the stone. The lantern is unlit. |

Not found:

| Swedish | English |
| --- | --- |
| Varärjag låg i dimman. Du såg honom aldrig. | Varärjag lay in the fog. You never saw him. |

### The keeper's page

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

Old ending:

| Swedish | English |
| --- | --- |
| Linsen är tillbaka i fyren. | The lens is back in the lighthouse. |
| Vad som hände i grottan står inte på den här sidan. | What happened in the cave is not on this page. |

### Win text

The current win text says the fogkins are gone. That is false for Varärjag, and fog wolves still hunt. Proposed:

| Swedish | English |
| --- | --- |
| Du har väckt Dimskär. Ljuset driver dimman tillbaka. | You have woken Dimskär. The light drives the fog back. |
| Dimman tar vägen någonstans. Vargarna kommer med den. | The fog goes somewhere. The wolves come with it. |

Then play continues. The raiders are the next morning. The story is not closed yet.

## Second ending: the raiders go home

After the fifth camp is beaten and the ships have gone. Lines for the camps are in [raiders.md](raiders.md).

Closing image, a **panel**:

| Swedish | English |
| --- | --- |
| Strålen går över de väckta öarna. Du är hemma i stugan. | The beam passes over the woken islands. You are at home in the cottage. |

The keeper looks after the light. The old keeper is not forgotten if the trail reached Varärjag. The veil is still there.

## What the developer would need

- Beam panels, memory panels, and the Spare/Slay page, at the lighting.
- No second-light panel.
- Raider sequence after the light, then the closing panel.
- Flags on `g.fl`. Do not rename `dimskar-2`.
- Puzzles and raiders are not in `js/` on `main`. These lines wait for those builds.
