import type { AvailableSummary } from '../content/registry';

/** Where a lesson stands for this visitor. */
export type LessonStatus = 'not-started' | 'in-progress' | 'done' | 'not-ready';

/** The words shown for each status. */
export const STATUS_WORDS: Record<LessonStatus, string> = {
  'not-started': 'Not started',
  'in-progress': 'In progress',
  done: '✓ Done',
  'not-ready': 'Not ready yet',
};

/** The line under an up-next title, such as `Lesson 09 · Getting an address automatically`. */
export function lessonLine(entry: AvailableSummary): string {
  return `Lesson ${String(entry.number).padStart(2, '0')} · ${entry.subtitle}`;
}

/** How the up-next lesson is framed: the first visit, the next step, or everything ready finished. */
export type UpNextKind = 'start' | 'next' | 'done-so-far';

/** The small heading above the up-next lesson. "Start here" is the first track's tab on Home and Tracks, so a first lesson says "First lesson". */
export const UP_NEXT_KICKER: Record<UpNextKind, string> = {
  start: 'First lesson',
  next: 'Up next',
  'done-so-far': '✓ Done so far',
};
