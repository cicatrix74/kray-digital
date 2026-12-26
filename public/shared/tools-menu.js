(function initSharedToolsMenu() {
  const TOOLS = [
    {
      href: '/karta-trevog/',
      icon: '🚨',
      uk: 'Карта повітряних тривог',
      ru: 'Карта воздушных тревог',
      en: 'Air Alert Live Map'
    },
    {
      href: '/svitlo-dnipro/',
      icon: '⚡',
      uk: 'Графіки світла (Дніпро)',
      ru: 'Графики света (Днепр)',
      en: 'Dnipro Power Schedules'
    },
    {
      href: '/konvertor-webp/',
      icon: '🖼️',
      uk: 'Конвертер WebP та AVIF',
      ru: 'Конвертер WebP и AVIF',
      en: 'WebP & AVIF Converter'
    },
    {
      href: '/pdf-to-jpg/',
      icon: '📄',
      uk: 'Конвертер PDF у JPG та PNG',
      ru: 'Конвертер PDF в JPG и PNG',
      en: 'PDF to JPG & PNG Converter'
    },
    {
      href: '/qr-generator/',
      icon: '📱',
      uk: 'Генератор QR-кодів (PNG / SVG)',
      ru: 'Генератор QR-кодов (PNG / SVG)',
      en: 'QR Code Generator (PNG / SVG)'
    },
    {
      href: '/favicon-generator/',
      icon: '✨',
      uk: 'Генератор Favicon (ICO / PNG)',
      ru: 'Генератор Favicon (ICO / PNG)',
      en: 'Favicon Generator (ICO / PNG)'
    },
    {
      href: '/password-generator/',
      icon: '🔐',
      uk: 'Генератор надійних паролів',
      ru: 'Генератор надёжных паролей',
      en: 'Strong Password Generator'
    },
    {
      href: '/generator-gif/',
      icon: '🎬',
      uk: 'Генератор відео в GIF',
      ru: 'Генератор видео в GIF',
      en: 'Video to GIF Generator'
    },
    {
      href: '/code-online/',
      icon: '💻',
      uk: 'Онлайн редактор коду (HTML/CSS/JS)',
      ru: 'Онлайн редактор кода (HTML/CSS/JS)',
      en: 'Online Code Editor (HTML/CSS/JS)'
    },
    {
      href: '/photoeditor/',
      icon: '🎨',
      uk: 'Онлайн фоторедактор',
      ru: 'Онлайн фоторедактор',
      en: 'Online Photo Editor',
      desktopOnly: true
    },
    {
      href: '/timer-generator/',
      icon: '⏱️',
      uk: 'Генератор таймерів для сайту',
      ru: 'Генератор таймеров для сайта',
      en: 'Website Countdown Timer Generator'
    },
    {
      href: '/logo-generator/',
      icon: '🎨',
      uk: 'Генератор логотипів (SVG & PNG)',
      ru: 'Генератор логотипов (SVG & PNG)',
      en: 'Online Logo Generator (SVG & PNG)'
    },
    {
      href: '/url-shortener/',
      icon: '🔗',
      uk: 'Скорочувач і кодувальник посилань',
      ru: 'Сокращатель и кодировщик ссылок',
      en: 'URL Shortener & Link Encoder'
    },
    {
      href: '/text-cleaner/',
      icon: '🧹',
      uk: 'Очищувач тексту після ШІ',
      ru: 'Очиститель текста после ИИ',
      en: 'AI Text Cleaner'
    },
    {
      href: '/site-audit/',
      icon: '🔍',
      uk: 'Аналіз сайту (оцінка 1–100)',
      ru: 'Анализ сайта (оценка 1–100)',
      en: 'Website Audit (1–100 Score)'
    },
    {
      href: '/metal-calculator/',
      icon: '📐',
      uk: 'Калькулятор металопрокату',
      ru: 'Калькулятор металлопроката',
      en: 'Metal Weight Calculator'
    },
    {
      href: '/delivery-calculator/',
      icon: '🚚',
      uk: 'Калькулятор доставки та трекінг',
      ru: 'Калькулятор доставки и трекинг',
      en: 'Delivery Calculator & Tracker'
    },
    {
      href: '/doc-generator/',
      icon: '🧾',
      uk: 'Генератор бланків і накладних',
      ru: 'Генератор бланков и накладных (UA)',
      en: 'UA Accounting Docs Generator',
      ukOnly: true
    }
  ];

  const CATEGORIES = [
    {
      id: 'monitoring',
      icon: '📡',
      uk: 'Моніторинг',
      ru: 'Мониторинг',
      en: 'Monitoring',
      hrefs: ['/karta-trevog/', '/svitlo-dnipro/']
    },
    {
      id: 'business',
      icon: '💼',
      uk: 'Для бізнесу',
      ru: 'Для бизнеса',
      en: 'For Business',
      hrefs: ['/metal-calculator/', '/delivery-calculator/', '/doc-generator/']
    },
    {
      id: 'web',
      icon: '💻',
      uk: 'Веб та дизайн',
      ru: 'Веб и дизайн',
      en: 'Web & Design',
      hrefs: [
        '/site-audit/',
        '/qr-generator/',
        '/favicon-generator/',
        '/logo-generator/',
        '/timer-generator/',
        '/code-online/',
        '/url-shortener/',
        '/password-generator/'
      ]
    },
    {
      id: 'files',
      icon: '📁',
      uk: 'Файли і текст',
      ru: 'Файлы и текст',
      en: 'Files & Text',
      hrefs: ['/konvertor-webp/', '/pdf-to-jpg/', '/photoeditor/', '/generator-gif/', '/text-cleaner/']
    }
  ];

  const LABELS = {
    uk: { menuTitle: 'Веб-інструменти', order: 'Замовити сайт →', home: 'На головну' },
    ru: { menuTitle: 'Веб-инструменты', order: 'Заказать сайт →', home: 'На главную' },
    en: { menuTitle: 'Web Tools', order: 'Order Website →', home: 'Home' }
  };

  function detectLang() {
    const p = (window.location.pathname || '').toLowerCase();
    if (p === '/ru' || p.startsWith('/ru/')) return 'ru';
    if (p === '/en' || p.startsWith('/en/')) return 'en';
    return 'uk';
  }

  function injectStyles() {
    if (document.getElementById('kray-tools-menu-styles')) return;
    const style = document.createElement('style');
    style.id = 'kray-tools-menu-styles';
    style.textContent = `
      .site-header {
        box-sizing: border-box;
        padding-top: 18px !important;
        padding-bottom: 18px !important;
      }
      .site-header .header-container {
        min-height: 44px;
        padding-top: 0 !important;
        padding-bottom: 0 !important;
      }
      .kray-menu-wrap {
        position: relative;
        display: inline-flex;
        align-items: center;
        gap: 14px;
        flex-shrink: 0;
        margin-left: 12px;
      }
      .kray-lang-switch {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        padding: 4px;
        border-radius: 10px;
        border: 1px solid rgba(59, 73, 75, 0.55);
        background: rgba(15, 22, 38, 0.85);
      }
      .kray-lang-link {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        padding: 6px 10px;
        border-radius: 7px;
        font-family: inherit;
        font-size: 12px;
        font-weight: 700;
        letter-spacing: 0.03em;
        color: #94a3b8;
        text-decoration: none;
        transition: color 0.15s ease, background 0.15s ease;
      }
      .kray-lang-link:hover {
        color: #ffffff;
        background: rgba(255, 255, 255, 0.06);
      }
      .kray-lang-link.is-active {
        color: #06101a;
        background: #22d3ee;
      }
      .kray-account-btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        height: 40px;
        min-width: 40px;
        padding: 0 10px;
        border-radius: 10px;
        border: 1px solid rgba(59, 73, 75, 0.6);
        background: rgba(25, 35, 59, 0.85);
        color: #e2e8f0;
        text-decoration: none;
        font-family: inherit;
        font-size: 12px;
        font-weight: 800;
        transition: border-color 0.2s ease, background 0.2s ease, color 0.2s ease;
      }
      .kray-account-btn:hover {
        border-color: #22d3ee;
        color: #22d3ee;
      }
      .kray-account-btn.is-signed-in {
        border-color: rgba(34, 211, 238, 0.65);
        background: rgba(34, 211, 238, 0.16);
        color: #22d3ee;
      }
      @media (max-width: 640px) {
        .kray-menu-wrap { gap: 6px; flex-shrink: 0; }
        .kray-lang-link { padding: 5px 6px; font-size: 10.5px; }
        .kray-account-btn { height: 34px; min-width: 34px; padding: 0 7px; border-radius: 9px; }
        .kray-hamburger-btn { height: 34px; padding: 0 9px; border-radius: 9px; }
      }
      .kray-hamburger-btn {
        display: inline-flex !important;
        align-items: center;
        justify-content: center;
        gap: 8px;
        height: 40px;
        padding: 0 12px;
        border-radius: 10px;
        border: 1px solid rgba(59, 73, 75, 0.6);
        background: rgba(25, 35, 59, 0.85);
        color: #e2e8f0;
        cursor: pointer;
        font-family: inherit;
        font-size: 13px;
        font-weight: 600;
        transition: border-color 0.2s ease, background 0.2s ease;
      }
      .kray-hamburger-btn:hover {
        border-color: #22d3ee;
        color: #ffffff;
      }
      .kray-hamburger-lines {
        display: inline-flex;
        flex-direction: column;
        justify-content: center;
        gap: 4px;
        width: 18px;
        height: 18px;
      }
      .kray-hamburger-line {
        display: block;
        width: 100%;
        height: 2px;
        background: currentColor;
        border-radius: 2px;
        transition: transform 0.2s ease, opacity 0.2s ease;
      }
      .kray-hamburger-btn.is-open .kray-hamburger-line:nth-child(1) {
        transform: translateY(6px) rotate(45deg);
      }
      .kray-hamburger-btn.is-open .kray-hamburger-line:nth-child(2) {
        opacity: 0;
      }
      .kray-hamburger-btn.is-open .kray-hamburger-line:nth-child(3) {
        transform: translateY(-6px) rotate(-45deg);
      }
      .kray-tools-dropdown {
        position: fixed;
        top: 76px;
        left: 0;
        right: 0;
        bottom: 0;
        width: 100%;
        max-width: 100%;
        background: rgba(8, 13, 24, 0.56);
        backdrop-filter: blur(18px) saturate(140%);
        -webkit-backdrop-filter: blur(18px) saturate(140%);
        border: none;
        border-top: 1px solid rgba(34, 211, 238, 0.25);
        border-radius: 0;
        padding: 28px 20px 44px;
        z-index: 9999;
        display: none;
        flex-direction: column;
        align-items: center;
        overflow-y: auto;
      }
      .kray-tools-dropdown.is-open {
        display: flex;
      }
      .kray-dropdown-inner {
        width: 100%;
        max-width: 1180px;
        display: flex;
        flex-direction: column;
        gap: 14px;
      }
      .kray-cat-top-row {
        display: grid;
        grid-template-columns: minmax(0, 2fr) minmax(0, 3fr);
        gap: 16px;
      }
      .kray-cat-group {
        display: flex;
        flex-direction: column;
        gap: 8px;
        min-width: 0;
      }
      .kray-cat-title {
        display: flex;
        align-items: center;
        gap: 7px;
        font-size: 11.5px;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.08em;
        color: #94a3b8;
        padding: 0 2px;
      }
      .kray-cat-count {
        font-size: 10.5px;
        font-weight: 700;
        color: #22d3ee;
        background: rgba(34, 211, 238, 0.12);
        border: 1px solid rgba(34, 211, 238, 0.25);
        border-radius: 999px;
        padding: 1px 7px;
        letter-spacing: 0;
      }
      .kray-dropdown-grid {
        display: grid;
        grid-template-columns: repeat(4, minmax(0, 1fr));
        gap: 9px;
      }
      .kray-dropdown-grid.cols-2 {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
      .kray-dropdown-grid.cols-3 {
        grid-template-columns: repeat(3, minmax(0, 1fr));
      }
      .kray-dropdown-footer {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 10px;
      }
      @media (max-width: 1100px) {
        .kray-dropdown-grid {
          grid-template-columns: repeat(3, minmax(0, 1fr));
        }
        .kray-cat-top-row {
          grid-template-columns: 1fr;
          gap: 14px;
        }
        .kray-dropdown-grid.cols-2,
        .kray-dropdown-grid.cols-3 {
          grid-template-columns: repeat(3, minmax(0, 1fr));
        }
      }
      @media (max-width: 780px) {
        .kray-dropdown-grid,
        .kray-dropdown-grid.cols-2,
        .kray-dropdown-grid.cols-3 {
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }
      }
      @media (max-width: 640px) {
        .kray-dropdown-footer {
          grid-template-columns: 1fr;
        }
      }
      @media (max-width: 480px) {
        .kray-dropdown-grid,
        .kray-dropdown-grid.cols-2,
        .kray-dropdown-grid.cols-3 {
          grid-template-columns: 1fr;
        }
      }
      html.kray-menu-open {
        overflow-y: hidden !important;
      }
      body.kray-menu-open {
        padding-top: var(--kray-hdr-h, 0px) !important;
        padding-right: var(--kray-sbw, 0px) !important;
      }
      body.kray-menu-open .site-header {
        position: fixed !important;
        top: 0 !important;
        left: 0 !important;
        right: 0 !important;
        width: 100% !important;
        box-sizing: border-box !important;
        padding-right: var(--kray-sbw, 0px) !important;
        z-index: 10000 !important;
      }
      body.kray-menu-open .kray-scroll-top-btn,
      body.kray-menu-open .kray-mascot-widget {
        visibility: hidden;
        pointer-events: none;
      }
      .kray-dropdown-title {
        font-size: 12px;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.08em;
        color: #22d3ee;
        padding: 4px 6px 8px;
      }
      .kray-tool-item {
        display: flex;
        align-items: center;
        gap: 10px;
        min-height: 52px;
        padding: 11px 13px;
        border-radius: 11px;
        background: rgba(15, 23, 42, 0.78);
        border: 1px solid rgba(148, 163, 184, 0.22);
        color: #e2e8f0;
        text-decoration: none;
        font-size: 13.5px;
        font-weight: 500;
        line-height: 1.25;
        transition: background 0.15s ease, color 0.15s ease, border-color 0.15s ease, transform 0.12s ease;
      }
      .kray-tool-item > span:first-child {
        font-size: 17px;
        line-height: 1;
        flex-shrink: 0;
      }
      .kray-tool-item:hover {
        background: rgba(34, 211, 238, 0.12);
        border-color: rgba(34, 211, 238, 0.45);
        color: #ffffff;
        transform: translateY(-1px);
      }
      .kray-tool-item.is-active {
        background: rgba(34, 211, 238, 0.18);
        border-color: #22d3ee;
        color: #22d3ee;
        font-weight: 700;
      }
      .kray-dropdown-sep {
        height: 1px;
        background: rgba(59, 73, 75, 0.45);
        margin: 6px 0;
      }
      .kray-dropdown-cta {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
        min-height: 52px;
        padding: 11px 16px;
        border-radius: 11px;
        background: linear-gradient(135deg, #22d3ee, #06b6d4);
        color: #06101a;
        text-decoration: none;
        font-size: 14px;
        font-weight: 700;
      }
      @media (max-width: 768px) {
        .site-header {
          padding-top: 14px !important;
          padding-bottom: 14px !important;
        }
        .kray-desktop-only {
          display: none !important;
        }
        .kray-menu-wrap {
          gap: 10px;
          margin-left: 8px;
        }
        .kray-lang-switch {
          gap: 2px;
          padding: 3px;
        }
        .kray-lang-link {
          padding: 5px 7px;
          font-size: 11px;
        }
        .header-container {
          flex-wrap: nowrap !important;
        }
        .logo-area {
          flex: 1;
          min-width: 0;
        }
        .brand-text {
          min-width: 0;
        }
        .page-badge {
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
          max-width: 100%;
          font-size: 9.5px;
        }
      }
      .kray-scroll-top-btn {
        position: fixed;
        bottom: 24px;
        right: 24px;
        z-index: 9998;
        width: 48px;
        height: 48px;
        border-radius: 9999px;
        background: rgba(38, 42, 54, 0.85);
        backdrop-filter: blur(12px);
        -webkit-backdrop-filter: blur(12px);
        border: 1px solid rgba(59, 73, 75, 0.3);
        color: #00f0ff;
        display: none;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.25), 0 8px 10px -6px rgba(0, 0, 0, 0.2);
        transition: transform 0.3s ease;
        padding: 0;
      }
      .kray-scroll-top-btn.is-visible {
        display: flex;
      }
      .kray-scroll-top-btn svg {
        width: 20px;
        height: 20px;
        transition: transform 0.2s ease;
      }
      .kray-scroll-top-btn:hover {
        transform: scale(1.1);
      }
      .kray-scroll-top-btn:hover svg {
        transform: translateY(-2px);
      }
      .kray-scroll-top-btn:active {
        transform: scale(0.95);
      }
      /* Bottom mascot holding "Order Website" sign */
      .kray-mascot-widget {
        position: fixed;
        bottom: 0;
        left: 24px;
        z-index: 9997;
        display: flex;
        flex-direction: column;
        align-items: center;
        transform: translateY(115%);
        opacity: 0;
        transition: transform 1.2s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.9s ease;
        pointer-events: none;
      }
      .kray-mascot-widget.is-visible {
        transform: translateY(0);
        opacity: 1;
        pointer-events: auto;
      }
      .kray-mascot-sign-wrap {
        position: relative;
        margin-bottom: 2px;
        z-index: 2;
        animation: krayMascotFloat 2.8s ease-in-out infinite alternate;
      }
      .kray-mascot-sign {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        background: linear-gradient(135deg, #22d3ee, #06b6d4);
        color: #06101a;
        text-decoration: none;
        font-size: 13px;
        font-weight: 800;
        padding: 9px 16px;
        border-radius: 12px;
        border: 2px solid rgba(255, 255, 255, 0.55);
        box-shadow: 0 10px 28px rgba(34, 211, 238, 0.38);
        white-space: nowrap;
        transition: transform 0.18s ease, box-shadow 0.18s ease;
      }
      .kray-mascot-sign:hover {
        transform: translateY(-2px) scale(1.03);
        box-shadow: 0 14px 32px rgba(34, 211, 238, 0.55);
      }
      .kray-mascot-close {
        position: absolute;
        top: -8px;
        right: -8px;
        width: 20px;
        height: 20px;
        border-radius: 50%;
        background: #0f172a;
        color: #94a3b8;
        border: 1px solid rgba(148, 163, 184, 0.4);
        font-size: 12px;
        line-height: 1;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
      }
      .kray-mascot-close:hover {
        color: #fff;
        border-color: #22d3ee;
      }
      .kray-mascot-svg {
        width: 136px;
        height: 92px;
        display: block;
        margin-top: -10px;
        filter: drop-shadow(0 -6px 18px rgba(0, 0, 0, 0.5));
      }
      .kray-mascot-eye {
        transform-origin: center;
        animation: krayMascotBlink 4.5s infinite;
      }
      @keyframes krayMascotFloat {
        0% { transform: translateY(0) rotate(-1.5deg); }
        100% { transform: translateY(-3px) rotate(1.5deg); }
      }
      @keyframes krayMascotBlink {
        0%, 94%, 100% { transform: scaleY(1); }
        97% { transform: scaleY(0.1); }
      }
      @media (max-width: 768px) {
        .kray-mascot-widget {
          display: none !important;
        }
      }
    `;
    document.head.appendChild(style);
  }

  function mount() {
    const headerContainer = document.querySelector('.site-header .header-container');
    if (!headerContainer) return;

    injectStyles();

    // Remove legacy nav/hamburger elements so we have one clean static hamburger menu
    const oldBtn = document.getElementById('mobileMenuBtn');
    if (oldBtn) oldBtn.remove();
    const oldNav = document.getElementById('headerNav') || headerContainer.querySelector('.header-right-area');
    if (oldNav) oldNav.remove();

    const lang = detectLang();
    const L = LABELS[lang] || LABELS.uk;
    const currentPath = window.location.pathname.replace(/index\.html$/, '');
    const basePath = currentPath.replace(/^\/(ru|en)(?=\/|$)/i, '') || '/';
    const langPrefix = lang === 'uk' ? '' : `/${lang}`;
    const suffix = (window.location.search || '') + (window.location.hash || '');

    const wrap = document.createElement('div');
    wrap.className = 'kray-menu-wrap';

    const currentToolMeta = TOOLS.find((t) => t.href === basePath);
    const isUkOnlyRoute = Boolean(currentToolMeta && currentToolMeta.ukOnly);

    const langSwitch = document.createElement('div');
    langSwitch.className = 'kray-lang-switch';
    langSwitch.setAttribute('aria-label', 'Language switcher');
    const langItems = isUkOnlyRoute
      ? [{ code: 'uk', label: 'UA', href: `${basePath}${suffix}` }]
      : [
          { code: 'uk', label: 'UA', href: `${basePath}${suffix}` },
          { code: 'ru', label: 'RU', href: `/ru${basePath}${suffix}` },
          { code: 'en', label: 'EN', href: `/en${basePath}${suffix}` }
        ];
    langItems.forEach((item) => {
      const a = document.createElement('a');
      a.href = item.href;
      a.textContent = item.label;
      a.className = 'kray-lang-link' + (lang === item.code ? ' is-active' : '');
      if (lang === item.code) a.setAttribute('aria-current', 'page');
      langSwitch.appendChild(a);
    });

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'krayMenuBtn';
    btn.className = 'kray-hamburger-btn';
    btn.setAttribute('aria-label', L.menuTitle);
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-controls', 'krayToolsDropdown');
    btn.innerHTML = `
      <span class="kray-hamburger-lines" aria-hidden="true">
        <span class="kray-hamburger-line"></span>
        <span class="kray-hamburger-line"></span>
        <span class="kray-hamburger-line"></span>
      </span>
    `;

    const dropdown = document.createElement('nav');
    dropdown.id = 'krayToolsDropdown';
    dropdown.className = 'kray-tools-dropdown';
    dropdown.setAttribute('aria-label', L.menuTitle);

    const inner = document.createElement('div');
    inner.className = 'kray-dropdown-inner';

    const title = document.createElement('div');
    title.className = 'kray-dropdown-title';
    title.textContent = L.menuTitle;
    inner.appendChild(title);

    const toolByHref = new Map(TOOLS.map((t) => [t.href, t]));
    const buildCategoryGroup = (cat, colsClass) => {
      const items = cat.hrefs.map((h) => toolByHref.get(h)).filter(Boolean);
      const group = document.createElement('div');
      group.className = 'kray-cat-group';

      const heading = document.createElement('div');
      heading.className = 'kray-cat-title';
      heading.innerHTML = `<span>${cat.icon}</span><span>${cat[lang] || cat.uk}</span><span class="kray-cat-count">${items.length}</span>`;
      group.appendChild(heading);

      const grid = document.createElement('div');
      grid.className = 'kray-dropdown-grid' + (colsClass ? ` ${colsClass}` : '');
      for (const tool of items) {
        const a = document.createElement('a');
        a.href = tool.ukOnly ? tool.href : `${langPrefix}${tool.href}`;
        a.className = 'kray-tool-item'
          + (basePath === tool.href ? ' is-active' : '')
          + (tool.desktopOnly ? ' kray-desktop-only' : '');
        a.innerHTML = `<span>${tool.icon}</span><span>${tool[lang] || tool.uk}</span>`;
        grid.appendChild(a);
      }
      group.appendChild(grid);
      return group;
    };

    const topRow = document.createElement('div');
    topRow.className = 'kray-cat-top-row';
    topRow.appendChild(buildCategoryGroup(CATEGORIES[0], 'cols-2'));
    topRow.appendChild(buildCategoryGroup(CATEGORIES[1], 'cols-3'));
    inner.appendChild(topRow);
    inner.appendChild(buildCategoryGroup(CATEGORIES[2], ''));
    inner.appendChild(buildCategoryGroup(CATEGORIES[3], ''));

    const sep = document.createElement('div');
    sep.className = 'kray-dropdown-sep';
    inner.appendChild(sep);

    const footerRow = document.createElement('div');
    footerRow.className = 'kray-dropdown-footer';

    const homeLink = document.createElement('a');
    homeLink.href = `${langPrefix}/`;
    homeLink.className = 'kray-tool-item';
    homeLink.innerHTML = `<span>🏠</span><span>${L.home}</span>`;
    footerRow.appendChild(homeLink);

    const accLabel = lang === 'en' ? 'Personal account' : (lang === 'ru' ? 'Личный кабинет' : 'Особистий кабінет');
    const accMenuLink = document.createElement('a');
    accMenuLink.href = `${langPrefix}/cabinet/`;
    accMenuLink.className = 'kray-tool-item' + (basePath === '/cabinet/' ? ' is-active' : '');
    accMenuLink.innerHTML = `<span>👤</span><span>${accLabel}</span>`;
    footerRow.appendChild(accMenuLink);

    const cta = document.createElement('a');
    cta.href = `${langPrefix}/`;
    cta.className = 'kray-dropdown-cta';
    cta.textContent = `✨ ${L.order}`;
    footerRow.appendChild(cta);

    inner.appendChild(footerRow);

    dropdown.appendChild(inner);

    const accBtn = document.createElement('a');
    accBtn.href = `${langPrefix}/cabinet/`;
    accBtn.className = 'kray-account-btn' + (basePath === '/cabinet/' ? ' is-signed-in' : '');
    accBtn.title = accLabel;
    accBtn.setAttribute('aria-label', accLabel);
    accBtn.innerHTML = '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>';

    wrap.append(langSwitch, accBtn, btn);
    headerContainer.appendChild(wrap);
    document.body.appendChild(dropdown);

    // Hydrate signed-in avatar initials & sync cross-device tool prefs silently
    (function hydrateAccountBtn() {
      const CACHE_KEY = 'kray_auth_me_cache_v1';
      const applyUser = (u) => {
        if (!u) return;
        const src = String(u.displayName || u.email || u.telegramUsername || 'KD').trim();
        const parts = src.split(/\s+/).filter(Boolean);
        const initials = parts.length >= 2 ? (parts[0][0] + parts[1][0]).toUpperCase() : src.slice(0, 2).toUpperCase();
        accBtn.textContent = initials;
        accBtn.classList.add('is-signed-in');
        accBtn.title = `${accLabel} (${src})`;
        try {
          const prefs = u.prefs;
          if (prefs && typeof prefs === 'object') {
            if (Object.prototype.hasOwnProperty.call(prefs, 'pinnedRegion')) {
              if (prefs.pinnedRegion) localStorage.setItem('kray_karta_pinned_region', prefs.pinnedRegion);
              else localStorage.removeItem('kray_karta_pinned_region');
            }
            if (typeof prefs.nightMap === 'boolean') localStorage.setItem('kray_karta_night_map_v1', prefs.nightMap ? '1' : '0');
            if (prefs.svitloProvider) localStorage.setItem('kray_light_provider', prefs.svitloProvider);
            if (prefs.svitloGroup) localStorage.setItem('kray_light_group', prefs.svitloGroup);
            if (typeof prefs.svitloStreet === 'string') localStorage.setItem('kray_light_street', prefs.svitloStreet);
            if (typeof prefs.svitloBuilding === 'string') localStorage.setItem('kray_light_building', prefs.svitloBuilding);
          }
        } catch {}
      };
      try {
        const cachedRaw = sessionStorage.getItem(CACHE_KEY);
        if (cachedRaw) {
          const parsed = JSON.parse(cachedRaw);
          if (parsed && Date.now() - Number(parsed.ts || 0) < 60000) {
            if (parsed.user) applyUser(parsed.user);
            return;
          }
        }
      } catch {}
      fetch('/api/auth/me', { credentials: 'same-origin' })
        .then((r) => (r.ok ? r.json() : null))
        .then((d) => {
          const u = d && d.authenticated && d.user ? d.user : null;
          try { sessionStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), user: u })); } catch {}
          if (u) applyUser(u);
        })
        .catch(() => {});
    })();

    // Floating Scroll-to-Top button (matching homepage)
    if (!document.getElementById('krayScrollTopBtn') && !document.getElementById('scrollToTopBtn')) {
      const topBtn = document.createElement('button');
      topBtn.type = 'button';
      topBtn.id = 'krayScrollTopBtn';
      topBtn.className = 'kray-scroll-top-btn';
      topBtn.setAttribute('aria-label', lang === 'en' ? 'Back to top' : (lang === 'ru' ? 'Наверх' : 'Вгору'));
      topBtn.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 7-7 7 7"/><path d="M12 19V5"/></svg>';
      document.body.appendChild(topBtn);

      let ticking = false;
      const updateTopBtn = () => {
        if (!ticking) {
          window.requestAnimationFrame(() => {
            topBtn.classList.toggle('is-visible', window.scrollY > 300);
            ticking = false;
          });
          ticking = true;
        }
      };
      window.addEventListener('scroll', updateTopBtn, { passive: true });
      updateTopBtn();

      topBtn.addEventListener('click', () => {
        const duration = 650;
        const start = window.scrollY;
        const startTime = performance.now();
        const ease = (t, b, c, d) => {
          t /= d / 2;
          if (t < 1) return (c / 2) * t * t + b;
          t--;
          return (-c / 2) * (t * (t - 2) - 1) + b;
        };
        const step = (ts) => {
          const elapsed = ts - startTime;
          window.scrollTo(0, ease(elapsed, start, -start, duration));
          if (elapsed < duration) requestAnimationFrame(step);
          else window.scrollTo(0, 0);
        };
        requestAnimationFrame(step);
      });
    }

    // Bottom mascot holding "Order Website" sign (desktop only, excluded on home/outages/alerts)
    const lowerPath = String(basePath || currentPath || '').toLowerCase();
    const isExcludedPage = lowerPath === '/' || lowerPath.includes('grafiki-vidkluchen') || lowerPath.includes('svitlo-dnipro') || lowerPath.includes('karta-trevog') || lowerPath.includes('video-editor');
    if (!isExcludedPage && window.innerWidth > 768) {
      const mascot = document.createElement('div');
      mascot.className = 'kray-mascot-widget';
      mascot.id = 'krayMascotWidget';

      const signLabel = lang === 'en' ? 'Order Website' : (lang === 'ru' ? 'Заказать сайт' : 'Замовити сайт');
      mascot.innerHTML = `
        <div class="kray-mascot-sign-wrap">
          <a href="${langPrefix}/" class="kray-mascot-sign">✨ <span>${signLabel}</span> →</a>
          <button type="button" class="kray-mascot-close" aria-label="Close">×</button>
        </div>
        <svg class="kray-mascot-svg" viewBox="0 0 140 94" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="krayHoodie" x1="35" y1="58" x2="105" y2="94" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#1e293b"/>
              <stop offset="100%" stop-color="#0f172a"/>
            </linearGradient>
            <linearGradient id="krayCap" x1="48" y1="14" x2="94" y2="36" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#0ea5e9"/>
              <stop offset="100%" stop-color="#1d4ed8"/>
            </linearGradient>
            <linearGradient id="krayHair" x1="50" y1="28" x2="90" y2="44" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#fb923c"/>
              <stop offset="100%" stop-color="#ea580c"/>
            </linearGradient>
          </defs>
          <!-- Torso / Hoodie -->
          <path d="M36 94 C36 67 48 60 70 60 C92 60 104 67 104 94 Z" fill="url(#krayHoodie)" stroke="#22d3ee" stroke-width="1.8"/>
          <path d="M55 62 Q70 72 85 62" stroke="#38bdf8" stroke-width="2" fill="none" stroke-linecap="round"/>
          <!-- Neck -->
          <rect x="64" y="52" width="12" height="11" rx="4" fill="#fcd39d"/>
          <!-- Ears -->
          <circle cx="53" cy="41" r="3.4" fill="#fcd39d"/>
          <circle cx="87" cy="41" r="3.4" fill="#fcd39d"/>
          <!-- Head -->
          <ellipse cx="70" cy="40" rx="16.5" ry="15.5" fill="#fde6ba" stroke="#1e293b" stroke-width="1.5"/>
          <!-- Ginger sideburns / hair under cap -->
          <path d="M53 36 C52 30 56 26 62 27 L57 38 Z" fill="url(#krayHair)"/>
          <path d="M87 36 C88 30 84 26 78 27 L83 38 Z" fill="url(#krayHair)"/>
          <path d="M58 31 Q66 26 76 31" fill="url(#krayHair)"/>
          <!-- Baseball Cap -->
          <path d="M51 31 C51 16 89 16 89 31 Z" fill="url(#krayCap)" stroke="#0f172a" stroke-width="1.4"/>
          <!-- Cap Visor (slightly tilted to the right) -->
          <path d="M51 30 Q72 26 98 31 Q88 35 66 32 Q55 32 51 30 Z" fill="#0284c7" stroke="#0f172a" stroke-width="1.3"/>
          <!-- Cap KD Badge -->
          <rect x="64" y="20" width="12" height="7" rx="2" fill="#0f172a" opacity="0.85"/>
          <text x="70" y="25.5" text-anchor="middle" fill="#22d3ee" font-size="5.5" font-weight="800" font-family="sans-serif">KD</text>
          <!-- Eyebrows -->
          <path d="M60 35.5 Q63 34 66 35.5" stroke="#9a3412" stroke-width="1.5" stroke-linecap="round"/>
          <path d="M74 35.5 Q77 34 80 35.5" stroke="#9a3412" stroke-width="1.5" stroke-linecap="round"/>
          <!-- Eyes -->
          <circle class="kray-mascot-eye" cx="63.5" cy="40" r="2.2" fill="#0f172a"/>
          <circle class="kray-mascot-eye" cx="76.5" cy="40" r="2.2" fill="#0f172a"/>
          <!-- Smile -->
          <path d="M64.5 46 Q70 49.5 75.5 46" stroke="#0f172a" stroke-width="2" stroke-linecap="round"/>
          <!-- Natural Bent Arms (Shoulder -> Elbow -> Forearm -> Hand holding sign) -->
          <!-- Left arm -->
          <path d="M41 72 L24 56 L29 14" stroke="#1e293b" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M41 72 L24 56 L29 14" stroke="#22d3ee" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" opacity="0.6"/>
          <!-- Right arm -->
          <path d="M99 72 L116 56 L111 14" stroke="#1e293b" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M99 72 L116 56 L111 14" stroke="#22d3ee" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" opacity="0.6"/>
          <!-- Hands & Fingers gripping bottom of sign -->
          <g fill="#fde6ba" stroke="#1e293b" stroke-width="1.3">
            <rect x="22" y="6" width="14" height="10" rx="5"/>
            <line x1="26" y1="6" x2="26" y2="11" stroke="#c28e5c" stroke-width="1.1"/>
            <line x1="30" y1="6" x2="30" y2="11" stroke="#c28e5c" stroke-width="1.1"/>
            <rect x="104" y="6" width="14" height="10" rx="5"/>
            <line x1="110" y1="6" x2="110" y2="11" stroke="#c28e5c" stroke-width="1.1"/>
            <line x1="114" y1="6" x2="114" y2="11" stroke="#c28e5c" stroke-width="1.1"/>
          </g>
        </svg>
      `;
      document.body.appendChild(mascot);

      let dismissed = false;
      let firstShow = true;
      let showTimer = null;
      let hideTimer = null;

      const scheduleNext = () => {
        if (dismissed) return;
        const delayMs = firstShow ? 8000 : 60000;
        showTimer = setTimeout(() => {
          firstShow = false;
          if (dismissed || window.innerWidth <= 768) return;
          if (document.hidden) {
            scheduleNext();
            return;
          }
          mascot.classList.add('is-visible');
          hideTimer = setTimeout(() => {
            mascot.classList.remove('is-visible');
            scheduleNext();
          }, 30000);
        }, delayMs);
      };

      mascot.querySelector('.kray-mascot-close').addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        dismissed = true;
        clearTimeout(showTimer);
        clearTimeout(hideTimer);
        mascot.classList.remove('is-visible');
      });

      scheduleNext();
    }

    const headerEl = headerContainer.closest('.site-header') || headerContainer;
    const syncTop = () => {
      dropdown.style.top = `${Math.round(headerEl.getBoundingClientRect().bottom)}px`;
    };

    const closeMenu = () => {
      dropdown.classList.remove('is-open');
      btn.classList.remove('is-open');
      document.documentElement.classList.remove('kray-menu-open');
      document.body.classList.remove('kray-menu-open');
      document.documentElement.style.removeProperty('--kray-sbw');
      document.documentElement.style.removeProperty('--kray-hdr-h');
      btn.setAttribute('aria-expanded', 'false');
    };

    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = !dropdown.classList.contains('is-open');
      if (willOpen) {
        const htmlWidth = document.documentElement.getBoundingClientRect().width;
        const sbw = Math.max(0, window.innerWidth - htmlWidth);
        const hdrH = headerEl.getBoundingClientRect().height;
        document.documentElement.style.setProperty('--kray-sbw', `${sbw}px`);
        document.documentElement.style.setProperty('--kray-hdr-h', `${hdrH}px`);
        document.documentElement.classList.add('kray-menu-open');
        document.body.classList.add('kray-menu-open');
        dropdown.classList.add('is-open');
        syncTop();
      } else {
        closeMenu();
        return;
      }
      btn.classList.add('is-open');
      btn.setAttribute('aria-expanded', 'true');
    });

    window.addEventListener('resize', () => {
      if (dropdown.classList.contains('is-open')) syncTop();
    });

    document.addEventListener('click', (e) => {
      if (!wrap.contains(e.target) && !dropdown.contains(e.target)) closeMenu();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeMenu();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount);
  } else {
    mount();
  }
})();
