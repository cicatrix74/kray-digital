import React, { useState, useRef } from 'react';
import { ShieldCheck, ChevronDown, Send } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface FooterProps {
  onOpenCases?: () => void;
  onScrollToSection?: (elementId: string) => void;
  onOpenLeadPanel?: () => void;
}

export default function Footer(_props: FooterProps) {
  const { t, language } = useLanguage();
  const [isResourcesOpen, setIsResourcesOpen] = useState(false);
  const resourcesListRef = useRef<HTMLUListElement>(null);

  const toggleResources = () => {
    setIsResourcesOpen((prev) => {
      const next = !prev;
      if (next) {
        // Даём списку отрисоваться, затем плавно скроллим, чтобы он был виден.
        window.requestAnimationFrame(() => {
          const el = resourcesListRef.current;
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'end' });
          }
        });
      }
      return next;
    });
  };

  const usefulResources = [
    {
      href: '/svitlo-dnipro/',
      label: language === 'ru'
        ? '⚡ Графики отключений света (Днепр)'
        : language === 'en'
          ? '⚡ Power Outage Schedules (Dnipro)'
          : '⚡ Графіки відключень світла (Дніпро)'
    },
    {
      href: '/karta-trevog/',
      label: language === 'ru'
        ? '🚨 Карта воздушных тревог'
        : language === 'en'
          ? '🚨 Air Raid Alerts Map'
          : '🚨 Карта повітряних тривог'
    },
    {
      href: '/konvertor-webp/',
      label: language === 'ru'
        ? '🖼️ Конвертер JPG/PNG/GIF в WebP и AVIF'
        : language === 'en'
          ? '🖼️ Image Converter (WebP & AVIF)'
          : '🖼️ Конвертер JPG/PNG/GIF у WebP та AVIF'
    },
    {
      href: '/photoeditor/',
      label: language === 'ru'
        ? '🎨 Онлайн фоторедактор (Photopea)'
        : language === 'en'
          ? '🎨 Online Photo Editor (Photopea)'
          : '🎨 Онлайн фоторедактор (Photopea)'
    },
    {
      href: '/password-generator/',
      label: language === 'ru'
        ? '🔐 Генератор надёжных паролей'
        : language === 'en'
          ? '🔐 Strong Password Generator'
          : '🔐 Генератор надійних паролів'
    },
    {
      href: '/generator-gif/',
      label: language === 'ru'
        ? '🎬 Генератор видео в GIF (до 30 сек)'
        : language === 'en'
          ? '🎬 Video to GIF Generator (Max 30s)'
          : '🎬 Генератор відео в GIF (до 30 сек)'
    },
    {
      href: '/pdf-to-jpg/',
      label: language === 'ru'
        ? '📄 Конвертер PDF в JPG и PNG'
        : language === 'en'
          ? '📄 PDF to JPG & PNG Converter'
          : '📄 Конвертер PDF у JPG та PNG'
    },
    {
      href: '/qr-generator/',
      label: language === 'ru'
        ? '📱 Генератор QR-кодов (PNG & SVG)'
        : language === 'en'
          ? '📱 QR Code Generator (PNG & SVG)'
          : '📱 Генератор QR-кодів (PNG & SVG)'
    },
    {
      href: '/favicon-generator/',
      label: language === 'ru'
        ? '✨ Генератор Favicon (ICO & PNG)'
        : language === 'en'
          ? '✨ Favicon Generator (ICO & PNG)'
          : '✨ Генератор Favicon (ICO & PNG)'
    },
    {
      href: '/timer-generator/',
      label: language === 'ru'
        ? '⏱️ Генератор таймеров для сайта'
        : language === 'en'
          ? '⏱️ Countdown Timer Generator'
          : '⏱️ Генератор таймерів для сайту'
    },
    {
      href: '/logo-generator/',
      label: language === 'ru'
        ? '🎨 Генератор логотипов (SVG & PNG)'
        : language === 'en'
          ? '🎨 Online Logo Generator (SVG & PNG)'
          : '🎨 Генератор логотипів (SVG & PNG)'
    },
    {
      href: '/url-shortener/',
      label: language === 'ru'
        ? '🔗 Сокращатель и кодировщик ссылок'
        : language === 'en'
          ? '🔗 URL Shortener & Encoder'
          : '🔗 Скорочувач і кодувальник посилань'
    },
    {
      href: '/text-cleaner/',
      label: language === 'ru'
        ? '🧹 Очиститель текста после ИИ'
        : language === 'en'
          ? '🧹 AI Text Cleaner'
          : '🧹 Очищувач тексту після ШІ'
    }
  ];

  return (
    <footer className="bg-brand-surface-container-lowest/95 md:bg-brand-surface-container-lowest/30 md:backdrop-blur-md border-t border-[#3b494b]/20 py-6 md:py-7 relative z-20">
      <div className="max-w-7xl mx-auto px-4 md:px-10 flex flex-col gap-5">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Left: Copyright */}
          <span className="text-xs text-brand-on-surface-variant text-center md:text-left">
            {t.footer.copyright}
          </span>

          {/* Center: Useful Resources Toggle */}
          <h2 className="text-center">
            <button
              type="button"
              onClick={toggleResources}
              aria-expanded={isResourcesOpen}
              aria-controls="useful-resources-list"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-primary-container hover:text-white transition-colors cursor-pointer py-1"
            >
              <span>{t.footer.resources_title}</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${isResourcesOpen ? 'rotate-180' : ''}`}
                aria-hidden="true"
              />
            </button>
          </h2>

          {/* Right: Telegram Channel + SSL Badge */}
          <div className="flex items-center gap-3 flex-wrap justify-center">
            <a
              href="https://t.me/s/kray_digital"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 hover:bg-cyan-500/20 text-xs font-semibold transition-colors"
            >
              <Send className="w-3.5 h-3.5 shrink-0" />
              <span>
                {language === 'ru'
                  ? 'Telegram-канал'
                  : language === 'en'
                    ? 'Telegram Channel'
                    : 'Telegram-канал'}
              </span>
            </a>
            <div className="flex items-center gap-1.5 text-[11px] text-brand-on-surface-variant/70">
              <ShieldCheck className="w-3.5 h-3.5 text-brand-tertiary-container shrink-0" />
              <span>Secured by SSL 256-bit Encryption</span>
            </div>
          </div>
        </div>

        <ul
          id="useful-resources-list"
          ref={resourcesListRef}
          hidden={!isResourcesOpen}
          className={
            isResourcesOpen
              ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-2 list-none pt-4 border-t border-[#3b494b]/15'
              : 'hidden'
          }
        >
          {usefulResources.map((item) => {
            const langPrefix = language === 'uk' ? '' : `/${language}`;
            return (
              <li key={item.href} className={item.href === '/photoeditor/' ? 'hidden md:block' : ''}>
                <a
                  href={`${langPrefix}${item.href}`}
                  className="inline-flex items-center text-xs sm:text-sm text-brand-on-surface-variant hover:text-brand-primary-container transition-colors py-1"
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </footer>
  );
}

