import { expect, test, type Page } from '@playwright/test';
// @ts-expect-error - no @types/node in this project; the e2e files run under node
import { readFileSync } from 'node:fs';
// @ts-expect-error - no @types/node in this project; the e2e files run under node
import { gzipSync } from 'node:zlib';
import { collectErrors, hydrated, kicker, pageOverflow, settledFrame } from './support';

// The Glossary page (prototypes/d29-pages.md, prototypes/d29-cases.md) and a term's definition in Learn. The page's words,
// ids and counts run in Vitest (`src/lib/glossary-page.test.ts`); this file keeps what needs a browser.

const ICMP = '/how-the-internet-works/what-is-icmp';
const ICMP_LEARN = `${ICMP}?step=7`;
const TCP_LEARN = '/how-the-internet-works/what-is-tcp?step=7';
const NINE = [
  ['A message that asks a device to reply', 'Echo request'],
  ['The answer to an echo request, with the same data', 'Echo reply'],
  ['The tool that sends echo requests and times the replies', 'Ping'],
  ['The time a message and its reply take, there and back', 'Latency (round-trip time)'],
  ['The hop counter on every packet', 'TTL'],
  ['A router’s message that a packet’s TTL ran out', 'Time exceeded'],
  ['The tool that lists the routers on the way', 'Traceroute'],
  ['A message that a packet can’t be delivered', 'Destination unreachable'],
  ['Pings that never come back', 'Packet loss'],
] as const;
const PING_TEXT = /^Ping is a tool that sends .* were lost\.$/;

/** The Learn tests keep the two 1440 projects. */
const LEARN_PROJECTS = ['d1440-light', 'd1440-dark'];

/** The page's tests run in the two 1440 projects and in `reduced-motion`; every test sets its own window size. */
const PAGE_PROJECTS = ['d1440-light', 'd1440-dark', 'reduced-motion'];

const DESKTOP = { width: 1440, height: 900 };
const PHONE = { width: 375, height: 812 };
const BOTH = [DESKTOP, PHONE];

/** The page at a size, its script running. */
async function visit(page: Page, size: { width: number; height: number } = DESKTOP, hash = ''): Promise<void> {
  await page.setViewportSize(size);
  // A change of fragment alone would not load the page again.
  await page.goto('about:blank');
  await page.goto(`/glossary${hash}`);
  await page.evaluate(() => document.fonts.ready);
  await settledFrame(page);
  await settledFrame(page);
}

/** The open term: its name, the address, and the word wired to it. */
const state = (page: Page) =>
  page.evaluate(() => {
    const open = [...document.querySelectorAll('.def:not([hidden])')];
    const word = document.querySelector('.w.is-on');
    const a = word?.querySelector('a');
    return {
      open: open.length,
      name: open[0]?.querySelector('.def__name')?.textContent ?? null,
      hash: location.hash,
      word: word ? (word.id || (word as HTMLElement).dataset.id!) : null,
      top: a ? a.getBoundingClientRect().top : null,
      field: document.querySelector('.find__bar')!.getBoundingClientRect().bottom,
      current: a?.getAttribute('aria-current') ?? null,
      expanded: a?.getAttribute('aria-expanded') ?? null,
    };
  });

const type = async (page: Page, text: string): Promise<void> => {
  await page.locator('#q').fill(text);
  await settledFrame(page);
};
const said = (page: Page) => page.locator('#say');
/** The text of each underlined range. */
const underlined = (page: Page) => page.evaluate(() => [...(CSS.highlights.get('found') ?? [])].map((r) => (r as Range).toString()));
const sideways = async (page: Page): Promise<number> => (await pageOverflow(page)).sideways;
/** The words that reach past either side of the window. `main` clips, so a sideways scroll alone would not show them. */
const outside = (page: Page) =>
  page.evaluate(() =>
    [...document.querySelectorAll('main *')]
      .filter((e) => e.childElementCount === 0 && e.textContent!.trim() && e.checkVisibility() && !e.closest('svg, .sr, .see'))
      .filter((e) => [...e.getClientRects()].some((r) => r.width > 1 && (r.right > innerWidth + 1 || r.left < -1)) || (e.clientWidth > 0 && e.scrollWidth > e.clientWidth + 1))
      .map((e) => e.textContent!.trim().slice(0, 30)),
  );

test.describe('the Glossary page', () => {
  test.beforeEach(async ({}, testInfo) => {
    test.skip(!PAGE_PROJECTS.includes(testInfo.project.name), 'runs in the 1440 projects and reduced-motion');
  });

  test('answers 200 with its title, one h1 and a lead that links to About’s checks', async ({ page }) => {
    const errors = collectErrors(page);
    const response = await page.goto('/glossary');
    expect(response!.status()).toBe(200);
    await expect(page).toHaveTitle('Glossary · TechConcepts');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Glossary');
    const entries = await page.locator('h3.w').count();
    await expect(page.locator('.gl__lead a')).toHaveText(new RegExp(`^${entries} terms checked, the latest on \\d{1,2} [A-Z][a-z]{2} 20\\d\\d$`));
    await expect(page.locator('.gl__lead a')).toHaveAttribute('href', '/about#facts');
    expect(errors).toEqual([]);
  });

  test('the built page: no script inside main, and 250 KB gzipped at most', () => {
    const html = readFileSync('dist/glossary/index.html', 'utf8') as string;
    const main = /<main[\s\S]*<\/main>/.exec(html)![0];
    expect(main).not.toContain('<script');
    expect(main).not.toContain('astro-island');
    expect((gzipSync(html) as { length: number }).length).toBeLessThanOrEqual(250_000);
  });

  test('loading the page leaves localStorage as it was', async ({ page }) => {
    await page.goto('/about');
    await page.evaluate(() => localStorage.setItem('seed', '1'));
    const before = await page.evaluate(() => JSON.stringify(Object.entries(localStorage).sort()));
    await visit(page);
    expect(await page.evaluate(() => JSON.stringify(Object.entries(localStorage).sort()))).toBe(before);
  });

  test('arriving: wide, ARP is open beside its word; narrow, nothing is open', async ({ page }) => {
    await visit(page);
    expect(await state(page)).toMatchObject({ open: 1, name: 'ARP', word: 'arp', hash: '', current: 'true', expanded: null });
    await expect(page.locator('.pane .def')).toHaveCount(1);
    await expect(page.locator('#wire')).toBeVisible();
    await visit(page, PHONE);
    expect(await state(page)).toMatchObject({ open: 0, word: null });
    await expect(page.locator('#wire')).toBeHidden();
  });

  test('G7 and G8: typing opens the term with no other key', async ({ page }) => {
    for (const size of BOTH) {
      await visit(page, size);
      for (const [typed, name] of [['arp', 'ARP'], ['ARP', 'ARP'], [' arp ', 'ARP'], ['arp.', 'ARP'], ['arp?', 'ARP'], ['transmission control', 'TCP'], ['transmission  control', 'TCP'], ['time-to-live', 'TTL'], ['tld', 'Top-level domain'], ['plaintext', 'Plain text'], ['dhcpack', 'ACK'], ['macaddress', 'MAC address']]) {
        await type(page, typed!);
        expect(await state(page), `${size.width} ${typed}`).toMatchObject({ open: 1, name });
      }
    }
  });

  test('G9, G10 and G11: the count, the order, other names beside their term, and one letter in names only', async ({ page }) => {
    for (const size of BOTH) {
      await visit(page, size);
      for (const typed of ['ttl', 'plain text']) {
        await type(page, typed);
        await expect(page.locator('.hits__what').first()).toHaveText('1 term');
        await expect(page.locator('.def:not([hidden]) .def__one')).toHaveCount(2);
      }
      await type(page, 'ip');
      const names = await page.locator('.hits .w a').allTextContents();
      expect(names.slice(0, 3)).toEqual(['IP', 'IP address', 'IP header']);
      expect(names.indexOf('Cipher suite')).toBeGreaterThan(2);
      await expect(page.locator('.hits__what').nth(1)).toHaveText('Used in the definition of');
      await type(page, 'layer 3');
      await expect(page.locator('.hits .w').first().locator('.via')).toHaveText('Layer 3');
      expect((await state(page)).name).toBe('Network Layer');
      await type(page, 'q');
      await expect(page.locator('.hits__what')).toHaveText(['4 terms']);
      await expect(page.locator('.hits .w')).toHaveCount(4);
    }
  });

  test('G12 and H5: when only definitions match, it says so and underlines the word in the open one', async ({ page }) => {
    for (const size of BOTH) {
      await visit(page, size);
      await type(page, 'browser');
      await expect(page.locator('.hits__what')).toHaveText(['No term has that name, but these definitions use it']);
      expect((await state(page)).name).toBe('Certificate authority');
      expect((await underlined(page)).map((t) => t.toLowerCase())).toContain('browser');
      await type(page, 'round trip');
      expect((await state(page)).name).toBe('Latency');
      // A name matches it, through Latency's "round-trip time": nothing to underline.
      await type(page, 'blockchain');
      expect(await underlined(page)).toEqual([]);
    }
  });

  test('H5: a definitions-only query underlines across a hyphen or a space', async ({ page }) => {
    await visit(page);
    await type(page, 'wi fi');
    await expect(page.locator('.hits__what')).toHaveText(['No term has that name, but these definitions use it']);
    expect(await underlined(page)).toContain('Wi-Fi');
  });

  test('G13, G14 and G16: nothing matches; what was typed shows as text; the button brings the list back', async ({ page }) => {
    const errors = collectErrors(page);
    page.on('dialog', () => errors.push('a dialog'));
    for (const size of BOTH) {
      await visit(page, size);
      for (const typed of ['blockchain', 'адрес', '路由', '!!!', 'tcp/ip', 'constructor', '<b>x</b>', '<img src=x onerror=alert(1)>']) {
        await type(page, typed);
        await expect(page.locator('.none p').first(), typed).toHaveText(`Nothing here matches “${typed}”.`);
        await expect(page.locator('.none p').nth(1)).toHaveText('Check the spelling, or type only the first few letters.');
        await expect(page.locator('.def:not([hidden])')).toHaveCount(0);
        await expect(page.locator('.none b, .none img')).toHaveCount(0);
        await expect(page.locator('#idx')).toBeHidden();
        await expect(said(page)).toHaveText(`Nothing here matches “${typed}”.`);
      }
      await type(page, '   ');
      await expect(page.locator('#idx')).toBeVisible();
      await expect(page.locator('#hits')).toBeHidden();
      await type(page, 'blockchain');
      const terms = await page.locator('h3.w').count();
      await page.getByRole('button', { name: `Show all ${terms} terms` }).click();
      await expect(page.locator('#idx')).toBeVisible();
      await expect(page.locator('#q')).toBeFocused();
      await expect(page.locator('#q')).toHaveValue('');
    }
    expect(errors).toEqual([]);
  });

  test('G15: 400 letters with no space wrap at 320', async ({ page }) => {
    await visit(page, { width: 320, height: 640 });
    await type(page, 'a'.repeat(400));
    await expect(page.locator('.none')).toBeVisible();
    expect(await sideways(page)).toBe(0);
    expect(await outside(page)).toEqual([]);
  });

  test('G17: one definition open at each keystroke, and every definition back under its own word at the end', async ({ page }) => {
    for (const size of BOTH) {
      await visit(page, size);
      await page.locator('#q').focus();
      for (const key of ['a', 'r', 'p', 'Backspace', 'Backspace', 'Backspace']) {
        await page.keyboard.press(key);
        const s = await state(page);
        const empty = (await page.locator('#q').inputValue()) === '';
        expect(s.open, `${size.width} ${key}`).toBe(empty && size.width < 1000 ? 0 : 1);
      }
      const astray = await page.evaluate(() => [...document.querySelectorAll('#idx h3.w')].filter((w) => !w.nextElementSibling?.matches(`#def-${w.id}`) && !document.querySelector(`#pane #def-${w.id}`)).map((w) => w.id));
      expect(astray).toEqual([]);
      await expect(page.locator('.def')).toHaveCount(await page.locator('h3.w').count());
    }
  });

  test('G18: every id the page publishes lands on its term, in view and clear of the field', async ({ page, browserName }) => {
    test.setTimeout(120_000);
    for (const size of BOTH) {
      await visit(page, size);
      // Firefox allows a tab 200 changes of address in ten seconds, and then ignores them: there the loop goes slower.
      const bad = await page.evaluate(async (gap) => {
        const out: string[] = [];
        const frame = () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
        const words = [...document.querySelectorAll('#idx .w')];
        const ids = words.map((w) => [w.id, w.querySelector('a')!.hash.slice(1)]);
        for (const [id, term] of ids) {
          location.hash = id!;
          await frame();
          if (gap) await new Promise((r) => setTimeout(r, gap));
          const open = document.querySelector('.def:not([hidden])')?.id;
          const word = document.querySelector('.w.is-on a')!;
          const top = word.getBoundingClientRect().top;
          const field = document.querySelector('.find__bar')!.getBoundingClientRect().bottom;
          if (open !== `def-${term}` || top < Math.max(0, field - 1) || top > innerHeight - 20) out.push(`${id}: ${open} at ${Math.round(top)}, field ${Math.round(field)}`);
        }
        return out;
      }, browserName === 'firefox' ? 50 : 0);
      expect(bad, `${size.width}`).toEqual([]);
      const letters = await page.locator('nav.az a').evaluateAll((as) => as.map((a) => a.getAttribute('href')!));
      for (const hash of [...letters, '#letters']) {
        await visit(page, size, hash);
        const at = await page.evaluate((h) => {
          const r = document.querySelector(h)!.getBoundingClientRect();
          return { top: r.top, field: scrollY > 0 ? document.querySelector('.find__bar')!.getBoundingClientRect().bottom : 0, height: innerHeight };
        }, hash);
        // The last letters cannot scroll to the top: in view is enough.
        expect(at.top, hash).toBeGreaterThanOrEqual(Math.max(0, at.field - 1));
        expect(at.top, hash).toBeLessThan(at.height);
      }
    }
  });

  test('typed addresses: an entry, another name, a letter', async ({ page }) => {
    for (const size of BOTH) {
      for (const [hash, name] of [['#deny-by-default', 'Default deny'], ['#time-to-live', 'TTL'], ['#tld', 'Top-level domain'], ['#mac-address', 'MAC address'], ['#url', 'URL']]) {
        await visit(page, size, hash);
        const s = await state(page);
        expect(s.name, `${size.width} ${hash}`).toBe(name);
        expect(s.top!, hash).toBeGreaterThanOrEqual(0);
        expect(s.top!, hash).toBeLessThan(size.height - 20);
        if (size.width < 1000) expect(s.top!, hash).toBeGreaterThanOrEqual(Math.max(0, s.field - 1));
      }
    }
  });

  test('G19: an unknown or malformed fragment is the arriving state, with no error', async ({ page }) => {
    const errors = collectErrors(page);
    for (const hash of ['#%', '#%E0%A4%A', '#nope', '#constructor', '#letter-q']) {
      await visit(page, DESKTOP, hash);
      expect(await state(page), hash).toMatchObject({ open: 1, name: 'ARP' });
      await visit(page, PHONE, hash);
      expect(await state(page), hash).toMatchObject({ open: 0 });
    }
    expect(errors).toEqual([]);
  });

  test('G20: Back and Forward follow the address', async ({ page }) => {
    for (const size of BOTH) {
      await visit(page, size);
      await page.locator('#udp a').click();
      await page.locator('#tcp a').click();
      await page.goBack();
      await settledFrame(page);
      await expect(page).toHaveURL(/#udp$/);
      let s = await state(page);
      expect(s).toMatchObject({ open: 1, name: 'UDP' });
      expect(s.top!).toBeGreaterThanOrEqual(0);
      expect(s.top!).toBeLessThan(size.height);
      await page.goBack();
      await settledFrame(page);
      await expect(page).toHaveURL(/\/glossary$/);
      s = await state(page);
      expect(s).toMatchObject(size.width < 1000 ? { open: 0 } : { open: 1, name: 'ARP' });
      await page.goForward();
      await settledFrame(page);
      expect(await state(page)).toMatchObject({ open: 1, name: 'UDP', hash: '#udp' });
    }
  });

  test('G21: Back to the bare address keeps a search; Forward clears the field and opens the term in the list', async ({ page }) => {
    for (const size of BOTH) {
      await visit(page, size);
      await type(page, 'address');
      const third = page.locator('.hits .w').nth(2);
      const id = (await third.getAttribute('data-id'))!;
      await third.locator('a').click();
      await expect(page).toHaveURL(new RegExp(`#${id}$`));
      await page.goBack();
      await settledFrame(page);
      await expect(page.locator('#q')).toHaveValue('address');
      await expect(page.locator('#hits')).toBeVisible();
      await page.goForward();
      await settledFrame(page);
      await expect(page.locator('#q')).toHaveValue('');
      await expect(page.locator('#idx')).toBeVisible();
      expect(await state(page)).toMatchObject({ open: 1, word: id });
    }
  });

  test('G22: typing takes the fragment off without adding to the history', async ({ page }) => {
    await visit(page);
    await page.locator('#udp a').click();
    const length = await page.evaluate(() => history.length);
    await page.locator('#q').focus();
    await page.keyboard.type('tcp');
    expect(await page.evaluate(() => [history.length, location.hash])).toEqual([length, '']);
  });

  test('G23: a grey name opens its term at its own place, and the address is the term’s', async ({ page }) => {
    for (const size of BOTH) {
      await visit(page, size);
      await page.locator('#tld a').click();
      expect(await state(page)).toMatchObject({ name: 'Top-level domain', word: 'tld', hash: '#top-level-domain' });
      if (size.width < 1000) expect(await page.locator('#tld + .def').getAttribute('id')).toBe('def-top-level-domain');
    }
  });

  test('G24: from About, Back returns to the term that was open', async ({ page }) => {
    for (const size of BOTH) {
      await visit(page, size);
      await page.locator('#udp a').click();
      await page.getByRole('navigation', { name: 'Site' }).getByRole('link', { name: 'About' }).click();
      await expect(page).toHaveURL(/\/about$/);
      await page.goBack();
      await settledFrame(page);
      await settledFrame(page);
      await expect(page).toHaveURL(/#udp$/);
      expect(await state(page)).toMatchObject({ open: 1, name: 'UDP' });
    }
  });

  test('G25: narrow, a second press closes and the address has no fragment; so after Enter and Clear', async ({ page }) => {
    await visit(page, PHONE);
    await page.locator('#arp a').click();
    expect(await state(page)).toMatchObject({ open: 1, hash: '#arp', expanded: 'true', current: null });
    await page.locator('#arp a').click();
    expect(await state(page)).toMatchObject({ open: 0, hash: '' });
    await type(page, 'arp');
    await page.locator('#q').press('Enter');
    await expect(page).toHaveURL(/#arp$/);
    await page.locator('#clear').click();
    expect(await state(page)).toMatchObject({ open: 0, hash: '' });
  });

  test('G26: a click with a modifier or the middle button is the browser’s, and the page does not change', async ({ page, context }) => {
    await visit(page);
    for (const options of [{ modifiers: ['Meta'] }, { modifiers: ['Control'] }, { modifiers: ['Shift'] }, { button: 'middle' }] as const) {
      await page.locator('#udp a').click(options as Parameters<ReturnType<Page['locator']>['click']>[0]);
      await settledFrame(page);
      expect(await state(page), JSON.stringify(options)).toMatchObject({ name: 'ARP', hash: '' });
      for (const other of context.pages()) if (other !== page) await other.close();
    }
  });

  test('G27: every word chosen after another above it keeps its place', async ({ page }) => {
    test.setTimeout(240_000);
    for (const size of [DESKTOP, { width: 1000, height: 800 }, PHONE, { width: 320, height: 640 }]) {
      for (const from of [0.5, 0.2]) {
        await visit(page, size);
        const moved = await page.evaluate((part) => {
          const out: string[] = [];
          for (const a of document.querySelectorAll<HTMLAnchorElement>('#idx .w a')) {
            scrollBy(0, a.getBoundingClientRect().top - innerHeight * part);
            const before = a.getBoundingClientRect().top;
            a.click();
            const off = a.getBoundingClientRect().top - before;
            if (Math.abs(off) >= 2) out.push(`${a.textContent} ${off.toFixed(1)}`);
          }
          return out;
        }, from);
        expect(moved, `${size.width} from ${from}`).toEqual([]);
      }
    }
  });

  test('G28 and G29: closing near the end of the page does not move the word, with smooth scrolling on too', async ({ page }) => {
    for (const smooth of [false, true]) {
      for (const id of ['url', 'web-address', 'ttl']) {
        await visit(page, PHONE);
        if (smooth) await page.addStyleTag({ content: 'html { scroll-behavior: smooth; }' });
        const a = page.locator(`#${id} a`);
        await a.evaluate((e) => (e as HTMLElement).click());
        await a.evaluate((e) => scrollBy({ top: e.getBoundingClientRect().top - 120, behavior: 'instant' }));
        const before = (await a.boundingBox())!.y;
        await a.evaluate((e) => (e as HTMLElement).click());
        expect(Math.abs((await a.boundingBox())!.y - before), `${id} ${smooth}`).toBeLessThan(2);
      }
    }
  });

  test('G30: in the field, Enter goes to the definition, Down to the first word, Escape clears', async ({ page }) => {
    for (const size of BOTH) {
      await visit(page, size);
      const field = page.locator('#q');
      await field.focus();
      await page.keyboard.press('Enter');
      await expect(field).toBeFocused();
      await expect(page).toHaveURL(/\/glossary$/);
      await page.keyboard.type('arp');
      await page.keyboard.press('Enter');
      await expect(page).toHaveURL(/#arp$/);
      await expect(page.locator('.def:not([hidden]) .def__name')).toBeFocused();
      await field.focus();
      await page.keyboard.press('ArrowDown');
      await expect(page.locator('.hits .w a').first()).toBeFocused();
      await field.focus();
      await page.keyboard.press('Escape');
      await expect(field).toHaveValue('');
      await expect(page.locator('#idx')).toBeVisible();
      await page.keyboard.press('Escape');
      await expect(field).toHaveValue('');
      await expect(field).toBeFocused();
    }
  });

  test('G31: Enter on a word: wide, to its definition and Escape back to the same word; narrow, it opens and focus stays', async ({ page }) => {
    await visit(page);
    for (const id of ['udp', 'tld']) {
      const a = page.locator(`#${id} a`);
      await a.focus();
      await page.keyboard.press('Enter');
      await expect(page.locator('.def:not([hidden]) .def__name')).toBeFocused();
      await page.keyboard.press('Escape');
      await expect(a).toBeFocused();
    }
    await visit(page, PHONE);
    const a = page.locator('#udp a');
    await a.focus();
    await page.keyboard.press('Enter');
    expect(await state(page)).toMatchObject({ name: 'UDP' });
    await expect(a).toBeFocused();
  });

  test('G32: Left and Right move between words and stop at the ends; in the field they move the caret', async ({ page }) => {
    await visit(page);
    const links = page.locator('#idx .w a');
    await links.first().focus();
    await page.keyboard.press('ArrowLeft');
    await expect(links.first()).toBeFocused();
    await page.keyboard.press('ArrowRight');
    await expect(links.nth(1)).toBeFocused();
    await page.keyboard.press('ArrowLeft');
    await expect(links.first()).toBeFocused();
    await links.last().focus();
    await page.keyboard.press('ArrowRight');
    await expect(links.last()).toBeFocused();
    await type(page, 'arp');
    await page.locator('#q').focus();
    await page.keyboard.press('ArrowLeft');
    await expect(page.locator('#q')).toBeFocused();
    expect(await page.locator('#q').evaluate((e) => (e as HTMLInputElement).selectionStart)).toBe(2);
  });

  test('G33: no stop is behind the field or past the window’s edge, walking every one there and back at five sizes', async ({ page }) => {
    test.setTimeout(600_000);
    const sizes = [
      { width: 320, height: 640 },
      { width: 375, height: 812 },
      { width: 390, height: 844 },
      { width: 768, height: 1024 },
      { width: 1440, height: 900 },
    ];
    for (const size of sizes) {
      await visit(page, size);
      // A definition with two meanings, its sources open, so their links are stops too.
      await page.locator('#plain-text a').click();
      await page.locator('#def-plain-text').evaluate((e) => e.querySelectorAll('details').forEach((d) => (d.open = true)));
      const sources = await page.locator('#def-plain-text .src a').count();
      for (const key of ['Tab', 'Shift+Tab']) {
        if (key === 'Tab') await page.locator('.site-head a, .site-head button').last().focus();
        else await page.locator('.site-foot a').first().focus();
        const failures: string[] = [];
        let stops = 0;
        let sourceStops = 0;
        for (let i = 0; i < 260; i++) {
          await page.keyboard.press(key);
          const at = await page.evaluate(() => {
            const e = document.activeElement as HTMLElement;
            const out = !!e.closest('.site-foot') || !!e.closest('.site-head') || e === document.body;
            const cs = getComputedStyle(e);
            const grow = e.matches('#q') ? 0 : Math.max(0, (parseFloat(cs.outlineOffset) || 0) + (parseFloat(cs.outlineWidth) || 0));
            const r = e.getBoundingClientRect();
            const field = document.querySelector('.find__bar')!.getBoundingClientRect();
            const problems: string[] = [];
            if (!e.closest('.find') && r.top - grow < field.bottom - 0.5 && r.bottom + grow > field.top + 0.5 && r.left < field.right && r.right > field.left) problems.push('behind the field');
            if (r.top - grow < -0.5) problems.push(`above the window by ${Math.round(grow - r.top)}`);
            if (r.bottom + grow > innerHeight + 0.5) problems.push(`below the window by ${Math.round(r.bottom + grow - innerHeight)}`);
            // The first line's box: a link that wraps has no ink at the corner of its whole box.
            const first = e.getClientRects()[0]!;
            const hit = document.elementFromPoint(first.left + Math.min(first.width / 2, 12), first.top + Math.min(first.height / 2, 6));
            if (!problems.length && !(hit && (e === hit || e.contains(hit)))) problems.push(`covered by ${hit?.tagName}.${(hit as Element | null)?.getAttribute('class')}`);
            return { out, source: e.matches('.src a'), name: (e.textContent || e.id || e.tagName).trim().slice(0, 30), problems };
          });
          if (at.out) break;
          stops++;
          if (at.source) sourceStops++;
          if (at.problems.length) failures.push(`${at.name}: ${at.problems.join(', ')}`);
        }
        expect(stops, `${size.width} ${key}`).toBeGreaterThan(150);
        expect(sourceStops, `${size.width} ${key}`).toBe(sources);
        expect(failures, `${size.width} ${key}`).toEqual([]);
      }
    }
  });

  /** Sends a key to the element and says whether the page took it. */
  const taken = (page: Page, selector: string, init: Record<string, string | boolean>) =>
    page.locator(selector).evaluate((e, init) => !e.dispatchEvent(new KeyboardEvent('keydown', { bubbles: true, cancelable: true, ...init })), init);
  const focused = (page: Page) => page.evaluate(() => document.activeElement?.closest('.w')?.id ?? document.activeElement?.id ?? '');

  test('an arrow with Alt, Ctrl, Meta or Shift is the browser’s: not taken, focus unmoved', async ({ page }) => {
    await visit(page);
    for (const mod of ['altKey', 'ctrlKey', 'metaKey', 'shiftKey']) {
      for (const key of ['ArrowLeft', 'ArrowRight']) {
        await page.locator('#bit a').focus();
        expect(await taken(page, '#bit a', { key, [mod]: true }), `${mod} ${key}`).toBe(false);
        expect(await focused(page), `${mod} ${key}`).toBe('bit');
      }
      await page.locator('#q').focus();
      expect(await taken(page, '#q', { key: 'ArrowDown', [mod]: true }), `${mod} ArrowDown`).toBe(false);
      expect(await focused(page), `${mod} ArrowDown`).toBe('q');
    }
  });

  test('while composing, Down and Escape are the input method’s', async ({ page }) => {
    await visit(page);
    await type(page, 'tcp');
    await page.locator('#q').focus();
    for (const key of ['ArrowDown', 'Escape']) {
      expect(await taken(page, '#q', { key, isComposing: true }), key).toBe(false);
      expect(await focused(page), key).toBe('q');
      await expect(page.locator('#q')).toHaveValue('tcp');
    }
  });

  for (const [hash, name, searched] of [['', 'TCP', true], ['#arp', 'ARP', false]] as const) {
    test(`text typed before the script loads is searched${hash ? ', but a term in the address wins' : ''}`, async ({ page }) => {
      let release!: () => void;
      const held = new Promise<void>((resolve) => (release = resolve));
      await page.route('**/_astro/glossary.astro*.js', async (route) => {
        await held;
        await route.continue();
      });
      await page.goto(`/glossary${hash}`, { waitUntil: 'commit' });
      await page.locator('#q').fill('tcp');
      release();
      // The default window is wide, so the open one is in the pane: the script has run once it is there.
      await expect(page.locator('.pane .def__name')).toHaveText(name);
      if (searched) await expect(page.locator('#hits .w').first()).toBeVisible();
      else await expect(page.locator('#hits')).toBeHidden();
      await expect(page.locator('#q')).toHaveValue(searched ? 'tcp' : '');
    });
  }

  const inView = (page: Page) =>
    page.evaluate(() => {
      const r = document.activeElement!.getBoundingClientRect();
      return r.top >= 0 && r.bottom <= innerHeight;
    });
  const go = async (page: Page, way: 'goBack' | 'goForward'): Promise<void> => {
    await page[way]();
    await settledFrame(page);
    await settledFrame(page);
  };
  const enter = async (page: Page, id: string): Promise<void> => {
    await page.locator(`#${id} a`).focus();
    await page.keyboard.press('Enter');
    await settledFrame(page);
  };

  test('after Back or Forward, focus that would be lost goes to the open term’s word, and focus that is safe stays', async ({ page }) => {
    await visit(page);
    await enter(page, 'udp');
    await enter(page, 'tcp');
    await go(page, 'goBack');
    expect(await state(page)).toMatchObject({ name: 'UDP' });
    expect(await focused(page)).toBe('udp');
    expect(await inView(page)).toBe(true);
    // Safe on a word that stays on the page.
    await go(page, 'goForward');
    expect(await state(page)).toMatchObject({ name: 'TCP' });
    expect(await focused(page)).toBe('udp');
    await go(page, 'goBack');
    await page.locator('#def-udp .def__name').focus();
    await go(page, 'goForward');
    expect(await focused(page)).toBe('tcp');
    await page.locator('#q').focus();
    await go(page, 'goBack');
    expect(await focused(page)).toBe('q');
  });

  test('Back to the bare page: focus goes to the word now open, or with none open to the word that was', async ({ page }) => {
    await visit(page);
    await enter(page, 'udp');
    await go(page, 'goBack');
    expect(await state(page)).toMatchObject({ name: 'ARP', hash: '' });
    expect(await focused(page)).toBe('arp');
    expect(await inView(page)).toBe(true);
    await visit(page, PHONE);
    await enter(page, 'udp');
    await page.locator('#def-udp summary').first().focus();
    await go(page, 'goBack');
    expect(await state(page)).toMatchObject({ open: 0, hash: '' });
    expect(await focused(page)).toBe('udp');
    expect(await inView(page)).toBe(true);
  });

  test('G34: what is announced, and which word is chosen', async ({ page }) => {
    for (const size of BOTH) {
      await visit(page, size);
      await type(page, 'address');
      const named = await page.locator('.hits__what + .ws').first().locator('.w').count();
      await expect(said(page)).toHaveText(`${named} terms match. ${(await state(page)).name} is open.`);
      await type(page, 'ttl');
      await expect(said(page)).toHaveText('1 term matches. TTL is open.');
      await type(page, 'browser');
      await expect(said(page)).toHaveText('No term has that name, but these definitions use it. Certificate authority is open.');
      await type(page, '');
      await expect(said(page)).toHaveText('');
    }
    await visit(page);
    await page.locator('#udp a').click();
    await expect(said(page)).toHaveText('UDP is open.');
    expect(await state(page)).toMatchObject({ current: 'true', expanded: null });
    await expect(page.locator('.w a[aria-current]')).toHaveCount(1);
  });

  test('G35: the same term stays open, once, from 1200 to 900 and back', async ({ page }) => {
    await visit(page, { width: 1200, height: 900 });
    await page.locator('#udp a').click();
    for (const search of ['', 'transmission']) {
      if (search) await type(page, search);
      const name = (await state(page)).name;
      await page.locator('.def:not([hidden]) .def__name').focus();
      for (const width of [900, 1200]) {
        await page.setViewportSize({ width, height: 900 });
        await settledFrame(page);
        expect(await state(page), `${search} ${width}`).toMatchObject({ open: 1, name });
        await expect(page.locator('.def:not([hidden])')).toBeVisible();
        await expect(page.locator('.pane .def')).toHaveCount(width < 1000 ? 0 : 1);
      }
    }
  });

  test('G36: with no script the page is a dictionary: every definition, no field, no theme switch, no empty side', async ({ browser, baseURL }) => {
    for (const viewport of BOTH) {
      const context = await browser.newContext({ baseURL, viewport, javaScriptEnabled: false });
      const page = await context.newPage();
      await page.goto('/glossary');
      const defs = await page.locator('.def').count();
      expect(defs).toBe(await page.locator('h3.w').count());
      expect(await page.locator('.def__text').count()).toBeGreaterThan(defs);
      expect(await page.locator('.def__text').evaluateAll((ps) => ps.filter((p) => (p as HTMLElement).offsetParent === null).length)).toBe(0);
      for (const selector of ['#find', '#pane', '#wire', '.theme-toggle']) await expect(page.locator(selector), selector).toBeHidden();
      await page.locator('nav.az a[href="#letter-t"]').click();
      await expect(page.locator('#letter-t h2')).toBeInViewport();
      await page.goto('/glossary#ttl');
      await expect(page.locator('#ttl')).toBeInViewport();
      await page.locator('#tld a').click();
      await expect(page).toHaveURL(/#top-level-domain$/);
      await expect(page.locator('#top-level-domain')).toBeInViewport();
      // Read directly: with no script, no frame is ever asked for.
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
      await context.close();
    }
  });

  test('G37: the dictionary is hidden from the first paint, before the page’s script runs', async ({ page }) => {
    // The page's own script left out, whether it is inlined or a file; the head's one line that sets `js` stays.
    await page.route('**/glossary', async (route) => {
      const response = await route.fetch();
      const body = (await response.text()).replace(/<script type="module"[^>]*>[\s\S]*?<\/script>/g, '');
      await route.fulfill({ response, body });
    });
    await page.setViewportSize(DESKTOP);
    await page.goto('/glossary');
    await expect(page.locator('html')).toHaveClass(/\bjs\b/);
    await expect(page.locator('.def')).not.toHaveCount(0);
    // Nothing of the script's has run.
    await expect(page.locator('.def[hidden]')).toHaveCount(0);
    expect(await page.locator('.def').evaluateAll((defs) => defs.filter((d) => getComputedStyle(d).display !== 'none').length)).toBe(0);
  });

  /** Opens every term with its sources and says what is wrong: something cut or past the window, a word of a name on two lines, a name smaller than it needs to be. */
  const walkTerms = (page: Page, normal: boolean) =>
    page.evaluate((normal) => {
      const out: string[] = [];
      for (const a of document.querySelectorAll<HTMLAnchorElement>('#idx h3.w a')) {
        a.click();
        const def = document.querySelector('.def:not([hidden])')!;
        for (const d of def.querySelectorAll('details')) d.open = true;
        // A line that cannot wrap leaves its box's edge where it was, so each box's own overflow is read too
        // (not the definition's own: its pool of light reaches past it by design).
        const over = [...def.querySelectorAll('*:not(.sr)')].some((e) => e.getBoundingClientRect().right > innerWidth + 1 || (e.clientWidth > 1 && e.scrollWidth > e.clientWidth + 1));
        // With large text the header, which is the shell's, is wider than a phone; only the Glossary's own is read then.
        if (over || (normal && document.documentElement.scrollWidth > innerWidth)) out.push(`${a.textContent}: cut`);
        if (normal) {
          const name = def.querySelector<HTMLElement>('.def__name')!;
          const text = name.firstChild as Text;
          for (const m of text.data.matchAll(/[^\s-]+-?/g)) {
            const range = new Range();
            range.setStart(text, m.index);
            range.setEnd(text, m.index + m[0].length);
            if (new Set([...range.getClientRects()].map((r) => Math.round(r.top))).size > 1) out.push(`${a.textContent}: “${m[0]}” is broken`);
          }
          // Where the stylesheet's own size fits, that is the size.
          const size = getComputedStyle(name).fontSize;
          const inline = name.style.cssText;
          name.style.cssText = 'overflow-wrap: normal';
          const fits = name.scrollWidth <= name.clientWidth;
          const own = getComputedStyle(name).fontSize;
          name.style.cssText = inline;
          if (fits && size !== own) out.push(`${a.textContent}: ${size}, though ${own} fits`);
        }
        for (const d of def.querySelectorAll('details')) d.open = false;
      }
      return out;
    }, normal);

  test('G38: every term open with its sources open: nothing cut, no sideways scroll, each word of a name on one line', async ({ page }) => {
    test.setTimeout(600_000);
    const widths = [320, 375, 999, ...Array.from({ length: 11 }, (_, i) => 1000 + i * 10), 1440];
    for (const width of widths) {
      await visit(page, { width, height: 800 });
      expect(await walkTerms(page, true), `${width}`).toEqual([]);
    }
  });

  test('G38: a window made narrower refits the open name', async ({ page }) => {
    await visit(page, { width: 1440, height: 800 }, '#dhcp');
    await page.setViewportSize({ width: 1000, height: 800 });
    await settledFrame(page);
    await expect.poll(() => page.locator('#def-dhcp .def__name').evaluate((e) => e.scrollWidth - e.clientWidth)).toBeLessThanOrEqual(0);
  });

  test('G38: fonts that arrive late refit the name, and the wire still leaves its word', async ({ page }) => {
    let release!: () => void;
    const held = new Promise<void>((resolve) => (release = resolve));
    await page.route('**/*.woff2', async (route) => {
      await held;
      await route.continue();
    });
    await page.setViewportSize({ width: 1000, height: 800 });
    await page.goto('/glossary#dhcp', { waitUntil: 'commit' });
    await expect(page.locator('#def-dhcp .def__name')).toBeVisible();
    release();
    await page.evaluate(() => document.fonts.ready);
    await settledFrame(page);
    await settledFrame(page);
    expect(await page.locator('#def-dhcp .def__name').evaluate((e) => [e.scrollWidth - e.clientWidth, e.getClientRects().length, Math.round(e.getBoundingClientRect().height / parseFloat(getComputedStyle(e).fontSize))])).toEqual([0, 1, 1]);
    const gap = await page.evaluate(() => {
      const from = document.querySelector('#wire path') as SVGPathElement;
      const o = document.querySelector('.gl')!.getBoundingClientRect();
      const a = document.querySelector('.w.is-on a')!.getBoundingClientRect();
      const start = from.getPointAtLength(0);
      return Math.hypot(a.right - o.left - start.x, a.bottom - 1.5 - o.top - start.y);
    });
    expect(gap).toBeLessThan(1);
  });

  test('G38: with 200% text nothing is cut at 375 or at 1000: a word too long for its line breaks', async ({ page }) => {
    test.setTimeout(240_000);
    await page.addInitScript(() => addEventListener('DOMContentLoaded', () => document.head.insertAdjacentHTML('beforeend', '<style>html{font-size:200%}</style>')));
    for (const width of [375, 1000]) {
      await visit(page, { width, height: 800 });
      expect(await page.evaluate(() => getComputedStyle(document.documentElement).fontSize)).toBe('32px');
      expect(await walkTerms(page, false), `${width}`).toEqual([]);
    }
  });

  test('check 9: no sideways scroll at any width from 320 to 1440', async ({ page }) => {
    await visit(page);
    for (const width of [320, 360, 375, 414, 600, 719, 720, 768, 999, 1000, 1100, 1280, 1440]) {
      await page.setViewportSize({ width, height: 800 });
      await settledFrame(page);
      expect(await sideways(page), `${width}`).toBe(0);
      expect(await outside(page), `${width}`).toEqual([]);
    }
  });

  test('G39: at 1000 by 700 a long definition scrolls in its own box, its last link within keyboard reach', async ({ page }) => {
    await visit(page, { width: 1000, height: 700 });
    await page.locator('#ack a').click();
    const def = page.locator('.pane .def');
    await def.evaluate((e) => e.querySelectorAll('details').forEach((d) => (d.open = true)));
    expect(await def.evaluate((e) => e.scrollHeight > e.clientHeight)).toBe(true);
    const last = def.locator('.src p a').last();
    await last.focus();
    await expect(last).toBeInViewport();
  });

  test.describe('as a touch screen at 375', () => {
    // Not isMobile in Firefox, which has no such thing: there setViewportSize on a blank mobile page never answers.
    test.use({ hasTouch: true, isMobile: async ({ browserName }, use) => use(browserName !== 'firefox'), viewport: PHONE });
    test('G40: words, letters, Clear, the sources’ line and each source link are 44 by 44 or more', async ({ page }) => {
      await visit(page, PHONE);
      const small = (selector: string) => page.locator(selector).evaluateAll((els) => els.filter((e) => e.checkVisibility()).map((e) => [e.textContent!.trim(), e.getBoundingClientRect()] as const).filter(([, r]) => r.width < 43.5 || r.height < 43.5).map(([t, r]) => `${t} ${Math.round(r.width)}x${Math.round(r.height)}`));
      expect(await small('#idx .w a, nav.az a')).toEqual([]);
      await page.locator('#arp a').tap();
      for (const d of await page.locator('.def:not([hidden]) summary').all()) await d.tap();
      expect(await page.locator('.def:not([hidden]) .src p a').count()).toBeGreaterThan(0);
      expect(await small('.def:not([hidden]) summary, .def:not([hidden]) .src p a')).toEqual([]);
      await type(page, 'ip');
      expect(await small('#clear, .hits .w a')).toEqual([]);
    });
  });

  test('G41: the wire goes while its word is under the field or off screen, and comes back', async ({ page }) => {
    await visit(page);
    await expect(page.locator('#wire')).toBeVisible();
    await page.locator('#arp a').evaluate((e) => scrollBy({ top: e.getBoundingClientRect().top - 40, behavior: 'instant' }));
    await expect(page.locator('#wire')).toBeHidden();
    await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
    await expect(page.locator('#wire')).toBeVisible();
    await page.locator('#udp a').click();
    await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
    await expect(page.locator('#wire')).toBeHidden();
  });

  test('G41: under reduced motion the wire is there at once', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await visit(page);
    await page.locator('#tcp a').click();
    expect(await page.locator('#wire path').evaluate((e) => [getComputedStyle(e).animationName, getComputedStyle(e).strokeDashoffset])).toEqual(['none', '0px']);
  });

  test('a letter’s link goes to its letter with a term open, by mouse and by Enter, and Back returns', async ({ page }) => {
    const errors = collectErrors(page);
    for (const [size, hash] of [[DESKTOP, ''], [PHONE, '#arp']] as const) {
      for (const letter of ['c', 't']) {
        for (const by of ['mouse', 'Enter']) {
          const at = `${size.width} ${letter} by ${by}`;
          await visit(page, size, hash);
          const link = page.locator(`nav.az a[href="#letter-${letter}"]`);
          if (by === 'mouse') await link.click();
          else {
            await link.focus();
            await page.keyboard.press('Enter');
          }
          await settledFrame(page);
          await settledFrame(page);
          await expect(page).toHaveURL(new RegExp(`#letter-${letter}$`));
          await expect
            .poll(
              () =>
                page.locator(`#letter-${letter}-h`).evaluate((h) => {
                  const r = h.getBoundingClientRect();
                  const field = document.querySelector('.find__bar')!.getBoundingClientRect().bottom;
                  return r.top >= Math.max(0, field) - 1 && r.bottom <= innerHeight ? 'in view' : `${Math.round(r.top)} under ${Math.round(field)}, window ${innerHeight}`;
                }),
              { message: at },
            )
            .toBe('in view');
          expect(await state(page), at).toMatchObject({ open: 1, name: 'ARP' });
          await go(page, 'goBack');
          await expect(page, at).toHaveURL(new RegExp(`/glossary${hash}$`));
          expect(await state(page), at).toMatchObject({ open: 1, name: 'ARP' });
        }
      }
    }
    expect(errors).toEqual([]);
  });

  test('G39 and G41: a definition scrolled past its name takes the wire with it, not across the header', async ({ page }) => {
    await visit(page, { width: 1000, height: 700 });
    await page.locator('#ack a').click();
    const def = page.locator('.pane .def');
    await def.evaluate((e) => e.querySelectorAll('details').forEach((d) => (d.open = true)));
    await def.evaluate((e) => e.scrollTo({ top: e.scrollHeight, behavior: 'instant' }));
    await settledFrame(page);
    expect(await def.evaluate((e) => e.querySelector('.def__name')!.getBoundingClientRect().bottom < e.getBoundingClientRect().top)).toBe(true);
    // Hidden, or else its far end stays inside the definition's box.
    const above = await page.evaluate(() => {
      const wire = document.querySelector<SVGElement>('#wire')!;
      if (getComputedStyle(wire).display === 'none') return 0;
      const top = document.querySelector('.pane .def')!.getBoundingClientRect().top;
      return Math.max(0, Math.round(top - wire.querySelector('path')!.getBoundingClientRect().top));
    });
    expect(above).toBe(0);
    await def.evaluate((e) => e.scrollTo({ top: 0, behavior: 'instant' }));
    await expect(page.locator('#wire')).toBeVisible();
  });

  for (const scheme of ['light', 'dark'] as const) {
    test(`G42: in ${scheme}, a definition over its pool and the underlined word keep their contrast`, async ({ page }) => {
      await page.emulateMedia({ colorScheme: scheme, reducedMotion: 'reduce' });
      for (const size of BOTH) {
        await visit(page, size);
        await type(page, 'browser');
        await page.locator('.def:not([hidden]) .def__text').first().scrollIntoViewIfNeeded();
        await settledFrame(page);
        expect(await lowContrast(page, '.def:not([hidden]) .def__name, .def:not([hidden]) .def__text, .def:not([hidden]) summary, .hits__what, .hits .w a'), `${size.width}`).toEqual([]);
      }
    });
  }
});

/** The words in `selector` whose contrast against the pixels really behind them is under AA: hide the text, photograph, read. */
async function lowContrast(page: Page, selector: string): Promise<string[]> {
  const texts = await page.locator(selector).evaluateAll((els) =>
    els.flatMap((el) => {
      const c = getComputedStyle(el);
      const range = document.createRange();
      range.selectNodeContents(el);
      return [...range.getClientRects()]
        .filter((r) => r.width > 4 && r.height > 8 && r.top >= 0 && r.bottom <= innerHeight && r.left >= 0 && r.right <= innerWidth)
        .filter((r) => el.contains(document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2)))
        .map((r) => ({ s: el.textContent!.slice(0, 24), col: c.color, size: parseFloat(c.fontSize), x: r.x, y: r.y, w: r.width, h: r.height }));
    }),
  );
  expect(texts.length).toBeGreaterThan(3);
  const style = await page.addStyleTag({ content: '*{color:transparent!important;-webkit-text-fill-color:transparent!important;text-decoration-color:transparent!important;caret-color:transparent!important;transition:none!important}' });
  const shot = (await page.screenshot({ scale: 'css' })).toString('base64');
  await style.evaluate((e) => (e as Element).remove());
  return page.evaluate(async ([shot, texts]) => {
    const image = new Image();
    image.src = `data:image/png;base64,${shot}`;
    await image.decode();
    const ctx = new OffscreenCanvas(image.width, image.height).getContext('2d', { willReadFrequently: true })!;
    ctx.drawImage(image, 0, 0);
    const lin = (v: number) => ((v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
    const lum = (r: number, g: number, b: number) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
    const probe = new OffscreenCanvas(1, 1).getContext('2d', { willReadFrequently: true })!;
    return (texts as { s: string; col: string; size: number; x: number; y: number; w: number; h: number }[]).flatMap((t) => {
      probe.fillStyle = t.col;
      probe.fillRect(0, 0, 1, 1);
      const [r, g, b] = probe.getImageData(0, 0, 1, 1).data;
      const fg = lum(r!, g!, b!);
      const d = ctx.getImageData(t.x, t.y + t.h * 0.2, Math.max(1, t.w), Math.max(1, t.h * 0.55)).data;
      const all: number[] = [];
      for (let k = 0; k < d.length; k += 16) {
        const bg = lum(d[k]!, d[k + 1]!, d[k + 2]!);
        all.push((Math.max(fg, bg) + 0.05) / (Math.min(fg, bg) + 0.05));
      }
      all.sort((p, q) => p - q);
      const worst = all[Math.floor(all.length * 0.03)]!;
      return worst < (t.size >= 24 ? 3 : 4.5) ? [`${worst.toFixed(2)} "${t.s}"`] : [];
    });
  }, [shot, texts] as const);
}

// ---------------------------------------------------------------- a term's definition in Learn

const terms = (page: Page) => page.getByRole('list', { name: 'Terms' });
const termButton = (page: Page, name: string) => terms(page).getByRole('button', { name, exact: true });

async function learn(page: Page, path = ICMP_LEARN): Promise<void> {
  await page.goto(path);
  await hydrated(page);
  await expect(kicker(page)).toHaveText(/Learn$/);
}
/** The definition a name's button controls. */
const definition = (page: Page, name: string) => page.locator('.explain__terms > li', { has: page.getByRole('button', { name, exact: true }) }).locator('.explain__def');
const rect = (page: Page, selector: string) => page.locator(selector).first().evaluate((e) => {
  const r = e.getBoundingClientRect();
  return [r.x, r.y, r.width, r.height].map((n) => Math.round(n * 10) / 10);
});

test.describe('Learn with definitions', () => {
  test.beforeEach(async ({}, testInfo) => {
    test.skip(!LEARN_PROJECTS.includes(testInfo.project.name), 'runs in the 1440 projects');
  });

  test('25: the nine ideas and the nine names are today’s, in order, each idea with its source numbers', async ({ page }) => {
    await learn(page);
    const rows = terms(page).locator('> li');
    await expect(rows).toHaveCount(9);
    for (const [i, [idea, name]] of NINE.entries()) {
      await expect(rows.nth(i).locator('.explain__idea')).toContainText(idea);
      expect((await rows.nth(i).locator('.explain__idea').evaluate((e) => e.firstChild?.textContent)) ?? '').toBe(idea);
      await expect(rows.nth(i).locator('.explain__term')).toHaveText(name);
      expect(await rows.nth(i).locator('.explain__marks a').count(), name).toBeGreaterThanOrEqual(2);
    }
    expect(await terms(page).locator('.explain__marks a').evaluateAll((as) => as.every((a) => /^\d+$/.test(a.textContent ?? '') && a.getAttribute('target') === '_blank'))).toBe(true);
  });

  test('26 and 27: the hint stands once right before the list; nine closed buttons, each controlling a hidden element', async ({ page }) => {
    await learn(page);
    await expect(page.getByText('Press a name for its definition.')).toHaveCount(1);
    expect(await page.locator('.explain__hint').evaluate((h) => h.nextElementSibling?.matches('ol.explain__terms'))).toBe(true);
    const buttons = terms(page).getByRole('button');
    await expect(buttons).toHaveCount(9);
    for (const [i, [, name]] of NINE.entries()) {
      const button = buttons.nth(i);
      await expect(button).toHaveText(name);
      await expect(button).toHaveAttribute('aria-expanded', 'false');
      const id = (await button.getAttribute('aria-controls'))!;
      await expect(page.locator(`#${id}`)).toBeHidden();
      expect(await page.locator(`#${id}`).evaluate((e) => e.hasAttribute('hidden'))).toBe(true);
    }
    await expect(page.locator('.explain__def-text:visible')).toHaveCount(0);
  });

  // Rows no approved entry ties (S12 §A.3): TCP's Duplicate ACK, SACK and FIN. The half about a lesson with no tied term at all is
  // `Explanation.test.tsx`'s (a fixture), since every ready lesson is to have a tie once the glossary is done.
  test('26: a row no entry ties has no attribute and no button, and its markup is today’s: an idea and a name', async ({ page }) => {
    await learn(page, TCP_LEARN);
    for (const name of ['Duplicate ACK', 'SACK', 'FIN']) {
      const row = terms(page).locator('> li', { has: page.locator('.explain__term', { hasText: new RegExp(`^${name}$`) }) });
      await expect(row).toHaveCount(1);
      const shape = await row.evaluate((li) => ({ attrs: li.getAttributeNames(), kids: [...li.children].map((c) => c.className), buttons: li.querySelectorAll('button').length }));
      expect(shape, name).toEqual({ attrs: [], kids: ['explain__idea', 'explain__term'], buttons: 0 });
    }
  });

  test('28: Ping opens to its definition and the sources named, and nothing else; again closes; Ping and Traceroute can both be open', async ({ page }) => {
    await learn(page);
    const ping = termButton(page, 'Ping');
    await ping.click();
    await expect(ping).toHaveAttribute('aria-expanded', 'true');
    const def = definition(page, 'Ping');
    await expect(def.locator('.explain__def-text')).toHaveText(PING_TEXT);
    await expect(def.locator('.explain__def-src')).toHaveText('Sources Microsoft ping, RFC 2151, Cisco ping and traceroute, Microsoft Azure TCP/IP tuning');
    await expect(def.locator('.explain__def-src a')).toHaveCount(0);
    expect(await def.evaluate((e) => [...e.children].map((c) => c.className))).toEqual(['explain__def-text', 'explain__def-src']);
    await expect(def.locator('a, button, input, select, textarea, [tabindex], [contenteditable]')).toHaveCount(0);
    await expect(def).not.toContainText('glossary');
    await expect(terms(page).getByRole('button', { expanded: true })).toHaveCount(1);
    await termButton(page, 'Traceroute').click();
    await expect(terms(page).getByRole('button', { expanded: true })).toHaveCount(2);
    await ping.click();
    await expect(ping).toHaveAttribute('aria-expanded', 'false');
    await expect(def).toBeHidden();
  });

  test('28: an open definition stays open through Practice and back; a reload closes all and saves nothing', async ({ page }) => {
    await learn(page);
    await page.evaluate(() => localStorage.setItem('seed', '1'));
    await termButton(page, 'Ping').click();
    const before = await page.evaluate(() => JSON.stringify(Object.entries(localStorage).sort()));
    await page.getByRole('button', { name: 'Next: Practice', exact: true }).click();
    await expect(kicker(page)).not.toHaveText(/Learn$/);
    await page.getByRole('button', { name: 'Previous step', exact: true }).click();
    await expect(kicker(page)).toHaveText(/Learn$/);
    await expect(termButton(page, 'Ping')).toHaveAttribute('aria-expanded', 'true');
    // The reader's visit is recorded by the console as before; opening a definition adds nothing of its own.
    const keys = (json: string) => (JSON.parse(json) as [string, string][]).map(([k]) => k).filter((k) => !k.includes('progress'));
    expect(keys(await page.evaluate(() => JSON.stringify(Object.entries(localStorage).sort())))).toEqual(keys(before));
    await page.reload();
    await hydrated(page);
    for (const b of await terms(page).getByRole('button').all()) await expect(b).toHaveAttribute('aria-expanded', 'false');
  });

  test('29: pressing the row on its words opens it; pressing a source number opens the source and not the definition', async ({ page, context }) => {
    await learn(page);
    const idea = terms(page).locator('> li').nth(0).locator('.explain__idea');
    const r = (await idea.boundingBox())!;
    await page.mouse.click(r.x + r.width / 2, r.y + 4);
    await expect(termButton(page, 'Echo request')).toHaveAttribute('aria-expanded', 'true');
    await termButton(page, 'Echo request').click();
    const popup = context.waitForEvent('page');
    await terms(page).locator('> li').nth(0).locator('.explain__marks a').first().click();
    await (await popup).close();
    await expect(termButton(page, 'Echo request')).toHaveAttribute('aria-expanded', 'false');
  });

  test('30: the ICMP lesson shows TTL’s IP sense only; the DNS lesson shows the DNS sense; its other rows are today’s', async ({ page }) => {
    await learn(page);
    await termButton(page, 'TTL').click();
    const def = definition(page, 'TTL');
    await expect(def.locator('.explain__def-sense')).toHaveText('In IP packets');
    await expect(def.locator('.explain__def-text')).toContainText('every IPv4 packet’s header');
    await expect(page.locator('body')).not.toContainText('In DNS, the TTL');
    await learn(page, '/how-the-internet-works/what-is-dns?step=6');
    await termButton(page, 'TTL').click();
    await expect(definition(page, 'TTL').locator('.explain__def-sense')).toHaveText('In DNS');
    await expect(definition(page, 'TTL').locator('.explain__def-text')).toContainText('In DNS, the TTL');
    await expect(page.locator('body')).not.toContainText('every IPv4 packet’s header');
  });

  test('31: Latency keeps the lesson’s name on the tape, and its definition is the entry Latency’s text (E2: read from /glossary)', async ({ page }) => {
    await page.goto('/glossary');
    const entryText = await page.locator('#def-latency .def__text').textContent();
    expect(entryText).toBeTruthy();
    await learn(page);
    await termButton(page, 'Latency (round-trip time)').click();
    const def = definition(page, 'Latency (round-trip time)');
    await expect(def.locator('.explain__def-text')).toHaveText(entryText!);
    await expect(def.getByRole('link')).toHaveCount(0);
  });

  test('32: a tied row has data-def and a button, a row no entry ties has neither and no min-height and keeps its 42.2px at 1440', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    // The DNS lesson: TTL is tied by the pilot; whatever else is tied, a row has a button exactly when it has data-def.
    await learn(page, '/how-the-internet-works/what-is-dns?step=6');
    const rows = await terms(page).locator('> li').evaluateAll((lis) => lis.map((li) => ({ def: li.getAttribute('data-def'), button: li.querySelector('button') !== null, min: getComputedStyle(li).minHeight, text: li.querySelector('.explain__term')?.textContent })));
    const tied = rows.filter((r) => r.def !== null);
    expect(tied.map((r) => r.text)).toContain('TTL');
    for (const r of rows) expect(r.button, r.text ?? '').toBe(r.def !== null);
    for (const r of rows.filter((x) => x.def === null)) expect(['0px', 'auto'], r.text ?? '').toContain(r.min);
    // A row no entry ties (TCP's Duplicate ACK): one line, 42.2px, as before any definition existed.
    await learn(page, TCP_LEARN);
    const untied = terms(page).locator('> li', { has: page.locator('.explain__term', { hasText: /^Duplicate ACK$/ }) });
    expect(await untied.getAttribute('data-def')).toBeNull();
    expect(await untied.evaluate((li) => getComputedStyle(li).minHeight)).toBe('0px');
    expect((await untied.boundingBox())!.height).toBeGreaterThan(41.7);
    expect((await untied.boundingBox())!.height).toBeLessThan(42.7);
  });

  test('33: no lesson links to the glossary: with all nine open no link reaches /glossary, and "in the glossary" is nowhere (E4: hrefs resolved)', async ({ page }) => {
    await learn(page);
    for (const b of await terms(page).getByRole('button').all()) await b.click();
    await expect(terms(page).getByRole('button', { expanded: true })).toHaveCount(9);
    // The console's links: the site's header, over it, has a Glossary link of its own.
    const links = await page.locator('.console a').evaluateAll((as) => as.map((a) => {
      const u = new URL(a.getAttribute('href') ?? '', location.href);
      return { href: a.getAttribute('href'), origin: u.origin === location.origin, path: u.pathname };
    }));
    expect(links.length).toBeGreaterThan(0);
    expect(links.filter((l) => l.origin && (l.path === '/glossary' || l.path.startsWith('/glossary/'))).map((l) => l.href)).toEqual([]);
    await expect(page.locator('body')).not.toContainText('in the glossary');
    // The Cloudflare sources whose address holds "glossary" are not this site's pages, and stay.
    expect(links.some((l) => !l.origin && /glossary/.test(l.href ?? ''))).toBe(true);
  });

  test('34: Tab reaches the button, Enter opens it and focus stays, the next Tab leaves the row (Latency’s first source number), Space toggles (E6)', async ({ page }) => {
    await learn(page);
    const ping = termButton(page, 'Ping');
    await ping.focus();
    await page.keyboard.press('Enter');
    await expect(ping).toHaveAttribute('aria-expanded', 'true');
    expect(await page.evaluate(() => document.activeElement?.textContent)).toBe('Ping');
    await page.keyboard.press('Tab');
    expect(await page.evaluate(() => {
      const row = document.activeElement!.closest('li');
      const ping = [...document.querySelectorAll('button.explain__term')].find((b) => b.textContent === 'Ping')!.closest('li')!;
      return { sameRow: row === ping, text: document.activeElement!.textContent, inLatency: row === ping.nextElementSibling };
    })).toEqual({ sameRow: false, text: '5', inLatency: true });
    await page.keyboard.press('Shift+Tab');
    await expect(ping).toBeFocused();
    await page.keyboard.press('Space');
    await expect(ping).toHaveAttribute('aria-expanded', 'false');
    // Tab from the last mark of Ping's row reaches Ping's button.
    await page.locator('.explain__terms > li').nth(2).locator('.explain__marks a').last().focus();
    await page.keyboard.press('Tab');
    await expect(ping).toBeFocused();
  });

  for (const size of [{ width: 1440, height: 900 }, { width: 375, height: 812 }]) {
    test(`35: with all nine open at ${size.width}, the window does not scroll and the panels stay where they were`, async ({ page }) => {
      await page.setViewportSize(size);
      await learn(page);
      const before = [await rect(page, '.console__explain'), await rect(page, '.console__stage')];
      for (const b of await terms(page).getByRole('button').all()) await b.click();
      await expect(terms(page).getByRole('button', { expanded: true })).toHaveCount(9);
      await page.locator('.console__explain').evaluate((e) => (e.scrollTop = e.scrollHeight));
      await settledFrame(page);
      expect(await page.evaluate(() => window.scrollY)).toBe(0);
      expect([await rect(page, '.console__explain'), await rect(page, '.console__stage')]).toEqual(before);
      expect(await page.locator('.console__explain').evaluate((e) => e.scrollWidth <= e.clientWidth)).toBe(true);
    });
  }

  test('35: the Explanation panel does not scroll sideways at 320, 768 by 1024 and 1024 by 768 with a definition open', async ({ page }) => {
    for (const size of [{ width: 320, height: 700 }, { width: 768, height: 1024 }, { width: 1024, height: 768 }]) {
      await page.setViewportSize(size);
      await learn(page);
      await termButton(page, 'Destination unreachable').click();
      const panel = page.locator('.console__explain');
      expect(await panel.evaluate((e) => e.scrollWidth <= e.clientWidth), `${size.width}`).toBe(true);
      expect((await pageOverflow(page)).sideways).toBe(0);
    }
  });

  test('28: an open definition ends 9px above the next row, at 1440 with a mouse', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await learn(page);
    await termButton(page, 'Ping').click();
    await expect(definition(page, 'Ping')).toHaveCSS('margin-bottom', '9px');
  });

  test.describe('as a touch screen at 375', () => {
    test.use({ hasTouch: true, isMobile: true, viewport: { width: 375, height: 812 } });
    test('36: the row’s first 44px is the button’s target, the list’s width', async ({ page }) => {
      await learn(page);
      // Packet loss's row is 61px at 375, so the point 46px down is inside the row but past the button's 44px target.
      const row = terms(page).locator('> li').nth(8);
      await row.evaluate((e) => e.scrollIntoView({ block: 'center' }));
      const r = (await row.boundingBox())!;
      const hits = (x: number, y: number) => page.evaluate(([px, py]) => { const el = document.elementFromPoint(px!, py!); return el?.closest('button.explain__term')?.textContent === 'Packet loss'; }, [x, y]);
      expect(await hits(r.x + 2, r.y + 43)).toBe(true);
      expect(await hits(r.x + r.width - 2, r.y + 1)).toBe(true);
      expect(await hits(r.x + 2, r.y + 46)).toBe(false);
    });
    test('28: an open definition ends 9px above the next row on a touch screen', async ({ page }) => {
      await learn(page);
      await termButton(page, 'Ping').click();
      await expect(definition(page, 'Ping')).toHaveCSS('margin-bottom', '9px');
    });
  });
});
