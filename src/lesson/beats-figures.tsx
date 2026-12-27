import type { FigureId } from '../art/scenes/types';
import type { MessageEvent, NoteEvent, Row, SceneEvent, Step, Unit } from '../content/schema';
import { appliedEvents, type DerivedState } from '../engine/timeline';
import { beatsOf } from '../scenes/beats';
import { marksOf, type PanelMark } from '../scenes/driver';
import { CHECK_TEXT } from './panels/RulesPanel';
import { Line, linesOf, markOf, wayOf, widthOf, type Fit, type Said } from './SceneBeats';
import type { GlyphKind } from './LogPanel';
import { nameOnFigure } from './senders';

/**
 * The Network pane, one beat at a time, on a figure of its own (`hasOwnFigure`; prototypes/d35-beats.md): the line, and no window, for
 * the figure shows each device's state beside it. This file has what the line says there, and where the figure and the line stand.
 */

/** The figure each unit has, whose places the senders' names are for (`senders.ts`). */
const FIGURE: Record<string, FigureId> = { dhcp: 'dhcp', 'mac-address': 'dhcp', firewalls: 'firewall', 'ip-address': 'subnet', subnetting: 'subnet', 'load-balancers': 'pool', osi: 'osi', switch: 'switch' };
/** Whose table it is, where the figure has the device that keeps it. */
const KEEPER: Record<string, string> = { 'mac-table': 'Switch', leases: 'Router', pool: 'Load balancer', conns: 'Firewall' };

// ---------- What the line says ----------

/** One beat, and the mark of the event log that stands before it. */
export type SaidHere = Said & { glyph: GlyphKind };

/** A note's own words in the log, which say what it is about: the layer and whose it is, what was read or worked out and its value, or who gave no answer. */
function noteSaid(unit: Unit, { log, cues }: NoteEvent): { mark: string; way: string } {
  const { layer, where, addr, kind, worked, value } = log as Partial<Row>;
  if (layer !== undefined) return { mark: layer, way: where! };
  if (worked !== undefined) return { mark: worked, way: value! };
  if (addr !== undefined) return { mark: addr, way: kind === '—' ? '' : kind! };
  const quiet = cues?.find((c) => c.cue === 'no-answer')?.arg;
  return { mark: markOf(unit, unit.scene.log.legend.some((l) => l.kind === 'change') ? 'change' : 'note'), way: quiet === undefined ? '' : nameOnFigure(FIGURE[unit.id]!, quiet)! };
}

/** A beat as the line has it. `landed` is false until a message at the firewall has been let in or turned away. */
export function saidHere(unit: Unit, step: Step, e: SceneEvent, landed = true): SaidHere {
  if (e.type === 'table') {
    const { panel } = unit.scene;
    const def = panel?.type === 'table' ? panel.table : panel?.type === 'rules' ? panel.conns : null;
    return { plain: e.summary, way: KEEPER[e.table] ?? '', tag: '', mark: def?.title ?? '', count: '', glyph: 'note' };
  }
  const rows = step.events.filter((m) => m.type !== 'table');
  const count = rows.length > 1 ? `${rows.indexOf(e) + 1}\u00a0of\u00a0${rows.length}` : '';
  if (e.type === 'note') return { plain: e.plain, ...noteSaid(unit, e), tag: '', count, glyph: e.glyph ?? (unit.scene.log.legend.some((l) => l.kind === 'change') ? 'change' : 'note') };
  // A reader's request goes to the load balancer: its sentence says which server that passes it to. A visitor's goes to the web server, wherever the firewall stops it.
  const to = unit.id === 'load-balancers' && e.kind === 'request' ? { ...e, to: 'balancer' } : e.to === 'firewall' ? { ...e, to: 'web' } : e;
  const blocked = landed && e.outcome === 'blocked';
  const decision = (e.log as Row)['decision'];
  return {
    plain: e.plain,
    way: wayOf(unit, to, (place) => nameOnFigure(FIGURE[unit.id]!, place)),
    tag: e.tag.toUpperCase(),
    mark: '',
    count: decision === undefined ? count : landed ? decision : '',
    glyph: blocked ? 'blocked' : e.kind,
  };
}

/** A rule the firewall reads, as its list has it, and whether it fits: or, of the two things a rule looks at, which one does not. */
export function ruleSaid(rows: readonly Row[], { row, state }: PanelMark, e: MessageEvent): SaidHere {
  const { '#': n, action, port, source, note } = rows[row] as Record<string, string>;
  const wrong = (e.log as Row)['service']!.startsWith(port!) ? 'source' : 'port';
  return { plain: `${note}: ${action}, port ${port}, source ${source}.`, way: state === 'miss' ? `${CHECK_TEXT.miss}: wrong ${wrong}` : CHECK_TEXT[state], tag: '', mark: `Rule ${n}`, count: '', glyph: state === 'deny' ? 'blocked' : state === 'allow' ? 'request' : 'note' };
}

/** Everything the line says in the unit. */
const everySaid = new WeakMap<Unit, SaidHere[]>();
export function saysOf(unit: Unit): SaidHere[] {
  const known = everySaid.get(unit);
  if (known !== undefined) return known;
  let rules = unit.scene.panel?.type === 'rules' ? unit.scene.panel.rules.initialRows : [];
  const says = unit.steps.flatMap((s) =>
    s.events.flatMap((e) => {
      if (e.type === 'table' && e.table === 'rules' && e.rows !== undefined) rules = e.rows;
      if (!beatsOf(unit)(e)) return [];
      const here = [saidHere(unit, s, e), saidHere(unit, s, e, false)];
      return e.type === 'message' && e.check !== undefined ? [...here, ...marksOf(e.check).flatMap((m) => [ruleSaid(rules, { ...m, state: 'check' }, e), ruleSaid(rules, m, e)])] : here;
    }),
  );
  everySaid.set(unit, says);
  return says;
}

export interface FigureBeatsProps {
  unit: Unit;
  step: Step;
  derived: DerivedState;
  /** The event the pane is showing on its way, or null when the scene is settled. */
  flight: SceneEvent | null;
  /** The firewall has decided on the message in flight. */
  taken: boolean;
  /** The rule being read, or read last, while the firewall has yet to decide. */
  rule: PanelMark | undefined;
  fit: Fit;
}

export function FigureBeats({ unit, step, derived, flight, taken, rule, fit }: FigureBeatsProps) {
  const isBeat = beatsOf(unit);
  const playing = flight !== null && isBeat(flight) ? flight : null;
  // Back from the Sequence view while the step's first message is on its way: it is not replayed, and it has not landed.
  const done = appliedEvents(derived).findLast(isBeat);
  const now = playing ?? done ?? step.events.find(isBeat) ?? null;
  const landed = now === done || taken;
  const say = now === null ? null : now.type === 'message' && !landed && rule !== undefined ? ruleSaid(derived.tables['rules']!.rows, rule, now) : saidHere(unit, step, now, landed);
  const { left, top, width, height } = fit.band;
  return (
    <div className="beats">
      <div className="beats__band" style={{ left, top, width, height }}>
        <Line say={say} glyph={say?.glyph ?? null} plain={say?.plain ?? step.idle} tagged={say !== null && say.tag !== ''} way />
      </div>
    </div>
  );
}

// ---------- Where the figure and the line stand ----------

/** A callout on a figure too small for its own words: a point of the figure, in its units, and a shift from there in px; which side of it the words stand, across and up; and how wide they are, in px, whole and without the second lines. */
interface Pin {
  at: [number, number];
  shift?: number;
  x: 'left' | 'over' | 'right';
  y: 'up' | 'beside' | 'down';
  /** Its rows and their width: with every line it has, and with its name and its state alone. */
  all: [number, number];
  names: [number, number];
}
interface Place {
  /** The figure's frame (`viewBox`) and the clear space inside its edges. */
  frame: [number, number, number, number];
  pad: number;
  /** The top of the tallest thing on the plate, whose own ends are the same in every figure. */
  top: number;
  calls: Record<string, Pin>;
}
const PLATE = { from: 7, to: 441, bottom: 262 };
/** Along the plate's near left edge, from its corner: how far down it goes for each unit across. */
const EDGE = { x: 7, y: 142, slope: 0.484 };
/** An address of this many characters at 12px, a name in capitals, and the longest verdict. */
const mono = (letters: number): number => Math.ceil(letters * 7.6);
const caps = (letters: number): number => Math.ceil(letters * 9.1);
const VERDICT = 68;

const PLACES: Record<string, Place> = {
  switch: {
    frame: [-85, 4, 703, 316], pad: 18, top: 24,
    calls: {
      Laptop: { at: [135, 42], x: 'left', y: 'up', all: [3, mono(17)], names: [2, caps(14)] },
      Router: { at: [224, 38], x: 'right', y: 'up', all: [3, mono(17)], names: [2, caps(14)] },
      Switch: { at: [366, 100], x: 'right', y: 'beside', all: [2, 112], names: [1, caps(6)] },
      Printer: { at: [366, 214], x: 'right', y: 'down', all: [3, mono(17)], names: [2, caps(15)] },
      TV: { at: [250, 262], x: 'left', y: 'down', all: [3, mono(17)], names: [2, caps(10)] },
    },
  },
  firewalls: {
    frame: [-101, -33, 652, 319], pad: 16, top: -5,
    calls: {
      Visitor: { at: [84, 60], x: 'left', y: 'beside', all: [3, mono(12)], names: [1, caps(7)] },
      Admin: { at: [84, 176], x: 'left', y: 'down', all: [3, 122], names: [1, caps(5)] },
      Firewall: { at: [205, 12], x: 'left', y: 'up', all: [2, 140], names: [1, caps(8)] },
      'Web server': { at: [288, 24], x: 'right', y: 'beside', all: [2, caps(10)], names: [1, caps(10)] },
      'Rule list': { at: [380, 212], x: 'right', y: 'down', all: [2, 98], names: [1, caps(9)] },
    },
  },
  dhcp: {
    frame: [-73, -30, 668, 318], pad: 16, top: 25,
    calls: {
      Laptop: { at: [102, 60], x: 'left', y: 'beside', all: [3, mono(17)], names: [2, 100] },
      Router: { at: [264, 44], x: 'right', y: 'up', all: [3, 114], names: [1, caps(6)] },
      'Lease table': { at: [412, 110], x: 'right', y: 'beside', all: [2, 128], names: [1, caps(11)] },
      Phone: { at: [340, 222], x: 'right', y: 'down', all: [3, mono(17)], names: [2, 106] },
    },
  },
  'mac-address': {
    frame: [-73, -30, 668, 318], pad: 16, top: 25,
    calls: {
      Laptop: { at: [102, 60], x: 'left', y: 'beside', all: [3, mono(17)], names: [2, mono(17)] },
      Router: { at: [264, 44], x: 'right', y: 'up', all: [3, mono(17)], names: [2, VERDICT] },
      TV: { at: [412, 110], x: 'right', y: 'beside', all: [3, mono(17)], names: [2, VERDICT] },
      Phone: { at: [340, 222], x: 'right', y: 'down', all: [3, mono(17)], names: [2, VERDICT] },
    },
  },
  osi: {
    frame: [-14, -38, 507, 346], pad: 14, top: 16,
    calls: {
      'Your laptop': { at: [111, 12], x: 'over', y: 'up', all: [2, caps(11)], names: [1, caps(11)] },
      Router: { at: [235, 76], x: 'over', y: 'up', all: [2, 68], names: [1, caps(6)] },
      'Web server': { at: [361, 12], x: 'over', y: 'up', all: [2, caps(10)], names: [1, caps(10)] },
    },
  },
  'load-balancers': {
    frame: [-32, -49, 589, 335], pad: 16, top: 6,
    calls: {
      'Server A': { at: [420, 62], shift: -52, x: 'right', y: 'beside', all: [3, 104], names: [2, 104] },
      'Server B': { at: [420, 62], x: 'right', y: 'beside', all: [3, 104], names: [2, 104] },
      'Server C': { at: [420, 62], shift: 52, x: 'right', y: 'beside', all: [3, 104], names: [2, 104] },
      'Load balancer': { at: [310, 240], x: 'right', y: 'down', all: [3, caps(13)], names: [1, caps(13)] },
      You: { at: [66, 74], x: 'over', y: 'up', all: [1, caps(3)], names: [1, caps(3)] },
      'Reader 2': { at: [96, 188], x: 'left', y: 'down', all: [1, caps(8)], names: [1, caps(8)] },
      'Reader 3': { at: [172, 224], x: 'left', y: 'down', all: [1, caps(8)], names: [1, caps(8)] },
    },
  },
};
const OFFICE: Place = {
  frame: [-48, -42, 669, 366], pad: 16, top: 33,
  calls: {
    Sales: { at: [132, 48], x: 'left', y: 'up', all: [4, mono(20)], names: [2, mono(16)] },
    'Office router': { at: [236, 46], x: 'right', y: 'up', all: [3, mono(23)], names: [1, caps(13)] },
    'Provider’s router': { at: [322, 86], x: 'right', y: 'up', all: [2, mono(23)], names: [1, caps(17)] },
    Design: { at: [364, 196], x: 'right', y: 'down', all: [3, mono(16)], names: [2, mono(16)] },
    Servers: { at: [130, 205], x: 'left', y: 'down', all: [3, mono(20)], names: [2, mono(16)] },
    'Guest Wi-Fi': { at: [285, 266], x: 'right', y: 'down', all: [3, mono(19)], names: [2, mono(16)] },
  },
};
PLACES['ip-address'] = OFFICE;
PLACES['subnetting'] = OFFICE;

/** The callouts' own words are 12px from this scale: the smallest, a name, is 11.5 units. Nothing is larger than the figure has always been (console.css). */
const AS_DRAWN = 12 / 11.5;
const TALLEST = 440;
/** A row of a callout's words where they are 12px, and the clear space at the pane's ends. */
const ROW = 14;
const ENDS = 5;
/** With all its lines a figure may be this much smaller than with its names and states alone. Smaller than `LEAST` with those, it has no words: the line says who does what. */
const WORTH = 0.8;
const LEAST = 0.3;
/** The line: clear space under it, and between it and the figure; its widest, and in a column beside the figure. */
const UNDER = { edge: 8, gap: 8, widest: 720, phone: 500 };
const SIDE = { edge: 10, gap: 12, from: 180, to: 300 };

/** Where a callout's words begin or end, across, and the top of their first row, from the figure's own (0, 0), in px. */
export interface Call {
  name: string;
  left: number;
  top: number;
  width: number;
  height: number;
}

type Lines = 'all' | 'names' | 'none';
const callsAt = ({ calls }: Place, lines: Lines, scale: number): Call[] =>
  (lines === 'none' ? [] : Object.entries(calls)).map(([name, { at, shift = 0, x, y, [lines as 'all' | 'names']: [rows, width] }]) => {
    const height = rows * ROW;
    const step = shift / 52;
    return {
      name, width, height,
      left: at[0] * scale - (x === 'left' ? width : x === 'over' ? width / 2 : 0),
      top: at[1] * scale - (y === 'up' ? height : y === 'beside' ? height / 2 : 0) + step * (height + 5),
    };
  });

/** One callout's words are on another's. */
const clash = (calls: ReturnType<typeof callsAt>): boolean =>
  calls.some((a, i) => calls.slice(i + 1).some((b) => a.left < b.left + b.width && b.left < a.left + a.width && a.top < b.top + b.height && b.top < a.top + a.height));

/** The figure at its largest in `w` by `h`, its words 12px, with these lines of them. */
function placed(place: Place, lines: Lines, w: number, h: number) {
  const at = (scale: number) => {
    const calls = callsAt(place, lines, scale);
    const [l, t, r, b] = [Math.min(PLATE.from * scale, ...calls.map((c) => c.left)), Math.min(place.top * scale, ...calls.map((c) => c.top)), Math.max(PLATE.to * scale, ...calls.map((c) => c.left + c.width)), Math.max(PLATE.bottom * scale, ...calls.map((c) => c.top + c.height))];
    return { scale, calls, lines, l, t, wide: r - l, tall: b - t };
  };
  let [least, most] = [0.05, AS_DRAWN];
  for (let i = 0; i < 20; i++) {
    const middle = (least + most) / 2;
    const { wide, tall } = at(middle);
    if (wide <= w && tall <= h) least = middle;
    else most = middle;
  }
  return at(least);
}

const most = (says: readonly Said[], of: (m: Said) => number): number => Math.max(...says.map(of));
/** The glyph with the space after it, and the words by it. */
const markWidth = ({ tag, mark }: Said): number => 20 + (tag === '' ? widthOf(mark, 13) * 1.05 : tag.length * 0.632 * 13);
/** The line at its highest in the lesson, in rows of the size it is set at (beats.css). */
function highOf(says: readonly Said[], room: 'wide' | 'phone' | 'side', width: number, small = false): number {
  if (room === 'wide') {
    return most(says, (m) => {
      const [a, b, c] = [markWidth(m), widthOf(m.way, 13), widthOf(m.count, 13)];
      const rows = a + b + c + 20 <= width ? 1 : a + b + 10 <= width || b + c + 10 <= width ? 2 : 3;
      return 18 * rows + 4 + (small ? 18 * linesOf(m.plain, 14, width) : 22 * linesOf(m.plain, 16, width));
    });
  }
  const [size, high] = room === 'phone' ? [13, 15] : small ? [13, 16] : [14, 18];
  return most(says, (m) => (room === 'phone' ? 15 : 16) * (1 + linesOf(m.way, 12, width)) + 1 + high * linesOf(m.plain, size, width));
}

type Stand = { scale: number; x: number; y: number; lines: Lines | 'drawn'; calls: Call[] | null; band: Fit['band']; side: boolean; room: Fit['room']; line: Fit['line'] };

/** The figure as it is drawn, at the size it always was, with the line under it, or null where that needs a smaller one than its words allow. */
function asDrawn(place: Place, w: number, h: number, bare: boolean, says: readonly Said[], corner: boolean): Stand | null {
  const { frame: [fx, fy, fw, fh], pad } = place;
  const full = Math.min(w / fw, h / fh, TALLEST / fh);
  const width = Math.min(w - 24, UNDER.widest);
  if (full < AS_DRAWN) return null;
  const x = (scale: number) => (w - fw * scale) / 2 - fx * scale;
  const base = { lines: 'drawn' as const, calls: null, side: false, room: 'wide' as const, line: 'full' as Fit['line'] };
  const top = (h - fh * full) / 2;
  if (bare) return { ...base, scale: full, x: x(full), y: top - fy * full, band: { left: 0, top: 0, width: 0, height: 0 } };
  if (corner) {
    // The plate's near left edge leaves the pane's corner empty: the line stands there, over the strip it belongs to.
    for (const small of [false, true]) {
      for (let wide = 330; wide >= 180; wide -= 10) {
        const height = highOf(says, 'wide', wide, small);
        const from = h - UNDER.edge - height;
        const edge = top + (EDGE.y + ((12 + wide - x(full)) / full - EDGE.x) * EDGE.slope - fy) * full;
        if (from >= edge + UNDER.gap && 12 + wide + 12 <= x(full) + place.calls['Router']!.at[0] * full - 45) return { ...base, line: small ? 'short' : 'full', scale: full, x: x(full), y: top - fy * full, band: { left: 12, top: from, width: wide, height } };
      }
    }
  }
  const room = width < UNDER.phone ? 'phone' : 'wide';
  const height = highOf(says, room, width);
  // Its empty edges go first, then its size.
  const scale = Math.min(full, (h - height - UNDER.edge - UNDER.gap - ENDS) / (fh - 2 * pad));
  if (scale < AS_DRAWN) return null;
  const tall = (fh - 2 * pad) * scale;
  const free = h - height - UNDER.edge - UNDER.gap;
  const from = Math.max(ENDS, Math.min((h - tall) / 2, free - tall));
  return { ...base, room, scale, x: x(scale), y: from - (fy + pad) * scale, band: { left: (w - width) / 2, top: from + tall + UNDER.gap, width, height } };
}

/** A smaller figure, its words 12px, with the line under it or beside it: the one that leaves it larger. */
function smaller(place: Place, w: number, h: number, bare: boolean, says: readonly Said[]): Stand {
  const stand = (width: number, height: number): ReturnType<typeof placed> => {
    const [all, names] = (['all', 'names'] as const).map((lines) => placed(place, lines, width, height)) as [ReturnType<typeof placed>, ReturnType<typeof placed>];
    if (all.scale >= Math.max(LEAST, names.scale * WORTH) && !clash(all.calls)) return all;
    return names.scale >= LEAST && !clash(names.calls) ? names : placed(place, 'none', width, height);
  };
  /** The larger of two: but one with all its words, or with some, comes before one that has to be a little larger for having fewer. */
  const worth = (map: ReturnType<typeof placed>): number => map.scale * { all: 1 / WORTH, names: 1, none: 0.5 }[map.lines];
  const free = w - 2 * ENDS;
  const at = (map: ReturnType<typeof placed>, left: number, width: number, height: number) => ({
    scale: map.scale, lines: map.lines, calls: map.calls, x: left + (width - map.wide) / 2 - map.l, y: ENDS + (height - map.tall) / 2 - map.t,
  });
  if (bare) return { ...at(stand(free, h - 2 * ENDS), ENDS, free, h - 2 * ENDS), band: { left: 0, top: 0, width: 0, height: 0 }, side: false, room: 'wide', line: 'full' };
  const width = Math.min(w - 24, UNDER.widest);
  const room = width < UNDER.phone ? 'phone' : 'wide';
  const lower = (small: boolean) => {
    const height = highOf(says, room, width, small);
    const rest = h - height - UNDER.edge - UNDER.gap - ENDS;
    return { map: stand(free, rest), height, rest, line: (small ? 'short' : 'full') as Fit['line'] };
  };
  const [large, small] = [lower(false), lower(true)];
  const under = worth(small.map) > worth(large.map) * 1.08 ? small : large;
  let beside: { map: ReturnType<typeof placed>; column: number; height: number; line: Fit['line'] } | null = null;
  for (let column = SIDE.from; column <= SIDE.to; column += 20) {
    for (const small of [false, true]) {
      const height = highOf(says, 'side', column, small);
      if (height > h - 2 * ENDS) continue;
      const map = stand(w - ENDS - SIDE.edge - column - SIDE.gap, h - 2 * ENDS);
      if (beside === null || worth(map) > worth(beside.map) * 1.02) beside = { map, column, height, line: small ? 'short' : 'full' };
      break;
    }
  }
  if (beside !== null && worth(beside.map) > worth(under.map)) {
    const { map, column, height, line } = beside;
    const from = SIDE.edge + column + SIDE.gap;
    return { ...at(map, from, w - ENDS - from, h - 2 * ENDS), band: { left: SIDE.edge, top: (h - height) / 2, width: column, height }, side: true, room: 'phone', line };
  }
  const { map, height, rest, line } = under;
  return { ...at(map, ENDS, free, rest), band: { left: (w - width) / 2, top: h - UNDER.edge - height, width, height }, side: false, room, line };
}

/**
 * Where a figure of its own and the line stand in a pane `w` by `h`. `least` is the lowest the pane gets in the lesson, which sets their
 * sizes: they are the same in every step. `bare` is the Overview, whose figure has no line.
 */
export function figureFit(w: number, h: number, least: number, bare: boolean, unit: Unit): Fit {
  const place = PLACES[unit.id]!;
  const low = Math.min(least, h);
  const says = saysOf(unit);
  const { scale, x, y, lines, calls, band, side, room, line } = asDrawn(place, w, low, bare, says, unit.id === 'osi') ?? smaller(place, w, low, bare, says);
  const down = (h - low) / 2;
  const [fx, fy, fw, fh] = place.frame;
  return {
    own: { lines, calls, width: fw * scale },
    scale, x, y: y + down, top: y + down + fy * scale, height: fh * scale, shift: x + fx * scale,
    side, band: { ...band, top: band.top + down }, room, line, close: false, names: false,
    // What only the network map's fit has.
    has: 0, low: false, deep: false, alone: false, way: true, over: false, nameShift: { laptop: 0, server: 0, down: 0 }, spare: 0, lane: 0,
  };
}

/** Lines of a callout that stay where it has its name alone: a verdict, a server's health, the laptop's address or a network's. */
const STATE = 'g, .sn-net, #dh-laptop-ip, #dh-ignore, #dh-mac-laptop';

/** Puts each callout's lines where the fit has them, one under another at 12px; or back as they are drawn, with none. */
export function placeCalls(svg: SVGSVGElement, fit: Fit | null): void {
  const calls = fit?.own?.calls ?? null;
  for (const call of svg.querySelectorAll<SVGElement>('[class*="-call"]')) {
    const [name, ...rest] = [...call.children].filter((el) => el.matches('text, g:not(.dh-split)')) as SVGElement[];
    const words = name === undefined ? '' : (name.firstChild?.textContent ?? '').trim();
    const at = calls?.find((c) => c.name === words);
    const lines = fit?.own?.lines;
    let row = 0;
    for (const el of name === undefined ? [] : [name, ...rest]) {
      if (at === undefined || fit === null) {
        el.style.removeProperty('transform');
        continue;
      }
      const text = (el.matches('text') ? el : el.querySelector('text'))!;
      if (el !== name && lines === 'names' && !el.matches(STATE)) continue;
      const end = name!.getAttribute('text-anchor') === 'end';
      const middle = name!.getAttribute('text-anchor') === 'middle';
      const [dx, dy] = [at.left + (end ? at.width : middle ? at.width / 2 : 0), at.top + row * ROW + 11];
      const per = 1 / fit.scale;
      const [x0, y0] = [Number(name!.getAttribute('x')), Number(text.getAttribute('y'))];
      el.style.transform = `translate(${(dx * per).toFixed(2)}px, ${(dy * per).toFixed(2)}px) scale(${per.toFixed(4)}) translate(${-x0}px, ${-y0}px)`;
      // The laptop's address and its verdict are never there together, with its name alone.
      if (!(lines === 'names' && el.id === 'dh-mac-laptop')) row += 1;
    }
  }
}
