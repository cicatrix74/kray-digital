import React, { useState, useRef } from 'react';
import { Check, ArrowUpRight, ChevronLeft, ChevronRight, ChevronDown, ChevronUp, Tag } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useUsdRate, calcUahFromUsd, formatUah } from '../utils/usdPricing';

const CARD_USD_PRICES = [0, 140, 275, 410, 550, 830] as const;

interface PricingSectionProps {
  onSelectService: (serviceName: string) => void;
  onScrollToContact: () => void;
}

const PRICING_COPY = {
  uk: {
    topPrompt: 'Потрібне індивідуальне рішення?',
    topLink: 'Написати в Telegram',
    tabFast: 'Прискорений',
    fastBadge: '-20% часу',
    tabStandard: 'Стандарт',
    tabSlow: 'Повільний',
    saveBadge: '-15% · +40% часу',
    recommended: 'Рекомендуємо',
    promoBadge: 'Акція',
    showMore: 'Ще',
    showLess: 'Згорнути',
    cards: [
      {
        name: 'Старт / Аудит',
        priceOne: '0 ₴',
        priceTwo: '0 ₴',
        sub: 'Для знайомства та оцінки',
        desc: 'Швидкий розбір вашої задачі',
        features: [
          'Безкоштовний аудит поточного сайту або ідеї',
          'План запуску та структура ключових блоків',
          'Точний кошторис без прихованих доплат',
          'Рекомендації щодо швидкості та SEO',
          'Підбір оптимального стеку та дизайну',
          'Консультація в Telegram або телефоном',
          'Аналіз 3 ключових конкурентів у ніші',
          'Оцінка потенціалу трафіку та конверсії',
        ],
        cta: 'Отримати безкоштовно',
        svc: '',
        isAudit: true,
        featured: false,
      },
      {
        name: 'Лендінг',
        priceOne: 'від 6 000 ₴',
        priceTwo: 'від 5 500 ₴',
        sub: 'Оплата за фактом, 3–5 днів',
        desc: 'Для швидкого запуску реклами',
        features: [
          'Унікальний дизайн під вашу нішу',
          'Адаптивна верстка під телефон, планшет і ПК',
          'Google PageSpeed 90+ на мобільних',
          'Форми заявок у Telegram / Пошту / CRM',
          'Базове SEO, мета-теги та підключення GA4',
          'Хостинг, SSL-сертифікат і запуск «під ключ»',
          'Калькулятор або квіз для збору лідів',
          'Антиспам-захист форм та оптимізація WebP',
          '30 днів безкоштовної підтримки після запуску',
        ],
        cta: 'Обрати тариф',
        svc: 'Лендінг',
        isAudit: false,
        featured: false,
      },
      {
        name: 'Сайт-візитка',
        priceOne: 'від 11 500 ₴',
        priceTwo: 'від 10 000 ₴',
        sub: 'Оплата за фактом, 10–14 днів',
        desc: 'Ідеально для експертів та малого бізнесу',
        features: [
          'Стильний адаптивний дизайн під ваш бренд',
          'Головна, послуги, портфоліо, про нас і контакти',
          'Інтерактивна карта та кнопки швидкого зв’язку',
          'Заявки у Telegram / Пошту / Viber / WhatsApp',
          'Google PageSpeed 90+ та базове SEO',
          'Підключення домену, SSL та аналітики',
          'Блок відгуків, сертифікатів і FAQ',
          'Мікророзмітка Schema.org для пошуку Google',
          '30 днів безкоштовної технічної підтримки',
        ],
        cta: 'Обрати тариф',
        svc: 'Сайт-візитка',
        isAudit: false,
        featured: true,
      },
      {
        name: 'Корпоративний сайт',
        priceOne: 'від 17 500 ₴',
        priceTwo: 'від 15 000 ₴',
        sub: 'Оплата за фактом, 14–25 днів',
        desc: 'Все, що в Лендінгу, плюс:',
        features: [
          'Багатосторінкова структура, кейси та блог',
          'Зручна CMS-адмінка для редагування контенту',
          'Мультимовність та перемикач мов (UA/RU/EN)',
          'Технічна SEO-оптимізація та мікророзмітка',
          'Інтеграція форм із CRM та Telegram-ботом',
          'Висока швидкість і захист від спаму',
          'Сторінки команди, вакансій і партнерів',
          'Автоматичний sitemap.xml та OpenGraph',
          'Навчання команди роботі з адмінкою',
        ],
        cta: 'Обрати тариф',
        svc: 'Корпоративний сайт',
        isAudit: false,
        featured: false,
      },
      {
        name: 'Інтернет-магазин',
        priceOne: 'від 23 000 ₴',
        priceTwo: 'від 20 000 ₴',
        sub: 'Оплата етапами, 14–30 днів',
        desc: 'Повноцінні онлайн-продажі 24/7:',
        features: [
          'Каталог товарів, розумні фільтри та пошук',
          'Кошик, швидке замовлення та онлайн-оплата',
          'Інтеграції API (Нова Пошта, CRM, Telegram-бот)',
          'Особистий кабінет покупця та історія замовлень',
          'SEO-фільтри, мікророзмітка товарів та фід',
          'Пріоритетна підтримка та навчання роботі',
          'Імпорт/експорт прайсів (Excel, XML, YML)',
          'Промокоди, знижки та статуси доставки',
          'Підключення LiqPay / Monobank / WayForPay',
        ],
        cta: 'Обрати тариф',
        svc: 'Інтернет-магазин',
        isAudit: false,
        featured: false,
      },
      {
        name: 'Індивідуальна CRM',
        priceOne: 'від 34 500 ₴',
        priceTwo: 'від 29 500 ₴',
        sub: 'Оплата етапами, 20–40 днів',
        desc: 'Автоматизація під ваші процеси:',
        features: [
          'Воронки продажів, клієнти, задачі та аналітика',
          'Гнучкі ролі доступу, логування та звіти',
          'Інтеграція телефонії, пошти, API та Telegram',
          'Автоматизація нагадувань і генерація документів',
          'Індивідуальні дашборди під KPI керівника',
          'Виділений сервер, бекапи та підтримка',
          'Складський облік, фінанси та каса',
          'Експорт звітів у Excel / PDF в один клік',
          'Масштабування та допрацювання під ріст бізнесу',
        ],
        cta: 'Обрати тариф',
        svc: 'Індивідуальна CRM',
        isAudit: false,
        featured: false,
      },
    ],
  },
  ru: {
    topPrompt: 'Нужно индивидуальное решение?',
    topLink: 'Написать в Telegram',
    tabFast: 'Ускоренный',
    fastBadge: '-20% срока',
    tabStandard: 'Стандарт',
    tabSlow: 'Медленный',
    saveBadge: '-15% · +40% срока',
    recommended: 'Рекомендуем',
    promoBadge: 'Акция',
    showMore: 'Ещё',
    showLess: 'Свернуть',
    cards: [
      {
        name: 'Старт / Аудит',
        priceOne: '0 ₴',
        priceTwo: '0 ₴',
        sub: 'Для знакомства и оценки',
        desc: 'Быстрый разбор вашей задачи',
        features: [
          'Бесплатный аудит текущего сайта или идеи',
          'План запуска и структура ключевых блоков',
          'Точная смета без скрытых доплат',
          'Рекомендации по скорости и SEO',
          'Подбор оптимального стека и дизайна',
          'Консультация в Telegram или по телефону',
          'Анализ 3 ключевых конкурентов в нише',
          'Оценка потенциала трафика и конверсии',
        ],
        cta: 'Получить бесплатно',
        svc: '',
        isAudit: true,
        featured: false,
      },
      {
        name: 'Лендинг',
        priceOne: 'от 6 000 ₴',
        priceTwo: 'от 5 500 ₴',
        sub: 'Оплата по факту, 3–5 дней',
        desc: 'Для быстрого запуска рекламы',
        features: [
          'Уникальный дизайн под вашу нишу',
          'Адаптивная вёрстка под телефон, планшет и ПК',
          'Google PageSpeed 90+ на мобильных',
          'Формы заявок в Telegram / Почту / CRM',
          'Базовое SEO, мета-теги и подключение GA4',
          'Хостинг, SSL-сертификат и запуск «под ключ»',
          'Калькулятор или квиз для сбора лидов',
          'Антиспам-защита форм и оптимизация WebP',
          '30 дней бесплатной поддержки после запуска',
        ],
        cta: 'Выбрать тариф',
        svc: 'Лендинг',
        isAudit: false,
        featured: false,
      },
      {
        name: 'Сайт-визитка',
        priceOne: 'от 11 500 ₴',
        priceTwo: 'от 10 000 ₴',
        sub: 'Оплата по факту, 10–14 дней',
        desc: 'Идеально для экспертов и малого бизнеса',
        features: [
          'Стильный адаптивный дизайн под ваш бренд',
          'Главная, услуги, портфолио, о нас и контакты',
          'Интерактивная карта и кнопки быстрой связи',
          'Заявки в Telegram / Почту / Viber / WhatsApp',
          'Google PageSpeed 90+ и базовое SEO',
          'Подключение домена, SSL и аналитики',
          'Блок отзывов, сертификатов и FAQ',
          'Микроразметка Schema.org для поиска Google',
          '30 дней бесплатной технической поддержки',
        ],
        cta: 'Выбрать тариф',
        svc: 'Сайт-визитка',
        isAudit: false,
        featured: true,
      },
      {
        name: 'Корпоративный сайт',
        priceOne: 'от 17 500 ₴',
        priceTwo: 'от 15 000 ₴',
        sub: 'Оплата по факту, 14–25 дней',
        desc: 'Всё, что в Лендинге, плюс:',
        features: [
          'Многостраничная структура, кейсы и блог',
          'Удобная CMS-админка для редактирования',
          'Мультиязычность и переключатель (UA/RU/EN)',
          'Техническое SEO и микроразметка',
          'Интеграция форм с CRM и Telegram-ботом',
          'Высокая скорость и защита от спама',
          'Страницы команды, вакансий и партнёров',
          'Автоматический sitemap.xml и OpenGraph',
          'Обучение команды работе с админкой',
        ],
        cta: 'Выбрать тариф',
        svc: 'Корпоративный сайт',
        isAudit: false,
        featured: false,
      },
      {
        name: 'Интернет-магазин',
        priceOne: 'от 23 000 ₴',
        priceTwo: 'от 20 000 ₴',
        sub: 'Оплата этапами, 14–30 дней',
        desc: 'Полноценные онлайн-продажи 24/7:',
        features: [
          'Каталог товаров, умные фильтры и поиск',
          'Корзина, быстрый заказ и онлайн-оплата',
          'Интеграции API (Новая Почта, CRM, Telegram-бот)',
          'Личный кабинет покупателя и история заказов',
          'SEO-фильтры, микроразметка товаров и фид',
          'Приоритетная поддержка и обучение работе',
          'Импорт/экспорт прайсов (Excel, XML, YML)',
          'Промокоды, скидки и статусы доставки',
          'Подключение LiqPay / Monobank / WayForPay',
        ],
        cta: 'Выбрать тариф',
        svc: 'Интернет-магазин',
        isAudit: false,
        featured: false,
      },
      {
        name: 'Индивидуальный CRM',
        priceOne: 'от 34 500 ₴',
        priceTwo: 'от 29 500 ₴',
        sub: 'Оплата этапами, 20–40 дней',
        desc: 'Автоматизация под ваши процессы:',
        features: [
          'Воронки продаж, клиенты, задачи и аналитика',
          'Гибкие роли доступа, логи и отчётность',
          'Интеграция телефонии, почты, API и Telegram',
          'Автоматизация напоминаний и документов',
          'Индивидуальные дашборды под KPI',
          'Выделенный сервер, бэкапы и поддержка',
          'Складской учёт, финансы и касса',
          'Экспорт отчётов в Excel / PDF в один клик',
          'Масштабирование под рост вашего бизнеса',
        ],
        cta: 'Выбрать тариф',
        svc: 'Индивидуальный CRM',
        isAudit: false,
        featured: false,
      },
    ],
  },
  en: {
    topPrompt: 'Looking for custom enterprise solutions?',
    topLink: 'Message on Telegram',
    tabFast: 'Fast',
    fastBadge: '20% faster',
    tabStandard: 'Standard',
    tabSlow: 'Relaxed',
    saveBadge: '-15% · +40% time',
    recommended: 'Recommended',
    promoBadge: 'Promo',
    showMore: 'More',
    showLess: 'Show less',
    cards: [
      {
        name: 'Free Audit',
        priceOne: '$0',
        priceTwo: '$0',
        sub: 'Start for free',
        desc: 'Quick review of your idea or site',
        features: [
          'Free UX & PageSpeed review of your site or idea',
          'Clear launch roadmap & key section architecture',
          'Fixed transparent estimate with no hidden fees',
          'Performance & technical SEO recommendations',
          'Optimal tech stack & design direction',
          '1-on-1 consultation via Telegram or phone',
          'Analysis of 3 key niche competitors',
          'Traffic & conversion growth assessment',
        ],
        cta: 'Get started',
        svc: '',
        isAudit: true,
        featured: false,
      },
      {
        name: 'Landing Page',
        priceOne: '$140',
        priceTwo: '$120',
        sub: 'Pay upon delivery, 3–5 days',
        desc: 'Best for paid traffic & leads',
        features: [
          'Custom design tailored to your niche',
          'Responsive layout for mobile, tablet & desktop',
          'Google PageSpeed 90+ Mobile & Desktop',
          'Instant Telegram / Email / CRM lead alerts',
          'On-page SEO, meta tags & GA4 analytics setup',
          'Hosting, SSL certificate & turnkey launch',
          'Interactive quiz or cost calculator for leads',
          'Anti-spam protection & WebP optimization',
          '30 days of free post-launch support',
        ],
        cta: 'Select plan',
        svc: 'Landing Page',
        isAudit: false,
        featured: false,
      },
      {
        name: 'Business Card Site',
        priceOne: '$275',
        priceTwo: '$235',
        sub: 'Pay upon delivery, 10–14 days',
        desc: 'Ideal for experts & small business',
        features: [
          'Clean responsive design for your brand',
          'Home, services, portfolio, about & contacts',
          'Interactive map & quick contact buttons',
          'Instant Telegram / Email / Viber / WhatsApp leads',
          'Google PageSpeed 90+ & basic SEO',
          'Domain connection, SSL & GA4 analytics',
          'Reviews, certificates & FAQ sections',
          'Schema.org markup for Google Search',
          '30 days of free technical support',
        ],
        cta: 'Select plan',
        svc: 'Business Card Site',
        isAudit: false,
        featured: true,
      },
      {
        name: 'Corporate Website',
        priceOne: '$410',
        priceTwo: '$350',
        sub: 'Pay upon delivery, 14–25 days',
        desc: 'Everything in Landing, plus:',
        features: [
          'Multi-page architecture, cases & blog',
          'Intuitive admin CMS for content updates',
          'Multi-language support (UA / RU / EN)',
          'Technical SEO & Schema.org markup',
          'CRM & Telegram lead form integrations',
          'High loading speed & anti-spam protection',
          'Team, careers & partner pages',
          'Automated sitemap.xml & OpenGraph tags',
          'Team onboarding for the admin panel',
        ],
        cta: 'Select plan',
        svc: 'Corporate Website',
        isAudit: false,
        featured: false,
      },
      {
        name: 'Online Store',
        priceOne: '$550',
        priceTwo: '$470',
        sub: 'Milestone billing, 14–30 days',
        desc: 'Full-featured 24/7 e-commerce:',
        features: [
          'Product catalog, smart filters & search',
          'Cart, fast checkout & online payments',
          'Custom REST API, CRM & Telegram bots',
          'Customer account & order history',
          'SEO filters, product schema & XML feeds',
          'Priority support & team onboarding',
          'Price-list import/export (Excel, XML, YML)',
          'Promo codes, discounts & delivery tracking',
          'Stripe / LiqPay / Monobank checkout setup',
        ],
        cta: 'Select plan',
        svc: 'Online Store',
        isAudit: false,
        featured: false,
      },
      {
        name: 'Custom CRM',
        priceOne: '$830',
        priceTwo: '$705',
        sub: 'Milestone billing, 20–40 days',
        desc: 'Tailored business automation:',
        features: [
          'Sales pipelines, clients, tasks & analytics',
          'Role-based access, audit logs & reports',
          'Telephony, email, REST API & Telegram bots',
          'Automated reminders & document generation',
          'Custom executive KPI dashboards',
          'Dedicated server, backups & ongoing support',
          'Inventory, finance & cashflow tracking',
          'One-click Excel / PDF report exports',
          'Scalable architecture as your business grows',
        ],
        cta: 'Select plan',
        svc: 'Custom CRM',
        isAudit: false,
        featured: false,
      },
    ],
  },
};

function scaleSubTimeline(sub: string, mode: 'fast' | 'standard' | 'slow'): string {
  if (mode === 'standard') return sub;
  const factor = mode === 'fast' ? 0.8 : 1.4;
  return sub.replace(/(\d+)[–-](\d+)/, (_, aStr, bStr) => {
    const a = Math.max(1, Math.round(Number(aStr) * factor));
    const b = Math.max(a + 1, Math.round(Number(bStr) * factor));
    return `${a}–${b}`;
  });
}

export default function PricingSection({ onSelectService, onScrollToContact }: PricingSectionProps) {
  const { language } = useLanguage();
  const usdRate = useUsdRate();
  const c = PRICING_COPY[language] || PRICING_COPY.uk;
  const [speedMode, setSpeedMode] = useState<'fast' | 'standard' | 'slow'>('standard');
  const [expandedCards, setExpandedCards] = useState<Record<number, boolean>>({});
  const scrollRef = useRef<HTMLDivElement>(null);

  const toggleExpand = (idx: number) => {
    setExpandedCards((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const scrollCards = (dir: -1 | 1) => {
    if (!scrollRef.current) return;
    const step = scrollRef.current.clientWidth + 20;
    scrollRef.current.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  return (
    <section className="py-12 md:py-16 relative" id="pricing-section">
      <div className="max-w-7xl mx-auto px-4 md:px-10">
        {/* Section Header (matching Portfolio style) */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center gap-3 flex-wrap mb-4">
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-brand-primary-container/10 border border-brand-primary-container/20 text-brand-primary-container" aria-hidden="true">
              <Tag className="w-4 h-4" />
            </span>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-brand-on-surface">
              {language === 'en' ? 'Pricing' : 'Прайс'}
            </h2>
          </div>
          <p className="text-sm sm:text-base text-brand-on-surface-variant max-w-2xl mx-auto flex items-center justify-center gap-1.5 flex-wrap">
            <span>{c.topPrompt}</span>
            <a
              href="https://t.me/kray_digital_dev"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white hover:text-emerald-400 font-semibold inline-flex items-center gap-0.5 transition-colors"
            >
              <span>{c.topLink}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </p>
        </div>

        {/* Speed Mode Toggle + Scroll Arrows */}
        <div className="relative flex justify-center items-center mb-10">
          <div className="inline-grid grid-cols-3 p-1 rounded-lg bg-[#0d1118] border border-white/15 gap-0.5">
            <button
              type="button"
              onClick={() => setSpeedMode('fast')}
              className={`px-4 sm:px-6 py-2 rounded-md text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                speedMode === 'fast'
                  ? 'bg-[#2a313c] text-white shadow'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              {c.tabFast}
            </button>
            <button
              type="button"
              onClick={() => setSpeedMode('standard')}
              className={`px-4 sm:px-6 py-2 rounded-md text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                speedMode === 'standard'
                  ? 'bg-[#2a313c] text-white shadow'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              {c.tabStandard}
            </button>
            <button
              type="button"
              onClick={() => setSpeedMode('slow')}
              className={`px-4 sm:px-6 py-2 rounded-md text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                speedMode === 'slow'
                  ? 'bg-[#2a313c] text-white shadow'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              {c.tabSlow}
            </button>
          </div>
          <div className="hidden md:flex items-center gap-2 absolute right-0">
            <button
              type="button"
              onClick={() => scrollCards(-1)}
              aria-label="Scroll left"
              className="w-9 h-9 rounded-lg bg-[#0d1118] border border-white/15 hover:border-white/30 text-gray-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollCards(1)}
              aria-label="Scroll right"
              className="w-9 h-9 rounded-lg bg-[#0d1118] border border-white/15 hover:border-white/30 text-gray-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Horizontal Scrollable Pricing Cards */}
        <div
          ref={scrollRef}
          className="flex gap-5 overflow-x-auto pb-2 snap-x snap-mandatory scroll-smooth items-stretch [&::-webkit-scrollbar]:hidden [scrollbar-width:none] [-ms-overflow-style:none]"
        >
          {c.cards.map((card, idx) => {
            const usd = CARD_USD_PRICES[idx] || 0;
            const priceMult = speedMode === 'fast' ? 1.2 : speedMode === 'slow' ? 0.85 : 1;
            const displayPrice =
              language === 'en'
                ? usd === 0
                  ? '$0'
                  : `$${Math.round(usd * priceMult)}`
                : usd === 0
                ? '0 ₴'
                : `${language === 'ru' ? 'от' : 'від'} ${formatUah(
                    calcUahFromUsd(usd * priceMult, usdRate)
                  )}`;
            const displaySub = card.isAudit ? card.sub : scaleSubTimeline(card.sub, speedMode);
            return (
              <div
                key={card.name}
                className={`w-[85vw] sm:w-[calc((100%-20px)/2)] lg:w-[calc((100%-40px)/3)] shrink-0 snap-start relative rounded-xl p-6 flex flex-col justify-between transition-all ${
                  card.featured
                    ? 'bg-[#0b1514]/95 border border-emerald-400/70 shadow-[0_0_32px_rgba(52,211,153,0.12)]'
                    : 'bg-[#0c1017]/90 border border-white/12 hover:border-white/25'
                }`}
                style={
                  card.featured
                    ? {
                        backgroundImage:
                          'radial-gradient(rgba(52,211,153,0.14) 1px, transparent 1px)',
                        backgroundSize: '14px 14px',
                      }
                    : undefined
                }
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <h3
                      className={`text-base font-bold ${
                        card.featured ? 'text-emerald-400' : 'text-white'
                      }`}
                    >
                      {card.name}
                    </h3>
                    {card.featured && (
                      <span className="px-2 py-0.5 text-[11px] font-semibold rounded border border-emerald-400/40 bg-emerald-400/10 text-emerald-300">
                        {c.recommended}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2.5 flex-wrap mb-2">
                    <div className="font-display text-3xl sm:text-[34px] font-extrabold text-white tracking-tight">
                      {displayPrice}
                    </div>
                    {!card.isAudit && (
                      <span className="px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide rounded border border-rose-500/40 bg-rose-500/15 text-rose-300">
                        {c.promoBadge}
                      </span>
                    )}
                  </div>

                  <div className="text-xs text-gray-400 mb-1">{displaySub}</div>
                  <div className="text-xs text-gray-300 font-medium mb-6">{card.desc}</div>

                  {(() => {
                    const isExpanded = !!expandedCards[idx];
                    const COLLAPSED_COUNT = 4;
                    const visibleFeatures = isExpanded ? card.features : card.features.slice(0, COLLAPSED_COUNT);
                    const hiddenCount = Math.max(0, card.features.length - COLLAPSED_COUNT);
                    return (
                      <div className="mb-8">
                        <ul className="space-y-2.5">
                          {visibleFeatures.map((feat) => (
                            <li key={feat} className="flex items-start gap-2 text-xs text-gray-300 leading-relaxed">
                              <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                        {hiddenCount > 0 && (
                          <button
                            type="button"
                            onClick={() => toggleExpand(idx)}
                            className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-emerald-400 hover:text-emerald-300 transition-colors cursor-pointer"
                          >
                            <span>
                              {isExpanded ? c.showLess : `${c.showMore} +${hiddenCount}`}
                            </span>
                            {isExpanded ? (
                              <ChevronUp className="w-3.5 h-3.5" />
                            ) : (
                              <ChevronDown className="w-3.5 h-3.5" />
                            )}
                          </button>
                        )}
                      </div>
                    );
                  })()}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    const speedLbl =
                      speedMode === 'fast'
                        ? c.tabFast
                        : speedMode === 'slow'
                        ? c.tabSlow
                        : c.tabStandard;
                    onSelectService(
                      card.isAudit
                        ? `${card.name} (${displayPrice})`
                        : `${card.name} (${displayPrice}, ${speedLbl})`
                    );
                  }}
                  className={`w-full py-3 px-4 rounded-lg text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                    card.featured
                      ? 'bg-[#36e284] hover:brightness-110 text-[#041b11] shadow-lg shadow-emerald-500/20'
                      : 'bg-[#1f2630] hover:bg-[#2a3340] text-white border border-white/10'
                  }`}
                >
                  {card.cta}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
