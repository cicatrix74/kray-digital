(function initDocTemplates(global) {
  'use strict';

  const MONTHS_GEN = [
    'січня', 'лютого', 'березня', 'квітня', 'травня', 'червня',
    'липня', 'серпня', 'вересня', 'жовтня', 'листопада', 'грудня',
  ];

  const DOC_LABELS = {
    invoice: 'Рахунок-фактура',
    waybill: 'Видаткова накладна',
    ttn: 'Товарно-транспортна накладна (ТТН)',
    act: 'Акт виконаних робіт / наданих послуг',
    letter: 'Фірмовий бланк листа',
    proposal: 'Комерційна пропозиція',
    stock_in: 'Прибуткова накладна',
    inventory: 'Інвентаризаційний опис',
    poa: 'Довіреність на отримання ТМЦ',
    pko: 'Прибутковий касовий ордер (КО-1)',
    vko: 'Видатковий касовий ордер (КО-2)',
  };

  function esc(val) {
    return String(val ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function safeImgSrc(url) {
    if (!url || typeof url !== 'string') return '';
    if (/^data:image\/(?:png|jpeg|jpg|webp);base64,[A-Za-z0-9+/=]+$/i.test(url)) {
      return url;
    }
    return '';
  }

  function nl2br(str) {
    return esc(str).replace(/\r?\n/g, '<br>');
  }

  function num(val) {
    const n = Number(String(val ?? '').replace(',', '.').replace(/\s+/g, ''));
    return Number.isFinite(n) ? n : 0;
  }

  function round2(n) {
    return Math.round((Number(n) + Number.EPSILON) * 100) / 100;
  }

  function formatMoney(val) {
    const n = Number.isFinite(Number(val)) ? Number(val) : 0;
    const sign = n < 0 ? '−' : '';
    const fixed = Math.abs(n).toFixed(2);
    const [intPart, decPart] = fixed.split('.');
    return sign + intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ',' + decPart;
  }

  function formatQty(val) {
    const n = num(val);
    if (Number.isInteger(n)) return String(n);
    return n.toFixed(3).replace(/0+$/, '').replace(/\.$/, '').replace('.', ',');
  }

  function currencyMeta(code) {
    if (code === 'EUR') return { symbol: '€', short: 'EUR', nameGen: 'євро' };
    if (code === 'USD') return { symbol: '$', short: 'USD', nameGen: 'доларів США' };
    return { symbol: '₴', short: 'грн', nameGen: 'гривень' };
  }

  function formatDateUA(iso) {
    if (!iso || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return iso ? esc(iso) : '«___» ____________ 20__ р.';
    const [y, m, d] = iso.split('-').map(Number);
    return `${d} ${MONTHS_GEN[m - 1] || ''} ${y} р.`;
  }

  function formatDateShort(iso) {
    if (!iso || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return esc(iso || '');
    const [y, m, d] = iso.split('-');
    return `${d}.${m}.${y}`;
  }

  function cleanIban(raw) {
    return String(raw || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
  }

  function formatIban(raw) {
    const c = cleanIban(raw);
    if (!c) return '';
    return c.replace(/(.{4})/g, '$1 ').trim();
  }

  // Official active Ukrainian banks & branches directory (NBU API bank.gov.ua + Treasury)
  const UA_BANKS_MFO = {
    '300001': 'Національний банк України',
    '300119': 'АТ «БАНК АЛЬЯНС»',
    '300335': 'АТ «Райффайзен Банк»',
    '300346': 'АТ «Сенс Банк»',
    '300465': 'АТ «Ощадбанк»',
    '300506': 'АТ «ПЕРШИЙ ІНВЕСТИЦІЙНИЙ БАНК»',
    '300528': 'АТ «ОТП БАНК»',
    '300539': 'АТ «ІНГ Банк Україна»',
    '300584': 'АТ «СІТІБАНК»',
    '300614': 'АТ «КРЕДІ АГРІКОЛЬ БАНК»',
    '300647': 'АТ «БАНК КД»',
    '300658': 'АТ «ПІРЕУС БАНК МКБ»',
    '302076': 'Філія-Вінницьке обласне управління АТ «Ощадбанк»',
    '303398': 'Філія-Волинське обласне управління АТ «Ощадбанк»',
    '304665': 'Філія-Луганське обласне управління АТ «Ощадбанк»',
    '305299': 'АТ КБ «ПриватБанк»',
    '305482': 'Філія-Дніпропетровське обласне управління АТ «Ощадбанк»',
    '305653': 'Дніпропетровська обласна дирекція АТ «Райффайзен Банк»',
    '305675': 'Філія АТ «Укрексімбанк» у Східному регіоні',
    '305749': 'АТ «БАНК КРЕДИТ ДНІПРО»',
    '306500': 'АТ «АБ “РАДАБАНК”»',
    '307123': 'АТ «ВСТ БАНК»',
    '307770': 'АТ «А-БАНК»',
    '311647': 'Філія-Житомирське обласне управління АТ «Ощадбанк»',
    '312356': 'Філія-Закарпатське обласне управління АТ «Ощадбанк»',
    '313582': 'АТ «МетаБанк»',
    '313849': 'АКБ «ІНДУСТРІАЛБАНК»',
    '313957': 'Філія-Запорізьке обласне управління АТ «Ощадбанк»',
    '315784': 'Філія-Хмельницьке обласне управління АТ «Ощадбанк»',
    '320371': 'АТ «БАНК “УКРАЇНСЬКИЙ КАПІТАЛ”»',
    '320478': 'АБ «УКРГАЗБАНК»',
    '320940': 'АТ «АЛЬТБАНК»',
    '320984': 'АТ «ПРОКРЕДИТ БАНК»',
    '321723': 'АТ «НоваБанк»',
    '322001': 'АТ «УНІВЕРСАЛ БАНК»',
    '322313': 'АТ «Укрексімбанк»',
    '322539': 'АТ «ЮНЕКС БАНК»',
    '322540': 'АТ «КОМІНБАНК»',
    '322669': 'Філія-Головне управління по м. Києву та Київській області АТ «Ощадбанк»',
    '322904': 'Київська регіональна дирекція АТ «Райффайзен Банк»',
    '323475': 'Філія-Кіровоградське обласне управління АТ «Ощадбанк»',
    '325268': 'АТ АКБ «Львів»',
    '325365': 'АТ «КРЕДОБАНК»',
    '325570': 'Львівська обласна дирекція АТ «Райффайзен Банк»',
    '325718': 'Філія АТ «Укрексімбанк» у Західному регіоні',
    '325796': 'Філія-Львівське обласне управління АТ «Ощадбанк»',
    '325990': 'АТ «ОКСІ БАНК»',
    '326461': 'Філія-Миколаївське обласне управління АТ «Ощадбанк»',
    '328168': 'ПАТ «МТБ БАНК»',
    '328209': 'Акціонерний банк «Південний»',
    '328351': 'Одеська обласна дирекція АТ «Райффайзен Банк»',
    '328618': 'Філія АТ «Укрексімбанк» у Південному регіоні',
    '328845': 'Філія-Одеське обласне управління АТ «Ощадбанк»',
    '331467': 'Філія-Полтавське обласне управління АТ «Ощадбанк»',
    '331489': 'АТ «Полтава-банк»',
    '333368': 'Філія-Рівненське обласне управління АТ «Ощадбанк»',
    '334840': 'ПрАТ «БАНК ФАМІЛЬНИЙ»',
    '334851': 'АТ «ПУМБ»',
    '335106': 'Філія-Донецьке обласне управління АТ «Ощадбанк»',
    '336503': 'Філія-Івано-Франківське обласне управління АТ «Ощадбанк»',
    '337568': 'Філія-Сумське обласне управління АТ «Ощадбанк»',
    '338545': 'Філія-Тернопільське обласне управління АТ «Ощадбанк»',
    '339050': 'АТ «КРИСТАЛБАНК»',
    '350589': 'Харківська обласна дирекція АТ «Райффайзен Банк»',
    '351005': 'АТ «УКРСИББАНК»',
    '351254': 'АТ «СКАЙ БАНК»',
    '351607': 'АТ «БАНК “ГРАНТ”»',
    '351618': 'Філія АТ «Укрексімбанк» у Північному регіоні',
    '351823': 'Філія-Харківське обласне управління АТ «Ощадбанк»',
    '352457': 'Філія-Херсонське обласне управління АТ «Ощадбанк»',
    '353100': 'Полікомбанк',
    '353489': 'АТ «АСВІО БАНК»',
    '353553': 'Філія-Чернігівське обласне управління АТ «Ощадбанк»',
    '354507': 'Філія-Черкаське обласне управління АТ «Ощадбанк»',
    '356334': 'Філія-Чернівецьке обласне управління АТ «Ощадбанк»',
    '370140': 'АТ «ЮТЕ БАНК»',
    '377090': 'АТ «ЄПБ»',
    '380106': 'АТ «БАНК ТРАСТ-КАПІТАЛ»',
    '380269': 'СТОЛИЧНА ФІЛІЯ АТ КБ «ПРИВАТБАНК»',
    '380281': 'АТ «БІЗБАНК»',
    '380333': 'Філія АТ «Укрексімбанк» у Центральному регіоні',
    '380366': 'АТ «НЕКСЕНТ БАНК»',
    '380441': 'АТ «КРЕДИТВЕСТ БАНК»',
    '380526': 'АТ «КБ “ГЛОБУС”»',
    '380548': 'АТ «АГРОПРОСПЕРІС БАНК»',
    '380582': 'АТ «МІБ»',
    '380634': 'ПуАТ «КБ “АКОРДБАНК”»',
    '380645': 'АТ «БАНК 3/4»',
    '380731': 'АТ «Дойче Банк ДБУ»',
    '380797': 'АТ «СЕБ КОРПОРАТИВНИЙ БАНК»',
    '380838': 'АТ «ІНТЕЗА САНПАОЛО БАНК»',
    '380883': 'АТ «УБРР»',
    '380946': 'АТ «БАНК АВАНГАРД»',
    '820172': 'Державна казначейська служба України, м. Київ',
    '899998': 'Казначейство України (ел. адм. подат.)',
  };

  function extractMfoFromIban(raw) {
    const c = cleanIban(raw);
    if (/^UA\d{8}/.test(c)) return c.slice(4, 10);
    return '';
  }

  function detectBankByMfo(mfoRaw) {
    const mfo = String(mfoRaw || '').replace(/\D+/g, '').slice(0, 6);
    if (mfo.length !== 6) return { mfo: '', bankName: '' };
    return { mfo, bankName: UA_BANKS_MFO[mfo] || '' };
  }

  function detectBankFromIban(raw) {
    const mfo = extractMfoFromIban(raw);
    if (!mfo) return { mfo: '', bankName: '' };
    return detectBankByMfo(mfo);
  }

  function validateIbanUA(raw) {
    const c = cleanIban(raw);
    if (!c) return { status: 'empty', label: '' };
    if (!c.startsWith('UA')) return { status: 'err', label: 'Має починатися з UA' };
    if (c.length !== 29) return { status: 'err', label: `${c.length}/29 символів` };
    if (!/^UA\d{27}$/.test(c)) return { status: 'err', label: 'Лише цифри після UA' };
    const rearranged = c.slice(4) + c.slice(0, 4);
    let mod = 0;
    for (let i = 0; i < rearranged.length; i++) {
      const ch = rearranged.charCodeAt(i);
      const digits = ch >= 65 && ch <= 90 ? String(ch - 55) : rearranged[i];
      for (let j = 0; j < digits.length; j++) {
        mod = (mod * 10 + Number(digits[j])) % 97;
      }
    }
    return mod === 1
      ? { status: 'ok', label: '✓ IBAN коректний' }
      : { status: 'err', label: 'Помилка контрольного числа' };
  }

  function validateEdrpou(raw) {
    const d = String(raw || '').replace(/\D+/g, '');
    if (!d) return { status: 'empty', label: '' };
    if (d.length === 8) {
      const n = Number(d);
      const low = n >= 30000000 && n < 60000000;
      const wA = low ? [7, 1, 2, 3, 4, 5, 6] : [1, 2, 3, 4, 5, 6, 7];
      const wB = low ? [9, 3, 4, 5, 6, 7, 8] : [3, 4, 5, 6, 7, 8, 9];
      let sum = 0;
      for (let i = 0; i < 7; i++) sum += Number(d[i]) * wA[i];
      let ctrl = sum % 11;
      if (ctrl === 10) {
        sum = 0;
        for (let i = 0; i < 7; i++) sum += Number(d[i]) * wB[i];
        ctrl = sum % 11;
        if (ctrl === 10) ctrl = 0;
      }
      return ctrl === Number(d[7])
        ? { status: 'ok', label: '✓ ЄДРПОУ' }
        : { status: 'warn', label: 'Перевірте ЄДРПОУ' };
    }
    if (d.length === 10) {
      const w = [-1, 5, 7, 9, 4, 6, 10, 5, 7];
      let sum = 0;
      for (let i = 0; i < 9; i++) sum += Number(d[i]) * w[i];
      const ctrl = ((sum % 11) % 10 + 10) % 10;
      return ctrl === Number(d[9])
        ? { status: 'ok', label: '✓ РНОКПП' }
        : { status: 'warn', label: 'Перевірте РНОКПП' };
    }
    return { status: 'err', label: `${d.length} цифр (треба 8 або 10)` };
  }

  function pluralUA(n, one, few, many) {
    const abs = Math.abs(Math.floor(n)) % 100;
    const last = abs % 10;
    if (abs >= 11 && abs <= 19) return many;
    if (last === 1) return one;
    if (last >= 2 && last <= 4) return few;
    return many;
  }

  function tripletToWordsUA(n, female) {
    const onesM = ['', 'один', 'два', 'три', 'чотири', 'п’ять', 'шість', 'сім', 'вісім', 'дев’ять'];
    const onesF = ['', 'одна', 'дві', 'три', 'чотири', 'п’ять', 'шість', 'сім', 'вісім', 'дев’ять'];
    const teens = [
      'десять', 'одинадцять', 'дванадцять', 'тринадцять', 'чотирнадцять',
      'п’ятнадцять', 'шістнадцять', 'сімнадцять', 'вісімнадцять', 'дев’ятнадцять',
    ];
    const tens = ['', '', 'двадцять', 'тридцять', 'сорок', 'п’ятдесят', 'шістдесят', 'сімдесят', 'вісімдесят', 'дев’яносто'];
    const hundreds = ['', 'сто', 'двісті', 'триста', 'чотириста', 'п’ятсот', 'шістсот', 'сімсот', 'вісімсот', 'дев’ятсот'];

    const h = Math.floor(n / 100);
    const t = Math.floor((n % 100) / 10);
    const o = n % 10;
    const parts = [];
    if (h) parts.push(hundreds[h]);
    if (t === 1) {
      parts.push(teens[o]);
    } else {
      if (t >= 2) parts.push(tens[t]);
      if (o) parts.push((female ? onesF : onesM)[o]);
    }
    return parts.join(' ');
  }

  function intToWordsUA(intVal, rootFemale) {
    if (intVal === 0) return 'нуль';
    const scales = [
      { div: 1e9, f: false, forms: ['мільярд', 'мільярди', 'мільярдів'] },
      { div: 1e6, f: false, forms: ['мільйон', 'мільйони', 'мільйонів'] },
      { div: 1e3, f: true, forms: ['тисяча', 'тисячі', 'тисяч'] },
      { div: 1, f: rootFemale, forms: null },
    ];
    let rest = Math.floor(Math.abs(intVal));
    const parts = [];
    for (const s of scales) {
      const grp = Math.floor(rest / s.div);
      if (grp > 0) {
        parts.push(tripletToWordsUA(grp, s.f));
        if (s.forms) parts.push(pluralUA(grp, s.forms[0], s.forms[1], s.forms[2]));
        rest %= s.div;
      }
    }
    return parts.join(' ').trim();
  }

  function amountInWordsUA(amount, currency = 'UAH') {
    const val = Number.isFinite(Number(amount)) ? Number(amount) : 0;
    const neg = val < 0;
    const totalCents = Math.round(Math.abs(val) * 100);
    const whole = Math.floor(totalCents / 100);
    const cents = totalCents % 100;
    const centsStr = String(cents).padStart(2, '0');

    let majorWord = '';
    let minorWord = '';
    let female = true;
    if (currency === 'EUR') {
      female = false;
      majorWord = 'євро';
      minorWord = pluralUA(cents, 'євроцент', 'євроценти', 'євроцентів');
    } else if (currency === 'USD') {
      female = false;
      majorWord = pluralUA(whole, 'долар США', 'долари США', 'доларів США');
      minorWord = pluralUA(cents, 'цент', 'центи', 'центів');
    } else {
      female = true;
      majorWord = pluralUA(whole, 'гривня', 'гривні', 'гривень');
      minorWord = pluralUA(cents, 'копійка', 'копійки', 'копійок');
    }

    const core = `${neg ? 'мінус ' : ''}${intToWordsUA(whole, female)} ${majorWord} ${centsStr} ${minorWord}`;
    return core.charAt(0).toUpperCase() + core.slice(1);
  }

  function computeTotals(items, discountPct, vatRate) {
    const list = Array.isArray(items) ? items : [];
    const rawSub = list.reduce((acc, it) => acc + num(it.qty) * num(it.price), 0);
    const subtotal = round2(rawSub);
    const discP = Math.max(0, Math.min(100, num(discountPct)));
    const discount = round2(subtotal * (discP / 100));
    const afterDisc = round2(subtotal - discount);
    const vatR = Math.max(0, num(vatRate));
    const vat = round2(afterDisc * (vatR / 100));
    const grand = round2(afterDisc + vat);
    const totalWeight = round2(list.reduce((acc, it) => acc + num(it.weight), 0));
    return { subtotal, discountPct: discP, discount, afterDisc, vatRate: vatR, vat, grand, totalWeight };
  }

  function partyLine(p) {
    if (!p) return '—';
    const chunks = [];
    if (p.name) chunks.push(`<strong>${esc(p.name)}</strong>`);
    if (p.edrpou) {
      const codeLbl = String(p.edrpou).replace(/\D/g, '').length === 10 ? 'РНОКПП' : 'ЄДРПОУ';
      chunks.push(`${codeLbl} ${esc(p.edrpou)}`);
    }
    if (p.ipn) chunks.push(`ІПН ${esc(p.ipn)}`);
    if (p.address) chunks.push(esc(p.address));
    if (p.phone) chunks.push(`тел.: ${esc(p.phone)}`);
    if (p.email) chunks.push(esc(p.email));
    if (p.iban) chunks.push(`IBAN: ${esc(formatIban(p.iban))}${p.bank ? `, ${esc(p.bank)}` : ''}`);
    if (p.taxStatus) chunks.push(esc(p.taxStatus));
    return chunks.length ? chunks.join(', ') : '—';
  }

  function renderTopHeader(comp, opts, extraRightHtml) {
    const logo = opts.showLogo ? safeImgSrc(comp.logo) : '';
    const contacts = [];
    if (comp.address) contacts.push(esc(comp.address));
    const row2 = [comp.phone, comp.email, comp.web].filter(Boolean).map(esc).join(' · ');
    if (row2) contacts.push(row2);
    if (comp.edrpou) {
      const lbl = String(comp.edrpou).replace(/\D/g, '').length === 10 ? 'РНОКПП' : 'ЄДРПОУ';
      contacts.push(`${lbl}: ${esc(comp.edrpou)}${comp.ipn ? ` · ІПН: ${esc(comp.ipn)}` : ''}`);
    }
    return `
      <header class="doc-top-bar">
        <div class="doc-brand-block">
          ${logo ? `<img src="${logo}" alt="Логотип" class="doc-logo-img">` : ''}
          <div>
            <div class="doc-company-head">${esc(comp.name || 'Назва вашої компанії')}</div>
            <div class="doc-company-sub">${contacts.join('<br>')}</div>
          </div>
        </div>
        ${extraRightHtml ? `<div class="doc-head-right">${extraRightHtml}</div>` : ''}
      </header>
    `;
  }

  function renderStampSig(comp, opts, includeStamp) {
    const sig = opts.showSig ? safeImgSrc(comp.signature) : '';
    const stamp = includeStamp && opts.showStamp ? safeImgSrc(comp.stamp) : '';
    return `${sig ? `<img src="${sig}" alt="" class="doc-sig-img">` : ''}${stamp ? `<img src="${stamp}" alt="" class="doc-stamp-img">` : ''}`;
  }

  function renderTotalsTable(totals, currency, vatRate) {
    const cm = currencyMeta(currency);
    const hasDisc = totals.discount > 0;
    const vatLabel = vatRate > 0 ? `ПДВ ${vatRate}%:` : 'Без ПДВ';
    return `
      <table class="doc-totals">
        <tr>
          <td class="tlbl">${vatRate > 0 ? 'Разом без ПДВ:' : 'Разом:'}</td>
          <td class="tval">${formatMoney(totals.subtotal)} ${cm.short}</td>
        </tr>
        ${hasDisc ? `
        <tr>
          <td class="tlbl">Знижка (${formatQty(totals.discountPct)}%):</td>
          <td class="tval">−${formatMoney(totals.discount)} ${cm.short}</td>
        </tr>` : ''}
        <tr>
          <td class="tlbl">${vatLabel}</td>
          <td class="tval">${vatRate > 0 ? `${formatMoney(totals.vat)} ${cm.short}` : '—'}</td>
        </tr>
        <tr class="grand">
          <td class="tlbl">${vatRate > 0 ? 'Всього з ПДВ:' : 'Всього до сплати:'}</td>
          <td class="tval">${formatMoney(totals.grand)} ${cm.short}</td>
        </tr>
      </table>
    `;
  }

  function renderItemsTable(items, currency, opts = {}) {
    const hasAnySku = Array.isArray(items) && items.some((it) => String(it?.sku || '').trim().length > 0);
    const showCode = Boolean(opts.showCode || hasAnySku);
    const showWeight = Boolean(opts.showWeight);
    const priceLabel = opts.vatRate > 0 ? 'Ціна без ПДВ' : 'Ціна';
    const sumLabel = opts.vatRate > 0 ? 'Сума без ПДВ' : 'Сума';
    const rows = (items.length ? items : [{ name: '', sku: '', unit: '', qty: '', price: '', weight: '' }]).map((it, i) => {
      const hasContent = Boolean(String(it.name || '').trim() || String(it.sku || '').trim() || String(it.price || '').trim() || num(it.price) > 0);
      const qty = num(it.qty);
      const price = num(it.price);
      const sum = round2(qty * price);
      return `
        <tr>
          <td class="row-num">${i + 1}</td>
          ${showCode ? `<td class="ta-c" style="word-break:break-word;font-size:7.6pt;">${esc(it.sku || '')}</td>` : ''}
          <td class="ta-l">${esc(it.name || '')}</td>
          <td class="ta-c">${hasContent ? esc(it.unit || 'шт.') : ''}</td>
          <td class="ta-r">${hasContent && qty > 0 ? formatQty(qty) : ''}</td>
          ${showWeight ? `<td class="ta-r">${hasContent && num(it.weight) > 0 ? formatQty(it.weight) : ''}</td>` : ''}
          <td class="ta-r">${hasContent && price > 0 ? formatMoney(price) : ''}</td>
          <td class="ta-r">${hasContent && sum > 0 ? formatMoney(sum) : ''}</td>
        </tr>
      `;
    }).join('');
    return `
      <table class="doc-table">
        <thead>
          <tr>
            <th class="row-num">№</th>
            ${showCode ? '<th style="width:94px;">Код / Арт.</th>' : ''}
            <th>Найменування товару (роботи, послуги)</th>
            <th style="width:46px;">Од.</th>
            <th style="width:56px;">К-сть</th>
            ${showWeight ? '<th style="width:66px;">Маса брутто, кг</th>' : ''}
            <th style="width:84px;">${priceLabel}</th>
            <th style="width:92px;">${sumLabel}</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
    `;
  }

  function countFilledItems(items) {
    return (Array.isArray(items) ? items : []).filter(
      (it) => String(it?.name || '').trim() || num(it?.price) > 0,
    ).length;
  }

  function renderWordsBlock(items, totals, doc, opts, verb = 'на суму') {
    if (!opts.showWords) return '';
    const itemCount = typeof items === 'number' ? items : countFilledItems(items);
    const cm = currencyMeta(doc.currency);
    const vatText = totals.vatRate > 0
      ? `У т.ч. ПДВ (${totals.vatRate}%): <strong>${amountInWordsUA(totals.vat, doc.currency)}</strong>`
      : 'Без ПДВ.';
    return `
      <div class="doc-words-box">
        <div>Всього найменувань <strong>${itemCount}</strong>, ${verb} <strong>${formatMoney(totals.grand)} ${cm.short}</strong></div>
        <div><strong>${esc(amountInWordsUA(totals.grand, doc.currency))}</strong></div>
        <div style="font-size:8.2pt;color:#374151;margin-top:2px;">${vatText}</div>
      </div>
    `;
  }

  /* =====================
     11 FORM RENDERERS
     ===================== */

  function renderInvoice(state) {
    const { company: c, client: cl, doc, items, design: o } = state;
    const totals = computeTotals(items, doc.discount, doc.vatRate);
    const payLines = [
      `<strong>Отримувач:</strong> ${esc(c.name || '—')}`,
      `${String(c.edrpou || '').replace(/\D/g, '').length === 10 ? 'РНОКПП' : 'ЄДРПОУ'}: <strong>${esc(c.edrpou || '—')}</strong>${c.ipn ? ` · ІПН: <strong>${esc(c.ipn)}</strong>` : ''}`,
      `Рахунок: <span class="iban-line">${esc(formatIban(c.iban) || 'UA__ ____ ____ ____ ____ ____ ____ _')}</span>`,
      `Банк отримувача: ${esc(c.bank || '—')}${c.mfo ? ` (МФО ${esc(c.mfo)})` : ''}`,
    ];
    return `
      ${renderTopHeader(c, o, doc.dueDate ? `Оплатити до:<br><strong>${formatDateShort(doc.dueDate)}</strong>` : '')}
      <div class="doc-payment-box">${payLines.join('<br>')}</div>
      <div class="doc-title-main">Рахунок на оплату № ${esc(doc.number || '—')} від ${formatDateUA(doc.date)}</div>
      <table class="doc-parties-table">
        <tr><td class="lbl">Постачальник:</td><td class="val">${partyLine(c)}</td></tr>
        <tr><td class="lbl">Покупець:</td><td class="val">${partyLine(cl)}</td></tr>
        ${doc.basis ? `<tr><td class="lbl">Договір / Підстава:</td><td class="val">${esc(doc.basis)}</td></tr>` : ''}
      </table>
      ${renderItemsTable(items, doc.currency, { vatRate: totals.vatRate })}
      ${renderTotalsTable(totals, doc.currency, totals.vatRate)}
      ${renderWordsBlock(items, totals, doc, o)}
      ${doc.notes ? `<div class="doc-notes-box">${nl2br(doc.notes)}</div>` : ''}
      <div class="doc-signs-grid">
        <div class="doc-sign-cell">
          <div class="doc-sign-role">Виписав(ла): ${esc(c.directorTitle || 'Директор')}</div>
          ${renderStampSig(c, o, true)}
          <div class="doc-sign-line"></div>
          <div class="doc-sign-caption"><span>(підпис)</span><span>М.П.</span></div>
          <div class="doc-sign-name">${esc(c.directorName || '')}</div>
        </div>
        <div class="doc-sign-cell">
          ${c.accountantName ? `
            <div class="doc-sign-role">${esc(c.accountantTitle || 'Головний бухгалтер')}</div>
            <div class="doc-sign-line"></div>
            <div class="doc-sign-caption"><span>(підпис)</span></div>
            <div class="doc-sign-name">${esc(c.accountantName)}</div>
          ` : ''}
        </div>
      </div>
    `;
  }

  function renderWaybill(state) {
    const { company: c, client: cl, doc, items, design: o } = state;
    const totals = computeTotals(items, doc.discount, doc.vatRate);
    return `
      ${renderTopHeader(c, o, `Дата складання:<br><strong>${formatDateShort(doc.date)}</strong>`)}
      <div class="doc-title-main">Видаткова накладна № ${esc(doc.number || '—')} від ${formatDateUA(doc.date)}</div>
      <table class="doc-parties-table">
        <tr><td class="lbl">Постачальник:</td><td class="val">${partyLine(c)}</td></tr>
        <tr><td class="lbl">Покупець:</td><td class="val">${partyLine(cl)}</td></tr>
        ${doc.basis ? `<tr><td class="lbl">Підстава:</td><td class="val">${esc(doc.basis)}</td></tr>` : ''}
        ${doc.stockPlace ? `<tr><td class="lbl">Склад / місце:</td><td class="val">${esc(doc.stockPlace)}</td></tr>` : ''}
        ${doc.waybillProxy ? `<tr><td class="lbl">За довіреністю:</td><td class="val">${esc(doc.waybillProxy)}</td></tr>` : ''}
      </table>
      ${renderItemsTable(items, doc.currency, { showCode: true, vatRate: totals.vatRate })}
      ${renderTotalsTable(totals, doc.currency, totals.vatRate)}
      ${renderWordsBlock(items, totals, doc, o, 'на суму')}
      ${doc.notes ? `<div class="doc-notes-box">${nl2br(doc.notes)}</div>` : ''}
      <div class="doc-signs-grid">
        <div class="doc-sign-cell">
          <div class="doc-sign-role">Від постачальника (відпустив)</div>
          ${renderStampSig(c, o, true)}
          <div class="doc-sign-line"></div>
          <div class="doc-sign-caption"><span>(підпис)</span><span>М.П.</span></div>
          <div class="doc-sign-name">${esc(doc.personRelease || c.directorName || '')}</div>
        </div>
        <div class="doc-sign-cell">
          <div class="doc-sign-role">Від покупця (отримав)</div>
          <div class="doc-sign-line"></div>
          <div class="doc-sign-caption"><span>(підпис)</span><span>М.П.</span></div>
          <div class="doc-sign-name">${esc(doc.personReceive || cl.directorName || '')}</div>
        </div>
      </div>
    `;
  }

  function renderTtn(state) {
    const { company: c, client: cl, doc, items, design: o } = state;
    const totals = computeTotals(items, 0, doc.vatRate);
    const cm = currencyMeta(doc.currency);
    const hasAnySku = Array.isArray(items) && items.some((it) => String(it?.sku || '').trim().length > 0);
    const priceHdr = totals.vatRate > 0 ? 'Ціна без ПДВ за од.' : 'Ціна за од.';
    const sumHdr = totals.vatRate > 0 ? 'Сума без ПДВ' : 'Сума';
    const trailerDims = String(doc.ttnTrailerDims || '').split(/[×xх]/i).map((s) => s.trim());
    const tLen = trailerDims[0] || '';
    const tWid = trailerDims[1] || '';
    const tHgt = trailerDims[2] || '';
    const trW = String(doc.ttnTrailerWeight || '').split('/').map((s) => s.trim());
    const cargoDocs = doc.ttnAccompDocs || doc.basis || '';

    const cargoRows = (items.length ? items : [{ name: '', sku: '', unit: '', qty: '', price: '', weight: '', pack: '' }]).map((it, i) => {
      const hasContent = Boolean(String(it.name || '').trim() || String(it.sku || '').trim() || String(it.price || '').trim() || num(it.price) > 0);
      const qty = num(it.qty);
      const price = num(it.price);
      const sum = round2(qty * price);
      const wt = num(it.weight);
      return `
        <tr>
          <td class="row-num">${i + 1}</td>
          ${hasAnySku ? `<td class="ta-c" style="word-break:break-word;">${esc(it.sku || '')}</td>` : ''}
          <td class="ta-l">${esc(it.name || '')}</td>
          <td class="ta-c">${hasContent ? esc(it.unit || 'шт.') : ''}</td>
          <td class="ta-r">${hasContent && qty > 0 ? formatQty(qty) : ''}</td>
          <td class="ta-r">${hasContent && price > 0 ? formatMoney(price) : ''}</td>
          <td class="ta-r">${hasContent && sum > 0 ? formatMoney(sum) : ''}</td>
          <td class="ta-c">${hasContent ? esc(it.pack || '—') : ''}</td>
          <td class="ta-l" style="font-size:6.8pt;">${hasContent ? esc(cargoDocs || '—') : ''}</td>
          <td class="ta-r">${hasContent && wt > 0 ? formatQty(wt) : ''}</td>
        </tr>
      `;
    }).join('');

    const carrierHasCode = doc.ttnCarrierCode && String(doc.ttnCarrier || '').includes(String(doc.ttnCarrierCode).trim());
    const carrierLine = [
      doc.ttnCarrier ? `<strong>${esc(doc.ttnCarrier)}</strong>` : '—',
      doc.ttnCarrierCode && !carrierHasCode ? `${String(doc.ttnCarrierCode).replace(/\D/g, '').length === 10 ? 'РНОКПП' : 'ЄДРПОУ'} ${esc(doc.ttnCarrierCode)}` : '',
    ].filter(Boolean).join(', ');

    return `
      <div class="ttn-form-code">Додаток 7 до Правил перевезень вантажів автомобільним транспортом в Україні<br>Форма № 1-ТН (у редакції наказу Мінрозвитку від 14.11.2024 № 1332)</div>
      <div style="display:flex;justify-content:space-between;align-items:baseline;margin:2px 0 4px;border-bottom:1.5px solid var(--doc-accent);padding-bottom:3px;gap:10px;">
        <div style="font-size:7.6pt;">Місце складання: <strong>${esc(doc.ttnPlaceIssue || '—')}</strong>${doc.ttnDeliveryKind ? ` · ${esc(doc.ttnDeliveryKind)}` : ''}</div>
        <div class="doc-title-main" style="margin:0;font-size:11.8pt;white-space:nowrap;">ТОВАРНО-ТРАНСПОРТНА НАКЛАДНА № ${esc(doc.number || '—')}</div>
        <div style="font-size:7.6pt;white-space:nowrap;">Дата: <strong>${formatDateUA(doc.date)}</strong></div>
      </div>

      <table class="ttn-v-table">
        <thead>
          <tr>
            <th style="width:30%;">Транспортний засіб (марка, модель, тип, реєстр. №)</th>
            <th style="width:8%;">Довжина, м</th>
            <th style="width:8%;">Ширина, м</th>
            <th style="width:8%;">Висота, м</th>
            <th style="width:14%;">Маса порожнього ТЗ, т</th>
            <th style="width:16%;">Загальна вага з вантажем, т</th>
            <th style="width:16%;">Вантажопідйомність, т</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Автомобіль:</strong> ${esc(doc.ttnVehicle || '—')}</td>
            <td class="ta-c"><strong>${esc(doc.ttnLength || '—')}</strong></td>
            <td class="ta-c"><strong>${esc(doc.ttnWidth || '—')}</strong></td>
            <td class="ta-c"><strong>${esc(doc.ttnHeight || '—')}</strong></td>
            <td class="ta-c"><strong>${esc(doc.ttnTareWeight || '—')}</strong></td>
            <td class="ta-c"><strong>${esc(doc.ttnGrossWeight || '—')}</strong></td>
            <td class="ta-c"><strong>${esc(doc.ttnCapacity || '—')}</strong></td>
          </tr>
          <tr>
            <td><strong>Причіп / напівпричіп:</strong> ${esc(doc.ttnTrailer || '—')}</td>
            <td class="ta-c">${esc(tLen || '—')}</td>
            <td class="ta-c">${esc(tWid || '—')}</td>
            <td class="ta-c">${esc(tHgt || '—')}</td>
            <td class="ta-c">${esc(trW[0] || '—')}</td>
            <td class="ta-c">${esc(trW[1] || '—')}</td>
            <td class="ta-c">${esc(trW[2] || '—')}</td>
          </tr>
        </tbody>
      </table>

      <div class="ttn-grid-box">
        <div class="ttn-cell"><strong>Автомобільний перевізник:</strong> ${carrierLine}<br><strong>Водій (ПІБ, № посвідчення):</strong> ${esc(doc.ttnDriver || '—')}</div>
        <div class="ttn-cell"><strong>Замовник:</strong> ${partyLine(cl)}</div>
        <div class="ttn-cell"><strong>Вантажовідправник:</strong> ${partyLine(c)}</div>
        <div class="ttn-cell"><strong>Вантажоодержувач:</strong> ${partyLine(cl)}</div>
        <div class="ttn-cell"><strong>Пункт навантаження:</strong> ${esc(doc.ttnPlaceLoad || c.address || '—')}<br><strong>Спосіб навантаження:</strong> ${esc(doc.ttnLoadingType || '—')}</div>
        <div class="ttn-cell"><strong>Пункт розвантаження:</strong> ${esc(doc.ttnPlaceUnload || cl.address || '—')}<br><strong>Переадресування вантажу:</strong> ______________________________</div>
      </div>

      <div style="font-size:7.6pt;font-weight:700;color:var(--doc-accent);text-align:center;margin:4px 0 2px;letter-spacing:0.04em;">ВІДОМОСТІ ПРО ВАНТАЖ</div>
      <table class="doc-table" style="font-size:7.2pt;margin:2px 0 4px;">
        <thead>
          <tr>
            <th class="row-num">№ з/п</th>
            ${hasAnySku ? '<th style="width:76px;">Код / Арт.</th>' : ''}
            <th>Найменування вантажу</th>
            <th style="width:42px;">Од. вим.</th>
            <th style="width:52px;">К-сть (місць)</th>
            <th style="width:74px;">${priceHdr}</th>
            <th style="width:78px;">${sumHdr}</th>
            <th style="width:66px;">Вид пакування</th>
            <th style="width:120px;">Документи на вантаж</th>
            <th style="width:62px;">Маса брутто, т</th>
          </tr>
        </thead>
        <tbody>${cargoRows}</tbody>
      </table>

      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:14px;font-size:7.5pt;border-top:1px solid #d1d5db;padding-top:4px;">
        <div style="flex:1;">
          <div>Усього найменувань: <strong>${countFilledItems(items)}</strong> &nbsp;·&nbsp; Загальна маса вантажу брутто: <strong>${formatQty(totals.totalWeight)} т</strong>${doc.ttnFreightCost ? ` &nbsp;·&nbsp; Вартість перевезення: <strong>${esc(doc.ttnFreightCost)}</strong>` : ''}</div>
          ${o.showWords ? `<div>Усього відпущено на суму: <strong>${esc(amountInWordsUA(totals.grand, doc.currency))}</strong>${totals.vatRate > 0 ? ` (у т.ч. ПДВ ${totals.vatRate}%: <strong>${formatMoney(totals.vat)} ${cm.short}</strong>)` : ' (без ПДВ)'}</div>` : ''}
        </div>
        <div style="text-align:right;white-space:nowrap;font-weight:700;">
          ${totals.vatRate > 0 ? `Без ПДВ: ${formatMoney(totals.afterDisc)} ${cm.short} · ПДВ ${totals.vatRate}%: ${formatMoney(totals.vat)} ${cm.short}<br>` : ''}
          <span style="color:var(--doc-accent);font-size:8.6pt;">Всього: ${formatMoney(totals.grand)} ${cm.short}</span>
        </div>
      </div>

      <div class="ttn-ops-bar">
        <div class="ttn-ops-cell"><strong>Навантаження:</strong> прибуття _____ год. ___ хв. · вибуття _____ год. ___ хв. · простій _____ хв. · підпис: ____________</div>
        <div class="ttn-ops-cell"><strong>Розвантаження:</strong> прибуття _____ год. ___ хв. · вибуття _____ год. ___ хв. · простій _____ хв. · підпис: ____________</div>
      </div>

      <div class="ttn-std-note">Вантаж розміщено і закріплено відповідно до Правил перевезень вантажів автомобільним транспортом в Україні та чинних стандартів ДСТУ EN. Достовірність відомостей про масу, габарити та найменування вантажу підтверджується підписами сторін.</div>

      <div class="doc-signs-grid cols-3" style="margin-top:12px;">
        <div class="doc-sign-cell">
          <div class="doc-sign-role" style="margin-bottom:18px;">Здав (вантажовідправник)</div>
          ${renderStampSig(c, o, true)}
          <div class="doc-sign-line"></div>
          <div class="doc-sign-caption"><span>(підпис, ПІБ)</span><span>М.П.</span></div>
          <div class="doc-sign-name">${esc(c.directorName || '')}</div>
        </div>
        <div class="doc-sign-cell">
          <div class="doc-sign-role" style="margin-bottom:18px;">Прийняв водій / експедитор</div>
          <div class="doc-sign-line"></div>
          <div class="doc-sign-caption"><span>(підпис, ПІБ)</span></div>
          <div class="doc-sign-name">${esc((doc.ttnDriver || '').split(',')[0] || '')}</div>
        </div>
        <div class="doc-sign-cell">
          <div class="doc-sign-role" style="margin-bottom:18px;">Прийняв (вантажоодержувач)</div>
          <div class="doc-sign-line"></div>
          <div class="doc-sign-caption"><span>(підпис, ПІБ)</span><span>М.П.</span></div>
          <div class="doc-sign-name">${esc(cl.directorName || '')}</div>
        </div>
      </div>
    `;
  }

  function renderAct(state) {
    const { company: c, client: cl, doc, items, design: o } = state;
    const totals = computeTotals(items, doc.discount, doc.vatRate);
    return `
      ${renderTopHeader(c, o, `${esc(doc.actPlace || '')}<br><strong>${formatDateShort(doc.date)}</strong>`)}
      <div class="doc-title-main doc-title-center">Акт здачі-приймання виконаних робіт (наданих послуг) № ${esc(doc.number || '—')}</div>
      <div class="doc-subtitle-sm doc-title-center">від ${formatDateUA(doc.date)}${doc.basis ? ` &nbsp;·&nbsp; до ${esc(doc.basis)}` : ''}</div>

      <p style="font-size:8.8pt;margin:10px 0 8px;line-height:1.48;text-align:justify;">
        Ми, що нижче підписалися, представник Замовника <strong>${esc(cl.name || '—')}</strong>${cl.directorName ? ` в особі ${esc(cl.directorName)}` : ''}, з одного боку, та представник Виконавця <strong>${esc(c.name || '—')}</strong>${c.directorName ? ` в особі ${esc(c.directorName)}` : ''}, з іншого боку, склали цей Акт про те, що Виконавцем виконано такі роботи (надано послуги):
      </p>

      ${renderItemsTable(items, doc.currency, { vatRate: totals.vatRate })}
      ${renderTotalsTable(totals, doc.currency, totals.vatRate)}
      ${renderWordsBlock(items, totals, doc, o, 'на загальну суму')}

      <p style="font-size:8.6pt;margin-top:10px;line-height:1.45;">
        ${nl2br(doc.actSummary || 'Вищенаведені роботи (послуги) виконані повністю та вчасно. Замовник претензій щодо обсягу, якості та строків виконання робіт (надання послуг) не має.')}
      </p>
      ${doc.notes ? `<div class="doc-notes-box">${nl2br(doc.notes)}</div>` : ''}

      <div class="doc-signs-grid" style="margin-top:16px;">
        <div class="doc-sign-cell">
          <div class="doc-sign-role" style="margin-bottom:6px;">Від Виконавця</div>
          <div style="font-size:7.8pt;color:#374151;line-height:1.38;margin-bottom:22px;">${partyLine(c)}</div>
          ${renderStampSig(c, o, true)}
          <div class="doc-sign-line"></div>
          <div class="doc-sign-caption"><span>(підпис)</span><span>М.П.</span></div>
          <div class="doc-sign-name">${esc(c.directorTitle || 'Директор')}: ${esc(c.directorName || '')}</div>
        </div>
        <div class="doc-sign-cell">
          <div class="doc-sign-role" style="margin-bottom:6px;">Від Замовника</div>
          <div style="font-size:7.8pt;color:#374151;line-height:1.38;margin-bottom:22px;">${partyLine(cl)}</div>
          <div class="doc-sign-line"></div>
          <div class="doc-sign-caption"><span>(підпис)</span><span>М.П.</span></div>
          <div class="doc-sign-name">${esc(cl.directorName || '')}</div>
        </div>
      </div>
    `;
  }

  function renderLetter(state) {
    const { company: c, client: cl, doc, design: o } = state;
    const bankLine = c.iban ? `IBAN: ${esc(formatIban(c.iban))}${c.bank ? ` · ${esc(c.bank)}` : ''}` : '';
    return `
      ${renderTopHeader(c, o, `${c.web ? `<strong>${esc(c.web)}</strong><br>` : ''}${esc(c.email || '')}<br>${esc(c.phone || '')}`)}
      ${bankLine ? `<div style="font-size:7.4pt;color:#6b7280;margin-top:-6px;margin-bottom:10px;">${bankLine}</div>` : ''}

      <div class="letter-meta-row">
        <div>
          <div>Вих. № <strong>${esc(doc.letterOutNum || doc.number || '—')}</strong></div>
          <div>від ${formatDateUA(doc.date)}</div>
        </div>
        <div style="text-align:right;max-width:52%;">
          ${doc.letterToWhom ? `<div><strong>${esc(doc.letterToWhom)}</strong></div>` : ''}
          ${cl.name ? `<div>${esc(cl.name)}</div>` : ''}
          ${cl.address ? `<div style="font-size:8.2pt;color:#4b5563;">${esc(cl.address)}</div>` : ''}
        </div>
      </div>

      ${doc.letterSubject ? `<div class="letter-subject">Тема: ${esc(doc.letterSubject)}</div>` : ''}
      ${doc.letterGreeting ? `<p style="font-size:10pt;font-weight:600;margin-bottom:10px;">${esc(doc.letterGreeting)}</p>` : ''}
      <div class="letter-body">${nl2br(doc.letterBody || '')}</div>

      <div style="margin-top:24px;">
        <div style="font-size:9.5pt;margin-bottom:14px;">${esc(doc.letterClosing || 'З повагою,')}</div>
        <div class="doc-signs-grid" style="margin-top:6px;">
          <div class="doc-sign-cell">
            <div class="doc-sign-role">${esc(c.directorTitle || 'Директор')}</div>
            ${renderStampSig(c, o, true)}
            <div class="doc-sign-line"></div>
            <div class="doc-sign-caption"><span>(підпис)</span><span>М.П.</span></div>
            <div class="doc-sign-name">${esc(c.directorName || '')}</div>
          </div>
          <div></div>
        </div>
      </div>
    `;
  }

  function renderProposal(state) {
    const { company: c, client: cl, doc, items, design: o } = state;
    const totals = computeTotals(items, doc.discount, doc.vatRate);
    const logo = o.showLogo ? safeImgSrc(c.logo) : '';
    const benefits = String(doc.kpBenefits || '')
      .split(/\r?\n/)
      .map((s) => s.trim())
      .filter(Boolean);
    return `
      <div class="kp-hero">
        <div class="kp-hero-left">
          ${logo ? `<div class="kp-hero-logo-wrap"><img src="${logo}" alt="Логотип"></div>` : ''}
          <div>
            <div class="kp-hero-title">${esc(doc.kpTitle || 'Комерційна пропозиція')}</div>
            <div class="kp-hero-sub">${esc(c.name || '')}${c.phone ? ` · ${esc(c.phone)}` : ''}${c.email ? ` · ${esc(c.email)}` : ''}</div>
          </div>
        </div>
        <div class="kp-hero-meta">
          <div><strong>№ ${esc(doc.number || '—')}</strong></div>
          <div>${formatDateShort(doc.date)}</div>
          ${doc.dueDate ? `<div>Дійсна до ${formatDateShort(doc.dueDate)}</div>` : ''}
        </div>
      </div>

      ${cl.name ? `<div style="font-size:9pt;margin-bottom:8px;"><strong>Підготовлено для:</strong> ${esc(cl.name)}${cl.directorName ? ` (${esc(cl.directorName)})` : ''}</div>` : ''}
      ${doc.kpIntro ? `<p style="font-size:9.2pt;margin-bottom:10px;line-height:1.5;color:#1f2937;">${nl2br(doc.kpIntro)}</p>` : ''}

      ${renderItemsTable(items, doc.currency, { vatRate: totals.vatRate })}
      ${renderTotalsTable(totals, doc.currency, totals.vatRate)}
      ${renderWordsBlock(items, totals, doc, o, 'на загальну суму')}

      ${benefits.length ? `
        <div class="kp-benefits">
          <h4>Переваги та умови співпраці</h4>
          <ul>${benefits.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>
        </div>
      ` : ''}

      ${doc.notes ? `<div class="doc-notes-box">${nl2br(doc.notes)}</div>` : ''}

      <div class="doc-signs-grid" style="margin-top:20px;">
        <div class="doc-sign-cell">
          <div class="doc-sign-role" style="margin-bottom:6px;">Контакти для замовлення</div>
          <div style="font-size:8.2pt;color:#374151;line-height:1.45;">
            ${esc(c.name || '')}<br>
            ${c.phone ? `Тел.: ${esc(c.phone)}<br>` : ''}
            ${c.email ? `E-mail: ${esc(c.email)}<br>` : ''}
            ${c.web ? `Сайт: ${esc(c.web)}` : ''}
          </div>
        </div>
        <div class="doc-sign-cell">
          <div class="doc-sign-role">${esc(c.directorTitle || 'Директор')}</div>
          ${renderStampSig(c, o, true)}
          <div class="doc-sign-line"></div>
          <div class="doc-sign-caption"><span>(підпис)</span><span>М.П.</span></div>
          <div class="doc-sign-name">${esc(c.directorName || '')}</div>
        </div>
      </div>
    `;
  }

  function renderStockIn(state) {
    const { company: c, client: cl, doc, items, design: o } = state;
    const totals = computeTotals(items, doc.discount, doc.vatRate);
    return `
      ${renderTopHeader(c, o, `Складський облік<br><strong>${formatDateShort(doc.date)}</strong>`)}
      <div class="doc-title-main">Прибуткова накладна № ${esc(doc.number || '—')} від ${formatDateUA(doc.date)}</div>
      <table class="doc-parties-table">
        <tr><td class="lbl">Одержувач (склад):</td><td class="val">${partyLine(c)}${doc.stockPlace ? `<br><strong>Склад:</strong> ${esc(doc.stockPlace)}` : ''}</td></tr>
        <tr><td class="lbl">Постачальник:</td><td class="val">${partyLine(cl)}</td></tr>
        ${doc.basis ? `<tr><td class="lbl">Підстава:</td><td class="val">${esc(doc.basis)}</td></tr>` : ''}
      </table>
      ${renderItemsTable(items, doc.currency, { showCode: true, vatRate: totals.vatRate })}
      ${renderTotalsTable(totals, doc.currency, totals.vatRate)}
      ${renderWordsBlock(items, totals, doc, o, 'оприбутковано на суму')}
      ${doc.notes ? `<div class="doc-notes-box">${nl2br(doc.notes)}</div>` : ''}
      <div class="doc-signs-grid">
        <div class="doc-sign-cell">
          <div class="doc-sign-role">Здав (постачальник)</div>
          <div class="doc-sign-line"></div>
          <div class="doc-sign-caption"><span>(підпис)</span></div>
          <div class="doc-sign-name">${esc(doc.personRelease || cl.directorName || '')}</div>
        </div>
        <div class="doc-sign-cell">
          <div class="doc-sign-role">Прийняв на склад (комірник)</div>
          ${renderStampSig(c, o, true)}
          <div class="doc-sign-line"></div>
          <div class="doc-sign-caption"><span>(підпис)</span><span>М.П.</span></div>
          <div class="doc-sign-name">${esc(doc.personReceive || c.directorName || '')}</div>
        </div>
      </div>
    `;
  }

  function renderInventory(state) {
    const { company: c, doc, items, design: o } = state;
    const cm = currencyMeta(doc.currency);
    let planTotal = 0;
    let factTotal = 0;
    let shortTotal = 0;
    let overTotal = 0;

    const rows = (items.length ? items : []).map((it, i) => {
      const price = num(it.price);
      const qPlan = num(it.qtyPlan ?? it.qty);
      const qFact = num(it.qtyFact ?? it.qty);
      const sPlan = round2(qPlan * price);
      const sFact = round2(qFact * price);
      const diffQ = round2(qFact - qPlan);
      const diffS = round2(sFact - sPlan);
      planTotal += sPlan;
      factTotal += sFact;
      if (diffS < 0) shortTotal += Math.abs(diffS);
      if (diffS > 0) overTotal += diffS;
      const cls = diffQ < 0 ? 'inv-short' : diffQ > 0 ? 'inv-over' : 'inv-zero';
      const prefix = diffQ > 0 ? '+' : '';
      return `
        <tr>
          <td class="row-num">${i + 1}</td>
          <td class="ta-c">${esc(it.sku || '—')}</td>
          <td class="ta-l">${esc(it.name || '—')}</td>
          <td class="ta-c">${esc(it.unit || 'шт.')}</td>
          <td class="ta-r">${formatMoney(price)}</td>
          <td class="ta-r">${formatQty(qPlan)}</td>
          <td class="ta-r">${formatMoney(sPlan)}</td>
          <td class="ta-r">${formatQty(qFact)}</td>
          <td class="ta-r">${formatMoney(sFact)}</td>
          <td class="ta-r ${cls}">${prefix}${formatQty(diffQ)}</td>
          <td class="ta-r ${cls}">${diffS > 0 ? '+' : ''}${formatMoney(diffS)}</td>
        </tr>
      `;
    }).join('');

    const members = String(doc.invMembers || '').split(',').map((s) => s.trim()).filter(Boolean);
    return `
      ${renderTopHeader(c, o, `Складський облік<br><strong>${formatDateShort(doc.date)}</strong>`)}
      <div class="doc-title-main doc-title-center">Інвентаризаційний опис товарно-матеріальних цінностей № ${esc(doc.number || '—')}</div>
      <div class="doc-subtitle-sm doc-title-center">станом на ${formatDateUA(doc.date)}</div>
      <table class="doc-parties-table">
        <tr><td class="lbl">Склад / об’єкт:</td><td class="val">${esc(doc.invWarehouse || doc.stockPlace || 'Основний склад')}</td></tr>
        <tr><td class="lbl">Підстава (наказ):</td><td class="val">${esc(doc.invOrder || doc.basis || '—')}</td></tr>
        <tr><td class="lbl">МВО:</td><td class="val">${esc(doc.invMol || '—')}</td></tr>
      </table>

      <table class="doc-table" style="font-size:7.6pt;">
        <thead>
          <tr>
            <th rowspan="2" class="row-num">№</th>
            <th rowspan="2">Код</th>
            <th rowspan="2">Найменування ТМЦ</th>
            <th rowspan="2">Од.</th>
            <th rowspan="2">Ціна, ${cm.short}</th>
            <th colspan="2">За даними обліку</th>
            <th colspan="2">Фактична наявність</th>
            <th colspan="2">Відхилення (+лишок / −нестача)</th>
          </tr>
          <tr>
            <th>К-сть</th><th>Сума</th>
            <th>К-сть</th><th>Сума</th>
            <th>К-сть</th><th>Сума</th>
          </tr>
        </thead>
        <tbody>${rows || '<tr><td colspan="11" class="ta-c">Немає позицій</td></tr>'}</tbody>
      </table>

      <div class="doc-payment-box" style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;text-align:center;">
        <div><div style="font-size:7.3pt;color:#4b5563;">Облік, ${cm.short}</div><strong>${formatMoney(planTotal)}</strong></div>
        <div><div style="font-size:7.3pt;color:#4b5563;">Факт, ${cm.short}</div><strong>${formatMoney(factTotal)}</strong></div>
        <div><div style="font-size:7.3pt;color:#b91c1c;">Нестача, ${cm.short}</div><strong class="inv-short">${formatMoney(shortTotal)}</strong></div>
        <div><div style="font-size:7.3pt;color:#047857;">Лишок, ${cm.short}</div><strong class="inv-over">${formatMoney(overTotal)}</strong></div>
      </div>

      ${doc.notes ? `<div class="doc-notes-box">${nl2br(doc.notes)}</div>` : ''}

      <div class="doc-signs-grid cols-3" style="margin-top:16px;">
        <div class="doc-sign-cell">
          <div class="doc-sign-role">Голова комісії</div>
          ${renderStampSig(c, o, true)}
          <div class="doc-sign-line"></div>
          <div class="doc-sign-caption"><span>(підпис)</span></div>
          <div class="doc-sign-name">${esc(doc.invChair || c.directorName || '')}</div>
        </div>
        <div class="doc-sign-cell">
          <div class="doc-sign-role">Члени комісії</div>
          <div class="doc-sign-line"></div>
          <div class="doc-sign-caption"><span>(підписи)</span></div>
          <div class="doc-sign-name">${esc(members.join('; ') || '')}</div>
        </div>
        <div class="doc-sign-cell">
          <div class="doc-sign-role">МВО (підтверджую)</div>
          <div class="doc-sign-line"></div>
          <div class="doc-sign-caption"><span>(підпис)</span></div>
          <div class="doc-sign-name">${esc(doc.invMol || '')}</div>
        </div>
      </div>
    `;
  }

  function renderPoa(state) {
    const { company: c, client: cl, doc, items, design: o } = state;
    const rows = (items.length ? items : []).map((it, i) => `
      <tr>
        <td class="row-num">${i + 1}</td>
        <td class="ta-l">${esc(it.name || '—')}</td>
        <td class="ta-c">${esc(it.unit || 'шт.')}</td>
        <td class="ta-r">${formatQty(it.qty)}</td>
        <td class="ta-l">${esc(intToWordsUA(Math.floor(num(it.qty)), false))}</td>
      </tr>
    `).join('');
    return `
      <div class="poa-header-grid">
        <div>
          <strong style="font-size:10pt;color:var(--doc-accent);">${esc(c.name || '—')}</strong><br>
          ${c.edrpou ? `ЄДРПОУ/РНОКПП: <strong>${esc(c.edrpou)}</strong><br>` : ''}
          ${esc(c.address || '')}<br>
          IBAN: <span class="mono" style="font-size:7.6pt;">${esc(formatIban(c.iban))}</span><br>
          ${esc(c.bank || '')}
        </div>
        <div style="text-align:right;">
          <div style="font-size:7.5pt;color:#4b5563;">Типова форма № М-2 (довідково)</div>
          <div style="margin-top:6px;">Дата видачі: <strong>${formatDateShort(doc.date)}</strong></div>
          <div>Дійсна до: <strong>${doc.poaValidUntil ? formatDateShort(doc.poaValidUntil) : '____________'}</strong></div>
        </div>
      </div>

      <div class="doc-title-main doc-title-center">ДОВІРЕНІСТЬ № ${esc(doc.number || '—')}</div>
      <table class="doc-parties-table" style="font-size:9pt;">
        <tr><td class="lbl">Видано:</td><td class="val"><strong>${esc(doc.poaPerson || '—')}</strong></td></tr>
        <tr><td class="lbl">Документ особи:</td><td class="val">${esc(doc.poaPassport || '—')}</td></tr>
        <tr><td class="lbl">На отримання від:</td><td class="val">${partyLine(cl)}</td></tr>
        <tr><td class="lbl">Цінності за док.:</td><td class="val">${esc(doc.poaDocRef || doc.basis || '—')}</td></tr>
      </table>

      <div style="font-weight:700;font-size:8.6pt;margin:10px 0 4px;">Перелік цінностей, які належить отримати:</div>
      <table class="doc-table">
        <thead>
          <tr>
            <th class="row-num">№</th>
            <th>Найменування цінностей</th>
            <th style="width:54px;">Од.</th>
            <th style="width:68px;">К-сть</th>
            <th>Кількість (прописом)</th>
          </tr>
        </thead>
        <tbody>${rows || '<tr><td colspan="5" class="ta-c">—</td></tr>'}</tbody>
      </table>

      <div style="margin-top:16px;font-size:8.8pt;">
        Підпис особи, яка одержала довіреність: ___________________________ / ${esc((doc.poaPerson || '').split(',')[0])} /
      </div>
      ${doc.notes ? `<div class="doc-notes-box">${nl2br(doc.notes)}</div>` : ''}

      <div class="doc-signs-grid" style="margin-top:24px;">
        <div class="doc-sign-cell">
          <div class="doc-sign-role">${esc(c.directorTitle || 'Керівник підприємства')}</div>
          ${renderStampSig(c, o, true)}
          <div class="doc-sign-line"></div>
          <div class="doc-sign-caption"><span>(підпис)</span><span>М.П.</span></div>
          <div class="doc-sign-name">${esc(c.directorName || '')}</div>
        </div>
        <div class="doc-sign-cell">
          <div class="doc-sign-role">${esc(c.accountantTitle || 'Головний бухгалтер')}</div>
          <div class="doc-sign-line"></div>
          <div class="doc-sign-caption"><span>(підпис)</span></div>
          <div class="doc-sign-name">${esc(c.accountantName || '')}</div>
        </div>
      </div>
    `;
  }

  function renderPko(state) {
    const { company: c, client: cl, doc, design: o } = state;
    const amt = round2(num(doc.cashAmount));
    const cm = currencyMeta(doc.currency);
    const vatR = num(doc.vatRate);
    const vatAmt = vatR > 0 ? round2(amt - amt / (1 + vatR / 100)) : 0;
    const words = o.showWords ? amountInWordsUA(amt, doc.currency) : '';
    const person = doc.cashPerson || cl.name || '—';

    return `
      <div class="cash-std-note">Типова форма № КО-1<br>Затверджено Постановою Правління НБУ від 29.12.2017 № 148</div>
      <div class="pko-split">
        <div class="pko-main">
          <div style="border-bottom:1px solid #111827;padding-bottom:4px;margin-bottom:6px;">
            <strong>${esc(c.name || '—')}</strong><br>
            <span style="font-size:7.4pt;color:#374151;">Код за ЄДРПОУ/РНОКПП: <strong>${esc(c.edrpou || '—')}</strong></span>
          </div>
          <div style="font-weight:800;font-size:10pt;text-align:center;color:var(--doc-accent);margin:6px 0;">
            ПРИБУТКОВИЙ КАСОВИЙ ОРДЕР № ${esc(doc.number || '—')}
          </div>
          <div style="text-align:center;font-size:8pt;margin-bottom:6px;">від ${formatDateUA(doc.date)}</div>

          <table class="doc-table" style="font-size:7.2pt;margin:6px 0;">
            <thead>
              <tr>
                <th>Коресп. рах.</th>
                <th>Код аналіт.</th>
                <th>Сума, ${cm.short}</th>
                <th>Код цільового признач.</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td class="ta-c"><strong>${esc(doc.cashCorAcc || '361')}</strong></td>
                <td class="ta-c">${esc(doc.cashAnalytic || '—')}</td>
                <td class="ta-r"><strong>${formatMoney(amt)}</strong></td>
                <td class="ta-c">${esc(doc.cashTargetCode || '—')}</td>
              </tr>
            </tbody>
          </table>

          <div class="cash-line-field"><strong>Прийнято від:</strong> <span class="ul">${esc(person)}</span></div>
          <div class="cash-line-field"><strong>Підстава:</strong> <span class="ul">${esc(doc.cashReason || '—')}</span></div>
          <div class="cash-line-field"><strong>Сума:</strong> <span class="ul">${esc(words || `${formatMoney(amt)} ${cm.short}`)}</span></div>
          <div class="cash-line-field"><strong>У т.ч. ПДВ:</strong> <span class="ul">${vatR > 0 ? `${formatMoney(vatAmt)} ${cm.short} (${vatR}%)` : 'Без ПДВ'}</span></div>
          <div class="cash-line-field"><strong>Додатки:</strong> <span class="ul">${esc(doc.cashAppendix || '—')}</span></div>

          <div class="doc-signs-grid" style="margin-top:18px;gap:14px;">
            <div class="doc-sign-cell">
              <div class="doc-sign-role" style="margin-bottom:18px;font-size:7.6pt;">${esc(c.accountantTitle || 'Головний бухгалтер')}</div>
              <div class="doc-sign-line"></div>
              <div class="doc-sign-name" style="font-size:7.4pt;">${esc(c.accountantName || '')}</div>
            </div>
            <div class="doc-sign-cell">
              <div class="doc-sign-role" style="margin-bottom:18px;font-size:7.6pt;">Одержав касир</div>
              <div class="doc-sign-line"></div>
              <div class="doc-sign-name" style="font-size:7.4pt;">${esc(doc.cashCashier || '')}</div>
            </div>
          </div>
        </div>

        <div class="pko-receipt">
          <div class="pko-cut-label">✂ лінія відрізу</div>
          <div style="text-align:center;font-size:7.2pt;border-bottom:1px solid #111827;padding-bottom:3px;margin-bottom:5px;">
            <strong>${esc(c.name || '—')}</strong><br>
            ЄДРПОУ/РНОКПП: ${esc(c.edrpou || '—')}
          </div>
          <div style="text-align:center;font-weight:800;font-size:9.2pt;color:var(--doc-accent);">КВИТАНЦІЯ</div>
          <div style="text-align:center;font-size:7.6pt;margin-bottom:6px;">до ПКО № <strong>${esc(doc.number || '—')}</strong><br>від ${formatDateUA(doc.date)}</div>

          <div class="cash-line-field"><strong>Прийнято від:</strong><br>${esc(person)}</div>
          <div class="cash-line-field"><strong>Підстава:</strong><br>${esc(doc.cashReason || '—')}</div>
          <div class="cash-kv"><span><strong>Сума:</strong></span><span><strong>${formatMoney(amt)} ${cm.short}</strong></span></div>
          ${words ? `<div class="cash-line-field" style="font-size:7.2pt;"><em>${esc(words)}</em></div>` : ''}
          <div class="cash-line-field"><strong>ПДВ:</strong> ${vatR > 0 ? `${formatMoney(vatAmt)} ${cm.short}` : 'Без ПДВ'}</div>

          <div style="position:relative;margin-top:10px;">
            <span class="cash-mp">М.П.</span>
            ${o.showStamp && safeImgSrc(c.stamp) ? `<img src="${safeImgSrc(c.stamp)}" alt="" class="doc-stamp-img" style="top:-8px;left:-6px;width:82px;max-height:82px;">` : ''}
          </div>
          <div style="margin-top:12px;font-size:7.2pt;">
            <div><strong>${esc(c.accountantTitle || 'Гол. бухгалтер')}:</strong> ____________</div>
            <div style="margin-top:8px;"><strong>Касир:</strong> _____________________</div>
          </div>
        </div>
      </div>
    `;
  }

  function renderVko(state) {
    const { company: c, client: cl, doc, design: o } = state;
    const amt = round2(num(doc.cashAmount));
    const cm = currencyMeta(doc.currency);
    const vatR = num(doc.vatRate);
    const vatAmt = vatR > 0 ? round2(amt - amt / (1 + vatR / 100)) : 0;
    const words = o.showWords ? amountInWordsUA(amt, doc.currency) : '';
    const person = doc.cashPerson || cl.name || '—';

    return `
      <div class="cash-std-note">Типова форма № КО-2<br>Затверджено Постановою Правління НБУ від 29.12.2017 № 148</div>
      <div class="vko-frame">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;border-bottom:1px solid #111827;padding-bottom:6px;margin-bottom:8px;">
          <div>
            <strong style="font-size:10pt;">${esc(c.name || '—')}</strong><br>
            <span style="font-size:7.8pt;color:#374151;">ЄДРПОУ/РНОКПП: <strong>${esc(c.edrpou || '—')}</strong></span>
          </div>
          <div style="text-align:right;font-size:8.2pt;">
            Дата складання<br><strong>${formatDateShort(doc.date)}</strong>
          </div>
        </div>

        <div class="doc-title-main doc-title-center" style="margin:6px 0 8px;">ВИДАТКОВИЙ КАСОВИЙ ОРДЕР № ${esc(doc.number || '—')}</div>

        <table class="doc-table" style="font-size:7.9pt;">
          <thead>
            <tr>
              <th>Номер док.</th>
              <th>Дата складання</th>
              <th>Коресп. рахунок</th>
              <th>Код аналітичного обліку</th>
              <th>Сума, ${cm.short}</th>
              <th>Код цільового признач.</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="ta-c"><strong>${esc(doc.number || '—')}</strong></td>
              <td class="ta-c">${formatDateShort(doc.date)}</td>
              <td class="ta-c"><strong>${esc(doc.cashCorAcc || '631')}</strong></td>
              <td class="ta-c">${esc(doc.cashAnalytic || '—')}</td>
              <td class="ta-r"><strong>${formatMoney(amt)}</strong></td>
              <td class="ta-c">${esc(doc.cashTargetCode || '—')}</td>
            </tr>
          </tbody>
        </table>

        <div class="cash-line-field"><strong>Видати:</strong> <span class="ul">${esc(person)}</span></div>
        <div class="cash-line-field"><strong>Підстава:</strong> <span class="ul">${esc(doc.cashReason || '—')}</span></div>
        <div class="cash-line-field"><strong>Сума:</strong> <span class="ul">${esc(words || `${formatMoney(amt)} ${cm.short}`)}</span></div>
        <div class="cash-line-field"><strong>У т.ч. ПДВ:</strong> <span class="ul">${vatR > 0 ? `${formatMoney(vatAmt)} ${cm.short} (${vatR}%)` : 'Без ПДВ'}</span></div>
        <div class="cash-line-field"><strong>Додаток:</strong> <span class="ul">${esc(doc.cashAppendix || '—')}</span></div>

        <div class="doc-signs-grid" style="margin-top:16px;">
          <div class="doc-sign-cell">
            <div class="doc-sign-role">${esc(c.directorTitle || 'Керівник')}</div>
            ${renderStampSig(c, o, true)}
            <div class="doc-sign-line"></div>
            <div class="doc-sign-caption"><span>(підпис)</span><span>М.П.</span></div>
            <div class="doc-sign-name">${esc(c.directorName || '')}</div>
          </div>
          <div class="doc-sign-cell">
            <div class="doc-sign-role">${esc(c.accountantTitle || 'Головний бухгалтер')}</div>
            <div class="doc-sign-line"></div>
            <div class="doc-sign-caption"><span>(підпис)</span></div>
            <div class="doc-sign-name">${esc(c.accountantName || '')}</div>
          </div>
        </div>

        <div style="margin-top:16px;padding-top:10px;border-top:1px dashed #6b7280;">
          <div class="cash-line-field"><strong>Одержав:</strong> <span class="ul">${esc(words || `${formatMoney(amt)} ${cm.short}`)}</span></div>
          <div class="cash-line-field" style="margin-top:8px;">Дата: «____» ______________ 20__ р. &nbsp;&nbsp;&nbsp; Підпис отримувача: _______________________</div>
          <div class="cash-line-field"><strong>За документом:</strong> <span class="ul">${esc(doc.cashPassport || '—')}</span></div>
          <div class="cash-line-field" style="margin-top:10px;"><strong>Видав касир:</strong> _______________________ / ${esc(doc.cashCashier || '')} /</div>
        </div>
      </div>
    `;
  }

  const RENDERERS = {
    invoice: renderInvoice,
    waybill: renderWaybill,
    ttn: renderTtn,
    act: renderAct,
    letter: renderLetter,
    proposal: renderProposal,
    stock_in: renderStockIn,
    inventory: renderInventory,
    poa: renderPoa,
    pko: renderPko,
    vko: renderVko,
  };

  global.DocTemplates = {
    DOC_LABELS,
    esc,
    num,
    round2,
    formatMoney,
    formatQty,
    formatDateUA,
    formatDateShort,
    formatIban,
    UA_BANKS_MFO,
    extractMfoFromIban,
    detectBankByMfo,
    detectBankFromIban,
    validateIbanUA,
    validateEdrpou,
    amountInWordsUA,
    computeTotals,
    render(docType, state) {
      const fn = RENDERERS[docType] || RENDERERS.invoice;
      const body = fn(state);
      const wm = state.design?.showWatermark ? '<div class="doc-watermark">ЗРАЗОК</div>' : '';
      return wm + body;
    },
  };
})(window);
