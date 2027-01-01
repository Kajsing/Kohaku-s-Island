# Kohaku’s Island 1.0 · The Fourth Cup

Kohaku is a grown-up kitsune with three tails and a weakness for grand magic tricks. Her neighbor Kani is a tiny crab with an enormous appetite. In *The Fourth Cup*, Kohaku, Kani and Sumi the octopus have a picnic to prepare. They need enough room for one more guest.

## Build the HTML file

Open a terminal in `source\island`, the folder containing this guide in the extracted ZIP. You’ll need Node.js, for example version 22 or 24. Both scripts use only built-in modules.

~~~powershell
node extract.cjs
node build.cjs Kohakus-Island.html
~~~

1. `extract.cjs` reads six PNGs and two MP3s from `../../Kohakus-Island.html` without running any code in the file. It puts them in `assets` and leaves any existing files alone. You can also pass the path to another original HTML file as an argument.
2. `build.cjs` bundles the code and media into `Kohakus-Island.html` here in `island`. The original in the top-level folder stays intact. After editing the code or media, you only need to run this second script again.

Open the new file directly in a browser. It works without a server. To try it as a Windows screensaver, copy it into a separate folder along with `Kohakus-Island.scr` and both DLL files from the top-level folder. See the [Windows build guide](../BUILD.md) to build and test the host.

## Find your way around the code

| File in `src` | What it does |
|---|---|
| `head.js`, `kohaku.js` | Kohaku’s expressions, hair, ears, hands, movement, clothes and three tails |
| `crab.js`, `fox.js`, `gull.js` | Kani, Kohaku in fox form and the gull in flying goggles |
| `sumi.js` | Sumi’s expressions, body and eight moving arms |
| `props.js` | Rice balls, teacups, lanterns and other props |
| `sea.js`, `panosea.js` | Waves, fish, light, wind and weather in both picture formats |
| `stories.js` | The original 15 stories and shared movement and timing functions |
| `walk.js` | Character placement and walks between stories |
| `beach.js`, `grove.js`, `evening.js` | Stories 16–22, 23–29 and 30–35, respectively |
| `daily.js` | Stories 36–39, with a sandcastle, an expedition, tail brushing and an evening by the sea |
| `post.js`, `tidemarks.js` | Stories 40–45, the three finds in Beach Mail and what happens when you click them |
| `arrival.js` | Stories 46–50, where Sumi makes friends on the beach |
| `playmates.js` | Stories 51–55, with coconuts, a measuring stick, borrowed tails, a water fight and jump ropes |
| `trio.js` | Stories 56–60, with wind, rain, moonlight and a picture of the three friends |
| `visitors.js` | Sumi on walks, brief visits, nighttime guests and interludes 7–10 |
| `ebb.js` | Stories 61–65, from a stranded paper boat to moving day at the cave |
| `pools.js` | Stories 66–70, with a reflection, a pearl, flowers, a pinwheel and a pufferfish |
| `diving.js` | Stories 71–75, from diving in a bubble to the last stone |
| `interludes.js` | Five quiet moments at the reef, interludes 11–15 |
| `sleep.js` | Stories 76–80, with a sleeping Kohaku, a borrowed bow and two mountaineers |
| `midnight.js` | Stories 81–85, from the crab race to the fallen moon |
| `dawn.js` | Stories 86–90, with a cleanup, breakfast and a suspicious portrait |
| `invitation.js`, `fourthcup.js` | Stories 91–95 and 96–100, from meeting the viewer to sharing a picnic |
| `seasons.js`, `year.js` | Seasonal paintings, calendar events, rare sights and settings |
| `together.js` | Interludes 21–25, including return greetings |
| `rituals.js` | Interludes 16–20, with two return visits, ten little habits for each friend and a visit to Kani’s house |
| `coconut.js` | Kani’s house with a door, window, spot for the crown and small additions over five days |
| `reef.js` | The shoreline, tide pools, stepping stones, Sumi’s cave, her collection and the seats outside |
| `stationery.js` | Seven illustrated postcards with stamps and greetings from Kani |
| `album.js` | Sumi’s two albums and Kani’s scrapbook, each with fifteen memories and short notes under the pictures |
| `island.js` | Time, tides, rare visits, friendship, the reef, the house, traditions and local storage |
| `keepsakes.js`, `climate.js` | Traces of past stories, growth, weather and wildlife at sea and in the sky |
| `moments.js` | The first six Island Life interludes |
| `secrets.js` | Click reactions in five areas of the scene |
| `end-stories.js` | Exposes the `reel` and `moments` lists and the `playAct` drawing function |
| `sound.js` | Sound effects timed to the stories |
| `view.html`, `view.js` | Playback, framing, lighting, gallery, memory book, file transfers and photos |

`build.cjs` sets the file order. The files from `stories.js` through `end-stories.js` share a function scope, so the builder checks the syntax of the combined program. Canvas 2D redraws the characters every frame. The ZIP includes the background prompts in `Image-prompts.md`. The waves and short sound effects were created with Sound and timed to the scenes. The player starts muted.

## Playback and time

A new island in the browser starts with story 91, *Someone’s Watching*. On your next visit, playback resumes in numerical order after the last story you finished. Press `G` to open the gallery and choose *New · 91–100* or *All · 100*. Keys `1` through `9` take you straight to the first nine stories. `N` goes to story 91 and turns off Island Life. `L` switches between story order and Island Life.

| Content | Running time without walks |
|---|---|
| All 100 stories | 41 min 45 sec |
| The 10 picnic stories alone | 5 min 10 sec |
| All 25 interludes, once each | 7 min 21 sec |
| Five quiet moments with the friends | 1 min 45 sec |
| The five little traditions alone | 1 min 40 sec |

Island Life shuffles stories in groups of 100. It takes the light, tide and Sumi’s friendship with the others into account. The first interlude follows the first story. By default there’s another interlude after two or three stories. Choose *More pauses* for an interlude after each story, or *More stories* for one after every five. During automatic playback, the characters have time to walk to the next story. Sumi can walk along, dive or surface at the water’s edge. The arrow keys and gallery take you straight to the story you choose.

Press `D` to cycle through changing light, day, sunset and night. In changing light a day lasts three minutes. A few stories have their own lighting. The tide follows a 214-second cycle of active playback. Every five hours of playback brings a special visitor for 30 seconds. Playback pauses while the tab is hidden or the gallery or memory book is open.

The palm tree, postcards, friendships, seats at the reef, house and traditions follow the computer’s clock. The palm is fully grown after three days, even if you close the island in the meantime.

## The fourth guest

Press `H` for the number of picnic stories you’ve finished. The `picnic` field holds ten bits, one for each story from 91 to 100. Press `Y` for the next of five quiet moments. The first, *A Place for You*, changes as the island turns 3, 7, 30 and 100 days old. These milestones follow the original creation date even after upgrading from an earlier version. The island also remembers your last visit in `lastVisit` and welcomes you back after three days away.

Press `S` to choose character size, season, Island Life pace and energy saver. The local calendar uses spring in March through May, summer in June through August, autumn in September through November and winter from December to February. You can manually select any season. Calendar celebrations still follow local dates. Settings stay on the device and do not travel with a saved island.

## Kani’s Scrapbook

Press `K` or click the coconut house while a story is playing. When a story from 76 to 90 ends, `IslandLife.complete` records its number in `nightbook`. Bit 0 represents story 76 and bit 14 represents story 90. When the first of these fifteen stories finishes, `nestAt` records the time in milliseconds since January 1, 1970 UTC. Until then its value is `null`. Kani can show off his house in story 83 and *A Light in the Window* even before he moves in.

| Time since the first memory | What’s new? |
|---|---|
| Right away | A house in a coconut |
| 24 hours | A furnished living room |
| 48 hours | Curtains at the window |
| 72 hours | A mailbox by the door |
| 120 hours | A lantern |

### Little traditions

Press `T` on the island or choose *Little traditions* under *Friends* in the book. Each press plays one interlude. When it ends, the island sets a bit in `rituals`. The first bit represents *Doing the Wave* and the second represents *Three Prints in the Sand*. The first time each one finishes, the island also saves a date in `waveAt` or `imprintAt`, respectively. Both interludes change when you come back at least two days later. Interludes never count as completed stories.

In *Just Five Minutes* and *Just Like You*, each of the three friends has ten different habits. On return visits, the choice depends on playback time and how many days have passed since Kani moved in. In *A Light in the Window* you can see Kani inside his house. The next press of `T` starts again with *Doing the Wave*.

## The Reef

Press `R` on the island or click the cave on the right when the tide is low enough to reveal it. Under *Friends*, you can switch between *The Reef*, *Kani’s Scrapbook* and *Friends*. Finish a story from 61 to 75 to get Sumi’s picture from the trip. Look for the shell from story 62, the letter from 63 and the pinwheel from 69 by the cave when you return.

`IslandLife.complete` records each of the fifteen memories in a single bit of the integer `reef`. Bit 0 represents story 61 and bit 14 represents story 75. `shoreAt` is `null` until the first of these stories ends. It then records the current time in milliseconds since January 1, 1970 UTC. Watching again leaves the date unchanged. There’s one seat to begin with, two after 24 hours and three after 72 hours, counting from the first memory. One memory is enough for all three seats.

Press `J` or choose *At the reef* in the book to visit the friends between stories. Each press plays the next of five interludes. They last 17 seconds each and don’t count as completed stories.

## Sumi’s Scrapbook

Press `V` to open Sumi’s friendship memories. When a story from 46 to 60 ends, `IslandLife.complete` records its number. `friends` is an integer from 0 to 32767. Bit 0 represents story 46 and bit 14 represents story 60. `met` records when the first of these stories ended, in milliseconds since January 1, 1970 UTC. Until then its value is `null`. Each story counts only once.

| Friendship stage | Different memories | Time since the first memory |
|---|---|---|
| A Wave from the Water | 0 | – |
| Visiting Kani | At least 1 | Right away |
| Three on the Beach | At least 4 | At least 24 hours |
| This Is Where I Belong | At least 9 | At least 48 hours |

The island picks the highest stage that meets both requirements. The stage affects Sumi’s visits and greetings on the beach. Choosing the glowing jellyfish or the star fox at the bottom of the book turns the light to night. *Northern lights* and *Shooting stars* under *Beach* restore automatic lighting.

All three albums use pictures drawn from the animated scenes. *Save picture* downloads the selected memory as a 1600 × 1060 PNG. The empty spaces lead you to the stories you’re missing.

## Character size, aspect ratio and photos

Characters start at 30% of their original size. Use `−` and `+` or the browser slider to choose from 20% to 100% in steps of five percentage points. `0` restores 30%. The browser remembers this setting locally and uses it for your photos. The gallery and three albums use their own sizes. Windows has its own character size control in the screensaver settings.

Characters move in a 1920 × 1080 coordinate system. Props and shadows scale with them. When a character throws something over the water, the starting point follows the hand while the target stays fixed in the landscape.

| View | Backgrounds in `assets` | Maximum browser canvas | Maximum screensaver canvas |
|---|---|---|---|
| 16∶9 | 1672 × 941 | 2560 × 1440 | 2560 × 1440 |
| Panorama at 32∶9 | 2172 × 724 | 5120 × 1440 | 3840 × 1080 |

The player uses the panorama when the window is more than 2.05 times as wide as it is tall. It adjusts the framing to the window up to an aspect ratio of 3.69. The table shows limits for two specific aspect ratios. Window size and display scaling determine the actual pixel count. The screensaver and browser canvases wider than 3100 pixels target 30 frames per second. Energy saver targets 20 frames per second with maximum widths of 1280 pixels in the ordinary view and 2304 in the panorama. Actual speed depends on the computer.

Press `P` to save the current canvas as a PNG without the controls. Press `H` and choose *Postcards*, then *Save postcard* for a 1600 × 1050 card with a message and stamp. The first card arrives when story 42 or 43 ends. The next six arrive at 24-hour intervals.

## Draw a single scene

Add `#saver` to the file’s address to play Island Life in the browser without sound or controls. This view still uses the browser’s island. Use `#studio` for a still scene without local storage. Reload the page after changing the address fragment.

Once `window.islandReady` is `true` in `#studio`, enter this command in the browser’s developer console to draw an underwater scene from *The Bubble Expedition*.

~~~js
illustrate(70, 17.97, 92.7, 1, 0, 0.3)
~~~

The first argument is the zero-based scene index, so 70 means story 71. The next two values are seconds into the scene and seconds on the ocean clock. The fourth argument selects the lighting. Use 0 to follow the clock, 1 for day, 2 for sunset or 3 for night. The last two arguments are the variation and the character scale as a fraction. Their defaults are 0 and 0.30. `reel` and `moments` give the name, index and duration of each scene.

## Save and move the island

The browser uses `raeveoen.island.10` in `localStorage`. If it can’t find a valid island there, it tries `raeveoen.island.09`, `raeveoen.island.08`, `raeveoen.island.07`, `raeveoen.island.06` and `raeveoen.island.05` in that order in the same storage. It leaves the older records untouched. The browser tracks opened postcards separately in `raeveoen.opened.10` and preferences in `raeveoen.settings.10`. Version 0.9 and earlier records can come from the Danish edition. Access depends on the file’s location and browser profile.

Before changing files or browsers, press `H` in the current copy and open *Take your island with you*. *Save a copy* downloads a JSON file with your memories. *Open a copy* reads and checks the file. The copy replaces your current island only when you choose *Use this island*. Other tabs with the old island must reload before they can save again. If local storage is blocked, you can still download a copy before closing the page.

If the clock has moved back, the island’s creation date, a postcard, a memory or a tradition may be more than a day in the future. When reopening a locally saved island, the player resets the affected time to the present and keeps your finds and playback time. When importing a JSON file, it rejects dates more than a day in the future.

The Windows host saves its own island in a local file containing 23 numbers. It reads the current state from each window and combines the finds. See [BUILD.md](../BUILD.md) for the file format and tests.
