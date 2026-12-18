// Run node render.mjs after editing copy. The host serves plain HTML.
import {mkdirSync,readFileSync,writeFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
// Invalidate cached assets independently on each static build.
function asset(name) {
  const bytes = readFileSync(name);
  return name + '?v=' + createHash('sha256').update(bytes).digest('hex').slice(0,12);
}
import {productScreenshots} from './screenshots.js';
const nav=[['product-tour','Product Tour','Як це працює'],['use-cases','Use Cases','Сценарії'],['pricing','Pricing','Тарифи'],['faq','FAQ','FAQ']];
const aliases={console:'product-tour',cases:'use-cases',editions:'pricing',benchmarks:'performance-security',rights:'legal'};
const site='https://apexquorum.com';
const route=(lang,key)=>site+'/'+lang+'/'+(key==='index'?'':key);
const esc=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
const logo=readFileSync('apexquorum.svg','utf8').trim().replace('<svg ','<svg class="brand-mark" aria-hidden="true" ');

for(const lang of ['en','uk']){
mkdirSync(lang,{recursive:true});
const t=(en,uk)=>lang==='uk'?uk:en;
const link=(href,en,uk,cls='')=>`<a class="${cls}" href="${href}">${t(en,uk)}</a>`;
const brand=`<a class="brand" href="index.html" aria-label="ApexQuorum">${logo}<span class="brand-name">PEXQUORUM</span></a>`;
const head=(label,en,uk,lead,leadUk)=>`<div class="intro"><small>${label}</small><h1>${t(en,uk)}</h1><p>${t(lead,leadUk)}</p></div>`;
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

const request=link('pricing.html#trial','Try free','Спробувати безкоштовно','primary');
const audit=link('#audit','Check your own process →','Перевірити свої процеси →','secondary');
const contact=`<section class="contact" id="request"><div>
<small>${t('Contact','Зв’язок')}</small><h2>${t('Send a request','Надіслати запит')}</h2>
<p>${t('Tell us what you want to check. We’ll agree on scope and a start date by email.','Опишіть, що потрібно перевірити. Узгодимо обсяг роботи й дату початку поштою.')}</p>
<a href="mailto:contact@apexquorum.com">contact@apexquorum.com</a></div>
<form><label>${t('Request type','Тип запиту')}<select name="topic">
${[['trial','14-day trial','Пробний доступ на 14 днів'],['license','Business licence','Ліцензія Business'],['pilot','Enterprise pilot','Пілот Enterprise'],['audit','Express audit','Експрес-аудит']].map(([v,en,uk])=>`<option value="${v}">${t(en,uk)}</option>`).join('')}
</select></label><label>${t('Company or name','Компанія або ім’я')}<input required maxlength="100" name="company" autocomplete="organization"></label>
<label>${t('Work email','Робоча пошта')}<input required type="email" name="email" autocomplete="email"></label>
<label>${t('Systems and question','Системи й запитання')}<textarea rows="3" required maxlength="500" name="case"></textarea></label>
<p class="disclaimer">${t("Leave out customer details, passwords and raw records.","Не надсилайте особисті дані покупців, паролі чи первинні записи.")}</p>
<button class="primary">${t('Open email draft','Відкрити чернетку листа')} ↗</button><p>${t('Send the draft in your email app.','Надішліть чернетку у своїй поштовій програмі.')}</p></form></section>`;

const auditBlock=`<section class="audit" id="audit"><div><small>${t('Express audit','Експрес-аудит')}</small>
<h2>${t('Where might a loss go unnoticed?','Де можна пропустити втрати?')}</h2>
<p>${t('Request a free review of seven days of sales or stock records. First we agree on the fields and a secure transfer method. We’ll report discrepancies and gaps in the data.','Запросіть безкоштовну перевірку продажів або складських операцій за сім днів. Спочатку узгодимо поля та захищений спосіб передавання. У звіті покажемо розбіжності й прогалини в даних.')}</p></div>
${link('#request','Request express audit','Замовити експрес-аудит','primary topic-audit')}</section>`;
const quiz=`<section class="quiz"><div><small>${t('Self-check','Самоперевірка')}</small><h2>${t('Which processes need a closer look?','Які процеси варто перевірити?')}</h2>
<p>${t('Select what applies to your business. Your answers stay in this browser.','Позначте, що є у вашій компанії. Відповіді залишаються у браузері.')}</p></div>
<div>${[['Manual discounts at checkout','Ручні знижки на касі'],['More than one warehouse','Понад один склад'],['Service accounts or bots','Сервісні акаунти чи боти']].map(([en,uk])=>`<label><input type="checkbox"> ${t(en,uk)}</label>`).join('')}
<p aria-live="polite">${t('Areas to review','Зон для перевірки')} · <strong id="count">0</strong></p>
${link('use-cases.html#audit','Request a free audit →','Запросити безкоштовний аудит →')}</div></section>`;
function feature({screen,file,en,uk},index){
 const [heading,task,check]=t(en,uk);
 const notes=index===0?[
  [60,48,t('The catalog update sits between the orders. Select it to see the evidence.','Між замовленнями видно зміну товару. Виберіть її для перегляду доказів.')],
  [30,61,t('The evidence strip shows how the records match. A shared product ID alone does not prove cause.','Під графіком видно підставу зв’язку. Спільний код товару сам по собі не доводить причину.')]]:[
  [41,53,t('The selected row is the catalog update at 09:13.','Вибрано зміну товару о 09:13.')],
  [69,65,t('Check the operator field. No verified identity was supplied in this example.','Перевірте поле виконавця. Тут підтвердженої особи немає.')]];
 return `<article class="feature"><div class="feature-title"><small>ApexQuorum · ${t('Demo','Демо')}</small><strong>${screen}</strong></div>
 <div class="frame"><div class="chrome" aria-hidden="true">● ● ●　 ApexQuorum / ${screen}</div><div class="shot">
 <button class="screen" type="button" data-view aria-haspopup="dialog"><img src="screenshots/${file}" alt="${esc(heading)}" width="3360" height="1880"></button>
 ${index>1?'':notes.map(([x,y,n],i)=>`<button class="pin" style="left:${x}%;top:${y}%" aria-label="${esc(n)}" aria-pressed="false">${i+1}</button>`).join('')}</div></div>
 <div class="explain"><small>${t('Evidence inspector','Інспектор доказів')}</small><h2>${heading}</h2><p>${task}</p>
 <aside><b>${t('Check the records','Звірте записи')}</b><span class="check" aria-live="polite">${check}</span></aside></div></article>`;
}
const showcase='<section class="showcase" id="demo">'+productScreenshots.map(feature).join('')+'</section>';
const home=`<section class="hero"><div class="pitch"><small>${t('Order & inventory checks','Перевірка замовлень і запасів')}</small>
<h1>${t('Spot pricing and inventory mistakes.','Знаходьте помилки в цінах і складському обліку.')}</h1>
<p>${t('A €120 item sells for €12. ApexQuorum brings the price change and the orders together. Check the time, the staff account on record and the agreed discount.','Товар за 120 € продали за 12 €. ApexQuorum показує зміну ціни поруч із замовленнями. Звірте час, обліковий запис працівника і погоджену знижку.')}</p>

<div class="actions">${link('pricing.html#trial','Try free for 14 days','Спробувати безкоштовно на 14 днів','primary')}${link('product-tour.html','How it works · 2 min','Як це працює · 2 хв','secondary')}</div>
<p class="note">${t('On your server. Trial access is arranged by email.','На вашому сервері. Пробний доступ узгоджуємо поштою.')}</p></div>
${demo}</section>${showcase}${quiz}`;
const cards=items=>`<div class="cards">${items.map(([a,b,c,d])=>`<article><h2>${t(a,b)}</h2><p>${t(c,d)}</p></article>`).join('')}</div>`;
const pages={index:home,

 'use-cases':head(t('Use cases','Сценарії контролю'),'Where can mistakes slip through?','Де можна пропустити помилку?','Compare prices, equipment handovers and automated changes.','Зіставте ціни, видачу обладнання й автоматичні зміни.')+audit+'<div class="cards">'+cases.map(trace).join('')+'</div>'+auditBlock+contact,
 'product-tour':head(t('Product tour','Огляд платформи'),'Follow a price change','Простежте зміну ціни','Select the numbered markers to explore the records. Click either screen for a closer look.','Виберіть номер, щоб розібрати запис. Натисніть на екран для детального перегляду.')+showcase+cards([
['1. Select a case','1. Виберіть справу','Start in the investigation queue. Check the store and time range.','У черзі розслідувань звірте магазин і період.'],
 ['2. Compare records','2. Звірте записи','Open the highlighted event and compare product identifiers, quantities and prices where available.','Відкрийте виділену подію. Звірте доступні ідентифікатори, кількість і ціни.'],
 ['3. Record the decision','3. Запишіть рішення','Leave a comment explaining what you verified and what remains unknown.','Поясніть у коментарі, що підтверджено і чого бракує.']])+link('use-cases.html','Explore use cases →','Переглянути сценарії →'),
'performance-security':head(t('Performance & security','Архітектура та безпека'),'How quickly did events appear?','Як швидко з’явилися події?','One 60-second test on a local installation with a single sender and one organization.','Локальне випробування протягом 60 секунд з одним відправником в одній організації.')+cards([
 ['3,000 / 3,000','3 000 / 3 000','Signed sign-in events received and found in the event log. Ten events every 200 ms.','Підписані події входу прийнято й знайдено в журналі. По 10 подій кожні 200 мс.'],
 ['424 ms','424 мс','Median time from receipt to discovery through the event log API.','Медіана часу від приймання до виявлення через API журналу.'],
 ['791 ms','791 мс','95% of events were found within this time, including the polling interval.','За цей час знайдено 95% подій з урахуванням інтервалу опитування.']])+
 `<p>${t('AMD Ryzen 5 5600X · Docker 29.9.2 · 12 logical CPUs · 15.58 GiB. Polling every 800 ms after each response. The request limit was raised from 120 to 400 per minute. These results exclude browser rendering and completion of checks. Test your own volume before rollout.','AMD Ryzen 5 5600X · Docker 29.9.2 · 12 логічних процесорів · 15,58 ГіБ. Опитування через 800 мс після відповіді. Ліміт підвищено зі 120 до 400 запитів за хвилину. Час показу в браузері та завершення перевірок не вимірювали. До запуску перевірте власне навантаження.')}</p>`+cards([
 ['Deployment','Розгортання','Install on your infrastructure with Docker Compose and configure TLS before connecting sources.','Встановіть систему у своїй інфраструктурі через Docker Compose та налаштуйте TLS перед підключенням джерел.'],
 ['Access and audit','Доступ і аудит','Assign roles per organization. Keep integration keys separate and check export records in the audit log.','Призначайте ролі за організаціями. Зберігайте ключі інтеграцій окремо й контролюйте експорт у журналі аудиту.']])};

const payment=[
 ['When does my trial start?','Коли починається пробний період?','Request access by email. We agree on installation and the start date first. The trial runs for 14 days from that date. There is no automatic charge.','Подайте заявку поштою. Узгодимо встановлення й дату початку. Від цієї дати відраховуємо 14 днів. Автоматичного списання немає.'],
 ['How do I pay?','Як оплатити?','Request a quote before ordering. We confirm the scope, taxes, installation costs and billing period before issuing an invoice. The website does not collect card details.','Запросіть пропозицію. Перед виставленням рахунку узгодимо обсяг, податки, вартість встановлення та період оплати. Сайт не збирає дані карток.'],
 ['Where will our data stay?','Де залишаються наші дані?','The installation runs on your server. Send no records in the request. Agree separately on any sample for an audit.','Система працює на вашому сервері. Не додавайте записи до заявки. Вибірку для аудиту узгоджуйте окремо.']
];
const answer=([a,b,c,d])=>`<details><summary>${t(a,b)}</summary><p>${t(c,d)}</p></details>`;
const plans=[
 ['Starter',99,'trial',t('Small shops · 1–2 locations','Малий бізнес · 1–2 точки'),[t('Up to two source systems','До двох систем'),t('Prices, orders and stock changes','Ціни, замовлення та зміни залишків'),t('Local installation','Локальне встановлення')],t('Request 14 days free','Запросити 14 днів безкоштовно')],
 ['Business',299,'license',t('Retail chains and warehouses','Мережі та склади'),[t('ERP integrations by agreement','Інтеграції з ERP за узгодженням'),t('Evidence Inspector and case reviews','Інспектор доказів і розслідування'),t('Report exports with an audit log','Експорт звітів із журналом аудиту')],t('Request a licence','Оформити ліцензію')],
 ['Enterprise',null,'pilot',t('Large organizations','Великі компанії'),[t('Custom checks and connectors','Індивідуальні перевірки й інтеграції'),t('Named technical contact','Виділений технічний фахівець'),t('Server count and SLA by agreement','Кількість серверів і SLA за угодою')],t('Request a pilot','Замовити пілотне впровадження')]
];
const money=n=>new Intl.NumberFormat(t('en-IE','uk-UA'),{style:'currency',currency:'EUR',maximumFractionDigits:2,minimumFractionDigits:Number.isInteger(n)?0:2}).format(n);
const comparison=[
 [t('Connected systems','Підключені системи'),'1–2',t('By scope','За обсягом'),t('By contract','За договором')],
 [t('Price and order checks','Ціни й замовлення'), '✓','✓','✓'],
 [t('Case reviews','Розслідування'),'✓','✓','✓'],
 [t('Audited exports','Експорт з аудитом'),'—','✓','✓'],
 [t('Custom controls and SLA','Власні правила та SLA'),'—','—',t('By contract','За договором')]
];
pages.pricing=head(t('Pricing','Тарифи та ліцензії'),'Choose a plan for your business','Оберіть тариф для вашої компанії','Indicative prices per organization. We confirm the final terms before installation.','Орієнтовні ціни за організацію. Остаточні умови узгоджуємо до встановлення.')+
`<section id="trial"><p>${t('The free 14-day trial starts on an agreed date after setup. Request it below.','Безкоштовні 14 днів починаються в узгоджену дату після налаштування. Залиште заявку нижче.')}</p>
<div class="billing"><button aria-pressed="true" data-period="month">${t('Monthly','Щомісячно')}</button><button aria-pressed="false" data-period="year">${t('Yearly · save 20%','Щорічно · −20%')}</button></div>
<div class="cards plans" aria-live="polite">${plans.map(([name,price,action,who,items,cta])=>`
<article><small>${who}</small><h2>${name}</h2>
<div class="price">${price?`<span data-price="month">${money(price)} ${t('/ month','/ міс.')}</span><span data-price="year" hidden>${money(price*96/10)} ${t('/ year','/ рік')}</span>`:t('Custom quote','Індивідуально')}</div>
<ul>${items.map(item=>'<li>'+item+'</li>').join('')}</ul><a class="${action==='license'?'primary':'secondary'} topic-${action}" href="#request">${cta}</a></article>`).join('')}</div></section>
<div class="comparison" tabindex="0"><table><caption>${t('Compare plans','Порівняння тарифів')}</caption>
<thead><tr><th>${t('Features','Можливості')}</th><th>Starter</th><th>Business</th><th>Enterprise</th></tr></thead>
<tbody>${comparison.map(([title,...row])=>`<tr><th scope="row">${title}</th>${row.map(cell=>'<td>'+cell+'</td>').join('')}</tr>`).join('')}</tbody></table></div>
${payment.map(answer).join('')}${auditBlock}${contact}`;
const questions=[...payment,
 ['Will a warning stop an order?', 'Чи зупинить сигнал замовлення?',
 'No. ApexQuorum records what happened. Check the order, price history and promotion dates. If you need to cancel a sale, use your store system.',
 'Ні. ApexQuorum фіксує події. Звірте замовлення, історію ціни й дати акції. Для скасування продажу скористайтеся системою магазину.'],
 ['What can we check in a trial?', 'Що перевірити під час пробного періоду?',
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
pages.faq=head('FAQ','Before you connect a system','Перед підключенням системи','What to send, how to check the results and what a warning means.','Які дані передавати, як звірити результат і що означає сигнал.')+

 questions.map(([a,b,c,d],i)=>`<details><summary>${t(a,b)}</summary><p>${t(c,d)}</p>${i===questions.length-1?link('legal.html','Read the terms of use','Умови використання'):''}</details>`).join('\n');
pages.legal=head('ApexQuorum','Terms of use','Умови використання','You can browse this site, evaluate the product and share links to its pages.','Ви можете переглядати сайт, ознайомлюватися з продуктом і ділитися посиланнями на сторінки.')+
 cards([
 ['Website and brand','Сайт і бренд','The original text, code, graphics, screenshots and logo are reserved to their respective rights holders. Ask for written permission before copying, modifying, publishing or distributing these materials beyond the uses allowed here. Do not imply endorsement or present the ApexQuorum name or logo as your own.','Права на оригінальні тексти, код, графіку, знімки екрана й логотип належать відповідним правовласникам. Для копіювання, зміни, публікації чи поширення поза дозволеними тут межами зверніться по письмовий дозвіл. Не видавайте назву або логотип ApexQuorum за власні й не створюйте враження офіційного схвалення.'],
 ['Software','Програма','The software is offered under a separate agreement. Viewing this site, its source or a product demonstration gives no permission to install, resell or distribute ApexQuorum.','Програму надають за окремою угодою. Перегляд сайту, його коду або демонстрації не надає дозволу встановлювати, перепродавати чи поширювати ApexQuorum.'],
 ['Exceptions','Винятки','These terms preserve uses allowed by law, rights granted under GitHub’s terms for the public repository, and third-party licences. The Luna Obscura font is supplied under the SIL Open Font License 1.1.','Зберігаються права за законом, умови GitHub для публічного репозиторію та ліцензії третіх осіб. Шрифт Luna Obscura поширюється за SIL Open Font License 1.1.']])+
 link('HS_LunaObscura-LICENSE.txt','Font licence','Ліцензія шрифту')+' · <a href="mailto:contact@apexquorum.com">contact@apexquorum.com</a>';

const meta={
 index:[t('Order and inventory checks','Контроль замовлень і запасів'),t('Trace a price change between orders and check equipment handovers against approvals.','Звірте зміну ціни між замовленнями та перевірте видачу обладнання за погодженням.')],
 'product-tour':[t('Product Tour','Огляд платформи'),t('Explore the timeline and inspect a store event in SIGNAL.','Перегляньте шкалу часу й відкрийте подію магазину в SIGNAL.')],
 'use-cases':[t('Use Cases','Сценарії контролю'),t('Check price changes, substitutions and automated updates.','Перевірте зміни цін, заміни обладнання й автоматичні оновлення.')],
 pricing:[t('Pricing','Тарифи та ліцензії'),t('Compare Starter, Business and Enterprise plans and request a trial.','Порівняйте Starter, Business і Enterprise та подайте заявку на пробний період.')],
 faq:['FAQ',t('Answers about installation, trials, data and permissions.','Встановлення, пробний доступ, дані й дозволи.')],
 'performance-security':[t('Performance & Security','Архітектура та безпека'),t('Review deployment options, access controls and measured delivery times.','Перегляньте умови розгортання, контроль доступу й виміряний час доставки.')],
 legal:[t('Legal & Compliance','Правова інформація'),t('Website terms, permissions and third-party licences.','Умови використання сайту, дозволи та ліцензії третіх осіб.')]
};
for(const [key,body] of Object.entries(pages)){
 const links=nav.map(([id,en,uk])=>`<a href="${id}.html"${key===id?' aria-current="page"':''}>${t(en,uk)}</a>`).join('\n');
 const [title,description]=meta[key];
 const url=route(lang,key);
 const other=t('uk','en');
 const html=`<!doctype html>
<html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title} | ApexQuorum</title><meta name="description" content="${description}">
<link rel="canonical" href="${url}">
${['en','uk','x-default'].map(code=>`<link rel="alternate" hreflang="${code}" href="${route(code==='uk'?'uk':'en',key)}">`).join('\n')}
<meta property="og:type" content="website"><meta property="og:locale" content="${t('en_GB','uk_UA')}">
<meta property="og:url" content="${url}"><meta property="og:title" content="${title} | ApexQuorum">
<meta property="og:description" content="${description}"><meta property="og:image" content="${site}/screenshots/overview.png">
<link rel="icon" href="${asset('apexquorum.svg')}"><link rel="stylesheet" href="${asset('style.css')}"><script defer src="${asset('app.js')}"></script></head>
<body><header><div class="wrap top">${brand}
<nav id="nav">${links}${link('product-tour.html#demo','Demo','Демо','secondary')}${request}</nav>
<a id="lang" hreflang="${other}" href="../${other}/${key}.html" aria-label="${t('Українська','English')}">${other.toUpperCase()}</a>
<button id="menu" aria-label="${t('Menu','Меню')}" aria-controls="nav" aria-expanded="false">☰</button></div></header>
<main class="wrap">${body}</main>
<footer class="wrap">${brand}<div class="rights">${link('performance-security.html','Performance & Security','Архітектура та безпека')}${link('legal.html','Legal & Compliance','Правова інформація')}<br>© 2026 ApexQuorum · ${t('All rights reserved.','Усі права захищено.')}</div>
<a href="mailto:contact@apexquorum.com">contact@apexquorum.com</a></footer>
${body.includes('data-view')?viewer:''}</body></html>\n`;
 const localized=html.replace(/(src|href)="(screenshots\/|style\.css|app\.js|apexquorum\.svg|HS_Luna)/g,'$1="../$2');
 writeFileSync(lang+'/'+key+'.html',localized);
 if(lang==='en' && key==='index')writeFileSync('index.html',html.replaceAll('../uk/','uk/').replace(/href="(index|product-tour|use-cases|faq|pricing|performance-security|legal)\.html/g,'href="en/$1.html'));
}
}
for(const [old,key] of Object.entries({...aliases,...Object.fromEntries([...nav.map(([id])=>id),'legal','performance-security'].map(id=>[id,id]))})){
 const target='en/'+key+'.html';
 writeFileSync(old+'.html',`<!doctype html><html lang="en"><head><meta charset="utf-8"><title>ApexQuorum</title><link rel="canonical" href="${route('en',key)}"><meta http-equiv="refresh" content="0;url=${target}"></head><body><a href="${target}">ApexQuorum</a></body></html>\n`);
}
