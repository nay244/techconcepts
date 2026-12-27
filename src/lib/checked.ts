// How many of the site's ready lessons have been through the independent fact-check. Home and About both say it.
import { checkedOn, getEntries } from '../content/registry';
import { tracks } from '../content/tracks';

/**
 * Every ready lesson counted once (two tracks may list one lesson), and how many have passed the fact-checker: those
 * with a check date (`checkedOn`). A lesson builds only with a passing report (src/content/factcheck/gate.ts).
 */
export function lessonCheckCounts(): { checked: number; total: number } {
  const slugs = [...new Set(tracks.flatMap((t) => getEntries(t.id)).flatMap((e) => (e.available ? [e.slug] : [])))];
  return { checked: slugs.filter((slug) => checkedOn(slug) !== null).length, total: slugs.length };
}
