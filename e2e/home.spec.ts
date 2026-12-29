import { expect, test, type Page } from '@playwright/test';
import { settledFrame, scrollSettled, pageOverflow } from './support';

/*
 * Home (prototypes/d27-home.md; prototypes/d27-cases.md, the B46 attack cases, whose numbers the tests carry). The scene
 * runs on requestAnimationFrame, so where time matters the page's clock is Playwright's: `run` is the reader waiting.
 * Each test sets its own window, so the file runs the same in any desktop project.
 */

const LESSON = '/how-the-internet-works/what-is-http';
const size = (page: Page, width: number, height = 900) => page.setViewportSize({ width, height });
const calm = (page: Page) => page.emulateMedia({ reducedMotion: 'reduce' });
const isCalm = (page: Page) => page.evaluate(() => matchMedia('(prefers-reduced-motion: reduce)').matches);
/** For a case about motion: with less motion asked for Home has no Play button, no travel and no run by itself (d27-home.md, "Reduced motion"). */
const needsMotion = () => test.skip(test.info().project.name === 'reduced-motion', 'needs motion: with less motion there is no Play button, travel or run by itself (d27-home.md)');

interface Options {
  width?: number;
  height?: number;
  clock?: boolean;
  theme?: 'light' | 'dark';
}

async function home(page: Page, { width = 1440, height = 900, clock = false, theme }: Options = {}): Promise<void> {
  await size(page, width, height);
  if (theme) await page.addInitScript((t) => localStorage.setItem('techconcepts:theme', t), theme);
  if (clock) await page.clock.install({ time: 0 });
  await page.goto('/');
  await page.evaluate(() => document.fonts.ready);
  if (clock) await page.clock.pauseAt(60_000);
}

/** Lets the page's clock run, then finishes the CSS moves it started, which the fake clock does not drive. */
async function run(page: Page, ms: number): Promise<void> {
  await page.clock.runFor(ms);
  await finish(page);
}
const finish = (page: Page) =>
  page.evaluate(() => {
    for (const a of document.getAnimations()) if (Number.isFinite(Number(a.effect?.getTiming().iterations))) a.finish();
  });

const onStep = (page: Page): Promise<string> => page.evaluate(() => document.querySelector('.stage.is-playing .step.is-on')?.getAttribute('data-step') ?? '0');
const playLabel = (page: Page) => page.locator('#play');
const state = (page: Page) =>
  page.evaluate(() => ({
    step: document.querySelector('.stage.is-playing .step.is-on')?.getAttribute('data-step') ?? '0',
    done: document.querySelector<HTMLElement>('#enter')!.style.getPropertyValue('--done'),
    message: document.querySelector('#nm-tag-1')!.getAttribute('transform'),
    picture: document.querySelector('#map svg')!.getAttribute('viewBox'),
    scroll: scrollY,
  }));

/** Presses Enter's bar and gets the scene to its first step. */
async function start(page: Page): Promise<void> {
  await page.locator('#enter').click();
  await run(page, 200);
}

/** A box in the window. */
const box = (page: Page, selector: string) =>
  page.locator(selector).first().evaluate((el) => {
    const r = el.getBoundingClientRect();
    return { top: r.top, left: r.left, right: r.right, bottom: r.bottom, width: r.width, height: r.height };
  });
const inWindow = async (page: Page, selector: string): Promise<boolean> => {
  const b = await box(page, selector);
  const w = page.viewportSize()!;
  return b.width > 0 && b.top >= -0.5 && b.left >= -0.5 && b.right <= w.width + 0.5 && b.bottom <= w.height + 0.5;
};

/**
 * Every piece of text against what is really painted behind it: the page is photographed with its text made invisible,
 * and the worst pixel under each text's lines is compared with its colour. `over`: the words over the drawing (.over)
 * too, the names of places with the halo they carry.
 */
async function worst(page: Page, fullPage = true, over = false): Promise<{ text: string; ratio: number; need: number }[]> {
  const texts = await page.evaluate(([fullPage, over]) => {
    const out: { text: string; colour: string; rects: number[][] }[] = [];
    const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let node: Node | null;
    while ((node = walk.nextNode())) {
      const el = node.parentElement!;
      const text = node.textContent!.trim();
      if (!text || el.closest(`svg, script, noscript, style, .sr, .skip-link${over ? '' : ', .over'}`)) continue;
      let shown = true;
      for (let a: Element | null = el; a; a = a.parentElement) {
        const c = getComputedStyle(a);
        if (c.display === 'none' || c.visibility === 'hidden' || Number(c.opacity) === 0) shown = false;
        if (c.clipPath.startsWith('inset(50%')) shown = false;
      }
      if (!shown) continue;
      const range = document.createRange();
      range.selectNodeContents(node);
      // Only what is shown of it: a caption that scrolls holds lines past its foot.
      const clips: DOMRect[] = [];
      for (let a: Element | null = el; a && a !== document.body; a = a.parentElement) if (getComputedStyle(a).overflowY !== 'visible') clips.push(a.getBoundingClientRect());
      // A number in a round mark stands in its middle: its text box reaches past the circle, to the ring around it.
      if (getComputedStyle(el).borderRadius === '50%') {
        const r = el.getBoundingClientRect();
        clips.push(new DOMRect(r.x, r.y + r.height / 6, r.width, (r.height * 2) / 3));
      }
      // The key's line of words is taller than its face in some browsers: the rows past the face are its edge, where no
      // letter reaches.
      if (el.matches('.enter__top')) {
        const r = el.getBoundingClientRect();
        clips.push(new DOMRect(r.x, r.y, r.width, r.height));
      }
      const [dx, dy] = fullPage ? [scrollX, scrollY] : [0, 0]; // the window's own picture starts at the window's corner
      const rects = [...range.getClientRects()]
        .map((r) => ({ left: r.left, right: r.right, width: r.width, top: Math.max(r.top, ...clips.map((c) => c.top)), bottom: Math.min(r.bottom, ...clips.map((c) => c.bottom)) }))
        .filter((r) => r.width > 2 && r.bottom - r.top > 2 && (fullPage || (r.top >= 0 && r.bottom <= innerHeight && r.left >= 0 && r.right <= innerWidth)))
        .map((r) => [r.left + dx, r.top + dy, r.width, r.bottom - r.top]);
      if (rects.length) out.push({ text: text.slice(0, 40), colour: getComputedStyle(el).color, rects });
    }
    return out;
  }, [fullPage, over] as const);
  // The leaders are the names' own pointers, not a ground the words are read against.
  await page.addStyleTag({ content: '#over > svg { visibility: hidden !important; } *:not(.place, .place *), *::before, *::after { text-shadow: none !important; } *, *::before, *::after { color: transparent !important; text-decoration-color: transparent !important; caret-color: transparent !important; transition: none !important; }' });
  const shot = (await page.screenshot({ fullPage })).toString('base64');
  return page.evaluate(
    async ({ shot, texts }) => {
      const image = new Image();
      image.src = `data:image/png;base64,${shot}`;
      await image.decode();
      const canvas = document.createElement('canvas');
      canvas.width = image.width;
      canvas.height = image.height;
      const g = canvas.getContext('2d', { willReadFrequently: true })!;
      g.drawImage(image, 0, 0);
      const lum = ([r, g2, b]: number[]) => {
        const f = (v: number) => (v / 255 <= 0.04045 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4);
        return 0.2126 * f(r!) + 0.7152 * f(g2!) + 0.0722 * f(b!);
      };
      const ratio = (a: number, b: number) => (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
      return texts.map(({ text, colour, rects }) => {
        const fg = lum(colour.match(/\d+/g)!.slice(0, 3).map(Number));
        let low = 21;
        for (const [x, y, w, h] of rects) {
          // Whole rows inside the line box only: a box that starts part way down a pixel does not reach the row above it.
          const top = Math.ceil(y!) + 1;
          const [across, down] = [Math.max(1, Math.round(w!) - 2), Math.max(1, Math.floor(y! + h!) - 1 - top)];
          const data = g.getImageData(Math.round(x!) + 1, top, across, down).data;
          // A ground is at least 2px each way. A drawing's hairline under one letter is not what the word is read against,
          // and which of its pixels were sampled would turn on the browser's rounding: each sample is the best of its 2 by 2.
          for (let n = 0; n < across * down; n += 7) {
            const [col, row] = [n % across, Math.floor(n / across)];
            const cols = [col, col + 1 < across ? col + 1 : col - 1].filter((c) => c >= 0);
            const rows = [row, row + 1 < down ? row + 1 : row - 1].filter((r) => r >= 0);
            const near = rows.flatMap((r) => cols.map((c) => 4 * (r * across + c))).map((i) => ratio(fg, lum([data[i]!, data[i + 1]!, data[i + 2]!])));
            low = Math.min(low, Math.max(...near));
          }
        }
        return { text, ratio: low, need: 4.5 };
      });
    },
    { shot, texts },
  );
}

test.describe('1. no sideways scroll', () => {
  for (const width of [320, 350, 375, 768, 999, 1000, 1024, 1240, 1241, 1440, 1920]) {
    test(`at ${width}: at rest, in every step and at the end`, async ({ page }) => {
      test.slow(); // six states to lay out and click through
      await calm(page);
      await home(page, { width, height: 800 });
      expect((await pageOverflow(page)).sideways, 'at rest').toBe(0);
      await page.locator('#enter').click();
      await expect.poll(() => onStep(page)).toBe('1');
      for (let step = 1; step <= 6; step += 1) {
        await expect.poll(() => onStep(page)).toBe(String(step));
        await settledFrame(page);
        expect((await pageOverflow(page)).sideways, `step ${step}`).toBe(0);
        if (step < 6) await page.locator('#next').click();
      }
    });
  }

  for (const width of [320, 375, 1440]) {
    test(`2: every purpose line 41 characters long at ${width}: rows grow, names stay whole, nothing scrolls`, async ({ page }) => {
      await home(page, { width });
      const names = await page.evaluate(() => {
        for (const row of document.querySelectorAll('.rows a, .flow a')) {
          const name = row.querySelector('.name')!;
          const words = row.querySelector('span:not(.name)');
          const line = 'Abcdefgh ijklmnop qrstuvwx yzabcdef ghijk'.slice(0, 41);
          if (words) words.textContent = line;
          else row.firstChild!.textContent = line;
        }
        return [...document.querySelectorAll('.rows .name, .flow .name')].map((n) => n.getClientRects().length);
      });
      expect(names).toEqual(names.map(() => 1));
      // The ways clip what sticks out of them, so the page's own width cannot say: each row is measured.
      const out = await page.evaluate(() => [...document.querySelectorAll('.rows a, .flow a')].map((a) => a.getBoundingClientRect()).filter((r) => r.left < -1 || r.right > innerWidth + 1).length);
      expect(out, 'rows outside the window').toBe(0);
      expect((await pageOverflow(page)).sideways).toBe(0);
    });
  }
});

test.describe('1. the address in step 1’s heading', () => {
  for (const [width, height, percent] of [[1440, 900, 100], [1280, 800, 100], [1000, 800, 100], [768, 1024, 100], [375, 812, 100], [320, 568, 100], [1440, 900, 200], [375, 667, 200], [320, 568, 200]] as const) {
    test(`at ${width}, text at ${percent}%: whole on one line wherever it fits its column, and never past it`, async ({ page, browserName }) => {
      await calm(page);
      await page.addInitScript((p) => document.addEventListener('DOMContentLoaded', () => (document.documentElement.style.fontSize = `${p}%`)), percent);
      await home(page, { width, height });
      await page.locator('#enter').click();
      await expect.poll(() => onStep(page)).toBe('1');
      await settledFrame(page);
      const found = await page.evaluate(() => {
        const heading = document.querySelector<HTMLElement>('.step[data-step="1"] h2')!;
        // Read by its words, not by the page's own markup: the lines the address's letters are on.
        const words = heading.textContent!;
        const from = words.search(/https?:\/\//);
        const address = words.slice(from).split(' ')[0]!;
        const walk = document.createTreeWalker(heading, NodeFilter.SHOW_TEXT);
        const rects: DOMRect[] = [];
        let node: Node | null;
        for (let at = 0; (node = walk.nextNode()); ) {
          for (let i = 0; i < node.textContent!.length; i += 1, at += 1) {
            if (at < from || at >= from + address.length) continue;
            const range = document.createRange();
            range.setStart(node, i);
            range.setEnd(node, i + 1);
            rects.push(...range.getClientRects());
          }
        }
        // The same heading with its words alone, to say what the page's own markup costs.
        const height = heading.offsetHeight;
        const marked = heading.innerHTML;
        heading.textContent = words;
        const plain = heading.offsetHeight;
        heading.innerHTML = marked;
        const alone = document.createElement('span');
        alone.textContent = address;
        alone.style.cssText = 'position: absolute; visibility: hidden; white-space: nowrap;';
        heading.append(alone);
        const need = alone.getBoundingClientRect().width;
        alone.remove();
        const column = heading.getBoundingClientRect();
        return {
          height,
          plain,
          address,
          lines: new Set(rects.map((r) => Math.round(r.top))).size,
          fits: need <= column.width,
          past: rects.filter((r) => r.left < column.left - 1 || r.right > column.right + 1 || r.right > innerWidth + 1).length,
        };
      });
      expect(found.address).toBe('http://example.net');
      // Chromium never breaks after the slashes: there the markup must change nothing.
      if (browserName === 'chromium') expect(found.height, 'the heading’s height').toBe(found.plain);
      expect(await page.locator('#live').textContent()).toContain('http://example.net ');
      if (found.fits) expect(found.lines, 'lines the address is on').toBe(1);
      expect(found.past, 'letters past the column').toBe(0);
    });
  }
});

test.describe('2. the first screen', () => {
  for (const [width, height] of [[1440, 900], [375, 812], [320, 568], [1024, 600]] as const) {
    test(`3: the headline, the whole Enter key and part of the lit laptop at ${width}×${height}`, async ({ page }) => {
      await home(page, { width, height });
      expect(await inWindow(page, 'h1')).toBe(true);
      expect(await inWindow(page, '.enter__key')).toBe(true);
      const laptop = await box(page, '#nm-busy-laptop');
      expect(laptop.width).toBeGreaterThan(10);
      expect(laptop.top).toBeLessThan(height);
      expect(laptop.bottom).toBeGreaterThan(0);
    });
  }

  test('4: in a short window, 812×375, starting shows the caption and every control', async ({ page }) => {
    await calm(page);
    await home(page, { width: 812, height: 375 });
    await page.locator('#enter').click();
    await expect.poll(() => onStep(page)).toBe('1');
    await scrollSettled(page);
    for (const selector of ['.step.is-on h2', '.step.is-on .step__words', '#back', '#next', '.pick[data-go="1"]', '.pick[data-go="5"]']) {
      expect(await inWindow(page, selector), selector).toBe(true);
    }
  });
});

test.describe('3. Enter starts the scene', () => {
  test.describe('5: a click, Enter and Space on the bar, and Enter with nothing focused', () => {
    for (const [name, act] of [
      ['a click', async (page: Page) => page.locator('#enter').click()],
      ['Enter on the bar', async (page: Page) => page.locator('#enter').press('Enter')],
      ['Space on the bar', async (page: Page) => page.locator('#enter').press(' ')],
      ['Enter with nothing focused', async (page: Page) => page.keyboard.press('Enter')],
    ] as const) {
      test(name, async ({ page }) => {
        await home(page, { clock: true });
        await act(page);
        await run(page, 1200);
        expect(await onStep(page)).toBe('1');
        if (await isCalm(page)) await expect(playLabel(page)).toBeHidden();
        else await expect(playLabel(page)).toHaveText('Pause');
        expect(await page.evaluate(() => scrollY), 'Space does not also scroll the page').toBe(0);
      });
    }

    test.describe('by tap', () => {
      test.use({ hasTouch: true });
      test('a tap', async ({ page }) => {
        await home(page, { width: 375, height: 812, clock: true });
        await page.locator('#enter').tap();
        await run(page, 600);
        expect(await onStep(page)).toBe('1');
      });
    });
  });

  test('6: Enter follows a focused link, and does nothing scrolled away, with a modifier, or held', async ({ page }) => {
    await home(page, { clock: true });
    await page.locator('.site-nav a').first().focus();
    await page.keyboard.press('Enter');
    await page.waitForURL(/\/tracks$/);

    await page.goto('/');
    await page.evaluate(() => scrollTo({ top: 500, behavior: 'instant' }));
    await page.keyboard.press('Enter');
    await run(page, 600);
    expect(await onStep(page), 'scrolled 500').toBe('0');
    expect(await page.evaluate(() => scrollY)).toBe(500);

    await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
    for (const key of ['Control+Enter', 'Meta+Enter', 'Alt+Enter', 'Shift+Enter']) {
      await page.keyboard.press(key);
      await run(page, 600);
      expect(await onStep(page), key).toBe('0');
    }
    // The second keydown of a held key says `repeat`.
    await page.evaluate(() => dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', repeat: true, bubbles: true })));
    await run(page, 600);
    expect(await onStep(page), 'a repeat').toBe('0');

    // Held on the bar: the run is not restarted for as long as the key is down.
    await page.locator('#enter').focus();
    await page.keyboard.down('Enter');
    // With less motion nothing moves on by itself, so the reader's Next is what moves it on (a click that leaves the focus).
    if (await isCalm(page)) {
      await run(page, 200);
      await page.evaluate(() => document.querySelector<HTMLElement>('#next')!.click());
    }
    await run(page, 30_000);
    const before = await onStep(page);
    await page.keyboard.down('Enter');
    await run(page, 600);
    await page.keyboard.up('Enter');
    expect(before).not.toBe('1');
    expect(await onStep(page), 'held').toBe(before);
  });

  test('7: Enter with nothing focused does nothing while the scene plays, is paused or has ended', async ({ page }) => {
    await home(page, { clock: true });
    await start(page);
    await page.locator('.pick[data-go="3"]').click();
    await run(page, 500);
    const press = async () => {
      await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur());
      await page.keyboard.press('Enter');
      await run(page, 500);
    };
    await press();
    expect(await onStep(page)).toBe('3');
    // Paused: there is no Play or Pause to press with less motion.
    if (!(await isCalm(page))) {
      await playLabel(page).click();
      await press();
      expect(await onStep(page)).toBe('3');
      await expect(playLabel(page)).toHaveText('Play');
    }
    await page.locator('.pick[data-go="5"]').click();
    await page.locator('#next').click();
    await run(page, 500);
    await press();
    expect(await onStep(page)).toBe('6');
  });

  test('8: two quick clicks are one run, at step 1', async ({ page }) => {
    await home(page, { clock: true });
    await page.locator('#enter').dblclick();
    await run(page, 1200);
    expect(await onStep(page)).toBe('1');
    await expect(page.locator('#live')).toHaveText(/^Step 1 of 5\. /);
  });

  test('9: Enter pressed before the fonts arrive: once they have, the small bar sits under the header and the caption is whole', async ({ page }) => {
    let release!: () => void;
    const held = new Promise<void>((resolve) => (release = resolve));
    await page.route('**/*.woff2', async (route) => {
      await held;
      await route.continue();
    });
    await size(page, 375, 812);
    await calm(page);
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    await page.locator('#enter').click();
    await expect.poll(() => onStep(page)).toBe('1');
    release();
    await page.evaluate(() => document.fonts.ready);
    await settledFrame(page);
    await expect.poll(async () => {
      const head = await box(page, '.site-head');
      const bar = await box(page, '.enter__bar');
      return bar.top - head.bottom;
    }).toBeGreaterThanOrEqual(0);
    await expect.poll(() => page.locator('#steps').evaluate((el) => el.scrollHeight - el.clientHeight)).toBeLessThanOrEqual(1);
  });
});

test.describe('4. to the end and back', () => {
  test('10: Next from step 1 to the end by keyboard lands on Open lesson 1; Play it again returns to step 1', async ({ page }) => {
    await home(page, { clock: true });
    await start(page);
    await page.locator('#next').focus();
    for (let i = 0; i < 5; i += 1) {
      await page.keyboard.press('Enter');
      await run(page, 100);
    }
    expect(await onStep(page)).toBe('6');
    await expect(page.locator('.end a.key')).toBeFocused();
    await expect(page.locator('.ctl')).toBeHidden();
    expect((await state(page)).done).toBe('1');

    await page.locator('#again').click();
    await run(page, 100);
    expect(await onStep(page)).toBe('1');
    // The bar starts over; with less motion step 1 is already whole, a fifth of it.
    if (await isCalm(page)) expect(Number((await state(page)).done)).toBeCloseTo(1 / 5, 3);
    else expect(Number((await state(page)).done)).toBeLessThan(0.02);
    await expect(page.locator('.ctl')).toBeVisible();
    expect(await page.locator('#nm-page [data-part="text"]').first().evaluate((el) => (el as SVGElement).style.opacity)).toBe('0');
  });

  test('11: the run ends by itself while the reader is further down: the focus and the scroll do not move', async ({ page }) => {
    needsMotion();
    await home(page, { clock: true });
    await start(page);
    await page.evaluate(() => {
      (document.activeElement as HTMLElement | null)?.blur();
      scrollTo({ top: 500, behavior: 'instant' });
    });
    await run(page, 90_000);
    expect(await onStep(page)).toBe('6');
    expect(await page.evaluate(() => scrollY)).toBe(500);
    expect(await page.evaluate(() => document.activeElement === document.body)).toBe(true);
  });

  test('12: Back to step 1 by keyboard keeps the focus on Back, which then does nothing', async ({ page }) => {
    await home(page, { clock: true });
    await start(page);
    await page.locator('#next').click();
    await page.locator('#back').focus();
    await page.keyboard.press('Enter');
    await run(page, 100);
    expect(await onStep(page)).toBe('1');
    await expect(page.locator('#back')).toBeFocused();
    await expect(page.locator('#back')).toHaveAttribute('aria-disabled', 'true');
    await page.keyboard.press('Enter');
    await run(page, 100);
    expect(await onStep(page)).toBe('1');
  });

  test('13: Back goes back and pauses; Next keeps what it was; a number plays', async ({ page }) => {
    needsMotion();
    await home(page, { clock: true });
    await start(page);
    await page.locator('.pick[data-go="3"]').click();
    await page.locator('#back').click();
    await run(page, 100);
    expect(await onStep(page)).toBe('2');
    await expect(playLabel(page)).toHaveText('Play');
    await page.locator('#next').click();
    await run(page, 100);
    expect(await onStep(page)).toBe('3');
    await expect(playLabel(page)).toHaveText('Play');
    await page.locator('.pick[data-go="4"]').click();
    await run(page, 100);
    await expect(playLabel(page)).toHaveText('Pause');
    await page.locator('#next').click();
    await run(page, 100);
    await expect(playLabel(page)).toHaveText('Pause');
  });

  test('14: a number pressed during a message’s ride leaves one message, the new step’s, and no trail', async ({ page }) => {
    needsMotion();
    await home(page, { clock: true });
    await start(page);
    await page.locator('.pick[data-go="2"]').click();
    await run(page, 2500);
    await page.locator('.pick[data-go="4"]').click();
    await run(page, 1000);
    await expect(page.locator('.talk.on')).toHaveCount(1);
    await expect(page.locator('.talk')).toContainText('GET / HTTP/1.1');
    expect(await page.locator('#nm-trail').evaluate((el) => (el as SVGElement).style.opacity)).toBe('0');
  });
});

test.describe('5. pause', () => {
  async function midRide(page: Page): Promise<void> {
    await home(page, { clock: true });
    await start(page);
    await page.locator('.pick[data-go="3"]').click();
    await run(page, 2600);
    // With less motion there is nothing to pause: the step already stands.
    if (!(await isCalm(page))) await playLabel(page).click();
    await run(page, 50);
  }

  test('15: the message and the bar do not move for 2 s, and the picture rests within 1.5 s', async ({ page }) => {
    needsMotion();
    await midRide(page);
    const at = await state(page);
    await run(page, 1500);
    const rest = await state(page);
    await run(page, 2000);
    const later = await state(page);
    expect([rest.message, rest.done, later.message, later.done]).toEqual([at.message, at.done, at.message, at.done]);
    expect(Math.abs(Number(later.picture!.split(' ')[0]) - Number(rest.picture!.split(' ')[0]))).toBeLessThan(4);
  });

  test('16: paused stays paused when scrolled away and back; playing goes on from the same moment', async ({ page }) => {
    needsMotion();
    await midRide(page);
    const to = (top: number) => page.evaluate((y) => scrollTo({ top: y, behavior: 'instant' }), top);
    const paused = (await state(page)).done;
    await to(3000);
    await run(page, 3000);
    await to(0);
    await run(page, 1000);
    await expect(playLabel(page)).toHaveText('Play');
    expect((await state(page)).done).toBe(paused);

    await playLabel(page).click();
    await run(page, 200);
    await to(3000);
    await page.waitForTimeout(300);
    await run(page, 100);
    const away = Number((await state(page)).done);
    await run(page, 20_000);
    expect(Number((await state(page)).done)).toBeCloseTo(away, 3);
    await to(0);
    await page.waitForTimeout(300);
    await run(page, 100);
    expect(Number((await state(page)).done) - away).toBeLessThan(0.01);
    expect(await onStep(page)).toBe('3');
  });

  test('17: a theme switch while paused recolours the message and moves nothing', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'dark' });
    await midRide(page);
    await run(page, 5000);
    const colours = () => page.evaluate(() => [getComputedStyle(document.querySelector('.talk')!).backgroundColor, getComputedStyle(document.querySelector('#nm-trail')!).stroke, getComputedStyle(document.querySelector('.place.on')!).color]);
    const before = await colours();
    const at = await state(page);
    await page.locator('#theme-toggle').click();
    await run(page, 1000);
    const after = await colours();
    for (const i of [0, 1, 2]) expect(after[i], `colour ${i}`).not.toBe(before[i]);
    expect(await state(page)).toEqual(at);
  });

  test('18: across 1440, 375, 999, 1000 and back, and on a phone turned over: the same step and time, all of it in the window', async ({ page }) => {
    await midRide(page);
    const at = await state(page);
    for (const [width, height] of [[375, 812], [999, 900], [1000, 900], [1440, 900], [812, 375], [375, 812]] as const) {
      await size(page, width, height);
      await page.waitForTimeout(300);
      await run(page, 1500);
      const now = await state(page);
      expect([now.step, now.done], `${width}×${height}`).toEqual([at.step, at.done]);
      await expect(playLabel(page)).toHaveText('Play');
      await page.evaluate(() => scrollTo({ top: document.querySelector<HTMLElement>('#stage')!.offsetHeight - innerHeight, behavior: 'instant' }));
      const talk = await box(page, '.talk');
      expect(talk.left, `${width} slip`).toBeGreaterThanOrEqual(0);
      expect(talk.right, `${width} slip`).toBeLessThanOrEqual(width);
      for (const selector of (await isCalm(page)) ? ['#back', '#next'] : ['#back', '#play', '#next']) expect(await inWindow(page, selector), `${width} ${selector}`).toBe(true);
      expect(await page.locator('#steps').evaluate((el) => el.scrollHeight - el.clientHeight), `${width} caption whole`).toBeLessThanOrEqual(height > 600 ? 1 : 400);
      await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
    }
  });
});

test.describe('6. the live region and what a screen reader gets', () => {
  test('19: each step’s heading is read once, on a press and when the run moves on; a pause, a resize and a theme switch read nothing', async ({ page }) => {
    needsMotion();
    await home(page, { clock: true });
    await page.evaluate(() => {
      const said: string[] = [];
      (window as unknown as { said: string[] }).said = said;
      new MutationObserver(() => said.push(document.querySelector('#live')!.textContent!)).observe(document.querySelector('#live')!, { childList: true });
    });
    const said = () => page.evaluate(() => (window as unknown as { said: string[] }).said);
    await start(page);
    await run(page, 16_000);
    const headings = await page.locator('.step h2').allTextContents();
    const first = await said();
    expect(first[0]).toContain(headings[0]);
    expect(first[1]).toContain(headings[1]);
    expect(new Set(first).size).toBe(first.length);
    const quiet = (await said()).length;
    await playLabel(page).click();
    await size(page, 1100, 900);
    await run(page, 1000);
    await page.locator('#theme-toggle').click();
    await run(page, 1000);
    expect((await said()).length).toBe(quiet);
    await page.locator('#next').click();
    await run(page, 100);
    expect((await said()).length).toBe(quiet + 1);
  });

  test('19, with less motion: a press reads the new step’s heading once, and nothing else is read', async ({ page }) => {
    await calm(page);
    await home(page, { clock: true });
    await page.evaluate(() => {
      const said: string[] = [];
      (window as unknown as { said: string[] }).said = said;
      new MutationObserver(() => said.push(document.querySelector('#live')!.textContent!)).observe(document.querySelector('#live')!, { childList: true });
    });
    const said = () => page.evaluate(() => (window as unknown as { said: string[] }).said);
    await start(page);
    for (const button of ['#next', '#next', '#back']) {
      await page.locator(button).click();
      await run(page, 16_000);
    }
    const headings = await page.locator('.step h2').allTextContents();
    const heard = await said();
    expect(heard).toHaveLength(4);
    [0, 1, 2, 1].forEach((step, i) => expect(heard[i]).toContain(headings[step]!));
  });

  test('20: while the scene moves, a screen reader gets the current step’s messages and who sent each, and no other step’s', async ({ page }) => {
    await home(page, { clock: true });
    await start(page);
    await page.locator('.pick[data-go="2"]').click();
    await run(page, 100);
    const tree = await page.locator('#steps').ariaSnapshot();
    expect(tree).toContain('Request from Your laptop:');
    expect(tree).toContain('Reply from The DNS resolver:');
    expect(tree).toContain('Answers that example.net is at 203.0.113.80.');
    expect(tree).not.toContain('SYN-ACK');
    expect(tree).not.toContain('Connection open');
    // Heard, not seen: the list takes no room in the caption. With less motion it is the step's messages, in view (case 21).
    if (await isCalm(page)) return;
    expect((await box(page, '.step.is-on .said')).width).toBeLessThanOrEqual(1);
    expect((await box(page, '.step.is-on .said')).height).toBeLessThanOrEqual(1);
  });
});

test.describe('7. reduced motion', () => {
  test('21: set before the start, no caret, no Play button, the step stays put, and its messages are text', async ({ page }) => {
    await calm(page);
    await home(page, { clock: true });
    expect(await page.locator('.caret').evaluate((el) => el.getAnimations().length)).toBe(0);
    await page.locator('#enter').click();
    await run(page, 200);
    await expect(playLabel(page)).toBeHidden();
    await page.locator('#next').click();
    await run(page, 20_000);
    expect(await onStep(page)).toBe('2');
    await expect(page.locator('.step.is-on .said li')).toHaveCount(2);
    expect((await box(page, '.step.is-on .said')).height).toBeGreaterThan(30);
  });

  test('21: Back and the numbers change the step, nothing else does, and no message travels', async ({ page }) => {
    await calm(page);
    await home(page, { clock: true });
    await start(page);
    await page.locator('#next').click();
    await page.locator('#back').click();
    await run(page, 200);
    expect(await onStep(page), 'Back').toBe('1');
    await page.locator('.pick[data-go="4"]').click();
    await run(page, 200);
    expect(await onStep(page), 'a number').toBe('4');
    const at = await state(page);
    await run(page, 20_000);
    expect(await state(page), 'no travel, no glide, no next step').toEqual(at);
    await expect(page.locator('.step.is-on .said li')).toHaveCount(2);
    await expect(page.locator('.step.is-on .said li').first()).toBeVisible();
    await expect(playLabel(page)).toBeHidden();
  });

  test('22: set in mid-play, the step settles at once and Play goes; unset, Play returns and nothing starts', async ({ page }) => {
    needsMotion();
    await home(page, { clock: true });
    await start(page);
    await page.locator('.pick[data-go="3"]').click();
    await run(page, 2600);
    await calm(page);
    // The browser tells the page of the change when it next renders, which the fake clock does not drive. A frame of the
    // fake clock run before that is one of the step still playing.
    await expect(playLabel(page)).toBeHidden();
    await run(page, 100);
    const settled = await state(page);
    await run(page, 5000);
    expect(await state(page)).toEqual(settled);
    expect(Number(settled.done)).toBeCloseTo(3 / 5, 3);
    await expect(playLabel(page)).toBeHidden();

    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await run(page, 100);
    await expect(playLabel(page)).toBeVisible();
    await expect(playLabel(page)).toHaveText('Play');
    await run(page, 5000);
    expect(await onStep(page)).toBe('3');
    expect((await state(page)).done).toBe(settled.done);
  });
});

test.describe('9. step 4’s messages', () => {
  for (const [width, height] of [[320, 700], [375, 812], [999, 900], [1000, 900], [1240, 900], [1440, 900]] as const) {
    test(`25: both read whole at ${width}, clear of the caption, the bar and the controls`, async ({ page }) => {
      await home(page, { width, height, clock: true });
      await start(page);
      await page.locator('.pick[data-go="4"]').click();
      let now = 0;
      // Each ride's start, middle and end, for the request and then the reply.
      for (const at of [3300, 4350, 5700, 10_200, 11_250, 12_600]) {
        await run(page, at - now);
        now = at;
        const talk = await box(page, '.talk');
        const clear = async (selector: string) => {
          const other = await box(page, selector);
          const apart = talk.right <= other.left + 0.5 || talk.left >= other.right - 0.5 || talk.bottom <= other.top + 0.5 || talk.top >= other.bottom - 0.5;
          expect(apart, `${at}: the message against ${selector} (${JSON.stringify(talk)} ${JSON.stringify(other)})`).toBe(true);
        };
        expect(talk.width, `${at}: a message`).toBeGreaterThan(100);
        expect(await inWindow(page, '.talk'), `${at}: in the window`).toBe(true);
        await clear('.step.is-on h2');
        await clear('.step.is-on .step__words');
        await clear('.enter__bar');
        await clear('#next');
        await clear('.pick[data-go="1"]');
        expect(await page.locator('.talk').evaluate((el) => el.scrollWidth - el.clientWidth), `${at}: not cut`).toBeLessThanOrEqual(0);
      }
    });
  }
});

test.describe('8. no script', () => {
  test.use({ javaScriptEnabled: false });
  for (const [width, scheme] of [[375, 'light'], [375, 'dark'], [1440, 'light'], [1440, 'dark']] as const) {
    test(`23 and 24: ${width}px, ${scheme}: five steps with their messages, every section and link, in the system’s theme`, async ({ page }) => {
      await page.emulateMedia({ colorScheme: scheme });
      await size(page, width, 900);
      await page.goto('/');
      await expect(page.locator('.step:visible h2')).toHaveCount(5);
      await expect(page.locator('.said:visible li')).toHaveCount(await page.locator('.said li').count());
      await expect(page.getByText('That was lesson 1.')).toBeHidden();
      await expect(page.locator('.ctl')).toBeHidden();
      await expect(page.locator('#theme-toggle')).toBeHidden();
      for (const name of ['A lesson looks like this.', 'This one did too.']) await expect(page.getByRole('heading', { name })).toBeVisible();
      await expect(page.locator('.rows a:visible, .flow a:visible')).toHaveCount(13);
      await page.locator('#enter').click();
      await expect(page).toHaveURL(/#steps$/);
      const shown = await page.locator('.shot:visible').evaluateAll((imgs) => imgs.map((i) => (i as HTMLImageElement).currentSrc));
      expect(shown.length).toBeGreaterThan(0);
      expect(shown.filter((u) => u.includes(scheme === 'dark' ? '-light' : '-dark'))).toEqual([]);
      const lum = (selector: string) => page.locator(selector).first().evaluate((el) => {
        const [r, g, b] = getComputedStyle(el).backgroundColor.match(/\d+/g)!.map(Number);
        return (r! + g! + b!) / 3;
      });
      for (const selector of ['body', '.room', '.way1', '.way2', '.last', '.site-foot']) {
        if (scheme === 'dark') expect(await lum(selector), selector).toBeLessThan(80);
        else expect(await lum(selector), selector).toBeGreaterThan(150);
      }
      expect(await page.locator('.last .fig').evaluate((el) => getComputedStyle(el).getPropertyValue('--lit-b').trim())).toBe('#f2701f');
      // Read once, without support.ts's frame wait: with scripts off no frame callback runs.
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
    });
  }
});

test.describe('8. no script: the captures', () => {
  test.use({ javaScriptEnabled: false });
  for (const scheme of ['light', 'dark'] as const) {
    for (const [width, parts] of [[1440, ['lesson', 'ask']], [375, ['m-scene', 'm-words', 'm-log', 'ask']]] as const) {
      test(`35: ${scheme} at ${width}: one width's files in the system's theme, and no other`, async ({ page }) => {
        const fetched: string[] = [];
        page.on('request', (r) => /\.avif$/.test(r.url()) && fetched.push(r.url().split('/').at(-1)!.replace(/\..*/, '')));
        await page.emulateMedia({ colorScheme: scheme });
        await size(page, width, 900);
        await page.goto('/', { waitUntil: 'networkidle' });
        expect([...new Set(fetched)].sort()).toEqual(parts.map((p) => `${p}-${scheme}`).sort());
      });
    }
  }
});

test.describe('10. contrast', () => {
  for (const theme of ['light', 'dark'] as const) {
    for (const [width, height] of [[375, 812], [1440, 900]] as const) {
      test(`26: every text is 4.5:1 or better on what is behind it, ${theme} at ${width}`, async ({ page }) => {
        await calm(page);
        await home(page, { width, height, theme });
        const rest = await worst(page);
        expect(rest.length).toBeGreaterThan(40);
        expect(rest.filter((t) => t.ratio < t.need)).toEqual([]);
      });

      test(`26: and in a step of the scene, ${theme} at ${width}`, async ({ page }) => {
        await calm(page);
        await home(page, { width, height, theme });
        for (const step of [2, 4]) {
          await page.goto('/');
          await page.locator('#enter').click();
          await expect.poll(() => onStep(page)).toBe('1');
          await page.locator(`.pick[data-go="${step}"]`).click();
          await settledFrame(page);
          const all = await worst(page, false);
          expect(all.filter((t) => t.ratio < t.need), `step ${step}`).toEqual([]);
          const slip = await page.locator('.talk').evaluate((el) => [getComputedStyle(el).color, getComputedStyle(el).backgroundColor]);
          expect(slip[0]).not.toBe(slip[1]);
        }
      });
    }

    test(`26 and M2: the leaders into the capture are 3:1 on the room, ${theme}`, async ({ page }) => {
      await home(page, { theme });
      const [lead, sky] = await page.evaluate(() => [getComputedStyle(document.querySelector('.leads path')!).stroke, getComputedStyle(document.querySelector('.room')!).backgroundColor]);
      const lum = (c: string) => {
        const [r, g, b] = c.match(/\d+/g)!.slice(0, 3).map((v) => (Number(v) / 255 <= 0.04045 ? Number(v) / 255 / 12.92 : ((Number(v) / 255 + 0.055) / 1.055) ** 2.4));
        return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!;
      };
      const [a, b] = [lum(lead!), lum(sky!)];
      expect((Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05)).toBeGreaterThanOrEqual(3);
    });
  }
});

test.describe('11. the keyboard', () => {
  const name = (page: Page) =>
    page.evaluate(() => {
      const el = document.activeElement as HTMLElement;
      return (el.getAttribute('aria-label') ?? el.textContent ?? '').replace(/\s+/g, ' ').trim();
    });

  test('27: while the scene waits, Tab goes header, bar, then the page; the controls and the end’s buttons are no stop', async ({ page }) => {
    await home(page);
    const stops: string[] = [];
    for (let i = 0; i < 8; i += 1) {
      await page.keyboard.press('Tab');
      stops.push(await name(page));
    }
    expect(stops).toEqual(['Skip to the page', 'TechConcepts home', 'Lessons', 'Glossary', 'About', expect.stringMatching(/^Switch to (light|dark) theme$/), 'Press Enter and watch example.net load', expect.stringMatching(/HTTP$/)]);
  });

  test('27: in the scene Tab takes the controls in order, and at the end only its two buttons', async ({ page }) => {
    await calm(page);
    await home(page);
    await page.locator('#enter').focus();
    await page.keyboard.press('Enter');
    await expect.poll(() => onStep(page)).toBe('1');
    const stops: string[] = [];
    for (let i = 0; i < 8; i += 1) {
      await page.keyboard.press('Tab');
      stops.push(await name(page));
    }
    expect(stops).toEqual(['Back', 'Next', 'Step 1: Client Request', 'Step 2: DNS Resolution', 'Step 3: TCP Connection', 'Step 4: HTTP Exchange', 'Step 5: Render Page', expect.stringContaining('HTTP')]);
    for (let i = 0; i < 5; i += 1) await page.locator('#next').click();
    await expect.poll(() => onStep(page)).toBe('6');
    await page.locator('#enter').focus();
    const end: string[] = [];
    for (let i = 0; i < 3; i += 1) {
      await page.keyboard.press('Tab');
      end.push(await name(page));
    }
    expect(end).toEqual(['Open lesson 1', 'Play it again', expect.stringContaining('HTTP')]);
  });

  test('28: the ring on a pick, a grey key and a link on each field is whole', async ({ page }) => {
    await calm(page);
    await home(page, { width: 320, height: 700 });
    const cut = () =>
      page.evaluate(() => {
        const el = document.activeElement as HTMLElement;
        const c = getComputedStyle(el);
        const out = parseFloat(c.outlineWidth) + parseFloat(c.outlineOffset);
        const r = el.getBoundingClientRect();
        const clipped: string[] = c.outlineStyle === 'none' ? ['no ring'] : [];
        if (r.left - out < -0.5 || r.right + out > innerWidth + 0.5) clipped.push('the window');
        for (let a = el.parentElement; a && a !== document.body; a = a.parentElement) {
          const s = getComputedStyle(a);
          if (s.overflowX === 'visible' && s.overflowY === 'visible') continue;
          const b = a.getBoundingClientRect();
          if (r.left - out < b.left - 0.5 || r.right + out > b.right + 0.5 || r.top - out < b.top - 0.5 || r.bottom + out > b.bottom + 0.5) clipped.push(a.className);
        }
        return clipped;
      });
    const ring = async (selector: string) => {
      // Reached by keyboard, so the ring is drawn.
      await page.locator(selector).first().focus();
      await page.keyboard.press('Shift+Tab');
      await page.keyboard.press('Tab');
      await scrollSettled(page);
      expect(await cut(), selector).toEqual([]);
    };
    for (const selector of ['.way1 .rows a', '.way1 .key', '.way2 .flow a', '.way2 .key', '.trace__how a', '.last__do .key', '.last__do a.link']) await ring(selector);
    await page.locator('#enter').click();
    await expect.poll(() => onStep(page)).toBe('1');
    await ring('.pick[data-go="1"]');
    await ring('.pick[data-go="5"]');
    await ring('#next');
  });
});

test.describe('13 and 14. weight and links', () => {
  test('34: the HTML is under 250 KB gzipped, with no island and no font or image inlined', async ({ page }) => {
    await page.goto('/');
    const [bytes, html] = await page.evaluate(async () => {
      const html = await (await fetch('/')).text();
      const zipped = new Blob([html]).stream().pipeThrough(new CompressionStream('gzip'));
      return [(await new Response(zipped).arrayBuffer()).byteLength, html] as const;
    });
    expect(bytes).toBeLessThan(250 * 1024);
    expect(html).not.toContain('astro-island');
    expect(html).not.toMatch(/data:(font|image)\//);
  });

  for (const theme of ['light', 'dark'] as const) {
    for (const [width, parts] of [[1440, ['lesson', 'ask']], [375, ['m-scene', 'm-words', 'm-log', 'ask']]] as const) {
      test(`35: in ${theme} at ${width} only those captures are fetched, and the page does not move as they land`, async ({ page }) => {
        const fetched: string[] = [];
        page.on('request', (r) => /\.avif$/.test(r.url()) && fetched.push(r.url().split('/').at(-1)!.replace(/\..*/, '')));
        await home(page, { width, theme });
        const before = await page.evaluate(() => document.documentElement.scrollHeight);
        for (let y = 0; y < before; y += 500) {
          await page.evaluate((top) => scrollTo({ top, behavior: 'instant' }), y);
          await settledFrame(page);
        }
        await page.waitForLoadState('networkidle');
        await expect.poll(() => [...new Set(fetched)].sort()).toEqual(parts.map((p) => `${p}-${theme}`).sort());
        expect(await page.evaluate(() => document.documentElement.scrollHeight)).toBe(before);
      });
    }
  }

  test('37: a lesson link opens a new tab on a modified click', async ({ page, context }) => {
    await page.goto('/');
    for (const click of [{ button: 'middle' as const }, { modifiers: ['ControlOrMeta' as const] }]) {
      const opened = context.waitForEvent('page');
      await page.locator('.last__do .key').click(click);
      const tab = await opened;
      await tab.waitForURL(new RegExp(`${LESSON}$`));
      await tab.close();
      await expect(page).toHaveURL(/\/$/);
    }
  });
});

test.describe('the laptops’ screens', () => {
  /** How much of each line of a screen's page shows: every `.nm-px`, the soft ones too, through all that holds it. */
  const screens = (page: Page) =>
    page.locator('.map .nm-px').evaluateAll((lines) =>
      lines.map((line) => {
        let shows = 1;
        for (let el: Element | null = line; el; el = el.parentElement) {
          const c = getComputedStyle(el);
          shows *= c.display === 'none' || c.visibility === 'hidden' ? 0 : Number(c.opacity);
        }
        return { soft: line.classList.contains('soft'), shows };
      }),
    );

  test('until the page is drawn, not one line of it shows on the scene’s laptop; drawn, they all do', async ({ page }) => {
    await calm(page);
    await home(page);
    const read = async (at: string, shows: number) => {
      const lines = await screens(page);
      expect(lines.some((l) => l.soft) && lines.some((l) => !l.soft), at).toBe(true);
      await expect.poll(async () => [...new Set((await screens(page)).map((l) => l.shows))], at).toEqual([shows]);
    };
    await read('waiting', 0);
    await page.locator('#enter').click();
    await expect.poll(() => onStep(page)).toBe('1');
    for (const step of [1, 2, 3, 4]) {
      await page.locator(`.pick[data-go="${step}"]`).click();
      await read(`step ${step}`, 0);
    }
    await page.locator('.pick[data-go="5"]').click();
    await read('step 5', 1);
  });
});

// ---------------------------------------------------------------- the six the other pages' reviews failed on

/** Presses Enter with the page's own clock, and waits for the first step. */
async function press(page: Page): Promise<void> {
  await page.locator('#enter').click();
  await expect.poll(() => onStep(page)).toBe('1');
  await expect(page.locator('#enter'), 'the key is up again').not.toHaveClass(/is-down/);
}

/** The words of the page that are cut, run over each other or stand outside the window, and anything but the header that reaches past its right edge. */
const faults = (page: Page): Promise<string[]> =>
  page.evaluate(() => {
    const shows = (el: Element): boolean => {
      let opacity = 1;
      for (let a: Element | null = el; a; a = a.parentElement) {
        const c = getComputedStyle(a);
        if (c.display === 'none' || c.visibility === 'hidden') return false;
        opacity *= Number(c.opacity);
      }
      return opacity > 0.05;
    };
    const texts: { words: string; el: Element; rects: DOMRect[] }[] = [];
    const walker = document.createTreeWalker(document.querySelector('main')!, NodeFilter.SHOW_TEXT);
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      const words = node.textContent!.trim();
      const el = node.parentElement!;
      if (!words || el.closest('svg, script, noscript, .sr, .said') || !shows(el)) continue;
      const range = document.createRange();
      range.selectNodeContents(node);
      let rects = [...range.getClientRects()].filter((r) => r.width > 1);
      // The caption scrolls: a line past its foot is reached, not cut.
      const scroller = el.closest('.is-playing #steps');
      if (scroller) {
        const s = scroller.getBoundingClientRect();
        rects = rects.filter((r) => r.top >= s.top - 2 && r.bottom <= s.bottom + 2);
      }
      // The document's name is in a face whose text box is taller than its line: it counts as far as its letters are drawn.
      if (el.matches('.doc > b')) {
        const g = document.createElement('canvas').getContext('2d')!;
        const c = getComputedStyle(el);
        g.font = `${c.fontWeight} ${c.fontSize} ${c.fontFamily}`;
        const m = g.measureText(words);
        rects = rects.map((r) => {
          const line = r.top + (r.height * m.fontBoundingBoxAscent) / (m.fontBoundingBoxAscent + m.fontBoundingBoxDescent);
          return new DOMRect(r.x, line - m.actualBoundingBoxAscent, r.width, m.actualBoundingBoxAscent + m.actualBoundingBoxDescent);
        });
      }
      texts.push({ words: words.slice(0, 24), el, rects });
    }
    const bad = new Set<string>();
    for (const { words, el, rects } of texts) {
      const size = parseFloat(getComputedStyle(el).fontSize);
      for (const r of rects) {
        if (r.left < -1 || r.right > innerWidth + 1) bad.add(`outside: ${words}`);
        for (let a: Element | null = el; a && a !== document.body && a.id !== 'steps'; a = a.parentElement) {
          const c = getComputedStyle(a);
          const box = a.getBoundingClientRect();
          if ((c.overflowX !== 'visible' && (r.left < box.left - 1 || r.right > box.right + 1)) || (c.overflowY !== 'visible' && (r.top < box.top - size * 0.2 || r.bottom > box.bottom + size * 0.2))) {
            bad.add(`cut: ${words}`);
          }
        }
      }
    }
    texts.forEach((a, i) =>
      texts.slice(i + 1).forEach((b) => {
        if (a.el.contains(b.el) || b.el.contains(a.el)) return;
        for (const p of a.rects)
          for (const q of b.rects) {
            if (Math.min(p.right, q.right) - Math.max(p.left, q.left) > 2 && Math.min(p.bottom, q.bottom) - Math.max(p.top, q.top) > Math.min(p.height, q.height) * 0.3) bad.add(`over: ${a.words} / ${b.words}`);
          }
      }),
    );
    const box = (s: string): DOMRect | null => {
      const el = document.querySelector(s);
      return el && shows(el) ? el.getBoundingClientRect() : null;
    };
    const stage = box('#stage')!;
    for (const s of ['.open', '.enter', '.ctl']) {
      const r = box(s);
      if (r && (r.bottom > stage.bottom + 1 || r.left < -1 || r.right > innerWidth + 1)) bad.add(`out of the stage: ${s}`);
    }
    for (const [p, q] of [['.open', '.enter'], ['.enter', '.is-playing .step.is-on'], ['.ctl', '.is-playing .step.is-on']] as const) {
      const a = box(p);
      let b = box(q);
      const scroller = box('#steps');
      if (a && b && scroller && q !== '.enter') b = new DOMRect(b.x, Math.max(b.top, scroller.top), b.width, Math.max(0, Math.min(b.bottom, scroller.bottom) - Math.max(b.top, scroller.top)));
      if (a && b && Math.min(a.right, b.right) - Math.max(a.left, b.left) > 2 && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 2) bad.add(`${p} over ${q}`);
    }
    // F32: the header's own overflow at enlarged text is the header's.
    const inClip = (el: Element): boolean => {
      for (let a = el.parentElement; a && a !== document.body; a = a.parentElement) if (getComputedStyle(a).overflowX !== 'visible') return true;
      return false;
    };
    // A drawn line is measured by its geometry, as Chromium's box for it is. Firefox's box adds the width of the line, which
    // past the window's edge is painted to the edge and scrolls nothing.
    const boxOf = (el: Element): { width: number; right: number } => {
      if (!(el instanceof SVGGeometryElement)) return el.getBoundingClientRect();
      const b = el.getBBox();
      const m = el.getScreenCTM();
      if (!m) return el.getBoundingClientRect();
      const xs = [b.x, b.x + b.width].flatMap((x) => [b.y, b.y + b.height].map((y) => m.a * x + m.c * y + m.e));
      return { width: Math.max(...xs) - Math.min(...xs), right: Math.max(...xs) };
    };
    for (const el of document.querySelectorAll('body *:not(.site-head, .site-head *)')) {
      const r = boxOf(el);
      if (r.width && r.right > document.documentElement.clientWidth + 1 && !inClip(el)) bad.add(`sideways: ${el.tagName}.${el.getAttribute('class')}`);
    }
    return [...bad];
  });

test.describe('15. enlarged text', () => {
  const enlarge = (page: Page, percent: number) =>
    page.addInitScript((size) => {
      document.addEventListener('DOMContentLoaded', () => {
        document.documentElement.style.fontSize = size;
        const still = document.createElement('style');
        still.textContent = '*, *::before, *::after { transition: none !important; animation: none !important; }';
        document.head.append(still);
      });
    }, `${percent}%`);
  /**
   * The slip that says what a message says, and the names of places, against what they must stand clear of: the bar and
   * its key, the step's words and the controls. A slip's own words are all in the window.
   */
  const picture = (page: Page): Promise<string[]> =>
    page.evaluate(() => {
      type R = { left: number; top: number; right: number; bottom: number };
      const meet = (a: R, b: R) => Math.min(a.right, b.right) - Math.max(a.left, b.left) > 1 && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 1;
      const box = (s: string): R => document.querySelector(s)!.getBoundingClientRect();
      const scroller = box('#steps');
      const words: R[] = [...document.querySelectorAll('.step.is-on h2, .step.is-on .step__name, .step.is-on .step__words')].flatMap((el) => {
        const range = document.createRange();
        range.selectNodeContents(el);
        // As far as the caption shows them.
        return [...range.getClientRects()]
          .map((r) => ({ left: r.left, right: r.right, top: Math.max(r.top, scroller.top), bottom: Math.min(r.bottom, scroller.bottom) }))
          .filter((r) => r.bottom > r.top);
      });
      const others: [string, R][] = [['the bar', box('.enter__bar')], ['the key', box('.enter__key')], ['the controls', box('.ctl')], ...words.map((r): [string, R] => ['the words', r])];
      const bad = new Set<string>();
      const talk = document.querySelector('.talk.on');
      if (talk) {
        const t = talk.getBoundingClientRect();
        for (const [name, r] of others) if (meet(t, r)) bad.add(`the slip over ${name}`);
        const range = document.createRange();
        range.selectNodeContents(talk);
        if ([...range.getClientRects()].some((r) => r.width > 1 && (r.left < -1 || r.right > innerWidth + 1))) bad.add('the slip’s words outside the window');
      }
      for (const place of document.querySelectorAll<HTMLElement>('.place.on')) {
        if (getComputedStyle(place).visibility === 'hidden') continue;
        const p = place.getBoundingClientRect();
        for (const [name, r] of others) if (meet(p, r)) bad.add(`the name ${place.dataset.at} over ${name}`);
      }
      return [...bad];
    });
  for (const percent of [125, 150, 200]) {
    for (const [width, height] of [[320, 568], [375, 812], [768, 1024], [1000, 800], [1280, 800], [1440, 900], [1920, 1080]] as const) {
      test(`at ${width}, text at ${percent}%: at rest, in a step and at the end nothing is cut, run over or pushed out`, async ({ page }) => {
        test.slow();
        await calm(page);
        await enlarge(page, percent);
        await home(page, { width, height });
        await expect.poll(() => faults(page), 'at rest').toEqual([]);
        await press(page);
        for (const step of [2, 3, 4, 5]) {
          await page.locator(`.pick[data-go="${step}"]`).click();
          await settledFrame(page);
          await expect.poll(() => faults(page), `step ${step}`).toEqual([]);
          await expect.poll(() => picture(page), `step ${step}, the picture`).toEqual([]);
        }
        await page.locator('#next').click();
        await expect.poll(() => faults(page), 'the end').toEqual([]);
      });
    }
  }
});

test.describe('15. enlarged text: words over drawings', () => {
  for (const theme of ['light', 'dark'] as const) {
    for (const [width, height, percent] of [[375, 812, 150], [375, 812, 200], [1100, 800, 150], [1280, 800, 200], [1440, 900, 125], [1440, 900, 150], [1440, 900, 200], [1920, 1080, 200]] as const) {
      test(`${width}, text at ${percent}%, ${theme}: every word is 4.5:1 on what is painted behind it, at rest and in steps 2 and 4`, async ({ page }) => {
        test.slow();
        await calm(page);
        await page.addInitScript((size) => document.addEventListener('DOMContentLoaded', () => (document.documentElement.style.fontSize = size)), `${percent}%`);
        await home(page, { width, height, theme });
        const rest = await worst(page);
        expect(rest.filter((t) => t.ratio < t.need), 'at rest').toEqual([]);
        for (const step of [2, 4]) {
          await page.goto('/');
          await press(page);
          await page.locator(`.pick[data-go="${step}"]`).click();
          await settledFrame(page);
          const all = await worst(page, false, true);
          expect(all.filter((t) => t.ratio < t.need), `step ${step}`).toEqual([]);
        }
      });
    }
  }
});

test.describe('15. what counts as words that cannot be read', () => {
  // The stripes are a grey near the words' own: the light theme's words are dark, the dark theme's pale.
  for (const [theme, grey] of [['light', '#555'], ['dark', '#999']] as const) {
    test(`words in the colour of their ground are found, on a plain ground and on a ground with stripes under them, ${theme}`, async ({ page }) => {
      await calm(page);
      await home(page, { width: 1280, height: 800, theme });
      const low = async () => (await worst(page, false)).filter((t) => t.ratio < t.need).length;
      expect(await low()).toBe(0);
      const style = await page.addStyleTag({ content: '.t-lead { color: #777 !important; }' });
      expect(await low(), 'grey words').toBeGreaterThan(0);
      await style.evaluate((el, grey) => (el.textContent = `.t-lead { background: repeating-linear-gradient(#0000 0 12px, ${grey} 12px 14px) !important; }`), grey);
      expect(await low(), 'stripes 2px high under the words').toBeGreaterThan(0);
    });
  }
});

test.describe('15. what counts as sideways', () => {
  test('a drawn line moved past the window is found, and a box that sticks out of it', async ({ page }) => {
    await calm(page);
    await home(page, { width: 1280, height: 800 });
    expect(await faults(page)).toEqual([]);
    // The cable under the first screen is 1440 units across its drawing: 30 of them are past the window at any width here.
    await page.addStyleTag({ content: '.way ~ .edge--out .c1 { transform: translateX(30px); } .second > .edge:first-child { width: calc(100% + 30px); }' });
    const found = await faults(page);
    expect(found).toContain('sideways: path.c1');
    expect(found).toContain('sideways: svg.edge cable');
  });
});

test.describe('15. enlarged text with no script', () => {
  test.use({ javaScriptEnabled: false });
  for (const percent of [125, 150, 200]) {
    for (const [width, height] of [[320, 568], [375, 812], [1280, 800], [1920, 1080]] as const) {
      test(`${width}, text at ${percent}%: nothing is cut, run over or pushed out`, async ({ page }) => {
        // No script runs to set the size: it is written into the page as it is served.
        await page.route('**/', async (route) => {
          const response = await route.fetch();
          await route.fulfill({ response, body: (await response.text()).replace('</head>', `<style>html { font-size: ${percent}% }</style></head>`) });
        });
        await size(page, width, height);
        await page.goto('/', { waitUntil: 'networkidle' });
        // Firefox has been seen to measure before the stylesheets apply: the captures then stand at their own size.
        await expect.poll(() => page.evaluate(() => [...document.querySelectorAll<HTMLLinkElement>('link[rel=stylesheet]')].every((l) => l.sheet))).toBe(true);
        expect(await faults(page)).toEqual([]);
      });
    }
  }
});

test.describe('15. enlarged text: the names’ pointers', () => {
  for (const [width, height, percent, step] of [[1920, 1080, 200, 4], [1440, 900, 150, 2]] as const) {
    test(`at ${width}, text at ${percent}%, step ${step}: no pointer ends inside the words of its name`, async ({ page }) => {
      await calm(page);
      await page.addInitScript((p) => document.addEventListener('DOMContentLoaded', () => (document.documentElement.style.fontSize = `${p}%`)), percent);
      await home(page, { width, height });
      await page.locator('#enter').click();
      await page.locator(`.pick[data-go="${step}"]`).click();
      await expect.poll(() => onStep(page)).toBe(String(step));
      await settledFrame(page);
      const found = await page.evaluate(() => {
        const svg = document.querySelector('#over > svg')!.getBoundingClientRect();
        const ends = [...document.querySelectorAll<SVGLineElement>('#over > svg line:not(.m)')].map((l) => [svg.left + l.x2.baseVal.value, svg.top + l.y2.baseVal.value] as const);
        const names = [...document.querySelectorAll<HTMLElement>('.place.on')].filter((el) => el.style.visibility === 'visible');
        return { ends: ends.length, inside: names.filter((el) => { const r = el.getBoundingClientRect(); return ends.some(([x, y]) => x > r.left + 1 && x < r.right - 1 && y > r.top + 1 && y < r.bottom - 1); }).map((el) => el.textContent!.trim().slice(0, 20)) };
      });
      expect(found.ends).toBeGreaterThan(0);
      expect(found.inside).toEqual([]);
    });
  }
});

test.describe('15. enlarged text: the lesson board', () => {
  for (const [width, height] of [[1280, 800], [1440, 900]] as const) {
    test(`at ${width}, text at 200%: two columns, the log’s note across both, the questions beside theirs, no words under the glow`, async ({ page }) => {
      await page.addInitScript(() => document.addEventListener('DOMContentLoaded', () => (document.documentElement.style.fontSize = '200%')));
      await home(page, { width, height });
      const boxes = await page.evaluate(() => {
        const box = (s: string) => {
          const r = document.querySelector(s)!.getBoundingClientRect();
          return { left: r.left, right: r.right, top: r.top + scrollY, bottom: r.bottom + scrollY, width: r.width };
        };
        return { board: box('.lesson__board'), a: box('.note.a'), b: box('.note.b'), c: box('.note.c'), d: box('.note.d'), ask: box('.cut.desk ~ .cut.desk') };
      });
      const beside = (p: { left: number; right: number; top: number; bottom: number }, q: typeof p) => p.right <= q.left && p.top < q.bottom && q.top < p.bottom;
      expect(beside(boxes.a, boxes.b), 'the first two notes').toBe(true);
      expect(boxes.c.width, 'the log’s note').toBeGreaterThan(boxes.board.width * 0.7);
      expect(boxes.c.top).toBeGreaterThanOrEqual(boxes.a.bottom);
      expect(beside(boxes.ask, boxes.d), 'the questions and their note').toBe(true);
      expect(boxes.ask.top).toBeGreaterThanOrEqual(boxes.c.bottom);
      // The pool is let catch the pointer, to say what is painted on top at each note's words.
      const under = await page.evaluate(() => {
        const pool = document.querySelector<HTMLElement>('.lesson .pool')!;
        pool.style.pointerEvents = 'auto';
        return [...document.querySelectorAll('.note h3, .note p, .cut.desk')].flatMap((el) => {
          el.scrollIntoView({ block: 'center', behavior: 'instant' });
          const r = el.getBoundingClientRect();
          return [0.15, 0.5, 0.85].some((x) => document.elementFromPoint(r.left + r.width * x, r.top + r.height / 2) === pool) ? [el.textContent!.trim().slice(0, 30) || el.className] : [];
        });
      });
      expect(under).toEqual([]);
    });
  }
});

test.describe('3. the foot of a stage that grows', () => {
  const enlarge = (page: Page, percent = 200) => page.addInitScript((p) => document.addEventListener('DOMContentLoaded', () => (document.documentElement.style.fontSize = `${p}%`)), percent);
  for (const [width, height, percent] of [[320, 568, 200], [360, 640, 200], [375, 667, 200], [375, 667, 175], [390, 664, 200]] as const) {
    test(`${width}×${height}, text at ${percent}%, with motion: after Enter, Next is whole in the window`, async ({ page }) => {
      await enlarge(page, percent);
      await home(page, { width, height });
      await page.locator('#enter').click();
      await expect.poll(() => onStep(page)).toBe('1');
      // Sent on once the bar has arrived and the first scroll is over: how soon that is turns on the machine.
      await expect.poll(() => inWindow(page, '#next'), { timeout: 6000 }).toBe(true);
    });
  }
  /** The bar and its key take 2.5s to arrive, as they can in a slow browser: longer than the page follows by the clock. */
  const lateBar = (page: Page) =>
    page.addInitScript(() =>
      document.addEventListener('DOMContentLoaded', () => {
        const slow = document.createElement('style');
        slow.textContent = '.js .enter, .js .enter__bar, .js .enter__key, .js .enter__top { transition-duration: 2500ms !important; }';
        document.head.append(slow);
      }),
    );
  /** Counts the page's own scrolls. */
  const counting = (page: Page) =>
    page.addInitScript(() => {
      const w = window as unknown as { sent: number };
      w.sent = 0;
      const own = window.scrollTo.bind(window) as (o?: ScrollToOptions) => void;
      window.scrollTo = ((o?: ScrollToOptions) => {
        w.sent += 1;
        own(o);
      }) as typeof window.scrollTo;
      addEventListener('wheel', () => (w.sent = 0), { capture: true });
    });
  const sent = (page: Page): Promise<number> => page.evaluate(() => (window as unknown as { sent: number }).sent);
  const easing = (page: Page): Promise<number> =>
    page.evaluate(() => document.querySelector('#enter')!.getAnimations({ subtree: true }).filter((a) => a instanceof CSSTransition && a.playState === 'running').length);

  test('320×568, text at 200%, a bar that arrives late: Next is whole in the window, and the following ends there', async ({ page }) => {
    await enlarge(page);
    await lateBar(page);
    await counting(page);
    await home(page, { width: 320, height: 568 });
    await page.locator('#enter').click();
    await expect.poll(() => onStep(page)).toBe('1');
    await expect.poll(() => easing(page), { timeout: 20_000 }).toBe(0);
    await expect.poll(() => inWindow(page, '#next')).toBe(true);
    // The bar has arrived: what grows the stage from here on moves nobody.
    await scrollSettled(page);
    await page.waitForTimeout(1500);
    const tall = () => page.evaluate(() => document.querySelector<HTMLElement>('#stage')!.offsetHeight);
    const [before, was] = [await sent(page), await tall()];
    await page.evaluate(() => (document.documentElement.style.fontSize = '230%'));
    await expect.poll(tall).toBeGreaterThan(was);
    await page.waitForTimeout(500);
    expect(await sent(page)).toBe(before);
  });

  test('a bar that arrives before the first scroll is over: the page is sent on only once it has come to rest', async ({ page }) => {
    await enlarge(page);
    // The first send takes 1.6s, in steps; the bar has arrived long before. Each send notes where the page was.
    await page.addInitScript(() => {
      const w = window as unknown as { from: number[]; first: number };
      w.from = [];
      const own = window.scrollTo.bind(window) as (o: ScrollToOptions) => void;
      window.scrollTo = ((o: ScrollToOptions) => {
        w.from.push(scrollY);
        if (w.from.length > 1) return own(o);
        const [top, start, at] = [o.top!, scrollY, performance.now()];
        w.first = top;
        const step = (): void => {
          // A new scroll takes the place of the one under way, as the browser's own do.
          if (w.from.length > 1) return;
          const part = Math.min((performance.now() - at) / 1600, 1);
          own({ top: start + (top - start) * part, behavior: 'instant' });
          if (part < 1) setTimeout(step, 16);
        };
        step();
      }) as typeof window.scrollTo;
    });
    await home(page, { width: 320, height: 568 });
    // The real key, from the top: both sends go down, so Next comes into the window with the second only.
    await page.keyboard.press('Enter');
    await expect.poll(() => inWindow(page, '#next'), { timeout: 20_000 }).toBe(true);
    const { from, first } = await page.evaluate(() => {
      const w = window as unknown as { from: number[]; first: number };
      return { from: w.from, first: w.first };
    });
    expect(from.length).toBe(2);
    expect(Math.abs(from[1]! - first), 'how far from the first send’s end the second was made').toBeLessThanOrEqual(2);
  });

  // A scrollbar, a tap on a phone's status bar or a screen reader moves the page with no event but the scroll itself.
  for (const at of [150, 450]) {
    test(`a reader who scrolls up with no input event, ${at}ms after Enter, with a bar that arrives late: the page stays where they leave it`, async ({ page }) => {
      await enlarge(page);
      await lateBar(page);
      await page.addInitScript(() => {
        (window as unknown as { own: typeof window.scrollTo }).own = window.scrollTo.bind(window);
      });
      await counting(page);
      await home(page, { width: 320, height: 568 });
      // The real key, from the top: the page is sent down. (A click would first bring the key into view.)
      await page.keyboard.press('Enter');
      const left = await page.evaluate(async (at) => {
        const w = window as unknown as { own: (o: ScrollToOptions) => void; sent: number };
        const pause = (ms: number) => new Promise((done) => setTimeout(done, ms));
        await pause(at);
        // Some way down first: from the top there is nothing to scroll back over.
        while (scrollY < 40) await pause(10);
        const from = scrollY;
        for (const began = performance.now(); performance.now() - began < 400; await pause(7)) w.own({ top: Math.max(0, scrollY - 15), behavior: 'instant' });
        w.sent = 0;
        return { from, to: scrollY };
      }, at);
      expect(left.to, 'the reader went up').toBeLessThan(left.from);
      await expect.poll(() => onStep(page)).toBe('1');
      await expect.poll(() => easing(page), { timeout: 20_000 }).toBe(0);
      await page.waitForTimeout(1500);
      expect(await sent(page), 'sends after the reader let go').toBe(0);
      expect(await page.evaluate(() => scrollY)).toBeCloseTo(left.to, -0.5);
    });
  }

  test('Enter pressed again while the page is on its way to the foot: Next still ends whole in the window', async ({ page }) => {
    await enlarge(page);
    await home(page, { width: 320, height: 568 });
    await page.keyboard.press('Enter');
    // The first send ends at 72 and the second at 398: between them the page is on its second.
    const at = await page.evaluate(async () => {
      while (scrollY < 100) await new Promise(requestAnimationFrame);
      const y = scrollY;
      document.querySelector<HTMLElement>('#enter')!.click();
      // Back up first, so that what is seen below is the new press's own second send.
      while (scrollY > 80) await new Promise(requestAnimationFrame);
      return y;
    });
    expect(at, 'pressed on the way').toBeLessThan(380);
    await expect.poll(() => inWindow(page, '#next'), { timeout: 10_000 }).toBe(true);
  });

  // On a window this tall the first send goes to the top, and none is made from within 80px of it.
  test('375×667, text at 200%: Enter pressed again as the page comes up to the top: Next still ends whole in the window', async ({ page }) => {
    needsMotion();
    await enlarge(page);
    await home(page, { width: 375, height: 667 });
    const at = await page.evaluate(async () => {
      const enter = document.querySelector<HTMLElement>('#enter')!;
      enter.scrollIntoView({ block: 'end', behavior: 'instant' });
      await new Promise((done) => setTimeout(done, 200));
      enter.click();
      while (scrollY > 75) await new Promise(requestAnimationFrame);
      const y = scrollY;
      enter.click();
      return y;
    });
    expect(at, 'pressed on the way').toBeGreaterThan(5);
    await expect.poll(() => inWindow(page, '#next'), { timeout: 10_000 }).toBe(true);
  });

  test('375×667, text at 200%: Enter pressed while the reader’s own way to the top is not over: Next ends whole in the window', async ({ page }) => {
    await enlarge(page);
    await home(page, { width: 375, height: 667 });
    const at = await page.evaluate(async () => {
      window.scrollTo({ top: 435, behavior: 'instant' });
      await new Promise((done) => setTimeout(done, 200));
      window.scrollTo({ top: 0, behavior: 'smooth' });
      while (scrollY > 75) await new Promise(requestAnimationFrame);
      const y = scrollY;
      document.querySelector<HTMLElement>('#enter')!.click();
      return y;
    });
    expect(at, 'pressed on the way').toBeGreaterThan(5);
    await expect.poll(() => inWindow(page, '#next'), { timeout: 10_000 }).toBe(true);
  });

  test('a reader who scrolls the way the page is sent, with no input event, and stops short of its end: the page stays there', async ({ page }) => {
    await enlarge(page);
    await page.addInitScript(() => {
      (window as unknown as { own: typeof window.scrollTo }).own = window.scrollTo.bind(window);
    });
    await counting(page);
    await home(page, { width: 320, height: 568 });
    const left = await page.evaluate(async () => {
      const w = window as unknown as { own: (o: ScrollToOptions) => void; sent: number };
      const pause = (ms: number) => new Promise((done) => setTimeout(done, ms));
      const enter = document.querySelector<HTMLElement>('#enter')!;
      // From where the key is in view on so small a window, the page is sent up.
      enter.scrollIntoView({ block: 'end', behavior: 'instant' });
      await pause(200);
      const from = scrollY;
      enter.click();
      const send = w.sent;
      for (let i = 1; i <= 20; i += 1, await pause(10)) w.own({ top: from - i * 10, behavior: 'instant' });
      w.sent = 0;
      return { from, send, to: scrollY };
    });
    expect(left.send, 'Enter sends the page').toBe(1);
    expect(left.to, 'above where it was').toBeLessThan(left.from);
    expect(left.to, 'and short of the send’s end, 72').toBeGreaterThan(172);
    await expect.poll(() => onStep(page)).toBe('1');
    await expect.poll(() => easing(page), { timeout: 20_000 }).toBe(0);
    await page.waitForTimeout(1500);
    expect(await sent(page), 'sends after the reader let go').toBe(0);
    expect(await page.evaluate(() => scrollY)).toBeCloseTo(left.to, -0.5);
  });

  for (const late of [false, true]) {
    test(`once a reader scrolls after pressing Enter, the page sends them nowhere${late ? ', with a bar that arrives late' : ''}`, async ({ page }) => {
      // What is counted is the page's own scrolls after the wheel has reached it. Where the window ends up also depends on
      // how the browser joins the wheel to a smooth scroll already under way, which is not the page's doing.
      await enlarge(page);
      if (late) await lateBar(page);
      await counting(page);
      await home(page, { width: 375, height: 667 });
      await page.locator('#enter').click();
      expect(await sent(page), 'Enter sends the page to the stage').toBeGreaterThan(0);
      const felt = page.evaluate(() => new Promise<void>((done) => addEventListener('wheel', () => done(), { once: true })));
      await page.evaluate(() => 0);
      await page.mouse.wheel(0, -4000);
      await felt;
      await expect.poll(() => onStep(page)).toBe('1');
      await expect.poll(() => easing(page), { timeout: 20_000 }).toBe(0);
      await page.waitForTimeout(2000);
      expect(await sent(page), 'after the wheel').toBe(0);
    });
  }
});

test.describe('20. targets', () => {
  for (const width of [320, 375, 768, 1440]) {
    test(`every link and button is 44 by 44 or more at ${width}, at rest and in a step`, async ({ page }) => {
      await calm(page);
      await home(page, { width, height: 900 });
      const small = () =>
        page.evaluate(() =>
          [...document.querySelectorAll<HTMLElement>('a[href], button')]
            .filter((el) => el.checkVisibility({ visibilityProperty: true, opacityProperty: true }))
            .map((el) => ({ el: (el.getAttribute('aria-label') ?? el.textContent ?? '').trim().slice(0, 30), box: el.getBoundingClientRect() }))
            .filter(({ box }) => box.width < 43.5 || box.height < 43.5)
            .map(({ el, box }) => `${el}: ${Math.round(box.width)} by ${Math.round(box.height)}`),
        );
      expect(await small(), 'at rest').toEqual([]);
      await press(page);
      await expect(page.locator('#back')).toBeVisible();
      await page.locator('.pick[data-go="3"]').click();
      expect(await small(), 'in a step').toEqual([]);
    });
  }
});

test.describe('21. cables and the orange key', () => {
  for (const theme of ['light', 'dark'] as const) {
    test(`3:1 on what they stand on, ${theme}`, async ({ page }) => {
      await home(page, { theme });
      const low = await page.evaluate(() => {
        const lum = (colour: string): number => {
          const probe = document.createElement('canvas').getContext('2d', { willReadFrequently: true })!;
          probe.fillStyle = colour;
          probe.fillRect(0, 0, 1, 1);
          const [r, g, b] = [...probe.getImageData(0, 0, 1, 1).data].map((v) => (v / 255 <= 0.04045 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4));
          return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!;
        };
        const ratio = (a: string, b: string) => (Math.max(lum(a), lum(b)) + 0.05) / (Math.min(lum(a), lum(b)) + 0.05);
        const under = (from: Element | null): string => {
          for (let el = from; el; el = el.parentElement) {
            const colour = getComputedStyle(el).backgroundColor;
            if (colour !== 'rgba(0, 0, 0, 0)') return colour;
          }
          return 'white';
        };
        const bad: string[] = [];
        const seen: string[] = [];
        // A cable is known by its outline. It runs between what is above it and the ground it is the edge of.
        for (const path of document.querySelectorAll('.cable .c1, .picks__wire path')) {
          const svg = path.closest('svg')!;
          const stroke = getComputedStyle(path).stroke;
          const ground = svg.querySelector('.ground');
          const grounds = [under(svg), ...(ground ? [getComputedStyle(ground).fill] : [])];
          seen.push('cable');
          for (const g of grounds) if (ratio(stroke, g) < 3) bad.push(`${svg.getAttribute('class')}: ${stroke} on ${g}`);
        }
        // The orange key stands out by its edge by day, and by its top at night.
        for (const key of document.querySelectorAll('.key:not(.key--cap), .enter__key')) {
          const style = getComputedStyle(key);
          const ground = under(key.parentElement);
          const best = Math.max(ratio(style.getPropertyValue('--key-side'), ground), ratio(style.getPropertyValue('--key-top'), ground));
          seen.push('key');
          if (best < 3) bad.push(`${key.textContent!.trim()}: ${best.toFixed(2)} on ${ground}`);
        }
        return { bad, cables: seen.filter((s) => s === 'cable').length, keys: seen.filter((s) => s === 'key').length };
      });
      expect(low.cables).toBeGreaterThanOrEqual(5);
      expect(low.keys).toBeGreaterThanOrEqual(4);
      expect(low.bad).toEqual([]);
    });
  }
});

test.describe('22. the skip link', () => {
  for (const width of [375, 1440]) {
    test(`from the foot of the page at ${width} it shows, and Enter takes the reader to the top of the page's own content`, async ({ page }) => {
      await calm(page);
      await home(page, { width, height: 812 });
      await page.evaluate(() => scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' }));
      const skip = page.locator('.skip-link');
      await skip.focus();
      await scrollSettled(page);
      expect(await inWindow(page, '.skip-link')).toBe(true);
      // Above the header, not under it.
      expect(await skip.evaluate((el) => { const r = el.getBoundingClientRect(); return document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2) === el; })).toBe(true);
      await page.evaluate(() => scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' }));
      await page.keyboard.press('Enter');
      await scrollSettled(page);
      expect(await page.evaluate(() => scrollY)).toBeLessThan(120);
      await page.keyboard.press('Tab');
      expect(await page.evaluate(() => !!document.activeElement!.closest('#main'))).toBe(true);
    });
  }
});

test.describe('16. a window that changes shape, with no scroll after', () => {
  const picture = (page: Page) =>
    page.evaluate(() => [document.querySelector('#map svg')!.getAttribute('viewBox')!, ...[...document.querySelectorAll<HTMLElement>('.place, .talk.on')].map((p) => `${p.style.visibility} ${p.style.transform}`)]);
  const near = (a: string[], b: string[]) => {
    const numbers = (list: string[]) => list.join(' ').match(/-?\d+(\.\d+)?/g)!.map(Number);
    const [x, y] = [numbers(a), numbers(b)];
    return x.length === y.length && x.every((n, i) => Math.abs(n - y[i]!) <= 2);
  };
  for (const [from, to] of [[[1440, 900], [1010, 700]], [[1010, 700], [1440, 900]], [[768, 1024], [1024, 768]], [[1024, 768], [768, 1024]]] as const) {
    for (const step of [0, 3]) {
      test(`from ${from.join('x')} to ${to.join('x')}, ${step ? 'in step 3' : 'at rest'}: the picture is where a page opened that size has it`, async ({ page }) => {
        const there = async (width: number, height: number) => {
          await home(page, { width, height });
          if (!step) return;
          await press(page);
          await page.locator(`.pick[data-go="${step}"]`).click();
        };
        if (step) await calm(page);
        await there(to[0], to[1]);
        await page.waitForTimeout(1500);
        const opened = await picture(page);
        await there(from[0], from[1]);
        await page.waitForTimeout(1500);
        await size(page, to[0], to[1]);
        await expect.poll(async () => near(await picture(page), opened), { message: `opened that size: ${opened.join(' | ')}` }).toBe(true);
      });
    }
  }
});

test.describe('17. keys, and where the focus goes', () => {
  test('a key that is putting a character together starts nothing', async ({ page }) => {
    await home(page);
    await page.evaluate(() => document.body.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', isComposing: true, bubbles: true })));
    await page.evaluate(() => document.querySelector('#enter')!.dispatchEvent(new KeyboardEvent('keydown', { key: ' ', isComposing: true, bubbles: true })));
    await page.waitForTimeout(600);
    expect(await onStep(page)).toBe('0');
  });
  test('a held key with a modifier stays the browser’s', async ({ page }) => {
    await home(page);
    const kept = await page.evaluate(() =>
      ['ctrlKey', 'metaKey', 'altKey', 'shiftKey'].map((m) => document.querySelector('#enter')!.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', repeat: true, [m]: true, bubbles: true, cancelable: true }))),
    );
    expect(kept).toEqual([true, true, true, true]);
  });
  test('less motion asked for with the focus on Play: the focus goes to Next, not to the page', async ({ page }) => {
    needsMotion(); // it starts with Play on the page
    await home(page);
    await press(page);
    await page.locator('#play').focus();
    await calm(page);
    await expect(page.locator('#play')).toBeHidden();
    await expect(page.locator('#next')).toBeFocused();
  });
});

test.describe('18. before the script has loaded', () => {
  test('Enter pressed on the key before the script is there starts the scene when it arrives', async ({ page }) => {
    let release = () => {};
    const held = new Promise<void>((resolve) => (release = resolve));
    await page.route('**/_astro/index.astro*.js', async (route) => {
      await held;
      await route.continue();
    });
    await page.goto('/', { waitUntil: 'commit' });
    await page.locator('#enter').focus();
    await page.keyboard.press('Enter');
    release();
    await expect.poll(() => onStep(page)).toBe('1');
  });
});

test.describe('19. on load', () => {
  test('nothing hidden runs an animation: the laptop’s page does not fade out as the script lands', async ({ page }) => {
    await page.addInitScript(() => {
      const ran: string[] = [];
      (window as unknown as { ran: string[] }).ran = ran;
      addEventListener('transitionrun', (e) => (e.target as Element).closest?.('#nm-page') && ran.push((e.target as Element).getAttribute('class') ?? ''), true);
    });
    await home(page);
    await page.waitForTimeout(600);
    expect(await page.evaluate(() => (window as unknown as { ran: string[] }).ran)).toEqual([]);
  });
});
