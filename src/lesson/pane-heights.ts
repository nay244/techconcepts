import type { TableDef, Unit } from '../content/schema';
import { applyTableEvent, highlightFor, initialTables, markFor, type TableState } from '../engine/tables';

/** What the lesson's table holds at each place of the unit: in the Overview, and then at every moment of each step. */
export function tableMoments(unit: Unit): string[][] {
  const { panel } = unit.scene;
  if (panel?.type !== 'table') return [];
  const def = panel.table;
  const state = initialTables([def])[def.id]!;
  const moments = [[rowsOf(def, state)]];
  for (const step of unit.steps) {
    // What a look in the table found is marked until its step ends.
    for (const mark of ['matches', 'noMatch'] as const) delete state[mark];
    state.highlight = null;
    const held = new Set([rowsOf(def, state)]);
    for (const e of step.events) {
      if (e.type !== 'table') continue;
      applyTableEvent(state, def, e);
      state.highlight = highlightFor(def, e);
      markFor(state, e);
      held.add(rowsOf(def, state));
    }
    moments.push([...held]);
  }
  return moments;
}

const text = (s: string): string => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
/** The rows as `TablePanel` draws them, without the words for a screen reader, which take no room. */
export function rowsOf(def: TableDef, { rows, missed, matches = [], noMatch, highlight }: TableState): string {
  const tag = (word: string) => ` <span class="tpanel__miss">${text(word)}</span>`;
  const none = noMatch === undefined ? '' : `<tr class="tpanel__nomatch"><td colspan="${def.columns.length}">${tag('no match').trim()}${text(noMatch)}</td></tr>`;
  if (rows.length === 0) return `<tr><td class="tpanel__empty" colspan="${def.columns.length}">${text(def.empty)}</td></tr>${none}`;
  const cell = (row: TableState['rows'][number], { key, label, prose }: TableDef['columns'][number], i: number) =>
    `<td${prose === true ? ' class="tpanel__prose"' : ''} data-label="${text(label)}">${text(row[key] ?? '')}${i === 0 && missed.includes(row[def.keyColumn]!) ? tag(def.markLabel ?? 'miss') : ''}${i === 0 && matches.includes(row[def.keyColumn]!) && highlight?.key !== row[def.keyColumn] ? tag('match') : ''}</td>`;
  return rows.map((row) => `<tr>${def.columns.map((column, i) => cell(row, column, i)).join('')}</tr>`).join('') + none;
}

/**
 * The lowest the pane is at each place, in px. The lesson's table stands under the pane in some layouts and takes its height from it,
 * by rules of its own: rows that wrap, a most it grows to, a page that grows with it. So the browser is asked: a copy of the table
 * stands in its place for a moment, with what it holds at each place, and is gone before anything is painted.
 */
export function paneHeights(pane: HTMLElement, moments: readonly (readonly string[])[]): number[] {
  const section = pane.closest('section');
  const table = section?.querySelector<HTMLElement>('.tpanel') ?? null;
  // The table is elsewhere: in the guide, in a tab of its own, or there is none.
  if (section === null || table === null || section.getBoundingClientRect().bottom - pane.getBoundingClientRect().bottom < 2) return [pane.clientHeight];
  const copy = table.cloneNode(true) as HTMLElement;
  const body = copy.querySelector('tbody')!;
  const { width, height } = table.getBoundingClientRect();
  const root = document.documentElement;
  const [was, wasRoot] = [table.getAttribute('style'), root.style.minHeight];
  // The page keeps its height, and the table its size, so neither scrolls. The table stays on the page, for the keyboard may be on it.
  root.style.minHeight = `${root.scrollHeight}px`;
  Object.assign(table.style, { position: 'absolute', boxSizing: 'border-box', width: `${width}px`, height: `${height}px`, maxHeight: 'none' });
  table.after(copy);
  const heights = new Map<string, number>();
  const heightOf = (rows: string): number => {
    if (!heights.has(rows)) {
      body.innerHTML = rows;
      heights.set(rows, pane.clientHeight);
    }
    return heights.get(rows)!;
  };
  const lowest = moments.map((held) => Math.min(...held.map(heightOf)));
  copy.remove();
  if (was === null) table.removeAttribute('style');
  else table.setAttribute('style', was);
  root.style.minHeight = wasRoot;
  return lowest;
}
