import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Home, ArrowLeft, Calculator, Compass, Zap, Radio, ChevronLeft, ChevronRight } from 'lucide-react';
import { useLanguage, Language } from '../context/LanguageContext';

interface NotFoundPageProps {
  onOpenCalculator: () => void;
}

interface ServiceCard {
  href: string;
  icon: string;
  accent: string;
  label: Record<Language, string>;
  desc: Record<Language, string>;
}

const ALL_SERVICES: ServiceCard[] = [
  {
    href: '/karta-trevog/',
    icon: '🚨',
    accent: 'from-cyan-400 to-blue-500',
    label: { ru: 'Карта тревог', uk: 'Мапа тривог', en: 'Air Alert Map' },
    desc: { ru: 'Мониторинг в реальном времени', uk: 'Моніторинг у реальному часі', en: 'Real-time live monitoring' },
  },
  {
    href: '/svitlo-dnipro/',
    icon: '⚡',
    accent: 'from-emerald-400 to-cyan-400',
    label: { ru: 'Графики света', uk: 'Графіки світла', en: 'Power Outages' },
    desc: { ru: 'Днепр и область • LIVE', uk: 'Дніпро та область • LIVE', en: 'Dnipro & region • LIVE' },
  },
  {
    href: '/konvertor-webp/',
    icon: '🖼️',
    accent: 'from-fuchsia-500 to-purple-500',
    label: { ru: 'Конвертер WebP', uk: 'Конвертер WebP', en: 'WebP Converter' },
    desc: { ru: 'Сжатие JPG, PNG, GIF и AVIF', uk: 'Стиснення JPG, PNG, GIF і AVIF', en: 'Compress JPG, PNG, GIF & AVIF' },
  },
  {
    href: '/qr-generator/',
    icon: '📱',
    accent: 'from-amber-400 to-pink-500',
    label: { ru: 'QR-генератор', uk: 'QR-генератор', en: 'QR Generator' },
    desc: { ru: 'PNG и векторный SVG', uk: 'PNG та векторний SVG', en: 'Instant PNG & Vector SVG' },
  },
  {
    href: '/site-audit/',
    icon: '🔍',
    accent: 'from-sky-400 to-indigo-500',
    label: { ru: 'Анализ сайта', uk: 'Аналіз сайту', en: 'Website Audit' },
    desc: { ru: 'Оценка SEO и скорости 1–100', uk: 'Оцінка SEO та швидкості 1–100', en: 'SEO & speed score 1–100' },
  },
  {
    href: '/metal-calculator/',
    icon: '📐',
    accent: 'from-amber-400 to-orange-500',
    label: { ru: 'Калькулятор металла', uk: 'Калькулятор металу', en: 'Metal Calculator' },
    desc: { ru: 'Расчёт веса проката и PDF', uk: 'Розрахунок ваги прокату і PDF', en: 'Weight & tonnage calculator' },
  },
  {
    href: '/delivery-calculator/',
    icon: '🚚',
    accent: 'from-teal-400 to-emerald-500',
    label: { ru: 'Калькулятор доставки', uk: 'Калькулятор доставки', en: 'Delivery Calculator' },
    desc: { ru: 'Расчёт стоимости и трекинг', uk: 'Розрахунок вартості і трекінг', en: 'Shipping cost & tracking' },
  },
  {
    href: '/pdf-to-jpg/',
    icon: '📄',
    accent: 'from-rose-400 to-orange-500',
    label: { ru: 'PDF в JPG и PNG', uk: 'PDF у JPG та PNG', en: 'PDF to JPG & PNG' },
    desc: { ru: 'Конвертация страниц онлайн', uk: 'Конвертація сторінок онлайн', en: 'Convert pages locally' },
  },
  {
    href: '/favicon-generator/',
    icon: '✨',
    accent: 'from-violet-400 to-fuchsia-500',
    label: { ru: 'Favicon-генератор', uk: 'Favicon-генератор', en: 'Favicon Generator' },
    desc: { ru: 'Иконки ICO и PNG для сайта', uk: 'Іконки ICO і PNG для сайту', en: 'ICO & PNG site icons' },
  },
  {
    href: '/logo-generator/',
    icon: '🎨',
    accent: 'from-pink-400 to-rose-500',
    label: { ru: 'Генератор логотипов', uk: 'Генератор логотипів', en: 'Logo Generator' },
    desc: { ru: 'Векторный SVG и PNG онлайн', uk: 'Векторний SVG і PNG онлайн', en: 'Vector SVG & PNG logos' },
  },
  {
    href: '/timer-generator/',
    icon: '⏱️',
    accent: 'from-cyan-400 to-teal-400',
    label: { ru: 'Генератор таймеров', uk: 'Генератор таймерів', en: 'Timer Generator' },
    desc: { ru: 'Виджет отсчёта для сайтов', uk: 'Віджет відліку для сайтів', en: 'Embeddable countdown widget' },
  },
  {
    href: '/password-generator/',
    icon: '🔐',
    accent: 'from-emerald-400 to-teal-500',
    label: { ru: 'Генератор паролей', uk: 'Генератор паролів', en: 'Password Generator' },
    desc: { ru: 'Стойкие пароли локально', uk: 'Надійні паролі локально', en: 'Strong passwords locally' },
  },
  {
    href: '/generator-gif/',
    icon: '🎬',
    accent: 'from-purple-400 to-indigo-500',
    label: { ru: 'Видео в GIF', uk: 'Відео в GIF', en: 'Video to GIF' },
    desc: { ru: 'Создание GIF из видеофайлов', uk: 'Створення GIF із відеофайлів', en: 'Convert clips to GIF' },
  },
  {
    href: '/code-online/',
    icon: '💻',
    accent: 'from-blue-400 to-cyan-400',
    label: { ru: 'Редактор кода', uk: 'Редактор коду', en: 'Code Editor' },
    desc: { ru: 'HTML, CSS и JS с превью', uk: 'HTML, CSS та JS із превʼю', en: 'Live HTML / CSS / JS sandbox' },
  },
  {
    href: '/photoeditor/',
    icon: '🖌️',
    accent: 'from-fuchsia-400 to-pink-500',
    label: { ru: 'Фоторедактор', uk: 'Фоторедактор', en: 'Photo Editor' },
    desc: { ru: 'Обработка фото в браузере', uk: 'Обробка фото в браузері', en: 'Edit images in browser' },
  },
  {
    href: '/url-shortener/',
    icon: '🔗',
    accent: 'from-sky-400 to-cyan-400',
    label: { ru: 'Сокращатель ссылок', uk: 'Скорочувач посилань', en: 'URL Shortener' },
    desc: { ru: 'Короткие ссылки и кодирование', uk: 'Короткі посилання й кодування', en: 'Short links & encoder' },
  },
  {
    href: '/text-cleaner/',
    icon: '🧹',
    accent: 'from-lime-400 to-emerald-500',
    label: { ru: 'Очиститель текста ИИ', uk: 'Очищувач тексту ШІ', en: 'AI Text Cleaner' },
    desc: { ru: 'Удаление разметки и артефактов', uk: 'Видалення розмітки й артефактів', en: 'Clean markdown & AI symbols' },
  },
  {
    href: '/doc-generator/',
    icon: '🧾',
    accent: 'from-indigo-400 to-sky-500',
    label: { ru: 'Бланки и накладные', uk: 'Бланки і накладні', en: 'Accounting Docs' },
    desc: { ru: 'Счета, акты и накладные (UA)', uk: 'Рахунки, акти й накладні (UA)', en: 'UA invoices & waybills' },
  },
];

const CLONE_COUNT = 4;

const COPY: Record<
  Language,
  {
    badge: string;
    title: string;
    subtitle: string;
    homeBtn: string;
    backBtn: string;
    calcBtn: string;
    quickTitle: string;
    prevLabel: string;
    nextLabel: string;
  }
> = {
  ru: {
    badge: 'СИГНАЛ ПОТЕРЯН • МАРШРУТ НЕ НАЙДЕН',
    title: 'Страница улетела в цифровую орбиту',
    subtitle:
      'Похоже, эта ссылка устарела, была перемещена или в адресе закралась опечатка. Но вы в одном клике от нужного раздела.',
    homeBtn: 'На главную',
    backBtn: 'Назад',
    calcBtn: 'Рассчитать проект',
    quickTitle: 'Все разделы и сервисы',
    prevLabel: 'Предыдущий сервис',
    nextLabel: 'Следующий сервис',
  },
  uk: {
    badge: 'СИГНАЛ ВТРАЧЕНО • МАРШРУТ НЕ ЗНАЙДЕНО',
    title: 'Сторінка полетіла на цифрову орбіту',
    subtitle:
      'Схоже, це посилання застаріло, було переміщено або в адресі є помилка. Але ви в одному кліку від потрібного розділу.',
    homeBtn: 'На головну',
    backBtn: 'Назад',
    calcBtn: 'Розрахувати проєкт',
    quickTitle: 'Усі розділи та сервіси',
    prevLabel: 'Попередній сервіс',
    nextLabel: 'Наступний сервіс',
  },
  en: {
    badge: 'SIGNAL LOST • ROUTE NOT FOUND',
    title: 'This page drifted into digital orbit',
    subtitle:
      'The link may be outdated, moved, or mistyped. You are just one click away from getting back on track.',
    homeBtn: 'Back to Home',
    backBtn: 'Go Back',
    calcBtn: 'Estimate Project',
    quickTitle: 'All Sections & Tools',
    prevLabel: 'Previous tool',
    nextLabel: 'Next tool',
  },
};

const PARTICLES = [
  { left: '12%', delay: '0s', duration: '4.1s', color: 'bg-cyan-400 shadow-[0_0_12px_#00f0ff]' },
  { left: '24%', delay: '1.2s', duration: '3.7s', color: 'bg-fuchsia-400 shadow-[0_0_12px_#e879f9]' },
  { left: '38%', delay: '0.5s', duration: '4.6s', color: 'bg-emerald-400 shadow-[0_0_12px_#34d399]' },
  { left: '52%', delay: '1.9s', duration: '3.9s', color: 'bg-sky-400 shadow-[0_0_12px_#38bdf8]' },
  { left: '66%', delay: '0.8s', duration: '4.4s', color: 'bg-pink-500 shadow-[0_0_12px_#ec4899]' },
  { left: '78%', delay: '2.3s', duration: '3.8s', color: 'bg-cyan-300 shadow-[0_0_12px_#67e8f9]' },
  { left: '89%', delay: '1.5s', duration: '4.3s', color: 'bg-violet-400 shadow-[0_0_12px_#a78bfa]' },
];

export default function NotFoundPage({ onOpenCalculator }: NotFoundPageProps) {
  const { language } = useLanguage();
  const t = COPY[language] ?? COPY.ru;
  const total = ALL_SERVICES.length;
  const slides = [
    ...ALL_SERVICES.slice(-CLONE_COUNT),
    ...ALL_SERVICES,
    ...ALL_SERVICES.slice(0, CLONE_COUNT),
  ];

  const [attemptedPath, setAttemptedPath] = useState('/404');
  const [pulseBoost, setPulseBoost] = useState(false);
  const [visibleCount, setVisibleCount] = useState(4);
  const [index, setIndex] = useState(CLONE_COUNT);
  const [isAnimated, setIsAnimated] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const swipeStartX = useRef<number | null>(null);
  const didSwipe = useRef(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    setAttemptedPath(window.location.pathname || '/404');
    const syncVisible = () => {
      const w = window.innerWidth;
      setVisibleCount(w >= 1024 ? 4 : w >= 640 ? 2 : 1);
    };
    syncVisible();
    window.addEventListener('resize', syncVisible);
    return () => window.removeEventListener('resize', syncVisible);
  }, []);

  const step = useCallback((delta: number) => {
    setIsAnimated(true);
    setIndex((prev) => {
      const next = prev + delta;
      if (next < 0) return 0;
      if (next > CLONE_COUNT + total) return CLONE_COUNT + total;
      return next;
    });
  }, [total]);

  useEffect(() => {
    if (isPaused) return;
    const id = window.setInterval(() => {
      if (!document.hidden) step(1);
    }, 3200);
    return () => window.clearInterval(id);
  }, [isPaused, step]);

  useEffect(() => {
    if (isAnimated) return;
    let raf2 = 0;
    const raf1 = window.requestAnimationFrame(() => {
      raf2 = window.requestAnimationFrame(() => setIsAnimated(true));
    });
    return () => {
      window.cancelAnimationFrame(raf1);
      window.cancelAnimationFrame(raf2);
    };
  }, [isAnimated]);

  const handleTransitionEnd = () => {
    if (index >= CLONE_COUNT + total) {
      setIsAnimated(false);
      setIndex(index - total);
    } else if (index < CLONE_COUNT) {
      setIsAnimated(false);
      setIndex(index + total);
    }
  };

  const activeRealIndex = ((index - CLONE_COUNT) % total + total) % total;

  const triggerBurst = () => {
    setPulseBoost(true);
    window.setTimeout(() => setPulseBoost(false), 650);
  };

  return (
    <section
      aria-labelledby="not-found-heading"
      className="relative min-h-[calc(100vh-5rem)] flex flex-col items-center justify-center px-4 sm:px-6 py-12 sm:py-16 overflow-hidden"
    >
      {/* Vivid Multi-Color Neon Aurora Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
      >
        <div
          className={`w-[340px] h-[340px] sm:w-[540px] sm:h-[540px] rounded-full opacity-35 blur-[70px] sm:blur-[95px] animate-aurora-spin transition-transform duration-500 ${
            pulseBoost ? 'scale-125 opacity-55' : ''
          }`}
          style={{
            background:
              'conic-gradient(from 0deg, #00f0ff, #0356ff, #a855f7, #ff2e93, #65f2b5, #00f0ff)',
          }}
        />
        <div
          className="absolute w-[240px] h-[240px] sm:w-[380px] sm:h-[380px] rounded-full opacity-25 blur-[60px] animate-aurora-spin-reverse"
          style={{
            background:
              'conic-gradient(from 180deg, #ff2e93, #00f0ff, #65f2b5, #0356ff, #ff2e93)',
          }}
        />
      </div>

      {/* Floating Glowing Neon Particles */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {PARTICLES.map((p, idx) => (
          <span
            key={idx}
            className={`absolute bottom-12 w-2 h-2 rounded-full animate-particle-rise ${p.color}`}
            style={{
              left: p.left,
              animationDelay: p.delay,
              animationDuration: p.duration,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto text-center">
        {/* Status Pill */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#171b27]/90 border border-cyan-400/35 shadow-[0_0_24px_-6px_rgba(0,240,255,0.55)] mb-6 sm:mb-8">
          <Radio className="w-4 h-4 text-cyan-300 animate-pulse" aria-hidden="true" />
          <span className="text-[11px] sm:text-xs font-mono font-semibold tracking-wider text-cyan-200 uppercase">
            {t.badge}
          </span>
        </div>

        {/* Vivid Animated 404 Centerpiece */}
        <div
          onClick={triggerBurst}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              triggerBurst();
            }
          }}
          role="button"
          tabIndex={0}
          aria-label="404 animation trigger"
          className="group relative inline-flex items-center justify-center select-none cursor-pointer mb-6 sm:mb-8 focus:outline-none"
        >
          {/* Expanding Energy Pulse Rings */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute w-48 h-48 sm:w-72 sm:h-72 rounded-full border border-cyan-400/40 animate-energy-ring"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute w-48 h-48 sm:w-72 sm:h-72 rounded-full border border-fuchsia-400/35 animate-energy-ring"
            style={{ animationDelay: '1.2s' }}
          />

          {/* Left Digit: 4 */}
          <div className="relative">
            <span
              className="font-display font-black text-[6.25rem] sm:text-[9.5rem] md:text-[11rem] leading-none tracking-tighter bg-clip-text text-transparent animate-gradient-flow drop-shadow-[0_0_32px_rgba(0,240,255,0.45)]"
              style={{
                backgroundImage:
                  'linear-gradient(120deg, #00f0ff, #65f2b5, #a855f7, #ff2e93, #00f0ff)',
              }}
            >
              4
            </span>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 font-display font-black text-[6.25rem] sm:text-[9.5rem] md:text-[11rem] leading-none tracking-tighter text-cyan-300/80 animate-glitch-1"
              style={{ clipPath: 'inset(18% 0 46% 0)' }}
            >
              4
            </span>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 font-display font-black text-[6.25rem] sm:text-[9.5rem] md:text-[11rem] leading-none tracking-tighter text-fuchsia-400/80 animate-glitch-2"
              style={{ clipPath: 'inset(56% 0 14% 0)' }}
            >
              4
            </span>
          </div>

          {/* Center Digit: Animated Neon Portal "0" */}
          <div className="relative mx-2 sm:mx-4 w-24 h-24 sm:w-36 sm:h-36 md:w-44 md:h-44 flex items-center justify-center animate-float-orbit">
            <svg
              viewBox="0 0 200 200"
              className="w-full h-full drop-shadow-[0_0_28px_rgba(0,240,255,0.55)]"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="kray404Ring" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#00f0ff" />
                  <stop offset="35%" stopColor="#65f2b5" />
                  <stop offset="70%" stopColor="#a855f7" />
                  <stop offset="100%" stopColor="#ff2e93" />
                </linearGradient>
                <radialGradient id="kray404Core" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#00f0ff" stopOpacity="0.45" />
                  <stop offset="55%" stopColor="#a855f7" stopOpacity="0.18" />
                  <stop offset="100%" stopColor="#0f131e" stopOpacity="0" />
                </radialGradient>
              </defs>

              <circle cx="100" cy="100" r="82" fill="url(#kray404Core)" />

              {/* Outer Spinning Dashed Ring */}
              <circle
                cx="100"
                cy="100"
                r="82"
                fill="none"
                stroke="url(#kray404Ring)"
                strokeWidth="7"
                strokeDasharray="36 18 14 18"
                strokeLinecap="round"
                className="animate-aurora-spin"
                style={{ transformOrigin: '100px 100px' }}
              />

              {/* Inner Counter-Spinning Neon Ring */}
              <circle
                cx="100"
                cy="100"
                r="58"
                fill="none"
                stroke="#00f0ff"
                strokeOpacity="0.7"
                strokeWidth="3.5"
                strokeDasharray="18 14"
                strokeLinecap="round"
                className="animate-aurora-spin-reverse"
                style={{ transformOrigin: '100px 100px' }}
              />

              {/* Radar Sweep Sector */}
              <g className="animate-radar-sweep" style={{ transformOrigin: '100px 100px' }}>
                <path
                  d="M100 100 L100 22 A78 78 0 0 1 168 62 Z"
                  fill="#00f0ff"
                  fillOpacity="0.22"
                />
                <line
                  x1="100"
                  y1="100"
                  x2="100"
                  y2="22"
                  stroke="#65f2b5"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </g>

              {/* Center Core */}
              <circle cx="100" cy="100" r="14" fill="#0f131e" stroke="#00f0ff" strokeWidth="3" />
              <circle cx="100" cy="100" r="5" fill="#ff2e93" />
            </svg>
          </div>

          {/* Right Digit: 4 */}
          <div className="relative">
            <span
              className="font-display font-black text-[6.25rem] sm:text-[9.5rem] md:text-[11rem] leading-none tracking-tighter bg-clip-text text-transparent animate-gradient-flow drop-shadow-[0_0_32px_rgba(255,46,147,0.45)]"
              style={{
                backgroundImage:
                  'linear-gradient(120deg, #ff2e93, #a855f7, #00f0ff, #65f2b5, #ff2e93)',
              }}
            >
              4
            </span>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 font-display font-black text-[6.25rem] sm:text-[9.5rem] md:text-[11rem] leading-none tracking-tighter text-emerald-300/80 animate-glitch-2"
              style={{ clipPath: 'inset(22% 0 42% 0)' }}
            >
              4
            </span>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 font-display font-black text-[6.25rem] sm:text-[9.5rem] md:text-[11rem] leading-none tracking-tighter text-cyan-300/80 animate-glitch-1"
              style={{ clipPath: 'inset(58% 0 12% 0)' }}
            >
              4
            </span>
          </div>
        </div>

        {/* Attempted Path Terminal Pill */}
        <div className="mb-6 flex justify-center">
          <div className="inline-flex items-center gap-2 max-w-full px-4 py-2 rounded-xl bg-[#0a0e19]/90 border border-white/10 font-mono text-xs sm:text-sm text-slate-300 shadow-inner">
            <span className="inline-block w-2 h-2 rounded-full bg-pink-500 shadow-[0_0_8px_#ec4899]" />
            <span className="text-cyan-400">GET</span>
            <span className="truncate max-w-[200px] sm:max-w-md text-white">{attemptedPath}</span>
            <span className="text-pink-400 font-semibold">404</span>
          </div>
        </div>

        {/* Heading & Description */}
        <h1
          id="not-found-heading"
          className="font-display font-bold text-2xl sm:text-4xl text-white tracking-tight mb-4"
        >
          {t.title}
        </h1>
        <p className="text-sm sm:text-base text-slate-300 max-w-xl mx-auto leading-relaxed mb-8">
          {t.subtitle}
        </p>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mb-12">
          <a
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm sm:text-base text-[#00292d] bg-gradient-to-r from-[#00f0ff] via-[#65f2b5] to-[#00f0ff] animate-gradient-flow shadow-[0_0_28px_-4px_rgba(0,240,255,0.75)] hover:shadow-[0_0_38px_0px_rgba(0,240,255,0.95)] hover:-translate-y-0.5 transition-all"
          >
            <Home className="w-4 h-4" aria-hidden="true" />
            <span>{t.homeBtn}</span>
          </a>

          <button
            type="button"
            onClick={() => {
              if (window.history.length > 1) {
                window.history.back();
              } else {
                window.location.href = '/';
              }
            }}
            className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl font-semibold text-sm sm:text-base text-white bg-[#171b27]/90 border border-white/15 hover:border-cyan-400/50 hover:bg-[#1b1f2b] hover:-translate-y-0.5 transition-all cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 text-cyan-300" aria-hidden="true" />
            <span>{t.backBtn}</span>
          </button>

          <button
            type="button"
            onClick={onOpenCalculator}
            className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl font-semibold text-sm sm:text-base text-fuchsia-200 bg-fuchsia-500/15 border border-fuchsia-400/35 hover:bg-fuchsia-500/25 hover:border-fuchsia-400/70 hover:-translate-y-0.5 transition-all cursor-pointer"
          >
            <Calculator className="w-4 h-4 text-fuchsia-300" aria-hidden="true" />
            <span>{t.calcBtn}</span>
          </button>
        </div>

        {/* Cyclic Services Carousel */}
        <div
          className="w-full max-w-7xl mx-auto"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocusCapture={() => setIsPaused(true)}
          onBlurCapture={() => setIsPaused(false)}
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
              <Compass className="w-3.5 h-3.5 text-cyan-400" aria-hidden="true" />
              <span>{t.quickTitle}</span>
              <span className="font-mono text-[11px] text-cyan-300/90 tabular-nums">
                {activeRealIndex + 1}/{total}
              </span>
            </div>
          </div>

          <div className="relative flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label={t.prevLabel}
              className="shrink-0 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#171b27]/90 border border-white/15 hover:border-cyan-400/60 hover:text-cyan-300 text-slate-300 flex items-center justify-center transition-all hover:scale-105 cursor-pointer shadow-[0_4px_18px_rgba(0,0,0,0.45)]"
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>

            <div
              className="flex-1 min-w-0 overflow-hidden py-1"
              onPointerDown={(e) => {
                swipeStartX.current = e.clientX;
                didSwipe.current = false;
                setIsPaused(true);
              }}
              onPointerUp={(e) => {
                if (swipeStartX.current !== null) {
                  const dx = e.clientX - swipeStartX.current;
                  if (Math.abs(dx) > 12) didSwipe.current = true;
                  if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1);
                }
                swipeStartX.current = null;
                setIsPaused(false);
              }}
              onPointerCancel={() => {
                swipeStartX.current = null;
                setIsPaused(false);
              }}
            >
              <div
                onTransitionEnd={handleTransitionEnd}
                className="flex will-change-transform"
                style={{
                  transform: `translate3d(-${(index * 100) / visibleCount}%, 0, 0)`,
                  transition: isAnimated ? 'transform 460ms cubic-bezier(0.22, 1, 0.36, 1)' : 'none',
                }}
              >
                {slides.map((item, sIdx) => (
                  <div
                    key={`${item.href}-${sIdx}`}
                    className="shrink-0 box-border min-w-0 px-2"
                    style={{
                      width: `${100 / visibleCount}%`,
                      maxWidth: `${100 / visibleCount}%`,
                      flex: `0 0 ${100 / visibleCount}%`,
                    }}
                  >
                    <a
                      href={item.href}
                      draggable={false}
                      onClick={(e) => {
                        if (didSwipe.current) {
                          e.preventDefault();
                          didSwipe.current = false;
                        }
                      }}
                      className="group relative flex flex-col justify-between h-full min-w-0 rounded-2xl p-4 sm:p-5 bg-[#171b27]/85 border border-white/10 hover:border-cyan-400/50 transition-all hover:-translate-y-1 overflow-hidden text-left select-none"
                    >
                      <div
                        aria-hidden="true"
                        className={`absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r ${item.accent} opacity-75 group-hover:opacity-100`}
                      />
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-1.5">
                          <span className="inline-flex items-center gap-2 min-w-0 font-semibold text-sm text-white group-hover:text-cyan-300 transition-colors">
                            <span className="text-base leading-none shrink-0" aria-hidden="true">
                              {item.icon}
                            </span>
                            <span className="truncate">{item.label[language] ?? item.label.ru}</span>
                          </span>
                          <Zap
                            className="w-3.5 h-3.5 text-slate-400 group-hover:text-cyan-300 transition-colors shrink-0"
                            aria-hidden="true"
                          />
                        </div>
                        <p className="text-xs text-slate-400 leading-snug line-clamp-2">
                          {item.desc[language] ?? item.desc.ru}
                        </p>
                      </div>
                    </a>
                  </div>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => step(1)}
              aria-label={t.nextLabel}
              className="shrink-0 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#171b27]/90 border border-white/15 hover:border-cyan-400/60 hover:text-cyan-300 text-slate-300 flex items-center justify-center transition-all hover:scale-105 cursor-pointer shadow-[0_4px_18px_rgba(0,0,0,0.45)]"
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          {/* Clickable Dots */}
          <div className="flex flex-wrap items-center justify-center gap-1.5 mt-4" role="tablist" aria-label={t.quickTitle}>
            {ALL_SERVICES.map((item, idx) => {
              const active = idx === activeRealIndex;
              return (
                <button
                  key={item.href}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={item.label[language] ?? item.label.ru}
                  onClick={() => {
                    setIsAnimated(true);
                    setIndex(CLONE_COUNT + idx);
                  }}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    active
                      ? 'w-6 bg-cyan-400 shadow-[0_0_10px_rgba(0,240,255,0.85)]'
                      : 'w-1.5 bg-white/20 hover:bg-white/45'
                  }`}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
