// The picture of Home's scene: lesson 1's network map, the message riding its cables, the slip that says what it says and
// the names over the map. Its markup is src/components/HomePicture.astro. It draws one moment, the step and the time into
// it, for the frame the page gives it; only the camera remembers where it was. The page's steps, words and controls are
// home-scene.ts's, so another picture can be swapped in behind the same four calls.

interface Message {
  from: string;
  to: string;
  kind: 'request' | 'reply';
  words?: string;
  lines: string[];
}
interface Engine {
  M: number[];
  O: [number, number];
  TZ: number;
  routes: Record<string, number[][]>;
  messages: Message[][];
}
type Point = number[];
interface Ride {
  pts: Point[];
  cum: number[];
  total: number;
  flat: Point[];
}
interface Row extends Message {
  t0: number;
  go: number;
  land: number;
  off: number;
}
interface Camera {
  x: number;
  y: number;
  s: number;
  px: number;
  py: number;
}
export interface Frame {
  /** The stage, in pixels. */
  W: number;
  H: number;
  wide: boolean;
  /** The foot of the Enter key while the scene waits. */
  barFoot: number;
  /** On a phone, the height the words take at the foot. */
  sheet: number;
  /** The foot of the small address bar. */
  roof: number;
  /** Where the caption ends. */
  capRight: number;
  /** What a name must not stand on: the step's words, the controls and the bar, as left, top, right, bottom on the stage. */
  keep: number[][];
}
type Cached = Element & { [key: `_${string}`]: string };

const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document): T => r.querySelector<T>(s)!;
const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document): T[] => [...r.querySelectorAll<T>(s)];

/** `words` is how many words each step shows, which sets how long it lasts. */
export function homePicture(stage: HTMLElement, frame: Frame, words: number[]) {
  const { M, O, TZ, routes, messages } = JSON.parse(document.getElementById('engine')!.textContent!) as Engine;
  const svg = $<SVGSVGElement>('#map svg', stage);
  const over = $('#over', stage);
  const wires = $<SVGSVGElement>('svg', over);
  const talk = $('.talk', over);
  const pkt = $<SVGElement>('#nm-tag-1');
  const trail = $<SVGElement>('#nm-trail');
  const conns = $<SVGElement>('#nm-conns');
  const LAST = messages.length;
  const END = LAST + 1;

  // ---- rides along the cables, as the lesson's own driver measures them
  const screen = ([x, y, z]: Point): Point => [M[0]! * x! + M[1]! * y! + M[2]! * z!, M[3]! * x! + M[4]! * y! + M[5]! * z!];
  const flat = ([x, y]: Point): Point => {
    const [a, b] = screen([x!, y!, TZ]);
    return [O[0] + a!, O[1] + b!];
  };
  const rides: Record<string, Ride> = Object.fromEntries(
    Object.entries(routes).map(([key, pts]) => {
      const cum = [0];
      pts.slice(1).forEach((p, i) => cum.push(cum[i]! + Math.hypot(p[0]! - pts[i]![0]!, p[1]! - pts[i]![1]!)));
      return [key, { pts, cum, total: cum.at(-1)!, flat: pts.map(flat) }];
    }),
  );
  const seat = (r: Ride, k: number): [number, number] => {
    const d = k * r.total;
    let i = 1;
    while (i < r.cum.length - 1 && r.cum[i]! < d) i++;
    return [i, (d - r.cum[i - 1]!) / (r.cum[i]! - r.cum[i - 1]! || 1)];
  };
  const mix = (a: Point, b: Point, f: number): Point => a.map((v, i) => v + (b[i]! - v) * f);
  const at = (r: Ride, k: number, list: Point[]): Point => {
    const [i, f] = seat(r, k);
    return mix(list[i - 1]!, list[i]!, f);
  };
  const ease = (x: number): number => {
    x = Math.min(Math.max(x, 0), 1);
    return x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2;
  };

  // ---- the timetable: a message is said, rides, and rests; a step also lasts long enough to read
  const PACE = [
    { say: 0, ride: 0, rest: 0 },
    { say: 1000, ride: 2300, rest: 1100 },
    { say: 800, ride: 1900, rest: 700 },
    { say: 2300, ride: 2300, rest: 2300 },
    { say: 700, ride: 1500, rest: 500 },
  ];
  const plan = messages.map((list, i) => {
    let t = i ? 900 : 0;
    const rows: Row[] = list.map((m) => {
      const p = PACE[i]!;
      const r = { ...m, t0: t, go: t + p.say, land: t + p.say + p.ride, off: t + p.say + p.ride + p.rest };
      t = r.off;
      return r;
    });
    return { rows, ms: Math.max(t + 900, 2600 + words[i]! * 200) };
  });

  // ---- the camera: a point of the map, how many pixels a unit takes, and where on the page that point sits
  const LAPTOP = [2, 112];
  const HOME = [16, 138];
  const RESOLVER = [231, 40];
  const ALL = [223, 112];
  const cam: Camera = { x: 0, y: 0, s: 1, px: 0, py: 0 };
  const vel: Camera = { x: 0, y: 0, s: 0, px: 0, py: 0 };
  const AXES = ['x', 'y', 's', 'px', 'py'] as const;
  const BELOW = 150; // the map runs this far past the stage
  let still = true;

  function shot(n: number, time: number): Camera {
    const fill = Math.min(frame.W / 606, (frame.H - frame.barFoot + 60) / 190); // waiting: edge to edge, or smaller where the screen is short, so the laptop shows
    if (n === 0) return frame.wide ? { x: 223, y: 118, s: fill, px: frame.W * 0.5, py: frame.barFoot + 22 + 146 * fill } : { x: 14, y: 128, s: frame.W / 172, px: frame.W * 0.5, py: frame.barFoot + (frame.H - frame.barFoot) * 0.5 };
    const px = frame.wide ? frame.W * 0.665 : frame.W * 0.5;
    const top = frame.roof;
    const foot = frame.wide ? frame.H - 110 : frame.H - frame.sheet;
    const py = top + (foot - top) * (frame.wide ? 0.55 : 0.64);
    const room = frame.wide ? frame.W * 0.62 : frame.W;
    const near = (p: Point, units: number): Camera => ({ x: p[0]!, y: p[1]!, s: Math.min(room / units, frame.wide ? (foot - top) / (units * 0.68) : 2.9), px, py });
    if (n === 1) return near(LAPTOP, frame.wide ? 225 : 150);
    if (n === END) return near([4, 116], frame.wide ? 170 : 128);
    const { rows } = plan[n - 1]!;
    const row = rows.findLast((r) => time >= r.t0) ?? rows[0]!;
    const ride = rides[`${row.from}>${row.to}`]!;
    const p = at(ride, ease((time - row.go) / (row.land - row.go)), ride.flat);
    if (n === LAST && time > rows.at(-1)!.land + 200) return near(LAPTOP, frame.wide ? 230 : 150);
    // On a wide page both ends stay in view; on a phone the camera rides with the message.
    if (!frame.wide) return near([p[0]!, p[1]! - 14], 190);
    return n === 2 ? near(mix(mix(HOME, RESOLVER, 0.5), p, 0.16), 405) : near(mix(ALL, p, 0.62), 420);
  }
  function move(to: Camera, dt: number): void {
    for (const k of AXES) {
      if (still) {
        cam[k] = to[k];
        vel[k] = 0;
        continue;
      }
      // a damped spring
      const w = 2 / 0.62;
      const x = w * dt;
      const e = 1 / (1 + x + 0.48 * x * x + 0.235 * x * x * x);
      const d = cam[k] - to[k];
      const v = (vel[k] + w * d) * dt;
      vel[k] = (vel[k] - w * v) * e;
      cam[k] = to[k] + (d + v) * e;
    }
    still = false;
    svg.setAttribute('viewBox', `${(cam.x - cam.px / cam.s).toFixed(2)} ${(cam.y - cam.py / cam.s).toFixed(2)} ${(frame.W / cam.s).toFixed(2)} ${((frame.H + BELOW) / cam.s).toFixed(2)}`);
  }
  const slipHtml = (row: Row): string => `<i class="sign"></i> ${row.words ? esc(row.words) : ''}<span class="name">${row.lines.map(esc).join('<br>')}</span>`;
  const onPage = ([x, y]: Point): Point => [cam.px + (x! - cam.x) * cam.s, cam.py + (y! - cam.y) * cam.s];

  /** How far above the message its words must stand to clear what is under them, in map units: the laptop's lid, the cabinet, the racks. */
  const ramp = (v: number, a: number, b: number): number => {
    v = Math.min(Math.max((v - a) / (b - a), 0), 1);
    return v * v * (3 - 2 * v);
  };
  const clear = ([x, y]: Point): number => 30 + 62 * (1 - ramp(x!, 20, 95)) + 78 * ramp(x!, 350, 425) + 34 * (1 - ramp(y!, 62, 110));

  // ---- the state of the map at one moment
  const PLACES: Record<string, { at: Point; by: Point; end?: boolean; over?: number; low?: Point }> = {
    laptop: { at: [-28, 172], by: [-26, 44], end: true },
    resolver: { at: [262, 2], by: [44, -16], over: 24, low: [250, 92] },
    internet: { at: [232, 205], by: [30, 34] },
    web: { at: [470, 184], by: [22, 40] },
  };
  const set = (el: Element, k: string, v: string): void => {
    const cached = el as Cached;
    if (cached[`_${k}`] === v) return;
    cached[`_${k}`] = v;
    if (k === 'html') el.innerHTML = v;
    else el.setAttribute(k, v);
  };
  const on = (sel: string, yes: boolean): void => $$<Element>(sel, svg).forEach((el) => el.classList.toggle('on', yes));
  let last = '';
  function paint(n: number, time: number): void {
    const rows = n >= 1 && n <= LAST ? plan[n - 1]!.rows : [];
    const i = rows.findLastIndex((r) => time >= r.t0);
    const row = rows[i];
    const k = row ? ease((time - row.go) / (row.land - row.go)) : 0;
    const sent = !!row && time >= row.go;
    const landed = !!row && time >= row.land;
    const showing = !!row && (time < row.off || i === rows.length - 1);
    // lights: changed only when they change
    const reached = new Set(['home']);
    if (n >= 3) for (const p of ['internet', 'resolver', 'web']) reached.add(p);
    if (n === 2) {
      if (i > 0 || k > 0.3) reached.add('internet');
      if (i > 0 || k > 0.72) reached.add('resolver');
    }
    if (n === 3 && i === 0 && k < 0.85) reached.delete('web');
    if (n === 0) reached.delete('internet');
    const busy = new Set(['laptop']);
    if (row) {
      if (sent && k < 0.5) busy.add(row.from);
      if (landed) busy.add(row.to);
    }
    const open = n > 3 || (n === 3 && i === 2 && landed);
    const pageText = n === END || (n === LAST && (i > 1 || (i === 1 && landed)));
    const pics = n === END || (n === LAST && i === 3 && landed);
    const there = n === 2 && ((i === 0 && landed) || (i === 1 && k < 0.12)); // on a phone the cabinet is named only while the message is at it
    const key = [n, there, frame.wide, ...reached, '|', ...busy, open, pageText, pics].join();
    if (key !== last) {
      last = key;
      $$<SVGElement>('.st-pool', svg).forEach((el) => el.classList.toggle('on', reached.has(el.dataset.pool!)));
      on('#nm-busy-laptop', true);
      on('#nm-busy-resolver', busy.has('resolver'));
      on('#nm-http-busy-web', busy.has('web'));
      $$<SVGElement>('#nm-page [data-part]', svg).forEach((el) => {
        el.style.opacity = (el.dataset.part === 'text' ? pageText : pics) ? '1' : '0';
      });
      conns.innerHTML = open ? `<polyline class="nm-conn" points="${rides['laptop>web']!.flat.map((p) => p.join()).join(' ')}"/>` : '';
      const show =
        [[], ['laptop'], frame.wide ? ['laptop', 'resolver', 'internet'] : ['laptop', there ? 'resolver' : ''], ['laptop', 'internet', 'web'], ['laptop', 'internet', 'web'], ['laptop', 'web'], []][n] ?? [];
      $$('.place', over).forEach((el) => el.classList.toggle('on', show.includes(el.dataset.at!)));
    }
    // the message, its trail, and what it says
    let lines = '';
    let slip: number[] | null = null;
    if (showing) {
      const r = rides[`${row.from}>${row.to}`]!;
      const p = at(r, k, r.pts);
      const f = at(r, k, r.flat);
      const [seg] = seat(r, k);
      const [x, y] = screen(p) as [number, number];
      pkt.setAttribute('transform', `translate(${(x + O[0]).toFixed(2)} ${(y + O[1]).toFixed(2)}) scale(1.45) translate(${-O[0]} ${-O[1]})`);
      pkt.style.opacity = '1';
      set(pkt, 'class', `pkt is-${row.kind}`);
      set(trail, 'class', `nm-trail is-${row.kind}`);
      trail.setAttribute('points', [...r.flat.slice(0, seg), f].map((q) => q.map((v) => v.toFixed(1)).join()).join(' '));
      trail.style.opacity = sent ? '.95' : '0';
      set(talk, 'html', slipHtml(row));
      set(talk, 'class', `talk on is-${row.kind}${row.words ? '' : ' is-open'}`);
      const w = talk.offsetWidth;
      const h = talk.offsetHeight;
      const [cx, cy] = onPage([O[0] + x, O[1] + y - 6]) as [number, number];
      const rise = clear(f) * cam.s;
      const lx = Math.min(Math.max(cx - w / 2, frame.capRight), frame.W - w - 12);
      const ly = Math.max(cy - rise - h, frame.roof);
      talk.style.transform = `translate(${lx.toFixed(1)}px,${ly.toFixed(1)}px)`;
      slip = [lx, ly, lx + w, ly + h];
      const fx = Math.min(Math.max(cx, lx + 24), lx + w - 24);
      if (cy > ly + h) lines += `<line class="m is-${row.kind}" x1="${fx}" y1="${ly + h - 1}" x2="${cx}" y2="${cy}"/>`;
    } else {
      pkt.style.opacity = '0';
      trail.style.opacity = '0';
      talk.classList.remove('on');
      (talk as unknown as Cached)._class = '';
    }
    for (const el of $$('.place', over)) {
      const s = PLACES[el.dataset.at!]!;
      const a = onPage(frame.wide ? s.at : (s.low ?? s.at)) as [number, number];
      const end = s.end && frame.wide;
      const dx = frame.wide ? s.by[0]! : s.by[0]! * 0.5;
      const w = el.offsetWidth;
      const x = a[0] + dx;
      // no room beside the figure: the label goes above it
      const above = frame.wide && !!s.over && x + 8 + w > frame.W - 12;
      // Above the figure the name's foot stays put: larger text makes it taller than the 46px it has at 100%.
      const grown = above ? Math.max(0, el.offsetHeight - 46) : 0;
      const y = a[1] + (above ? -40 - s.over! * cam.s - grown : frame.wide ? s.by[1]! : s.by[1]! * 0.6);
      const inside = y > 140 && a[0] > (frame.wide && n ? frame.capRight - 20 : 0) && a[0] < frame.W - 40 && (n === 0 || y < (frame.wide ? frame.H - 150 : frame.H - frame.sheet - 30));
      const left = Math.min(Math.max(end ? x - w - 8 : x + 8, 14), frame.W - w - 12);
      const covered = !!slip && left < slip[2]! + 8 && left + w > slip[0]! - 8 && y - 12 < slip[3]! + 6 && y + 32 > slip[1]! - 6;
      const top = y - 12;
      const foot = top + el.offsetHeight;
      const onWords = frame.keep.some(([l, t, r, b]) => left < r! && left + w > l! && top < b! && foot > t!);
      const shown = inside && !covered && !onWords;
      el.style.visibility = shown ? 'visible' : 'hidden';
      el.style.transform = `translate(${left.toFixed(1)}px,${(y - 12).toFixed(1)}px)`;
      // Larger text (a name is 17px at 100%): the pointer stops at its name's edge, where the window has pushed it across.
      const stop = above ? (grown ? foot : y + 30) : x > left && x < left + w && parseFloat(getComputedStyle(el).fontSize) > 17 ? Math.min(Math.max(a[1], top), foot) : y;
      if (shown && el.classList.contains('on')) lines += `<line x1="${a[0]}" y1="${a[1]}" x2="${above ? Math.max(x, left + 14) : x}" y2="${stop}"/><circle cx="${a[0]}" cy="${a[1]}" r="3"/>`;
    }
    set(wires, 'html', lines);
  }

  return {
    /** How long a step lasts, in ms. */
    ms: (n: number): number => plan[n - 1]!.ms,
    /** The height of the tallest slip step `n` shows, at the size of text and window there is now. */
    slip(n: number): number {
      const { innerHTML, className } = talk;
      const tall = (plan[n - 1]?.rows ?? []).map((row) => {
        talk.className = `talk is-${row.kind}${row.words ? '' : ' is-open'}`;
        talk.innerHTML = slipHtml(row);
        return talk.offsetHeight;
      });
      // Back as the moment had it, so what `set` remembers still holds.
      talk.innerHTML = innerHTML;
      talk.className = className;
      return Math.max(0, ...tall);
    },
    /** The next draw jumps to its view instead of gliding there. */
    cut(): void {
      still = true;
    },
    /** The frame changed: what is lit and named is worked out again. */
    repaint(): void {
      last = '';
    },
    /** Draws step `n` at `time`, moving the camera `dt` seconds on. Returns whether the camera has arrived. */
    draw(n: number, time: number, dt: number): boolean {
      const to = shot(n, time);
      move(to, dt);
      paint(n, time);
      return AXES.every((k) => Math.abs(cam[k] - to[k]) < 0.004 * (k === 's' ? 1 : 40));
    },
  };
}

function esc(text: string): string {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
