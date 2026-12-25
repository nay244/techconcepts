// node prototypes/d29/check.mjs [glossary|about|404]   captures and checks, all pages in parallel
import { chromium } from '@playwright/test';
import { existsSync, readFileSync, mkdirSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import { join, resolve } from 'node:path';
const root = resolve(import.meta.dirname, '../..'), out = process.env.SHOTS ?? '/tmp/d29'; mkdirSync(out, { recursive: true });
const only = process.argv[2];
const url = (p) => `file://${root}/prototypes/d29-${p}.html`;
const b = await chromium.launch();
const bad = []; const heights = [];
const type = (t) => async (p) => { await p.fill('#q', t); await p.waitForTimeout(500); };
const STATES = {
  glossary: [['open', ''], ['full', '', null, true], ['term', '#mac-address'], ['alias', '#time-to-live'], ['find', '', type('address')], ['alsoname', '', type('time to')], ['defs', '', type('browser')], ['none', '', type('blockchain')], ['two', '#plain-text']],
  about: [['full', '', null, true], ['open', ''], ['ask', '', async (p) => { await p.click('#reset'); await p.waitForTimeout(300); }], ['done', '', async (p) => { await p.click('#reset'); await p.click('#yes'); await p.waitForTimeout(300); }]],
  404: [['open', ''], ['long', '?path=/how-the-internet-works/what-is-the-domain-name-system-and-why'], ['same', '', async (p) => { await p.press('#path', 'Enter'); await p.waitForTimeout(500); }]],
};
const VIEWS = [['d', 1440, 900], ['m', 375, 812]];
// Text contrast against the pixels really behind it: hide the text, photograph, compare the worst pixel under each line.
const jobs = [];
let free = 10; const queue = []; // ten pages at a time: more starve each other
const page = async (o, f) => { if (free) free--; else await new Promise((go) => queue.push(go)); const c = await b.newContext(o); const p = await c.newPage(); p.on('pageerror', (e) => bad.push(`${o.name ?? ''} ${e.message}`)); try { await f(p); } catch (e) { bad.push(`${o.label}: ${e.message.split('\n')[0]}`); } await c.close(); const next = queue.shift(); if (next) next(); else free++; };
for (const [name, states] of Object.entries(STATES)) {
  if ((only && only !== name) || !existsSync(join(root, `prototypes/d29-${name}.html`))) continue;
  const html = readFileSync(join(root, `prototypes/d29-${name}.html`), 'utf8');
  const gz = gzipSync(html.replace(/data:(font|image)\/[^)"']+/g, '')).length; if (gz > 250e3) bad.push(`${name} ${gz} bytes`);
  for (const [v, width, height] of VIEWS) for (const theme of ['dark', 'light']) for (const [s, tail, act, full] of states) jobs.push(page({ label: `${name}-${v}-${s}`, viewport: { width, height }, deviceScaleFactor: v === 'm' ? 2 : 1, hasTouch: v === 'm' }, async (p) => {
    const [search, hash] = [tail.startsWith('?') ? `&${tail.slice(1)}` : '', tail.startsWith('#') ? tail : ''];
    await p.goto(`${url(name)}?theme=${theme}${search}${hash}`); await p.waitForTimeout(700);
    if (act) await act(p);
    await p.screenshot({ path: `${out}/${name}-${v}-${theme}-${s}.png`, fullPage: !!full });
    if (full) heights.push(`${name} ${v} ${await p.evaluate(() => document.documentElement.scrollHeight)}`);
    if (v === 'm') bad.push(...(await p.evaluate(() => [...document.querySelectorAll('main a, main button, main input, main summary, header a, header button, footer a')].filter((e) => e.checkVisibility()).map((e) => [e, e.getBoundingClientRect()]).filter(([e, r]) => r.width > 1 && (r.height < 43.5 || r.width < 43.5) && getComputedStyle(e).display !== 'inline').map(([e, r]) => `small target ${e.textContent.trim().slice(0, 30) || e.id} ${Math.round(r.width)}x${Math.round(r.height)}`))).map((x) => `${name} ${s}: ${x}`));
    // contrast
    const texts = await p.evaluate(() => { const o = []; const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); while (w.nextNode()) { const n = w.currentNode, e = n.parentElement; if (!n.data.trim() || e.closest('svg,script,style,.sr,.skip,.see') || !e.checkVisibility({ opacityProperty: true })) continue; const r = document.createRange(); r.selectNodeContents(n); for (const q of r.getClientRects()) if (q.width > 4 && q.height > 8 && q.top > 0 && q.bottom < innerHeight && q.left >= 0 && q.right <= innerWidth) { const hit = document.elementFromPoint(q.x + q.width / 2, q.y + q.height / 2); if (hit && (e.contains(hit) || hit.contains(e))) { const c = getComputedStyle(e); o.push([n.data.trim().slice(0, 28), c.color, q.x, q.y, q.width, q.height, parseFloat(c.fontSize)]); } } } return o; });
    if (full) return;
    await p.addStyleTag({ content: '*{color:transparent!important;-webkit-text-fill-color:transparent!important;text-decoration-color:transparent!important;caret-color:transparent!important;transition:none!important}::highlight(found){color:transparent}' });
    const shot = (await p.screenshot({ scale: 'css' })).toString('base64');
    bad.push(...(await p.evaluate(async ([shot, texts]) => { const i = new Image(); i.src = `data:image/png;base64,${shot}`; await i.decode(); const c = new OffscreenCanvas(i.width, i.height).getContext('2d', { willReadFrequently: true }); c.drawImage(i, 0, 0); const lin = (v) => ((v /= 255) <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4), L = (r, g, b) => .2126 * lin(r) + .7152 * lin(g) + .0722 * lin(b);
      const t = new OffscreenCanvas(1, 1).getContext('2d', { willReadFrequently: true }); const out = new Set();
      for (const [s, col, x, y, w, h, size] of texts) { t.fillStyle = col; t.fillRect(0, 0, 1, 1); const f = L(...t.getImageData(0, 0, 1, 1).data); const d = c.getImageData(x, y + h * .2, Math.max(1, w), Math.max(1, h * .55)).data; const all = []; for (let k = 0; k < d.length; k += 16) { const g = L(d[k], d[k + 1], d[k + 2]); all.push((Math.max(f, g) + .05) / (Math.min(f, g) + .05)); } all.sort((a, b) => a - b); const worst = all[Math.floor(all.length * .03)]; if (worst < (size >= 24 ? 3 : 4.5)) out.add(`contrast ${worst.toFixed(2)} "${s}"`); } return [...out]; }, [shot, texts])).map((x) => `${name} ${v} ${theme} ${s}: ${x}`));
  }));
  jobs.push(page({ label: `${name} widths`, viewport: { width: 1440, height: 900 } }, async (p) => { await p.goto(url(name)); for (const w of [320, 360, 375, 414, 600, 768, 999, 1000, 1100, 1280, 1440]) { await p.setViewportSize({ width: w, height: 800 }); await p.waitForTimeout(60); const over = await p.evaluate(() => { const d = document.documentElement; scrollTo(500, scrollY); const x = scrollX; const outs = [...document.querySelectorAll('main *')].filter((e) => e.checkVisibility() && !e.closest('svg,.pool,.sr') && e.childElementCount === 0 && e.textContent.trim()).filter((e) => { const r = e.getBoundingClientRect(); return r.width > 1 && (r.right > innerWidth + 1 || r.left < -1); }).map((e) => e.textContent.trim().slice(0, 24)); return [d.scrollWidth > innerWidth || x > 0, outs]; }); if (over[0] || over[1].length) bad.push(`${name} ${w}: sideways ${over}`); } for (const w of [320, 1024]) { await p.setViewportSize({ width: w, height: 800 }); await p.waitForTimeout(200); await p.screenshot({ path: `${out}/${name}-w${w}.png` }); } }));
  for (const [v, width, height] of VIEWS) jobs.push(page({ label: `${name} nojs`, viewport: { width, height }, javaScriptEnabled: false, colorScheme: v === 'd' ? 'light' : 'dark' }, async (p) => { await p.goto(url(name)); await p.screenshot({ path: `${out}/${name}-${v}-nojs.png`, fullPage: name !== 'glossary' }); }));
}
if (!only || only === 'glossary') {
  // Every definition, name, other name, source and track, word for word, against the built page.
  jobs.push(page({ label: 'words', javaScriptEnabled: false }, async (p) => {
    const flat = (s) => s.replace(/\s+/g, ' ').trim();
    await p.goto(`file://${root}/dist/glossary/index.html`);
    const was = await p.$$eval('.gl-entry:not(.gl-entry--see)', (all) => all.map((e) => ({ id: e.id, name: e.querySelector('.gl-name').textContent, also: [...e.querySelectorAll('.gl-also b')].map((b) => b.textContent), defs: [...e.querySelectorAll('dd')].map((d) => [d.querySelector('.gl-sense')?.textContent ?? '', d.querySelector('.gl-def').textContent, [...d.querySelectorAll('.gl-src')].map((s) => `${s.textContent}|${s.href}|${s.getAttribute('aria-label')}`).join(), d.querySelector('.gl-tracks')?.textContent.split(', ').join(' and ') ?? '']) })));
    const see = await p.$$eval('.gl-entry--see', (all) => all.map((e) => `${e.id} ${e.querySelector('.gl-name').textContent} ${e.querySelector('a').getAttribute('href')}`));
    await p.goto(url('glossary'));
    const now = await p.$$eval('h3.w', (all) => all.map((w) => { const e = w.nextElementSibling; return { id: w.id, name: w.textContent, also: [...e.querySelectorAll('.def__also b')].map((b) => b.textContent), defs: [...e.querySelectorAll('.def__one')].map((d) => [d.querySelector('.def__sense')?.textContent ?? '', d.querySelector('.def__text').textContent, [...d.querySelectorAll('.src p a')].map((s) => `${s.textContent}|${s.href}|${s.getAttribute('aria-label')}`).join(), (d.querySelector('.def__in')?.textContent ?? '').replace('Described in ', '')]) }; }));
    const seeNow = await p.$$eval('.w--see', (all) => all.map((e) => `${e.id} ${e.querySelector('a').firstChild.data} ${e.querySelector('a').getAttribute('href')}`));
    const norm = (x) => flat(JSON.stringify(x));
    was.forEach((e, i) => { if (norm(e) !== norm(now[i])) bad.push(`words differ: ${e.id}\n  ${norm(e)}\n  ${norm(now[i])}`); });
    if (was.length !== now.length || see.join() !== seeNow.join()) bad.push('the list differs');
    console.log(`words: ${now.length} terms and ${seeNow.length} other names compared with dist/glossary`);
  }));
}
const is = (what, ok) => { if (!ok) bad.push(`behaviour: ${what}`); };
const at = (p) => p.evaluate(() => [document.activeElement.id || document.activeElement.className || document.activeElement.textContent, location.hash, document.querySelector('.def:not([hidden]) .def__name')?.textContent]);
if (!only || only === 'glossary') for (const [v, width, height] of VIEWS) jobs.push(page({ label: 'keys', viewport: { width, height } }, async (p) => {
  await p.goto(url('glossary')); await p.focus('#q'); await p.keyboard.type('arp'); let s = await at(p); is(`${v} arp opens ARP as you type`, s[2] === 'ARP');
  await p.keyboard.press('Enter'); s = await at(p); is(`${v} Enter goes to the definition`, s[0].includes('def__name') && s[1] === '#arp');
  await p.keyboard.press('Escape'); is(`${v} Escape goes back to the word`, (await p.evaluate(() => document.activeElement.closest('.w')?.dataset.id)) === 'arp');
  await p.focus('#q'); await p.keyboard.press('Escape'); is(`${v} Escape clears`, (await p.inputValue('#q')) === '' && await p.isVisible('#idx'));
  await p.fill('#q', 'transmission control'); s = await at(p); is(`${v} another name finds TCP`, s[2] === 'TCP');
  await p.fill('#q', 'mac'); await p.keyboard.press('ArrowDown'); is(`${v} Down goes to the first result`, await p.evaluate(() => !!document.activeElement.closest('.hits .w')));
  await p.click('#clear'); await p.click('#udp a'); await p.click('#tcp a'); await p.goBack(); s = await at(p); is(`${v} Back returns to the last word`, s[2] === 'UDP' && s[1] === '#udp');
  const top = (id) => p.evaluate((i) => document.querySelector(`#${i} a`).getBoundingClientRect().top, id); await p.click('#encryption a'); await p.locator('#forwarding a').scrollIntoViewIfNeeded(); const y0 = await top('forwarding'); await p.evaluate(() => document.querySelector('#forwarding a').click()); is(`${v} a chosen word keeps its place`, Math.abs(await top('forwarding') - y0) < 2);
  await p.click('#tld a'); s = await at(p); is(`${v} a grey name opens its term`, s[2] === 'Top-level domain');
  await p.goto('about:blank'); for (const [h, n] of [['#deny-by-default', 'Default deny'], ['#url', 'URL']]) { await p.goto(url('glossary') + h); await p.waitForTimeout(250); s = await at(p); const y = await p.evaluate(() => document.querySelector('.is-on').getBoundingClientRect().top); is(`${v} ${h} opens ${n} in view (${s[2]}, ${y})`, s[2] === n && y > 0 && y < height); await p.goto('about:blank'); }
  await p.goto(url('glossary') + '#letter-s'); await p.waitForTimeout(200); is(`${v} a letter lands`, await p.evaluate(() => { const r = document.querySelector('#letter-s').getBoundingClientRect(); return r.top > 60 && r.top < innerHeight; }));
}));
if (!only || only === 'about') jobs.push(page({ label: 'reset', viewport: { width: 1440, height: 900 } }, async (p) => {
  await p.goto(url('about')); await p.focus('#reset'); await p.keyboard.press('Enter'); is('focus goes to the question', (await at(p))[0] === 'ask');
  await p.keyboard.press('Escape'); is('Escape cancels', (await at(p))[0] === 'reset' && (await p.textContent('#did')) === '');
  await p.keyboard.press('Enter'); await p.keyboard.press('Tab'); await p.keyboard.press('Enter'); is('Reset clears', (await at(p))[0] === 'reset' && (await p.textContent('#did')) === 'Progress cleared');
  for (const id of ['what', 'how', 'lessons', 'facts', 'privacy', 'progress', 'credits']) { await p.evaluate((i) => { location.hash = i; }, id); await p.waitForTimeout(60); is(`#${id}`, await p.evaluate((i) => { const e = document.getElementById(i), y = e.getBoundingClientRect().top; return y > -5 && y < innerHeight * .8; }, id)); }
  await p.reload(); await p.evaluate(() => document.querySelector('.art .fig').scrollIntoView({ block: 'center' })); for (const i of [1, 2, 3, 4]) { await p.waitForTimeout(900); await p.screenshot({ path: `${out}/about-run-${i}.png` }); }
}));
if (!only || only === '404') jobs.push(page({ label: '404', viewport: { width: 1440, height: 900 } }, async (p) => {
  await p.goto(url('404')); is('one screen', await p.evaluate(() => document.documentElement.scrollHeight <= innerHeight));
  await p.fill('#path', '//evil.example/x'); await p.keyboard.press('Enter'); await p.waitForTimeout(300); is('an address stays on this site', p.url().startsWith('file:') && (await p.inputValue('#path')) === '/evil.example/x');
  await p.fill('#path', 'glossary'); await p.keyboard.press('Enter'); await p.waitForTimeout(300); is('a fixed address opens', p.url().includes('d29-glossary'));
}));
await Promise.all(jobs); await b.close();
console.log([...new Set(heights)].join('\n')); console.log(bad.length ? [...new Set(bad)].join('\n') : 'all checks pass');
