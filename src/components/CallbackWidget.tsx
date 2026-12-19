import React, { useState, useEffect } from 'react';
import { Phone } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PhoneLink, getKyivScheduleProgress } from './ContactLinks';

interface CallbackWidgetProps {
  onClick: () => void;
  showCallBubble?: boolean;
}

const TOOLTIP_LABELS = {
  uk: 'Замовити зворотний дзвінок',
  ru: 'Заказать обратный звонок',
  en: 'Request a callback',
};

export default function CallbackWidget({ onClick, showCallBubble = false }: CallbackWidgetProps) {
  const { language } = useLanguage();
  const label = TOOLTIP_LABELS[language] || TOOLTIP_LABELS.uk;
  const [isWorkingHours, setIsWorkingHours] = useState(() => getKyivScheduleProgress().isWorkingHours);

  useEffect(() => {
    const id = window.setInterval(() => {
      setIsWorkingHours(getKyivScheduleProgress().isWorkingHours);
    }, 15000);
    return () => window.clearInterval(id);
  }, []);

  const showFloatingCall = showCallBubble && isWorkingHours;

  return (
    <div className="fixed bottom-6 left-6 z-[110] flex items-center gap-3 group">
      <button
        type="button"
        onClick={onClick}
        aria-label={label}
        title={label}
        id="floating-callback-widget"
        className="relative w-14 h-14 rounded-full bg-brand-primary-container text-[#00363a] flex items-center justify-center shadow-[0_0_24px_rgba(0,240,255,0.45)] hover:brightness-110 hover:scale-105 active:scale-95 transition-all cursor-pointer shrink-0"
      >
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full bg-brand-primary-container/45 animate-callback-pulse pointer-events-none"
        />
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full bg-brand-primary-container/30 animate-callback-pulse-delay pointer-events-none"
        />
        <Phone className="w-6 h-6 stroke-[2.2] animate-phone-ring relative z-10" />
      </button>

      {showFloatingCall ? (
        <div className="relative animate-fade-in rounded-2xl bg-[#111726]/95 backdrop-blur-xl border border-brand-primary-container/45 px-3.5 py-2 shadow-[0_10px_28px_rgba(0,0,0,0.55),0_0_16px_rgba(0,240,255,0.2)]">
          <span
            aria-hidden="true"
            className="absolute -left-[6px] top-1/2 -translate-y-1/2 w-3 h-3 rotate-45 bg-[#111726] border-l border-b border-brand-primary-container/45"
          />
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" aria-hidden="true" />
            <PhoneLink
              popoverPosition="top"
              showIcon={false}
              labelOverride={
                language === 'ru'
                  ? 'Позвонить сейчас'
                  : language === 'en'
                    ? 'Call directly'
                    : 'Зателефонувати зараз'
              }
              className="text-xs"
            />
          </div>
        </div>
      ) : (
        <span className="hidden md:inline-block px-3 py-1.5 rounded-xl bg-[#121624]/95 border border-brand-outline-variant/35 text-xs font-semibold text-white shadow-xl opacity-0 -translate-x-2 pointer-events-none group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 whitespace-nowrap">
          {label}
        </span>
      )}
    </div>
  );
}
