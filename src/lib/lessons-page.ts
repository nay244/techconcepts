// The Lessons page's list and words, worked out from the tracks when the page is built (prototypes/d28-lessons.md).
// Nothing here runs in the browser.
import { getEntries, getLesson, type AvailableSummary, type LessonSummary } from '../content/registry';
import type { Lesson, Track } from '../content/schema';
import { comingSoonTracks, plannedTracks, tracks } from '../content/tracks';
import { resumeLabel, slotsFor } from '../engine/timeline';
import { lessonCheckCounts } from './checked';
import type { StateLesson, StateTrack } from './lessons-state';

/** What the page says of a track, under its name. A new track needs its words here before the site builds. */
const TRACK_WORDS: Record<string, string> = {
  'how-the-internet-works': 'Start here if IT is new to you. It goes from opening a web page to email, remote login and encryption.',
  networking: 'Once you know the basics. How devices find each other, how packets cross networks, and what protects them.',
};

export interface ListPart {
  id: string;
  title: string;
  lessons: StateLesson[];
}

export interface ListTrack extends StateTrack {
  words: string;
  parts: ListPart[];
}

export interface LessonList {
  tracks: ListTrack[];
  /** The titles of the lessons the second and later tracks share with an earlier one. */
  shared: string[];
}

const AND = new Intl.ListFormat('en-GB', { type: 'conjunction' });
export const listed = (names: readonly string[]): string => AND.format(names);

/**
 * Every track's parts and lessons as the page lists them. A lesson planned without a file is left out, and so out of the
 * counts (H17); a part with none left is left out too.
 */
export function lessonList(
  trackList: readonly Track[] = tracks,
  entriesOf: (trackId: string) => LessonSummary[] = getEntries,
  lessonOf: (slug: string) => Lesson = (slug) => getLesson(slug)!,
): LessonList {
  const list = trackList.map((track): ListTrack => {
    const words = TRACK_WORDS[track.id];
    if (words === undefined) throw new Error(`The Lessons page has no words for the track "${track.id}" (src/lib/lessons-page.ts).`);
    const entries = entriesOf(track.id).filter((e): e is AvailableSummary => e.available);
    const parts = track.parts.map((part): ListPart => ({
      id: part.id,
      title: part.title,
      lessons: part.lessons.flatMap((planned) => {
        const e = entries.find((x) => x.slug === planned.slug);
        if (e === undefined) return [];
        const lesson = lessonOf(e.slug);
        const places = slotsFor(lesson).map((_, p) => resumeLabel(lesson, p));
        return [{ slug: e.slug, url: e.url, number: e.number, title: e.title, subtitle: e.subtitle, places }];
      }),
    })).filter((part) => part.lessons.length > 0);
    return { id: track.id, title: track.title, words, parts, lessons: parts.flatMap((p) => p.lessons) };
  });
  const shared = list.flatMap((track, i) => {
    const earlier = new Set(list.slice(0, i).flatMap((t) => t.lessons.map((l) => l.slug)));
    return track.lessons.filter((l) => earlier.has(l.slug)).map((l) => l.title);
  });
  return { tracks: list, shared };
}

/** The end of the page: what is being written and what is planned. */
export function comingWords(): { planned: string; blurb: string; later: string } {
  const next = plannedTracks[0]!;
  return { planned: next.title, blurb: next.blurb, later: listed(comingSoonTracks.map((t) => t.title)) };
}

/** The page says every lesson has been checked, so it does not build while one has not. */
export function assertAllChecked(counts = lessonCheckCounts()): void {
  if (counts.checked !== counts.total) {
    throw new Error(`The Lessons page says every lesson has been checked, and ${counts.total - counts.checked} have not.`);
  }
}
