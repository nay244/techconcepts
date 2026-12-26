// Retakes the ten pictures of a lesson that Home shows (src/assets/home/): What is HTTP at step 5 and its questions, in
// both themes. Run it when the Lesson page's look or What is HTTP's words change, against a served build:
//   npm run build && npm run preview, then: node scripts/capture-home.mjs http://localhost:4321
// The sizes are the ones Home's layout was drawn for. sharp comes with Astro.
import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';
import sharp from 'sharp';

const base = process.argv[2];
if (!base) throw new Error('Give the address of a served build.');
const LESSON = `${base}/how-the-internet-works/what-is-http?step=5`;
/** How far into step 5 the pictures are taken, in ms: the page has arrived and the stylesheet's request is on its way. */
const MOMENT = Number(process.argv[3] ?? 1500);

const browser = await chromium.launch();
/** The lesson at step 5 in a window of its own, its clock stopped at the moment. */
async function lesson(width, height, scale, colorScheme) {
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: scale, colorScheme });
  await page.clock.install({ time: 0 });
  await page.clock.pauseAt(1000);
  await page.goto(LESSON);
  await page.evaluate(() => document.fonts.ready.then(() => true));
  // The figure is drawn by a script that loads after the page: let the clock run until it is there.
  for (let i = 0; i < 200 && (await page.locator('.stage__figure[data-beats]').count()) === 0; i += 1) {
    await page.clock.runFor(50);
    await page.waitForTimeout(20);
  }
  await page.clock.runFor(MOMENT);
  // The page's own CSS transitions run on real time.
  await page.waitForTimeout(700);
  return page;
}
const cornerOf = async (page, selector) => {
  const { x, y } = await page.locator(selector).first().boundingBox();
  return { x, y };
};
async function save(page, name, clip, width, height) {
  const png = await page.screenshot({ clip });
  await sharp(png)
    .resize(width, height)
    .avif({ quality: 62 })
    .toFile(fileURLToPath(new URL(`../src/assets/home/${name}.avif`, import.meta.url)));
}

try {
  await Promise.all(
    ['dark', 'light'].map(async (theme) => {
      const desk = await lesson(1440, 891, 2.4, theme);
      const top = await cornerOf(desk, '.console');
      await save(desk, `lesson-${theme}`, { ...top, width: 1440, height: 822 }, 2300, 1313);
      const words = await cornerOf(desk, '.explain__title');
      await save(desk, `m-words-${theme}`, { x: words.x - 22, y: words.y - 32, width: 375, height: 250 }, 900, 600);
      const log = await cornerOf(desk, '.console__log');
      await save(desk, `m-log-${theme}`, { x: log.x + 1, y: log.y + 1, width: 560, height: 160 }, 1120, 320);
      await desk.getByRole('navigation', { name: 'This lesson' }).getByRole('button', { name: 'Practice', exact: true }).click();
      await desk.clock.runFor(2000);
      await desk.waitForTimeout(700);
      const ask = await cornerOf(desk, '.explain__title');
      await save(desk, `ask-${theme}`, { x: ask.x - 13, y: ask.y - 30, width: 540, height: 290 }, 1080, 580);
      await desk.close();

      const phone = await lesson(375, 812, 3, theme);
      await save(phone, `m-scene-${theme}`, { ...(await cornerOf(phone, '.stage__figure')), width: 375, height: 232 }, 1125, 696);
      await phone.close();
    }),
  );
} finally {
  await browser.close();
}
