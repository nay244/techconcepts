// The Glossary's filter (prototypes/d29-pages.md "Order of results"; prototypes/d29-cases.md H4 and H5). Pure functions:
// the page's script gives them the words it reads off the page.

/** One term, as the filter reads it. */
export interface Word {
  name: string;
  /** Its other names. */
  also: readonly string[];
  /** Its definitions' words, already made `even`. */
  text: string;
}

/** Text made comparable: lower case, no apostrophes, every run of other characters but `.` and `/` one space. */
export const even = (s: string): string =>
  s
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[’'\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9./]+/g, ' ')
    .trim();

/** What was typed, evened, with `.` and `/` dropped at either end. */
export const queryOf = (typed: string): string => even(typed).replace(/^[./ ]+|[./ ]+$/g, '');

/**
 * How well a term answers a query, the smaller the better, or -1 for not at all: exact name or other name; name starts
 * with it; other name starts with it; a later word starts with it; anywhere in a name, ignoring spaces; then (9) the
 * words of its definitions, from two letters.
 */
export function rank(word: Word, s: string): number {
  if (s === '') return -1;
  const name = even(word.name);
  const also = word.also.map(even);
  const names = [name, ...also];
  if (names.includes(s)) return 0;
  if (name.startsWith(s)) return 1;
  if (also.some((a) => a.startsWith(s))) return 2;
  if (names.some((a) => ` ${a}`.includes(` ${s}`))) return 3;
  const tight = s.replace(/ /g, '');
  if (names.some((a) => a.replace(/ /g, '').includes(tight))) return 4;
  return s.length > 1 && ` ${word.text}`.includes(` ${s}`) ? 9 : -1;
}

/** The terms that answer: those found by a name, best first (A to Z within a rank), and those found only in a definition. */
export function matches<W extends Word>(words: readonly W[], s: string): { named: W[]; said: W[] } {
  const found = words.map((w) => [rank(w, s), w] as const).filter(([n]) => n >= 0).sort((a, b) => a[0] - b[0]);
  return { named: found.filter(([n]) => n < 9).map(([, w]) => w), said: found.filter(([n]) => n === 9).map(([, w]) => w) };
}

/** Finds the query in running text the way the search does: a space in it stands for a hyphen or a run of spaces too. */
export function typedPattern(s: string): RegExp | null {
  if (s === '') return null;
  const tokens = s.split(' ').map((t) => [...t].map((c) => c.replace(/[.*+?^${}()|[\]\\/]/, '\\$&')).join('[’\']?'));
  return new RegExp(`(?<![\\p{L}\\p{N}])${tokens.join('[^\\p{L}\\p{N}./]+')}`, 'giu');
}
