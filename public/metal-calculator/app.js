(function () {
  const STORAGE_KEY = 'kray_metal_calc_history_v1';
  const PRICE_UNIT_KEY = 'kray_metal_calc_price_unit_v1';

  function detectLang() {
    const p = (window.location.pathname || '').toLowerCase();
    if (p === '/ru' || p.startsWith('/ru/')) return 'ru';
    if (p === '/en' || p.startsWith('/en/')) return 'en';
    return 'uk';
  }
  const LANG = detectLang();

  const I18N = {
    uk: {
      badge: 'WEB TOOLS • КАЛЬКУЛЯТОР МЕТАЛУ',
      pillProfiles: '10 профілів', pillMetals: '8 металів', pillStds: 'ГОСТ / ДСТУ / EN',
      btnEmbed: 'Вбудувати калькулятор на сайт', embedTitle: 'Налаштування та вбудовування на сайт',
      embedDesc: 'Налаштуйте тему, кольори та видимі блоки під дизайн вашого сайту.',
      embedLangLbl: 'Мова', btnCopyEmbed: 'Копіювати код', btnCloseEmbed: 'Закрити',
      embedCopied: 'Код вбудовування скопійовано', embedNote: 'Калькулятор металопрокату',
      codeShort: 'Короткий (JS)', codeFull: 'Повний (iframe)',
      cfgTheme: 'Тема', cfgDark: 'Темна', cfgLight: 'Світла', cfgAccent: 'Акцентний колір', cfgBg: 'Фон', cfgAuto: '↺ Авто',
      cfgRadius: 'Радіус кутів:', cfgProf: 'Стартовий профіль', cfgMat: 'Стартовий метал', cfgCur: 'Валюта',
      cfgVis: 'Відображення блоків', cfgChkPrice: 'Ціна та вартість', cfgChkQty: 'Кількість (шт)', cfgChkSurf: 'Площа поверхні',
      cfgChkInfo: 'Стандарти / формула', cfgChkSvg: 'SVG-креслення', cfgChkSpec: 'Специфікація / PDF',
      cfgChkReset: 'Кнопка «Скинути»', cfgChkDensity: 'Плашка густини',
      cfgTabStyle: 'Стиль', cfgTabDefaults: 'Параметри', cfgTabBlocks: 'Блоки',
      cfgPresets: 'Готові стилі', cfgTrans: 'Прозорий', cfgPanel: 'Картки / Панелі', cfgText: 'Текст', cfgBorder: 'Рамки',
      cfgFont: 'Шрифт', cfgCompact: 'Щільність', cfgOptNorm: 'Звичайна', cfgOptComp: 'Компакт',
      cfgShadow: 'Тінь рамки', cfgOptShNone: 'Без тіні', cfgOptShSoft: "М'яка", cfgOptShStrong: 'Виразна', cfgFBorder: 'Бордер',
      cfgLayout: 'Панель профілів', cfgLayLeft: 'Зліва (сітка)', cfgLayTop: 'Зверху (ряд)', cfgLayDrop: 'Список (компакт)',
      cfgDefPrice: 'Стартова ціна', cfgPUnit: 'Од. ціни', cfgOptKg: 'За кг', cfgOptTon: 'За тонну', cfgLockPrice: 'Фікс',
      cfgDefLen: 'Довжина за зам. (м)', cfgDefQty: 'Кількість за зам. (шт)',
      cfgDec: 'Точність (знаків)', cfgSep: 'Роздільник дробу', cfgOptDot: 'Крапка (1.25)', cfgOptComma: 'Кома (1,25)',
      cfgWidth: 'Ширина фрейма', cfgAlign: 'Вирівнювання', cfgOptLeft: 'Зліва', cfgOptCenter: 'По центру', cfgOptRight: 'Справа',
      cfgBrand: 'Назва компанії (PDF)', cfgLogo: 'Логотип для PDF (URL)', cfgBrandPh: 'напр. S355',
      cfgAutoH: 'Авто-висота (JS)', cfgAllowProf: 'Дозволені профілі', cfgAllowMat: 'Дозволені метали', cfgAll: 'Усі',
      cfgPresetMetal: 'Метал', cfgPresetGraphite: 'Графіт', cfgPresetInd: 'Індастріал', cfgPresetEco: 'Еко',
      cfgPreview: 'Попередній перегляд', cfgReset: 'Скинути стиль',
      priceUnitAria: 'Одиниця ціни',
      title: 'Калькулятор ваги металопрокату онлайн — розрахунок маси та довжини',
      subtitle: 'Оберіть профіль і марку матеріалу, задайте розміри — отримайте точну теоретичну вагу, метраж, площу поверхні під фарбування та орієнтовну вартість партії.',
      materialLbl: 'Матеріал / Метал',
      priceLbl: "Ціна (необов'язково)",
      typeTitle: 'Тип прокату',
      btnReset: 'Скинути',
      lenLbl: 'Довжина (м)',
      weightLbl: 'Вага (кг)',
      qtyLbl: 'К-сть (шт)',
      btnCalc: 'В специфікацію',
      calcHint: 'Розрахунок працює автоматично. Натисніть «В специфікацію» або Enter, щоб додати позицію в таблицю нижче.',
      resTotalW: 'Загальна вага',
      resUnitW: 'Вага 1 м',
      resPerPiece: '1 шт',
      resTotalL: 'Загальна довжина',
      resSurface: 'Площа',
      resCost: 'Орієнтовна вартість',
      resCostHint: 'Вкажіть ціну вище',
      stdLabel: 'Стандарти (ГОСТ, ДСТУ, DIN, EN):',
      gradesLabel: 'Можливі марки сталей / сплавів:',
      formulaLabel: 'Формула / метод:',
      historyTitle: '📋 Специфікація та історія розрахунків',
      printSub: 'Специфікація металопрокату',
      historyHint: 'Кожен розрахунок додається у список і зберігається локально у вашому браузері',
      btnCsv: 'Копіювати CSV',
      btnPdf: 'Друк / PDF',
      btnClear: 'Очистити',
      thMat: 'Матеріал', thProf: 'Профіль', thParams: 'Параметри', thQty: 'Шт', thLen: 'Довжина', thWeight: 'Вага', thCost: 'Вартість',
      totalRow: 'Разом по специфікації:',
      historyEmpty: 'Поки порожньо — натисніть «В специфікацію», щоб додати позицію.',
      seoH2: 'Як користуватися онлайн калькулятором металопрокату',
      seoLead: 'Сервіс розраховує теоретичну масу фасонного, сортового, листового та трубного прокату прямо в браузері без реєстрації. Для швелера, двотавра, арматури, труб ВГП та листів ПВЛ/рифленого використовуються нормативні таблиці, для решти — точні геометричні формули з урахуванням густини сплаву.',
      c1T: '📐 Густина популярних металів',
      c1P: 'Чорна сталь — 7850 кг/м³, оцинкована сталь — 8085.5 кг/м³ (+3%), нержавіюча сталь — 7950 кг/м³, алюміній — 2700 кг/м³, чавун — 7200 кг/м³, титан — 4505 кг/м³, латунь — 8500 кг/м³, мідь — 8960 кг/м³.',
      c2T: '🔄 Прямий і зворотний розрахунок',
      c2P: 'Потрібно знати вагу за метражем? Заповніть «Довжина (м)». Маєте обмеження за тоннажем чи вантажем? Заповніть «Вага (кг)» — калькулятор миттєво поверне довжину.',
      c3T: '📋 Зручна специфікація',
      c3P: 'Формуйте перелік позицій для закупівлі: автоматично підраховується загальна кількість, метраж, маса (кг і тонни) та вартість. Дані експортуються в CSV або PDF.',
      disclaimer: '* Усі розрахунки є теоретичними. Фактична вага прокату може відрізнятися на ±3–8% залежно від допусків виробника та марки сталі.',
      unitKg: 'кг', unitM: 'м', unitT: 'т', unitMm: 'мм', unitM2: 'м²', unitKgM: 'кг/м',
      toastAdded: 'Додано в специфікацію',
      toastCopied: 'CSV скопійовано в буфер',
      toastInvalid: 'Введіть коректні розміри',
      toastWallErr: 'Товщина стінки має бути меншою за половину діаметра/сторони',
      formulaGeom: 'Геометрія перерізу × густина',
      formulaTable: 'Нормативна таблиця мас × коефіцієнт густини',
      currency: '₴',
      labels: {
        sideA: 'Сторона A', sideB: 'Сторона B', side: 'Сторона', width: 'Ширина', thickness: 'Товщина',
        diameter: 'Зовнішній діаметр D', wall: 'Товщина стінки s', hexKey: 'Розмір під ключ S',
        subType: 'Підтип', standard: 'Стандарт', size: 'Номер / Розмір', dn: 'Умовний прохід Ду', pvlMark: 'Марка ПВЛ',
        rebarD: 'Діаметр арматури d',
        sheetPlain: 'Гладкий', sheetCheck: 'Рифлений', sheetPvl: 'ПВЛ',
        pipeRound: 'Кругла (за розмірами)', pipeVgp: 'ВГП (ДУ)'
      }
    },
    ru: {
      badge: 'WEB TOOLS • КАЛЬКУЛЯТОР МЕТАЛЛА',
      pillProfiles: '10 профилей', pillMetals: '8 металлов', pillStds: 'ГОСТ / ДСТУ / EN',
      btnEmbed: 'Встроить калькулятор на сайт', embedTitle: 'Настройка и встраивание на сайт',
      embedDesc: 'Подберите тему, цвета и нужные блоки под дизайн вашего сайта.',
      embedLangLbl: 'Язык', btnCopyEmbed: 'Копировать код', btnCloseEmbed: 'Закрыть',
      embedCopied: 'Код встраивания скопирован', embedNote: 'Калькулятор металлопроката',
      codeShort: 'Короткий (JS)', codeFull: 'Полный (iframe)',
      cfgTheme: 'Тема', cfgDark: 'Тёмная', cfgLight: 'Светлая', cfgAccent: 'Акцентный цвет', cfgBg: 'Фон', cfgAuto: '↺ Авто',
      cfgRadius: 'Радиус углов:', cfgProf: 'Стартовый профиль', cfgMat: 'Стартовый металл', cfgCur: 'Валюта',
      cfgVis: 'Видимость блоков', cfgChkPrice: 'Цена и стоимость', cfgChkQty: 'Количество (шт)', cfgChkSurf: 'Площадь поверхности',
      cfgChkInfo: 'Стандарты / формула', cfgChkSvg: 'SVG-чертёж', cfgChkSpec: 'Спецификация / PDF',
      cfgChkReset: 'Кнопка «Сбросить»', cfgChkDensity: 'Плашка плотности',
      cfgTabStyle: 'Стиль', cfgTabDefaults: 'Параметры', cfgTabBlocks: 'Блоки',
      cfgPresets: 'Готовые стили', cfgTrans: 'Прозрачный', cfgPanel: 'Карточки / Панели', cfgText: 'Текст', cfgBorder: 'Рамки',
      cfgFont: 'Шрифт', cfgCompact: 'Плотность', cfgOptNorm: 'Обычная', cfgOptComp: 'Компакт',
      cfgShadow: 'Тень рамки', cfgOptShNone: 'Без тени', cfgOptShSoft: 'Мягкая', cfgOptShStrong: 'Чёткая', cfgFBorder: 'Бордер',
      cfgLayout: 'Панель профилей', cfgLayLeft: 'Слева (сетка)', cfgLayTop: 'Сверху (ряд)', cfgLayDrop: 'Список (компакт)',
      cfgDefPrice: 'Стартовая цена', cfgPUnit: 'Ед. цены', cfgOptKg: 'За кг', cfgOptTon: 'За тонну', cfgLockPrice: 'Фикс',
      cfgDefLen: 'Длина по умолч. (м)', cfgDefQty: 'Кол-во по умолч. (шт)',
      cfgDec: 'Точность (знаков)', cfgSep: 'Разделитель дроби', cfgOptDot: 'Точка (1.25)', cfgOptComma: 'Запятая (1,25)',
      cfgWidth: 'Ширина фрейма', cfgAlign: 'Выравнивание', cfgOptLeft: 'Слева', cfgOptCenter: 'По центру', cfgOptRight: 'Справа',
      cfgBrand: 'Название компании (PDF)', cfgLogo: 'Логотип для PDF (URL)', cfgBrandPh: 'напр. S355',
      cfgAutoH: 'Авто-высота (JS)', cfgAllowProf: 'Доступные профили', cfgAllowMat: 'Доступные металлы', cfgAll: 'Все',
      cfgPresetMetal: 'Металл', cfgPresetGraphite: 'Графит', cfgPresetInd: 'Индастриал', cfgPresetEco: 'Эко',
      cfgPreview: 'Предпросмотр', cfgReset: 'Сбросить стиль',
      priceUnitAria: 'Единица цены',
      title: 'Калькулятор веса металлопроката онлайн — расчёт массы и длины',
      subtitle: 'Выберите профиль и марку материала, задайте размеры — получите точный теоретический вес, метраж, площадь поверхности под покраску и ориентировочную стоимость партии.',
      materialLbl: 'Материал / Металл',
      priceLbl: 'Цена (необязательно)',
      typeTitle: 'Тип проката',
      btnReset: 'Сбросить',
      lenLbl: 'Длина (м)',
      weightLbl: 'Вес (кг)',
      qtyLbl: 'Кол-во (шт)',
      btnCalc: 'В спецификацию',
      calcHint: 'Расчёт работает автоматически. Нажмите «В спецификацию» или Enter, чтобы добавить позицию в таблицу ниже.',
      resTotalW: 'Общий вес',
      resUnitW: 'Вес 1 м',
      resPerPiece: '1 шт',
      resTotalL: 'Общая длина',
      resSurface: 'Площадь',
      resCost: 'Ориентировочная стоимость',
      resCostHint: 'Укажите цену выше',
      stdLabel: 'Стандарты (ГОСТ, ДСТУ, DIN, EN):',
      gradesLabel: 'Возможные марки сталей / сплавов:',
      formulaLabel: 'Формула / метод:',
      historyTitle: '📋 Спецификация и история расчётов',
      printSub: 'Спецификация металлопроката',
      historyHint: 'Каждый расчёт добавляется в список и сохраняется локально в вашем браузере',
      btnCsv: 'Копировать CSV',
      btnPdf: 'Печать / PDF',
      btnClear: 'Очистить',
      thMat: 'Материал', thProf: 'Профиль', thParams: 'Параметры', thQty: 'Шт', thLen: 'Длина', thWeight: 'Вес', thCost: 'Стоимость',
      totalRow: 'Итого по спецификации:',
      historyEmpty: 'Пока пусто — нажмите «В спецификацию», чтобы добавить позицию.',
      seoH2: 'Как пользоваться онлайн калькулятором металлопроката',
      seoLead: 'Сервис рассчитывает теоретическую массу фасонного, сортового, листового и трубного проката прямо в браузере без регистрации. Для швеллера, двутавра, арматуры, труб ВГП и листов ПВЛ/рифлёного используются нормативные таблицы, для остальных — точные геометрические формулы с учётом плотности сплава.',
      c1T: '📐 Плотность популярных металлов',
      c1P: 'Чёрная сталь — 7850 кг/м³, оцинкованная сталь — 8085.5 кг/м³ (+3%), нержавеющая сталь — 7950 кг/м³, алюминий — 2700 кг/м³, чугун — 7200 кг/м³, титан — 4505 кг/м³, латунь — 8500 кг/м³, медь — 8960 кг/м³.',
      c2T: '🔄 Прямой и обратный расчёт',
      c2P: 'Нужно узнать вес по метражу? Заполните «Длина (м)». Есть ограничение по тоннажу? Заполните «Вес (кг)» — калькулятор сразу вернёт длину.',
      c3T: '📋 Удобная спецификация',
      c3P: 'Формируйте список позиций для закупки: автоматически считается общее количество, метраж, масса (кг и тонны) и стоимость. Данные выгружаются в CSV или PDF.',
      disclaimer: '* Все расчёты являются теоретическими. Фактический вес проката может отличаться на ±3–8% в зависимости от допусков производителя и марки стали.',
      unitKg: 'кг', unitM: 'м', unitT: 'т', unitMm: 'мм', unitM2: 'м²', unitKgM: 'кг/м',
      toastAdded: 'Добавлено в спецификацию',
      toastCopied: 'CSV скопирован в буфер',
      toastInvalid: 'Введите корректные размеры',
      toastWallErr: 'Толщина стенки должна быть меньше половины диаметра/стороны',
      formulaGeom: 'Геометрия сечения × плотность',
      formulaTable: 'Нормативная таблица масс × коэффициент плотности',
      currency: '₴',
      labels: {
        sideA: 'Сторона A', sideB: 'Сторона B', side: 'Сторона', width: 'Ширина', thickness: 'Толщина',
        diameter: 'Наружный диаметр D', wall: 'Толщина стенки s', hexKey: 'Размер под ключ S',
        subType: 'Подтип', standard: 'Стандарт', size: 'Номер / Размер', dn: 'Условный проход Ду', pvlMark: 'Марка ПВЛ',
        rebarD: 'Диаметр арматуры d',
        sheetPlain: 'Гладкий', sheetCheck: 'Рифлёный', sheetPvl: 'ПВЛ',
        pipeRound: 'Круглая (по размерам)', pipeVgp: 'ВГП (ДУ)'
      }
    },
    en: {
      badge: 'WEB TOOLS • METAL WEIGHT CALCULATOR',
      pillProfiles: '10 profiles', pillMetals: '8 metals', pillStds: 'GOST / DSTU / EN',
      btnEmbed: 'Embed calculator on site', embedTitle: 'Customize & Embed Calculator',
      embedDesc: 'Match theme, colors, and visible blocks to your site.',
      embedLangLbl: 'Language', btnCopyEmbed: 'Copy code', btnCloseEmbed: 'Close',
      embedCopied: 'Embed code copied', embedNote: 'Metal Weight Calculator',
      codeShort: 'Short (JS)', codeFull: 'Full (iframe)',
      cfgTheme: 'Theme', cfgDark: 'Dark', cfgLight: 'Light', cfgAccent: 'Accent color', cfgBg: 'Background', cfgAuto: '↺ Auto',
      cfgRadius: 'Corner radius:', cfgProf: 'Default profile', cfgMat: 'Default metal', cfgCur: 'Currency',
      cfgVis: 'Visible blocks', cfgChkPrice: 'Price & cost', cfgChkQty: 'Quantity (pcs)', cfgChkSurf: 'Surface area',
      cfgChkInfo: 'Standards / formula', cfgChkSvg: 'SVG diagram', cfgChkSpec: 'Specification / PDF',
      cfgChkReset: 'Reset button', cfgChkDensity: 'Density pill',
      cfgTabStyle: 'Style', cfgTabDefaults: 'Defaults', cfgTabBlocks: 'Blocks',
      cfgPresets: 'Presets', cfgTrans: 'Transparent', cfgPanel: 'Cards / Panels', cfgText: 'Text', cfgBorder: 'Borders',
      cfgFont: 'Font', cfgCompact: 'Density', cfgOptNorm: 'Normal', cfgOptComp: 'Compact',
      cfgShadow: 'Frame shadow', cfgOptShNone: 'None', cfgOptShSoft: 'Soft', cfgOptShStrong: 'Strong', cfgFBorder: 'Border',
      cfgLayout: 'Profiles layout', cfgLayLeft: 'Left (grid)', cfgLayTop: 'Top (row)', cfgLayDrop: 'Dropdown',
      cfgDefPrice: 'Default price', cfgPUnit: 'Price unit', cfgOptKg: 'Per kg', cfgOptTon: 'Per ton', cfgLockPrice: 'Lock',
      cfgDefLen: 'Default length (m)', cfgDefQty: 'Default qty (pcs)',
      cfgDec: 'Decimals', cfgSep: 'Decimal mark', cfgOptDot: 'Dot (1.25)', cfgOptComma: 'Comma (1,25)',
      cfgWidth: 'Frame width', cfgAlign: 'Alignment', cfgOptLeft: 'Left', cfgOptCenter: 'Center', cfgOptRight: 'Right',
      cfgBrand: 'Company name (PDF)', cfgLogo: 'Logo URL (PDF)', cfgBrandPh: 'e.g. Acme Steel',
      cfgAutoH: 'Auto-height (JS)', cfgAllowProf: 'Allowed profiles', cfgAllowMat: 'Allowed metals', cfgAll: 'All',
      cfgPresetMetal: 'Metal', cfgPresetGraphite: 'Graphite', cfgPresetInd: 'Industrial', cfgPresetEco: 'Eco',
      cfgPreview: 'Live preview', cfgReset: 'Reset style',
      priceUnitAria: 'Price unit',
      title: 'Online Metal Weight Calculator — Mass, Length & Cost',
      subtitle: 'Pick a rolled metal profile and alloy, enter dimensions, and get theoretical weight, length, paintable surface area, and estimated batch cost instantly.',
      materialLbl: 'Material / Metal',
      priceLbl: 'Price (optional)',
      typeTitle: 'Profile Type',
      btnReset: 'Reset',
      lenLbl: 'Length (m)',
      weightLbl: 'Weight (kg)',
      qtyLbl: 'Qty (pcs)',
      btnCalc: 'Add to spec',
      calcHint: 'Values calculate live. Press “Add to spec” or Enter to save this item to the table below.',
      resTotalW: 'Total Weight',
      resUnitW: 'Weight per m',
      resPerPiece: '1 pc',
      resTotalL: 'Total Length',
      resSurface: 'Surface',
      resCost: 'Estimated Cost',
      resCostHint: 'Enter price above',
      stdLabel: 'Standards (GOST, DSTU, DIN, EN):',
      gradesLabel: 'Common steel / alloy grades:',
      formulaLabel: 'Formula / method:',
      historyTitle: '📋 Specification & Calculation History',
      printSub: 'Rolled Metal Specification',
      historyHint: 'Each calculation is appended to the list and saved locally in your browser',
      btnCsv: 'Copy CSV',
      btnPdf: 'Print / PDF',
      btnClear: 'Clear',
      thMat: 'Material', thProf: 'Profile', thParams: 'Parameters', thQty: 'Qty', thLen: 'Length', thWeight: 'Weight', thCost: 'Cost',
      totalRow: 'Specification Total:',
      historyEmpty: 'Empty so far — press “Add to spec” to add an item.',
      seoH2: 'How to Use the Online Metal Weight Calculator',
      seoLead: 'Computes theoretical weight for structural, long, sheet, and tubular steel right in your browser with no signup. Uses standard mass tables for channels, I-beams, rebar, DN pipes, and expanded/checkered sheets, and exact cross-section geometry scaled by density for all other shapes.',
      c1T: '📐 Common Metal Densities',
      c1P: 'Carbon steel — 7850 kg/m³, galvanized steel — 8085.5 kg/m³ (+3%), stainless steel — 7950 kg/m³, aluminum — 2700 kg/m³, cast iron — 7200 kg/m³, titanium — 4505 kg/m³, brass — 8500 kg/m³, copper — 8960 kg/m³.',
      c2T: '🔄 Forward & Reverse Calculation',
      c2P: 'Need weight from length? Enter Length (m). Working within a tonnage limit? Enter Weight (kg) to calculate the exact total length.',
      c3T: '📋 Exportable Specification',
      c3P: 'Build a procurement list with automatic totals for pieces, meters, weight (kg & tons), and cost. Export via CSV or print to PDF.',
      disclaimer: '* All figures are theoretical estimates. Actual weight can vary ±3–8% depending on mill tolerances and alloy grade.',
      unitKg: 'kg', unitM: 'm', unitT: 't', unitMm: 'mm', unitM2: 'm²', unitKgM: 'kg/m',
      toastAdded: 'Added to specification',
      toastCopied: 'CSV copied to clipboard',
      toastInvalid: 'Enter valid dimensions',
      toastWallErr: 'Wall thickness must be less than half the outer size',
      formulaGeom: 'Cross-section geometry × density',
      formulaTable: 'Standard weight table × density ratio',
      currency: '$',
      labels: {
        sideA: 'Side A', sideB: 'Side B', side: 'Side', width: 'Width', thickness: 'Thickness',
        diameter: 'Outer diameter D', wall: 'Wall thickness s', hexKey: 'Across flats S',
        subType: 'Sub-type', standard: 'Standard', size: 'Size', dn: 'Nominal DN', pvlMark: 'Expanded grade',
        rebarD: 'Rebar diameter d',
        sheetPlain: 'Plain', sheetCheck: 'Checkered', sheetPvl: 'Expanded (PVL)',
        pipeRound: 'Round (by OD)', pipeVgp: 'VGP / Water-Gas (DN)'
      }
    }
  };
  const T = I18N[LANG] || I18N.uk;

  const MATERIALS = [
    { id: 'carbon_steel', density: 7850, uk: 'Чорна сталь', ru: 'Чёрная сталь', en: 'Carbon steel', grades: 'Ст3, 20, 45, 09Г2С, S235/S355' },
    { id: 'galvanized_steel', density: 8085.5, uk: 'Оцинкована сталь (+3%)', ru: 'Оцинкованная сталь (+3%)', en: 'Galvanized steel (+3%)', grades: 'Ст3, DX51D+Z, 08пс' },
    { id: 'stainless_steel', density: 7950, uk: 'Нержавіюча сталь', ru: 'Нержавеющая сталь', en: 'Stainless steel', grades: 'AISI 304, AISI 316, 12Х18Н10Т' },
    { id: 'aluminum', density: 2700, uk: 'Алюміній', ru: 'Алюминий', en: 'Aluminum', grades: 'АД31, АМг5, Д16Т, 6061/6063' },
    { id: 'cast_iron', density: 7200, uk: 'Чавун', ru: 'Чугун', en: 'Cast iron', grades: 'СЧ20, ВЧ40' },
    { id: 'titanium', density: 4505, uk: 'Титан', ru: 'Титан', en: 'Titanium', grades: 'ВТ1-0, ВТ6, Grade 2/5' },
    { id: 'brass', density: 8500, uk: 'Латунь', ru: 'Латунь', en: 'Brass', grades: 'Л63, ЛС59-1, CW614N' },
    { id: 'copper', density: 8960, uk: 'Мідь', ru: 'Медь', en: 'Copper', grades: 'М1, М2, Cu-ETP' }
  ];

  // Standard theoretical weight tables (for carbon steel 7850 kg/m³)
  const REBAR_KG_M = { 6: 0.222, 8: 0.395, 10: 0.617, 12: 0.888, 14: 1.21, 16: 1.58, 18: 2.00, 20: 2.47, 22: 2.98, 25: 3.85, 28: 4.83, 32: 6.31, 36: 7.99, 40: 9.87 };
  const PVL_KG_M2 = { '306': 12.8, '406': 15.7, '408': 21.0, '506': 16.4, '508': 21.9, '510': 27.3, '606': 15.7, '608': 21.0, '610': 26.2 };
  const CHECKERED_THICKNESS = [2.5, 3.0, 4.0, 5.0, 6.0, 8.0, 10.0, 12.0];
  // GOST 3262-75 VGP pipes: dn -> { od, walls: { [wall]: kgPerM } }
  const VGP_TABLE = {
    15: { od: 21.3, walls: { '2.5': 1.28, '2.8': 1.40, '3.2': 1.58 } },
    20: { od: 26.8, walls: { '2.5': 1.66, '2.8': 1.82, '3.2': 2.04 } },
    25: { od: 33.5, walls: { '2.8': 2.12, '3.2': 2.39, '4.0': 2.92 } },
    32: { od: 42.3, walls: { '2.8': 2.73, '3.2': 3.09, '4.0': 3.78 } },
    40: { od: 48.0, walls: { '3.0': 3.33, '3.5': 3.84, '4.0': 4.34 } },
    50: { od: 60.0, walls: { '3.0': 4.22, '3.5': 4.88, '4.5': 6.16 } },
    65: { od: 75.5, walls: { '3.2': 5.71, '4.0': 7.05, '4.5': 7.88 } },
    80: { od: 88.5, walls: { '3.5': 7.34, '4.0': 8.34, '4.5': 9.32 } },
    90: { od: 101.3, walls: { '3.5': 8.44, '4.0': 9.60, '4.5': 10.74 } },
    100: { od: 114.0, walls: { '4.0': 10.85, '4.5': 12.15, '5.0': 13.44 } },
    125: { od: 140.0, walls: { '4.0': 13.42, '4.5': 15.04, '5.5': 18.24 } },
    150: { od: 165.0, walls: { '4.0': 15.88, '4.5': 17.81, '5.5': 21.63 } }
  };
  const CHANNEL_TABLES = {
    GOST: { '5П': 4.84, '6.5П': 5.90, '8П': 7.05, '8У': 7.05, '10П': 8.59, '10У': 8.59, '12П': 10.4, '12У': 10.4, '14П': 12.3, '14У': 12.3, '16П': 14.2, '16У': 14.2, '18П': 16.3, '18У': 16.3, '20П': 18.4, '20У': 18.4, '22П': 21.0, '24П': 24.0, '27П': 27.7, '30П': 31.8, '40П': 48.3 },
    UPE: { '80': 7.90, '100': 9.82, '120': 12.1, '140': 14.5, '160': 17.0, '180': 19.7, '200': 22.8, '220': 26.6, '240': 30.2, '270': 35.2, '300': 44.4, '330': 53.2, '360': 61.2, '400': 72.2 },
    UPN: { '30': 4.27, '40': 4.87, '50': 5.59, '65': 7.09, '80': 8.64, '100': 10.6, '120': 13.4, '140': 16.0, '160': 18.8, '180': 22.0, '200': 25.3, '220': 29.4, '240': 33.2, '260': 37.9, '280': 41.8, '300': 46.2, '320': 59.5, '350': 60.6, '380': 63.1, '400': 71.8 }
  };
  const BEAM_TABLES = {
    GOST: { '10': 9.46, '12': 11.5, '14': 13.7, '16': 15.9, '18': 18.4, '20': 21.0, '22': 24.0, '24': 27.3, '27': 31.5, '30': 36.5, '33': 42.2, '36': 48.6, '40': 57.0, '45': 66.5 },
    IPE: { '80': 6.0, '100': 8.1, '120': 10.4, '140': 12.9, '160': 15.8, '180': 18.8, '200': 22.4, '220': 26.2, '240': 30.7, '270': 36.1, '300': 42.2, '330': 49.1, '360': 57.1, '400': 66.3, '450': 77.6, '500': 90.7, '550': 106, '600': 122, '750': 147 },
    IPN: { '80': 5.94, '100': 8.34, '120': 11.1, '140': 14.3, '160': 17.9, '180': 21.9, '200': 26.2, '220': 31.1, '240': 36.2, '260': 41.9, '280': 47.9, '300': 54.2, '320': 61.0, '340': 68.0, '360': 76.1, '380': 84.0, '400': 92.4, '450': 115, '500': 141, '550': 166, '600': 199 },
    HEA: { '100': 16.7, '120': 19.9, '140': 24.7, '160': 30.4, '180': 35.5, '200': 42.3, '220': 50.5, '240': 60.3, '260': 68.2, '280': 76.4, '300': 88.3, '320': 97.6, '340': 105, '360': 112, '400': 125, '450': 140, '500': 155, '550': 166, '600': 178, '650': 190, '700': 204, '800': 224, '900': 252, '1000': 272 },
    HEB: { '100': 20.4, '120': 26.7, '140': 33.7, '160': 42.6, '180': 51.2, '200': 61.3, '220': 71.5, '240': 83.2, '260': 93.0, '280': 103, '300': 117, '320': 127, '340': 134, '360': 142, '400': 155, '450': 171, '500': 187, '550': 199, '600': 212, '650': 225, '700': 241, '800': 262, '900': 291, '1000': 314 },
    HEM: { '100': 41.8, '120': 52.1, '140': 63.2, '160': 76.2, '180': 88.9, '200': 103, '220': 117, '240': 157, '260': 172, '280': 189, '300': 238, '320': 245, '340': 248, '360': 250, '400': 256, '450': 263, '500': 270, '550': 278, '600': 285, '650': 293, '700': 301, '800': 317, '900': 333, '1000': 349 }
  };

  const PROFILES = [
    {
      id: 'angle', uk: 'Кутник', ru: 'Уголок', en: 'Angle',
      std: 'ГОСТ 8509-93, ГОСТ 8510-86, EN 10056',
      icon: '<svg viewBox="0 0 36 36" stroke-width="2.5" stroke-linejoin="round"><path d="M9 6h6v18h12v6H9z"/></svg>',
      defaults: { a: '', b: '', t: '' }
    },
    {
      id: 'sheet', uk: 'Лист (Смуга)', ru: 'Лист (Полоса)', en: 'Sheet / Strip',
      std: 'ГОСТ 19903-2015, ГОСТ 8568-77, ТУ 36.26.11-5-89, EN 10029',
      icon: '<svg viewBox="0 0 36 36" stroke-width="2.2" stroke-linejoin="round"><polygon points="6,14 26,8 30,22 10,28"/><line x1="6" y1="14" x2="6" y2="18"/><line x1="10" y1="28" x2="10" y2="31"/></svg>',
      defaults: { sub: 'plain', w: '', t: '', checkT: 4, pvl: '306' }
    },
    {
      id: 'pipe', uk: 'Труба', ru: 'Труба', en: 'Pipe / Tube',
      std: 'ГОСТ 10704-91, ГОСТ 8732-78, ГОСТ 3262-75, EN 10210',
      icon: '<svg viewBox="0 0 36 36" stroke-width="2.2"><circle cx="18" cy="18" r="12"/><circle cx="18" cy="18" r="7"/></svg>',
      defaults: { sub: 'round', d: '', s: '', dn: 20, dnWall: '2.8' }
    },
    {
      id: 'round', uk: 'Круг', ru: 'Круг', en: 'Round bar',
      std: 'ГОСТ 2590-2006, EN 10060',
      icon: '<svg viewBox="0 0 36 36" stroke-width="2.2"><circle cx="18" cy="18" r="11" fill="rgba(34,211,238,0.18)"/></svg>',
      defaults: { d: '' }
    },
    {
      id: 'rect_tube', uk: 'Профільна', ru: 'Профильная', en: 'Rect. tube',
      std: 'ГОСТ 8639-82, ГОСТ 8645-68, EN 10219',
      icon: '<svg viewBox="0 0 36 36" stroke-width="2.2" stroke-linejoin="round"><rect x="6" y="10" width="24" height="16" rx="2"/><rect x="10.5" y="14.5" width="15" height="7" rx="1"/></svg>',
      defaults: { a: '', b: '', s: '' }
    },
    {
      id: 'square', uk: 'Квадрат', ru: 'Квадрат', en: 'Square bar',
      std: 'ГОСТ 2591-2006, EN 10059',
      icon: '<svg viewBox="0 0 36 36" stroke-width="2.2" stroke-linejoin="round"><rect x="8" y="8" width="20" height="20" rx="1" fill="rgba(34,211,238,0.18)"/></svg>',
      defaults: { a: '' }
    },
    {
      id: 'channel', uk: 'Швелер', ru: 'Швеллер', en: 'Channel',
      std: 'ГОСТ 8240-97, DIN 1026, EN 10279',
      icon: '<svg viewBox="0 0 36 36" stroke-width="2.2" stroke-linejoin="round"><path d="M9 6h18v5H14v14h13v5H9z"/></svg>',
      defaults: { std: 'GOST', size: '10П' }
    },
    {
      id: 'beam', uk: 'Двотавр (Балка)', ru: 'Двутавр (Балка)', en: 'I-Beam',
      std: 'ГОСТ 8239-89, ГОСТ 26020-83, EN 10034',
      icon: '<svg viewBox="0 0 36 36" stroke-width="2.2" stroke-linejoin="round"><path d="M7 6h22v4.5H20.5v15H29V30H7v-4.5h8.5v-15H7z"/></svg>',
      defaults: { std: 'GOST', size: '20' }
    },
    {
      id: 'hex', uk: 'Шестигранник', ru: 'Шестигранник', en: 'Hexagon bar',
      std: 'ГОСТ 2879-2006, EN 10061',
      icon: '<svg viewBox="0 0 36 36" stroke-width="2.2" stroke-linejoin="round"><polygon points="18,5 29,11.5 29,24.5 18,31 7,24.5 7,11.5" fill="rgba(34,211,238,0.18)"/></svg>',
      defaults: { s: '' }
    },
    {
      id: 'rebar', uk: 'Арматура', ru: 'Арматура', en: 'Rebar',
      std: 'ДСТУ 3760:2019, ГОСТ 34028-2016, DIN 488',
      icon: '<svg viewBox="0 0 36 36" stroke-width="2.2" stroke-linecap="round"><line x1="8" y1="28" x2="28" y2="8"/><line x1="12" y1="18" x2="18" y2="24"/><line x1="17" y1="13" x2="23" y2="19"/><line x1="7" y1="23" x2="13" y2="29"/></svg>',
      defaults: { d: 12 }
    }
  ];

  const badge = (x, y, n) => `<g><rect x="${x - 10}" y="${y - 10}" width="20" height="20" rx="5" fill="#080d18" stroke="#22d3ee" stroke-width="1.5"/><text x="${x}" y="${y + 4}" text-anchor="middle" fill="#67e8f9" font-family="JetBrains Mono,monospace" font-size="11" font-weight="700">${n}</text></g>`;
  function getDiagramSvg(pid, st) {
    if (pid === 'angle') {
      return `<svg viewBox="0 0 180 160"><path d="M44 26h18v88h76v18H44z" fill="rgba(34,211,238,0.16)" stroke="#22d3ee" stroke-width="2.4" stroke-linejoin="round"/><line x1="30" y1="26" x2="30" y2="132" stroke="#64748b" stroke-dasharray="3 3"/>${badge(24, 79, 1)}<line x1="44" y1="146" x2="138" y2="146" stroke="#64748b" stroke-dasharray="3 3"/>${badge(91, 146, 2)}${badge(80, 96, 3)}</svg>`;
    }
    if (pid === 'sheet') {
      if (st.sub === 'pvl') {
        return `<svg viewBox="0 0 180 160"><rect x="26" y="42" width="128" height="72" rx="4" fill="rgba(34,211,238,0.1)" stroke="#22d3ee" stroke-width="2.2"/><path d="M46 60l14 10-14 10-14-10zm36 0l14 10-14 10-14-10zm36 0l14 10-14 10-14-10zm-54 22l14 10-14 10-14-10zm36 0l14 10-14 10-14-10z" fill="rgba(8,13,24,0.8)" stroke="#38bdf8" stroke-width="1.3"/>${badge(90, 26, 2)}${badge(158, 78, 3)}</svg>`;
      }
      return `<svg viewBox="0 0 180 160"><polygon points="24,62 126,38 156,96 54,120" fill="rgba(34,211,238,0.16)" stroke="#22d3ee" stroke-width="2.2" stroke-linejoin="round"/><polygon points="24,62 54,120 54,132 24,74" fill="rgba(59,130,246,0.22)" stroke="#22d3ee" stroke-width="2"/>${st.sub === 'check' ? '<path d="M62 68l8 8m20-12l8 8m20-12l8 8M74 92l8 8m20-12l8 8" stroke="#67e8f9" stroke-width="2" stroke-linecap="round"/>' : ''}${badge(75, 42, 2)}${badge(30, 114, 3)}</svg>`;
    }
    if (pid === 'pipe') {
      return `<svg viewBox="0 0 180 160"><circle cx="90" cy="80" r="54" fill="rgba(34,211,238,0.16)" stroke="#22d3ee" stroke-width="2.5"/><circle cx="90" cy="80" r="37" fill="#080d18" stroke="#22d3ee" stroke-width="2.2"/><line x1="36" y1="18" x2="144" y2="18" stroke="#64748b" stroke-dasharray="3 3"/>${badge(90, 18, 2)}<line x1="127" y1="80" x2="144" y2="80" stroke="#f59e0b" stroke-width="2.5"/>${badge(152, 80, 3)}</svg>`;
    }
    if (pid === 'round') {
      return `<svg viewBox="0 0 180 160"><circle cx="90" cy="84" r="48" fill="rgba(34,211,238,0.2)" stroke="#22d3ee" stroke-width="2.6"/><line x1="42" y1="84" x2="138" y2="84" stroke="#64748b" stroke-dasharray="4 3"/>${badge(90, 84, 1)}</svg>`;
    }
    if (pid === 'rect_tube') {
      return `<svg viewBox="0 0 180 160"><rect x="30" y="46" width="120" height="72" rx="7" fill="rgba(34,211,238,0.16)" stroke="#22d3ee" stroke-width="2.5"/><rect x="44" y="60" width="92" height="44" rx="4" fill="#080d18" stroke="#22d3ee" stroke-width="2"/>${badge(90, 30, 1)}${badge(16, 82, 2)}${badge(150, 118, 3)}</svg>`;
    }
    if (pid === 'square') {
      return `<svg viewBox="0 0 180 160"><rect x="44" y="34" width="92" height="92" rx="4" fill="rgba(34,211,238,0.2)" stroke="#22d3ee" stroke-width="2.6"/><line x1="44" y1="142" x2="136" y2="142" stroke="#64748b" stroke-dasharray="3 3"/>${badge(90, 142, 1)}</svg>`;
    }
    if (pid === 'channel') {
      return `<svg viewBox="0 0 180 160"><path d="M52 24h76v20H72v72h56v20H52z" fill="rgba(34,211,238,0.18)" stroke="#22d3ee" stroke-width="2.4" stroke-linejoin="round"/>${badge(32, 80, 2)}</svg>`;
    }
    if (pid === 'beam') {
      return `<svg viewBox="0 0 180 160"><path d="M40 24h100v18H99v76h41v18H40v-18h41V42H40z" fill="rgba(34,211,238,0.18)" stroke="#22d3ee" stroke-width="2.4" stroke-linejoin="round"/>${badge(90, 80, 2)}</svg>`;
    }
    if (pid === 'hex') {
      return `<svg viewBox="0 0 180 160"><polygon points="90,26 140,55 140,111 90,140 40,111 40,55" fill="rgba(34,211,238,0.2)" stroke="#22d3ee" stroke-width="2.5" stroke-linejoin="round"/><line x1="40" y1="83" x2="140" y2="83" stroke="#64748b" stroke-dasharray="4 3"/>${badge(90, 83, 1)}</svg>`;
    }
    return `<svg viewBox="0 0 180 160"><circle cx="90" cy="82" r="46" fill="rgba(34,211,238,0.2)" stroke="#22d3ee" stroke-width="2.5"/><path d="M52 60l76 44M46 82l88 0M52 104l76-44" stroke="#67e8f9" stroke-width="3" opacity="0.55"/>${badge(90, 140, 1)}</svg>`;
  }

  let activeProfileId = 'angle';
  const urlParams = new URLSearchParams(window.location.search || '');
  const isEmbedMode = urlParams.get('embed') === '1';
  const customCur = urlParams.get('currency');
  if (isEmbedMode && customCur && ['₴', '$', '€', 'zł'].includes(customCur)) {
    T.currency = customCur;
  }
  const numDecRaw = isEmbedMode ? parseInt(urlParams.get('dec') || '', 10) : NaN;
  const numDec = [1, 2, 3].includes(numDecRaw) ? numDecRaw : 2;
  const decSep = isEmbedMode && urlParams.get('sep') === ',' ? ',' : '.';
  const parseAllowed = (param, allItems) => {
    if (!isEmbedMode) return allItems;
    const raw = (urlParams.get(param) || '').split(',').map((s) => s.trim()).filter(Boolean);
    if (!raw.length) return allItems;
    const filtered = allItems.filter((item) => raw.includes(item.id));
    return filtered.length ? filtered : allItems;
  };
  const VISIBLE_PROFILES = parseAllowed('profiles', PROFILES);
  const VISIBLE_MATERIALS = parseAllowed('materials', MATERIALS);
  const initProfParam = urlParams.get('profile');
  if (isEmbedMode && initProfParam && VISIBLE_PROFILES.some((p) => p.id === initProfParam)) {
    activeProfileId = initProfParam;
  } else {
    activeProfileId = VISIBLE_PROFILES[0].id;
  }
  const fmtNum = (val, d = numDec) => {
    const s = Number(val).toFixed(d);
    return decSep === ',' ? s.replace('.', ',') : s;
  };
  const profileState = {};
  PROFILES.forEach((p) => { profileState[p.id] = { ...p.defaults }; });
  let lastCalcMode = 'len';
  let historyItems = [];
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    if (Array.isArray(raw)) historyItems = raw.slice(0, 100);
  } catch {}

  const el = (id) => document.getElementById(id);
  const setText = (id, v) => { const n = el(id); if (n) n.textContent = v; };
  let toastTimer = null;
  function showToast(msg) {
    const t = el('mcToast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('is-show'), 2200);
  }

  function applyI18n() {
    document.documentElement.lang = LANG === 'uk' ? 'uk' : LANG;
    setText('i18nBadge', T.badge);
    setText('i18nBtnEmbed', T.btnEmbed);
    setText('i18nEmbedTitle', T.embedTitle);
    setText('i18nEmbedDesc', T.embedDesc);
    setText('i18nEmbedLangLbl', T.embedLangLbl);
    setText('i18nCfgThemeLbl', T.cfgTheme);
    setText('i18nCfgDark', T.cfgDark);
    setText('i18nCfgLight', T.cfgLight);
    setText('i18nCfgAccentLbl', T.cfgAccent);
    setText('i18nCfgBgLbl', T.cfgBg);
    setText('cfgBgReset', T.cfgAuto);
    setText('i18nCfgProfLbl', T.cfgProf);
    setText('i18nCfgMatLbl', T.cfgMat);
    setText('i18nCfgCurLbl', T.cfgCur);
    setText('i18nCfgVisLbl', T.cfgVis);
    setText('i18nCfgChkPrice', T.cfgChkPrice);
    setText('i18nCfgChkQty', T.cfgChkQty);
    setText('i18nCfgChkSurf', T.cfgChkSurf);
    setText('i18nCfgChkInfo', T.cfgChkInfo);
    setText('i18nCfgChkSvg', T.cfgChkSvg);
    setText('i18nCfgChkSpec', T.cfgChkSpec);
    setText('i18nCfgChkReset', T.cfgChkReset);
    setText('i18nCfgChkDensity', T.cfgChkDensity);
    setText('i18nTabStyle', T.cfgTabStyle);
    setText('i18nTabDefaults', T.cfgTabDefaults);
    setText('i18nTabBlocks', T.cfgTabBlocks);
    setText('i18nCfgPresetsLbl', T.cfgPresets);
    setText('i18nCfgTrans', T.cfgTrans);
    setText('i18nCfgPanelLbl', T.cfgPanel);
    setText('cfgPanelReset', T.cfgAuto);
    setText('i18nCfgTextLbl', T.cfgText);
    setText('i18nCfgBorderLbl', T.cfgBorder);
    setText('i18nCfgFontLbl', T.cfgFont);
    setText('i18nCfgCompactLbl', T.cfgCompact);
    setText('i18nOptNorm', T.cfgOptNorm);
    setText('i18nOptComp', T.cfgOptComp);
    setText('i18nCfgShadowLbl', T.cfgShadow);
    setText('i18nOptShNone', T.cfgOptShNone);
    setText('i18nOptShSoft', T.cfgOptShSoft);
    setText('i18nOptShStrong', T.cfgOptShStrong);
    setText('i18nCfgFBorderLbl', T.cfgFBorder);
    setText('i18nCfgLayoutLbl', T.cfgLayout);
    setText('i18nLayLeft', T.cfgLayLeft);
    setText('i18nLayTop', T.cfgLayTop);
    setText('i18nLayDrop', T.cfgLayDrop);
    setText('i18nCfgDefPriceLbl', T.cfgDefPrice);
    setText('i18nCfgPUnitLbl', T.cfgPUnit);
    setText('i18nOptKg', T.cfgOptKg);
    setText('i18nOptTon', T.cfgOptTon);
    setText('i18nCfgLockPrice', T.cfgLockPrice);
    setText('i18nCfgDefLenLbl', T.cfgDefLen);
    setText('i18nCfgDefQtyLbl', T.cfgDefQty);
    setText('i18nCfgDecLbl', T.cfgDec);
    setText('i18nCfgSepLbl', T.cfgSep);
    setText('i18nOptDot', T.cfgOptDot);
    setText('i18nOptComma', T.cfgOptComma);
    setText('i18nCfgWidthLbl', T.cfgWidth);
    setText('i18nCfgAlignLbl', T.cfgAlign);
    setText('i18nOptLeft', T.cfgOptLeft);
    setText('i18nOptCenter', T.cfgOptCenter);
    setText('i18nOptRight', T.cfgOptRight);
    setText('i18nCfgBrandLbl', T.cfgBrand);
    setText('i18nCfgLogoLbl', T.cfgLogo);
    if (el('cfgBrand')) el('cfgBrand').placeholder = T.cfgBrandPh;
    setText('i18nCfgAutoH', T.cfgAutoH);
    setText('i18nCfgAllowProfLbl', T.cfgAllowProf);
    setText('i18nCfgAllowMatLbl', T.cfgAllowMat);
    setText('cfgAllProf', T.cfgAll);
    setText('cfgAllMat', T.cfgAll);
    setText('i18nCfgPreviewLbl', T.cfgPreview);
    setText('i18nCfgReset', T.cfgReset);
    const pBtns = document.querySelectorAll('.cfg-preset-btn');
    const pMap = { metal: T.cfgPresetMetal, graphite: T.cfgPresetGraphite, industrial: T.cfgPresetInd, eco: T.cfgPresetEco };
    pBtns.forEach((b) => { const k = b.getAttribute('data-preset'); if (k && pMap[k]) b.textContent = pMap[k]; });
    el('profileSelectMobile')?.setAttribute('aria-label', T.typeTitle);
    setText('i18nBtnCopyEmbed', T.btnCopyEmbed);
    setText('i18nBtnCloseEmbed', T.btnCloseEmbed);
    setText('i18nCodeShort', T.codeShort);
    setText('i18nCodeFull', T.codeFull);
    setText('i18nPillProfiles', T.pillProfiles);
    setText('i18nPillMetals', T.pillMetals);
    setText('i18nPillStds', T.pillStds);
    el('priceUnitSelect')?.setAttribute('aria-label', T.priceUnitAria);
    el('profileGrid')?.setAttribute('aria-label', T.typeTitle);
    setText('i18nTitle', T.title);
    setText('i18nSubtitle', T.subtitle);
    setText('i18nMaterialLbl', T.materialLbl);
    setText('i18nPriceLbl', T.priceLbl);
    setText('i18nTypeTitle', T.typeTitle);
    setText('i18nBtnReset', T.btnReset);
    setText('i18nLenLbl', T.lenLbl);
    setText('i18nWeightLbl', T.weightLbl);
    setText('i18nQtyLbl', T.qtyLbl);
    setText('i18nBtnCalc', T.btnCalc);
    setText('i18nCalcHint', T.calcHint);
    setText('i18nResTotalW', T.resTotalW);
    setText('i18nResUnitW', T.resUnitW);
    setText('i18nResTotalL', T.resTotalL);
    setText('i18nResCost', T.resCost);
    setText('i18nResCostHint', T.resCostHint);
    setText('i18nStdLabel', T.stdLabel);
    setText('i18nGradesLabel', T.gradesLabel);
    setText('i18nFormulaLabel', T.formulaLabel);
    setText('i18nHistoryTitle', T.historyTitle);
    setText('printBrandSub', T.printSub);
    setText('i18nHistoryHint', T.historyHint);
    setText('i18nBtnCsv', T.btnCsv);
    setText('i18nBtnPdf', T.btnPdf);
    setText('i18nBtnClear', T.btnClear);
    setText('thMat', T.thMat); setText('thProf', T.thProf); setText('thParams', T.thParams);
    setText('thQty', T.thQty); setText('thLen', T.thLen); setText('thWeight', T.thWeight); setText('thCost', T.thCost);
    setText('i18nTotalRow', T.totalRow);
    setText('historyEmpty', T.historyEmpty);
    setText('i18nSeoH2', T.seoH2);
    setText('i18nSeoLead', T.seoLead);
    setText('i18nSeoC1T', T.c1T); setText('i18nSeoC1P', T.c1P);
    setText('i18nSeoC2T', T.c2T); setText('i18nSeoC2P', T.c2P);
    setText('i18nSeoC3T', T.c3T); setText('i18nSeoC3P', T.c3P);
    setText('i18nDisclaimer', T.disclaimer);
    const pu = el('priceUnitSelect');
    if (pu) {
      pu.options[0].textContent = `${T.currency}/${T.unitKg}`;
      pu.options[1].textContent = `${T.currency}/${T.unitT}`;
    }
  }

  function getMaterial() {
    const id = el('materialSelect')?.value || 'carbon_steel';
    return MATERIALS.find((m) => m.id === id) || MATERIALS[0];
  }
  function getProfile() {
    return PROFILES.find((p) => p.id === activeProfileId) || PROFILES[0];
  }

  function formatMaterialOption(m) {
    const unit = LANG === 'en' ? 'kg/m³' : 'кг/м³';
    return `${m[LANG] || m.uk} — ${formatSpacedNum(m.density)} ${unit}`;
  }

  function populateMaterials() {
    const sel = el('materialSelect');
    if (!sel) return;
    sel.innerHTML = VISIBLE_MATERIALS.map((m) => `<option value="${m.id}">${formatMaterialOption(m)}</option>`).join('');
    updateDensityPill();
  }
  function formatSpacedNum(num, decimals) {
    const fixed = decimals != null ? Number(num).toFixed(decimals) : String(num);
    const [intPart, decPart] = fixed.split('.');
    const spaced = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
    return decPart != null ? `${spaced}.${decPart}` : spaced;
  }
  function updateDensityPill() {
    const m = getMaterial();
    const unit = LANG === 'en' ? 'kg/m³' : 'кг/м³';
    setText('densityPill', `${formatSpacedNum(m.density)} ${unit}`);
  }

  function renderProfileGrid() {
    const grid = el('profileGrid');
    if (!grid) return;
    grid.innerHTML = VISIBLE_PROFILES.map((p) => `
      <button type="button" role="tab" aria-selected="${p.id === activeProfileId}" class="profile-btn${p.id === activeProfileId ? ' is-active' : ''}" data-pid="${p.id}">
        ${p.icon}
        <span>${p[LANG] || p.uk}</span>
      </button>
    `).join('');
    grid.querySelectorAll('[data-pid]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeProfileId = btn.getAttribute('data-pid') || VISIBLE_PROFILES[0].id;
        renderProfileGrid();
        renderWorkPanel();
        computeAndDisplay(false);
      });
    });
    const dd = el('profileSelectMobile');
    if (dd) {
      if (!dd.options.length) {
        dd.innerHTML = VISIBLE_PROFILES.map((p) => `<option value="${p.id}">${p[LANG] || p.uk}</option>`).join('');
        dd.addEventListener('change', (e) => {
          activeProfileId = e.target.value || VISIBLE_PROFILES[0].id;
          renderProfileGrid();
          renderWorkPanel();
          computeAndDisplay(false);
        });
      }
      dd.value = activeProfileId;
    }
  }

  function fieldHtmlNum(key, num, label, val, unit = T.unitMm, step = 'any') {
    const cleanVal = (val === '' || val === null || val === undefined || Number.isNaN(val)) ? '' : val;
    return `
      <div class="dim-field">
        <label class="dim-label-row" for="dim_${key}">${num ? `<span class="dim-num">${num}</span>` : ''}<span>${label}</span></label>
        <div class="dim-input-wrap">
          <input type="number" class="mc-input mono" id="dim_${key}" data-dim="${key}" min="0" step="${step}" value="${cleanVal}" placeholder="0">
          <span class="dim-unit">${unit}</span>
        </div>
      </div>`;
  }
  function fieldHtmlSelect(key, num, label, options, selected) {
    const optsHtml = options.map((o) => {
      const v = typeof o === 'object' ? o.value : o;
      const t = typeof o === 'object' ? o.label : o;
      return `<option value="${v}"${String(v) === String(selected) ? ' selected' : ''}>${t}</option>`;
    }).join('');
    return `
      <div class="dim-field">
        <label class="dim-label-row" for="dim_${key}">${num ? `<span class="dim-num">${num}</span>` : ''}<span>${label}</span></label>
        <select class="mc-select" id="dim_${key}" data-dim="${key}">${optsHtml}</select>
      </div>`;
  }

  function renderWorkPanel() {
    const p = getProfile();
    const st = profileState[p.id];
    const L = T.labels;
    let title = p[LANG] || p.uk;
    if (p.id === 'sheet' && st.sub === 'check') title = `${p[LANG] || p.uk} — ${L.sheetCheck}`;
    if (p.id === 'sheet' && st.sub === 'pvl') title = `${p[LANG] || p.uk} — ${L.sheetPvl}`;
    setText('activeProfileTitle', title);
    setText('activeProfileStandards', p.std);
    const svgEl = el('svgStage');
    if (svgEl) svgEl.innerHTML = getDiagramSvg(p.id, st);

    const form = el('dimsForm');
    if (!form) return;
    let html = '';
    if (p.id === 'angle') {
      html = fieldHtmlNum('a', 1, L.sideA, st.a) + fieldHtmlNum('b', 2, L.sideB, st.b) + fieldHtmlNum('t', 3, L.thickness, st.t);
    } else if (p.id === 'sheet') {
      html = fieldHtmlSelect('sub', 1, L.subType, [
        { value: 'plain', label: L.sheetPlain },
        { value: 'check', label: L.sheetCheck },
        { value: 'pvl', label: L.sheetPvl }
      ], st.sub) + fieldHtmlNum('w', 2, L.width, st.w);
      if (st.sub === 'plain') html += fieldHtmlNum('t', 3, L.thickness, st.t);
      else if (st.sub === 'check') html += fieldHtmlSelect('checkT', 3, `${L.thickness} (${T.unitMm})`, CHECKERED_THICKNESS, st.checkT);
      else html += fieldHtmlSelect('pvl', 3, L.pvlMark, Object.keys(PVL_KG_M2), st.pvl);
    } else if (p.id === 'pipe') {
      html = fieldHtmlSelect('sub', 1, L.subType, [
        { value: 'round', label: L.pipeRound },
        { value: 'vgp', label: L.pipeVgp }
      ], st.sub);
      if (st.sub === 'round') {
        html += fieldHtmlNum('d', 2, L.diameter, st.d) + fieldHtmlNum('s', 3, L.wall, st.s);
      } else {
        const dnInfo = VGP_TABLE[st.dn] || VGP_TABLE[20];
        const walls = Object.keys(dnInfo.walls);
        if (!walls.includes(String(st.dnWall))) st.dnWall = walls[0];
        html += fieldHtmlSelect('dn', 2, `${L.dn} (${T.unitMm})`, Object.keys(VGP_TABLE), st.dn)
          + fieldHtmlSelect('dnWall', 3, `${L.wall} (${T.unitMm})`, walls, st.dnWall);
      }
    } else if (p.id === 'round') {
      html = fieldHtmlNum('d', 1, L.diameter, st.d);
    } else if (p.id === 'rect_tube') {
      html = fieldHtmlNum('a', 1, L.sideA, st.a) + fieldHtmlNum('b', 2, L.sideB, st.b) + fieldHtmlNum('s', 3, L.wall, st.s);
    } else if (p.id === 'square') {
      html = fieldHtmlNum('a', 1, L.side, st.a);
    } else if (p.id === 'channel') {
      const tbl = CHANNEL_TABLES[st.std] || CHANNEL_TABLES.GOST;
      const sizes = Object.keys(tbl);
      if (!sizes.includes(st.size)) st.size = sizes[0];
      html = fieldHtmlSelect('std', 1, L.standard, Object.keys(CHANNEL_TABLES), st.std)
        + fieldHtmlSelect('size', 2, L.size, sizes, st.size);
    } else if (p.id === 'beam') {
      const tbl = BEAM_TABLES[st.std] || BEAM_TABLES.GOST;
      const sizes = Object.keys(tbl);
      if (!sizes.includes(st.size)) st.size = sizes[0];
      html = fieldHtmlSelect('std', 1, L.standard, Object.keys(BEAM_TABLES), st.std)
        + fieldHtmlSelect('size', 2, L.size, sizes, st.size);
    } else if (p.id === 'hex') {
      html = fieldHtmlNum('s', 1, L.hexKey, st.s);
    } else if (p.id === 'rebar') {
      html = fieldHtmlSelect('d', 1, `${L.rebarD} (${T.unitMm})`, Object.keys(REBAR_KG_M), st.d);
    }
    form.innerHTML = html;

    form.querySelectorAll('[data-dim]').forEach((node) => {
      const key = node.getAttribute('data-dim');
      const isSelect = node.tagName === 'SELECT';
      node.addEventListener(isSelect ? 'change' : 'input', () => {
        st[key] = isSelect ? node.value : (node.value === '' ? '' : parseFloat(node.value));
        if (isSelect && (key === 'sub' || key === 'dn' || key === 'std')) {
          renderWorkPanel();
        }
        computeAndDisplay(false);
      });
      if (!isSelect) {
        node.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); computeAndDisplay(true); } });
      }
    });

    const m = getMaterial();
    setText('infoStandards', p.std);
    setText('infoGrades', m.grades);
  }

  function calcMetrics() {
    const p = getProfile();
    const st = profileState[p.id];
    const m = getMaterial();
    const rho = m.density;
    const ratio = rho / 7850;
    let kgPerM = 0;
    let surfPerM = 0;
    let params = '';
    let formula = T.formulaGeom;
    let err = '';

    if (p.id === 'angle') {
      const a = +st.a, b = +st.b, t = +st.t;
      if (!(a > 0 && b > 0 && t > 0)) return { err: T.toastInvalid };
      if (t >= Math.min(a, b)) return { err: T.toastWallErr };
      kgPerM = (a + b - t) * t * rho / 1e6;
      surfPerM = 2 * (a + b) / 1000;
      params = `${a} × ${b} × ${t} ${T.unitMm}`;
      formula = `(A + B − t) × t × ρ`;
    } else if (p.id === 'sheet') {
      const w = +st.w;
      if (!(w > 0)) return { err: T.toastInvalid };
      if (st.sub === 'plain') {
        const t = +st.t;
        if (!(t > 0)) return { err: T.toastInvalid };
        kgPerM = w * t * rho / 1e6;
        params = `${w} × ${t} ${T.unitMm}`;
        formula = `W × t × ρ`;
      } else if (st.sub === 'check') {
        const t = +st.checkT;
        kgPerM = (w * t * rho / 1e6) * 1.08;
        params = `${T.labels.sheetCheck} ${w} × ${t} ${T.unitMm}`;
        formula = `W × t × ρ × 1.08`;
      } else {
        const baseM2 = PVL_KG_M2[st.pvl] || 12.8;
        kgPerM = baseM2 * (w / 1000) * ratio;
        params = `ПВЛ ${st.pvl} × ${w} ${T.unitMm}`;
        formula = T.formulaTable;
      }
      surfPerM = 2 * w / 1000;
    } else if (p.id === 'pipe') {
      if (st.sub === 'round') {
        const d = +st.d, s = +st.s;
        if (!(d > 0 && s > 0)) return { err: T.toastInvalid };
        if (s * 2 >= d) return { err: T.toastWallErr };
        kgPerM = Math.PI * (d - s) * s * rho / 1e6;
        surfPerM = Math.PI * d / 1000;
        params = `Ø${d} × ${s} ${T.unitMm}`;
        formula = `π × (D − s) × s × ρ`;
      } else {
        const dnInfo = VGP_TABLE[st.dn] || VGP_TABLE[20];
        const base = dnInfo.walls[String(st.dnWall)] || 1.82;
        kgPerM = base * ratio;
        surfPerM = Math.PI * dnInfo.od / 1000;
        params = `ДУ ${st.dn} × ${st.dnWall} ${T.unitMm}`;
        formula = T.formulaTable;
      }
    } else if (p.id === 'round') {
      const d = +st.d;
      if (!(d > 0)) return { err: T.toastInvalid };
      kgPerM = (Math.PI * d * d / 4) * rho / 1e6;
      surfPerM = Math.PI * d / 1000;
      params = `Ø${d} ${T.unitMm}`;
      formula = `(π × D² / 4) × ρ`;
    } else if (p.id === 'rect_tube') {
      const a = +st.a, b = +st.b, s = +st.s;
      if (!(a > 0 && b > 0 && s > 0)) return { err: T.toastInvalid };
      if (s * 2 >= Math.min(a, b)) return { err: T.toastWallErr };
      kgPerM = 2 * (a + b - 2 * s) * s * rho / 1e6;
      surfPerM = 2 * (a + b) / 1000;
      params = `${a} × ${b} × ${s} ${T.unitMm}`;
      formula = `2 × (A + B − 2s) × s × ρ`;
    } else if (p.id === 'square') {
      const a = +st.a;
      if (!(a > 0)) return { err: T.toastInvalid };
      kgPerM = a * a * rho / 1e6;
      surfPerM = 4 * a / 1000;
      params = `${a} × ${a} ${T.unitMm}`;
      formula = `A² × ρ`;
    } else if (p.id === 'channel') {
      const base = (CHANNEL_TABLES[st.std] || CHANNEL_TABLES.GOST)[st.size] || 8.59;
      kgPerM = base * ratio;
      params = `${st.std} × ${st.size}`;
      formula = T.formulaTable;
    } else if (p.id === 'beam') {
      const base = (BEAM_TABLES[st.std] || BEAM_TABLES.GOST)[st.size] || 21.0;
      kgPerM = base * ratio;
      params = `${st.std} × ${st.size}`;
      formula = T.formulaTable;
    } else if (p.id === 'hex') {
      const s = +st.s;
      if (!(s > 0)) return { err: T.toastInvalid };
      kgPerM = (Math.sqrt(3) / 2) * s * s * rho / 1e6;
      surfPerM = 6 * (s / Math.sqrt(3)) / 1000;
      params = `S ${s} ${T.unitMm}`;
      formula = `(√3 / 2) × S² × ρ`;
    } else if (p.id === 'rebar') {
      const base = REBAR_KG_M[st.d] || 0.888;
      kgPerM = base * ratio;
      surfPerM = Math.PI * (+st.d) / 1000;
      params = `Ø${st.d} ${T.unitMm}`;
      formula = T.formulaTable;
    }

    return { kgPerM, surfPerM, params, formula, err };
  }

  function formatCost(val) {
    if (!Number.isFinite(val) || val <= 0) return '—';
    const base = formatSpacedNum(val, 2);
    return `${decSep === ',' ? base.replace('.', ',') : base} ${T.currency}`;
  }

  function clearResultCards() {
    setText('resTotalWeight', `${fmtNum(0)} ${T.unitKg}`);
    setText('resTotalTons', `${fmtNum(0, 3)} ${T.unitT}`);
    setText('resPerMeter', `${fmtNum(0)} ${T.unitKgM}`);
    setText('resPerPiece', `${T.resPerPiece}: ${fmtNum(0)} ${T.unitKg}`);
    setText('resTotalLength', `${fmtNum(0)} ${T.unitM}`);
    setText('resSurfaceArea', `${T.resSurface}: — ${T.unitM2}`);
    setText('resTotalCost', '—');
    setText('resCostHint', T.resCostHint);
  }

  function computeAndDisplay(addToHistory) {
    const metrics = calcMetrics();
    if (metrics.err) {
      clearResultCards();
      setText('infoFormula', '—');
      if (addToHistory) showToast(metrics.err);
      return;
    }
    const { kgPerM, surfPerM, params, formula } = metrics;
    setText('infoFormula', formula);

    const lenEl = el('lengthInput');
    const wEl = el('weightInput');
    const qty = Math.max(1, Math.floor(parseFloat(el('qtyInput')?.value) || 1));
    let pieceLen = 0;
    let pieceW = 0;

    if (lastCalcMode === 'weight') {
      const wVal = parseFloat(wEl?.value);
      if (!(wVal > 0)) {
        clearResultCards();
        setText('resPerMeter', `${kgPerM.toFixed(2)} ${T.unitKgM}`);
        if (lenEl && (!wEl || wEl.value === '')) lenEl.value = '';
        if (addToHistory) showToast(T.toastInvalid);
        return;
      }
      pieceW = wVal;
      pieceLen = kgPerM > 0 ? wVal / kgPerM : 0;
      if (lenEl) lenEl.value = pieceLen.toFixed(2);
    } else {
      const lVal = parseFloat(lenEl?.value);
      if (!(lVal > 0)) {
        clearResultCards();
        setText('resPerMeter', `${kgPerM.toFixed(2)} ${T.unitKgM}`);
        if (wEl && (!lenEl || lenEl.value === '')) wEl.value = '';
        if (addToHistory) showToast(T.toastInvalid);
        return;
      }
      pieceLen = lVal;
      pieceW = lVal * kgPerM;
      if (wEl) wEl.value = pieceW.toFixed(2);
    }

    const totalLen = pieceLen * qty;
    const totalW = pieceW * qty;
    const totalTons = totalW / 1000;
    const totalSurf = surfPerM * totalLen;

    const priceRaw = parseFloat(el('priceInput')?.value);
    const priceUnit = el('priceUnitSelect')?.value || 'kg';
    const pricePerKg = priceRaw > 0 ? (priceUnit === 'ton' ? priceRaw / 1000 : priceRaw) : 0;
    const totalCost = pricePerKg > 0 ? totalW * pricePerKg : 0;

    setText('resTotalWeight', `${fmtNum(totalW)} ${T.unitKg}`);
    setText('resTotalTons', `${fmtNum(totalTons, 3)} ${T.unitT}`);
    setText('resPerMeter', `${fmtNum(kgPerM)} ${T.unitKgM}`);
    setText('resPerPiece', `${T.resPerPiece}: ${fmtNum(pieceW)} ${T.unitKg}`);
    setText('resTotalLength', `${fmtNum(totalLen)} ${T.unitM}`);
    setText('resSurfaceArea', `${T.resSurface}: ${surfPerM > 0 ? fmtNum(totalSurf) + ' ' + T.unitM2 : '—'}`);
    setText('resTotalCost', totalCost > 0 ? formatCost(totalCost) : '—');
    setText('resCostHint', totalCost > 0 ? `${fmtNum(pricePerKg, 2)} ${T.currency}/${T.unitKg}` : T.resCostHint);

    if (addToHistory) {
      const mat = getMaterial();
      const prof = getProfile();
      historyItems.unshift({
        id: `${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        mat: mat[LANG] || mat.uk,
        prof: prof[LANG] || prof.uk,
        params,
        qty,
        len: Number(totalLen.toFixed(2)),
        weight: Number(totalW.toFixed(2)),
        cost: totalCost > 0 ? Number(totalCost.toFixed(2)) : 0
      });
      if (historyItems.length > 100) historyItems = historyItems.slice(0, 100);
      saveHistory();
      renderHistory();
      showToast(T.toastAdded);
    }
  }

  function saveHistory() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(historyItems)); } catch {}
  }

  function esc(s) {
    return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function renderHistory() {
    const card = el('historyCard');
    const body = el('historyBody');
    const foot = el('historyFoot');
    const empty = el('historyEmpty');
    if (card) card.hidden = !historyItems.length;
    if (!body) return;
    if (!historyItems.length) {
      body.innerHTML = '';
      if (foot) foot.hidden = true;
      if (empty) empty.hidden = true;
      return;
    }
    if (empty) empty.hidden = true;
    if (foot) foot.hidden = false;
    let sumQ = 0, sumL = 0, sumW = 0, sumC = 0;
    body.innerHTML = historyItems.map((it) => {
      sumQ += Number(it.qty) || 1;
      sumL += Number(it.len) || 0;
      sumW += Number(it.weight) || 0;
      sumC += Number(it.cost) || 0;
      return `
        <tr>
          <td>${esc(it.mat)}</td>
          <td><strong>${esc(it.prof)}</strong></td>
          <td class="mono">${esc(it.params)}</td>
          <td class="mono">${Number(it.qty) || 1}</td>
          <td class="mono">${fmtNum(it.len)} ${T.unitM}</td>
          <td class="mono-strong">${fmtNum(it.weight)} ${T.unitKg}</td>
          <td class="mono">${it.cost > 0 ? formatCost(Number(it.cost)) : '—'}</td>
          <td><button type="button" class="row-del-btn" data-del="${esc(it.id)}" aria-label="Delete">×</button></td>
        </tr>`;
    }).join('');
    setText('totQty', String(sumQ));
    setText('totLen', `${fmtNum(sumL)} ${T.unitM}`);
    setText('totWeight', `${fmtNum(sumW)} ${T.unitKg} (${fmtNum(sumW / 1000, 3)} ${T.unitT})`);
    setText('totCost', sumC > 0 ? formatCost(sumC) : '—');
    body.querySelectorAll('[data-del]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-del');
        historyItems = historyItems.filter((x) => x.id !== id);
        saveHistory();
        renderHistory();
      });
    });
  }

  function init() {
    applyI18n();
    populateMaterials();
    if (isEmbedMode) {
      const matParam = urlParams.get('material');
      const ms = el('materialSelect');
      if (ms && matParam && VISIBLE_MATERIALS.some((m) => m.id === matParam)) {
        ms.value = matParam;
        updateDensityPill();
      }
      const ac = urlParams.get('accent') || '';
      if (/^[0-9a-f]{6}$/i.test(ac)) {
        const lum = (hex) => {
          const r = parseInt(hex.slice(0, 2), 16), g = parseInt(hex.slice(2, 4), 16), b = parseInt(hex.slice(4, 6), 16);
          return (0.299 * r + 0.587 * g + 0.114 * b) / 255;
        };
        document.documentElement.style.setProperty('--btn-text', lum(ac) > 0.62 ? '#041322' : '#ffffff');
      }
      const defLen = parseFloat(urlParams.get('deflen') || '');
      if (defLen > 0 && el('lengthInput')) el('lengthInput').value = String(defLen);
      const defQty = parseInt(urlParams.get('defqty') || '', 10);
      if (defQty >= 1 && el('qtyInput')) el('qtyInput').value = String(defQty);
      const defPrice = parseFloat(urlParams.get('defprice') || '');
      if (defPrice > 0 && el('priceInput')) el('priceInput').value = String(defPrice);
      const puParam = urlParams.get('punit');
      if ((puParam === 'kg' || puParam === 'ton') && el('priceUnitSelect')) el('priceUnitSelect').value = puParam;
      if (urlParams.get('lockprice') === '1') {
        if (el('priceInput')) { el('priceInput').readOnly = true; el('priceInput').style.opacity = '0.78'; }
        if (el('priceUnitSelect')) { el('priceUnitSelect').disabled = true; el('priceUnitSelect').style.opacity = '0.78'; }
      }
    }
    renderProfileGrid();
    renderWorkPanel();
    renderHistory();
    if (!isEmbedMode) {
      try {
        const savedUnit = localStorage.getItem(PRICE_UNIT_KEY);
        const pu = el('priceUnitSelect');
        if (pu && (savedUnit === 'kg' || savedUnit === 'ton')) pu.value = savedUnit;
      } catch {}
    }
    computeAndDisplay(false);

    el('materialSelect')?.addEventListener('change', () => {
      updateDensityPill();
      renderWorkPanel();
      computeAndDisplay(false);
    });
    el('priceInput')?.addEventListener('input', () => computeAndDisplay(false));
    el('priceUnitSelect')?.addEventListener('change', (e) => {
      try { localStorage.setItem(PRICE_UNIT_KEY, e.target.value === 'ton' ? 'ton' : 'kg'); } catch {}
      computeAndDisplay(false);
    });
    el('lengthInput')?.addEventListener('input', () => { lastCalcMode = 'len'; computeAndDisplay(false); });
    el('weightInput')?.addEventListener('input', () => { lastCalcMode = 'weight'; computeAndDisplay(false); });
    el('qtyInput')?.addEventListener('input', () => computeAndDisplay(false));

    ['lengthInput', 'weightInput', 'qtyInput', 'priceInput'].forEach((id) => {
      el(id)?.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') { e.preventDefault(); computeAndDisplay(true); }
      });
    });

    el('btnCalculate')?.addEventListener('click', () => computeAndDisplay(true));
    el('btnResetInputs')?.addEventListener('click', () => {
      const p = getProfile();
      profileState[p.id] = { ...p.defaults };
      if (el('lengthInput')) el('lengthInput').value = '';
      if (el('weightInput')) el('weightInput').value = '';
      if (el('qtyInput')) el('qtyInput').value = '';
      lastCalcMode = 'len';
      renderWorkPanel();
      computeAndDisplay(false);
    });
    el('btnClearHistory')?.addEventListener('click', () => {
      historyItems = [];
      saveHistory();
      renderHistory();
    });
    let activeEmbedBrand = '';
    el('btnPrintPdf')?.addEventListener('click', () => {
      const now = new Date();
      const loc = LANG === 'en' ? 'en-GB' : (LANG === 'ru' ? 'ru-RU' : 'uk-UA');
      setText('printBrandDate', `${now.toLocaleDateString(loc)} ${now.toLocaleTimeString(loc, { hour: '2-digit', minute: '2-digit' })}`);
      if (document.documentElement.classList.contains('is-embed')) {
        document.title = activeEmbedBrand || T.printSub;
      }
      window.print();
    });
    el('btnCopyCsv')?.addEventListener('click', () => {
      if (!historyItems.length) return;
      const head = [T.thMat, T.thProf, T.thParams, T.thQty, T.thLen, T.thWeight, T.thCost].join(';');
      const rows = historyItems.map((it) => [it.mat, it.prof, it.params, it.qty, it.len, it.weight, it.cost || ''].join(';'));
      const csv = [head, ...rows].join('\n');
      navigator.clipboard?.writeText(csv).then(() => showToast(T.toastCopied)).catch(() => showToast(T.toastCopied));
    });

    // Embed widget modal & snippet generator (with auto-height)
    const isEmbed = document.documentElement.classList.contains('is-embed');
    const sanitizeLogoUrl = (raw) => {
      const s = String(raw || '').trim();
      if (!s || s.length > 300) return '';
      try {
        const u = new URL(s);
        return (u.protocol === 'https:' || u.protocol === 'http:') ? u.href : '';
      } catch {
        return '';
      }
    };
    const embedParams = isEmbed ? new URLSearchParams(window.location.search) : null;
    const explicitBrandName = embedParams ? String(embedParams.get('brand') || '').trim().slice(0, 80) : '';
    const explicitLogoUrl = embedParams ? sanitizeLogoUrl(embedParams.get('logo')) : '';
    activeEmbedBrand = explicitBrandName;
    let activeEmbedLogo = explicitLogoUrl;
    const applyEmbedPrintBrand = (brandVal, logoVal) => {
      if (!isEmbed) return;
      const rootEl = document.documentElement;
      const imgEl = el('printBrandImg');
      const nameEl = el('printBrandName');
      const cleanBrand = String(brandVal || '').trim().slice(0, 80);
      const cleanLogo = sanitizeLogoUrl(logoVal);
      activeEmbedBrand = cleanBrand;
      activeEmbedLogo = cleanLogo;
      // Never leak Kray Digital logo/name in embedded PDF
      if (imgEl) {
        imgEl.onload = null;
        imgEl.onerror = null;
        imgEl.removeAttribute('src');
        imgEl.alt = cleanBrand;
        imgEl.hidden = true;
      }
      if (nameEl) {
        nameEl.textContent = '';
        nameEl.hidden = true;
      }
      rootEl.classList.remove('has-custom-print-brand', 'has-wordmark-logo');
      const hasBrand = Boolean(cleanBrand);
      if (hasBrand && nameEl) {
        nameEl.textContent = cleanBrand;
        nameEl.hidden = Boolean(cleanLogo);
      }
      if (cleanLogo && imgEl) {
        rootEl.classList.add('has-wordmark-logo');
        imgEl.onload = () => {
          const isIcon = imgEl.naturalHeight > 0 && imgEl.naturalWidth <= imgEl.naturalHeight * 1.35;
          if (isIcon && hasBrand && nameEl) {
            nameEl.hidden = false;
            rootEl.classList.remove('has-wordmark-logo');
          } else {
            if (nameEl) nameEl.hidden = true;
            rootEl.classList.add('has-wordmark-logo');
          }
        };
        imgEl.onerror = () => {
          imgEl.hidden = true;
          imgEl.removeAttribute('src');
          rootEl.classList.remove('has-wordmark-logo');
          if (hasBrand && nameEl) {
            nameEl.hidden = false;
          } else {
            rootEl.classList.remove('has-custom-print-brand');
          }
        };
        imgEl.src = cleanLogo;
        imgEl.hidden = false;
        rootEl.classList.add('has-custom-print-brand');
      } else if (hasBrand) {
        rootEl.classList.add('has-custom-print-brand');
      }
      document.title = cleanBrand || T.printSub;
    };
    if (isEmbed) {
      applyEmbedPrintBrand(explicitBrandName, explicitLogoUrl);
      if (window.parent && window.parent !== window && (!explicitBrandName || !explicitLogoUrl)) {
        window.addEventListener('message', (e) => {
          if (e.source !== window.parent || !e.data || e.data.type !== 'kray-metal-calc-brand') return;
          const nextBrand = explicitBrandName || String(e.data.brand || '').trim().slice(0, 80);
          const nextLogo = explicitLogoUrl || sanitizeLogoUrl(e.data.logo);
          if (nextBrand !== activeEmbedBrand || nextLogo !== activeEmbedLogo) {
            applyEmbedPrintBrand(nextBrand, nextLogo);
          }
        });
      }
    }
    let embedHeightRaf = 0;
    const postEmbedHeight = () => {
      if (!isEmbed || !window.parent || window.parent === window) return;
      if (embedHeightRaf) cancelAnimationFrame(embedHeightRaf);
      embedHeightRaf = requestAnimationFrame(() => {
        try {
          const mainEl = document.querySelector('.main-content');
          const measured = mainEl ? mainEl.getBoundingClientRect().height : document.body.getBoundingClientRect().height;
          const h = Math.max(280, Math.ceil(measured + 6));
          window.parent.postMessage({ type: 'kray-metal-calc-height', height: h }, '*');
        } catch {}
      });
    };
    if (isEmbed) {
      postEmbedHeight();
      window.addEventListener('load', postEmbedHeight);
      window.addEventListener('resize', postEmbedHeight);
      if (typeof ResizeObserver !== 'undefined') {
        const roTarget = document.querySelector('.main-content') || document.body;
        new ResizeObserver(postEmbedHeight).observe(roTarget);
      }
      if (embedParams && embedParams.get('via') !== 'mjs') {
        try {
          let refHost = '';
          let refPath = '/';
          if (document.referrer) {
            const ru = new URL(document.referrer);
            refHost = ru.hostname || '';
            refPath = ru.pathname || '/';
          }
          const pk = `kray_mc_iframe_ping_${refHost}_${refPath}`;
          if (!sessionStorage.getItem(pk)) {
            sessionStorage.setItem(pk, '1');
            const payload = JSON.stringify({
              tool: 'metal-calculator',
              host: refHost,
              path: refPath,
              embedMode: 'iframe',
              lang: LANG,
              theme: embedParams.get('theme') === 'light' ? 'light' : 'dark',
              accent: embedParams.get('accent') || '22d3ee',
            });
            if (navigator.sendBeacon) {
              navigator.sendBeacon('/api/embed-ping', new Blob([payload], { type: 'text/plain' }));
            } else {
              fetch('/api/embed-ping', { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: payload, keepalive: true }).catch(() => {});
            }
          }
        } catch {}
      }
    }

    const embedModal = el('embedModal');
    const embedCodeBox = el('embedCodeBox');
    const previewFrame = el('cfgPreviewFrame');
    const previewWrap = el('cfgPreviewWrap');
    const cfgProfile = el('cfgProfile');
    const cfgMaterial = el('cfgMaterial');
    const cfgProfilesFilter = el('cfgProfilesFilter');
    const cfgMaterialsFilter = el('cfgMaterialsFilter');
    const allProfIds = PROFILES.map((p) => p.id);
    const allMatIds = MATERIALS.map((m) => m.id);
    if (cfgProfile) cfgProfile.innerHTML = PROFILES.map((p) => `<option value="${p.id}">${p[LANG] || p.uk}</option>`).join('');
    if (cfgMaterial) cfgMaterial.innerHTML = MATERIALS.map((m) => `<option value="${m.id}">${m[LANG] || m.uk}</option>`).join('');
    if (cfgProfilesFilter) {
      cfgProfilesFilter.innerHTML = PROFILES.map((p) => `<label class="cfg-chk"><input type="checkbox" data-fprof="${p.id}" checked> <span>${p[LANG] || p.uk}</span></label>`).join('');
    }
    if (cfgMaterialsFilter) {
      cfgMaterialsFilter.innerHTML = MATERIALS.map((m) => `<label class="cfg-chk"><input type="checkbox" data-fmat="${m.id}" checked> <span>${(m[LANG] || m.uk).replace(/\s*\(\+3%\)/, '')}</span></label>`).join('');
    }

    const PRESETS = {
      kray: { theme: 'dark', accent: '22d3ee', bg: '', bgTrans: false, panel: '', text: '', border: '', radius: 16, font: 'auto' },
      metal: { theme: 'light', accent: 'f59e0b', bg: 'f8fafc', bgTrans: false, panel: 'ffffff', text: '0f172a', border: 'cbd5e1', radius: 8, font: 'roboto' },
      graphite: { theme: 'dark', accent: '3b82f6', bg: '111827', bgTrans: false, panel: '1f2937', text: 'f3f4f6', border: '374151', radius: 10, font: 'system' },
      industrial: { theme: 'dark', accent: 'f97316', bg: '18181b', bgTrans: false, panel: '27272a', text: 'fafafa', border: '3f3f46', radius: 4, font: 'montserrat' },
      eco: { theme: 'light', accent: '10b981', bg: 'f0fdf4', bgTrans: false, panel: 'ffffff', text: '064e3b', border: 'a7f3d0', radius: 12, font: 'opensans' }
    };

    const defaultCfg = () => ({
      lang: LANG,
      preset: 'kray',
      theme: 'dark',
      accent: '22d3ee',
      bg: '',
      bgTrans: false,
      panel: '',
      text: '',
      border: '',
      font: 'auto',
      radius: 16,
      compact: '0',
      shadow: 'none',
      frameBorder: '0',
      layout: 'left',
      profile: 'angle',
      material: 'carbon_steel',
      currency: 'auto',
      punit: 'kg',
      defprice: '',
      lockprice: false,
      deflen: '',
      defqty: '',
      dec: '2',
      sep: '.',
      width: '100%',
      align: 'left',
      codeMode: 'short',
      brand: '',
      logo: '',
      price: true,
      qty: true,
      surface: true,
      info: true,
      svg: true,
      spec: true,
      reset: true,
      density: true,
      autoHeight: true,
      fixedHeight: '640',
      profiles: [...allProfIds],
      materials: [...allMatIds],
    });
    let embedCfg = defaultCfg();
    let previewTimer = null;

    const buildEmbedQuery = (c) => {
      const sp = new URLSearchParams();
      sp.set('embed', '1');
      if (c.theme === 'light') sp.set('theme', 'light');
      if (c.accent && c.accent.toLowerCase() !== '22d3ee') sp.set('accent', c.accent.toLowerCase());
      if (c.bgTrans) sp.set('bg', 'transparent');
      else if (c.bg && /^[0-9a-f]{6}$/i.test(c.bg)) sp.set('bg', c.bg.toLowerCase());
      if (c.panel && /^[0-9a-f]{6}$/i.test(c.panel)) sp.set('panel', c.panel.toLowerCase());
      if (c.text && /^[0-9a-f]{6}$/i.test(c.text)) sp.set('text', c.text.toLowerCase());
      if (c.border && /^[0-9a-f]{6}$/i.test(c.border)) sp.set('border', c.border.toLowerCase());
      if (c.font && c.font !== 'auto') sp.set('font', c.font);
      if (Number(c.radius) !== 16) sp.set('radius', String(c.radius));
      if (c.compact === '1') sp.set('compact', '1');
      if (c.layout && c.layout !== 'left') sp.set('layout', c.layout);
      if (c.profile && c.profile !== 'angle') sp.set('profile', c.profile);
      if (c.material && c.material !== 'carbon_steel') sp.set('material', c.material);
      if (c.currency && c.currency !== 'auto') sp.set('currency', c.currency);
      if (c.punit === 'ton') sp.set('punit', 'ton');
      if (parseFloat(c.defprice) > 0) sp.set('defprice', String(parseFloat(c.defprice)));
      if (c.lockprice) sp.set('lockprice', '1');
      if (parseFloat(c.deflen) > 0) sp.set('deflen', String(parseFloat(c.deflen)));
      if (parseInt(c.defqty, 10) >= 1) sp.set('defqty', String(parseInt(c.defqty, 10)));
      if (c.dec && c.dec !== '2') sp.set('dec', c.dec);
      if (c.sep === ',') sp.set('sep', ',');
      if (!c.price) sp.set('price', '0');
      if (!c.qty) sp.set('qty', '0');
      if (!c.surface) sp.set('surface', '0');
      if (!c.info) sp.set('info', '0');
      if (!c.svg) sp.set('svg', '0');
      if (!c.spec) sp.set('spec', '0');
      if (!c.reset) sp.set('reset', '0');
      if (!c.density) sp.set('density', '0');
      if (c.profiles.length && c.profiles.length < allProfIds.length) sp.set('profiles', c.profiles.join(','));
      if (c.materials.length && c.materials.length < allMatIds.length) sp.set('materials', c.materials.join(','));
      const cleanBrand = String(c.brand || '').trim().slice(0, 80);
      if (cleanBrand) sp.set('brand', cleanBrand);
      const cleanLogo = sanitizeLogoUrl(c.logo);
      if (cleanLogo) sp.set('logo', cleanLogo);
      return sp.toString();
    };

    const buildShortQuery = (c) => {
      const sp = new URLSearchParams();
      const l = c.lang || 'uk';
      if (l !== 'uk') sp.set('l', l);
      if (c.theme === 'light') sp.set('t', 'light');
      if (c.accent && c.accent.toLowerCase() !== '22d3ee') sp.set('a', c.accent.toLowerCase());
      if (c.bgTrans) sp.set('bg', 'tr');
      else if (c.bg && /^[0-9a-f]{6}$/i.test(c.bg)) sp.set('bg', c.bg.toLowerCase());
      if (c.panel && /^[0-9a-f]{6}$/i.test(c.panel)) sp.set('pnl', c.panel.toLowerCase());
      if (c.text && /^[0-9a-f]{6}$/i.test(c.text)) sp.set('tx', c.text.toLowerCase());
      if (c.border && /^[0-9a-f]{6}$/i.test(c.border)) sp.set('br', c.border.toLowerCase());
      if (c.font && c.font !== 'auto') sp.set('f', c.font);
      if (Number(c.radius) !== 16) sp.set('r', String(c.radius));
      if (c.compact === '1') sp.set('c', '1');
      if (c.layout && c.layout !== 'left') sp.set('lay', c.layout);
      if (c.profile && c.profile !== 'angle') sp.set('p', c.profile);
      if (c.material && c.material !== 'carbon_steel') sp.set('m', c.material);
      if (c.currency && c.currency !== 'auto') sp.set('cur', c.currency);
      if (c.punit === 'ton') sp.set('pu', 'ton');
      if (parseFloat(c.defprice) > 0) sp.set('dp', String(parseFloat(c.defprice)));
      if (c.lockprice) sp.set('lp', '1');
      if (parseFloat(c.deflen) > 0) sp.set('dl', String(parseFloat(c.deflen)));
      if (parseInt(c.defqty, 10) >= 1) sp.set('dq', String(parseInt(c.defqty, 10)));
      if (c.dec && c.dec !== '2') sp.set('dec', c.dec);
      if (c.sep === ',') sp.set('sep', ',');
      if (!c.price) sp.set('pr', '0');
      if (!c.qty) sp.set('q', '0');
      if (!c.surface) sp.set('sf', '0');
      if (!c.info) sp.set('in', '0');
      if (!c.svg) sp.set('sv', '0');
      if (!c.spec) sp.set('sp', '0');
      if (!c.reset) sp.set('rs', '0');
      if (!c.density) sp.set('dn', '0');
      if (c.profiles.length && c.profiles.length < allProfIds.length) sp.set('ps', c.profiles.join(','));
      if (c.materials.length && c.materials.length < allMatIds.length) sp.set('ms', c.materials.join(','));
      const cleanBrand = String(c.brand || '').trim().slice(0, 80);
      if (cleanBrand) sp.set('b', cleanBrand);
      const cleanLogo = sanitizeLogoUrl(c.logo);
      if (cleanLogo) sp.set('lg', cleanLogo);
      if (c.width && c.width !== '100%') sp.set('w', c.width);
      if (c.align && c.align !== 'left') sp.set('al', c.align);
      if (c.shadow && c.shadow !== 'none') sp.set('sh', c.shadow);
      if (c.frameBorder === '1') sp.set('fb', '1');
      if (!c.autoHeight) {
        sp.set('ah', '0');
        sp.set('fh', String(Math.max(320, Math.min(1800, parseInt(c.fixedHeight, 10) || 640))));
      }
      return sp.toString();
    };

    const buildEmbedSnippet = (c) => {
      if (c.codeMode !== 'iframe') {
        const qs = buildShortQuery(c);
        return `<script src="https://kraydigital.com/m.js${qs ? `?${qs}` : ''}"></script>`;
      }
      const l = c.lang || 'uk';
      const pfx = l === 'uk' ? '' : `${l}/`;
      const pageUrl = `https://kraydigital.com/${pfx}metal-calculator/`;
      const srcUrl = `${pageUrl}?${buildEmbedQuery(c)}`;
      const rad = Math.max(0, Math.min(24, Number(c.radius) || 0));
      const baseH = c.compact === '1' ? (c.svg ? 480 : 380) : (c.spec ? (c.svg ? 640 : 520) : (c.svg ? 520 : 420));
      const fixH = Math.max(320, Math.min(1800, parseInt(c.fixedHeight, 10) || 640));
      const shMap = { soft: '0 10px 30px -10px rgba(0,0,0,0.35)', strong: '0 20px 50px -12px rgba(0,0,0,0.55)' };
      const brCol = c.border ? `#${c.border}` : (c.theme === 'light' ? '#cbd5e1' : '#334155');
      const marginCss = c.width !== '100%' ? (c.align === 'center' ? 'margin:0 auto;' : (c.align === 'right' ? 'margin:0 0 0 auto;' : '')) : '';
      const styles = [
        `width:100%`,
        `min-width:0`,
        `box-sizing:border-box`,
        c.width !== '100%' ? `max-width:${c.width}` : `max-width:100%`,
        c.autoHeight ? `min-height:${baseH}px` : `height:${fixH}px`,
        c.frameBorder === '1' ? `border:1px solid ${brCol}` : `border:0`,
        `border-radius:${rad}px`,
        shMap[c.shadow] ? `box-shadow:${shMap[c.shadow]}` : '',
        `display:block`,
        c.autoHeight ? `overflow:hidden` : `overflow:auto`,
        marginCss.replace(/;$/, '')
      ].filter(Boolean).join(';') + ';';
      const ttl = l === 'ru' ? 'Калькулятор металлопроката' : (l === 'en' ? 'Metal Weight Calculator' : 'Калькулятор металопрокату');
      const allowTrans = c.bgTrans ? ' allowtransparency="true"' : '';
      const scrollAttr = c.autoHeight ? ' scrolling="no"' : '';
      const frameLine = `<iframe id="kray-metal-calc" src="${srcUrl}" title="${ttl}" style="${styles}"${scrollAttr}${allowTrans}></iframe>`;
      if (!c.autoHeight) return frameLine;
      return [
        frameLine,
        `<script>(function(){var f=document.getElementById('kray-metal-calc'),s=0;window.addEventListener('message',function(e){if(!f)f=document.getElementById('kray-metal-calc');if(f&&e.source&&e.source===f.contentWindow&&e.data&&e.data.type==='kray-metal-calc-height'&&e.data.height>280&&isFinite(e.data.height)){f.style.minHeight='0';f.style.height=Math.ceil(e.data.height)+'px';if(!s){s=1;var l=document.querySelector('img.custom-logo,a.custom-logo-link img,.site-logo img,.logo img,[class*=logo] img')||document.querySelector('header img'),m=document.querySelector('meta[property="og:site_name"]'),r=l&&(l.currentSrc||l.getAttribute('src')||'')||'',d=l&&(l.getAttribute('data-src')||'')||'',u=/^data:/i.test(r)?d:(r||d),n=(m&&m.content||'').trim()||location.hostname.replace(/^www\\./,''),o='*';try{if(u)u=new URL(u,location.href).href;o=new URL(f.src).origin;}catch(x){}if(!/^https?:\\/\\//i.test(u))u='';if(u||n)f.contentWindow.postMessage({type:'kray-metal-calc-brand',brand:n,logo:u},o);}}});})();</script>`
      ].join('\n');
    };

    const syncCfgUi = () => {
      document.querySelectorAll('.cfg-preset-btn').forEach((b) => b.classList.toggle('is-active', b.getAttribute('data-preset') === embedCfg.preset));
      document.querySelectorAll('#embedLangPills .embed-lang-btn').forEach((b) => b.classList.toggle('is-active', b.getAttribute('data-elang') === embedCfg.lang));
      document.querySelectorAll('#embedCodeModePills .embed-lang-btn').forEach((b) => b.classList.toggle('is-active', b.getAttribute('data-cmode') === embedCfg.codeMode));
      if (embedCodeBox) embedCodeBox.rows = embedCfg.codeMode === 'iframe' ? 4 : 2;
      document.querySelectorAll('#cfgThemePills .embed-lang-btn').forEach((b) => b.classList.toggle('is-active', b.getAttribute('data-etheme') === embedCfg.theme));
      document.querySelectorAll('.cfg-swatch').forEach((s) => s.classList.toggle('is-active', s.getAttribute('data-accent') === embedCfg.accent.toLowerCase()));
      if (el('cfgAccentPicker')) el('cfgAccentPicker').value = `#${embedCfg.accent}`;
      if (el('cfgBgPicker')) el('cfgBgPicker').value = embedCfg.bg ? `#${embedCfg.bg}` : (embedCfg.theme === 'light' ? '#f1f5f9' : '#080d18');
      if (el('cfgBgTrans')) el('cfgBgTrans').checked = Boolean(embedCfg.bgTrans);
      if (el('cfgPanelPicker')) el('cfgPanelPicker').value = embedCfg.panel ? `#${embedCfg.panel}` : (embedCfg.theme === 'light' ? '#ffffff' : '#0f172a');
      if (el('cfgTextPicker')) el('cfgTextPicker').value = embedCfg.text ? `#${embedCfg.text}` : (embedCfg.theme === 'light' ? '#0f172a' : '#f8fafc');
      if (el('cfgBorderPicker')) el('cfgBorderPicker').value = embedCfg.border ? `#${embedCfg.border}` : (embedCfg.theme === 'light' ? '#cbd5e1' : '#334155');
      if (el('cfgFont')) el('cfgFont').value = embedCfg.font;
      if (el('cfgRadius')) el('cfgRadius').value = String(embedCfg.radius);
      const rLbl = el('i18nCfgRadiusLbl');
      if (rLbl) rLbl.innerHTML = `${esc(T.cfgRadius)} <b id="cfgRadiusVal">${embedCfg.radius}px</b>`;
      if (el('cfgCompact')) el('cfgCompact').value = embedCfg.compact;
      if (el('cfgShadow')) el('cfgShadow').value = embedCfg.shadow;
      if (el('cfgFrameBorder')) el('cfgFrameBorder').value = embedCfg.frameBorder;
      if (el('cfgLayout')) el('cfgLayout').value = embedCfg.layout;
      if (cfgProfile) cfgProfile.value = embedCfg.profile;
      if (cfgMaterial) cfgMaterial.value = embedCfg.material;
      if (el('cfgCurrency')) el('cfgCurrency').value = embedCfg.currency;
      if (el('cfgPUnit')) el('cfgPUnit').value = embedCfg.punit;
      if (el('cfgDefPrice')) el('cfgDefPrice').value = embedCfg.defprice;
      if (el('cfgLockPrice')) el('cfgLockPrice').checked = Boolean(embedCfg.lockprice);
      if (el('cfgDefLen')) el('cfgDefLen').value = embedCfg.deflen;
      if (el('cfgDefQty')) el('cfgDefQty').value = embedCfg.defqty;
      if (el('cfgDec')) el('cfgDec').value = embedCfg.dec;
      if (el('cfgSep')) el('cfgSep').value = embedCfg.sep;
      if (el('cfgWidth')) el('cfgWidth').value = embedCfg.width;
      if (el('cfgAlign')) el('cfgAlign').value = embedCfg.align;
      if (el('cfgBrand')) el('cfgBrand').value = embedCfg.brand;
      if (el('cfgLogo')) el('cfgLogo').value = embedCfg.logo;
      if (el('cfgAutoHeight')) el('cfgAutoHeight').checked = Boolean(embedCfg.autoHeight);
      if (el('cfgFixedHeight')) {
        el('cfgFixedHeight').value = embedCfg.fixedHeight;
        el('cfgFixedHeight').disabled = Boolean(embedCfg.autoHeight);
      }
      ['Price', 'Qty', 'Surface', 'Info', 'Svg', 'Spec', 'Reset', 'Density'].forEach((k) => {
        const cb = el(`cfgShow${k}`);
        if (cb) cb.checked = Boolean(embedCfg[k.toLowerCase()]);
      });
      document.querySelectorAll('[data-fprof]').forEach((cb) => { cb.checked = embedCfg.profiles.includes(cb.getAttribute('data-fprof')); });
      document.querySelectorAll('[data-fmat]').forEach((cb) => { cb.checked = embedCfg.materials.includes(cb.getAttribute('data-fmat')); });
      if (previewWrap) {
        previewWrap.classList.toggle('is-light', embedCfg.theme === 'light');
        previewWrap.classList.toggle('is-transparent', Boolean(embedCfg.bgTrans));
      }
    };

    const syncEmbedSnippet = (reloadFrame = true) => {
      syncCfgUi();
      if (embedCodeBox) embedCodeBox.value = buildEmbedSnippet(embedCfg);
      if (reloadFrame && previewFrame && embedModal && !embedModal.hidden) {
        clearTimeout(previewTimer);
        previewTimer = setTimeout(() => {
          const pfx = embedCfg.lang === 'uk' ? '' : `/${embedCfg.lang}`;
          previewFrame.src = `${pfx}/metal-calculator/?${buildEmbedQuery(embedCfg)}`;
        }, 120);
      }
    };

    const closeEmbed = () => { if (embedModal) embedModal.hidden = true; };
    el('btnOpenEmbed')?.addEventListener('click', () => {
      embedCfg = defaultCfg();
      if (embedModal) embedModal.hidden = false;
      syncEmbedSnippet(true);
    });
    el('btnCloseEmbed')?.addEventListener('click', closeEmbed);
    el('btnCloseEmbed2')?.addEventListener('click', closeEmbed);
    el('btnCfgResetAll')?.addEventListener('click', () => { embedCfg = defaultCfg(); syncEmbedSnippet(true); });
    embedModal?.addEventListener('click', (e) => { if (e.target === embedModal) closeEmbed(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && embedModal && !embedModal.hidden) closeEmbed(); });

    document.querySelectorAll('.cfg-tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const tab = btn.getAttribute('data-ctab');
        document.querySelectorAll('.cfg-tab-btn').forEach((b) => b.classList.toggle('is-active', b === btn));
        document.querySelectorAll('.cfg-tab-pane').forEach((p) => p.classList.toggle('is-active', p.getAttribute('data-cpane') === tab));
      });
    });
    document.querySelectorAll('.cfg-preset-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-preset') || 'kray';
        if (PRESETS[key]) {
          Object.assign(embedCfg, PRESETS[key], { preset: key });
          syncEmbedSnippet(true);
        }
      });
    });
    document.querySelectorAll('#embedLangPills .embed-lang-btn').forEach((b) => {
      b.addEventListener('click', () => { embedCfg.lang = b.getAttribute('data-elang') || 'uk'; syncEmbedSnippet(true); });
    });
    document.querySelectorAll('#embedCodeModePills .embed-lang-btn').forEach((b) => {
      b.addEventListener('click', () => { embedCfg.codeMode = b.getAttribute('data-cmode') === 'iframe' ? 'iframe' : 'short'; syncEmbedSnippet(false); });
    });
    document.querySelectorAll('#cfgThemePills .embed-lang-btn').forEach((b) => {
      b.addEventListener('click', () => { embedCfg.theme = b.getAttribute('data-etheme') || 'dark'; embedCfg.preset = ''; syncEmbedSnippet(true); });
    });
    document.querySelectorAll('.cfg-swatch').forEach((s) => {
      s.addEventListener('click', () => { embedCfg.accent = (s.getAttribute('data-accent') || '22d3ee').toLowerCase(); embedCfg.preset = ''; syncEmbedSnippet(true); });
    });
    const bindHex = (id, key) => {
      el(id)?.addEventListener('input', (e) => {
        const h = String(e.target.value || '').replace('#', '').toLowerCase();
        if (/^[0-9a-f]{6}$/.test(h)) {
          embedCfg[key] = h;
          if (key === 'bg') embedCfg.bgTrans = false;
          embedCfg.preset = '';
          syncEmbedSnippet(true);
        }
      });
    };
    bindHex('cfgAccentPicker', 'accent');
    bindHex('cfgBgPicker', 'bg');
    bindHex('cfgPanelPicker', 'panel');
    bindHex('cfgTextPicker', 'text');
    bindHex('cfgBorderPicker', 'border');
    el('cfgBgReset')?.addEventListener('click', () => { embedCfg.bg = ''; embedCfg.bgTrans = false; embedCfg.preset = ''; syncEmbedSnippet(true); });
    el('cfgBgTrans')?.addEventListener('change', (e) => { embedCfg.bgTrans = Boolean(e.target.checked); embedCfg.preset = ''; syncEmbedSnippet(true); });
    el('cfgPanelReset')?.addEventListener('click', () => { embedCfg.panel = ''; embedCfg.preset = ''; syncEmbedSnippet(true); });
    el('cfgTextReset')?.addEventListener('click', () => { embedCfg.text = ''; embedCfg.preset = ''; syncEmbedSnippet(true); });
    el('cfgBorderReset')?.addEventListener('click', () => { embedCfg.border = ''; embedCfg.preset = ''; syncEmbedSnippet(true); });
    el('cfgFont')?.addEventListener('change', (e) => { embedCfg.font = e.target.value; embedCfg.preset = ''; syncEmbedSnippet(true); });
    el('cfgRadius')?.addEventListener('input', (e) => { embedCfg.radius = Math.max(0, Math.min(24, parseInt(e.target.value, 10) || 0)); embedCfg.preset = ''; syncEmbedSnippet(true); });
    el('cfgCompact')?.addEventListener('change', (e) => { embedCfg.compact = e.target.value; syncEmbedSnippet(true); });
    el('cfgShadow')?.addEventListener('change', (e) => { embedCfg.shadow = e.target.value; syncEmbedSnippet(false); });
    el('cfgFrameBorder')?.addEventListener('change', (e) => { embedCfg.frameBorder = e.target.value; syncEmbedSnippet(false); });
    el('cfgLayout')?.addEventListener('change', (e) => { embedCfg.layout = e.target.value; syncEmbedSnippet(true); });
    cfgProfile?.addEventListener('change', (e) => { embedCfg.profile = e.target.value; syncEmbedSnippet(true); });
    cfgMaterial?.addEventListener('change', (e) => { embedCfg.material = e.target.value; syncEmbedSnippet(true); });
    el('cfgCurrency')?.addEventListener('change', (e) => { embedCfg.currency = e.target.value; syncEmbedSnippet(true); });
    el('cfgPUnit')?.addEventListener('change', (e) => { embedCfg.punit = e.target.value; syncEmbedSnippet(true); });
    el('cfgDefPrice')?.addEventListener('input', (e) => { embedCfg.defprice = e.target.value; syncEmbedSnippet(true); });
    el('cfgLockPrice')?.addEventListener('change', (e) => { embedCfg.lockprice = Boolean(e.target.checked); syncEmbedSnippet(true); });
    el('cfgDefLen')?.addEventListener('input', (e) => { embedCfg.deflen = e.target.value; syncEmbedSnippet(true); });
    el('cfgDefQty')?.addEventListener('input', (e) => { embedCfg.defqty = e.target.value; syncEmbedSnippet(true); });
    el('cfgDec')?.addEventListener('change', (e) => { embedCfg.dec = e.target.value; syncEmbedSnippet(true); });
    el('cfgSep')?.addEventListener('change', (e) => { embedCfg.sep = e.target.value; syncEmbedSnippet(true); });
    el('cfgWidth')?.addEventListener('change', (e) => { embedCfg.width = e.target.value; syncEmbedSnippet(false); });
    el('cfgAlign')?.addEventListener('change', (e) => { embedCfg.align = e.target.value; syncEmbedSnippet(false); });
    el('cfgBrand')?.addEventListener('input', (e) => { embedCfg.brand = e.target.value; syncEmbedSnippet(false); });
    el('cfgLogo')?.addEventListener('input', (e) => { embedCfg.logo = e.target.value; syncEmbedSnippet(false); });
    el('cfgAutoHeight')?.addEventListener('change', (e) => { embedCfg.autoHeight = Boolean(e.target.checked); syncEmbedSnippet(false); });
    el('cfgFixedHeight')?.addEventListener('input', (e) => { embedCfg.fixedHeight = e.target.value; syncEmbedSnippet(false); });
    ['Price', 'Qty', 'Surface', 'Info', 'Svg', 'Spec', 'Reset', 'Density'].forEach((k) => {
      el(`cfgShow${k}`)?.addEventListener('change', (e) => { embedCfg[k.toLowerCase()] = Boolean(e.target.checked); syncEmbedSnippet(true); });
    });
    const bindAllowFilter = (selector, attr, key, defKey) => {
      document.querySelectorAll(selector).forEach((cb) => {
        cb.addEventListener('change', () => {
          const checked = Array.from(document.querySelectorAll(selector)).filter((x) => x.checked).map((x) => x.getAttribute(attr));
          if (!checked.length) { cb.checked = true; return; }
          embedCfg[key] = checked;
          if (!checked.includes(embedCfg[defKey])) embedCfg[defKey] = checked[0];
          syncEmbedSnippet(true);
        });
      });
    };
    bindAllowFilter('[data-fprof]', 'data-fprof', 'profiles', 'profile');
    bindAllowFilter('[data-fmat]', 'data-fmat', 'materials', 'material');
    el('cfgAllProf')?.addEventListener('click', () => { embedCfg.profiles = [...allProfIds]; syncEmbedSnippet(true); });
    el('cfgAllMat')?.addEventListener('click', () => { embedCfg.materials = [...allMatIds]; syncEmbedSnippet(true); });
    el('btnCopyEmbed')?.addEventListener('click', () => {
      const code = embedCodeBox?.value || '';
      if (!code) return;
      navigator.clipboard?.writeText(code).then(() => showToast(T.embedCopied)).catch(() => { embedCodeBox?.select(); showToast(T.embedCopied); });
    });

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
