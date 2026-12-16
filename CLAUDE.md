# Dimskär: notes for Claude Code

Dimskär is a cozy 2D pixel-art game: a little Viking lighthouse keeper buys fog-covered islets, gathers, crafts, builds and explores. William (Korvgubben97) and Cristian make it together. They decide what the game should be, so ask before you change direction.

## How the code works (facts, not rules)
- Plain HTML, CSS and JavaScript. No build step. Open `index.html` to run it.
- The scripts in `index.html` load in order, and each file uses the ones above it. Keep that order working.
- The file table in `README.md` says what lives where. Balance lives in `js/data.js`, art (drawn in code) in `js/pixelkonst.js`, and saves (browser localStorage) in `js/spara.js`.
- Player text comes in Swedish and English. The player picks SWE or ENG on the start screen or in Menu, and the choice is saved in the browser. English text, and every piece of player text outside `js/data.js`, lives in `js/sprak.js`; code gets it with `tr('key')`. Island names and Dimskär stay Swedish in both languages.

- Levelling gives a point to spend in one of four classes (Berserker, Ranger, Smith, Merchant). All skills are passive. Each class has 12 skills. Slots 4, 5, 10 and 11 in each tree are milestones and slot 12 is legendary: they get a special frame and a full-screen reveal, and should feel like a thrill. The player sees the name and effect of a skill once it can be reached (the first skill of every class from the start, then the next ones along an open path). Skills further down stay hidden ("?"). Two milestones can awaken a combination (`KOMBO`, `js/kombo.js`), which also stays secret until found. Players may mix classes; the one with most skills sets the title and the tunic colour.

## Testing
- Run `python3 tests/genomspel.py` (a bot plays the whole game) and `python3 tests/kombinationer.py` before every merge. They need `pip install playwright && playwright install chromium`.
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

- Harder gathering (William, 2026-12-16): on top of the halved drops above, trees and stones have a little more health (birch 5, pine 7, troll pine 16, granite 6, iron 10, coal 8, amber 18), and islands grow back every 5 to 8 seconds (it was 3.2 to 5). Troll wood sells for 30.

## Not decided yet: ask, don't assume
- How William and Cristian split work and review changes (branches, pull requests and so on).

When a decision is made, write it into this file.
