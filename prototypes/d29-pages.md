# D29: Glossary, About and 404

Prototypes: `d29-glossary.html`, `d29-about.html`, `d29-404.html`. Sources: `d29/` (`node prototypes/d27/build.mjs d29-glossary`, and so on). The look is `d27/system.css`, unchanged. `node prototypes/d29/check.mjs` captures every state and runs most of the checks below (`SHOTS=<folder>` says where the pictures go). `?theme=light|dark` is for review only.

## Glossary

The page is its own index: every term and other name, set as running text beside its letter. The one you choose is wired to its definition. Terms are in ink, other names in grey.

**Words.** "Glossary" / "Definitions written for this site, each one checked against its sources." / the stamp line, a link to `/about#facts` / field: "Find a word" / at the end: "Words in grey are other names for a term." Definitions, names, sources and tracks come from `siteGlossary()` and are not edited. "3 sources" opens the list. "Described in" names the tracks.

**States**

| State | What shows |
|---|---|
| Arriving, 1000px and up | Words at the left, the definition of ARP at the right. ARP is open because it is near the top and has another name |
| Arriving, below 1000px | Words only; nothing is open |
| A word chosen | Wide: its definition replaces the one at the right, which stays in view while the words scroll. Narrow: it opens under the word, and a second press closes it. The word keeps its place on the screen. The address becomes `#id` |
| Typing | Letters and list give way to results; the first result is open at once. "11 terms", then "Used in the definition of" |
| Only definitions match | "No term has that name, but these definitions use it". The typed word is underlined in the open one |
| Nothing matches | "Nothing here matches “blockchain”." / "Check the spelling, or type only the first few letters." / Show all 105 terms |
| An address (`#mac-address`, `#tld`, `#letter-t`) | The term is open with its word in view. Another name's address opens its term |
| No script | A dictionary: name, definition, folded sources. No field. The letters work |

**Order of results:** exact name or other name; name starts with it; other name starts with it; a later word starts with it; anywhere in a name, ignoring spaces and hyphens; then the words of definitions, from two letters.

**Keys.** In the field: Enter goes to the open definition, Down to the first word, Escape clears. On a word: Enter opens it (wide: focus goes to the definition, and Escape returns to the word); Left and Right move between words. Results are announced: "11 terms match. ARP is open."

**Layout.** Columns 1.36 to 1. Words 20 to 25px, 44px rows. Definition 20 to 25px (two meanings: 19 to 22px). The name is as large as its longest word allows, 40 to 152px. The field stays at the top. The wire runs under its row to the gap, then curves to the name; it is hidden while its word is off screen, and draws in 420 ms.

## About

Four parts: what it is, how a lesson is checked, what is saved, credits. All words are in the prototype. The lesson count, first track and tracks to come are worked out from content.

- **Dropped from today's page:** the parts of a lesson and the DHCP source list (Home shows both), and the note on example addresses.
- **New, from content-model §8:** the two-source rule, the separate checker, what happens to a failed claim, and the build refusing a changed lesson. The page says the checker is an AI agent.
- **Changed:** "Headings in a lesson are set in Barlow Semi Condensed", because only the Lesson page keeps it.
- **Keep:** the analytics sentence under the saved list, only when a token is set, as today.
- **The cable** goes in, through the desk, and out. The loop is the way back for a claim that fails. Once, when the desk is in view, one claim goes in, comes back, and passes (4.9 s). Reduced motion or no script: no claim moves; the arrows show the way.
- **Saved:** two wires reach the laptop; the wire from Practice answers goes nowhere. The light on the laptop means progress is kept.
- **Reset:** Reset progress, then "Reset all progress on this device?" with Reset and Cancel (focus on the question; Escape cancels), then "Progress cleared" with focus back on the button. The laptop goes dark. Hidden when storage is blocked. On load the laptop is lit only if progress exists.
- **Anchors:** `#what`, `#facts` (also `#how`, `#lessons`), `#privacy` (also `#progress`), `#credits`.
- **Breakpoints:** from 1160px the words stand round the desk on a 1440 by 930 board that scales with the window. From 700px the four notes are in two columns, below it in one. From 1000px the laptop is beside the list.

## 404

The address asked for is in the bar and can be edited; Enter goes there.

- **Words:** "Nothing is at this address." / "The link may be old, or the address may have a typo. Fix it above and press Enter." / Go to Home / See the lessons / today's sentence on what 404 means, with lesson 1.
- **Bar:** on the site the script fills in `location.pathname`. A long address shows its end. Below 720px the domain is not shown.
- **Enter:** exactly one leading slash is kept, so the address can only be a page of this site. An unchanged address says "Same address. Change it, then press Enter."
- **No script:** no bar and no key, and the words about fixing it are left out.
- **Figure:** `notFound`. The light lies over the loose plug (multiply by day, screen by night).

## Acceptance checks

1. All 105 definitions, names, sources and tracks and 48 other names match the content, word for word.
2. Typing `arp` opens ARP with no other key; `transmission control` opens TCP; `blockchain` shows the empty state.
3. `#deny-by-default` opens Default deny with its word in view. Back returns to the last word opened.
4. Choosing a word never moves it on the screen.
5. Every key listed above works, and focus is always visible.
6. With no script every definition is readable, and no field, theme switch, Reset or Enter key shows.
7. About: ask, cancel, reset and focus work as listed; every anchor lands on its part.
8. 404 fits 1440 by 900 with no scrolling. `//evil.example/x` stays on this site.
9. No sideways scroll from 320 to 1440. Text 4.5:1, large text 3:1, in both themes, over pools too.
10. On a phone every control is at least 44 by 44px; links inside a sentence are exempt.
11. HTML without fonts is under 250 KB gzipped (now 48, 32 and 40 KB).

## Heights

| | Today, 1440 | Now | Today, 375 | Now |
|---|---|---|---|---|
| Glossary | 20,305 | 3,311 | 45,300 | 4,578 |
| About | 3,349 | 2,891 | 5,616 | 3,719 |
| 404 | 1,206 | 900 | 1,452 | 1,044 |

## Shared pieces to settle

With no script the theme switch in the shared header does nothing. These pages hide it with one rule (`html:not(.js) .lamp`), which belongs in `system.css`.
