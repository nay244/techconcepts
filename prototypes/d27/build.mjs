// Turns a page's source into one self-contained HTML file.
//
//   node prototypes/d27/build.mjs home          prototypes/d27/home.src.html         -> prototypes/d27-home.html
//   node prototypes/d27/build.mjs d28-lessons   prototypes/d28/lessons.src.html      -> prototypes/d28-lessons.html
//
// In a source file:
//   {{system}}                   fonts, src/art/lumen.css and system.css, as <style>
//   {{defs}}                     the gradients every figure points at; once, right after <body>
//   {{head:lessons}} {{foot}}    the shared header (the current page: home, lessons, glossary, about) and footer
//   {{boot}}                     the theme script, for <head>
//   {{logo}}                     the mark
//   {{art:cover:web}}            a figure from the site's own code: cover:<id>, page:<id>, spot:<id>; a second copy on
//                                a page needs a tag of its own: {{art:spot:nat:two}}; crop with {{art:spot:nat::x y w h}}
//   {{img:shots/lesson.webp}}    a file beside the source, as a data URI
//   {{anything}}                 a key returned by <page>.data.mjs, beside the source: export default async ({ load, scopeIds, themed }) => ({ ... })
//                                load('/src/lib/home.ts') runs the site's own modules, so words and counts come from content
//                                themed(css) makes a page's own dark rules work with no script too
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, extname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { gzipSync } from 'node:zlib';
import { createServer } from 'vite';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '../..');
const arg = process.argv[2] ?? 'home';
const [, unit, page] = /^(d\d+)-(.+)$/.exec(arg) ?? [null, 'd27', arg];
const dir = join(root, 'prototypes', unit);
const out = join(root, 'prototypes', `${unit}-${page}.html`);

const vite = await createServer({ configFile: false, root, server: { middlewareMode: true, hmr: false, ws: false, watch: null }, appType: 'custom', logLevel: 'error', optimizeDeps: { noDiscovery: true } });
const load = (path) => vite.ssrLoadModule(path);
const { scopeIds } = await load('/src/art/ids.ts');

const FACES = [['next', 'Atkinson Hyperlegible Next', [400, 500, 600]], ['mono', 'Atkinson Hyperlegible Mono', [400, 700]]];
const fonts = () => FACES.flatMap(([key, family, weights]) => weights.map((w) => {
  const file = join(root, `node_modules/@fontsource/atkinson-hyperlegible-${key}/files/atkinson-hyperlegible-${key}-latin-${w}-normal.woff2`);
  return `@font-face{font-family:'${family}';font-weight:${w};font-display:block;src:url(data:font/woff2;base64,${readFileSync(file).toString('base64')}) format('woff2')}`;
})).join('\n');

// Pages are themed by data-theme, which the boot script sets. With no script the system's setting decides, so every dark
// rule is written a second time for that. Keep dark rules flat: [data-theme='dark'] <rest> { ... }, outside any @media.
const themed = (css) => `${css}\n@media (prefers-color-scheme: dark) {\n${[...css.replace(/\/\*[^]*?\*\//g, '').matchAll(/([^{}]*\[data-theme='dark'\][^{}]*)\{([^{}]*)\}/g)].map(([, s, body]) => `${s.trim().replaceAll("[data-theme='dark']", ':root:not([data-theme])')} {${body}}`).join('\n')}\n}`;

const LINKS = [['lessons', 'd28-lessons.html', 'Lessons'], ['glossary', 'd29-glossary.html', 'Glossary'], ['about', 'd29-about.html', 'About']];
const links = (current) => LINKS.map(([id, href, word]) => `<a href="${href}"${id === current ? ' aria-current="page"' : ''}>${word}</a>`).join('');
const SUN = '<svg class="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.8v2M12 19.2v2M2.8 12h2M19.2 12h2M5.5 5.5l1.4 1.4M17.1 17.1l1.4 1.4M5.5 18.5l1.4-1.4M17.1 6.9l1.4-1.4"/></svg>';
const MOON = '<svg class="moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.2A8.2 8.2 0 0 1 9.8 4a8.2 8.2 0 1 0 10.2 10.2Z"/></svg>';
// A page opened with ?theme=light or ?theme=dark shows that theme, for looking at both.
const BOOT = `<script>(()=>{const d=document.documentElement;d.classList.add('js');let t=new URLSearchParams(location.search).get('theme');try{t??=localStorage.getItem('d27-theme')}catch{}d.dataset.theme=t??(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');addEventListener('DOMContentLoaded',()=>{const b=document.querySelector('.lamp');if(!b)return;const say=()=>b.setAttribute('aria-label',d.dataset.theme==='dark'?'Switch to the light theme':'Switch to the dark theme');say();b.onclick=()=>{d.dataset.theme=d.dataset.theme==='dark'?'light':'dark';try{localStorage.setItem('d27-theme',d.dataset.theme)}catch{}say()}})})()</script>`;

async function art(spec) {
  const [kind, id, tag, crop] = spec.split(':');
  const draw = { cover: async () => (await load('/src/art/figures/covers.ts')).cover(id), page: async () => (await load('/src/art/figures/pages.ts')).pageFigure(id), spot: async () => (await load('/src/art/figures/spots.ts')).spot(id) }[kind];
  let svg = scopeIds(await draw(), tag || id);
  if (crop) svg = svg.replace(/viewBox="[^"]*"/, `viewBox="${crop}"`);
  return svg;
}

const { lumenDefs } = await load('/src/art/defs.ts');
const { logoMark } = await load('/src/art/logo.ts');
const dataFile = join(dir, `${page}.data.mjs`);
const data = existsSync(dataFile) ? await (await import(pathToFileURL(dataFile))).default({ load, scopeIds, root, themed }) : {};
const MIME = { '.webp': 'image/webp', '.avif': 'image/avif', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml' };

const fill = {
  system: () => `<style>${fonts()}</style>\n<style>${readFileSync(join(root, 'src/art/lumen.css'), 'utf8')}\n${themed(readFileSync(join(here, 'system.css'), 'utf8'))}</style>`,
  defs: () => lumenDefs(),
  boot: () => BOOT,
  logo: () => logoMark(),
  head: (current) => `<a class="skip" href="#main">Skip to the page</a><header class="head"><a class="mark" href="d27-home.html" aria-label="TechConcepts home">${logoMark()}<span>TechConcepts</span></a><nav aria-label="Site">${links(current)}</nav><button class="lamp" type="button" aria-label="Switch theme">${SUN}${MOON}</button></header>`,
  foot: () => `<footer class="foot"><p>TechConcepts. Your progress is saved only in this browser.</p>${links()}</footer>`,
  art,
  img: (path) => `data:${MIME[extname(path)]};base64,${readFileSync(join(dir, path)).toString('base64')}`,
};

let html = readFileSync(join(dir, `${page}.src.html`), 'utf8');
for (const [whole, key, rest] of [...html.matchAll(/\{\{([\w-]+)(?::([^}]*))?\}\}/g)]) {
  const value = key in data ? data[key] : fill[key] ? await fill[key](rest) : undefined;
  if (value === undefined) throw new Error(`Nothing fills ${whole} in ${page}.src.html.`);
  html = html.replace(whole, () => value);
}
writeFileSync(out, html);
await vite.close();

const kb = (s) => `${Math.round(s.length / 1024)} KB`;
const bare = html.replace(/data:(font|image)\/[^)"']+/g, '');
console.log(`${out.slice(root.length + 1)}: ${kb(html)}; without fonts and images ${kb(bare)}, ${kb(gzipSync(bare))} gzipped`);
process.exit(0);
