# D31: the Network pane, one beat at a time (HTTP)

The owner, 2026-12-25: "Keep the overall look of the current Lesson page and only modify the animation under the Network pane." Designed in the page itself: `/how-the-internet-works/what-is-http?step=1..5`. Nothing outside the pane changes, nor does the Sequence view.

## What was added, and what each part is for

| Part | What it answers |
|---|---|
| **The message's words**, upright, moving under the block on a level clear of the laptop, the web server and every name, with the event log's mark and colour | What is being sent? Is it a request or a reply? |
| **One line**, under the map or beside it: the mark and its word, who sent it to whom, which message of how many, then the event's own log sentence. Step 1 shows the step's idle sentence. | What is happening? |
| **Your browser**, a small window joined to the laptop by a callout line: the address typed, the IP address and the connection, then the HTML as text, the page drawn, its logo. Its edge lights orange for a moment, only when its content changes. In step 5 the file being fetched is underlined in the HTML, and the empty logo space is outlined. | What changed? |
| **Stepping back**: the resolver, or the web server, at 38% when no message of the step touches it; its words go muted | Which parts matter now? |

One end is lit at a time: the sender until its message has left, then the receiver. The tiny carrier word under the block is off. The block, its trail, the lit connection, the cables and the plates are as they were.

## Beats, at 1×

Each message: **1.0 s** at the sender, to be read; **1.47 s** (resolver) or **1.57 s** (web server) on the way, as today; **0.65 s** at the receiver; **0.25 s** fading as it is taken in; then **1.1 s** to see the change, or **0.4 s** when the browser has nothing new to show. The reply sets off after that.

| Step | Messages | Before | Now |
|---|---|---|---|
| 1 Client Request | none | still | still, and the pane says why |
| 2 DNS Resolution | LOOKUP, ANSWER | 3.8 s | 8.2 s |
| 3 TCP Connection | SYN, SYN-ACK, ACK | 6.0 s | 13.0 s |
| 4 HTTP Exchange | GET /, 200 OK | 4.0 s | 8.4 s |
| 5 Render Page | GET /style.css, 200 OK, GET /logo.png, 200 OK | 8.1 s | 16.9 s |

The speed control divides every part. A settled step is drawn from the same state as the play's end.

## Sizes

**Two arrangements.** Where there is height, the window and the line stand under the map: the window 308px, the line in the rest, 720px at most. In a short, wide pane they stand in a column on its left, by the laptop: the line over the window, 176px wide and up to 300px where the map leaves room. The one that gives the larger map wins, worked out for the lowest the pane gets in the lesson, so they never change sides.

**The map holds still.** The files table under the pane takes height as it gets rows, so the map is set from a step's start for the lowest the pane will be in that step. It may change between steps 4 and 5, when the reader moves on.

The map's width, in px, steps 1 to 4 / step 5:

| Window | Pane, step 4 / 5 | Before D31 | Round 1 | Now |
|---|---|---|---|---|
| 1232×675 (the app's own browser) | 602×216 / 156 | 375 to 392 / 283 | 296 to 319 / 188 | 451 / 369 |
| 1280×720 | 650×261 / 201 | 457 to 473 / 365 | 413 to 436 / 280 | 506 / 486 |
| 1280×800 | 650×333 / 273 | 587 to 604 / 495 | 587 to 603 / 467 | 506 / 506 |
| 1366×768 | 715×309 / 249 | 544 to 560 / 452 | 537 to 560 / 405 | 581 / 581 |
| 1173×719 | 543×260 / 200 | 455 to 471 / 363 | 410 to 433 / 278 | 384 / 384 |
| 1440×900 | 769×498 | 769 | 769 | 769 |
| 768×1024 | 768×369 | 668 | 669 | 669 |
| 375×812 | 375×235 | 375 | 368 | 371 |
| 375×667 | 375×186 | 337 | 241 | 270 |
| 320×568 | 320×152 | 276 | 182 | 177 |

- **1440×900 and 768×1024** keep the map and its callouts where they were.
- **In panes under 360px tall** the places keep their names alone, at 12px, and the web server's stands over it, as the laptop's and the resolver's do. In the smallest (375×667 and 320×568) the internet has only the name on its plate.
- **Moving words:** on one level, 172 units down the map, to and from the web server; to and from the resolver they follow the message up once clear of the laptop. 14px, or 12px on a map under 0.64 of its own size.
- **HTML:** three lines at 1440 and 768. Elsewhere the link's tag takes two lines, broken at its space, and the heading goes where there is no height for it. Both files are always named.
- **320 wide:** "IP address" reads "IP", the mark stands without its word, and the count follows the sentence.
- Type is 12px or more: the sentence 16px, 14 in the column, 13 on a phone, 12 at 320. Lowest contrast measured, 5.1:1.
- The laptop's callout is its name and address; the window says what its status line did.

## Reduced motion and screen readers

A step reached by hand lands settled, as today, with the last message's line and the browser's state. Replay and Play all show each message still at its sender, then still at its receiver, for the same times. Nothing travels, fades or flashes. The map keeps its description; the window is one image, "Your browser, at http://example.net: the page as HTML." The line and the moving words are hidden from screen readers, because the live region and the log already say them.

## Strings written here

- "Your browser", "IP address", "not known yet", "Connection", "not open yet", "open", "IP" (at 320).
- The HTML: `<link rel=stylesheet href=/style.css>`, `<img src=/logo.png>`, `<h1>example.net</h1>`. Short, unquoted, and names the two files the lesson fetches. The real page would be longer: **please have the fact-checker read it.**
- "1 of 2", "Laptop to Web server" (the Sequence view's names joined by "to").
- For screen readers: "Your browser, at …: IP address …, connection …", "the page as HTML", "the page drawn, its logo still missing", "the page drawn, with its logo".

## For another lesson to take it

The switch is one line, the unit's id in `src/scenes/beats.ts`. It is not a lesson field, because the fact-check's fingerprint covers every field in a lesson. The words, the line, the beats and the stepping back then work for any network-map lesson. The window is HTTP's own: a lesson that ends in something else needs its own panel in `SceneBeats.tsx`, and one with no page needs none. Dropped, broadcast and parked messages still play the old way.

## Still weak

- **1173×719 and 1280×800, steps 1 to 4:** the map is smaller than before D31 (384px from 455, 506 from 587), because the column takes width there. Step 5 is larger than it was at both.
- **`e2e/figure-floor.spec.ts` fails for HTTP at 1280×800, and passed before D31.** It asks for 603px and reads the map as step 5 opens. The map was 604px then, and shrank to 495 as the table got its rows; now it is 506px from the step's start to its end. A map that holds still cannot meet that floor in this pane. The floor for HTTP needs a decision: 506, or the size at the step's end for every lesson.
- **`e2e/controls.spec.ts`, "12 and 13", runs out of time**, and passed before D31: it plays step 3 twice, which now takes 26 s, inside the default 30 s. It needs a longer limit; what it checks still holds.
- **320×568:** the map is 177px wide. Everything on it can be read, but it is small.
- **In the column** the window has no room for the words "Your browser": its address, and the line to the laptop, say whose it is.

## Checks a build must pass

`src/scenes/drivers/net-map.beats.test.ts` and `src/lesson/SceneBeats.test.tsx`: only HTTP is on; the beats' times; sender, then receiver, then the change; the play ends on what `show` draws; reduced motion; an abort; each settled step's words; the pane's fit at twelve sizes: the words' level, the HTML whole, the larger map beside the column; and the map's place as the table gets its rows. The recorded timings and drawings of every net-map lesson (`net-map.durations`, `net-map.snapshot`) pass unedited. `net-map.snapshot` needed about 150 s on a busy machine, over its own 120 s limit, so it was run with a longer one.

## Errata from the build review (2026-12-25)

- The connection is "open" as the SYN-ACK arrives, not the ACK (RFC 9293 §3.5, §3.10.7.3).
- A pane that cannot hold the whole window has none of it: the line and the map carry the step ([d32-beats.md](d32-beats.md), "A pane too short for the window").
- The panel's own wiring has tests: `src/lesson/ScenePanel.beats.test.tsx` and `e2e/beats.spec.ts`.
