import { parsePhoneNumberFromString } from 'libphonenumber-js/max';

export type ContactType = 'phone' | 'telegram' | 'email';

export interface ContactErrorTexts {
  errName?: string;
  errNameInvalid?: string;
  errContact: string;
  errContactInvalid?: string;
  errContactNeedPlus: string;
  errContactDigits: string;
  errContactSameDigits: string;
  errContactTg: string;
  errContactEmail: string;
  errEmailDomain: string;
  checkingEmail: string;
  placeholder: string;
  contactLabel: string;
  okPhone: string;
  okTg: string;
  okEmail: string;
}

export const CONTACT_UI_TEXTS: Record<'uk' | 'ru' | 'en', ContactErrorTexts> = {
  uk: {
    errName: "Вкажіть Ваше ім'я!",
    errNameInvalid: 'В цьому імені допущені помилки',
    errContact: 'Вкажіть Ваш телефон з + (напр. +380...), або введіть @telegram чи email',
    errContactInvalid: 'Помилка в контакті: почніть телефон з + (напр. +380...), або введіть @telegram чи email',
    errContactNeedPlus: 'Почніть номер обов’язково з + (напр. +380...)',
    errContactDigits: 'Невірна кількість цифр або код країни для цього номера',
    errContactSameDigits: 'Номер не може складатися з однакових цифр',
    errContactTg: 'Telegram: мінімум 4 латинські символи після @',
    errContactEmail: 'Допишіть коректний email (напр. name@gmail.com)',
    errEmailDomain: 'Домен цієї пошти не існує — перевірте адресу',
    checkingEmail: 'Перевіряємо поштовий домен...',
    placeholder: '+380..., @username або email',
    contactLabel: 'Телефон або Telegram / Email',
    okPhone: 'Єдиний формат телефону',
    okTg: 'Формат Telegram коректний',
    okEmail: 'Поштовий домен підтверджено',
  },
  ru: {
    errName: 'Укажите Ваше имя!',
    errNameInvalid: 'В этом имени допущены ошибки',
    errContact: 'Укажите Ваш телефон с + (напр. +380...), или введите @telegram либо email',
    errContactInvalid: 'Ошибка в контакте: начните телефон с + (напр. +380...), или введите @telegram либо email',
    errContactNeedPlus: 'Начните номер обязательно с + (напр. +380...)',
    errContactDigits: 'Неверное количество цифр или код страны для этого номера',
    errContactSameDigits: 'Номер не может состоять из одинаковых цифр',
    errContactTg: 'Telegram: минимум 4 латинских символа после @',
    errContactEmail: 'Допишите корректный email (напр. name@gmail.com)',
    errEmailDomain: 'Домен этой почты не существует — проверьте адрес',
    checkingEmail: 'Проверяем почтовый домен...',
    placeholder: '+380..., @username или email',
    contactLabel: 'Телефон или Telegram / Email',
    okPhone: 'Единый формат телефона',
    okTg: 'Формат Telegram корректен',
    okEmail: 'Почтовый домен подтверждён',
  },
  en: {
    errName: 'Please enter your name!',
    errNameInvalid: 'This name contains errors',
    errContact: 'Enter your phone with + (e.g. +380...), or @telegram or email',
    errContactInvalid: 'Invalid contact: start phone with + (e.g. +380...), or enter @telegram or email',
    errContactNeedPlus: 'Phone number must start with + (e.g. +380...)',
    errContactDigits: 'Invalid digit count or country code for this number',
    errContactSameDigits: 'Number cannot consist of identical digits',
    errContactTg: 'Telegram: at least 4 Latin characters after @',
    errContactEmail: 'Enter a valid email (e.g. name@gmail.com)',
    errEmailDomain: 'This email domain does not exist — please check the address',
    checkingEmail: 'Checking email domain...',
    placeholder: '+380..., @username or email',
    contactLabel: 'Phone or Telegram / Email',
    okPhone: 'Unified phone format',
    okTg: 'Valid Telegram format',
    okEmail: 'Email domain verified',
  },
};

export function isValidName(raw: string): boolean {
  const s = raw.trim();
  if (s.length < 2 || s.length > 50) return false;
  if (s.length === 2 && !/^(ян|li)$/i.test(s)) return false;
  if (!/^[a-zA-Zа-яА-ЯіІїЇєЄґҐ'’\-\s]+$/.test(s)) return false;
  if (!/[аеєиіїоуюяёэыАЕЄИІЇОУЮЯЁЭЫaeiouyAEIOUY]/.test(s)) return false;
  if (/^[ыъь]/i.test(s)) return false;
  if (/^(.)\1+$/i.test(s)) return false;
  if (/(.)\1{2,}/i.test(s)) return false;
  if (/^(.{2,4})\1+$/i.test(s.replace(/\s+/g, ''))) return false;
  if (/(йцу|цук|фыв|ыва|фіва|вап|олдж|ячс|чсм|qwe|asd|sdf|dfg|zxc|xcv|cvb)/i.test(s)) return false;
  return true;
}

export function getNameError(
  raw: string,
  txt: Pick<ContactErrorTexts, 'errName' | 'errNameInvalid'>,
): string | null {
  const s = raw.trim();
  if (!s) return txt.errName || null;
  if (!isValidName(s)) return txt.errNameInvalid || txt.errName || null;
  return null;
}

export function normalizePhoneE164(raw: string): string | null {
  const s = raw.trim();
  if (!s.startsWith('+') || !/^\+[\d\s\-()]{9,19}$/.test(s)) return null;
  const digits = s.replace(/\D/g, '');
  if (/^(\d)\1+$/.test(digits)) return null;
  const parsed = parsePhoneNumberFromString(s);
  return parsed && parsed.isValid() ? parsed.number : null;
}

export function detectContactType(raw: string): ContactType | null {
  const s = raw.trim();
  if (!s) return null;
  if (/^[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}$/.test(s)) return 'email';
  if (/^@[a-zA-Z][a-zA-Z0-9_]{3,31}$/.test(s) || /^https?:\/\/t\.me\/[a-zA-Z][a-zA-Z0-9_]{3,31}\/?$/i.test(s)) {
    return 'telegram';
  }
  if (normalizePhoneE164(s)) return 'phone';
  return null;
}

export function getContactLiveError(raw: string, txt: Pick<ContactErrorTexts, 'errContact' | 'errContactInvalid' | 'errContactNeedPlus' | 'errContactDigits' | 'errContactSameDigits' | 'errContactTg' | 'errContactEmail'>): string | null {
  const s = raw.trim();
  if (!s || detectContactType(s)) return null;
  if (s.startsWith('@') || /t\.me\//i.test(s)) return txt.errContactTg;
  if (s.includes('@')) return txt.errContactEmail;
  if (/^[\d\s+\-()]+$/.test(s)) {
    const digits = s.replace(/\D/g, '');
    if (digits.length >= 4 && /^(\d)\1+$/.test(digits)) return txt.errContactSameDigits;
    if (!s.startsWith('+')) return txt.errContactNeedPlus;
    return txt.errContactDigits;
  }
  return txt.errContactInvalid || txt.errContact;
}
