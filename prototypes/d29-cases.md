# D29 cases: the spec review of B48 (Glossary, About, 404), job 31

The spec review of `prototypes/d29-pages.md`, `prototypes/d29/` and the three `prototypes/d29-*.html`, frozen at `c0a93e6`, against the code at the same commit.

Verdict: **HOLES (18)**. Two need the orchestrator's ruling (R1, R2). Sixteen have one right answer, proposed below (H1 to H16). None needs the designer.

## What was measured

- `prototypes/d29/check.mjs` ran whole: "all checks pass"; heights 3,311 / 4,578, 2,891 / 3,719 and the words compared with `dist/glossary`. The holes below are what it does not look at.
- The three prototypes in Chromium: 40 odd queries and 8 odd addresses at 1440 and 375, every word opened at six sizes, Back and Forward, Shift+Tab through the whole Glossary, hostile paths in the 404 bar.
- The built site under `wrangler dev` with this repo's `wrangler.jsonc` settings (Cloudflare's own handling, run locally), and under `astro preview`.
- `siteGlossary()`: 105 terms, 48 other names, 20 letters, no digit group. Five terms have two meanings: ACK, Header, Network address, Plain text, TTL. No two terms share a name once case, spaces and hyphens are evened out. 27 terms have a definition with no "Described in" line.
- `lessonCheckCounts()`: 30 of 30.

**Addresses into these pages today.** In `src/`, only `/about#facts` (`GlossaryStamp.astro`, `src/pages/index.astro`). Links with no fragment: `/glossary` and `/about` in the header and footer. No page links to a term. Outside links may use any id the pages publish now: on About `#what`, `#lessons`, `#facts`, `#credits`, `#privacy`; on the Glossary `#letters`, `#letter-x`, and every id of a term or another name.

## Rulings (orchestrator, 2026-12-25)

These are errata to the frozen design, and the builder follows them over the prototype.

- **R1: change both sentences**, with the replacements proposed below. Accuracy outranks an approved word; the owner is told with the job's result.
- **R2: as proposed**, and B45 makes the one laptop function, so B46 and B48 both start from it. B48 removes nothing from `src/lib/about.ts`; B49 does. B45 takes the per-page stops and heights out of the shared chrome specs.
- **H1 to H16: the answers given are the ruling.**

## Holes that need the orchestrator's ruling

- **R1. Two of About's sentences are not strictly true.** (`about.src.html`, notes n2 and n4; the owner approved these words.) Each is traced in the table below.
  - n4, "If one is changed later, its check no longer counts, and the site can't be built until it passes again." After a near-pass, a targeted re-check judges only what changed and what rests on it (at most 12 items), and every other item **keeps the verdict of the earlier check** (section 8, step 5.3; `checkPair` in `gate.ts`). So the earlier check still counts for the rest.
    Proposed: "If one is changed later, the site can't be built until the change has been checked and has passed."
  - n2, "A script then confirms that the passage is really there." The script looks in the copy of the source that the checker saved, not on the publisher's site, and section 8 says it "does not prove that the passage is in the section the quote names".
    Proposed: "A script then confirms that the passage is in the saved copy of that source."
  - The question: change both under the accuracy rule and tell the owner as errata, or pass them as "true in the ordinary case"? I would change both. They fit the same space.
- **R2. B46 and B48 run side by side and share files.**
  - `factCheckSentence` in `src/lib/about.ts` is imported by Home as well as About. `sourceRows` is used by About only and loses its last user.
  - The laptop with its page drawn is built twice, in `d27/home.data.mjs` and `d29/about.data.mjs`, from the same five parts of `drawNetMap`. The build needs one function, with the scope tag as its argument.
  - `e2e/site-chrome-stops.ts` and `e2e/site-chrome.spec.ts` pin stops and heights of these pages, and `src/lib/card-stack-guards.ts` is used by the page tests of several units.
  - Proposed: B48 removes nothing from `about.ts` (B49 does); B46 owns the laptop function and B48 starts from it, or B45 makes it; B45 takes the per-page stops and heights out of the shared chrome specs, so each unit pins its own page in its own spec.

## Holes with one right answer

- **H1. 404: a tab in the bar leaves the site.** Check 8, "`//evil.example/x` stays on this site", passes, but the prototype's rule does not deliver "the address can only be a page of this site". Measured: paste `/<tab>/evil.example/x` and press Enter, and the browser goes to `https://evil.example/x`. A text field keeps a pasted tab, `^[/\\]+` stops at it, and the URL parser then drops it and reads `//evil.example`. `/<tab>\evil.example` does the same.
  **Answer:** remove every tab, CR and LF; then trim; then the leading slashes and backslashes; add one slash; build `new URL(to, location.origin)` and go only if its `origin` is `location.origin`.
- **H2. Glossary: focus goes under the sticky field.** Check 5 says focus is always visible. Measured with Shift+Tab from the footer: 26 words at 1440 and 22 at 375 take focus fully behind the field (word 40 to 84px, field down to 102px). `.w` has a scroll margin, but the focused element is the `a` inside it.
  **Answer:** scroll padding on the root of this page, at least the field's height plus the focus ring (about 110px at 1440, 92px at 375), with no script too only if something is sticky there (nothing is).
- **H3. Glossary: a malformed address stops the script.** `/glossary#%` and `/glossary#%E0%A4%A` throw "URI malformed" in `arrive()`. On a wide screen no term opens and the right side stays empty.
  **Answer:** a fragment that cannot be decoded is an unknown one: the arriving state, no error.
- **H4. Glossary: a query with no Latin letter or digit shows the whole list.** `адрес`, `路由` and `!!!` leave the text in the field with all 105 terms below and nothing announced. The states table has no such row.
  **Answer:** only an empty or all-space field shows the list. Any other query with nothing left after evening out is "Nothing here matches".
- **H5. Glossary: punctuation at the end of a word hides the term.** `arp.` and `arp/` say "Nothing here matches"; `arp?` works. The underline has the matching fault: `round trip` finds Latency through "round-trip" and `wi fi` finds "Wi-Fi", and neither is underlined, against "The typed word is underlined in the open one".
  **Answer:** drop `.` and `/` at either end of a query; look for the underline with the same evening-out as the search, letting a space match a hyphen or a run of spaces.
- **H6. Glossary, below 1000px: closing a word near the end of the page moves it.** Check 4 says "Choosing a word never moves it on the screen", and the table says a second press closes it and the word keeps its place. Measured at 375 with the word 120px from the top: closing URL moves it 326px, Web address 380px, TTL 228px, because the page becomes too short.
  **Answer:** when closing would shorten the page past the bottom of the window, hold the list's height until the next open, close or search.
- **H7. Glossary: Back to `/glossary` with no fragment is not described.** Measured: after UDP, Back to the bare address leaves UDP open.
  **Answer:** the address decides. A bare address with an empty field shows the arriving state (ARP when wide, nothing open when narrow). A bare address with a query in the field keeps its results. Back or Forward to a term clears the field and opens the term in the list, as the prototype does. A search is not in the address, so a shared address is always a term, a letter or the bare page.
- **H8. Glossary: clearing after Enter leaves a stale address below 1000px.** Type `arp`, press Enter, clear: nothing is open, and the address is still `#arp`.
  **Answer:** when nothing is open the address has no fragment.
- **H9. Glossary: which word is chosen is only drawn.** On a wide screen the chosen link has no state, and choosing by pointer announces nothing (`#say` stays empty).
  **Answer:** `aria-current="true"` on the chosen word's link when wide (`aria-expanded` when narrow, as in the prototype); when a pointer chooses on a wide screen, the status says "UDP is open." Enter with an empty field does nothing.
- **H10. Glossary: old and future ids.** `#letters` is published today and gone from the prototype. The page's own ids (`q`, `find`, `say`, `clear`, `hits`, `idx`, `pane`, `wire`, and `def-…`) are not in `RESERVED` in `src/lib/glossary.ts`, so a later term "Wire" would take one.
  **Answer:** `id="letters"` on the letters' `nav`; add the page's ids and the `def-` prefix to the reserved ids, with their test.
- **H11. About: "lit only if progress exists" leaves three questions.** What progress is, what shows before the script has run, and what shows with no script (the prototype shows it lit).
  **Answer:** progress is at least one lesson record in `useProgress().data.lessons`; a saved theme is not progress. The laptop is dark in the page as served and lights when the script finds a record, so it never goes out on load. With no script or blocked storage it stays dark, because nothing is kept.
- **H12. About: with storage blocked the button is hidden but the sentence says "reset it here".**
  **Answer:** the no-script sentence, "To start fresh, clear your browser data."
- **H13. Values that can be missing.** The prototype stops the build when a lesson is unchecked; copied, that breaks `npm run dev` for an author, where the gate only warns. And the Glossary's stamp can be `null`, which would leave an empty link and a stray full stop.
  **Answer:** when `checked < total`, n4's first sentence is `factCheckSentence(checked, total)`. With no stamp, the link and its full stop go.
- **H14. 404: "Same address" compares text, not addresses.** At `/what-is-htp`, `/what-is-htp#x` changes only the fragment: nothing loads and nothing is said. At `/caf%C3%A9`, typing `/café` reloads the same page. At an address that begins `//`, pressing Enter without a change goes elsewhere (`astro preview`; Cloudflare removes the second slash first).
  **Answer:** compare the built URL's `pathname` and `search` with the page's own, after the same slash rule on both; when they are equal say "Same address…" and do not go.
- **H15. 404: how the asked address is shown.** Encoded or decoded is not said, and after Back from another page the bar can hold what was typed last.
  **Answer:** `location.pathname` as it is, encoded, written only through the field's `value`: decoding would turn `%2F`, `%3F`, `%23` and `%09` into characters with a meaning. Fill it again on `pageshow`.
- **H16. Things the prototypes leave to the page shell, and checks that name the old page.**
  - Titles stay "Glossary · TechConcepts" (`BaseLayout`), not "|". Descriptions: the Glossary's and About's from the prototypes; the 404's, which has none, "That page does not exist. Head back to the TechConcepts home page or the lessons."
  - The 404 page keeps `canonical={null}` and gains no `noindex`: its status already keeps it out.
  - `BaseLayout main={false}`, since each page marks its own `main#main`; otherwise two `main` elements.
  - About's track link is `/tracks#how-the-internet-works`; "See the lessons" is `/tracks`.
  - Check 1 compares with the old page's `.gl-entry` markup in `dist`, which this unit removes. It becomes a Vitest check against `siteGlossary()`, with 105 and 48 worked out, not typed in.
  - `glossary-page.test.ts`, `about-page.test.ts` (with `about-words.fixture.json`) and `not-found-page.test.ts`, and the three e2e specs, pin the Card stack page. They are rewritten to this spec. The "Learn with definitions" group in `e2e/glossary.spec.ts` tests lessons and stays as it is.

## About's claims, traced

| Sentence | Where it is stated or enforced | True? |
|---|---|---|
| Every claim is checked before a lesson is published | The gate refuses any item without ✅ (`gate.ts`); `npm run dev` only warns | Yes |
| Every claim rests on two independent sources, or on the one standard that defines it | §8 step 1; `cited.ts` rule 4 refuses less. Watch steps, examples and analogies cite nothing: they repeat cited parts | Yes |
| Each lesson lists them under Sources, at the end of Learn | `define.ts`: the list is made from every citation | Yes |
| An AI agent that had no part in the writing | §8, step 3: a fresh context | Yes; a policy, not enforced |
| Is given only the lesson's name | §8, step 3. For a lesson in a worktree, the folder too. It then prints the claims itself | Yes |
| Opens each cited section on the publisher's own site and copies out the passage | §8, step 3; the gate needs a quote for every passing item that cites | Yes |
| A script then confirms that the passage is really there | `quotecheck.ts` reads the checker's saved copy | **Not strictly: R1** |
| Imprecise, out of date, unconfirmed or wrong; reworded, given another source or cut | The verdicts' own words; step 5.2 | Yes |
| Then a new checker looks | Step 5.3, "brand-new" | Yes |
| The report that failed is kept as it was written | Step 5.1: committed as it stands. It is in the git history, not on the site | Yes; a policy, not enforced |
| All 30 lessons have been through this | `lessonCheckCounts()`; the gate needs a quote record for each | Yes today (H13) |
| If one is changed later, its check no longer counts | A re-check keeps the verdict of every unchanged item | **Not strictly: R1** |
| The site can't be built until it passes again | `refuseOrWarn` in `registry.ts` stops the build and the tests | Yes |
| Which lessons you started and finished; Light or dark theme; Practice answers not saved | `store.ts`, `theme.ts`: the only keys. The record also holds the furthest step and the time last opened, which "so you can pick up where you left off" covers | Yes |

## Attack cases

Each is the setup, then what a right build does. "Both" is 1440 by 900 and 375 by 812.

### Glossary

**Check 1, the words**
- G1. For every item of `siteGlossary()`: name, other names, each meaning's label, text, track names, and each source's name, `href`, `title` and `aria-label` equal the data. Change one letter of one definition in the page: red.
- G2. The five terms with two meanings show both, in order, each under its label with its own sources and tracks. A build that reads only `definitions[0]` fails on Plain text.
- G3. The 27 terms with a definition and no track have no empty "Described in" for it; Network address has the line under each meaning that has tracks and only there.
- G4. "1 source" for one, "3 sources" for three; a link opens in a new tab and names all its places.
- G5. No ids repeat on the page, the header's, footer's and drawing's included.
- G6. A fixture with a null stamp shows the lead with no link and no doubled full stop (H13).

**Check 2, the filter** (both)
- G7. `arp`, `ARP`, ` arp `, `arp.` and `arp?` open ARP with no other key (H5).
- G8. `transmission control`, `transmission  control`, `time-to-live`, `tld`, `plaintext`, `dhcpack`, `macaddress` open TCP, TCP, TTL, Top-level domain, Plain text, ACK, MAC address.
- G9. `ttl` and `plain text`: "1 term", and the open definition shows both meanings.
- G10. Order: `ip` gives IP, IP address, IP header, then Cipher suite, then definitions. `layer 3` opens Network Layer and shows "Layer 3" beside it.
- G11. One letter searches names only: `q` gives 4 terms and no "Used in the definition of".
- G12. `browser`: "No term has that name, but these definitions use it", Certificate authority open, the word underlined in it. `round trip`: Latency open and "round-trip" underlined (H5).
- G13. `blockchain`, `адрес`, `路由`, `!!!`, `tcp/ip`, `constructor`: the empty state, the typed text quoted, and nothing open. Three spaces: the whole list (H4).
- G14. `<b>x</b>` and `<img src=x onerror=…>` show as text; no element is made and nothing runs.
- G15. 400 letters with no space: the message wraps, no sideways scroll at 320.
- G16. The empty state's button says the real number of terms, brings the list back and puts focus in the field.
- G17. Fast typing `a`, `ar`, `arp`, then deleting it: exactly one definition is open at each moment, and every definition is back under its own word at the end.

**Check 3, addresses, Back and Forward** (both)
- G18. Every id the page publishes today still lands: each term, each of the 48 other names (its term opens, the word in view and not behind the field), each `#letter-x`, and `#letters` (H10).
- G19. `#%`, `#%E0%A4%A`, `#nope`, `#constructor`, `#letter-q`: no page error; ARP open when wide, nothing open when narrow (H3).
- G20. UDP, then TCP, then Back: UDP open and in view, `#udp`. Back again to the bare address: the arriving state (H7). Forward: UDP.
- G21. Type `address`, choose the third result, Back: the results are still there. Forward: the field is empty and the term is open in the list.
- G22. Typing takes the fragment off the address without adding an entry: `history.length` does not grow by letters.
- G23. Press TLD: Top-level domain opens at the grey word's own place, and the address is `#top-level-domain`.
- G24. From About, Back returns to the term that was open.
- G25. Narrow: open ARP and press it again: closed, and the address has no fragment. Same after Enter and clear (H8).
- G26. Command-click, Control-click, Shift-click and middle-click on a word do what the browser does with a link; the page does not change.

**Check 4, the word keeps its place**
- G27. Every one of the 153 words, opened after another word above it: moved under 2px, at 1440, 1000, 375 and 320.
- G28. Narrow, near the end of the page: open URL, scroll it to 120px, press again: moved under 2px (H6).
- G29. The same with smooth scrolling not set on the root: the correction is instant.

**Check 5, keys and focus** (both)
- G30. In the field: Enter puts focus on the open definition and the address on its id; Down goes to the first word of what shows; Escape clears, and with an empty field does nothing.
- G31. Enter on a word: wide, focus goes to the definition and Escape returns to the same word, a grey one included; narrow, it opens and focus stays.
- G32. Left and Right at the first and last word stop there. In the field they move the caret.
- G33. Shift+Tab from the footer to the field: no focused word is behind the field at any stop (H2). Tab down: the same.
- G34. The status says "11 terms match. ARP is open.", "1 term matches. …", and "No term has that name…", and is empty when the field is cleared. The chosen word is exposed (H9).
- G35. Focus in an open definition, then the window goes from 1200 to 900 and back: the same term is open, once.

**Check 6, no script** (both)
- G36. 105 definitions are readable, both meanings included; no field, no theme switch, no empty right side. A letter, `#ttl` and "TLD, see Top-level domain" land.
- G37. The page as served does not flash the full dictionary before the script runs.

**Checks 9, 10, 11**
- G38. Every term opened with every source list open: no sideways scroll at 320, 375, 999, 1000 and 1440.
- G39. ACK at 1000 by 700, both source lists open: the definition scrolls in its own box and its last link can be reached by keyboard.
- G40. Touch at 375: words, letters, the clear button, "3 sources" and each source link are at least 44 by 44.
- G41. Reduced motion: the wire is there at once. The wire goes when its word is under the field and comes back.
- G42. Contrast holds for a definition over its pool and for the underlined word, in both themes.

### About

**Check 7, reset**
- A1. Reset progress, then: focus on the question; Tab to Reset, Tab to Cancel. Cancel and Escape both close it, clear nothing, say nothing, and focus the button. Escape with focus on Reset does the same.
- A2. Reset with saved records in **both** `techconcepts:v2` and `techconcepts:v1`: both are gone, `techconcepts:theme` stays, "Progress cleared" is announced, focus is on the button, the laptop is dark. A build that only draws the change fails on a reload.
- A3. Load with one lesson started: lit. With no record, with only a theme, and with a lesson only opened at its Overview: dark (H11). It never lights and then goes out during a load.
- A4. Reset in another tab: this tab's laptop goes dark.
- A5. `localStorage` that throws: no button, no page error, the laptop dark, and the sentence does not say "reset it here" (H12).
- A6. After "Progress cleared", press Reset progress again: the message goes, the question comes.

**Check 7, addresses**
- A7. `#what`, `#facts`, `#how`, `#lessons`, `#privacy`, `#progress`, `#credits`, loaded directly and with JavaScript off: the part's heading is in the window, or the page is at its foot. Both.
- A8. The Glossary's stamp and a lesson's or Home's link to `/about#facts` land on "Every claim is checked…".

**Words**
- A9. The lesson count, first track and coming tracks change with the content: with a fixture of one coming track the sentence is "One more track is on the way". "Threat & Vulnerability Management" shows one `&`, not `&amp;`.
- A10. With `checked` below `total` the page does not say "All … lessons have been through this" (H13).
- A11. The analytics sentence is there with a token, under the saved list, and absent with none or with spaces.
- A12. The track link goes to `/tracks#how-the-internet-works`, not to the old address.
- A13. The DHCP source list, the three parts of a lesson and the note on example addresses are gone; the credits' words are the prototype's.

**Checks 6, 9, 10, 11**
- A14. No script: no Reset, no theme switch, "To start fresh, clear your browser data." once, both arrows show, no claim is drawn.
- A15. Reduced motion: no claim moves. Otherwise one claim moves once, not again after scrolling away and back.
- A16. 1159 and 1160, 999 and 1000, 699 and 700: words never overlap the desk, the cable or each other, and nothing goes sideways. Also 1160 by 700 and 1800 wide.
- A17. The two wires end at the laptop and the third goes nowhere, after a resize from 1440 to 375 and after the fonts load.
- A18. The cables, the wires and the desk are silent to a screen reader; the saved list reads as pairs.

### 404

**The page is served**
- N1. `/nope`, `/a/b/c`, `/glossary/nope`, `/networking/nope`, `/About`, `/_astro/nope.js`: this page, status 404. Measured today under Cloudflare's rules: yes for all. `/%` and `//evil.example/x` are first sent (307) to a clean address on this site, then get this page. `astro preview` answers 500 to `/%E0%A4%A`; that is the test server, not the site.
- N2. At `/a/b/c` the styles, fonts, script and all links work: every address is from the root.

**Check 8, the bar and Enter**
- N3. At `/how-the-internet-works/what-is-htp` the bar holds exactly that. Fix it to `what-is-http`, Enter: the lesson opens.
- N4. Typed, then Enter, each stays on this origin: `//evil.example/x`, `///evil.example`, `/\evil.example`, `\\evil.example`, `/<tab>/evil.example/x`, `/<tab>\evil.example`, `<tab>//evil.example`, `https://evil.example`, `javascript:alert(1)`, `/..//evil.example`, `@evil.example` (H1). Test the address the browser ends at, not the text in the field.
- N5. At `/%09/evil.example` and `/%2F%2Fevil.example`: the bar shows them encoded, and Enter after adding one letter stays here (H15).
- N6. At `/%3Cimg%20src=x%20onerror=alert(1)%3E` and at `/"><script>…`: no element is made, nothing runs, and the path is nowhere in the page but the field's value.
- N7. Nearest things to accept: `glossary`, ` /glossary `, `/glossary#arp`, `/about/` and an empty bar go to the Glossary, the Glossary, ARP, About and Home.
- N8. Enter with no change; with spaces round it; with `#x` added; with the decoded form of an encoded path: "Same address. Change it, then press Enter.", no load, focus in the bar. Twice: announced twice. Typing clears it (H14). `?x=1` added is a new address and goes.
- N9. A path of 3,000 letters: its end shows, no sideways scroll, the page's height does not change; Home and End work in the bar.
- N10. Go to Home, then Back: the bar holds the address asked for (H15).
- N11. 1440 by 900: no vertical scroll in both themes with the real header and footer, and with "Same address" showing. The prototype is exactly 900, so one more pixel fails.

**Checks 5, 6, 9, 10**
- N12. No script: no bar, no key, no "Fix it above and press Enter."; the heading, both links and the lesson link are there.
- N13. Below 720px the domain is not shown and the field is still named "Address on this site techconcepts.app".
- N14. Tab: bar, Enter, Go to Home, See the lessons, the lesson. Focus is visible on each in both themes. Space and a click press the Enter key too.
- N15. The lesson's number, title and address come from `startLesson()`, not from the page.
- N16. The words over the light keep 4.5:1 in both themes at 375, 999, 1000 and 1440.

## Worth knowing

- With JavaScript on but the page's script blocked, the Glossary shows words whose definitions stay hidden, because `js` is set in the head. The site accepts the same on Home today.
- Below 1000px a word chosen at the very bottom opens below the window (NAT at 752 of 812: its definition starts at 796). That follows from "the word keeps its place".
- The Glossary's stamp leads to About's `#facts`, which speaks of lessons and never says that definitions go through the same check. They do (section 8, "A glossary group"). True as it stands; a word for the owner another time.
- At 1024 by 768 and 1440 by 700 the 404 page is 768 and 883px tall; only 1440 by 900 is promised.
