(function () {
  const SPEC_STORAGE_KEY = 'kray_delivery_spec_v1';
  const TRACK_STORAGE_KEY = 'kray_delivery_tracks_v1';

  function detectLang() {
    const p = (window.location.pathname || '').toLowerCase();
    if (p === '/ru' || p.startsWith('/ru/')) return 'ru';
    if (p === '/en' || p.startsWith('/en/')) return 'en';
    return 'uk';
  }
  const LANG = detectLang();

  const I18N = {
    uk: {
      badge: 'WEB TOOLS • КАЛЬКУЛЯТОР ДОСТАВКИ',
      pillVehicles: '7 класів авто', pillFuel: 'Живе пальне + НБУ', pillTrack: '10+ служб трекінгу',
      title: 'Калькулятор доставки вантажів і трекінг посилок онлайн',
      subtitle: 'Оберіть тип авто (легкова, 1.5–20 т), розрахуйте відстань по карті та вартість із живими цінами на пальне, міжнародні тарифи й відстеження посилок по Україні та світу.',
      btnRefresh: 'Оновити',
      lblDt: 'ДП', lblLpg: 'Газ', lblCng: 'Метан', lblEv: 'Електро',
      sourceLive: (fd) => `Minfin UA (${fd}) · Укравтогаз · EVBOOST`,
      sourceFallback: (fd) => `Базові тарифи (${fd})`,
      sourceOffline: 'Офлайн-режим (ручні тарифи)',
      tabDomestic: 'Вантажоперевезення (Україна)',
      tabIntl: 'Міжнародні тарифи',
      tabTrack: 'Відстеження посилок',
      vehTitle: 'Тип транспорту',
      btnReset: 'Скинути',
      fromLbl: 'Звідки', toLbl: 'Куди', btnRoute: 'Маршрут',
      routeLoading: 'Шукаю маршрут…',
      routeErr: 'Не вдалося побудувати маршрут — вкажіть км вручну',
      distLbl: 'Відстань (км)', sufKm: 'км',
      fuelTypeLbl: 'Тип пального', fuelPriceLbl: 'Ціна пального',
      consLbl: 'Витрата на 100 км', rateKmLbl: 'Ставка водій / аморт.',
      dispatchLbl: 'Подача авто', cargoWLbl: 'Вага вантажу', sufTon: 'т',
      extrasLbl: 'Додатково (вантажники, платні дороги)', marginLbl: 'Націнка / запас (%)',
      roundTrip: 'Туди й назад (×2 км)', incFuel: 'Додавати пальне до ставки ₴/км',
      btnAddSpec: 'У розрахунок',
      resTotal: 'Разом за доставку', resFuel: 'Витрати на пальне',
      resPerKm: 'Ціна за 1 км', resPerTon: 'Ціна за 1 тонну',
      etaPrefix: 'Орієнт. час', hrs: 'год', min: 'хв',
      liters: 'л', sufPrice: '₴/л', sufRateKm: '₴/км', cubic: 'м³', sufPriceCng: '₴/м³', kwh: 'кВт·г', sufPriceEv: '₴/кВт',
      dieselOnly: 'Для 7, 10 та 20 т доступний лише дизель',
      fuelOpts: { dt: 'Дизель (ДП)', a95: 'Бензин А-95', lpg: 'Автогаз (LPG)', cng: 'Метан (CNG)', ev: 'Електро (кВт·год)' },
      loadOpts: { '1': 'FTL — повна машина (100%)', '0.55': 'LTL — збірний (½ машини)', '0.28': 'LTL — палета / догруз (¼)' },
      zoneOpts: { eu: 'Європа (PL, DE, CZ, RO…)', uk: 'Велика Британія (UK)', us: 'США / Канада', asia: 'Китай / Азія / Туреччина' },
      sampleNp: 'Нова Пошта', sampleUp: 'Укрпошта (S10)', notePh: 'Напр.: Замовлення зі складу', swapTitle: 'Поміняти місцями',
      ariaRates: 'Актуальні ціни на пальне', ariaModes: 'Режими сервісу',
      geoBtnTitle: 'Визначити моє місцезнаходження', geoLoading: 'Визначаю…',
      geoOk: (c) => `Геолокація: ${c}`, geoDenied: 'Доступ до геолокації заборонено',
      geoUnsupported: 'Браузер не підтримує геолокацію', geoFailed: 'Не вдалося визначити місто',
      closeMap: 'Сховати карту',
      routePromptTitle: 'Вкажіть міста або натисніть «Маршрут»',
      routePromptSub: 'Можна визначити місто відправлення за геолокацією (кнопка прицілу біля поля «Звідки») або обрати швидкий напрямок. Після побудови маршруту тут відкриється карта, параметри та розрахунок вартості.',
      errFromEmpty: 'Вкажіть місто відправлення («Звідки»)',
      errToEmpty: 'Вкажіть місто призначення («Куди»)',
      errInvalidName: (v) => `Перевірте назву міста: «${v}»`,
      errSameCity: 'Міста відправлення та призначення збігаються',
      errFromNotFound: (v) => `Місто «${v}» не знайдено — оберіть варіант зі списку`,
      errToNotFound: (v) => `Місто «${v}» не знайдено — оберіть варіант зі списку`,
      suggestNoMatch: 'Місто не знайдено — перевірте назву',
      btnBackMap: 'Внутрішній розрахунок',
      intlBorderHrsLbl: 'Простій на кордоні (год)',
      intlDriveEta: 'У дорозі',
      intlEtaLine: (drv, bh, tot) => `${drv} + кордон ~${bh} год = ${tot}`,
      intlBadgeBorder: (bh) => `+~${bh} год кордон`,
      intlAutoBanner: (f, fcc, t, tcc, km, drv, bh, tot) => `🌍 Міжнародний маршрут: ${f} (${fcc}) → ${t} (${tcc}) · ${km} км · ≈ ${tot} (${drv} + кордон ${bh} год)`,
      intlAutoToast: (fcc, tcc) => `🌍 Маршрут ${fcc} → ${tcc}: увімкнено міжнародні тарифи`,
      tripIntercity: 'Міжмісто', tripCity: 'По місту (погодинно)',
      cityModeLbl: 'Місто доставки', cityHrsLbl: 'Тривалість роботи', cityMinHrsLbl: 'Мін. замовлення',
      cityRateHLbl: 'Ставка авто', cityDispLbl: 'Подача авто', cityLoadersLbl: 'Вантажники',
      cityLoaderRateLbl: 'Ставка вантажника', cityOutKmLbl: 'Виїзд за місто',
      cityExtrasLbl: 'Доп. послуги (поверхи, гідроборт)', cityMarginLbl: 'Націнка / запас (%)',
      cityOutRT: 'Виїзд за місто туди й назад (×2 км)',
      cityResTotLbl: 'Разом по місту', cityResAutoLbl: 'Авто (подача + години)',
      cityResLoadersLbl: 'Вантажники', cityResOutLbl: 'Виїзд за місто',
      cityLegAuto: 'Авто', cityLegLoaders: 'Вантажники', cityLegOut: 'Виїзд / доп.', cityLegMargin: 'Націнка',
      cityBillable: (h) => `Оплач.: ${h} год`,
      cityLoadersSub: (n, h) => `${n} ос. × ${h} год`,
      cityOutSub: (km, r) => `${km} км × ${r} ₴/км`,
      cityTag: (h) => `по місту · ${h} год`,
      cityAutoToast: '🏙️ Один і той самий населений пункт — увімкнено погодинний режим по місту',
      sufRateH: '₴/год', sufLoaders: 'ос.',
      legFuel: 'Паливо', legDriver: 'Ставка', legExtra: 'Подача / доп.', legMargin: 'Націнка',
      specTitle: '📋 Кошторис та історія розрахунків',
      specHint: 'Зберігається локально у браузері. Можна скопіювати CSV або роздрукувати в PDF.',
      printSub: 'Розрахунок доставки вантажів',
      btnCsv: 'Копіювати CSV', btnPdf: 'Друк / PDF', btnClear: 'Очистити',
      thRoute: 'Маршрут', thVeh: 'Транспорт', thKm: 'Відстань', thFuel: 'Паливо', thRateKm: '₴/км', thTotal: 'Разом',
      totalRow: 'Разом:',
      intlRoadTitle: '🌍 Міжнародні автоперевезення (FTL / EUR)',
      intlRoadSub: 'Орієнтовні ринкові тарифи з перерахунком за живим курсом НБУ. Усі значення можна змінювати вручну.',
      corridorLbl: 'Напрямок', intlVehLbl: 'Клас авто', intlKmLbl: 'Відстань (км)',
      intlRateLbl: 'Ставка (€/км)', intlBorderLbl: 'Митниця / дозволи (€)', intlLoadLbl: 'Тип завантаження',
      intlTotEur: 'Вартість (EUR)', intlTotUsd: 'Еквівалент (USD)', intlDays: 'Орієнт. строк',
      intlNote: 'З урахуванням кордону', days: 'дн.',
      tariffRefTitle: 'Довідкова таблиця коридорів (для 20 т FTL, €)',
      thCor: 'Коридор', thCorKm: 'км', thCorRate: '€/км', thCorBorder: 'Кордон', thCorTot: 'Орієнтир', thCorDays: 'Дні',
      intlParcelTitle: "📦 Міжнародна посилка (об'ємна вага)",
      intlParcelSub: "Оцінка розрахункової ваги (фактична vs об'ємна Д×Ш×В/5000) та орієнтовних тарифів перевізників.",
      zoneLbl: 'Зона доставки', pwLbl: 'Фактична вага (кг)',
      plLbl: 'Довжина (см)', pwLbl2: 'Ширина (см)', phLbl: 'Висота (см)', chargeableLbl: 'Розрахункова вага',
      volHint: (act, vol) => `Фактична: ${act} кг · Об'ємна: ${vol} кг → до оплати більша.`,
      intlDisclaimer: '* Тарифи мають довідковий характер. Точну ціну підтверджуйте у відповідного перевізника перед відправленням.',
      trackTitle: '📦 Відстеження посилок — Україна та світ',
      trackSub: 'Автоматично визначає службу за форматом трек-номера (Нова Пошта, Укрпошта, Meest, DHL, UPS, FedEx, AliExpress, InPost та інші) і відкриває офіційну сторінку перевірки в один клік.',
      trackNumLbl: 'Трек-номер / ТТН', trackNoteLbl: "Підпис (необов'язково)",
      btnTrack: 'Перевірити', samplesLbl: 'Приклади форматів:',
      trackHistTitle: 'Збережені посилки', btnClearTr: 'Очистити список',
      detectedLabel: 'Визначена служба',
      openOfficial: 'Відкрити на офіційному сайті',
      copyNum: 'Копіювати номер',
      trackHintOk: 'Натисніть кнопку нижче, щоб відкрити статус на офіційній сторінці перевізника або в універсальному трекері.',
      trackHintUnknown: 'Формат не вдалося однозначно визначити — скористайтесь універсальними трекерами 17TRACK, ParcelsApp або Track24.',
      trackEmpty: 'Введіть трек-номер / ТТН',
      toastAdded: 'Додано в кошторис',
      toastCopied: 'Скопійовано в буфер',
      toastRatesOk: 'Тарифи оновлено',
      toastInvalidDist: 'Вкажіть коректну відстань',
      seoH2: 'Як точно порахувати вартість доставки вантажу та відстежити посилку',
      seoLead: 'Калькулятор розраховує собівартість і ринкову ціну вантажоперевезень для 7 популярних типів авто (легкова, 1.5 т, 3 т, 5 т, 7 т, 10 т, 20 т) з урахуванням реальної відстані по автошляхах, актуальних цін на А-95, дизель і газ в Україні та офіційних курсів EUR/USD/PLN НБУ.',
      c1T: '⛽ Динамічні ціни на пальне',
      c1P: 'Дані про середні ціни на бензин А-95, дизельне паливо та пропан-бутан автоматично оновлюються з Minfin UA, а для метану (CNG) підставляється актуальний тариф АГНКС. Для власної паливної картки чи АЗС можна вписати будь-яку ціну вручну.',
      c2T: '🗺️ Автомаршрут і міжнародні тарифи',
      c2P: 'Введіть два міста — сервіс визначить реальний дорожній кілометраж і час у дорозі через OpenStreetMap/OSRM та покаже маршрут на карті. Для Європи й Туреччини є таблиця коридорів у євро з перерахунком за курсом НБУ.',
      c3T: '📦 Трекінг без реєстрації',
      c3P: 'Миттєве розпізнавання ТТН Нової Пошти, Укрпошти, Meest, DHL, UPS, FedEx, AliExpress/Cainiao, InPost та міжнародного стандарту S10. Усі номери зберігаються лише у вашому браузері.',
      disclaimer: '* Усі розрахунки є орієнтовними. Фактична вартість перевезення залежить від сезонності, типу кузова (тент, рефрижератор, борт), черг на кордоні та умов перевізника.'
    },
    ru: {
      badge: 'WEB TOOLS • КАЛЬКУЛЯТОР ДОСТАВКИ',
      pillVehicles: '7 классов авто', pillFuel: 'Живое топливо + НБУ', pillTrack: '10+ служб трекинга',
      title: 'Калькулятор доставки грузов и трекинг посылок онлайн',
      subtitle: 'Выберите тип авто (легковая, 1.5–20 т), рассчитайте расстояние по карте и стоимость с живыми ценами на топливо, международные тарифы и отслеживание посылок по Украине и миру.',
      btnRefresh: 'Обновить',
      lblDt: 'ДТ', lblLpg: 'Газ', lblCng: 'Метан', lblEv: 'Электро',
      sourceLive: (fd) => `Minfin UA (${fd}) · Укравтогаз · EVBOOST`,
      sourceFallback: (fd) => `Базовые тарифы (${fd})`,
      sourceOffline: 'Офлайн-режим (ручные тарифы)',
      tabDomestic: 'Грузоперевозки (Украина)',
      tabIntl: 'Международные тарифы',
      tabTrack: 'Отслеживание посылок',
      vehTitle: 'Тип транспорта',
      btnReset: 'Сбросить',
      fromLbl: 'Откуда', toLbl: 'Куда', btnRoute: 'Маршрут',
      routeLoading: 'Ищу маршрут…',
      routeErr: 'Не удалось построить маршрут — укажите км вручную',
      distLbl: 'Расстояние (км)', sufKm: 'км',
      fuelTypeLbl: 'Тип топлива', fuelPriceLbl: 'Цена топлива',
      consLbl: 'Расход на 100 км', rateKmLbl: 'Ставка водитель / аморт.',
      dispatchLbl: 'Подача авто', cargoWLbl: 'Вес груза', sufTon: 'т',
      extrasLbl: 'Дополнительно (грузчики, платные дороги)', marginLbl: 'Наценка / запас (%)',
      roundTrip: 'Туда и обратно (×2 км)', incFuel: 'Добавлять топливо к ставке ₴/км',
      btnAddSpec: 'В расчёт',
      resTotal: 'Итого за доставку', resFuel: 'Затраты на топливо',
      resPerKm: 'Цена за 1 км', resPerTon: 'Цена за 1 тонну',
      etaPrefix: 'Ориент. время', hrs: 'ч', min: 'мин',
      liters: 'л', sufPrice: '₴/л', sufRateKm: '₴/км', cubic: 'м³', sufPriceCng: '₴/м³', kwh: 'кВт·ч', sufPriceEv: '₴/кВт',
      dieselOnly: 'Для 7, 10 и 20 т доступен только дизель',
      fuelOpts: { dt: 'Дизель (ДТ)', a95: 'Бензин А-95', lpg: 'Автогаз (LPG)', cng: 'Метан (CNG)', ev: 'Электро (кВт·ч)' },
      loadOpts: { '1': 'FTL — полная машина (100%)', '0.55': 'LTL — сборный (½ машины)', '0.28': 'LTL — палета / догруз (¼)' },
      zoneOpts: { eu: 'Европа (PL, DE, CZ, RO…)', uk: 'Великобритания (UK)', us: 'США / Канада', asia: 'Китай / Азия / Турция' },
      sampleNp: 'Нова Пошта', sampleUp: 'Укрпошта (S10)', notePh: 'Напр.: Заказ со склада', swapTitle: 'Поменять местами',
      ariaRates: 'Актуальные цены на топливо', ariaModes: 'Режимы сервиса',
      geoBtnTitle: 'Определить моё местоположение', geoLoading: 'Определяю…',
      geoOk: (c) => `Геолокация: ${c}`, geoDenied: 'Доступ к геолокации запрещён',
      geoUnsupported: 'Браузер не поддерживает геолокацию', geoFailed: 'Не удалось определить город',
      closeMap: 'Скрыть карту',
      routePromptTitle: 'Укажите города или нажмите «Маршрут»',
      routePromptSub: 'Можно определить город отправления по геолокации (кнопка прицела у поля «Откуда») или выбрать быстрое направление. После построения маршрута здесь откроется карта, параметры и расчёт стоимости.',
      errFromEmpty: 'Укажите город отправления («Откуда»)',
      errToEmpty: 'Укажите город назначения («Куда»)',
      errInvalidName: (v) => `Проверьте название города: «${v}»`,
      errSameCity: 'Города отправления и назначения совпадают',
      errFromNotFound: (v) => `Город «${v}» не найден — выберите вариант из списка`,
      errToNotFound: (v) => `Город «${v}» не найден — выберите вариант из списка`,
      suggestNoMatch: 'Город не найден — проверьте название',
      btnBackMap: 'Внутренний расчёт',
      intlBorderHrsLbl: 'Простой на границе (ч)',
      intlDriveEta: 'В пути',
      intlEtaLine: (drv, bh, tot) => `${drv} + граница ~${bh} ч = ${tot}`,
      intlBadgeBorder: (bh) => `+~${bh} ч граница`,
      intlAutoBanner: (f, fcc, t, tcc, km, drv, bh, tot) => `🌍 Международный маршрут: ${f} (${fcc}) → ${t} (${tcc}) · ${km} км · ≈ ${tot} (${drv} + граница ${bh} ч)`,
      intlAutoToast: (fcc, tcc) => `🌍 Маршрут ${fcc} → ${tcc}: включены международные тарифы`,
      tripIntercity: 'Межгород', tripCity: 'По городу (почасово)',
      cityModeLbl: 'Город доставки', cityHrsLbl: 'Длительность работы', cityMinHrsLbl: 'Мин. заказ',
      cityRateHLbl: 'Ставка авто', cityDispLbl: 'Подача авто', cityLoadersLbl: 'Грузчики',
      cityLoaderRateLbl: 'Ставка грузчика', cityOutKmLbl: 'Выезд за город',
      cityExtrasLbl: 'Доп. услуги (этажи, гидроборт)', cityMarginLbl: 'Наценка / запас (%)',
      cityOutRT: 'Выезд за город туда и обратно (×2 км)',
      cityResTotLbl: 'Итого по городу', cityResAutoLbl: 'Авто (подача + часы)',
      cityResLoadersLbl: 'Грузчики', cityResOutLbl: 'Выезд за город',
      cityLegAuto: 'Авто', cityLegLoaders: 'Грузчики', cityLegOut: 'Выезд / доп.', cityLegMargin: 'Наценка',
      cityBillable: (h) => `Оплач.: ${h} ч`,
      cityLoadersSub: (n, h) => `${n} чел. × ${h} ч`,
      cityOutSub: (km, r) => `${km} км × ${r} ₴/км`,
      cityTag: (h) => `по городу · ${h} ч`,
      cityAutoToast: '🏙️ Один и тот же город — включён почасовой режим по городу',
      sufRateH: '₴/ч', sufLoaders: 'чел.',
      legFuel: 'Топливо', legDriver: 'Ставка', legExtra: 'Подача / доп.', legMargin: 'Наценка',
      specTitle: '📋 Смета и история расчётов',
      specHint: 'Сохраняется локально в браузере. Можно скопировать CSV или распечатать в PDF.',
      printSub: 'Расчёт доставки грузов',
      btnCsv: 'Копировать CSV', btnPdf: 'Печать / PDF', btnClear: 'Очистить',
      thRoute: 'Маршрут', thVeh: 'Транспорт', thKm: 'Расстояние', thFuel: 'Топливо', thRateKm: '₴/км', thTotal: 'Итого',
      totalRow: 'Итого:',
      intlRoadTitle: '🌍 Международные автоперевозки (FTL / EUR)',
      intlRoadSub: 'Ориентировочные рыночные тарифы с пересчётом по живому курсу НБУ. Все значения можно менять вручную.',
      corridorLbl: 'Направление', intlVehLbl: 'Класс авто', intlKmLbl: 'Расстояние (км)',
      intlRateLbl: 'Ставка (€/км)', intlBorderLbl: 'Таможня / разрешения (€)', intlLoadLbl: 'Тип загрузки',
      intlTotEur: 'Стоимость (EUR)', intlTotUsd: 'Эквивалент (USD)', intlDays: 'Ориент. срок',
      intlNote: 'С учётом границы', days: 'дн.',
      tariffRefTitle: 'Справочная таблица коридоров (для 20 т FTL, €)',
      thCor: 'Коридор', thCorKm: 'км', thCorRate: '€/км', thCorBorder: 'Граница', thCorTot: 'Ориентир', thCorDays: 'Дни',
      intlParcelTitle: '📦 Международная посылка (объёмный вес)',
      intlParcelSub: 'Оценка расчётного веса (фактический vs объёмный Д×Ш×В/5000) и ориентировочных тарифов перевозчиков.',
      zoneLbl: 'Зона доставки', pwLbl: 'Фактический вес (кг)',
      plLbl: 'Длина (см)', pwLbl2: 'Ширина (см)', phLbl: 'Высота (см)', chargeableLbl: 'Расчётный вес',
      volHint: (act, vol) => `Фактический: ${act} кг · Объёмный: ${vol} кг → к оплате больший.`,
      intlDisclaimer: '* Тарифы носят справочный характер. Точную цену уточняйте у выбранного перевозчика перед отправкой.',
      trackTitle: '📦 Отслеживание посылок — Украина и мир',
      trackSub: 'Автоматически определяет службу по формату трек-номера (Нова Пошта, Укрпошта, Meest, DHL, UPS, FedEx, AliExpress, InPost и др.) и открывает официальную страницу проверки в один клик.',
      trackNumLbl: 'Трек-номер / ТТН', trackNoteLbl: 'Подпись (необязательно)',
      btnTrack: 'Проверить', samplesLbl: 'Примеры форматов:',
      trackHistTitle: 'Сохранённые посылки', btnClearTr: 'Очистить список',
      detectedLabel: 'Определённая служба',
      openOfficial: 'Открыть на официальном сайте',
      copyNum: 'Копировать номер',
      trackHintOk: 'Нажмите кнопку ниже, чтобы открыть статус на официальной странице перевозчика или в универсальном трекере.',
      trackHintUnknown: 'Формат не удалось определить однозначно — воспользуйтесь универсальными трекерами 17TRACK, ParcelsApp или Track24.',
      trackEmpty: 'Введите трек-номер / ТТН',
      toastAdded: 'Добавлено в смету',
      toastCopied: 'Скопировано в буфер',
      toastRatesOk: 'Тарифы обновлены',
      toastInvalidDist: 'Укажите корректное расстояние',
      seoH2: 'Как точно посчитать стоимость доставки груза и отследить посылку',
      seoLead: 'Калькулятор рассчитывает себестоимость и рыночную цену грузоперевозок для 7 популярных типов авто (легковая, 1.5 т, 3 т, 5 т, 7 т, 10 т, 20 т) с учётом реального расстояния по дорогам, актуальных цен на А-95, дизель и газ в Украине и официальных курсов EUR/USD/PLN НБУ.',
      c1T: '⛽ Динамические цены на топливо',
      c1P: 'Данные о средних ценах на бензин А-95, дизель и пропан-бутан автоматически подтягиваются с Minfin UA, а для метана (CNG) подставляется актуальный тариф АГНКС. Для своей топливной карты или АЗС цену можно ввести вручную.',
      c2T: '🗺️ Автомаршрут и международные тарифы',
      c2P: 'Введите два города — сервис определит реальный дорожный километраж и время в пути через OpenStreetMap/OSRM и покажет маршрут на карте. Для Европы и Турции доступна таблица коридоров в евро с пересчётом по курсу НБУ.',
      c3T: '📦 Трекинг без регистрации',
      c3P: 'Мгновенное распознавание ТТН Новой Пошты, Укрпошты, Meest, DHL, UPS, FedEx, AliExpress/Cainiao, InPost и стандарта S10. Все номера хранятся только в вашем браузере.',
      disclaimer: '* Все расчёты являются ориентировочными. Фактическая стоимость зависит от сезонности, типа кузова (тент, рефрижератор, борт), очередей на границе и условий перевозчика.'
    },
    en: {
      badge: 'WEB TOOLS • DELIVERY CALCULATOR',
      pillVehicles: '7 vehicle classes', pillFuel: 'Live fuel + NBU FX', pillTrack: '10+ carriers',
      title: 'Online Freight Delivery Calculator & Parcel Tracker',
      subtitle: 'Pick a vehicle (car, 1.5–20 t), compute road distance on the map with live Ukrainian fuel prices, estimate international tariffs, and track domestic & global parcels.',
      btnRefresh: 'Refresh',
      lblDt: 'Diesel', lblLpg: 'LPG', lblCng: 'CNG', lblEv: 'EV',
      sourceLive: (fd) => `Minfin UA (${fd}) · Ukravtogaz · EVBOOST`,
      sourceFallback: (fd) => `Baseline (${fd})`,
      sourceOffline: 'Offline mode (manual rates)',
      tabDomestic: 'Freight (Ukraine)',
      tabIntl: 'International Tariffs',
      tabTrack: 'Parcel Tracking',
      vehTitle: 'Vehicle Class',
      btnReset: 'Reset',
      fromLbl: 'Origin', toLbl: 'Destination', btnRoute: 'Route',
      routeLoading: 'Finding route…',
      routeErr: 'Could not build route — enter km manually',
      distLbl: 'Distance (km)', sufKm: 'km',
      fuelTypeLbl: 'Fuel type', fuelPriceLbl: 'Fuel price',
      consLbl: 'Fuel per 100 km', rateKmLbl: 'Driver / wear rate',
      dispatchLbl: 'Dispatch fee', cargoWLbl: 'Cargo weight', sufTon: 't',
      extrasLbl: 'Extras (loaders, tolls)', marginLbl: 'Margin / buffer (%)',
      roundTrip: 'Round trip (×2 km)', incFuel: 'Add fuel cost on top of ₴/km rate',
      btnAddSpec: 'Add to estimate',
      resTotal: 'Total Delivery Cost', resFuel: 'Fuel Cost',
      resPerKm: 'Cost per 1 km', resPerTon: 'Cost per 1 ton',
      etaPrefix: 'Est. drive', hrs: 'h', min: 'm',
      liters: 'L', sufPrice: '₴/L', sufRateKm: '₴/km', cubic: 'm³', sufPriceCng: '₴/m³', kwh: 'kWh', sufPriceEv: '₴/kWh',
      dieselOnly: 'Diesel only for 7 t, 10 t, and 20 t trucks',
      fuelOpts: { dt: 'Diesel', a95: 'Gasoline A-95', lpg: 'LPG (Autogas)', cng: 'Methane (CNG)', ev: 'Electric (kWh)' },
      loadOpts: { '1': 'FTL — full truck (100%)', '0.55': 'LTL — groupage (½ truck)', '0.28': 'LTL — pallet / partial (¼)' },
      zoneOpts: { eu: 'Europe (PL, DE, CZ, RO…)', uk: 'United Kingdom (UK)', us: 'USA / Canada', asia: 'China / Asia / Turkey' },
      sampleNp: 'Nova Poshta', sampleUp: 'Ukrposhta (S10)', notePh: 'e.g. Warehouse order', swapTitle: 'Swap cities',
      ariaRates: 'Live fuel prices', ariaModes: 'Service modes',
      geoBtnTitle: 'Use my location', geoLoading: 'Locating…',
      geoOk: (c) => `Location: ${c}`, geoDenied: 'Location permission denied',
      geoUnsupported: 'Geolocation is not supported by this browser', geoFailed: 'Could not detect your city',
      closeMap: 'Hide map',
      routePromptTitle: 'Enter cities or click “Route”',
      routePromptSub: 'Use the crosshair button next to Origin for GPS geolocation, or pick a quick route. Once built, the map, editable parameters, and cost breakdown will appear here.',
      errFromEmpty: 'Enter an origin city',
      errToEmpty: 'Enter a destination city',
      errInvalidName: (v) => `Check city name: “${v}”`,
      errSameCity: 'Origin and destination cities are identical',
      errFromNotFound: (v) => `City “${v}” was not found — pick a match from the list`,
      errToNotFound: (v) => `City “${v}” was not found — pick a match from the list`,
      suggestNoMatch: 'No matching city found — check spelling',
      btnBackMap: 'Domestic freight',
      intlBorderHrsLbl: 'Border wait (hours)',
      intlDriveEta: 'Drive time',
      intlEtaLine: (drv, bh, tot) => `${drv} + border ~${bh}h = ${tot}`,
      intlBadgeBorder: (bh) => `+~${bh}h border`,
      intlAutoBanner: (f, fcc, t, tcc, km, drv, bh, tot) => `🌍 Cross-border route: ${f} (${fcc}) → ${t} (${tcc}) · ${km} km · ≈ ${tot} (${drv} + ${bh}h border)`,
      intlAutoToast: (fcc, tcc) => `🌍 Route ${fcc} → ${tcc}: switched to international tariffs`,
      tripIntercity: 'Intercity', tripCity: 'In-city (hourly)',
      cityModeLbl: 'City', cityHrsLbl: 'Work duration', cityMinHrsLbl: 'Min. order',
      cityRateHLbl: 'Hourly rate', cityDispLbl: 'Dispatch fee', cityLoadersLbl: 'Loaders',
      cityLoaderRateLbl: 'Loader rate', cityOutKmLbl: 'Out-of-city distance',
      cityExtrasLbl: 'Extras (stairs, tail-lift)', cityMarginLbl: 'Margin / buffer (%)',
      cityOutRT: 'Out-of-city round trip (×2 km)',
      cityResTotLbl: 'In-city Total', cityResAutoLbl: 'Vehicle (dispatch + hours)',
      cityResLoadersLbl: 'Loaders', cityResOutLbl: 'Out-of-city',
      cityLegAuto: 'Vehicle', cityLegLoaders: 'Loaders', cityLegOut: 'Out / extras', cityLegMargin: 'Margin',
      cityBillable: (h) => `Billed: ${h} h`,
      cityLoadersSub: (n, h) => `${n} × ${h} h`,
      cityOutSub: (km, r) => `${km} km × ${r} ₴/km`,
      cityTag: (h) => `in-city · ${h} h`,
      cityAutoToast: '🏙️ Same city detected — switched to hourly in-city mode',
      sufRateH: '₴/h', sufLoaders: 'ppl',
      legFuel: 'Fuel', legDriver: 'Rate', legExtra: 'Dispatch / extras', legMargin: 'Margin',
      specTitle: '📋 Delivery Estimate & History',
      specHint: 'Stored locally in your browser. Export as CSV or print to PDF.',
      printSub: 'Freight Delivery Estimate',
      btnCsv: 'Copy CSV', btnPdf: 'Print / PDF', btnClear: 'Clear',
      thRoute: 'Route', thVeh: 'Vehicle', thKm: 'Distance', thFuel: 'Fuel', thRateKm: '₴/km', thTotal: 'Total',
      totalRow: 'Total:',
      intlRoadTitle: '🌍 International Road Freight (FTL / EUR)',
      intlRoadSub: 'Indicative market rates converted using live NBU FX rates. Every field is editable.',
      corridorLbl: 'Corridor', intlVehLbl: 'Vehicle class', intlKmLbl: 'Distance (km)',
      intlRateLbl: 'Rate (€/km)', intlBorderLbl: 'Customs / permits (€)', intlLoadLbl: 'Load type',
      intlTotEur: 'Cost (EUR)', intlTotUsd: 'Equivalent (USD)', intlDays: 'Est. transit',
      intlNote: 'Incl. border crossing', days: 'days',
      tariffRefTitle: 'Corridor reference table (20 t FTL, €)',
      thCor: 'Corridor', thCorKm: 'km', thCorRate: '€/km', thCorBorder: 'Border', thCorTot: 'Estimate', thCorDays: 'Days',
      intlParcelTitle: '📦 International Parcel (Volumetric Weight)',
      intlParcelSub: 'Compare actual vs volumetric weight (L×W×H/5000) and indicative carrier pricing.',
      zoneLbl: 'Destination zone', pwLbl: 'Actual weight (kg)',
      plLbl: 'Length (cm)', pwLbl2: 'Width (cm)', phLbl: 'Height (cm)', chargeableLbl: 'Chargeable weight',
      volHint: (act, vol) => `Actual: ${act} kg · Volumetric: ${vol} kg → billed at the higher one.`,
      intlDisclaimer: '* Indicative reference tariffs only. Confirm final rates directly with the carrier.',
      trackTitle: '📦 Parcel Tracking — Ukraine & Worldwide',
      trackSub: 'Auto-detects carrier format (Nova Poshta, Ukrposhta, Meest, DHL, UPS, FedEx, AliExpress, InPost & S10) and opens official tracking in one click.',
      trackNumLbl: 'Tracking number / TTN', trackNoteLbl: 'Label (optional)',
      btnTrack: 'Track', samplesLbl: 'Format examples:',
      trackHistTitle: 'Saved Parcels', btnClearTr: 'Clear list',
      detectedLabel: 'Detected carrier',
      openOfficial: 'Open official tracking page',
      copyNum: 'Copy number',
      trackHintOk: 'Click a button below to view live status on the carrier website or universal tracker.',
      trackHintUnknown: 'Format could not be matched uniquely — try 17TRACK, ParcelsApp, or Track24.',
      trackEmpty: 'Enter a tracking number',
      toastAdded: 'Added to estimate',
      toastCopied: 'Copied to clipboard',
      toastRatesOk: 'Rates refreshed',
      toastInvalidDist: 'Enter a valid distance',
      seoH2: 'How to Estimate Freight Delivery & Track Parcels Online',
      seoLead: 'Calculate freight delivery cost across 7 vehicle classes (car, 1.5 t, 3 t, 5 t, 7 t, 10 t, 20 t) using real road distances, live Ukrainian fuel prices (A-95, diesel, LPG), and official NBU EUR/USD/PLN rates.',
      c1T: '⛽ Live Fuel Prices',
      c1P: 'Average retail prices for A-95, diesel, and LPG in Ukraine sync from Minfin UA, while methane (CNG) uses the current station tariff. All prices stay editable for your fleet card.',
      c2T: '🗺️ Route Map & International Corridors',
      c2P: 'Enter two cities to pull real road mileage and ETA via OpenStreetMap/OSRM on an interactive map, plus EUR road freight corridors to Europe & Turkey.',
      c3T: '📦 Keyless Parcel Tracking',
      c3P: 'Instant format detection for Nova Poshta, Ukrposhta, Meest, DHL, UPS, FedEx, AliExpress/Cainiao, InPost, and S10. History stays locally in your browser.',
      disclaimer: '* All figures are estimates. Final carrier quotes depend on season, trailer type, border queues, and surcharges.'
    }
  };
  const dict = I18N[LANG] || I18N.uk;

  const VEHICLES = [
    {
      id: 'car', cap: 0.5, fuel: 'a95', fuels: ['dt', 'a95', 'lpg', 'cng', 'ev'], cons: 8.5, evCons: 18, rateKm: 11, dispatch: 300, intlMult: 0.45, borderH: 2, cityRateH: 300, cityMinH: 1, cityDisp: 200,
      uk: 'Легкова', ru: 'Легковая', en: 'Car',
      subUk: 'до 0.5 т · седан / універсал', subRu: 'до 0.5 т · седан / универсал', subEn: 'up to 0.5 t · sedan / wagon',
      icon: '<svg viewBox="0 0 64 34"><path d="M8 22l5-9h24l8 5 11 2v5H8z" stroke-width="2.2" stroke-linejoin="round"/><circle cx="19" cy="26" r="4.5" stroke-width="2.2"/><circle cx="46" cy="26" r="4.5" stroke-width="2.2"/><path d="M25 13v5M14 18h28" stroke-width="1.6"/></svg>'
    },
    {
      id: '1_5t', cap: 1.5, fuel: 'dt', fuels: ['dt', 'a95', 'lpg', 'cng'], cons: 13.5, rateKm: 18, dispatch: 500, intlMult: 0.62, borderH: 6, cityRateH: 520, cityMinH: 2, cityDisp: 520,
      uk: '1.5 т', ru: '1.5 т', en: '1.5 t',
      subUk: 'Газель / Sprinter / бус', subRu: 'Газель / Sprinter / бус', subEn: 'Cargo van / Sprinter',
      icon: '<svg viewBox="0 0 64 34"><path d="M5 10h33v15H5zM38 14h10l7 7v4H38z" stroke-width="2.2" stroke-linejoin="round"/><circle cx="16" cy="26" r="4.3" stroke-width="2.2"/><circle cx="47" cy="26" r="4.3" stroke-width="2.2"/></svg>'
    },
    {
      id: '3t', cap: 3, fuel: 'dt', fuels: ['dt', 'a95', 'lpg', 'cng'], cons: 17.5, rateKm: 24, dispatch: 700, intlMult: 0.72, borderH: 10, cityRateH: 680, cityMinH: 2, cityDisp: 680,
      uk: '3 т', ru: '3 т', en: '3 t',
      subUk: 'Малий фургон / тент', subRu: 'Малый фургон / тент', subEn: 'Small box truck',
      icon: '<svg viewBox="0 0 64 34"><rect x="4" y="8" width="35" height="17" rx="1.5" stroke-width="2.2"/><path d="M39 14h11l6 7v4H39z" stroke-width="2.2" stroke-linejoin="round"/><circle cx="16" cy="26" r="4.3" stroke-width="2.2"/><circle cx="49" cy="26" r="4.3" stroke-width="2.2"/></svg>'
    },
    {
      id: '5t', cap: 5, fuel: 'dt', fuels: ['dt', 'a95', 'lpg', 'cng'], cons: 21.5, rateKm: 30, dispatch: 900, intlMult: 0.80, borderH: 12, cityRateH: 850, cityMinH: 3, cityDisp: 850,
      uk: '5 т', ru: '5 т', en: '5 t',
      subUk: 'Середньотоннажна', subRu: 'Среднетоннажная', subEn: 'Medium rigid truck',
      icon: '<svg viewBox="0 0 64 34"><rect x="3" y="6" width="38" height="19" rx="1.5" stroke-width="2.2"/><path d="M41 13h11l6 7v5H41z" stroke-width="2.2" stroke-linejoin="round"/><circle cx="15" cy="26" r="4.3" stroke-width="2.2"/><circle cx="26" cy="26" r="4.3" stroke-width="2.2"/><circle cx="51" cy="26" r="4.3" stroke-width="2.2"/></svg>'
    },
    {
      id: '7t', cap: 7, fuel: 'dt', fuels: ['dt'], cons: 25.5, rateKm: 36, dispatch: 1100, intlMult: 0.86, borderH: 16, cityRateH: 1050, cityMinH: 3, cityDisp: 1050,
      uk: '7 т', ru: '7 т', en: '7 t',
      subUk: 'Борт / тент / гідроборт', subRu: 'Борт / тент / гидроборт', subEn: 'Heavy rigid / tail-lift',
      icon: '<svg viewBox="0 0 64 34"><rect x="2" y="5" width="40" height="20" rx="1.5" stroke-width="2.2"/><path d="M42 12h11l6 7v6H42z" stroke-width="2.2" stroke-linejoin="round"/><circle cx="14" cy="26" r="4.3" stroke-width="2.2"/><circle cx="25" cy="26" r="4.3" stroke-width="2.2"/><circle cx="52" cy="26" r="4.3" stroke-width="2.2"/></svg>'
    },
    {
      id: '10t', cap: 10, fuel: 'dt', fuels: ['dt'], cons: 29.5, rateKm: 43, dispatch: 1400, intlMult: 0.92, borderH: 20, cityRateH: 1250, cityMinH: 3, cityDisp: 1250,
      uk: '10 т', ru: '10 т', en: '10 t',
      subUk: 'Одиночка 10 тонн', subRu: 'Одиночка 10 тонн', subEn: '10-ton rigid truck',
      icon: '<svg viewBox="0 0 64 34"><rect x="2" y="4" width="42" height="20" rx="1.5" stroke-width="2.2"/><path d="M44 12h10l6 6v6H44z" stroke-width="2.2" stroke-linejoin="round"/><circle cx="13" cy="26" r="4.2" stroke-width="2.2"/><circle cx="24" cy="26" r="4.2" stroke-width="2.2"/><circle cx="35" cy="26" r="4.2" stroke-width="2.2"/><circle cx="53" cy="26" r="4.2" stroke-width="2.2"/></svg>'
    },
    {
      id: '20t', cap: 20, fuel: 'dt', fuels: ['dt'], cons: 34.5, rateKm: 54, dispatch: 1800, intlMult: 1.0, borderH: 24, cityRateH: 1750, cityMinH: 4, cityDisp: 1750,
      uk: '20 т', ru: '20 т', en: '20 t',
      subUk: 'Єврофура (13.6 м / 86 м³)', subRu: 'Еврофура (13.6 м / 86 м³)', subEn: 'Euro semi-trailer (86 m³)',
      icon: '<svg viewBox="0 0 64 34"><rect x="2" y="4" width="40" height="19" rx="1" stroke-width="2.2"/><path d="M44 11h10l6 7v6H44z" stroke-width="2.2" stroke-linejoin="round"/><path d="M42 21h2" stroke-width="2.5"/><circle cx="11" cy="26" r="3.9" stroke-width="2"/><circle cx="20" cy="26" r="3.9" stroke-width="2"/><circle cx="35" cy="26" r="3.9" stroke-width="2"/><circle cx="54" cy="26" r="3.9" stroke-width="2"/></svg>'
    }
  ];

  const CITIES = [
    { uk: 'Дніпро', ru: 'Днепр', en: 'Dnipro', lat: 48.4647, lon: 35.0462, cc: 'UA' },
    { uk: 'Київ', ru: 'Киев', en: 'Kyiv', lat: 50.4501, lon: 30.5234, cc: 'UA' },
    { uk: 'Львів', ru: 'Львов', en: 'Lviv', lat: 49.8397, lon: 24.0297, cc: 'UA' },
    { uk: 'Одеса', ru: 'Одесса', en: 'Odesa', lat: 46.4825, lon: 30.7233, cc: 'UA' },
    { uk: 'Харків', ru: 'Харьков', en: 'Kharkiv', lat: 49.9935, lon: 36.2304, cc: 'UA' },
    { uk: 'Запоріжжя', ru: 'Запорожье', en: 'Zaporizhzhia', lat: 47.8388, lon: 35.1396, cc: 'UA' },
    { uk: 'Кривий Ріг', ru: 'Кривой Рог', en: 'Kryvyi Rih', lat: 47.9105, lon: 33.3918, cc: 'UA' },
    { uk: 'Вінниця', ru: 'Винница', en: 'Vinnytsia', lat: 49.2331, lon: 28.4682, cc: 'UA' },
    { uk: 'Полтава', ru: 'Полтава', en: 'Poltava', lat: 49.5883, lon: 34.5514, cc: 'UA' },
    { uk: 'Черкаси', ru: 'Черкассы', en: 'Cherkasy', lat: 49.4444, lon: 32.0598, cc: 'UA' },
    { uk: 'Миколаїв', ru: 'Николаев', en: 'Mykolaiv', lat: 46.9750, lon: 31.9946, cc: 'UA' },
    { uk: 'Херсон', ru: 'Херсон', en: 'Kherson', lat: 46.6354, lon: 32.6169, cc: 'UA' },
    { uk: 'Івано-Франківськ', ru: 'Ивано-Франковск', en: 'Ivano-Frankivsk', lat: 48.9226, lon: 24.7111, cc: 'UA' },
    { uk: 'Тернопіль', ru: 'Тернополь', en: 'Ternopil', lat: 49.5535, lon: 25.5948, cc: 'UA' },
    { uk: 'Луцьк', ru: 'Луцк', en: 'Lutsk', lat: 50.7472, lon: 25.3254, cc: 'UA' },
    { uk: 'Рівне', ru: 'Ровно', en: 'Rivne', lat: 50.6199, lon: 26.2516, cc: 'UA' },
    { uk: 'Ужгород', ru: 'Ужгород', en: 'Uzhhorod', lat: 48.6208, lon: 22.2879, cc: 'UA' },
    { uk: 'Чернівці', ru: 'Черновцы', en: 'Chernivtsi', lat: 48.2921, lon: 25.9358, cc: 'UA' },
    { uk: 'Суми', ru: 'Сумы', en: 'Sumy', lat: 50.9077, lon: 34.7981, cc: 'UA' },
    { uk: 'Чернігів', ru: 'Чернигов', en: 'Chernihiv', lat: 51.4982, lon: 31.2893, cc: 'UA' },
    { uk: 'Житомир', ru: 'Житомир', en: 'Zhytomyr', lat: 50.2547, lon: 28.6587, cc: 'UA' },
    { uk: 'Хмельницький', ru: 'Хмельницкий', en: 'Khmelnytskyi', lat: 49.4230, lon: 26.9871, cc: 'UA' },
    { uk: 'Кропивницький', ru: 'Кропивницкий', en: 'Kropyvnytskyi', lat: 48.5079, lon: 32.2623, cc: 'UA' },
    { uk: 'Камʼянське', ru: 'Каменское', en: 'Kamianske', lat: 48.5113, lon: 34.6021, cc: 'UA' },
    { uk: 'Кременчук', ru: 'Кременчуг', en: 'Kremenchuk', lat: 49.0680, lon: 33.4204, cc: 'UA' },
    { uk: 'Біла Церква', ru: 'Белая Церковь', en: 'Bila Tserkva', lat: 49.7968, lon: 30.1153, cc: 'UA' },
    { uk: 'Варшава', ru: 'Варшава', en: 'Warsaw', lat: 52.2297, lon: 21.0122, cc: 'PL' },
    { uk: 'Краків', ru: 'Краков', en: 'Krakow', lat: 50.0647, lon: 19.9450, cc: 'PL' },
    { uk: 'Вроцлав', ru: 'Вроцлав', en: 'Wroclaw', lat: 51.1079, lon: 17.0385, cc: 'PL' },
    { uk: 'Гданськ', ru: 'Гданьск', en: 'Gdansk', lat: 54.3520, lon: 18.6466, cc: 'PL' },
    { uk: 'Берлін', ru: 'Берлин', en: 'Berlin', lat: 52.5200, lon: 13.4050, cc: 'DE' },
    { uk: 'Прага', ru: 'Прага', en: 'Prague', lat: 50.0755, lon: 14.4378, cc: 'CZ' },
    { uk: 'Братислава', ru: 'Братислава', en: 'Bratislava', lat: 48.1486, lon: 17.1077, cc: 'SK' },
    { uk: 'Будапешт', ru: 'Будапешт', en: 'Budapest', lat: 47.4979, lon: 19.0402, cc: 'HU' },
    { uk: 'Бухарест', ru: 'Бухарест', en: 'Bucharest', lat: 44.4268, lon: 26.1025, cc: 'RO' },
    { uk: 'Кишинів', ru: 'Кишинёв', en: 'Chisinau', lat: 47.0105, lon: 28.8638, cc: 'MD' },
    { uk: 'Відень', ru: 'Вена', en: 'Vienna', lat: 48.2082, lon: 16.3738, cc: 'AT' },
    { uk: 'Стамбул', ru: 'Стамбул', en: 'Istanbul', lat: 41.0082, lon: 28.9784, cc: 'TR' },
    { uk: 'Вільнюс', ru: 'Вильнюс', en: 'Vilnius', lat: 54.6872, lon: 25.2797, cc: 'LT' },
    { uk: 'Рига', ru: 'Рига', en: 'Riga', lat: 56.9496, lon: 24.1052, cc: 'LV' },
    { uk: 'Мілан', ru: 'Милан', en: 'Milan', lat: 45.4642, lon: 9.1900, cc: 'IT' },
    { uk: 'Мюнхен', ru: 'Мюнхен', en: 'Munich', lat: 48.1351, lon: 11.5820, cc: 'DE' }
  ];
  const CORRIDOR_BY_CC = {
    PL: 'ua_pl', DE: 'ua_de', CZ: 'ua_cz', SK: 'ua_sk',
    HU: 'ua_hu', RO: 'ua_ro', LT: 'ua_lt', LV: 'ua_lt',
    IT: 'ua_it', AT: 'ua_hu', TR: 'ua_tr'
  };

  const QUICK_ROUTES = [
    { from: 'dnipro', to: 'kyiv', km: 482, a: 0, b: 1 },
    { from: 'kyiv', to: 'lviv', km: 540, a: 1, b: 2 },
    { from: 'dnipro', to: 'odesa', km: 460, a: 0, b: 3 },
    { from: 'kyiv', to: 'kharkiv', km: 480, a: 1, b: 4 },
    { from: 'lviv', to: 'uzhhorod', km: 260, a: 2, b: 16 },
    { from: 'kyiv', to: 'warsaw', km: 785, a: 1, b: 26 }
  ];

  const INTL_CORRIDORS = [
    { id: 'ua_pl', uk: 'Україна ↔ Польща (Варшава)', ru: 'Украина ↔ Польша (Варшава)', en: 'Ukraine ↔ Poland (Warsaw)', km: 790, rate: 1.45, border: 280, days: '2–4' },
    { id: 'ua_de', uk: 'Україна ↔ Німеччина (Берлін)', ru: 'Украина ↔ Германия (Берлин)', en: 'Ukraine ↔ Germany (Berlin)', km: 1350, rate: 1.50, border: 350, days: '4–6' },
    { id: 'ua_cz', uk: 'Україна ↔ Чехія (Прага)', ru: 'Украина ↔ Чехия (Прага)', en: 'Ukraine ↔ Czechia (Prague)', km: 1220, rate: 1.48, border: 320, days: '3–5' },
    { id: 'ua_sk', uk: 'Україна ↔ Словаччина (Братислава)', ru: 'Украина ↔ Словакия (Братислава)', en: 'Ukraine ↔ Slovakia (Bratislava)', km: 1050, rate: 1.42, border: 280, days: '2–4' },
    { id: 'ua_hu', uk: 'Україна ↔ Угорщина (Будапешт)', ru: 'Украина ↔ Венгрия (Будапешт)', en: 'Ukraine ↔ Hungary (Budapest)', km: 960, rate: 1.40, border: 290, days: '2–4' },
    { id: 'ua_ro', uk: 'Україна ↔ Румунія (Бухарест)', ru: 'Украина ↔ Румыния (Бухарест)', en: 'Ukraine ↔ Romania (Bucharest)', km: 920, rate: 1.38, border: 290, days: '3–5' },
    { id: 'ua_lt', uk: 'Україна ↔ Литва (Вільнюс)', ru: 'Украина ↔ Литва (Вильнюс)', en: 'Ukraine ↔ Lithuania (Vilnius)', km: 1040, rate: 1.42, border: 310, days: '3–5' },
    { id: 'ua_it', uk: 'Україна ↔ Італія (Мілан)', ru: 'Украина ↔ Италия (Милан)', en: 'Ukraine ↔ Italy (Milan)', km: 2050, rate: 1.52, border: 400, days: '5–8' },
    { id: 'ua_tr', uk: 'Україна ↔ Туреччина (Стамбул)', ru: 'Украина ↔ Турция (Стамбул)', en: 'Ukraine ↔ Turkey (Istanbul)', km: 1580, rate: 1.55, border: 450, days: '5–8' }
  ];

  const PARCEL_ZONES = {
    eu: [
      { name: 'Nova Global', baseEur: 12, perKgEur: 2.3, days: '5–8' },
      { name: 'Meest International', baseEur: 10, perKgEur: 2.0, days: '6–10' },
      { name: 'Укрпошта / Ukrposhta', baseEur: 9, perKgEur: 2.8, days: '7–14' },
      { name: 'DHL / Express', baseEur: 38, perKgEur: 6.5, days: '2–4' }
    ],
    uk: [
      { name: 'Nova Global', baseEur: 15, perKgEur: 2.9, days: '6–10' },
      { name: 'Meest International', baseEur: 13, perKgEur: 2.6, days: '7–12' },
      { name: 'Укрпошта / Ukrposhta', baseEur: 11, perKgEur: 3.4, days: '8–16' },
      { name: 'DHL / Express', baseEur: 44, perKgEur: 7.4, days: '3–5' }
    ],
    us: [
      { name: 'Nova Global', baseEur: 19, perKgEur: 4.5, days: '7–12' },
      { name: 'Meest International', baseEur: 16, perKgEur: 4.0, days: '8–14' },
      { name: 'Укрпошта / Ukrposhta', baseEur: 14, perKgEur: 5.2, days: '10–21' },
      { name: 'DHL / FedEx Express', baseEur: 52, perKgEur: 9.2, days: '3–5' }
    ],
    asia: [
      { name: 'Meest / Asia Line', baseEur: 14, perKgEur: 3.8, days: '9–16' },
      { name: 'Укрпошта / Ukrposhta', baseEur: 13, perKgEur: 4.6, days: '12–25' },
      { name: 'DHL / Express', baseEur: 49, perKgEur: 8.8, days: '4–6' }
    ]
  };

  let state = {
    vehId: '1_5t',
    rates: {
      fuel: { a95: 75.84, a92: 72.75, dt: 88.14, lpg: 56.13, cng: 55.80, ev: 23.49, evHome: 4.32 },
      fuelDate: '24.12.2026',
      fuelSource: 'fallback',
      rates: { EUR: 48.0318, USD: 44.9557, PLN: 10.8484 },
      ratesDate: '25.12.2026',
      ratesSource: 'fallback'
    },
    lastEtaMin: null,
    intlEtaMin: null,
    lastCrossRoute: null,
    routeNeedsFit: false,
    intlRouteNeedsFit: false,
    fromGeo: null,
    toGeo: null,
    cityGeo: null,
    tripMode: 'intercity',
    specItems: [],
    trackItems: [],
    fuelPriceManual: false
  };

  try {
    const s = JSON.parse(localStorage.getItem(SPEC_STORAGE_KEY) || '[]');
    if (Array.isArray(s)) state.specItems = s.slice(0, 100);
    const t = JSON.parse(localStorage.getItem(TRACK_STORAGE_KEY) || '[]');
    if (Array.isArray(t)) state.trackItems = t.slice(0, 50);
  } catch {}

  let routeMap = null;
  let routeLayer = null;
  let intlRouteMap = null;
  let intlRouteLayer = null;

  const el = (id) => document.getElementById(id);
  const setText = (id, v) => { const n = el(id); if (n) n.textContent = v; };
  const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const fmtMoney = (n, decimals = 0) => {
    const fixed = Number(n || 0).toFixed(decimals);
    const [ip, dp] = fixed.split('.');
    const spaced = ip.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
    return dp != null ? `${spaced}.${dp}` : spaced;
  };
  let toastTimer = null;
  function showToast(msg) {
    const t = el('dcToast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('is-show'), 2400);
  }

  function applyI18n() {
    setText('i18nBadge', dict.badge);
    setText('i18nPillVehicles', dict.pillVehicles);
    setText('i18nPillFuel', dict.pillFuel);
    setText('i18nPillTrack', dict.pillTrack);
    setText('i18nTitle', dict.title);
    setText('i18nSubtitle', dict.subtitle);
    setText('i18nBtnRefresh', dict.btnRefresh);
    setText('lblRateDt', dict.lblDt);
    setText('lblRateLpg', dict.lblLpg);
    setText('lblRateCng', dict.lblCng);
    setText('lblRateEv', dict.lblEv);
    setText('i18nTabDomestic', dict.tabDomestic);
    setText('i18nTabIntl', dict.tabIntl);
    setText('i18nTabTrack', dict.tabTrack);
    setText('i18nVehTitle', dict.vehTitle);
    setText('i18nBtnReset', dict.btnReset);
    setText('i18nFromLbl', dict.fromLbl);
    setText('i18nToLbl', dict.toLbl);
    setText('i18nBtnRoute', dict.btnRoute);
    setText('i18nDistLbl', dict.distLbl);
    setText('sufKm1', dict.sufKm);
    setText('i18nFuelTypeLbl', dict.fuelTypeLbl);
    setText('i18nFuelPriceLbl', dict.fuelPriceLbl);
    setText('i18nConsLbl', dict.consLbl);
    setText('i18nCityFuelTypeLbl', dict.fuelTypeLbl);
    setText('i18nCityFuelPriceLbl', dict.fuelPriceLbl);
    setText('i18nCityConsLbl', dict.consLbl);
    setText('i18nRateKmLbl', dict.rateKmLbl);
    setText('i18nDispatchLbl', dict.dispatchLbl);
    setText('i18nCargoWLbl', dict.cargoWLbl);
    setText('sufTon', dict.sufTon);
    setText('i18nExtrasLbl', dict.extrasLbl);
    setText('i18nMarginLbl', dict.marginLbl);
    setText('i18nRoundTrip', dict.roundTrip);
    setText('i18nIncFuel', dict.incFuel);
    setText('i18nBtnAddSpec', dict.btnAddSpec);
    setText('i18nResTotal', dict.resTotal);
    setText('i18nResFuel', dict.resFuel);
    setText('i18nResPerKm', dict.resPerKm);
    setText('i18nResPerTon', dict.resPerTon);
    setText('i18nSpecTitle', dict.specTitle);
    setText('i18nSpecHint', dict.specHint);
    setText('printBrandSub', dict.printSub);
    setText('i18nBtnCsv', dict.btnCsv);
    setText('i18nBtnPdf', dict.btnPdf);
    setText('i18nBtnClear', dict.btnClear);
    setText('thRoute', dict.thRoute); setText('thVeh', dict.thVeh); setText('thKm', dict.thKm);
    setText('thFuel', dict.thFuel); setText('thRateKm', dict.thRateKm); setText('thTotal', dict.thTotal);
    setText('i18nTotalRow', dict.totalRow);
    setText('i18nIntlRoadTitle', dict.intlRoadTitle);
    setText('i18nIntlRoadSub', dict.intlRoadSub);
    setText('i18nCorridorLbl', dict.corridorLbl);
    setText('i18nIntlVehLbl', dict.intlVehLbl);
    setText('i18nIntlKmLbl', dict.intlKmLbl);
    setText('i18nIntlRateLbl', dict.intlRateLbl);
    setText('i18nIntlBorderLbl', dict.intlBorderLbl);
    setText('i18nIntlBorderHrsLbl', dict.intlBorderHrsLbl);
    setText('sufBorderHrs', dict.hrs);
    setText('i18nIntlLoadLbl', dict.intlLoadLbl);
    setText('i18nIntlTotEur', dict.intlTotEur);
    setText('i18nIntlTotUsd', dict.intlTotUsd);
    setText('i18nIntlDays', dict.intlDays);
    setText('resIntlNote', dict.intlNote);
    setText('i18nTariffRefTitle', dict.tariffRefTitle);
    setText('thCor', dict.thCor); setText('thCorKm', dict.thCorKm); setText('thCorRate', dict.thCorRate);
    setText('thCorBorder', dict.thCorBorder); setText('thCorTot', dict.thCorTot); setText('thCorDays', dict.thCorDays);
    setText('i18nIntlParcelTitle', dict.intlParcelTitle);
    setText('i18nIntlParcelSub', dict.intlParcelSub);
    setText('i18nZoneLbl', dict.zoneLbl); setText('i18nPWLbl', dict.pwLbl);
    setText('i18nPLLbl', dict.plLbl); setText('i18nPWLbl2', dict.pwLbl2);
    setText('i18nPHLbl', dict.phLbl); setText('i18nChargeableLbl', dict.chargeableLbl);
    setText('i18nIntlDisclaimer', dict.intlDisclaimer);
    setText('i18nTrackTitle', dict.trackTitle); setText('i18nTrackSub', dict.trackSub);
    setText('i18nTrackNumLbl', dict.trackNumLbl); setText('i18nTrackNoteLbl', dict.trackNoteLbl);
    setText('i18nBtnTrack', dict.btnTrack); setText('i18nSamplesLbl', dict.samplesLbl);
    setText('i18nTrackHistTitle', dict.trackHistTitle); setText('i18nBtnClearTr', dict.btnClearTr);
    setText('i18nSeoH2', dict.seoH2); setText('i18nSeoLead', dict.seoLead);
    setText('i18nSeoC1T', dict.c1T); setText('i18nSeoC1P', dict.c1P);
    setText('i18nSeoC2T', dict.c2T); setText('i18nSeoC2P', dict.c2P);
    setText('i18nSeoC3T', dict.c3T); setText('i18nSeoC3P', dict.c3P);
    setText('i18nDisclaimer', dict.disclaimer);

    if (el('cityFrom')) { el('cityFrom').value = CITIES[0][LANG]; el('cityFrom').placeholder = CITIES[0][LANG]; }
    if (el('cityTo')) { el('cityTo').value = CITIES[1][LANG]; el('cityTo').placeholder = CITIES[1][LANG]; }
    if (el('btnSwapCities')) el('btnSwapCities').title = dict.swapTitle;
    if (el('btnGeoFrom')) { el('btnGeoFrom').title = dict.geoBtnTitle; el('btnGeoFrom').setAttribute('aria-label', dict.geoBtnTitle); }
    if (el('btnCloseMap')) { el('btnCloseMap').title = dict.closeMap; el('btnCloseMap').setAttribute('aria-label', dict.closeMap); }
    if (el('btnCloseIntlMap')) { el('btnCloseIntlMap').title = dict.closeMap; el('btnCloseIntlMap').setAttribute('aria-label', dict.closeMap); }
    setText('i18nRoutePromptTitle', dict.routePromptTitle);
    setText('i18nRoutePromptSub', dict.routePromptSub);
    setText('i18nBtnBackMap', dict.btnBackMap);
    setText('i18nTripIntercity', dict.tripIntercity);
    setText('i18nTripCity', dict.tripCity);
    setText('i18nCityModeLbl', dict.cityModeLbl);
    setText('i18nCityHrsLbl', dict.cityHrsLbl);
    setText('i18nCityMinHrsLbl', dict.cityMinHrsLbl);
    setText('i18nCityRateHLbl', dict.cityRateHLbl);
    setText('i18nCityDispLbl', dict.cityDispLbl);
    setText('i18nCityLoadersLbl', dict.cityLoadersLbl);
    setText('i18nCityLoaderRateLbl', dict.cityLoaderRateLbl);
    setText('i18nCityOutKmLbl', dict.cityOutKmLbl);
    setText('i18nCityExtrasLbl', dict.cityExtrasLbl);
    setText('i18nCityMarginLbl', dict.cityMarginLbl);
    setText('i18nCityOutRT', dict.cityOutRT);
    setText('i18nBtnAddCitySpec', dict.btnAddSpec);
    setText('i18nCityResTotLbl', dict.cityResTotLbl);
    setText('i18nCityResAutoLbl', dict.cityResAutoLbl);
    setText('i18nCityResLoadersLbl', dict.cityResLoadersLbl);
    setText('i18nCityResOutLbl', dict.cityResOutLbl);
    setText('sufCityHrs', dict.hrs);
    setText('sufCityMinHrs', dict.hrs);
    setText('sufCityRateH', dict.sufRateH);
    setText('sufCityLoaders', dict.sufLoaders);
    setText('sufCityLoaderRate', dict.sufRateH);
    setText('sufCityOutKm', dict.sufKm);
    if (el('cityModeName')) { el('cityModeName').value = CITIES[0][LANG]; el('cityModeName').placeholder = CITIES[0][LANG]; }
    if (el('btnGeoCity')) { el('btnGeoCity').title = dict.geoBtnTitle; el('btnGeoCity').setAttribute('aria-label', dict.geoBtnTitle); }
    if (el('trackNote')) el('trackNote').placeholder = dict.notePh;
    setText('sufPrice', dict.sufPrice);
    setText('sufLiters', dict.liters);
    setText('sufCityPrice', dict.sufPrice);
    setText('sufCityCons', dict.liters);
    setText('sufRateKm', dict.sufRateKm);
    setText('sampleNp', dict.sampleNp);
    setText('sampleUp', dict.sampleUp);
    const fuelSel = el('fuelTypeSelect');
    if (fuelSel && dict.fuelOpts) {
      Array.from(fuelSel.options).forEach((o) => { if (dict.fuelOpts[o.value]) o.textContent = dict.fuelOpts[o.value]; });
    }
    const cityFuelSel = el('cityFuelTypeSelect');
    if (cityFuelSel && dict.fuelOpts) {
      Array.from(cityFuelSel.options).forEach((o) => { if (dict.fuelOpts[o.value]) o.textContent = dict.fuelOpts[o.value]; });
    }
    const loadSel = el('intlLoadType');
    if (loadSel && dict.loadOpts) {
      Array.from(loadSel.options).forEach((o) => { if (dict.loadOpts[o.value]) o.textContent = dict.loadOpts[o.value]; });
    }
    const zoneSel = el('parcelZone');
    if (zoneSel && dict.zoneOpts) {
      Array.from(zoneSel.options).forEach((o) => { if (dict.zoneOpts[o.value]) o.textContent = dict.zoneOpts[o.value]; });
    }
    document.querySelector('.rates-bar')?.setAttribute('aria-label', dict.ariaRates);
    document.querySelector('.mode-tabs')?.setAttribute('aria-label', dict.ariaModes);
    el('vehicleGrid')?.setAttribute('aria-label', dict.vehTitle);
    const dl = el('citiesList');
    if (dl) dl.innerHTML = CITIES.map((c) => `<option value="${esc(c[LANG])}">`).join('');
  }

  function renderRatesBar() {
    const r = state.rates;
    setText('rateA95', `${r.fuel.a95.toFixed(2)} ₴`);
    setText('rateDt', `${r.fuel.dt.toFixed(2)} ₴`);
    setText('rateLpg', `${r.fuel.lpg.toFixed(2)} ₴`);
    setText('rateCng', `${(r.fuel.cng || 55.8).toFixed(2)} ₴`);
    setText('rateEv', `${(r.fuel.ev || 23.49).toFixed(2)} ₴`);
    const evPill = document.querySelector('[data-fuel-pill="ev"]');
    if (evPill && r.fuel.evHome) {
      evPill.title = `DC 40+: ${(r.fuel.ev || 23.49).toFixed(2)} ₴ · Home: ${r.fuel.evHome.toFixed(2)} ₴ / night: ${(r.fuel.evHome / 2).toFixed(2)} ₴`;
    }
    const txt = r.fuelSource === 'minfin' || r.cngSource === 'ukravtogaz' || r.evSource === 'evboost'
      ? dict.sourceLive(r.fuelDate)
      : dict.sourceFallback(r.fuelDate);
    setText('ratesSourceTxt', txt);
  }

  async function fetchLiveRates(notify = false) {
    try {
      const resp = await fetch('/api/delivery-rates');
      if (!resp.ok) throw new Error('HTTP ' + resp.status);
      const data = await resp.json();
      if (data && data.ok) {
        state.rates = {
          fuel: { ...state.rates.fuel, ...data.fuel },
          fuelDate: data.fuelDate || state.rates.fuelDate,
          fuelSource: data.fuelSource || 'fallback',
          rates: { ...state.rates.rates, ...data.rates },
          ratesDate: data.ratesDate || state.rates.ratesDate,
          ratesSource: data.ratesSource || 'fallback'
        };
        renderRatesBar();
        if (!state.fuelPriceManual) syncFuelPriceInput();
        computeDomestic();
        computeCity();
        computeIntlRoad();
        computeIntlParcel();
        if (notify) showToast(dict.toastRatesOk);
      }
    } catch {
      renderRatesBar();
      setText('ratesSourceTxt', dict.sourceOffline);
    }
  }

  function getVeh(id = state.vehId) {
    return VEHICLES.find((v) => v.id === id) || VEHICLES[1];
  }

  function getFuelUnit(fType) {
    if (fType === 'cng') return dict.cubic;
    if (fType === 'ev') return dict.kwh;
    return dict.liters;
  }

  function syncFuelUnits() {
    const fType = el('fuelTypeSelect')?.value || el('cityFuelTypeSelect')?.value || 'dt';
    const priceSuf = fType === 'cng' ? dict.sufPriceCng : (fType === 'ev' ? dict.sufPriceEv : dict.sufPrice);
    const unitSuf = getFuelUnit(fType);
    setText('sufPrice', priceSuf);
    setText('sufLiters', unitSuf);
    setText('sufCityPrice', priceSuf);
    setText('sufCityCons', unitSuf);
  }

  function syncFuelOptionsForVehicle(v) {
    const allowed = Array.isArray(v.fuels) && v.fuels.length ? v.fuels : ['dt'];
    const html = allowed.map((k) => `<option value="${k}">${esc(dict.fuelOpts[k] || k)}</option>`).join('');
    const targetVal = allowed.includes(v.fuel) ? v.fuel : allowed[0];
    ['fuelTypeSelect', 'cityFuelTypeSelect'].forEach((id) => {
      const sel = el(id);
      if (!sel) return;
      sel.innerHTML = html;
      sel.value = targetVal;
      sel.disabled = allowed.length === 1;
      sel.title = allowed.length === 1 ? dict.dieselOnly : '';
    });
    syncFuelUnits();
  }

  function syncFuelPriceInput() {
    const fType = el('fuelTypeSelect')?.value || el('cityFuelTypeSelect')?.value || 'dt';
    const price = Number(state.rates.fuel[fType] ?? state.rates.fuel.dt).toFixed(2);
    if (el('fuelPriceInput')) el('fuelPriceInput').value = price;
    if (el('cityFuelPriceInput')) el('cityFuelPriceInput').value = price;
    syncFuelUnits();
  }

  function applyVehicleDefaults(v) {
    state.vehId = v.id;
    state.fuelPriceManual = false;
    setText('activeVehTitle', v[LANG] || v.uk);
    setText('activeVehSub', LANG === 'en' ? v.subEn : (LANG === 'ru' ? v.subRu : v.subUk));
    syncFuelOptionsForVehicle(v);
    syncFuelPriceInput();
    if (el('consumptionInput')) el('consumptionInput').value = String(v.cons);
    if (el('cityConsumptionInput')) el('cityConsumptionInput').value = String(v.cons);
    if (el('rateKmInput')) el('rateKmInput').value = String(v.rateKm);
    if (el('dispatchInput')) el('dispatchInput').value = String(v.dispatch);
    if (el('cargoWeightInput')) el('cargoWeightInput').value = String(v.cap);
    if (el('cityMinHours')) el('cityMinHours').value = String(v.cityMinH ?? 2);
    if (el('cityRateHour')) el('cityRateHour').value = String(v.cityRateH ?? 520);
    if (el('cityDispatch')) el('cityDispatch').value = String(v.cityDisp ?? 520);
    if (el('cityHours') && (parseFloat(el('cityHours').value) || 0) < (v.cityMinH ?? 2)) {
      el('cityHours').value = String(v.cityMinH ?? 2);
    }
    renderVehicleGrid();
    computeDomestic();
    computeCity();
  }

  function renderVehicleGrid() {
    const grid = el('vehicleGrid');
    if (!grid) return;
    grid.innerHTML = VEHICLES.map((v) => `
      <button type="button" role="tab" aria-selected="${v.id === state.vehId}" class="veh-btn${v.id === state.vehId ? ' is-active' : ''}" data-vid="${v.id}">
        ${v.icon}
        <span class="veh-meta">
          <span class="veh-name">${esc(v[LANG] || v.uk)}</span>
          <span class="veh-hint">${v.cons} ${dict.liters}/100 · ~${v.rateKm} ₴/${dict.sufKm}</span>
        </span>
      </button>
    `).join('');
    grid.querySelectorAll('[data-vid]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const vid = btn.getAttribute('data-vid');
        const v = VEHICLES.find((x) => x.id === vid);
        if (v) applyVehicleDefaults(v);
      });
    });
  }

  function renderQuickRoutes() {
    const box = el('quickRoutesDom');
    if (!box) return;
    box.innerHTML = QUICK_ROUTES.map((r) => {
      const cA = CITIES[r.a], cB = CITIES[r.b];
      return `<button type="button" class="qr-chip" data-qa="${r.a}" data-qb="${r.b}" data-qkm="${r.km}">${esc(cA[LANG])} → ${esc(cB[LANG])} (${r.km} ${dict.sufKm})</button>`;
    }).join('');
    box.querySelectorAll('[data-qa]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const cA = CITIES[Number(btn.getAttribute('data-qa'))];
        const cB = CITIES[Number(btn.getAttribute('data-qb'))];
        if (el('cityFrom')) el('cityFrom').value = cA[LANG];
        if (el('cityTo')) el('cityTo').value = cB[LANG];
        if (el('distInput')) el('distInput').value = btn.getAttribute('data-qkm');
        state.fromGeo = null;
        state.toGeo = null;
        clearRouteError();
        setFieldValidity('cityFrom', 'valid');
        setFieldValidity('cityTo', 'valid');
        computeDomestic();
        lookupRoute();
      });
    });
  }

  function findLocalCity(name) {
    const q = String(name || '').trim().toLowerCase();
    if (!q) return null;
    return CITIES.find((c) => c.uk.toLowerCase() === q || c.ru.toLowerCase() === q || c.en.toLowerCase() === q) || null;
  }

  function fmtEta(totalMin) {
    const mins = Math.max(0, Math.round(Number(totalMin) || 0));
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    return `${h} ${dict.hrs} ${m} ${dict.min}`;
  }

  function showIntlRouteOnMap(data) {
    const wrap = el('intlRouteMapWrap');
    const badge = el('intlRouteMapBadge');
    if (!wrap || !badge) return;
    const borderH = Math.max(0, parseFloat(el('intlBorderHours')?.value) || 0);
    badge.textContent = borderH > 0
      ? `${data.distanceKm} ${dict.sufKm} · ${fmtEta(data.durationMin)} (${dict.intlBadgeBorder(borderH)})`
      : `${data.distanceKm} ${dict.sufKm} · ${fmtEta(data.durationMin)}`;
    wrap.hidden = false;
    if (typeof L === 'undefined') return;
    if (!intlRouteMap) {
      intlRouteMap = L.map('intlRouteMap', { zoomControl: true, attributionControl: true });
      intlRouteMap.attributionControl.setPrefix(false);
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 18,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OSM</a>'
      }).addTo(intlRouteMap);
    }
    if (intlRouteLayer) { intlRouteMap.removeLayer(intlRouteLayer); intlRouteLayer = null; }
    const pts = Array.isArray(data.geometry) && data.geometry.length >= 2
      ? data.geometry
      : [[data.from.lat, data.from.lon], [data.to.lat, data.to.lon]];
    const line = L.polyline(pts, { color: '#22d3ee', weight: 4, opacity: 0.92 });
    const m1 = L.circleMarker([data.from.lat, data.from.lon], { radius: 7, color: '#fff', weight: 2, fillColor: '#10b981', fillOpacity: 1 }).bindTooltip(data.from.name);
    const m2 = L.circleMarker([data.to.lat, data.to.lon], { radius: 7, color: '#fff', weight: 2, fillColor: '#ef4444', fillOpacity: 1 }).bindTooltip(data.to.name);
    intlRouteLayer = L.featureGroup([line, m1, m2]).addTo(intlRouteMap);
    setTimeout(() => {
      intlRouteMap.invalidateSize();
      intlRouteMap.fitBounds(intlRouteLayer.getBounds(), { paddingTopLeft: [48, 28], paddingBottomRight: [28, 52] });
      state.intlRouteNeedsFit = false;
    }, 90);
  }

  function showRouteOnMap(data) {
    const wrap = el('routeMapWrap');
    const badge = el('routeMapBadge');
    if (!wrap || !badge) return;
    const h = Math.floor(data.durationMin / 60);
    const m = data.durationMin % 60;
    badge.textContent = `${data.distanceKm} ${dict.sufKm} · ${h} ${dict.hrs} ${m} ${dict.min}`;
    wrap.hidden = false;
    if (typeof L === 'undefined') return;
    if (!routeMap) {
      routeMap = L.map('routeMap', { zoomControl: true, attributionControl: true });
      routeMap.attributionControl.setPrefix(false);
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 18,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OSM</a>'
      }).addTo(routeMap);
    }
    if (routeLayer) { routeMap.removeLayer(routeLayer); routeLayer = null; }
    const pts = Array.isArray(data.geometry) && data.geometry.length >= 2
      ? data.geometry
      : [[data.from.lat, data.from.lon], [data.to.lat, data.to.lon]];
    const line = L.polyline(pts, { color: '#22d3ee', weight: 4, opacity: 0.92 });
    const m1 = L.circleMarker([data.from.lat, data.from.lon], { radius: 7, color: '#fff', weight: 2, fillColor: '#10b981', fillOpacity: 1 }).bindTooltip(data.from.name);
    const m2 = L.circleMarker([data.to.lat, data.to.lon], { radius: 7, color: '#fff', weight: 2, fillColor: '#ef4444', fillOpacity: 1 }).bindTooltip(data.to.name);
    routeLayer = L.featureGroup([line, m1, m2]).addTo(routeMap);
    const pane = document.querySelector('[data-pane="domestic"]');
    if (pane && pane.hidden) {
      state.routeNeedsFit = true;
    } else {
      state.routeNeedsFit = false;
      setTimeout(() => {
        routeMap.invalidateSize();
        routeMap.fitBounds(routeLayer.getBounds(), { paddingTopLeft: [48, 28], paddingBottomRight: [28, 52] });
      }, 60);
    }
  }

  function isCityNamePlausible(name) {
    const s = String(name || '').trim();
    if (s.length < 2) return false;
    return /^[\p{L}\s\-'.’ʼ(),]+$/u.test(s) && /[\p{L}]{2,}/u.test(s);
  }

  function setFieldValidity(id, status) {
    const n = el(id);
    if (!n) return;
    n.classList.toggle('is-valid', status === 'valid');
    n.classList.toggle('is-invalid', status === 'invalid');
    n.setAttribute('aria-invalid', status === 'invalid' ? 'true' : 'false');
  }

  function showRouteError(msg) {
    const box = el('routeError');
    if (!box) return;
    box.textContent = msg;
    box.hidden = false;
  }

  function clearRouteError() {
    const box = el('routeError');
    if (!box) return;
    box.textContent = '';
    box.hidden = true;
  }

  function matchLocalCities(q) {
    const low = String(q || '').trim().toLowerCase();
    if (low.length < 1) return CITIES.slice(0, 6);
    return CITIES.filter((c) =>
      c.uk.toLowerCase().includes(low) || c.ru.toLowerCase().includes(low) || c.en.toLowerCase().includes(low)
    ).slice(0, 6);
  }

  function wireCityAutocomplete(inputId, listId, geoKey) {
    const input = el(inputId);
    const list = el(listId);
    if (!input || !list) return;
    let timer = null;
    let seq = 0;

    function close() { list.hidden = true; }

    function renderItems(items, query) {
      if (!items.length) {
        if (query.trim().length >= 2) {
          list.innerHTML = `<div class="cs-empty">${esc(dict.suggestNoMatch)}</div>`;
          list.hidden = false;
        } else {
          close();
        }
        return;
      }
      list.innerHTML = items.map((it, idx) => `
        <button type="button" class="cs-item" role="option" data-ci="${idx}">
          <span class="cs-name">${esc(it.name)}${it.altName ? `<span class="cs-alt">· ${esc(it.altName)}</span>` : ''}</span>
          ${it.region ? `<span class="cs-reg">${esc(it.region)}</span>` : ''}
        </button>
      `).join('');
      list.hidden = false;
      list.querySelectorAll('.cs-item').forEach((btn) => {
        btn.addEventListener('mousedown', (e) => {
          e.preventDefault();
          const chosen = items[Number(btn.getAttribute('data-ci'))];
          if (!chosen) return;
          input.value = chosen.name;
          state[geoKey] = { lat: chosen.lat, lon: chosen.lon, name: chosen.name, cc: chosen.countryCode || '' };
          setFieldValidity(inputId, 'valid');
          clearRouteError();
          close();
        });
      });
    }

    input.addEventListener('input', () => {
      state[geoKey] = null;
      setFieldValidity(inputId, '');
      clearRouteError();
      const q = input.value.trim();
      clearTimeout(timer);
      if (q.length < 2) { close(); return; }
      const local = matchLocalCities(q).map((c) => ({
        name: c[LANG],
        altName: LANG === 'en' ? c.uk : c.en,
        region: '',
        countryCode: c.cc || '',
        lat: c.lat,
        lon: c.lon
      }));
      if (local.length) renderItems(local, q);
      const mySeq = ++seq;
      timer = setTimeout(async () => {
        try {
          const resp = await fetch(`/api/delivery-city?q=${encodeURIComponent(q)}&lang=${LANG}`);
          const data = await resp.json();
          if (mySeq !== seq || document.activeElement !== input) return;
          const remote = Array.isArray(data?.items) ? data.items : [];
          const merged = [...remote];
          for (const lc of local) {
            const nearSame = merged.some((r) =>
              r.name.toLowerCase() === lc.name.toLowerCase() ||
              (Math.abs(r.lat - lc.lat) < 0.15 && Math.abs(r.lon - lc.lon) < 0.15)
            );
            if (!nearSame) merged.push(lc);
          }
          renderItems(merged.slice(0, 6), q);
        } catch {
          if (mySeq === seq && !local.length) close();
        }
      }, 240);
    });

    input.addEventListener('blur', () => {
      setTimeout(() => {
        close();
        const v = input.value.trim();
        if (!v) return;
        if (!isCityNamePlausible(v)) {
          setFieldValidity(inputId, 'invalid');
          showRouteError(dict.errInvalidName(v));
        } else if (state[geoKey]?.name === v || findLocalCity(v)) {
          setFieldValidity(inputId, 'valid');
        }
      }, 160);
    });
  }

  function nearestLocalCity(lat, lon) {
    let best = CITIES[0];
    let bestD = Infinity;
    const toRad = (d) => (d * Math.PI) / 180;
    for (const c of CITIES) {
      const dLat = toRad(c.lat - lat);
      const dLon = toRad(c.lon - lon);
      const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(lat)) * Math.cos(toRad(c.lat)) * Math.sin(dLon / 2) ** 2;
      const dist = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
      if (dist < bestD) { bestD = dist; best = c; }
    }
    return best;
  }

  function revealCalcBlock() {
    const blk = el('domesticCalcBlock');
    if (blk) blk.hidden = false;
    const pr = el('routePrompt');
    if (pr) pr.hidden = true;
  }

  function detectMyLocation() {
    if (!navigator.geolocation) { showToast(dict.geoUnsupported); return; }
    const btn = el('btnGeoFrom');
    if (btn) { btn.disabled = true; btn.classList.add('is-loading'); }
    showToast(dict.geoLoading);
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const lat = pos.coords.latitude;
        const lon = pos.coords.longitude;
        let cityName = '';
        let cityCC = '';
        try {
          const resp = await fetch(`/api/delivery-reverse?lat=${lat.toFixed(5)}&lon=${lon.toFixed(5)}&lang=${LANG}`);
          const data = await resp.json();
          if (resp.ok && data && data.ok && data.city) {
            cityName = data.city;
            cityCC = data.countryCode || '';
          }
        } catch {}
        if (!cityName) {
          const near = nearestLocalCity(lat, lon);
          cityName = near[LANG];
          cityCC = near.cc || '';
        }
        if (el('cityFrom')) el('cityFrom').value = cityName;
        state.fromGeo = { lat, lon, name: cityName, cc: cityCC };
        setFieldValidity('cityFrom', 'valid');
        clearRouteError();
        showToast(dict.geoOk(cityName));
        if (btn) { btn.disabled = false; btn.classList.remove('is-loading'); }
      },
      (err) => {
        showToast(err && err.code === 1 ? dict.geoDenied : dict.geoFailed);
        if (btn) { btn.disabled = false; btn.classList.remove('is-loading'); }
      },
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 }
    );
  }

  async function lookupRoute() {
    const fromVal = (el('cityFrom')?.value || '').trim();
    const toVal = (el('cityTo')?.value || '').trim();
    clearRouteError();
    if (!fromVal) { setFieldValidity('cityFrom', 'invalid'); showRouteError(dict.errFromEmpty); el('cityFrom')?.focus(); return; }
    if (!isCityNamePlausible(fromVal)) { setFieldValidity('cityFrom', 'invalid'); showRouteError(dict.errInvalidName(fromVal)); el('cityFrom')?.focus(); return; }
    if (!toVal) { setFieldValidity('cityTo', 'invalid'); showRouteError(dict.errToEmpty); el('cityTo')?.focus(); return; }
    if (!isCityNamePlausible(toVal)) { setFieldValidity('cityTo', 'invalid'); showRouteError(dict.errInvalidName(toVal)); el('cityTo')?.focus(); return; }
    if (fromVal.toLowerCase() === toVal.toLowerCase()) {
      clearRouteError();
      setFieldValidity('cityFrom', 'valid'); setFieldValidity('cityTo', 'valid');
      if (el('cityModeName')) el('cityModeName').value = fromVal;
      state.cityGeo = state.fromGeo;
      setFieldValidity('cityModeName', 'valid');
      setTripMode('city');
      computeCity();
      showToast(dict.cityAutoToast);
      return;
    }
    const btn = el('btnCalcRoute');
    if (btn) { btn.disabled = true; btn.querySelector('span').textContent = dict.routeLoading; }
    try {
      const fGeo = state.fromGeo && state.fromGeo.name === fromVal ? state.fromGeo : findLocalCity(fromVal);
      const tGeo = state.toGeo && state.toGeo.name === toVal ? state.toGeo : findLocalCity(toVal);
      const sp = new URLSearchParams();
      sp.set('from', fromVal);
      sp.set('to', toVal);
      if (fGeo) {
        sp.set('fromLat', String(fGeo.lat)); sp.set('fromLon', String(fGeo.lon));
        const fcc = fGeo.cc || '';
        if (fcc) sp.set('fromCountry', fcc);
      }
      if (tGeo) {
        sp.set('toLat', String(tGeo.lat)); sp.set('toLon', String(tGeo.lon));
        const tcc = tGeo.cc || '';
        if (tcc) sp.set('toCountry', tcc);
      }
      const resp = await fetch(`/api/delivery-route?${sp.toString()}`);
      let data = await resp.json().catch(() => null);
      if (!resp.ok || !data?.ok) {
        if (data?.error === 'from_not_found') {
          setFieldValidity('cityFrom', 'invalid');
          showRouteError(dict.errFromNotFound(fromVal));
          el('cityFrom')?.focus();
          return;
        }
        if (data?.error === 'to_not_found') {
          setFieldValidity('cityTo', 'invalid');
          showRouteError(dict.errToNotFound(toVal));
          el('cityTo')?.focus();
          return;
        }
        // Fallback: call public CORS-enabled OSRM directly from browser if edge proxy is blocked
        const fbFrom = data?.from || (fGeo ? { name: fromVal, lat: fGeo.lat, lon: fGeo.lon, countryCode: fGeo.cc || '' } : null);
        const fbTo = data?.to || (tGeo ? { name: toVal, lat: tGeo.lat, lon: tGeo.lon, countryCode: tGeo.cc || '' } : null);
        if (fbFrom && fbTo && Number.isFinite(fbFrom.lat) && Number.isFinite(fbTo.lat)) {
          const p = `${fbFrom.lon.toFixed(5)},${fbFrom.lat.toFixed(5)};${fbTo.lon.toFixed(5)},${fbTo.lat.toFixed(5)}?overview=simplified&geometries=geojson`;
          for (const u of [
            `https://routing.openstreetmap.de/routed-car/route/v1/driving/${p}`,
            `https://router.project-osrm.org/route/v1/driving/${p}`,
          ]) {
            try {
              const rr = await fetch(u);
              if (!rr.ok) continue;
              const rj = await rr.json();
              const rt = rj?.routes?.[0];
              if (rt && Number.isFinite(rt.distance)) {
                data = {
                  ok: true,
                  distanceKm: Number((rt.distance / 1000).toFixed(1)),
                  durationMin: Math.round((rt.duration || 0) / 60),
                  from: fbFrom,
                  to: fbTo,
                  crossBorder: Boolean(fbFrom.countryCode && fbTo.countryCode && fbFrom.countryCode !== fbTo.countryCode),
                  geometry: Array.isArray(rt.geometry?.coordinates) ? rt.geometry.coordinates.map((c) => [Number(c[1].toFixed(4)), Number(c[0].toFixed(4))]) : [],
                  source: 'client-osrm',
                };
                break;
              }
            } catch {}
          }
        }
        if (!data?.ok) throw new Error(data?.error || 'route_error');
      }
      setFieldValidity('cityFrom', 'valid');
      setFieldValidity('cityTo', 'valid');
      if (el('distInput')) el('distInput').value = String(Math.round(data.distanceKm));
      state.lastEtaMin = data.durationMin;
      revealCalcBlock();
      showRouteOnMap(data);
      computeDomestic();
      const banner = el('intlAutoBanner');
      if (data.crossBorder) {
        const fcc = data.from?.countryCode || '';
        const tcc = data.to?.countryCode || '';
        const corId = CORRIDOR_BY_CC[tcc] || CORRIDOR_BY_CC[fcc] || 'ua_pl';
        state.intlEtaMin = data.durationMin;
        state.lastCrossRoute = { fromVal, fcc, toVal, tcc, km: Math.round(data.distanceKm), durationMin: data.durationMin };
        if (el('intlCorridor')) el('intlCorridor').value = corId;
        if (el('intlVehicle')) el('intlVehicle').value = state.vehId;
        applyIntlCorridor();
        if (el('intlKm')) el('intlKm').value = String(Math.round(data.distanceKm));
        state.intlEtaMin = data.durationMin;
        computeIntlRoad();
        switchMode('intl');
        showIntlRouteOnMap(data);
        showToast(dict.intlAutoToast(fcc, tcc));
      } else {
        state.lastCrossRoute = null;
        if (banner) banner.hidden = true;
        const iw = el('intlRouteMapWrap');
        if (iw) iw.hidden = true;
      }
    } catch {
      revealCalcBlock();
      computeDomestic();
      showToast(dict.routeErr);
    } finally {
      if (btn) { btn.disabled = false; btn.querySelector('span').textContent = dict.btnRoute; }
    }
  }

  function calcDomesticNumbers() {
    const rawDist = Math.max(0, parseFloat(el('distInput')?.value) || 0);
    const roundTrip = Boolean(el('roundTripChk')?.checked);
    const incFuel = Boolean(el('includeFuelInRate')?.checked);
    const dist = roundTrip ? rawDist * 2 : rawDist;
    const fuelPrice = Math.max(0, parseFloat(el('fuelPriceInput')?.value) || 0);
    const cons = Math.max(0, parseFloat(el('consumptionInput')?.value) || 0);
    const rateKm = Math.max(0, parseFloat(el('rateKmInput')?.value) || 0);
    const dispatch = Math.max(0, parseFloat(el('dispatchInput')?.value) || 0);
    const cargoW = Math.max(0, parseFloat(el('cargoWeightInput')?.value) || 0);
    const extras = Math.max(0, parseFloat(el('extrasInput')?.value) || 0);
    const marginPct = Math.max(0, parseFloat(el('marginInput')?.value) || 0);

    const liters = (dist / 100) * cons;
    const fuelCost = liters * fuelPrice;
    const driverCost = dist * rateKm;
    const extraCost = dispatch + extras;
    const subTotal = (incFuel ? fuelCost : 0) + driverCost + extraCost;
    const marginCost = subTotal * (marginPct / 100);
    const total = subTotal + marginCost;
    const perKm = dist > 0 ? total / dist : 0;
    const perTon = cargoW > 0 ? total / cargoW : 0;
    return { dist, rawDist, roundTrip, liters, fuelCost, driverCost, extraCost, marginCost, total, perKm, perTon, incFuel };
  }

  function computeDomestic() {
    const c = calcDomesticNumbers();
    const eurRate = state.rates.rates.EUR || 48;
    const usdRate = state.rates.rates.USD || 45;
    setText('resTotalUah', `${fmtMoney(c.total, 0)} ₴`);
    setText('resTotalFx', `≈ ${fmtMoney(c.total / eurRate, 1)} € · ${fmtMoney(c.total / usdRate, 1)} $`);
    const fuelShare = c.total > 0 && c.incFuel ? Math.round((c.fuelCost / c.total) * 100) : 0;
    setText('resFuelCost', `${fmtMoney(c.fuelCost, 0)} ₴`);
    const fUnit = getFuelUnit(el('fuelTypeSelect')?.value || 'dt');
    setText('resFuelLiters', `${c.liters.toFixed(1)} ${fUnit} · ${fuelShare}%`);
    setText('resPerKm', `${c.perKm.toFixed(2)} ₴/${dict.sufKm}`);
    setText('resPerKmFx', `${(c.perKm / eurRate).toFixed(2)} €/${dict.sufKm}`);
    setText('resPerTon', c.perTon > 0 ? `${fmtMoney(c.perTon, 0)} ₴/${dict.sufTon}` : '—');
    const estMin = state.lastEtaMin && c.rawDist > 0 ? (c.roundTrip ? state.lastEtaMin * 2 : state.lastEtaMin) : Math.round((c.dist / 68) * 60);
    setText('resEta', c.dist > 0 ? `${dict.etaPrefix}: ${Math.floor(estMin / 60)} ${dict.hrs} ${estMin % 60} ${dict.min}` : `${dict.etaPrefix}: —`);

    const barBase = Math.max(1, (c.incFuel ? c.fuelCost : 0) + c.driverCost + c.extraCost + c.marginCost);
    if (el('segFuel')) el('segFuel').style.width = `${c.incFuel ? ((c.fuelCost / barBase) * 100).toFixed(1) : 0}%`;
    if (el('segDriver')) el('segDriver').style.width = `${((c.driverCost / barBase) * 100).toFixed(1)}%`;
    if (el('segExtra')) el('segExtra').style.width = `${((c.extraCost / barBase) * 100).toFixed(1)}%`;
    if (el('segMargin')) el('segMargin').style.width = `${((c.marginCost / barBase) * 100).toFixed(1)}%`;
    setText('legFuel', `${dict.legFuel}: ${fmtMoney(c.fuelCost, 0)} ₴`);
    setText('legDriver', `${dict.legDriver}: ${fmtMoney(c.driverCost, 0)} ₴`);
    setText('legExtra', `${dict.legExtra}: ${fmtMoney(c.extraCost, 0)} ₴`);
    setText('legMargin', `${dict.legMargin}: ${fmtMoney(c.marginCost, 0)} ₴`);
  }

  function setTripMode(mode) {
    state.tripMode = mode === 'city' ? 'city' : 'intercity';
    document.querySelectorAll('.trip-btn').forEach((b) => {
      const active = b.getAttribute('data-trip') === state.tripMode;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-selected', String(active));
    });
    const iw = el('intercityWrap');
    const cb = el('cityModeBlock');
    if (iw) iw.hidden = state.tripMode !== 'intercity';
    if (cb) cb.hidden = state.tripMode !== 'city';
    if (state.tripMode === 'city') computeCity();
    else if (routeMap) setTimeout(() => routeMap.invalidateSize(), 60);
  }

  function calcCityNumbers() {
    const v = getVeh();
    const rawH = Math.max(0.5, parseFloat(el('cityHours')?.value) || 0.5);
    const minH = Math.max(0, parseFloat(el('cityMinHours')?.value) || 0);
    const billH = Math.max(rawH, minH);
    const rateH = Math.max(0, parseFloat(el('cityRateHour')?.value) || 0);
    const dispatch = Math.max(0, parseFloat(el('cityDispatch')?.value) || 0);
    const loaders = Math.max(0, Math.round(parseFloat(el('cityLoaders')?.value) || 0));
    const loaderRate = Math.max(0, parseFloat(el('cityLoaderRate')?.value) || 0);
    const rawOutKm = Math.max(0, parseFloat(el('cityOutKm')?.value) || 0);
    const outRT = Boolean(el('cityOutRoundTrip')?.checked);
    const outKm = outRT ? rawOutKm * 2 : rawOutKm;
    const fType = el('cityFuelTypeSelect')?.value || el('fuelTypeSelect')?.value || v.fuel;
    const priceVal = parseFloat(el('cityFuelPriceInput')?.value);
    const fuelPrice = Number.isFinite(priceVal) && priceVal >= 0 ? priceVal : (state.rates.fuel[fType] ?? state.rates.fuel.dt);
    const consVal = parseFloat(el('cityConsumptionInput')?.value);
    const cons = Number.isFinite(consVal) && consVal >= 0 ? consVal : (fType === 'ev' && v.evCons ? v.evCons : v.cons);
    const outRateKm = Number((v.rateKm + (cons / 100) * fuelPrice).toFixed(2));
    const outCost = outKm * outRateKm;
    const extras = Math.max(0, parseFloat(el('cityExtras')?.value) || 0);
    const marginPct = Math.max(0, parseFloat(el('cityMargin')?.value) || 0);

    const autoCost = dispatch + billH * rateH;
    const loadersCost = loaders * billH * loaderRate;
    const subTotal = autoCost + loadersCost + outCost + extras;
    const marginCost = subTotal * (marginPct / 100);
    const total = subTotal + marginCost;
    return { rawH, billH, loaders, outKm, outRateKm, outCost, extras, autoCost, loadersCost, marginCost, total, fuelCost: (outKm / 100) * cons * fuelPrice };
  }

  function computeCity() {
    const c = calcCityNumbers();
    const eurRate = state.rates.rates.EUR || 48;
    const usdRate = state.rates.rates.USD || 45;
    setText('cityResTotal', `${fmtMoney(c.total, 0)} ₴`);
    setText('cityResTotalFx', `≈ ${fmtMoney(c.total / eurRate, 1)} € · ${fmtMoney(c.total / usdRate, 1)} $`);
    setText('cityResAuto', `${fmtMoney(c.autoCost, 0)} ₴`);
    setText('cityResBillable', dict.cityBillable(c.billH));
    setText('cityResLoaders', `${fmtMoney(c.loadersCost, 0)} ₴`);
    setText('cityResLoadersSub', c.loaders > 0 ? dict.cityLoadersSub(c.loaders, c.billH) : '—');
    setText('cityResOut', `${fmtMoney(c.outCost, 0)} ₴`);
    setText('cityResOutSub', c.outKm > 0 ? dict.cityOutSub(c.outKm, c.outRateKm.toFixed(2)) : '—');

    const base = Math.max(1, c.autoCost + c.loadersCost + c.outCost + c.extras + c.marginCost);
    if (el('citySegAuto')) el('citySegAuto').style.width = `${((c.autoCost / base) * 100).toFixed(1)}%`;
    if (el('citySegLoaders')) el('citySegLoaders').style.width = `${((c.loadersCost / base) * 100).toFixed(1)}%`;
    if (el('citySegOut')) el('citySegOut').style.width = `${(((c.outCost + c.extras) / base) * 100).toFixed(1)}%`;
    if (el('citySegMargin')) el('citySegMargin').style.width = `${((c.marginCost / base) * 100).toFixed(1)}%`;
    setText('cityLegAuto', `${dict.cityLegAuto}: ${fmtMoney(c.autoCost, 0)} ₴`);
    setText('cityLegLoaders', `${dict.cityLegLoaders}: ${fmtMoney(c.loadersCost, 0)} ₴`);
    setText('cityLegOut', `${dict.cityLegOut}: ${fmtMoney(c.outCost + c.extras, 0)} ₴`);
    setText('cityLegMargin', `${dict.cityLegMargin}: ${fmtMoney(c.marginCost, 0)} ₴`);
  }

  function detectMyLocationFor(inputId, btnId, geoKey) {
    if (!navigator.geolocation) { showToast(dict.geoUnsupported); return; }
    const btn = el(btnId);
    if (btn) { btn.disabled = true; btn.classList.add('is-loading'); }
    showToast(dict.geoLoading);
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const lat = pos.coords.latitude;
        const lon = pos.coords.longitude;
        let cityName = '';
        let cityCC = '';
        try {
          const resp = await fetch(`/api/delivery-reverse?lat=${lat.toFixed(5)}&lon=${lon.toFixed(5)}&lang=${LANG}`);
          const data = await resp.json();
          if (resp.ok && data && data.ok && data.city) { cityName = data.city; cityCC = data.countryCode || ''; }
        } catch {}
        if (!cityName) { const near = nearestLocalCity(lat, lon); cityName = near[LANG]; cityCC = near.cc || ''; }
        if (el(inputId)) el(inputId).value = cityName;
        state[geoKey] = { lat, lon, name: cityName, cc: cityCC };
        setFieldValidity(inputId, 'valid');
        clearRouteError();
        showToast(dict.geoOk(cityName));
        if (btn) { btn.disabled = false; btn.classList.remove('is-loading'); }
      },
      (err) => {
        showToast(err && err.code === 1 ? dict.geoDenied : dict.geoFailed);
        if (btn) { btn.disabled = false; btn.classList.remove('is-loading'); }
      },
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 }
    );
  }

  function saveSpec() {
    try { localStorage.setItem(SPEC_STORAGE_KEY, JSON.stringify(state.specItems)); } catch {}
  }

  function renderSpec() {
    const card = el('specCard');
    const body = el('specBody');
    const foot = el('specFoot');
    if (card) card.hidden = !state.specItems.length;
    if (!body) return;
    if (!state.specItems.length) { body.innerHTML = ''; if (foot) foot.hidden = true; return; }
    let sKm = 0, sFuel = 0, sTot = 0;
    body.innerHTML = state.specItems.map((it) => {
      sKm += Number(it.km) || 0;
      sFuel += Number(it.fuel) || 0;
      sTot += Number(it.total) || 0;
      return `<tr>
        <td>${esc(it.route)}</td>
        <td><strong>${esc(it.veh)}</strong></td>
        <td class="mono">${fmtMoney(it.km, 0)} ${dict.sufKm}</td>
        <td class="mono">${fmtMoney(it.fuel, 0)} ₴</td>
        <td class="mono">${Number(it.perKm).toFixed(2)}</td>
        <td class="mono-strong">${fmtMoney(it.total, 0)} ₴</td>
        <td><button type="button" class="row-del-btn" data-del-spec="${esc(it.id)}" aria-label="Delete">×</button></td>
      </tr>`;
    }).join('');
    if (foot) foot.hidden = false;
    setText('totSpecKm', `${fmtMoney(sKm, 0)} ${dict.sufKm}`);
    setText('totSpecFuel', `${fmtMoney(sFuel, 0)} ₴`);
    setText('totSpecCost', `${fmtMoney(sTot, 0)} ₴`);
    body.querySelectorAll('[data-del-spec]').forEach((b) => {
      b.addEventListener('click', () => {
        const id = b.getAttribute('data-del-spec');
        state.specItems = state.specItems.filter((x) => x.id !== id);
        saveSpec();
        renderSpec();
      });
    });
  }

  // === TAB 2: INTERNATIONAL ===
  function initIntlControls() {
    const corSel = el('intlCorridor');
    const vehSel = el('intlVehicle');
    if (corSel) corSel.innerHTML = INTL_CORRIDORS.map((c) => `<option value="${c.id}">${esc(c[LANG])}</option>`).join('');
    if (vehSel) vehSel.innerHTML = VEHICLES.map((v) => `<option value="${v.id}"${v.id === '20t' ? ' selected' : ''}>${esc(v[LANG])}</option>`).join('');
    applyIntlCorridor();
    renderCorridorsTable();
    computeIntlParcel();
  }

  function applyIntlCorridor(keepKm = false) {
    const c = INTL_CORRIDORS.find((x) => x.id === el('intlCorridor')?.value) || INTL_CORRIDORS[0];
    const v = getVeh(el('intlVehicle')?.value || '20t');
    if (!keepKm && el('intlKm')) el('intlKm').value = String(c.km);
    if (el('intlRateEurKm')) el('intlRateEurKm').value = (c.rate * v.intlMult).toFixed(2);
    if (el('intlBorderFee')) el('intlBorderFee').value = String(Math.round(c.border * Math.max(0.6, v.intlMult)));
    if (el('intlBorderHours')) el('intlBorderHours').value = String(v.borderH ?? 12);
    computeIntlRoad();
  }

  function computeIntlRoad() {
    const c = INTL_CORRIDORS.find((x) => x.id === el('intlCorridor')?.value) || INTL_CORRIDORS[0];
    const km = Math.max(0, parseFloat(el('intlKm')?.value) || 0);
    const rate = Math.max(0, parseFloat(el('intlRateEurKm')?.value) || 0);
    const border = Math.max(0, parseFloat(el('intlBorderFee')?.value) || 0);
    const load = parseFloat(el('intlLoadType')?.value) || 1;
    const totalEur = (km * rate + border) * load;
    const uah = totalEur * (state.rates.rates.EUR || 48);
    const usd = uah / (state.rates.rates.USD || 45);
    const pln = uah / (state.rates.rates.PLN || 10.85);
    setText('resIntlEur', `${fmtMoney(totalEur, 0)} €`);
    setText('resIntlUah', `${fmtMoney(uah, 0)} ₴`);
    setText('resIntlUsd', `${fmtMoney(usd, 0)} $`);
    setText('resIntlPln', `${fmtMoney(pln, 0)} zł`);
    const borderH = Math.max(0, parseFloat(el('intlBorderHours')?.value) || 0);
    const estMin = state.intlEtaMin != null ? state.intlEtaMin : (km > 0 ? Math.round((km / 65) * 60) : 0);
    const totalMin = estMin + borderH * 60;
    if (estMin > 0) {
      const driveDays = (estMin / 60) / 9; // ~9h driving per day (tachograph)
      const waitDays = borderH / 24;
      const minDays = Math.max(1, Math.floor(driveDays + waitDays));
      const maxDays = Math.max(minDays + 1, Math.ceil(driveDays + waitDays + 0.6));
      setText('resIntlDaysVal', `~${minDays}–${maxDays} ${dict.days}`);
      setText('resIntlDriveEta', borderH > 0
        ? dict.intlEtaLine(fmtEta(estMin), borderH, fmtEta(totalMin))
        : `${dict.intlDriveEta}: ≈ ${fmtEta(estMin)}`);
    } else {
      setText('resIntlDaysVal', `${c.days} ${dict.days}`);
      setText('resIntlDriveEta', '');
    }
    const banner = el('intlAutoBanner');
    if (banner && state.lastCrossRoute) {
      const r = state.lastCrossRoute;
      const bMin = r.durationMin + borderH * 60;
      setText('intlAutoText', dict.intlAutoBanner(r.fromVal, r.fcc, r.toVal, r.tcc, r.km, fmtEta(r.durationMin), borderH, fmtEta(bMin)));
      banner.hidden = false;
      const badge = el('intlRouteMapBadge');
      if (badge) {
        badge.textContent = borderH > 0
          ? `${r.km} ${dict.sufKm} · ${fmtEta(r.durationMin)} (${dict.intlBadgeBorder(borderH)})`
          : `${r.km} ${dict.sufKm} · ${fmtEta(r.durationMin)}`;
      }
    }
  }

  function renderCorridorsTable() {
    const body = el('corridorsBody');
    if (!body) return;
    body.innerHTML = INTL_CORRIDORS.map((c) => {
      const est = Math.round(c.km * c.rate + c.border);
      return `<tr>
        <td>${esc(c[LANG])}</td>
        <td class="mono">${fmtMoney(c.km, 0)}</td>
        <td class="mono">${c.rate.toFixed(2)}</td>
        <td class="mono">${c.border} €</td>
        <td class="mono-strong">~${fmtMoney(est, 0)} €</td>
        <td class="mono">${c.days}</td>
      </tr>`;
    }).join('');
  }

  function computeIntlParcel() {
    const zone = el('parcelZone')?.value || 'eu';
    const act = Math.max(0.1, parseFloat(el('parcelWeight')?.value) || 0.1);
    const l = Math.max(1, parseFloat(el('parcelL')?.value) || 1);
    const w = Math.max(1, parseFloat(el('parcelW')?.value) || 1);
    const h = Math.max(1, parseFloat(el('parcelH')?.value) || 1);
    const vol = (l * w * h) / 5000;
    const billable = Math.max(act, vol);
    setText('chargeableWeightVal', `${billable.toFixed(2)} ${LANG === 'en' ? 'kg' : 'кг'}`);
    setText('volHint', dict.volHint(act.toFixed(2), vol.toFixed(2)));
    const list = PARCEL_ZONES[zone] || PARCEL_ZONES.eu;
    const eurRate = state.rates.rates.EUR || 48;
    const box = el('carrierEstList');
    if (!box) return;
    box.innerHTML = list.map((it) => {
      const priceEur = it.baseEur + billable * it.perKgEur;
      return `<div class="carrier-est-row">
        <div class="ce-left">
          <span class="ce-name">${esc(it.name)}</span>
          <span class="ce-days">${it.days} ${dict.days}</span>
        </div>
        <div class="ce-right">
          <div class="ce-price">~${fmtMoney(priceEur, 1)} €</div>
          <div class="ce-uah">~${fmtMoney(priceEur * eurRate, 0)} ₴</div>
        </div>
      </div>`;
    }).join('');
  }

  // === TAB 3: PARCEL TRACKING (NO API KEYS) ===
  function detectCarrier(raw) {
    const code = String(raw || '').trim().replace(/\s+/g, '').toUpperCase();
    if (!code) return null;
    const enc = encodeURIComponent(code);
    const universals = [
      { label: '17TRACK', url: `https://t.17track.net/en#nums=${enc}` },
      { label: 'ParcelsApp', url: `https://parcelsapp.com/en/tracking/${enc}` },
      { label: 'Track24', url: `https://track24.net/?code=${enc}` }
    ];
    if (/^(204[05]|5900|59\d{2}|10\d{2})\d{10}$/.test(code) || /^\d{14}$/.test(code)) {
      return { name: 'Нова Пошта (Nova Poshta)', code, official: `https://novaposhta.ua/tracking/?cargo_number=${enc}`, universals };
    }
    if (/^[A-Z]{2}\d{9}UA$/.test(code) || /^(05|06|01|02|03|04)\d{11}$/.test(code)) {
      return { name: 'Укрпошта (Ukrposhta)', code, official: `https://track.ukrposhta.ua/tracking_UA.html?barcode=${enc}`, universals };
    }
    if (/^(CV|ME|RO|MY)\d{9}[A-Z]{2}$/.test(code) || /^MEEST\d+/i.test(code)) {
      return { name: 'Meest Express / Global', code, official: `https://meest.com/tracking/${enc}`, universals };
    }
    if (/^1Z[0-9A-Z]{16}$/.test(code)) {
      return { name: 'UPS', code, official: `https://www.ups.com/track?tracknum=${enc}`, universals };
    }
    if (/^\d{10}$/.test(code) || /^JD\d{14,22}$/.test(code)) {
      return { name: 'DHL Express', code, official: `https://www.dhl.com/en/express/tracking.html?AWB=${enc}`, universals };
    }
    if (/^(LP|YT|AE)\d{12,18}$/.test(code) || /^CAINIAO/i.test(code)) {
      return { name: 'AliExpress / Cainiao', code, official: `https://global.cainiao.com/newDetail.htm?mailNoList=${enc}`, universals };
    }
    if (/^\d{24}$/.test(code) || /^[A-Z]{2}\d{9}PL$/.test(code)) {
      return { name: 'InPost / Poczta Polska', code, official: `https://inpost.pl/sledzenie-przesylek?number=${enc}`, universals };
    }
    if (/^\d{12}$|^\d{15}$|^\d{20}$/.test(code)) {
      return { name: 'FedEx', code, official: `https://www.fedex.com/fedextrack/?trknbr=${enc}`, universals };
    }
    if (/^[A-Z]{2}\d{9}[A-Z]{2}$/.test(code)) {
      return { name: `International S10 (${code.slice(-2)})`, code, official: `https://t.17track.net/en#nums=${enc}`, universals };
    }
    return { name: null, code, official: null, universals };
  }

  function renderTrackResult(info) {
    const box = el('trackResult');
    if (!box) return;
    const badgeTxt = info.name ? `${dict.detectedLabel}: ${info.name}` : 'Universal tracking';
    const hint = info.name ? dict.trackHintOk : dict.trackHintUnknown;
    const officialBtn = info.official
      ? `<a href="${info.official}" target="_blank" rel="noopener noreferrer" class="tr-link-btn is-primary">↗ ${esc(dict.openOfficial)}</a>`
      : '';
    const univBtns = info.universals.map((u, idx) =>
      `<a href="${u.url}" target="_blank" rel="noopener noreferrer" class="tr-link-btn${!info.official && idx === 0 ? ' is-primary' : ''}">↗ ${esc(u.label)}</a>`
    ).join('');
    box.innerHTML = `
      <div class="tr-head">
        <span class="tr-badge">${esc(badgeTxt)}</span>
        <span class="tr-code">${esc(info.code)}</span>
      </div>
      <div class="tr-hint">${esc(hint)}</div>
      <div class="tr-links">
        ${officialBtn}
        ${univBtns}
        <button type="button" class="tr-link-btn" id="btnCopyTrackCode">📋 ${esc(dict.copyNum)}</button>
      </div>`;
    box.hidden = false;
    el('btnCopyTrackCode')?.addEventListener('click', () => {
      navigator.clipboard?.writeText(info.code).then(() => showToast(dict.toastCopied));
    });
  }

  function saveTracks() {
    try { localStorage.setItem(TRACK_STORAGE_KEY, JSON.stringify(state.trackItems)); } catch {}
  }

  function renderTrackHistory() {
    const wrap = el('trackHistoryWrap');
    const list = el('trackHistoryList');
    if (!wrap || !list) return;
    wrap.hidden = !state.trackItems.length;
    if (!state.trackItems.length) { list.innerHTML = ''; return; }
    list.innerHTML = state.trackItems.map((it) => `
      <div class="th-item">
        <div class="th-item-main">
          <span class="th-carrier">${esc(it.carrier || 'S10 / Intl')}</span>
          <span class="th-num">${esc(it.code)}</span>
          ${it.note ? `<span class="th-note">— ${esc(it.note)}</span>` : ''}
        </div>
        <div class="th-actions">
          <button type="button" class="btn-ghost btn-sm" data-retrack="${esc(it.code)}">↗ ${esc(dict.btnTrack)}</button>
          <button type="button" class="row-del-btn" data-del-track="${esc(it.code)}" aria-label="Delete">×</button>
        </div>
      </div>`).join('');
    list.querySelectorAll('[data-retrack]').forEach((b) => {
      b.addEventListener('click', () => {
        const code = b.getAttribute('data-retrack');
        if (el('trackInput')) el('trackInput').value = code;
        const info = detectCarrier(code);
        if (info) renderTrackResult(info);
      });
    });
    list.querySelectorAll('[data-del-track]').forEach((b) => {
      b.addEventListener('click', () => {
        const code = b.getAttribute('data-del-track');
        state.trackItems = state.trackItems.filter((x) => x.code !== code);
        saveTracks();
        renderTrackHistory();
      });
    });
  }

  function checkTrackingInput() {
    const raw = (el('trackInput')?.value || '').trim();
    const info = detectCarrier(raw);
    if (!info) { showToast(dict.trackEmpty); return; }
    renderTrackResult(info);
    const note = (el('trackNote')?.value || '').trim().slice(0, 60);
    state.trackItems = [{ code: info.code, carrier: info.name || 'Universal', note, ts: Date.now() }, ...state.trackItems.filter((x) => x.code !== info.code)].slice(0, 50);
    saveTracks();
    renderTrackHistory();
  }

  function switchMode(mode) {
    document.querySelectorAll('.mode-tab').forEach((b) => {
      const active = b.getAttribute('data-mode') === mode;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-selected', String(active));
    });
    document.querySelectorAll('.mode-pane').forEach((p) => {
      const active = p.getAttribute('data-pane') === mode;
      p.classList.toggle('is-active', active);
      p.hidden = !active;
    });
    if (mode === 'intl' && intlRouteMap) {
      setTimeout(() => {
        intlRouteMap.invalidateSize();
        if (state.intlRouteNeedsFit && intlRouteLayer) {
          intlRouteMap.fitBounds(intlRouteLayer.getBounds(), { paddingTopLeft: [48, 28], paddingBottomRight: [28, 52] });
          state.intlRouteNeedsFit = false;
        }
      }, 80);
    }
    if (mode === 'domestic' && routeMap) {
      setTimeout(() => {
        routeMap.invalidateSize();
        if (state.routeNeedsFit && routeLayer) {
          routeMap.fitBounds(routeLayer.getBounds(), { paddingTopLeft: [48, 28], paddingBottomRight: [28, 52] });
          state.routeNeedsFit = false;
        }
      }, 80);
    }
  }

  function init() {
    applyI18n();
    renderRatesBar();
    renderQuickRoutes();
    applyVehicleDefaults(VEHICLES[1]);
    renderSpec();
    initIntlControls();
    renderTrackHistory();
    fetchLiveRates(false);

    document.querySelectorAll('.mode-tab').forEach((btn) => {
      btn.addEventListener('click', () => switchMode(btn.getAttribute('data-mode')));
    });
    el('btnBackToMap')?.addEventListener('click', () => {
      const w = el('routeMapWrap');
      if (w && w.hidden && routeLayer) w.hidden = false;
      if (routeLayer) state.routeNeedsFit = true;
      switchMode('domestic');
      setTripMode('intercity');
    });

    el('btnRefreshRates')?.addEventListener('click', () => fetchLiveRates(true));
    document.querySelectorAll('.trip-btn').forEach((b) => {
      b.addEventListener('click', () => setTripMode(b.getAttribute('data-trip')));
    });
    el('btnGeoFrom')?.addEventListener('click', () => detectMyLocationFor('cityFrom', 'btnGeoFrom', 'fromGeo'));
    el('btnGeoCity')?.addEventListener('click', () => detectMyLocationFor('cityModeName', 'btnGeoCity', 'cityGeo'));
    el('btnCloseMap')?.addEventListener('click', () => { const w = el('routeMapWrap'); if (w) w.hidden = true; });
    el('btnCloseIntlMap')?.addEventListener('click', () => { const w = el('intlRouteMapWrap'); if (w) w.hidden = true; });
    wireCityAutocomplete('cityFrom', 'suggestFrom', 'fromGeo');
    wireCityAutocomplete('cityTo', 'suggestTo', 'toGeo');
    wireCityAutocomplete('cityModeName', 'suggestCityMode', 'cityGeo');
    ['cityHours', 'cityMinHours', 'cityRateHour', 'cityDispatch', 'cityLoaders', 'cityLoaderRate', 'cityOutKm', 'cityExtras', 'cityMargin'].forEach((id) => {
      el(id)?.addEventListener('input', computeCity);
    });
    el('cityOutRoundTrip')?.addEventListener('change', computeCity);
    el('btnAddCityToSpec')?.addEventListener('click', () => {
      const c = calcCityNumbers();
      const city = (el('cityModeName')?.value || CITIES[0][LANG]).trim();
      state.specItems.unshift({
        id: `${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        route: `${city} (${dict.cityTag(c.billH)})`,
        veh: getVeh()[LANG],
        km: Math.round(c.outKm),
        fuel: Math.round(c.fuelCost),
        perKm: c.outKm > 0 ? Number((c.outCost / c.outKm).toFixed(2)) : 0,
        total: Math.round(c.total)
      });
      if (state.specItems.length > 100) state.specItems = state.specItems.slice(0, 100);
      saveSpec();
      renderSpec();
      showToast(dict.toastAdded);
    });
    el('btnSwapCities')?.addEventListener('click', () => {
      const f = el('cityFrom'), t = el('cityTo');
      if (f && t) { const tmp = f.value; f.value = t.value; t.value = tmp; }
      const tg = state.fromGeo; state.fromGeo = state.toGeo; state.toGeo = tg;
      const fInv = f?.classList.contains('is-invalid'), tInv = t?.classList.contains('is-invalid');
      const fVal = f?.classList.contains('is-valid'), tVal = t?.classList.contains('is-valid');
      setFieldValidity('cityFrom', tInv ? 'invalid' : (tVal ? 'valid' : ''));
      setFieldValidity('cityTo', fInv ? 'invalid' : (fVal ? 'valid' : ''));
    });
    el('btnCalcRoute')?.addEventListener('click', lookupRoute);
    const handleFuelTypeChange = (srcId, dstId) => {
      const ft = el(srcId)?.value || 'dt';
      if (el(dstId) && el(dstId).value !== ft) el(dstId).value = ft;
      state.fuelPriceManual = false;
      const v = getVeh();
      const defCons = String(ft === 'ev' && v.evCons ? v.evCons : v.cons);
      if (el('consumptionInput')) el('consumptionInput').value = defCons;
      if (el('cityConsumptionInput')) el('cityConsumptionInput').value = defCons;
      syncFuelPriceInput();
      computeDomestic();
      computeCity();
    };
    el('fuelTypeSelect')?.addEventListener('change', () => handleFuelTypeChange('fuelTypeSelect', 'cityFuelTypeSelect'));
    el('cityFuelTypeSelect')?.addEventListener('change', () => handleFuelTypeChange('cityFuelTypeSelect', 'fuelTypeSelect'));
    el('fuelPriceInput')?.addEventListener('input', () => {
      state.fuelPriceManual = true;
      if (el('cityFuelPriceInput')) el('cityFuelPriceInput').value = el('fuelPriceInput').value;
      computeDomestic();
      computeCity();
    });
    el('cityFuelPriceInput')?.addEventListener('input', () => {
      state.fuelPriceManual = true;
      if (el('fuelPriceInput')) el('fuelPriceInput').value = el('cityFuelPriceInput').value;
      computeDomestic();
      computeCity();
    });
    el('cityConsumptionInput')?.addEventListener('input', () => {
      if (el('consumptionInput')) el('consumptionInput').value = el('cityConsumptionInput').value;
      computeDomestic();
      computeCity();
    });
    ['distInput', 'consumptionInput', 'rateKmInput', 'dispatchInput', 'cargoWeightInput', 'extrasInput', 'marginInput'].forEach((id) => {
      el(id)?.addEventListener('input', () => {
        if (id === 'distInput') state.lastEtaMin = null;
        if (id === 'consumptionInput' && el('cityConsumptionInput')) {
          el('cityConsumptionInput').value = el('consumptionInput').value;
          computeCity();
        }
        computeDomestic();
      });
    });
    el('roundTripChk')?.addEventListener('change', computeDomestic);
    el('includeFuelInRate')?.addEventListener('change', computeDomestic);
    el('btnResetDomestic')?.addEventListener('click', () => {
      if (el('extrasInput')) el('extrasInput').value = '';
      if (el('marginInput')) el('marginInput').value = '';
      if (el('roundTripChk')) el('roundTripChk').checked = false;
      if (el('includeFuelInRate')) el('includeFuelInRate').checked = true;
      if (el('cityLoaders')) el('cityLoaders').value = '0';
      if (el('cityOutKm')) el('cityOutKm').value = '0';
      if (el('cityExtras')) el('cityExtras').value = '0';
      if (el('cityMargin')) el('cityMargin').value = '0';
      if (el('cityOutRoundTrip')) el('cityOutRoundTrip').checked = true;
      applyVehicleDefaults(getVeh());
    });
    el('btnAddToSpec')?.addEventListener('click', () => {
      const c = calcDomesticNumbers();
      if (!(c.dist > 0)) { showToast(dict.toastInvalidDist); return; }
      const from = (el('cityFrom')?.value || '').trim();
      const to = (el('cityTo')?.value || '').trim();
      const routeLabel = from && to ? `${from} → ${to}${c.roundTrip ? ' (×2)' : ''}` : `${Math.round(c.dist)} ${dict.sufKm}`;
      state.specItems.unshift({
        id: `${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        route: routeLabel,
        veh: getVeh()[LANG],
        km: Math.round(c.dist),
        fuel: Math.round(c.fuelCost),
        perKm: Number(c.perKm.toFixed(2)),
        total: Math.round(c.total)
      });
      if (state.specItems.length > 100) state.specItems = state.specItems.slice(0, 100);
      saveSpec();
      renderSpec();
      showToast(dict.toastAdded);
    });
    el('btnClearSpec')?.addEventListener('click', () => { state.specItems = []; saveSpec(); renderSpec(); });
    el('btnCopyCsv')?.addEventListener('click', () => {
      const head = [dict.thRoute, dict.thVeh, dict.thKm, dict.thFuel, dict.thRateKm, dict.thTotal].join(';');
      const rows = state.specItems.map((it) => [it.route, it.veh, it.km, it.fuel, it.perKm, it.total].join(';'));
      navigator.clipboard?.writeText([head, ...rows].join('\n')).then(() => showToast(dict.toastCopied));
    });
    el('btnPrintPdf')?.addEventListener('click', () => {
      const now = new Date();
      const loc = LANG === 'en' ? 'en-GB' : (LANG === 'ru' ? 'ru-RU' : 'uk-UA');
      setText('printBrandDate', `${now.toLocaleDateString(loc)} ${now.toLocaleTimeString(loc, { hour: '2-digit', minute: '2-digit' })}`);
      window.print();
    });

    el('intlCorridor')?.addEventListener('change', () => { state.intlEtaMin = null; state.lastCrossRoute = null; applyIntlCorridor(false); });
    el('intlVehicle')?.addEventListener('change', () => applyIntlCorridor(Boolean(state.lastCrossRoute)));
    ['intlKm', 'intlRateEurKm', 'intlBorderFee', 'intlBorderHours', 'intlLoadType'].forEach((id) => {
      el(id)?.addEventListener('input', () => { if (id === 'intlKm') state.intlEtaMin = null; computeIntlRoad(); });
      el(id)?.addEventListener('change', () => { if (id === 'intlKm') state.intlEtaMin = null; computeIntlRoad(); });
    });
    ['parcelZone', 'parcelWeight', 'parcelL', 'parcelW', 'parcelH'].forEach((id) => {
      el(id)?.addEventListener('input', computeIntlParcel);
      el(id)?.addEventListener('change', computeIntlParcel);
    });

    el('btnCheckTrack')?.addEventListener('click', checkTrackingInput);
    el('trackInput')?.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); checkTrackingInput(); } });
    document.querySelectorAll('[data-sample]').forEach((b) => {
      b.addEventListener('click', () => {
        if (el('trackInput')) el('trackInput').value = b.getAttribute('data-sample');
        checkTrackingInput();
      });
    });
    el('btnClearTracks')?.addEventListener('click', () => { state.trackItems = []; saveTracks(); renderTrackHistory(); });

    const mBtn = el('mobileMenuBtn');
    const nav = el('headerNav');
    mBtn?.addEventListener('click', () => {
      const open = mBtn.getAttribute('aria-expanded') === 'true';
      mBtn.setAttribute('aria-expanded', String(!open));
      nav?.classList.toggle('is-open', !open);
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
