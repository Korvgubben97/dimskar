# Danish raiders

**PROPOSED story, recorded mechanics.** William wants the raiders. The trial version is already designed. The mechanics below are recorded from his brief. They are not decided by this file. The game on `main` does not contain them. Nothing here is in `js/`.

They are sailors with a home, a hunger and a sense of humour. They are not monsters. The player is a Viking too. Beaten men flee. They are chased back to their ships. They are never killed.

Island names stay Swedish. Each line is about two short lines. Camp lines that the player must catch can be toasts if they are short. The captain's last line and the closing image are **panels**.

## Mechanics, recorded

- They come only after the lighthouse is lit.
- They never land on Hemskär, Fyrskär or Varärjag.
- A beaten raider flees instead of dying.
- A camp grows each morning: first a tent and a fire, then a palisade and more men, then a leader with a banner.
- They take some coins every morning. Beating the camp gives everything back.
- They never destroy buildings.
- Each new landing is a little stronger.
- The fifth camp is the last, with their captain, skepparen / the captain.
- Beat that camp and they sail home.
- Each camp has room for one thing to find. Camps two and five hold gear for now.

Endless landings remain a possible design change. See [open-questions.md](../open-questions.md).

## Why they come

**PROPOSED.** They come for the lens. The fog hid Dimskär. The lit lighthouse can now be seen far out at sea, so the keeper's own success brings them. A safe coast is worth a fortune. They wait and gather strength on the islands around the tower before going for it. They avoid Varärjag because those who land there do not stay.

## The first sign

The morning after the light. A **panel**, because this is the start of the second ending.

| Swedish | English |
| --- | --- |
| I morse syntes ett segel. Rök stiger från en annan ö. | This morning a sail showed. Smoke rises from another island. |

## A camp appears

| Swedish | English |
| --- | --- |
| Ett tält och en eld. De har gått i land efter ljuset. | A tent and a fire. They have come ashore after the light. |

## A camp grows

Second morning, palisade and more men:

| Swedish | English |
| --- | --- |
| Palissaden står. Fler män har kommit i natt. | The palisade stands. More men came in the night. |

Later, a leader with a banner:

| Swedish | English |
| --- | --- |
| En ledare står under fanan. De väntar på något. | A leader stands under the banner. They are waiting for something. |

## A camp falls

| Swedish | English |
| --- | --- |
| De springer till skeppen. Skärven kommer tillbaka. | They run to the ships. The coins come back. |

No one is left lying. Buildings stand.

## Morning theft

| Swedish | English |
| --- | --- |
| I natt tog de skärv. Lägret har dem än. | In the night they took coins. The camp still has them. |

## Five finds

The raiders dug these up without understanding them. Each is a small piece of the old keeper's life, or of the coast they mean to take. Camps two and five also hold gear. The gear is a mechanic. The story line does not name the item until the trial names it.

**Camp 1.** A stick with notches, like the cottage door.

| Swedish | English |
| --- | --- |
| De har grävt upp en pinne med skåror. De förstår den inte. | They dug up a stick with notches. They do not understand it. |

**Camp 2.** Gear, and a dried lingonberry sprig tied with cloth.

| Swedish | English |
| --- | --- |
| I tältet ligger utrustning, och en kvist med lingon. | In the tent lies gear, and a sprig of lingonberries. |

**Camp 3.** A worn hammer head. They think it is treasure.

| Swedish | English |
| --- | --- |
| De kallar hammaren en skatt. Den har bara huggit sten. | They call the hammer a treasure. It has only cut stone. |

**Camp 4.** A scrap of sailcloth with a drawn path through reeds.

| Swedish | English |
| --- | --- |
| På duken går en stig genom vass, mot ett torn. | On the cloth a path goes through reeds, toward a tower. |

**Camp 5.** Gear, and a cold lantern wick. They do not know whose it was. It is not his lantern from Varärjag, which stays in his lap.

| Swedish | English |
| --- | --- |
| Utrustning, och en veke. De vet inte vems lykta den satt i. | Gear, and a wick. They do not know whose lantern it sat in. |

## The captain

At the fifth camp. He speaks. The keeper need not answer in words. A **panel**.

| Swedish | English |
| --- | --- |
| Skepparen ser mot fyren. "Säker kust. Den vill vi ha." | The captain looks toward the lighthouse. "A safe coast. We want it." |

When the camp is beaten:

| Swedish | English |
| --- | --- |
| Skepparen sänker fanan. "Behåll ljuset. Vi seglar hem." | The captain lowers the banner. "Keep the light. We sail home." |

They sail home. No voyage for the keeper. No new islands.

## After they have gone

The second ending answers who looks after the light now. The closing image is in [ending.md](ending.md).

| Swedish | English |
| --- | --- |
| Strålen går över de väckta öarna. Du är hemma i stugan. | The beam passes over the woken islands. You are at home in the cottage. |

## What the developer would need

- Raiders only after `g.fl.win`.
- No landing on Hemskär, Fyrskär or Varärjag.
- Flee, do not die. Camps grow on `g.dag`. Coin theft and return. No building damage.
- Five camps, last with the captain. One find each. Gear in camps 2 and 5, as the trial already holds.
- Flags on `g.fl`. Do not rename `dimskar-2`.
- The trial build is not in this repository's `js/` on `main`. These lines wait for that build.
