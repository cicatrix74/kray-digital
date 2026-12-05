(function () {
  const I18N = {
    ua: {
      pageTitle: 'Карта повітряних тривог України онлайн зараз (Live) — Червона, жовта, зелена зони | KRAY DIGITAL',
      badge: 'УКРАЇНА • МОНІТОРИНГ ТРИВОГ LIVE',
      linkOutages: '⚡ Графік світла (Дніпро)',
      orderText: 'Замовити сайт',
      title: 'Карта повітряних тривог України онлайн — моніторинг у реальному часі',
      subtitle: 'Порайонні статуси тривог, орієнтовні напрямки ракет і БПЛА, жива лінія фронту DeepStateMap та регіональний Telegram-чат за геолокацією.',
      statRed: 'Червона зона (Вся область)',
      statYellow: 'Жовта зона (Окремі райони)',
      statGreen: 'Зелена зона (Спокійно)',
      legRed: 'Червона — тривога по всій області',
      legYellow: 'Жовта — часткова тривога (окремі райони)',
      legGreen: 'Зелена — тривоги немає',
      listTitle: 'Регіони зараз',
      listHint: 'Натисніть на область',
      noteTitle: 'Офіційні джерела та можливості карти:',
      noteText: 'Карта відображає порайонні статуси тривог у реальному часі, орієнтовні напрямки ракет і БПЛА за зведеннями Повітряних Сил ЗСУ (<a href="https://t.me/kpszsu" target="_blank" rel="noopener noreferrer">@kpszsu</a>), актуальну лінію фронту DeepStateMap та живий регіональний чат тривог за вашою геолокацією (кнопка-радар праворуч унизу).',
      footerOutages: 'Графіки відключень світла',
      statusRed: 'Тривога',
      statusYellow: 'Часткова',
      statusGreen: 'Спокійно',
      updated: 'Оновлено:',
      raionsLabel: 'р-нів',
      kyivName: 'м. Київ',
      seoH2: 'Онлайн карта повітряних тривог України зараз: зони, загрози та регіональний чат',
      seoP1: 'Оперативна <strong>карта повітряних тривог України онлайн</strong> показує актуальну обстановку у всіх 24 областях, м. Києві та АР Крим із порайонною деталізацією, повноекранним режимом, лінією фронту DeepStateMap та автоматичним підключенням Telegram-чатів тривог вашого регіону зі звуковими сповіщеннями.',
      seoC1Title: '🔴 Червона зона — тривога в області або районі',
      seoC1Text: 'Позначає області та окремі райони, де зараз активовано сигнал повітряної тривоги. За такого статусу необхідно негайно пройти до найближчого укриття.',
      seoC2Title: '🟡 Жовта межа — часткова тривога в області',
      seoC2Text: 'Відображає області, де небезпека оголошена не по всій території, а точково — активні райони підсвічуються червоним, а решта районів залишаються зеленими.',
      seoC3Title: '💬 Радар-чат та повітряні цілі',
      seoC3Text: 'Стрілки ракет і БПЛА оновлюються на основі відкритих попереджень @kpszsu, а круглий радар-віджет праворуч визначає ваш регіон за геолокацією та транслює свіжі повідомлення місцевих каналів.',
      seoLinksLabel: 'Корисні сервіси:',
      seoLinkOutages: 'Графік відключень світла Дніпро та область (ДТЕК / ЦЕК / YASNO)'
    },
    ru: {
      pageTitle: 'Карта воздушных тревог Украины онлайн сейчас (Live) — Красная, жёлтая, зелёная зоны | KRAY DIGITAL',
      badge: 'УКРАИНА • МОНИТОРИНГ ТРЕВОГ LIVE',
      linkOutages: '⚡ График света (Днепр)',
      orderText: 'Заказать сайт',
      title: 'Карта воздушных тревог Украины онлайн — мониторинг в реальном времени',
      subtitle: 'Порайонные статусы тревог, ориентировочные направления ракет и БПЛА, живая линия фронта DeepStateMap и региональный Telegram-чат по геолокации.',
      statRed: 'Красная зона (Вся область)',
      statYellow: 'Жёлтая зона (Отдельные районы)',
      statGreen: 'Зелёная зона (Спокойно)',
      legRed: 'Красная — тревога по всей области',
      legYellow: 'Жёлтая — частичная тревога (отдельные районы)',
      legGreen: 'Зелёная — тревоги нет',
      listTitle: 'Регионы сейчас',
      listHint: 'Нажмите на область',
      noteTitle: 'Официальные источники и возможности карты:',
      noteText: 'Карта отображает порайонные статусы тревог в реальном времени, ориентировочные направления ракет и БПЛА по сводкам Воздушных Сил ВСУ (<a href="https://t.me/kpszsu" target="_blank" rel="noopener noreferrer">@kpszsu</a>), актуальную линию фронта DeepStateMap и живой региональный чат тревог по вашей геолокации (кнопка-радар справа внизу).',
      footerOutages: 'Графики отключений света',
      statusRed: 'Тревога',
      statusYellow: 'Частичная',
      statusGreen: 'Спокойно',
      updated: 'Обновлено:',
      raionsLabel: 'р-нов',
      kyivName: 'г. Киев',
      seoH2: 'Онлайн карта воздушных тревог Украины сейчас: зоны, угрозы и региональный чат',
      seoP1: 'Оперативная <strong>карта воздушных тревог Украины онлайн</strong> показывает текущую обстановку во всех 24 областях, г. Киеве и АР Крым с порайонной детализацией, полноэкранным режимом, линией фронта DeepStateMap и автоматическим подключением Telegram-чатов тревог вашего региона со звуковыми уведомлениями.',
      seoC1Title: '🔴 Красная зона — тревога в области или районе',
      seoC1Text: 'Обозначает области и отдельные районы, где сейчас активирован сигнал воздушной тревоги. При таком статусе необходимо немедленно пройти в ближайшее укрытие.',
      seoC2Title: '🟡 Жёлтая граница — частичная тревога в области',
      seoC2Text: 'Отображает области, где опасность объявлена точечно — активные районы подсвечиваются красным, а остальные районы остаются зелёными.',
      seoC3Title: '💬 Радар-чат и воздушные цели',
      seoC3Text: 'Стрелки ракет и БПЛА обновляются на основе открытых предупреждений @kpszsu, а круглый радар-виджет справа определяет ваш регион по геолокации и транслирует свежие сообщения местных каналов.',
      seoLinksLabel: 'Полезные сервисы:',
      seoLinkOutages: 'График отключений света Днепр и область (ДТЭК / ЦЭК / YASNO)'
    },
    en: {
      pageTitle: 'Ukraine Air Raid Alerts Map Live — KRAY DIGITAL',
      badge: 'UKRAINE • LIVE AIR ALERTS',
      linkOutages: '⚡ Power Outages (Dnipro)',
      orderText: 'Order Website',
      title: 'Ukraine Air Raid Alerts Map (Live)',
      subtitle: 'District-level air raid alerts, approximate missile & drone vectors (@kpszsu), live DeepStateMap frontline, and geolocation-based regional Telegram alert chat.',
      statRed: 'Red Zone (Full Region)',
      statYellow: 'Yellow Zone (Partial Districts)',
      statGreen: 'Green Zone (Clear)',
      legRed: 'Red — full region air raid alert',
      legYellow: 'Yellow — partial district-level alert',
      legGreen: 'Green — no active alert',
      listTitle: 'Regions Status',
      listHint: 'Click any region',
      noteTitle: 'Official Sources & Map Features:',
      noteText: 'Shows real-time district-level air raid alerts, approximate missile & drone directions from the Ukrainian Air Force (<a href="https://t.me/kpszsu" target="_blank" rel="noopener noreferrer">@kpszsu</a>), the live DeepStateMap frontline, and a geolocation-based regional alert chat (bottom-right radar widget).',
      footerOutages: 'Power Outage Schedules',
      statusRed: 'Alert',
      statusYellow: 'Partial',
      statusGreen: 'Clear',
      updated: 'Updated:',
      raionsLabel: 'districts',
      kyivName: 'Kyiv City',
      seoH2: 'Ukraine Air Raid Alerts Map Live: Zones, Threats & Regional Chat',
      seoP1: 'Our real-time <strong>Ukraine air raid alerts map</strong> shows district-level alert status across all regions of Ukraine, Kyiv City, and Crimea, featuring fullscreen mode, live DeepStateMap frontline, and automatic regional Telegram alert chat with sound notifications.',
      seoC1Title: '🔴 Red Zone — Active Region or District Alert',
      seoC1Text: 'Indicates regions and individual districts with an active air raid siren. Proceed immediately to the nearest shelter.',
      seoC2Title: '🟡 Yellow Border — Partial Region Alert',
      seoC2Text: 'Indicates regions with localized alerts: active districts are highlighted in red while safe districts remain green.',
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
    document.title = dict.pageTitle;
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
    setText('i18nLegRed', dict.legRed);
    setText('i18nLegYellow', dict.legYellow);
    setText('i18nLegGreen', dict.legGreen);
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
  let kyivMarker = null;
  let geoData = null;
  let raionsData = null;
  let latestAlerts = null;
  let latestThreats = [];
  let chatThreats = [];
  let threatsLayer = null;
  let threatAnimTimer = null;
  let activeThreatAnimations = [];
  let showThreats = true;
  let combatSimLayer = null;
  let combatAnimTimer = null;
  let activeCombatAnimations = [];
  let showCombatSim = true;
  let liveFrontlineData = null;
  const featureLayersByUkName = {};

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

  function initMap() {
    const el = document.getElementById('ukraineAlertsMap');
    if (!el || typeof L === 'undefined') return;

    map = L.map('ukraineAlertsMap', {
      center: [48.55, 31.3],
      zoom: 6,
      minZoom: 5,
      maxZoom: 10,
      zoomControl: true,
      attributionControl: false
    });

    const frontlinePane = map.createPane('frontlinePane');
    frontlinePane.style.zIndex = '460';

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19
    }).addTo(map);

    renderCenterLabels();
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
    const timeStr = (alertInfo && alertInfo.changed && !alertInfo.changed.startsWith('1970-'))
      ? `<div style="font-size:11.5px; color:#94a3b8; margin-top:2px;">${alertInfo.changed}</div>`
      : '';
    return `
      <strong>${displayName}</strong><br>
      <span style="color:${badgeColor}; font-weight:700;">● ${getStatusLabel(st)}</span>
      ${distInfo}
      ${timeStr}
    `;
  }

  function renderMapAndList() {
    if (!geoData || !latestAlerts || !map) return;

    const regionsMap = latestAlerts.regions || {};

    if (geoLayer) map.removeLayer(geoLayer);
    if (raionsLayer) map.removeLayer(raionsLayer);
    Object.keys(featureLayersByUkName).forEach(k => delete featureLayersByUkName[k]);

    const threatenedRaions = [...latestThreats, ...chatThreats]
      .map((t) => (t && t.raion ? String(t.raion).toLowerCase() : ''))
      .filter(Boolean);

    const activeRaionFill = {};
    const activeRaionTooltip = {};
    for (const info of Object.values(regionsMap)) {
      if (!info || !Array.isArray(info.activeDistricts)) continue;
      for (const dn of info.activeDistricts) {
        const dnLower = String(dn).toLowerCase();
        const hasDirectThreat = threatenedRaions.some((r) => dnLower.includes(r));
        const st = hasDirectThreat ? 'red' : (info.status === 'yellow' ? 'yellow' : 'red');
        activeRaionTooltip[dn] = st;
        if (info.status === 'yellow') {
          activeRaionFill[dn] = st;
        }
      }
    }

    geoLayer = L.geoJSON(geoData, {
      style: (feature) => {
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
      },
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
          map.fitBounds(layer.getBounds(), { padding: [30, 30], maxZoom: 8 });
        });
      }
    }).addTo(map);

    if (raionsData && raionsData.features) {
      raionsLayer = L.geoJSON(raionsData, {
        style: (feature) => {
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
        },
        onEachFeature: (feature, layer) => {
          const rName = (feature.properties && feature.properties.rayon) || '';
          const rSt = activeRaionTooltip[rName] || 'green';
          const badgeCol = rSt === 'red' ? '#f87171' : (rSt === 'yellow' ? '#fbbf24' : '#34d399');
          const lbl = getStatusLabel(rSt);
          layer.bindTooltip(`<strong>${rName}</strong><br><span style="color:${badgeCol};font-weight:700;">● ${lbl}</span>`, {
            sticky: true,
            className: 'alert-tooltip'
          });
          layer.on('click', () => {
            map.fitBounds(layer.getBounds(), { padding: [30, 30], maxZoom: 9 });
          });
        }
      }).addTo(map);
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
    if (kyivMarker) map.removeLayer(kyivMarker);
    kyivMarker = L.polygon(KYIV_POLYGON, {
      color: kc.stroke,
      weight: kyivStatus === 'red' ? 1 : (kyivStatus === 'yellow' ? 0.9 : 0.7),
      fillColor: kc.fill,
      fillOpacity: kyivStatus === 'red' ? 0.85 : (kyivStatus === 'yellow' ? 0.8 : 0.55)
    }).addTo(map);
    kyivMarker.bringToFront();
    kyivMarker.bindTooltip(formatRegionTooltip(dict.kyivName, kyivInfo), {
      className: 'alert-tooltip'
    });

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
      const diff = orderWeight[a.status] - orderWeight[b.status];
      return diff !== 0 ? diff : a.displayName.localeCompare(b.displayName);
    });

    const listContainer = document.getElementById('regionsList');
    listContainer.innerHTML = '';
    listItems.forEach(item => {
      const row = document.createElement('div');
      row.className = `region-item is-${item.status}`;
      const distCount = (item.activeDistricts && item.activeDistricts.length > 0 && item.totalDistricts > 0)
        ? `${item.activeDistricts.length} / ${item.totalDistricts} ${dict.raionsLabel}`
        : '';
      const metaText = distCount || (item.changed && !item.changed.startsWith('1970-') ? item.changed : '—');
      row.innerHTML = `
        <div>
          <div class="region-name">${item.displayName}</div>
          <div class="region-meta">${metaText}</div>
        </div>
        <span class="region-badge badge-${item.status}">${getStatusLabel(item.status)}</span>
      `;
      row.addEventListener('click', () => {
        if (item.ukName === 'м. Київ' && kyivMarker) {
          map.flyTo([50.4501, 30.5234], 9, { duration: 0.7 });
          kyivMarker.openTooltip();
        } else if (featureLayersByUkName[item.ukName]) {
          const lyr = featureLayersByUkName[item.ukName];
          map.fitBounds(lyr.getBounds(), { padding: [30, 30], maxZoom: 8 });
          lyr.openTooltip();
        }
      });
      listContainer.appendChild(row);
    });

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
        renderCombatSimulation();
      }
      if (threatsRes.ok) {
        const tData = await threatsRes.json();
        if (tData && tData.success) {
          latestThreats = tData.threats || [];
          renderThreats();
        }
      }
    } catch (e) {
      console.error('Failed to fetch air alerts:', e);
    }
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
    [...latestThreats, ...chatThreats].forEach((thr) => {
      if (!thr) return;
      const key = `${thr.kind}|${thr.label}`;
      if (seenThreatKeys.has(key)) return;
      seenThreatKeys.add(key);
      mergedThreats.push(thr);
    });

    if (alertSirenEnabled && activeChatRegion) {
      const regionThreats = mergedThreats.filter((t) => t && t.oblast === activeChatRegion);
      const newThreats = regionThreats.filter((t) => !announcedThreatKeys.has(`${t.oblast}|${t.kind}|${t.label}`));
      regionThreats.forEach((t) => announcedThreatKeys.add(`${t.oblast}|${t.kind}|${t.label}`));
      if (newThreats.length > 0 && Date.now() - lastAlertSpeechAt > 3500) {
        const priority = { ballistic: 0, missile: 1, banderol: 2, kab: 3, drone: 4, explosion: 5, ppo: 6, recon: 7 };
        newThreats.sort((a, b) => (priority[a.kind] ?? 9) - (priority[b.kind] ?? 9));
        const top = newThreats[0];
        let threatMsg = '';
        if (top.kind === 'ballistic') threatMsg = `Увага! Загроза балістики! ${activeChatRegion}. Негайно в укриття!`;
        else if (top.kind === 'missile') threatMsg = `Увага! Зафіксовано ракету! ${activeChatRegion}. Пройдіть в укриття!`;
        else if (top.kind === 'banderol') threatMsg = `Увага! Зафіксовано Бандероль! ${activeChatRegion}. Пройдіть в укриття!`;
        else if (top.kind === 'kab') threatMsg = `Увага! Загроза керованих авіабомб! ${activeChatRegion}.`;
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

    if (!showThreats || !mergedThreats.length) return;

    mergedThreats.forEach((thr, idx) => {
      const from = thr.from;
      const to = thr.to;
      const isBallistic = thr.kind === 'ballistic';
      const isBanderol = thr.kind === 'banderol';
      const isMissile = thr.kind === 'missile';
      const isKab = thr.kind === 'kab';
      const isRecon = thr.kind === 'recon';
      const isExplosion = thr.kind === 'explosion';
      const isPpo = thr.kind === 'ppo';
      const isStaticEvent = isExplosion || isPpo;
      const isOrbit = Boolean(thr.orbit && !isStaticEvent);

      if (isOrbit) {
        L.circle(to, {
          radius: 4200,
          color: '#ffffff',
          weight: 1.8,
          opacity: 0.6,
          dashArray: '4 5',
          fillColor: '#0b0f19',
          fillOpacity: 0.08,
          interactive: false
        }).addTo(threatsLayer);
      } else if (!isStaticEvent) {
        L.polyline([from, to], {
          color: '#ffffff',
          weight: 3.4,
          opacity: 0.7,
          dashArray: '6 8',
          interactive: false
        }).addTo(threatsLayer);
        L.polyline([from, to], {
          color: '#0b0f19',
          weight: 1.6,
          opacity: 0.95,
          dashArray: '6 8',
          interactive: false
        }).addTo(threatsLayer);
      }

      const dLat = to[0] - from[0];
      const dLng = (to[1] - from[1]) * Math.cos(((from[0] + to[0]) / 2) * Math.PI / 180);
      const deg = isOrbit ? 90 : (Math.atan2(dLng, dLat) * 180) / Math.PI;

      const svgHtml = isExplosion
        ? `<div style="width:26px;height:26px;border-radius:50%;background:rgba(239,68,68,0.92);border:2px solid #fff;display:flex;align-items:center;justify-content:center;font-size:14px;box-shadow:0 0 12px #ef4444;">💥</div>`
        : isPpo
          ? `<div style="width:26px;height:26px;border-radius:50%;background:rgba(14,165,233,0.92);border:2px solid #fff;display:flex;align-items:center;justify-content:center;font-size:14px;box-shadow:0 0 12px #38bdf8;">🛡️</div>`
          : isBallistic
            ? `<svg width="24" height="24" viewBox="0 0 24 24" style="transform:rotate(${deg.toFixed(1)}deg);filter:drop-shadow(0 0 6px #ef4444)"><path d="M12 1L14.6 7.5V16.5L17 20L12 18L7 20L9.4 16.5V7.5L12 1Z" fill="#991b1b" stroke="#fecaca" stroke-width="1.4"/><path d="M10.5 18.5L12 23L13.5 18.5Z" fill="#f97316"/></svg>`
            : isBanderol
              ? `<svg width="24" height="24" viewBox="0 0 24 24" style="transform:rotate(${deg.toFixed(1)}deg)"><path d="M12 1.5L14.2 7.5V16.5L12 22.5L9.8 16.5V7.5L12 1.5Z" fill="#0b0f19" stroke="#f59e0b" stroke-width="1.35"/><path d="M9.8 11.5L5.2 15.5L9.8 14.8ZM14.2 11.5L18.8 15.5L14.2 14.8Z" fill="#f59e0b"/></svg>`
              : isMissile
                ? `<svg width="24" height="24" viewBox="0 0 24 24" style="transform:rotate(${deg.toFixed(1)}deg)"><path d="M12 2L15 9V17L17 20L12 18.5L7 20L9 17V9L12 2Z" fill="#0b0f19" stroke="#ffffff" stroke-width="1.4"/></svg>`
                : isKab
                  ? `<svg width="24" height="24" viewBox="0 0 24 24" style="transform:rotate(${deg.toFixed(1)}deg)"><path d="M12 2L17 11L15 19L12 21L9 19L7 11L12 2Z" fill="#0b0f19" stroke="#ffffff" stroke-width="1.4"/></svg>`
                  : isRecon
                    ? `<svg width="24" height="24" viewBox="0 0 24 24" style="transform:rotate(${deg.toFixed(1)}deg)"><path d="M12 2L13.4 8.5L22 10.5V12.5L13.4 11.8L13 18L16.5 20.5V22L12 20.5L7.5 22V20.5L11 18L10.6 11.8L2 12.5V10.5L10.6 8.5L12 2Z" fill="#0f172a" stroke="#38bdf8" stroke-width="1.3"/></svg>`
                    : `<svg width="24" height="24" viewBox="0 0 24 24" style="transform:rotate(${deg.toFixed(1)}deg)"><path d="M12 3L20 17L12 14L4 17L12 3Z" fill="#0b0f19" stroke="#ffffff" stroke-width="1.4"/></svg>`;

      const startCoords = isOrbit ? [to[0] + 0.036, to[1]] : from;
      const marker = L.marker(startCoords, {
        zIndexOffset: isStaticEvent ? 950 : 900,
        icon: L.divIcon({
          className: 'threat-icon-box',
          html: `<div class="threat-marker-wrap ${isBallistic ? 'threat-ballistic' : (isBanderol ? 'threat-banderol' : (isMissile ? 'threat-missile' : (isKab ? 'threat-kab' : (isRecon ? 'threat-recon' : 'threat-drone'))))}"><span class="threat-pulse"></span>${svgHtml}</div>`,
          iconSize: [34, 34],
          iconAnchor: [17, 17],
        }),
      }).addTo(threatsLayer);

      const timeStr = thr.publishedAt ? new Date(thr.publishedAt).toLocaleTimeString('uk-UA', { hour: '2-digit', minute: '2-digit' }) : '';
      const kindTitle = isExplosion ? '💥 Вибух / Гучно' : (isPpo ? '🛡️ ППО / Збиття' : (isBallistic ? '🔥 Балістика' : (isBanderol ? '⚡ Бандероль' : (isMissile ? '🚀 Ракета' : (isKab ? '💣 КАБ' : (isRecon ? '🛸 Розвідник' : (isOrbit ? '🛸 БПЛА (кружляє)' : '🛸 БПЛА')))))));
      const srcLabel = thr.sourceHandle || '@kpszsu / чат тривог';
      marker.bindPopup(`<strong>${kindTitle}: ${thr.label}</strong><br><small>${timeStr} • ${srcLabel}</small><br><span style="font-size:12px;">${thr.text}</span>`);

      if (!isStaticEvent) {
        activeThreatAnimations.push({
          marker,
          from,
          to,
          orbit: isOrbit,
          phase: (idx * 0.27) % 1,
          speed: isOrbit ? 0.012 : (isBallistic ? 0.026 : (isMissile ? 0.018 : (isBanderol ? 0.016 : (isKab ? 0.013 : (isRecon ? 0.005 : 0.008))))),
        });
      }
    });

    if (activeThreatAnimations.length) {
      threatAnimTimer = setInterval(() => {
        activeThreatAnimations.forEach((item) => {
          item.phase = (item.phase + item.speed) % 1;
          if (item.orbit) {
            const angle = item.phase * Math.PI * 2;
            const lat = item.to[0] + Math.cos(angle) * 0.036;
            const lng = item.to[1] + Math.sin(angle) * 0.054;
            item.marker.setLatLng([lat, lng]);
            const el = item.marker.getElement();
            const svg = el ? el.querySelector('svg') : null;
            if (svg) svg.style.transform = `rotate(${((item.phase * 360) + 90).toFixed(1)}deg)`;
          } else {
            const lat = item.from[0] + (item.to[0] - item.from[0]) * item.phase;
            const lng = item.from[1] + (item.to[1] - item.from[1]) * item.phase;
            item.marker.setLatLng([lat, lng]);
          }
        });
      }, 60);
    }
  }

  function renderFrontlineStats(stats) {
    const barEl = document.getElementById('frontlineAnalyticsBar');
    if (!barEl || !stats || !stats.success) return;
    const isRu = lang === 'ru';
    const isEn = lang === 'en';
    const lib7 = Number(stats.liberated7dKm2 || 0);
    const occ7 = Number(stats.occupied7dKm2 || 0);
    const title = isEn ? '⚔️ DeepStateMap (weekly):' : (isRu ? '⚔️ DeepStateMap (за неделю):' : '⚔️ DeepStateMap (за тиждень):');
    const libLabel = isEn ? 'liberated' : (isRu ? 'освобождено' : 'звільнено');
    const occLabel = isEn ? 'captured' : (isRu ? 'захвачено' : 'захоплено');
    const desc = isEn ? (stats.latestDescriptionEn || stats.latestDescription) : stats.latestDescription;

    barEl.innerHTML = `
      <span class="fa-title">${title}</span>
      <span class="fa-pill ${lib7 > 0 ? 'fa-green' : 'fa-neutral'}">+${lib7.toFixed(2)} км² ${libLabel}</span>
      <span class="fa-pill ${occ7 > 0 ? 'fa-red' : 'fa-neutral'}">-${occ7.toFixed(2)} км² ${occLabel}</span>
      ${desc ? `<span class="fa-note">(${escapeHtml(stats.latestDatetime || '')}: ${escapeHtml(desc)})</span>` : ''}
    `;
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
      const [geoRes, raionsRes, alertsRes, threatsRes] = await Promise.all([
        fetch('/karta-trevog/ukraine-regions.json'),
        fetch('/karta-trevog/ukraine-raions.json'),
        fetch('/api/air-alerts'),
        fetch('/api/air-threats')
      ]);
      if (geoRes.ok) geoData = await geoRes.json();
      if (raionsRes.ok) raionsData = await raionsRes.json();
      if (alertsRes.ok) {
        const data = await alertsRes.json();
        if (data && data.success) latestAlerts = data;
      }
      if (threatsRes.ok) {
        const tData = await threatsRes.json();
        if (tData && tData.success) latestThreats = tData.threats || [];
      }
      renderMapAndList();
      renderThreats();
      renderFrontlineLine();
      renderCombatSimulation();
      loadFrontlineStats();
      frontlinePromise.then(() => renderFrontlineLine());
    } catch (e) {
      console.error('Failed to bootstrap alerts map:', e);
    }
    setInterval(refreshAlerts, 20000);
    setInterval(fetchFrontline, 300000);
  }

  let frontlineLayer = null;

  function renderFrontlineLine() {
    if (!map || typeof L === 'undefined') return;
    if (!frontlineLayer) frontlineLayer = L.layerGroup().addTo(map);
    frontlineLayer.clearLayers();
    if (!showCombatSim) return;

    let drawnLive = false;
    if (liveFrontlineData && liveFrontlineData.features && liveFrontlineData.features.length) {
      const updatedLabel = liveFrontlineData.datetime
        ? new Date(liveFrontlineData.datetime).toLocaleString('uk-UA', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })
        : '';

      const ptInRing = (lng, lat, ring) => {
        let inside = false;
        for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
          const xi = ring[i][0], yi = ring[i][1];
          const xj = ring[j][0], yj = ring[j][1];
          const intersect = ((yi > lat) !== (yj > lat)) && (lng < (xj - xi) * (lat - yi) / ((yj - yi) || 1e-12) + xi);
          if (intersect) inside = !inside;
        }
        return inside;
      };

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
    toggleThreatsEl.addEventListener('change', () => {
      showThreats = toggleThreatsEl.checked;
      renderThreats();
    });
  }

  const toggleCombatEl = document.getElementById('toggleCombatSim');
  if (toggleCombatEl) {
    toggleCombatEl.addEventListener('change', () => {
      showCombatSim = toggleCombatEl.checked;
      renderFrontlineLine();
      renderCombatSimulation();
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
      setTimeout(() => map.invalidateSize(), 60);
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
    'Сімферополь': 'АР Крим'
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
      utter.pitch = 1.08;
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
      alertSpeechAudio.src = `/api/tts-alert?text=${encodeURIComponent(text)}`;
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

  async function loadRegionThreats(region) {
    const channelsEl = document.getElementById('regionChatChannels');
    const feedEl = document.getElementById('regionChatFeed');
    const badgeEl = document.getElementById('regionChatBadge');
    const selectEl = document.getElementById('regionChatSelect');
    if (!feedEl || !channelsEl) return;

    activeChatRegion = region;
    if (badgeEl) badgeEl.textContent = region;
    const launcherBadgeEl = document.getElementById('regionChatLauncherBadge');
    if (launcherBadgeEl) launcherBadgeEl.textContent = region.replace(' область', '');
    if (selectEl && selectEl.value !== region) selectEl.value = region;

    try {
      const resp = await fetch(`/api/region-threats?region=${encodeURIComponent(region)}`);
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      const data = await resp.json();
      const channels = Array.isArray(data.channels) ? data.channels : [];
      const posts = Array.isArray(data.posts) ? data.posts : [];
      chatThreats = Array.isArray(data.threats) ? data.threats : [];
      renderMapAndList();
      renderThreats();

      const renderChannelIcon = (avatar, label, title, cls) => {
        const cleanLabel = String(label || '').replace(/^@/, '');
        const initials = (cleanLabel.slice(0, 2) || 'TG').toUpperCase();
        const tip = escapeHtml(title && title !== label ? `${title} (${label})` : label);
        if (avatar) {
          return `<span class="region-ch-avatar-wrap ${cls}" title="${tip}"><img class="region-ch-avatar-img" src="${escapeHtml(avatar)}" alt="${escapeHtml(label)}" referrerpolicy="no-referrer" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';"><span class="region-ch-avatar-fallback" style="display:none;">${escapeHtml(initials)}</span></span>`;
        }
        return `<span class="region-ch-avatar-wrap ${cls}" title="${tip}"><span class="region-ch-avatar-fallback">${escapeHtml(initials)}</span></span>`;
      };

      channelsEl.innerHTML = channels
        .map(
          (ch) =>
            `<a class="region-channel-icon-link" href="https://t.me/${encodeURIComponent(ch.handle)}" target="_blank" rel="noopener noreferrer" title="${escapeHtml((ch.title || ch.label) + ' (' + ch.label + ')')}" aria-label="${escapeHtml(ch.label)}">${renderChannelIcon(ch.avatar, ch.label || '@' + ch.handle, ch.title, 'is-header-icon')}</a>`
        )
        .join('');

      if (!posts.length) {
        feedEl.innerHTML = '<div class="loading-placeholder">Наразі немає свіжих повідомлень у каналах цього регіону.</div>';
        return;
      }

      const makePostKey = (p) => `${p.publishedAt || ''}|${p.url || ''}|${(p.text || '').slice(0, 40)}`;
      const newestKey = makePostKey(posts[0]);
      const prevKey = lastKnownPostKeyByRegion[region];
      const knownSet = seenPostKeysByRegion[region];
      if (!knownSet) {
        seenPostKeysByRegion[region] = new Set(posts.map(makePostKey));
      } else {
        let added = 0;
        posts.forEach((p) => {
          const k = makePostKey(p);
          if (!knownSet.has(k)) {
            knownSet.add(k);
            added += 1;
          }
        });
        if (added > 0) {
          const chatCardEl = document.getElementById('regionChatCard');
          const isOpen = Boolean(chatCardEl && chatCardEl.classList.contains('is-open'));
          if (!isOpen) {
            sessionUnreadCount += added;
            updateRadarUnreadBadge();
          }
        }
      }
      if (prevKey && prevKey !== newestKey) {
        playChatNotifySound();
      }
      lastKnownPostKeyByRegion[region] = newestKey;

      feedEl.innerHTML = posts
        .map(
          (p) => `
          <article class="region-chat-post">
            <div class="region-chat-post-meta">
              <a class="region-chat-post-channel" href="${escapeHtml(p.url || '#')}" target="_blank" rel="noopener noreferrer" title="${escapeHtml((p.title || p.handle || '') + ' (' + (p.handle || '') + ')')}" aria-label="${escapeHtml(p.handle || '')}">
                ${renderChannelIcon(p.avatar, p.handle, p.title, 'is-post-icon')}
              </a>
              <span class="region-chat-post-time">${escapeHtml(formatChatTime(p.publishedAt))}</span>
            </div>
            <div class="region-chat-post-text">${escapeHtml(p.text || '')}</div>
          </article>`
        )
        .join('');
    } catch (err) {
      console.error('Failed to load regional threats chat:', err);
      feedEl.innerHTML = '<div class="loading-placeholder">Не вдалося завантажити повідомлення регіонального чату.</div>';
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
      chatCardEl.classList.toggle('is-open', open);
      chatCardEl.setAttribute('aria-hidden', String(!open));
      btnToggle.classList.toggle('is-hidden', open);
      btnToggle.setAttribute('aria-expanded', String(open));
      if (open) {
        sessionUnreadCount = 0;
        updateRadarUnreadBadge();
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
      .map((reg) => `<option value="${escapeHtml(reg)}">${escapeHtml(reg)}</option>`)
      .join('');

    selectEl.addEventListener('change', () => {
      isRegionResolved = true;
      prevMonitoredRegionStatus = latestAlerts && latestAlerts.regions && latestAlerts.regions[selectEl.value]
        ? latestAlerts.regions[selectEl.value].status
        : null;
      if (methodEl) methodEl.textContent = 'Регіон обрано вручну';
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
    try {
      const geoResp = await fetch('/api/geo-region');
      if (geoResp.ok) {
        const geoJson = await geoResp.json();
        if (geoJson && geoJson.region) {
          detectedRegion = geoJson.region;
          if (geoJson.method === 'cloudflare' || geoJson.method === 'ip') {
            isRegionResolved = true;
            methodLabel = 'Визначено автоматично за вашою IP-геолокацією';
          }
        }
      }
    } catch {}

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
      bootstrap();
      initRegionChat();
    });
  } else {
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
