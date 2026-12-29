# Quests

The eleven goals, in order. The tracker shows one at a time. Swedish is `QU` in `js/data.js`. English is `EN_DATA.QU` in `js/sprak.js`. The words below are those strings. No new tracker goals. Twelve optional puzzles at the end of this file were accepted by William on 2026-12-17. Their structure is canon. They are not goals. The hint lines are still a proposal. A payoff that would lead on from them is a proposal after the twelve. It is not part of that decision.

On a touch screen, goal 1 replaces its second sentence with "Håll ned Slå." / "Hold Hit." (`js/sprak.js`, `holdTouch`; `js/start.js`).

Goals 1 to 9 pay 5, 5, 8, 10, 15, 20, 30, 50 and 80 skärv. Goals 10 and 11 pay nothing, and goal 11 never completes (`js/data.js`). Where a sentence asks for more than the check, the check is the quest the game plays. Those mismatches are in [open-questions.md](open-questions.md). They are not rewritten here.

## Opening beat, before goal 1

New canon (William, 2026-12-17). Not a twelfth goal. The eleven sentences below stay as they are. Once play has begun, the tracker still shows goal 1 first.

A new journey opens on a black screen. Five cards play, in the language chosen on the start screen. The words are in [dialogue/intro.md](dialogue/intro.md). The screen fades in on a Viking longship at anchor off Hemskär. The keeper steps ashore. Then the game does what it already does: the toast Hemskär, and goal 1 in the tracker.

The cards say the Great Lighthouse on Fyrskär has gone dark, that someone has stolen the lens, that the fog has lain thick since, and that the chief has sent you to find out what happened and to light it again. They name no thief, and they do not mention the old keeper. Goal 9 is still where the lens, the cave on Nypö and the Old Crab meet.

A journey already saved does not play this beat. The keeper is already ashore, and the tracker shows the goal that save had reached.

## The eleven goals

| # | Swedish | English |
| --- | --- | --- |
| 1 | Samla 8 ved och 5 granit. Håll ned musknappen eller mellanslag. | Gather 8 wood and 5 granite. Hold the mouse button or space. |
| 2 | Öppna Bygg och ställ ut en slöjdbänk. | Open Build and place a workbench. |
| 3 | Bygg en handelsbod. | Build a trading post. |
| 4 | Sälj varor i boden och köp din första ö på kartan. | Sell goods at the trading post and buy your first island on the map. |
| 5 | Ta reda på var det finns järnmalm och kol. | Find out where there is iron ore and coal. |
| 6 | Bygg en ässja och smält 4 tackjärn. | Build a forge and smelt 4 pig iron. |
| 7 | Slöjda en järnhacka vid slöjdbänken. | Craft an iron pick at the workbench. |
| 8 | Lös runornas gåta på Klurskär. | Solve the riddle of the runes on Klurskär. |
| 9 | Hitta fyrlinsen i grottan på Nypö. | Find the lighthouse lens in the cave on Nypö. |
| 10 | Laga Stora fyren på Fyrskär. | Repair the Great Lighthouse on Fyrskär. |
| 11 | Skärgården lyser igen. Utforska fritt! | The archipelago shines again. Explore freely! |

**PROPOSED, 2026-12-29.** Goal 11 never completes (`()=>0`). After the light, a new last goal may point at the twelve puzzles. The sentence is in [dialogue/ending.md](dialogue/ending.md). The eleven sentences above stay until William accepts that.

Goal 8 is the stones on Klurskär. The carved order is on the sign on Skvallerskär. Proposed, not a new goal: the whispers in [dialogue/skvallerskar.md](dialogue/skvallerskar.md) do not change the eleven sentences, and they do not repeat that order. One of them, while the lens is still missing, points at the cave on Nypö. It does not say who took the lens, or why. The three clues still do that. Another, until the keeper has picked up coal, says the coal is not on Skvallerskär and that Gruvliga skäret mutters about it. Goal 5's check is still iron ore alone. In the game today, goal 9 completes when the Old Crab is defeated, and the lens drops at that moment (`g.fl.boss` in `js/data.js`, `die` in `js/handelser.js`). Under the new canon it completes in either of two ways: the keeper picks the lens up from the nest, after Slay, or the crab is spared and gives the lens. Slay alone does not complete it. The sentence in the table stays. Goal 10 completes when the lighthouse is lit. The repair spends the lens, 6 glass, 8 pig iron and 4 rope. The 80 skärv on goal 9 is this goal's own pay, and it pays when the goal completes, on either branch. The crab's 60 skärv are a separate drop. Decided by William on 2026-12-17: only Slay pays them. Spare pays nothing. Kaparbrev and the kill bonuses apply only on Slay. The 80 is not that drop.

## How the new lore colours goals 9 and 10

The goal sentences stay as they are. This is colour for anyone writing around them. The canon behind it is in [world.md](world.md) and [dialogue/old-crab.md](dialogue/old-crab.md). The choice, spare or slay, is canon. There is no written sign in the brazier room. Claw marks around the shells are one of the three clues.

**Goal 9.** The words only ask the keeper to find the lens in the cave on Nypö. Under the new canon the lens is there because the beam of the Great Lighthouse swept into that cave every night and gave the Old Crab no rest. It first tried a softer light with the shell braziers. That failed. Only then did it climb the tower and take the lens. In the dark it grew lonely. The tower was empty that night because the old keeper was already lost in the fog. He does not meet the crab. A page in his chest, the claw marks, and two thoughts after the choice are how the keeper learns this. The thoughts do not play before the buttons. On Spare they follow the line that the crab lets go of the lens. On Slay they play when the lens is picked up from the nest, after the line about the shells. Walking in is walking into someone's only lamp, and the reason for that lamp is not said until the choice is already made. Spare, and it lets go of the lens and creeps away: the lens is given, the goal completes, and the crab pays nothing. Slay, and the crab is gone, and the lens is left among the shells in the nest: the goal completes when that lens is picked up, and Slay pays the 60 skärv. The melancholy is that the light has to go back to the tower, and that what the crab wanted was a light that didn't hurt. The game still ends the walk with the line that the Old Crab is defeated. That line is what the code says today. The new canon replaces it.

**Goal 10.** The words ask the keeper to repair the Great Lighthouse on Fyrskär. Under the new canon that repair puts back the beam that has always pushed the fog back. Dimskär lies where the sea breathes out fog, and fogkins are scraps of that fog, alive in the dark. Lighting the tower is the hopeful end the start screen already promises: the archipelago wakes, the fogkins are gone, and the light can be seen on every island. Two exceptions, William, 2026-12-17. A thin veil stays over Varärjag, the one place the light never quite reaches, where the old keeper sits, and it never lifts. Fogkins still come there at night, many more than on any other island, and after the light it is the one island where they come. The win sentence is not rewritten. See [world.md](world.md). The lens the crab took, after the braziers failed, is the lens that pushes the living fog back. It does not clear Varärjag. A spared crab sitting at the foot of that tower afterwards is canon, and it is the visible reminder of the choice. The spoken echo is one whisper on Skvallerskär, once, for the branch the keeper chose. It is not an epilogue line.

**Contradiction, kept visible.** The win text says the fogkins are gone. Fogkins still come on Varärjag, and fog wolves still hunt after the light. A corrected win text is proposed in [dialogue/ending.md](dialogue/ending.md). It is not canon until William accepts new ending lines.

## PROPOSED: clues along goals 1 to 7

**Proposal, 2026-12-29.** The seven sentences stay. Three small clues sit beside them. They raise a doubt. They do not name the thief. The lines are in [dialogue/clues.md](dialogue/clues.md).

| Goal | Where | What the keeper can find |
| --- | --- | --- |
| 4 | The first island bought | Soot-blackened shells washed up on the shore. |
| 6 | The forge, after 4 pig iron | Soot like the shore shells, or a blackened shell in the ash. |
| 7 | Fyrskär, once the iron pick exists and the island can be walked | Shell grit in the empty lens frame. |

A gossip whisper about burned shells is optional, and only if Skvallerskär can be heard. The Hemskär notches sit by the cottage door from the start. They are the old keeper's trace. The sign stays untouched.

Goal 8's chest on Klurskär still pays 40 skärv and 6 amber. **Recommended addition:** a polishing cloth with the little lighthouse mark. The line is in [dialogue/clues.md](dialogue/clues.md). The other option is in [open-questions.md](open-questions.md).

## PROPOSED: the ending

**Proposal, 2026-12-29.** William's decision of 2026-12-17 left the win text unchanged and asked for no epilogue. This section is the writer's proposal under his later delegation. He can veto it. The lines are in [dialogue/ending.md](dialogue/ending.md). Toasts last about 2.4 s, so the ending uses panels and pages.

1. After the repair, before the win box, the beam passes over the cottage on Hemskär, the troll on Trollö, the ducks on Kvackholmen, the jar on Sylttoppen, and last the old keeper in his veil on Varärjag. The beam slides past the veil. His lantern stays unlit.
2. The ending remembers the crab (Spare or Slay), the troll (asleep, friend, or stone), and the old keeper (found or not found).
3. The keeper writes the next page in the logbook, answering the chief. Spare and Slay use different words. The chief stays off screen.
4. The win box uses the corrected text, if that correction is accepted. Then free play. A new last goal points at the isle bits and the blank stone on Klurskär.
5. Play continues. The next morning the raiders show. There is no second light and no new island.

## PROPOSED: the old keeper's trail

One small find on each of the thirteen islands. Structure and lines: [dialogue/keeper-trail.md](dialogue/keeper-trail.md). Missed pieces can still be found after the light. The trail ends beside him on Varärjag. The veil stays.

## PROPOSED: the raiders

After the light, five camps, then they sail home. Mechanics recorded, story proposed: [dialogue/raiders.md](dialogue/raiders.md). The second ending is the closing image in [dialogue/ending.md](dialogue/ending.md): the beam over the woken islands, and the keeper at home in the cottage.

## PROPOSED: puzzle carvings

The trial gives no direct hints. Two carvings on other islands lead to each solution. Lines: [dialogue/carvings.md](dialogue/carvings.md). The old hint tables below are replaced by those pairs. The puzzle structures stay. The puzzles are not in `js/` on `main`.

## The twelve puzzles

**Decided by William on 2026-12-17.** All twelve are kept. The structure of each one is canon: the island, the setup, the solution and the reward. They are not goals. The eleven sentences above stay as they are. Nothing here is added to `QU`. None of them is required to light the lighthouse. The places are in [world.md](world.md), under **The archipelago**.

**Proposed wording.** The hint tables below are the old direct hints. They are replaced, as a proposal, by the carving pairs in [dialogue/carvings.md](dialogue/carvings.md). The structures stay. William has not locked the commas.

Fyrskär has no puzzle. Goal 10 is the repair, and the spared crab at the foot of the tower is a picture, not a riddle.

Each puzzle can be solved without a guide, and without solving any other puzzle. A hint may point at another island. The reward does not wait for that other island. Rewards are modest: a few skärv, a little amber, ore, coal, glass, lingonberries, or a line of lore. No new item keys. Pay with `gain` or with `g.c`, not with a chest. The chest ids `rk`, `troll` and `hem2` stay what they are.

A new field on `g.fl` is enough for each one. Absence means not solved, so an old save still loads. Do not rename the save key `dimskar-2`.

The hint is a toast or a line on the thing itself, in the language the player already chose. Each hint is meant to stay within about two short lines on screen. The Swedish and the English are the same hint.

Sound, where a puzzle has any, is `ton()` in code. Not a recorded voice.

### 1. The warm hour

**Islands.** Glitterbyxan.

**Kind.** Environmental. The copper dusk the game already draws.

**Setup.** A seam of amber lies in the open sand. It looks like ordinary pale ground until the sky goes copper. That tint is already in `js/ritning.js`: `g.day` from 0.5 to 0.72. Sleep sets `g.day` to 0.05, so sleeping skips the hour. The keeper has to be on the island in the evening, awake.

**Solution.** Stand on Glitterbyxan while the sky is copper and use "Undersök" / "Inspect" on the seam. It can be done on any later evening. The first copper hour the keeper spends on the island may also toast that something glints, once, so the hour is not silent.

**Reward.** 1 amber, once. Lore, in the same toast: the stone kept a little of the day. It does not mention the lens.

**Hint.**

| Swedish | English |
| --- | --- |
| Stanna till kvällen. När himlen blir kopparfärgad, se på sanden. | Stay until evening. When the sky goes copper, look at the sand. |

**What the developer would need.** New. A small object, not a `barn` node, so it does not ask for an iron pick and it does not respawn. "Undersök" / "Inspect", a toast, `gain('barnsten', 1)` once. The hour is the existing `g.day` test. No new clock. A flag on `g.fl`.

### 2. The east face

**Islands.** Gruvliga skäret. The pale seam faces Sylttoppen, which is the neighbour to the east.

**Kind.** Observation. Direction, not a clock. There is no short dawn window in the game. `night()` is 0 for most of the day, so "only at dawn" would be a system the game does not have.

**Setup.** A fixed grey rock on the east side of the island. The cut on its east face is paler than the rest. From the west it looks like any other rock.

**Solution.** Stand east of the rock, toward Sylttoppen, and inspect it. One press. Walking up from the west and inspecting does not pay. The prompt can stay hidden until the keeper is on the east side, which is the fairness: the pale cut is what they walked toward.

**Reward.** 4 iron ore, once. The toast can say the seam was cut for a tower. It does not say who carried it.

**Hint.**

| Swedish | English |
| --- | --- |
| Järnet på östra sidan är ljusare. Stå öster om stenen. | The iron on the east side is paler. Stand east of the stone. |

**What the developer would need.** New. One rock object, not a secret boulder and not a `jarn` node that respawns. Inspect from the east side only. `gain('malm', 4)` once. No new time of day. A flag on `g.fl`.

### 3. The same lashing

**Islands.** Hemskär and Skrothögen.

**Kind.** Cross-island observation.

**Setup.** The well on Hemskär has no use in the game today. A reed is tied around the bucket in a plain lashing. One rib of a wreck on Skrothögen wears the same lashing, in old rope. It is a mend. It is not the keeper's mark, and the shape is not one of the four runes. The text does not say "fyrkant".

**Solution.** Inspect the bucket and inspect the rib, in either order. The first toast says the same knot is somewhere else. The second pays. Inspecting the same end twice says you have already seen that one.

**Reward.** 20 skärv, once, on the second end. No loot on the first.

**Hint.** On the well, and on the rib. Each is the hint for the other.

| Swedish | English |
| --- | --- |
| Samma knut är bunden någonstans på ett vrak. | The same knot is tied somewhere on a wreck. |
| Samma knut sitter på hinken hemma. | The same knot is on the bucket at home. |

**What the developer would need.** New, on top of two existing places. The well (`brunn`) is not in `USE`. Give it "Undersök" / "Inspect". The rib is a new object on Skrothögen, clear of ore nodes. Two flags, or one count. Coins into `g.c`. The repeat line: "Du har redan sett den här knuten." / "You have already seen this knot."

### 4. The stone left out

**Islands.** Klurskär.

**Kind.** Observation, beside the rune puzzle. It does not solve goal 8, and it does not change it.

**Setup.** A fifth stone sits outside the circle of four. It has no shape. The four are trekant, ring, fyrkant and kryss, and their order is already on the sign on Skvallerskär.

**Solution.** Inspect the fifth stone. The first line says it was never part of the riddle. Inspect again and a hollow underneath pays. Hitting it does nothing to `g.fl.rs`.

**Reward.** 15 skärv, once, on the second inspect.

**Hint.**

| Swedish | English |
| --- | --- |
| Stenen utanför ringen har ingen runa. Se under den. | The stone outside the ring has no rune. Look under it. |

**What the developer would need.** New object. It must not be type `runa`. `HITTABLE` treats a `runa` as a press while `g.fl.runes` is unset, and a stray press would darken the real order. "Undersök" / "Inspect", twice. Coins once. A flag on `g.fl`. The existing chest and `ORDER` stay as they are.

### 5. The spiral in the sand

**Islands.** Sandlådan.

**Kind.** Creatures, and the day counter `g.dag`.

**Setup.** Buying Sandlådan already brings two small crabs. A tipped wooden box sits in the sand. If a day passes and the keeper has not killed a crab on this island during that day, the morning sand holds a spiral.

**Solution.** Leave the crabs alone, then sleep or wait until `g.dag` increases. Inspect the spiral. Killing a crab on Sandlådan spoils that day only. The next calm day works. A kill on Nypö does not count. Crabs may wander off. The puzzle asks that they not be hit. It does not ask that one still be standing on a tile at midnight.

**Reward.** 1 glass, once. Sand and coal already make glass at the forge. A found piece is the modest version.

**Hint.**

| Swedish | English |
| --- | --- |
| Låt krabborna vara. Se på sanden i morgon. | Leave the crabs be. Look at the sand tomorrow. |

**What the developer would need.** The crabs, the buy spawn and `g.dag` exist. `g.dag` increases when `g.day` wraps and when the keeper sleeps. New: the box, the spiral, a flag set to today's `g.dag` when a `krabba` dies on Sandlådan (`plotAt`), and a check on both day-advance paths. `gain('glas', 1)` once. Do not add a tide. The game has none.

### 6. The sixth shape

**Islands.** Kvackholmen.

**Kind.** Creatures. Observation of the ducks that are already here.

**Setup.** Five ducks sit in the reeds, quack, flee to the water inside 70 pixels, and swim back when the keeper is 150 pixels away (`SKRAMS` and `LUGN` in `js/djur.js`). They are afraid of feet. They are not given a fear of fog. A stone duck sits at the edge of the reeds. It does not hatch and it does not quack.

**Solution.** Step back until all five are sitting (`st=='sitt'`). That sets a flag, even though walking in afterwards scares them again. Then inspect the stone duck. The flag does not expire, so the keeper is not asked to inspect from outside the scare radius.

**Reward.** 15 skärv, once. The toast can say they don't mind the fog. It should not say they don't mind the keeper. The code says they do.

**Hint.**

| Swedish | English |
| --- | --- |
| Gå undan tills alla fem sitter. Den sjätte rör sig inte. | Step back until all five are sitting. The sixth one doesn't move. |

**What the developer would need.** Duck states exist, and they are not saved. New: the stone duck, a check that all five are `sitt` while the keeper is at least `LUGN` away, a flag on `g.fl`, inspect, coins once. Do not give the ducks lines. Do not make them stop fleeing.

### 7. The neat heather

**Islands.** Sylttoppen.

**Kind.** Creatures, as neighbours to the ring. The ring itself is a thing you look at.

**Setup.** Heather is already painted at random on Sylttoppen and on Skvallerskär. That paint is not this puzzle. A small ring of the same flowers (`#b05c9c`, `#cb7cb4`) is placed by hand near the jar, not on the flat stone. It is too neat to be the paint. The old capercaillie is nearby because it stays by the jar. The ring is not a garden the old keeper planted. The six hostile birds are not required, and they are not the lock.

**Solution.** Inspect the middle of the ring. It works while the old bird is still there, and it still works after the flock has come. Hitting the old bird does not close it.

**Reward.** 8 lingonberries, once. They are food the keeper can already eat.

**Hint.**

| Swedish | English |
| --- | --- |
| En ring av ljung som vinden inte har rört. Se i mitten. | A ring of heather the wind didn't stir. Look in the middle. |

**What the developer would need.** New placed flowers. Do not test the random paint in `js/varld.js`. "Undersök" / "Inspect". `gain('lingon', 8)` once. Do not move the jar, and do not change `g.fl.tjader`. The flock may make the walk annoying. The inspect still has to work during it. A flag on `g.fl`.

### 8. Behind the warning

**Islands.** Trollö.

**Kind.** Night. `night()`, the same night the troll already snores in.

**Setup.** The warning sign already says not to wake the stone. The front of the sign stays that line. The back of the board has only scratches, and a few coins in a crack. It is not a story of where the troll came from.

**Solution.** At night, `night() > 0.3`, walk around the sign and read the back. Daytime shows nothing extra. The back still pays if the troll has become a friend or has turned to stone. The snore is atmosphere. The keeper does not have to count snores.

**Reward.** 10 skärv, once.

**Hint.**

| Swedish | English |
| --- | --- |
| På natten, gå runt varningsskylten. | At night, walk around the warning sign. |

**What the developer would need.** The sign and `night()` exist. The listen lines and the snore exist (`night() > 0.3` in `js/trollo.js` and `js/djur.js`). New: a second face, or a second prompt on the same sign, only while `night() > 0.3`. "Läs" / "Read" fits a sign better than "Undersök" / "Inspect". Coins once. Do not wake the troll from this prompt. Do not write an origin. A flag on `g.fl`.

### 9. The stopped hole

**Islands.** Skvallerskär, with a nudge toward Sandlådan. The nudge is a toast after the puzzle, not a second lock.

**Kind.** Sound. It uses the ring of hollow stones, which is canon under **Skvallerskär** in [world.md](world.md). It does not add a whisper.

**Setup.** One hollow stone, the one toward the open sea, has a pale shell wedged in it. The wind cannot get through that hole. The weathered sign stays where it is (`o('k', 8, 4)`). The shell is not a rune and not a mineable stone.

**Solution.** Inspect the plugged stone. The shell comes loose, a short whistle plays, and the toast pays. Do this once. It does not spend the day's whisper, if that hearing proposal in section 14 of [open-questions.md](open-questions.md) is taken, and it does not play at night only. The fog does not speak.

**Reward.** 8 skärv, once. The toast may say the sand to the west is counting. That points at puzzle 5. Puzzle 5 does not require this toast.

**Hint.**

| Swedish | English |
| --- | --- |
| Ett skal täpper till en sten. Vinden vill igenom. | A shell stops one stone. The wind wants through. |

**What the developer would need.** The ring is canon and not on screen yet. Draw it as [world.md](world.md) already asks, under **Skvallerskär**. New, inside it: one shell in the stone toward the open sea, inspect, `ton()` for a whistle, coins once. Do not name a raiser. Do not add a whisper to the table in [dialogue/skvallerskar.md](dialogue/skvallerskar.md). Do not gate it on `night()`. Do not make the stone a granite node. A flag on `g.fl`.

### 10. Three bells

**Islands.** Skrothögen.

**Kind.** Sound, and the eye. The bells are different sizes, so the lowest is the one you can see.

**Setup.** Three wreck ribs, each with a bell. The biggest bell is the lowest. No boat name is written on any rib. One rib may also wear the lashing from puzzle 3. That lashing is not the bell order.

**Solution.** Ring them from biggest to smallest. A wrong bell starts the three over, with a dull sound, and the runes on Klurskär are not touched. The right three opens a dry locker in the middle rib.

**Reward.** 20 skärv and 2 coal, once.

**Hint.**

| Swedish | English |
| --- | --- |
| Tre klockor. Den största först. | Three bells. The biggest one first. |

**What the developer would need.** New. Three bells, sizes drawn so the order is visible, `ton()` at three pitches. A small order list on `g.fl`, cleared on a mistake. The toast for a mistake: "De tystnar." / "They fall quiet." The locker pays with `gain('kol', 2)` and coins. It is not a `kista`, so it cannot take the pay of `rk`, `troll` or `hem2`. Do not put a name on the ribs.

### 11. The wet scratch

**Islands.** Varärjag.

**Kind.** Night, and the fog that is already thickest here.

**Setup.** Beside the old keeper's rock, not on his lantern and not on the boulder over the chest, the damp holds a bird's foot. Three toes. It is not writing. He does not speak. The scratch is not a quest, and it does not lift the veil or light the lantern.

**Solution.** Come at night, `night() > 0.6`, and inspect the scratch while no lit lantern is close. The distance is the one that already pushes fogkins off a lantern, 84 pixels in `js/simulering.js`. A lit lantern dries the reading. Step away from it, or don't place one. Fogkins are not required. They only spawn from level 2, and a puzzle that needed a fight would not be the cozy one. After the lighthouse is lit the night still works here, because this is the island where the dark was not cancelled.

**Reward.** 10 skärv, once. The toast can say the toes point north. It must not say the old keeper wrote it, and it must not say the light reaches Varärjag.

**Hint.**

| Swedish | English |
| --- | --- |
| Kom på natten och tänd ingen lykta. Repan syns när stenen är våt. | Come at night and light no lantern. The scratch shows when the stone is wet. |

**What the developer would need.** `night()`, the veil and the lantern radius exist. New: a scratch object, its own type, not `vaktare`, or the inspect would show his line. Show it only when `night() > 0.6` and no `lykta` on Varärjag is within 84 pixels. Coins once. Do not add a quest that lights his lantern. Do not change the veil, the chest toast, or the 25 skärv and 3 amber. A flag on `g.fl`.

### 12. The turned shell

**Islands.** Nypö. The line mentions softer sand. It does not require Sandlådan.

**Kind.** Observation. The small crabs' shore, not the Old Crab's rooms.

**Setup.** Three shells are set in the rock above the cave mouth. Two open outward. One is turned the wrong way. They are not the four braziers in the middle room, not the nest in the upper room, and not a gate.

**Solution.** Inspect the shell that sits the wrong way. It turns. The other two are only there to be compared. Nothing toggles a neighbour. The cave does not open or close.

**Reward.** 10 skärv, once. The toast: the small ones left for softer sand. It does not name the Old Crab, the lens, or the beam.

**Hint.**

| Swedish | English |
| --- | --- |
| Tre skal över grottan. Ett sitter felvänt. | Three shells above the cave. One sits turned the wrong way. |

**What the developer would need.** New shells at the cave mouth on Nypö, outside `caveSet`. Not type `skal`. Those four already toggle. "Undersök" / "Inspect" on the turned one only. Coins once. Do not call `gates()`. A flag on `g.fl`.

## PROPOSAL: what the twelve puzzles lead to

**Proposal only.** Not canon. William decides. The twelve structures above stay as he accepted them on 2026-12-17, including their loot. This section adds a reason to finish them. It does not replace that loot. The lines are in [dialogue/puzzle-payoff.md](dialogue/puzzle-payoff.md). The decisions are in [open-questions.md](open-questions.md), section 17.

### The mix

Each solved puzzle still pays what it already pays. It also pays one carved token, an öbit. Two puzzles also leave a small perk. The perks stay small.

| Puzzle | Island | Loot already decided | Token, cut from that island | Perk, if this proposal is taken |
| --- | --- | --- | --- | --- |
| 1 | Glitterbyxan | 1 amber | A warm amber chip. Not a piece of the lens. | None. The amber is enough. |
| 2 | Gruvliga skäret | 4 iron ore | A pale iron chip from the east seam. No carrier's name. | None. No faster mining. |
| 3 | Hemskär | 20 skärv | A twist of reed from the bucket lashing. | None. |
| 4 | Klurskär | 15 skärv | A smooth birch bit with no shape cut in it. | The empty cups are visible here. |
| 5 | Sandlådan | 1 glass | A round grain of sand. | That grain is the crab's gift, once, on the morning of the spiral. Not a gift every day. |
| 6 | Kvackholmen | 15 skärv | A short reed stem. | They still startle. They come back sooner. |
| 7 | Sylttoppen | 8 lingon | A twig of heather wood. He did not plant it. | The flock is unchanged. |
| 8 | Trollö | 10 skärv | A pine chip from a troll-pine, not from the sleeper's back. | The troll's origin stays untold. |
| 9 | Skvallerskär | 8 skärv | The shell that was stopping the stone, drilled so it can sit in a cup. | No new whisper is required. No raiser is named. |
| 10 | Skrothögen | 20 skärv and 2 coal | A disk of bell metal, with no clapper and no boat name. | The bells still ring. |
| 11 | Varärjag | 10 skärv | A grey pebble. Not his lantern, not a page, not a bone. | The veil stays. The lantern stays dark. |
| 12 | Nypö | 10 skärv | A small shore shell. Not a brazier and not the Old Crab. | The shore crabs stay ordinary. |

Puzzle 3 and puzzle 10 are both near Skrothögen. Puzzle 3's token is the reed from Hemskär, so Skrothögen's own token is the bell metal. One puzzle, one token.

### What to call a token

Three names for the whole set. Each token would still be made of its island's material, so the twelve do not look alike. That difference is the recommendation: amber, iron, reed, birch, sand, reed again only as a thinner stem, heather wood, pine, shell, bell metal, grey pebble, shore shell. Reed appears twice, Hemskär's twisted and Kvackholmen's straight. They are not the same object.

| Name | Swedish | English | Note |
| --- | --- | --- | --- |
| Recommended | Öbit | Isle bit | A piece of the island. It is not the coin. A skärv stays a coin. |
| Alternative | Skärspån | Skerry shaving | A shaving. "Spån" is a wood word, and iron and shell are not wood. |
| Alternative | Holmbit | Holm bit | A piece of a holme. Close to Öbit, a little more geographic. |

**Recommendation.** Öbit / Isle bit, and yes, each one looks like its island. They are not a stack of identical coins.

### Where they sit

The blank fifth stone on Klurskär stays blank. It is not a rune stone. It must not become type `runa`, and a press on it must not enter `g.fl.rs`. Puzzle 4 still pays its 15 skärv from the hollow under the stone. That hollow is the coin cache. It is not the token ring.

Twelve cups are cut in the turf in a ring around the stone, a step out from it, clear of the four rune stones and the chest. The tokens sit in the cups. The face of the fifth stone never gains a shape. The cups are not rune stones.

If William would rather have them in the stone, the safe version is round dimples in the side, under the blank face. The face stays unmarked. Holes in the face would read as a new rune puzzle. That version is not recommended.

### How the keeper learns

The cups are there as soon as Klurskär can be walked, empty. Inspecting an empty cup gives the empty-cup thought, once. That is the early hint. It does not depend on Skvallerskär.

The first token, from whichever puzzle is solved first, plays the other thought, once. It names Klurskär. If that first puzzle is the blank stone itself, the keeper is already standing there, and the thought still fits.

A whisper on Skvallerskär is a spare, not the path. It is only worth adding if the hearing proposal in section 14 is accepted. The line does not name who raised the stones and does not repeat the rune order. The recommendation is to leave the whispers as they are and let the cups and the first token do the teaching.

### Milestones

Two small beats, then the finale. Not all-or-nothing, and not a fourth reward piled on the ending.

**4 tokens.** The seated bits give one soft tick (`ton()`). The stone stays blank. The thought plays once. No loot.

**8 tokens.** The filled cups warm. The light is in the bits, not in the face of the stone. The rune-light on the four stones is a different drawing and must not be reused here. The thought plays once. 10 skärv, once.

**12 tokens.** The whole-ring thought plays once. Then the finale. The 12th beat is not a separate purse on top of the finale's own gift.

### Finale

Three endings. Only one would be built. All three leave the stone blank, name no builder, name no raiser of the Skvallerskär stones, do not bring the chief, do not bring the old keeper back, and do not date anything before the hundred years. The fog stays the sea's breath. The veil on Varärjag stays.

**1. The shelf.** Recommended. When the twelfth bit sits, the water beside Klurskär draws back once and leaves a shelf of stone in the sea to the east. That cell of the map is already sea (`ISL`, east of key `s`). The shelf is a few walkable tiles, the same kind of extra ground as the jetty on Hemskär. It is not a fourteenth island. It is not added to `ISL` or `DEF`. It is not Vilseskär and not Kråkskär. Those names stay in the plan only, unless William later chooses one in section 4. The shelf stays. There is no tide cycle in the game, and this proposal does not add one. "Drew back once" is the story of that morning. Standing on the shelf plays the shelf thought. The gift is the place. No chest and no relic.

**2. The bowl.** The ground beside the stone, not its face, opens a small bowl the archipelago kept. Inside: warmth and a mix, 1 amber and 15 skärv, and no letter. The bowl thought plays once. The stone does not open. This is the "something kept" ending without a door in the blank face.

**3. The evening.** On the next copper hour (`g.day` from about 0.5 to 0.72, the tint already drawn in `js/ritning.js`), the twelve bits shine, each in its own colour, for that one hour, once. Sleep sets `g.day` to 0.05, so sleeping skips the hour. The keeper has to be awake for it. The evening thought plays when it begins. Varärjag's pebble shines low and grey. It does not claim the light reaches that island. The lighthouse is not repaired by this, and a dark tower stays dark. No new ground.

**Recommendation.** The shelf. The puzzles lead to a place you can walk to. It does not change the count of 13 islands in the win text, and it does not spend the unused names.

**PROPOSED again, 2026-12-29.** The ending's new last goal points here. The sea draws back once east of Klurskär and leaves a walkable shelf for good, unnamed. The bits are called Öbit / Isle bit. Both stay proposals until William accepts them.

### Bringing them, and the counter

The bits are not items in the bag. They have no sell price, and they cannot be dropped in the sea. A solved puzzle sets a flag. Inspecting the cups seats every flag that is set and not yet seated. The keeper "brought" them by solving the puzzle and walking to Klurskär.

One list on `g.fl` is enough, twelve ids, absence meaning none. The count is how many distinct ids are seated, not a number that can be raised twice. Do not rename the save key `dimskar-2`. Old saves with no list have zero bits. The twelve puzzle flags already decided stay the record of the solve. The list is only the seating.

### What the developer would need

Already in the game, and enough for most of this: "Undersök" / "Inspect", toasts (`msg`), `g.fl`, `ton()`, the copper tint, the twelve puzzle flags, and duck distances `SKRAMS` (70) and `LUGN` (150) in `js/djur.js`.

New, if the proposal is taken:

- A ring of cups around the fifth stone, not type `runa`, not overlapping the four stones or the chest. The stone's own inspect stays puzzle 4.
- Twelve small drawings, one per material, shown only in a filled cup.
- The list on `g.fl`, the two milestone flags, and the finale flag.
- The duck perk: after puzzle 6, keep the startle and shorten the distance before they swim back. Do not delete the flee. The atlas says they fear feet.
- The shelf, only for finale 1: extra walkable tiles in the sea east of Klurskär, drawn when twelve bits are seated, not a new island key.
- The bowl, only for finale 2: one object beside the stone.
- The evening glow, only for finale 3: a tint on the filled cups during one copper hour.

The lookout tower shows ore, amber and chests. It does not need to show bits or cups.
