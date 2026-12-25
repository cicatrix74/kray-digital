(function initDocGeneratorApp() {
  'use strict';

  const TPL = window.DocTemplates;
  if (!TPL) return;

  const KEYS = {
    profiles: 'kray_docgen_profiles_v1',
    clients: 'kray_docgen_clients_v1',
    archive: 'kray_docgen_archive_v1',
    settings: 'kray_docgen_settings_v1',
    draft: 'kray_docgen_draft_v2',
  };

  function todayIso(offsetDays = 0) {
    const d = new Date();
    d.setDate(d.getDate() + offsetDays);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function uid(prefix = 'id') {
    return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
  }

  function defaultCompany() {
    return {
      id: uid('comp'),
      type: 'ТОВ',
      name: 'ТОВ «КРАЙ СЕРВІС ГРУП»',
      edrpou: '41258362',
      ipn: '',
      taxStatus: 'Платник єдиного податку 3 групи (5%), неплатник ПДВ',
      iban: 'UA74 3052 9900 0002 6007 2335 6600 1',
      bank: 'АТ КБ «ПРИВАТБАНК»',
      mfo: '305299',
      address: '49000, м. Дніпро, просп. Дмитра Яворницького, 50, оф. 304',
      phone: '+380 (67) 555-12-34',
      email: 'info@company.ua',
      web: '',
      directorTitle: 'Директор',
      directorName: 'Сидоренко Віктор Миколайович',
      accountantTitle: 'Головний бухгалтер',
      accountantName: 'Іванова Тетяна Павлівна',
      logo: '',
      stamp: '',
      signature: '',
    };
  }

  function defaultClients() {
    return [
      {
        id: uid('cli'),
        name: 'ФОП Петренко Олександр Іванович',
        edrpou: '3124508916',
        ipn: '',
        iban: 'UA14 3223 1300 0002 6004 0000 1234 5',
        bank: 'АТ «Укрексімбанк»',
        address: '01001, м. Київ, вул. Хрещатик, 22, оф. 12',
        phone: '+380 (50) 321-45-67',
        email: 'petrenko@example.ua',
        directorName: 'Петренко Олександр Іванович',
      },
    ];
  }

  function defaultDoc() {
    return {
      docType: 'invoice',
      number: '0001',
      date: todayIso(0),
      dueDate: todayIso(5),
      basis: 'Договір про надання послуг № 12/2026 від 01.12.2026',
      currency: 'UAH',
      vatRate: '0',
      discount: '0',
      notes: 'Рахунок дійсний до сплати протягом 5 банківських днів. Оплата даного рахунку означає згоду з умовами поставки.',
      // TTN (Form 1-TN, Order No. 1332 of 14.11.2024)
      ttnPlaceIssue: 'м. Дніпро',
      ttnPlaceLoad: '49000, м. Дніпро, вул. Робоча, 15, склад № 1',
      ttnPlaceUnload: '01001, м. Київ, вул. Хрещатик, 22, офіс 12',
      ttnCarrier: 'ТОВ «ТрансЛогістик Україна»',
      ttnCarrierCode: '39045122',
      ttnVehicle: 'MAN TGX 18.440, тентований, AE 1234 BK',
      ttnTrailer: 'Schmitz SKO 24, напівпричіп, AE 5678 XX',
      ttnLength: '16,50',
      ttnWidth: '2,55',
      ttnHeight: '4,00',
      ttnTareWeight: '14,50',
      ttnGrossWeight: '34,50',
      ttnCapacity: '20,00',
      ttnTrailerDims: '13,60 × 2,48 × 2,70',
      ttnTrailerWeight: '6,80 / 26,80',
      ttnDriver: 'Коваленко Ігор Петрович, посв. ВАА 123456',
      ttnDeliveryKind: 'Автомобільні перевезення вантажів',
      ttnAccompDocs: 'Видаткова накладна № 0001',
      ttnFreightCost: '12 500,00 грн (за договором)',
      ttnLoadingType: 'Механізований (автонавантажувач)',
      // Waybill / Stock in
      stockPlace: 'Основний склад № 1 (м. Дніпро)',
      waybillProxy: '',
      personRelease: 'Комірник Бондар Олена Вікторівна',
      personReceive: 'Менеджер Мельник Андрій Сергійович',
      // Act
      actPlace: 'м. Дніпро',
      actSummary: 'Вищенаведені роботи (послуги) виконані повністю та у визначені строки. Замовник претензій щодо обсягу, якості та строків виконання робіт (надання послуг) не має.',
      // Letter
      letterOutNum: '14/12-26',
      letterToWhom: 'ФОП Петренку Олександру Івановичу',
      letterSubject: 'Про погодження умов співпраці на 2027 рік',
      letterGreeting: 'Шановний Олександре Івановичу!',
      letterBody:
        'Повідомляємо про готовність продовжити договір про надання послуг та постачання продукції на 2027 рік на оновлених умовах.\n\nПросимо розглянути проєкт додаткової угоди та підтвердити реквізити вашого підприємства до 30 грудня 2026 року.\n\nБудемо раді подальшій плідній співпраці!',
      letterClosing: 'З повагою,',
      // Proposal
      kpTitle: 'Комерційна пропозиція',
      kpIntro: 'Дякуємо за звернення! Ми підготували прозорий розрахунок вартості та строків реалізації вашого запиту з урахуванням усіх технічних вимог.',
      kpBenefits:
        'Фіксована ціна та прозорий кошторис без прихованих платежів\nОфіційний договір, рахунки та повний пакет закриваючих документів\nВиділений менеджер проєкту та гарантія якості 12 місяців\nОперативне виконання та підтримка після здачі',
      // Inventory
      invWarehouse: 'Основний склад № 1 (м. Дніпро)',
      invOrder: 'Наказ керівника № 45-О від 20.12.2026',
      invMol: 'Бондар Олена Вікторівна',
      invChair: 'Сидоренко Віктор Миколайович',
      invMembers: 'Іванова Тетяна Павлівна, Кравченко Дмитро Олегович',
      // POA
      poaValidUntil: todayIso(10),
      poaDocRef: 'Рахунок-фактура № 0001 від ' + TPL.formatDateShort(todayIso(0)),
      poaPerson: 'Мельнику Андрію Сергійовичу, водію-експедитору',
      poaPassport: 'Серія АН № 123456, виданий 12.05.2018',
      // Cash orders
      cashAmount: '15400',
      cashCorAcc: '361',
      cashAnalytic: '',
      cashTargetCode: '',
      cashPerson: 'ФОП Петренко Олександр Іванович',
      cashReason: 'Оплата за товар/послуги згідно з рахунком № 0001',
      cashAppendix: 'Видаткова накладна № 0001',
      cashPassport: 'ID-картка № 001234567, видана 10.09.2021, орган 1215',
      cashCashier: 'Іванова Тетяна Павлівна',
    };
  }

  function defaultItems() {
    return [
      {
        id: uid('it'),
        sku: '',
        name: '',
        unit: 'шт.',
        qty: '',
        qtyPlan: '',
        qtyFact: '',
        price: '',
        weight: '',
      },
    ];
  }

  function defaultDesign() {
    return {
      theme: 'classic',
      font: 'sans',
      showLogo: true,
      showStamp: true,
      showSig: true,
      showWords: true,
      showWatermark: false,
      stampSize: 105,
      stampOpacity: 85,
    };
  }

  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      return parsed ?? fallback;
    } catch {
      return fallback;
    }
  }

  function saveJson(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
      return true;
    } catch (err) {
      if (err && (err.name === 'QuotaExceededError' || err.code === 22)) {
        showToast('⚠️ Пам’ять браузера заповнена. Зменште розмір логотипу/печатки або видаліть старі записи архіву.');
      }
      return false;
    }
  }

  const state = {
    profiles: [],
    activeProfileId: '',
    clients: [],
    activeClientId: '',
    client: null,
    doc: null,
    items: [],
    design: null,
    archive: [],
    zoomMode: 'fit', // 'fit' | number
  };

  function hydrateState() {
    const savedProfiles = loadJson(KEYS.profiles, null);
    if (Array.isArray(savedProfiles) && savedProfiles.length) {
      state.profiles = savedProfiles;
    } else {
      state.profiles = [defaultCompany()];
    }

    const savedSettings = loadJson(KEYS.settings, null);
    state.design = Object.assign(defaultDesign(), savedSettings?.design || {});
    state.activeProfileId = savedSettings?.activeProfileId || state.profiles[0].id;
    if (!state.profiles.some((p) => p.id === state.activeProfileId)) {
      state.activeProfileId = state.profiles[0].id;
    }

    const savedClients = loadJson(KEYS.clients, null);
    state.clients = Array.isArray(savedClients) && savedClients.length ? savedClients : defaultClients();
    state.activeClientId = savedSettings?.activeClientId || state.clients[0].id;
    const foundCli = state.clients.find((c) => c.id === state.activeClientId) || state.clients[0];
    state.client = JSON.parse(JSON.stringify(foundCli));

    const savedDraft = loadJson(KEYS.draft, null);
    state.doc = Object.assign(defaultDoc(), savedDraft?.doc || {});
    state.items = Array.isArray(savedDraft?.items) && savedDraft.items.length ? savedDraft.items : defaultItems();
    if (savedDraft?.client) {
      state.client = Object.assign({}, state.client, savedDraft.client);
    }

    const savedArchive = loadJson(KEYS.archive, []);
    state.archive = Array.isArray(savedArchive) ? savedArchive : [];
  }

  function activeCompany() {
    return state.profiles.find((p) => p.id === state.activeProfileId) || state.profiles[0];
  }

  function persistAll() {
    const a = saveJson(KEYS.profiles, state.profiles);
    const b = saveJson(KEYS.clients, state.clients);
    const c = saveJson(KEYS.archive, state.archive);
    const d = saveJson(KEYS.settings, {
      design: state.design,
      activeProfileId: state.activeProfileId,
      activeClientId: state.activeClientId,
    });
    const e = saveJson(KEYS.draft, {
      doc: state.doc,
      items: state.items,
      client: state.client,
    });
    return a && b && c && d && e;
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('dgToast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('is-open');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-open'), 2800);
  }

  function $(id) {
    return document.getElementById(id);
  }

  function setVal(id, val) {
    const el = $(id);
    if (!el) return;
    if (el.type === 'checkbox') el.checked = Boolean(val);
    else el.value = val ?? '';
  }

  function incrementDocNumber(raw) {
    const s = String(raw || '0001').trim();
    const m = s.match(/^(.*?)(\d+)(\D*)$/);
    if (!m) return `${s}-1`;
    const nextNum = String(Number(m[2]) + 1).padStart(m[2].length, '0');
    return `${m[1]}${nextNum}${m[3]}`;
  }

  /* =====================
     FIELD BINDINGS
     ===================== */
  const DOC_FIELD_MAP = [
    ['docNumber', 'number'],
    ['docDate', 'date'],
    ['docDueDate', 'dueDate'],
    ['docBasis', 'basis'],
    ['docCurrency', 'currency'],
    ['docVatRate', 'vatRate'],
    ['docDiscount', 'discount'],
    ['docNotes', 'notes'],
    ['ttnPlaceIssue', 'ttnPlaceIssue'],
    ['ttnPlaceLoad', 'ttnPlaceLoad'],
    ['ttnPlaceUnload', 'ttnPlaceUnload'],
    ['ttnCarrier', 'ttnCarrier'],
    ['ttnCarrierCode', 'ttnCarrierCode'],
    ['ttnVehicle', 'ttnVehicle'],
    ['ttnTrailer', 'ttnTrailer'],
    ['ttnLength', 'ttnLength'],
    ['ttnWidth', 'ttnWidth'],
    ['ttnHeight', 'ttnHeight'],
    ['ttnTareWeight', 'ttnTareWeight'],
    ['ttnGrossWeight', 'ttnGrossWeight'],
    ['ttnCapacity', 'ttnCapacity'],
    ['ttnTrailerDims', 'ttnTrailerDims'],
    ['ttnTrailerWeight', 'ttnTrailerWeight'],
    ['ttnDriver', 'ttnDriver'],
    ['ttnDeliveryKind', 'ttnDeliveryKind'],
    ['ttnAccompDocs', 'ttnAccompDocs'],
    ['ttnFreightCost', 'ttnFreightCost'],
    ['ttnLoadingType', 'ttnLoadingType'],
    ['stockPlace', 'stockPlace'],
    ['waybillProxy', 'waybillProxy'],
    ['personRelease', 'personRelease'],
    ['personReceive', 'personReceive'],
    ['actPlace', 'actPlace'],
    ['actSummary', 'actSummary'],
    ['letterOutNum', 'letterOutNum'],
    ['letterToWhom', 'letterToWhom'],
    ['letterSubject', 'letterSubject'],
    ['letterGreeting', 'letterGreeting'],
    ['letterBody', 'letterBody'],
    ['letterClosing', 'letterClosing'],
    ['kpTitle', 'kpTitle'],
    ['kpIntro', 'kpIntro'],
    ['kpBenefits', 'kpBenefits'],
    ['invWarehouse', 'invWarehouse'],
    ['invOrder', 'invOrder'],
    ['invMol', 'invMol'],
    ['invChair', 'invChair'],
    ['invMembers', 'invMembers'],
    ['poaValidUntil', 'poaValidUntil'],
    ['poaDocRef', 'poaDocRef'],
    ['poaPerson', 'poaPerson'],
    ['poaPassport', 'poaPassport'],
    ['cashAmount', 'cashAmount'],
    ['cashCorAcc', 'cashCorAcc'],
    ['cashAnalytic', 'cashAnalytic'],
    ['cashTargetCode', 'cashTargetCode'],
    ['cashPerson', 'cashPerson'],
    ['cashReason', 'cashReason'],
    ['cashAppendix', 'cashAppendix'],
    ['cashPassport', 'cashPassport'],
    ['cashCashier', 'cashCashier'],
  ];

  const COMP_FIELD_MAP = [
    ['compType', 'type'],
    ['compName', 'name'],
    ['compEdrpou', 'edrpou'],
    ['compIpn', 'ipn'],
    ['compTaxStatus', 'taxStatus'],
    ['compIban', 'iban'],
    ['compBank', 'bank'],
    ['compMfo', 'mfo'],
    ['compAddress', 'address'],
    ['compPhone', 'phone'],
    ['compEmail', 'email'],
    ['compWeb', 'web'],
    ['compDirectorTitle', 'directorTitle'],
    ['compDirectorName', 'directorName'],
    ['compAccountantTitle', 'accountantTitle'],
    ['compAccountantName', 'accountantName'],
  ];

  const CLIENT_FIELD_MAP = [
    ['clientName', 'name'],
    ['clientEdrpou', 'edrpou'],
    ['clientIpn', 'ipn'],
    ['clientIban', 'iban'],
    ['clientBank', 'bank'],
    ['clientAddress', 'address'],
    ['clientPhone', 'phone'],
    ['clientEmail', 'email'],
    ['clientDirector', 'directorName'],
  ];

  function updateValidationBadges() {
    const comp = activeCompany();
    const cl = state.client;
    applyBadge('compIbanBadge', TPL.validateIbanUA(comp.iban));
    applyBadge('compEdrpouBadge', TPL.validateEdrpou(comp.edrpou));
    applyBadge('clientIbanBadge', TPL.validateIbanUA(cl.iban));
    applyBadge('clientEdrpouBadge', TPL.validateEdrpou(cl.edrpou));
  }

  function applyBadge(id, res) {
    const el = $(id);
    if (!el) return;
    if (!res || res.status === 'empty') {
      el.textContent = '';
      el.className = 'val-badge';
      return;
    }
    el.textContent = res.label;
    el.className = `val-badge is-${res.status}`;
  }

  function updateAssetPreviews() {
    const comp = activeCompany();
    const map = [
      ['logoPreview', comp.logo],
      ['stampPreview', comp.stamp],
      ['sigPreview', comp.signature],
    ];
    for (const [id, dataUrl] of map) {
      const box = $(id);
      if (!box) continue;
      if (dataUrl && /^data:image\/(?:png|jpeg|jpg|webp);base64,/i.test(dataUrl)) {
        box.innerHTML = `<img src="${dataUrl}" alt="">`;
      } else {
        box.innerHTML = '<span class="up-empty">Немає</span>';
      }
    }
  }

  function syncProfileSelects() {
    const cs = $('companyProfileSelect');
    if (cs) {
      cs.innerHTML = state.profiles
        .map((p) => `<option value="${TPL.esc(p.id)}"${p.id === state.activeProfileId ? ' selected' : ''}>${TPL.esc(p.name || 'Без назви')}</option>`)
        .join('');
    }
    const cls = $('clientPresetSelect');
    if (cls) {
      cls.innerHTML = state.clients
        .map((c) => `<option value="${TPL.esc(c.id)}"${c.id === state.activeClientId ? ' selected' : ''}>${TPL.esc(c.name || 'Без назви')}</option>`)
        .join('');
    }
  }

  function syncFormFromState() {
    const comp = activeCompany();
    for (const [id, key] of DOC_FIELD_MAP) setVal(id, state.doc[key]);
    for (const [id, key] of COMP_FIELD_MAP) setVal(id, comp[key]);
    for (const [id, key] of CLIENT_FIELD_MAP) setVal(id, state.client[key]);

    setVal('styleFont', state.design.font);
    setVal('optShowLogo', state.design.showLogo);
    setVal('optShowStamp', state.design.showStamp);
    setVal('optShowSig', state.design.showSig);
    setVal('optShowWords', state.design.showWords);
    setVal('optShowWatermark', state.design.showWatermark);
    setVal('optStampSize', state.design.stampSize);
    setVal('optStampOpacity', state.design.stampOpacity);
    $('lblStampSize').textContent = state.design.stampSize;
    $('lblStampOpacity').textContent = state.design.stampOpacity;

    document.querySelectorAll('#themeSwatches .swatch').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.theme === state.design.theme);
    });

    syncProfileSelects();
    updateAssetPreviews();
    updateValidationBadges();
    updateDocTypeVisibility();
    renderItemsEditor();
    renderArchive();
  }

  function updateDocTypeVisibility() {
    const type = state.doc.docType;
    document.querySelectorAll('#docTypeBar .doc-type-btn').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.docType === type);
    });
    const labelEl = $('activeDocLabel');
    if (labelEl) labelEl.textContent = TPL.DOC_LABELS[type] || type;

    document.querySelectorAll('[data-show-for]').forEach((el) => {
      const list = (el.dataset.showFor || '').split(/\s+/);
      el.hidden = !list.includes(type);
    });

    // Context-specific labels
    const lblDue = $('lblDueDate');
    if (lblDue) lblDue.textContent = type === 'proposal' ? 'Пропозиція дійсна до' : 'Оплатити до';

    const lblRel = $('lblPersonRelease');
    const lblRec = $('lblPersonReceive');
    if (lblRel && lblRec) {
      if (type === 'stock_in') {
        lblRel.textContent = 'Здав (постачальник)';
        lblRec.textContent = 'Прийняв на склад (комірник)';
      } else {
        lblRel.textContent = 'Відпустив (посада, ПІБ)';
        lblRec.textContent = 'Отримав (посада, ПІБ)';
      }
    }

    const cashTitle = $('cashBlockTitle');
    const lblCashPerson = $('lblCashPerson');
    if (cashTitle && lblCashPerson) {
      if (type === 'vko') {
        cashTitle.textContent = '💸 Касові реквізити ВКО (форма № КО-2)';
        lblCashPerson.textContent = 'Видати кому (ПІБ / організація)';
      } else {
        cashTitle.textContent = '💵 Касові реквізити ПКО (форма № КО-1)';
        lblCashPerson.textContent = 'Прийнято від кого';
      }
    }

    const itemsTitle = $('itemsSectionTitle');
    if (itemsTitle) {
      if (type === 'inventory') itemsTitle.textContent = 'Опис ТМЦ (Облік vs Факт)';
      else if (type === 'ttn') itemsTitle.textContent = 'Відомості про вантаж';
      else if (type === 'act') itemsTitle.textContent = 'Виконані роботи / послуги';
      else if (type === 'poa') itemsTitle.textContent = 'Перелік цінностей';
      else itemsTitle.textContent = 'Позиції (товари / послуги)';
    }
  }

  const UNIT_OPTIONS = [
    ['шт.', 'шт.'],
    ['кг', 'кг'],
    ['т', 'т (тн)'],
    ['м', 'м (метр)'],
    ['м.п.', 'м.п.'],
    ['м²', 'м²'],
    ['м³', 'м³'],
    ['л', 'л'],
    ['уп.', 'уп.'],
    ['компл.', 'компл.'],
    ['пал.', 'пал.'],
    ['посл.', 'посл.'],
    ['год.', 'год.'],
  ];

  function renderUnitSelect(currentUnit) {
    const val = String(currentUnit || 'шт.');
    const has = UNIT_OPTIONS.some(([v]) => v === val);
    const list = has ? UNIT_OPTIONS : [[val, val], ...UNIT_OPTIONS];
    const opts = list
      .map(([v, lbl]) => `<option value="${TPL.esc(v)}"${v === val ? ' selected' : ''}>${TPL.esc(lbl)}</option>`)
      .join('');
    return `<select class="dg-input" data-it-field="unit">${opts}</select>`;
  }

  /* =====================
     LINE ITEMS EDITOR
     ===================== */
  function renderItemsEditor() {
    const listEl = $('itemsEditorList');
    const sumEl = $('itemsEditorSummary');
    if (!listEl || !sumEl) return;

    const type = state.doc.docType;
    const isInv = type === 'inventory';
    const isTtn = type === 'ttn';

    listEl.innerHTML = state.items.map((it, idx) => {
      const qPlan = TPL.num(it.qtyPlan ?? it.qty);
      const qFact = TPL.num(it.qtyFact ?? it.qty);
      const diff = TPL.round2(qFact - qPlan);
      const diffCls = diff < 0 ? 'is-short' : diff > 0 ? 'is-over' : '';
      const diffLabel = diff < 0 ? `Нестача: ${TPL.formatQty(diff)}` : diff > 0 ? `Лишок: +${TPL.formatQty(diff)}` : 'Сходиться';

      return `
        <div class="item-card" data-item-idx="${idx}">
          <div class="item-card-top">
            <span class="item-num">${idx + 1}</span>
            <input type="text" class="dg-input" data-it-field="name" value="${TPL.esc(it.name)}" placeholder="Найменування товару / послуги">
            <button type="button" class="btn-ghost btn-xs" data-it-act="up" title="Вгору"${idx === 0 ? ' disabled' : ''}>↑</button>
            <button type="button" class="btn-ghost btn-xs" data-it-act="down" title="Вниз"${idx === state.items.length - 1 ? ' disabled' : ''}>↓</button>
            <button type="button" class="btn-danger btn-xs" data-it-act="del" title="Видалити">✕</button>
          </div>
          ${isInv ? `
            <div class="item-card-grid cols-4">
              <div class="item-mini-field"><label>Артикул</label><input type="text" class="dg-input mono" data-it-field="sku" value="${TPL.esc(it.sku || '')}"></div>
              <div class="item-mini-field"><label>Ціна</label><input type="number" step="0.01" class="dg-input mono" data-it-field="price" value="${TPL.esc(it.price)}"></div>
              <div class="item-mini-field"><label>Облік (к-сть)</label><input type="number" step="0.01" class="dg-input mono" data-it-field="qtyPlan" value="${TPL.esc(qPlan)}"></div>
              <div class="item-mini-field"><label>Факт (к-сть)</label><input type="number" step="0.01" class="dg-input mono" data-it-field="qtyFact" value="${TPL.esc(qFact)}"></div>
            </div>
            <div class="section-row">
              <div class="item-mini-field" style="width:108px;"><label>Од.</label>${renderUnitSelect(it.unit)}</div>
              <span class="item-diff-pill ${diffCls}" data-diff-badge="${idx}">${diffLabel}</span>
            </div>
          ` : `
            <div class="item-card-grid${isTtn ? ' cols-4' : ''}">
              <div class="item-mini-field"><label>Од.</label>${renderUnitSelect(it.unit)}</div>
              <div class="item-mini-field"><label>К-сть</label><input type="number" step="0.01" min="0" class="dg-input mono" data-it-field="qty" value="${TPL.esc(it.qty)}"></div>
              <div class="item-mini-field"><label>Ціна</label><input type="number" step="0.01" min="0" class="dg-input mono" data-it-field="price" value="${TPL.esc(it.price)}"></div>
              ${isTtn ? `<div class="item-mini-field"><label>Маса брутто, т</label><input type="number" step="0.001" min="0" class="dg-input mono" data-it-field="weight" value="${TPL.esc(it.weight || '')}" placeholder="1,250"></div>` : ''}
            </div>
            <div class="${isTtn ? 'field-grid grid-2' : ''}">
              <div class="item-mini-field"><label>Код / Артикул (необов.)</label><input type="text" class="dg-input mono" data-it-field="sku" value="${TPL.esc(it.sku || '')}" placeholder="SKU / УКТЗЕД"></div>
              ${isTtn ? `<div class="item-mini-field"><label>Вид пакування</label><input type="text" class="dg-input" data-it-field="pack" value="${TPL.esc(it.pack || '')}" placeholder="піддон / пачка / коробка"></div>` : ''}
            </div>
          `}
        </div>
      `;
    }).join('');

    updateItemsSummaryBar();
  }

  function updateItemsSummaryBar() {
    const sumEl = $('itemsEditorSummary');
    if (!sumEl) return;
    const type = state.doc.docType;
    if (type === 'inventory') {
      let shortS = 0;
      let overS = 0;
      state.items.forEach((it) => {
        const diff = (TPL.num(it.qtyFact ?? it.qty) - TPL.num(it.qtyPlan ?? it.qty)) * TPL.num(it.price);
        if (diff < 0) shortS += Math.abs(diff);
        if (diff > 0) overS += diff;
      });
      sumEl.innerHTML = `<span>Нестача: <strong style="color:#fda4af;">${TPL.formatMoney(shortS)}</strong></span><span>Лишок: <strong style="color:#6ee7b7;">${TPL.formatMoney(overS)}</strong></span>`;
      return;
    }
    const t = TPL.computeTotals(state.items, state.doc.discount, state.doc.vatRate);
    sumEl.innerHTML = `<span>Рядків: <strong>${state.items.length}</strong>${t.vatRate > 0 ? ` · ПДВ: <strong>${TPL.formatMoney(t.vat)}</strong>` : ''}</span><span>Разом: <strong>${TPL.formatMoney(t.grand)} ${state.doc.currency}</strong></span>`;
  }

  /* =====================
     PREVIEW RENDER & ZOOM
     ===================== */
  function syncPrintOrientation(isLandscape) {
    let styleEl = document.getElementById('dgPrintPageStyle');
    if (!styleEl) {
      styleEl = document.createElement('style');
      styleEl.id = 'dgPrintPageStyle';
      document.head.appendChild(styleEl);
    }
    styleEl.textContent = isLandscape
      ? '@page { size: A4 landscape; margin: 7mm; }'
      : '@page { size: A4 portrait; margin: 8mm; }';
  }

  function renderPreview() {
    const paper = $('docPaper');
    if (!paper) return;
    const comp = activeCompany();
    const o = state.design;
    const isLandscape = state.doc.docType === 'ttn';

    paper.className = `doc-paper theme-${o.theme} font-${o.font}${isLandscape ? ' is-landscape' : ''}`;
    paper.style.setProperty('--stamp-size', `${o.stampSize}px`);
    paper.style.setProperty('--stamp-opacity', (Number(o.stampOpacity) / 100).toFixed(2));
    syncPrintOrientation(isLandscape);

    paper.innerHTML = TPL.render(state.doc.docType, {
      company: comp,
      client: state.client,
      doc: state.doc,
      items: state.items,
      design: o,
    });

    const tb = $('previewToolbarTitle');
    if (tb) {
      tb.textContent = `${TPL.DOC_LABELS[state.doc.docType] || ''} № ${state.doc.number || '—'}`;
    }
    const badge = document.querySelector('.pt-badge');
    if (badge) {
      badge.textContent = isLandscape ? 'A4 альбомна' : 'A4';
    }

    applyZoom();
    persistAll();
  }

  function applyZoom() {
    const stage = $('previewStage');
    const sizer = $('paperSizer');
    const paper = $('docPaper');
    if (!stage || !sizer || !paper) return;

    const isLandscape = state.doc.docType === 'ttn';
    const naturalW = paper.offsetWidth || (isLandscape ? 1123 : 794);
    const naturalH = paper.offsetHeight || (isLandscape ? 794 : 1123);
    let scale = 1;
    if (state.zoomMode === 'fit') {
      const avail = Math.max(260, stage.clientWidth - 40);
      scale = Math.min(1, avail / naturalW);
    } else {
      scale = Math.max(0.35, Math.min(1.5, Number(state.zoomMode) || 0.75));
    }

    sizer.style.width = `${Math.round(naturalW * scale)}px`;
    sizer.style.height = `${Math.round(naturalH * scale)}px`;
    paper.style.transformOrigin = 'top left';
    paper.style.transform = `scale(${scale.toFixed(4)})`;

    const fitBtn = $('btnZoomFit');
    if (fitBtn) {
      fitBtn.textContent = state.zoomMode === 'fit' ? `${Math.round(scale * 100)}%` : `${Math.round(scale * 100)}%`;
    }
  }

  /* =====================
     IMAGE COMPRESSOR (Canvas)
     ===================== */
  function compressImageFile(file, maxDim, preservePng) {
    return new Promise((resolve, reject) => {
      if (!file) return reject(new Error('No file'));
      if (file.size > 8 * 1024 * 1024) return reject(new Error('Файл більший за 8 МБ'));
      const blobUrl = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => {
        try {
          let w = img.naturalWidth || 400;
          let h = img.naturalHeight || 200;
          const maxSide = Math.max(w, h);
          if (maxSide > maxDim) {
            const k = maxDim / maxSide;
            w = Math.max(1, Math.round(w * k));
            h = Math.max(1, Math.round(h * k));
          }
          const canvas = document.createElement('canvas');
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext('2d');
          ctx.clearRect(0, 0, w, h);
          ctx.drawImage(img, 0, 0, w, h);
          const dataUrl = preservePng || file.type === 'image/png' || file.type === 'image/svg+xml'
            ? canvas.toDataURL('image/png')
            : canvas.toDataURL('image/jpeg', 0.85);
          URL.revokeObjectURL(blobUrl);
          resolve(dataUrl);
        } catch (e) {
          URL.revokeObjectURL(blobUrl);
          reject(e);
        }
      };
      img.onerror = () => {
        URL.revokeObjectURL(blobUrl);
        reject(new Error('Не вдалося прочитати зображення'));
      };
      img.src = blobUrl;
    });
  }

  /* =====================
     ARCHIVE & BACKUP
     ===================== */
  function calcArchiveTotal(entry) {
    if (entry.doc.docType === 'pko' || entry.doc.docType === 'vko') {
      return `${TPL.formatMoney(TPL.num(entry.doc.cashAmount))} ${entry.doc.currency || 'UAH'}`;
    }
    if (entry.doc.docType === 'letter') return 'Лист';
    if (entry.doc.docType === 'poa') return `${(entry.items || []).length} поз.`;
    const t = TPL.computeTotals(entry.items || [], entry.doc.discount, entry.doc.vatRate);
    return `${TPL.formatMoney(t.grand)} ${entry.doc.currency || 'UAH'}`;
  }

  function saveCurrentToArchive() {
    const comp = activeCompany();
    const entry = {
      id: uid('arch'),
      savedAt: new Date().toISOString(),
      companyId: comp.id,
      companyName: comp.name,
      client: JSON.parse(JSON.stringify(state.client)),
      doc: JSON.parse(JSON.stringify(state.doc)),
      items: JSON.parse(JSON.stringify(state.items)),
    };
    state.archive.unshift(entry);
    if (state.archive.length > 200) state.archive = state.archive.slice(0, 200);
    const ok = persistAll();
    renderArchive();
    if (ok) {
      showToast(`✅ Збережено в архів: ${TPL.DOC_LABELS[entry.doc.docType]} № ${entry.doc.number}`);
    }
  }

  function renderArchive() {
    const badge = $('archiveCountBadge');
    if (badge) badge.textContent = String(state.archive.length);

    const listEl = $('archiveList');
    if (!listEl) return;
    const q = ($('archiveSearch')?.value || '').trim().toLowerCase();
    const filtered = state.archive.filter((a) => {
      if (!q) return true;
      const hay = [
        TPL.DOC_LABELS[a.doc?.docType] || '',
        a.doc?.number || '',
        a.client?.name || '',
        a.companyName || '',
        a.doc?.date || '',
      ].join(' ').toLowerCase();
      return hay.includes(q);
    });

    if (!filtered.length) {
      listEl.innerHTML = `<div class="empty-state">${q ? 'Нічого не знайдено за вашим запитом.' : 'Архів поки порожній. Натисніть «Зберегти», щоб додати документ у локальний архів браузера.'}</div>`;
      return;
    }

    listEl.innerHTML = filtered.map((a) => `
      <div class="archive-item" data-arch-id="${TPL.esc(a.id)}">
        <div class="arch-top">
          <span class="arch-type">${TPL.esc(TPL.DOC_LABELS[a.doc?.docType] || a.doc?.docType)} № ${TPL.esc(a.doc?.number || '—')}</span>
          <span class="arch-total">${TPL.esc(calcArchiveTotal(a))}</span>
        </div>
        <div class="arch-meta">${TPL.formatDateShort(a.doc?.date)} · ${TPL.esc(a.client?.name || 'Без контрагента')}</div>
        <div class="arch-actions">
          <button type="button" class="btn-accent btn-xs" data-arch-act="load">Відкрити</button>
          <button type="button" class="btn-ghost btn-xs" data-arch-act="dup">Дублювати</button>
          <button type="button" class="btn-danger btn-xs" data-arch-act="del">Видалити</button>
        </div>
      </div>
    `).join('');
  }

  function exportBackupJson() {
    const payload = {
      app: 'kray-doc-generator',
      version: 1,
      exportedAt: new Date().toISOString(),
      profiles: state.profiles,
      clients: state.clients,
      archive: state.archive,
      design: state.design,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `kray-docs-backup-${todayIso(0)}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast('↓ Резервну копію JSON завантажено');
  }

  function importBackupJson(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(String(reader.result || '{}'));
        if (!Array.isArray(data.profiles) && !Array.isArray(data.archive)) {
          throw new Error('Невірний формат файлу');
        }
        if (Array.isArray(data.profiles) && data.profiles.length) {
          state.profiles = data.profiles;
          state.activeProfileId = state.profiles[0].id;
        }
        if (Array.isArray(data.clients) && data.clients.length) {
          state.clients = data.clients;
          state.activeClientId = state.clients[0].id;
          state.client = JSON.parse(JSON.stringify(state.clients[0]));
        }
        if (Array.isArray(data.archive)) state.archive = data.archive;
        if (data.design && typeof data.design === 'object') {
          state.design = Object.assign(defaultDesign(), data.design);
        }
        persistAll();
        syncFormFromState();
        renderPreview();
        showToast('✅ Базу профілів та архів успішно відновлено');
      } catch {
        showToast('❌ Помилка імпорту: перевірте JSON-файл резервної копії');
      }
    };
    reader.readAsText(file);
  }

  /* =====================
     EVENT WIRING
     ===================== */
  function bindEvents() {
    // Doc type selector
    $('docTypeBar')?.addEventListener('click', (e) => {
      const btn = e.target.closest('.doc-type-btn');
      if (!btn) return;
      const type = btn.dataset.docType;
      state.doc.docType = type;
      if (type === 'pko' && state.doc.cashCorAcc === '631') {
        state.doc.cashCorAcc = '361';
        setVal('cashCorAcc', '361');
      } else if (type === 'vko' && state.doc.cashCorAcc === '361') {
        state.doc.cashCorAcc = '631';
        setVal('cashCorAcc', '631');
      }
      updateDocTypeVisibility();
      renderItemsEditor();
      renderPreview();
    });

    // Editor tabs
    document.querySelectorAll('.ed-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        const tab = btn.dataset.tab;
        document.querySelectorAll('.ed-tab').forEach((b) => {
          const act = b.dataset.tab === tab;
          b.classList.toggle('is-active', act);
          b.setAttribute('aria-selected', act ? 'true' : 'false');
        });
        document.querySelectorAll('.ed-pane').forEach((p) => {
          p.classList.toggle('is-active', p.dataset.pane === tab);
        });
      });
    });

    // Mobile view switch
    $('mobileViewSwitch')?.addEventListener('click', (e) => {
      const btn = e.target.closest('.mv-btn');
      if (!btn) return;
      const v = btn.dataset.view;
      $('dgWorkspace').dataset.mobileView = v;
      document.querySelectorAll('.mv-btn').forEach((b) => b.classList.toggle('is-active', b.dataset.view === v));
      if (v === 'preview') setTimeout(applyZoom, 30);
    });

    // Bind DOC fields
    for (const [id, key] of DOC_FIELD_MAP) {
      const el = $(id);
      if (!el) continue;
      el.addEventListener('input', () => {
        state.doc[key] = el.value;
        if (key === 'discount' || key === 'vatRate' || key === 'currency') updateItemsSummaryBar();
        renderPreview();
      });
      el.addEventListener('change', () => {
        state.doc[key] = el.value;
        if (key === 'discount' || key === 'vatRate' || key === 'currency') updateItemsSummaryBar();
        renderPreview();
      });
    }

    // Bind Company fields
    let lastCompMfoToast = '';
    const applyBankFromCompIban = (rawIban, notify) => {
      const det = TPL.detectBankFromIban(rawIban);
      if (!det.mfo) return;
      const comp = activeCompany();
      if (comp.mfo !== det.mfo) {
        comp.mfo = det.mfo;
        setVal('compMfo', det.mfo);
      }
      if (det.bankName && comp.bank !== det.bankName) {
        comp.bank = det.bankName;
        setVal('compBank', det.bankName);
        if (notify && lastCompMfoToast !== det.mfo) {
          lastCompMfoToast = det.mfo;
          showToast(`🏦 Банк визначено: ${det.bankName} (МФО ${det.mfo})`);
        }
      }
    };
    for (const [id, key] of COMP_FIELD_MAP) {
      const el = $(id);
      if (!el) continue;
      el.addEventListener('input', () => {
        const comp = activeCompany();
        comp[key] = el.value;
        if (key === 'name') syncProfileSelects();
        if (key === 'iban') applyBankFromCompIban(el.value, true);
        if (key === 'mfo') {
          const det = TPL.detectBankByMfo(el.value);
          if (det.bankName) {
            comp.bank = det.bankName;
            setVal('compBank', det.bankName);
          }
        }
        if (key === 'iban' || key === 'edrpou') updateValidationBadges();
        renderPreview();
      });
      if (key === 'iban') {
        el.addEventListener('blur', () => {
          const comp = activeCompany();
          const f = TPL.formatIban(comp.iban);
          if (f) {
            comp.iban = f;
            el.value = f;
          }
          applyBankFromCompIban(comp.iban, false);
          updateValidationBadges();
          renderPreview();
        });
      }
    }

    // Bind Client fields
    let lastClientMfoToast = '';
    const applyBankFromClientIban = (rawIban, notify) => {
      const det = TPL.detectBankFromIban(rawIban);
      if (!det.mfo || !det.bankName) return;
      if (state.client.bank !== det.bankName) {
        state.client.bank = det.bankName;
        setVal('clientBank', det.bankName);
        if (notify && lastClientMfoToast !== det.mfo) {
          lastClientMfoToast = det.mfo;
          showToast(`🏦 Банк контрагента: ${det.bankName}`);
        }
      }
    };
    for (const [id, key] of CLIENT_FIELD_MAP) {
      const el = $(id);
      if (!el) continue;
      el.addEventListener('input', () => {
        state.client[key] = el.value;
        if (key === 'iban') applyBankFromClientIban(el.value, true);
        if (key === 'iban' || key === 'edrpou') updateValidationBadges();
        renderPreview();
      });
      if (key === 'iban') {
        el.addEventListener('blur', () => {
          const f = TPL.formatIban(state.client.iban);
          if (f) {
            state.client.iban = f;
            el.value = f;
          }
          applyBankFromClientIban(state.client.iban, false);
          updateValidationBadges();
          renderPreview();
        });
      }
    }

    // Next document number
    $('btnNextNumber')?.addEventListener('click', () => {
      state.doc.number = incrementDocNumber(state.doc.number);
      setVal('docNumber', state.doc.number);
      renderPreview();
      showToast(`Номер змінено на № ${state.doc.number}`);
    });

    // Public EDRPOU (OKPO) lookup from open Ukrainian registries
    async function lookupCompanyByEdrpou(target) {
      const isComp = target === 'company';
      const inputEl = $(isComp ? 'compEdrpou' : 'clientEdrpou');
      const btnEl = $(isComp ? 'btnLookupComp' : 'btnLookupClient');
      const infoEl = $(isComp ? 'compLookupInfo' : 'clientLookupInfo');
      if (!inputEl || !btnEl || !infoEl) return;

      const raw = String(inputEl.value || '').replace(/\D+/g, '');
      if (raw.length === 10) {
        infoEl.hidden = false;
        infoEl.className = 'lookup-status is-err';
        infoEl.textContent = 'Пошук працює для 8-значного ЄДРПОУ (ОКПО) юридичних осіб. Особистий РНОКПП ФОП введіть вручну.';
        return;
      }
      if (!/^\d{8}$/.test(raw)) {
        infoEl.hidden = false;
        infoEl.className = 'lookup-status is-err';
        infoEl.textContent = 'Введіть 8 цифр коду ЄДРПОУ (ОКПО).';
        inputEl.focus();
        return;
      }

      const prevText = btnEl.textContent;
      btnEl.disabled = true;
      btnEl.textContent = '⏳';
      infoEl.hidden = false;
      infoEl.className = 'lookup-status';
      infoEl.textContent = `Пошук компанії за ЄДРПОУ ${raw} у відкритому реєстрі…`;

      try {
        const resp = await fetch(`/api/doc-company-lookup?edrpou=${encodeURIComponent(raw)}`);
        const data = await resp.json().catch(() => ({}));
        if (!resp.ok || !data?.ok || !data.company) {
          infoEl.className = 'lookup-status is-err';
          infoEl.textContent = data?.message || `Компанію з ЄДРПОУ ${raw} не знайдено.`;
          return;
        }
        const c = data.company;
        const missing = [];
        if (isComp) {
          const comp = activeCompany();
          const prevCode = String(comp.edrpou || '').replace(/\D+/g, '');
          const switchingCompany = prevCode !== raw || comp.web === 'kraydigital.com' || comp.email === 'info@company.ua';
          comp.edrpou = c.edrpou || raw;
          if (c.name) comp.name = c.name;
          if (c.type) comp.type = c.type;
          if (c.address) comp.address = c.address;
          if (c.directorName) comp.directorName = c.directorName;
          if (c.directorTitle) comp.directorTitle = c.directorTitle;
          if (c.ipn) comp.ipn = c.ipn;
          else if (switchingCompany) comp.ipn = '';
          if (c.taxStatus) comp.taxStatus = c.taxStatus;
          else if (switchingCompany) comp.taxStatus = '';
          if (c.phone) comp.phone = c.phone;
          else if (switchingCompany) comp.phone = '';
          if (c.email) comp.email = c.email;
          else if (switchingCompany) comp.email = '';
          if (c.web) comp.web = c.web;
          else if (switchingCompany) comp.web = '';
          if (switchingCompany) {
            comp.iban = '';
            comp.bank = '';
            comp.mfo = '';
            comp.accountantName = '';
          }
          if (!c.email) missing.push('e-mail');
          if (!c.web) missing.push('сайт');
          if (!c.phone) missing.push('телефон');
          missing.push('IBAN / банк');
        } else {
          const prevCode = String(state.client.edrpou || '').replace(/\D+/g, '');
          const switchingClient = prevCode !== raw || state.client.email === 'petrenko@example.ua';
          state.client.edrpou = c.edrpou || raw;
          if (c.name) state.client.name = c.name;
          if (c.address) state.client.address = c.address;
          if (c.directorName) state.client.directorName = c.directorName;
          if (c.ipn) state.client.ipn = c.ipn;
          else if (switchingClient) state.client.ipn = '';
          if (c.phone) state.client.phone = c.phone;
          else if (switchingClient) state.client.phone = '';
          if (c.email) state.client.email = c.email;
          else if (switchingClient) state.client.email = '';
          if (switchingClient) {
            state.client.iban = '';
            state.client.bank = '';
          }
          if (!c.email) missing.push('e-mail');
          if (!c.phone) missing.push('телефон');
          missing.push('IBAN / банк');
        }

        syncFormFromState();
        renderPreview();

        const parts = [];
        if (c.status) parts.push(c.status);
        if (c.ipn) parts.push(`ІПН ${c.ipn}`);
        if (c.phone) parts.push(`тел. ${c.phone}`);
        if (c.vatRegistered) parts.push(c.taxStatus || 'Платник ПДВ');
        if (c.kved) parts.push(`КВЕД ${c.kved.split(' ')[0]}`);
        if (c.regDate) parts.push(`від ${c.regDate}`);
        infoEl.hidden = false;
        infoEl.className = 'lookup-status is-ok';
        infoEl.textContent = `✓ ${c.name}${parts.length ? ' · ' + parts.join(' · ') : ''}` + (missing.length ? ` — У відкритому ЄДР немає: ${missing.join(', ')} (заповніть вручну).` : '');
        showToast(`✅ Підтягнуто: ${c.name}`);
      } catch {
        infoEl.className = 'lookup-status is-err';
        infoEl.textContent = 'Не вдалося звернутися до реєстру. Спробуйте ще раз або заповніть вручну.';
      } finally {
        btnEl.disabled = false;
        btnEl.textContent = prevText;
      }
    }

    $('btnLookupComp')?.addEventListener('click', () => lookupCompanyByEdrpou('company'));
    $('btnLookupClient')?.addEventListener('click', () => lookupCompanyByEdrpou('client'));
    $('compEdrpou')?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        lookupCompanyByEdrpou('company');
      }
    });
    $('clientEdrpou')?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        lookupCompanyByEdrpou('client');
      }
    });

    // Company CRUD
    $('companyProfileSelect')?.addEventListener('change', (e) => {
      state.activeProfileId = e.target.value;
      syncFormFromState();
      renderPreview();
    });
    $('btnNewCompany')?.addEventListener('click', () => {
      const np = {
        id: uid('comp'),
        type: 'ФОП',
        name: `ФОП Новий профіль #${state.profiles.length + 1}`,
        edrpou: '',
        ipn: '',
        taxStatus: 'Платник єдиного податку 3 групи, 5%',
        iban: '',
        bank: '',
        mfo: '',
        address: '',
        phone: '',
        email: '',
        web: '',
        directorTitle: 'ФОП',
        directorName: '',
        accountantTitle: '',
        accountantName: '',
        logo: '',
        stamp: '',
        signature: '',
      };
      state.profiles.push(np);
      state.activeProfileId = np.id;
      syncFormFromState();
      renderPreview();
      showToast('Створено новий профіль компанії');
    });
    $('btnDeleteCompany')?.addEventListener('click', () => {
      if (state.profiles.length <= 1) {
        showToast('Має залишитися щонайменше один профіль компанії');
        return;
      }
      state.profiles = state.profiles.filter((p) => p.id !== state.activeProfileId);
      state.activeProfileId = state.profiles[0].id;
      syncFormFromState();
      renderPreview();
      showToast('Профіль видалено');
    });

    // Asset Uploads
    [
      ['logoFileInput', 'logo', 600, false],
      ['stampFileInput', 'stamp', 420, true],
      ['sigFileInput', 'signature', 420, true],
    ].forEach(([inputId, field, maxDim, keepPng]) => {
      $(inputId)?.addEventListener('change', async (e) => {
        const file = e.target.files?.[0];
        e.target.value = '';
        if (!file) return;
        try {
          const dataUrl = await compressImageFile(file, maxDim, keepPng);
          activeCompany()[field] = dataUrl;
          updateAssetPreviews();
          renderPreview();
          showToast('✅ Зображення оптимізовано та додано');
        } catch (err) {
          showToast(`❌ ${err?.message || 'Помилка завантаження'}`);
        }
      });
    });

    document.querySelectorAll('[data-clear-asset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const field = btn.dataset.clearAsset;
        activeCompany()[field] = '';
        updateAssetPreviews();
        renderPreview();
      });
    });

    // Client Presets CRUD
    $('clientPresetSelect')?.addEventListener('change', (e) => {
      const found = state.clients.find((c) => c.id === e.target.value);
      if (!found) return;
      state.activeClientId = found.id;
      state.client = JSON.parse(JSON.stringify(found));
      syncFormFromState();
      renderPreview();
    });
    $('btnSaveClientPreset')?.addEventListener('click', () => {
      const name = (state.client.name || '').trim();
      if (!name) {
        showToast('Введіть назву контрагента');
        return;
      }
      const existing = state.clients.find((c) => c.name.trim().toLowerCase() === name.toLowerCase());
      if (existing) {
        Object.assign(existing, JSON.parse(JSON.stringify(state.client)), { id: existing.id });
        state.activeClientId = existing.id;
        showToast('✅ Контрагента оновлено у списку');
      } else {
        const created = Object.assign(JSON.parse(JSON.stringify(state.client)), { id: uid('cli') });
        state.clients.push(created);
        state.activeClientId = created.id;
        showToast('✅ Контрагента додано до списку');
      }
      syncProfileSelects();
      persistAll();
    });
    $('btnDeleteClientPreset')?.addEventListener('click', () => {
      if (state.clients.length <= 1) {
        showToast('Останнього контрагента не можна видалити');
        return;
      }
      state.clients = state.clients.filter((c) => c.id !== state.activeClientId);
      state.activeClientId = state.clients[0].id;
      state.client = JSON.parse(JSON.stringify(state.clients[0]));
      syncFormFromState();
      renderPreview();
      showToast('Контрагента видалено');
    });
    $('btnSwapParties')?.addEventListener('click', () => {
      const comp = activeCompany();
      const prevClient = JSON.parse(JSON.stringify(state.client));
      state.client = {
        id: state.client.id,
        name: comp.name,
        edrpou: comp.edrpou,
        ipn: comp.ipn,
        iban: comp.iban,
        bank: comp.bank,
        address: comp.address,
        phone: comp.phone,
        email: comp.email,
        directorName: comp.directorName,
      };
      comp.name = prevClient.name || comp.name;
      comp.edrpou = prevClient.edrpou || '';
      comp.ipn = prevClient.ipn || '';
      comp.iban = prevClient.iban || '';
      comp.bank = prevClient.bank || '';
      comp.address = prevClient.address || '';
      comp.phone = prevClient.phone || '';
      comp.email = prevClient.email || '';
      comp.directorName = prevClient.directorName || '';
      syncFormFromState();
      renderPreview();
      showToast('⇄ Реквізити поміняно місцями');
    });

    // Line items add/clear/edit/move/delete
    $('btnClearItems')?.addEventListener('click', () => {
      state.items = defaultItems();
      renderItemsEditor();
      renderPreview();
      showToast('Список позицій очищено');
    });
    $('btnAddItem')?.addEventListener('click', () => {
      state.items.push({
        id: uid('it'),
        sku: '',
        name: '',
        unit: 'шт.',
        qty: '',
        qtyPlan: '',
        qtyFact: '',
        price: '',
        weight: '',
      });
      renderItemsEditor();
      renderPreview();
    });

    const itemsListEl = $('itemsEditorList');
    const handleItemFieldChange = (e) => {
      const card = e.target.closest('.item-card');
      const field = e.target.dataset.itField;
      if (!card || !field) return;
      const idx = Number(card.dataset.itemIdx);
      const item = state.items[idx];
      if (!item) return;
      item[field] = e.target.value;
      if (state.doc.docType === 'inventory' && (field === 'qtyPlan' || field === 'qtyFact')) {
        const diff = TPL.round2(TPL.num(item.qtyFact) - TPL.num(item.qtyPlan));
        const badge = card.querySelector(`[data-diff-badge="${idx}"]`);
        if (badge) {
          badge.className = `item-diff-pill ${diff < 0 ? 'is-short' : diff > 0 ? 'is-over' : ''}`;
          badge.textContent = diff < 0 ? `Нестача: ${TPL.formatQty(diff)}` : diff > 0 ? `Лишок: +${TPL.formatQty(diff)}` : 'Сходиться';
        }
      }
      updateItemsSummaryBar();
      renderPreview();
    };
    itemsListEl?.addEventListener('input', handleItemFieldChange);
    itemsListEl?.addEventListener('change', handleItemFieldChange);

    itemsListEl?.addEventListener('click', (e) => {
      const actBtn = e.target.closest('[data-it-act]');
      const card = e.target.closest('.item-card');
      if (!actBtn || !card) return;
      const idx = Number(card.dataset.itemIdx);
      const act = actBtn.dataset.itAct;
      if (act === 'del') {
        if (state.items.length <= 1) {
          state.items[0] = { id: uid('it'), sku: '', name: '', unit: 'шт.', qty: 1, qtyPlan: 1, qtyFact: 1, price: 0, weight: 0 };
        } else {
          state.items.splice(idx, 1);
        }
      } else if (act === 'up' && idx > 0) {
        [state.items[idx - 1], state.items[idx]] = [state.items[idx], state.items[idx - 1]];
      } else if (act === 'down' && idx < state.items.length - 1) {
        [state.items[idx + 1], state.items[idx]] = [state.items[idx], state.items[idx + 1]];
      }
      renderItemsEditor();
      renderPreview();
    });

    // Style & Design
    $('themeSwatches')?.addEventListener('click', (e) => {
      const btn = e.target.closest('.swatch');
      if (!btn) return;
      state.design.theme = btn.dataset.theme;
      document.querySelectorAll('#themeSwatches .swatch').forEach((b) => b.classList.toggle('is-active', b === btn));
      renderPreview();
    });
    $('styleFont')?.addEventListener('change', (e) => {
      state.design.font = e.target.value;
      renderPreview();
    });
    [
      ['optShowLogo', 'showLogo'],
      ['optShowStamp', 'showStamp'],
      ['optShowSig', 'showSig'],
      ['optShowWords', 'showWords'],
      ['optShowWatermark', 'showWatermark'],
    ].forEach(([id, key]) => {
      $(id)?.addEventListener('change', (e) => {
        state.design[key] = e.target.checked;
        renderPreview();
      });
    });
    $('optStampSize')?.addEventListener('input', (e) => {
      state.design.stampSize = Number(e.target.value);
      $('lblStampSize').textContent = e.target.value;
      renderPreview();
    });
    $('optStampOpacity')?.addEventListener('input', (e) => {
      state.design.stampOpacity = Number(e.target.value);
      $('lblStampOpacity').textContent = e.target.value;
      renderPreview();
    });

    // Toolbar actions
    $('btnZoomOut')?.addEventListener('click', () => {
      const paper = $('docPaper');
      const cur = state.zoomMode === 'fit'
        ? Math.min(1, Math.max(0.35, ($('previewStage').clientWidth - 40) / (paper.offsetWidth || 794)))
        : state.zoomMode;
      state.zoomMode = Math.max(0.4, Math.round((cur - 0.1) * 100) / 100);
      applyZoom();
    });
    $('btnZoomIn')?.addEventListener('click', () => {
      const paper = $('docPaper');
      const cur = state.zoomMode === 'fit'
        ? Math.min(1, Math.max(0.35, ($('previewStage').clientWidth - 40) / (paper.offsetWidth || 794)))
        : state.zoomMode;
      state.zoomMode = Math.min(1.35, Math.round((cur + 0.1) * 100) / 100);
      applyZoom();
    });
    $('btnZoomFit')?.addEventListener('click', () => {
      state.zoomMode = 'fit';
      applyZoom();
    });

    $('btnSaveDoc')?.addEventListener('click', saveCurrentToArchive);
    $('btnArchiveSave')?.addEventListener('click', saveCurrentToArchive);
    $('btnDuplicateDoc')?.addEventListener('click', () => {
      state.doc.number = incrementDocNumber(state.doc.number);
      state.doc.date = todayIso(0);
      setVal('docNumber', state.doc.number);
      setVal('docDate', state.doc.date);
      renderPreview();
      saveCurrentToArchive();
    });
    $('btnPrintPdf')?.addEventListener('click', () => {
      window.print();
    });

    // Archive actions
    $('archiveSearch')?.addEventListener('input', renderArchive);
    $('archiveList')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-arch-act]');
      const itemEl = e.target.closest('[data-arch-id]');
      if (!btn || !itemEl) return;
      const id = itemEl.dataset.archId;
      const found = state.archive.find((a) => a.id === id);
      if (!found) return;
      const act = btn.dataset.archAct;
      if (act === 'del') {
        state.archive = state.archive.filter((a) => a.id !== id);
        persistAll();
        renderArchive();
        showToast('Запис видалено з архіву');
      } else if (act === 'load') {
        state.doc = JSON.parse(JSON.stringify(found.doc));
        state.items = JSON.parse(JSON.stringify(found.items || defaultItems()));
        if (found.client) state.client = JSON.parse(JSON.stringify(found.client));
        if (found.companyId && state.profiles.some((p) => p.id === found.companyId)) {
          state.activeProfileId = found.companyId;
        }
        syncFormFromState();
        renderPreview();
        showToast(`Відкрито документ № ${found.doc.number}`);
      } else if (act === 'dup') {
        state.doc = JSON.parse(JSON.stringify(found.doc));
        state.doc.number = incrementDocNumber(found.doc.number);
        state.doc.date = todayIso(0);
        state.items = JSON.parse(JSON.stringify(found.items || defaultItems()));
        if (found.client) state.client = JSON.parse(JSON.stringify(found.client));
        syncFormFromState();
        renderPreview();
        saveCurrentToArchive();
      }
    });

    $('btnExportBackup')?.addEventListener('click', exportBackupJson);
    $('importBackupInput')?.addEventListener('change', (e) => {
      const f = e.target.files?.[0];
      e.target.value = '';
      if (f) importBackupJson(f);
    });

    // ResizeObserver for crisp auto-fit A4 zoom
    if (window.ResizeObserver) {
      const ro = new ResizeObserver(() => {
        if (state.zoomMode === 'fit') applyZoom();
      });
      const stage = $('previewStage');
      if (stage) ro.observe(stage);
    } else {
      window.addEventListener('resize', () => {
        if (state.zoomMode === 'fit') applyZoom();
      });
    }
  }

  hydrateState();
  bindEvents();
  syncFormFromState();
  renderPreview();
})();
