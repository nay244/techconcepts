# B45 and B46: spec review of D27 (reviewer, Opus, 2026-12-25)

Units B45 (the shell) and B46 (Home) in `plan.md`, spec `prototypes/d27-home.md`, prototype `prototypes/d27-home.html` and its sources in `prototypes/d27/`, read against the code on `redesign` at `c0a93e6`. "Measured" means Playwright's Chromium on the prototype, or on `dist/` as last built (2026-11-21) for the Lesson page.

## 0. Rulings (orchestrator, 2026-12-25)

Errata to the frozen design; the builder follows them over the prototype.

- **S1: as proposed.** B45 gives every page the header and footer; each page takes `system.css` in the unit that rebuilds it; B49 checks that only the Lesson page still loads `global.css`.
- **S3: as proposed.** 69px on the Lesson page at every width, so nothing below the header moves by a pixel: the owner likes that page as it is.
- **M1: as proposed.** Starting brings the stage's foot to the window's foot when the stage is taller than the window.
- **M2: as proposed.** A grey key is known by its label at 4.5:1; in light the leaders and their dots take `--key-side`. On the owner's list.
- **All the other answers given are the ruling.**
- **Added to B45** (from D29's R2): the one function that draws the laptop with its page on it, its scope tag an argument, with its test; and the per-page stops and heights leave `e2e/site-chrome*.ts`, so each later unit pins its own page.

## 1. Verdict

**HOLES.** 19: 7 in the shell, 12 in Home. Each carries a proposed answer. Four need the orchestrator's ruling, marked **RULING**: S1, S3, M1, M2.

What was checked and holds: no sideways scroll at 320, 375, 768, 1024, 1440, 1920, at 812x375 or at 1024x600 (check 1); the headline, the Enter key and the laptop in the first screen (check 2); every running-text pair in check 10 (lowest `--quiet` on the blue field, 4.79); the page's cables and `--wire` 3:1 everywhere (lowest 3.48; text over a pool was not measured, see case 26); header, footer and list targets 44px or more; step 4's messages whole at 320 and 375 and clear of the caption (check 9, looked at in the middle of each message); a theme switch or a resize across 1000px in mid-play keeps the step and the time; playing stops while the stage is off screen.

## 2. Holes in the shell (B45)

### S1. RULING. Between B45 and B46 to B48, four old page bodies would stand on the new stylesheet

- The unit says `system.css` "becomes the site's stylesheet for every page but the Lesson page". Home, Tracks, the track pages, Glossary, About and 404 still have Card stack bodies until B46 to B48. On `system.css` they break: `--ink` changes meaning (S2), and `--card`, `--line-strong`, `--muted`, `--display`, `--accent` and the `.wrap` and `.btn` rules' tokens have no value.
- **Proposed.** B45 delivers `src/styles/system.css`, the new header and the new footer. Every page gets the header and footer in B45. A page moves from `global.css` + `tokens.ts` to `system.css` in the unit that rebuilds it. B49 checks that only the Lesson page still loads `global.css`. The header and footer must therefore be right on both stylesheets (S2).

### S2. The two stylesheets cannot meet on one page, and `BaseLayout` puts its imports on every page

- Names both define: `--ink`, `--ground`, `--link`, `--focus`, `--request`, `--sans`, `--mono`, `--logo-accent`. The dangerous one is `--ink`: running text in `tokens.ts`, headings in `system.css`. Values also differ for `--ground` (light), `--link` (both), `--focus` (light) and `--request` (dark).
- `system.css` section 7 sets `--lit-a`, `--lit-b`, `--halo`, `--halo-op` on `:root`, which recolours every figure, the lesson's scene included.
- `.row` and `.cable` are the Lesson page's own classes too (`src/lesson/console.css`; `Outline.tsx` for `.cable`).
- `global.css` in turn would restyle the new pages: Barlow headings with a bottom margin, underlined links, `body` as a flex column.
- `src/layouts/BaseLayout.astro:2-3` imports `global.css` and `lumen.css`. Astro ships a layout's imports to every page that uses it, inside a condition or not.
- **Answer.** `BaseLayout` imports no page stylesheet and writes `tokensToCss()` only when asked by a prop. Each page imports its own: `system.css`, or `global.css`. `lumen.css` must come before `system.css`, because their `:root` rules have equal weight: `system.css` starts with `@import '../art/lumen.css'`. The header and footer carry their styles in their own components, with the tokens they need (light and dark) set on the header and footer elements, never on `:root`.

### S3. RULING. The new header is 76px (60px up to 720px); the Lesson page is built on 69px

- `console.css` counts on 69 in 13 places: the console's height, the fixed bar's `inset: 69px 0 auto`, `--ph-top`, the log's `26vh - 69px`, `scroll-padding-top`. Its layouts also switch at window heights of 890 and 600.
- Measured with a 76px header and nothing else changed: the page scrolls by 7px at 1440x900, 1440x890, 1366x768, 1024x768 and 768x1024. With 60px at 375x812 and 320x568: a 9px empty band between the header and the lesson's bar.
- **Proposed.** On the Lesson page the header is 69px at every width (`--head-h: 69px` on that page's header, no rule under it). Every box below it then stays where it is to the pixel, and the box measures in `lesson-layout.spec.ts` and `lesson-layout-small.spec.ts` stay as they are. The cost: the header is 7px shorter there than on other pages, 9px taller on a phone. The other way, 76 and 60 with the 13 numbers moved, makes the scene, the guide or the log smaller and re-opens two specs.

### S4. "The new header and nothing else" does not say what becomes of the old header's helpers

- **Answer.**
  - The header is not sticky, on any page (the prototype's `position: relative`). `:root:has(.console) { scroll-padding-top: 69px }` stays: it costs nothing and test 48 reads it.
  - `body:has(.console) .site-head .menu-panel` goes with the menu.
  - The skip link is part of the prototype's header, so its words are "Skip to the page" everywhere. It must show above the header when focused; `global.test.ts:32-38` changes with it.
  - The Lessons link is `aria-current="true"` on a lesson, as Tracks is today (`SiteHeader.astro`'s `currentOf`), and "page" only on `/tracks`.
  - No footer on the Lesson page, as today.
  - The Lesson page's own links to the tracks wait for B47.

### S5. Two rules for hiding the theme switch, and one of them misses the Lesson page

- D29 puts `html:not(.js) .lamp` in `system.css`, which the Lesson page does not load. `BaseLayout.astro:78` already hides `.theme-toggle` on every page, and `src/lesson/no-script.test.ts` reads that rule.
- **Answer.** The button keeps the class and id `theme-toggle`, and that one rule stays. For the same reason the header and footer elements keep `site-head` and `site-foot`: some twenty test files find them by those names. The styles are the prototype's. The labels stay "Switch to light theme" and "Switch to dark theme" (`src/scripts/theme-toggle.ts`), as does the storage key `techconcepts:theme`; `d27-theme` in the prototype is scaffolding.

### S6. With no script, dark comes from a function in `build.mjs` that the site does not have; and the figures' orange differs there

- `themed()` writes each `[data-theme='dark']` rule a second time under `@media (prefers-color-scheme: dark)` for `:root:not([data-theme])`. Copying `system.css` or `home.css` as they stand gives a light page to a reader in the dark with no script (check 8).
- Section 7's `:root, [data-theme='light']` rule comes last, so in dark with a script it also wins: measured `--lit-a: #ffc07f`, `--lit-b: #f2701f`, `--halo: #45617a`, `--halo-op: .3`. Its comment says "by day". With no script in dark, `lumen.css`'s own dark values win instead.
- **Answer.** Write the second copy out in the files, as `lumen.css` does, and add a unit test that every `[data-theme='dark']` rule in `system.css` and Home's styles has its twin with the same declarations. The approved picture is the rendered one, so section 7's four values hold in dark as well, with and without a script; correct the comment.

### S7. Fonts, weights and reduced motion are not said for the build

- **Answer.** `system.css` imports Next 400, 500, 600 and Mono 400, 700 from `@fontsource`, and nothing else; Barlow, Next 700 and Mono 500 stay in `global.css`. The site's files use `font-display: swap` where the prototype used `block` (M8).
- `system.css` ends with `transition-duration: .01ms !important`. The site's rule is exactly `0s` (`global.test.ts`, job 28: a 0.01ms transition paints its old value for one frame). Use `0s`; keep `animation: none`.

## 3. Holes in Home (B46)

### M1. RULING. In a short window, pressing Enter leaves the words and the controls below the fold

- The stage is `max(100svh, 640px)` and `start()` scrolls to the top. Measured at 812x375 (a phone on its side): the caption is at 326 to 506 and the controls at 514 to 624, so the reader sees the bar, a cropped laptop and half a heading. At 320x568 the controls run 56px past the foot. The spec has no short-window state.
- **Proposed.** When the stage is taller than the window, starting scrolls so the stage's foot meets the window's foot. At 812x375 that shows the caption and every control, with the bar scrolled off. If the scene itself must show there, it is a layout of its own and goes to `designer`.

### M2. RULING. Check 10's "key edges 3:1" fails for the grey keys, and the orange leaders fail in light

- Grey keys (Back, Play, Next, See all 20 lessons, Play it again): the edge `--cap-foot` is 2.01 on light sky and 1.76 on the green field; in dark the cap is 1.69 on sky and 1.20 on green. The orange key passes in light by its edge (3.46 or more) and in dark by its top (6.11 or more).
- The leaders on the lesson capture are `--key-lo`: 2.22 on light sky. `system.css` itself asks 3:1 of leaders. The underline under the current page is 2.70 on ground; the word is also heavier, so it is not the only sign.
- **Proposed.** Check 10 reads "cables, leaders and the orange key 3:1; a grey key is known by its label or its arrow, at 4.5:1". In light, the leaders and their dots take `--key-side` (4.10 on sky); in dark they stay. That is a change of one approved colour, so it is an erratum for the owner's list.

### M3. Picking captions by index is what the ruling forbids, and nothing says what replaces it

- `home.data.mjs`'s `SHOWN` picks sentences by number. One sentence added to a narrative silently shows a different line.
- **Answer.** Each pick is stored as the sentence's opening words, by step id and by place (narrative or Go deeper). A pick must match the start of exactly one sentence there; none or two fails a unit test that names the step and the words. Step 4's heading is the unit's `purpose` from content. A message's words fail the same way when a fact label (`Request line`, `Host`, `Status`, `Content-Type`) is missing, or when step 3's `log.info` has no ": " (today's `slice(indexOf(': ') + 2)` would then cut one letter and go on).

### M4. "Up to 40 characters" is shorter than a line on the site, and the lists do wrap

- VPN's present purpose line is 41 characters, and VPN is in Home's second list.
- "One line of words" is not true of the approved page: at 375, 8 of 13 rows are on two lines with the drafts; at 320 one is on three. With 41 characters everywhere: two lines at 375, up to three at 320, two in the first list at 1440. Nothing is cut and nothing scrolls sideways.
- **Answer.** The bound is 41. A purpose line may wrap; the name never does; the row grows; no sideways scroll from 320 up.

### M5. Reduced motion switched on in mid-play does not stop the scene

- Measured: after the setting changes, the run goes on (0.2550 to 0.2692 in 0.7 s) and Pause still shows, while the step's message list appears beside the moving message. The code reads the setting only when a step starts.
- **Answer.** On a change to reduced motion the current step goes at once to its settled state, playing ends and the Play button goes. On a change back, Play returns, and nothing starts by itself.

### M6. With a script and motion on, a screen reader never gets the messages

- `.js .said` is `display: none` and `#over` is `aria-hidden`, so who asked what and what came back is said to nobody. With no script or with reduced motion it is there.
- **Answer.** While motion is on, the current step's `.said` list is visually hidden (`.sr`), not `display: none`. The caption's measured height does not change.

### M7. What the Enter key does when held, modified, scrolled past, or pressed again

- Measured: holding Enter on the bar restarts the scene for as long as it is held; Ctrl+Enter starts it; with the page scrolled 500px down Enter still starts it and pulls the reader to the top, though the state table says "the page is at the top". Pressing the small bar in mid-play goes back to step 1, which the spec does not mention.
- **Answer.** A repeated keydown does nothing. The page-wide key works only with no modifier, nothing focused, the scene waiting, and the page scrolled less than 80px (the distance `start()` already uses). Pressing the bar in mid-play starts again from step 1, as the prototype does.

### M8. The late font

- `measure()` runs on `document.fonts.ready` only while the scene is waiting. With `font-display: swap` a reader can press Enter before the fonts arrive; the bar's lift and the phone's caption height are then measured in the fallback face, and the stage's fixed height means the resize observer never corrects them.
- **Answer.** Measure on `fonts.ready` in every state, keeping the step and the time.

### M9. Focus is lost on Back, and "focus moves to Open lesson 1" is wider than the code

- Measured: Back by keyboard from step 2 disables the button under the focus, which falls to `body`.
- At the end the code moves focus only when it was inside the controls. That is right: a reader who has scrolled on must not be pulled back.
- **Answer.** At step 1 Back is `aria-disabled="true"`, keeps the focus and does nothing. The state table's last line gains "when the focus was in the controls".

### M10. "Everything holds" on pause, but the camera is still moving

- Measured at 375 after Pause: the message holds its place on the map and the bar holds (0.2453), while the camera glides to rest and carries the picture about 20px over a second.
- **Answer.** That is the approved behaviour. Check 5 reads the message's `transform` and the bar's `--done` for 2 s from the press, and the picture's place from 1.5 s after it.

### M11. The capture's twelve images

- One `<img>` for each theme, width and part, hidden by CSS, with no size and no `loading`. A hidden image without `loading="lazy"` is still fetched, and one without a size moves the page as it lands. In the prototype they are data URIs, so neither shows.
- **Answer.** Files under `/_astro/`, each `<img>` with `width`, `height` and `loading="lazy"`. The captures do not show the header, so B45 does not date them; HTTP's new words will.

### M12. Page parts that `BaseLayout` owns

- The footer stands in the layout, after `main`; Home needs it on the orange field. The title is "TechConcepts" for Home today; the prototype has "TechConcepts: you press Enter, then what?" and a new description. `/tracks#how-the-internet-works` and `/tracks#networking` exist only after B47, `/about#facts` only after B48.
- **Answer.** A layout prop gives the footer its light. Home takes the prototype's title and description. B46 tests the addresses' text; B49 tests that each lands on its section.

## 4. Attack cases for B45

Each line: the setup, then what a right build does.

**The Lesson page stays as it is**

1. `/networking/dhcp` at 1440x900, 1440x890, 1440x889, 1366x768, 1024x768, 768x1024, 375x812, 320x568: every box under the header has the place and size it has on `revamp`, within 1px, and the page does not scroll.
2. The same page in both themes: computed colour, face, weight and size of the bar, a heading, the guide's words, a log row and a step mark equal `revamp`'s.
3. The lesson's scene in both themes: `--lit-a`, `--lit-b` and `--halo` are `lumen.css`'s, not `system.css`'s. Import `system.css` in `SiteHeader` and this goes red.
4. `.row` and `.cable` in the lesson (the outline's cable among them) compute as on `revamp`.
5. On the Lesson page the header's words are the prototype's `--text` and `--ink`, not the lesson's `--ink`, in both themes.
6. 1024x599 and 844x390 with a script, 1024x768 and 375x812 without: the stacked page scrolls, the header scrolls away with it, and Shift+Tab from the end never hides the focused element.
7. The lessons sheet, open at 375x812, covers the header. The "Opening UDP" tape and the bar's marks still show.
8. A lesson opened from another lesson in place: the header is not rebuilt and Lessons is still marked.
9. A lesson page asks for Barlow. The page of a unit that has moved to `system.css` does not, nor for Next 700 or Mono 500.

**The header**

10. 320, 350, 351, 375, 520, 521, 720, 721, 959, 960, 1440, 1920: the three links, the mark and the switch are on one line, 44 by 44 or more, and nothing scrolls sideways. There is no menu button at any width.
11. Up to 520px the name is hidden from the eye only: the link's name is still "TechConcepts home".
12. `/tracks` and `/how-the-internet-works` mark Lessons, `/glossary` Glossary, `/about` About, Home and 404 nothing. "page" only on the link's own address, with or without a trailing slash; a lesson has "true".
13. The current link is told by weight and line, not colour alone. In forced colours it can still be told.
14. The links are `/tracks`, `/glossary`, `/about`, in the header and in the footer. No `/#try`, no `/#sources`, no Start learning, on any page.
15. Tab from the top: skip link, mark, three links, switch, then the page. The skip link shows above the header on Home and on the Lesson page, and Enter on it puts the next Tab inside `#main`.
16. Focus rings show whole on every header control at 320 in both themes.

**The theme and no script**

17. The switch flips the theme, saves it under `techconcepts:theme`, and the next page of either stylesheet opens in it with no flash. With storage blocked it still flips.
18. With the system dark and light saved: light, on both stylesheets. With no script the system decides, on both.
19. With no script there is no switch, on the Lesson page and the 404 too, and nothing takes its place in the Tab order.
20. Take one `[data-theme='dark']` rule's no-script twin out of `system.css`: a unit test goes red and names it.
21. Reduced motion: the header link's line changes with no transition (`0s`, not `0.01ms`).

**What is left behind**

22. The old page bodies (S1) look as on `revamp` below the header at 375 and 1440, in both themes.
23. `card-stack.css`'s HEADER AND FOOTER block goes with `card-stack-chrome.test.ts`. `menu-closes-on-focus-leave.spec.ts` goes with the menu. Every other spec that read the header (`site`, `glossary`, `about`, `not-found`, `tablet`, `home-scroll-padding`, the two lesson layouts) is changed to the new facts, not skipped.
24. `npm run budgets` still finds the lesson pages, and no lesson's JavaScript grows.
25. The share image (`scripts/generate-og-image.mjs`, `og-image.spec.ts`) has its own `.brand` rules and does not change.

## 5. Attack cases for B46

Grouped under the spec's acceptance checks.

**1. No sideways scroll**

1. The six widths and 1000, 999, 1240, 1241, 350: at rest, in every step, and at the end.
2. Every purpose line set to 41 characters: rows grow, names stay whole, nothing scrolls sideways (M4).

**2. The first screen**

3. 1440x900 and 375x812: the headline, the whole Enter key and part of the laptop. Also 320x568 and 1024x600.
4. A short window, 812x375, after starting: the caption and all the controls are in view (M1).

**3. Enter starts the scene**

5. A click, a tap, Enter and Space on the bar, and Enter with nothing focused: each starts it once. Space does not also scroll the page.
6. Enter while a header link has the focus follows the link. Enter with the page scrolled 500px, with Ctrl, Cmd, Alt or Shift, or as a repeat of a held key: nothing starts (M7).
7. Enter with nothing focused while the scene plays, is paused, or has ended: nothing happens.
8. Two quick clicks on Enter: one run, at step 1.
9. Enter pressed before the fonts arrive: once they have, the small bar sits under the header and the phone's caption is whole (M8).

**4. To the end and back**

10. Next from step 1 to the end by keyboard: the focus is on Open lesson 1. Play it again: step 1, the bar at 0, the page off the laptop's screen, the controls back.
11. The run ends by itself while the reader is further down the page: the focus and the scroll do not move (M9).
12. Back to step 1 by keyboard: the focus stays on Back (M9).
13. Back from the first moment of step 3: step 2, paused. Next while paused: paused. A number while paused: plays.
14. A number pressed during a message's ride: one message on the map, the new step's, and no trail left over.

**5. Pause**

15. Paused in mid-ride: `transform` and `--done` do not change for 2 s; from 1.5 s the picture does not either (M10).
16. Paused, then scrolled away and back: still paused. Playing, then scrolled away and back: goes on from the same moment. The same for a hidden tab: no jump on return.
17. Paused, the theme switched: the message, its slip, the trail, the labels and the pools take the new theme's colours, and nothing moves.
18. Playing, the window taken from 1440 to 375, 999, 1000 and back: the same step and time, the caption whole, the slip inside the window, the controls reachable. On a phone turned on its side the same.

**6. The live region**

19. Each step's heading is read once, on a press and when the run moves on by itself. A pause, a resize or a theme switch reads nothing.
20. With motion on, the accessibility tree holds the current step's messages with who sent each, and no other step's (M6).

**7. Reduced motion**

21. Set before the start: no caret blink, no glide, no Play button; the step stays put for 20 s; messages show as text.
22. Set in mid-play, and unset again (M5).

**8. No script**

23. Both system themes at 375 and 1440: five steps with their messages, every section and every link; the bar goes to `#steps`; no controls, no switch, no capture of the wrong theme. The dark page is dark in every section, the figures included (S6).
24. The end's words ("That was lesson 1.") are not in the list of steps, as in the prototype.

**9. Step 4's messages**

25. 320, 375, 999, 1000, 1240, 1440: at the start, middle and end of each ride both messages are whole, inside the window, and clear of the caption, the bar and the controls.

**10. Contrast**

26. Computed, not listed: every text on ground, sky, each field and over each pool, in both themes, 4.5:1. No `--act` text on a field. Cables, leaders and the orange key 3:1 (M2).

**11. Tab order**

27. Header, bar, the scene's controls while they show, then the page in reading order. While the scene waits, neither the controls nor the end's two buttons take a Tab stop; at the end the controls take none.
28. The ring on a pick, on a grey key, and on a link over each field is whole and visible.

**12. The words are the lesson's**

29. Add a sentence to the front of a narrative: the page does not change. Reword a picked sentence's opening, or give another the same opening: a test goes red and names the step (M3).
30. Give step 4 a purpose line from `drafts.mjs`: Home does not show it. No import from `prototypes/` anywhere in `src/`.
31. Remove a check report: the line "Every lesson has been through an independent check" does not build. Give `lead-2` a second document: the build says so.
32. Counts, the number of questions, the two section links and the lesson names change when content does.
33. No Continue link, no exam tag, no time figure, with progress saved and without.

**13. Weight**

34. HTML under 250 KB gzipped, no `astro-island`, no font or image inlined. Home's own script and data stay about their present size (6.1 KB and 0.6 KB gzipped, unminified).
35. On a first visit in one theme at one width, the other theme's captures and the other width's are not fetched. The page does not move as captures land (M11).

**14. Links**

36. Open lesson 1 goes to `/how-the-internet-works/what-is-http` in both places; every row goes to its lesson. The prototype's listener that stops `a[data-href]` clicks, and `?at` and `?theme`, are not in the build.
37. Cmd-click and middle-click on a lesson link open a new tab.
38. Every id on the page is there once: the map, two covers and the last laptop are all drawn from the same parts.

## 6. Notes

- `src/pages/tracks.astro` uses `homeStops()` from `src/lib/home.ts`. B46 leaves it; it goes with B47.
- Retaking the captures and looking at the picks again when HTTP's new words land has no owner. B49 is the last unit that could hold it.
- `check-budgets.mjs` knows a lesson page by the `/<track>` page above it. Astro writes a page for each redirect, so this holds after B47, but B47 should run it.
- `home.data.mjs` edits the map with jsdom, a development dependency. `src/lib/home.ts` already edits the same drawing as text.
