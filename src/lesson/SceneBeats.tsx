import { Fragment, useLayoutEffect, useMemo, useState, type CSSProperties, type RefObject } from 'react';
import type { MessageEvent, SceneEvent, Step, Unit } from '../content/schema';
import { applyTableEvent, initialTables, tablesOf } from '../engine/tables';
import type { DerivedState } from '../engine/timeline';
import { keysOf, lookOf, windowOf, type Look, type Row } from './beats-windows';
import { Glyph } from './LogPanel';
import './beats.css';

/**
 * The Network pane, one beat at a time (src/scenes/beats.ts; prototypes/d31-network-pane.md). Over the network map and
 * under it, or beside it in a short, wide pane, in the page's own type, it adds three things:
 * - the moving message's words, upright beside it (`beats__tag`), with the event log's mark for a request or a reply;
 * - one line that says what is happening (`beats__line`): the event's own log sentence, who sent it to whom, and which
 *   message of the step it is;
 * - what the reader has (`beats__has`; beats-windows.ts), joined to the laptop: it changes as each message is taken in.
 *
 * Everything here is worked out from the lesson's state, so a settled step is the picture its play ends on. The map's
 * driver only says where the message is (`onSeat`) and when it is taken in (`onLand`).
 */

/** Where the map and the additions stand in the pane, in px. */
export interface Fit {
  /** The size of a figure unit, and where the figure's own (0, 0) is. */
  scale: number;
  x: number;
  y: number;
  /** The map's own box: its top and its height, and how far right of the pane's middle it stands. */
  top: number;
  height: number;
  shift: number;
  /** The line and the window stand beside the map, in a short, wide pane, rather than under it. */
  side: boolean;
  /** The box that holds the two, and the width of the window in it, with its height in the column. */
  band: { left: number; top: number; width: number; height: number };
  has: number;
  hasHeight?: number;
  /** The map is too small for the callouts' second lines at 12px, so the places keep their names alone, the web server's over it. */
  names: boolean;
  /** No room for a name between the moving words and what is under them, so the internet keeps the one on its plate: a very small map, or SMTP's. */
  low: boolean;
  /** A second server stands in front of the internet, lower than the rest (SMTP). */
  deep: boolean;
  /** How the additions are set: on one line, in a phone's width or a column's, or in the narrowest phone's; and close, where they are low. */
  room: 'wide' | 'phone' | 'narrow';
  close: boolean;
  /** In a column, how the line is set so that it and the window both fit: 14px, 13px, or 13px with who sent it to whom beside the mark. */
  line: 'full' | 'short' | 'row';
  /** The pane cannot hold the window whole in every step, so it is not there: the line has the message's words, and the map its names over the places. */
  alone: boolean;
}

/** The figure's frame, what stands in it (the plates' two ends), and the first and last baselines of its callouts (net-map.ts). */
const FRAME = { x: -98, y: -60, w: 685, h: 378 };
const PLATES = { from: -75, to: 523, bottom: 206 };
const FIRST = -30;
const LAST = { full: 250, names: 232 };
/** The same where a second server stands in front of the internet (SMTP's, `smtp:in`): its plate, and its name under that. */
const DEEP = { full: 300, names: 300 };
/** Over the first callout's baseline: its letters and 2px, as HTTP has it, or 8px of clear space. */
const HEAD = { two: 11, three: 17 };
/** The figure stops growing here (console.css, `.stage__figure > svg`). */
const LARGEST = 440 / FRAME.h;
/** In a lower pane, or on a smaller map, the callouts' second lines cannot reach 12px without running into it. */
const NAMES_UNDER = { h: 360, scale: 0.9 };
/** What the additions take under the map, with 6px over them and 6px under them, and never more than this much of the pane. In a phone's width
 * a lesson with longer sentences than HTTP's says how many lines it needs (`phone`). */
const BAND = { px: 78, share: 0.5 };
/** The column beside the map: its least and most width, the space round it, and between it and the map. */
const SIDE = { least: 176, most: 300, edge: 10, gap: 12 };

/**
 * The top of the moving words, in the figure's units: under the laptop (163), the web server (165) and the message at its
 * lowest (170), so that they cover none of them, and over the names under the map.
 */
export const LANE = 172;
/** The least map that has room for the words between the lane and a name under it. */
const LANE_FITS = { two: 0.535, three: 0.51 };

/** What a unit asks of the fit: a map that comes down to `DEEP`, and a window of three rows, whose lesson has longer sentences too. */
export interface Kind {
  deep: boolean;
  three: boolean;
  phone?: { has: number; narrow: number; lines: number };
  /** The characters of the unit's longest sentence. */
  say: number;
}
const PLAIN: Kind = { deep: false, three: false, say: 44 };
export const kindOf = (unit: Unit): Kind => ({
  deep: unit.scene.layers.includes('smtp:in'),
  three: Object.keys(windowOf(unit).rows).length > 2,
  phone: windowOf(unit).phone,
  say: Math.max(...unit.steps.flatMap((s) => s.events.map((e) => (e.type === 'message' ? e.plain.length : 0)))),
});
/** In the column: a window of three rows at 15px, the least width it needs, and the room for a sentence of four lines over it. */
export const THREE = { has: 70, least: 224, column: 184 };
/** What a window needs to show all it ever holds: in the column, three rows or the page's HTML in three lines, and under the map. */
export const WHOLE = { side: { three: THREE.has, two: 65 }, under: { three: 66, narrow: 62, two: 61 } };
/** The height of HTTP's line in the column, with the room under it. */
const LINE = 75;
/** Who sent it to whom, on two rows or on one, over the sentence in a column. */
const WHO = { two: 33, one: 17 };
/** The lines a sentence of `n` characters takes in a column. The page's 500 weight, set in lines, is 0.532 of its size a character at
 * most: true of the longest sentence of each lesson at 13px and 14px, in every column from 224px to 360px. */
const linesOf = (n: number, size: number, column: number): number => Math.ceil((n * size * 0.532) / column);
/** Without the window: the band under the map, the column's widths, and what the names over the laptop and a server take past the map's ends. */
const ALONE = { band: 58, column: [200, 220, 240, 260, 280, 300, 320, 340, 360], name: { left: 88, right: 40, deep: 134 } };

type Map = Pick<Fit, 'scale' | 'x' | 'y' | 'names' | 'low'> & { foot: number };

/** The map with its additions under it: where it always stood if they fit there; in a lower pane it gives up its empty edges first, then a little size. */
function over(w: number, h: number, { deep, three, phone }: Kind, alone = false): Map {
  const most = Math.min(w / FRAME.w, h / FRAME.h, LARGEST);
  const head = HEAD[three ? 'three' : 'two'];
  const need = alone ? ALONE.band : Math.min(phone && w < 524 ? 28 + 14 * phone.lines : BAND.px, BAND.share * h);
  const names = h < NAMES_UNDER.h || most < NAMES_UNDER.scale;
  const last = (deep ? DEEP : LAST)[names ? 'names' : 'full'];
  const x = (scale: number) => (w - FRAME.w * scale) / 2 - FRAME.x * scale;
  const top = (h - FRAME.h * most) / 2;
  const foot = top + (last - FRAME.y) * most + 4;
  if (h - foot >= need) return { scale: most, x: x(most), y: top - FRAME.y * most, names, low: false, foot };
  // The callouts' first line needs its own room over its baseline, and the last one 4px under it.
  let scale = Math.min(most, (h - need - head - 4) / (last - FIRST));
  const low = names && (deep || scale < LANE_FITS[three ? 'three' : 'two']);
  // No name under it: the moving words (21px) are the last thing, or the plates where even that is too much.
  if (low && !deep) scale = Math.min(most, Math.max((h - need - head - 23) / (LANE - FIRST), (h - need - head - 4) / (PLATES.bottom - FIRST)));
  return { scale, x: x(scale), y: head - FIRST * scale, names, low, foot: low && !deep ? h - need : head + 4 + (last - FIRST) * scale };
}

/** The map with its additions in a column on its left, by the laptop: as tall as the pane, or as wide as the column leaves it. */
function beside(w: number, h: number, bare: boolean, { deep, three }: Kind): Map & { column: number; left: number } {
  const wide = PLATES.to - PLATES.from;
  const head = HEAD[three ? 'three' : 'two'];
  const last = (deep ? DEEP : LAST).names;
  const tall = Math.min((h - head - 4) / (last - FIRST), LARGEST);
  const room = w - 2 * SIDE.edge - (bare ? 0 : SIDE.gap);
  const column = bare ? 0 : Math.min(Math.max(room - wide * tall, three ? THREE.least : SIDE.least), SIDE.most);
  const scale = Math.min(tall, (room - column) / wide);
  const left = SIDE.edge + (room - column - wide * scale) / 2;
  const top = (h - head - 4 - (last - FIRST) * scale) / 2;
  return { scale, x: left + column + (bare ? 0 : SIDE.gap) - PLATES.from * scale, y: top + head - FIRST * scale, names: true, low: deep, foot: h, column, left };
}

/** How the line is set over the window in a column this high and wide, or null where the two do not both fit. */
function lineIn(height: number, column: number, { three, say }: Kind): Fit['line'] | null {
  const full = WHO.two + 18 * linesOf(say, 14, column);
  // HTTP's line has its height, and the window the rest of it.
  if (!three) return height - LINE >= WHOLE.side.two && full <= LINE ? 'full' : null;
  const rest = height - WHOLE.side.three - 4;
  if (full <= rest) return 'full';
  const small = 16 * linesOf(say, 13, column);
  return WHO.two + small <= rest ? 'short' : WHO.one + small <= rest ? 'row' : null;
}

/** The map with the line alone beside it or under it, where the pane is too low for the window. The names stand over their places, so it keeps room for them at its ends. */
function withoutWindow(w: number, h: number, bare: boolean, kind: Kind): Fit {
  const { deep, say } = kind;
  const last = deep ? 293 : PLATES.bottom;
  const tall = Math.min((h - HEAD.two - 4) / (last - FIRST), LARGEST);
  const wide = PLATES.to - PLATES.from;
  // The laptop's name ends 160 units along the map; a server's is over it, and of SMTP's two one begins over its server and the other beside it.
  const ends = (scale: number) => [Math.max(0, ALONE.name.left - 235 * scale), Math.max(0, deep ? ALONE.name.deep - 28 * scale : ALONE.name.right - 53 * scale)] as const;
  const [before, after] = ends(tall);
  const column = bare ? 0 : (ALONE.column.find((c) => WHO.two + 16 * linesOf(say, 13, c) <= h - 12) ?? ALONE.column.at(-1)!);
  const room = w - 2 * SIDE.edge - (bare ? 0 : SIDE.gap + column) - before - after;
  const scale = Math.min(tall, room / wide);
  const box = (at: number, x: number, y: number) => ({ scale: at, x, y, top: y + FRAME.y * at, height: FRAME.h * at, shift: x + (FRAME.x + FRAME.w / 2) * at - w / 2, names: true, low: true, deep, close: true, line: 'short' as const, alone: true, has: 0 });
  const under = over(w, h, kind, true);
  if (!bare && under.scale > scale) {
    const width = w - 24;
    const top = h - ALONE.band + 6;
    return { ...box(under.scale, under.x, under.y), side: false, band: { left: 12, top, width, height: h - 6 - top }, room: width < 340 ? 'narrow' : 'phone' };
  }
  const left = SIDE.edge + (room - wide * scale) / 2;
  const y = (h - HEAD.two - 4 - (last - FIRST) * scale) / 2 + HEAD.two - FIRST * scale;
  const x = left + column + (bare ? 0 : SIDE.gap) + before - PLATES.from * scale;
  return { ...box(scale, x, y), side: true, band: { left, top: 6, width: column, height: h - 12 }, hasHeight: 0, room: 'phone' };
}

/**
 * Where everything stands in a pane `w` by `h`. `least` is the lowest the pane gets in the whole lesson: it alone picks between
 * under and beside, and whether the window is there, so the additions never change sides, and with a window of three rows it sets
 * the map's size and the window's too: they are the same in every step, in the middle of what the step has. `bare` is the Overview,
 * whose map has nothing beside it. The window is whole or it is not there.
 */
export function fitOf(w: number, h: number, least = h, bare = false, kind = PLAIN): Fit {
  const { deep, three, phone } = kind;
  const low = Math.min(least, h);
  const side = beside(w, least, false, kind).scale > over(w, least, kind).scale;
  const set = three && !bare ? low : h;
  const map = side ? beside(w, set, bare, kind) : over(w, set, kind);
  const down = (h - set) / 2;
  const { scale, x, names } = map;
  const y = map.y + down;
  const box = { scale, x, y, top: y + FRAME.y * scale, height: FRAME.h * scale, shift: x + (FRAME.x + FRAME.w / 2) * scale - w / 2, side, names, low: map.low, deep, alone: false };
  if ('column' in map) {
    const { left } = map as ReturnType<typeof beside>;
    const high = (of: number) => Math.min(of - 12, three ? THREE.column : 176);
    const line = lineIn(high(low), beside(w, low, false, kind).column, kind);
    if (line === null) return withoutWindow(w, h, bare, kind);
    const column = (map as ReturnType<typeof beside>).column;
    const height = high(set);
    return { ...box, band: { left, top: (h - height) / 2, width: column, height }, has: column, hasHeight: three ? THREE.has : Math.min(height - LINE, 88), room: 'phone', close: true, line };
  }
  const width = Math.min(w - 24, 720);
  const room = width < 340 ? 'narrow' : width < 500 ? 'phone' : 'wide';
  const height = Math.min(set - map.foot - 12, 92);
  // The map is sized to leave just this much: a tenth keeps the arithmetic's last digits out of it.
  const lowest = Math.min(low - over(w, low, kind).foot - 12, 92) + 0.1;
  if (lowest < WHOLE.under[!three ? 'two' : room === 'narrow' ? 'narrow' : 'three']) return withoutWindow(w, h, bare, kind);
  const has = room === 'narrow' ? (phone?.narrow ?? 148) : room === 'phone' ? Math.max(phone?.has ?? 177, 0.44 * width) : Math.min(0.46 * width, 308);
  return { ...box, band: { left: (w - width) / 2, top: map.foot + down + 6, width, height }, has, room, close: height < 80, line: 'full' };
}

/** Where the laptop ends on the map, and how far under a message's own place its words clear it and the resolver, in the figure's units. */
const LAPTOP_END = 27;
const UNDER = 17;
/**
 * SMTP's second server stands lower, before the internet, on a cable of its own (`cable`: where it leaves the middle router, and
 * how fast it falls). The words end left of it, and to and from it they go before the message to that router and then along
 * the underside of its cable, from `turn` to `end`.
 */
const FRONT = { edge: 378, turn: 205, end: 300, cable: { x: 237, y: 177, fall: 0.538 }, server: 406, under: 12 };

/** Your mail server's name where the places keep their names alone (beats.css): its baseline, its two ends in the figure's units, and its width at 12px. */
const NAME = { y: 76, from: 380, to: 526, w: 130 };
/** And the baseline of Sam's, under his. */
const SAM = 300;
/** On a smaller map than this SMTP's five names run into each other, so it names the places its step touches. */
export const TIGHT = 0.34;

/**
 * Where a message's words stand: inside the pane, and clear of the column beside the map. To and from a server they keep to one
 * level (`LANE`), under all there is on the way. To and from the resolver, which stands higher, they follow the message up,
 * once clear of the laptop.
 */
export function tagAt(e: MessageEvent, [x, y]: readonly [number, number], [w, h]: readonly [number, number], fit: Fit, room: number): [number, number] {
  const px = (unit: number) => fit.x + unit * fit.scale;
  const from = fit.side ? fit.band.left + fit.band.width + 6 : 6;
  const inPane = (left: number) => Math.min(Math.max(left, from), room - w - 6);
  let left = inPane(px(x) - w / 2);
  let top = LANE;
  if (e.from === 'in' || e.to === 'in') {
    const { turn, end, cable, server, under } = FRONT;
    const falling = y > cable.y - 4 && x > cable.x - 12;
    const right = falling ? turn + ((x - cable.x) / (server - cable.x)) * (end - turn) : Math.min(turn + x - cable.x + 11, FRONT.edge);
    left = inPane(px(right) - w);
    if (falling) top = Math.max(LANE, cable.y + (right - cable.x) * cable.fall + under);
    // Over Sam's name, which on a small map is close under his server; and as far to the left as the cable then asks.
    if (fit.names) {
      const over = SAM - 12 / fit.scale - h / fit.scale;
      left = inPane(left - (Math.max(0, top - over) * fit.scale) / cable.fall);
      top = Math.min(top, over);
    }
  } else {
    if (fit.deep) left = Math.min(left, px(FRONT.edge) - w);
    // On a small map the internet's name is close under the lane: the words keep over its letters.
    else if (fit.names && !fit.low) top = Math.min(LANE, LAST.names - (h + 11) / fit.scale);
    const past = Math.max(0, (left - fit.x) / fit.scale - LAPTOP_END);
    if (e.from === 'resolver' || e.to === 'resolver') top = Math.min(top, Math.max(y + UNDER, top - past));
    // Your mail server's name stands right of the resolver's line: beside it the words keep left of it, and come back as they pass under it.
    if (fit.deep && fit.names) {
      const beside = Math.min(1, Math.max(0, 1 - ((top - NAME.y) * fit.scale - 3) / 16));
      const edge = fit.room === 'narrow' ? px(NAME.from) : px(NAME.to) - NAME.w;
      left = inPane(left - beside * Math.max(0, left + w + 6 - edge));
    }
  }
  // On the narrowest phones' map that level is in the band, whose words come first.
  return [left, Math.min(fit.y + top * fit.scale, fit.side ? Infinity : fit.band.top - h)];
}

/** The height of a table's rows under the pane, and of the line that stands for them while there are none (console.css). */
const ROW = 30;
const NO_ROWS = 39;
const rowsHigh = (n: number): number => (n === 0 ? NO_ROWS : ROW * n);

/** The most the rows of the unit's table take in each of its steps, in px: the pane is that much lower while they do. */
function mostRows(unit: Unit): number[] {
  const defs = tablesOf(unit);
  const tables = initialTables(defs);
  const high = () => Math.max(0, ...defs.map((d) => rowsHigh(tables[d.id]!.rows.length)));
  return unit.steps.map((s) =>
    s.events.reduce((most, e) => {
      if (e.type === 'table') applyTableEvent(tables[e.table]!, defs.find((d) => d.id === e.table)!, e);
      return Math.max(most, high());
    }, high()),
  );
}

/**
 * The pane's fit, kept as it is resized; null while it is off, hidden, or before it has a size. The lesson's table stands under
 * the pane in some layouts and takes a row's height from it each time it gets one. So the map is set, from a step's start, for
 * the lowest the pane will be in that step, and does not move while the step plays.
 */
export function useFit(box: RefObject<HTMLElement | null>, on: boolean, unit: Unit, step: number | null): Fit | null {
  // The pane's width, its height with the table's rows taken away (`all`), its height now (`h`), and the least it can have: a
  // long table stops growing at its own most (table.css) and scrolls.
  const [size, setSize] = useState<{ w: number; h: number; all: number; least: number; table: boolean } | null>(null);
  useLayoutEffect(() => {
    const el = box.current;
    if (!on || el === null) return;
    const measure = () => {
      const [w, h] = [el.clientWidth, el.clientHeight];
      if (w === 0 || h === 0) return;
      const section = el.closest('section');
      const under = section === null ? 0 : section.getBoundingClientRect().bottom - el.getBoundingClientRect().bottom;
      const table = under > NO_ROWS;
      const rows = table ? section!.querySelectorAll('.tpanel tbody tr:not(:has(.tpanel__empty))').length : 0;
      const box = table ? section!.querySelector('.tpanel') : null;
      const most = box === null ? NaN : (parseFloat(getComputedStyle(box).maxHeight) / 100) * section!.clientHeight;
      const least = Number.isNaN(most) || most === 0 ? 0 : h + under - most;
      const full = box !== null && box.scrollHeight > box.clientHeight + 1;
      const all = !table ? h : full ? h + under - box.scrollHeight - 1 + rowsHigh(rows) : h + rowsHigh(rows);
      setSize((was) => (was?.w === w && was.h === h && was.all === all && was.least === least && was.table === table ? was : { w, h, all, least, table }));
    };
    measure();
    if (typeof ResizeObserver === 'undefined') return;
    const watch = new ResizeObserver(measure);
    watch.observe(el);
    return () => watch.disconnect();
  }, [box, on]);
  const most = useMemo(() => (on ? mostRows(unit) : []), [on, unit]);
  if (!on || size === null) return null;
  const lowest = (rows: number) => (size.table ? Math.max(size.all - rows, size.least) : size.h);
  const h = lowest(step === null ? NO_ROWS : most[step - 1]!);
  // A table that is not as high as this says (the reader's own text size) moves the map rather than hide it.
  return fitOf(size.w, size.h < h - 2 ? size.h : h, lowest(Math.max(...most)), step === null, windowOf(unit) === undefined ? PLAIN : kindOf(unit));
}

/** The places the step's messages do not touch, which step back: `resolver`, `laptop`, and `site` for the unit's servers, or the one's own name. */
export function backOf(unit: Unit, derived: DerivedState): string {
  if (derived.slot.kind !== 'step') return '';
  const touched = new Set(derived.events.flatMap((e) => (e.type === 'message' ? [e.from, e.to] : [])));
  const servers = unit.scene.parties.map((p) => p.place).filter((p) => p !== 'laptop' && p !== 'resolver');
  // Of several servers (SMTP's two), each steps back on its own.
  const still = servers.filter((p) => !touched.has(p));
  return [...(touched.has('resolver') ? [] : ['resolver']), ...(still.length === servers.length ? ['site'] : still), ...(touched.has('laptop') || touched.size === 0 ? [] : ['laptop'])].join(' ');
}

/** A sentence longer than this, or who sent it to whom, is set closer in a phone's width, where the window has three rows. */
const LONG = { say: 60, way: 24 };

/** The page the server sends, as the browser gets it: it names the two files the last step fetches. */
const LINK = ['<link rel=stylesheet', ' href=/style.css>'];
const REST = ['<img src=/logo.png>', '<h1>example.net</h1>'];
/** A character of the window's 12px type, and what stands round its text. */
const CH = 7.21;

/** The HTML as lines that fit the window whole: the link's tag on one line or on two, and the heading where there is height for it. */
export function htmlFor(fit: Fit): string[] {
  const link = fit.has - 26 >= CH * LINK.join('').length ? [LINK.join('')] : LINK;
  const lines = [...link, ...REST];
  // The bar and the edges take 23px, or 19px where the lines are close.
  return (fit.close ? 19 + 14 * lines.length : 23 + 17 * lines.length) > hasHeight(fit) ? lines.slice(0, -1) : lines;
}

/** The window's height: in the column beside the map the line over it takes 69px, with a sentence of two lines, and 6px stand between. */
export const hasHeight = (fit: Fit): number => fit.hasHeight ?? fit.band.height;

const said = ({ label, value }: Row): string =>
  `${label} ${Array.isArray(value) ? value.map((c) => (c.word === undefined ? c.n : `${c.n} ${c.word}`)).join(', ') : value.text}`;
/** What the window shows, in words. */
const PAGES = { plain: 'the page drawn', text: 'the page drawn, its logo still missing', full: 'the page drawn, with its logo' };
const describe = ({ rows, screen }: Look): string => {
  const seen = screen === null ? [] : ['terminal' in screen ? screen.terminal.trim() : 'html' in screen ? 'the page as HTML' : PAGES[screen.page]];
  return [...seen, ...rows.map((r, i) => (i === 0 && screen === null ? said(r) : said(r).replace(/^[A-Z](?=[a-z])/, (c) => c.toLowerCase())))].join(', ');
};

const Padlock = () => (
  <svg className="beats__lock" viewBox="0 0 10 12">
    <rect x="1" y="5" width="8" height="6" rx="1" />
    <path d="M3 5V3.4a2 2 0 0 1 4 0V5" />
  </svg>
);

/** A row's value: words, or its numbered pieces, the one being asked for outlined. */
function Has({ row: { label, value }, asked, short, fresh }: { row: Row; asked: string | null; short: boolean; fresh: boolean }) {
  const mark = { 'data-fresh': fresh ? '' : undefined };
  if (!Array.isArray(value)) return <dd data-known={value.tone === 'is' ? '' : undefined} data-way={value.tone === 'way' ? '' : undefined} {...mark}>{short ? (value.short ?? value.text) : value.text}</dd>;
  return (
    <dd className="beats__chips" {...mark}>
      {value.map(({ n, word }) => (
        <span key={n} data-state={word} data-asked={asked === n || asked === `${label} ${n}` ? '' : undefined}>
          {n}
          {word === undefined ? null : <i>{word}</i>}
        </span>
      ))}
    </dd>
  );
}

export interface SceneBeatsProps {
  unit: Unit;
  step: Step;
  derived: DerivedState;
  /** The event the pane is showing on its way, or null when the scene is settled. */
  flight: SceneEvent | null;
  /** The message in flight has been taken in. */
  taken: boolean;
  speed: number;
  fit: Fit;
  /** The moving words, which the panel puts where the driver says the message is. */
  tag: RefObject<HTMLDivElement | null>;
}

export function SceneBeats({ unit, step, derived, flight, taken, speed, fit, tag }: SceneBeatsProps) {
  const { parties } = unit.scene;
  const moving = flight?.type === 'message' ? flight : null;
  const messages = step.events.filter((e): e is MessageEvent => e.type === 'message');
  const landed = messages.findLast((m) => derived.log.some((r) => r.eventId === m.id)) ?? null;
  // Back from the Sequence view while the step's first message is on its way: it is not replayed, and the line still says what it is.
  const now = moving ?? landed ?? messages[0] ?? null;
  // A lost message is lost only once it is: until then the line is its sentence as far as the comma, and its mark a reply's or a request's.
  const lost = now?.outcome === 'dropped' && (now !== moving || taken);
  const plain = now?.outcome === 'dropped' && !lost ? now.plain.replace(/, .*$/, '.') : now?.plain;
  const name = (place: string): string => parties.find((p) => p.place === place)?.label ?? place;
  const way = now === null ? '' : `${name(now.from)} to ${name(now.to)}`;
  const mark = lost ? ('dropped' as const) : now?.kind;
  const count = now === null ? '' : `${messages.indexOf(now) + 1}\u00a0of\u00a0${messages.length}`;
  const window = windowOf(unit);
  const key = moving === null ? '' : `${moving.id} ${moving.tag}`;
  const before = lookOf(window, keysOf(derived));
  const shown = taken || (window.leaves?.includes(key) ?? false);
  const look = shown ? lookOf(window, [...keysOf(derived), key]) : before;
  const fresh = shown && JSON.stringify(look) !== JSON.stringify(before);
  const asked = taken && moving?.kind === 'response' ? null : (window.asks?.[key] ?? null);
  const { band } = fit;
  // From the laptop's near corner on the map, straight to what the browser has: down, or across to the column beside it.
  const lead = { x: fit.x - 58.5 * fit.scale, y: fit.y + 131 * fit.scale };

  const { three } = kindOf(unit);
  const long = !three ? undefined : way.length > LONG.way ? 'way' : (plain ?? '').length > LONG.say ? '' : undefined;
  const both = fit.has >= 240;

  return (
    <div className="beats" data-three={three ? '' : undefined} style={{ '--beat': 1 / speed } as CSSProperties}>
      {look.here && !fit.alone ? (
        <svg className="beats__lead" aria-hidden="true" focusable="false">
          <path d={`M${lead.x} ${lead.y}${fit.side ? `H${band.left + band.width}` : `V${band.top}`}`} />
          <circle cx={lead.x} cy={lead.y} r={2} />
        </svg>
      ) : null}
      <div className="beats__band" style={{ left: band.left, top: band.top, width: band.width, height: band.height, '--lines': fit.alone ? Math.floor((band.height - (fit.side ? WHO.two : WHO.one)) / 16) : Math.floor(band.height / 14) - (long === 'way' ? 2 : 1) } as CSSProperties}>
        {fit.alone ? null : (
          <div className="beats__has" role="img" style={{ width: fit.has, height: fit.hasHeight }} aria-label={`${window.name}, at ${window.address}: ${describe(look)}.`} data-new={fresh ? '' : undefined}>
            <p className="beats__bar">
              {both || window.alone === 'name' ? <b>{window.name}</b> : null}
              {both || window.alone === 'address' ? <span>{look.lock ? <Padlock /> : null}{window.address}</span> : null}
            </p>
            {look.screen === null ? null : 'terminal' in look.screen ? (
              <pre className="beats__term">{look.screen.terminal}{look.screen.terminal.includes('\n') ? null : <i />}</pre>
            ) : 'page' in look.screen ? (
              <div className="beats__page">
                {look.screen.page === 'plain' ? null : (
                  <span className="beats__logo" data-asked={asked === '/logo.png' ? '' : undefined}>
                    {look.screen.page === 'full' ? (
                      <svg viewBox="0 0 32 32">
                        <path d="M16 3L28 10V22L16 29L4 22V10Z" />
                        <circle cx="16" cy="16" r="5" />
                      </svg>
                    ) : null}
                  </span>
                )}
                <span className="beats__words">
                  <b>{unit.scene.labels.url}</b>
                  <i />
                  <i />
                </span>
              </div>
            ) : (
              <pre className="beats__html">
                {htmlFor(fit).map((line) => {
                  const at = asked === null ? -1 : line.indexOf(asked);
                  return <span key={line}>{at < 0 ? line : <>{line.slice(0, at)}<mark>{asked}</mark>{line.slice(at + asked!.length)}</>}</span>;
                })}
              </pre>
            )}
            {look.rows.length === 0 ? null : (
              <dl className="beats__facts" data-rows={look.rows.length}>
                {look.rows.map((r) => (
                  <Fragment key={r.label}>
                    <dt>{fit.room === 'narrow' && r.label === 'IP address' ? 'IP' : r.label}</dt>
                    <Has row={r} asked={asked} short={!both} fresh={fresh && !before.rows.some((b) => said(b) === said(r))} />
                  </Fragment>
                ))}
              </dl>
            )}
          </div>
        )}
        <div className="beats__line" aria-hidden="true" data-long={long}>
          {now === null ? (
            <p className="beats__say">{step.idle}</p>
          ) : (
            <>
              <p className="beats__who">
                <span className="beats__kind" data-kind={mark}>
                  <Glyph kind={mark!} />
                  {fit.alone ? <b>{now.tag}</b> : <span>{unit.scene.log.legend.find((l) => l.kind === mark)?.label}</span>}
                </span>
                <span className="beats__way">{way}</span>
                <span className="beats__count">{count}</span>
              </p>
              <p className="beats__say" data-count={count}>
                {plain}
              </p>
            </>
          )}
        </div>
      </div>
      {moving === null || fit.alone ? null : (
        <div ref={tag} className="beats__tag" data-kind={moving.kind} data-taken={taken ? '' : undefined} aria-hidden="true">
          <Glyph kind={moving.kind} />
          {moving.tag}
        </div>
      )}
    </div>
  );
}
