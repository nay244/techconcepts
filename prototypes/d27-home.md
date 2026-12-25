# D27: the new look, and Home

Prototype: `d27-home.html`. Source: `d27/` (`node prototypes/d27/build.mjs home`). Tokens and shared pieces, light and dark: `d27/system.css`. It replaces direction §6 (Patch) and §9 (Home).

`?theme=light|dark` sets the theme. `?at=2.5` stops the scene halfway through step 2, and `?at=6` shows the end. Both are for review only and are not built.

## The idea

Light, not boxes. Nothing sits in a card. The dark page is a dark room and the light page is a pale blue day; a pool of coloured light marks what matters now. Curved cables divide the sections. Buttons are keycaps that press down. Each thing gets its plain words first, then its name in the mono face.

## Draft words

The purpose lines on the track rows, and step 4's heading, are **drafts**: they have not been fact-checked and the owner has not approved them. They come from the word audit and live in one place, `d27/drafts.mjs`, which the build lays over the content. When the content takes the new lines, delete that file.

## Content rules

- The scene draws lesson 1's own map and messages: `drawNetMap(['http:web'])`. Nothing is redrawn.
- Captions are whole sentences from the lesson, picked by index in `d27/home.data.mjs` (`SHOWN`). A lesson edit needs each pick looked at again.
- No Overview analogy appears on Home. Step 3 uses the lesson's Go deeper text for that reason.
- Counts, lesson names and the number of questions come from content.
- The sourced sentence is the lesson's own (Learn, second lead). It names its document and links two sections; it never quotes the document.

## Sections and words

1. **Opening.** "You press Enter. Then what?" / "TechConcepts slows it down, so you can watch each step and then learn its name." / "Free. No account." The address bar and the Enter key are one link to the steps, named "Press Enter and watch example.net load"; the script makes it start the scene. The map waits below, dim, with the laptop lit.
2. **Scene.** Five steps, then the end: "That was lesson 1." / "HTTP" / "The whole lesson keeps a log of every message, goes deeper where you want it to, and ends with two questions." / Open lesson 1 / Play it again. Place labels: Your laptop; DNS resolver, turns names into numbers; The internet, routers pass messages along; Web server, 203.0.113.80.
3. **The lesson page.** "A lesson looks like this." A capture of the real page with four leaders:
   - Watch it happen. One step at a time. Pause it, slow it down, or go back whenever you like.
   - Read what it was. Plain words for each step. The technical details wait under Go deeper until you want them.
   - Check the log. Every message is listed, with where it came from and where it went.
   - Test yourself. Each answer says why it's right or not. Nothing is scored or saved.
4. **Two tracks.** Blue: "New to IT? Start here." / "How the Internet Works is 14 short lessons, from opening a web page to sending email, written for people starting out." / See all 14 lessons. Green: "Know the basics? Go inside the network." / "Networking Concepts is 20 lessons on how devices find each other and talk. Some of what they show:" / See all 20 lessons. A cable closes the green field straight under the button. The rows link to lessons and use each lesson's own plain line and name.
5. **A fact and its source.** No coloured light here; the cable's orange plug is the only accent. The sentence, a cable, "RFC 9110", "HTTP Semantics", "Read section 3.4 and section 15.3.1". Then: "That sentence is from lesson 1, and that is the document it rests on. Every lesson has been through an independent check of every claim against its sources, and lists them at the end." / How a lesson is made and checked.
6. **Last.** "Web pages arrive the same basic way: your browser asks for one, and a web server sends it back." / "This one did too." / Open lesson 1 / Or pick another lesson.

Header: mark, Lessons, Glossary, About, theme switch. Footer: "TechConcepts. Your progress is saved only in this browser." with the same three links.

## Scene states

| State | What shows |
|---|---|
| Waiting | Opening words, large bar, whole map. The Enter key also starts it when nothing has focus and the page is at the top |
| Starting | Words fade, the bar shrinks to the top, the camera moves in, and the caption follows 0.56 s later |
| Playing | The message travels, the camera follows, the bar's lower edge fills. Button says Pause |
| Paused | Everything holds. Button says Play |
| Back, Next, a number | Back goes back and pauses. Next goes on, playing if it was playing. A number plays from that step |
| Off screen | Playing stops and resumes on return |
| End | The page is drawn on the laptop, the step controls go, focus moves to Open lesson 1 |
| Reduced motion | No travel, camera glide or Play button. Next, Back and the numbers change the step, and the step's messages show as a list |
| No script | The five steps are a list with their messages. The theme follows the system |

Each step lasts as long as its messages, or 2.6 s plus 0.2 s a word, whichever is longer. The whole run is about 65 s.

A request is blue, has a square sign and points right. A reply is brown, has an arrow and points left.

## Sizes

- Type: Atkinson Hyperlegible Next 400, 500, 600 and Mono 400, 700. The scale is `--t-*` in `system.css`: headline 46 to 138px, body 17px, small 15px.
- The scene fills the first screen, header included. The camera sizes the figures; no fixed scale.
- Phone: the caption sits under the scene, as tall as its words, to 66% of the scene; past that it scrolls.
- Every target is at least 44 by 44px. On a phone both track lists are one line of words, a wire, and the name at the right, in rows of 46px or more.
- The page is about 6,430px tall at 375px wide.

## Breakpoints

- **1000px:** caption beside the scene, leaders on the capture, tracks side by side with their figure. Below it, everything stacks and the capture becomes four crops.
- **900px:** the last section puts its laptop beside the words.
- **720px:** header 76 to 60px, footer stacks. **520px:** the mark loses its name. **350px:** tighter header and bar.

## Acceptance checks

1. No sideways scroll at 320, 375, 768, 1024, 1440 and 1920.
2. At 1440x900 and 375x812 the headline, the Enter key and part of the lit laptop are in the first screen.
3. Enter starts the scene by click or tap, by Enter or Space on it, and by the Enter key from the top of the page.
4. Next from step 1 reaches the end, and focus lands on Open lesson 1. Play it again returns to step 1.
5. Pause holds the message and the bar for 2 s with no change.
6. The live region reads each step's heading.
7. With reduced motion the step changes only on a press, and its messages show as text.
8. With no script all five steps, their messages and every link are readable, in both themes.
9. At step 4 both messages read in full at 320 and up, and no message covers the caption.
10. Text is 4.5:1 or better on ground, sky and every field; cables and key edges 3:1. `--act` is never text on a coloured field. Words over a pool are `--ink`.
11. Tab reaches every control in reading order, with a visible ring.
12. Each caption sentence exists word for word in lesson 1's content.
13. HTML without fonts and images is under 250 KB gzipped (now 103 KB).
14. Open lesson 1 goes to `/how-the-internet-works/what-is-http`; the track links go to `#how-the-internet-works` and `#networking`.
