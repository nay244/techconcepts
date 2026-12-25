// Progress in the list, and the scene beside it. The list itself never moves: only the figure answers to you.
(() => {
  const know = JSON.parse(document.getElementById('know').textContent), { lessons, tracks, packet } = know;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const NS = 'http://www.w3.org/2000/svg', calm = matchMedia('(prefers-reduced-motion: reduce)'), wide = matchMedia('(min-width: 1000px)');

  // ---- what you have done. The built page reads its own store; here ?progress=none|some|next|done stands in for it.
  const all = Object.keys(lessons), want = new URLSearchParams(location.search).get('progress') ?? 'none';
  const some = { 'what-is-http': 'done', 'what-is-https': 'done', 'what-is-tcp': 'done', 'osi-model': 'done' };
  const saved = { none: {}, some: { ...some, 'what-is-udp': 3 }, next: some, done: Object.fromEntries(all.map((s) => [s, 'done'])) }[want] ?? {};
  const isDone = (slug) => saved[slug] === 'done', started = (slug) => typeof saved[slug] === 'number';
  for (const el of $$('[data-slug]')) {
    const { slug } = el.dataset, at = $('.les__at', el);
    el.classList.toggle('is-done', isDone(slug)); el.classList.toggle('is-started', started(slug));
    if (at && (isDone(slug) || started(slug))) { at.hidden = false; at.textContent = isDone(slug) ? 'Done' : `Step ${saved[slug]} of ${lessons[slug].steps}`; at.classList.toggle('sr', isDone(slug)); }
  }
  for (const t of tracks) {
    const n = t.lessons.filter((l) => isDone(l.slug)).length, total = t.lessons.length;
    if (!all.some(isDone)) continue; // nothing finished yet: a plain switch, with no empty bar
    const el = $(`.jump[data-track="${t.id}"]`), bar = $('.jump__bar', el);
    $('.jump__sum', el).textContent = n === total ? `All ${total} done` : `${n} of ${total} done`;
    bar.hidden = false; bar.style.setProperty('--done', `${n / total * 100}%`);
  }
  // One way on: the lesson you left part way, or the first you have not finished.
  const go = $('#go'), say = (h, p, key, url) => { $('#say').textContent = h; $('#more').textContent = p; $('span', go).textContent = key; go.dataset.href = url; };
  let begin = null; // the row the page points at before you scroll
  const track = tracks.find((t) => t.lessons.some((l) => started(l.slug))) ?? tracks.find((t) => t.lessons.some((l) => !isDone(l.slug)));
  if (Object.keys(saved).length && track) {
    const on = track.lessons.find((l) => started(l.slug)) ?? track.lessons.find((l) => !isDone(l.slug)), { name, steps } = lessons[on.slug], n = track.lessons.indexOf(on) + 1;
    begin = $(`#${track.id} [data-slug="${on.slug}"].les`);
    if (started(on.slug)) say(`Carry on with ${name}.`, `You stopped at step ${saved[on.slug]} of ${steps}. It is lesson ${n} in ${track.title}.`, `Go to step ${saved[on.slug]}`, `${on.url}?step=${saved[on.slug]}`);
    else say(`Next is ${name}.`, `${on.say}. It is lesson ${n} in ${track.title}.`, `Start lesson ${n}`, on.url);
  } else if (!track) {
    say(`You have done all ${all.length}.`, 'They stay open, so you can go back to any step of any lesson.', 'Look up a word', '/glossary');
    go.setAttribute('href', 'd29-glossary.html'); go.classList.add('key--cap');
  }

  // ---- the scene
  const pane = $('.pane'), fig = $('.pane__fig'), rows = $$('.les'), lit = $$('[data-light]', pane);
  let shown = null, ride = 0;
  begin ??= rows[0];
  const line = (pts) => { const cum = [0]; pts.slice(1).forEach((p, i) => cum.push(cum[i] + Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]))); return cum; };
  function cross(over, r, from) {
    const cum = line(r.under), total = cum.at(-1), kind = `is-${r.kind}`;
    const trail = document.createElementNS(NS, 'polyline'), pkt = document.createElementNS(NS, 'g');
    trail.setAttribute('class', `trail ${kind}`); pkt.setAttribute('class', `pkt ${kind}`); pkt.innerHTML = packet;
    const at = (k) => {
      const d = k * total; let i = 1; while (i < cum.length - 1 && cum[i] < d) i++;
      const f = (d - cum[i - 1]) / (cum[i] - cum[i - 1] || 1), mix = (l) => l[i - 1].map((v, j) => v + (l[i][j] - v) * f), [x, y] = mix(r.on);
      trail.setAttribute('points', [...r.under.slice(0, i), mix(r.under)].map((p) => p.map((v) => v.toFixed(1)).join()).join(' '));
      pkt.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(1.5) translate(${-r.o[0]} ${-r.o[1]})`);
    };
    over.append(trail, pkt); at(from);
    return at;
  }
  function show(row, still) {
    if (row === shown) return;
    const { slug } = row.dataset, was = shown, { cls, frame, ride: r, name, full } = lessons[slug];
    shown = row;
    if (was) was.classList.remove('is-on');
    row.classList.add('is-on');
    const here = row.closest('.track').id;
    for (const el of $$('.jump')) {
      el.toggleAttribute('aria-current', false); if (el.dataset.track === here) el.setAttribute('aria-current', 'true');
    }
    if (!wide.matches) return;
    cancelAnimationFrame(ride);
    for (const el of lit) el.dataset.light = row.closest('.part').dataset.light; // only the two pieces that take the colour: on the pane it would restyle the whole drawing
    $('.pane__name .name').textContent = name; $('.pane__full').textContent = full.toLowerCase().startsWith(name.toLowerCase()) && full.length < name.length + 3 ? '' : full;
    const svg = document.createElementNS(NS, 'svg'), use = document.createElementNS(NS, 'use');
    svg.setAttribute('class', `${cls} show is-new`); svg.setAttribute('viewBox', frame.join(' ')); use.setAttribute('href', `#f-${slug}`); svg.append(use);
    const old = $$('svg', fig);
    // The message moves in a layer of its own, so the drawing under it is painted once.
    const top = r && svg.cloneNode(), at = r && cross(top, r, still || calm.matches ? 1 : 0), fresh = r ? [svg, top] : [svg];
    fig.append(...fresh);
    svg.getBoundingClientRect(); fresh.forEach((s) => s.classList.remove('is-new'));
    // The new drawing comes in over the old one, so what they share (the same map) does not blink.
    const same = was && lessons[was.dataset.slug].cls === cls;
    if (!same) old.forEach((o) => o.classList.add('is-new'));
    setTimeout(() => old.forEach((o) => o.remove()), calm.matches ? 0 : 330);
    if (at && !still && !calm.matches) {
      const t0 = performance.now() + 380, ms = 1700;
      const tick = (t) => { const k = Math.min(Math.max((t - t0) / ms, 0), 1); at(k < .5 ? 4 * k ** 3 : 1 - (-2 * k + 2) ** 3 / 2); if (k < 1) ride = requestAnimationFrame(tick); };
      ride = requestAnimationFrame(tick);
    }
  }

  // ---- which lesson the scene shows: the one with the focus, the one you point at once you rest there, or the one in view
  const hold = () => pane.classList.toggle('is-held', pane.getBoundingClientRect().top < innerHeight * .2); // the scene fills the pane once the opening is gone
  let over = null, rest = 0, moving = 0;
  const inView = () => { const y = innerHeight * .44, on = $$('.track').findLast((t) => t.getBoundingClientRect().top < y); return $$('.les', on ?? document).reduce((a, b) => { const d = (el) => { const q = el.getBoundingClientRect(); return Math.abs((q.top + q.bottom) / 2 - y); }; return d(b) < d(a) ? b : a; }); };
  const held = () => { const el = document.activeElement; if (!el?.matches('.les:focus-visible')) return null; const q = el.getBoundingClientRect(); return q.bottom > 0 && q.top < innerHeight ? el : null; };
  const settle = () => { moving = 0; hold(); show(held() ?? (over?.matches(':hover') ? over : scrollY < 40 ? begin : inView())); };
  addEventListener('scroll', () => { clearTimeout(moving); moving = setTimeout(settle, 100); }, { passive: true }); // it changes when you stop, never as you move
  for (const row of rows) {
    row.addEventListener('pointerenter', (e) => { if (e.pointerType === 'touch') return; over = row; clearTimeout(rest); if (!moving) rest = setTimeout(() => show(row), 140); });
    row.addEventListener('pointerleave', () => { over = null; clearTimeout(rest); });
    row.addEventListener('focus', () => { if (row.matches(':focus-visible')) { clearTimeout(moving); show(row); } });
  }
  wide.addEventListener('change', () => { const row = shown; shown = null; row?.classList.remove('is-on'); show(row ?? begin, true); });
  const asked = new URLSearchParams(location.search).get('show'); // ?show=dns, for looking at one
  hold();
  show(rows.find((r) => r.dataset.slug === asked) ?? (location.hash ? inView() : begin), Boolean(asked));
})();
