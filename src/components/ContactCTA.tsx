import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, Zap, Send, Check, Paperclip, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import {
  CONTACT_UI_TEXTS,
  isValidName,
  getNameError,
  normalizePhoneE164,
  detectContactType,
  getContactLiveError,
} from '../utils/contactValidation';

interface LeadAttachment {
  name: string;
  mimeType: string;
  base64: string;
}

const ALLOWED_FILE_EXTS = new Set([
  'pdf', 'png', 'jpg', 'jpeg', 'webp', 'doc', 'docx', 'xlsx', 'txt', 'zip',
]);
const MAX_ATTACHMENT_BYTES = 5 * 1024 * 1024;

interface ContactCTAProps {
  onSubmitLead: (lead: {
    name: string;
    phone: string;
    service: string;
    attachment?: LeadAttachment;
  }) => void;
  onOpenCallback?: () => void;
}

export default function ContactCTA({ onSubmitLead }: ContactCTAProps) {
  const { t, language } = useLanguage();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState('');
  const [comment, setComment] = useState('');
  const [emailStatus, setEmailStatus] = useState<'idle' | 'checking' | 'valid' | 'invalid'>('idle');
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [activeField, setActiveField] = useState<'name' | 'phone' | null>(null);
  const [attachment, setAttachment] = useState<LeadAttachment | null>(null);
  const [fileSize, setFileSize] = useState(0);
  const [fileError, setFileError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const contactInputRef = useRef<HTMLInputElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const cTxt = CONTACT_UI_TEXTS[language] || CONTACT_UI_TEXTS.uk;
  const nameValid = isValidName(name);
  const contactType = detectContactType(phone);
  const normalizedPhone = contactType === 'phone' ? normalizePhoneE164(phone) : null;
  const liveContactError =
    contactType === 'email' && emailStatus === 'invalid'
      ? cTxt.errEmailDomain
      : getContactLiveError(phone, cTxt);
  const hasStartedTyping = Boolean(name.trim() || phone.trim());
  const isFormReady =
    nameValid &&
    Boolean(contactType) &&
    (contactType !== 'email' || emailStatus === 'valid');

  // Initialize service choice on language load or change
  useEffect(() => {
    setService(t.contact.opt1);
  }, [t]);

  useEffect(() => {
    if (contactType !== 'email') {
      setEmailStatus('idle');
      return;
    }
    const emailVal = phone.trim();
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
  }, [phone, contactType]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitAttempted(true);
    if (!nameValid) {
      nameInputRef.current?.focus();
      return;
    }
    if (!isFormReady) {
      contactInputRef.current?.focus();
      return;
    }

    setIsSubmitting(true);
    const fullService = comment.trim() ? `${service} — ${comment.trim().slice(0, 220)}` : service;
    onSubmitLead({
      name: name.trim(),
      phone: normalizedPhone || phone.trim(),
      service: fullService,
      attachment: attachment || undefined,
    });
    setIsSubmitting(false);
    setIsSuccess(true);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    const ext = file.name.split('.').pop()?.toLowerCase() || '';
    if (!ALLOWED_FILE_EXTS.has(ext)) {
      setFileError(
        language === 'ru'
          ? 'Разрешены: .pdf, .png, .jpg, .webp, .doc, .docx, .xlsx, .txt, .zip'
          : language === 'en'
          ? 'Allowed: .pdf, .png, .jpg, .webp, .doc, .docx, .xlsx, .txt, .zip'
          : 'Дозволено: .pdf, .png, .jpg, .webp, .doc, .docx, .xlsx, .txt, .zip'
      );
      return;
    }
    if (file.size > MAX_ATTACHMENT_BYTES) {
      setFileError(
        language === 'ru'
          ? 'Максимальный размер файла — 5 МБ'
          : language === 'en'
          ? 'Maximum file size is 5 MB'
          : 'Максимальний розмір файлу — 5 МБ'
      );
      return;
    }
    setFileError('');
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      const base64 = result.includes(',') ? result.split(',')[1] : result;
      if (base64) {
        setAttachment({
          name: file.name.slice(0, 120),
          mimeType: file.type || 'application/octet-stream',
          base64,
        });
        setFileSize(file.size);
      }
    };
    reader.readAsDataURL(file);
  };

  const bullets = [
    t.contact.bullet1,
    t.contact.bullet2,
    t.contact.bullet3
  ];

  const statusLabel = {
    uk: 'Статус',
    ru: 'Статус',
    en: 'Status'
  }[language] || 'Статус';

  const statusText = {
    uk: 'Передано менеджеру',
    ru: 'Передано менеджеру',
    en: 'Sent to manager'
  }[language] || 'Передано менеджеру';

  const responseTimeLabel = {
    uk: 'Час відповіді',
    ru: 'Время ответа',
    en: 'Response time'
  }[language] || 'Час відповіді';

  const responseTimeText = {
    uk: 'до 15 хвилин',
    ru: 'до 15 минут',
    en: 'within 15 minutes'
  }[language] || 'до 15 хвилин';

  const disclaimerText = {
    uk: 'Натискаючи кнопку, ви погоджуєтеся з політикою конфіденційності та обробкою персональних даних.',
    ru: 'Нажимая кнопку, вы соглашаетесь с политикой конфиденциальности и обработкой персональных данных.',
    en: 'By clicking the button, you agree to our Privacy Policy and processing of personal data.'
  }[language] || 'Натискаючи кнопку, ви погоджуєтеся з політикою конфіденційності та обробкою персональних даних.';

  return (
    <section className="py-24 bg-transparent relative overflow-hidden" id="contact-cta-section">
      {/* Glow ball */}
      <div className="absolute -top-32 -right-32 w-64 h-64 bg-brand-primary-container/10 blur-[90px] rounded-full pointer-events-none" />
      <div className="absolute -bottom-32 -left-32 w-64 h-64 bg-brand-secondary-container/10 blur-[90px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-10">
        <div className="bg-brand-surface-container-high/80 rounded-2xl p-6 md:p-12 border border-brand-outline-variant/15 shadow-2xl relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* Left Info Column */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-primary-container/10 border border-brand-primary-container/15 text-brand-primary-container text-xs font-semibold">
                <Zap className="w-3.5 h-3.5" /> {t.contact.badge}
              </div>
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-brand-on-surface leading-tight">
                {t.contact.title}
              </h2>
              <p className="text-sm sm:text-base text-brand-on-surface-variant leading-relaxed max-w-lg">
                {t.contact.desc}
              </p>

              {/* Checkbox bullets */}
              <ul className="space-y-4 pt-2">
                {bullets.map((b, idx) => (
                  <li key={idx} className="flex items-start gap-3.5 text-brand-on-surface">
                    <CheckCircle2 className="w-5.5 h-5.5 text-brand-primary-container shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm">{b}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Right Form Column with Transition */}
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="bg-brand-surface p-6 md:p-8 rounded-xl border border-brand-outline-variant/20 relative"
            >
              <AnimatePresence mode="wait">
                {!isSuccess ? (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    noValidate
                    autoComplete="off"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="space-y-4"
                    id="cta-form"
                  >
                    <div className="relative">
                      <label htmlFor="cta-name" className="block text-xs font-semibold text-brand-on-surface-variant mb-1.5">
                        {t.contact.label_name} *
                      </label>
                      <input
                        ref={nameInputRef}
                        id="cta-name"
                        type="text"
                        autoComplete="off"
                        value={name}
                        onChange={(e) => { setName(e.target.value); setActiveField('name'); if (submitAttempted) setSubmitAttempted(false); }}
                        onFocus={() => { setActiveField('name'); if (fileError) setFileError(''); }}
                        placeholder={t.contact.placeholder_name}
                        className={`w-full bg-brand-surface-container border rounded px-4 py-3 text-xs md:text-sm text-brand-on-surface outline-none transition-colors ${
                          name.trim()
                            ? nameValid
                              ? 'border-emerald-500/60 focus:border-emerald-400'
                              : 'border-rose-500/60 focus:border-rose-400'
                            : submitAttempted
                            ? 'border-rose-500/60 focus:border-rose-400'
                            : 'border-brand-outline-variant/50 focus:border-brand-primary-container focus:ring-1 focus:ring-brand-primary-container'
                        }`}
                      />
                      {activeField === 'name' && ((name.trim() && !nameValid) || (!name.trim() && submitAttempted)) && (
                        <div
                          role="tooltip"
                          className="absolute left-0 top-full mt-1 z-30 max-w-full rounded-lg bg-emerald-400 border border-emerald-300 px-2.5 py-1.5 text-[11px] font-bold text-slate-950 shadow-2xl flex items-center gap-2"
                        >
                          <span className="absolute -top-1 left-4 w-2 h-2 rotate-45 bg-emerald-400 border-l border-t border-emerald-300" />
                          <span className="w-4 h-4 rounded bg-slate-950 text-emerald-400 text-[10px] font-black flex items-center justify-center shrink-0">!</span>
                          <span>{getNameError(name, cTxt)}</span>
                        </div>
                      )}
                    </div>

                    <div className="relative">
                      <label htmlFor="cta-phone" className="block text-xs font-semibold text-brand-on-surface-variant mb-1.5">
                        {cTxt.contactLabel} *
                      </label>
                      <input
                        ref={contactInputRef}
                        id="cta-phone"
                        type="text"
                        autoComplete="off"
                        value={phone}
                        onChange={(e) => { setPhone(e.target.value); setActiveField('phone'); if (submitAttempted) setSubmitAttempted(false); }}
                        onFocus={() => { setActiveField('phone'); if (fileError) setFileError(''); }}
                        placeholder={cTxt.placeholder}
                        className={`w-full bg-brand-surface-container border rounded px-4 py-3 text-xs md:text-sm text-brand-on-surface outline-none transition-colors ${
                          phone.trim()
                            ? contactType && emailStatus !== 'invalid'
                              ? 'border-emerald-500/60 focus:border-emerald-400'
                              : 'border-rose-500/60 focus:border-rose-400'
                            : submitAttempted && nameValid
                            ? 'border-rose-500/60 focus:border-rose-400'
                            : 'border-brand-outline-variant/50 focus:border-brand-primary-container focus:ring-1 focus:ring-brand-primary-container'
                        }`}
                      />
                      {activeField === 'phone' && ((phone.trim() && liveContactError) || (!phone.trim() && submitAttempted && nameValid)) && (
                        <div
                          role="tooltip"
                          className="absolute left-0 top-full mt-1 z-30 max-w-full rounded-lg bg-emerald-400 border border-emerald-300 px-2.5 py-1.5 text-[11px] font-bold text-slate-950 shadow-2xl flex items-center gap-2"
                        >
                          <span className="absolute -top-1 left-4 w-2 h-2 rotate-45 bg-emerald-400 border-l border-t border-emerald-300" />
                          <span className="w-4 h-4 rounded bg-slate-950 text-emerald-400 text-[10px] font-black flex items-center justify-center shrink-0">!</span>
                          <span>{!phone.trim() ? cTxt.errContact : liveContactError}</span>
                        </div>
                      )}
                      {phone.trim() && contactType === 'email' && emailStatus === 'checking' && (
                        <div className="mt-1.5 text-[11px] font-semibold text-cyan-300">{cTxt.checkingEmail}</div>
                      )}
                      {phone.trim() && contactType && emailStatus !== 'invalid' && emailStatus !== 'checking' && (
                        <div className="mt-1.5 text-[11px] font-semibold flex items-center gap-1 text-emerald-400">
                          <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                          <span>
                            {contactType === 'phone'
                              ? `${cTxt.okPhone}: ${normalizedPhone}`
                              : contactType === 'telegram'
                              ? cTxt.okTg
                              : cTxt.okEmail}
                          </span>
                        </div>
                      )}
                    </div>

                    <div>
                      <label htmlFor="cta-service" className="block text-xs font-semibold text-brand-on-surface-variant mb-1.5">
                        {t.contact.label_service}
                      </label>
                      <div className="relative">
                        <select
                          id="cta-service"
                          value={service}
                          onChange={(e) => setService(e.target.value)}
                          className="w-full bg-[#1b1f2b] border border-brand-outline-variant/50 rounded-xl px-4 py-3 text-xs md:text-sm text-brand-on-surface focus:border-brand-primary-container focus:ring-1 focus:ring-brand-primary-container outline-none transition-colors appearance-none cursor-pointer"
                        >
                          <option value={t.contact.opt1} className="bg-[#171b27] text-white py-2">{t.contact.opt1}</option>
                          <option value={t.contact.opt2} className="bg-[#171b27] text-white py-2">{t.contact.opt2}</option>
                          <option value={t.contact.opt3} className="bg-[#171b27] text-white py-2">{t.contact.opt3}</option>
                          <option value={t.contact.opt4} className="bg-[#171b27] text-white py-2">{t.contact.opt4}</option>
                          <option value={t.contact.opt5} className="bg-[#171b27] text-white py-2">{t.contact.opt5}</option>
                        </select>
                        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-brand-on-surface-variant">
                          <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                            <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                          </svg>
                        </div>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="cta-comment" className="block text-xs font-semibold text-brand-on-surface-variant mb-1.5">
                        {language === 'ru'
                          ? 'Комментарий или ссылка на сайт (необязательно)'
                          : language === 'en'
                          ? 'Comment or website link (optional)'
                          : "Коментар або посилання на сайт (необов'язково)"}
                      </label>
                      <textarea
                        id="cta-comment"
                        rows={2}
                        maxLength={250}
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                        onFocus={() => { setActiveField(null); if (fileError) setFileError(''); }}
                        placeholder={
                          language === 'ru'
                            ? 'Например: https://site.ua или кратко опишите задачу...'
                            : language === 'en'
                            ? 'e.g. https://site.com or briefly describe your task...'
                            : 'Наприклад: https://site.ua або коротко опишіть задачу...'
                        }
                        className="w-full bg-brand-surface-container border border-brand-outline-variant/50 rounded-xl px-4 py-2.5 text-xs md:text-sm text-brand-on-surface focus:border-brand-primary-container focus:ring-1 focus:ring-brand-primary-container outline-none transition-colors resize-none"
                      />
                    </div>

                    <div>
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept=".pdf,.png,.jpg,.jpeg,.webp,.doc,.docx,.xlsx,.txt,.zip"
                        onChange={handleFileChange}
                        className="hidden"
                      />
                      <div className="relative">
                        {attachment ? (
                          <div className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/40 text-xs text-emerald-200">
                            <span className="flex items-center gap-2 truncate">
                              <Paperclip className="w-3.5 h-3.5 shrink-0 text-emerald-400" />
                              <span className="truncate font-semibold">{attachment.name}</span>
                              <span className="text-[10px] text-emerald-300/75 shrink-0">
                                ({(fileSize / 1024 / 1024).toFixed(fileSize >= 1024 * 1024 ? 1 : 2)} MB)
                              </span>
                            </span>
                            <button
                              type="button"
                              onClick={() => { setAttachment(null); setFileSize(0); setFileError(''); }}
                              aria-label="Remove file"
                              className="p-1 rounded hover:bg-white/10 text-gray-300 hover:text-white cursor-pointer"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => fileInputRef.current?.click()}
                            className="w-full py-2.5 px-3.5 rounded-xl border border-dashed border-brand-outline-variant/60 bg-brand-surface-container/40 hover:bg-brand-surface-container/80 hover:border-brand-primary-container/50 text-xs text-brand-on-surface-variant hover:text-white flex items-center justify-center gap-2 transition-colors cursor-pointer"
                          >
                            <Paperclip className="w-3.5 h-3.5 text-brand-primary-container" />
                            <span>
                              {language === 'ru'
                                ? 'Прикрепить файл / ТЗ (необязательно, до 5 МБ)'
                                : language === 'en'
                                ? 'Attach file / brief (optional, up to 5 MB)'
                                : "Прикріпити файл / ТЗ (необов'язково, до 5 МБ)"}
                            </span>
                          </button>
                        )}
                        {fileError && (
                          <div
                            role="tooltip"
                            className="absolute left-0 top-full mt-1 z-30 max-w-full rounded-lg bg-emerald-400 border border-emerald-300 px-2.5 py-1.5 text-[11px] font-bold text-slate-950 shadow-2xl flex items-center gap-2"
                          >
                            <span className="absolute -top-1 left-4 w-2 h-2 rotate-45 bg-emerald-400 border-l border-t border-emerald-300" />
                            <span className="w-4 h-4 rounded bg-slate-950 text-emerald-400 text-[10px] font-black flex items-center justify-center shrink-0">!</span>
                            <span>{fileError}</span>
                          </div>
                        )}
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full mt-6 bg-brand-primary-container text-[#00363a] font-bold text-xs sm:text-sm py-4 rounded-xl hover:brightness-110 active:scale-[0.98] transition-all shadow-glow flex items-center justify-center gap-2 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:brightness-100"
                    >
                      {isSubmitting ? (
                        <div className="w-4 h-4 border-2 border-[#00363a] border-t-transparent rounded-full animate-spin" />
                      ) : (
                        <>
                          <Send className="w-4 h-4" /> {t.contact.btn_submit}
                        </>
                      )}
                    </button>

                    <a
                      href="https://t.me/kray_digital_dev"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full mt-2.5 py-2.5 px-4 rounded-xl border border-cyan-500/30 bg-cyan-500/5 hover:bg-cyan-500/15 text-cyan-300 font-semibold text-xs flex items-center justify-center gap-2 transition-all"
                    >
                      <Send className="w-3.5 h-3.5" />
                      {language === 'ru'
                        ? 'Или написать сразу в Telegram (ответ за 10 мин)'
                        : language === 'en'
                        ? 'Or message directly on Telegram (reply in 10 min)'
                        : 'Або написати одразу в Telegram (відповідь за 10 хв)'}
                    </a>

                    <p className="text-[10px] text-brand-on-surface-variant text-center mt-3 opacity-75 leading-relaxed">
                      {disclaimerText}
                    </p>
                  </motion.form>
                ) : (
                  /* SUCCESS FEEDBACK */
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-8 space-y-4"
                    id="cta-success-block"
                  >
                    <div className="w-16 h-16 bg-brand-tertiary-container/10 border-2 border-brand-tertiary-container text-brand-tertiary-container rounded-full flex items-center justify-center mx-auto">
                      <Check className="w-8 h-8 stroke-[3]" />
                    </div>
                    <div className="space-y-1.5">
                      <h4 className="font-display text-lg md:text-xl font-bold text-brand-on-surface">{t.contact.success_title}</h4>
                      <p className="text-xs text-brand-on-surface-variant max-w-xs mx-auto">
                        {t.contact.success_desc}
                      </p>
                    </div>
                    <div className="bg-brand-surface-container-lowest/80 p-3 rounded-lg border border-brand-outline-variant/10 text-[11px] text-brand-on-surface-variant max-w-xs mx-auto text-left space-y-1">
                      <div>{statusLabel}: <strong className="text-brand-tertiary-container">{statusText}</strong></div>
                      <div>{responseTimeLabel}: <strong>{responseTimeText}</strong></div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setIsSuccess(false);
                        setName('');
                        setPhone('');
                      }}
                      className="px-5 py-2 text-xs font-bold text-brand-primary-container bg-brand-primary-container/5 border border-brand-primary-container/20 hover:bg-brand-primary-container/15 rounded transition-all cursor-pointer"
                    >
                      {t.contact.success_btn}
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
}
