# Intro

New canon, decided by William on 2026-12-17. Not on screen yet. The game does not read this file. A line here reaches the player only after it is also written into the game.

The five cards are the approved text, one card per row, in the language the player already chose on the start screen. Each card is about two short lines. The ellipsis on the last card is part of the line.

This is narration, not a character speaking. It says that someone stole the lens. It does not say who. The Old Crab is found later, in the cave on Nypö, and is not named here. The full arrival is in [world.md](../world.md).

## Stage

A new game, after "Ny resa" / "New journey". The start screen goes away. The screen is black, and the five cards come one after another. The black then fades, and the view comes up on a Viking longship at anchor in the water off Hemskär. The keeper steps from the ship onto the shore.

Play begins where a new game already places them, on the gravel path by the cottage (`js/spara.js`, `home`). The toast that already fires then is the word Hemskär (`js/start.js`, `go`, only when `!g.q && !g.t`). That toast is still a hardcoded Swedish word. Island names stay Swedish in English. The sleep overlay's "Zzz" is hardcoded too. Both are noted in [open-questions.md](../open-questions.md).

A save that has already begun does not play the cards and does not show the step ashore. It enters the game as it does today.

The longship is the ship they arrived on. It is not the morning ship from Trade fleet, which is only the toast "Ett skepp" / "A ship". It sails away into the fog once the keeper is ashore, and it is not saved.

## In the game (2026-12-17)

Built in `js/intro.js`, with the cards as the `tr` key `intro` in `js/sprak.js`. Each card is typed one letter at a time, fast, with a short pause after commas and a longer one after a full stop. A click, a tap, Space or Enter finishes the card or goes on to the next. "Hoppa över" / "Skip" ends the intro at once. Only a new journey plays it; a saved game goes straight to play. The longship is the sprite `LANGSKEPP` in `js/pixelkonst.js`.

## Cards

| Swedish | English |
| --- | --- |
| Stora fyren på Fyrskär har slocknat. | The Great Lighthouse on Fyrskär has gone dark. |
| Någon har stulit linsen. | Someone has stolen its lens. |
| Sedan dess ligger dimman tät över skärgården. | Since then, fog has lain thick over the archipelago. |
| Du har skickats för att ta reda på vad som hänt. | You have been sent to find out what happened. |
| …och tända ljuset igen. | …and light it once more. |
