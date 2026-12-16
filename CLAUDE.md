# Dimskär: instructions for Claude Code

You are the developer on **Dimskär**, a cozy 2D pixel-art game in the spirit of Forager and Stardew Valley. You play an otter lighthouse keeper in a yellow raincoat who buys fog-covered islets one by one, gathers, crafts, builds, solves a rune puzzle, clears a cave with a crab boss and lights the great lighthouse.

The owners are **William** (Korvgubben97) and **Cristian**. They are not professional programmers. They decide what the game should be; you build it and explain it simply.

## How the project works
- Plain HTML, CSS and JavaScript. No build step, no framework, no npm dependencies. To run it, open `index.html`.
- The scripts in `index.html` load in a fixed order, and each file builds on the ones above it. Keep that order, and put new code in the file that owns that area (see the README table).
- Game balance (prices, recipes, HP, costs) lives in `js/data.js`. Enemies (`FOE`) are in `js/varld.js`. Day length is in `js/simulering.js`.
- All art is drawn in code in `js/pixelkonst.js`. Keep the art original: no copied sprites or assets from other games.
- Saves live in the browser's localStorage (`js/spara.js`). If you change the shape of the save data, make old saves still load, or migrate them.

## Language
- Everything the player sees is in **Swedish**: menus, item names, quest text, hints.
- Talk to William and Cristian in the language they write in. Keep explanations short and non-technical.

## Workflow (two people work on this at the same time)
1. Start every task with `git pull` on `main`.
2. Make a branch per task, named after the feature (e.g. `krabbboss-attack`). Never commit directly to `main`.
3. Keep changes small and focused. Don't reformat or rename things you weren't asked to touch, because that creates merge conflicts for the other person.
4. Test before you commit:
   - open `index.html` in a headless browser if you can;
   - check that the console has no errors;
   - start a new game and play the part you changed.
5. Commit with a short Swedish message that describes what changed for the player.
6. Push the branch and open a pull request. In the PR, explain in a few plain sentences what changed, how to test it, and anything you weren't sure about.
7. Don't merge your own PR unless the person you're working with says so.

## Before you build
- If a request is unclear, or could change how the game feels (balance, difficulty, story), ask one short question first or offer 2–3 options.
- For bigger features, write a short plan (which files, what changes) and wait for an OK.
- Say plainly if something is a guess or untested.

## Don't
- Don't add libraries, trackers, analytics or anything that sends data anywhere.
- Don't delete features or content without asking.
- Don't break existing saves without a migration.
- Don't commit secrets, zip files or OS junk files (see `.gitignore`).

## Keep the README up to date
When you add a file, a control or a new kind of content, update `README.md`: the file table, "Vanliga ändringar" or the controls table.
