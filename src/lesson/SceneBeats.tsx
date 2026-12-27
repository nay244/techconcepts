import { Fragment, useLayoutEffect, useMemo, useState, type CSSProperties, type RefObject } from 'react';
import { NET_MAP_BASE_PLACES, NET_MAP_LAYERS } from '../art/scenes/net-map-layers';
import type { MessageEvent, SceneEvent, Step, Unit } from '../content/schema';
import { appliedEvents, type DerivedState } from '../engine/timeline';
import { isBeat, wordsIn } from '../scenes/beats';
import { keyOf, keysOf, lookOf, SHORT_NAMES, windowOf, type Look, type Row } from './beats-windows';
import { Glyph, type GlyphKind } from './LogPanel';
import { paneHeights, tableMoments } from './pane-heights';
import { nameOnMap } from './senders';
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
  /** How the line is set so that it and the window both fit: at its full size, a size smaller, or that with who sent it to whom beside the
   * mark; and without the window, at 12px. */
  line: 'full' | 'short' | 'row' | 'small';
  /** The pane cannot hold the window whole in every step, so it is not there: the line has the message's words, and the map its names over the places. */
  alone: boolean;
  /** Without the window: there is room by the mark for who sent it to whom. */
  way: boolean;
  /** Without the window: each name stands over the middle of its place, as it does over the line. Beside the line only where the map is too small for the names to stand between the places. */
  over: boolean;
  /** Then: how far from there the laptop's name and the server's stand, in px, to be in the pane and clear of each other; and how much lower the laptop's is, to be clear of the resolver's. */
  nameShift: { laptop: number; server: number; down: number };
  /** How far past the end of its plate a server's name may go, in px. */
  spare: number;
  /** The top of the moving words on their level, in the figure's units. */
  lane: number;
  /** A figure of its own (beats-figures.tsx): its width, `shift` being where its left edge is, and its callouts as they are drawn, or at 12px where `calls` has them, with all their lines, with their names and states alone, or with none. */
  own?: { width: number; lines: 'drawn' | 'all' | 'names' | 'none'; calls: { name: string; left: number; top: number; width: number; height: number }[] | null };
}

/** The figure's frame, what stands in it (the plates' two ends), and the first and last baselines of its callouts (net-map.ts). */
const FRAME = { x: -98, y: -60, w: 685, h: 378 };
const PLATES = { from: -75, to: 523, bottom: 206 };
const FIRST = -30;
const LAST = { full: 250, names: 232 };
/** A server's callout begins here, and your router's, where the lesson gives it one, lower: a line takes 16 (net-map.ts). So your mailbox's three lines end at 266. */
const CALL = { server: 234, router: 262, line: 16 };
/** The same where a second server stands in front of the internet (SMTP's, `smtp:in`): its plate, and its name under that. */
const DEEP = { full: 300, names: 300 };
/** Over the first callout's baseline: its letters and 2px, as HTTP has it, or 8px of clear space. */
const HEAD = { two: 11, three: 17 };
/** The figure stops growing here (console.css, `.stage__figure > svg`). */
const LARGEST = 440 / FRAME.h;
/** In a lower pane, or on a smaller map, the callouts' second lines cannot reach 12px without running into it. */
const NAMES_UNDER = { h: 360, scale: 0.9, far: 0.913 };
/** The web servers whose second line, an address of 12 figures with its port, still passes the map's end at 0.9. */
const FAR = ['https:web', 'tls:web'];
/** What the additions take under the map, with 6px over them and 6px under them, and never more than this much of the pane; the most the window
 * needs of it. A lesson with longer sentences than HTTP's takes what its longest needs, and in a phone's width a little more of the pane. */
const BAND = { px: 78, share: 0.5, phone: 0.54, edges: 12, window: 92 };
/**
 * The least map that a window leaves, under it (one of three rows) and beside it. On a smaller one the words that ride cover the way
 * they go, or the names do not fit: a web server's, over the middle of its plate, leaves the pane beside a window, and a mailbox's runs into the laptop's.
 */
const LEAST_MAP = { over: 0.25, beside: 0.3, web: { over: 0.25, beside: 0.374 }, mail: { over: 0.27, beside: 0.32 } };
const leastMap = ({ deep, mail }: Kind) => (deep ? LEAST_MAP : LEAST_MAP[mail ? 'mail' : 'web']);
/** The column beside the map: its least and most width, the space round it, and between it and the map. */
const SIDE = { least: 176, most: 300, edge: 10, gap: 12 };

/**
 * The top of the moving words, in the figure's units: under the laptop (163), the web server (165) and the message at its
 * lowest (170), so that they cover none of them, and over the names under the map.
 */
export const LANE = 172;
/** Where the routers have names, under router d's: so they cover none of those either. On a smaller map the names on them are the step's own (beats.css). */
const NAMED_LANE = 189;
/** The least map that has room for the words between the lane and a name under it. */
const LANE_FITS = { two: 0.535, three: 0.51 };

/** One beat, as the line has it: a message; a look in a table, whose mark is the table's name and `way` who looks; or a note. */
export type Said = { plain: string; way: string; tag: string; mark: string; count: string };
/** What a unit asks of the fit: where its map ends, a window of three rows, and room for each of its sentences. */
export interface Kind {
  deep: boolean;
  /** The server's name, where the web server's would be, is longer than that one's, as "Your mailbox" is: on a small map it ends where its plate does. */
  mail: boolean;
  /** The last baselines of the map's callouts, with all their lines and with their names alone. */
  last: { full: number; names: number };
  far: boolean;
  lane?: number;
  three: boolean;
  phone?: { has: number; narrow: number; from?: number };
  says: readonly Said[];
}
const PLAIN: Kind = {
  deep: false,
  mail: false,
  last: LAST,
  far: false,
  three: false,
  says: [{ plain: 'Answers that example.net is at 203.0.113.80.', way: 'DNS resolver to Laptop', tag: 'ANSWER', mark: 'Reply', count: '2\u00a0of\u00a02' }],
};
const nameOf = (unit: Unit, place: string, named = nameOnMap): string => unit.scene.parties.find((p) => p.place === place)?.label ?? named(place) ?? place;
/** Who sent it to whom. A name that is not one of the unit's own begins small in the middle of the words. */
export const wayOf = (unit: Unit, { from, to, kind }: MessageEvent, named = nameOnMap): string => {
  const own = unit.scene.parties.some((p) => p.place === to);
  return `${nameOf(unit, from, named)} to ${kind === 'broadcast' ? 'every device' : own ? nameOf(unit, to) : nameOf(unit, to, named).replace(/^[A-Z](?=[a-z])/, (c) => c.toLowerCase())}`;
};
/** The word by the mark: the log's own; a broadcast's is short, for who it goes to stands beside it. */
export const markOf = (unit: Unit, mark: GlyphKind): string => (mark === 'broadcast' ? 'Broadcast' : (unit.scene.log.legend.find((l) => l.kind === mark)?.label ?? ''));
/** A beat as the line has it: of `step`, once the events `keys` have happened. */
function saidOf(unit: Unit, step: Step, e: SceneEvent, keys: readonly string[]): Said {
  const plain = wordsIn(e);
  if (e.type === 'message') {
    const messages = step.events.filter((m) => m.type === 'message');
    return { plain, way: wayOf(unit, e), tag: e.tag, mark: markOf(unit, e.outcome === 'dropped' ? 'dropped' : e.kind), count: `${messages.indexOf(e) + 1}\u00a0of\u00a0${messages.length}` };
  }
  const drop = e.type === 'note' ? e.cues?.find((c) => c.cue === 'drop') : undefined;
  if (drop !== undefined) return { plain, way: nameOf(unit, drop.arg!), tag: 'DROPPED', mark: markOf(unit, 'dropped'), count: '' };
  // Neither a note nor a table put in order goes anywhere: the log's own words for a note say where it happens.
  if (e.type === 'note' || e.op === 'replace') return { plain, way: markOf(unit, 'note'), tag: '', mark: '', count: '' };
  const title = unit.scene.panel?.type === 'table' ? unit.scene.panel.table.title : '';
  return { plain, way: lookOf(windowOf(unit), keys).name, tag: title, mark: title, count: '' };
}
const kinds = new WeakMap<Unit, Kind>();
export function kindOf(unit: Unit): Kind {
  const known = kinds.get(unit);
  if (known !== undefined) return known;
  const deep = unit.scene.layers.includes('smtp:in');
  const servers = unit.scene.layers.map((l) => NET_MAP_LAYERS[l]!.lines);
  const lines = unit.scene.labels.router?.split('\n').length;
  const full = Math.max(LAST.full, ...servers.map((s) => CALL.server + CALL.line * (s.length - 1)), ...(lines === undefined ? [] : [CALL.router + CALL.line * lines]));
  const kind: Kind = {
    deep,
    mail: !deep && servers.every(([name]) => name!.text !== 'Web server') && servers.some(([name]) => name!.text.length > 'Web server'.length),
    last: deep ? DEEP : { full, names: LAST.names },
    far: unit.scene.layers.some((l) => FAR.includes(l)),
    ...(unit.scene.labels.d === undefined ? {} : { lane: NAMED_LANE }),
    three: windowOf(unit).phone !== undefined,
    phone: windowOf(unit).phone,
    says: unit.steps.flatMap((s, i) => {
      const before = unit.steps.slice(0, i).flatMap((b) => b.events);
      return s.events.filter(isBeat).flatMap((e) => {
        const said = saidOf(unit, s, e, [...before, ...s.events.slice(0, s.events.indexOf(e))].map(keyOf));
        // A lost message has its kind's word by the mark until it is lost.
        return e.type === 'message' && e.outcome === 'dropped' ? [said, { ...said, mark: markOf(unit, e.kind) }] : [said];
      });
    }),
  };
  kinds.set(unit, kind);
  return kind;
}
/** In the column: a window of three rows at 15px, the least width it needs, and the room for a sentence of four lines over it. */
export const THREE = { has: 70, least: 224, column: 184 };
/** What a window needs to show all it ever holds: in the column, three rows or the page's HTML in three lines, and under the map. */
export const WHOLE = { side: { three: THREE.has, two: 65 }, under: { three: 66, narrow: 62, two: 61 } };
/** The height of HTTP's line in the column, with the room under it. */
const LINE = 75;
/** Who sent it to whom, on two rows or on one, over the sentence in a column. */
const WHO = { two: 33, one: 17 };
/** Without the window, how the line may be set: who sent it to whom on two rows or on one, the sentence's size, and its lines' height. */
const ALONE_LINES = [
  { line: 'short', who: WHO.two, size: 13, high: 16 },
  { line: 'row', who: WHO.one, size: 13, high: 16 },
  { line: 'small', who: WHO.one, size: 12, high: 14 },
] as const;
/** The rest of it: the least band under the map, and what the names over the laptop and a server take past the map's ends. */
const ALONE = { band: 58, column: 200, name: { left: 88, right: 40, deep: 134 } };
/**
 * The outermost names without the window (beats.css), each by a place on the map in the figure's units and what it takes from there at
 * 12px: beside the line, or in the Overview, the laptop's to the left and a server's to the right. One that would leave its room stands `edge` in from the end of it.
 */
const ENDS = { laptop: { at: 160, w: 88.7 }, web: { at: 443, w: 41 }, mail: { at: 523, w: 0 }, deep: { at: 495, w: 137 }, edge: 4 };
/** And of the two that share a row, the laptop's and a server's (SMTP's own): where the server's begins, beside the line, and both where they stand over the middle of their places. */
const ROW_OF_NAMES = {
  beside: { web: { at: 443, px: -40.4 }, mail: { at: 523, px: -96.7 }, deep: { at: 380, px: 0 } },
  over: { laptop: { at: -4, px: -44.4 }, web: { at: 443, px: -40.4, w: 80.8 }, mail: { at: 446, px: -48.4, w: 96.8 }, deep: { at: 355, px: 0, w: 129 } },
  /** Two that come closer than `least` read as one word: they are set `apart`. The laptop's baseline is `under` the resolver's, and a letter is 9px high. */
  least: 3, apart: 6, under: 60, row: 10,
};
/** On a map smaller than this without its window the names are as large as the map: it gives them no room of their own. */
const SMALLEST = 0.15;

/**
 * The most a line of the page's own type takes, in px: each character as wide as the widest of its class, in hundredths of the
 * type's size (Atkinson Hyperlegible Next, at 500; its bold is 5 more in a hundred). A sentence then takes as many lines as this says, or
 * fewer: checked against the browser for every sentence of the eight lessons, from 110px to 760px wide, at 12, 13, 14 and 16px.
 */
const CLASSES = [
  [/[,.:;’j]/, 25], [/[il \u00a0]/, 29], [/[frt-]/, 37], [/[1I/“”]/, 43], [/[csvyzkx7?*()]/, 52], [/[abdeghnopqu2EFT~]/, 58],
  [/[034568+9$ABCKLPRSX]/, 65], [/[wDGHNOUQVYZJ…]/, 73], [/[mMW@]/, 87],
] as const;
/** And a character of the page's mono type (Atkinson Hyperlegible Mono), each as wide as the next. */
const MONO = 0.632;
/** Each text's width in hundredths of its size, kept: a fit asks for the same words of the lesson many times over. */
const widths = new Map<string, number>();
export function widthOf(text: string, size: number): number {
  let width = widths.get(text);
  if (width === undefined) {
    width = [...text].reduce((sum, c) => sum + (CLASSES.find(([of]) => of.test(c))?.[1] ?? 87), 0);
    widths.set(text, width);
  }
  return width * (size / 100);
}
export function linesOf(text: string, size: number, column: number): number {
  let lines = 1;
  let at = 0;
  for (const word of text.split(' ')) {
    const wide = widthOf(word, size);
    if (at > 0 && at + wide > column) {
      lines += 1;
      at = 0;
    }
    at += wide + widthOf(' ', size);
  }
  return lines;
}
/** The mark that says request or reply, with the space after it. */
const MARK = 20;
const most = (says: readonly Said[], of: (m: Said) => number): number => Math.max(...says.map(of));

/** A sentence longer than this, or who sent it to whom, or the mark's word beside a count, is set closer in a phone's width, where the window has three rows. */
const LONG = { say: 60, way: 24, mark: 15 };
const longOf = ({ plain, way, mark, count }: Said): 'way' | '' | undefined => (way.length > LONG.way || (mark.length > LONG.mark && count !== '') ? 'way' : plain.length > LONG.say ? '' : undefined);

/** The height of the line at its highest in the lesson, beside a window under the map (beats.css). */
function highUnder({ says }: Kind, room: Fit['room'], column: number, line: Fit['line'] = 'full'): number {
  return most(says, (m) => {
    const { plain, way, mark, count } = m;
    if (room === 'wide') {
      const [a, b, c] = [MARK + widthOf(mark, 13) * 1.05, widthOf(way, 13), widthOf(count, 13)];
      const rows = a + b + c + 20 <= column ? 1 : a + b + 10 <= column || b + c + 10 <= column ? 2 : 3;
      return 18 * rows + 4 + (line === 'full' ? 22 * linesOf(plain, 16, column) : 18 * linesOf(plain, 14, column));
    }
    const long = longOf(m);
    const closest = linesOf(`${plain} ${count}`, 12, column);
    if (room === 'narrow') return 14 * linesOf(way, 12, column - MARK) + 1 + 14 * closest;
    return long === undefined ? 31 + 15 * linesOf(plain, 13, column) : 15 * linesOf(way, 12, column - MARK) + 1 + 14 * closest;
  });
}

type Map = Pick<Fit, 'scale' | 'x' | 'y' | 'names' | 'low'> & { foot: number };

/** The map with its additions under it, which need `need`: where it always stood if they fit there; in a lower pane it gives up its empty edges first, then a little size. */
function over(w: number, h: number, { deep, last: ends, far, three }: Kind, need: number): Map {
  const most = Math.min(w / FRAME.w, h / FRAME.h, LARGEST);
  const head = HEAD[three ? 'three' : 'two'];
  const names = h < NAMES_UNDER.h || most < NAMES_UNDER[far ? 'far' : 'scale'];
  const last = ends[names ? 'names' : 'full'];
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

/** The band under the map: its width and the window's in it, what the two need at their highest in the lesson, and how the line is set for that. */
function bandOf(w: number, h: number, kind: Kind) {
  const { three, phone } = kind;
  const width = Math.min(w - 24, 720);
  const room: Fit['room'] = width < (phone?.from ?? 340) ? 'narrow' : width < 500 ? 'phone' : 'wide';
  const has = room === 'narrow' ? (phone?.narrow ?? 148) : room === 'phone' ? Math.max(phone?.has ?? 177, 0.44 * width) : Math.min(0.46 * width, 308);
  const window = WHOLE.under[!three ? 'two' : room === 'narrow' ? 'narrow' : 'three'];
  const least = Math.min(BAND.px, BAND.share * h);
  if (!three) return { width, room, has, window, high: window, need: least, line: 'full' as Fit['line'] };
  const column = width - has - (room === 'wide' ? 16 : room === 'phone' ? 10 : 8);
  const high = (line: Fit['line']) => Math.max(window, highUnder(kind, room, column, line));
  const need = (line: Fit['line']) => Math.max(least, high(line) + BAND.edges);
  // The page's 16px where the map keeps its size for it, 14px where it does not; and only then a smaller map.
  if (room === 'wide') {
    const { scale } = over(w, h, kind, least);
    for (const line of ['full', 'short'] as const) if (over(w, h, kind, need(line)).scale > scale - 0.001) return { width, room, has, window, high: high(line), need: need(line), line };
  }
  const line: Fit['line'] = room === 'wide' ? 'short' : 'full';
  return { width, room, has, window, high: high(line), need: need(line), line };
}

/** How the line is set over the window in a column this high and wide, or null where the two do not both fit. */
function lineIn(height: number, column: number, { three, says }: Kind): 'full' | 'short' | 'row' | null {
  const full = WHO.two + 18 * most(says, (m) => linesOf(m.plain, 14, column));
  // HTTP's line has its height, and the window the rest of it.
  if (!three) return height - LINE >= WHOLE.side.two && full <= LINE ? 'full' : null;
  const rest = height - WHOLE.side.three - 4;
  if (full <= rest) return 'full';
  const small = 16 * most(says, (m) => linesOf(m.plain, 13, column));
  if (WHO.two + small <= rest) return 'short';
  return WHO.one + small <= rest && most(says, (m) => MARK + widthOf(m.way, 12) + widthOf(m.count, 12) + 16) <= column ? 'row' : null;
}

const spareOf = (w: number, x: number, scale: number): number => Math.max(0, w - ENDS.edge - x - PLATES.to * scale);

/** The map with the line alone beside it or under it, where the pane is too low for the window. The names stand over their places, so it keeps room for them at its ends. `side` says which of the two, once the lesson has it. */
function withoutWindow(w: number, h: number, bare: boolean, kind: Kind, side?: boolean): Fit {
  const { deep, three, says } = kind;
  const last = deep ? 293 : PLATES.bottom;
  const tall = Math.min((h - HEAD.two - 4) / (last - FIRST), LARGEST);
  const wide = PLATES.to - PLATES.from;
  // The laptop's name ends 160 units along the map; a server's is over it, and of SMTP's two one begins over its server and the other beside it.
  const [before, after] = [Math.max(0, ALONE.name.left - 235 * tall), Math.max(0, deep ? ALONE.name.deep - 28 * tall : ALONE.name.right - 53 * tall)];
  // The message's own words stand by the mark, in 13px mono.
  const inRow = (m: Said, way: boolean) => MARK + 13 * MONO * m.tag.length + 8 + widthOf(m.count, 12) + (way ? 8 + widthOf(m.way, 12) : 0);
  const high = (set: (typeof ALONE_LINES)[number], column: number) => set.who + set.high * most(says, (m) => linesOf(m.plain, set.size, column));
  // The narrowest column that holds the lesson's longest sentence, at the largest type: smaller type only where the map is a quarter larger for it.
  const sides = (three ? ALONE_LINES : ALONE_LINES.slice(0, 1)).map((set) => {
    let column = bare ? 0 : Math.max(ALONE.column, most(says, (m) => (set.who === WHO.two ? Math.max(inRow(m, false), widthOf(m.way, 12)) : inRow(m, false))));
    while (!bare && high(set, column) > h - BAND.edges && column < w - 2 * SIDE.edge) column += 10;
    const room = w - 2 * SIDE.edge - (bare ? 0 : SIDE.gap + column) - before - after;
    return { set, column, room, scale: Math.min(tall, room / wide) };
  });
  const beside = sides.reduce((best, next) => (next.scale > best.scale * 1.25 || best.scale <= 0 ? next : best));
  const server = deep ? 'deep' : kind.mail ? 'mail' : 'web';
  // The names over the middle of their places, moved as far as they must to stand between `from` and the pane's end, and apart.
  const named = (at: number, x: number, from: number) => {
    const { laptop, [server]: far, least, apart, under, row } = { ...ROW_OF_NAMES.over, ...ROW_OF_NAMES };
    const [a, b] = [x + laptop.at * at + laptop.px, x + far.at * at + far.px];
    let [l, s] = [a < from - 0.5 ? from + ENDS.edge : a, b + far.w > w + 0.5 ? w - ENDS.edge - far.w : b];
    const close = l + ENDS.laptop.w + apart - s;
    if (close > apart - least) {
      s = Math.min(s + close / 2, w - ENDS.edge - far.w);
      l = Math.max(Math.min(l, s - apart - ENDS.laptop.w), from + 1);
      s = Math.max(s, l + ENDS.laptop.w + apart);
    }
    return { over: true, nameShift: { laptop: l - a, server: s - b, down: Math.max(0, row - under * at) } };
  };
  const box = (at: number, x: number, y: number, set: (typeof ALONE_LINES)[number], column: number) => ({
    over: false, nameShift: { laptop: 0, server: 0, down: 0 }, spare: spareOf(w, x, at), scale: at, x, y, top: y + FRAME.y * at, height: FRAME.h * at, shift: x + (FRAME.x + FRAME.w / 2) * at - w / 2, names: true, low: true, deep, lane: LANE, close: true, line: set.line as Fit['line'], alone: true, has: 0,
    way: set.who === WHO.two || most(says, (m) => inRow(m, true)) <= column, room: 'phone' as const,
  });
  const width = w - 24;
  const set = ALONE_LINES[high(ALONE_LINES[1], width) + BAND.edges <= BAND.share * h ? 1 : 2];
  const band = Math.max(ALONE.band, high(set, width) + BAND.edges);
  const under = over(w, h, kind, band);
  const overLine = (): Fit => ({ ...box(under.scale, under.x, under.y, set, width), ...named(under.scale, under.x, 0), side: false, band: { left: 12, top: h - band + 6, width, height: band - BAND.edges } });
  if (side === undefined ? !bare && under.scale > beside.scale : !side) return overLine();
  const { column, room } = beside;
  const left = SIDE.edge + (room - wide * beside.scale) / 2;
  let scale = beside.scale;
  let x = left + column + (bare ? 0 : SIDE.gap) + before - PLATES.from * scale;
  // The room at the ends is worked out for the tallest map, and a narrow pane's is smaller. Where a name still leaves it, the map is the one whose names just fit.
  const { laptop, [server]: far, edge } = ENDS;
  // The line's count ends where the column does: a name keeps clear of it.
  const from = bare ? 0 : left + column;
  if (x + laptop.at * scale - laptop.w < (bare ? -0.5 : from + 2) || x + far.at * scale + far.w > w + 0.5) {
    scale = Math.min(scale, (w - from - 2 * edge - laptop.w - far.w) / (far.at - laptop.at));
    x = (from + w + laptop.w - far.w - (laptop.at + far.at) * scale) / 2;
  }
  const near = ROW_OF_NAMES.beside[server];
  if (scale < SMALLEST || (near.at - laptop.at) * scale + near.px < ROW_OF_NAMES.least) {
    // The names of a row need this much from the column to the pane's end: smaller type gives it where the first does not, and where none does the line goes under the map.
    const free = (taken: number) => w - taken - SIDE.edge - (laptop.w + ROW_OF_NAMES.apart + ROW_OF_NAMES.over[server].w + 8 + 2 * edge);
    const { set, column } = [beside, ...sides].find((one) => bare || free(one.column) >= 0) ?? beside;
    const spare = free(column);
    if (!bare && spare < 0 && under.scale > 0) return overLine();
    // The map has all the room there is, and the names stand over it.
    const all = w - 2 * SIDE.edge - (bare ? 0 : SIDE.gap + column);
    const lowest = deep ? DEEP.names : last;
    scale = Math.min((h - HEAD.two - 4) / (lowest - FIRST), LARGEST, all / wide);
    const start = SIDE.edge + Math.min((all - wide * scale) / 2, bare ? Infinity : spare);
    const end = start + column;
    x = end + (bare ? 0 : SIDE.gap) - PLATES.from * scale;
    const top = (h - HEAD.two - 4 - (lowest - FIRST) * scale) / 2 + HEAD.two - FIRST * scale;
    return { ...box(scale, x, top, set, column), ...named(scale, x, bare ? 0 : end + 8), side: true, band: { left: start, top: 6, width: column, height: h - BAND.edges }, hasHeight: 0 };
  }
  const y = (h - HEAD.two - 4 - (last - FIRST) * scale) / 2 + HEAD.two - FIRST * scale;
  return { ...box(scale, x, y, beside.set, column), side: true, band: { left, top: 6, width: column, height: h - BAND.edges }, hasHeight: 0 };
}

/**
 * Where everything stands in a pane `w` by `h`. `least` is the lowest the pane gets in the whole lesson: it alone picks between
 * under and beside, and whether the window is there, and with the window it sets their sizes too: they are the same in every step, in the
 * middle of what the step has. HTTP's map alone keeps the size each step allows, as the owner approved it. `bare` is the Overview, whose map has nothing beside it. The window is whole, and every sentence of the lesson with it, or it is not there.
 */
export function fitOf(w: number, h: number, least = h, bare = false, kind = PLAIN): Fit {
  const { deep, three } = kind;
  const low = Math.min(least, h);
  const band = bandOf(w, low, kind);
  const column = beside(w, low, false, kind);
  const high = (of: number) => Math.min(of - BAND.edges, three ? THREE.column : 176);
  const line = lineIn(high(low), column.column, kind);
  const under = over(w, low, kind, band.need);
  // The map is sized to leave just what the band needs: a tenth keeps the arithmetic's last digits out of it.
  const fits = (!three || (band.need <= (band.room === 'wide' ? BAND.share : BAND.phone) * low && under.scale >= leastMap(kind).over)) && Math.min(low - under.foot - BAND.edges, Math.max(BAND.window, band.high)) + 0.1 >= band.high;
  // The larger map of the two; with three rows, of those that hold the window.
  const larger = beside(w, least, false, kind).scale > over(w, least, kind, bandOf(w, least, kind).need).scale;
  const holds = line !== null && column.scale >= leastMap(kind).beside;
  const side = !three ? larger : holds && (larger || !fits);
  // Without the window the map is as large as each step lets it be, and on the side the lowest pane gives it.
  if (side ? !holds : !fits) return withoutWindow(w, h, bare, kind, bare ? undefined : withoutWindow(w, low, false, kind).side);
  // HTTP's map, with two rows in its window, is as large as each step lets it be.
  const set = bare || !three ? h : low;
  const down = (h - set) / 2;
  const map = side ? beside(w, set, bare, kind) : over(w, set, kind, three ? band.need : bandOf(w, set, kind).need);
  const { scale, x, names } = map;
  const y = map.y + down;
  const box = { scale, x, y, top: y + FRAME.y * scale, height: FRAME.h * scale, shift: x + (FRAME.x + FRAME.w / 2) * scale - w / 2, side, names, low: map.low, deep, lane: names ? LANE : (kind.lane ?? LANE), alone: false, way: true, over: false, nameShift: { laptop: 0, server: 0, down: 0 }, spare: spareOf(w, x, scale) };
  if ('column' in map) {
    const { left, column } = map as ReturnType<typeof beside>;
    const height = high(set);
    return { ...box, band: { left, top: (h - height) / 2, width: column, height }, has: column, hasHeight: three ? THREE.has : Math.min(height - LINE, 88), room: 'phone', close: true, line: line! };
  }
  const { width, room, has } = band;
  const height = Math.min(set - map.foot - BAND.edges, Math.max(BAND.window, three ? band.high : 0));
  return { ...box, band: { left: (w - width) / 2, top: map.foot + down + 6, width, height }, has, ...(height > BAND.window ? { hasHeight: BAND.window } : {}), room, close: height < 80, line: band.line };
}

/** Networking's places that stand higher than the web server: the words follow a message up to them where its name is not in their way. */
const HIGH = new Set(['stranger', 'voice', 'proxy', 'vpn', 'vpn-out']);
/** Where the laptop ends on the map, and how far under a message's own place its words clear it and the resolver, in the figure's units. */
const LAPTOP_END = 27;
const UNDER = 17;
/**
 * SMTP's second server stands lower, before the internet, on a cable of its own that leaves the middle router (`router`). The words
 * end left of it (`edge`). To and from it they go before the message to that router (`turn`), and then keep to their level as it goes down the
 * cable, close behind it: under them stands the internet's name.
 */
const FRONT = { edge: 378, turn: 210, router: 237 };

/** Your mail server's name where the places keep their names alone (beats.css): its baseline, its two ends in the figure's units, and its width at 12px. */
const NAME = { y: 76, from: 380, to: 526, w: 130 };
/** And the baseline of Sam's, under his. */
const SAM = 300;
/** On a smaller map than this SMTP's five names run into each other, so it names the places its step touches. */
export const TIGHT = 0.34;
/** On a smaller one your router's name, 42 units under the laptop's, touches it. */
export const TINY = 0.3;

/**
 * Where a message's words stand: inside the pane, and clear of the column beside the map. To and from a server they keep to one
 * level (`LANE`), under all there is on the way. To and from the resolver, and on a large map the other places that stand higher, they
 * follow the message up, once clear of the laptop.
 */
export function tagAt(e: MessageEvent, [x, y]: readonly [number, number], [w, h]: readonly [number, number], fit: Fit, room: number): [number, number] {
  const px = (unit: number) => fit.x + unit * fit.scale;
  const from = fit.side ? fit.band.left + fit.band.width + 6 : 6;
  const inPane = (left: number) => Math.min(Math.max(left, from), room - w - 6);
  let left = inPane(px(x) - w / 2);
  let top = fit.lane;
  // On a small map the internet's name is close under the lane: the words keep over its letters.
  if (fit.names && !fit.low) top = Math.min(LANE, LAST.names - (h + 11) / fit.scale);
  if (e.from === 'in' || e.to === 'in') {
    left = inPane(Math.min(px(FRONT.turn + x - FRONT.router), px(FRONT.edge)) - w);
    // Over Sam's name, which on the smallest maps is close under the lane.
    if (fit.names) top = Math.min(top, SAM - (h + 12) / fit.scale);
  } else {
    if (fit.deep) left = Math.min(left, px(FRONT.edge) - w);
    const past = Math.max(0, (left - fit.x) / fit.scale - LAPTOP_END);
    if ([e.from, e.to].some((p) => p === 'resolver' || (!fit.names && HIGH.has(p)))) top = Math.min(top, Math.max(y + UNDER, top - past));
    // Your mail server's name stands right of the resolver's line: beside it the words keep left of it, and come back as they pass under it.
    if (fit.deep && fit.names) {
      const beside = Math.min(1, Math.max(0, 1 - ((top - NAME.y) * fit.scale - 3) / 16));
      const edge = fit.room === 'narrow' ? px((NAME.from + NAME.to) / 2) - NAME.w / 2 : px(NAME.to) - NAME.w;
      left = inPane(left - beside * Math.max(0, left + w + 6 - edge));
    }
  }
  // On the narrowest phones' map that level is in the band, whose words come first.
  return [left, Math.min(fit.y + top * fit.scale, fit.side ? Infinity : fit.band.top - h)];
}

/**
 * The pane's fit, kept as it is resized; null while it is off, hidden, or before it has a size. It is set for the lowest the pane
 * gets, in the step and in the lesson (`paneHeights`), so nothing in it changes as the lesson's table grows under it.
 */
export function useFit(box: RefObject<HTMLElement | null>, on: boolean, unit: Unit, step: number | null, own?: (w: number, h: number, least: number, bare: boolean, unit: Unit) => Fit): Fit | null {
  const [size, setSize] = useState<{ w: number; lows: number[] } | null>(null);
  const moments = useMemo(() => (on ? tableMoments(unit) : []), [on, unit]);
  useLayoutEffect(() => {
    const el = box.current;
    if (!on || el === null) return;
    const measure = () => {
      const w = el.clientWidth;
      if (w === 0 || el.clientHeight === 0) return;
      const lows = paneHeights(el, moments);
      setSize((was) => (was?.w === w && was.lows.join() === lows.join() ? was : { w, lows }));
    };
    measure();
    // The rows wrap elsewhere once the page's own type is there.
    void document.fonts?.ready.then(measure);
    if (typeof ResizeObserver === 'undefined') return;
    const watch = new ResizeObserver(measure);
    watch.observe(el);
    return () => watch.disconnect();
  }, [box, on, moments]);
  if (!on || size === null) return null;
  const least = Math.min(...size.lows);
  if (own !== undefined) return own(size.w, size.lows[step ?? 0] ?? least, least, step === null, unit);
  return fitOf(size.w, size.lows[step ?? 0] ?? least, least, step === null, windowOf(unit) === undefined ? PLAIN : kindOf(unit));
}

/** The places the step's messages do not touch, which step back: `resolver`, `laptop`, and `site` for the unit's servers, or the one's own name. */
export function backOf(unit: Unit, derived: DerivedState): string {
  if (derived.slot.kind !== 'step') return '';
  const touched = new Set(derived.events.flatMap((e) => (e.type === 'message' ? [e.from, e.to] : [])));
  const places = [...unit.scene.parties.map((p) => p.place), ...unit.steps.flatMap((s) => s.events.flatMap((e) => (e.type === 'message' ? [e.from, e.to] : [])))];
  const servers = [...new Set(places)].filter((p) => !NET_MAP_BASE_PLACES.includes(p));
  // Of several servers (SMTP's two), each steps back on its own, and so do the routers that have names.
  const still = servers.filter((p) => !touched.has(p));
  const named = ['isp', 'a', 'b', 'c', 'd'].filter((p) => unit.scene.labels[p] !== undefined && !touched.has(p) && !derived.events.some((e) => e.type === 'message' && e.via === p));
  return [...(unit.scene.start.some((c) => c.arg === 'phone') && !touched.has('phone') ? ['phone'] : []), ...(touched.has('resolver') ? [] : ['resolver']), ...(still.length === servers.length ? ['site'] : still), ...named, ...(touched.has('laptop') || touched.size === 0 ? [] : ['laptop'])].join(' ');
}

/** The page the server sends, as the browser gets it: it names the two files the last step fetches. */
const LINK = ['<link rel=stylesheet', ' href=/style.css>'];
const REST = ['<img src=/logo.png>', '<h1>example.net</h1>'];

/** The HTML as lines that fit the window whole: the link's tag on one line or on two, and the heading where there is height for it. */
export function htmlFor(fit: Fit): string[] {
  const link = fit.has - 18 >= 12 * MONO * LINK.join('').length ? [LINK.join('')] : LINK;
  const lines = [...link, ...REST];
  // The bar and the edges take 23px, or 19px where the lines are close, and 21px beside the map, whose bar is higher.
  return (fit.close ? (fit.side ? 21 : 19) + 14 * lines.length : 23 + 17 * lines.length) > hasHeight(fit) ? lines.slice(0, -1) : lines;
}

/** The window's height: in the column beside the map the line over it takes 69px, with a sentence of two lines, and 6px stand between. */
export const hasHeight = (fit: Fit): number => fit.hasHeight ?? fit.band.height;

const said = ({ label, value }: Row): string =>
  `${label} ${Array.isArray(value) ? value.map((c) => (c.word === undefined ? c.n : `${c.n} ${c.word}`)).join(', ') : `${value.text}${value.then ?? ''}`}`;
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

/** A row's name, as it is shown: the narrowest phone's is shorter. */
const labelOf = ({ label }: Row, { room }: Fit): string => (room === 'narrow' ? (SHORT_NAMES[label] ?? label) : label);
/** A row's words as they fit the window (beats.css): whole, or their short form; and what follows them, where there is room. */
export function wordsOf(row: Row, rows: readonly Row[], fit: Fit): { text: string; then: string } | null {
  const { value } = row;
  if (Array.isArray(value)) return null;
  const { room, close, has } = fit;
  const size = close || room !== 'wide' ? 12 : 13;
  const [edges, gap] = room === 'narrow' ? [12, 5] : room === 'phone' ? [16, 6] : [18, close ? 10 : 12];
  const labels = room === 'narrow' ? [row] : rows;
  const free = has - edges - gap - Math.max(...labels.map((r) => widthOf(labelOf(r, fit), size)));
  const wide = (text: string) => (value.tone === 'is' && room !== 'narrow' ? text.length * MONO * size : widthOf(text, size) * (value.tone === 'is' ? 1.05 : 1));
  const text = has >= 240 && wide(value.text) <= free ? value.text : (value.short ?? value.text);
  return { text, then: value.then !== undefined && wide(text) + widthOf(value.then, size) <= free ? value.then : '' };
}
/**
 * A window under the map of a phone's width, high enough for rows of 13px: whether the widest row of the lesson fits it at that size,
 * its value in mono beside the widest name. Where it does not, every row of the lesson is 12px, as it is in a lower window.
 */
export function rowsFit(unit: Unit, { has, room, close, side }: Fit): boolean {
  if (room !== 'phone' || side || close) return true;
  const { rows, changes } = windowOf(unit);
  const all = [rows, ...Object.values(changes).map((c) => c.rows ?? {})].flatMap((r) => Object.entries(r));
  const value = (v: Row['value'] | null) => (v === null || Array.isArray(v) ? 0 : v.tone === 'is' ? 13 * MONO * v.text.length : widthOf(v.text, 13));
  // 8px stand between the two, and 8px before them; after them the edge and a pixel are enough, and a name's letters take 4px less than this says.
  return Math.max(...all.map(([label]) => widthOf(label, 13))) + 8 + Math.max(...all.map(([, v]) => value(v))) <= has - 7;
}

/** A row whose words were there before says nothing new: not when it is the same, nor when only what followed them has gone. */
const same = (row: Row, rows: readonly Row[], was: readonly Row[], fit: Fit): boolean =>
  was.some((b) => {
    if (b.label !== row.label) return false;
    const [then, now] = [wordsOf(b, was, fit), wordsOf(row, rows, fit)];
    return then === null || now === null ? said(b) === said(row) : then.text === now.text && (now.then === '' || now.then === then.then);
  });

/** A row's value: words, or its numbered pieces, the one being asked for outlined. */
function Has({ row: { label, value }, words, asked, fresh }: { row: Row; words: ReturnType<typeof wordsOf>; asked: string | null; fresh: boolean }) {
  const mark = { 'data-fresh': fresh ? '' : undefined, 'data-asked': asked === label ? '' : undefined };
  if (!Array.isArray(value)) return <dd data-known={value.tone === 'is' ? '' : undefined} data-way={value.tone === 'way' ? '' : undefined} {...mark}>{words!.text}{words!.then === '' ? null : <i>{words!.then}</i>}</dd>;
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

/** What is happening: its mark, with the message's own words (`tagged`) or the mark's; who sent it to whom; which of the step it is; and its sentence. */
export function Line({ say, glyph, plain, tagged, way, long }: { say: Said | null; glyph: GlyphKind | null; plain: string | undefined; tagged: boolean; way: boolean; long?: 'way' | '' }) {
  return (
    <div className="beats__line" aria-hidden="true" data-long={long}>
      {say === null ? (
        <p className="beats__say">{plain}</p>
      ) : (
        <>
          <p className="beats__who">
            <span className="beats__kind" data-kind={glyph}>
              <Glyph kind={glyph!} />
              {tagged ? <b>{say.tag}</b> : <span>{say.mark}</span>}
            </span>
            {way ? <span className="beats__way">{say.way}</span> : null}
            <span className="beats__count">{say.count}</span>
          </p>
          <p className="beats__say" data-count={say.count}>
            {plain}
          </p>
        </>
      )}
    </div>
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
  const playing = flight !== null && isBeat(flight) ? flight : null;
  const moving = playing?.type === 'message' ? playing : null;
  // Back from the Sequence view while the step's first message is on its way: it is not replayed, and the line still says what it is.
  const done = appliedEvents(derived).findLast(isBeat);
  const now = playing ?? done ?? step.events.find(isBeat) ?? null;
  // A lost message is lost only once it is: until then the line is its sentence as far as the comma or the first full stop, and its mark a reply's or a request's.
  const dropped = now?.type === 'message' && now.outcome === 'dropped';
  const lost = dropped && (now === done || taken);
  const window = windowOf(unit);
  const key = playing === null ? '' : keyOf(playing);
  const keys = keysOf(unit, derived);
  const said = now === null ? null : saidOf(unit, step, now, keys);
  const say = dropped && !lost ? { ...said!, mark: markOf(unit, now.kind) } : said;
  const plain = dropped && !lost ? say!.plain.replace(/[,.] .*$/, '.') : say?.plain;
  const mark = now === null ? null : lost ? 'dropped' : now.type === 'message' ? now.kind : now.type === 'note' ? (now.glyph ?? 'note') : 'note';
  const shown = taken || Object.hasOwn(window.off ?? {}, key);
  const look = taken ? lookOf(window, [...keys, key]) : lookOf(window, keys, key);
  // What it is compared with: what the message changed as it set off is no longer news once it changes something more by landing.
  const before = lookOf(window, keys, taken && Object.hasOwn(window.changes, key) ? key : undefined);
  const isNew = (row: Row) => shown && !same(row, look.rows, before.rows, fit);
  const fresh = shown && (JSON.stringify(look.screen) !== JSON.stringify(before.screen) || look.here !== before.here || look.name !== before.name || look.lock !== before.lock || look.rows.some(isNew));
  const asked = taken && (moving?.kind === 'response' || moving?.kind === 'control') ? null : (window.asks?.[key] ?? null);
  const { band } = fit;
  // From the laptop's near corner on the map, straight to what the browser has: down, or across to the column beside it.
  const lead = { x: fit.x - 58.5 * fit.scale, y: fit.y + 131 * fit.scale };

  const { three } = kindOf(unit);
  // Where your router has all its lines they stand between the laptop and the window, and the line would run through them.
  const routed = unit.scene.labels.router !== undefined;
  const long = three && say !== null ? longOf(say) : undefined;
  const both = fit.has >= 240;

  return (
    <div className="beats" data-three={three ? '' : undefined} style={{ '--beat': 1 / speed } as CSSProperties}>
      {look.here && !fit.alone && !(routed && !fit.names) ? (
        <svg className="beats__lead" aria-hidden="true" focusable="false">
          <path d={`M${lead.x} ${lead.y}${fit.side ? `H${band.left + band.width}` : `V${band.top}`}`} />
          <circle cx={lead.x} cy={lead.y} r={2} />
        </svg>
      ) : null}
      <div className="beats__band" style={{ left: band.left, top: band.top, width: band.width, height: band.height }}>
        {fit.alone ? null : (
          <div className="beats__has" role="img" style={{ width: fit.has, height: fit.hasHeight }} aria-label={`${window.spoken ?? `${look.name}${window.address === undefined ? '' : `, at ${window.address}`}`}: ${describe(look)}.`} data-new={fresh ? '' : undefined}>
            <p className="beats__bar">
              {both || window.alone === 'name' ? <b>{look.name}</b> : null}
              {window.address !== undefined && (both || window.alone === 'address') ? <span>{look.lock ? <Padlock /> : null}{window.address}</span> : null}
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
              <dl className="beats__facts" data-rows={look.rows.length} data-snug={three || rowsFit(unit, fit) ? undefined : ''}>
                {look.rows.map((r) => (
                  <Fragment key={r.label}>
                    <dt>{labelOf(r, fit)}</dt>
                    <Has row={r} words={wordsOf(r, look.rows, fit)} asked={asked} fresh={isNew(r)} />
                  </Fragment>
                ))}
              </dl>
            )}
          </div>
        )}
        <Line say={say} glyph={mark} plain={plain ?? step.idle} tagged={fit.alone} way={fit.way} long={long} />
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
