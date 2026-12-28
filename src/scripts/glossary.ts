// The Glossary page's script (prototypes/d29-pages.md and the rulings of prototypes/d29-cases.md): choosing a word,
// finding one, the addresses, and the wire. It reads the words off the page it was served; without it the page is a
// dictionary.
import { even, matches, queryOf, typedPattern, type Word } from '../lib/glossary-find';

interface Entry extends Word {
  id: string;
  /** The term's own word in the list. */
  word: HTMLElement;
  /** Its definition: after its word, or wherever it is being read. */
  def: HTMLElement;
}

const one = <T extends Element = HTMLElement>(selector: string, from: ParentNode = document): T => from.querySelector<T & Element>(selector) as T;
const all = <T extends Element = HTMLElement>(selector: string, from: ParentNode = document): T[] => [...from.querySelectorAll<T & Element>(selector)];

const WIDE = matchMedia('(min-width: 1000px)');
/** Open on a wide screen before you choose: near the top, so its wire shows, and it has another name. */
const FIRST = 'arp';

const page = one('.gl');
const q = one<HTMLInputElement>('#q');
const form = one<HTMLFormElement>('#find');
const hits = one('#hits');
const idx = one('#idx');
const az = one('.az');
const pane = one('#pane');
const wire = one<SVGSVGElement>('#wire');
const line = one<SVGPathElement>('path', wire);
const dot = one<SVGCircleElement>('circle', wire);
const say = one('#say');
const clear = one<HTMLButtonElement>('#clear');

// ---------- The words, read off the page ----------
const words = new Map<string, Entry>();
/** Each other name's id, and the term it leads to. */
const goesTo = new Map<string, string>();
for (const word of all('.w', idx)) {
  const link = one<HTMLAnchorElement>('a', word);
  if (word.matches('.w--see')) {
    goesTo.set(word.id, link.hash.slice(1));
    continue;
  }
  const def = word.nextElementSibling as HTMLElement;
  words.set(word.id, {
    id: word.id,
    word,
    def,
    name: link.textContent!,
    also: all('.def__also b', def).map((b) => b.textContent!),
    text: even(all('.def__text', def).map((p) => p.textContent).join(' ')),
  });
  one('.def__name', def).tabIndex = -1;
  def.hidden = true;
}

// ---------- Open one ----------
/** The open term, and the word on the page wired to it (its own, a grey name of it, or a result). */
let on: Entry | null = null;
let mark: HTMLElement | null = null;
/** What the query looks like in running text, when only definitions use it. */
let pattern: RegExp | null = null;

const linkOf = (word: HTMLElement): HTMLAnchorElement => one<HTMLAnchorElement>('a', word);

function unmark(): void {
  for (const w of all('.w.is-on')) {
    w.classList.remove('is-on');
    linkOf(w).removeAttribute('aria-expanded');
    linkOf(w).removeAttribute('aria-current');
  }
}

/** Underlines the typed words in the open definition. */
function paint(): void {
  if (!('highlights' in CSS)) return;
  CSS.highlights.delete('found');
  if (!pattern || !on) return;
  const found: Range[] = [];
  for (const p of all('.def__text', on.def)) {
    const text = p.firstChild as Text;
    for (const m of text.data.matchAll(pattern)) {
      const range = new Range();
      range.setStart(text, m.index);
      range.setEnd(text, m.index + m[0].length);
      found.push(range);
    }
  }
  if (found.length) CSS.highlights.set('found', new Highlight(...found));
}

function close(): void {
  if (!on) return;
  unmark();
  on.def.hidden = true;
  on.word.after(on.def);
  on = mark = null;
  paint();
  pane.classList.add('is-empty');
  draw();
}

function open(id: string, { from, focus = false, fresh = true }: { from?: HTMLElement | null; focus?: boolean; fresh?: boolean } = {}): void {
  const entry = words.get(id)!;
  if (on && on !== entry) close();
  unmark();
  on = entry;
  mark = from ?? entry.word;
  mark.classList.add('is-on');
  entry.def.hidden = false;
  if (WIDE.matches) {
    linkOf(mark).setAttribute('aria-current', 'true');
    pane.append(entry.def);
    pane.classList.remove('is-empty');
  } else {
    linkOf(mark).setAttribute('aria-expanded', 'true');
    mark.after(entry.def);
    // The line from the word down to its definition.
    const a = linkOf(mark).getBoundingClientRect();
    const d = entry.def.getBoundingClientRect();
    entry.def.style.setProperty('--from', `${Math.min(a.left + Math.min(a.width / 2, 40), innerWidth - 40) - d.left}px`);
  }
  paint();
  fit();
  draw(fresh);
  if (focus) one('.def__name', entry.def).focus({ preventScroll: WIDE.matches });
}

/** A name is the size the stylesheet gives it, unless its longest word would not fit the column. */
function fit(): void {
  if (!on) return;
  const name = one('.def__name', on.def);
  name.style.fontSize = '';
  name.style.overflowWrap = 'normal'; // so that a word too long shows as an overflow
  // Down to the stylesheet's smallest size; past that the word breaks, as it must with very large text.
  const floor = parseFloat(getComputedStyle(document.documentElement).fontSize) * (WIDE.matches ? 2.5 : 2.2);
  let size = parseFloat(getComputedStyle(name).fontSize);
  while (name.scrollWidth > name.clientWidth && size > floor) {
    size = Math.max(floor, Math.min(size - 0.5, (size * (name.clientWidth - 1)) / name.scrollWidth));
    name.style.fontSize = `${size}px`;
  }
  // A word that fits stays unbreakable, so that a fraction of a pixel does not break it.
  if (name.scrollWidth > name.clientWidth) name.style.overflowWrap = '';
}

// ---------- A word keeps its place on the screen ----------
const list = (): HTMLElement => (hits.hidden ? idx : hits);

/** Gives back any room held for a word to stay where it was. */
function release(): void {
  for (const el of [idx, hits]) el.style.minHeight = el.style.paddingTop = '';
}

/** Scrolls so that `el` is `top` down the window again, holding room in the list when the page has none to scroll. */
function keep(el: Element, top: number): void {
  const off = (): number => el.getBoundingClientRect().top - top;
  scrollBy({ top: off(), behavior: 'instant' });
  const short = off();
  if (short > 1) {
    // The page got too short to stay scrolled where it was.
    list().style.minHeight = `${list().offsetHeight + short}px`;
    scrollBy({ top: off(), behavior: 'instant' });
  } else if (short < -1) {
    // There is no more page above to scroll up into.
    list().style.paddingTop = `${-short}px`;
  }
}

// ---------- The wire: from the word along its line, across the gap, to the definition ----------
function draw(fresh = false): void {
  wire.style.display = 'none';
  if (!WIDE.matches || !on || !mark) return;
  const name = one('.def__name', on.def);
  const o = page.getBoundingClientRect();
  const a = linkOf(mark).getBoundingClientRect();
  const n = name.getBoundingClientRect();
  const left = one('.gl__left').getBoundingClientRect();
  const x1 = a.right;
  const y1 = a.bottom - 1.5;
  const x2 = n.left - 16;
  const y2 = n.top + parseFloat(getComputedStyle(name).fontSize) * 0.5;
  // Gone while its word is off screen, or under the field.
  if (y1 < form.getBoundingClientRect().bottom - 8 || y1 > innerHeight + 40) return;
  // Gone, too, while the definition has scrolled its name out of its own box: the wire would run up past it.
  if (y2 < on.def.getBoundingClientRect().top) return;
  wire.style.display = '';
  const gutter = left.right + 6;
  const bend = (x2 - gutter) * 0.62;
  line.setAttribute('d', `M${x1 - o.left} ${y1 - o.top}H${Math.max(gutter, x1) - o.left}C${gutter + bend - o.left} ${y1 - o.top} ${x2 - bend - o.left} ${y2 - o.top} ${x2 - o.left} ${y2 - o.top}`);
  line.setAttribute('pathLength', '1');
  dot.setAttribute('cx', String(x2 - o.left));
  dot.setAttribute('cy', String(y2 - o.top));
  if (!fresh) return;
  line.style.strokeDasharray = '1';
  for (const el of [wire, on.def]) {
    el.classList.remove('is-new');
    el.getBoundingClientRect(); // so that the animation starts again
    el.classList.add('is-new');
  }
}
addEventListener('scroll', () => draw(), { passive: true, capture: true });
/** The column or the font changed. */
const reset = (): void => {
  fit();
  draw();
};
addEventListener('resize', reset);
void document.fonts.ready.then(reset);
document.fonts.addEventListener('loadingdone', reset);

// ---------- Addresses ----------
const bare = (): void => {
  if (location.hash) history.replaceState(null, '', location.pathname + location.search);
};
const push = (id: string): void => {
  if (location.hash !== `#${id}`) history.pushState(null, '', `#${id}`);
};

// ---------- Finding ----------
const make = <K extends keyof HTMLElementTagNameMap>(tag: K, props: Partial<HTMLElementTagNameMap[K]>, ...children: Node[]): HTMLElementTagNameMap[K] => {
  const el = Object.assign(document.createElement(tag), props);
  el.append(...children);
  return el;
};

/** A term as a result, with the other name that found it beside it. */
function result(entry: Entry, s: string): HTMLElement {
  const a = make('a', { href: `#${entry.id}`, textContent: entry.name });
  const via = !even(entry.name).startsWith(s) && entry.also.find((x) => ` ${even(x)}`.includes(` ${s}`));
  if (via) a.append(make('span', { className: 'via', textContent: via }));
  const p = make('p', { className: 'w' }, a);
  p.dataset.id = entry.id;
  return p;
}

/** The letters and the whole list again, nothing said. */
function showList(): void {
  release();
  close();
  pattern = null;
  clear.hidden = true;
  hits.hidden = true;
  hits.replaceChildren();
  idx.hidden = az.hidden = false;
  say.textContent = '';
}

function find(): void {
  const typed = q.value.trim();
  if (!typed) {
    const kept = on?.id;
    showList();
    clear.hidden = !q.value;
    // On a wide screen the word you were on stays open; below that nothing is, and the address says so.
    if (WIDE.matches) open(kept ?? FIRST, { fresh: false });
    else bare();
    return;
  }
  bare();
  release();
  close();
  clear.hidden = false;
  idx.hidden = az.hidden = true;
  hits.hidden = false;
  hits.replaceChildren();

  const s = queryOf(typed);
  const { named, said } = matches([...words.values()], s);
  pattern = named.length ? null : typedPattern(s);

  if (!named.length && !said.length) {
    const nothing = `Nothing here matches “${typed}”.`;
    const all = make('button', { type: 'button', className: 'key key--cap' }, make('span', { textContent: `Show all ${words.size} terms` }));
    all.addEventListener('click', wipe);
    hits.append(make('div', { className: 'none' }, make('p', { textContent: nothing }), make('p', { textContent: 'Check the spelling, or type only the first few letters.' }), all));
    say.textContent = nothing;
    return;
  }
  const group = (title: string, found: Entry[]): void => {
    hits.append(make('p', { className: 'hits__what', textContent: title }), make('div', { className: 'ws' }, ...found.map((e) => result(e, s))));
  };
  if (named.length) group(named.length === 1 ? '1 term' : `${named.length} terms`, named);
  if (said.length) group(named.length ? 'Used in the definition of' : 'No term has that name, but these definitions use it', said);
  const top = one('.w', hits);
  open(top.dataset.id!, { from: top });
  const count = named.length ? `${named.length} ${named.length === 1 ? 'term matches' : 'terms match'}` : 'No term has that name, but these definitions use it';
  say.textContent = `${count}. ${words.get(top.dataset.id!)!.name} is open.`;
}

function wipe(): void {
  q.value = '';
  find();
  q.focus({ preventScroll: true });
}

q.addEventListener('input', () => {
  find();
  if (WIDE.matches || !q.value) return;
  // Below the lead, so the results are in the window above the keyboard.
  const lead = one('.gl__lead');
  const top = page.offsetTop + lead.offsetTop + lead.offsetHeight + 12;
  if (scrollY < top) scrollTo({ top, behavior: 'instant' });
});
clear.addEventListener('click', wipe);
form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!q.value.trim() || !on) return;
  push(on.id);
  one('.def__name', on.def).focus({ preventScroll: true });
});
/** While composing, a key is the input method's; an arrow with a modifier is the browser's (Back, Forward, a selection). */
const theirs = (e: KeyboardEvent): boolean => e.isComposing || (e.key.startsWith('Arrow') && (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey));

q.addEventListener('keydown', (event) => {
  if (theirs(event)) return;
  if (event.key === 'Escape' && q.value) {
    event.preventDefault();
    wipe();
  }
  if (event.key === 'ArrowDown') {
    const first = list().querySelector<HTMLAnchorElement>('.w a');
    if (!first) return;
    event.preventDefault();
    first.focus();
  }
});

// ---------- Choosing ----------
one('.gl__left').addEventListener('click', (event) => {
  const a = (event.target as Element).closest<HTMLAnchorElement>('.w a');
  if (!a || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  const word = a.parentElement!;
  const id = a.hash.slice(1);
  const top = a.getBoundingClientRect().top;
  if (!WIDE.matches && on?.id === id && mark === word) {
    // A second press closes it.
    release();
    close();
    bare();
    keep(a, top);
    return;
  }
  release();
  // By a pointer, not the keyboard. Enter on a link gives `detail` 1 in Firefox: there its empty `pointerType` tells.
  const pointed = event.detail !== 0 && (event as PointerEvent).pointerType !== '';
  open(id, { from: word, focus: WIDE.matches && !pointed });
  keep(a, top); // closing the one above must not move the word under your finger
  draw();
  push(id);
  if (WIDE.matches && pointed) say.textContent = `${words.get(id)!.name} is open.`;
});

page.addEventListener('keydown', (event) => {
  if (theirs(event)) return;
  const active = document.activeElement;
  if (event.key === 'Escape' && on?.def.contains(active)) {
    linkOf(mark!).focus();
    return;
  }
  const at = active?.closest<HTMLAnchorElement>('.w a');
  if (at && (event.key === 'ArrowRight' || event.key === 'ArrowLeft')) {
    const links = all<HTMLAnchorElement>('.w a', list());
    const next = links[links.indexOf(at) + (event.key === 'ArrowRight' ? 1 : -1)];
    if (!next) return;
    event.preventDefault();
    next.focus();
  }
});

// ---------- #arp opens ARP, #tld opens Top-level domain, #letter-t goes to T ----------
function fragment(): string {
  try {
    return decodeURIComponent(location.hash.slice(1));
  } catch {
    return ''; // a malformed one is an unknown one
  }
}

/** The open term's word, brought into view, clear of the field. */
function show(): void {
  if (!on) return;
  const top = on.word.getBoundingClientRect().top + scrollY;
  const gap = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
  scrollTo({ top: !WIDE.matches ? top - gap : top < innerHeight - 120 ? 0 : top - innerHeight * 0.45, behavior: 'instant' });
}

const termAt = (hash: string): string | undefined => {
  const id = goesTo.get(hash) ?? hash;
  return words.has(id) ? id : undefined;
};

/** The address decides what shows. */
function arrive(): void {
  const hash = fragment();
  const id = termAt(hash);
  if (id) {
    if (q.value) {
      q.value = '';
      showList();
    }
    release();
    open(id, { fresh: false });
    show();
    return;
  }
  if (!location.hash) {
    if (q.value.trim()) return; // a search is not in the address: its results stay
    release();
    close();
    if (WIDE.matches) open(FIRST, { fresh: false });
    return;
  }
  // A letter, or nothing known: what is open stays.
  if (q.value) {
    q.value = '';
    showList();
    document.getElementById(hash)?.scrollIntoView();
  }
  if (!on && WIDE.matches) open(FIRST, { fresh: false });
}

/** A term's address again, once the browser has done its own scrolling; a letter's is left where the browser put it. */
const showTerm = (): void => {
  if (termAt(fragment())) show();
};
/** Focus that Back or Forward took away goes to the open term's word, or to the word that was open. */
function refocus(held: Element | null, was: Entry | null, taken: boolean): void {
  if (!held || held === document.body) return;
  if (document.activeElement !== document.body && held.checkVisibility()) return;
  // Still on the page and only dropped: back to it, not to the open word.
  if (taken && held.checkVisibility()) return (held as HTMLElement).focus({ preventScroll: true });
  const word = mark ?? was?.word;
  if (!word) return;
  linkOf(word).focus({ preventScroll: true });
  linkOf(word).scrollIntoView({ block: 'nearest' });
}

/** WebKit takes focus away just before popstate, so what had it is remembered until that task is over. */
let dropped: Element | null = null;
addEventListener('focusout', (event) => {
  dropped = event.target as Element;
  setTimeout(() => (dropped = null));
});

addEventListener('popstate', () => {
  const taken = document.activeElement === document.body && dropped !== null;
  const held = taken ? dropped : document.activeElement;
  const was = on;
  arrive();
  // After the browser's own restored scroll. A letter's link fires this too: there, place and focus are the
  // browser's, as for any link inside a page.
  requestAnimationFrame(() => {
    showTerm();
    if (!location.hash || termAt(fragment())) refocus(held, was, taken);
  });
});
WIDE.addEventListener('change', () => {
  const id = on?.id;
  const from = mark;
  release();
  close();
  if (id) open(id, { from, fresh: false });
  else if (WIDE.matches && !q.value.trim()) open(FIRST, { fresh: false });
});

// What was typed before this script arrived is searched; a term in the address wins.
if (q.value.trim() && !termAt(fragment())) find();
else arrive();
// After the browser's own jump to the address.
if (location.hash) requestAnimationFrame(() => requestAnimationFrame(showTerm));
