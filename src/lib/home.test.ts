// Home's words and pictures (prototypes/d27-home.md; prototypes/d27-cases.md M3 and the B46 attack cases, whose numbers
// the tests carry).
// @ts-expect-error - no @types/node in this project; vitest runs under node
import { readdirSync, readFileSync } from 'node:fs';
import { afterEach, describe, expect, test, vi } from 'vitest';
import { getEntries, getLesson, trackTotals } from '../content/registry';
import type { Lesson } from '../content/schema';
import { tracks } from '../content/tracks';
import { PICKS, homePage, homeStops, rich, sentences } from './home';
import { removeElements } from './home-picture';

// What the registry and the checks hand out in place of the real thing; empty unless a test sets one.
const swapped = vi.hoisted(() => ({ lessons: new Map<string, unknown>(), subtitle: new Map<string, string>(), checks: null as { checked: number; total: number } | null }));
vi.mock('../content/registry', async (original) => {
  const real = await original<typeof import('../content/registry')>();
  return {
    ...real,
    getLesson: (slug: string) => swapped.lessons.get(slug) ?? real.getLesson(slug),
    getEntries: (id: string) => real.getEntries(id).map((e) => (swapped.subtitle.has(e.slug) ? { ...e, subtitle: swapped.subtitle.get(e.slug)! } : e)),
  };
});
vi.mock('./checked', async (original) => {
  const real = await original<typeof import('./checked')>();
  return { ...real, lessonCheckCounts: () => swapped.checks ?? real.lessonCheckCounts() };
});
afterEach(() => {
  swapped.lessons.clear();
  swapped.subtitle.clear();
  swapped.checks = null;
});

type Unit = Lesson['units'][number];
const HTTP = (): Unit => getLesson('what-is-http')!.units[0]!;

/** A copy of lesson 1 with its first unit changed by `change`, standing in for it in the registry. */
function swapIn(change: (unit: Unit) => void): void {
  swapped.lessons.delete('what-is-http'); // from the real lesson, not from an earlier swap
  const lesson = structuredClone(getLesson('what-is-http')!);
  change(lesson.units[0]!);
  swapped.lessons.set('what-is-http', lesson);
}
const step = (unit: Unit, id: string) => unit.steps.find((s) => s.id === id)!;
const plain = (html: string): string => html.replace(/<[^>]+>/g, '').replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');

describe('12. the scene’s words are the lesson’s', () => {
  test('each caption is whole sentences of its step, word for word, picked by their opening words', () => {
    const unit = HTTP();
    const page = homePage();
    expect(page.steps.map((s) => s.name)).toEqual(unit.steps.map((s) => s.title));
    page.steps.forEach((s, i) => {
      const source = unit.steps[i]!;
      const pick = PICKS[source.id]!;
      const all = sentences(pick.from === 'deep' ? source.deep.map((d) => d.text).join(' ') : source.narrative);
      const chosen = pick.starts.map((start) => all.find((a) => a.startsWith(start))!);
      expect(plain(s.words), source.id).toBe(chosen.map((c) => c.replace(/\*\*/g, '')).join(' '));
      for (const sentence of chosen) {
        const home = pick.from === 'deep' ? source.deep.map((d) => d.text).join(' ') : source.narrative;
        expect(home, source.id).toContain(sentence);
      }
    });
    // The choice is the direct one: step 3's narrative opens on an analogy, so its caption is Go deeper's account.
    expect(plain(page.steps[2]!.words)).toMatch(/^The laptop uses a temporary port of its own/);
  });

  test('step 4’s heading is the unit’s purpose, and the other four are their step’s own line', () => {
    swapIn((unit) => (unit.purpose = 'A purpose line made for this test'));
    expect(homePage().steps.map((s) => plain(s.heading))).toEqual([
      'You type http://example.net and press Enter',
      'Find the IP address of example.net',
      'Open a connection to the server',
      'A purpose line made for this test',
      'Get the other files and draw the page',
    ]);
  });

  test('29: a sentence added to the front of a narrative changes nothing', () => {
    const before = homePage().steps.map((s) => s.words);
    swapIn((unit) => {
      for (const s of unit.steps) s.narrative = `A sentence put first. ${s.narrative}`;
    });
    expect(homePage().steps.map((s) => s.words)).toEqual(before);
  });

  test.each([
    ['client-request', 'Your browser is the', 'narrative'],
    ['dns-resolution', 'So the laptop asks', 'narrative'],
    ['tcp-connection', 'The three messages', 'deep'],
    ['http-exchange', 'The first line of the server’s', 'narrative'],
    ['render-page', 'On the way it finds', 'narrative'],
  ] as const)('29: at %s, a reworded pick and a second sentence with the same opening each fail by name', (id, start, from) => {
    const rewrite = (unit: Unit, change: (text: string) => string): void => {
      const s = step(unit, id);
      if (from === 'deep') s.deep[0]!.text = change(s.deep[0]!.text);
      else s.narrative = change(s.narrative);
    };
    swapIn((unit) => rewrite(unit, (text) => text.replace(start, 'Reworded')));
    expect(() => homePage()).toThrow(new RegExp(`step ${id}.*"${start}" starts 0 sentences`));
    swapIn((unit) => rewrite(unit, (text) => `${start} twice. ${text}`));
    expect(() => homePage()).toThrow(new RegExp(`step ${id}.*"${start}" starts 2 sentences`));
  });

  test.each(['Request line', 'Host', 'Status', 'Content-Type'])('a message whose fact "%s" is gone fails by name', (label) => {
    swapIn((unit) => {
      const s = step(unit, 'http-exchange');
      s.facts = s.facts.filter((f) => f.label !== label);
    });
    expect(() => homePage()).toThrow(`need the fact "${label}"`);
  });

  test('a handshake message with no ": " in the log fails, where it would have lost a letter', () => {
    swapIn((unit) => {
      const sent = step(unit, 'tcp-connection').events.find((e) => e.type === 'message')!;
      if (sent.type === 'message') sent.log.info = 'SYN opens a connection';
    });
    expect(() => homePage()).toThrow('has no ": "');
  });

  test('the steps Home plays are the ones the lesson has', () => {
    swapIn((unit) => unit.steps.pop());
    expect(() => homePage()).toThrow("Home's scene plays the steps");
  });

  test('what each message says on the map', () => {
    const { messages } = homePage().engine;
    expect(messages.map((list) => list.map((m) => [m.kind, m.words ?? '', m.lines.join(' / ')]))).toEqual([
      [],
      [
        ['request', 'Asks for the IP address of example.net.', 'LOOKUP'],
        ['reply', 'Answers that example.net is at 203.0.113.80.', 'ANSWER'],
      ],
      [
        ['request', 'Open a connection', 'SYN'],
        ['reply', 'Accepted', 'SYN-ACK'],
        ['request', 'Connection open', 'ACK'],
      ],
      [
        ['request', '', 'GET / HTTP/1.1 / Host: example.net'],
        ['reply', '', 'HTTP/1.1 200 OK / Content-Type: text/html'],
      ],
      messages[4]!.map((m) => [m.kind, '', m.lines.join(' / ')]),
    ]);
    expect(messages[4]!.map((m) => m.lines[0])).toEqual(
      step(HTTP(), 'render-page').events.flatMap((e) => (e.type === 'message' ? [e.log.info] : [])),
    );
    // Each step's list says who sent each, for a reader who cannot see the map.
    expect(homePage().steps[1]!.said.map((m) => m.from)).toEqual(['Request from Your laptop: ', 'Reply from The DNS resolver: ']);
  });

  test('bold stays, a hyphenated name is not broken, and nothing else is markup', () => {
    expect(rich('**a** <b> & SYN-ACK')).toBe('<b>a</b> &lt;b&gt; &amp; <span class="whole">SYN-ACK</span>');
  });

  test('30: nothing in src reads the prototypes, so their draft words cannot reach the page', () => {
    const files = (dir: string): string[] =>
      (readdirSync(dir, { withFileTypes: true }) as { name: string; isDirectory(): boolean }[]).flatMap((d) => (d.isDirectory() ? files(`${dir}/${d.name}`) : [`${dir}/${d.name}`]));
    const reads = files('src').filter((f) => /\.(ts|tsx|astro|mjs)$/.test(f) && /(import|from|readFileSync)\b[^\n]*['"][^'"\n]*prototypes\//.test(readFileSync(f, 'utf8') as string));
    // The two render tests of the old pages read prototype documents, not words: none of Home's files does.
    expect(reads.filter((f) => /home|index/i.test(f))).toEqual([]);
  });
});

describe('the scene’s map', () => {
  test('lesson 1’s own, without the parts Home never shows and without its printed callouts', () => {
    const { scene } = homePage();
    for (const gone of ['data-hidden', 'id="nm-l-calls"', 'id="nm-drop"', 'id="nm-discard"', 'id="nm-ring"', 'id="nm-over"', 'nm-trail-edge', 'lm-pool"', '-hold-lock', 'id="nm-tag-2"', 'nm-call']) {
      expect(scene, gone).not.toContain(gone);
    }
    expect(scene).toContain('<g class="pkt" id="nm-tag-1"');
    expect(scene).not.toMatch(/<g class="pkt"[^>]*>\s*<g class="iso-solid" data-lit/);
    expect(scene).toMatch(/id="nm-url"[^>]*>example\.net<\/text>/);
    expect(scene).toContain('data-pool="resolver"');
    // Every tag is closed: the elements were taken out whole.
    const open = [...scene.matchAll(/<([a-z]+)(?:[^<>"]|"[^"]*")*?(\/?)>/gi)].filter((m) => m[2] !== '/').length;
    expect([...scene.matchAll(/<\//g)]).toHaveLength(open);
  });

  test('removing takes an element with everything inside it, and self-closing ones alone', () => {
    const svg = '<svg><g class="x"><g><path/></g><g></g></g><path class="x"/><g id="kept"/></svg>';
    expect(removeElements(svg, (a) => a.includes('class="x"'))).toBe('<svg><g id="kept"/></svg>');
  });

  test('the place names are the drawing’s own words, and the server’s address the scene’s', () => {
    expect(homePage().places).toEqual([
      { at: 'laptop', name: 'Your laptop', sub: '' },
      { at: 'resolver', name: 'DNS resolver', sub: 'turns names into IP addresses' },
      { at: 'internet', name: 'The internet', sub: 'routers pass messages along' },
      { at: 'web', name: 'Web server', sub: '', addr: '203.0.113.80' },
    ]);
  });

  test('38: the map, the two covers and the last laptop share no id', () => {
    const { scene, laptop, tracks: t } = homePage();
    const ids = [scene, laptop, t.first.cover, t.second.cover].flatMap((svg) => [...svg.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]!));
    expect(ids.length).toBeGreaterThan(20);
    expect(ids.filter((id, i) => ids.indexOf(id) !== i)).toEqual([]);
    expect(laptop).toContain('techconcepts.app');
  });
});

describe('32. counts, names and links change when the content does', () => {
  test('counts and the number of questions', () => {
    const page = homePage();
    expect([page.tracks.first.count, page.tracks.second.count]).toEqual(tracks.map((t) => trackTotals(getEntries(t.id)).planned));
    expect(page.questions).toBe('two questions');
    swapIn((unit) => unit.practice.push(structuredClone(unit.practice[0]!)));
    expect(homePage().questions).toBe('three questions');
  });

  test('the rows are the first six lessons of one track and seven of the other, in their own plain words', () => {
    swapped.subtitle.set('what-is-http', 'Plain words made for this test');
    swapped.subtitle.set('switch', 'Another line made for this test');
    const { first, second } = homePage().tracks;
    expect(first.rows).toHaveLength(6);
    expect(first.rows[0]).toEqual({ url: '/how-the-internet-works/what-is-http', plain: 'Plain words made for this test', name: 'HTTP' });
    expect(second.rows).toHaveLength(7);
    expect(second.rows.map((r) => r.url.split('/').at(-1))).toEqual(['packets', 'mac-address', 'switch', 'router', 'ports', 'firewalls', 'vpn']);
    expect(second.rows[2]!.plain).toBe('Another line made for this test');
  });

  test('the sentence, its document and its two section links are the lesson’s', () => {
    const { fact } = homePage();
    const lead = HTTP().learn.lead.find((l) => l.id === 'lead-2')!;
    expect(fact.text).toBe(lead.text);
    expect([fact.doc, fact.title]).toEqual(['RFC 9110', 'HTTP Semantics']);
    expect(fact.links.map((l) => [l.section, l.url])).toEqual(lead.cite!.map((c) => [c.section, c.url]));
    swapIn((unit) => (unit.learn.lead.find((l) => l.id === 'lead-2')!.cite = [lead.cite![0]!]));
    expect(homePage().fact.links).toHaveLength(1);
  });

  test('the last words are the lesson’s first sentence', () => {
    expect(homePage().last).toBe('When you open a web page, your browser requests it from a web server and the server sends it back.');
  });

  test('31: a second document under the sentence fails the build, and so does a lesson not yet checked', () => {
    swapIn((unit) => {
      const lead = unit.learn.lead.find((l) => l.id === 'lead-2')!;
      lead.cite = [...lead.cite!, { ...lead.cite![0]!, source: 'rfc-9112' }];
    });
    expect(() => homePage()).toThrow('now rests on 2');
    swapped.lessons.clear();
    swapped.checks = { checked: 33, total: 34 };
    expect(() => homePage()).toThrow('1 of 34 have not');
  });
});

// ---------------------------------------------------------------- the basics, in order (the Tracks page's tabs)

test('Home’s stops are the tracks that have lessons, in the site’s order, and no planned track', () => {
  const stops = homeStops();
  expect(stops.map((s) => s.id)).toEqual(tracks.map((t) => t.id));
  expect(stops.map((s) => s.title)).toEqual(['How the Internet Works', 'Networking Concepts']);
  expect(stops.map((s) => s.href)).toEqual(stops.map((s) => `/tracks#${s.id}`));
  expect(stops.map((s) => s.order)).toEqual(['Start here', 'Then go deeper']);
});

test('Home says 14 lessons and 20 lessons, every Networking lesson ready', () => {
  expect(homeStops().map((s) => s.count)).toEqual(['14 lessons', '20 lessons']);
});

test('a stop counts its lessons from the content', () => {
  const stops = homeStops();
  tracks.forEach((track, i) => {
    const { available, planned } = trackTotals(getEntries(track.id));
    expect(stops[i]).toMatchObject({ title: track.title, lessons: { ready: available, planned } });
    expect(stops[i]!.count).toBe(available === planned ? `${planned} lessons` : `${available} of ${planned} lessons ready`);
    expect(stops[i]!.cover).toBeTruthy();
  });
});
