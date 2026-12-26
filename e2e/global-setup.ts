import { chromium, type FullConfig } from '@playwright/test';
import { LESSONS_ENV, nodeEnv, type ReadyLesson } from './support';

/**
 * Finds the ready lessons on the built site, so no spec keeps a list of its own: the Lessons page lists every one, a
 * row a lesson, under each track that has it (a shared lesson once a track, at that track's address). The build itself
 * fails while a listed lesson is unchecked (`assertAllChecked`). Playwright starts the web server (which builds the site)
 * before this runs, and loads the specs after it, so they read the list from the environment as they are collected.
 */
export default async function globalSetup(config: FullConfig): Promise<void> {
  const baseURL = config.projects[0]?.use.baseURL;
  if (baseURL === undefined) throw new Error('playwright.config.ts gives no baseURL.');
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ baseURL, javaScriptEnabled: false });
    await page.goto('/tracks');
    const lessons: ReadyLesson[] = await page.locator('main section.track a.les').evaluateAll((rows) =>
      rows.map((row) => {
        const path = new URL((row as HTMLAnchorElement).href).pathname;
        return { slug: path.split('/').filter(Boolean).at(-1) ?? '', title: row.querySelector('.les__name .name')?.textContent?.trim() ?? '', path };
      }),
    );
    if (lessons.length === 0) throw new Error('The Lessons page lists no lesson.');
    for (const lesson of lessons) {
      if (lesson.slug === '' || lesson.title === '') throw new Error(`Could not read a lesson's row: ${JSON.stringify(lesson)}`);
    }
    nodeEnv[LESSONS_ENV] = JSON.stringify(lessons);
  } finally {
    await browser.close();
  }
}
