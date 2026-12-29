# Clues, traces and small lines

**PROPOSED canon.** Written under William's delegation on 2026-12-29. William can veto. The game does not read this file.

Island names and Dimskär stay Swedish in both languages. Each inspect line is about two short lines. Toasts show for about 2.4 seconds (`#msg`). A line that must be kept is marked **panel**, **page** or **sign**. Inspect thoughts may stay toasts, because the object stays on the island and the keeper can look again.

The keeper's sign on Hemskär is not changed. The Old Crab never speaks. The chief never appears.

## The logbook page on Varärjag

Canon already: a page is in the chest, and the proposed sentences are in [old-keeper.md](old-keeper.md). This file only adds the showing.

The page is a **page panel**, not a 2.4 s toast. Opening the chest still pays 25 skärv and 3 amber. The boulder toast stays. He wrote it while the lighthouse still worked. It does not name the crab.

| Swedish | English |
| --- | --- |
| Ljuset når ända in i grottan på Nypö. Något där nere rör sig varje natt. | The beam reaches all the way into the cave on Nypö. Something down there stirs every night. |

For the developer: after the chest opens, `show()` the page. Do not `msg()` it. The page can carry the little lighthouse mark, the same mark as the notches and the jar, if that mark is accepted.

## Hemskär: notches by the cottage door

The keeper's sign stays as it is. Beside the cottage door, notches, one for every night. At the bottom, a little carved lighthouse. The same mark is on the jar at Sylttoppen, drawn on the cloth knot, because the sprite is a tied cloth (`js/pixelkonst.js`, `S.syltburk`).

Prompt: "Undersök" / "Inspect". The line may be a toast. The notches stay, so the keeper can look again.

| Swedish | English |
| --- | --- |
| Skåror vid dörren, en för varje natt. Längst ner en liten fyr. | Notches by the door, one for every night. At the bottom, a little lighthouse. |

The jar line, revised so it names the old keeper. The player is also a keeper.

| Swedish | English |
| --- | --- |
| En burk lingonsylt med den gamle fyrvaktarens märke. Han hann aldrig hämta den. | A jar of lingonberry jam with the old keeper's mark. He never came back for it. |

This answers the open jar-mark question in PR #40 and in [open-questions.md](../open-questions.md), section 13b: a small lighthouse, on the cloth knot.

## Three clues along the seven building goals

Goals 1 to 7 are gathering, building, trading and smelting (`QU` in `js/data.js`). They have no story today. These clues raise a doubt. They do not say who took the lens, or why. The three canon clues (the logbook page, the claw marks, the two thoughts after the choice) still carry the motive.

### Goal 4. The first island

When the keeper buys the first island and walks its shore, soot-blackened shells have washed up. Inspect. A toast is enough. The shells stay.

| Swedish | English |
| --- | --- |
| Skal svärtade av sot har spolats upp. Någon har eldat med skal. | Shells blackened with soot have washed up. Someone has been burning shells. |

Do not name Nypö, the crab, or the lens.

### Goal 6. The forge

After four pig iron have been smelted, the keeper can inspect the forge. A toast.

| Swedish | English |
| --- | --- |
| Sotet i ässjan liknar sotet på skalen vid stranden. | The soot in the forge is like the soot on the shells by the shore. |

If the shore shells were never seen, the line still works as a smaller doubt:

| Swedish | English |
| --- | --- |
| I askan ligger ett skal, svart av sot. | In the ash lies a shell, black with soot. |

Use the first line if the shore clue has been seen, otherwise the second. Neither names the thief.

### Goal 7. The iron pick, and Fyrskär

The iron pick is what opens amber (`NODE.barn`, tier 1). Fyrskär has amber. Once the pick is crafted, and once Fyrskär can be walked, the empty lens frame can be inspected. Before the repair, the lamp is dark (`fyrDark`).

| Swedish | English |
| --- | --- |
| I den tomma linsramen sitter skalgrus. | Shell grit sits in the empty lens frame. |

Do not say claws. Do not say crab. The grit is the doubt.

### A gossip line, if the ring is heard

Not tied to a numbered goal. Skvallerskär is often walked around these goals. If the hearing proposal is taken, one whisper may play while the lens is still missing. It does not replace the Nypö whisper already proposed in [skvallerskar.md](skvallerskar.md). It does not say who.

| Swedish | English |
| --- | --- |
| Någon viskar om skal som brunnit. Inte om vem som bar dem. | Someone whispers about shells that burned. Not about who carried them. |

## After the choice: the braziers and the nest

The two thoughts already land after Spare or Slay. The full reason is objects and further thoughts, after those two, and only after the choice. The crab does not speak.

**Contradiction, flagged.** In the game one shell brazier is already alight, and when the second gate opens all four burn (`caveSet`, `g.fl.g2`). A line that says the braziers are cold would fight that drawing. The thoughts below do not say cold. They say the shells are old, older than the empty tower, and that the light in them was not enough.

After the choice, inspect the braziers again. Prompt "Undersök" / "Inspect". Before the choice, the existing claw-mark thought stays, and this fuller thought does not play.

| Swedish | English |
| --- | --- |
| Skalen är gamla. De stod här innan fyren blev tom. | The shells are old. They stood here before the lighthouse went empty. |
| Ljuset i dem räckte inte. Sotet sitter kvar. | The light in them was not enough. The soot remains. |

On Slay, after the nest line and the two thoughts, inspect the nest once more:

| Swedish | English |
| --- | --- |
| Skalen i boet är samma sort som i brasorna. | The shells in the nest are the same kind as in the braziers. |

On Spare the nest is not there. The brazier thoughts are the whole of this beat.

These thoughts still do not play before the buttons.

## The rune chest on Klurskär

The chest still pays 40 skärv and 6 amber (`js/handelser.js`, id `rk`). One small thing is added. Recommended, and used in [quests.md](../quests.md): a polishing cloth with the little lighthouse mark. After the chest opens, a **panel**, because the cloth is the find.

| Swedish | English |
| --- | --- |
| En putsduk med en liten fyr. Linsen skulle sitta i tornet. | A polishing cloth with a little lighthouse. The lens was meant to sit in the tower. |

The other option is in [open-questions.md](../open-questions.md). Neither option is a relic hook. The cloth is not an item in the bag.

## Slay: one small visible trace

Canon: Slay's spoken trace is the one whisper on Skvallerskär. This proposal adds at most one picture. After the light, on Slay, the stone at the foot of the tower is empty. A spared crab would sit there. No crab is drawn. Inspect is optional. If used, the line does not scold.

| Swedish | English |
| --- | --- |
| Stenen vid fyrens fot är tom. | The stone at the foot of the lighthouse is empty. |

Do not add a body, a grave, or a second whisper.

## Fog wolves

They are in the game (`js/dimvarg.js`, `dimvarg`) and not yet in [world.md](../world.md). They hunt at night once the keeper owns four islands, counting Hemskär. They still hunt after the lighthouse is lit. `vargar` does not check `g.fl.win`.

**PROPOSED reason.** They are fog that has grown big and hungry. They hunt in the dark between the beam's sweeps, because the light pushes the fog back and cannot catch all of it.

The first time a fog wolf is seen after the light, a thought. A toast is enough. The howl line already in the game stays: "Ett ylande ekar genom dimman. Något större jagar i natt." / "A howl echoes through the fog. Something bigger hunts tonight."

| Swedish | English |
| --- | --- |
| Dimvargen jagar i mörkret mellan svepen. Ljuset tar inte all dimma. | The fog wolf hunts in the dark between the sweeps. The light does not take all the fog. |

## Iron thralls

Their origin stays unsaid, like the unnamed builders. One inspect line, on a thrall or on the rune workshop, suggests the runes are older than the workshop. A toast is enough.

| Swedish | English |
| --- | --- |
| Runorna är slitna. De är äldre än verkstaden. | The runes are worn. They are older than the workshop. |

Do not name who cut them. An alternative is in [open-questions.md](../open-questions.md).
