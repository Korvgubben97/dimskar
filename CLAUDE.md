# Dimskär: notes for Claude Code

Dimskär is a cozy 2D pixel-art game: a little Viking lighthouse keeper buys fog-covered islets, gathers, crafts, builds and explores. William (Korvgubben97) and Cristian make it together. They decide what the game should be, so ask before you change direction.

## How the code works (facts, not rules)
- Plain HTML, CSS and JavaScript. No build step. Open `index.html` to run it.
- The scripts in `index.html` load in order, and each file uses the ones above it. Keep that order working.
- The file table in `README.md` says what lives where. Balance lives in `js/data.js`, art (drawn in code) in `js/pixelkonst.js`, and saves (browser localStorage) in `js/spara.js`.
- Player text comes in Swedish and English. The player picks SWE or ENG on the start screen or in Menu, and the choice is saved in the browser. English text, and every piece of player text outside `js/data.js`, lives in `js/sprak.js`; code gets it with `tr('key')`. Island names and Dimskär stay Swedish in both languages.

- Levelling gives a point to spend in one of four classes (Berserker, Ranger, Smith, Merchant). All skills are passive. Slots 4 and 5 in each tree are milestones and slot 8 is legendary: they get a special frame and a full-screen reveal, and should feel like a thrill. The player sees the name and effect of a skill once it can be reached (the first skill of every class from the start, then the next ones along an open path). Skills further down stay hidden ("?"). Two milestones can awaken a combination (`KOMBO`, `js/kombo.js`), which also stays secret until found. Players may mix classes; the one with most skills sets the title and the tunic colour.

## Testing
- Run `python3 tests/genomspel.py` (a bot plays the whole game) and `python3 tests/kombinationer.py` before every merge. They need `pip install playwright && playwright install chromium`.
- The tests drive the game through `window.__g`, which `js/start.js` exposes only when `window.__test` is set. Keep it when you refactor.
- Old saves must keep working: never rename skill ids, item keys or the save key `dimskar-2`.
- What is done and what comes next is in `PLAN.md`. It has spoilers.
- All art and sound is drawn or generated in code and must be our own.

## Decided
- The islands became twice as big, and old saves start fresh (William, 2026-12-16). The save key went from `dimskar-1` to `dimskar-2`, and the game deletes `dimskar-1`. Only change the save key again if William or Cristian decides to drop old saves.
- Fun comes first (Cristian, 2026-12-16). Powers should feel strong, and the game should not hold the player back. Don't weaken skills or combinations to balance the game unless William or Cristian asks. If it turns out too easy, they will look at it later.
- Players choose freely between the classes and may mix them. Never lock a player to one class.
- Players see what a skill does as soon as they can reach it, so they can choose with care. Deeper skills stay hidden (Cristian, 2026-12-16).

## Not decided yet: ask, don't assume
- How William and Cristian split work and review changes (branches, pull requests and so on).

When a decision is made, write it into this file.
