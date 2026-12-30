(() => {
  const root = document.documentElement;
  function apply(value) {
    const light = value === 'light';
    root.dataset.palette = light ? 'light' : 'navy';
    const button = document.getElementById('theme');
    if (!button) return;
    const labels = {
      uk:['Увімкнути світлу тему','Увімкнути темно-синю тему'],
      en:['Switch to light theme','Switch to midnight blue'],
      de:['Helles Design aktivieren','Nachtblau aktivieren'],
      fr:['Activer le thème clair','Activer le thème bleu nuit'],
      nl:['Licht thema inschakelen','Nachtblauw thema inschakelen'],
      pl:['Włącz jasny motyw','Włącz granatowy motyw']
    };
    button.title = (labels[root.lang] || labels.en)[Number(light)];
    button.setAttribute('aria-label', button.title);
  }
  function save(value) {
    try {
      document.cookie = 'aq_palette=' + value + '; Domain=apexquorum.com; Path=/; Max-Age=31536000; Secure; SameSite=Lax';
    } catch {}
    try { localStorage.setItem('aq-palette', value); } catch {}
  }
  function restore() {
    let shared, local;
    try { shared = document.cookie.match(/(?:^|; *)aq_palette=(light|navy)(?:;|$)/)?.[1]; } catch {}
    try { local = localStorage.getItem('aq-palette'); } catch {}
    apply(shared || local || root.dataset.palette);
    // Only migrate an explicit preference. A first visit does not override another tab.
    if (!shared && (local === 'light' || local === 'navy')) save(local);
    if (shared && local !== shared) {
      try { localStorage.setItem('aq-palette', shared); } catch {}
    }
  }
  restore();
  window.addEventListener('pageshow', restore);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) restore(); });
  document.addEventListener('DOMContentLoaded', () => {
    const button = document.getElementById('theme');
    if (!button) return;
    const sync = () => apply(root.dataset.palette);
    sync();
    new MutationObserver(sync).observe(root, {attributes:true, attributeFilter:['lang']});
    button.addEventListener('click', () => {
      apply(root.dataset.palette === 'light' ? 'navy' : 'light');
      save(root.dataset.palette);
    });
  });
})();
