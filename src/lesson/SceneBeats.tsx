import { useLayoutEffect, useState, type CSSProperties, type RefObject } from 'react';
import type { MessageEvent, SceneEvent, Step, Unit } from '../content/schema';
import type { DerivedState } from '../engine/timeline';
import { Glyph } from './LogPanel';
import './beats.css';

/**
 * The Network pane, one beat at a time (src/scenes/beats.ts; prototypes/d31-network-pane.md). Over the network map and
 * under it, in the page's own type, it adds three things:
 * - the moving message's words, upright beside it (`beats__tag`), with the event log's mark for a request or a reply;
 * - one line that says what is happening (`beats__line`): the event's own log sentence, who sent it to whom, and which
 *   message of the step it is;
 * - what the browser has (`beats__has`), joined to the laptop: it changes as each message is taken in.
 *
 * Everything here is worked out from the lesson's state, so a settled step is the picture its play ends on. The map's
 * driver only says where the message is (`onSeat`) and when it is taken in (`onLand`).
 */

/** Where the map and the band under it stand in the pane, in px. */
export interface Fit {
  /** The size of a figure unit, and where the figure's own (0, 0) is. */
  scale: number;
  x: number;
  y: number;
  /** The map's own box: its top and its height. */
  top: number;
  height: number;
  /** The top of the names that stand under the map: the moving words stay above it. */
  under: number;
  /** The band under the map. */
  band: { left: number; top: number; width: number; height: number };
  /** The map is too small for the callouts' second lines at 12px, so the places keep their names alone. */
  names: boolean;
  /** How the band is set: on one line, in a phone's width, or in the narrowest phone's; and close, where it is low. */
  room: 'wide' | 'phone' | 'narrow';
  close: boolean;
}

/** The figure's frame, and the first and last baselines of the map's callouts (net-map.ts). */
const FRAME = { x: -98, y: -60, w: 685, h: 378 };
const FIRST = -30;
const LAST = { full: 250, names: 234 };
/** The baseline of the names under the map ("The internet", "Web server"). */
const NAMES_AT = 232;
/** The figure stops growing here (console.css, `.stage__figure > svg`). */
const LARGEST = { w: 940, h: 440 };
/**
 * In a lower pane, or on a smaller map, the callouts' second lines cannot reach 12px without running into it. The height is
 * over any the pane has while the lesson's table stands under it, so the callouts do not change as the table grows.
 */
const NAMES_UNDER = { h: 360, scale: 0.9 };
/** The least the band takes, with 6px over it and 8px under it, and never more than this much of the pane. */
const BAND = { px: 78, share: 0.44 };

/** The map as it stands today wherever the band fits under it; in a lower pane it gives up its empty edges first, then a little size. */
export function fitOf(w: number, h: number): Fit {
  const most = Math.min(w / FRAME.w, h / FRAME.h, LARGEST.w / FRAME.w, LARGEST.h / FRAME.h);
  const need = Math.min(BAND.px, BAND.share * h);
  let scale = most;
  const names = h < NAMES_UNDER.h || most < NAMES_UNDER.scale;
  const last = names ? LAST.names : LAST.full;
  let top = (h - FRAME.h * scale) / 2;
  let foot = top + (last - FRAME.y) * scale + 4;
  if (h - foot < need) {
    // The callouts' first line needs 11px over its baseline, and the last one 4px under it.
    scale = Math.min(most, (h - need - 15) / (last - FIRST));
    top = 11 + (FRAME.y - FIRST) * scale;
    foot = 15 + (last - FIRST) * scale;
  }
  const width = Math.min(w - 24, 720);
  const height = Math.min(h - foot - 14, 92);
  return {
    scale,
    x: (w - FRAME.w * scale) / 2 - FRAME.x * scale,
    y: top - FRAME.y * scale,
    top,
    height: FRAME.h * scale,
    under: top + (NAMES_AT - FRAME.y) * scale - 13,
    band: { left: (w - width) / 2, top: foot + 6, width, height },
    names,
    room: width < 340 ? 'narrow' : width < 500 ? 'phone' : 'wide',
    close: height < 80,
  };
}

/** The pane's fit, kept as it is resized; null while it is off, hidden, or before it has a size. */
export function useFit(box: RefObject<HTMLElement | null>, on: boolean): Fit | null {
  const [fit, setFit] = useState<Fit | null>(null);
  useLayoutEffect(() => {
    const el = box.current;
    if (!on || el === null) return;
    const measure = () => {
      if (el.clientWidth > 0 && el.clientHeight > 0) setFit(fitOf(el.clientWidth, el.clientHeight));
    };
    measure();
    if (typeof ResizeObserver === 'undefined') return;
    const watch = new ResizeObserver(measure);
    watch.observe(el);
    return () => watch.disconnect();
  }, [box, on]);
  return on ? fit : null;
}

/** The places the step's messages do not touch, which step back: `resolver`, and `site` for the unit's servers. */
export function backOf(unit: Unit, derived: DerivedState): string {
  if (derived.slot.kind !== 'step') return '';
  const touched = new Set(derived.events.flatMap((e) => (e.type === 'message' ? [e.from, e.to] : [])));
  const servers = unit.scene.parties.map((p) => p.place).filter((p) => p !== 'laptop' && p !== 'resolver');
  return [touched.has('resolver') ? '' : 'resolver', servers.some((p) => touched.has(p)) ? '' : 'site'].filter(Boolean).join(' ');
}

/** The page the server sends, as the browser gets it: it names the two files the last step fetches. */
const PAGE = ['<link href=/style.css rel=stylesheet>', '<img src=/logo.png>', '<h1>example.net</h1>'];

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
  // From the laptop's near corner on the map, straight down to what the browser has.
  const lead = { x: fit.x - 58.5 * fit.scale, y: fit.y + 131 * fit.scale };

  return (
    <div className="beats" style={{ '--beat': 1 / speed } as CSSProperties}>
      <svg className="beats__lead" aria-hidden="true" focusable="false">
        <path d={`M${lead.x} ${lead.y}V${band.top}`} />
        <circle cx={lead.x} cy={lead.y} r={2} />
      </svg>
      <div className="beats__band" style={{ left: band.left, top: band.top, width: band.width, height: band.height }}>
        <div className="beats__has" role="img" aria-label={`Your browser, at ${url}: ${describe(has)}.`} data-new={fresh ? '' : undefined}>
          <p className="beats__bar">
            {fit.room === 'wide' ? <b>Your browser</b> : null}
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
              {(band.height < 62 ? PAGE.slice(0, 2) : PAGE).map((row) => {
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
