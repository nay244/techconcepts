// Home's words and pictures (prototypes/d27-home.md), worked out from the lesson and the tracks when the page is built.
// Nothing here runs in the browser, and nothing here reads progress: a returning visitor sees the same page. The scene is
// lesson 1's: its own map and messages, and whole sentences of its steps, picked by their opening words.
import { cropViewBox } from '../art/ids';
import { coverStill, type CoverId } from '../art/figures/covers';
import { drawNetMap, laptopWithPage, type NetMapData } from '../art/scenes/net-map';
import { getEntries, getLesson, trackTotals, type AvailableSummary } from '../content/registry';
import { SOURCES } from '../content/sources';
import { tracks } from '../content/tracks';
import { lessonCheckCounts } from './checked';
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

// ---------------------------------------------------------------- the map

/** Removes each element (with everything inside it) whose start tag `gone` picks. */
export function removeElements(svg: string, gone: (attrs: string) => boolean): string {
  const tag = /<(\/?)[a-zA-Z][\w:-]*((?:[^<>"]|"[^"]*")*?)(\/?)>/g;
  let out = '';
  let kept = 0;
  let depth = 0; // how deep inside a removed element
  let m: RegExpExecArray | null;
  while ((m = tag.exec(svg)) !== null) {
    const [whole, closing, attrs, selfClosing] = m as unknown as [string, string, string, string];
    if (depth === 0) {
      if (closing || !gone(attrs)) continue;
      out += svg.slice(kept, m.index);
      if (selfClosing) kept = m.index + whole.length;
      else depth = 1;
    } else if (closing) {
      if (--depth === 0) kept = m.index + whole.length;
    } else if (!selfClosing) depth++;
  }
  return out + svg.slice(kept);
}

const attr = (attrs: string, name: string): string => new RegExp(`(?:^|\\s)${name}="([^"]*)"`).exec(attrs)?.[1] ?? '';

/** The parts of the map this page never shows, and its small printed callouts, whose words stand over the map instead. */
const GONE_IDS = new Set(['nm-l-calls', 'nm-drop', 'nm-discard', 'nm-ring', 'nm-over']);
const hiddenOnHome = (attrs: string): boolean => {
  const classes = attr(attrs, 'class').split(' ');
  const id = attr(attrs, 'id');
  return (
    /(?:^|\s)data-hidden(?:=|\s|$)/.test(attrs) ||
    GONE_IDS.has(id) ||
    id.endsWith('-hold-lock') ||
    classes.includes('nm-trail-edge') ||
    classes.includes('lm-pool') ||
    (classes.includes('nm-tag') && id !== 'nm-tag-1')
  );
};

/** A callout's words, by the name it is drawn with: the name, and its second line. */
function callout(svg: string, name: string): { name: string; sub: string } {
  const found = [...svg.matchAll(/<g class="nm-call">([\s\S]*?)<\/g>/g)]
    .map((g) => [...g[1]!.matchAll(/<text class="(nm-[a-z]+)"[^>]*>([^<]*)<\/text>/g)].map((t) => ({ cls: t[1]!, text: t[2]! })))
    .find((texts) => texts[0]?.text === name);
  if (found === undefined) throw new Error(`The network map has no "${name}" callout for Home's scene.`);
  return { name, sub: found.find((t) => t.cls === 'nm-sub')?.text ?? '' };
}

/** A light under each plate, which comes on when the message gets there. */
const POOLS: Record<string, [number, number]> = { home: [9, 168], internet: [223, 172], resolver: [231, 78], web: [447, 172] };
const pools = (): string =>
  '<defs><radialGradient id="st-pool"><stop offset="0" class="sp" stop-opacity="1"/><stop offset=".5" class="sp" stop-opacity=".5"/><stop offset="1" class="sp" stop-opacity="0"/></radialGradient></defs>' +
  Object.entries(POOLS)
    .map(([id, [x, y]]) => `<ellipse class="st-pool" data-pool="${id}" cx="${x}" cy="${y}" rx="${id === 'resolver' ? 150 : 215}" ry="${id === 'resolver' ? 84 : 118}" fill="url(#st-pool)"/>`)
    .join('');

/** Lesson 1's map as the scene draws it: the web server's layer alone, the message's tag in the message's own colour. */
export function sceneSvg(drawn: string, url: string): string {
  const label = /aria-label="([^"]*)"/.exec(drawn)?.[1];
  const slot = /(<text\b[^>]*\sid="nm-url"[^>]*>)(<\/text>)/;
  if (label === undefined || !slot.test(drawn)) throw new Error("The network map is not drawn as Home's scene reads it.");
  const inner = removeElements(drawn, hiddenOnHome)
    .replace(/^<svg[^>]*>/, '')
    .replace(/<\/svg>\s*$/, '')
    .replace(slot, (_all, open: string, close: string) => `${open}${escape(url)}${close}`)
    // The tag takes the message's colour, not the lit orange.
    .replace(/<g class="nm-tag" id="nm-tag-1"([^>]*)>\s*<g class="iso-solid" data-lit="">/, '<g class="pkt" id="nm-tag-1"$1><g class="iso-solid">');
  return `<svg class="lm-svg nm" viewBox="-98 -40 640 290" role="img" aria-label="${label}">${pools()}${inner}</svg>`;
}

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

  const figure = drawNetMap(unit.scene.layers);
  const { M, O, TZ, routes } = figure.data as NetMapData;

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

  const web = unit.scene.parties.find((p) => p.place === 'web');
  if (web?.addr === undefined) throw new Error(`Home's scene labels the web server with its address, and ${HOME_LESSON} gives none.`);
  const places = [
    { at: 'laptop', ...callout(figure.svg, 'Your laptop') },
    { at: 'resolver', ...callout(figure.svg, 'DNS resolver') },
    { at: 'internet', ...callout(figure.svg, 'The internet') },
    { at: 'web', ...callout(figure.svg, 'Web server'), addr: web.addr },
  ];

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

  const used = ['laptop>resolver', 'resolver>laptop', 'laptop>web', 'web>laptop'];
  return {
    lesson: { url: entry.url, number: entry.number, title: entry.title },
    steps,
    questions,
    places,
    scene: sceneSvg(figure.svg, unit.scene.labels.url ?? ''),
    laptop: laptopWithPage('end'),
    engine: { M, O, TZ, routes: Object.fromEntries(used.map((k) => [k, routes[k]!])), messages },
    tracks: {
      first: { id: first.id, title: first.title, count: trackTotals(getEntries(first.id)).planned, rows: net.slice(0, SHOWN_FIRST).map(row), cover: cover(first.id, 'way1') },
      second: { id: second.id, title: second.title, count: trackTotals(getEntries(second.id)).planned, rows: shownDeep, cover: cover(second.id, 'way2') },
    },
    fact: { text: fact.text, doc: source.short, title: source.title, links: cites.map((c) => ({ section: c.section, url: c.url })) },
    last: firstSentence(unit.overview.hook),
  };
}

/** A track's cover, cropped close to its plate. */
function cover(trackId: string, tag: string): string {
  const id = TRACK_COVERS[trackId];
  if (id === undefined) throw new Error(`The ${trackId} track has no cover for Home.`);
  return cropViewBox(coverStill(id, tag), '96 62 410 290');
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
