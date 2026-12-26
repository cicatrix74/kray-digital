import React from 'react';
import { motion } from 'motion/react';
import {
  Radar,
  Zap,
  Sliders,
  Image as ImageIcon,
  ArrowUpRight,
  MessageSquare,
  Code2,
  Rocket,
  ShieldCheck,
  KeyRound,
  Gauge,
  FileText,
  QrCode,
  Key,
  Film,
  Sparkles,
  Terminal,
  Timer,
  PenTool,
  Link2,
  Eraser,
  Search,
  Ruler,
  Truck,
  FileSpreadsheet,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const COPY = {
  uk: {
    servicesBadge: 'Власні продукти в продакшені',
    servicesTitle: 'Діючі сервіси — протестуйте прямо зараз',
    servicesSubtitle:
      'Замість порожніх обіцянок — реальні веб-додатки на цьому ж домені. Відкрийте будь-який у 1 клік і оцініть швидкість та якість.',
    openBtn: 'Відкрити сервіс',
    services: [
      {
        id: 'karta',
        slug: 'karta-trevog',
        badge: 'LIVE • D1',
        title: 'Карта повітряних тривог',
        desc: 'Інтерактивна мапа України в реальному часі з траєкторіями цілей, статистикою по годинах і прогнозом.',
        icon: Radar,
        accent: 'text-rose-400 bg-rose-500/10 border-rose-500/25',
      },
      {
        id: 'svitlo',
        slug: 'svitlo-dnipro',
        badge: 'LIVE API',
        title: 'Графіки світла Дніпро',
        desc: 'Пошук черги відключень по вулиці, матриця ДТЕК / YASNO / ЦЕК та лічильник змін за день.',
        icon: Zap,
        accent: 'text-amber-300 bg-amber-500/10 border-amber-500/25',
      },
      {
        id: 'qr',
        slug: 'qr-generator',
        badge: 'WEB APP',
        title: 'Генератор QR-кодів',
        desc: 'Створення кастомних QR-кодів з логотипом, кольорами, рамками та миттєвим експортом у PNG / SVG.',
        icon: QrCode,
        accent: 'text-cyan-300 bg-cyan-500/10 border-cyan-500/25',
      },
      {
        id: 'webp',
        slug: 'konvertor-webp',
        badge: 'SPEED TOOL',
        title: 'Конвертер у WebP / AVIF',
        desc: 'Миттєве пакетне стиснення зображень для прискорення сайтів і підняття оцінки PageSpeed.',
        icon: ImageIcon,
        accent: 'text-emerald-300 bg-emerald-500/10 border-emerald-500/25',
      },
    ],
    moreTitle: 'Ще 14 готових онлайн-інструментів за категоріями:',
    catLabels: { business: 'Для бізнесу', web: 'Веб та дизайн', files: 'Файли і текст' },
    moreServices: [
      { slug: 'metal-calculator', title: 'Калькулятор металопрокату', icon: Ruler, cat: 'business' },
      { slug: 'delivery-calculator', title: 'Калькулятор доставки', icon: Truck, cat: 'business' },
      { slug: 'doc-generator', title: 'Генератор бланків і накладних', icon: FileSpreadsheet, ukOnly: true, cat: 'business' },
      { slug: 'site-audit', title: 'Аналіз сайту', icon: Search, cat: 'web' },
      { slug: 'favicon-generator', title: 'Генератор Favicon', icon: Sparkles, cat: 'web' },
      { slug: 'logo-generator', title: 'Генератор логотипів', icon: PenTool, cat: 'web' },
      { slug: 'timer-generator', title: 'Таймер у GIF', icon: Timer, cat: 'web' },
      { slug: 'code-online', title: 'Онлайн-редактор коду', icon: Terminal, cat: 'web' },
      { slug: 'url-shortener', title: 'Скорочувач посилань', icon: Link2, cat: 'web' },
      { slug: 'password-generator', title: 'Генератор паролів', icon: Key, cat: 'web' },
      { slug: 'pdf-to-jpg', title: 'PDF у JPG', icon: FileText, cat: 'files' },
      { slug: 'photoeditor', title: 'Онлайн фоторедактор', icon: Sliders, cat: 'files' },
      { slug: 'generator-gif', title: 'Генератор GIF', icon: Film, cat: 'files' },
      { slug: 'text-cleaner', title: 'Очищувач тексту', icon: Eraser, cat: 'files' },
    ],
    stepsBadge: 'Прозорий процес',
    stepsTitle: '3 кроки до запуску вашого сайту',
    stepsSubtitle: 'Чіткі терміни, зафіксована ціна до старту та повний контроль на кожному етапі.',
    steps: [
      {
        num: '01',
        title: 'Брифінг та фіксована ціна',
        desc: 'Узгоджуємо задачу, структуру, терміни та бюджет. Вартість фіксується і не змінюється в процесі.',
        icon: MessageSquare,
      },
      {
        num: '02',
        title: 'Дизайн і розробка за 5–10 днів',
        desc: 'Створюємо сучасний адаптивний інтерфейс, підключаємо форми, аналітику та оптимізуємо швидкість.',
        icon: Code2,
      },
      {
        num: '03',
        title: 'Запуск, SEO-база та передача доступів',
        desc: 'Налаштовуємо індексацію в Google, перевіряємо роботу на всіх пристроях і передаємо 100% доступів.',
        icon: Rocket,
      },
    ],
    guarantees: [
      { icon: ShieldCheck, text: 'Фіксована ціна без прихованих доплат' },
      { icon: KeyRound, text: '100% прав на код, домен і хостинг' },
      { icon: Gauge, text: 'Оптимізація Google PageSpeed 90+' },
    ],
  },
  ru: {
    servicesBadge: 'Собственные продукты в продакшене',
    servicesTitle: 'Действующие сервисы — протестируйте прямо сейчас',
    servicesSubtitle:
      'Вместо пустых обещаний — реальные веб-приложения на этом же домене. Откройте любой в 1 клик и оцените скорость и качество.',
    openBtn: 'Открыть сервис',
    services: [
      {
        id: 'karta',
        slug: 'karta-trevog',
        badge: 'LIVE • D1',
        title: 'Карта воздушных тревог',
        desc: 'Интерактивная карта Украины в реальном времени с траекториями целей, почасовой статистикой и прогнозом.',
        icon: Radar,
        accent: 'text-rose-400 bg-rose-500/10 border-rose-500/25',
      },
      {
        id: 'svitlo',
        slug: 'svitlo-dnipro',
        badge: 'LIVE API',
        title: 'Графики света Днепр',
        desc: 'Поиск очереди отключений по улице, матрица ДТЭК / YASNO / ЦЭК и счётчик изменений за день.',
        icon: Zap,
        accent: 'text-amber-300 bg-amber-500/10 border-amber-500/25',
      },
      {
        id: 'qr',
        slug: 'qr-generator',
        badge: 'WEB APP',
        title: 'Генератор QR-кодов',
        desc: 'Создание кастомных QR-кодов с логотипом, цветами, рамками и мгновенным экспортом в PNG / SVG.',
        icon: QrCode,
        accent: 'text-cyan-300 bg-cyan-500/10 border-cyan-500/25',
      },
      {
        id: 'webp',
        slug: 'konvertor-webp',
        badge: 'SPEED TOOL',
        title: 'Конвертер в WebP / AVIF',
        desc: 'Мгновенное пакетное сжатие изображений для ускорения сайтов и роста оценки PageSpeed.',
        icon: ImageIcon,
        accent: 'text-emerald-300 bg-emerald-500/10 border-emerald-500/25',
      },
    ],
    moreTitle: 'Ещё 14 готовых онлайн-инструментов по категориям:',
    catLabels: { business: 'Для бизнеса', web: 'Веб и дизайн', files: 'Файлы и текст' },
    moreServices: [
      { slug: 'metal-calculator', title: 'Калькулятор металлопроката', icon: Ruler, cat: 'business' },
      { slug: 'delivery-calculator', title: 'Калькулятор доставки', icon: Truck, cat: 'business' },
      { slug: 'doc-generator', title: 'Генератор бланков (UA)', icon: FileSpreadsheet, ukOnly: true, cat: 'business' },
      { slug: 'site-audit', title: 'Анализ сайта', icon: Search, cat: 'web' },
      { slug: 'favicon-generator', title: 'Генератор Favicon', icon: Sparkles, cat: 'web' },
      { slug: 'logo-generator', title: 'Генератор логотипов', icon: PenTool, cat: 'web' },
      { slug: 'timer-generator', title: 'Таймер в GIF', icon: Timer, cat: 'web' },
      { slug: 'code-online', title: 'Онлайн-редактор кода', icon: Terminal, cat: 'web' },
      { slug: 'url-shortener', title: 'Сокращатель ссылок', icon: Link2, cat: 'web' },
      { slug: 'password-generator', title: 'Генератор паролей', icon: Key, cat: 'web' },
      { slug: 'pdf-to-jpg', title: 'PDF в JPG', icon: FileText, cat: 'files' },
      { slug: 'photoeditor', title: 'Онлайн фоторедактор', icon: Sliders, cat: 'files' },
      { slug: 'generator-gif', title: 'Генератор GIF', icon: Film, cat: 'files' },
      { slug: 'text-cleaner', title: 'Очиститель текста', icon: Eraser, cat: 'files' },
    ],
    stepsBadge: 'Прозрачный процесс',
    stepsTitle: '3 шага до запуска вашего сайта',
    stepsSubtitle: 'Чёткие сроки, фиксированная цена до старта и полный контроль на каждом этапе.',
    steps: [
      {
        num: '01',
        title: 'Брифинг и фиксированная цена',
        desc: 'Согласуем задачу, структуру, сроки и бюджет. Стоимость фиксируется и не меняется в процессе.',
        icon: MessageSquare,
      },
      {
        num: '02',
        title: 'Дизайн и разработка за 5–10 дней',
        desc: 'Создаём современный адаптивный интерфейс, подключаем формы, аналитику и оптимизируем скорость.',
        icon: Code2,
      },
      {
        num: '03',
        title: 'Запуск, SEO-база и передача доступов',
        desc: 'Настраиваем индексацию в Google, тестируем на всех устройствах и передаём 100% доступов.',
        icon: Rocket,
      },
    ],
    guarantees: [
      { icon: ShieldCheck, text: 'Фиксированная цена без скрытых доплат' },
      { icon: KeyRound, text: '100% прав на код, домен и хостинг' },
      { icon: Gauge, text: 'Оптимизация Google PageSpeed 90+' },
    ],
  },
  en: {
    servicesBadge: 'Live products in production',
    servicesTitle: 'Live Tools — Test Them Right Now',
    servicesSubtitle:
      'Real, fast web applications running on this exact domain. Open any tool in one click to see our engineering quality firsthand.',
    openBtn: 'Open tool',
    services: [
      {
        id: 'karta',
        slug: 'karta-trevog',
        badge: 'LIVE • D1',
        title: 'Air Alert Live Map',
        desc: 'Real-time interactive map of Ukraine with live threat trajectories, hourly analytics, and risk forecast.',
        icon: Radar,
        accent: 'text-rose-400 bg-rose-500/10 border-rose-500/25',
      },
      {
        id: 'svitlo',
        slug: 'svitlo-dnipro',
        badge: 'LIVE API',
        title: 'Dnipro Power Schedules',
        desc: 'Street-level outage group lookup, live DTEK / YASNO / CEK matrix, and daily schedule change counter.',
        icon: Zap,
        accent: 'text-amber-300 bg-amber-500/10 border-amber-500/25',
      },
      {
        id: 'qr',
        slug: 'qr-generator',
        badge: 'WEB APP',
        title: 'QR Code Generator',
        desc: 'Custom QR codes with logo, colors, frames, and instant high-res PNG / SVG export right in the browser.',
        icon: QrCode,
        accent: 'text-cyan-300 bg-cyan-500/10 border-cyan-500/25',
      },
      {
        id: 'webp',
        slug: 'konvertor-webp',
        badge: 'SPEED TOOL',
        title: 'WebP / AVIF Converter',
        desc: 'Instant batch image compression built to accelerate websites and boost PageSpeed scores.',
        icon: ImageIcon,
        accent: 'text-emerald-300 bg-emerald-500/10 border-emerald-500/25',
      },
    ],
    moreTitle: '14 more live online tools by category:',
    catLabels: { business: 'For Business', web: 'Web & Design', files: 'Files & Text' },
    moreServices: [
      { slug: 'metal-calculator', title: 'Metal Weight Calculator', icon: Ruler, cat: 'business' },
      { slug: 'delivery-calculator', title: 'Delivery Calculator', icon: Truck, cat: 'business' },
      { slug: 'doc-generator', title: 'UA Accounting Docs', icon: FileSpreadsheet, ukOnly: true, cat: 'business' },
      { slug: 'site-audit', title: 'Website Audit', icon: Search, cat: 'web' },
      { slug: 'favicon-generator', title: 'Favicon Generator', icon: Sparkles, cat: 'web' },
      { slug: 'logo-generator', title: 'Logo Generator', icon: PenTool, cat: 'web' },
      { slug: 'timer-generator', title: 'GIF Timer', icon: Timer, cat: 'web' },
      { slug: 'code-online', title: 'Online Code Editor', icon: Terminal, cat: 'web' },
      { slug: 'url-shortener', title: 'URL Shortener', icon: Link2, cat: 'web' },
      { slug: 'password-generator', title: 'Password Generator', icon: Key, cat: 'web' },
      { slug: 'pdf-to-jpg', title: 'PDF to JPG', icon: FileText, cat: 'files' },
      { slug: 'photoeditor', title: 'Online Photo Editor', icon: Sliders, cat: 'files' },
      { slug: 'generator-gif', title: 'GIF Generator', icon: Film, cat: 'files' },
      { slug: 'text-cleaner', title: 'Text Cleaner', icon: Eraser, cat: 'files' },
    ],
    stepsBadge: 'Transparent workflow',
    stepsTitle: '3 Steps to Launch Your Website',
    stepsSubtitle: 'Clear timelines, fixed pricing before kickoff, and full visibility at every milestone.',
    steps: [
      {
        num: '01',
        title: 'Briefing & Fixed Quote',
        desc: 'We align on goals, structure, timeline, and budget. The price is locked in before we start.',
        icon: MessageSquare,
      },
      {
        num: '02',
        title: 'Design & Build in 5–10 Days',
        desc: 'Modern responsive UI, lead forms, analytics, and performance tuning built for conversions.',
        icon: Code2,
      },
      {
        num: '03',
        title: 'Launch, SEO Setup & Full Handover',
        desc: 'Google indexing setup, cross-device QA, and 100% ownership of code, domain, and hosting.',
        icon: Rocket,
      },
    ],
    guarantees: [
      { icon: ShieldCheck, text: 'Fixed price with zero hidden fees' },
      { icon: KeyRound, text: '100% ownership of code & accounts' },
      { icon: Gauge, text: 'Google PageSpeed 90+ optimization' },
    ],
  },
} as const;

function ServiceBgPreview({ id }: { id: string }) {
  if (id === 'karta') {
    return (
      <img
        src="/images/services/karta.webp"
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="w-full h-full object-cover opacity-55 group-hover:opacity-80 group-hover:scale-105 transition-all duration-500"
      />
    );
  }
  if (id === 'svitlo') {
    return (
      <img
        src="/images/services/svitlo.webp"
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="w-full h-full object-cover opacity-55 group-hover:opacity-80 group-hover:scale-105 transition-all duration-500"
      />
    );
  }
  if (id === 'qr') {
    return (
      <svg viewBox="0 0 320 180" className="w-full h-full object-cover opacity-55 group-hover:opacity-80 transition-opacity duration-500" aria-hidden="true">
        <rect x="165" y="18" width="132" height="132" rx="16" fill="#0f172a" stroke="#22d3ee" strokeOpacity="0.7" strokeWidth="2" />
        <rect x="180" y="33" width="30" height="30" rx="5" fill="none" stroke="#22d3ee" strokeWidth="4.5" />
        <rect x="190" y="43" width="10" height="10" rx="2" fill="#22d3ee" />
        <rect x="252" y="33" width="30" height="30" rx="5" fill="none" stroke="#22d3ee" strokeWidth="4.5" />
        <rect x="262" y="43" width="10" height="10" rx="2" fill="#22d3ee" />
        <rect x="180" y="105" width="30" height="30" rx="5" fill="none" stroke="#22d3ee" strokeWidth="4.5" />
        <rect x="190" y="115" width="10" height="10" rx="2" fill="#22d3ee" />
        <rect x="222" y="38" width="14" height="14" rx="3" fill="#e2e8f0" fillOpacity="0.85" />
        <rect x="222" y="72" width="18" height="18" rx="4" fill="#22d3ee" fillOpacity="0.95" />
        <rect x="252" y="74" width="28" height="14" rx="3" fill="#e2e8f0" fillOpacity="0.75" />
        <rect x="224" y="106" width="14" height="24" rx="3" fill="#e2e8f0" fillOpacity="0.75" />
        <rect x="250" y="106" width="28" height="28" rx="5" fill="#22d3ee" fillOpacity="0.7" />
        <circle cx="52" cy="126" r="11" fill="#22d3ee" fillOpacity="0.8" />
        <circle cx="82" cy="126" r="11" fill="#34d399" fillOpacity="0.8" />
        <circle cx="112" cy="126" r="11" fill="#60a5fa" fillOpacity="0.8" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 320 180" className="w-full h-full object-cover opacity-55 group-hover:opacity-80 transition-opacity duration-500" aria-hidden="true">
      <rect x="26" y="34" width="104" height="108" rx="12" fill="#0f172a" stroke="#64748b" strokeOpacity="0.7" strokeWidth="2" />
      <circle cx="60" cy="70" r="12" fill="#38bdf8" fillOpacity="0.75" />
      <path d="M38 120 L68 86 L92 108 L110 92 L120 120 Z" fill="#38bdf8" fillOpacity="0.55" />
      <path d="M144 88 H174 M166 80 L176 88 L166 96" stroke="#34d399" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <rect x="188" y="34" width="104" height="108" rx="12" fill="#0f172a" stroke="#34d399" strokeOpacity="0.85" strokeWidth="2.5" />
      <circle cx="222" cy="70" r="12" fill="#34d399" fillOpacity="0.9" />
      <path d="M200 120 L230 86 L254 108 L272 92 L282 120 Z" fill="#34d399" fillOpacity="0.65" />
      <rect x="210" y="12" width="60" height="16" rx="8" fill="#10b981" fillOpacity="0.75" />
    </svg>
  );
}

export default function AuthorityShowcase() {
  const { language } = useLanguage();
  const c = COPY[language] || COPY.uk;
  const langPrefix = language === 'uk' ? '' : `/${language}`;

  return (
    <section className="py-20 bg-transparent relative overflow-hidden border-b border-brand-outline-variant/10" id="services-showcase-section">
      <div className="max-w-7xl mx-auto px-4 md:px-10 relative z-10 space-y-20">
        {/* 1. Live Working Services Showcase */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="text-center mb-12"
          >
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-300 text-xs font-bold uppercase tracking-wider mb-3">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              {c.servicesBadge}
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-brand-on-surface mb-3">
              {c.servicesTitle}
            </h2>
            <p className="text-sm sm:text-base text-brand-on-surface-variant max-w-2xl mx-auto">
              {c.servicesSubtitle}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {c.services.map((srv, idx) => {
              const Icon = srv.icon;
              return (
                <motion.a
                  key={srv.id}
                  href={`${langPrefix}/${srv.slug}/`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  whileHover={{ y: -4 }}
                  className="group relative flex flex-col justify-between p-5 rounded-2xl bg-brand-surface-container-low/75 border border-brand-outline-variant/15 hover:border-brand-primary-container/40 transition-all duration-300 backdrop-blur-md overflow-hidden"
                >
                  <div className="absolute inset-0 pointer-events-none">
                    <ServiceBgPreview id={srv.id} />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#090d16]/95 via-[#090d16]/55 to-[#090d16]/25" />
                  </div>
                  <div className="relative z-10">
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <div className={`w-10 h-10 rounded-xl border flex items-center justify-center ${srv.accent}`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-[10px] font-extrabold tracking-wider px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-gray-300">
                        {srv.badge}
                      </span>
                    </div>
                    <h3 className="font-display text-base font-bold text-brand-on-surface group-hover:text-brand-primary-container transition-colors mb-2">
                      {srv.title}
                    </h3>
                    <p className="text-xs text-brand-on-surface-variant leading-relaxed">
                      {srv.desc}
                    </p>
                  </div>
                  <div className="relative z-10 mt-5 pt-3 border-t border-white/10 flex items-center justify-between text-xs font-bold text-brand-primary-container">
                    <span>{c.openBtn}</span>
                    <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </motion.a>
              );
            })}
          </div>

          {/* Remaining 14 live tools grouped by category */}
          <div className="mt-8 pt-6 border-t border-brand-outline-variant/10">
            <div className="text-center text-xs font-semibold uppercase tracking-wider text-brand-on-surface-variant mb-5">
              {c.moreTitle}
            </div>
            <div className="space-y-4">
              {(['business', 'web', 'files'] as const).map((catKey) => {
                const items = c.moreServices.filter((item) => item.cat === catKey);
                return (
                  <div key={catKey} className="flex flex-col items-center gap-2.5">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-brand-primary-container/90">
                      {c.catLabels[catKey]}
                    </div>
                    <div className={`flex flex-wrap items-center justify-center gap-2.5 ${catKey === 'web' ? 'max-w-4xl mx-auto' : ''}`}>
                      {items.map((item) => {
                        const MIcon = item.icon;
                        const itemHref = 'ukOnly' in item && item.ukOnly ? `/${item.slug}/` : `${langPrefix}/${item.slug}/`;
                        return (
                          <a
                            key={item.slug}
                            href={itemHref}
                            className="group inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-brand-surface-container-low/60 border border-brand-outline-variant/15 hover:border-brand-primary-container/45 hover:bg-brand-surface-container-high/70 text-xs font-semibold text-brand-on-surface transition-all"
                          >
                            <MIcon className="w-3.5 h-3.5 text-brand-primary-container shrink-0" />
                            <span>{item.title}</span>
                            <ArrowUpRight className="w-3 h-3 text-brand-on-surface-variant group-hover:text-brand-primary-container group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                          </a>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* 2. 3-Step Launch Roadmap + Guarantees */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="text-center mb-10"
          >
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-brand-primary-container/10 border border-brand-primary-container/25 text-brand-primary-container text-xs font-bold uppercase tracking-wider mb-3">
              {c.stepsBadge}
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-brand-on-surface mb-3">
              {c.stepsTitle}
            </h2>
            <p className="text-sm sm:text-base text-brand-on-surface-variant max-w-2xl mx-auto">
              {c.stepsSubtitle}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {c.steps.map((step, idx) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.num}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  className="relative p-6 rounded-2xl bg-brand-surface-container-low/50 border border-brand-outline-variant/15 backdrop-blur-md"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-11 h-11 rounded-xl bg-brand-primary-container/10 border border-brand-primary-container/25 flex items-center justify-center text-brand-primary-container">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-display text-2xl font-black text-white/15">{step.num}</span>
                  </div>
                  <h3 className="font-display text-base sm:text-lg font-bold text-brand-on-surface mb-2">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-brand-on-surface-variant leading-relaxed">
                    {step.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            {c.guarantees.map((g, i) => {
              const GIcon = g.icon;
              return (
                <div
                  key={i}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs font-semibold text-emerald-200"
                >
                  <GIcon className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>{g.text}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
