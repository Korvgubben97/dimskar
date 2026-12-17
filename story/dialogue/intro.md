# Intro

New canon, decided by William on 2026-12-17. Not on screen yet. The game does not read this file. A line here reaches the player only after it is also written into the game.

The five cards are the approved text, one card per row, in the language the player already chose on the start screen. Each card is about two short lines. The ellipsis on the last card is part of the line.

Card 4 was changed on 2026-12-17, after the five cards were first approved the same day. It had read "Du har skickats för att ta reda på vad som hänt." / "You have been sent to find out what happened." It now names hövdingen / the chief. The other four cards are the words first approved.

This is narration, not a character speaking. It says that someone stole the lens. It does not say who. Card 4 names the chief as the one who sent you. No card names the old keeper. The Old Crab is found later, in the cave on Nypö, and is not named here. The full arrival, and the chief, are in [world.md](../world.md).

## Stage

A new game, after "Ny resa" / "New journey". The start screen goes away. The screen is black, and the five cards come one after another. The black then fades, and the view comes up on a Viking longship at anchor in the water off Hemskär. The keeper steps from the ship onto the shore.

Play begins where a new game already places them, on the gravel path by the cottage (`js/spara.js`, `home`). The toast that already fires then is the word Hemskär (`js/start.js`, `go`, only when `!g.q && !g.t`). That toast is still a hardcoded Swedish word. Island names stay Swedish in English. The sleep overlay's "Zzz" is hardcoded too. Both are noted in [open-questions.md](../open-questions.md).

A save that has already begun does not play the cards and does not show the step ashore. It enters the game as it does today.

The longship is the ship they arrived on. It is not the morning ship from Trade fleet, which is only the toast "Ett skepp" / "A ship". Whether the longship stays at anchor or sails away is open, in [open-questions.md](../open-questions.md).

## Cards

| Swedish | English |
| --- | --- |
| Stora fyren på Fyrskär har slocknat. | The Great Lighthouse on Fyrskär has gone dark. |
| Någon har stulit linsen. | Someone has stolen its lens. |
| Sedan dess ligger dimman tät över skärgården. | Since then, fog has lain thick over the archipelago. |
| Hövdingen har skickat dig för att ta reda på vad som hänt. | The chief has sent you to find out what happened. |
| …och tända ljuset igen. | …and light it once more. |
