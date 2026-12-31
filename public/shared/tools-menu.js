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
      /* Unified dark thin scrollbars across all tool pages (zero-specificity so hidden/custom scrollbars stay intact) */
      :where(html:not(.theme-light)) {
        color-scheme: dark;
      }
      :where(html:not(.theme-light), html:not(.theme-light) *) {
        scrollbar-width: thin;
        scrollbar-color: rgba(56, 189, 248, 0.35) rgba(15, 23, 42, 0.45);
      }
      :where(html:not(.theme-light), html:not(.theme-light) *)::-webkit-scrollbar {
        width: 6px;
        height: 6px;
      }
      :where(html:not(.theme-light), html:not(.theme-light) *)::-webkit-scrollbar-track {
        background: rgba(15, 23, 42, 0.45);
        border-radius: 999px;
      }
      :where(html:not(.theme-light), html:not(.theme-light) *)::-webkit-scrollbar-thumb {
        background: rgba(56, 189, 248, 0.35);
        border-radius: 999px;
      }
      :where(html:not(.theme-light), html:not(.theme-light) *)::-webkit-scrollbar-thumb:hover {
        background: rgba(56, 189, 248, 0.6);
      }
      :where(html:not(.theme-light), html:not(.theme-light) *)::-webkit-scrollbar-corner {
        background: transparent;
      }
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
        border: 0;
        border-radius: 11px;
        background: linear-gradient(135deg, #22d3ee, #06b6d4);
        color: #06101a;
        font-family: inherit;
        text-decoration: none;
        font-size: 14px;
        font-weight: 700;
        width: 100%;
        box-sizing: border-box;
        cursor: pointer;
        transition: filter 0.15s ease;
      }
      .kray-dropdown-cta:hover {
        filter: brightness(1.06);
      }
      /* Shared Order Website Modal */
      .kray-ord-backdrop {
        position: fixed;
        inset: 0;
        z-index: 10080;
        background: rgba(7, 10, 18, 0.8);
        backdrop-filter: blur(8px);
        -webkit-backdrop-filter: blur(8px);
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 16px;
        box-sizing: border-box;
        font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      }
      .kray-ord-backdrop[hidden],
      .kray-ord-backdrop [hidden] { display: none !important; }
      .kray-ord-card {
        position: relative;
        width: 100%;
        max-width: 448px;
        max-height: 92vh;
        overflow-y: auto;
        border-radius: 16px;
        border: 1px solid rgba(59, 73, 75, 0.45);
        background: #111726;
        padding: 24px;
        color: #fff;
        box-sizing: border-box;
        box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.72);
        text-align: left;
      }
      .kray-ord-card * { box-sizing: border-box; }
      .kray-ord-close {
        position: absolute;
        top: 16px;
        right: 16px;
        width: 32px;
        height: 32px;
        border-radius: 8px;
        border: 1px solid rgba(255, 255, 255, 0.08);
        background: rgba(255, 255, 255, 0.05);
        color: #9ca3af;
        font-size: 20px;
        line-height: 1;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        padding: 0;
        transition: background 0.15s, color 0.15s;
      }
      .kray-ord-close:hover { background: rgba(255, 255, 255, 0.12); color: #fff; }
      .kray-ord-form { display: flex; flex-direction: column; gap: 16px; margin: 0; }
      .kray-ord-badge {
        display: inline-flex;
        align-self: flex-start;
        align-items: center;
        gap: 7px;
        padding: 5px 12px;
        border-radius: 999px;
        background: rgba(245, 158, 11, 0.15);
        border: 1px solid rgba(245, 158, 11, 0.35);
        color: #fcd34d;
        font-size: 12px;
        font-weight: 700;
      }
      .kray-ord-badge.is-cyan {
        background: rgba(6, 182, 212, 0.15);
        border-color: rgba(6, 182, 212, 0.35);
        color: #67e8f9;
      }
      .kray-ord-title {
        font-family: 'Space Grotesk', 'Inter', system-ui, sans-serif;
        font-size: 21px;
        font-weight: 800;
        color: #fff;
        line-height: 1.25;
        margin: 0;
      }
      .kray-ord-sub {
        font-size: 13.5px;
        color: #9ca3af;
        line-height: 1.45;
        margin: 5px 0 0;
      }
      .kray-ord-field { display: flex; flex-direction: column; gap: 6px; }
      .kray-ord-field label { font-size: 12px; font-weight: 600; color: #d1d5db; margin: 0; }
      .kray-ord-field input,
      .kray-ord-field textarea {
        width: 100%;
        padding: 11px 14px;
        border-radius: 12px;
        background: #0b101b;
        border: 1px solid rgba(255, 255, 255, 0.12);
        color: #fff;
        font-family: inherit;
        font-size: 14px;
        outline: none;
        margin: 0;
        transition: border-color 0.15s;
      }
      .kray-ord-field textarea { resize: none; line-height: 1.45; }
      .kray-ord-field input::placeholder,
      .kray-ord-field textarea::placeholder { color: #6b7280; }
      .kray-ord-field input:focus,
      .kray-ord-field textarea:focus { border-color: #00f0ff; }
      .kray-ord-field input.is-valid,
      .kray-ord-field textarea.is-valid { border-color: rgba(16, 185, 129, 0.65); }
      .kray-ord-field input.is-invalid,
      .kray-ord-field textarea.is-invalid { border-color: rgba(244, 63, 94, 0.65); }
      .kray-ord-hint { font-size: 11px; color: #9ca3af; line-height: 1.35; min-height: 15px; }
      .kray-ord-hint.is-ok { color: #34d399; font-weight: 600; }
      .kray-ord-hint.is-checking { color: #67e8f9; font-weight: 600; }
      .kray-ord-error { font-size: 12px; font-weight: 600; color: #fb7185; }
      .kray-ord-submit {
        width: 100%;
        padding: 13px 16px;
        border: 0;
        border-radius: 12px;
        background: linear-gradient(90deg, #22d3ee, #3b82f6);
        color: #041322;
        font-family: inherit;
        font-size: 14.5px;
        font-weight: 800;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        cursor: pointer;
        transition: filter 0.15s, opacity 0.15s;
      }
      .kray-ord-submit:hover:not(:disabled) { filter: brightness(1.08); }
      .kray-ord-submit:disabled { opacity: 0.4; cursor: not-allowed; }
      .kray-ord-bot-block { display: flex; flex-direction: column; gap: 10px; }
      .kray-ord-bot-btn {
        width: 100%;
        padding: 11px 14px;
        border-radius: 12px;
        background: rgba(34, 158, 217, 0.2);
        border: 1px solid rgba(34, 158, 217, 0.5);
        color: #7dd3fc;
        font-size: 13.5px;
        font-weight: 700;
        text-decoration: none;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
      }
      .kray-ord-bot-btn:hover { background: rgba(34, 158, 217, 0.3); }
      .kray-ord-bot-links { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 11px; flex-wrap: wrap; }
      .kray-ord-bot-links a { color: #38bdf8; text-decoration: underline; text-underline-offset: 2px; }
      .kray-ord-link-btn { background: none; border: 0; color: #9ca3af; font: inherit; text-decoration: underline; text-underline-offset: 2px; cursor: pointer; padding: 0; }
      .kray-ord-link-btn:hover { color: #fff; }
      .kray-ord-waiting { font-size: 11.5px; color: rgba(103, 232, 249, 0.85); text-align: center; }
      .kray-ord-warn { font-size: 12px; color: #fcd34d; background: rgba(245, 158, 11, 0.1); border: 1px solid rgba(245, 158, 11, 0.3); border-radius: 10px; padding: 10px; }
      .kray-ord-code { text-align: center; font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 18px !important; letter-spacing: 0.4em; }
      .kray-ord-actions { display: flex; gap: 10px; }
      .kray-ord-back {
        padding: 12px 16px;
        border: 0;
        border-radius: 12px;
        background: rgba(255, 255, 255, 0.06);
        color: #d1d5db;
        font-family: inherit;
        font-size: 13.5px;
        font-weight: 600;
        cursor: pointer;
        flex-shrink: 0;
      }
      .kray-ord-back:hover { background: rgba(255, 255, 255, 0.12); color: #fff; }
      .kray-ord-success { text-align: center; padding: 20px 0 8px; display: flex; flex-direction: column; align-items: center; gap: 12px; }
      .kray-ord-success-icon {
        width: 50px;
        height: 50px;
        border-radius: 999px;
        background: rgba(16, 185, 129, 0.2);
        border: 1px solid rgba(16, 185, 129, 0.4);
        color: #34d399;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .kray-ord-done {
        margin-top: 6px;
        padding: 10px 26px;
        border: 0;
        border-radius: 12px;
        background: #00f0ff;
        color: #041322;
        font-family: inherit;
        font-size: 14px;
        font-weight: 700;
        cursor: pointer;
      }
      .kray-ord-done:hover { filter: brightness(1.08); }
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

    const articlesLabel = lang === 'en' ? 'Articles' : (lang === 'ru' ? 'Статьи' : 'Статті');
    const articlesMenuLink = document.createElement('a');
    articlesMenuLink.href = `${langPrefix}/articles/`;
    articlesMenuLink.className = 'kray-tool-item' + (basePath.startsWith('/articles/') ? ' is-active' : '');
    articlesMenuLink.innerHTML = `<span>📝</span><span>${articlesLabel}</span>`;
    footerRow.appendChild(articlesMenuLink);

    const accLabel = lang === 'en' ? 'Personal account' : (lang === 'ru' ? 'Личный кабинет' : 'Особистий кабінет');
    const accMenuLink = document.createElement('a');
    accMenuLink.href = `${langPrefix}/cabinet/`;
    accMenuLink.className = 'kray-tool-item' + (basePath === '/cabinet/' ? ' is-active' : '');
    accMenuLink.innerHTML = `<span>👤</span><span>${accLabel}</span>`;
    footerRow.appendChild(accMenuLink);

    const cta = document.createElement('button');
    cta.type = 'button';
    cta.className = 'kray-dropdown-cta';
    cta.textContent = `✨ ${L.order}`;
    cta.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      closeMenu();
      openSiteOrderModal();
    });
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
    const isExcludedPage = lowerPath === '/' || lowerPath.includes('grafiki-vidkluchen') || lowerPath.includes('svitlo-dnipro') || lowerPath.includes('karta-trevog') || lowerPath.includes('/cabinet');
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

    const ORD_TEXTS = {
      uk: {
        badge: 'Замовлення сайту',
        title: 'Замовити сайт',
        subtitle: 'Залиште контакти та короткий опис проєкту — ми підготуємо пропозицію та зв’яжемося з вами.',
        nameLabel: "Ваше ім'я *", namePh: 'Олександр',
        contactLabel: 'Телефон або Telegram / Email *', contactPh: '+380..., @username або email',
        contactHint: 'Телефон обов’язково з + (напр. +380...), @username чи email',
        msgLabel: 'Який сайт потрібен? *',
        msgPh: 'Наприклад: лендінг, інтернет-магазин або корпоративний сайт...',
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
        serviceTag: 'Замовлення сайту:'
      },
      ru: {
        badge: 'Заказ сайта',
        title: 'Заказать сайт',
        subtitle: 'Оставьте контакты и краткое описание проекта — мы подготовим предложение и свяжемся с вами.',
        nameLabel: 'Ваше имя *', namePh: 'Александр',
        contactLabel: 'Телефон или Telegram / Email *', contactPh: '+380..., @username или email',
        contactHint: 'Телефон обязательно с + (напр. +380...), @username либо email',
        msgLabel: 'Какой сайт нужен? *',
        msgPh: 'Например: лендинг, интернет-магазин или корпоративный сайт...',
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
        serviceTag: 'Заказ сайта:'
      },
      en: {
        badge: 'Order Website',
        title: 'Order a Website',
        subtitle: 'Leave your contact details and project brief — we will prepare a proposal and reach out.',
        nameLabel: 'Your Name *', namePh: 'Alex',
        contactLabel: 'Phone or Telegram / Email *', contactPh: '+380..., @username or email',
        contactHint: 'Phone must start with + (e.g. +380...), @username or email',
        msgLabel: 'What kind of website do you need? *',
        msgPh: 'E.g. landing page, e-commerce store, or corporate website...',
        submit: 'Order',
        verifyTitle: 'Verify your contact',
        verifyEmailDesc: 'We sent a 4-digit code to',
        verifyTgDesc: 'Click below to start our Telegram bot and receive your 4-digit code (auto-verifies in 1 click):',
        verifyPhoneDesc: 'Click below to open our Telegram bot and tap "Share phone number" for instant free verification:',
        openBot: 'Open Telegram Bot', openWebBot: 'Open in Telegram Web',
        copyCmd: 'Copy bot command', copiedCmd: 'Command copied — paste in bot chat',
        waitingBot: 'Waiting for Telegram confirmation...',
        botNotSet: 'Telegram bot is not configured on the server yet (TELEGRAM_BOT_TOKEN missing).',
        codeLabel: 'Enter 4-digit code *', confirmBtn: 'Verify & Submit', backBtn: 'Back',
        errName: 'Please enter your name (min 2 letters)',
        errContact: 'Enter phone with + (e.g. +380...), @telegram or email',
        errEmailDomain: 'This email domain does not exist — check the address',
        errMsg: 'Please describe your project (min 5 characters)',
        errCode: 'Invalid or expired 4-digit code',
        errEmailSend: 'Could not send email code. Check address or use Telegram.',
        checkingEmail: 'Checking email domain...',
        okPhone: 'Unified phone format', okTg: 'Valid Telegram format — code via bot',
        okEmail: 'Email domain verified', okVerified: 'Contact already verified',
        successTitle: 'Request Received!',
        successDesc: 'Thank you! We received your order and will respond during business hours.',
        closeBtn: 'Close',
        serviceTag: 'Website order:'
      }
    };

    let orderModalCtrl = null;
    function ensureSiteOrderModal() {
      if (orderModalCtrl) return orderModalCtrl;
      const O = ORD_TEXTS[lang] || ORD_TEXTS.uk;
      const VERIFIED_KEY = 'kray_verified_contacts_v1';

      const backdrop = document.createElement('div');
      backdrop.id = 'kraySiteOrderModal';
      backdrop.className = 'kray-ord-backdrop';
      backdrop.hidden = true;
      backdrop.setAttribute('role', 'dialog');
      backdrop.setAttribute('aria-modal', 'true');
      backdrop.innerHTML = `
        <div class="kray-ord-card">
          <button type="button" class="kray-ord-close" data-ko-close aria-label="Close">×</button>
          <form class="kray-ord-form" data-ko-form novalidate autocomplete="off">
            <div class="kray-ord-badge">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
              <span>${O.badge}</span>
            </div>
            <div>
              <h3 class="kray-ord-title">${O.title}</h3>
              <p class="kray-ord-sub">${O.subtitle}</p>
            </div>
            <div class="kray-ord-field">
              <label for="koName">${O.nameLabel}</label>
              <input id="koName" type="text" autocomplete="off" placeholder="${O.namePh}" required>
            </div>
            <div class="kray-ord-field">
              <label for="koContact">${O.contactLabel}</label>
              <input id="koContact" type="text" autocomplete="off" placeholder="${O.contactPh}" required>
              <div class="kray-ord-hint" data-ko-hint>${O.contactHint}</div>
            </div>
            <div class="kray-ord-field">
              <label for="koMsg">${O.msgLabel}</label>
              <textarea id="koMsg" rows="3" placeholder="${O.msgPh}" required></textarea>
            </div>
            <div class="kray-ord-error" data-ko-err hidden></div>
            <button type="submit" class="kray-ord-submit" data-ko-submit>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
              <span>${O.submit}</span>
            </button>
          </form>

          <form class="kray-ord-form" data-ko-vform novalidate hidden>
            <div class="kray-ord-badge is-cyan">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
              <span>${O.verifyTitle}</span>
            </div>
            <p class="kray-ord-sub" data-ko-vdesc></p>
            <div class="kray-ord-bot-block" data-ko-botblock hidden>
              <a href="#" target="_blank" rel="noopener noreferrer" class="kray-ord-bot-btn" data-ko-botlink>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
                <span>${O.openBot}</span>
              </a>
              <div class="kray-ord-bot-links">
                <a href="#" target="_blank" rel="noopener noreferrer" data-ko-weblink>${O.openWebBot}</a>
                <button type="button" class="kray-ord-link-btn" data-ko-copy>${O.copyCmd}</button>
              </div>
              <div class="kray-ord-waiting" data-ko-waiting hidden>${O.waitingBot}</div>
            </div>
            <div class="kray-ord-warn" data-ko-warn hidden></div>
            <div class="kray-ord-field" data-ko-codefield hidden>
              <label for="koCode">${O.codeLabel}</label>
              <input id="koCode" type="text" inputmode="numeric" maxlength="4" placeholder="----" class="kray-ord-code">
            </div>
            <div class="kray-ord-error" data-ko-verr hidden></div>
            <div class="kray-ord-actions">
              <button type="button" class="kray-ord-back" data-ko-back>${O.backBtn}</button>
              <button type="submit" class="kray-ord-submit" data-ko-confirm hidden disabled>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>
                <span>${O.confirmBtn}</span>
              </button>
            </div>
          </form>

          <div class="kray-ord-success" data-ko-success hidden>
            <div class="kray-ord-success-icon">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>
            </div>
            <h3 class="kray-ord-title">${O.successTitle}</h3>
            <p class="kray-ord-sub">${O.successDesc}</p>
            <button type="button" class="kray-ord-done" data-ko-done>${O.closeBtn}</button>
          </div>
        </div>
      `;
      document.body.appendChild(backdrop);

      const q = (sel) => backdrop.querySelector(sel);
      const form = q('[data-ko-form]');
      const vform = q('[data-ko-vform]');
      const succ = q('[data-ko-success]');
      const nameIn = q('#koName');
      const contactIn = q('#koContact');
      const msgIn = q('#koMsg');
      const hintEl = q('[data-ko-hint]');
      const errEl = q('[data-ko-err]');
      const submitBtn = q('[data-ko-submit]');
      const vdesc = q('[data-ko-vdesc]');
      const botBlock = q('[data-ko-botblock]');
      const botLink = q('[data-ko-botlink]');
      const webLink = q('[data-ko-weblink]');
      const copyBtn = q('[data-ko-copy]');
      const waitingEl = q('[data-ko-waiting]');
      const warnEl = q('[data-ko-warn]');
      const codeField = q('[data-ko-codefield]');
      const codeIn = q('#koCode');
      const verrEl = q('[data-ko-verr]');
      const confirmBtn = q('[data-ko-confirm]');

      let verifyStep = null;
      let pollTimer = null;
      let emailTimer = null;
      let knownTimer = null;
      let emailStatus = 'idle';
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
          const d = v.replace(/\D/g, '');
          if (d.length >= 9 && d.length <= 15 && !/^(\d)\1+$/.test(d)) return 'phone';
        }
        return null;
      };
      const normContact = (raw, t) => t === 'phone' ? '+' + String(raw || '').replace(/\D/g, '') : String(raw || '').trim();
      const isNameValid = (raw) => {
        const v = String(raw || '').trim();
        return v.length >= 2 && /[A-Za-zА-Яа-яІіЇїЄєҐґ]/.test(v);
      };
      const showErr = (node, msg) => {
        if (msg) { node.textContent = msg; node.hidden = false; }
        else { node.textContent = ''; node.hidden = true; }
      };
      const stopPoll = () => { if (pollTimer) { clearInterval(pollTimer); pollTimer = null; } };
      const showStep = (s) => {
        form.hidden = s !== 'form';
        vform.hidden = s !== 'verify';
        succ.hidden = s !== 'success';
      };
      const updateHint = () => {
        const v = contactIn.value.trim();
        const t = detectType(v);
        contactIn.classList.remove('is-valid', 'is-invalid');
        hintEl.classList.remove('is-ok', 'is-checking');
        if (!v) { hintEl.textContent = O.contactHint; return; }
        if (!t) { contactIn.classList.add('is-invalid'); hintEl.textContent = O.errContact; return; }
        if (t === 'email' && emailStatus === 'checking') { hintEl.classList.add('is-checking'); hintEl.textContent = O.checkingEmail; return; }
        if (t === 'email' && emailStatus === 'invalid') { contactIn.classList.add('is-invalid'); hintEl.textContent = O.errEmailDomain; return; }
        contactIn.classList.add('is-valid');
        hintEl.classList.add('is-ok');
        const canon = normContact(v, t).toLowerCase();
        const known = serverVerified || getVerified().includes(canon);
        hintEl.textContent = known ? `✓ ${O.okVerified}` : `✓ ${t === 'phone' ? O.okPhone : (t === 'telegram' ? O.okTg : O.okEmail)}`;
      };
      const reset = () => {
        stopPoll();
        clearTimeout(emailTimer);
        clearTimeout(knownTimer);
        verifyStep = null;
        emailStatus = 'idle';
        serverVerified = false;
        isSending = false;
        nameIn.value = ''; nameIn.classList.remove('is-valid', 'is-invalid');
        contactIn.value = ''; contactIn.classList.remove('is-valid', 'is-invalid');
        msgIn.value = ''; msgIn.classList.remove('is-valid', 'is-invalid');
        codeIn.value = '';
        submitBtn.disabled = false;
        confirmBtn.disabled = true; confirmBtn.hidden = true;
        codeField.hidden = true; botBlock.hidden = true; warnEl.hidden = true; waitingEl.hidden = true;
        showErr(errEl, ''); showErr(verrEl, '');
        updateHint();
        showStep('form');
      };
      const close = () => { stopPoll(); backdrop.hidden = true; };
      const confirmCode = async (sid, code) => {
        if (isSending) return;
        isSending = true;
        confirmBtn.disabled = true;
        showErr(verrEl, '');
        try {
          const resp = await fetch('/api/verify/confirm', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ sessionId: sid, code })
          });
          const data = await resp.json();
          if (!resp.ok || !data?.success) { showErr(verrEl, O.errCode); return; }
          const t = detectType(contactIn.value);
          const nc = normContact(contactIn.value, t);
          markVerified(data.verifiedContact || nc);
          markVerified(nc);
          stopPoll();
          showStep('success');
        } catch { showErr(verrEl, O.errCode); }
        finally { isSending = false; confirmBtn.disabled = codeIn.value.trim().length !== 4; }
      };

      q('[data-ko-close]').addEventListener('click', close);
      q('[data-ko-done]').addEventListener('click', close);
      backdrop.addEventListener('click', (e) => { if (e.target === backdrop) close(); });
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !backdrop.hidden) close(); });

      nameIn.addEventListener('input', () => {
        nameIn.classList.toggle('is-valid', isNameValid(nameIn.value));
        nameIn.classList.toggle('is-invalid', Boolean(nameIn.value.trim()) && !isNameValid(nameIn.value));
        showErr(errEl, '');
      });
      msgIn.addEventListener('input', () => { msgIn.classList.remove('is-invalid'); showErr(errEl, ''); });
      contactIn.addEventListener('input', () => {
        showErr(errEl, '');
        clearTimeout(emailTimer); clearTimeout(knownTimer);
        const v = contactIn.value.trim();
        const t = detectType(v);
        serverVerified = false;
        if (t === 'email') {
          emailStatus = 'checking';
          emailTimer = setTimeout(async () => {
            try {
              const r = await fetch('/api/verify/check-email', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email: v })
              });
              const d = await r.json();
              emailStatus = d?.success ? 'valid' : 'invalid';
            } catch { emailStatus = 'idle'; }
            updateHint();
          }, 400);
        } else { emailStatus = 'idle'; }
        if (t) {
          const canon = normContact(v, t).toLowerCase();
          if (getVerified().includes(canon)) serverVerified = true;
          else {
            knownTimer = setTimeout(async () => {
              try {
                const r = await fetch('/api/verify/check-known', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify({ contact: canon })
                });
                const d = await r.json();
                if (d?.verified) { markVerified(canon); serverVerified = true; updateHint(); }
              } catch {}
            }, 350);
          }
        }
        updateHint();
      });

      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        if (isSending) return;
        const nm = nameIn.value.trim();
        const rawC = contactIn.value.trim();
        const t = detectType(rawC);
        const msg = msgIn.value.trim();
        if (!isNameValid(nm)) { nameIn.classList.add('is-invalid'); showErr(errEl, O.errName); nameIn.focus(); return; }
        if (!t || (t === 'email' && emailStatus === 'invalid')) {
          contactIn.classList.add('is-invalid');
          showErr(errEl, t === 'email' && emailStatus === 'invalid' ? O.errEmailDomain : O.errContact);
          contactIn.focus();
          return;
        }
        if (msg.length < 5) { msgIn.classList.add('is-invalid'); showErr(errEl, O.errMsg); msgIn.focus(); return; }

        const targetContact = normContact(rawC, t);
        const canon = targetContact.toLowerCase();
        const fullService = `${O.serviceTag} ${msg}`.slice(0, 300);
        showErr(errEl, '');
        isSending = true; submitBtn.disabled = true;
        try {
          if (serverVerified || getVerified().includes(canon)) {
            const resp = await fetch('/api/leads/quick', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ name: nm, phone: targetContact, service: fullService, verified: true, sourcePage: location.pathname })
            });
            if (!resp.ok) { showErr(errEl, O.errContact); return; }
            showStep('success');
            return;
          }
          const resp = await fetch('/api/verify/start', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name: nm, contact: targetContact, contactType: t, service: fullService })
          });
          const data = await resp.json();
          if (!resp.ok || !data?.success) {
            if (data?.error === 'invalid_email_domain') showErr(errEl, O.errEmailDomain);
            else if (data?.error === 'email_send_failed') showErr(errEl, O.errEmailSend);
            else showErr(errEl, O.errContact);
            return;
          }
          verifyStep = { sessionId: data.sessionId, mode: data.mode, botUrl: data.botUrl || '', botConfigured: Boolean(data.botConfigured) };
          showErr(verrEl, ''); codeIn.value = '';
          if (verifyStep.mode === 'email') {
            vdesc.innerHTML = `${O.verifyEmailDesc} <strong style="color:#fff"></strong>`;
            vdesc.querySelector('strong').textContent = targetContact;
            botBlock.hidden = true; warnEl.hidden = true; codeField.hidden = false;
            confirmBtn.hidden = false; confirmBtn.disabled = true;
          } else {
            vdesc.textContent = verifyStep.mode === 'phone' ? O.verifyPhoneDesc : O.verifyTgDesc;
            if (verifyStep.botConfigured && verifyStep.botUrl) {
              botBlock.hidden = false; warnEl.hidden = true;
              botLink.href = verifyStep.botUrl;
              const tgAddr = verifyStep.botUrl.replace(/^https:\/\/t\.me\/([^?]+)\?start=(.+)$/, 'tg://resolve?domain=$1&start=$2');
              webLink.href = `https://web.telegram.org/k/#?tgaddr=${encodeURIComponent(tgAddr)}`;
              waitingEl.hidden = true; codeField.hidden = true; confirmBtn.hidden = true; confirmBtn.disabled = true;
              stopPoll();
              pollTimer = setInterval(async () => {
                if (!verifyStep || backdrop.hidden) { stopPoll(); return; }
                try {
                  const r = await fetch(`/api/verify/status?sessionId=${encodeURIComponent(verifyStep.sessionId)}`);
                  const st = await r.json();
                  if (st?.verified) { stopPoll(); void confirmCode(verifyStep.sessionId, ''); }
                } catch {}
              }, 2000);
            } else {
              botBlock.hidden = true; warnEl.textContent = O.botNotSet; warnEl.hidden = false;
              codeField.hidden = true; confirmBtn.hidden = true;
            }
          }
          showStep('verify');
        } catch { showErr(errEl, O.errContact); }
        finally { isSending = false; submitBtn.disabled = false; }
      });

      const revealCode = () => {
        waitingEl.hidden = false; codeField.hidden = false;
        confirmBtn.hidden = false; confirmBtn.disabled = codeIn.value.trim().length !== 4;
      };
      botLink.addEventListener('click', revealCode);
      webLink.addEventListener('click', revealCode);
      copyBtn.addEventListener('click', () => {
        if (!verifyStep) return;
        navigator.clipboard?.writeText(`/start verify_${verifyStep.sessionId}`).catch(() => {});
        revealCode();
        copyBtn.textContent = O.copiedCmd;
        setTimeout(() => { copyBtn.textContent = O.copyCmd; }, 3000);
      });
      codeIn.addEventListener('input', () => {
        codeIn.value = codeIn.value.replace(/\D/g, '').slice(0, 4);
        showErr(verrEl, '');
        confirmBtn.disabled = codeIn.value.length !== 4;
      });
      q('[data-ko-back]').addEventListener('click', () => { stopPoll(); verifyStep = null; showErr(verrEl, ''); showStep('form'); });
      vform.addEventListener('submit', (e) => {
        e.preventDefault();
        if (!verifyStep) return;
        const code = codeIn.value.trim();
        if (!/^\d{4}$/.test(code)) { showErr(verrEl, O.errCode); return; }
        void confirmCode(verifyStep.sessionId, code);
      });

      orderModalCtrl = {
        open() {
          reset();
          backdrop.hidden = false;
          setTimeout(() => nameIn.focus(), 40);
        }
      };
      return orderModalCtrl;
    }

    function openSiteOrderModal() {
      ensureSiteOrderModal().open();
    }
    window.krayOpenSiteOrderModal = openSiteOrderModal;
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount);
  } else {
    mount();
  }
})();
