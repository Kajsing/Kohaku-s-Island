# Kohaku’s Island

**Ræveøen 0.9 · Mens Kohaku sover** (*While Kohaku Sleeps*)

Kohaku is a fox spirit who shares a tiny island with Kani the crab and Sumi the octopus. When she falls asleep, her friends try to keep quiet. Then they get their claws and arms on a paintbrush, a mountain and the moon.

[![Kani and Sumi dancing in the moonlight while Kohaku sleeps](docs/preview.jpg)](outputs/Raeveoen-09/Mens-Kohaku-sover.webp)

The island has 90 stories and 20 interludes. The tide changes, friends develop habits and yesterday’s discoveries turn up again on the beach. The animation works offline. The interface and story titles are in Danish.

## Visit the island

- [Download the standalone HTML](https://raw.githubusercontent.com/Kajsing/Kohaku-s-Island/Main/outputs/Raeveoen-09/Raeveoen.html) and open the saved file in a browser.
- [Download the Windows x64 screensaver](https://raw.githubusercontent.com/Kajsing/Kohaku-s-Island/Main/outputs/Raeveoen-09/Raeveoen-Windows.zip). Extract the entire folder and keep its files together. The unsigned Windows host uses WebView2. See the [Windows instructions](work/windows09/Windows.txt).
- [Watch the animated postcard](outputs/Raeveoen-09/Mens-Kohaku-sover.webp) or [view the panoramic artwork](outputs/Raeveoen-09/Raeveoen-panorama.png).

In the browser, press **N** to start the new stories, **K** for Kani’s scrapbook, **T** for the new interludes, **G** for the gallery and **H** for help. The browser and the Windows screensaver keep separate local memories. Before moving the browser file, use **H → Tag øen med til en anden browser → Gem en kopi** to export a copy.

## Build from source

From the repository root, with Node.js 22 or 24, run

```sh
node work/build.cjs ../outputs/Raeveoen-09/Raeveoen.html
node work/test/next09/calendar.cjs
```

The builder resolves its output path from `work/`. It bundles the scripts, artwork and audio into one HTML file using only Node’s built-in modules.

The [source](work/src), [assets](work/assets), [Windows build notes](work/windows09/BUILD.md) and [development history](work/README.md) are included. Additional rendering, browser and packaging tests use `@napi-rs/canvas`, `playwright-core` and `jszip` respectively. The browser tests target locally installed Chrome or Edge on Windows.

## Review archive

Open [Dommerpanelet.html](outputs/Raeveoen-09/Dommerpanelet.html) locally to compare both versions side by side. Choose **Før og nu** for a comparison or **Dette kapitel** to read the seven judges’ comments on the current scene. The player runs offline without the separate MP4 files.

The same seven AI judges reviewed 121 chapters twice using timed image sheets from normal-speed playback. The [0.9 review log](work/live09/STATUS.md) covers the 96 revised chapters, interruptions, timing and all 1,694 ratings. Requests for changes dropped from 262 to 111 on the second viewing.

The repository includes the scripts, story schedules and saved reviews. Full-length films, frame sheets, local browser profiles and build caches stay on the production machine. Some production and review tools require those files.
