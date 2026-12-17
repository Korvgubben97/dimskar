# Dimskär — an atlas of the skerries

**Proposal.** William decides what becomes canon. This file is not the lore bible. Nothing here is in the game until it is also written into the game. [world.md](world.md) was not changed. The game does not read `story/`.

Island names and the word Dimskär stay Swedish in both languages. The map below is the one in `js/data.js` (`ISL`), not a new map. Vilseskär and Kråkskär are names in `PLAN.md` only. They are not islands here.

Skvallerskär's ring of hollow stones is already proposed, and treated here as covered, in [PR #36](https://github.com/Korvgubben97/dimskar/pull/36) (`story/skvallerskar`, `story/dialogue/skvallerskar.md`). This atlas does not tell that story again. It only says how the island sits among the others.

Contradictions found while reading the canon against the game are listed in [open-questions.md](open-questions.md), section 16. They are flagged, not fixed.

## How an island entry is built

Each entry has the same parts. **In the game** is what the code already does. **Theme**, **mood**, **mystery**, **signature**, **neighbours** and **after the light** are the proposal, except where a line is marked as canon already decided. Unthemed islands have one recommended theme and one or two alternatives. The alternatives are not a second canon.

Where the canon is still open, the history stays vague on purpose. That includes who built the Great Lighthouse, who carved the weathered sign, where the troll came from, what a skärv is, and what the keeper's mark looks like.

## Deep history

Five eras. The first, the second and the gaps inside the others are a proposal for shape, not a list of new facts. The facts that are already decided stay as William wrote them on 2026-12-17, in [world.md](world.md).

### Before the lighthouse

Dimskär is where the sea breathes out fog. That is older than the tower. The skerries were already here: pale sand in the north, grey rock to the west of that, berries, reeds, pines, ore. No first people are named, and no god put the islands down.

The rock, the sand and the bushes already held what they hold now: ore, amber, berries, reeds, pines. The fog was the weather of a dark night. Fogkins are scraps of that fog that come alive in the dark. Whether they already stood up on a moonless night before any tower existed is not said. They are not a people, and they did not found anything. No first people are named.

### The building of the lighthouse

A tower was raised on Fyrskär, the south skerry. The Great Lighthouse has always pushed the fog back. "Always" is the canon word. It means the light is older than the old keeper, and older than the theft. Who raised the tower is not decided. This proposal does not name them, and it does not make the old keeper the builder.

The beam stood long enough that, for a hundred years before the lens was taken, it swept into the cave on Nypö every night. That span is canon. It is the span of the crab's trouble, not a date for the first stone.

What the new keeper spends to repair the tower is the lens, 6 glass, 8 pig iron and 4 rope. That is the repair, not a record of the first building. A proposal under Gruvliga skäret says the iron could have come from that rock. It stays a proposal.

### The old keeper's years

He kept the light. He has no name. The cottage on Hemskär was his, with the well, the gravel and the sign. He picked lingonberries on Sylttoppen every autumn and left a jar. He was already out on Varärjag, and already dead, while the lighthouse still worked. The page in his chest is the clue that the beam reached the cave on Nypö and that something down there stirred every night. The commas of that page are still a proposal. He never met the crab.

The fog on Varärjag was already the thickest in the archipelago. The name is everyone who stood there and asked "var är jag?". He got lost in that fog and died there, sitting against a rock with his lantern unlit in his lap. The light was still working. The dark of the theft came later. He was already gone.

### The dark after the lens

The tower stood with no one to tend it, which is how the climb was possible. The Old Crab is not evil. Every night for those hundred years the beam had given it no rest. It tried a softer light first, four shell braziers in the middle of the cave. That failed. Only then did it climb Fyrskär and take the lens. In the dark it grew lonely.

With the lens gone, the fog lay thick. The archipelago went dark. Fogkins came at night, because the dark is when scraps of fog come alive. Islands lay in that fog until a new keeper could buy them back out of it. Whether any boat was wrecked in that dark is not canon. The ribs on Skrothögen are only a proposal.

### Now

Hövdingen, the chief, sent a new keeper. The chief has no name and never appears. The new keeper has no name either. They came by longship to Hemskär, stepped ashore, and the ship sailed away into the fog. It is not saved. The cottage was empty. The post was empty, not the furniture.

The work is the work the game already gives: gather, build, buy the islands, take the lens back from the cave, and light the Great Lighthouse. Lighting it wakes Dimskär. The fogkins are gone, and the light can be seen on every island. Two exceptions stay, and they are not rewritten: a thin veil over Varärjag that never lifts, and fogkins that still come there at night, more than anywhere else. A spared crab sits at the foot of the tower once the light is lit. That picture is the visible reminder. The spoken echo, one whisper on Skvallerskär for the branch the keeper chose, belongs to PR #36 and is not repeated here.

## The map

North is the first row. `.` is sea. Bridges appear between islands you own that share a side. There is no fixed order of purchase. From Hemskär the first buys are Trollö, Sylttoppen, Sandlådan and Kvackholmen.

```text
.              .            Glitterbyxan   .            .
.              Gruvliga skäret  Sylttoppen  Klurskär     .
Nypö           Trollö       Hemskär        Sandlådan    Skvallerskär
.              Varärjag     Kvackholmen    Skrothögen   .
.              .            Fyrskär        .            .
```

| Island | Key | x, y | Ground, from `DEF` | Only land neighbours |
| --- | --- | --- | --- | --- |
| Glitterbyxan | `r` | 2, 0 | Pale gold `#d8c08e`, `#e4cf9f`, `#c6ac7a` | Sylttoppen |
| Gruvliga skäret | `g` | 1, 1 | Grey `#a89a94`, `#b7aaa2`, `#958783` | Sylttoppen, Trollö |
| Sylttoppen | `l` | 2, 1 | Green `#8fa868`, `#a3b877`, `#7b9659`, and heather | Glitterbyxan, Gruvliga skäret, Klurskär, Hemskär |
| Klurskär | `s` | 3, 1 | Blue-green `#7fa88a`, `#90b898`, `#6c967b` | Sylttoppen, Sandlådan |
| Nypö | `d` | 0, 2 | Grey-purple `#8d8796`, `#9d97a4`, `#7b7586` | Trollö |
| Trollö | `t` | 1, 2 | Dark green `#5f9a67`, `#6fac72`, `#4f8a5c` | Nypö, Gruvliga skäret, Hemskär, Varärjag |
| Hemskär | `H` | 2, 2 | Green `#7fb56a`, `#93c679`, `#6aa45c` | Trollö, Sylttoppen, Sandlådan, Kvackholmen |
| Sandlådan | `b` | 3, 2 | Pale sand `#ead7a0`, `#f3e4b6`, `#dcc68b` | Hemskär, Klurskär, Skvallerskär, Skrothögen |
| Skvallerskär | `k` | 4, 2 | Olive `#9fb07a`, `#b0c089`, `#8b9d69`, and heather | Sandlådan |
| Varärjag | `v` | 1, 3 | Deep green `#679f62`, `#78b06d`, `#578f57` | Trollö, Kvackholmen |
| Kvackholmen | `a` | 2, 3 | Bright green `#86b86c`, `#99c97b`, `#70a55f` | Varärjag, Hemskär, Skrothögen, Fyrskär |
| Skrothögen | `m` | 3, 3 | Dusty mauve `#a39096`, `#b3a1a4`, `#8f7d85` | Kvackholmen, Sandlådan |
| Fyrskär | `z` | 2, 4 | Warm grey `#b39d98`, `#c3aea6`, `#9f8985` | Kvackholmen |

The spelling in the game is Trollö. Trolö does not appear.

## The islands

### Glitterbyxan

**In the game.** The north edge. Amber, sand and granite on pale gold ground. Amber needs an iron pick (`NODE.barn`). No fixed object and no text. The only way in is the bridge from Sylttoppen.

**Theme (proposal).** Sunlight that sat down. Amber is the day's warmth, kept in the sand after the sky has moved on. It is not a shard of the lens, and it is not a skärv. The name is a sailors' joke for a pale gold shore: a pair of glittering trousers. The island is drawn like the others, a rough oval. The trousers are the name, not a shape in the pixels.

**Alternatives.** (1) Only the joke. The shape is the whole story, and amber is just amber. (2) Old pine resin from trees that are gone, a midden, no sunlight in it.

**Mood.** Bright, a little foolish, warm in the hand. The hopeful edge of the map.

**Mystery.** Why a stone in the sand is warm when the sky goes copper, and cold again at night. The proposal stops there. Nobody buried a relic.

**Signature.** A seam of amber in the open sand, not a mineable node. It glints during the copper hour the game already draws (`js/ritning.js`, `g.day` from about 0.5 to 0.72). The puzzle is in [quests.md](quests.md).

**Neighbours.** Only Sylttoppen, to the south. Berries below, glitter above. The heather on Sylttoppen does not climb this rock. The ground here is the pale one.

**After the light.** Dusk still comes. The copper hour is `g.day`, not the fog, so the seam still glints in the evening. An unbought Glitterbyxan sits under the thinner fog, like any other unbought island. Nothing here is an exception.

### Gruvliga skäret

**In the game.** Grey rock. Iron ore, coal and granite. West of Sylttoppen, north of Trollö. No fixed object and no text. The name holds both "gruva" (a mine) and "gruvlig" (dreadful).

**Theme (proposal).** The rock that fed the tower. People cut iron here and took it south. The dread is not a monster. It is the weight of the cut, and how quiet a quarry is when the hammers have stopped. Coal is the kitchen of that work. The iron is the beams.

**Alternatives.** (1) Only the dreadful reading. A place you do not linger, with no link to Fyrskär. (2) A coal shore first. The iron is incidental, and the story is fuel for forges and for the long dark, not for one tower.

**Mood.** Serious, cool, a little too quiet. Not sad in the way Varärjag is sad. You can hear your own boots.

**Mystery.** On the east face, toward the berries, one seam is paler than the rock around it, as if a length of iron was taken out and the scar never weathered even. The proposal is that this scar is the tower's iron. It does not say who carried it, and it does not put a tool with the old keeper's mark in the seam.

**Signature.** That pale seam, a rock you look at from the east. It is not the boulder on Varärjag, and it is not a secret chest.

**Neighbours.** Sylttoppen to the east, Trollö to the south. Ore above the sleeper. The berries next door are the old keeper's autumn, and this rock is deliberately not his.

**After the light.** The rock does not brighten into anything else. Fogkins stop coming, as they stop everywhere except Varärjag. The seam, once taken, stays taken. The quarry does not start work again by itself.

### Sylttoppen

**In the game, and canon.** North of Hemskär. Lingonberries, some granite, birch and reed. Heather is painted on the green, the same flowers as on Skvallerskär (`#b05c9c`, `#cb7cb4`). It was the old keeper's lingonberry spot. A forgotten jar of lingonberry jam sits on a flat stone. An old capercaillie waits by it, steps aside, and does not speak. One hit and that bird flies away and does not return. After a random 1 to 5 days on `g.dag`, six hostile capercaillies settle around the jar and come back the next day.

**Theme.** Already decided. Autumn, a jar, a bird that waited. This entry does not add a second relic.

**Mood.** Sweet and then sorry. The jam is the cozy part. The flock is the part that does not forgive. Both stay.

**Mystery.** Already the jar: he never came back for it. A small extra, and only a proposal: one ring of heather near the jar is too neat to be the random paint. It is where feet stopped scratching, not a garden he planted. PR #36's heather whisper says the wind cannot tell the flowers on this island and on Skvallerskär apart, and it does not say he planted them. This ring does not say it either.

**Signature.** The jar on the flat stone, and the old capercaillie. The six are the consequence, not a second signature.

**Neighbours.** Glitterbyxan north, Gruvliga skäret west, Klurskär east, Hemskär south. The home island is one bridge south. The glitter is one bridge north. The rune island is one bridge east. The jar does not point at any of them.

**After the light.** The light does not fetch the jar and does not send the flock away. The island does not forgive because the archipelago woke. Heather stays purple. The neat ring, if it is kept, stays a ring.

### Klurskär

**In the game.** East of Sylttoppen, north of Sandlådan. Granite, birch and lingonberries. Four rune stones around a locked chest. The shapes are not futhark: trekant, ring, fyrkant, kryss. The order is square, then triangle, then cross, then ring. The order is carved on the weathered sign on Skvallerskär, by someone unnamed. Wrong order: the runes go dark. Right order: the chest opens, 40 skärv and 6 amber. Goal 8 is this riddle. The menu wood in `js/pixelkonst.js` draws elder futhark as decoration. Those are not these four shapes.

**Theme (proposal).** A polite trick. "Klurig" means tricky, and the trick is fair: the answer is written on another island, a wrong press only goes dark, and the chest does not bite. The island is pleased with itself. It is not a trap and not a temple.

**Alternatives.** (1) A listening island. The stones hum, and the chest is the smaller part. (2) Leave it as a puzzle with no extra mood. The four stones are enough.

**Mood.** Light fingers, a small smile. You are meant to get it.

**Mystery.** The sign says someone carved the order. Who, is still open, and this proposal does not answer it. The old keeper is not the carver. The ring on Skvallerskär is not these four stones, and nobody knows who raised that ring. A fifth stone with no shape, outside the circle, is the proposal's small secret: someone started another and stopped. It is not part of the order, and it must not be a `runa`, or a stray press would spoil goal 8.

**Signature.** The four stones and the chest. The fifth stone is the extra, in [quests.md](quests.md).

**Neighbours.** Sylttoppen to the west, Sandlådan to the south. Berries on one side, the sandbox on the other. The carved board that solves the trick is not a neighbour. It is two bridges east, on Skvallerskär, past Sandlådan.

**After the light.** The chest stays open. The shapes do not gain a new meaning at dawn. The polite trick is finished when the chest is finished, and the light does not reset it.

### Nypö

**In the game, and canon.** The west edge. Only Trollö to the east. Granite, coal and a little pine. The crab cave: three small crabs and two bats, then four shell braziers, then the Old Crab. Buying the island brings three small crabs. More can wander the shore. The beam, the braziers, the theft, the loneliness and the choice are canon, in [world.md](world.md). The small crabs are not the Old Crab.

**Theme.** Already decided. A cave the light would not leave alone, and a shore of ordinary pinches. "Nypa" sits in the name. The proposal uses that only for the small crabs: this is where a pinch comes from. It does not rename the Old Crab's motive.

**Mood.** Dim at the mouth, ordinary on the stones outside. The sorrow is inside, and it arrives after the keeper has already chosen.

**Mystery.** Already the three clues. This entry adds nothing about why the lens was taken. A small shore secret, proposal only: three shells set in the rock above the cave mouth, one of them turned the wrong way. They are not the braziers, not the nest, and not a gate. They say the small ones left for softer sand. They do not say the Old Crab did.

**Signature.** The cave mouth, and the Old Crab inside it until the choice. After the choice the signature on the shore is the small crabs. The Old Crab is not a shore crab.

**Neighbours.** Only Trollö. The sleeper is the next island east. Sandlådan, where the proposal says the young crabs practice, is not a neighbour. The walk is Trollö, Hemskär, then the pale sand. The game already spawns shore crabs on Nypö and on Sandlådan only (`js/simulering.js`, islands `b` and `d`).

**After the light.** The cave stays a cave. The Old Crab is not put back in it. Shore crabs still wander. If the crab was spared, it is not here. It is at the foot of the tower on Fyrskär, and only after the light. The shells above the mouth do not start to burn.

### Trollö

**In the game.** West of Hemskär. Troll-pines, a few pines, chanterelles, spiders by day and by night, more after dark. The troll sleeps on its front. Moss, lichen and a small pine grow on it. The sign says "Väck inte stenen." / "Do not wake the stone." Two hits and it fights, and if it loses it turns to stone for real, with a chest under it. Fifty chanterelles and it wakes as a friend. Nothing in the game, and nothing in the canon, says where it came from.

**Theme.** The sleeper. The sign calls it a stone, and the stone has a nose. That is the whole theme this proposal will lock. The origin stays open, as in [open-questions.md](open-questions.md) section 4.

**Colour that is not a decision.** If a sentence is wanted later, the safe one is already written there: it lay down long ago, and the pines grew over it. No journey and no name. This atlas does not choose that sentence.

**Mood.** Soft and heavy. Daytime is a joke about a nose. Nighttime is a snore, and spiders. Both are already in the game.

**Mystery.** Why it sleeps, left untold. The proposal's small secret is on the back of the warning sign, and it is only scratches and a few coins. It is not an origin.

**Signature.** The troll itself, pine and all. The friend with the branch, or the real stone, is what the keeper makes of it. The atlas does not prefer one ending.

**Neighbours.** Nypö west, Gruvliga skäret north, Hemskär east, Varärjag south. Pinches, ore, home, and the thick fog. The troll is the hinge of the west. It does not explain any of them.

**After the light.** Spiders still come. They are not fogkins, and the day counter still makes them a little harder (`svar()` in `js/simulering.js`). Fogkins stop, as they stop everywhere except Varärjag. The troll does not wake because the tower is lit. A friend stays a friend. A stone stays a stone.

### Hemskär

**In the game, and canon.** The centre. Where a new game puts the keeper, after the longship. Birch, granite, lingonberries, a little reed. The cottage, the well, the gravel path, the jetty the ship used, the keeper's sign. The sign is only the welcome and the theft. The cottage was the old keeper's. The new keeper sleeps there. The chief is not in the house.

**Theme.** Home, after a long ship. The melancholy is the empty post. The hope is that the bed is still a bed.

**Mood.** Warm wood, a path you know by the second morning, fog at the edges until you buy it back.

**Mystery.** The well has no line in the game. The proposal gives it one small thing, and not a relic: a lashing on the bucket that matches a lashing on a wreck on Skrothögen. It is a mended bucket. It is not his mark, and it is not a letter. The sign stays as William left it.

**Signature.** The cottage with the dragon heads, and the sign. The well is the quiet extra.

**Neighbours.** Trollö, Sylttoppen, Sandlådan, Kvackholmen. Home touches the sleeper, the berries, the sand and the ducks. It does not touch the tower. Kvackholmen is between Hemskär and Fyrskär. It does not touch Nypö, Varärjag, the mine or the glitter. Those are one island further.

**After the light.** The cottage stays the place you sleep. The ship does not come back. The sign does not gain a new sentence. Fogkins no longer come. The first-evening warning has already been said.

### Sandlådan

**In the game.** East of Hemskär. Pale sand, a little reed and granite. Buying it brings two small crabs. The name means the sandbox.

**Theme (proposal).** A nursery beach. Young crabs from Nypö's shore, not from the Old Crab, practice pinching in sand that gives. A wooden box lies tipped in the sand. Nobody claims it. The spirals in the morning are their feet, if they were left alone.

**Alternatives.** (1) Glass sand. The beach is where the tower's glass begins, and the crabs are only crabs. (2) The name is a joke and nothing else. Sand, reed, two crabs, no nursery and no box.

**Mood.** Warm, barefoot, a little silly. The cozy island. The pinch is a joke until it is not, and even then the crabs are the small ones, four health, a few coins.

**Mystery.** Who tipped the box. The proposal's answer is that nobody remembers, and the crabs moved in because the lid made a shade. Not a child ghost, and not a message.

**Signature.** The tipped box, and the small red crabs against the pale sand.

**Neighbours.** Hemskär west, Klurskär north, Skvallerskär east, Skrothögen south. Home, the trick, the gossip, the wrecks. The nursery sits between the riddle and the whispers, which is why a shell in a hollow stone (the puzzle, not a new whisper) can point at this sand without the wind telling a new story.

**After the light.** The crabs do not become brave, and they do not leave. The sand is simply easier to see. The spirals, if the puzzle is kept, still depend on a day when the crabs were not hit. The light does not draw them.

### Skvallerskär

**In the game.** The east edge. Only Sandlådan to the west. North, south and east are sea. Amber, iron ore and birch. Heather, the same paint as Sylttoppen. No coal. The weathered sign, "Läs" / "Read", holds the rune order for Klurskär. Someone carved it. Who, is open.

**Covered by PR #36.** A ring of hollow stones. The wind whistles through them and carries gossip from the other islands. Only the wind speaks. The fog does not, by day or by night. Nobody knows who raised the stones. One whisper, once, for the branch of the crab choice the keeper chose. The other lines, and standing in the ring to hear one per `g.dag`, are still proposals in that PR. This atlas does not add a raiser, a fog line, or a second list of whispers.

**Theme.** Gossip that arrives across open water. The island talks about everywhere else.

**Mood.** Windy, nosy, and a little lonely underneath, because the stones do not talk about themselves.

**Mystery.** Who raised the stones. Decided: nobody knows. Do not solve it here.

**Signature.** The ring, once it is drawn, and the weathered sign, which is already drawn. They are not the same object. The sign stays west of the ring. A shell wedged in one stone is a puzzle in [quests.md](quests.md), not a new voice.

**Neighbours.** Only Sandlådan. Everything else arrives as sound, over the sea, which is the point of the place. The heather matches Sylttoppen and does not mean one person planted both.

**After the light.** The wind does not retire. PR #36's proposal is that the islands sound brighter and that Varärjag still answers low, and that this is not a change to the win text. There is still no fog voice. An unbought Skvallerskär takes the thinner fog, like the others. The ring does not go quiet to celebrate.

### Varärjag

**In the game, and canon.** South of Trollö, west of Kvackholmen. Pines, lingonberries, granite. The fog lies thickest here, including after you own it. The name is "var är jag?". The old keeper sits against his own rock, lantern unlit, visible as soon as the island can be walked. A different boulder, three times an ordinary granite's health, hides his chest: 25 skärv, 3 amber, and a logbook page. A thin veil stays after the light and never lifts. Fogkins come here more than anywhere, before the light and after it. After the light they come only here. His lantern is never lit. No quest lifts the veil.

**Theme.** Already decided. The place a person asks where they are, and the fog answers by staying.

**Mood.** Quiet, thick, kind in the drawing and dangerous at night. The melancholy of the atlas lives here. The hope is that he can still be seen.

**Mystery.** Already answered as far as William answered it: the fog is thickest, the question became the name, and he never found the way home. The proposal does not add a second answer. A wet scratch beside his rock, readable at night, is a bird's foot in the damp. It is not writing. It is not his voice. It does not point the veil at an ending.

**Signature.** The seated keeper, and the veil. The chest is his belongings, not a second grave.

**Neighbours.** Trollö north, Kvackholmen east. The sleeper above, the ducks toward the tower. Fyrskär is not a neighbour. The light has to cross Kvackholmen, and even then it does not quite arrive.

**After the light.** The veil stays. The lantern stays dark. Fogkins still come at night. The first-step thought has already played, or plays the first time the feet arrive. The win text is not given a new sentence. The scratch, if it is kept, still needs the night, because this is the night the light did not cancel.

### Kvackholmen

**In the game.** South of Hemskär, north of Fyrskär, between them. Reeds, birch, a little lingon. Five ducks, two plumages, green head and brown. They sit in the reeds, quack when you come close, flee to the water, and swim back when you leave (`js/djur.js`). They are not saved. They have no lines. They are afraid of the keeper's feet. The code does not make them afraid of fog.

**Theme (proposal).** Ducks that do not fear the fog. They fear you, which is why they run, and they do not fear the dark, which is why a foggy night does not empty the reeds. They are not messengers and they do not speak. They have been here longer than the cottage, in the sense that nobody invited them.

**Alternatives.** (1) A thatch island. The reeds are the story, and the ducks are neighbours with no opinion about fog. (2) A ford. The shallow water between home and the tower, and the ducks are just what lives on a ford. The game has no shallow mechanic, so this would be colour only.

**Mood.** Busy, comic, then quiet when you stand still and they swim back. The cozy one south of home.

**Mystery.** They always come back to the same reeds. A sixth shape among them does not. It is a stone duck, and it is a puzzle, not a sixth animal. It does not hatch.

**Signature.** The five ducks in the reeds.

**Neighbours.** Hemskär north, Fyrskär south, Varärjag west, Skrothögen east. The only road from home to the tower passes this quacking. The thick fog is one bridge west. The wrecks are one bridge east.

**After the light.** They still flee you. Courage about fog was never courage about boots. The water between here and Fyrskär is where the beam crosses, and they do not look up to perform it. No toast is added for them when the tower is lit.

### Skrothögen

**In the game.** Mauve-grey ground. Iron ore, coal and granite. Kvackholmen is to the west, Sandlådan to the north. South and east are sea. No fixed object and no text. The name means the scrap heap.

**Theme (proposal).** Wrecks from the dark years. After the lens was taken, boats could not see the next skerry. Some of them ended here. The ribs have no names on them. The crews are not given names. This is not the old keeper's boat: he was lost on foot, on Varärjag, while the light still worked. This is not the lost sailor who was rejected as the thief. The wood is still good in a fire. That is the hopeful half.

**Alternatives.** (1) A smith's heap. Broken tools and spilled pig iron, no boats. (2) Leave the island as a second quarry beside Gruvliga skäret, with no story of its own.

**Mood.** Salt, iron, and a bell you can still ring. Melancholy without a ghost.

**Mystery.** Which rib still has a dry locker. Not who sailed. The bells are different sizes, so the ear can do the work.

**Signature.** Three ribs and three bells. In the game today there are none of them. They would be new drawings.

**Neighbours.** The ducks to the west, the nursery sand to the north. Gossip is one island further north-east, through Sandlådan. A lashing on one rib matches the bucket on Hemskär. That is a shared mend, not a shared owner.

**After the light.** The wrecks do not float off to celebrate. They stay scrap. Fogkins stop. The bells, if they are kept, still ring. The dark years are over and the ribs are only ribs, which is the comfort.

### Fyrskär

**In the game, and canon.** The south edge. Only Kvackholmen to the north. Granite, a little amber, a little reed. The Great Lighthouse. Dark: the lamp is dark and the base is cracked. The repair is the lens, glass, pig iron and rope. Lit: the beam is back. If the crab was spared, it sits at the foot of the tower once the light is lit, and it looks up. If it was slain, no crab sits there. The win text stays as it is.

**Theme.** Already decided. The light that pushes the sea's breath back, and the crack where it failed.

**Mood.** Before the repair, a tall dark thing. After it, the hopeful end of the game, with one quiet animal if you were kind, and with Varärjag still wearing its veil somewhere to the north-west.

**Mystery.** Already the theft. This entry does not put another riddle on the base. Goal 10 is the repair. The spared crab is a picture, not a puzzle.

**Signature.** The tower. After the light, on the spare branch only, the Old Crab at its foot.

**Neighbours.** Only Kvackholmen. Home is two bridges north. The cave is the far west. The veil is west of the ducks, not in sight as a new sentence. The amber here is the same mineral as on Glitterbyxan, in a smaller amount. The proposal does not say the tower was built of that amber.

**After the light.** This is the light. Fogkins stop everywhere except Varärjag. Unbought islands wear the thinner fog. The crab, if spared, is the visible reminder, and it does not follow. No epilogue line is added. The atlas does not ask the tower to mention the veil.

## What this file is asking

The decisions, with options, are in [open-questions.md](open-questions.md), section 15. The short list:

- Themes for Glitterbyxan, Gruvliga skäret, Kvackholmen, Sandlådan and Skrothögen. Each has alternatives above.
- Klurskär as a polite trick, or one of its alternatives.
- Trollö's origin stays untouched. Section 4 already holds it.
- Whether young shore crabs drift from Nypö to Sandlådan without being the Old Crab's young.
- Whether amber may be kept sunlight, provided it is not the lens.
- Whether the wrecks are the dark years, and unnamed.
- The builders of the tower stay unnamed even if Gruvliga's iron is accepted.
- Skvallerskär stays the PR #36 telling. This file does not expand it.
