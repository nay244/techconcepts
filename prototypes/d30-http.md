# D30: the HTTP lesson, drawn from scratch

`prototypes/d30-http.html`. Sources in `prototypes/d30/`; build with `node prototypes/d30/build.mjs`. Facts and words: `src/content/lessons/what-is-http.ts`.

## The idea

The address comes apart into three slabs, and the slabs become the picture. `http` (blue) becomes port 80 and the connection. `example.net` (navy) becomes 203.0.113.80 and the web server. `/` (orange) becomes `GET /`, and every message after it is orange too. The small address in the browser's bar keeps the three colours to the end, so any part can be traced back to what was typed.

**Changed from the brief.** The brief gave each piece a job. Here each piece also becomes the body of the thing it leads to: no server or connection is drawn that did not start as part of the address. Everything leans at one angle, taken from the slash. White is always yours, the solid ground opposite is always theirs, and the gap between them is what gets connected.

## The five pictures

Each shows the lesson's own `title` and `sub` above it.

1. **Client Request.** The address in three large slabs, each beside the question it answers. No network in sight.
2. **DNS Resolution.** `example.net` stands against the DNS resolver; `203.0.113.80` has come back.
3. **TCP Connection.** The number heads the web server, port 80 opens into it, and SYN, SYN-ACK and ACK lie on the blue connection they laid. Each caption stands on the sender's side.
4. **HTTP Exchange.** `GET /` and `200 OK` in the connection. The browser holds plain HTML.
5. **Render Page.** The finished page, beside three requests and three answers.

## Motion

Only `transform` and `opacity` move. Travel is 650 to 950 ms with `cubic-bezier(.6,0,.2,1)`; settling is 300 to 620 ms with `cubic-bezier(.22,1,.3,1)`.

| Step | Length | What happens, in order |
|---|---|---|
| 1 | 6.0 s | Typed (0.25 s); `/` appears (1.65); `http` (2.3), `example.net` (3.6) and `/` (4.95) leave the address |
| 2 | 6.1 s | Slabs return to the bar (0.15); the browser draws back (1.0); the name goes out (2.4), turns into the number letter by letter (4.05), comes back (5.25) |
| 3 | 7.9 s | The number becomes the server (0.25); `http` turns into `port 80` (1.9 to 4.4); SYN (4.75), SYN-ACK (5.8), ACK (6.85) each lay a third; the thirds close (7.6) |
| 4 | 6.4 s | `/` leaves the bar (0.55), gains `GET` (1.3) and its other text (1.85), goes (2.9); the answer comes (4.2); its HTML goes on into the browser (5.45) |
| 5 | 9.5 s | The first exchange folds into one row (0.15); two names light up (1.35); `/style.css` goes (2.85); the stylesheet comes (4.0) and the page is drawn (5.25); `/logo.png` goes from its kept place (6.45); the logo comes (7.7) and fills it (8.6) |

Back shows the earlier settled picture at once. Next, Replay and the five step marks play a step. Play all waits 1.7 s between steps and can be paused. Reduced motion shows settled pictures only (4.5 s each in Play all).

For looking: `?step=1..5`, `?theme=light|dark`, `?bare=1`, `?still=1`, and `?step=3&t=2300` to stop a step at 2.3 s.

## Sizes

- **Desktop:** 900 by 600 units, shown 641 to 900px wide.
- **Phone** (picture 640px wide or less): its own 360 by 530 layout, at most 460px wide. Browser on top, server below, messages go down and up, the handshake runs in three columns. The controls stay at the bottom of the screen.
- **The phone drops** the words beside the answers in step 5 ("the page", "the stylesheet", "the logo") and "Answers 200 OK and sends the page as HTML." in step 4. A screen reader still gets them.
- **The still:** 215 by 146px, the three slabs only.

## Words to check

From the lesson, unchanged: titles, subs, the lines under steps 1, 3, 4 and 5, every log line, the addresses and the message text.

Shortened or adapted from it:
- Step 1: "which protocol to use", "which site", "which page", "sent when the URL has no path".
- Line under step 2: "The laptop asks its DNS resolver, which turns names into IP addresses, for the address of example.net." ("So" removed, clauses joined.)
- Step 3: "port 80".

Mine, not in the lesson:
- "Your browser", as a label. "Web server" and "DNS resolver" are the lesson's.
- "the page", "the stylesheet", "the logo", beside the answers.
- The HTML itself, an excerpt made up as example data: `<link rel="stylesheet" href="/style.css">`, `<img src="/logo.png">`, `<h1>example.net</h1>`, `<p>HTML is the text that describes the page.</p>`. The sentence joins the lesson's term and definition. `alt` is left out for length.
- Screen reader, step 1: "The browser reads http://example.net to find three things." "Which protocol to use: http." "Which site: example.net." "Which page: /, sent when the URL has no path."
- Screen reader, step 3: "The laptop connects to port 80, the standard port for plain HTTP, at 203.0.113.80."
- Screen reader, step 4: "The browser has this text:", then the HTML.
- Screen reader, step 5: "The page is drawn." and "The page is drawn with its logo, the heading example.net and the words “HTML is the text that describes the page.”"
- Screen reader, sender and receiver before each log line, such as "Laptop to DNS resolver, 192.0.2.53:". Label of the still: "The address http://example.net/ in three pieces: http, example.net and /".
- Controls: Back, Next, Replay, Play all, Pause, Resume.

## What another lesson could reuse

The slab (any protocol word at any size), a message as an orange first line with its text on paper below, the two grounds with a gap, a connection laid by its handshake, the letter-by-letter change (a name to an address, a private address to a public one), and the script, which lists each step as moves and works out every settled picture from them.

## What it is weak at

- It needs words worth enlarging. Lessons about places and paths (routing, Wi-Fi, switches) have few, and would need another idea.
- Two parties fit. A third, like the resolver, has to take the server's place and leave.
- The lesson says the laptop asks the resolver and opens the connection; the picture shows both leaving the area marked "Your browser".
- It does not say why plain text matters: that anyone on the way can read it.
- Some neighbouring colours are under 3:1: blue on navy at port 80, orange on white at `/`, white against pale blue at the browser's edge. The words on them are all above 4.5:1 and carry the meaning.
- The system keeps orange for "do this". Here it is also the message's colour, as the brief asks, so Next and the messages match.

## Acceptance checks

1. `?step=n` shows the same picture as playing to step n, and Back restores it exactly.
2. No text in the picture is under 12px at 320, 375, 700 or 1440px, and none is cut off. The page never scrolls sideways.
3. With reduced motion on, no animation runs.
4. The page makes no network request and logs no error.
5. The step's title, sub and line match the lesson file, apart from the line listed above.
