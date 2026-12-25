// About's words and markup (prototypes/d29-pages.md §About; d29-cases.md R1, H13, H16 and A9 to A13, A18). The page is
// rendered with Astro's container (which needs this file's default node environment, and the React renderer for its
// ResetProgress island) and parsed with jsdom. Counts and track names are changed under it, so a value written into the
// page by hand fails here.
// @ts-expect-error - no @types/node; vitest runs under node
import { readFileSync } from 'node:fs';
import { getContainerRenderer } from '@astrojs/react/container-renderer';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { loadRenderers } from 'astro:container';
// @ts-expect-error - no @types/jsdom in this project; jsdom is already here for the component tests
import { JSDOM } from 'jsdom';
import { beforeEach, expect, test, vi } from 'vitest';
import { comingSoonTracks, plannedTracks, tracks } from '../content/tracks';
import { comingTracksSentence, factCheckSentence } from '../lib/about';
import { lessonCheckCounts } from '../lib/checked';
import About from '../pages/about.astro';

const set = vi.hoisted(() => ({ token: undefined as string | undefined, counts: null as { checked: number; total: number } | null, coming: null as string[] | null }));
vi.mock('../lib/analytics', async (original) => ({
  ...(await original<typeof import('../lib/analytics')>()),
  get analyticsToken() {
    return set.token;
  },
}));
vi.mock('../lib/checked', async (original) => {
  const actual = await original<typeof import('../lib/checked')>();
  return { ...actual, lessonCheckCounts: () => set.counts ?? actual.lessonCheckCounts() };
});
vi.mock('../content/tracks', async (original) => {
  const actual = await original<typeof import('../content/tracks')>();
  return {
    ...actual,
    get plannedTracks() {
      return set.coming === null ? actual.plannedTracks : [];
    },
    get comingSoonTracks() {
      return set.coming === null ? actual.comingSoonTracks : set.coming.map((title) => ({ ...actual.comingSoonTracks[0]!, title }));
    },
  };
});

// The first render in a worker compiles the page; on a busy machine that takes longer than Vitest's 5 s.
vi.setConfig({ testTimeout: 60_000 });

beforeEach(() => Object.assign(set, { token: undefined, counts: null, coming: null }));

async function about(): Promise<Document> {
  const container = await AstroContainer.create({ renderers: await loadRenderers([getContainerRenderer()]) });
  return new JSDOM(await container.renderToString(About, { request: new Request('https://techconcepts.app/about') })).window.document;
}

/** An element's words as they are read: no drawing, and a space between one block and the next. */
function words(el: Element | null): string {
  const copy = el!.cloneNode(true) as Element;
  for (const gone of copy.querySelectorAll('svg, script, style')) gone.remove();
  for (const block of copy.querySelectorAll('h1, h2, h3, p, dt, dd')) block.after(' ');
  return (copy.textContent ?? '').replace(/\s+/g, ' ').trim();
}

const SECTIONS = ['what', 'facts', 'privacy', 'credits'] as const;

test('the four parts hold the approved words, in order, with the two sentences of R1', async () => {
  const doc = await about();
  const fixture = JSON.parse(readFileSync('src/scripts/about-words.fixture.json', 'utf8') as string) as Record<string, string>;
  const { total } = lessonCheckCounts();
  const fill = (s: string) =>
    s
      .replaceAll('{lessons}', String(total))
      .replace('{track}', tracks[0]!.title)
      .replace('{coming}', comingTracksSentence([...plannedTracks, ...comingSoonTracks].map((t) => t.title)));
  expect([...doc.querySelectorAll('main > section')].map((s) => s.id)).toEqual(SECTIONS);
  for (const id of SECTIONS) expect(words(doc.getElementById(id)), id).toBe(fill(fixture[id]!));
});

test('the lesson count and the tracks to come follow the content (A9)', async () => {
  set.counts = { checked: 41, total: 41 };
  set.coming = ['Threat & Vulnerability Management'];
  const doc = await about();
  expect(words(doc.getElementById('what'))).toContain('41 lessons are ready.');
  expect(words(doc.getElementById('what'))).toContain('One more track is on the way: Threat & Vulnerability Management.');
  expect(words(doc.getElementById('what'))).not.toContain('&amp;');
  expect(words(doc.getElementById('facts'))).toContain('All 41 lessons have been through this.');
});

test('with a lesson unchecked the page does not say all have been through the check (A10, H13)', async () => {
  set.counts = { checked: 29, total: 30 };
  const facts = words((await about()).getElementById('facts'));
  expect(facts).not.toContain('lessons have been through this');
  expect(facts).toContain(`What passes is published ${factCheckSentence(29, 30)} If one is changed later`);
});

test('the analytics sentence is under the saved list with a token, and absent with none or with spaces (A11)', async () => {
  const sentence = 'The site counts page views with privacy-friendly analytics that use no cookies and know nothing about your progress.';
  const says = async (token?: string) => {
    set.token = token;
    const doc = await about();
    const at = [...doc.querySelectorAll('p')].find((p) => words(p) === sentence);
    if (at === undefined) return false;
    expect(at.previousElementSibling?.tagName).toBe('DL');
    return true;
  };
  expect(await says()).toBe(false);
  expect(await says('   ')).toBe(false);
  expect(await says('a-test-token')).toBe(true);
});

test('every address the page publishes is there once, and the old sub-addresses too', async () => {
  const doc = await about();
  for (const id of ['what', 'facts', 'how', 'lessons', 'privacy', 'progress', 'credits']) expect(doc.querySelectorAll(`[id="${id}"]`), id).toHaveLength(1);
  expect(doc.querySelector('#how')!.closest('section')!.id).toBe('facts');
  expect(doc.querySelector('#lessons')!.closest('section')!.id).toBe('facts');
  expect(doc.querySelector('#progress')!.closest('section')!.id).toBe('privacy');
  const ids = [...doc.querySelectorAll('[id]')].map((e) => e.id);
  expect(ids.length).toBe(new Set(ids).size);
});

test('the track link goes to the track’s part of Lessons (A12)', async () => {
  const doc = await about();
  expect([...doc.querySelectorAll('main a')].map((a) => [a.getAttribute('href'), words(a)])).toEqual([['/tracks#how-the-internet-works', tracks[0]!.title]]);
});

test('one main, one h1; the drawings are silent and the saved list is pairs (A18, H16)', async () => {
  const doc = await about();
  expect(doc.querySelectorAll('main')).toHaveLength(1);
  expect(doc.querySelector('main')!.id).toBe('main');
  expect(doc.querySelectorAll('h1')).toHaveLength(1);
  const svgs = [...doc.querySelectorAll('main svg')];
  expect(svgs.length).toBeGreaterThanOrEqual(8);
  for (const svg of svgs) expect(svg.closest('[aria-hidden="true"]'), svg.getAttribute('class') ?? '').not.toBeNull();
  const pairs = [...doc.querySelectorAll('#privacy dl > div')];
  expect(pairs).toHaveLength(3);
  for (const pair of pairs) expect([...pair.children].map((c) => c.tagName)).toEqual(['DT', 'DD']);
});

test('the title, the description and the current link in the header (H16)', async () => {
  const doc = await about();
  expect(doc.title).toBe('About · TechConcepts');
  expect(doc.querySelector('meta[name="description"]')!.getAttribute('content')).toBe('What TechConcepts is, how its lessons are made and checked, and what it saves in your browser.');
  expect(doc.querySelector('.site-nav a[href="/about"]')!.getAttribute('aria-current')).toBe('page');
});

test('the laptop is served dark: nothing marks its section before the script has read storage (H11)', async () => {
  const kept = (await about()).getElementById('privacy')!;
  expect(kept.className).toBe('kept');
  expect(kept.querySelector('svg.nm #nm-url-mine')!.textContent).toBe('techconcepts.app');
});

test('About stands on the new stylesheet alone', () => {
  const page = readFileSync('src/pages/about.astro', 'utf8') as string;
  expect(page).toContain("import '../styles/system.css';");
  expect(page).not.toMatch(/import [^\n]*(global\.css|card-stack|site\.css|tokens)/);
});
