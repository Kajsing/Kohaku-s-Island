# Kohaku’s Island

**0.9 · While Kohaku Sleeps**　·　An offline animated island and Windows screensaver

Kohaku is a fox spirit who shares a tiny island with Kani the crab and Sumi the octopus. When she falls asleep, her friends try to keep quiet. Then they get their claws and arms on a paintbrush, a mountain and the moon.

[![Kani and Sumi dancing in the moonlight while Kohaku sleeps](docs/preview.jpg)](outputs/Raeveoen-09/Mens-Kohaku-sover.webp)

There are 90 stories and 20 interludes. The tide changes, friends develop habits and yesterday’s discoveries turn up again on the beach. The island runs offline, remembers your visits on your device and needs no account.

## Visit the island

- **Browser** · [Save the standalone HTML](https://raw.githubusercontent.com/Kajsing/Kohaku-s-Island/Main/outputs/Kohakus-Island/Kohakus-Island.html) and open the saved file in Chrome or Edge. If you see the source code, save the link as `Kohakus-Island.html`. The pictures and sound are inside the file.
- **Windows x64** · [Download the screensaver ZIP](https://raw.githubusercontent.com/Kajsing/Kohaku-s-Island/Main/outputs/Kohakus-Island/Kohakus-Island-Windows.zip). Extract the whole folder and double-click `Kohakus-Island.scr` to try it. Move the mouse or press a key to stop. The unsigned Windows program uses WebView2 and .NET Framework 4.8. See the [Windows instructions](work/windows09/Windows.txt).
- [Watch the animated postcard](outputs/Raeveoen-09/Mens-Kohaku-sover.webp) or [view the panoramic artwork](outputs/Raeveoen-09/Raeveoen-panorama.png).

### Your first visit

Open the HTML and let the first story finish. Press **K** to see what Kani saved while Kohaku was asleep. Come back tomorrow and look through the window of his coconut.

Move the pointer or tap the island to reveal the controls. Try the cherry tree or the shallows. For a postcard from Kani, play story **42** to the end and open **H → Postcards**.

| Browser shortcut | What happens |
|---|---|
| **G** · **N** | Browse all 90 stories or start *While Kohaku Sleeps* at story 76 |
| **Space** · **←** · **→** | Pause, resume or change stories |
| **L** | Switch between playing in order and *Island Life*, which shuffles stories and adds quiet moments |
| **D** · **M** · **F** | Change the lighting, toggle sound or enter full screen |
| **−** · **+** · **0** | Change character size or reset it to 30% |
| **H** | Open *Island Memories* and the quick guide |
| **V** · **R** · **K** | Open Sumi’s Scrapbook, The Reef or Kani’s Scrapbook |
| **J** · **T** | Visit the reef or play one of five little traditions |
| **P** | Save a picture of the island without the controls |

The [visitor’s guide](work/windows09/start.txt) has more things to try.

### Bring your island with you

Your browser and the Windows screensaver keep separate islands. In the browser, a new file location or browser profile can start a fresh island. Save a copy before switching.

1. In your current HTML, press **H → Take your island with you → Save a copy**. In the [original Danish edition](outputs/Raeveoen-09/Raeveoen.html), use **H → Tag øen med til en anden browser → Gem en kopi**.
2. Open the English HTML. Press **H → Take your island with you → Open a copy** and choose the JSON file.
3. Check the day and story count. **Use this island** replaces the island in that browser. Save a copy of it first if you want to keep both.

The Windows screensaver still uses the original Windows save location. Keep the two editions in separate folders so each program can find its own HTML.

## Build from source

From the repository root, with Node.js 22 or 24, run

```sh
node work/build.cjs ../outputs/Kohakus-Island/Kohakus-Island.html
node work/test/next09/calendar.cjs
```

The builder resolves its output path from `work/`. It bundles the scripts, artwork and audio into one HTML file using only Node’s built-in modules.

See the [source](work/src), [assets](work/assets), [Windows build notes](work/windows09/BUILD.md) and [test instructions](work/README.md). If you already have the repository, both English downloads are in [outputs/Kohakus-Island](outputs/Kohakus-Island).

## Review archive

The [English viewing guide](docs/screenings.md) matches the English titles to the 121 chapters in the original Danish screenings. Open [Dommerpanelet.html](outputs/Raeveoen-09/Dommerpanelet.html) locally to compare the two cuts. The player retains the original reviews in Danish and runs offline without the separate MP4 files.

The same seven AI judges reviewed 121 chapters twice using timed image sheets from normal-speed playback. The [0.9 review log](work/live09/STATUS.md) covers the 96 revised chapters, interruptions, timing and all 1,694 ratings. Requests for changes dropped from 262 to 111 on the second viewing.

The repository includes the scripts, story schedules and saved reviews. Full-length films, frame sheets, local browser profiles and build caches stay on the production machine. Some production and review tools require those files.
