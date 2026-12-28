// The Lessons page in the browser (prototypes/d28-lessons.md): this browser's progress in the list, and which lesson
// the drawing shows. It reads storage and never writes it, and it asks for nothing over the network. The list itself
// never moves for pointing, focus or scrolling: only the drawing answers.
import { capitalised, drawingName, knownOf, lessonsState, rowHref, type StateTrack } from '../lib/lessons-state';
import { createSafeStorage } from '../lib/storage';
import { emptyProgress, LEGACY_PROGRESS_KEY, loadProgress, PROGRESS_KEY, sanitizeProgress } from '../progress/store';

interface Ride {
  kind: 'request' | 'reply';
  /** The message's way over the drawing, and the way under it that the trail follows. */
  on: number[][];
  under: number[][];
  o: number[];
}

interface Data {
  tracks: StateTrack[];
  drawings: Record<string, { name: string; full: string; cls: string; frame: number[]; ride: Ride | null }>;
  packet: string;
}

const NS = 'http://www.w3.org/2000/svg';
const all = <T extends Element>(selector: string, root: ParentNode = document): T[] => [...root.querySelectorAll<T>(selector)];
const one = <T extends Element>(selector: string, root: ParentNode = document): T => root.querySelector<T>(selector)!;

const { tracks, drawings, packet } = JSON.parse(document.getElementById('know')!.textContent!) as Data;
const sections = all<HTMLElement>('.track');
const rows = all<HTMLAnchorElement>('a.les');
const jumps = all<HTMLAnchorElement>('.jump');
const pane = one<HTMLElement>('.pane');
const figure = one<HTMLElement>('.pane__fig', pane);
/** Only the two pieces that take the part's colour: on the pane it would restyle the whole drawing on every frame. */
const lit = all<SVGElement | HTMLElement>('[data-light]', pane);
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const wide = matchMedia('(min-width: 1000px)');
const trackOf = (row: Element): string => row.closest('.track')!.id;
const rowOf = (track: string, slug: string): HTMLAnchorElement => rows.find((r) => r.dataset.slug === slug && trackOf(r) === track)!;

// ---------------------------------------------------------------- progress

const storage = createSafeStorage();
/** The row the page points at before any scroll: the lesson the key offers. */
let begin = rows[0]!;

/** Reads progress and writes it into the page, undoing whatever an earlier read wrote. */
function read(): void {
  const stored = loadProgress(storage);
  const data = sanitizeProgress(storage.available ? stored : emptyProgress(), knownOf(tracks));
  const state = lessonsState(tracks, data);

  for (const track of tracks) {
    for (const lesson of track.lessons) {
      const row = rowOf(track.id, lesson.slug);
      const mark = state.rows[lesson.slug]!;
      row.classList.toggle('is-done', mark.status === 'done');
      row.classList.toggle('is-started', mark.status === 'started');
      row.setAttribute('href', rowHref(lesson.url, mark));
      const at = one<HTMLElement>('.les__at', row);
      at.hidden = mark.status === 'new';
      at.classList.toggle('sr', mark.status === 'done');
      at.textContent = mark.status === 'done' ? 'Done' : mark.status === 'started' ? capitalised(mark.place) : '';
    }
  }

  for (const { id, count, done, total } of state.tracks) {
    const jump = jumps.find((j) => j.dataset.track === id)!;
    one('.jump__sum', jump).textContent = count;
    const bar = one<HTMLElement>('.jump__bar', jump);
    bar.hidden = !state.anyDone;
    bar.style.setProperty('--done', `${(done / total) * 100}%`);
  }

  const { heading, line, key, href, plain, begin: at } = state.opening;
  const go = one<HTMLAnchorElement>('#go');
  one('#say').textContent = heading;
  one('#more').textContent = line;
  one('span', go).textContent = key;
  go.setAttribute('href', href);
  go.classList.toggle('key--cap', plain);
  begin = rowOf(at.track, at.slug);
}

// ---------------------------------------------------------------- the drawing

let shown: HTMLAnchorElement | null = null;
let frame = 0;

/** A message's way across the drawing, at `from` of it to begin with: a trail under the plates and the packet on them. */
function crossing(over: SVGElement, ride: Ride): (k: number) => void {
  const cum = [0];
  ride.under.slice(1).forEach((p, i) => cum.push(cum[i]! + Math.hypot(p[0]! - ride.under[i]![0]!, p[1]! - ride.under[i]![1]!)));
  const trail = document.createElementNS(NS, 'polyline');
  const sent = document.createElementNS(NS, 'g');
  trail.setAttribute('class', `trail is-${ride.kind}`);
  sent.setAttribute('class', `pkt is-${ride.kind}`);
  sent.innerHTML = packet;
  over.append(trail, sent);
  return (k) => {
    const d = k * cum.at(-1)!;
    let i = 1;
    while (i < cum.length - 1 && cum[i]! < d) i++;
    const f = (d - cum[i - 1]!) / (cum[i]! - cum[i - 1]! || 1);
    const mix = (way: number[][]): number[] => way[i - 1]!.map((v, j) => v + (way[i]![j]! - v) * f);
    const [x, y] = mix(ride.on);
    trail.setAttribute('points', [...ride.under.slice(0, i), mix(ride.under)].map((p) => p.map((v) => v.toFixed(1)).join()).join(' '));
    sent.setAttribute('transform', `translate(${x!.toFixed(1)} ${y!.toFixed(1)}) scale(1.5) translate(${-ride.o[0]!} ${-ride.o[1]!})`);
  };
}

/** Points the wire and the drawing at a row. The new drawing comes in over the old, and its message crosses once. */
function show(row: HTMLAnchorElement): void {
  if (row === shown) return;
  const was = shown;
  shown = row;
  was?.classList.remove('is-on');
  row.classList.add('is-on');
  if (!wide.matches) return;

  const light = row.closest<HTMLElement>('.part')!.dataset.light!;
  for (const el of lit) el.dataset.light = light;
  const slug = row.dataset.slug!;
  if (was?.dataset.slug === slug) return; // the other track's row for the same lesson: the same drawing
  const { name, full, cls, frame: box, ride } = drawings[slug]!;
  one('.name', pane).textContent = name;
  one('.pane__full', pane).textContent = drawingName(name, full);

  cancelAnimationFrame(frame);
  const svg = document.createElementNS(NS, 'svg');
  const use = document.createElementNS(NS, 'use');
  svg.setAttribute('class', `${cls} show is-new`);
  svg.setAttribute('viewBox', box.join(' '));
  svg.dataset.slug = slug;
  use.setAttribute('href', `#f-${slug}`);
  svg.append(use);
  const old = all<SVGElement>('svg', figure);
  // The message moves in a layer of its own, so the drawing under it is painted once.
  const over = ride ? (svg.cloneNode() as SVGElement) : null;
  const at = ride ? crossing(over!, ride) : null;
  at?.(calm.matches ? 1 : 0);
  const fresh = over ? [svg, over] : [svg];
  figure.append(...fresh);
  svg.getBoundingClientRect();
  fresh.forEach((s) => s.classList.remove('is-new'));
  // What the two drawings share (the same map) does not blink.
  if (was === null || drawings[was.dataset.slug!]!.cls !== cls) old.forEach((o) => o.classList.add('is-new'));
  setTimeout(() => old.forEach((o) => o.remove()), calm.matches ? 0 : 330);
  if (at && !calm.matches) {
    const t0 = performance.now() + 380;
    const tick = (t: number): void => {
      const k = Math.min(Math.max((t - t0) / 1700, 0), 1);
      at(k < 0.5 ? 4 * k ** 3 : 1 - (-2 * k + 2) ** 3 / 2);
      if (k < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
  }
}

// ---------------------------------------------------------------- which lesson: the focused one, the one rested on, the one in view

/** The pointer's row, the wait before it counts, and the wait after scrolling (not 0 while the page moves). */
let over: HTMLAnchorElement | null = null;
let rest = 0;
let moving = 0;

/** 44% down the window: the line that says which track and which row are in view. */
const eye = (): number => innerHeight * 0.44;
const trackInView = (): HTMLElement => sections.findLast((t) => t.getBoundingClientRect().top < eye()) ?? sections[0]!;
const fromEye = (row: Element): number => {
  const box = row.getBoundingClientRect();
  return Math.abs((box.top + box.bottom) / 2 - eye());
};
const inView = (): HTMLAnchorElement => all<HTMLAnchorElement>('a.les', trackInView()).reduce((a, b) => (fromEye(b) < fromEye(a) ? b : a));
/** The row with keyboard focus, while it is on screen. */
function focused(): HTMLAnchorElement | null {
  const el = document.activeElement;
  if (!(el instanceof HTMLAnchorElement) || !el.matches('.les:focus-visible')) return null;
  const box = el.getBoundingClientRect();
  return box.bottom > 0 && box.top < innerHeight ? el : null;
}
const hovered = (): HTMLAnchorElement | null => (over?.matches(':hover') ? over : null);
const atTop = (): boolean => scrollY < 40;

/** The bar says which track you are reading: it follows the line, never the drawing. */
function here(): void {
  const id = trackInView().id;
  for (const jump of jumps) {
    if (jump.dataset.track === id) jump.setAttribute('aria-current', 'true');
    else jump.removeAttribute('aria-current');
  }
}
/** The drawing fills the pane once the opening is gone. */
const hold = (): void => {
  pane.classList.toggle('is-held', pane.getBoundingClientRect().top < innerHeight * 0.2);
};
function settle(): void {
  moving = 0;
  hold();
  show(focused() ?? hovered() ?? (atTop() ? begin : inView()));
}

// It changes when you stop, never as you move: a scroll or a new window size also drops a pointer's wait.
function move(): void {
  here();
  clearTimeout(rest);
  clearTimeout(moving);
  moving = window.setTimeout(settle, 100);
}
addEventListener('scroll', move, { passive: true });
addEventListener('resize', move);
for (const row of rows) {
  row.addEventListener('pointerenter', (event) => {
    if (event.pointerType === 'touch') return;
    over = row;
    clearTimeout(rest);
    if (!moving)
      rest = window.setTimeout(() => {
        if (!focused()) show(row);
      }, 140);
  });
  row.addEventListener('pointerleave', () => {
    over = null;
    clearTimeout(rest);
  });
  row.addEventListener('focus', () => {
    if (!row.matches(':focus-visible')) return;
    clearTimeout(moving);
    moving = 0;
    show(row);
  });
}
// WebKit loses the reader's place when the window crosses this width (the list is a size container): it is held and put back.
let place = scrollY;
addEventListener('scroll', () => {
  // While it crosses, WebKit's kept `wide` lags the query asked anew: that scroll is the loss, and is not recorded.
  if (matchMedia(wide.media).matches === wide.matches) place = scrollY;
}, { passive: true });
wide.addEventListener('change', () => {
  // In the next frame: at this moment the list is still laid out at its first, short height. A shorter page clamps it.
  // Only when the page is above the place, so that a reader scrolling on down is not pulled back.
  const at = place;
  if (scrollY < at) requestAnimationFrame(() => scrollTo({ top: at, behavior: 'instant' }));
  const row = shown;
  shown = null;
  row?.classList.remove('is-on');
  show(row ?? begin);
});

// Read again when another tab changes progress, and when Back brings the page back as it was.
function reread(): void {
  read();
  if (atTop() && !focused() && !hovered()) show(begin);
}
addEventListener('storage', (event) => {
  if (event.key === null || event.key === PROGRESS_KEY || event.key === LEGACY_PROGRESS_KEY) reread();
});
addEventListener('pageshow', (event) => {
  if (event.persisted) reread();
});

// The bar grows with its words (larger text): what stays under it follows its height.
const bar = one<HTMLElement>('.jumps');
new ResizeObserver(() => document.documentElement.style.setProperty('--bar', `${bar.offsetHeight}px`)).observe(bar);

read();
here();
hold();
show(atTop() && !location.hash ? begin : inView());
