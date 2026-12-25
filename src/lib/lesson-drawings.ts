/**
 * The drawings of the Lessons page: every lesson's own figure, stopped at one telling moment of its Watch, moved there
 * by the site's driver, with what it does not show taken out and what the lessons have in common written once.
 *
 * Build time only. It loads jsdom, so only an .astro file's frontmatter (and tests) may import it.
 */
// @ts-expect-error - no @types/jsdom in this project; jsdom is already here for the component tests
import { JSDOM } from 'jsdom';
import { drawFigure } from '../art/scenes';
import { drawNetMap, type NetMapData } from '../art/scenes/net-map';
import type { FigureId } from '../art/scenes/types';
import { getLesson } from '../content/registry';
import { deriveState, positionOf, stepEvents } from '../engine/timeline';
import { sceneViewOf } from '../scenes/driver';
import { DRIVERS } from '../scenes/drivers';

export interface LessonFigure {
  slug: string; figure: string; cls: string;
  frame: [number, number, number, number];
  ride: { kind: 'request' | 'reply'; on: number[][]; under: number[][]; o: number[] } | null;
  label: string | null;
}
export interface LessonFigures {
  figures: LessonFigure[]; // in the order of the slugs given
  store: string;           // hidden SVGs: shared parts, and one <g id="f-<slug>"> per lesson
  packet: string;          // the moving message's inner markup
}

/**
 * By lesson: the Watch step whose end the picture shows, and on the network map one of that step's own messages, which
 * crosses when the lesson comes into view (from > to, > again for a place on the way; a request or a reply).
 */
export const SHOT: Record<string, [step: number, way?: string, kind?: 'request' | 'reply']> = {
  'what-is-http': [4, 'web>laptop', 'reply'],
  'what-is-https': [6, 'laptop>web', 'request'],
  'what-is-tcp': [5, 'web>laptop', 'reply'],
  'what-is-udp': [2, 'laptop>call', 'request'],
  'what-is-ip': [4, 'router>web', 'request'],
  'what-is-dns': [2, 'resolver>root', 'request'],
  'what-is-dhcp': [5, 'router>laptop', 'reply'],
  'what-is-icmp': [2, 'web>laptop', 'reply'],
  'what-is-smtp': [6, 'out>in', 'request'],
  'what-is-pop3': [4, 'mail>laptop', 'reply'],
  'what-is-imap': [5, 'mail>laptop', 'reply'],
  'what-is-ftp': [4, 'laptop>files', 'request'],
  'what-is-ssh': [6, 'laptop>host', 'request'],
  'what-is-tls': [5, 'web>laptop', 'reply'],
  'osi-model': [10],
  packets: [4, 'web>d>laptop', 'reply'],
  'ip-address': [2],
  'mac-address': [4],
  switch: [3],
  arp: [1, 'laptop>router', 'request'],
  subnetting: [4],
  router: [4, 'isp>web', 'request'],
  dhcp: [4],
  ports: [1, 'laptop>server', 'request'],
  'tcp-udp': [4, 'laptop>voice', 'request'],
  nat: [4, 'web>router', 'reply'],
  firewalls: [2],
  proxies: [3, 'laptop>proxy', 'request'],
  'load-balancers': [2],
  vpn: [3, 'laptop>vpn', 'request'],
};

/** The part of each drawing the page shows, close to its plates: [x, y, w, h]. */
const FRAME: Record<FigureId, [number, number, number, number]> = {
  'net-map': [-96, -58, 660, 366], dhcp: [-76, -34, 674, 318], subnet: [-50, -44, 674, 366], firewall: [-103, -36, 658, 322],
  osi: [-14, -44, 507, 352], pool: [-34, -52, 592, 338], switch: [-88, 0, 708, 320],
};

/** Each part's light. The web's parts share theirs, in both tracks. */
export const PART_LIGHT: Record<string, 'blue' | 'green' | 'violet' | 'rose' | 'teal' | 'gold'> = {
  'web-page': 'blue', 'getting-there': 'green', 'behind-the-scenes': 'violet', email: 'rose', 'files-remote': 'teal', 'the-seal': 'gold',
  'big-picture': 'teal', 'local-network': 'gold', 'between-networks': 'green', 'across-internet': 'violet', web: 'blue', 'protect-scale': 'rose',
};

/** On a phone each part has one figure: the lesson of it whose drawing reads best small, and the corner of it to show [x, y, w, h]. */
export const PART_FACE: Record<string, { slug: string; box: [number, number, number, number] }> = {
  'web-page': { slug: 'what-is-http', box: [-84, 58, 215, 142] },
  'getting-there': { slug: 'what-is-udp', box: [86, 80, 280, 186] },
  'behind-the-scenes': { slug: 'what-is-dns', box: [136, -32, 210, 140] },
  email: { slug: 'what-is-imap', box: [338, 72, 212, 140] },
  'files-remote': { slug: 'what-is-ftp', box: [320, 46, 232, 154] },
  'the-seal': { slug: 'what-is-tls', box: [320, 46, 232, 154] },
  'big-picture': { slug: 'osi-model', box: [0, -26, 452, 288] },
  'local-network': { slug: 'switch', box: [-8, 8, 470, 300] },
  'between-networks': { slug: 'subnetting', box: [-2, 4, 450, 286] },
  'across-internet': { slug: 'nat', box: [126, -62, 424, 270] },
  web: { slug: 'what-is-https', box: [-84, 58, 215, 142] },
  'protect-scale': { slug: 'firewalls', box: [0, -14, 450, 286] },
};

/** Out of a drawing: what is hidden, the moving tags, the small print of the callouts (addresses, states), and the figure's own pool. */
const GONE = '[data-hidden],[display="none"],[style*="display: none"],[style*="opacity: 0"],[style*="opacity:0"],[opacity="0"],.lm-pool,.lm-orbit,title,desc,.nm-lead,.nm-lead-dot,.osi-lead,.osi-lead-dot,#nm-over,#nm-ring,#nm-trail,.nm-trail-edge,#nm-drop,.nm-tag:not(.nm-park *),[class*="-sub"],[class*="-addr"],[class*="-state"],[class*="-v-"],[class*="-health"],[class*="-net"],[class*="-ignore"],[class*="-half"]';

const kept = new Map<string, LessonFigures>();

/** The drawings of these lessons. Synchronous, drawn once per build and kept. */
export function lessonFigures(slugs: readonly string[]): LessonFigures {
  const key = slugs.join(' ');
  let drawn = kept.get(key);
  if (drawn === undefined) kept.set(key, (drawn = withDocument((document) => draw(document, slugs))));
  return drawn;
}

/**
 * Runs `work` with a jsdom `document` as the global one, which the drivers need. Other pages of a build render in this
 * process, so whatever was there before is put back, also when `work` throws. `work` must not wait for anything.
 */
function withDocument<T>(work: (document: Document) => T): T {
  const { window } = new JSDOM('<!doctype html><body></body>');
  const before = Object.getOwnPropertyDescriptor(globalThis, 'document');
  Object.defineProperty(globalThis, 'document', { configurable: true, writable: true, value: window.document });
  try {
    return work(window.document);
  } finally {
    if (before === undefined) delete (globalThis as { document?: Document }).document;
    else Object.defineProperty(globalThis, 'document', before);
    window.close();
  }
}

function draw(document: Document, slugs: readonly string[]): LessonFigures {
  const box = document.createElement('div');
  document.body.append(box);
  let packet = '';
  const drawn = slugs.map((slug) => {
    const lesson = getLesson(slug), shot = SHOT[slug];
    if (lesson === undefined || shot === undefined) throw new Error(`No drawing is chosen for the lesson "${slug}".`);
    const unit = lesson.units[0]!, id = lesson.figure, [step, way, kind] = shot;
    const { svg, data } = id === 'net-map' ? drawNetMap(unit.scene.layers) : drawFigure(id);
    box.innerHTML = svg;
    const root = box.querySelector<SVGSVGElement>(`svg[data-figure="${id}"]`)!;
    const p = positionOf(lesson, 0, 'step', step);
    DRIVERS[id].create(root, JSON.parse(JSON.stringify(data))).show(sceneViewOf(unit, deriveState(lesson, p, stepEvents(lesson, p).length)));
    if (!packet && id === 'net-map') {
      const tag = root.querySelector('#nm-tag-1')!.cloneNode(true) as Element;
      tag.querySelector('[data-lit]')!.removeAttribute('data-lit');
      tag.querySelectorAll('text,[id]').forEach((el) => (el.tagName === 'text' ? el.remove() : el.removeAttribute('id')));
      packet = tag.innerHTML;
    }
    for (const el of [...root.querySelectorAll(GONE)]) {
      // The callout lead to "Your router" stays, and so does everything on a board.
      if (el.matches('.nm-lead,.nm-lead-dot') && /Your router/.test(el.parentNode!.textContent!)) continue;
      if (id === 'net-map' || !el.closest('[class*="-board"]')) el.remove();
    }
    let ride: LessonFigure['ride'] = null;
    if (way !== undefined) {
      const { M, O, TZ, routes } = data as NetMapData;
      const stops = way.split('>');
      const points = stops.slice(1).flatMap((to, i) => {
        const route = routes[`${stops[i]}>${to}`];
        if (route === undefined) throw new Error(`The drawing of "${slug}" rides ${stops[i]}>${to}, and its map has no such route.`);
        return route.slice(i ? 1 : 0);
      });
      const at = ([x, y, z]: number[]) =>
        [O[0]! + M[0]! * x! + M[1]! * y! + M[2]! * z!, O[1]! + M[3]! * x! + M[4]! * y! + M[5]! * z!].map((v) => +v.toFixed(1));
      ride = { kind: kind!, on: points.map(at), under: points.map(([x, y]) => at([x!, y!, TZ])), o: O };
    }
    const figure: LessonFigure = { slug, figure: id, cls: root.getAttribute('class')!, frame: FRAME[id], ride, label: root.getAttribute('aria-label') };
    return { figure, body: root };
  });

  const defined = new Map<string, string>();
  for (const { figure, body } of drawn) {
    // ids are kept only where something points at them.
    const used = new Set([...body.innerHTML.matchAll(/url\(#([^)"]+)\)|href="#([^"]+)"/g)].map((m) => m[1] ?? m[2]));
    for (const el of body.querySelectorAll('[id]')) if (!used.has(el.id)) el.removeAttribute('id');
    for (const el of body.querySelectorAll('*'))
      for (const name of ['data-part', 'data-base', 'data-layer', 'data-settling', 'data-figure', 'data-seamless']) el.removeAttribute(name);
    for (const el of body.querySelectorAll('path')) el.setAttribute('d', relative(el.getAttribute('d')!));
    // Two drawings on one figure both define its clip paths. The store is one document, so the first one serves both.
    for (const el of body.querySelectorAll('[id]')) {
      const first = defined.get(el.id);
      if (first === undefined) defined.set(el.id, el.outerHTML);
      else if (first === el.outerHTML) el.remove();
      else throw new Error(`The drawing of "${figure.slug}" defines #${el.id} differently from an earlier one.`);
    }
  }

  return { figures: drawn.map((d) => d.figure), store: storeOf(document, drawn), packet };
}

/** A path in relative steps: the same shape in two places is then the same text, which packs far smaller. */
function relative(d: string): string {
  if (/[^MLZ\d\s.,-]/.test(d)) return d;
  const near = (n: number) => String(n / 10).replace(/^(-?)0\./, '$1.');
  const pair = (x: number, y: number) => {
    const b = near(y);
    return near(x) + (b[0] === '-' ? '' : ' ') + b;
  };
  let x = 0, y = 0, sx = 0, sy = 0;
  return d.replace(/([MLZ])([^MLZ]*)/g, (_, c: string, rest: string) => {
    if (c === 'Z') {
      [x, y] = [sx, sy];
      return 'z';
    }
    const v = (rest.match(/-?\d*\.?\d+/g) ?? []).map((n) => Math.round(Number(n) * 10));
    let out = '';
    for (let i = 0; i < v.length; i += 2) {
      const step = pair(v[i]! - x, v[i + 1]! - y);
      out += (i ? (step[0] === '-' ? '' : ' ') : c === 'M' ? 'm' : 'l') + step;
      [x, y] = [v[i]!, v[i + 1]!];
      if (c === 'M' && !i) [sx, sy] = [x, y];
    }
    return out;
  });
}

/** The hidden SVGs. What two drawings have in common is written once, as a shared part, and used by each. */
function storeOf(document: Document, drawn: { figure: LessonFigure; body: Element }[]): string {
  const LEAST = 200;
  const seen = new Map<string, number>();
  const count = (el: Element, cls: string) => {
    const key = cls + el.outerHTML;
    if (key.length <= LEAST) return;
    seen.set(key, (seen.get(key) ?? 0) + 1);
    for (const child of el.children) count(child, cls);
  };
  for (const { figure, body } of drawn) for (const child of body.children) count(child, figure.cls);

  const parts = new Map<string, string>();
  const shared = new Map<string, [id: string, html: string][]>();
  const share = (el: Element, cls: string) => {
    const key = cls + el.outerHTML;
    if (key.length <= LEAST || el.tagName === 'defs') return;
    if (seen.get(key)! > 1) {
      if (!parts.has(key)) {
        const id = `s${parts.size}`, own = el.cloneNode(true) as Element;
        parts.set(key, id);
        for (const child of [...own.children]) share(child, cls);
        shared.set(cls, [...(shared.get(cls) ?? []), [id, own.outerHTML]]);
      }
      const use = document.createElementNS('http://www.w3.org/2000/svg', 'use');
      use.setAttribute('href', `#${parts.get(key)}`);
      el.replaceWith(use);
    } else for (const child of [...el.children]) share(child, cls);
  };
  for (const { figure, body } of drawn) for (const child of [...body.children]) share(child, figure.cls);

  // A used part matches CSS on its own, away from its ancestors, so each carries its figure's class.
  const hidden = (cls: string, defs: string) => `<svg class="${cls} store" width="0" height="0" aria-hidden="true"><defs>${defs}</defs></svg>`;
  return [
    ...[...shared].map(([cls, list]) => hidden(cls, list.map(([id, html]) => `<g id="${id}" class="${cls}">${html}</g>`).join(''))),
    ...drawn.map(({ figure, body }) => hidden(figure.cls, `<g id="f-${figure.slug}" class="${figure.cls}">${body.innerHTML}</g>`)),
  ].join('\n');
}
