(() => {
  const $ = (s) => document.querySelector(s);
  // One claim goes through, comes back to be fixed, and passes the second time. Once, when the desk is in view.
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) new IntersectionObserver((seen, o) => {
    if (!seen[0].isIntersecting) return;
    o.disconnect();
    for (const c of document.querySelectorAll('.claim')) { c.classList.add('go'); c.querySelector('animateMotion').beginElement(); }
  }, { threshold: .6 }).observe($('.art .fig'));

  // The two wires from what is saved into the laptop.
  const into = $('.into');
  const wires = () => {
    const o = $('.kept__in').getBoundingClientRect(), f = $('#mine svg').getBoundingClientRect();
    into.setAttribute('viewBox', `0 0 ${o.width} ${o.height}`); into.style.cssText = `inset:0;width:${o.width}px;height:${o.height}px`;
    document.querySelectorAll('.saved dt').forEach((dt, i) => {
      const r = document.createRange(); r.selectNodeContents(dt); const a = r.getBoundingClientRect();
      const x1 = a.right - o.left + 14, y1 = a.top + a.height / 2 - o.top;
      if (dt.parentNode.matches('.not')) { into.children[i].setAttribute('d', `M${x1} ${y1}c34 0 44 6 50 30`); return; } // this one goes nowhere
      if (innerWidth < 1000) { const x = o.width - 8 - i * 14, y = f.top - o.top + f.height * (.74 - i * .16); into.children[i].setAttribute('d', `M${x1} ${y1}H${x - 20}Q${x} ${y1} ${x} ${y1 + 20}V${y - 20}Q${x} ${y} ${x - 20} ${y}H${x - 90}`); return; }
      const x2 = f.left - o.left + f.width * .2, y2 = f.top - o.top + f.height * (.64 + i * .045), m = Math.max(80, (x2 - x1) * .5);
      into.children[i].setAttribute('d', `M${x1} ${y1}C${x1 + m} ${y1} ${x2 - m} ${y2} ${x2} ${y2}`);
    });
  };
  wires(); addEventListener('resize', wires); document.fonts?.ready.then(wires);

  // Reset progress: asked, then done. Focus goes to the question and comes back to the button.
  const reset = $('#reset'), ask = $('#ask'), did = $('#did'), kept = $('.kept');
  const back = () => { ask.hidden = true; reset.hidden = false; reset.focus(); };
  reset.onclick = () => { did.textContent = ''; reset.hidden = true; ask.hidden = false; ask.focus(); };
  $('#no').onclick = back;
  $('#yes').onclick = () => { kept.classList.add('is-clear'); back(); did.textContent = 'Progress cleared'; };
  ask.addEventListener('keydown', (e) => { if (e.key === 'Escape') back(); });
})();
