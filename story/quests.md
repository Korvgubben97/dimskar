# Quests

The eleven goals, in order. The tracker shows one at a time. Swedish is `QU` in `js/data.js`. English is `EN_DATA.QU` in `js/sprak.js`. The words below are those strings. No new quests.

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

Goal 8 is the stones on Klurskär. The carved order is on the sign on Skvallerskär. Goal 9 completes when the Old Crab is defeated, and the lens drops at that moment (`g.fl.boss` in `js/data.js`, `die` in `js/handelser.js`). Goal 10 completes when the lighthouse is lit. The repair spends the lens, 6 glass, 8 pig iron and 4 rope.

## How the new lore colours goals 9 and 10

The goal sentences stay as they are. This is colour for anyone writing around them. The canon behind it is in [world.md](world.md). Whether the crab is spared, and whether a sign in the cave says why, is still a proposal.

**Goal 9.** The words only ask the keeper to find the lens in the cave on Nypö. Under the new canon the lens is there because the Old Crab was lonely. For a hundred years the beam swept past its door and went on. One night the crab climbed the tower and took the lens home, to have a light of its own. The tower was empty that night because the old keeper was already lost in the fog. He does not meet the crab. The shell braziers in the middle room are the lights it tried to make first. Walking in is walking into someone's only lamp. The game still ends that walk with a fight and the line that the Old Crab is defeated. The melancholy is that the light has to go back to the tower, and that the crab wanted it because the tower had never stopped for it.

**Goal 10.** The words ask the keeper to repair the Great Lighthouse on Fyrskär. Under the new canon that repair puts back the beam that has always pushed the fog back. Dimskär lies where the sea breathes out fog, and fogkins are scraps of that fog, alive in the dark. Lighting the tower is the hopeful end the start screen already promises: the archipelago wakes, the fogkins are gone, and the light can be seen on every island. The lens that kept one crab company is the lens that keeps the whole of Dimskär clear of living fog.
