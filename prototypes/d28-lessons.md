# D28: the Lessons page

Prototype: `d28-lessons.html`. Source: `d28/` and `d27/lessons.css` (`node prototypes/d27/build.mjs d28-lessons`). It uses `d27/system.css` as it is. The page replaces `/tracks`, `/how-the-internet-works` and `/networking`.

For review only, not built: `?theme=light|dark`, `?progress=none|some|next|done`, `?show=<lesson slug>`.

## Draft words

Eleven purpose lines and three part names are **drafts**: not fact-checked, and the owner has not approved them. They are listed in `d27/drafts.mjs`, the same file Home uses. All other lesson words, names, counts and planned tracks come from content.

## The idea

A list you can scan, beside one large drawing that shows the lesson you are on. The drawing is that lesson's own figure at a chosen step, on a ground in the part's colour. A curved cable divides the two, and an orange wire runs from the drawing to the current row. The list never moves or changes size.

## Sections and words

1. **Opening.** One heading, one line, one key:

| Progress | Heading | Line | Key |
|---|---|---|---|
| None | Start at lesson 1, or anywhere. | 30 lessons in two tracks. If IT is new to you, take the first track from the top. | Start lesson 1 |
| A lesson part way | Carry on with UDP. | You stopped at step 3 of 5. It is lesson 4 in How the Internet Works. | Go to step 3 |
| Between lessons | Next is UDP. | Its purpose line, then: It is lesson 4 in How the Internet Works. | Start lesson 4 |
| All done | You have done all 30. | They stay open, so you can go back to any step of any lesson. | Look up a word (to the Glossary, plain key) |

The lesson offered is the one left part way. With none, it is the first unfinished one in track order.

2. **Track bar.** Sticky. Two links, one per track, in two columns of equal width at every size, everything in them on shared baselines.
   - Where you are: that track's name is semibold with a 3px orange underline (2px under 1000px), as the header marks its page. The other name is regular with none.
   - What is done: a straight bar 4px thick across each column, filled from the left in `--ink`. It is never orange, so an empty track you are in does not look partly done. The count is in words: "14 lessons", then "3 of 14 done", then "All 14 done".
   - Until one lesson is finished there is no bar, only the two names and their counts: an empty bar would say nothing. The height is the same either way.
   - Reason: the owner rejected the first version, two sagging cables with a dot for each lesson, as uneven.
3. **The two tracks.** `#how-the-internet-works` and `#networking`.
   - How the Internet Works: "Start here if IT is new to you. It goes from opening a web page to email, remote login and encryption."
   - Networking Concepts: "Once you know the basics. How devices find each other, how packets cross networks, and what protects them. DNS, HTTP, HTTPS and TLS/SSL are in both tracks. Finish one and it counts in both."
   - A row is its number, the purpose line, then the name in mono at the right. Done replaces the number with a check and says "Done" to a screen reader. Started rings the number and adds "Step 3 of 5" under the name.
4. **End.** "Every lesson here has been checked, claim by claim, against its sources. Each one lists them at the end." / How a lesson is made and checked. The build fails if any lesson is unchecked. Then "Not ready yet": "CompTIA A+ is next, and its first lesson is being written." with its blurb, and "Planned after that:" with the names.

## Which lesson the drawing shows

First match wins:

1. The row with keyboard focus, while it is on screen.
2. The row the pointer has rested on for 140 ms.
3. At the top of the page, the lesson the key offers.
4. The row nearest 44% down the window, in the track that line is in, 100 ms after scrolling stops. Nothing changes while the page moves.

The new drawing fades in over the old one in 320 ms and the ground changes colour in 500 ms. On a network map the lesson's message then crosses once, in 1.7 s, and stays at the end. With reduced motion everything is at its end state at once. The drawing is hidden from screen readers: it repeats the list.

The steps chosen are `SHOT` in `d28/figures.mjs`; the phone crops are `FACE` in `d28/lessons.data.mjs`. The figures share one store in the page and are shown with `<use>`. Two rules keep that working:

- A shared part matches CSS by its own classes, not its place on the page, so each carries its figure's class.
- Set the part's colour on the ground and the pool only. On the whole pane it restyles the drawing on every frame.

## Part colours

Blue: Loading a web page, The web. Green: Moving the data, Getting between networks. Violet: Names, addresses and errors; Talking across the internet. Rose: Email, Protecting & scaling traffic. Teal: Files and remote control, The big picture. Gold: Encryption, Addresses & the local network.

## Sizes and breakpoints

- **1000px and up:** drawing 52%, list 48%; the drawing is sticky under the bar and fills the window. Up to 1240px it is 48% and 52%. Track bar 68px, rows 58px or more, purpose line 19 to 25px, name 17px.
- **Under 1000px:** no side drawing. Each part opens with a band 132px tall in its colour, title left and its drawing right, with no labels. Track bar 66px, rows 52px or more.
- **350px and under:** track names take two lines, track bar 86px.

## No script

The whole list, both anchors and every link work. The opening is the "None" row, the drawing stays on lesson 1, and the theme follows the system.

## Acceptance checks

1. No sideways scroll at 320, 375, 768, 1000, 1024, 1440 and 1920; no purpose line overlaps its name.
2. 34 rows, 14 and 20, in content order, with the four shared lessons in both.
3. At 1440x900 and 375x812 the key, both track links and the first part are in the first screen.
4. Each track link lands its heading under the bar and moves `aria-current`. The track bar stays in view to the end of the page. Its two columns are equal in width, and their names, counts and bars line up.
5. Each progress state shows the words in the table. A shared lesson done once is done in both tracks and both counts.
6. Hovering a row for under 140 ms changes nothing. Resting on it changes the drawing, and no row moves.
7. Tab reaches every row in order with a visible ring, on screen, and the drawing shows the focused lesson.
8. While the page is scrolling the drawing does not change.
9. With reduced motion there is no travel or fade.
10. With no script all 34 rows and both track links are there, in both themes.
11. Text is 4.5:1 or better on every ground and over every pool, both themes. Every target is at least 44px.
12. HTML without fonts and images is under 250 KB gzipped (now 158 KB), and the page makes no other request.
