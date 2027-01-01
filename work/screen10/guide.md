# The two screenings

Each of the eight independent judges sees 153 chapters at normal speed and gives a separate, timestamped observation for each chapter. Keep your role for both cuts. The film runs for about 67 minutes, plus the time you take to write your notes. All images are necessary. Never sample, infer a scene without seeing it, rely on a metric, automate grading, read other judges’ comments or spawn agents. Only write under your own assigned notes folder. Do not edit any other files.

The first ten chapters are the new story, followed by five interludes. Chapters 16–125 include the remaining 90 stories and 20 interludes. There are also returns to older rituals, nine variations on three routines, greetings at several ages, four rare visitors and four calendar specials. Dates and saved island time are staged. All actions play at 1×. The cast is at the default 30%. The final two chapters include a panoramic view.

## Watching

Your first call from the repository root uses the following function, replacing ROLE and CUT with the exact assigned strings.

~~~js
// @exec: {"yield_time_ms": 15000, "max_output_tokens": 36000}
await eval((await tools.exec_command({cmd:"Get-Content -Encoding utf8 -Raw -LiteralPath './work/screen10/judge.js'"})).output)('ROLE','CUT')
await eval(load('tour'))()
~~~

Every call returns at most two full sheets or three tour photos. For every "Continue … with more" message call this in a fresh functions.exec. Never merge calls or execute more twice per cell, as full-sized pictures can be dropped.

~~~js
// @exec: {"yield_time_ms": 24000, "max_output_tokens": 36000}
await eval(load('more'))()
~~~

After the eight tour photos, call `await eval(load('watch'))(0)` and continue with more until the trailer is finished.

When a cell is running, use functions.wait with the cell ID, yield_time_ms 12000 and max_tokens 36000. Repeat until the cell has ended. The opening tour includes 8 pictures and the whole silent 30-second trailer, chapter 0. Include an observation on the trailer too. Consider ease of visiting, settings and anything important to your role. Then record your own response and start the film.

~~~js
// @exec: {"yield_time_ms": 12000, "max_output_tokens": 36000}
await eval(load('save'))('tour',{views:load('tourViews'),opinion:'Your own concrete English comments on the first visit.'})
await eval(load('watch'))(1)
~~~

Each call plays ONE complete chapter, including any walk. Read all images. The large 1280 × 720 view and up to two 640 × 360 pictures show the full composition, then a close view every second and all 30 frames per second in order. A small arrow marks outgoing walks. Each sheet covers at most three seconds and is only delivered after those frames have been decoded at normal speed. Expect several separate more calls per chapter. The word “End” signals that the whole chapter is complete. If unsure, run text(load("stream")?.n) to see if a chapter is still open. Wait for the cell to finish before writing your verdict.

~~~js
// @exec: {"yield_time_ms": 12000, "max_output_tokens": 36000}
await eval(load('rate'))(1,4.7,'works','Your own observation.')
await eval(load('watch'))(2)
~~~

Use the current chapter number and a timestamp in seconds from the beginning of that chapter, within the scene itself. Mention the walk in your comment if needed. The grade must be 'favorite', 'works' or 'adjust'. Give one or two original English sentences per chapter, ideally 80–170 characters total. Name one visible moment. When giving 'adjust', be clear about the issue. Use plain English without semicolons or colons. Judge independently. Use the full composition and consider how it reads across the room. Keep commentary between calls minimal.

Continue through every chapter 1 to 153 in order. If a call is interrupted or data is missing, replay the entire affected chapter via watch. Replays are recorded. After context compaction inspect load('screening'), load('lastRated'), load('completed') or list ONLY your own notes to check progress. You can re-initialize by running just the first eval command above. Wait for any active cell to finish before continuing. Replay if you have lost visual context. Never skip a chapter. If any tool result is truncated, replay the whole affected chapter in smaller batches and tell the parent. Tell the parent about technical blockers.

After rating chapter 153, use this format to record your overall view in under 95 words. Give the two favorite chapter numbers, choose your own and mention the most important thing you would still change.

~~~js
await eval(load('save'))('overall',{favorites:[1,2],opinion:'Your overall view.'})
~~~

Send the parent a short verdict, favorite chapter numbers, the top three concrete improvements with chapter numbers and any limitations. Your tour and chapter notes will become an English public archive. Do not include filenames, machine details, names of users or private data in the reviews.