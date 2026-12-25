// The Glossary page rendered with Astro's container and parsed with jsdom (prototypes/d29-pages.md check 1 and the
// Glossary's attack cases of prototypes/d29-cases.md): the words as served, which is also the page with no script.
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
// @ts-expect-error - no @types/jsdom in this project; jsdom is already here for the component tests
import { JSDOM } from 'jsdom';
import { beforeAll, describe, expect, test } from 'vitest';
import GlossaryEntry from '../components/GlossaryEntry.astro';
import GlossaryStamp from '../components/GlossaryStamp.astro';
import { GLOSSARY } from '../content/glossary';
import { partsOf } from '../content/glossary-group';
import { SOURCES } from '../content/sources';
import { tracks } from '../content/tracks';
import { isReserved, stampLine, type GlossaryItem } from './glossary';
import { siteGlossary } from './glossary-site';
import GlossaryPage from '../pages/glossary.astro';

const words = (el: Element | null | undefined): string => (el?.textContent ?? '').replace(/\s+/g, ' ').trim();
const LEAD = 'Definitions written for this site, each one checked against its sources.';
const OTHERS = GLOSSARY.reduce((n, e) => n + (e.also?.length ?? 0), 0);
const items = siteGlossary().letters.flatMap((l) => l.items);
const entries = items.filter((i) => i.kind === 'entry');
const pointers = items.filter((i) => i.kind === 'pointer');

let html = '';
let doc: Document;
beforeAll(async () => {
  const container = await AstroContainer.create();
  html = await container.renderToString(GlossaryPage);
  doc = new JSDOM(html).window.document;
});

const defOf = (id: string): Element => doc.getElementById(`def-${id}`)!;

describe('the head of the page', () => {
  test('title, description, one h1, one main', () => {
    expect(doc.title).toBe('Glossary · TechConcepts');
    expect(doc.querySelector('meta[name="description"]')!.getAttribute('content')).toBe(LEAD);
    expect([...doc.querySelectorAll('h1')].map(words)).toEqual(['Glossary']);
    expect(doc.querySelectorAll('main')).toHaveLength(1);
    expect(doc.querySelector('main')!.id).toBe('main');
  });
  test('the lead, then the stamp line as a link to About, then a full stop', () => {
    const lead = doc.querySelector('.gl__lead')!;
    const stamp = stampLine(siteGlossary().stamp!);
    expect(words(lead)).toBe(`${LEAD} ${stamp}.`);
    const links = [...lead.querySelectorAll('a')];
    expect(links.map((a) => [a.getAttribute('href'), words(a)])).toEqual([['/about#facts', stamp]]);
  });
  test('the field is named "Find a word", its Clear button hidden', () => {
    expect(words(doc.querySelector('label[for="q"]'))).toBe('Find a word');
    expect(doc.getElementById('q')!.getAttribute('placeholder')).toBe('Find a word');
    expect(doc.getElementById('clear')!.hasAttribute('hidden')).toBe(true);
    expect(doc.getElementById('say')!.getAttribute('role')).toBe('status');
  });
  test('G6: with no date the lead has no link and no doubled full stop', async () => {
    const container = await AstroContainer.create();
    expect((await container.renderToString(GlossaryStamp, { props: { stamp: null } })).trim()).toBe('');
    const one = new JSDOM(await container.renderToString(GlossaryStamp, { props: { stamp: { count: 1, date: '2026-11-13' } } })).window.document;
    expect(words(one.body)).toBe('1 term checked on 13 Nov 2026.');
  });
});

describe('check 1 and G1 to G4: the words, from the content', () => {
  test('every term and every other name is on the page once, and nothing else is', () => {
    expect(entries).toHaveLength(GLOSSARY.length);
    expect(pointers).toHaveLength(OTHERS);
    expect(doc.querySelectorAll('h3.w')).toHaveLength(GLOSSARY.length);
    expect(doc.querySelectorAll('p.w--see')).toHaveLength(OTHERS);
    expect(doc.querySelectorAll('.def')).toHaveLength(GLOSSARY.length);
  });

  test('each term: its name, its other names, and for each meaning its label, its words exactly and its sources', () => {
    for (const e of GLOSSARY) {
      const word = doc.getElementById(e.id)!;
      expect(word.tagName, e.id).toBe('H3');
      expect(word.textContent, e.id).toBe(e.term);
      expect(word.querySelector('a')!.getAttribute('href'), e.id).toBe(`#${e.id}`);
      const def = word.nextElementSibling!;
      expect(def.id).toBe(`def-${e.id}`);
      expect(def.querySelector('.def__name')!.textContent, e.id).toBe(e.term);
      expect([...def.querySelectorAll('.def__also b')].map((b) => b.textContent), e.id).toEqual(e.also ?? []);
      const parts = partsOf(e);
      const ones = [...def.querySelectorAll('.def__one')];
      expect(ones, e.id).toHaveLength(parts.length);
      parts.forEach((part, i) => {
        const one = ones[i]!;
        expect(one.querySelector('.def__sense')?.textContent, e.id).toBe(part.sense?.label);
        const text = one.querySelector('.def__text')!;
        expect(text.textContent, e.id).toBe(part.definition.map((s) => s.text).join(' '));
        expect(text.children).toHaveLength(0);
        const all = part.definition.flatMap((s) => s.cite);
        const cited = [...new Set(all.map((c) => c.source))];
        const links = [...one.querySelectorAll('.src p a')];
        expect(links.map((a) => a.textContent), e.id).toEqual(cited.map((id) => SOURCES[id]!.short));
        cited.forEach((id, j) => {
          const places = [...new Set(all.filter((c) => c.source === id).map((c) => c.label))].join('; ');
          const a = links[j]!;
          expect(a.getAttribute('href'), e.id).toBe(all.find((c) => c.source === id)!.url);
          expect(a.getAttribute('title'), e.id).toBe(places);
          expect(a.getAttribute('aria-label'), e.id).toBe(`${SOURCES[id]!.short}: ${places} (opens in a new tab)`);
          expect([a.getAttribute('target'), a.getAttribute('rel')]).toEqual(['_blank', 'noopener']);
        });
        expect(words(one.querySelector('.src summary')), e.id).toBe(cited.length === 1 ? '1 source' : `${cited.length} sources`);
      });
    }
  });

  test('G2: the terms with two meanings show both, in order, each with its own sources', () => {
    const two = GLOSSARY.filter((e) => partsOf(e).length > 1);
    expect(two.map((e) => e.term)).toContain('Plain text');
    for (const e of two) {
      expect(defOf(e.id).classList.contains('def--two'), e.id).toBe(true);
      expect([...defOf(e.id).querySelectorAll('.def__sense')].map((s) => s.textContent), e.id).toEqual(partsOf(e).map((p) => p.sense!.label));
    }
    expect(doc.querySelectorAll('.def--two')).toHaveLength(two.length);
  });

  test('G1 and G3: "Described in" names the definition’s tracks, and is left out where there is none', () => {
    const titles = tracks.map((t) => t.title);
    let none = 0;
    for (const item of entries) {
      const ones = [...defOf(item.id).querySelectorAll('.def__one')];
      item.definitions.forEach((d, i) => {
        const line = ones[i]!.querySelector('.def__in');
        for (const t of d.tracks) expect(titles).toContain(t);
        if (d.tracks.length === 0) {
          none++;
          expect(line, item.id).toBeNull();
        } else expect(words(line), item.id).toBe(`Described in ${d.tracks.join(' and ')}`);
      });
    }
    expect(none).toBeGreaterThan(0);
  });

  test('each other name is a link to its term, and says so to a reader with no script', () => {
    for (const p of pointers) {
      const el = doc.getElementById(p.id)!;
      expect(el.matches('p.w.w--see'), p.id).toBe(true);
      expect(el.querySelector('a')!.getAttribute('href')).toBe(`#${p.entryId}`);
      expect(words(el), p.id).toBe(`${p.name}, see ${p.entryTerm}`);
    }
  });

  test('the page passes a definition’s own characters through as text', async () => {
    const item: GlossaryItem = { kind: 'entry', id: 'a', name: 'A & B', also: ['<b>'], entryId: 'a', entryTerm: 'A & B', definitions: [{ label: undefined, text: 'a < b & <i>c</i>', sources: [{ short: 'S', url: 'https://x.test/#p', places: 'p' }], tracks: [] }] };
    const d = new JSDOM(await (await AstroContainer.create()).renderToString(GlossaryEntry, { props: { item } })).window.document;
    expect(d.querySelector('.def__text')!.textContent).toBe('a < b & <i>c</i>');
    expect(d.querySelector('.def__text')!.children).toHaveLength(0);
    expect(d.querySelector('.def__also b')!.textContent).toBe('<b>');
  });
});

describe('G5, G18 and H10: ids', () => {
  test('every id on the page, the header’s, footer’s and drawings’ included, is used once', () => {
    const ids = [...doc.querySelectorAll('[id]')].map((e) => e.id);
    expect(ids.length).toBeGreaterThan(200);
    expect(ids.filter((id, i) => ids.indexOf(id) !== i)).toEqual([]);
  });
  test('every id published before still stands: each term, other name and letter, and #letters', () => {
    for (const i of items) expect(doc.getElementById(i.id), i.id).not.toBeNull();
    for (const l of siteGlossary().letters) expect(doc.getElementById(l.id)!.matches('section'), l.id).toBe(true);
    expect(doc.getElementById('letters')!.matches('nav')).toBe(true);
  });
  test('every other id inside main is one no term can take', () => {
    const data = new Set(items.map((i) => i.id));
    const own = [...doc.querySelectorAll('main [id]')].map((e) => e.id).filter((id) => !data.has(id));
    expect(own).toEqual(expect.arrayContaining(['q', 'find', 'say', 'clear', 'hits', 'idx', 'pane', 'wire', 'letters']));
    expect(own.filter((id) => !isReserved(id))).toEqual([]);
  });
});

describe('the page’s other parts', () => {
  test('the letters are those with a term, in order, each its section’s link', () => {
    const letters = siteGlossary().letters;
    const nav = doc.querySelector('nav.az')!;
    expect(nav.getAttribute('aria-label')).toBe('Letters');
    expect([...nav.querySelectorAll('a')].map((a) => [a.getAttribute('href'), words(a)])).toEqual(letters.map((l) => [`#${l.id}`, l.letter]));
    for (const s of doc.querySelectorAll('section.let')) expect(words(doc.getElementById(s.getAttribute('aria-labelledby')!))).toBe(letters.find((l) => l.id === s.id)!.letter);
  });
  test('the key to the grey names', () => {
    expect(words(doc.querySelector('.gl__key'))).toBe('Words in grey are other names for a term.');
  });
  test('the old page’s note, "All letters" and dashed letters are gone', () => {
    expect(doc.body.textContent).not.toMatch(/Under each definition|All letters|no terms/);
  });
  test('the only links out of the page are the sources and About’s #facts: none to a lesson or a track', () => {
    for (const a of doc.querySelectorAll('main a')) {
      const href = a.getAttribute('href')!;
      expect(href.startsWith('#') || href === '/about#facts' || (href.startsWith('https://') && a.closest('.src') !== null), a.outerHTML).toBe(true);
    }
  });
  test('no island, no script inside main, no time figure', () => {
    expect(html).not.toContain('astro-island');
    expect(doc.querySelector('main script')).toBeNull();
    expect(doc.body.textContent).not.toMatch(/\b\d+ ?min\b|\bminutes\b|one sitting|Short guided/i);
  });
});
