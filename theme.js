(() => {
  const root = document.documentElement;
  function apply(palette) {
    root.dataset.palette = palette === 'light' ? 'light' : 'navy';
    const button = document.getElementById('theme');
    if (!button) return;
    const next = root.dataset.palette === 'light' ? 'navy' : 'light';
    button.title = button.dataset[next];
    button.setAttribute('aria-label', button.title);
  }
  function restore() {
    try { apply(localStorage.getItem('aq-palette')); }
    catch { apply(root.dataset.palette); }
  }
  restore();
  window.addEventListener('pageshow', restore);
  document.addEventListener('DOMContentLoaded', () => {
    apply(root.dataset.palette);
    document.getElementById('theme').addEventListener('click', () => {
      apply(root.dataset.palette === 'light' ? 'navy' : 'light');
      try { localStorage.setItem('aq-palette', root.dataset.palette); } catch { /* Session only. */ }
    });
  });
})();
