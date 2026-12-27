import { Fragment, useLayoutEffect, useRef, useState, type ReactNode, type RefObject } from 'react';
import '../components/site.css';
import type { AvailableSummary } from '../content/registry';
import type { Fact, Lesson, Paragraph, Source, Statement, Unit } from '../content/schema';
import type { Citation } from '../content/sources';
import { positionOf, type Position, type Slot } from '../engine/timeline';
import type { LessonDefinition } from '../lib/glossary';
import { lessonLine, UP_NEXT_KICKER } from '../lib/hub';
import { OsiBadge, osiHeading } from './OsiBadge';
import { wrapAtDots } from '../lib/wrapAtDots';
import { placeLabel } from './placeLabel';
import { Practice, questionsTitle, type Picks } from './Practice';
import { Rich } from './Rich';
import { Marks, type Numbers } from './Marks';
import { numberedSources } from './sourceNumbers';

/** Learn's title and sub line; the outline lists Learn by them too. */
export const LEARN_TITLE = 'What happened and why';
export const LEARN_SUB = 'In plain words, then the names';

export interface ExplanationProps {
  lesson: Lesson;
  position: Position;
  /** What the position shows, and its unit (the console's derived state). */
  slot: Slot;
  unit: Unit;
  /** Shown on the lesson's first Overview: the "Resume at …" button or the "✓ Done" marker. */
  resume?: ReactNode;
  /** The next ready lesson in the track, or null when this is the last one. */
  next: AvailableSummary | null;
  /** The next lesson's figure markup (`lessonFigure`, drawn at build time), or null when there is no next lesson. */
  nextFigure: string | null;
  /** This lesson's number in the track, and how many lessons the track plans. */
  number: number;
  total: number;
  trackUrl: string;
  /**
   * The glossary's definition for each of this lesson's terms that has one, by term id (`definitionsFor`). A term with no
   * key is drawn as it always was.
   */
  definitions?: Record<string, LessonDefinition>;
  onGo(position: Position): void;
  /** The current unit's Practice picks, which the console keeps in memory. */
  picked: Picks;
  onPick(questionId: string, option: number): void;
  /** The panel itself, so the console can move focus to it after a jump. */
  panelRef?: RefObject<HTMLElement | null>;
}

/** 'Watch · Step 2 of 5', 'Overview'; in a lesson of many units the unit's name leads: 'DNS · Step 2 of 5'. */
function kicker(lesson: Lesson, unit: Unit, slot: Slot): string {
  const where = placeLabel(unit, slot);
  if (lesson.units.length > 1) return `${unit.name} · ${where}`;
  return slot.kind === 'step' ? `Watch · ${where}` : where;
}

/** Facts as a list of names and values. Learn's facts cite, and show their sources' numbers; the others do not. */
function Facts({ facts, numbers }: { facts: Array<Fact & { cite?: Citation[] }>; numbers?: Numbers }) {
  const list = useRef<HTMLDListElement>(null);
  // Names and values side by side, unless a long name (TLS_AES_128_GCM_SHA256) cannot stand whole beside its label: then
  // the list puts each value under its label (console.css, data-stacked). Measured, so it happens only where needed (F31).
  useLayoutEffect(() => {
    const dl = list.current;
    if (dl === null || typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(() => {
      dl.removeAttribute('data-stacked');
      if (dl.scrollWidth > dl.clientWidth) dl.setAttribute('data-stacked', '');
    });
    observer.observe(dl);
    return () => observer.disconnect();
  }, [facts]);
  if (facts.length === 0) return null;
  return (
    <dl className="explain__facts" ref={list}>
      {facts.map((fact, i) => (
        <Fragment key={i}>
          <dt>{fact.label}</dt>
          <dd>
            {wrapAtDots(fact.value)}
            {numbers === undefined ? null : <Marks cite={fact.cite ?? []} numbers={numbers} />}
          </dd>
        </Fragment>
      ))}
    </dl>
  );
}

/** Learn's statements as one paragraph: their texts, joined by a space, each with its sources' numbers. */
function Statements({ items, numbers }: { items: Statement[]; numbers: Numbers }) {
  return (
    <p className="explain__narr">
      {items.map((item, i) => (
        <Fragment key={item.id}>
          {i > 0 ? ' ' : null}
          <Rich text={item.text} />
          <Marks cite={item.cite} numbers={numbers} />
        </Fragment>
      ))}
    </p>
  );
}

/** A Go deeper's paragraphs, each its own, with its sources' numbers. */
function Paragraphs({ items, numbers }: { items: Paragraph[]; numbers: Numbers }) {
  return (
    <>
      {items.map((item, i) => (
        <p key={i}>
          <Rich text={item.text} />
          <Marks cite={item.cite} numbers={numbers} />
        </p>
      ))}
    </>
  );
}

/**
 * Learn's last part: its sources. A cited lesson's list is numbered, to
 * match the numbers after its claims; a lesson that cites nothing yet lists its sources without numbers.
 */
function Sources({ sources, numbered }: { sources: Source[]; numbered: boolean }) {
  if (sources.length === 0) return null;
  const List = numbered ? 'ol' : 'ul';
  return (
    <div className="explain__foot">
      <h3 className="explain__label">Sources</h3>
      <List className="explain__sources">
        {sources.map((source) => (
          <li key={source.url}>
            <a href={source.url} target="_blank" rel="noopener">
              {source.label}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
        ))}
      </List>
    </div>
  );
}

interface GoDeeperProps {
  open: boolean;
  onToggle(open: boolean): void;
  children: ReactNode;
}

/** Exam-level detail, closed until the learner opens it. */
function GoDeeper({ open, onToggle, children }: GoDeeperProps) {
  return (
    <details className="explain__deeper" open={open} onToggle={(event) => onToggle(event.currentTarget.open)}>
      <summary>
        <svg viewBox="0 0 12 12" aria-hidden="true" focusable="false">
          <path d="M4 2l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span>Go deeper</span>
        <small>the technical details</small>
      </summary>
      <div className="explain__deeper-body">{children}</div>
    </details>
  );
}

/** "Lessons 18 to 20 are coming soon." after the last ready lesson, or nothing when the track ends here. */
function comingSoon(number: number, total: number): ReactNode {
  const after = total - number;
  if (after <= 0) return null;
  return after === 1 ? (
    <>
      {` Lesson ${total} is `}
      <b>coming soon</b>.
    </>
  ) : (
    <>
      {` Lessons ${number + 1} to ${total} are `}
      <b>coming soon</b>.
    </>
  );
}

/** 'How a router remembers…' as the end of a sentence: 'how a router remembers….' */
function asClause(purpose: string): string {
  const clause = purpose.charAt(0).toLowerCase() + purpose.slice(1);
  return /[.!?]$/.test(clause) ? clause : `${clause}.`;
}

interface EndRowProps extends Pick<ExplanationProps, 'lesson' | 'next' | 'nextFigure' | 'number' | 'total' | 'trackUrl'> {
  unit: number;
  /** Goes to the next unit; the button that did it leaves with the old position. */
  onJump(position: Position): void;
}

/**
 * The way on from Practice: the next unit in a lesson of many, else the next
 * ready lesson in the track, else back to the track.
 */
function EndRow({ lesson, unit, next, nextFigure, number, total, trackUrl, onJump }: EndRowProps) {
  const following = lesson.units[unit + 1];
  if (following !== undefined) {
    return (
      <div className="explain__end">
        <p>
          Next: <b>{following.name}</b>, {asClause(following.purpose)}
        </p>
        <button type="button" className="cbtn" onClick={() => onJump(positionOf(lesson, unit + 1, 'overview'))}>
          {`Go to ${following.name}`}
        </button>
      </div>
    );
  }
  if (next !== null) {
    return (
      <div className="explain__end">
        <p>That’s the whole lesson.</p>
        <a className="upnext lift" href={next.url}>
          {/* The art is decoration; the link's name reads "Up next", the title, then the line. */}
          <span className="upnext__art" aria-hidden="true" dangerouslySetInnerHTML={{ __html: nextFigure ?? '' }} />
          <span className="upnext__text">
            <span className="upnext__k">{UP_NEXT_KICKER.next}</span>{' '}
            <b>{next.title}</b>{' '}
            <span className="upnext__line">{lessonLine(next)}</span>
          </span>
        </a>
      </div>
    );
  }
  return (
    <div className="explain__end">
      {/* The track's last lesson: nothing more is planned after it, so nothing is "for now". */}
      <p>
        {number === total ? (
          'That’s the whole lesson, and the last lesson of this track.'
        ) : (
          <>
            That’s the whole lesson, and the last ready one for now.
            {comingSoon(number, total)}
          </>
        )}
      </p>
      <a className="cbtn" href={trackUrl}>
        Back to the track
      </a>
    </div>
  );
}

/**
 * The right-hand panel: the Overview, a Watch step, Learn or Practice for the
 * current position. It scrolls inside itself and starts from the top at every
 * new position. Go deeper is closed until the learner opens it, and stays as
 * they left it from one position to the next.
 */
export function Explanation(props: ExplanationProps) {
  const { lesson, position, slot, unit, resume, next, nextFigure, number, total, trackUrl, definitions, onGo, picked, onPick, panelRef } = props;
  const { list: sources, numberOf: numbers } = numberedSources(unit);
  // A unit that spans layers names none, so it shows no badge.
  const layers = unit.osi === 'spans' ? [] : unit.osi.layers;
  const osi = osiHeading(layers, { named: lesson.units.length === 1 });
  const [deeperOpen, setDeeperOpen] = useState(false);
  // The terms whose definition is open: in memory for as long as the lesson is open, saved nowhere.
  const [openDefs, setOpenDefs] = useState<ReadonlySet<string>>(new Set());
  const toggleDef = (id: string): void =>
    setOpenDefs((open) => {
      const next = new Set(open);
      if (!next.delete(id)) next.add(id);
      return next;
    });

  const ownPanel = useRef<HTMLElement>(null);
  const panel = panelRef ?? ownPanel;
  // A layout effect: Play all advances on a timer, and a passive effect could run a frame after the new words are painted.
  useLayoutEffect(() => {
    if (panel.current !== null) panel.current.scrollTop = 0;
  }, [panel, position]);

  /** After the end row's jump, focus lands on this panel, not on the page. */
  function jump(target: Position): void {
    onGo(target);
    panel.current?.focus();
  }

  let body: ReactNode;
  if (slot.kind === 'overview') {
    const { hook, description, facts } = unit.overview;
    body = (
      <>
        {position === 0 ? resume : null}
        <p className="explain__narr explain__hook">
          <Rich text={hook} />
        </p>
        <h2 className="explain__title">{unit.name}</h2>
        <p className="explain__full">{unit.fullName}</p>
        <p className="explain__narr">
          <Rich text={description} />
        </p>
        <p className="explain__flow">
          This lesson: <b>Watch</b>
          <i aria-hidden="true">›</i>
          <b>Learn</b>
          <i aria-hidden="true">›</i>
          <b>Practice</b>
        </p>
        <h3 className="explain__label">Quick facts</h3>
        <Facts facts={facts} />
      </>
    );
  } else if (slot.kind === 'step') {
    const step = unit.steps[slot.step - 1]!;
    body = (
      <>
        <h2 className="explain__title">{step.title}</h2>
        <p className="explain__sub">{step.sub}</p>
        <p className="explain__narr">
          <Rich text={step.narrative} />
        </p>
        <GoDeeper open={deeperOpen} onToggle={setDeeperOpen}>
          <Paragraphs items={step.deep} numbers={numbers} />
          <Facts facts={step.facts} />
        </GoDeeper>
      </>
    );
  } else if (slot.kind === 'learn') {
    const learn = unit.learn;
    body = (
      <>
        <h2 className="explain__title">{LEARN_TITLE}</h2>
        <p className="explain__sub">{LEARN_SUB}</p>
        <Statements items={learn.lead} numbers={numbers} />
        {learn.terms.some((term) => definitions?.[term.id] !== undefined) ? <p className="explain__hint">Press a name for its definition.</p> : null}
        <ol className="explain__terms" aria-label="Terms">
          {learn.terms.map((term, i) => {
            const def = definitions?.[term.id];
            const idea = (
              <span className="explain__idea">
                <Rich text={term.idea} />
                <Marks cite={term.cite} numbers={numbers} />
              </span>
            );
            if (def === undefined) {
              return (
                <li key={i}>
                  {idea}
                  <span className="explain__term">{term.name}</span>
                </li>
              );
            }
            const open = openDefs.has(term.id);
            const defId = `def-${term.id}`;
            return (
              <li key={i} data-def={open ? 'open' : 'closed'}>
                {idea}
                <button type="button" className="explain__term" aria-expanded={open} aria-controls={defId} onClick={() => toggleDef(term.id)}>
                  <svg viewBox="0 0 12 12" aria-hidden="true" focusable="false">
                    <path d="M4 2l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span>{term.name}</span>
                </button>
                <div className="explain__def" id={defId} hidden={!open}>
                  {def.label === undefined ? null : <p className="explain__def-sense">{def.label}</p>}
                  <p className="explain__def-text">{def.text}</p>
                  <p className="explain__def-src">
                    <span className="explain__def-label">Sources</span> {def.sources.join(', ')}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
        <div className="explain__pattern">
          <p className="explain__pattern-names">
            {learn.pattern.names.map((name, i) => (
              <Fragment key={i}>
                {i > 0 ? <i aria-hidden="true">›</i> : null}
                <span>{name}</span>
              </Fragment>
            ))}
          </p>
          <p className="explain__pattern-note">
            <Rich text={learn.pattern.note} />
            <Marks cite={learn.pattern.cite} numbers={numbers} />
          </p>
        </div>
        <Statements items={learn.why} numbers={numbers} />
        <GoDeeper open={deeperOpen} onToggle={setDeeperOpen}>
          <Paragraphs items={learn.deep} numbers={numbers} />
          <Facts facts={learn.facts} numbers={numbers} />
        </GoDeeper>
        <Sources sources={sources} numbered={numbers.size > 0} />
      </>
    );
  } else {
    body = (
      <>
        <h2 className="explain__title">{questionsTitle(unit.practice.length)}</h2>
        <p className="explain__sub">Just for you. Nothing is scored or saved.</p>
        <Practice questions={unit.practice} picked={picked} onPick={onPick} numbers={numbers} />
        <EndRow lesson={lesson} unit={slot.unit} next={next} nextFigure={nextFigure} number={number} total={total} trackUrl={trackUrl} onJump={jump} />
      </>
    );
  }

  return (
    <section ref={panel} className="console__panel console__explain" aria-label="Explanation" tabIndex={0}>
      <div className="explain__head">
        <p className="explain__kicker">{kicker(lesson, unit, slot)}</p>
        {osi === null ? null : <OsiBadge heading={osi} layers={layers} />}
      </div>
      {body}
    </section>
  );
}

export default Explanation;
