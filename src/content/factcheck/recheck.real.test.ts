import { expect, test } from 'vitest';
import { getLesson } from '../registry';
import { DEFAULT_DEPS, runFactCheck } from './cli';
import { parseReport } from './report';
import { claimSheet, itemHashes, limitsHash } from './sheet';
import { withoutRecords } from './test-helpers';
import { SOURCES } from '../sources';

// G4 on real content: the OSI Model lesson and its report, read as the command reads them (the real figures, no mock).

const PATH = 'docs/fact-checks/osi-model.md';
const sheet = () => claimSheet(getLesson('osi-model')!, SOURCES);
/**
 * The report as one was written before reports kept an items record: its records taken out. OSI Model's own was the last
 * such report, until its words changed on 2026-12-26 (docs/voice.md) and it was checked again.
 */
const withoutItems = (): string => withoutRecords(DEFAULT_DEPS.readFile(PATH)!);
const readFile = (path: string) => (path === PATH ? withoutItems() : DEFAULT_DEPS.readFile(path));

test('real 1: the OSI Model report passes the gate untouched, with its items record and without, and its sheet hash is the one it was checked at', async () => {
  expect(await runFactCheck(['osi-model', '--check'])).toEqual({ code: 0, out: `Report OK: ${PATH}` });
  expect(sheet().hash).toBe('e99a0d52766a96cd6364543cae1f12403987f4d2b700fa3ac030e5a0dc57b768');
  expect(parseReport(withoutItems()).header!.items).toBeUndefined();
  expect(await runFactCheck(['osi-model', '--check'], { ...DEFAULT_DEPS, readFile })).toEqual({ code: 0, out: `Report OK: ${PATH}` });
});

test('real 2: --stamp on a copy of the OSI Model report writes items (126 keys) and limits and changes no other byte', async () => {
  const original = withoutItems();
  const written: Record<string, string> = {};
  const run = await runFactCheck(['osi-model', '--stamp'], { ...DEFAULT_DEPS, readFile, writeFile: (to, text) => void (written[to] = text) });
  expect(run).toEqual({ code: 0, out: `Stamped: the items record (126 items) and the limits hash are written to ${PATH}` });
  const stamped = written[PATH]!;
  const items = parseReport(stamped).header!.items!;
  expect(Object.keys(items)).toHaveLength(126);
  expect(items).toEqual(itemHashes(sheet()));
  expect(parseReport(stamped).header!.limits).toBe(limitsHash(sheet().overrides));
  expect(withoutRecords(stamped)).toBe(original);
  expect(parseReport(stamped).header).toEqual({ ...parseReport(original).header, items, limits: limitsHash(sheet().overrides) });
});

test('real 3: a stamped OSI Model report still passes the gate\'s own function, and an unchanged lesson has nothing to re-check', async () => {
  const written: Record<string, string> = {};
  await runFactCheck(['osi-model', '--stamp'], { ...DEFAULT_DEPS, readFile, writeFile: (to, text) => void (written[to] = text) });
  const deps = { ...DEFAULT_DEPS, readFile: (path: string) => (path === PATH ? written[PATH] : DEFAULT_DEPS.readFile(path)) };
  expect(await runFactCheck(['osi-model', '--check'], deps)).toEqual({ code: 0, out: `Report OK: ${PATH}` });
  const recheck = await runFactCheck(['osi-model', '--recheck'], deps);
  expect(recheck.code).toBe(1);
  expect(recheck.out).toContain('Nothing changed');
});
