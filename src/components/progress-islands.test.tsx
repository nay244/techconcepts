// @vitest-environment jsdom
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import { LEGACY_PROGRESS_KEY, PROGRESS_KEY } from '../progress/store';
import { seedProgress, seedV1Progress } from '../test/progress';
import { ResetProgress } from './ResetProgress';

const dhcp = { key: 'dhcp' };

beforeEach(() => window.localStorage.clear());
afterEach(() => vi.restoreAllMocks());

describe('ResetProgress', () => {
  // First in its block, so the run itself shows the rest do not depend on it. Once the shared storage has failed it
  // keeps saying so for as long as its module lives, so this test renders a ResetProgress of its own, from fresh
  // modules, and the afterEach restores localStorage for the tests that follow.
  test('offers nothing while storage is blocked, and its live region stays empty', async () => {
    vi.spyOn(window, 'localStorage', 'get').mockImplementation(() => {
      throw new DOMException('blocked', 'SecurityError');
    });
    vi.resetModules();
    const { ResetProgress: Blocked } = await import('./ResetProgress');
    render(<Blocked />);
    expect(screen.queryByRole('button')).toBeNull();
    expect(screen.getByRole('status')).toBeEmptyDOMElement();
  });

  test('asks first, then clears techconcepts:v2 and the old v1 record and announces it', async () => {
    seedProgress({ [dhcp.key]: { status: 'finished', furthestPosition: 3 } }, dhcp.key);
    seedV1Progress({ 'networking/subnetting': { status: 'finished', furthestPosition: 3 } });
    render(<ResetProgress />);
    await userEvent.click(screen.getByRole('button', { name: 'Reset progress' }));
    expect(screen.getByRole('group', { name: 'Reset all progress on this device?' })).toHaveFocus();
    expect(window.localStorage.getItem(PROGRESS_KEY)).not.toBeNull();
    await userEvent.click(screen.getByRole('button', { name: 'Reset' }));
    expect(window.localStorage.getItem(PROGRESS_KEY)).toBeNull();
    expect(window.localStorage.getItem(LEGACY_PROGRESS_KEY)).toBeNull();
    expect(screen.getByRole('status')).toHaveTextContent('Progress cleared');
    expect(screen.getByRole('button', { name: 'Reset progress' })).toHaveFocus();
  });

  test('Cancel keeps progress and returns focus to the button', async () => {
    seedProgress({ [dhcp.key]: { status: 'finished', furthestPosition: 3 } }, dhcp.key);
    render(<ResetProgress />);
    await userEvent.click(screen.getByRole('button', { name: 'Reset progress' }));
    await userEvent.click(screen.getByRole('button', { name: 'Cancel' }));
    expect(window.localStorage.getItem(PROGRESS_KEY)).not.toBeNull();
    expect(screen.getByRole('button', { name: 'Reset progress' })).toHaveFocus();
    expect(screen.getByRole('status')).toBeEmptyDOMElement();
  });

  test('its row has About’s look: a small button, then the question in words, with Reset as the primary button', async () => {
    seedProgress({ [dhcp.key]: { status: 'finished', furthestPosition: 3 } }, dhcp.key);
    const { container } = render(<ResetProgress />);
    expect(container.firstElementChild).toHaveClass('a-reset');
    expect(screen.getByRole('button', { name: 'Reset progress' })).toHaveClass('btn', 'btn--small');
    expect(screen.getByRole('button', { name: 'Reset progress' })).not.toHaveClass('btn--primary');

    await userEvent.click(screen.getByRole('button', { name: 'Reset progress' }));
    const group = screen.getByRole('group', { name: 'Reset all progress on this device?' });
    // The words are seen once and heard once: the group's name says them, so the line itself is hidden from AT.
    const question = within(group).getByText('Reset all progress on this device?');
    expect(question).toHaveClass('q');
    expect(question).toHaveAttribute('aria-hidden', 'true');
    const [reset, cancel] = within(group).getAllByRole('button');
    expect(reset).toHaveTextContent('Reset');
    expect(reset).toHaveClass('btn', 'btn--small', 'btn--primary');
    expect(cancel).toHaveTextContent('Cancel');
    expect(cancel).toHaveClass('btn', 'btn--small');
    expect(cancel).not.toHaveClass('btn--primary');
  });

  test('its live region is on the page from the start and stays while the question is open', async () => {
    seedProgress({ [dhcp.key]: { status: 'finished', furthestPosition: 3 } }, dhcp.key);
    render(<ResetProgress />);
    const status = screen.getByRole('status');
    await userEvent.click(screen.getByRole('button', { name: 'Reset progress' }));
    expect(screen.getByRole('status')).toBe(status);
    await userEvent.click(screen.getByRole('button', { name: 'Reset' }));
    expect(screen.getByRole('status')).toBe(status);
    expect(status).toHaveTextContent('Progress cleared');
  });
});
