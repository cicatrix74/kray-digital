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
      foundValLabel: 'Знайдено на сторінці:',
      notFoundText: 'Не знайдено',
      charsUnit: 'симв.',
      codeIssuesTitle: '🧩 Перевірка HTML-коду на помилки',
      codeIssuesHint: 'Натисніть на будь-яку помилку, щоб побачити код навколо рядка та як її виправити',
      elinksTitle: '🌐 Зовнішні посилання (на інші сайти)',
      elinksHint: (t, d, c) => `Унікальних зовнішніх посилань: ${t} (доменів: ${d}, перевірено HTTP: ${c})`,
      elinksDofollowPill: (n) => `dofollow: ${n}`,
      elinksNofollowPill: (n) => `nofollow: ${n}`,
      elinksOkPill: (n) => `✅ OK: ${n}`,
      elinksRedirPill: (n) => `↪️ 301/302: ${n}`,
      elinksBrokenPill: (n) => `❌ Битих: ${n}`,
      elinksFilterAll: 'Усі',
      elinksFilterDofollow: 'dofollow',
      elinksFilterNofollow: 'nofollow',
      elinksFilterBroken: 'Биті',
      elinksFilterRedir: 'Редиректи',
      elinksFilterOk: 'OK',
      elinksEmpty: 'Посилань за цим фільтром не знайдено.',
      elinksNoLinks: 'На сторінці немає вихідних посилань на інші сайти ✅',
      elinksNoAnchor: '(без тексту)',
      elinksBlocked: 'захист сайту',
      elinksUnchecked: 'не перевір.',
      elinksErrTimeout: 'Таймаут / помилка',
      codeWhyLabel: 'Чому це проблема:',
      codeFixLabel: 'Як виправити:',
      codeCtxLabel: 'Фрагмент коду',
      codeWhy: {
        missing_doctype: 'Без <!DOCTYPE html> браузер перемикається в режим сумісності (Quirks Mode), через що ламаються сітки CSS, висоти блоків і шрифти.',
        unclosed_comment: 'Незакритий коментар <!-- приховує всю решту HTML-коду та скриптів до кінця сторінки.',
        multiple_title: 'Пошуковики й браузери очікують один <title> у <head>. Дублі створюють плутанину під час формування сніпета.',
        multiple_main: 'Тег <main> позначає головну унікальну область сторінки. Кілька видимих <main> плутають скрінрідери.',
        unexpected_close: 'Браузер зустрічає закриваючий тег, для якого немає відкриваючої пари — це ламає дерево DOM і верстку нижче.',
        unclosed_tag: 'Відкритий тег не має парного закриваючого тега. Браузер закриває його навмання наприкінці документа, що може зміщувати футер, сайдбар або JS-обробники.',
        nested_interactive: 'Вкладення <a> всередину <a> або <button> суперечить стандарту HTML5: кліки працюють непередбачувано, а фокус із клавіатури ламається.',
        duplicate_id: 'Атрибут id має бути унікальним на сторінці. Дублі ламають document.getElementById(), якоря #..., CSS-стилі та зв’язок <label for="...">. ',
        duplicate_wp_menu_ids: 'Типова особливість WordPress + теми: wp_nav_menu() виводить id="menu-item-*" у десктопному й мобільному меню двічі. На SEO майже не впливає, але може заважати доступності (скрінрідерам) та JS.',
        empty_attr: 'Порожній src="" змушує браузер повторно завантажувати саму HTML-сторінку як картинку/фрейм, створюючи зайві запити та помилки.',
        js_void_href: 'Посилання href="javascript:..." незручні для SEO, середньої кнопки миші та доступності (поводяться як кнопка, а не навігація).',
        deprecated_tag: 'Цей тег видалений зі стандарту HTML5 і може відображатися некоректно в сучасних браузерах.',
      },
      codeFix: {
        missing_doctype: 'Додайте рядок <!DOCTYPE html> найпершим рядком файлу шаблону (перед <html>).',
        unclosed_comment: 'Знайдіть <!-- у вказаному рядку та додайте закриваючий --> у потрібному місці.',
        multiple_title: 'Залиште лише один <title> усередині <head>, решту видаліть (або перенесіть у плагін SEO).',
        multiple_main: 'Залиште один <main>, а інші контейнери замініть на <section> або <div>.',
        unexpected_close: (it) => `Перевірте відкриваючі теги вище та видаліть зайвий ${it.detail || 'закриваючий тег'} (або додайте пропущений відкриваючий).`,
        unclosed_tag: (it) => { const c = String(it.detail || '').replace('<', '</'); return it.closedBy ? `Знайдено ${it.detail} без закриття — замість ${c} далі зустрінуто ${it.closedBy}. Додайте ${c} перед ${it.closedBy}.` : `Знайдіть кінець відповідного блоку (часто в header.php / footer.php або шаблоні теми) та додайте закриваючий тег ${c}.`; },
        nested_interactive: 'Розділіть елементи поруч або замініть зовнішній/внутрішній контейнер на <div> / <span>.',
        duplicate_id: (it) => `Перейменуйте дубльований ${it.snippet || 'id'}, залишивши кожному елементу унікальне значення (рядки: ${it.detail || ''}).`,
        duplicate_wp_menu_ids: (it) => `У functions.php дочірньої теми додайте add_filter('nav_menu_item_id', '__return_empty_string'); — класи menu-item-* залишаться. Приклади: ${it.detail || ''}`,
        empty_attr: (it) => `Заповніть коректну адресу в ${it.detail || 'атрибуті'} або видаліть порожній елемент.`,
        js_void_href: 'Замініть <a href="javascript:..."> на <button type="button"> із відповідним обробником кліку.',
        deprecated_tag: 'Замініть застарілий тег на сучасний HTML5/CSS (наприклад, text-align: center або <span> з CSS).',
      },
      codeErrorsPill: (n) => `❌ Помилок: ${n}`,
      codeWarnsPill: (n) => `⚠️ Попереджень: ${n}`,
      codeOkBox: '✅ Синтаксичних помилок у HTML-розмітці не виявлено!',
      codeLineLabel: (n) => `Рядок ${n}`,
      codeErrLabel: 'ПОМИЛКА',
      codeWarnLabel: 'УВАГА',
      codeMsgs: {
        missing_doctype: 'Відсутня декларація <!DOCTYPE html> (може ввімкнути Quirks Mode у браузері)',
        unclosed_comment: 'Незакритий HTML-коментар <!-- без -->',
        multiple_title: (it) => `Знайдено кілька тегів <title> (${it.count}) — має бути один`,
        multiple_main: (it) => `Знайдено кілька видимих блоків <main> (${it.count}) — рекомендовано один`,
        unexpected_close: (it) => `Зайвий або неочікуваний закриваючий тег ${it.detail || ''}`,
        unclosed_tag: (it) => `Незакритий HTML-тег ${it.detail || ''}`,
        nested_interactive: (it) => `Неприпустиме вкладення інтерактивного тега ${it.detail || ''} всередину <a>/<button>`,
        duplicate_id: (it) => `Дубль атрибута id (${it.count} рази, рядки: ${it.detail || ''})`,
        duplicate_wp_menu_ids: (it) => `Дублі id меню WordPress menu-item-* (${it.count} шт. — десктоп + мобільне меню)`,
        empty_attr: (it) => `Порожній атрибут ${it.detail || ''}`,
        js_void_href: 'Посилання з javascript: у href — краще використовувати <button>',
        deprecated_tag: (it) => `Застарілий HTML-тег <${it.detail || ''}>`,
      },
      repTitle: '🏆 Індекс довіри та репутація домену',
      repCheckBtn: 'Перевірити DR в Ahrefs',
      repTrustLbl: 'Індекс довіри (Trust Score)',
      repAgeLbl: 'Вік домену (RDAP)',
      repAgeNa: 'Недоступно (RDAP)',
      repAgeUnitY: 'р.',
      repAgeUnitM: 'міс.',
      repAgeSince: 'з',
      repAgeExp: 'до',
      repAhrefsLbl: 'Ahrefs Domain Rating (DR)',
      repOprLbl: 'OpenPageRank (0–10)',
      repTrancoLbl: 'Глобальний рейтинг Tranco',
      repTrancoOut: 'Поза топ-1M',
      repTrancoSub: 'Світовий рейтинг популярності (за трафіком та DNS)',
      repTrancoHitSub: 'Позиція у світі за трафіком та DNS',
      repAhrefsRankSub: 'Глобальний ранг Ahrefs:',
      repNoteMissing: 'Trust Score розраховується за віком домену (RDAP), HTTPS/HSTS, SPF/DMARC, DNSSEC, robots/sitemap/Schema та рейтингом Tranco. Зовнішній DR можна перевірити кнопкою Ahrefs вище.',
      repNoteOk: 'Показники отримано з офіційного Ahrefs API, RDAP та відкритого рейтингу Tranco Top 1M.',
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
      leadSubmit: 'Надіслати заявку',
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
      foundValLabel: 'Найдено на странице:',
      notFoundText: 'Не найдено',
      charsUnit: 'симв.',
      codeIssuesTitle: '🧩 Проверка HTML-кода на ошибки',
      codeIssuesHint: 'Нажмите на любую ошибку, чтобы увидеть код вокруг строки и как её исправить',
      elinksTitle: '🌐 Внешние ссылки (на другие сайты)',
      elinksHint: (t, d, c) => `Уникальных внешних ссылок: ${t} (доменов: ${d}, проверено HTTP: ${c})`,
      elinksDofollowPill: (n) => `dofollow: ${n}`,
      elinksNofollowPill: (n) => `nofollow: ${n}`,
      elinksOkPill: (n) => `✅ OK: ${n}`,
      elinksRedirPill: (n) => `↪️ 301/302: ${n}`,
      elinksBrokenPill: (n) => `❌ Битых: ${n}`,
      elinksFilterAll: 'Все',
      elinksFilterDofollow: 'dofollow',
      elinksFilterNofollow: 'nofollow',
      elinksFilterBroken: 'Битые',
      elinksFilterRedir: 'Редиректы',
      elinksFilterOk: 'OK',
      elinksEmpty: 'Ссылок по этому фильтру не найдено.',
      elinksNoLinks: 'На странице нет исходящих ссылок на другие сайты ✅',
      elinksNoAnchor: '(без текста)',
      elinksBlocked: 'защита сайта',
      elinksUnchecked: 'не провер.',
      elinksErrTimeout: 'Таймаут / ошибка',
      codeWhyLabel: 'Почему это проблема:',
      codeFixLabel: 'Как исправить:',
      codeCtxLabel: 'Фрагмент кода',
      codeWhy: {
        missing_doctype: 'Без <!DOCTYPE html> браузер переключается в режим совместимости (Quirks Mode), из-за чего ломаются сетки CSS, размеры и шрифты.',
        unclosed_comment: 'Незакрытый комментарий <!-- скрывает весь последующий HTML и скрипты до конца страницы.',
        multiple_title: 'Поисковики и браузеры ожидают один <title> в <head>. Дубли мешают правильному формированию сниппета.',
        multiple_main: 'Тег <main> обозначает основную уникальную область страницы. Несколько видимых <main> путают скринридеры.',
        unexpected_close: 'Встречается закрывающий тег без открывающей пары — это ломает дерево DOM и вёрстку ниже.',
        unclosed_tag: 'У открытого тега нет парного закрывающего. Браузер закрывает его наугад в конце документа, из-за чего может ехать футер, сайдбар или JS-скрипты.',
        nested_interactive: 'Вложение <a> в <a> или <button> нарушает стандарт HTML5: клики и навигация с клавиатуры работают некорректно.',
        duplicate_id: 'Атрибут id должен быть уникальным на странице. Дубли ломают document.getElementById(), якоря #... и связь <label for="...">. ',
        duplicate_wp_menu_ids: 'Типичная особенность WordPress + темы: wp_nav_menu() выводит id="menu-item-*" в десктопном и мобильном меню дважды. На SEO почти не влияет, но может мешать доступности и JS.',
        empty_attr: 'Пустой src="" заставляет браузер повторно загружать саму HTML-страницу как ресурс, создавая лишние запросы.',
        js_void_href: 'Ссылки href="javascript:..." плохо работают для SEO, открытия в новой вкладке и доступности.',
        deprecated_tag: 'Этот тег исключён из стандарта HTML5 и может некорректно отображаться в современных браузерах.',
      },
      codeFix: {
        missing_doctype: 'Добавьте строку <!DOCTYPE html> самой первой строкой шаблона (перед <html>).',
        unclosed_comment: 'Найдите <!-- в указанной строке и закройте комментарий через --> в нужном месте.',
        multiple_title: 'Оставьте ровно один <title> внутри <head>, остальные удалите (часто дублируются плагинами SEO).',
        multiple_main: 'Оставьте один <main>, остальные замените на <section> или <div>.',
        unexpected_close: (it) => `Проверьте открывающие теги выше и уберите лишний ${it.detail || 'закрывающий тег'} (или добавьте пропущенный открывающий).`,
        unclosed_tag: (it) => { const c = String(it.detail || '').replace('<', '</'); return it.closedBy ? `Найден ${it.detail} без закрытия — вместо ${c} дальше встречен ${it.closedBy}. Добавьте ${c} перед ${it.closedBy}.` : `Найдите конец соответствующего блока (часто в header.php / footer.php или шаблоне темы) и добавьте закрывающий тег ${c}.`; },
        nested_interactive: 'Разнесите элементы рядом или замените внешний контейнер на <div> / <span>.',
        duplicate_id: (it) => `Переименуйте дублирующийся ${it.snippet || 'id'}, чтобы у каждого элемента был свой уникальный ID (строки: ${it.detail || ''}).`,
        duplicate_wp_menu_ids: (it) => `В functions.php дочерней темы добавьте add_filter('nav_menu_item_id', '__return_empty_string'); — классы menu-item-* сохранятся. Примеры: ${it.detail || ''}`,
        empty_attr: (it) => `Укажите корректный URL в ${it.detail || 'атрибуте'} или удалите пустой тег.`,
        js_void_href: 'Замените <a href="javascript:..."> на <button type="button">.',
        deprecated_tag: 'Замените устаревший тег на CSS-свойства (например, text-align: center или <span> со стилями).',
      },
      codeErrorsPill: (n) => `❌ Ошибок: ${n}`,
      codeWarnsPill: (n) => `⚠️ Предупреждений: ${n}`,
      codeOkBox: '✅ Синтаксических ошибок в HTML-разметке не обнаружено!',
      codeLineLabel: (n) => `Строка ${n}`,
      codeErrLabel: 'ОШИБКА',
      codeWarnLabel: 'ВНИМАНИЕ',
      codeMsgs: {
        missing_doctype: 'Отсутствует декларация <!DOCTYPE html> (может включить Quirks Mode)',
        unclosed_comment: 'Незакрытый HTML-комментарий <!-- без -->',
        multiple_title: (it) => `Найдено несколько тегов <title> (${it.count}) — должен быть один`,
        multiple_main: (it) => `Найдено несколько видимых блоков <main> (${it.count}) — рекомендуется один`,
        unexpected_close: (it) => `Лишний или неожиданный закрывающий тег ${it.detail || ''}`,
        unclosed_tag: (it) => `Незакрытый HTML-тег ${it.detail || ''}`,
        nested_interactive: (it) => `Недопустимая вложенность интерактивного тега ${it.detail || ''} внутри <a>/<button>`,
        duplicate_id: (it) => `Дубль атрибута id (${it.count} раза, строки: ${it.detail || ''})`,
        duplicate_wp_menu_ids: (it) => `Дубли id меню WordPress menu-item-* (${it.count} шт. — десктоп + мобильное меню)`,
        empty_attr: (it) => `Пустой атрибут ${it.detail || ''}`,
        js_void_href: 'Ссылка с javascript: в href — лучше использовать <button>',
        deprecated_tag: (it) => `Устаревший HTML-тег <${it.detail || ''}>`,
      },
      repTitle: '🏆 Индекс доверия и репутация домена',
      repCheckBtn: 'Проверить DR в Ahrefs',
      repTrustLbl: 'Индекс доверия (Trust Score)',
      repAgeLbl: 'Возраст домена (RDAP)',
      repAgeNa: 'Недоступно (RDAP)',
      repAgeUnitY: 'г.',
      repAgeUnitM: 'мес.',
      repAgeSince: 'с',
      repAgeExp: 'до',
      repAhrefsLbl: 'Ahrefs Domain Rating (DR)',
      repOprLbl: 'OpenPageRank (0–10)',
      repTrancoLbl: 'Глобальный рейтинг Tranco',
      repTrancoOut: 'Вне топ-1M',
      repTrancoSub: 'Мировой рейтинг популярности (по трафику и DNS)',
      repTrancoHitSub: 'Позиция в мире по трафику и DNS',
      repAhrefsRankSub: 'Глобальный ранг Ahrefs:',
      repNoteMissing: 'Trust Score рассчитывается по возрасту домена (RDAP), HTTPS/HSTS, SPF/DMARC, DNSSEC, robots/sitemap/Schema и рейтингу Tranco. Внешний DR можно проверить кнопкой Ahrefs выше.',
      repNoteOk: 'Показатели получены из официального Ahrefs API, RDAP и открытого рейтинга Tranco Top 1M.',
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
      leadSubmit: 'Отправить заявку',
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
      foundValLabel: 'Extracted from page:',
      notFoundText: 'Not found',
      charsUnit: 'chars',
      codeIssuesTitle: '🧩 HTML Code Error Check',
      codeIssuesHint: 'Click any issue to inspect surrounding code and learn how to fix it',
      elinksTitle: '🌐 External Links (Outbound)',
      elinksHint: (t, d, c) => `Unique external links: ${t} (domains: ${d}, HTTP checked: ${c})`,
      elinksDofollowPill: (n) => `dofollow: ${n}`,
      elinksNofollowPill: (n) => `nofollow: ${n}`,
      elinksOkPill: (n) => `✅ OK: ${n}`,
      elinksRedirPill: (n) => `↪️ 301/302: ${n}`,
      elinksBrokenPill: (n) => `❌ Broken: ${n}`,
      elinksFilterAll: 'All',
      elinksFilterDofollow: 'dofollow',
      elinksFilterNofollow: 'nofollow',
      elinksFilterBroken: 'Broken',
      elinksFilterRedir: 'Redirects',
      elinksFilterOk: 'OK',
      elinksEmpty: 'No links match this filter.',
      elinksNoLinks: 'No outbound links to external domains found on this page ✅',
      elinksNoAnchor: '(no text)',
      elinksBlocked: 'bot block',
      elinksUnchecked: 'unchecked',
      elinksErrTimeout: 'Timeout / error',
      codeWhyLabel: 'Why it matters:',
      codeFixLabel: 'How to fix:',
      codeCtxLabel: 'Code context',
      codeWhy: {
        missing_doctype: 'Without <!DOCTYPE html>, browsers fall back to Quirks Mode, breaking CSS layouts and sizing.',
        unclosed_comment: 'An unclosed <!-- comment swallows all HTML and scripts until the end of the page.',
        multiple_title: 'Search engines expect one <title> inside <head>. Duplicates confuse snippet selection.',
        multiple_main: 'Only one visible <main> landmark should exist so screen readers can locate primary content.',
        unexpected_close: 'A stray closing tag with no matching opening tag corrupts DOM nesting below it.',
        unclosed_tag: 'An opened tag lacks a matching closing tag, forcing the browser to auto-close it at EOF and potentially breaking layout or JS.',
        nested_interactive: 'Nesting <a> or <button> inside one another is invalid HTML5 and breaks clicks and keyboard focus.',
        duplicate_id: 'Every id must be unique per document. Duplicates break getElementById(), #anchors, and <label for="...">. ',
        duplicate_wp_menu_ids: 'Common WordPress + theme quirk: wp_nav_menu() renders id="menu-item-*" twice (desktop + mobile off-canvas nav). Minimal SEO impact, though it may affect accessibility and JS.',
        empty_attr: 'An empty src="" can trigger an extra request to the HTML page itself.',
        js_void_href: 'javascript: links hurt SEO, middle-click behavior, and accessibility.',
        deprecated_tag: 'Removed from HTML5 and may render inconsistently across modern browsers.',
      },
      codeFix: {
        missing_doctype: 'Add <!DOCTYPE html> as the very first line of your document template.',
        unclosed_comment: 'Locate <!-- at the indicated line and add the closing -->.',
        multiple_title: 'Keep a single <title> inside <head> and remove duplicates.',
        multiple_main: 'Keep one <main> and convert extra ones to <section> or <div>.',
        unexpected_close: (it) => `Check parent tags above and remove the stray ${it.detail || 'closing tag'} (or add its missing opening tag).`,
        unclosed_tag: (it) => { const c = String(it.detail || '').replace('<', '</'); return it.closedBy ? `Found ${it.detail} unclosed — encountered ${it.closedBy} before ${c}. Add ${c} before ${it.closedBy}.` : `Find where this container should end (often in header/footer templates) and add ${c}.`; },
        nested_interactive: 'Place the interactive elements side by side or wrap with a non-interactive <div> / <span>.',
        duplicate_id: (it) => `Rename duplicate ${it.snippet || 'id'} so each element has a unique ID (lines: ${it.detail || ''}).`,
        duplicate_wp_menu_ids: (it) => `Add add_filter('nav_menu_item_id', '__return_empty_string'); to your child theme's functions.php — CSS classes remain intact. Examples: ${it.detail || ''}`,
        empty_attr: (it) => `Provide a valid URL in ${it.detail || 'the attribute'} or remove the empty tag.`,
        js_void_href: 'Replace <a href="javascript:..."> with a <button type="button">.',
        deprecated_tag: 'Replace the obsolete tag with modern HTML5/CSS styling.',
      },
      codeErrorsPill: (n) => `❌ Errors: ${n}`,
      codeWarnsPill: (n) => `⚠️ Warnings: ${n}`,
      codeOkBox: '✅ No HTML markup or syntax errors detected!',
      codeLineLabel: (n) => `Line ${n}`,
      codeErrLabel: 'ERROR',
      codeWarnLabel: 'WARN',
      codeMsgs: {
        missing_doctype: 'Missing <!DOCTYPE html> declaration (may trigger Quirks Mode)',
        unclosed_comment: 'Unclosed HTML comment <!-- without -->',
        multiple_title: (it) => `Multiple <title> tags found (${it.count}) — should be exactly one`,
        multiple_main: (it) => `Multiple visible <main> elements found (${it.count}) — prefer one`,
        unexpected_close: (it) => `Unexpected or stray closing tag ${it.detail || ''}`,
        unclosed_tag: (it) => `Unclosed HTML tag ${it.detail || ''}`,
        nested_interactive: (it) => `Invalid nested interactive element ${it.detail || ''} inside <a>/<button>`,
        duplicate_id: (it) => `Duplicate id attribute (${it.count} times, lines: ${it.detail || ''})`,
        duplicate_wp_menu_ids: (it) => `Duplicate WordPress menu-item-* IDs (${it.count} items — desktop + mobile nav)`,
        empty_attr: (it) => `Empty attribute ${it.detail || ''}`,
        js_void_href: 'Link uses javascript: in href — prefer a <button>',
        deprecated_tag: (it) => `Deprecated HTML tag <${it.detail || ''}>`,
      },
      repTitle: '🏆 Domain Trust Score & Reputation',
      repCheckBtn: 'Check DR on Ahrefs',
      repTrustLbl: 'Domain Trust Score',
      repAgeLbl: 'Domain Age (RDAP)',
      repAgeNa: 'Unavailable (RDAP)',
      repAgeUnitY: 'y',
      repAgeUnitM: 'mo',
      repAgeSince: 'since',
      repAgeExp: 'until',
      repAhrefsLbl: 'Ahrefs Domain Rating (DR)',
      repOprLbl: 'OpenPageRank (0–10)',
      repTrancoLbl: 'Tranco Global Rank',
      repTrancoOut: 'Outside Top 1M',
      repTrancoSub: 'Public global popularity rank (traffic & DNS)',
      repTrancoHitSub: 'Global popularity rank (traffic & DNS)',
      repAhrefsRankSub: 'Ahrefs Rank:',
      repNoteMissing: 'Trust Score combines domain age (RDAP), HTTPS/HSTS, SPF/DMARC, DNSSEC, robots/sitemap/Schema, and Tranco rank. Use the Ahrefs button above for external DR.',
      repNoteOk: 'Fetched from official Ahrefs API, RDAP, and the public Tranco Top 1M list.',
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
      leadSubmit: 'Send Request',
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
    setText('i18nCodeIssuesTitle', dict.codeIssuesTitle);
    setText('i18nCodeIssuesHint', dict.codeIssuesHint);
    setText('i18nElinksTitle', dict.elinksTitle);
    setText('i18nElinksAll', dict.elinksFilterAll);
    setText('i18nElinksDofollow', dict.elinksFilterDofollow);
    setText('i18nElinksNofollow', dict.elinksFilterNofollow);
    setText('i18nElinksBroken', dict.elinksFilterBroken);
    setText('i18nElinksRedir', dict.elinksFilterRedir);
    setText('i18nElinksOk', dict.elinksFilterOk);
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

  function getCheckSampleHtml(checkId) {
    const m = (lastReport && lastReport.meta) || {};
    const wrap = (label, text, empty = false) => `
      <div class="check-detail-sample">
        <div class="check-sample-label">${escapeHtml(label)}</div>
        <div class="check-sample-text${empty ? ' check-sample-empty' : ''}">${escapeHtml(text)}</div>
      </div>
    `;
    if (checkId === 'title') {
      return m.title
        ? wrap(`${dict.foundValLabel} (${m.title.length} ${dict.charsUnit})`, m.title)
        : wrap(dict.foundValLabel, dict.notFoundText, true);
    }
    if (checkId === 'description') {
      return m.description
        ? wrap(`${dict.foundValLabel} (${m.description.length} ${dict.charsUnit})`, m.description)
        : wrap(dict.foundValLabel, dict.notFoundText, true);
    }
    if (checkId === 'h1') {
      const h1s = Array.isArray(m.h1s) ? m.h1s.filter(Boolean) : [];
      return h1s.length
        ? wrap(`${dict.foundValLabel} (${h1s.length})`, h1s.map((v, i) => (h1s.length > 1 ? `#${i + 1}: ${v}` : v)).join('\n'))
        : wrap(dict.foundValLabel, dict.notFoundText, true);
    }
    if (checkId === 'canonical') {
      return m.canonical
        ? wrap(dict.foundValLabel, m.canonical)
        : wrap(dict.foundValLabel, dict.notFoundText, true);
    }
    if (checkId === 'robots_index') {
      return wrap(dict.foundValLabel, m.robots || 'index, follow (default)');
    }
    if (checkId === 'og_tags') {
      const lines = [
        `og:title: ${m.ogTitle || '—'}`,
        `og:description: ${m.ogDescription || '—'}`,
        `og:image: ${m.ogImage || '—'}`,
      ].join('\n');
      return wrap(dict.foundValLabel, lines, !m.ogTitle && !m.ogDescription && !m.ogImage);
    }
    if (checkId === 'html_lang') {
      return m.lang ? wrap(dict.foundValLabel, m.lang) : wrap(dict.foundValLabel, dict.notFoundText, true);
    }
    return '';
  }

  function getBrandIcon(rawName) {
    const n = String(rawName || '').toLowerCase();
    const svg = (inner, vb = '0 0 24 24') => `<svg class="brand-ico" viewBox="${vb}" aria-hidden="true">${inner}</svg>`;
    const badge = (bg, fg, txt, fs = 11) => svg(`<rect width="24" height="24" rx="6" fill="${bg}"/><text x="12" y="16" text-anchor="middle" fill="${fg}" font-family="Inter,Arial,sans-serif" font-weight="800" font-size="${fs}">${txt}</text>`);
    if (n.includes('wordpress')) return svg('<circle cx="12" cy="12" r="10.5" fill="#21759b"/><path d="M5.1 9.1l3.6 9.8c-.9-.4-1.7-1-2.4-1.8a8.4 8.4 0 0 1-1.2-8zm6.9 3.6l2.4 6.6a8.4 8.4 0 0 1-4.6.1l2.2-6.7zm7.1-2.8a8.4 8.4 0 0 1-2.9 9l2.4-7c.3-.8.4-1.4.5-2zm-1-2.7c-.8 0-1.3.7-1.3 1.4 0 .6.4 1.2.8 1.8.3.6.7 1.3.7 2.4 0 .7-.3 1.6-.6 2.7l-.8 2.7-2.9-8.6c.5 0 .9-.1.9-.1.4 0 .4-.7 0-.7 0 0-1.3.1-2.1.1-.8 0-2.1-.1-2.1-.1-.4 0-.5.7 0 .7 0 0 .4 0 .8.1l1.2 3.3-1.7 5.1-2.8-8.4c.5 0 .9-.1.9-.1.4 0 .4-.7 0-.7 0 0-1.3.1-2.1.1h-.5A8.4 8.4 0 0 1 18.1 7.2z" fill="#fff"/>');
    if (n.includes('woocommerce')) return svg('<rect x="1" y="3" width="22" height="15" rx="4" fill="#96588a"/><path d="M9 18l3 4 1.5-4z" fill="#96588a"/><text x="12" y="13.5" text-anchor="middle" fill="#fff" font-family="Inter,Arial,sans-serif" font-weight="800" font-size="8.2">Woo</text>');
    if (n.includes('elementor')) return svg('<circle cx="12" cy="12" r="11" fill="#92003b"/><rect x="7" y="7" width="2.4" height="10" fill="#fff"/><rect x="11.6" y="7" width="5.4" height="2.2" fill="#fff"/><rect x="11.6" y="10.9" width="5.4" height="2.2" fill="#fff"/><rect x="11.6" y="14.8" width="5.4" height="2.2" fill="#fff"/>');
    if (n.includes('shopify')) return svg('<path d="M6 7l1.2-1.2L17 5l2 16-13 2L6 7z" fill="#95bf47"/><path d="M9.5 6.5C9.5 4.2 10.6 2.5 12 2.5s2.5 1.5 2.5 3.6" fill="none" stroke="#95bf47" stroke-width="1.8"/><text x="12.5" y="16.5" text-anchor="middle" fill="#fff" font-family="Inter,Arial,sans-serif" font-weight="800" font-size="10.5">S</text>');
    if (n.includes('opencart')) return badge('#2bb5e8', '#fff', 'OC', 9.5);
    if (n.includes('prestashop')) return badge('#df0067', '#fff', 'PS', 9.5);
    if (n.includes('magento')) return svg('<polygon points="12,1.5 21,6.7 21,17.3 18,19 18,8.5 12,5 6,8.5 6,19 3,17.3 3,6.7" fill="#ee672f"/><polygon points="12,9.5 14.5,11 14.5,21 12,22.5 9.5,21 9.5,11" fill="#ee672f"/>');
    if (n.includes('bitrix')) return badge('#c4122f', '#fff', '1C', 9.5);
    if (n.includes('tilda')) return badge('#111827', '#fff', 'T', 13);
    if (n.includes('webflow')) return badge('#4353ff', '#fff', 'W', 11.5);
    if (n.includes('wix')) return badge('#18181b', '#fff', 'Wix', 8);
    if (n.includes('squarespace')) return badge('#27272a', '#fff', 'SQ', 9);
    if (n.includes('drupal')) return svg('<path d="M12 2C9.5 6.2 5 9.8 5 14.5a7 7 0 0 0 14 0C19 9.8 14.5 6.2 12 2z" fill="#0678be"/>');
    if (n.includes('joomla')) return badge('#f44321', '#fff', 'J', 12.5);
    if (n.includes('horoshop') || n.includes('хорошоп')) return badge('#ff6b00', '#fff', 'H', 12.5);
    if (n.includes('prom.ua')) return badge('#7b2cbf', '#fff', 'P', 12.5);
    if (n.includes('cs-cart')) return badge('#0284c7', '#fff', 'CS', 9.5);
    if (n.includes('modx')) return badge('#82af3a', '#fff', 'M', 12);
    if (n.includes('ghost')) return badge('#18181b', '#f8fafc', 'G', 12);
    if (n.includes('mediawiki')) return badge('#334155', '#fff', 'W', 11.5);
    if (n.includes('datalife')) return badge('#2563eb', '#fff', 'D', 12);
    if (n.includes('cloudflare')) return svg('<path d="M17.7 16.5H6.2a3.7 3.7 0 0 1-.4-7.4 5.2 5.2 0 0 1 10.1-.8 3.6 3.6 0 0 1 1.8 8.2z" fill="#f38020"/><path d="M17.7 16.5h2.2a2.6 2.6 0 0 0-.3-5.2 3.1 3.1 0 0 0-3-1.9l-1 7.1z" fill="#faad3f"/>');
    if (n.includes('tailwind')) return svg('<path d="M12 6c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.7 1.9 1.3C13.4 10.9 14.6 12 17 12c2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.7-1.9-1.3C15.6 7.1 14.4 6 12 6zM7 12c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.7 1.9 1.3C8.4 16.9 9.6 18 12 18c2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.7-1.9-1.3C10.6 13.1 9.4 12 7 12z" fill="#38bdf8"/>');
    if (n.includes('bootstrap')) return badge('#7952b3', '#fff', 'B', 13);
    if (n.includes('jquery')) return badge('#0769ad', '#fff', 'jQ', 10);
    if (n.includes('swiper')) return badge('#0080ff', '#fff', 'Sw', 9.5);
    if (n.includes('gsap')) return badge('#88ce02', '#0b1904', 'G', 12.5);
    if (n.includes('font awesome')) return svg('<path d="M5 3v18" stroke="#538dd7" stroke-width="2.4" stroke-linecap="round"/><path d="M6 4h12l-2.8 4.5L18 13H6V4z" fill="#538dd7"/>');
    if (n.includes('next.js')) return svg('<circle cx="12" cy="12" r="10.5" fill="#0f172a" stroke="#e2e8f0" stroke-width="1.3"/><path d="M8.5 16.5V7.8l8.8 11.2M15.5 7.5v5.5" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/>');
    if (n.includes('nuxt')) return badge('#00dc82', '#042f2e', 'N', 12.5);
    if (n.includes('react')) return svg('<circle cx="12" cy="12" r="2" fill="#61dafb"/><ellipse cx="12" cy="12" rx="10" ry="4" fill="none" stroke="#61dafb" stroke-width="1.4"/><ellipse cx="12" cy="12" rx="10" ry="4" fill="none" stroke="#61dafb" stroke-width="1.4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" fill="none" stroke="#61dafb" stroke-width="1.4" transform="rotate(120 12 12)"/>');
    if (n.includes('vue')) return svg('<polygon points="2,4 12,21 22,4 18,4 12,14.5 6,4" fill="#41b883"/><polygon points="6,4 12,14.5 18,4 14.5,4 12,8.5 9.5,4" fill="#35495e"/>');
    if (n.includes('angular')) return svg('<polygon points="12,2 21,5.2 19.6,17.2 12,22 4.4,17.2 3,5.2" fill="#dd0031"/><path d="M12 6l-4.5 10.5h2l.9-2.2h3.2l.9 2.2h2L12 6zm0 3.7l1 2.7h-2l1-2.7z" fill="#fff"/>');
    if (n.includes('svelte')) return badge('#ff3e00', '#fff', 'S', 12.5);
    if (n.includes('astro')) return badge('#ff5d01', '#fff', 'A', 12.5);
    if (n.includes('express')) return badge('#334155', '#fff', 'Ex', 9.5);
    if (n.includes('php')) return badge('#777bb4', '#fff', 'PHP', 7.2);
    if (n.includes('asp.net')) return badge('#512bd4', '#fff', '.N', 9.5);
    if (n.includes('google analytics') || n.includes('ga4')) return svg('<rect x="16" y="3" width="4.6" height="18" rx="2.3" fill="#f9ab00"/><rect x="9.7" y="10" width="4.6" height="11" rx="2.3" fill="#e37400"/><circle cx="5.7" cy="18.7" r="2.3" fill="#e37400"/>');
    if (n.includes('tag manager') || n.includes('gtm')) return svg('<rect x="4" y="4" width="16" height="16" rx="4" transform="rotate(45 12 12)" fill="#4285f4"/><circle cx="12" cy="12" r="2.5" fill="#fff"/>');
    if (n.includes('meta pixel')) return badge('#0668e1', '#fff', 'M', 12);
    if (n.includes('tiktok')) return badge('#111827', '#25f4ee', '♪', 13);
    if (n.includes('clarity')) return badge('#0078d4', '#fff', 'C', 12.5);
    if (n.includes('hotjar')) return badge('#ff3c00', '#fff', 'hj', 9.5);
    if (n.includes('plausible')) return badge('#5850ec', '#fff', 'P', 12.5);
    if (n.includes('binotel')) return badge('#00a651', '#fff', 'B', 12.5);
    if (n.includes('jivosite')) return badge('#27c162', '#fff', 'J', 12.5);
    if (n.includes('crisp')) return badge('#1972f5', '#fff', 'Cr', 9.5);
    if (n.includes('intercom')) return badge('#286efa', '#fff', 'In', 9.5);
    if (n.includes('zendesk')) return badge('#03363d', '#fff', 'Z', 12.5);
    if (n.includes('hubspot')) return badge('#ff7a59', '#fff', 'H', 12.5);
    if (n.includes('sendpulse')) return badge('#0095ff', '#fff', 'SP', 9.5);
    if (n.includes('keycrm')) return badge('#7c3aed', '#fff', 'K', 12.5);
    if (n.includes('captcha') || n.includes('turnstile')) return svg('<path d="M12 2L4 5.5v6.2c0 5 3.4 9.2 8 10.3 4.6-1.1 8-5.3 8-10.3V5.5L12 2z" fill="#0ea5e9"/><path d="M8.5 12l2.3 2.3 4.7-4.7" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/>');
    if (n.includes('vercel')) return svg('<polygon points="12,3 22,20 2,20" fill="#fff"/>');
    if (n.includes('netlify')) return badge('#00c7b7', '#042f2e', 'N', 12.5);
    if (n.includes('aws') || n.includes('amazon')) return badge('#ff9900', '#111827', 'AWS', 7);
    if (n.includes('fastly')) return badge('#ff282d', '#fff', 'F', 12.5);
    if (n.includes('github')) return badge('#18181b', '#fff', 'GH', 9);
    if (n.includes('fly.io')) return badge('#8b5cf6', '#fff', 'Fly', 8);
    if (n.includes('render')) return badge('#10b981', '#042f2e', 'R', 12.5);
    if (n.includes('wp engine')) return badge('#0ecad4', '#042f2e', 'WP', 9);
    if (n.includes('nginx')) return svg('<polygon points="12,2 21,7 21,17 12,22 3,17 3,7" fill="#009639"/><path d="M8.5 16V8l7 8V8" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>');
    if (n.includes('apache')) return badge('#d22128', '#fff', 'A', 12.5);
    if (n.includes('litespeed')) return badge('#22c55e', '#052e16', 'LS', 9.5);
    if (n.includes('caddy')) return badge('#1f88c0', '#fff', 'C', 12.5);
    if (n.includes('iis') || n.includes('microsoft')) return badge('#0078d4', '#fff', 'MS', 9);
    if (n.includes('hetzner')) return badge('#d50c2d', '#fff', 'H', 12.5);
    if (n.includes('digitalocean')) return badge('#0080ff', '#fff', 'DO', 9);
    if (n.includes('google workspace')) return badge('#ea4335', '#fff', 'G', 12.5);
    if (n.includes('google cloud')) return badge('#4285f4', '#fff', 'GC', 9);
    if (n.includes('azure')) return badge('#0078d4', '#fff', 'Az', 9.5);
    if (n.includes('godaddy')) return badge('#1bdbdb', '#042f2e', 'GD', 9);
    if (n.includes('namecheap')) return badge('#de3723', '#fff', 'NC', 9);
    if (n.includes('hostinger')) return badge('#673de6', '#fff', 'H', 12.5);
    if (n.includes('ovh')) return badge('#1d4ed8', '#fff', 'OVH', 6.8);
    if (n.includes('akamai') || n.includes('linode')) return badge('#0096d6', '#fff', 'Ak', 9.5);
    if (n.includes('ukraine.com') || n.includes('hosting ukraine')) return badge('#0284c7', '#fff', 'UA', 9);
    if (n.includes('nic.ua')) return badge('#0ea5e9', '#fff', 'NIC', 7);
    if (n.includes('mirohost')) return badge('#06b6d4', '#042f2e', 'MH', 9);
    if (n.includes('cityhost')) return badge('#16a34a', '#fff', 'CH', 9);
    if (n.includes('freehost')) return badge('#f59e0b', '#111827', 'FH', 9);
    if (n.includes('zoho')) return badge('#c8202b', '#fff', 'Z', 12.5);
    if (n.includes('proton')) return badge('#6d4aff', '#fff', 'P', 12.5);
    if (n.includes('mailgun')) return badge('#f06b66', '#fff', 'MG', 9);
    if (n.includes('sendgrid')) return badge('#1a82e2', '#fff', 'SG', 9);
    if (n.includes('fastmail')) return badge('#234b8a', '#fff', 'FM', 9);
    if (n.includes('ukr.net')) return badge('#facc15', '#111827', 'UN', 9);
    if (n.includes('mx') || n.includes('mail')) return svg('<rect x="2.5" y="5" width="19" height="14" rx="2.5" fill="none" stroke="#38bdf8" stroke-width="1.8"/><path d="M3.5 6.5l8.5 6 8.5-6" fill="none" stroke="#38bdf8" stroke-width="1.8"/>');
    if (n.includes('custom') || n.includes('самопис')) return svg('<path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 5l-4 14" fill="none" stroke="#22d3ee" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>');
    return '';
  }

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
        const sampleHtml = getCheckSampleHtml(c.id);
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
              ${sampleHtml}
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
      const cmsPills = cmsList.map((x) => `<span class="tech-pill pill-cms">${getBrandIcon(x)}${escapeHtml(x)}</span>`).join('');
      const genLine = tech.generator ? `<div class="tech-sub">Generator: ${escapeHtml(tech.generator)}</div>` : '';

      const hostParts = [];
      if (dns.hosting) hostParts.push(dns.hosting);
      if (dns.country) hostParts.push(`${dns.city ? dns.city + ', ' : ''}${dns.country}${dns.countryCode ? ' (' + dns.countryCode + ')' : ''}`);
      const hostPrimary = dns.hosting || (Array.isArray(tech.cdnHosting) && tech.cdnHosting[0]) || tech.server || tl.notDetected;
      const hostBadges = [
        ...(Array.isArray(tech.cdnHosting) ? tech.cdnHosting : []),
        ...(tech.poweredBy ? [tech.poweredBy] : []),
      ].filter((v, i, arr) => arr.indexOf(v) === i).map((x) => `<span class="tech-pill">${getBrandIcon(x)}${escapeHtml(x)}</span>`).join('');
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
        ? tech.frameworks.map((x) => `<span class="tech-pill">${getBrandIcon(x)}${escapeHtml(x)}</span>`).join('')
        : `<span class="tech-sub">${escapeHtml(tl.notDetected)}</span>`;

      const anPills = Array.isArray(tech.analytics) && tech.analytics.length
        ? tech.analytics.map((x) => `<span class="tech-pill">${getBrandIcon(x)}${escapeHtml(x)}</span>`).join('')
        : `<span class="tech-sub">${escapeHtml(tl.notDetected)}</span>`;

      techGrid.innerHTML = `
        <div class="tech-box">
          <div class="tech-label">${escapeHtml(tl.cms)}</div>
          <div class="tech-pills">${cmsPills}</div>
          ${genLine}
        </div>
        <div class="tech-box">
          <div class="tech-label">${escapeHtml(tl.hosting)}</div>
          <div class="tech-primary">${getBrandIcon(hostPrimary)}${escapeHtml(hostPrimary)}</div>
          ${ipLine ? `<div class="tech-sub">${escapeHtml(ipLine)}</div>` : ''}
          ${hostBadges ? `<div class="tech-pills">${hostBadges}</div>` : ''}
        </div>
        <div class="tech-box">
          <div class="tech-label">${escapeHtml(tl.dns)}</div>
          <div class="tech-primary">${getBrandIcon(dnsPrimary)}${escapeHtml(dnsPrimary)}</div>
          <div class="tech-sub" style="white-space:pre-line;">${escapeHtml(nsLine)}</div>
        </div>
        <div class="tech-box">
          <div class="tech-label">${escapeHtml(tl.mail)}</div>
          <div class="tech-primary">${getBrandIcon(mailPrimary)}${escapeHtml(mailPrimary)}</div>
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
      const hasRegDate = Boolean(rep.registeredAt) && Number.isFinite(Date.parse(rep.registeredAt));
      const fmtShortDate = (iso) => {
        try {
          return new Date(iso).toLocaleDateString(lang === 'en' ? 'en-GB' : (lang === 'ru' ? 'ru-RU' : 'uk-UA'));
        } catch { return String(iso).slice(0, 10); }
      };
      const fmtAge = (iso) => {
        const diffDays = Math.max(0, Math.floor((Date.now() - Date.parse(iso)) / 86400000));
        const yrs = Math.floor(diffDays / 365.25);
        const mos = Math.floor((diffDays % 365.25) / 30.4);
        if (yrs > 0) return `${yrs} ${dict.repAgeUnitY}${mos > 0 ? ` ${mos} ${dict.repAgeUnitM}` : ''}`;
        return `${Math.max(1, mos)} ${dict.repAgeUnitM}`;
      };

      // Transparent composite Domain Trust Score (0-100) from real verified signals
      const dnsObj = data.dns || {};
      const shObj = data.securityHeaders || {};
      let earned = 0;
      let maxPts = 0;
      const factors = [];
      if (hasRegDate) {
        const ageY = (Date.now() - Date.parse(rep.registeredAt)) / (365.25 * 86400000);
        maxPts += 35;
        earned += ageY >= 10 ? 35 : (ageY >= 5 ? 28 : (ageY >= 2 ? 22 : (ageY >= 1 ? 16 : (ageY >= 0.25 ? 10 : 4))));
        factors.push(fmtAge(rep.registeredAt));
      }
      maxPts += 20;
      if (data.https) { earned += 12; factors.push('HTTPS'); }
      if (shObj.hsts) { earned += 8; factors.push('HSTS'); }
      maxPts += 20;
      if (dnsObj.hasSpf) { earned += 10; factors.push('SPF'); }
      if (dnsObj.hasDmarc) { earned += 10; factors.push('DMARC'); }
      maxPts += 10;
      if (rep.dnssec) { earned += 10; factors.push('DNSSEC'); }
      maxPts += 15;
      if (data.robotsOk) { earned += 5; factors.push('robots'); }
      if (data.sitemapOk) { earned += 5; factors.push('sitemap'); }
      if (data.hasJsonLd) { earned += 5; factors.push('Schema'); }
      let trustScore = maxPts ? Math.round((earned / maxPts) * 100) : 0;
      if (trancoHasVal) { trustScore = Math.min(100, trustScore + 10); factors.push('Tranco'); }
      const trustColor = gradeColor(trustScore);

      const boxes = [];
      boxes.push(`
        <div class="rep-box">
          <div class="rep-k">${escapeHtml(dict.repTrustLbl)}</div>
          <div class="rep-v" style="color:${trustColor}">${trustScore} / 100</div>
          <div class="rep-bar-track"><div class="rep-bar-fill" style="width:${Math.max(4, trustScore)}%;background:${trustColor};"></div></div>
          <div class="rep-sub">${escapeHtml(factors.slice(0, 6).join(' · ') || '—')}</div>
        </div>
      `);

      boxes.push(`
        <div class="rep-box">
          <div class="rep-k">${escapeHtml(dict.repAgeLbl)}</div>
          <div class="rep-v${hasRegDate ? '' : ' is-muted'}">${hasRegDate ? escapeHtml(fmtAge(rep.registeredAt)) : escapeHtml(dict.repAgeNa)}</div>
          <div class="rep-sub">${hasRegDate ? escapeHtml(`${dict.repAgeSince} ${fmtShortDate(rep.registeredAt)}${rep.expiresAt ? ` · ${dict.repAgeExp} ${fmtShortDate(rep.expiresAt)}` : ''}`) : ''}</div>
          <div class="tech-pills" style="margin-top:2px;"><span class="tech-pill ${rep.dnssec ? 'pill-ok' : 'pill-miss'}">DNSSEC ${rep.dnssec ? '✓' : '✗'}</span></div>
        </div>
      `);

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

    // HTML Code Error Check card
    const codeCard = document.getElementById('codeIssuesCard');
    const codePills = document.getElementById('codeIssuesPills');
    const codeList = document.getElementById('codeIssuesList');
    if (codeCard && codeList && codePills) {
      const ci = data.codeIssues || { errorCount: 0, warnCount: 0, issues: [] };
      const list = Array.isArray(ci.issues) ? ci.issues : [];
      const errN = Number(ci.errorCount) || 0;
      const warnN = Number(ci.warnCount) || 0;
      codePills.innerHTML = `
        <span class="stat-pill ${errN ? 'pill-fail' : 'pill-pass'}">${escapeHtml(dict.codeErrorsPill(errN))}</span>
        <span class="stat-pill ${warnN ? 'pill-warn' : 'pill-pass'}">${escapeHtml(dict.codeWarnsPill(warnN))}</span>
      `;
      if (!list.length) {
        codeList.innerHTML = `<div class="all-good-box">${escapeHtml(dict.codeOkBox)}</div>`;
      } else {
        codeList.innerHTML = list.map((it) => {
          const isErr = it.severity === 'error';
          const msgDef = dict.codeMsgs && dict.codeMsgs[it.code];
          const msgText = typeof msgDef === 'function' ? msgDef(it) : (msgDef || it.code);
          const whyText = (dict.codeWhy && dict.codeWhy[it.code]) || '';
          const fixDef = dict.codeFix && dict.codeFix[it.code];
          const fixText = typeof fixDef === 'function' ? fixDef(it) : (fixDef || '');
          const ctxArr = Array.isArray(it.context) ? it.context : [];
          const renderCtxText = (l) => {
            const t = String(l.text || '');
            if (l.hit && Number.isFinite(l.hlStart) && Number.isFinite(l.hlEnd) && l.hlEnd > l.hlStart && l.hlStart >= 0 && l.hlStart < t.length) {
              return `${escapeHtml(t.slice(0, l.hlStart))}<mark class="code-hit-mark">${escapeHtml(t.slice(l.hlStart, l.hlEnd))}</mark>${escapeHtml(t.slice(l.hlEnd))}`;
            }
            return escapeHtml(t);
          };
          const locTxt = it.col > 1 ? `${dict.codeLineLabel(it.line || 1)}:${it.col}` : dict.codeLineLabel(it.line || 1);
          const ctxHtml = ctxArr.length
            ? `<div class="check-sample-label">${escapeHtml(dict.codeCtxLabel)} (${escapeHtml(locTxt)})</div><div class="code-ctx-box">${ctxArr.map((l) => `<div class="code-ctx-line${l.hit ? ' is-hit' : ''}"><span class="code-ctx-ln">${Number(l.ln) || 0}</span><span class="code-ctx-txt">${renderCtxText(l)}</span></div>`).join('')}</div>`
            : '';
          return `
            <div class="code-issue-item ${isErr ? 'is-error' : 'is-warn'}">
              <div class="code-issue-row" role="button" tabindex="0" aria-expanded="false">
                <span class="code-issue-badge">${escapeHtml(isErr ? dict.codeErrLabel : dict.codeWarnLabel)}</span>
                <div>
                  <div class="code-issue-title">${escapeHtml(msgText)}${it.closedBy ? ` <span style="color:#fda4af;font-weight:700;">→ ${escapeHtml(it.closedBy)}</span>` : ''}</div>
                  ${it.snippet ? `<div class="code-issue-snip">${escapeHtml(it.snippet)}</div>` : ''}
                </div>
                <span class="code-issue-line">${escapeHtml(locTxt)}</span>
                <span class="check-chevron" aria-hidden="true">▾</span>
              </div>
              <div class="code-issue-detail" hidden>
                ${ctxHtml}
                ${whyText ? `<div class="check-detail-row"><strong>${escapeHtml(dict.codeWhyLabel)}</strong> ${escapeHtml(whyText)}</div>` : ''}
                ${fixText ? `<div class="check-detail-row check-detail-fix"><strong>${escapeHtml(dict.codeFixLabel)}</strong> ${escapeHtml(fixText)}</div>` : ''}
              </div>
            </div>
          `;
        }).join('');
        codeList.querySelectorAll('.code-issue-item').forEach((item) => {
          const row = item.querySelector('.code-issue-row');
          const detail = item.querySelector('.code-issue-detail');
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
      codeCard.hidden = false;
    }

    // External Links Check card
    const elCard = document.getElementById('externalLinksCard');
    const elHint = document.getElementById('i18nElinksHint');
    const elPills = document.getElementById('externalLinksPills');
    const elList = document.getElementById('externalLinksList');
    const elFilters = document.getElementById('externalLinksFilters');
    if (elCard && elList && elPills) {
      const elc = data.externalLinksCheck;
      if (elc && Array.isArray(elc.items)) {
        const items = elc.items;
        const hostCount = Array.isArray(elc.uniqueHosts) ? elc.uniqueHosts.length : 0;
        const dfN = Number(elc.dofollowCount) || 0;
        const nfN = Number(elc.nofollowCount) || 0;
        const brokenN = Number(elc.brokenCount) || 0;
        const redirN = Number(elc.redirectCount) || 0;
        const okN = Number(elc.okCount) || 0;
        if (elHint) elHint.textContent = dict.elinksHint(Number(elc.totalFound) || 0, hostCount, Number(elc.checkedCount) || 0);
        elPills.innerHTML = `
          ${brokenN ? `<span class="stat-pill pill-fail">${escapeHtml(dict.elinksBrokenPill(brokenN))}</span>` : ''}
          ${redirN ? `<span class="stat-pill pill-warn">${escapeHtml(dict.elinksRedirPill(redirN))}</span>` : ''}
          <span class="stat-pill pill-pass">${escapeHtml(dict.elinksOkPill(okN))}</span>
          <span class="stat-pill">${escapeHtml(dict.elinksDofollowPill(dfN))}</span>
          <span class="stat-pill">${escapeHtml(dict.elinksNofollowPill(nfN))}</span>
        `;
        const renderElinks = (mode) => {
          if (!items.length) {
            elList.innerHTML = `<div class="all-good-box">${escapeHtml(dict.elinksNoLinks)}</div>`;
            return;
          }
          const isNf = (x) => Boolean(x.nofollow || x.sponsored || x.ugc);
          const filtered = mode === 'all' ? items
            : mode === 'dofollow' ? items.filter((x) => !isNf(x))
            : mode === 'nofollow' ? items.filter((x) => isNf(x))
            : items.filter((x) => x.state === mode);
          if (!filtered.length) {
            elList.innerHTML = `<div class="details-hint">${escapeHtml(dict.elinksEmpty)}</div>`;
            return;
          }
          elList.innerHTML = filtered.map((it) => {
            const stCls = it.state === 'broken' ? 'is-broken' : (it.state === 'redirect' ? 'is-redirect' : (it.state === 'blocked' ? 'is-blocked' : (it.state === 'ok' ? 'is-ok' : 'is-unchecked')));
            const stTxt = it.state === 'unchecked' ? '—' : (it.status > 0 ? String(it.status) : 'ERR');
            const shortUrl = String(it.url || '').replace(/^https?:\/\//i, '');
            const anchorTxt = it.anchor ? it.anchor : dict.elinksNoAnchor;
            const tags = [
              `<span class="ilink-tag">${escapeHtml(it.host || '')}</span>`,
              isNf(it)
                ? `<span class="ilink-tag is-nofollow">${escapeHtml([it.nofollow ? 'nofollow' : '', it.sponsored ? 'sponsored' : '', it.ugc ? 'ugc' : ''].filter(Boolean).join(', '))}</span>`
                : `<span class="ilink-tag is-dofollow">dofollow</span>`,
              it.occurrences > 1 ? `<span class="ilink-tag">×${Number(it.occurrences)}</span>` : '',
              it.unsafeBlank ? `<span class="ilink-tag is-warn">no noopener</span>` : '',
            ].filter(Boolean).join('');
            const redirTxt = it.redirectTo ? `<span class="ilink-redir">→ ${escapeHtml(String(it.redirectTo).replace(/^https?:\/\//i, ''))}</span>` : '';
            const msTxt = it.state === 'unchecked' ? dict.elinksUnchecked
              : it.state === 'blocked' ? dict.elinksBlocked
              : (it.status > 0 && Number.isFinite(it.ms) ? `${it.ms} ms` : dict.elinksErrTimeout);
            return `
              <div class="ilink-row ${stCls}">
                <span class="ilink-status">${escapeHtml(stTxt)}</span>
                <div class="ilink-body">
                  <a class="ilink-url" href="${escapeHtml(it.url || '#')}" target="_blank" rel="noopener noreferrer">${escapeHtml(shortUrl)}</a>
                  <div class="ilink-meta">${tags}<span>${escapeHtml(anchorTxt)}</span>${redirTxt}</div>
                </div>
                <span class="ilink-ms">${escapeHtml(msTxt)}</span>
              </div>
            `;
          }).join('');
        };
        elFilters?.querySelectorAll('[data-elink-filter]').forEach((b) => {
          b.classList.toggle('is-active', b.getAttribute('data-elink-filter') === 'all');
          b.onclick = () => {
            const mode = b.getAttribute('data-elink-filter') || 'all';
            elFilters.querySelectorAll('[data-elink-filter]').forEach((x) => x.classList.toggle('is-active', x === b));
            renderElinks(mode);
          };
        });
        if (elFilters) elFilters.hidden = !items.length;
        renderElinks('all');
        elCard.hidden = false;
      } else {
        elCard.hidden = true;
      }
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
      ...(lastReport.externalLinksCheck ? [`External Links: ${lastReport.externalLinksCheck.totalFound} unique (${lastReport.externalLinksCheck.dofollowCount} dofollow, ${lastReport.externalLinksCheck.nofollowCount} nofollow; checked ${lastReport.externalLinksCheck.checkedCount}: OK ${lastReport.externalLinksCheck.okCount}, Redirect ${lastReport.externalLinksCheck.redirectCount}, Broken ${lastReport.externalLinksCheck.brokenCount})`] : []),
      ...(lastReport.codeIssues ? [`HTML Code Check: ${lastReport.codeIssues.errorCount || 0} errors, ${lastReport.codeIssues.warnCount || 0} warnings`] : []),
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

    const showLeadTip = (el, text) => {
      if (!el) return;
      el.innerHTML = `<span class="lead-err-bang">!</span><span>${escapeHtml(text)}</span>`;
      el.hidden = false;
    };
    const hideLeadTip = (el) => {
      if (el) el.hidden = true;
    };
    const syncLeadBorders = (showTipsFor) => {
      const nameVal = (leadName?.value || '').trim();
      const contactVal = (leadContact?.value || '').trim();
      const nameOk = nameVal.length >= 2;
      const contactOk = isValidContact(contactVal);
      if (leadName) {
        leadName.classList.toggle('is-valid', Boolean(nameVal) && nameOk);
        leadName.classList.toggle('has-error', (Boolean(nameVal) && !nameOk) || (showTipsFor === 'name' && !nameOk));
      }
      if (leadContact) {
        leadContact.classList.toggle('is-valid', Boolean(contactVal) && contactOk);
        leadContact.classList.toggle('has-error', (Boolean(contactVal) && !contactOk) || (showTipsFor === 'contact' && !contactOk));
      }
      if (showTipsFor === 'name' && !nameOk) {
        showLeadTip(leadNameErr, dict.leadErrName);
        hideLeadTip(leadContactErr);
      } else if (showTipsFor === 'contact' && !contactOk) {
        showLeadTip(leadContactErr, dict.leadErrContact);
        hideLeadTip(leadNameErr);
      } else {
        hideLeadTip(leadNameErr);
        hideLeadTip(leadContactErr);
      }
    };
    leadName?.addEventListener('input', () => syncLeadBorders('name'));
    leadName?.addEventListener('focus', () => { if ((leadName.value || '').trim()) syncLeadBorders('name'); else hideLeadTip(leadContactErr); });
    leadContact?.addEventListener('input', () => syncLeadBorders('contact'));
    leadContact?.addEventListener('focus', () => { if ((leadContact.value || '').trim()) syncLeadBorders('contact'); else hideLeadTip(leadNameErr); });
    leadComment?.addEventListener('focus', () => { hideLeadTip(leadNameErr); hideLeadTip(leadContactErr); });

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
      hideLeadTip(leadNameErr);
      hideLeadTip(leadContactErr);
      if (leadFormErr) leadFormErr.hidden = true;
      leadName?.classList.remove('has-error', 'is-valid');
      leadContact?.classList.remove('has-error', 'is-valid');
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
      if (nameVal.length < 2) {
        syncLeadBorders('name');
        leadName?.focus();
        return;
      }
      if (!isValidContact(contactVal)) {
        syncLeadBorders('contact');
        leadContact?.focus();
        return;
      }
      hideLeadTip(leadNameErr);
      hideLeadTip(leadContactErr);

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
