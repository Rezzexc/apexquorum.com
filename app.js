'use strict';
const $ = selector => document.querySelector(selector);
const legacy = {problem:'#cases',preview:'#demo',benchmarks:'#security',editions:'pricing',faq:'faq'};
const id = location.hash.slice(1);
if (Object.hasOwn(legacy,id)) location.replace('/'+document.documentElement.lang+'/'+legacy[id]);
const language = $('#lang');
language.onchange = () => location.assign(language.value + location.hash);
window.addEventListener('pageshow',()=> document.querySelector('#lang option[selected]').selected=true);

const menu = $('#menu');
function expand(open) {
  menu.setAttribute('aria-expanded',String(open));
  $('#nav').classList.toggle('open',open);
}
menu.onclick = () => expand(menu.getAttribute('aria-expanded') !== 'true');
$('#nav').onclick = () => expand(false);
document.addEventListener('keydown', e => { if(e.key === 'Escape') expand(false); });

const periods = document.querySelectorAll('[data-period]');
for (const button of periods) button.onclick = () => {
  for (const option of periods) option.setAttribute('aria-pressed',String(option===button));
  for (const amount of document.querySelectorAll('[data-price]')) amount.hidden = amount.dataset.price !== button.dataset.period;
};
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

// This flag only changes the link. The portal verifies its own HttpOnly cookie.
const profile = document.querySelector('.login');
const signup = document.querySelector('.signup');
const loginUrl = profile.href;
const originalLabel = profile.textContent;
function syncProfile(){
 const active = document.cookie.split(';').some(pair=>pair.trim()==='aq_auth=1');
 const title = active ? profile.dataset.profile : originalLabel;
 signup.hidden=active;
 profile.href=active?'https://account.apexquorum.com/?lang='+document.documentElement.lang:loginUrl;
 profile.title=title;
 profile.setAttribute('aria-label',title);
 profile.classList.toggle('signed',active);
 if(active){
   profile.innerHTML='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21v-2a8 6 0 0 1 16 0v2"/></svg>';
 }else profile.textContent=originalLabel;
}
syncProfile();
window.addEventListener('focus',syncProfile);
window.addEventListener('pageshow',syncProfile);
document.addEventListener('visibilitychange',syncProfile);
