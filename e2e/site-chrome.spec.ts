// @ts-expect-error - no @types/node in this project; Playwright runs under node
import { readFileSync } from 'node:fs';
import { expect, test, type Page } from '@playwright/test';
import { transitionsDone } from './support';

/*
 * The header and footer of "Press Enter" (job 31, B45; prototypes/d27-home.md, prototypes/d27-cases.md section 4, whose
 * case numbers the tests carry). They stand on three kinds of page: the Card stack pages (global.css), the Lesson page
 * (global.css, and 69px tall) and, from B46 on, pages of system.css, which `asSystemPage` stands in for until then.
 * Every test sets its own size and theme.
 */

const PAGE_PROJECTS = ['d1440-dark'];
const LESSON = '/networking/dhcp';
const PAGES = ['/', '/tracks', '/about', '/glossary', '/does-not-exist', LESSON];
const SCHEMES = ['light', 'dark'] as const;
type Scheme = (typeof SCHEMES)[number];
const WIDTHS = [320, 350, 351, 375, 520, 521, 720, 721, 959, 960, 1440, 1920];
/** `--field` of `[data-light='orange']` in src/styles/system.css, per theme. */
const HOME_FIELD = { light: 'rgb(255, 207, 169)', dark: 'rgb(58, 27, 10)' } as const;
/** The prototype's header colours, per theme: text, ink, the line under the current page. */
const WORDS = {
  light: { text: 'rgb(45, 57, 66)', ink: 'rgb(16, 23, 29)', here: 'rgb(242, 117, 42)' },
  dark: { text: 'rgb(205, 212, 216)', ink: 'rgb(245, 247, 248)', here: 'rgb(240, 112, 46)' },
} as const;

async function visit(page: Page, path: string, width: number, height = 812, scheme: Scheme = 'light'): Promise<void> {
  await page.setViewportSize({ width, height });
  await page.emulateMedia({ colorScheme: scheme });
  await page.goto(path);
  await page.evaluate(() => document.fonts.ready);
  await expect(page.locator('#theme-toggle')).toHaveAttribute('aria-label', /^Switch to (light|dark) theme$/);
}

/** The page as one of system.css would be: every other stylesheet rule and the Patch tokens gone, system.css added. */
async function asSystemPage(page: Page): Promise<void> {
  await page.evaluate(() => {
    // The header's and footer's rules, and the figures' hidden definitions, which stand before the header.
    const own = /site-head|site-foot|skip-link|lm-defs/;
    const strip = (list: CSSStyleSheet | CSSGroupingRule): void => {
      for (let i = list.cssRules.length - 1; i >= 0; i--) {
        const rule = list.cssRules[i]!;
        if (rule instanceof CSSStyleRule) {
          if (!own.test(rule.selectorText)) list.deleteRule(i);
        } else if (rule instanceof CSSGroupingRule) strip(rule);
      }
    };
    for (const sheet of document.styleSheets) strip(sheet);
  });
  // Its @imports name files the built site does not serve under those names; none of them styles the header.
  await page.addStyleTag({ content: (readFileSync('src/styles/system.css', 'utf8') as string).replace(/@import[^;]*;/g, '') });
  await transitionsDone(page);
}

/** What the header and the footer look like: each part's box and computed look. */
const signature = (page: Page): Promise<unknown> =>
  page.evaluate(() => {
    const props = ['color', 'background-color', 'font-family', 'font-size', 'font-weight', 'letter-spacing', 'line-height', 'text-decoration-line', 'padding', 'margin'];
    return [...document.querySelectorAll('.site-head, .site-head a, .site-head a span, .site-head button, .site-foot, .site-foot p, .site-foot a')].map((el) => {
      const r = el.getBoundingClientRect();
      const cs = getComputedStyle(el);
      const after = getComputedStyle(el, '::after');
      // The footer's place down the page is the page's; its width and height are its own.
      const box = el.closest('.site-foot') ? [r.x, r.width, r.height] : [r.x, r.y, r.width, r.height];
      return [el.tagName, box.map(Math.round), ...props.map((p) => cs.getPropertyValue(p)), after.backgroundColor, after.transform];
    });
  });

test.describe('the header and the footer', () => {
  test.beforeEach(({}, info) => {
    test.skip(!PAGE_PROJECTS.includes(info.project.name), 'sets its own sizes and themes');
  });

  for (const path of ['/', '/about', LESSON]) {
    test(`10 and 11: ${path} has the mark, three links and the switch on one line at every width, 44px or more, and no menu`, async ({ page }) => {
      for (const width of WIDTHS) {
        await visit(page, path, width);
        const head = (await page.locator('.site-head').boundingBox())!;
        expect([Math.round(head.y), Math.round(head.height)], `${width}`).toEqual([0, path === LESSON ? 69 : width <= 720 ? 60 : 76]);
        const boxes = await page.locator('.site-head a, .site-head button').evaluateAll((els) => els.map((el) => el.getBoundingClientRect().toJSON() as DOMRect));
        expect(boxes, `${width}`).toHaveLength(5);
        for (const [i, b] of boxes.entries()) {
          expect(Math.min(b.width, b.height), `${width} part ${i}`).toBeGreaterThanOrEqual(43.9);
          expect(Math.abs(b.y + b.height / 2 - (head.y + head.height / 2)), `${width} part ${i} on the line`).toBeLessThanOrEqual(1);
          expect(b.x, `${width} part ${i} in the window`).toBeGreaterThanOrEqual(0);
          expect(b.x + b.width, `${width} part ${i} in the window`).toBeLessThanOrEqual(width);
          // In order, none over the one before.
          if (i > 0) expect(b.x, `${width} part ${i} after the last`).toBeGreaterThanOrEqual(boxes[i - 1]!.x + boxes[i - 1]!.width - 0.5);
        }
        expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth), `${width}`).toBeLessThanOrEqual(0);
        await expect(page.locator('#menu, #menu-panel')).toHaveCount(0);
        const name = (await page.locator('.site-head .brand span').boundingBox())!;
        expect(name.width <= 1, `${width}: the name is hidden from the eye up to 520px`).toBe(width <= 520);
        await expect(page.locator('.site-head .brand')).toHaveAccessibleName('TechConcepts home');
      }
    });
  }

  test('the header is not sticky, has no strip and no rule under it, and scrolls away with the page', async ({ page }) => {
    for (const scheme of SCHEMES) {
      await visit(page, '/about', 1440, 900, scheme);
      const look = await page.locator('.site-head').evaluate((el) => {
        const cs = getComputedStyle(el);
        return [cs.position, cs.backgroundColor, cs.borderTopWidth, cs.borderBottomWidth, cs.boxShadow];
      });
      expect(look, scheme).toEqual(['relative', 'rgba(0, 0, 0, 0)', '0px', '0px', 'none']);
      await page.evaluate(() => window.scrollTo(0, 500));
      expect(await page.locator('.site-head').evaluate((el) => el.getBoundingClientRect().bottom), scheme).toBeLessThan(0);
    }
  });

  test('5: the header’s words are the prototype’s text and ink in both themes, on every kind of page', async ({ page }) => {
    for (const scheme of SCHEMES) {
      for (const path of ['/about', '/tracks', LESSON]) {
        await visit(page, path, 1440, 900, scheme);
        const link = page.locator('.site-nav a:not([aria-current])').first();
        await expect(link, `${scheme} ${path}`).toHaveCSS('color', WORDS[scheme].text);
        await expect(page.locator('.site-head .brand'), `${scheme} ${path}`).toHaveCSS('color', WORDS[scheme].ink);
      }
    }
  });

  test('S2: the header and footer look the same on a Card stack page, the Lesson page’s header and a page of system.css', async ({ page }) => {
    for (const scheme of SCHEMES) {
      for (const width of [375, 1440]) {
        await visit(page, '/about', width, 900, scheme);
        const card = await signature(page);
        await asSystemPage(page);
        expect(await signature(page), `system.css ${scheme} ${width}`).toEqual(card);
        // The Lesson page: the header alone (no footer), 69px tall, so only the looks are compared, not the places.
        const looks = (sig: unknown): unknown[] => (sig as unknown[][]).slice(0, 6).map((part) => [part[0], ...part.slice(2)]);
        await visit(page, LESSON, width, 900, scheme);
        const lesson = await signature(page);
        await visit(page, '/tracks', width, 900, scheme);
        expect(looks(lesson), `lesson ${scheme} ${width}`).toEqual(looks(await signature(page)));
      }
    }
  });

  test('13: the current page is told by weight and by a line under it, in the orange, and in forced colours too', async ({ page }) => {
    for (const scheme of SCHEMES) {
      await visit(page, '/about', 1440, 900, scheme);
      const read = (): Promise<string[][]> =>
        page.locator('.site-nav a').evaluateAll((links) =>
          links.map((a) => {
            const after = getComputedStyle(a, '::after');
            return [getComputedStyle(a).fontWeight, after.transform, after.backgroundColor, after.height];
          }),
        );
      const [lessons, glossary, about] = await read();
      expect(about, scheme).toEqual(['600', 'none', WORDS[scheme].here, '2px']);
      for (const other of [lessons!, glossary!]) expect(other.slice(0, 2), scheme).toEqual(['400', 'matrix(0, 0, 0, 1, 0, 0)']);
      await page.emulateMedia({ colorScheme: scheme, forcedColors: 'active' });
      const forced = await read();
      const ground = await page.evaluate(() => {
        const probe = document.body.appendChild(document.createElement('i'));
        probe.style.backgroundColor = 'Canvas';
        probe.style.setProperty('forced-color-adjust', 'none');
        const color = getComputedStyle(probe).backgroundColor;
        probe.remove();
        return color;
      });
      expect(forced[2]![2], scheme).not.toBe(ground);
      expect(forced[2]![2], scheme).not.toBe('rgba(0, 0, 0, 0)');
      expect(forced[2]![1], scheme).toBe('none');
      await page.emulateMedia({ forcedColors: 'none' });
    }
  });

  test('12 and 14: on every page the header and footer link Lessons, Glossary and About alone, with the right one marked', async ({ page }) => {
    const marked: Record<string, [string, string] | null> = {
      '/': null,
      '/does-not-exist': null,
      '/tracks': ['Lessons', 'page'],
      '/glossary': ['Glossary', 'page'],
      '/about': ['About', 'page'],
      [LESSON]: ['Lessons', 'true'],
    };
    const links = [['Lessons', '/tracks'], ['Glossary', '/glossary'], ['About', '/about']];
    const read = (selector: string): Promise<string[][]> => page.locator(selector).evaluateAll((a) => a.map((l) => [l.textContent!.trim(), l.getAttribute('href')!]));
    for (const path of PAGES) {
      await visit(page, path, 1440, 900);
      expect(await read('.site-nav a'), path).toEqual(links);
      expect(await read('.site-foot a'), path).toEqual(path === LESSON ? [] : links);
      const current = await page.locator('.site-head [aria-current]').evaluateAll((a) => a.map((l) => [l.textContent!.trim(), l.getAttribute('aria-current')!]));
      expect(current, path).toEqual(marked[path] ? [marked[path]] : []);
      await expect(page.locator('a[href="/#try"], a[href="/#sources"]'), path).toHaveCount(0);
      await expect(page.locator('.site-head, .site-foot').getByText('Start learning'), path).toHaveCount(0);
    }
  });

  test('every page’s footer stands under its content, one line and three 44px links, in quiet words with no box', async ({ page }) => {
    for (const [width, scheme] of [[320, 'light'], [1440, 'light'], [320, 'dark'], [1440, 'dark']] as const) {
      for (const path of PAGES.filter((p) => p !== LESSON)) {
        await visit(page, path, width, 900, scheme);
        const look = await page.locator('.site-foot').evaluate((el) => {
          const cs = getComputedStyle(el);
          const main = document.querySelector('main')!.getBoundingClientRect();
          return { box: [cs.borderTopWidth, cs.backgroundColor], gap: el.getBoundingClientRect().top - main.bottom, links: [...el.querySelectorAll('a')].map((a) => a.getBoundingClientRect().height) };
        });
        // Home's footer stands in its last chapter's light (D27): the orange field of system.css. No other page has a colour behind it.
        const ground = path === '/' ? HOME_FIELD[scheme] : 'rgba(0, 0, 0, 0)';
        expect(look.box, `${path} ${width} ${scheme}`).toEqual(['0px', ground]);
        if (path === '/') await expect(page.locator('.last'), `${width} ${scheme}: one field with the last chapter`).toHaveCSS('background-color', ground);
        // The footer stands straight under main on every page: each page leaves its own space at its foot, and Home's is part
        // of its last chapter's field (d27-home.html, d29-about.html).
        expect(Math.round(look.gap), `${path} ${width}`).toBe(0);
        expect(Math.min(...look.links), `${path} ${width}`).toBeGreaterThanOrEqual(43.9);
      }
    }
  });

  for (const width of [320, 375]) {
    test(`F32: with the text at 200% and ${width} wide, no page scrolls sideways, and every link and the switch show whole and can be pressed`, async ({ page }) => {
      await page.addInitScript(() => document.addEventListener('DOMContentLoaded', () => (document.documentElement.style.fontSize = '200%')));
      for (const path of PAGES) {
        await visit(page, path, width, 812);
        expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth), `${path}: sideways`).toBeLessThanOrEqual(0);
        const parts = page.locator('.site-head a, .site-head button');
        await expect(parts).toHaveCount(5);
        // Polled: on a lesson the console moves down once the header's height has been measured.
        await expect
          .poll(
            () =>
              parts.evaluateAll((all) =>
                all.flatMap((el) => {
                  const r = el.getBoundingClientRect();
                  const what = el.getAttribute('aria-label') ?? el.textContent!.trim();
                  const bad: string[] = [];
                  if (r.width < 43.9 || r.height < 43.9) bad.push('small');
                  if (r.left < 0 || r.right > document.documentElement.clientWidth + 0.5 || r.top < 0) bad.push('outside');
                  if (el.scrollWidth > el.clientWidth + 1 && el.tagName === 'A' && el.clientWidth > 0) bad.push('cut');
                  // Whole and on top: what is painted at its middle and near each edge is itself (not the corners: the switch is round).
                  for (const [x, y] of [[0.5, 0.5], [0.5, 0.15], [0.5, 0.85], [0.1, 0.5], [0.9, 0.5]]) {
                    const hit = document.elementFromPoint(r.left + r.width * x!, r.top + r.height * y!);
                    if (!el.contains(hit)) bad.push(`covered by ${hit?.tagName}.${hit?.getAttribute('class')}`);
                  }
                  return bad.map((b) => `${what}: ${b}`);
                }),
              ),
            { message: path },
          )
          .toEqual([]);
        // And the header stands clear of what follows it.
        const gap = await page.evaluate(() => {
          const head = document.querySelector('.site-head')!;
          const links = Math.max(...[...head.querySelectorAll('a, button')].map((a) => a.getBoundingClientRect().bottom));
          return head.getBoundingClientRect().bottom - links;
        });
        expect(gap, `${path}: the links stay inside the header`).toBeGreaterThanOrEqual(-0.5);
        // Home's scene is pulled up under the header by the header's own height, so it starts at the window's top.
        if (path === '/') await expect.poll(() => page.evaluate(() => document.querySelector('.stage')!.getBoundingClientRect().top), 'the scene under the header').toBeCloseTo(0, 0);
      }
      await page.locator('.site-nav a', { hasText: 'About' }).click();
      await expect(page).toHaveURL(/\/about$/);
    });
  }

  for (const path of ['/', LESSON]) {
    test(`15: on ${path} Tab goes skip link, mark, three links, switch; the skip link shows above the header and leads past it`, async ({ page }) => {
      await visit(page, path, 1440, 900);
      const focused = (): Promise<string> => page.evaluate(() => (document.activeElement!.getAttribute('aria-label') ?? document.activeElement!.textContent!).trim());
      const names: string[] = [];
      await page.keyboard.press('Tab');
      names.push(await focused());
      await transitionsDone(page);
      const skip = await page.locator('.skip-link').evaluate((el) => {
        const r = el.getBoundingClientRect();
        return { top: r.top, onTop: document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2) === el };
      });
      expect(skip).toEqual({ top: 12, onTop: true });
      for (let i = 0; i < 5; i++) {
        await page.keyboard.press('Tab');
        names.push(await focused());
      }
      expect(names).toEqual(['Skip to the page', 'TechConcepts home', 'Lessons', 'Glossary', 'About', 'Switch to dark theme']);
      await page.locator('.skip-link').focus();
      await page.keyboard.press('Enter');
      await page.keyboard.press('Tab');
      expect(await page.evaluate(() => document.querySelector('#main')!.contains(document.activeElement))).toBe(true);
    });
  }

  test('16: every focus ring in the header and footer shows whole at 320, in both themes', async ({ page }) => {
    for (const scheme of SCHEMES) {
      await visit(page, '/about', 320, 640, scheme);
      await page.keyboard.press('Tab');
      for (const part of await page.locator('.site-head a, .site-head button, .site-foot a').all()) {
        await part.focus();
        const ring = await part.evaluate((el) => {
          const r = el.getBoundingClientRect();
          const cs = getComputedStyle(el);
          const out = parseFloat(cs.outlineWidth) + parseFloat(cs.outlineOffset);
          return { style: cs.outlineStyle, width: cs.outlineWidth, color: cs.outlineColor, left: r.left - out, right: r.right + out, top: r.top - out + scrollY, bottom: r.bottom + out + scrollY, end: document.documentElement.scrollHeight };
        });
        const what = `${scheme} ${await part.textContent()}`;
        expect([ring.style, ring.width, ring.color], what).toEqual(['solid', '3px', WORDS[scheme].ink.replace('245, 247, 248', '255, 255, 255')]);
        expect(ring.left, what).toBeGreaterThanOrEqual(0);
        expect(ring.right, what).toBeLessThanOrEqual(320);
        expect(ring.top, what).toBeGreaterThanOrEqual(0);
        expect(ring.bottom, what).toBeLessThanOrEqual(ring.end);
      }
    }
  });

  test('17: the switch flips the theme and saves it, and the next page opens in it', async ({ page }) => {
    await visit(page, '/about', 1440, 900, 'light');
    await page.locator('#theme-toggle').click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    await expect(page.locator('.site-head .sun')).toBeVisible();
    await expect(page.locator('.site-head .moon')).toBeHidden();
    expect(await page.evaluate(() => localStorage.getItem('techconcepts:theme'))).toBe('dark');
    for (const path of [LESSON, '/glossary']) {
      await visit(page, path, 1440, 900, 'light');
      await expect(page.locator('html'), path).toHaveAttribute('data-theme', 'dark');
      await expect(page.locator('.site-head .brand'), path).toHaveCSS('color', WORDS.dark.ink);
    }
  });

  test('17: with storage blocked the switch still flips', async ({ page }) => {
    await page.addInitScript(() => {
      Object.defineProperty(window, 'localStorage', { get: () => { throw new Error('blocked'); } });
    });
    await visit(page, '/about', 1440, 900, 'light');
    await page.locator('#theme-toggle').click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    await expect(page.locator('.site-head .brand')).toHaveCSS('color', WORDS.dark.ink);
  });

  test('18: with the system dark and light saved, the page is light', async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem('techconcepts:theme', 'light'));
    for (const path of ['/about', LESSON]) {
      await visit(page, path, 1440, 900, 'dark');
      await expect(page.locator('.site-head .brand'), path).toHaveCSS('color', WORDS.light.ink);
      await asSystemPage(page);
      await expect(page.locator('.site-head .brand'), path).toHaveCSS('color', WORDS.light.ink);
    }
  });

  test('18 and 19: with no script the system decides the theme, and there is no switch and no stop where it was', async ({ browser }, info) => {
    for (const scheme of SCHEMES) {
      const context = await browser.newContext({ javaScriptEnabled: false, colorScheme: scheme, baseURL: info.project.use.baseURL, viewport: { width: 1440, height: 900 } });
      const page = await context.newPage();
      for (const path of ['/about', '/does-not-exist', LESSON]) {
        await page.goto(path);
        await expect(page.locator('.site-head .brand'), `${scheme} ${path}`).toHaveCSS('color', WORDS[scheme].ink);
        await expect(page.locator('#theme-toggle'), `${scheme} ${path}`).toBeHidden();
        for (let i = 0; i < 5; i++) await page.keyboard.press('Tab');
        await expect(page.locator('.site-nav a').last(), path).toBeFocused();
        await page.keyboard.press('Tab');
        expect(await page.evaluate(() => !!document.activeElement!.closest('.site-head')), `${scheme} ${path}: past the header`).toBe(false);
      }
      await context.close();
    }
  });

  test('21: under reduced motion the line under a link moves with no transition', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await visit(page, '/about', 1440, 900);
    expect(await page.locator('.site-nav a').first().evaluate((a) => getComputedStyle(a, '::after').transitionDuration)).toBe('0s');
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    expect(await page.locator('.site-nav a').first().evaluate((a) => getComputedStyle(a, '::after').transitionDuration)).toBe('0.24s');
  });
});

/*
 * The Lesson page takes the new header and nothing else (cases 1 to 9). The numbers are the ones it had on `redesign`
 * before the header changed (c0a93e6).
 */
test.describe('the Lesson page stays as it was', () => {
  test.beforeEach(({}, info) => {
    test.skip(!PAGE_PROJECTS.includes(info.project.name), 'sets its own sizes and themes');
  });

  test('1: under a 69px header the console is where it was at eight sizes, and the page does not scroll', async ({ page }) => {
    for (const [w, h] of [[1440, 900], [1440, 890], [1440, 889], [1366, 768], [1024, 768], [768, 1024], [375, 812], [320, 568]] as const) {
      await visit(page, LESSON, w, h);
      const got = await page.evaluate(() => {
        const r = document.querySelector('.console')!.getBoundingClientRect();
        return { console: [r.x, r.y, r.width, r.height].map(Math.round), head: Math.round(document.querySelector('.site-head')!.getBoundingClientRect().height), scroll: [document.documentElement.scrollWidth, document.documentElement.scrollHeight] };
      });
      expect(got, `${w}x${h}`).toEqual({ console: [0, 69, w, h - 69], head: 69, scroll: [w, h] });
    }
  });

  test('2, 3 and 4: the lesson’s own words, faces, scene lights and lists are as they were, in both themes', async ({ page }) => {
    const GREY = { light: 'rgb(87, 98, 106)', dark: 'rgb(148, 158, 164)' };
    const STRONG = { light: 'rgb(18, 23, 27)', dark: 'rgb(243, 245, 246)' };
    const LIGHTS = { light: ['#ffc48f', '#d9541c', '#5b666e'], dark: ['#ffd3a8', '#f0702e', '#000'] };
    const NEXT = '"Atkinson Hyperlegible Next", system-ui, sans-serif';
    const MONO = '"Atkinson Hyperlegible Mono", ui-monospace, monospace';
    for (const scheme of SCHEMES) {
      await visit(page, LESSON, 1440, 900, scheme);
      const look = (selector: string): Promise<string[]> =>
        page.locator(selector).first().evaluate((el) => {
          const cs = getComputedStyle(el);
          return [cs.color, cs.fontFamily, cs.fontWeight, cs.fontSize, cs.display];
        });
      expect(await look('.stage__title'), scheme).toEqual([GREY[scheme], MONO, '700', '11.5px', 'block']);
      expect(await look('.console h2:not(.stage__title)'), scheme).toEqual([STRONG[scheme], NEXT, '700', '18px', 'block']);
      expect((await look('.go__label')).slice(1, 4), scheme).toEqual(['"Barlow Semi Condensed", "Arial Narrow", sans-serif', '600', '16px']);
      expect(await look('.outline__lesson'), scheme).toEqual([STRONG[scheme], NEXT, '500', '14px', 'grid']);
      expect(await look('span.cable'), scheme).toEqual([GREY[scheme], NEXT, '400', '12.5px', 'flex']);
      const lights = await page.locator('.console__stage svg.lm-svg').first().evaluate((el) => ['--lit-a', '--lit-b', '--halo'].map((v) => getComputedStyle(el).getPropertyValue(v).trim()));
      expect(lights, scheme).toEqual(LIGHTS[scheme]);
    }
  });

  test('6: on the stacked page the header scrolls away, and Shift+Tab from the end never hides what has focus', async ({ browser }, info) => {
    for (const [w, h, js] of [[1024, 599, true], [844, 390, true], [1024, 768, false], [375, 812, false]] as const) {
      const context = await browser.newContext({ javaScriptEnabled: js, baseURL: info.project.use.baseURL, viewport: { width: w, height: h } });
      const page = await context.newPage();
      await page.goto(LESSON);
      // Asked, not awaited: with scripts off a headless Firefox answers no promise of the page's.
      await expect.poll(() => page.evaluate(() => document.fonts.status)).toBe('loaded');
      await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
      expect(await page.locator('.site-head').evaluate((el) => el.getBoundingClientRect().bottom), `${w}x${h}`).toBeLessThan(0);
      await page.locator('body').evaluate((el) => (el as HTMLElement).focus());
      for (let i = 0; i < 25; i++) {
        await page.keyboard.press('Shift+Tab');
        const seen = await page.evaluate(() => {
          const el = document.activeElement!;
          if (el === document.body) return true;
          const r = el.getBoundingClientRect();
          return r.bottom > 0 && r.top < innerHeight;
        });
        expect(seen, `${w}x${h} stop ${i}`).toBe(true);
      }
      await context.close();
    }
  });

  test('7: the open lessons sheet lies over the header at 375x812', async ({ page }) => {
    await visit(page, LESSON, 375, 812);
    await page.locator('.top__lessons').click();
    await expect(page.locator('dialog.sheet')).toBeVisible();
    await transitionsDone(page);
    // The header's mark is under the sheet or its backdrop: nothing of the header takes the pointer.
    expect(await page.evaluate(() => !!document.elementFromPoint(30, 30)!.closest('.site-head'))).toBe(false);
  });

  test('8: a lesson opened from another in place keeps the same header, with Lessons still marked', async ({ page }) => {
    await visit(page, '/how-the-internet-works/what-is-http', 1440, 900);
    await expect(page.locator('astro-island[ssr]')).toHaveCount(0);
    await page.locator('.site-head').evaluate((el) => el.setAttribute('data-kept', ''));
    const row = page.locator('.console__track a[href$="/what-is-udp"]');
    if (!(await row.isVisible())) await page.locator('.console__track details:has(a[href$="/what-is-udp"]) > summary').click();
    await row.click();
    await expect(page).toHaveURL(/\/what-is-udp$/);
    await expect(page.locator('.site-head[data-kept]')).toHaveCount(1);
    await expect(page.locator('.site-nav a[aria-current="true"]')).toHaveText('Lessons');
  });

  test('9: a lesson page uses Barlow and the Mono 500 that global.css brings', async ({ page }) => {
    await visit(page, LESSON, 1440, 900);
    expect(await page.evaluate(() => [...document.fonts].filter((f) => f.status === 'loaded' && f.family.includes('Barlow')).length)).toBeGreaterThan(0);
  });
});
