# Job 31: how to go on

Stopped on 2026-12-27 for a restart of the Mac, in the middle of F33 (Safari's and Firefox's engines). The state of the whole job is at the top of [plan.md](../../plan.md). Nothing is pushed, merged to `main` or deployed. Delete this file when F33 is done.

## Where F33 stands

The owner chose this check on 2026-12-27, the download of the two browsers included. They are installed. Logs, pictures and probes are in `.superpowers/job31/final/` (ignored by git).

- **Pages looked at in all three engines:** Home, Lessons, Glossary, About, the 404 page, HTTP, Firewalls and Switch, at 375 and 1440, both themes. No errors; the same look but for where some lines wrap. Back, the Glossary's search and the theme switch work.
- **Home in WebKit:** no fault. Six tests fail for the engine's own ways: Safari's Tab skips links and buttons (Option+Tab walks them all, in order), and Playwright's WebKit follows a middle click even on a plain page. `home.spec.ts:148` at 999 ran out of time once; it still has to be seen green.
- **Home in Firefox:** `redesign-engines` (`.superpowers/wt/engines`), `e6e8b47`, wip.
  - Next out of view on small phones with text at 200%: fixed in `src/scripts/home-scene.ts` (Firefox carries one smooth scroll's speed into the next, and the page took it for the reader's). Only a probe has seen the last fix.
  - The address broken after `//`: fixed and seen green.
  - Contrast and "sideways" paths: the test was wrong, changed.
  - Open: "sideways: NOSCRIPT, PICTURE, IMG.shot" at 1280, 125%, no script, seen once and not since.
  - To run: `home.spec.ts` whole in the three engines, the proofs that the new tests can fail, the unit suite. The commands are at the foot of this file.
- **The lessons and the other pages in WebKit:** 669 passed, 102 failed (`gated-webkit.log`). The work is on `redesign-webkit` (`.superpowers/wt/webkit`), `3e2671d`, wip: none of its specs has run since the changes.
  - 60 of them, `beats.spec.ts:104`: the test's measure. WebKit gives a wrong height for part of an SVG text. `e2e/pane-text.ts` is changed; HTTP at 1440 then finds nothing. Pictures of all 30 lessons, every step, six sizes, beside Chromium's: the same but for the shadows below.
  - Real, and fixed as far as a probe shows: focus lost after Back on the Glossary (`src/scripts/glossary.ts`), and the scroll place lost on Lessons when the window crosses 1000px, as when an iPad is turned (`src/scripts/lessons-page.ts`).
  - The test alone: 5 proved (middle click, Ctrl+click, "cancelled", CDP, the font list's quotes). `lesson-change:375` and `:400` read the fresh page too early; the test is changed, not run.
  - Suspected only: 23 from Safari's Tab, 7 from a clicked button not taking focus. The copies of the specs with Alt+Tab and Enter (`f33-webkit/e2e-alt2`, `config/alt2.config.ts`) have not run, so the order of the stops, the rings and "text at 150% and 200%" on Lessons are not checked.
  - Not looked at: `lessons:839` (contrast, ran out of time), `lesson-layout:578` (a table 147px high for 150).
  - For the designer: Safari draws no blur or soft shadow on SVG parts, so the drawings' plates have a hard shadow and the wires and lamps no glow. It reads well; mending it would touch the approved drawings.
- **The same in Firefox:** stopped at 111 of 779 (`gated-firefox-partial.log`), with 61 failures, all in `beats.spec.ts`: 5,196 times "cut: beats__say" (perhaps a rounded `scrollHeight`), and names or lines said to be out of the pane or the band. Not looked into. It has to be run again, best after the measure of text is right in both engines.

## Next, in order

1. Home for Firefox: its open runs; then a `reviewer` on the diff; merge.
2. WebKit: finish the sorting; a `reviewer` if source changed; merge.
3. Firefox: the lessons and other pages again, and the same sorting.
4. Record F33 in `plan.md`, `team.md` and `docs/direction.md`; build once more and run CI's end-to-end pass if source changed; refresh `.superpowers/preview/site`; the site to the owner.

## Good to know

- **Firefox does not start on macOS 27** in this Playwright (1.64.1) unless `CFFIXED_USER_HOME` points at an empty folder; 1.65 is said to mend it.
- **Many specs skip by project name**, so the config for other engines (`.superpowers/job31/final/gated.config.ts`, `ENGINE=webkit` or `firefox`) calls its project `d1440-dark`.
- **After a restart** the scratchpad may be empty and no server runs. `heavy.sh`, `serve.mjs` and `srv.mjs` are in `.superpowers/job31/tools/`: put `heavy.sh` in the scratchpad and the other two in its `net/`, one copy for every session. The built site to test is `.superpowers/job31/final/site`. The portfolio session's copy: `node .superpowers/preview/start.mjs`, http://localhost:4600.

## Home's open runs

S is the scratchpad, R the repository's folder. The scripts have the old scratchpad's path in them: change it if the new one differs.

```
cd $R/.superpowers/wt/engines && F=$S/final/f33 && mkdir -p $F
cp $R/.superpowers/job31/final/f33-home/{mutate.sh,final.sh} $F/
$S/heavy.sh npm run build && rm -rf $F/site && cp -R dist $F/site && bash $F/mutate.sh && bash $F/final.sh
$S/heavy.sh npm test
```

`red-M1.log` to `red-M3.log` should each be red; `after2.log`, `repeat.log` and `chromium2.log` green but for WebKit's six.

## WebKit's open runs

`w.config.ts` and `alt2.config.ts` are in `.superpowers/job31/final/f33-webkit/config/`; the first goes to `.superpowers/job31/final/` in the worktree. The worktree's `dist` is older than its changes, so build first.

```
cd $R/.superpowers/wt/webkit && $S/heavy.sh npm run build
ENGINE=webkit $S/heavy.sh npx playwright test -c .superpowers/job31/final/w.config.ts beats.spec.ts:104 glossary lessons lesson-change --reporter=line
```

Then the Alt+Tab copies, `npm test`, and the touched specs in Chromium (`--project=d1440-dark`).
