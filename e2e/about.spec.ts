import { expect, test, type Page } from '@playwright/test';
import { hydrated, scrollSettled, transitionsDone } from './support';

/**
 * About, "Press Enter" (job 31, B48b; prototypes/d29-pages.md §About and d29-cases.md): what a person sees and a script
 * cannot fake. The reset erases saved progress, so what it keeps and removes is read back from storage.
 */

test.beforeEach(async ({}, testInfo) => {
  // Every test sets its own window size.
  test.skip(!['d1440-light', 'd1440-dark', 'reduced-motion'].includes(testInfo.project.name), 'runs in the 1440 projects and reduced-motion');
});

const SIZES = [
  [1440, 900],
  [375, 812],
] as const;

const V2 = 'techconcepts:v2';
const V1 = 'techconcepts:v1';
const THEME = 'techconcepts:theme';
const RECORD = { status: 'in-progress', furthestPosition: 3, lastOpened: '2026-11-05T12:00:00.000Z' };
const WITH_LESSON = JSON.stringify({ version: 2, lessons: { dhcp: RECORD }, lastLesson: 'dhcp', lastTrack: 'networking' });
const OLD_WITH_LESSON = JSON.stringify({ version: 1, lessons: { 'networking/subnetting': RECORD }, lastLesson: 'networking/subnetting' });

async function visit(page: Page, path = '/about'): Promise<void> {
  await page.goto(path);
  await hydrated(page);
  await page.evaluate(() => document.fonts.ready);
  await scrollSettled(page);
}

/** Opens About with these keys, and only these, in storage. Set once, so a reload reads what the page left there. */
async function visitWith(page: Page, keys: Record<string, string>, path = '/about'): Promise<void> {
  await visit(page);
  await page.evaluate((entries) => {
    localStorage.clear();
    for (const [key, value] of Object.entries(entries)) localStorage.setItem(key, value);
  }, keys);
  await page.goto('about:blank');
  await visit(page, path);
}

const stored = (page: Page) => page.evaluate(() => Object.fromEntries(Object.entries(localStorage)));
const kept = (page: Page) => page.locator('#privacy');
const resetButton = (page: Page) => page.getByRole('button', { name: 'Reset progress' });
const question = (page: Page) => page.getByRole('group', { name: 'Reset all progress on this device?' });
const status = (page: Page) => page.locator('#privacy [role="status"]');
/** The opacity of everything that draws the laptop's light: the pool under it and every part of the page on its screen. */
const opacities = (page: Page) =>
  page.evaluate(() =>
    ['.kept .fig .pool', '.kept .nm-px', '.kept .nm-page-bg', '.kept .nm-glow'].flatMap((s) => {
      const parts = [...document.querySelectorAll(s)];
      if (parts.length === 0) throw new Error(`The laptop has no ${s}.`);
      return parts.map((part) => Number(getComputedStyle(part).opacity));
    }),
  );
/** Whether the light is wholly out (`dark`), wholly on (`lit`), or neither, once any fade is over. */
const light = async (page: Page): Promise<string> => {
  await transitionsDone(page);
  const all = await opacities(page);
  return all.every((o) => o === 0) ? 'dark' : all.every((o) => o > 0.5) ? 'lit' : `part lit: ${all.join(' ')}`;
};
const overflow = (page: Page) => page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
const shown = (page: Page, selector: string) => page.locator(selector).evaluateAll((els) => els.filter((e) => e.checkVisibility()).length);
const innerWords = (page: Page, selector: string) => page.locator(selector).evaluate((el) => (el as HTMLElement).innerText.replace(/\s+/g, ' ').trim());

test.describe('Reset progress', () => {
  for (const [w, h] of SIZES) {
    test(`at ${w}: asks first, and Cancel and Escape keep everything (A1)`, async ({ page }) => {
      await page.setViewportSize({ width: w, height: h });
      const keys = { [V2]: WITH_LESSON, [V1]: OLD_WITH_LESSON, [THEME]: 'light' };
      await visitWith(page, keys);
      const before = await stored(page);
      await resetButton(page).focus();
      await page.keyboard.press('Enter');
      await expect(question(page)).toBeFocused();
      await page.keyboard.press('Tab');
      await expect(page.getByRole('button', { name: 'Reset', exact: true })).toBeFocused();
      await page.keyboard.press('Tab');
      await expect(page.getByRole('button', { name: 'Cancel' })).toBeFocused();
      for (const leave of [
        () => page.getByRole('button', { name: 'Cancel' }).click(),
        () => page.keyboard.press('Escape'),
        async () => {
          await page.keyboard.press('Tab');
          await page.keyboard.press('Escape');
        },
      ]) {
        if (!(await question(page).isVisible())) await resetButton(page).click();
        await leave();
        await expect(question(page)).toHaveCount(0);
        await expect(resetButton(page)).toBeFocused();
        await expect(status(page)).toBeEmpty();
        expect(await stored(page)).toEqual(before);
      }
    });
  }

  test('Reset removes both progress records and nothing else, and it stays so after a reload (A2, A6)', async ({ page }) => {
    await visitWith(page, { [V2]: WITH_LESSON, [V1]: OLD_WITH_LESSON, [THEME]: 'dark', 'someone-else': 'x' });
    await expect(kept(page)).toHaveClass(/\bis-lit\b/);
    await resetButton(page).click();
    await page.getByRole('button', { name: 'Reset', exact: true }).click();
    await expect(status(page)).toHaveText('Progress cleared');
    await expect(resetButton(page)).toBeFocused();
    expect(await light(page)).toBe('dark');
    expect(await stored(page)).toEqual({ [THEME]: 'dark', 'someone-else': 'x' });
    await visit(page);
    expect(await stored(page)).toEqual({ [THEME]: 'dark', 'someone-else': 'x' });
    expect(await light(page)).toBe('dark');
    // Asked again, the message goes and the question comes.
    await resetButton(page).click();
    await page.getByRole('button', { name: 'Reset', exact: true }).click();
    await resetButton(page).click();
    await expect(status(page)).toBeEmpty();
    await expect(question(page)).toBeFocused();
  });

  const DARK_CASES: [string, Record<string, string>][] = [
    ['nothing saved', {}],
    ['only a theme', { [THEME]: 'light' }],
    ['a lesson only opened at its Overview', { [V2]: JSON.stringify({ version: 2, lessons: {}, lastLesson: 'dhcp', lastTrack: 'networking' }) }],
  ];
  for (const [name, keys] of DARK_CASES) {
    test(`the laptop is dark with ${name} (A3)`, async ({ page }) => {
      await visitWith(page, keys);
      await expect(resetButton(page)).toBeVisible();
      expect(await light(page)).toBe('dark');
    });
  }

  test('the laptop is lit with a lesson started, by the new record or the old one (A3)', async ({ page }) => {
    for (const keys of [{ [V2]: WITH_LESSON }, { [V1]: OLD_WITH_LESSON }] as Record<string, string>[]) {
      await visitWith(page, keys);
      await expect.poll(() => light(page), { message: Object.keys(keys)[0] }).toBe('lit');
    }
  });

  test('the laptop never lights and then goes out during a load (A3)', async ({ page }) => {
    await page.addInitScript(() => {
      const seen: boolean[] = [];
      (window as unknown as { lit: boolean[] }).lit = seen;
      new MutationObserver(() => {
        const section = document.getElementById('privacy');
        if (section) seen.push(section.classList.contains('is-lit'));
      }).observe(document, { subtree: true, childList: true, attributes: true, attributeFilter: ['class'] });
    });
    await visit(page);
    expect(await page.evaluate(() => (window as unknown as { lit: boolean[] }).lit.includes(true))).toBe(false);
    expect(await light(page)).toBe('dark');
  });

  test('a reset in another tab turns this tab’s laptop off (A4)', async ({ page, context }) => {
    await visitWith(page, { [V2]: WITH_LESSON });
    await expect(kept(page)).toHaveClass(/\bis-lit\b/);
    const other = await context.newPage();
    await visit(other);
    await resetButton(other).click();
    await other.getByRole('button', { name: 'Reset', exact: true }).click();
    await expect(kept(page)).not.toHaveClass(/\bis-lit\b/);
    await expect.poll(() => light(page)).toBe('dark');
  });

  for (const [w, h] of SIZES) {
    test(`at ${w}, storage blocked: no button, a dark laptop, no error, and the sentence does not say “reset it here” (A5, H12)`, async ({ page }) => {
      const errors: string[] = [];
      page.on('pageerror', (e) => errors.push(e.message));
      await page.addInitScript(() => {
        Object.defineProperty(window, 'localStorage', {
          get() {
            throw new DOMException('The operation is insecure.', 'SecurityError');
          },
        });
      });
      await page.setViewportSize({ width: w, height: h });
      await visit(page);
      await expect(kept(page)).toHaveClass(/\bno-store\b/);
      await expect(page.locator('main button')).toHaveCount(0);
      expect(await light(page)).toBe('dark');
      expect(await innerWords(page, '#reset-why')).toBe('To start fresh, clear your browser data.');
      expect(errors).toEqual([]);
    });
  }

  test('with a script and storage, the sentence says it can be reset here', async ({ page }) => {
    await visit(page);
    expect(await innerWords(page, '#reset-why')).toBe('To start fresh, reset it here. Clearing your browser data does the same.');
  });
});

// ---------------------------------------------------------------- addresses (check 7, A7, A8)

const ADDRESSES = ['what', 'facts', 'how', 'lessons', 'privacy', 'progress', 'credits'] as const;

/** The address's own element is at the top of the window, under the root's 12px, or the page is at its foot. */
const landed = (page: Page, id: string) =>
  page.evaluate((i) => {
    const target = document.getElementById(i);
    if (target === null) return 'no such address';
    const top = target.getBoundingClientRect().top;
    const atFoot = scrollY + innerHeight >= document.documentElement.scrollHeight - 1.5;
    return Math.abs(top - 12) <= 2 || (atFoot && top >= 0 && top < innerHeight) ? 'landed' : `top at ${Math.round(top)}`;
  }, id);

test.describe('addresses', () => {
  for (const scripts of [true, false]) {
    test(`every address lands on its part, JavaScript ${scripts ? 'on' : 'off'} (A7)`, async ({ browser, baseURL }) => {
      for (const [w, h] of SIZES) {
        const ctx = await browser.newContext({ javaScriptEnabled: scripts, viewport: { width: w, height: h } });
        const page = await ctx.newPage();
        for (const id of ADDRESSES) {
          await page.goto('about:blank');
          await page.goto(`${baseURL}/about#${id}`);
          await expect.poll(() => landed(page, id), { message: `${w} #${id}` }).toBe('landed');
        }
        await ctx.close();
      }
    });
  }

  test('the Glossary’s stamp lands on “Every claim is checked” (A8)', async ({ page }) => {
    await visit(page, '/glossary');
    await page.locator('a[href="/about#facts"]').first().click();
    await page.waitForURL(/\/about#facts$/);
    await expect.poll(() => landed(page, 'facts')).toBe('landed');
    await expect(page.locator('#facts-h')).toHaveText('Every claim is checked before a lesson is published.');
  });

  test('the track link goes to the track’s part of Lessons (A12)', async ({ page }) => {
    await visit(page);
    await expect(page.locator('#what a')).toHaveAttribute('href', '/tracks#how-the-internet-works');
  });
});

// ---------------------------------------------------------------- no script, motion (A14, A15)

test('with no script: no Reset, no theme switch, the one sentence, both arrows, no claim (A14, H12)', async ({ browser, baseURL }) => {
  for (const [w, h] of SIZES) {
    for (const scheme of ['light', 'dark'] as const) {
      const ctx = await browser.newContext({ javaScriptEnabled: false, colorScheme: scheme, viewport: { width: w, height: h } });
      const page = await ctx.newPage();
      await page.goto(`${baseURL}/about`);
      await expect(page.locator('main button')).toHaveCount(0);
      expect(await shown(page, '.theme-toggle')).toBe(0);
      expect(await innerWords(page, '#reset-why')).toBe('To start fresh, clear your browser data.');
      expect(await shown(page, '.reset__do')).toBe(0);
      expect(await shown(page, '.run .way')).toBe(w === 1440 ? 2 : 1);
      expect(await page.locator('.claim').evaluateAll((els) => els.map((e) => getComputedStyle(e).opacity))).toEqual(['0', '0']);
      expect((await opacities(page)).filter((o) => o !== 0), `${w} ${scheme}: the laptop is dark`).toEqual([]);
      expect(await overflow(page)).toBe(0);
      await ctx.close();
    }
  }
});

/** Counts each start of a claim's run. */
const countRuns = (page: Page) =>
  page.addInitScript(() => {
    (window as unknown as { runs: number }).runs = 0;
    document.addEventListener('beginEvent', () => ((window as unknown as { runs: number }).runs += 1), true);
  });
const runs = (page: Page) => page.evaluate(() => (window as unknown as { runs: number }).runs);
const toDesk = (page: Page) => page.locator('.art .fig').evaluate((el) => el.scrollIntoView({ block: 'center', behavior: 'instant' }));

test('one claim moves once when the desk is in view, not before and not again; under reduced motion none moves (A15)', async ({ page }, testInfo) => {
  const still = testInfo.project.name === 'reduced-motion';
  await countRuns(page);
  await page.setViewportSize({ width: 1440, height: 500 });
  await visit(page);
  expect(await runs(page), 'the desk is below the window: nothing has moved').toBe(0);
  await toDesk(page);
  // One claim on the wide cable and its twin on the phone's, of which one is shown.
  if (still) await page.waitForTimeout(1000);
  else await expect.poll(() => runs(page)).toBe(2);
  expect(await runs(page)).toBe(still ? 0 : 2);
  expect(await page.locator('.claim.go').count()).toBe(still ? 0 : 2);
  await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
  await page.waitForTimeout(300);
  await toDesk(page);
  await page.waitForTimeout(600);
  expect(await runs(page)).toBe(still ? 0 : 2);
});

test('with reduced motion asked for, no claim moves (A15)', async ({ page }) => {
  await countRuns(page);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await visit(page);
  await toDesk(page);
  await page.waitForTimeout(1000);
  expect(await runs(page)).toBe(0);
  expect(await page.locator('.claim.go').count()).toBe(0);
});

// ---------------------------------------------------------------- layout (checks 9 and 10, A16, A17)

/** What of the words overlaps: each pair of word blocks, and each word block over the desk or a cable's line. */
const collisions = (page: Page) =>
  page.evaluate(() => {
    const shownOnes = (s: string) => [...document.querySelectorAll(s)].filter((e) => e.checkVisibility());
    const boxes = shownOnes('#facts .board h2, #facts .note h3, #facts .note p').map((e) => {
      const range = document.createRange();
      range.selectNodeContents(e);
      return { name: (e.textContent ?? '').slice(0, 24), owner: e.closest('.note') ?? e, rects: [...range.getClientRects()] };
    });
    const hit = (a: DOMRect, b: { left: number; right: number; top: number; bottom: number }) => a.left < b.right - 1 && b.left < a.right - 1 && a.top < b.bottom - 1 && b.top < a.bottom - 1;
    const bad: string[] = [];
    for (const [i, a] of boxes.entries()) {
      for (const b of boxes.slice(i + 1)) if (a.owner !== b.owner && a.rects.some((x) => b.rects.some((y) => hit(x, y)))) bad.push(`${a.name} / ${b.name}`);
      // The desk's drawing, and every point along the cables.
      const desk = document.querySelector('.art .fig .lm-body')!.getBoundingClientRect();
      if (a.rects.some((x) => hit(x, desk))) bad.push(`${a.name} / the desk`);
      for (const path of shownOnes('.run .c1') as SVGPathElement[]) {
        const to = path.getScreenCTM()!;
        const length = path.getTotalLength();
        for (let d = 0; d <= length; d += 4) {
          const p = path.getPointAtLength(d).matrixTransform(to);
          if (a.rects.some((x) => p.x > x.left && p.x < x.right && p.y > x.top && p.y < x.bottom)) {
            bad.push(`${a.name} / a cable`);
            break;
          }
        }
      }
    }
    return [...new Set(bad)];
  });

test('words never overlap the desk, the cable or each other, and nothing goes sideways (A16)', async ({ page }) => {
  test.setTimeout(120_000);
  await visit(page);
  for (const [w, h] of [[320, 640], [375, 812], [699, 900], [700, 900], [999, 900], [1000, 900], [1159, 900], [1160, 900], [1160, 700], [1440, 900], [1800, 1000]] as const) {
    await page.setViewportSize({ width: w, height: h });
    await transitionsDone(page);
    expect(await overflow(page), `${w}x${h} sideways`).toBe(0);
    expect(await collisions(page), `${w}x${h}`).toEqual([]);
  }
});

/** Where each wire ends against the laptop's drawing and the saved list. */
const wireEnds = (page: Page) =>
  page.evaluate(() => {
    const laptop = document.querySelector('#mine svg')!.getBoundingClientRect();
    return [...document.querySelectorAll<SVGPathElement>('.into path')].map((path, i) => {
      if (!path.getAttribute('d')) return 'none';
      const to = path.getScreenCTM()!;
      const start = path.getPointAtLength(0).matrixTransform(to);
      const end = path.getPointAtLength(path.getTotalLength()).matrixTransform(to);
      const name = document.querySelectorAll('.saved dt')[i]!;
      const range = document.createRange();
      range.selectNodeContents(name);
      const words = range.getBoundingClientRect();
      if (Math.abs(start.x - words.right - 14) > 2 || start.y < words.top || start.y > words.bottom) return 'loose';
      const inLaptop = end.x > laptop.left && end.x < laptop.right && end.y > laptop.top && end.y < laptop.bottom;
      return inLaptop ? 'laptop' : 'nowhere';
    });
  });

test('two wires end at the laptop and the third goes nowhere, after a resize too (A17)', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await visit(page);
  await expect.poll(() => wireEnds(page)).toEqual(['laptop', 'laptop', 'nowhere']);
  for (const width of [375, 699, 999, 1000, 1440]) {
    await page.setViewportSize({ width, height: 812 });
    await expect.poll(() => wireEnds(page), { message: `${width}` }).toEqual(['laptop', 'laptop', 'nowhere']);
  }
});

test('the drawings are silent to a screen reader (A18)', async ({ page }) => {
  await visit(page);
  const tree = await page.locator('main').ariaSnapshot();
  expect(tree).not.toMatch(/\bimg\b/);
  expect(tree).not.toContain('report sheet');
  expect(tree).toContain('Which lessons you started and finished');
});

test('the root keeps 12px above an address, and on a phone every control is 44px (checks 7, 10)', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await visit(page);
  expect(await page.evaluate(() => getComputedStyle(document.documentElement).scrollPaddingTop)).toBe('12px');
  const sizes = () => page.locator('main button').evaluateAll((els) => els.map((e) => [e.getBoundingClientRect().width, e.getBoundingClientRect().height].map(Math.round)));
  for (const [bw, bh] of await sizes()) expect(Math.min(bw!, bh!)).toBeGreaterThanOrEqual(44);
  await resetButton(page).click();
  for (const [bw, bh] of await sizes()) expect(Math.min(bw!, bh!)).toBeGreaterThanOrEqual(44);
});

// ---------------------------------------------------------------- contrast (check 9)

/** Text in main under 4.5:1 (3:1 when large), read from the pixels round each line of it, so grounds, pools and cables count. */
async function faint(page: Page): Promise<string[]> {
  await transitionsDone(page);
  const texts = await page.evaluate(() => {
    const out: { name: string; need: number; color: string; rects: { x: number; y: number; width: number; height: number }[] }[] = [];
    for (const el of document.querySelectorAll<HTMLElement>('main h1, main h2, main h3, main p, main dt, main dd, main a, main button span')) {
      const nodes = [...el.childNodes].filter((n) => n.nodeType === 3 && n.textContent!.trim() !== '');
      if (nodes.length === 0 || !el.checkVisibility() || el.closest('[aria-hidden="true"]:not(.art)')) continue;
      const style = getComputedStyle(el);
      const size = parseFloat(style.fontSize);
      const large = size >= 24 || (size >= 18.66 && Number(style.fontWeight) >= 700);
      const range = document.createRange();
      const rects = nodes.flatMap((n) => {
        range.selectNodeContents(n);
        return [...range.getClientRects()].map((r) => ({ x: r.x, y: r.y + scrollY, width: r.width, height: r.height }));
      });
      out.push({ name: el.textContent!.trim().slice(0, 40), need: large ? 3 : 4.5, color: style.color, rects });
    }
    return out;
  });
  // The page with its words painted clear: what is left is what each word stands on.
  const bare = await page.addStyleTag({ content: 'main *, main *::before { color: transparent !important; text-decoration-color: transparent !important; transition: none !important; } .claim { display: none; }' });
  const shot = await page.screenshot({ fullPage: true, animations: 'disabled' });
  await bare.evaluate((el) => (el as Element).remove());
  return page.evaluate(
    async ({ texts, png }) => {
      const image = new Image();
      image.src = `data:image/png;base64,${png}`;
      await image.decode();
      const canvas = document.createElement('canvas');
      canvas.width = image.width;
      canvas.height = image.height;
      const ctx = canvas.getContext('2d', { willReadFrequently: true })!;
      ctx.drawImage(image, 0, 0);
      const lum = (c: number[]) => {
        const [r, g, b] = c.map((v) => (v / 255 <= 0.03928 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4));
        return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!;
      };
      const bad: string[] = [];
      for (const t of texts) {
        const ink = lum(t.color.match(/[\d.]+/g)!.slice(0, 3).map(Number));
        let worst = 21;
        for (const r of t.rects) {
          const data = ctx.getImageData(Math.max(0, r.x), Math.max(0, r.y), Math.max(1, r.width), Math.max(1, r.height)).data;
          for (let i = 0; i < data.length; i += 4 * 7) {
            const under = lum([data[i]!, data[i + 1]!, data[i + 2]!]);
            worst = Math.min(worst, (Math.max(ink, under) + 0.05) / (Math.min(ink, under) + 0.05));
          }
        }
        if (worst < t.need) bad.push(`${t.name}: ${worst.toFixed(2)}`);
      }
      return bad;
    },
    { texts, png: shot.toString('base64') },
  );
}

for (const scheme of ['light', 'dark'] as const) {
  for (const [w, h] of SIZES) {
    test(`every word in main is readable on what is under it (${scheme}, ${w})`, async ({ page }) => {
      await page.emulateMedia({ colorScheme: scheme, reducedMotion: 'reduce' });
      await page.setViewportSize({ width: w, height: h });
      await visitWith(page, { [V2]: WITH_LESSON });
      await expect(kept(page)).toHaveClass(/\bis-lit\b/);
      expect(await faint(page)).toEqual([]);
      await resetButton(page).click();
      expect(await faint(page)).toEqual([]);
      await page.getByRole('button', { name: 'Reset', exact: true }).click();
      await expect(status(page)).toHaveText('Progress cleared');
      expect(await faint(page)).toEqual([]);
    });
  }
}
