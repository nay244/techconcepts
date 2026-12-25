// @vitest-environment jsdom
// About's Reset progress (prototypes/d29-pages.md §About; d29-cases.md A1 to A6, H11, H12). The reset erases what a
// reader has saved, so what it asks, keeps and removes is checked against storage itself.
import { act, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import { THEME_KEY } from '../lib/theme';
import { LEGACY_PROGRESS_KEY, PROGRESS_KEY } from '../progress/store';
import { seedProgress, seedV1Progress } from '../test/progress';
import { ResetProgress } from './ResetProgress';

const store = window.localStorage;
beforeEach(() => store.clear());
afterEach(() => vi.restoreAllMocks());

const started = () => seedProgress({ dhcp: { status: 'in-progress', furthestPosition: 3 } }, 'dhcp');
/** The island inside the section it lights, as About has it. */
const mount = () => render(<div className="kept"><ResetProgress /></div>);
const kept = (c: HTMLElement) => c.querySelector('.kept')!;
const button = (name: string) => screen.getByRole('button', { name });
const press = (name: string) => userEvent.click(button(name));
const group = () => screen.queryByRole('group', { name: 'Reset all progress on this device?' });
const saved = () => ({ v2: store.getItem(PROGRESS_KEY), v1: store.getItem(LEGACY_PROGRESS_KEY), theme: store.getItem(THEME_KEY), other: store.getItem('someone-else') });

const seedAll = () => {
  started();
  seedV1Progress({ 'networking/subnetting': { status: 'finished', furthestPosition: 3 } });
  store.setItem(THEME_KEY, 'dark');
  store.setItem('someone-else', 'x');
};

describe('asking', () => {
  test('the button only asks: the question takes focus, and everything is still saved (A1)', async () => {
    seedAll();
    const before = saved();
    mount();
    await press('Reset progress');
    expect(group()).toHaveFocus();
    expect(screen.queryByRole('button', { name: 'Reset progress' })).toBeNull();
    expect(within(group()!).getAllByRole('button').map((b) => b.textContent)).toEqual(['Reset', 'Cancel']);
    // The group's name says the question, so the line itself is hidden from a screen reader.
    expect(within(group()!).getByText('Reset all progress on this device?')).toHaveAttribute('aria-hidden', 'true');
    expect(saved()).toEqual(before);
  });

  test('Tab goes from the question to Reset, then to Cancel (A1)', async () => {
    started();
    mount();
    await press('Reset progress');
    expect(group()).toHaveFocus();
    await userEvent.tab();
    expect(button('Reset')).toHaveFocus();
    await userEvent.tab();
    expect(button('Cancel')).toHaveFocus();
  });

  test.each([
    ['Cancel', () => press('Cancel')],
    ['Escape on the question', () => userEvent.keyboard('{Escape}')],
    ['Escape with focus on Reset', async () => { await userEvent.tab(); expect(button('Reset')).toHaveFocus(); await userEvent.keyboard('{Escape}'); }],
  ])('%s keeps everything, says nothing and returns focus to the button (A1)', async (_, leave) => {
    seedAll();
    const before = saved();
    const { container } = mount();
    await press('Reset progress');
    await leave();
    expect(group()).toBeNull();
    expect(button('Reset progress')).toHaveFocus();
    expect(screen.getByRole('status')).toBeEmptyDOMElement();
    expect(saved()).toEqual(before);
    expect(kept(container)).toHaveClass('is-lit');
  });
});

describe('resetting', () => {
  test('Reset removes both progress records and nothing else, says so, and returns focus (A2)', async () => {
    seedAll();
    const { container } = mount();
    const status = screen.getByRole('status');
    await press('Reset progress');
    await press('Reset');
    expect(saved()).toEqual({ v2: null, v1: null, theme: 'dark', other: 'x' });
    expect(screen.getByRole('status')).toBe(status);
    expect(status).toHaveTextContent('Progress cleared');
    expect(button('Reset progress')).toHaveFocus();
    expect(kept(container)).not.toHaveClass('is-lit');
  });

  test('asking again takes the message away (A6)', async () => {
    started();
    mount();
    await press('Reset progress');
    await press('Reset');
    await press('Reset progress');
    expect(screen.getByRole('status')).toBeEmptyDOMElement();
    expect(group()).toHaveFocus();
  });
});

describe('the light on the laptop (H11)', () => {
  test('a lesson record lights it, from v2 or from the old record (A3)', () => {
    started();
    expect(kept(mount().container)).toHaveClass('is-lit');
    store.clear();
    seedV1Progress({ 'networking/subnetting': { status: 'finished', furthestPosition: 3 } });
    expect(kept(mount().container)).toHaveClass('is-lit');
  });

  test.each([
    ['nothing saved', () => undefined],
    ['only a theme', () => store.setItem(THEME_KEY, 'dark')],
    ['a lesson only opened at its Overview', () => seedProgress({}, 'dhcp')],
  ])('%s leaves it dark, and the button is still there (A3)', (_, seed) => {
    seed();
    const { container } = mount();
    expect(kept(container)).not.toHaveClass('is-lit');
    expect(kept(container)).not.toHaveClass('no-store');
    expect(button('Reset progress')).toBeInTheDocument();
  });

  test('a reset in another tab turns it off (A4)', () => {
    started();
    const { container } = mount();
    expect(kept(container)).toHaveClass('is-lit');
    act(() => {
      store.removeItem(PROGRESS_KEY);
      window.dispatchEvent(new StorageEvent('storage', { key: PROGRESS_KEY }));
    });
    expect(kept(container)).not.toHaveClass('is-lit');
  });

  // Last: once the shared storage has failed it says so for as long as its module lives.
  test('blocked storage: no button, dark, and the section is marked for its other sentence (A5, H12)', async () => {
    vi.spyOn(window, 'localStorage', 'get').mockImplementation(() => {
      throw new DOMException('blocked', 'SecurityError');
    });
    vi.resetModules();
    const { ResetProgress: Blocked } = await import('./ResetProgress');
    const { container } = render(<div className="kept"><Blocked /></div>);
    expect(screen.queryByRole('button')).toBeNull();
    expect(screen.getByRole('status')).toBeEmptyDOMElement();
    expect(kept(container)).toHaveClass('no-store');
    expect(kept(container)).not.toHaveClass('is-lit');
  });
});
