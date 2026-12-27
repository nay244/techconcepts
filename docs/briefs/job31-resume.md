# Job 31: how to go on

State and what is left: the top of [plan.md](../../plan.md). Nothing is pushed, merged to `main` or deployed. Delete this file when the job is done.

## Next: finish D35 (stopped here on 2026-12-26)

Branch `redesign-beats4`, tip `2c92501`, clean, with `redesign` as of `0f36372` merged in. Spec: `prototypes/d35-beats.md` on that branch. Its pictures, last build, results and scripts are in `.superpowers/job31/d35/` (the build is from before the merge, `231442b`).

1. The failing footer test (`e2e/site-chrome.spec.ts:190`) is not D35's: it fails 6 of 6 on `redesign` and on `redesign-beats4`. It expects no colour behind any page's footer, and Home's footer stands in its last chapter's light by design (D27, `data-light` in `SiteFooter.astro`). The test is out of date: let it expect the light on Home, on `redesign`, and see the rest of the test pass, since it stops at this line today.
2. The whole unit suite on the merged tree. It passed before the merge (2,877), and only the figures' tests have run since.
3. Fact-check of the drawings' new words by a fresh `fact-checker`, report in `prototypes/d35-fact-check.md`: "checks every connection"; each firewall rule as the line reads it ("Website (HTTPS): ALLOW, port TCP 443, source Any."); "Rule 2"; "Doesn't fit: wrong port", "Doesn't fit: wrong source"; "Checking"; "Fits → allow", "Fits → deny"; the device named after a table's title; "You to load balancer" and the same for Readers 2 and 3. Take no optional rewording from its remarks without a check of its own: two of those have failed.
4. Build review by a fresh `reviewer`, then the fixes, then merge into `redesign` and the ledger rows (the designer's spend so far: 279,437 tokens).

Also from D35:

- Browser tests at `ba05b2c`: 1,776 passed, 326 skipped, 18 failed. One is the footer above. The other 17 are Home's, in the `reduced-motion` project, which CI does not run; whether they also fail on `redesign` is not measured. The ones read press Play, which Home hides for a reader who asks for less motion. Settle it in the sweep: skip those cases there, or fix Home.
- Settled: no callouts in the drawing on the smallest phones (they were 5 to 6px); the repeated announcements are F34.
- Decided on 2026-12-27: "hears" stays in MAC Address, DHCP and Switch. It is the ordinary word for a radio in range, the sentences passed their fact-check, and it explains nothing by a comparison. Switch's step 1 keeps its order: its sentence says why the frame went out of every port, and it passed too.
- Under way since 2026-12-27: D35's unit run, fact-check and review; B49 with F31, F32 and F34 on `redesign-sweep` (`.superpowers/wt/sweep`).

## Good to know

- **Test queue:** heavy commands go through one copy of `heavy.sh` for every session (two copies do not know of each other, and the Mac was overloaded for it on 2026-12-26). A copy to start from after a restart: `.superpowers/job31/tools/`, with the measuring scripts.
- **A steady copy of the built site** for the portfolio session: `node .superpowers/preview/start.mjs`, http://localhost:4600.
- **Home's captures** are retaken with `node scripts/capture-home.mjs <base-url> 2600` if HTTP's lesson changes again.
- **Accepted at the edges, for the owner's list:**
  - Home: 37px more height under the board at 1000 wide; the message slip wraps at 320; some names hidden with enlarged text; on phones at 200% a key press within half a second of Enter stops the page following.
  - Animations: no small window at some sizes, UDP and TLS on a phone on its side among them; under 300px high the line and map are cut; on the smallest maps three server names touch the resolver's plate; HTTP at 1133x670 has a smaller map in steps 1 to 4.
  - Elsewhere: the Lesson header is 69px; About corrects two sentences; the 404 page's bar leaves out the query; sections are named after their parts.
