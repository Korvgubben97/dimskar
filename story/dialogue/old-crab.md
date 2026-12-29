# The Old Crab

New canon, decided by William on 2026-12-17. In the game since 2026-12-17 (`js/krabban.js`, lines in `js/sprak.js`), with the proposed wording below where nothing else was locked. The game does not read this file. A line here reaches the player only after it is also written into the game.

The Old Crab never speaks. The buttons are the keeper's choice. The thoughts are the keeper's. The full telling is in [world.md](../world.md).

The fight in the upper room of the cave on Nypö still happens. The crab has 46 health. Coming into the room still shows only the name, "Gammelkrabban" / "The Old Crab". When its health runs out, it lies still. The defeat toast does not play, and the crab stays where it is, until the keeper chooses.

The order is fixed. The two thoughts do not come first.

1. The crab's health runs out. The choice prompt and the two buttons.
2. The branch line. Slay: "Gammelkrabban är borta." Spare: "Gammelkrabban släpper linsen och kryper undan."
3. Then the two thoughts, in both branches. On Slay they play when the lens is picked up from the nest, after "Linsen ligger bland skalen i boet." On Spare they play after the spare line.

## The choice

One prompt, then two buttons. Each line is about one short line on screen. No thoughts yet.

| Swedish | English |
| --- | --- |
| Gammelkrabban ligger stilla och tittar på dig. | The Old Crab lies still and looks at you. |
| Skona | Spare |
| Döda | Slay |

"Skona" / "Spare" is the spare button. "Döda" / "Slay" is the slay button.

## Slay

The crab disappears. The lens is not dropped by the crab. It is found in the nest in the upper room. The first line is the toast for the choice. The second is what the keeper reads at the nest. Picking the lens up gives Fyrlins / the Lighthouse lens (the item `lins`) and completes goal 9. The lens stays among the shells until then. The two thoughts play at that pickup, after the nest line.

| Swedish | English |
| --- | --- |
| Gammelkrabban är borta. | The Old Crab is gone. |
| Linsen ligger bland skalen i boet. | The lens lies among the shells in its nest. |

## Spare

The crab lives, and it gives up the lens. The lens is given, and goal 9 completes. The crab creeps away. It does not stay to be fought. The two thoughts play after this line.

| Swedish | English |
| --- | --- |
| Gammelkrabban släpper linsen och kryper undan. | The Old Crab lets go of the lens and creeps away. |

The line in the game today, "Gammelkrabban är besegrad!" / "The Old Crab is defeated!" (`js/sprak.js`, `bossDown`), is not the line for either branch.

## The thoughts

Canon, William, 2026-12-17. They come after the choice, in both branches, so the truth lands darker. They are the keeper's thoughts. The crab does not say them.

On Spare they follow the spare line. On Slay they follow the nest line, when the lens is picked up. Same two lines, same order, both branches.

**Proposed wording.** The order above is canon. These sentences are a proposal for the words, not a lock from William on the commas.

| Swedish | English |
| --- | --- |
| Fyrens ljus nådde ända hit ner, natt efter natt. | The lighthouse beam reached all the way down here, night after night. |
| Den ville bara ha ett ljus som inte gjorde ont. | It only wanted a light that didn't hurt. |

## Claw marks in the brazier room

Canon, William, 2026-12-17. The middle room has no written inscription. "Den ville bara ha lite ljus." / "It only wanted a little light." is not used. Around the shells are the crab's own claw marks, shaped like little suns. The prompt is "Undersök" / "Inspect". What it shows is the keeper's own thought. The marks are the softer light it tried first. That attempt failed, and only then did it take the lens. The order is canon, in [world.md](../world.md). The inspect sentences stay a proposal.

**Proposed wording.** That the marks are there, and that inspecting them shows a thought, is canon. These sentences are a proposal for the words.

| Swedish | English |
| --- | --- |
| Klorepor runt skalen, som små solar. Någon har försökt rita ett ljus. | Claw marks around the shells, like little suns. Someone tried to draw a light. |

## At the foot of the tower

Canon, decided by William on 2026-12-17. Only the spare branch, and only after the Great Lighthouse is lit. The Old Crab sits at the foot of the tower on Fyrskär. It is harmless. It does not fight, and it does not follow. It is not in the cave. This is the visible reminder of the choice. There is no epilogue line. Slay leaves no crab there. Before the light is lit, a spared crab has crept away. The prompt is "Undersök" / "Inspect".

**Decided by William on 2026-12-17, later the same day.** The spoken echo is not this picture. The stones on Skvallerskär carry one whisper, once, for the branch the keeper chose. That is the single spoken reminder, for Spare and for Slay. Slay's later trace is that whisper. The sentences are a proposal, in [skvallerskar.md](skvallerskar.md). A save with `g.fl.boss` and no `g.fl.krabba` hears neither.

**Proposed wording.** That the crab sits there is canon. This sentence is a proposal, not a lock from William on the commas.

| Swedish | English |
| --- | --- |
| Gammelkrabban tittar upp mot ljuset. | The Old Crab looks up at the light. |

## After the choice: the braziers again

**PROPOSED, 2026-12-29.** The two thoughts still come first, after the branch. Then, if the keeper inspects the shell braziers again, two further thoughts say the shells are older than the empty tower, and that the light in them was not enough. The crab does not speak. The lines are in [clues.md](clues.md). They do not play before the buttons.

The game leaves one brazier already burning, and all four burn once the second gate is open. A line that called them cold would fight that drawing. That clash is flagged in [open-questions.md](../open-questions.md).

## Slay, at the tower

**PROPOSED, 2026-12-29.** Slay still draws no crab at the foot of the tower. One small picture may be added: the stone there is empty. The optional inspect line is in [clues.md](clues.md). The whisper on Skvallerskär stays the spoken trace.
