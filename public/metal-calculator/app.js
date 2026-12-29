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
      customCalcText: 'Замовте калькулятор із власним дизайном і формулами',
      customCalcBtn: 'Замовити калькулятор',
      ord: {
        badge: 'Замовлення калькулятора',
        title: 'Замовити калькулятор',
        subtitle: 'Залиште контакти та короткий опис задачі — ми підготуємо дизайн і пропозицію для вашого сайту.',
        nameLabel: "Ваше ім'я *", namePh: 'Олександр',
        contactLabel: 'Телефон або Telegram / Email *', contactPh: '+380..., @username або email',
        contactHint: 'Телефон обов’язково з + (напр. +380...), @username чи email',
        msgLabel: 'Який калькулятор потрібен? *',
        msgPh: 'Наприклад: індивідуальний дизайн, власні формули, кольори бренду, PDF-бланк або інтеграція в CRM...',
        submit: 'Замовити',
        verifyTitle: 'Підтвердження контакту',
        verifyEmailDesc: 'Ми надіслали 4-значний код на',
        verifyTgDesc: 'Натисніть кнопку нижче, запустіть Telegram-бота та отримайте 4-значний код (або підтвердьте в 1 клік):',
        verifyPhoneDesc: 'Натисніть кнопку нижче, відкрийте Telegram-бота та натисніть «Поділитися номером» для безкоштовного підтвердження:',
        openBot: 'Відкрити Telegram-бота', openWebBot: 'Відкрити у Telegram Web',
        copyCmd: 'Скопіювати команду для бота', copiedCmd: 'Команду скопійовано — вставте в чат з ботом',
        waitingBot: 'Очікуємо підтвердження з Telegram...',
        botNotSet: 'Telegram-бот ще не підключений на сервері (потрібен TELEGRAM_BOT_TOKEN).',
        codeLabel: 'Введіть 4-значний код *', confirmBtn: 'Підтвердити та відправити', backBtn: 'Назад',
        errName: "Вкажіть Ваше ім'я (мінімум 2 літери)",
        errContact: 'Вкажіть телефон з + (напр. +380...), @telegram або email',
        errEmailDomain: 'Домен цієї пошти не існує — перевірте адресу',
        errMsg: 'Коротко опишіть задачу (мінімум 5 символів)',
        errCode: 'Невірний або прострочений 4-значний код',
        errEmailSend: 'Не вдалося надіслати код на пошту. Перевірте адресу або спробуйте Telegram.',
        checkingEmail: 'Перевіряємо поштовий домен...',
        okPhone: 'Єдиний формат телефону', okTg: 'Формат Telegram коректний — надішлемо код у бот',
        okEmail: 'Поштовий домен підтверджено', okVerified: 'Контакт вже підтверджено раніше',
        successTitle: 'Заявку прийнято!',
        successDesc: 'Дякуємо! Ми отримали ваше замовлення та зв’яжемося з вами у робочий час.',
        closeBtn: 'Закрити',
        serviceTag: 'Індивідуальний калькулятор металу:'
      },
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
      customCalcText: 'Закажите калькулятор со своим дизайном и формулами',
      customCalcBtn: 'Заказать калькулятор',
      ord: {
        badge: 'Заказ калькулятора',
        title: 'Заказать калькулятор',
        subtitle: 'Оставьте контакты и краткое описание задачи — мы подготовим дизайн и предложение для вашего сайта.',
        nameLabel: 'Ваше имя *', namePh: 'Александр',
        contactLabel: 'Телефон или Telegram / Email *', contactPh: '+380..., @username или email',
        contactHint: 'Телефон обязательно с + (напр. +380...), @username либо email',
        msgLabel: 'Какой калькулятор нужен? *',
        msgPh: 'Например: индивидуальный дизайн, свои формулы, цвета бренда, PDF-бланк или интеграция в CRM...',
        submit: 'Заказать',
        verifyTitle: 'Подтверждение контакта',
        verifyEmailDesc: 'Мы отправили 4-значный код на',
        verifyTgDesc: 'Нажмите кнопку ниже, запустите Telegram-бота и получите 4-значный код (или подтвердите в 1 клик):',
        verifyPhoneDesc: 'Нажмите кнопку ниже, откройте Telegram-бота и нажмите «Поделиться номером» для бесплатного подтверждения:',
        openBot: 'Открыть Telegram-бота', openWebBot: 'Открыть в Telegram Web',
        copyCmd: 'Скопировать команду для бота', copiedCmd: 'Команда скопирована — вставьте в чат с ботом',
        waitingBot: 'Ожидаем подтверждение из Telegram...',
        botNotSet: 'Telegram-бот ещё не подключён на сервере (нужен TELEGRAM_BOT_TOKEN).',
        codeLabel: 'Введите 4-значный код *', confirmBtn: 'Подтвердить и отправить', backBtn: 'Назад',
        errName: 'Укажите Ваше имя (минимум 2 буквы)',
        errContact: 'Укажите телефон с + (напр. +380...), @telegram или email',
        errEmailDomain: 'Домен этой почты не существует — проверьте адрес',
        errMsg: 'Кратко опишите задачу (минимум 5 символов)',
        errCode: 'Неверный или просроченный 4-значный код',
        errEmailSend: 'Не удалось отправить код на почту. Проверьте адрес или выберите Telegram.',
        checkingEmail: 'Проверяем почтовый домен...',
        okPhone: 'Единый формат телефона', okTg: 'Формат Telegram корректен — отправим код в бот',
        okEmail: 'Почтовый домен подтверждён', okVerified: 'Контакт уже подтверждён ранее',
        successTitle: 'Заявка принята!',
        successDesc: 'Спасибо! Мы получили ваш заказ и свяжемся с вами в рабочее время.',
        closeBtn: 'Закрыть',
        serviceTag: 'Индивидуальный калькулятор металла:'
      },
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
      seoExtra: {
        a1T: 'Какие виды металлопроката и стандарты поддерживает калькулятор',
        a1P1: 'Калькулятор металла охватывает 10 основных видов проката, которые чаще всего применяются в строительстве, машиностроении, изготовлении металлоконструкций, заборов, навесов и каркасов. Для каждой позиции учитываются актуальные стандарты — ГОСТ, ДСТУ, DIN и EN.',
        a1P2: 'Поддерживаются: уголок равнополочный и неравнополочный (ГОСТ 8509-93, 8510-86, EN 10056), стальной лист гладкий, рифлёный и ПВЛ (ГОСТ 19903-2015, 8568-77, ТУ 36.26.11-5-89), труба круглая электросварная и бесшовная (ГОСТ 10704-91, 8732-78), водогазопроводная труба ВГП по Ду (ГОСТ 3262-75), профильная труба квадратная и прямоугольная (ГОСТ 8639-82, 8645-68, EN 10219), круг (ГОСТ 2590-2006), квадрат (ГОСТ 2591-2006), шестигранник (ГОСТ 2879-2006), швеллер (ГОСТ 8240-97, UPE, UPN), двутавровая балка (ГОСТ 8239-89, IPE, IPN, HEA, HEB, HEM) и арматура (ДСТУ 3760:2019, ГОСТ 34028-2016).',
        a2T: 'Как точно посчитать вес, площадь под покраску и бюджет',
        a2P1: 'Для листового, трубного и сортового проката программа умножает точную площадь поперечного сечения на длину детали и плотность выбранного сплава (например, для углеродистой стали Ст3 или S235/S355 — 7850 кг/м³). Для оцинкованного металла автоматически добавляется поправка +3% на массу защитного цинкового слоя.',
        a2P2: 'Помимо веса в килограммах и тоннах, калькулятор сразу рассчитывает площадь наружной поверхности в м². Это удобно для сметы на антикоррозийную обработку, грунтовку, порошковую покраску или огнезащиту металлоконструкций. Укажите цену за кг или тонну — и сервис мгновенно покажет ориентировочную стоимость заказа и итоговую спецификацию.',
        tblT: 'Основные формулы расчёта теоретического веса металлопроката',
        thProfile: 'Вид проката', thFormula: 'Формула массы 1 п.м / м²', thStd: 'Основной стандарт',
        rows: [
          ['Лист гладкий', 'W × t × ρ', 'ГОСТ 19903-2015, EN 10029'],
          ['Уголок', '(A + B − t) × t × ρ', 'ГОСТ 8509-93, EN 10056'],
          ['Труба круглая', 'π × (D − s) × s × ρ', 'ГОСТ 10704-91, 8732-78'],
          ['Труба профильная', '2 × (A + B − 2s) × s × ρ', 'ГОСТ 8639-82, EN 10219'],
          ['Круг (пруток)', '(π × D² / 4) × ρ', 'ГОСТ 2590-2006, EN 10060'],
          ['Квадрат', 'A² × ρ', 'ГОСТ 2591-2006, EN 10059'],
          ['Шестигранник', '(√3 / 2) × S² × ρ', 'ГОСТ 2879-2006, EN 10061'],
          ['Швеллер, двутавр, арматура', 'Табличная масса × kρ', 'ГОСТ 8240-97, 8239-89, ДСТУ 3760:2019']
        ],
        tblNote: 'Где A, B — стороны (мм), D — наружный диаметр (мм), W — ширина (мм), t и s — толщина (мм), S — размер под ключ (мм), ρ — плотность сплава (кг/м³ с переводом единиц).',
        ucT: 'Кому подойдёт онлайн калькулятор металла',
        ucItems: [
          ['Строителям и прорабам', 'быстрая оценка веса арматуры, швеллеров и двутавров для перекрытий, фундамента, ферм и доставки манипулятором.'],
          ['Металлобазам и отделам продаж', 'формирование понятной спецификации клиенту с экспортом в CSV или печатью фирменного PDF-расчёта.'],
          ['Цехам металлоконструкций и сварщикам', 'расчёт тоннажа каркасов, ограждений, ангаров и расхода краски по площади поверхности.'],
          ['Владельцам сайтов', 'бесплатное встраивание калькулятора через виджет или разработка индивидуального калькулятора под дизайн и прайс компании.']
        ],
        faqT: 'Частые вопросы (FAQ)',
        faqs: [
          ['Как рассчитать вес металлопроката онлайн?', 'Выберите материал (сталь, нержавейка, оцинковка, алюминий и др.), тип профиля, введите размеры в мм и длину в метрах. Калькулятор сразу посчитает массу 1 метра, 1 штуки, общий вес партии, площадь поверхности и ориентировочную стоимость.'],
          ['Можно ли посчитать длину металла по известному весу?', 'Да. Введите массу в поле «Вес (кг)» — калькулятор автоматически определит общий метраж в метрах для выбранного профиля и марки металла.'],
          ['Какие стандарты поддерживаются для швеллера, двутавра и арматуры?', 'Используются табличные теоретические массы по ГОСТ 8240-97, UPE, UPN (швеллер), ГОСТ 8239-89, IPE, IPN, HEA, HEB, HEM (двутавр), ГОСТ 3262-75 (трубы ВГП) и ДСТУ 3760:2019 / ГОСТ 34028-2016 (арматура).'],
          ['Почему фактический вес металла на металлобазе отличается от расчётного?', 'Онлайн калькулятор считает теоретическую массу по номинальным размерам и стандартной плотности сплава. На практике фактический вес может отличаться на ±3–8% из-за плюсовых или минусовых допусков проката по ГОСТ/ДСТУ/EN, толщины цинкового покрытия, окалины и состава конкретной партии.'],
          ['Как рассчитывается площадь поверхности под покраску и примерная стоимость?', 'Площадь поверхности считается по наружному периметру профиля (или площади двух сторон для листа) и умножается на общую длину. Это помогает точно оценить расход грунтовки, эмали или порошковой краски. Если указать цену за кг или тонну, сервис сразу посчитает бюджет партии.'],
          ['Можно ли бесплатно встроить этот калькулятор на свой сайт?', 'Да. Нажмите кнопку «Встроить калькулятор на сайт» в карточке расчёта, выберите тему, акцентный цвет, стартовый профиль и язык и скопируйте короткий код вставки. Также можно заказать индивидуальный дизайн под бренд или свои формулы.']
        ]
      },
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
      customCalcText: 'Order a calculator with custom design and formulas',
      customCalcBtn: 'Order Calculator',
      ord: {
        badge: 'Order Calculator',
        title: 'Order a Calculator',
        subtitle: 'Leave your contact details and project brief — we will prepare a custom design and proposal for your site.',
        nameLabel: 'Your Name *', namePh: 'Alex',
        contactLabel: 'Phone or Telegram / Email *', contactPh: '+380..., @username or email',
        contactHint: 'Phone must start with + (e.g. +380...), @username or email',
        msgLabel: 'What calculator do you need? *',
        msgPh: 'E.g. custom design, own formulas, brand colors, PDF export or CRM integration...',
        submit: 'Order',
        verifyTitle: 'Verify your contact',
        verifyEmailDesc: 'We sent a 4-digit code to',
        verifyTgDesc: 'Click below to start our Telegram bot and get your 4-digit code (auto-verifies in 1 click):',
        verifyPhoneDesc: 'Click below to open our Telegram bot and tap "Share phone number" for instant free verification:',
        openBot: 'Open Telegram Bot', openWebBot: 'Open in Telegram Web',
        copyCmd: 'Copy bot command', copiedCmd: 'Command copied — paste in bot chat',
        waitingBot: 'Waiting for Telegram confirmation...',
        botNotSet: 'Telegram bot is not configured on the server yet (TELEGRAM_BOT_TOKEN missing).',
        codeLabel: 'Enter 4-digit code *', confirmBtn: 'Verify & Submit', backBtn: 'Back',
        errName: 'Please enter your name (min 2 letters)',
        errContact: 'Enter phone with + (e.g. +380...), @telegram or email',
        errEmailDomain: 'This email domain does not exist — check the address',
        errMsg: 'Please describe your task (min 5 characters)',
        errCode: 'Invalid or expired 4-digit code',
        errEmailSend: 'Could not send email code. Check address or use Telegram.',
        checkingEmail: 'Checking email domain...',
        okPhone: 'Unified phone format', okTg: 'Valid Telegram format — code via bot',
        okEmail: 'Email domain verified', okVerified: 'Contact already verified',
        successTitle: 'Request Received!',
        successDesc: 'Thank you! We received your order and will respond during business hours.',
        closeBtn: 'Close',
        serviceTag: 'Custom Metal Calculator:'
      },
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
      seoExtra: {
        a1T: 'Supported Metal Profiles and Industry Standards',
        a1P1: 'This metal weight calculator covers 10 core structural, sheet, bar, and tubular profiles commonly used in construction, fabrication, fences, canopies, and mechanical engineering. Every profile references established DSTU, GOST, DIN, and EN standards.',
        a1P2: 'Included profiles: equal and unequal angle bars (GOST 8509-93, 8510-86, EN 10056), flat, checkered, and expanded metal sheets (GOST 19903-2015, 8568-77), round welded and seamless pipes (GOST 10704-91, 8732-78), DN/VGP pipes (GOST 3262-75), square and rectangular hollow sections (GOST 8639-82, 8645-68, EN 10219), round bar (GOST 2590-2006), square bar (GOST 2591-2006), hex bar (GOST 2879-2006), channels (GOST 8240-97, UPE, UPN), I-beams (GOST 8239-89, IPE, IPN, HEA, HEB, HEM), and rebar (DSTU 3760:2019, GOST 34028-2016).',
        a2T: 'How to Estimate Weight, Painting Area, and Cost Accurately',
        a2P1: 'For sheet, tubular, and bar shapes, the calculator multiplies the exact cross-sectional area by part length and alloy density (for carbon steel such as S235/S355 — 7850 kg/m³). Galvanized steel automatically applies a +3% factor to account for the protective zinc coating.',
        a2P2: 'Alongside total mass in kilograms and metric tons, the tool computes exterior surface area in m². This helps estimate primer, enamel, powder coating, or fireproofing coverage accurately. Enter a unit price per kg or per ton to instantly see the estimated batch budget and exportable specification.',
        tblT: 'Core Theoretical Metal Weight Formulas',
        thProfile: 'Profile Type', thFormula: 'Mass Formula per m / m²', thStd: 'Primary Standard',
        rows: [
          ['Flat sheet', 'W × t × ρ', 'GOST 19903-2015, EN 10029'],
          ['Angle bar', '(A + B − t) × t × ρ', 'GOST 8509-93, EN 10056'],
          ['Round pipe', 'π × (D − s) × s × ρ', 'GOST 10704-91, 8732-78'],
          ['Square / rect. tube', '2 × (A + B − 2s) × s × ρ', 'GOST 8639-82, EN 10219'],
          ['Round bar', '(π × D² / 4) × ρ', 'GOST 2590-2006, EN 10060'],
          ['Square bar', 'A² × ρ', 'GOST 2591-2006, EN 10059'],
          ['Hex bar', '(√3 / 2) × S² × ρ', 'GOST 2879-2006, EN 10061'],
          ['Channel, I-beam, rebar', 'Standard table × kρ', 'GOST 8240-97, 8239-89, DSTU 3760:2019']
        ],
        tblNote: 'Where A, B are side widths (mm), D is outer diameter (mm), W is sheet width (mm), t and s are wall/plate thickness (mm), S is across-flats hex size (mm), and ρ is alloy density (kg/m³, unit-converted).',
        ucT: 'Who Uses This Metal Weight Calculator',
        ucItems: [
          ['Builders and contractors', 'fast weight estimates for rebar, channels, and I-beams in slabs, foundations, trusses, and truckload planning.'],
          ['Steel distributors and sales teams', 'clean customer specifications with CSV export or branded printable PDF sheets.'],
          ['Fabrication shops and welders', 'frame tonnage planning for gates, racks, sheds, and accurate paint coverage estimation.'],
          ['Website owners', 'free embeddable calculator widget or custom-designed calculator matched to your brand and price list.']
        ],
        faqT: 'Frequently Asked Questions (FAQ)',
        faqs: [
          ['How do I calculate metal weight online?', 'Select a material (steel, stainless, galvanized, aluminum, etc.), pick a profile, enter dimensions in mm and length in meters. The tool immediately calculates mass per meter, mass per piece, total batch weight, surface area, and estimated cost.'],
          ['Can I calculate metal length from a known weight?', 'Yes. Enter the mass into the Weight (kg) field and the calculator automatically determines the matching total length in meters for the chosen profile and alloy.'],
          ['Which standards are supported for channels, I-beams, and rebar?', 'Table-based theoretical masses use GOST 8240-97, UPE, UPN (channels), GOST 8239-89, IPE, IPN, HEA, HEB, HEM (I-beams), GOST 3262-75 (DN pipes), and DSTU 3760:2019 / GOST 34028-2016 (rebar).'],
          ['Why can actual mill weight differ from theoretical weight?', 'Online calculations use nominal dimensions and standard density. Real deliveries may vary by ±3–8% due to rolling tolerances under GOST/DSTU/EN, zinc coating thickness, mill scale, and minor alloy composition differences.'],
          ['How are painting surface area and estimated cost calculated?', 'Surface area is derived from the exterior perimeter (or both faces of a sheet) multiplied by total length, helping plan primer or paint quantities. Enter price per kg or ton to get an instant cost estimate.'],
          ['Can I embed this calculator on my website for free?', 'Yes. Click “Embed calculator on site” inside the result card, choose your theme, accent color, starting profile, and language, then copy the short embed snippet. You can also request a custom branded design or custom formulas.']
        ]
      },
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
    setText('i18nCustomCalcText', T.customCalcText);
    setText('i18nCustomCalcBtn', T.customCalcBtn);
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
    if (T.seoExtra) {
      const S = T.seoExtra;
      setText('i18nSeoA1T', S.a1T); setText('i18nSeoA1P1', S.a1P1); setText('i18nSeoA1P2', S.a1P2);
      setText('i18nSeoA2T', S.a2T); setText('i18nSeoA2P1', S.a2P1); setText('i18nSeoA2P2', S.a2P2);
      setText('i18nSeoTblT', S.tblT); setText('seoThProfile', S.thProfile); setText('seoThFormula', S.thFormula); setText('seoThStd', S.thStd);
      setText('i18nSeoTblNote', S.tblNote);
      setText('i18nSeoUcT', S.ucT);
      setText('i18nSeoFaqT', S.faqT);
      const tbody = el('seoFormulaBody');
      if (tbody && Array.isArray(S.rows)) {
        tbody.innerHTML = '';
        S.rows.forEach(([prof, form, std]) => {
          const tr = document.createElement('tr');
          const td1 = document.createElement('td'); td1.textContent = prof;
          const td2 = document.createElement('td'); td2.textContent = form;
          if (!prof.includes('Швеллер') && !prof.includes('Channel')) td2.className = 'mono';
          const td3 = document.createElement('td'); td3.textContent = std;
          tr.append(td1, td2, td3);
          tbody.appendChild(tr);
        });
      }
      const ul = el('seoUcList');
      if (ul && Array.isArray(S.ucItems)) {
        ul.innerHTML = '';
        S.ucItems.forEach(([lead, body]) => {
          const li = document.createElement('li');
          const strong = document.createElement('strong'); strong.textContent = lead;
          li.append(strong, document.createTextNode(` — ${body}`));
          ul.appendChild(li);
        });
      }
      const faq = el('seoFaqList');
      if (faq && Array.isArray(S.faqs)) {
        faq.innerHTML = '';
        S.faqs.forEach(([q, a]) => {
          const d = document.createElement('details'); d.className = 'seo-faq-item';
          const s = document.createElement('summary'); s.textContent = q;
          const p = document.createElement('p'); p.textContent = a;
          d.append(s, p);
          faq.appendChild(d);
        });
      }
    }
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
      kray: {
        accent: '22d3ee', radius: 16, font: 'auto',
        dark: { bg: '', panel: '', text: '', border: '' },
        light: { bg: 'f1f5f9', panel: 'ffffff', text: '0f172a', border: 'cbd5e1' }
      },
      metal: {
        accent: 'f59e0b', radius: 8, font: 'roboto',
        light: { bg: 'f8fafc', panel: 'ffffff', text: '0f172a', border: 'cbd5e1' },
        dark: { bg: '0f1419', panel: '1a222d', text: 'f8fafc', border: '334155' }
      },
      graphite: {
        accent: '3b82f6', radius: 10, font: 'system',
        dark: { bg: '111827', panel: '1f2937', text: 'f3f4f6', border: '374151' },
        light: { bg: 'f3f4f6', panel: 'ffffff', text: '111827', border: 'd1d5db' }
      },
      industrial: {
        accent: 'f97316', radius: 4, font: 'montserrat',
        dark: { bg: '18181b', panel: '27272a', text: 'fafafa', border: '3f3f46' },
        light: { bg: 'f4f4f5', panel: 'ffffff', text: '18181b', border: 'd4d4d8' }
      },
      eco: {
        accent: '10b981', radius: 12, font: 'opensans',
        light: { bg: 'f0fdf4', panel: 'ffffff', text: '064e3b', border: 'a7f3d0' },
        dark: { bg: '062016', panel: '0b2e21', text: 'ecfdf5', border: '134e3a' }
      }
    };
    const applyPresetKeepingTheme = (key, themeMode) => {
      const p = PRESETS[key];
      if (!p) return;
      const t = themeMode === 'light' ? 'light' : 'dark';
      const pal = p[t] || { bg: '', panel: '', text: '', border: '' };
      Object.assign(embedCfg, {
        preset: key,
        theme: t,
        accent: p.accent,
        radius: p.radius,
        font: p.font,
        bgTrans: false,
        bg: pal.bg,
        panel: pal.panel,
        text: pal.text,
        border: pal.border
      });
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
          applyPresetKeepingTheme(key, embedCfg.theme);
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
      b.addEventListener('click', () => {
        const nextTheme = b.getAttribute('data-etheme') || 'dark';
        if (embedCfg.theme !== nextTheme) {
          if (embedCfg.preset && PRESETS[embedCfg.preset]) {
            applyPresetKeepingTheme(embedCfg.preset, nextTheme);
          } else {
            embedCfg.theme = nextTheme;
            embedCfg.bg = '';
            embedCfg.panel = '';
            embedCfg.text = '';
            embedCfg.border = '';
          }
        }
        syncEmbedSnippet(true);
      });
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

    initOrderModal();
  }

  function initOrderModal() {
    const modal = el('orderCalcModal');
    const openBtn = el('btnOrderCustomCalc');
    if (!modal || !openBtn) return;

    const O = T.ord;
    const VERIFIED_KEY = 'kray_verified_contacts_v1';
    const form = el('orderCalcForm');
    const verifyForm = el('orderVerifyForm');
    const successView = el('orderSuccessView');
    const nameIn = el('ordName');
    const contactIn = el('ordContact');
    const msgIn = el('ordMsg');
    const hintEl = el('ordContactHint');
    const errEl = el('ordError');
    const submitBtn = el('ordSubmitBtn');
    const verifyDesc = el('ordVerifyDesc');
    const botBlock = el('ordBotBlock');
    const botLink = el('ordBotLink');
    const webBotLink = el('ordWebBotLink');
    const copyCmdBtn = el('ordCopyCmdBtn');
    const waitingTxt = el('ordWaitingTxt');
    const botWarn = el('ordBotWarn');
    const codeField = el('ordCodeField');
    const codeIn = el('ordCode');
    const verifyErr = el('ordVerifyError');
    const confirmBtn = el('ordConfirmBtn');

    setText('ordBadge', O.badge);
    setText('ordTitle', O.title);
    setText('ordSubtitle', O.subtitle);
    setText('ordNameLabel', O.nameLabel);
    if (nameIn) nameIn.placeholder = O.namePh;
    setText('ordContactLabel', O.contactLabel);
    if (contactIn) contactIn.placeholder = O.contactPh;
    if (hintEl) hintEl.textContent = O.contactHint;
    setText('ordMsgLabel', O.msgLabel);
    if (msgIn) msgIn.placeholder = O.msgPh;
    setText('ordSubmitTxt', O.submit);
    setText('ordVerifyTitle', O.verifyTitle);
    setText('ordOpenBotTxt', O.openBot);
    if (webBotLink) webBotLink.textContent = O.openWebBot;
    if (copyCmdBtn) copyCmdBtn.textContent = O.copyCmd;
    if (waitingTxt) waitingTxt.textContent = O.waitingBot;
    setText('ordCodeLabel', O.codeLabel);
    setText('ordConfirmTxt', O.confirmBtn);
    setText('ordBackBtn', O.backBtn);
    setText('ordSuccessTitle', O.successTitle);
    setText('ordSuccessDesc', O.successDesc);
    setText('ordDoneBtn', O.closeBtn);

    let verifyStep = null;
    let pollTimer = null;
    let emailTimer = null;
    let knownTimer = null;
    let emailStatus = 'idle'; // idle | checking | valid | invalid
    let serverVerified = false;
    let isSending = false;

    const getVerified = () => {
      try {
        const raw = JSON.parse(localStorage.getItem(VERIFIED_KEY) || '[]');
        return Array.isArray(raw) ? raw.map((x) => String(x).toLowerCase()) : [];
      } catch { return []; }
    };
    const markVerified = (val) => {
      const n = String(val || '').trim().toLowerCase();
      if (!n) return;
      try {
        const prev = getVerified();
        if (!prev.includes(n)) localStorage.setItem(VERIFIED_KEY, JSON.stringify([n, ...prev].slice(0, 30)));
      } catch {}
    };
    const detectType = (raw) => {
      const v = String(raw || '').trim();
      if (!v) return null;
      if (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) && !v.startsWith('@')) return 'email';
      if (/^@[A-Za-z0-9_]{4,32}$/.test(v)) return 'telegram';
      if (v.startsWith('+')) {
        const digits = v.replace(/\D/g, '');
        if (digits.length >= 9 && digits.length <= 15 && !/^(\d)\1+$/.test(digits)) return 'phone';
      }
      return null;
    };
    const normContact = (raw, type) => {
      const v = String(raw || '').trim();
      if (type === 'phone') return '+' + v.replace(/\D/g, '');
      return v;
    };
    const isNameValid = (raw) => {
      const v = String(raw || '').trim();
      return v.length >= 2 && /[A-Za-zА-Яа-яІіЇїЄєҐґ]/.test(v);
    };
    const showErr = (node, msg) => {
      if (!node) return;
      if (msg) { node.textContent = msg; node.hidden = false; }
      else { node.textContent = ''; node.hidden = true; }
    };
    const stopPoll = () => {
      if (pollTimer) { clearInterval(pollTimer); pollTimer = null; }
    };
    const updateHint = () => {
      const v = (contactIn?.value || '').trim();
      const t = detectType(v);
      contactIn?.classList.remove('is-valid', 'is-invalid');
      hintEl?.classList.remove('is-ok', 'is-checking');
      if (!v) {
        if (hintEl) hintEl.textContent = O.contactHint;
        return;
      }
      if (!t) {
        contactIn?.classList.add('is-invalid');
        if (hintEl) hintEl.textContent = O.errContact;
        return;
      }
      if (t === 'email' && emailStatus === 'checking') {
        hintEl?.classList.add('is-checking');
        if (hintEl) hintEl.textContent = O.checkingEmail;
        return;
      }
      if (t === 'email' && emailStatus === 'invalid') {
        contactIn?.classList.add('is-invalid');
        if (hintEl) hintEl.textContent = O.errEmailDomain;
        return;
      }
      contactIn?.classList.add('is-valid');
      hintEl?.classList.add('is-ok');
      const canon = normContact(v, t).toLowerCase();
      const known = serverVerified || getVerified().includes(canon);
      if (hintEl) hintEl.textContent = known ? `✓ ${O.okVerified}` : `✓ ${t === 'phone' ? O.okPhone : (t === 'telegram' ? O.okTg : O.okEmail)}`;
    };
    const showStep = (step) => {
      if (form) form.hidden = step !== 'form';
      if (verifyForm) verifyForm.hidden = step !== 'verify';
      if (successView) successView.hidden = step !== 'success';
    };
    const resetModal = () => {
      stopPoll();
      clearTimeout(emailTimer);
      clearTimeout(knownTimer);
      verifyStep = null;
      emailStatus = 'idle';
      serverVerified = false;
      isSending = false;
      if (nameIn) { nameIn.value = ''; nameIn.classList.remove('is-valid', 'is-invalid'); }
      if (contactIn) { contactIn.value = ''; contactIn.classList.remove('is-valid', 'is-invalid'); }
      if (msgIn) { msgIn.value = ''; msgIn.classList.remove('is-valid', 'is-invalid'); }
      if (codeIn) codeIn.value = '';
      if (submitBtn) submitBtn.disabled = false;
      if (confirmBtn) { confirmBtn.disabled = true; confirmBtn.hidden = true; }
      if (codeField) codeField.hidden = true;
      if (botBlock) botBlock.hidden = true;
      if (botWarn) botWarn.hidden = true;
      if (waitingTxt) waitingTxt.hidden = true;
      showErr(errEl, '');
      showErr(verifyErr, '');
      updateHint();
      showStep('form');
    };
    const closeModal = () => {
      stopPoll();
      modal.hidden = true;
    };
    const confirmCode = async (sid, code) => {
      if (isSending) return;
      isSending = true;
      if (confirmBtn) confirmBtn.disabled = true;
      showErr(verifyErr, '');
      try {
        const resp = await fetch('/api/verify/confirm', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ sessionId: sid, code })
        });
        const data = await resp.json();
        if (!resp.ok || !data?.success) {
          showErr(verifyErr, O.errCode);
          return;
        }
        const t = detectType(contactIn?.value || '');
        const nc = normContact(contactIn?.value || '', t);
        markVerified(data.verifiedContact || nc);
        markVerified(nc);
        stopPoll();
        showStep('success');
      } catch {
        showErr(verifyErr, O.errCode);
      } finally {
        isSending = false;
        if (confirmBtn) confirmBtn.disabled = (codeIn?.value || '').trim().length !== 4;
      }
    };

    openBtn.addEventListener('click', () => {
      resetModal();
      modal.hidden = false;
      setTimeout(() => nameIn?.focus(), 40);
    });
    el('btnCloseOrder')?.addEventListener('click', closeModal);
    el('ordDoneBtn')?.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !modal.hidden) closeModal(); });

    nameIn?.addEventListener('input', () => {
      nameIn.classList.toggle('is-valid', isNameValid(nameIn.value));
      nameIn.classList.toggle('is-invalid', Boolean(nameIn.value.trim()) && !isNameValid(nameIn.value));
      showErr(errEl, '');
    });
    msgIn?.addEventListener('input', () => {
      msgIn.classList.remove('is-invalid');
      showErr(errEl, '');
    });
    contactIn?.addEventListener('input', () => {
      showErr(errEl, '');
      clearTimeout(emailTimer);
      clearTimeout(knownTimer);
      const v = contactIn.value.trim();
      const t = detectType(v);
      serverVerified = false;
      if (t === 'email') {
        emailStatus = 'checking';
        emailTimer = setTimeout(async () => {
          try {
            const res = await fetch('/api/verify/check-email', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ email: v })
            });
            const data = await res.json();
            emailStatus = data?.success ? 'valid' : 'invalid';
          } catch { emailStatus = 'idle'; }
          updateHint();
        }, 400);
      } else {
        emailStatus = 'idle';
      }
      if (t) {
        const canon = normContact(v, t).toLowerCase();
        if (getVerified().includes(canon)) {
          serverVerified = true;
        } else {
          knownTimer = setTimeout(async () => {
            try {
              const res = await fetch('/api/verify/check-known', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ contact: canon })
              });
              const data = await res.json();
              if (data?.verified) {
                markVerified(canon);
                serverVerified = true;
                updateHint();
              }
            } catch {}
          }, 350);
        }
      }
      updateHint();
    });

    form?.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (isSending) return;
      const nm = (nameIn?.value || '').trim();
      const rawContact = (contactIn?.value || '').trim();
      const t = detectType(rawContact);
      const msg = (msgIn?.value || '').trim();

      if (!isNameValid(nm)) {
        nameIn?.classList.add('is-invalid');
        showErr(errEl, O.errName);
        nameIn?.focus();
        return;
      }
      if (!t || (t === 'email' && emailStatus === 'invalid')) {
        contactIn?.classList.add('is-invalid');
        showErr(errEl, t === 'email' && emailStatus === 'invalid' ? O.errEmailDomain : O.errContact);
        contactIn?.focus();
        return;
      }
      if (msg.length < 5) {
        msgIn?.classList.add('is-invalid');
        showErr(errEl, O.errMsg);
        msgIn?.focus();
        return;
      }

      const targetContact = normContact(rawContact, t);
      const canon = targetContact.toLowerCase();
      const fullService = `${O.serviceTag} ${msg}`.slice(0, 300);
      showErr(errEl, '');
      isSending = true;
      if (submitBtn) submitBtn.disabled = true;

      try {
        if (serverVerified || getVerified().includes(canon)) {
          const resp = await fetch('/api/leads/quick', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              name: nm,
              phone: targetContact,
              service: fullService,
              verified: true,
              sourcePage: location.pathname
            })
          });
          if (!resp.ok) { showErr(errEl, O.errContact); return; }
          showStep('success');
          return;
        }
        const resp = await fetch('/api/verify/start', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: nm,
            contact: targetContact,
            contactType: t,
            service: fullService
          })
        });
        const data = await resp.json();
        if (!resp.ok || !data?.success) {
          if (data?.error === 'invalid_email_domain') showErr(errEl, O.errEmailDomain);
          else if (data?.error === 'email_send_failed') showErr(errEl, O.errEmailSend);
          else showErr(errEl, O.errContact);
          return;
        }
        verifyStep = {
          sessionId: data.sessionId,
          mode: data.mode,
          botUrl: data.botUrl || '',
          botConfigured: Boolean(data.botConfigured)
        };
        showErr(verifyErr, '');
        if (codeIn) codeIn.value = '';
        if (verifyStep.mode === 'email') {
          if (verifyDesc) verifyDesc.innerHTML = `${O.verifyEmailDesc} <strong style="color:#fff"></strong>`;
          const strong = verifyDesc?.querySelector('strong');
          if (strong) strong.textContent = targetContact;
          if (botBlock) botBlock.hidden = true;
          if (botWarn) botWarn.hidden = true;
          if (codeField) codeField.hidden = false;
          if (confirmBtn) { confirmBtn.hidden = false; confirmBtn.disabled = true; }
        } else {
          if (verifyDesc) verifyDesc.textContent = verifyStep.mode === 'phone' ? O.verifyPhoneDesc : O.verifyTgDesc;
          if (verifyStep.botConfigured && verifyStep.botUrl) {
            if (botBlock) botBlock.hidden = false;
            if (botWarn) botWarn.hidden = true;
            if (botLink) botLink.href = verifyStep.botUrl;
            if (webBotLink) {
              const tgAddr = verifyStep.botUrl.replace(/^https:\/\/t\.me\/([^?]+)\?start=(.+)$/, 'tg://resolve?domain=$1&start=$2');
              webBotLink.href = `https://web.telegram.org/k/#?tgaddr=${encodeURIComponent(tgAddr)}`;
            }
            if (waitingTxt) waitingTxt.hidden = true;
            if (codeField) codeField.hidden = true;
            if (confirmBtn) { confirmBtn.hidden = true; confirmBtn.disabled = true; }
            stopPoll();
            pollTimer = setInterval(async () => {
              if (!verifyStep || modal.hidden) { stopPoll(); return; }
              try {
                const res = await fetch(`/api/verify/status?sessionId=${encodeURIComponent(verifyStep.sessionId)}`);
                const st = await res.json();
                if (st?.verified) {
                  stopPoll();
                  void confirmCode(verifyStep.sessionId, '');
                }
              } catch {}
            }, 2000);
          } else {
            if (botBlock) botBlock.hidden = true;
            if (botWarn) { botWarn.textContent = O.botNotSet; botWarn.hidden = false; }
            if (codeField) codeField.hidden = true;
            if (confirmBtn) confirmBtn.hidden = true;
          }
        }
        showStep('verify');
      } catch {
        showErr(errEl, O.errContact);
      } finally {
        isSending = false;
        if (submitBtn) submitBtn.disabled = false;
      }
    });

    const revealBotCodeInput = () => {
      if (waitingTxt) waitingTxt.hidden = false;
      if (codeField) codeField.hidden = false;
      if (confirmBtn) { confirmBtn.hidden = false; confirmBtn.disabled = (codeIn?.value || '').trim().length !== 4; }
    };
    botLink?.addEventListener('click', revealBotCodeInput);
    webBotLink?.addEventListener('click', revealBotCodeInput);
    copyCmdBtn?.addEventListener('click', () => {
      if (!verifyStep) return;
      navigator.clipboard?.writeText(`/start verify_${verifyStep.sessionId}`).catch(() => {});
      revealBotCodeInput();
      copyCmdBtn.textContent = O.copiedCmd;
      setTimeout(() => { copyCmdBtn.textContent = O.copyCmd; }, 3000);
    });
    codeIn?.addEventListener('input', () => {
      codeIn.value = codeIn.value.replace(/\D/g, '').slice(0, 4);
      showErr(verifyErr, '');
      if (confirmBtn) confirmBtn.disabled = codeIn.value.length !== 4;
    });
    el('ordBackBtn')?.addEventListener('click', () => {
      stopPoll();
      verifyStep = null;
      showErr(verifyErr, '');
      showStep('form');
    });
    verifyForm?.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!verifyStep) return;
      const code = (codeIn?.value || '').trim();
      if (!/^\d{4}$/.test(code)) { showErr(verifyErr, O.errCode); return; }
      void confirmCode(verifyStep.sessionId, code);
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
