'use strict';
const $ = selector => document.querySelector(selector);
const legacy = new Map(Object.entries({
  problem:'use-cases',preview:'product-tour',benchmarks:'performance-security',
  editions:'pricing',faq:'faq',pilot:'pricing.html#request'
}));
const destination = legacy.get(location.hash.slice(1));
if (destination) {
  const page = destination.includes('#') ? destination : destination + '.html';
  location.replace(new URL('en/'+page,document.querySelector('script[src]').src));
}
const localeLink = $('#lang');
function syncAnchor() { localeLink.hash = location.hash; }
syncAnchor();
window.addEventListener('hashchange',syncAnchor);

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


const checks = [...document.querySelectorAll('.quiz input')];
if (checks.length) {
  const count = () => { $('#count').textContent = checks.filter(box=>box.checked).length; };
  checks.forEach(box=>box.addEventListener('change',count));
  count();
}
const periods = document.querySelectorAll('[data-period]');
for (const button of periods) button.onclick = () => {
  for (const option of periods) option.setAttribute('aria-pressed',String(option===button));
  for (const amount of document.querySelectorAll('[data-price]')) amount.hidden = amount.dataset.price !== button.dataset.period;
};
const form = $('form');
if (form) {
  const topic = form.elements.namedItem('topic');
  if (!periods.length) topic.value = 'audit';
  for(const option of topic.options){
    const link = $('.topic-'+option.value);
    if(link) link.onclick=()=>{topic.value=option.value;};
  }
  form.addEventListener('submit',event=>{
    event.preventDefault();
    const data = new FormData(form);
    const subject = 'ApexQuorum · '+topic.selectedOptions[0].textContent;
    const term = $('[data-period][aria-pressed=true]');
    const lines = ['company','email','case'].map(key=>data.get(key));
    if (term && topic.value==='license') lines.push(term.textContent);
    location.href='mailto:contact@apexquorum.com?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(lines.join('\r\n'));
  });
}

for(const feature of document.querySelectorAll('.feature')){
  const check=feature.querySelector('.check');
  const initial=check.textContent;
  const pins=feature.querySelectorAll('.pin');
  for(const pin of pins) pin.onclick=()=>{
    const active=pin.getAttribute('aria-pressed')==='false';
    for(const p of pins) p.setAttribute('aria-pressed',String(p===pin&&active));
    check.textContent=active?pin.getAttribute('aria-label'):initial;
  };
}
const dialog = $('dialog');
if (dialog) {
  const img = dialog.querySelector('img');
  const showcase = $('.showcase');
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
