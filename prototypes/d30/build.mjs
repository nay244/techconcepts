// node prototypes/d30/build.mjs   prototypes/d30/{http.src.html,http.css,http.js} -> prototypes/d30-http.html (one file, fonts inline)
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '../..');
const read = (p) => readFileSync(join(here, p), 'utf8');
const FACES = [['next', 'Atkinson Hyperlegible Next', [400, 500, 600, 700]], ['mono', 'Atkinson Hyperlegible Mono', [400, 700]]];
const fonts = FACES.flatMap(([key, family, weights]) => weights.map((w) => {
  const file = join(root, `node_modules/@fontsource/atkinson-hyperlegible-${key}/files/atkinson-hyperlegible-${key}-latin-${w}-normal.woff2`);
  return `@font-face{font-family:'${family}';font-weight:${w};font-display:block;src:url(data:font/woff2;base64,${readFileSync(file).toString('base64')}) format('woff2')}`;
})).join('\n');
const parts = { fonts, system: read('../d27/system.css'), css: read('http.css'), js: read('http.js') };
const html = read('http.src.html').replace(/\{\{(\w+)\}\}/g, (_, k) => parts[k]);
writeFileSync(join(root, 'prototypes/d30-http.html'), html);
const kb = (s) => `${(s.length / 1024).toFixed(1)} KB`;
const bare = html.replace(/data:font[^)]+/g, '');
console.log(`d30-http.html ${kb(html)}; without fonts ${kb(bare)}, ${kb(gzipSync(bare))} gzipped`);
