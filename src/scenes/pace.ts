import type { SceneEvent } from '../content/schema';
import { isFigureBeat, wordsIn } from './beats';
import type { DriverModule, SceneDriver } from './driver';

/** How long a beat takes where a unit plays one at a time (src/scenes/beats.ts): what every figure's driver shares. */

/** What it takes to read a message's sentence: a moment to find it, and then so much a word. No message is quicker than this. */
const READING = { find: 450, perWord: 240 };
/** After the sentence of a note, or of a look in a table: a moment to see what it changed. */
export const LOOK_MS = 600;
/** A step takes this long at most: each beat gives up the same share of what it has over its reading time. */
const STEP_MS = 20_000;

const timeFor = (words: number): number => READING.find + READING.perWord * words;
export const readingTime = (e: SceneEvent): number => timeFor(wordsIn(e).split(/\s+/).length);

/** What `e` gets of `own`, its time before its step's pace: less than that in a step whose beats would take more than `STEP_MS` together. */
export function inStep(e: SceneEvent, beats: readonly SceneEvent[], own: (e: SceneEvent) => number, reading: (e: SceneEvent) => number = readingTime): number {
  const [all, least] = [own, reading].map((f) => beats.reduce((sum, m) => sum + f(m), 0)) as [number, number];
  const share = all <= STEP_MS ? 1 : Math.max(0, (STEP_MS - least) / (all - least));
  return reading(e) + (own(e) - reading(e)) * share;
}

/** A message stands at its sender this long before it sets off (half of it for a quick one), and what it did is left to be seen this long. */
const HOLD_MS = 1000;
const SEE_MS = 500;
/** Its ride is slower where its sentence is longer than it, up to this: the rest of the time it has arrived. */
const SLOWEST = 1.4;

/**
 * A driver of a figure that is not the network map, playing one beat at a time where its unit does. The driver's own play is the beat: a
 * message is held at its sender first (`PlayOptions.hold`), and what it leaves stands until its sentence has been read.
 */
export function inBeats(module: DriverModule): DriverModule {
  const hold = (e: SceneEvent): number => (e.type !== 'message' ? 0 : e.fast === true ? HOLD_MS / 2 : HOLD_MS);
  const beat = (event: SceneEvent, data: unknown, step: readonly SceneEvent[]): number => {
    const beats = step.filter(isFigureBeat);
    /** A sentence that says the one before it again, of the next layer or server, is read for what is new in it. */
    const reading = (e: SceneEvent): number => {
      const before = beats[beats.indexOf(e) - 1];
      const was = new Set(before === undefined ? [] : wordsIn(before).split(/\s+/));
      const words = wordsIn(e).split(/\s+/);
      return timeFor(words.reduce((sum, w) => sum + (was.has(w) ? 0.5 : 1), 0));
    };
    const own = (e: SceneEvent): number => {
      const plays = module.duration(e, data, step);
      return e.type === 'message' ? Math.max(hold(e) + plays + SEE_MS, reading(e)) : Math.max(plays, reading(e) + LOOK_MS);
    };
    return inStep(event, beats, own, reading);
  };
  return {
    duration: (event, data, beats) => (beats === undefined ? module.duration(event, data) : isFigureBeat(event) ? beat(event, data, beats) : 0),
    create(root, data): SceneDriver {
      const made = module.create(root, data);
      return {
        ...made,
        play(event, view, o) {
          if (view.beats === undefined || !isFigureBeat(event)) return made.play(event, view, o);
          const [plays, all] = [module.duration(event, data, view.beats), beat(event, data, view.beats)];
          if (event.type !== 'message') return made.play(event, view, { ...o, speed: o.speed * Math.max(1, plays / all) });
          const share = Math.min(SLOWEST, all / (hold(event) + plays + SEE_MS));
          return made.play(event, view, { ...o, speed: o.speed / share, hold: (hold(event) * share) / o.speed });
        },
      };
    },
  };
}
