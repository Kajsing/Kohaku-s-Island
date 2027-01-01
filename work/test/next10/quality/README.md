# Offline browser checks for 1.0

From `work`, use Node.js with `playwright-core` and an installed Chrome browser. Each test opens an isolated, temporary browser context without a network connection. The suite takes several minutes.

```powershell
node test/next10/quality/check.cjs
```

This checks the exported 1.0 HTML. To test another build, pass its path as the first argument. To run one test, substitute the desired script name for `check.cjs`. For the panorama loop, put `--wide` after the HTML path.

| Script | Checks |
| --- | --- |
| `autoplay.cjs` | Normal browser clock through the first story, first walk and second story entrance. Confirms story progress and click effects at three sizes in both layouts. |
| `loop.cjs` | Calls the original animation callback with synthetic timestamps every 149 ms. Chrome draws all 100 ordered stories, then all 25 interludes among shuffled stories. Checks route coverage, memory masks and milestone dates. Runs in both layouts. |
| `transfer.cjs` | Migrates saved data from 0.5 through 0.9 and imports backups through 1.0. Tests real Chrome downloads, a stale tab, cancellation and 30 invalid files. Both 0.9 downloads are required. Older local builds supply original exports if available. Otherwise the script supplies their saved-data fixtures. |
| `calendar.cjs` | Tests local months, midnight, rare guests, previous visits, concurrent memory updates and silent browser playback under `#saver`. |
| `controls.cjs` | Tests photo, postcard and album downloads, settings persistence, canvas and update limits, keyboard controls, gallery and journal at nine viewport sizes. |
| `dissolve.cjs` | Checks the start, midpoint and end of the spring-to-summer and summer-to-winter transitions in both layouts. |
| `focus.cjs` | Checks that Escape followed immediately by D can change lighting after a settings control had focus. |

Each run writes a report under `generated/<first 12 digits of the HTML SHA-256>/`. Failed runs also keep timestamped reports there. These files, synthetic backups, photographs and screenshots stay local. The suite runs all checks and reports failure if any check failed.

The simulated browser loops check code paths and drawings. The independent panel reviews the separate real-time films. Native Windows tests live in `../native`.
