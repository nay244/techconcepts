import { expect, test, type Page } from '@playwright/test';
import { lessonsState, type StateTrack } from '../src/lib/lessons-state';
import { collectErrors, lessonRow, scrollSettled, settledFrame } from './support';

/**
 * The Lessons page (D28; prototypes/d28-lessons.md "Acceptance checks" and the attack cases in prototypes/d28-cases.md,
 * whose numbers the tests carry). Its words for each progress state are src/lib/lessons-state.test.ts's. Every test sets
 * its own window, so the file runs once, in d1440-dark.
 */
// Sweeps of widths, states and rows: more than a run's usual 30 seconds on a busy machine.
test.describe.configure({ timeout: 180_000 });

test.beforeEach(async ({}, info) => {
  test.skip(info.project.name !== 'd1440-dark', 'These tests set their own window; they run in d1440-dark only.');
});

const PHONE = { width: 375, height: 812 };
const DESKTOP = { width: 1440, height: 900 };
const AT = '2026-11-05T12:00:00Z';

type Saved = Record<string, number | 'done'>;

/** The stored record: a number is a lesson part way at that position, `done` a finished one. */
const record = (saved: Saved, lastLesson: string | null = null, lastTrack: string | null = null): string =>
  JSON.stringify({
    version: 2,
    lessons: Object.fromEntries(
      Object.entries(saved).map(([slug, at]) => [slug, { status: at === 'done' ? 'finished' : 'in-progress', furthestPosition: at === 'done' ? 7 : at, lastOpened: AT }]),
    ),
    lastLesson,
    lastTrack,
  });

/** Progress an earlier visit left, written before the page's scripts run (on every navigation of this page). */
const seed = (page: Page, saved: Saved, lastLesson: string | null = null, lastTrack: string | null = null): Promise<unknown> =>
  page.addInitScript((value) => window.localStorage.setItem('techconcepts:v2', value), record(saved, lastLesson, lastTrack));

/** Writes progress into the open page, as another tab or a lesson would have. */
const write = (page: Page, saved: Saved): Promise<void> => page.evaluate((value) => window.localStorage.setItem('techconcepts:v2', value), record(saved));

async function visit(page: Page, size = DESKTOP, path = '/tracks'): Promise<void> {
  await page.setViewportSize(size);
  await page.goto(path);
  await page.evaluate(() => document.fonts.ready);
  await settledFrame(page);
}

/** The page's own data: the tracks as the script reads them. */
const tracksOf = (page: Page): Promise<StateTrack[]> => page.evaluate(() => (JSON.parse(document.getElementById('know')!.textContent!) as { tracks: StateTrack[] }).tracks);

const allRows = (tracks: StateTrack[], mark: 'done' | number): Saved => Object.fromEntries(tracks.flatMap((t) => t.lessons).map((l) => [l.slug, mark]));
const slugsOf = async (page: Page): Promise<string[]> => [...new Set((await tracksOf(page)).flatMap((t) => t.lessons.map((l) => l.slug)))];

/** The lesson the side drawing shows: its last drawing's. */
const drawn = (page: Page): Promise<string> => page.locator('.pane__fig').evaluate((el) => [...el.querySelectorAll('use')].map((u) => u.getAttribute('href')!).filter((h) => h.startsWith('#f-')).at(-1)!.slice(3));
const rowBoxes = (page: Page): Promise<number[][]> =>
  page.locator('a.les').evaluateAll((rows) => rows.map((r) => { const b = r.getBoundingClientRect(); return [b.x, b.y + window.scrollY, b.width, b.height].map((v) => Math.round(v * 2) / 2); }));
const current = (page: Page): Promise<string[]> => page.locator('.jump[aria-current]').evaluateAll((a) => a.map((l) => l.getAttribute('data-track')!));
const scrollToRow = async (page: Page, slug: string, track = 'networking'): Promise<void> => {
  await lessonRow(page, slug, track).evaluate((el) => window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - window.innerHeight * 0.44 + el.getBoundingClientRect().height / 2));
  await scrollSettled(page);
  await page.waitForTimeout(250);
};

// ---------------------------------------------------------------- widths and rows

test('1 to 3: no sideways scroll and no purpose line over its name, with every row started, at seven widths', async ({ page }) => {
  await visit(page);
  await seed(page, allRows(await tracksOf(page), 3));
  for (const width of [320, 375, 768, 1000, 1240, 1440, 1920]) {
    await visit(page, { width, height: 812 });
    await expect(page.locator('a.les.is-started')).toHaveCount(34);
    // A 41-character purpose line beside the longest name (H17).
    await lessonRow(page, 'load-balancers').locator('.les__say').evaluate((el) => (el.textContent = 'A sealed tunnel, as far as the VPN server'));
    const bad = await page.evaluate(() => {
      const texts = (el: Element): DOMRect[] => {
        const range = document.createRange();
        range.selectNodeContents(el);
        return [...range.getClientRects()].filter((r) => r.width > 1);
      };
      const out: string[] = [];
      for (const row of document.querySelectorAll('a.les')) {
        const say = texts(row.querySelector('.les__say')!);
        const name = texts(row.querySelector('.les__name')!);
        if (say.some((a) => name.some((b) => a.left < b.right - 0.5 && b.left < a.right - 0.5 && a.top < b.bottom - 0.5 && b.top < a.bottom - 0.5))) out.push(row.textContent!);
        if (row.getBoundingClientRect().right > document.documentElement.clientWidth + 0.5) out.push(`${row.textContent} off the side`);
      }
      return { out, sideways: document.documentElement.scrollWidth - document.documentElement.clientWidth };
    });
    expect(bad, `at ${width}`).toEqual({ out: [], sideways: 0 });
  }
});

test('4 and 5: 14 then 20 rows, the shared four in both with their own addresses, and words from content alone', async ({ page }) => {
  await visit(page);
  await expect(page.locator('#how-the-internet-works a.les')).toHaveCount(14);
  await expect(page.locator('#networking a.les')).toHaveCount(20);
  for (const slug of ['what-is-dns', 'what-is-http', 'what-is-https', 'what-is-tls']) {
    await expect(lessonRow(page, slug, 'how-the-internet-works')).toHaveAttribute('href', `/how-the-internet-works/${slug}`);
    await expect(lessonRow(page, slug)).toHaveAttribute('href', `/networking/${slug}`);
  }
  // The drafts Home's prototype showed are not content.
  await expect(page.locator('main')).not.toContainText('Getting there, and in order');
});

// ---------------------------------------------------------------- the first screen and the bar

for (const size of [PHONE, DESKTOP]) {
  test(`7: the key, both track links and the first part are in the first screen at ${size.width}, in every state`, async ({ page }) => {
    await visit(page);
    const slugs = await slugsOf(page);
    const done = Object.fromEntries(slugs.map((s) => [s, 'done' as const]));
    const states: Saved[] = [{}, { 'what-is-udp': 3 }, { 'what-is-http': 'done' }, done, { 'load-balancers': 2 }];
    for (const saved of states) {
      await visit(page, size);
      await write(page, saved);
      await page.reload();
      await page.evaluate(() => document.fonts.ready);
      for (const selector of ['#go', '.jump >> nth=0', '.jump >> nth=1', '#how-the-internet-works .part h3 >> nth=0']) {
        await expect(page.locator(selector), `${selector} at ${size.width}, ${JSON.stringify(saved).slice(0, 40)}`).toBeInViewport({ ratio: 1 });
      }
    }
  });
}

test('8 and 9: each track link lands its heading under the bar, and so does the address with its anchor once the words have changed', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const size of [{ width: 320, height: 700 }, PHONE, DESKTOP]) {
    await visit(page, size);
    for (const id of ['networking', 'how-the-internet-works']) {
      await page.locator(`.jump[data-track="${id}"]`).click();
      await scrollSettled(page);
      const { heading, bar } = await page.evaluate((track) => ({ heading: document.querySelector(`#t-${track}`)!.getBoundingClientRect().top, bar: document.querySelector('.jumps')!.getBoundingClientRect().bottom }), id);
      expect(heading, `${id} at ${size.width}`).toBeGreaterThanOrEqual(bar - 0.5);
      expect(heading, `${id} at ${size.width}`).toBeLessThan(size.height / 2);
      await expect.poll(() => current(page)).toEqual([id]);
    }
  }
  await seed(page, { 'what-is-udp': 3, 'what-is-http': 'done' });
  await page.goto('about:blank');
  await visit(page, PHONE, '/tracks#networking');
  await scrollSettled(page);
  const { heading, bar } = await page.evaluate(() => ({ heading: document.querySelector('#t-networking')!.getBoundingClientRect().top, bar: document.querySelector('.jumps')!.getBoundingClientRect().bottom }));
  expect(heading).toBeGreaterThanOrEqual(bar - 0.5);
  expect(heading).toBeLessThan(400);
});

test('10 to 12: the bar marks the track you are reading, one at a time, and never the drawing’s', async ({ page }) => {
  await visit(page);
  const slugs = await slugsOf(page);
  const tour = (await tracksOf(page))[0]!.lessons.map((l) => l.slug);
  // Track 1 finished: the key offers a Networking lesson, and the top of the page is still track 1's.
  await seed(page, Object.fromEntries(tour.map((s) => [s, 'done' as const])));
  await visit(page);
  await expect.poll(() => drawn(page)).toBe('osi-model');
  expect(await current(page)).toEqual(['how-the-internet-works']);
  expect(slugs.length).toBe(30);
  // A Networking row under the pointer while the line is in track 1.
  await lessonRow(page, 'what-is-ssh', 'how-the-internet-works').evaluate((el) => window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - window.innerHeight * 0.3));
  await scrollSettled(page);
  await lessonRow(page, 'osi-model').hover();
  await page.waitForTimeout(400);
  await expect.poll(() => drawn(page)).toBe('osi-model');
  expect(await current(page)).toEqual(['how-the-internet-works']);
  for (const size of [PHONE, DESKTOP]) {
    await visit(page, size);
    await scrollToRow(page, 'arp');
    await expect.poll(() => current(page), { message: `${size.width} in Networking` }).toEqual(['networking']);
    for (const y of [0, 0.3, 0.6, 1]) {
      await page.evaluate((f) => window.scrollTo(0, f * document.documentElement.scrollHeight), y);
      await scrollSettled(page);
      await expect.poll(() => current(page).then((c) => c.length), { message: `${size.width} at ${y}` }).toBe(1);
    }
  }
});

test('13: the bar is still at the top with the page at its end', async ({ page }) => {
  for (const size of [PHONE, DESKTOP]) {
    await visit(page, size);
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    await scrollSettled(page);
    expect(await page.locator('.jumps').evaluate((el) => el.getBoundingClientRect().top), `at ${size.width}`).toBeCloseTo(0, 0);
  }
});

test('14, 24 to 26 and 40: two equal columns in line, the counts and bars, and the first bar moves nothing', async ({ page }) => {
  const columns = () =>
    page.locator('.jump').evaluateAll((jumps) =>
      jumps.map((j) => {
        const top = (s: string) => Math.round(j.querySelector(s)!.getBoundingClientRect().top);
        const bar = j.querySelector<HTMLElement>('.jump__bar')!;
        return { width: Math.round(j.getBoundingClientRect().width), name: top('.jump__name'), sum: top('.jump__sum'), bar: bar.hidden ? null : top('.jump__bar') };
      }),
    );
  for (const size of [{ width: 320, height: 700 }, PHONE, { width: 1000, height: 800 }, DESKTOP]) {
    await visit(page, size);
    await page.evaluate(() => window.localStorage.clear());
    await page.reload();
    await page.evaluate(() => document.fonts.ready);
    const boxes = () => Promise.all([page.locator('.jumps').boundingBox(), page.locator('.walk').boundingBox()]);
    const before = await boxes();
    const states: [Saved, string[], boolean][] = [
      [{}, ['14 lessons', '20 lessons'], false],
      [{ 'what-is-tcp': 'done' }, ['1 of 14 done', '0 of 20 done'], true],
      [{ 'what-is-tcp': 'done', 'what-is-udp': 'done', 'what-is-ip': 'done' }, ['3 of 14 done', '0 of 20 done'], true],
      [Object.fromEntries((await slugsOf(page)).map((s) => [s, 'done' as const])), ['All 14 done', 'All 20 done'], true],
    ];
    for (const [saved, counts, bars] of states) {
      await write(page, saved);
      await page.evaluate(() => window.dispatchEvent(new StorageEvent('storage', { key: null })));
      await expect(page.locator('.jump__sum')).toHaveText(counts);
      const [a, b] = await columns();
      expect(a, `${size.width} ${counts}`).toEqual(b);
      expect(a!.bar === null).toBe(!bars);
      expect((await boxes())[0], `the bar's box, ${size.width} ${counts}`).toEqual(before[0]);
      if (size.width >= 1000) expect((await boxes())[1]!.y, `the list, ${size.width} ${counts}`).toBe(before[1]!.y);
    }
  }
});

// ---------------------------------------------------------------- progress

test('18 and 24: a started row and the key open its step, a finished shared lesson is done in both tracks', async ({ page }) => {
  await seed(page, { 'what-is-udp': 3, 'what-is-http': 'done' });
  await visit(page);
  const udp = lessonRow(page, 'what-is-udp', 'how-the-internet-works');
  await expect(udp).toHaveAttribute('href', '/how-the-internet-works/what-is-udp?step=3');
  await expect(udp.locator('.les__at')).toHaveText('Step 3 of 5');
  await expect(page.locator('#go')).toHaveAttribute('href', '/how-the-internet-works/what-is-udp?step=3');
  for (const track of ['how-the-internet-works', 'networking']) {
    const row = lessonRow(page, 'what-is-http', track);
    await expect(row).toHaveClass(/is-done/);
    await expect(row).toHaveAttribute('href', `/${track}/what-is-http`);
    // 52: a screen reader hears it, and the check and number are decoration.
    await expect(row).toHaveAccessibleName('Requesting web pages HTTP Done');
    await expect(row.locator('.lamp-n')).toHaveAttribute('aria-hidden', 'true');
  }
  await expect(udp).toHaveAccessibleName('Quick, no guarantees UDP Step 3 of 5');
  await expect(page.locator('.pane')).toHaveAttribute('aria-hidden', 'true');
  for (const figure of await page.locator('.part__fig').all()) await expect(figure).toHaveAttribute('aria-hidden', 'true');
});

test('27: all done offers the Glossary on the plain key, with lesson 1 drawn', async ({ page }) => {
  await visit(page);
  await seed(page, Object.fromEntries((await slugsOf(page)).map((s) => [s, 'done' as const])));
  await visit(page);
  const go = page.locator('#go');
  await expect(go).toHaveAttribute('href', '/glossary');
  await expect(go).toHaveClass(/key--cap/);
  await expect(go).toHaveText('Look up a word');
  await expect.poll(() => drawn(page)).toBe('what-is-http');
});

test('31 and 32: storage that throws, or holds rubbish, is a first visit with no error', async ({ page }) => {
  const errors = collectErrors(page);
  await page.addInitScript(() => {
    Storage.prototype.getItem = () => {
      throw new Error('blocked');
    };
  });
  await visit(page);
  await expect(page.locator('#say')).toHaveText('Start at lesson 1, or anywhere.');
  await expect(page.locator('a.les.is-done, a.les.is-started')).toHaveCount(0);
  expect(errors).toEqual([]);
});

test('36: opening the page writes nothing, the old record included', async ({ page }) => {
  await page.goto('/about');
  const v1 = JSON.stringify({ version: 1, lastLesson: 'networking/dhcp', lessons: { 'networking/dhcp': { status: 'in-progress', furthestPosition: 2, lastOpened: AT } } });
  const v2 = record({ 'what-is-udp': 99, 'gone-lesson': 2 });
  await page.evaluate(([a, b]) => {
    window.localStorage.setItem('techconcepts:v1', a!);
    window.localStorage.setItem('techconcepts:v2', b!);
  }, [v1, v2]);
  await visit(page);
  await expect(page.locator('a.les.is-started')).not.toHaveCount(0);
  expect(await page.evaluate(() => [window.localStorage.getItem('techconcepts:v1'), window.localStorage.getItem('techconcepts:v2')])).toEqual([v1, v2]);
});

test('37 and 38: another tab’s change and its reset show here without a reload; focus and scroll stay', async ({ page, context }) => {
  await visit(page);
  await lessonRow(page, 'ports').focus();
  await scrollSettled(page);
  const y = await page.evaluate(() => window.scrollY);
  const other = await context.newPage();
  await other.goto('/about');
  await write(other, { 'what-is-udp': 'done' });
  await expect(lessonRow(page, 'what-is-udp', 'how-the-internet-works')).toHaveClass(/is-done/);
  await expect(page.locator('.jump__sum')).toHaveText(['1 of 14 done', '0 of 20 done']);
  await expect(page.locator('#say')).toHaveText('Next is HTTP.');
  await expect(lessonRow(page, 'ports')).toBeFocused();
  expect(await page.evaluate(() => window.scrollY)).toBe(y);
  await other.evaluate(() => window.localStorage.clear());
  await expect(page.locator('a.les.is-done')).toHaveCount(0);
  await expect(page.locator('.jump__bar:visible')).toHaveCount(0);
  await expect(page.locator('.jump__sum')).toHaveText(['14 lessons', '20 lessons']);
  await expect(page.locator('#say')).toHaveText('Start at lesson 1, or anywhere.');
  await expect(lessonRow(page, 'what-is-udp', 'how-the-internet-works').locator('.les__at')).toBeHidden();
});

test('39: a page brought back as it was (Back) reads progress again', async ({ page }) => {
  await visit(page);
  // Written by this same document: no storage event reaches it, as when a lesson finished after the page was left.
  await write(page, { 'what-is-udp': 'done' });
  await page.evaluate(() => window.dispatchEvent(new PageTransitionEvent('pageshow', { persisted: false })));
  await expect(page.locator('a.les.is-done')).toHaveCount(0);
  await page.evaluate(() => window.dispatchEvent(new PageTransitionEvent('pageshow', { persisted: true })));
  await expect(page.locator('a.les.is-done')).toHaveCount(1);
});

test('41 and H3: the list never moves when the words change, at every 10px from 320 to 999, in every state', async ({ page }) => {
  test.setTimeout(240_000);
  await visit(page);
  const tracks = await tracksOf(page);
  const base = { version: 2 as const, lastLesson: null, lastTrack: null };
  const lesson = (status: 'in-progress' | 'finished', furthestPosition: number) => ({ status, furthestPosition, lastOpened: AT });
  const openings = new Map<string, [string, string, string]>();
  const add = (lessons: Record<string, ReturnType<typeof lesson>>, lastTrack: string | null) => {
    const { heading, line, key } = lessonsState(tracks, { ...base, lessons, lastTrack, lastLesson: null }).opening;
    openings.set(`${heading}|${line}|${key}`, [heading, line, key]);
  };
  add({}, null);
  for (const track of tracks) {
    for (const [i, l] of track.lessons.entries()) {
      for (const position of [l.places.length - 4, l.places.length - 2, l.places.length - 1]) {
        const { heading, line, key } = lessonsState(tracks, { ...base, lessons: { [l.slug]: lesson('in-progress', position) }, lastLesson: l.slug, lastTrack: track.id }).opening;
        openings.set(`${heading}|${line}|${key}`, [heading, line, key]);
      }
      add(Object.fromEntries(track.lessons.slice(0, i).map((x) => [x.slug, lesson('finished', 1)])), track.id);
    }
  }
  add(Object.fromEntries(tracks.flatMap((t) => t.lessons).map((l) => [l.slug, lesson('finished', 1)])), null);
  const states = [...openings.values()];
  expect(states.length).toBeGreaterThan(100);
  const moved: string[] = [];
  for (const width of [...Array.from({ length: 68 }, (_, i) => 320 + i * 10), 999]) {
    await page.setViewportSize({ width, height: 812 });
    const worst = await page.evaluate((list) => {
      const [h, p, k] = [document.querySelector('#say')!, document.querySelector('#more')!, document.querySelector('#go span')!];
      const top = () => document.querySelector('.walk')!.getBoundingClientRect().top + window.scrollY;
      const served = [h.textContent!, p.textContent!, k.textContent!] as const;
      const first = top();
      let out: [number, string] = [0, ''];
      for (const [heading, line, key] of list) {
        [h.textContent, p.textContent, k.textContent] = [heading, line, key];
        const by = top() - first;
        if (Math.abs(by) > Math.abs(out[0])) out = [by, heading];
      }
      [h.textContent, p.textContent, k.textContent] = served;
      return out;
    }, states);
    if (Math.abs(worst[0]) > 0.5) moved.push(`${width}: ${worst[0]}px (${worst[1]})`);
  }
  expect(moved).toEqual([]);
});

test('41: from the served page to the settled one, the list does not move, in every state', async ({ page, browser }) => {
  const still = await browser.newContext({ javaScriptEnabled: false, baseURL: test.info().project.use.baseURL });
  const served = await still.newPage();
  await visit(page);
  const slugs = await slugsOf(page);
  const states: Saved[] = [{}, { 'load-balancers': 2 }, { 'what-is-http': 'done' }, Object.fromEntries(slugs.map((s) => [s, 'done' as const]))];
  const top = (p: Page) => p.locator('.walk').evaluate((el) => el.getBoundingClientRect().top + window.scrollY);
  const widths = [375, 700, 768, 1440];
  // Not visit(): it waits for animation frames, and with scripts off none comes.
  await served.goto('/tracks');
  // Asked, not awaited: with scripts off a headless Firefox answers no promise of the page's.
  await expect.poll(() => served.evaluate(() => document.fonts.status)).toBe('loaded');
  const before: number[] = [];
  for (const width of widths) {
    await served.setViewportSize({ width, height: 812 });
    before.push(await top(served));
  }
  // One load a state; the layout at another width is the stylesheet's alone.
  for (const saved of states) {
    await write(page, saved);
    await page.reload();
    await page.evaluate(() => document.fonts.ready);
    for (const [i, width] of widths.entries()) {
      await page.setViewportSize({ width, height: 812 });
      await settledFrame(page);
      expect(await top(page), `${width} ${Object.keys(saved)[0]}`).toBeCloseTo(before[i]!, 0);
    }
  }
  await still.close();
});

// ---------------------------------------------------------------- the drawing

test('42 and 46: under 140ms of pointing changes nothing; resting changes the drawing alone and moves no row', async ({ page }) => {
  await visit(page);
  await scrollToRow(page, 'arp');
  const at = await drawn(page);
  expect(at).toBe('arp');
  const boxes = await rowBoxes(page);
  // 60ms on a row, timed inside the page: a busy machine cannot stretch it past the 140ms.
  await lessonRow(page, 'router').evaluate(
    (row) =>
      new Promise<void>((done) => {
        row.dispatchEvent(new PointerEvent('pointerenter', { pointerType: 'mouse' }));
        setTimeout(() => {
          row.dispatchEvent(new PointerEvent('pointerleave', { pointerType: 'mouse' }));
          done();
        }, 60);
      }),
  );
  await page.waitForTimeout(400);
  const box = (await lessonRow(page, 'router').boundingBox())!;
  expect(await drawn(page)).toBe('arp');
  await page.mouse.move(box.x + 60, box.y + box.height / 2);
  await expect.poll(() => drawn(page)).toBe('router');
  expect(await rowBoxes(page)).toEqual(boxes);
  // A second row before the first drawing has faded in: one drawing is left, the second.
  const next = (await lessonRow(page, 'dhcp').boundingBox())!;
  await page.mouse.move(box.x + 60, box.y + 2);
  await page.mouse.move(next.x + 60, next.y + next.height / 2);
  await expect.poll(() => drawn(page)).toBe('dhcp');
  await page.waitForTimeout(500);
  expect(await page.locator('.pane__fig > svg use').evaluateAll((u) => [...new Set(u.map((x) => x.getAttribute('href')))])).toEqual(['#f-dhcp']);
});

test('43 to 45: nothing changes while the page moves; leaving the list keeps the drawing; a touch is not pointing', async ({ page }) => {
  await visit(page);
  await scrollToRow(page, 'osi-model');
  await expect.poll(() => drawn(page)).toBe('osi-model');
  // Watches the drawing over a slow scroll: each change is noted with the time of the last scroll before it.
  await page.evaluate(() => {
    const w = window as unknown as { __changes: number[]; __last: number };
    w.__changes = [];
    w.__last = 0;
    addEventListener('scroll', () => (w.__last = performance.now()));
    new MutationObserver((list) => {
      if (list.some((m) => m.addedNodes.length > 0)) w.__changes.push(performance.now() - w.__last);
    }).observe(document.querySelector('.pane__fig')!, { childList: true });
  });
  for (let i = 0; i < 40; i += 1) {
    await page.evaluate(() => window.scrollBy(0, 16));
    await page.waitForTimeout(30);
  }
  await page.waitForTimeout(400);
  const changes = await page.evaluate(() => (window as unknown as { __changes: number[] }).__changes);
  expect(changes.length).toBeGreaterThan(0);
  expect(changes.filter((since) => since < 95), 'a change while the page was moving').toEqual([]);
  // Point at a row, then leave the list: the drawing stays.
  await scrollToRow(page, 'arp');
  const box = (await lessonRow(page, 'router').boundingBox())!;
  await page.mouse.move(box.x + 60, box.y + box.height / 2);
  await expect.poll(() => drawn(page)).toBe('router');
  await page.mouse.move(10, 500);
  await page.waitForTimeout(500);
  expect(await drawn(page)).toBe('router');
  // A touch pointer entering a row is not pointing.
  await lessonRow(page, 'dhcp').evaluate((el) => el.dispatchEvent(new PointerEvent('pointerenter', { pointerType: 'touch' })));
  await page.waitForTimeout(400);
  expect(await drawn(page)).toBe('router');
});

test('47: at the end of a short and a tall window the drawing is a Networking lesson, and pointing still answers', async ({ page }) => {
  for (const height of [600, 1200]) {
    // Off every row: a pointer left on one by the pass before is pointing, and Firefox says so on the new page.
    await page.mouse.move(0, 0);
    await visit(page, { width: 1440, height });
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    await scrollSettled(page);
    const [tour, networking] = (await tracksOf(page)).map((t) => t.lessons.map((l) => l.slug));
    const only = networking!.filter((slug) => !tour!.includes(slug));
    await expect.poll(async () => only.includes(await drawn(page))).toBe(true);
    await lessonRow(page, 'vpn').hover();
    await expect.poll(() => drawn(page)).toBe('vpn');
  }
});

test('48: Tab reaches the key, both track links, then the 34 rows in order, each on screen below the bar with a ring', async ({ page }) => {
  for (const size of [PHONE, DESKTOP]) {
    await visit(page, size);
    await page.locator('#go').focus();
    for (const id of ['how-the-internet-works', 'networking']) {
      await page.keyboard.press('Tab');
      await expect(page.locator(`.jump[data-track="${id}"]`)).toBeFocused();
    }
    const read = () =>
      page.evaluate(() => {
        const el = document.activeElement as HTMLElement;
        const box = el.getBoundingClientRect();
        const bar = document.querySelector('.jumps')!.getBoundingClientRect();
        return {
          href: el.getAttribute('href'),
          whole: bar.top >= -0.5 && box.top >= bar.bottom - 0.5 && box.bottom <= window.innerHeight + 0.5,
          ring: getComputedStyle(el).outlineStyle !== 'none',
        };
      });
    const hrefs = await page.locator('a.les').evaluateAll((rows) => rows.map((r) => r.getAttribute('href')));
    for (const href of hrefs) {
      await page.keyboard.press('Tab');
      await scrollSettled(page);
      expect(await read(), `${href} at ${size.width}`).toEqual({ href, whole: true, ring: true });
    }
    for (const href of hrefs.slice(0, -1).reverse()) {
      await page.keyboard.press('Shift+Tab');
      await scrollSettled(page);
      expect(await read(), `back to ${href} at ${size.width}`).toEqual({ href, whole: true, ring: true });
    }
  }
});

test('49 and 50: the focused row holds the drawing against the pointer, until it is off screen', async ({ page }) => {
  await visit(page);
  await lessonRow(page, 'what-is-http', 'how-the-internet-works').focus();
  await page.keyboard.press('Shift+Tab');
  await page.keyboard.press('Tab');
  await expect.poll(() => drawn(page)).toBe('what-is-http');
  await lessonRow(page, 'what-is-https', 'how-the-internet-works').hover();
  await page.waitForTimeout(500);
  expect(await drawn(page)).toBe('what-is-http');
  await page.mouse.move(5, 5);
  await scrollToRow(page, 'nat');
  await expect.poll(() => drawn(page)).toBe('nat');
});

test('51: Shift+Tab from the footer lands the end link clear of the bar in a short window', async ({ page }) => {
  // A phone's width, where the end stacks and the page scrolls far enough to put the link behind the bar.
  await visit(page, { width: 375, height: 400 });
  const link = page.getByRole('link', { name: 'How a lesson is made and checked' });
  await link.evaluate((el) => window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 30));
  await page.locator('.site-foot a').first().evaluate((el) => (el as HTMLElement).focus({ preventScroll: true }));
  expect(await link.evaluate((el) => el.getBoundingClientRect().top), 'the link starts behind the bar').toBeLessThan(40);
  await page.keyboard.press('Shift+Tab');
  await expect(link).toBeFocused();
  await scrollSettled(page);
  const { top, bar } = await link.evaluate((el) => ({ top: el.getBoundingClientRect().top, bar: document.querySelector('.jumps')!.getBoundingClientRect().bottom }));
  expect(top).toBeGreaterThanOrEqual(bar);
});

test('53: under reduced motion nothing animates, and a map’s message is at the end of its way at once', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await visit(page);
  const running = () => page.evaluate(() => document.getAnimations().length);
  const at = () => page.locator('.pane__fig .pkt').last().getAttribute('transform');
  await scrollToRow(page, 'what-is-dns');
  expect(await running()).toBe(0);
  await lessonRow(page, 'ports').hover();
  await expect.poll(() => drawn(page)).toBe('ports');
  const first = await at();
  await page.waitForTimeout(700);
  expect(await at()).toBe(first);
  expect(await running()).toBe(0);
  await expect(page.locator('.pane__fig .is-new')).toHaveCount(0);
  await lessonRow(page, 'nat').focus();
  expect(await running()).toBe(0);
});

test('a map’s message crosses once when motion is allowed, and stays at the end', async ({ page }) => {
  await visit(page);
  // Every place the message of the Ports drawing is put, noted as it happens: a slow machine cannot miss the crossing.
  await page.evaluate(() => {
    const seen: string[] = [];
    (window as unknown as { __at: string[] }).__at = seen;
    new MutationObserver((list) => {
      for (const m of list) {
        const el = m.target as Element;
        if (el.matches('.pkt') && el.closest('svg[data-slug="ports"]')) seen.push(el.getAttribute('transform')!);
      }
    }).observe(document.querySelector('.pane__fig')!, { subtree: true, attributes: true, attributeFilter: ['transform'] });
  });
  const at = () => page.evaluate(() => (window as unknown as { __at: string[] }).__at);
  await lessonRow(page, 'ports').focus();
  await expect.poll(() => drawn(page)).toBe('ports');
  await page.waitForTimeout(3000);
  const first = await at();
  expect(new Set(first).size, 'places on the way').toBeGreaterThan(3);
  await page.waitForTimeout(1500);
  expect((await at()).length, 'moves after it arrived').toBe(first.length);
});

// ---------------------------------------------------------------- larger text, turning the screen, a scroll mid-rest

/**
 * Words that are cut, on top of other words or outside the window, in the page's own part (the header's is F32's).
 * The drawings' labels are not words of the page.
 */
const spilled = (page: Page): Promise<string[]> =>
  page.evaluate(() => {
    const out: string[] = [];
    const room = document.documentElement.clientWidth;
    const lines: { el: Element; box: DOMRect }[] = [];
    const walker = document.createTreeWalker(document.querySelector('main')!, NodeFilter.SHOW_TEXT);
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      const el = node.parentElement!;
      if (node.textContent!.trim() === '' || el.closest('svg, script, style, .sr, [hidden]') || el.getClientRects().length === 0) continue;
      const range = document.createRange();
      range.selectNodeContents(node);
      for (const box of range.getClientRects()) if (box.width > 1) lines.push({ el, box });
    }
    const name = (el: Element) => `${el.closest('a, h1, h2, h3, p')?.textContent?.trim().slice(0, 40)}`;
    for (const { el, box } of lines) {
      if (box.left < -0.5 || box.right > room + 0.5) out.push(`outside: ${name(el)}`);
      // A box that clips, or the bar, which the page under it scrolls past: its words stay inside it.
      for (let up: Element | null = el; up; up = up.parentElement) {
        if (up.matches('.jumps') || getComputedStyle(up).overflow !== 'visible') {
          const frame = up.getBoundingClientRect();
          if (box.top < frame.top - 3 || box.bottom > frame.bottom + 3 || box.right > frame.right + 1) out.push(`cut: ${name(el)}`);
        }
        if (up.tagName === 'MAIN') break;
      }
    }
    // Line boxes of tight headings reach into each other by a few px: only a real overlap counts.
    lines.forEach((a, i) =>
      lines.slice(i + 1).forEach((b) => {
        const across = Math.min(a.box.right, b.box.right) - Math.max(a.box.left, b.box.left);
        const down = Math.min(a.box.bottom, b.box.bottom) - Math.max(a.box.top, b.box.top);
        if (a.el !== b.el && across > 2 && down > Math.min(a.box.height, b.box.height) * 0.3) out.push(`overlap: ${name(a.el)} / ${name(b.el)}`);
      }),
    );
    for (const el of document.querySelectorAll('main *:not(svg, svg *, .pane, .pane *)')) if (el.getBoundingClientRect().right > room + 0.5 && !el.closest('.part__fig, .walk__end, .store')) out.push(`off the side: ${el.className}`);
    return [...new Set(out)];
  });

/** Words of the bar that are broken over more than one line. */
const brokenInBar = (page: Page): Promise<string[]> =>
  page.locator('.jumps').evaluate((bar) => {
    const out: string[] = [];
    const walker = document.createTreeWalker(bar, NodeFilter.SHOW_TEXT);
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      for (const word of node.textContent!.matchAll(/\S+/g)) {
        const range = document.createRange();
        range.setStart(node, word.index);
        range.setEnd(node, word.index + word[0].length);
        if (new Set([...range.getClientRects()].map((box) => Math.round(box.top))).size > 1) out.push(`broken in the bar: ${word[0]}`);
      }
    }
    return out;
  });

test('text at 150% and 200%: nothing is cut, overlapped or off the side, and what stays put clears the bar as it grew', async ({ page }) => {
  test.setTimeout(300_000);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await visit(page);
  const bad: string[] = [];
  for (const percent of [150, 200]) {
    for (const width of [320, 375, 768, 1000, 1440]) {
      await visit(page, { width, height: 812 });
      await write(page, { 'what-is-udp': 3, 'what-is-http': 'done' });
      await page.reload();
      await page.addStyleTag({ content: `:root { font-size: ${percent}% !important; }` });
      await page.evaluate(() => document.fonts.ready);
      await settledFrame(page);
      await settledFrame(page);
      // The reload may bring back the last round's scroll, and words under the bar are not overlapped words.
      await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
      await scrollSettled(page);
      bad.push(...(await spilled(page)).map((w) => `${width} at ${percent}: ${w}`));
      if (width >= 768) bad.push(...(await brokenInBar(page)).map((w) => `${width} at ${percent}: ${w}`));
      // The drawing's name too, on the lesson with the longest one, and a focused row under the bar as it now is.
      await lessonRow(page, 'what-is-tls', 'how-the-internet-works').focus();
      await page.keyboard.press('Shift+Tab');
      await page.keyboard.press('Tab');
      await scrollSettled(page);
      const at = await page.evaluate(() => {
        const bar = document.querySelector('.jumps')!.getBoundingClientRect();
        const row = document.activeElement!.getBoundingClientRect();
        const pane = document.querySelector('.pane')!.getBoundingClientRect();
        return { row: row.top - bar.bottom, pane: pane.height > 0 ? pane.top - bar.bottom : 0 };
      });
      if (at.row < -0.5) bad.push(`${width} at ${percent}: the focused row is ${-at.row}px under the bar`);
      if (at.pane < -0.5) bad.push(`${width} at ${percent}: the drawing starts ${-at.pane}px under the bar`);
    }
  }
  // With a lesson done in each track the counts are at their widest, and the bar must not grow down the page.
  const done = Object.fromEntries((await tracksOf(page)).map((t) => [t.lessons[0]!.slug, 'done' as const]));
  for (const width of [1000, 1040, 1100, 1160, 1440]) {
    await visit(page, { width, height: 812 });
    await write(page, done);
    await page.reload();
    await page.addStyleTag({ content: ':root { font-size: 200% !important; }' });
    await page.evaluate(() => document.fonts.ready);
    await settledFrame(page);
    await settledFrame(page);
    const height = await page.locator('.jumps').evaluate((bar) => bar.getBoundingClientRect().height);
    if (height > 200) bad.push(`${width} at 200: the bar is ${height}px tall`);
    bad.push(...(await brokenInBar(page)).map((w) => `${width} at 200: ${w}`));
  }
  expect(bad.slice(0, 20), `${bad.length} faults`).toEqual([]);
});

test('turning the screen or narrowing the window moves the drawing and its leader to a row in view, with no scroll', async ({ page }) => {
  for (const [from, to] of [
    [{ width: 768, height: 1024 }, { width: 1024, height: 768 }],
    [DESKTOP, { width: 1010, height: 900 }],
  ] as const) {
    await visit(page, from);
    await scrollToRow(page, 'nat');
    await page.setViewportSize(to);
    await page.waitForTimeout(600);
    const on = await page.locator('a.les.is-on').evaluate((row) => {
      const box = row.getBoundingClientRect();
      return { slug: (row as HTMLElement).dataset.slug!, seen: box.bottom > 0 && box.top < window.innerHeight };
    });
    expect(on.seen, `${on.slug} after ${from.width} to ${to.width}`).toBe(true);
    await expect.poll(() => drawn(page)).toBe(on.slug);
  }
});

// WebKit threw the page to its top, or near it, when the window crossed 1000px: an iPad turned.
test('crossing 1000px, either way, keeps the reader’s place, or goes to the foot of a shorter page', async ({ page, browserName }) => {
  const tall = { width: 820, height: 1180 };
  const wide = { width: 1180, height: 820 };
  const lost: string[] = [];
  for (const [from, to] of [[tall, wide], [wide, tall]] as const) {
    for (const start of [200, 400, 900, 2500, 3700]) {
      await visit(page, from);
      // Firefox anchors the scroll to what is on screen, which holds the reader's rows over a reflow and not the number
      // compared here. The loss this test is for is WebKit's.
      if (browserName === 'firefox') await page.addStyleTag({ content: '* { overflow-anchor: none !important }' });
      await page.evaluate((top) => window.scrollTo({ top, behavior: 'instant' }), start);
      await settledFrame(page);
      await settledFrame(page);
      const before = await page.evaluate(() => window.scrollY);
      await page.setViewportSize(to);
      await page.waitForTimeout(600);
      const { y, max } = await page.evaluate(() => ({ y: window.scrollY, max: document.documentElement.scrollHeight - window.innerHeight }));
      // The last start is below the foot of the shorter page.
      if (start === 3700 && from === tall) expect(before).toBeGreaterThan(max);
      if (Math.abs(y - Math.min(before, max)) > 2) lost.push(`${from.width} to ${to.width} from ${before}: ${y}`);
    }
  }
  expect(lost).toEqual([]);
});

test('a scroll inside the 140ms of pointing changes nothing until it rests', async ({ page }) => {
  await visit(page);
  await scrollToRow(page, 'arp');
  await expect.poll(() => drawn(page)).toBe('arp');
  // Timed inside the page: enter a row, and keep the page moving from 60ms on.
  const seen = await lessonRow(page, 'router').evaluate(async (row) => {
    const wait = (ms: number) => new Promise((done) => setTimeout(done, ms));
    const shown = () => [...document.querySelectorAll('.pane__fig use')].map((u) => u.getAttribute('href')!).filter((h) => h.startsWith('#f-')).at(-1)!;
    const all: string[] = [];
    row.dispatchEvent(new PointerEvent('pointerenter', { pointerType: 'mouse' }));
    await wait(60);
    for (let i = 0; i < 12; i += 1) {
      window.scrollBy(0, 1);
      await wait(30);
      all.push(shown());
    }
    return [...new Set(all)];
  });
  expect(seen).toEqual(['#f-arp']);
});

// ---------------------------------------------------------------- every word's contrast, and the stored drawings

for (const colorScheme of ['dark', 'light'] as const) {
  test(`every word on the page is 4.5:1 or better on what is behind it, ${colorScheme}`, async ({ page }) => {
    await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
    // Done, part way and new rows, so their words are all on the page.
    await seed(page, { 'what-is-udp': 3, 'what-is-http': 'done' });
    for (const size of [PHONE, DESKTOP]) {
      await visit(page, size);
      const faults = await page.evaluate(() => {
        const rgb = (colour: string): number[] => {
          const g = document.createElement('canvas').getContext('2d', { willReadFrequently: true })!;
          g.fillStyle = colour;
          g.fillRect(0, 0, 1, 1);
          return [...g.getImageData(0, 0, 1, 1).data];
        };
        const lum = (c: number[]) => {
          const f = (v: number) => (v / 255 <= 0.04045 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4);
          return 0.2126 * f(c[0]!) + 0.7152 * f(c[1]!) + 0.0722 * f(c[2]!);
        };
        const behind = (el: Element | null): number[] => {
          if (!el) return rgb(getComputedStyle(document.body).backgroundColor);
          const own = rgb(getComputedStyle(el).backgroundColor);
          if (own[3] === 0) return behind(el.parentElement);
          const under = own[3] === 255 ? own : behind(el.parentElement);
          return [0, 1, 2].map((i) => (own[i]! * own[3]! + under[i]! * (255 - own[3]!)) / 255);
        };
        const out: string[] = [];
        let count = 0;
        const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        for (let node = walker.nextNode(); node; node = walker.nextNode()) {
          const el = node.parentElement!;
          // The words on the drawing and on the bands lie on painted fields: the test of those reads the pixels.
          if (node.textContent!.trim() === '' || el.closest('svg, script, style, .sr, [hidden], .pane, .part__head') || el.getClientRects().length === 0) continue;
          count += 1;
          // A painted face (the key) has a gradient, not a colour: its words have to hold on every stop of it.
          let painted: Element | null = el;
          while (painted && getComputedStyle(painted).backgroundImage === 'none' && rgb(getComputedStyle(painted).backgroundColor)[3] === 0) painted = painted.parentElement;
          const stops = painted ? (getComputedStyle(painted).backgroundImage.match(/(rgba?|color|oklch|oklab)\([^()]*\)/g) ?? []).map(rgb).filter((c) => c[3] === 255) : [];
          const a = lum(rgb(getComputedStyle(el).color));
          const ratio = Math.min(...(stops.length ? stops : [behind(el)]).map((c) => (Math.max(a, lum(c)) + 0.05) / (Math.min(a, lum(c)) + 0.05)));
          if (ratio < 4.5) out.push(`${node.textContent!.trim().slice(0, 30)} ${ratio.toFixed(2)}`);
        }
        return { count, out: [...new Set(out)] };
      });
      expect(faults.count).toBeGreaterThan(100);
      expect(faults.out, `at ${size.width}`).toEqual([]);
    }
  });
}

test('the stored drawings do not animate', async ({ page }) => {
  await page.setViewportSize(DESKTOP);
  await page.goto('/tracks');
  expect(await page.evaluate(() => document.getAnimations().filter((a) => (a.effect as KeyframeEffect).target?.closest('.store')).length)).toBe(0);
});

// ---------------------------------------------------------------- with no script

for (const colorScheme of ['dark', 'light'] as const) {
  test.describe(`without JavaScript, ${colorScheme}`, () => {
    test.use({ javaScriptEnabled: false, colorScheme, viewport: PHONE });

    test('54: 34 links, both track links, the first visit’s words, lesson 1 drawn, and no theme switch', async ({ page }) => {
      await page.goto('/tracks');
      expect(await page.locator('a.les').evaluateAll((a) => a.filter((l) => /^\/[a-z-]+\/[a-z0-9-]+$/.test(l.getAttribute('href')!)).length)).toBe(34);
      await expect(page.locator('.jump')).toHaveCount(2);
      await expect(page.locator('#say')).toHaveText('Start at lesson 1, or anywhere.');
      await expect(page.locator('#go')).toHaveAttribute('href', '/how-the-internet-works/what-is-http');
      await expect(page.locator('.theme-toggle')).toBeHidden();
      expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBe(0);
      await page.setViewportSize(DESKTOP);
      await expect(page.locator('.pane__fig use').first()).toHaveAttribute('href', '#f-what-is-http');
      await expect(page.locator('.pane__fig')).toBeVisible();
    });
  });
}

// ---------------------------------------------------------------- contrast, targets and requests

/** The lowest contrast of an element's words against what is painted behind them: the words are hidden for the picture. */
async function contrast(page: Page, selector: string): Promise<number> {
  const target = page.locator(selector);
  const color = await target.evaluate((el) => getComputedStyle(el).color);
  await target.evaluate((el) => ((el as HTMLElement).style.visibility = 'hidden'));
  const box = (await target.evaluate((el) => {
    const range = document.createRange();
    range.selectNodeContents(el);
    const b = range.getBoundingClientRect();
    return { x: b.x, y: b.y, width: b.width, height: b.height };
  }))!;
  const shot = await page.screenshot({ clip: box, animations: 'disabled' });
  await target.evaluate((el) => ((el as HTMLElement).style.visibility = ''));
  return page.evaluate(
    async ([data, ink]) => {
      const image = new Image();
      image.src = `data:image/png;base64,${data}`;
      await image.decode();
      const canvas = document.createElement('canvas');
      [canvas.width, canvas.height] = [image.width, image.height];
      const g = canvas.getContext('2d')!;
      g.drawImage(image, 0, 0);
      const lum = (r: number, gr: number, b: number) => {
        const f = (v: number) => (v / 255 <= 0.04045 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4);
        return 0.2126 * f(r) + 0.7152 * f(gr) + 0.0722 * f(b);
      };
      const [r, gr, b] = ink!.match(/\d+/g)!.map(Number);
      const a = lum(r!, gr!, b!);
      const px = g.getImageData(0, 0, canvas.width, canvas.height).data;
      let worst = 21;
      for (let i = 0; i < px.length; i += 4) {
        const l = lum(px[i]!, px[i + 1]!, px[i + 2]!);
        worst = Math.min(worst, (Math.max(a, l) + 0.05) / (Math.min(a, l) + 0.05));
      }
      return worst;
    },
    [shot.toString('base64'), color] as const,
  );
}

for (const colorScheme of ['dark', 'light'] as const) {
  test(`55, ${colorScheme}: the words over the drawing and the titles on their bands are 4.5:1 or better`, async ({ page, browserName }) => {
    test.setTimeout(180_000);
    await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
    for (const width of [1000, 1920]) {
      await visit(page, { width, height: 900 });
      await scrollToRow(page, 'what-is-dns', 'how-the-internet-works');
      for (const row of await page.locator('a.les').all()) {
        await row.focus();
        await page.keyboard.press('Shift+Tab');
        await page.keyboard.press('Tab');
        // Near the foot the drawing leaves with its list. Firefox centres a focused row, which can take the name under
        // the header: the words are measured where they can be read, so the page is brought back until they are.
        const under = await page.locator('.pane').evaluate((el) => el.getBoundingClientRect().top - document.querySelector('.jumps')!.getBoundingClientRect().bottom);
        if (browserName === 'firefox' && under < -0.5) {
          await page.evaluate((by) => window.scrollBy(0, by), under);
          await scrollSettled(page);
          await row.evaluate((el) => { (el as HTMLElement).blur(); (el as HTMLElement).focus({ preventScroll: true }); });
          await expect.poll(async () => (await row.getAttribute('href'))!.endsWith(await drawn(page))).toBe(true);
        }
        const bar = (await page.locator('.jumps').boundingBox())!;
        expect((await page.locator('.pane__name .name').boundingBox())!.y, 'the name is under the header').toBeGreaterThanOrEqual(bar.y + bar.height);
        for (const words of ['.pane__name .name', '.pane__full']) {
          if ((await page.locator(words).textContent()) !== '') expect(await contrast(page, words), `${words} for ${await row.getAttribute('href')} at ${width}`).toBeGreaterThanOrEqual(4.5);
        }
      }
    }
    await visit(page, PHONE);
    for (const title of await page.locator('.part h3').all()) {
      const id = (await title.getAttribute('id'))!;
      await title.scrollIntoViewIfNeeded();
      await page.evaluate(() => window.scrollBy(0, 200));
      expect(await contrast(page, `#${id}`), id).toBeGreaterThanOrEqual(4.5);
    }
  });
}

test('56: every link and the key are at least 44px tall', async ({ page }) => {
  for (const size of [PHONE, DESKTOP]) {
    await visit(page, size);
    const short = await page.locator('main a').evaluateAll((links) => links.flatMap((a) => [...a.getClientRects()].filter((r) => r.height < 43.5).map((r) => `${a.textContent} ${r.height}`)));
    expect(short, `at ${size.width}`).toEqual([]);
  }
});

test('57: the page asks for nothing on hover, focus, scroll or a change of lesson', async ({ page }) => {
  await visit(page);
  await page.waitForLoadState('load');
  await page.waitForTimeout(1000);
  const asked: string[] = [];
  page.on('request', (request) => asked.push(request.url()));
  for (const slug of ['osi-model', 'packets', 'ip-address', 'mac-address', 'switch', 'arp', 'subnetting', 'router', 'dhcp', 'ports']) {
    await lessonRow(page, slug).hover();
    await page.waitForTimeout(200);
  }
  await lessonRow(page, 'vpn').focus();
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(500);
  expect(asked).toEqual([]);
});

// ---------------------------------------------------------------- links

test('61: no page links to the old track addresses', async ({ page }) => {
  await visit(page);
  const pages = ['/', '/tracks', '/about', '/glossary', '/does-not-exist', ...(await page.locator('a.les').evaluateAll((a) => a.map((l) => l.getAttribute('href')!)))];
  const bad: string[] = [];
  for (const path of pages) {
    const html = await (await page.request.get(path)).text();
    for (const m of html.matchAll(/href="\/(networking|how-the-internet-works)\/?["#?]/g)) bad.push(`${path}: ${m[0]}`);
  }
  expect(bad).toEqual([]);
});

test('62: on a lesson, the track’s name and Back to the track open its part of the Lessons page', async ({ page }) => {
  // VPN is the track's last lesson: its end row has no next lesson, only the way back.
  await visit(page, DESKTOP, '/networking/vpn?step=99');
  await expect(page.locator('.console a', { hasText: 'Back to the track' }).first()).toHaveAttribute('href', '/tracks#networking');
  await expect(page.locator('.console a', { hasText: 'Networking Concepts' }).first()).toHaveAttribute('href', '/tracks#networking');
  await page.locator('.console a', { hasText: 'Networking Concepts' }).first().click();
  await expect(page).toHaveURL(/\/tracks#networking$/);
});
