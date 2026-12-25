import fs from 'node:fs';
import path from 'node:path';
import React from 'react';
import { renderToString } from 'react-dom/server';
import App from '../src/App.tsx';
import { LanguageProvider } from '../src/context/LanguageContext.tsx';

type Lang = 'uk' | 'ru' | 'en';

const rootDir = process.cwd();
const distDir = path.join(rootDir, 'dist');
const indexHtmlPath = path.join(distDir, 'index.html');

if (!fs.existsSync(indexHtmlPath)) {
  throw new Error(`Missing ${indexHtmlPath}. Run vite build first.`);
}

let template = fs.readFileSync(indexHtmlPath, 'utf-8');

const rootPlaceholder = '<div id="root"></div>';
if (!template.includes(rootPlaceholder)) {
  throw new Error('Could not find <div id="root"></div> in dist/index.html');
}

const cssLinkRegex = /<link\b[^>]*rel=["']stylesheet["'][^>]*href=["']\/assets\/(index-[^"']+\.css)["'][^>]*>/i;
const cssMatch = template.match(cssLinkRegex);

if (cssMatch) {
  const cssFileName = cssMatch[1];
  const cssPath = path.join(distDir, 'assets', cssFileName);
  if (fs.existsSync(cssPath)) {
    const cssContent = fs.readFileSync(cssPath, 'utf-8');
    template = template.replace(cssLinkRegex, () => `<style>${cssContent}</style>`);
    console.log(`[prerender] Inlined CSS: ${cssFileName} (${cssContent.length} bytes)`);
  } else {
    console.warn(`[prerender] CSS file not found for inlining: ${cssPath}`);
  }
} else {
  console.warn('[prerender] No matching index-*.css <link> found in dist/index.html');
}

const langs: {
  lang: Lang;
  fileName: string;
  extraPaths?: string[];
  notFoundFileName: string;
  canonicalUrl: string;
}[] = [
  {
    lang: 'uk',
    fileName: 'index.html',
    notFoundFileName: '404.html',
    canonicalUrl: 'https://kraydigital.com/',
  },
  {
    lang: 'ru',
    fileName: 'index.ru.html',
    extraPaths: ['ru/index.html'],
    notFoundFileName: '404.ru.html',
    canonicalUrl: 'https://kraydigital.com/ru/',
  },
  {
    lang: 'en',
    fileName: 'index.en.html',
    extraPaths: ['en/index.html'],
    notFoundFileName: '404.en.html',
    canonicalUrl: 'https://kraydigital.com/en/',
  },
];

const hreflangLinks = [
  '<link rel="alternate" hreflang="uk" href="https://kraydigital.com/" />',
  '<link rel="alternate" hreflang="ru" href="https://kraydigital.com/ru/" />',
  '<link rel="alternate" hreflang="en" href="https://kraydigital.com/en/" />',
  '<link rel="alternate" hreflang="x-default" href="https://kraydigital.com/" />',
].join('\n    ');

const homeSeo: Record<Lang, { title: string; description: string }> = {
  uk: {
    title: 'Замовити сайт під ключ — без передоплати, SEO та реклама',
    description:
      'Замовити сайт під ключ від 6 500 ₴ за 3–14 днів. Лендінги, сайти для бізнесу, інтернет-магазини, SEO та Google реклама. Оплата лише після здачі результату.',
  },
  ru: {
    title: 'Заказать сайт под ключ — без предоплаты, SEO и реклама',
    description:
      'Заказать сайт под ключ от 6 500 ₴ за 3–14 дней. Лендинги, сайты для бизнеса, интернет-магазины, SEO и Google реклама. Оплата только после сдачи результата.',
  },
  en: {
    title: 'Order a Custom Website — SEO, Google Ads & Pay on Delivery',
    description:
      'Order a custom website built for leads and sales in 3–14 days. Landing pages, business sites, e-commerce, SEO & Google Ads. Pay only upon delivery.',
  },
};

const notFoundTitles: Record<Lang, string> = {
  uk: '404 — Сторінку не знайдено | Kray Digital',
  ru: '404 — Страница не найдена | Kray Digital',
  en: '404 — Page Not Found | Kray Digital',
};

for (const { lang, fileName, extraPaths, notFoundFileName, canonicalUrl } of langs) {
  const appHtml = renderToString(
    React.createElement(LanguageProvider, { initialLanguage: lang }, React.createElement(App)),
  );

  const seo = homeSeo[lang];
  const html = template
    .replace(/<html\b([^>]*)\blang=["'][^"']*["']/i, `<html$1lang="${lang}" data-ssr-lang="${lang}"`)
    .replace(/<title>[\s\S]*?<\/title>/i, `<title>${seo.title}</title>`)
    .replace(
      /<meta\s+name=["']description["']\s+content=["'][^"']*["']\s*\/?>/i,
      `<meta name="description" content="${seo.description}" />`,
    )
    .replace(
      /<link\s+rel=["']canonical["']\s+href=["'][^"']*["']\s*\/?>/i,
      `<link rel="canonical" href="${canonicalUrl}" />\n    ${hreflangLinks}`,
    )
    .replace(
      /<meta\s+property=["']og:url["']\s+content=["'][^"']*["']\s*\/?>/i,
      `<meta property="og:url" content="${canonicalUrl}" />`,
    )
    .replace(
      /<meta\s+property=["']og:title["']\s+content=["'][^"']*["']\s*\/?>/i,
      `<meta property="og:title" content="${seo.title}" />`,
    )
    .replace(
      /<meta\s+property=["']og:description["']\s+content=["'][^"']*["']\s*\/?>/i,
      `<meta property="og:description" content="${seo.description}" />`,
    )
    .replace(
      /"@id":\s*"https:\/\/kraydigital\.com\/#organization",\s*"name":\s*"Kray Digital",\s*"url":\s*"https:\/\/kraydigital\.com\/",\s*"image":\s*"https:\/\/kraydigital\.com\/images\/founder-portrait\.jpg",\s*"description":\s*"[^"]*"/,
      `"@id": "${canonicalUrl}#organization",\n            "name": "Kray Digital",\n            "url": "${canonicalUrl}",\n            "image": "https://kraydigital.com/images/founder-portrait.jpg",\n            "description": "${seo.description}"`,
    )
    .replace(rootPlaceholder, () => {
      const pfx = lang === 'uk' ? '' : `/${lang}`;
      const homeLinks: { slug: string; uk: string; ru: string; en: string; ukOnly?: boolean }[] = [
        { slug: 'karta-trevog', uk: 'Карта повітряних тривог України онлайн', ru: 'Карта воздушных тревог Украины онлайн', en: 'Ukraine Air Raid Alerts Map Live' },
        { slug: 'svitlo-dnipro', uk: 'Графіки відключень світла Дніпро (ДТЕК)', ru: 'Графики отключений света Днепр (ДТЭК)', en: 'Dnipro Power Outage Schedule (DTEK)' },
        { slug: 'metal-calculator', uk: 'Калькулятор ваги металопрокату онлайн', ru: 'Калькулятор веса металлопроката онлайн', en: 'Online Metal Weight Calculator' },
        { slug: 'site-audit', uk: 'Аналіз сайту онлайн — SEO та швидкість', ru: 'Анализ сайта онлайн — SEO и скорость', en: 'Online Website Audit — SEO & Speed' },
        { slug: 'delivery-calculator', uk: 'Калькулятор доставки вантажів і трекінг посилок', ru: 'Калькулятор доставки грузов и трекинг посылок', en: 'Freight Delivery Calculator & Parcel Tracker' },
        { slug: 'doc-generator', uk: 'Генератор бухгалтерських бланків і накладних (UA)', ru: 'Генератор бухгалтерских бланков и накладных (UA)', en: 'Ukrainian Accounting Docs Generator (UA)', ukOnly: true },
        { slug: 'konvertor-webp', uk: 'Конвертер зображень WebP / AVIF', ru: 'Конвертер изображений WebP / AVIF', en: 'WebP & AVIF Image Converter' },
        { slug: 'photoeditor', uk: 'Онлайн фоторедактор', ru: 'Онлайн фоторедактор', en: 'Online Photo Editor' },
        { slug: 'pdf-to-jpg', uk: 'Конвертер PDF у JPG / PNG', ru: 'Конвертер PDF в JPG / PNG', en: 'PDF to JPG / PNG Converter' },
        { slug: 'generator-gif', uk: 'Генератор відео в GIF', ru: 'Генератор видео в GIF', en: 'Video to GIF Generator' },
        { slug: 'password-generator', uk: 'Генератор надійних паролів', ru: 'Генератор надёжных паролей', en: 'Strong Password Generator' },
        { slug: 'qr-generator', uk: 'Генератор QR-кодів (PNG / SVG)', ru: 'Генератор QR-кодов (PNG / SVG)', en: 'QR Code Generator (PNG / SVG)' },
        { slug: 'favicon-generator', uk: 'Генератор Favicon (ICO / PNG)', ru: 'Генератор Favicon (ICO / PNG)', en: 'Favicon Generator (ICO / PNG)' },
        { slug: 'code-online', uk: 'Онлайн-редактор коду HTML / CSS / JS', ru: 'Онлайн-редактор кода HTML / CSS / JS', en: 'Online HTML / CSS / JS Code Editor' },
        { slug: 'timer-generator', uk: 'Генератор таймерів для сайту', ru: 'Генератор таймеров для сайта', en: 'Website Countdown Timer Generator' },
        { slug: 'logo-generator', uk: 'Генератор логотипів (SVG / PNG)', ru: 'Генератор логотипов (SVG / PNG)', en: 'Online Logo Generator (SVG / PNG)' },
        { slug: 'url-shortener', uk: 'Скорочувач посилань та UTM', ru: 'Сокращатель ссылок и UTM', en: 'URL Shortener & UTM Builder' },
        { slug: 'text-cleaner', uk: 'Очищувач тексту після ШІ', ru: 'Очиститель текста после ИИ', en: 'AI Text Cleaner' },
      ];
      const heading =
        lang === 'ru'
          ? 'Бесплатные онлайн-инструменты и веб-сервисы KRAY DIGITAL'
          : lang === 'en'
          ? 'Free Online Tools & Web Services by KRAY DIGITAL'
          : 'Безкоштовні онлайн-інструменти та веб-сервіси KRAY DIGITAL';
      const summary =
        lang === 'ru'
          ? 'Разработка сайтов под ключ, лендингов, интернет-магазинов и веб-приложений в Украине: быстрый код, адаптивный дизайн, базовая SEO-оптимизация, высокая скорость PageSpeed 90+ и собственные бесплатные онлайн-сервисы.'
          : lang === 'en'
          ? 'Custom website development, landing pages, e-commerce stores, and web applications: clean fast code, responsive UI, technical SEO, PageSpeed 90+ performance, and free browser-based online utilities.'
          : 'Розробка сайтів під ключ, лендінгів, інтернет-магазинів і веб-додатків в Україні: швидкий код, адаптивний дизайн, базова SEO-оптимізація, швидкість PageSpeed 90+ та власні безкоштовні онлайн-сервіси.';
      const linksList = homeLinks
        .map((item) => `<li><a href="${item.ukOnly ? '' : pfx}/${item.slug}/">${item[lang]}</a></li>`)
        .join('');
      const noscriptSeo = `<noscript><section><h2>${heading}</h2><p>${summary}</p><ul>${linksList}</ul></section></noscript>`;
      return `<div id="root">${appHtml}</div>\n    ${noscriptSeo}`;
    });

  const outPath = path.join(distDir, fileName);
  fs.writeFileSync(outPath, html, 'utf-8');
  console.log(`[prerender] Wrote ${fileName} (${lang}, ${html.length} bytes)`);

  if (extraPaths) {
    for (const relPath of extraPaths) {
      const targetPath = path.join(distDir, relPath);
      fs.mkdirSync(path.dirname(targetPath), { recursive: true });
      fs.writeFileSync(targetPath, html, 'utf-8');
      console.log(`[prerender] Wrote ${relPath} (${lang}, ${html.length} bytes)`);
    }
  }

  const notFoundHtmlContent = renderToString(
    React.createElement(
      LanguageProvider,
      { initialLanguage: lang },
      React.createElement(App, { initialIsNotFound: true }),
    ),
  );

  const notFoundHtml = template
    .replace(/<html\b([^>]*)\blang=["'][^"']*["']/i, `<html$1lang="${lang}" data-ssr-lang="${lang}"`)
    .replace(/<title>[\s\S]*?<\/title>/i, `<title>${notFoundTitles[lang]}</title>\n    <meta name="robots" content="noindex, nofollow" />`)
    .replace(rootPlaceholder, () => `<div id="root">${notFoundHtmlContent}</div>`);

  const notFoundOutPath = path.join(distDir, notFoundFileName);
  fs.writeFileSync(notFoundOutPath, notFoundHtml, 'utf-8');
  console.log(`[prerender] Wrote ${notFoundFileName} (${lang}, ${notFoundHtml.length} bytes)`);
}

interface ToolSeoEntry {
  slug: string;
  ukOnly?: boolean;
  meta: Record<Lang, { title: string; description: string }>;
}

const TOOL_PAGES: ToolSeoEntry[] = [
  {
    slug: 'svitlo-dnipro',
    meta: {
      uk: {
        title: 'Графік відключень світла — Дніпро та Дніпропетровська область ДТЕК | KRAY DIGITAL',
        description: 'Актуальні графіки відключень електроенергії у Дніпрі та Дніпропетровській області (ДТЕК, ЦЕК, YASNO). Пошук підгрупи за адресою та інтерактивна карта.',
      },
      ru: {
        title: 'График отключений света — Днепр и Днепропетровская область ДТЭК | KRAY DIGITAL',
        description: 'Актуальные графики отключений электроэнергии в Днепре и Днепропетровской области (ДТЭК, ЦЭК, YASNO). Поиск подгруппы по адресу и интерактивная карта.',
      },
      en: {
        title: 'Power Outage Schedule — Dnipro & Region (DTEK) | KRAY DIGITAL',
        description: 'Live power outage schedules in Dnipro and Dnipropetrovsk region (DTEK, CEK, YASNO). Address subgroup lookup and interactive district map.',
      },
    },
  },
  {
    slug: 'karta-trevog',
    meta: {
      uk: {
        title: 'Карта повітряних тривог України онлайн зараз — по районах',
        description: 'Онлайн карта повітряних тривог України зараз: порайонні статуси, цілі зі шлейфом і пусками РФ, DeepStateMap, лінійка дальності, OLED нічний режим, міні-карта (PiP), хронологія за 4 год та статистика тривалості тривог.',
      },
      ru: {
        title: 'Карта воздушных тревог Украины онлайн сейчас — по районам',
        description: 'Онлайн карта воздушных тревог Украины сейчас: порайонные статусы, цели со шлейфом и пусками РФ, DeepStateMap, линейка дальности, OLED ночной режим, мини-карта (PiP), хронология за 4 ч и статистика длительности тревог.',
      },
      en: {
        title: 'Ukraine Air Raid Alerts Map Online — Live District Status',
        description: 'Live Ukraine air raid alerts map: district-level zones, targets with contrails & RF launch sites, DeepStateMap frontline, range ruler, OLED night mode, draggable PiP mini-map, 4h timeline & alert duration analytics.',
      },
    },
  },
  {
    slug: 'konvertor-webp',
    meta: {
      uk: {
        title: 'Конвертер зображень JPG, PNG, GIF у WebP та AVIF онлайн | KRAY DIGITAL',
        description: 'Швидка онлайн-конвертація JPG, PNG та GIF у сучасні формати WebP та AVIF прямо в браузері без завантаження на сервер.',
      },
      ru: {
        title: 'Конвертер картинок JPG, PNG, GIF в WebP и AVIF онлайн | KRAY DIGITAL',
        description: 'Быстрая онлайн-конвертация JPG, PNG и GIF в современные форматы WebP и AVIF прямо в браузере без загрузки на сервер.',
      },
      en: {
        title: 'Online JPG, PNG, GIF to WebP & AVIF Converter | KRAY DIGITAL',
        description: 'Fast client-side image converter from JPG, PNG and GIF to WebP and AVIF with adjustable compression directly in your browser.',
      },
    },
  },
  {
    slug: 'photoeditor',
    meta: {
      uk: {
        title: 'Онлайн фоторедактор безкоштовно — Редактор фото та PSD у браузері | KRAY DIGITAL',
        description: 'Повноцінний онлайн-фоторедактор з шарами, фільтрами, масками та підтримкою PSD без встановлення програм.',
      },
      ru: {
        title: 'Онлайн фоторедактор бесплатно — Редактор фото и PSD в браузере | KRAY DIGITAL',
        description: 'Полноценный онлайн-фоторедактор со слоями, фильтрами, масками и поддержкой PSD прямо в браузере без установки программ.',
      },
      en: {
        title: 'Free Online Photo Editor — Edit Photos & PSD in Browser | KRAY DIGITAL',
        description: 'Full-featured online photo editor with layers, filters, masks, and PSD support right in your browser.',
      },
    },
  },
  {
    slug: 'password-generator',
    meta: {
      uk: {
        title: 'Генератор надійних паролів онлайн — Створити складний пароль безкоштовно | KRAY DIGITAL',
        description: 'Криптостійкий генератор паролів та фраз у браузері. Гнучкі налаштування довжини, символів та перевірка надійності.',
      },
      ru: {
        title: 'Генератор надёжных паролей онлайн — Создать сложный пароль бесплатно | KRAY DIGITAL',
        description: 'Криптостойкий генератор паролей и парольных фраз в браузере. Гибкая настройка длины, символов и оценка сложности.',
      },
      en: {
        title: 'Secure Password Generator Online — Create Strong Random Passwords | KRAY DIGITAL',
        description: 'Cryptographically secure password and passphrase generator in your browser with customizable length and strength meter.',
      },
    },
  },
  {
    slug: 'generator-gif',
    meta: {
      uk: {
        title: 'Генератор відео в GIF онлайн (до 30 сек) — MP4, WebM, MOV у GIF | KRAY DIGITAL',
        description: 'Безкоштовний конвертер відео MP4, WebM та MOV в анімований GIF прямо у браузері з налаштуванням FPS, обрізки та розміру.',
      },
      ru: {
        title: 'Генератор видео в GIF онлайн (до 30 сек) — MP4, WebM, MOV в GIF | KRAY DIGITAL',
        description: 'Бесплатный конвертер видео MP4, WebM и MOV в анимированный GIF прямо в браузере с настройкой FPS, обрезки и размера.',
      },
      en: {
        title: 'Video to GIF Generator Online (Max 30s) — Convert MP4, WebM, MOV to GIF | KRAY DIGITAL',
        description: 'Free browser-based MP4, WebM and MOV to animated GIF converter with FPS, trim, and resolution controls.',
      },
    },
  },
  {
    slug: 'pdf-to-jpg',
    meta: {
      uk: {
        title: 'Конвертер PDF у JPG та PNG онлайн безкоштовно — 100% у браузері | KRAY DIGITAL',
        description: 'Миттєве перетворення сторінок PDF у якісні зображення JPG та PNG з вибором DPI та завантаженням ZIP-архівом.',
      },
      ru: {
        title: 'Конвертер PDF в JPG и PNG онлайн бесплатно — Без загрузки на сервер | KRAY DIGITAL',
        description: 'Мгновенное преобразование страниц PDF в качественные изображения JPG и PNG с выбором DPI и выгрузкой ZIP-архивом.',
      },
      en: {
        title: 'Free PDF to JPG & PNG Converter Online — 100% Client-Side | KRAY DIGITAL',
        description: 'Convert PDF pages to high-quality JPG and PNG images locally in your browser with DPI control and ZIP export.',
      },
    },
  },
  {
    slug: 'qr-generator',
    meta: {
      uk: {
        title: 'Генератор QR-кодів онлайн безкоштовно — PNG та SVG без реєстрації | KRAY DIGITAL',
        description: 'Створюйте статичні QR-коди для сайтів, Wi-Fi, Telegram та тексту у форматах PNG і векторному SVG.',
      },
      ru: {
        title: 'Генератор QR-кодов онлайн бесплатно — PNG и SVG без регистрации | KRAY DIGITAL',
        description: 'Создавайте статические QR-коды для сайтов, Wi-Fi, Telegram и текста в форматах PNG и векторном SVG.',
      },
      en: {
        title: 'Free Online QR Code Generator — PNG & Vector SVG | KRAY DIGITAL',
        description: 'Generate static QR codes for URLs, Wi-Fi, Telegram, and text in crisp PNG and vector SVG formats.',
      },
    },
  },
  {
    slug: 'favicon-generator',
    meta: {
      uk: {
        title: 'Генератор Favicon онлайн безкоштовно — ICO, PNG, Apple Touch Icon | KRAY DIGITAL',
        description: 'Повний комплект іконок для сайту (favicon.ico, 16x16, 32x32, Apple Touch Icon 180px, Android Chrome, site.webmanifest) у ZIP.',
      },
      ru: {
        title: 'Генератор Favicon онлайн бесплатно — ICO, PNG, Apple Touch Icon | KRAY DIGITAL',
        description: 'Полный комплект иконок для сайта (favicon.ico, 16x16, 32x32, Apple Touch Icon 180px, Android Chrome, site.webmanifest) в ZIP.',
      },
      en: {
        title: 'Free Favicon Generator Online — ICO, PNG, Apple Touch Icon | KRAY DIGITAL',
        description: 'Generate a complete website favicon package (favicon.ico, PNGs, Apple Touch Icon, Android Chrome, site.webmanifest) as a ZIP.',
      },
    },
  },
  {
    slug: 'code-online',
    meta: {
      uk: {
        title: 'Онлайн редактор коду HTML, CSS, JS з Emmet та підсвіткою тегів | KRAY DIGITAL',
        description: 'Безкоштовний онлайн редактор коду HTML, CSS та JavaScript з підсвіткою синтаксису і парних тегів, Emmet (Tab), перенесенням рядків, живим переглядом та консоллю.',
      },
      ru: {
        title: 'Онлайн редактор кода HTML, CSS, JS с Emmet и подсветкой тегов | KRAY DIGITAL',
        description: 'Бесплатный онлайн редактор кода HTML, CSS и JavaScript с подсветкой синтаксиса и парных тегов, Emmet (Tab), переносом строк, живым превью и консолью.',
      },
      en: {
        title: 'Online HTML, CSS, JS Code Editor with Emmet & Tag Highlighting | KRAY DIGITAL',
        description: 'Free online HTML, CSS and JavaScript code editor with syntax & matching tag highlighting, Emmet (Tab), word wrap, live preview, console and HTML export.',
      },
    },
  },
  {
    slug: 'timer-generator',
    meta: {
      uk: {
        title: 'Генератор таймера зворотного відліку для сайту онлайн | KRAY DIGITAL',
        description: 'Створіть адаптивний HTML/JS таймер зворотного відліку для сайту чи лендінгу за 1 хвилину. Режими до дати та вічнозелений, теми оформлення, готовий код.',
      },
      ru: {
        title: 'Генератор таймера обратного отсчета для сайта онлайн | KRAY DIGITAL',
        description: 'Создайте адаптивный HTML/JS таймер обратного отсчета для сайта или лендинга за 1 минуту. Режимы до даты и вечнозеленый, темы оформления, готовый код.',
      },
      en: {
        title: 'Online Website Countdown Timer Generator (HTML/JS) | KRAY DIGITAL',
        description: 'Create a responsive HTML/JS countdown timer for your website or landing page in 1 minute. Target date and evergreen modes, visual themes, ready-to-embed code.',
      },
    },
  },
  {
    slug: 'logo-generator',
    meta: {
      uk: {
        title: 'Генератор логотипів онлайн безкоштовно — SVG та PNG | KRAY DIGITAL',
        description: 'Створіть професійний логотип онлайн за 1 хвилину. Векторні іконки, шрифти, градієнти, мокапи візитки та шапки сайту, експорт у SVG та PNG без водяних знаків.',
      },
      ru: {
        title: 'Генератор логотипов онлайн бесплатно — SVG и PNG | KRAY DIGITAL',
        description: 'Создайте профессиональный логотип онлайн за 1 минуту. Векторные иконки, шрифты, градиенты, мокапы визитки и шапки сайта, экспорт в SVG и PNG без водяных знаков.',
      },
      en: {
        title: 'Free Online Logo Maker & SVG/PNG Generator | KRAY DIGITAL',
        description: 'Create a modern logo for your website, brand, or startup in 1 minute. Vector icons, gradients, live mockups, and instant watermark-free SVG & PNG export.',
      },
    },
  },
  {
    slug: 'url-shortener',
    meta: {
      uk: {
        title: 'Скорочувач посилань та кодувальник URL онлайн (UTM, Base64) | KRAY DIGITAL',
        description: 'Безкоштовний онлайн скорочувач посилань зі статистикою переходів та власним аліасом, кодувальник URL (Percent-encoding, Base64), UTM-генератор і парсер параметрів.',
      },
      ru: {
        title: 'Сокращатель ссылок и кодировщик URL онлайн (UTM, Base64) | KRAY DIGITAL',
        description: 'Бесплатный онлайн сокращатель ссылок со статистикой переходов и своим алиасом, кодировщик URL (Percent-encoding, Base64), UTM-генератор и парсер параметров.',
      },
      en: {
        title: 'Online URL Shortener & Link Encoder (UTM, Base64) | KRAY DIGITAL',
        description: 'Free online URL shortener with custom aliases and click stats, URL/Base64 encoder-decoder, UTM tag builder, and query parameter parser.',
      },
    },
  },
  {
    slug: 'text-cleaner',
    meta: {
      uk: {
        title: 'Очищувач тексту від ШІ: видалення невидимих символів та зайвих пробілів онлайн | KRAY DIGITAL',
        description: 'Безкоштовний онлайн інструмент для очищення тексту після ChatGPT, Claude та Gemini. Видаляє невидимі символи (ZWSP, NNBSP, NBSP, BOM, м’які переноси), зайві пробіли та переноси рядків.',
      },
      ru: {
        title: 'Очиститель текста после ИИ: удаление невидимых символов и лишних пробелов онлайн | KRAY DIGITAL',
        description: 'Бесплатный онлайн инструмент для очистки текста после ChatGPT, Claude и Gemini. Удаляет невидимые символы (ZWSP, NNBSP, NBSP, BOM, мягкие переносы), лишние пробелы и переносы строк.',
      },
      en: {
        title: 'AI Text Cleaner: Remove Invisible Characters & Extra Spaces Online | KRAY DIGITAL',
        description: 'Free online AI text cleaner for ChatGPT, Claude, and Gemini outputs. Strips invisible Unicode watermarks (ZWSP, NNBSP, NBSP, BOM), extra spaces, and blank lines locally in your browser.',
      },
    },
  },
  {
    slug: 'site-audit',
    meta: {
      uk: {
        title: 'Аналіз сайту онлайн — аудит SEO, швидкості та безпеки (1–100) | KRAY DIGITAL',
        description: 'Безкоштовний онлайн аудит сайту за ключовими критеріями: SEO, швидкість і код, безпека HTTPS, мобільність і доступність. Оцінка від 1 до 100 та рекомендації.',
      },
      ru: {
        title: 'Анализ сайта онлайн — аудит SEO, скорости и безопасности (1–100) | KRAY DIGITAL',
        description: 'Бесплатный онлайн аудит сайта по ключевым критериям: SEO, скорость и код, безопасность HTTPS, мобильность и доступность. Оценка от 1 до 100 и рекомендации.',
      },
      en: {
        title: 'Online Website Audit — SEO, Speed & Security Score (1–100) | KRAY DIGITAL',
        description: 'Free online website audit across 33 technical criteria: SEO, speed & code, HTTPS security, mobile UX, and accessibility. Get a 1–100 score and actionable fixes.',
      },
    },
  },
  {
    slug: 'metal-calculator',
    meta: {
      uk: {
        title: 'Калькулятор ваги металопрокату онлайн — розрахунок маси',
        description: 'Безкоштовний онлайн калькулятор ваги металопрокату: кутник, лист (гладкий, рифлений, ПВЛ), труба кругла та ВГП (ДУ), профільна труба, круг, квадрат, шестигранник, швелер (ГОСТ, UPE, UPN), двотавр (ГОСТ, IPE, IPN, HEA, HEB, HEM) та арматура.',
      },
      ru: {
        title: 'Калькулятор веса металлопроката онлайн — расчёт массы',
        description: 'Бесплатный онлайн калькулятор веса металлопроката: уголок, лист (гладкий, рифлёный, ПВЛ), труба круглая и ВГП (ДУ), профильная труба, круг, квадрат, шестигранник, швеллер (ГОСТ, UPE, UPN), двутавр (ГОСТ, IPE, IPN, HEA, HEB, HEM) и арматура.',
      },
      en: {
        title: 'Online Metal Weight Calculator — Mass, Length & Cost',
        description: 'Free online rolled metal weight calculator: angle, sheet (plain, checkered, expanded), round & DN pipe, square/rectangular tube, round/square/hex bar, channel (GOST, UPE, UPN), I-beam (GOST, IPE, IPN, HEA, HEB, HEM), and rebar.',
      },
    },
  },
  {
    slug: 'delivery-calculator',
    meta: {
      uk: {
        title: 'Калькулятор доставки вантажів і трекінг посилок онлайн',
        description: 'Онлайн калькулятор вартості доставки вантажів по Україні та за кордон: легкова, 1.5 т, 3 т, 5 т, 7 т, 10 т, 20 т. Живі ціни на пальне (А-95, ДП, газ), курс НБУ, розрахунок відстані по карті, міжнародні тарифи та відстеження посилок.',
      },
      ru: {
        title: 'Калькулятор доставки грузов и трекинг посылок онлайн',
        description: 'Онлайн калькулятор стоимости доставки грузов по Украине и за рубеж: легковая, 1.5 т, 3 т, 5 т, 7 т, 10 т, 20 т. Живые цены на топливо (А-95, ДТ, газ), курс НБУ, расчёт расстояния по карте, международные тарифы и отслеживание посылок.',
      },
      en: {
        title: 'Freight Delivery Cost Calculator & Parcel Tracker Online',
        description: 'Free online delivery & freight calculator for passenger car, 1.5t, 3t, 5t, 7t, 10t, and 20t trucks. Live fuel prices, NBU FX rates, road route map, international tariffs, and multi-carrier parcel tracking.',
      },
    },
  },
  {
    slug: 'doc-generator',
    ukOnly: true,
    meta: {
      uk: {
        title: 'Генератор бухгалтерських бланків і накладних онлайн (PDF) | KRAY DIGITAL',
        description: 'Безкоштовний онлайн генератор бухгалтерських документів України: рахунок-фактура, видаткова накладна, ТТН, акт виконаних робіт, фірмовий бланк листа, комерційна пропозиція, складський облік, інвентаризація, довіреність, ПКО (КО-1) та ВКО (КО-2). Логотип, печатка, підпис, сума прописом, експорт у PDF.',
      },
      ru: {
        title: 'Генератор бухгалтерських бланків і накладних онлайн (PDF) | KRAY DIGITAL',
        description: 'Безкоштовний онлайн генератор бухгалтерських документів України.',
      },
      en: {
        title: 'Генератор бухгалтерських бланків і накладних онлайн (PDF) | KRAY DIGITAL',
        description: 'Free Ukrainian accounting document generator (UA language only).',
      },
    },
  },
  {
    slug: 'cabinet',
    meta: {
      uk: {
        title: 'Особистий кабінет | KRAY DIGITAL',
        description: 'Особистий кабінет KRAY DIGITAL: синхронізація регіону карти тривог, черги світла, історія аудитів сайтів та статус ваших заявок.',
      },
      ru: {
        title: 'Личный кабинет | KRAY DIGITAL',
        description: 'Личный кабинет KRAY DIGITAL: синхронизация региона карты тревог, очереди света, история аудитов сайтов и статус ваших заявок.',
      },
      en: {
        title: 'Personal Account | KRAY DIGITAL',
        description: 'KRAY DIGITAL personal account: sync alert map region, power outage queue, website audit history, and project requests.',
      },
    },
  },
];

for (const tool of TOOL_PAGES) {
  const srcPath = path.join(rootDir, 'public', tool.slug, 'index.html');
  if (!fs.existsSync(srcPath)) continue;
  const rawHtml = fs.readFileSync(srcPath, 'utf-8');

  const toolHreflangs = tool.ukOnly
    ? ''
    : [
        `<link rel="alternate" hreflang="uk" href="https://kraydigital.com/${tool.slug}/" />`,
        `<link rel="alternate" hreflang="ru" href="https://kraydigital.com/ru/${tool.slug}/" />`,
        `<link rel="alternate" hreflang="en" href="https://kraydigital.com/en/${tool.slug}/" />`,
        `<link rel="alternate" hreflang="x-default" href="https://kraydigital.com/${tool.slug}/" />`,
      ].join('\n  ');

  const variants: { lang: Lang; outRel: string; canonicalUrl: string; rewriteAssets: boolean }[] = tool.ukOnly
    ? [
        {
          lang: 'uk',
          outRel: path.join(tool.slug, 'index.html'),
          canonicalUrl: `https://kraydigital.com/${tool.slug}/`,
          rewriteAssets: false,
        },
      ]
    : [
        {
          lang: 'uk',
          outRel: path.join(tool.slug, 'index.html'),
          canonicalUrl: `https://kraydigital.com/${tool.slug}/`,
          rewriteAssets: false,
        },
        {
          lang: 'ru',
          outRel: path.join('ru', tool.slug, 'index.html'),
          canonicalUrl: `https://kraydigital.com/ru/${tool.slug}/`,
          rewriteAssets: true,
        },
        {
          lang: 'en',
          outRel: path.join('en', tool.slug, 'index.html'),
          canonicalUrl: `https://kraydigital.com/en/${tool.slug}/`,
          rewriteAssets: true,
        },
      ];

  for (const v of variants) {
    const seo = tool.meta[v.lang];
    let outHtml = rawHtml
      .replace(/<html\b([^>]*)\blang=["'][^"']*["']/i, `<html$1lang="${v.lang}"`)
      .replace(/<title>[\s\S]*?<\/title>/i, `<title>${seo.title}</title>`)
      .replace(
        /<meta\s+name=["']description["']\s+content=["'][^"']*["']\s*\/?>/i,
        `<meta name="description" content="${seo.description}" />`,
      )
      .replace(
        /<meta\s+property=["']og:title["']\s+content=["'][^"']*["']\s*\/?>/i,
        `<meta property="og:title" content="${seo.title}" />`,
      )
      .replace(
        /<meta\s+property=["']og:description["']\s+content=["'][^"']*["']\s*\/?>/i,
        `<meta property="og:description" content="${seo.description}" />`,
      )
      .replace(
        /<meta\s+property=["']og:url["']\s+content=["'][^"']*["']\s*\/?>/i,
        `<meta property="og:url" content="${v.canonicalUrl}" />`,
      );

    if (/<link\s+rel=["']canonical["']/i.test(outHtml)) {
      outHtml = outHtml.replace(
        /<link\s+rel=["']canonical["']\s+href=["'][^"']*["']\s*\/?>/i,
        toolHreflangs
          ? `<link rel="canonical" href="${v.canonicalUrl}" />\n  ${toolHreflangs}`
          : `<link rel="canonical" href="${v.canonicalUrl}" />`,
      );
    } else {
      outHtml = outHtml.replace(
        /<\/head>/i,
        toolHreflangs
          ? `  <link rel="canonical" href="${v.canonicalUrl}" />\n  ${toolHreflangs}\n</head>`
          : `  <link rel="canonical" href="${v.canonicalUrl}" />\n</head>`,
      );
    }

function replaceInnerById(html: string, id: string, newContent: string): string {
  const idMatch = new RegExp(`<([a-z0-9]+)\\b[^>]*\\bid=["']${id}["'][^>]*>`, 'i').exec(html);
  if (!idMatch) return html;
  const tagName = idMatch[1].toLowerCase();
  const contentStart = idMatch.index + idMatch[0].length;
  const tagRe = new RegExp(`<(\\/)?${tagName}\\b[^>]*>`, 'gi');
  tagRe.lastIndex = contentStart;
  let depth = 1;
  let m: RegExpExecArray | null;
  while ((m = tagRe.exec(html)) !== null) {
    if (m[1]) {
      depth--;
      if (depth === 0) {
        return html.slice(0, contentStart) + newContent + html.slice(m.index);
      }
    } else if (!m[0].endsWith('/>')) {
      depth++;
    }
  }
  return html;
}

function applyStaticToolI18n(html: string, slug: string, lang: 'ru' | 'en'): string {
  const appPath = path.join(rootDir, 'public', slug, 'app.js');
  if (!fs.existsSync(appPath)) return html;
  const src = fs.readFileSync(appPath, 'utf-8');
  const startMatch = /(?:const|let|var)\s+I18N\s*=\s*\{/.exec(src);
  if (!startMatch) return html;
  const objStart = startMatch.index + startMatch[0].length - 1;
  let depth = 0;
  let inStr: string | null = null;
  let escaped = false;
  let objEnd = -1;
  for (let i = objStart; i < src.length; i++) {
    const ch = src[i];
    if (inStr) {
      if (escaped) { escaped = false; continue; }
      if (ch === '\\') { escaped = true; continue; }
      if (ch === inStr) inStr = null;
      continue;
    }
    if (ch === "'" || ch === '"' || ch === '`') { inStr = ch; continue; }
    if (ch === '{') depth++;
    else if (ch === '}') {
      depth--;
      if (depth === 0) { objEnd = i + 1; break; }
    }
  }
  if (objEnd === -1) return html;
  let dict: Record<string, string> | undefined;
  try {
    const i18nObj = new Function(`return (${src.slice(objStart, objEnd)})`)();
    dict = i18nObj?.[lang];
  } catch {
    return html;
  }
  if (!dict) return html;

  let out = html;
  // Pattern 1: setText/setHtml/st/sh('elId', dict|T|t.key)
  const callRe = /(?:setText|setHtml|st|sh)\(\s*['"]([^'"]+)['"]\s*,\s*(?:dict|T|t)\.([a-zA-Z0-9_]+)\s*\)/g;
  let cm: RegExpExecArray | null;
  while ((cm = callRe.exec(src)) !== null) {
    const [, elId, dictKey] = cm;
    const val = dict[dictKey];
    if (typeof val === 'string' && val.length > 0) {
      out = replaceInnerById(out, elId, val);
    }
  }
  // Pattern 2: map object like { i18nTitle: 'title', i18nSubtitle: 'subtitle', ... }
  const mapRe = /\b(i18n[A-Za-z0-9_]*)\s*:\s*['"]([a-zA-Z0-9_]+)['"]/g;
  let mm: RegExpExecArray | null;
  while ((mm = mapRe.exec(src)) !== null) {
    const [, elId, dictKey] = mm;
    const val = dict[dictKey];
    if (typeof val === 'string' && val.length > 0) {
      out = replaceInnerById(out, elId, val);
    }
  }
  // Pattern 3: direct element-ID keys inside I18N[lang] (e.g. timer-generator, logo-generator, url-shortener)
  for (const [k, val] of Object.entries(dict)) {
    if (typeof val === 'string' && val.length > 0 && /^(?:i18n|th|btn|lbl|tab|faq|seo|hero|prov)[A-Z]/.test(k)) {
      out = replaceInnerById(out, k, val);
    }
  }
  return out;
}

const LOCALIZED_TOOL_FAQ: Record<string, Partial<Record<'ru' | 'en', { q: string; a: string }[]>>> = {
  'svitlo-dnipro': {
    ru: [
      { q: 'Как узнать свою очередь и номер подгруппы отключений света в Днепре?', a: 'Воспользуйтесь формой поиска вверху страницы: выберите город (Днепр, Кривой Рог и др.), введите название улицы и номер дома. Сервис мгновенно определит вашу подгруппу ДТЭК или ЦЭК (от 1.1 до 18.1) и сохранит выбор в браузере.' },
      { q: 'Чем отличаются графики ГПВ от аварийных отключений ГАВ?', a: 'ГПВ (графики почасовых отключений) — это плановое расписание с чёткими часами света. ГАВ (график аварийных отключений) вводится экстренно при авариях или дефиците мощности; во время ГАВ почасовые графики временно не действуют.' },
    ],
    en: [
      { q: 'How do I find my power outage queue and subgroup in Dnipro?', a: 'Use the search bar at the top of the page: select your city (Dnipro, Kryvyi Rih, etc.), type your street name and building number. The tool instantly identifies your DTEK or CEK subgroup (1.1 to 18.1) and saves it locally.' },
      { q: 'What is the difference between hourly schedules (GPV) and emergency outages (GAV)?', a: 'Hourly schedules (GPV) are planned timetables with predictable power-on hours. Emergency outages (GAV) are activated urgently by Ukrenergo during grid deficits or damage, temporarily overriding hourly schedules.' },
    ],
  },
  'site-audit': {
    ru: [
      { q: 'Как бесплатно проверить сайт на SEO и технические ошибки?', a: 'Введите URL сайта в поле проверки — сервис проанализирует HTML-теги (Title, Description, H1), скорость загрузки, заголовки безопасности, битые и внешние ссылки, а также выдаст оценку от 1 до 100.' },
      { q: 'Проверяет ли аудит внешние ссылки и репутацию домена?', a: 'Да. Авторизованные пользователи видят отчёт по внешним ссылкам (dofollow/nofollow, редиректы, 404), проверку кода на ошибки вёрстки и индекс доверия домена.' },
    ],
    en: [
      { q: 'How can I audit my website SEO and technical health for free?', a: 'Enter your website URL to scan HTML meta tags (Title, Description, H1), load speed, security headers, HTML structure issues, and receive an actionable 1–100 score.' },
      { q: 'Does the audit check outbound links and domain trust?', a: 'Yes. Signed-in users get an outbound links report (dofollow/nofollow, redirects, broken links), inline HTML error highlights, and a domain trust rating.' },
    ],
  },
  'metal-calculator': {
    ru: [
      { q: 'Как рассчитать вес металлопроката онлайн?', a: 'Выберите материал (сталь, нержавейка, оцинковка, алюминий и др.), тип профиля, введите размеры в мм и длину в метрах. Калькулятор мгновенно посчитает вес 1 метра, 1 штуки, всей партии, площадь поверхности и стоимость.' },
      { q: 'Можно ли узнать длину металла по известному весу?', a: 'Да. Введите массу в поле «Вес (кг)» — калькулятор автоматически пересчитает общий метраж в метрах.' },
      { q: 'Какие стандарты поддерживаются для швеллера, двутавра и арматуры?', a: 'Используются нормативные табличные веса по ГОСТ 8240-97, UPE, UPN (швеллер), ГОСТ 8239-89, IPE, IPN, HEA, HEB, HEM (двутавр), ГОСТ 3262-75 (трубы ВГП) и ДСТУ 3760:2019 (арматура).' },
    ],
    en: [
      { q: 'How do I calculate rolled metal weight online?', a: 'Pick a metal grade (carbon steel, stainless, galvanized, aluminum, etc.), choose a profile, enter dimensions in mm and length in meters. The calculator outputs weight per meter, per piece, total batch mass, surface area, and cost.' },
      { q: 'Can I calculate metal length from known weight?', a: 'Yes. Enter mass in the Weight (kg) field and the calculator automatically computes total length in meters.' },
      { q: 'Which standards are supported for channels, I-beams, and rebar?', a: 'Theoretical weight tables follow GOST 8240-97, UPE, UPN (channel), GOST 8239-89, IPE, IPN, HEA, HEB, HEM (I-beam), GOST 3262-75 (VGP pipes), and DSTU 3760:2019 (rebar).' },
    ],
  },
  'delivery-calculator': {
    ru: [
      { q: 'Как рассчитывается стоимость доставки груза?', a: 'Стоимость складывается из расходов на топливо (расстояние × расход на 100 км × актуальная цена топлива), амортизации и работы водителя (ставка за км), подачи авто, дополнительных услуг и наценки. Все параметры можно менять вручную.' },
      { q: 'Обновляются ли автоматически цены на топливо и курс валют?', a: 'Да. Средние цены на бензин А-95, дизель и автогаз в Украине подтягиваются с Minfin UA, а официальный курс EUR, USD и PLN — напрямую из API НБУ. Любую цену можно переопределить вручную.' },
      { q: 'Какие службы поддерживает отслеживание посылок?', a: 'Трекинг автоматически определяет формат номера для Новой Почты, Укрпочты, Meest, DHL, UPS, FedEx, AliExpress/Cainiao, InPost и международного формата S10, сохраняет историю локально в браузере и открывает официальную страницу проверки в один клик.' },
    ],
    en: [
      { q: 'How is the freight delivery cost calculated?', a: 'Total cost combines fuel expense (distance × consumption per 100 km × live fuel price), driver/wear rate per km, dispatch fee, extra services, and margin. Every parameter is editable manually.' },
      { q: 'Do fuel prices and currency exchange rates update automatically?', a: 'Yes. Average A-95 gasoline, diesel, and LPG prices in Ukraine load from Minfin UA, while official EUR, USD, and PLN rates come directly from the NBU API. Any rate can be overridden manually.' },
      { q: 'Which carriers are supported by parcel tracking?', a: 'The tracker auto-detects Nova Poshta, Ukrposhta, Meest, DHL, UPS, FedEx, AliExpress/Cainiao, InPost, and international S10 formats, saves history locally in your browser, and opens official tracking links in one click.' },
    ],
  },
};

function localizeToolJsonLd(html: string, slug: string, lang: 'ru' | 'en', title: string, desc: string, canonicalUrl: string): string {
  return html.replace(/<script\s+type=["']application\/ld\+json["']>([\s\S]*?)<\/script>/gi, (full, body) => {
    try {
      const data = JSON.parse(body);
      const fixNode = (node: any) => {
        if (!node || typeof node !== 'object') return;
        const type = node['@type'];
        if (type === 'WebApplication' || type === 'WebPage' || type === 'WebSite') {
          node.name = title;
          node.description = desc;
          if (type === 'WebApplication' || type === 'WebPage') node.url = canonicalUrl;
          if (node['@id'] && typeof node['@id'] === 'string' && type === 'WebPage') {
            node['@id'] = `${canonicalUrl}#webpage`;
          }
          if (typeof node.inLanguage === 'string') node.inLanguage = lang;
        }
        if (type === 'FAQPage' && LOCALIZED_TOOL_FAQ[slug]?.[lang]) {
          node.mainEntity = LOCALIZED_TOOL_FAQ[slug][lang]!.map((qa) => ({
            '@type': 'Question',
            name: qa.q,
            acceptedAnswer: { '@type': 'Answer', text: qa.a },
          }));
        }
      };
      if (Array.isArray(data['@graph'])) data['@graph'].forEach(fixNode);
      else fixNode(data);
      return `<script type="application/ld+json">\n${JSON.stringify(data, null, 2)}\n</script>`;
    } catch {
      return full;
    }
  });
}

    if (v.rewriteAssets) {
      outHtml = outHtml
        .replace(/(href|src)=["']\.\//gi, `$1="/${tool.slug}/`)
        .replace(
          new RegExp(`<base\\s+href=["']\\/${tool.slug}\\/["']\\s*\\/?>`, 'i'),
          `<base href="/${v.lang}/${tool.slug}/">`,
        );
    }

    if (tool.slug !== 'karta-trevog' && tool.slug !== 'svitlo-dnipro' && (v.lang === 'ru' || v.lang === 'en')) {
      outHtml = applyStaticToolI18n(outHtml, tool.slug, v.lang);
      outHtml = localizeToolJsonLd(outHtml, tool.slug, v.lang, seo.title, seo.description, v.canonicalUrl);
    }
    if (tool.slug === 'svitlo-dnipro' && (v.lang === 'ru' || v.lang === 'en')) {
      const h1Text = v.lang === 'ru'
        ? 'График отключений света: Днепр и Днепропетровская область'
        : 'Power Outage Schedule: Dnipro & Dnipropetrovsk Region';
      outHtml = outHtml.replace(/<h1([^>]*)>[\s\S]*?<\/h1>/i, `<h1$1>${h1Text}</h1>`);
      outHtml = localizeToolJsonLd(outHtml, tool.slug, v.lang, seo.title, seo.description, v.canonicalUrl);
    }

    if (tool.slug === 'karta-trevog' && (v.lang === 'ru' || v.lang === 'en')) {
      const isRu = v.lang === 'ru';
      const h1Text = isRu
        ? 'Карта воздушных тревог Украины онлайн — мониторинг в реальном времени'
        : 'Ukraine Air Raid Alerts Map Live — Real-Time Monitoring';
      const subText = isRu
        ? 'Порайонные статусы (красный / жёлтый / зелёный), цели со шлейфом и пусками РФ, линия фронта DeepStateMap, линейка дальности, OLED ночной режим, мини-карта (PiP) и аналитика длительности тревог.'
        : 'District-level statuses (red / yellow / green), targets with contrails & RF launch sites, live DeepStateMap frontline, range ruler, OLED night mode, draggable PiP mini-map, and alert duration analytics.';
      const faqSchema = isRu
        ? [
            {
              '@type': 'Question',
              name: 'Что означают красная, жёлтая и зелёная зоны на карте тревог Украины?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Красная зона означает активную воздушную тревогу по всей области. Жёлтая зона — частичную тревогу в отдельных районах области. Зелёная зона — тревоги нет.',
              },
            },
            {
              '@type': 'Question',
              name: 'Как часто обновляется онлайн карта тревог?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Данные на карте обновляются автоматически каждые 20 секунд с учётом порайонного статуса по всей Украине.',
              },
            },
            {
              '@type': 'Question',
              name: 'Как включить голосовое оповещение и региональный чат тревог?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Нажмите иконку рупора в правом верхнем углу карты для голосового оповещения тревоги в вашем регионе, а для открытия живого Telegram-чата тревог нажмите круглую кнопку-радар справа внизу.',
              },
            },
            {
              '@type': 'Question',
              name: 'Откуда берутся направления ракет, БПЛА и линия фронта DeepStateMap?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Ориентировочные направления ракет, БПЛА и КАБов формируются по официальным сводкам Воздушных Сил ВСУ (@kpszsu), а линия фронта синхронизируется с данными проекта DeepStateMap.',
              },
            },
          ]
        : [
            {
              '@type': 'Question',
              name: 'What do the red, yellow, and green zones mean on the Ukraine alerts map?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Red indicates an active air raid alert across the entire region. Yellow means partial alert in specific districts only. Green means no active alert.',
              },
            },
            {
              '@type': 'Question',
              name: 'How often is the live alerts map updated?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Map data updates automatically every 20 seconds with district-level precision across all regions of Ukraine.',
              },
            },
            {
              '@type': 'Question',
              name: 'How do I enable voice alerts and the regional alert chat?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Click the megaphone icon in the top-right corner of the map for voice siren alerts, and click the round radar button in the bottom-right corner to open the live regional Telegram alert chat.',
              },
            },
            {
              '@type': 'Question',
              name: 'Where do missile/UAV directions and the DeepStateMap frontline come from?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Approximate missile, UAV, and KAB trajectories are parsed from official Ukrainian Air Force updates (@kpszsu), while the frontline layer syncs with DeepStateMap.',
              },
            },
          ];

      const seoBlockHtml = isRu
        ? `<article class="seo-article-card" id="seoArticleCard">
        <h2 id="i18nSeoH2">Онлайн карта воздушных тревог Украины сейчас: зоны, угрозы и региональный чат</h2>
        <p id="i18nSeoP1">Оперативная <strong>карта воздушных тревог Украины онлайн</strong> показывает актуальную обстановку во всех 24 областях, г. Киеве, г. Севастополе и АР Крым с порайонной детализацией, полноэкранным режимом, линией фронта DeepStateMap и автоматическим подключением Telegram-чатов тревог вашего региона со звуковыми оповещениями.</p>
        <div class="seo-columns">
          <div class="seo-col">
            <h3 id="i18nSeoC1Title">🔴 Красная зона — тревога в области или районе</h3>
            <p id="i18nSeoC1Text">Обозначает области и отдельные районы, где сейчас активирован сигнал воздушной тревоги. При таком статусе необходимо немедленно пройти в ближайшее укрытие и соблюдать правило «двух стен».</p>
          </div>
          <div class="seo-col">
            <h3 id="i18nSeoC2Title">🟡 Жёлтая граница — частичная тревога в области</h3>
            <p id="i18nSeoC2Text">Отображает области, где опасность объявлена не по всей территории, а точечно — активные районы подсвечиваются красным, а остальные районы остаются зелёными.</p>
          </div>
          <div class="seo-col">
            <h3 id="i18nSeoC3Title">💬 Радар-чат и воздушные цели</h3>
            <p id="i18nSeoC3Text">Стрелки ракет и БПЛА обновляются на основе открытых предупреждений @kpszsu, а круглый радар-виджет справа определяет ваш регион по геолокации и транслирует свежие сообщения местных каналов.</p>
          </div>
        </div>
        <div class="seo-guide-block">
          <h3>Как пользоваться онлайн-картой тревог и аналитикой</h3>
          <p>Инструмент объединяет интерактивную карту Украины с порайонной детализацией, мониторинг воздушных целей и историческую статистику атак. Под картой расположена панель быстрых переключателей: вы можете отдельно включать или скрывать ракеты и БПЛА, слой линии фронта DeepStateMap и краткосрочный прогноз угрозы по областям.</p>
          <p>В правом верхнем углу карты доступна кнопка голосового оповещения (сирена) для выбранного региона и полноэкранный режим. Ниже на странице работает интерактивный график воздушных целей с почасовой динамикой, разбивкой по типам угроз (шахеды, реактивные БПЛА, баллистика, крылатые ракеты, КАБы) и фильтром по любой области или периоду.</p>
        </div>
        <section class="seo-faq-block" aria-label="Частые вопросы">
          <h3>Частые вопросы (FAQ)</h3>
          <div class="seo-faq-list">
            ${faqSchema.map((q, qi) => `<details class="seo-faq-item"${qi === 0 ? ' open' : ''}><summary>${q.name}</summary><p>${q.acceptedAnswer.text}</p></details>`).join('\n            ')}
          </div>
        </section>
        <div class="seo-links-row">
          <span id="i18nSeoLinksLabel">Полезные сервисы:</span>
          <a href="/ru/svitlo-dnipro/" id="i18nSeoLinkOutages">График отключений света Днепр и область</a>
          <a href="/ru/">Разработка сайтов и веб-сервисов (KRAY DIGITAL)</a>
          <a href="/ru/konvertor-webp/">Конвертер изображений в WebP онлайн</a>
        </div>
      </article>`
        : `<article class="seo-article-card" id="seoArticleCard">
        <h2 id="i18nSeoH2">Ukraine Air Raid Alerts Map Live: Zones, Threats & Regional Chat</h2>
        <p id="i18nSeoP1">The live <strong>Ukraine air raid alerts map</strong> shows real-time status across all 24 oblasts, Kyiv, Sevastopol, and AR Crimea with district-level breakdown, fullscreen mode, the DeepStateMap frontline, and automated regional Telegram alert feeds with sound notifications.</p>
        <div class="seo-columns">
          <div class="seo-col">
            <h3 id="i18nSeoC1Title">🔴 Red Zone — Region or District Alert</h3>
            <p id="i18nSeoC1Text">Indicates regions and individual districts with an active air raid siren. Proceed to the nearest shelter immediately and follow safety guidelines.</p>
          </div>
          <div class="seo-col">
            <h3 id="i18nSeoC2Title">🟡 Yellow Border — Partial Alert</h3>
            <p id="i18nSeoC2Text">Indicates regions where the alert is localized to specific districts — active districts are highlighted in red while safe districts remain green.</p>
          </div>
          <div class="seo-col">
            <h3 id="i18nSeoC3Title">💬 Radar Chat & Air Threats</h3>
            <p id="i18nSeoC3Text">Missile and UAV arrows update from public @kpszsu alerts, and the round radar widget on the bottom right detects your region to stream live local updates.</p>
          </div>
        </div>
        <div class="seo-guide-block">
          <h3>How to Use the Live Alerts Map & Analytics</h3>
          <p>This tool combines a district-level interactive map of Ukraine, live aerial threat tracking, and historical attack analytics. Use the legend bar below the map to toggle missiles/UAVs, the DeepStateMap frontline layer, and short-term regional threat forecasts.</p>
          <p>In the top-right corner of the map, you can enable voice alert sirens for your region or switch to fullscreen mode. Below the map, interactive charts display hourly aerial activity, breakdown by threat type (Shahed, jet UAV, ballistic, cruise missiles, KAB), and filters by region or date range.</p>
        </div>
        <section class="seo-faq-block" aria-label="Frequently Asked Questions">
          <h3>Frequently Asked Questions (FAQ)</h3>
          <div class="seo-faq-list">
            ${faqSchema.map((q, qi) => `<details class="seo-faq-item"${qi === 0 ? ' open' : ''}><summary>${q.name}</summary><p>${q.acceptedAnswer.text}</p></details>`).join('\n            ')}
          </div>
        </section>
        <div class="seo-links-row">
          <span id="i18nSeoLinksLabel">Useful services:</span>
          <a href="/en/svitlo-dnipro/" id="i18nSeoLinkOutages">Dnipro Power Outage Schedule</a>
          <a href="/en/">Web Development & Custom Apps (KRAY DIGITAL)</a>
          <a href="/en/konvertor-webp/">Online Image to WebP Converter</a>
        </div>
      </article>`;

      outHtml = outHtml
        .replace(/<h1 id="i18nTitle">[\s\S]*?<\/h1>/i, `<h1 id="i18nTitle">${h1Text}</h1>`)
        .replace(/<p class="hero-subtitle" id="i18nSubtitle">[\s\S]*?<\/p>/i, `<p class="hero-subtitle" id="i18nSubtitle">${subText}</p>`)
        .replace(/"mainEntity":\s*\[[\s\S]*?\](?=\s*\}\s*\]\s*\})/i, `"mainEntity": ${JSON.stringify(faqSchema, null, 2)}`)
        .replace(/<article class="seo-article-card" id="seoArticleCard">[\s\S]*?<\/article>/i, seoBlockHtml);
      outHtml = localizeToolJsonLd(outHtml, tool.slug, v.lang, seo.title, seo.description, v.canonicalUrl);
    }

    // Keep only the matching language SEO/FAQ block per language URL
    if (outHtml.includes('class="seo-lang-block"')) {
      const targetDataLang = v.lang === 'uk' ? 'ua' : v.lang;
      if (targetDataLang !== 'ua') {
        outHtml = outHtml.replace(
          /<!-- UKRAINIAN SEO BLOCK -->[\s\S]*?(?=<!-- RUSSIAN SEO BLOCK -->)/i,
          '',
        );
      }
      if (targetDataLang !== 'ru') {
        outHtml = outHtml.replace(
          /<!-- RUSSIAN SEO BLOCK -->[\s\S]*?(?=<!-- ENGLISH SEO BLOCK -->)/i,
          '',
        );
      }
      if (targetDataLang !== 'en') {
        outHtml = outHtml.replace(
          /<!-- ENGLISH SEO BLOCK -->[\s\S]*?(?=\s*<\/section>\s*<\/div>\s*<\/main>)/i,
          '',
        );
      }
      outHtml = outHtml.replace(
        new RegExp(`<div class="seo-lang-block" data-lang="${targetDataLang}"[^>]*>`, 'i'),
        `<div class="seo-lang-block" data-lang="${targetDataLang}">`,
      );
    }

    if (!outHtml.includes('kray-all-tools-nav')) {
      const toolLinks: { slug: string; uk: string; ru: string; en: string; ukOnly?: boolean }[] = [
        { slug: '', uk: 'Головна KRAY DIGITAL', ru: 'Главная KRAY DIGITAL', en: 'KRAY DIGITAL Home' },
        { slug: 'karta-trevog', uk: 'Карта тривог України', ru: 'Карта тревог Украины', en: 'Ukraine Alerts Map' },
        { slug: 'svitlo-dnipro', uk: 'Графік світла Дніпро', ru: 'График света Днепр', en: 'Dnipro Power Outages' },
        { slug: 'konvertor-webp', uk: 'Конвертер WebP / AVIF', ru: 'Конвертер WebP / AVIF', en: 'WebP / AVIF Converter' },
        { slug: 'photoeditor', uk: 'Фоторедактор онлайн', ru: 'Фоторедактор онлайн', en: 'Online Photo Editor' },
        { slug: 'pdf-to-jpg', uk: 'PDF у JPG', ru: 'PDF в JPG', en: 'PDF to JPG' },
        { slug: 'generator-gif', uk: 'Генератор GIF', ru: 'Генератор GIF', en: 'GIF Maker' },
        { slug: 'password-generator', uk: 'Генератор паролів', ru: 'Генератор паролей', en: 'Password Generator' },
        { slug: 'qr-generator', uk: 'Генератор QR-кодів', ru: 'Генератор QR-кодов', en: 'QR Code Generator' },
        { slug: 'favicon-generator', uk: 'Генератор Favicon', ru: 'Генератор Favicon', en: 'Favicon Generator' },
        { slug: 'code-online', uk: 'Редактор коду онлайн', ru: 'Редактор кода онлайн', en: 'Online Code Editor' },
        { slug: 'timer-generator', uk: 'Таймер / Секундомір', ru: 'Таймер / Секундомер', en: 'Timer & Stopwatch' },
        { slug: 'logo-generator', uk: 'Генератор логотипів', ru: 'Генератор логотипов', en: 'Logo Generator' },
        { slug: 'url-shortener', uk: 'Скорочувач посилань', ru: 'Сокращатель ссылок', en: 'URL Shortener' },
        { slug: 'text-cleaner', uk: 'Очищувач тексту', ru: 'Очиститель текста', en: 'Text Cleaner' },
        { slug: 'site-audit', uk: 'Аналіз сайту (1–100)', ru: 'Анализ сайта (1–100)', en: 'Website Audit' },
        { slug: 'metal-calculator', uk: 'Калькулятор металу', ru: 'Калькулятор металла', en: 'Metal Calculator' },
        { slug: 'delivery-calculator', uk: 'Калькулятор доставки', ru: 'Калькулятор доставки', en: 'Delivery Calculator' },
        { slug: 'doc-generator', uk: 'Генератор бланків (UA)', ru: 'Генератор бланков (UA)', en: 'UA Accounting Docs', ukOnly: true },
      ];
      const navTitle =
        v.lang === 'ru'
          ? 'Все онлайн-сервисы KRAY DIGITAL:'
          : v.lang === 'en'
          ? 'All KRAY DIGITAL Online Tools:'
          : 'Усі онлайн-сервіси KRAY DIGITAL:';
      const prefix = v.lang === 'uk' ? '' : `/${v.lang}`;
      const linksHtml = toolLinks
        .filter((item) => item.slug !== tool.slug)
        .map((item) => {
          const href = item.slug ? `${item.ukOnly ? '' : prefix}/${item.slug}/` : `${prefix}/`;
          const label = item[v.lang];
          return `<a href="${href}" style="color:#94a3b8;text-decoration:none;padding:4px 10px;border:1px solid rgba(148,163,184,0.2);border-radius:8px;font-size:12px;line-height:1.4;background:rgba(15,23,42,0.55);">${label}</a>`;
        })
        .join('');
      const navHtml = `<nav class="kray-all-tools-nav" aria-label="${navTitle}" style="max-width:1220px;margin:18px auto 14px;padding:0 20px;box-sizing:border-box;"><div style="background:rgba(15,23,42,0.72);border:1px solid rgba(148,163,184,0.18);border-radius:14px;padding:12px 14px;"><div style="font-size:12px;font-weight:700;color:#cbd5e1;margin-bottom:8px;">${navTitle}</div><div style="display:flex;flex-wrap:wrap;gap:6px;">${linksHtml}</div></div></nav>`;
      if (/<footer\b/i.test(outHtml)) {
        outHtml = outHtml.replace(/<footer\b/i, `${navHtml}\n<footer`);
      } else {
        outHtml = outHtml.replace(/<\/body>/i, `${navHtml}\n</body>`);
      }
    }

    if (!outHtml.includes('G-DXN3LJEFFF')) {
      const analyticsSnippet = `  <!-- Google Analytics 4 (GA4: G-DXN3LJEFFF) & Google Tag Manager -->
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'G-DXN3LJEFFF');
    function loadAnalytics(){
      if(window._analyticsLoaded)return;
      window._analyticsLoaded=true;
      var ga=document.createElement('script');ga.async=true;
      ga.src="https://www.googletagmanager.com/gtag/js?id=G-DXN3LJEFFF";
      document.head.appendChild(ga);
      var gtm=document.createElement('script');gtm.async=true;
      gtm.src="https://www.googletagmanager.com/gtm.js?id=GTM-5TLVJ2GK";
      document.head.appendChild(gtm);
    }
    ['scroll','touchstart','pointerdown','click','keydown'].forEach(function(e){
      window.addEventListener(e,loadAnalytics,{once:true,passive:true});
    });
    setTimeout(loadAnalytics,15000);
  </script>`;
      outHtml = outHtml.replace(/<\/head>/i, `${analyticsSnippet}\n</head>`);
    }

    const outPath = path.join(distDir, v.outRel);
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, outHtml, 'utf-8');
    console.log(`[prerender] Wrote ${v.outRel} (${v.lang})`);
  }
}
