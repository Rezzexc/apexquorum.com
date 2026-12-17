'use strict';
const $ = selector => document.querySelector(selector);
const legacy = new Map(Object.entries({
  problem:'cases', preview:'console', benchmarks:'benchmarks', editions:'editions', faq:'faq'
}));
const destination = legacy.get(location.hash.slice(1));
if (destination) location.replace(destination + '.html');

function language(code) {
  document.documentElement.lang = code === 'uk' ? 'uk' : 'en';
  $('#lang').textContent = code === 'uk' ? 'EN' : 'UA';
}
try { language(localStorage.getItem('aq-language')); } catch { language('en'); }
$('#lang').onclick = () => {
  language(document.documentElement.lang === 'uk' ? 'en' : 'uk');
  try { localStorage.setItem('aq-language',document.documentElement.lang); } catch {}
};
const menu = $('#menu');
function expand(open) {
  menu.setAttribute('aria-expanded',String(open));
  $('#nav').classList.toggle('open',open);
}
menu.onclick = () => expand(menu.getAttribute('aria-expanded') !== 'true');
$('#nav').onclick = () => expand(false);
document.addEventListener('keydown', e => { if(e.key === 'Escape') expand(false); });

const tabs = [...document.querySelectorAll('.tabs a')];
function showCase(active) {
  for (const tab of tabs) {
    $(tab.hash).hidden = tab !== active;
    tab.setAttribute('aria-current',String(tab === active));
  }
}
tabs.forEach(tab => tab.onclick = event => { event.preventDefault(); showCase(tab); });
showCase(tabs.find(t => t.hash === location.hash) || tabs[0]);

$('form')?.addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const body = ['company','email','case'].map(key => data.get(key)).join('\r\n');
  location.href = 'mailto:contact@apexquorum.com?subject=ApexQuorum%20pilot&body=' + encodeURIComponent(body);
});

const dialog = $('dialog');
if (dialog) {
  const img = dialog.querySelector('img');
  const showcase = $('.showcase');
  const first = showcase.querySelector('.feature');
  for (const item of productScreenshots) {
    if (!/^[a-z0-9_.-]+[.](?:jpg|jpeg|png|webp|avif)$/i.test(item.file) || !item.en?.[1]) continue;
    const row = first.cloneNode(true);
    const preview = row.querySelector('img');
    preview.removeAttribute('width');
    preview.removeAttribute('height');
    preview.alt = item.en[0];
    row.querySelector('.feature-title strong').textContent = item.screen || 'ApexQuorum';
    row.querySelector('a').remove();
    for (const code of ['en','uk']) {
      const [title,description,check] = item[code] || item.en;
      row.querySelector('.check [lang='+code+']').textContent = check || item.en[2] || '';
      row.querySelector('aside').hidden = !item.en[2];
      row.querySelector('h2 [lang='+code+']').textContent = title;
      row.querySelector('p [lang='+code+']').textContent = description;
    }
    row.hidden = true;
    preview.onload = () => { row.hidden = false; };
    preview.onerror = () => row.remove();
    preview.src = 'screenshots/' + item.file;
    showcase.append(row);
  }
  showcase.onclick = event => {
    const button = event.target.closest('[data-view]');
    if (!button) return;
    const source = button.querySelector('img');
    const heading = button.closest('.feature').querySelector('h2').innerText;
    img.alt = heading;
    img.src = source.src;
    dialog.setAttribute('aria-label', heading);
    dialog.showModal();
  };
  dialog.onclick = () => dialog.close();
}
