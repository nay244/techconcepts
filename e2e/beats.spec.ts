import { expect, test, type Page } from '@playwright/test';
import { paneText } from './pane-text';
import { figureSnapshot, kicker, playButton } from './support';

/**
 * The Network pane one beat at a time, in the built page (D31 to D35; prototypes/d31-cases.md, attack cases 3, 6, 8, 10,
 * 11 and 13). The page's clock is the test's, so a step is looked at moment by moment. Every size is set here.
 */
test.beforeEach(({}, info) => test.skip(info.project.name !== 'd1440-dark', 'sizes and themes are set in the test'));

/** Networking's lessons on this map (D34), and the steps of each. */
const NETWORKING: Record<string, number> = { router: 5, nat: 5, arp: 5, ports: 5, packets: 5, 'tcp-udp': 5, proxies: 5, vpn: 5 };
/** And those with a figure of their own (D35). Two lessons are DHCP: the other is on the map. */
const OWN: Record<string, number> = { 'dhcp, its own figure': 5, firewalls: 6, 'ip-address': 5, 'load-balancers': 5, 'mac-address': 5, 'osi-model': 10, subnetting: 6, switch: 5 };
const pathOf = (lesson: string): string => (lesson in NETWORKING || lesson in OWN ? `/networking/${lesson.split(',')[0]}` : `/how-the-internet-works/what-is-${lesson}`);

/** The page's clock is the test's from here on, and it stands: installed alone, it runs on with the real one, and a busy machine loses beats. */
async function stopClock(page: Page): Promise<void> {
  await page.clock.install({ time: 0 });
  await page.clock.pauseAt(1000);
}

/** Opens a step with the clock standing at its start; it plays as the clock is moved on. */
async function start(page: Page, lesson: string, step: number, [width, height]: readonly [number, number]): Promise<void> {
  await page.setViewportSize({ width, height });
  await page.goto(`${pathOf(lesson)}?step=${step}`);
  await page.evaluate(() => document.fonts.ready);
  await expect(async () => {
    if ((await page.locator('.beats').count()) === 0) await page.clock.runFor(50);
    await expect(page.locator('.beats')).toHaveCount(1, { timeout: 100 });
  }).toPass({ timeout: 60_000 });
}

/** The pane hears of its new size before this does, and is drawn again before the message comes round. The page's own frames stand with its clock. */
const redrawn = (page: Page): Promise<void> =>
  page.evaluate(
    () =>
      new Promise<void>((done) => {
        const { port1, port2 } = new MessageChannel();
        port1.onmessage = () => done();
        const size = new ResizeObserver(() => {
          size.disconnect();
          port2.postMessage(0);
        });
        size.observe(document.querySelector('.stage__figure')!);
      }),
  );

/** What runs into what in the pane, what leaves it, and what is cut in it, as it is now. */
const faults = (page: Page): Promise<string[]> =>
  page.evaluate(() => {
    const figure = document.querySelector('.stage__figure')!;
    const pane = figure.getBoundingClientRect();
    type Box = { is: string; group: string; l: number; t: number; r: number; b: number };
    const boxes: Box[] = [];
    // Of a line of type, what its letters take: the box of the line is taller by the space round them.
    const add = (el: Element, group: string, trim: number) => {
      let r = el.getBoundingClientRect();
      if (r.width === 0 || r.height === 0 || !el.checkVisibility({ visibilityProperty: true, opacityProperty: true })) return;
      // A drawing's text is measured by its letters' range: Firefox's box of the element itself is some px wider and taller than they are.
      // A layer the lesson does not draw has a range's box and none of its own, so this comes after the look above.
      if (el instanceof SVGElement) {
        const letters = document.createRange();
        letters.selectNodeContents(el);
        r = letters.getBoundingClientRect();
      }
      boxes.push({ is: el.textContent!.trim().slice(0, 24), group, l: r.left, t: r.top + trim, r: r.right, b: r.bottom - trim });
    };
    figure.querySelectorAll('.beats__kind, .beats__way, .beats__count, .beats__say').forEach((el, i) => add(el, `line ${i}`, 2));
    figure.querySelectorAll('.beats__has').forEach((el) => add(el, 'window', 0));
    figure.querySelectorAll(':is([class$="-call"], [class$="-call focus"]) text').forEach((el, i) => add(el, `name ${i}`, 3));
    figure.querySelectorAll('.beats__tag:not([data-taken])').forEach((el) => add(el, 'words', 0));
    const out: string[] = [];
    for (const b of boxes) if (b.l < pane.left - 1 || b.r > pane.right + 1 || b.t < pane.top - 1 || b.b > pane.bottom + 1) out.push(`out of the pane: ${b.is}`);
    boxes.forEach((a, i) => {
      for (const b of boxes.slice(i + 1)) if (Math.min(a.r, b.r) - Math.max(a.l, b.l) > 1 && Math.min(a.b, b.b) - Math.max(a.t, b.t) > 1) out.push(`${a.group} "${a.is}" and ${b.group} "${b.is}"`);
    });
    for (const el of figure.querySelectorAll('.beats__has, .beats__has > *, .beats__say')) {
      // What hides nothing has 2px: Firefox counts the room a font's letters have past a line that is lower than the font, or 2px into an end's padding.
      const slack = getComputedStyle(el).overflow === 'visible' ? 2 : 1;
      if (el.scrollHeight > el.clientHeight + slack || el.scrollWidth > el.clientWidth + slack) out.push(`cut: ${el.className}`);
    }
    // A sentence stands whole inside the band, all its lines and its count, and none of it is left out.
    const band = figure.querySelector('.beats__band')?.getBoundingClientRect();
    for (const el of figure.querySelectorAll('.beats__say, .beats__who')) {
      const range = document.createRange();
      range.selectNodeContents(el);
      for (const r of [el.getBoundingClientRect(), ...range.getClientRects()])
        // 2px above and below: a range's box of a line is the font's, which in Firefox passes a lower line by 1.5px each way.
        if (r.width > 0 && (r.top < band!.top - 2 || r.bottom > band!.bottom + 2 || r.right > band!.right + 2)) {
          out.push(`out of its band: ${el.textContent}`);
          break;
        }
    }
    const say = figure.querySelector('.beats__say');
    const count = figure.querySelector('.beats__count');
    if (say !== null && count !== null && count.getClientRects().length === 0 && getComputedStyle(say, '::after').content === 'none') out.push('no count');
    return out;
  });

/** What is wrong with a text of the pane, as `paneText` found it, in words. */
const textFaults = async (page: Page): Promise<string[]> => (await page.evaluate(paneText)).map(({ is, text, by, px }) => `${is}: "${text}", ${by}, ${px}px`);

/** Phones held upright and on their side, a tablet, and desktops: `paneText` was run on many more when it was written (prototypes/d32-beats.md, d33-beats.md, d34-beats.md). */
const SIZES = [[320, 568], [360, 640], [375, 667], [390, 664], [393, 852], [412, 915], [430, 932], [667, 331], [844, 390], [768, 1024], [1280, 720], [1440, 900]] as const;
/** And sizes where one was at fault: the narrowest names and windows, the smallest maps, and the rows and the page in the lowest windows. */
const ONCE = [[320, 478], [320, 640], [320, 720], [320, 800], [360, 650], [360, 800], [375, 570], [375, 812], [480, 600], [640, 360], [720, 450], [1100, 600], [1173, 719], [1180, 820], [1280, 800]] as const;
const ALL = [...SIZES, ...ONCE];
const LESSONS = { http: 5, tcp: 6, https: 6, tls: 6, ssh: 6, smtp: 6, pop3: 5, imap: 5, udp: 5, ip: 5, dns: 5, dhcp: 6, icmp: 6, ftp: 6, ...NETWORKING, ...OWN };
/** All but the first eight share the second list out, a half to every other lesson, and take two sizes a moment, to keep the run short. */
const SHARING = ['udp', 'ip', 'dns', 'dhcp', 'icmp', 'ftp', ...Object.keys(NETWORKING), ...Object.keys(OWN)];
for (const [lesson, steps] of Object.entries(LESSONS)) {
  const turn = SHARING.indexOf(lesson);
  const sizes = turn < 0 ? ALL : [...SIZES, ...ONCE.filter((_, i) => i % 2 !== turn % 2)];
  for (const half of [0, 1])
    test(`${lesson}: every text of the pane is whole and clear of every other, at ${sizes.length} sizes, ${half === 0 ? 'on the Overview and in the first steps' : 'in the last steps'}`, async ({ page }) => {
      // About a minute on a machine with nothing else to do.
      test.setTimeout(600_000);
      await stopClock(page);
      const found: string[] = [];
      // The step stands where the clock is, and the window goes through its sizes.
      const look = async (at: string, these: readonly (readonly [number, number])[]) => {
        for (const [width, height] of these) {
          await page.setViewportSize({ width, height });
          await redrawn(page);
          const wrong = async () => [...(await textFaults(page)), ...(await faults(page))];
          let now = await wrong();
          // A busy machine may draw it a moment later.
          for (let i = 0; i < 4 && now.length > 0; i += 1) {
            await new Promise((go) => setTimeout(go, 100));
            now = await wrong();
          }
          found.push(...now.map((fault) => `${at}, ${width}×${height}: ${fault}`));
        }
      };
      const still = () => page.addStyleTag({ content: '*, *::before, *::after { animation: none !important; transition: none !important; }' });
      if (half === 0) {
        await page.setViewportSize({ width: 1440, height: 900 });
        await page.goto(pathOf(lesson));
        await page.evaluate(() => document.fonts.ready);
        await expect(page.locator('.stage__figure[data-beats]')).toHaveCount(1, { timeout: 60_000 });
        await still();
        await expect(page.locator('.stage__figure [class$="-call"] text:visible').first()).toBeVisible();
        await look('Overview', sizes);
      }
      for (let step = 1 + half * 3; step <= (half === 0 ? 3 : steps); step += 1) {
        await start(page, lesson, step, SIZES[0]);
        await still();
        // Along the step, which is 21 s at the most, the sizes take turns, so the words are looked at all along their ways; then all at its end.
        for (let ms = 0, i = 0; ms < 21_000; ms += 700, i += 1) {
          await look(`step ${step}, ${ms} ms`, (turn < 0 ? [0, 7, 14, 21] : [0, 7]).map((n) => sizes[(n + i) % sizes.length]!));
          await page.clock.runFor(700);
        }
        await look(`step ${step}, its end`, sizes);
      }
      expect(found).toEqual([]);
    });
}

/**
 * The lesson's table grows under the pane, or its rows wrap or go. At a size the window is there or not, and beside the map or under
 * it, for the whole lesson, and within a step the map does not move. A phone on its side, and two tablets whose rows wrap.
 */
for (const [width, height] of [[844, 390], [1133, 744], [1194, 834]] as const)
  test(`at ${width}×${height} the pane does not rearrange itself while a lesson plays`, async ({ page }) => {
    test.setTimeout(600_000);
    // The table and the pane are the same without motion, and the clock has far less to do.
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await stopClock(page);
    const found: string[] = [];
    for (const [lesson, steps] of Object.entries(LESSONS)) {
      const places = new Set<string>();
      await start(page, lesson, 1, [width, height]);
      for (let step = 1; step <= steps; step += 1) {
        if (step > 1) await page.keyboard.press('ArrowRight');
        await expect(kicker(page)).toContainText(`Step ${step} of`);
        const maps: number[][] = [];
        for (let ms = 0; ms <= 21_000; ms += 1400) {
          await redrawn(page);
          const { map, place } = await page.evaluate(() => {
            const figure = document.querySelector('.stage__figure')!;
            const { x, y } = figure.getBoundingClientRect();
            const box = figure.querySelector('svg[data-figure]')!.getBoundingClientRect();
            const window = figure.querySelector('.beats__has');
            return { map: [box.x - x, box.y - y, box.width, box.height], place: `${window === null ? 'no window' : 'a window'}, ${figure.hasAttribute('data-side') ? 'beside' : 'under'}` };
          });
          // The figure's own draw-in still has a part of a pixel to go as the step starts.
          if (maps.length === 0 || map.some((v, i) => Math.abs(v - maps.at(-1)![i]!) > 1)) maps.push(map);
          places.add(place);
          await page.clock.runFor(1400);
        }
        if (maps.length > 1) found.push(`${lesson}, step ${step}: the map is at ${maps.map((m) => m.map(Math.round).join(' ')).join(', then ')}`);
      }
      if (places.size > 1) found.push(`${lesson}: ${[...places].join(', then ')}`);
    }
    expect(found).toEqual([]);
  });

test('HTTP, the connection: the words ride, the window takes the reply in before the log has it, and it never contradicts the line', async ({ page }) => {
  await stopClock(page);
  await start(page, 'http', 3, [1280, 720]);
  const seen: { words: string | null; say: string; has: string; rows: number }[] = [];
  for (let ms = 0; ms <= 14_000; ms += 100) {
    seen.push(
      await page.evaluate(() => {
        const tag = document.querySelector<HTMLElement>('.beats__tag');
        return {
          words: tag !== null && getComputedStyle(tag).visibility === 'visible' ? tag.textContent : null,
          say: document.querySelector('.beats__say')!.textContent!,
          has: document.querySelector('.beats__has')!.getAttribute('aria-label')!,
          rows: document.querySelectorAll('.console__log tbody tr:not(:has(td[data-idle]))').length,
        };
      }),
    );
    await page.clock.runFor(100);
  }
  expect([...new Set(seen.map((s) => s.words).filter((w) => w !== null))]).toEqual(['SYN', 'SYN-ACK', 'ACK']);
  const open = seen.findIndex((s) => s.has.includes('connection open'));
  expect(seen[open]).toMatchObject({ words: 'SYN-ACK', say: 'Accepts the connection.' });
  // The SYN-ACK's own row comes as its play ends, about a second later.
  const before = seen[open]!.rows;
  expect(seen.slice(open, open + 5).map((s) => s.rows)).toEqual(Array.from({ length: 5 }, () => before));
  expect(seen.at(-1)!.rows).toBe(before + 2);
  for (const s of seen) if (s.say.includes('is open')) expect(s.has).toContain('connection open');
});

test('a window resized in the middle of a ride: the words stay under the message, and the step ends on the same picture', async ({ page }) => {
  await stopClock(page);
  const end = async () => {
    await page.clock.runFor(22_000);
    return { map: await figureSnapshot(page), beats: await page.locator('.beats').innerHTML() };
  };
  await start(page, 'http', 4, [1280, 720]);
  const plain = await end();
  await start(page, 'http', 4, [1280, 720]);
  await page.clock.runFor(1900);
  for (const [width, height] of [[375, 667], [1280, 720]] as const) {
    await page.setViewportSize({ width, height });
    await expect(page.locator('.stage__figure')).toHaveAttribute('data-room', 'phone');
    await expect.poll(() => faults(page)).toEqual([]);
    const words = (await page.locator('.beats__tag').boundingBox())!;
    const message = await page.evaluate(() => {
      const [slab] = [...document.querySelectorAll<SVGGElement>('.stage__figure .nm-tag')].filter((g) => Number(getComputedStyle(g).opacity) > 0.5);
      const { x, y, width } = slab!.getBoundingClientRect();
      return { x, y, width };
    });
    expect(Math.abs(words.x + words.width / 2 - message.x - message.width / 2)).toBeLessThan(width < 500 ? 60 : 30);
    expect(words.y).toBeGreaterThan(message.y);
  }
  expect(await end()).toEqual(plain);
});

test('Firewalls: the line has each rule as it is read, then what the firewall decided, and the figure keeps its place', async ({ page }) => {
  await stopClock(page);
  await start(page, 'firewalls', 2, [1440, 900]);
  const said: string[] = [];
  for (let ms = 0; ms <= 16_000; ms += 100) {
    const now = await page.evaluate(() => ['.beats__kind', '.beats__way', '.beats__count'].map((c) => document.querySelector(c)!.textContent).join(' | '));
    if (said.at(-1) !== now) said.push(now);
    await page.clock.runFor(100);
  }
  expect(said).toEqual([
    'SSH 22 | Visitor to Web server | ',
    'Rule 1 | Checking | ',
    'Rule 1 | Doesn’t fit: wrong port | ',
    'Rule 2 | Checking | ',
    'Rule 2 | Doesn’t fit: wrong source | ',
    'Rule 3 | Checking | ',
    'Rule 3 | Fits → deny | ',
    'SSH 22 | Visitor to Web server | Denied · rule 3',
  ]);
});

test('on a figure of its own a step ends on the same picture however it is reached: played, played again, paused, at 2×, and without motion', async ({ page }) => {
  test.setTimeout(300_000);
  await stopClock(page);
  // In short turns: the page starts each beat in time of its own, which a long turn runs past. So a step of 20 s and eight beats takes longer here.
  const playOut = async () => {
    for (let ms = 0; ms < 28_000; ms += 700) await page.clock.runFor(700);
  };
  const end = async () => ({ figure: await figureSnapshot(page), beats: await page.locator('.beats').innerHTML() });
  for (const [lesson, step] of [['switch', 3], ['firewalls', 5], ['load-balancers', 3], ['osi-model', 8]] as const) {
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await start(page, lesson, step, [1440, 900]);
    await playOut();
    const played = await end();
    await page.locator('.cbtn--replay').click();
    await page.clock.runFor(2500);
    await page.locator('.cbtn--replay').click();
    await playOut();
    expect(await end(), `${lesson}, again`).toEqual(played);
    await page.getByRole('button', { name: /^Speed/ }).click();
    await playOut();
    await page.locator('.cbtn--replay').click();
    await playOut();
    expect(await end(), `${lesson}, at another speed`).toEqual(played);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await start(page, lesson, step, [1440, 900]);
    await playOut();
    expect(await end(), `${lesson}, without motion`).toEqual(played);
    // Play all begins at the first step, and Pause in the middle of a beat shows that step complete.
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await start(page, lesson, 1, [1440, 900]);
    await playOut();
    const first = await end();
    await playButton(page).click();
    await page.clock.runFor(2100);
    await expect(playButton(page)).toHaveAccessibleName('Pause');
    // OSI Model's first step is one note, which brings all it brings as it starts.
    if (lesson !== 'osi-model') expect(await end(), `${lesson}, in mid-beat`).not.toEqual(first);
    await playButton(page).click();
    await page.clock.runFor(700);
    await expect(playButton(page)).toHaveAccessibleName('Play all');
    expect(await end(), `${lesson}, paused`).toEqual(first);
  }
});

test('on a figure of its own smaller than it is drawn, the callouts have no lines to their places, and on the smallest pane there are none; the line starts at the top of its band, its tag in the drawing’s type', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await stopClock(page);
  await start(page, 'firewalls', 2, [1280, 800]);
  const shown = (of: string) => page.locator(`.stage__figure ${of}`).filter({ visible: true }).count();
  expect(await shown('.fw-name')).toBe(5);
  expect(await shown('.fw-call > :is(path, circle)')).toBe(0);
  await expect(page.locator('.beats__kind b')).toHaveCSS('font-size', '13px');
  await expect(page.locator('.beats__kind b')).toHaveCSS('font-family', /mono/i);
  await page.setViewportSize({ width: 320, height: 568 });
  await redrawn(page);
  expect(await shown('.fw-name')).toBe(0);
  // The band is as high as the lesson's longest sentence, and this one is shorter.
  await start(page, 'osi-model', 2, [1440, 900]);
  const [band, line] = [await page.locator('.beats__band').boundingBox(), await page.locator('.beats__line').boundingBox()];
  expect(line!.height).toBeLessThan(band!.height - 10);
  expect(Math.abs(line!.y - band!.y)).toBeLessThan(0.5);
});

test('on a figure of its own the device whose row it is has its name in the current colour', async ({ page }) => {
  await stopClock(page);
  for (const [lesson, step, name] of [['switch', 3, 'Printer'], ['load-balancers', 3, 'Server B'], ['dhcp, its own figure', 4, 'Laptop']] as const) {
    await start(page, lesson, step, [1440, 900]);
    const current = new Set<string>();
    for (let ms = 0; ms < 21_000; ms += 700) {
      const now = await page.evaluate(() => {
        const probe = document.createElement('i');
        probe.style.color = 'var(--here)';
        document.querySelector('.stage__figure')!.append(probe);
        const here = getComputedStyle(probe).color;
        probe.remove();
        return [...document.querySelectorAll('.stage__figure [class$="-call"] [class$="-name"], .stage__figure .focus [class$="-name"]')].filter((n) => getComputedStyle(n).fill === here).map((n) => n.firstChild!.textContent!.trim());
      });
      now.forEach((n) => current.add(n));
      await page.clock.runFor(700);
    }
    expect([...current], lesson).toContain(name);
  }
});

test('on a figure of its own no word beside it or in the line is under 12px, at any size', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await stopClock(page);
  const small = new Set<string>();
  // MAC Address marks the two halves of an address in its third step.
  for (const [lesson, step] of [...Object.keys(OWN).map((l) => [l, 2] as const), ['mac-address', 3] as const]) {
    await start(page, lesson, step, SIZES[0]);
    for (const [width, height] of [...ALL, [1366, 768] as const]) {
      await page.setViewportSize({ width, height });
      await redrawn(page);
      const found = await page.evaluate(() =>
        [...document.querySelectorAll('.stage__figure :is([class$="-call"], [class$="-call focus"]) text, .beats :is(b, span, p)')]
          // A callout that is not drawn has no box, and is still said to be visible.
          .filter((el) => el.getBoundingClientRect().width > 0 && el.checkVisibility({ visibilityProperty: true, opacityProperty: true }))
          .map((el) => [el.textContent, parseFloat(getComputedStyle(el).fontSize) * (el instanceof SVGGraphicsElement ? el.getScreenCTM()!.a : 1)] as const)
          .filter(([, size]) => size < 11.95)
          .map(([text, size]) => `${text} ${size.toFixed(1)}`),
      );
      found.forEach((f) => small.add(`${lesson}, ${width}×${height}: ${f}`));
    }
  }
  expect([...small]).toEqual([]);
});

test('without JavaScript the page has the plain map, whole, and none of the beats', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 1280, height: 720 }, baseURL });
  const page = await context.newPage();
  await page.goto(pathOf('http'));
  await expect(page.locator('.stage__figure svg[data-figure]')).toBeVisible();
  await expect(page.locator('.beats, .stage__figure[data-beats]')).toHaveCount(0);
  await context.close();
});

test('with the keyboard alone a step is reached, played again and left, and the pane takes no focus', async ({ page }) => {
  await stopClock(page);
  await start(page, 'tcp', 1, [1280, 720]);
  await page.keyboard.press('ArrowRight');
  await page.clock.runFor(21_000);
  await expect(page.locator('.beats__say')).toHaveText('Confirms that everything up to byte 120 arrived.');
  for (let i = 0; i < 60 && !(await page.evaluate(() => document.activeElement?.matches('.cbtn--replay') ?? false)); i += 1) {
    await page.keyboard.press('Tab');
    expect(await page.evaluate(() => document.activeElement?.closest('.stage__figure') === null)).toBe(true);
  }
  await page.keyboard.press('Enter');
  await page.clock.runFor(300);
  await expect(page.locator('.beats__tag')).toHaveText('BYTES 1–120');
  // On a button an arrow key is the button's own, so back is by its own button, two before Replay.
  for (let i = 0; i < 5 && !(await page.evaluate(() => document.activeElement?.getAttribute('aria-label')?.startsWith('Previous') ?? false)); i += 1) await page.keyboard.press('Shift+Tab');
  await page.keyboard.press('Enter');
  await page.clock.runFor(300);
  await expect(page.locator('.beats__tag')).toHaveText('SYN');
});

for (const theme of ['dark', 'light'] as const)
  test(`every word of the pane has a contrast of 4.5 or more, ${theme}`, async ({ page }) => {
    test.setTimeout(600_000);
    await page.emulateMedia({ colorScheme: theme });
    await stopClock(page);
    const low = new Set<string>();
    for (const [lesson, steps] of [['http', 5], ['tcp', 6], ['imap', 5], ['udp', 5], ['dhcp', 6], ['nat', 5], ['router', 5], ['vpn', 5], ['firewalls', 6], ['switch', 5], ['load-balancers', 5], ['mac-address', 5], ['subnetting', 6]] as const)
      for (let step = 1; step <= steps; step += 1) {
        await start(page, lesson, step, [1280, 720]);
        for (let ms = 0; ms < 21_000; ms += 3000) {
          const found = await page.evaluate(() => {
            const paint = document.createElement('canvas').getContext('2d', { willReadFrequently: true })!;
            const rgb = (color: string): number[] => {
              paint.clearRect(0, 0, 1, 1);
              paint.fillStyle = color;
              paint.fillRect(0, 0, 1, 1);
              return [...paint.getImageData(0, 0, 1, 1).data];
            };
            const light = (c: number[]) => {
              const [r, g, b] = c.slice(0, 3).map((v) => (v / 255 <= 0.04045 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4)) as [number, number, number];
              return 0.2126 * r + 0.7152 * g + 0.0722 * b;
            };
            const out: string[] = [];
            for (const el of document.querySelectorAll('.beats :is(b, span, dt, dd, i, mark, p, pre), .stage__figure :is([class$="-call"], [class$="-call focus"]) text')) {
              if (![...el.childNodes].some((n) => n.nodeType === 3 && n.textContent!.trim() !== '') || el.getClientRects().length === 0) continue;
              const style = getComputedStyle(el);
              if (style.visibility === 'hidden' || el.closest('[data-taken]')) continue;
              let under: Element | null = el;
              while (under !== null && rgb(getComputedStyle(under).backgroundColor)[3]! < 255) under = under.parentElement;
              const [a, b] = [light(rgb(el instanceof SVGElement ? style.fill : style.color)), light(rgb(under === null ? '#fff' : getComputedStyle(under).backgroundColor))];
              const ratio = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
              if (ratio < 4.5) out.push(`${el.className || el.tagName} "${el.textContent!.slice(0, 20)}" ${ratio.toFixed(2)}`);
            }
            return out;
          });
          found.forEach((f) => low.add(`${lesson} ${step}: ${f}`));
          await page.clock.runFor(3000);
        }
      }
    expect([...low]).toEqual([]);
  });
