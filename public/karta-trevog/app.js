(function () {
  const I18N = {
    ua: {
      pageTitle: 'Карта повітряних тривог України онлайн зараз — по районах',
      badge: 'УКРАЇНА • МОНІТОРИНГ ТРИВОГ LIVE',
      linkOutages: '⚡ Графік світла (Дніпро)',
      orderText: 'Замовити сайт',
      title: 'Карта повітряних тривог України онлайн — моніторинг у реальному часі',
      subtitle: 'Порайонні статуси (червоний / жовтий / зелений), цілі зі шлейфом і пусками РФ, лінія фронту DeepStateMap, лінійка дальності, OLED нічний режим, міні-карта (PiP) та аналітика тривалості тривог.',
      statRed: 'Червона зона (Вся область)',
      statYellow: 'Жовта зона (Окремі райони)',
      statGreen: 'Зелена зона (Спокійно)',
      legRed: 'Червона — тривога по всій області',
      legYellow: 'Жовта — часткова тривога (окремі райони)',
      legGreen: 'Зелена — тривоги немає',
      listTitle: 'Регіони зараз',
      listHint: 'Натисніть на область',
      noteTitle: 'Офіційні джерела та можливості карти:',
      noteText: 'Карта відображає порайонні статуси тривог у реальному часі (оновл. кожні 20 сек), орієнтовні цілі з інверсійним шлейфом і пусковими установками РФ за зведеннями Повітряних Сил ЗСУ (@kpszsu), лінію фронту DeepStateMap, лінійку дальності з часом підльоту, нічний OLED-режим, плаваючу міні-карту (PiP), аналітику цілей, хронологію подій (4 год), статистику тривалості рівнів тривоги та живий регіональний чат за геолокацією (кнопка-радар праворуч унизу).',
      footerOutages: 'Графіки відключень світла',
      statusRed: 'Тривога',
      statusYellow: 'Жовтий рівень',
      statusGreen: 'Спокійно',
      updated: 'Оновлено:',
      raionsLabel: 'р-нів',
      kyivName: 'м. Київ',
      seoH2: 'Онлайн карта повітряних тривог України зараз: зони, загрози та регіональний чат',
      seoP1: 'Оперативна <strong>карта повітряних тривог України онлайн</strong> показує актуальну обстановку у всіх 24 областях, м. Києві, м. Севастополі та АР Крим із порайонною деталізацією, повноекранним режимом, плаваючою міні-картою (PiP) при скролі, лінією фронту DeepStateMap, панеллю «Мій регіон» (зірочка, таймер тривалості, посилання ?region=..., PWA) та автоматичним підключенням Telegram-чатів тривог вашого регіону.',
      seoC1Title: '🔴 Червона зона — тривога в області або районі',
      seoC1Text: 'Позначає області та окремі райони, де зараз активовано сигнал повітряної тривоги. За такого статусу необхідно негайно пройти до найближчого укриття.',
      seoC2Title: '🟡 Жовтий рівень — небезпека в окремих районах',
      seoC2Text: 'Відображає області, де тривога оголошена точково в окремих районах — активні райони підсвічуються червоним, а решта території залишається зеленою.',
      seoC3Title: '💬 Радар-чат та повітряні цілі',
      seoC3Text: 'Стрілки ракет і БПЛА оновлюються на основі відкритих попереджень @kpszsu, а круглий радар-віджет праворуч визначає ваш регіон за геолокацією та транслює свіжі повідомлення місцевих каналів.',
      seoLinksLabel: 'Корисні сервіси:',
      seoLinkOutages: 'Графік відключень світла Дніпро та область (ДТЕК / ЦЕК / YASNO)'
    },
    ru: {
      pageTitle: 'Карта воздушных тревог Украины онлайн сейчас — по районам',
      badge: 'УКРАИНА • МОНИТОРИНГ ТРЕВОГ LIVE',
      linkOutages: '⚡ График света (Днепр)',
      orderText: 'Заказать сайт',
      title: 'Карта воздушных тревог Украины онлайн — мониторинг в реальном времени',
      subtitle: 'Порайонные статусы (красный / жёлтый / зелёный), цели со шлейфом и пусками РФ, линия фронта DeepStateMap, линейка дальности, OLED ночной режим, мини-карта (PiP) и аналитика длительности тревог.',
      statRed: 'Красная зона (Вся область)',
      statYellow: 'Жёлтая зона (Отдельные районы)',
      statGreen: 'Зелёная зона (Спокойно)',
      legRed: 'Красная — тревога по всей области',
      legYellow: 'Жёлтая — частичная тревога (отдельные районы)',
      legGreen: 'Зелёная — тревоги нет',
      listTitle: 'Регионы сейчас',
      listHint: 'Нажмите на область',
      noteTitle: 'Официальные источники и возможности карты:',
      noteText: 'Карта отображает порайонные статусы тревог в реальном времени (обновл. каждые 20 сек), ориентировочные цели с инверсионным шлейфом и пусковыми установками РФ по сводкам Воздушных Сил ВСУ (@kpszsu), линию фронта DeepStateMap, линейку дальности со временем подлёта, ночной OLED-режим, плавающую мини-карту (PiP), аналитику целей, хронологию событий (4 ч), статистику длительности уровней тревоги и живой региональный чат по геолокации (кнопка-радар справа внизу).',
      footerOutages: 'Графики отключений света',
      statusRed: 'Тревога',
      statusYellow: 'Жёлтый уровень',
      statusGreen: 'Спокойно',
      updated: 'Обновлено:',
      raionsLabel: 'р-нов',
      kyivName: 'г. Киев',
      seoH2: 'Онлайн карта воздушных тревог Украины сейчас: зоны, угрозы и региональный чат',
      seoP1: 'Оперативная <strong>карта воздушных тревог Украины онлайн</strong> показывает текущую обстановку во всех 24 областях, г. Киеве, г. Севастополе и АР Крым с порайонной детализацией, полноэкранным режимом, плавающей мини-картой (PiP) при скролле, линией фронта DeepStateMap, панелью «Мой регион» (звёздочка, таймер длительности, ссылка ?region=..., PWA) и автоматическим подключением Telegram-чатов тревог вашего региона.',
      seoC1Title: '🔴 Красная зона — тревога в области или районе',
      seoC1Text: 'Обозначает области и отдельные районы, где сейчас активирован сигнал воздушной тревоги. При таком статусе необходимо немедленно пройти в ближайшее укрытие.',
      seoC2Title: '🟡 Жёлтый уровень — опасность в отдельных районах',
      seoC2Text: 'Отображает области, где тревога объявлена точечно в отдельных районах — активные районы подсвечиваются красным, а остальная территория остаётся зелёной.',
      seoC3Title: '💬 Радар-чат и воздушные цели',
      seoC3Text: 'Стрелки ракет и БПЛА обновляются на основе открытых предупреждений @kpszsu, а круглый радар-виджет справа определяет ваш регион по геолокации и транслирует свежие сообщения местных каналов.',
      seoLinksLabel: 'Полезные сервисы:',
      seoLinkOutages: 'График отключений света Днепр и область (ДТЭК / ЦЭК / YASNO)'
    },
    en: {
      pageTitle: 'Ukraine Air Raid Alerts Map Online — Live District Status',
      badge: 'UKRAINE • LIVE AIR ALERTS',
      linkOutages: '⚡ Power Outages (Dnipro)',
      orderText: 'Order Website',
      title: 'Ukraine Air Raid Alerts Map (Live)',
      subtitle: 'District-level statuses (red / yellow / green), targets with contrails & RF launch sites, live DeepStateMap frontline, range ruler, OLED night mode, draggable PiP mini-map, and alert duration analytics.',
      statRed: 'Red Zone (Full Region)',
      statYellow: 'Yellow Zone (Partial Districts)',
      statGreen: 'Green Zone (Clear)',
      legRed: 'Red — full region air raid alert',
      legYellow: 'Yellow — partial district-level alert',
      legGreen: 'Green — no active alert',
      listTitle: 'Regions Status',
      listHint: 'Click any region',
      noteTitle: 'Official Sources & Map Features:',
      noteText: 'Shows real-time district-level air raid alerts (updated every 20s), approximate air targets with contrails and RF launch sites from @kpszsu, live DeepStateMap frontline, smart range ruler with ETA, OLED night mode, draggable PiP mini-map, target analytics, 4h events timeline, red/yellow/green duration stats, and geolocation-based regional chat (bottom-right radar widget).',
      footerOutages: 'Power Outage Schedules',
      statusRed: 'Alert',
      statusYellow: 'Yellow level',
      statusGreen: 'Clear',
      updated: 'Updated:',
      raionsLabel: 'districts',
      kyivName: 'Kyiv City',
      seoH2: 'Ukraine Air Raid Alerts Map Live: Zones, Threats & Regional Chat',
      seoP1: 'Our real-time <strong>Ukraine air raid alerts map</strong> shows district-level status across all regions of Ukraine, Kyiv City, and Crimea with fullscreen mode, draggable PiP mini-map on scroll, live DeepStateMap frontline, My Region bar (pin, live duration timer, ?region= link, PWA), and geolocation-based Telegram alert chats.',
      seoC1Title: '🔴 Red Zone — Active Region or District Alert',
      seoC1Text: 'Indicates regions and individual districts with an active air raid siren. Proceed immediately to the nearest shelter.',
      seoC2Title: '🟡 Yellow Level — Localized District Alert',
      seoC2Text: 'Indicates regions with alerts in specific districts: active districts are highlighted in red while safe areas remain green.',
      seoC3Title: '💬 Radar Chat & Air Threats',
      seoC3Text: 'Missile and drone vectors update from public @kpszsu alerts, while the bottom-right radar widget detects your region by geolocation and streams local alert channels.',
      seoLinksLabel: 'Useful Services:',
      seoLinkOutages: 'Dnipro & Region Power Outage Schedules (DTEK / CEK / YASNO)'
    }
  };

  function detectLang() {
    const p = (window.location.pathname || '').toLowerCase();
    if (p === '/ru' || p.startsWith('/ru/')) return 'ru';
    if (p === '/en' || p.startsWith('/en/')) return 'en';
    return 'ua';
  }

  const lang = detectLang();
  const dict = I18N[lang] || I18N.ua;

  function applyI18n() {
    document.documentElement.lang = lang === 'ua' ? 'uk' : lang;
    const setText = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
    const setHtml = (id, val) => { const el = document.getElementById(id); if (el) el.innerHTML = val; };
    setText('i18nBadge', dict.badge);
    setText('i18nLinkOutages', dict.linkOutages);
    setText('i18nOrderText', dict.orderText);
    setText('i18nTitle', dict.title);
    setText('i18nSubtitle', dict.subtitle);
    setText('i18nStatRed', dict.statRed);
    setText('i18nStatYellow', dict.statYellow);
    setText('i18nStatGreen', dict.statGreen);
    const legTips = {
      red: dict.legRed,
      yellow: dict.legYellow,
      green: dict.legGreen,
      threats: lang === 'en' ? 'Missiles / UAVs on map' : (lang === 'ru' ? 'Ракеты / БПЛА на карте' : 'Ракети / БПЛА на карті'),
      forecast: lang === 'en' ? 'Air threat forecast' : (lang === 'ru' ? 'Прогноз воздушной угрозы' : 'Прогноз повітряної загрози'),
    };
    setText('i18nLegThreats', lang === 'en' ? 'Targets' : (lang === 'ru' ? 'Цели' : 'Цілі'));
    setText('i18nLegFrontline', 'DeepState');
    setText('i18nLegForecast', lang === 'en' ? 'Forecast' : (lang === 'ru' ? 'Прогноз' : 'Прогноз'));
    document.querySelectorAll('.map-legend [data-legend-action]').forEach((btn) => {
      const act = btn.getAttribute('data-legend-action');
      const tip = legTips[act];
      if (tip) {
        btn.setAttribute('data-full-label', tip);
        btn.setAttribute('title', tip);
        btn.setAttribute('aria-label', tip);
      }
    });
    const dsBtn = document.getElementById('btnToggleMapDetails');
    if (dsBtn) {
      const dsTip = lang === 'en' ? 'Frontline (DeepStateMap)' : (lang === 'ru' ? 'Линия фронта (DeepStateMap)' : 'Лінія фронту (DeepStateMap)');
      dsBtn.setAttribute('data-full-label', dsTip);
      dsBtn.setAttribute('title', dsTip);
    }
    setText('i18nListTitle', dict.listTitle);
    setText('i18nListHint', dict.listHint);
    setText('i18nNoteTitle', dict.noteTitle);
    setHtml('i18nNoteText', dict.noteText);
    setText('i18nSeoH2', dict.seoH2);
    setHtml('i18nSeoP1', dict.seoP1);
    setText('i18nSeoC1Title', dict.seoC1Title);
    setText('i18nSeoC1Text', dict.seoC1Text);
    setText('i18nSeoC2Title', dict.seoC2Title);
    setText('i18nSeoC2Text', dict.seoC2Text);
    setText('i18nSeoC3Title', dict.seoC3Title);
    setText('i18nSeoC3Text', dict.seoC3Text);
    setText('i18nSeoLinksLabel', dict.seoLinksLabel);
    setText('i18nSeoLinkOutages', dict.seoLinkOutages);
    setText('i18nFooterOutages', dict.footerOutages);
  }

  applyI18n();

  const COLORS = {
    red: { fill: '#ff001e', stroke: '#ff3b4e', fillOpacity: 0.68 },
    yellow: { fill: '#ffe600', stroke: '#fff04d', fillOpacity: 0.66 },
    green: { fill: '#16a34a', stroke: '#4ade80', fillOpacity: 0.42 }
  };

  const OBLAST_CENTERS = [
    { coords: [50.4501, 30.5234], ua: 'Київ', ru: 'Киев', en: 'Kyiv', capital: true },
    { coords: [48.4647, 35.0462], ua: 'Дніпро', ru: 'Днепр', en: 'Dnipro' },
    { coords: [49.9935, 36.2304], ua: 'Харків', ru: 'Харьков', en: 'Kharkiv' },
    { coords: [46.4825, 30.7233], ua: 'Одеса', ru: 'Одесса', en: 'Odesa' },
    { coords: [49.8397, 24.0297], ua: 'Львів', ru: 'Львов', en: 'Lviv' },
    { coords: [47.8388, 35.1396], ua: 'Запоріжжя', ru: 'Запорожье', en: 'Zaporizhzhia' },
    { coords: [49.2331, 28.4682], ua: 'Вінниця', ru: 'Винница', en: 'Vinnytsia' },
    { coords: [49.5883, 34.5514], ua: 'Полтава', ru: 'Полтава', en: 'Poltava' },
    { coords: [51.4982, 31.2893], ua: 'Чернігів', ru: 'Чернигов', en: 'Chernihiv' },
    { coords: [49.4444, 32.0598], ua: 'Черкаси', ru: 'Черкассы', en: 'Cherkasy' },
    { coords: [50.2547, 28.6587], ua: 'Житомир', ru: 'Житомир', en: 'Zhytomyr' },
    { coords: [50.9077, 34.7981], ua: 'Суми', ru: 'Сумы', en: 'Sumy' },
    { coords: [49.4229, 26.9871], ua: 'Хмельницький', ru: 'Хмельницкий', en: 'Khmelnytskyi' },
    { coords: [50.6199, 26.2516], ua: 'Рівне', ru: 'Ровно', en: 'Rivne' },
    { coords: [48.9226, 24.7111], ua: 'Івано-Франківськ', ru: 'Ивано-Франковск', en: 'Ivano-Frankivsk' },
    { coords: [49.5535, 25.5948], ua: 'Тернопіль', ru: 'Тернополь', en: 'Ternopil' },
    { coords: [50.7472, 25.3254], ua: 'Луцьк', ru: 'Луцк', en: 'Lutsk' },
    { coords: [48.6208, 22.2879], ua: 'Ужгород', ru: 'Ужгород', en: 'Uzhhorod' },
    { coords: [48.2921, 25.9358], ua: 'Чернівці', ru: 'Черновцы', en: 'Chernivtsi' },
    { coords: [48.5079, 32.2623], ua: 'Кропивницький', ru: 'Кропивницкий', en: 'Kropyvnytskyi' },
    { coords: [46.9750, 31.9946], ua: 'Миколаїв', ru: 'Николаев', en: 'Mykolaiv' },
    { coords: [46.6354, 32.6169], ua: 'Херсон', ru: 'Херсон', en: 'Kherson' },
    { coords: [48.0159, 37.8028], ua: 'Донецьк', ru: 'Донецк', en: 'Donetsk' },
    { coords: [48.5740, 39.3078], ua: 'Луганськ', ru: 'Луганск', en: 'Luhansk' },
    { coords: [44.9521, 34.1024], ua: 'Сімферополь', ru: 'Симферополь', en: 'Simferopol' }
  ];

  let map = null;
  let geoLayer = null;
  let raionsLayer = null;
  let outsideMaskLayer = null;
  let kyivMarker = null;
  let geoData = null;
  let raionsData = null;
  let latestAlerts = null;
  let latestThreats = [];
  let latestMergedThreats = [];
  let latestDailyStats = null;
  let latestForecast = null;
  let activeLegendDetail = null;
  let chatThreats = [];
  let threatsLayer = null;
  let threatEffectsLayer = null;
  let threatAnimTimer = null;
  let activeThreatAnimations = [];
  let renderedThreatSnapshots = new Map();
  let showThreats = true;
  let showFrontline = true;
  let showForecast = true;
  let liveFrontlineData = null;
  const featureLayersByUkName = {};

  // === Enhanced Features State (#1, #2, #3, #4, #7, #8) ===
  const REGION_CENTERS = {
    'Вінницька область': [49.233, 28.468],
    'Волинська область': [50.747, 25.325],
    'Дніпропетровська область': [48.465, 35.046],
    'Донецька область': [48.016, 37.802],
    'Житомирська область': [50.255, 28.659],
    'Закарпатська область': [48.621, 22.288],
    'Запорізька область': [47.839, 35.139],
    'Івано-Франківська область': [48.923, 24.711],
    'Київська область': [50.450, 30.523],
    'м. Київ': [50.450, 30.523],
    'Кіровоградська область': [48.508, 32.262],
    'Луганська область': [48.574, 39.308],
    'Львівська область': [49.840, 24.029],
    'Миколаївська область': [46.975, 31.995],
    'Одеська область': [46.483, 30.723],
    'Полтавська область': [49.588, 34.551],
    'Рівненська область': [50.620, 26.252],
    'Сумська область': [50.908, 34.798],
    'Тернопільська область': [49.554, 25.595],
    'Харківська область': [49.994, 36.230],
    'Херсонська область': [46.635, 32.617],
    'Хмельницька область': [49.423, 26.987],
    'Черкаська область': [49.444, 32.060],
    'Чернівецька область': [48.292, 25.935],
    'Чернігівська область': [51.498, 31.289],
    'Автономна Республіка Крим': [44.952, 34.102],
    'м. Севастополь': [44.616, 33.525],
    'Севастополь': [44.616, 33.525]
  };

  const REGION_SLUGS = {
    vinnytsia: 'Вінницька область',
    volyn: 'Волинська область',
    dnipro: 'Дніпропетровська область',
    donetsk: 'Донецька область',
    zhytomyr: 'Житомирська область',
    zakarpattia: 'Закарпатська область',
    zaporizhzhia: 'Запорізька область',
    'ivano-frankivsk': 'Івано-Франківська область',
    kyivska: 'Київська область',
    kyiv: 'м. Київ',
    kropyvnytskyi: 'Кіровоградська область',
    kirovohrad: 'Кіровоградська область',
    luhansk: 'Луганська область',
    lviv: 'Львівська область',
    mykolaiv: 'Миколаївська область',
    odesa: 'Одеська область',
    poltava: 'Полтавська область',
    rivne: 'Рівненська область',
    sumy: 'Сумська область',
    ternopil: 'Тернопільська область',
    kharkiv: 'Харківська область',
    kherson: 'Херсонська область',
    khmelnytskyi: 'Хмельницька область',
    cherkasy: 'Черкаська область',
    chernivtsi: 'Чернівецька область',
    chernihiv: 'Чернігівська область',
    crimea: 'Автономна Республіка Крим',
    sevastopol: 'Севастополь'
  };
  const REGION_TO_SLUG = {};
  Object.entries(REGION_SLUGS).forEach(([slug, name]) => {
    if (!REGION_TO_SLUG[name]) REGION_TO_SLUG[name] = slug;
  });

  const SPEED_KMH_BY_KIND = {
    drone: [150, 200],
    jet_drone: [450, 600],
    banderol: [500, 650],
    missile: [750, 900],
    kab: [600, 800],
    jet_kab: [800, 1050],
    ballistic: [4500, 6500],
    recon: [100, 140]
  };

  // Realistic operational max range (km) from launch point
  const MAX_RANGE_KM_BY_KIND = {
    kab: 80,          // Standard UMPK glide bomb: 40–80 km
    jet_kab: 300,     // Jet-assisted KAB: up to ~300 km
    recon: 180,       // Recon UAV radio/control radius: ~100–180 km
    banderol: 500,    // S8000 Banderol: up to ~500 km
    ballistic: 550,   // Ground-launched Iskander-M / KN-23: ~500–550 km (Kinzhal air-launched up to 2000 km)
    jet_drone: 1500,  // Jet Shahed: 1000–1500 km
    drone: 2000,      // Shahed-136: up to ~2000 km
    missile: 5500     // Cruise missile (Kh-101 / Kalibr): 1500–5500 km
  };

  // Anchor points for real Russian launch regions & occupied Crimea / frontline
  const RF_MAINLAND_ANCHORS = [
    [52.10, 32.18], [52.35, 32.90], [51.90, 33.80], // Bryansk border
    [51.45, 34.45], [51.18, 35.25], [50.90, 35.75], // Kursk border
    [50.32, 36.28], [50.25, 37.10], [50.05, 37.90], // Belgorod border
    [49.85, 38.45], [49.40, 39.85], [48.92, 40.25], // Rostov / Millerovo border
    [47.24, 38.90], [46.71, 38.27], [46.05, 38.17], [44.72, 37.77] // Taganrog / Yeisk / Primorsko-Akhtarsk / Novorossiysk
  ];
  const CRIMEA_LAUNCH_ANCHORS = [
    [46.11, 33.69], [45.71, 34.39], [45.35, 32.49], [45.03, 35.38], [44.62, 33.53]
  ];
  const FRONTLINE_FALLBACK_ANCHORS = [
    [46.48, 32.85], [46.75, 33.65], [47.35, 35.40], [47.65, 36.65],
    [48.10, 37.65], [48.70, 37.95], [49.25, 38.10], [49.75, 37.95]
  ];

  function minDistToAnchorsKm(lat, lng, anchors) {
    let best = Infinity;
    for (let i = 0; i < anchors.length; i++) {
      const d = haversineKm(lat, lng, anchors[i][0], anchors[i][1]);
      if (d < best) best = d;
    }
    return best;
  }

  function getMinLaunchDistKm(lat, lng, kind) {
    if (isPointInRussia(lat, lng)) return 0;
    let best = minDistToAnchorsKm(lat, lng, RF_MAINLAND_ANCHORS);
    const dCrimea = minDistToAnchorsKm(lat, lng, CRIMEA_LAUNCH_ANCHORS);
    if (dCrimea < best) best = dCrimea;

    // Frontline-launched systems (KAB, Jet KAB, Recon) can operate from occupied territory edges
    if (kind === 'kab' || kind === 'jet_kab' || kind === 'recon') {
      const dFallback = minDistToAnchorsKm(lat, lng, FRONTLINE_FALLBACK_ANCHORS);
      if (dFallback < best) best = dFallback;
      if (liveFrontlineData && Array.isArray(liveFrontlineData.features)) {
        if (isPointInOccupiedTerritory(lat, lng)) return 0;
        for (const f of liveFrontlineData.features) {
          if (f?.properties?.zone !== 'occupied' || !f.geometry) continue;
          const rings = f.geometry.type === 'Polygon'
            ? [f.geometry.coordinates?.[0]]
            : (f.geometry.type === 'MultiPolygon' ? f.geometry.coordinates.map((p) => p?.[0]) : []);
          for (const ring of rings) {
            if (!Array.isArray(ring) || !ring.length) continue;
            const step = Math.max(1, Math.floor(ring.length / 80));
            for (let i = 0; i < ring.length; i += step) {
              const pt = ring[i];
              if (!pt || pt.length < 2) continue;
              const d = haversineKm(lat, lng, pt[1], pt[0]);
              if (d < best) best = d;
            }
          }
        }
      }
    }
    return best;
  }

  function getReachabilityInfo(km, kind, launchKmOverride) {
    const maxKm = MAX_RANGE_KM_BY_KIND[kind] || 5500;
    const effectiveKm = Number.isFinite(launchKmOverride) ? Math.max(km, launchKmOverride) : km;
    if (effectiveKm <= maxKm) {
      return { inRange: true, maxKm, effectiveKm, text: formatEtaFromKm(km, kind) };
    }
    const viaOrigin = Number.isFinite(launchKmOverride) && km <= maxKm && launchKmOverride > maxKm;
    const outTxt = viaOrigin
      ? (lang === 'en'
          ? `out of RF reach (~${Math.round(launchKmOverride)} > ${maxKm} km)`
          : (lang === 'ru'
              ? `не долетит из РФ/ТОТ (~${Math.round(launchKmOverride)} > ${maxKm} км)`
              : `не долетить з РФ/ТОТ (~${Math.round(launchKmOverride)} > ${maxKm} км)`))
      : (lang === 'en'
          ? `out of range (>${maxKm} km)`
          : (lang === 'ru' ? `не долетит (>${maxKm} км)` : `не долетить (>${maxKm} км)`));
    return { inRange: false, maxKm, effectiveKm, text: outTxt };
  }

  let pinnedRegion = '';
  try { pinnedRegion = localStorage.getItem('kray_karta_pinned_region') || ''; } catch {}
  let selectedMyRegion = pinnedRegion || 'Дніпропетровська область';
  let userManuallyPickedMyRegion = false;
  let browserNotifEnabled = false;
  try { browserNotifEnabled = localStorage.getItem('kray_karta_notif_enabled') === '1' && typeof Notification !== 'undefined' && Notification.permission === 'granted'; } catch {}
  let userGeoCoords = null;
  let timelineFilter = 'all';
  let serverTimelineEvents = [];
  let clientTimelineEvents = [];
  try {
    const savedTl = JSON.parse(localStorage.getItem('kray_karta_timeline_v1') || '[]');
    if (Array.isArray(savedTl)) {
      const cut = Date.now() - 4 * 3600 * 1000;
      clientTimelineEvents = savedTl.filter((e) => e && e.at && Date.parse(e.at) >= cut);
    }
  } catch {}
  const prevMapRegionStatuses = new Map();
  const baseDocTitle = document.title;
  let toastTimer = null;
  let pendingRegionParamApplied = false;
  let urlRegionParam = '';
  try {
    const sp = new URLSearchParams(window.location.search || '');
    urlRegionParam = (sp.get('region') || '').trim();
  } catch {}
  let nightModeOpen = false;
  let nightWakeLock = null;
  let rulerActive = false;
  let rulerPoints = [];
  let rulerLayer = null;
  let deferredInstallPrompt = null;

  function resolveRegionFromParam(param) {
    if (!param) return '';
    const p = String(param).trim().toLowerCase();
    if (REGION_SLUGS[p]) return REGION_SLUGS[p];
    const match = Object.keys(REGION_CENTERS).find((n) => n.toLowerCase() === p || n.toLowerCase().includes(p));
    return match || '';
  }

  function getMonitoredRegion() {
    if (pinnedRegion && REGION_CENTERS[pinnedRegion]) return pinnedRegion;
    if (selectedMyRegion && REGION_CENTERS[selectedMyRegion]) return selectedMyRegion;
    if (typeof activeChatRegion !== 'undefined' && activeChatRegion && REGION_CENTERS[activeChatRegion]) return activeChatRegion;
    return 'Дніпропетровська область';
  }

  function getShortRegionLabel(ukName) {
    if (!ukName) return '';
    return String(ukName).replace(' область', '').replace('Автономна Республіка Крим', 'Крим');
  }

  function showKartaToast(msg) {
    const el = document.getElementById('kartaToast');
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.hidden = true; }, 2600);
  }

  function haversineKm(lat1, lon1, lat2, lon2) {
    const R = 6371;
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = Math.sin(dLat / 2) ** 2 +
      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * Math.sin(dLon / 2) ** 2;
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }

  function formatEtaFromKm(km, kind) {
    const range = SPEED_KMH_BY_KIND[kind] || SPEED_KMH_BY_KIND.drone;
    const minFast = Math.max(1, Math.round((km / range[1]) * 60));
    const minSlow = Math.max(minFast, Math.round((km / range[0]) * 60));
    if (minSlow <= 2) return lang === 'en' ? '~1–2 min' : (lang === 'ru' ? '~1–2 мин' : '~1–2 хв');
    if (minFast >= 90) {
      const h1 = (minFast / 60).toFixed(1);
      const h2 = (minSlow / 60).toFixed(1);
      return lang === 'en' ? `~${h1}–${h2} h` : (lang === 'ru' ? `~${h1}–${h2} ч` : `~${h1}–${h2} год`);
    }
    if (minFast === minSlow) return lang === 'en' ? `~${minFast} min` : (lang === 'ru' ? `~${minFast} мин` : `~${minFast} хв`);
    return lang === 'en' ? `~${minFast}–${minSlow} min` : (lang === 'ru' ? `~${minFast}–${minSlow} мин` : `~${minFast}–${minSlow} хв`);
  }

  const REGION_CITY_GENITIVE = {
    'Вінницька область': { uk: 'Вінниці', ru: 'Винницы', en: 'Vinnytsia' },
    'Волинська область': { uk: 'Луцька', ru: 'Луцка', en: 'Lutsk' },
    'Дніпропетровська область': { uk: 'Дніпра', ru: 'Днепра', en: 'Dnipro' },
    'Донецька область': { uk: 'Донецька', ru: 'Донецка', en: 'Donetsk' },
    'Житомирська область': { uk: 'Житомира', ru: 'Житомира', en: 'Zhytomyr' },
    'Закарпатська область': { uk: 'Ужгорода', ru: 'Ужгорода', en: 'Uzhhorod' },
    'Запорізька область': { uk: 'Запоріжжя', ru: 'Запорожья', en: 'Zaporizhzhia' },
    'Івано-Франківська область': { uk: 'Івано-Франківська', ru: 'Ивано-Франковска', en: 'Ivano-Frankivsk' },
    'Київська область': { uk: 'Києва', ru: 'Киева', en: 'Kyiv' },
    'м. Київ': { uk: 'Києва', ru: 'Киева', en: 'Kyiv' },
    'Кіровоградська область': { uk: 'Кропивницького', ru: 'Кропивницкого', en: 'Kropyvnytskyi' },
    'Луганська область': { uk: 'Луганська', ru: 'Луганска', en: 'Luhansk' },
    'Львівська область': { uk: 'Львова', ru: 'Львова', en: 'Lviv' },
    'Миколаївська область': { uk: 'Миколаєва', ru: 'Николаева', en: 'Mykolaiv' },
    'Одеська область': { uk: 'Одеси', ru: 'Одессы', en: 'Odesa' },
    'Полтавська область': { uk: 'Полтави', ru: 'Полтавы', en: 'Poltava' },
    'Рівненська область': { uk: 'Рівного', ru: 'Ровно', en: 'Rivne' },
    'Сумська область': { uk: 'Сум', ru: 'Сум', en: 'Sumy' },
    'Тернопільська область': { uk: 'Тернополя', ru: 'Тернополя', en: 'Ternopil' },
    'Харківська область': { uk: 'Харкова', ru: 'Харькова', en: 'Kharkiv' },
    'Херсонська область': { uk: 'Херсона', ru: 'Херсона', en: 'Kherson' },
    'Хмельницька область': { uk: 'Хмельницького', ru: 'Хмельницкого', en: 'Khmelnytskyi' },
    'Черкаська область': { uk: 'Черкас', ru: 'Черкасс', en: 'Cherkasy' },
    'Чернівецька область': { uk: 'Чернівців', ru: 'Черновцов', en: 'Chernivtsi' },
    'Чернігівська область': { uk: 'Чернігова', ru: 'Чернигова', en: 'Chernihiv' },
    'Автономна Республіка Крим': { uk: 'Сімферополя', ru: 'Симферополя', en: 'Simferopol' },
    'м. Севастополь': { uk: 'Севастополя', ru: 'Севастополя', en: 'Sevastopol' },
    'Севастополь': { uk: 'Севастополя', ru: 'Севастополя', en: 'Sevastopol' }
  };

  function getDistanceOrigin() {
    if (userGeoCoords && Array.isArray(userGeoCoords)) {
      return { coords: userGeoCoords, label: lang === 'en' ? 'your location' : (lang === 'ru' ? 'вас' : 'вас') };
    }
    const reg = getMonitoredRegion();
    const coords = REGION_CENTERS[reg];
    if (coords) {
      const city = REGION_CITY_GENITIVE[reg];
      const lbl = city ? (lang === 'en' ? city.en : (lang === 'ru' ? city.ru : city.uk)) : getShortRegionLabel(reg);
      return { coords, label: lbl };
    }
    return null;
  }

  function formatAlertDuration(isoStr) {
    if (!isoStr || String(isoStr).startsWith('1970-')) return '';
    const startMs = Date.parse(isoStr);
    if (!Number.isFinite(startMs)) return '';
    const diffSec = Math.floor((Date.now() - startMs) / 1000);
    if (diffSec < 0) return '';
    if (diffSec > 30 * 86400) {
      return lang === 'en' ? 'Permanent' : (lang === 'ru' ? 'Постоянная' : 'Постійна');
    }
    const h = Math.floor(diffSec / 3600);
    const m = Math.floor((diffSec % 3600) / 60);
    const s = diffSec % 60;
    const pad = (n) => String(n).padStart(2, '0');
    return h > 0 ? `${h}:${pad(m)}:${pad(s)}` : `${pad(m)}:${pad(s)}`;
  }

  function formatCompactDuration(isoStr) {
    if (!isoStr || String(isoStr).startsWith('1970-')) return '';
    const startMs = Date.parse(isoStr);
    if (!Number.isFinite(startMs)) return '';
    const diffSec = Math.floor((Date.now() - startMs) / 1000);
    if (diffSec < 0 || diffSec > 30 * 86400) return '';
    const h = Math.floor(diffSec / 3600);
    const m = Math.floor((diffSec % 3600) / 60);
    if (lang === 'en') return h > 0 ? `${h}h ${m}m` : `${m}m`;
    if (lang === 'ru') return h > 0 ? `${h}ч ${m}м` : `${m}м`;
    return h > 0 ? `${h}г ${m}хв` : `${m}хв`;
  }

  function getRegionAlertBadges(ukName, info) {
    const badges = [];
    const seen = new Set();
    const pushBadge = (key, icon, uk, ru, en) => {
      if (seen.has(key)) return;
      seen.add(key);
      badges.push({ key, icon, label: lang === 'en' ? en : (lang === 'ru' ? ru : uk) });
    };

    const upType = info && info.alertType ? String(info.alertType).toUpperCase() : '';
    if (upType.includes('ARTILLERY')) pushBadge('artillery', '💥', 'Артобстріл', 'Артобстрел', 'Artillery');
    if (upType.includes('URBAN')) pushBadge('urban_fights', '⚠️', 'Вуличні бої', 'Уличные бои', 'Urban fights');
    if (upType.includes('CHEM')) pushBadge('chemical', '☣️', 'Хім. загроза', 'Хим. угроза', 'Chemical');
    if (upType.includes('NUCLEAR') || upType.includes('RAD')) pushBadge('nuclear', '☢️', 'Рад. загроза', 'Рад. угроза', 'Radiation');

    if (info && info.status !== 'green') {
      const pool = Array.isArray(latestThreats) ? latestThreats : [];
      pool.forEach((t) => {
        if (!t) return;
        const obMatch = t.oblast === ukName || (ukName === 'м. Київ' && t.oblast === 'м. Київ');
        if (!obMatch) return;
        const txt = String(t.text || '').toLowerCase();
        if (/артобстр|артилер|рсзв/.test(txt)) pushBadge('artillery', '💥', 'Артобстріл', 'Артобстрел', 'Artillery');
        if (/вуличн.*бо|уличн.*бо/.test(txt)) pushBadge('urban_fights', '⚠️', 'Вуличні бої', 'Уличные бои', 'Urban fights');
        if (/хімічн|химич/.test(txt)) pushBadge('chemical', '☣️', 'Хім. загроза', 'Хим. угроза', 'Chemical');
        if (/радіац|радиац/.test(txt)) pushBadge('nuclear', '☢️', 'Рад. загроза', 'Рад. угроза', 'Radiation');
        if (t.kind === 'ballistic') pushBadge('ballistic', getThreatIconSvg('ballistic', 14), 'Балістика', 'Баллистика', 'Ballistic');
        else if (t.kind === 'missile') pushBadge('missile', getThreatIconSvg('missile', 14), 'Ракета', 'Ракета', 'Missile');
        else if (t.kind === 'banderol') pushBadge('banderol', getThreatIconSvg('banderol', 14), 'Бандероль', 'Бандероль', 'Banderol');
        else if (t.kind === 'kab') pushBadge('kab', getThreatIconSvg('kab', 14), 'КАБ', 'КАБ', 'KAB');
        else if (t.kind === 'jet_kab') pushBadge('jet_kab', getThreatIconSvg('jet_kab', 14), 'Реакт. КАБ', 'Реакт. КАБ', 'Jet KAB');
        else if (t.kind === 'jet_drone') pushBadge('jet_drone', getThreatIconSvg('jet_drone', 14), 'Реакт. БПЛА', 'Реакт. БПЛА', 'Jet UAV');
        else if (t.kind === 'drone') pushBadge('drone', getThreatIconSvg('drone', 14), 'БПЛА', 'БПЛА', 'UAV');
        else if (t.kind === 'recon') pushBadge('recon', getThreatIconSvg('recon', 14), 'Розвідник', 'Разведчик', 'Recon UAV');
      });
    }
    return badges;
  }

  function renderTypeBadgesHtml(badges) {
    if (!badges || !badges.length) return '';
    return badges.map((b) => `<span class="alert-type-chip is-${b.key}">${b.icon} ${escapeHtml(b.label)}</span>`).join('');
  }

  function maybeSendBrowserNotification(region, prevSt, currSt, info) {
    if (!browserNotifEnabled || typeof Notification === 'undefined' || Notification.permission !== 'granted') return;
    if (region !== getMonitoredRegion()) return;
    if (!prevSt || prevSt === currSt) return;
    const isEn = lang === 'en';
    const isRu = lang === 'ru';
    let title = '';
    let body = '';
    if (currSt === 'red') {
      title = `🔴 ${isEn ? 'Air raid alert' : (isRu ? 'Воздушная тревога' : 'Повітряна тривога')} — ${region}`;
      body = isEn ? 'Proceed to the nearest shelter.' : (isRu ? 'Пройдите в ближайшее укрытие.' : 'Пройдіть до найближчого укриття.');
    } else if (currSt === 'yellow' && prevSt === 'green') {
      title = `🟡 ${isEn ? 'Yellow level' : (isRu ? 'Жёлтый уровень' : 'Жовтий рівень')} — ${region}`;
      const d = info && Array.isArray(info.activeDistricts) ? info.activeDistricts.slice(0, 4).join(', ') : '';
      body = d || (isEn ? 'Check active districts on the map.' : (isRu ? 'Проверьте районы на карте.' : 'Перевірте райони на карті.'));
    } else if (currSt === 'green') {
      title = `🟢 ${isEn ? 'All clear' : (isRu ? 'Отбой тревоги' : 'Відбій тривоги')} — ${region}`;
      body = isEn ? 'No active alert in your region.' : (isRu ? 'В вашем регионе спокойно.' : 'У вашому регіоні зараз спокійно.');
    }
    if (!title) return;
    try {
      new Notification(title, { body, icon: '/karta-trevog/icon-192.png', tag: `karta-${region}` });
    } catch {}
  }

  function recordClientTransitions(regionsMap) {
    if (!regionsMap) return;
    const isFirst = prevMapRegionStatuses.size === 0;
    let added = false;
    Object.entries(regionsMap).forEach(([ukName, info]) => {
      const currSt = (info && info.status) || 'green';
      const prevSt = prevMapRegionStatuses.get(ukName);
      prevMapRegionStatuses.set(ukName, currSt);
      if (isFirst || !prevSt || prevSt === currSt) return;
      maybeSendBrowserNotification(ukName, prevSt, currSt, info);
      const eventType = currSt === 'green' ? 'alert_off' : (currSt === 'red' ? 'alert_on' : 'partial_on');
      const rawAt = currSt === 'green' ? info.disabledAt : info.enabledAt;
      clientTimelineEvents.unshift({
        id: `cl_${ukName}_${eventType}_${Date.now()}`,
        eventType,
        region: ukName,
        districts: (info.activeDistricts || []).slice(0, 5),
        at: rawAt || new Date().toISOString()
      });
      added = true;
    });
    if (added) {
      const cut = Date.now() - 4 * 3600 * 1000;
      clientTimelineEvents = clientTimelineEvents.filter((e) => Date.parse(e.at) >= cut).slice(0, 80);
      try { localStorage.setItem('kray_karta_timeline_v1', JSON.stringify(clientTimelineEvents)); } catch {}
      renderAlertsTimeline();
    }
  }

  function flyToRegionByName(ukName) {
    if (!map || !ukName) return;
    if (ukName === 'м. Київ' && kyivMarker) {
      map.flyTo([50.4501, 30.5234], 9, { duration: 0.7 });
      kyivMarker.openTooltip();
    } else if (featureLayersByUkName[ukName]) {
      const lyr = featureLayersByUkName[ukName];
      map.fitBounds(lyr.getBounds(), { padding: [30, 30], maxZoom: 8 });
      if (typeof lyr.openTooltip === 'function') lyr.openTooltip();
    } else if (REGION_CENTERS[ukName]) {
      map.flyTo(REGION_CENTERS[ukName], 8, { duration: 0.7 });
    }
  }

  function togglePinRegion(ukName) {
    if (!ukName) return;
    if (pinnedRegion === ukName) {
      pinnedRegion = '';
      try { localStorage.removeItem('kray_karta_pinned_region'); } catch {}
      showKartaToast(lang === 'en' ? 'Region unpinned' : (lang === 'ru' ? 'Регион откреплён' : 'Регіон відкріплено'));
    } else {
      pinnedRegion = ukName;
      selectedMyRegion = ukName;
      try { localStorage.setItem('kray_karta_pinned_region', ukName); } catch {}
      showKartaToast(lang === 'en' ? `⭐ Pinned: ${getShortRegionLabel(ukName)}` : (lang === 'ru' ? `⭐ Закреплён: ${getShortRegionLabel(ukName)}` : `⭐ Закріплено: ${getShortRegionLabel(ukName)}`));
      if (typeof loadRegionThreats === 'function' && activeChatRegion !== ukName) {
        loadRegionThreats(ukName);
      }
    }
    renderMapAndList();
    renderAlertsTimeline();
    if (typeof renderAlertDurations === 'function') renderAlertDurations();
    updateNightModeUI();
  }

  function shareSelectedRegion() {
    const reg = getMonitoredRegion();
    const slug = REGION_TO_SLUG[reg] || reg;
    const base = `${window.location.origin}${window.location.pathname}`;
    const url = `${base}?region=${encodeURIComponent(slug)}`;
    if (navigator.share) {
      navigator.share({ title: baseDocTitle, url }).catch(() => {});
      return;
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url)
        .then(() => showKartaToast(lang === 'en' ? '🔗 Region link copied' : (lang === 'ru' ? '🔗 Ссылка на регион скопирована' : '🔗 Посилання на регіон скопійовано')))
        .catch(() => showKartaToast(url));
    } else {
      showKartaToast(url);
    }
  }

  function populateRegionSelects() {
    const names = Object.keys(REGION_CENTERS).filter((n) => n !== 'м. Севастополь').sort((a, b) => a.localeCompare(b, 'uk'));
    const html = names.map((n) => `<option value="${escapeHtml(n)}">${escapeHtml(n)}</option>`).join('');
    ['myRegionSelect', 'nightRegionSelect'].forEach((id) => {
      const sel = document.getElementById(id);
      if (!sel) return;
      if (sel.innerHTML !== html) sel.innerHTML = html;
      const cur = getMonitoredRegion();
      if (sel.value !== cur && names.includes(cur)) sel.value = cur;
    });
  }

  function renderMyRegionBar() {
    populateRegionSelects();
    const reg = getMonitoredRegion();
    const info = (latestAlerts && latestAlerts.regions) ? latestAlerts.regions[reg] : null;
    const st = info ? info.status : 'green';
    const pinBtn = document.getElementById('btnPinMyRegion');
    if (pinBtn) {
      const isPin = pinnedRegion === reg;
      pinBtn.classList.toggle('is-pinned', isPin);
      pinBtn.setAttribute('aria-pressed', isPin ? 'true' : 'false');
      pinBtn.textContent = isPin ? '★' : '☆';
    }
    const pill = document.getElementById('myRegionStatusPill');
    const stText = document.getElementById('myRegionStatusText');
    const timerEl = document.getElementById('myRegionTimer');
    const badgesEl = document.getElementById('myRegionTypeBadges');
    const lblEl = document.getElementById('i18nMyRegionLabel');
    if (lblEl) lblEl.textContent = lang === 'en' ? 'My region:' : (lang === 'ru' ? 'Мой регион:' : 'Мій регіон:');
    if (pill) {
      pill.classList.remove('is-red', 'is-yellow', 'is-green');
      pill.classList.add(`is-${st}`);
    }
    if (stText) stText.textContent = info ? getStatusLabel(st) : '—';
    if (timerEl) {
      const dur = st !== 'green' && info ? formatAlertDuration(info.enabledAt) : '';
      timerEl.textContent = dur;
      timerEl.hidden = !dur;
    }
    if (badgesEl) {
      badgesEl.innerHTML = info ? renderTypeBadgesHtml(getRegionAlertBadges(reg, info)) : '';
    }
  }

  async function loadAlertsTimeline() {
    try {
      const resp = await fetch('/api/alerts-timeline');
      if (!resp.ok) return;
      const json = await resp.json();
      if (json && json.success && Array.isArray(json.events)) {
        serverTimelineEvents = json.events;
        renderAlertsTimeline();
      }
    } catch {}
  }

  function renderAlertsTimeline() {
    const listEl = document.getElementById('alertsTimelineList');
    const subEl = document.getElementById('timelineCountLabel');
    const titleEl = document.getElementById('i18nTimelineTitle');
    const fAll = document.getElementById('tlFilterAll');
    const fMine = document.getElementById('tlFilterMine');
    if (!listEl) return;
    if (titleEl) {
      titleEl.textContent = lang === 'en'
        ? '🕒 Events Timeline (last 4h)'
        : (lang === 'ru' ? '🕒 Хронология событий (последние 4 ч)' : '🕒 Хронологія подій (останні 4 год)');
    }
    if (fAll) fAll.textContent = lang === 'en' ? 'All Ukraine' : (lang === 'ru' ? 'Вся Украина' : 'Вся Україна');
    const monReg = getMonitoredRegion();
    if (fMine) fMine.textContent = getShortRegionLabel(monReg) || (lang === 'en' ? 'My region' : (lang === 'ru' ? 'Мой регион' : 'Мій регіон'));

    const cut = Date.now() - 4 * 3600 * 1000;
    const merged = [];
    const seen = new Set();
    [...clientTimelineEvents, ...serverTimelineEvents].forEach((ev) => {
      if (!ev || !ev.at) return;
      const ms = Date.parse(ev.at);
      if (!Number.isFinite(ms) || ms < cut) return;
      const key = `${ev.eventType}|${ev.region}|${ev.kind || ''}|${ev.label || ''}|${Math.floor(ms / 60000)}`;
      if (seen.has(key)) return;
      seen.add(key);
      merged.push(ev);
    });
    merged.sort((a, b) => Date.parse(b.at) - Date.parse(a.at));
    const filtered = timelineFilter === 'mine'
      ? merged.filter((e) => e.region === monReg)
      : merged;
    if (subEl) {
      subEl.textContent = lang === 'en' ? `${filtered.length} events` : (lang === 'ru' ? `${filtered.length} событий` : `${filtered.length} подій`);
    }

    // Render 4h regional events charts (stacked 30-min intervals + stacked region breakdown)
    const chartsGrid = document.getElementById('timelineChartsGrid');
    const barsEl = document.getElementById('tlIntervalBars');
    const legendEl = document.getElementById('tlIntervalLegend');
    const peakEl = document.getElementById('tlIntervalPeak');
    const regBarsEl = document.getElementById('tlRegionBars');
    const intTitleEl = document.getElementById('tlIntervalChartTitle');
    const regTitleEl = document.getElementById('tlRegionChartTitle');
    if (chartsGrid && barsEl && regBarsEl) {
      if (!filtered.length) {
        chartsGrid.hidden = true;
      } else {
        chartsGrid.hidden = false;
        const evBucketKey = (ev) => {
          if (ev.eventType === 'alert_on') return 'alert_on';
          if (ev.eventType === 'partial_on') return 'partial_on';
          if (ev.eventType === 'alert_off') return 'alert_off';
          return 'threat';
        };
        const evMeta = {
          alert_on:   { uk: 'Тривога',       ru: 'Тревога',        en: 'Alert' },
          partial_on: { uk: 'Жовтий рівень', ru: 'Жёлтый уровень', en: 'Yellow level' },
          alert_off:  { uk: 'Відбій',        ru: 'Отбой',          en: 'All clear' },
          threat:     { uk: 'Цілі / події',  ru: 'Цели / события', en: 'Targets' }
        };
        const orderKeys = ['alert_on', 'partial_on', 'alert_off', 'threat'];

        if (intTitleEl) {
          intTitleEl.textContent = timelineFilter === 'mine'
            ? (lang === 'en' ? `Activity: ${getShortRegionLabel(monReg)} (4h)` : (lang === 'ru' ? `Активность: ${getShortRegionLabel(monReg)} (4 ч)` : `Активність: ${getShortRegionLabel(monReg)} (4 год)`))
            : (lang === 'en' ? 'Regional activity (last 4h)' : (lang === 'ru' ? 'Активность по регионам (последние 4 ч)' : 'Активність по регіонах (останні 4 год)'));
        }
        if (regTitleEl) {
          regTitleEl.textContent = timelineFilter === 'mine'
            ? (lang === 'en' ? 'Events by type' : (lang === 'ru' ? 'Распределение по типам' : 'Розподіл за типами'))
            : (lang === 'en' ? 'Events by region' : (lang === 'ru' ? 'Распределение по областям' : 'Розподіл подій за областями'));
        }

        const nowMs = Date.now();
        const slotMs = 30 * 60 * 1000;
        const startSlotMs = Math.floor((nowMs - 4 * 3600 * 1000) / slotMs) * slotMs + slotMs;
        const buckets = [];
        for (let i = 0; i < 8; i++) {
          const sMs = startSlotMs + i * slotMs;
          const lbl = new Date(sMs).toLocaleTimeString('uk-UA', { timeZone: 'Europe/Kyiv', hour: '2-digit', minute: '2-digit' });
          buckets.push({ start: sMs, end: sMs + slotMs, lbl, total: 0, counts: { alert_on: 0, partial_on: 0, alert_off: 0, threat: 0 } });
        }
        const totalByType = { alert_on: 0, partial_on: 0, alert_off: 0, threat: 0 };
        const byRegion = new Map();
        filtered.forEach((ev) => {
          const ms = Date.parse(ev.at);
          if (!Number.isFinite(ms)) return;
          const bk = evBucketKey(ev);
          totalByType[bk] += 1;
          let bIdx = Math.floor((ms - startSlotMs) / slotMs);
          if (bIdx < 0) bIdx = 0;
          if (bIdx > 7) bIdx = 7;
          buckets[bIdx].counts[bk] += 1;
          buckets[bIdx].total += 1;
          const reg = ev.region || (lang === 'en' ? 'Other' : 'Інше');
          if (!byRegion.has(reg)) byRegion.set(reg, { total: 0, counts: { alert_on: 0, partial_on: 0, alert_off: 0, threat: 0 } });
          const entry = byRegion.get(reg);
          entry.total += 1;
          entry.counts[bk] += 1;
        });

        let maxBucket = 1;
        let peakBucket = null;
        buckets.forEach((b) => {
          if (b.total > maxBucket) maxBucket = b.total;
          if (b.total > 0 && (!peakBucket || b.total > peakBucket.total)) peakBucket = b;
        });
        if (peakEl) {
          peakEl.textContent = peakBucket
            ? (lang === 'en' ? `Peak: ${peakBucket.lbl} (${peakBucket.total})` : (lang === 'ru' ? `Пик: ${peakBucket.lbl} (${peakBucket.total})` : `Пік: ${peakBucket.lbl} (${peakBucket.total})`))
            : '';
        }

        barsEl.innerHTML = buckets.map((b) => {
          const barPx = b.total > 0 ? Math.max(10, Math.round((b.total / maxBucket) * 86)) : 0;
          const tip = b.total > 0
            ? `${b.lbl}: ${b.total} (${orderKeys.filter((k) => b.counts[k] > 0).map((k) => `${evMeta[k][lang] || evMeta[k].uk}: ${b.counts[k]}`).join(', ')})`
            : `${b.lbl}: 0`;
          const segsHtml = b.total > 0
            ? orderKeys.filter((k) => b.counts[k] > 0).map((k) => {
                const segPct = (b.counts[k] / b.total) * 100;
                return `<span class="tl-bar-seg is-${k}" style="height:${segPct.toFixed(1)}%;"></span>`;
              }).join('')
            : '';
          return `
            <div class="tl-bar-col" title="${escapeHtml(tip)}">
              <span class="tl-bar-val">${b.total > 0 ? b.total : ''}</span>
              <div class="tl-bar-stack" style="height:${barPx}px;">${segsHtml}</div>
              <span class="tl-bar-lbl">${b.lbl}</span>
            </div>`;
        }).join('');

        if (legendEl) {
          legendEl.innerHTML = orderKeys
            .filter((k) => k !== 'threat' || totalByType.threat > 0)
            .map((k) => `<span class="tl-legend-pill"><span class="tl-legend-dot is-${k}"></span><span>${evMeta[k][lang] || evMeta[k].uk}</span><strong>${totalByType[k]}</strong></span>`)
            .join('');
        }

        if (timelineFilter === 'mine') {
          const maxType = Math.max(1, ...orderKeys.map((k) => totalByType[k]));
          regBarsEl.innerHTML = orderKeys
            .filter((k) => k !== 'threat' || totalByType.threat > 0)
            .map((k) => {
              const val = totalByType[k];
              const w = val > 0 ? Math.max(6, Math.round((val / maxType) * 100)) : 0;
              return `
                <div class="top-region-row" style="cursor:default;">
                  <div class="top-region-head">
                    <span class="top-region-name"><span class="tl-legend-dot is-${k}" style="margin-right:6px;"></span>${evMeta[k][lang] || evMeta[k].uk}</span>
                    <span class="top-region-val">${val}</span>
                  </div>
                  <div class="tl-region-stack"><span class="tl-region-seg is-${k}" style="width:${w}%;"></span></div>
                </div>`;
            }).join('');
        } else {
          const sortedRegs = Array.from(byRegion.entries()).sort((a, b) => b[1].total - a[1].total);
          const maxReg = sortedRegs.length ? sortedRegs[0][1].total : 1;
          regBarsEl.innerHTML = sortedRegs.map(([reg, data]) => {
            const barW = Math.max(10, Math.round((data.total / maxReg) * 100));
            const segs = orderKeys.filter((k) => data.counts[k] > 0).map((k) => {
              const segW = (data.counts[k] / data.total) * barW;
              return `<span class="tl-region-seg is-${k}" style="width:${segW.toFixed(1)}%;"></span>`;
            }).join('');
            const dots = orderKeys.filter((k) => data.counts[k] > 0).map((k) =>
              `<span class="tl-region-meta"><span class="tl-legend-dot is-${k}"></span>${data.counts[k]}</span>`
            ).join('');
            return `
              <div class="top-region-row" data-tl-chart-reg="${escapeHtml(reg)}" title="${escapeHtml(reg)}">
                <div class="top-region-head">
                  <span class="top-region-name">${escapeHtml(reg)}</span>
                  <span class="tl-region-meta">${dots}<strong style="color:#f8fafc;margin-left:4px;">${data.total}</strong></span>
                </div>
                <div class="tl-region-stack">${segs}</div>
              </div>`;
          }).join('');
          regBarsEl.querySelectorAll('[data-tl-chart-reg]').forEach((row) => {
            row.addEventListener('click', () => {
              const reg = row.getAttribute('data-tl-chart-reg');
              if (reg) {
                flyToRegionByName(reg);
                const mapEl = document.getElementById('ukraineAlertsMap');
                if (mapEl) mapEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
              }
            });
          });
        }
      }
    }
    if (!filtered.length) {
      listEl.innerHTML = `<div class="timeline-empty">${lang === 'en' ? 'No recorded events for this filter in the last 4 hours.' : (lang === 'ru' ? 'За последние 4 часа событий по этому фильтру нет.' : 'За останні 4 години подій за цим фільтром немає.')}</div>`;
      return;
    }

    const kindIcons = {
      ballistic: getThreatIconSvg('ballistic', 17),
      missile: getThreatIconSvg('missile', 17),
      banderol: getThreatIconSvg('banderol', 17),
      kab: getThreatIconSvg('kab', 17),
      jet_kab: getThreatIconSvg('jet_kab', 17),
      jet_drone: getThreatIconSvg('jet_drone', 17),
      drone: getThreatIconSvg('drone', 17),
      recon: getThreatIconSvg('recon', 17),
      explosion: '💥',
      ppo: '🛡️'
    };
    listEl.innerHTML = filtered.slice(0, 40).map((ev) => {
      const tStr = new Date(ev.at).toLocaleTimeString('uk-UA', { hour: '2-digit', minute: '2-digit' });
      let icon = '•';
      let head = '';
      let desc = '';
      if (ev.eventType === 'alert_on') {
        icon = '🔴';
        head = `${lang === 'en' ? 'Alert' : (lang === 'ru' ? 'Тревога' : 'Тривога')}: <strong>${escapeHtml(ev.region)}</strong>`;
      } else if (ev.eventType === 'partial_on') {
        icon = '🟡';
        head = `${lang === 'en' ? 'Yellow level' : (lang === 'ru' ? 'Жёлтый уровень' : 'Жовтий рівень')}: <strong>${escapeHtml(ev.region)}</strong>`;
        if (ev.districts && ev.districts.length) desc = ev.districts.join(', ');
      } else if (ev.eventType === 'alert_off') {
        icon = '🟢';
        head = `${lang === 'en' ? 'All clear' : (lang === 'ru' ? 'Отбой' : 'Відбій')}: <strong>${escapeHtml(ev.region)}</strong>`;
      } else {
        icon = kindIcons[ev.kind] || '🛸';
        head = `<strong>${escapeHtml(ev.label || ev.region || '')}</strong>${ev.region && ev.label && !ev.label.includes(getShortRegionLabel(ev.region)) ? ` · ${escapeHtml(getShortRegionLabel(ev.region))}` : ''}`;
        if (ev.text) desc = sanitizeChatText(ev.text);
      }
      return `
        <div class="timeline-item is-${escapeHtml(ev.eventType)}" data-tl-region="${escapeHtml(ev.region || '')}">
          <span class="timeline-time">${tStr}</span>
          <span class="timeline-icon">${icon}</span>
          <div class="timeline-body">
            <div>${head}</div>
            ${desc ? `<div class="timeline-desc">${escapeHtml(desc)}</div>` : ''}
          </div>
        </div>`;
    }).join('');

    listEl.querySelectorAll('.timeline-item').forEach((row) => {
      row.addEventListener('click', () => {
        const reg = row.getAttribute('data-tl-region');
        if (reg) {
          flyToRegionByName(reg);
          const panel = document.getElementById('mapPanel');
          if (panel) panel.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      });
    });
  }

  function updateNightModeUI() {
    const overlay = document.getElementById('nightModeOverlay');
    if (!overlay || overlay.hidden) return;
    const clockEl = document.getElementById('nightClock');
    if (clockEl) {
      clockEl.textContent = new Date().toLocaleTimeString('uk-UA', { timeZone: 'Europe/Kyiv', hour: '2-digit', minute: '2-digit' });
    }
    populateRegionSelects();
    const reg = getMonitoredRegion();
    const info = (latestAlerts && latestAlerts.regions) ? latestAlerts.regions[reg] : null;
    const st = info ? info.status : 'green';
    const ring = document.getElementById('nightStatusRing');
    const lbl = document.getElementById('nightStatusLabel');
    const timer = document.getElementById('nightStatusTimer');
    const sum = document.getElementById('nightThreatsSummary');
    if (ring) {
      ring.classList.remove('is-red', 'is-yellow', 'is-green');
      ring.classList.add(`is-${st}`);
    }
    if (lbl) {
      lbl.textContent = st === 'red'
        ? (lang === 'en' ? 'ALERT' : (lang === 'ru' ? 'ТРЕВОГА' : 'ТРИВОГА'))
        : (st === 'yellow'
          ? (lang === 'en' ? 'YELLOW LEVEL' : (lang === 'ru' ? 'ЖЁЛТЫЙ УРОВЕНЬ' : 'ЖОВТИЙ РІВЕНЬ'))
          : (lang === 'en' ? 'CLEAR' : (lang === 'ru' ? 'СПОКОЙНО' : 'СПОКІЙНО')));
    }
    if (timer) {
      const dur = st !== 'green' && info ? formatAlertDuration(info.enabledAt) : '';
      timer.textContent = dur;
      timer.hidden = !dur;
    }
    if (sum) {
      sum.innerHTML = info ? renderTypeBadgesHtml(getRegionAlertBadges(reg, info)) : '';
    }
  }

  async function requestNightWakeLock() {
    const badge = document.getElementById('nightWakeStatus');
    if (!('wakeLock' in navigator) || typeof navigator.wakeLock.request !== 'function') {
      if (badge) badge.textContent = lang === 'en' ? '🌙 Dimmer active' : (lang === 'ru' ? '🌙 Диммер активен' : '🌙 Диммер активний');
      return;
    }
    try {
      nightWakeLock = await navigator.wakeLock.request('screen');
      if (badge) badge.textContent = lang === 'en' ? '🔆 Screen stays awake' : (lang === 'ru' ? '🔆 Экран не погаснет' : '🔆 Екран не згасне');
      nightWakeLock.addEventListener('release', () => {
        nightWakeLock = null;
      });
    } catch {
      if (badge) badge.textContent = lang === 'en' ? '🌙 Dimmer active' : (lang === 'ru' ? '🌙 Диммер активен' : '🌙 Диммер активний');
    }
  }

  function setNightMode(open, silent = false) {
    const btn = document.getElementById('btnNightMode');
    const panel = document.getElementById('mapPanel');
    nightModeOpen = Boolean(open);
    document.body.classList.toggle('kray-night-map', nightModeOpen);
    if (panel) panel.classList.toggle('is-night-map', nightModeOpen);
    if (btn) {
      btn.classList.toggle('is-active', nightModeOpen);
      btn.setAttribute('aria-pressed', nightModeOpen ? 'true' : 'false');
      btn.title = nightModeOpen
        ? (lang === 'en' ? 'Night map mode: ON (click to turn off)' : (lang === 'ru' ? 'Ночной режим карты: ВКЛ (нажмите, чтобы выключить)' : 'Нічний режим карти: УВІМК (натисніть, щоб вимкнути)'))
        : (lang === 'en' ? 'Night map mode (OLED, screen stays awake)' : (lang === 'ru' ? 'Ночной режим карты (OLED, экран не погаснет)' : 'Нічний режим карти (OLED, екран не згасне)'));
    }
    try { localStorage.setItem('kray_karta_night_map_v1', nightModeOpen ? '1' : '0'); } catch {}
    if (nightModeOpen) {
      requestNightWakeLock();
      if (!silent) {
        showKartaToast(lang === 'en' ? '🌙 Night mode ON' : (lang === 'ru' ? '🌙 Ночной режим включён' : '🌙 Нічний режим увімкнено'));
      }
    } else {
      if (nightWakeLock) {
        nightWakeLock.release().catch(() => {});
        nightWakeLock = null;
      }
      if (!silent) {
        showKartaToast(lang === 'en' ? '☀️ Standard mode' : (lang === 'ru' ? '☀️ Обычный режим' : '☀️ Звичайний режим'));
      }
    }
  }

  function clearRuler() {
    rulerPoints = [];
    if (rulerLayer) rulerLayer.clearLayers();
    const bar = document.getElementById('rulerResultBar');
    if (bar && !rulerActive) bar.hidden = true;
    else if (bar) {
      bar.innerHTML = `<div class="ruler-top-row"><span>${lang === 'en' ? 'Click point A, then point B' : (lang === 'ru' ? 'Кликните точку A, затем точку B' : 'Натисніть точку A, потім точку B')}</span><button type="button" class="ruler-clear-btn" id="btnRulerClose" aria-label="${lang === 'en' ? 'Close ruler' : (lang === 'ru' ? 'Закрыть линейку' : 'Закрити лінійку')}" title="${lang === 'en' ? 'Close' : (lang === 'ru' ? 'Закрыть' : 'Закрити')}">✕</button></div>`;
      bar.hidden = false;
      const cBtn = document.getElementById('btnRulerClose');
      if (cBtn) cBtn.addEventListener('click', () => setRulerActive(false));
    }
  }

  function setRulerActive(active) {
    rulerActive = Boolean(active);
    const btn = document.getElementById('btnMapRuler');
    const mapEl = document.getElementById('ukraineAlertsMap');
    if (btn) {
      btn.classList.toggle('is-active', rulerActive);
      btn.setAttribute('aria-pressed', rulerActive ? 'true' : 'false');
    }
    if (mapEl) mapEl.classList.toggle('is-ruler-active', rulerActive);
    if (rulerActive && map) {
      if (typeof map.closePopup === 'function') map.closePopup();
      if (typeof map.eachLayer === 'function') {
        map.eachLayer((lyr) => {
          const tt = typeof lyr.getTooltip === 'function' ? lyr.getTooltip() : null;
          if (tt && !tt.options?.permanent && typeof lyr.closeTooltip === 'function') {
            lyr.closeTooltip();
          }
        });
      }
    }
    if (map && map.doubleClickZoom) {
      if (rulerActive) map.doubleClickZoom.disable();
      else map.doubleClickZoom.enable();
    }
    clearRuler();
  }

  function handleRulerMapClick(e) {
    if (!rulerActive || !map || typeof L === 'undefined') return;
    if (!rulerLayer) rulerLayer = L.layerGroup().addTo(map);
    if (rulerPoints.length >= 2) {
      rulerPoints = [];
      rulerLayer.clearLayers();
    }
    rulerPoints.push([e.latlng.lat, e.latlng.lng]);
    L.marker(e.latlng, {
      interactive: false,
      zIndexOffset: 1200,
      icon: L.divIcon({ className: 'ruler-point-wrap', html: '<div class="ruler-point-dot"></div>', iconSize: [12, 12], iconAnchor: [6, 6] })
    }).addTo(rulerLayer);

    const bar = document.getElementById('rulerResultBar');
    if (rulerPoints.length === 1 && bar) {
      bar.innerHTML = `<div class="ruler-top-row"><span>${lang === 'en' ? 'Now click destination point B' : (lang === 'ru' ? 'Теперь кликните точку B' : 'Тепер натисніть точку B')}</span><button type="button" class="ruler-clear-btn" id="btnRulerReset" aria-label="${lang === 'en' ? 'Reset' : (lang === 'ru' ? 'Сбросить' : 'Скинути')}" title="${lang === 'en' ? 'Reset' : (lang === 'ru' ? 'Сбросить' : 'Скинути')}">✕</button></div>`;
      bar.hidden = false;
      const rBtn = document.getElementById('btnRulerReset');
      if (rBtn) rBtn.addEventListener('click', clearRuler);
    } else if (rulerPoints.length === 2) {
      const [p1, p2] = rulerPoints;
      L.polyline([p1, p2], { color: '#38bdf8', weight: 2.5, dashArray: '6 6', interactive: false }).addTo(rulerLayer);
      const km = haversineKm(p1[0], p1[1], p2[0], p2[1]);
      if (bar) {
        const rulerTargets = [
          { kind: 'drone', label: lang === 'en' ? 'Shahed / UAV' : 'БПЛА / Шахед' },
          { kind: 'jet_drone', label: lang === 'en' ? 'Jet Shahed' : 'Реакт. Шахед' },
          { kind: 'banderol', label: 'Бандероль' },
          { kind: 'missile', label: lang === 'en' ? 'Missile' : 'Ракета' },
          { kind: 'kab', label: 'КАБ' },
          { kind: 'jet_kab', label: lang === 'en' ? 'Jet KAB' : 'Реакт. КАБ' },
          { kind: 'ballistic', label: lang === 'en' ? 'Ballistic*' : (lang === 'ru' ? 'Баллистика*' : 'Балістика*') },
          { kind: 'recon', label: lang === 'en' ? 'Recon UAV' : (lang === 'ru' ? 'Разведчик' : 'Розвідник') }
        ];
        const p1InRu = isPointInRussia(p1[0], p1[1]);
        const p2InRu = isPointInRussia(p2[0], p2[1]);
        const eitherInRu = p1InRu || p2InRu;
        const maxRfToPts = eitherInRu ? km : Math.max(getMinLaunchDistKm(p1[0], p1[1], 'ballistic'), getMinLaunchDistKm(p2[0], p2[1], 'ballistic'));
        const reachable = [];
        const unreachable = [];
        rulerTargets.forEach((item) => {
          const launchKm = eitherInRu
            ? km
            : Math.max(getMinLaunchDistKm(p1[0], p1[1], item.kind), getMinLaunchDistKm(p2[0], p2[1], item.kind));
          const info = getReachabilityInfo(km, item.kind, launchKm);
          const chip = `<span class="ruler-eta-chip${info.inRange ? '' : ' is-out-of-range'}">${getThreatIconSvg(item.kind, 14)}<span>${item.label}: <strong>${info.text}</strong></span></span>`;
          if (info.inRange) reachable.push(chip);
          else unreachable.push(chip);
        });
        const reachLbl = lang === 'en' ? 'Can reach' : (lang === 'ru' ? 'Долетят' : 'Долетять');
        const outLbl = lang === 'en' ? 'Out of range' : (lang === 'ru' ? 'Не долетят' : 'Не долетять');
        const rfDistSub = eitherInRu
          ? ''
          : `<span class="ruler-rf-sub">${lang === 'en' ? 'Nearest RF/TOT launch' : (lang === 'ru' ? 'От ближ. пуска РФ/ТОТ' : 'Від найбл. пуску РФ/ТОТ')}: ~${Math.round(maxRfToPts)} ${lang === 'en' ? 'km' : 'км'}</span>`;
        const ballisticNote = Math.max(km, maxRfToPts) > 550
          ? `<div class="ruler-footnote">${lang === 'en' ? '*Iskander-M/KN-23 ~500–550 km; air-launched Kinzhal reaches up to 2,000 km.' : (lang === 'ru' ? '*Искандер-М / KN-23 ~500–550 км; аэробаллистический «Кинжал» (МиГ-31К) — до 2 000 км.' : '*Іскандер-М / KN-23 ~500–550 км; аеробалістичний «Кинджал» (МіГ-31К) — до 2 000 км.')}</div>`
          : '';
        bar.innerHTML = `
          <div class="ruler-top-row">
            <span class="ruler-dist-val">📏 ${Math.round(km)} ${lang === 'en' ? 'km' : 'км'}</span>
            <button type="button" class="ruler-clear-btn" id="btnRulerReset" aria-label="${lang === 'en' ? 'Reset' : (lang === 'ru' ? 'Сбросить' : 'Скинути')}" title="${lang === 'en' ? 'Reset' : (lang === 'ru' ? 'Сбросить' : 'Скинути')}">✕</button>
          </div>
          ${rfDistSub}
          ${reachable.length ? `<div class="ruler-group-lbl is-ok">✅ ${reachLbl} (${reachable.length}):</div><div class="ruler-eta-row">${reachable.join('')}</div>` : ''}
          ${unreachable.length ? `<div class="ruler-group-lbl is-out">⛔ ${outLbl} (${unreachable.length}):</div><div class="ruler-eta-row">${unreachable.join('')}</div>` : ''}
          ${ballisticNote}`;
        bar.hidden = false;
        const rBtn = document.getElementById('btnRulerReset');
        if (rBtn) rBtn.addEventListener('click', clearRuler);
      }
    }
  }

  // === Semi-Transparent Split-Flap Truce Timer (same style as /svitlo-dnipro/) ===
  const TRUCE_WINDOWS = [
    {
      start: '2026-12-23T23:01:00+02:00',
      end: '2026-12-25T23:01:00+02:00',
      uk: '23–25 грудня',
      ru: '23–25 декабря',
      en: 'Dec 23–25'
    },
    {
      start: '2026-12-30T23:01:00+02:00',
      end: '2027-01-01T23:01:00+02:00',
      uk: '30 грудня – 1 січня',
      ru: '30 декабря – 1 января',
      en: 'Dec 30 – Jan 1'
    },
    {
      start: '2027-01-05T23:01:00+02:00',
      end: '2027-01-07T23:01:00+02:00',
      uk: '5–7 січня',
      ru: '5–7 января',
      en: 'Jan 5–7'
    }
  ];

  let truceDismissed = false;

  function renderRingTimer(container, totalSec, labels) {
    const safeSec = Math.max(0, Math.floor(totalSec));
    const days = Math.floor(safeSec / 86400);
    const hrs = Math.floor((safeSec % 86400) / 3600);
    const mins = Math.floor((safeSec % 3600) / 60);
    const secs = safeSec % 60;
    const pad2 = (n) => String(Math.min(99, n)).padStart(2, '0');
    const CIRC = 125.66; // 2 * Math.PI * 20
    const units = [
      { val: pad2(days), lbl: labels[0], frac: Math.max(0.03, Math.min(1, days / 7)) },
      { val: pad2(hrs),  lbl: labels[1], frac: (hrs + mins / 60) / 24 },
      { val: pad2(mins), lbl: labels[2], frac: (mins + secs / 60) / 60 },
      { val: pad2(secs), lbl: labels[3], frac: secs / 60 }
    ];

    const existing = container.querySelectorAll('.ring-unit');
    if (existing.length === 4) {
      units.forEach((u, idx) => {
        const el = existing[idx];
        const numEl = el.querySelector('.ring-num');
        const lblEl = el.querySelector('.ring-label');
        const progEl = el.querySelector('.ring-progress');
        if (numEl && numEl.textContent !== u.val) numEl.textContent = u.val;
        if (lblEl && lblEl.textContent !== u.lbl) lblEl.textContent = u.lbl;
        if (progEl) {
          const prevFrac = Number(progEl.dataset.frac || 0);
          const wrapReset = idx === 3 && u.frac > prevFrac;
          progEl.style.transition = wrapReset ? 'none' : 'stroke-dashoffset 0.35s linear';
          progEl.style.strokeDashoffset = (CIRC * (1 - u.frac)).toFixed(2);
          progEl.dataset.frac = String(u.frac);
        }
      });
      return;
    }

    container.innerHTML = `<div class="ring-timer" aria-label="${units.map((u) => u.val).join(':')}">
      <svg width="0" height="0" style="position:absolute;pointer-events:none;" aria-hidden="true">
        <defs>
          <linearGradient id="truceRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#facc15"/>
            <stop offset="52%" stop-color="#f97316"/>
            <stop offset="100%" stop-color="#ef4444"/>
          </linearGradient>
        </defs>
      </svg>${units.map((u) => `
      <div class="ring-unit">
        <div class="ring-circle">
          <svg viewBox="0 0 48 48" aria-hidden="true">
            <circle class="ring-track" cx="24" cy="24" r="20" />
            <circle class="ring-progress" cx="24" cy="24" r="20" stroke-dasharray="${CIRC}" stroke-dashoffset="${(CIRC * (1 - u.frac)).toFixed(2)}" data-frac="${u.frac}" />
          </svg>
          <span class="ring-num">${u.val}</span>
        </div>
        <span class="ring-label">${u.lbl}</span>
      </div>`).join('')}</div>`;
  }

  function updateTruceTimer() {
    const card = document.getElementById('truceTimerCard');
    const display = document.getElementById('truceTimerDisplay');
    const titleEl = document.getElementById('truceTimerTitle');
    if (!card || !display || !titleEl) return;
    if (truceDismissed) {
      card.hidden = true;
      return;
    }

    const nowMs = Date.now();
    const parsed = TRUCE_WINDOWS.map((w) => ({
      ...w,
      sMs: Date.parse(w.start),
      eMs: Date.parse(w.end)
    }));
    const activeWin = parsed.find((w) => nowMs >= w.sMs && nowMs <= w.eMs) || null;
    const nextWin = parsed.find((w) => nowMs < w.sMs) || null;

    if (!activeWin && !nextWin) {
      card.hidden = true;
      return;
    }

    const l = lang === 'en' ? 'en' : (lang === 'ru' ? 'ru' : 'uk');
    const labels = l === 'en'
      ? ['days', 'hours', 'min', 'sec']
      : (l === 'ru' ? ['дней', 'часов', 'минут', 'секунд'] : ['днів', 'годин', 'хвилин', 'секунд']);

    const isActive = Boolean(activeWin);
    const targetMs = isActive ? activeWin.eMs : nextWin.sMs;
    titleEl.textContent = isActive
      ? (l === 'en' ? 'Until truce ends' : (l === 'ru' ? 'До окончания перемирия' : "До закінчення перемир'я"))
      : (l === 'en' ? 'Time left until truce!' : (l === 'ru' ? 'До перемирия осталось!' : "До перемир'я залишилось!"));
    card.classList.toggle('is-active-truce', isActive);

    const diffSec = Math.max(0, Math.floor((targetMs - nowMs) / 1000));
    renderRingTimer(display, diffSec, labels);
    card.hidden = false;
  }

  function initTruceTimer() {
    const closeBtn = document.getElementById('btnCloseTruceTimer');
    if (closeBtn) {
      closeBtn.addEventListener('click', () => {
        truceDismissed = true;
        const card = document.getElementById('truceTimerCard');
        if (card) card.hidden = true;
      });
    }
    updateTruceTimer();
    setInterval(updateTruceTimer, 1000);
  }

  // === Alert Level Durations Analytics (Red / Yellow / Green by Region & Date) ===
  let durPeriodMode = 'day'; // 'day' | 'week' | 'month'
  let durSelectedDate = '';
  let durActiveRegion = 'all';
  let latestDurData = null;

  function formatDurShort(sec) {
    const s = Math.max(0, Math.round(Number(sec) || 0));
    const d = Math.floor(s / 86400);
    const h = Math.floor((s % 86400) / 3600);
    const m = Math.floor((s % 3600) / 60);
    const isEn = lang === 'en';
    const isRu = lang === 'ru';
    const dLbl = isEn ? 'd' : 'д';
    const hLbl = isEn ? 'h' : (isRu ? 'ч' : 'г');
    const mLbl = isEn ? 'm' : (isRu ? 'м' : 'хв');
    if (d > 0) return `${d}${dLbl} ${h}${hLbl}`;
    if (h > 0) return `${h}${hLbl} ${m}${mLbl}`;
    if (m > 0) return `${m}${mLbl}`;
    return isEn ? `${s}s` : (isRu ? `${s}с` : `${s}с`);
  }

  function getDurTodayStr() {
    return new Date().toLocaleDateString('en-CA', { timeZone: 'Europe/Kyiv' });
  }

  function shiftKyivDateStr(baseDateStr, deltaDays) {
    const ms = Date.parse(`${baseDateStr}T12:00:00Z`) + deltaDays * 86400000;
    return new Date(ms).toISOString().slice(0, 10);
  }

  function renderAlertDurations() {
    const titleEl = document.getElementById('i18nDurTitle');
    const subEl = document.getElementById('durSummarySub');
    const selEl = document.getElementById('durRegionFilter');
    const leftTitleEl = document.getElementById('durLeftTitle');
    const rightTitleEl = document.getElementById('durRightTitle');
    const sinceEl = document.getElementById('durSinceBadge');
    const leftEl = document.getElementById('durLeftChart');
    const rightEl = document.getElementById('durRegionsList');
    if (!leftEl || !rightEl) return;

    const isEn = lang === 'en';
    const isRu = lang === 'ru';
    if (titleEl) {
      titleEl.textContent = isEn
        ? '⏱️ Alert level durations (red / yellow / green)'
        : (isRu ? '⏱️ Длительность тревог по уровням (красный / жёлтый / зелёный)' : '⏱️ Тривалість тривог за рівнями (червоний / жовтий / зелений)');
    }
    const lblRed = isEn ? 'Red' : (isRu ? 'Красный' : 'Червоний');
    const lblYellow = isEn ? 'Yellow' : (isRu ? 'Жёлтый' : 'Жовтий');
    const lblGreen = isEn ? 'Green' : (isRu ? 'Зелёный' : 'Зелений');
    document.querySelectorAll('[data-dur-period]').forEach((b) => {
      const p = b.getAttribute('data-dur-period');
      if (p === 'day') b.textContent = isEn ? 'Day' : 'День';
      else if (p === 'week') b.textContent = isEn ? '7d' : '7 дн';
      else if (p === 'month') b.textContent = isEn ? '30d' : '30 дн';
    });

    const data = latestDurData;
    if (!data || !data.success) {
      if (subEl) subEl.textContent = isEn ? 'No data available yet.' : (isRu ? 'Данные пока недоступны.' : 'Дані поки недоступні.');
      leftEl.innerHTML = `<div class="timeline-empty">${isEn ? 'Waiting for alert duration samples...' : (isRu ? 'Накопление статистики длительности...' : 'Накопичення статистики тривалості...')}</div>`;
      rightEl.innerHTML = '';
      return;
    }

    const regNames = Object.keys(data.regions || {})
      .filter((n) => n !== 'Севастополь' && n !== 'м. Севастополь')
      .sort((a, b) => a.localeCompare(b, 'uk'));
    if (selEl) {
      const prev = durActiveRegion;
      if (prev !== 'all' && !data.regions[prev]) durActiveRegion = 'all';
      selEl.innerHTML = [`<option value="all">${isEn ? 'All Ukraine' : (isRu ? 'Вся Украина' : 'Вся Україна')}</option>`]
        .concat(regNames.map((n) => `<option value="${escapeHtml(n)}">${escapeHtml(n)}</option>`))
        .join('');
      selEl.value = durActiveRegion;
    }

    const avail = Array.isArray(data.availableDates) ? data.availableDates : [];
    if (sinceEl) {
      if (avail.length) {
        const first = avail[0].split('-').reverse().join('.');
        sinceEl.textContent = isEn ? `Tracking since ${first}` : (isRu ? `Учёт с ${first}` : `Облік з ${first}`);
      } else {
        sinceEl.textContent = '';
      }
    }

    const activeTotals = durActiveRegion === 'all'
      ? (data.totals || { red: 0, yellow: 0, green: 0 })
      : ((data.regions && data.regions[durActiveRegion]) || { red: 0, yellow: 0, green: 0 });
    const sumAll = (activeTotals.red || 0) + (activeTotals.yellow || 0) + (activeTotals.green || 0);
    const pct = (v) => (sumAll > 0 ? Math.round((v / sumAll) * 100) : 0);

    if (subEl) {
      if (sumAll <= 0) {
        subEl.textContent = isEn ? 'No duration data recorded for this date yet.' : (isRu ? 'За выбранную дату данных пока нет.' : 'За обрану дату даних поки немає.');
      } else {
        const scope = durActiveRegion === 'all'
          ? (isEn ? 'All Ukraine (sum of regions)' : (isRu ? 'Вся Украина (сумма по областям)' : 'Вся Україна (сума по областях)'))
          : durActiveRegion;
        subEl.textContent = `${scope}: ${lblRed} ${formatDurShort(activeTotals.red)} (${pct(activeTotals.red)}%) · ${lblYellow} ${formatDurShort(activeTotals.yellow)} (${pct(activeTotals.yellow)}%) · ${lblGreen} ${formatDurShort(activeTotals.green)} (${pct(activeTotals.green)}%)`;
      }
    }

    if (rightTitleEl) {
      rightTitleEl.textContent = isEn ? 'Breakdown by region' : (isRu ? 'Распределение по регионам' : 'Тривалість по регіонах');
    }

    const daysList = Array.isArray(data.days) ? data.days : [];
    const showDaysChart = durPeriodMode !== 'day' && daysList.length > 1;
    if (leftTitleEl) {
      leftTitleEl.textContent = showDaysChart
        ? (isEn ? 'Red / Yellow / Green by date' : (isRu ? 'Красный / жёлтый / зелёный по датам' : 'Червоний / жовтий / зелений по датах'))
        : (isEn ? 'Time share by level' : (isRu ? 'Соотношение времени по уровням' : 'Співвідношення часу за рівнями'));
    }

    if (sumAll <= 0) {
      leftEl.innerHTML = `<div class="timeline-empty">${isEn ? 'No alert duration records for this period.' : (isRu ? 'За этот период записей длительности пока нет.' : 'За цей період записів тривалості поки немає.')}</div>`;
    } else if (showDaysChart) {
      const barsHtml = daysList.map((d) => {
        const dt = durActiveRegion === 'all'
          ? (d.totals || { red: 0, yellow: 0, green: 0 })
          : ((d.regions && d.regions[durActiveRegion]) || { red: 0, yellow: 0, green: 0 });
        const dSum = (dt.red || 0) + (dt.yellow || 0) + (dt.green || 0);
        const rP = dSum > 0 ? (dt.red / dSum) * 100 : 0;
        const yP = dSum > 0 ? (dt.yellow / dSum) * 100 : 0;
        const gP = dSum > 0 ? (dt.green / dSum) * 100 : 0;
        const lbl = String(d.date || '').slice(5).split('-').reverse().join('.');
        const tip = `${lbl}: ${lblRed} ${formatDurShort(dt.red)} (${Math.round(rP)}%), ${lblYellow} ${formatDurShort(dt.yellow)} (${Math.round(yP)}%), ${lblGreen} ${formatDurShort(dt.green)} (${Math.round(gP)}%)`;
        return `
          <div class="dur-day-col" title="${escapeHtml(tip)}">
            <div class="dur-day-stack">
              ${rP > 0 ? `<span class="dur-seg-red" style="height:${rP.toFixed(1)}%;"></span>` : ''}
              ${yP > 0 ? `<span class="dur-seg-yellow" style="height:${yP.toFixed(1)}%;"></span>` : ''}
              ${gP > 0 ? `<span class="dur-seg-green" style="height:${gP.toFixed(1)}%;"></span>` : ''}
            </div>
            <span class="dur-day-lbl">${lbl}</span>
          </div>`;
      }).join('');
      leftEl.innerHTML = `
        <div class="dur-days-bars">${barsHtml}</div>
        <div class="threat-chart-legend">
          <span class="tl-legend-pill"><span class="tl-legend-dot is-alert_on"></span>${lblRed} <strong>${formatDurShort(activeTotals.red)} (${pct(activeTotals.red)}%)</strong></span>
          <span class="tl-legend-pill"><span class="tl-legend-dot is-partial_on"></span>${lblYellow} <strong>${formatDurShort(activeTotals.yellow)} (${pct(activeTotals.yellow)}%)</strong></span>
          <span class="tl-legend-pill"><span class="tl-legend-dot is-alert_off"></span>${lblGreen} <strong>${formatDurShort(activeTotals.green)} (${pct(activeTotals.green)}%)</strong></span>
        </div>`;
    } else {
      const rP = (activeTotals.red / sumAll) * 100;
      const yP = (activeTotals.yellow / sumAll) * 100;
      const gP = (activeTotals.green / sumAll) * 100;
      leftEl.innerHTML = `
        <div class="dur-stack-strip" title="${escapeHtml(`${lblRed} ${Math.round(rP)}% · ${lblYellow} ${Math.round(yP)}% · ${lblGreen} ${Math.round(gP)}%`)}">
          ${rP > 0 ? `<span class="dur-seg-red" style="width:${rP.toFixed(1)}%;"></span>` : ''}
          ${yP > 0 ? `<span class="dur-seg-yellow" style="width:${yP.toFixed(1)}%;"></span>` : ''}
          ${gP > 0 ? `<span class="dur-seg-green" style="width:${gP.toFixed(1)}%;"></span>` : ''}
        </div>
        <div class="dur-level-rows">
          <div class="dur-level-row">
            <div class="dur-level-head"><span>🔴 ${lblRed}</span><span class="dur-level-val is-red">${formatDurShort(activeTotals.red)} (${Math.round(rP)}%)</span></div>
            <div class="dur-level-track"><div class="dur-level-fill dur-seg-red" style="width:${rP.toFixed(1)}%;"></div></div>
          </div>
          <div class="dur-level-row">
            <div class="dur-level-head"><span>🟡 ${lblYellow}</span><span class="dur-level-val is-yellow">${formatDurShort(activeTotals.yellow)} (${Math.round(yP)}%)</span></div>
            <div class="dur-level-track"><div class="dur-level-fill dur-seg-yellow" style="width:${yP.toFixed(1)}%;"></div></div>
          </div>
          <div class="dur-level-row">
            <div class="dur-level-head"><span>🟢 ${lblGreen}</span><span class="dur-level-val is-green">${formatDurShort(activeTotals.green)} (${Math.round(gP)}%)</span></div>
            <div class="dur-level-track"><div class="dur-level-fill dur-seg-green" style="width:${gP.toFixed(1)}%;"></div></div>
          </div>
        </div>`;
    }

    // Right panel: regions sorted by alert time (red + yellow) descending
    const regEntries = Object.entries(data.regions || {})
      .filter(([name]) => name !== 'Севастополь' && name !== 'м. Севастополь')
      .map(([name, v]) => ({
        name,
        red: Number(v?.red) || 0,
        yellow: Number(v?.yellow) || 0,
        green: Number(v?.green) || 0
      }))
      .filter((e) => e.red + e.yellow + e.green > 0)
      .sort((a, b) => (b.red + b.yellow) - (a.red + a.yellow) || (b.red - a.red) || a.name.localeCompare(b.name, 'uk'));

    if (!regEntries.length) {
      rightEl.innerHTML = `<div class="timeline-empty">${isEn ? 'No regional records yet.' : (isRu ? 'Данных по регионам пока нет.' : 'Даних по регіонах поки немає.')}</div>`;
    } else {
      rightEl.innerHTML = regEntries.map((r) => {
        const tot = r.red + r.yellow + r.green;
        const rP = (r.red / tot) * 100;
        const yP = (r.yellow / tot) * 100;
        const gP = (r.green / tot) * 100;
        const isAct = durActiveRegion === r.name;
        const metaParts = [];
        if (r.red > 0) metaParts.push(`<span style="color:#fca5a5;">● ${formatDurShort(r.red)}</span>`);
        if (r.yellow > 0) metaParts.push(`<span style="color:#fcd34d;">● ${formatDurShort(r.yellow)}</span>`);
        if (r.green > 0) metaParts.push(`<span style="color:#6ee7b7;">● ${formatDurShort(r.green)}</span>`);
        return `
          <div class="dur-reg-row${isAct ? ' is-active' : ''}" data-dur-reg="${escapeHtml(r.name)}">
            <div class="dur-reg-head">
              <span class="dur-reg-name">${escapeHtml(r.name)}</span>
              <span class="dur-reg-meta">${metaParts.join('')}</span>
            </div>
            <div class="dur-reg-bar">
              ${rP > 0 ? `<span class="dur-seg-red" style="width:${rP.toFixed(1)}%;"></span>` : ''}
              ${yP > 0 ? `<span class="dur-seg-yellow" style="width:${yP.toFixed(1)}%;"></span>` : ''}
              ${gP > 0 ? `<span class="dur-seg-green" style="width:${gP.toFixed(1)}%;"></span>` : ''}
            </div>
          </div>`;
      }).join('');
      rightEl.querySelectorAll('[data-dur-reg]').forEach((row) => {
        row.addEventListener('click', () => {
          const n = row.getAttribute('data-dur-reg') || 'all';
          durActiveRegion = durActiveRegion === n ? 'all' : n;
          renderAlertDurations();
        });
      });
    }
  }

  async function loadAlertDurations() {
    try {
      const todayStr = getDurTodayStr();
      const baseDate = durSelectedDate || todayStr;
      let url = `/api/alert-durations?date=${encodeURIComponent(baseDate)}`;
      if (durPeriodMode === 'week') {
        url = `/api/alert-durations?from=${encodeURIComponent(shiftKyivDateStr(todayStr, -6))}&to=${encodeURIComponent(todayStr)}`;
      } else if (durPeriodMode === 'month') {
        url = `/api/alert-durations?from=${encodeURIComponent(shiftKyivDateStr(todayStr, -29))}&to=${encodeURIComponent(todayStr)}`;
      }
      const resp = await fetch(url);
      if (!resp.ok) return;
      const json = await resp.json();
      if (json && json.success) {
        latestDurData = json;
        renderAlertDurations();
      }
    } catch {}
  }

  function initAlertDurationsControls() {
    const todayStr = getDurTodayStr();
    durSelectedDate = todayStr;
    const dateInput = document.getElementById('durDatePicker');
    if (dateInput) {
      dateInput.value = todayStr;
      dateInput.max = todayStr;
      dateInput.addEventListener('change', () => {
        durSelectedDate = dateInput.value || todayStr;
        durPeriodMode = 'day';
        document.querySelectorAll('[data-dur-period]').forEach((b) => {
          b.classList.toggle('is-active', b.getAttribute('data-dur-period') === 'day');
        });
        loadAlertDurations();
      });
    }
    const selEl = document.getElementById('durRegionFilter');
    if (selEl) {
      selEl.addEventListener('change', () => {
        durActiveRegion = selEl.value || 'all';
        renderAlertDurations();
      });
    }
    document.querySelectorAll('[data-dur-period]').forEach((btn) => {
      btn.addEventListener('click', () => {
        durPeriodMode = btn.getAttribute('data-dur-period') || 'day';
        document.querySelectorAll('[data-dur-period]').forEach((b) => b.classList.toggle('is-active', b === btn));
        if (dateInput) dateInput.hidden = durPeriodMode !== 'day';
        loadAlertDurations();
      });
    });
    loadAlertDurations();
    setInterval(loadAlertDurations, 60000);
  }

  function initEnhancedControls() {
    if (urlRegionParam) {
      const preMatch = resolveRegionFromParam(urlRegionParam);
      if (preMatch) selectedMyRegion = preMatch;
    }
    renderMyRegionBar();
    const mySel = document.getElementById('myRegionSelect');
    if (mySel) {
      mySel.addEventListener('change', () => {
        userManuallyPickedMyRegion = true;
        selectedMyRegion = mySel.value;
        renderMyRegionBar();
        renderAlertsTimeline();
        flyToRegionByName(selectedMyRegion);
        if (typeof loadRegionThreats === 'function' && activeChatRegion !== selectedMyRegion) {
          loadRegionThreats(selectedMyRegion);
        }
      });
    }
    const nightSel = document.getElementById('nightRegionSelect');
    if (nightSel) {
      nightSel.addEventListener('change', () => {
        selectedMyRegion = nightSel.value;
        renderMyRegionBar();
        updateNightModeUI();
      });
    }
    const pinBtn = document.getElementById('btnPinMyRegion');
    if (pinBtn) pinBtn.addEventListener('click', () => togglePinRegion(getMonitoredRegion()));

    const shareBtn = document.getElementById('btnShareRegion');
    if (shareBtn) shareBtn.addEventListener('click', shareSelectedRegion);

    const notifBtn = document.getElementById('btnBrowserNotif');
    if (notifBtn) {
      notifBtn.classList.toggle('is-active', browserNotifEnabled);
      notifBtn.setAttribute('aria-pressed', browserNotifEnabled ? 'true' : 'false');
      notifBtn.addEventListener('click', async () => {
        if (typeof Notification === 'undefined') {
          showKartaToast(lang === 'en' ? 'Browser notifications not supported' : (lang === 'ru' ? 'Браузер не поддерживает уведомления' : 'Браузер не підтримує сповіщення'));
          return;
        }
        if (browserNotifEnabled) {
          browserNotifEnabled = false;
          try { localStorage.setItem('kray_karta_notif_enabled', '0'); } catch {}
          notifBtn.classList.remove('is-active');
          notifBtn.setAttribute('aria-pressed', 'false');
          showKartaToast(lang === 'en' ? 'Notifications disabled' : (lang === 'ru' ? 'Уведомления выключены' : 'Сповіщення вимкнено'));
          return;
        }
        const perm = await Notification.requestPermission();
        if (perm === 'granted') {
          browserNotifEnabled = true;
          try { localStorage.setItem('kray_karta_notif_enabled', '1'); } catch {}
          notifBtn.classList.add('is-active');
          notifBtn.setAttribute('aria-pressed', 'true');
          showKartaToast(lang === 'en' ? `🔔 Alerts enabled for ${getShortRegionLabel(getMonitoredRegion())}` : (lang === 'ru' ? `🔔 Уведомления включены: ${getShortRegionLabel(getMonitoredRegion())}` : `🔔 Сповіщення увімкнено: ${getShortRegionLabel(getMonitoredRegion())}`));
        } else {
          showKartaToast(lang === 'en' ? 'Allow notifications in browser settings' : (lang === 'ru' ? 'Разрешите уведомления в настройках браузера' : 'Дозвольте сповіщення в налаштуваннях браузера'));
        }
      });
    }

    const rulerBtn = document.getElementById('btnMapRuler');
    if (rulerBtn) rulerBtn.addEventListener('click', () => setRulerActive(!rulerActive));

    const nightBtn = document.getElementById('btnNightMode');
    if (nightBtn) nightBtn.addEventListener('click', () => setNightMode(!nightModeOpen));
    try {
      if (localStorage.getItem('kray_karta_night_map_v1') === '1') {
        setNightMode(true, true);
      }
    } catch {}
    const exitNightBtn = document.getElementById('btnExitNightMode');
    if (exitNightBtn) exitNightBtn.addEventListener('click', () => setNightMode(false));

    const dimmer = document.getElementById('nightDimmerSlider');
    const dimVal = document.getElementById('nightDimmerValue');
    const nightInner = document.getElementById('nightModeInner');
    if (dimmer && nightInner) {
      dimmer.addEventListener('input', () => {
        const v = Number(dimmer.value) || 70;
        nightInner.style.opacity = String(v / 100);
        if (dimVal) dimVal.textContent = `${v}%`;
      });
    }

    document.querySelectorAll('#alertsTimelineCard .timeline-filter-btn').forEach((b) => {
      b.addEventListener('click', () => {
        timelineFilter = b.getAttribute('data-tl-filter') || 'all';
        document.querySelectorAll('#alertsTimelineCard .timeline-filter-btn').forEach((x) => x.classList.toggle('is-active', x === b));
        renderAlertsTimeline();
      });
    });

    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible' && nightModeOpen && !nightWakeLock) {
        requestNightWakeLock();
      }
    });

    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/karta-trevog/sw.js', { scope: '/karta-trevog/' }).catch(() => {});
    }
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      deferredInstallPrompt = e;
      const instBtn = document.getElementById('btnInstallPwa');
      if (instBtn) instBtn.hidden = false;
    });
    const instBtn = document.getElementById('btnInstallPwa');
    if (instBtn) {
      instBtn.addEventListener('click', async () => {
        if (!deferredInstallPrompt) return;
        deferredInstallPrompt.prompt();
        try { await deferredInstallPrompt.userChoice; } catch {}
        deferredInstallPrompt = null;
        instBtn.hidden = true;
      });
    }

    initTruceTimer();
    initAlertDurationsControls();

    setInterval(() => {
      const reg = getMonitoredRegion();
      const info = (latestAlerts && latestAlerts.regions) ? latestAlerts.regions[reg] : null;
      const timerEl = document.getElementById('myRegionTimer');
      if (timerEl && info && info.status !== 'green') {
        const dur = formatAlertDuration(info.enabledAt);
        timerEl.textContent = dur;
        timerEl.hidden = !dur;
      }
      document.querySelectorAll('[data-timer-iso]').forEach((el) => {
        const iso = el.getAttribute('data-timer-iso');
        if (iso) el.textContent = formatAlertDuration(iso);
      });
      if (nightModeOpen) updateNightModeUI();
    }, 1000);
  }

  function renderCenterLabels() {
    if (!map || typeof L === 'undefined') return;
    OBLAST_CENTERS.forEach(c => {
      const label = c[lang] || c.ua;
      const cls = c.capital ? 'oblast-label-inner is-capital' : 'oblast-label-inner';
      L.marker(c.coords, {
        interactive: false,
        zIndexOffset: 500,
        icon: L.divIcon({
          className: 'oblast-center-label',
          html: `<span class="${cls}">${label}</span>`,
          iconSize: [0, 0]
        })
      }).addTo(map);
    });
  }

  const SETTLEMENT_LABELS = [
    // Tier 1 (zoom >= 7) — великі міста та ключові вузли
    { ua: 'Кривий Ріг', ru: 'Кривой Рог', en: 'Kryvyi Rih', coords: [47.910, 33.392], minZoom: 7 },
    { ua: 'Кам\'янське', ru: 'Каменское', en: 'Kamianske', coords: [48.516, 34.613], minZoom: 7 },
    { ua: 'Павлоград', ru: 'Павлоград', en: 'Pavlohrad', coords: [48.534, 35.871], minZoom: 7 },
    { ua: 'Нікополь', ru: 'Никополь', en: 'Nikopol', coords: [47.577, 34.396], minZoom: 7 },
    { ua: 'Кременчук', ru: 'Кременчуг', en: 'Kremenchuk', coords: [49.068, 33.420], minZoom: 7 },
    { ua: 'Біла Церква', ru: 'Белая Церковь', en: 'Bila Tserkva', coords: [49.796, 30.115], minZoom: 7 },
    { ua: 'Умань', ru: 'Умань', en: 'Uman', coords: [48.748, 30.221], minZoom: 7 },
    { ua: 'Конотоп', ru: 'Конотоп', en: 'Konotop', coords: [51.240, 33.203], minZoom: 7 },
    { ua: 'Шостка', ru: 'Шостка', en: 'Shostka', coords: [51.863, 33.470], minZoom: 7 },
    { ua: 'Ніжин', ru: 'Нежин', en: 'Nizhyn', coords: [51.048, 31.886], minZoom: 7 },
    { ua: 'Ізюм', ru: 'Изюм', en: 'Izium', coords: [49.212, 37.256], minZoom: 7 },
    { ua: 'Лозова', ru: 'Лозовая', en: 'Lozova', coords: [48.889, 36.316], minZoom: 7 },
    { ua: 'Куп\'янськ', ru: 'Купянск', en: 'Kupiansk', coords: [49.713, 37.615], minZoom: 7 },
    { ua: 'Ізмаїл', ru: 'Измаил', en: 'Izmail', coords: [45.350, 28.836], minZoom: 7 },
    { ua: 'Первомайськ', ru: 'Первомайск', en: 'Pervomaisk', coords: [48.044, 30.850], minZoom: 7 },
    { ua: 'Краматорськ', ru: 'Краматорск', en: 'Kramatorsk', coords: [48.738, 37.584], minZoom: 7 },
    { ua: 'Слов\'янськ', ru: 'Славянск', en: 'Sloviansk', coords: [48.853, 37.625], minZoom: 7 },
    { ua: 'Маріуполь', ru: 'Мариуполь', en: 'Mariupol', coords: [47.097, 37.543], minZoom: 7 },
    { ua: 'Мелітополь', ru: 'Мелитополь', en: 'Melitopol', coords: [46.849, 35.365], minZoom: 7 },
    { ua: 'Бердянськ', ru: 'Бердянск', en: 'Berdiansk', coords: [46.756, 36.789], minZoom: 7 },
    { ua: 'Севастополь', ru: 'Севастополь', en: 'Sevastopol', coords: [44.616, 33.525], minZoom: 7 },
    { ua: 'Керч', ru: 'Керчь', en: 'Kerch', coords: [45.357, 36.467], minZoom: 7 },
    { ua: 'Кам\'янець-Подільський', ru: 'Каменец-Подольский', en: 'Kamianets-Podilskyi', coords: [48.683, 26.583], minZoom: 7 },
    { ua: 'Мукачево', ru: 'Мукачево', en: 'Mukachevo', coords: [48.441, 22.718], minZoom: 7 },
    // Tier 2 (zoom >= 8) — райцентри та менші міста
    { ua: 'Самар', ru: 'Самар', en: 'Samar', coords: [48.638, 35.258], minZoom: 8 },
    { ua: 'Синельникове', ru: 'Синельниково', en: 'Synelnykove', coords: [48.318, 35.512], minZoom: 8 },
    { ua: 'Марганець', ru: 'Марганец', en: 'Marhanets', coords: [47.646, 34.627], minZoom: 8 },
    { ua: 'Покров', ru: 'Покров', en: 'Pokrov', coords: [47.654, 34.084], minZoom: 8 },
    { ua: 'Жовті Води', ru: 'Жёлтые Воды', en: 'Zhovti Vody', coords: [48.347, 33.503], minZoom: 8 },
    { ua: 'Вільногірськ', ru: 'Вольногорск', en: 'Vilnohirsk', coords: [48.478, 34.027], minZoom: 8 },
    { ua: 'П\'ятихатки', ru: 'Пятихатки', en: 'Piatykhatky', coords: [48.414, 33.704], minZoom: 8 },
    { ua: 'Верхньодніпровськ', ru: 'Верхнеднепровск', en: 'Verkhnodniprovsk', coords: [48.645, 34.337], minZoom: 8 },
    { ua: 'Апостолове', ru: 'Апостолово', en: 'Apostolove', coords: [47.661, 33.714], minZoom: 8 },
    { ua: 'Тернівка', ru: 'Терновка', en: 'Ternivka', coords: [48.523, 36.082], minZoom: 8 },
    { ua: 'Перещепине', ru: 'Перещепино', en: 'Pereshchepyne', coords: [49.018, 35.367], minZoom: 8 },
    { ua: 'Бориспіль', ru: 'Борисполь', en: 'Boryspil', coords: [50.351, 30.955], minZoom: 8 },
    { ua: 'Бровари', ru: 'Бровары', en: 'Brovary', coords: [50.511, 30.790], minZoom: 8 },
    { ua: 'Ірпінь', ru: 'Ирпень', en: 'Irpin', coords: [50.521, 30.240], minZoom: 8 },
    { ua: 'Вишгород', ru: 'Вышгород', en: 'Vyshhorod', coords: [50.583, 30.486], minZoom: 8 },
    { ua: 'Фастів', ru: 'Фастов', en: 'Fastiv', coords: [50.075, 29.918], minZoom: 8 },
    { ua: 'Обухів', ru: 'Обухов', en: 'Obukhiv', coords: [50.110, 30.625], minZoom: 8 },
    { ua: 'Чорнобиль', ru: 'Чернобыль', en: 'Chornobyl', coords: [51.276, 30.222], minZoom: 8 },
    { ua: 'Чугуїв', ru: 'Чугуев', en: 'Chuhuiv', coords: [49.835, 36.685], minZoom: 8 },
    { ua: 'Балаклія', ru: 'Балаклея', en: 'Balakliia', coords: [49.462, 36.862], minZoom: 8 },
    { ua: 'Златопіль', ru: 'Златополь', en: 'Zlatopil', coords: [49.389, 36.212], minZoom: 8 },
    { ua: 'Чорноморськ', ru: 'Черноморск', en: 'Chornomorsk', coords: [46.301, 30.656], minZoom: 8 },
    { ua: 'Білгород-Дністровський', ru: 'Белгород-Днестровский', en: 'Bilhorod-Dnistrovskyi', coords: [46.191, 30.348], minZoom: 8 },
    { ua: 'Охтирка', ru: 'Ахтырка', en: 'Okhtyrka', coords: [50.310, 34.899], minZoom: 8 },
    { ua: 'Ромни', ru: 'Ромны', en: 'Romny', coords: [50.743, 33.480], minZoom: 8 },
    { ua: 'Прилуки', ru: 'Прилуки', en: 'Pryluky', coords: [50.593, 32.388], minZoom: 8 },
    { ua: 'Сміла', ru: 'Смела', en: 'Smila', coords: [49.226, 31.868], minZoom: 8 },
    { ua: 'Олександрія', ru: 'Александрия', en: 'Oleksandriia', coords: [48.669, 33.116], minZoom: 8 },
    { ua: 'Вознесенськ', ru: 'Вознесенск', en: 'Voznesensk', coords: [47.565, 31.335], minZoom: 8 },
    { ua: 'Очаків', ru: 'Очаков', en: 'Ochakiv', coords: [46.619, 31.539], minZoom: 8 },
    { ua: 'Нова Каховка', ru: 'Новая Каховка', en: 'Nova Kakhovka', coords: [46.754, 33.360], minZoom: 8 },
    { ua: 'Токмак', ru: 'Токмак', en: 'Tokmak', coords: [47.253, 35.706], minZoom: 8 },
    { ua: 'Енергодар', ru: 'Энергодар', en: 'Enerhodar', coords: [47.499, 34.658], minZoom: 8 },
    { ua: 'Покровськ', ru: 'Покровск', en: 'Pokrovsk', coords: [48.282, 37.175], minZoom: 8 },
    { ua: 'Бахмут', ru: 'Бахмут', en: 'Bakhmut', coords: [48.595, 37.999], minZoom: 8 },
    { ua: 'Лисичанськ', ru: 'Лисичанск', en: 'Lysychansk', coords: [48.905, 38.431], minZoom: 8 },
    { ua: 'Сєвєродонецьк', ru: 'Северодонецк', en: 'Sievierodonetsk', coords: [48.948, 38.493], minZoom: 8 },
    { ua: 'Дрогобич', ru: 'Дрогобыч', en: 'Drohobych', coords: [49.354, 23.506], minZoom: 8 },
    { ua: 'Стрий', ru: 'Стрый', en: 'Stryi', coords: [49.262, 23.851], minZoom: 8 },
    { ua: 'Коломия', ru: 'Коломыя', en: 'Kolomyia', coords: [48.526, 25.040], minZoom: 8 },
    { ua: 'Ковель', ru: 'Ковель', en: 'Kovel', coords: [51.213, 24.710], minZoom: 8 },
    { ua: 'Бердичів', ru: 'Бердичев', en: 'Berdychiv', coords: [49.892, 28.602], minZoom: 8 },
    { ua: 'Коростень', ru: 'Коростень', en: 'Korosten', coords: [50.953, 28.646], minZoom: 8 },
    { ua: 'Ялта', ru: 'Ялта', en: 'Yalta', coords: [44.495, 34.166], minZoom: 8 },
    { ua: 'Бобринець', ru: 'Бобринец', en: 'Bobrynets', coords: [48.057, 32.160], minZoom: 8 },
    { ua: 'Долинська', ru: 'Долинская', en: 'Dolynska', coords: [48.111, 32.765], minZoom: 8 },
    { ua: 'Знам\'янка', ru: 'Знаменка', en: 'Znamianka', coords: [48.713, 32.673], minZoom: 8 },
    { ua: 'Світловодськ', ru: 'Светловодск', en: 'Svitlovodsk', coords: [49.052, 33.205], minZoom: 8 },
    { ua: 'Новоукраїнка', ru: 'Новоукраинка', en: 'Novoukrainka', coords: [48.316, 31.527], minZoom: 8 },
    { ua: 'Гайворон', ru: 'Гайворон', en: 'Haivoron', coords: [48.342, 29.866], minZoom: 8 },
    { ua: 'Жмеринка', ru: 'Жмеринка', en: 'Zhmerynka', coords: [49.037, 28.112], minZoom: 8 },
    { ua: 'Могилів-Подільський', ru: 'Могилёв-Подольский', en: 'Mohyliv-Podilskyi', coords: [48.445, 27.798], minZoom: 8 },
    { ua: 'Гайсин', ru: 'Гайсин', en: 'Haisyn', coords: [48.810, 29.384], minZoom: 8 },
    { ua: 'Козятин', ru: 'Казатин', en: 'Koziatyn', coords: [49.717, 28.833], minZoom: 8 },
    { ua: 'Тульчин', ru: 'Тульчин', en: 'Tulchyn', coords: [48.674, 28.850], minZoom: 8 },
    { ua: 'Шепетівка', ru: 'Шепетовка', en: 'Shepetivka', coords: [50.183, 27.067], minZoom: 8 },
    { ua: 'Старокостянтинів', ru: 'Староконстантинов', en: 'Starokostiantyniv', coords: [49.756, 27.221], minZoom: 8 },
    { ua: 'Дубно', ru: 'Дубно', en: 'Dubno', coords: [50.417, 25.734], minZoom: 8 },
    { ua: 'Сарни', ru: 'Сарны', en: 'Sarny', coords: [51.338, 26.602], minZoom: 8 },
    { ua: 'Вараш', ru: 'Вараш', en: 'Varash', coords: [51.345, 25.851], minZoom: 8 },
    { ua: 'Володимир', ru: 'Владимир', en: 'Volodymyr', coords: [50.848, 24.322], minZoom: 8 },
    { ua: 'Нововолинськ', ru: 'Нововолынск', en: 'Novovolynsk', coords: [50.727, 24.165], minZoom: 8 },
    { ua: 'Шептицький', ru: 'Шептицкий', en: 'Sheptytskyi', coords: [50.386, 24.229], minZoom: 8 },
    { ua: 'Самбір', ru: 'Самбор', en: 'Sambir', coords: [49.518, 23.197], minZoom: 8 },
    { ua: 'Калуш', ru: 'Калуш', en: 'Kalush', coords: [49.012, 24.373], minZoom: 8 },
    { ua: 'Чортків', ru: 'Чортков', en: 'Chortkiv', coords: [49.017, 25.798], minZoom: 8 },
    { ua: 'Кременець', ru: 'Кременец', en: 'Kremenets', coords: [50.108, 25.727], minZoom: 8 },
    { ua: 'Хуст', ru: 'Хуст', en: 'Khust', coords: [48.174, 23.298], minZoom: 8 },
    { ua: 'Берегове', ru: 'Берегово', en: 'Berehove', coords: [48.206, 22.644], minZoom: 8 },
    { ua: 'Звягель', ru: 'Звягель', en: 'Zviahel', coords: [50.583, 27.620], minZoom: 8 },
    { ua: 'Малин', ru: 'Малин', en: 'Malyn', coords: [50.769, 29.270], minZoom: 8 },
    { ua: 'Глухів', ru: 'Глухов', en: 'Hlukhiv', coords: [51.678, 33.916], minZoom: 8 },
    { ua: 'Бахмач', ru: 'Бахмач', en: 'Bakhmach', coords: [51.181, 32.827], minZoom: 8 },
    { ua: 'Новгород-Сіверський', ru: 'Новгород-Северский', en: 'Novhorod-Siverskyi', coords: [52.008, 33.273], minZoom: 8 },
    { ua: 'Золотоноша', ru: 'Золотоноша', en: 'Zolotonosha', coords: [49.669, 32.041], minZoom: 8 },
    { ua: 'Канів', ru: 'Канев', en: 'Kaniv', coords: [49.744, 31.460], minZoom: 8 },
    { ua: 'Миргород', ru: 'Миргород', en: 'Myrhorod', coords: [49.966, 33.611], minZoom: 8 },
    { ua: 'Лубни', ru: 'Лубны', en: 'Lubny', coords: [50.016, 32.989], minZoom: 8 },
    { ua: 'Гадяч', ru: 'Гадяч', en: 'Hadiach', coords: [50.367, 33.989], minZoom: 8 },
    { ua: 'Южноукраїнськ', ru: 'Южноукраинск', en: 'Yuzhnoukrainsk', coords: [47.822, 31.175], minZoom: 8 },
    { ua: 'Баштанка', ru: 'Баштанка', en: 'Bashtanka', coords: [47.405, 32.437], minZoom: 8 },
    { ua: 'Берислав', ru: 'Берислав', en: 'Beryslav', coords: [46.841, 33.428], minZoom: 8 },
    { ua: 'Генічеськ', ru: 'Геническ', en: 'Henichesk', coords: [46.176, 34.805], minZoom: 8 },
    { ua: 'Скадовськ', ru: 'Скадовск', en: 'Skadovsk', coords: [46.115, 32.911], minZoom: 8 },
    { ua: 'Оріхів', ru: 'Орехов', en: 'Orikhiv', coords: [47.567, 35.788], minZoom: 8 },
    { ua: 'Гуляйполе', ru: 'Гуляйполе', en: 'Huliaipole', coords: [47.660, 36.265], minZoom: 8 },
    { ua: 'Костянтинівка', ru: 'Константиновка', en: 'Kostiantynivka', coords: [48.526, 37.707], minZoom: 8 },
    { ua: 'Добропілля', ru: 'Доброполье', en: 'Dobropillia', coords: [48.469, 37.083], minZoom: 8 },
    { ua: 'Волноваха', ru: 'Волноваха', en: 'Volnovakha', coords: [47.596, 37.498], minZoom: 8 },
    { ua: 'Сватове', ru: 'Сватово', en: 'Svatove', coords: [49.409, 38.162], minZoom: 8 },
    { ua: 'Старобільськ', ru: 'Старобельск', en: 'Starobilsk', coords: [49.277, 38.911], minZoom: 8 },
    { ua: 'Євпаторія', ru: 'Евпатория', en: 'Yevpatoriia', coords: [45.191, 33.367], minZoom: 8 },
    { ua: 'Феодосія', ru: 'Феодосия', en: 'Feodosiia', coords: [45.031, 35.382], minZoom: 8 },
    { ua: 'Джанкой', ru: 'Джанкой', en: 'Dzhankoi', coords: [45.709, 34.393], minZoom: 8 }
  ];

  let settlementLabelsLayer = null;

  function renderSettlementLabels() {
    if (!map || typeof L === 'undefined') return;
    if (!settlementLabelsLayer) settlementLabelsLayer = L.layerGroup().addTo(map);
    settlementLabelsLayer.clearLayers();
    const zoom = map.getZoom();
    const container = map.getContainer();
    if (container) container.classList.toggle('is-zoomed-in', zoom >= 8);
    if (zoom < 7) return;
    SETTLEMENT_LABELS.forEach((s) => {
      if (zoom < s.minZoom) return;
      const label = s[lang] || s.ua;
      const cls = s.minZoom >= 8 ? 'settlement-label-inner is-tier2' : 'settlement-label-inner';
      L.marker(s.coords, {
        interactive: false,
        zIndexOffset: 420,
        icon: L.divIcon({
          className: 'oblast-center-label',
          html: `<span class="${cls}">${label}</span>`,
          iconSize: [0, 0]
        })
      }).addTo(settlementLabelsLayer);
    });
  }

  // === Floating Picture-in-Picture Mini-Map on Scroll (Draggable + Closable) ===
  let mapPipActive = false;
  let mapPipDismissed = false;
  let mapPipSavedView = null;
  let mapPipCustomPos = null;
  let mapPipInitialized = false;

  function initMapPip() {
    if (mapPipInitialized) return;
    mapPipInitialized = true;
    const slot = document.getElementById('mapPipSlot');
    const wrap = document.getElementById('mapWrap');
    const bar = document.getElementById('mapPipBar');
    const expandBtn = document.getElementById('btnPipExpand');
    const closeBtn = document.getElementById('btnPipClose');
    const pipLbl = document.getElementById('mapPipLabel');
    if (!slot || !wrap || !bar) return;

    const UKRAINE_PIP_BOUNDS = [[44.2, 22.1], [52.4, 40.3]];

    const updatePipText = () => {
      if (pipLbl) pipLbl.textContent = lang === 'en' ? 'Live map' : (lang === 'ru' ? 'Live карта' : 'Live карта');
      const dot = document.getElementById('mapPipDot');
      if (dot && latestAlerts && latestAlerts.regions) {
        const reg = getMonitoredRegion();
        const st = (latestAlerts.regions[reg] && latestAlerts.regions[reg].status) || 'green';
        dot.classList.remove('is-red', 'is-yellow');
        if (st === 'red') dot.classList.add('is-red');
        else if (st === 'yellow') dot.classList.add('is-yellow');
      }
    };

    const applyPipPos = () => {
      if (!mapPipCustomPos) {
        wrap.style.left = '';
        wrap.style.right = '';
        wrap.style.top = '';
        wrap.style.bottom = '';
        return;
      }
      const w = wrap.offsetWidth || 320;
      const h = wrap.offsetHeight || 214;
      const maxL = Math.max(8, window.innerWidth - w - 8);
      const maxT = Math.max(88, window.innerHeight - h - 8);
      const left = Math.max(8, Math.min(maxL, mapPipCustomPos.left));
      const top = Math.max(88, Math.min(maxT, mapPipCustomPos.top));
      mapPipCustomPos = { left, top };
      wrap.style.left = `${left}px`;
      wrap.style.top = `${top}px`;
      wrap.style.right = 'auto';
      wrap.style.bottom = 'auto';
    };

    const setPipActive = (on) => {
      if (on === mapPipActive) return;
      mapPipActive = on;
      if (on) {
        const rect = slot.getBoundingClientRect();
        slot.style.height = `${Math.round(rect.height)}px`;
        slot.classList.add('has-pip');
        document.body.classList.add('kray-map-pip-active');
        if (map) {
          mapPipSavedView = { center: map.getCenter(), zoom: map.getZoom(), minZoom: map.getMinZoom(), zoomSnap: map.options.zoomSnap };
        }
        wrap.classList.add('is-pip');
        applyPipPos();
        updatePipText();
        if (map) {
          map.options.zoomSnap = 0.1;
          map.setMinZoom(3);
          if (map.dragging) map.dragging.disable();
          if (map.scrollWheelZoom) map.scrollWheelZoom.disable();
          if (map.doubleClickZoom) map.doubleClickZoom.disable();
          requestAnimationFrame(() => {
            if (!mapPipActive || !map) return;
            map.invalidateSize({ animate: false });
            map.fitBounds(UKRAINE_PIP_BOUNDS, { padding: [6, 6], animate: false });
          });
        }
      } else {
        wrap.classList.remove('is-pip');
        wrap.style.left = '';
        wrap.style.top = '';
        wrap.style.right = '';
        wrap.style.bottom = '';
        slot.classList.remove('has-pip');
        document.body.classList.remove('kray-map-pip-active');
        slot.style.height = '';
        if (map) {
          if (map.dragging) map.dragging.enable();
          if (map.scrollWheelZoom) map.scrollWheelZoom.enable();
          if (map.doubleClickZoom && !rulerActive) map.doubleClickZoom.enable();
          const saved = mapPipSavedView;
          mapPipSavedView = null;
          requestAnimationFrame(() => {
            if (mapPipActive || !map) return;
            map.invalidateSize({ animate: false });
            if (saved) {
              map.options.zoomSnap = saved.zoomSnap ?? 1;
              map.setMinZoom(saved.minZoom ?? 5);
              map.setView(saved.center, saved.zoom, { animate: false });
            }
          });
        }
      }
    };

    const evaluatePip = () => {
      if (document.body.classList.contains('kray-map-fullscreen') || document.body.classList.contains('is-tg-webapp')) {
        if (mapPipActive) setPipActive(false);
        return;
      }
      const rect = slot.getBoundingClientRect();
      const refH = rect.height || 600;
      const enterThresh = Math.round(refH * 0.48); // ~288px desktop, ~206px mobile
      const exitThresh = enterThresh + 36;         // ~324px desktop, ~242px mobile
      if (rect.bottom > exitThresh + 20) {
        mapPipDismissed = false;
      }
      if (mapPipDismissed) {
        if (mapPipActive) setPipActive(false);
        return;
      }
      if (!mapPipActive && rect.bottom < enterThresh) {
        setPipActive(true);
      } else if (mapPipActive && rect.bottom > exitThresh) {
        setPipActive(false);
      } else if (mapPipActive) {
        updatePipText();
      }
    };

    let pipScrollTick = false;
    window.addEventListener('scroll', () => {
      if (pipScrollTick) return;
      pipScrollTick = true;
      requestAnimationFrame(() => {
        pipScrollTick = false;
        evaluatePip();
      });
    }, { passive: true });
    window.addEventListener('resize', () => {
      if (mapPipActive) {
        applyPipPos();
        if (map) map.invalidateSize({ animate: false });
      }
    });

    if (expandBtn) {
      expandBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        mapPipDismissed = false;
        const panel = document.getElementById('mapPanel') || slot;
        panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
    if (closeBtn) {
      closeBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        mapPipDismissed = true;
        setPipActive(false);
      });
    }

    // Smooth dragging via Pointer Events on #mapPipBar
    let dragState = null;
    bar.addEventListener('pointerdown', (e) => {
      if (!mapPipActive || e.target.closest('button')) return;
      const r = wrap.getBoundingClientRect();
      dragState = {
        pointerId: e.pointerId,
        offsetX: e.clientX - r.left,
        offsetY: e.clientY - r.top
      };
      bar.setPointerCapture(e.pointerId);
      e.preventDefault();
    });
    bar.addEventListener('pointermove', (e) => {
      if (!dragState || e.pointerId !== dragState.pointerId) return;
      mapPipCustomPos = {
        left: e.clientX - dragState.offsetX,
        top: e.clientY - dragState.offsetY
      };
      applyPipPos();
    });
    const endDrag = (e) => {
      if (!dragState || (e && e.pointerId !== dragState.pointerId)) return;
      dragState = null;
    };
    bar.addEventListener('pointerup', endDrag);
    bar.addEventListener('pointercancel', endDrag);
  }

  function initMap() {
    const el = document.getElementById('ukraineAlertsMap');
    if (!el || typeof L === 'undefined') return;

    map = L.map('ukraineAlertsMap', {
      center: [48.55, 31.3],
      zoom: 6,
      minZoom: 5,
      maxZoom: 14,
      zoomControl: true,
      attributionControl: false
    });
    initMapPip();

    const outsideMaskPane = map.createPane('outsideMaskPane');
    outsideMaskPane.style.zIndex = '350';
    outsideMaskPane.style.pointerEvents = 'none';

    const frontlinePane = map.createPane('frontlinePane');
    frontlinePane.style.zIndex = '460';

    const threatTrailsPane = map.createPane('threatTrailsPane');
    threatTrailsPane.style.zIndex = '490';
    threatTrailsPane.style.pointerEvents = 'none';

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      updateWhenIdle: true,
      keepBuffer: 1
    }).addTo(map);

    renderCenterLabels();
    renderSettlementLabels();
    map.on('zoomend', () => {
      renderSettlementLabels();
    });
    map.on('click', handleRulerMapClick);
  }

  function getDisplayName(props) {
    if (lang === 'ru') return props.nameRu || props.name;
    if (lang === 'en') return props.nameEn || props.name;
    return props.name;
  }

  function getStatusLabel(status) {
    if (status === 'red') return dict.statusRed;
    if (status === 'yellow') return dict.statusYellow;
    return dict.statusGreen;
  }

  function formatRegionTooltip(displayName, alertInfo) {
    const st = alertInfo ? alertInfo.status : 'green';
    const badgeColor = st === 'red' ? '#f87171' : (st === 'yellow' ? '#fbbf24' : '#34d399');
    const distInfo = (alertInfo && alertInfo.activeDistricts && alertInfo.activeDistricts.length > 0 && st === 'yellow')
      ? `<div style="font-size:11.5px; color:#fcd34d; margin-top:3px; max-width:240px; white-space:normal;">${alertInfo.activeDistricts.slice(0, 4).join(', ')}${alertInfo.activeDistricts.length > 4 ? ` (+${alertInfo.activeDistricts.length - 4})` : ''}</div>`
      : '';
    const dur = (st !== 'green' && alertInfo && alertInfo.enabledAt) ? formatAlertDuration(alertInfo.enabledAt) : '';
    const durHtml = dur ? ` <span style="color:#e2e8f0; font-weight:700; font-variant-numeric:tabular-nums;">· ${dur}</span>` : '';
    const ukNameMatch = Object.keys(REGION_CENTERS).find((n) => n === displayName || (latestAlerts && latestAlerts.regions && latestAlerts.regions[n] === alertInfo)) || displayName;
    const typeBadges = alertInfo ? getRegionAlertBadges(ukNameMatch, alertInfo) : [];
    const typeHtml = typeBadges.length ? `<div style="display:flex;flex-wrap:wrap;gap:4px;margin-top:4px;">${renderTypeBadgesHtml(typeBadges)}</div>` : '';
    const timeStr = (alertInfo && alertInfo.changed && !alertInfo.changed.startsWith('1970-'))
      ? `<div style="font-size:11.5px; color:#94a3b8; margin-top:2px;">${alertInfo.changed}</div>`
      : '';
    return `
      <strong>${displayName}</strong><br>
      <span style="color:${badgeColor}; font-weight:700;">● ${getStatusLabel(st)}</span>${durHtml}
      ${typeHtml}
      ${distInfo}
      ${timeStr}
    `;
  }

  function renderOutsideMask() {
    if (!map || !geoData || !Array.isArray(geoData.features) || outsideMaskLayer) return;
    const holes = [];
    geoData.features.forEach((f) => {
      const g = f && f.geometry;
      if (!g || !Array.isArray(g.coordinates)) return;
      if (g.type === 'Polygon') {
        g.coordinates.forEach((ring) => {
          if (ring && ring.length >= 3) holes.push(ring);
        });
      } else if (g.type === 'MultiPolygon') {
        g.coordinates.forEach((poly) => {
          if (poly && poly[0]) holes.push(poly[0]);
        });
      }
    });
    if (!holes.length) return;
    const maskFeature = {
      type: 'Feature',
      geometry: {
        type: 'Polygon',
        coordinates: [
          [[-180, -85], [180, -85], [180, 85], [-180, 85], [-180, -85]],
          ...holes
        ]
      }
    };
    outsideMaskLayer = L.geoJSON(maskFeature, {
      pane: 'outsideMaskPane',
      interactive: false,
      style: {
        stroke: false,
        fillColor: '#050811',
        fillOpacity: 0.88,
        fillRule: 'evenodd'
      }
    }).addTo(map);
  }

  function renderMapAndList() {
    if (!geoData || !latestAlerts || !map) return;

    renderOutsideMask();
    updateLegendCounts();
    if (activeLegendDetail && activeLegendDetail !== 'threats') {
      renderLegendDetailPanel();
    }

    const regionsMap = latestAlerts.regions || {};

    Object.keys(featureLayersByUkName).forEach(k => delete featureLayersByUkName[k]);

    const threatenedRaions = [...latestThreats, ...chatThreats]
      .map((t) => (t && t.raion ? String(t.raion).toLowerCase() : ''))
      .filter(Boolean);

    const RAION_GEOJSON_ALIASES = {
      'Самарівський район': 'Новомосковський район',
      'Звягельський район': 'Новоград-Волинський район',
      'Шептицький район': 'Червоноградський район',
      'Берестинський район': 'Красноградський район'
    };

    const activeRaionFill = {};
    const activeRaionTooltip = {};
    for (const info of Object.values(regionsMap)) {
      if (!info || !Array.isArray(info.activeDistricts)) continue;
      for (const dn of info.activeDistricts) {
        const dnLower = String(dn).toLowerCase();
        const hasDirectThreat = threatenedRaions.some((r) => dnLower.includes(r));
        const st = hasDirectThreat ? 'red' : (info.status === 'yellow' ? 'yellow' : 'red');
        activeRaionTooltip[dn] = st;
        const geoAlias = RAION_GEOJSON_ALIASES[dn];
        if (geoAlias) activeRaionTooltip[geoAlias] = st;
        if (info.status === 'yellow') {
          activeRaionFill[dn] = st;
          if (geoAlias) activeRaionFill[geoAlias] = st;
        }
      }
    }

    const getGeoFeatureStyle = (feature) => {
      const ukName = feature.properties.name;
      const info = regionsMap[ukName];
      const st = info ? info.status : 'green';
      // When raion boundaries are loaded, partial (yellow) oblasts use calm green base
      // so only the active raions inside them are highlighted in yellow.
      const useBaseGreen = raionsData && st === 'yellow' && info && info.activeDistricts && info.activeDistricts.length > 0;
      const c = useBaseGreen ? COLORS.green : (COLORS[st] || COLORS.green);
      return {
        color: st === 'yellow' ? COLORS.yellow.stroke : c.stroke,
        weight: st === 'red' ? 1 : (st === 'yellow' ? 0.9 : 0.6),
        fillColor: c.fill,
        fillOpacity: c.fillOpacity
      };
    };

    if (!geoLayer) {
      geoLayer = L.geoJSON(geoData, {
        style: getGeoFeatureStyle,
        onEachFeature: (feature, layer) => {
          const ukName = feature.properties.name;
          const dispName = getDisplayName(feature.properties);
          const info = regionsMap[ukName];
          featureLayersByUkName[ukName] = layer;
          layer.bindTooltip(formatRegionTooltip(dispName, info), {
            sticky: true,
            className: 'alert-tooltip'
          });
          layer.on('click', () => {
            if (rulerActive) return;
            map.fitBounds(layer.getBounds(), { padding: [30, 30], maxZoom: 8 });
          });
        }
      }).addTo(map);
    } else {
      geoLayer.setStyle(getGeoFeatureStyle);
      geoLayer.eachLayer((layer) => {
        const feature = layer.feature;
        if (!feature || !feature.properties) return;
        const ukName = feature.properties.name;
        const dispName = getDisplayName(feature.properties);
        const info = regionsMap[ukName];
        featureLayersByUkName[ukName] = layer;
        if (layer.getTooltip()) {
          layer.setTooltipContent(formatRegionTooltip(dispName, info));
        }
      });
    }

    if (raionsData && raionsData.features) {
      const getRaionFeatureStyle = (feature) => {
        const rName = feature.properties && feature.properties.rayon;
        const fillSt = rName ? activeRaionFill[rName] : null;
        if (fillSt === 'red' || fillSt === 'yellow') {
          const rc = COLORS[fillSt];
          return {
            color: rc.stroke,
            weight: 0.8,
            fillColor: rc.fill,
            fillOpacity: rc.fillOpacity
          };
        }
        return {
          color: 'rgba(255, 255, 255, 0.14)',
          weight: 0.35,
          fillColor: '#000000',
          fillOpacity: 0
        };
      };
      const formatRaionTooltip = (rName) => {
        const rSt = activeRaionTooltip[rName] || 'green';
        const badgeCol = rSt === 'red' ? '#f87171' : (rSt === 'yellow' ? '#fbbf24' : '#34d399');
        const lbl = getStatusLabel(rSt);
        return `<strong>${rName}</strong><br><span style="color:${badgeCol};font-weight:700;">● ${lbl}</span>`;
      };

      if (!raionsLayer) {
        raionsLayer = L.geoJSON(raionsData, {
          style: getRaionFeatureStyle,
          onEachFeature: (feature, layer) => {
            const rName = (feature.properties && feature.properties.rayon) || '';
            layer.bindTooltip(formatRaionTooltip(rName), {
              sticky: true,
              className: 'alert-tooltip'
            });
            layer.on('click', () => {
              if (rulerActive) return;
              map.fitBounds(layer.getBounds(), { padding: [30, 30], maxZoom: 9 });
            });
          }
        }).addTo(map);
      } else {
        raionsLayer.setStyle(getRaionFeatureStyle);
        raionsLayer.eachLayer((layer) => {
          const rName = (layer.feature && layer.feature.properties && layer.feature.properties.rayon) || '';
          if (layer.getTooltip()) {
            layer.setTooltipContent(formatRaionTooltip(rName));
          }
        });
      }
    }

    // Kyiv City Polygon (natural geographic silhouette of Kyiv city)
    const KYIV_POLYGON = [
      [50.588, 30.345],
      [50.562, 30.455],
      [50.585, 30.548],
      [50.558, 30.675],
      [50.495, 30.785],
      [50.448, 30.822],
      [50.398, 30.795],
      [50.348, 30.715],
      [50.265, 30.618],
      [50.285, 30.535],
      [50.345, 30.448],
      [50.392, 30.395],
      [50.422, 30.328],
      [50.458, 30.285],
      [50.512, 30.265],
      [50.555, 30.295]
    ];
    const kyivInfo = regionsMap['м. Київ'];
    const kyivStatus = kyivInfo ? kyivInfo.status : 'green';
    const kc = COLORS[kyivStatus] || COLORS.green;
    const kyivStyle = {
      color: kc.stroke,
      weight: kyivStatus === 'red' ? 1 : (kyivStatus === 'yellow' ? 0.9 : 0.7),
      fillColor: kc.fill,
      fillOpacity: kyivStatus === 'red' ? 0.85 : (kyivStatus === 'yellow' ? 0.8 : 0.55)
    };
    if (!kyivMarker) {
      kyivMarker = L.polygon(KYIV_POLYGON, kyivStyle).addTo(map);
      kyivMarker.bindTooltip(formatRegionTooltip(dict.kyivName, kyivInfo), {
        className: 'alert-tooltip'
      });
    } else {
      kyivMarker.setStyle(kyivStyle);
      if (kyivMarker.getTooltip()) {
        kyivMarker.setTooltipContent(formatRegionTooltip(dict.kyivName, kyivInfo));
      }
    }
    kyivMarker.bringToFront();

    // Stats & Sidebar list
    if (activeChatRegion && regionsMap[activeChatRegion]) {
      const regInfo = regionsMap[activeChatRegion];
      const currSt = regInfo.status || 'green';
      if (prevMonitoredRegionStatus !== null && alertSirenEnabled) {
        if (currSt !== 'green' && (prevMonitoredRegionStatus === 'green' || (prevMonitoredRegionStatus === 'yellow' && currSt === 'red'))) {
          playAirRaidSirenSound(true);
          const msg = buildRegionAlertMessage(activeChatRegion, regInfo);
          lastAlertSpeechAt = Date.now();
          alertSpeechTimer = setTimeout(() => {
            alertSpeechTimer = null;
            if (alertSirenEnabled) speakUkrainianAlert(msg);
          }, 750);
        } else if (currSt === 'green' && prevMonitoredRegionStatus !== 'green') {
          playAllClearSound();
          lastAlertSpeechAt = Date.now();
          alertSpeechTimer = setTimeout(() => {
            alertSpeechTimer = null;
            if (alertSirenEnabled) speakUkrainianAlert(`Відбій повітряної тривоги! ${activeChatRegion}.`);
          }, 450);
        }
      }
      prevMonitoredRegionStatus = currSt;
    }

    let countRed = 0, countYellow = 0, countGreen = 0;
    const listItems = [];

    geoData.features.forEach(f => {
      const ukName = f.properties.name;
      const info = regionsMap[ukName] || { status: 'green', alertNow: false, changed: '', minutesAgo: null };
      if (info.status === 'red') countRed++;
      else if (info.status === 'yellow') countYellow++;
      else countGreen++;

      listItems.push({
        ukName,
        displayName: getDisplayName(f.properties),
        ...info
      });
    });

    // Include Kyiv City in list
    if (kyivInfo) {
      if (kyivInfo.status === 'red') countRed++;
      else if (kyivInfo.status === 'yellow') countYellow++;
      else countGreen++;
      listItems.push({
        ukName: 'м. Київ',
        displayName: dict.kyivName,
        ...kyivInfo
      });
    }

    document.getElementById('countRed').textContent = countRed;
    document.getElementById('countYellow').textContent = countYellow;
    document.getElementById('countGreen').textContent = countGreen;

    const orderWeight = { red: 0, yellow: 1, green: 2 };
    listItems.sort((a, b) => {
      const ap = a.ukName === pinnedRegion ? -1 : 0;
      const bp = b.ukName === pinnedRegion ? -1 : 0;
      if (ap !== bp) return ap - bp;
      const diff = orderWeight[a.status] - orderWeight[b.status];
      return diff !== 0 ? diff : a.displayName.localeCompare(b.displayName);
    });

    const listContainer = document.getElementById('regionsList');
    if (listContainer) {
      listContainer.innerHTML = '';
      listItems.forEach(item => {
        const row = document.createElement('div');
        row.className = `region-item is-${item.status}`;
        const distCount = (item.activeDistricts && item.activeDistricts.length > 0 && item.totalDistricts > 0)
          ? `${item.activeDistricts.length} / ${item.totalDistricts} ${dict.raionsLabel}`
          : '';
        const durTxt = item.status !== 'green' && item.enabledAt ? formatAlertDuration(item.enabledAt) : '';
        const timerSpan = durTxt && item.enabledAt && !String(item.enabledAt).startsWith('2022-')
          ? ` · <span data-timer-iso="${escapeHtml(item.enabledAt)}">${durTxt}</span>`
          : (durTxt ? ` · ${durTxt}` : '');
        const metaText = (distCount || (item.changed && !item.changed.startsWith('1970-') ? item.changed : '—')) + timerSpan;
        const badges = renderTypeBadgesHtml(getRegionAlertBadges(item.ukName, item));
        const isPin = pinnedRegion === item.ukName;
        row.innerHTML = `
          <div>
            <div class="region-name"><button type="button" class="legend-pin-mini${isPin ? ' is-pinned' : ''}" data-pin-region="${escapeHtml(item.ukName)}" title="Pin">${isPin ? '★' : '☆'}</button> ${item.displayName}</div>
            <div class="region-meta">${metaText}</div>
            ${badges ? `<div class="my-region-badges" style="margin-top:4px;">${badges}</div>` : ''}
          </div>
          <span class="region-badge badge-${item.status}">${getStatusLabel(item.status)}</span>
        `;
        const pBtn = row.querySelector('[data-pin-region]');
        if (pBtn) {
          pBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            togglePinRegion(item.ukName);
          });
        }
        row.addEventListener('click', () => {
          flyToRegionByName(item.ukName);
        });
        listContainer.appendChild(row);
      });
    }

    recordClientTransitions(regionsMap);
    renderMyRegionBar();
    updateNightModeUI();

    const syncEl = document.getElementById('syncTimeLabel');
    if (syncEl) {
      const timeOnly = new Date().toLocaleTimeString('uk-UA', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
      syncEl.textContent = `${dict.updated} ${timeOnly}`;
    }
  }

  async function refreshAlerts() {
    const btn = document.getElementById('btnRefresh');
    if (btn) btn.style.transform = 'rotate(360deg)';
    setTimeout(() => { if (btn) btn.style.transform = 'none'; }, 400);

    try {
      const [alertsRes, threatsRes] = await Promise.all([
        fetch('/api/air-alerts'),
        fetch('/api/air-threats')
      ]);
      const data = await alertsRes.json();
      if (data && data.success) {
        latestAlerts = data;
        renderMapAndList();
        renderThreats();
      }
      if (threatsRes.ok) {
        const tData = await threatsRes.json();
        if (tData && tData.success) {
          latestThreats = tData.threats || [];
          try { localStorage.setItem('kray_karta_threats_v1', JSON.stringify({ savedAt: Date.now(), threats: latestThreats })); } catch {}
          if (tData.dailyStats) {
            latestDailyStats = tData.dailyStats;
            window.latestDailyStats = tData.dailyStats;
            try { localStorage.setItem('kray_karta_daily_stats_v1', JSON.stringify(tData.dailyStats)); } catch {}
          }
          if (tData.forecast) latestForecast = tData.forecast;
          renderThreats();
          if (typeof window.renderThreatCharts === 'function') window.renderThreatCharts();
        }
      }
      loadAlertsTimeline();
    } catch (e) {
      console.error('Failed to fetch air alerts:', e);
    }
  }

  function getThreatIconSvg(kind, size = 20, extraStyle = '', ariaHidden = false) {
    const s = Number(size) || 20;
    const aria = ariaHidden ? ' aria-hidden="true"' : '';
    let baseFilter = '';
    let inner = '';
    if (kind === 'drone') {
      // Shahed-136 / Geran-2: wide clipped delta wing, nose fuselage, wingtip vertical winglets, rear pusher propeller
      inner =
        '<path d="M16 2.5L17.6 6.2L28.2 21.8V24.4L25.6 24.4L21.4 22.8L17.9 25.4V27H14.1V25.4L10.6 22.8L6.4 24.4H3.8V21.8L14.4 6.2Z" fill="#111827" stroke="#f8fafc" stroke-width="1.3" stroke-linejoin="round"/>' +
        '<path d="M3.8 18.2V24.6M28.2 18.2V24.6" stroke="#f8fafc" stroke-width="2" stroke-linecap="round"/>' +
        '<path d="M16 4.6L17.6 10L17.4 25.2H14.6L14.4 10Z" fill="#1f2937" stroke="#94a3b8" stroke-width="0.75"/>' +
        '<path d="M15.2 11L7.4 22.4M16.8 11L24.6 22.4" stroke="#64748b" stroke-width="0.7" opacity="0.9"/>' +
        '<path d="M10.5 28.4H21.5" stroke="#e2e8f0" stroke-width="1.8" stroke-linecap="round"/>' +
        '<circle cx="16" cy="28.4" r="1.4" fill="#f8fafc"/>';
    } else if (kind === 'jet_drone') {
      // Shahed-238 / Geran-4: dark cropped delta, dorsal turbojet air intake, cropped winglets, layered jet plume
      baseFilter = 'filter:drop-shadow(0 0 4px rgba(249,115,22,0.85));';
      inner =
        '<path d="M13.6 24.6L16 31.2L18.4 24.6Z" fill="#f97316"/>' +
        '<path d="M14.7 24.8L16 29.2L17.3 24.8Z" fill="#fef08a"/>' +
        '<path d="M16 2L17.7 5.8L28.5 21V24L25.4 24.2L20.8 22.2L18.3 24.8H13.7L11.2 22.2L6.6 24.2L3.5 24V21L14.3 5.8Z" fill="#090d16" stroke="#fb923c" stroke-width="1.3" stroke-linejoin="round"/>' +
        '<path d="M3.5 17.5V24.2M28.5 17.5V24.2" stroke="#fb923c" stroke-width="1.8" stroke-linecap="round"/>' +
        '<path d="M14.3 13.5C14.3 11.4 17.7 11.4 17.7 13.5L18 23.6H14Z" fill="#1f2937" stroke="#fb923c" stroke-width="0.9"/>' +
        '<ellipse cx="16" cy="13.4" rx="1.4" ry="1" fill="#020617" stroke="#fdba74" stroke-width="0.7"/>' +
        '<path d="M14.4 11L7.2 22.2M17.6 11L24.8 22.2" stroke="#c2410c" stroke-width="0.7" opacity="0.85"/>';
    } else if (kind === 'ballistic') {
      // Iskander-M / KN-23: thick cylindrical missile, sharp ogive nosecone, stage bands, flared trapezoidal tail fins, bright booster plume
      baseFilter = 'filter:drop-shadow(0 0 5px rgba(239,68,68,0.9));';
      inner =
        '<path d="M13 24.8L16 31.6L19 24.8Z" fill="#ef4444"/>' +
        '<path d="M13.9 24.8L16 30.2L18.1 24.8Z" fill="#f97316"/>' +
        '<path d="M14.8 24.8L16 28.4L17.2 24.8Z" fill="#fef9c3"/>' +
        '<path d="M12.6 18.8L8.2 22.2V24.6L12.8 23.6ZM19.4 18.8L23.8 22.2V24.6L19.2 23.6Z" fill="#7f1d1d" stroke="#fecaca" stroke-width="1.15" stroke-linejoin="round"/>' +
        '<path d="M16 1.6C17.5 4.2 19.3 7.6 19.3 10.6V23.6L18.4 25H13.6L12.7 23.6V10.6C12.7 7.6 14.5 4.2 16 1.6Z" fill="#991b1b" stroke="#fecaca" stroke-width="1.25" stroke-linejoin="round"/>' +
        '<path d="M14.6 6.2H15.5L15.4 23.4H14.1Z" fill="#dc2626" opacity="0.75"/>' +
        '<path d="M12.8 10.6H19.2M12.8 18.8H19.2" stroke="#fecaca" stroke-width="0.85" opacity="0.85"/>' +
        '<path d="M16 19.4V24.8" stroke="#fecaca" stroke-width="1.2" stroke-linecap="round"/>';
    } else if (kind === 'recon') {
      // Orlan-10 / ZALA / Supercam: ultra-wide slender straight wings, slim cigar fuselage, front tractor prop, sensor turret, wide tailplane
      inner =
        '<path d="M12.8 3.2H19.2" stroke="#bae6fd" stroke-width="1.4" stroke-linecap="round"/>' +
        '<path d="M14.4 10.8L1.8 11.4V13.7L14.4 14.6ZM17.6 10.8L30.2 11.4V13.7L17.6 14.6Z" fill="#0c4a6e" stroke="#38bdf8" stroke-width="1.15" stroke-linejoin="round"/>' +
        '<path d="M14.7 23.8L9.6 24.4V26.2L14.7 26.4ZM17.3 23.8L22.4 24.4V26.2L17.3 26.4Z" fill="#0c4a6e" stroke="#38bdf8" stroke-width="1.1" stroke-linejoin="round"/>' +
        '<path d="M16 3.5C17.3 5 17.8 8 17.8 11.5L17.2 26.5L16 28.4L14.8 26.5L14.2 11.5C14.2 8 14.7 5 16 3.5Z" fill="#0f172a" stroke="#7dd3fc" stroke-width="1.2" stroke-linejoin="round"/>' +
        '<circle cx="16" cy="8.2" r="1.1" fill="#38bdf8"/>' +
        '<path d="M16 24V28.3" stroke="#bae6fd" stroke-width="1.1"/>';
    } else if (kind === 'kab') {
      // KAB / UMPK 250-1500: chunky blunt-nosed steel bomb + compact pop-out glide wings + rear UMPK fins
      inner =
        '<path d="M12.2 13.6L5.8 15.6L6.2 18L12.6 16.8ZM19.8 13.6L26.2 15.6L25.8 18L19.4 16.8Z" fill="#475569" stroke="#e2e8f0" stroke-width="1.2" stroke-linejoin="round"/>' +
        '<path d="M14 23.6L10.4 25.6L10.9 27.2L14.3 26ZM18 23.6L21.6 25.6L21.1 27.2L17.7 26Z" fill="#334155" stroke="#cbd5e1" stroke-width="1.1" stroke-linejoin="round"/>' +
        '<path d="M16 4C18.8 4.4 20.4 7.8 20.4 12.6C20.4 18.2 19 22.8 17.4 26.8H14.6C13 22.8 11.6 18.2 11.6 12.6C11.6 7.8 13.2 4.4 16 4Z" fill="#1e293b" stroke="#f8fafc" stroke-width="1.3" stroke-linejoin="round"/>' +
        '<rect x="14.9" y="2.6" width="2.2" height="1.8" rx="0.6" fill="#cbd5e1"/>' +
        '<path d="M11.8 10.6H20.2" stroke="#94a3b8" stroke-width="0.9"/>' +
        '<rect x="14.8" y="12.8" width="2.4" height="11.6" rx="0.6" fill="#334155" stroke="#c084fc" stroke-width="0.85"/>';
    } else if (kind === 'jet_kab') {
      // Jet-assisted KAB (UMPK-PD / UMPB-5 / Grom-E1): compact glide bomb + booster nozzle & glowing magenta/orange plume
      inner =
        '<path d="M14.4 25.6L16 31.4L17.6 25.6Z" fill="#f97316"/>' +
        '<path d="M15.1 25.6L16 29.4L16.9 25.6Z" fill="#fef08a"/>' +
        '<path d="M12.2 12.8L4.8 15.8L5.4 18.2L12.6 16.4ZM19.8 12.8L27.2 15.8L26.6 18.2L19.4 16.4Z" fill="#581c87" stroke="#f0abfc" stroke-width="1.2" stroke-linejoin="round"/>' +
        '<path d="M14 22.4L9.8 25L10.4 26.8L14.3 25.2ZM18 22.4L22.2 25L21.6 26.8L17.7 25.2Z" fill="#3b0764" stroke="#e879f9" stroke-width="1.1" stroke-linejoin="round"/>' +
        '<path d="M16 3.4C18.6 3.8 20.1 7.2 20.1 12C20.1 17.6 18.8 22 17.3 25.6H14.7C13.2 22 11.9 17.6 11.9 12C11.9 7.2 13.4 3.8 16 3.4Z" fill="#1e1b4b" stroke="#f5d0fe" stroke-width="1.3" stroke-linejoin="round"/>' +
        '<rect x="14.9" y="2.2" width="2.2" height="1.6" rx="0.6" fill="#f5d0fe"/>' +
        '<rect x="14.7" y="11.8" width="2.6" height="11.2" rx="0.7" fill="#581c87" stroke="#e879f9" stroke-width="0.9"/>';
    } else if (kind === 'banderol') {
      // S8000 Banderol: sleek mini-cruise munition, swept folding wings, dorsal turbojet inlet pod, amber jet plume
      inner =
        '<path d="M14.6 26.2L16 30.8L17.4 26.2Z" fill="#f59e0b"/>' +
        '<path d="M15.2 26.2L16 29L16.8 26.2Z" fill="#fef08a"/>' +
        '<path d="M13.6 13.2L2.8 18.6L3.6 20.6L13.8 16.8ZM18.4 13.2L29.2 18.6L28.4 20.6L18.2 16.8Z" fill="#b45309" stroke="#fcd34d" stroke-width="1.1" stroke-linejoin="round"/>' +
        '<path d="M14.4 22.8L10.2 25.4L10.8 26.8L14.6 25.2ZM17.6 22.8L21.8 25.4L21.2 26.8L17.4 25.2Z" fill="#78350f" stroke="#f59e0b" stroke-width="1" stroke-linejoin="round"/>' +
        '<path d="M16 2.8C17.6 4.8 18.4 7.6 18.4 10.6V24.4L17.5 26.4H14.5L13.6 24.4V10.6C13.6 7.6 14.4 4.8 16 2.8Z" fill="#111827" stroke="#fbbf24" stroke-width="1.2" stroke-linejoin="round"/>' +
        '<rect x="14.9" y="18.2" width="2.2" height="5" rx="1" fill="#0f172a" stroke="#fde68a" stroke-width="0.8"/>';
    } else {
      // Cruise missile: sleek slender cylindrical airframe, rear tail stabilizers, subtle cyan exhaust glow
      inner =
        '<path d="M14.9 27.6L16 30.8L17.1 27.6Z" fill="#38bdf8"/>' +
        '<path d="M14 22.8L9.8 26.4L10.4 28L14.6 25.8ZM18 22.8L22.2 26.4L21.6 28L17.4 25.8Z" fill="#1e293b" stroke="#e2e8f0" stroke-width="1.15" stroke-linejoin="round"/>' +
        '<path d="M16 1.8C17.5 3.6 18.2 6.2 18.2 9.2V25.4L17.2 27.6H14.8L13.8 25.4V9.2C13.8 6.2 14.5 3.6 16 1.8Z" fill="#0f172a" stroke="#f8fafc" stroke-width="1.25" stroke-linejoin="round"/>' +
        '<path d="M14 8.2H18M14 21.8H18" stroke="#94a3b8" stroke-width="0.75"/>' +
        '<path d="M16 22.8V27.6" stroke="#f8fafc" stroke-width="1.1" stroke-linecap="round"/>';
    }
    const style = (extraStyle + baseFilter).trim();
    const styleAttr = style ? ` style="${style}"` : '';
    return `<svg width="${s}" height="${s}" viewBox="0 0 32 32" fill="none"${styleAttr}${aria}>${inner}</svg>`;
  }
  window.getThreatIconSvg = getThreatIconSvg;

  const THREAT_SPECS = {
    drone: {
      photo: '/karta-trevog/media/threats/drone.jpg',
      title: { uk: 'Шахед (Shahed-136 / Герань-2)', ru: 'Шахед (Shahed-136 / Герань-2)', en: 'Shahed-136 / Geran-2' },
      sub: { uk: 'Ударний БПЛА з поршневим двигуном', ru: 'Ударный БПЛА с поршневым двигателем', en: 'Piston-engine loitering munition' },
      svg: getThreatIconSvg('drone', 100),
      rows: [
        [{ uk: 'Приблизна вартість', ru: 'Примерная стоимость', en: 'Approx. cost' }, '~$20 000–50 000'],
        [{ uk: 'Злітна вага', ru: 'Взлётный вес', en: 'Takeoff weight' }, '~200 кг'],
        [{ uk: 'Бойова частина', ru: 'Боевая часть', en: 'Warhead' }, '40–90 кг'],
        [{ uk: 'Розмах / довжина', ru: 'Размах / длина', en: 'Wingspan / Length' }, '2.5 м / 3.5 м'],
        [{ uk: 'Швидкість', ru: 'Скорость', en: 'Speed' }, '180–185 км/год'],
        [{ uk: 'Дальність / стеля', ru: 'Дальность / потолок', en: 'Range / Ceiling' }, 'до 2 000 км / 4 км'],
        [{ uk: 'Двигун', ru: 'Двигатель', en: 'Engine' }, 'MD-550 (поршневий, 50 к.с.)']
      ],
      note: {
        uk: 'Характерний гучний звук поршневого двигуна («мопед»). Летить на низькій висоті та маневрує.',
        ru: 'Характерный громкий звук поршневого двигателя («мопед»). Летит на малой высоте и маневрирует.',
        en: 'Distinctive loud piston-engine sound. Flies at low altitude and maneuvers along waypoints.'
      }
    },
    jet_drone: {
      photo: '/karta-trevog/media/threats/jet_drone.jpg',
      title: { uk: 'Реактивний Шахед (Shahed-238 / Герань-4, Герань-5)', ru: 'Реактивный Шахед (Shahed-238 / Герань-4, Герань-5)', en: 'Jet Shahed-238 / Geran-4, Geran-5' },
      sub: { uk: 'Реактивний ударний БПЛА', ru: 'Реактивный ударный БПЛА', en: 'Turbojet loitering munition' },
      svg: getThreatIconSvg('jet_drone', 100),
      rows: [
        [{ uk: 'Приблизна вартість', ru: 'Примерная стоимость', en: 'Approx. cost' }, '~$150 000–300 000'],
        [{ uk: 'Злітна вага', ru: 'Взлётный вес', en: 'Takeoff weight' }, '~250–300 кг'],
        [{ uk: 'Бойова частина', ru: 'Боевая часть', en: 'Warhead' }, '40–50 кг'],
        [{ uk: 'Розмах / довжина', ru: 'Размах / длина', en: 'Wingspan / Length' }, '3.0 м / 3.5 м'],
        [{ uk: 'Швидкість', ru: 'Скорость', en: 'Speed' }, '450–600 км/год'],
        [{ uk: 'Дальність / стеля', ru: 'Дальность / потолок', en: 'Range / Ceiling' }, '1 000–1 500 км / 9 км'],
        [{ uk: 'Двигун', ru: 'Двигатель', en: 'Engine' }, 'Турбореактивний (Tolou-10)']
      ],
      note: {
        uk: 'Втричі швидший за звичайний Шахед — значно менше часу на реагування.',
        ru: 'Втрое быстрее обычного Шахеда — значительно меньше времени на реагирование.',
        en: 'Three times faster than piston Shahed, leaving much less reaction time.'
      }
    },
    banderol: {
      photo: '/karta-trevog/media/threats/banderol.jpg',
      title: { uk: '«Бандероль» (S8000)', ru: '«Бандероль» (S8000)', en: 'Banderol (S8000)' },
      sub: { uk: 'Реактивна міні-ракета / баражуючий боєприпас', ru: 'Реактивная мини-ракета / барражирующий боеприпас', en: 'Jet-powered mini cruise munition' },
      svg: getThreatIconSvg('banderol', 100),
      rows: [
        [{ uk: 'Приблизна вартість', ru: 'Примерная стоимость', en: 'Approx. cost' }, '~$100 000–200 000'],
        [{ uk: 'Злітна вага', ru: 'Взлётный вес', en: 'Takeoff weight' }, '~300 кг'],
        [{ uk: 'Бойова частина', ru: 'Боевая часть', en: 'Warhead' }, '115–150 кг (ОФБЧ-150)'],
        [{ uk: 'Розмах / довжина', ru: 'Размах / длина', en: 'Wingspan / Length' }, '2.2 м / 5.0 м'],
        [{ uk: 'Швидкість', ru: 'Скорость', en: 'Speed' }, '500–650 км/год'],
        [{ uk: 'Дальність', ru: 'Дальность', en: 'Range' }, 'до 500 км'],
        [{ uk: 'Двигун', ru: 'Двигатель', en: 'Engine' }, 'Турбореактивний SW800Pro']
      ],
      note: {
        uk: 'Малопомітний швидкісний реактивний боєприпас зі значною осколково-фугасною БЧ.',
        ru: 'Малозаметный скоростной реактивный боеприпас с мощной осколочно-фугасной БЧ.',
        en: 'Low-observable high-speed jet munition carrying a heavy HE-frag warhead.'
      }
    },
    missile: {
      photo: '/karta-trevog/media/threats/missile.jpg',
      title: { uk: 'Крилата ракета (Х-101 / Калібр / Х-59)', ru: 'Крылатая ракета (Х-101 / Калибр / Х-59)', en: 'Cruise Missile (Kh-101 / Kalibr)' },
      sub: { uk: 'Дозвукова керована ракета', ru: 'Дозвуковая крылатая ракета', en: 'Subsonic guided cruise missile' },
      svg: getThreatIconSvg('missile', 100),
      rows: [
        [{ uk: 'Приблизна вартість', ru: 'Примерная стоимость', en: 'Approx. cost' }, '$1.5M–$13M'],
        [{ uk: 'Стартова вага', ru: 'Стартовый вес', en: 'Launch weight' }, '1 770–2 400 кг'],
        [{ uk: 'Бойова частина', ru: 'Боевая часть', en: 'Warhead' }, '400–450 кг'],
        [{ uk: 'Розмах / довжина', ru: 'Размах / длина', en: 'Wingspan / Length' }, '3.0 м / 6.2–7.4 м'],
        [{ uk: 'Швидкість', ru: 'Скорость', en: 'Speed' }, '700–900 км/год'],
        [{ uk: 'Дальність', ru: 'Дальность', en: 'Range' }, '1 500–5 500 км'],
        [{ uk: 'Носій', ru: 'Носитель', en: 'Carrier' }, 'Ту-95МС / флот РФ']
      ],
      note: {
        uk: 'Може різко змінювати курс та висоту польоту. При загрозі негайно пройдіть в укриття.',
        ru: 'Может резко менять курс и высоту полёта. При угрозе немедленно пройдите в укрытие.',
        en: 'Can change course and altitude sharply. Seek shelter immediately.'
      }
    },
    ballistic: {
      photo: '/karta-trevog/media/threats/ballistic.jpg',
      title: { uk: 'Балістична ракета (Іскандер-М / Кинджал)', ru: 'Баллистическая ракета (Искандер-М / Кинжал)', en: 'Ballistic Missile (Iskander-M / Kinzhal)' },
      sub: { uk: 'Надзвукова / гіперзвукова загроза', ru: 'Сверхзвуковая / гиперзвуковая угроза', en: 'High-speed ballistic threat' },
      svg: getThreatIconSvg('ballistic', 100),
      rows: [
        [{ uk: 'Приблизна вартість', ru: 'Примерная стоимость', en: 'Approx. cost' }, '$3M–$10M'],
        [{ uk: 'Стартова вага', ru: 'Стартовый вес', en: 'Launch weight' }, '3 800–4 300 кг'],
        [{ uk: 'Бойова частина', ru: 'Боевая часть', en: 'Warhead' }, '480–700 кг'],
        [{ uk: 'Діаметр / довжина', ru: 'Диаметр / длина', en: 'Diameter / Length' }, '0.92 м / 7.3 м'],
        [{ uk: 'Швидкість', ru: 'Скорость', en: 'Speed' }, '2 100–2 600 м/с (6–10 М)'],
        [{ uk: 'Час підльоту', ru: 'Время подлёта', en: 'Flight time' }, '1–4 хв'],
        [{ uk: 'Дальність', ru: 'Дальность', en: 'Range' }, '500–2 000 км']
      ],
      note: {
        uk: 'Критично малий час підльоту! Негайно перейдіть до укриття або за дві стіни.',
        ru: 'Критически малое время подлёта! Немедленно перейдите в укрытие или за две стены.',
        en: 'Critically short flight time! Move to shelter immediately.'
      }
    },
    kab: {
      photo: '/karta-trevog/media/threats/kab.jpg',
      title: { uk: 'КАБ (УМПК 250 / 500 / 1500)', ru: 'КАБ (УМПК 250 / 500 / 1500)', en: 'Guided Aerial Bomb (KAB)' },
      sub: { uk: 'Керована авіаційна бомба з крилами', ru: 'Корректируемая авиационная бомба', en: 'Gliding guided bomb' },
      svg: getThreatIconSvg('kab', 100),
      rows: [
        [{ uk: 'Приблизна вартість', ru: 'Примерная стоимость', en: 'Approx. cost' }, '~$20 000–35 000'],
        [{ uk: 'Загальна вага', ru: 'Общий вес', en: 'Total weight' }, '500–1 550 кг'],
        [{ uk: 'Бойова частина', ru: 'Боевая часть', en: 'Warhead' }, '250–1 500 кг'],
        [{ uk: 'Розмах крил', ru: 'Размах крыльев', en: 'Wingspan' }, '~2.0 м (УМПК)'],
        [{ uk: 'Швидкість', ru: 'Скорость', en: 'Speed' }, '600–800 км/год'],
        [{ uk: 'Дальність', ru: 'Дальность', en: 'Range' }, '40–80 км'],
        [{ uk: 'Носій', ru: 'Носитель', en: 'Carrier' }, 'Су-34 / Су-35']
      ],
      note: {
        uk: 'Велика маса вибухівки. Загроза передусім для прифронтових та прикордонних громад.',
        ru: 'Большая масса взрывчатки. Угроза прежде всего для прифронтовых и приграничных громад.',
        en: 'Heavy explosive payload targeting frontline and border communities.'
      }
    },
    jet_kab: {
      photo: '/karta-trevog/media/threats/kab.jpg',
      title: { uk: 'Реактивний КАБ (УМПК-ПД / УМПБ-5 / Грім-Е1)', ru: 'Реактивный КАБ (УМПК-ПД / УМПБ-5 / Гром-Э1)', en: 'Jet-Assisted Guided Bomb (Jet KAB)' },
      sub: { uk: 'Плануюча авіабомба з реактивним прискорювачем', ru: 'Планирующая авиабомба с реактивным ускорителем', en: 'Rocket/jet-boosted gliding bomb' },
      svg: getThreatIconSvg('jet_kab', 100),
      rows: [
        [{ uk: 'Загальна вага', ru: 'Общий вес', en: 'Total weight' }, '500–600 кг'],
        [{ uk: 'Бойова частина', ru: 'Боевая часть', en: 'Warhead' }, '250–315 кг'],
        [{ uk: 'Швидкість', ru: 'Скорость', en: 'Speed' }, '800–1 050 км/год'],
        [{ uk: 'Дальність', ru: 'Дальность', en: 'Range' }, 'до 300 км'],
        [{ uk: 'Носій', ru: 'Носитель', en: 'Carrier' }, 'Су-34 / Су-35']
      ],
      note: {
        uk: 'Має значно більшу дальність, ніж звичайний КАБ — може досягати тилових міст далеко від лінії фронту.',
        ru: 'Имеет значительно большую дальность, чем обычный КАБ — может достигать тыловых городов далеко от линии фронта.',
        en: 'Much longer reach than a standard glide bomb; can threaten deeper rear cities.'
      }
    },
    recon: {
      photo: '/karta-trevog/media/threats/recon.jpg',
      title: { uk: 'Розвідувальний БПЛА (Орлан-10 / ZALA / Supercam)', ru: 'Разведывательный БПЛА (Орлан-10 / ZALA / Supercam)', en: 'Recon UAV (Orlan-10 / ZALA / Supercam)' },
      sub: { uk: 'Коригування вогню та оптична розвідка', ru: 'Корректировка огня и разведка', en: 'Optical recon & targeting UAV' },
      svg: getThreatIconSvg('recon', 100),
      rows: [
        [{ uk: 'Приблизна вартість', ru: 'Примерная стоимость', en: 'Approx. cost' }, '~$80 000–120 000'],
        [{ uk: 'Злітна вага', ru: 'Взлётный вес', en: 'Takeoff weight' }, '12–18 кг'],
        [{ uk: 'Розмах / довжина', ru: 'Размах / длина', en: 'Wingspan / Length' }, '3.1–3.5 м / 1.8 м'],
        [{ uk: 'Швидкість', ru: 'Скорость', en: 'Speed' }, '90–130 км/год'],
        [{ uk: 'Висота', ru: 'Высота', en: 'Altitude' }, '1 000–5 000 м'],
        [{ uk: 'Тривалість', ru: 'Время в воздухе', en: 'Endurance' }, '4–16 год'],
        [{ uk: 'Завдання', ru: 'Задача', en: 'Role' }, 'Розвідка / наведення']
      ],
      note: {
        uk: 'Часто передує ракетному або дроновому удару — працює ППО та перехоплювачі.',
        ru: 'Часто предшествует ракетному или дроновому удару — работает ПВО и перехватчики.',
        en: 'Often precedes missile or drone strikes; air defense intercepts at altitude.'
      }
    }
  };

  function openThreatSpecsModal(kind) {
    const modalEl = document.getElementById('threatSpecsModal');
    const spec = THREAT_SPECS[kind];
    if (!modalEl || !spec) return;
    const l = lang === 'ru' ? 'ru' : (lang === 'en' ? 'en' : 'uk');
    const rowsHtml = spec.rows.map(([kObj, v]) =>
      `<div class="threat-specs-row"><span class="threat-specs-k">${escapeHtml(kObj[l])}</span><span class="threat-specs-v">${escapeHtml(v)}</span></div>`
    ).join('');
    let distHtml = '';
    const origin = getDistanceOrigin();
    if (origin && Array.isArray(latestThreats) && latestThreats.length) {
      let nearest = null;
      let nearestKm = Infinity;
      latestThreats.forEach((t) => {
        if (!t || t.kind !== kind || !Array.isArray(t.to) || t.to.length < 2) return;
        const km = haversineKm(origin.coords[0], origin.coords[1], Number(t.to[0]), Number(t.to[1]));
        if (km < nearestKm) { nearestKm = km; nearest = t; }
      });
      if (nearest && Number.isFinite(nearestKm)) {
        const rInfo = getReachabilityInfo(nearestKm, kind);
        const noteLbl = l === 'en' ? 'approx. straight-line distance' : (l === 'ru' ? 'ориентировочно по прямой' : 'орієнтовно по прямій');
        const toLbl = l === 'en' ? 'to' : (l === 'ru' ? 'до' : 'до');
        const nearestLbl = l === 'en' ? 'Nearest active' : (l === 'ru' ? 'Ближайшая цель' : 'Найближча ціль');
        const etaText = rInfo.inRange ? rInfo.text : `<span style="color:#fca5a5;">${rInfo.text}</span>`;
        distHtml = `<div class="threat-specs-dist">📏 ${nearestLbl} (${escapeHtml(nearest.label || '')}) ${toLbl} ${escapeHtml(origin.label)}: <strong>~${Math.round(nearestKm)} км</strong> (${etaText})<br><span style="opacity:.75;font-size:11px;">${noteLbl}</span></div>`;
      }
    }
    modalEl.innerHTML = `
      <div class="threat-specs-card">
        <div class="threat-specs-head">
          <div>
            <div class="threat-specs-title">${escapeHtml(spec.title[l])}</div>
            <div class="threat-specs-sub">${escapeHtml(spec.sub[l])}</div>
          </div>
          <button type="button" class="threat-specs-close" aria-label="Close">✕</button>
        </div>
        <div class="threat-specs-art">
          ${spec.photo ? `<img class="threat-specs-photo" src="${spec.photo}" alt="${escapeHtml(spec.title[l])}" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';">` : ''}
          <div class="threat-specs-fallback" style="display:${spec.photo ? 'none' : 'flex'}">${spec.svg}</div>
        </div>
        <div class="threat-specs-body">
          ${rowsHtml}
          ${distHtml}
          <div class="threat-specs-note">${escapeHtml(spec.note[l])}</div>
        </div>
      </div>
    `;
    modalEl.hidden = false;
    const close = () => { modalEl.hidden = true; };
    const closeBtn = modalEl.querySelector('.threat-specs-close');
    if (closeBtn) closeBtn.addEventListener('click', close);
    modalEl.onclick = (e) => { if (e.target === modalEl) close(); };
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const modalEl = document.getElementById('threatSpecsModal');
      if (modalEl && !modalEl.hidden) modalEl.hidden = true;
      if (rulerActive) setRulerActive(false);
    }
  });

  function ptInRing(lng, lat, ring) {
    let inside = false;
    for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
      const xi = ring[i][0], yi = ring[i][1];
      const xj = ring[j][0], yj = ring[j][1];
      const intersect = ((yi > lat) !== (yj > lat)) && (lng < (xj - xi) * (lat - yi) / ((yj - yi) || 1e-12) + xi);
      if (intersect) inside = !inside;
    }
    return inside;
  }

  function isPointInOccupiedTerritory(lat, lng) {
    if (!liveFrontlineData || !Array.isArray(liveFrontlineData.features)) return false;
    for (const f of liveFrontlineData.features) {
      if (f?.properties?.zone !== 'occupied' || !f.geometry) continue;
      if (f.geometry.type === 'Polygon' && f.geometry.coordinates?.[0]) {
        if (ptInRing(lng, lat, f.geometry.coordinates[0])) return true;
      } else if (f.geometry.type === 'MultiPolygon' && Array.isArray(f.geometry.coordinates)) {
        for (const poly of f.geometry.coordinates) {
          if (poly?.[0] && ptInRing(lng, lat, poly[0])) return true;
        }
      }
    }
    return false;
  }

  function isPointInUkraine(lat, lng) {
    if (!geoData || !Array.isArray(geoData.features)) return false;
    for (const f of geoData.features) {
      const g = f && f.geometry;
      if (!g) continue;
      if (g.type === 'Polygon' && g.coordinates?.[0]) {
        if (ptInRing(lng, lat, g.coordinates[0])) return true;
      } else if (g.type === 'MultiPolygon' && Array.isArray(g.coordinates)) {
        for (const poly of g.coordinates) {
          if (poly?.[0] && ptInRing(lng, lat, poly[0])) return true;
        }
      }
    }
    return false;
  }

  function isPointInRussia(lat, lng) {
    if (!Number.isFinite(lat) || !Number.isFinite(lng)) return false;
    if (isPointInUkraine(lat, lng)) return false;
    // Eastern / Northeastern / Southeastern Russian launch sectors (excludes Belarus, EU, western Black Sea)
    return (
      (lat >= 51.2 && lng >= 32.0) ||
      (lat >= 49.5 && lng >= 35.4) ||
      (lat >= 46.8 && lng >= 36.4) ||
      (lat >= 43.2 && lng >= 36.6) ||
      lng >= 39.8
    );
  }

  function getLauncherIconSvg(kind, deg) {
    const isMissileGroup = kind === 'missile' || kind === 'ballistic' || kind === 'banderol';
    const isKab = kind === 'kab' || kind === 'jet_kab';
    const flip = deg < 0 ? 'scaleX(-1)' : '';
    if (isMissileGroup) {
      // Tactical mobile TEL missile launcher silhouette with raised launch tube & muzzle flare
      const accent = kind === 'ballistic' ? '#ef4444' : (kind === 'banderol' ? '#f59e0b' : '#f97316');
      return `<svg viewBox="0 0 36 36" width="30" height="30" style="transform:${flip};filter:drop-shadow(0 0 6px ${accent}99);" aria-hidden="true">
        <rect x="4" y="23" width="26" height="6" rx="2" fill="#1e293b" stroke="#94a3b8" stroke-width="1.3"/>
        <circle cx="9" cy="29.5" r="2.6" fill="#0f172a" stroke="#cbd5e1" stroke-width="1.2"/>
        <circle cx="17" cy="29.5" r="2.6" fill="#0f172a" stroke="#cbd5e1" stroke-width="1.2"/>
        <circle cx="25" cy="29.5" r="2.6" fill="#0f172a" stroke="#cbd5e1" stroke-width="1.2"/>
        <path d="M23 23 L29 23 L30 18.5 L25 18.5 Z" fill="#334155" stroke="#cbd5e1" stroke-width="1.1"/>
        <rect x="26" y="19.8" width="2.8" height="2" rx="0.4" fill="#38bdf8" fill-opacity="0.85"/>
        <g transform="rotate(-38 11 23)">
          <rect x="8" y="6" width="6.5" height="17" rx="1.5" fill="#0f172a" stroke="#f8fafc" stroke-width="1.3"/>
          <rect x="9.3" y="9" width="3.9" height="10" rx="0.8" fill="${accent}"/>
          <polygon points="8,6 11.25,2 14.5,6" fill="#f8fafc"/>
        </g>
        <circle cx="21.5" cy="9" r="3" fill="${accent}" fill-opacity="0.9"/>
        <circle cx="21.5" cy="9" r="1.4" fill="#fff"/>
      </svg>`;
    }
    if (isKab) {
      // Tactical bomber (Su-34) silhouette oriented toward the KAB target
      const kabAccent = kind === 'jet_kab' ? '#e879f9' : '#a855f7';
      const rot = Number.isFinite(deg) ? Math.round(deg) : 180;
      return `<svg viewBox="0 0 36 36" width="30" height="30" style="transform:rotate(${rot}deg);filter:drop-shadow(0 0 6px ${kabAccent}99);" aria-hidden="true">
        <path d="M18 3 L20 7.5 L20.4 10.5 L23.2 12.2 L22.8 13.6 L20.4 13 L20.6 15.2 L32.5 22.8 L31.6 25 L21.2 21.8 L21.6 25.5 L26.2 28.4 L25.6 30.2 L20.8 29 L20.6 31.2 L19 31.2 L18.6 29.8 L17.4 29.8 L17 31.2 L15.4 31.2 L15.2 29 L10.4 30.2 L9.8 28.4 L14.4 25.5 L14.8 21.8 L4.4 25 L3.5 22.8 L15.4 15.2 L15.6 13 L13.2 13.6 L12.8 12.2 L15.6 10.5 L16 7.5 Z" fill="${kabAccent}" stroke="#f8fafc" stroke-width="1" stroke-linejoin="round"/>
        <ellipse cx="18" cy="10.2" rx="1.15" ry="2.7" fill="#0f172a" stroke="#e0f2fe" stroke-width="0.6"/>
        <circle cx="16.2" cy="31.5" r="1.1" fill="#fde68a" fill-opacity="0.9"/>
        <circle cx="19.8" cy="31.5" r="1.1" fill="#fde68a" fill-opacity="0.9"/>
      </svg>`;
    }
    // UAV / Shahed catapult launch ramp silhouette
    const uavAccent = kind === 'jet_drone' ? '#f97316' : '#facc15';
    return `<svg viewBox="0 0 36 36" width="28" height="28" style="transform:${flip};filter:drop-shadow(0 0 6px ${uavAccent}88);" aria-hidden="true">
      <line x1="6" y1="28" x2="30" y2="28" stroke="#94a3b8" stroke-width="2" stroke-linecap="round"/>
      <line x1="10" y1="28" x2="10" y2="21" stroke="#cbd5e1" stroke-width="2" stroke-linecap="round"/>
      <line x1="8" y1="24" x2="29" y2="11" stroke="#f8fafc" stroke-width="2.6" stroke-linecap="round"/>
      <line x1="22" y1="28" x2="22" y2="16" stroke="#cbd5e1" stroke-width="1.8" stroke-linecap="round"/>
      <polygon points="27,9 33,8 29,14" fill="${uavAccent}" stroke="#fff" stroke-width="0.9"/>
      <circle cx="29" cy="11" r="2.2" fill="#ef4444" fill-opacity="0.9"/>
    </svg>`;
  }

  function isThreatInActiveAlertZone(thr) {
    if (!thr || !latestAlerts || !latestAlerts.regions) return true;
    if (thr.kind === 'explosion' || thr.kind === 'ppo') return true;
    if (Array.isArray(thr.to) && thr.to.length >= 2 && isPointInOccupiedTerritory(thr.to[0], thr.to[1])) return true;
    const regInfo = thr.oblast ? latestAlerts.regions[thr.oblast] : null;
    if (!regInfo) return true;
    if (regInfo.status === 'green') return false;
    if (regInfo.status === 'yellow' && Array.isArray(regInfo.activeDistricts) && regInfo.activeDistricts.length > 0 && thr.raion) {
      const rLower = String(thr.raion).toLowerCase();
      return regInfo.activeDistricts.some((d) => String(d).toLowerCase().includes(rLower));
    }
    return true;
  }

  function spawnThreatVanishExplosion(coords) {
    if (!map || typeof L === 'undefined' || !Array.isArray(coords) || coords.length < 2) return;
    if (!threatEffectsLayer) threatEffectsLayer = L.layerGroup().addTo(map);
    const burst = L.marker(coords, {
      zIndexOffset: 980,
      interactive: false,
      icon: L.divIcon({
        className: 'threat-icon-box',
        html: '<div class="threat-vanish-burst"><span class="threat-vanish-smoke"></span><span class="threat-vanish-wave"></span><span class="threat-vanish-core"></span></div>',
        iconSize: [48, 48],
        iconAnchor: [24, 24]
      })
    }).addTo(threatEffectsLayer);
    setTimeout(() => {
      if (threatEffectsLayer) threatEffectsLayer.removeLayer(burst);
    }, 6250);
  }

  function getThreatHudMeta() {
    const isRu = lang === 'ru';
    const isEn = lang === 'en';
    return [
      {
        key: 'drone',
        title: isEn ? 'Shahed / UAV' : (isRu ? 'БПЛА / Шахеды' : 'БПЛА / Шахеди'),
        svg: getThreatIconSvg('drone', 18)
      },
      {
        key: 'jet_drone',
        title: isEn ? 'Jet Shahed' : (isRu ? 'Реактивный Шахед' : 'Реактивний Шахед'),
        svg: getThreatIconSvg('jet_drone', 18)
      },
      {
        key: 'missile',
        title: isEn ? 'Missiles' : (isRu ? 'Ракеты' : 'Ракети'),
        svg: getThreatIconSvg('missile', 18)
      },
      {
        key: 'banderol',
        title: 'Бандероль',
        svg: getThreatIconSvg('banderol', 18)
      },
      {
        key: 'ballistic',
        title: isEn ? 'Ballistic' : (isRu ? 'Баллистика' : 'Балістика'),
        svg: getThreatIconSvg('ballistic', 18)
      },
      {
        key: 'kab',
        title: isEn ? 'KAB' : (isRu ? 'КАБ' : 'КАБ'),
        svg: getThreatIconSvg('kab', 18)
      },
      {
        key: 'jet_kab',
        title: isEn ? 'Jet KAB' : 'Реакт. КАБ',
        svg: getThreatIconSvg('jet_kab', 18)
      },
      {
        key: 'recon',
        title: isEn ? 'Recon UAV' : (isRu ? 'Разведчики' : 'Розвідники'),
        svg: getThreatIconSvg('recon', 18)
      }
    ];
  }

  function bindHudSpecClicks(hudEl) {
    if (!hudEl) return;
    hudEl.querySelectorAll('[data-threat-kind]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        openThreatSpecsModal(btn.getAttribute('data-threat-kind'));
      });
    });
  }

  function updateLegendCounts() {
    const regionsMap = (latestAlerts && latestAlerts.regions) ? latestAlerts.regions : {};
    const statusCounts = { red: 0, yellow: 0, green: 0 };
    if (geoData && Array.isArray(geoData.features)) {
      geoData.features.forEach((f) => {
        const ukName = f && f.properties ? f.properties.name : '';
        if (!ukName) return;
        const info = regionsMap[ukName];
        const st = info ? info.status : 'green';
        if (Object.prototype.hasOwnProperty.call(statusCounts, st)) {
          statusCounts[st] += 1;
        }
      });
    } else {
      Object.values(regionsMap).forEach((info) => {
        const st = info ? info.status : 'green';
        if (Object.prototype.hasOwnProperty.call(statusCounts, st)) {
          statusCounts[st] += 1;
        }
      });
    }

    const redEl = document.getElementById('legendCountRed');
    const yellowEl = document.getElementById('legendCountYellow');
    const greenEl = document.getElementById('legendCountGreen');
    const threatsEl = document.getElementById('legendCountThreats');
    if (redEl) redEl.textContent = String(statusCounts.red);
    if (yellowEl) yellowEl.textContent = String(statusCounts.yellow);
    if (greenEl) greenEl.textContent = String(statusCounts.green);

    if (threatsEl) {
      const activeList = Array.isArray(latestMergedThreats) ? latestMergedThreats : [...latestThreats, ...chatThreats];
      const nowCount = activeList.filter((t) => t && t.kind !== 'explosion' && t.kind !== 'ppo').length;
      if (latestDailyStats && typeof latestDailyStats.total === 'number') {
        threatsEl.textContent = `${nowCount} / ${latestDailyStats.total}`;
      } else {
        threatsEl.textContent = String(nowCount);
      }
    }

    const forecastEl = document.getElementById('legendCountForecast');
    if (forecastEl) {
      forecastEl.hidden = !showForecast;
      if (showForecast && latestForecast) {
        const isRu = lang === 'ru';
        const isEn = lang === 'en';
        const shortLabels = {
          low: isEn ? 'Low' : (isRu ? 'Низк.' : 'Низьк.'),
          elevated: isEn ? 'Elev.' : (isRu ? 'Повыш.' : 'Підвищ.'),
          high: isEn ? 'High' : (isRu ? 'Высок.' : 'Високий'),
          critical: isEn ? 'Crit.' : (isRu ? 'Крит.' : 'Критич.')
        };
        const lvl = latestForecast.level || 'low';
        forecastEl.textContent = shortLabels[lvl] || `${latestForecast.score || 0}%`;
        forecastEl.classList.remove('is-low', 'is-elevated', 'is-high', 'is-critical');
        forecastEl.classList.add(`is-${lvl}`);
      }
    }
  }

  function positionFullscreenBubble(el, triggerBtn) {
    if (!el) return;
    const isFs = Boolean(mapPanelEl && mapPanelEl.classList.contains('is-fullscreen'));
    const containerBox = (isFs || !mapPanelEl)
      ? { left: 0, bottom: window.innerHeight, width: window.innerWidth }
      : mapPanelEl.getBoundingClientRect();
    const legendEl = document.querySelector('.map-legend');
    let anchorTop = containerBox.bottom - 54;
    if (legendEl) {
      anchorTop = Math.min(anchorTop, legendEl.getBoundingClientRect().top);
    }
    const bottomPx = Math.max(54, Math.round(containerBox.bottom - anchorTop + 12));
    el.style.bottom = `${bottomPx}px`;

    if (triggerBtn) {
      const btnRect = triggerBtn.getBoundingClientRect();
      const panelRect = el.getBoundingClientRect();
      const maxLeft = Math.max(12, containerBox.width - panelRect.width - 12);
      const desiredLeft = Math.round((btnRect.left - containerBox.left) + btnRect.width / 2 - panelRect.width / 2);
      const clampedLeft = Math.max(12, Math.min(maxLeft, desiredLeft));
      el.style.left = `${clampedLeft}px`;
      const arrowX = Math.max(18, Math.min(panelRect.width - 18, Math.round((btnRect.left - containerBox.left) + btnRect.width / 2 - clampedLeft)));
      el.style.setProperty('--bubble-arrow-left', `${arrowX}px`);
    }
  }

  function renderLegendDetailPanel() {
    const panelEl = document.getElementById('legendDetailPanel');
    document.querySelectorAll('[data-legend-action]').forEach((btn) => {
      const action = btn.getAttribute('data-legend-action');
      const isActive = Boolean(activeLegendDetail && action === activeLegendDetail);
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-expanded', String(isActive));
    });
    if (!panelEl) return;
    if (!activeLegendDetail) {
      panelEl.hidden = true;
      panelEl.innerHTML = '';
      document.body.classList.toggle('kray-legend-bubble-open', Boolean(mapExtraDetailsEl && !mapExtraDetailsEl.hidden));
      return;
    }

    const isRu = lang === 'ru';
    const isEn = lang === 'en';
    const closeTitle = isEn ? 'Close' : (isRu ? 'Закрыть' : 'Закрити');

    if (activeLegendDetail === 'forecast') {
      const title = isEn ? 'Threat Risk Index' : (isRu ? 'Прогноз / Индекс угрозы' : 'Прогноз / Індекс загрози');
      const f = latestForecast;
      if (!f) {
        panelEl.innerHTML = `
          <div class="legend-detail-header">
            <span class="legend-detail-title">📊 ${escapeHtml(title)}</span>
            <button type="button" class="legend-detail-close" aria-label="${escapeHtml(closeTitle)}">✕</button>
          </div>
          <div class="legend-detail-empty">${escapeHtml(isEn ? 'Loading telemetry...' : (isRu ? 'Загрузка данных...' : 'Завантаження даних...'))}</div>
        `;
      } else {
        const lvl = f.level || 'low';
        const levelNames = {
          low: isEn ? 'Low' : (isRu ? 'Низкий' : 'Низький'),
          elevated: isEn ? 'Elevated' : (isRu ? 'Повышенный' : 'Підвищений'),
          high: isEn ? 'High' : (isRu ? 'Высокий' : 'Високий'),
          critical: isEn ? 'Critical' : (isRu ? 'Критический' : 'Критичний')
        };
        const reasonsHtml = Array.isArray(f.reasons) && f.reasons.length
          ? `<div class="forecast-reasons">${f.reasons.map((r) => `<div class="forecast-reason-item">• ${escapeHtml(isEn ? r.en : (isRu ? r.ru : r.uk))}</div>`).join('')}</div>`
          : '';
        const topRegs = Array.isArray(f.topRegions) ? f.topRegions : [];
        const regsHtml = topRegs.length
          ? `<div class="legend-detail-pills">${topRegs.map((reg) => {
              const stClass = reg.status === 'red' ? 'is-red' : (reg.status === 'yellow' ? 'is-yellow' : 'is-green');
              const hitTxt = reg.threats > 0 ? ` <span class="legend-detail-dist">(${reg.threats})</span>` : '';
              return `<button type="button" class="legend-detail-pill ${stClass}" data-legend-region="${escapeHtml(reg.oblast)}">${escapeHtml(reg.oblast)}${hitTxt}</button>`;
            }).join('')}</div>`
          : '';
        const disclaimer = isEn
          ? 'Analytical estimate based on active @kpszsu triggers, aviation/carrier mentions, alert spread, and time-of-day patterns — not a guarantee of strike timing.'
          : (isRu ? 'Аналитическая оценка на основе активных триггеров @kpszsu, упоминаний авиации, карты тревог и времени суток.' : 'Аналітична оцінка на основі активних тригерів @kpszsu, згадок авіації, карти тривог та часу доби.');
        panelEl.innerHTML = `
          <div class="legend-detail-header">
            <span class="legend-detail-title">📊 ${escapeHtml(title)}: ${escapeHtml(levelNames[lvl] || '')}</span>
            <button type="button" class="legend-detail-close" aria-label="${escapeHtml(closeTitle)}">✕</button>
          </div>
          <div class="forecast-meter-wrap">
            <div class="forecast-meter-bar"><div class="forecast-meter-fill is-${lvl}" style="width:${Number(f.score) || 0}%"></div></div>
            <span class="forecast-meter-score">${Number(f.score) || 0} / 100</span>
          </div>
          ${reasonsHtml}
          ${regsHtml}
          <div class="forecast-disclaimer">${escapeHtml(disclaimer)}</div>
        `;
        panelEl.querySelectorAll('[data-legend-region]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const ukName = btn.getAttribute('data-legend-region');
            const layer = ukName ? featureLayersByUkName[ukName] : null;
            if (layer && map) {
              map.fitBounds(layer.getBounds(), { padding: [36, 36], maxZoom: 9 });
              if (typeof layer.openTooltip === 'function') layer.openTooltip();
            }
          });
        });
      }
    } else if (activeLegendDetail === 'threats') {
      const title = isEn ? 'Air threats' : (isRu ? 'Воздушные угрозы' : 'Повітряні загрози');
      const nowLabel = isEn ? 'Now:' : (isRu ? 'Сейчас:' : 'Зараз:');
      const dayLabel = isEn ? 'Today (00:00–23:59):' : (isRu ? 'За сутки (00:00–23:59):' : 'За добу (00:00–23:59):');
      const activeList = Array.isArray(latestMergedThreats) ? latestMergedThreats : [...latestThreats, ...chatThreats];
      const nowCounts = { drone: 0, jet_drone: 0, missile: 0, banderol: 0, ballistic: 0, kab: 0, recon: 0 };
      const locSet = new Set();
      activeList.forEach((t) => {
        if (!t) return;
        if (Object.prototype.hasOwnProperty.call(nowCounts, t.kind)) {
          nowCounts[t.kind] += 1;
        }
        const loc = t.toName || t.raion || t.oblast || t.region;
        if (loc) locSet.add(String(loc).trim());
      });
      const nowItems = getThreatHudMeta()
        .map((m) => ({ ...m, count: nowCounts[m.key] || 0 }))
        .filter((item) => item.count > 0);
      const nowTotal = nowItems.reduce((acc, item) => acc + item.count, 0);
      const clearText = isEn ? 'Clear sky • 0' : (isRu ? 'Чистое небо • 0' : 'Небо чисте • 0');
      const nowHtml = nowTotal > 0
        ? nowItems.map((item) =>
            `<button type="button" class="threats-hud-chip" data-threat-kind="${item.key}" title="${escapeHtml(item.title)}">${item.svg}<span>${item.count}</span></button>`
          ).join('') + `<span class="threats-hud-total">${nowTotal}</span>`
        : `<span class="legend-detail-empty">${clearText}</span>`;
      const locHtml = locSet.size > 0
        ? `<div class="legend-detail-loc">${escapeHtml(Array.from(locSet).slice(0, 8).join(', '))}${locSet.size > 8 ? ` (+${locSet.size - 8})` : ''}</div>`
        : '';

      let dayHtml = `<span class="legend-detail-empty">${isEn ? 'No data' : (isRu ? 'Нет данных' : 'Немає даних')}</span>`;
      if (latestDailyStats && typeof latestDailyStats.total === 'number') {
        const dc = latestDailyStats.counts || {};
        const dayIcons = getThreatHudMeta()
          .filter((m) => (dc[m.key] || 0) > 0)
          .map((m) => `<button type="button" class="threats-hud-daily-item" data-threat-kind="${m.key}" title="${escapeHtml(m.title)}">${m.svg}<span>${dc[m.key]}</span></button>`)
          .join('');
        const shotDown = Number(latestDailyStats.shotDown) || 0;
        const shotDownTitle = isEn ? 'Shot down today (Air Force + AD)' : (isRu ? 'Сбито за сутки (ВС ВСУ + ПВО)' : 'Збито за добу (ПС ЗСУ + ППО)');
        const shotDownBadge = (shotDown > 0 || latestDailyStats.total > 0)
          ? `<span class="threats-hud-daily-item is-shotdown" title="${escapeHtml(shotDownTitle)}"><span aria-hidden="true">🛡️</span><span>${shotDown}</span></span>`
          : '';
        dayHtml = `<span class="threats-hud-total">${latestDailyStats.total}</span>${dayIcons}${shotDownBadge}`;
      }

      panelEl.innerHTML = `
        <div class="legend-detail-header">
          <span class="legend-detail-title">🚀 ${escapeHtml(title)}</span>
          <button type="button" class="legend-detail-close" aria-label="${escapeHtml(closeTitle)}">✕</button>
        </div>
        <div class="legend-detail-threats-grid">
          <div class="legend-detail-row"><span class="legend-detail-row-lbl">${escapeHtml(nowLabel)}</span>${nowHtml}</div>
          ${locHtml}
          <div class="legend-detail-row"><span class="legend-detail-row-lbl">${escapeHtml(dayLabel)}</span>${dayHtml}</div>
        </div>
      `;
      bindHudSpecClicks(panelEl);
    } else {
      const statusKey = activeLegendDetail;
      const titles = {
        red: isEn ? 'Region-wide alert' : (isRu ? 'Тревога по всей области' : 'Тривога по всій області'),
        yellow: isEn ? 'Partial alert (districts)' : (isRu ? 'Частичная тревога (отдельные районы)' : 'Часткова тривога (окремі райони)'),
        green: isEn ? 'No alert' : (isRu ? 'Тревоги нет' : 'Тривоги немає')
      };
      const dotIcon = statusKey === 'red' ? '🔴' : (statusKey === 'yellow' ? '🟡' : '🟢');
      const regionsMap = (latestAlerts && latestAlerts.regions) ? latestAlerts.regions : {};
      const items = [];
      if (geoData && Array.isArray(geoData.features)) {
        geoData.features.forEach((f) => {
          const ukName = f && f.properties ? f.properties.name : '';
          if (!ukName) return;
          const info = regionsMap[ukName];
          const st = info ? info.status : 'green';
          if (st !== statusKey) return;
          items.push({
            ukName,
            dispName: getDisplayName(f.properties),
            activeDistricts: (info && Array.isArray(info.activeDistricts)) ? info.activeDistricts : []
          });
        });
      } else {
        Object.keys(regionsMap).forEach((ukName) => {
          const info = regionsMap[ukName];
          const st = info ? info.status : 'green';
          if (st !== statusKey) return;
          items.push({
            ukName,
            dispName: ukName,
            activeDistricts: (info && Array.isArray(info.activeDistricts)) ? info.activeDistricts : []
          });
        });
      }
      items.sort((a, b) => a.dispName.localeCompare(b.dispName, 'uk'));

      const emptyMsg = isEn
        ? 'No regions in this category right now'
        : (isRu ? 'Сейчас нет регионов в этой категории' : 'Зараз немає регіонів у цій категорії');

      const bodyHtml = items.length > 0
        ? `<div class="legend-detail-pills">${items.map((item) => {
            const info = regionsMap[item.ukName];
            const distHtml = (statusKey === 'yellow' && item.activeDistricts.length > 0)
              ? `<span class="legend-detail-dist">(${escapeHtml(item.activeDistricts.join(', '))})</span>`
              : '';
            const durTxt = (statusKey !== 'green' && info && info.enabledAt && !String(info.enabledAt).startsWith('2022-'))
              ? `<span class="legend-pill-timer" data-timer-iso="${escapeHtml(info.enabledAt)}">${formatAlertDuration(info.enabledAt)}</span>`
              : '';
            const badges = (statusKey !== 'green' && info) ? getRegionAlertBadges(item.ukName, info) : [];
            const badgeIconHtml = badges.length ? ` ${badges.map((b) => `<span title="${escapeHtml(b.label)}">${b.icon}</span>`).join('')}` : '';
            const isPin = pinnedRegion === item.ukName;
            return `<span class="legend-pill-wrap"><button type="button" class="legend-pin-mini${isPin ? ' is-pinned' : ''}" data-pin-region="${escapeHtml(item.ukName)}" title="Pin">${isPin ? '★' : '☆'}</button><button type="button" class="legend-detail-pill is-${statusKey}" data-legend-region="${escapeHtml(item.ukName)}">${escapeHtml(item.dispName)}${distHtml}${durTxt}${badgeIconHtml}</button></span>`;
          }).join('')}</div>`
        : `<div class="legend-detail-empty">${escapeHtml(emptyMsg)}</div>`;

      panelEl.innerHTML = `
        <div class="legend-detail-header">
          <span class="legend-detail-title">${dotIcon} ${escapeHtml(titles[statusKey] || '')} (${items.length})</span>
          <button type="button" class="legend-detail-close" aria-label="${escapeHtml(closeTitle)}">✕</button>
        </div>
        ${bodyHtml}
      `;

      panelEl.querySelectorAll('[data-pin-region]').forEach((pBtn) => {
        pBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          togglePinRegion(pBtn.getAttribute('data-pin-region'));
          renderLegendDetailPanel();
        });
      });
      panelEl.querySelectorAll('[data-legend-region]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const ukName = btn.getAttribute('data-legend-region');
          flyToRegionByName(ukName);
        });
      });
    }

    const closeBtn = panelEl.querySelector('.legend-detail-close');
    if (closeBtn) {
      closeBtn.addEventListener('click', () => {
        activeLegendDetail = null;
        renderLegendDetailPanel();
      });
    }
    panelEl.hidden = false;
    document.body.classList.add('kray-legend-bubble-open');
    const activeBtn = activeLegendDetail ? document.querySelector(`[data-legend-action="${activeLegendDetail}"]`) : null;
    positionFullscreenBubble(panelEl, activeBtn);
  }

  function renderThreats() {
    if (!map || typeof L === 'undefined') return;
    if (!threatsLayer) threatsLayer = L.layerGroup().addTo(map);
    threatsLayer.clearLayers();
    activeThreatAnimations = [];
    if (threatAnimTimer) {
      clearInterval(threatAnimTimer);
      threatAnimTimer = null;
    }
    const mergedThreats = [];
    const seenThreatKeys = new Set();
    const nextThreatSnapshots = new Map();
    [...latestThreats, ...chatThreats].forEach((thr) => {
      if (!thr) return;
      if (!isThreatInActiveAlertZone(thr)) return;
      const toKey = Array.isArray(thr.to) && thr.to.length >= 2
        ? `${Number(thr.to[0]).toFixed(3)},${Number(thr.to[1]).toFixed(3)}`
        : (thr.label || '');
      const key = `${thr.kind}|${toKey}`;
      if (seenThreatKeys.has(key)) return;
      seenThreatKeys.add(key);
      thr._renderKey = key;
      mergedThreats.push(thr);
      nextThreatSnapshots.set(key, {
        to: thr.to,
        isStaticEvent: thr.kind === 'explosion' || thr.kind === 'ppo'
      });
    });

    if (showThreats && renderedThreatSnapshots.size > 0) {
      renderedThreatSnapshots.forEach((prevSnap, prevKey) => {
        if (!nextThreatSnapshots.has(prevKey) && !prevSnap.isStaticEvent) {
          spawnThreatVanishExplosion(prevSnap.to);
        }
      });
    }

    if (alertSirenEnabled && activeChatRegion) {
      const regionThreats = mergedThreats.filter((t) => t && t.oblast === activeChatRegion);
      const newThreats = regionThreats.filter((t) => !announcedThreatKeys.has(`${t.oblast}|${t.kind}|${t.label}`));
      regionThreats.forEach((t) => announcedThreatKeys.add(`${t.oblast}|${t.kind}|${t.label}`));
      if (newThreats.length > 0 && Date.now() - lastAlertSpeechAt > 3500) {
        const priority = { ballistic: 0, missile: 1, banderol: 2, kab: 3, jet_drone: 4, drone: 5, explosion: 6, ppo: 7, recon: 8 };
        newThreats.sort((a, b) => (priority[a.kind] ?? 9) - (priority[b.kind] ?? 9));
        const top = newThreats[0];
        let threatMsg = '';
        if (top.kind === 'ballistic') threatMsg = `Увага! Загроза балістики! ${activeChatRegion}. Негайно в укриття!`;
        else if (top.kind === 'missile') threatMsg = `Увага! Зафіксовано ракету! ${activeChatRegion}. Пройдіть в укриття!`;
        else if (top.kind === 'banderol') threatMsg = `Увага! Зафіксовано Бандероль! ${activeChatRegion}. Пройдіть в укриття!`;
        else if (top.kind === 'kab' || top.kind === 'jet_kab') threatMsg = `Увага! Загроза ${top.kind === 'jet_kab' ? 'реактивних ' : ''}керованих авіабомб! ${activeChatRegion}.`;
        else if (top.kind === 'jet_drone') threatMsg = `Увага! Реактивний безпілотник! ${activeChatRegion}.`;
        else if (top.kind === 'drone') threatMsg = `Увага! Ударний безпілотник! ${activeChatRegion}.`;
        else if (top.kind === 'explosion') threatMsg = `Увага! Зафіксовано вибухи! ${activeChatRegion}.`;
        else if (top.kind === 'ppo') threatMsg = `Увага! Працює протиповітряна оборона! ${activeChatRegion}.`;
        else if (top.kind === 'recon') threatMsg = `Увага! Розвідувальний безпілотник! ${activeChatRegion}.`;
        if (threatMsg) {
          lastAlertSpeechAt = Date.now();
          playAirRaidSirenSound(true);
          alertSpeechTimer = setTimeout(() => {
            alertSpeechTimer = null;
            if (alertSirenEnabled) speakUkrainianAlert(threatMsg);
          }, 750);
        }
      }
    }



    if (!showThreats || !mergedThreats.length) {
      renderedThreatSnapshots = showThreats ? nextThreatSnapshots : new Map();
      const hudEl = document.getElementById('threatsSummaryHud');
      if (hudEl) {
        if (!showThreats) {
          hudEl.hidden = true;
        } else {
          const isRu = lang === 'ru';
          const isEn = lang === 'en';
          const clearText = isEn ? 'Clear sky • 0' : (isRu ? 'Чистое небо • 0' : 'Небо чисте • 0');
          hudEl.innerHTML = `<div class="threats-hud-row"><span class="threats-hud-total">${clearText}</span></div>`;
          hudEl.hidden = false;
        }
      }
      latestMergedThreats = mergedThreats;
      updateLegendCounts();
      if (activeLegendDetail === 'threats' || activeLegendDetail === 'forecast') renderLegendDetailPanel();
      return;
    }

    const hudEl = document.getElementById('threatsSummaryHud');
    if (hudEl) {
      const counts = { drone: 0, jet_drone: 0, missile: 0, banderol: 0, ballistic: 0, kab: 0, recon: 0 };
      mergedThreats.forEach((t) => {
        if (t && Object.prototype.hasOwnProperty.call(counts, t.kind)) {
          counts[t.kind] += 1;
        }
      });
      const isRu = lang === 'ru';
      const isEn = lang === 'en';
      const items = getThreatHudMeta()
        .map((m) => ({ ...m, count: counts[m.key] || 0 }))
        .filter((item) => item.count > 0);

      const totalActive = items.reduce((acc, item) => acc + item.count, 0);
      if (totalActive === 0) {
        const clearText = isEn ? 'Clear sky • 0' : (isRu ? 'Чистое небо • 0' : 'Небо чисте • 0');
        hudEl.innerHTML = `<div class="threats-hud-row"><span class="threats-hud-total">${clearText}</span></div>`;
      } else {
        const chipsHtml = items.map((item) =>
          `<button type="button" class="threats-hud-chip" data-threat-kind="${item.key}" title="${escapeHtml(item.title)}">${item.svg}<span>${item.count}</span></button>`
        ).join('');
        const totalLabel = isEn ? `on map: ${totalActive}` : (isRu ? `на карте: ${totalActive}` : `на карті: ${totalActive}`);
        hudEl.innerHTML = `<div class="threats-hud-row">${chipsHtml}<span class="threats-hud-total">${totalLabel}</span></div>`;
        bindHudSpecClicks(hudEl);
      }
      hudEl.hidden = false;
    }
    latestMergedThreats = mergedThreats;
    updateLegendCounts();
    if (activeLegendDetail === 'threats' || activeLegendDetail === 'forecast') renderLegendDetailPanel();

    const coordSlotCount = new Map();
    const ruLaunchers = new Map();

    const ORBIT_PERIOD_MS = 93333;
    const orbitNowMs = Date.now();
    const getOrbitPhaseOffset = (keyStr) => {
      const s = String(keyStr || '');
      let h = 0;
      for (let i = 0; i < s.length; i += 1) {
        h = ((h << 5) - h + s.charCodeAt(i)) | 0;
      }
      return (Math.abs(h) % 1000) / 1000;
    };
    const isInitialThreatRender = renderedThreatSnapshots.size === 0;

    mergedThreats.forEach((thr, idx) => {
      const from = thr.from;
      const rawTo = thr.to;
      let to = rawTo;
      const iconAnchorX = 17;
      const iconAnchorY = 17;
      if (Array.isArray(rawTo) && rawTo.length >= 2) {
        const cKey = `${Number(rawTo[0]).toFixed(2)},${Number(rawTo[1]).toFixed(2)}`;
        const slot = coordSlotCount.get(cKey) || 0;
        coordSlotCount.set(cKey, slot + 1);
        if (slot > 0) {
          const spreadAngle = (slot - 1) * 1.45 + 0.6;
          to = [
            Number((Number(rawTo[0]) + Math.sin(spreadAngle) * 0.055).toFixed(4)),
            Number((Number(rawTo[1]) + Math.cos(spreadAngle) * 0.08).toFixed(4))
          ];
        }
      }
      const isBallistic = thr.kind === 'ballistic';
      const isBanderol = thr.kind === 'banderol';
      const isMissile = thr.kind === 'missile';
      const isJetKab = thr.kind === 'jet_kab';
      const isKab = thr.kind === 'kab' || isJetKab;
      const isRecon = thr.kind === 'recon';
      const isJetDrone = thr.kind === 'jet_drone';
      const isExplosion = thr.kind === 'explosion';
      const isPpo = thr.kind === 'ppo';
      const isStaticEvent = isExplosion || isPpo;
      const isDroneKind = !isMissile && !isBallistic && !isBanderol && !isKab && !isStaticEvent;
      const isOrbit = Boolean(thr.orbit && isDroneKind);

      const threatKind = isExplosion ? 'explosion'
        : isPpo ? 'ppo'
        : isBallistic ? 'ballistic'
        : isBanderol ? 'banderol'
        : isMissile ? 'missile'
        : isJetKab ? 'jet_kab'
        : isKab ? 'kab'
        : isRecon ? 'recon'
        : isJetDrone ? 'jet_drone'
        : 'drone';
      const trackColor = isBallistic ? '#ef4444'
        : isJetDrone ? '#f97316'
        : isBanderol ? '#f59e0b'
        : isRecon ? '#38bdf8'
        : isJetKab ? '#e879f9'
        : isKab ? '#c084fc'
        : '#ffffff';
      const trackCls = isBallistic || isMissile || isJetKab ? 'threat-track-fast'
        : isJetDrone || isBanderol || isKab ? 'threat-track-med'
        : 'threat-track-slow';

      if (isOrbit) {
        L.circle(to, {
          radius: 4200,
          color: isRecon ? '#38bdf8' : (isJetDrone ? '#fb923c' : '#ffffff'),
          weight: 1.8,
          opacity: 0.65,
          dashArray: '5 6',
          fillColor: '#0b0f19',
          fillOpacity: 0.08,
          className: `threat-flight-path ${trackCls}`,
          pane: 'threatTrailsPane',
          interactive: false
        }).addTo(threatsLayer);
      } else if (!isStaticEvent) {
        // Multi-layer tapered atmospheric contrail / vapor wake from origin (from) to target (to)
        const fLat = Number(from[0]);
        const fLng = Number(from[1]);
        const tLat = Number(to[0]);
        const tLng = Number(to[1]);
        const lerpPt = (frac) => [fLat + (tLat - fLat) * frac, fLng + (tLng - fLng) * frac];

        const contrailPalettes = {
          ballistic: { outer: '#fca5a5', mid: '#fecaca', inner: '#fef2f2', core: '#ffffff' },
          jet_drone: { outer: '#fdba74', mid: '#fed7aa', inner: '#ffedd5', core: '#fff7ed' },
          banderol:  { outer: '#fde68a', mid: '#fef08a', inner: '#fef9c3', core: '#fffbeb' },
          jet_kab:   { outer: '#f0abfc', mid: '#f5d0fe', inner: '#fae8ff', core: '#fdf4ff' },
          kab:       { outer: '#c4b5fd', mid: '#ddd6fe', inner: '#ede9fe', core: '#f5f3ff' },
          missile:   { outer: '#7dd3fc', mid: '#bae6fd', inner: '#e0f2fe', core: '#f0f9ff' },
          recon:     { outer: '#7dd3fc', mid: '#bae6fd', inner: '#e0f2fe', core: '#f0f9ff' },
          drone:     { outer: '#94a3b8', mid: '#cbd5e1', inner: '#e2e8f0', core: '#f8fafc' }
        };
        const pal = contrailPalettes[threatKind] || contrailPalettes.drone;

        const segs = [
          { from: 0.0,  color: '#0f172a', weight: 6.5, opacity: 0.04, cls: 'threat-contrail-shadow' },
          { from: 0.0,  color: pal.outer, weight: 5.5, opacity: 0.05, cls: 'threat-contrail-outer' },
          { from: 0.25, color: pal.outer, weight: 4.0, opacity: 0.08, cls: 'threat-contrail-outer' },
          { from: 0.50, color: pal.mid,   weight: 2.8, opacity: 0.12, cls: 'threat-contrail-mid' },
          { from: 0.72, color: pal.inner, weight: 1.9, opacity: 0.18, cls: 'threat-contrail-mid' },
          { from: 0.85, color: pal.core,  weight: 1.2, opacity: 0.28, cls: 'threat-contrail-core' }
        ];
        segs.forEach((sg) => {
          L.polyline([lerpPt(sg.from), [tLat, tLng]], {
            color: sg.color,
            weight: sg.weight,
            opacity: sg.opacity,
            lineCap: 'round',
            lineJoin: 'round',
            className: `threat-contrail-path ${sg.cls}`,
            pane: 'threatTrailsPane',
            interactive: false
          }).addTo(threatsLayer);
        });

        if (Array.isArray(from) && from.length >= 2 && Array.isArray(rawTo) && rawTo.length >= 2 && isPointInRussia(Number(from[0]), Number(from[1])) && isPointInUkraine(Number(rawTo[0]), Number(rawTo[1]))) {
          const lKey = `${Number(from[0]).toFixed(1)},${Number(from[1]).toFixed(1)}`;
          const existing = ruLaunchers.get(lKey);
          const dLatL = Number(rawTo[0]) - Number(from[0]);
          const dLngL = (Number(rawTo[1]) - Number(from[1])) * Math.cos(((Number(from[0]) + Number(rawTo[0])) / 2) * Math.PI / 180);
          const launchDeg = (Math.atan2(dLngL, dLatL) * 180) / Math.PI;
          const rankWeight = { ballistic: 5, missile: 4, banderol: 3, jet_kab: 2.5, kab: 2, jet_drone: 2, drone: 1, recon: 1 };
          if (!existing) {
            ruLaunchers.set(lKey, {
              coords: [Number(from[0]), Number(from[1])],
              kind: threatKind,
              deg: launchDeg,
              count: 1,
              targets: thr.label ? [thr.label] : [],
              kinds: new Set([threatKind])
            });
          } else {
            existing.count += 1;
            existing.kinds.add(threatKind);
            if ((rankWeight[threatKind] || 0) > (rankWeight[existing.kind] || 0)) {
              existing.kind = threatKind;
              existing.deg = launchDeg;
            }
            if (thr.label && !existing.targets.includes(thr.label) && existing.targets.length < 5) {
              existing.targets.push(thr.label);
            }
          }
        }
      }

      const dLat = to[0] - from[0];
      const dLng = (to[1] - from[1]) * Math.cos(((from[0] + to[0]) / 2) * Math.PI / 180);
      const orbitPhaseOffset = isOrbit ? getOrbitPhaseOffset(thr._renderKey || `${threatKind}|${thr.label || ''}|${thr.oblast || ''}`) : 0;
      const initOrbitPhase = isOrbit ? (orbitPhaseOffset + (orbitNowMs / ORBIT_PERIOD_MS)) % 1 : 0;
      const deg = isOrbit ? ((initOrbitPhase * 360) + 90) : (Math.atan2(dLng, dLat) * 180) / Math.PI;
      const animDelay = ((idx * 0.37) % 1.8).toFixed(2);

      const svgHtml = isExplosion
        ? `<div style="width:26px;height:26px;border-radius:50%;background:rgba(239,68,68,0.92);border:2px solid #fff;display:flex;align-items:center;justify-content:center;font-size:14px;box-shadow:0 0 12px #ef4444;">💥</div>`
        : isPpo
          ? `<div style="width:26px;height:26px;border-radius:50%;background:rgba(14,165,233,0.92);border:2px solid #fff;display:flex;align-items:center;justify-content:center;font-size:14px;box-shadow:0 0 12px #38bdf8;">🛡️</div>`
          : `<span class="threat-craft" style="transform:rotate(${deg.toFixed(1)}deg);"><span class="threat-wake" style="animation-delay:-${animDelay}s;"></span><span class="threat-flight-bob" style="animation-delay:-${animDelay}s;">${getThreatIconSvg(threatKind, 26)}</span></span>`;

      const isEntering = !isInitialThreatRender && !renderedThreatSnapshots.has(thr._renderKey) && !isStaticEvent && !isOrbit && Array.isArray(from) && Array.isArray(to);
      const approachFrom = isEntering
        ? [from[0] + (to[0] - from[0]) * 0.35, from[1] + (to[1] - from[1]) * 0.35]
        : to;
      const initOrbitAngle = initOrbitPhase * Math.PI * 2;
      const startCoords = isOrbit
        ? [to[0] + Math.cos(initOrbitAngle) * 0.024, to[1] + Math.sin(initOrbitAngle) * 0.036]
        : approachFrom;
      const pulseHtml = isStaticEvent ? '' : '<span class="threat-pulse"></span>';
      const marker = L.marker(startCoords, {
        zIndexOffset: isStaticEvent ? 895 : 955,
        icon: L.divIcon({
          className: 'threat-icon-box',
          html: `<div class="threat-marker-wrap ${isEntering ? 'is-entering ' : ''}${isBallistic ? 'threat-ballistic' : (isBanderol ? 'threat-banderol' : (isMissile ? 'threat-missile' : (isJetKab ? 'threat-jet-kab' : (isKab ? 'threat-kab' : (isRecon ? 'threat-recon' : (isJetDrone ? 'threat-jet-drone' : 'threat-drone'))))))}">${pulseHtml}${svgHtml}</div>`,
          iconSize: [34, 34],
          iconAnchor: [iconAnchorX, iconAnchorY],
        }),
      }).addTo(threatsLayer);

      const timeStr = thr.publishedAt ? new Date(thr.publishedAt).toLocaleTimeString('uk-UA', { hour: '2-digit', minute: '2-digit' }) : '';
      const kindTitle = isExplosion ? '💥 Вибух / Гучно' : (isPpo ? '🛡️ ППО / Збиття' : (isBallistic ? '🔥 Балістика' : (isBanderol ? '⚡ Бандероль' : (isMissile ? '🚀 Ракета' : (isJetKab ? '💣🔥 Реактивний КАБ' : (isKab ? '💣 КАБ' : (isRecon ? '🛸 Розвідник' : (isJetDrone ? '🔥 Реактивний БПЛА' : (isOrbit ? '🛸 БПЛА (кружляє)' : '🛸 БПЛА')))))))));
      const cleanPopupText = sanitizeChatText(thr.text || '');
      let distPopupHtml = '';
      if (!isStaticEvent && Array.isArray(rawTo) && rawTo.length >= 2) {
        const origin = getDistanceOrigin();
        if (origin) {
          const km = haversineKm(origin.coords[0], origin.coords[1], Number(rawTo[0]), Number(rawTo[1]));
          const rInfo = getReachabilityInfo(km, threatKind);
          const approxNote = lang === 'en' ? 'approx. straight line' : (lang === 'ru' ? 'ориентировочно по прямой' : 'орієнтовно по прямій');
          const etaPart = rInfo.inRange ? `(${rInfo.text})` : `(<span style="color:#b91c1c;font-weight:700;">${rInfo.text}</span>)`;
          distPopupHtml = `<div class="threat-popup-eta">📏 ${lang === 'en' ? 'To' : 'До'} ${escapeHtml(origin.label)}: <strong>~${Math.round(km)} км</strong> ${etaPart} · ${approxNote}</div>`;
        }
      }
      marker.bindPopup(`<strong>${kindTitle}: ${escapeHtml(thr.label || '')}</strong>${timeStr ? `<br><small>${timeStr}</small>` : ''}${cleanPopupText ? `<br><span style="font-size:12px;">${escapeHtml(cleanPopupText)}</span>` : ''}${distPopupHtml}`);
      marker.on('popupopen', (ev) => {
        if (rulerActive && map) map.closePopup(ev.popup);
      });
      marker.on('click', (ev) => {
        if (rulerActive) {
          marker.closePopup();
          handleRulerMapClick(ev);
        }
      });

      if (!isStaticEvent && isOrbit) {
        activeThreatAnimations.push({
          marker,
          from,
          to,
          orbit: true,
          phaseOffset: orbitPhaseOffset,
        });
      } else if (isEntering) {
        activeThreatAnimations.push({
          marker,
          from: approachFrom,
          to,
          entering: true,
          enterStart: performance.now(),
          enterDuration: 6750,
        });
      }
    });

    renderedThreatSnapshots = nextThreatSnapshots;

    // Render deduplicated Russian launcher positions at track origin (from)
    if (ruLaunchers.size > 0) {
      const kindNames = {
        ballistic: lang === 'en' ? 'Ballistic' : (lang === 'ru' ? 'Баллистика' : 'Балістика'),
        missile: lang === 'en' ? 'Missile' : (lang === 'ru' ? 'Ракета' : 'Ракета'),
        banderol: 'Бандероль',
        kab: 'КАБ',
        jet_kab: lang === 'en' ? 'Jet KAB' : 'Реакт. КАБ',
        jet_drone: lang === 'en' ? 'Jet UAV' : (lang === 'ru' ? 'Реакт. БПЛА' : 'Реакт. БПЛА'),
        drone: lang === 'en' ? 'UAV / Shahed' : 'БПЛА / Шахед',
        recon: lang === 'en' ? 'Recon UAV' : (lang === 'ru' ? 'Разведчик' : 'Розвідник')
      };
      ruLaunchers.forEach((site) => {
        const countBadge = site.count > 1 ? `<span class="launcher-count-badge">×${site.count}</span>` : '';
        const lMarker = L.marker(site.coords, {
          zIndexOffset: 880,
          icon: L.divIcon({
            className: 'launcher-icon-box',
            html: `<div class="launcher-marker-wrap is-${site.kind}">${getLauncherIconSvg(site.kind, site.deg)}${countBadge}</div>`,
            iconSize: [34, 34],
            iconAnchor: [17, 17]
          })
        }).addTo(threatsLayer);
        const isKabSite = site.kind === 'kab' || site.kind === 'jet_kab';
        const title = isKabSite
          ? (lang === 'en'
            ? '✈️ KAB launch / Tactical aviation (RF)'
            : (lang === 'ru' ? '✈️ Пуск КАБ / Тактическая авиация (РФ)' : '✈️ Пуск КАБ / Тактична авіація (РФ)'))
          : (lang === 'en'
            ? '🚀 Launch site (RF)'
            : (lang === 'ru' ? '🚀 Пусковая установка (РФ)' : '🚀 Пускова установка (РФ)'));
        const typesTxt = Array.from(site.kinds).map((k) => kindNames[k] || k).join(', ');
        const destTxt = site.targets.length ? site.targets.join(', ') : '—';
        const noteTxt = lang === 'en'
          ? 'Approximate launch sector inferred from threat vector'
          : (lang === 'ru' ? 'Ориентировочный район пуска по вектору траектории' : 'Орієнтовний район пуску за вектором траєкторії');
        lMarker.bindPopup(
          `<strong>${title}</strong><br>` +
          `<span style="font-size:12px;">${lang === 'en' ? 'Launches' : (lang === 'ru' ? 'Пусков' : 'Пусків')}: <strong>${site.count}</strong> (${escapeHtml(typesTxt)})</span><br>` +
          `<span style="font-size:12px;">→ ${escapeHtml(destTxt)}</span><br>` +
          `<small style="color:#475569;">${noteTxt}</small>`
        );
        lMarker.on('popupopen', (ev) => {
          if (rulerActive && map) map.closePopup(ev.popup);
        });
        lMarker.on('click', (ev) => {
          if (rulerActive) {
            lMarker.closePopup();
            handleRulerMapClick(ev);
          }
        });
      });
    }

    if (activeThreatAnimations.length) {
      threatAnimTimer = setInterval(() => {
        const nowMs = performance.now();
        const wallNowMs = Date.now();
        let hasActive = false;
        activeThreatAnimations.forEach((item) => {
          if (item.orbit) {
            hasActive = true;
            const phase = (item.phaseOffset + (wallNowMs / ORBIT_PERIOD_MS)) % 1;
            const angle = phase * Math.PI * 2;
            const lat = item.to[0] + Math.cos(angle) * 0.024;
            const lng = item.to[1] + Math.sin(angle) * 0.036;
            item.marker.setLatLng([lat, lng]);
            const el = item.marker.getElement();
            const craft = el ? (el.querySelector('.threat-craft') || el.querySelector('svg')) : null;
            if (craft) craft.style.transform = `rotate(${((phase * 360) + 90).toFixed(1)}deg)`;
          } else if (item.entering) {
            const t = Math.min(1, (nowMs - item.enterStart) / item.enterDuration);
            const eased = 1 - Math.pow(1 - t, 3);
            const lat = item.from[0] + (item.to[0] - item.from[0]) * eased;
            const lng = item.from[1] + (item.to[1] - item.from[1]) * eased;
            item.marker.setLatLng([lat, lng]);
            if (t >= 1) {
              item.entering = false;
            } else {
              hasActive = true;
            }
          }
        });
        if (!hasActive && threatAnimTimer) {
          clearInterval(threatAnimTimer);
          threatAnimTimer = null;
        }
      }, 28);
    }
  }

  let frontlineStatsPeriod = 'week';
  let latestFrontlineStats = null;
  document.addEventListener('click', (e) => {
    const barEl = document.getElementById('frontlineAnalyticsBar');
    if (!barEl) return;
    const ddMenu = barEl.querySelector('.fa-dropdown-menu');
    const ddBtn = barEl.querySelector('.fa-dropdown-btn');
    if (ddMenu && ddBtn && !ddMenu.hidden && (!e.target || !e.target.closest || !e.target.closest('.fa-dropdown'))) {
      ddMenu.hidden = true;
      ddBtn.setAttribute('aria-expanded', 'false');
    }
  });

  function renderFrontlineStats(stats) {
    const barEl = document.getElementById('frontlineAnalyticsBar');
    if (!barEl || !stats || !stats.success) return;
    latestFrontlineStats = stats;
    const isRu = lang === 'ru';
    const isEn = lang === 'en';
    const periodMap = {
      day: {
        uk: 'за день', ru: 'за день', en: 'day',
        data: (stats.periods && stats.periods.day) || { liberatedKm2: stats.liberated24hKm2 || 0, occupiedKm2: stats.occupied24hKm2 || 0 }
      },
      week: {
        uk: 'за тиждень', ru: 'за неделю', en: 'week',
        data: (stats.periods && stats.periods.week) || { liberatedKm2: stats.liberated7dKm2 || 0, occupiedKm2: stats.occupied7dKm2 || 0 }
      },
      month: {
        uk: 'за місяць', ru: 'за месяц', en: 'month',
        data: (stats.periods && stats.periods.month) || { liberatedKm2: 0, occupiedKm2: 0 }
      },
      year: {
        uk: 'за рік', ru: 'за год', en: 'year',
        data: (stats.periods && stats.periods.year) || { liberatedKm2: 0, occupiedKm2: 0 }
      },
      all: {
        uk: 'за весь час', ru: 'за всё время', en: 'all time',
        data: (stats.periods && stats.periods.all) || { liberatedKm2: 0, occupiedKm2: 0 }
      }
    };
    const activePeriod = periodMap[frontlineStatsPeriod] || periodMap.week;
    const libKm2 = Number((activePeriod.data && activePeriod.data.liberatedKm2) || 0);
    const occKm2 = Number((activePeriod.data && activePeriod.data.occupiedKm2) || 0);
    const libLabel = isEn ? 'liberated' : (isRu ? 'освобождено' : 'звільнено');
    const occLabel = isEn ? 'captured' : (isRu ? 'захвачено' : 'захоплено');
    const desc = isEn ? (stats.latestDescriptionEn || stats.latestDescription) : stats.latestDescription;

    const activePeriodLabel = isEn ? activePeriod.en : (isRu ? activePeriod.ru : activePeriod.uk);
    const periodItemsHtml = Object.entries(periodMap).map(([key, item]) => {
      const label = isEn ? item.en : (isRu ? item.ru : item.uk);
      const isActive = key === frontlineStatsPeriod;
      return `<button type="button" class="fa-dropdown-item${isActive ? ' is-active' : ''}" data-period="${key}" role="option" aria-selected="${isActive}">${label}</button>`;
    }).join('');

    const closeTitle = isEn ? 'Close' : (isRu ? 'Закрыть' : 'Закрити');
    barEl.innerHTML = `
      <span class="fa-title">⚔️ DeepStateMap</span>
      <span class="fa-dropdown">
        <button type="button" class="fa-dropdown-btn" aria-haspopup="listbox" aria-expanded="false">(${activePeriodLabel}) ▾</button>
        <div class="fa-dropdown-menu" role="listbox" hidden>${periodItemsHtml}</div>
      </span>
      <span class="fa-title">:</span>
      <span class="fa-pill ${libKm2 > 0 ? 'fa-green' : 'fa-neutral'}">+${libKm2.toFixed(2)} км² ${libLabel}</span>
      <span class="fa-pill ${occKm2 > 0 ? 'fa-red' : 'fa-neutral'}">-${occKm2.toFixed(2)} км² ${occLabel}</span>
      <button type="button" class="legend-detail-close fa-close-btn" aria-label="${escapeHtml(closeTitle)}">✕</button>
      ${desc ? `<span class="fa-note">(${escapeHtml(stats.latestDatetime || '')}: ${escapeHtml(desc)})</span>` : ''}
    `;
    const faCloseBtn = barEl.querySelector('.fa-close-btn');
    if (faCloseBtn) {
      faCloseBtn.addEventListener('click', () => {
        if (mapExtraDetailsEl) mapExtraDetailsEl.hidden = true;
        document.body.classList.toggle('kray-legend-bubble-open', Boolean(activeLegendDetail));
        if (btnToggleMapDetails) {
          btnToggleMapDetails.setAttribute('aria-expanded', 'false');
          btnToggleMapDetails.classList.remove('is-open');
        }
      });
    }
    const ddBtn = barEl.querySelector('.fa-dropdown-btn');
    const ddMenu = barEl.querySelector('.fa-dropdown-menu');
    if (ddBtn && ddMenu) {
      ddBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const isOpen = !ddMenu.hidden;
        ddMenu.hidden = isOpen;
        ddBtn.setAttribute('aria-expanded', String(!isOpen));
      });
    }
    barEl.querySelectorAll('.fa-dropdown-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextPeriod = btn.getAttribute('data-period');
        if (nextPeriod && nextPeriod !== frontlineStatsPeriod) {
          frontlineStatsPeriod = nextPeriod;
          renderFrontlineStats(latestFrontlineStats);
        } else if (ddMenu && ddBtn) {
          ddMenu.hidden = true;
          ddBtn.setAttribute('aria-expanded', 'false');
        }
      });
    });
    barEl.hidden = false;
  }

  async function loadFrontlineStats() {
    try {
      const resp = await fetch('/api/frontline-stats');
      if (!resp.ok) return;
      const stats = await resp.json();
      if (stats && stats.success) renderFrontlineStats(stats);
    } catch {}
  }

  async function bootstrap() {
    initMap();
    try {
      const rawCached = localStorage.getItem('kray_karta_threats_v1');
      if (rawCached) {
        const parsedCached = JSON.parse(rawCached);
        if (parsedCached && Array.isArray(parsedCached.threats) && Date.now() - (parsedCached.savedAt || 0) < 10 * 60 * 1000) {
          latestThreats = parsedCached.threats;
          renderThreats();
        }
      }
    } catch {}
    const fetchFrontline = async () => {
      try {
        const fRes = await fetch('/api/frontline');
        if (fRes.ok) {
          const fData = await fRes.json();
          if (fData && fData.success && Array.isArray(fData.features) && fData.features.length > 0) {
            liveFrontlineData = { type: 'FeatureCollection', datetime: fData.datetime, features: fData.features };
            renderFrontlineLine();
          }
        }
      } catch {}
    };

    try {
      const frontlinePromise = fetchFrontline();
      const threatsPromise = fetch('/api/air-threats').then(r => (r.ok ? r.json() : null)).catch(() => null);

      const [geoRes, alertsRes] = await Promise.all([
        fetch('/karta-trevog/ukraine-regions.json'),
        fetch('/api/air-alerts')
      ]);
      if (geoRes.ok) geoData = await geoRes.json();
      if (alertsRes.ok) {
        const data = await alertsRes.json();
        if (data && data.success) latestAlerts = data;
      }
      renderMapAndList();
      if (!pendingRegionParamApplied && urlRegionParam) {
        pendingRegionParamApplied = true;
        const matched = resolveRegionFromParam(urlRegionParam);
        if (matched) {
          selectedMyRegion = matched;
          renderMyRegionBar();
          renderAlertsTimeline();
          setTimeout(() => flyToRegionByName(matched), 350);
          if (typeof loadRegionThreats === 'function') loadRegionThreats(matched);
        }
      }
      loadFrontlineStats();
      loadAlertsTimeline();

      fetch('/karta-trevog/ukraine-raions.json')
        .then(r => (r.ok ? r.json() : null))
        .catch(() => null)
        .then((rData) => {
          if (rData) {
            raionsData = rData;
            renderMapAndList();
          }
          requestAnimationFrame(() => {
            setTimeout(() => document.body.classList.add('kray-map-animated'), 150);
          });
        });
      setTimeout(() => document.body.classList.add('kray-map-animated'), 1800);
      threatsPromise.then((tData) => {
        if (tData && tData.success) {
          latestThreats = tData.threats || [];
          try { localStorage.setItem('kray_karta_threats_v1', JSON.stringify({ savedAt: Date.now(), threats: latestThreats })); } catch {}
          if (tData.dailyStats) {
            latestDailyStats = tData.dailyStats;
            window.latestDailyStats = tData.dailyStats;
            try { localStorage.setItem('kray_karta_daily_stats_v1', JSON.stringify(tData.dailyStats)); } catch {}
          }
          if (tData.forecast) latestForecast = tData.forecast;
          renderMapAndList();
          renderThreats();
        }
      });
      frontlinePromise.then(() => { renderFrontlineLine(); renderThreats(); });
    } catch (e) {
      console.error('Failed to bootstrap alerts map:', e);
    }
    setInterval(refreshAlerts, 20000);
    setInterval(loadAlertsTimeline, 30000);
    setInterval(fetchFrontline, 300000);
  }

  let frontlineLayer = null;

  function renderFrontlineLine() {
    if (!map || typeof L === 'undefined') return;
    if (!showFrontline) {
      if (frontlineLayer) {
        frontlineLayer.clearLayers();
        if (map.hasLayer(frontlineLayer)) map.removeLayer(frontlineLayer);
      }
      return;
    }
    if (!frontlineLayer) frontlineLayer = L.layerGroup().addTo(map);
    else if (!map.hasLayer(frontlineLayer)) frontlineLayer.addTo(map);
    frontlineLayer.clearLayers();

    let drawnLive = false;
    if (liveFrontlineData && liveFrontlineData.features && liveFrontlineData.features.length) {
      const updatedLabel = liveFrontlineData.datetime
        ? new Date(liveFrontlineData.datetime).toLocaleString('uk-UA', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })
        : '';

      const occupiedRings = [];
      liveFrontlineData.features.forEach((f) => {
        if (f?.properties?.zone === 'occupied' && f.geometry?.coordinates?.[0]) {
          occupiedRings.push(f.geometry.coordinates[0]);
        }
      });

      const ukraineRings = [];
      if (geoData && Array.isArray(geoData.features)) {
        geoData.features.forEach((f) => {
          const g = f.geometry;
          if (!g) return;
          if (g.type === 'Polygon' && Array.isArray(g.coordinates)) {
            g.coordinates.forEach((ring) => {
              if (ring && ring.length > 3) ukraineRings.push(ring);
            });
          } else if (g.type === 'MultiPolygon' && Array.isArray(g.coordinates)) {
            g.coordinates.forEach((poly) => {
              if (poly?.[0]) ukraineRings.push(poly[0]);
            });
          }
        });
      }

      const isOccupiedPt = (lng, lat) => occupiedRings.some((r) => ptInRing(lng, lat, r));
      const isUkrainePt = (lng, lat) => !ukraineRings.length || ukraineRings.some((r) => ptInRing(lng, lat, r));

      const frontlineSegments = [];
      occupiedRings.forEach((ring) => {
        let curRun = [];
        for (let i = 0; i < ring.length - 1; i++) {
          const p1 = ring[i];
          const p2 = ring[i + 1];
          const dx = p2[0] - p1[0];
          const dy = p2[1] - p1[1];
          const len = Math.hypot(dx, dy);
          if (len < 1e-6) continue;
          const mx = (p1[0] + p2[0]) * 0.5;
          const my = (p1[1] + p2[1]) * 0.5;
          if (my < 46.3 || (mx > 34.85 && my < 47.32)) {
            if (curRun.length > 1) frontlineSegments.push(curRun);
            curRun = [];
            continue;
          }
          const nx = -dy / len;
          const ny = dx / len;
          const occA = isOccupiedPt(mx + nx * 0.02, my + ny * 0.02);
          const occB = isOccupiedPt(mx - nx * 0.02, my - ny * 0.02);
          let isFront = false;
          if (occA !== occB) {
            const sign = occA ? -1 : 1;
            const deepCheckOcc = isOccupiedPt(mx + nx * sign * 0.08, my + ny * sign * 0.08);
            const deepCheckUkr = mx < 34.9 || isUkrainePt(mx + nx * sign * 0.12, my + ny * sign * 0.12);
            if (!deepCheckOcc && deepCheckUkr) {
              const probeSteps = mx < 34.9 ? [0.02, 0.08, 0.16, 0.25] : [0.02];
              for (const step of probeSteps) {
                const px = mx + nx * sign * step;
                const py = my + ny * sign * step;
                if (py >= 46.35 && !isOccupiedPt(px, py) && isUkrainePt(px, py)) {
                  isFront = true;
                  break;
                }
              }
            }
          }
          if (isFront) {
            if (!curRun.length) curRun.push([p1[1], p1[0]]);
            curRun.push([p2[1], p2[0]]);
          } else {
            if (curRun.length > 1) frontlineSegments.push(curRun);
            curRun = [];
          }
        }
        if (curRun.length > 1) frontlineSegments.push(curRun);
      });

      if (frontlineSegments.length) {
        drawnLive = true;
        const dividerLine = L.polyline(frontlineSegments, {
          pane: 'frontlinePane',
          color: '#000000',
          weight: 5,
          opacity: 0.95,
          lineCap: 'round',
          lineJoin: 'round'
        }).addTo(frontlineLayer);
        dividerLine.bindTooltip(
          `<strong>⚔️ Лінія фронту (DeepStateMap Live)</strong>${updatedLabel ? `<br><small>${updatedLabel}</small>` : ''}`,
          { sticky: true, className: 'alert-tooltip' }
        );
      }
    }

    if (!drawnLive) {
      const frontlineCoords = [
        [47.43, 35.28],
        [47.46, 35.62],
        [47.46, 35.85],
        [47.62, 36.28],
        [47.82, 36.84],
        [47.98, 37.24],
        [48.20, 37.38],
        [48.39, 37.82],
        [48.59, 37.88],
        [48.87, 38.08],
        [49.01, 38.18],
        [49.38, 38.12],
        [49.84, 37.98]
      ];
      const frontlineLine = L.polyline(frontlineCoords, {
        pane: 'frontlinePane',
        color: '#000000',
        weight: 5,
        opacity: 0.95,
        lineCap: 'round',
        lineJoin: 'round'
      }).addTo(frontlineLayer);
      frontlineLine.bindTooltip(
        '<strong>⚔️ Межа тимчасово окупованих територій</strong><br><span style="color:#fda4af;">Запорізька, Донецька та Луганська області</span>',
        { sticky: true, className: 'alert-tooltip' }
      );
    }
  }

  function renderCombatSimulation() {
    if (!map || typeof L === 'undefined') return;
    if (!combatSimLayer) combatSimLayer = L.layerGroup().addTo(map);
    combatSimLayer.clearLayers();
    activeCombatAnimations = [];
    if (combatAnimTimer) {
      clearInterval(combatAnimTimer);
      combatAnimTimer = null;
    }
    if (!showCombatSim) return;

    const calcDeg = (from, to) => {
      const dLat = to[0] - from[0];
      const dLng = (to[1] - from[1]) * Math.cos(((from[0] + to[0]) / 2) * Math.PI / 180);
      return (Math.atan2(dLng, dLat) * 180) / Math.PI;
    };

    const isRegionRed = (regionName) => {
      if (!latestAlerts || !latestAlerts.regions) return true;
      const info = latestAlerts.regions[regionName];
      return Boolean(info && info.status === 'red');
    };

    const spawnProjectile = (from, to, bg, glow, speed, phase, dashColor) => {
      if (dashColor) {
        L.polyline([from, to], {
          color: dashColor,
          weight: 1.3,
          opacity: 0.45,
          dashArray: '3 6',
          interactive: false
        }).addTo(combatSimLayer);
      }
      const deg = calcDeg(from, to);
      const proj = L.marker(from, {
        interactive: false,
        zIndexOffset: 942,
        icon: L.divIcon({
          className: 'combat-icon-box',
          html: `<div style="filter:drop-shadow(0 0 5px ${glow});"><svg width="12" height="12" viewBox="0 0 12 12" style="transform:rotate(${deg.toFixed(1)}deg)"><path d="M6 0.4L8.2 5.2L7.5 11.4H4.5L3.8 5.2L6 0.4Z" fill="${bg}" stroke="${glow}" stroke-width="0.9"/></svg></div>`,
          iconSize: [12, 12],
          iconAnchor: [6, 6]
        })
      }).addTo(combatSimLayer);
      activeCombatAnimations.push({ marker: proj, from, to, phase, speed });
    };

    // 1. Artillery batteries firing shells across the frontline (active only while region is RED)
    const artilleryOps = [
      { region: 'Херсонська область', name: 'Артилерія (Херсонський напрямок)', gun: [46.66, 32.72], target: [46.58, 32.92] },
      { region: 'Херсонська область', name: 'Артилерія (Бериславський напрямок)', gun: [46.84, 33.42], target: [46.76, 33.62] },
      { region: 'Запорізька область', name: 'Артилерія (Оріхівський напрямок)', gun: [47.56, 35.80], target: [47.34, 35.92] },
      { region: 'Донецька область', name: 'Артилерія (Покровський напрямок)', gun: [48.24, 37.24], target: [48.14, 37.56] },
      { region: 'Луганська область', name: 'Артилерія (Кремінський напрямок)', gun: [49.04, 38.04], target: [49.06, 38.34] }
    ].filter((op) => isRegionRed(op.region));

    artilleryOps.forEach((op, idx) => {
      const deg = calcDeg(op.gun, op.target);
      const gunIcon = L.divIcon({
        className: 'combat-icon-box',
        html: `<div class="combat-marker-wrap"><span class="combat-muzzle-flash" style="animation-delay:${idx * 0.45}s"></span><svg width="24" height="24" viewBox="0 0 24 24" style="transform:rotate(${deg.toFixed(1)}deg)"><path d="M11 3H13V12H11V3Z" fill="#fde047" stroke="#0f172a" stroke-width="0.9"/><circle cx="12" cy="15" r="4.2" fill="#f97316" stroke="#ffffff" stroke-width="1"/><path d="M6 19L10 16M18 19L14 16" stroke="#fed7aa" stroke-width="2" stroke-linecap="round"/></svg></div>`,
        iconSize: [34, 34],
        iconAnchor: [17, 17]
      });
      L.marker(op.gun, { zIndexOffset: 920, icon: gunIcon })
        .bindPopup(`<strong>💥 ${op.name}</strong><br><small>${op.region} • Симуляція</small>`)
        .addTo(combatSimLayer);

      spawnProjectile(op.gun, op.target, '#fef08a', '#f97316', 0.032, (idx * 0.33) % 1, '#fde047');
    });

    // 2. Loitering munitions & strike drones (Russian Lancets + Ukrainian drones, active while region is RED)
    const droneOps = [
      { region: 'Херсонська область', name: 'БПЛА «Ланцет»', from: [46.56, 32.95], to: [46.67, 32.64], dash: '#111827', fill: '#0b0f19', stroke: '#ffffff', speed: 0.015 },
      { region: 'Запорізька область', name: 'БПЛА «Ланцет»', from: [47.24, 35.98], to: [47.62, 35.72], dash: '#111827', fill: '#0b0f19', stroke: '#ffffff', speed: 0.015 },
      { region: 'Донецька область', name: 'БПЛА «Ланцет»', from: [48.02, 37.76], to: [48.36, 37.18], dash: '#111827', fill: '#0b0f19', stroke: '#ffffff', speed: 0.015 },
      { region: 'Луганська область', name: 'БПЛА «Ланцет»', from: [49.18, 38.48], to: [49.04, 37.96], dash: '#111827', fill: '#0b0f19', stroke: '#ffffff', speed: 0.015 },
      { region: 'Херсонська область', name: 'Ударний БПЛА ЗСУ', from: [46.76, 32.78], to: [46.52, 33.18], dash: '#22c55e', fill: '#15803d', stroke: '#fde047', speed: 0.017 },
      { region: 'Запорізька область', name: 'Ударний БПЛА ЗСУ', from: [47.64, 35.84], to: [47.20, 35.92], dash: '#22c55e', fill: '#15803d', stroke: '#fde047', speed: 0.017 },
      { region: 'Донецька область', name: 'Ударний БПЛА ЗСУ', from: [48.34, 37.14], to: [48.00, 37.68], dash: '#22c55e', fill: '#15803d', stroke: '#fde047', speed: 0.017 },
      { region: 'Донецька область', name: 'Ударний БПЛА ЗСУ', from: [48.72, 37.66], to: [48.54, 38.08], dash: '#22c55e', fill: '#15803d', stroke: '#fde047', speed: 0.017 },
      { region: 'Луганська область', name: 'Ударний БПЛА ЗСУ', from: [49.08, 37.92], to: [49.20, 38.54], dash: '#22c55e', fill: '#15803d', stroke: '#fde047', speed: 0.017 }
    ].filter((op) => isRegionRed(op.region));

    droneOps.forEach((op, idx) => {
      const deg = calcDeg(op.from, op.to);
      if (op.dash === '#111827') {
        L.polyline([op.from, op.to], {
          color: '#ffffff',
          weight: 3.2,
          opacity: 0.7,
          dashArray: '5 6',
          interactive: false
        }).addTo(combatSimLayer);
      }
      L.polyline([op.from, op.to], {
        color: op.dash === '#111827' ? '#0b0f19' : op.dash,
        weight: op.dash === '#111827' ? 1.5 : 2,
        opacity: op.dash === '#111827' ? 0.95 : 0.75,
        dashArray: '5 6',
        interactive: false
      }).addTo(combatSimLayer);

      const droneMarker = L.marker(op.from, {
        zIndexOffset: 940,
        icon: L.divIcon({
          className: 'combat-icon-box',
          html: `<div class="combat-marker-wrap" style="width:20px;height:20px;"><svg width="18" height="18" viewBox="0 0 24 24" style="transform:rotate(${deg.toFixed(1)}deg)"><path d="M12 1.5L13.3 6.2L21 9.5L19.8 11.4L13.3 9.4L13.1 14.5L18.5 17.6L17.4 19.2L12.9 17.2L12 22.5L11.1 17.2L6.6 19.2L5.5 17.6L10.9 14.5L10.7 9.4L4.2 11.4L3 9.5L10.7 6.2L12 1.5Z" fill="${op.fill}" stroke="${op.stroke}" stroke-width="1.4"/></svg></div>`,
          iconSize: [20, 20],
          iconAnchor: [10, 10]
        })
      })
        .bindPopup(`<strong>🎯 ${op.name}</strong><br><small>${op.region} • Симуляція</small>`)
        .addTo(combatSimLayer);

      activeCombatAnimations.push({
        marker: droneMarker,
        from: op.from,
        to: op.to,
        phase: (idx * 0.35) % 1,
        speed: op.speed
      });
    });

    // 3. Armored tanks maneuvering along frontline sectors (active only while region is RED)
    const tankOps = [
      { region: 'Херсонська область', name: 'Бронегрупа (Херсонський напрямок)', from: [46.74, 33.15], to: [46.68, 32.85] },
      { region: 'Запорізька область', name: 'Танкова група (Оріхівський напрямок)', from: [47.52, 35.68], to: [47.46, 35.88] },
      { region: 'Донецька область', name: 'Танкова група (Покровський напрямок)', from: [48.26, 37.26], to: [48.18, 37.44] },
      { region: 'Донецька область', name: 'Танкова група (Часів Яр)', from: [48.62, 37.76], to: [48.58, 37.92] },
      { region: 'Луганська область', name: 'Танкова група (Кремінна / Сватове)', from: [49.12, 38.02], to: [49.04, 38.22] }
    ].filter((op) => isRegionRed(op.region));

    tankOps.forEach((op, idx) => {
      const deg = calcDeg(op.from, op.to);
      L.polyline([op.from, op.to], {
        color: '#22c55e',
        weight: 1.8,
        opacity: 0.55,
        dashArray: '4 4',
        interactive: false
      }).addTo(combatSimLayer);

      const tankMarker = L.marker(op.from, {
        zIndexOffset: 945,
        icon: L.divIcon({
          className: 'combat-icon-box',
          html: `<div class="combat-marker-wrap"><span class="combat-muzzle-flash" style="animation-delay:${idx * 0.55}s"></span><svg width="26" height="26" viewBox="0 0 24 24" style="transform:rotate(${deg.toFixed(1)}deg)"><rect x="6" y="7" width="3" height="12" rx="1" fill="#16a34a" stroke="#ffffff" stroke-width="0.7"/><rect x="15" y="7" width="3" height="12" rx="1" fill="#16a34a" stroke="#ffffff" stroke-width="0.7"/><rect x="8.5" y="8" width="7" height="10" rx="1.5" fill="#22c55e" stroke="#ffffff" stroke-width="0.8"/><circle cx="12" cy="13" r="2.8" fill="#4ade80" stroke="#0f172a" stroke-width="0.7"/><rect x="11.2" y="2" width="1.6" height="9" rx="0.6" fill="#fde047"/></svg></div>`,
          iconSize: [34, 34],
          iconAnchor: [17, 17]
        })
      })
        .bindPopup(`<strong>🛡️ ${op.name}</strong><br><small>${op.region} • Симуляція</small>`)
        .addTo(combatSimLayer);

      activeCombatAnimations.push({
        marker: tankMarker,
        from: op.from,
        to: op.to,
        phase: (idx * 0.25) % 1,
        speed: 0.006
      });

      const shotTarget = [
        op.to[0] + (op.to[0] - op.from[0]) * 1.4,
        op.to[1] + (op.to[1] - op.from[1]) * 1.4
      ];
      spawnProjectile(op.to, shotTarget, '#fef08a', '#facc15', 0.036, (idx * 0.41) % 1);
    });

    // 4. Occupied territory air defense (Buk & Tor SAMs), tanks, and artillery (Crimea Buks stay stationary)
    const samSystems = [
      { region: 'Автономна Республіка Крим', type: 'buk', name: 'ЗРК «Бук-М2» (Джанкой)', coords: [45.71, 34.39] },
      { region: 'Автономна Республіка Крим', type: 'tor', name: 'ЗРК «Тор-М2» (Євпаторія / Чорноморське)', coords: [45.36, 33.05] },
      { region: 'Автономна Республіка Крим', type: 'buk', name: 'ЗРК «Бук-М3» (Керч / Феодосія)', coords: [45.18, 35.65] },
      { region: 'Херсонська область', type: 'tor', name: 'ЗРК «Тор-М2» (Нова Каховка)', coords: [46.72, 33.39], target: [46.96, 33.15] },
      { region: 'Запорізька область', type: 'buk', name: 'ЗРК «Бук-М2» (Мелітополь)', coords: [46.72, 35.35], target: [47.12, 35.04] },
      { region: 'Запорізька область', type: 'tor', name: 'ЗРК «Тор-М2» (Бердянськ)', coords: [46.80, 37.02], target: [47.12, 36.90] },
      { region: 'Донецька область', type: 'buk', name: 'ЗРК «Бук-М3» (Маріуполь)', coords: [47.12, 37.55], target: [47.48, 37.24] },
      { region: 'Донецька область', type: 'tor', name: 'ЗРК «Тор-М2» (Старобешеве / Амвросіївка)', coords: [47.62, 38.48], target: [47.92, 38.20] },
      { region: 'Луганська область', type: 'buk', name: 'ЗРК «Бук-М2» (Ровеньки / Антрацит)', coords: [48.14, 39.42], target: [48.50, 39.06] }
    ].filter((s) => isRegionRed(s.region));

    samSystems.forEach((sam, idx) => {
      L.circle(sam.coords, {
        radius: sam.type === 'buk' ? 28000 : 18000,
        color: '#38bdf8',
        weight: 1,
        opacity: 0.35,
        fillColor: '#0ea5e9',
        fillOpacity: 0.08,
        dashArray: '4 5',
        interactive: false
      }).addTo(combatSimLayer);

      const canFire = Boolean(sam.target && sam.region !== 'Автономна Республіка Крим');
      const flipBuk = canFire && sam.type === 'buk' && sam.target[1] < sam.coords[1] ? ' style="transform:scaleX(-1)"' : '';
      const samSvg = sam.type === 'buk'
        ? `<svg width="28" height="28" viewBox="0 0 28 28"${flipBuk}><rect x="3" y="18" width="22" height="5.5" rx="2.5" fill="#1e293b" stroke="#38bdf8" stroke-width="1.2"/><circle cx="7" cy="20.8" r="1.3" fill="#94a3b8"/><circle cx="11.5" cy="20.8" r="1.3" fill="#94a3b8"/><circle cx="16.5" cy="20.8" r="1.3" fill="#94a3b8"/><circle cx="21" cy="20.8" r="1.3" fill="#94a3b8"/><path d="M5 18L7.5 14H20L22.5 18Z" fill="#0f172a" stroke="#ffffff" stroke-width="0.9"/><path d="M18.5 14C20.5 13 21.5 11.5 21 10" stroke="#38bdf8" stroke-width="1.4" stroke-linecap="round" fill="none"/><path d="M7.5 14L13.5 4.2L14.8 4.8L9.2 14.5Z" fill="#fde047" stroke="#0f172a" stroke-width="0.5"/><path d="M11 14L17 4.2L18.3 4.8L12.7 14.5Z" fill="#f8fafc" stroke="#0f172a" stroke-width="0.5"/><path d="M14.5 14L20.5 4.2L21.8 4.8L16.2 14.5Z" fill="#fde047" stroke="#0f172a" stroke-width="0.5"/></svg>`
        : `<svg width="28" height="28" viewBox="0 0 28 28"><rect x="3.5" y="18.5" width="21" height="5" rx="2.5" fill="#1e293b" stroke="#38bdf8" stroke-width="1.2"/><circle cx="7.5" cy="21" r="1.2" fill="#94a3b8"/><circle cx="11.8" cy="21" r="1.2" fill="#94a3b8"/><circle cx="16.2" cy="21" r="1.2" fill="#94a3b8"/><circle cx="20.5" cy="21" r="1.2" fill="#94a3b8"/><rect x="7" y="10" width="14" height="8.5" rx="1.5" fill="#0f172a" stroke="#ffffff" stroke-width="1"/><rect x="10.5" y="11.5" width="7" height="4" rx="0.6" fill="#334155" stroke="#38bdf8" stroke-width="0.7"/><path d="M9 10V6.5C11.5 4.2 16.5 4.2 19 6.5V10" stroke="#38bdf8" stroke-width="1.8" fill="none" stroke-linecap="round"/><circle cx="21" cy="11.5" r="1.6" fill="#fde047" stroke="#0f172a" stroke-width="0.6"/></svg>`;

      const flashHtml = canFire ? `<span class="combat-muzzle-flash" style="animation-delay:${idx * 0.5}s"></span>` : '';
      L.marker(sam.coords, {
        zIndexOffset: 948,
        icon: L.divIcon({
          className: 'combat-icon-box',
          html: `<div class="combat-marker-wrap">${flashHtml}${samSvg}</div>`,
          iconSize: [28, 28],
          iconAnchor: [14, 14]
        })
      })
        .bindPopup(`<strong>📡 ${sam.name}</strong><br><small>${sam.region} • ППО ТОТ (симуляція)</small>`)
        .addTo(combatSimLayer);

      if (canFire) {
        spawnProjectile(sam.coords, sam.target, '#e0f2fe', '#38bdf8', 0.028, (idx * 0.35) % 1, '#38bdf8');
      }
    });

    // 4b. Occupied territory tanks & artillery positions (with live firing)
    const occupiedArmor = [
      { region: 'Херсонська область', name: 'Танкова колона ТОТ (Олешки)', from: [46.58, 32.80], to: [46.53, 33.04], target: [46.66, 32.68] },
      { region: 'Запорізька область', name: 'Танки ТОТ (Токмак — Пологи)', from: [47.25, 35.72], to: [47.42, 36.12], target: [47.56, 35.84] },
      { region: 'Донецька область', name: 'Танки ТОТ (Волноваха — Докучаєвськ)', from: [47.62, 37.50], to: [47.78, 37.68], target: [47.92, 37.38] },
      { region: 'Луганська область', name: 'Танки ТОТ (Сватове — Старобільськ)', from: [49.38, 38.22], to: [49.28, 38.68], target: [49.36, 37.98] }
    ].filter((op) => isRegionRed(op.region));

    occupiedArmor.forEach((op, idx) => {
      const deg = calcDeg(op.from, op.to);
      const marker = L.marker(op.from, {
        zIndexOffset: 938,
        icon: L.divIcon({
          className: 'combat-icon-box',
          html: `<div class="combat-marker-wrap"><span class="combat-muzzle-flash" style="animation-delay:${idx * 0.45}s"></span><svg width="24" height="24" viewBox="0 0 24 24" style="transform:rotate(${deg.toFixed(1)}deg)"><rect x="6" y="7" width="3" height="12" rx="1" fill="#7f1d1d" stroke="#ffffff" stroke-width="0.8"/><rect x="15" y="7" width="3" height="12" rx="1" fill="#7f1d1d" stroke="#ffffff" stroke-width="0.8"/><rect x="8.5" y="8" width="7" height="10" rx="1.5" fill="#dc2626" stroke="#ffffff" stroke-width="0.9"/><circle cx="12" cy="13" r="2.6" fill="#991b1b" stroke="#ffffff" stroke-width="0.7"/><rect x="11.2" y="2" width="1.6" height="9" rx="0.6" fill="#fca5a5"/></svg></div>`,
          iconSize: [28, 28],
          iconAnchor: [14, 14]
        })
      })
        .bindPopup(`<strong>🪖 ${op.name}</strong><br><small>${op.region} • Техніка ТОТ (симуляція)</small>`)
        .addTo(combatSimLayer);

      activeCombatAnimations.push({
        marker,
        from: op.from,
        to: op.to,
        phase: (idx * 0.37) % 1,
        speed: 0.004
      });

      spawnProjectile(op.from, op.target, '#fca5a5', '#ef4444', 0.034, (idx * 0.47) % 1);
    });

    const occupiedGuns = [
      { region: 'Херсонська область', name: 'Артилерія ТОТ (Гола Пристань)', gun: [46.51, 32.56], target: [46.63, 32.63] },
      { region: 'Запорізька область', name: 'САУ ТОТ (Василівка)', gun: [47.42, 35.29], target: [47.55, 35.56] },
      { region: 'Донецька область', name: 'Артилерія ТОТ (Горлівка)', gun: [48.32, 38.05], target: [48.38, 37.75] },
      { region: 'Луганська область', name: 'Артилерія ТОТ (Первомайськ)', gun: [48.64, 38.55], target: [48.72, 38.22] }
    ].filter((op) => isRegionRed(op.region));

    occupiedGuns.forEach((op, idx) => {
      const deg = calcDeg(op.gun, op.target);
      L.marker(op.gun, {
        zIndexOffset: 936,
        icon: L.divIcon({
          className: 'combat-icon-box',
          html: `<div class="combat-marker-wrap"><span class="combat-muzzle-flash" style="animation-delay:${idx * 0.6}s"></span><svg width="22" height="22" viewBox="0 0 24 24" style="transform:rotate(${deg.toFixed(1)}deg)"><path d="M11 2.5H13V12H11V2.5Z" fill="#fca5a5" stroke="#0f172a" stroke-width="0.9"/><circle cx="12" cy="15" r="4" fill="#b91c1c" stroke="#ffffff" stroke-width="1"/><path d="M6 19.5L10 16M18 19.5L14 16" stroke="#fecaca" stroke-width="1.8" stroke-linecap="round"/></svg></div>`,
          iconSize: [28, 28],
          iconAnchor: [14, 14]
        })
      })
        .bindPopup(`<strong>💥 ${op.name}</strong><br><small>${op.region} • Артилерія ТОТ (симуляція)</small>`)
        .addTo(combatSimLayer);

      spawnProjectile(op.gun, op.target, '#fecaca', '#ef4444', 0.032, (idx * 0.31) % 1, '#f87171');
    });

    // 5. Organic fireball + smoke explosions along frontline hotspots (active only while region is RED)
    const explosions = [
      { region: 'Херсонська область', coords: [46.62, 32.82], delay: '0.5s' },
      { region: 'Херсонська область', coords: [46.79, 33.48], delay: '1.8s' },
      { region: 'Запорізька область', coords: [47.45, 35.84], delay: '0s' },
      { region: 'Запорізька область', coords: [47.62, 36.26], delay: '1.4s' },
      { region: 'Донецька область', coords: [48.18, 37.42], delay: '0.6s' },
      { region: 'Донецька область', coords: [48.39, 37.82], delay: '2.1s' },
      { region: 'Донецька область', coords: [48.57, 37.86], delay: '3.0s' },
      { region: 'Луганська область', coords: [49.02, 38.18], delay: '1.1s' },
      { region: 'Луганська область', coords: [49.36, 38.14], delay: '2.6s' }
    ].filter((exp) => isRegionRed(exp.region));

    explosions.forEach((exp) => {
      L.marker(exp.coords, {
        zIndexOffset: 935,
        icon: L.divIcon({
          className: 'combat-icon-box',
          html: `<div class="combat-explosion-wrap"><span class="combat-explosion-smoke" style="animation-delay:${exp.delay}"></span><span class="combat-explosion-wave" style="animation-delay:${exp.delay}"></span><span class="combat-explosion-fireball" style="animation-delay:${exp.delay}"></span></div>`,
          iconSize: [48, 48],
          iconAnchor: [24, 24]
        })
      })
        .bindPopup(`<strong>💥 Вибух / бойове зіткнення</strong><br><small>${exp.region} • Симуляція</small>`)
        .addTo(combatSimLayer);
    });

    if (activeCombatAnimations.length) {
      combatAnimTimer = setInterval(() => {
        activeCombatAnimations.forEach((item) => {
          item.phase = (item.phase + item.speed) % 1;
          const lat = item.from[0] + (item.to[0] - item.from[0]) * item.phase;
          const lng = item.from[1] + (item.to[1] - item.from[1]) * item.phase;
          item.marker.setLatLng([lat, lng]);
        });
      }, 60);
    }
  }

  const toggleThreatsEl = document.getElementById('toggleThreats');
  if (toggleThreatsEl) {
    toggleThreatsEl.addEventListener('click', (e) => {
      e.stopPropagation();
    });
    toggleThreatsEl.addEventListener('change', () => {
      showThreats = toggleThreatsEl.checked;
      renderThreats();
    });
  }

  const toggleFrontlineEl = document.getElementById('toggleFrontline');
  if (toggleFrontlineEl) {
    toggleFrontlineEl.addEventListener('click', (e) => {
      e.stopPropagation();
    });
    toggleFrontlineEl.addEventListener('change', () => {
      showFrontline = toggleFrontlineEl.checked;
      renderFrontlineLine();
    });
  }

  const toggleForecastEl = document.getElementById('toggleForecast');
  if (toggleForecastEl) {
    toggleForecastEl.addEventListener('click', (e) => {
      e.stopPropagation();
    });
    toggleForecastEl.addEventListener('change', () => {
      showForecast = toggleForecastEl.checked;
      if (!showForecast && activeLegendDetail === 'forecast') {
        activeLegendDetail = null;
        renderLegendDetailPanel();
      }
      updateLegendCounts();
    });
  }

  document.querySelectorAll('[data-legend-action]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const action = btn.getAttribute('data-legend-action');
      if (!action) return;
      activeLegendDetail = (activeLegendDetail === action) ? null : action;
      if (activeLegendDetail && mapExtraDetailsEl && !mapExtraDetailsEl.hidden) {
        mapExtraDetailsEl.hidden = true;
        if (btnToggleMapDetails) {
          btnToggleMapDetails.setAttribute('aria-expanded', 'false');
          btnToggleMapDetails.classList.remove('is-open');
        }
      }
      renderLegendDetailPanel();
    });
  });

  const btnToggleMapDetails = document.getElementById('btnToggleMapDetails');
  const mapExtraDetailsEl = document.getElementById('mapExtraDetails');
  if (btnToggleMapDetails && mapExtraDetailsEl) {
    btnToggleMapDetails.addEventListener('click', () => {
      const nextOpen = mapExtraDetailsEl.hidden;
      if (nextOpen && activeLegendDetail) {
        activeLegendDetail = null;
        renderLegendDetailPanel();
      }
      mapExtraDetailsEl.hidden = !nextOpen;
      document.body.classList.toggle('kray-legend-bubble-open', Boolean(nextOpen || activeLegendDetail));
      if (nextOpen) positionFullscreenBubble(mapExtraDetailsEl, btnToggleMapDetails);
      btnToggleMapDetails.setAttribute('aria-expanded', String(nextOpen));
      btnToggleMapDetails.classList.toggle('is-open', nextOpen);
    });
  }

  const mapPanelEl = document.getElementById('mapPanel');
  const btnFullscreen = document.getElementById('btnMapFullscreen');
  const setMapFullscreen = (on) => {
    if (!mapPanelEl || !btnFullscreen) return;
    mapPanelEl.classList.toggle('is-fullscreen', on);
    document.body.classList.toggle('kray-map-fullscreen', on);
    document.body.style.overflow = on ? 'hidden' : '';
    const exitLabel = lang === 'en' ? 'Exit' : lang === 'ru' ? 'Свернуть' : 'Згорнути';
    btnFullscreen.textContent = on ? `✕ ${exitLabel}` : '⛶';
    const titleText = on
      ? (lang === 'en' ? 'Exit fullscreen' : lang === 'ru' ? 'Свернуть карту' : 'Згорнути карту')
      : (lang === 'en' ? 'Fullscreen map' : lang === 'ru' ? 'На весь экран' : 'На весь екран');
    btnFullscreen.title = titleText;
    btnFullscreen.setAttribute('aria-label', titleText);
    if (map) {
      setTimeout(() => {
        map.invalidateSize();
        const legendPanelEl = document.getElementById('legendDetailPanel');
        if (legendPanelEl && !legendPanelEl.hidden) {
          const activeBtn = activeLegendDetail ? document.querySelector(`[data-legend-action="${activeLegendDetail}"]`) : null;
          positionFullscreenBubble(legendPanelEl, activeBtn);
        }
        if (mapExtraDetailsEl && !mapExtraDetailsEl.hidden) positionFullscreenBubble(mapExtraDetailsEl, btnToggleMapDetails);
      }, 60);
    }
  };
  if (btnFullscreen && mapPanelEl) {
    btnFullscreen.addEventListener('click', () => {
      setMapFullscreen(!mapPanelEl.classList.contains('is-fullscreen'));
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mapPanelEl.classList.contains('is-fullscreen')) {
        setMapFullscreen(false);
      }
    });
  }

  const CITY_TO_OBLAST = {
    'Київ': 'м. Київ',
    'Дніпро': 'Дніпропетровська область',
    'Харків': 'Харківська область',
    'Одеса': 'Одеська область',
    'Львів': 'Львівська область',
    'Запоріжжя': 'Запорізька область',
    'Вінниця': 'Вінницька область',
    'Полтава': 'Полтавська область',
    'Чернігів': 'Чернігівська область',
    'Черкаси': 'Черкаська область',
    'Житомир': 'Житомирська область',
    'Суми': 'Сумська область',
    'Хмельницький': 'Хмельницька область',
    'Рівне': 'Рівненська область',
    'Івано-Франківськ': 'Івано-Франківська область',
    'Тернопіль': 'Тернопільська область',
    'Луцьк': 'Волинська область',
    'Ужгород': 'Закарпатська область',
    'Чернівці': 'Чернівецька область',
    'Кропивницький': 'Кіровоградська область',
    'Миколаїв': 'Миколаївська область',
    'Херсон': 'Херсонська область',
    'Донецьк': 'Донецька область',
    'Луганськ': 'Луганська область',
    'Сімферополь': 'Автономна Республіка Крим'
  };

  let activeChatRegion = 'Дніпропетровська область';

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  let chatSoundEnabled = true;
  let alertSirenEnabled = false;
  let isRegionResolved = false;
  let prevMonitoredRegionStatus = null;
  let sharedAudioCtx = null;
  const lastKnownPostKeyByRegion = {};
  const seenPostKeysByRegion = {};
  let sessionUnreadCount = 0;

  const announcedThreatKeys = new Set();
  let lastAlertSpeechAt = 0;

  function buildRegionAlertMessage(region, regInfo) {
    if (!region) return 'Голосове оповіщення тривоги увімкнено.';
    const st = regInfo && regInfo.status ? regInfo.status : 'green';
    const reasonText = getAlertReasonSpeech(region, regInfo);
    if (st === 'red') {
      return `Увага! Повітряна тривога! Червоний рівень! ${region}. Пройдіть в укриття. ${reasonText}`;
    }
    if (st === 'yellow') {
      return `Увага! Повітряна тривога! Жовтий рівень! ${region}. ${reasonText}`;
    }
    const activeThreat = [...latestThreats, ...chatThreats].find((t) => t && t.oblast === region);
    if (activeThreat) {
      if (activeThreat.kind === 'ballistic') return `Увага! Загроза балістики! ${region}. Негайно в укриття!`;
      if (activeThreat.kind === 'missile') return `Увага! Зафіксовано ракету! ${region}. Пройдіть в укриття!`;
      if (activeThreat.kind === 'banderol') return `Увага! Зафіксовано Бандероль! ${region}. Пройдіть в укриття!`;
      if (activeThreat.kind === 'kab') return `Увага! Загроза керованих авіабомб! ${region}.`;
      if (activeThreat.kind === 'jet_drone') return `Увага! Реактивний безпілотник! ${region}.`;
      if (activeThreat.kind === 'drone') return `Увага! Ударний безпілотник! ${region}.`;
    }
    return `Голосове оповіщення тривоги увімкнено. ${region}. Тривоги немає.`;
  }

  function getAlertReasonSpeech(region, regInfo) {
    const allThreats = [...latestThreats, ...chatThreats];
    const matching = allThreats.filter((t) => t && t.oblast === region);
    if (matching.length > 0) {
      const kinds = new Set(matching.map((t) => t.kind));
      const parts = [];
      if (kinds.has('ballistic')) parts.push('Причина: загроза балістичного удару');
      else if (kinds.has('missile')) parts.push('Причина: загроза ракетного удару');
      else if (kinds.has('banderol')) parts.push('Причина: загроза удару Бандероль');
      else if (kinds.has('kab')) parts.push('Причина: загроза керованих авіабомб');
      else if (kinds.has('jet_drone')) parts.push('Причина: загроза реактивних безпілотників');
      else if (kinds.has('drone')) parts.push('Причина: загроза ударних безпілотників');
      else if (kinds.has('recon')) parts.push('Причина: розвідувальний безпілотник');
      else if (kinds.has('ppo')) parts.push('Причина: робота протиповітряної оборони');
      else if (kinds.has('explosion')) parts.push('Причина: зафіксовано вибухи');
      if (parts.length > 0) return `${parts[0]}.`;
    }
    if (regInfo && Array.isArray(regInfo.activeDistricts) && regInfo.activeDistricts.length > 0 && regInfo.status === 'yellow') {
      return `Причина: небезпека у ${regInfo.activeDistricts.slice(0, 2).join(', ')}.`;
    }
    return 'Причина: повітряна небезпека.';
  }

  const alertSpeechAudio = typeof Audio !== 'undefined' ? new Audio() : null;
  let alertSpeechTimer = null;

  function stopAlertSpeech() {
    if (alertSpeechTimer) {
      clearTimeout(alertSpeechTimer);
      alertSpeechTimer = null;
    }
    if (alertSpeechAudio) {
      try {
        alertSpeechAudio.pause();
        alertSpeechAudio.removeAttribute('src');
        alertSpeechAudio.load();
      } catch {}
    }
    if ('speechSynthesis' in window) {
      try { window.speechSynthesis.cancel(); } catch {}
    }
  }

  function unlockAlertSpeechAudio() {
    if (!alertSpeechAudio) return;
    try {
      alertSpeechAudio.src = 'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';
      alertSpeechAudio.volume = 0;
      const p = alertSpeechAudio.play();
      if (p && typeof p.then === 'function') {
        p.then(() => {
          alertSpeechAudio.pause();
          alertSpeechAudio.volume = 1;
        }).catch(() => {
          alertSpeechAudio.volume = 1;
        });
      }
    } catch {}
  }

  function speakUkrainianAlertFallback(text) {
    try {
      if (!('speechSynthesis' in window) || !text) return;
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = 'uk-UA';
      utter.rate = 0.96;
      utter.pitch = 1.06;
      const voices = window.speechSynthesis.getVoices ? window.speechSynthesis.getVoices() : [];
      const ukVoices = voices.filter((v) => /^uk/i.test(v.lang || '') || /ukrain/i.test(v.name || ''));
      const femaleRe = /lesya|olena|natalia|yulia|polina|mariya|female|woman|жіноч|леся|олена|наталія|юлія|поліна|google українська/i;
      const maleRe = /ostap|maksym|dmytro|andriy|male|man|чоловіч|остап|максим|дмитро/i;
      const ukVoice =
        ukVoices.find((v) => femaleRe.test(v.name || '')) ||
        ukVoices.find((v) => !maleRe.test(v.name || '')) ||
        ukVoices[0];
      if (ukVoice) utter.voice = ukVoice;
      window.speechSynthesis.speak(utter);
    } catch {}
  }

  function speakUkrainianAlert(text) {
    try {
      if (!text) return;
      stopAlertSpeech();
      if (!alertSpeechAudio) {
        speakUkrainianAlertFallback(text);
        return;
      }
      alertSpeechAudio.volume = 1;
      alertSpeechAudio.src = `/api/tts-alert?text=${encodeURIComponent(text)}&voice=natural`;
      const playPromise = alertSpeechAudio.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          speakUkrainianAlertFallback(text);
        });
      }
    } catch {
      speakUkrainianAlertFallback(text);
    }
  }

  function playAirRaidSirenSound(shortPreview) {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      if (!sharedAudioCtx) sharedAudioCtx = new AudioCtx();
      if (sharedAudioCtx.state === 'suspended') sharedAudioCtx.resume();
      const now = sharedAudioCtx.currentTime;
      const dur = shortPreview ? 0.9 : 2.6;
      const osc = sharedAudioCtx.createOscillator();
      const gain = sharedAudioCtx.createGain();
      osc.type = 'sawtooth';
      const filter = sharedAudioCtx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1100, now);

      osc.frequency.setValueAtTime(320, now);
      osc.frequency.exponentialRampToValueAtTime(680, now + dur * 0.45);
      osc.frequency.exponentialRampToValueAtTime(310, now + dur);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.11, now + 0.15);
      gain.gain.setValueAtTime(0.11, now + dur - 0.2);
      gain.gain.exponentialRampToValueAtTime(0.001, now + dur);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(sharedAudioCtx.destination);
      osc.start(now);
      osc.stop(now + dur + 0.05);
    } catch {}
  }

  function playAllClearSound() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      if (!sharedAudioCtx) sharedAudioCtx = new AudioCtx();
      if (sharedAudioCtx.state === 'suspended') sharedAudioCtx.resume();
      const now = sharedAudioCtx.currentTime;
      [660, 520].forEach((freq, i) => {
        const osc = sharedAudioCtx.createOscillator();
        const gain = sharedAudioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + i * 0.16);
        gain.gain.setValueAtTime(0.001, now + i * 0.16);
        gain.gain.linearRampToValueAtTime(0.09, now + i * 0.16 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.16 + 0.25);
        osc.connect(gain);
        gain.connect(sharedAudioCtx.destination);
        osc.start(now + i * 0.16);
        osc.stop(now + i * 0.16 + 0.28);
      });
    } catch {}
  }

  function updateRadarUnreadBadge() {
    const unreadEl = document.getElementById('regionChatUnreadBadge');
    if (!unreadEl) return;
    if (sessionUnreadCount > 0) {
      unreadEl.textContent = sessionUnreadCount > 99 ? '99+' : String(sessionUnreadCount);
      unreadEl.hidden = false;
    } else {
      unreadEl.textContent = '0';
      unreadEl.hidden = true;
    }
  }

  function unlockChatAudio() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      if (!sharedAudioCtx) sharedAudioCtx = new AudioCtx();
      if (sharedAudioCtx.state === 'suspended') sharedAudioCtx.resume();
    } catch {}
  }

  function playChatNotifySound() {
    if (!chatSoundEnabled) return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      if (!sharedAudioCtx) sharedAudioCtx = new AudioCtx();
      if (sharedAudioCtx.state === 'suspended') sharedAudioCtx.resume();
      const now = sharedAudioCtx.currentTime;

      // Classic QIP / ICQ incoming message ("Uh-oh!" / crisp double bubble pop)
      const tones = [
        { start: 0.0, dur: 0.09, fStart: 370, fPeak: 540, fEnd: 510, vol: 0.12 },
        { start: 0.115, dur: 0.145, fStart: 480, fPeak: 780, fEnd: 690, vol: 0.14 }
      ];

      tones.forEach((t) => {
        const osc = sharedAudioCtx.createOscillator();
        const subOsc = sharedAudioCtx.createOscillator();
        const filter = sharedAudioCtx.createBiquadFilter();
        const gain = sharedAudioCtx.createGain();

        osc.type = 'triangle';
        subOsc.type = 'sine';
        osc.frequency.setValueAtTime(t.fStart, now + t.start);
        osc.frequency.exponentialRampToValueAtTime(t.fPeak, now + t.start + t.dur * 0.45);
        osc.frequency.exponentialRampToValueAtTime(t.fEnd, now + t.start + t.dur);

        subOsc.frequency.setValueAtTime(t.fStart * 0.5, now + t.start);
        subOsc.frequency.exponentialRampToValueAtTime(t.fPeak * 0.5, now + t.start + t.dur * 0.45);
        subOsc.frequency.exponentialRampToValueAtTime(t.fEnd * 0.5, now + t.start + t.dur);

        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(1900, now + t.start);
        filter.Q.setValueAtTime(2.5, now + t.start);

        gain.gain.setValueAtTime(0.001, now + t.start);
        gain.gain.linearRampToValueAtTime(t.vol, now + t.start + 0.014);
        gain.gain.exponentialRampToValueAtTime(0.001, now + t.start + t.dur);

        osc.connect(filter);
        subOsc.connect(filter);
        filter.connect(gain);
        gain.connect(sharedAudioCtx.destination);

        osc.start(now + t.start);
        subOsc.start(now + t.start);
        osc.stop(now + t.start + t.dur + 0.015);
        subOsc.stop(now + t.start + t.dur + 0.015);
      });
    } catch {}
  }

  function formatChatTime(isoStr) {
    try {
      const d = new Date(isoStr);
      if (isNaN(d.getTime())) return '';
      return d.toLocaleString('uk-UA', {
        day: '2-digit',
        month: '2-digit',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch {
      return '';
    }
  }

  function hasBankCardNumber(raw) {
    if (!raw) return false;
    return /(?<!\d)\d{4}(?:[\s\u00A0\-–—.]?\d{4}){3}(?!\d)|(?<!\d)\d{4}[\s\u00A0\-–—.]\d{4}[\s\u00A0\-–—.]\*{4}[\s\u00A0\-–—.]\d{4}(?!\d)/.test(String(raw));
  }

  function sanitizeChatText(raw) {
    if (!raw || hasBankCardNumber(raw)) return '';
    if (/(?:казино|1xbet|favbet|cosmolot|pin[\s-]?up|ставки|фріспін|фриспин|крипт\p{L}*|usdt|binance|розіграш|розыгрыш|заробіток|заработок|реклам[аиу]|монобанк|приват24|банка\s+моно|send\.monobank)/iu.test(String(raw))) return '';
    if (/(?:^|[^\p{L}])(?:ху[йяеёию]|пизд|блят|бляд|єбат|ебат|ебан|їбат|сука|нахуй|заєбал|заебал|підар|пидар)(?:[^\p{L}]|$)/iu.test(String(raw))) return '';
    const lines = String(raw)
      .split(/\r?\n/)
      .map((line) => {
        const s = line
          .replace(/https?:\/\/[^\s)]+/gi, '')
          .replace(/(?:^|\s)www\.[^\s)]+/gi, '')
          .replace(/(?:^|\s)(?:t\.me|telegram\.me)\/[^\s)]+/gi, '')
          .replace(/\b[a-z0-9][a-z0-9-]*\.(?:com|net|org|ua|me|io|info|co|gg|tv|app|xyz|online|site|club|news|live)(?:\/[^\s)]*)?/gi, '')
          .replace(/@[A-Za-z0-9_]{3,}/g, '')
          .replace(/[•|·\-—–→ℹ️🤙✈️📲📢🔗]*\s*(?:Alerts\s*Live|Зворотн[іи]й\s*зв[’'`]?язок|Обратная\s*связь|Підписатис[яь]|Подписаться|Надіслати\s*новин[уи]|Прислать\s*новост[ьи]|Є\s*інформація\s*\/\s*фото\s*\/\s*відео[^.!?\n]*|пишіть\s*:?)\s*/gi, ' ')
          .replace(/\s{2,}/g, ' ')
          .trim();
        if (!/[\p{L}\p{N}]/u.test(s)) return '';
        return s;
      })
      .filter(Boolean);
    return lines.join('\n').trim();
  }

  const SUMMARY_KIND_LABELS = {
    drone: { uk: 'БПЛА (Shahed)', ru: 'БПЛА (Шахед)', en: 'UAV (Shahed)' },
    jet_drone: { uk: 'Реактивний БПЛА', ru: 'Реактивный БПЛА', en: 'Jet UAV' },
    missile: { uk: 'Крилата ракета', ru: 'Крылатая ракета', en: 'Cruise missile' },
    ballistic: { uk: 'Балістична загроза', ru: 'Баллистическая угроза', en: 'Ballistic threat' },
    banderol: { uk: 'БПЛА «Бандероль»', ru: 'БПЛА «Бандероль»', en: 'Banderol UAV' },
    kab: { uk: 'КАБ', ru: 'КАБ', en: 'Guided bomb (KAB)' },
    jet_kab: { uk: 'Реактивний КАБ', ru: 'Реактивный КАБ', en: 'Jet KAB' },
    recon: { uk: 'Розвідувальний БПЛА', ru: 'Разведывательный БПЛА', en: 'Recon UAV' },
    ppo: { uk: 'Робота ППО', ru: 'Работа ПВО', en: 'Air defense active' },
    explosion: { uk: 'Повідомлення про вибух', ru: 'Сообщение о взрыве', en: 'Explosion report' },
    all_clear: { uk: 'Спокійно / чисто', ru: 'Спокойно / чисто', en: 'Area clear' },
  };

  function getSummaryKindLabel(kind) {
    const entry = SUMMARY_KIND_LABELS[kind] || { uk: 'Оперативне зведення', ru: 'Оперативная сводка', en: 'Live update' };
    return lang === 'en' ? entry.en : (lang === 'ru' ? entry.ru : entry.uk);
  }

  function normalizeRegionKey(reg) {
    if (reg === 'АР Крим') return 'Автономна Республіка Крим';
    if (reg === 'Севастополь') return 'м. Севастополь';
    return reg;
  }

  function renderSummaryStatusBanner(region) {
    const regKey = normalizeRegionKey(region);
    const info = latestAlerts && latestAlerts.regions
      ? (latestAlerts.regions[regKey] || latestAlerts.regions[region] || null)
      : null;
    const status = info ? (info.status || (info.alertNow ? 'red' : 'green')) : 'green';
    const isEn = lang === 'en';
    const isRu = lang === 'ru';
    let cls = 'is-green';
    let txt = isEn ? 'No air raid alert' : (isRu ? 'Тревоги нет' : 'Тривоги немає');
    let dot = '🟢';
    if (status === 'red') {
      cls = 'is-red'; dot = '🔴';
      txt = isEn ? 'Air raid alert active' : (isRu ? 'Воздушная тревога' : 'Повітряна тривога');
    } else if (status === 'yellow' || status === 'partial') {
      cls = 'is-yellow'; dot = '🟡';
      txt = isEn ? 'Partial alert (districts)' : (isRu ? 'Частичная тревога (районы)' : 'Часткова тривога (райони)');
    }
    return `<div class="region-summary-status ${cls}"><span>${dot}</span><span>${escapeHtml(txt)}</span></div>`;
  }

  async function loadRegionThreats(region, forceIncludePosts) {
    const channelsEl = document.getElementById('regionChatChannels');
    const feedEl = document.getElementById('regionChatFeed');
    const badgeEl = document.getElementById('regionChatBadge');
    const selectEl = document.getElementById('regionChatSelect');
    const chatCardEl = document.getElementById('regionChatCard');
    if (!feedEl || !channelsEl) return;

    const isOpen = forceIncludePosts === true || Boolean(chatCardEl && chatCardEl.classList.contains('is-open'));
    const regKey = normalizeRegionKey(region);
    activeChatRegion = regKey;
    if (badgeEl) badgeEl.textContent = regKey === 'Автономна Республіка Крим' ? 'АР Крим' : regKey;
    const launcherBadgeEl = document.getElementById('regionChatLauncherBadge');
    if (launcherBadgeEl) launcherBadgeEl.textContent = regKey.replace(' область', '').replace('Автономна Республіка Крим', 'АР Крим');
    if (selectEl && selectEl.value !== regKey) selectEl.value = regKey;

    try {
      const resp = await fetch(`/api/region-threats?region=${encodeURIComponent(region)}&posts=${isOpen ? '1' : '0'}`);
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      const data = await resp.json();
      chatThreats = Array.isArray(data.threats) ? data.threats : [];
      renderMapAndList();
      renderThreats();

      channelsEl.innerHTML = '';
      channelsEl.hidden = true;

      // Track unread badge & alert chime from lightweight metadata keys even while chat is closed
      const metaKeys = Array.isArray(data.postKeys) ? data.postKeys : [];
      const newestKey = String(data.latestPostTs || metaKeys[0] || '');
      const prevKey = lastKnownPostKeyByRegion[region];
      const knownSet = seenPostKeysByRegion[region];
      if (metaKeys.length) {
        if (!knownSet) {
          seenPostKeysByRegion[region] = new Set(metaKeys);
        } else {
          let added = 0;
          metaKeys.forEach((k) => {
            if (!knownSet.has(k)) {
              knownSet.add(k);
              added += 1;
            }
          });
          if (added > 0 && !isOpen) {
            sessionUnreadCount += added;
            updateRadarUnreadBadge();
          }
        }
      }
      if (newestKey && prevKey && prevKey !== newestKey) {
        playChatNotifySound();
      }
      if (newestKey) lastKnownPostKeyByRegion[region] = newestKey;

      // Keep DOM empty while the popup is closed
      if (!isOpen) {
        feedEl.innerHTML = '';
        return;
      }

      const statusHtml = renderSummaryStatusBanner(region);
      const summaries = Array.isArray(data.summaries) ? data.summaries : [];
      if (!summaries.length) {
        const emptyTxt = lang === 'en'
          ? 'No active structured updates in the last 3 hours.'
          : (lang === 'ru' ? 'За последние 3 часа новых оперативных сводок нет.' : 'За останні 3 години нових оперативних зведень немає.');
        feedEl.innerHTML = `${statusHtml}<div class="loading-placeholder">${escapeHtml(emptyTxt)}</div>`;
        return;
      }

      const cntUnit = lang === 'en' ? 'x' : (lang === 'ru' ? ' ед.' : ' од.');
      const orbitTxt = lang === 'en' ? 'circling' : (lang === 'ru' ? 'маневрирует' : 'кружляє');
      feedEl.innerHTML = statusHtml + summaries
        .map((s) => {
          const kind = String(s.kind || 'drone');
          const iconSvg = (kind !== 'all_clear' && typeof window.getThreatIconSvg === 'function')
            ? window.getThreatIconSvg(kind, 16, '', true)
            : '<span aria-hidden="true">✅</span>';
          const countBadge = s.count > 1 ? `<span class="region-summary-count">${escapeHtml(String(s.count))}${cntUnit}</span>` : '';
          const orbitTag = s.orbit ? ` · ${orbitTxt}` : '';
          return `
          <article class="region-chat-post region-summary-card is-kind-${escapeHtml(kind)}" data-nosnippet>
            <div class="region-chat-post-meta region-summary-head">
              <span class="region-summary-kind">${iconSvg}<span>${escapeHtml(getSummaryKindLabel(kind))}</span>${countBadge}</span>
            </div>
            <div class="region-summary-loc">${escapeHtml(s.label || region.replace(' область', ''))}${escapeHtml(orbitTag)}</div>
            <div class="region-summary-foot">
              <span class="region-chat-post-time">${escapeHtml(formatChatTime(s.publishedAt))}</span>
            </div>
          </article>`;
        })
        .join('');
    } catch (err) {
      console.error('Failed to load regional threats summary:', err);
      if (isOpen) {
        feedEl.innerHTML = '<div class="loading-placeholder">Не вдалося завантажити зведення регіону.</div>';
      }
    }
  }

  async function initRegionChat() {
    const selectEl = document.getElementById('regionChatSelect');
    const methodEl = document.getElementById('regionChatMethod');
    const btnGeo = document.getElementById('btnDetectGeo');
    const chatCardEl = document.getElementById('regionChatCard');
    const btnToggle = document.getElementById('btnRegionChatToggle');
    const btnClose = document.getElementById('btnCloseRegionChat');
    const btnSound = document.getElementById('btnChatSound');
    if (!selectEl) return;

    document.addEventListener('pointerdown', unlockChatAudio, { once: true });

    if (btnSound) {
      btnSound.addEventListener('click', () => {
        unlockChatAudio();
        chatSoundEnabled = !chatSoundEnabled;
        btnSound.textContent = chatSoundEnabled ? '🔊' : '🔇';
        btnSound.title = chatSoundEnabled ? 'Звук нових повідомлень увімкнено' : 'Звук нових повідомлень вимкнено';
        if (chatSoundEnabled) playChatNotifySound();
      });
    }

    const setChatOpen = (open) => {
      if (!chatCardEl || !btnToggle) return;
      const feedEl = document.getElementById('regionChatFeed');
      chatCardEl.classList.toggle('is-open', open);
      chatCardEl.setAttribute('aria-hidden', String(!open));
      chatCardEl.inert = !open;
      btnToggle.classList.toggle('is-hidden', open);
      btnToggle.setAttribute('aria-expanded', String(open));
      if (open) {
        sessionUnreadCount = 0;
        updateRadarUnreadBadge();
        if (feedEl) feedEl.innerHTML = '<div class="loading-placeholder">Завантаження повідомлень…</div>';
        loadRegionThreats(activeChatRegion || 'Дніпропетровська область', true);
      } else if (feedEl) {
        feedEl.innerHTML = '';
      }
    };

    if (btnToggle) {
      btnToggle.addEventListener('click', () => setChatOpen(true));
    }
    if (btnClose) {
      btnClose.addEventListener('click', () => setChatOpen(false));
    }
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && chatCardEl && chatCardEl.classList.contains('is-open')) {
        setChatOpen(false);
      }
    });

    const regionOptions = [];
    OBLAST_CENTERS.forEach((c) => {
      const oblast = CITY_TO_OBLAST[c.ua];
      if (oblast && !regionOptions.includes(oblast)) {
        regionOptions.push(oblast);
        if (oblast === 'м. Київ') regionOptions.push('Київська область');
      }
    });

    selectEl.innerHTML = regionOptions
      .map((reg) => {
        const display = reg === 'Автономна Республіка Крим' ? 'АР Крим' : reg;
        return `<option value="${escapeHtml(reg)}">${escapeHtml(display)}</option>`;
      })
      .join('');

    selectEl.addEventListener('change', () => {
      isRegionResolved = true;
      prevMonitoredRegionStatus = latestAlerts && latestAlerts.regions && latestAlerts.regions[selectEl.value]
        ? latestAlerts.regions[selectEl.value].status
        : null;
      if (methodEl) methodEl.textContent = 'Регіон обрано вручну';
      userManuallyPickedMyRegion = true;
      if (REGION_CENTERS[selectEl.value]) {
        selectedMyRegion = selectEl.value;
        renderMyRegionBar();
        renderAlertsTimeline();
        if (nightModeOpen) updateNightModeUI();
      }
      loadRegionThreats(selectEl.value);
    });

    const triggerBrowserGeo = () => {
      if (!navigator.geolocation) {
        if (methodEl) methodEl.textContent = 'Геолокація не підтримується браузером';
        return;
      }
      if (btnGeo) {
        btnGeo.disabled = true;
        btnGeo.textContent = '⏳';
      }
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          if (btnGeo) {
            btnGeo.disabled = false;
            btnGeo.textContent = '📍';
          }
          const { latitude, longitude } = pos.coords;
          let bestOblast = 'Дніпропетровська область';
          let bestDist = Infinity;
          OBLAST_CENTERS.forEach((c) => {
            const dLat = c.coords[0] - latitude;
            const dLng = c.coords[1] - longitude;
            const dist = dLat * dLat + dLng * dLng;
            if (dist < bestDist) {
              bestDist = dist;
              bestOblast = CITY_TO_OBLAST[c.ua] || bestOblast;
            }
          });
          isRegionResolved = true;
          prevMonitoredRegionStatus = latestAlerts && latestAlerts.regions && latestAlerts.regions[bestOblast]
            ? latestAlerts.regions[bestOblast].status
            : null;
          if (methodEl) methodEl.textContent = 'Визначено за GPS / геолокацією браузера';
          userManuallyPickedMyRegion = true;
          if (REGION_CENTERS[bestOblast]) {
            selectedMyRegion = bestOblast;
            renderMyRegionBar();
            renderAlertsTimeline();
            if (nightModeOpen) updateNightModeUI();
          }
          loadRegionThreats(bestOblast);
        },
        () => {
          if (btnGeo) {
            btnGeo.disabled = false;
            btnGeo.textContent = '📍';
          }
          if (methodEl) methodEl.textContent = 'Доступ до геолокації відхилено — оберіть регіон вручну';
        },
        { timeout: 8000, maximumAge: 300000 }
      );
    };

    if (btnGeo) {
      btnGeo.addEventListener('click', triggerBrowserGeo);
    }

    const btnSiren = document.getElementById('btnAlertSirenToggle');
    if (btnSiren) {
      const updateSirenBtn = () => {
        const isRu = lang === 'ru';
        const isEn = lang === 'en';
        btnSiren.classList.toggle('is-active', alertSirenEnabled);
        btnSiren.setAttribute('aria-pressed', String(alertSirenEnabled));
        const label = alertSirenEnabled
          ? (isEn ? 'Disable voice alert' : (isRu ? 'Выключить голосовое оповещение' : 'Вимкнути голосове оповіщення'))
          : (isEn ? 'Enable voice alert' : (isRu ? 'Включить голосовое оповещение' : 'Увімкнути голосове оповіщення'));
        btnSiren.setAttribute('aria-label', label);
        btnSiren.title = label;
      };
      updateSirenBtn();
      btnSiren.addEventListener('click', () => {
        unlockChatAudio();
        unlockAlertSpeechAudio();
        alertSirenEnabled = !alertSirenEnabled;
        updateSirenBtn();
        if (alertSirenEnabled) {
          if (!isRegionResolved) {
            triggerBrowserGeo();
          }
          [...latestThreats, ...chatThreats].forEach((t) => {
            if (t && t.oblast === activeChatRegion) {
              announcedThreatKeys.add(`${t.oblast}|${t.kind}|${t.label}`);
            }
          });
          playAirRaidSirenSound(true);
          lastAlertSpeechAt = Date.now();
          const regInfo = latestAlerts && latestAlerts.regions && activeChatRegion
            ? latestAlerts.regions[activeChatRegion]
            : null;
          const initialMsg = buildRegionAlertMessage(activeChatRegion, regInfo);
          alertSpeechTimer = setTimeout(() => {
            alertSpeechTimer = null;
            if (!alertSirenEnabled) return;
            speakUkrainianAlert(initialMsg);
          }, 750);
        } else {
          stopAlertSpeech();
        }
      });
    }

    let detectedRegion = 'Дніпропетровська область';
    let methodLabel = 'Регіон за замовчуванням';
    const urlRegMatch = urlRegionParam ? resolveRegionFromParam(urlRegionParam) : '';
    if (urlRegMatch && regionOptions.includes(urlRegMatch)) {
      detectedRegion = urlRegMatch;
      methodLabel = 'Вибрано за посиланням (?region)';
    } else if (pinnedRegion && regionOptions.includes(pinnedRegion)) {
      detectedRegion = pinnedRegion;
      methodLabel = 'Закріплений вами регіон';
    } else {
      try {
        const geoResp = await fetch('/api/geo-region');
        if (geoResp.ok) {
          const geoJson = await geoResp.json();
          if (geoJson && geoJson.region) {
            detectedRegion = geoJson.region;
            if (geoJson.method === 'cloudflare' || geoJson.method === 'ip') {
              isRegionResolved = true;
              methodLabel = 'Визначено автоматично за вашою IP-геолокацією';
              if (!userManuallyPickedMyRegion && REGION_CENTERS[detectedRegion]) {
                selectedMyRegion = detectedRegion;
                renderMyRegionBar();
                renderAlertsTimeline();
                if (nightModeOpen) updateNightModeUI();
              }
            }
          }
        }
      } catch {}
    }

    if (!regionOptions.includes(detectedRegion)) {
      detectedRegion = 'Дніпропетровська область';
    }
    if (methodEl) methodEl.textContent = methodLabel;
    await loadRegionThreats(detectedRegion);

    setInterval(() => {
      loadRegionThreats(activeChatRegion);
    }, 60000);
  }

  const btnRefresh = document.getElementById('btnRefresh');
  if (btnRefresh) btnRefresh.addEventListener('click', refreshAlerts);

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      initEnhancedControls();
      bootstrap();
      initRegionChat();
    });
  } else {
    initEnhancedControls();
    bootstrap();
    initRegionChat();
  }
})();

(function initMobileMenu() {
  const bind = () => {
    const btn = document.getElementById('mobileMenuBtn');
    const nav = document.getElementById('headerNav');
    if (!btn || !nav) return;
    btn.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('is-open');
      btn.classList.toggle('is-open', isOpen);
      btn.setAttribute('aria-expanded', String(isOpen));
    });
  };
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bind);
  } else {
    bind();
  }
})();

(function initTelegramMiniApp() {
  const init = () => {
    const tg = window.Telegram && window.Telegram.WebApp;
    const isTgEnv = Boolean(
      (tg && (tg.initData || (tg.platform && tg.platform !== 'unknown'))) ||
      typeof window.TelegramWebviewProxy !== 'undefined' ||
      /Telegram/i.test(navigator.userAgent) ||
      location.search.includes('tg=1')
    );
    if (!isTgEnv) return;
    try {
      document.body.classList.add('is-tg-webapp');
      if (typeof window.gtag === 'function') {
        window.gtag('event', 'tg_webapp_open', {
          bot: 'kray_trevogi_live_bot',
          platform: (tg && tg.platform) || 'unknown'
        });
      }
      if (tg) {
        tg.ready();
        tg.expand();
        if (typeof tg.setHeaderColor === 'function') tg.setHeaderColor('#0c111d');
        if (typeof tg.setBackgroundColor === 'function') tg.setBackgroundColor('#0c111d');
        document.addEventListener('click', (e) => {
          const link = e.target && e.target.closest ? e.target.closest('a[href^="https://t.me/"]') : null;
          if (link && typeof tg.openTelegramLink === 'function') {
            e.preventDefault();
            tg.openTelegramLink(link.href);
          }
        });
      }
      setTimeout(() => window.dispatchEvent(new Event('resize')), 120);
      setTimeout(() => window.dispatchEvent(new Event('resize')), 450);
    } catch {}
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

// Air Threats Charts Renderer (Overall + By Target Type + Day / Week / Month / Custom Period)
(function () {
  let activeChartKind = 'all';
  let activeChartRegion = 'all';
  let activePeriod = 'day'; // 'day' | 'week' | 'month' | 'custom'
  let selectedChartDate = '';
  let historicalResponse = null;
  let loadingPct = 0;
  let loadingRafId = null;
  let loadingStartMs = 0;
  let completingLoad = false;

  function getKyivTodayStr() {
    return new Date().toLocaleDateString('en-CA', { timeZone: 'Europe/Kyiv' });
  }

  function shiftDateStr(dateStr, deltaDays) {
    const d = new Date(`${dateStr}T12:00:00Z`);
    d.setUTCDate(d.getUTCDate() + deltaDays);
    return d.toISOString().slice(0, 10);
  }

  const KIND_META = [
    {
      key: 'recon',
      color: '#38bdf8',
      svg: window.getThreatIconSvg('recon', 20, '', true),
      uk: 'Розвід-БПЛА',
      ru: 'Развед-БПЛА',
      en: 'Recon UAVs',
      shortUk: 'Розвід.',
      shortRu: 'Развед.',
      shortEn: 'Recon',
    },
    {
      key: 'drone',
      color: '#facc15',
      svg: window.getThreatIconSvg('drone', 20, '', true),
      uk: 'Шахеди (БПЛА)',
      ru: 'Шахеды (БПЛА)',
      en: 'Shahed UAVs',
      shortUk: 'Шахеди',
      shortRu: 'Шахеды',
      shortEn: 'Shahed',
    },
    {
      key: 'jet_drone',
      color: '#ef4444',
      svg: window.getThreatIconSvg('jet_drone', 20, '', true),
      uk: 'Реактивний Шахед',
      ru: 'Реактивный Шахед',
      en: 'Jet Shahed',
      shortUk: 'Реакт.',
      shortRu: 'Реакт.',
      shortEn: 'Jet',
    },
    {
      key: 'kab',
      color: '#a855f7',
      svg: window.getThreatIconSvg('kab', 20, '', true),
      uk: 'КАБи',
      ru: 'КАБы',
      en: 'Guided Bombs (KAB)',
      shortUk: 'КАБи',
      shortRu: 'КАБы',
      shortEn: 'KAB',
    },
    {
      key: 'jet_kab',
      color: '#e879f9',
      svg: window.getThreatIconSvg('jet_kab', 20, '', true),
      uk: 'Реактивні КАБи',
      ru: 'Реактивные КАБы',
      en: 'Jet Guided Bombs',
      shortUk: 'Реакт. КАБ',
      shortRu: 'Реакт. КАБ',
      shortEn: 'Jet KAB',
    },
    {
      key: 'banderol',
      color: '#22c55e',
      svg: window.getThreatIconSvg('banderol', 20, '', true),
      uk: 'Бандероль',
      ru: 'Бандероль',
      en: 'Banderol',
      shortUk: 'Бандероль',
      shortRu: 'Бандероль',
      shortEn: 'Banderol',
    },
    {
      key: 'missile',
      color: '#f97316',
      svg: window.getThreatIconSvg('missile', 20, '', true),
      uk: 'Крилаті ракети',
      ru: 'Крылатые ракеты',
      en: 'Cruise Missiles',
      shortUk: 'Ракети',
      shortRu: 'Ракеты',
      shortEn: 'Missiles',
    },
    {
      key: 'ballistic',
      color: '#e2e8f0',
      svg: window.getThreatIconSvg('ballistic', 20, '', true),
      uk: 'Балістика',
      ru: 'Баллистика',
      en: 'Ballistic',
      shortUk: 'Баліст.',
      shortRu: 'Баллист.',
      shortEn: 'Ballist.',
    },
  ];

  function getHourCount(hourObj, kind) {
    if (!hourObj) return 0;
    if (kind === 'all') {
      return (hourObj.drone || 0) + (hourObj.jet_drone || 0) + (hourObj.missile || 0) +
        (hourObj.banderol || 0) + (hourObj.ballistic || 0) + (hourObj.kab || 0) + (hourObj.recon || 0);
    }
    return hourObj[kind] || 0;
  }

  function getTotalByKind(counts, kind) {
    if (!counts) return 0;
    return counts[kind] || 0;
  }

  function getKindColor(kind) {
    if (kind === 'all') return '#38bdf8';
    const found = KIND_META.find((m) => m.key === kind);
    return found ? found.color : '#38bdf8';
  }

  function buildSmoothPath(pts) {
    if (!pts.length) return '';
    if (pts.length === 1) return `M${pts[0].x},${pts[0].y}`;
    let d = `M${pts[0].x.toFixed(1)},${pts[0].y.toFixed(1)}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i];
      const p1 = pts[i + 1];
      const cx = ((p0.x + p1.x) / 2).toFixed(1);
      d += ` C${cx},${p0.y.toFixed(1)} ${cx},${p1.y.toFixed(1)} ${p1.x.toFixed(1)},${p1.y.toFixed(1)}`;
    }
    return d;
  }

  function renderStackedAndLines(buckets, maxVal, lang, orderedKinds) {
    const stageEl = document.getElementById('threatChartStage');
    const barsEl = document.getElementById('threatHourlyBars');
    const svgEl = document.getElementById('threatLinesSvg');
    const legendEl = document.getElementById('threatChartLegend');
    if (!barsEl) return;

    const baseKinds = orderedKinds || KIND_META;
    const allActiveKinds = baseKinds.filter((m) => buckets.some((b) => (b.byKind[m.key] || 0) > 0));
    const maxLineVal = Math.max(0, ...buckets.flatMap((b) => allActiveKinds.map((m) => b.byKind[m.key] || 0)));

    if (stageEl) {
      let gridEl = stageEl.querySelector('.threat-chart-grid');
      if (!gridEl) {
        gridEl = document.createElement('div');
        gridEl.className = 'threat-chart-grid';
        stageEl.insertBefore(gridEl, stageEl.firstChild);
      }
      if (maxLineVal > 0) {
        const midVal = Math.round(maxLineVal / 2);
        gridEl.innerHTML = `
          <span class="threat-grid-lbl" style="top:0%;">${maxLineVal}</span>
          <div class="threat-grid-line" style="top:0%;"></div>
          ${midVal > 0 && midVal < maxLineVal ? `<span class="threat-grid-lbl" style="top:50%;">${midVal}</span><div class="threat-grid-line" style="top:50%;"></div>` : ''}
          <span class="threat-grid-lbl" style="top:100%;">0</span>
          <div class="threat-grid-line" style="top:100%;"></div>
        `;
      } else {
        gridEl.innerHTML = '';
      }
    }

    barsEl.style.gridTemplateColumns = `repeat(${Math.max(1, buckets.length)}, minmax(0, 1fr))`;
    barsEl.innerHTML = buckets.map((b) => `
      <div class="hourly-bar-col is-line-col">
        <span class="hourly-bar-lbl ${b.isNow ? 'is-now' : ''}">${b.shortLabel}</span>
      </div>`).join('');

    let lineTipEl = stageEl ? stageEl.querySelector('#threatLineTooltip') : null;
    if (stageEl && !lineTipEl) {
      lineTipEl = document.createElement('div');
      lineTipEl.id = 'threatLineTooltip';
      lineTipEl.className = 'threat-line-tooltip';
      lineTipEl.hidden = true;
      stageEl.appendChild(lineTipEl);
    }
    if (lineTipEl) lineTipEl.hidden = true;

    const getDefaultVisOpacity = (k) => (activeChartKind === 'all' || activeChartKind === k ? '1' : '0.22');
    const getDefaultVisWidth = (k) => (activeChartKind !== 'all' && activeChartKind === k ? '3.5' : '2.6');

    if (svgEl) {
      if (!buckets.length || maxLineVal <= 0 || !allActiveKinds.length) {
        svgEl.innerHTML = '';
      } else {
        const W = 1000;
        const H = 132;
        const n = buckets.length;
        const step = W / n;
        const orderedForDraw = activeChartKind === 'all'
          ? allActiveKinds
          : [...allActiveKinds.filter((m) => m.key !== activeChartKind), ...allActiveKinds.filter((m) => m.key === activeChartKind)];
        const parts = [];
        orderedForDraw.forEach((m) => {
          const pts = buckets.map((b, idx) => {
            const v = b.byKind[m.key] || 0;
            return {
              x: step * idx + step / 2,
              y: H - 2 - (v / maxLineVal) * (H - 10),
              v,
            };
          });
          const polyD = pts.map((p, idx) => `${idx === 0 ? 'M' : 'L'}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
          parts.push(`<path class="threat-line-visible" data-vis-kind="${m.key}" d="${polyD}" fill="none" stroke="${m.color}" stroke-width="${getDefaultVisWidth(m.key)}" opacity="${getDefaultVisOpacity(m.key)}" stroke-linejoin="round" stroke-linecap="round" style="filter:drop-shadow(0 2px 3px rgba(0,0,0,0.45))"/>`);
          parts.push(`<path class="threat-line-hit" data-line-kind="${m.key}" d="${polyD}" fill="none" stroke="transparent" stroke-width="14" stroke-linejoin="round" stroke-linecap="round" style="cursor:pointer;"/>`);
        });
        svgEl.innerHTML = parts.join('');

        svgEl.querySelectorAll('.threat-line-hit').forEach((hitEl) => {
          const k = hitEl.getAttribute('data-line-kind');
          const meta = allActiveKinds.find((x) => x.key === k);
          if (!meta) return;

          hitEl.addEventListener('mousemove', (e) => {
            const rect = svgEl.getBoundingClientRect();
            const relX = Math.max(0, Math.min(rect.width, e.clientX - rect.left));
            const idx = Math.min(buckets.length - 1, Math.max(0, Math.floor((relX / Math.max(1, rect.width)) * buckets.length)));
            const b = buckets[idx];
            const val = b ? (b.byKind[k] || 0) : 0;

            svgEl.querySelectorAll('.threat-line-visible').forEach((vis) => {
              const isMatch = vis.getAttribute('data-vis-kind') === k;
              vis.style.opacity = isMatch ? '1' : '0.22';
              vis.setAttribute('stroke-width', isMatch ? '3.5' : '2.2');
            });

            if (lineTipEl && b && stageEl) {
              const stageRect = stageEl.getBoundingClientRect();
              const xPx = Math.max(76, Math.min(stageRect.width - 76, e.clientX - stageRect.left));
              const yPx = Math.max(36, e.clientY - stageRect.top);
              lineTipEl.innerHTML = `
                <div class="hourly-tip-row">
                  <span class="hourly-tip-name"><span class="hourly-tip-dot" style="background:${meta.color};"></span>${meta[lang] || meta.uk}</span>
                </div>
                <div style="margin-top:3px;color:#94a3b8;font-size:11px;">${b.fullLabel}: <b style="color:#f8fafc;">${val}</b></div>
              `;
              lineTipEl.style.left = `${xPx}px`;
              lineTipEl.style.top = `${yPx}px`;
              lineTipEl.hidden = false;
            }
          });

          hitEl.addEventListener('mouseleave', () => {
            svgEl.querySelectorAll('.threat-line-visible').forEach((vis) => {
              const vk = vis.getAttribute('data-vis-kind');
              vis.style.opacity = getDefaultVisOpacity(vk);
              vis.setAttribute('stroke-width', getDefaultVisWidth(vk));
            });
            if (lineTipEl) lineTipEl.hidden = true;
          });

          hitEl.addEventListener('click', () => {
            activeChartKind = activeChartKind === k ? 'all' : k;
            renderThreatCharts();
          });
        });
      }
    }

    if (legendEl) {
      const allActiveLegendKinds = baseKinds.filter((m) => buckets.some((b) => (b.byKind[m.key] || 0) > 0));
      const toRender = allActiveLegendKinds.length ? allActiveLegendKinds : baseKinds;
      const allLegendTxt = lang === 'en' ? 'All' : (lang === 'ru' ? 'Все' : 'Всі');
      const allPill = `<span class="threat-legend-item ${activeChartKind === 'all' ? 'is-active' : 'is-dim'}" data-legend-kind="all"><span>📊</span><span>${allLegendTxt}</span></span>`;
      legendEl.innerHTML = allPill + toRender.map((m) => {
        const isSel = activeChartKind === m.key;
        const isDim = activeChartKind !== 'all' && !isSel;
        const shortLbl = lang === 'en' ? (m.shortEn || m.en) : (lang === 'ru' ? (m.shortRu || m.ru) : (m.shortUk || m.uk));
        return `<span class="threat-legend-item ${isSel ? 'is-active' : ''} ${isDim ? 'is-dim' : ''}" data-legend-kind="${m.key}" title="${m[lang] || m.uk}"><span class="threat-legend-dot" style="background:${m.color};"></span>${m.svg}<span>${shortLbl}</span></span>`;
      }).join('');
      legendEl.querySelectorAll('[data-legend-kind]').forEach((el) => {
        el.addEventListener('click', () => {
          const k = el.getAttribute('data-legend-kind') || 'all';
          activeChartKind = k === 'all' ? 'all' : (activeChartKind === k ? 'all' : k);
          renderThreatCharts();
        });
      });
    }
  }

  function renderThreatCharts() {
    const barsEl = document.getElementById('threatHourlyBars');
    const breakdownEl = document.getElementById('threatTypeBreakdown');
    const summaryEl = document.getElementById('threatChartsSummary');
    const peakEl = document.getElementById('threatHourlyPeak');
    if (!barsEl || !breakdownEl) return;

    const lang = (document.documentElement.lang || 'uk').toLowerCase().startsWith('ru')
      ? 'ru'
      : ((document.documentElement.lang || 'uk').toLowerCase().startsWith('en') ? 'en' : 'uk');

    const chartTitleEl = document.getElementById('threatHourlyChartTitle');
    const todayStr = getKyivTodayStr();
    const isRangeMode = activePeriod === 'week' || activePeriod === 'month' || activePeriod === 'custom';
    const isHistoryDay = activePeriod === 'day' && Boolean(selectedChartDate && selectedChartDate !== todayStr);
    const stats = isRangeMode
      ? (historicalResponse && historicalResponse.data)
      : (isHistoryDay
        ? (historicalResponse && historicalResponse.data)
        : (window.latestDailyStats || (typeof latestDailyStats !== 'undefined' ? latestDailyStats : null)));

    const headerWrapEl = document.getElementById('threatChartsHeader');
    const gridWrapEl = document.getElementById('threatChartsGrid');
    const loaderEl = document.getElementById('threatChartsLoader');

    if (!stats && !isHistoryDay && !isRangeMode) {
      if (headerWrapEl) headerWrapEl.hidden = true;
      if (gridWrapEl) gridWrapEl.hidden = true;
      if (loaderEl) loaderEl.hidden = false;
      const loadTxt = lang === 'en' ? 'Loading chart...' : (lang === 'ru' ? 'Загрузка графика...' : 'Завантаження графіка...');
      const r = 28;
      const circ = 2 * Math.PI * r;
      if (loaderEl && !loaderEl.querySelector('.threat-ring-wrap')) {
        loadingPct = 0;
        loadingStartMs = performance.now();
        loaderEl.innerHTML = `
          <div class="threat-ring-wrap">
            <svg class="threat-ring-svg" viewBox="0 0 68 68">
              <circle class="threat-ring-track" cx="34" cy="34" r="${r}"/>
              <circle class="threat-ring-fill" cx="34" cy="34" r="${r}" stroke-dasharray="${circ.toFixed(2)}" stroke-dashoffset="${circ.toFixed(2)}"/>
            </svg>
            <span class="threat-ring-pct">0%</span>
          </div>
          <span class="threat-ring-label">${loadTxt}</span>`;
      }
      if (!loadingRafId && !completingLoad) {
        let prevTs = performance.now();
        let smoothElapsed = 0;
        const tick = (nowTs) => {
          if (completingLoad) return;
          const dt = Math.min(24, Math.max(0, nowTs - prevTs));
          prevTs = nowTs;
          smoothElapsed += dt;
          const targetPct = 98 * (1 - Math.exp(-smoothElapsed / 2800));
          loadingPct += (targetPct - loadingPct) * Math.min(1, dt * 0.012);
          const fillEl = loaderEl ? loaderEl.querySelector('.threat-ring-fill') : null;
          const pctEl = loaderEl ? loaderEl.querySelector('.threat-ring-pct') : null;
          if (fillEl && pctEl) {
            fillEl.style.strokeDashoffset = (circ * (1 - loadingPct / 100)).toFixed(2);
            pctEl.textContent = `${Math.floor(loadingPct)}%`;
          }
          loadingRafId = requestAnimationFrame(tick);
        };
        loadingRafId = requestAnimationFrame(tick);
      }
      return;
    }

    if (loadingRafId) {
      cancelAnimationFrame(loadingRafId);
      loadingRafId = null;
    }

    if (loaderEl && !loaderEl.hidden && !completingLoad && loaderEl.querySelector('.threat-ring-wrap')) {
      completingLoad = true;
      const r = 28;
      const circ = 2 * Math.PI * r;
      const startPct = loadingPct;
      let prevFinishTs = performance.now();
      let finishElapsed = 0;
      const finishDur = 680;
      const finishTick = (nowTs) => {
        const dt = Math.min(24, Math.max(0, nowTs - prevFinishTs));
        prevFinishTs = nowTs;
        finishElapsed += dt;
        const t = Math.min(1, finishElapsed / finishDur);
        const eased = 1 - Math.pow(1 - t, 3);
        const cur = startPct + (100 - startPct) * eased;
        const fillEl = loaderEl.querySelector('.threat-ring-fill');
        const pctEl = loaderEl.querySelector('.threat-ring-pct');
        if (fillEl) fillEl.style.strokeDashoffset = (circ * (1 - cur / 100)).toFixed(2);
        if (pctEl) pctEl.textContent = `${Math.round(cur)}%`;
        if (t < 1) {
          requestAnimationFrame(finishTick);
        } else {
          setTimeout(() => {
            if (loaderEl) loaderEl.hidden = true;
            if (headerWrapEl) {
              headerWrapEl.hidden = false;
              headerWrapEl.classList.remove('is-revealed');
              void headerWrapEl.offsetWidth;
              headerWrapEl.classList.add('is-revealed');
            }
            if (gridWrapEl) {
              gridWrapEl.hidden = false;
              gridWrapEl.classList.remove('is-revealed');
              void gridWrapEl.offsetWidth;
              gridWrapEl.classList.add('is-revealed');
            }
            completingLoad = false;
            loadingPct = 0;
            renderThreatCharts();
          }, 180);
        }
      };
      requestAnimationFrame(finishTick);
      return;
    }
    if (completingLoad) return;

    if (loaderEl) loaderEl.hidden = true;
    if (headerWrapEl && headerWrapEl.hidden) {
      headerWrapEl.hidden = false;
      headerWrapEl.classList.add('is-revealed');
    }
    if (gridWrapEl && gridWrapEl.hidden) {
      gridWrapEl.hidden = false;
      gridWrapEl.classList.add('is-revealed');
    }

    const regionSelectEl = document.getElementById('threatRegionFilter');
    const byOblastMap = (stats && stats.byOblast && typeof stats.byOblast === 'object') ? stats.byOblast : null;
    if (regionSelectEl) {
      const regionEntries = byOblastMap
        ? Object.entries(byOblastMap)
            .filter(([, v]) => v && (Number(v.total) || 0) > 0)
            .sort((a, b) => (Number(b[1].total) || 0) - (Number(a[1].total) || 0))
        : [];
      if (!regionEntries.length) {
        activeChartRegion = 'all';
        regionSelectEl.hidden = true;
      } else {
        regionSelectEl.hidden = false;
        const allUkrLbl = lang === 'en' ? 'All Ukraine' : (lang === 'ru' ? 'Вся Украина' : 'Вся Україна');
        const allTotal = Number(stats && stats.total) || 0;
        if (activeChartRegion !== 'all' && (!byOblastMap || !byOblastMap[activeChartRegion])) {
          activeChartRegion = 'all';
        }
        const optsHtml = [`<option value="all">${allUkrLbl} (${allTotal})</option>`]
          .concat(regionEntries.map(([ob, v]) => `<option value="${ob.replace(/"/g, '&quot;')}">${ob} (${Number(v.total) || 0})</option>`))
          .join('');
        if (regionSelectEl.innerHTML !== optsHtml) {
          regionSelectEl.innerHTML = optsHtml;
        }
        regionSelectEl.value = activeChartRegion;
      }
    }

    const activeRegionData = (activeChartRegion !== 'all' && byOblastMap && byOblastMap[activeChartRegion])
      ? byOblastMap[activeChartRegion]
      : null;
    const counts = (activeRegionData ? activeRegionData.counts : (stats && stats.counts)) || {};
    const hourly = (activeRegionData ? activeRegionData.hourly : (stats && stats.hourly)) || {};
    const total = Number(activeRegionData ? activeRegionData.total : (stats && stats.total)) || 0;
    const shotDown = activeRegionData ? 0 : (Number(stats && stats.shotDown) || 0);
    const sortedKinds = [...KIND_META].sort((a, b) => getTotalByKind(counts, b.key) - getTotalByKind(counts, a.key));

    if (summaryEl) {
      if ((isHistoryDay || isRangeMode) && !stats) {
        summaryEl.textContent = lang === 'en'
          ? 'No archived data for the selected period'
          : (lang === 'ru'
            ? 'Нет сохранённых данных за выбранный период'
            : 'Немає збережених даних за обраний період');
      } else {
        const periodLbl = isRangeMode
          ? `${(historicalResponse && historicalResponse.from) || ''} – ${(historicalResponse && historicalResponse.to) || ''}`
          : (isHistoryDay ? selectedChartDate : (lang === 'en' ? 'today' : (lang === 'ru' ? 'за сутки' : 'за добу')));
        const shotPart = shotDown > 0
          ? (lang === 'en' ? ` • Shot down: ${shotDown}` : (lang === 'ru' ? ` • Сбито ПВО: ${shotDown}` : ` • Збито ППО: ${shotDown}`))
          : '';
        const regionPart = activeRegionData ? ` • ${activeChartRegion}` : '';
        summaryEl.textContent = lang === 'en'
          ? `Detected (${periodLbl}): ${total}${shotPart}${regionPart}`
          : (lang === 'ru'
            ? `Зафиксировано (${periodLbl}): ${total}${shotPart}${regionPart}`
            : `Зафіксовано (${periodLbl}): ${total}${shotPart}${regionPart}`);
      }
    }

    if (isRangeMode) {
      const days = (historicalResponse && Array.isArray(historicalResponse.days)) ? historicalResponse.days : [];
      if (chartTitleEl) {
        chartTitleEl.textContent = lang === 'en'
          ? 'Daily activity (bars & lines by target type)'
          : (lang === 'ru' ? 'Активность по дням (линии и полосы по целям)' : 'Активність по днях (лінії та смуги за цілями)');
      }
      const buckets = days.map((d) => {
        const dayCounts = (activeRegionData && d.byOblast && d.byOblast[activeChartRegion] && d.byOblast[activeChartRegion].counts)
          ? d.byOblast[activeChartRegion].counts
          : (d.counts || {});
        const byKind = {};
        let t = 0;
        KIND_META.forEach((m) => {
          const v = getTotalByKind(dayCounts, m.key);
          byKind[m.key] = v;
          if (activeChartKind === 'all' || activeChartKind === m.key) t += v;
        });
        return {
          fullLabel: d.date,
          shortLabel: `${d.date.slice(8, 10)}.${d.date.slice(5, 7)}`,
          total: t,
          byKind,
          isNow: d.date === todayStr,
        };
      });
      const maxDay = Math.max(0, ...buckets.map((x) => x.total));
      const peakDay = buckets.find((x) => x.total === maxDay && maxDay > 0);
      if (peakEl) {
        peakEl.textContent = peakDay
          ? (lang === 'en' ? `Peak: ${peakDay.shortLabel} (${peakDay.total})` : (lang === 'ru' ? `Пик: ${peakDay.shortLabel} (${peakDay.total})` : `Пік: ${peakDay.shortLabel} (${peakDay.total})`))
          : '';
      }
      if (!buckets.length) {
        const svgEl = document.getElementById('threatLinesSvg');
        if (svgEl) svgEl.innerHTML = '';
        barsEl.style.gridTemplateColumns = '1fr';
        barsEl.innerHTML = `<div style="text-align:center;color:#64748b;font-size:12px;align-self:center;">${lang === 'en' ? 'No data for this period yet' : (lang === 'ru' ? 'Данных за этот период пока нет' : 'Даних за цей період ще немає')}</div>`;
      } else {
        renderStackedAndLines(buckets, maxDay, lang, sortedKinds);
      }
    } else {
      if (chartTitleEl) {
        chartTitleEl.textContent = lang === 'en'
          ? 'Hourly activity (by target type)'
          : (lang === 'ru' ? 'Почасовая активность (по целям)' : 'Погодинна активність (за цілями)');
      }
      const nowKyivHour = Number(new Intl.DateTimeFormat('en-US', { timeZone: 'Europe/Kyiv', hour: '2-digit', hour12: false }).format(new Date())) % 24;
      const buckets = [];
      let maxVal = 0;
      let peakHour = -1;
      for (let h = 0; h < 24; h++) {
        const hObj = hourly[String(h)] || {};
        const byKind = {};
        let t = 0;
        KIND_META.forEach((m) => {
          const v = getHourCount(hObj, m.key);
          byKind[m.key] = v;
          if (activeChartKind === 'all' || activeChartKind === m.key) t += v;
        });
        if (t > maxVal) { maxVal = t; peakHour = h; }
        buckets.push({
          fullLabel: `${String(h).padStart(2, '0')}:00`,
          shortLabel: h % 3 === 0 || h === nowKyivHour ? String(h).padStart(2, '0') : '',
          total: t,
          byKind,
          isNow: h === nowKyivHour,
        });
      }
      if (peakEl) {
        peakEl.textContent = maxVal > 0
          ? (lang === 'en' ? `Peak: ${String(peakHour).padStart(2, '0')}:00 (${maxVal})` : (lang === 'ru' ? `Пик: ${String(peakHour).padStart(2, '0')}:00 (${maxVal})` : `Пік: ${String(peakHour).padStart(2, '0')}:00 (${maxVal})`))
          : '';
      }
      renderStackedAndLines(buckets, maxVal, lang, sortedKinds);
    }

    const allLbl = lang === 'en' ? '📊 All targets' : (lang === 'ru' ? '📊 Все цели' : '📊 Всі цілі');
    const allRowHtml = `
      <div class="type-breakdown-row ${activeChartKind === 'all' ? 'is-active' : ''}" data-kind="all">
        <div class="type-breakdown-top">
          <span>${allLbl}</span>
          <span class="type-breakdown-count">${total}${total > 0 ? ' (100%)' : ''}</span>
        </div>
        <div class="type-breakdown-track">
          <div class="type-breakdown-fill" style="width:${total > 0 ? 100 : 0}%; background:#38bdf8;"></div>
        </div>
      </div>`;

    breakdownEl.innerHTML = allRowHtml + sortedKinds.map((m) => {
      const c = getTotalByKind(counts, m.key);
      const pct = total > 0 ? Math.round((c / total) * 100) : 0;
      const w = c > 0 && total > 0 ? Math.max(6, pct) : 0;
      const isAct = activeChartKind === m.key;
      return `
        <div class="type-breakdown-row ${isAct ? 'is-active' : ''}" data-kind="${m.key}">
          <div class="type-breakdown-top">
            <span class="type-breakdown-label">${m.svg}<span>${m[lang] || m.uk}</span></span>
            <span class="type-breakdown-count">${c}${total > 0 ? ` (${pct}%)` : ''}</span>
          </div>
          <div class="type-breakdown-track">
            <div class="type-breakdown-fill" style="width:${w}%; background:${m.color};"></div>
          </div>
        </div>`;
    }).join('');

    breakdownEl.querySelectorAll('.type-breakdown-row').forEach((row) => {
      row.addEventListener('click', () => {
        const k = row.getAttribute('data-kind') || 'all';
        activeChartKind = k === 'all' ? 'all' : (activeChartKind === k ? 'all' : k);
        renderThreatCharts();
      });
    });

    // === #6 Top-5 Oblasts & Dangerous/Calm Hours Insights ===
    const insightsRow = document.getElementById('threatInsightsRow');
    const topListEl = document.getElementById('threatTopRegionsList');
    const patEl = document.getElementById('threatPatternsGrid');
    const topTitleEl = document.getElementById('threatTopRegionsTitle');
    const patTitleEl = document.getElementById('threatPatternsTitle');
    if (insightsRow && topListEl && patEl) {
      if (topTitleEl) {
        topTitleEl.textContent = lang === 'en'
          ? '🏆 Top 5 regions by targets'
          : (lang === 'ru' ? '🏆 Топ-5 областей по целям' : '🏆 Топ-5 областей за кількістю цілей');
      }
      if (patTitleEl) {
        patTitleEl.textContent = lang === 'en'
          ? '⏱️ Peak & calm hours'
          : (lang === 'ru' ? '⏱️ Пиковые и спокойные часы' : '⏱️ Пікові та спокійні години');
      }
      const topEntries = byOblastMap
        ? Object.entries(byOblastMap)
            .filter(([, v]) => v && (Number(v.total) || 0) > 0)
            .sort((a, b) => (Number(b[1].total) || 0) - (Number(a[1].total) || 0))
            .slice(0, 5)
        : [];
      const topMax = topEntries.length ? (Number(topEntries[0][1].total) || 1) : 1;
      const allSum = Number(stats && stats.total) || 0;
      if (topEntries.length) {
        topListEl.innerHTML = topEntries.map(([ob, v]) => {
          const val = Number(v.total) || 0;
          const pct = allSum > 0 ? Math.round((val / allSum) * 100) : 0;
          const w = Math.max(8, Math.round((val / topMax) * 100));
          const isAct = activeChartRegion === ob;
          return `
            <div class="top-region-row${isAct ? ' is-active' : ''}" data-top-region="${ob.replace(/"/g, '&quot;')}">
              <div class="top-region-head">
                <span class="top-region-name">${ob}</span>
                <span class="top-region-val">${val}${allSum > 0 ? ` (${pct}%)` : ''}</span>
              </div>
              <div class="top-region-track"><div class="top-region-fill" style="width:${w}%;"></div></div>
            </div>`;
        }).join('');
        topListEl.querySelectorAll('.top-region-row').forEach((row) => {
          row.addEventListener('click', () => {
            const ob = row.getAttribute('data-top-region') || 'all';
            activeChartRegion = activeChartRegion === ob ? 'all' : ob;
            renderThreatCharts();
          });
        });
      } else if (allSum === 0) {
        topListEl.innerHTML = `<div class="timeline-empty">${lang === 'en' ? 'No targets recorded for this period yet.' : (lang === 'ru' ? 'За этот период целей ещё не зафиксировано.' : 'За цей період цілей ще не зафіксовано.')}</div>`;
      } else {
        topListEl.innerHTML = `<div class="timeline-empty">${lang === 'en' ? 'Regional breakdown not available for this period.' : (lang === 'ru' ? 'Разбивка по областям пока недоступна для этого периода.' : 'Розбивка по областях поки недоступна для цього періоду.')}</div>`;
      }

      const hourlyTotals = [];
      let totalHourlySum = 0;
      for (let h = 0; h < 24; h++) {
        const hObj = hourly[String(h)] || {};
        let s = 0;
        KIND_META.forEach((m) => { s += getHourCount(hObj, m.key); });
        hourlyTotals.push(s);
        totalHourlySum += s;
      }
      const padH = (h) => `${String((h + 24) % 24).padStart(2, '0')}:00`;
      const topKind = sortedKinds.find((m) => getTotalByKind(counts, m.key) > 0);
      const topKindCnt = topKind ? getTotalByKind(counts, topKind.key) : 0;
      const topKindPct = total > 0 && topKindCnt > 0 ? Math.round((topKindCnt / total) * 100) : 0;

      if (totalHourlySum > 0) {
        let bestStart = 0, bestSum = -1;
        let calmStart = 0, calmSum = Infinity;
        for (let h = 0; h < 24; h++) {
          const winSum = hourlyTotals[h] + hourlyTotals[(h + 1) % 24] + hourlyTotals[(h + 2) % 24];
          if (winSum > bestSum) { bestSum = winSum; bestStart = h; }
          if (winSum < calmSum) { calmSum = winSum; calmStart = h; }
        }
        const bestPct = Math.round((bestSum / totalHourlySum) * 100);
        patEl.innerHTML = `
          <div class="pattern-stat-box is-danger">
            <span class="pattern-stat-lbl">🔥 ${lang === 'en' ? 'Most active window' : (lang === 'ru' ? 'Самые активные часы' : 'Найнебезпечніші години')}</span>
            <span class="pattern-stat-val">${padH(bestStart)}–${padH(bestStart + 3)} (${bestPct}%)</span>
          </div>
          <div class="pattern-stat-box is-calm">
            <span class="pattern-stat-lbl">🟢 ${lang === 'en' ? 'Calmest window' : (lang === 'ru' ? 'Самое тихое окно' : 'Найспокійніше вікно')}</span>
            <span class="pattern-stat-val">${padH(calmStart)}–${padH(calmStart + 3)} (${calmSum})</span>
          </div>
          <div class="pattern-stat-box is-top">
            <span class="pattern-stat-lbl">🎯 ${lang === 'en' ? 'Most frequent type' : (lang === 'ru' ? 'Самый частый тип' : 'Найчастіший тип')}</span>
            <span class="pattern-stat-val pattern-stat-inline">${topKind ? `${topKind.svg}<span>${topKind[lang] || topKind.uk} · ${topKindCnt} (${topKindPct}%)</span>` : '—'}</span>
          </div>`;
      } else {
        patEl.innerHTML = `
          <div class="pattern-stat-box is-top">
            <span class="pattern-stat-lbl">🎯 ${lang === 'en' ? 'Most frequent type' : (lang === 'ru' ? 'Самый частый тип' : 'Найчастіший тип')}</span>
            <span class="pattern-stat-val pattern-stat-inline">${topKind ? `${topKind.svg}<span>${topKind[lang] || topKind.uk} · ${topKindCnt} (${topKindPct}%)</span>` : '—'}</span>
          </div>
          <div class="timeline-empty">${lang === 'en' ? 'Hourly distribution is unavailable for this period.' : (lang === 'ru' ? 'Почасовая статистика для этого периода недоступна.' : 'Погодинна статистика для цього періоду недоступна.')}</div>`;
      }
      insightsRow.hidden = false;
    }
  }

  window.renderThreatCharts = renderThreatCharts;

  async function loadChartRange(fromStr, toStr) {
    try {
      const res = await fetch(`/api/air-threats/history?from=${encodeURIComponent(fromStr)}&to=${encodeURIComponent(toStr)}`);
      const json = await res.json();
      historicalResponse = (json && json.success) ? json : null;
    } catch {
      historicalResponse = null;
    }
    renderThreatCharts();
  }

  document.addEventListener('DOMContentLoaded', () => {
    try {
      const cachedRaw = localStorage.getItem('kray_karta_daily_stats_v1');
      if (cachedRaw) {
        const parsed = JSON.parse(cachedRaw);
        if (parsed && parsed.date === getKyivTodayStr()) {
          window.latestDailyStats = parsed;
        }
      }
    } catch {}
    const regionSelectEl = document.getElementById('threatRegionFilter');
    if (regionSelectEl) {
      regionSelectEl.addEventListener('change', () => {
        activeChartRegion = regionSelectEl.value || 'all';
        renderThreatCharts();
      });
    }
    const dropdownEl = document.getElementById('threatDateDropdown');
    const menuBtn = document.getElementById('threatDateMenuBtn');
    const menuEl = document.getElementById('threatDateMenu');
    const menuLabelEl = document.getElementById('threatDateMenuLabel');
    const dateInput = document.getElementById('threatChartDate');
    const customRangeEl = document.getElementById('threatCustomRange');
    const customCloseBtn = document.getElementById('threatCustomClose');
    const fromInput = document.getElementById('threatChartFrom');
    const toInput = document.getElementById('threatChartTo');
    const todayStr = getKyivTodayStr();

    function formatDisplayDate(iso) {
      if (!iso || iso.length < 10) return iso || '';
      const [y, m, d] = iso.slice(0, 10).split('-');
      return `${d}.${m}.${y}`;
    }

    function formatShortDate(iso) {
      if (!iso || iso.length < 10) return iso || '';
      const [, m, d] = iso.slice(0, 10).split('-');
      return `${d}.${m}`;
    }

    function updateMenuLabel() {
      if (menuBtn) menuBtn.hidden = activePeriod === 'custom';
      if (!menuLabelEl) return;
      if (activePeriod === 'day') {
        menuLabelEl.hidden = false;
        menuLabelEl.textContent = formatDisplayDate(selectedChartDate || (dateInput && dateInput.value) || todayStr);
      } else if (activePeriod === 'week') {
        menuLabelEl.hidden = false;
        menuLabelEl.textContent = 'Тиждень (7 дн.)';
      } else if (activePeriod === 'month') {
        menuLabelEl.hidden = false;
        menuLabelEl.textContent = 'Місяць (30 дн.)';
      } else if (activePeriod === 'custom') {
        menuLabelEl.hidden = true;
        menuLabelEl.textContent = '';
      }
    }

    function setMenuOpen(open) {
      if (!menuEl || !menuBtn) return;
      menuEl.hidden = !open;
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    }

    if (menuBtn && menuEl) {
      menuBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        setMenuOpen(menuEl.hidden);
      });
      document.addEventListener('click', (e) => {
        if (dropdownEl && !dropdownEl.contains(e.target)) {
          setMenuOpen(false);
        }
      });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') setMenuOpen(false);
      });
    }

    if (dateInput) {
      dateInput.value = todayStr;
      dateInput.max = todayStr;
      selectedChartDate = todayStr;
      dateInput.addEventListener('change', async () => {
        const curToday = getKyivTodayStr();
        selectedChartDate = dateInput.value || curToday;
        activePeriod = 'day';
        document.querySelectorAll('.threat-period-btn').forEach((b) => {
          b.classList.toggle('is-active', b.getAttribute('data-period') === 'day');
        });
        if (customRangeEl) customRangeEl.hidden = true;
        updateMenuLabel();
        setMenuOpen(false);
        if (selectedChartDate === curToday) {
          historicalResponse = null;
          renderThreatCharts();
          return;
        }
        try {
          const res = await fetch(`/api/air-threats/history?date=${encodeURIComponent(selectedChartDate)}`);
          const json = await res.json();
          historicalResponse = (json && json.success) ? json : null;
        } catch {
          historicalResponse = null;
        }
        renderThreatCharts();
      });
    }

    if (fromInput && toInput) {
      fromInput.value = shiftDateStr(todayStr, -6);
      toInput.value = todayStr;
      fromInput.max = todayStr;
      toInput.max = todayStr;
      const onCustomChange = () => {
        if (activePeriod === 'custom' && fromInput.value && toInput.value) {
          updateMenuLabel();
          loadChartRange(fromInput.value, toInput.value);
        }
      };
      fromInput.addEventListener('change', onCustomChange);
      toInput.addEventListener('change', onCustomChange);
      [fromInput, toInput].forEach((inp) => {
        inp.addEventListener('click', () => {
          if (typeof inp.showPicker === 'function') {
            try { inp.showPicker(); } catch {}
          }
        });
      });
    }

    if (customCloseBtn) {
      customCloseBtn.addEventListener('click', () => {
        const curToday = getKyivTodayStr();
        activePeriod = 'day';
        document.querySelectorAll('.threat-period-btn').forEach((b) => {
          b.classList.toggle('is-active', b.getAttribute('data-period') === 'day');
        });
        if (customRangeEl) customRangeEl.hidden = true;
        if (dateInput) dateInput.value = curToday;
        selectedChartDate = curToday;
        historicalResponse = null;
        updateMenuLabel();
        renderThreatCharts();
      });
    }

    document.querySelectorAll('.threat-period-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        activePeriod = btn.getAttribute('data-period') || 'day';
        document.querySelectorAll('.threat-period-btn').forEach((b) => b.classList.toggle('is-active', b === btn));
        const curToday = getKyivTodayStr();
        if (customRangeEl) customRangeEl.hidden = activePeriod !== 'custom';
        if (activePeriod === 'day') {
          if (dateInput) dateInput.value = curToday;
          selectedChartDate = curToday;
          historicalResponse = null;
          updateMenuLabel();
          setMenuOpen(false);
          renderThreatCharts();
          if (dateInput) {
            try {
              if (typeof dateInput.showPicker === 'function') dateInput.showPicker();
              else dateInput.click();
            } catch {
              try { dateInput.click(); } catch {}
            }
          }
        } else if (activePeriod === 'week') {
          updateMenuLabel();
          setMenuOpen(false);
          loadChartRange(shiftDateStr(curToday, -6), curToday);
        } else if (activePeriod === 'month') {
          updateMenuLabel();
          setMenuOpen(false);
          loadChartRange(shiftDateStr(curToday, -29), curToday);
        } else if (activePeriod === 'custom' && fromInput && toInput) {
          updateMenuLabel();
          setMenuOpen(false);
          loadChartRange(fromInput.value || shiftDateStr(curToday, -6), toInput.value || curToday);
        }
      });
    });
    updateMenuLabel();
    document.querySelectorAll('.threat-chart-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        activeChartKind = tab.getAttribute('data-kind') || 'all';
        document.querySelectorAll('.threat-chart-tab').forEach((t) => {
          t.classList.toggle('is-active', t === tab);
        });
        renderThreatCharts();
      });
    });
    renderThreatCharts();
  });
})();

// Auth gate for selected map toolbar & analytics controls
(function initKartaAuthGate() {
  const KRAY_AUTH_GATES_ENABLED = false;
  if (!KRAY_AUTH_GATES_ENABLED) {
    document.body.classList.remove('kray-guest-locked');
    return;
  }
  const GATED_SELECTOR = [
    '#btnAlertSirenToggle',
    '#btnBrowserNotif',
    '#btnMapRuler',
    '#btnNightMode',
    '#btnMapFullscreen',
    '#threatRegionFilter',
    '#threatDateMenuBtn',
    '#threatDateMenu button',
    '#threatChartDate',
    '#threatChartFrom',
    '#threatChartTo',
    '#durRegionFilter',
    '[data-dur-period="week"]',
    '[data-dur-period="month"]',
    '#durDatePicker',
  ].join(', ');

  let isAuthed = false;
  let modalEl = null;

  const detectPageLang = () => {
    const p = (location.pathname || '').toLowerCase();
    if (p === '/ru' || p.startsWith('/ru/')) return 'ru';
    if (p === '/en' || p.startsWith('/en/')) return 'en';
    return 'uk';
  };

  const getTexts = () => {
    const l = detectPageLang();
    if (l === 'en') {
      return {
        prefix: '/en',
        title: 'Available after sign-in',
        desc: 'Sign in for free via Email code or Telegram to unlock voice alerts, notifications, range ruler, OLED night mode, fullscreen, region filters, 7/30-day history, and date picker.',
        btn: 'Sign in / Register free',
        close: 'Close',
        hint: 'Passwordless · Your preferences sync across all devices',
      };
    }
    if (l === 'ru') {
      return {
        prefix: '/ru',
        title: 'Инструмент доступен после входа',
        desc: 'Войдите бесплатно по коду на Email или через Telegram, чтобы открыть голосовые оповещения, уведомления, линейку, ночной OLED-режим, полный экран, фильтр по областям, историю за 7/30 дней и календарь.',
        btn: 'Войти / Зарегистрироваться бесплатно',
        close: 'Закрыть',
        hint: 'Без паролей · Настройки сохраняются на всех устройствах',
      };
    }
    return {
      prefix: '',
      title: 'Інструмент доступний після входу',
      desc: 'Увійдіть безкоштовно за кодом на Email або через Telegram, щоб відкрити голосові сповіщення, повідомлення, лінійку, нічний OLED-режим, повний екран, фільтр по областях, історію за 7/30 днів та календар.',
      btn: 'Увійти / Зареєструватися безкоштовно',
      close: 'Закрити',
      hint: 'Без паролів · Налаштування синхронізуються на всіх пристроях',
    };
  };

  const ensureModal = () => {
    if (modalEl) return modalEl;
    const t = getTexts();
    const nextPath = encodeURIComponent(location.pathname + location.search + location.hash);
    const wrap = document.createElement('div');
    wrap.id = 'krayAuthGateModal';
    wrap.className = 'kray-gate-backdrop';
    wrap.hidden = true;
    wrap.setAttribute('role', 'dialog');
    wrap.setAttribute('aria-modal', 'true');
    wrap.setAttribute('aria-labelledby', 'krayGateTitle');
    wrap.innerHTML = `
      <div class="kray-gate-card">
        <button type="button" class="kray-gate-close" aria-label="${t.close}">✕</button>
        <div class="kray-gate-icon" aria-hidden="true">🔒</div>
        <h3 id="krayGateTitle">${t.title}</h3>
        <p>${t.desc}</p>
        <a class="kray-gate-cta" href="${t.prefix}/cabinet/?next=${nextPath}">
          <span>${t.btn}</span>
          <svg class="kray-gate-arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
        </a>
        <small>${t.hint}</small>
      </div>
    `;
    const closeFn = () => { wrap.hidden = true; };
    wrap.querySelector('.kray-gate-close').addEventListener('click', closeFn);
    wrap.addEventListener('click', (e) => { if (e.target === wrap) closeFn(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !wrap.hidden) closeFn(); });
    document.body.appendChild(wrap);
    modalEl = wrap;
    return wrap;
  };

  const openModal = () => {
    const m = ensureModal();
    const t = getTexts();
    const cta = m.querySelector('.kray-gate-cta');
    if (cta) cta.href = `${t.prefix}/cabinet/?next=${encodeURIComponent(location.pathname + location.search + location.hash)}`;
    m.hidden = false;
  };

  const setGuestClass = () => {
    document.body.classList.toggle('kray-guest-locked', !isAuthed);
  };

  const intercept = (e) => {
    if (isAuthed) return;
    const target = e.target && e.target.closest ? e.target.closest(GATED_SELECTOR) : null;
    if (!target) return;
    e.preventDefault();
    e.stopPropagation();
    if (typeof e.stopImmediatePropagation === 'function') e.stopImmediatePropagation();
    if (e.type === 'change' && target.tagName === 'SELECT') {
      target.value = 'all';
    }
    if (typeof target.blur === 'function' && (target.tagName === 'SELECT' || target.tagName === 'INPUT')) {
      target.blur();
    }
    openModal();
  };

  const checkAuth = () => {
    setGuestClass();
    try {
      const cached = JSON.parse(sessionStorage.getItem('kray_auth_me_cache_v1') || 'null');
      if (cached && Date.now() - Number(cached.ts || 0) < 60000 && cached.user) {
        isAuthed = true;
        setGuestClass();
        return;
      }
    } catch {}
    fetch('/api/auth/me', { credentials: 'same-origin' })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        isAuthed = Boolean(d && d.authenticated && d.user);
        setGuestClass();
      })
      .catch(() => {
        isAuthed = false;
        setGuestClass();
      });
  };

  document.addEventListener('mousedown', intercept, true);
  document.addEventListener('click', intercept, true);
  document.addEventListener('change', intercept, true);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown') intercept(e);
  }, true);

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', checkAuth);
  else checkAuth();
})();
