# D31: attack cases (the build review, 2026-12-25)

Each line: the setup, and what a right build does.

## The switch
1. Every lesson but HTTP: no `data-beats`, no `.beats`, the recorded durations. HTTP at both of its addresses has them.
2. HTTP opened, step 4 playing, then HTTPS opened in place: the figure equals HTTPS freshly loaded, and no timer of HTTP's stays.

## The words are true, and on time
3. Step 3, ACK on its way: the line and the window must not disagree about whether the connection is open.
4. Each reply in flight: the window keeps what it had until the reply is taken in, and the log row comes after.
5. Sequence and back while a step's first message is on its way: the line says that message; the window shows nothing new.

## One end, however reached (steps 2 to 5; each tried 0.5, 1.7, 3.4 and 5 s into the step)
6. Replay; Sequence and back at once, and after the step's end; the speed changed four times; Next then Previous; Previous, Next, Previous, Next; frames stopped for 3 s (a hidden tab); Play all then Pause; `?step=` and Replay under reduced motion: the figure's elements, attributes and words equal the played step's end.
7. The page unmounted 1.5 s and 2.5 s into a step: no timer stays.
8. The panel's wiring: with `onLand`'s `setFlight`, `placeTag`'s `visibility`, or the console's `duration(…, true)` taken out, a test goes red.

## Sizes
9. 1440×900, 1280×800, 1280×720, 768×1024, 375×812, 375×667, 320×568, every moment of every step: the map's box does not move; the words stay in the pane and off the window and the line; nothing in the window is cut; no sideways scroll.
10. 1440×900 and 1280×720 at 200% zoom (720×450, 640×360): the window shows its content whole or is not there; the line, its count and the names do not run into each other.
11. 1280×720 to 375×667 and back 0.9 s into a message: the words stay under the message.
12. The root text at 200%: nothing in the pane is cut.

## Assistive technology
13. The live region says a message once, when it is applied; the line and the moving words are `aria-hidden`; the window is one image with its state in its name.
