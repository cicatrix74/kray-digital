(function () {
  'use strict';

  const REGIONS = [
    '',
    'Вінницька область',
    'Волинська область',
    'Дніпропетровська область',
    'Донецька область',
    'Житомирська область',
    'Закарпатська область',
    'Запорізька область',
    'Івано-Франківська область',
    'м. Київ',
    'Київська область',
    'Кіровоградська область',
    'Луганська область',
    'Львівська область',
    'Миколаївська область',
    'Одеська область',
    'Полтавська область',
    'Рівненська область',
    'Сумська область',
    'Тернопільська область',
    'Харківська область',
    'Херсонська область',
    'Хмельницька область',
    'Черкаська область',
    'Чернівецька область',
    'Чернігівська область',
    'Автономна Республіка Крим',
    'Севастополь',
  ];

  const detectLang = () => {
    const p = (location.pathname || '').toLowerCase();
    if (p === '/ru' || p.startsWith('/ru/')) return 'ru';
    if (p === '/en' || p.startsWith('/en/')) return 'en';
    return 'uk';
  };
  const LANG = detectLang();
  const PREFIX = LANG === 'uk' ? '' : `/${LANG}`;

  const I18N = {
    uk: {
      badge: 'АКАУНТ • ОСОБИСТИЙ КАБІНЕТ',
      loading: 'Завантаження кабінету…',
      authPill: 'Без паролів • 1-клік вхід',
      authTitle: 'Особистий кабінет KRAY DIGITAL',
      authSub: 'Зберігайте обраний регіон карти тривог, чергу відключень світла, історію аудитів сайтів та відстежуйте статус заявок на всіх пристроях.',
      emailLabel: 'Email адреса',
      btnSendCode: 'Отримати код на пошту',
      otpSentTo: 'Код надіслано на',
      otpLabel: '6-значний код із листа',
      btnVerify: 'Підтвердити та увійти',
      changeEmail: '← Інший email',
      resend: 'Повторити',
      or: 'або',
      btnTg: 'Увійти через Telegram',
      tgWait: 'Натисніть Start у боті Telegram — вхід виконається автоматично.',
      openBot: 'Відкрити бота →',
      openApp: 'У додатку',
      tgPcHint: 'На ПК не спрацьовує кнопка START BOT? Відскануйте QR телефоном або надішліть команду боту вручну:',
      copyCmd: 'Копіювати',
      copiedCmd: '✓',
      cancel: 'Скасувати',
      authNote: 'Без паролів у базі: сесія зберігається у захищеній HttpOnly-cookie на 30 днів.',
      ben1T: 'Карта тривог', ben1D: 'Обрана область і нічний OLED-режим на всіх пристроях',
      ben2T: 'Графіки світла', ben2D: 'Збережена черга та адреса відключень',
      ben3T: 'Історія аудитів', ben3D: 'Збережені звіти сайтів 1–100 і порівняння змін',
      ben4T: 'Заявки', ben4D: 'Усі ваші підтверджені звернення в одному місці',
      btnLogout: 'Вийти',
      tabOverview: 'Огляд', tabPrefs: 'Сервіси', tabAudits: 'Аудити', tabLeads: 'Заявки', tabEmbeds: 'Віджети', tabProfile: 'Профіль',
      embedsTitle: 'Встановлені калькулятори (Admin)', btnRefreshEmbeds: 'Оновити',
      embedsSub: 'Сайти, на яких вбудовано калькулятор металопрокату через m.js або iframe. Дані збираються без cookies і персональних даних.',
      embHosts: 'Сайтів', embActive: 'Активні (14 дн.)', embHits: 'Завантажень',
      embedsEmpty: 'Поки немає зафіксованих установок на сторонніх сайтах.',
      embActiveLbl: 'активний', embStaleLbl: 'немає >14 дн.', embFirstLbl: 'перший', embLastLbl: 'останній', embDelConfirm: 'Видалити запис для цього сайту?',
      statAudits: 'Збережених аудитів', statRegion: 'Регіон тривог', statQueue: 'Черга світла', statLeads: 'Заявок',
      qMapT: 'Карта тривог', qMapD: 'Відкрити живу карту',
      qLightT: 'Графік світла', qLightD: 'ДТЕК Дніпро та область',
      qAuditT: 'Аналіз сайту', qAuditD: 'Перевірити сайт 1–100',
      recentAuditsTitle: 'Останні перевірені сайти', seeAll: 'Усі →',
      prefsTitle: 'Синхронізація налаштувань сервісів',
      prefsSub: 'Налаштування зберігаються в базі та автоматично застосовуються на вашому телефоні та комп’ютері.',
      prefsMapH: 'Карта тривог', prefRegionLbl: 'Мій регіон (закріплений)', prefNightLbl: 'Нічний OLED-режим карти за замовчуванням',
      prefsLightH: 'Графіки світла (Дніпро)', prefProviderLbl: 'Провайдер', prefGroupLbl: 'Черга / підчерга', prefStreetLbl: 'Вулиця (необов’язково)', prefBuildingLbl: 'Будинок',
      btnSavePrefs: 'Зберегти налаштування', saved: '✓ Збережено',
      auditsTitle: 'Історія аудитів сайтів', btnNewAudit: '+ Новий аудит',
      auditsSub: 'Коли ви авторизовані, кожна перевірка на сторінці «Аналіз сайту» автоматично зберігається тут.',
      auditsEmpty: 'Ще немає збережених аудитів. Запустіть першу перевірку сайту!',
      openBtn: 'Відкрити',
      leadsTitle: 'Мої заявки', leadsAdminTitle: 'Усі підтверджені заявки (Admin)', btnOrderSite: 'Замовити проєкт →',
      leadsSub: 'Тут показуються підтверджені звернення, надіслані з вашого Email або Telegram.',
      leadsEmpty: 'Поки немає підтверджених заявок за вашим Email / Telegram.',
      profileTitle: 'Профіль і безпека', nameLbl: 'Відображуване ім’я', btnSaveName: 'Зберегти',
      linkedTitle: 'Підключені способи входу', linkEmail: 'Прив’язати', linkTg: 'Прив’язати Telegram',
      sendCodeShort: 'Код',
      dangerTitle: 'Видалення акаунту', dangerSub: 'Видалить профіль, усі активні сесії та збережені аудити без можливості відновлення.',
      btnDeleteAcc: 'Видалити мій кабінет', confirmDelete: 'Точно видалити ваш кабінет і всі збережені дані?',
      notSelected: 'Авто (не вибрано)',
      linkedOk: '✓ Спосіб входу успішно прив’язано',
      errors: {
        invalid_email: 'Введіть коректний email.',
        invalid_email_domain: 'Домен цієї пошти не приймає листи або тимчасовий.',
        cooldown: 'Зачекайте трохи перед повторним надсиланням коду.',
        email_send_failed: 'Не вдалося надіслати лист. Спробуйте увійти через Telegram або пізніше.',
        invalid_code: 'Невірний 6-значний код.',
        expired: 'Термін дії коду минув. Запросіть новий.',
        too_many_attempts: 'Забагато невірних спроб. Запросіть новий код.',
        tg_not_configured: 'Вхід через Telegram тимчасово недоступний.',
        email_already_linked: 'Цей email уже прив’язаний до іншого акаунту.',
        telegram_already_linked: 'Цей Telegram уже прив’язаний до іншого акаунту.',
        generic: 'Сталася помилка. Спробуйте ще раз.',
      },
    },
    ru: {
      badge: 'АККАУНТ • ЛИЧНЫЙ КАБИНЕТ',
      loading: 'Загрузка кабинета…',
      authPill: 'Без паролей • вход в 1 клик',
      authTitle: 'Личный кабинет KRAY DIGITAL',
      authSub: 'Сохраняйте выбранный регион карты тревог, очередь отключений света, историю аудитов сайтов и отслеживайте статус заявок на всех устройствах.',
      emailLabel: 'Email адрес',
      btnSendCode: 'Получить код на почту',
      otpSentTo: 'Код отправлен на',
      otpLabel: '6-значный код из письма',
      btnVerify: 'Подтвердить и войти',
      changeEmail: '← Другой email',
      resend: 'Повторить',
      or: 'или',
      btnTg: 'Войти через Telegram',
      tgWait: 'Нажмите Start в боте Telegram — вход выполнится автоматически.',
      openBot: 'Открыть бота →',
      openApp: 'В приложении',
      tgPcHint: 'На ПК не срабатывает кнопка START BOT? Отсканируйте QR телефоном или отправьте команду боту вручную:',
      copyCmd: 'Копировать',
      copiedCmd: '✓',
      cancel: 'Отмена',
      authNote: 'Без паролей в базе: сессия хранится в защищённой HttpOnly-cookie на 30 дней.',
      ben1T: 'Карта тревог', ben1D: 'Выбранная область и ночной OLED-режим на всех устройствах',
      ben2T: 'Графики света', ben2D: 'Сохранённая очередь и адрес отключений',
      ben3T: 'История аудитов', ben3D: 'Сохранённые отчёты сайтов 1–100 и сравнение динамики',
      ben4T: 'Заявки', ben4D: 'Все ваши подтверждённые обращения в одном месте',
      btnLogout: 'Выйти',
      tabOverview: 'Обзор', tabPrefs: 'Сервисы', tabAudits: 'Аудиты', tabLeads: 'Заявки', tabEmbeds: 'Виджеты', tabProfile: 'Профиль',
      embedsTitle: 'Установленные калькуляторы (Admin)', btnRefreshEmbeds: 'Обновить',
      embedsSub: 'Сайты, на которых встроен калькулятор металлопроката через m.js или iframe. Данные собираются без cookies и персональных данных.',
      embHosts: 'Сайтов', embActive: 'Активные (14 дн.)', embHits: 'Загрузок',
      embedsEmpty: 'Пока нет зафиксированных установок на сторонних сайтах.',
      embActiveLbl: 'активен', embStaleLbl: 'нет >14 дн.', embFirstLbl: 'первый', embLastLbl: 'последний', embDelConfirm: 'Удалить запись для этого сайта?',
      statAudits: 'Сохранённых аудитов', statRegion: 'Регион тревог', statQueue: 'Очередь света', statLeads: 'Заявок',
      qMapT: 'Карта тревог', qMapD: 'Открыть живую карту',
      qLightT: 'График света', qLightD: 'ДТЭК Днепр и область',
      qAuditT: 'Анализ сайта', qAuditD: 'Проверить сайт 1–100',
      recentAuditsTitle: 'Последние проверенные сайты', seeAll: 'Все →',
      prefsTitle: 'Синхронизация настроек сервисов',
      prefsSub: 'Настройки сохраняются в базе и автоматически применяются на телефоне и компьютере.',
      prefsMapH: 'Карта тревог', prefRegionLbl: 'Мой регион (закреплённый)', prefNightLbl: 'Ночной OLED-режим карты по умолчанию',
      prefsLightH: 'Графики света (Днепр)', prefProviderLbl: 'Провайдер', prefGroupLbl: 'Очередь / подочередь', prefStreetLbl: 'Улица (необязательно)', prefBuildingLbl: 'Дом',
      btnSavePrefs: 'Сохранить настройки', saved: '✓ Сохранено',
      auditsTitle: 'История аудитов сайтов', btnNewAudit: '+ Новый аудит',
      auditsSub: 'Когда вы авторизованы, каждая проверка на странице «Анализ сайта» автоматически сохраняется здесь.',
      auditsEmpty: 'Пока нет сохранённых аудитов. Запустите первую проверку сайта!',
      openBtn: 'Открыть',
      leadsTitle: 'Мои заявки', leadsAdminTitle: 'Все подтверждённые заявки (Admin)', btnOrderSite: 'Заказать проект →',
      leadsSub: 'Здесь отображаются подтверждённые обращения с вашего Email или Telegram.',
      leadsEmpty: 'Пока нет подтверждённых заявок с вашим Email / Telegram.',
      profileTitle: 'Профиль и безопасность', nameLbl: 'Отображаемое имя', btnSaveName: 'Сохранить',
      linkedTitle: 'Подключённые способы входа', linkEmail: 'Привязать', linkTg: 'Привязать Telegram',
      sendCodeShort: 'Код',
      dangerTitle: 'Удаление аккаунта', dangerSub: 'Удалит профиль, все активные сессии и сохранённые аудиты без возможности восстановления.',
      btnDeleteAcc: 'Удалить мой кабинет', confirmDelete: 'Точно удалить ваш кабинет и все сохранённые данные?',
      notSelected: 'Авто (не выбрано)',
      linkedOk: '✓ Способ входа успешно привязан',
      errors: {
        invalid_email: 'Введите корректный email.',
        invalid_email_domain: 'Домен почты не принимает письма или является временным.',
        cooldown: 'Подождите немного перед повторной отправкой кода.',
        email_send_failed: 'Не удалось отправить письмо. Попробуйте через Telegram или позже.',
        invalid_code: 'Неверный 6-значный код.',
        expired: 'Срок действия кода истёк. Запросите новый.',
        too_many_attempts: 'Слишком много неверных попыток. Запросите новый код.',
        tg_not_configured: 'Вход через Telegram временно недоступен.',
        email_already_linked: 'Этот email уже привязан к другому аккаунту.',
        telegram_already_linked: 'Этот Telegram уже привязан к другому аккаунту.',
        generic: 'Произошла ошибка. Попробуйте ещё раз.',
      },
    },
    en: {
      badge: 'ACCOUNT • PERSONAL CABINET',
      loading: 'Loading account…',
      authPill: 'Passwordless • 1-click sign-in',
      authTitle: 'KRAY DIGITAL Personal Account',
      authSub: 'Sync your alert map region, power outage queue, saved website audit history, and studio requests across all devices.',
      emailLabel: 'Email address',
      btnSendCode: 'Send sign-in code',
      otpSentTo: 'Code sent to',
      otpLabel: '6-digit code from email',
      btnVerify: 'Verify & sign in',
      changeEmail: '← Different email',
      resend: 'Resend',
      or: 'or',
      btnTg: 'Sign in with Telegram',
      tgWait: 'Tap Start in our Telegram bot — sign-in completes automatically.',
      openBot: 'Open bot →',
      openApp: 'Open app',
      tgPcHint: 'START BOT not working on PC? Scan the QR with your phone or send this command to the bot manually:',
      copyCmd: 'Copy',
      copiedCmd: '✓',
      cancel: 'Cancel',
      authNote: 'Zero passwords stored: session lives in a secure 30-day HttpOnly cookie.',
      ben1T: 'Alert Map', ben1D: 'Pinned region & OLED night mode across devices',
      ben2T: 'Power Outages', ben2D: 'Saved queue & street address',
      ben3T: 'Audit History', ben3D: 'Saved 1–100 site reports & score trends',
      ben4T: 'Requests', ben4D: 'Your verified project inquiries in one place',
      btnLogout: 'Sign out',
      tabOverview: 'Overview', tabPrefs: 'Tools', tabAudits: 'Audits', tabLeads: 'Requests', tabEmbeds: 'Widgets', tabProfile: 'Profile',
      embedsTitle: 'Installed Calculators (Admin)', btnRefreshEmbeds: 'Refresh',
      embedsSub: 'Websites embedding the metal weight calculator via m.js or iframe. Collected without cookies or personal data.',
      embHosts: 'Sites', embActive: 'Active (14d)', embHits: 'Loads',
      embedsEmpty: 'No external calculator installations recorded yet.',
      embActiveLbl: 'active', embStaleLbl: 'idle >14d', embFirstLbl: 'first', embLastLbl: 'last', embDelConfirm: 'Remove this site record?',
      statAudits: 'Saved audits', statRegion: 'Alert region', statQueue: 'Outage queue', statLeads: 'Requests',
      qMapT: 'Alert Map', qMapD: 'Open live map',
      qLightT: 'Outage Schedule', qLightD: 'Dnipro & region',
      qAuditT: 'Website Audit', qAuditD: 'Score any site 1–100',
      recentAuditsTitle: 'Recent site audits', seeAll: 'View all →',
      prefsTitle: 'Synced tool preferences',
      prefsSub: 'Preferences are stored securely and synced across your phone and desktop.',
      prefsMapH: 'Air Raid Alerts Map', prefRegionLbl: 'My pinned region', prefNightLbl: 'Enable OLED night mode by default',
      prefsLightH: 'Power Outages (Dnipro)', prefProviderLbl: 'Provider', prefGroupLbl: 'Queue / sub-queue', prefStreetLbl: 'Street (optional)', prefBuildingLbl: 'Building',
      btnSavePrefs: 'Save preferences', saved: '✓ Saved',
      auditsTitle: 'Saved website audits', btnNewAudit: '+ New audit',
      auditsSub: 'While signed in, every Website Audit scan is saved here automatically.',
      auditsEmpty: 'No saved audits yet. Run your first website scan!',
      openBtn: 'Open',
      leadsTitle: 'My requests', leadsAdminTitle: 'All verified leads (Admin)', btnOrderSite: 'Order a project →',
      leadsSub: 'Shows verified inquiries submitted with your Email or Telegram.',
      leadsEmpty: 'No verified requests found for your Email / Telegram yet.',
      profileTitle: 'Profile & security', nameLbl: 'Display name', btnSaveName: 'Save',
      linkedTitle: 'Connected sign-in methods', linkEmail: 'Link', linkTg: 'Link Telegram',
      sendCodeShort: 'Code',
      dangerTitle: 'Delete account', dangerSub: 'Permanently deletes your profile, active sessions, and saved audits.',
      btnDeleteAcc: 'Delete my account', confirmDelete: 'Permanently delete your account and all saved data?',
      notSelected: 'Auto (unset)',
      linkedOk: '✓ Sign-in method linked',
      errors: {
        invalid_email: 'Please enter a valid email address.',
        invalid_email_domain: 'This email domain is invalid or disposable.',
        cooldown: 'Please wait a moment before requesting another code.',
        email_send_failed: 'Could not send email. Try Telegram or try again later.',
        invalid_code: 'Invalid 6-digit code.',
        expired: 'Code expired. Request a new one.',
        too_many_attempts: 'Too many invalid attempts. Request a new code.',
        tg_not_configured: 'Telegram sign-in is temporarily unavailable.',
        email_already_linked: 'This email is already linked to another account.',
        telegram_already_linked: 'This Telegram is already linked to another account.',
        generic: 'Something went wrong. Please try again.',
      },
    },
  };
  const T = I18N[LANG] || I18N.uk;

  const setText = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
  const esc = (s) => String(s || '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  let currentUser = null;
  let activeChallengeId = '';
  let resendTimer = null;
  let tgPollTimer = null;
  let linkChallengeId = '';
  let cachedAudits = [];
  let cachedLeads = [];

  const applyI18n = () => {
    setText('i18nBadge', T.badge);
    setText('i18nLoading', T.loading);
    setText('i18nAuthPill', T.authPill);
    setText('i18nAuthTitle', T.authTitle);
    setText('i18nAuthSub', T.authSub);
    setText('i18nEmailLabel', T.emailLabel);
    setText('i18nBtnSendCode', T.btnSendCode);
    setText('i18nOtpSentTo', T.otpSentTo);
    setText('i18nOtpLabel', T.otpLabel);
    setText('i18nBtnVerify', T.btnVerify);
    setText('btnChangeEmail', T.changeEmail);
    setText('btnResendCode', T.resend);
    setText('i18nOr', T.or);
    setText('i18nBtnTg', T.btnTg);
    const tgWt = document.getElementById('i18nTgWaitText');
    if (tgWt) tgWt.textContent = T.tgWait;
    setText('tgWaitLink', T.openBot);
    setText('tgWaitAppLink', T.openApp);
    setText('i18nTgPcHint', T.tgPcHint);
    setText('btnCopyTgCmd', T.copyCmd);
    setText('btnCancelTg', T.cancel);
    setText('i18nAuthNote', T.authNote);
    setText('i18nBen1T', T.ben1T); setText('i18nBen1D', T.ben1D);
    setText('i18nBen2T', T.ben2T); setText('i18nBen2D', T.ben2D);
    setText('i18nBen3T', T.ben3T); setText('i18nBen3D', T.ben3D);
    setText('i18nBen4T', T.ben4T); setText('i18nBen4D', T.ben4D);
    setText('i18nBtnLogout', T.btnLogout);
    setText('i18nTabOverview', T.tabOverview);
    setText('i18nTabPrefs', T.tabPrefs);
    setText('i18nTabAudits', T.tabAudits);
    setText('i18nTabLeads', T.tabLeads);
    setText('i18nTabEmbeds', T.tabEmbeds);
    setText('i18nTabProfile', T.tabProfile);
    setText('i18nEmbedsTitle', T.embedsTitle);
    setText('i18nBtnRefreshEmbeds', T.btnRefreshEmbeds);
    setText('i18nEmbedsSub', T.embedsSub);
    setText('i18nEmbHosts', T.embHosts);
    setText('i18nEmbActive', T.embActive);
    setText('i18nEmbHits', T.embHits);
    setText('i18nStatAudits', T.statAudits);
    setText('i18nStatRegion', T.statRegion);
    setText('i18nStatQueue', T.statQueue);
    setText('i18nStatLeads', T.statLeads);
    setText('i18nQMapT', T.qMapT); setText('i18nQMapD', T.qMapD);
    setText('i18nQLightT', T.qLightT); setText('i18nQLightD', T.qLightD);
    setText('i18nQAuditT', T.qAuditT); setText('i18nQAuditD', T.qAuditD);
    setText('i18nRecentAuditsTitle', T.recentAuditsTitle);
    setText('i18nSeeAllAudits', T.seeAll);
    setText('i18nPrefsTitle', T.prefsTitle);
    setText('i18nPrefsSub', T.prefsSub);
    setText('i18nPrefsMapH', T.prefsMapH);
    setText('i18nPrefRegionLbl', T.prefRegionLbl);
    setText('i18nPrefNightLbl', T.prefNightLbl);
    setText('i18nPrefsLightH', T.prefsLightH);
    setText('i18nPrefProviderLbl', T.prefProviderLbl);
    setText('i18nPrefGroupLbl', T.prefGroupLbl);
    setText('i18nPrefStreetLbl', T.prefStreetLbl);
    setText('i18nPrefBuildingLbl', T.prefBuildingLbl);
    setText('i18nBtnSavePrefs', T.btnSavePrefs);
    setText('i18nAuditsTitle', T.auditsTitle);
    setText('i18nBtnNewAudit', T.btnNewAudit);
    setText('i18nAuditsSub', T.auditsSub);
    setText('i18nLeadsTitle', T.leadsTitle);
    setText('i18nBtnOrderSite', T.btnOrderSite);
    setText('i18nLeadsSub', T.leadsSub);
    setText('i18nProfileTitle', T.profileTitle);
    setText('i18nNameLbl', T.nameLbl);
    setText('i18nBtnSaveName', T.btnSaveName);
    setText('i18nLinkedTitle', T.linkedTitle);
    setText('btnLinkEmail', T.linkEmail);
    setText('btnLinkTg', T.linkTg);
    setText('btnSendLinkCode', T.sendCodeShort);
    setText('i18nDangerTitle', T.dangerTitle);
    setText('i18nDangerSub', T.dangerSub);
    setText('i18nBtnDeleteAcc', T.btnDeleteAcc);

    document.querySelectorAll('[data-cab-link]').forEach((el) => {
      const target = el.getAttribute('data-cab-link') || '/';
      el.setAttribute('href', `${PREFIX}${target}`);
    });

    const regSel = document.getElementById('prefRegion');
    if (regSel) {
      regSel.innerHTML = REGIONS.map((r) => `<option value="${esc(r)}">${esc(r || T.notSelected)}</option>`).join('');
    }
  };

  const showError = (elId, code, extra) => {
    const el = document.getElementById(elId);
    if (!el) return;
    if (!code) { el.hidden = true; el.textContent = ''; return; }
    let msg = T.errors[code] || T.errors.generic;
    if (code === 'cooldown' && extra?.waitSec) msg += ` (${extra.waitSec}s)`;
    el.textContent = msg;
    el.hidden = false;
  };

  const applyPrefsToLocalStorage = (prefs) => {
    if (!prefs || typeof prefs !== 'object') return;
    try {
      if (Object.prototype.hasOwnProperty.call(prefs, 'pinnedRegion')) {
        if (prefs.pinnedRegion) localStorage.setItem('kray_karta_pinned_region', prefs.pinnedRegion);
        else localStorage.removeItem('kray_karta_pinned_region');
      }
      if (typeof prefs.nightMap === 'boolean') {
        localStorage.setItem('kray_karta_night_map_v1', prefs.nightMap ? '1' : '0');
      }
      if (prefs.svitloProvider) localStorage.setItem('kray_light_provider', prefs.svitloProvider);
      if (prefs.svitloGroup) localStorage.setItem('kray_light_group', prefs.svitloGroup);
      if (typeof prefs.svitloStreet === 'string') localStorage.setItem('kray_light_street', prefs.svitloStreet);
      if (typeof prefs.svitloBuilding === 'string') localStorage.setItem('kray_light_building', prefs.svitloBuilding);
    } catch {}
  };

  const getInitials = (name, email) => {
    const src = String(name || email || 'KD').trim();
    const parts = src.split(/\s+/).filter(Boolean);
    if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
    return src.slice(0, 2).toUpperCase();
  };

  const formatDate = (iso) => {
    if (!iso) return '';
    try {
      return new Date(iso).toLocaleString(LANG === 'en' ? 'en-GB' : (LANG === 'ru' ? 'ru-RU' : 'uk-UA'), {
        day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit',
      });
    } catch { return String(iso); }
  };

  const scoreCls = (s) => (s >= 80 ? 'is-good' : (s >= 55 ? 'is-mid' : 'is-bad'));

  const renderAuditsList = (containerId, rows, allRows) => {
    const el = document.getElementById(containerId);
    if (!el) return;
    if (!rows.length) {
      el.innerHTML = `<div class="cab-empty">${esc(T.auditsEmpty)}</div>`;
      return;
    }
    el.innerHTML = rows.map((row) => {
      const prevSame = allRows.find((r) => r.id !== row.id && r.url === row.url && r.createdAt < row.createdAt);
      const delta = prevSame ? (row.score - prevSame.score) : 0;
      const deltaHtml = prevSame && delta !== 0
        ? `<span class="${delta > 0 ? 'cab-delta-pos' : 'cab-delta-neg'}">${delta > 0 ? `+${delta}` : delta}</span>`
        : '';
      const sum = row.summary || {};
      const chips = [sum.cms, sum.hosting, sum.ttfbMs ? `${sum.ttfbMs} ms` : ''].filter(Boolean).map((x) => `<span>· ${esc(x)}</span>`).join(' ');
      const auditLink = `${PREFIX}/site-audit/?url=${encodeURIComponent(row.url)}`;
      return `
        <div class="cab-audit-row">
          <div class="cab-audit-main">
            <div class="cab-score-pill ${scoreCls(row.score)}">${row.score}</div>
            <div>
              <div class="cab-audit-url">${esc(row.url)}</div>
              <div class="cab-audit-meta"><span>${esc(formatDate(row.createdAt))}</span> ${deltaHtml} ${chips}</div>
            </div>
          </div>
          <div class="cab-audit-actions">
            <a class="cab-btn cab-btn-ghost cab-btn-sm" href="${auditLink}">${esc(T.openBtn)}</a>
            <button type="button" class="cab-icon-del" data-del-audit="${row.id}" title="Delete" aria-label="Delete">✕</button>
          </div>
        </div>
      `;
    }).join('');
    el.querySelectorAll('[data-del-audit]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const id = btn.getAttribute('data-del-audit');
        await fetch(`/api/cabinet/audits/${id}`, { method: 'DELETE' });
        await loadCabinetData();
      });
    });
  };

  const renderLeads = (leads, isAdmin) => {
    const titleEl = document.getElementById('i18nLeadsTitle');
    if (titleEl) titleEl.textContent = isAdmin ? T.leadsAdminTitle : T.leadsTitle;
    const el = document.getElementById('leadsList');
    if (!el) return;
    if (!leads.length) {
      el.innerHTML = `<div class="cab-empty">${esc(T.leadsEmpty)}</div>`;
      return;
    }
    el.innerHTML = leads.map((l) => `
      <div class="cab-lead-row">
        <div class="cab-lead-top">
          <strong>${esc(l.name || '—')}</strong>
          <span class="cab-lead-meta">${esc(formatDate(l.created_at))}</span>
        </div>
        <div class="cab-lead-svc">${esc(l.service || '—')}</div>
        <div class="cab-lead-meta">${esc(l.contact_type || '')}: ${esc(l.contact || '')} ${l.attachment_name ? `· 📎 ${esc(l.attachment_name)}` : ''}</div>
      </div>
    `).join('');
  };

  const renderEmbeds = (data) => {
    const installs = Array.isArray(data?.installs) ? data.installs : [];
    const sum = data?.summary || {};
    setText('embTotalHosts', String(sum.totalHosts || 0));
    setText('embActive14d', String(sum.active14d || 0));
    setText('embTotalHits', String(sum.totalHits || 0));
    const el = document.getElementById('embedsList');
    if (!el) return;
    if (!installs.length) {
      el.innerHTML = `<div class="cab-empty">${esc(T.embedsEmpty)}</div>`;
      return;
    }
    const cutoff = Date.now() - 14 * 24 * 3600 * 1000;
    el.innerHTML = installs.map((r) => {
      const isAct = Date.parse(r.last_seen) >= cutoff;
      const safeHost = String(r.host || '').replace(/[^a-z0-9.-]/gi, '');
      const safePath = String(r.page_path || '/').startsWith('/') ? r.page_path : `/${r.page_path}`;
      const href = `https://${safeHost}${safePath}`;
      const accentHex = /^[0-9a-f]{6}$/i.test(String(r.accent || '')) ? `#${r.accent}` : '#22d3ee';
      return `
        <div class="cab-embed-row">
          <div class="cab-embed-main">
            <a class="cab-embed-link" href="${esc(href)}" target="_blank" rel="noopener noreferrer">${esc(safeHost + safePath)}</a>
            <div class="cab-embed-badges">
              <span class="cab-embed-pill ${isAct ? 'is-active' : 'is-stale'}">● ${esc(isAct ? T.embActiveLbl : T.embStaleLbl)}</span>
              <span class="cab-embed-pill">${esc(r.embed_mode || 'iframe')}</span>
              <span class="cab-embed-pill">${esc(String(r.lang || 'uk').toUpperCase())} • ${esc(r.theme || 'dark')}</span>
              <span class="cab-embed-pill"><span class="cab-embed-swatch" style="background:${accentHex}"></span>${esc(accentHex)}</span>
              <span class="cab-embed-pill">${esc(String(r.hits || 0))} ${esc(T.embHits.toLowerCase())}</span>
            </div>
            <div class="cab-lead-meta">${esc(T.embFirstLbl)}: ${esc(formatDate(r.first_seen))} · ${esc(T.embLastLbl)}: ${esc(formatDate(r.last_seen))}</div>
          </div>
          <button type="button" class="cab-embed-del" data-del-embed="${Number(r.id)}" aria-label="Delete" title="Delete">×</button>
        </div>
      `;
    }).join('');
    el.querySelectorAll('[data-del-embed]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        if (!window.confirm(T.embDelConfirm)) return;
        const id = btn.getAttribute('data-del-embed');
        const r = await fetch(`/api/cabinet/embeds/${id}`, { method: 'DELETE' });
        if (r.ok) loadEmbeds();
      });
    });
  };

  const loadEmbeds = async () => {
    if (!currentUser || currentUser.role !== 'admin') return;
    try {
      const resp = await fetch('/api/cabinet/embeds');
      if (resp.ok) renderEmbeds(await resp.json());
    } catch {}
  };

  const renderUser = () => {
    if (!currentUser) return;
    const u = currentUser;
    document.getElementById('userAvatar').textContent = getInitials(u.displayName, u.email || u.telegramUsername);
    document.getElementById('userDisplayName').textContent = u.displayName || u.email || u.telegramUsername || 'User';
    document.getElementById('userRoleBadge').hidden = u.role !== 'admin';
    const embedsTab = document.getElementById('cabTabEmbeds');
    if (embedsTab) embedsTab.hidden = u.role !== 'admin';

    const badges = [];
    if (u.email) badges.push(`<span class="cab-id-badge">✉️ ${esc(u.email)}</span>`);
    if (u.telegramUsername) badges.push(`<span class="cab-id-badge">✈️ ${esc(u.telegramUsername)}</span>`);
    else if (u.telegramId) badges.push(`<span class="cab-id-badge">✈️ TG #${esc(u.telegramId.slice(-4))}</span>`);
    document.getElementById('userBadges').innerHTML = badges.join('');

    const prefs = u.prefs || {};
    document.getElementById('statRegionVal').textContent = prefs.pinnedRegion
      ? prefs.pinnedRegion.replace(' область', '')
      : T.notSelected;
    document.getElementById('statQueueVal').textContent = prefs.svitloGroup || T.notSelected;

    document.getElementById('prefRegion').value = prefs.pinnedRegion || '';
    document.getElementById('prefNightMap').checked = Boolean(prefs.nightMap);
    document.getElementById('prefProvider').value = prefs.svitloProvider || 'dtek_dnipro';
    const prefGroupEl = document.getElementById('prefGroup');
    if (prefGroupEl) {
      prefGroupEl.querySelectorAll('option[data-legacy="1"]').forEach((o) => o.remove());
      const savedGroup = String(prefs.svitloGroup || '').trim();
      if (savedGroup && !Array.from(prefGroupEl.options).some((o) => o.value === savedGroup)) {
        const legacyOpt = document.createElement('option');
        legacyOpt.value = savedGroup;
        legacyOpt.dataset.legacy = '1';
        const oldLbl = LANG === 'en' ? 'old' : (LANG === 'ru' ? 'старая' : 'стара');
        legacyOpt.textContent = `${savedGroup} (${oldLbl})`;
        prefGroupEl.appendChild(legacyOpt);
      }
      prefGroupEl.value = savedGroup;
    }
    document.getElementById('prefStreet').value = prefs.svitloStreet || '';
    document.getElementById('prefBuilding').value = prefs.svitloBuilding || '';

    document.getElementById('profileNameInput').value = u.displayName || '';
    document.getElementById('linkedEmailVal').textContent = u.email || '—';
    document.getElementById('linkedTgVal').textContent = u.telegramUsername || (u.telegramId ? `ID ${u.telegramId}` : '—');
    document.getElementById('btnLinkEmail').hidden = Boolean(u.email);
    document.getElementById('btnLinkTg').hidden = Boolean(u.telegramId);
  };

  const loadCabinetData = async () => {
    try {
      const [audResp, leadResp] = await Promise.all([
        fetch('/api/cabinet/audits'),
        fetch('/api/cabinet/leads'),
      ]);
      if (audResp.ok) {
        const aj = await audResp.json();
        cachedAudits = Array.isArray(aj.audits) ? aj.audits : [];
      }
      if (leadResp.ok) {
        const lj = await leadResp.json();
        cachedLeads = Array.isArray(lj.leads) ? lj.leads : [];
        renderLeads(cachedLeads, Boolean(lj.isAdmin));
      }
    } catch {}
    setText('statAuditsCount', String(cachedAudits.length));
    setText('statLeadsCount', String(cachedLeads.length));
    renderAuditsList('overviewAuditsList', cachedAudits.slice(0, 3), cachedAudits);
    renderAuditsList('auditsList', cachedAudits, cachedAudits);
    if (currentUser && currentUser.role === 'admin') await loadEmbeds();
  };

  const getSafeNextUrl = () => {
    try {
      const n = new URLSearchParams(location.search).get('next') || '';
      if (n && n.startsWith('/') && !n.startsWith('//') && !n.includes('\\')) return n;
    } catch {}
    return '';
  };
  const PENDING_NEXT_URL = getSafeNextUrl();

  const showDashboard = async (user) => {
    currentUser = user;
    try { sessionStorage.removeItem('kray_auth_me_cache_v1'); } catch {}
    applyPrefsToLocalStorage(user.prefs);
    if (PENDING_NEXT_URL) {
      location.href = PENDING_NEXT_URL;
      return;
    }
    document.getElementById('cabLoading').hidden = true;
    document.getElementById('authView').hidden = true;
    document.getElementById('dashboardView').hidden = false;
    renderUser();
    await loadCabinetData();
  };

  const showAuth = () => {
    currentUser = null;
    try { sessionStorage.removeItem('kray_auth_me_cache_v1'); } catch {}
    document.getElementById('cabLoading').hidden = true;
    document.getElementById('dashboardView').hidden = true;
    document.getElementById('authView').hidden = false;
  };

  const startResendCountdown = (sec) => {
    clearInterval(resendTimer);
    let left = sec;
    const btn = document.getElementById('btnResendCode');
    btn.disabled = true;
    btn.textContent = `${T.resend} (${left}s)`;
    resendTimer = setInterval(() => {
      left -= 1;
      if (left <= 0) {
        clearInterval(resendTimer);
        btn.disabled = false;
        btn.textContent = T.resend;
      } else {
        btn.textContent = `${T.resend} (${left}s)`;
      }
    }, 1000);
  };

  const stopTgPolling = () => {
    clearInterval(tgPollTimer);
    tgPollTimer = null;
    document.getElementById('tgWaitBox').hidden = true;
  };

  const startTelegramLogin = async (isLinking = false) => {
    showError(isLinking ? 'profileError' : 'authError', '');
    try {
      const resp = await fetch('/api/auth/telegram/start', { method: 'POST' });
      const data = await resp.json();
      if (!resp.ok || !data.success || !data.botUrl) {
        showError(isLinking ? 'profileError' : 'authError', data.error || 'tg_not_configured');
        return;
      }
      const waitBox = document.getElementById('tgWaitBox');
      const waitLink = document.getElementById('tgWaitLink');
      const waitAppLink = document.getElementById('tgWaitAppLink');
      const startCmdEl = document.getElementById('tgStartCmd');
      const qrWrap = document.getElementById('tgQrWrap');
      const qrCanvas = document.getElementById('tgWaitQr');
      const copyCmdBtn = document.getElementById('btnCopyTgCmd');
      if (!isLinking) {
        waitLink.href = data.botUrl;
        const m = String(data.botUrl).match(/^https:\/\/t\.me\/([^?]+)\?start=(.+)$/);
        if (waitAppLink) {
          waitAppLink.href = m ? `tg://resolve?domain=${encodeURIComponent(m[1])}&start=${encodeURIComponent(m[2])}` : data.botUrl;
        }
        const cmdText = `/start login_${data.challengeId}`;
        if (startCmdEl) startCmdEl.textContent = cmdText;
        if (copyCmdBtn) {
          copyCmdBtn.onclick = async () => {
            try {
              await navigator.clipboard.writeText(cmdText);
              copyCmdBtn.textContent = T.copiedCmd;
              setTimeout(() => { copyCmdBtn.textContent = T.copyCmd; }, 1400);
            } catch {}
          };
        }
        if (qrWrap && qrCanvas && window.QRCode && typeof window.QRCode.toCanvas === 'function') {
          qrWrap.hidden = false;
          window.QRCode.toCanvas(qrCanvas, data.botUrl, { width: 120, margin: 1, errorCorrectionLevel: 'M' }, () => {});
        } else if (qrWrap) {
          qrWrap.hidden = true;
        }
        waitBox.hidden = false;
      }
      window.open(data.botUrl, '_blank', 'noopener,noreferrer');

      clearInterval(tgPollTimer);
      tgPollTimer = setInterval(async () => {
        try {
          const sr = await fetch(`/api/auth/telegram/status?id=${encodeURIComponent(data.challengeId)}`);
          const sj = await sr.json();
          if (sj.expired) {
            stopTgPolling();
            showError(isLinking ? 'profileError' : 'authError', 'expired');
            return;
          }
          if (sj.error) {
            stopTgPolling();
            showError(isLinking ? 'profileError' : 'authError', sj.error);
            return;
          }
          if (sj.verified && sj.user) {
            stopTgPolling();
            if (isLinking) {
              const lm = document.getElementById('linkMsg');
              lm.textContent = T.linkedOk;
              lm.hidden = false;
            }
            await showDashboard(sj.user);
          }
        } catch {}
      }, 2200);
    } catch {
      showError(isLinking ? 'profileError' : 'authError', 'generic');
    }
  };

  const switchTab = (tabName) => {
    document.querySelectorAll('.cab-tab').forEach((b) => {
      const active = b.getAttribute('data-tab') === tabName;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-selected', String(active));
    });
    document.querySelectorAll('.cab-panel').forEach((p) => {
      p.hidden = p.getAttribute('data-panel') !== tabName;
    });
  };

  const bindEvents = () => {
    // Email Step 1
    const emailStartForm = document.getElementById('emailStartForm');
    const emailVerifyForm = document.getElementById('emailVerifyForm');
    const sendEmailCode = async () => {
      showError('authError', '');
      const email = document.getElementById('emailInput').value.trim().toLowerCase();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
        showError('authError', 'invalid_email');
        return;
      }
      const btn = document.getElementById('btnEmailStart');
      btn.disabled = true;
      try {
        const resp = await fetch('/api/auth/email/start', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email }),
        });
        const data = await resp.json();
        if (!resp.ok || !data.success) {
          showError('authError', data.error || 'generic', data);
          return;
        }
        activeChallengeId = data.challengeId;
        document.getElementById('otpEmailTarget').textContent = email;
        emailStartForm.hidden = true;
        emailVerifyForm.hidden = false;
        document.getElementById('otpInput').value = '';
        document.getElementById('otpInput').focus();
        startResendCountdown(data.cooldownSec || 45);
      } catch {
        showError('authError', 'generic');
      } finally {
        btn.disabled = false;
      }
    };

    emailStartForm.addEventListener('submit', (e) => { e.preventDefault(); sendEmailCode(); });
    document.getElementById('btnResendCode').addEventListener('click', sendEmailCode);
    document.getElementById('btnChangeEmail').addEventListener('click', () => {
      clearInterval(resendTimer);
      emailVerifyForm.hidden = true;
      emailStartForm.hidden = false;
      showError('authError', '');
    });

    // Email Step 2
    emailVerifyForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      showError('authError', '');
      const code = document.getElementById('otpInput').value.replace(/\D+/g, '').trim();
      if (code.length !== 6) {
        showError('authError', 'invalid_code');
        return;
      }
      const btn = document.getElementById('btnEmailVerify');
      btn.disabled = true;
      try {
        const resp = await fetch('/api/auth/email/verify', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ challengeId: activeChallengeId, code }),
        });
        const data = await resp.json();
        if (!resp.ok || !data.success) {
          showError('authError', data.error || 'generic');
          return;
        }
        clearInterval(resendTimer);
        await showDashboard(data.user);
      } catch {
        showError('authError', 'generic');
      } finally {
        btn.disabled = false;
      }
    });

    // Telegram login
    document.getElementById('btnTgLogin').addEventListener('click', () => startTelegramLogin(false));
    document.getElementById('btnCancelTg').addEventListener('click', stopTgPolling);
    document.getElementById('btnLinkTg').addEventListener('click', () => startTelegramLogin(true));

    // Link email inside profile
    document.getElementById('btnLinkEmail').addEventListener('click', () => {
      document.getElementById('linkEmailForm').hidden = false;
    });
    document.getElementById('linkEmailForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      showError('profileError', '');
      const email = document.getElementById('linkEmailInput').value.trim().toLowerCase();
      const resp = await fetch('/api/auth/email/start', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const data = await resp.json();
      if (!resp.ok || !data.success) {
        showError('profileError', data.error || 'generic', data);
        return;
      }
      linkChallengeId = data.challengeId;
      document.getElementById('linkOtpInput').hidden = false;
      document.getElementById('btnConfirmLinkCode').hidden = false;
      document.getElementById('linkOtpInput').focus();
    });
    document.getElementById('btnConfirmLinkCode').addEventListener('click', async () => {
      showError('profileError', '');
      const code = document.getElementById('linkOtpInput').value.replace(/\D+/g, '').trim();
      const resp = await fetch('/api/auth/email/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ challengeId: linkChallengeId, code }),
      });
      const data = await resp.json();
      if (!resp.ok || !data.success) {
        showError('profileError', data.error || 'generic');
        return;
      }
      document.getElementById('linkEmailForm').hidden = true;
      const lm = document.getElementById('linkMsg');
      lm.textContent = T.linkedOk;
      lm.hidden = false;
      await showDashboard(data.user);
    });

    // Tabs
    document.querySelectorAll('.cab-tab').forEach((b) => {
      b.addEventListener('click', () => switchTab(b.getAttribute('data-tab')));
    });
    document.querySelectorAll('[data-goto-tab]').forEach((b) => {
      b.addEventListener('click', () => switchTab(b.getAttribute('data-goto-tab')));
    });
    document.getElementById('btnRefreshEmbeds')?.addEventListener('click', () => loadEmbeds());

    // Prefs save
    document.getElementById('prefsForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const btn = document.getElementById('btnSavePrefs');
      btn.disabled = true;
      const prefs = {
        pinnedRegion: document.getElementById('prefRegion').value,
        nightMap: document.getElementById('prefNightMap').checked,
        svitloProvider: document.getElementById('prefProvider').value,
        svitloGroup: document.getElementById('prefGroup').value,
        svitloStreet: document.getElementById('prefStreet').value.trim(),
        svitloBuilding: document.getElementById('prefBuilding').value.trim(),
      };
      try {
        const resp = await fetch('/api/cabinet/prefs', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ prefs }),
        });
        const data = await resp.json();
        if (resp.ok && data.success) {
          currentUser.prefs = data.prefs;
          applyPrefsToLocalStorage(data.prefs);
          renderUser();
          const msg = document.getElementById('prefsSaveMsg');
          msg.textContent = T.saved;
          msg.hidden = false;
          setTimeout(() => { msg.hidden = true; }, 3000);
        }
      } finally {
        btn.disabled = false;
      }
    });

    // Profile name save
    document.getElementById('profileForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const displayName = document.getElementById('profileNameInput').value.trim();
      if (!displayName) return;
      const resp = await fetch('/api/cabinet/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ displayName }),
      });
      const data = await resp.json();
      if (resp.ok && data.success) {
        currentUser = data.user;
        renderUser();
        const msg = document.getElementById('profileSaveMsg');
        msg.textContent = T.saved;
        msg.hidden = false;
        setTimeout(() => { msg.hidden = true; }, 3000);
      }
    });

    // Logout
    document.getElementById('btnLogout').addEventListener('click', async () => {
      await fetch('/api/auth/logout', { method: 'POST' });
      showAuth();
    });

    // Delete account
    document.getElementById('btnDeleteAccount').addEventListener('click', async () => {
      if (!confirm(T.confirmDelete)) return;
      const resp = await fetch('/api/cabinet/account', { method: 'DELETE' });
      if (resp.ok) showAuth();
    });
  };

  const boot = async () => {
    applyI18n();
    bindEvents();

    // Auto-login silently inside Telegram Mini App if initData is present
    try {
      const tg = window.Telegram && window.Telegram.WebApp;
      const resp = await fetch('/api/auth/me');
      const data = await resp.json();
      if (data && data.authenticated && data.user) {
        await showDashboard(data.user);
        return;
      }
      if (tg && tg.initData) {
        const waResp = await fetch('/api/auth/telegram/webapp', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ initData: tg.initData }),
        });
        const waData = await waResp.json();
        if (waResp.ok && waData.success && waData.user) {
          await showDashboard(waData.user);
          return;
        }
      }
    } catch {}
    showAuth();
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
