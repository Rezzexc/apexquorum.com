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
  const pan = $('#pan'), img = $('#pan img');
  let scale = 0, drag;
  const stops = [20,40,60,80,100,125,150,200];
  function zoom(value) {
    scale = value;
    if (!img.naturalWidth) return;
    const percent = scale || Math.min(100,100*pan.clientWidth/img.naturalWidth,100*pan.clientHeight/img.naturalHeight);
    const x = (pan.scrollLeft+pan.clientWidth/2)/pan.scrollWidth;
    const y = (pan.scrollTop+pan.clientHeight/2)/pan.scrollHeight;
    img.style.width = img.naturalWidth*percent/100+'px';
    pan.scrollLeft = x*pan.scrollWidth-pan.clientWidth/2;
    pan.scrollTop = y*pan.scrollHeight-pan.clientHeight/2;
    $('output').value = Math.round(percent)+'%';
    $('#less').disabled = percent <= stops[0];
    $('#more').disabled = percent >= stops.at(-1);
  }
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
    $('#caption').textContent = heading;
    img.alt = heading;
    dialog.setAttribute('aria-label', heading);
    dialog.showModal();
    img.onload = () => zoom(0);
    img.src = source.src;
    if (img.complete) zoom(0);
  };
  $('#fit').onclick = () => zoom(0);
  $('#actual').onclick = () => zoom(100);
  $('#more').onclick = () => zoom(stops.find(n=>n>parseInt($('output').value)) || 200);
  $('#less').onclick = () => zoom(stops.findLast(n=>n<parseInt($('output').value)) || 20);
  $('#close').onclick = () => dialog.close();
  dialog.onkeydown = e => {
    if (e.ctrlKey || e.metaKey) return;
    if (e.key === '+' || e.key === '=') $('#more').click();
    if (e.key === '-') $('#less').click();
  };
  window.addEventListener('resize',()=>{ if(dialog.open && !scale) zoom(0); });
  pan.onpointerdown = e => {
    if(e.pointerType !== 'mouse' || e.button !== 0) return;
    drag = [e.clientX + pan.scrollLeft,e.clientY + pan.scrollTop];
    pan.setPointerCapture(e.pointerId);
  };
  pan.onpointermove = e => {
    if (drag) pan.scrollTo(drag[0]-e.clientX,drag[1]-e.clientY);
  };
  pan.onlostpointercapture = () => { drag = null; };
}
