import { expect, test, type Locator, type Page } from '@playwright/test';
import {
  SITE_PAGES,
  collectErrors,
  hydrated,
  kicker,
  lessonCard,
  logRows,
  moveBy,
  nextButton,
  open,
  pageOverflow,
  playButton,
  position,
  readyLessons,
  requireLessons,
  setSpeed,
  settledFrame,
  transitionsDone,
  viewSwitch,
} from './support';

/** The ready lessons, as the built track pages link to them. */
const LESSONS = readyLessons();
/** The ready lessons of Networking Concepts, the track with exam tags to filter by. */
const NETWORKING_LESSONS = LESSONS.filter((lesson) => lesson.path.startsWith('/networking/'));
/** Every page of the site: the six outside the lessons, then each ready lesson. */
const ALL_PAGES = [...SITE_PAGES, ...LESSONS.map((lesson) => ({ name: lesson.slug, path: lesson.path }))];

/** Where every Start button leads: the first lesson of the first track. */
const START_PATH = '/how-the-internet-works/what-is-http';

/** What Home says to anyone, a first visit or a returning one: it reads no progress. */
async function expectHomeAsFirstVisit(page: Page): Promise<void> {
  const main = page.locator('main');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('You press Enter. Then what?');
  await expect(main.locator('.last').getByRole('link', { name: 'Open lesson 1', exact: true })).toHaveAttribute('href', START_PATH);
  await expect(main.getByRole('link', { name: 'See all 14 lessons', exact: true })).toHaveAttribute('href', '/tracks#how-the-internet-works');
  await expect(main.getByRole('link', { name: 'See all 20 lessons', exact: true })).toHaveAttribute('href', '/tracks#networking');
  await expect(main.getByRole('link', { name: /continue|resume|pick up where|watch again|where you left/i })).toHaveCount(0);
  await expect(main).not.toContainText(/You’re on|lessons done|in progress/i);
}
const INTERNET_TRACK = '/how-the-internet-works';
const INTERNET_PARTS = ['Loading a web page', 'Getting the data there', 'Behind the scenes', 'Email', 'Files and remote control', 'The seal'];
/** The lesson Home shows from the inside, and links into at each of its parts. */
const OSI_PATH = '/networking/osi-model';
/** Every lesson the track lists, ready or not, in the order it lists them. */
/** The Tracks page's panels, one per track, in Home's order. */
const trackPanels = (page: Page) => page.locator('main article.panel');
const panelOf = (page: Page, id: string) => page.locator(`main article.panel#${id}`);
const headerTracksLink = (page: Page) => page.getByRole('navigation', { name: 'Site' }).getByRole('link', { name: 'Lessons', exact: true });
/** The track page's route: every lesson the track lists, ready or not, as a stop in its part, in order. */
const routeStops = (page: Page) => page.locator('main .route .route-stage li.stop');
const readyStops = (page: Page) => page.locator('main .route li.stop:not(.stop--soon)');
const soonStops = (page: Page) => page.locator('main .route li.stop--soon');
const stageTitles = (page: Page) => page.locator('main .route .route-stage h2');
/** The track page's side column: the strip's words and the up-next card's button. */
const stripWords = (page: Page) => page.locator('main .side .strip__w');
const sideButton = (page: Page) => page.locator('main .side .upnext__btn');
/** A stop's status words: Not started, In progress, ✓ Done or Not ready yet. */
const stateOf = (stop: Locator) => stop.locator('.stop__k');

/** Walks a lesson with the forward button to its last position, its last Practice ("Next lesson"), where it counts as finished. */
async function finishLesson(page: Page, path: string): Promise<void> {
  await open(page, path);
  // Stops at the last Practice: the kicker reads "Practice" and the forward button's name starts "Next lesson".
  for (let i = 0; i < 400 && !(await position(page)).atEnd; i += 1) {
    await moveBy(page, () => nextButton(page).click());
  }
  await expect(kicker(page)).toContainText('Practice');
}

// The desktop projects run this block and the phone project the next, by its @phone tag (playwright.config.ts).
test.describe('desktop', () => {
  requireLessons(LESSONS);

  test('the share image has its description: og:image:alt once, straight after og:image, on a page of every template', async ({ page }) => {
    const words = 'TechConcepts. See how technology really works. A home router with its lid lifted, one message lit on the board inside.';
    // Home, the tracks page, a track, About, a lesson, and the 404 page.
    for (const path of ['/', '/tracks', '/networking', '/about', '/networking/dhcp', '/this-page-does-not-exist']) {
      await page.goto(path);
      await hydrated(page);
      await expect(page.locator('meta[property="og:image:alt"]'), path).toHaveCount(1);
      await expect(page.locator('meta[property="og:image"] + meta[property="og:image:alt"]'), path).toHaveAttribute('content', words);
    }
  });

  test.describe('Home', () => {
    test('Home: one heading, the bar, and Open lesson 1 opens the first lesson', async ({ page }) => {
      await open(page, '/');
      await expect(page).toHaveTitle('TechConcepts: you press Enter, then what?');
      await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
      await expectHomeAsFirstVisit(page);
      await page.locator('main .last').getByRole('link', { name: 'Open lesson 1', exact: true }).click();
      await expect(page).toHaveURL(new RegExp(`${START_PATH}$`));
      await expect(kicker(page)).toHaveText('Overview');
    });

    test('Home: every lesson row opens its lesson, with no exam tags, and the checked sentence links its two sections', async ({ page }) => {
      await open(page, '/');
      const main = page.locator('main');
      const hrefs = await main.locator('.rows a, .flow a').evaluateAll((links) => links.map((a) => a.getAttribute('href')!));
      expect(hrefs).toHaveLength(13);
      for (const href of hrefs) expect(LESSONS.map((l) => l.path), href).toContain(href);
      await expect(main).not.toContainText(/Network\+|Security\+|CCNA/i);
      await expect(main.locator('.trace a[href^="https://www.rfc-editor.org/"]')).toHaveText(['Read section 3.4', 'section 15.3.1']);
      await expect(main.getByRole('link', { name: 'How a lesson is made and checked', exact: true })).toHaveAttribute('href', '/about#facts');
    });

    test('Home: a returning visitor gets the same page', async ({ page }) => {
      const dhcp = LESSONS.find((lesson) => lesson.slug === 'dhcp')!;
      await open(page, dhcp.path);
      await moveBy(page, () => nextButton(page).click());
      await open(page, '/');
      await expectHomeAsFirstVisit(page);
    });
  });

  test('on a desktop the lesson shows its three parts at once, and the phone tabs are not there', async ({ page }) => {
    await open(page, LESSONS.find((l) => l.slug === 'dhcp')!.path);
    await expect(page.locator('.console__tabs')).toBeHidden();
    await expect(page.locator('.console__track')).toBeVisible();
    await expect(page.locator('.console__explain')).toBeVisible();
    await expect(page.locator('.console__log')).toBeVisible();
  });

  test('the lesson page shows no stamp (2.97): its Learn numbers its sources, and each claim opens the place it cites', async ({ page }) => {
    const osi = LESSONS.find((l) => l.slug === 'osi-model')!;
    await open(page, osi.path);
    await expect(page.locator('.stamp')).toHaveCount(0);
    await expect(page.locator('.console__top')).not.toContainText(/Checked|Not checked yet/);

    await page.getByRole('navigation', { name: 'This lesson' }).getByRole('button', { name: 'Learn', exact: true }).click();
    await expect(kicker(page)).toHaveText('Learn');
    const words = page.locator('.console__explain');
    // The sources are at the foot of Learn, in view without opening Go deeper, with no stamp over them.
    const foot = words.locator('.explain__foot');
    await expect(foot.locator('.stamp')).toHaveCount(0);
    const listed = foot.locator('ol.explain__sources > li');
    const count = await listed.count();
    expect(count).toBe(6);
    await expect(listed.first().getByRole('link')).toHaveAttribute('href', /^https:\/\/www\.itu\.int\//);
    // The first claim's number is 1, and it opens a page of that document, in a new tab.
    const marks = words.getByRole('link', { name: /^Source \d+: / });
    await expect(marks.first()).toHaveText('1');
    await expect(marks.first()).toHaveAttribute('href', /^https:\/\/www\.itu\.int\/.*#page=\d+$/);
    await expect(marks.first()).toHaveAttribute('target', '_blank');
    // Every number in the words is one the list has.
    const numbers = (await marks.allTextContents()).map(Number);
    expect(numbers.length).toBeGreaterThan(10);
    expect(Math.max(...numbers)).toBeLessThanOrEqual(count);
    expect(new Set(numbers).size).toBeGreaterThan(1);
  });

  test('the skip link is the first stop on every page, and reaches the main region', async ({ page }) => {
    for (const { path } of ALL_PAGES) {
      await open(page, path);
      await page.keyboard.press('Tab');
      const skip = page.getByRole('link', { name: 'Skip to the page' });
      await expect(skip, path).toBeFocused();
      await page.keyboard.press('Enter');
      await expect(page, path).toHaveURL(/#main$/);
      // The next stop after the jump is inside the main region.
      await page.keyboard.press('Tab');
      expect(await page.evaluate(() => document.activeElement?.closest('main#main') !== null), path).toBe(true);
    }
  });

  test('Home, Tracks, the track pages and About show no time figure', async ({ page }) => {
    for (const path of ['/', '/tracks', INTERNET_TRACK, '/networking', '/about', '/glossary']) {
      await open(page, path);
      await expect(page.locator('body')).not.toContainText(/\b\d+ ?min\b|\bminutes\b|one sitting|Short guided/i);
    }
  });

  test('the header’s Lessons link and the footer’s open /tracks on every page; Lessons is current on /tracks and the pages under it', async ({ page }) => {
    // Every page has the site header; a lesson has no footer (one screen) and is inside the Lessons section, so "true".
    for (const { path } of ALL_PAGES) {
      await open(page, path);
      await expect(headerTracksLink(page), path).toHaveAttribute('href', '/tracks');
      const isLesson = LESSONS.some((l) => l.path === path);
      if (isLesson) await expect(page.getByRole('contentinfo'), path).toHaveCount(0);
      else await expect(page.getByRole('contentinfo').getByRole('link', { name: 'Lessons', exact: true }), path).toHaveAttribute('href', '/tracks');
      // "page" only where the link is this very page; on a track page, inside the Lessons section, it is "true".
      const current = path === '/tracks' ? 'page' : path === '/networking' || path === INTERNET_TRACK || isLesson ? 'true' : null;
      if (current) await expect(headerTracksLink(page), path).toHaveAttribute('aria-current', current);
      else await expect(headerTracksLink(page), path).not.toHaveAttribute('aria-current');
    }
    await open(page, '/');
    await headerTracksLink(page).click();
    await expect(page).toHaveURL(/\/tracks$/);
  });

  test("the header's theme button switches the theme, saves it, and names the theme it switches to", async ({ page }) => {
    await open(page, '/');
    const html = page.locator('html');
    const before = (await html.getAttribute('data-theme')) === 'light' ? 'light' : 'dark';
    const after = before === 'dark' ? 'light' : 'dark';
    const button = page.locator('.site-head .theme-toggle');
    await expect(button).toHaveAccessibleName(`Switch to ${after} theme`);
    await button.click();
    await expect(html).toHaveAttribute('data-theme', after);
    await expect(button).toHaveAccessibleName(`Switch to ${before} theme`);
    expect(await page.evaluate(() => window.localStorage.getItem('techconcepts:theme'))).toBe(after);
    // The choice holds on the next page, where the button is wired afresh.
    await open(page, '/about');
    await expect(html).toHaveAttribute('data-theme', after);
    await expect(page.locator('.site-head .theme-toggle')).toHaveAccessibleName(`Switch to ${before} theme`);
  });

  test('the header links are Lessons, Glossary and About', async ({ page }) => {
    for (const { path } of ALL_PAGES) {
      await open(page, path);
      const nav = page.getByRole('navigation', { name: 'Site', exact: true });
      await expect(nav.getByRole('link'), path).toHaveText(['Lessons', 'Glossary', 'About']);
      expect(await nav.getByRole('link').evaluateAll((as) => as.map((a) => a.getAttribute('href'))), path).toEqual(['/tracks', '/glossary', '/about']);
    }
  });

  test('Glossary is current ("page") on /glossary and nowhere else', async ({ page }) => {
    for (const { path } of ALL_PAGES) {
      await open(page, path);
      const link = page.getByRole('navigation', { name: 'Site', exact: true }).getByRole('link', { name: 'Glossary', exact: true });
      if (path === '/glossary') await expect(link, path).toHaveAttribute('aria-current', 'page');
      else await expect(link, path).not.toHaveAttribute('aria-current');
    }
  });

  test('the footer lists Lessons, Glossary and About, and Glossary opens /glossary', async ({ page }) => {
    for (const { path } of SITE_PAGES) {
      await open(page, path);
      const links = page.getByRole('contentinfo').getByRole('link');
      expect(await links.evaluateAll((as) => as.map((a) => a.getAttribute('href'))), path).toEqual(['/tracks', '/glossary', '/about']);
    }
    await open(page, '/');
    await page.getByRole('contentinfo').getByRole('link', { name: 'Glossary', exact: true }).click();
    await expect(page).toHaveURL(/\/glossary$/);
  });

  test.describe('Tracks page', () => {
    test("Tracks: How the Internet Works then Networking then A+, each panel id'd for Home's links", async ({ page }) => {
      await open(page, '/tracks');
      await expect(page).toHaveTitle('Tracks · TechConcepts');
      await expect(page.getByRole('heading', { level: 1 })).toHaveText('Pick a track');
      await expect(page.locator('main')).toContainText('Each track is a set of short visual lessons, taken in order.');
      expect(await trackPanels(page).evaluateAll((panels) => panels.map((p) => p.id))).toEqual(['how-the-internet-works', 'networking', 'comptia-a-plus']);
      await expect(trackPanels(page).getByRole('heading', { level: 2 })).toHaveText(['How the Internet Works', 'Networking Concepts', 'CompTIA A+']);
      // A track's name links to its page; A+ has no page yet.
      await expect(panelOf(page, 'how-the-internet-works').getByRole('heading', { level: 2 }).getByRole('link')).toHaveAttribute('href', INTERNET_TRACK);
      await expect(panelOf(page, 'networking').getByRole('heading', { level: 2 }).getByRole('link')).toHaveAttribute('href', '/networking');
      await expect(panelOf(page, 'comptia-a-plus').getByRole('heading', { level: 2 }).getByRole('link')).toHaveCount(0);
      for (const id of ['how-the-internet-works', 'networking']) {
        await expect(panelOf(page, id).getByRole('link', { name: 'See the whole track', exact: true }), id).toHaveAttribute('href', `/${id}`);
      }

      // The order to take the tracks in is said before the cards, in the head, and points a newcomer at the first two (D18).
      const order = page.locator('main .tp-head__words p').nth(1);
      await expect(order).toHaveText(
        'New to IT? Start with How the Internet Works, then go deeper with Networking Concepts. Every lesson is Watch, Learn, then Practice.',
      );
      await expect(order.getByRole('link', { name: 'How the Internet Works', exact: true })).toHaveAttribute('href', '#how-the-internet-works');
      await expect(order.getByRole('link', { name: 'Networking Concepts', exact: true })).toHaveAttribute('href', '#networking');
      await expect(page.locator('main .outro')).toHaveCount(0);
      await expect(page.locator('main em')).toHaveCount(0);

      // Home's links land each panel clear of the sticky header, once any smooth scroll has settled.
      await open(page, '/tracks#networking');
      const measure = () =>
        page.evaluate(() => {
          const panel = document.querySelector('#networking .cs-tab')!.getBoundingClientRect();
          const head = document.querySelector('.site-head')!.getBoundingClientRect();
          return { y: window.scrollY, panelTop: panel.top, headBottom: head.bottom };
        });
      await expect
        .poll(async () => {
          const a = await measure();
          await page.waitForTimeout(120);
          const b = await measure();
          return a.y === b.y && b.y > 0;
        }, { message: '#networking settles' })
        .toBe(true);
      const at = await measure();
      expect(at.panelTop, "the Networking card's tab is below the header").toBeGreaterThanOrEqual(at.headBottom);

      await panelOf(page, 'networking').getByRole('heading', { level: 2 }).getByRole('link').click();
      await expect(page).toHaveURL(/\/networking$/);
    });

    test('Tracks: first visit says Start and First lesson, the strip reads "0 of 20 lessons done"', async ({ page }) => {
      await open(page, '/tracks');
      const internet = panelOf(page, 'how-the-internet-works');
      const networking = panelOf(page, 'networking');
      await expect(internet.locator('.strip__w')).toHaveText('0 of 14 lessons done');
      await expect(networking.locator('.strip__w')).toHaveText('0 of 20 lessons done');
      await expect(internet.locator('.strip__sq i')).toHaveCount(14);
      await expect(networking.locator('.strip__sq i')).toHaveCount(20);
      // A first visit has no square marked current.
      await expect(page.locator('main .strip__sq i[data-state="current"]')).toHaveCount(0);

      const firstNetworking = NETWORKING_LESSONS[0]!.path;
      for (const [panel, first] of [
        [internet, START_PATH],
        [networking, firstNetworking],
      ] as const) {
        await expect(panel.locator('.upnext .btn')).toHaveText('Start');
        await expect(panel.locator('.upnext .btn')).toHaveAttribute('href', first);
        // On a first visit the box says "First lesson": "Start here" is the first track's tab, and means the track.
        await expect(panel.locator('.upnext__k')).toHaveText('First lesson');
        await expect(panel.locator('.upnext__n')).toHaveText('Lesson 01');
        await expect(panel.locator('.upnext')).not.toHaveText(/Start here/);
        await expect(panel.locator('.upnext .lm-svg')).toHaveCount(0);
      }
      await expect(page.locator('main .cs-tab').first()).toHaveText('Start here');
      await expect(internet.locator('.upnext__t')).toHaveText('HTTP');
      await expect(internet.locator('.upnext__s')).toHaveText('Asking for web pages');
      // Nothing on the page offers to go on from somewhere.
      await expect(page.getByRole('link', { name: /continue|resume/i })).toHaveCount(0);
      await expect(page.locator('main')).not.toContainText(/Last opened|Up next|%/);

      await networking.locator('.upnext .btn').click();
      await expect(page).toHaveURL(new RegExp(`${firstNetworking}$`));
      await expect(kicker(page)).toHaveText('Overview');
    });

    test('Tracks: A+ is Not ready yet with no lesson link', async ({ page }) => {
      await open(page, '/tracks');
      const aplus = panelOf(page, 'comptia-a-plus');
      await expect(aplus.getByRole('heading', { level: 2 })).toHaveText('CompTIA A+');
      await expect(aplus).toContainText('Hardware, operating systems, networking and troubleshooting, mapped to the A+ exam objectives.');
      await expect(aplus.locator('.cs-tab')).toHaveText('Not ready yet');
      await expect(aplus.locator('.trk__soon')).toHaveText('Lesson 1 is being written. Each lesson will follow the A+ exam objectives.');
      await expect(page.locator('main')).not.toContainText('Coming soon');
      await expect(page.locator('main')).not.toContainText('Lessons on the way');
      await expect(aplus.locator('.btn, .panel__off, .next')).toHaveCount(0);
      // No link and no control anywhere in the panel, and no strip: A+ has no lessons yet.
      await expect(aplus.locator('a, button, [tabindex]')).toHaveCount(0);
      await expect(aplus.locator('.strip')).toHaveCount(0);
    });
  });

  test.describe('Track page', () => {
    test('Track page: Networking lists 20 stops in its parts, all ready, OSI Model first, the card says First lesson and Start', async ({ page }) => {
      await open(page, '/networking');
      await expect(page).toHaveTitle('Networking Concepts · TechConcepts');
      await expect(page.getByRole('heading', { level: 1 })).toHaveText('Networking Concepts');
      // No word of the title is picked out in a colour.
      await expect(page.locator('h1 em')).toHaveCount(0);

      // Every lesson is a stop inside its part, and each part counts its own stops.
      await expect(routeStops(page)).toHaveCount(20);
      for (const stage of await page.locator('main .route .route-stage').all()) {
        const n = await stage.locator('li.stop').count();
        await expect(stage.locator('.route-stage__count')).toHaveText(`${n} ${n === 1 ? 'lesson' : 'lessons'}`);
      }
      await expect(readyStops(page)).toHaveCount(20);
      await expect(readyStops(page).locator('h3')).toHaveText(['OSI Model', 'Packets', 'IP Address', 'MAC Address', 'Switch', 'ARP', 'Subnetting', 'Router', 'DHCP', 'Ports', 'TCP/UDP', 'NAT', 'DNS', 'HTTP', 'HTTPS', 'TLS/SSL', 'Firewalls', 'Proxies', 'Load Balancers', 'VPN']);
      // The four lessons Networking shares with the tour link to Networking's own pages.
      await expect(lessonCard(page, 'what-is-dns').locator('h3 a')).toHaveAttribute('href', '/networking/what-is-dns');
      await expect(soonStops(page)).toHaveCount(0);

      // A first visit: OSI Model is the first ready stop, Not started, and its name is its one link; the route has no button.
      const first = readyStops(page).first();
      await expect(first.locator('h3')).toHaveText('OSI Model');
      await expect(stateOf(first)).toHaveText('Not started');
      await expect(first.locator('h3 a')).toHaveAttribute('href', OSI_PATH);
      await expect(first.locator('a')).toHaveCount(1);
      await expect(page.locator('main .route .btn')).toHaveCount(0);
      await expect(page.locator('main .side .upnext__k')).toHaveText('First lesson');
      await expect(sideButton(page)).toHaveText('Start');
      await expect(sideButton(page)).toHaveAttribute('href', OSI_PATH);
      await expect(stripWords(page)).toHaveText('0 of 20 lessons done');

      // Gone: the cover, the counts, the exam chips and Clear my progress. Nothing on the page is a button.
      await expect(page.locator('main .cover, main .stats, main .toolbar')).toHaveCount(0);
      await expect(page.locator('main button')).toHaveCount(0);

      // After the last stop, the way to the gentler track; the line about lessons still to come is shown only while one is not ready.
      await expect(page.locator('main .route__end')).toHaveText('New to IT? How the Internet Works is the gentler start.');
      await expect(page.locator('main .route__end a')).toHaveAttribute('href', INTERNET_TRACK);
    });

    test('Track page: every ready stop says its lesson is checked, with the day', async ({ page }) => {
      await open(page, '/networking');
      await expect(lessonCard(page, 'osi-model').locator('.stamp')).toHaveText(/^Checked \d{1,2} [A-Z][a-z]{2} \d{4}$/);
      for (const lesson of NETWORKING_LESSONS) {
        await expect(lessonCard(page, lesson.slug).locator('.stamp'), lesson.slug).toHaveText(/^Checked \d{1,2} [A-Z][a-z]{2} \d{4}$/);
      }
      await expect(page.locator('main .route li.stop:not(.stop--soon) .stamp')).toHaveCount(NETWORKING_LESSONS.length);
      await expect(page.locator('main .route li.stop--soon .stamp')).toHaveCount(0);
    });

    test('Track page: How the Internet Works has six parts and 14 stops, none with a drawing', async ({ page }) => {
      await open(page, INTERNET_TRACK);
      await expect(page).toHaveTitle('How the Internet Works · TechConcepts');
      await expect(page.getByRole('heading', { level: 1 })).toHaveText('How the Internet Works');
      await expect(page.locator('h1 em')).toHaveCount(0);
      await expect(stageTitles(page)).toHaveText(INTERNET_PARTS);

      await expect(routeStops(page)).toHaveCount(14);
      await expect(soonStops(page)).toHaveCount(0);
      // No lesson drawing on the page (2.106): the only svg in a stop is the stamp's tick.
      for (const stop of await readyStops(page).all()) {
        await expect(stop.locator('svg:not(.stamp svg)')).toHaveCount(0);
        await expect(stop.locator('svg')).toHaveCount(1);
      }
      await expect(page.locator('main svg.name-tile, main .nt-full')).toHaveCount(0);
      // The side column starts with HTTP.
      await expect(sideButton(page)).toHaveText('Start');
      await expect(sideButton(page)).toHaveAttribute('href', START_PATH);
      await expect(stripWords(page)).toHaveText('0 of 14 lessons done');

      // Every lesson is ready, so the closing line only points on to Networking.
      await expect(page.locator('main .route__end')).toHaveText('Ready for more? Networking Concepts goes deeper.');
      await expect(page.locator('main .route__end a')).toHaveAttribute('href', '/networking');
    });

    test("Track page: at 1440×900 the window scrolls to the last stop, and the up-next button stays on screen, clear of the header, and does not move once stuck", async ({ page }) => {
      await page.setViewportSize({ width: 1440, height: 900 });
      await open(page, '/networking');
      const buttonBox = async () => (await sideButton(page).boundingBox())!;
      const headFoot = async () => (await page.locator('header.site-head').boundingBox())!.y + (await page.locator('header.site-head').boundingBox())!.height;
      expect(await buttonBox(), 'the side column has a button').not.toBeNull();
      // The window scrolls (the route no longer has a box of its own), and a wheel over the side column moves it.
      expect((await pageOverflow(page)).down, 'the page is longer than the window').toBeGreaterThan(0);
      await expect(page.locator('main .routebox')).toHaveCount(0);
      expect(await page.evaluate(() => getComputedStyle(document.querySelector('main .side')!).position)).toBe('sticky');
      const side = (await page.locator('main .side').boundingBox())!;
      await page.mouse.move(side.x + 40, side.y + 200);
      await page.mouse.wheel(0, 150);
      await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(0);
      await page.evaluate(() => window.scrollTo(0, 0));
      await settledFrame(page);

      // From the top to the end in steps of at most 150px: the button is wholly on screen below the header at every step,
      // and from the first step past 16px until the last stop is in view its top does not change.
      const max = await page.evaluate(() => document.documentElement.scrollHeight - window.innerHeight);
      let stuck: number | null = null;
      let last = false;
      const steps = Array.from({ length: Math.ceil(max / 150) + 1 }, (_, i) => Math.min(i * 150, max));
      for (const y of steps) {
        await page.evaluate((to) => window.scrollTo(0, to), y);
        await settledFrame(page);
        await transitionsDone(page);
        const box = await buttonBox();
        const view = page.viewportSize()!;
        expect(box.y, `y ${y}: top clear of the header`).toBeGreaterThanOrEqual((await headFoot()) - 1);
        expect(box.y + box.height, `y ${y}: foot on screen`).toBeLessThanOrEqual(view.height);
        const lastStopIn = await routeStops(page).last().evaluate((el) => el.getBoundingClientRect().bottom <= window.innerHeight);
        if (y > 16 && !lastStopIn && !last) {
          stuck ??= box.y;
          expect(Math.abs(box.y - stuck), `y ${y}: the button has not moved`).toBeLessThanOrEqual(1);
        }
        if (lastStopIn) last = true;
      }
      expect(stuck, 'the button stuck at some step').not.toBeNull();
      await expect(routeStops(page).last()).toBeInViewport();
      await expect(page.locator('header.site-head')).toBeInViewport();
    });

    test("Track page: where the screen is 700px tall the side column sticks; below that it scrolls with the page, and in one column it does not stick", async ({ page }) => {
      const position = (size: { width: number; height: number }) =>
        page.setViewportSize(size).then(() => open(page, '/networking')).then(() => page.evaluate(() => getComputedStyle(document.querySelector('main .side')!).position));
      expect(await position({ width: 1440, height: 700 })).toBe('sticky');
      expect(await position({ width: 1440, height: 699 })).toBe('static');
      expect(await position({ width: 1024, height: 650 })).toBe('static');
      expect(await position({ width: 1280, height: 720 })).toBe('sticky');
      expect(await position({ width: 1023, height: 900 })).toBe('static');
    });

    test("Track page: at 1280×720 and 1024×700 the up-next button is in view, with no lesson drawing on the card", async ({ page }) => {
      for (const size of [{ width: 1280, height: 720 }, { width: 1024, height: 700 }]) {
        await page.setViewportSize(size);
        for (const path of ['/networking', INTERNET_TRACK]) {
          await open(page, path);
          await expect(page.locator('main .side .side-now__art, main .side svg'), path).toHaveCount(0);
          await expect(sideButton(page), path).toBeInViewport({ ratio: 1 });
          expect(await page.evaluate(() => window.scrollY), path).toBe(0);
        }
      }
    });

    test('Track page: ?for=network-plus lists every lesson, no error', async ({ page }) => {
      const errors = collectErrors(page);
      await open(page, '/networking?for=network-plus');
      await expect(page.getByRole('heading', { level: 1 })).toHaveText('Networking Concepts');
      await expect(routeStops(page)).toHaveCount(20);
      await expect(readyStops(page)).toHaveCount(NETWORKING_LESSONS.length);
      await expect(page.locator('main button')).toHaveCount(0);
      expect(errors).toEqual([]);
    });

    test('Track page: breadcrumb Tracks goes to /tracks', async ({ page }) => {
      await open(page, '/networking');
      const crumbs = page.getByRole('navigation', { name: 'Breadcrumb' });
      await expect(crumbs).toHaveText(/^Tracks\s*\/\s*Networking Concepts$/);
      expect(((await crumbs.textContent()) ?? '').split('/')).toHaveLength(2);
      await expect(crumbs.locator('[aria-current="page"]')).toHaveText('Networking Concepts');
      await crumbs.getByRole('link', { name: 'Tracks', exact: true }).click();
      await expect(page).toHaveURL(/\/tracks$/);
    });

    test('the old lesson address forwards to the track', async ({ page }) => {
      for (const path of ['/networking/how-the-internet-works', '/networking/how-the-internet-works?step=7', '/networking/how-the-internet-works/']) {
        await page.goto(path);
        await expect(page, path).toHaveURL(/\/how-the-internet-works$/);
        await expect(page.getByRole('heading', { level: 1 }), path).toHaveText('How the Internet Works');
      }
    });
  });

  test('About counts a lesson two tracks list once: 30 lessons ready', async ({ page }) => {
    await open(page, '/about');
    await expect(page.locator('.stats > div', { has: page.locator('dt', { hasText: 'lessons ready' }) }).locator('dd')).toHaveText('30');
  });

  test.describe('lessons Networking shares with the tour', () => {
    test('a shared lesson under /networking/ counts in Networking: Lesson 13 of 20, the tour copy 6 of 14', async ({ page }) => {
      await open(page, '/networking/what-is-dns');
      // At 1440 the lesson's place is the track column's head, and the track's lessons are the column (no "All 20 lessons" button).
      await expect(page.getByText('Lesson 13 of 20', { exact: true })).toBeVisible();
      await expect(page.locator('.console__track nav [aria-current="page"]')).toContainText('DNS');
      await expect(page.getByRole('link', { name: /Tracks/ }).first()).toBeVisible();
      await expect(page.locator('a[href="/networking"]').first()).toBeVisible();
      await open(page, '/how-the-internet-works/what-is-dns');
      await expect(page.getByText('Lesson 6 of 14', { exact: true })).toBeVisible();
    });

    test('Up next follows the track the lesson is read in', async ({ page }) => {
      await open(page, '/networking/subnetting?step=99');
      await expect(page.getByRole('link', { name: /Router/ }).filter({ has: page.locator('svg') }).first()).toHaveAttribute('href', '/networking/router');
      await open(page, '/networking/dhcp?step=99');
      await expect(page.getByRole('link', { name: /Ports/ }).filter({ has: page.locator('svg') }).first()).toHaveAttribute('href', '/networking/ports');
      // D12's three, and batch 3's: OSI Model → Packets → IP Address → MAC Address → Switch → ARP, and Ports → TCP/UDP → NAT.
      for (const [from, to, name] of [['osi-model', 'packets', /Packets/], ['packets', 'ip-address', /IP Address/], ['ip-address', 'mac-address', /MAC Address/], ['mac-address', 'switch', /Switch/], ['switch', 'arp', /ARP/], ['ports', 'tcp-udp', /TCP\/UDP/], ['tcp-udp', 'nat', /NAT/]] as const) {
        await open(page, `/networking/${from}?step=99`);
        await expect(page.getByRole('link', { name }).filter({ has: page.locator('svg') }).first()).toHaveAttribute('href', `/networking/${to}`);
      }
      await open(page, '/networking/what-is-tls?step=99');
      await expect(page.getByRole('link', { name: /Firewalls/ }).first()).toHaveAttribute('href', '/networking/firewalls');
      await open(page, '/how-the-internet-works/what-is-tls?step=99');
      await expect(page.getByText('the last lesson of this track')).toBeVisible();
      await expect(page.locator('a[href="/networking/firewalls"]')).toHaveCount(0);
      // The Up next chain runs firewalls → proxies → load-balancers → vpn; VPN is the track's last lesson (stop 20).
      await open(page, '/networking/firewalls?step=99');
      await expect(page.getByRole('link', { name: /Proxies/ }).first()).toHaveAttribute('href', '/networking/proxies');
      await open(page, '/networking/proxies?step=99');
      await expect(page.getByRole('link', { name: /Load Balancers/ }).first()).toHaveAttribute('href', '/networking/load-balancers');
      await open(page, '/networking/load-balancers?step=99');
      await expect(page.getByRole('link', { name: /VPN/ }).first()).toHaveAttribute('href', '/networking/vpn');
      await open(page, '/networking/vpn?step=99');
      await expect(page.getByText('the last lesson of this track')).toBeVisible();
    });

    test('the old Networking addresses for them are gone', async ({ page }) => {
      for (const slug of ['dns', 'tls', 'http-https']) {
        const response = await page.goto(`/networking/${slug}`);
        expect(response?.status(), slug).toBe(404);
      }
    });

    test('progress is by lesson: finishing DNS in the tour counts it in Networking, and opening it there makes Networking the last track', async ({ page }) => {
      await finishLesson(page, '/how-the-internet-works/what-is-dns');
      await open(page, '/networking');
      await expect(stripWords(page)).toHaveText('1 of 20 lessons done');
      await expect(stateOf(lessonCard(page, 'what-is-dns'))).toHaveText('✓ Done');
      await open(page, '/networking/what-is-dns');
      const stored = await page.evaluate(() => Object.entries(window.localStorage).map(([k, v]) => `${k}=${v}`).join('\n'));
      expect(stored).toMatch(/"lastTrack":\s*"networking"/);
    });
  });

  test('finishing DHCP shows ✓ Done on the track and 1 of 20 done on Tracks, leaves Home as it was, and Reset progress on About clears them', async ({ page }) => {
    const dhcp = LESSONS.find((lesson) => lesson.slug === 'dhcp');
    expect(dhcp, 'DHCP is a ready lesson').toBeDefined();
    await finishLesson(page, dhcp!.path);

    await open(page, '/networking');
    const card = lessonCard(page, 'dhcp');
    await expect(stateOf(card)).toHaveText('✓ Done');
    // The stop's one link is the lesson's name, to the lesson as a finished lesson's record leads (the button is the card's, which goes on to the next lesson).
    await expect(card.locator('a')).toHaveCount(1);
    await expect(card.locator('h3 a')).toHaveAttribute('href', new RegExp(`^${dhcp!.path}(\\?step=\\d+)?$`));
    await expect(card.locator('.btn')).toHaveCount(0);
    await expect(sideButton(page)).toHaveText('Start');
    await expect(stripWords(page)).toHaveText('1 of 20 lessons done');

    await open(page, '/');
    // Home shows no progress: a returning visitor sees the same page as a first visit.
    await expectHomeAsFirstVisit(page);

    // On Tracks, Networking's strip counts DHCP done, and its panel moves on to the next lesson not done; How the
    // Internet Works still reads as a first visit.
    await open(page, '/tracks');
    const networking = panelOf(page, 'networking');
    await expect(networking.locator('.strip__w')).toHaveText('1 of 20 lessons done');
    await expect(networking.locator('.strip__sq i[data-state="done"]')).toHaveCount(1);
    await expect(networking.locator('.upnext__k')).toHaveText('Up next');
    // The next lesson is the first ready one in the track's order that is not done: here, the first that is not DHCP.
    const nextUp = NETWORKING_LESSONS.find((lesson) => lesson.slug !== 'dhcp')!;
    await expect(networking.locator('.upnext__t')).toHaveText(nextUp.title);
    await expect(networking.locator('.upnext .btn')).toHaveText('Start');
    await expect(networking.locator('.upnext .btn')).toHaveAttribute('href', nextUp.path);
    await expect(panelOf(page, 'how-the-internet-works').locator('.strip__w')).toHaveText('0 of 14 lessons done');
    await expect(panelOf(page, 'how-the-internet-works').locator('.upnext__k')).toHaveText('First lesson');

    // Clearing progress lives on About now; the track page reads as a first visit after it.
    await open(page, '/about');
    await page.getByRole('button', { name: 'Reset progress' }).click();
    await page.getByRole('button', { name: 'Reset', exact: true }).click();
    await expect(page.locator('.a-reset [role="status"]')).toHaveText('Progress cleared');
    await open(page, '/networking');
    await expect(stateOf(card)).toHaveText('Not started');
    await expect(stripWords(page)).toHaveText('0 of 20 lessons done');

    await open(page, '/');
    await expectHomeAsFirstVisit(page);
    await open(page, '/tracks');
    await expect(panelOf(page, 'networking').locator('.strip__w')).toHaveText('0 of 20 lessons done');
    await expect(panelOf(page, 'networking').locator('.upnext__k')).toHaveText('First lesson');
  });

  test('progress saved before this update still shows, then moves to the new record', async ({ page }) => {
    // One goto first, then seed: an init script would put the old record back on every navigation.
    await page.goto('/');
    const v1 = JSON.stringify({
      version: 1,
      lastLesson: 'networking/dhcp',
      lessons: { 'networking/dhcp': { status: 'finished', furthestPosition: 7, lastOpened: '2026-11-06T10:00:00.000Z' } },
    });
    await page.evaluate((value) => window.localStorage.setItem('techconcepts:v1', value), v1);

    await open(page, '/networking');
    await expect(stateOf(lessonCard(page, 'dhcp'))).toHaveText('✓ Done');

    await open(page, '/networking/subnetting?step=1');
    await expect
      .poll(() => page.evaluate(() => JSON.parse(window.localStorage.getItem('techconcepts:v2') ?? '{}').lessons?.subnetting?.status))
      .toBe('in-progress');
    expect(await page.evaluate(() => window.localStorage.getItem('techconcepts:v1'))).toBeNull();
    const v2 = JSON.parse((await page.evaluate(() => window.localStorage.getItem('techconcepts:v2')))!);
    expect(v2.lessons.dhcp.status).toBe('finished');
    expect(v2.lastTrack).toBe('networking');
  });

  test('a visitor partway through the old lesson keeps their place', async ({ page }) => {
    // One goto first, then seed: an init script would put the old record back on every navigation.
    await page.goto('/');
    const old = JSON.stringify({
      version: 2,
      lessons: { 'how-the-internet-works': { status: 'in-progress', furthestPosition: 30, lastOpened: '2026-11-06T11:00:00.000Z' } },
      lastLesson: 'how-the-internet-works',
      lastTrack: 'networking',
    });
    await page.evaluate((value) => window.localStorage.setItem('techconcepts:v2', value), old);

    // Step 30 of the old lesson was step 4 of UDP: HTTP, HTTPS and TCP before it are finished.
    await open(page, INTERNET_TRACK);
    for (const slug of ['what-is-http', 'what-is-https', 'what-is-tcp']) await expect(stateOf(lessonCard(page, slug)), slug).toHaveText('✓ Done');
    await expect(stateOf(lessonCard(page, 'what-is-udp'))).toHaveText('In progress');
    await expect(stateOf(lessonCard(page, 'what-is-ip'))).toHaveText('Not started');
    await expect(stripWords(page)).toHaveText('3 of 14 lessons done');
    // The side card goes on where they were, and the route marks UDP's stop. The page draws no lesson figure.
    await expect(page.locator('main .side .upnext__t')).toHaveText('UDP');
    await expect(page.locator('main svg.name-tile')).toHaveCount(0);
    await expect(sideButton(page)).toHaveText('Continue');
    await expect(sideButton(page)).toHaveAttribute('href', '/how-the-internet-works/what-is-udp?step=4');
    await expect(lessonCard(page, 'what-is-udp')).toHaveClass(/\bstop--now\b/);

    // Tracks goes on where they were too: How the Internet Works' panel continues UDP; Networking counts HTTP and HTTPS done, as they are its lessons too.
    await open(page, '/tracks');
    const internet = panelOf(page, 'how-the-internet-works');
    await expect(internet.locator('.strip__w')).toHaveText('3 of 14 lessons done');
    await expect(internet.locator('.upnext .btn')).toHaveText('Continue');
    await expect(internet.locator('.upnext .btn')).toHaveAttribute('href', '/how-the-internet-works/what-is-udp?step=4');
    await expect(internet.locator('.upnext__k')).toHaveText('Up next');
    await expect(internet.locator('.upnext__n')).toHaveText('Lesson 04');
    await expect(internet.locator('.upnext__t')).toHaveText('UDP');
    await expect(internet.locator('.strip__sq i[data-state="current"]')).toHaveCount(1);
    // HTTP and HTTPS are also Networking's lessons, and progress is by lesson, so Networking counts them done (E6).
    await expect(panelOf(page, 'networking').locator('.strip__w')).toHaveText('2 of 20 lessons done');
    await expect(panelOf(page, 'networking').locator('.upnext .btn')).toHaveText('Start');

    // Home says nothing of where they are.
    await open(page, '/');
    await expectHomeAsFirstVisit(page);
  });

  test('About states where progress lives, credits the inspirations and the kit, and resets', async ({ page }) => {
    // Some progress to reset: one step into DHCP.
    const dhcp = LESSONS.find((lesson) => lesson.slug === 'dhcp')!;
    await open(page, dhcp.path);
    await moveBy(page, () => nextButton(page).click());

    await open(page, '/about');
    await expect(page).toHaveTitle('About · TechConcepts');
    await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
    const privacy = page.locator('#privacy');
    await expect(privacy).toContainText('saved only in this browser, on this device, and never sent to a server');
    const saved = privacy.getByRole('table', { name: 'What the site remembers' });
    await expect(saved.getByRole('row', { name: /Which lessons you started and finished/ })).toContainText('This browser only');
    await expect(saved.getByRole('row', { name: /Light or dark theme/ })).toContainText('This browser only');
    await expect(saved.getByRole('row', { name: /Your Practice answers/ })).toContainText('Not saved at all');
    // The e2e build has no analytics token, so there is no sentence about analytics.
    await expect(page.locator('main')).not.toContainText('page views');

    const credits = page.locator('#credits');
    await expect(credits).toContainText('Protocol Explorer');
    await expect(credits).toContainText('TryHackMe');
    await expect(credits).toContainText('Anatomy, an open-source isometric kit by wheresryan22, used under the MIT licence');
    await expect(credits).toContainText('Atkinson Hyperlegible Next and Atkinson Hyperlegible Mono');

    await page.getByRole('button', { name: 'Reset progress' }).click();
    await expect(page.getByRole('group', { name: 'Reset all progress on this device?' })).toBeFocused();
    await page.getByRole('button', { name: 'Reset', exact: true }).click();
    await expect(page.locator('.a-reset [role="status"]')).toHaveText('Progress cleared');
    await expect(page.getByRole('button', { name: 'Reset progress' })).toBeFocused();

    await open(page, '/');
    await expectHomeAsFirstVisit(page);
  });

  test('/does-not-exist serves the 404 page, with the site header and footer', async ({ page }) => {
    const response = await page.goto('/does-not-exist');
    expect(response?.status()).toBe(404);
    await hydrated(page);
    await expect(page).toHaveTitle('Page not found · TechConcepts');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText("That page isn't here");
    const main = page.locator('main');
    await expect(main.getByRole('link', { name: 'Go to Home', exact: true })).toHaveAttribute('href', '/');
    await expect(main.getByRole('link', { name: 'See the tracks', exact: true })).toHaveAttribute('href', '/tracks');
    // The page says what the number means, and points at the lesson it comes from.
    await expect(main).toContainText('The server is working, but it has nothing at this address.');
    await expect(main.getByRole('link', { name: 'Lesson 1, HTTP', exact: true })).toHaveAttribute('href', START_PATH);
    // The figure is the page's picture of it: a panel of ports with port 404 unlinked.
    await expect(main.getByRole('img', { name: /Port 404 is empty and its light is off/ })).toBeVisible();
    await expect(page.locator('header.site-head')).toBeVisible();
    await expect(page.locator('footer.site-foot')).toBeVisible();
  });

  test('no page carries an analytics script without a token', async ({ page }) => {
    for (const { path } of ALL_PAGES) {
      await page.goto(path);
      await expect(page.locator('script[src*="cloudflareinsights"], script[data-cf-beacon]'), path).toHaveCount(0);
    }
  });

  test('no page scrolls sideways, at the top or at the bottom', async ({ page }) => {
    for (const { path } of ALL_PAGES) {
      await open(page, path);
      expect((await pageOverflow(page)).sideways, `${path} at the top`).toBe(0);
      await page.evaluate(() => window.scrollTo(0, (document.scrollingElement ?? document.documentElement).scrollHeight));
      expect((await pageOverflow(page)).sideways, `${path} at the bottom`).toBe(0);
    }
  });
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test("no page shows the header's theme toggle, which needs JavaScript to work", async ({ page }) => {
    for (const { path } of ALL_PAGES) {
      await page.goto(path);
      await expect(page.locator('.site-head .theme-toggle'), path).toHaveCount(1);
      await expect(page.locator('.site-head .theme-toggle'), path).toBeHidden();
    }
  });

  test('every lesson is listed, each with one link, and the first ready one says First lesson and Start', async ({ page }) => {
    await page.goto('/networking');
    // Each part, each stop and each ready lesson's link shows, with nothing left to filter or clear.
    expect(NETWORKING_LESSONS.length).toBeGreaterThan(0);
    await expect(routeStops(page)).toHaveCount(20);
    for (const stop of await routeStops(page).all()) await expect(stop).toBeVisible();
    for (const stage of await page.locator('main .route-stage').all()) await expect(stage).toBeVisible();
    for (const lesson of NETWORKING_LESSONS) {
      await expect(lessonCard(page, lesson.slug), lesson.title).toBeVisible();
      await expect(lessonCard(page, lesson.slug).locator('h3 a'), lesson.title).toHaveAttribute('href', lesson.path);
    }
    // The server render is a first visit: the first ready stop's link and the side card's button go to the first lesson.
    const first = readyStops(page).first();
    await expect(first.locator('a')).toHaveCount(1);
    await expect(first.locator('h3 a')).toHaveAttribute('href', NETWORKING_LESSONS[0]!.path);
    await expect(page.locator('main .side .upnext__k')).toHaveText('First lesson');
    await expect(sideButton(page)).toHaveText('Start');
    await expect(sideButton(page)).toHaveAttribute('href', NETWORKING_LESSONS[0]!.path);
    // No control is left that cannot work.
    await expect(page.locator('button:visible')).toHaveCount(0);
  });

  test('Home’s five steps read as a list, with their messages', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('main .step:visible h2')).toHaveCount(5);
    await expect(page.locator('main .said:visible li')).toHaveCount(await page.locator('main .said li').count());
    await expect(page.locator('main .ctl')).toBeHidden();
  });
});

test.describe('phone', { tag: '@phone' }, () => {
  requireLessons(LESSONS);

  for (const { name, path } of SITE_PAGES) {
    test(`${path} loads and scrolls with no errors`, async ({ page }) => {
      const errors = collectErrors(page);
      const response = await page.goto(path);
      expect(response?.status()).toBe(name === '404' ? 404 : 200);
      await hydrated(page);
      await page.waitForLoadState('load');
      const height = await page.evaluate(() => (document.scrollingElement ?? document.documentElement).scrollHeight);
      expect(height, 'the page is taller than the screen').toBeGreaterThan(page.viewportSize()!.height);

      // A wheel scroll moves the page, and the page can be scrolled to its end.
      await page.mouse.move(100, 400);
      await page.mouse.wheel(0, 600);
      await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(0);
      await page.evaluate(() => window.scrollTo(0, (document.scrollingElement ?? document.documentElement).scrollHeight));
      await settledFrame(page);
      const end = await page.evaluate(() => window.scrollY + window.innerHeight);
      expect(end).toBeGreaterThanOrEqual(height - 1);
      await page.evaluate(() => window.scrollTo(0, 0));
      await settledFrame(page);
      expect(errors).toEqual([]);
    });
  }

  // ---------------------------------------------------------------- the lesson on a phone (docs/direction.md §7)

  /** Where a part of the console is on screen, or null when it is not shown. */
  const boxOf = (page: Page, selector: string) =>
    page.locator(selector).evaluate((el) => {
      const style = getComputedStyle(el);
      if (style.display === 'none' || style.visibility === 'hidden') return null;
      const b = el.getBoundingClientRect();
      return { top: Math.round(b.top), bottom: Math.round(b.bottom), height: Math.round(b.height) };
    });
  const tab = (page: Page, name: 'Explain' | 'Log' | 'Table' | 'Rules' | 'Bits') => page.getByRole('group', { name: 'Show', exact: true }).getByRole('button', { name, exact: true });

  /** The row of stops under the scene (D19): a press goes to the place and keeps the tab that is open. */
  const stop = (page: Page, name: string | RegExp) => page.getByRole('navigation', { name: 'This lesson' }).getByRole('button', { name });

  for (const lesson of LESSONS) {
    test(`${lesson.path} fits one phone screen: the scene on top, the controls at the bottom, and no page scroll`, async ({ page }) => {
      const errors = collectErrors(page);
      const response = await page.goto(lesson.path);
      expect(response?.status()).toBe(200);
      await hydrated(page);
      await page.waitForLoadState('load');
      const screen = page.viewportSize()!;
      const overflow = await pageOverflow(page);
      expect(overflow.down, 'the page is no taller than the screen').toBeLessThanOrEqual(1);
      expect(overflow.sideways, 'the page is no wider than the screen').toBeLessThanOrEqual(1);

      // The scene is in the top half, at least a quarter of the screen tall; under the header (69px), the bar (36px) and the
      // view switch (40px), so its top is at most 145px (D19).
      const scene = (await boxOf(page, '.console__scene'))!;
      expect(scene.top).toBeLessThanOrEqual(145);
      expect(scene.bottom).toBeLessThan(screen.height * 0.5);
      expect(scene.height).toBeGreaterThan(screen.height * 0.25);
      // Back, Play and Next are at the foot of the screen, each big enough for a thumb.
      const controls = (await boxOf(page, '.console__controls'))!;
      expect(controls.bottom).toBe(screen.height);
      for (const button of await page.locator('.console__controls button').all()) expect((await button.boundingBox())!.height).toBeGreaterThanOrEqual(44);
      // One part shows under the tabs, the words first; the other two wait.
      await expect(tab(page, 'Explain')).toHaveAttribute('aria-pressed', 'true');
      expect(await boxOf(page, '.console__explain')).not.toBeNull();
      expect(await boxOf(page, '.console__track')).toBeNull();
      expect(await boxOf(page, '.console__log')).toBeNull();
      await expect(kicker(page)).toBeVisible();
      expect(errors).toEqual([]);
    });
  }

  test('a lesson on a phone: the tabs show the words, the log and the table, a stop goes to its place and keeps the tab, and the scene never moves', async ({ page }) => {
    const dhcp = LESSONS.find((l) => l.slug === 'dhcp')!;
    await open(page, dhcp.path);
    const sceneAt = async () => (await boxOf(page, '.console__scene'))!.top;
    const top = await sceneAt();
    // Three parts for every lesson (the Steps tab's job is the stops row's), and a third for the lesson's own table (D2).
    await expect(page.getByRole('group', { name: 'Show', exact: true }).getByRole('button')).toHaveText(['Explain', 'Log', 'Table']);

    await stop(page, /^Step 2, DHCP Offer/).click();
    await expect(tab(page, 'Explain')).toHaveAttribute('aria-pressed', 'true');
    await expect(kicker(page)).toHaveText('Watch · Step 2 of 5');
    await expect(page.locator('.top__where')).toBeVisible();
    await expect(page.locator('.top__where')).toHaveText('Step 2 of 5');
    expect(await sceneAt()).toBe(top);

    // Next works from the foot of the screen whichever part is showing, and the log fills.
    await tab(page, 'Log').click();
    expect(await boxOf(page, '.console__log')).not.toBeNull();
    await moveBy(page, () => nextButton(page).click());
    await expect(page.locator('.top__where')).toHaveText('Step 3 of 5');
    await expect(logRows(page).first()).toBeVisible();
    // A row is a stacked entry: its cells sit inside the screen's width, each with its column's name.
    const row = logRows(page).first();
    expect((await row.boundingBox())!.width).toBeLessThanOrEqual(page.viewportSize()!.width);
    expect(await row.locator('td[data-label]').first().evaluate((td) => getComputedStyle(td, '::before').content)).toMatch(/^"[A-Z]/);
    await expect(page.getByRole('table', { name: 'Event log' }).getByRole('row').first()).toBeAttached();
    expect(await sceneAt()).toBe(top);
    expect((await pageOverflow(page)).down).toBeLessThanOrEqual(1);
  });

  test('a lesson on a phone: in Learn the scene gives way to the words, which scroll inside themselves', async ({ page }) => {
    const dhcp = LESSONS.find((l) => l.slug === 'dhcp')!;
    await open(page, dhcp.path);
    const watching = (await boxOf(page, '.console__scene'))!.height;
    await stop(page, 'Learn').click();
    await expect(kicker(page)).toHaveText('Learn');
    await expect.poll(async () => (await boxOf(page, '.console__scene'))!.height).toBeLessThan(watching * 0.7);
    const words = page.locator('.console__explain');
    expect(await words.evaluate((el) => el.scrollHeight > el.clientHeight)).toBe(true);
    expect((await pageOverflow(page)).down).toBeLessThanOrEqual(1);
    // The controls are still at the foot.
    expect((await boxOf(page, '.console__controls'))!.bottom).toBe(page.viewportSize()!.height);
  });

  test('a lesson on a phone: no stamp at the foot of Learn; the numbered sources are, with nothing wider than the screen', async ({ page }) => {
    const osi = LESSONS.find((l) => l.slug === 'osi-model')!;
    await open(page, osi.path);
    await expect(page.locator('.stamp')).toHaveCount(0);
    await stop(page, 'Learn').click();
    const foot = page.locator('.console__explain .explain__foot');
    await foot.scrollIntoViewIfNeeded();
    await expect(page.locator('.stamp')).toHaveCount(0);
    await expect(foot.locator('ol.explain__sources > li').first()).toBeVisible();
    expect(await page.locator('.console__explain').evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(true);
    expect((await pageOverflow(page)).down).toBeLessThanOrEqual(1);
  });

  // ---------------------------------------------------------------- D2: the leftovers (prototypes/d2-lesson-phone.md)

  const bySlug = (slug: string) => LESSONS.find((l) => l.slug === slug)!;
  /** The drawing's height while watching, and while reading Learn or Practice on OSI Model (D2's measurements), by screen height. */
  const SCENE = { 812: { watching: 235, reading: 145 }, 844: { watching: 246, reading: 151 } } as const;
  const names = (page: Page) => page.getByRole('group', { name: 'Show', exact: true }).getByRole('button');
  /** Goes to a place in the lesson: a position's number, or 'learn' or 'practice'. */
  async function goTo(page: Page, path: string, where: number | 'learn' | 'practice'): Promise<void> {
    if (where === 0) return open(page, path);
    await open(page, `${path}?step=${where === 'learn' || where === 'practice' ? 99 : where}`);
    await expect(kicker(page)).toHaveText(where === 'learn' ? /Practice/ : where === 'practice' ? /Practice/ : /Step \d+ of \d+/);
    if (where === 'learn') await moveBy(page, () => page.getByRole('button', { name: 'Previous step', exact: true }).click());
    if (where === 'learn') await expect(kicker(page)).toHaveText(/Learn/);
  }
  /** The Table tab, named "Table, changed" while the step that has played has changed the table and the reader has not looked. */
  const tableTab = (page: Page) => page.getByRole('group', { name: 'Show', exact: true }).getByRole('button', { name: /^Table/ });
  /** Waits for the step, which plays on arrival, to give the lesson's table a row it marked, or the rules a check. */
  async function played(page: Page, marked: string): Promise<void> {
    await expect(page.locator(marked).first()).toBeAttached({ timeout: 15_000 });
  }
  /** Plays all of the unit at 2× and waits for the run to end on its last step. */
  async function runAll(page: Page): Promise<void> {
    await setSpeed(page, '2×');
    await playButton(page).click();
    await expect(playButton(page)).toHaveText('Pause');
    await expect(playButton(page)).toHaveText('Play all', { timeout: 90_000 });
  }
  /** Where a log cell's value starts: after its name, in the 84px column (the cell is a grid). */
  const valueX = (cell: Locator) =>
    cell.evaluate((el) => {
      const box = el.getBoundingClientRect();
      const columns = getComputedStyle(el).gridTemplateColumns.split(' ');
      const x = Math.round(box.left + parseFloat(columns[0]!));
      // A cell that is no longer a grid has no name column: NaN would make every cell "line up".
      if (!Number.isFinite(x)) throw new Error(`"${el.getAttribute('data-label')}" has no name column: ${getComputedStyle(el).gridTemplateColumns}`);
      return x;
    });

  for (const screen of [
    { width: 375, height: 812 },
    { width: 390, height: 844 },
  ]) {
    for (const colorScheme of ['light', 'dark'] as const) {
      test.describe(`D2 at ${screen.width}x${screen.height}, ${colorScheme}`, () => {
        test.use({ viewport: screen, colorScheme });

        test('1 and 2: the page and the scene scroll nowhere, from the first frame, on every slot of four lessons', async ({ page }) => {
          test.setTimeout(300_000);
          // Samples the stage's overflow on every frame of the first 700 ms of each load (the figure draws in then).
          await page.addInitScript(() => {
            const worst = { value: 0 };
            (window as unknown as { __stageWorst: typeof worst }).__stageWorst = worst;
            const start = performance.now();
            const tick = () => {
              const el = document.querySelector('.console__stage');
              if (el) worst.value = Math.max(worst.value, Math.abs(el.scrollHeight - el.clientHeight));
              if (performance.now() - start < 700) requestAnimationFrame(tick);
            };
            requestAnimationFrame(tick);
          });
          for (const slug of ['dhcp', 'osi-model', 'firewalls', 'subnetting']) {
            // How many slots the lesson has: walk Next from the start to the end.
            await open(page, bySlug(slug).path);
            let slots = 1;
            for (let at = await position(page); !at.atEnd; slots += 1) at = await moveBy(page, () => nextButton(page).click());
            expect(slots, slug).toBeGreaterThan(5);
            for (let n = 0; n < slots; n += 1) {
              await open(page, `${bySlug(slug).path}?step=${n}`);
              await page.waitForFunction(() => performance.now() > 800);
              const early = await page.evaluate(() => (window as unknown as { __stageWorst: { value: number } }).__stageWorst.value);
              expect(early, `${slug} slot ${n}: the stage while the page loads`).toBe(0);
              expect(await pageOverflow(page), `${slug} slot ${n}: the page`).toEqual({ down: 0, sideways: 0 });
              const stage = await page.locator('.console__stage').evaluate((el) => ({ scroll: el.scrollHeight, client: el.clientHeight }));
              expect(stage.scroll, `${slug} slot ${n}: the stage at rest`).toBe(stage.client);
            }
          }
        });

        test('3: the fourth tab is named for the lesson’s own panel; OSI Model has three', async ({ page }) => {
          for (const [slug, last] of [['dhcp', 'Table'], ['firewalls', 'Rules'], ['subnetting', 'Bits']] as const) {
            await open(page, bySlug(slug).path);
            await expect(names(page)).toHaveText(['Explain', 'Log', last]);
          }
          await open(page, bySlug('osi-model').path);
          await expect(names(page)).toHaveText(['Explain', 'Log']);
        });

        test('4: each tab shows its part and only its part, and the scene does not move', async ({ page }) => {
          await open(page, bySlug('dhcp').path);
          const parts = { Explain: '.console__explain', Log: '.console__log', Table: '.tpanel' } as const;
          const sceneBox = async () => (await boxOf(page, '.console__scene'))!;
          const before = await sceneBox();
          for (const [name, shown] of Object.entries(parts)) {
            await tab(page, name as keyof typeof parts).click();
            for (const [other, selector] of Object.entries(parts)) {
              const visible = (await boxOf(page, selector)) !== null;
              expect(visible, `${name} is chosen: ${other}`).toBe(other === name);
              await expect(tab(page, other as keyof typeof parts)).toHaveAttribute('aria-pressed', other === name ? 'true' : 'false');
            }
            expect(shown).toBeTruthy();
            expect(await sceneBox()).toEqual(before);
          }
        });

        test('5: DHCP’s lease table is whole in its tab, its names beside values that start at one x', async ({ page }) => {
          await goTo(page, bySlug('dhcp').path, 4);
          await played(page, '.tpanel tr[data-highlight]');
          await tableTab(page).click();
          const table = page.locator('.tpanel');
          const box = (await boxOf(page, '.tpanel'))!;
          const tabsBottom = (await boxOf(page, '.console__tabs'))!.bottom;
          const controlsTop = (await boxOf(page, '.console__controls'))!.top;
          expect(box.top).toBeGreaterThanOrEqual(tabsBottom - 1);
          expect(box.bottom).toBeLessThanOrEqual(controlsTop + 1);
          expect(await table.evaluate((el) => ({ down: el.scrollHeight - el.clientHeight, sideways: el.scrollWidth - el.clientWidth }))).toEqual({ down: 0, sideways: 0 });
          // The step may still be playing its last events: wait for the lease to be in the table.
          const cells = table.locator('tbody tr').first().locator('td[data-label]');
          await expect(cells).toHaveCount(4);
          const labels = await cells.evaluateAll((els) => els.map((el) => getComputedStyle(el, '::before').content));
          expect(labels).toEqual(['"IP address"', '"MAC address"', '"Device"', '"Expires"']);
          const x = await Promise.all((await cells.all()).map(valueX));
          expect(new Set(x).size).toBe(1);
        });

        test('5: a row’s tag is under its value, not under the name (ICMP’s probe that got no answer)', async ({ page }) => {
          await goTo(page, bySlug('what-is-icmp').path, 'learn');
          await tab(page, 'Table').click();
          const cell = page.locator('.tpanel tr[data-miss] td[data-label]').first();
          const tag = cell.locator('.tpanel__miss');
          await expect(tag).toBeVisible();
          expect((await tag.boundingBox())!.x).toBeGreaterThanOrEqual(await valueX(cell));
        });

        test('6: Firewalls’ rules, step 2: three rules and the connections it remembers are in view, and rule 3 fits → deny', async ({ page }) => {
          await goTo(page, bySlug('firewalls').path, 2);
          await played(page, '.rpanel tr[data-state="deny"]');
          await tab(page, 'Rules').click();
          const panel = page.locator('.rpanel');
          expect(await panel.evaluate((el) => ({ down: el.scrollHeight - el.clientHeight, sideways: el.scrollWidth - el.clientWidth }))).toEqual({ down: 0, sideways: 0 });
          await expect(panel.locator('tbody tr')).toHaveCount(3);
          await expect(panel.locator('tbody tr').nth(2)).toContainText('Fits → deny');
          const bottom = (await boxOf(page, '.rpanel__conns'))!.bottom;
          expect(bottom).toBeLessThanOrEqual((await boxOf(page, '.console__controls'))!.top);
        });

        test('7: a table of three columns is still a table in its tab, with no sideways scroll', async ({ page }) => {
          await goTo(page, bySlug('what-is-tcp').path, 3);
          await expect(page.locator('.tpanel tbody tr[data-highlight]').first()).toBeAttached({ timeout: 15_000 });
          await tableTab(page).click();
          expect(await page.locator('.tpanel__table').evaluate((el) => getComputedStyle(el).display)).toBe('table');
          expect(await page.locator('.tpanel').evaluate((el) => el.scrollWidth - el.clientWidth)).toBe(0);
        });

        test('8 and 9: the mark says the table changed until the reader looks; Back and Next keep the tab', async ({ page }) => {
          await goTo(page, bySlug('dhcp').path, 4);
          const table = page.getByRole('button', { name: /^Table/ });
          await expect(table).toHaveAccessibleName('Table');
          await expect(table).not.toHaveAttribute('aria-label');
          await expect(table).toHaveAccessibleName('Table, changed', { timeout: 15_000 });
          await expect(table).toHaveAttribute('aria-label', 'Table, changed');
          await expect(table).toHaveText('Table');
          await expect(page.locator('.tab__mark')).toHaveCount(1);
          await table.click();
          await expect(page.locator('.tab__mark')).toHaveCount(0);
          await expect(table).not.toHaveAttribute('aria-label');
          await tab(page, 'Explain').click();
          await expect(page.locator('.tab__mark')).toHaveCount(0);
          await expect(table).toHaveAccessibleName('Table');
          await expect(table).not.toHaveAttribute('aria-label');
          // Back and Next keep the chosen tab.
          await table.click();
          await moveBy(page, () => page.getByRole('button', { name: 'Previous step', exact: true }).click());
          await expect(table).toHaveAttribute('aria-pressed', 'true');
          await moveBy(page, () => nextButton(page).click());
          await expect(table).toHaveAttribute('aria-pressed', 'true');
          // A step that has not changed the table has no mark; pressing a stop goes there and keeps the tab that is open (E25).
          await stop(page, /^Step 2, DHCP Offer/).click();
          await expect(table).toHaveAttribute('aria-pressed', 'true');
          await expect(page.locator('.tab__mark')).toHaveCount(0);
          await expect(kicker(page)).toHaveText('Watch · Step 2 of 5');
        });

        test('8: the Bits tab never shows the mark, however the board changes', async ({ page }) => {
          for (const where of [1, 2, 3, 4]) {
            await goTo(page, bySlug('subnetting').path, where);
            await playButton(page).click();
            // The board is set by notes as the step plays (and playback goes on to the next step): the tab is never marked.
            for (let i = 0; i < 8; i += 1) {
              await page.waitForTimeout(500);
              await expect(page.getByRole('button', { name: /^Bits/ })).toHaveAccessibleName('Bits');
              await expect(page.locator('.tab__mark')).toHaveCount(0);
            }
          }
        });

        test('8: opening the Rules tab brings the rule that decided into view (rule 3 on step 2), not the first rule', async ({ page }) => {
          await page.addInitScript(() => {
            const seen: string[] = [];
            (window as unknown as { __scrolled: string[] }).__scrolled = seen;
            Element.prototype.scrollIntoView = function (this: Element) {
              seen.push(this.textContent ?? '');
            };
          });
          await goTo(page, bySlug('firewalls').path, 2);
          await played(page, '.rpanel tr[data-state="deny"]');
          await expect(page.getByRole('button', { name: 'Rules, changed' })).toBeVisible();
          await page.getByRole('button', { name: 'Rules, changed' }).click();
          const seen = await page.evaluate(() => (window as unknown as { __scrolled: string[] }).__scrolled);
          expect(seen.length).toBeGreaterThan(0);
          expect(seen.at(-1)).toContain('Fits → deny');
        });

        test('10 and 11: the log’s values start at one x on every row, and the short ones share the last line', async ({ page }) => {
          test.setTimeout(240_000);
          await goTo(page, bySlug('dhcp').path, 5);
          await runAll(page);
          await tab(page, 'Log').click();
          const rows = await logRows(page).all();
          expect(rows.length).toBeGreaterThan(2);
          const xs: number[] = [];
          for (const row of rows) {
            for (const label of ['Source', 'Destination']) xs.push(await valueX(row.locator(`td[data-label="${label}"]`)));
          }
          expect(new Set(xs).size, `DHCP: ${xs.join(', ')}`).toBe(1);
          for (const row of rows) {
            const short = row.locator('td.log__short');
            await expect(short).toHaveCount(3);
            // DHCP's sizes are dashes since batch 5: no source states a DHCP message's size.
            await expect(short).toHaveText([/^\d[\d.]* ?s$/, /^DHCP/, '—']);
            const tops = await short.evaluateAll((els) => els.map((el) => Math.round(el.getBoundingClientRect().top)));
            expect(new Set(tops).size).toBe(1);
            // They are the row's last line: each sits below the Info words, and the row ends with them.
            const info = (await row.locator('td.log__prose').last().boundingBox())!;
            const rowBox = (await row.boundingBox())!;
            for (const box of await short.evaluateAll((els) => els.map((el) => el.getBoundingClientRect()))) {
              expect(Math.round(box.top)).toBeGreaterThanOrEqual(Math.round(info.y + info.height));
              expect(Math.round(box.bottom)).toBeLessThanOrEqual(Math.round(rowBox.y + rowBox.height));
            }
          }
          expect(await page.locator('.log__scroll').evaluate((el) => el.scrollWidth - el.clientWidth)).toBe(0);

          await goTo(page, bySlug('firewalls').path, 6);
          await runAll(page);
          await tab(page, 'Log').click();
          const fx: Record<string, number[]> = { Source: [], Destination: [], Service: [], Decision: [] };
          for (const row of await logRows(page).all()) {
            for (const label of Object.keys(fx)) fx[label]!.push(await valueX(row.locator(`td[data-label="${label}"]`)));
          }
          const all = Object.values(fx).flat();
          expect(all.length).toBeGreaterThan(4);
          expect(new Set(all).size, `Firewalls: ${JSON.stringify(fx)}`).toBe(1);
        });

        test('12: only a lesson with the Network and Sequence switch has a band above its scene', async ({ page }) => {
          for (const slug of ['osi-model', 'subnetting']) {
            await open(page, bySlug(slug).path);
            expect(await boxOf(page, '.stage__head'), slug).toBeNull();
          }
          for (const slug of ['dhcp', 'firewalls']) {
            await open(page, bySlug(slug).path);
            expect((await boxOf(page, '.stage__head'))!.height, slug).toBe(40);
            await expect(viewSwitch(page)).toBeVisible();
          }
        });

        test('13 and 14: OSI Model’s message strip is pinned under the scene while watching, and gone while reading', async ({ page }) => {
          const expected = SCENE[screen.height as 812 | 844];
          await goTo(page, bySlug('osi-model').path, 6);
          await expect.poll(async () => page.locator('.labels-chip:not(.is-data)').count(), { timeout: 30_000 }).toBeGreaterThanOrEqual(6);
          const strip = (await boxOf(page, '.console__stage .labels'))!;
          expect(strip.height).toBe(40);
          expect(strip.bottom).toBeLessThanOrEqual((await boxOf(page, '.console__stage'))!.bottom);
          // One line: the chips share a top. (The note at the right is cut, not wrapped into view, when they leave it no room.)
          expect((await boxOf(page, '.labels-row'))!.height).toBe(30);
          const inRow = await page.locator('.labels-title, .labels-chip').evaluateAll((els) => {
            const row = document.querySelector('.labels-row')!.getBoundingClientRect();
            return els.every((el) => el.getBoundingClientRect().top >= row.top - 1 && el.getBoundingClientRect().bottom <= row.bottom + 1);
          });
          expect(inRow, 'the title and every chip are inside the one line').toBe(true);
          expect((await boxOf(page, '.console__scene'))!.height).toBe(expected.watching);

          for (const where of ['learn', 'practice'] as const) {
            await goTo(page, bySlug('osi-model').path, where);
            expect(await boxOf(page, '.console__stage .labels'), where).toBeNull();
            expect((await boxOf(page, '.console__scene'))!.height, where).toBe(expected.reading);
          }
        });

        test('15: no stamp anywhere on the lesson (2.97): the Overview’s first line is the kicker alone', async ({ page }) => {
          for (const slug of ['osi-model', 'dhcp', 'firewalls', 'subnetting']) {
            await open(page, bySlug(slug).path);
            await expect(page.locator('.stamp'), slug).toHaveCount(0);
            // The kicker is the first line's only word; the OSI badge is not shown on a phone.
            await expect(kicker(page), slug).toHaveText('Overview');
            await expect(page.locator('.console__explain .explain__osi:visible'), slug).toHaveCount(0);
            await expect(page.locator('body'), slug).not.toContainText(/Checked \d|Not checked yet/);
          }
          await goTo(page, bySlug('dhcp').path, 2);
          await expect(page.locator('.stamp')).toHaveCount(0);
        });
      });
    }
  }

  test.describe('D2 on a wider screen, and with scripts off', () => {
    test.describe('JavaScript off at 375px: the page is as before', () => {
      test.use({ viewport: { width: 375, height: 812 }, javaScriptEnabled: false });
      test('no tabs, the table under the scene, no stamp anywhere', async ({ page }) => {
        await page.goto(bySlug('dhcp').path);
        expect(await boxOf(page, '.console__tabs')).toBeNull();
        await expect(page.locator('.console__stage .tpanel')).toBeVisible();
        const scene = (await boxOf(page, '.console__scene'))!;
        const table = (await boxOf(page, '.tpanel'))!;
        expect(table.top).toBeGreaterThanOrEqual(scene.bottom);
        await expect(page.locator('.stamp')).toHaveCount(0);
      });
    });
    // 1024px has its own layout since B3 (tablet.spec.ts); the desktop starts at 1100px.
    for (const width of [1100, 1440]) {
      test.describe(`${width}px with scripts on: the page is as before`, () => {
        test.use({ viewport: { width, height: 900 }, isMobile: false, hasTouch: false });
        test('no tabs shown, the table in the guide (890px tall and up), no stamp anywhere', async ({ page }) => {
          await open(page, bySlug('dhcp').path);
          expect(await boxOf(page, '.console__tabs')).toBeNull();
          await expect(page.locator('.console__stage .tpanel')).toHaveCount(0);
          expect(await boxOf(page, '.guide__table .tpanel')).not.toBeNull();
          await expect(page.locator('.stamp')).toHaveCount(0);
        });
      });
    }
  });
});

// ---------------------------------------------------------------- H1: Home follows the cited lesson (prototypes/d5-home-sources.md, variant A)
