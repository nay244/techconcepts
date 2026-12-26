// @vitest-environment jsdom
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import { buildEntries, trackTotals } from '../content/registry';
import type { AvailableSummary } from '../content/registry';
import type { Lesson } from '../content/schema';
import { liftedFixture, makeLesson } from '../content/test-fixtures';
import { networkingTrack } from '../content/tracks';
import { knownFrom } from '../lib/entries';
import { trackParts } from '../lib/track';
import { seedProgress } from '../test/progress';
import TrackRoute from './hub/TrackRoute';
import TrackSide from './hub/TrackSide';
import { ResetProgress } from './ResetProgress';

const lessons: Record<string, Lesson> = {
  dhcp: liftedFixture(makeLesson({ slug: 'dhcp', title: 'DHCP', certTags: ['network-plus', 'ccna'] })),
  firewalls: liftedFixture(makeLesson({ slug: 'firewalls', title: 'Firewalls', certTags: ['network-plus', 'security-plus'] })),
};
const entries = buildEntries(networkingTrack, lessons, () => 'networking');
const available = entries.filter((e): e is AvailableSummary => e.available);
const { planned, available: readyCount } = trackTotals(entries);
const known = knownFrom(entries);
const parts = trackParts(networkingTrack, entries, (e) => lessons[e.slug]!, () => ({ checked: null, sources: 2 }));
const dhcp = available.find((e) => e.slug === 'dhcp')!;

beforeEach(() => window.localStorage.clear());
afterEach(() => vi.restoreAllMocks());

// The track page's islands and About's ResetProgress share one progress store: a change made in one shows in the
// others at once.
describe('the track page', () => {
  const page = () => (
    <>
      <ResetProgress />
      <TrackSide entries={entries} known={known} />
      <TrackRoute parts={parts} entries={entries} known={known} />
    </>
  );
  const strip = (container: HTMLElement) => container.querySelector('.strip__w')!.textContent;
  const dhcpStop = () => screen.getByRole('link', { name: 'DHCP' }).closest('li')!;

  test('ResetProgress clears the side card and the route at once', async () => {
    seedProgress({ [dhcp.key]: { status: 'finished', furthestPosition: dhcp.maxPosition } }, dhcp.key);
    const { container } = render(page());
    expect(strip(container)).toBe(`1 of ${planned} lessons done · ${readyCount} ready`);
    expect(within(dhcpStop()).getByText('✓ Done')).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Reset progress' }));
    await userEvent.click(screen.getByRole('button', { name: 'Reset' }));
    expect(strip(container)).toBe(`0 of ${planned} lessons done · ${readyCount} ready`);
    expect(screen.queryByText('✓ Done')).toBeNull();
    expect(within(dhcpStop()).getByText('Not started')).toBeInTheDocument();
    expect(container.querySelector('.upnext .upnext__k')).toHaveTextContent(/^First lesson$/);
  });
});
