# Job 31: the whole site redesigned, "Press Enter"

Started 2026-12-25. The last plan (job 30) is in git history. **Status: the owner approved D27, D28 and D29 on 2026-12-25 ("Build it"), after one change: the track switcher's sagging, dotted lines became two equal, straight bars. The design is frozen. The build is on the branch `redesign`, cut from `revamp`.**

**Where it stands (2026-12-28): live.** `main` and `revamp` on `origin` were moved forward to `redesign` at `8a33415` on the owner's word (direction 2.173).

- **Built, reviewed and merged:** B45 to B49; J1, all eight batches of the wording; D31 to D35, so all thirty lessons play one beat at a time; F31 to F34.
- **Tested on the finished build:** 2,868 unit tests, CI's end-to-end pass, and the tablet and reduced-motion projects; every test passes (the five that needed a sturdier test are in `team.md`). F33 then ran the tests in Playwright's WebKit and Firefox too (2026-12-28). No real Safari, no release Firefox, no phone and no real screen reader was used.
- **Left:** the owner looks at the finished site, with the list below. **Ready to publish since 2026-12-28:** the full end-to-end set ran on a build of `bc06cc2`: 3,850 passed, 6 failed, both tests at fault (stripes that only the dark theme's words are lost on; a scroll that reduced motion does not make), mended and green in every project. No address or glossary link of the live site is lost, no link is broken, Cloudflare's dry run takes the build, and the commits hold no secret. Published the same day. The portfolio session has been told; its copy is served by `node .superpowers/preview/start.mjs` at http://localhost:4600.

### Where the build differs from the approved designs, for the owner

- **Home:** 37px more height under the board at 1000 wide; the message slip wraps at 320; with enlarged text some names are hidden and the board has two columns; the leaders are a darker orange in light; on a phone at 200% a key press within half a second of Enter stops the page following, and so does Enter pressed within a tenth of a second of an arrow key.
- **Lessons:** carries on in the track last used; "You stopped at Learn" where the count would say step 6 of 5. A phone on its side scrolls.
- **Glossary, About, 404:** a long name is set smaller so it stays whole; About corrects two sentences; the 404 page's bar leaves out the query.
- **Header:** with enlarged text its links wrap to a second row; on the Lesson page it is 69px.
- **Animations:** steps last longer, since each message is held to be read. No small window at some sizes, UDP and TLS on a phone on its side among them; under 300px high the line and the map are cut; on the smallest maps three server names touch the resolver's plate; HTTP at 1133x670 has a smaller map in steps 1 to 4; the smallest phones have no names on the last eight drawings; at 568x320 the top 2px of Firewalls' line is cut.
- **Safari:** draws no blur on parts of an SVG, so the drawings' plates have a hard shadow and the wires and lamps no glow. It reads well; mending it means redrawing the approved art.
- **Firefox:** breaks a quick fact after a slash ("image/ png"); does not scroll a focused row or button that is already partly in view, so it can stand cut at the window's edge; on Lessons, by keyboard, the name over the drawing of the last few lessons goes under the header.
- **Words:** DHCP's badge says layer 7; sections are named after their parts.

## What the owner asked for

2026-12-25, with a screenshot of the HTTP lesson page: "Currently the only tab I really like is the track lesson's page attached. Overall I think the current design feels too blocky and kind of dull. I want you to do a complete redesign in your own style of how you would design this project if starting from the beginning based on its overall concept. Change the presentation, wording, layouts, pretty much everything. Keep the user experience in mind as you design."

This reopens the Card stack look (direction §9), the page layouts and the page words. It keeps the Lesson page.

## What is wrong today, from the built site

1. **One shape, everywhere.** Home, Tracks, a track, the Glossary and About are all the same 2px outlined box. The track page is 14 identical boxes in a column. Nothing on a page is more important than anything else.
2. **No light and no motion.** The Lesson page has a lit scene, lines that point at things, and messages in colour. The other pages took the figures, removed the glow and put them in frames.
3. **Heavy condensed headings** make every page shout in the same voice.
4. **Acronyms first.** A beginner choosing a lesson reads HTTP, TCP, UDP, IP, DNS: a list of words they came here because they do not know. The plain words are there, small and grey, underneath.
5. **Two pages to choose one lesson.** Tracks, then a track, then the lesson; and five links in the header, two of which are places on other pages.

## The idea

**You press Enter, and a lot happens before the page appears. The site is that moment, slowed down.**

Everything follows from the Lesson page's best quality: a lit scene, with words that point into it.

### Rules of the look

1. **Light, not boxes.** No outlined cards, no index tabs, no offset shadows, no stacked paper. Things are grouped by space, by a field of colour or by a pool of light under them.
2. **A line always points at something or carries something.** A leader from a word to a part, a cable carrying a message. A line never merely frames. (A hairline between rows of a real table or list is allowed; use few.)
3. **Plain words first, then the name.** Everyday words are large, in Atkinson Hyperlegible Next. The technical name follows in Atkinson Hyperlegible Mono. "Names into numbers", then `DNS`. This is the site's own teaching order, made visible in type.
4. **Barlow Semi Condensed leaves these pages.** Headings are Atkinson Hyperlegible Next, large, tight (about -0.035em), weight 400 to 600, never condensed, never all capitals. The Lesson page keeps its own type.
5. **Colour carries the chapter.** The four pairs in a network cable are orange, blue, green and brown. Orange keeps its meaning: do this, you are here. A chapter's scene is lit from below in a colour of its own, drawn from the pairs and the lesson colours, so scrolling through the lessons feels like walking past lit windows. Colour is never the only signal.
6. **Curves come from cable.** Where a page needs a gesture, it is a cable: it sags, bends and arrives somewhere.
7. **Motion is a message moving.** One thing travels at a time, and it means something. No fade-up on scroll, no hover lifts on everything. Under reduced motion the settled state shows at once.
8. **Both themes are designed.** Dark is the Lesson page's night: charcoal with a glow under the scene. Light is day: cool white, porcelain figures, and colour that is really there, not a tint nobody sees.

### Pages

- **Header:** the mark and name, three links (Lessons, Glossary, About), the theme switch. No strip, no frame, no second Start button. On a phone the three links fit without a menu if they can.
- **Home** is the moment itself. An address bar with `example.net` and an Enter key you can press. Pressing it plays lesson 1's five steps on the network map, large and unframed, bleeding off the page. Below: what a lesson is, shown on a picture of the real Lesson page with leaders pointing at its parts; the way in to both tracks; one real sentence followed to the document it comes from.
- **Lessons** (`/tracks`) replaces Tracks *and* the two track pages: every lesson on one page, in chapters, plain words first, with the scene for the lesson in view beside the list. The two old track addresses lead to their part of this page.
- **Glossary:** a page to look something up in, fast. Quiet, typographic, with a filter that works as you type and the full list with no script.
- **About** and **404:** the same voice, much shorter.
- **Lesson:** its layout, scene, log and words stay. It gets the new header, and nothing else unless the owner asks.

### What still binds

Accuracy: lesson words, glossary definitions, numbers and claims are checked, so they are copied, not rewritten. New words describe the site or invite the reader; they state no new fact about technology. No time figures. No exam tags on Home. No Continue link on Home. No scores, streaks or game words. No invented numbers, quotes or people. WCAG 2.2 AA in both themes; 375px and 1440px together; every page readable with JavaScript off; a page's HTML at most 250 KB gzipped.

## Settled while designing

- The reader is a young adult or adult who is new to IT (the owner, 2026-12-25). The lesson wording has its own job, on the branch `claude/lesson-voice-audit-66c317`; its HTTP and TCP rewrites are approved as a pilot.
- Home and Lessons show the audit's **draft** purpose lines and part names (`prototypes/d27/drafts.mjs`). They are not fact-checked, and those beyond HTTP and TCP wait for the owner.
- At build time: re-pick Home's captions and retake its lesson captures once HTTP's new words have passed; hide the theme switch when there is no script (`system.css`); a shared lesson finished once counts in both tracks, as today.
- For the owner: About says the checker is an AI agent, which today's page does not.

## Units

| Unit | Phase | Owner | What | Check |
|---|---|---|---|---|
| D27 | design | designer | The look (tokens, type, header, footer) and Home | The prototype at 375 and 1440, both themes, every state |
| D28 | design, after D27 | designer | Lessons, one page for every track | The same |
| D29 | design, after D27, beside D28 | designer | Glossary, About, 404 | The same |
| Gate | | owner | Approve, or say what to change | |
| D30 | design, dropped | designer | The HTTP lesson drawn from scratch as large pieces of text (`prototypes/d30-http.html`). The owner, 2026-12-25: "Looks very unintuitive and hard to follow what is going on." | none |
| D31 | design, in the page | designer, branch `redesign-network` | **The animation in the Lesson page's Network pane**, HTTP first (the owner, 2026-12-25: "Keep the overall look of the current Lesson page and only modify the animation under the Network pane"). The page, its panels, its type and the map's drawing stay. What moves changes, so a reader can follow it: words on a message that can be read, one thing at a time, a line that says what just happened, and a result that shows on the laptop. Built on the real page, for HTTP alone, and shown to the owner there. The other lessons, and the drawings on Home and Lessons, wait for the owner's yes | **approved** by the owner, 2026-12-25 (2.170); build review 1: FAIL (the window said "not open yet" after the SYN-ACK had landed; it is cut in panes under about 149px; its wiring has no test). Fixed on `redesign-beats` with D32, which lands it |
| J1 | join, the orchestrator | orchestrator | **The wording branch into `redesign`, a batch at a time** (**owner**, 2026-12-25: "Yes, add them and future batches, start batch 4"). HTTPS, TLS/SSL, SSH, SMTP, POP3 and IMAP at `835e017`; each later batch once it has passed | every lesson's fact-check report passes, its tests are in, and the content tests pass on `redesign` after the merge |
| D32 | design, in the page | designer, branch `redesign-beats` | **The beats for the seven lessons whose words have passed:** TCP, HTTPS, TLS/SSL, SSH, SMTP, POP3, IMAP. One system, not seven: what each one's panel shows, and a pace for steps of up to ten messages. With it, the map's callout under the DNS resolver says "turns names into IP addresses", as the reworded lessons do, where it now says "numbers" | the orchestrator watches each; shown to the owner as a batch |
| D33 | design, in the page | designer | The same for UDP, IP, DNS, DHCP, ICMP and FTP, once their words pass (the wording session's batch 4) | as D32 |
| D34 | design, in the page | designer | The same for Networking's eight lessons on the network map (ARP, NAT, Packets, Ports, Proxies, Router, TCP and UDP, VPN), once their words pass | as D32 |
| D35 | design, in the page | designer | Networking's eight lessons with drawings of their own (DHCP, Firewalls, IP address, Load balancers, MAC address, OSI model, Subnetting, Switch), once their words pass. What carries over is the pace and the line (one beat at a time, each with its own sentence), for messages, looks in a table, notes and the lessons' own kinds of beat. Their drawings stay, and already show each device's state beside it, so there is no window unless a step needs one (decided 2026-12-26) | as D32 |
| B45 | build | builder | **The shell.** `prototypes/d27/system.css` becomes the site's stylesheet for every page but the Lesson page; the new header and footer on every page that has them; the Lesson page gets the new header and nothing else; the theme switch goes when there is no script | `site-chrome` and lesson specs |
| B46 | build, after B45 | builder | **Home** (D27) | Home's specs |
| B47 | build, after B45, beside B46 | builder | **Lessons** (D28) at `/tracks`; `/how-the-internet-works` and `/networking` redirect to its two parts; every link to a track page follows | tracks, track-page and lesson specs |
| B48 | build, after B45, beside B46 | builder | **Glossary, About, 404** (D29) | glossary, about, not-found specs |
| B49 | build, after the rest | builder | **The sweep.** Card stack and whatever nothing uses goes; `docs/direction.md` sections 6, 9 and 11 and `PRODUCT.md` say what is built | `npm test`, `npm run build`; then CI's end-to-end pass |
| F31 | done, B49 and batch 8 | the sweep's builder | **Two lines run off the screen on a phone (375px)**, both there before the redesign and found by the wording session: the quick facts in TLS/SSL's Go deeper, where a long technical name cannot wrap, and a line in Switch's Learn. The first is a fix in the shared lesson styles, so it waits for the wording branch to land | no sideways overflow at 375 and 320 on any lesson |
| F32 | done, B49 | the sweep's builder (B49) | **The header scrolls sideways with enlarged text:** at 125% at 320px and at 150% at 375px (the 404 page's reviewer). Its links should wrap or close up instead | a test at 320 and 375 with the root text at 200% finds no sideways scroll on any page |
| F33 | merged 2026-12-28 | builders, reviewers, the orchestrator | **The new pages in Safari's and Firefox's engines:** every end-to-end run so far is Chromium's. Home, Lessons, Glossary, About, the 404 page and one animated lesson, at 375 and 1440, both themes: they draw as in Chromium, Back restores them, the script throws nothing | a WebKit and a Firefox pass over the six pages, looked at |

### Rulings for the build

- **Words come from the content**, never from the prototype's draft map (`prototypes/d27/drafts.mjs`). A purpose line or part name shows as `src/content/` has it on the day; the layout must hold both the present lines and the drafts, up to 40 characters.
- **Home's captions** are picked from lesson 1 by something a rewording cannot silently shift (HTTP is being reworded on another branch): a pick that no longer fits fails a test that names it.
- **Addresses stay.** Lessons is served at `/tracks`; lesson addresses do not change; old track addresses redirect through `astro.config.mjs` `redirects`, as `/networking/how-the-internet-works` does already.
- **Progress storage stays** as `src/progress/` has it. No key, shape or migration changes.
- **The Lesson page** keeps its styles, tokens, type and words. Its breadcrumb's links follow the redirects' targets; its words stay.
- Review switches in the prototypes (`?theme`, `?at`, `?progress`) are not built.
- A prototype's markup and script are a reference for behaviour and size. The build uses the site's own content, components and drawing functions.
- Diffs are read against `redesign`: `git diff redesign...<branch>`.

Errata, spec reviews and build reviews follow `CLAUDE.md`. The fact-checker is not needed while the lesson words are untouched; a page sentence that says something about technology goes to the analyst first.
