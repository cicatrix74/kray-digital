(function initUnifiedSiteFooter() {
  const I18N = {
    uk: {
      copyright: '© 2026 KRAY DIGITAL. Усі права захищено.',
      order: 'Замовити сайт →'
    },
    ru: {
      copyright: '© 2026 KRAY DIGITAL. Все права защищены.',
      order: 'Заказать сайт →'
    },
    en: {
      copyright: '© 2026 KRAY DIGITAL. All rights reserved.',
      order: 'Order Website →'
    }
  };

  function detectLang() {
    const p = (window.location.pathname || '').toLowerCase();
    if (p === '/ru' || p.startsWith('/ru/')) return 'ru';
    if (p === '/en' || p.startsWith('/en/')) return 'en';
    return 'uk';
  }

  function injectStyles() {
    if (document.getElementById('kray-unified-footer-styles')) return;
    const style = document.createElement('style');
    style.id = 'kray-unified-footer-styles';
    style.textContent = `
      footer.site-footer.kray-unified-footer {
        background: rgba(10, 14, 24, 0.94) !important;
        border-top: 1px solid rgba(59, 73, 75, 0.35) !important;
        padding: 18px 0 !important;
        margin-top: auto;
        color: #94a3b8;
        font-family: 'Inter', system-ui, -apple-system, sans-serif;
      }
      .kray-uf-container {
        width: 100%;
        max-width: 1180px;
        margin: 0 auto;
        padding: 0 20px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 16px;
        flex-wrap: wrap;
      }
      .kray-uf-copy {
        font-size: 12.5px;
        color: #94a3b8;
      }
      .kray-uf-ssl {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        font-size: 12px;
        color: #94a3b8;
      }
      .kray-uf-ssl svg {
        color: #34d399;
        flex-shrink: 0;
      }
      .kray-uf-cta {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        background: rgba(34, 211, 238, 0.12);
        border: 1px solid rgba(34, 211, 238, 0.38);
        color: #22d3ee;
        text-decoration: none;
        font-size: 12.5px;
        font-weight: 700;
        padding: 7px 14px;
        border-radius: 9px;
        white-space: nowrap;
        transition: background 0.15s ease, color 0.15s ease;
      }
      .kray-uf-cta:hover {
        background: #22d3ee;
        color: #06101a;
      }
      .kray-uf-langs {
        display: inline-flex;
        align-items: center;
        gap: 2px;
        padding: 2px;
        border-radius: 9px;
        border: 1px solid rgba(59, 73, 75, 0.45);
        background: rgba(23, 27, 39, 0.75);
      }
      .kray-uf-lang {
        padding: 4px 8px;
        border-radius: 7px;
        font-size: 11px;
        font-weight: 700;
        color: #94a3b8;
        text-decoration: none;
        transition: background 0.15s ease, color 0.15s ease;
      }
      .kray-uf-lang:hover {
        color: #ffffff;
      }
      .kray-uf-lang.active {
        background: #00f0ff;
        color: #00363a;
      }
      @media (max-width: 768px) {
        .kray-uf-container {
          flex-direction: column;
          justify-content: center;
          text-align: center;
          gap: 10px;
        }
      }
      .kray-cookie-bar {
        position: fixed;
        bottom: 18px;
        left: 50%;
        transform: translateX(-50%);
        z-index: 98;
        width: calc(100% - 2rem);
        max-width: 560px;
        border-radius: 16px;
        border: 1px solid rgba(59, 73, 75, 0.45);
        background: rgba(15, 19, 30, 0.96);
        backdrop-filter: blur(14px);
        -webkit-backdrop-filter: blur(14px);
        padding: 12px 16px;
        box-shadow: 0 16px 40px rgba(0, 0, 0, 0.6);
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        box-sizing: border-box;
      }
      body.emergency-banner-visible .kray-cookie-bar {
        bottom: 148px;
      }
      .kray-cookie-text {
        font-size: 12.5px;
        line-height: 1.35;
        color: #dfe2f2;
        margin: 0;
      }
      .kray-cookie-actions {
        display: flex;
        align-items: center;
        gap: 8px;
        flex-shrink: 0;
      }
      .kray-cookie-btn {
        font-family: inherit;
        font-size: 12px;
        font-weight: 600;
        padding: 6px 12px;
        border-radius: 10px;
        cursor: pointer;
        border: 1px solid rgba(59, 73, 75, 0.45);
        background: transparent;
        color: #b9cacb;
        transition: all 0.15s ease;
      }
      .kray-cookie-btn:hover {
        color: #ffffff;
        border-color: rgba(0, 240, 255, 0.45);
      }
      .kray-cookie-btn.primary {
        background: #00f0ff;
        border-color: #00f0ff;
        color: #00363a;
        font-weight: 700;
      }
      .kray-cookie-btn.primary:hover {
        filter: brightness(1.08);
      }
      @media (max-width: 600px) {
        .kray-cookie-bar {
          flex-direction: column;
          align-items: stretch;
          bottom: 72px;
        }
        .kray-cookie-actions {
          justify-content: flex-end;
        }
      }
      .kray-breadcrumbs {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 6px;
        font-family: 'Inter', system-ui, -apple-system, sans-serif;
        font-size: 12.5px;
        color: #94a3b8;
        margin: 0 0 14px 0;
        padding: 7px 12px;
        border-radius: 10px;
        background: rgba(15, 23, 42, 0.55);
        border: 1px solid rgba(59, 73, 75, 0.35);
      }
      .kray-breadcrumbs a,
      .kray-bc-btn {
        color: #cbd5e1;
        text-decoration: none;
        font-weight: 500;
        font-family: inherit;
        font-size: inherit;
        background: none;
        border: none;
        padding: 0;
        cursor: pointer;
        transition: color 0.15s ease;
      }
      .kray-breadcrumbs a:hover,
      .kray-bc-btn:hover {
        color: #22d3ee;
      }
      .kray-bc-sep {
        color: #475569;
        user-select: none;
      }
      .kray-bc-current {
        color: #22d3ee;
        font-weight: 600;
      }
    `;
    document.head.appendChild(style);
  }

  const BREADCRUMB_LABELS = {
    uk: { home: 'Головна', tools: 'Веб-інструменти' },
    ru: { home: 'Главная', tools: 'Веб-инструменты' },
    en: { home: 'Home', tools: 'Web Tools' }
  };

  const ROUTE_TITLES = {
    'svitlo-dnipro': {
      uk: 'Графіки відключень світла',
      ru: 'Графики отключений света',
      en: 'Power Outage Schedule',
      isTool: false
    },
    'karta-trevog': {
      uk: 'Карта повітряних тривог',
      ru: 'Карта воздушных тревог',
      en: 'Air Raid Alerts Map',
      isTool: false
    },
    'konvertor-webp': { uk: 'Конвертер WebP та AVIF', ru: 'Конвертер WebP и AVIF', en: 'WebP & AVIF Converter', isTool: true },
    'pdf-to-jpg': { uk: 'Конвертер PDF у JPG', ru: 'Конвертер PDF в JPG', en: 'PDF to JPG Converter', isTool: true },
    'qr-generator': { uk: 'Генератор QR-кодів', ru: 'Генератор QR-кодов', en: 'QR Code Generator', isTool: true },
    'favicon-generator': { uk: 'Генератор Favicon', ru: 'Генератор Favicon', en: 'Favicon Generator', isTool: true },
    'password-generator': { uk: 'Генератор паролів', ru: 'Генератор паролей', en: 'Password Generator', isTool: true },
    'generator-gif': { uk: 'Відео в GIF', ru: 'Видео в GIF', en: 'Video to GIF', isTool: true },
    'code-online': { uk: 'Онлайн редактор коду', ru: 'Онлайн редактор кода', en: 'Online Code Editor', isTool: true },
    'photoeditor': { uk: 'Онлайн фоторедактор', ru: 'Онлайн фоторедактор', en: 'Online Photo Editor', isTool: true },
    'timer-generator': { uk: 'Генератор таймерів', ru: 'Генератор таймеров', en: 'Countdown Timer Generator', isTool: true },
    'url-shortener': { uk: 'Скорочувач посилань', ru: 'Сокращатель ссылок', en: 'URL Shortener', isTool: true },
    'text-cleaner': { uk: 'Очищувач тексту після ШІ', ru: 'Очиститель текста после ИИ', en: 'AI Text Cleaner', isTool: true },
    'metal-calculator': { uk: 'Калькулятор металопрокату', ru: 'Калькулятор металлопроката', en: 'Metal Weight Calculator', isTool: true },
    'delivery-calculator': { uk: 'Калькулятор доставки', ru: 'Калькулятор доставки', en: 'Delivery Calculator', isTool: true },
    'doc-generator': { uk: 'Генератор бланків і накладних', ru: 'Генератор бланков и накладных', en: 'Document Generator', isTool: true }
  };

  function mountBreadcrumbs(lang) {
    if (document.getElementById('krayBreadcrumbs')) return;
    const rawPath = (window.location.pathname || '/').replace(/index\.html$/, '').replace(/\/+$/, '') || '/';
    if (rawPath === '/' || rawPath === '/ru' || rawPath === '/en') return;

    const cleanSlug = rawPath.replace(/^\/(ru|en)\//, '').replace(/^\//, '').split('/')[0];
    if (!cleanSlug) return;

    const labels = BREADCRUMB_LABELS[lang] || BREADCRUMB_LABELS.uk;
    const homeHref = lang === 'uk' ? '/' : `/${lang}/`;
    const meta = ROUTE_TITLES[cleanSlug];
    const h1 = document.querySelector('h1');
    const pageTitle = (meta && meta[lang]) || (h1 && h1.textContent.trim()) || document.title.split('|')[0].trim();

    const nav = document.createElement('nav');
    nav.id = 'krayBreadcrumbs';
    nav.className = 'kray-breadcrumbs';
    nav.setAttribute('aria-label', 'Breadcrumb');

    const homeLink = document.createElement('a');
    homeLink.href = homeHref;
    homeLink.textContent = `🏠 ${labels.home}`;
    nav.appendChild(homeLink);

    if (meta && meta.isTool) {
      const sep1 = document.createElement('span');
      sep1.className = 'kray-bc-sep';
      sep1.textContent = '/';
      nav.appendChild(sep1);

      const toolsBtn = document.createElement('button');
      toolsBtn.type = 'button';
      toolsBtn.className = 'kray-bc-btn';
      toolsBtn.textContent = labels.tools;
      toolsBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const menuBtn = document.getElementById('krayMenuBtn');
        if (menuBtn) {
          menuBtn.click();
        }
      });
      nav.appendChild(toolsBtn);
    }

    const sep2 = document.createElement('span');
    sep2.className = 'kray-bc-sep';
    sep2.textContent = '/';
    nav.appendChild(sep2);

    const currentSpan = document.createElement('span');
    currentSpan.className = 'kray-bc-current';
    currentSpan.setAttribute('aria-current', 'page');
    currentSpan.textContent = pageTitle;
    nav.appendChild(currentSpan);

    const targetContainer = document.querySelector('main .container') || document.querySelector('.main-content .container') || document.querySelector('main');
    if (targetContainer) {
      targetContainer.insertBefore(nav, targetContainer.firstChild);
    } else {
      const header = document.querySelector('header.site-header');
      if (header && header.parentNode) {
        nav.style.maxWidth = '1180px';
        nav.style.margin = '12px auto 0';
        header.parentNode.insertBefore(nav, header.nextSibling);
      }
    }

    // Schema.org BreadcrumbList JSON-LD (unique URLs only)
    if (!document.getElementById('kray-breadcrumb-ld')) {
      const items = [
        { '@type': 'ListItem', position: 1, name: labels.home, item: `https://kraydigital.com${homeHref}` },
        { '@type': 'ListItem', position: 2, name: pageTitle, item: window.location.href }
      ];
      const ld = document.createElement('script');
      ld.id = 'kray-breadcrumb-ld';
      ld.type = 'application/ld+json';
      ld.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: items
      });
      document.head.appendChild(ld);
    }
  }

  function mountTechGridBackground() {
    if (document.getElementById('kray-tech-bg')) return;
    const rawPath = (window.location.pathname || '/').toLowerCase();
    // Skip React landing routes (already rendered by <TechGridBackground />)
    if (
      rawPath === '/' ||
      rawPath === '/index.html' ||
      rawPath === '/ru' ||
      rawPath === '/ru/' ||
      rawPath === '/ru/index.html' ||
      rawPath === '/en' ||
      rawPath === '/en/' ||
      rawPath === '/en/index.html'
    ) return;
    // Excluded pages
    if (/(^|\/)(karta-trevog|svitlo-dnipro)(\/|$)/.test(rawPath)) return;

    document.body.classList.add('kray-has-tech-bg');

    if (!document.getElementById('kray-tech-bg-styles')) {
      const st = document.createElement('style');
      st.id = 'kray-tech-bg-styles';
      st.textContent = `
        body.kray-has-tech-bg {
          background-color: #0a0d14 !important;
          background-image: none !important;
        }
        body.kray-has-tech-bg::before,
        body.kray-has-tech-bg::after {
          display: none !important;
          content: none !important;
        }
        body.kray-has-tech-bg > main,
        body.kray-has-tech-bg > .main-content,
        body.kray-has-tech-bg > footer {
          position: relative;
        }
        #kray-tech-bg {
          position: fixed;
          inset: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
          z-index: 0;
          overflow: hidden;
          user-select: none;
          background: #0a0d14;
        }
        .kray-tbg-photo-wrap {
          display: none;
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          overflow: hidden;
          pointer-events: none;
        }
        .kray-tbg-photo {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: top center;
          opacity: 0;
          filter: grayscale(1) contrast(1.25);
          transform: scale(1.02);
          transition: opacity 0.7s ease-out;
        }
        .kray-tbg-photo.is-loaded {
          opacity: 0.2;
        }
        .kray-tbg-grad-v {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, #0a0d14, rgba(10, 13, 20, 0.75), rgba(10, 13, 20, 0.6));
        }
        .kray-tbg-grad-h {
          position: absolute;
          inset: 0;
          background: linear-gradient(to right, #0a0d14, transparent, rgba(10, 13, 20, 0.85));
        }
        .kray-tbg-grid {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          opacity: 0.14;
          color: #22d3ee;
        }
        .kray-tbg-glow-1 {
          display: none;
          position: absolute;
          top: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 1000px;
          height: 550px;
          opacity: 0.4;
          border-radius: 9999px;
          pointer-events: none;
          background: radial-gradient(circle, rgba(77, 208, 225, 0.35) 0%, rgba(13, 71, 161, 0.18) 45%, transparent 70%);
        }
        .kray-tbg-glow-2 {
          display: none;
          position: absolute;
          top: 80px;
          right: -10%;
          width: 600px;
          height: 450px;
          opacity: 0.25;
          border-radius: 9999px;
          pointer-events: none;
          background: radial-gradient(circle, rgba(0, 188, 212, 0.28) 0%, rgba(38, 166, 154, 0.12) 50%, transparent 70%);
        }
        .kray-tbg-spotlight {
          position: absolute;
          top: 0;
          left: 0;
          width: 700px;
          height: 700px;
          border-radius: 9999px;
          pointer-events: none;
          opacity: 0.3;
          will-change: transform;
          transition: transform 0.2s ease-out;
          transform: translate3d(-1000px, -1000px, 0);
          background: radial-gradient(circle, rgba(77, 208, 225, 0.35) 0%, rgba(77, 208, 225, 0.08) 40%, transparent 70%);
        }
        .kray-tbg-vignette {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
          background: radial-gradient(ellipse 90% 80% at 50% 25%, transparent 40%, #0a0d14 90%);
        }
        @media (min-width: 768px) {
          .kray-tbg-photo-wrap,
          .kray-tbg-glow-1,
          .kray-tbg-glow-2 {
            display: block;
          }
        }
        @media print {
          #kray-tech-bg {
            display: none !important;
          }
          body.kray-has-tech-bg {
            background: #fff !important;
          }
        }
      `;
      document.head.appendChild(st);
    }

    const bg = document.createElement('div');
    bg.id = 'kray-tech-bg';
    bg.setAttribute('aria-hidden', 'true');
    bg.innerHTML = `
      <div class="kray-tbg-photo-wrap">
        <div class="kray-tbg-grad-v"></div>
        <div class="kray-tbg-grad-h"></div>
      </div>
      <svg class="kray-tbg-grid" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="kray-small-grid" width="16" height="16" patternUnits="userSpaceOnUse">
            <path d="M 16 0 L 0 0 0 16" fill="none" stroke="currentColor" stroke-width="0.5" stroke-opacity="0.4" />
          </pattern>
          <pattern id="kray-main-grid" width="64" height="64" patternUnits="userSpaceOnUse">
            <rect width="64" height="64" fill="url(#kray-small-grid)" />
            <path d="M 64 0 L 0 0 0 64" fill="none" stroke="currentColor" stroke-width="1" stroke-opacity="0.9" />
            <circle cx="0" cy="0" r="1.5" fill="currentColor" fill-opacity="0.9" />
            <circle cx="64" cy="64" r="1.5" fill="currentColor" fill-opacity="0.9" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#kray-main-grid)" />
      </svg>
      <div class="kray-tbg-glow-1"></div>
      <div class="kray-tbg-glow-2"></div>
      <div class="kray-tbg-spotlight"></div>
      <div class="kray-tbg-vignette"></div>
    `;
    document.body.insertBefore(bg, document.body.firstChild);

    if (window.matchMedia && window.matchMedia('(min-width: 768px)').matches) {
      const photoWrap = bg.querySelector('.kray-tbg-photo-wrap');
      if (photoWrap) {
        const img = document.createElement('img');
        img.className = 'kray-tbg-photo';
        img.alt = '';
        img.decoding = 'async';
        img.width = 1280;
        img.height = 720;
        img.addEventListener('load', () => img.classList.add('is-loaded'));
        window.setTimeout(() => {
          img.src = 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&fm=webp&q=65&w=1280';
          photoWrap.insertBefore(img, photoWrap.firstChild);
          if (img.complete && img.naturalWidth > 0) img.classList.add('is-loaded');
        }, 120);
      }
    }

    if (window.matchMedia && window.matchMedia('(pointer: fine)').matches) {
      const spot = bg.querySelector('.kray-tbg-spotlight');
      if (spot) {
        let ticking = false;
        window.addEventListener(
          'mousemove',
          (e) => {
            if (ticking) return;
            ticking = true;
            window.requestAnimationFrame(() => {
              spot.style.transform = `translate3d(${e.clientX - 350}px, ${e.clientY - 350}px, 0)`;
              ticking = false;
            });
          },
          { passive: true }
        );
      }
    }
  }

  function mount() {
    mountTechGridBackground();

    const currentPath = window.location.pathname.replace(/index\.html$/, '');
    if (currentPath === '/') return;

    const footer = document.querySelector('footer.site-footer') || document.querySelector('footer');
    if (!footer) return;

    injectStyles();

    const lang = detectLang();
    mountBreadcrumbs(lang);
    const T = I18N[lang] || I18N.uk;

    footer.className = 'site-footer kray-unified-footer';
    footer.removeAttribute('style');

    footer.innerHTML = `
      <div class="kray-uf-container">
        <span class="kray-uf-copy">${T.copyright}</span>
        <span class="kray-uf-ssl">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>
            <path d="m9 12 2 2 4-4"/>
          </svg>
          Secured by SSL 256-bit Encryption
        </span>
      </div>
    `;

    mountCookieConsent(lang);
  }

  function mountCookieConsent(lang) {
    const STORAGE_KEY = 'kray_cookie_consent';
    try {
      if (localStorage.getItem(STORAGE_KEY)) return;
    } catch {
      // continue
    }
    if (document.getElementById('kray-cookie-consent')) return;

    const COOKIE_COPY = {
      uk: {
        text: 'Ми використовуємо файли cookie для коректної роботи сайту та аналітики.',
        essential: 'Лише необхідні',
        accept: 'Прийняти',
      },
      ru: {
        text: 'Мы используем файлы cookie для корректной работы сайта и аналитики.',
        essential: 'Только необходимые',
        accept: 'Принять',
      },
      en: {
        text: 'We use cookies to ensure the website works properly and for analytics.',
        essential: 'Essential only',
        accept: 'Accept',
      },
    };
    const c = COOKIE_COPY[lang] || COOKIE_COPY.uk;

    const bar = document.createElement('div');
    bar.id = 'kray-cookie-consent';
    bar.className = 'kray-cookie-bar';
    bar.setAttribute('role', 'dialog');
    bar.setAttribute('aria-label', 'Cookie consent');
    bar.innerHTML = `
      <p class="kray-cookie-text">${c.text}</p>
      <div class="kray-cookie-actions">
        <button type="button" class="kray-cookie-btn" data-cookie-choice="essential">${c.essential}</button>
        <button type="button" class="kray-cookie-btn primary" data-cookie-choice="accepted">${c.accept}</button>
      </div>
    `;

    bar.querySelectorAll('[data-cookie-choice]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const choice = btn.getAttribute('data-cookie-choice') || 'accepted';
        try {
          localStorage.setItem(STORAGE_KEY, choice);
          document.cookie = 'kray_consent=' + choice + '; max-age=31536000; path=/; SameSite=Lax';
        } catch {
          // ignore
        }
        bar.remove();
      });
    });

    document.body.appendChild(bar);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount);
  } else {
    mount();
  }
})();
