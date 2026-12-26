import { expect, test, type Page } from '@playwright/test';
import { scrollSettled, transitionsDone } from './support';

/*
 * Home takes the site's scroll padding (job 29, B37; prototypes/b37-cases.md, whose case numbers the tests carry): 80px above and
 * 12px below, and every anchor lands where it did.
 */

test.describe('Home’s scroll padding (B37)', () => {
  const visit = async (page: Page, path: string, w: number, h: number): Promise<void> => {
    await page.setViewportSize({ width: w, height: h });
    await page.goto(path);
    await page.evaluate(() => document.fonts.ready);
    await expect(page.locator('#theme-toggle')).toHaveAttribute('aria-label', /^Switch to (light|dark) theme$/);
  };

  test('3: #try and #sources land 88px under the window’s top by loading', async ({ page }) => {
    const top = (hash: string): Promise<number> => page.evaluate((id) => document.querySelector(id)!.getBoundingClientRect().top, hash);
    for (const [w, h] of [[320, 640], [375, 812], [390, 844], [959, 900], [960, 900], [1440, 900]] as const) {
      for (const hash of ['#try', '#sources']) {
        await visit(page, `/${hash}`, w, h);
        await scrollSettled(page);
        await transitionsDone(page);
        expect(Math.abs((await top(hash)) - 88), `${hash} loaded at ${w}: ${await top(hash)}`).toBeLessThanOrEqual(1);
      }
    }
  });

  test('16: the skip link, from far down Home, lands the page at the top and the next Tab is below the header', async ({ page }) => {
    for (const [w, h] of [[375, 812], [1440, 900]] as const) {
      await visit(page, '/', w, h);
      await page.evaluate(() => scrollTo({ top: 1500, behavior: 'instant' }));
      await scrollSettled(page);
      await page.keyboard.press('Tab');
      await expect(page.locator('.skip-link')).toBeFocused();
      await page.keyboard.press('Enter');
      await scrollSettled(page);
      expect(await page.evaluate(() => scrollY), `at ${w}`).toBe(0);
      await page.keyboard.press('Tab');
      await scrollSettled(page);
      const next = await page.evaluate(() => ({ name: document.activeElement!.textContent!.replace(/\s+/g, ' ').trim(), top: document.activeElement!.getBoundingClientRect().top, head: document.querySelector('.site-head')!.getBoundingClientRect().bottom }));
      expect(next.name).toBe('Start with lesson 1: HTTP');
      expect(next.top, `the link clears the header at ${w}`).toBeGreaterThanOrEqual(next.head);
    }
  });
});
