# Characters

People and creatures the story keeps. The Viking keeper, the troll, the Old Crab, the fogkins, the ducks, the crabs, the bats, the spiders and the iron thralls are already in the game. The old keeper is new canon, and is not on screen. The longship is a thing in the opening, not a person. No one has a conversation yet. What they "say" is a sign, a toast or a one-line pop, quoted in [world.md](world.md). The intro cards are narration, in [dialogue/intro.md](dialogue/intro.md).

Names that belong to skills (Thor, the valkyrie, Fenrir, Völund, Jarl, Midas) are powers, not characters.

## The Viking keeper

A little Viking lighthouse keeper with a horned helmet, a red beard and, at the start, a blue tunic. No personal name. The class they have trained most recolours the tunic: Berserker red, Ranger green, Smith brown, Merchant purple (`js/data.js`, `KFARG`).

**New canon (William, 2026-12-17).** They are the keeper who has just been sent. They come to find out what happened to the stolen lens, and to light the Great Lighthouse again. They arrive on a longship anchored off Hemskär and step ashore. The cards are in [dialogue/intro.md](dialogue/intro.md). Who sent them is open, in [open-questions.md](open-questions.md).

In the game today a new journey still sets them down on the gravel path by the cottage, already standing (`js/spara.js`, `home`). They sleep in that cottage. The page description, the README and the title of the keeper's sign already treat them as the lighthouse keeper (`index.html`, `README.md`, `js/sprak.js`). The sign welcomes "you" and tells no past life, which still fits a keeper who has just arrived.

## The old keeper

**New canon (William, 2026-12-17).** An absent figure. Not in the game, and not on the intro cards. No personal name, and no lines. The cottage on Hemskär was theirs. The hero is the keeper sent after the light went out.

Where they went is not decided. Nothing here says they died, and nothing here says the Old Crab met them. The crab stays lonely, not evil, and the theft stays the taking of a lens. The options are in [open-questions.md](open-questions.md).

The keeper's sign can be read as a board left on their island. The words do not say that, and the words stay as they are.

## The longship

**New canon (William, 2026-12-17).** The ship that brings the new keeper. It lies at anchor off Hemskär for the opening, and the keeper steps from it onto the shore. It is not a character, and it has no lines.

It is not the morning ship from Trade fleet. That one is only the toast "Ett skepp" / "A ship" (`js/sprak.js`, `ship`), and it never stands on the map.

Whether this longship stays at anchor after the keeper is ashore, or sails away, is not decided. See [open-questions.md](open-questions.md).

## The troll

No personal name. "Trollet" / "the troll", asleep on Trollö, so long that moss, lichen and a small pine grow on it (`js/pixelkonst.js`). By day it might be a stone with a nose. By night it snores. The sign says "Väck inte stenen." / "Do not wake the stone."

Two endings, both in the game (`js/trollo.js`):

- Two hits wake it, and it fights. If it loses, it turns to stone for real. A chest was under it.
- Fifty chanterelles, fed while it sleeps, and it wakes, yawns and smiles. It has made a friend. It takes a big branch and follows. If it is knocked out it naps, then gets up and follows again.

Nothing says where it came from. That question is open.

## The Old Crab

Gammelkrabban / The Old Crab. It waits in the upper room of the crab cave on Nypö. A large crab, 46 health, and it never speaks. When the keeper comes in, the game says only its name. When it falls: "Gammelkrabban är besegrad!" / "The Old Crab is defeated!" The lighthouse lens and 60 skärv drop there (`js/varld.js`, `js/handelser.js`, `js/sprak.js`).

**New canon (William, 2026-12-17).** It is lonely, not evil. For a hundred years the beam of the Great Lighthouse swept past the mouth of its cave every night and moved on. One night it climbed the tower and took the lens home, to have a light of its own. The four shell braziers in the middle room are its earlier attempts to make that light. The full telling is in [world.md](world.md).

The game has not caught up with that telling. The fight and the defeat line are still the only ending. A cave inscription, and whether the crab is spared afterwards, are proposals in [open-questions.md](open-questions.md).

The small crabs on the shore and in the lower room are separate creatures. They have no name.

## Fogkins

Dimlingar / fogkins. No single names. Small, pale, dark-eyed, and they come at night out of doors while the Great Lighthouse is dark (`js/pixelkonst.js`, `js/simulering.js`). They come toward the keeper. Lanterns drive them off. Dawn unravels them. When the lighthouse shines they are gone, and the game says they no longer dare to come.

**New canon (William, 2026-12-17).** They are scraps of fog that come alive in the dark. Dimskär is where the sea breathes that fog out, and the lighthouse is what has always pushed it back. They are not a people, and they did not steal the lens.

## Ducks

Five ducks on Kvackholmen, in two plumages: a green head, and a brown one (`js/djur.js`, `js/pixelkonst.js`). They have no name and no text. They sit among the reeds, quack when the keeper comes close, and flee to the water. When it is quiet they swim back. They are not kept in the save. They are there again each time the game starts.

## Crabs

Small crabs, unnamed, with the code id `krabba` (`js/pixelkonst.js`, `js/handelser.js`). Buying Sandlådan brings two. Buying Nypö brings three. More can wander those shores. Three wait in the lower room of the cave, and clearing them opens the first gate. They are ordinary animals of the shore and the cave mouth. The Old Crab is the one in the upper room.

## Bats

Two bats in the lower room of the cave, beside those three crabs (`js/varld.js`, `caveSet`). No name and no text. In code they are `fladdra` (`js/pixelkonst.js`). They stay in the cave.

## Spiders

Spiders on Trollö, by day and by night, with more of them after dark (`js/trollo.js`). No name and no text. They stay on that island. In code they are `spindel`.

## Iron thralls

Järnträl / iron thrall. Machines in the shape of a Viking, built of steel and rusty copper: horned helmet, braided beard, glowing blue eyes, runes (`js/pixelkonst.js`, the `tral` sprite). They are not people.

A rune workshop wakes them. One works at the first level of the workshop, two at the second, three at the third. They chop trees and stone on that island and carry the load home (`js/data.js`, `runverk`; `js/byggnader.js`). The player is told: "Väcker en järnträl som hugger träd och sten på ön och bär hem det åt dig." / "Wakes an iron thrall that chops trees and stone on the island and carries it home for you." When one delivers, the pop is "Järnträlen bar hem …" / "The iron thrall brought home …" (`js/sprak.js`). They are not saved. They wake again beside their workshop each time the game starts.
