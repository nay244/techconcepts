// @vitest-environment jsdom
import { act, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { hydrateRoot } from 'react-dom/client';
import { renderToString } from 'react-dom/server';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { buildEntries, neighbors, type AvailableSummary } from '../content/registry';
import type { Lesson, SceneEvent } from '../content/schema';
import { liftedFixture, makeLesson, makeUnit, makeUnitWithTwoTableChanges } from '../content/test-fixtures';
import { internetTrack, networkingTrack } from '../content/tracks';
import { HOLD_MS } from '../engine/playback';
import { PROGRESS_KEY } from '../progress/store';
import { seedProgress, type SeedLesson } from '../test/progress';
import LessonConsole from './LessonConsole';

// Every figure's driver gives every event the same second, so these tests time the console, not a figure. (A test
// may give table changes no time, as the real drivers do.)
const still = vi.hoisted(() => ({
  create: () => ({ show() {}, play: async () => {}, destroy() {} }),
  duration: vi.fn((_event: SceneEvent): number => 1000),
}));
vi.mock('../scenes/drivers', () => ({ DRIVERS: { dhcp: still, subnet: still, firewall: still, 'net-map': still } }));

/**
 * The fixture unit, filed as DHCP (lesson 9) and Firewalls (lesson 16) in the
 * networking track. Positions: 0 Overview, 1–5 the steps (Neighbor Hello,
 * Neighbor Reply, Table Lookup, Lost Message, Retransmission), 6 Learn, 7 Practice.
 */
const DHCP: Lesson = liftedFixture(makeLesson({ slug: 'dhcp', title: 'DHCP' }));
const FIREWALLS: Lesson = liftedFixture(makeLesson({ slug: 'firewalls', title: 'Firewalls' }));
/**
 * A lesson of three units, filed as HTTP, lesson 1 of How the Internet Works (no ready lesson has many units since the
 * split): Alpha 0–7, Beta 8–15, Gamma 16–23 (each Overview, 5 steps, Learn, Practice).
 */
const THREE: Lesson = liftedFixture(
  makeLesson({
    slug: 'what-is-http',
    title: 'HTTP',
    units: [
      makeUnit('alpha', { name: 'Alpha', group: 'core' }),
      makeUnit('beta', { name: 'Beta', group: 'app' }),
      makeUnit('gamma', { name: 'Gamma', group: 'security' }),
    ],
  }),
);
/** DHCP with two table changes in a row in Neighbor Reply and in Table Lookup (`makeUnitWithTwoTableChanges`). */
const TWO_TABLE_CHANGES: Lesson = liftedFixture(makeLesson({ slug: 'dhcp', title: 'DHCP', units: [makeUnitWithTwoTableChanges()] }));
const NETWORKING = buildEntries(networkingTrack, { dhcp: DHCP, firewalls: FIREWALLS }, () => 'networking');
const TOUR = buildEntries(internetTrack, { 'what-is-http': THREE }, () => 'how-the-internet-works');
const KEY = 'dhcp';
/** Every event's wait in these tests: the stand-in drivers' duration. */
const EVENT_MS = 1000;

/** The console as the lesson's own track's page renders it. */
function consoleFor(lesson: Lesson = DHCP, figureData?: unknown) {
  const track = lesson === THREE ? internetTrack : networkingTrack;
  const entries = lesson === THREE ? TOUR : NETWORKING;
  const entry = entries.find((e): e is AvailableSummary => e.available && e.slug === lesson.slug)!;
  return (
    <LessonConsole
      trackId={track.id}
      trackTitle={track.title}
      lesson={lesson}
      entry={entry}
      total={entries.length}
      next={neighbors(entries, lesson.slug).next}
      nextFigure={neighbors(entries, lesson.slug).next === null ? null : '<svg class="stub-figure" viewBox="0 0 4 3"></svg>'}
      entries={entries}
      figureData={figureData}
    />
  );
}

const renderConsole = (lesson: Lesson = DHCP) => render(consoleFor(lesson));

function stored(): { lessons: Record<string, { status: string; furthestPosition: number }>; lastLesson: string | null } {
  return JSON.parse(window.localStorage.getItem(PROGRESS_KEY) ?? 'null');
}

/** DHCP's saved progress, opened last. */
const save = (record: SeedLesson) => seedProgress({ [KEY]: record }, KEY);

/**
 * Lets the playback timers run for `ms`. Each wait is its own act(): React
 * schedules the next timer only once the render a timer caused has committed.
 */
async function wait(ms: number): Promise<void> {
  await act(async () => {
    vi.advanceTimersByTime(ms);
  });
}

/** The lesson's bar: a div, not a landmark (the site's header is the page's one banner). */
const topBar = () => document.querySelector<HTMLElement>('.console__top')!;
/** What the bar's timeline says the place is: "Overview", "Step 2 of 5", "Learn" or "Practice". */
const place = () => topBar().querySelector('.tl__count')!.textContent;
/** The timeline's stops: the buttons of the bar's "This lesson" navigation (the row under the scene is a second copy, shown by CSS in its own windows). */
const stop = (name: RegExp | string) => within(within(topBar()).getByRole('navigation', { name: 'This lesson' })).getByRole('button', { name });
const explanation = () => screen.getByRole('region', { name: 'Explanation' });
const heading = () => within(explanation()).getByRole('heading', { level: 2 });
const playButton = () => screen.getByRole('button', { name: /^(Play all|Pause)$/ });
/** The forward button: the orange one, "Next: <place>" or "Next lesson". */
const forwardButton = () => screen.getByRole('button', { name: /^Next(:| lesson)/ });
/** The log's rows, without its header row. A lone "nothing yet" row counts as none. */
function logRows(): HTMLElement[] {
  const table = within(screen.getByRole('region', { name: 'Event log' })).getByRole('table');
  return within(table)
    .getAllByRole('row')
    .slice(1)
    .filter((row) => row.querySelector('[data-idle]') === null);
}

let user: ReturnType<typeof userEvent.setup>;

beforeEach(() => {
  still.duration.mockReset().mockReturnValue(EVENT_MS);
  vi.useFakeTimers();
  // Testing Library drains pending timers after each user-event call only when it sees Jest's fake
  // timers; with Vitest's it would wait forever. This tells it how to advance Vitest's clock.
  vi.stubGlobal('jest', { advanceTimersByTime: (ms: number) => vi.advanceTimersByTime(ms) });
  user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
  window.localStorage.clear();
  window.history.replaceState({}, '', '/networking/dhcp');
  document.documentElement.dataset.theme = 'dark';
});

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
  window.history.replaceState({}, '', '/');
});

test('renders the Overview first, then follows ?step= after mount', async () => {
  window.history.replaceState({}, '', '/networking/dhcp?step=3');
  const errors = vi.spyOn(console, 'error');

  // The server's render, which a ?step= link cannot change: the Overview.
  const container = document.createElement('div');
  container.innerHTML = renderToString(consoleFor());
  document.body.append(container);
  expect(within(container).getByRole('heading', { level: 2, name: 'Neighbor table' })).toBeInTheDocument();
  expect(within(container).queryByRole('heading', { name: 'Table Lookup' })).toBeNull();

  // Hydrated, it matches that render, then moves to step 3.
  let root!: ReturnType<typeof hydrateRoot>;
  await act(async () => {
    root = hydrateRoot(container, consoleFor());
  });
  expect(within(container).getByRole('heading', { level: 2, name: 'Table Lookup' })).toBeInTheDocument();
  expect(errors).not.toHaveBeenCalled();

  act(() => root.unmount());
  container.remove();
});

test('the bar says Step 2 of 5 at the line’s end, never the step title there, and holds the track and the timeline', async () => {
  renderConsole();
  expect(place()).toBe('Overview');
  await user.keyboard('{ArrowRight}{ArrowRight}');
  expect(heading()).toHaveTextContent('Neighbor Reply');
  expect(place()).toBe('Step 2 of 5');
  expect(topBar().querySelector('.tl__count')!.textContent).not.toMatch(/Neighbor Reply/);
  // The bar: "Tracks /" and the track's name; the lesson's name, its number and the OSI layer are not its words any more.
  expect(within(topBar()).getByRole('link', { name: 'Networking Concepts' })).toHaveAttribute('href', '/tracks#networking');
  expect(within(topBar()).getByRole('link', { name: 'Tracks' })).toHaveAttribute('href', '/tracks');
  expect(topBar()).not.toHaveTextContent(/Lesson 9 of 20|OSI layer/);
  // The words carry the OSI badge; the track column's head carries the lesson's name and its place.
  expect(within(explanation()).getByText('OSI layer 2, Data link')).toBeInTheDocument();
  const head = document.querySelector<HTMLElement>('.track__head')!;
  expect(within(head).getByRole('heading', { level: 1, name: 'DHCP' })).toBeInTheDocument();
  expect(head).toHaveTextContent('Lesson 9 of 20');
});

test('a lesson of many units gives its OSI layer by number only, so its long title fits', () => {
  renderConsole(THREE);
  expect(within(explanation()).getByText('OSI layer 2')).toBeInTheDocument();
  expect(within(explanation()).queryByText(/Data link/)).toBeNull();
});

test('the empty log says the unit’s words at the Overview, and a quiet step says its own', async () => {
  const idle = () => within(screen.getByRole('region', { name: 'Event log' })).getByRole('cell').textContent;
  const unit = makeUnit();
  const withIdle = (log: Partial<typeof unit.scene.log>, firstIdle: string | undefined) =>
    liftedFixture(
      makeLesson({
        slug: 'dhcp',
        title: 'DHCP',
        units: [
          {
            ...unit,
            scene: { ...unit.scene, log: { ...unit.scene.log, ...log } },
            steps: [{ ...unit.steps[0]!, idle: firstIdle }, ...unit.steps.slice(1)],
          },
        ],
      }),
    );

  // Lesson 1's way: only the quiet first step has words, so the Overview keeps the console's own.
  const quiet = render(consoleFor(withIdle({}, 'Nothing on the network yet.')));
  expect(idle()).toBe('Nothing has happened yet. Press Play to start.');
  await user.click(forwardButton());
  expect(idle()).toBe('Nothing on the network yet.');
  quiet.unmount();

  // Subnetting's and Firewalls' way: the log has words of its own, from the Overview on.
  render(consoleFor(withIdle({ idle: 'Nothing has reached the firewall yet.' }, undefined)));
  expect(idle()).toBe('Nothing has reached the firewall yet.');
  await user.click(forwardButton());
  expect(idle()).toBe('Nothing has reached the firewall yet.');
});

test('ArrowRight walks Overview → steps → Learn → Practice and records progress; Practice finishes the lesson', async () => {
  renderConsole();
  expect(heading()).toHaveTextContent('Neighbor table');
  // Opening the lesson records it as the last one, without starting it.
  expect(stored().lastLesson).toBe(KEY);
  // The track it was opened in goes with it.
  expect(JSON.parse(window.localStorage.getItem(PROGRESS_KEY)!).lastTrack).toBe('networking');
  expect(stored().lessons[KEY]).toBeUndefined();

  const titles = ['Neighbor Hello', 'Neighbor Reply', 'Table Lookup', 'Lost Message', 'Retransmission'];
  for (const [i, title] of titles.entries()) {
    await user.keyboard('{ArrowRight}');
    expect(heading()).toHaveTextContent(title);
    expect(within(explanation()).getByText(`Watch · Step ${i + 1} of 5`)).toBeInTheDocument();
    expect(stored().lessons[KEY]).toMatchObject({ status: 'in-progress', furthestPosition: i + 1 });
  }

  await user.keyboard('{ArrowRight}');
  expect(heading()).toHaveTextContent('What happened and why');
  expect(place()).toBe('Learn');
  expect(stored().lessons[KEY]).toMatchObject({ status: 'in-progress', furthestPosition: 6 });

  await user.keyboard('{ArrowRight}');
  expect(heading()).toHaveTextContent('Two questions');
  expect(place()).toBe('Practice');
  expect(stored().lessons[KEY]).toMatchObject({ status: 'finished', furthestPosition: 7 });

  // ← goes back, and the lesson stays finished.
  await user.keyboard('{ArrowLeft}');
  expect(heading()).toHaveTextContent('What happened and why');
  expect(stored().lessons[KEY]).toMatchObject({ status: 'finished' });
});

test('Play all runs the steps: the log fills step by step and the button says Pause, then Play all', async () => {
  renderConsole();
  expect(playButton()).toHaveAccessibleName('Play all');
  expect(logRows()).toHaveLength(0);

  await user.click(playButton());
  expect(playButton()).toHaveAccessibleName('Pause');
  expect(heading()).toHaveTextContent('Neighbor Hello');

  // Step 1 plays m1, then holds before step 2.
  await wait(EVENT_MS);
  expect(logRows()).toHaveLength(1);
  await wait(HOLD_MS);
  expect(heading()).toHaveTextContent('Neighbor Reply');
  expect(playButton()).toHaveAccessibleName('Pause');
  // Step 2: m2, then a table change that adds no row, then the hold.
  await wait(EVENT_MS);
  expect(logRows()).toHaveLength(2);
  await wait(EVENT_MS);
  expect(logRows()).toHaveLength(2);
  await wait(HOLD_MS);
  // Step 3: a table match, then the note n1.
  expect(heading()).toHaveTextContent('Table Lookup');
  await wait(EVENT_MS);
  await wait(EVENT_MS);
  expect(logRows()).toHaveLength(3);
  // Step 4: m3, which is lost on the way.
  await wait(HOLD_MS);
  await wait(EVENT_MS);
  expect(logRows()).toHaveLength(4);
  // Step 5, the last: m4, and the run ends.
  await wait(HOLD_MS);
  await wait(EVENT_MS);
  expect(heading()).toHaveTextContent('Retransmission');
  expect(logRows()).toHaveLength(5);
  expect(playButton()).toHaveAccessibleName('Play all');
  expect(forwardButton()).toHaveAccessibleName('Next: Learn');
});

test('each event waits as long as the figure’s driver takes to play it', async () => {
  const data = { routes: {} };
  still.duration.mockReturnValue(2500);
  render(consoleFor(DHCP, data));
  await user.click(playButton());
  expect(still.duration).toHaveBeenLastCalledWith(DHCP.units[0]!.steps[0]!.events[0], data);
  await wait(2400);
  expect(logRows()).toHaveLength(0);
  await wait(100);
  expect(logRows()).toHaveLength(1);
});

test('on Learn the play button reads Play all and runs from step 1', async () => {
  window.history.replaceState({}, '', '/networking/dhcp?step=6');
  renderConsole();
  expect(heading()).toHaveTextContent('What happened and why');
  expect(playButton()).toHaveAccessibleName('Play all');
  // It runs the unit's steps from the first.
  await user.click(playButton());
  expect(heading()).toHaveTextContent('Neighbor Hello');
  expect(playButton()).toHaveAccessibleName('Pause');
});

test('the speed button cycles and names the next speed', async () => {
  renderConsole();
  const speed = () => screen.getByRole('button', { name: /^Speed / });
  expect(speed()).toHaveTextContent('1×');
  expect(speed()).toHaveAccessibleName('Speed 1×. Click for 1.5×');
  await user.click(speed());
  expect(speed()).toHaveTextContent('1.5×');
  expect(speed()).toHaveAccessibleName('Speed 1.5×. Click for 2×');
  await user.click(speed());
  expect(speed()).toHaveAccessibleName('Speed 2×. Click for 0.5×');
  await user.click(speed());
  expect(speed()).toHaveAccessibleName('Speed 0.5×. Click for 1×');
  await user.click(speed());
  expect(speed()).toHaveAccessibleName('Speed 1×. Click for 1.5×');
});

test('the end row names the next ready lesson, or says the last ready one for now', async () => {
  window.history.replaceState({}, '', '/networking/dhcp?step=7');
  const { unmount } = renderConsole();
  expect(within(explanation()).getByText('That’s the whole lesson.')).toBeInTheDocument();
  expect(within(explanation()).getByRole('link', { name: /^Up next Firewalls/ })).toHaveAttribute('href', '/networking/firewalls');
  unmount();

  window.history.replaceState({}, '', '/networking/firewalls?step=7');
  renderConsole(FIREWALLS);
  expect(within(explanation()).getByText(/last ready one/)).toHaveTextContent(
    'That’s the whole lesson, and the last ready one for now. Lessons 18 to 20 are coming soon.',
  );
  expect(within(explanation()).getByRole('link', { name: 'Back to the track' })).toHaveAttribute('href', '/tracks#networking');
});

test('a saved lesson offers Resume at its furthest step; a finished one says ✓ Done', async () => {
  save({ status: 'in-progress', furthestPosition: 2 });
  const { unmount } = renderConsole();
  await user.click(screen.getByRole('button', { name: 'Resume at step 2 of 5' }));
  expect(heading()).toHaveTextContent('Neighbor Reply');
  unmount();

  save({ status: 'finished', furthestPosition: 7 });
  renderConsole();
  expect(within(explanation()).getByText('✓ Done')).toBeInTheDocument();
  expect(screen.queryByRole('button', { name: /^Resume at/ })).toBeNull();
});

test('a ?step= link hides the resume button', () => {
  save({ status: 'in-progress', furthestPosition: 2 });
  window.history.replaceState({}, '', '/networking/dhcp?step=0');
  renderConsole();
  expect(heading()).toHaveTextContent('Neighbor table');
  expect(screen.queryByRole('button', { name: /^Resume at/ })).toBeNull();
});

test('a polite live region announces the step title and the latest message in plain words', async () => {
  renderConsole();
  const live = document.querySelector('[aria-live="polite"][data-announce]')!;
  expect(live).toHaveTextContent('Overview');
  await user.keyboard('{ArrowRight}');
  expect(live).toHaveTextContent(/^Neighbor Hello\.?$/);
  await wait(EVENT_MS);
  expect(live).toHaveTextContent('Neighbor Hello. The laptop says hello to the router.');
  // Step 2 starts without step 1's message.
  await user.keyboard('{ArrowRight}');
  expect(live).not.toHaveTextContent('The laptop says hello');
});

test("a change only the table shows is announced after the message before it, not instead of it, though it takes no time", async () => {
  // As in every real driver, a table change plays at once: it lands a moment after the message it follows.
  still.duration.mockImplementation((event) => (event.type === 'table' ? 0 : EVENT_MS));
  renderConsole();
  const live = document.querySelector('[aria-live="polite"][data-announce]')!;
  // Neighbor Reply: the router's answer, and then the row it adds, which only the table shows.
  await user.keyboard('{ArrowRight}{ArrowRight}');
  expect(live).toHaveTextContent(/^Neighbor Reply\.$/);
  await wait(EVENT_MS);
  await wait(0);
  expect(logRows()).toHaveLength(2);
  expect(live).toHaveTextContent(/^Neighbor Reply\. The router answers the laptop\. The router remembers the laptop\.$/);
  // Table Lookup: the table's match, at once, then a note, added after it.
  await user.keyboard('{ArrowRight}');
  await wait(0);
  expect(live).toHaveTextContent(/^Table Lookup\. The router finds the laptop in its table\.$/);
  await wait(EVENT_MS);
  expect(live).toHaveTextContent(/^Table Lookup\. The router finds the laptop in its table\. The router already knows the laptop\.$/);
});

test('two table changes in a row are both announced, in order', async () => {
  still.duration.mockImplementation((event) => (event.type === 'table' ? 0 : EVENT_MS));
  render(consoleFor(TWO_TABLE_CHANGES));
  const live = document.querySelector('[aria-live="polite"][data-announce]')!;
  // Neighbor Reply: the answer, then two changes; Table Lookup: two changes, then a note.
  await user.keyboard('{ArrowRight}{ArrowRight}');
  await wait(EVENT_MS);
  await wait(0);
  await wait(0);
  expect(live).toHaveTextContent(
    /^Neighbor Reply\. The router answers the laptop\. The router remembers the laptop\. The router checks the row it wrote\.$/,
  );
  await user.keyboard('{ArrowRight}');
  await wait(0);
  await wait(0);
  expect(live).toHaveTextContent(/^Table Lookup\. The router finds the laptop in its table\. The row is still there\.$/);
});

test('a jump announces no table change, as it announces no message: only where it lands', async () => {
  renderConsole();
  const live = document.querySelector('[aria-live="polite"][data-announce]')!;
  // Lost Message comes after both of the table's changes (Neighbor Reply's add and Table Lookup's match).
  await user.click(stop(/^Step 4, Lost Message/));
  expect(live).toHaveTextContent(/^Lost Message\.?$/);
  await user.click(stop(/^Step 2, Neighbor Reply/));
  expect(live).toHaveTextContent(/^Neighbor Reply\.?$/);
  await user.click(stop(/^Step 3, Table Lookup/));
  expect(live).toHaveTextContent(/^Table Lookup\.?$/);
  await user.click(stop('Learn'));
  expect(live).toHaveTextContent(/^Learn$/);
});

/**
 * What a screen reader is given by a region that is not atomic: the text of each element added to it, one entry for each
 * update of the page. A change to the words of an element already there would be heard again, so it fails the test.
 */
function hear(): () => string[] {
  const live = document.querySelector('[data-announce]')!;
  expect(live).toHaveAttribute('aria-live', 'polite');
  expect(live).toHaveAttribute('aria-atomic', 'false');
  expect(live).not.toHaveAttribute('role');
  const heard: string[] = [];
  const read = (records: MutationRecord[]) => {
    expect(records.filter((r) => r.type === 'characterData')).toEqual([]);
    const added = records.flatMap((r) => [...r.addedNodes]);
    // Words put straight into the region, or into an element already in it, would be a change, not a new sentence.
    expect(added.filter((n) => !(n instanceof HTMLElement) || n.parentElement !== live && n.isConnected)).toEqual([]);
    if (added.length > 0) heard.push(added.map((n) => n.textContent!.trim()).join(' | '));
  };
  const observer = new MutationObserver(read);
  observer.observe(live, { childList: true, characterData: true, subtree: true });
  return () => {
    read(observer.takeRecords());
    return heard.splice(0);
  };
}
const playAll = () => user.keyboard(' ');

test('each sentence of a step is added to the live region once, as it plays: the title, a message, then each table change', async () => {
  still.duration.mockImplementation((event) => (event.type === 'table' ? 0 : EVENT_MS));
  render(consoleFor(TWO_TABLE_CHANGES));
  const heard = hear();
  await user.keyboard('{ArrowRight}');
  expect(heard()).toEqual(['Neighbor Hello.']);
  await wait(EVENT_MS);
  expect(heard()).toEqual(['The laptop says hello to the router.']);
  // Next step: its title, and nothing of the step before.
  await user.keyboard('{ArrowRight}');
  expect(heard()).toEqual(['Neighbor Reply.']);
  await wait(EVENT_MS);
  await wait(0);
  await wait(0);
  expect(heard().join(' | ')).toBe('The router answers the laptop. | The router remembers the laptop. | The router checks the row it wrote.');
  // Table Lookup: two table changes and then a note, which is added without the changes before it.
  await user.keyboard('{ArrowRight}');
  await wait(0);
  await wait(0);
  expect(heard().join(' | ')).toBe('Table Lookup. | The router finds the laptop in its table. | The row is still there.');
  await wait(EVENT_MS);
  expect(heard()).toEqual(['The router already knows the laptop.']);
});

test('Pause in the middle of a step adds what was not yet said, once', async () => {
  still.duration.mockImplementation((event) => (event.type === 'table' ? EVENT_MS * 3 : EVENT_MS));
  render(consoleFor(TWO_TABLE_CHANGES));
  await user.keyboard('{ArrowRight}{ArrowRight}');
  const heard = hear();
  // Play all from step 1, on into step 2 until its message has played.
  await playAll();
  expect(heard()).toEqual(['Neighbor Hello.']);
  await wait(EVENT_MS);
  await wait(HOLD_MS);
  await wait(EVENT_MS);
  expect(heard().join(' | ')).toBe('The laptop says hello to the router. | Neighbor Reply. | The router answers the laptop.');
  await playAll();
  expect(heard()).toEqual(['The router remembers the laptop. | The router checks the row it wrote.']);
});

test('a replay of the step says it again, from its title; a second Play all does too', async () => {
  renderConsole();
  await user.keyboard('{ArrowRight}');
  await wait(EVENT_MS);
  const heard = hear();
  await user.click(screen.getByRole('button', { name: /replay/i }));
  expect(heard()).toEqual(['Neighbor Hello.']);
  await wait(EVENT_MS);
  expect(heard()).toEqual(['The laptop says hello to the router.']);
  await playAll();
  expect(heard()).toEqual(['Neighbor Hello.']);
  await wait(EVENT_MS);
  expect(heard()).toEqual(['The laptop says hello to the router.']);
});

test('going back and jumping say the title where they land, then the step as it plays', async () => {
  renderConsole();
  await user.keyboard('{ArrowRight}{ArrowRight}');
  await wait(EVENT_MS);
  await wait(EVENT_MS);
  const heard = hear();
  await user.keyboard('{ArrowLeft}');
  expect(heard()).toEqual(['Neighbor Hello.']);
  await wait(EVENT_MS);
  expect(heard()).toEqual(['The laptop says hello to the router.']);
  await user.click(stop(/^Step 4, Lost Message/));
  expect(heard()).toEqual(['Lost Message.']);
  // A jump to the step shown starts it again.
  await wait(EVENT_MS * 3);
  heard();
  await user.click(stop(/^Step 4, Lost Message/));
  expect(heard()).toEqual(['Lost Message.']);
});

test('changing to the Sequence view and back says nothing', async () => {
  renderConsole();
  await user.keyboard('{ArrowRight}');
  await wait(EVENT_MS);
  const heard = hear();
  await user.click(screen.getByRole('button', { name: 'Sequence' }));
  await user.click(screen.getByRole('button', { name: 'Network' }));
  expect(heard()).toEqual([]);
  await user.click(screen.getByRole('button', { name: 'Sequence' }));
  await user.click(document.querySelector<HTMLElement>('.cbtn--go')!);
  expect(heard()).toEqual(['Neighbor Reply.']);
  await wait(EVENT_MS);
  expect(heard()[0]).toBe('The router answers the laptop.');
});

test('where the reader asked for less motion, a step lands complete and all of it is said, once', async () => {
  vi.stubGlobal('matchMedia', (q: string) => ({ matches: q.includes('prefers-reduced-motion'), media: q, addEventListener() {}, removeEventListener() {} }));
  render(consoleFor(TWO_TABLE_CHANGES));
  const heard = hear();
  await user.keyboard('{ArrowRight}{ArrowRight}');
  expect(heard().at(-1)).toBe('Neighbor Reply. | The router answers the laptop. | The router remembers the laptop. | The router checks the row it wrote.');
  await user.click(stop(/^Step 2, Neighbor Reply/));
  expect(heard()).toEqual([]);
});

test('the bar has no theme button, mark or track progress: the site’s header has the first two (case 4)', () => {
  save({ status: 'finished', furthestPosition: 7 });
  renderConsole();
  expect(within(topBar()).queryByRole('button', { name: /theme/i })).toBeNull();
  expect(topBar().querySelector('.logo, .topbar__brand')).toBeNull();
  expect(within(topBar()).queryByText(/lessons done|complete/)).toBeNull();
  expect(within(topBar()).queryByText('Track progress')).toBeNull();
});

test('the bar’s first cell is "Tracks / <track>", the lesson’s name heads the track column (2.99), and there is one banner-free bar', () => {
  renderConsole();
  const trk = topBar().querySelector('.top__trk')!;
  expect(within(trk as HTMLElement).getByRole('link', { name: 'Tracks' })).toHaveAttribute('href', '/tracks');
  expect(within(trk as HTMLElement).getByRole('link', { name: 'Networking Concepts' })).toHaveAttribute('href', '/tracks#networking');
  expect(trk.textContent).toMatch(/^Tracks\s*\/\s*Networking Concepts$/);
  expect(screen.queryByRole('banner')).toBeNull();
  expect(within(topBar()).queryByText('See how technology works')).toBeNull();
});

test('the timeline moves the lesson, and the lessons button opens the track list in a dialog', async () => {
  renderConsole();
  await user.click(stop(/^Step 3, Table Lookup/));
  expect(heading()).toHaveTextContent('Table Lookup');
  expect(stop(/^Step 3, Table Lookup/)).toHaveAttribute('aria-current', 'step');

  await user.click(within(topBar()).getByRole('button', { name: '9 of 20: all 20 lessons, this is lesson 9' }));
  const dialog = screen.getByRole('dialog', { name: 'All 20 lessons' });
  expect(within(dialog).getByRole('link', { name: /Firewalls/ })).toHaveAttribute('href', '/networking/firewalls');
  expect(within(dialog).getByRole('link', { name: /DHCP/ })).toHaveAttribute('aria-current', 'page');
  expect(within(dialog).getAllByText('Not ready yet')).toHaveLength(18);
  await user.click(within(dialog).getByRole('button', { name: /Close/ }));
  expect(dialog).not.toHaveAttribute('open');
});

test('Space plays all and pauses, and is left alone on a button', async () => {
  renderConsole();
  await user.keyboard(' ');
  expect(playButton()).toHaveAccessibleName('Pause');
  await user.keyboard(' ');
  expect(playButton()).toHaveAccessibleName('Play all');
  expect(heading()).toHaveTextContent('Neighbor Hello');

  screen.getByRole('button', { name: /^Speed / }).focus();
  await user.keyboard('{ArrowRight}');
  expect(heading()).toHaveTextContent('Neighbor Hello');
});

test('after Resume or the end row’s next unit, focus lands on the explanation, not the page', async () => {
  save({ status: 'in-progress', furthestPosition: 2 });
  const { unmount } = renderConsole();
  await user.click(screen.getByRole('button', { name: 'Resume at step 2 of 5' }));
  expect(heading()).toHaveTextContent('Neighbor Reply');
  expect(explanation()).toHaveFocus();
  unmount();

  window.history.replaceState({}, '', '/how-the-internet-works/what-is-http?step=7');
  renderConsole(THREE);
  await user.click(within(explanation()).getByRole('button', { name: 'Go to Beta' }));
  expect(within(explanation()).getByText('Beta · Overview')).toBeInTheDocument();
  expect(explanation()).toHaveFocus();
});

test('the forward button keeps its focus as its words change, and Next lesson is disabled where no lesson follows', async () => {
  window.history.replaceState({}, '', '/networking/firewalls?step=6');
  renderConsole(FIREWALLS);
  const forward = forwardButton();
  expect(forward).toHaveAccessibleName('Next: Practice');
  await user.click(forward);
  expect(heading()).toHaveTextContent('Two questions');
  // The same element, now "Next lesson", disabled: the last ready lesson. It keeps the focus and does nothing.
  expect(forwardButton()).toBe(forward);
  expect(forward).toHaveAccessibleName('Next lesson');
  expect(forward).toHaveFocus();
  expect(forward).toHaveAttribute('aria-disabled', 'true');
  expect(forward).toHaveAttribute('title', 'No next lesson is ready yet.');
  await user.click(forward);
  await user.keyboard('{Enter}');
  await user.keyboard(' ');
  expect(heading()).toHaveTextContent('Two questions');
  expect(forward).toHaveFocus();
  expect(window.location.pathname).toBe('/networking/firewalls');

  // Space and the arrows are the console's, and a focused button keeps them for itself.
  const previous = screen.getByRole('button', { name: 'Previous step' });
  expect(previous).toHaveAttribute('aria-disabled', 'false');
  for (let i = 0; i < 7; i += 1) await user.click(previous);
  expect(heading()).toHaveTextContent('Neighbor table');
  expect(previous).toHaveFocus();
  expect(previous).toHaveAttribute('aria-disabled', 'true');
  await user.click(previous);
  expect(heading()).toHaveTextContent('Neighbor table');
  expect(previous).toHaveFocus();
});

test('a many-unit lesson’s unit list ticks only the units the learner has opened on this page', async () => {
  const { unmount } = renderConsole(THREE);
  const outline = document.querySelector<HTMLElement>('.track__units')!;
  const row = (name: string) => within(outline).getByRole('button', { name: new RegExp(`^${name} `) });

  // Straight from Alpha to Gamma: Alpha is ticked, Beta, passed over, is not.
  await user.click(row('Gamma'));
  expect(row('Gamma')).toHaveAttribute('aria-current', 'true');
  expect(row('Alpha')).toHaveAttribute('data-state', 'seen');
  expect(row('Beta')).not.toHaveAttribute('data-state');
  // Back to Beta: Gamma is ticked now too, and Beta is current.
  await user.click(row('Beta'));
  expect(row('Gamma')).toHaveAttribute('data-state', 'seen');
  expect(row('Alpha')).toHaveAttribute('data-state', 'seen');
  expect(row('Beta')).toHaveAttribute('aria-current', 'true');
  // Nothing of it is saved.
  expect(window.localStorage.getItem(PROGRESS_KEY)).not.toMatch(/seen|gamma/i);
  unmount();

  // A link into Gamma: Alpha was only the server's first render, so it is not ticked.
  window.history.replaceState({}, '', '/how-the-internet-works/what-is-http?step=16');
  renderConsole(THREE);
  expect(within(explanation()).getByText('Gamma · Overview')).toBeInTheDocument();
  await user.click(screen.getByRole('button', { name: /^Beta / }));
  expect(screen.getByRole('button', { name: /^Gamma / })).toHaveAttribute('data-state', 'seen');
  expect(screen.getByRole('button', { name: /^Alpha / })).not.toHaveAttribute('data-state');
});

test('Practice picks are still there after a visit elsewhere, are gone on reload, and are never saved', async () => {
  const setItem = vi.spyOn(Storage.prototype, 'setItem');
  window.history.replaceState({}, '', '/networking/dhcp?step=7');
  const { unmount } = renderConsole();
  const option = () => within(explanation()).getAllByRole('button', { name: /Every message it receives/ })[0]!;
  await user.click(option());
  expect(option()).toHaveAttribute('aria-pressed', 'true');
  expect(within(explanation()).getByText('Not quite.', { selector: 'b' })).toBeInTheDocument();

  await user.click(screen.getByRole('button', { name: 'Previous step' }));
  expect(heading()).toHaveTextContent('What happened and why');
  await user.click(forwardButton());
  expect(heading()).toHaveTextContent('Two questions');
  expect(option()).toHaveAttribute('aria-pressed', 'true');
  expect(within(explanation()).getByText('Not quite.', { selector: 'b' })).toBeInTheDocument();

  // Only progress is ever written, never a pick.
  for (const [key, value] of setItem.mock.calls) {
    expect(key).toBe(PROGRESS_KEY);
    expect(value).not.toMatch(/Every message|picked|answer/);
  }
  unmount();

  renderConsole();
  expect(heading()).toHaveTextContent('Two questions');
  expect(option()).toHaveAttribute('aria-pressed', 'false');
  expect(within(explanation()).queryByText('Not quite.')).toBeNull();
});

// ---------------------------------------------------------------- the phone's tabs

test('the console offers Explain and Log as a group of buttons, with Explain showing first, and the lesson\'s table as a third', () => {
  const { container } = renderConsole();
  const show = screen.getByRole('group', { name: 'Show' });
  const buttons = within(show).getAllByRole('button');
  expect(buttons.map((b) => b.textContent)).toEqual(['Explain', 'Log', 'Table']);
  expect(buttons.map((b) => b.getAttribute('aria-pressed'))).toEqual(['true', 'false', 'false']);
  // The console says which is showing, for the phone layout's CSS to act on.
  expect(container.querySelector('.console')).toHaveAttribute('data-tab', 'explain');
});

test('the fourth tab is named for the unit\'s panel, and a unit with the message strip has two tabs', () => {
  const withPanel = (panel: unknown): Lesson => {
    const lesson = structuredClone(DHCP);
    (lesson.units[0]!.scene as { panel: unknown }).panel = panel;
    return lesson;
  };
  const names = () => within(screen.getByRole('group', { name: 'Show' })).getAllByRole('button').map((b) => b.textContent);
  const { unmount } = render(consoleFor(withPanel({ type: 'labels' })));
  expect(names()).toEqual(['Explain', 'Log']);
  unmount();
  render(consoleFor(withPanel(null)));
  expect(names()).toEqual(['Explain', 'Log']);
});

test('the Table tab is marked when the step has changed the table and the reader has not looked, and the mark goes when they do', async () => {
  window.history.replaceState({}, '', '/networking/dhcp?step=2');
  const { container } = renderConsole();
  const consoleEl = container.querySelector('.console')!;
  const tab = () => within(screen.getByRole('group', { name: 'Show' })).getByRole('button', { name: /^Table/ });
  await wait(0);
  expect(tab()).toHaveAccessibleName('Table');
  expect(container.querySelector('.tab__mark')).toBeNull();

  // Step 2 plays the router's answer on arrival, then adds a row.
  await wait(EVENT_MS);
  await wait(EVENT_MS);
  expect(tab()).toHaveAccessibleName('Table, changed');
  expect(container.querySelector('.tab__mark')).not.toBeNull();

  await user.click(tab());
  expect(consoleEl).toHaveAttribute('data-tab', 'table');
  expect(container.querySelector('.tab__mark')).toBeNull();
  await user.click(within(screen.getByRole('group', { name: 'Show' })).getByRole('button', { name: 'Explain' }));
  expect(tab()).toHaveAccessibleName('Table');

  // Back and Next keep the tab the reader chose.
  await user.click(tab());
  await user.click(forwardButton());
  expect(consoleEl).toHaveAttribute('data-tab', 'table');
});

test.each([
  ['a match that lists the rows that match', { keys: ['10.0.0.1', '10.0.0.2'] }],
  ['a match that found nothing', { key: '' }],
])('the Table tab is marked by %s, as by any change of the table', async (_name, fields) => {
  window.history.replaceState({}, '', '/networking/dhcp?step=2');
  const lesson = structuredClone(DHCP);
  const step = lesson.units[0]!.steps[1]!;
  const panel = lesson.units[0]!.scene.panel;
  const table = panel?.type === 'table' ? panel.table.id : '';
  step.events = [step.events[0]!, { type: 'table', id: 'router-match', table, op: 'match', summary: 'A match.', ...fields }];
  const { container } = renderConsole(lesson);
  const tab = () => within(screen.getByRole('group', { name: 'Show' })).getByRole('button', { name: /^Table/ });
  await wait(0);
  expect(tab()).toHaveAccessibleName('Table');
  await wait(EVENT_MS);
  expect(tab()).toHaveAccessibleName('Table');
  await wait(EVENT_MS);
  expect(tab()).toHaveAccessibleName('Table, changed');
  await user.click(tab());
  expect(container.querySelector('.tab__mark')).toBeNull();
});

test('choosing a tab marks it and the console; pressing a stop goes there and keeps the tab (E25)', async () => {
  const { container } = renderConsole();
  const consoleEl = container.querySelector('.console')!;
  const tab = (name: string) => within(screen.getByRole('group', { name: 'Show' })).getByRole('button', { name });

  await user.click(tab('Log'));
  expect(consoleEl).toHaveAttribute('data-tab', 'log');
  expect(tab('Log')).toHaveAttribute('aria-pressed', 'true');
  expect(tab('Explain')).toHaveAttribute('aria-pressed', 'false');

  await user.click(stop(/^Step 2, /));
  // The place changed, and the tab the reader chose stays, as it does for the forward and back buttons.
  expect(consoleEl).toHaveAttribute('data-tab', 'log');
  expect(tab('Log')).toHaveAttribute('aria-pressed', 'true');
  await user.click(tab('Explain'));
  expect(screen.getByText(/^Watch · Step 2 of \d+$/)).toBeInTheDocument();
});

test('the console says when the learner is reading, so the phone can give the words more room', async () => {
  const { container } = renderConsole();
  const consoleEl = container.querySelector('.console')!;
  expect(consoleEl).not.toHaveAttribute('data-reading');
  await user.click(stop('Learn'));
  expect(consoleEl).toHaveAttribute('data-reading', '');
  await user.click(stop(/^Step 1, /));
  expect(consoleEl).not.toHaveAttribute('data-reading');
});

// ---------------------------------------------------------------- the log folds while reading (D1 §5, checks 13 to 15)

const root = () => document.querySelector('.console')!;
const foldButton = () => screen.getByRole('button', { name: /^(Show|Hide) log$/ });

test('Learn and Practice start with the log folded; the button opens and folds it, and keeps focus', async () => {
  window.history.replaceState({}, '', '/networking/dhcp?step=6');
  renderConsole();
  expect(root()).toHaveAttribute('data-reading');
  expect(root()).not.toHaveAttribute('data-log');
  expect(foldButton()).toHaveTextContent('Show log');
  expect(foldButton()).toHaveAttribute('aria-expanded', 'false');
  const scroller = document.querySelector('.log__scroll')!;
  expect(foldButton()).toHaveAttribute('aria-controls', scroller.id);

  await user.click(foldButton());
  expect(foldButton()).toHaveTextContent('Hide log');
  expect(foldButton()).toHaveAttribute('aria-expanded', 'true');
  expect(root()).toHaveAttribute('data-log', 'open');
  expect(foldButton()).toHaveFocus();

  await user.click(foldButton());
  expect(foldButton()).toHaveTextContent('Show log');
  expect(root()).not.toHaveAttribute('data-log');
});

test('the log stays as the reader left it across Learn, Practice and Watch', async () => {
  window.history.replaceState({}, '', '/networking/dhcp?step=6');
  renderConsole();
  await user.click(foldButton());
  const go = (name: string) => user.click(screen.getByRole('button', { name }));
  await go('Next: Practice');
  expect(heading()).toHaveTextContent(/question/i);
  expect(root()).toHaveAttribute('data-log', 'open');
  await go('Previous step');
  await go('Previous step');
  expect(root()).not.toHaveAttribute('data-reading');
  expect(root()).not.toHaveAttribute('data-log');
  await go('Next: Learn');
  expect(heading()).toHaveTextContent('What happened and why');
  expect(root()).toHaveAttribute('data-log', 'open');
});

test('at the Overview the log is not marked folded or open', () => {
  renderConsole();
  expect(root()).not.toHaveAttribute('data-reading');
  expect(root()).not.toHaveAttribute('data-log');
});

// ---------------------------------------------------------------- the timeline's two homes (D19, B23)

test('the timeline has two homes, the bar’s and the row under the scene, each a list of every place; the row has no no-script list, and the stacked page lists the places once more after the words (case 63, H3)', () => {
  const { container } = renderConsole();
  const homes = [...container.querySelectorAll('.timeline')].map((t) => t.getAttribute('data-home'));
  expect(homes).toEqual(['bar', 'row']);
  const lists = screen.getAllByRole('navigation', { name: 'This lesson' });
  expect(lists).toHaveLength(2);
  expect(within(lists[0]!).getAllByRole('button')).toHaveLength(within(lists[1]!).getAllByRole('button').length);
  // The row sits after the scene, before the tabs: the Tab order follows the screen on a phone.
  const scene = container.querySelector('.console__stage')!;
  const row = container.querySelector('.timeline--row')!;
  const tabs = container.querySelector('.console__tabs')!;
  expect(scene.compareDocumentPosition(row) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  expect(row.compareDocumentPosition(tabs) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  // The stops carry their place, so a window that turns can hand focus to the same stop of the other copy.
  expect(row.querySelector('.tl__stop')).toHaveAttribute('data-target', '0');
});

test('a stop of the row keeps the open tab and the place moves (E25)', async () => {
  const { container } = renderConsole();
  await user.click(within(screen.getByRole('group', { name: 'Show' })).getByRole('button', { name: 'Log' }));
  const row = container.querySelector<HTMLElement>('.timeline--row')!;
  await user.click(within(row).getByRole('button', { name: /^Step 2, / }));
  expect(container.querySelector('.console')).toHaveAttribute('data-tab', 'log');
  expect(container.querySelector('.timeline--row [aria-current="step"]')).toHaveAccessibleName(/^Step 2, /);
});
