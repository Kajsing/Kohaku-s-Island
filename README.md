# Kohaku’s Island

**1.0 · The Fourth Cup**　·　An animated island for your browser and a screensaver for Windows

Kohaku, a fox spirit, is setting out a picnic with Kani the crab and Sumi the octopus. Kani has appointed himself head baker. Sumi is borrowing stars from the sea. There are three friends on the beach, so who’s the fourth cup for?

[![The three friends have saved a seat for you on the beach](docs/images/morning-wide.jpg)](https://kajsing.github.io/Kohaku-s-Island/)

[Visit the island](https://kajsing.github.io/Kohaku-s-Island/play.html)　·　[Watch the 30-second trailer](https://kajsing.github.io/Kohaku-s-Island/trailer.mp4)　·　[Download 1.0](https://github.com/Kajsing/Kohaku-s-Island/releases/tag/v1.0.0)

## Stay a while

There are 100 stories and 25 interludes. A boot sprouts, a coconut gets a mailbox and your friends find new ways to welcome you back. The island changes with the seasons and remembers visits on your device. You can run it offline. No account is needed.

- **Browser** · [Download the standalone HTML](https://github.com/Kajsing/Kohaku-s-Island/releases/download/v1.0.0/Kohakus-Island.html). Open the saved file in Chrome or Edge. The artwork, animation and optional sounds are all inside.
- **Windows x64** · [Download the screensaver ZIP](https://github.com/Kajsing/Kohaku-s-Island/releases/download/v1.0.0/Kohakus-Island-Windows.zip). Extract the entire folder and double-click `Kohakus-Island.scr` to try it. Move the mouse or press a key to stop. Right-click and choose **Configure** to try the settings on a temporary island. This unsigned Windows program uses WebView2 and .NET Framework 4.8. See the [Windows instructions](work/windows10/Windows.txt).

### Your first visit

A fresh island opens at story 91. Stay through story 100 to see the picnic, then the island starts again at story 1. Move the pointer or tap to reveal the controls. Click the tree, the sky or the shallows. Visit again after a few days and look for the greeting.

| Browser shortcut | What happens |
|---|---|
| **G** · **N** | Browse the 100 stories or start *The Fourth Cup* at story 91 |
| **Space** · **←** · **→** | Pause, resume or change stories |
| **L** | Switch between playing in order and *Island Life*, which shuffles stories and adds quiet moments |
| **S** | Set the season, character size, pace of *Island Life* and energy saver |
| **D** · **M** · **F** | Change the lighting, toggle sound or enter full screen |
| **−** · **+** · **0** | Change character size or reset it to 30% |
| **H** | Open *Island Memories*, the picnic record and the quick guide |
| **V** · **R** · **K** | Open Sumi’s Scrapbook, The Reef or Kani’s Scrapbook |
| **J** · **T** · **Y** | Visit the reef, watch a tradition or spend a quiet moment together |
| **P** | Save a picture of the island without the controls |

The [visitor’s guide](work/windows10/start.txt) has more things to try. Automatic seasons follow the device’s calendar, with winter starting in December. You can pick any season yourself.

### Bring your island with you

The online island, a downloaded file and the Windows screensaver can each have their own memories. Browsers can also start a fresh island when you change the file path or profile. Save a copy before switching.

1. In your current HTML, press **H → Take your island with you → Save a copy**. In the [original Danish edition](outputs/Raeveoen-09/Raeveoen.html), use **H → Tag øen med til en anden browser → Gem en kopi**.
2. Open the new edition. Press **H → Take your island with you → Open a copy** and choose the JSON file.
3. Check the day and story count. **Use this island** replaces the island in that browser. Save a copy of it first if you want to keep both.

The Windows screensaver can read memories from versions 0.5 through 0.9 and saves its own 1.0 copy. Keep the programs in separate folders so each one finds the right HTML.

## Build from source

From the repository root, with Node.js 22 or 24, run

```sh
node work/build.cjs ../outputs/Kohakus-Island-1.0/Kohakus-Island.html
```

The builder resolves its output path from `work/`. It bundles the scripts, artwork and audio into one HTML file using only Node’s built-in modules.

See the [source](work/src), [assets](work/assets), [Windows build notes](work/windows10/BUILD.md) and [test instructions](work/README.md). The portable files are in [outputs/Kohakus-Island-1.0](outputs/Kohakus-Island-1.0).

## Screening room

[Download the English review player](https://github.com/Kajsing/Kohaku-s-Island/releases/download/v1.0.0/Screenings.html) and open it locally. Try **Compare** and **Zoom** to watch the two cuts side by side. Pick a timestamp to see the moment a judge wrote about. The [screening log](work/screen10/STATUS.md) explains how the eight independent AI judges saw the animation.

## Earlier editions

The 0.9 releases of *While Kohaku Sleeps* are archived in [English](outputs/Kohakus-Island) and [Danish](outputs/Raeveoen-09). The [English viewing guide](docs/screenings.md) matches the English titles to the 121 chapters in the original Danish screenings. Open [Dommerpanelet.html](outputs/Raeveoen-09/Dommerpanelet.html) locally to compare both 0.9 cuts.

The repository includes story schedules and saved reviews. Full-length films, frame sheets, local browser profiles and build caches stay on the production machine.
