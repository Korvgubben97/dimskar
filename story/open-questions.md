# Open questions

Decisions waiting for William and Cristian. Nothing in this file is canon. Canon is [world.md](world.md): the text already in the game, plus what William decided on 2026-12-17. That is the fog and the crab, and the arrival: a new keeper sent by longship, the old keeper's cottage, and the five intro cards. What happened to the old keeper, who did the sending, and whether the longship stays are questions here, not canon.

Each question has options and a recommendation. This branch does not change the game.

## 1. Two tellings of the theft that were not chosen

On 2026-12-17 William chose the telling in [world.md](world.md): the lonely crab climbed the tower and took the lens home. These two were the other options. They are kept here so they are not lost, and so they are not written into the game by accident.

**B. The fogkins took it.** The fogkins stole the lens and carried it to the cave, and the Old Crab guards it there.

**C. A lost sailor took it.** A lost sailor took the lens to light the way home, wrecked off Nypö, and the crab dragged the lens into its cave. The hidden chest on Varärjag holds the sailor's belongings.

**Recommendation.** Leave B and C as archive. The chosen telling already explains the lens, the fogkins and the braziers with one lonely act. B makes the fogkins thieves, which fights "scraps of fog that come alive in the dark". C adds a sailor who is not in the game, and gives the Varärjag chest a story the game does not tell. If a chest story is wanted later, it should be its own decision, not a revival of C.

## 2. A line in the cave, and what happens to the Old Crab

Proposal only. Not canon.

The cave has no inscription. The Old Crab never speaks. The only ending in the code is the fight, then "Gammelkrabban är besegrad!" / "The Old Crab is defeated!", and the lens drops (`js/handelser.js`, `js/sprak.js`).

A short sign or inscription could tell the crab's story in the cave. The line to consider:

| Swedish | English |
| --- | --- |
| Den ville bara ha lite ljus. | It only wanted a little light. |

That is about two short lines on a sign. It does not name a new character. It matches the new canon: lonely, and not evil.

What the meeting becomes:

1. **Leave the fight as it is.** The inscription does the telling. The toast stays "defeated". The lens still drops. Play does not change.
2. **Spare it after the fight.** The fight still happens, because that is how the cave works today. At the end the crab lives. It gives up the lens and stays in the upper room. The line "Gammelkrabban är besegrad!" / "The Old Crab is defeated!" would need a new sentence, one that leaves the crab alive in its cave. It does not follow you home.
3. **Befriend it, as with the troll.** After the fight, or instead of it, the crab becomes a companion and comes along. That is a new follower, and the troll already fills that place.

**Recommendation.** Add the one-line inscription (middle room or upper room, where the braziers or the crab are), and choose option 2. The story says the crab is lonely and wanted a light. The defeat toast is the line that still ends the meeting as a victory over an enemy. Sparing it keeps the fight, the lens and the goal, and lets the crab keep its cave. A second follower (option 3) is a larger game, and it is not needed to make the ending kind.

## 3. A hint on the keeper's sign

The keeper's sign is the welcome on Hemskär (`js/sprak.js`, `homeText`). It already says the lens was stolen and that the fog has lain thick since. It does not say who took it, or that the sea breathes the fog.

Should it gain a line that hints at the new lore? Anything added should stay within about two lines on screen.

1. **Leave the sign.** The welcome, the stolen lens, the fog and the night warning are enough. The crab's motive waits for the cave.
2. **One fog line, with no thief in it.** Hints that the lighthouse is what holds the sea's fog back. Does not say who climbed the tower.

   | Swedish | English |
   | --- | --- |
   | Havet andas ut dimma så länge fyren är mörk. | The sea breathes out fog for as long as the lighthouse is dark. |

3. **One motive line.** Tells the player, on the first island, that the theft was an act of wanting light.

   | Swedish | English |
   | --- | --- |
   | Den som tog linsen ville bara ha lite ljus. | Whoever took the lens only wanted a little light. |

**Recommendation.** Option 1 for now. The sign is a welcome and a set of practical lines, and it is already the longest story text in the game. Option 3 gives away the cave's feeling before Nypö. If the new lore should be felt on Hemskär, use option 2: one sentence, no thief, and the same facts as the new canon about the sea and the dark lighthouse.

The arrival canon makes that same welcome land on a keeper who has just stepped ashore. The sign still names no thief, which is what the intro cards also withhold. Option 1 still holds. Option 3 would still give the cave away on the first island.

## 4. Other lore nobody has decided

### Who carved the rune sign on Skvallerskär?

The sign says "Någon har ristat i träet" / "Someone has carved into the wood." It names no carver, and it does not say the order is for the stones on Klurskär. The goal text is what names Klurskär.

1. Leave it as "someone".
2. Decide it was an earlier keeper, and say so on the sign.
3. Invent a named carver.

**Recommendation.** Option 1. A named carver would be a new character. The old keeper in the arrival canon is absent, has no name, and is not this carver unless that is decided later. The goal already points at Klurskär. The sign can stay a board with an order on it.

### Where did the troll come from?

The troll sleeps on Trollö. Moss, lichen and a small pine grow on it (`js/pixelkonst.js`). No line says how it got there.

1. Leave the origin untold. The age is already in the picture.
2. It lay down on Trollö long ago, and the pines grew over it. Still no journey and no name.
3. Give it a home it walked away from, or a reason it sleeps.

**Recommendation.** Option 1. Option 2 is safe if a line is wanted later, because it only says what the moss already shows. Option 3 needs a decision of its own.

### What is a skärv?

Swedish always says skärv, even for one (`js/sprak.js`, `coins`). English says coin or coins. Nothing explains the word.

1. It is the local word for a coin, and that is the whole fact.
2. Tie it to amber, to glass, or to a shard of the lighthouse.
3. Write a short myth for it.

**Recommendation.** Option 1. The pouch, the prices and the English word "coin" already make sense. A myth would have to be added in both languages, and it is easy to tangle it with the lens.

### Vilseskär and Kråkskär

`PLAN.md` (the ideas list) names future events on Vilseskär and Kråkskär. Neither name is in `ISL` or `DEF` (`js/data.js`). They are not islands in the game. They are not canon.

1. Leave the names in the plan only. No lore, no map, until someone adds the islands.
2. Reserve them as real places and write them up now.
3. Drop the names the next time `PLAN.md` is edited.

**Recommendation.** Option 1. Writing them now would invent islands the game does not have. Dropping the names is a plan edit, and this branch does not touch `PLAN.md`.

## 5. Inconsistencies for the developer

Found while checking the story against the code. Story text should follow the code until these are fixed. Fixing them means editing `PLAN.md`, `index.html` or `js/`, which this branch does not do. The hardcoded Hemskär toast and the Zzz overlay are at the end of this section.

### You sleep in the cottage

`PLAN.md` line 14 says you sleep in the longhouse to skip the night. In the game, sleep is the cottage on Hemskär (`stuga`, `sova` in `js/handelser.js`). The cottage sprite is commented as a longhouse and is drawn like one (`js/pixelkonst.js`, `STUGA`), which is the likely source of the line. The building called Långhus / Longhouse is one you place, and standing near it refills energy (`js/data.js`, `langhus`). It has no bed.

1. Correct `PLAN.md` to say you sleep in the cottage.
2. Move sleep onto the placeable longhouse, and keep the plan line.

**Recommendation.** Option 1. Players already sleep in the cottage, and old saves already have that building. Moving the bed would be a behaviour change, not a wording fix.

### Goals 4 and 5 ask for more than the code checks

The sentences are in `QU` (`js/data.js`) and `EN_DATA.QU` (`js/sprak.js`). The checks are the functions beside them.

Goal 4. "Sälj varor i boden och köp din första ö på kartan." / "Sell goods at the trading post and buy your first island on the map." The check is `g.own.length > 1`. Owning a second island completes it. Selling is not required.

Goal 5. "Ta reda på var det finns järnmalm och kol." / "Find out where there is iron ore and coal." The check is `g.st.malm > 0`. Picking up iron ore completes it. Coal is not required. Ore is on Gruvliga skäret, Skrothögen and Skvallerskär. Coal is on Gruvliga skäret, Skrothögen and Nypö (`DEF`).

The same pattern, found with them: goal 1 completes if a workbench already exists (`g.st.slojd`), even when the keeper has not gathered 8 wood and 5 granite. The sentence still asks for both.

1. Change the sentences so they match the checks. Goal 4 would ask only for the first bought island. Goal 5 would ask only for iron ore. Goal 1 would mention that placing the workbench also finishes it. Old saves store the goal index, so a wording change does not break them.
2. Change the checks so they match the sentences. Goal 4 would require a sale as well as a second island. Goal 5 would require coal as well as ore. Goal 1 would require the wood and the granite even if the bench is already down. A save that has already moved on is safe. A save still on that goal could be asked for something the player thought they had finished.

**Recommendation.** Option 1, when someone next edits `js/data.js` and `js/sprak.js`. The checks are the quest the game has been playing. The sentences should describe that quest.

### The word Hemskär, and the letters Zzz

Already known, and still true. Both are hardcoded, and neither goes through `tr`.

The first toast of a new game is the Swedish word Hemskär, passed straight to `msg` in `js/start.js` (`go`: `if(!g.q&&!g.t)msg('Hemskär')`). It is not a key in `js/sprak.js`. Island names stay Swedish in English, so the word itself is the right word in both languages. It is still outside `tr`, unlike every other toast.

The sleep overlay is the letters Zzz, written in `index.html` (`#sov`). They are not a `tr` key. The line after waking is translated ("God morgon!" / "Good morning!", `morning`). The Zzz is not.

The arrival canon keeps the Hemskär toast as the beat after the keeper steps ashore. It does not ask for a new sentence.

1. Leave both as they are. Hemskär is an island name, and Zzz reads in either language.
2. When the intro cards are added to `js/sprak.js`, send the toast and the Zzz through `tr` as well, with the same text in both languages. No new wording. Then no player-facing string is left raw.
3. Replace Zzz with a word. That would be a new line. The letters already carry the sleep.

**Done (2026-12-17): option 2.** The toast is `hemToast` and the overlay is `sleepZ` in `js/sprak.js`.

**Recommendation.** Option 1 until the intro is built. Option 2 is the tidy step on the day the five cards become `tr` keys: same words, both languages, nothing new said.

## 6. What happened to the old keeper

Proposal only. Not canon.

The cottage on Hemskär was theirs. They are not in the game, and the intro cards do not mention them. The Old Crab took the lens because it wanted a light of its own. It is lonely, not evil. A fate for the old keeper has to leave that telling alone.

1. **The post was already empty.** They had set the work down and left the cottage, and the welcome on the sign is what they left for the next keeper. The tower stood with no one to tend it, which is how a lonely crab could climb it in the night. The house is quiet. Nothing says they died.
2. **They took a boat when the light died.** The beam went out, the fog came in, and they went to fetch help. They have not come back. The cottage is as they left it. The crab never meets them in this telling. A lit tower might yet be seen by them, and this option does not promise that they return. A return would be a new beat, and it is not part of the option.
3. **They rowed to Fyrskär, and the fog closed behind them.** This would not say they died. It would say the way back was lost. It puts a person on the lighthouse island, which has no such trace in the game, and it sets the crab's night beside a keeper's night.

**Recommendation.** Option 1. It fits the crab: the tower was untended, and the theft is still the taking of a lamp. It fits the tone: the empty cottage is the melancholy, and the new keeper, sent to light the tower, is the hope. Option 2 is the sadder telling, if a missing keeper is wanted later. The goals never ask the player to search for anyone, so option 2 should not be chosen just to make a rescue. Option 3 asks Fyrskär to remember a person the game does not show.

## 7. Who sent the new keeper

Proposal only. Not canon.

The cards say "Du har skickats för att ta reda på vad som hänt." / "You have been sent to find out what happened." They name no sender. The approved cards stay as they are, whichever option is chosen.

1. **Leave the sender unnamed.** No jarl, no town, no letter. Someone hoped the light could come back, and sent a keeper. The fog hides the hand that sent them, as the cards hide the hand that took the lens.
2. **The inner coast, and no person's name.** The harbours that still have light sent a new keeper, because the outer light had gone. It is a place, not a character, and the game does not show it. It would want a line of its own later, and not a sixth card.
3. **Name a sender.** A jarl, a guild of keepers, or the old keeper. The first two are new characters. The old keeper as sender only works if they left to fetch help (question 6, option 2), and choosing it would decide that question too.

**Recommendation.** Option 1. The five cards were approved without a name, and they are enough. A named sender is a character this story does not need. If a warmer source is wanted later, option 2 adds a coast and still no person, and it leaves question 6 free.

## 8. Does the longship stay?

**Decided (William, 2026-12-17): option 2.** The ship sails away once the keeper is ashore and is not saved. Built in `js/intro.js`. The text below is kept as the record.

For the opening, the ship lies at anchor off Hemskär while the keeper steps ashore. After that step, nothing is decided. This is not the Trade fleet toast "Ett skepp" / "A ship".

1. **It stays at anchor for the whole game.** A still shape in the water off Hemskär. Scenery, and not a boat you board. The way you came stays in sight. A save that never played the intro would then either show the ship as well, or need its own rule to hide it.
2. **It sails away once the keeper is ashore.** Out into the fog, and it is not seen again, and it is not kept in the save. The arrival is one beat. A game already underway never has to draw it. The going is the melancholy. The cottage, once the keeper sleeps there, is the home.
3. **It stays until the Great Lighthouse is lit, and then it leaves.** A second beat at the end. The ship would have to live in the save from the first night until the last.

**Recommendation.** Option 2. The ship is the door, and the cottage is the home. Letting it go keeps the Trade fleet line as the only ship the player hears about later, and a save that skipped the intro has no sprite left on the water to explain. The fade-in still needs the ship at anchor. Option 2 only asks that it not still be the landmark of every later hour. Option 1 is the picture to pick if a boat at anchor should be part of Hemskär itself. It is a larger thing to draw, and it sits in the view for the whole game.
