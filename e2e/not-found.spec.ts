import { expect, test, type Page } from '@playwright/test';
import { gzipSize } from '../scripts/check-budgets.mjs';
import { pageOverflow } from './support';

// The 404 page (job 31, B48c): prototypes/d29-pages.md "404", with the rulings and attack cases N1 to N16 of
// prototypes/d29-cases.md. Where Enter goes is also tried without a browser, in src/lib/not-found-page.test.ts.

/** Every test sets its own window size and colour scheme, so the desktop sizes would repeat each other. */
const PROJECTS = ['d1440-light', 'd1440-dark', 'reduced-motion'];
const TYPO = '/how-the-internet-works/what-is-htp';
const SAME = 'Same address. Change it, then press Enter.';
const SCHEMES = ['light', 'dark'] as const;
type Scheme = (typeof SCHEMES)[number];

test.beforeEach(({}, testInfo) => {
  test.skip(!PROJECTS.includes(testInfo.project.name), 'the page sets its own sizes and schemes');
});

const bar = (page: Page) => page.locator('#path');
const said = (page: Page) => page.locator('#again');

async function visit(page: Page, path: string, width = 1440, height = 900, colorScheme: Scheme = 'light'): Promise<void> {
  await page.setViewportSize({ width, height });
  await page.emulateMedia({ colorScheme });
  await page.goto(path);
  await page.evaluate(() => document.fonts.ready);
  await expect(bar(page)).not.toHaveValue('');
}

/** Types into the bar, presses Enter and returns the address the browser ends at. */
async function enter(page: Page, from: string, typed: string): Promise<URL> {
  await page.goto(from);
  await expect(bar(page)).not.toHaveValue('');
  await bar(page).fill(typed);
  await Promise.all([page.waitForEvent('framenavigated'), bar(page).press('Enter')]);
  await page.waitForLoadState();
  return new URL(page.url());
}

test('N1, H16: unknown addresses get this page with a 404, its title and description, and no canonical', async ({ page }) => {
  // /About is one too on the live site; `astro preview` on a disk that ignores case serves About for it.
  for (const path of ['/nope', '/a/b/c', '/glossary/nope', '/networking/nope', '/_astro/nope.js']) {
    const response = await page.goto(path);
    expect(response!.status(), path).toBe(404);
    await expect(page.locator('h1'), path).toHaveText('Nothing is at this address.');
    await expect(bar(page), path).toHaveValue(path);
  }
  await expect(page).toHaveTitle('Page not found · TechConcepts');
  await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', 'That page does not exist. Head back to the TechConcepts home page or the lessons.');
  expect(await page.locator('link[rel="canonical"], meta[name="robots"]').count()).toBe(0);
  expect(await page.locator('main').count()).toBe(1);
});

test('N2: whole at a deep address, with the new header, footer and stylesheet, and no failed request', async ({ page }) => {
  const errors: string[] = [];
  const failed: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('requestfailed', (r) => failed.push(r.url()));
  page.on('response', (r) => {
    if (r.status() >= 400 && new URL(r.url()).pathname !== '/a/b/c') failed.push(`${r.status()} ${r.url()}`);
  });
  await visit(page, '/a/b/c');
  expect(await page.evaluate(() => [...document.fonts].some((f) => f.family.replace(/"/g, '') === 'Atkinson Hyperlegible Next' && f.status === 'loaded'))).toBe(true);
  expect(await page.locator('.site-head nav a').evaluateAll((as) => as.map((a) => [a.textContent, a.getAttribute('href')]))).toEqual([['Lessons', '/tracks'], ['Glossary', '/glossary'], ['About', '/about']]);
  expect(await page.locator('.site-head [aria-current]').count()).toBe(0);
  await expect(page.locator('footer.site-foot')).toContainText('TechConcepts. Your progress is saved only in this browser.');
  // system.css's own: the sky behind the page.
  const look = await page.evaluate(() => {
    const root = getComputedStyle(document.documentElement);
    return { sky: root.getPropertyValue('--sky').trim(), body: getComputedStyle(document.body).backgroundColor };
  });
  expect(look).toEqual({ sky: '#d5e5f0', body: 'rgb(213, 229, 240)' });
  await expect(page.getByRole('img', { name: /Port 404 is empty and its light is off/ })).toBeVisible();
  for (const [name, path] of [['Go to Home', '/'], ['See the lessons', '/tracks'], ['Lesson 1, HTTP', '/how-the-internet-works/what-is-http']] as const) {
    await page.goto('/a/b/c');
    await Promise.all([page.waitForURL((u) => u.pathname === path), page.locator('main').getByRole('link', { name, exact: true }).click()]);
    await expect(page.locator('h1').first()).toBeAttached();
  }
  expect(errors).toEqual([]);
  expect(failed).toEqual([]);
});

test('N3: the typo fixed, then Enter, opens the lesson', async ({ page }) => {
  await visit(page, TYPO);
  await expect(bar(page)).toHaveValue(TYPO);
  const end = await enter(page, TYPO, '/how-the-internet-works/what-is-http');
  expect(end.pathname).toBe('/how-the-internet-works/what-is-http');
  await expect(page.locator('#path')).toHaveCount(0);
});

test('N4, H1: nothing typed leaves this site', async ({ page, baseURL }) => {
  test.setTimeout(90_000);
  const outside: string[] = [];
  const dialogs: string[] = [];
  await page.route((url) => url.hostname !== 'localhost', (route) => {
    outside.push(route.request().url());
    return route.fulfill({ contentType: 'text/html', body: 'elsewhere' });
  });
  page.on('dialog', (d) => {
    dialogs.push(d.message());
    void d.dismiss();
  });
  const cases = ['//evil.example/x', '///evil.example', '/\\evil.example', '\\\\evil.example', '/\t/evil.example/x', '/\t\\evil.example', '\t//evil.example', 'https://evil.example', 'javascript:alert(1)', '/..//evil.example', '@evil.example'];
  for (const typed of cases) {
    const end = await enter(page, '/nope', typed);
    expect(end.origin, JSON.stringify(typed)).toBe(new URL(baseURL!).origin);
  }
  expect(outside).toEqual([]);
  expect(dialogs).toEqual([]);
});

test('N5, H15: an encoded address is shown encoded, and stays here with a letter added', async ({ page, baseURL }) => {
  // `astro preview` answers 500 to an encoded slash (the live site does not), so there it is handed this page.
  await page.route((url) => url.pathname.startsWith('/%2F'), async (route) => route.fulfill({ status: 404, response: await route.fetch({ url: new URL('/nope', baseURL).href }) }));
  for (const path of ['/%09/evil.example', '/%2F%2Fevil.example']) {
    await visit(page, path);
    await expect(bar(page)).toHaveValue(path);
    const end = await enter(page, path, `${path}x`);
    expect(end.href).toBe(`${new URL(baseURL!).origin}${path}x`);
  }
});

test('N6: markup in the address makes no element, runs nothing, and is only the field’s value', async ({ page }) => {
  const dialogs: string[] = [];
  page.on('dialog', (d) => {
    dialogs.push(d.message());
    void d.dismiss();
  });
  for (const path of ['/%3Cimg%20src=x%20onerror=alert(1)%3E', '/"><script>window.pwned=1</script>']) {
    await visit(page, path);
    const read = await page.evaluate(() => ({
      value: (document.getElementById('path') as HTMLInputElement).value,
      pathname: location.pathname,
      images: document.querySelectorAll('img').length,
      pwned: 'pwned' in window,
      html: document.documentElement.outerHTML,
    }));
    expect(read.value).toBe(read.pathname);
    expect([read.images, read.pwned]).toEqual([0, false]);
    expect(read.html).not.toMatch(/onerror|pwned/);
  }
  expect(dialogs).toEqual([]);
});

test('N7: the nearest things to accept go where they say', async ({ page }) => {
  for (const [typed, to] of [['glossary', '/glossary'], [' /glossary ', '/glossary'], ['/glossary#arp', '/glossary#arp'], ['/about/', '/about/'], ['', '/']] as const) {
    const end = await enter(page, TYPO, typed);
    expect(`${end.pathname}${end.hash}`, JSON.stringify(typed)).toBe(to);
  }
});

test('N8, H14: an unchanged address says so, twice if pressed twice, and loads nothing', async ({ page, baseURL }) => {
  const same: Array<[string, string]> = [[TYPO, TYPO], [TYPO, `  ${TYPO} `], [TYPO, `${TYPO}#x`], ['/caf%C3%A9', '/café'], ['//evil.example/x', '//evil.example/x']];
  for (const [path, typed] of same) {
    // Written out in full: a path that begins // would be read as another site's address.
    await visit(page, `${new URL(baseURL!).origin}${path}`);
    await page.evaluate(() => {
      const w = window as unknown as { heard: string[] };
      w.heard = [];
      const status = document.getElementById('again')!;
      new MutationObserver(() => w.heard.push(status.textContent!)).observe(status, { childList: true });
    });
    let loads = 0;
    page.on('request', (r) => {
      if (r.isNavigationRequest()) loads++;
    });
    await bar(page).fill(typed);
    await bar(page).press('Enter');
    await expect(said(page), typed).toHaveText(SAME);
    await expect(bar(page)).toBeFocused();
    await bar(page).press('Enter');
    await expect.poll(() => page.evaluate(() => (window as unknown as { heard: string[] }).heard.filter((t) => t !== '').length), { message: typed }).toBe(2);
    expect(await page.evaluate(() => (window as unknown as { heard: string[] }).heard)).toContain('');
    expect(loads, typed).toBe(0);
    await bar(page).press('x');
    await expect(said(page)).toHaveText('');
    page.removeAllListeners('request');
  }
  const end = await enter(page, TYPO, `${TYPO}?x=1`);
  expect(end.search).toBe('?x=1');
});

test('N9: a path of 3,000 letters shows its end, adds no width or height, and Home and End work', async ({ page }) => {
  for (const [width, height] of [[375, 812], [1440, 900]] as const) {
    const tall = () => page.evaluate(() => document.documentElement.scrollHeight);
    await visit(page, '/short', width, height);
    const before = await tall();
    await expect(page.locator('.enter__bar')).not.toHaveClass(/is-long/);
    await visit(page, `/${'a'.repeat(2999)}z`, width, height);
    expect(await tall()).toBe(before);
    expect((await pageOverflow(page)).sideways).toBe(0);
    await expect(page.locator('.enter__bar')).toHaveClass(/is-long/);
    const where = () => bar(page).evaluate((el: HTMLInputElement) => ({ left: el.scrollLeft, max: el.scrollWidth - el.clientWidth }));
    let at = await where();
    expect(at.max - at.left).toBeLessThanOrEqual(1);
    expect(await bar(page).evaluate((el) => getComputedStyle(el).maskImage)).toContain('gradient');
    await bar(page).focus();
    expect(await bar(page).evaluate((el) => getComputedStyle(el).maskImage)).toBe('none');
    // A Mac's browser takes Home and End for the page; there the same moves are Command with an arrow.
    const mac = await page.evaluate(() => navigator.platform.startsWith('Mac'));
    await bar(page).press(mac ? 'Meta+ArrowRight' : 'End');
    await bar(page).press(mac ? 'Meta+ArrowLeft' : 'Home');
    await expect.poll(async () => (await where()).left).toBeLessThanOrEqual(1);
    await bar(page).press(mac ? 'Meta+ArrowRight' : 'End');
    await expect.poll(async () => ((at = await where()), at.max - at.left)).toBeLessThanOrEqual(1);
  }
});

test('N10: after Back, and after a page is shown again, the bar holds the address asked for', async ({ page }) => {
  await visit(page, TYPO);
  await bar(page).fill('/something-else');
  await page.getByRole('link', { name: 'Go to Home', exact: true }).click();
  await page.waitForURL((u) => u.pathname === '/');
  await page.goBack();
  await expect(bar(page)).toHaveValue(TYPO);
  // A page restored from the back and forward cache keeps what was typed until pageshow.
  await bar(page).fill('/something-else');
  await page.evaluate(() => window.dispatchEvent(new PageTransitionEvent('pageshow', { persisted: true })));
  await expect(bar(page)).toHaveValue(TYPO);
});

test('H15: what is typed while the page is still loading stays', async ({ page }) => {
  // The fonts are held back, so `load` and its pageshow come after the typing.
  let release = () => {};
  const held = new Promise<void>((resolve) => (release = resolve));
  await page.route('**/*.woff2', async (route) => {
    await held;
    await route.continue();
  });
  await page.goto(TYPO, { waitUntil: 'domcontentloaded' });
  await expect(bar(page)).toHaveValue(TYPO);
  await bar(page).fill('/glossary');
  expect(await page.evaluate(() => document.readyState)).not.toBe('complete');
  release();
  await page.waitForLoadState('load');
  await page.evaluate(() => new Promise((resolve) => setTimeout(resolve, 100)));
  await expect(bar(page)).toHaveValue('/glossary');
});

for (const colorScheme of SCHEMES) {
  test(`N11, check 8: 1440 by 900 does not scroll, with "Same address" showing, ${colorScheme}`, async ({ page }) => {
    await visit(page, TYPO, 1440, 900, colorScheme);
    expect(await pageOverflow(page)).toEqual({ down: 0, sideways: 0 });
    await bar(page).press('Enter');
    await expect(said(page)).toHaveText(SAME);
    expect(await pageOverflow(page)).toEqual({ down: 0, sideways: 0 });
    // The footer is on the screen, not pushed below it.
    const foot = (await page.locator('footer.site-foot').boundingBox())!;
    expect(Math.round(foot.y + foot.height)).toBe(900);
  });

  test(`N16: the words keep 4.5:1 over what is drawn behind them, ${colorScheme}`, async ({ page }) => {
    for (const [width, height] of [[375, 812], [999, 800], [1000, 800], [1440, 900]] as const) {
      await visit(page, TYPO, width, height, colorScheme);
      await bar(page).press('Enter');
      await expect(said(page)).toHaveText(SAME);
      const texts = await page.evaluate(() => {
        const out: Array<{ name: string; color: string; boxes: Array<[number, number, number, number]> }> = [];
        for (const el of document.querySelectorAll<HTMLElement>('.lost h1, .t-lead, .lost__why, .lost__why a, .lost__do a > span, .again')) {
          const boxes: Array<[number, number, number, number]> = [];
          const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
          for (let node = walk.nextNode(); node; node = walk.nextNode()) {
            const range = document.createRange();
            range.selectNodeContents(node);
            for (const r of range.getClientRects()) if (r.width > 1) boxes.push([r.x, r.y + window.scrollY, r.width, r.height]);
          }
          out.push({ name: el.className || el.tagName, color: getComputedStyle(el).color, boxes });
        }
        return out;
      });
      // The page without its words (and without their underlines), then every third pixel behind them.
      const style = await page.addStyleTag({ content: 'main * { color: transparent !important; text-decoration-color: transparent !important; transition: none !important; }' });
      const shot = (await page.screenshot({ fullPage: true })).toString('base64');
      await style.evaluate((el) => (el as Element).remove());
      const worst = await page.evaluate(
        async ({ shot, texts }) => {
          const image = new Image();
          image.src = `data:image/png;base64,${shot}`;
          await image.decode();
          const canvas = document.createElement('canvas');
          canvas.width = image.width;
          canvas.height = image.height;
          const g = canvas.getContext('2d', { willReadFrequently: true })!;
          g.drawImage(image, 0, 0);
          const lum = (rgb: ArrayLike<number>) => {
            const [r, gr, b] = [0, 1, 2].map((i) => {
              const v = rgb[i]! / 255;
              return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
            });
            return 0.2126 * r! + 0.7152 * gr! + 0.0722 * b!;
          };
          return texts.map(({ name, color, boxes }) => {
            const ink = lum(color.match(/[\d.]+/g)!.map(Number));
            let min = 21;
            for (const [x, y, w, h] of boxes) {
              const data = g.getImageData(x, y, Math.max(1, w), Math.max(1, h)).data;
              for (let i = 0; i < data.length; i += 12) {
                const under = lum([data[i]!, data[i + 1]!, data[i + 2]!]);
                min = Math.min(min, (Math.max(ink, under) + 0.05) / (Math.min(ink, under) + 0.05));
              }
            }
            return { name, min, boxes: boxes.length };
          });
        },
        { shot, texts },
      );
      expect(worst.length).toBeGreaterThanOrEqual(7);
      for (const { name, min, boxes } of worst) {
        expect(boxes, `${name} at ${width}`).toBeGreaterThan(0);
        expect(min, `${name} at ${width}`).toBeGreaterThanOrEqual(4.5);
      }
    }
  });

  test(`N14: bar, Enter, the two keys and the lesson, in that order, each with a ring, ${colorScheme}`, async ({ page }) => {
    await visit(page, TYPO, 1440, 900, colorScheme);
    await bar(page).focus();
    await page.keyboard.press('Shift+Tab');
    await page.keyboard.press('Tab');
    const stops: string[] = [];
    for (let i = 0; i < 5; i++) {
      stops.push(
        await page.evaluate(() => {
          const el = document.activeElement as HTMLElement;
          const ringed = el.id === 'path' ? el.closest('.enter__bar')! : el;
          const c = getComputedStyle(ringed);
          const name = el.id === 'path' ? 'bar' : el.textContent!.trim().replace(/\s+/g, ' ');
          return `${name} ${c.outlineStyle} ${c.outlineWidth}`;
        }),
      );
      await page.keyboard.press('Tab');
    }
    expect(stops).toEqual(['bar solid 3px', 'Enter solid 3px', 'Go to Home solid 3px', 'See the lessons solid 3px', 'Lesson 1, HTTP solid 3px']);
    const button = page.getByRole('button', { name: 'Enter', exact: true });
    await button.focus();
    await page.keyboard.press('Space');
    await expect(said(page)).toHaveText(SAME);
    // Typing takes the words away; a click then says them again.
    await bar(page).fill(`${TYPO} `);
    await expect(said(page)).toHaveText('');
    await button.click();
    await expect(said(page)).toHaveText(SAME);
    await expect(bar(page)).toBeFocused();
  });
}

test('N12, check 6: with no script there is no bar, key or theme switch, and the rest is there', async ({ browser }) => {
  for (const colorScheme of SCHEMES) {
    const context = await browser.newContext({ javaScriptEnabled: false, colorScheme, viewport: { width: 1440, height: 900 } });
    const page = await context.newPage();
    await page.goto('/nope');
    for (const gone of ['#enter', '.js-only', '#theme-toggle']) await expect(page.locator(gone), gone).toBeHidden();
    await expect(page.locator('h1')).toBeVisible();
    await expect(page.locator('.t-lead')).toHaveText('The link may be old, or the address may have a typo.', { useInnerText: true });
    for (const name of ['Go to Home', 'See the lessons', 'Lesson 1, HTTP']) await expect(page.locator('main').getByRole('link', { name, exact: true })).toBeVisible();
    // The light over the plug follows the system here too.
    expect(await page.locator('.lost .pool').evaluate((el) => getComputedStyle(el).mixBlendMode)).toBe(colorScheme === 'dark' ? 'screen' : 'multiply');
    await context.close();
  }
});

test('N13: below 720 the domain is not shown and still names the field', async ({ page }) => {
  for (const [width, shown] of [[719, false], [720, true]] as const) {
    await visit(page, TYPO, width, 900);
    const box = (await page.locator('.enter__bar em').boundingBox())!;
    expect(box.width > 1, `${width}`).toBe(shown);
    await expect(bar(page)).toHaveAccessibleName('Address on this site techconcepts.app');
  }
});

test('check 9 and 10: no sideways scroll from 320 to 1440, and every control on a phone is 44 by 44', async ({ page }) => {
  await visit(page, TYPO, 320, 640);
  for (const width of [320, 375, 390, 719, 720, 768, 999, 1000, 1024, 1280, 1440]) {
    await page.setViewportSize({ width, height: 700 });
    expect((await pageOverflow(page)).sideways, `${width}`).toBe(0);
  }
  await page.setViewportSize({ width: 375, height: 812 });
  for (const control of ['#path', '.enter__key', '.lost__do a:nth-child(1)', '.lost__do a:nth-child(2)']) {
    const box = (await page.locator(control).boundingBox())!;
    expect(Math.min(box.width, box.height), control).toBeGreaterThanOrEqual(44);
  }
});

test('large type puts the two keys one under the other, inside a 320px window', async ({ page }) => {
  await visit(page, TYPO, 320, 640);
  await page.addStyleTag({ content: 'main .lost__do .key { font-size: 30px }' });
  const home = (await page.locator('.lost__do a').nth(0).boundingBox())!;
  const lessons = (await page.locator('.lost__do a').nth(1).boundingBox())!;
  expect(lessons.y).toBeGreaterThanOrEqual(home.y + home.height);
  for (const key of [home, lessons]) expect(key.x + key.width).toBeLessThanOrEqual(320);
  expect((await pageOverflow(page)).sideways).toBe(0);
});

test('check 11: the page’s HTML is under 250 KB gzipped', async ({ request }) => {
  const html = await (await request.get('/nope')).text();
  expect(gzipSize(html)).toBeLessThan(250 * 1024);
});
