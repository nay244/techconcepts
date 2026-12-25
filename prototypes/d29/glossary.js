(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const wide = matchMedia('(min-width: 1000px)');
  const q = $('#q'), hits = $('#hits'), idx = $('#idx'), az = $('.az'), pane = $('#pane'), wire = $('#wire'), say = $('#say'), clear = $('#clear'), gl = $('.gl');
  const FIRST = 'arp'; // open on a wide screen before you choose one: near the top, so its wire shows, and it has another name

  // ---------- The words, read off the page ----------
  const even = (s) => s.toLowerCase().normalize('NFKD').replace(/[’']/g, '').replace(/[^a-z0-9./]+/g, ' ').trim();
  const words = new Map(), goesTo = {};
  for (const w of $$('.w', idx)) {
    if (w.matches('.w--see')) { goesTo[w.id] = $('a', w).hash.slice(1); continue; }
    const def = w.nextElementSibling;
    words.set(w.id, { id: w.id, w, def, home: def.parentNode, name: $('a', w).textContent, also: $$('.def__also b', def).map((b) => b.textContent), text: even($$('.def__text', def).map((p) => p.textContent).join(' ')) });
    $('.def__name', def).tabIndex = -1;
    def.hidden = true;
  }

  // ---------- Open one ----------
  let on = null, mark = null; // the open entry, and the word on the page that is wired to it
  function open(id, { from, focus, fresh = true } = {}) {
    const e = words.get(id);
    if (on && on !== e) close();
    $$('.w.is-on').forEach((w) => { w.classList.remove('is-on'); $('a', w).removeAttribute('aria-expanded'); });
    on = e; mark = from ?? e.w;
    mark.classList.add('is-on');
    e.def.hidden = false;
    if (wide.matches) { pane.append(e.def); pane.classList.remove('is-empty'); }
    else {
      $('a', mark).setAttribute('aria-expanded', 'true');
      mark.after(e.def);
      const a = $('a', mark).getBoundingClientRect(), d = e.def.getBoundingClientRect();
      e.def.style.setProperty('--from', `${Math.min(a.left + Math.min(a.width / 2, 40), innerWidth - 40) - d.left}px`);
    }
    draw(fresh);
    if (focus) $('.def__name', e.def).focus({ preventScroll: wide.matches });
  }
  function close() {
    if (!on) return;
    $$('.w.is-on').forEach((w) => { w.classList.remove('is-on'); $('a', w).removeAttribute('aria-expanded'); });
    on.def.hidden = true; on.w.after(on.def);
    CSS.highlights?.delete('found');
    on = mark = null; pane.classList.add('is-empty'); draw();
  }

  // ---------- The wire, from the word along its line, across the gap, to the definition ----------
  const line = $('path', wire), dot = $('circle', wire);
  function draw(fresh) {
    if (!wide.matches || !on) { wire.style.display = 'none'; return; }
    const o = gl.getBoundingClientRect(), a = $('a', mark).getBoundingClientRect(), n = $('.def__name', on.def).getBoundingClientRect(), left = $('.gl__left').getBoundingClientRect();
    const lift = parseFloat(getComputedStyle($('.def__name', on.def)).fontSize) * .5;
    const y1 = a.bottom - 1.5, y2 = n.top + lift, x1 = a.right, x2 = n.left - 16;
    const gone = y1 < $('#find').getBoundingClientRect().bottom - 8 || y1 > innerHeight + 40;
    wire.style.display = gone ? 'none' : 'block';
    if (gone) return;
    const gut = left.right + 6, r = (x2 - gut) * .62;
    line.setAttribute('d', `M${x1 - o.left} ${y1 - o.top}H${Math.max(gut, x1) - o.left}C${gut + r - o.left} ${y1 - o.top} ${x2 - r - o.left} ${y2 - o.top} ${x2 - o.left} ${y2 - o.top}`);
    line.setAttribute('pathLength', 1); dot.setAttribute('cx', x2 - o.left); dot.setAttribute('cy', y2 - o.top);
    if (fresh) { line.style.strokeDasharray = 1; for (const el of [wire, on.def]) { el.classList.remove('is-new'); void el.getBoundingClientRect(); el.classList.add('is-new'); } }
  }
  addEventListener('scroll', () => draw(), { passive: true });
  addEventListener('resize', () => draw());
  document.fonts?.ready.then(() => draw());

  // ---------- Finding ----------
  const rank = (e, s) => {
    const name = even(e.name), also = e.also.map(even), tight = s.replace(/ /g, '');
    if (name === s || also.includes(s)) return 0;
    if (name.startsWith(s)) return 1;
    if (also.some((a) => a.startsWith(s))) return 2;
    if ([name, ...also].some((a) => ` ${a}`.includes(` ${s}`))) return 3;
    if ([name, ...also].some((a) => a.replace(/ /g, '').includes(tight))) return 4;
    return s.length > 1 && ` ${e.text}`.includes(` ${s}`) ? 9 : -1;
  };
  function paint(s) { // the words typed, marked in the open definition
    if (!window.Highlight) return;
    CSS.highlights.delete('found');
    if (!s || !on) return;
    const found = [];
    for (const p of $$('.def__text', on.def)) { const t = p.firstChild; for (let i = -1; (i = t.data.toLowerCase().indexOf(s, i + 1)) > -1;) if (!/\w/.test(t.data[i - 1] ?? ' ')) { const r = new Range(); r.setStart(t, i); r.setEnd(t, i + s.length); found.push(r); } }
    if (found.length) CSS.highlights.set('found', new Highlight(...found));
  }
  const link = (e, s) => {
    const p = document.createElement('p'); p.className = 'w'; p.dataset.id = e.id;
    const a = document.createElement('a'); a.href = `#${e.id}`; a.textContent = e.name;
    const via = !even(e.name).startsWith(s) && e.also.find((x) => ` ${even(x)}`.includes(` ${s}`));
    if (via) { const b = document.createElement('span'); b.className = 'via'; b.textContent = via; a.append(b); }
    p.append(a); return p;
  };
  function find() {
    const s = even(q.value);
    clear.hidden = !q.value;
    if (!s) { // the whole list again, with the word you were on still open
      const keep = on?.id; close(); hits.hidden = true; hits.replaceChildren(); idx.hidden = az.hidden = false; say.textContent = '';
      if (wide.matches) open(keep ?? FIRST, { fresh: false });
      return;
    }
    if (location.hash) history.replaceState(null, '', location.pathname + location.search);
    const all = [...words.values()].map((e) => [rank(e, s), e]).filter(([n]) => n >= 0).sort((a, b) => a[0] - b[0]);
    const named = all.filter(([n]) => n < 9), said = all.filter(([n]) => n === 9);
    close(); idx.hidden = az.hidden = true; hits.hidden = false; hits.replaceChildren();
    const group = (title, list) => {
      const p = document.createElement('p'); p.className = 'hits__what'; p.textContent = title;
      const ws = document.createElement('div'); ws.className = 'ws'; ws.append(...list.map(([, e]) => link(e, s)));
      hits.append(p, ws);
    };
    if (!all.length) {
      hits.innerHTML = `<div class="none"><p></p><p>Check the spelling, or type only the first few letters.</p><button class="key key--cap" type="button"><span>Show all ${words.size} terms</span></button></div>`;
      $('p', hits).textContent = `Nothing here matches “${q.value.trim()}”.`;
      $('button', hits).onclick = wipe;
      say.textContent = $('p', hits).textContent;
      return;
    }
    if (named.length) group(named.length === 1 ? '1 term' : `${named.length} terms`, named);
    if (said.length) group(named.length ? 'Used in the definition of' : 'No term has that name, but these definitions use it', said);
    const top = $('.w', hits);
    open(top.dataset.id, { from: top }); paint(named.length ? '' : q.value.trim().toLowerCase());
    say.textContent = `${named.length ? `${named.length} ${named.length === 1 ? 'term matches' : 'terms match'}` : 'No term has that name, but these definitions use it'}. ${on.name} is open.`;
  }
  function wipe() { q.value = ''; find(); q.focus({ preventScroll: true }); }
  q.addEventListener('input', () => {
    find();
    if (!wide.matches && q.value) { const y = $('.gl__lead').offsetTop + $('.gl__lead').offsetHeight + 12; if (scrollY < gl.offsetTop + y) scrollTo(0, gl.offsetTop + y); }
  });
  clear.onclick = wipe;
  $('#find').addEventListener('submit', (ev) => { ev.preventDefault(); if (q.value.trim() && on) { history.pushState(null, '', `#${on.id}`); $('.def__name', on.def).focus({ preventScroll: true }); } });
  q.addEventListener('keydown', (ev) => {
    if (ev.key === 'Escape' && q.value) { ev.preventDefault(); wipe(); }
    if (ev.key === 'ArrowDown') { const a = $('.w a', hits.hidden ? idx : hits); if (a) { ev.preventDefault(); a.focus(); } }
  });

  // ---------- Choosing ----------
  $('.gl__left').addEventListener('click', (ev) => {
    const a = ev.target.closest('.w a');
    if (!a || ev.metaKey || ev.ctrlKey || ev.shiftKey) return;
    ev.preventDefault();
    const w = a.parentNode, id = a.hash.slice(1);
    if (!wide.matches && on?.id === id && mark === w) { close(); history.replaceState(null, '', location.pathname + location.search); return; }
    const y = a.getBoundingClientRect().top;
    // Another name keeps its own place in the list: its definition opens there.
    open(id, { from: w, focus: wide.matches && ev.detail === 0 });
    scrollBy(0, a.getBoundingClientRect().top - y); // closing one above must not move the word under your finger
    history.pushState(null, '', `#${id}`);
  });
  gl.addEventListener('keydown', (ev) => {
    if (ev.key === 'Escape' && on && on.def.contains(document.activeElement)) { $('a', mark).focus(); return; }
    const at = document.activeElement.closest?.('.w a');
    if (at && (ev.key === 'ArrowRight' || ev.key === 'ArrowLeft')) { const list = $$('.w a', hits.hidden ? idx : hits), next = list[list.indexOf(at) + (ev.key === 'ArrowRight' ? 1 : -1)]; if (next) { ev.preventDefault(); next.focus(); } }
  });

  // ---------- Addresses: #arp opens ARP, #tld opens Top-level domain, #letter-t goes to T ----------
  function arrive() {
    const h = decodeURIComponent(location.hash.slice(1)), id = goesTo[h] ?? h;
    if (!words.has(id)) { if (!on && wide.matches) open(FIRST, { fresh: false }); return; }
    if (q.value) { q.value = ''; find(); }
    open(id, { fresh: false });
    const top = on.w.getBoundingClientRect().top + scrollY;
    if (!wide.matches) scrollTo(0, top - 88);
    else scrollTo(0, top < innerHeight - 120 ? 0 : top - innerHeight * .45);
  }
  addEventListener('popstate', arrive);
  wide.addEventListener('change', () => { const id = on?.id; close(); if (id || wide.matches) open(id ?? FIRST, { fresh: false }); });
  arrive();
  if (location.hash) requestAnimationFrame(() => requestAnimationFrame(arrive)); // after the browser's own jump to the address
})();
