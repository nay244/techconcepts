# Job 31: where it stopped on 2026-12-26, and how to go on

Resumed the same morning: both open units went back to their builders from the tips below.

Read this first, then `plan.md`. Nothing is pushed, merged to `main` or deployed. Delete this file when the job is done.

## In `redesign` (tip before these notes: `e5cfed5`)

The header and footer, About, the 404 page, the Glossary (B48a), the Lessons page (B47), and 19 lessons in the new voice: all 14 of How the Internet Works, and Networking's DHCP, Firewalls, VPN, Proxies and TCP/UDP. The build is clean, 42 pages within budget. 2,455 unit tests passed after batch 6; after the Glossary and Lessons joined, only the tests around them ran (389, then 443, all passed). A whole `npm test` and the CI end-to-end pass are still due, at the end.

## Two units are open

### Home (B46): branch `redesign-home`, worktree `.superpowers/wt/home`, tip `389105c` ("wip")

Its first review was FAIL, all of it with enlarged text; at 100% it matches the approved design. The brief for the second round, with what is done:

| # | What | State |
|---|---|---|
| 1 | Track one's words ran over the laptop's black screen from 150% | CSS in (`.way1__say`), not measured with large text. Dark theme: look at the lead at 1280 and 1440 at 200%, "HTTP" at 1440/125%. Try `42.6vw` for `42.5vw`: at 1241 it moves a pixel |
| 2 | The lesson board: starts too late, a glow over the words, wrong pairs | CSS in (`58em`, `position: relative`, `order`, padding from 1000px), not checked with large text |
| 3 | The message slip on a phone: words off-screen, over the caption's heading, under the Enter key; place names over the caption at 1000 to 1280 at 200% | Only the wrap is in. Left: `roof` in `src/scripts/home-scene.ts` must measure the bar's real height; room for the slip above the caption; a name that would meet the caption or the controls is not shown (`src/scripts/home-picture.ts`, the `inside` test) |
| 4 | No script: the steps' words cut at the right | CSS in, not checked with large text |
| 5 | No script: all ten captures downloaded | Markup in (`<template>` opened by a one-line script; `<noscript><picture>`), downloads not counted: 4 files at 375 and 2 at 1440 with a script, one width and one theme without |
| 6 | The enlarged-text test also runs 125%, 1280, 1920 and no script, measures painted contrast over drawings (`worst()`), includes `.over`; red on `9ddf291` | Not written |
| 7 | Every target 44 by 44 at 320, 375, 768, 1440, at rest and in a step; red with `.pick { min-height: 30px }` | Not written |
| 8 | Cables and the orange key keep 3:1; red with `.cable .c1` in the field's colour | Not written |
| 9 | The skip link works from far down the page | Not checked |

Two tests need the new markup: `src/lib/home-page.test.ts` "35: every capture has its size and is lazy", and `e2e/home.spec.ts` 23/24 (`currentSrc`). Accepted at 100%: 37px more height at 1000 wide, 4px at 1240; at 320 step 5's slip wraps.

Then a second review (attack cases `prototypes/d27-cases.md`; the first review's pictures are in `.superpowers/job31/review-home/`), then merge. At the join: Home's captures are retaken after D32 lands (ten files in `src/assets/home/`: `lesson` 2300x1313, `ask` 1080x580, `m-scene` 1125x696, `m-words` 900x600, `m-log` 1120x320, each dark and light; write a small script; check the leaders in `.leads` after); decide the share image's line (`og-image.spec.ts:45` wants Home's h1); put right `lesson-layout.spec.ts:546`; `card-stack.css` then has no importer.

### The animations of TCP to IMAP, and HTTP's (D31, D32): branch `redesign-beats`, worktree `.superpowers/wt/beats`, tip `df5a7ce` ("wip")

The design holds and the logic passed its review; the review was FAIL for text that overlapped or was cut at some sizes. The fact-check of the window's words is `prototypes/d32-fact-check.md` on that branch (124 of 126; the two are being changed). `redesign` with batch 6 is merged in; the Glossary and Lessons joins are not.

| What | State |
|---|---|
| Fact-check's two strings, and three small ones | In. **Open fault:** HTTPS's "which site, not the page" wraps in the window at 1280x720 from the end of step 4 to step 6; `wordsOf` in `src/lesson/SceneBeats.tsx` judges that it fits a column of about 273px. Find why, or use the short form there; the unit test must see it |
| Words over names and out of their band (review blockers 1 to 4) | Done; swept at the review's main sizes. Not swept: TCP again at 768x1024 and 1280x800; SMTP at 820x1180, 834x1194, 912x1368, 1680x1050, 2560x1440; POP3 and IMAP at 820x1180 and 834x1194; HTTPS, TLS and SSH at 320x568 and 1180x820; 320x640 |
| No sentence ends in "…", every one keeps its count | Done. Where both do not fit, the window goes for the whole lesson: all seven at 320x568; HTTPS, SMTP, POP3 and IMAP at 320x640; SMTP, POP3 and IMAP at 360x640; SMTP at 375x667 (**accepted by the orchestrator**: the map was a fifth of its size) |
| `e2e/beats.spec.ts` with the five new sizes | Written, never run; to be shown red on `e1c2aa4`'s source |
| Tests for Sequence and back, the driver's four behaviours, "PIECE 2" | Done, each seen red |
| `e2e/figure-floor.spec.ts` at 1280x800 | POP3's map is about 507px (floor 533.4), IMAP's about 451 (454.9). **The orchestrator accepts both**: 5% of the map for whole sentences. Set the floors to what is measured |
| `astro check`, the rest of `src/lesson`, the six browser specs (beats, lesson, lesson-change, lesson-layout, controls, figure-floor) | Not run on this tip |
| Spec `prototypes/d32-beats.md` | "Checks" does not list the new tests |

Then a second review (cases `prototypes/d31-cases.md`; the first review's scripts and pictures are in `.superpowers/job31/review-d32/`), a re-check of the changed strings ("which site, not the page" / "which site"; "setting up"; "encrypted, waiting"; SMTP's "Next stop" gone at m34), the merge, and all eight shown to the owner together. A development server started the usual way from a worktree refuses the fonts and React's script: use `.superpowers/job31/d32b/dev.mjs` (its paths may point at the old temporary folder).

## Then, in this order

1. D33: the animations for UDP, IP, DNS, DHCP, ICMP and FTP. D34 and D35: Networking's, as its words pass. With D35, the Firewalls drawing's label "checks every visit at the gate" says "connection" (`src/art/scenes/firewall.ts:231`).
2. B49, the sweep: Card stack, `src/lib/track.ts` and `keys` in `GlossaryData` if nothing uses them, comments in `check-budgets.mjs`, F31, F32, the direction doc §6, §9 and §11, `PRODUCT.md`.
3. Whole `npm test`, build, CI's end-to-end pass; F33 (Safari's and Firefox's engines: ask the owner before downloading them); the ledger in `team.md` with each unit's spend; remove the worktrees.
4. Show the owner the finished site, with the list of what differs from the approved designs: carry on in the last-used track; "You stopped at Learn"; the 69px Lesson header; darker orange leaders in light on Home; sideways-phone scroll; two About sentences corrected; the 404 bar leaves out the query; the Glossary's name size; the DHCP badge says layer 7; the section names; Home's two-column board with large text, its pairs, and the extra height at 1000.

## The wording session

Branch `claude/lesson-voice-audit-66c317`, `16c5fda`, merged. It waits for the owner on batch 7:

- **Batch 7** (Ports, ARP, Subnetting, OSI Model), about 2.1 to 3.6 million tokens; then batch 8 (NAT, Switch, MAC Address, Packets, Load Balancers), 1.2 to 2.2 million. The owner's standing word: a batch that has passed is merged into `redesign` without asking.
- The rule files follow the new voice since 2026-12-26 (direction 2.171), on `redesign`; the wording branch takes them when it next merges `redesign`.

## Tools

Kept in `.superpowers/job31/` (git-ignored): `tools/heavy.sh <command>` is the shared test queue (first come, first served; one browser run and one build or unit run at a time; its tickets stand beside it), `tools/serve.mjs` serves a built folder, and the reviewers' scripts and pictures. A unit's end-to-end run takes a port of its own (`E2E_PORT`). Merging `redesign` into a branch that records the map again: take `states` from `redesign`, record with `WRITE_SNAPSHOT=1`, and compare which figures moved.
