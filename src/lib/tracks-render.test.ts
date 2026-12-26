// The Lessons page rendered with Astro's container and parsed with jsdom (prototypes/d28-lessons.md): the first visit,
// which is the whole page without JavaScript. Vitest runs before any build, so this reads the render, not dist/.
// @ts-expect-error - no @types/node in this project; vitest runs under node
import { execSync } from 'node:child_process';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
// @ts-expect-error - no @types/jsdom in this project; jsdom is already here for the component tests
import { JSDOM } from 'jsdom';
import { beforeAll, describe, expect, test, vi } from 'vitest';
import { getEntries } from '../content/registry';
import { internetTrack, networkingTrack } from '../content/tracks';
import Tracks from '../pages/tracks.astro';
import { PART_FACE, PART_LIGHT } from './lesson-drawings';

// Drawing the 30 figures takes many seconds and is lesson-drawings.test.ts's to prove: the page gets empty stand-ins,
// one a lesson, and the built page's figures are lessons.spec.ts's.
const drawn = vi.hoisted(() => ({ asked: [] as string[][] }));
vi.mock('./lesson-drawings', async (actual) => ({
  ...(await actual<typeof import('./lesson-drawings')>()),
  lessonFigures: (slugs: readonly string[]) => {
    drawn.asked.push([...slugs]);
    return {
      figures: slugs.map((slug) => ({ slug, figure: 'net-map', cls: 'lm-svg', frame: [0, 0, 1, 1], ride: null, label: null })),
      store: slugs.map((slug) => `<svg class="store"><g id="f-${slug}"></g></svg>`).join(''),
      packet: '',
    };
  },
}));

let doc: Document;
beforeAll(async () => {
  const container = await AstroContainer.create();
  doc = new JSDOM(await container.renderToString(Tracks)).window.document;
}, 300_000);

const squash = (text: string | null | undefined): string => (text ?? '').replace(/\s+/g, ' ').trim();
const main = (): Element => doc.querySelector('main')!;
const all = (selector: string): Element[] => [...main().querySelectorAll(selector)];
const words = (selector: string): string[] => all(selector).map((el) => squash(el.textContent));
const PARTS = [...internetTrack.parts, ...networkingTrack.parts];

test('the opening is the first visit’s: one heading, one line, one key to lesson 1', () => {
  expect(words('h1')).toEqual(['Start at lesson 1, or anywhere.']);
  expect(words('#more')).toEqual(['30 lessons in two tracks. If IT is new to you, take the first track from the top.']);
  expect(words('#go')).toEqual(['Start lesson 1']);
  expect(main().querySelector('#go')!.getAttribute('href')).toBe('/how-the-internet-works/what-is-http');
});

test('two track links with their counts and no bar, then the two tracks under their ids, in content’s order', () => {
  expect(all('nav.jumps a').map((a) => a.getAttribute('href'))).toEqual(['#how-the-internet-works', '#networking']);
  expect(words('.jump__sum')).toEqual(['14 lessons', '20 lessons']);
  expect(all('.jump__bar').map((b) => b.hasAttribute('hidden'))).toEqual([true, true]);
  expect(all('section.track').map((t) => t.id)).toEqual(['how-the-internet-works', 'networking']);
  expect(words('section.track h2')).toEqual([internetTrack.title, networkingTrack.title]);
  expect(words('.track__head p')).toEqual([
    'Start here if IT is new to you. It goes from opening a web page to email, remote login and encryption.',
    'Once you know the basics. How devices find each other, how packets cross networks, and what protects them. DNS, HTTP, HTTPS and TLS/SSL are in both tracks. Finish one and it counts in both.',
  ]);
  expect(words('.part h3')).toEqual(PARTS.map((p) => p.title));
});

test('34 rows, 14 and 20, each with its number, purpose line, name, address and an empty, hidden mark', () => {
  for (const id of ['how-the-internet-works', 'networking']) {
    const entries = getEntries(id);
    const rows = all(`#${id} a.les`);
    expect(rows.map((r) => [squash(r.querySelector('.lamp-n b')!.textContent), squash(r.querySelector('.les__say')!.textContent), squash(r.querySelector('.les__name .name')!.textContent), r.getAttribute('href')])).toEqual(
      entries.map((e) => (e.available ? [String(e.number), e.subtitle, e.title, e.url] : [])),
    );
    for (const row of rows) {
      expect(row.querySelector('.les__at')!.hasAttribute('hidden')).toBe(true);
      expect(row.querySelector('.lamp-n')!.getAttribute('aria-hidden')).toBe('true');
    }
  }
  expect(all('a.les')).toHaveLength(34);
  // Each part's list counts on from the part before it.
  for (const list of all('.part ol')) expect(list.getAttribute('start')).toBe(squash(list.querySelector('.lamp-n b')!.textContent));
});

test('every part has a light and a face of one of its own lessons', () => {
  expect(Object.keys(PART_LIGHT).sort()).toEqual(PARTS.map((p) => p.id).sort());
  for (const part of PARTS) expect(part.lessons.map((l) => l.slug), part.id).toContain(PART_FACE[part.id]!.slug);
});

test('the drawing: hidden from screen readers, lesson 1’s, from a store that has each lesson once', () => {
  expect(main().querySelector('.pane')!.getAttribute('aria-hidden')).toBe('true');
  expect(main().querySelector('.pane__fig use')!.getAttribute('href')).toBe('#f-what-is-http');
  expect(words('.pane__name .name')).toEqual(['HTTP']);
  expect(words('.pane__full')).toEqual(['Hypertext Transfer Protocol']);
  // Every lesson once, asked for in one call.
  expect(drawn.asked).toHaveLength(1);
  expect(new Set(drawn.asked[0]).size).toBe(30);
  expect(drawn.asked[0]).toHaveLength(30);
  const ids = [...doc.querySelectorAll('[id]')].map((el) => el.id);
  expect(ids.filter((id, i) => ids.indexOf(id) !== i)).toEqual([]);
  expect(ids.filter((id) => id.startsWith('f-'))).toHaveLength(30);
  for (const use of doc.querySelectorAll('use')) expect(ids).toContain(use.getAttribute('href')!.slice(1));
  expect(all('.part__fig').map((f) => f.getAttribute('aria-hidden'))).toEqual(PARTS.map(() => 'true'));
});

describe('the end', () => {
  test('the check sentence, the link to how, and what is not ready', () => {
    expect(squash(main().querySelector('.end__check')!.textContent)).toBe('Every lesson here has been checked, claim by claim, against its sources. Each one lists them at the end. How a lesson is made and checked');
    expect(main().querySelector('.end__check a')!.getAttribute('href')).toBe('/about#facts');
    expect(words('.end__soon h2, .end__soon p')).toEqual([
      'Not ready yet',
      'CompTIA A+ is next, and its first lesson is being written. Hardware, operating systems, networking and troubleshooting, mapped to the A+ exam objectives.',
      'Planned after that: Cryptography, AI Concepts, Privilege Escalation and Threat & Vulnerability Management.',
    ]);
  });
});

test('no island, and no link to an old track address', () => {
  expect(doc.querySelectorAll('astro-island')).toHaveLength(0);
  expect([...doc.querySelectorAll('a')].map((a) => a.getAttribute('href')!).filter((h) => /^\/(networking|how-the-internet-works)([#?]|$)/.test(h))).toEqual([]);
});

describe('the shared Card stack stylesheet', () => {
  test('is imported by Home, the Glossary and the 404 page, and by nothing else', () => {
    const importers = (execSync("grep -rlE \"import .*card-stack\\.css\" src || true", { encoding: 'utf8' }) as string)
      .split('\n')
      .filter((f) => f !== '' && !f.endsWith('.test.ts'))
      .sort();
    expect(importers).toEqual(['src/pages/404.astro', 'src/pages/glossary.astro', 'src/pages/index.astro']);
  });
});
