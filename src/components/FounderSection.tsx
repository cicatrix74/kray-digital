import React from 'react';
import { MapPin, Clock, Send, ShieldCheck, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface FounderSectionProps {
  onScrollToContact: () => void;
  onSelectService: (serviceName: string) => void;
}

const COPY = {
  uk: {
    badge: 'Особиста відповідальність • Дніпро',
    title: 'Хто безпосередньо веде ваш проєкт',
    name: 'Олександр Край',
    role: 'Засновник KRAY DIGITAL • Lead Full-Stack розробник',
    bio: 'Особисто занурююсь у бізнес-задачу, проєктую архітектуру, код та SEO — без менеджерів-посередників і шаблонних конструкторів. Працюємо з клієнтами по всій Україні та за кордоном.',
    location: 'Дніпро • Україна & Світ',
    replyTime: 'Відповідь за 10 хв',
    guarantee: 'Оплата після результату',
    pricingTitle: 'Прозорі орієнтири вартості',
    prices: [
      { label: 'Лендінг під рекламу', price: 'від 6 000 ₴', term: '3–5 днів', svc: 'Лендінг' },
      { label: 'Сайт-візитка', price: 'від 11 500 ₴', term: '10–14 днів', svc: 'Сайт-візитка' },
      { label: 'Корпоративний / Магазин', price: 'від 17 500 ₴', term: '14–30 днів', svc: 'Інтернет-магазин' },
    ],
    ctaPrimary: 'Обговорити мій проєкт',
    ctaTg: 'Написати в Telegram',
  },
  ru: {
    badge: 'Личная ответственность • Днепр',
    title: 'Кто непосредственно ведёт ваш проект',
    name: 'Александр Край',
    role: 'Основатель KRAY DIGITAL • Lead Full-Stack разработчик',
    bio: 'Лично погружаюсь в бизнес-задачу, проектирую архитектуру, код и SEO — без менеджеров-посредников и шаблонных конструкторов. Работаем по всей Украине и с зарубежными проектами.',
    location: 'Днепр • Украина и Мир',
    replyTime: 'Ответ за 10 мин',
    guarantee: 'Оплата после результата',
    pricingTitle: 'Прозрачные ориентиры стоимости',
    prices: [
      { label: 'Лендинг под рекламу', price: 'от 6 000 ₴', term: '3–5 дней', svc: 'Лендинг' },
      { label: 'Сайт-визитка', price: 'от 11 500 ₴', term: '10–14 дней', svc: 'Сайт-визитка' },
      { label: 'Корпоративный / Магазин', price: 'от 17 500 ₴', term: '14–30 дней', svc: 'Интернет-магазин' },
    ],
    ctaPrimary: 'Обсудить мой проект',
    ctaTg: 'Написать в Telegram',
  },
  en: {
    badge: 'Direct Accountability • Dnipro',
    title: 'Who leads your project directly',
    name: 'Oleksandr Kray',
    role: 'Founder of KRAY DIGITAL • Lead Full-Stack Engineer',
    bio: 'I personally handle architecture, full-stack engineering, and technical SEO — no middlemen or bloated templates. Working with clients across Ukraine, Europe, and the US.',
    location: 'Dnipro • Ukraine & Worldwide',
    replyTime: 'Reply in 10 min',
    guarantee: 'Pay upon delivery',
    pricingTitle: 'Transparent Starting Ranges',
    prices: [
      { label: 'High-Converting Landing Page', price: 'from $140', term: '3–5 days', svc: 'Landing Page' },
      { label: 'Business Card Website', price: 'from $275', term: '10–14 days', svc: 'Business Card Site' },
      { label: 'Corporate / E-Commerce', price: 'from $410', term: '14–30 days', svc: 'Online Store' },
    ],
    ctaPrimary: 'Discuss My Project',
    ctaTg: 'Message on Telegram',
  },
};

export default function FounderSection({ onScrollToContact, onSelectService }: FounderSectionProps) {
  const { language } = useLanguage();
  const c = COPY[language] || COPY.uk;

  return (
    <section className="py-16 md:py-20 relative" id="founder-section">
      <div className="max-w-7xl mx-auto px-4 md:px-10">
        <div className="bg-brand-surface-container-high/75 border border-cyan-500/20 rounded-2xl p-6 md:p-10 shadow-2xl flex flex-col sm:flex-row gap-6 md:gap-8 items-start sm:items-center">
          {/* Portrait & Bio */}
          <div className="relative shrink-0">
            <img
              src="/images/founder-portrait.jpg"
              alt={c.name}
              width={112}
              height={112}
              loading="lazy"
              className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl object-cover border-2 border-cyan-400/50 shadow-lg shadow-cyan-950/50"
            />
            <span className="absolute -bottom-1.5 -right-1.5 w-4 h-4 rounded-full bg-emerald-400 border-2 border-[#0c111d]" aria-hidden="true" />
          </div>

          <div className="space-y-3 flex-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/25 text-cyan-300 text-[11px] font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              {c.badge}
            </div>
            <h2 className="font-display text-2xl md:text-3xl font-extrabold text-brand-on-surface leading-tight">
              {c.title}
            </h2>
            <div>
              <div className="text-base font-bold text-white">{c.name}</div>
              <div className="text-xs font-medium text-cyan-300">{c.role}</div>
            </div>
            <p className="text-xs sm:text-sm text-brand-on-surface-variant leading-relaxed max-w-3xl">
              {c.bio}
            </p>

            <div className="flex flex-wrap gap-3 pt-1 text-[11px] text-gray-300">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/5 border border-white/10">
                <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                {c.location}
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 font-semibold">
                <Clock className="w-3.5 h-3.5" />
                {c.replyTime}
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/5 border border-white/10">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                {c.guarantee}
              </span>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={onScrollToContact}
                className="bg-brand-primary-container text-[#00363a] font-bold text-xs py-3 px-6 rounded-lg hover:brightness-110 transition-all cursor-pointer"
              >
                {c.ctaPrimary}
              </button>
              <a
                href="https://t.me/kray_digital_dev"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 border border-cyan-400/35 text-cyan-300 hover:bg-cyan-500/10 font-semibold text-xs py-3 px-5 rounded-lg transition-all"
              >
                <Send className="w-3.5 h-3.5" />
                {c.ctaTg}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
