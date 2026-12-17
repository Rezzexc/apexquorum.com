// Run node render.mjs after editing copy. The host serves plain HTML.
import {readFileSync,writeFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
// Invalidate cached assets independently on each static build.
function asset(name) {
  const bytes = readFileSync(name);
  return name + '?v=' + createHash('sha256').update(bytes).digest('hex').slice(0,12);
}
const t=(en,uk)=>`<span lang="en">${en}</span><span lang="uk">${uk}</span>`;
const link=(href,en,uk,cls='')=>`<a class="${cls}" href="${href}">${t(en,uk)}</a>`;
const nav=[
 ['cases','Blind Spots','Ризики'],['console','Console','Консоль'],['benchmarks','Benchmarks','Виміри'],
 ['editions','Editions','Редакції'],['faq','FAQ','Запитання']
];
const logo=readFileSync('apexquorum.svg','utf8').replace('width="240" height="240"','width="44" height="44"').replace('<svg ','<svg aria-hidden="true" ');
const brand=`<a class="brand" href="index.html" aria-label="ApexQuorum">${logo}<span>PEXQUORUM</span></a>`;
const pilot=link('index.html#pilot','Request a pilot','Замовити пілот','primary');
const head=(label,en,uk,lead,leadUk)=>`<div class="intro"><small>${label}</small><h1>${t(en,uk)}</h1><p>${t(lead,leadUk)}</p></div>`;
const screenshot=`<button class="screen" type="button" data-view aria-haspopup="dialog"><img src="screenshots/overview.png" alt="ApexQuorum · Divergence Field" width="3360" height="1880"></button>`;
const viewer=`<dialog class="lightbox"><button type="button" aria-label="Close / Закрити" autofocus>×</button><img alt=""></dialog>`;
const cases=[
 [t('Price change','Зміна ціни'),t('Was the discount approved?','Чи погодили знижку?'),
 t('An item listed at €120 sold for €12.','Товар за 120 € продали за 12 €.'),
 [['09:12:01','Store',t('Order #421 · €120','Замовлення №421 · 120 €'),'SKU 1842 · €120'],
 ['09:13:17','Catalog',t('Price cut by 90%','Ціну знижено на 90%'),'SKU 1842 · €120 → €12'],
 ['09:14:09','Store',t('Order #428 · €12','Замовлення №428 · 12 €'),'SKU 1842 · €12']],
 t('The same item appears in both orders. Check the promotion terms and who changed the price before refunding or cancelling anything.','В обох замовленнях той самий товар. Звірте умови акції та автора зміни, перш ніж повертати кошти чи скасовувати замовлення.'),1],
 [t('Equipment','Обладнання'),t('Did the right laptop leave the warehouse?','Чи той ноутбук видали зі складу?'),
 t('The approved laptop and the one issued have different asset tags.','У погодженого й виданого ноутбуків різні інвентарні номери.'),
 [['11:08:21','Helpdesk',t('Laptop requested','Запит на ноутбук'),'IT-42 · LT-071'],['11:13:05','Approval',t('LT-071 approved','Погоджено LT-071'),'IT-42 · AP-16 · LT-071'],['11:19:37','Inventory',t('LT-087 issued','Видано LT-087'),'IT-42 · AP-16 · LT-087']],
 t('Check the handover record and any approved substitution. A different tag could also indicate a recording error.','Звірте акт видачі та дозвіл на заміну. Інший номер також може означати помилку в записі.'),2],
 [t('Automation','Автоматизація'),t('Was the bulk update planned?','Чи планували масове оновлення?'),
 t('A service account edited 40 products in one run.','Сервісний обліковий запис змінив 40 товарів за один запуск.'),
 [['02:00:00','Scheduler',t('Import started','Початок імпорту'),'Job 306 · sync-02'],['02:01:04','API',t('40 products edited','Змінено 40 товарів'),'Job 306 · 40 × update'],['02:01:48','Catalog',t('Import completed','Імпорт завершено'),'Job 306 · 40/40']],
 t('Compare the job ID with the maintenance schedule. The volume alone cannot establish misuse.','Звірте ID завдання з графіком робіт. Сам обсяг змін не доводить порушення.'),1]
];
function trace(c,i){
 return `<article id="case-${i}" class="trace"><h3>${c[1]}</h3><p>${c[2]}</p>
 <ol>${c[3].map(([time,source,title,detail],j)=>`<li class="${j===c[5]?'warn':''}"><time>${time}</time><i></i><div><small>${source}</small><b>${title}</b><code>${detail}</code></div></li>`).join('')}</ol>
 <aside><b>${t('What to check','Що звірити')}</b> ${c[4]}</aside></article>`;
}
const demo=`<div class="demo"><div class="bar"><small>Divergence Field · Live Trace</small><em>${t('Example','Приклад')}</em></div>
<div class="tabs">${cases.map((c,i)=>`<a href="#case-${i}">${c[0]}</a>`).join('')}</div>${cases.map(trace).join('')}</div>`;
const contact=`<section class="contact" id="pilot"><div><small>${t('Pilot project','Пілотний проєкт')}</small><h2>${t('Start with one transaction.','Почнімо з однієї операції.')}</h2><p>${t('Tell us which systems you use and what you want to check.','Вкажіть, які системи використовуєте та що хочете перевірити.')}</p>
<a href="mailto:contact@apexquorum.com">contact@apexquorum.com</a></div>
<form><label>${t('Company or name','Компанія або ім’я')}<input required maxlength="100" name="company" autocomplete="organization"></label>
<label>${t('Work email','Робоча пошта')}<input required type="email" name="email" autocomplete="email"></label>
<label>${t('Systems and question','Системи й запитання')}<textarea rows="3" required maxlength="500" name="case"></textarea></label>
<p class="disclaimer">${t("Leave out customer details, passwords and raw records.","Не надсилайте особисті дані покупців, паролі чи первинні записи.")}</p>
<button class="primary">${t('Open email draft','Відкрити чернетку листа')} ↗</button><p>${t('Send the draft in your email app.','Надішліть чернетку у своїй поштовій програмі.')}</p></form></section>`;
const showcase=`<section class="showcase"><article class="feature"><div class="feature-title"><small>${t("ApexQuorum · Demo","ApexQuorum · Демо")}</small><strong>Divergence Field</strong></div>${screenshot}<div class="explain"><small>${t("Evidence inspector","Інспектор доказів")}</small><h2>${t("What changed between two orders?","Що змінилося між замовленнями?")}</h2><p>${t("Select a sale in the queue. Find the price change between the two orders on the timeline.","Виберіть продаж у черзі. На шкалі знайдіть зміну ціни між двома замовленнями.")}</p><aside><b>${t("Check the records","Звірте записи")}</b><span class="check">${t("Do both orders list the same product ID? Compare the price per item, including any discount.","В обох замовленнях однаковий код товару? Порівняйте ціни за одиницю з урахуванням знижки.")}</span></aside>${link("cases.html","Explore other checks →","Інші перевірки →")}</div></article></section>`;
const home=`<section class="hero"><div class="pitch"><small>${t('Order & inventory checks','Перевірка замовлень і запасів')}</small>
<h1>${t('Spot pricing and inventory mistakes.','Знаходьте помилки в цінах і складському обліку.')}</h1>
<p>${t('A €120 item sells for €12. ApexQuorum brings the price change and the orders together. Check the time, the staff account on record and the agreed discount.','Товар за 120 € продали за 12 €. ApexQuorum показує зміну ціни поруч із замовленнями. Звірте час, обліковий запис працівника і погоджену знижку.')}</p>
<div class="actions">${link('console.html','See the console ↗','Відкрити консоль ↗','primary')}${pilot.replace('primary','secondary')}</div>
<p class="note">${t('Runs on your servers. Your team decides what to do.','Працює на ваших серверах. Рішення ухвалює ваша команда.')}</p></div>
${demo}</section>
${showcase}${contact}`;
const cards=items=>`<div class="cards">${items.map(([a,b,c,d])=>`<article><h2>${t(a,b)}</h2><p>${t(c,d)}</p></article>`).join('')}</div>`;
const pages={index:home,
 cases:head('01 / '+t('Blind spots','Ризики'),'What can slip through?','Що можна пропустити?','Follow three sample transactions. The highlighted step deserves a closer look.','Три приклади операцій. Зверніть увагу на виділений крок.')+'<div class="cards">'+cases.map(trace).join('')+'</div>',
 console:head('02 / '+t('Console','Консоль'),'Review a sale across systems','Перевірте продаж у різних системах','This example shows two orders with a product edit between them.','На прикладі видно два замовлення та зміну товару між ними.')+showcase+cards([
 ['1. Select a case','1. Виберіть справу','Start in the investigation queue. Check the store and time range.','У черзі розслідувань звірте магазин і період.'],
 ['2. Compare records','2. Звірте записи','Open the highlighted event and compare product identifiers, quantities and prices where available.','Відкрийте виділену подію. Звірте доступні ідентифікатори, кількість і ціни.'],
 ['3. Record the decision','3. Запишіть рішення','Leave a comment explaining what you verified and what remains unknown.','Поясніть у коментарі, що підтверджено і чого бракує.']]),
 benchmarks:head('03 / '+t('Benchmarks','Виміри'),'How quickly did events appear?','Як швидко з’явилися події?','One 60-second test on a local installation with a single sender and one organization.','Локальне випробування протягом 60 секунд з одним відправником в одній організації.')+cards([
 ['3,000 / 3,000','3 000 / 3 000','Signed sign-in events received and found in the event log. Ten events every 200 ms.','Підписані події входу прийнято й знайдено в журналі. По 10 подій кожні 200 мс.'],
 ['424 ms','424 мс','Median time from receipt to discovery through the event log API.','Медіана часу від приймання до виявлення через API журналу.'],
 ['791 ms','791 мс','95% of events were found within this time, including the polling interval.','За цей час знайдено 95% подій з урахуванням інтервалу опитування.']])+
 `<p>${t('AMD Ryzen 5 5600X · Docker 29.9.2 · 12 logical CPUs · 15.58 GiB. Polling every 800 ms after each response. The request limit was raised from 120 to 400 per minute. These results exclude browser rendering and completion of checks. Test your own volume before rollout.','AMD Ryzen 5 5600X · Docker 29.9.2 · 12 логічних процесорів · 15,58 ГіБ. Опитування через 800 мс після відповіді. Ліміт підвищено зі 120 до 400 запитів за хвилину. Час показу в браузері та завершення перевірок не вимірювали. До запуску перевірте власне навантаження.')}</p>`,
 editions:head('04 / '+t('Editions','Редакції'),'Which edition fits your team?','Яка редакція підійде команді?','Choose by the number of systems and the decisions your team needs to document.','Врахуйте кількість систем і рішення, які команді потрібно документувати.')+cards([
 ['Core','Core','Up to two applications per organization and up to 30 days of retention. Check price changes, equipment handovers and activity in the event log.','До двох систем на організацію та до 30 днів зберігання. Перевіряйте зміни цін, видачу обладнання та журнал подій.'],
 ['Enterprise','Enterprise','For more systems, cost and approval checks, model calibration, notifications and audited report exports. Each check needs the relevant source fields.','Більше систем, перевірки собівартості й погоджень, калібрування моделей, сповіщення та експорт зі слідом аудиту. Для кожної перевірки потрібні відповідні дані.']])};


const questions=[
 ['Will a warning stop an order?', 'Чи зупинить сигнал замовлення?',
 'No. ApexQuorum records what happened. Check the order, price history and promotion dates. If you need to cancel a sale, use your store system.',
 'Ні. ApexQuorum фіксує події. Звірте замовлення, історію ціни й дати акції. Для скасування продажу скористайтеся системою магазину.'],
 ['What can we check in a pilot?', 'Що перевірити під час пілоту?',
 'Pick a completed order and a known price edit. Send both from a test store with the same product ID. Compare the times, amounts and account IDs in the console with the originals. Repeat with a different product to check for false matches.',
 'Виберіть виконане замовлення й відому зміну ціни. Надішліть обидва записи з тестового магазину з однаковим кодом товару. Звірте час, суми та облікові записи з оригіналами. Повторіть з іншим товаром, щоб перевірити хибні збіги.'],
 ['Can we use our existing software?', 'Чи можна залишити наші програми?',
 'Yes, if they can send or export the needed records. Your administrator registers a source in AIS Bridge and tests one event. A system without a compatible event format needs an adapter. A listed profile describes fields, it does not install a connector.',
 'Так, якщо вони можуть передати потрібні записи. Адміністратор реєструє джерело в AIS Bridge і перевіряє одну подію. Для іншого формату потрібен адаптер. Профіль описує поля, підключення налаштовується окремо.'],
 ['Do you need customer names or phone numbers?', 'Чи потрібні імена або телефони покупців?',
 'No. For price checks, send product and order IDs, times, prices, currency and the staff account reference when available. Exclude customer details, free text and payment credentials before transmission. Inspect a sample before enabling the feed.',
 'Ні. Для перевірки цін передавайте коди товару й замовлення, час, ціни, валюту та за наявності код облікового запису працівника. Вилучіть дані покупців, довільний текст і платіжні реквізити до передавання. Перевірте зразок перед запуском.'],
 ['Does a mismatch prove theft?', 'Чи доводить розбіжність крадіжку?',
 'No. A different laptop may be an approved replacement. Compare the request, approval and handover by asset tag. If the approval reference is missing, ask for the record before drawing a conclusion.',
 'Ні. Інший ноутбук може бути погодженою заміною. Порівняйте інвентарні номери в заявці, погодженні й акті видачі. Якщо посилання на погодження немає, запросіть запис перед висновком.'],
 ['What if the console is empty?', 'Чому в консолі немає подій?',
 'Check the organization, source, time range and time zone. Find a known event ID in the event log. If it is missing, check the last delivery response in your source. If present, check which fields the rule needs. An empty queue alone cannot confirm that everything is fine.',
 'Перевірте організацію, джерело, період і часовий пояс. Знайдіть відомий ID у журналі подій. Якщо запису немає, перевірте відповідь на останнє надсилання. Якщо він є, звірте потрібні поля правила. Порожня черга сама по собі не гарантує відсутності проблем.'],
 ['Where are records stored and who can review them?', 'Де зберігаються записи й хто може їх читати?',
 'The product runs on your infrastructure. Your administrator manages access by organization and configures retention. Analysts record decisions. Use an auditor account for read-only checks and verify access before inviting reviewers.',
 'Продукт працює у вашій інфраструктурі. Адміністратор керує доступом за організаціями та строками зберігання. Аналітики фіксують рішення. Для читання використовуйте роль аудитора й перевірте доступ перед запрошенням колег.']
];
questions.push(['May I use the ApexQuorum logo, screenshots or source code?', 'Чи можна використовувати логотип, знімки екрана або код ApexQuorum?',
 'You may share links to these pages. For permission to republish screenshots, use our logo or reuse site code, email contact@apexquorum.com with the material and intended use. Public access to the site does not grant a software licence. Legal exceptions and third-party licences still apply.',
 'Ви можете ділитися посиланнями на сторінки. Щоб отримати дозвіл на публікацію знімків, використання логотипа чи коду сайту, напишіть на contact@apexquorum.com та вкажіть матеріал і мету. Доступ до сайту не надає ліцензії на програму. Винятки за законом та ліцензії третіх осіб зберігають силу.']);
pages.faq=head('05 / FAQ','Before you connect a system','Перед підключенням системи','What to send, how to check the results and what a warning means.','Які дані передавати, як звірити результат і що означає сигнал.')+

 questions.map(([a,b,c,d],i)=>`<details><summary>${t(a,b)}</summary><p>${t(c,d)}</p>${i===questions.length-1?link('rights.html','Read the terms of use','Умови використання'):''}</details>`).join('\n');
pages.rights=head('ApexQuorum','Terms of use','Умови використання','You can browse this site, evaluate the product and share links to its pages.','Ви можете переглядати сайт, ознайомлюватися з продуктом і ділитися посиланнями на сторінки.')+
 cards([
 ['Website and brand','Сайт і бренд','The original text, code, graphics, screenshots and logo are reserved to their respective rights holders. Ask for written permission before copying, modifying, publishing or distributing these materials beyond the uses allowed here. Do not imply endorsement or present the ApexQuorum name or logo as your own.','Права на оригінальні тексти, код, графіку, знімки екрана й логотип належать відповідним правовласникам. Для копіювання, зміни, публікації чи поширення поза дозволеними тут межами зверніться по письмовий дозвіл. Не видавайте назву або логотип ApexQuorum за власні й не створюйте враження офіційного схвалення.'],
 ['Software','Програма','The software is offered under a separate agreement. Viewing this site, its source or a product demonstration gives no permission to install, resell or distribute ApexQuorum.','Програму надають за окремою угодою. Перегляд сайту, його коду або демонстрації не надає дозволу встановлювати, перепродавати чи поширювати ApexQuorum.'],
 ['Exceptions','Винятки','These terms preserve uses allowed by law, rights granted under GitHub’s terms for the public repository, and third-party licences. The Luna Obscura font is supplied under the SIL Open Font License 1.1.','Зберігаються права за законом, умови GitHub для публічного репозиторію та ліцензії третіх осіб. Шрифт Luna Obscura поширюється за SIL Open Font License 1.1.']])+
 link('HS_LunaObscura-LICENSE.txt','Font licence','Ліцензія шрифту')+' · <a href="mailto:contact@apexquorum.com">contact@apexquorum.com</a>';
for(const [key,body] of Object.entries(pages)){
 const links=nav.map(([id,en,uk])=>`<a href="${id}.html"${key===id?' aria-current="page"':''}>${t(en,uk)}</a>`).join('\n');
 const title=nav.find(([id])=>id===key)?.[1]||(key==='rights'?'Terms of use':'Sales & inventory checks');
 writeFileSync(key+'.html',`<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title} | ApexQuorum</title>
<link rel="icon" href="apexquorum.svg"><link rel="stylesheet" href="${asset('style.css')}">${body.includes("data-view")?'<script defer src="'+asset('screenshots.js')+'"></script>':''}<script defer src="${asset('app.js')}"></script></head>
<body><header><div class="wrap top">${brand}
<nav id="nav">${links}${pilot}</nav>
<button id="lang" aria-label="English / Українська">UA</button><button id="menu" aria-label="Menu / Меню" aria-controls="nav" aria-expanded="false">☰</button></div></header>
<main class="wrap">${body}
${key==='index'||key==='rights'?'':pilot}</main>
<footer class="wrap">${brand}<div class="rights">© 2026 ApexQuorum · ${t("All rights reserved.","Усі права захищено.")} ${link("rights.html","Terms of use","Умови використання")}</div><a href="mailto:contact@apexquorum.com">contact@apexquorum.com</a></footer>
${body.includes('data-view')?viewer:''}</body></html>\n`);
}
