import type { Lesson } from '../content/schema';
import { appliedEvents, type DerivedState, type LogRow } from '../engine/timeline';
import { senderAt } from './senders';

/** One sentence of the live region. `id` is the same for as long as the sentence stands, so it is heard once. */
export interface Said {
  id: string;
  text: string;
}

/**
 * What the live region holds at a step, from what the step has played so far:
 * 1. the step's title;
 * 2. then, in the order they played, the plain words of each message or note (and who sent it where they do not say)
 *    and the summary of each change only the table shows.
 *
 * The console makes each of these an element of its own, and the region is not atomic, so a screen reader hears only
 * what is added: a sentence once, when its event plays. A jump has played none of the step, so it says the title alone.
 * Pause plays the rest of the step at once, and what was not yet said is added together. Where the reader asked for less
 * motion a step lands complete, and all of it is said.
 */
export function stepAnnouncement(title: string, derived: DerivedState, lesson: Lesson): Said[] {
  const said: Said[] = [{ id: 'title', text: asSentence(title) }];
  for (const e of appliedEvents(derived)) {
    if (e.type === 'table') {
      said.push({ id: e.id, text: asSentence(e.summary) });
      continue;
    }
    const row = derived.log.findLast((r) => r.eventId === e.id);
    if (row !== undefined) said.push({ id: e.id, text: asSentence(withSender(row, lesson, derived.unit)) });
  }
  return said;
}

/** A sentence ends as one, so a screen reader pauses between it and the next it is given. */
function asSentence(text: string): string {
  return /[.!?…]$/.test(text) ? text : `${text}.`;
}

/**
 * A log row's plain words leave out the sender, which the row shows beside them (docs/voice.md, "Log lines"), and a
 * listener has no row: so it is said first, "From Router a: ...", unless the words already begin with it.
 */
function withSender(row: LogRow, lesson: Lesson, unit: number): string {
  const sender = row.from === null ? undefined : senderAt(lesson, unit, row.from);
  if (sender === undefined) return row.plain;
  const words = row.plain.toLowerCase().replace(/^the /, '');
  return words.startsWith(`${sender.toLowerCase()} `) ? row.plain : `From ${sender}: ${row.plain}`;
}
