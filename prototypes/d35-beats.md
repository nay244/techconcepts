# D35: the Network pane, one beat at a time, for the eight Networking lessons with a figure of their own

Switch, Firewalls, DHCP, MAC Address, OSI Model, Load Balancers, IP Address and Subnetting take D31's approved pace and line ([d31-network-pane.md](d31-network-pane.md), carried by [d32-beats.md](d32-beats.md), [d33-beats.md](d33-beats.md) and [d34-beats.md](d34-beats.md)). Designed in the page itself, `/networking/<lesson>?step=1…`. Every lesson of the site now plays this way.

**What stays.** The eight drawings: same art, same labels, same places, and as large as before at 1440×900. The lesson files. The table or board, the log, and what the end of every step looks like. The 22 lessons on the network map.

**What changes.** Each beat plays alone for its reading time, with the line under the drawing: its mark, who sends to whom, "2 of 3", and the lesson's own sentence.

**No window.** Each of these drawings already shows every device's state beside it, so none of the eight has the "what it has" window. No step needed one.

## The beats

A beat is a message, a note, or a row written, changed or found in the lesson's table. Two table events have none: a table cleared, and the firewall's list as it changes, which the note before it says.

| Lesson | What each beat shows, and what the line has | Beats, step by step |
|---|---|---|
| Switch | A frame stands at its sender for a second, crosses to the switch, and goes out. Then each look in the MAC table: the device whose row is written or found has its name in the current colour and its cable lit; with no entry, every cable the frame went out of is lit | 2, 1, 3, 2, 3 |
| Firewalls | The message rides to the gate. Each rule is read for 2 s, then says for 1.3 s whether it fits. Then the gate opens, or the stop mark shows, and the line has the decision. Then the connection it remembers | 2, 1, 2, 1, 1, 2 |
| DHCP | Each message, then the lease as the router records it, with the laptop's name current | 1, 1, 1, 2, 3 |
| MAC Address | The frame, "every device hears it", then each device in turn keeps it or ignores it, its name current | 2, 3, 1, 5, 5 |
| OSI Model | Each layer's job, one layer at a time, then the bits on the cable | 1, 1, 1, 1, 1, 1, 2, 6, 7, 7 |
| Load Balancers | Each request, check and answer, each check with no answer, and each row of the pool, the server's name current | 2, 4, 8, 8, 8 |
| IP Address | Each address read | 1, 2, 2, 1, 1 |
| Subnetting | Each part of the address worked out | 3, 2, 3, 4, 2, 3 |

**The line's first row, by kind of beat**

| Beat | Mark's word | Then | Count |
|---|---|---|---|
| Message | its tag, as on the drawing: `FRAME`, `SSH 22` | "Your laptop to printer" | which of the step's log rows, where there are two or more |
| Firewalls' message | its tag | the same | the decision, once it is made: "Denied · rule 3" |
| A rule being read | "Rule 2" | "Checking", then "Doesn’t fit: wrong source", or "Fits → deny" | none |
| A row of the table | the table's title: "MAC table" | the device that keeps it: "Switch" (none in MAC Address) | none |
| OSI Model's layer | "5 Session" | "Laptop" | "3 of 7" |
| Subnetting's part | "Network address" | "192.168.1.0" | "1 of 3" |
| IP Address's address | "192.168.1.10" | "private" | "1 of 2" |
| A check with no answer | "No answer in time" | "Server B" | "4 of 6" |

A reader's request to the load balancer reads "Reader 2 to load balancer", for its sentence says which server that passes it to. A connection the firewall stops reads "Visitor to Web server", as one it allows does: that is where it was going, and the log beside it says so.

**OSI Model's Message strip** stays as it is, under the pane. The line stands in the pane's empty bottom left corner, straight above it: the line says what the layer does, and the strip shows what the message is after it. Where the corner is too small, the line goes under the drawing or beside it, as in the others.

## Where things stand

- **At 1440×900**: the drawing at the scale it had, its callouts as they were, and the line under it, 8px from it. The room comes from the empty edges of the drawing's frame.
- **The callouts' words are never under 12px.** Where the drawing is too small for its own (under 1.043 of its size), each callout is set at 12px against its device, without the line that joined them, in one of three ways: with all its lines; with its name and state alone, where all of them would take more than a fifth of the drawing; or, on the smallest panes, with none, for the line says who does what.
- **The line** is under the drawing, or in a column of 180 to 300px beside it: whichever leaves the drawing larger. The choice and every size come from the lowest pane the lesson gets, so they are the same in every step, and nothing in the pane moves within one.

Width of the drawing in px, with the smallest callout in brackets:

| Lesson | 1440×900 before | now | 1280×800 before | now | 375×812 before | now | 320×568 before | now |
|---|---|---|---|---|---|---|---|---|
| Switch | 769 (12.6) | 769 (12.6) | 650 to 617 (10.1) | 557 (12.0) | 375 (6.1) | 320 (12.0) | 320 (5.2) | 369 (none) |
| Firewalls | 769 (13.6) | 769 (13.6) | 490 (8.6) | 491 (12.0) | 375 (6.6) | 316 (12.0) | 311 (5.5) | 171 (none) |
| DHCP | 769 (13.2) | 769 (13.2) | 650 (11.2) | 657 (12.0) | 375 (6.5) | 353 (12.0) | 320 (5.5) | 197 (none) |
| MAC Address | 769 (13.2) | 769 (13.2) | 511 (8.8) | 528 (12.0) | 375 (6.5) | 360 (12.0) | 320 (5.5) | 241 (12.0) |
| OSI Model | 645 (14.6) | 645 (14.6) | 549 (12.5) | 549 (12.5) | 344 (7.8) | 253 (12.0) | 223 (5.1) | 144 (none) |
| Load Balancers | 769 (15.0) | 769 (15.0) | 481 (9.4) | 483 (12.0) | 375 (7.3) | 324 (12.0) | 320 (6.2) | 253 (none) |
| IP Address | 769 (13.2) | 769 (13.2) | 589 (10.1) | 617 (12.0) | 375 (6.4) | 307 (12.0) | 320 (5.5) | 365 (none) |
| Subnetting | 769 (13.2) | 769 (13.2) | 589 (10.1) | 617 (12.0) | 375 (6.4) | 307 (12.0) | 320 (5.5) | 365 (none) |

(The width is of the whole figure, the room for its callouts counted in; from 375 wide down that room is partly past the pane's edge, and empty.)

At 1280×800 Switch is smaller, and one size: it went from 650 to 617 as its table grew. The other seven are as large as they were, or larger. On a phone the drawings are 4 to 26% smaller, for the line and for callouts of 12px.

## Seconds a step takes, at 1×

| Lesson | Now | Before |
|---|---|---|
| Switch | 7.4, 2.5, 9.1, 6.9, 10.2 | 3.9, 0.9, 4.8, 3.9, 6.0 |
| Firewalls | 13.3, 14.4, 16.7, 14.4, 6.4, 10.6 | 4.9, 5.1, 5.9, 5.1, 4.9, 6.0 |
| DHCP | 3.4, 3.4, 3.4, 6.8, 8.9 | 1.9, 1.9, 1.9, 1.9, 3.7 |
| MAC Address | 6.3, 5.9, 3.0, 12.2, 12.1 | 2.3, 1.2, 0.9, 3.5, 3.5 |
| OSI Model | 3.2, 3.5, 3.0, 3.5, 3.7, 3.5, 5.8, 15.2, 13.9, 20.0 | 1.1 each for six, 2.9, 7.3, 7.7, 7.7 |
| Load Balancers | 6.7, 13.4, 20.0, 20.0, 20.0 | 3.0, 5.9, 8.1, 11.8, 8.9 |
| IP Address | 2.0, 3.6, 4.0, 2.0, 2.0 | 1.8, 3.6, 3.7, 1.8, 2.0 |
| Subnetting | 7.3, 4.0, 8.7, 11.6, 5.9, 8.0 | 5.4, 3.6, 5.6, 7.4, 5.1, 5.5 |

The rules are D31's: 450 ms and 240 ms a word to read a sentence, 600 ms after a look, and 20 s a step at most, with what is over the reading time given up in equal shares. Two are new:

- A message is held at its sender for 1 s (half that for a quick one) and seen for 0.5 s after it has done what it does. Its ride is up to 1.4 times slower where its sentence is longer.
- A word that the sentence before it had too is read in half the time. "Reads header 3 and removes it." after "Reads header 2 and removes it." has one new word in it. Without this OSI Model's step 10 and Load Balancers' steps 3 to 5 could not be read in 20 s.

## What is new in the code

- `src/scenes/pace.ts`: the reading time and the 20 s, taken out of the map's driver, and `inBeats`, which wraps the six drivers of these figures. The drivers keep their own plays; each has a hold before a message's ride.
- `src/lesson/beats-figures.tsx`: what the line says on these figures, and where it and the drawing stand. `SceneBeats` is not forked: its line is now a component, `Line`, that both use.
- `src/scenes/beats.ts`: the seven new units, and `hasOwnFigure`.

## Strings for a fact-check

| String | Where | What it rests on |
|---|---|---|
| "checks every connection" | Firewalls' drawing, beside the firewall; it said "checks every visit at the gate" | the lesson's steps 1 to 4: the firewall reads its rules for each new connection, and step 5: a reply on a connection it knows is let through |
| "Website (HTTPS): ALLOW, port TCP 443, source Any." and the same for each rule | the line, as a rule is read | the rule's own row in the lesson's list: For, Action, Port, Source |
| "Rule 2" | the line's mark | the list's # column |
| "Doesn’t fit: wrong port", "Doesn’t fit: wrong source" | the line, when a rule does not fit | step 2's facts, which have both in these words. The page works out which from the rule's port and the message's service |
| "Checking", "Fits → allow", "Fits → deny" | the line | the words the lesson's rule list already shows as it is read |
| "Switch", "Router", "Load balancer", "Firewall" after a table's title | the line | the device that keeps the table: Switch's callout says "keeps the MAC table", DHCP's router "hands out addresses", the pool is the load balancer's list, and "the firewall remembers" |
| "Visitor to Web server" | the line, for a connection the firewall stops | the log's own destination, 10.0.0.10, which the drawing names as the web server |
| "You to load balancer" | the line, for a reader's request | the log's own From, and the load balancer that "Passed to server A" speaks of |

Everything else in the line is the lesson's own sentence, table title, tag or cell. **A screen reader is told nothing new:** the line is hidden from it, as in D31, the names in `senders.ts` are the same, and each drawing keeps its description.

## Still weak

- **Switch, step 1**: the frame goes out of every port, and only then does the line say "No entry …, so it is flooded." The lesson has the frame first and the look second. Lighting the cables again during the look ties the two together. To turn them round is a change to the lesson.
- **The smallest panes** (320×568, but for MAC Address; 844×390 for Switch and Load Balancers) have no callouts. They had them at 5 to 6px. Firewalls and OSI Model are about half to two thirds as wide there as they were, for the pane is 152px high and the line takes up to 70 of them. The line names every device that acts, and the table has the addresses.
- **With names and states alone** a callout loses its address or its second line: "hands out addresses", each PC's address in IP Address and Subnetting. This is so at 1280×800 in MAC Address, IP Address and Subnetting. The addresses that matter to a step are in the line and in the board.
- **"OUI" and "this card"** under the laptop's address are only on the drawing where it is as drawn. Elsewhere the first half is in the current colour, and the line says "The OUI is 00:00:5E. This card is 00:53:10."
- **Words painted on the drawing** (the message's tag, the rule board, the layers' names) lie in its perspective and are under 12px on small panes, as before. The line repeats the tag, the rule and the layer.
- **MAC Address's line has the table's title, "Who keeps the frame", for every look**, so its first row says little.
- **OSI Model's step 10**: with three devices the count goes to a row of its own, and the sentence starts one row lower than in the beats before.
- **The three longest steps of Load Balancers** and OSI Model's step 10 are at the 20 s limit.
- **At 568×320**, the smallest phone on its side, Firewalls' pane is 68px high and the top 2px of the line's first row is cut, whatever it says. Not fixed.
- **A screen reader** hears each message once and each table change after it, by the rules in `announce.ts`, as before. Where two or more table changes follow each other (MAC Address's steps 2, 4 and 5, Switch's 3 and 5), the live region says the earlier ones again with each new one, now a few seconds apart where they used to run together.

## "Hears it", for the owner of the lesson

The plain word is **receives**: a device's network card receives every frame in range, then keeps it or ignores it. "Hears" is a figure of speech. The drawing's verdict would be "Receives it", and DHCP's phone "Receives it, ignores it". Neither is changed here: the verdict is also a cell of MAC Address's table, so the drawing and the lesson change together, with a fact-check. The sentences are in the unit's report.

## Tests changed, and why

- `src/art/scenes/firewall.test.ts`: the drawing's fingerprint, for "checks every connection".
- Six drivers' tests, and `pool.test.ts` of the drawing, no longer ask that `DRIVERS` holds the bare driver. `figures.beats.test.ts` asks instead that outside a step in beats every event takes what its own driver gives it.
- `src/scenes/drivers/dhcp.test.ts`: its views are without beats, for it tests the driver's own play. In beats a row's device keeps its name in the current colour until the event has landed.
- `net-map.beats.test.ts`, `beats-windows.test.ts`, `SceneBeats.test.tsx`: they look at the lessons on the network map, where they looked at every lesson in beats.
- `src/lesson/ScenePanel.beats.test.tsx`: "a lesson that plays without beats" is one made for the test, since none is left.
- `e2e/figure-floor.spec.ts`: Switch at 1280×800, 557 wide, from 614.
- `e2e/ip-address.spec.ts`, `e2e/mac-address.spec.ts`: at 1440×900 they ask for a drawing 769 wide, where they asked for a box 440 high; the box is now the drawing's own, and had empty space over and under it. At 375 they ask for the width the drawing has with the line under it.
- `e2e/switch.spec.ts` 15c: the callouts at 375 are 12px, where the least allowed was 6.
- `e2e/firewalls.spec.ts` 46: at half speed the decision now comes 2.6 s after its rule is marked, so the test waits for it longer.

## Checks

- `src/scenes/pace.test.ts`: the hold, the ride made slower, the half second after it, the 600 ms after a row, and what gives way in a full step.
- `src/scenes/drivers/figures.beats.test.ts`: every step within 20 s; every beat long enough for its sentence; every event of the eight, with motion and without, ends on what `show` draws; the hold; the rules' times; the names and cables that light; only a message's first leg is held.
- `src/lesson/beats-figures.test.tsx`: the line's words by kind of beat; at 19 pane sizes the callouts and the line are in the pane and clear of each other; at 1440×900 the scale is the old one; which words each figure keeps and where its line is, at six sizes.
- `e2e/beats.spec.ts`: the eight are in its sweeps (every text whole and clear of every other; nothing moves within a step; contrast), with five new tests: Firewalls' line rule by rule; a step ends on the same picture played, played again, paused, at another speed and without motion; no word under 12px; smaller figures without leader lines, and without callouts on the smallest pane; the current name's colour.
- `e2e/lesson-layout.spec.ts` 47, the keyboard walk, found DHCP's drawing over the Network / Sequence switch at 1280×800, where a press on the switch did nothing (the same at 1280×720 and 1100×700). These drawings hold nothing to press, so they no longer take the pointer.
- Over 50 faults were put in, one at a time, in the rules of time, place and look, and a check went red for each but one, which changes nothing. Not among them: the end-to-end test of Firewalls' line, which has only been seen passing (the unit tests of the same rules went red).
- The 22 lessons on the map: the time of every event, and the line's and window's markup at every moment at four pane sizes, are the same, byte for byte, as before this unit.

## The fact-check and the review, answered

All in af3e9a2.

- **Fact-check** ([d35-fact-check.md](d35-fact-check.md)): 83 of 84 strings passed. The one that failed, "Visitor to Firewall", is "Visitor to Web server".
- **Review, the blocker:** pressing Sequence and then Network while a step's first message was on its way showed "Denied · rule 3" 12 s before the firewall decided. Such a message now counts as not landed.
- **The same fault on the map**, in What is UDP's step 3 and TCP and UDP's step 5: the mark said "Lost on the way" before the packet was lost. No other moment of the 22 lessons on the map changes. The sentence of TCP and UDP's step, "Sam’s packet 2 is lost on the way.", is the lesson's own and is there from the start, as in any play.
- **Three tests looked at less than they said.** The checks of overlap, size and contrast passed over a callout while its name had the current colour. "Paused" never pressed Pause. Both are put right, and each was seen red.
