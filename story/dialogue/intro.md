# Intro

New canon, decided by William on 2026-12-17. In the game since 2026-12-17 (`js/intro.js`, cards in `js/sprak.js`, `intro`). The game does not read this file; a change here must also be written into the game.

The five cards are the approved text, one card per row, in the language the player already chose on the start screen. Each card is about two short lines. The ellipsis on the last card is part of the line.

Card 4 was changed on 2026-12-17, after the five cards were first approved the same day. It had read "Du har skickats för att ta reda på vad som hänt." / "You have been sent to find out what happened." It now names hövdingen / the chief. The other four cards are the words first approved.

This is narration, not a character speaking. It says that someone stole the lens. It does not say who. Card 4 names the chief as the one who sent you. No card names the old keeper. The Old Crab is found later, in the cave on Nypö, and is not named here. The full arrival, and the chief, are in [world.md](../world.md).

## Stage

A new game, after "Ny resa" / "New journey". The start screen goes away. The screen is black, and the five cards come one after another. The black then fades, and the view comes up on a Viking longship at anchor in the water off Hemskär. The keeper steps from the ship onto the shore.

Play begins where a new game already places them, on the gravel path by the cottage (`js/spara.js`, `home`), after the step ashore. The toast is the word Hemskär, the `tr` key `hemToast` (`js/sprak.js`). Island names stay Swedish in English, and the English string is the same word. The sleep overlay's "Zzz" is the `tr` key `sleepZ`, on `#sov` in `index.html` (`data-t="sleepZ"`). Both are recorded as done in [open-questions.md](../open-questions.md), section 5.

A save that has already begun does not play the cards and does not show the step ashore. It enters the game as it does today.

The longship is the ship they arrived on. It is not the morning ship from Trade fleet, which is only the toast "Ett skepp" / "A ship". It sails away into the fog once the keeper is ashore, and it is not saved.

## In the game (2026-12-17)

Built in `js/intro.js`, with the cards as the `tr` key `intro` in `js/sprak.js`. Each card is typed one letter at a time, fast, with a short pause after commas and a longer one after a full stop. A click, a tap, Space or Enter finishes the card or goes on to the next. "Hoppa över" / "Skip" ends the intro at once. Only a new journey plays it; a saved game goes straight to play. The longship is the sprite `LANGSKEPP` in `js/pixelkonst.js`. It moors beside a small plank jetty south of the start, and the gravel path runs from the jetty up to the cottage (`js/varld.js`, `KAJ`). The keeper steps off onto the jetty and walks the path.

## Cards

| Swedish | English |
| --- | --- |
| Stora fyren på Fyrskär har slocknat. | The Great Lighthouse on Fyrskär has gone dark. |
| Någon har stulit linsen. | Someone has stolen its lens. |
| Sedan dess ligger dimman tät över skärgården. | Since then, fog has lain thick over the archipelago. |
| Hövdingen har skickat dig för att ta reda på vad som hänt. | The chief has sent you to find out what happened. |
| …och tända ljuset igen. | …and light it once more. |
