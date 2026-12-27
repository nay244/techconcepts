import { expect, test } from '@playwright/test';
import { checkCard, checkPhoneTab, DESKTOP, onlyInDesktopDark, playWatched, RUN_TIMEOUT } from './batch2';
import { collectErrors, logRows } from './support';

/** IP Address's page checks (design D12, §8 and prototypes/d12-cases.md): the ones that need a browser. */
const PATH = '/networking/ip-address';
const WATCH = { figure: 'svg[data-figure="subnet"]', panel: '.bits', labels: '.bits__label' };
onlyInDesktopDark(PATH);

test('at 375 the Bits tab never scrolls sideways at any step, no label is cut, and the page never scrolls (checks 21 and 25)', async ({ page }) => {
  test.setTimeout(RUN_TIMEOUT + 30_000);
  const seen = await checkPhoneTab(page, PATH, /^Bits/, WATCH);
  // The figure is Subnetting's: since D35 its names are 12px, with the line under it.
  expect(seen.figureWidth).toBeGreaterThan(300);
});

test('at 1440 the board never scrolls, no label is cut, the drawing is 769 wide (the table has left the scene), and the run ends on seven log rows (checks 21 and §4.2)', async ({ page }) => {
  test.setTimeout(RUN_TIMEOUT + 30_000);
  const errors = collectErrors(page);
  const seen = await playWatched(page, PATH, DESKTOP, WATCH);
  // At 1440×900 the lesson's table is in the guide, capped at 200px: a taller one scrolls inside itself (D19), so only the page's scroll is checked here.
  expect(seen.panelX).toBeLessThanOrEqual(0);
  expect(seen.labelX, 'a label is cut').toBeLessThanOrEqual(0);
  // Since D35 the figure's box is the drawing alone, as wide as it was: the pane's whole width.
  expect(seen.figureWidth).toBeGreaterThan(768);
  expect(await page.locator('.log__legend li').allTextContents()).toEqual(['Address read', 'Sent', 'Broadcast']);
  expect(await logRows(page).count()).toBe(7);
  expect(errors).toEqual([]);
});

test('the Lessons page lists IP Address as Networking’s lesson 3 (case 28)', async ({ page }) => {
  await checkCard(page, 'ip-address', 3, 'An address laid out as four tiles on a plate, 192, 168, 1 and 10, with a dot between each. Under each number its 8 bits are engraved. The first tile, 192 over 11000000, is lit.');
});
