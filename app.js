(() => {
  'use strict';

  const PHOTOS = {
    'exterior-bochka-terrace.webp': { alt: 'Баня-бочка «Бочонок» с террасой, тёмное покрытие', w: 578, h: 578 },
    'exterior-bochka-garden.webp': { alt: 'Круглая баня-бочка «Бочонок» на участке', w: 720, h: 720 },
    'exterior-oval-lake.webp': { alt: 'Овальная баня-бочка «Бочонок» у воды', w: 1024, h: 1024 },
    'exterior-oval-house.webp': { alt: 'Овальная баня-бочка на участке возле дома', w: 600, h: 600 },
    'exterior-bochka-window.webp': { alt: 'Баня-бочка с круглым окном и стеклянной дверью', w: 600, h: 600 },
    'interior-steam-room.webp': { alt: 'Парная бани-бочки: двухуровневые полки и окна', w: 600, h: 600 },
    'interior-steam-benches.webp': { alt: 'Полки парной из ольхи и осины', w: 600, h: 600 },
    'interior-rest-room.webp': { alt: 'Предбанник с лавкой и стеклянной дверью', w: 600, h: 600 },
    'interior-shower.webp': { alt: 'Душевой поддон и бойлер в бане-бочке', w: 600, h: 600 },
    'stove-main.webp': { alt: 'Дровяная печь с каменкой и баком в парной', w: 600, h: 600 },
    'stove-water-tank.webp': { alt: 'Печь и бак из нержавеющей стали внутри бани', w: 1200, h: 1069 },
    'production-workshop.webp': { alt: 'Сборка бани-бочки в производственном цеху', w: 1200, h: 1069 }
  };

  const TYPE_LABELS = { round: 'Круглая', quad: 'Квадро', oval: 'Овал', arch: 'Арка' };

  const MODELS = [
    { id: 'r1', type: 'round', name: '«Бочонок» 2,5 м ЭКОНОМ', rooms: 1, length: '2,5 м', steam: '1,75 м', price: 4890, old: null, image: 'exterior-bochka-garden.webp', equipment: 'standard' },
    { id: 'r2', type: 'round', name: '«Бочонок» 2,5 м', rooms: 1, length: '2,5 м', steam: '1,75 м', price: 5785, old: 6210, image: 'exterior-bochka-terrace.webp', equipment: 'standard' },
    { id: 'r3', type: 'round', name: '«Бочонок» 3 м', rooms: 1, length: '3 м', steam: '2,25 м', price: 6610, old: null, image: 'exterior-bochka-window.webp', equipment: 'standard' },
    { id: 'r4', type: 'round', name: '«Бочонок» 3 м, 2 помещения', rooms: 2, length: '3 м', steam: '1,8 м', price: 8140, old: 8940, image: 'exterior-bochka-garden.webp', equipment: 'standard' },
    { id: 'r5', type: 'round', name: '«Бочонок» 3,5 м, 2 помещения', rooms: 2, length: '3,5 м', steam: '1,8 м', price: 8290, old: 9410, image: 'exterior-bochka-terrace.webp', equipment: 'standard' },
    { id: 'r6', type: 'round', name: '«Бочонок» 4 м, 2 помещения', rooms: 2, length: '4 м', steam: '1,9 м', price: 8590, old: 9790, image: 'exterior-bochka-window.webp', equipment: 'standard' },
    { id: 'r7', type: 'round', name: '«Бочонок» 4,5 м, 2 помещения', rooms: 2, length: '4,5 м', steam: '2,0 м', price: 9250, old: null, image: 'exterior-bochka-garden.webp', equipment: 'standard' },
    { id: 'r8', type: 'round', name: '«Бочонок» 5 м, 2 помещения', rooms: 2, length: '5 м', steam: '2,2 м', price: 9990, old: null, image: 'exterior-bochka-terrace.webp', equipment: 'standard' },
    { id: 'r9', type: 'round', name: '«Бочонок» 5,5 м, 3 помещения', rooms: 3, length: '5,5 м', steam: '2,0 м', price: 10350, old: null, image: 'exterior-bochka-window.webp', equipment: 'standard' },
    { id: 'r10', type: 'round', name: '«Бочонок» 6 м, 3 помещения', rooms: 3, length: '6 м', steam: '2,0 м', price: 11540, old: 13050, image: 'exterior-bochka-garden.webp', equipment: 'standard' },

    { id: 'o1', type: 'oval', name: 'Овало-бочка с козырьком 2,5 x 4 м', rooms: 2, length: '2,5 x 4 м', steam: '1,9 x 1,75 м', price: 10440, old: null, image: 'exterior-oval-lake.webp', equipment: 'standard' },
    { id: 'o2', type: 'oval', name: 'Овало-бочка с террасой 2,5 x 4 м', rooms: 2, length: '2,5 x 4 м', steam: '1,9 x 1,75 м', price: 10840, old: null, image: 'exterior-oval-house.webp', equipment: 'standard' },
    { id: 'o3', type: 'oval', name: 'Овало-бочка с душем 2,5 x 4 м', rooms: 2, length: '2,5 x 4 м', steam: '2,25 x 1,9 м', price: 11270, old: 12870, image: 'exterior-oval-lake.webp', equipment: 'standard' },

    { id: 'q1', type: 'quad', name: 'Квадро-бочка 3 м, 2 помещения', rooms: 2, length: '3 м', steam: '1,8 м', price: 8490, old: null, image: 'interior-steam-room.webp', equipment: 'quad' },
    { id: 'q2', type: 'quad', name: 'Квадро-бочка 3,5 м, 2 помещения', rooms: 2, length: '3,5 м', steam: '1,8 м', price: 8640, old: null, image: 'interior-steam-benches.webp', equipment: 'quad' },
    { id: 'q3', type: 'quad', name: 'Квадро-бочка 4 м, 2 помещения', rooms: 2, length: '4 м', steam: '1,9 м', price: 9540, old: null, image: 'stove-main.webp', equipment: 'quad' },
    { id: 'q4', type: 'quad', name: 'Квадро-бочка 4 м с боковым входом', rooms: 2, length: '4 м', steam: '1,8 м', price: 10190, old: null, image: 'interior-rest-room.webp', equipment: 'quad' },
    { id: 'q5', type: 'quad', name: 'Квадро-бочка 4,5 м, 2 помещения', rooms: 2, length: '4,5 м', steam: '2,1 м', price: 10290, old: null, image: 'interior-shower.webp', equipment: 'quad' },
    { id: 'q6', type: 'quad', name: 'Квадро-бочка 5 м, 2 помещения', rooms: 2, length: '5 м', steam: '2,2 м', price: 11160, old: 12460, image: 'stove-water-tank.webp', equipment: 'quad' },
    { id: 'q7', type: 'quad', name: 'Квадро-бочка 5 м, 3 помещения', rooms: 3, length: '5 м', steam: '1,8 м', price: 12560, old: 14060, image: 'interior-steam-room.webp', equipment: 'quad' },
    { id: 'q8', type: 'quad', name: 'Квадро-бочка 5,5 м, 3 помещения', rooms: 3, length: '5,5 м', steam: '2,0 м', price: 12730, old: 14330, image: 'stove-main.webp', equipment: 'quad' },
    { id: 'q9', type: 'quad', name: 'Квадро-бочка 6 м, 3 помещения', rooms: 3, length: '6 м', steam: '2,0 м', price: 13350, old: 15100, image: 'interior-steam-benches.webp', equipment: 'quad' },
    { id: 'q10', type: 'quad', name: 'Квадро-овал 6 x 4 м, 3 помещения', rooms: 3, length: '6 x 4 м', steam: '2 x 2 м', price: 22810, old: 27330, image: 'exterior-oval-lake.webp', equipment: 'quad' },

    { id: 'a1', type: 'arch', name: 'Арочная баня 4 м, 2 помещения', rooms: 2, length: '4 м', steam: '1,9 м', price: 9990, old: null, image: 'exterior-bochka-window.webp', equipment: 'standard' },
    { id: 'a2', type: 'arch', name: 'Арочная баня 5 м, 3 помещения', rooms: 3, length: '5 м', steam: '1,8 м', price: 12490, old: null, image: 'exterior-bochka-terrace.webp', equipment: 'standard' }
  ];

  const OPTIONS = [
    { id: 'side-entry', name: 'Боковой вход', price: 650 },
    { id: 'stove-out', name: 'Выносная топка', price: 350 },
    { id: 'glass-door', name: 'Стеклянная дверь, матовая', price: 170 },
    { id: 'water', name: 'Подвод холодной воды к баку', price: 200 },
    { id: 'roof-tank', name: 'Бак на крышу с ТЭНами', price: 850 },
    { id: 'boiler', name: 'Бойлер 50 л', price: 750 },
    { id: 'lock', name: 'Врезной замок', price: 60 },
    { id: 'shower-tray', name: 'Душевой поддон', price: 320 },
    { id: 'shower-guard', name: 'Душевой поддон с ограждением', price: 570 },
    { id: 'cast-iron', name: 'Чугунная печь', price: 950 },
    { id: 'stove-guard', name: 'Ограждение печи', price: 100 },
    { id: 'table', name: 'Стол откидной', price: 80 },
    { id: 'benches', name: 'Лавки откидные', price: 170 },
    { id: 'corner-shelf', name: 'Угловая полка', price: 45 },
    { id: 'lamp', name: 'Абажур', price: 30 },
    { id: 'terrace', name: 'Терраса', price: 350 }
  ];

  const ALL_OPTIONS = [
    ['Боковой вход', '+650 BYN'],
    ['Выносная топка', '+350 BYN'],
    ['Фундамент', '+100-300 BYN'],
    ['Стеклянная дверь, матовая', '+170 BYN'],
    ['Подвод холодной воды к баку', '+200 BYN'],
    ['Установка закалённого стекла', '+810-930 BYN'],
    ['Бак на крышу с ТЭНами', '+850 BYN'],
    ['Автоматические замки на обручи', '+60 BYN / обруч'],
    ['Бойлер 50 л', '+750 BYN'],
    ['Установка врезного замка', '+60 BYN'],
    ['Душевой поддон', '+320 BYN'],
    ['Душевой поддон с ограждением', '+570 BYN'],
    ['Чугунная печь', '+950 BYN'],
    ['Ограждение печи', '+100 BYN'],
    ['Стол откидной', '+80 BYN'],
    ['Лавки откидные', '+170 BYN'],
    ['Подспинники', '+100 BYN / помещение'],
    ['Угловая полка', '+45 BYN'],
    ['Абажур', '+30 BYN'],
    ['Ретро-проводка', '+8 BYN / п. м'],
    ['Обжиг', '+90-150 BYN'],
    ['Терраса', '+350 BYN']
  ];

  const EQUIPMENT = {
    standard: [
      'Основание из бруса 100x100, антисептик и пропитка в 2 слоя',
      'Корпус из ели технической сушки, влажность 10-14%',
      'Наружная обработка Pinotex / Vidaron в 2 слоя',
      'В парной: 2 полка и трап, печь на дровах или электрическая, бак из нержавеющей стали, дымоход в сборе, минерит за печью и под ней',
      'Комплект вентиляции, открывающееся окно 400x300, слив в полу, дверь, светильник',
      'Обручи из нержавеющей стали с регулируемыми замками',
      'Внутренняя обработка защитным составом',
      'Кровля из гибкой черепицы, цвет на выбор',
      'Ступенька'
    ],
    quad: [
      'Основание из бруса 100x100',
      'Отборная хвоя, просушенная до 8% влажности',
      'Обработка защитными составами в 2 слоя',
      'Двухуровневый полок в парной',
      'Дровяная печь с дымоходом и баком 55 л',
      'Камни габбро-диабаз 60 кг',
      'Минерит за печью и под ней',
      'Регулируемая вентиляция',
      'Крыша из гибкой кровли',
      'Комбинированная дверь дерево + стекло с ручками и наличниками на каждое помещение',
      'Обручи из нержавеющей стали с регулируемыми замками',
      'Комплект освещения и электрики'
    ]
  };

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const money = (n) => new Intl.NumberFormat('ru-RU').format(Math.round(n));
  const plural = (n, one, few, many) => {
    const m10 = n % 10, m100 = n % 100;
    if (m10 === 1 && m100 !== 11) return one;
    if (m10 >= 2 && m10 <= 4 && (m100 < 10 || m100 >= 20)) return few;
    return many;
  };

  const state = {
    type: null,
    model: null,
    options: new Set(),
    payment: 'full',
    step: 1,
    leadDone: false
  };

  const getModel = (id) => MODELS.find((m) => m.id === id) || null;
  const minPrice = (type) => Math.min(...MODELS.filter((m) => m.type === type).map((m) => m.price));
  const optionsTotal = () => OPTIONS.filter((o) => state.options.has(o.id)).reduce((sum, o) => sum + o.price, 0);
  const basePrice = () => (state.model ? getModel(state.model).price : 0);
  const totalPrice = () => basePrice() + optionsTotal();

  const paymentLabel = (p = state.payment) => ({
    full: 'Полная оплата',
    installment: 'Рассрочка 6 месяцев',
    credit: 'Кредит 4% до 3 лет'
  }[p]);

  const monthlyPayment = () => {
    const total = totalPrice();
    if (!total || state.payment === 'full') return 0;
    if (state.payment === 'installment') return Math.round(total / 6);
    const r = 0.04 / 12;
    const months = 36;
    return Math.round(total * r / (1 - Math.pow(1 + r, -months)));
  };

  /* ---------- Catalog ---------- */

  const catalogGrid = $('#catalogGrid');
  const filterButtons = $$('.filter-btn');
  const catalogMore = $('#catalogMore');
  const catalogCount = $('#catalogCount');
  const showAllBtn = $('#showAllBtn');
  const FEATURED = ['r1', 'r2', 'r4', 'r10', 'o2', 'o3', 'q3', 'q6', 'q9', 'q10', 'a1', 'a2'];
  let catalogFilter = 'all';
  let catalogShowAll = false;

  function cardHTML(model) {
    const photo = PHOTOS[model.image];
    const discount = model.old ? model.old - model.price : 0;
    return `
      <article class="card" data-type="${model.type}">
        <div class="card-media">
          <img src="./assets/${model.image}" alt="${photo.alt}" width="${photo.w}" height="${photo.h}" loading="lazy" decoding="async">
          <span class="card-type">${TYPE_LABELS[model.type]}</span>
        </div>
        <div class="card-body">
          <h3 class="card-title">${model.name}</h3>
          <p class="card-specs">${model.rooms} ${plural(model.rooms, 'помещение', 'помещения', 'помещений')} · длина ${model.length} · парная ${model.steam}</p>
          <div class="card-price">
            <span class="price-now">${money(model.price)} <small>BYN</small></span>
            ${model.old ? `<span class="old-price">${money(model.old)} BYN</span><span class="save-badge">Выгода ${money(discount)} BYN</span>` : ''}
          </div>
          <button class="btn btn-outline card-btn" type="button" data-model="${model.id}">Комплектация и опции</button>
        </div>
      </article>`;
  }

  function renderCatalog(filter = catalogFilter, showAll = catalogShowAll) {
    catalogFilter = filter;
    catalogShowAll = showAll;
    let list;
    if (filter === 'all') {
      list = showAll ? MODELS : MODELS.filter((m) => FEATURED.includes(m.id));
    } else {
      list = MODELS.filter((m) => m.type === filter);
    }
    catalogGrid.innerHTML = list.map(cardHTML).join('');
    $$('.card-btn', catalogGrid).forEach((btn) => {
      btn.addEventListener('click', () => openModal(btn.dataset.model));
    });

    if (filter === 'all') {
      catalogMore.hidden = false;
      catalogCount.textContent = showAll
        ? 'Показаны все 25 моделей каталога'
        : 'Показаны 12 ходовых моделей из 25';
      showAllBtn.textContent = showAll ? 'Свернуть до ходовых моделей' : 'Показать все 25 моделей';
    } else {
      catalogMore.hidden = true;
    }
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterButtons.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      renderCatalog(btn.dataset.filter, false);
    });
  });

  showAllBtn.addEventListener('click', () => {
    renderCatalog('all', !catalogShowAll);
  });

  /* ---------- Equipment modal ---------- */

  const modal = $('#equipmentModal');
  const modalCard = $('.modal-card', modal);
  let modalModelId = null;
  let lastFocused = null;

  function openModal(id) {
    const model = getModel(id);
    if (!model) return;
    modalModelId = id;
    lastFocused = document.activeElement;
    $('#modalType').textContent = TYPE_LABELS[model.type];
    $('#modalTitle').textContent = model.name;
    $('#modalPrice').innerHTML = `${money(model.price)} <small>BYN</small>${model.old ? ` <span class="old-price">${money(model.old)} BYN</span>` : ''}`;
    $('#modalList').innerHTML = EQUIPMENT[model.equipment].map((item) => `<li>${item}</li>`).join('');
    $('#modalOptions').innerHTML = ALL_OPTIONS.map(([name, price]) => `<li><span>${name}</span><b>${price}</b></li>`).join('');
    $('#modalNote').textContent = 'Козырёк 0,5 м указан в характеристиках 17 из 25 моделей, для остальных уточняется при заказе. Печь: дровяная Grill\'D Aurora mini / Везувий / Теплодар или электрическая.';
    modal.hidden = false;
    document.body.classList.add('modal-open');
    requestAnimationFrame(() => modalCard.focus());
  }

  function closeModal() {
    modal.hidden = true;
    document.body.classList.remove('modal-open');
    if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
  }

  $$('[data-modal-close]', modal).forEach((el) => el.addEventListener('click', closeModal));

  modal.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal();
      return;
    }
    if (e.key !== 'Tab') return;
    const focusables = $$('button, a[href], input, [tabindex]:not([tabindex="-1"])', modalCard)
      .filter((el) => !el.disabled && el.offsetParent !== null);
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  });

  $('#modalChoose').addEventListener('click', () => {
    const model = getModel(modalModelId);
    if (!model) return;
    state.type = model.type;
    state.model = model.id;
    state.leadDone = false;
    state.step = 3;
    renderTypeButtons();
    renderModelList();
    closeModal();
    renderStep();
    scrollToQuiz();
  });

  /* ---------- Quiz ---------- */

  const typeGrid = $('#typeGrid');
  const modelList = $('#modelList');
  const optionsGrid = $('#optionsGrid');
  const paymentGrid = $('#paymentGrid');
  const quizNext = $('#quizNext');
  const quizBack = $('#quizBack');
  const quizNav = $('#quizNav');
  const quizError = $('#quizError');
  const panels = $$('[data-step-panel]');

  function renderTypeButtons() {
    $$('.type-btn', typeGrid).forEach((btn) => {
      const on = btn.dataset.type === state.type;
      btn.classList.toggle('is-selected', on);
      btn.setAttribute('aria-checked', String(on));
    });
  }

  function renderModelList() {
    if (!state.type) {
      modelList.innerHTML = '';
      return;
    }
    const list = MODELS.filter((m) => m.type === state.type);
    modelList.innerHTML = list.map((m) => `
      <button class="model-btn${state.model === m.id ? ' is-selected' : ''}" type="button" role="radio" aria-checked="${state.model === m.id}" data-model="${m.id}">
        <span class="radio-dot" aria-hidden="true"></span>
        <span>
          <span class="m-name">${m.name}</span>
          <span class="m-meta">${m.rooms} ${plural(m.rooms, 'помещение', 'помещения', 'помещений')} · парная ${m.steam}</span>
        </span>
        <span class="m-price">${money(m.price)} BYN</span>
      </button>`).join('');
    $$('.model-btn', modelList).forEach((btn) => {
      btn.addEventListener('click', () => {
        state.model = btn.dataset.model;
        state.leadDone = false;
        $$('.model-btn', modelList).forEach((b) => {
          const on = b.dataset.model === state.model;
          b.classList.toggle('is-selected', on);
          b.setAttribute('aria-checked', String(on));
        });
        updateTotal();
        updateNextState();
        clearError();
      });
    });
  }

  function renderOptions() {
    optionsGrid.innerHTML = OPTIONS.map((o) => `
      <button class="option-btn${state.options.has(o.id) ? ' is-selected' : ''}" type="button" role="checkbox" aria-checked="${state.options.has(o.id)}" data-option="${o.id}">
        <span class="check-box" aria-hidden="true"></span>
        <span class="o-name">${o.name}</span>
        <span class="o-price">+${money(o.price)} BYN</span>
      </button>`).join('');
    $$('.option-btn', optionsGrid).forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.option;
        if (state.options.has(id)) state.options.delete(id);
        else state.options.add(id);
        const on = state.options.has(id);
        btn.classList.toggle('is-selected', on);
        btn.setAttribute('aria-checked', String(on));
        updateTotal();
        renderSummary();
      });
    });
  }

  function renderPayment() {
    $$('.payment-btn', paymentGrid).forEach((btn) => {
      const on = btn.dataset.payment === state.payment;
      btn.classList.toggle('is-selected', on);
      btn.setAttribute('aria-checked', String(on));
    });
  }

  function updateTotal() {
    const el = $('#quizTotal');
    if (state.model) {
      el.textContent = `${money(totalPrice())} BYN`;
    } else if (state.type) {
      el.textContent = `от ${money(minPrice(state.type))} BYN`;
    } else {
      el.textContent = 'от 4 890 BYN';
    }
    renderSummary();
  }

  function updateNextState() {
    let disabled = false;
    if (state.step === 1) disabled = !state.type;
    if (state.step === 2) disabled = !state.model;
    quizNext.disabled = disabled;
    quizNext.classList.toggle('is-disabled', disabled);
  }

  function renderSummary() {
    const box = $('#summaryCard');
    if (!state.model) {
      box.innerHTML = '<p class="quiz-hint">Выберите модель, чтобы увидеть смету.</p>';
      return;
    }
    const model = getModel(state.model);
    const opt = optionsTotal();
    const total = totalPrice();
    const monthly = monthlyPayment();
    const paymentBlock = state.payment === 'full'
      ? '<div class="summary-pay">Оплата при отгрузке<strong>Без ежемесячного платежа</strong></div>'
      : `<div class="summary-pay">${paymentLabel()}<strong>≈ ${money(monthly)} BYN/мес</strong></div>`;
    box.innerHTML = `
      <div class="summary-row"><span>Модель</span><b>${model.name}</b></div>
      <div class="summary-row"><span>Базовая цена</span><b>${money(model.price)} BYN</b></div>
      <div class="summary-row"><span>Доп. опции</span><b>${opt ? `+${money(opt)} BYN` : 'не выбраны'}</b></div>
      <div class="summary-row is-total"><span>Итого</span><b>${money(total)} BYN</b></div>
      ${paymentBlock}
      <p class="summary-note">Платёж по кредиту или рассрочке предварительный. Точную сумму банк подтвердит при оформлении.</p>`;
  }

  function scrollToQuiz() {
    const top = $('#quiz').offsetTop - 8;
    window.scrollTo({ top, behavior: 'smooth' });
  }

  function clearError() {
    quizError.hidden = true;
    quizError.textContent = '';
  }

  function showError(text) {
    quizError.textContent = text;
    quizError.hidden = false;
  }

  function renderStep() {
    panels.forEach((p) => {
      p.hidden = Number(p.dataset.stepPanel) !== state.step;
    });
    $$('.quiz-progress .bar').forEach((bar, i) => {
      bar.classList.toggle('is-done', i < state.step);
    });
    const labels = {
      1: 'Шаг 1 из 4 · Форма бани',
      2: 'Шаг 2 из 4 · Размер',
      3: 'Шаг 3 из 4 · Опции и оплата',
      4: 'Шаг 4 из 4 · Расчёт'
    };
    $('#quizStepLabel').textContent = labels[state.step];
    quizBack.hidden = state.step === 1 || state.leadDone;
    quizNext.hidden = state.leadDone;
    quizNext.textContent = state.step === 4 ? 'Получить расчёт' : 'Далее';
    quizNav.classList.toggle('is-single', state.step === 1 || state.leadDone);
    quizNav.hidden = state.leadDone;
    renderPayment();
    updateTotal();
    updateNextState();
    clearError();
  }

  function goNext() {
    if (state.step === 1) {
      if (!state.type) return showError('Выберите форму бани');
      state.step = 2;
      renderModelList();
    } else if (state.step === 2) {
      if (!state.model) return showError('Выберите модель и длину');
      state.step = 3;
    } else if (state.step === 3) {
      state.step = 4;
    } else if (state.step === 4) {
      submitLead();
      return;
    }
    renderStep();
    scrollToQuiz();
  }

  function goBack() {
    if (state.step <= 1) return;
    if (state.step === 4 && state.leadDone) return;
    state.step -= 1;
    renderStep();
    scrollToQuiz();
  }

  $$('.type-btn', typeGrid).forEach((btn) => {
    btn.addEventListener('click', () => {
      state.type = btn.dataset.type;
      state.model = null;
      state.leadDone = false;
      renderTypeButtons();
      renderModelList();
      updateTotal();
      updateNextState();
      clearError();
    });
  });

  $$('.payment-btn', paymentGrid).forEach((btn) => {
    btn.addEventListener('click', () => {
      state.payment = btn.dataset.payment;
      renderPayment();
      renderSummary();
    });
  });

  quizNext.addEventListener('click', goNext);
  quizBack.addEventListener('click', goBack);

  /* ---------- Lead form ---------- */

  const leadForm = $('#leadForm');
  const successWrap = $('#successWrap');
  const nameInput = $('#leadName');
  const phoneInput = $('#leadPhone');
  const consent = $('#consent');

  function normalizePhone(value) {
    let digits = value.replace(/\D/g, '');
    if (digits.length === 11 && digits.startsWith('80')) digits = '375' + digits.slice(2);
    return digits;
  }

  function setFieldError(input, errorEl, invalid) {
    const field = input.closest('.field');
    if (field) field.classList.toggle('is-invalid', invalid);
    errorEl.hidden = !invalid;
    input.setAttribute('aria-invalid', String(invalid));
  }

  function submitLead() {
    if (!state.model) return showError('Выберите модель бани');
    const name = nameInput.value.trim();
    const digits = normalizePhone(phoneInput.value);
    const phoneOk = /^375(25|29|33|44)\d{7}$/.test(digits);
    const nameOk = name.length >= 2;
    setFieldError(nameInput, $('#nameError'), !nameOk);
    setFieldError(phoneInput, $('#phoneError'), !phoneOk);
    $('#consentError').hidden = consent.checked;
    clearError();

    if (!nameOk || !phoneOk || !consent.checked) {
      if (!nameOk) nameInput.focus();
      else if (!phoneOk) phoneInput.focus();
      else consent.focus();
      return;
    }

    state.leadDone = true;
    leadForm.hidden = true;
    successWrap.hidden = false;
    quizNav.hidden = true;
    quizBack.hidden = true;
    quizNext.hidden = true;

    const model = getModel(state.model);
    const channel = $('input[name="channel"]:checked').value;
    const total = totalPrice();
    const payment = state.payment === 'full'
      ? 'Полная оплата'
      : `${paymentLabel()}, около ${money(monthlyPayment())} BYN/мес`;
    $('#successText').innerHTML = `${name}, ваш расчёт: <b>${model.name}</b>, <b>${money(total)} BYN</b>. ${payment}.<br>Отправьте расчёт в ${channel} или позвоните, чтобы уточнить детали и сроки.`;
    successWrap.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  nameInput.addEventListener('input', () => setFieldError(nameInput, $('#nameError'), false));
  phoneInput.addEventListener('input', () => setFieldError(phoneInput, $('#phoneError'), false));
  consent.addEventListener('change', () => { $('#consentError').hidden = consent.checked; });

  leadForm.addEventListener('submit', (e) => {
    e.preventDefault();
    submitLead();
  });

  $('#resetQuiz').addEventListener('click', () => {
    state.leadDone = false;
    state.step = 1;
    leadForm.hidden = false;
    successWrap.hidden = true;
    quizNav.hidden = false;
    leadForm.reset();
    setFieldError(nameInput, $('#nameError'), false);
    setFieldError(phoneInput, $('#phoneError'), false);
    $('#consentError').hidden = true;
    state.options.clear();
    state.payment = 'full';
    renderOptions();
    renderPayment();
    renderStep();
    scrollToQuiz();
  });

  /* ---------- Init ---------- */

  renderCatalog('all');
  renderTypeButtons();
  renderOptions();
  renderPayment();
  renderStep();
})();
