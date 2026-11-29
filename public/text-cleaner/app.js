(function () {
  const path = (window.location.pathname || '').toLowerCase();
  const lang = (path === '/ru' || path.startsWith('/ru/')) ? 'ru' : ((path === '/en' || path.startsWith('/en/')) ? 'en' : 'uk');

  const I18N = {
    uk: {
      badge: 'WEB TOOLS • AI TEXT CLEANER',
      title: 'Очищувач тексту після ШІ (невидимі символи та пробіли)',
      subtitle: 'Видаляє приховані Unicode-маркери, нерозривні та вузькі пробіли (U+200B, U+202F, U+00A0, U+FEFF), подвійні пробіли й зайві переноси після ChatGPT, Claude та Gemini — 100% локально у браузері.',
      statInvisible: 'Невидимих символів видалено',
      statUnicodeSpaces: 'Нестандартних пробілів замінено',
      statExtraSpaces: 'Зайвих пробілів і рядків',
      statChars: 'Символів (було → стало)',
      optionsTitle: '⚙️ Параметри очищення',
      sampleBtn: '✨ Приклад тексту з ШІ',
      pasteBtn: '📋 Вставити',
      clearBtn: '✕ Очистити',
      optInvisible: 'Видалити невидимі символи (ZWSP, ZWNJ, ZWJ, BOM, м’які переноси)',
      optUnicodeSpaces: 'Замінити вузькі/нерозривні пробіли (NBSP, NNBSP U+202F) на звичайні',
      optCollapseSpaces: 'Прибрати подвійні та зайві пробіли',
      optTrimLines: 'Обрізати пробіли на початку та в кінці кожного рядка',
      optCollapseLines: 'Стиснути зайві порожні рядки (максимум 1 порожній рядок)',
      optPunctSpaces: 'Прибрати пробіли перед розділовими знаками ( , . ! ? : ; )',
      optNormalizeDashes: 'Замінити довгі тире (— / –) та «ялинки/лапки» на стандартні',
      optStripMarkdown: 'Прибрати Markdown-розмітку (**, ##, `, >)',
      optSingleLine: 'Прибрати переноси рядків (зробити в один рядок)',
      optRemoveAllSpaces: 'Видалити ВСІ пробіли з тексту',
      optRemoveEmojis: 'Видалити емодзі (🤖, 🔥, ✨, 💎 тощо)',
      statusClean: '✅ Текст перевірено: прихованих символів ШІ та зайвих пробілів не виявлено.',
      statusCleaned: '🧹 Очищення виконано: текст оновлено (видалено/замінено символів: {n}).',
      inputLabel: '📥 Вхідний текст (після ChatGPT / Claude / Gemini)',
      tabEdit: 'Редактор',
      tabXray: '🔍 X-Ray (показати приховані)',
      outputLabel: '✨ Очищений текст',
      copyBtn: '📋 Копіювати',
      copiedBtn: '✓ Скопійовано!',
      inputPlaceholder: 'Вставте сюди текст, згенерований штучним інтелектом...',
      outputPlaceholder: 'Тут миттєво з’явиться чистий текст без невидимих символів і зайвих пробілів...',
      xrayEmpty: 'Невидимих або нестандартних символів у тексті не знайдено.',
      highlightTitle: '🖍️ Підкреслені символи у вхідному тексті:',
      humanityTitle: '🧠 Перевірка тексту на людяність (Human vs AI)',
      humanitySub: 'Оцінка за прихованими маркерами, типографікою ШІ, варіативністю речень (burstiness), лексичним різноманіттям та кліше ШІ',
      hmBurst: 'Ритм речень (Burstiness)',
      hmLex: 'Словникове різноманіття',
      hmCliche: 'ШІ-кліше та шаблони',
      hmCompare: 'До → після очищення',
      verdictHuman: '🟢 Схоже на живий текст людини',
      verdictMixed: '🟡 Змішаний стиль (людина + ШІ)',
      verdictAi: '🔴 Висока ймовірність ШІ'
    },
    ru: {
      badge: 'WEB TOOLS • AI TEXT CLEANER',
      title: 'Очиститель текста после ИИ (невидимые символы и пробелы)',
      subtitle: 'Удаляет скрытые Unicode-маркеры, неразрывные и узкие пробелы (U+200B, U+202F, U+00A0, U+FEFF), двойные пробелы и лишние переносы после ChatGPT, Claude и Gemini — 100% локально в браузере.',
      statInvisible: 'Невидимых символов удалено',
      statUnicodeSpaces: 'Нестандартных пробелов заменено',
      statExtraSpaces: 'Лишних пробелов и строк',
      statChars: 'Символов (было → стало)',
      optionsTitle: '⚙️ Параметры очистки',
      sampleBtn: '✨ Пример текста от ИИ',
      pasteBtn: '📋 Вставить',
      clearBtn: '✕ Очистить',
      optInvisible: 'Удалить невидимые символы (ZWSP, ZWNJ, ZWJ, BOM, мягкие переносы)',
      optUnicodeSpaces: 'Заменить узкие/неразрывные пробелы (NBSP, NNBSP U+202F) на обычные',
      optCollapseSpaces: 'Убрать двойные и лишние пробелы',
      optTrimLines: 'Обрезать пробелы в начале и конце каждой строки',
      optCollapseLines: 'Сжать лишние пустые строки (максимум 1 пустая строка)',
      optPunctSpaces: 'Убрать пробелы перед знаками препинания ( , . ! ? : ; )',
      optNormalizeDashes: 'Заменить длинные тире (— / –) и «ёлочки/кавычки» на стандартные',
      optStripMarkdown: 'Убрать Markdown-разметку (**, ##, `, >)',
      optSingleLine: 'Убрать переносы строк (сделать в одну строку)',
      optRemoveAllSpaces: 'Удалить ВСЕ пробелы из текста',
      optRemoveEmojis: 'Удалить эмодзи (🤖, 🔥, ✨, 💎 и т.д.)',
      statusClean: '✅ Текст проверен: скрытых символов ИИ и лишних пробелов не найдено.',
      statusCleaned: '🧹 Очистка выполнена: текст обновлён (удалено/заменено символов: {n}).',
      inputLabel: '📥 Исходный текст (после ChatGPT / Claude / Gemini)',
      tabEdit: 'Редактор',
      tabXray: '🔍 X-Ray (показать скрытые)',
      outputLabel: '✨ Очищенный текст',
      copyBtn: '📋 Копировать',
      copiedBtn: '✓ Скопировано!',
      inputPlaceholder: 'Вставьте сюда текст, сгенерированный искусственным интеллектом...',
      outputPlaceholder: 'Здесь мгновенно появится чистый текст без невидимых символов и лишних пробелов...',
      xrayEmpty: 'Невидимых или нестандартных символов в тексте не найдено.',
      highlightTitle: '🖍️ Подчёркнутые символы во входном тексте:',
      humanityTitle: '🧠 Проверка текста на человечность (Human vs AI)',
      humanitySub: 'Оценка по скрытым маркерам, типографике ИИ, вариативности предложений (burstiness), лексическому разнообразию и клише ИИ',
      hmBurst: 'Ритм предложений (Burstiness)',
      hmLex: 'Лексическое разнообразие',
      hmCliche: 'ИИ-клише и шаблоны',
      hmCompare: 'До → после очистки',
      verdictHuman: '🟢 Похоже на живой текст человека',
      verdictMixed: '🟡 Смешанный стиль (человек + ИИ)',
      verdictAi: '🔴 Высокая вероятность ИИ'
    },
    en: {
      badge: 'WEB TOOLS • AI TEXT CLEANER',
      title: 'AI Text Cleaner (Remove Invisible Characters & Extra Spaces)',
      subtitle: 'Strips hidden Unicode watermarks, zero-width spaces (U+200B, U+FEFF), narrow no-break spaces (U+202F, U+00A0), double spaces, and extra line breaks from ChatGPT, Claude, and Gemini — 100% client-side.',
      statInvisible: 'Invisible chars removed',
      statUnicodeSpaces: 'Exotic spaces normalized',
      statExtraSpaces: 'Extra spaces & lines removed',
      statChars: 'Characters (before → after)',
      optionsTitle: '⚙️ Cleaning Options',
      sampleBtn: '✨ Load AI Sample',
      pasteBtn: '📋 Paste',
      clearBtn: '✕ Clear',
      optInvisible: 'Remove invisible characters (ZWSP, ZWNJ, ZWJ, BOM, soft hyphens)',
      optUnicodeSpaces: 'Normalize non-breaking & narrow spaces (NBSP, NNBSP U+202F) to ASCII',
      optCollapseSpaces: 'Collapse multiple consecutive spaces',
      optTrimLines: 'Trim leading and trailing spaces on every line',
      optCollapseLines: 'Collapse excessive blank lines (max 1 empty line)',
      optPunctSpaces: 'Remove spaces before punctuation ( , . ! ? : ; )',
      optNormalizeDashes: 'Normalize em/en dashes (— / –) & curly quotes to ASCII',
      optStripMarkdown: 'Strip Markdown formatting (**, ##, `, >)',
      optSingleLine: 'Remove line breaks (collapse into single line)',
      optRemoveAllSpaces: 'Remove ALL spaces from text',
      optRemoveEmojis: 'Remove emojis (🤖, 🔥, ✨, 💎, etc.)',
      statusClean: '✅ Checked: no hidden AI characters or extra spaces found.',
      statusCleaned: '🧹 Cleaned: text updated ({n} characters removed/normalized).',
      inputLabel: '📥 Input Text (from ChatGPT / Claude / Gemini)',
      tabEdit: 'Editor',
      tabXray: '🔍 X-Ray (show hidden)',
      outputLabel: '✨ Cleaned Text',
      copyBtn: '📋 Copy',
      copiedBtn: '✓ Copied!',
      inputPlaceholder: 'Paste AI-generated text here...',
      outputPlaceholder: 'Clean text without invisible characters or extra spaces appears here...',
      xrayEmpty: 'No invisible or non-standard characters detected.',
      highlightTitle: '🖍️ Highlighted characters in input text:',
      humanityTitle: '🧠 Human vs AI Writing Check',
      humanitySub: 'Evaluates hidden markers, AI typography, sentence burstiness, lexical diversity, and common AI clichés',
      hmBurst: 'Sentence Burstiness',
      hmLex: 'Lexical Diversity',
      hmCliche: 'AI Clichés Found',
      hmCompare: 'Before → After Clean',
      verdictHuman: '🟢 Likely Human-Written',
      verdictMixed: '🟡 Mixed Style (Human + AI)',
      verdictAi: '🔴 High AI Likelihood'
    }
  };

  const t = I18N[lang] || I18N.uk;

  const setText = (id, val) => {
    const el = document.getElementById(id);
    if (el && val !== undefined) el.textContent = val;
  };

  setText('i18nBadge', t.badge);
  setText('i18nTitle', t.title);
  setText('i18nSubtitle', t.subtitle);
  setText('i18nStatInvisible', t.statInvisible);
  setText('i18nStatUnicodeSpaces', t.statUnicodeSpaces);
  setText('i18nStatExtraSpaces', t.statExtraSpaces);
  setText('i18nStatChars', t.statChars);
  setText('i18nOptionsTitle', t.optionsTitle);
  setText('btnSample', t.sampleBtn);
  setText('btnPaste', t.pasteBtn);
  setText('btnClear', t.clearBtn);
  setText('i18nOptInvisible', t.optInvisible);
  setText('i18nOptUnicodeSpaces', t.optUnicodeSpaces);
  setText('i18nOptCollapseSpaces', t.optCollapseSpaces);
  setText('i18nOptTrimLines', t.optTrimLines);
  setText('i18nOptCollapseLines', t.optCollapseLines);
  setText('i18nOptPunctSpaces', t.optPunctSpaces);
  setText('i18nOptNormalizeDashes', t.optNormalizeDashes);
  setText('i18nOptStripMarkdown', t.optStripMarkdown);
  setText('i18nOptSingleLine', t.optSingleLine);
  setText('i18nOptRemoveAllSpaces', t.optRemoveAllSpaces);
  setText('i18nOptRemoveEmojis', t.optRemoveEmojis);
  setText('i18nInputLabel', t.inputLabel);
  setText('tabInputEdit', t.tabEdit);
  setText('tabInputXray', t.tabXray);
  setText('i18nOutputLabel', t.outputLabel);
  setText('btnCopy', t.copyBtn);
  setText('i18nHighlightTitle', t.highlightTitle);
  setText('i18nHumanityTitle', t.humanityTitle);
  setText('i18nHumanitySub', t.humanitySub);
  setText('i18nHmBurst', t.hmBurst);
  setText('i18nHmLex', t.hmLex);
  setText('i18nHmCliche', t.hmCliche);
  setText('i18nHmCompare', t.hmCompare);

  const inputEl = document.getElementById('inputText');
  const inputOverlayWrapEl = document.getElementById('inputOverlayWrap');
  const inputBackdropEl = document.getElementById('inputBackdrop');
  const outputEl = document.getElementById('outputText');
  const xrayEl = document.getElementById('xrayPreview');
  const detectedTagsEl = document.getElementById('detectedTags');

  if (inputEl) inputEl.placeholder = t.inputPlaceholder;
  if (outputEl) outputEl.placeholder = t.outputPlaceholder;

  const INVISIBLE_MAP = {
    '\u200B': 'ZWSP (U+200B)',
    '\u200C': 'ZWNJ (U+200C)',
    '\u200D': 'ZWJ (U+200D)',
    '\uFEFF': 'BOM (U+FEFF)',
    '\u2060': 'WJ (U+2060)',
    '\u00AD': 'SHY (U+00AD)',
    '\u034F': 'CGJ (U+034F)',
    '\u180E': 'MVS (U+180E)',
    '\u200E': 'LRM (U+200E)',
    '\u200F': 'RLM (U+200F)'
  };

  const EXOTIC_SPACE_MAP = {
    '\u00A0': 'NBSP (U+00A0)',
    '\u202F': 'NNBSP (U+202F)',
    '\u2000': 'EN QUAD (U+2000)',
    '\u2001': 'EM QUAD (U+2001)',
    '\u2002': 'EN SPACE (U+2002)',
    '\u2003': 'EM SPACE (U+2003)',
    '\u2004': '3-PER-EM (U+2004)',
    '\u2005': '4-PER-EM (U+2005)',
    '\u2006': '6-PER-EM (U+2006)',
    '\u2007': 'FIG SPACE (U+2007)',
    '\u2008': 'PUNCT SPACE (U+2008)',
    '\u2009': 'THIN SPACE (U+2009)',
    '\u200A': 'HAIR SPACE (U+200A)',
    '\u205F': 'MMSP (U+205F)',
    '\u3000': 'IDEO SPACE (U+3000)',
    '\u1680': 'OGHAM SPACE (U+1680)'
  };

  const INVISIBLE_REGEX = /[\p{Cf}\u200B-\u200F\u2028-\u202E\u2060-\u206F\uFE00-\uFE0F\uFEFF\u00AD\u034F\u180E\u3164\uFFA0\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F-\u009F\u{E0000}-\u{E007F}]/gu;
  const EXOTIC_SPACE_REGEX = /[\u00A0\u1680\u2000-\u200A\u202F\u205F\u3000]/g;
  const EMOJI_REGEX = /[\p{Extended_Pictographic}\uFE0F]/gu;

  const opts = {
    invisible: document.getElementById('optInvisible'),
    unicodeSpaces: document.getElementById('optUnicodeSpaces'),
    collapseSpaces: document.getElementById('optCollapseSpaces'),
    trimLines: document.getElementById('optTrimLines'),
    collapseLines: document.getElementById('optCollapseLines'),
    punctSpaces: document.getElementById('optPunctSpaces'),
    normalizeDashes: document.getElementById('optNormalizeDashes'),
    stripMarkdown: document.getElementById('optStripMarkdown'),
    singleLine: document.getElementById('optSingleLine'),
    removeAllSpaces: document.getElementById('optRemoveAllSpaces'),
    removeEmojis: document.getElementById('optRemoveEmojis')
  };
  const statusBannerEl = document.getElementById('cleanStatusBanner');

  function escapeHtml(str) {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  const AI_CLICHES = [
    // UK
    'важливо зазначити', 'варто зазначити', 'у сучасному світі', 'в сучасному світі', 'підсумовуючи',
    'на завершення', 'ключову роль', 'відіграє важливу роль', 'не менш важливо', 'різноманітні аспекти',
    'комплексний підхід', 'у світлі цього', 'безсумнівно', 'використовується тільки', 'у разі якщо',
    'дозволяє автоматично', 'забезпечує стабільну',
    // RU
    'важно отметить', 'стоит отметить', 'в современном мире', 'подводя итоги', 'подводя итог',
    'в заключение', 'ключевую роль', 'играет важную роль', 'не менее важно', 'комплексный подход',
    'таким образом', 'несомненно', 'широкий спектр', 'оставлен как', 'используется только',
    'учитываются только', 'в данном случае', 'следует учитывать', 'кроме того',
    // EN
    'delve into', 'it is important to note', "it's important to note", 'in today’s world', "in today's world",
    'in conclusion', 'crucial role', 'pivotal role', 'tapestry', 'landscape', 'unlock the', 'elevate your',
    'comprehensive guide', 'furthermore', 'moreover', 'game-changer', 'in order to', 'additionally'
  ];

  const AI_FORMAL_REGEX = /(?<![\p{L}\p{N}])(використовується|враховуються|забезпечує|дозволяє|оставлен|используется|учитываются|возвращает|включается|является|позволяет|обеспечивает|соответствует|определяется|utilizes|ensures|enables|indicates|determines)(?![\p{L}\p{N}])/giu;

  function buildClicheMask(raw) {
    const mask = new Uint8Array(raw.length);
    const lower = raw.toLowerCase();
    for (const phrase of AI_CLICHES) {
      let idx = lower.indexOf(phrase);
      while (idx !== -1) {
        for (let k = idx; k < idx + phrase.length; k++) mask[k] = 1;
        idx = lower.indexOf(phrase, idx + phrase.length);
      }
    }
    AI_FORMAL_REGEX.lastIndex = 0;
    let m;
    while ((m = AI_FORMAL_REGEX.exec(raw)) !== null) {
      for (let k = m.index; k < m.index + m[0].length; k++) mask[k] = 1;
    }
    return mask;
  }

  function buildHighlightedHtml(raw, inlineOverlay) {
    let html = '';
    const chars = Array.from(raw);
    const clicheMask = buildClicheMask(raw);
    let utf16Pos = 0;
    let inCliche = false;

    const closeCliche = () => {
      if (inCliche) {
        html += '</span>';
        inCliche = false;
      }
    };

    for (let i = 0; i < chars.length; i++) {
      const ch = chars[i];
      const isMarkedCliche = clicheMask[utf16Pos] === 1;
      const isInvisible = INVISIBLE_MAP[ch] || /[\p{Cf}\u2028-\u202E\u2060-\u206F\uFE00-\uFE0F\u3164\uFFA0\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F-\u009F\u{E0000}-\u{E007F}]/u.test(ch);
      const isExoticSpace = Boolean(EXOTIC_SPACE_MAP[ch]);
      const isTypo = /[\u2013\u2014\u2015«»“”„‟‘’‚‛]/.test(ch);
      const isExtraSpace = ch === ' ' && (chars[i + 1] === ' ' || chars[i - 1] === ' ' || /[,.!?:;]/.test(chars[i + 1] || ''));

      if (isInvisible) {
        closeCliche();
        if (inlineOverlay) {
          html += `<span class="backdrop-invisible-mark"></span>`;
        } else {
          const code = 'U+' + ch.codePointAt(0).toString(16).toUpperCase().padStart(4, '0');
          const label = INVISIBLE_MAP[ch] ? INVISIBLE_MAP[ch].split(' ')[0] : code;
          html += `<span class="xray-token" title="${code}">[${label}]</span>`;
        }
      } else if (isExoticSpace) {
        closeCliche();
        if (inlineOverlay) {
          html += `<span class="xray-extra-space">${escapeHtml(ch)}</span>`;
        } else {
          const code = 'U+' + ch.codePointAt(0).toString(16).toUpperCase().padStart(4, '0');
          const label = EXOTIC_SPACE_MAP[ch].split(' ')[0];
          html += `<span class="xray-token xray-space" title="${code}">[${label}]</span>`;
        }
      } else if (isTypo) {
        closeCliche();
        const code = 'U+' + ch.codePointAt(0).toString(16).toUpperCase().padStart(4, '0');
        html += `<span class="xray-typo" title="${code}">${escapeHtml(ch)}</span>`;
      } else if (isExtraSpace) {
        closeCliche();
        html += `<span class="xray-extra-space" title="Зайвий пробіл (U+0020)">${inlineOverlay ? ' ' : '&nbsp;'}</span>`;
      } else {
        if (isMarkedCliche && !inCliche) {
          html += `<span class="xray-cliche" title="ШІ-шаблон / формальна конструкція">`;
          inCliche = true;
        } else if (!isMarkedCliche && inCliche) {
          closeCliche();
        }
        html += escapeHtml(ch);
      }

      utf16Pos += ch.length;
    }

    closeCliche();
    if (inlineOverlay && raw.endsWith('\n')) {
      html += '\n';
    }
    return html;
  }

  function renderXray(raw) {
    if (!raw) {
      if (xrayEl) xrayEl.textContent = t.xrayEmpty;
      if (inputBackdropEl) inputBackdropEl.innerHTML = '';
      return;
    }
    if (xrayEl) xrayEl.innerHTML = buildHighlightedHtml(raw, false);
    if (inputBackdropEl) {
      inputBackdropEl.innerHTML = buildHighlightedHtml(raw, true);
      if (inputEl) {
        inputBackdropEl.scrollTop = inputEl.scrollTop;
        inputBackdropEl.scrollLeft = inputEl.scrollLeft;
      }
    }
  }

  function cleanText() {
    const raw = inputEl ? inputEl.value : '';
    const counts = {};

    for (const ch of raw) {
      if (INVISIBLE_MAP[ch]) {
        counts[INVISIBLE_MAP[ch]] = (counts[INVISIBLE_MAP[ch]] || 0) + 1;
      } else if (EXOTIC_SPACE_MAP[ch]) {
        counts[EXOTIC_SPACE_MAP[ch]] = (counts[EXOTIC_SPACE_MAP[ch]] || 0) + 1;
      } else if (/[\p{Cf}\u2028-\u202E\u2060-\u206F\uFE00-\uFE0F\u3164\uFFA0\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F-\u009F\u{E0000}-\u{E007F}]/u.test(ch)) {
        const code = 'U+' + ch.codePointAt(0).toString(16).toUpperCase().padStart(4, '0');
        counts[code] = (counts[code] || 0) + 1;
      }
    }

    let text = raw.replace(/\r\n/g, '\n').replace(/\r/g, '\n');

    let invisibleRemoved = 0;
    if (opts.invisible && opts.invisible.checked) {
      const m = text.match(INVISIBLE_REGEX);
      invisibleRemoved = m ? m.length : 0;
      text = text.replace(INVISIBLE_REGEX, '');
    }

    let unicodeSpacesReplaced = 0;
    if (opts.unicodeSpaces && opts.unicodeSpaces.checked) {
      const m = text.match(EXOTIC_SPACE_REGEX);
      unicodeSpacesReplaced = m ? m.length : 0;
      text = text.replace(EXOTIC_SPACE_REGEX, ' ');
    }

    if (opts.normalizeDashes && opts.normalizeDashes.checked) {
      const dashMatches = text.match(/[\u2013\u2014\u2015]/g);
      const quoteMatches = text.match(/[«»“”„‟‘’‚‛]/g);
      if (dashMatches) {
        counts['Тире (— / –)'] = (counts['Тире (— / –)'] || 0) + dashMatches.length;
      }
      if (quoteMatches) {
        counts['Лапки/апостроф ШІ'] = (counts['Лапки/апостроф ШІ'] || 0) + quoteMatches.length;
      }
      text = text
        .replace(/[\u2013\u2014\u2015]/g, '-')
        .replace(/[«»“”„‟]/g, '"')
        .replace(/[‘’‚‛]/g, "'");
    }

    if (opts.stripMarkdown && opts.stripMarkdown.checked) {
      const beforeMd = text;
      text = text
        .replace(/^\s{0,3}#{1,6}\s+/gm, '')
        .replace(/^\s*>\s?/gm, '')
        .replace(/\*\*([^*]+)\*\*/g, '$1')
        .replace(/__([^_]+)__/g, '$1')
        .replace(/`([^`]+)`/g, '$1');
      if (text !== beforeMd) {
        counts['Markdown'] = (counts['Markdown'] || 0) + 1;
      }
    }

    let extraRemoved = 0;
    const typoChanged = (counts['Тире (— / –)'] || 0) + (counts['Лапки/апостроф ШІ'] || 0);

    if (opts.collapseSpaces && opts.collapseSpaces.checked) {
      const before = text.length;
      text = text.replace(/[^\S\n]{2,}/g, ' ');
      extraRemoved += Math.max(0, before - text.length);
    }

    if (opts.punctSpaces && opts.punctSpaces.checked) {
      const before = text.length;
      text = text.replace(/[ \t]+([,.!?:;])/g, '$1');
      extraRemoved += Math.max(0, before - text.length);
    }

    if (opts.trimLines && opts.trimLines.checked) {
      const before = text.length;
      text = text.split('\n').map(line => line.trim()).join('\n').trim();
      extraRemoved += Math.max(0, before - text.length);
    }

    if (opts.collapseLines && opts.collapseLines.checked) {
      const before = text.length;
      text = text.replace(/\n{3,}/g, '\n\n');
      extraRemoved += Math.max(0, before - text.length);
    }

    if (opts.removeEmojis && opts.removeEmojis.checked) {
      const before = text.length;
      text = text.replace(EMOJI_REGEX, '').replace(/[^\S\n]{2,}/g, ' ');
      extraRemoved += Math.max(0, before - text.length);
    }

    if (opts.singleLine && opts.singleLine.checked) {
      const before = text.length;
      text = text.replace(/\n+/g, ' ').replace(/ {2,}/g, ' ').trim();
      extraRemoved += Math.max(0, before - text.length);
    }

    if (opts.removeAllSpaces && opts.removeAllSpaces.checked) {
      const before = text.length;
      text = text.replace(/[ \t]+/g, '');
      extraRemoved += Math.max(0, before - text.length);
    }

    if (outputEl) outputEl.value = text;

    setText('statInvisible', String(invisibleRemoved));
    setText('statUnicodeSpaces', String(unicodeSpacesReplaced));
    setText('statExtraSpaces', String(extraRemoved));
    setText('statChars', `${raw.length} → ${text.length}`);

    if (statusBannerEl) {
      if (!raw.trim()) {
        statusBannerEl.style.display = 'none';
      } else {
        const totalChanged = invisibleRemoved + unicodeSpacesReplaced + extraRemoved + typoChanged;
        statusBannerEl.style.display = 'block';
        if (totalChanged > 0 || text !== raw) {
          statusBannerEl.className = 'clean-status-banner has-cleaned';
          statusBannerEl.textContent = t.statusCleaned.replace('{n}', String(totalChanged));
        } else {
          statusBannerEl.className = 'clean-status-banner';
          statusBannerEl.textContent = t.statusClean;
        }
      }
    }

    if (detectedTagsEl) {
      detectedTagsEl.innerHTML = Object.entries(counts)
        .map(([name, cnt]) => `<span class="det-tag">${name}: ${cnt}</span>`)
        .join('');
    }

    renderXray(raw);
    analyzeHumanity(raw, text, invisibleRemoved + unicodeSpacesReplaced, typoChanged);
  }

  function analyzeHumanity(raw, cleaned, hiddenCount, typoCount) {
    const percentEl = document.getElementById('humanityPercent');
    const badgeEl = document.getElementById('humanityBadge');
    const barEl = document.getElementById('humanityBarFill');
    const burstEl = document.getElementById('hmBurstVal');
    const lexEl = document.getElementById('hmLexVal');
    const clicheEl = document.getElementById('hmClicheVal');
    const compareEl = document.getElementById('hmCompareVal');
    const clichesWrap = document.getElementById('humanityCliches');

    if (!raw || !raw.trim()) {
      if (percentEl) percentEl.textContent = '—%';
      if (badgeEl) { badgeEl.textContent = '—'; badgeEl.className = 'humanity-badge'; }
      if (barEl) barEl.style.width = '0%';
      if (burstEl) burstEl.textContent = '—';
      if (lexEl) lexEl.textContent = '—';
      if (clicheEl) clicheEl.textContent = '—';
      if (compareEl) compareEl.textContent = '—';
      if (clichesWrap) clichesWrap.style.display = 'none';
      return;
    }

    const lower = raw.toLowerCase();
    const foundCliches = AI_CLICHES.filter(p => lower.includes(p));
    const formalMatches = raw.match(AI_FORMAL_REGEX) || [];
    const colonCount = (raw.match(/:\s+\S/g) || []).length;
    const parenCount = (raw.match(/\([^)]{4,}\)/g) || []).length;

    const words = (cleaned.match(/[\p{L}\p{N}'’-]+/gu) || []).map(w => w.toLowerCase());
    const uniqueWords = new Set(words);
    const ttr = words.length > 0 ? (uniqueWords.size / words.length) : 1;

    const sentences = cleaned
      .split(/[.!?…\n]+/)
      .map(s => (s.match(/[\p{L}\p{N}'’-]+/gu) || []).length)
      .filter(len => len > 0);

    let burstiness = 0.35;
    if (sentences.length >= 2) {
      const mean = sentences.reduce((a, b) => a + b, 0) / sentences.length;
      const variance = sentences.reduce((a, b) => a + Math.pow(b - mean, 2), 0) / sentences.length;
      const std = Math.sqrt(variance);
      burstiness = mean > 0 ? Math.min(1, std / mean) : 0;
    }

    const hasMdHeaders = /^\s{0,3}#{1,6}\s+/m.test(raw) || /\*\*[^*]+\*\*/.test(raw);
    const emojiCount = (raw.match(/[\p{Extended_Pictographic}]/gu) || []).length;

    // Evaluate original input text AI-likeness from a balanced baseline
    let beforeScore = 76;
    if (sentences.length >= 3 && burstiness < 0.25) beforeScore -= 14;
    else if (sentences.length >= 4 && burstiness > 0.5) beforeScore += 8;

    // Only reward lexical diversity on longer texts (>= 60 words)
    if (words.length >= 25 && ttr < 0.50) beforeScore -= 12;
    else if (words.length >= 60 && ttr > 0.70) beforeScore += 6;

    beforeScore -= Math.min(36, foundCliches.length * 10);
    beforeScore -= Math.min(18, formalMatches.length * 4);
    if (colonCount >= 2) beforeScore -= Math.min(10, colonCount * 4);
    if (parenCount >= 1) beforeScore -= Math.min(8, parenCount * 4);
    if (hasMdHeaders) beforeScore -= 10;
    if (emojiCount >= 4) beforeScore -= Math.min(12, (emojiCount - 3) * 3);
    beforeScore -= Math.min(26, hiddenCount * 5);
    beforeScore -= Math.min(18, typoCount * 7);

    beforeScore = Math.max(5, Math.min(98, Math.round(beforeScore)));

    // After-cleaning score (improves when hidden markers, AI typography, and markdown are stripped)
    let afterScore = beforeScore + Math.min(20, hiddenCount * 4 + typoCount * 5 + (hasMdHeaders ? 6 : 0));
    afterScore = Math.max(5, Math.min(98, Math.round(afterScore)));

    if (percentEl) percentEl.textContent = `${beforeScore}%`;
    if (barEl) barEl.style.width = `${beforeScore}%`;
    if (badgeEl) {
      if (beforeScore >= 72) {
        badgeEl.className = 'humanity-badge is-human';
        badgeEl.textContent = t.verdictHuman;
      } else if (beforeScore >= 42) {
        badgeEl.className = 'humanity-badge is-mixed';
        badgeEl.textContent = t.verdictMixed;
      } else {
        badgeEl.className = 'humanity-badge is-ai';
        badgeEl.textContent = t.verdictAi;
      }
    }

    if (burstEl) burstEl.textContent = `${Math.round(burstiness * 100)}%`;
    if (lexEl) lexEl.textContent = `${Math.round(ttr * 100)}% (${uniqueWords.size}/${words.length})`;
    if (clicheEl) clicheEl.textContent = String(foundCliches.length + (formalMatches.length > 0 ? 1 : 0));
    if (compareEl) compareEl.textContent = `${beforeScore}% → ${afterScore}%`;

    const signalPills = foundCliches.map(c => `<span class="cliche-pill">⚠️ ${escapeHtml(c)}</span>`);
    if (typoCount > 0) signalPills.push(`<span class="cliche-pill">⚠️ Типографіка ШІ (— / “”): ${typoCount}</span>`);
    if (formalMatches.length > 0) signalPills.push(`<span class="cliche-pill">⚠️ Пасивні/формальні конструкції: ${formalMatches.length}</span>`);
    if (colonCount >= 2) signalPills.push(`<span class="cliche-pill">⚠️ Шаблон «Термін: пояснення» (${colonCount})</span>`);

    if (clichesWrap) {
      if (signalPills.length > 0) {
        clichesWrap.innerHTML = signalPills.join('');
        clichesWrap.style.display = 'flex';
      } else {
        clichesWrap.style.display = 'none';
      }
    }
  }

  if (inputEl) {
    inputEl.addEventListener('input', cleanText);
    inputEl.addEventListener('scroll', () => {
      if (inputBackdropEl) {
        inputBackdropEl.scrollTop = inputEl.scrollTop;
        inputBackdropEl.scrollLeft = inputEl.scrollLeft;
      }
    });
  }
  Object.values(opts).forEach(el => {
    if (el) el.addEventListener('change', cleanText);
  });

  const tabEdit = document.getElementById('tabInputEdit');
  const tabXray = document.getElementById('tabInputXray');
  if (tabEdit && tabXray && inputEl && xrayEl) {
    tabEdit.addEventListener('click', () => {
      tabEdit.classList.add('is-active');
      tabXray.classList.remove('is-active');
      if (inputOverlayWrapEl) inputOverlayWrapEl.style.display = 'block';
      else inputEl.style.display = 'block';
      xrayEl.style.display = 'none';
    });
    tabXray.addEventListener('click', () => {
      tabXray.classList.add('is-active');
      tabEdit.classList.remove('is-active');
      if (inputOverlayWrapEl) inputOverlayWrapEl.style.display = 'none';
      else inputEl.style.display = 'none';
      xrayEl.style.display = 'block';
      renderXray(inputEl.value);
    });
  }

  const btnSample = document.getElementById('btnSample');
  if (btnSample && inputEl) {
    btnSample.addEventListener('click', () => {
      inputEl.value =
        `\uFEFFПривіт!\u200B   Ось\u202Fтекст\u00A0після\u200B ШІ   ,\u00A0який\u200C містить\u00AD приховані\u200D символи\u202F.\n\n\n\n` +
        `   — Другий   абзац\u200B  з\u00A0зайвими   пробілами\u202Fта\u200B порожніми   рядками .   `;
      cleanText();
    });
  }

  const btnPaste = document.getElementById('btnPaste');
  if (btnPaste && inputEl) {
    btnPaste.addEventListener('click', async () => {
      try {
        const clip = await navigator.clipboard.readText();
        inputEl.value = clip;
        cleanText();
      } catch (_) {}
    });
  }

  const btnClear = document.getElementById('btnClear');
  if (btnClear && inputEl) {
    btnClear.addEventListener('click', () => {
      inputEl.value = '';
      cleanText();
    });
  }

  const btnCopy = document.getElementById('btnCopy');
  if (btnCopy && outputEl) {
    btnCopy.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(outputEl.value);
        btnCopy.textContent = t.copiedBtn;
        setTimeout(() => { btnCopy.textContent = t.copyBtn; }, 1600);
      } catch (_) {}
    });
  }

  const btnDownload = document.getElementById('btnDownload');
  if (btnDownload && outputEl) {
    btnDownload.addEventListener('click', () => {
      const blob = new Blob([outputEl.value], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'cleaned-text.txt';
      a.click();
      URL.revokeObjectURL(url);
    });
  }

  cleanText();
})();
