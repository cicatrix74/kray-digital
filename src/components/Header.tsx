import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, ArrowRight, PhoneCall } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PhoneLink } from './ContactLinks';

interface HeaderProps {
  onOpenCalculator: () => void;
  onOpenCallback?: () => void;
  onScrollToSection: (elementId: string) => void;
  onOpenCases: () => void;
  onTopbarHiddenChange?: (hidden: boolean) => void;
}

const NAV_ITEMS = {
  uk: [
    { id: 'pricing-section', label: 'Послуги та ціни' },
    { id: 'stats-section', label: 'Переваги' },
    { id: 'services-showcase-section', label: 'Сервіси' },
    { id: 'portfolio-section', label: 'Кейси' },
    { id: 'faq-section', label: 'FAQ' },
    { id: 'contact-cta-section', label: 'Контакти' }
  ],
  ru: [
    { id: 'pricing-section', label: 'Услуги и цены' },
    { id: 'stats-section', label: 'Преимущества' },
    { id: 'services-showcase-section', label: 'Сервисы' },
    { id: 'portfolio-section', label: 'Кейсы' },
    { id: 'faq-section', label: 'FAQ' },
    { id: 'contact-cta-section', label: 'Контакты' }
  ],
  en: [
    { id: 'pricing-section', label: 'Services & Pricing' },
    { id: 'stats-section', label: 'Advantages' },
    { id: 'services-showcase-section', label: 'Live Tools' },
    { id: 'portfolio-section', label: 'Case Studies' },
    { id: 'faq-section', label: 'FAQ' },
    { id: 'contact-cta-section', label: 'Contacts' }
  ]
};

export default function Header({ onOpenCalculator, onOpenCallback, onScrollToSection, onOpenCases, onTopbarHiddenChange }: HeaderProps) {
  const { language, t } = useLanguage();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [isTopbarHidden, setIsTopbarHidden] = useState(false);
  const scrollRef = useRef({ lastY: 0, peakY: 0, velocity: 0, hidden: false, prevProgress: -1, prevSection: '' });

  useEffect(() => {
    let rafId = 0;
    const sectionIds = NAV_ITEMS.uk.map((item) => item.id);
    const updateProgress = () => {
      rafId = 0;
      const s = scrollRef.current;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0;
      if (pct !== s.prevProgress) {
        s.prevProgress = pct;
        setScrollProgress(pct);
      }

      // Скрываем верхнюю полоску при скролле вниз, показываем — вверх.
      // Двойная защита от дребезга:
      //  1. velocity — сглаженная скорость скролла (EMA), реагирует только на
      //     устойчивое направление, игнорируя одиночные осцилляции.
      //  2. peakY — самая глубокая позиция: показываем только после отката
      //     вверх на 80px от пика, а не от последнего замера.
      const cur = window.scrollY;
      const rawDelta = cur - s.lastY;
      s.lastY = cur;
      s.velocity = s.velocity * 0.8 + rawDelta * 0.2;
      s.peakY = Math.max(s.peakY, cur);

      if (cur <= 120) {
        if (s.hidden) { setIsTopbarHidden(false); s.hidden = false; onTopbarHiddenChange?.(false); }
        s.peakY = cur;
      } else if (!s.hidden && s.velocity > 2) {
        // Явное устойчивое движение вниз — скрываем.
        setIsTopbarHidden(true);
        s.hidden = true;
        onTopbarHiddenChange?.(true);
        s.peakY = cur;
      } else if (s.hidden && s.velocity < -2 && cur < s.peakY - 80) {
        // Устойчивое движение вверх + откат от пика ≥ 80px — показываем.
        setIsTopbarHidden(false);
        s.hidden = false;
        onTopbarHiddenChange?.(false);
        s.peakY = cur;
      }

      if (window.scrollY < 160) {
        if (s.prevSection !== '') { s.prevSection = ''; setActiveSection(null); }
        return;
      }

      if (docHeight > 0 && window.scrollY >= docHeight - 40) {
        const lastEl = document.getElementById(sectionIds[sectionIds.length - 1]);
        if (lastEl) {
          if (s.prevSection !== sectionIds[sectionIds.length - 1]) {
            s.prevSection = sectionIds[sectionIds.length - 1];
            setActiveSection(sectionIds[sectionIds.length - 1]);
          }
          return;
        }
      }

      let current: string | null = null;
      let bestTop = -Infinity;
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top;
        if (top <= 180 && top > bestTop) {
          bestTop = top;
          current = id;
        }
      }
      if ((current ?? '') !== s.prevSection) {
        s.prevSection = current ?? '';
        setActiveSection(current);
      }
    };
    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };
    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const callbackLabel = {
    uk: 'Замовити дзвінок',
    ru: 'Заказать звонок',
    en: 'Request Call'
  }[language] || 'Замовити дзвінок';

  const navItems = NAV_ITEMS[language] || NAV_ITEMS.uk;
  const articlesHref = language === 'uk' ? '/articles/' : `/${language}/articles/`;
  const articlesLabel = language === 'ru' ? 'Статьи' : language === 'en' ? 'Articles' : 'Статті';

  const langLinks: { code: 'uk' | 'ru' | 'en'; label: string; href: string }[] = [
    { code: 'uk', label: 'UA', href: '/' },
    { code: 'ru', label: 'RU', href: '/ru/' },
    { code: 'en', label: 'EN', href: '/en/' },
  ];

  const topbarNote =
    language === 'ru'
      ? 'Пн–Пт 09:00–18:00 • Разработка и продвижение сайтов под ключ'
      : language === 'en'
        ? 'Mon–Fri 09:00–18:00 • Turnkey Web & Growth'
        : 'Пн–Пт 09:00–18:00 • Розробка та просування сайтів під ключ';

  const handleNavClick = (elementId: string) => {
    setIsMobileMenuOpen(false);
    setTimeout(() => {
      onScrollToSection(elementId);
    }, 10);
  };

  return (
    <header className="fixed top-0 w-full z-50 bg-[#0f131e]/95 md:bg-[#0f131e]/90 md:backdrop-blur-xl border-b border-[#3b494b]/20">
      {/* Sleek Desktop Topbar */}
      <div
        className={`hidden lg:block bg-[#0a0e19]/90 border-b border-[#3b494b]/20 transition-all duration-300 ease-out ${
          isTopbarHidden ? 'max-h-0 opacity-0 border-b-transparent overflow-hidden pointer-events-none' : 'max-h-10 opacity-100 overflow-visible'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-10 h-10 flex items-center justify-between text-xs">
          <span className="text-brand-on-surface-variant/80 tracking-wide">
            {topbarNote}
          </span>
          <div className="flex items-center gap-4">
            <PhoneLink
              className="cta-phone-attract cta-delay-1 text-xs px-3.5 py-1.5 rounded-lg border border-brand-outline-variant/30 bg-[#171b27]/90"
            />
            <div className="flex items-center gap-1.5" aria-label="Language switcher">
              {langLinks.map((item, idx) => {
                const active = language === item.code;
                return (
                  <React.Fragment key={item.code}>
                    {idx > 0 && <span className="text-[#3b494b] select-none">/</span>}
                    <a
                      href={item.href}
                      hrefLang={item.code}
                      className={`px-1.5 py-0.5 rounded transition-colors font-semibold ${
                        active
                          ? 'text-brand-primary-container font-bold'
                          : 'text-brand-on-surface-variant hover:text-white'
                      }`}
                    >
                      {item.label}
                    </a>
                  </React.Fragment>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-10 h-20 flex items-center justify-between">
        
        {/* Brand Logo */}
        <div 
          onClick={() => {
            setIsMobileMenuOpen(false);
            onScrollToSection('hero-section');
          }}
          className="flex items-center gap-2.5 sm:gap-3 cursor-pointer hover:opacity-95 transition-all duration-200 group min-w-0"
          id="header-logo-brand"
        >
          <div className="w-10 h-10 rounded-lg bg-[#0b162a] border border-blue-500/30 flex items-center justify-center relative overflow-hidden shadow-lg shadow-blue-950/50 shrink-0">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#2563eb]" />
            <span className="pl-1 font-display text-sm font-black tracking-tight text-white">KD</span>
          </div>
          <div className="flex flex-col leading-none min-w-0">
            <span className="font-display text-base md:text-lg font-black tracking-tight text-white group-hover:text-brand-primary-container transition-colors">
              KRAY <span className="text-brand-primary-container">DIGITAL</span>
            </span>
            <span className="text-[10px] md:text-[11px] font-medium text-brand-on-surface-variant mt-0.5 block truncate">
              {language === 'ru'
                ? 'Разработка сайтов и digital-маркетинг'
                : language === 'en'
                  ? 'Web development & digital marketing'
                  : 'Розробка сайтів та digital-маркетинг'}
            </span>
          </div>
        </div>

        {/* Desktop Navigation Menu (hidden on mobile, visible on lg screens) */}
        <nav className="hidden lg:flex items-center gap-4 xl:gap-6" id="header-desktop-nav">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                aria-current={isActive ? 'true' : undefined}
                className={`text-xs lg:text-sm font-medium hover:text-brand-primary-container transition-colors cursor-pointer bg-transparent border-none p-0 relative py-1 whitespace-nowrap after:content-[''] after:absolute after:bottom-0 after:left-0 after:h-0.5 after:bg-brand-primary-container after:transition-all after:duration-200 ${
                  isActive
                    ? 'text-brand-primary-container after:w-full'
                    : 'text-brand-on-surface-variant after:w-0 hover:after:w-full'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <a
            href={articlesHref}
            className="text-xs lg:text-sm font-medium text-brand-on-surface-variant hover:text-brand-primary-container transition-colors relative py-1 whitespace-nowrap after:content-[''] after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-brand-primary-container hover:after:w-full after:transition-all after:duration-200"
          >
            {articlesLabel}
          </a>
        </nav>

        {/* Right Actions Container: Phone + CTA + Hamburger Button */}
        <div className="flex items-center gap-2.5 sm:gap-3.5 shrink-0">
          <PhoneLink
            className="cta-phone-attract cta-delay-1 hidden md:inline-flex lg:hidden text-xs px-3 py-2 rounded-xl border border-brand-outline-variant/25 bg-[#171b27]/85"
          />

          {/* Action CTA Button */}
          <button
            onClick={() => {
              setIsMobileMenuOpen(false);
              onOpenCalculator();
            }}
            className="cta-btn-shine hidden sm:inline-flex bg-brand-primary-container text-[#00363a] font-bold text-xs md:text-sm px-4 py-2 md:px-5 md:py-2.5 rounded-xl cursor-pointer"
            id="header-cta-calc"
          >
            {t.header.getEstimate}
          </button>

          {/* Mobile Hamburger Toggle Button (visible only on mobile/tablet) */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 rounded-xl border border-brand-outline-variant/30 bg-[#171b27] text-brand-primary-container hover:border-brand-primary-container/50 hover:bg-[#1e2333] transition-all cursor-pointer flex items-center justify-center"
            aria-label="Toggle mobile menu"
            id="mobile-menu-hamburger-btn"
          >
            {isMobileMenuOpen ? (
              <X className="w-5 h-5 transition-transform rotate-90 duration-200" />
            ) : (
              <Menu className="w-5 h-5 transition-transform duration-200" />
            )}
          </button>

        </div>
      </div>

      {/* Mobile Animated Dropdown Menu (Clean, GPU-accelerated CSS transition) */}
      {isMobileMenuOpen && (
        <div
          className="lg:hidden border-b border-brand-outline-variant/30 bg-[#0f131e]/98 backdrop-blur-2xl px-6 py-6 shadow-2xl overflow-hidden animate-fade-in"
          id="mobile-nav-drawer"
        >
          <nav className="flex flex-col gap-2">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  aria-current={isActive ? 'true' : undefined}
                  className={`w-full text-left text-sm font-semibold hover:text-brand-primary-container py-3 px-3 rounded-xl hover:bg-white/5 transition-all flex items-center justify-between cursor-pointer group ${
                    isActive ? 'text-brand-primary-container bg-white/5' : 'text-brand-on-surface'
                  }`}
                >
                  <span>{item.label}</span>
                  <ArrowRight className={`w-4 h-4 text-brand-primary-container transition-all ${isActive ? 'opacity-100 translate-x-1' : 'opacity-40 group-hover:opacity-100 group-hover:translate-x-1'}`} />
                </button>
              );
            })}
            <a
              href={articlesHref}
              onClick={() => setIsMobileMenuOpen(false)}
              className="w-full text-left text-sm font-semibold text-brand-on-surface hover:text-brand-primary-container py-3 px-3 rounded-xl hover:bg-white/5 transition-all flex items-center justify-between group"
            >
              <span>{articlesLabel}</span>
              <ArrowRight className="w-4 h-4 text-brand-primary-container opacity-40 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
            </a>

            {/* Mobile CTA inside Drawer */}
            <div className="pt-4 mt-2 border-t border-brand-outline-variant/15 flex flex-col gap-3">
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onOpenCalculator();
                }}
                className="cta-btn-shine cta-delay-2 w-full bg-brand-primary-container text-[#00363a] font-bold text-sm py-3.5 rounded-xl text-center cursor-pointer"
              >
                {t.header.getEstimate}
              </button>
            </div>
          </nav>
        </div>
      )}

      {/* Scroll Progress Line */}
      <div
        aria-hidden="true"
        className="absolute left-0 right-0 bottom-0 h-[2.5px] bg-white/5 pointer-events-none"
      >
        <div
          id="header-scroll-progress"
          className="h-full bg-gradient-to-r from-cyan-400 via-blue-500 to-emerald-400 shadow-[0_0_10px_rgba(0,240,255,0.65)] transition-[width] duration-75 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>
    </header>
  );
}
