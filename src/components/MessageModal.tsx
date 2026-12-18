import React, { useState, useEffect, useRef } from 'react';
import { X, MessageSquare, CheckCircle2, Send } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { CONTACT_UI_TEXTS, isValidName, getNameError, normalizePhoneE164, detectContactType, getContactLiveError } from '../utils/contactValidation';

interface MessageModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialService?: string;
  onSubmitLead: (lead: {
    name: string;
    phone: string;
    service: string;
    alreadySynced?: boolean;
  }) => void;
}

const TEXTS = {
  uk: {
    badge: 'Замовлення сайту',
    title: 'Замовити сайт',
    subtitle: 'Залиште контакти та короткий опис проєкту — ми підготуємо пропозицію та зв’яжемося з вами.',
    nameLabel: "Ваше ім'я",
    namePlaceholder: 'Олександр',
    contactLabel: 'Телефон або Telegram / Email',
    contactPlaceholder: '+380..., @username або email',
    contactHint: 'Телефон обов’язково з + (напр. +380...), @username чи email',
    msgLabel: 'Який сайт потрібен?',
    msgPlaceholder: 'Наприклад: лендінг, інтернет-магазин або корпоративний сайт...',
    submit: 'Замовити',
    verifyTitle: 'Підтвердження контакту',
    verifyEmailDesc: 'Ми надіслали 4-значний код на',
    verifyTgDesc: 'Натисніть кнопку нижче, запустіть Telegram-бота та отримайте 4-значний код (або підтвердьте в 1 клік):',
    verifyPhoneDesc: 'Натисніть кнопку нижче, відкрийте Telegram-бота та натисніть «Поділитися номером» для безкоштовного підтвердження:',
    openBotBtn: 'Відкрити Telegram-бота',
    openWebBotBtn: 'Відкрити у Telegram Web',
    copyCmdBtn: 'Скопіювати команду для бота',
    copiedCmd: 'Команду скопійовано — вставте в чат з ботом',
    codeLabel: 'Введіть 4-значний код',
    confirmBtn: 'Підтвердити та відправити',
    backBtn: 'Назад',
    errCode: 'Невірний або прострочений 4-значний код',
    errEmailDomain: 'Домен цієї пошти не існує — перевірте адресу',
    errBotNotSet: 'Telegram-бот ще не підключений на сервері (потрібен TELEGRAM_BOT_TOKEN).',
    waitingBot: 'Очікуємо підтвердження з Telegram...',
    errName: "Вкажіть Ваше ім'я!",
    errContact: 'Вкажіть Ваш телефон з + (напр. +380...), або введіть @telegram чи email',
    errContactNeedPlus: 'Почніть номер обов’язково з + (напр. +380...)',
    errContactDigits: 'Невірна кількість цифр або код країни для цього номера',
    errContactSameDigits: 'Номер не може складатися з однакових цифр',
    errContactTg: 'Telegram: мінімум 4 латинські символи після @',
    errContactEmail: 'Допишіть коректний email (напр. name@gmail.com)',
    errMsg: 'Коротко опишіть задачу (мінімум 5 символів)',
    okPhone: 'Єдиний формат телефону',
    okTg: 'Формат Telegram коректний — надішлемо код у бот',
    okEmail: 'Поштовий домен підтверджено сервером',
    okAlreadyVerified: 'Контакт вже підтверджено раніше — повторна перевірка не потрібна',
    checkingEmail: 'Перевіряємо існування поштового домену...',
    errEmailSend: 'Не вдалося надіслати код на пошту. Перевірте адресу або спробуйте Telegram.',
    successTitle: 'Заявку прийнято!',
    successDesc: 'Дякуємо! Ми отримали ваше замовлення та зв’яжемося з вами у робочий час.',
    closeBtn: 'Закрити',
  },
  ru: {
    badge: 'Заказ сайта',
    title: 'Заказать сайт',
    subtitle: 'Оставьте контакты и краткое описание проекта — мы подготовим предложение и свяжемся с вами.',
    nameLabel: 'Ваше имя',
    namePlaceholder: 'Александр',
    contactLabel: 'Телефон или Telegram / Email',
    contactPlaceholder: '+380..., @username или email',
    contactHint: 'Телефон обязательно с + (напр. +380...), @username либо email',
    msgLabel: 'Какой сайт нужен?',
    msgPlaceholder: 'Например: лендинг, интернет-магазин или корпоративный сайт...',
    submit: 'Заказать',
    verifyTitle: 'Подтверждение контакта',
    verifyEmailDesc: 'Мы отправили 4-значный код на',
    verifyTgDesc: 'Нажмите кнопку ниже, запустите Telegram-бота и получите 4-значный код (или подтвердите в 1 клик):',
    verifyPhoneDesc: 'Нажмите кнопку ниже, откройте Telegram-бота и нажмите «Поделиться номером» для бесплатного подтверждения:',
    openBotBtn: 'Открыть Telegram-бота',
    openWebBotBtn: 'Открыть в Telegram Web',
    copyCmdBtn: 'Скопировать команду для бота',
    copiedCmd: 'Команда скопирована — вставьте в чат с ботом',
    codeLabel: 'Введите 4-значный код',
    confirmBtn: 'Подтвердить и отправить',
    backBtn: 'Назад',
    errCode: 'Неверный или просроченный 4-значный код',
    errEmailDomain: 'Домен этой почты не существует — проверьте адрес',
    errBotNotSet: 'Telegram-бот ещё не подключён на сервере (нужен TELEGRAM_BOT_TOKEN).',
    waitingBot: 'Ожидаем подтверждение из Telegram...',
    errName: 'Укажите Ваше имя!',
    errContact: 'Укажите Ваш телефон с + (напр. +380...), или введите @telegram либо email',
    errContactNeedPlus: 'Начните номер обязательно с + (напр. +380...)',
    errContactDigits: 'Неверное количество цифр или код страны для этого номера',
    errContactSameDigits: 'Номер не может состоять из одинаковых цифр',
    errContactTg: 'Telegram: минимум 4 латинских символа после @',
    errContactEmail: 'Допишите корректный email (напр. name@gmail.com)',
    errMsg: 'Кратко опишите задачу (минимум 5 символов)',
    okPhone: 'Единый формат телефона',
    okTg: 'Формат Telegram корректен — отправим код в бот',
    okEmail: 'Почтовый домен подтверждён сервером',
    okAlreadyVerified: 'Контакт уже подтверждён ранее — повторная проверка не нужна',
    checkingEmail: 'Проверяем существование почтового домена...',
    errEmailSend: 'Не удалось отправить код на почту. Проверьте адрес или выберите Telegram.',
    successTitle: 'Заявка принята!',
    successDesc: 'Спасибо! Мы получили ваш заказ и свяжемся с вами в рабочее время.',
    closeBtn: 'Закрыть',
  },
  en: {
    badge: 'Order Website',
    title: 'Order a Website',
    subtitle: 'Leave your contact details and project brief — we will prepare a proposal and reach out.',
    nameLabel: 'Your Name',
    namePlaceholder: 'Alex',
    contactLabel: 'Phone or Telegram / Email',
    contactPlaceholder: '+380..., @username or email',
    contactHint: 'Phone must start with + (e.g. +380...), @username or email',
    msgLabel: 'What kind of website do you need?',
    msgPlaceholder: 'E.g. landing page, e-commerce store, or corporate website...',
    submit: 'Order',
    verifyTitle: 'Verify your contact',
    verifyEmailDesc: 'We sent a 4-digit code to',
    verifyTgDesc: 'Click below to start our Telegram bot and receive your 4-digit code (auto-verifies in 1 click):',
    verifyPhoneDesc: 'Click below to open our Telegram bot and tap "Share phone number" for instant free verification:',
    openBotBtn: 'Open Telegram Bot',
    openWebBotBtn: 'Open in Telegram Web',
    copyCmdBtn: 'Copy bot command',
    copiedCmd: 'Command copied — paste in bot chat',
    codeLabel: 'Enter 4-digit code',
    confirmBtn: 'Verify & Submit',
    backBtn: 'Back',
    errCode: 'Invalid or expired 4-digit code',
    errEmailDomain: 'This email domain does not exist — please check the address',
    errBotNotSet: 'Telegram bot is not configured on the server yet (TELEGRAM_BOT_TOKEN missing).',
    waitingBot: 'Waiting for Telegram confirmation...',
    errName: 'Please enter your name!',
    errContact: 'Enter your phone with + (e.g. +380...), or @telegram or email',
    errContactNeedPlus: 'Phone number must start with + (e.g. +380...)',
    errContactDigits: 'Invalid digit count or country code for this number',
    errContactSameDigits: 'Number cannot consist of identical digits',
    errContactTg: 'Telegram: at least 4 Latin characters after @',
    errContactEmail: 'Enter a valid email (e.g. name@gmail.com)',
    errMsg: 'Please describe your project (at least 5 characters)',
    okPhone: 'Unified phone format',
    okTg: 'Valid Telegram format — code via bot',
    okEmail: 'Email domain verified by server',
    okAlreadyVerified: 'Contact already verified — no re-verification needed',
    checkingEmail: 'Checking email domain on server...',
    errEmailSend: 'Could not send email code. Check address or use Telegram.',
    successTitle: 'Request Received!',
    successDesc: 'Thank you! We received your order and will respond during business hours.',
    closeBtn: 'Close',
  }
};

const VERIFIED_CACHE_KEY = 'kray_verified_contacts_v1';

function getVerifiedContacts(): string[] {
  try {
    const raw = localStorage.getItem(VERIFIED_CACHE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.map((x) => String(x).toLowerCase()) : [];
  } catch {
    return [];
  }
}

function markContactVerified(val: string) {
  const norm = val.trim().toLowerCase();
  if (!norm) return;
  try {
    const prev = getVerifiedContacts();
    if (!prev.includes(norm)) {
      localStorage.setItem(VERIFIED_CACHE_KEY, JSON.stringify([norm, ...prev].slice(0, 30)));
    }
  } catch {}
}

export default function MessageModal({ isOpen, onClose, initialService = '', onSubmitLead }: MessageModalProps) {
  const { language } = useLanguage();
  const txt = TEXTS[language] || TEXTS.uk;

  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [nameTouched, setNameTouched] = useState(false);
  const [contactTouched, setContactTouched] = useState(false);
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [activeField, setActiveField] = useState<'name' | 'contact' | 'message' | null>(null);
  const [message, setMessage] = useState('');
  const nameInputRef = useRef<HTMLInputElement>(null);
  const contactInputRef = useRef<HTMLInputElement>(null);
  const msgInputRef = useRef<HTMLTextAreaElement>(null);
  const [error, setError] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [verifyStep, setVerifyStep] = useState<{
    sessionId: string;
    mode: 'email' | 'telegram' | 'phone';
    botUrl: string;
    botConfigured: boolean;
  } | null>(null);
  const [botOpened, setBotOpened] = useState(false);
  const [cmdCopied, setCmdCopied] = useState(false);
  const [codeInput, setCodeInput] = useState('');

  useEffect(() => {
    if (isOpen) {
      setName('');
      setContact('');
      setNameTouched(false);
      setContactTouched(false);
      setSubmitAttempted(false);
      setActiveField(null);
      setMessage(initialService || '');
      setError('');
      setIsSuccess(false);
      setIsSending(false);
      setVerifyStep(null);
      setBotOpened(false);
      setCmdCopied(false);
      setCodeInput('');
    }
  }, [isOpen, initialService]);

  const confirmVerification = async (sid: string, code: string) => {
    if (isSending) return;
    setIsSending(true);
    setError('');
    try {
      const resp = await fetch('/api/verify/confirm', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sessionId: sid, code }),
      });
      const data = await resp.json();
      if (!resp.ok || !data?.success) {
        setError(txt.errCode);
        setIsSending(false);
        return;
      }
      const verifiedVal = data.verifiedContact || normalizedPhone || contact.trim();
      markContactVerified(verifiedVal);
      markContactVerified(normalizedPhone || contact.trim());
      onSubmitLead({
        name: name.trim(),
        phone: verifiedVal,
        service: message.trim().slice(0, 140),
        alreadySynced: true,
      });
      setIsSuccess(true);
    } catch {
      setError(txt.errCode);
    } finally {
      setIsSending(false);
    }
  };

  useEffect(() => {
    if (!isOpen || !verifyStep || verifyStep.mode === 'email' || !verifyStep.botConfigured || isSuccess) return;
    const timer = window.setInterval(async () => {
      try {
        const res = await fetch(`/api/verify/status?sessionId=${encodeURIComponent(verifyStep.sessionId)}`);
        const data = await res.json();
        if (data?.verified) {
          window.clearInterval(timer);
          void confirmVerification(verifyStep.sessionId, '');
        }
      } catch {
        // ignore polling blip
      }
    }, 2000);
    return () => window.clearInterval(timer);
  }, [isOpen, verifyStep, isSuccess]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const contactType = detectContactType(contact);
  const normalizedPhone = contactType === 'phone' ? normalizePhoneE164(contact) : null;
  const canonicalContact = (normalizedPhone || contact.trim()).toLowerCase();
  const [serverVerified, setServerVerified] = useState(false);
  const isAlreadyVerified =
    Boolean(contactType) &&
    (getVerifiedContacts().includes(canonicalContact) || serverVerified);
  const nameValid = isValidName(name);
  const [emailDomainStatus, setEmailDomainStatus] = useState<'idle' | 'checking' | 'valid' | 'invalid'>('idle');
  const liveContactError =
    contactType === 'email' && emailDomainStatus === 'invalid'
      ? txt.errEmailDomain
      : getContactLiveError(contact, CONTACT_UI_TEXTS[language] || CONTACT_UI_TEXTS.uk);
  const isFormReady =
    nameValid &&
    Boolean(contactType) &&
    (contactType !== 'email' || emailDomainStatus === 'valid') &&
    message.trim().length >= 5;

  useEffect(() => {
    if (!isOpen || contactType !== 'email') {
      setEmailDomainStatus('idle');
      return;
    }
    const emailVal = contact.trim();
    setEmailDomainStatus('checking');
    const timer = window.setTimeout(async () => {
      try {
        const res = await fetch('/api/verify/check-email', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: emailVal }),
        });
        const data = await res.json();
        setEmailDomainStatus(data?.success ? 'valid' : 'invalid');
      } catch {
        setEmailDomainStatus('idle');
      }
    }, 400);
    return () => window.clearTimeout(timer);
  }, [isOpen, contact, contactType]);

  useEffect(() => {
    if (!isOpen || !contactType || !canonicalContact) {
      setServerVerified(false);
      return;
    }
    if (getVerifiedContacts().includes(canonicalContact)) {
      setServerVerified(true);
      return;
    }
    setServerVerified(false);
    const timer = window.setTimeout(async () => {
      try {
        const res = await fetch('/api/verify/check-known', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ contact: canonicalContact }),
        });
        const data = await res.json();
        if (data?.verified) {
          markContactVerified(canonicalContact);
          setServerVerified(true);
        }
      } catch {}
    }, 350);
    return () => window.clearTimeout(timer);
  }, [isOpen, contactType, canonicalContact]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitAttempted(true);
    if (!nameValid) {
      setActiveField('name');
      nameInputRef.current?.focus();
      return;
    }
    if (!contactType || (contactType === 'email' && emailDomainStatus === 'invalid')) {
      setActiveField('contact');
      contactInputRef.current?.focus();
      return;
    }
    if (message.trim().length < 5) {
      setActiveField('message');
      msgInputRef.current?.focus();
      return;
    }

    setError('');
    setIsSending(true);
    try {
      const targetContact = normalizedPhone || contact.trim();
      if (isAlreadyVerified) {
        const resp = await fetch('/api/leads/quick', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: name.trim(),
            phone: targetContact,
            service: message.trim().slice(0, 300),
            verified: true,
          }),
        });
        if (!resp.ok) {
          setError(txt.errContact);
          return;
        }
        onSubmitLead({
          name: name.trim(),
          phone: targetContact,
          service: message.trim().slice(0, 140),
          alreadySynced: true,
        });
        setIsSuccess(true);
        return;
      }
      const resp = await fetch('/api/verify/start', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          contact: targetContact,
          contactType,
          service: message.trim().slice(0, 300),
        }),
      });
      const data = await resp.json();
      if (!resp.ok || !data?.success) {
        if (data?.error === 'invalid_email_domain') setError(txt.errEmailDomain);
        else if (data?.error === 'email_send_failed') setError(txt.errEmailSend);
        else setError(txt.errContact);
        return;
      }
      setBotOpened(false);
      setVerifyStep({
        sessionId: data.sessionId,
        mode: data.mode,
        botUrl: data.botUrl || '',
        botConfigured: Boolean(data.botConfigured),
      });
    } catch {
      setError(txt.errContact);
    } finally {
      setIsSending(false);
    }
  };

  const handleConfirmSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!verifyStep) return;
    if (!/^\d{4}$/.test(codeInput.trim())) {
      setError(txt.errCode);
      return;
    }
    void confirmVerification(verifyStep.sessionId, codeInput.trim());
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#070a12]/80 backdrop-blur-md">
      <div className="w-full max-w-md bg-[#111726] border border-[#3b494b]/40 rounded-2xl p-6 shadow-2xl relative text-white">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute top-4 right-4 w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center text-gray-400 hover:text-white transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {isSuccess ? (
          <div className="py-6 text-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold">{txt.successTitle}</h3>
            <p className="text-sm text-gray-300">{txt.successDesc}</p>
            <button
              type="button"
              onClick={onClose}
              className="mt-2 px-6 py-2.5 rounded-xl bg-brand-primary-container text-[#041322] font-bold text-sm hover:brightness-110 transition-all cursor-pointer"
            >
              {txt.closeBtn}
            </button>
          </div>
        ) : verifyStep ? (
          <form onSubmit={handleConfirmSubmit} noValidate className="space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 text-xs font-bold">
              <MessageSquare className="w-3.5 h-3.5" />
              <span>{txt.verifyTitle}</span>
            </div>

            {verifyStep.mode === 'email' ? (
              <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                {txt.verifyEmailDesc} <strong className="text-white">{contact.trim()}</strong>
              </p>
            ) : (
              <div className="space-y-3">
                <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                  {verifyStep.mode === 'phone' ? txt.verifyPhoneDesc : txt.verifyTgDesc}
                </p>
                {verifyStep.botConfigured && verifyStep.botUrl ? (
                  <div className="space-y-2">
                    <a
                      href={verifyStep.botUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setBotOpened(true)}
                      className="w-full py-2.5 px-4 rounded-xl bg-[#229ED9]/20 border border-[#229ED9]/50 hover:bg-[#229ED9]/30 text-sky-300 font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all"
                    >
                      <Send className="w-4 h-4" />
                      <span>{txt.openBotBtn}</span>
                    </a>
                    <div className="flex items-center justify-between gap-2 text-[11px]">
                      <a
                        href={`https://web.telegram.org/k/#?tgaddr=${encodeURIComponent(
                          verifyStep.botUrl.replace(/^https:\/\/t\.me\/([^?]+)\?start=(.+)$/, 'tg://resolve?domain=$1&start=$2')
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => setBotOpened(true)}
                        className="text-sky-400/90 hover:text-sky-300 underline underline-offset-2"
                      >
                        {txt.openWebBotBtn}
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          void navigator.clipboard?.writeText(`/start verify_${verifyStep.sessionId}`);
                          setBotOpened(true);
                          setCmdCopied(true);
                          window.setTimeout(() => setCmdCopied(false), 3000);
                        }}
                        className="text-gray-400 hover:text-white underline underline-offset-2 cursor-pointer"
                      >
                        {cmdCopied ? txt.copiedCmd : txt.copyCmdBtn}
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="text-xs text-amber-300 bg-amber-500/10 border border-amber-500/30 rounded-lg p-2.5">
                    {txt.errBotNotSet}
                  </div>
                )}
                {verifyStep.botConfigured && botOpened && (
                  <div className="text-[11px] text-cyan-300/80 text-center">{txt.waitingBot}</div>
                )}
              </div>
            )}

            {(verifyStep.mode === 'email' || botOpened) && (
              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1.5">{txt.codeLabel} *</label>
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={4}
                  required
                  value={codeInput}
                  onChange={(e) => { setCodeInput(e.target.value.replace(/\D/g, '').slice(0, 4)); if (error) setError(''); }}
                  placeholder="----"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#0b101b] border border-white/15 focus:border-brand-primary-container outline-none text-center text-lg tracking-[0.4em] font-mono text-white"
                />
              </div>
            )}

            {error && <div className="text-xs font-semibold text-red-400">{error}</div>}

            <div className="flex gap-2.5">
              <button
                type="button"
                onClick={() => { setVerifyStep(null); setBotOpened(false); setCodeInput(''); setError(''); }}
                className="px-4 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-gray-300 font-semibold text-xs sm:text-sm cursor-pointer"
              >
                {txt.backBtn}
              </button>
              {(verifyStep.mode === 'email' || botOpened) && (
                <button
                  type="submit"
                  disabled={isSending || codeInput.trim().length !== 4}
                  className="flex-1 py-3 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 text-[#041322] font-extrabold text-sm flex items-center justify-center gap-2 hover:brightness-110 transition-all cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:brightness-100"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{txt.confirmBtn}</span>
                </button>
              )}
            </div>
          </form>
        ) : (
          <form onSubmit={handleSubmit} noValidate autoComplete="off" className="space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-bold">
              <MessageSquare className="w-3.5 h-3.5" />
              <span>{txt.badge}</span>
            </div>
            <div>
              <h3 className="text-xl font-extrabold text-white">{txt.title}</h3>
              <p className="text-xs sm:text-sm text-gray-400 mt-1">{txt.subtitle}</p>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1.5">{txt.nameLabel} *</label>
              <div className="relative">
                <input
                  ref={nameInputRef}
                  type="text"
                  autoComplete="off"
                  required
                  value={name}
                  onChange={(e) => { setName(e.target.value); setActiveField('name'); if (error) setError(''); if (submitAttempted) setSubmitAttempted(false); }}
                  onFocus={() => { setNameTouched(false); setActiveField('name'); }}
                  onBlur={() => { if (name.trim()) setNameTouched(true); }}
                  placeholder={txt.namePlaceholder}
                  className={`w-full px-3.5 py-2.5 rounded-xl bg-[#0b101b] border outline-none text-sm text-white ${
                    name.trim()
                      ? nameValid
                        ? 'border-emerald-500/60 focus:border-emerald-400'
                        : 'border-rose-500/60 focus:border-rose-400'
                      : submitAttempted
                      ? 'border-rose-500/60 focus:border-rose-400'
                      : 'border-white/10 focus:border-brand-primary-container'
                  }`}
                />
                {activeField === 'name' && ((name.trim() && !nameValid) || (!name.trim() && submitAttempted)) && (
                  <div
                    role="tooltip"
                    className="absolute left-0 top-full mt-1 z-30 max-w-full rounded-lg bg-emerald-400 border border-emerald-300 px-2.5 py-1.5 text-[11px] font-bold text-slate-950 shadow-2xl flex items-center gap-2"
                  >
                    <span className="absolute -top-1 left-4 w-2 h-2 rotate-45 bg-emerald-400 border-l border-t border-emerald-300" />
                    <span className="w-4 h-4 rounded bg-slate-950 text-emerald-400 text-[10px] font-black flex items-center justify-center shrink-0">!</span>
                    <span>{getNameError(name, CONTACT_UI_TEXTS[language] || CONTACT_UI_TEXTS.uk) || txt.errName}</span>
                  </div>
                )}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1.5">{txt.contactLabel} *</label>
              <div className="relative">
                <input
                  ref={contactInputRef}
                  type="text"
                  autoComplete="off"
                  required
                  value={contact}
                  onChange={(e) => { setContact(e.target.value); setActiveField('contact'); if (error) setError(''); if (submitAttempted) setSubmitAttempted(false); }}
                  onFocus={() => { setContactTouched(false); setActiveField('contact'); }}
                  onBlur={() => { if (contact.trim()) setContactTouched(true); }}
                  placeholder={txt.contactPlaceholder}
                  className={`w-full px-3.5 py-2.5 rounded-xl bg-[#0b101b] border outline-none text-sm text-white ${
                    contact.trim()
                      ? contactType && emailDomainStatus !== 'invalid'
                        ? 'border-emerald-500/60 focus:border-emerald-400'
                        : 'border-rose-500/60 focus:border-rose-400'
                      : submitAttempted && nameValid
                      ? 'border-rose-500/60 focus:border-rose-400'
                      : 'border-white/10 focus:border-brand-primary-container'
                  }`}
                />
                {activeField === 'contact' && ((contact.trim() && liveContactError) || (!contact.trim() && submitAttempted && nameValid)) && (
                  <div
                    role="tooltip"
                    className="absolute left-0 top-full mt-1 z-30 max-w-full rounded-lg bg-emerald-400 border border-emerald-300 px-2.5 py-1.5 text-[11px] font-bold text-slate-950 shadow-2xl flex items-center gap-2"
                  >
                    <span className="absolute -top-1 left-4 w-2 h-2 rotate-45 bg-emerald-400 border-l border-t border-emerald-300" />
                    <span className="w-4 h-4 rounded bg-slate-950 text-emerald-400 text-[10px] font-black flex items-center justify-center shrink-0">!</span>
                    <span>{!contact.trim() ? txt.errContact : liveContactError}</span>
                  </div>
                )}
              </div>
              {!contact.trim() ? (
                <div className="mt-1.5 text-[11px] text-gray-400">{txt.contactHint}</div>
              ) : contactType === 'email' && emailDomainStatus === 'checking' ? (
                <div className="mt-1.5 text-[11px] font-semibold text-cyan-300">{txt.checkingEmail}</div>
              ) : contactType && emailDomainStatus !== 'invalid' ? (
                <div className="mt-1.5 text-[11px] font-semibold flex items-center gap-1 text-emerald-400">
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                  <span>
                    {isAlreadyVerified
                      ? txt.okAlreadyVerified
                      : contactType === 'phone'
                      ? `${txt.okPhone}: ${normalizedPhone}`
                      : contactType === 'telegram'
                      ? txt.okTg
                      : txt.okEmail}
                  </span>
                </div>
              ) : (
                <div className="mt-1.5 text-[11px] text-transparent select-none" aria-hidden="true">
                  {txt.contactHint}
                </div>
              )}
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1.5">{txt.msgLabel} *</label>
              <div className="relative">
                <textarea
                  ref={msgInputRef}
                  rows={3}
                  required
                  value={message}
                  onChange={(e) => { setMessage(e.target.value); setActiveField('message'); if (error) setError(''); if (submitAttempted) setSubmitAttempted(false); }}
                  onFocus={() => setActiveField('message')}
                  placeholder={txt.msgPlaceholder}
                  className={`w-full px-3.5 py-2.5 rounded-xl bg-[#0b101b] border outline-none text-sm text-white resize-none ${
                    submitAttempted && nameValid && contactType && message.trim().length < 5
                      ? 'border-rose-500/60 focus:border-rose-400'
                      : 'border-white/10 focus:border-brand-primary-container'
                  }`}
                />
                {activeField === 'message' && submitAttempted && nameValid && contactType && message.trim().length < 5 && (
                  <div
                    role="tooltip"
                    className="absolute left-0 top-full mt-1 z-30 max-w-full rounded-lg bg-emerald-400 border border-emerald-300 px-2.5 py-1.5 text-[11px] font-bold text-slate-950 shadow-2xl flex items-center gap-2"
                  >
                    <span className="absolute -top-1 left-4 w-2 h-2 rotate-45 bg-emerald-400 border-l border-t border-emerald-300" />
                    <span className="w-4 h-4 rounded bg-slate-950 text-emerald-400 text-[10px] font-black flex items-center justify-center shrink-0">!</span>
                    <span>{txt.errMsg}</span>
                  </div>
                )}
              </div>
            </div>

            {error && <div className="text-xs font-semibold text-red-400">{error}</div>}

            <button
              type="submit"
              disabled={isSending}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 text-[#041322] font-extrabold text-sm flex items-center justify-center gap-2 hover:brightness-110 transition-all cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:brightness-100"
            >
              <Send className="w-4 h-4" />
              <span>{txt.submit}</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
