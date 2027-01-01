# Kohaku’s Island 1.0 · The Fourth Cup

`Kohakus-Island.cs` and `Settings.cs` make up a small x64 screensaver written in C# with WinForms. It displays the local `Kohakus-Island.html` file using the Microsoft Edge WebView2 Runtime. The unsigned program runs with your own permissions and leaves your screensaver and lock screen settings alone.

## Build and run the off-screen tests

You’ll need Windows x64, .NET Framework 4.8, PowerShell and the WebView2 Runtime. Extract the entire ZIP file and open PowerShell in the `source` folder containing this guide.

~~~powershell
.\build.ps1 -Html ..\Kohakus-Island.html -Test
~~~

If you’ve [rebuilt the animation](island/README.md), use `-Html .\island\Kohakus-Island.html` instead. The script resolves the HTML path relative to the folder where you run the command.

If you’re working from a repository checkout, build the HTML first, then run the Windows build from `work`.

~~~powershell
node build.cjs Kohakus-Island-1.0.html
.\windows10\build.ps1 -Html .\Kohakus-Island-1.0.html -WithSource -Test
~~~

On the first build, the script downloads [Microsoft.Web.WebView2 1.0.4402.50 from NuGet](https://www.nuget.org/packages/Microsoft.Web.WebView2/1.0.4402.50) to `obj\cache`. It checks the package’s SHA-256 hash before extracting any files. Once the package is cached, you can build offline. You can also supply your own local copy.

~~~powershell
.\build.ps1 -Html ..\Kohakus-Island.html -SdkPackage .\Microsoft.Web.WebView2.1.0.4402.50.nupkg -Test
~~~

The screensaver runs without NuGet. The Windows .NET Framework compiler treats warnings as errors. Only the test executable includes `Smoke.cs`.

| Folder | Contents |
|---|---|
| `obj\dist` | `Kohakus-Island.scr`, the HTML file, both DLLs and Microsoft’s license and notice files |
| `obj\dist\source` | With `-WithSource`, the Windows code, tests, icon, manifest, build script and this guide. The script places `Windows.txt` next to the executable. |
| `obj\test` | With `-Test`, the test executable, temporary profiles, screenshots, test data, `smoke.log` and `smoke.err` |

## Launch options

| Argument | Behavior |
|---|---|
| No arguments or `/s` | Each display plays Island Life in silence, with its own shuffled stories and the saved settings. |
| `/p HWND` | The preview follows the size of the specified Windows window and closes with it. |
| `/c` or `/c:HWND` | Open the settings dialog with a live silent preview. |

In full screen, a keypress, click, scroll, touch or loss of focus in the main window ends the session. Moving the pointer more than six pixels horizontally or vertically from its starting point also ends the session. The host checks its own message queue and reads the pointer position.

## Settings and previews

Use the Windows settings dialog to choose the season, character size, lighting, frequency of interludes in Island Life and energy saver. The silent preview plays a temporary island in its own InPrivate WebView2 window. It responds to changes before you save them. The settings dialog still works if no preview is available. The smaller Windows preview (`/p`) also uses a temporary island, with your last saved settings.

Choose *Save* to write five comma-separated integers to `%LOCALAPPDATA%\Raeveoen\settings-10.txt`. A new profile starts with `0,30,0,1,0`.

| Choice | Allowed values |
|---|---|
| Season | 0 follows the local calendar. 1–4 select spring, summer, autumn and winter. |
| Character size | 20–100 in steps of five percentage points |
| Lighting | 0 follows the cycle. 1–3 select day, sunset and night. |
| Island Life | 0 for more pauses, 1 for balanced, 2 for more stories |
| Energy saver | 0 off, 1 on. Use a smaller canvas at 20 frames per second. |

An invalid or missing file gives the defaults. *Use defaults* only changes the controls until you choose *Save*. Browser settings are independent.

## How the host loads the island

The host reads `Kohakus-Island.html` from the executable’s folder. It serves the file from memory at the original virtual address `https://raeveoen.invalid/Raeveoen.html#saver`. It starts no local server and shares no folders. WebView2 blocks other navigation, external resources, new windows and downloads. Host objects, web messages and developer tools are disabled.

Each display has its own InPrivate window in a shared WebView2 environment. At startup, each window receives a copy of the saved island through `window.islandSeed` and a validated settings object through `window.islandSettings`. The page reads and removes both values, then updates its own copy in memory. Only the settings preview accepts live updates via the host’s `ExecuteScriptAsync` calls to `window.islandPreview`. The Windows edition skips `localStorage`. The browser keeps a separate island.

Each page sets `window.islandReady` to `true` after drawing its first frame. If any window hasn’t reported that it’s ready within 20 seconds, the host closes the session with exit code 5.

## The 23 numbers in the save file

In full screen, the host uses `%LOCALAPPDATA%\Raeveoen\oens-minder-10.txt`. If the file is missing or invalid, the host tries `oens-minder-09.txt` with 21 fields (English or Danish), `oens-minder-08.txt` with 16 fields, `oens-minder-07.txt` with 14, `oens-minder-06.txt` with 12 and `oens-minder-05.txt` with eight, in that order. The older files stay intact. An island from 0.8 keeps both of Sumi’s albums. Kani’s scrapbook starts empty and his house appears when a story from 76 to 90 ends. If none of the files are usable, the host starts a new island. The preview always uses a temporary island.

All timestamps below are in milliseconds since January 1, 1970 UTC. Playback time counts only the time the animation has been running.

| Position | Meaning | Unit or range |
|---|---|---|
| 1 | Island creation | Timestamp |
| 2 | Weather cycle offset | 0–28 seconds |
| 3 | Total active playback time | Milliseconds |
| 4 | Completed stories | Count |
| 5–7 | First boot, first crown and most recent sandcastle | Milliseconds of playback |
| 8 | Sandcastles built | Count |
| 9–11 | First discovery of the shell, boat and starfish | Milliseconds of playback |
| 12 | First postcard | Timestamp |
| 13 | Sumi’s memories from stories 46–60 | 15 bits, 0–32767 |
| 14 | First completed story with Sumi | Timestamp |
| 15 | Reef memories from stories 61–75 | 15 bits, 0–32767 |
| 16 | First completed reef story | Timestamp |
| 17 | Kani’s memories from stories 76–90 | 15 bits, 0–32767 |
| 18 | First completed story in the range 76–90 | Timestamp |
| 19 | The five little traditions, in order from interlude 16 to 20 | 5 bits, 0–31 |
| 20 | First time *Doing the Wave* finished | Timestamp |
| 21 | First time *Three Prints in the Sand* finished | Timestamp |
| 22 | Picnic stories 91–100 | 10 bits, 0–1023 |
| 23 | Last visit | Timestamp |

`-1` marks a missing find or time. The boat and first postcard must both be present or both be absent. The three illustrated albums each have a timestamp. The picnic and last visit are independent. For fields 13, 15 and 17, the next field must hold a valid timestamp if the album has any memories and `-1` if it’s empty. Bits 0 and 1 of field 19 determine whether fields 20 and 21 need timestamps, respectively. The other three traditions have no separate timestamps. An interlude can finish before the first story does.

If the system clock has moved back, the host resets any timestamp more than 24 hours in the future to the current time on the next visit. Finds and playback time stay intact.

About every 700 milliseconds the host reads 23 numbers from each loaded window through `window.islandSnapshot()`. It validates the numbers and keeps the longest playback time, the highest counters, the earliest occurrence of each find and the latest sandcastle. It combines memories and traditions with a bitwise OR and keeps the earliest timestamp for each event except the last visit, which uses the most recent timestamp. If stories 76 and 90 finish on different displays, the island remembers both at the next launch. Time on simultaneous displays counts only once.

When only playback time and the visit timestamp change, the host normally writes to disk every 12 seconds. New finds and counter changes trigger an earlier write. At shutdown the host saves the most recent validated values without waiting for another response from WebView2. This can leave out the last few seconds. The animation can continue even if the host can’t save the file.

## What does Smoke.cs test?

The tests use hidden windows and separate files. They check arguments, input thresholds, muted private playback, an embedded image and blocked navigation. A test page supplies invalid snapshots to the host’s reader. Two test pages must each report that they’re ready with the Boolean value `true`.

The tests also use the actual release HTML and executable.

- At 960 × 540 and 224 × 126, the tests check the English page language, title, `islandReady`, image dimensions and visible pixels.
- WebView2 draws a frame from each of stories 46–100 and interludes 11–25. Tests check all three albums, the highest friendship stage and the number of seats just before and at the 24- and 72-hour marks. They compare pixels at the cave and both extra seats. Calculated timestamps leave the computer’s clock untouched.
- Tests compare pixels at Kani’s house at five stages and with Kani in the window. They draw each of the five traditions twice, check both variations at the two-day mark and verify that the original dates survive.
- Two simultaneous windows at 640 × 360 and 310 × 420 receive different seeds. Both images and clocks must advance. Dates far in the future for mail, friendship, the reef, the house and traditions must be corrected while finds and memories stay intact.
- Tests reject invalid records, load saves from 0.5 through 0.9, combine finds from two displays, read back the 1.0 file and reopen the island twice in fresh private windows.
- Tests check the four age-based greetings and a return after three days away. They check the five settings, invalid input, a silent live preview, resizing, explicit saves and reading the choices in a new window.
- The tests check the executable’s version, title and product name, then launch `Kohakus-Island.scr` with `/p` in a hidden parent window. They resize the parent from 224 × 126 to 352 × 198 and verify that the process exits when the parent closes.

The tests run off screen. You’ll need a visible session to check full-screen playback, different scaling settings across physical monitors, the actual frame rate on each display, stopping with a mouse or keyboard and keyboard or mouse use in the settings dialog.

## Microsoft files

`Microsoft.Web.WebView2.Core.dll` and `WebView2Loader.dll` are unmodified Microsoft files from the NuGet package. `WebView2-LICENSE.txt` and `WebView2-NOTICE.txt` sit alongside the executable. Microsoft distributes the [WebView2 Runtime](https://learn.microsoft.com/en-us/microsoft-edge/webview2/concepts/distribution) separately. The screensaver leaves runtime installation to you.

Microsoft also documents [local content in WebView2](https://learn.microsoft.com/en-us/microsoft-edge/webview2/concepts/working-with-local-content) and [WebView2 security settings](https://learn.microsoft.com/en-us/microsoft-edge/webview2/concepts/security).
