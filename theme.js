// Apply the saved palette before the first paint.
function restorePalette() {
  try {
    document.documentElement.dataset.palette = localStorage.getItem('aq-palette') === 'navy' ? 'navy' : 'graphite';
  } catch { /* The default palette also works without storage. */ }
}
restorePalette();
window.addEventListener('pageshow', restorePalette);
document.addEventListener('DOMContentLoaded', () => {
  const picker = document.getElementById('theme');
  const sync = () => { picker.value = document.documentElement.dataset.palette || 'graphite'; };
  sync();
  window.addEventListener('pageshow', sync);
  picker.addEventListener('change', () => {
    document.documentElement.dataset.palette = picker.value;
    try { localStorage.setItem('aq-palette', picker.value); } catch { /* Use this page only. */ }
  });
});
