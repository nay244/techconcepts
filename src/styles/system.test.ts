// The new look's stylesheet and the header and footer that stand on both stylesheets (job 31, B45;
// prototypes/d27-cases.md S2, S5, S6 and S7). Read as source: the built CSS is minified.
// @ts-expect-error - no @types/node in this project; vitest runs under node
import { readdirSync, readFileSync } from 'node:fs';
import { expect, test } from 'vitest';

const read = (path: string): string => readFileSync(path, 'utf8') as string;
const bare = (css: string): string => css.replace(/\/\*[\s\S]*?\*\//g, '');
const system = bare(read('src/styles/system.css'));
const styleOf = (file: string): string => bare(read(file).split('<style is:global>')[1]!.split('</style>')[0]!);
const header = styleOf('src/components/SiteHeader.astro');
const footer = styleOf('src/components/SiteFooter.astro');

interface Rule {
  media: string;
  selector: string;
  body: string;
}

/** Every style rule, with the media query around it ('' for none). */
function rules(css: string, media = ''): Rule[] {
  const out: Rule[] = [];
  let i = 0;
  while (i < css.length) {
    const open = css.indexOf('{', i);
    if (open < 0) break;
    const prelude = css.slice(i, open).replace(/@import[^;]*;/g, '').trim();
    let depth = 1;
    let end = open + 1;
    for (; depth > 0 && end < css.length; end++) depth += css[end] === '{' ? 1 : css[end] === '}' ? -1 : 0;
    const body = css.slice(open + 1, end - 1);
    if (prelude.startsWith('@media')) out.push(...rules(body, prelude.replace(/^@media\s*/, '')));
    else out.push({ media, selector: prelude.replace(/\s+/g, ' '), body });
    i = end;
  }
  return out;
}
const declarations = (body: string): string => body.split(';').map((d) => d.trim()).filter(Boolean).sort().join(';');
const parts = (selector: string): string[] => selector.split(',').map((s) => s.trim());
const DARK = "[data-theme='dark']";

/** The dark rules that have no copy for a reader in the dark with no script. */
function withoutTwin(css: string): string[] {
  const all = rules(css);
  const twins = all.filter((r) => r.media === '(prefers-color-scheme: dark)');
  return all
    .filter((r) => r.media === '' && r.selector.includes(DARK))
    .filter((r) => {
      const wanted = parts(r.selector).map((s) => s.replace(DARK, ':root:not([data-theme])'));
      return !twins.some((t) => declarations(t.body) === declarations(r.body) && wanted.every((w) => parts(t.selector).includes(w)));
    })
    .map((r) => r.selector);
}

test.each([
  ['system.css', system],
  ['SiteHeader.astro', header],
  ['SiteFooter.astro', footer],
])('S6: every dark rule of %s has its twin for no script, with the same declarations', (_name, css) => {
  expect(withoutTwin(css)).toEqual([]);
});

test('S6: a twin taken out, or one declaration changed in it, is found by name', () => {
  expect(rules(system).filter((r) => r.selector.includes(DARK)).length).toBeGreaterThan(10);
  expect(rules(header).filter((r) => r.selector.includes(DARK)).length).toBeGreaterThan(1);
  const gone = system.replace(/ {2}:root:not\(\[data-theme\]\) \.cable \.c2 \{[^}]*\}\n/, '');
  expect(withoutTwin(gone)).toEqual(["[data-theme='dark'] .cable .c2"]);
  const off = system.replace(/(:root:not\(\[data-theme\]\) \[data-light='teal'\] \{ --light: )#1aa6b6/, '$1#000000');
  expect(withoutTwin(off)).toEqual(["[data-theme='dark'] [data-light='teal']"]);
});

test('S6: the figures’ four values are the approved ones in both themes, with and without a script', () => {
  const rule = rules(system).find((r) => r.body.includes('--lit-a'))!;
  expect(rule.media).toBe('');
  // The second selector outweighs lumen.css's `:root:not([data-theme])` dark values.
  expect(parts(rule.selector)).toEqual([':root', ':root:not([data-theme])', "[data-theme='light']"]);
  expect(declarations(rule.body)).toBe('--halo-op: .3;--halo: #45617a;--lit-a: #ffc07f;--lit-b: #f2701f');
  expect(rules(system).filter((r) => r.body.includes('--lit-a'))).toHaveLength(1);
});

test('S2 and S7: system.css imports lumen.css first, then the five faces it uses and nothing else', () => {
  expect([...system.matchAll(/@import\s+'([^']+)'/g)].map((m) => m[1])).toEqual([
    '../art/lumen.css',
    '@fontsource/atkinson-hyperlegible-next/400.css',
    '@fontsource/atkinson-hyperlegible-next/500.css',
    '@fontsource/atkinson-hyperlegible-next/600.css',
    '@fontsource/atkinson-hyperlegible-mono/400.css',
    '@fontsource/atkinson-hyperlegible-mono/700.css',
  ]);
});

test('S7: under reduced motion transitions last exactly 0s and nothing animates', () => {
  const rule = rules(system).filter((r) => r.media === '(prefers-reduced-motion: reduce)');
  expect(rule).toHaveLength(1);
  expect(declarations(rule[0]!.body)).toBe('animation: none !important;transition-duration: 0s !important');
});

test('S2: the header and footer set no token on the root, so they give a page of either stylesheet nothing', () => {
  const custom = [...rules(header), ...rules(footer)].filter((r) => /(^|;)\s*--[\w-]+\s*:/.test(r.body));
  expect(custom.length).toBeGreaterThan(2);
  for (const r of custom) for (const s of parts(r.selector)) expect(s, r.selector).toMatch(/\.(site-head|site-foot|skip-link)\b/);
  // And every one of their rules is about the header, the footer or the skip link.
  for (const r of [...rules(header), ...rules(footer)]) for (const s of parts(r.selector)) expect(s).toMatch(/\.(site-head|site-foot|skip-link)\b/);
});

test('S2: the layout, the header and the footer import no stylesheet, so no page is given one it did not ask for', () => {
  for (const file of ['src/layouts/BaseLayout.astro', 'src/components/SiteHeader.astro', 'src/components/SiteFooter.astro']) {
    expect(read(file), file).not.toMatch(/import\s+'[^']+\.css'/);
  }
});

test('S2: every page imports one of the two stylesheets itself, and asks for the Patch tokens only with global.css', () => {
  const pages = (readdirSync('src/pages', { recursive: true }) as string[]).filter((f) => f.endsWith('.astro'));
  expect(pages.length).toBeGreaterThanOrEqual(7);
  for (const file of pages) {
    const source = read(`src/pages/${file}`);
    const patch = /import '[./]+\/styles\/global\.css';/.test(source);
    const press = /import '[./]+\/styles\/system\.css';/.test(source);
    expect(patch !== press, `${file}: one stylesheet`).toBe(true);
    expect(/<BaseLayout tokens\b/.test(source), `${file}: tokens`).toBe(patch);
    // global.css does not bring the figures' stylesheet; system.css imports it.
    expect(/import '[./]+\/art\/lumen\.css';/.test(source), `${file}: lumen.css`).toBe(patch);
  }
});
