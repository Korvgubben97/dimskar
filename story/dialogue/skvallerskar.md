# Skvallerskär

The ring is canon, decided by William on 2026-12-17. It is not on screen yet. The full telling is in [world.md](../world.md), under **Skvallerskär**.

A ring of hollow stones stands on the island. The wind whistles through them and carries gossip and whispers from the other islands. That is the source of the voices. The weathered sign stays as it is. It is still read with "Läs" / "Read", and it still holds the rune order. The ring does not say who carved that sign. Who raised the stones is decided just below.

**Decided by William on 2026-12-17.** Nobody knows who raised the stones. Do not name a raiser. Only the wind speaks through them. The fog does not, by night or by day. There is no fog line.

**Decided by William on 2026-12-17.** The stones carry one spoken echo of the crab choice. Spare has one whisper, and Slay has one whisper. Each plays once, and only the branch the keeper chose is heard. The beats are canon. The sentences are a proposal. William has not locked the commas.

How the keeper hears a whisper, one listen per day, and one extra whisper after the light, are still proposals. The game does not read this file. A line here reaches the player only after it is also written into the game. Island names stay Swedish in both languages. Each whisper is at most about two short lines on screen. The quiet line is only what the ring says when the keeper has already listened today.

## What is already on the island

Skvallerskär is key `k`, the east edge, x 4 and y 2. Sandlådan, to the west, is its only land neighbour. The sign is placed by `fixed` at `o('k',8,4,{t:'skylt',id:'runor'})`. Amber, iron ore and birch grow there. Heather is painted on the ground, the same flowers as on Sylttoppen. There is no voice in the game today, and there is no ring.

The keeper is not speaking these lines. No one is standing in the ring. The old keeper does not speak. The fogkins do not speak.

## How a whisper is heard

**Proposal.** The recommendation is in [open-questions.md](../open-questions.md), section 14b and 14c.

The keeper stands in the ring and uses "Undersök" / "Inspect". That is the same prompt as the old keeper, the jar and the crab at the tower. It is not the sign's prompt. One whisper per in-game day. The day is `g.dag` in `js/spara.js`. It increases when `g.day` wraps, and again when the keeper sleeps (`sova`). A second listen on the same `g.dag` gets the quiet line, and nothing else.

The day's line is chosen from the table whose condition is true. A line the keeper has never heard waits ahead of one they have heard. Two go to the front the day they become true, and they never play a second time: the grudge, and the crab echo for the branch the keeper chose. The once-only stones do the same, if that proposal is taken. The others may come back on a later day. When nothing unheard is waiting, take the next line that may repeat. If the lens is still missing, and yesterday's line was not the Nypö line, prefer Nypö, so the hint comes back without being the only thing the island ever says.

The hour does not choose a line. The game has no wind direction. The proposal does not add one, and it does not add a night rule.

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

**PROPOSED, 2026-12-29.** One further whisper, while the lens is still missing, if this hearing is taken. It does not name who burned the shells. It is in [clues.md](clues.md).

| Swedish | English |
| --- | --- |
| Någon viskar om skal som brunnit. Inte om vem som bar dem. | Someone whispers about shells that burned. Not about who carried them. |

## The spoken echo of the crab

**Decided by William on 2026-12-17.** One whisper, once, for the branch the keeper chose. Spare is not praised. Slay is not scolded. Neither line says the crab sits at the tower. That picture stays on Fyrskär, and only after the light, and only on Spare. The tower crab is the visible reminder. These lines are the spoken one. There is no epilogue, and the win text does not change.

A save with `g.fl.boss` and no `g.fl.krabba` hears neither line. That save took the old ending. It is not Slay.

**Proposed wording.** That each line plays once, on its own branch, is canon. These sentences are a proposal, not a lock from William on the commas.

Spare, when `g.fl.krabba` is `skona`:

| Swedish | English |
| --- | --- |
| Någon på Nypö såg Gammelkrabban krypa undan. | Someone on Nypö saw the Old Crab creep away. |

Slay, when `g.fl.krabba` is `doda`:

| Swedish | English |
| --- | --- |
| På Nypö är grottan tyst. Gammelkrabban är borta. | On Nypö the cave is quiet. The Old Crab is gone. |

## Still a proposal

**Once only, after the light.** Would play a single time, when `g.fl.win` is set, and then never again. No item. No hidden chest. Not the old keeper's voice. He does not speak. Whether it plays is still open, in [open-questions.md](../open-questions.md), section 14d. It agrees with the decision that nobody knows who raised the stones. If that proposal is turned down, the stones still keep the secret. They just never say so.

| Swedish | English |
| --- | --- |
| Stenarna minns inte vem som reste dem. De minns bara vinden. | The stones do not remember who raised them. They only remember the wind. |

**Decided by William on 2026-12-17:** nobody knows who raised the stones, so this sentence would be true. Whether the stones ever say it is still open. Do not name a raiser in its place.
