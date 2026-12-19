import React, { useState, useEffect, Suspense, lazy } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Footer from './components/Footer';
import NotFoundPage from './components/NotFoundPage';
import TechGridBackground from './components/TechGridBackground';
import ScrollToTop from './components/ScrollToTop';
import CallbackWidget from './components/CallbackWidget';
import CookieConsent from './components/CookieConsent';
import { LeadSubmission } from './types';

// Code-split heavy below-the-fold and modal components for ultra-fast initial load
const ContactCTA = lazy(() => import('./components/ContactCTA'));
const Portfolio = lazy(() => import('./components/Portfolio'));
const PricingSection = lazy(() => import('./components/PricingSection'));
const Stats = lazy(() => import('./components/Stats'));
const AuthorityShowcase = lazy(() => import('./components/AuthorityShowcase'));
const CasesDrawer = lazy(() => import('./components/CasesDrawer'));
const CallbackModal = lazy(() => import('./components/CallbackModal'));
const MessageModal = lazy(() => import('./components/MessageModal'));
const LeadPanel = lazy(() => import('./components/LeadPanel'));
const QuickHelpChat = lazy(() => import('./components/QuickHelpChat'));
const FAQ = lazy(() => import('./components/FAQ'));

const LOCAL_STORAGE_KEY = 'digital_agency_crm_leads';

const DEMO_LEADS: LeadSubmission[] = [
  {
    id: 'demo-1',
    name: 'Дмитро Ковальов',
    phone: '+380 (50) 234-56-78',
    service: 'Розробка сайту (Інтернет-магазин з інтеграціями)',
    budget: '95 000 ₴',
    timeline: '40 днів',
    timestamp: '19.07.2026, 11:30',
    status: 'new'
  },
  {
    id: 'demo-2',
    name: 'ТОВ "Альфа-Мед"',
    phone: '+380 (67) 555-43-21',
    service: 'SEO-оптимізація (Просування по всій країні)',
    budget: '32 000 ₴',
    timeline: '60 днів',
    timestamp: '18.07.2026, 16:45',
    status: 'contacted'
  },
  {
    id: 'demo-3',
    name: 'Світлана Морозова',
    phone: '+380 (93) 777-88-99',
    service: 'SMM та ведення (Просунутий)',
    budget: '26 000 ₴',
    timeline: '30 днів',
    timestamp: '17.07.2026, 12:15',
    status: 'completed'
  }
];

interface AppProps {
  initialIsNotFound?: boolean;
}

const HOME_PATHS = new Set([
  '/',
  '/index.html',
  '/ru',
  '/ru/',
  '/ru/index.html',
  '/en',
  '/en/',
  '/en/index.html',
]);

export default function App({ initialIsNotFound }: AppProps = {}) {
  const isNotFound =
    initialIsNotFound ??
    (typeof window !== 'undefined' && !HOME_PATHS.has(window.location.pathname.toLowerCase()));

  const [isCallbackOpen, setIsCallbackOpen] = useState(false);
  const [isCasesOpen, setIsCasesOpen] = useState(false);
  const [selectedCaseId, setSelectedCaseId] = useState<string | null>(null);
  const [isLeadPanelOpen, setIsLeadPanelOpen] = useState(false);
  const [isMessageModalOpen, setIsMessageModalOpen] = useState(false);
  const [orderService, setOrderService] = useState('');
  const [leads, setLeads] = useState<LeadSubmission[]>([]);
  const [showBelowFold, setShowBelowFold] = useState(false);
  const [isTopbarHidden, setIsTopbarHidden] = useState(false);

  useEffect(() => {
    const onOpenMsg = () => setIsMessageModalOpen(true);
    window.addEventListener('kray:open-message-form', onOpenMsg);
    return () => window.removeEventListener('kray:open-message-form', onOpenMsg);
  }, []);

  // Defer below-the-fold lazy chunks until first interaction or idle fallback
  // so initial mobile paint isn't competing with vendor-motion & 8 section bundles.
  useEffect(() => {
    if (showBelowFold) return;
    const reveal = () => setShowBelowFold(true);
    const events = ['scroll', 'touchstart', 'pointerdown', 'keydown'] as const;
    events.forEach((ev) => window.addEventListener(ev, reveal, { once: true, passive: true }));
    const timer = window.setTimeout(reveal, 150);

    return () => {
      events.forEach((ev) => window.removeEventListener(ev, reveal));
      window.clearTimeout(timer);
    };
  }, [showBelowFold]);

  // Load leads from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (saved) {
      try {
        setLeads(JSON.parse(saved));
      } catch (e) {
        setLeads(DEMO_LEADS);
      }
    } else {
      setLeads(DEMO_LEADS);
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(DEMO_LEADS));
    }
  }, []);

  // Track cursor globally for interactive light sphere (throttled on desktop, passive)
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia('(pointer: fine)').matches) {
      return;
    }
    let ticking = false;
    const handleMove = (e: MouseEvent) => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          document.documentElement.style.setProperty('--mouse-x', `${e.clientX}px`);
          document.documentElement.style.setProperty('--mouse-y', `${e.clientY}px`);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMove);
  }, []);

  // Sync leads back to localStorage
  const saveLeads = (updatedLeads: LeadSubmission[]) => {
    setLeads(updatedLeads);
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updatedLeads));
  };

  // Submission handler for Contact Form or Calculator
  const handleAddLead = (rawLead: {
    name: string;
    phone: string;
    service: string;
    budget?: string;
    timeline?: string;
    alreadySynced?: boolean;
    attachment?: { name: string; mimeType: string; base64: string };
  }) => {
    const now = new Date();
    const formattedDate = now.toLocaleString('uk-UA', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });

    const newLead: LeadSubmission = {
      id: `lead-${Date.now()}`,
      name: rawLead.name,
      phone: rawLead.phone,
      service: rawLead.service,
      budget: rawLead.budget || 'Під розрахунок',
      timeline: rawLead.timeline || 'Не вказано',
      timestamp: formattedDate,
      status: 'new'
    };

    saveLeads([newLead, ...leads]);

    // Track conversion in Google Analytics 4 (GA4)
    try {
      if (typeof window !== 'undefined' && (window as any).gtag) {
        (window as any).gtag('event', 'generate_lead', {
          event_category: 'Lead',
          event_label: rawLead.service,
          service_name: rawLead.service,
          value: parseFloat((rawLead.budget || '0').replace(/\D/g, '')) || 0,
          currency: 'UAH'
        });
      }
    } catch (e) {
      // ignore
    }

    if (!rawLead.alreadySynced) {
      fetch('/api/leads/quick', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: rawLead.name,
          phone: rawLead.phone,
          service: rawLead.service,
          attachment: rawLead.attachment,
        }),
      }).catch((err) => {
        console.error('Помилка надсилання заявки:', err);
      });
    }
  };

  // Lead panel actions
  const handleUpdateStatus = (id: string, status: 'new' | 'contacted' | 'completed') => {
    const updated = leads.map(l => l.id === id ? { ...l, status } : l);
    saveLeads(updated);
  };

  const handleDeleteLead = (id: string) => {
    const updated = leads.filter(l => l.id !== id);
    saveLeads(updated);
  };

  const handleResetLeads = () => {
    saveLeads(DEMO_LEADS);
  };

  // Utility to scroll to section smoothly with cubic easing & fixed header offset
  const handleScrollToSection = (elementId: string) => {
    if (isNotFound && typeof window !== 'undefined') {
      window.location.href = `/#${elementId}`;
      return;
    }

    if (!showBelowFold) {
      setShowBelowFold(true);
    }

    const scrollToEl = (el: HTMLElement) => {
      // Fixed header height (80px) + breathing room (12px)
      const headerOffset = 92;
      const targetY = Math.max(0, el.getBoundingClientRect().top + window.pageYOffset - headerOffset);
      const startY = window.pageYOffset;
      const distance = targetY - startY;

      if (Math.abs(distance) < 5) return;

      // Smooth duration adapted to distance (550ms - 850ms)
      const duration = Math.min(850, Math.max(550, Math.abs(distance) * 0.35));
      let startTime: number | null = null;

      // Easing curve: easeInOutCubic (soft start, pleasant momentum, silky stop)
      const easeInOutCubic = (t: number) => {
        return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      };

      const step = (currentTime: number) => {
        if (!startTime) startTime = currentTime;
        const timeElapsed = currentTime - startTime;
        const progress = Math.min(timeElapsed / duration, 1);
        const easedProgress = easeInOutCubic(progress);

        window.scrollTo(0, startY + distance * easedProgress);

        if (timeElapsed < duration) {
          requestAnimationFrame(step);
        } else {
          window.scrollTo(0, targetY);
        }
      };

      requestAnimationFrame(step);
    };

    const immediateEl = document.getElementById(elementId);
    if (immediateEl) {
      scrollToEl(immediateEl);
      return;
    }

    let attempts = 0;
    const waitForEl = () => {
      const el = document.getElementById(elementId);
      if (el) {
        scrollToEl(el);
      } else if (attempts < 25) {
        attempts += 1;
        window.setTimeout(waitForEl, 60);
      }
    };
    window.setTimeout(waitForEl, 60);
  };

  const handleOpenCalculatorWithService = (serviceName: string) => {
    setOrderService(serviceName);
    setIsMessageModalOpen(true);
  };

  const handleOpenCasesWithCase = (caseId: string | null) => {
    setSelectedCaseId(caseId);
    setIsCasesOpen(true);
  };

  return (
    <div className="min-h-screen bg-brand-surface text-brand-on-background selection:bg-brand-primary-container selection:text-[#00363a] relative overflow-x-hidden w-full max-w-full" id="app-root">
      
      {/* Modern High-Tech Blueprint Grid Background */}
      <TechGridBackground />

      {/* Fixed top nav */}
      <Header 
        onOpenCalculator={() => handleOpenCalculatorWithService('')}
        onOpenCallback={() => setIsCallbackOpen(true)}
        onScrollToSection={handleScrollToSection}
        onOpenCases={() => handleOpenCasesWithCase(null)}
        onTopbarHiddenChange={setIsTopbarHidden}
      />

       {/* Main layout */}
      <main className="pt-20 lg:pt-[108px] relative z-20 overflow-x-hidden w-full max-w-full">
        {isNotFound ? (
          <NotFoundPage onOpenCalculator={() => handleOpenCalculatorWithService('')} />
        ) : (
          <>
            {/* Hero Banner section */}
            <Hero 
              onOpenCalculator={() => handleOpenCalculatorWithService('')} 
              onOpenCases={() => handleScrollToSection('portfolio-section')}
              onQuickLead={handleAddLead}
            />

            {/* Below-the-fold sections + Footer deferred together so Footer never flashes under Hero */}
            {showBelowFold && (
              <Suspense fallback={<div className="min-h-screen" aria-hidden="true" />}>
                <PricingSection
                  onSelectService={handleOpenCalculatorWithService}
                  onScrollToContact={() => handleScrollToSection('contact-cta-section')}
                />
                <Stats />
                <AuthorityShowcase />
                <Portfolio onOpenCase={handleOpenCasesWithCase} />
                <FAQ 
                  onScrollToContact={() => handleScrollToSection('contact-cta-section')}
                  onOpenCalculator={handleOpenCalculatorWithService}
                />
                <ContactCTA
                  onSubmitLead={handleAddLead}
                  onOpenCallback={() => setIsCallbackOpen(true)}
                />
              </Suspense>
            )}
          </>
        )}

      </main>

      {/* Footer navigation: on home page wait until below-the-fold sections are revealed */}
      {(isNotFound || showBelowFold) && (
        <Footer 
          onOpenCases={() => handleScrollToSection('portfolio-section')} 
          onScrollToSection={handleScrollToSection}
          onOpenLeadPanel={() => setIsLeadPanelOpen(true)}
        />
      )}

      {/* OVERLAY COMPONENT POPUPS */}
      <Suspense fallback={null}>
        {isCasesOpen && (
          <CasesDrawer 
            isOpen={isCasesOpen} 
            initialCaseId={selectedCaseId}
            onClose={() => {
              setIsCasesOpen(false);
              setSelectedCaseId(null);
            }}
            onContactClick={(caseContext) => {
              handleOpenCalculatorWithService(caseContext || '');
            }}
          />
        )}
      </Suspense>

      <Suspense fallback={null}>
        {isCallbackOpen && (
          <CallbackModal
            isOpen={isCallbackOpen}
            onClose={() => setIsCallbackOpen(false)}
            onSubmitLead={handleAddLead}
          />
        )}
      </Suspense>

      <Suspense fallback={null}>
        {isMessageModalOpen && (
          <MessageModal
            isOpen={isMessageModalOpen}
            initialService={orderService}
            onClose={() => setIsMessageModalOpen(false)}
            onSubmitLead={handleAddLead}
          />
        )}
      </Suspense>

      <Suspense fallback={null}>
        {isLeadPanelOpen && (
          <LeadPanel 
            isOpen={isLeadPanelOpen} 
            onClose={() => setIsLeadPanelOpen(false)} 
            leads={leads}
            onUpdateStatus={handleUpdateStatus}
            onDeleteLead={handleDeleteLead}
            onResetLeads={handleResetLeads}
            onAddLead={handleAddLead}
          />
        )}
      </Suspense>

      {/* Floating Callback Widget */}
      <CallbackWidget onClick={() => setIsCallbackOpen(true)} showCallBubble={isTopbarHidden} />

      {/* Floating Scroll to Top Action */}
      <ScrollToTop />

      {/* Cookie Consent Banner */}
      <CookieConsent />

      {/* Floating Quick Help Chat Bubble */}
      {showBelowFold && (
        <Suspense fallback={null}>
          <QuickHelpChat 
            onOpenCalculator={() => handleOpenCalculatorWithService('')}
            onScrollToContact={() => handleScrollToSection('contact-cta-section')}
          />
        </Suspense>
      )}

    </div>
  );
}
