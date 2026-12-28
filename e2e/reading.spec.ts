import { expect, test, type Page } from '@playwright/test';
import { kicker, moveBy, nextButton, open, pageOverflow, readyLessons, requireLessons, settledFrame, stepCount } from './support';

/**
 * D1, reading a lesson on a desktop (`prototypes/d1-lesson-reading.md` §10): Learn's and Practice's wider words
 * column, the log folded to its head, and the source numbers in Practice's feedback. Each test sets its own window,
 * so the file runs once, in d1440-dark.
 */
const LESSONS = readyLessons();
requireLessons(LESSONS);

test.beforeEach(({}, testInfo) => {
  test.skip(testInfo.project.name !== 'd1440-dark', 'D1 sets its own window sizes, so it runs once.');
});

const pathOf = (slug: string): string => {
  const lesson = LESSONS.find((l) => l.slug === slug);
  if (lesson === undefined) throw new Error(`No ready lesson ${slug}.`);
  return lesson.path;
};

type Size = { width: number; height: number };
const S1440: Size = { width: 1440, height: 900 };
const S1280: Size = { width: 1280, height: 720 };

/** Opens a lesson's Learn or Practice (the unit's Overview, its steps, then Learn, then Practice). */
async function openAt(page: Page, slug: string, place: 'learn' | 'practice'): Promise<void> {
  const path = pathOf(slug);
  await open(page, path);
  const steps = await stepCount(page);
  await open(page, `${path}?step=${steps + (place === 'learn' ? 1 : 2)}`);
  await expect(kicker(page)).toHaveText(place === 'learn' ? /Learn$/ : /Practice$/);
  await settledFrame(page);
}

const box = async (page: Page, selector: string) => {
  const b = await page.locator(selector).first().boundingBox();
  if (b === null) throw new Error(`${selector} has no box.`);
  return { width: Math.round(b.width), height: Math.round(b.height), x: Math.round(b.x), y: Math.round(b.y) };
};

/** Check 1. */
for (const size of [S1440, S1280]) {
  for (const scheme of ['light', 'dark'] as const) {
    test(`Learn and Practice fit the window at ${size.width}×${size.height}, ${scheme}`, async ({ page }) => {
      await page.setViewportSize(size);
      await page.emulateMedia({ colorScheme: scheme });
      for (const [slug, place] of [['osi-model', 'learn'], ['dhcp', 'practice']] as const) {
        await openAt(page, slug, place);
        expect(await pageOverflow(page), `${slug} ${place}`).toEqual({ down: 0, sideways: 0 });
      }
    });
  }
}

/** Checks 2, 4 and 5. */
test('the guide is 560px at 1440 and 516px at 1280 in Learn and Practice (the scene 600 and 484), and as before elsewhere', async ({ page }) => {
  for (const [size, words, scene, before] of [[S1440, 560, 600, 389], [S1280, 516, 484, 348]] as const) {
    await page.setViewportSize(size);
    for (const place of ['learn', 'practice'] as const) {
      await openAt(page, 'osi-model', place);
      expect((await box(page, '.console__guide')).width, `${place} guide at ${size.width}`).toBe(words);
      expect((await box(page, '.console__stage')).width, `${place} scene at ${size.width}`).toBe(scene);
    }
    // The Overview and a Watch step keep today's column.
    await open(page, pathOf('osi-model'));
    expect((await box(page, '.console__guide')).width, `Overview at ${size.width}`).toBe(before);
    await nextButton(page).click();
    await expect(kicker(page)).toContainText('Step 1');
    expect((await box(page, '.console__guide')).width, `Watch at ${size.width}`).toBe(before);
  }
});

test('at 1100×700 Learn keeps 348px for the words', async ({ page }) => {
  await page.setViewportSize({ width: 1100, height: 700 });
  await openAt(page, 'osi-model', 'learn');
  expect((await box(page, '.console__guide')).width).toBe(348);
});

/**
 * The median length, in characters, of a full line of an element's text, counted as D1 §9 does: each character is
 * placed by its box, characters sharing a top edge are a line, source marks are left out, the last line is dropped.
 */
async function medianLine(page: Page, selector: string): Promise<{ median: number; lines: number }> {
  return page.evaluate((sel) => {
    const root = document.querySelector(sel)!;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const lines: number[] = [];
    let top = Number.NaN;
    const range = document.createRange();
    for (let node = walker.nextNode(); node !== null; node = walker.nextNode()) {
      if ((node.parentElement as Element).closest('sup') !== null) continue;
      const text = node.textContent ?? '';
      for (let i = 0; i < text.length; i++) {
        range.setStart(node, i);
        range.setEnd(node, i + 1);
        const rect = range.getBoundingClientRect();
        if (rect.width === 0) continue;
        if (Number.isNaN(top) || Math.abs(rect.top - top) > 8) {
          lines.push(0);
          top = rect.top;
        }
        lines[lines.length - 1]!++;
      }
    }
    const full = lines.slice(0, -1).sort((a, b) => a - b);
    const mid = full.length / 2;
    return { median: full.length % 2 ? full[(full.length - 1) / 2]! : (full[mid - 1]! + full[mid]!) / 2, lines: lines.length };
  }, selector);
}

/** Check 3: the unit's own check, the lead's line length. */
// The guide is 516px at 1280 (480 before D19), so the line runs about 8% longer there: 56 to 64 where it was 52 to 60.
for (const [size, low, high] of [[S1440, 62, 70], [S1280, 56, 64]] as const) {
  test(`OSI Model's lead runs ${low} to ${high} characters a line at ${size.width} wide`, async ({ page }) => {
    await page.setViewportSize(size);
    await openAt(page, 'osi-model', 'learn');
    const { median, lines } = await medianLine(page, '.explain__narr');
    expect(lines).toBeGreaterThan(10);
    expect(median).toBeGreaterThanOrEqual(low);
    expect(median).toBeLessThanOrEqual(high);
  });
}

/** Check 6. */
test('on every lesson at 1280×720 nothing in Learn is cut or scrolls sideways, and the scene head is 50px', async ({ page }) => {
  // One test opens every lesson: 31 s on a quiet machine.
  test.setTimeout(180_000);
  await page.setViewportSize(S1280);
  for (const lesson of LESSONS) {
    await openAt(page, lesson.slug, 'learn');
    const found = await page.evaluate(() => {
      const bad: string[] = [];
      for (const el of document.querySelectorAll('.tpanel, .rpanel')) if (el.scrollWidth > el.clientWidth) bad.push(`${el.className} scrolls sideways`);
      const title = document.querySelector('.stage__title');
      // 2px of height: the line is lower than the font, whose room past it Firefox counts though no letter is there.
      if (title !== null && (title.scrollWidth > title.clientWidth || title.scrollHeight > title.clientHeight + 2)) bad.push('the scene title is cut');
      const head = document.querySelector('.stage__head')!.getBoundingClientRect().height;
      if (Math.round(head) !== 50) bad.push(`the scene head is ${head}px`);
      return bad;
    });
    expect(found, lesson.slug).toEqual([]);
  }
});

/** Checks 9 and 10, with the live region's words. */
test('Practice’s feedback takes no room before a pick, and its marks are 11.2px', async ({ page }) => {
  await page.setViewportSize(S1440);
  await openAt(page, 'osi-model', 'practice');
  const feedback = page.locator('.practice__feedback').first();
  expect((await feedback.boundingBox())?.height).toBe(0);
  await page.locator('.practice__question').first().locator('.practice__option').first().click();
  const marks = feedback.locator('sup.explain__marks a');
  await expect(marks).toHaveText(['1', '3', '4']);
  // Firefox keeps a size in sixtieths of a pixel: 11.2px is read back as 11.2031px.
  expect(parseFloat(await marks.first().evaluate((a) => getComputedStyle(a.parentElement!).fontSize))).toBeCloseTo(11.2, 1);
  expect(await feedback.getAttribute('aria-live')).toBeNull();
  expect(await feedback.locator('.practice__say').getAttribute('aria-live')).toBe('polite');
});

/** Check 11. */
test('on a phone the page is one screen, and Practice shows its marks', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await openAt(page, 'osi-model', 'practice');
  expect(await pageOverflow(page)).toEqual({ down: 0, sideways: 0 });
  await page.locator('.practice__question').first().locator('.practice__option').first().click();
  await expect(page.locator('.practice__feedback').first().locator('sup.explain__marks a')).toHaveText(['1', '3', '4']);
  expect(await pageOverflow(page)).toEqual({ down: 0, sideways: 0 });
});

/** Check 12. */
// The guide starts under the header and the folded log is 45px: the words have 670px at 1440×900, and at 1280×720 (the bar is one line) 490.
for (const [size, explainHeight] of [[S1440, 670], [S1280, 490]] as const) {
  test(`the log starts folded in Learn and Practice at ${size.width}×${size.height}`, async ({ page }) => {
    await page.setViewportSize(size);
    for (const place of ['learn', 'practice'] as const) {
      await openAt(page, 'osi-model', place);
      await expect(page.locator('.log__scroll')).toBeHidden();
      await expect(page.locator('.log__legend')).toBeHidden();
      expect((await box(page, '.console__log')).height).toBe(45);
      expect(await page.locator('.console__explain').evaluate((el) => el.clientHeight)).toBe(explainHeight);
    }
  });
}

/** Checks 13 and 14. */
// The open log is the log's own height (165px at 900 tall; at 720 the one-line bar's 155px).
for (const [size, logHeight] of [[S1440, 165], [S1280, 155]] as const) {
  test(`"Show log" opens the log to ${logHeight}px at ${size.height} tall, and it stays open across places`, async ({ page }) => {
    await page.setViewportSize(size);
    await openAt(page, 'dhcp', 'learn');
    const button = page.getByRole('button', { name: /^(Show|Hide) log$/ });
    await expect(button).toHaveText('Show log');
    await expect(button).toHaveAttribute('aria-expanded', 'false');
    await button.click();
    await expect(button).toHaveText('Hide log');
    await expect(button).toHaveAttribute('aria-expanded', 'true');
    await expect(page.locator('.console')).toHaveAttribute('data-log', 'open');
    expect((await box(page, '.console__log')).height).toBe(logHeight);
    expect(await page.evaluate(() => document.activeElement?.classList.contains('log__fold'))).toBe(true);
    // The newest row is in view: the box is scrolled to its end.
    expect(await page.locator('.log__scroll').evaluate((el) => el.scrollHeight - el.clientHeight - el.scrollTop)).toBeLessThanOrEqual(1);

    // Practice, then a Watch step and back to Learn: still open.
    await nextButton(page).click();
    await expect(kicker(page)).toHaveText(/Practice$/);
    await expect(page.locator('.console')).toHaveAttribute('data-log', 'open');
    await page.getByRole('button', { name: 'Previous step', exact: true }).click();
    await page.getByRole('button', { name: 'Previous step', exact: true }).click();
    await expect(kicker(page)).toContainText('Step');
    await nextButton(page).click();
    await expect(kicker(page)).toHaveText(/Learn$/);
    await expect(page.locator('.console')).toHaveAttribute('data-log', 'open');

    await button.click();
    await expect(button).toHaveText('Show log');
    expect((await box(page, '.console__log')).height).toBe(45);
  });
}

/** Check 15. */
test('the fold button is not shown at the Overview, on a Watch step or on a phone, and is shown in Learn and Practice at 1024 wide', async ({ page }) => {
  await page.setViewportSize(S1440);
  await open(page, pathOf('dhcp'));
  await expect(page.locator('.log__fold')).toBeHidden();
  await nextButton(page).click();
  await expect(kicker(page)).toContainText('Step 1');
  await expect(page.locator('.log__fold')).toBeHidden();
  expect((await box(page, '.console__log')).height).toBeGreaterThan(150);
  // A tablet on its side: the button is there in Learn and Practice, and not at the Overview or on a Watch step.
  await page.setViewportSize({ width: 1024, height: 768 });
  await open(page, pathOf('dhcp'));
  await expect(page.locator('.log__fold')).toBeHidden();
  expect((await box(page, '.console__explain')).width).toBe(346);
  await nextButton(page).click();
  await expect(kicker(page)).toContainText('Step 1');
  await expect(page.locator('.log__fold')).toBeHidden();
  expect((await box(page, '.console__log')).height).toBe(155);
  for (const place of ['learn', 'practice'] as const) {
    await openAt(page, 'dhcp', place);
    await expect(page.locator('.log__fold')).toBeVisible();
  }
  await page.setViewportSize({ width: 375, height: 812 });
  await openAt(page, 'dhcp', 'learn');
  await expect(page.locator('.log__fold')).toBeHidden();
});

/** B5, as D19 changes it (B23): Learn and Practice on a tablet on its side get the desktop's reading layout: no tabs, the bar across the page, the guide 380, 504 or 560px, the log folded to 55px. */
for (const [size, words] of [[{ width: 900, height: 700 }, 380], [{ width: 1024, height: 768 }, 504], [{ width: 1099, height: 800 }, 560]] as const) {
  test(`at ${size.width}×${size.height} Learn and Practice have a ${words}px guide, no tabs and the log folded`, async ({ page }) => {
    await page.setViewportSize(size);
    for (const place of ['learn', 'practice'] as const) {
      await openAt(page, 'dhcp', place);
      const label = `${place} at ${size.width}`;
      expect((await box(page, '.console__guide')).width, `${label}: guide`).toBe(words);
      expect((await box(page, '.console__explain')).width, `${label}: words`).toBe(words - 2);
      expect((await box(page, '.console__stage')).width, `${label}: scene`).toBeGreaterThanOrEqual(484);
      expect(await page.locator('.console__tabs').evaluate((el) => getComputedStyle(el).display), `${label}: no tabs`).toBe('none');
      expect((await box(page, '.console__top')).width, `${label}: the bar is across the page`).toBe(size.width - 24);
      expect(await page.locator('.log__scroll').first().evaluate((el) => getComputedStyle(el).display), `${label}: rows folded`).toBe('none');
      expect((await box(page, '.console__log')).height, `${label}: log`).toBe(55);
      expect(await page.locator('.log__head').first().evaluate((el) => [getComputedStyle(el).paddingTop, getComputedStyle(el).paddingBottom]), `${label}: head padding`).toEqual(['4px', '4px']);
      expect(await pageOverflow(page), label).toEqual({ down: 0, sideways: 0 });
    }
    // No lesson table or rule list scrolls sideways: DHCP has a table (.tpanel), Firewalls a rule list (.rpanel).
    for (const [slug, selector] of [['dhcp', '.tpanel'], ['firewalls', '.rpanel']] as const) {
      for (const place of ['learn', 'practice'] as const) {
        await openAt(page, slug, place);
        const found = await page.evaluate(() => {
          const panels = [...document.querySelectorAll('.tpanel, .rpanel')].filter((el) => getComputedStyle(el).display !== 'none');
          return { panels: panels.length, scrolling: panels.filter((el) => el.scrollWidth > el.clientWidth + 1).map((el) => el.className) };
        });
        expect(await page.locator(selector).count(), `${slug} has ${selector}`).toBeGreaterThan(0);
        expect(found.scrolling, `${slug} ${place} at ${size.width}: sideways scroll`).toEqual([]);
      }
    }
    // The guide runs from the bar's foot to the folded log.
    const guide = await box(page, '.console__guide');
    expect([guide.x, guide.width]).toEqual([size.width - 12 - words, words]);
    const log = await box(page, '.console__log');
    expect(log.y - (guide.y + guide.height)).toBe(12);

    const button = page.getByRole('button', { name: /^(Show|Hide) log$/ });
    await expect(button).toHaveText('Show log');
    await button.click();
    await expect(button).toHaveText('Hide log');
    await expect(button).toHaveAttribute('aria-expanded', 'true');
    expect((await box(page, '.console__log')).height).toBe(Math.round(Math.min(207, Math.max(155, size.height * 0.26 - 45))));
    expect(await pageOverflow(page)).toEqual({ down: 0, sideways: 0 });
    await button.click();
    await expect(button).toHaveText('Show log');
    expect((await box(page, '.console__log')).height).toBe(55);
  });
}

/** Check 15, the phone layout grown (upright, or under 900px wide): no fold button, and the words are not widened. */
for (const size of [{ width: 768, height: 1024 }, { width: 899, height: 1200 }]) {
  test(`at ${size.width}×${size.height} Learn has no "Show log" button and the words keep the phone layout's width`, async ({ page }) => {
    await page.setViewportSize(size);
    await openAt(page, 'dhcp', 'learn');
    const words = await box(page, '.console__explain');
    expect(words.width, 'the words span the window, as the grown phone layout has them').toBe(size.width);
    expect(await page.locator('.console__explain').evaluate((el) => getComputedStyle(el).paddingInlineStart)).toBe(`${Math.max(22, (size.width - 520) / 2)}px`);
    // The log is a tab here: with it shown, there is no fold button and its rows are not folded away.
    await page.getByRole('group', { name: 'Show', exact: true }).getByRole('button', { name: 'Log', exact: true }).click();
    await expect(page.locator('.log__scroll')).toBeVisible();
    await expect(page.locator('.log__fold')).toBeHidden();
  });
}

/** Check 16, as E22 changes it: the foot widens to the left with the guide, so the forward button's right edge holds, not its left. */
test('the controls keep their right edge between a Watch step and Learn (the forward button ends at 1411 at 1440; its left is 1056, then 885)', async ({ page }) => {
  await page.setViewportSize(S1440);
  await open(page, pathOf('osi-model'));
  await nextButton(page).click();
  await expect(kicker(page)).toContainText('Step 1');
  const watch = await box(page, '.console__controls .cbtn--go');
  await openAt(page, 'osi-model', 'learn');
  const learn = await box(page, '.console__controls .cbtn--go');
  expect(learn.x + learn.width).toBe(watch.x + watch.width);
  expect(learn.x + learn.width).toBe(1411);
  expect(watch.x).toBe(1056);
  expect(learn.x).toBe(885);
});

/**
 * F31: nothing in a lesson's words runs off a phone's screen sideways. Every Overview, Watch step and Learn of every
 * lesson, with Go deeper opened: the page itself, the words' box, and anything in it that reaches past its edge or would scroll.
 */
for (const { path } of LESSONS) {
  test(`F31: no words of ${path} run off sideways at 375 and 320 wide, Go deeper open`, async ({ page }) => {
    test.slow();
    const found: string[] = [];
    for (const width of [375, 320]) {
      await page.setViewportSize({ width, height: 812 });
      await open(page, path);
      const steps = await stepCount(page);
      // The Overview, the steps and Learn: Practice is not part of this check.
      for (let at = 0; at <= steps + 1; at += 1) {
        if (at > 0) await moveBy(page, () => nextButton(page).click());
        await page.locator('.console__guide details:not([open]) > summary').evaluateAll((all) => all.forEach((s) => (s as HTMLElement).click()));
        await settledFrame(page);
        expect((await pageOverflow(page)).sideways, `${width}, place ${at}: the page`).toBe(0);
        found.push(
          ...(await page.locator('.console__explain').evaluate(
            (words, place) => {
              // The window's edge, or the words' own where their box is narrower.
              const edge = Math.min(words.getBoundingClientRect().right, innerWidth);
              const bad: string[] = [];
              for (const el of [words, ...words.querySelectorAll('*')]) {
                if (el.closest('.sr-only, svg') || el.getClientRects().length === 0) continue;
                const cs = getComputedStyle(el);
                const scrolls = cs.overflowX !== 'visible' && el.scrollWidth > el.clientWidth + 1;
                if (scrolls || el.getBoundingClientRect().right > edge + 0.5) bad.push(`${place}: ${el.tagName}.${el.getAttribute('class') ?? ''} "${el.textContent!.trim().slice(0, 40)}"`);
              }
              return bad;
            },
            `${width}, place ${at}`,
          )),
        );
      }
    }
    expect(found).toEqual([]);
  });
}

/**
 * F31's other half: a quick fact's value keeps its words whole. The label wraps first; where a word still does not fit
 * beside it, the value stands under it; a word breaks only where it is wider than the whole list.
 */
for (const { path } of LESSONS) {
  test(`F31: no word of a quick fact on ${path} is cut while it could stand whole, Go deeper open`, async ({ page }) => {
    test.slow();
    const found: string[] = [];
    await open(page, path);
    const steps = await stepCount(page);
    for (let at = 0; at <= steps + 1; at += 1) {
      await page.setViewportSize({ width: 1440, height: 900 });
      if (at > 0) await moveBy(page, () => nextButton(page).click());
      for (const [width, height] of [[1440, 900], [1024, 768], [375, 812], [320, 640]] as const) {
        await page.setViewportSize({ width, height });
        await page.locator('.console__guide details:not([open]) > summary').evaluateAll((all) => all.forEach((s) => (s as HTMLElement).click()));
        await settledFrame(page);
        found.push(
          ...(await page.locator('.console__explain').evaluate(
            (words, place) => {
              const bad: string[] = [];
              for (const dl of words.querySelectorAll<HTMLElement>('.explain__facts')) {
                if (dl.getClientRects().length === 0 || dl.clientWidth === 0) continue;
                for (const dd of dl.querySelectorAll('dd')) {
                  const walk = document.createTreeWalker(dd, NodeFilter.SHOW_TEXT);
                  let node: Node | null;
                  while ((node = walk.nextNode())) {
                    if (node.parentElement!.closest('.sr-only, sup')) continue;
                    // A line may break at a space, a zero-width one or a dash; anywhere else is a cut.
                    for (const match of node.textContent!.matchAll(/[^\s\u200b\u2013-]{2,}/g)) {
                      const range = document.createRange();
                      const lines = new Set<number>();
                      let long = 0;
                      for (let i = match.index; i < match.index + match[0].length; i += 1) {
                        range.setStart(node, i);
                        range.setEnd(node, i + 1);
                        const r = range.getClientRects()[0];
                        if (!r || !r.width) continue;
                        lines.add(Math.round(r.top));
                        long += r.width;
                      }
                      if (lines.size > 1 && long <= dl.clientWidth) bad.push(`${place}: cut "${match[0]}"`);
                    }
                  }
                }
                // Under its label only where side by side does not fit.
                if (dl.hasAttribute('data-stacked')) {
                  dl.removeAttribute('data-stacked');
                  if (dl.scrollWidth <= dl.clientWidth) bad.push(`${place}: stacked with room to spare`);
                  dl.setAttribute('data-stacked', '');
                }
              }
              return bad;
            },
            `${width}, place ${at}`,
          )),
        );
      }
    }
    expect(found).toEqual([]);
  });
}

// F31, the phone's source numbers: a run that wraps still gives each number a box a finger can find.
for (const { path } of LESSONS.filter(({ path }) => path === '/networking/tcp-udp')) {
  test(`F31: each number of a long run on ${path} is 18px tall, whole and clear of the others at 375 and 320, Go deeper open`, async ({ page }) => {
    test.slow();
    const found: string[] = [];
    let measured = 0;
    for (const width of [375, 320]) {
      await page.setViewportSize({ width, height: 812 });
      await open(page, path);
      const steps = await stepCount(page);
      for (let at = 0; at <= steps + 1; at += 1) {
        if (at > 0) await moveBy(page, () => nextButton(page).click());
        await page.locator('.console__guide details:not([open]) > summary').evaluateAll((all) => all.forEach((s) => (s as HTMLElement).click()));
        await settledFrame(page);
        const read = await page.locator('.console__explain').evaluate(
          (words, place) => {
            const links = [...words.querySelectorAll('.explain__marks--long a')].filter((a) => a.getClientRects().length > 0);
            const bad: string[] = [];
            const boxes = links.map((a) => a.getBoundingClientRect());
            links.forEach((a, i) => {
              const b = boxes[i]!;
              const name = `${place}: ${a.textContent}`;
              if (b.height < 18) bad.push(`${name} is ${b.height.toFixed(1)}px tall`);
              // A number cut in two has its characters on two lines.
              const range = document.createRange();
              range.selectNodeContents(a);
              if (new Set([...range.getClientRects()].map((r) => Math.round(r.top))).size > 1) bad.push(`${name} is cut in two`);
              for (let j = 0; j < i; j += 1) {
                const o = boxes[j]!;
                if (Math.min(b.right, o.right) - Math.max(b.left, o.left) > 0.5 && Math.min(b.bottom, o.bottom) - Math.max(b.top, o.top) > 0.5) bad.push(`${name} overlaps ${links[j]!.textContent}`);
              }
            });
            return { bad, count: links.length };
          },
          `${width}, place ${at}`,
        );
        found.push(...read.bad);
        measured += read.count;
      }
    }
    expect(measured).toBeGreaterThan(0);
    expect(found).toEqual([]);
  });
}
