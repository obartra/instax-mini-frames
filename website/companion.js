// These pages also work when opened directly, without the 3D viewer.
(() => {
  const nav = document.getElementById('companion');
  if (!nav) return;
  const theme = matchMedia('(prefers-color-scheme: dark)');
  const toggle = nav.querySelector('.im-light');
  const room = nav.querySelector('.im-room');
  const drawers = [...nav.querySelectorAll('details')];
  const read = key => {
    try { return sessionStorage.getItem(key) } catch { return null }
  };
  const update = () => {
    const manual = read('studio-light');
    const night = manual ? manual === 'night' : theme.matches;
    paint(night);
    const query = read('studio-return');
    if (query?.startsWith('?')) {
      const target = new URL(room.href);
      target.search = query;
      room.href = target.href;
      room.textContent = 'Resume 3D';
    }
  };
  function paint(night) {
    document.documentElement.dataset.light = night ? 'night' : 'day';
    toggle.setAttribute('aria-label', night ? 'Switch to day' : 'Switch to night');
    document.querySelector('meta[name=theme-color]')?.setAttribute('content', night ? '#191717' : '#faf5ec');
  }
  toggle.hidden = false;
  toggle.onclick = () => {
    paint(document.documentElement.dataset.light !== 'night');
    try { sessionStorage.setItem('studio-light', document.documentElement.dataset.light) } catch {}
  };
  update();
  theme.addEventListener('change', update);
  window.addEventListener('pageshow', update);
  document.addEventListener('click', e => {
    for (const drawer of drawers) if (!drawer.contains(e.target)) drawer.open = false;
  });
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    for (const drawer of drawers) if (drawer.open) {
      drawer.open = false;
      drawer.querySelector('summary').focus();
    }
  });
})();
