// What the Lessons page says for this browser's progress: the opening, each lesson's mark, and each track's count
// (prototypes/d28-lessons.md "Sections and words"; rulings R1, R2 and H5, H6, H10, H12 in prototypes/d28-cases.md).
// Pure, and loaded by the page's script, so it reads no content itself: the lessons come in as data.
import { resumePosition, type ProgressData } from '../progress/store';

export interface StateLesson {
  slug: string;
  /** Its address in this track. */
  url: string;
  /** Its number in this track, from 1. */
  number: number;
  /** The technical name, such as "UDP". */
  title: string;
  /** Its purpose line. */
  subtitle: string;
  /** Each position of the lesson as the Lesson page words it mid-sentence: 'Overview', 'step 3 of 5', 'Learn'. */
  places: string[];
}

export interface StateTrack {
  id: string;
  title: string;
  /** The lessons the page lists for the track, in order. */
  lessons: StateLesson[];
}

/** One lesson's mark, the same in every track that lists it. `place` is where a started one stands. */
export type RowState = { status: 'new' | 'done' } | { status: 'started'; position: number; place: string };

export interface Opening {
  heading: string;
  line: string;
  key: string;
  href: string;
  /** The plain key: nothing left to start. */
  plain: boolean;
  /** The lesson the page points at before any scroll: a row, by its track and slug. */
  begin: { track: string; slug: string };
}

export interface LessonsState {
  opening: Opening;
  rows: Record<string, RowState>;
  /** Whether any lesson is finished: until one is, there are no bars. */
  anyDone: boolean;
  tracks: { id: string; done: number; total: number; count: string }[];
}

const NUMBER_WORDS = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
export const numberWord = (n: number): string => NUMBER_WORDS[n] ?? String(n);
export const capitalised = (text: string): string => text.charAt(0).toUpperCase() + text.slice(1);
export const lessonCount = (n: number): string => `${n} ${n === 1 ? 'lesson' : 'lessons'}`;

/** The full name under a drawing's name; nothing when it says no more than the name ("IP Address"). */
export const drawingName = (name: string, full: string): string => (full.toLowerCase().startsWith(name.toLowerCase()) && full.length < name.length + 3 ? '' : full);

/** A lesson's address: one part way through opens at its furthest step (H11). */
export const rowHref = (url: string, row: RowState): string => (row.status === 'started' ? `${url}?step=${row.position}` : url);

/** Each lesson once, with its last position: what `sanitizeProgress` needs. */
export function knownOf(tracks: StateTrack[]): Record<string, number> {
  return Object.fromEntries(tracks.flatMap((t) => t.lessons.map((l) => [l.slug, l.places.length - 1])));
}

/** `data` is what `sanitizeProgress` gave back for `knownOf(tracks)`. */
export function lessonsState(tracks: StateTrack[], data: ProgressData): LessonsState {
  const known = knownOf(tracks);
  const slugs = Object.keys(known);
  const recordOf = (slug: string) => (Object.hasOwn(data.lessons, slug) ? data.lessons[slug] : undefined);
  const isDone = (slug: string): boolean => recordOf(slug)?.status === 'finished';

  const rows = Object.fromEntries(
    slugs.map((slug): [string, RowState] => {
      if (isDone(slug)) return [slug, { status: 'done' }];
      const position = resumePosition(data, slug);
      if (position === null) return [slug, { status: 'new' }];
      const places = tracks.flatMap((t) => t.lessons).find((l) => l.slug === slug)!.places;
      return [slug, { status: 'started', position, place: places[position]! }];
    }),
  );

  const anyDone = slugs.some(isDone);
  const counts = tracks.map((t) => {
    const done = t.lessons.filter((l) => isDone(l.slug)).length;
    const total = t.lessons.length;
    const count = !anyDone ? lessonCount(total) : done === total ? `All ${total} done` : `${done} of ${total} done`;
    return { id: t.id, done, total, count };
  });

  return { opening: openingFor(tracks, data, rows), rows, anyDone, tracks: counts };
}

function openingFor(tracks: StateTrack[], data: ProgressData, rows: Record<string, RowState>): Opening {
  const listing = (slug: string): StateTrack[] => tracks.filter((t) => t.lessons.some((l) => l.slug === slug));
  const found = (track: StateTrack, slug: string): StateLesson => track.lessons.find((l) => l.slug === slug)!;
  const slugs = Object.keys(rows);
  const first = tracks[0]!.lessons[0]!;

  // The lesson left part way that was opened last, in either track.
  const started = slugs.filter((slug) => rows[slug]!.status === 'started');
  if (started.length > 0) {
    const slug = started.reduce((a, b) => (data.lessons[b]!.lastOpened > data.lessons[a]!.lastOpened ? b : a));
    const lists = listing(slug);
    const track = (data.lastLesson === slug ? lists.find((t) => t.id === data.lastTrack) : undefined) ?? lists[0]!;
    const lesson = found(track, slug);
    const row = rows[slug] as Extract<RowState, { status: 'started' }>;
    return {
      heading: `Carry on with ${lesson.title}.`,
      line: `You stopped at ${row.place}. It is lesson ${lesson.number} in ${track.title}.`,
      key: `Go to ${row.place.replace(/ of \d+$/, '')}`,
      href: rowHref(lesson.url, row),
      plain: false,
      begin: { track: track.id, slug },
    };
  }

  // Nothing part way: with a lesson finished, the next one, in the track last read while it has one left.
  if (slugs.some((slug) => rows[slug]!.status === 'done')) {
    const open = (t: StateTrack) => t.lessons.find((l) => rows[l.slug]!.status !== 'done');
    const track = [...tracks.filter((t) => t.id === data.lastTrack), ...tracks].find(open);
    if (track === undefined) {
      return {
        heading: `You have done all ${slugs.length}.`,
        line: 'They stay open, so you can go back to any step of any lesson.',
        key: 'Look up a word',
        href: '/glossary',
        plain: true,
        begin: { track: tracks[0]!.id, slug: first.slug },
      };
    }
    const lesson = open(track)!;
    return {
      heading: `Next is ${lesson.title}.`,
      line: `${lesson.subtitle}. It is lesson ${lesson.number} in ${track.title}.`,
      key: `Start lesson ${lesson.number}`,
      href: lesson.url,
      plain: false,
      begin: { track: track.id, slug: lesson.slug },
    };
  }

  return {
    heading: 'Start at lesson\u00a01, or anywhere.',
    line: `${lessonCount(slugs.length)} in ${numberWord(tracks.length)} ${tracks.length === 1 ? 'track' : 'tracks'}. If IT is new to you, take the first track from the top.`,
    key: `Start lesson ${first.number}`,
    href: first.url,
    plain: false,
    begin: { track: tracks[0]!.id, slug: first.slug },
  };
}
