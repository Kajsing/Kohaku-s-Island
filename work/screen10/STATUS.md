# Kohaku’s Island 1.0 · Screening log

## Preparation

The scope is in [the plan](../PLAN.md). The first cut was frozen on 29 December 2026. The release builder and all story code are in the pilot folder for each cut. The 0.9 English source is frozen separately in [archive-09](../archive-09). A rebuild of the English 0.9 file matched the original download byte for byte.

The 1.0 first cut includes ten stories, five interludes, a local calendar, greetings, four seasonal paintings for each layout and lighting state, four rare visitors, holiday skies, new walks and a local settings panel. Early checks included all four seasons in both layouts and the handoffs in the picnic sequence. The Windows configuration preview uses its own temporary island. Browser tests brought real exported memories from earlier editions into 1.0.

## How to read the reviews

All eight reviewers are AI agents. Each gets the same silent animation in a separate pass, with one perspective per agent. Each sees the initial tour and the full set of chapters. They may take notes between chapters. The film is prepared from the matching HTML with the original painting functions and a deterministic itinerary. The viewer stays at 30%. The clock for saved history and the calendar is staged to cover later visits, rare events and midnight. This does not change the duration or speed of animation.

Frames are rendered before the screening. During a screening FFmpeg decodes the film from the next chapter’s precise timestamp at 1×. The reader checks every decoded presentation timestamp and waits for the corresponding real time to elapse before it releases the next sheet. Every chapter includes the outgoing walk where one exists. The default sheet covers three seconds. The large view is 1280 × 720, with two more full views at 640 × 360, one enlarged detail per second and all 30 frames per second as cropped sequences. Each judge opens these sheets in order. The agents see timed image sequences. The player supplies no audio.

The opening tour includes the landing page on two screen sizes, first launch, settings, gallery, memory book, a panoramic shot and Windows settings. Each chapter’s review has its own timestamp in seconds within the scene. The three grades are favorite, works and adjust. The scripts record the opening times of all sheets and any replay attempts separately from the grade. Reviews of the tour and overall statements do not count as chapter grades.

Full-length films, local browser captures, individual time-gated copies and uncompressed timing logs remain on the production machine. Only the compact program, checks, review notes and sources belong in version control.

## First screening

The first three viewers paused after chapter 151. The art reviewer caught a compositing bug in the chapter 152 export. A 16:9 camera transform was still active on the destination canvas, leaving part of the preceding shot visible around a miniature panorama. The browser build and its hash stayed unchanged. The exporter now resets the transform before it fits a 3:1 picture inside the 16:9 film. A new [panorama check](layout.cjs) failed on the original sheet 1418, then passed all 74 large views after correction. The 91 earlier sheets from the same encoding batch, chapters 142–151, matched byte for byte. Chapters 1–141 were untouched. The stitched movie passed the full 120,088-frame timestamp check again. The original export was retained locally. Only views of the corrected chapters count towards the final reviews.

The first review paused overnight between chapters. Six reviewers were finished, Storytelling had completed chapter 11 and First visit had completed chapter 10. On 30 December they resumed at 12 and 11. The time between passes counts in the wall time but does not count towards the running time of the film. The early viewing helper could deliver more images than the interface displayed. Affected material was replayed and the helper limited to two sheets at once. The [first audit](cutA/check.json) records the chapter repeats and uses the complete passes.

All eight completed 153 chapters each. Across the 1,224 grades there were 377 favorites, 539 marked works and 308 marked adjust. Those suggestions cover 108 distinct chapters and often describe the same moment. An opening delay is the difference between a sheet becoming available and the agent requesting the image. Median delays ranged from 7.9 to 9.0 seconds. Some requests were more than two minutes late, particularly when an agent had to recover viewing context. Each chapter had a normal-speed clock, with pauses for notes and no time limit for reading a sheet. The judges saw the tour pictures and did not operate the controls themselves.

## Changes between screenings

[The chapter notes](changes.json) describe changes in 109 chapters. Here are some of the editorial decisions.

- The 30% default stays. The new label on the desktop toolbar leads to size and season. The gallery explains why the picnic starts at 91 and shows a closer view of the ten stories. A longer label initially overflowed at 1024 and 1280 pixels. The toolbar now sizes itself to the controls. Both the toolbar and the gallery with its added hint passed at nine viewport sizes.
- A bright sewing needle, Kani’s cream bow, the purple spiral in the folded picture and the golden star that settles on a flag give the viewer a second chance to recognize the small objects. The cake collapse stays in the trailer. The movement reviewer singled out the long wobble, while the story reviewer preferred to save the surprise.
- The tide carries the shell. The whales leave time for the rescue. At midnight no new fireworks take off during the tea invitation. The last sparks drift away as the cup slides forward. The heart is still small in a panoramic view.
- The Christmas cushion comes from under the palm. A new [handoff test](../test/next10/fourthcup/visits.cjs) found a gap of about 195 ms on a direct cut. Both painters now use the same end time. The test checks 150 positions across the two layouts and five character sizes. The picnic itself moved inland.
- The camera keeps the same scale. The manta ray now skims lower than Kani’s feet in the approach. Sumi follows a little wave into view during the stretches. Different characters take the lead in the repeated rituals.
- Chapter 106 keeps its place. One reviewer would have spaced the hat, shell and bucket jokes farther apart. The fixed itinerary lets a viewer compare the same chapters in both cuts. Island Life has a different order each time.
- The painted seasons now dissolve over 2.58 seconds. An early Windows test picture caught the previous season still visible after 650 ms. The revised tour waits for the transition in the dialog and in the browser.

## Revised cut

The revised program has 119,940 frames in 1,440 sheets, with the same 153 chapters, 125 walks, eight tour pictures and a newly rendered 900-frame trailer. The story durations are unchanged. Twelve walks have different lengths because the actors walk from their actual last positions to the next scene. The two cuts run for 66 minutes 43 seconds and 66 minutes 38 seconds respectively, excluding the trailer. In Compare mode the shorter version of each chapter holds its final frame until both are ready.

The revised HTML has SHA-256 `bd55eda8467931b7cd6d5825b595527545595361f998f79b2652b9d40d4472fb`. The online player file, portable download and frozen source build matched byte for byte. Extracting the 66-file Windows ZIP and rebuilding from its included sources produced the same HTML.

Checks on this candidate passed in Chrome at both aspect ratios, including 100 stories, 25 interludes, a full playback cycle, 150 transitions per layout, settings at nine viewport sizes, 24 seasonal backgrounds, older local memories and 30 invalid imports. The two picnic suites sampled 8,818 and 8,675 poses, with a separate 150-sample check of the cushion. The Windows host passed 180 checks in the hidden WebView2 test. These covered preview, settings, independent display readiness and closing the preview. No interactive full-screen test on a physical multi-monitor setup was performed. The public site was checked under its project URL prefix on a local server with desktop, phone, touch and no-script tests.

## Second screening · 1 January 2027

All eight reviewers returned in their original roles. The screening paused on 30 December after 951 of 1,224 chapters had been rated. Storytelling resumed at chapter 24 and First visit at chapter 11 on 31 December. The second pause came after 1,133 ratings. First visit restarted chapter 63 from the beginning on 1 January. Only the complete pass counts. The [second audit](cutB/check.json) records both attempts. The pauses are included in wall time and excluded from playback time.

Each reviewer opened all 1,440 sheets in sequence. The individual median delays between release and opening ranged from 5.4 to 6.7 seconds. The longest delay was 177.3 seconds. The same eight reviewers saw both versions in the same order and knew this was a return visit. Their opinions describe this screening at 30% character size. Familiarity, the viewing breaks and the staged itinerary may all have influenced them.

| Perspective | First favorite | First works | First adjust | Revised favorite | Revised works | Revised adjust |
|---|---:|---:|---:|---:|---:|---:|
| Art direction | 35 | 61 | 57 | 25 | 100 | 28 |
| Movement | 29 | 87 | 37 | 35 | 103 | 15 |
| Characters | 50 | 80 | 23 | 52 | 94 | 7 |
| Across the room | 40 | 72 | 41 | 56 | 74 | 23 |
| Long viewing | 41 | 73 | 39 | 52 | 76 | 25 |
| Island life | 59 | 44 | 50 | 55 | 71 | 27 |
| Storytelling | 61 | 64 | 28 | 62 | 81 | 10 |
| First visit | 62 | 58 | 33 | 69 | 71 | 13 |
| **Total** | **377** | **539** | **308** | **406** | **670** | **148** |

Of the 308 initial adjust grades, 222 became works or favorite on the return visit. Another 62 ratings moved in the opposite direction. Fewer reviewers suggested changes in 88 chapters, more did in 23 and the count stayed the same in 42. A total of 80 chapters still had a suggestion from at least one reviewer.

### Moments to compare

- **5 · One More Cushion.** The bright needle and darker thread helped the sewing read at a distance. Six reviewers wanted an adjustment before the change and none did on the return visit.
- **10 · The Fourth Cup.** At 24 seconds the fourth cushion now stays above the surf. Two reviewers picked the first version as a favorite and six picked the revision. Across the room still wanted Kani to stand out more clearly against the rug.
- **24 · The Forbidden Swing.** All eight marked the swing as a favorite in both versions. The catch was readable even from across the room.
- **32 · Just Five Minutes.** Four reviewers suggested changes on the first visit and seven on the second. Several lost the pale spark on its way from Sumi to the crown. A darker teal edge would be worth testing.
- **94 · A Summer Shower.** The light beneath the umbrella brings out the hermit crab’s face. The scene went from one favorite to seven.
- **152 · Midnight on the Island.** The fireworks give the invitation room. Seven adjust grades became one. The small details in the panorama remain a challenge.

### Release checks

On 1 January both audits passed, including every chapter, walk, trailer and tour. Running the first audit again reproduced its earlier result byte for byte. The final [offline player](../../outputs/Kohakus-Island-1.0/Screenings.html) contains 2,448 chapter reviews, 16 first-visit notes and 16 closing opinions. Its Chrome test drew all 153 chapters in Compare mode, exercised timestamp links, playback, captions, zoom and phone layout, and found no external requests. The player reconstructs the scenes from both sets of drawing functions and the recorded itinerary.

An independent build of the review player from the Git index exposed one wording difference. The First visit reviewer had finished editing the chapter 47 comment five seconds after the initial build. Repeating the audit produced the same grades and timing data. Rebuilding the player with the final comment then reproduced the clean export byte for byte, and the offline test passed again.

The build and all eight browser checks also passed using a clean export of the files selected for Git. This run used both archived 0.9 downloads and the fallback fixtures for 0.5–0.8. The earlier local run used the original builds. After a punctuation correction in the Windows source guide, a comparison of all 66 unpacked files found only that guide had changed. The new ZIP passed its CRC and HTML rebuild checks. No animation was changed after the second screening.

For commands and prerequisites see [Build and test](../README.md#build-and-test).
