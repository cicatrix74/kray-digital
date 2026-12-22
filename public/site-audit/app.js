(function () {
  const I18N = {
    uk: {
      badge: 'WEB TOOLS • WEBSITE AUDIT 1–100',
      title: 'Аналіз сайту онлайн — аудит SEO, швидкості та безпеки',
      subtitle: 'Введіть адресу будь-якого сайту та отримайте оцінку від 1 до 100 за 33 ключовими критеріями з конкретними рекомендаціями, що виправити в першу чергу.',
      btnCheck: 'Перевірити сайт',
      tryLabel: 'Швидкий тест:',
      loaderTitle: 'Виконується аудит сайту...',
      btnRescan: 'Оновити скан',
      btnCopy: 'Копіювати звіт',
      btnPrint: 'PDF / Друк',
      cacheFresh: 'Свіжий скан',
      cacheHit: 'З кешу ·',
      secShort: 'с тому',
      recsTitle: '🎯 Пріоритетні рекомендації',
      serpTitle: '🔎 Вигляд у пошуку Google',
      headersTitle: '🛡️ Заголовки безпеки',
      detailsTitle: '📋 Детальний чек-лист (33 перевірки)',
      detailsHint: 'Натисніть на будь-який пункт, щоб побачити пояснення та пораду',
      whyLabel: 'Навіщо це потрібно:',
      statusLabel: 'Поточний результат:',
      repTitle: '🏆 Репутація та популярність домену',
      repCheckBtn: 'Перевірити DR в Ahrefs',
      repAhrefsLbl: 'Ahrefs Domain Rating (DR)',
      repOprLbl: 'OpenPageRank (0–10)',
      repTrancoLbl: 'Глобальний рейтинг Tranco',
      repAhrefsExtLbl: 'Ahrefs Domain Rating (DR)',
      repAhrefsExtVal: 'Перевірка на сайті Ahrefs',
      repAhrefsExtSub: 'Безкоштовний веб-чекер (відкриється в новій вкладці)',
      repTrancoOut: 'Поза топ-1M',
      repTrancoSub: 'Світовий рейтинг популярності домену (за трафіком та DNS)',
      repTrancoHitSub: 'Позиція у світі за трафіком та DNS',
      repAhrefsRankSub: 'Глобальний ранг Ahrefs:',
      repNoteMissing: 'Автоматичний DR від Ahrefs доступний за платною ліцензією, тому точну оцінку посилань можна відкрити напряму кнопкою вище.',
      repNoteOk: 'Показники отримано з офіційного Ahrefs API та відкритого рейтингу Tranco Top 1M.',
      filterAll: 'Усі',
      filterFail: 'Помилки',
      filterWarn: 'Попередження',
      filterPass: 'Пройдено',
      ctaTitle: 'Хочете підняти оцінку сайту до 90+?',
      ctaDesc: 'Виправлю технічне SEO, прискорю завантаження, налаштую заголовки безпеки та адаптивність — без зайвої води та передоплати.',
      ctaBtn: '✨ Замовити доопрацювання →',
      ctaHref: '/#contact',
      techTitle: '🧩 Движок, хостинг, DNS і технології',
      techLabels: {
        cms: 'Движок / CMS',
        hosting: 'Хостинг / CDN / Сервер',
        dns: 'DNS і NS-записи',
        mail: 'Пошта (MX) / Захист',
        frameworks: 'Фреймворки та код',
        analytics: 'Аналітика та сервіси',
        custom: 'Самописний / Custom code',
        notDetected: 'Не виявлено',
        noMx: 'MX-записи відсутні',
      },
      modalTitle: 'Замовити доопрацювання сайту',
      modalDesc: 'Залиште контакт — надішлю короткий план правок і точний бюджет у Telegram або на email.',
      leadNameLbl: "Ваше ім'я *",
      leadNamePh: 'Олександр',
      leadContactLbl: 'Телефон / Telegram / Email *',
      leadContactPh: '+380..., @username або email',
      leadCommentLbl: "Коментар (необов'язково)",
      leadCommentPh: 'Наприклад: хочу виправити SEO, швидкість і заголовки безпеки...',
      leadSubmit: '🚀 Надіслати заявку',
      leadSending: 'Надсилаємо...',
      leadErrName: "Вкажіть ваше ім'я (мінімум 2 символи)",
      leadErrContact: 'Вкажіть телефон (від +...), @telegram або коректний email',
      leadErrSend: 'Не вдалося надіслати заявку. Спробуйте ще раз.',
      leadOkTitle: 'Заявку надіслано!',
      leadOkDesc: 'Я вже отримав ваше повідомлення разом із посиланням на перевірений сайт та його оцінкою. Скоро зв’яжуся з вами.',
      leadDone: 'Закрити',
      leadSourcePrefix: 'Аудит сайту · /site-audit/',
      steps: ['Підключення до сервера...', 'Замір TTFB та ваги HTML...', 'Аналіз SEO, метатегів і скриптів...', 'Перевірка заголовків безпеки...', 'Формування рекомендацій...'],
      grades: {
        excellent: 'Відмінно',
        good: 'Добре',
        needs_work: 'Потрібні правки',
        critical: 'Критично',
      },
      cats: {
        seo: 'SEO',
        speed: 'Швидкість і код',
        security: 'Безпека',
        mobile: 'Мобільність / UX',
        a11y: 'Доступність',
      },
      vitals: {
        status: 'HTTP статус',
        ttfb: 'Відповідь (TTFB)',
        size: 'Розмір HTML',
        compression: 'Стиснення',
      },
      pills: { pass: 'Пройдено', warn: 'Попередження', fail: 'Помилки' },
      sevHigh: 'ВАЖЛИВО',
      sevMed: 'ПОРАДА',
      gainPrefix: '+',
      gainUnit: 'б.',
      fixLabel: 'Що зробити:',
      allGood: '🎉 Критичних зауважень немає — сайт у чудовому технічному стані!',
      copied: 'Звіт скопійовано в буфер обміну',
      present: 'Налаштовано',
      missing: 'Відсутній',
      emptySerpTitle: 'Заголовок <title> відсутній',
      emptySerpDesc: 'Метаопис <meta name="description"> не знайдено — Google сформує сніпет випадково з тексту сторінки.',
      metaKeys: { h1: 'Заголовок H1', canonical: 'Canonical', lang: 'Мова (lang)', words: 'Слів на сторінці', assets: 'Зображ. / JS / CSS', links: 'Посилання (внутр. / зовн.)', robots: 'robots.txt / sitemap' },
      linksPill: (i, e) => `🔗 ${i} внутр. / ${e} зовн.`,
      errors: {
        EMPTY_URL: 'Введіть коректну адресу сайту, наприклад https://example.com',
        INVALID_URL: 'Некоректна або локальна/закрита адреса. Введіть публічний домен (напр. example.com).',
        NOT_HTML: 'Ця адреса повертає не HTML-сторінку (наприклад, файл або JSON).',
        TIMEOUT: 'Сайт не відповів за 8 секунд. Можливо, сервер перевантажений або блокує запити.',
        FETCH_FAILED: 'Не вдалося відкрити сайт. Перевірте адресу або чи не блокує ресурс ботів (WAF/Cloudflare).',
      },
      checks: {
        title: { name: 'Тег <title>', ok: 'Оптимальна довжина заголовка (30–65 символів).', fix: 'Додайте унікальний <title> довжиною 30–65 символів із головним ключовим словом на початку.' },
        description: { name: 'Meta Description', ok: 'Оптимальна довжина опису (70–165 символів).', fix: 'Напишіть привабливий <meta name="description"> на 70–165 символів із перевагами та закликом до дії.' },
        h1: { name: 'Заголовок H1', ok: 'На сторінці рівно один H1 — правильна ієрархія.', fix: 'Залиште рівно один тег <h1> на сторінці, що точно описує її головну тему.' },
        canonical: { name: 'Canonical посилання', ok: 'Вказано канонічну адресу сторінки.', fix: 'Додайте <link rel="canonical" href="..."> у <head>, щоб уникнути дублів сторінок у Google.' },
        robots_index: { name: 'Індексація (meta robots)', ok: 'Сторінка відкрита для індексації пошуковиками.', fix: 'Приберіть директиву noindex із <meta name="robots">, якщо сторінка має з’являтися в Google.' },
        robots_txt: { name: 'Файл robots.txt', ok: 'Файл /robots.txt доступний (200 OK).', fix: 'Створіть файл /robots.txt у корені сайту та вкажіть у ньому посилання на Sitemap.' },
        sitemap_xml: { name: 'Карта сайту sitemap.xml', ok: 'Файл /sitemap.xml доступний (200 OK).', fix: 'Згенеруйте /sitemap.xml та додайте його адресу в Google Search Console і robots.txt.' },
        schema_ld: { name: 'Мікророзмітка Schema.org', ok: 'Знайдено структуровані дані JSON-LD.', fix: 'Додайте <script type="application/ld+json"> (Organization, FAQPage або Product) для розширених сніпетів.' },
        og_tags: { name: 'Open Graph (прев’ю соцмереж)', ok: 'Усі 3 базові OG-теги на місці (title, description, image).', fix: 'Додайте og:title, og:description та og:image (1200×630), щоб посилання гарно виглядали в Telegram.' },
        ttfb: { name: 'Час відповіді сервера (TTFB)', ok: 'Сервер відповідає дуже швидко (≤ 350 мс).', fix: 'Увімкніть серверне/CDN-кешування (Cloudflare), оптимізуйте запити до БД або перейдіть на швидший хостинг.' },
        html_size: { name: 'Вага HTML-документа', ok: 'Компактний розмір HTML (≤ 80 КБ).', fix: 'Винесіть великі inline-скрипти, base64-картинки та зайві коментарі в окремі кешовані файли.' },
        compression: { name: 'Стиснення (Brotli / Gzip)', ok: 'Відповідь стискається сучасним алгоритмом.', fix: 'Увімкніть Brotli або Gzip на веб-сервері (Nginx / Apache / Cloudflare) — HTML стане легшим у 3–5 разів.' },
        cache_control: { name: 'Кешування (Cache-Control / ETag)', ok: 'Налаштовано заголовки кешування.', fix: 'Додайте заголовки Cache-Control або ETag для повторних візитів та статики.' },
        blocking_scripts: { name: 'Блокуючі скрипти в <head>', ok: 'Немає синхронних скриптів, що гальмують рендер.', fix: 'Додайте атрибути defer або async тегам <script src="..."> у <head>, або перенесіть їх перед </body>.' },
        modern_images: { name: 'Сучасні формати зображень', ok: 'Більшість зображень у WebP / AVIF / SVG або їх немає.', fix: 'Конвертуйте важкі JPG/PNG у WebP або AVIF (скоротить вагу на 40–70% без втрати якості).' },
        lazy_images: { name: 'Ліниве завантаження (loading="lazy")', ok: 'Зображення використовують відкладене завантаження.', fix: 'Додайте loading="lazy" до зображень нижче першого екрана (крім головного hero-банера).' },
        https: { name: 'Захищене з’єднання HTTPS', ok: 'Сайт працює за протоколом HTTPS.', fix: 'Підключіть безкоштовний SSL-сертифікат (Let’s Encrypt / Cloudflare) і налаштуйте 301-редирект з HTTP.' },
        hsts: { name: 'Заголовок HSTS', ok: 'Strict-Transport-Security увімкнено.', fix: 'Додайте заголовок Strict-Transport-Security: max-age=31536000; includeSubDomains.' },
        x_content_type: { name: 'X-Content-Type-Options', ok: 'Встановлено захист nosniff.', fix: 'Додайте заголовок X-Content-Type-Options: nosniff, щоб захиститись від підміни MIME-типів.' },
        x_frame: { name: 'Захист від клікджекінгу', ok: 'Налаштовано X-Frame-Options або CSP frame-ancestors.', fix: 'Додайте заголовок X-Frame-Options: SAMEORIGIN (або директиву frame-ancestors у CSP).' },
        csp: { name: 'Content-Security-Policy (CSP)', ok: 'Заголовок CSP присутній.', fix: 'Налаштуйте базову політику Content-Security-Policy для захисту від XSS-атак.' },
        referrer_policy: { name: 'Referrer-Policy', ok: 'Політика передачі Referrer налаштована.', fix: 'Додайте заголовок Referrer-Policy: strict-origin-when-cross-origin.' },
        mixed_content: { name: 'Змішаний контент (HTTP в HTTPS)', ok: 'Немає небезпечних http:// підключень.', fix: 'Замініть усі http:// посилання на ресурси (картинки, скрипти, стилі) на https://.' },
        viewport: { name: 'Мобільний Viewport', ok: 'Вказано width=device-width для адаптивності.', fix: 'Додайте <meta name="viewport" content="width=device-width, initial-scale=1.0"> у <head>.' },
        favicon: { name: 'Іконка сайту (Favicon)', ok: 'Фавікон підключено.', fix: 'Додайте <link rel="icon" type="image/svg+xml" href="/favicon.svg"> та PNG 180×180 для Apple.' },
        headings_h2: { name: 'Підзаголовки H2', ok: 'Контент структурований підзаголовками H2.', fix: 'Розбийте текст на логічні блоки з підзаголовками <h2> — так легше читати людям і Google.' },
        word_count: { name: 'Обсяг текстового контенту', ok: 'Достатньо індексованого тексту в HTML.', fix: 'Додайте змістовний текст (250+ слів) прямо в HTML (або SSR/пререндер для React/SPA).' },
        external_links: { name: 'Безпека зовнішніх посилань', ok: 'Усі target="_blank" мають rel="noopener".', fix: 'Додайте rel="noopener noreferrer" до всіх посилань із target="_blank".' },
        html_lang: { name: 'Атрибут мови <html lang>', ok: 'Мова документа вказана явно.', fix: 'Додайте атрибут lang (наприклад, <html lang="uk">) на тег <html>.' },
        img_alt: { name: 'Атрибут alt у зображень', ok: 'Усі зображення мають коректний alt.', fix: 'Заповніть описові атрибути alt="..." на всіх значущих тегах <img>.' },
        landmarks: { name: 'Семантичні блоки HTML5', ok: 'Використано <main>, <header>/<footer/>.', fix: 'Огорніть основний контент у <main>, шапку в <header>, підвал у <footer>.' },
        form_labels: { name: 'Підписи полів форм', ok: 'Усі поля вводу мають підпис або aria-label.', fix: 'Зв’яжіть кожен <input> з <label for="..."> або додайте зрозумілий aria-label.' },
        empty_controls: { name: 'Порожні посилання та кнопки', ok: 'Усі кнопки та посилання мають підпис.', fix: 'Додайте текст або aria-label до кнопок/посилань, що містять лише іконку.' },
      },
    },
    ru: {
      badge: 'WEB TOOLS • WEBSITE AUDIT 1–100',
      title: 'Анализ сайта онлайн — аудит SEO, скорости и безопасности',
      subtitle: 'Введите адрес любого сайта и получите оценку от 1 до 100 по 33 ключевым критериям с конкретными рекомендациями, что исправить в первую очередь.',
      btnCheck: 'Проверить сайт',
      tryLabel: 'Быстрый тест:',
      loaderTitle: 'Выполняется аудит сайта...',
      btnRescan: 'Обновить скан',
      btnCopy: 'Копировать отчёт',
      btnPrint: 'PDF / Печать',
      cacheFresh: 'Свежий скан',
      cacheHit: 'Из кэша ·',
      secShort: 'с назад',
      recsTitle: '🎯 Приоритетные рекомендации',
      serpTitle: '🔎 Вид в поиске Google',
      headersTitle: '🛡️ Заголовки безопасности',
      detailsTitle: '📋 Подробный чек-лист (33 проверки)',
      detailsHint: 'Нажмите на любой пункт, чтобы увидеть пояснение и рекомендацию',
      whyLabel: 'Зачем это нужно:',
      statusLabel: 'Текущий результат:',
      repTitle: '🏆 Репутация и популярность домена',
      repCheckBtn: 'Проверить DR в Ahrefs',
      repAhrefsLbl: 'Ahrefs Domain Rating (DR)',
      repOprLbl: 'OpenPageRank (0–10)',
      repTrancoLbl: 'Глобальный рейтинг Tranco',
      repAhrefsExtLbl: 'Ahrefs Domain Rating (DR)',
      repAhrefsExtVal: 'Проверка на сайте Ahrefs',
      repAhrefsExtSub: 'Бесплатный веб-чекер (откроется в новой вкладке)',
      repTrancoOut: 'Вне топ-1M',
      repTrancoSub: 'Мировой рейтинг популярности домена (по трафику и DNS)',
      repTrancoHitSub: 'Позиция в мире по трафику и DNS',
      repAhrefsRankSub: 'Глобальный ранг Ahrefs:',
      repNoteMissing: 'Автоматический DR от Ahrefs доступен по платной лицензии, поэтому точную оценку ссылок можно открыть напрямую кнопкой выше.',
      repNoteOk: 'Показатели получены из официального Ahrefs API и открытого рейтинга Tranco Top 1M.',
      filterAll: 'Все',
      filterFail: 'Ошибки',
      filterWarn: 'Предупреждения',
      filterPass: 'Пройдено',
      ctaTitle: 'Хотите поднять оценку сайта до 90+?',
      ctaDesc: 'Исправлю техническое SEO, ускорю загрузку, настрою заголовки безопасности и адаптивность — без лишней воды и предоплаты.',
      ctaBtn: '✨ Заказать доработку →',
      ctaHref: '/ru/#contact',
      techTitle: '🧩 Движок, хостинг, DNS и технологии',
      techLabels: {
        cms: 'Движок / CMS',
        hosting: 'Хостинг / CDN / Сервер',
        dns: 'DNS и NS-записи',
        mail: 'Почта (MX) / Защита',
        frameworks: 'Фреймворки и код',
        analytics: 'Аналитика и сервисы',
        custom: 'Самописный / Custom code',
        notDetected: 'Не обнаружено',
        noMx: 'MX-записи отсутствуют',
      },
      modalTitle: 'Заказать доработку сайта',
      modalDesc: 'Оставьте контакт — пришлю короткий план правок и точный бюджет в Telegram или на email.',
      leadNameLbl: 'Ваше имя *',
      leadNamePh: 'Александр',
      leadContactLbl: 'Телефон / Telegram / Email *',
      leadContactPh: '+380..., @username или email',
      leadCommentLbl: 'Комментарий (необязательно)',
      leadCommentPh: 'Например: хочу исправить SEO, скорость и заголовки безопасности...',
      leadSubmit: '🚀 Отправить заявку',
      leadSending: 'Отправляем...',
      leadErrName: 'Укажите ваше имя (минимум 2 символа)',
      leadErrContact: 'Укажите телефон (с +...), @telegram или корректный email',
      leadErrSend: 'Не удалось отправить заявку. Попробуйте ещё раз.',
      leadOkTitle: 'Заявка отправлена!',
      leadOkDesc: 'Я уже получил ваше сообщение вместе со ссылкой на проверенный сайт и его оценкой. Скоро свяжусь с вами.',
      leadDone: 'Закрыть',
      leadSourcePrefix: 'Анализ сайта · /ru/site-audit/',
      steps: ['Подключение к серверу...', 'Замер TTFB и веса HTML...', 'Анализ SEO, метатегов и скриптов...', 'Проверка заголовков безопасности...', 'Формирование рекомендаций...'],
      grades: {
        excellent: 'Отлично',
        good: 'Хорошо',
        needs_work: 'Нужны правки',
        critical: 'Критично',
      },
      cats: {
        seo: 'SEO',
        speed: 'Скорость и код',
        security: 'Безопасность',
        mobile: 'Мобильность / UX',
        a11y: 'Доступность',
      },
      vitals: {
        status: 'HTTP статус',
        ttfb: 'Ответ (TTFB)',
        size: 'Размер HTML',
        compression: 'Сжатие',
      },
      pills: { pass: 'Пройдено', warn: 'Предупреждения', fail: 'Ошибки' },
      sevHigh: 'ВАЖНО',
      sevMed: 'СОВЕТ',
      gainPrefix: '+',
      gainUnit: 'б.',
      fixLabel: 'Что сделать:',
      allGood: '🎉 Критичных замечаний нет — сайт в отличном техническом состоянии!',
      copied: 'Отчёт скопирован в буфер обмена',
      present: 'Настроен',
      missing: 'Отсутствует',
      emptySerpTitle: 'Заголовок <title> отсутствует',
      emptySerpDesc: 'Метаописание <meta name="description"> не найдено — Google соберёт сниппет случайно из текста страницы.',
      metaKeys: { h1: 'Заголовок H1', canonical: 'Canonical', lang: 'Язык (lang)', words: 'Слов на странице', assets: 'Изобр. / JS / CSS', links: 'Ссылки (внутр. / внешн.)', robots: 'robots.txt / sitemap' },
      linksPill: (i, e) => `🔗 ${i} внутр. / ${e} внешн.`,
      errors: {
        EMPTY_URL: 'Введите корректный адрес сайта, например https://example.com',
        INVALID_URL: 'Некорректный или локальный/закрытый адрес. Введите публичный домен (напр. example.com).',
        NOT_HTML: 'Этот адрес возвращает не HTML-страницу (например, файл или JSON).',
        TIMEOUT: 'Сайт не ответил за 8 секунд. Возможно, сервер перегружен или блокирует запросы.',
        FETCH_FAILED: 'Не удалось открыть сайт. Проверьте адрес или блокировку ботов (WAF/Cloudflare).',
      },
      checks: {
        title: { name: 'Тег <title>', ok: 'Оптимальная длина заголовка (30–65 символов).', fix: 'Добавьте уникальный <title> длиной 30–65 символов с главным ключевым словом в начале.' },
        description: { name: 'Meta Description', ok: 'Оптимальная длина описания (70–165 символов).', fix: 'Напишите цепляющий <meta name="description"> на 70–165 символов с выгодой и призывом к действию.' },
        h1: { name: 'Заголовок H1', ok: 'На странице ровно один H1 — правильная иерархия.', fix: 'Оставьте ровно один тег <h1> на странице, точно описывающий её главную тему.' },
        canonical: { name: 'Canonical ссылка', ok: 'Указан канонический адрес страницы.', fix: 'Добавьте <link rel="canonical" href="..."> в <head>, чтобы избежать дублей страниц в Google.' },
        robots_index: { name: 'Индексация (meta robots)', ok: 'Страница открыта для индексации поисковиками.', fix: 'Уберите директиву noindex из <meta name="robots">, если страница должна быть в Google.' },
        robots_txt: { name: 'Файл robots.txt', ok: 'Файл /robots.txt доступен (200 OK).', fix: 'Создайте файл /robots.txt в корне сайта и укажите ссылку на Sitemap.' },
        sitemap_xml: { name: 'Карта сайта sitemap.xml', ok: 'Файл /sitemap.xml доступен (200 OK).', fix: 'Сгенерируйте /sitemap.xml и добавьте его в Google Search Console и robots.txt.' },
        schema_ld: { name: 'Микроразметка Schema.org', ok: 'Найдены структурированные данные JSON-LD.', fix: 'Добавьте <script type="application/ld+json"> (Organization, FAQPage или Product) для расширенных сниппетов.' },
        og_tags: { name: 'Open Graph (превью соцсетей)', ok: 'Все 3 базовых OG-тега на месте (title, description, image).', fix: 'Добавьте og:title, og:description и og:image (1200×630), чтобы ссылки красиво открывались в Telegram.' },
        ttfb: { name: 'Время ответа сервера (TTFB)', ok: 'Сервер отвечает очень быстро (≤ 350 мс).', fix: 'Включите серверное/CDN-кэширование (Cloudflare), оптимизируйте запросы к БД или хостинг.' },
        html_size: { name: 'Вес HTML-документа', ok: 'Компактный размер HTML (≤ 80 КБ).', fix: 'Вынесите крупные inline-скрипты, base64-картинки и лишние комментарии в отдельные кэшируемые файлы.' },
        compression: { name: 'Сжатие (Brotli / Gzip)', ok: 'Ответ сжимается современным алгоритмом.', fix: 'Включите Brotli или Gzip на веб-сервере (Nginx / Apache / Cloudflare) — HTML станет легче в 3–5 раз.' },
        cache_control: { name: 'Кэширование (Cache-Control / ETag)', ok: 'Заголовки кэширования настроены.', fix: 'Добавьте заголовки Cache-Control или ETag для повторных визитов и статики.' },
        blocking_scripts: { name: 'Блокирующие скрипты в <head>', ok: 'Нет синхронных скриптов, тормозящих рендер.', fix: 'Добавьте атрибуты defer или async тегам <script src="..."> в <head>, или перенесите их перед </body>.' },
        modern_images: { name: 'Современные форматы картинок', ok: 'Большинство картинок в WebP / AVIF / SVG или их нет.', fix: 'Конвертируйте тяжёлые JPG/PNG в WebP или AVIF (экономия веса 40–70% без потери качества).' },
        lazy_images: { name: 'Ленивая загрузка (loading="lazy")', ok: 'Картинки используют отложенную загрузку.', fix: 'Добавьте loading="lazy" изображениям ниже первого экрана (кроме главного hero-баннера).' },
        https: { name: 'Защищённое соединение HTTPS', ok: 'Сайт работает по протоколу HTTPS.', fix: 'Подключите бесплатный SSL (Let’s Encrypt / Cloudflare) и настройте 301-редирект с HTTP.' },
        hsts: { name: 'Заголовок HSTS', ok: 'Strict-Transport-Security включён.', fix: 'Добавьте заголовок Strict-Transport-Security: max-age=31536000; includeSubDomains.' },
        x_content_type: { name: 'X-Content-Type-Options', ok: 'Установлена защита nosniff.', fix: 'Добавьте заголовок X-Content-Type-Options: nosniff для защиты от подмены MIME-типов.' },
        x_frame: { name: 'Защита от кликджекинга', ok: 'Настроен X-Frame-Options или CSP frame-ancestors.', fix: 'Добавьте заголовок X-Frame-Options: SAMEORIGIN (или директиву frame-ancestors в CSP).' },
        csp: { name: 'Content-Security-Policy (CSP)', ok: 'Заголовок CSP присутствует.', fix: 'Настройте базовую политику Content-Security-Policy для защиты от XSS-атак.' },
        referrer_policy: { name: 'Referrer-Policy', ok: 'Политика передачи Referrer настроена.', fix: 'Добавьте заголовок Referrer-Policy: strict-origin-when-cross-origin.' },
        mixed_content: { name: 'Смешанный контент (HTTP в HTTPS)', ok: 'Нет небезопасных http:// подключений.', fix: 'Замените все http:// ссылки на ресурсы (картинки, скрипты, стили) на https://.' },
        viewport: { name: 'Мобильный Viewport', ok: 'Указан width=device-width для адаптивности.', fix: 'Добавьте <meta name="viewport" content="width=device-width, initial-scale=1.0"> в <head>.' },
        favicon: { name: 'Иконка сайта (Favicon)', ok: 'Фавикон подключён.', fix: 'Добавьте <link rel="icon" type="image/svg+xml" href="/favicon.svg"> и PNG 180×180 для Apple.' },
        headings_h2: { name: 'Подзаголовки H2', ok: 'Контент структурирован подзаголовками H2.', fix: 'Разбейте текст на логические блоки с подзаголовками <h2> — так проще читать людям и Google.' },
        word_count: { name: 'Объём текстового контента', ok: 'Достаточно индексируемого текста в HTML.', fix: 'Добавьте содержательный текст (250+ слов) прямо в HTML (или SSR/пререндер для React/SPA).' },
        external_links: { name: 'Безопасность внешних ссылок', ok: 'Все target="_blank" имеют rel="noopener".', fix: 'Добавьте rel="noopener noreferrer" ко всем ссылкам с target="_blank".' },
        html_lang: { name: 'Атрибут языка <html lang>', ok: 'Язык документа указан явно.', fix: 'Добавьте атрибут lang (например, <html lang="ru">) на тег <html>.' },
        img_alt: { name: 'Атрибут alt у изображений', ok: 'Все изображения имеют корректный alt.', fix: 'Заполните описательные атрибуты alt="..." на всех значимых тегах <img>.' },
        landmarks: { name: 'Семантические блоки HTML5', ok: 'Используются <main>, <header>/<footer>.', fix: 'Оберните основной контент в <main>, шапку в <header>, подвал в <footer>.' },
        form_labels: { name: 'Подписи полей форм', ok: 'Все поля ввода имеют подпись или aria-label.', fix: 'Свяжите каждый <input> с <label for="..."> или добавьте понятный aria-label.' },
        empty_controls: { name: 'Пустые ссылки и кнопки', ok: 'Все кнопки и ссылки имеют подпись.', fix: 'Добавьте текст или aria-label кнопкам/ссылкам, состоящим только из иконки.' },
      },
    },
    en: {
      badge: 'WEB TOOLS • WEBSITE AUDIT 1–100',
      title: 'Online Website Audit — SEO, Speed & Security Score',
      subtitle: 'Enter any website URL to get a 1–100 score across 33 technical criteria with concrete, prioritized recommendations on what to fix first.',
      btnCheck: 'Audit Website',
      tryLabel: 'Quick test:',
      loaderTitle: 'Running website audit...',
      btnRescan: 'Rescan',
      btnCopy: 'Copy report',
      btnPrint: 'PDF / Print',
      cacheFresh: 'Fresh scan',
      cacheHit: 'Cached ·',
      secShort: 's ago',
      recsTitle: '🎯 Priority Recommendations',
      serpTitle: '🔎 Google Search Preview',
      headersTitle: '🛡️ Security Headers',
      detailsTitle: '📋 Detailed Checklist (33 checks)',
      detailsHint: 'Click any item to expand a plain-language explanation and tip',
      whyLabel: 'Why it matters:',
      statusLabel: 'Current result:',
      repTitle: '🏆 Domain Reputation & Popularity',
      repCheckBtn: 'Check DR on Ahrefs',
      repAhrefsLbl: 'Ahrefs Domain Rating (DR)',
      repOprLbl: 'OpenPageRank (0–10)',
      repTrancoLbl: 'Tranco Global Rank',
      repAhrefsExtLbl: 'Ahrefs Domain Rating (DR)',
      repAhrefsExtVal: 'Check directly on Ahrefs',
      repAhrefsExtSub: 'Free web checker (opens in a new tab)',
      repTrancoOut: 'Outside Top 1M',
      repTrancoSub: 'Public global popularity rank (traffic & DNS)',
      repTrancoHitSub: 'Global popularity rank (traffic & DNS)',
      repAhrefsRankSub: 'Ahrefs Rank:',
      repNoteMissing: 'Live Ahrefs DR API requires a paid plan, so you can open the exact backlink rating directly with the button above.',
      repNoteOk: 'Fetched from official Ahrefs API and the public Tranco Top 1M list.',
      filterAll: 'All',
      filterFail: 'Errors',
      filterWarn: 'Warnings',
      filterPass: 'Passed',
      ctaTitle: 'Want to raise your site score to 90+?',
      ctaDesc: 'I will fix technical SEO, speed up load times, harden security headers, and polish mobile UX — pay after delivery.',
      ctaBtn: '✨ Order Optimization →',
      ctaHref: '/en/#contact',
      techTitle: '🧩 Engine, Hosting, DNS & Tech Stack',
      techLabels: {
        cms: 'CMS / Engine',
        hosting: 'Hosting / CDN / Server',
        dns: 'DNS & Nameservers',
        mail: 'Mail (MX) / Auth',
        frameworks: 'Frameworks & Code',
        analytics: 'Analytics & Widgets',
        custom: 'Custom / Hand-coded',
        notDetected: 'None detected',
        noMx: 'No MX records found',
      },
      modalTitle: 'Order Website Optimization',
      modalDesc: 'Leave your contact — I will send a concise fix plan and quote via Telegram or email.',
      leadNameLbl: 'Your name *',
      leadNamePh: 'Alex',
      leadContactLbl: 'Phone / Telegram / Email *',
      leadContactPh: '+380..., @username or email',
      leadCommentLbl: 'Comment (optional)',
      leadCommentPh: 'E.g. improve SEO, speed, and security headers...',
      leadSubmit: '🚀 Send Request',
      leadSending: 'Sending...',
      leadErrName: 'Please enter your name (at least 2 characters)',
      leadErrContact: 'Enter a phone (+...), @telegram, or valid email',
      leadErrSend: 'Failed to send request. Please try again.',
      leadOkTitle: 'Request sent!',
      leadOkDesc: 'I received your request along with the audited website URL and score. I will get back to you shortly.',
      leadDone: 'Close',
      leadSourcePrefix: 'Website Audit · /en/site-audit/',
      steps: ['Connecting to server...', 'Measuring TTFB & HTML size...', 'Analyzing SEO, meta tags & scripts...', 'Checking security headers...', 'Building recommendations...'],
      grades: {
        excellent: 'Excellent',
        good: 'Good',
        needs_work: 'Needs work',
        critical: 'Critical',
      },
      cats: {
        seo: 'SEO',
        speed: 'Speed & Code',
        security: 'Security',
        mobile: 'Mobile / UX',
        a11y: 'Accessibility',
      },
      vitals: {
        status: 'HTTP Status',
        ttfb: 'Response (TTFB)',
        size: 'HTML Size',
        compression: 'Compression',
      },
      pills: { pass: 'Passed', warn: 'Warnings', fail: 'Errors' },
      sevHigh: 'HIGH',
      sevMed: 'TIP',
      gainPrefix: '+',
      gainUnit: 'pts',
      fixLabel: 'How to fix:',
      allGood: '🎉 No major issues detected — your site is in great technical shape!',
      copied: 'Report copied to clipboard',
      present: 'Enabled',
      missing: 'Missing',
      emptySerpTitle: 'Missing <title> tag',
      emptySerpDesc: 'No <meta name="description"> found — Google will build a snippet from arbitrary page text.',
      metaKeys: { h1: 'H1 heading', canonical: 'Canonical', lang: 'Language (lang)', words: 'Words in HTML', assets: 'Images / JS / CSS', links: 'Links (internal / external)', robots: 'robots.txt / sitemap' },
      linksPill: (i, e) => `🔗 ${i} int / ${e} ext`,
      errors: {
        EMPTY_URL: 'Please enter a valid website URL such as https://example.com',
        INVALID_URL: 'Invalid or private/local address. Please enter a public domain (e.g. example.com).',
        NOT_HTML: 'This URL did not return an HTML page (e.g. a file or JSON API).',
        TIMEOUT: 'The server did not respond within 8 seconds. It may be overloaded or blocking requests.',
        FETCH_FAILED: 'Unable to reach the site. Check the URL or WAF/Cloudflare bot protection.',
      },
      checks: {
        title: { name: '<title> tag', ok: 'Optimal title length (30–65 characters).', fix: 'Add a unique <title> between 30–65 characters with the primary keyword up front.' },
        description: { name: 'Meta Description', ok: 'Optimal description length (70–165 characters).', fix: 'Write a compelling <meta name="description"> (70–165 chars) with a clear call to action.' },
        h1: { name: 'H1 Heading', ok: 'Exactly one H1 heading found on the page.', fix: 'Keep exactly one <h1> tag describing the page main topic.' },
        canonical: { name: 'Canonical URL', ok: 'Canonical link is properly defined.', fix: 'Add <link rel="canonical" href="..."> in <head> to prevent duplicate URLs.' },
        robots_index: { name: 'Indexability (meta robots)', ok: 'Page is open for search engine indexing.', fix: 'Remove noindex from <meta name="robots"> if this page should rank on Google.' },
        robots_txt: { name: 'robots.txt file', ok: '/robots.txt is reachable (200 OK).', fix: 'Create /robots.txt in the site root and include your Sitemap URL.' },
        sitemap_xml: { name: 'sitemap.xml file', ok: '/sitemap.xml is reachable (200 OK).', fix: 'Generate /sitemap.xml and submit it in Google Search Console & robots.txt.' },
        schema_ld: { name: 'Schema.org Markup', ok: 'Structured JSON-LD data detected.', fix: 'Add <script type="application/ld+json"> (Organization, FAQPage, or Product) for rich snippets.' },
        og_tags: { name: 'Open Graph Tags', ok: 'All 3 core OG tags present (title, description, image).', fix: 'Add og:title, og:description, and og:image (1200×630) for rich link previews.' },
        ttfb: { name: 'Server Response (TTFB)', ok: 'Very fast server response (≤ 350 ms).', fix: 'Enable CDN/edge caching (Cloudflare), optimize DB queries, or upgrade hosting.' },
        html_size: { name: 'HTML Payload Size', ok: 'Lean HTML document size (≤ 80 KB).', fix: 'Move large inline scripts, base64 images, and extra comments into cached assets.' },
        compression: { name: 'Compression (Brotli / Gzip)', ok: 'Modern response compression is active.', fix: 'Enable Brotli or Gzip on your server/CDN to shrink HTML by 3–5×.' },
        cache_control: { name: 'Caching Headers', ok: 'Cache-Control or ETag header detected.', fix: 'Add Cache-Control or ETag headers to speed up repeat visits.' },
        blocking_scripts: { name: 'Render-Blocking Scripts', ok: 'No blocking scripts found in <head>.', fix: 'Add defer or async to <script src="..."> tags in <head>, or move them before </body>.' },
        modern_images: { name: 'Modern Image Formats', ok: 'Most images use WebP / AVIF / SVG (or none present).', fix: 'Convert heavy JPG/PNG assets to WebP or AVIF to cut file sizes by 40–70%.' },
        lazy_images: { name: 'Lazy Loading', ok: 'Images properly use loading="lazy".', fix: 'Add loading="lazy" to below-the-fold images (keep the hero image eager).' },
        https: { name: 'HTTPS Encryption', ok: 'Site is served over HTTPS.', fix: 'Install a free SSL certificate (Let’s Encrypt / Cloudflare) and redirect HTTP to HTTPS.' },
        hsts: { name: 'HSTS Header', ok: 'Strict-Transport-Security is enabled.', fix: 'Add Strict-Transport-Security: max-age=31536000; includeSubDomains.' },
        x_content_type: { name: 'X-Content-Type-Options', ok: 'nosniff protection is enabled.', fix: 'Add X-Content-Type-Options: nosniff to prevent MIME sniffing.' },
        x_frame: { name: 'Clickjacking Protection', ok: 'X-Frame-Options or CSP frame-ancestors is set.', fix: 'Add X-Frame-Options: SAMEORIGIN or CSP frame-ancestors.' },
        csp: { name: 'Content-Security-Policy (CSP)', ok: 'CSP header is present.', fix: 'Configure a baseline Content-Security-Policy header against XSS.' },
        referrer_policy: { name: 'Referrer-Policy', ok: 'Referrer-Policy header is configured.', fix: 'Add Referrer-Policy: strict-origin-when-cross-origin.' },
        mixed_content: { name: 'Mixed Content (HTTP on HTTPS)', ok: 'No insecure http:// subresources found.', fix: 'Upgrade all http:// asset URLs (images, scripts, CSS) to https://.' },
        viewport: { name: 'Mobile Viewport', ok: 'width=device-width viewport is configured.', fix: 'Add <meta name="viewport" content="width=device-width, initial-scale=1.0"> to <head>.' },
        favicon: { name: 'Favicon', ok: 'Favicon link detected.', fix: 'Add <link rel="icon" type="image/svg+xml" href="/favicon.svg"> and an Apple touch icon.' },
        headings_h2: { name: 'H2 Subheadings', ok: 'Content is organized with H2 subheadings.', fix: 'Break sections with <h2> headings for readability and SEO.' },
        word_count: { name: 'HTML Word Count', ok: 'Sufficient indexable content found in HTML.', fix: 'Include meaningful copy (250+ words) in server-rendered HTML.' },
        external_links: { name: 'External Link Safety', ok: 'All target="_blank" links include rel="noopener".', fix: 'Add rel="noopener noreferrer" to links opening in a new tab.' },
        html_lang: { name: '<html lang> Attribute', ok: 'Document language is explicitly declared.', fix: 'Set the lang attribute on <html> (e.g. <html lang="en">).' },
        img_alt: { name: 'Image alt Attributes', ok: 'All images include proper alt text.', fix: 'Add descriptive alt="..." attributes to every meaningful <img>.' },
        landmarks: { name: 'HTML5 Landmarks', ok: 'Uses semantic <main> and <header>/<footer>.', fix: 'Wrap primary content in <main>, navigation in <header>, and bottom links in <footer>.' },
        form_labels: { name: 'Form Input Labels', ok: 'All inputs have labels or aria-label.', fix: 'Pair every <input> with a <label for="..."> or clear aria-label.' },
        empty_controls: { name: 'Empty Links & Buttons', ok: 'All interactive controls have accessible names.', fix: 'Add visible text or aria-label to icon-only links and buttons.' },
      },
    },
  };

  const CHECK_WHY = {
    uk: {
      title: 'Головний заголовок сторінки у вкладці браузера та видачі Google. Сильно впливає на позиції в пошуку та CTR — за ним користувач вирішує, чи натиснути на посилання.',
      description: 'Короткий опис під заголовком у Google. Не впливає на ранжування напряму, але суттєво підвищує клікабельність (CTR), якщо містить переваги й заклик до дії.',
      h1: 'Головний заголовок усередині самої сторінки. Повинен бути рівно один, щоб пошуковики й читачі одразу розуміли основну тему сторінки.',
      canonical: 'Вказує Google, яка версія URL є основною (наприклад, без UTM-міток або дублів зі слешем). Рятує від розмивання ваги сторінки.',
      robots_index: 'Метатег robots керує індексацією. Якщо там випадково залишився noindex, сторінка повністю випаде з пошуку Google.',
      robots_txt: 'Файл інструкцій для пошукових ботів: вказує, які службові розділи не сканувати, і дає пряме посилання на sitemap.xml.',
      sitemap_xml: 'XML-карта всіх важливих сторінок сайту. Допомагає Google швидше знаходити й індексувати нові або оновлені сторінки.',
      schema_ld: 'Структуровані дані JSON-LD пояснюють пошуковику тип контенту (компанія, товар, FAQ, відгуки) і дають шанс на розширені сніпети.',
      og_tags: 'Теги Open Graph формують красиве прев’ю (заголовок, опис і картинку), коли посилання на сайт надсилають у Telegram, Viber або соцмережах.',
      ttfb: 'Time To First Byte — час, за який сервер починає віддавати HTML. Чим менший TTFB (ідеально ≤ 350 мс), тим швидше користувач бачить сайт і тим вищий бал Core Web Vitals.',
      html_size: 'Легкий HTML швидше завантажується і парситься на слабких смартфонах. Важкий документ зазвичай означає зайві inline-скрипти або base64-картинки.',
      compression: 'Алгоритми Brotli або Gzip стискають HTML/CSS/JS перед відправленням у 3–5 разів, суттєво прискорюючи завантаження на мобільному інтернеті.',
      cache_control: 'Заголовки Cache-Control / ETag дозволяють браузеру й CDN зберігати ресурси локально, щоб повторні переходи відкривалися миттєво.',
      blocking_scripts: 'Звичайні <script src="..."> у <head> без defer/async зупиняють відмальовування сторінки, доки скрипт не завантажиться й не виконається.',
      modern_images: 'Формати WebP та AVIF важать на 40–70% менше за JPG/PNG при тій самій якості, що помітно покращує швидкість і LCP.',
      lazy_images: 'Атрибут loading="lazy" відкладає завантаження картинок нижче першого екрана, доки користувач до них не прокрутить.',
      https: 'Шифрування TLS/SSL захищає дані відвідувачів, обов’язкове для платіжних форм і є базовим фактором довіри та ранжування Google.',
      hsts: 'Strict-Transport-Security змушує браузер завжди відкривати сайт лише по HTTPS і захищає від атак пониження протоколу (SSL strip).',
      x_content_type: 'Забороняє браузеру «вгадувати» тип файлу (nosniff), захищаючи від виконання підроблених скриптів під виглядом картинки або тексту.',
      x_frame: 'Блокує вбудовування сайту в чужий <iframe>, захищаючи користувачів від прихованих підмінних кліків (клікджекінгу).',
      csp: 'Content-Security-Policy визначає, з яких джерел дозволено завантажувати скрипти та стилі — головний бар’єр проти XSS-ін’єкцій.',
      referrer_policy: 'Обмежує передачу повної адреси сторінки (з токенами чи параметрами) стороннім сайтам при переході за зовнішнім посиланням.',
      mixed_content: 'Якщо HTTPS-сторінка підтягує картинки чи скрипти по http://, браузер показує попередження про небезпечне з’єднання або блокує ресурси.',
      viewport: 'Без метатега viewport width=device-width телефон масштабує десктопну версію як дрібний текст, і сайт провалює тест мобільної зручності.',
      favicon: 'Маленька іконка у вкладках браузера, закладках і видачі Google. Підвищує впізнаваність бренду серед відкритих вкладок.',
      headings_h2: 'Підзаголовки H2 ділять текст на логічні блоки: відвідувачам легше сканувати сторінку очима, а пошуковику — розуміти структуру.',
      word_count: 'Якщо у вихідному HTML майже немає тексту (наприклад, порожній SPA-контейнер), пошукові боти гірше розуміють релевантність сторінки.',
      external_links: 'Посилання target="_blank" без rel="noopener" раніше дозволяли відкритій вкладці керувати вихідною сторінкою. Додавання rel="noopener noreferrer" прибирає ризик.',
      html_lang: 'Атрибут lang на <html> допомагає скрінрідерам читати текст правильною вимовою, а пошуковикам — точно визначати мову сторінки.',
      img_alt: 'Текст alt описує зображення для незрячих користувачів, показується при помилці завантаження і допомагає індексації в Google Images.',
      landmarks: 'Семантичні теги <header>, <main>, <footer> структурують макет для програм читання з екрана та спрощують навігацію з клавіатури.',
      form_labels: 'Підпис <label> або aria-label пояснює, що саме вводити в поле (навіть після заповнення), і необхідний для доступності форм.',
      empty_controls: 'Кнопки та посилання лише з іконкою без тексту або aria-label невидимі для скрінрідерів і незрозумілі під час автоматичного тестування.',
    },
    ru: {
      title: 'Главный заголовок страницы во вкладке браузера и выдаче Google. Сильно влияет на позиции в поиске и CTR — по нему пользователь решает, кликать ли на сайт.',
      description: 'Краткое описание под заголовком в Google. Напрямую на ранжирование не влияет, но заметно повышает кликабельность (CTR), если содержит выгоду и призыв к действию.',
      h1: 'Главный заголовок внутри самой страницы. Должен быть ровно один, чтобы поисковики и посетители сразу понимали основную тему.',
      canonical: 'Указывает Google, какая версия URL является основной (без UTM-меток и дублей со слешем). Защищает от размывания веса страницы.',
      robots_index: 'Метатег robots управляет индексацией. Если там случайно остался noindex, страница полностью исчезнет из поиска Google.',
      robots_txt: 'Файл инструкций для поисковых ботов: закрывает служебные разделы от сканирования и указывает путь к sitemap.xml.',
      sitemap_xml: 'XML-карта всех важных страниц сайта. Помогает Google быстрее находить и индексировать новые и обновлённые страницы.',
      schema_ld: 'Структурированные данные JSON-LD объясняют поисковику тип контента (компания, товар, FAQ, отзывы) и открывают расширенные сниппеты.',
      og_tags: 'Теги Open Graph формируют красивое превью (заголовок, описание и картинку) при отправке ссылки в Telegram, Viber и соцсети.',
      ttfb: 'Time To First Byte — время, за которое сервер начинает отдавать HTML. Чем ниже TTFB (идеально ≤ 350 мс), тем быстрее открывается сайт и лучше Core Web Vitals.',
      html_size: 'Компактный HTML быстрее скачивается и разбирается на слабых смартфонах. Большой вес обычно означает лишние inline-скрипты или base64-картинки.',
      compression: 'Сжатие Brotli или Gzip уменьшает HTML/CSS/JS в 3–5 раз при передаче, ускоряя загрузку на мобильной сети.',
      cache_control: 'Заголовки Cache-Control / ETag позволяют браузеру и CDN кэшировать ответы, чтобы повторные переходы открывались мгновенно.',
      blocking_scripts: 'Обычные <script src="..."> в <head> без defer/async останавливают отрисовку страницы, пока скрипт не скачается и не выполнится.',
      modern_images: 'Форматы WebP и AVIF весят на 40–70% меньше JPG/PNG при том же качестве, что сильно ускоряет загрузку и улучшает LCP.',
      lazy_images: 'Атрибут loading="lazy" откладывает загрузку картинок ниже первого экрана до момента прокрутки.',
      https: 'Шифрование TLS/SSL защищает данные посетителей, необходимо для форм и является базовым фактором доверия и ранжирования Google.',
      hsts: 'Strict-Transport-Security заставляет браузер всегда открывать сайт только по HTTPS и защищает от понижения протокола (SSL strip).',
      x_content_type: 'Запрещает браузеру «угадывать» MIME-тип (nosniff), защищая от запуска скриптов, замаскированных под картинки или текст.',
      x_frame: 'Блокирует встраивание сайта в чужой <iframe>, защищая пользователей от подмены кликов (кликджекинга).',
      csp: 'Content-Security-Policy задаёт разрешённые источники скриптов и стилей — основной барьер против XSS-атак.',
      referrer_policy: 'Ограничивает передачу полного URL (с параметрами или токенами) сторонним ресурсам при переходе по внешней ссылке.',
      mixed_content: 'Если HTTPS-страница загружает ресурсы по http://, браузер помечает соединение как небезопасное или блокирует такие файлы.',
      viewport: 'Без метатега viewport width=device-width мобильный браузер уменьшает десктопную версию целиком, и сайт теряет мобильное удобство.',
      favicon: 'Иконка сайта во вкладках, закладках и выдаче Google. Помогает пользователям быстрее узнавать бренд.',
      headings_h2: 'Подзаголовки H2 структурируют текст: посетителям легче пробежать страницу глазами, а поисковику — понять разделы.',
      word_count: 'Если в исходном HTML почти нет текста (например, пустой SPA-контейнер), поисковым ботам сложнее понять релевантность страницы.',
      external_links: 'Ссылки target="_blank" без rel="noopener" несут риск доступа новой вкладки к исходной странице. Добавьте rel="noopener noreferrer".',
      html_lang: 'Атрибут lang на <html> помогает скринридерам выбирать правильное произношение, а поисковикам — точно определять язык.',
      img_alt: 'Текст alt описывает картинку для незрячих, показывается при сбое загрузки и помогает продвижению в Google Images.',
      landmarks: 'Семантические блоки <header>, <main>, <footer> помогают программам чтения с экрана и навигации с клавиатуры.',
      form_labels: 'Подпись <label> или aria-label объясняет назначение поля (даже после ввода текста) и важна для доступности форм.',
      empty_controls: 'Кнопки и ссылки только с иконкой без текста или aria-label непонятны для скринридеров и ухудшают доступность.',
    },
    en: {
      title: 'The main page title shown in browser tabs and Google results. Strongly impacts rankings and click-through rate (CTR).',
      description: 'The short summary below your title in Google. Does not directly rank pages, but improves CTR when written with clear value and a call to action.',
      h1: 'The primary on-page heading. Keep exactly one <h1> so readers and search engines instantly know the page topic.',
      canonical: 'Tells Google which URL is the master copy (avoiding duplicate content from UTM tags or trailing slashes).',
      robots_index: 'Controls search engine indexing. Leaving noindex by accident removes the page completely from Google.',
      robots_txt: 'Gives crawling rules to bots, keeps admin paths out of crawl budget, and points bots to sitemap.xml.',
      sitemap_xml: 'An XML index of your key URLs so search engines discover new and updated pages faster.',
      schema_ld: 'JSON-LD structured data tells search engines what your page represents (business, product, FAQ) and enables rich snippets.',
      og_tags: 'Open Graph tags generate rich previews (title, description, image) when links are shared on Telegram, Slack, or social feeds.',
      ttfb: 'Time To First Byte measures how fast your server starts sending HTML. Under 350 ms feels snappy and boosts Core Web Vitals.',
      html_size: 'Lean HTML downloads and parses faster on budget phones. Bloated HTML usually hides inline scripts or base64 images.',
      compression: 'Brotli or Gzip shrinks text assets by 3–5× over the wire, dramatically speeding up mobile page loads.',
      cache_control: 'Cache-Control / ETag headers let browsers and CDNs reuse cached responses for instant repeat visits.',
      blocking_scripts: 'Synchronous <script src="..."> tags in <head> without defer/async stall rendering until download and execution finish.',
      modern_images: 'WebP and AVIF files are 40–70% smaller than JPG/PNG at equal visual quality, improving speed and LCP.',
      lazy_images: 'loading="lazy" defers below-the-fold images until users scroll near them, saving initial bandwidth.',
      https: 'TLS/SSL encryption protects visitor data, enables modern browser APIs, and is a baseline Google trust signal.',
      hsts: 'Strict-Transport-Security forces HTTPS on repeat visits and blocks SSL-stripping downgrade attacks.',
      x_content_type: 'Stops browsers from MIME-sniffing files (nosniff), preventing disguised scripts from executing.',
      x_frame: 'Blocks embedding your site inside third-party <iframe> tags to protect visitors from clickjacking.',
      csp: 'Content-Security-Policy restricts allowed script/style origins — your strongest HTTP defense against XSS.',
      referrer_policy: 'Limits leaking full page URLs (including query parameters or tokens) to third-party destinations.',
      mixed_content: 'Loading http:// assets on an https:// page triggers browser warnings or blocked resources.',
      viewport: 'Without width=device-width, phones shrink the desktop layout to tiny unreadable text.',
      favicon: 'The tiny brand icon in browser tabs, bookmarks, and search results that boosts recognition.',
      headings_h2: 'H2 subheadings organize content into scannable sections for both human readers and search engines.',
      word_count: 'Pages with very little text in raw HTML (e.g. client-only SPAs) are harder for bots to understand and rank.',
      external_links: 'Adding rel="noopener noreferrer" to target="_blank" links prevents tab-napping and referrer leaks.',
      html_lang: 'Declaring lang on <html> helps screen readers pick the right pronunciation and aids search localization.',
      img_alt: 'Alt text describes images for assistive tech, displays when images fail, and boosts Google Images visibility.',
      landmarks: 'Semantic <header>, <main>, and <footer> elements help screen readers jump cleanly across page sections.',
      form_labels: 'Explicit <label> or aria-label text tells everyone what to enter even after typing begins.',
      empty_controls: 'Icon-only buttons and links without text or aria-label are invisible to screen readers.',
    },
  };

  function detectLang() {
    const p = (window.location.pathname || '').toLowerCase();
    if (p === '/ru' || p.startsWith('/ru/')) return 'ru';
    if (p === '/en' || p.startsWith('/en/')) return 'en';
    return 'uk';
  }

  const lang = detectLang();
  const dict = I18N[lang] || I18N.uk;

  function setText(id, val) {
    const el = document.getElementById(id);
    if (el && val != null) el.textContent = val;
  }

  function escapeHtml(s) {
    return String(s ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function applyI18n() {
    setText('i18nBadge', dict.badge);
    setText('i18nTitle', dict.title);
    setText('i18nSubtitle', dict.subtitle);
    setText('i18nBtnCheck', dict.btnCheck);
    setText('i18nTryLabel', dict.tryLabel);
    setText('i18nLoaderTitle', dict.loaderTitle);
    setText('i18nBtnRescan', dict.btnRescan);
    setText('i18nBtnCopy', dict.btnCopy);
    setText('i18nBtnPrint', dict.btnPrint);
    setText('i18nRecsTitle', dict.recsTitle);
    setText('i18nSerpTitle', dict.serpTitle);
    setText('i18nHeadersTitle', dict.headersTitle);
    setText('i18nDetailsTitle', dict.detailsTitle);
    setText('i18nDetailsHint', dict.detailsHint);
    setText('i18nRepTitle', dict.repTitle);
    setText('i18nRepCheckBtn', dict.repCheckBtn);
    setText('i18nFilterAll', dict.filterAll);
    setText('i18nFilterFail', dict.filterFail);
    setText('i18nFilterWarn', dict.filterWarn);
    setText('i18nFilterPass', dict.filterPass);
    setText('i18nCtaTitle', dict.ctaTitle);
    setText('i18nCtaDesc', dict.ctaDesc);
    setText('i18nCtaBtn', dict.ctaBtn);
    setText('i18nTechTitle', dict.techTitle);
    setText('i18nModalTitle', dict.modalTitle);
    setText('i18nModalDesc', dict.modalDesc);
    setText('i18nLeadNameLbl', dict.leadNameLbl);
    setText('i18nLeadContactLbl', dict.leadContactLbl);
    setText('i18nLeadCommentLbl', dict.leadCommentLbl);
    setText('i18nLeadSubmit', dict.leadSubmit);
    setText('i18nLeadOkTitle', dict.leadOkTitle);
    setText('i18nLeadOkDesc', dict.leadOkDesc);
    setText('i18nLeadDone', dict.leadDone);
    const nEl = document.getElementById('leadName'); if (nEl) nEl.placeholder = dict.leadNamePh;
    const cEl = document.getElementById('leadContact'); if (cEl) cEl.placeholder = dict.leadContactPh;
    const mEl = document.getElementById('leadComment'); if (mEl) mEl.placeholder = dict.leadCommentPh;
    const brandLogo = document.querySelector('.brand-logo');
    if (brandLogo) brandLogo.setAttribute('href', lang === 'uk' ? '/' : `/${lang}/`);
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('auditToast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('is-open');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-open'), 2400);
  }

  function gradeColor(pctOrScore) {
    if (pctOrScore >= 90) return '#22c55e';
    if (pctOrScore >= 70) return '#22d3ee';
    if (pctOrScore >= 45) return '#f59e0b';
    return '#ef4444';
  }

  let lastReport = null;
  let activeFilter = 'all';
  let loaderTimer = null;

  function renderDetails() {
    const listEl = document.getElementById('detailsList');
    if (!listEl || !lastReport) return;
    const whyMap = CHECK_WHY[lang] || CHECK_WHY.uk;
    const html = lastReport.categories.map((cat) => {
      const checks = cat.checks.filter((c) => activeFilter === 'all' || c.status === activeFilter);
      if (!checks.length) return '';
      const rows = checks.map((c) => {
        const meta = dict.checks[c.id] || { name: c.id, ok: '', fix: '' };
        const icon = c.status === 'pass' ? '✅' : (c.status === 'warn' ? '⚠️' : '❌');
        const note = c.status === 'pass' ? meta.ok : meta.fix;
        const ptsColor = c.status === 'pass' ? '#86efac' : (c.status === 'warn' ? '#fcd34d' : '#fca5a5');
        const whyText = whyMap[c.id] || '';
        const detailAction = c.status === 'pass'
          ? `<strong>${escapeHtml(dict.statusLabel)}</strong> ${escapeHtml(meta.ok)} (${escapeHtml(String(c.value || 'OK'))})`
          : `<strong>${escapeHtml(dict.fixLabel)}</strong> ${escapeHtml(meta.fix)}`;
        return `
          <div class="check-item" data-check-item="${escapeHtml(c.id)}">
            <div class="check-row" role="button" tabindex="0" aria-expanded="false">
              <span class="check-icon" aria-hidden="true">${icon}</span>
              <div>
                <div class="check-main-title">${escapeHtml(meta.name)}</div>
                <div class="check-main-note">${escapeHtml(note)}</div>
              </div>
              <span class="check-val">${escapeHtml(c.value)}</span>
              <span class="check-pts" style="color:${ptsColor}">${c.points}/${c.maxPoints}</span>
              <span class="check-chevron" aria-hidden="true">▾</span>
            </div>
            <div class="check-detail" hidden>
              ${whyText ? `<div class="check-detail-row"><strong>${escapeHtml(dict.whyLabel)}</strong> ${escapeHtml(whyText)}</div>` : ''}
              <div class="check-detail-row check-detail-fix">${detailAction}</div>
            </div>
          </div>
        `;
      }).join('');
      return `
        <div class="cat-detail-block" id="cat-block-${escapeHtml(cat.id)}">
          <div class="cat-detail-head">
            <span>${escapeHtml(dict.cats[cat.id] || cat.id)}</span>
            <span style="color:${gradeColor(cat.pct)};font-family:'JetBrains Mono',monospace;font-size:0.86rem;">${cat.score} / ${cat.maxScore} (${cat.pct}%)</span>
          </div>
          ${rows}
        </div>
      `;
    }).join('');
    listEl.innerHTML = html || `<div class="all-good-box" style="margin-top:10px;">—</div>`;
    listEl.querySelectorAll('.check-item').forEach((item) => {
      const row = item.querySelector('.check-row');
      const detail = item.querySelector('.check-detail');
      if (!row || !detail) return;
      const toggle = () => {
        const willOpen = detail.hidden;
        detail.hidden = !willOpen;
        item.classList.toggle('is-open', willOpen);
        row.setAttribute('aria-expanded', String(willOpen));
      };
      row.addEventListener('click', toggle);
      row.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          toggle();
        }
      });
    });
  }

  function animateGauge(targetScore, grade) {
    const circle = document.getElementById('gaugeCircle');
    const scoreEl = document.getElementById('gaugeScoreNum');
    const badgeEl = document.getElementById('gradeBadge');
    const circumference = 2 * Math.PI * 76; // 477.52
    const color = gradeColor(targetScore);
    if (circle) {
      circle.style.stroke = color;
      circle.style.strokeDasharray = `${circumference}`;
      circle.style.strokeDashoffset = `${circumference}`;
      requestAnimationFrame(() => {
        circle.style.strokeDashoffset = `${circumference * (1 - targetScore / 100)}`;
      });
    }
    if (badgeEl) {
      badgeEl.className = `grade-badge is-${grade}`;
      badgeEl.textContent = dict.grades[grade] || grade;
    }
    if (scoreEl) {
      const start = performance.now();
      const dur = 750;
      const step = (ts) => {
        const t = Math.min(1, (ts - start) / dur);
        const eased = 1 - Math.pow(1 - t, 3);
        scoreEl.textContent = String(Math.round(targetScore * eased));
        if (t < 1) requestAnimationFrame(step);
        else scoreEl.textContent = String(targetScore);
      };
      requestAnimationFrame(step);
    }
  }

  function renderReport(data) {
    lastReport = data;
    const resultsEl = document.getElementById('auditResults');
    if (resultsEl) resultsEl.hidden = false;

    animateGauge(data.score, data.grade);

    let hostname = data.finalUrl;
    try { hostname = new URL(data.finalUrl).hostname; } catch {}
    setText('auditedDomain', hostname);
    setText('auditedUrl', data.finalUrl);

    const vitalsGrid = document.getElementById('vitalsGrid');
    if (vitalsGrid) {
      vitalsGrid.innerHTML = [
        [dict.vitals.status, `${data.statusCode}`],
        [dict.vitals.ttfb, `${data.ttfbMs} ms`],
        [dict.vitals.size, `${data.htmlSizeKb} KB`],
        [dict.vitals.compression, data.contentEncoding === 'none' ? '—' : data.contentEncoding.toUpperCase()],
      ].map(([l, v]) => `
        <div class="vital-box">
          <div class="vital-label">${escapeHtml(l)}</div>
          <div class="vital-value">${escapeHtml(v)}</div>
        </div>
      `).join('');
    }

    const totalPass = data.categories.reduce((s, c) => s + c.passCount, 0);
    const totalWarn = data.categories.reduce((s, c) => s + c.warnCount, 0);
    const totalFail = data.categories.reduce((s, c) => s + c.failCount, 0);
    const pillsRow = document.getElementById('statusPillsRow');
    if (pillsRow) {
      const cacheLabel = data.fromCache ? `⚡ ${dict.cacheHit} ${data.cacheAgeSec || 1}${dict.secShort}` : `🟢 ${dict.cacheFresh}`;
      pillsRow.innerHTML = `
        <span class="stat-pill pill-pass">✅ ${escapeHtml(dict.pills.pass)}: ${totalPass}</span>
        <span class="stat-pill pill-warn">⚠️ ${escapeHtml(dict.pills.warn)}: ${totalWarn}</span>
        <span class="stat-pill pill-fail">❌ ${escapeHtml(dict.pills.fail)}: ${totalFail}</span>
        <span class="stat-pill">${data.https ? '🔒 HTTPS' : '⚠️ HTTP'}</span>
        <span class="stat-pill">${escapeHtml(dict.linksPill(Number(data.internalLinksCount) || 0, Number(data.externalLinksCount) || 0))}</span>
        <span class="stat-pill">${escapeHtml(cacheLabel)}</span>
      `;
    }

    const catGrid = document.getElementById('categoriesGrid');
    if (catGrid) {
      catGrid.innerHTML = data.categories.map((cat) => {
        const col = gradeColor(cat.pct);
        return `
          <div class="cat-card" data-jump="${escapeHtml(cat.id)}">
            <div class="cat-top">
              <span class="cat-name">${escapeHtml(dict.cats[cat.id] || cat.id)}</span>
              <span class="cat-score" style="color:${col}">${cat.score}/${cat.maxScore}</span>
            </div>
            <div class="cat-bar"><div class="cat-bar-fill" style="width:${cat.pct}%;background:${col};"></div></div>
            <div class="cat-meta">
              <span>✅ ${cat.passCount}</span>
              <span>⚠️ ${cat.warnCount}</span>
              <span>❌ ${cat.failCount}</span>
            </div>
          </div>
        `;
      }).join('');
      catGrid.querySelectorAll('[data-jump]').forEach((card) => {
        card.addEventListener('click', () => {
          const target = document.getElementById(`cat-block-${card.getAttribute('data-jump')}`);
          if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      });
    }

    // Tech Stack, Hosting & DNS Card
    const techGrid = document.getElementById('techDnsGrid');
    if (techGrid) {
      const dns = data.dns || {};
      const tech = data.tech || {};
      const tl = dict.techLabels;
      const cmsList = Array.isArray(tech.cms) && tech.cms.length ? tech.cms : [tl.custom];
      const cmsPills = cmsList.map((x) => `<span class="tech-pill pill-cms">${escapeHtml(x)}</span>`).join('');
      const genLine = tech.generator ? `<div class="tech-sub">Generator: ${escapeHtml(tech.generator)}</div>` : '';

      const hostParts = [];
      if (dns.hosting) hostParts.push(dns.hosting);
      if (dns.country) hostParts.push(`${dns.city ? dns.city + ', ' : ''}${dns.country}${dns.countryCode ? ' (' + dns.countryCode + ')' : ''}`);
      const hostPrimary = dns.hosting || (Array.isArray(tech.cdnHosting) && tech.cdnHosting[0]) || tech.server || tl.notDetected;
      const hostBadges = [
        ...(Array.isArray(tech.cdnHosting) ? tech.cdnHosting : []),
        ...(tech.poweredBy ? [tech.poweredBy] : []),
      ].filter((v, i, arr) => arr.indexOf(v) === i).map((x) => `<span class="tech-pill">${escapeHtml(x)}</span>`).join('');
      const ipLine = [
        ...(Array.isArray(dns.ips) && dns.ips.length ? [`IP: ${dns.ips.join(', ')}`] : []),
        ...(dns.country ? [`${dns.city ? dns.city + ', ' : ''}${dns.country}${dns.countryCode ? ' (' + dns.countryCode + ')' : ''}`] : []),
      ].join(' · ');

      const dnsPrimary = dns.dnsProvider || tl.notDetected;
      const nsLine = Array.isArray(dns.ns) && dns.ns.length ? dns.ns.join('\n') : '—';

      const mailPrimary = dns.mailProvider || tl.noMx;
      const mailAuthPills = `<span class="tech-pill ${dns.hasSpf ? 'pill-ok' : 'pill-miss'}">SPF ${dns.hasSpf ? '✓' : '✗'}</span><span class="tech-pill ${dns.hasDmarc ? 'pill-ok' : 'pill-miss'}">DMARC ${dns.hasDmarc ? '✓' : '✗'}</span>`;
      const mxSub = Array.isArray(dns.mx) && dns.mx.length ? dns.mx.slice(0, 2).join(', ') : '';

      const fwPills = Array.isArray(tech.frameworks) && tech.frameworks.length
        ? tech.frameworks.map((x) => `<span class="tech-pill">${escapeHtml(x)}</span>`).join('')
        : `<span class="tech-sub">${escapeHtml(tl.notDetected)}</span>`;

      const anPills = Array.isArray(tech.analytics) && tech.analytics.length
        ? tech.analytics.map((x) => `<span class="tech-pill">${escapeHtml(x)}</span>`).join('')
        : `<span class="tech-sub">${escapeHtml(tl.notDetected)}</span>`;

      techGrid.innerHTML = `
        <div class="tech-box">
          <div class="tech-label">${escapeHtml(tl.cms)}</div>
          <div class="tech-pills">${cmsPills}</div>
          ${genLine}
        </div>
        <div class="tech-box">
          <div class="tech-label">${escapeHtml(tl.hosting)}</div>
          <div class="tech-primary">${escapeHtml(hostPrimary)}</div>
          ${ipLine ? `<div class="tech-sub">${escapeHtml(ipLine)}</div>` : ''}
          ${hostBadges ? `<div class="tech-pills">${hostBadges}</div>` : ''}
        </div>
        <div class="tech-box">
          <div class="tech-label">${escapeHtml(tl.dns)}</div>
          <div class="tech-primary">${escapeHtml(dnsPrimary)}</div>
          <div class="tech-sub" style="white-space:pre-line;">${escapeHtml(nsLine)}</div>
        </div>
        <div class="tech-box">
          <div class="tech-label">${escapeHtml(tl.mail)}</div>
          <div class="tech-primary">${escapeHtml(mailPrimary)}</div>
          <div class="tech-pills">${mailAuthPills}</div>
          ${mxSub ? `<div class="tech-sub">${escapeHtml(mxSub)}</div>` : ''}
        </div>
        <div class="tech-box">
          <div class="tech-label">${escapeHtml(tl.frameworks)}</div>
          <div class="tech-pills">${fwPills}</div>
        </div>
        <div class="tech-box">
          <div class="tech-label">${escapeHtml(tl.analytics)}</div>
          <div class="tech-pills">${anPills}</div>
        </div>
      `;
    }

    // Domain Reputation (Ahrefs DR / OpenPageRank / Tranco Top 1M)
    const repCard = document.getElementById('reputationCard');
    const repGrid = document.getElementById('reputationGrid');
    const repNote = document.getElementById('reputationNote');
    const repLink = document.getElementById('repAhrefsLink');
    if (repCard && repGrid) {
      const rep = data.reputation || {};
      const domApex = rep.domain || (data.dns && data.dns.apexDomain) || hostname;
      const ahrefsUrl = rep.checkAhrefsUrl || `https://ahrefs.com/website-authority-checker/?input=${encodeURIComponent(domApex)}`;
      if (repLink) repLink.setAttribute('href', ahrefsUrl);

      const drHasVal = rep.ahrefsDr != null && Number.isFinite(Number(rep.ahrefsDr));
      const oprHasVal = rep.openPageRank != null && Number.isFinite(Number(rep.openPageRank));
      const trancoHasVal = rep.trancoRank != null && Number.isFinite(Number(rep.trancoRank));
      const boxes = [];

      if (drHasVal) {
        const drVal = Number(rep.ahrefsDr);
        const drColor = gradeColor(drVal);
        boxes.push(`
          <div class="rep-box">
            <div class="rep-k">${escapeHtml(dict.repAhrefsLbl)}</div>
            <div class="rep-v" style="color:${drColor}">DR ${drVal} / 100</div>
            <div class="rep-bar-track"><div class="rep-bar-fill" style="width:${Math.max(2, Math.min(100, drVal))}%;background:${drColor};"></div></div>
            ${rep.ahrefsRank != null ? `<div class="rep-sub">${escapeHtml(dict.repAhrefsRankSub)} #${Number(rep.ahrefsRank).toLocaleString()}</div>` : ''}
          </div>
        `);
      }

      if (oprHasVal) {
        const oprVal = Number(rep.openPageRank);
        const oprColor = gradeColor(oprVal * 10);
        boxes.push(`
          <div class="rep-box">
            <div class="rep-k">${escapeHtml(dict.repOprLbl)}</div>
            <div class="rep-v" style="color:${oprColor}">${oprVal} / 10</div>
            <div class="rep-bar-track"><div class="rep-bar-fill" style="width:${Math.max(2, Math.min(100, oprVal * 10))}%;background:${oprColor};"></div></div>
            ${rep.oprRank != null ? `<div class="rep-sub">Rank #${Number(rep.oprRank).toLocaleString()}</div>` : ''}
          </div>
        `);
      }

      boxes.push(`
        <div class="rep-box">
          <div class="rep-k">${escapeHtml(dict.repTrancoLbl)}</div>
          <div class="rep-v${trancoHasVal ? '' : ' is-muted'}">${trancoHasVal ? `#${Number(rep.trancoRank).toLocaleString()}` : escapeHtml(dict.repTrancoOut)}</div>
          <div class="rep-sub">${escapeHtml(trancoHasVal ? dict.repTrancoHitSub : dict.repTrancoSub)}${trancoHasVal && rep.trancoDate ? ` (${escapeHtml(rep.trancoDate)})` : ''}</div>
        </div>
      `);

      if (!drHasVal) {
        boxes.push(`
          <a class="rep-box rep-box-link" href="${escapeHtml(ahrefsUrl)}" target="_blank" rel="noopener noreferrer">
            <div class="rep-k">${escapeHtml(dict.repAhrefsExtLbl)}</div>
            <div class="rep-v is-muted">${escapeHtml(dict.repAhrefsExtVal)} ↗</div>
            <div class="rep-sub">${escapeHtml(dict.repAhrefsExtSub)}</div>
          </a>
        `);
      }

      repGrid.innerHTML = boxes.join('');
      if (repNote) repNote.textContent = drHasVal ? dict.repNoteOk : dict.repNoteMissing;
      repCard.hidden = false;
    }

    // Priority recommendations sorted by lost points
    const recs = [];
    data.categories.forEach((cat) => {
      cat.checks.forEach((c) => {
        if (c.status !== 'pass') {
          recs.push({ ...c, catId: cat.id, gain: c.maxPoints - c.points });
        }
      });
    });
    recs.sort((a, b) => (a.status === 'fail' ? 0 : 1) - (b.status === 'fail' ? 0 : 1) || b.gain - a.gain);
    setText('recsCountBadge', String(recs.length));
    const recsList = document.getElementById('recsList');
    if (recsList) {
      if (!recs.length) {
        recsList.innerHTML = `<div class="all-good-box">${escapeHtml(dict.allGood)}</div>`;
      } else {
        recsList.innerHTML = recs.slice(0, 12).map((r) => {
          const meta = dict.checks[r.id] || { name: r.id, fix: '' };
          const sevCls = r.status === 'fail' ? 'sev-fail' : 'sev-warn';
          const sevLabel = r.status === 'fail' ? dict.sevHigh : dict.sevMed;
          return `
            <div class="rec-item ${sevCls}">
              <span class="rec-badge">${escapeHtml(sevLabel)}</span>
              <div class="rec-body">
                <div class="rec-title-row">
                  <span class="rec-title">${escapeHtml(meta.name)} · <span style="color:var(--muted);font-weight:500;">${escapeHtml(dict.cats[r.catId] || r.catId)}</span></span>
                  <span class="rec-gain">${escapeHtml(dict.gainPrefix)}${r.gain} ${escapeHtml(dict.gainUnit)}</span>
                </div>
                <div class="rec-fix"><strong>${escapeHtml(dict.fixLabel)}</strong> ${escapeHtml(meta.fix)}</div>
              </div>
            </div>
          `;
        }).join('');
      }
    }

    // Google SERP preview & metadata
    setText('serpUrl', data.finalUrl);
    setText('serpTitle', data.meta.title || dict.emptySerpTitle);
    setText('serpDesc', data.meta.description || dict.emptySerpDesc);
    const metaList = document.getElementById('metaList');
    if (metaList) {
      metaList.innerHTML = [
        [dict.metaKeys.h1, data.meta.h1s && data.meta.h1s.length ? data.meta.h1s[0] : '—'],
        [dict.metaKeys.canonical, data.meta.canonical || '—'],
        [dict.metaKeys.lang, data.meta.lang || '—'],
        [dict.metaKeys.words, `${data.wordCount}`],
        [dict.metaKeys.assets, `${data.imgCount} / ${data.scriptCount} / ${data.styleCount}`],
        [dict.metaKeys.links, `${Number(data.internalLinksCount) || 0} / ${Number(data.externalLinksCount) || 0}`],
        [dict.metaKeys.robots, `${data.robotsOk ? '✅' : '❌'} / ${data.sitemapOk ? '✅' : '❌'}`],
      ].map(([k, v]) => `
        <div class="meta-kv"><span class="meta-k">${escapeHtml(k)}</span><span class="meta-v">${escapeHtml(v)}</span></div>
      `).join('');
    }

    // Security headers matrix
    const hdrEl = document.getElementById('headersMatrix');
    if (hdrEl) {
      const sh = data.securityHeaders || {};
      const rows = [
        ['HTTPS', Boolean(data.https)],
        ['Strict-Transport-Security (HSTS)', Boolean(sh.hsts)],
        ['Content-Security-Policy (CSP)', Boolean(sh.csp)],
        ['X-Frame-Options / frame-ancestors', Boolean(sh.xFrame)],
        ['X-Content-Type-Options: nosniff', Boolean(sh.xContentType)],
        ['Referrer-Policy', Boolean(sh.referrerPolicy)],
      ];
      hdrEl.innerHTML = rows.map(([name, ok]) => `
        <div class="hdr-row">
          <span class="hdr-name">${escapeHtml(name)}</span>
          <span class="hdr-state ${ok ? 'hdr-ok' : 'hdr-miss'}">${escapeHtml(ok ? dict.present : dict.missing)}</span>
        </div>
      `).join('');
    }

    renderDetails();
    resultsEl?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function buildCopyText() {
    if (!lastReport) return '';
    const lines = [
      `KRAY DIGITAL Website Audit`,
      `URL: ${lastReport.finalUrl}`,
      `Score: ${lastReport.score}/100 (${dict.grades[lastReport.grade] || lastReport.grade})`,
      `HTTP: ${lastReport.statusCode} | TTFB: ${lastReport.ttfbMs} ms | HTML: ${lastReport.htmlSizeKb} KB | Compression: ${lastReport.contentEncoding}`,
      ...(lastReport.tech?.cms?.length ? [`CMS: ${lastReport.tech.cms.join(', ')}`] : []),
      ...(lastReport.dns?.hosting ? [`Hosting: ${lastReport.dns.hosting}${lastReport.dns.countryCode ? ' (' + lastReport.dns.countryCode + ')' : ''}`] : []),
      ...(lastReport.dns?.dnsProvider ? [`DNS: ${lastReport.dns.dnsProvider}`] : []),
      ...(lastReport.dns?.ips?.length ? [`IP: ${lastReport.dns.ips.join(', ')}`] : []),
      ...(lastReport.reputation?.ahrefsDr != null ? [`Ahrefs DR: ${lastReport.reputation.ahrefsDr}/100`] : []),
      ...(lastReport.reputation?.trancoRank != null ? [`Tranco Rank: #${lastReport.reputation.trancoRank}`] : []),
      `Links: ${Number(lastReport.internalLinksCount) || 0} internal / ${Number(lastReport.externalLinksCount) || 0} external`,
      '',
      ...lastReport.categories.map((c) => `- ${dict.cats[c.id] || c.id}: ${c.score}/${c.maxScore} (${c.pct}%)`),
      '',
      `${dict.recsTitle.replace(/^🎯\s*/, '')}:`,
    ];
    lastReport.categories.forEach((cat) => {
      cat.checks.filter((c) => c.status !== 'pass').forEach((c) => {
        const meta = dict.checks[c.id] || { name: c.id, fix: '' };
        lines.push(`* [${c.status.toUpperCase()}] ${meta.name} (+${c.maxPoints - c.points}): ${meta.fix}`);
      });
    });
    return lines.join('\n');
  }

  async function runAudit(rawUrl, force = false) {
    const errEl = document.getElementById('auditError');
    const loaderEl = document.getElementById('auditLoader');
    const resultsEl = document.getElementById('auditResults');
    const btn = document.getElementById('auditSubmitBtn');
    const stepEl = document.getElementById('loaderStepText');
    const trimmed = String(rawUrl || '').trim();
    if (!trimmed) {
      if (errEl) { errEl.textContent = dict.errors.EMPTY_URL; errEl.hidden = false; }
      return;
    }

    if (errEl) errEl.hidden = true;
    const gateEl = document.getElementById('auditGateTeaser');
    if (gateEl) gateEl.hidden = true;
    if (resultsEl) resultsEl.hidden = true;
    if (loaderEl) loaderEl.hidden = false;
    if (btn) btn.disabled = true;

    let stepIdx = 0;
    if (stepEl) stepEl.textContent = dict.steps[0];
    clearInterval(loaderTimer);
    loaderTimer = setInterval(() => {
      stepIdx = (stepIdx + 1) % dict.steps.length;
      if (stepEl) stepEl.textContent = dict.steps[stepIdx];
    }, 900);

    try {
      const resp = await fetch('/api/site-audit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: trimmed, force: Boolean(force) }),
      });
      const data = await resp.json();
      if (!resp.ok || !data?.success) {
        const code = data?.errorCode || 'FETCH_FAILED';
        throw new Error(dict.errors[code] || dict.errors.FETCH_FAILED);
      }
      if (data.gated) {
        const isRu = lang === 'ru';
        const isEn = lang === 'en';
        const gEl = document.getElementById('auditGateTeaser');
        if (gEl) {
          let dom = data.finalUrl || data.url || trimmed;
          try { dom = new URL(dom).hostname; } catch {}
          setText('gateDomain', dom);
          setText('gateUrl', data.finalUrl || data.url || trimmed);
          const total = Number(data.totalChecks) || 33;
          setText('gateCountBadge', `2 / ${total}`);
          setText('i18nGateTitle', isEn ? 'Full report available after sign-in' : (isRu ? 'Полный отчёт доступен после входа' : 'Повний звіт доступний після входу'));
          setText('i18nGateDesc', isEn
            ? `Sign in for free via Email code or Telegram to unlock your 1–100 score, all ${total} checks, DNS/hosting/CMS detection, and prioritized fixes.`
            : (isRu
              ? `Войдите бесплатно по коду на Email или через Telegram, чтобы увидеть оценку 1–100, все ${total} проверок, DNS, хостинг, CMS и рекомендации.`
              : `Зареєструйтеся або увійдіть безкоштовно за кодом на Email чи через Telegram, щоб побачити оцінку 1–100, усі ${total} перевірок, DNS, хостинг, CMS і рекомендації.`));
          setText('i18nGateBtn', isEn ? 'Sign in / Register free' : (isRu ? 'Войти / Зарегистрироваться бесплатно' : 'Увійти / Зареєструватися безкоштовно'));
          setText('i18nGateHint', isEn ? 'Passwordless · Full audit history saved to your account' : (isRu ? 'Без паролей · История всех аудитов сохраняется в кабинете' : 'Без паролів · Історія всіх аудитів зберігається у вашому кабінеті'));
          const prefix = lang === 'uk' ? '' : `/${lang}`;
          const nextPath = `${prefix}/site-audit/?url=${encodeURIComponent(data.finalUrl || data.url || trimmed)}`;
          const loginBtn = document.getElementById('gateLoginBtn');
          if (loginBtn) loginBtn.setAttribute('href', `${prefix}/cabinet/?next=${encodeURIComponent(nextPath)}`);
          const rowsEl = document.getElementById('gatePreviewRows');
          if (rowsEl) {
            const items = Array.isArray(data.previewItems) ? data.previewItems.slice(0, 2) : [];
            rowsEl.innerHTML = items.map((c) => {
              const meta = (dict.checks && dict.checks[c.id]) || { name: c.id, ok: '', fix: '' };
              const icon = c.status === 'pass' ? '✅' : (c.status === 'warn' ? '⚠️' : '❌');
              const note = c.status === 'pass' ? meta.ok : meta.fix;
              const statusTxt = c.status === 'pass' ? 'OK' : (c.status === 'warn' ? 'WARN' : 'FAIL');
              const ptsColor = c.status === 'pass' ? '#86efac' : (c.status === 'warn' ? '#fcd34d' : '#fca5a5');
              return `
                <div class="check-row">
                  <span class="check-icon" aria-hidden="true">${icon}</span>
                  <div>
                    <div class="check-main-title">${escapeHtml(meta.name)}</div>
                    <div class="check-main-note">${escapeHtml(note || c.value || '')}</div>
                  </div>
                  <span class="check-pts" style="color:${ptsColor};">${statusTxt}</span>
                </div>
              `;
            }).join('');
          }
          gEl.hidden = false;
        }
        return;
      }
      renderReport(data);
      fetch('/api/cabinet/audits', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          url: data.finalUrl || data.url || trimmed,
          score: data.score,
          summary: {
            grade: data.grade,
            ttfbMs: data.ttfbMs,
            cms: data.tech && data.tech.cms ? data.tech.cms : '',
            hosting: data.dns && data.dns.hosting ? data.dns.hosting : '',
            categories: Array.isArray(data.categories) ? data.categories.map((c) => ({ id: c.id, score: c.score, max: c.max })) : [],
          },
        }),
      }).catch(() => {});
    } catch (err) {
      if (errEl) {
        errEl.textContent = err?.message || dict.errors.FETCH_FAILED;
        errEl.hidden = false;
      }
    } finally {
      clearInterval(loaderTimer);
      if (loaderEl) loaderEl.hidden = true;
      if (btn) btn.disabled = false;
    }
  }

  function init() {
    applyI18n();
    const form = document.getElementById('auditForm');
    const input = document.getElementById('auditUrlInput');

    if (form && input) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        runAudit(input.value);
      });
    }

    document.querySelectorAll('[data-sample]').forEach((chip) => {
      chip.addEventListener('click', () => {
        const u = chip.getAttribute('data-sample') || '';
        if (input) input.value = u;
        runAudit(u);
      });
    });

    document.querySelectorAll('#filterPills [data-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeFilter = btn.getAttribute('data-filter') || 'all';
        document.querySelectorAll('#filterPills [data-filter]').forEach((b) => {
          b.classList.toggle('is-active', b === btn);
        });
        renderDetails();
      });
    });

    document.getElementById('btnRescanReport')?.addEventListener('click', () => {
      const targetUrl = (lastReport && lastReport.url) || (input && input.value) || '';
      if (targetUrl) runAudit(targetUrl, true);
    });

    document.getElementById('btnCopyReport')?.addEventListener('click', async () => {
      const text = buildCopyText();
      if (!text) return;
      try {
        await navigator.clipboard.writeText(text);
        showToast(dict.copied);
      } catch {}
    });

    document.getElementById('btnPrintReport')?.addEventListener('click', () => window.print());

    // Lead Modal (homepage-style form with originating page & audited site context)
    const modalEl = document.getElementById('auditLeadModal');
    const leadForm = document.getElementById('auditLeadForm');
    const leadSuccess = document.getElementById('auditLeadSuccess');
    const leadName = document.getElementById('leadName');
    const leadContact = document.getElementById('leadContact');
    const leadComment = document.getElementById('leadComment');
    const leadNameErr = document.getElementById('leadNameErr');
    const leadContactErr = document.getElementById('leadContactErr');
    const leadFormErr = document.getElementById('leadFormErr');
    const leadSubmitBtn = document.getElementById('leadSubmitBtn');
    const leadCtxBadge = document.getElementById('auditLeadContext');

    const closeLeadModal = () => {
      if (modalEl) modalEl.hidden = true;
    };
    const openLeadModal = () => {
      if (!modalEl) return;
      if (leadCtxBadge) {
        const sitePart = lastReport ? ` · ${lastReport.finalUrl.replace(/^https?:\/\//i, '').replace(/\/$/, '')} (${lastReport.score}/100)` : '';
        leadCtxBadge.textContent = `📍 ${dict.leadSourcePrefix}${sitePart}`;
      }
      if (leadForm) leadForm.hidden = false;
      if (leadSuccess) leadSuccess.hidden = true;
      if (leadNameErr) leadNameErr.hidden = true;
      if (leadContactErr) leadContactErr.hidden = true;
      if (leadFormErr) leadFormErr.hidden = true;
      leadName?.classList.remove('has-error');
      leadContact?.classList.remove('has-error');
      modalEl.hidden = false;
      setTimeout(() => leadName?.focus(), 60);
    };
    document.getElementById('btnOpenAuditLead')?.addEventListener('click', openLeadModal);
    document.getElementById('btnCloseAuditLead')?.addEventListener('click', closeLeadModal);
    document.getElementById('btnDoneAuditLead')?.addEventListener('click', closeLeadModal);
    modalEl?.addEventListener('click', (e) => { if (e.target === modalEl) closeLeadModal(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && modalEl && !modalEl.hidden) closeLeadModal(); });

    const isValidContact = (val) => {
      const s = String(val || '').trim();
      if (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s)) return true;
      if (/^@[a-zA-Z0-9_]{3,32}$/.test(s)) return true;
      if (/^\+[\d\s\-()]{8,20}$/.test(s)) return s.replace(/\D/g, '').length >= 9;
      return false;
    };

    leadForm?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const nameVal = (leadName?.value || '').trim();
      const contactVal = (leadContact?.value || '').trim();
      const commentVal = (leadComment?.value || '').trim();
      let hasErr = false;
      if (nameVal.length < 2) {
        if (leadNameErr) { leadNameErr.textContent = dict.leadErrName; leadNameErr.hidden = false; }
        leadName?.classList.add('has-error');
        hasErr = true;
      } else {
        if (leadNameErr) leadNameErr.hidden = true;
        leadName?.classList.remove('has-error');
      }
      if (!isValidContact(contactVal)) {
        if (leadContactErr) { leadContactErr.textContent = dict.leadErrContact; leadContactErr.hidden = false; }
        leadContact?.classList.add('has-error');
        hasErr = true;
      } else {
        if (leadContactErr) leadContactErr.hidden = true;
        leadContact?.classList.remove('has-error');
      }
      if (hasErr) return;

      if (leadFormErr) leadFormErr.hidden = true;
      if (leadSubmitBtn) leadSubmitBtn.disabled = true;
      const origBtnText = document.getElementById('i18nLeadSubmit')?.textContent || dict.leadSubmit;
      setText('i18nLeadSubmit', dict.leadSending);

      const siteMeta = lastReport ? `${lastReport.finalUrl} (${lastReport.score}/100)` : '';
      const serviceText = [
        siteMeta ? `Доопрацювання ${siteMeta}` : 'Доопрацювання сайту',
        commentVal ? `— ${commentVal}` : '',
      ].filter(Boolean).join(' ').slice(0, 260);
      const sourcePage = window.location.pathname || '/site-audit/';

      try {
        const resp = await fetch('/api/leads/quick', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: nameVal,
            phone: contactVal,
            service: serviceText,
            sourcePage,
            verified: false,
          }),
        });
        const data = await resp.json();
        if (!resp.ok || !data?.success) throw new Error(dict.leadErrSend);
        if (leadForm) leadForm.hidden = true;
        if (leadSuccess) leadSuccess.hidden = false;
        leadForm.reset();
      } catch (err) {
        if (leadFormErr) {
          leadFormErr.textContent = err?.message || dict.leadErrSend;
          leadFormErr.hidden = false;
        }
      } finally {
        if (leadSubmitBtn) leadSubmitBtn.disabled = false;
        setText('i18nLeadSubmit', origBtnText);
      }
    });

    const params = new URLSearchParams(window.location.search);
    const initialUrl = params.get('url');
    if (initialUrl && input) {
      input.value = initialUrl;
      runAudit(initialUrl);
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
