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
  Briefcase,
  Calculator,
  Truck,
  FileSpreadsheet,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const COPY = {
  uk: {
    servicesBadge: 'Власні продукти в продакшені',
    servicesTitle: 'Діючі сервіси — протестуйте прямо зараз',
    servicesSubtitle:
      '18 живих веб-додатків на цьому ж домені у 4 зрозумілих категоріях. Відкрийте будь-який у 1 клік і оцініть швидкість та якість.',
    categories: [
      {
        id: 'monitoring',
        title: 'Моніторинг',
        subtitle: 'Ситуація в реальному часі',
        badge: 'LIVE',
        tone: 'rose',
        icon: Radar,
        items: [
          { slug: 'karta-trevog', title: 'Карта повітряних тривог', desc: 'Траєкторії цілей, статистика й прогноз', icon: Radar, img: '/images/services/karta.webp' },
          { slug: 'svitlo-dnipro', title: 'Графіки світла Дніпро', desc: 'ДТЕК / YASNO / ЦЕК та пошук по вулиці', icon: Zap, img: '/images/services/svitlo.webp' },
        ],
      },
      {
        id: 'business',
        title: 'Для бізнесу',
        subtitle: 'Калькулятори та документи',
        badge: 'БІЗНЕС',
        tone: 'amber',
        icon: Briefcase,
        items: [
          { slug: 'metal-calculator', title: 'Калькулятор металопрокату', desc: 'Вага, довжина, фарбування та PDF', icon: Calculator },
          { slug: 'delivery-calculator', title: 'Калькулятор доставки', desc: 'Маршрут, пальне, місто та трекінг', icon: Truck },
          { slug: 'doc-generator', title: 'Генератор бланків і накладних', desc: 'Рахунки, акти й ТТН у PDF', icon: FileSpreadsheet, ukOnly: true },
        ],
      },
      {
        id: 'web',
        title: 'Веб та дизайн',
        subtitle: 'Розробка, SEO й брендинг',
        badge: 'WEB',
        tone: 'cyan',
        icon: Code2,
        items: [
          { slug: 'site-audit', title: 'Аналіз сайту (1–100)', desc: 'SEO, швидкість і безпека', icon: Search },
          { slug: 'qr-generator', title: 'Генератор QR-кодів', desc: 'PNG / SVG з логотипом', icon: QrCode },
          { slug: 'favicon-generator', title: 'Генератор Favicon', desc: 'ICO / PNG та manifest', icon: Sparkles },
          { slug: 'logo-generator', title: 'Генератор логотипів', desc: 'Векторні SVG та PNG', icon: PenTool },
          { slug: 'timer-generator', title: 'Таймер у GIF', desc: 'Зворотний відлік для листів', icon: Timer },
          { slug: 'code-online', title: 'Онлайн-редактор коду', desc: 'HTML / CSS / JS наживо', icon: Terminal },
          { slug: 'url-shortener', title: 'Скорочувач посилань', desc: 'Короткі URL і статистика', icon: Link2 },
          { slug: 'password-generator', title: 'Генератор паролів', desc: 'Надійні паролі й перевірка', icon: Key },
        ],
      },
      {
        id: 'files',
        title: 'Файли і текст',
        subtitle: 'Конвертація й обробка',
        badge: 'УТИЛІТИ',
        tone: 'emerald',
        icon: ImageIcon,
        items: [
          { slug: 'konvertor-webp', title: 'Конвертер WebP / AVIF', desc: 'Пакетне стиснення для PageSpeed', icon: ImageIcon },
          { slug: 'pdf-to-jpg', title: 'PDF у JPG', desc: 'Сторінки PDF у чіткі фото', icon: FileText },
          { slug: 'photoeditor', title: 'Онлайн фоторедактор', desc: 'Обрізка, фільтри й текст', icon: Sliders },
          { slug: 'generator-gif', title: 'Генератор GIF', desc: 'Відеофрагменти в легкий GIF', icon: Film },
          { slug: 'text-cleaner', title: 'Очищувач тексту', desc: 'Видалення зайвих символів і ШІ', icon: Eraser },
        ],
      },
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
      '18 живых веб-приложений на этом же домене в 4 понятных категориях. Откройте любой в 1 клик и оцените скорость и качество.',
    categories: [
      {
        id: 'monitoring',
        title: 'Мониторинг',
        subtitle: 'Ситуация в реальном времени',
        badge: 'LIVE',
        tone: 'rose',
        icon: Radar,
        items: [
          { slug: 'karta-trevog', title: 'Карта воздушных тревог', desc: 'Траектории целей, статистика и прогноз', icon: Radar, img: '/images/services/karta.webp' },
          { slug: 'svitlo-dnipro', title: 'Графики света Днепр', desc: 'ДТЭК / YASNO / ЦЭК и поиск по улице', icon: Zap, img: '/images/services/svitlo.webp' },
        ],
      },
      {
        id: 'business',
        title: 'Для бизнеса',
        subtitle: 'Калькуляторы и документы',
        badge: 'БИЗНЕС',
        tone: 'amber',
        icon: Briefcase,
        items: [
          { slug: 'metal-calculator', title: 'Калькулятор металлопроката', desc: 'Вес, длина, покраска и PDF', icon: Calculator },
          { slug: 'delivery-calculator', title: 'Калькулятор доставки', desc: 'Маршрут, топливо, город и трекинг', icon: Truck },
          { slug: 'doc-generator', title: 'Генератор бланков (UA)', desc: 'Счета, акты и ТТН в PDF', icon: FileSpreadsheet, ukOnly: true },
        ],
      },
      {
        id: 'web',
        title: 'Веб и дизайн',
        subtitle: 'Разработка, SEO и брендинг',
        badge: 'WEB',
        tone: 'cyan',
        icon: Code2,
        items: [
          { slug: 'site-audit', title: 'Анализ сайта (1–100)', desc: 'SEO, скорость и безопасность', icon: Search },
          { slug: 'qr-generator', title: 'Генератор QR-кодов', desc: 'PNG / SVG с логотипом', icon: QrCode },
          { slug: 'favicon-generator', title: 'Генератор Favicon', desc: 'ICO / PNG и manifest', icon: Sparkles },
          { slug: 'logo-generator', title: 'Генератор логотипов', desc: 'Векторные SVG и PNG', icon: PenTool },
          { slug: 'timer-generator', title: 'Таймер в GIF', desc: 'Обратный отсчёт для писем', icon: Timer },
          { slug: 'code-online', title: 'Онлайн-редактор кода', desc: 'HTML / CSS / JS вживую', icon: Terminal },
          { slug: 'url-shortener', title: 'Сокращатель ссылок', desc: 'Короткие URL и статистика', icon: Link2 },
          { slug: 'password-generator', title: 'Генератор паролей', desc: 'Надёжные пароли и проверка', icon: Key },
        ],
      },
      {
        id: 'files',
        title: 'Файлы и текст',
        subtitle: 'Конвертация и обработка',
        badge: 'УТИЛИТЫ',
        tone: 'emerald',
        icon: ImageIcon,
        items: [
          { slug: 'konvertor-webp', title: 'Конвертер WebP / AVIF', desc: 'Пакетное сжатие для PageSpeed', icon: ImageIcon },
          { slug: 'pdf-to-jpg', title: 'PDF в JPG', desc: 'Страницы PDF в чёткие фото', icon: FileText },
          { slug: 'photoeditor', title: 'Онлайн фоторедактор', desc: 'Обрезка, фильтры и текст', icon: Sliders },
          { slug: 'generator-gif', title: 'Генератор GIF', desc: 'Видеофрагменты в лёгкий GIF', icon: Film },
          { slug: 'text-cleaner', title: 'Очиститель текста', desc: 'Удаление лишних символов и ИИ', icon: Eraser },
        ],
      },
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
      '18 fast web applications running on this domain across 4 clean categories. Open any tool in one click to see our quality firsthand.',
    categories: [
      {
        id: 'monitoring',
        title: 'Monitoring',
        subtitle: 'Live real-time trackers',
        badge: 'LIVE',
        tone: 'rose',
        icon: Radar,
        items: [
          { slug: 'karta-trevog', title: 'Air Alert Live Map', desc: 'Trajectories, stats & forecast', icon: Radar, img: '/images/services/karta.webp' },
          { slug: 'svitlo-dnipro', title: 'Dnipro Power Schedules', desc: 'DTEK / YASNO / CEK by street', icon: Zap, img: '/images/services/svitlo.webp' },
        ],
      },
      {
        id: 'business',
        title: 'For Business',
        subtitle: 'Calculators & documents',
        badge: 'BUSINESS',
        tone: 'amber',
        icon: Briefcase,
        items: [
          { slug: 'metal-calculator', title: 'Metal Weight Calculator', desc: 'Weight, length, paint & PDF', icon: Calculator },
          { slug: 'delivery-calculator', title: 'Delivery Calculator', desc: 'Route, fuel, city & tracking', icon: Truck },
          { slug: 'doc-generator', title: 'UA Accounting Docs', desc: 'Invoices, acts & PDF export', icon: FileSpreadsheet, ukOnly: true },
        ],
      },
      {
        id: 'web',
        title: 'Web & Design',
        subtitle: 'Dev, SEO & branding',
        badge: 'WEB',
        tone: 'cyan',
        icon: Code2,
        items: [
          { slug: 'site-audit', title: 'Website Audit (1–100)', desc: 'SEO, speed & security', icon: Search },
          { slug: 'qr-generator', title: 'QR Code Generator', desc: 'Custom PNG / SVG with logo', icon: QrCode },
          { slug: 'favicon-generator', title: 'Favicon Generator', desc: 'ICO / PNG & manifest', icon: Sparkles },
          { slug: 'logo-generator', title: 'Logo Generator', desc: 'Vector SVG & PNG', icon: PenTool },
          { slug: 'timer-generator', title: 'GIF Timer', desc: 'Countdown GIFs for email', icon: Timer },
          { slug: 'code-online', title: 'Online Code Editor', desc: 'HTML / CSS / JS live preview', icon: Terminal },
          { slug: 'url-shortener', title: 'URL Shortener', desc: 'Short links & click stats', icon: Link2 },
          { slug: 'password-generator', title: 'Password Generator', desc: 'Strong random passwords', icon: Key },
        ],
      },
      {
        id: 'files',
        title: 'Files & Text',
        subtitle: 'Conversion & cleanup',
        badge: 'UTILS',
        tone: 'emerald',
        icon: ImageIcon,
        items: [
          { slug: 'konvertor-webp', title: 'WebP / AVIF Converter', desc: 'Batch compression for PageSpeed', icon: ImageIcon },
          { slug: 'pdf-to-jpg', title: 'PDF to JPG', desc: 'PDF pages into crisp images', icon: FileText },
          { slug: 'photoeditor', title: 'Online Photo Editor', desc: 'Crop, filters & text overlay', icon: Sliders },
          { slug: 'generator-gif', title: 'GIF Generator', desc: 'Video clips into light GIFs', icon: Film },
          { slug: 'text-cleaner', title: 'Text Cleaner', desc: 'Strip junk & AI artifacts', icon: Eraser },
        ],
      },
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

const TONE_STYLES: Record<string, {
  icon: string;
  badge: string;
  glow: string;
  border: string;
  linkHover: string;
  dot: string;
  rowHover: string;
}> = {
  rose: {
    icon: 'text-rose-300 bg-rose-500/12 border-rose-400/25',
    badge: 'text-rose-200 bg-rose-500/15 border-rose-400/30',
    glow: 'from-rose-500/14 via-transparent to-transparent',
    border: 'border-rose-500/20 hover:border-rose-400/45',
    linkHover: 'hover:border-rose-400/45 hover:bg-rose-500/10',
    dot: 'text-rose-300',
    rowHover: 'group-hover/item:text-rose-300',
  },
  amber: {
    icon: 'text-amber-300 bg-amber-500/12 border-amber-400/25',
    badge: 'text-amber-200 bg-amber-500/15 border-amber-400/30',
    glow: 'from-amber-500/14 via-transparent to-transparent',
    border: 'border-amber-500/20 hover:border-amber-400/45',
    linkHover: 'hover:border-amber-400/45 hover:bg-amber-500/10',
    dot: 'text-amber-300',
    rowHover: 'group-hover/item:text-amber-300',
  },
  cyan: {
    icon: 'text-cyan-300 bg-cyan-500/12 border-cyan-400/25',
    badge: 'text-cyan-200 bg-cyan-500/15 border-cyan-400/30',
    glow: 'from-cyan-500/14 via-transparent to-transparent',
    border: 'border-cyan-500/20 hover:border-cyan-400/45',
    linkHover: 'hover:border-cyan-400/45 hover:bg-cyan-500/10',
    dot: 'text-cyan-300',
    rowHover: 'group-hover/item:text-cyan-300',
  },
  emerald: {
    icon: 'text-emerald-300 bg-emerald-500/12 border-emerald-400/25',
    badge: 'text-emerald-200 bg-emerald-500/15 border-emerald-400/30',
    glow: 'from-emerald-500/14 via-transparent to-transparent',
    border: 'border-emerald-500/20 hover:border-emerald-400/45',
    linkHover: 'hover:border-emerald-400/45 hover:bg-emerald-500/10',
    dot: 'text-emerald-300',
    rowHover: 'group-hover/item:text-emerald-300',
  },
};

export default function AuthorityShowcase() {
  const { language } = useLanguage();
  const c = COPY[language] || COPY.uk;
  const langPrefix = language === 'uk' ? '' : `/${language}`;

  return (
    <section className="py-20 bg-transparent relative overflow-hidden border-b border-brand-outline-variant/10" id="services-showcase-section">
      <div className="max-w-7xl mx-auto px-4 md:px-10 relative z-10 space-y-20">
        {/* 1. Live Working Services — 4 Category Cards */}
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

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
            {c.categories.map((cat, idx) => {
              const CatIcon = cat.icon;
              const tone = TONE_STYLES[cat.tone] || TONE_STYLES.cyan;
              const isRich = cat.id === 'monitoring';
              const isMedium = cat.id === 'business';
              return (
                <motion.div
                  key={cat.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className={`relative flex flex-col p-5 rounded-2xl bg-[#0b1220]/85 border ${tone.border} transition-colors duration-300 backdrop-blur-md overflow-hidden`}
                >
                  <div className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${tone.glow}`} />

                  {/* Category Header */}
                  <div className="relative z-10 flex items-start justify-between gap-2 pb-4 mb-4 border-b border-white/10">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 ${tone.icon}`}>
                        <CatIcon className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-display text-base font-bold text-brand-on-surface leading-tight truncate">
                          {cat.title}
                        </h3>
                        <p className="text-[11px] text-brand-on-surface-variant leading-snug truncate mt-0.5">
                          {cat.subtitle}
                        </p>
                      </div>
                    </div>
                    <span className={`shrink-0 inline-flex items-center gap-1 text-[10px] font-extrabold tracking-wider px-2 py-0.5 rounded-md border ${tone.badge}`}>
                      {cat.id === 'monitoring' && <span className="w-1.5 h-1.5 rounded-full bg-rose-400 animate-pulse" />}
                      {cat.items.length}
                    </span>
                  </div>

                  {/* Tool Links Inside Category Card */}
                  <div className={`relative z-10 flex flex-col flex-1 ${isRich ? 'gap-3' : isMedium ? 'gap-2.5' : 'gap-1.5'}`}>
                    {cat.items.map((item) => {
                      const ItemIcon = item.icon;
                      const itemHref = 'ukOnly' in item && item.ukOnly ? `/${item.slug}/` : `${langPrefix}/${item.slug}/`;

                      if (isRich && 'img' in item && item.img) {
                        return (
                          <a
                            key={item.slug}
                            href={itemHref}
                            className={`group/item relative flex-1 min-h-[126px] flex flex-col justify-end p-3.5 rounded-xl border border-white/10 ${tone.linkHover} overflow-hidden transition-all duration-300`}
                          >
                            <img
                              src={item.img}
                              alt=""
                              aria-hidden="true"
                              loading="lazy"
                              className="absolute inset-0 w-full h-full object-cover opacity-55 group-hover/item:opacity-80 group-hover/item:scale-105 transition-all duration-500"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#080d18]/95 via-[#080d18]/55 to-[#080d18]/20" />
                            <div className="relative z-10 flex items-end justify-between gap-2">
                              <div className="min-w-0">
                                <div className="inline-flex items-center gap-1.5 text-[13px] font-bold text-white leading-snug">
                                  <ItemIcon className={`w-3.5 h-3.5 shrink-0 ${tone.dot}`} />
                                  <span className="truncate">{item.title}</span>
                                </div>
                                <div className="text-[11px] text-gray-300/90 leading-snug mt-0.5 line-clamp-2">
                                  {item.desc}
                                </div>
                              </div>
                              <ArrowUpRight className="w-4 h-4 text-gray-300 group-hover/item:text-white group-hover/item:translate-x-0.5 group-hover/item:-translate-y-0.5 transition-all shrink-0" />
                            </div>
                          </a>
                        );
                      }

                      if (isMedium) {
                        return (
                          <a
                            key={item.slug}
                            href={itemHref}
                            className={`group/item relative flex-1 flex items-center justify-between gap-3 p-3.5 rounded-xl bg-white/[0.03] border border-white/10 ${tone.linkHover} overflow-hidden transition-all duration-250`}
                          >
                            <ItemIcon
                              aria-hidden="true"
                              className="pointer-events-none absolute -right-2 -bottom-2 w-14 h-14 -rotate-12 text-amber-400/[0.07] group-hover/item:text-amber-400/[0.14] transition-colors"
                            />
                            <div className="relative z-10 flex items-center gap-2.5 min-w-0">
                              <div className={`w-8 h-8 rounded-lg border flex items-center justify-center shrink-0 ${tone.icon}`}>
                                <ItemIcon className="w-4 h-4" />
                              </div>
                              <div className="min-w-0">
                                <div className={`text-[12.5px] font-bold text-brand-on-surface leading-snug ${tone.rowHover} transition-colors`}>
                                  {item.title}
                                </div>
                                <div className="text-[11px] text-brand-on-surface-variant leading-snug mt-0.5">
                                  {item.desc}
                                </div>
                              </div>
                            </div>
                            <ArrowUpRight className="relative z-10 w-3.5 h-3.5 text-brand-on-surface-variant/70 group-hover/item:text-amber-300 group-hover/item:translate-x-0.5 group-hover/item:-translate-y-0.5 transition-all shrink-0" />
                          </a>
                        );
                      }

                      return (
                        <a
                          key={item.slug}
                          href={itemHref}
                          className={`group/item flex-1 flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-white/[0.025] border border-white/[0.07] ${tone.linkHover} transition-all duration-200`}
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <ItemIcon className={`w-3.5 h-3.5 shrink-0 ${tone.dot}`} />
                            <div className="min-w-0">
                              <div className={`text-[12.5px] font-semibold text-brand-on-surface leading-tight truncate ${tone.rowHover} transition-colors`}>
                                {item.title}
                              </div>
                              {cat.id === 'files' && (
                                <div className="text-[10.5px] text-brand-on-surface-variant leading-snug truncate mt-0.5">
                                  {item.desc}
                                </div>
                              )}
                            </div>
                          </div>
                          <ArrowUpRight className="w-3.5 h-3.5 text-brand-on-surface-variant/60 group-hover/item:text-brand-on-surface group-hover/item:translate-x-0.5 group-hover/item:-translate-y-0.5 transition-all shrink-0" />
                        </a>
                      );
                    })}
                  </div>
                </motion.div>
              );
            })}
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
