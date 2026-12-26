# D32: the Network pane, one beat at a time, for seven more lessons

TCP, HTTPS, TLS/SSL, SSH, SMTP, POP3 and IMAP of How the Internet Works take D31's approved design ([d31-network-pane.md](d31-network-pane.md)). Designed in the page itself, `/how-the-internet-works/what-is-<lesson>?step=1…`. HTTP changes only where D31's review asked for it (below); no other lesson changes, nor does the Sequence view or anything outside the pane.

## One window, eight lessons

Every lesson has the same small window, in the same seat, joined to the laptop. It has **a name** ("Your browser", "Your terminal", "Your mail app", "Your message") and **up to three rows**, a label and where that thing has got to. A value is muted while it is not there, plain while it is on its way, bold when it is done. Numbered pieces or messages are small numbered boxes. Where the lesson ends in something to look at (a page, a terminal), that takes the rows' place. A new row takes the seat of the one that goes, so the other two stand still.

A lesson is a list of changes keyed by message (`src/lesson/beats-windows.ts`): no lesson has drawing code of its own. A message that changes nothing the reader has is not in the list, and then the line and the map carry it.

| Lesson | Window | What it shows, step by step |
|---|---|---|
| TCP | Your browser, example.net: Connection, Request, Page | 1 connection asked for, open. 2 request sent, all arrived. 3 piece 1; piece 2 is lost on the way and changes nothing; piece 3 is held, and 2 is missing. 4 the missing piece is outlined as it is asked for. 5 pieces 1 2 3, then complete. 6 closing, both closing, closed |
| HTTPS | Your browser, techconcepts.app: IP address, Connection, Watcher sees | 2 the address; a watcher sees the name, then the name and address. 3 open, not encrypted; both addresses. 4 certificate received, checked; encrypted; the watcher sees which site, not the page. 5 page asked for, received. 6 the page, with a padlock and what the watcher still sees |
| TLS/SSL | Your browser: Connection, Shared keys, Server | 1 public half sent. 2 keys made. 3 certificate checked, server checked. 4 encrypted. 5 page asked for, received. 6 closing, closed |
| SSH | Your terminal, srv.example.net: Connection, Server, Login | 1 open, not encrypted. 2 methods agreed. 3 making keys, host key matches, checked, encrypted. 4 asked as alex, key allowed, signature sent, alex with a key. 5 session, then the prompt. 6 the terminal itself: `l`, `s`, and the list of files |
| SMTP | Your message, “Saturday?”: Message, Connection, Login | 1 encrypted; the message is on your laptop. 2 password sent, accepted. 3 From, To; on its way; on your server. 4 next stop: being looked up, mx.example.org. 5 the new connection, encryption asked for, encrypted. 6 on its way, on Sam's server, where it has no next stop. The line to the laptop goes once the message has left it |
| POP3 | Your mail app: Connection, Login, On the server | 1, 2 as SMTP. 3 two messages on the server. 4 on this laptop 1, then 1 2. 5 each struck out on the server as it is marked; then the server is empty and the laptop has both |
| IMAP | Your mail app: Connection, Login, On the server | 1, 2 as SMTP. 3 the list on screen, message 2 unread. 4 message 2 on screen, then read on the server. 5 still encrypted, and waiting; message 3 on the server; new mail; the list |

**A lost message** (TCP step 3) rides to where the driver has always dropped it, and stops. Until then the line gives its sentence as far as the comma, "Sends bytes 1461 to 2920."; then the whole sentence, and its mark reads "Lost on the way", as the log's legend does.

**SMTP's map** has a second server, in front of the internet. Its map comes down to 300 units so that server and its name are in the pane; whichever servers a step does not touch step back.

**The connection is "open" as the SYN-ACK arrives**, in all eight lessons: RFC 9293 §3.5 (figure 6) and §3.10.7.3 put the laptop in ESTABLISHED there. The ACK that follows changes nothing in the window, and its line says "The connection is open."

**A message that is the thing itself** (SMTP's two MESSAGEs) shows "on its way" as it sets off. Every other change waits until its message has been taken in.

## A pane too short for the window

**The sentence is the lesson; the window helps.** The window is whole, with every sentence of the lesson whole beside it, or it is not there, for the whole lesson at that size. No sentence ends in "…" at any size, and each has its count.

- With the window the band under the map takes what the lesson's longest sentence needs, and at most half the pane (0.54 of it in a phone's width), and leaves a map of at least a quarter of its drawn size (three tenths beside it). Where that cannot be, the window goes.
- Without it the pane has the line and the map and nothing else. The line stands beside the map, or under it in a narrow pane, at 13px, or at 12px where the pane is lower still. Its mark is followed by the message's own word ("SYN"), by who sent it to whom where every one of the lesson's fits, and by the count. The message rides the map without its words, since the line has them. Places that step back lose their names there, so none meets the line.
- **Phones.** At 320×568 all seven are without it; at 320×640 HTTPS, TLS/SSL, SMTP, POP3 and IMAP; at 360×640 SMTP, POP3 and IMAP; at 375×667 SMTP. At 360×740, 375×812 and larger phones held upright every lesson has it.
- **At 200% zoom** of 1440×900 and 1280×720 (720×450, 640×360) no lesson has it, nor on a phone on its side (844×390).

## Pace, at 1×

A message has HTTP's beats: 1.0 s to be read, its ride, 0.65 s at the receiver, 0.25 s fading, then 1.1 s to see what it changed, or 0.4 s where it changed nothing. One the lesson marks as routine (`fast`) has shorter ones: 0.5, its ride, 0.35, 0.2, then 0.7 or 0.3 s. No beat gives less than the time to read the sentence, 450 ms and 240 ms a word. In a step that would pass 20 s, every message gives up the same share of what it has over its reading time, the time to see its change with the rest: so in the longest steps a change gets less than those 1.1 or 0.7 s. The speed control divides every part.

Seconds a step, now (before):

| Lesson | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| TCP | 13.0 (6.0) | 8.4 (4.0) | 12.5 (5.9) | 3.9 (2.0) | 8.4 (4.0) | 13.0 (6.0) |
| HTTPS | still | 8.2 (3.8) | 7.6 (3.6) | 13.0 (6.0) | 8.4 (4.0) | 11.8 (5.2) |
| TLS/SSL | 3.9 (2.0) | 4.6 (2.0) | 7.4 (3.2) | 8.4 (3.2) | 8.4 (4.0) | 8.4 (4.0) |
| SSH | 16.0 (7.6) | 8.4 (4.0) | 13.9 (6.4) | 14.9 (7.2) | 14.9 (7.2) | 16.6 (8.0) |
| SMTP | 16.0 (7.6) | 19.5 (9.3) | 20.0 (13.7) | 7.5 (3.8) | 20.0 (16.6) | 14.1 (7.5) |
| POP3 | 16.0 (7.6) | 17.6 (8.5) | 14.0 (6.4) | 15.3 (7.3) | 18.3 (8.9) | |
| IMAP | 16.0 (7.6) | 11.1 (5.2) | 16.6 (7.3) | 15.6 (7.3) | **20.6** (12.1) | |

IMAP step 5 is the one over 20 s: its eight sentences need that long to be read. The shortest message is SMTP's "Accepts the connection.", 1.2 s.

## Sizes

- **The map and the window keep one size through all the steps of a lesson.** They are set for the lowest the pane gets in any step, and stand in the middle of what a step has. They cannot keep one *place*: the table under the pane takes height as it fills, so between steps the drawing moves up by up to half of what the table took. Within a step nothing moves. The Overview has no window, so its map is larger.
- **8px of clear space** over the resolver's name, in these seven. HTTP keeps the 2px it was approved with.
- **Beside the map** the column is 224 to 300px: the line over a window 70px high. The sentence is 14px in up to three lines, 13px where the pane is too low for that, and in the lowest who, whom and count share one row (`data-line` `full`, `short`, `row`). The size is set by the lesson's longest sentence, so it holds through the lesson.
- **At the DNS resolver** the moving words keep 6px left of your mail server's name and come back under their message as they pass below it (SMTP step 4).
- **Under the map** the sentence is 16px where the map keeps its size for it, 14px where it does not (`data-line` `short`), and only then is the map smaller. The size is set by the lesson's longest sentence. The lines a sentence takes are worked out from the widths of the type's characters (`linesOf`), never fewer than the browser gives.
- **A phone:** each lesson's window is as wide as its widest row (177 to 200px at 375, 146 to 166 at 320), and the band as high as its longest sentence. Three rows at 12px; under 364px the values are in the page's own type. A long sentence, or a long "who to whom", is set at 12px with the count after it.
- **The laptop's name on a narrow map** stands over the laptop, inside the pane, in all eight lessons: on tall phones up to 375 wide (360×800) it began left of the pane, in HTTP too. SMTP's two servers under 364px: yours over the middle of its plate, Sam's under his.
- **Without the window** no name leaves the pane either. In the Overview the map is the largest whose outermost names fit, 4px in from each end (SMTP up to 340 wide). Over the line, your mail server's name moves in to 4px from the pane's end (SMTP at 320 and 330 wide).
- **A map too small for its names gives up the window** (`LEAST_MAP`): beside a window under 0.374 of its size, or 0.32 with a mailbox, and over one under 0.27 with a mailbox. So HTTP has none at 370 to 375 wide and 562 to 589 high, nor POP3 and IMAP at 360×650.
- **Names that would meet**, on a map without its window: each goes over the middle of its place, and from there as far as it must to keep 6px from the next, 4px from the pane's end and clear of the line beside the map (`ROW_OF_NAMES`). So on phones on their side, on 320×478 and in the lowest wide panes, where SMTP's map had shrunk to about 20px wide.
- **HTTP's rows** are 12px, not 13px, in a phone's window too narrow for the address at 13px (412 to 432 wide, on tall phones). Its page loses the `<h1>` line where the window beside the map is under 77px high.
- **Where SMTP's map is under a third of its size** (320 wide, 360×640, 375×667) it names only the places its step touches: five names do not fit.
- **"Your mailbox"** ends where its plate does, or it would leave a narrow pane; without the window, over a line under the map, it stands in the middle of its plate, clear of "Your laptop". Its callout has a third line, the port, and the band starts under that. On a small map the moving words keep over "The internet".
- **To and from Sam's server** the moving words keep to their level, close behind the message as it goes down his cable, so they cover neither "The internet" nor its second line, and end left of your mail server. On the smallest maps they stay over his name. His name has no lead: it ran through the letters.
- The map's callout under the DNS resolver now reads "turns names into IP addresses", everywhere the map is drawn with its second lines, Home's demo included.

## Reduced motion and screen readers

As D31. The window is one image with a name: "Your mail app, at mail.example.net: Connection encrypted, on this laptop 1, 2, on the server 1 marked, 2."

## Strings written here, for a fact-check

Every one is in `src/lesson/beats-windows.ts`, beside the message that brings it; short forms are for a phone.

- **Shared:** Connection: "not open yet", "asked for", "open, not encrypted" ("not encrypted"), "setting up encryption" ("setting up"), "encrypted", "closing", "closed". Login: "not yet", "password sent", "accepted".
- **"encrypted"** appears as the message with the lesson's own seal cue lands, never before; a unit test holds each lesson to that. HTTPS FINISHED, TLS FINISHED, SSH's second NEWKEYS, and the server's TLS HELLO in SMTP (steps 1 and 5), POP3 and IMAP. In the three mail lessons that is the server's reply, because the lesson's status says "Encrypted" there; strictly, the client has still to check the certificate and send its own Finished. **Please check that one.**
- **TCP:** Request "not sent yet", "sent, 120 bytes", "all arrived". Page "nothing yet", "missing", "held", "complete". Connection "open", "both closing".
- **HTTPS:** IP address "not known yet", "198.51.100.7". "Watcher sees": "nothing yet", "the name", "name and address" ("name, IP"), "both addresses" ("addresses"), "which site, not the page" ("which site"). Certificate "received", "checked". Page "asked for", "received".
- **TLS/SSL:** Shared keys "not made yet", "public half sent", "made". Server "not checked yet", "certificate checked" ("cert. checked"), "checked". Page "asked for", "received".
- **SSH:** Connection "methods agreed", "making keys". Server "not checked yet", "host key matches" ("key matches"), "checked". Login "asked, as alex", "key allowed", "signature sent", "alex, with a key" ("alex"). Session "asked for", "open", "shell asked for". The terminal: `alex@srv:~$ ls`, `notes.txt   reports   site`.
- **SMTP:** "Your message", "“Saturday?”". Message "on your laptop", "on its way", "on your server", "on Sam’s server". "From", "To". Next stop "being looked up", "mx.example.org", gone once Sam's server has the message. To a screen reader the window is "Your message, “Saturday?”: Message on your laptop, …". Connection "encryption asked for" ("TLS asked for").
- **POP3:** Login "name sent". On the server "not checked yet" ("not checked"), "2 messages", "marked", "empty". On this laptop "none yet".
- **IMAP:** On the server "not opened yet" ("not opened"), "2 messages", "unread". On screen "the list", "message 2", "new mail". Connection "encrypted, waiting" (in a phone's width, "encrypted"): the connection never stops being encrypted, so the end of the wait is not shown as news.
- **The map:** "turns names into IP addresses".

**Moments to check, beside the words:** "open" as the SYN-ACK lands (RFC 9293 §3.5); "encrypted" as above; TCP's "closed" as the laptop's last ACK lands, where the side that closed first waits in TIME-WAIT before its connection is gone (§3.6); "2 missing" as piece 3 lands; "on its way" as MESSAGE sets off.

## Wanted in the lessons, not changed

- TCP m8: "They arrive, but there's a gap before them." tells how it ends while the piece is still on its way.

- TCP m7: the sentence says the bytes are lost before they are. The pane cuts it at the comma until then. Two sentences would do it without the cut.

## Errata to D31

- D31 says a change gets 1.1 s. That is HTTP's; here a routine message's gets 0.7 s, and in a step held to 20 s each gets less (Pace, above).
- `backOf` names the laptop too when no message of the step touches it (SMTP steps 4 to 6). Nothing of HTTP's changes.
- `duration` is given the step's events, not a flag, because a step's length sets its pace.
- `net-map.snapshot.json` was recorded again for the callout's words: the drawing, the still maps and the figures. The durations, states and screen-reader texts did not change. Its test has 300 s, for a busy machine, and `WRITE_SNAPSHOT=1` now records only the lessons on file: it had failed on VPN, which came later.

## Still weak

- **On the smallest phones** a step is only its line and its map, and SMTP's map is small (80px high at 320×568).
- **At 200% zoom** (720×450, 640×360) there is no window either.
- **Under 300px high** and 800 wide (a small old phone on its side, with its browser's bars) the pane is too low for the line and the map: some of both is cut.
- **The map is smaller than before D32** where the column stands beside it, and in the early steps of HTTPS, TLS and SSH it is smaller than the pane would allow, because it keeps the size of the fullest step.
- **"Watcher sees"** is short for "someone watching"; the table under it has the long form.
- **IMAP step 5** shows message 3 "on the server" before the app has been told of it: the row is what is there, not what the app knows.

## Checks

- `src/lesson/beats-windows.test.ts`: each window's rows, its keys, "encrypted" with the seal; IMAP's never stops being encrypted; SMTP's next stop goes once Sam's server has the message.
- `src/lesson/SceneBeats.test.tsx`: the window whole or absent at every height from 80 to 220px, and never lost again in a higher pane; every sentence of every lesson whole at 34 sizes of the pane; the window's words within it, by widths measured in the browser, in a column of every width; three-row fits; the band under a mailbox's third line; SMTP's map and its names; every place's name in the pane, clear of the next and of the line beside the map, at 17 widths from 320 to 932 and panes 64 to 260px high, 3px apart, in the Overview and the steps; HTTP's address in its window at every width from 364 to 523, and its page whole; the words clear of "The internet" and of the message on Sam's cable; one size through a lesson; the lost line; "on its way"; the end of IMAP's wait no news; TCP's piece 2 marked until it is taken in.
- `src/lesson/ScenePanel.beats.test.tsx`: "open" at the SYN-ACK in HTTP and TCP, and D31's three pieces of wiring; to the Sequence view and back in mid-flight; going on to a lesson that is not one of the eight leaves nothing of the beats on its figure.
- `src/scenes/drivers/net-map.beats.test.ts`: the beats, at half, full and double speed; one end lit at a time; the carrier's name off the map; no step over 21 s; every message of all eight ends on what `show` draws.
- `e2e/pane-text.ts`: every text drawn in the pane, found by walking its text nodes: whole inside each ancestor that hides what passes it and inside the pane, by its letters' own height, and clear of every other text (2px on a row) and of every box with a ground of its own. The words painted on the drawing, in its perspective, are left out.
- It was run on 140 window sizes, from 320 to 1920 wide, phones both ways up and with a browser's bars, for all eight lessons: the Overview, and each step twice mid-flight and at its end (20,020 looks), and at the end of each step on 264 more, most of them picked at random.
- `e2e/beats.spec.ts`: the same check, with the one for the line's band and count, for all eight lessons at 27 sizes: on the Overview, at the end of every step, and along each step (every 0.7 s, four of the sizes in turn). Then: the window before the log; a resize in the middle of a ride; no JavaScript; the keyboard alone; contrast of 4.5 in both themes.
- The end-to-end specs lesson, lesson-change, lesson-layout, controls and figure-floor. TCP, SMTP, POP3 and IMAP have floors of their own at 1280×800, as HTTP does: 454.9, 451.3, 507.2 and 451.3px wide (495.3 and 549.5 before): what the last two lost since the first D32 is the room their longest sentences take.
