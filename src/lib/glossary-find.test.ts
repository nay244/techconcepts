// The Glossary's filter (prototypes/d29-pages.md "Order of results"; prototypes/d29-cases.md H4, H5, G7 to G13), run on the
// site's own words in page order, as the page's script reads them.
import { describe, expect, test } from 'vitest';
import { even, matches, queryOf, rank, typedPattern, type Word } from './glossary-find';
import { siteGlossary } from './glossary-site';

const WORDS: (Word & { id: string })[] = siteGlossary()
  .letters.flatMap((l) => l.items)
  .filter((i) => i.kind === 'entry')
  .map((i) => ({ id: i.id, name: i.name, also: i.also, text: even(i.definitions.map((d) => d.text).join(' ')) }));
const run = (typed: string) => matches(WORDS, queryOf(typed));
const first = (typed: string): string | undefined => {
  const r = run(typed);
  return (r.named[0] ?? r.said[0])?.name;
};

test('the words the filter is run on are the whole glossary', () => {
  expect(WORDS.length).toBeGreaterThan(100);
});

describe('G7, G8: what opens first', () => {
  test.each(['arp', 'ARP', ' arp ', 'arp.', 'arp?', 'arp/', '.arp'])('%j opens ARP', (typed) => {
    expect(first(typed)).toBe('ARP');
  });
  test.each([
    ['transmission control', 'TCP'],
    ['transmission  control', 'TCP'],
    ['time-to-live', 'TTL'],
    ['tld', 'Top-level domain'],
    ['plaintext', 'Plain text'],
    ['dhcpack', 'ACK'],
    ['macaddress', 'MAC address'],
  ])('%j opens %s', (typed, name) => {
    expect(first(typed)).toBe(name);
  });
});

describe('G9 to G12: how many, and in what order', () => {
  test.each(['ttl', 'plain text'])('%j is one term', (typed) => {
    expect(run(typed).named).toHaveLength(1);
  });
  test('"ip": the exact name, then names that start with it, then Cipher suite; definitions after the names', () => {
    const r = run('ip');
    expect(r.named.slice(0, 3).map((w) => w.name)).toEqual(['IP', 'IP address', 'IP header']);
    expect(r.named.map((w) => w.name)).toContain('Cipher suite');
    expect(r.named.findIndex((w) => w.name === 'Cipher suite')).toBeGreaterThan(2);
    expect(r.said.length).toBeGreaterThan(0);
  });
  test('one letter searches names only: "q" is four terms and no definition', () => {
    const r = run('q');
    expect(r.named).toHaveLength(4);
    expect(r.said).toEqual([]);
  });
  test('"layer 3" opens Network Layer, through its other name', () => {
    expect(first('layer 3')).toBe('Network Layer');
    expect(WORDS.find((w) => w.name === 'Network Layer')!.also).toContain('Layer 3');
  });
  test('"browser" names no term; definitions use it, Certificate authority first', () => {
    const r = run('browser');
    expect(r.named).toEqual([]);
    expect(r.said[0]!.name).toBe('Certificate authority');
  });
  test('"round trip" opens Latency', () => {
    expect(first('round trip')).toBe('Latency');
  });
});

describe('G13 and H4: nothing', () => {
  test.each(['blockchain', 'адрес', '路由', '!!!', 'tcp/ip', 'constructor', '.', '/', '<b>x</b>'])('%j matches nothing', (typed) => {
    const r = run(typed);
    expect([...r.named, ...r.said]).toEqual([]);
  });
});

test('the spec’s ranks, one by one', () => {
  const w: Word = { name: 'Alpha Beta-gamma', also: ['Delta epsilon'], text: even('A zeta of eta.') };
  const at = (s: string) => rank(w, s);
  expect([at('alpha beta gamma'), at('delta epsilon'), at('alp'), at('del'), at('gam'), at('lpha'), at('zet'), at('z'), at('nothing')]).toEqual([0, 0, 1, 2, 3, 4, 9, -1, -1]);
});

describe('H5: the underline is found as the search finds it', () => {
  const found = (typed: string, text: string) => [...text.matchAll(typedPattern(queryOf(typed))!)].map((m) => m[0]);
  test.each([
    ['round trip', 'the round-trip time', ['round-trip']],
    ['wi fi', 'over Wi-Fi.', ['Wi-Fi']],
    ['round  trip', 'round   trip', ['round   trip']],
    ['dont', 'you don’t', ['don’t']],
    ['browser', 'A Browser, browsers, and a webbrowser', ['Browser', 'browser']],
  ])('%j in %j', (typed, text, want) => {
    expect(found(typed, text)).toEqual(want);
  });
  test('nothing typed, nothing to mark', () => {
    expect(typedPattern(queryOf('!!!'))).toBeNull();
  });
});
