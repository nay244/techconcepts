// Home's words and pictures (prototypes/d27-home.md), worked out from the lesson and the tracks when the page is built.
// Nothing here runs in the browser, and nothing here reads progress: a returning visitor sees the same page. The scene is
// lesson 1's: its own map and messages, and whole sentences of its steps, picked by their opening words.
import type { CoverId } from '../art/figures/covers';
import { getEntries, getLesson, trackTotals, type AvailableSummary } from '../content/registry';
import { SOURCES } from '../content/sources';
import { tracks } from '../content/tracks';
import { lessonCheckCounts } from './checked';
import { cover, homePicture } from './home-picture';
import { firstSentence } from './text';
import { TRACK_COVERS } from './tracks-page';

// ---------------------------------------------------------------- the picks

export const HOME_LESSON = 'what-is-http';

/**
 * Where each step's caption comes from: its narrative or its Go deeper, and the opening words of each sentence shown, in
 * order. A pick names a sentence by how it starts, so a reworded or added sentence cannot silently change what Home says:
 * it must start exactly one sentence there (M3). No analogy: step 3's narrative opens on one, so it takes Go deeper.
 */
export const PICKS: Record<string, { from: 'narrative' | 'deep'; starts: string[] }> = {
  'client-request': { from: 'narrative', starts: ['Your browser is the', 'It has nothing saved'] },
  'dns-resolution': { from: 'narrative', starts: ['To send anything', 'So the laptop asks', 'This lookup is called'] },
  'tcp-connection': { from: 'deep', starts: ['The laptop uses', 'The three messages', 'Once it’s open'] },
  'http-exchange': { from: 'narrative', starts: ['Now the browser requests', 'The first line starts with', 'GET, the', 'The first line of the server’s', 'The page itself follows'] },
  'render-page': { from: 'narrative', starts: ['The browser reads', 'On the way it finds', 'The page is drawn'] },
};

/** The networking lessons Home's second list shows, in this order. */
const SHOWN_DEEP = ['packets', 'mac-address', 'switch', 'router', 'ports', 'firewalls', 'vpn'];
/** How many lessons of the first track Home's first list shows. */
const SHOWN_FIRST = 6;

/** A sentence ends at a full stop or a question mark, with its closing quote, before a capital. */
export const sentences = (text: string): string[] => text.split(/(?<=[.?]”?) (?=[A-Z])/);

const escape = (text: string): string => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** A lesson's words as HTML: **bold** kept, and a hyphenated name such as SYN-ACK never broken across lines. */
export const rich = (text: string): string =>
  escape(text)
    .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
    .replace(/\b[A-Z]+-[A-Z]+\b/g, '<span class="whole">$&</span>');

// ---------------------------------------------------------------- the page

export interface HomeMessage {
  from: string;
  to: string;
  kind: 'request' | 'reply';
  /** What it says in words, when it has words. */
  words?: string;
  /** The lines under them, in the mono face. */
  lines: string[];
}

export interface HomeStep {
  n: number;
  heading: string;
  name: string;
  /** The caption, as HTML. */
  words: string;
  /** What the step sends, as the list a reader with no script, no motion or no sight reads. */
  said: { kind: string; from: string; words?: string; lines: string[] }[];
}

export interface HomeRow {
  url: string;
  plain: string;
  name: string;
}

const WHO: Record<string, string> = { laptop: 'Your laptop', resolver: 'The DNS resolver', web: 'The web server' };
const QUESTIONS = ['no questions', 'one question', 'two questions', 'three questions'];

/** Everything Home shows. Throws, naming what is missing, when the content no longer fits what the page says of it. */
export function homePage() {
  const [first, second] = [tracks[0]!, tracks[1]!];
  const ready = (id: string): AvailableSummary[] => getEntries(id).filter((e): e is AvailableSummary => e.available);
  const [net, deep] = [ready(first.id), ready(second.id)];
  const entry = net.find((e) => e.slug === HOME_LESSON);
  const lesson = getLesson(HOME_LESSON);
  if (entry === undefined || lesson === undefined) throw new Error(`Home's scene needs the ${first.id}/${HOME_LESSON} lesson, and it is not ready.`);
  if (lesson.figure !== 'net-map') throw new Error(`Home's scene lights the network map; ${HOME_LESSON} draws "${lesson.figure}".`);
  const unit = lesson.units[0]!;
  const ids = unit.steps.map((s) => s.id);
  if (ids.join() !== Object.keys(PICKS).join()) throw new Error(`Home's scene plays the steps ${Object.keys(PICKS).join(', ')}; ${HOME_LESSON} has ${ids.join(', ')}.`);

  const factOf = (step: (typeof unit.steps)[number], label: string): string => {
    const fact = step.facts.find((f) => f.label === label);
    if (fact === undefined) throw new Error(`Home's messages at step ${step.id} need the fact "${label}", and the step has none.`);
    return fact.value;
  };

  const messages: HomeMessage[][] = [];
  const steps = unit.steps.map((step, i): HomeStep => {
    const pick = PICKS[step.id]!;
    const all = sentences(pick.from === 'deep' ? step.deep.map((d) => d.text).join(' ') : step.narrative);
    const words = pick.starts.map((start) => {
      const found = all.filter((s) => s.startsWith(start));
      if (found.length !== 1) throw new Error(`Home's pick for step ${step.id} (${pick.from}): "${start}" starts ${found.length} sentences; it must start exactly one.`);
      return rich(found[0]!);
    });

    const sent = step.events.filter((e) => e.type === 'message').map((e): HomeMessage => {
      const base = { from: e.from, to: e.to, kind: e.kind === 'request' ? ('request' as const) : ('reply' as const) };
      // What a message says on the map. A lookup asks and answers in words; a handshake message says what it does; a web
      // request and its reply are plain text, so they are shown as they are.
      if (step.id === 'dns-resolution') return { ...base, words: e.plain, lines: [e.tag] };
      if (step.id === 'tcp-connection') {
        const at = e.log.info.indexOf(': ');
        if (at === -1) throw new Error(`Home's words for step ${step.id} follow "${e.tag}: " in the log, and "${e.log.info}" has no ": ".`);
        const said = e.log.info.slice(at + 2);
        return { ...base, words: said[0]!.toUpperCase() + said.slice(1), lines: [e.tag] };
      }
      if (step.id === 'http-exchange') {
        const lines = e.kind === 'request' ? [factOf(step, 'Request line'), `Host: ${factOf(step, 'Host')}`] : [`HTTP/1.1 ${factOf(step, 'Status')}`, `Content-Type: ${factOf(step, 'Content-Type')}`];
        return { ...base, lines };
      }
      return { ...base, lines: [e.log.info] };
    });
    messages.push(sent);

    return {
      n: i + 1,
      // The heading is the step's own line; step 4's is only code ("GET /, then 200 OK"), so it takes the lesson's.
      heading: rich(step.id === 'http-exchange' ? unit.purpose : step.sub),
      name: step.title,
      words: words.join(' '),
      said: sent.map((m) => ({ kind: m.kind, from: `${m.kind === 'request' ? 'Request' : 'Reply'} from ${WHO[m.from] ?? m.from}: `, ...(m.words ? { words: rich(m.words) } : {}), lines: m.lines })),
    };
  });

  const questions = QUESTIONS[unit.practice.length];
  if (questions === undefined) throw new Error(`Home says how many questions ${HOME_LESSON} ends with, up to three; it has ${unit.practice.length}.`);

  const row = (e: AvailableSummary): HomeRow => ({ url: e.url, plain: e.subtitle, name: e.title });
  const shownDeep = SHOWN_DEEP.map((slug) => {
    const found = deep.find((e) => e.slug === slug);
    if (found === undefined) throw new Error(`Home's second list shows ${second.id}/${slug}, and it is not ready.`);
    return row(found);
  });

  const fact = unit.learn.lead.find((l) => l.id === 'lead-2');
  if (fact === undefined) throw new Error(`Home follows ${HOME_LESSON}'s "lead-2" to its document, and the lesson has no such statement.`);
  const cites = fact.cite ?? [];
  const source = SOURCES[cites[0]!.source]!;
  if (cites.some((c) => c.source !== cites[0]!.source)) throw new Error(`Home draws one document for "lead-2", and it now rests on ${new Set(cites.map((c) => c.source)).size}.`);

  const checks = lessonCheckCounts();
  if (checks.checked !== checks.total) throw new Error(`Home says every lesson has been checked, and ${checks.total - checks.checked} of ${checks.total} have not.`);

  const picture = homePicture(unit, HOME_LESSON);
  return {
    lesson: { url: entry.url, number: entry.number, title: entry.title },
    steps,
    questions,
    places: picture.places,
    scene: picture.scene,
    laptop: picture.laptop,
    engine: { ...picture.geometry, messages },
    tracks: {
      first: { id: first.id, title: first.title, count: trackTotals(getEntries(first.id)).planned, rows: net.slice(0, SHOWN_FIRST).map(row), cover: cover(first.id, 'way1') },
      second: { id: second.id, title: second.title, count: trackTotals(getEntries(second.id)).planned, rows: shownDeep, cover: cover(second.id, 'way2') },
    },
    fact: { text: fact.text, doc: source.short, title: source.title, links: cites.map((c) => ({ section: c.section, url: c.url })) },
    last: firstSentence(unit.overview.hook),
  };
}

// ---------------------------------------------------------------- the basics, in order (the Tracks page's tabs)

export interface HomeStop {
  id: string;
  title: string;
  /** Its place in the order a beginner takes the tracks. */
  order: string;
  blurb: string;
  /** Its panel on the Tracks page. */
  href: string;
  cover: CoverId;
  /** "14 lessons", or "8 of 20 lessons ready". */
  count: string;
  lessons: { ready: number; planned: number };
}

/** The order words, by place: the beginner entry, then the depth. */
const ORDER = ['Start here', 'Then go deeper'] as const;

/**
 * Every track that has lessons, in the site's order, as the Tracks page names them. Only numbers the tracks give: no
 * progress, no exams.
 */
export function homeStops(): HomeStop[] {
  return tracks.map((track, i): HomeStop => {
    const id = TRACK_COVERS[track.id];
    if (id === undefined) throw new Error(`The ${track.id} track has no cover for Home.`);
    const { available, planned } = trackTotals(getEntries(track.id));
    return {
      id: track.id,
      title: track.title,
      order: ORDER[i] ?? ORDER[ORDER.length - 1]!,
      blurb: firstSentence(track.description),
      href: `/tracks#${track.id}`,
      cover: id,
      count: available === planned ? `${planned} lessons` : `${available} of ${planned} lessons ready`,
      lessons: { ready: available, planned },
    };
  });
}
