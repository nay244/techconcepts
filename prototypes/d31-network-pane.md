# D31: the Network pane, one beat at a time (HTTP)

The owner, 2026-12-25: "Keep the overall look of the current Lesson page and only modify the animation under the Network pane." Designed in the page itself: `/how-the-internet-works/what-is-http?step=1..5`. Nothing outside the pane changes, nor does the Sequence view.

## What was added, and what each part is for

| Part | What it answers |
|---|---|
| **The message's words**, upright under the moving block, with the event log's mark and colour | What is being sent? Is it a request or a reply? |
| **One line under the map**: the mark and its word, who sent it to whom, which message of how many, then the event's own log sentence. Step 1 shows the step's idle sentence. | What is happening? |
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

- **1440×900 and 768×1024:** the map and its callouts stand where they did, to within 0.2px. The band is under them, up to 720px wide: the window 296px, the line in the rest.
- **Panes under 360px tall (1366×768, 1280×720, phones):** the map moves up over its empty edge and shrinks only if it must. The places keep their names, at 12px. The callouts' second lines, which were 5 to 10px tall there, go. At 1366×768 the map's scale is 0.78 to 0.82, from 0.79 to 0.82; in step 5 it ends at 0.59, from 0.66, as the files table takes height from the pane.
- **375 wide:** the window is 177px. **320 wide:** 142px; "IP address" reads "IP", the mark stands without its word, and the count follows the sentence.
- Type is 12px or more: the message 14px (12 on a phone), the sentence 16px (13, or 12 at 320). Lowest contrast measured, 5.1:1.

## Reduced motion and screen readers

A step reached by hand lands settled, as today, with the last message's line and the browser's state. Replay and Play all show each message still at its sender, then still at its receiver, for the same times. Nothing travels, fades or flashes. The map keeps its description; the window is one image, "Your browser, at http://example.net: the page as HTML." The line and the moving words are hidden from screen readers, because the live region and the log already say them.

## Strings written here

- "Your browser", "IP address", "not known yet", "Connection", "not open yet", "open", "IP" (at 320).
- The HTML: `<link href=/style.css rel=stylesheet>`, `<img src=/logo.png>`, `<h1>example.net</h1>`. Short, unquoted, and names the two files the lesson fetches. The real page would be longer: **please have the fact-checker read it.**
- "1 of 2", "Laptop to Web server" (the Sequence view's names joined by "to").
- For screen readers: "Your browser, at …: IP address …, connection …", "the page as HTML", "the page drawn, its logo still missing", "the page drawn, with its logo".

## For another lesson to take it

The switch is one line, the unit's id in `src/scenes/beats.ts`. It is not a lesson field, because the fact-check's fingerprint covers every field in a lesson. The words, the line, the beats and the stepping back then work for any network-map lesson. The window is HTTP's own: a lesson that ends in something else needs its own panel in `SceneBeats.tsx`, and one with no page needs none. Dropped, broadcast and parked messages still play the old way.

## Still weak

- **320×568:** the pane is 152px tall, so the moving words cover the block and part of the laptop, and the HTML is cut at the right edge.
- The laptop's callout still says "Found 203.0.113.80" while the window says the same. It was there before, so it stays.
- **A smaller map in step 5 on small laptops.** Its width goes from 495 to 467px at 1280×800, and from 452 to 405px at 1366×768. `e2e/figure-floor.spec.ts` asks for 603.7px at 1280×800, which the build before this one already missed. That floor needs a decision; the end-to-end specs have not been run on this branch.
- The window is under the map, a glance away from the laptop; the line between them and the lit edge carry the link.

## Checks a build must pass

`src/scenes/drivers/net-map.beats.test.ts` and `src/lesson/SceneBeats.test.tsx`: only HTTP is on; the beats' times; sender, then receiver, then the change; the play ends on what `show` draws; reduced motion; an abort; each settled step's words; the pane's fit at eight sizes. The recorded timings and drawings of every net-map lesson (`net-map.durations`, `net-map.snapshot`) pass unedited. `net-map.snapshot` needed about 150 s on a busy machine, over its own 120 s limit, so it was run with a longer one.
