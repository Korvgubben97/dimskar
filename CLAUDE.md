# Dimskär: notes for Claude Code

Dimskär is a cozy 2D pixel-art game: a little Viking lighthouse keeper buys fog-covered islets, gathers, crafts, builds and explores. William (Korvgubben97) and Cristian make it together. They decide what the game should be, so ask before you change direction.

## How the code works (facts, not rules)
- Plain HTML, CSS and JavaScript. No build step. Open `index.html` to run it.
- The scripts in `index.html` load in order, and each file uses the ones above it. Keep that order working.
- The file table in `README.md` says what lives where. Balance lives in `js/data.js`, art (drawn in code) in `js/pixelkonst.js`, and saves (browser localStorage) in `js/spara.js`.
- Player text comes in Swedish and English. The player picks SWE or ENG on the start screen or in Menu, and the choice is saved in the browser. English text, and every piece of player text outside `js/data.js`, lives in `js/sprak.js`; code gets it with `tr('key')`. Island names and Dimskär stay Swedish in both languages.

- Levelling gives 2 points to spend in Yggdrasil (`js/yggdrasil.js`), one shared full-screen skill tree with the five classes (Berserker, Ranger, Smith, Merchant, Runemaster) around the world tree. All skills are passive. Each class has 12 skills plus small nodes with small bonuses along the paths, and bridges link the classes. Ordinary skills with numbers have 3 ranks (saved in `g.rk`; rank 1 is what the skill gave before). Slots 4, 5, 10 and 11 in each class are milestones and slot 12 is legendary: they get a special frame and a full-screen reveal, and should feel like a thrill. A node can be taken when it connects to something the player already has. The player sees the name and effect of a node once it can be reached (the first skill of every class from the start). Skills further down stay hidden ("?"). Two milestones can awaken a combination (`KOMBO`, `js/kombo.js`), which also stays secret until found. Players may mix classes; the one with most skills sets the title and the tunic colour.

## Testing
- Run `python3 tests/genomspel.py` (a bot plays the whole game) `python3 tests/kombinationer.py`, `python3 tests/hemligheter.py` and `python3 tests/vackning.py` before every merge. They need `pip install playwright && playwright install chromium`.
- The tests drive the game through `window.__g`, which `js/start.js` exposes only when `window.__test` is set. Keep it when you refactor.
- Old saves should keep working, so you can keep testing on your save. Don't rename skill ids, item keys or the save key `dimskar-2`, and add new things so that old saves still load.
- If a change can't be made without breaking old saves, say so and ask before you make it. Say it again when the change is ready, so it can be called out when it is merged.
- What is done and what comes next is in `PLAN.md`. It has spoilers.
- All art and sound is drawn or generated in code and must be our own.

## Decided
- Saves (William, 2026-12-16): keep old saves working whenever a change allows it, since we test on them. A big change may start saves fresh, but only after it has been flagged and agreed. The bigger islands were such a change: the save key went from `dimskar-1` to `dimskar-2`, and the game deletes `dimskar-1`.
- Fun comes first (Cristian, 2026-12-16). Powers should feel strong, and the game should not hold the player back. Don't weaken skills or combinations to balance the game unless William or Cristian asks. If it turns out too easy, they will look at it later.
- Players choose freely between the classes and may mix them. Never lock a player to one class.
- Players see what a skill does as soon as they can reach it, so they can choose with care. Deeper skills stay hidden (Cristian, 2026-12-16).
- Less material, buildings that matter, islands cost materials (Cristian, 2026-12-16): trees and stones give about half as much, new buildings give bonuses (woodshed, stonecutter's hut, longhouse), workshops and the trading post can be upgraded to level 3, and each island costs coins plus materials.
- Bigger trees and faster levels (Cristian, 2026-12-16): 12 skills per class with four milestones each, 16 combinations, and each level needs 16% more experience than the one before (it was 28%).
- Combinations spread out (Cristian, 2026-12-16): each milestone is part of at most two combinations, so a single milestone never awakens a pile of them at once.
- Pick-up range, no pulling (Cristian, 2026-12-16): skills that catch everything automatically are too strong. Items are no longer pulled to the player, and nothing flies to the player after a while; the player picks up what lies within reach, and Long arms gives a longer reach. Only the lighthouse lens still flies to the player, so that it can't be lost in the cave.
- More buildings (Cristian, 2026-12-16): a rune workshop (Viking style, not sci-fi) wakes iron thralls that chop trees and stone on their island and carry it home, one more per level up to 3. Also a beehive (honey, and mead in the smokehouse), a lookout tower (shows ore, amber and chests in the fog nearby) and a sauna (heals when you stand close).
- Yggdrasil (Cristian, 2026-12-17): the skill tree is one shared tree in a full-screen menu that you drag and zoom, inspired by big passive trees. Ordinary skills have 3 ranks, small nodes give small bonuses, and each level gives 2 points. Old saves get one extra point for every level they already had.
- Runemaster and resting thralls (Cristian, 2026-12-17): the iron thralls are still built in the rune workshop, not a class. A fifth class, Runemaster, makes them better (faster, stronger, more of them), and its legendary skill means they never rest. Thralls work for 20 seconds and then rest for 5 seconds to charge their batteries.
- Storehouse (Cristian, 2026-12-17): what the iron thralls chop and slay no longer goes straight into the bag. They carry it to the nearest storehouse with room, on their island or one next to it (100, 200 and 400 items at levels 1 to 3), or else to the rune workshop, which holds 20. The player opens the storehouse and takes one kind at a time or everything. When everything is full, the thralls stand and wait. Runemaster milestone 11 (id `runsand`) is now Rune cart: the thralls carry twice as much per trip.
- Viking menus (Cristian, 2026-12-17): the menus, the HUD and the menu bar look like carved wood with iron corners, knotwork and dragon heads, with parchment inside the panels and a round shield as the close button. The art is drawn in code in `js/pixelkonst.js`.
- UI polish (Cristian, 2026-12-17): every menu, Yggdrasil included, uses the same Viking panel (`.vik` in `css/style.css`, header from `vikHuvud()` in `js/sprak.js`), and the close shield shows an iron cross. Costs are green when you have enough and red when you don't. Demolishing asks "Are you sure?" first. Text in the world has a dark backing so it shows over figures. In the cave the goal box only shows the cave goal, and it hides during the boss fight. Buildings can't be placed so that their pictures overlap.
- Building categories (Cristian, 2026-12-17): the Build menu has tabs, All plus one per category: Production (workbench, forge, smokehouse, rune workshop), Farming and food (planter box, fishing net, beehive), Trade and storage (trading post, storehouse), Home and bonus (woodshed, stonecutter's hut, longhouse, sauna) and Island (jetty, lantern, lookout tower). The categories live in `BKAT` in `js/data.js`; give every new building one.

- Harder gathering (William, 2026-12-16): on top of the halved drops above, trees and stones have a little more health (birch 5, pine 7, troll pine 16, granite 6, iron 10, coal 8, amber 18), and islands grow back every 5 to 8 seconds (it was 3.2 to 5). Troll wood sells for 30.
- Build your own bridges (William, 2026-12-17): buying an island no longer builds a bridge to it. The player builds jetty tiles across the water (Build, Island tab), and a jetty tile costs 1 wood (it was 3). Bridges in old saves stay. Iron thralls walk only on land and jetties and find their way along them.
- Days and difficulty (William, 2026-12-17): the game counts days ("Dag 3" under the coins, and a toast each morning). Each new day makes the night enemies, fogkins and the spiders on Trollö, 1% more: more of them at once, quicker to appear, and more health. No cap. Skills, gathering and prices do not scale. Saves from before the counter guess the day from play time.
- Harder after the win (William, 2026-12-17): once the lighthouse is lit, the health of the night enemies (fogkins, spiders, fog wolves) grows 10% for each new day instead of 1%. How many come and how often still grows 1% a day. Saves that already won start counting from the day they are loaded.
- More depth (William, 2026-12-29): he left the choice of what to build to Claude, and asked for higher difficulty too. The details below are Claude's and can be changed.
  - The twelve approved puzzles are in the game (`js/hemligheter.js`), with the hint lines from `story/quests.md`. The cups around the blank stone on Klurskär fill up as they are solved; all twelve give the bowl (1 amber, 15 coins and 2 extra hearts). They are not goals, but after the win the goal box shows how many are found.
  - The Old Crab's shell stops every hit. It only takes damage when it is dizzy from charging into a wall, and it takes at least three such rounds, however strong the player is.
  - Night enemies get 12% more health for each island after the fourth. From eight islands wolves come more often and their leap takes 3 hearts. Coins and experience from them grow with their health, up to four times.

- Depth on the islands we have (William, 2026-12-29): no voyage out to sea, and no part two is needed. More depth goes on the 13 existing islands.
  - Waking islands (`js/vackning.js`) is a trial on Kvackholmen, Gruvliga skäret and Glitterbyxan. The choice of islands, costs and bonuses is Claude's and can be changed. Ask William how it felt before adding more islands.

## Not decided yet: ask, don't assume
- How William and Cristian split work and review changes (branches, pull requests and so on).

When a decision is made, write it into this file.
