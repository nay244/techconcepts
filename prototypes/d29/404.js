(() => {
  const $ = (s) => document.querySelector(s), path = $('#path'), again = $('#again'), key = $('.enter');
  const at = new URLSearchParams(location.search);
  // On the site: location.pathname. Here the address is a stand-in, or ?path=.
  const asked = at.get('path') ?? '/how-the-internet-works/what-is-htp';
  path.value = asked;
  // A long address shows its end, where the typo usually is.
  const end = () => { const bar = $('.enter__bar'); bar.classList.toggle('is-long', path.scrollWidth > path.clientWidth + 1); path.scrollLeft = path.scrollWidth; };
  end(); document.fonts?.ready.then(end); addEventListener('resize', end); path.addEventListener('blur', end);
  const HERE = { '/': 'd27-home.html', '/tracks': 'd28-lessons.html', '/glossary': 'd29-glossary.html', '/about': 'd29-about.html' };
  key.addEventListener('submit', (e) => {
    e.preventDefault();
    key.classList.add('is-down'); setTimeout(() => key.classList.remove('is-down'), 160);
    const to = `/${path.value.trim().replace(/^[/\\]+/, '')}`; // one leading slash, so it can only be a page of this site
    path.value = to;
    if (to === asked) { again.textContent = ''; requestAnimationFrame(() => { again.textContent = 'Same address. Change it, then press Enter.'; }); path.focus(); return; }
    at.set('path', to);
    location.href = HERE[to] ?? `?${at}`;
  });
  path.addEventListener('input', () => { again.textContent = ''; });
})();
