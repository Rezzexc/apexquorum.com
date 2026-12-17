const scenes = {
  asset: {
    lanes: ["Helpdesk / Zammad", "Approval Gate", "Inventory / ERP"],
    pos: [16, 50, 84],
    tag: "CCM-A01 · DIVERGENCE",
    notes: [
      "14:02:10 · Ticket #4012 opened by user_19 for Laptop NB-007",
      "14:08:44 · Supervisor approved Asset #7 in Approval API",
      "14:15:03 · Divergence: Operator issued Asset #8 instead of approved Asset #7"
    ]
  },
  price: {
    lanes: ["Catalog / 1C", "Storefront API", "Order Checkout"],
    pos: [18, 52, 82],
    tag: "CCM-P01a · PRICE DROP",
    notes: [
      "20:20:21.690 · SKU-109 price dropped from $1,200 to $780 (-35%)",
      "20:20:21.703 · Order #8841 placed at discounted price",
      "20:20:21.718 · Price restored to $1,200 · Margin leak flagged"
    ]
  },
  agent: {
    lanes: ["AI Agent Bot", "Policy Gate", "ERP Write API"],
    pos: [15, 48, 85],
    tag: "CCM-P03 · AGENT BURST",
    notes: [
      "03:14:01 · Service account agent-bot-01 initiated batch session",
      "03:14:04 · Bypassed manual approval threshold (14 SKUs)",
      "03:14:09 · Critical alert dispatched to Telegram security channel"
    ]
  }
};

let currentScene = "asset";
const n1 = document.getElementById("node1");
const n2 = document.getElementById("node2");
const n3 = document.getElementById("node3");
const line1 = document.getElementById("line1");
const line2 = document.getElementById("line2");
const pulseDot = document.getElementById("pulse-dot");
const evidenceEl = document.getElementById("evidence-text");

function selectNode(idx) {
  [n1, n2, n3].forEach((n, i) => n.classList.toggle("active-node", i === idx));
  evidenceEl.textContent = scenes[currentScene].notes[idx];
}

function loadScene(key) {
  currentScene = key;
  const s = scenes[key];
  document.getElementById("lane1-name").textContent = s.lanes[0];
  document.getElementById("lane2-name").textContent = s.lanes[1];
  document.getElementById("lane3-name").textContent = s.lanes[2];
  n1.style.left = s.pos[0] + "%";
  n2.style.left = s.pos[1] + "%";
  n3.style.left = s.pos[2] + "%";
  line1.setAttribute("x1", s.pos[0] * 4);
  line1.setAttribute("x2", s.pos[1] * 4);
  line2.setAttribute("x1", s.pos[1] * 4);
  line2.setAttribute("x2", s.pos[2] * 4);
  document.getElementById("scene-tag").textContent = s.tag;
  selectNode(2);
}

// Animate glowing packet moving along trace lines
let progress = 0;
function animatePacket() {
  const s = scenes[currentScene];
  const x1 = s.pos[0] * 4, y1 = 23;
  const x2 = s.pos[1] * 4, y2 = 69;
  const x3 = s.pos[2] * 4, y3 = 115;

  progress += 0.008;
  if (progress > 1) progress = 0;

  let cx, cy;
  if (progress < 0.5) {
    const t = progress * 2;
    cx = x1 + (x2 - x1) * t;
    cy = y1 + (y2 - y1) * t;
    pulseDot.setAttribute("fill", "#38bdf8");
  } else {
    const t = (progress - 0.5) * 2;
    cx = x2 + (x3 - x2) * t;
    cy = y2 + (y3 - y2) * t;
    pulseDot.setAttribute("fill", "#f59e0b");
  }
  pulseDot.setAttribute("cx", cx.toFixed(1));
  pulseDot.setAttribute("cy", cy.toFixed(1));
  requestAnimationFrame(animatePacket);
}
requestAnimationFrame(animatePacket);

document.querySelectorAll(".tab-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    progress = 0;
    loadScene(btn.dataset.scene);
  });
});

[n1, n2, n3].forEach((node, idx) => node.addEventListener("click", () => selectNode(idx)));

// Mobile menu toggle
const menuBtn = document.getElementById("menu-btn");
const mainNav = document.getElementById("main-nav");
menuBtn.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(isOpen));
});
mainNav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  });
});

// Native Fullscreen Image Viewer with 100% -> 80% -> 60% -> 40% -> 20% steps
const viewer = document.getElementById("img-viewer");
const openViewerBtn = document.getElementById("open-viewer");
const closeViewerBtn = document.getElementById("close-viewer");
const toggleZoomBtn = document.getElementById("toggle-zoom");
const viewerStage = document.getElementById("viewer-stage");
const viewerImg = document.getElementById("viewer-img");

if (viewer && openViewerBtn && viewerImg) {
  const scales = [100, 80, 60, 40, 20];
  let scaleIndex = 0;

  function applyScale(idx) {
    scaleIndex = idx;
    const pct = scales[scaleIndex];
    toggleZoomBtn.textContent = pct + "%";
    toggleZoomBtn.classList.toggle("active", pct !== 100);

    if (pct === 100) {
      viewerImg.style.width = "";
      viewerImg.style.maxWidth = "100%";
      viewerImg.style.maxHeight = "100%";
    } else {
      viewerImg.style.maxWidth = "none";
      viewerImg.style.maxHeight = "none";
      viewerImg.style.width = pct + "%";
    }
  }

  openViewerBtn.addEventListener("click", () => {
    applyScale(0);
    viewer.showModal();
  });

  closeViewerBtn.addEventListener("click", () => viewer.close());

  viewer.addEventListener("click", (e) => {
    if (e.target === viewer) viewer.close();
  });

  function cycleScale() {
    applyScale((scaleIndex + 1) % scales.length);
  }

  toggleZoomBtn.addEventListener("click", cycleScale);
  viewerStage.addEventListener("click", cycleScale);
}
// Scroll reveal
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

// Pilot form handler
document.getElementById("pilot-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("f-name").value;
  const contact = document.getElementById("f-contact").value;
  const stack = document.getElementById("f-stack").value;
  const subject = encodeURIComponent("ApexQuorum Pilot Request — " + name);
  const body = encodeURIComponent("Name/Company: " + name + "\nContact: " + contact + "\nSystems: " + stack);
  window.location.href = "mailto:contact@apexquorum.com" + subject + "&body=" + body;
  document.getElementById("form-note").textContent = "Opening your mail client to send request to contact@apexquorum.com...";
});

// Bilingual toggle (EN / UK)
const dict = {
  uk: {
    nav_problem: "Проблема",
    nav_preview: "Консоль",
    nav_bench: "Показники",
    nav_editions: "Редакції",
    nav_faq: "Питання",
    nav_pilot: "Запит на пілот",
    hero_badge: "ON-PREMISES · DOCKER COMPOSE · DETERMINISTIC CCM + ML",
    hero_title: "Виявляйте приховані втрати маржі та міжсистемні збої процесів.",
    hero_lead: "Звичайні API-логи показують HTTP 200, поки ціни падають перед оформленням, активи видають без погодження, а боти перевищують ліміти. ApexQuorum склеює події з ERP, Helpdesk та Web API у доказові ланцюжки.",
    cta_pilot: "Замовити пілот на 14 днів",
    cta_editions: "Обрати редакцію",
    sim_hint: "Інтерактивний прев'ю-стенд: перемикайте сценарії вище або клікайте по точках на доріжках.",
    prob_eye: "СЛІПА ЗОНА",
    prob_title: "Кожен сервіс пише свій лог. Ніхто не контролює стики між ними.",
    p1_h: "Маніпуляції ціною перед замовленням",
    p1_p: "Ціна в каталозі падає на 35% на 12 секунд під конкретне замовлення, а потім повертається назад. Обидва сервіси звітують про штатну роботу.",
    p2_h: "Видача без погодження та дроблення списань",
    p2_p: "Обладнання видається зі складу з іншим серійним номером, або списання дробиться на кілька операцій трохи нижче порогу погодження.",
    p3_h: "Неконтрольовані скрипти та ШІ-агенти",
    p3_p: "Сервісні акаунти чи автономні агенти виконують масові зміни або обходять етап погодження без спрацювання класичного моніторингу.",
    prev_eye: "ПУЛЬТ ОПЕРАТОРА",
    prev_title: "Причинний ланцюжок, черга перевірок та жива телеметрія на одному екрані",
    zoom_hint: "Натисніть, щоб відкрити на весь екран ↗",
    bench_eye: "ПЕРЕВІРЕНА АРХІТЕКТУРА",
    bench_title: "Створено для доказової точності та мінімального навантаження",
    b1: "Бізнес-контролів CCM для цін, активів, погоджень та повернень",
    b2: "Модульних, інтеграційних, Python та браузерних тестів пройдено",
    b3: "Пікове споживання RAM аналітичного Worker при 50 подіях/с",
    b4: "ПДн покупців відсікаються на вході; ізоляція PostgreSQL RLS",
    ed_eye: "ЛІЦЕНЗУВАННЯ ТА РЕДАКЦІЇ",
    ed_title: "Автономні пакети на базі єдиного ядра",
    ed1_p: "Для невеликих команд: до 2 підключених АІС, базові контролі цін і активів, Divergence Field, простір SIGNAL та зберігання до 30 днів.",
    ed1_l1: "Запуск однією командою Docker Compose",
    ed1_l2: "Базові правила CCM та кореляція ланцюжків",
    ed1_l3: "Ізоляція організацій через PostgreSQL RLS",
    ed2_p: "Повний міжсистемний аудит: безліміт систем, усі 8 контролів CCM, калібрування ML, пакетний аудит за 90 днів, Telegram та роль Аудитора.",
    ed2_l1: "Усі 8 правил CCM + винятки планових робіт",
    ed2_l2: "Калібрування моделей та консенсус-режим MAGI",
    ed2_l3: "Сповіщення в Telegram та експорт звітів з аудитом",
    ed3_p: "Попередньо налаштовані пакети правил для захисту маржі E-Commerce або аудиту автономних ШІ-агентів та сервісних акаунтів.",
    ed3_l1: "Готові профілі 1C/BAS, Shopify та AI Agent",
    ed3_l2: "Адаптація порогів та супровід впровадження",
    ed3_l3: "Доступний формат разового ретроспективного аудиту",
    faq_eye: "ПИТАННЯ ТА ГАРАНТІЇ",
    faq_title: "Часті запитання",
    q1: "Чи не сповільнить і не заблокує ApexQuorum роботу нашої 1С чи магазину?",
    a1: "Ні. Події надходять асинхронно через підписані вебхуки або адаптери. Система працює виключно в режимі аудиту з участю людини й ніколи не блокує замовлення чи операції автоматично.",
    q2: "Чи залишають логи або персональні дані клієнтів наш сервер?",
    a2: "Ніколи. ApexQuorum розгортається на 100% у вашому контурі Docker Compose. Персональні дані кінцевих покупців (ПІБ, телефони, email, картки) обрізаються на вході.",
    q3: "Як підключити систему, якої немає в готових шаблонах?",
    a3: "Окрім готових профілів для 1C / BAS, Jira, Odoo ERP, Shopify / WooCommerce та Keycloak, будь-яка система може надсилати події через універсальний HMAC-підписаний HTTP Collector.",
    q4: "Чи можна протестувати систему без встановлення на робочий сервер?",
    a4: "Так. У межах 14-денного пілоту ми можемо провести разовий ретроспективний аудит на знеособленій вигрузці за 7–14 днів в ізольованому контейнері.",
    p_eye: "ПОЧАТОК РОБОТИ",
    p_title: "Замовте 14-денний пілот або історичний аудит",
    p_desc: "Перевірте ApexQuorum на знеособленій вигрузці за 7–14 днів або в ізольованому Docker-контейнері без втручання у роботу ваших систем.",
    p_btn: "Надіслати запит на пілот"
  }
};

const orig = {};
document.querySelectorAll("[data-i18n]").forEach(el => { orig[el.dataset.i18n] = el.textContent; });
let lang = "en";
document.getElementById("lang-btn").addEventListener("click", () => {
  lang = lang === "en" ? "uk" : "en";
  document.getElementById("lang-btn").textContent = lang === "en" ? "UK" : "EN";
  document.querySelectorAll("[data-i18n]").forEach(el => {
    el.textContent = lang === "uk" ? dict.uk[el.dataset.i18n] : orig[el.dataset.i18n];
  });
});
