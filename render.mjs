// Run node render.mjs in the site root. Content is a restricted Markdown subset.
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {labels,screens} from './screenshots.js';
const site='https://apexquorum.com', account='https://account.apexquorum.com';
const nativeNames={"uk":"Українська","en":"English","de":"Deutsch","fr":"Français","nl":"Nederlands","pl":"Polski"};
const languages=Object.keys(labels);
const pages=['home','pricing','quickstart','faq','terms','privacy','refund','docs'];
const path=(lang,page)=>`/${lang}/${page==='home'?'':page}`;
const file=page=>page==='home'?'index.html':page+'.html';
const read=f=>readFileSync(f,'utf8').replaceAll('\r','').trim();
const asset=f=>'/'+f+'?v='+createHash('sha256').update(readFileSync(f)).digest('hex').slice(0,12);
const css=asset('style.css'), js=asset('app.js');
const logo=read('apexquorum.svg').replace('<svg ','<svg class="brand-mark" aria-hidden="true" ');
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
const email='support@apexquorum.com',mail=`<a href="mailto:${email}">${email}</a>`;
const parts=text=>text.split(/\n\n(?=## )/).map(s=>s.split(/\n\n/));
const title=s=>s.split('\n')[0].replace(/^#+ /,'');

for(const lang of languages){
 mkdirSync(lang,{recursive:true});
 const t=labels[lang],url=p=>path(lang,p);
 const docs=Object.fromEntries(pages.map(p=>[p,read(`content/${lang}/${p}.md`)]));
 const signup={uk:'Реєстрація',en:'Sign up',de:'Registrieren',fr:'S’inscrire',nl:'Registreren',pl:'Rejestracja'}[lang];
 const auth=mode=>`${account}/?mode=${mode}&amp;lang=${lang}`;
 const seller=lang==='uk'?'Олександр Новожилов (Oleksandr Novozhylov)':'Oleksandr Novozhylov';
 const inline=s=>esc(s).replace(/\x60([^\x60]+)\x60/g,'<code>$1</code>').replaceAll(email,mail)
   .replace(/\[([^\]]+)\]\(([^)]+)\)/g,(_,text,target)=>{
     const href=target==='refund.md'?url('refund'):target===account?auth('signup'):target;
     if(!href.startsWith('/')&&!href.startsWith('https://'))throw Error(target);
     return `<a href="${href}">${text}</a>`;
   });
 function block(s){
   if(s.startsWith('\x60\x60\x60'))return `<pre><code>${esc(s.split('\n').slice(1,-1).join('\n'))}</code></pre>`;
   if(s.startsWith('### '))return `<h3>${inline(title(s))}</h3>`;
   if(s.startsWith('[')&&s.endsWith('('+account+')'))return inline(s).replace('<a ','<a class="primary" ');
   return '<p>'+inline(s)+'</p>';
 }
 const paragraphs=a=>a.map(block).join('\n');
 function trace(){
   const rows=[['09:12:01',t[6]+' #421','€120'],['09:13:17',t[7],'€120 → €12'],['09:14:09',t[6]+' #428','€12']];
   return `<div class="demo"><div class="bar"><strong>Divergence Field</strong><small>${t[5]}</small></div>
    <div class="trace"><div class="delta"><strong>€108</strong><span>${t[8]}</span><em>◈ ${t[9]}</em></div>
    <ol>${rows.map(([time,label,value],i)=>`<li class="${i===1?'warn':''}"><time>${time}</time><i></i><div><b>${label}</b><code>SKU 1842</code></div><strong>${value}</strong></li>`).join('')}</ol>
    <a href="#signal">SIGNAL · ${t[13]} ↓</a></div></div>`;
 }
 function feature([screen,image,pins],i){
   const n=10+i*3;
   const filename=`screenshots/${lang}-${image}`;
   const png=readFileSync(filename);
   if(png.readUInt32BE(16)!==3360||png.readUInt32BE(20)!==1880)throw Error(filename+' must be 3360 × 1880');
   const imageUrl='/'+filename+'?v='+createHash('sha256').update(png).digest('hex').slice(0,12);
   return `<article class="feature" id="${i===0?'divergence':'signal'}"><div class="feature-title"><strong>${screen}</strong></div>
    <div class="frame"><div class="shot"><button class="screen" data-view aria-haspopup="dialog"><img loading="lazy" src="${imageUrl}" alt="${screen} · ${t[n]}" width="3360" height="1880"></button>
    ${pins.map(([x,y],j)=>`<button class="pin" style="left:${x}%;top:${y}%" aria-label="${t[n+j+1]}" aria-pressed="false">${j+1}</button>`).join('')}</div></div>
    <div class="explain"><h2>${t[n]}</h2><aside class="check" aria-live="polite">${t[n+1]}</aside><a href="${url('quickstart')}">${t[1]} →</a></div></article>`;
 }
 function home(){
   const [[heading],[lead,description,cta],[how,...steps],[connect,...sources],[cases,...examples],[security,...notes]]=parts(docs.home);
   return `<section class="hero"><div class="pitch"><h1>${title(heading)}</h1><p>${title(lead)}</p><p>${description}</p>${block(cta)}</div>${trace()}</section>
   <section class="showcase" id="demo">${screens.map(feature).join('')}</section>
   <dialog class="lightbox"><button aria-label="${t[16]}">×</button><img alt=""></dialog>
   <section class="band"><h2>${title(how)}</h2><ol class="steps">${steps.map(s=>`<li>${inline(s.replace(/^\d+\. /,''))}</li>`).join('')}</ol></section>
   <section class="band" id="connectors"><h2>${title(connect)}</h2>${paragraphs(sources)}<a href="${url('quickstart')}">${t[1]} →</a></section>
   <section class="band" id="cases"><h2>${title(cases)}</h2><div class="cards cases">${examples.map((s,i)=>i%2?'':`<article>${block(s)}${block(examples[i+1])}</article>`).join('')}</div></section>
   <section class="band" id="security"><h2>${title(security)}</h2>${paragraphs(notes)}<a href="${url('quickstart')}">${t[1]} →</a></section>`;
 }
 function pricing(){
   const [[heading,intro,cta,table,savings],...sections]=parts(docs.pricing);
   const [cols,,...rows]=table.split('\n').map(row=>row.split('|').slice(1,-1).map(c=>c.trim()));
   return `<section class="intro"><h1>${title(heading)}</h1>${block(intro)}${block(cta)}</section>
   <div class="billing"><button aria-pressed="true" data-period="month">${cols[1]}</button><button aria-pressed="false" data-period="year">${cols[2]} · −20%</button></div>
   <div class="cards plans" aria-live="polite">${rows.map(([plan,month,year,equiv],i)=>`<article><h2>${plan}</h2><div class="price">${i===2?month:`<span data-price="month">${month} · ${cols[1]}</span><span data-price="year" hidden>${year} · ${cols[2]}<span>${cols[3]} · ${equiv}</span></span>`}</div>${block(sections[i][1])}${i===2?'':inline(cta).replace('<a ','<a class="secondary" ')}</article>`).join('')}</div>
   ${block(savings)}<div class="comparison" tabindex="0"><table><thead><tr>${cols.map(c=>`<th scope="col">${c}</th>`).join('')}</tr></thead><tbody>${rows.map(([plan,...cells])=>`<tr><th scope="row">${plan}</th>${cells.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
   ${paragraphs(sections[2].slice(2))}${sections.slice(3).map(section).join('')}`;
 }
 function section([h,...body]){return `<section><h2>${title(h)}</h2>${paragraphs(body)}</section>`;}
 const guidePrompt={
   uk:'Залишилися питання про підключення, правила CCM або роботу MAGI?',
   en:'Questions about connecting a source, CCM checks or MAGI?',
   de:'Fragen zum Anschluss einer Quelle, zu CCM oder MAGI?',
   fr:'Des questions sur la connexion des sources, les contrôles CCM ou MAGI ?',
   nl:'Vragen over het koppelen van bronnen, CCM of MAGI?',
   pl:'Masz pytania o podłączenie źródeł, kontrole CCM lub MAGI?'
 }[lang];
 function article(page){
   const [[h,...intro],...sections]=parts(docs[page]);
   const guide=page==='docs';
   const toc=guide?`<ol class="guide-index">${sections.map(([heading],i)=>`<li><a href="#part-${i+1}">${esc(title(heading))}</a></li>`).join('')}</ol>`:'';
   const more=page==='faq'?`<section class="guide-more"><h2>${guidePrompt}</h2><a href="${url('docs')}">${title(docs.docs)} →</a></section>`:'';
   const body=sections.map(([heading,...text],i)=>{
     if(page==='faq')return `<details><summary>${title(heading)}</summary>${paragraphs(text)}</details>`;
     if(guide)return `<section id="part-${i+1}"><h2>${esc(title(heading))}</h2>${paragraphs(text)}</section>`;
     return section([heading,...text]);
   }).join('');
   return `<article class="reading${guide?' guide':''}"><h1>${title(h)}</h1>${paragraphs(intro)}${toc}
    ${body}${more}</article>`;
 }

 const homeMeta = {
  uk: {
    title: 'Сервіс виявлення аномалій та аудиту подій',
    desc: 'Відкрийте стрічку подій в ApexQuorum. Контролюйте дії користувачів, відстежуйте зміни та миттєво виявляйте аномалії в роботі систем.'
  },
  en: {
    title: 'User Anomaly Detection & Event Audit Platform',
    desc: 'Open the event stream in ApexQuorum. Monitor user actions, track critical changes, and detect operational anomalies across your systems.'
  },
  de: {
    title: 'Plattform für Anomalieerkennung und Ereignis-Audit',
    desc: 'Öffnen Sie den Ereignis-Stream in ApexQuorum. Überwachen Sie Benutzeraktionen, verfolgen Sie Änderungen und erkennen Sie Anomalien sofort.'
  },
  fr: {
    title: 'Plateforme de détection d’anomalies et d’audit d’événements',
    desc: 'Ouvrez le flux d’événements dans ApexQuorum. Surveillez les actions des utilisateurs, suivez les modifications et détectez les anomalies.'
  },
  nl: {
    title: 'Platform voor anomaliedetectie en gebeurtenisaudit',
    desc: 'Open de gebeurtenisstream in ApexQuorum. Monitor gebruikersacties, volg wijzigingen en detecteer direct afwijkingen in uw systemen.'
  },
  pl: {
    title: 'Platforma wykrywania anomalii i audytu zdarzeń',
    desc: 'Otwórz strumień zdarzeń w ApexQuorum. Monitoruj działania użytkowników, śledź zmiany i natychmiast wykrywaj anomalie w systemach.'
  }
};
 
for(const page of pages){
  const content=page==='home'?home():page==='pricing'?pricing():article(page);
  const pageTitle = page === 'home' ? homeMeta[lang].title : title(docs[page]);
  const pageDesc = page === 'home'
    ? homeMeta[lang].desc
    : (docs[page].split('\n').find(l => l.trim() && !l.startsWith('#') && !l.startsWith('-') && !l.startsWith('!')) || title(docs[page])).replace(/[*`[\]]/g, '').slice(0, 160);
  const [light,navy]={
    uk:['Увімкнути світлу тему','Увімкнути темно-синю тему'],
    en:['Switch to light theme','Switch to midnight blue'],
    de:['Helles Design aktivieren','Nachtblau aktivieren'],
    fr:['Activer le thème clair','Activer le thème bleu nuit'],
    nl:['Licht thema inschakelen','Nachtblauw thema inschakelen'],
    pl:['Włącz jasny motyw','Włącz granatowy motyw']
  }[lang];
  const html=`<!doctype html>
<html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(pageTitle)} | ApexQuorum</title>
<meta name="description" content="${esc(pageDesc)}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="ApexQuorum">
<meta property="og:title" content="${esc(pageTitle)} | ApexQuorum">
<meta property="og:description" content="${esc(pageDesc)}">
<meta property="og:url" content="${site+url(page)}">
<meta property="og:image" content="${site}/screenshots/overview.png">
<meta name="twitter:card" content="summary_large_image">
<link rel="canonical" href="${site+url(page)}">
${languages.map(l=>`<link rel="alternate" hreflang="${l}" href="${site+path(l,page)}">`).join('\n')}
<link rel="alternate" hreflang="x-default" href="${site+path('en',page)}">
<script src="${asset('theme.js')}"></script><link rel="icon"  href="/apexquorum-light.svg"><link rel="stylesheet" href="${css}"><script defer src="${js}"></script></head>
<body><header><div class="wrap top">
<a class="brand" href="${url('home')}" aria-label="ApexQuorum">${logo}<span class="brand-name">PEXQUORUM</span></a>
<nav id="nav">${pages.slice(1,4).map((p,i)=>`<a href="${url(p)}"${p===page?' aria-current="page"':''}>${t[i]}</a>`).join('')}</nav>
<label class="locale-picker" title="${nativeNames[lang]}"><select id="lang" aria-label="${t[4]}">${languages.map(l=>`<option value="${path(l,page)}"${l===lang?' selected':''}>${l.toUpperCase()} — ${nativeNames[l]}</option>`).join('')}</select><span aria-hidden="true">${lang.toUpperCase()}</span></label>
<button id="theme" type="button" data-light="${light}" data-navy="${navy}" aria-label="${light}">
<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
<g class="sun"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5"/></g>
<path class="moon" d="M20.8 14.2A9.1 9.1 0 0 1 9.8 3.2a9.1 9.1 0 1 0 11 11Z"/></svg></button>
<a class="secondary login" data-profile="${({uk:'Кабінет',en:'Account',de:'Konto',fr:'Compte',pl:'Konto',nl:'Account'})[lang]}" href="${auth('login')}">${t[3]}</a>
<a class="primary signup" href="${auth('signup')}">${signup}</a><button id="menu" aria-label="Menu" aria-controls="nav" aria-expanded="false">☰</button></div></header>
<main class="wrap">${content}</main>
<footer class="wrap"><div>© 2026 ApexQuorum · ${seller} · ${lang==='uk'?'Миколаїв, Україна (Mykolaiv, Ukraine)':'Mykolaiv, Ukraine'} · ${mail}</div>
<div class="legal-links">${['docs',...pages.slice(4,7)].map(p=>`<a href="${url(p)}">${title(docs[p])}</a>`).join('')}</div></footer></body></html>\n`;
  if(/\{\{|undefined|refund\.md/.test(html))throw Error(lang+'/'+page);
  writeFileSync(lang+'/'+file(page),html);
  if(lang==='en')writeFileSync(file(page),html);
  if(page==='terms'){
    writeFileSync(lang+'/legal.html',html);
    if(lang==='en')writeFileSync('legal.html',html);
  }
 }
}
// Keep historic landing links functional after moving the content.
const old={'use-cases':'#cases','product-tour':'#demo','performance-security':'#security'};
function redirect(f,target){
 writeFileSync(f,`<!doctype html><meta charset="utf-8"><title>ApexQuorum</title><meta http-equiv="refresh" content="0;url=${target}"><a href="${target}">ApexQuorum</a>\n`);
}
for(const l of ['en','uk'])for(const [key,target] of Object.entries(old))redirect(l+'/'+key+'.html','/'+l+'/'+target);
for(const [key,target] of Object.entries({...old,cases:'#cases',console:'#demo',benchmarks:'#security',editions:'pricing',rights:'terms'}))redirect(key+'.html','/en/'+target);
const today = new Date().toISOString().split('T')[0];
const xmlUrls = languages.flatMap(lang => 
  pages.map(page => {
    const loc = site + path(lang, page);
    const alternates = languages.map(l => 
      `    <xhtml:link rel="alternate" hreflang="${l}" href="${site + path(l, page)}" />`
    ).join('\n');
    const xDefault = `    <xhtml:link rel="alternate" hreflang="x-default" href="${site + path('en', page)}" />`;
    return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${today}</lastmod>\n${alternates}\n${xDefault}\n  </url>`;
  })
).join('\n');

writeFileSync('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${xmlUrls}\n</urlset>\n`);
writeFileSync('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n`);

// Cloudflare Pages uses the home page for unknown paths without a root 404.
writeFileSync('404.html', `<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex"><title>404 | ApexQuorum</title>
<link rel="stylesheet" href="/style.css"></head><body><main class="band">
<h1>404</h1><a href="/">ApexQuorum</a><p>${languages.map(l=>`<a lang="${l}" href="/${l}/">${nativeNames[l]}</a>`).join(' · ')}</p></main></body></html>\n`);
