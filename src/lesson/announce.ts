import type { Lesson } from '../content/schema';
import { appliedEvents, type DerivedState, type LogRow } from '../engine/timeline';
import { senderAt } from './senders';

/**
 * What the live region says at a step, from what the step has played so far, in this order:
 * 1. the step's title;
 * 2. the plain words of the latest log row the step has played (a message or a note), and who sent it where they do not say;
 * 3. the summary of each change only the table shows that played after that row, in order.
 *
 * A table change lands a moment after the message before it, or, where a look in a table is a beat of its own (`beats.ts`),
 * after its sentence has been read. Its summary is added after the message's words, not put in their place, so a screen
 * reader still says both. A jump has played none of the step,
 * so it says the title alone. Pause plays the rest of the step at once, and the same rule reads what it played.
 */
export function stepAnnouncement(title: string, derived: DerivedState, lesson: Lesson): string {
  const played = appliedEvents(derived);
  const lastRow = played.findLastIndex((e) => e.type !== 'table');
  const parts = [title];
  if (lastRow !== -1) {
    const id = played[lastRow]!.id;
    const row = derived.log.findLast((r) => r.eventId === id);
    if (row !== undefined) parts.push(withSender(row, lesson, derived.unit));
  }
  for (const e of played.slice(lastRow + 1)) if (e.type === 'table') parts.push(e.summary);
  return parts.map((part, i) => (i < parts.length - 1 ? asSentence(part) : part)).join(' ');
}

/** A part with another after it ends as a sentence, so a screen reader pauses between the two. */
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
