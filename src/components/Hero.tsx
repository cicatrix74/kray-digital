import React from 'react';
import { 
  CalendarRange, 
  Briefcase, 
  TrendingUp, 
  Gauge, 
  Zap, 
  ShieldCheck, 
  Code2, 
  CheckCircle2, 
  Calculator, 
  ArrowUpRight 
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useUsdRate, calcUahFromUsd, formatUah } from '../utils/usdPricing';
import { normalizePhoneE164, detectContactType, getContactLiveError } from '../utils/contactValidation';

const HERO_CONTACT_TEXTS = {
  uk: {
    errContact: 'Почніть телефон з + (напр. +380...), або введіть @telegram чи email',
    errContactNeedPlus: 'Почніть номер обов’язково з + (напр. +380...)',
    errContactDigits: 'Невірна кількість цифр або код країни для цього номера',
    errContactSameDigits: 'Номер не може складатися з однакових цифр',
    errContactTg: 'Telegram: мінімум 4 латинські символи після @',
    errContactEmail: 'Допишіть коректний email (напр. name@gmail.com)',
    errEmailDomain: 'Домен цієї пошти не існує — перевірте адресу',
    checkingEmail: 'Перевіряємо поштовий домен...',
  },
  ru: {
    errContact: 'Начните телефон с + (напр. +380...), или введите @telegram либо email',
    errContactNeedPlus: 'Начните номер обязательно с + (напр. +380...)',
    errContactDigits: 'Неверное количество цифр или код страны для этого номера',
    errContactSameDigits: 'Номер не может состоять из одинаковых цифр',
    errContactTg: 'Telegram: минимум 4 латинских символа после @',
    errContactEmail: 'Допишите корректный email (напр. name@gmail.com)',
    errEmailDomain: 'Домен этой почты не существует — проверьте адрес',
    checkingEmail: 'Проверяем почтовый домен...',
  },
  en: {
    errContact: 'Start phone with + (e.g. +380...), or enter @telegram or email',
    errContactNeedPlus: 'Phone number must start with + (e.g. +380...)',
    errContactDigits: 'Invalid digit count or country code for this number',
    errContactSameDigits: 'Number cannot consist of identical digits',
    errContactTg: 'Telegram: at least 4 Latin characters after @',
    errContactEmail: 'Enter a valid email (e.g. name@gmail.com)',
    errEmailDomain: 'This email domain does not exist — please check the address',
    checkingEmail: 'Checking email domain...',
  },
};

interface HeroProps {
  onOpenCalculator: () => void;
  onOpenCases: () => void;
  onQuickLead?: (lead: { name: string; phone: string; service: string }) => void;
}

const HERO_CARD_STRINGS = {
  uk: {
    status: 'На зв’язку • Готовий до роботи',
    speedLabel: 'Google PageSpeed',
    speedSub: 'Швидке завантаження до 1.2с',
    termLabel: 'Термін запуску',
    termVal: '3–14',
    termUnit: 'днів',
    termSub: 'Оплата після результату',
    noPrepay: 'Оплата за фактом виконання робіт',
    auditBadge: 'Безкоштовний розбір за 24 години',
    guarantee: 'Фіксація термінів та умов у договорі',
    listTitle: 'Підхід до розробки',
    points: [
      'Чистий код без важких конструкторів',
      'Адаптив під мобільні, SEO та SSL-захист',
      'Інтеграція заявок у Telegram і CRM'
    ],
    footerLoc: 'Дніпро • Україна & Світ',
    footerReply: 'Відповідь за 10–15 хв'
  },
  ru: {
    status: 'На связи • Готов к работе',
    speedLabel: 'Google PageSpeed',
    speedSub: 'Быстрая загрузка до 1.2с',
    termLabel: 'Срок запуска',
    termVal: '3–14',
    termUnit: 'дней',
    termSub: 'Оплата после результата',
    noPrepay: 'Оплата по факту выполнения работ',
    auditBadge: 'Бесплатный разбор за 24 часа',
    guarantee: 'Фиксация сроков и условий в договоре',
    listTitle: 'Подход к разработке',
    points: [
      'Чистый код без тяжёлых конструкторов',
      'Адаптив под мобильные, SEO и SSL-защита',
      'Интеграция заявок в Telegram и CRM'
    ],
    footerLoc: 'Днепр • Украина и Мир',
    footerReply: 'Ответ за 10–15 мин'
  },
  en: {
    status: 'Online • Available for Projects',
    speedLabel: 'Google PageSpeed',
    speedSub: 'Fast load time < 1.2s',
    termLabel: 'Launch Timeline',
    termVal: '3–14',
    termUnit: 'days',
    termSub: 'Pay upon delivery',
    noPrepay: 'Payment upon completion of work',
    auditBadge: 'Free 24h Website Review',
    guarantee: 'Fixed timeline & clear terms',
    listTitle: 'Engineering Approach',
    points: [
      'Clean custom code without bloated builders',
      'Mobile-first layout, technical SEO & SSL',
      'Instant leads to Telegram, Email or CRM'
    ],
    footerLoc: 'Dnipro • Ukraine & Worldwide',
    footerReply: 'Reply in 10–15 min'
  }
};

export default function Hero({ onOpenCalculator, onOpenCases, onQuickLead }: HeroProps) {
  const { t, language } = useLanguage();
  const usdRate = useUsdRate();
  const cardStrings = HERO_CARD_STRINGS[language] || HERO_CARD_STRINGS.uk;
  const [quickContact, setQuickContact] = React.useState('');
  const [quickSent, setQuickSent] = React.useState(false);
  const [emailStatus, setEmailStatus] = React.useState<'idle' | 'checking' | 'valid' | 'invalid'>('idle');
  const [quickSubmitAttempted, setQuickSubmitAttempted] = React.useState(false);
  const quickInputRef = React.useRef<HTMLInputElement>(null);

  const contactTexts = HERO_CONTACT_TEXTS[language] || HERO_CONTACT_TEXTS.uk;
  const quickContactType = detectContactType(quickContact);
  const quickNormalizedPhone = quickContactType === 'phone' ? normalizePhoneE164(quickContact) : null;
  const quickLiveError =
    quickContactType === 'email' && emailStatus === 'invalid'
      ? contactTexts.errEmailDomain
      : getContactLiveError(quickContact, contactTexts);
  const isQuickReady =
    Boolean(quickContactType) &&
    (quickContactType !== 'email' || emailStatus === 'valid');

  React.useEffect(() => {
    if (quickContactType !== 'email') {
      setEmailStatus('idle');
      return;
    }
    const emailVal = quickContact.trim();
    setEmailStatus('checking');
    const timer = window.setTimeout(async () => {
      try {
        const res = await fetch('/api/verify/check-email', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: emailVal }),
        });
        const data = await res.json();
        setEmailStatus(data?.success ? 'valid' : 'invalid');
      } catch {
        setEmailStatus('idle');
      }
    }, 400);
    return () => window.clearTimeout(timer);
  }, [quickContact, quickContactType]);

  const handleQuickSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickContact.trim()) {
      setQuickSubmitAttempted(true);
      quickInputRef.current?.focus();
      return;
    }
    if (!isQuickReady) return;
    const val = quickNormalizedPhone || quickContact.trim();
    if (onQuickLead) {
      onQuickLead({
        name: 'Швидка заявка (Hero)',
        phone: val,
        service: language === 'ru' ? 'Бесплатный аудит / расчёт' : language === 'en' ? 'Free Audit & Estimate' : 'Безкоштовний аудит / розрахунок'
      });
    }
    setQuickSent(true);
    setQuickContact('');
  };

  return (
    <section className="relative min-h-[calc(100vh-80px)] flex items-center overflow-hidden py-12 lg:py-20" id="hero-section">
      {/* Decorative Gradient Blobs (Desktop only to prevent mobile GPU compositing delays) */}
      <div className="hidden sm:block absolute top-1/4 -right-1/4 w-1/2 h-1/2 bg-cyan-500/10 blur-[140px] rounded-full pointer-events-none" />
      <div className="hidden sm:block absolute -bottom-1/4 -left-1/4 w-1/2 h-1/2 bg-indigo-500/10 blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-10 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Title, Description & Action Buttons (7 cols) */}
          <div className="lg:col-span-7">
            {/* Animated Badge */}
            <div
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-primary-container/10 border border-brand-primary-container/20 mb-8 text-brand-primary-container text-xs font-semibold uppercase tracking-wider"
              id="hero-badge"
            >
              <span className="w-2.5 h-2.5 rounded-full bg-brand-primary-container animate-pulse shadow-glow"></span>
              {t.hero.badge}
            </div>

            {/* Heading - Instant 100% opacity for sub-second LCP */}
            <h1
              className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold text-brand-on-surface mb-6 leading-tight tracking-tight"
              id="hero-title"
            >
              {t.hero.title_prefix}{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary-container via-cyan-300 to-brand-secondary-container">
                {t.hero.title_highlight}
              </span>
              {t.hero.title_suffix}
            </h1>

            {/* Description */}
            <p
              className="text-base sm:text-lg md:text-xl text-brand-on-surface-variant mb-8 max-w-2xl leading-relaxed font-sans"
              id="hero-description"
            >
              {t.hero.description}
            </p>

            {/* Quick 1-Field Audit / Estimate Micro-CTA */}
            <form onSubmit={handleQuickSubmit} noValidate className="mb-6 max-w-xl relative" id="hero-quick-form">
              {quickSent ? (
                <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-emerald-500/15 border border-emerald-400/35 text-emerald-300 text-xs sm:text-sm font-semibold">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>
                    {language === 'ru'
                      ? 'Заявка принята! Ответим с расчётом и аудитом в течение 10 минут.'
                      : language === 'en'
                      ? 'Request received! We will send your estimate & review within 10 minutes.'
                      : 'Заявку прийнято! Надішлемо розрахунок і аудит протягом 10 хвилин.'}
                  </span>
                </div>
              ) : (
                <div className="relative">
                  <div
                    className={`flex flex-col sm:flex-row gap-2.5 p-1.5 rounded-xl bg-[#0e1422]/85 border transition-colors ${
                      quickContact.trim()
                        ? isQuickReady
                          ? 'border-emerald-500/60'
                          : quickLiveError
                          ? 'border-rose-500/60'
                          : 'border-cyan-500/40'
                        : 'border-cyan-500/25'
                    }`}
                  >
                    <input
                      ref={quickInputRef}
                      type="text"
                      value={quickContact}
                      onChange={(e) => { setQuickContact(e.target.value); if (quickSubmitAttempted) setQuickSubmitAttempted(false); }}
                      placeholder={
                        language === 'ru'
                          ? '+380..., @username или email'
                          : language === 'en'
                          ? '+380..., @username or email'
                          : '+380..., @username або email'
                      }
                      aria-label={language === 'ru' ? 'Телефон, Telegram или Email' : 'Телефон, Telegram або Email'}
                      className="flex-1 bg-transparent px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder-gray-400 outline-none"
                    />
                    <button
                      type="submit"
                      disabled={Boolean(quickContact.trim()) && !isQuickReady}
                      className="px-5 py-2.5 rounded-lg bg-cyan-400/15 hover:bg-cyan-400/25 border border-cyan-400/40 text-cyan-200 font-bold text-xs sm:text-sm whitespace-nowrap transition-all cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-cyan-400/15"
                    >
                      {language === 'ru' ? 'Получить расчёт' : language === 'en' ? 'Get Estimate' : 'Отримати розрахунок'}
                    </button>
                  </div>
                  {((quickContact.trim() && quickLiveError) || (!quickContact.trim() && quickSubmitAttempted)) && (
                    <div
                      role="tooltip"
                      className="absolute left-0 top-full mt-2 z-30 max-w-full rounded-xl bg-[#24111c] border border-rose-500/60 px-3 py-2 text-[11px] font-semibold text-rose-200 shadow-2xl"
                    >
                      <span className="absolute -top-1.5 left-5 w-2.5 h-2.5 rotate-45 bg-[#24111c] border-l border-t border-rose-500/60" />
                      {!quickContact.trim() ? contactTexts.errContact : quickLiveError}
                    </div>
                  )}
                  {quickContact.trim() && quickContactType === 'email' && emailStatus === 'checking' && (
                    <div className="mt-1.5 text-[11px] font-semibold text-cyan-300">{contactTexts.checkingEmail}</div>
                  )}
                </div>
              )}
              <div className="mt-2.5 text-[11px] sm:text-xs text-gray-400 font-medium">
                {language === 'ru'
                  ? `Лендинг от ${formatUah(calcUahFromUsd(140, usdRate))} • Сайт-визитка от ${formatUah(calcUahFromUsd(275, usdRate))} • Магазин от ${formatUah(calcUahFromUsd(550, usdRate))}`
                  : language === 'en'
                  ? 'Landing from $140 • Business Card from $275 • Store from $550'
                  : `Лендінг від ${formatUah(calcUahFromUsd(140, usdRate))} • Сайт-візитка від ${formatUah(calcUahFromUsd(275, usdRate))} • Магазин від ${formatUah(calcUahFromUsd(550, usdRate))}`}
              </div>
            </form>

            {/* Key Trust Bullets under buttons */}
            <div
              className="pt-6 border-t border-brand-outline-variant/30 flex flex-wrap items-center gap-y-3 gap-x-6 text-xs text-brand-on-surface-variant"
            >
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span className="font-bold text-emerald-300">{cardStrings.noPrepay}</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>{cardStrings.guarantee}</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-amber-400 shrink-0" />
                <span>{cardStrings.auditBadge}</span>
              </div>
            </div>
          </div>

          {/* Right Column: Sleek Live Agency Terminal & KPI Card (5 cols) */}
          <div
            className="lg:col-span-5 relative animate-fade-in"
          >
            {/* Ambient Backlight for the card */}
            <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500/20 via-teal-500/10 to-indigo-500/20 rounded-3xl blur-xl opacity-70 group-hover:opacity-100 transition duration-1000 -z-10" />

            <div className="bg-[#0e131f]/85 backdrop-blur-xl border border-cyan-500/30 rounded-2xl p-6 shadow-2xl shadow-cyan-950/50 flex flex-col gap-5">
              
              {/* Window Header */}
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block"></span>
                  <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block"></span>
                  <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block"></span>
                  <span className="ml-2 font-mono text-[11px] text-gray-400">kray-digital.pp.ua</span>
                </div>
                <div className="flex items-center gap-1.5 text-[11px] text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-full font-medium">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                  {cardStrings.status}
                </div>
              </div>

              {/* Modest Realistic Metrics */}
              <div className="grid grid-cols-2 gap-3.5">
                <div className="bg-[#141b2b]/90 border border-cyan-500/20 rounded-xl p-4 flex flex-col justify-between">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-gray-300 font-medium flex items-center gap-1.5">
                      <Gauge className="w-4 h-4 text-emerald-400" />
                      {cardStrings.speedLabel}
                    </span>
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="font-display text-3xl font-extrabold text-emerald-400">90+</span>
                    <span className="text-xs text-gray-400">/ 100</span>
                  </div>
                  <span className="text-[11px] text-gray-400 mt-1">{cardStrings.speedSub}</span>
                </div>

                <div className="bg-[#141b2b]/90 border border-cyan-500/20 rounded-xl p-4 flex flex-col justify-between">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-gray-300 font-medium flex items-center gap-1.5">
                      <Zap className="w-4 h-4 text-cyan-400" />
                      {cardStrings.termLabel}
                    </span>
                  </div>
                  <div className="flex items-baseline gap-1.5">
                    <span className="font-display text-3xl font-extrabold text-cyan-400">{cardStrings.termVal}</span>
                    <span className="text-xs text-gray-400">{cardStrings.termUnit}</span>
                  </div>
                  <span className="text-[11px] text-gray-400 mt-1">{cardStrings.termSub}</span>
                </div>
              </div>

              {/* Clean Engineering Principles */}
              <div className="bg-[#0b101b]/90 border border-white/10 rounded-xl p-4 space-y-2.5">
                <div className="text-xs font-semibold text-gray-300 flex items-center gap-1.5">
                  <Code2 className="w-4 h-4 text-cyan-400" />
                  <span>{cardStrings.listTitle}</span>
                </div>
                <ul className="space-y-2">
                  {cardStrings.points.map((pt) => (
                    <li key={pt} className="flex items-center gap-2 text-xs text-gray-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Subtle Footer Strip */}
              <div className="flex items-center justify-between text-[11px] text-gray-400 pt-1">
                <span>{cardStrings.footerLoc}</span>
                <span className="text-emerald-400 font-medium">{cardStrings.footerReply}</span>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}


