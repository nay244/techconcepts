# D28 cases: the spec review of B47 (the Lessons page)

Spec review of `prototypes/d28-lessons.md` and `d28-lessons.html` against `redesign` at `c0a93e6`, by `reviewer` (Opus), 2026-12-25.

Verdict: **HOLES (20)**. 3 need the orchestrator's ruling (R1 to R3). 17 have one right answer, proposed below (H1 to H17). 62 attack cases.

## Rulings (orchestrator, 2026-12-25)

Errata to the frozen design; the builder follows them over the prototype.

- **R1: as proposed.** With nothing part way, the next lesson comes from `lastTrack` while it has an unfinished one, then from track order. On the owner's list.
- **R2: as proposed**, in the Lesson page's own words, for Learn and for Practice.
- **R3: as proposed.** B47 owns the files named there and leaves `tracks-page.ts` and `lib/hub.ts` to B49; B48 owns `not-found.spec.ts`; B45 has already taken the per-page pins out of the chrome specs. B46 owns the Home tests in `site.spec.ts`, B48 those of its three pages.
- **H1 to H17: the answers given are the ruling.** The docs listed at the end that name track pages (`README.md`, `docs/deploy.md`, `.claude/agents/designer.md`) are B47's.

## What was measured

Headless Chromium, reduced motion, on the prototype with other saved states put in place of its `?progress` samples.

- **Opening, height by state.** The list below it moves by the difference when the script replaces the "None" words.

| Width | None | Shortest state | Tallest state |
|---|---|---|---|
| 320 | 285 | 217 | 285 |
| 375, 390, 430 | 257 | 217 | 257 |
| 520 | 257 | 190 | 257 |
| 600 | 217 | 190 | 217 |
| 700 | 190 | 190 | 217 |
| 768 | 190 | 108 | 190 |
| 900 | 195 | 113 | 195 |
| 1000 to 1240 | the same in every state | | |

- **List, nothing started against all 34 rows started:** 4493 to 4595 at 320, 4204 to 4249 at 375, 4018 to 4086 at 768, 3520 to 3527 at 1000, no change at 1240 and up.
- **No sideways scroll and no purpose line over its name** at 320, 375, 768, 1000, 1240, 1440, 1920, with every row started too.
- **Track bar:** links 58 to 80px tall, equal widths, at y 0 at the end of the page (1440 wide; 600, 900 and 1200 tall). A track link at 1440 lands its heading at y 98, under a bar that ends at 68.
- **Contrast of the words over the drawing**, all 30 lessons at 1440, both themes, pixel by pixel: none under 4.8:1. Other widths and the rest of the page were not measured.
- **Redirects:** a scratch Astro 7.4.5 build with `'/networking': '/tracks#networking'` writes `networking/index.html` with a 0 second refresh, `noindex`, and a canonical of `https://techconcepts.app/tracks#networking`. It lands on `/tracks#networking` with JavaScript on and off, from `/networking`, `/networking#stage-3` and `/networking/?a=1`.

## Holes

### For the orchestrator

- **R1. "The first unfinished one in track order" misleads a reader who works in Networking.** Someone who has finished Networking 1 to 3 and nothing else is told "Next is HTTP. It is lesson 1 in How the Internet Works." Today each track has its own next lesson. Question: with nothing part way, which track is looked in first? *Proposed:* `lastTrack` when it has an unfinished lesson, then track order. This changes an approved sentence. If the spec stands as written, case 21 takes the literal answer.
- **R2. A lesson left at Learn has no words.** Positions run Overview, the steps, Learn, Practice, and reaching Practice finishes the lesson. So a reader who stopped at Learn in UDP is at position 6 of a 5-step lesson: the prototype's code would say "Step 6 of 5" and "Go to step 6". A saved position past the end is clamped to Practice and can stay in progress there. *Proposed*, in the Lesson page's own words (`placeLabel`, `resumeLabel`): the row says "Learn"; the line says "You stopped at Learn. It is lesson 4 in How the Internet Works."; the key says "Go to Learn". The same with "Practice".
- **R3. B45 to B48 meet in shared files, and B46, B47 and B48 run side by side.** `e2e/site.spec.ts`, `e2e/site-chrome.spec.ts`, `e2e/support.ts` (`SITE_PAGES`), `e2e/visual.spec.ts` and `e2e/not-found.spec.ts` (`:221` and `:650` compare 404 with `/tracks`) name pages of several units. `src/lib/home.ts` imports `TRACK_COVERS` from `tracks-page.ts`, which B47 would otherwise delete. *Proposed:* B47 owns `e2e/global-setup.ts`, `support.ts`, `batch1.ts`, `batch2.ts`, the two track specs, and only the Tracks and track-page tests in `site.spec.ts`. It leaves `tracks-page.ts` and `lib/hub.ts` for B49 (the Lesson page also imports `hub.ts`). B48 owns `not-found.spec.ts`.

### One right answer

- **H1. Check 12, "the page makes no other request", cannot pass.** An Astro page links stylesheets, module scripts and font files. *Answer:* the page requests only its own CSS, scripts, fonts and favicon (and the analytics beacon when a token is set), and nothing on hover, focus, scroll or a change of lesson. The HTML stays under 250 KB as `check-budgets.mjs` counts it (1 KB = 1,000 bytes; the prototype's 158 KB is about 162 of these).
- **H2. Check 11, "every target is at least 44px", fails on the prototype.** "How a lesson is made and checked" is 25px tall on one line. *Answer:* give it `system.css`'s `.link--tap`.
- **H3. Before the script runs.** The spec does not say what paints. The served page is the "None" row; a returning reader then sees the words change and, under 1000px, the list move by up to 82px (table above). *Answer:* the words may change, as on today's pages, but the list may not move. Under 1000px the opening keeps a minimum height equal to the tallest state in its range. The builder sweeps every lesson's words at every 10px from 320 to 999.
- **H4. "The list never moves or changes size", yet a started row grows.** "Step 3 of 5" makes a phone row 54px against 52. Beside a short name it also narrows the purpose line, which can wrap once more. *Answer:* rows are at least 54px under 1000px. "Never moves" is about pointing, focus and scrolling. A started row may be one line taller where its purpose line wraps, settled in the script's first run.
- **H5. Several lessons part way.** The spec says "the one left part way". The prototype takes the first in track order; the site takes the one opened last (`upNext` in `lib/hub.ts`). *Answer:* the latest `lastOpened`, across both tracks.
- **H6. A shared lesson part way: which track is named?** DNS is lesson 6 in one track and 13 in the other, at two addresses. *Answer:* `lastTrack` when `lastLesson` is that lesson and the track lists it; otherwise the first track that lists it. The line, the key's address and the marked row all use that track.
- **H7. The bar says "you are here" about the wrong track.** At the top of the page the drawing shows the key's lesson, and the prototype sets `aria-current` from the drawing. With track 1 finished, or Load Balancers part way, Networking is marked while the reader looks at the head of track 1. Hovering a row across the boundary does the same. *Answer:* `aria-current` follows the track that the 44% line is in, or the first track above both, at every width. It never follows the drawing.
- **H8. Focus against pointer.** The rules put focus first. The prototype lets the pointer win: with focus on HTTP, resting on HTTPS showed HTTPS. *Answer:* the spec's order. While a focused row is on screen, the pointer changes nothing.
- **H9. When the pointer or focus leaves a row.** Read literally, "first match wins" jumps back to rule 3 or 4 at once. *Answer:* as the prototype does: the drawing stays until the next scroll settles or another row is pointed at or focused.
- **H10. The other track's bar once one lesson is finished.** Finishing only TCP leaves Networking at 0. "An empty bar would say nothing" and "until one lesson is finished there is no bar" disagree. *Answer:* as the prototype does: one finished lesson anywhere draws both bars, and the other reads "0 of 20 done".
- **H11. Where a started row leads.** The prototype's rows go to the lesson's plain address. *Answer:* `lessonHref`, as today: a row that says "Step 3 of 5" opens `?step=3`. Done and new rows open the plain address.
- **H12. The "All done" drawing.** The key offers no lesson, so rule 3 has no answer. *Answer:* lesson 1.
- **H13. Storage blocked, old, or changed elsewhere.** *Answer:* read through `loadProgress` and `sanitizeProgress`; when storage is unavailable show the "None" state; write nothing. Read again on the `storage` event (v2 key, v1 key or null) and on `pageshow` when `persisted`, because Back from a lesson can restore the page as it was. Nothing in `src/` handles `pageshow` today. A new read must also undo: checks, rings, bars and words go back after a reset. It moves the drawing only when rule 3 is the rule in force.
- **H14. The redirect chain.** `/networking/how-the-internet-works` points at `/how-the-internet-works`, which becomes a redirect itself. *Answer:* point it straight at `/tracks#how-the-internet-works`. The fragment in each redirect's canonical is accepted: `/tracks` names itself `https://techconcepts.app/tracks`.
- **H15. Drawing the figures needs a page's `document` at build time.** The drivers need a DOM, and `d28/figures.mjs` sets `window` and `document` on `globalThis` and leaves them there. In `astro build` other pages render in the same process. *Answer:* one build-time module that sets them, draws all 30 with no `await` in between, and puts the old values back in a `finally`, once per build. `jsdom` may stay a dev dependency: `astro check`, which the build already runs, is one too.
- **H16. The chosen steps are bare numbers, and HTTP and TCP are being reworded on another branch.** *Answer:* a unit test holds every `SHOT` entry to a real step and, on the network map, to a route that exists, and every `LIGHT` and `FACE` key to a part. Its failure names the lesson. Colours and crops are keyed by part id, because the spec lists them under draft names ("Moving the data" is `getting-there`).
- **H17. Words longer than the ruling allows, and a lesson with no file.** VPN's present purpose line is 41 characters, not 40. *Answer:* the layout holds 41. A lesson planned without a file (none today) is left out of the list and the counts, as in the prototype.

## What points at a track page today

- **Links in code:** `LessonConsole.tsx:129` (`trackUrl`, which feeds the bar, the lessons sheet and "Back to the track"), `SiteFooter.astro:22-23` (B45), `tracks-page.ts:58`, `TrackPanelProgress.tsx`, `[track]/index.astro`. Home's `/tracks#<id>` links already fit.
- **Every end-to-end spec:** `global-setup.ts` finds the lessons by `article.panel h2 a` and `.route li.stop`, and requires a "Checked" stamp on each. Without a rewrite no spec runs. The new rows have no stamp, so the check moves to the build's own gate.
- **Tests to replace or edit:** `tracks-card-stack.spec.ts`, `track-page-card-stack.spec.ts`, `tracks-render.test.ts`, `track-page-render.test.ts`, `tracks-page.test.ts`, the hub component tests, `lessonCard` in `support.ts`, `checkCard` in `batch1.ts`, `site.spec.ts`, `menu-closes-on-focus-leave.spec.ts:30`, `site-chrome.spec.ts`.
- **Tests with the old link value:** `TopBar.test.ts:41`, `Outline.test.tsx:116`, `LessonConsole.test.tsx:165, 336, 438`. `Explanation.test.tsx` passes its own `trackUrl`.
- **Docs:** `README.md:29, 30, 50, 79, 81, 83`, `docs/deploy.md:42`, `.claude/agents/designer.md:15`, the comments at `check-budgets.mjs:64` and in `SiteHeader.astro`. Direction §6, §9 and §11 are B49's. The budget script still finds the lesson pages, because each redirect is a built file at `/<track>`.

## Attack cases

Progress is seeded in `techconcepts:v2` unless a case says otherwise.

**Check 1: widths**
1. 320, every row started: no sideways scroll, no purpose line touches its name.
2. The same at 1000 and 1240, where the list column is narrowest.
3. A 41-character purpose line beside "Load Balancers" at 320 wraps and does not overlap.

**Check 2: rows**
4. 34 rows, 14 then 20, in content order; DNS, HTTP, HTTPS and TLS/SSL each appear twice, each with its own track's address and number.
5. Purpose lines and part names equal `src/content/`; no draft from `drafts.mjs` is on the page.
6. The counts (30, two tracks, 14, 20) come from content: a fixture with one lesson fewer changes them.

**Check 3: first screen**
7. 375x812 and 1440x900, in each of the four states and with "Carry on with Load Balancers.": the key, both track links and the first part's title are in view.

**Check 4: the track bar**
8. Each track link lands its heading below the bar's lower edge, at 320 (bar 86px), 375 and 1440.
9. `/tracks#networking` opened with progress saved, at 375: the heading is still under the bar once the words have changed.
10. Track 1 finished, page at the top: How the Internet Works has `aria-current`, not Networking (H7).
11. Pointer rests on a Networking row while the 44% line is in track 1: `aria-current` does not move.
12. Exactly one link has `aria-current` at any time once the script has run, under 1000px too.
13. The bar is at y 0 with the page scrolled to its end, at 375 and 1440.
14. With nothing finished, "3 of 14 done" and "0 of 20 done", and all done: the two columns are equal in width, and names, counts and bars share their tops.

**Check 5: progress**
15. Nothing saved: the "None" row, no bar, no ring, no check.
16. Only `lastLesson` saved, no lesson records (a lesson opened and left at its Overview): still "None".
17. One lesson part way and none finished: "Carry on with …", both counts plain, no bar.
18. UDP at position 3: "Go to step 3" and the UDP row both open `?step=3`.
19. UDP at position 6: the words of R2, never "Step 6 of 5".
20. TCP and Ports both part way, Ports opened later: Ports is offered (H5).
21. Networking 1 to 3 finished, nothing else, `lastTrack` networking: the answer to R1.
22. Lessons 1, 2, 3 and 14 finished: "Next is UDP", not "You have done all 30".
23. DNS part way, last opened in Networking: "lesson 13 in Networking Concepts", with that address; with `lastTrack` null, lesson 6 of the first track.
24. HTTP finished in Networking: done in both tracks; "1 of 14 done" and "1 of 20 done".
25. Only TCP finished: "1 of 14 done" and "0 of 20 done", both bars drawn (H10).
26. Track 1 finished: "All 14 done", "4 of 20 done", "Next is OSI Model."
27. All 30 finished: the last row of the table, a plain key to `/glossary`, the drawing on lesson 1.
28. 29 finished and VPN part way: "Carry on with VPN.", not all done.
29. A finished lesson opened again at step 2 stays done, with no "Step" line.
30. A record for a lesson that does not exist, and one named `constructor`: ignored, state "None", no error.
31. `localStorage` throws on read: "None", no error on the page.
32. Broken JSON, and `version: 3`: "None".
33. Only `techconcepts:v1`, with `networking/dhcp` part way: DHCP is offered.
34. v1 with the old lesson `networking/how-the-internet-works` at position 30: the lessons before it are done and the one holding it is part way.
35. UDP in progress at position 99: clamped, no step past the lesson's end.
36. Opening `/tracks` writes nothing: both keys are byte-equal before and after.
37. A second tab finishes UDP: this tab's row, both counts, the bars and the opening change without a reload; focus and scroll stay.
38. A second tab resets progress from About: checks, rings and bars go and the "None" words return.
39. Finish a lesson, press Back: the page shows it done (`pageshow` with `persisted`).
40. The first bar appears without the track bar or the list moving.
41. With JavaScript, layout shift from first paint to settled is 0 above the list, in every state, at 375, 700, 768 and 1440 (H3).

**Checks 6 and 8: pointer and scrolling**
42. Pointer over a row for 100 ms, then away: no change. For 200 ms: the drawing changes and every row's box is where it was.
43. A slow scroll past ten rows with the pointer still: no change until 100 ms after the last movement, then one.
44. Pointer leaves the list: the drawing stays until the next scroll settles (H9).
45. A touch at 1000px or wider does not count as pointing.
46. Resting on a second row before the first drawing has faded in: one drawing is left at the end, the second.
47. Pages 600 and 1200px tall, scrolled to the end: the drawing is a Networking lesson; hovering VPN shows VPN.

**Check 7: keyboard**
48. Tab from the top reaches the key, both track links, then 34 rows in order; each focused row is wholly below the bar with its ring visible, at 375 and 1440, and on Shift+Tab too.
49. Focus on HTTP, pointer rests on HTTPS: the drawing stays HTTP (H8).
50. The focused row is scrolled off screen: the drawing follows the 44% line.
51. Shift+Tab from the footer to "How a lesson is made and checked" in a 400px tall window: the link is not behind the bar.
52. A done row's accessible name includes "Done", a started one its step; the check and the drawing are hidden from screen readers.

**Check 9: reduced motion**
53. No transition or animation runs on hover, focus or scroll; a network map shows its message at the end of its way at once.

**Check 10: no script**
54. JavaScript off, both themes: 34 real `href`s, both track links, the "None" words, the drawing of lesson 1, no theme switch, no sideways scroll at 375.

**Check 11: contrast and targets**
55. Words over the drawing are 4.5:1 or better in both themes at 1000 and 1920; part titles on their bands at 375.
56. Every link, the key and the end link are at least 44px tall at 375 and 1440 (H2).

**Check 12: weight**
57. `npm run build` passes its budget check with `/tracks` in the table; hovering ten rows makes no request.
58. The other pages build byte for byte the same with and without the figure drawing step (H15).

**Redirects and links**
59. `/networking`, `/networking/`, `/how-the-internet-works` and `/networking/how-the-internet-works` reach their part in one hop, with JavaScript off too.
60. `/networking/dhcp` and every other lesson address still serve the lesson, with the canonical they have today.
61. No built page links to `/networking` or `/how-the-internet-works` themselves.
62. On a lesson, "Tracks", the track's name in the bar and in the sheet, and "Back to the track" open `/tracks` and `/tracks#<track>`, their words unchanged; the header marks Lessons with `aria-current="true"` there and `"page"` on `/tracks`.
