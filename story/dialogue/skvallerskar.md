# Skvallerskär

The ring is canon, decided by William on 2026-12-17. It is not on screen yet. The full telling is in [world.md](../world.md), under **Skvallerskär**.

A ring of hollow stones stands on the island. The wind whistles through them and carries gossip and whispers from the other islands. That is the source of the voices. The weathered sign stays as it is. It is still read with "Läs" / "Read", and it still holds the rune order. The ring does not say who carved that sign, and it does not say who raised the stones.

The whispers, and the way of hearing them, are a proposal. William has not locked the commas. The game does not read this file. A line here reaches the player only after it is also written into the game. Island names stay Swedish in both languages. Each whisper is at most about two short lines on screen. There are twelve whispers. The quiet line is only what the ring says when the keeper has already listened today.

Four of the twelve wait on an open question: the two crab lines, the night line from the fog, and the once-only line. They are marked. They are not to be built until William and Cristian choose. The reasons are in [open-questions.md](../open-questions.md), section 14.

## What is already on the island

Skvallerskär is key `k`, the east edge, x 4 and y 2. Sandlådan, to the west, is its only land neighbour. The sign is placed by `fixed` at `o('k',8,4,{t:'skylt',id:'runor'})`. Amber, iron ore and birch grow there. Heather is painted on the ground, the same flowers as on Sylttoppen. There is no voice in the game today, and there is no ring.

The keeper is not speaking these lines. No one is standing in the ring. The old keeper does not speak. The fogkins do not speak.

## How a whisper is heard

**Proposal.** The recommendation is in [open-questions.md](../open-questions.md), section 14b and 14c.

The keeper stands in the ring and uses "Undersök" / "Inspect". That is the same prompt as the old keeper, the jar and the crab at the tower. It is not the sign's prompt. One whisper per in-game day. The day is `g.dag` in `js/spara.js`. It increases when `g.day` wraps, and again when the keeper sleeps (`sova`). A second listen on the same `g.dag` gets the quiet line, and nothing else.

The day's line is chosen from the table whose condition is true. A line the keeper has never heard waits ahead of one they have heard, with three exceptions that go to the front the day they become true: the grudge, the crab echo (if it is allowed), and the once-only stones. Those three never play a second time. The others may come back on a later day. When nothing unheard is waiting, take the next line that may repeat. If the lens is still missing, and yesterday's line was not the Nypö line, prefer Nypö, so the hint comes back without being the only thing the island ever says.

Night, for the fog line only, is `night()` above 0.6 in `js/simulering.js`. That is the same threshold the fogkins use. The game has no wind direction. The proposal does not add one.

A new field on `g.fl` is enough: the day last heard, and which once-lines have played. Absence means not yet, so an old save still loads. Do not rename the save key `dimskar-2`. Do not treat `g.fl.boss` on its own as Slay. A save from before the choice can have that flag, and it has no `g.fl.krabba`.

The quiet line, if the day is already spent:

| Swedish | English |
| --- | --- |
| Vinden har redan sagt sitt idag. | The wind has already had its say today. |

For the developer, if this proposal is taken: a new object, not a `skylt` and not a granite node. The prompt is "Undersök" / "Inspect", and the line is a toast (`msg`), in the language already chosen. A short whistle made in code can play with it. Not a recorded voice. Draw the ring east of the sign, toward the open sea, with a gap so the pictures do not overlap, and leave the middle walkable. The old point near 11, 7 sits clear of the sign at 8, 4. Not four stones, and no Klurskär shape carved on them. The stones are not mined and drop nothing. The lookout tower does not need to mark them.

## Whispers

**Proposed wording.** Conditions are the proposal. The sentences are not a lock from William.

| When | Swedish | English |
| --- | --- | --- |
| Nothing more particular is waiting. The first listen can be this. | Vinden går genom stenarna och kommer tillbaka med andras ord. | The wind goes through the stones and comes back with other people's words. |
| The lens is not found yet. No `g.fl.krabba`, no `g.fl.boss`, and no `lins` in the bag. It does not say who took the lens, or why. | Någon viskar om Nypö. Grottan där har inte varit tyst. | Someone whispers about Nypö. The cave there has not been quiet. |
| The keeper has not picked up coal yet (`g.st.kol` is still empty). Coal is not on this island. It also grows on Skrothögen and Nypö. The line names one place, not every place. | Kolet skvallrar inte härifrån. Det mumlar borta på Gruvliga skäret. | The coal doesn't gossip from here. It mutters over on Gruvliga skäret. |
| The troll has not been woken, befriended or turned to stone (`g.fl.troll` is unset). | På Trollö snarkar stenen. Någon säger: väck den inte. | On Trollö the stone snores. Someone says: do not wake it. |
| Any day. The heather is the paint already on this island and on Sylttoppen. It does not say the old keeper planted it. | Här blommar samma ljung som på Sylttoppen. Vinden känner ingen skillnad. | The same heather blooms here as on Sylttoppen. The wind can't tell them apart. |
| The old capercaillie was hit (`g.fl.tjader`). Once. It does not scold. | Sylttoppen bär agg. Tjädrarna glömmer inte. | Sylttoppen bears a grudge. The capercaillies don't forget. |
| The Great Lighthouse is lit (`g.fl.win`). It may repeat. It is not a change to the win text. | Öarna låter ljusare nu. Bara Varärjag svarar fortfarande lågt. | The islands sound brighter now. Only Varärjag still answers low. |
| Any day, and still after the light. The tone does not cheer up. The name stays Swedish. The question is the one the island is named for, the same question as the first step onto Varärjag. Hearing it here does not skip that toast. | Från Varärjag kommer ingen hel mening. Bara dimma, och: var är jag? | From Varärjag no whole sentence comes. Only fog, and: where am I? |

The Varärjag line is not "Ljuset når även Varärjag." / "The light reaches Varärjag too." That sentence was set aside. It says the opposite of the veil. Do not add it here, and do not add it to the win text.

The Nypö line is a hint toward the cave. It is not one of the three clues. It does not say that the beam gave no rest, that the shell braziers failed, or that the crab grew lonely. "Den ville bara ha lite ljus." / "It only wanted a little light." is not used.

## Whispers that wait

These are proposals in the same voice. The crab lines and the fog line meet a decision already written down. The once-only line is true only if nobody knows who raised the stones. Do not build any of them until section 14 says yes.

**The crab, after Spare.** Would play once, when `g.fl.krabba` is `skona`. It does not say that the crab sits at the tower. That picture is still found on Fyrskär, and only after the light.

| Swedish | English |
| --- | --- |
| Någon på Nypö såg Gammelkrabban krypa undan. | Someone on Nypö saw the Old Crab creep away. |

**The crab, after Slay.** Would play once, when `g.fl.krabba` is `doda`. It does not play for a save that only has `g.fl.boss`.

| Swedish | English |
| --- | --- |
| På Nypö är grottan tyst. Gammelkrabban är borta. | On Nypö the cave is quiet. The Old Crab is gone. |

Canon today says the spared crab at the foot of the tower is the only memory of the choice, and that Slay leaves no later trace. There is no epilogue line. These two whispers would be a second memory. They are not preachy on purpose: Spare is not praised, and Slay is not scolded. They still need an exception, written into [world.md](../world.md), before they are used. Until then they stay here so they are not put in the game by accident.

**The fog, at night, before the light.** Would be eligible when `night()` is above 0.6 and `g.fl.win` is unset. It would stop once the lighthouse is lit. It is not a fogkin speaking.

| Swedish | English |
| --- | --- |
| Havet andas genom stenarna. Orden är bara dimma. | The sea breathes through the stones. The words are only fog. |

Canon says the wind, carrying the other islands, is the source of the voices. The sea breathing fog is already true of Dimskär. A voice that is the fog itself would be a second source. Fogkins are scraps of fog, not a people, and they have no lines. This whisper needs a yes before it is used.

**Once only, after the light.** Would play a single time, when `g.fl.win` is set, and then never again. No item. No hidden chest. Not the old keeper's voice. He does not speak.

| Swedish | English |
| --- | --- |
| Stenarna minns inte vem som reste dem. De minns bara vinden. | The stones do not remember who raised them. They only remember the wind. |

This line is the recommendation only if nobody knows who raised the stones. If a raiser is named later, do not use it. It would be a lie.
