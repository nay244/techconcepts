import { useLayoutEffect, useMemo, useState, type CSSProperties, type RefObject } from 'react';
import type { MessageEvent, SceneEvent, Step, Unit } from '../content/schema';
import { applyTableEvent, initialTables, tablesOf } from '../engine/tables';
import type { DerivedState } from '../engine/timeline';
import { Glyph } from './LogPanel';
import './beats.css';

/**
 * The Network pane, one beat at a time (src/scenes/beats.ts; prototypes/d31-network-pane.md). Over the network map and
 * under it, or beside it in a short, wide pane, in the page's own type, it adds three things:
 * - the moving message's words, upright beside it (`beats__tag`), with the event log's mark for a request or a reply;
 * - one line that says what is happening (`beats__line`): the event's own log sentence, who sent it to whom, and which
 *   message of the step it is;
 * - what the browser has (`beats__has`), joined to the laptop: it changes as each message is taken in.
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
  /** The box that holds the two, and the width of the window in it. */
  band: { left: number; top: number; width: number; height: number };
  has: number;
  /** The map is too small for the callouts' second lines at 12px, so the places keep their names alone, the web server's over it. */
  names: boolean;
  /** Too small even for a name between the moving words and the band: the internet keeps the name on its plate. */
  low: boolean;
  /** How the additions are set: on one line, in a phone's width or a column's, or in the narrowest phone's; and close, where they are low. */
  room: 'wide' | 'phone' | 'narrow';
  close: boolean;
}

/** The figure's frame, what stands in it (the plates' two ends), and the first and last baselines of its callouts (net-map.ts). */
const FRAME = { x: -98, y: -60, w: 685, h: 378 };
const PLATES = { from: -75, to: 523, bottom: 206 };
const FIRST = -30;
const LAST = { full: 250, names: 232 };
/** The figure stops growing here (console.css, `.stage__figure > svg`). */
const LARGEST = 440 / FRAME.h;
/** In a lower pane, or on a smaller map, the callouts' second lines cannot reach 12px without running into it. */
const NAMES_UNDER = { h: 360, scale: 0.9 };
/** What the additions take under the map, with 6px over them and 6px under them, and never more than this much of the pane. */
const BAND = { px: 78, share: 0.5 };
/** The column beside the map: its least and most width, the space round it, and between it and the map. */
const SIDE = { least: 176, most: 300, edge: 10, gap: 12 };

/**
 * The top of the moving words, in the figure's units: under the laptop (163), the web server (165) and the message at its
 * lowest (170), so that they cover none of them, and over the names under the map.
 */
export const LANE = 172;
/** The least map that has room for the words between the lane and a name under it. */
const LANE_FITS = 0.535;

type Map = Pick<Fit, 'scale' | 'x' | 'y' | 'names' | 'low'> & { foot: number };

/** The map with its additions under it: where it always stood if they fit there; in a lower pane it gives up its empty edges first, then a little size. */
function over(w: number, h: number): Map {
  const most = Math.min(w / FRAME.w, h / FRAME.h, LARGEST);
  const need = Math.min(BAND.px, BAND.share * h);
  const names = h < NAMES_UNDER.h || most < NAMES_UNDER.scale;
  const last = names ? LAST.names : LAST.full;
  const x = (scale: number) => (w - FRAME.w * scale) / 2 - FRAME.x * scale;
  const top = (h - FRAME.h * most) / 2;
  const foot = top + (last - FRAME.y) * most + 4;
  if (h - foot >= need) return { scale: most, x: x(most), y: top - FRAME.y * most, names, low: false, foot };
  // The callouts' first line needs 11px over its baseline, and the last one 4px under it.
  let scale = Math.min(most, (h - need - 15) / (last - FIRST));
  const low = names && scale < LANE_FITS;
  // No name under it: the moving words (21px) are the last thing, or the plates where even that is too much.
  if (low) scale = Math.min(most, Math.max((h - need - 34) / (LANE - FIRST), (h - need - 15) / (PLATES.bottom - FIRST)));
  return { scale, x: x(scale), y: 11 - FIRST * scale, names, low, foot: low ? h - need : 15 + (last - FIRST) * scale };
}

/** The map with its additions in a column on its left, by the laptop: as tall as the pane, or as wide as the column leaves it. */
function beside(w: number, h: number, bare: boolean): Map & { column: number; left: number } {
  const wide = PLATES.to - PLATES.from;
  const tall = Math.min((h - 15) / (LAST.names - FIRST), LARGEST);
  const room = w - 2 * SIDE.edge - (bare ? 0 : SIDE.gap);
  const column = bare ? 0 : Math.min(Math.max(room - wide * tall, SIDE.least), SIDE.most);
  const scale = Math.min(tall, (room - column) / wide);
  const left = SIDE.edge + (room - column - wide * scale) / 2;
  const top = (h - 15 - (LAST.names - FIRST) * scale) / 2;
  return { scale, x: left + column + (bare ? 0 : SIDE.gap) - PLATES.from * scale, y: top + 11 - FIRST * scale, names: true, low: false, foot: h, column, left };
}

/**
 * Where everything stands in a pane `w` by `h`. `least` is the lowest the pane gets in the whole lesson: it alone picks between
 * under and beside, so the additions never change sides. `bare` is the Overview, whose map has nothing beside it.
 */
export function fitOf(w: number, h: number, least = h, bare = false): Fit {
  const side = beside(w, least, false).scale > over(w, least).scale;
  const map = side ? beside(w, h, bare) : over(w, h);
  const { scale, x, y, names, low } = map;
  const box = { scale, x, y, top: y + FRAME.y * scale, height: FRAME.h * scale, shift: x + (FRAME.x + FRAME.w / 2) * scale - w / 2, side, names, low };
  if ('column' in map) {
    const { column, left } = map as ReturnType<typeof beside>;
    const height = Math.min(h - 12, 176);
    return { ...box, band: { left, top: (h - height) / 2, width: column, height }, has: column, room: 'phone', close: true };
  }
  const width = Math.min(w - 24, 720);
  const height = Math.min(h - map.foot - 12, 92);
  const room = width < 340 ? 'narrow' : width < 500 ? 'phone' : 'wide';
  const has = room === 'narrow' ? 148 : room === 'phone' ? Math.max(177, 0.44 * width) : Math.min(0.46 * width, 308);
  return { ...box, band: { left: (w - width) / 2, top: map.foot + 6, width, height }, has, room, close: height < 80 };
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
  // The pane's width, its height with the table's rows taken away (`all`), and its height now (`h`).
  const [size, setSize] = useState<{ w: number; h: number; all: number; table: boolean } | null>(null);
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
      const all = table ? h + rowsHigh(rows) : h;
      setSize((was) => (was?.w === w && was.h === h && was.all === all && was.table === table ? was : { w, h, all, table }));
    };
    measure();
    if (typeof ResizeObserver === 'undefined') return;
    const watch = new ResizeObserver(measure);
    watch.observe(el);
    return () => watch.disconnect();
  }, [box, on]);
  const most = useMemo(() => (on ? mostRows(unit) : []), [on, unit]);
  if (!on || size === null) return null;
  const lowest = (rows: number) => (size.table ? size.all - rows : size.h);
  const h = lowest(step === null ? NO_ROWS : most[step - 1]!);
  // A table that is not as high as this says (the reader's own text size) moves the map rather than hide it.
  return fitOf(size.w, size.h < h - 2 ? size.h : h, lowest(Math.max(...most)), step === null);
}

/** The places the step's messages do not touch, which step back: `resolver`, and `site` for the unit's servers. */
export function backOf(unit: Unit, derived: DerivedState): string {
  if (derived.slot.kind !== 'step') return '';
  const touched = new Set(derived.events.flatMap((e) => (e.type === 'message' ? [e.from, e.to] : [])));
  const servers = unit.scene.parties.map((p) => p.place).filter((p) => p !== 'laptop' && p !== 'resolver');
  return [touched.has('resolver') ? '' : 'resolver', servers.some((p) => touched.has(p)) ? '' : 'site'].filter(Boolean).join(' ');
}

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
  const height = fit.side ? hasHeight(fit) : fit.band.height;
  return (fit.close ? 19 + 14 * lines.length : 23 + 17 * lines.length) > height ? lines.slice(0, -1) : lines;
}

/** The window's height in the column beside the map: the line over it takes 72px, or 54px where its first two rows share one. */
export const hasHeight = (fit: Fit): number => Math.min(fit.band.height - (fit.band.width < 240 ? 74 : 58), 88);

/** What the browser has, from the messages it has been sent and the cues they brought. */
interface Has {
  address: string | null;
  open: boolean;
  html: boolean;
  page: '' | 'text' | 'full';
}

function hasOf(unit: Unit, derived: DerivedState, taken: MessageEvent | null): Has {
  const got = [...derived.log.map((r) => ({ from: r.from, to: r.to, info: r.cells.info })), ...(taken === null ? [] : [{ from: taken.from, to: taken.to, info: taken.log?.info }])];
  const cues = [...derived.cues, ...(taken?.cues ?? [])];
  const known = got.some((m) => m.from === 'resolver' && m.to === 'laptop');
  return {
    address: known ? (unit.scene.parties.find((p) => p.place === 'web')?.addr ?? null) : null,
    open: cues.some((c) => c.cue === 'conn' && c.arg?.startsWith('open')),
    html: got.some((m) => m.to === 'laptop' && String(m.info ?? '').includes('text/html')),
    page: (cues.findLast((c) => c.cue === 'page')?.arg as Has['page'] | undefined) ?? '',
  };
}

/** The file being fetched: named by the request in flight, or by the one a reply in flight answers. */
function askedOf(derived: DerivedState, flight: SceneEvent | null): string | null {
  if (flight?.type !== 'message') return null;
  const tag = flight.kind === 'response' ? derived.log.at(-1)?.tag : flight.tag;
  return /^GET (\/.+)$/.exec(tag ?? '')?.[1] ?? null;
}

const describe = (has: Has): string => {
  if (has.page === 'full') return 'the page drawn, with its logo';
  if (has.page === 'text') return 'the page drawn, its logo still missing';
  if (has.html) return 'the page as HTML';
  return `IP address ${has.address ?? 'not known yet'}, connection ${has.open ? 'open' : 'not open yet'}`;
};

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
  const { parties, labels } = unit.scene;
  const moving = flight?.type === 'message' ? flight : null;
  const messages = step.events.filter((e): e is MessageEvent => e.type === 'message');
  const landed = messages.findLast((m) => derived.log.some((r) => r.eventId === m.id)) ?? null;
  // Back from the Sequence view while the step's first message is on its way: it is not replayed, and the line still says what it is.
  const now = moving ?? landed ?? messages[0] ?? null;
  const count = now === null ? '' : `${messages.indexOf(now) + 1}\u00a0of\u00a0${messages.length}`;
  const has = hasOf(unit, derived, taken ? moving : null);
  const fresh = taken && describe(has) !== describe(hasOf(unit, derived, null));
  const asked = taken && moving?.kind === 'response' ? null : askedOf(derived, flight);
  const name = (place: string): string => parties.find((p) => p.place === place)?.label ?? place;
  const url = `http://${labels.url ?? ''}`;
  const { band } = fit;
  // From the laptop's near corner on the map, straight to what the browser has: down, or across to the column beside it.
  const lead = { x: fit.x - 58.5 * fit.scale, y: fit.y + 131 * fit.scale };

  return (
    <div className="beats" style={{ '--beat': 1 / speed } as CSSProperties}>
      <svg className="beats__lead" aria-hidden="true" focusable="false">
        <path d={`M${lead.x} ${lead.y}${fit.side ? `H${band.left + band.width}` : `V${band.top}`}`} />
        <circle cx={lead.x} cy={lead.y} r={2} />
      </svg>
      <div className="beats__band" style={{ left: band.left, top: band.top, width: band.width, height: band.height }}>
        <div className="beats__has" role="img" style={{ width: fit.has, height: fit.side ? hasHeight(fit) : undefined }} aria-label={`Your browser, at ${url}: ${describe(has)}.`} data-new={fresh ? '' : undefined}>
          <p className="beats__bar">
            {fit.has >= 240 ? <b>Your browser</b> : null}
            <span>{url}</span>
          </p>
          {has.page !== '' ? (
            <div className="beats__page">
              <span className="beats__logo" data-asked={asked === '/logo.png' ? '' : undefined}>
                {has.page === 'full' ? (
                  <svg viewBox="0 0 32 32">
                    <path d="M16 3L28 10V22L16 29L4 22V10Z" />
                    <circle cx="16" cy="16" r="5" />
                  </svg>
                ) : null}
              </span>
              <span className="beats__words">
                <b>{labels.url}</b>
                <i />
                <i />
              </span>
            </div>
          ) : has.html ? (
            <pre className="beats__html">
              {htmlFor(fit).map((row) => {
                const at = asked === null ? -1 : row.indexOf(asked);
                return <span key={row}>{at < 0 ? row : <>{row.slice(0, at)}<mark>{asked}</mark>{row.slice(at + asked!.length)}</>}</span>;
              })}
            </pre>
          ) : (
            <dl className="beats__facts">
              <dt>{fit.room === 'narrow' ? 'IP' : 'IP address'}</dt>
              <dd data-known={has.address === null ? undefined : ''}>{has.address ?? 'not known yet'}</dd>
              <dt>Connection</dt>
              <dd data-known={has.open ? '' : undefined}>{has.open ? 'open' : 'not open yet'}</dd>
            </dl>
          )}
        </div>
        <div className="beats__line" aria-hidden="true">
          {now === null ? (
            <p className="beats__say">{step.idle}</p>
          ) : (
            <>
              <p className="beats__who">
                <span className="beats__kind" data-kind={now.kind}>
                  <Glyph kind={now.kind} />
                  <span>{unit.scene.log.legend.find((l) => l.kind === now.kind)?.label}</span>
                </span>
                <span className="beats__way">{`${name(now.from)} to ${name(now.to)}`}</span>
                <span className="beats__count">{count}</span>
              </p>
              <p className="beats__say" data-count={count}>
                {now.plain}
              </p>
            </>
          )}
        </div>
      </div>
      {moving === null ? null : (
        <div ref={tag} className="beats__tag" data-kind={moving.kind} data-taken={taken ? '' : undefined} aria-hidden="true">
          <Glyph kind={moving.kind} />
          {moving.tag}
        </div>
      )}
    </div>
  );
}
