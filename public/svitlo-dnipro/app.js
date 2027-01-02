// Cache keys
const CACHE_KEY_PROVIDER = 'kray_light_provider';
const CACHE_KEY_GROUP = 'kray_light_group';
const CACHE_KEY_CITY = 'kray_light_city';
const CACHE_KEY_STREET = 'kray_light_street';
const CACHE_KEY_BUILDING = 'kray_light_building';

// State with cache restoration
let currentProvider = localStorage.getItem(CACHE_KEY_PROVIDER) || 'dtek_dnipro';
let currentGroup = localStorage.getItem(CACHE_KEY_GROUP) || '';
let currentCity = localStorage.getItem(CACHE_KEY_CITY) || 'all';
let savedStreet = localStorage.getItem(CACHE_KEY_STREET) || '';
let savedBuilding = localStorage.getItem(CACHE_KEY_BUILDING) || '';
if (savedStreet && savedStreet.toLowerCase().includes('мандрик') && currentGroup === '6.1') {
  currentGroup = '5.1';
  localStorage.setItem(CACHE_KEY_GROUP, '5.1');
}

let currentDayView = 'today';
let scheduleData = null;
let systemStatus = null;
let currentAddressOutage = null;
try {
  const savedOutage = localStorage.getItem('kray_address_outage');
  if (savedOutage) currentAddressOutage = JSON.parse(savedOutage);
} catch (e) {}

function isEmergencyModeActive() {
  const isGlobalEmergency = Boolean(systemStatus && systemStatus.mode === 'emergency');
  const isAddressEmergency = Boolean(currentAddressOutage && currentAddressOutage.hasOutage);
  return isGlobalEmergency || isAddressEmergency;
}
window.isEmergencyModeActive = isEmergencyModeActive;

function parseKyivDateTimeParts(val) {
  if (!val) return null;
  const s = String(val).trim();
  const dmy = s.match(/^(\d{1,2}):(\d{2})\s+(\d{2})\.(\d{2})\.(\d{4})$/);
  if (dmy) {
    return {
      hour: parseInt(dmy[1], 10),
      minute: parseInt(dmy[2], 10),
      dateKey: `${dmy[5]}-${dmy[4]}-${dmy[3]}`
    };
  }
  const d = new Date(s);
  if (Number.isNaN(d.getTime())) return null;
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Kiev',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false
  }).formatToParts(d);
  const get = (t) => (parts.find(p => p.type === t) || {}).value || '00';
  return {
    hour: parseInt(get('hour'), 10) % 24,
    minute: parseInt(get('minute'), 10),
    dateKey: `${get('year')}-${get('month')}-${get('day')}`
  };
}

function getTodayEmergencyHoursSet() {
  const nowParts = parseKyivDateTimeParts(new Date().toISOString());
  const todayKey = nowParts ? nowParts.dateKey : '';
  const nowHour = nowParts ? nowParts.hour : 0;
  const set = new Set();

  try {
    const raw = localStorage.getItem('kray_emerg_hours_v1');
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.date === todayKey && Array.isArray(parsed.hours)) {
        parsed.hours.forEach((h) => {
          const n = Number(h);
          if (n >= 0 && n < 24) set.add(n);
        });
      }
    }
  } catch {}

  if (systemStatus && Array.isArray(systemStatus.emergencyHistoryHours)) {
    systemStatus.emergencyHistoryHours.forEach((h) => {
      const n = Number(h);
      if (n >= 0 && n < 24) set.add(n);
    });
  }

  const isEmergency = isEmergencyModeActive();
  if (isEmergency) {
    const isAddressEmergency = Boolean(currentAddressOutage && currentAddressOutage.hasOutage);
    const startRaw = isAddressEmergency && currentAddressOutage.startTime
      ? currentAddressOutage.startTime
      : ((systemStatus && (systemStatus.emergencyStartedAt || (systemStatus.emergencyDetails && systemStatus.emergencyDetails.startTime))) || null);
    let startHour = nowHour;
    if (startRaw) {
      const sp = parseKyivDateTimeParts(startRaw);
      if (sp) {
        if (sp.dateKey < todayKey) startHour = 0;
        else if (sp.dateKey === todayKey) startHour = Math.min(nowHour, Math.max(0, sp.hour));
      }
    }
    for (let h = startHour; h <= nowHour; h++) set.add(h);
    try {
      localStorage.setItem('kray_emerg_hours_v1', JSON.stringify({ date: todayKey, hours: Array.from(set).sort((a, b) => a - b) }));
    } catch {}
  } else if (set.size > 0) {
    try {
      localStorage.setItem('kray_emerg_hours_v1', JSON.stringify({ date: todayKey, hours: Array.from(set).sort((a, b) => a - b) }));
    } catch {}
  }

  return { set, nowHour, todayKey, isEmergency };
}

function getTodayEmergencyHourWindow() {
  const { set, nowHour, todayKey, isEmergency } = getTodayEmergencyHoursSet();
  if (!isEmergency) return null;
  const isAddressEmergency = Boolean(currentAddressOutage && currentAddressOutage.hasOutage);
  const startRaw = isAddressEmergency && currentAddressOutage.startTime
    ? currentAddressOutage.startTime
    : ((systemStatus && (systemStatus.emergencyStartedAt || (systemStatus.emergencyDetails && systemStatus.emergencyDetails.startTime))) || null);
  let startHour = nowHour;
  if (startRaw) {
    const sp = parseKyivDateTimeParts(startRaw);
    if (sp) {
      if (sp.dateKey < todayKey) startHour = 0;
      else if (sp.dateKey > todayKey) return null;
      else startHour = sp.hour;
    }
  }
  return { startHour, endHour: 24, histSet: set };
}

function isHourEmergencyForView(hourIdx, dayView) {
  const { set, nowHour, isEmergency } = getTodayEmergencyHoursSet();
  if (dayView === 'tomorrow') {
    return isEmergency;
  }
  if (dayView !== 'today') return false;
  if (isEmergency) {
    const win = getTodayEmergencyHourWindow();
    return set.has(hourIdx) || Boolean(win && hourIdx >= win.startHour && hourIdx < win.endHour);
  }
  // When stabilization is restored, preserve past emergency hours (< nowHour) and paint stabilization from nowHour onward
  return hourIdx < nowHour && set.has(hourIdx);
}
window.currentAddressOutage = currentAddressOutage;
window.currentProvider = currentProvider;
window.currentGroup = currentGroup;

let providersList = [];
let allSubgroups = [
  '1.1', '2.1', '3.1', '4.1', '5.1', '6.1',
  '7.1', '8.1', '9.1', '10.1', '11.1', '12.1',
  '13.1', '14.1', '15.1', '16.1', '17.1', '18.1'
];
let countdownInterval = null;

// DOM Elements
const providerSelect = document.getElementById('providerSelect');
const subgroupGrid = document.getElementById('subgroupGrid');
const tabToday = document.getElementById('tabToday');
const tabTomorrow = document.getElementById('tabTomorrow');
const todayDateStr = document.getElementById('todayDateStr');
const tomorrowDateStr = document.getElementById('tomorrowDateStr');
const timelineGrid = document.getElementById('timelineGrid');
const timeMarker = document.getElementById('timeMarker');
const btnManualRefresh = document.getElementById('btnManualRefresh');
const btnToggleEmergency = document.getElementById('btnToggleEmergency');
const emergencyBanner = document.getElementById('emergencyBanner');
const emergencyBannerClose = document.getElementById('emergencyBannerClose');
let isEmergencyBannerDismissed = false;
function setEmergencyBannerVisible(visible) {
  if (!emergencyBanner) return;
  emergencyBanner.style.display = visible ? 'block' : 'none';
  document.body.classList.toggle('emergency-banner-visible', Boolean(visible));
}
if (emergencyBannerClose && emergencyBanner) {
  emergencyBannerClose.addEventListener('click', () => {
    isEmergencyBannerDismissed = true;
    setEmergencyBannerVisible(false);
  });
}
const gridStatusChip = document.getElementById('gridStatusChip');
const gridStatusText = document.getElementById('gridStatusText');
const storageIndicator = document.getElementById('storageIndicator');
const liveDtekStatusText = document.getElementById('liveDtekStatusText');
const activeSourceLabel = document.getElementById('activeSourceLabel');

// Status card DOM
const statusSectionEl = document.getElementById('liveStatusSection') || document.querySelector('.live-status-section');
const scheduleSectionEl = document.querySelector('.schedule-section');
const matrixSectionEl = document.querySelector('.matrix-section');

function updateGroupSelectionVisibility() {
  const hasSelection = Boolean(currentGroup || savedStreet);
  if (statusSectionEl) statusSectionEl.style.display = hasSelection ? 'block' : 'none';
  if (scheduleSectionEl) scheduleSectionEl.style.display = hasSelection ? 'block' : 'none';
  if (matrixSectionEl) matrixSectionEl.style.display = hasSelection ? 'block' : 'none';
  if (hasSelection && typeof updateTimelineNeedle === 'function') {
    requestAnimationFrame(updateTimelineNeedle);
  }
}
updateGroupSelectionVisibility();

const statusCard = document.getElementById('statusCard');
const statusIcon = document.getElementById('statusIcon');
const statusTitle = document.getElementById('statusTitle');
const activeProviderLabel = document.getElementById('activeProviderLabel');
const activeGroupLabel = document.getElementById('activeGroupLabel');
const countdownBlock = document.getElementById('countdownBlock');
const countdownLabel = document.getElementById('countdownLabel');
const countdownTimer = document.getElementById('countdownTimer');
const countdownSub = document.getElementById('countdownSub');

// Stats DOM
const statHoursOn = document.getElementById('statHoursOn');
const statHoursMaybe = document.getElementById('statHoursMaybe');
const statHoursOff = document.getElementById('statHoursOff');
const matrixTableBody = document.getElementById('matrixTableBody');

// Search DOM
const citySelect = document.getElementById('citySelect');
const addressSearch = document.getElementById('addressSearch');
const buildingInput = document.getElementById('buildingInput');
const btnFindAddress = document.getElementById('btnFindAddress');
const clearSearch = document.getElementById('clearSearch');
const searchResults = document.getElementById('searchResults');
const activeAddressChip = document.getElementById('activeAddressChip');
const chipAddressText = document.getElementById('chipAddressText');
const chipGroupBadge = document.getElementById('chipGroupBadge');
const btnRemoveSavedAddress = document.getElementById('btnRemoveSavedAddress');

// Restore saved city
if (citySelect && currentCity) {
  citySelect.value = currentCity;
}

// Flash cache saved badge
function notifyCacheSaved() {
  if (!storageIndicator) return;
  storageIndicator.style.background = 'rgba(16, 185, 129, 0.25)';
  storageIndicator.style.borderColor = 'var(--color-on)';
  storageIndicator.querySelector('span:last-child').textContent = 'Вибір збережено!';
  setTimeout(() => {
    storageIndicator.style.background = 'rgba(6, 182, 212, 0.1)';
    storageIndicator.style.borderColor = 'rgba(6, 182, 212, 0.3)';
    storageIndicator.querySelector('span:last-child').textContent = 'Кеш увімкнено';
  }, 1500);
}

function updateActiveAddressChip() {
  if (activeAddressChip) activeAddressChip.style.display = 'none';
  if (savedStreet) {
    if (addressSearch && !addressSearch.value) addressSearch.value = savedStreet;
    if (savedBuilding && buildingInput && !buildingInput.value) buildingInput.value = savedBuilding;
    if (clearSearch) clearSearch.style.display = 'block';
  }
}

function formatDateUA(d) {
  if (window.i18n) return window.i18n.formatDate(d);
  const months = ['січ', 'лют', 'бер', 'квіт', 'трав', 'черв', 'лип', 'серп', 'вер', 'жовт', 'лист', 'груд'];
  return `${d.getDate()} ${months[d.getMonth()]}`;
}

// Load Dnipropetrovsk Oblast Providers
async function loadProviders() {
  try {
    const res = await fetch('/api/providers');
    const data = await res.json();
    providersList = Array.isArray(data) ? data : (data.providers || []);

    const syncStatusText = data.liveSyncStatus || (systemStatus && systemStatus.liveStatus) || 'Активно (ДТЕК Дніпро)';
    if (liveDtekStatusText) {
      liveDtekStatusText.textContent = `ДТЕК Дніпро: ${syncStatusText}`;
    }

    if (providersList.length > 0) {
      providerSelect.innerHTML = '';
      providersList.forEach(p => {
        const opt = document.createElement('option');
        opt.value = p.id;
        if (window.i18n) {
          if (p.id === 'dtek_dnipro') opt.textContent = window.i18n.t('providerDtek') + ' (Дніпро, Кривий Ріг)';
          else if (p.id === 'yasno_dnipro') opt.textContent = window.i18n.t('providerYasno');
          else if (p.id === 'cek_dnipro') opt.textContent = window.i18n.t('providerCek');
          else opt.textContent = p.name;
        } else {
          opt.textContent = p.name;
        }
        if (p.id === currentProvider) opt.selected = true;
        providerSelect.appendChild(opt);
      });
    }

    renderSubgroupButtons();
  } catch (err) {
    console.error('Failed to load providers:', err);
  }
}

// Render 18 Subgroup Buttons (1.1 - 18.1)
function renderSubgroupButtons() {
  subgroupGrid.innerHTML = '';
  const lang = (window.i18n && window.i18n.current) || 'ua';
  const subPrefix = window.i18n ? window.i18n.t('subgroupPrefix') : 'Підгрупа';
  const isCitySpecific = Boolean(citySelect && citySelect.value && citySelect.value !== 'all');
  const lockedTitle = lang === 'en'
    ? 'For a selected city, subgroup is determined by address search'
    : (lang === 'ru' ? 'Для выбранного города очередь определяется по адресу' : 'Для обраного міста черга визначається за адресою');
  allSubgroups.forEach(g => {
    const btn = document.createElement('button');
    btn.className = `subgroup-btn ${g === currentGroup ? 'active' : ''}${isCitySpecific ? ' is-locked' : ''}`;
    btn.dataset.group = g;
    btn.textContent = g;
    btn.disabled = isCitySpecific;
    btn.title = isCitySpecific ? lockedTitle : `${subPrefix} ${g}`;

    btn.addEventListener('click', () => {
      if (isCitySpecific) return;
      document.querySelectorAll('.subgroup-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentGroup = g;
      localStorage.setItem(CACHE_KEY_GROUP, currentGroup);
      notifyCacheSaved();
      updateActiveAddressChip();
      updateGroupSelectionVisibility();
      fetchSchedule();
    });

    subgroupGrid.appendChild(btn);
  });
}

// Fetch System Status (Ukrenergo / DTEK Dnipro)
async function fetchSystemStatus() {
  try {
    const res = await fetch(`/api/status?group=${encodeURIComponent(currentGroup || '5.1')}`);
    const data = await res.json();
    systemStatus = data;
    window.systemStatus = data;
    renderSystemStatus();
    updateLocationInfo();
    updateLiveStatusCard();
    renderActiveSchedule();
    if (window.refreshDniproMap) window.refreshDniproMap();
  } catch (e) {
    console.error('Error fetching system status:', e);
  }
}

function renderSystemStatus() {
  if (!systemStatus) return;
  const isEmergency = systemStatus.mode === 'emergency';
  setEmergencyBannerVisible(isEmergency && !isEmergencyBannerDismissed);
  if (gridStatusText) gridStatusText.textContent = systemStatus.modeLabel || systemStatus.modeTitle || 'Стабілізаційні відключення (ДТЕК Дніпро)';
  if (btnToggleEmergency) btnToggleEmergency.textContent = isEmergency ? 'Вимкнути Аварійний тест' : 'Тест: Аварійний режим';

  if (gridStatusChip) {
    if (isEmergency) {
      gridStatusChip.style.borderColor = 'var(--color-off)';
      const dot = gridStatusChip.querySelector('.pulse-dot');
      if (dot) dot.style.background = 'var(--color-off)';
    } else {
      gridStatusChip.style.borderColor = 'var(--border-color)';
      const dot = gridStatusChip.querySelector('.pulse-dot');
      if (dot) dot.style.background = 'var(--color-on)';
    }
  }
}

let lastScheduleWatchKey = '';
let lastTodaySig = '';
let lastTomorrowSig = '';
let lastTomorrowStatus = '';

function showScheduleUpdateToast(message, targetDay) {
  let container = document.getElementById('scheduleToastContainer');
  if (!container) {
    container = document.createElement('div');
    container.id = 'scheduleToastContainer';
    container.className = 'schedule-toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = 'schedule-toast';
  toast.setAttribute('role', 'status');
  toast.innerHTML = `
    <div class="schedule-toast-body">${message}</div>
    <button type="button" class="schedule-toast-close" aria-label="Close">✕</button>
  `;

  if (targetDay === 'tomorrow' || targetDay === 'today') {
    toast.querySelector('.schedule-toast-body').addEventListener('click', () => {
      const tabBtn = document.querySelector(`.day-tab[data-day="${targetDay}"]`);
      if (tabBtn) tabBtn.click();
      toast.remove();
    });
  }

  toast.querySelector('.schedule-toast-close').addEventListener('click', () => {
    toast.remove();
  });

  container.appendChild(toast);
  requestAnimationFrame(() => toast.classList.add('is-visible'));

  setTimeout(() => {
    toast.classList.remove('is-visible');
    setTimeout(() => toast.remove(), 300);
  }, 8000);
}

function updateDailyScheduleChangesBadge(data) {
  const badge = document.getElementById('scheduleChangesBadge');
  const staleBadge = document.getElementById('staleDataBadge');
  const countBadge = document.getElementById('scheduleChangesCountBadge');
  const lang = (window.i18n && window.i18n.current) || 'uk';
  const todayObj = data && data.today ? data.today : null;
  const updatedTime = (todayObj && todayObj.lastUpdate)
    || (systemStatus && systemStatus.lastSync)
    || '—';
  let ageMin = (todayObj && typeof todayObj.dataAgeMinutes === 'number')
    ? todayObj.dataAgeMinutes
    : ((systemStatus && typeof systemStatus.dataAgeMinutes === 'number') ? systemStatus.dataAgeMinutes : null);
  const isoTs = (todayObj && todayObj.dataUpdatedAt) || (systemStatus && systemStatus.dataUpdatedAt) || null;
  if (ageMin === null && isoTs) {
    const ms = Date.parse(isoTs);
    if (Number.isFinite(ms)) ageMin = Math.max(0, Math.round((Date.now() - ms) / 60000));
  }
  const isUnavailable = Boolean(todayObj && todayObj.status === 'Unavailable');
  const isStale = Boolean(
    isUnavailable
    || (todayObj && todayObj.isDataStale)
    || (systemStatus && systemStatus.isDataStale)
    || (ageMin !== null && ageMin >= 90)
  );
  if (badge) {
    const lbl = lang === 'en' ? 'Updated:' : (lang === 'ru' ? 'Обновлено:' : 'Оновлено:');
    badge.title = lang === 'en'
      ? 'Last DTEK/YASNO schedule update time'
      : (lang === 'ru' ? 'Время последнего обновления графика ДТЭК/YASNO' : 'Час останнього оновлення графіка ДТЕК/YASNO');
    badge.innerHTML = `${lbl} <strong>${updatedTime}</strong>`;
    badge.style.borderColor = isStale ? 'rgba(245, 158, 11, 0.55)' : '';
  }
  if (staleBadge) {
    const vStatus = (todayObj && todayObj.verificationStatus) || (systemStatus && systemStatus.verificationStatus) || '';
    if (isUnavailable || vStatus === 'unavailable') {
      staleBadge.hidden = false;
      staleBadge.style.borderColor = 'rgba(245, 158, 11, 0.55)';
      staleBadge.style.background = 'rgba(245, 158, 11, 0.14)';
      staleBadge.style.color = '#fbbf24';
      staleBadge.textContent = lang === 'en'
        ? '⚠️ DTEK/YASNO unavailable'
        : (lang === 'ru' ? '⚠️ ДТЭК/YASNO временно недоступен' : '⚠️ ДТЕК/YASNO тимчасово недоступний');
    } else if (vStatus === 'mismatch') {
      staleBadge.hidden = false;
      staleBadge.style.borderColor = 'rgba(245, 158, 11, 0.55)';
      staleBadge.style.background = 'rgba(245, 158, 11, 0.14)';
      staleBadge.style.color = '#fbbf24';
      staleBadge.textContent = lang === 'en'
        ? '⚠️ DTEK & YASNO differ — newer shown'
        : (lang === 'ru' ? '⚠️ Расхождение ДТЭК и YASNO — новее' : '⚠️ Розбіжність ДТЕК і YASNO — новіше');
    } else if (vStatus === 'verified') {
      staleBadge.hidden = false;
      staleBadge.style.borderColor = 'rgba(16, 185, 129, 0.45)';
      staleBadge.style.background = 'rgba(16, 185, 129, 0.14)';
      staleBadge.style.color = '#6ee7b7';
      staleBadge.textContent = lang === 'en'
        ? '✓ Verified: DTEK + YASNO'
        : (lang === 'ru' ? '✓ Сверено: ДТЭК + YASNO' : '✓ Звірено: ДТЕК + YASNO');
    } else if (isStale) {
      const ageLabel = ageMin !== null
        ? (ageMin >= 60
          ? (lang === 'en' ? `${Math.round(ageMin / 60)}h ago` : (lang === 'ru' ? `${Math.round(ageMin / 60)} ч назад` : `${Math.round(ageMin / 60)} год тому`))
          : (lang === 'en' ? `${ageMin}m ago` : (lang === 'ru' ? `${ageMin} мин назад` : `${ageMin} хв тому`)))
        : '';
      staleBadge.hidden = false;
      staleBadge.style.borderColor = 'rgba(245, 158, 11, 0.55)';
      staleBadge.style.background = 'rgba(245, 158, 11, 0.14)';
      staleBadge.style.color = '#fbbf24';
      staleBadge.textContent = lang === 'en'
        ? `⚠️ Single source${ageLabel ? ` (${ageLabel})` : ''}`
        : (lang === 'ru' ? `⚠️ Один источник${ageLabel ? ` (${ageLabel})` : ''}` : `⚠️ Одне джерело${ageLabel ? ` (${ageLabel})` : ''}`);
    } else {
      staleBadge.hidden = true;
      staleBadge.textContent = '';
    }
  }
  if (countBadge) {
    const serverCount = Number((data && data.scheduleChangesToday) || 0);
    const lastChgIso = (data && data.lastScheduleChangeAt) || '';
    let lastChgFmt = '';
    if (lastChgIso) {
      try {
        const d = new Date(lastChgIso);
        if (!isNaN(d.getTime())) {
          const tStr = d.toLocaleTimeString('uk-UA', { timeZone: 'Europe/Kyiv', hour: '2-digit', minute: '2-digit' });
          const dStr = d.toLocaleDateString('uk-UA', { timeZone: 'Europe/Kyiv', day: '2-digit', month: '2-digit' });
          lastChgFmt = `${tStr}, ${dStr}`;
        }
      } catch {}
    }
    const cntLbl = lang === 'en' ? 'Changes today:' : (lang === 'ru' ? 'Изменений за день:' : 'Змін за день:');
    const lastLbl = lang === 'en' ? 'last' : (lang === 'ru' ? 'посл.' : 'ост.');
    countBadge.title = lastChgFmt
      ? `${cntLbl} ${serverCount} (${lastLbl} ${lastChgFmt})`
      : (lang === 'en' ? 'Schedule changes recorded today' : (lang === 'ru' ? 'Количество изменений графика за сегодня' : 'Кількість змін графіка за поточну добу'));
    countBadge.innerHTML = lastChgFmt
      ? `${cntLbl} <strong>${serverCount}</strong> <span style="opacity:0.75;font-size:11px;">(${lastLbl} ${lastChgFmt})</span>`
      : `${cntLbl} <strong>${serverCount}</strong>`;
  }
}

function checkScheduleChangeAndNotify(data) {
  const effectiveGroup = currentGroup || (data && data.group) || '5.1';
  const watchKey = `${currentProvider}_${effectiveGroup}`;
  const todayHours = data && data.today && Array.isArray(data.today.hours) ? data.today.hours : [];
  const tomorrowHours = data && data.tomorrow && Array.isArray(data.tomorrow.hours) ? data.tomorrow.hours : [];
  const todayStatus = (data && data.today && data.today.status) || '';
  const tomorrowStatus = (data && data.tomorrow && data.tomorrow.status) || '';

  const todaySig = `${todayStatus}|${todayHours.map(h => h.status).join(',')}`;
  const tomorrowSig = `${tomorrowStatus}|${tomorrowHours.map(h => h.status).join(',')}`;

  updateDailyScheduleChangesBadge(data, todaySig, effectiveGroup);

  if (lastScheduleWatchKey !== watchKey) {
    lastScheduleWatchKey = watchKey;
    lastTodaySig = todaySig;
    lastTomorrowSig = tomorrowSig;
    lastTomorrowStatus = tomorrowStatus;
    return;
  }

  const lang = (window.i18n && window.i18n.current) || 'uk';

  if (lastTomorrowStatus === 'WaitingForSchedule' && tomorrowStatus && tomorrowStatus !== 'WaitingForSchedule') {
    const msg = lang === 'en'
      ? `📅 Tomorrow's schedule is now available for queue ${effectiveGroup}!`
      : (lang === 'ru'
        ? `📅 Появился график на завтра для очереди ${effectiveGroup}!`
        : `📅 З’явився графік на завтра для черги ${effectiveGroup}!`);
    showScheduleUpdateToast(msg, 'tomorrow');
  } else if (lastTomorrowSig && tomorrowSig !== lastTomorrowSig && tomorrowStatus !== 'WaitingForSchedule') {
    const msg = lang === 'en'
      ? `🔄 Tomorrow's schedule for queue ${effectiveGroup} has been updated!`
      : (lang === 'ru'
        ? `🔄 График на завтра для очереди ${effectiveGroup} обновился!`
        : `🔄 Графік на завтра для черги ${effectiveGroup} оновився!`);
    showScheduleUpdateToast(msg, 'tomorrow');
  }

  if (lastTodaySig && todaySig !== lastTodaySig) {
    const msg = lang === 'en'
      ? `⚡ Today's schedule for queue ${effectiveGroup} has been updated!`
      : (lang === 'ru'
        ? `⚡ График на сегодня для очереди ${effectiveGroup} обновился!`
        : `⚡ Графік на сьогодні для черги ${effectiveGroup} оновився!`);
    showScheduleUpdateToast(msg, 'today');
  }

  lastTodaySig = todaySig;
  lastTomorrowSig = tomorrowSig;
  lastTomorrowStatus = tomorrowStatus;
}

// Fetch Schedule Data for Dnipropetrovsk Oblast
async function fetchSchedule() {
  try {
    btnManualRefresh.style.transform = 'rotate(360deg)';
    setTimeout(() => { btnManualRefresh.style.transform = 'none'; }, 400);

    const res = await fetch(`/api/schedule?provider=${currentProvider}&group=${encodeURIComponent(currentGroup || '5.1')}`);
    const data = await res.json();
    scheduleData = data;
    window.scheduleData = data;
    if (Array.isArray(data.groups) && data.groups.length > 0) {
      allSubgroups = data.groups;
      if (currentGroup && !allSubgroups.includes(currentGroup)) {
        currentGroup = '';
        localStorage.removeItem(CACHE_KEY_GROUP);
      }
      renderSubgroupButtons();
    }
    window.currentGroup = currentGroup;
    checkScheduleChangeAndNotify(data);
    updateGroupSelectionVisibility();
    renderDates();
    renderActiveSchedule();
    renderFullMatrixTable();
    startCountdownLoop();
    if (window.refreshDniproMap) window.refreshDniproMap();
  } catch (e) {
    console.error('Error fetching schedule:', e);
  }
}

function renderDates() {
  const now = new Date();
  const tomorrow = new Date(Date.now() + 86400000);
  const tabTodayLabel = document.getElementById('tabTodayLabel');
  const tabTomorrowLabel = document.getElementById('tabTomorrowLabel');
  if (tabTodayLabel && window.i18n) tabTodayLabel.textContent = window.i18n.t('tabToday');
  if (tabTomorrowLabel && window.i18n) tabTomorrowLabel.textContent = window.i18n.t('tabTomorrow');
  if (todayDateStr) todayDateStr.textContent = window.i18n ? window.i18n.formatDate(now) : formatDateUA(now);
  if (tomorrowDateStr) tomorrowDateStr.textContent = window.i18n ? window.i18n.formatDate(tomorrow) : formatDateUA(tomorrow);
}

function updateLocationInfo() {
  const isEmergency = isEmergencyModeActive();
  const isAddressEmergency = Boolean(currentAddressOutage && currentAddressOutage.hasOutage);
  const lang = (window.i18n && window.i18n.current) || 'ua';
  const dict = (window.i18n && window.i18n.dict) || {};
  const subPrefix = (dict && dict.subgroupPrefix) || (lang === 'en' ? 'Subgroup' : (lang === 'ru' ? 'Подгруппа' : 'Підгрупа'));
  
  window.currentProvider = currentProvider;
  window.currentGroup = currentGroup;
  window.currentAddressOutage = currentAddressOutage;

  if (activeGroupLabel) {
    activeGroupLabel.textContent = `${subPrefix} ${currentGroup}`;
  }

  if (activeProviderLabel) {
    if (currentProvider === 'dtek_dnipro') {
      activeProviderLabel.textContent = (dict && dict.providerDtek) || (lang === 'en' ? 'DTEK Dnipro Grids' : (lang === 'ru' ? 'ДТЭК Днепровские электросети' : 'ДТЕК Дніпровські електромережі'));
    } else if (currentProvider === 'yasno_dnipro') {
      activeProviderLabel.textContent = (dict && dict.providerYasno) || (lang === 'en' ? 'YASNO (Dnipro Energy Services)' : (lang === 'ru' ? 'YASNO (Днепровские энергетические услуги)' : 'YASNO (Дніпровські енергетичні послуги)'));
    } else if (currentProvider === 'cek_dnipro') {
      activeProviderLabel.textContent = (dict && dict.providerCek) || (lang === 'en' ? 'PJSC PEEM CEK' : (lang === 'ru' ? 'ЧАО «ПЭЭМ «ЦЭК»' : 'ПрАТ «ПЕЕМ «ЦЕК»'));
    }
  }

  if (activeSourceLabel) {
    if (isEmergency) {
      if (isAddressEmergency && currentAddressOutage) {
        activeSourceLabel.textContent = (dict && dict.sourceEmergencyRepairs) || (lang === 'en' ? 'DTEK Emergency Repairs' : (lang === 'ru' ? 'Аварийные работы ДТЭК' : 'Аварійні роботи ДТЕК'));
      } else {
        activeSourceLabel.textContent = (dict && dict.sourceEmergency) || (lang === 'en' ? 'NPC Ukrenergo (Emergency Outages)' : (lang === 'ru' ? 'НЭК Укрэнерго (ГАО/САО)' : 'НЕК Укренерго (ГАВ/САВ)'));
      }
      activeSourceLabel.style.background = 'rgba(239, 68, 68, 0.25)';
      activeSourceLabel.style.color = '#f87171';
    } else {
      activeSourceLabel.textContent = (dict && dict.sourceLive) || (lang === 'en' ? 'DTEK Live Dnipro' : (lang === 'ru' ? 'ДТЭК Live Днепр' : 'ДТЕК Live Дніпро'));
      activeSourceLabel.style.background = 'rgba(16, 185, 129, 0.2)';
      activeSourceLabel.style.color = 'var(--color-on)';
    }
  }
}
window.updateLocationInfo = updateLocationInfo;

function renderActiveSchedule() {
  updateGroupSelectionVisibility();
  if (!currentGroup && !savedStreet) {
    return;
  }
  if (!scheduleData) return;

  const isEmergency = isEmergencyModeActive();
  const isAddressEmergency = Boolean(currentAddressOutage && currentAddressOutage.hasOutage);
  const currentSchedule = currentDayView === 'today' ? scheduleData.today : scheduleData.tomorrow;
  const hours = currentSchedule.hours;

  updateLocationInfo();

  // 24 Timeline Blocks
  timelineGrid.innerHTML = '';
  let countOn = 0, countMaybe = 0, countOff = 0;

  hours.forEach(item => {
    const hourEmergency = isHourEmergencyForView(item.hour, currentDayView);
    if (!hourEmergency && item.status !== 'neutral') {
      if (item.status === 'on') countOn += 1;
      else if (item.status === 'maybe') countMaybe += 1;
      else if (item.status === 'off-first' || item.status === 'off-second') {
        countOff += 0.5;
        countOn += 0.5;
      }
      else countOff += 1;
    }

    const block = document.createElement('div');
    block.textContent = item.hour;
    const lang = (window.i18n && window.i18n.current) || 'ua';

    if (hourEmergency) {
      if (item.status === 'off') {
        block.className = 'hour-block state-off';
        block.title = `${item.time}: ${getStatusName('off')} (аварійний режим)`;
      } else if (item.status === 'off-first' || item.status === 'off-second') {
        block.className = `hour-block state-${item.status}-neutral`;
        block.title = `${item.time}: ${getStatusName(item.status)} (аварійний режим)`;
      } else if (item.status === 'maybe') {
        block.className = 'hour-block state-maybe';
        block.title = `${item.time}: ${getStatusName('maybe')}`;
      } else {
        block.className = 'hour-block state-neutral';
        block.title = `${item.time}: ${lang === 'en' ? 'Schedule suspended (emergency mode)' : (lang === 'ru' ? 'График не действует (аварийный режим)' : 'Графік не діє (аварійний режим)')}`;
      }
    } else if (item.status === 'neutral') {
      block.className = 'hour-block state-neutral';
      block.title = `${item.time}: ${lang === 'en' ? 'Schedule not published yet' : (lang === 'ru' ? 'График ещё не опубликован' : 'Графік ще не опубліковано')}`;
    } else {
      block.className = `hour-block state-${item.status}`;
      block.title = `${item.time}: ${getStatusName(item.status)}`;
    }
    timelineGrid.appendChild(block);
  });

  // Stats
  const uHour = window.i18n ? window.i18n.t('unitHour') : 'год';
  const statOffLabel = document.getElementById('statOffLabel') || document.querySelector('.stat-card:nth-child(3) .stat-desc');
  const allNeutralOrEmergency = (countOn + countMaybe + countOff) === 0;
  const isWaitingTomorrow = currentSchedule.status === 'WaitingForSchedule';
  if ((isEmergency && allNeutralOrEmergency) || isWaitingTomorrow) {
    statHoursOn.textContent = '—';
    statHoursMaybe.textContent = '—';
    statHoursOff.textContent = '—';
    if (statOffLabel) {
      if (isWaitingTomorrow) {
        const lang = (window.i18n && window.i18n.current) || 'ua';
        statOffLabel.textContent = lang === 'en' ? 'Schedule pending' : (lang === 'ru' ? 'График ожидается' : 'Графік очікується');
      } else if (window.i18n) {
        statOffLabel.textContent = window.i18n.t('statEmergencyLabel');
      }
    }
  } else {
    statHoursOn.textContent = `${countOn} ${uHour}`;
    statHoursMaybe.textContent = `${countMaybe} ${uHour}`;
    statHoursOff.textContent = `${countOff} ${uHour}`;
    if (statOffLabel && window.i18n) {
      statOffLabel.textContent = window.i18n.t('statOff');
    }
  }

  updateTimelineNeedle();
  updateLiveStatusCard();
}

// Render dynamic Matrix Table (All 12 Subgroups in Dnipro Region)
let hasAutoScrolledMatrix = false;

function renderFullMatrixTable() {
  if (!matrixTableBody || !scheduleData) return;
  matrixTableBody.innerHTML = '';

  const isEmergency = isEmergencyModeActive();
  const activeMatrix = currentDayView === 'today' ? scheduleData.todayMatrix : scheduleData.tomorrowMatrix;
  if (!activeMatrix) return;
  const nowHour = new Date().getHours();

  const matrixStatusBadge = document.getElementById('matrixStatusBadge');
  if (matrixStatusBadge) {
    if (isEmergency) {
      matrixStatusBadge.textContent = window.i18n ? window.i18n.t('matrixStatusEmergency') : '🚨 Аварійні відключення: графіки не діють!';
      matrixStatusBadge.style.background = 'rgba(239, 68, 68, 0.2)';
      matrixStatusBadge.style.color = '#f87171';
    } else {
      matrixStatusBadge.textContent = window.i18n ? window.i18n.t('matrixStatusNormal') : '🟢 Сьогодні: без відключень';
      matrixStatusBadge.style.background = 'rgba(16, 185, 129, 0.2)';
      matrixStatusBadge.style.color = '#34d399';
    }
  }

  let hasAnyOff = false;

  allSubgroups.forEach(g => {
    const row = document.createElement('tr');
    const isCurrent = g === currentGroup;
    if (isCurrent) row.className = 'active-row';

    let cellsHtml = `<td class="sticky-col">${g}${isCurrent ? ' ⭐' : ''}</td>`;
    const pattern = activeMatrix[g] || [];

    pattern.forEach((st, h) => {
      const nowCls = (currentDayView === 'today' && h === nowHour) ? ' matrix-cell-now' : '';
      if (isHourEmergencyForView(h, currentDayView)) {
        if (st === 'off') {
          hasAnyOff = true;
          cellsHtml += `<td class="matrix-cell-off${nowCls}" title="${h}:00 - ${window.i18n ? window.i18n.t('mapTooltipOff') : 'Відключено за графіком'} (аварійний режим)"><span class="cell-icon-off">⚡</span></td>`;
        } else if (st === 'off-first' || st === 'off-second') {
          hasAnyOff = true;
          cellsHtml += `<td class="matrix-cell-${st}-neutral${nowCls}" title="${h}:00 - ${getStatusName(st)} (аварійний режим)"><span class="cell-icon-off">⚡</span></td>`;
        } else if (st === 'maybe') {
          cellsHtml += `<td class="matrix-cell-maybe${nowCls}" title="${h}:00 - ${window.i18n ? window.i18n.t('mapTooltipMaybe') : 'Можливе відключення'}"><span class="cell-icon-maybe">⚡</span></td>`;
        } else {
          // Пусті поля при аварійних відключеннях: галочки НЕ ставимо і зеленим НЕ підкрашуємо
          const noScheduleText = (window.i18n && window.i18n.current === 'en') ? 'Schedule suspended' : ((window.i18n && window.i18n.current === 'ru') ? 'График не действует' : 'Графік не діє');
          cellsHtml += `<td class="matrix-cell-neutral${nowCls}" title="${h}:00 - ${noScheduleText}"><span class="cell-icon-neutral">—</span></td>`;
        }
      } else {
        if (st === 'off') {
          hasAnyOff = true;
          cellsHtml += `<td class="matrix-cell-off${nowCls}" title="${h}:00 - Відключення"><span class="cell-icon-off">⚡</span></td>`;
        } else if (st === 'off-first' || st === 'off-second') {
          hasAnyOff = true;
          cellsHtml += `<td class="matrix-cell-${st}${nowCls}" title="${h}:00 - ${getStatusName(st)}"><span class="cell-icon-off">⚡</span></td>`;
        } else if (st === 'maybe') {
          cellsHtml += `<td class="matrix-cell-maybe${nowCls}" title="${h}:00 - Можливе відключення"><span class="cell-icon-maybe">⚡</span></td>`;
        } else if (st === 'neutral') {
          const noScheduleText = (window.i18n && window.i18n.current === 'en') ? 'Schedule not published yet' : ((window.i18n && window.i18n.current === 'ru') ? 'График ещё не опубликован' : 'Графік ще не опубліковано');
          cellsHtml += `<td class="matrix-cell-neutral${nowCls}" title="${h}:00 - ${noScheduleText}"><span class="cell-icon-neutral">—</span></td>`;
        } else {
          cellsHtml += `<td class="matrix-cell-on${nowCls}" title="${h}:00 - Світло є"><span class="cell-icon-on">✓</span></td>`;
        }
      }
    });

    row.innerHTML = cellsHtml;
    row.style.cursor = 'pointer';
    row.addEventListener('click', () => {
      currentGroup = g;
      localStorage.setItem(CACHE_KEY_GROUP, currentGroup);
      notifyCacheSaved();
      updateActiveAddressChip();
      updateGroupSelectionVisibility();
      renderSubgroupButtons();
      fetchSchedule();
    });

    matrixTableBody.appendChild(row);
  });

  if (matrixStatusBadge) {
    const isWaitingTomorrow = currentDayView === 'tomorrow' && scheduleData.tomorrow && scheduleData.tomorrow.status === 'WaitingForSchedule';
    const isTodayUnavailable = currentDayView === 'today' && scheduleData.today && scheduleData.today.status === 'Unavailable';
    const totalCount = allSubgroups.length;
    const affectedCount = allSubgroups.filter(g => (activeMatrix[g] || []).some(st => st === 'off' || st === 'off-first' || st === 'off-second' || st === 'maybe')).length;
    const lang = (window.i18n && window.i18n.current) || 'uk';
    if (isEmergency && currentDayView === 'today') {
      matrixStatusBadge.textContent = window.i18n ? window.i18n.t('matrixStatusEmergency') : '🚨 Аварійні відключення: графіки не діють!';
      matrixStatusBadge.style.background = 'rgba(239, 68, 68, 0.25)';
      matrixStatusBadge.style.color = '#fca5a5';
    } else if (isTodayUnavailable) {
      matrixStatusBadge.textContent = lang === 'en' ? '⚠️ Data temporarily unavailable' : (lang === 'ru' ? '⚠️ Данные временно недоступны' : '⚠️ Дані тимчасово недоступні');
      matrixStatusBadge.style.background = 'rgba(245, 158, 11, 0.2)';
      matrixStatusBadge.style.color = '#fbbf24';
    } else if (isWaitingTomorrow) {
      matrixStatusBadge.textContent = lang === 'en' ? '⏳ Tomorrow: schedule pending' : (lang === 'ru' ? '⏳ Завтра: график ещё не опубликован' : '⏳ Завтра: графік ще не опубліковано');
      matrixStatusBadge.style.background = 'rgba(148, 163, 184, 0.18)';
      matrixStatusBadge.style.color = '#cbd5e1';
    } else if (affectedCount > 0) {
      matrixStatusBadge.textContent = lang === 'en'
        ? `🟠 Scheduled cuts: ${affectedCount}/${totalCount} groups`
        : (lang === 'ru' ? `🟠 По графику: отключения в ${affectedCount}/${totalCount} группах` : `🟠 За графіком: відключення у ${affectedCount}/${totalCount} групах`);
      matrixStatusBadge.style.background = 'rgba(245, 158, 11, 0.2)';
      matrixStatusBadge.style.color = '#fbbf24';
    } else {
      matrixStatusBadge.textContent = window.i18n ? window.i18n.t('matrixStatusNormal') : '🟢 Сьогодні: без відключень';
      matrixStatusBadge.style.background = 'rgba(16, 185, 129, 0.2)';
      matrixStatusBadge.style.color = '#34d399';
    }
  }

  const matrixTable = matrixTableBody.closest('table');
  const ths = matrixTable ? matrixTable.querySelectorAll('thead th') : [];
  ths.forEach((th, idx) => th.classList.toggle('matrix-col-now', currentDayView === 'today' && idx === nowHour + 1));

  const matrixScroll = matrixTableBody.closest('.matrix-scroll-wrapper');
  if (currentDayView === 'today' && !hasAutoScrolledMatrix && matrixScroll && matrixScroll.scrollWidth > matrixScroll.clientWidth && ths[nowHour + 1]) {
    const stickyW = ths[0] ? ths[0].offsetWidth : 54;
    const targetTh = ths[nowHour + 1];
    const availW = matrixScroll.clientWidth - stickyW;
    matrixScroll.scrollLeft = Math.max(0, targetTh.offsetLeft - stickyW - availW / 2 + targetTh.offsetWidth / 2);
    hasAutoScrolledMatrix = true;
  } else if (currentDayView !== 'today') {
    hasAutoScrolledMatrix = false;
  }
}

function drawRoundedRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function downloadMatrixAsPng() {
  if (!scheduleData) return;
  const isEmergency = isEmergencyModeActive();
  const activeMatrix = currentDayView === 'today' ? scheduleData.todayMatrix : scheduleData.tomorrowMatrix;
  if (!activeMatrix) return;

  const dpr = 2;
  const W = 1300;
  const tableX = 34;
  const tableY = 74;
  const groupColW = 78;
  const cellW = 48;
  const headerH = 32;
  const rowH = 36;
  const tableW = groupColW + 24 * cellW;
  const tableH = headerH + allSubgroups.length * rowH;
  const H = tableY + tableH + 68;
  const canvas = document.createElement('canvas');
  canvas.width = W * dpr;
  canvas.height = H * dpr;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  ctx.scale(dpr, dpr);

  // Outer background & card
  ctx.fillStyle = '#070b14';
  ctx.fillRect(0, 0, W, H);
  drawRoundedRect(ctx, 14, 14, W - 28, H - 28, 14);
  ctx.fillStyle = '#0f172a';
  ctx.fill();
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = '#1e293b';
  ctx.stroke();

  // Header
  const titleText = window.i18n ? window.i18n.t('matrixTitle') : 'Зведена таблиця всіх 12 підгруп Дніпропетровської області на 24 години';
  const activeTabEl = document.getElementById(currentDayView === 'today' ? 'tabToday' : 'tabTomorrow');
  const dayLabel = activeTabEl ? activeTabEl.textContent.trim() : '';
  const badgeEl = document.getElementById('matrixStatusBadge');
  const statusText = badgeEl ? badgeEl.textContent.trim() : '';

  ctx.font = '700 16px Inter, system-ui, -apple-system, sans-serif';
  ctx.fillStyle = '#f8fafc';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(titleText, 34, 46);

  if (statusText) {
    const titleW = ctx.measureText(titleText).width;
    const pillX = Math.min(34 + titleW + 14, W - 360);
    ctx.font = '600 11px Inter, system-ui, -apple-system, sans-serif';
    const pillW = ctx.measureText(statusText).width + 20;
    drawRoundedRect(ctx, pillX, 34, pillW, 24, 12);
    ctx.fillStyle = isEmergency ? 'rgba(239, 68, 68, 0.22)' : 'rgba(16, 185, 129, 0.2)';
    ctx.fill();
    ctx.fillStyle = isEmergency ? '#fca5a5' : '#34d399';
    ctx.fillText(statusText, pillX + 10, 46);
  }

  const now = new Date();
  const timeStamp = `${dayLabel ? dayLabel + ' • ' : ''}${now.toLocaleTimeString('uk-UA', { hour: '2-digit', minute: '2-digit' })}`;
  ctx.font = '600 12px Inter, system-ui, -apple-system, sans-serif';
  ctx.fillStyle = '#94a3b8';
  ctx.textAlign = 'right';
  ctx.fillText(timeStamp, W - 34, 46);

  // Table geometry (already computed above for dynamic height)

  drawRoundedRect(ctx, tableX, tableY, tableW, tableH, 8);
  ctx.fillStyle = '#0b1120';
  ctx.fill();

  // Table header
  ctx.fillStyle = '#111a2e';
  ctx.fillRect(tableX, tableY, tableW, headerH);

  ctx.fillStyle = '#111827';
  ctx.fillRect(tableX, tableY, groupColW, headerH);

  ctx.font = '700 11px Inter, system-ui, -apple-system, sans-serif';
  ctx.fillStyle = '#f1f5f9';
  ctx.textAlign = 'center';
  ctx.fillText(window.i18n ? window.i18n.t('matrixColGroup') : 'Підгрупа', tableX + groupColW / 2, tableY + headerH / 2);

  ctx.font = '700 10px Inter, system-ui, -apple-system, sans-serif';
  ctx.fillStyle = '#94a3b8';
  for (let h = 0; h < 24; h++) {
    const cx = tableX + groupColW + h * cellW;
    const label = `${String(h).padStart(2, '0')}-${String(h + 1).padStart(2, '0')}`;
    ctx.fillText(label, cx + cellW / 2, tableY + headerH / 2);
  }

  // Rows
  let activeRowY = -1;
  allSubgroups.forEach((g, rIdx) => {
    const ry = tableY + headerH + rIdx * rowH;
    const isCurrent = g === currentGroup;
    if (isCurrent) activeRowY = ry;

    // Sticky subgroup cell
    if (isCurrent) {
      const grad = ctx.createLinearGradient(tableX, ry, tableX + groupColW, ry + rowH);
      grad.addColorStop(0, '#0284c7');
      grad.addColorStop(1, '#06b6d4');
      ctx.fillStyle = grad;
      ctx.fillRect(tableX, ry, groupColW, rowH);
      ctx.fillStyle = '#ffffff';
    } else {
      ctx.fillStyle = '#111827';
      ctx.fillRect(tableX, ry, groupColW, rowH);
      ctx.fillStyle = '#f1f5f9';
    }

    ctx.font = '800 12px Inter, system-ui, -apple-system, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(isCurrent ? `${g} ★` : g, tableX + groupColW / 2, ry + rowH / 2);

    const pattern = activeMatrix[g] || [];
    for (let h = 0; h < 24; h++) {
      const st = pattern[h] || 'on';
      const cx = tableX + groupColW + h * cellW;

      let icon = '✓';
      let iconColor = '#34d399';
      let iconFont = '800 12px Inter, system-ui, -apple-system, sans-serif';

      if (isHourEmergencyForView(h, currentDayView)) {
        if (st === 'off') {
          ctx.fillStyle = 'rgba(239, 68, 68, 0.24)';
          ctx.fillRect(cx, ry, cellW, rowH);
          icon = '⚡';
          iconColor = '#f87171';
          iconFont = '700 13px Inter, system-ui, -apple-system, sans-serif';
        } else if (st === 'off-first') {
          ctx.fillStyle = 'rgba(239, 68, 68, 0.22)';
          ctx.fillRect(cx, ry, cellW / 2, rowH);
          ctx.fillStyle = 'rgba(255, 255, 255, 0.02)';
          ctx.fillRect(cx + cellW / 2, ry, cellW / 2, rowH);
          icon = '⚡';
          iconColor = '#f87171';
          iconFont = '700 13px Inter, system-ui, -apple-system, sans-serif';
        } else if (st === 'off-second') {
          ctx.fillStyle = 'rgba(255, 255, 255, 0.02)';
          ctx.fillRect(cx, ry, cellW / 2, rowH);
          ctx.fillStyle = 'rgba(239, 68, 68, 0.22)';
          ctx.fillRect(cx + cellW / 2, ry, cellW / 2, rowH);
          icon = '⚡';
          iconColor = '#f87171';
          iconFont = '700 13px Inter, system-ui, -apple-system, sans-serif';
        } else if (st === 'maybe') {
          ctx.fillStyle = 'rgba(245, 158, 11, 0.22)';
          ctx.fillRect(cx, ry, cellW, rowH);
          icon = '⚡';
          iconColor = '#fbbf24';
          iconFont = '700 13px Inter, system-ui, -apple-system, sans-serif';
        } else {
          ctx.fillStyle = 'rgba(255, 255, 255, 0.02)';
          ctx.fillRect(cx, ry, cellW, rowH);
          icon = '—';
          iconColor = '#64748b';
          iconFont = '600 11px Inter, system-ui, -apple-system, sans-serif';
        }
      } else {
        if (st === 'off') {
          ctx.fillStyle = 'rgba(239, 68, 68, 0.22)';
          ctx.fillRect(cx, ry, cellW, rowH);
          icon = '⚡';
          iconColor = '#f87171';
          iconFont = '700 13px Inter, system-ui, -apple-system, sans-serif';
        } else if (st === 'off-first') {
          ctx.fillStyle = 'rgba(239, 68, 68, 0.22)';
          ctx.fillRect(cx, ry, cellW / 2, rowH);
          ctx.fillStyle = 'rgba(16, 185, 129, 0.15)';
          ctx.fillRect(cx + cellW / 2, ry, cellW / 2, rowH);
          icon = '⚡';
          iconColor = '#f87171';
          iconFont = '700 13px Inter, system-ui, -apple-system, sans-serif';
        } else if (st === 'off-second') {
          ctx.fillStyle = 'rgba(16, 185, 129, 0.15)';
          ctx.fillRect(cx, ry, cellW / 2, rowH);
          ctx.fillStyle = 'rgba(239, 68, 68, 0.22)';
          ctx.fillRect(cx + cellW / 2, ry, cellW / 2, rowH);
          icon = '⚡';
          iconColor = '#f87171';
          iconFont = '700 13px Inter, system-ui, -apple-system, sans-serif';
        } else if (st === 'maybe') {
          ctx.fillStyle = 'rgba(245, 158, 11, 0.22)';
          ctx.fillRect(cx, ry, cellW, rowH);
          icon = '⚡';
          iconColor = '#fbbf24';
          iconFont = '700 13px Inter, system-ui, -apple-system, sans-serif';
        } else if (st === 'neutral') {
          ctx.fillStyle = 'rgba(255, 255, 255, 0.02)';
          ctx.fillRect(cx, ry, cellW, rowH);
          icon = '—';
          iconColor = '#64748b';
          iconFont = '600 11px Inter, system-ui, -apple-system, sans-serif';
        } else {
          ctx.fillStyle = 'rgba(16, 185, 129, 0.15)';
          ctx.fillRect(cx, ry, cellW, rowH);
        }
      }

      if (isCurrent) {
        ctx.fillStyle = 'rgba(6, 182, 212, 0.08)';
        ctx.fillRect(cx, ry, cellW, rowH);
      }

      ctx.font = iconFont;
      ctx.fillStyle = iconColor;
      ctx.fillText(icon, cx + cellW / 2, ry + rowH / 2);
    }
  });

  // Grid lines
  ctx.strokeStyle = '#1e293b';
  ctx.lineWidth = 1;
  for (let r = 0; r <= allSubgroups.length; r++) {
    const y = tableY + headerH + r * rowH;
    ctx.beginPath();
    ctx.moveTo(tableX, y);
    ctx.lineTo(tableX + tableW, y);
    ctx.stroke();
  }
  for (let h = 0; h <= 24; h++) {
    const x = tableX + groupColW + h * cellW;
    ctx.beginPath();
    ctx.moveTo(x, tableY);
    ctx.lineTo(x, tableY + tableH);
    ctx.stroke();
  }
  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(tableX + groupColW, tableY);
  ctx.lineTo(tableX + groupColW, tableY + tableH);
  ctx.stroke();

  if (activeRowY >= 0) {
    ctx.strokeStyle = '#06b6d4';
    ctx.lineWidth = 2;
    ctx.strokeRect(tableX + 1, activeRowY + 1, tableW - 2, rowH - 2);
  }

  // Legend bar
  const legY = tableY + tableH + 22;
  const legendItems = [
    { bg: '#10b981', icon: '✓', text: window.i18n ? window.i18n.t('legendOn') : 'Світло є (гарантовано)' },
    { bg: '#f59e0b', icon: '⚡', text: window.i18n ? window.i18n.t('legendMaybe') : 'Можливе відключення (жовта зона)' },
    { bg: '#ef4444', icon: '⚡', text: window.i18n ? window.i18n.t('legendOff') : 'Світло відсутнє (сіра зона)' }
  ];

  let lx = 34;
  ctx.textBaseline = 'middle';
  legendItems.forEach(item => {
    drawRoundedRect(ctx, lx, legY - 8, 16, 16, 4);
    ctx.fillStyle = item.bg;
    ctx.fill();

    ctx.font = '700 10px Inter, system-ui, -apple-system, sans-serif';
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.fillText(item.icon, lx + 8, legY);

    ctx.font = '500 12px Inter, system-ui, -apple-system, sans-serif';
    ctx.fillStyle = '#cbd5e1';
    ctx.textAlign = 'left';
    ctx.fillText(item.text, lx + 24, legY);
    lx += 24 + ctx.measureText(item.text).width + 24;
  });

  ctx.font = '600 12px Inter, system-ui, -apple-system, sans-serif';
  ctx.fillStyle = '#64748b';
  ctx.textAlign = 'right';
  ctx.fillText('kray.digital • ДТЕК Дніпро', W - 34, legY);

  const dateSlug = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
  const fileName = `grafik-vidkluchen-dnipro-${currentDayView}-${dateSlug}.png`;

  const triggerDownload = (url) => {
    const link = document.createElement('a');
    link.href = url;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (canvas.toBlob) {
    canvas.toBlob((blob) => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      triggerDownload(url);
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    }, 'image/png');
  } else {
    triggerDownload(canvas.toDataURL('image/png'));
  }
}

function getStatusName(status) {
  const lang = (window.i18n && window.i18n.current) || 'ua';
  if (status === 'on') return window.i18n ? window.i18n.t('legendOn') : 'Світло є (гарантовано)';
  if (status === 'maybe') return window.i18n ? window.i18n.t('legendMaybe') : 'Можливе відключення (жовта зона)';
  if (status === 'off-first') return lang === 'en' ? 'No power first 30 min' : (lang === 'ru' ? 'Света не будет первые 30 мин' : 'Світла не буде перші 30 хв');
  if (status === 'off-second') return lang === 'en' ? 'No power second 30 min' : (lang === 'ru' ? 'Света не будет вторые 30 мин' : 'Світла не буде другі 30 хв');
  return window.i18n ? window.i18n.t('legendOff') : 'Відключено за графіком';
}

let hasAutoScrolledTimeline = false;

function updateTimelineNeedle() {
  if (currentDayView !== 'today') {
    timeMarker.style.display = 'none';
    hasAutoScrolledTimeline = false;
    return;
  }
  timeMarker.style.display = 'block';
  const markerPin = document.querySelector('.marker-pin');
  if (markerPin && window.i18n) {
    markerPin.textContent = window.i18n.t('markerNow');
  }
  const now = new Date();
  const hour = now.getHours();
  const minute = now.getMinutes();
  const blocks = timelineGrid ? timelineGrid.children : null;
  let exactLeft = null;
  if (blocks && blocks[hour] && blocks[hour].offsetWidth > 0) {
    const block = blocks[hour];
    exactLeft = timelineGrid.offsetLeft + block.offsetLeft + (minute / 60) * block.offsetWidth;
    timeMarker.style.left = `${exactLeft}px`;
  } else {
    const totalMinutes = hour * 60 + minute;
    const percent = (totalMinutes / 1440) * 100;
    timeMarker.style.left = `${percent}%`;
  }
  const scrollWrap = timelineGrid ? timelineGrid.closest('.timeline-container') : null;
  if (!hasAutoScrolledTimeline && scrollWrap && scrollWrap.scrollWidth > scrollWrap.clientWidth) {
    const targetLeft = exactLeft !== null
      ? exactLeft - scrollWrap.clientWidth / 2
      : ((hour * 60 + minute) / 1440) * scrollWrap.scrollWidth - scrollWrap.clientWidth / 2;
    scrollWrap.scrollLeft = Math.max(0, targetLeft);
    hasAutoScrolledTimeline = true;
  }
}

window.addEventListener('resize', updateTimelineNeedle);

function renderFlipCountdown(hStr, mStr, sStr) {
  if (!countdownTimer) return;
  const lang = (window.i18n && window.i18n.current) || 'uk';
  const labels = lang === 'en'
    ? ['hours', 'minutes', 'seconds']
    : (lang === 'ru' ? ['часов', 'минут', 'секунд'] : ['годин', 'хвилин', 'секунд']);
  const digits = [hStr[0] || '0', hStr[1] || '0', mStr[0] || '0', mStr[1] || '0', sStr[0] || '0', sStr[1] || '0'];

  const existingCards = countdownTimer.querySelectorAll('.kt-flip');
  const existingLabels = countdownTimer.querySelectorAll('.flip-unit-label');
  if (existingCards.length === 6 && existingLabels.length === 3) {
    digits.forEach((d, idx) => {
      const card = existingCards[idx];
      const oldVal = card.dataset.val;
      if (oldVal === d) return;
      card.dataset.val = d;
      if (card._flipTimer) {
        clearTimeout(card._flipTimer);
        card._flipTimer = null;
      }
      const topSpan = card.querySelector('.kt-top > span');
      const botSpan = card.querySelector('.kt-bot > span');
      card.querySelectorAll('.kt-flap-t, .kt-flap-b').forEach((n) => n.remove());
      if (document.hidden) {
        if (topSpan) topSpan.textContent = d;
        if (botSpan) botSpan.textContent = d;
        return;
      }
      if (topSpan) topSpan.textContent = d;
      if (botSpan) botSpan.textContent = oldVal;
      const flapT = document.createElement('div');
      flapT.className = 'kt-flap-t';
      flapT.innerHTML = `<span>${oldVal}</span>`;
      const flapB = document.createElement('div');
      flapB.className = 'kt-flap-b';
      flapB.innerHTML = `<span>${d}</span>`;
      card.appendChild(flapT);
      card.appendChild(flapB);
      card._flipTimer = setTimeout(() => {
        if (botSpan) botSpan.textContent = d;
        flapT.remove();
        flapB.remove();
        card._flipTimer = null;
      }, 480);
    });
    labels.forEach((lbl, idx) => {
      if (existingLabels[idx].textContent !== lbl) existingLabels[idx].textContent = lbl;
    });
    return;
  }

  const makeCard = (val) => `
    <div class="kt-flip" data-val="${val}">
      <div class="kt-top"><span>${val}</span></div>
      <div class="kt-bot"><span>${val}</span></div>
    </div>
  `;

  countdownTimer.innerHTML = `
    <div class="flip-timer" aria-label="${hStr}:${mStr}:${sStr}">
      <div class="flip-unit">
        <div class="flip-pair">${makeCard(digits[0])}${makeCard(digits[1])}</div>
        <span class="flip-unit-label">${labels[0]}</span>
      </div>
      <div class="flip-unit">
        <div class="flip-pair">${makeCard(digits[2])}${makeCard(digits[3])}</div>
        <span class="flip-unit-label">${labels[1]}</span>
      </div>
      <div class="flip-unit">
        <div class="flip-pair">${makeCard(digits[4])}${makeCard(digits[5])}</div>
        <span class="flip-unit-label">${labels[2]}</span>
      </div>
    </div>
  `;
}

function updateLiveStatusCard() {
  updateGroupSelectionVisibility();
  if (!currentGroup && !savedStreet) {
    const dtekNotice = document.getElementById('dtekOfficialNotice');
    if (dtekNotice) {
      dtekNotice.hidden = true;
      dtekNotice.style.display = 'none';
    }
    return;
  }
  if (!scheduleData || !scheduleData.today) return;

  const countdownCol = document.getElementById('statusRight') || document.querySelector('.status-right');
  const isEmergency = isEmergencyModeActive();
  const isAddressEmergency = Boolean(currentAddressOutage && currentAddressOutage.hasOutage);
  const lang = (window.i18n && window.i18n.current) || 'ua';
  const hasPublishedSchedule = Boolean(
    scheduleData &&
    scheduleData.today &&
    Array.isArray(scheduleData.today.hours) &&
    scheduleData.today.hours.length > 0 &&
    scheduleData.today.status !== 'WaitingForSchedule'
  );

  updateLocationInfo();

  if (isEmergency) {
    if (emergencyBanner) {
      setEmergencyBannerVisible(!isEmergencyBannerDismissed);
      const bTitle = emergencyBanner.querySelector('.emergency-text strong') || emergencyBanner.querySelector('strong');
      const bSub = emergencyBanner.querySelector('.emergency-text span');
      if (bTitle) {
        bTitle.textContent = lang === 'en'
          ? 'EMERGENCY SHUTDOWNS ACTIVE — DATA MAY BE INACCURATE'
          : (lang === 'ru'
            ? 'ДЕЙСТВУЮТ ЭКСТРЕННЫЕ ОТКЛЮЧЕНИЯ — ДАННЫЕ МОГУТ БЫТЬ НЕТОЧНЫМИ'
            : 'ДІЮТЬ ЕКСТРЕНІ ВІДКЛЮЧЕННЯ — ДАНІ МОЖУТЬ БУТИ НЕТОЧНИМИ');
      }
      if (bSub) {
        bSub.textContent = lang === 'en'
          ? 'Schedules are shown as published, but actual power switching may differ due to emergency grid commands.'
          : (lang === 'ru'
            ? 'Графики показаны по опубликованным данным, но фактическое время включения/отключения может отличаться.'
            : 'Графік показано за опублікованими даними, але фактичний час увімкнення та відключення може відрізнятися.');
      }
    }

    // Render dynamic DTEK-style notice block with inaccuracy warning (never claim power is off if schedule is published)
    const dtekNotice = document.getElementById('dtekOfficialNotice');
    if (dtekNotice) {
      const details = (isAddressEmergency && currentAddressOutage)
        ? currentAddressOutage
        : (systemStatus && systemStatus.emergencyDetails ? systemStatus.emergencyDetails : null);

      const reason = details
        ? (lang === 'en' ? details.reasonEn : (lang === 'ru' ? details.reasonRu : details.reasonUa))
        : (lang === 'en' ? 'Emergency shutdowns active' : (lang === 'ru' ? 'Действуют экстренные отключения' : 'Діють екстрені відключення'));
      const startTime = (details && details.startTime) || '—';
      const restore = details
        ? (lang === 'en' ? (details.estimatedRestoreEn || details.estimatedRestore) : (lang === 'ru' ? (details.estimatedRestoreRu || details.estimatedRestore) : (details.estimatedRestoreUa || details.estimatedRestore)))
        : (lang === 'en' ? 'pending grid stabilization' : (lang === 'ru' ? 'уточняется (по команде НЭК Укрэнерго)' : 'уточнюється (за командою НЕК Укренерго)'));
      const updated = (details && details.updatedAt) || '—';

      const leadEl = document.getElementById('dtekNoticeLead');
      const lReason = document.getElementById('dtekLabelReason');
      const vReason = document.getElementById('dtekValReason');
      const lStart = document.getElementById('dtekLabelStart');
      const vStart = document.getElementById('dtekValStart');
      const lRestore = document.getElementById('dtekLabelRestore');
      const vRestore = document.getElementById('dtekValRestore');
      const updEl = document.getElementById('dtekNoticeUpdated');
      const attTitle = document.getElementById('dtekAttentionTitle');
      const attText = document.getElementById('dtekAttentionText');

      if (leadEl) {
        leadEl.textContent = lang === 'en'
          ? 'Emergency shutdowns are active — schedule data may be inaccurate'
          : (lang === 'ru'
            ? 'Действуют экстренные отключения — данные графика могут быть неточными'
            : 'Діють екстрені відключення — дані графіка можуть бути неточними');
      }
      if (lReason) lReason.textContent = lang === 'en' ? 'Reason:' : 'Причина:';
      if (vReason) vReason.textContent = reason;
      if (lStart) lStart.textContent = lang === 'en' ? 'Start time –' : (lang === 'ru' ? 'Время начала –' : 'Час початку –');
      if (vStart) vStart.textContent = startTime;
      if (lRestore) lRestore.textContent = lang === 'en' ? 'Estimated restoration time –' : (lang === 'ru' ? 'Ориентировочное время восстановления –' : 'Орієнтовний час відновлення –');
      if (vRestore) vRestore.textContent = restore;
      if (updEl) updEl.textContent = lang === 'en' ? `Information updated – ${updated}` : (lang === 'ru' ? `Дата обновления информации – ${updated}` : `Дата оновлення інформації – ${updated}`);
      if (attTitle) attTitle.textContent = lang === 'en' ? 'Attention!' : (lang === 'ru' ? 'Внимание!' : 'Увага!');
      if (attText) {
        attText.textContent = lang === 'en'
          ? 'The schedule is shown from published DTEK/YASNO data, but due to emergency shutdowns actual power times may differ.'
          : (lang === 'ru'
            ? 'График отображается по опубликованным данным ДТЭК/YASNO, но из-за экстренных отключений фактическое наличие света может отличаться.'
            : 'Графік відображається за опублікованими даними ДТЕК/YASNO, але через екстрені відключення фактична наявність світла може відрізнятися.');
      }

      dtekNotice.hidden = false;
      dtekNotice.style.display = 'block';
    }

    const testStatusOverride = new URLSearchParams(window.location.search).get('testStatus');
    if (testStatusOverride !== 'on' && testStatusOverride !== 'maybe' && testStatusOverride !== 'off') {
      statusCard.className = 'current-status-card status-maybe emergency-active';
      if (countdownBlock) countdownBlock.className = 'countdown-block zone-maybe';
      statusIcon.textContent = '⚠️';
      statusTitle.textContent = window.i18n ? window.i18n.t('statusEmergencyTitle') : 'Аварійні та екстрені відключення';

      if (countdownCol) countdownCol.style.display = 'block';
      if (countdownLabel) {
        countdownLabel.textContent = window.i18n ? window.i18n.t('countdownPowerStatus') : 'Статус електропостачання:';
      }
      if (countdownTimer) {
        countdownTimer.textContent = lang === 'en'
          ? 'SCHEDULES SUSPENDED'
          : (lang === 'ru' ? 'ГРАФИКИ НЕ ДЕЙСТВУЮТ' : 'ГРАФІКИ НЕ ДІЮТЬ');
        countdownTimer.style.fontSize = '19px';
        countdownTimer.style.color = '#fbbf24';
        countdownTimer.style.whiteSpace = 'nowrap';
      }
      if (countdownSub) {
        countdownSub.classList.remove('is-blinking', 'is-inline');
        countdownSub.innerHTML = '';
        const mainSpan = document.createElement('span');
        mainSpan.className = 'cs-main';
        mainSpan.textContent = lang === 'en'
          ? 'Due to emergency outages, actual power availability may differ'
          : (lang === 'ru'
            ? 'Из-за экстренных отключений фактическое наличие света может отличаться'
            : 'Через екстрені відключення фактична наявність світла може відрізнятися');
        countdownSub.appendChild(mainSpan);

        const vStatusEmerg = (scheduleData.today && scheduleData.today.verificationStatus) || (systemStatus && systemStatus.verificationStatus) || '';
        const updEmerg = (scheduleData.today && scheduleData.today.lastUpdate) || (systemStatus && systemStatus.lastSync) || '';
        if (vStatusEmerg === 'mismatch' && updEmerg && updEmerg !== '—') {
          const badgeSpan = document.createElement('span');
          badgeSpan.className = 'cs-badge is-warn';
          badgeSpan.textContent = lang === 'en'
            ? `⚠️ DTEK & YASNO differ (${updEmerg})`
            : (lang === 'ru' ? `⚠️ Расхождение ДТЭК и YASNO (${updEmerg})` : `⚠️ Розбіжність ДТЕК і YASNO (${updEmerg})`);
          countdownSub.appendChild(badgeSpan);
        }
      }
      return;
    }

    if (countdownCol) {
      countdownCol.style.display = 'block';
    }
  } else {
    const dtekNotice = document.getElementById('dtekOfficialNotice');
    if (dtekNotice) {
      dtekNotice.hidden = true;
      dtekNotice.style.display = 'none';
    }
    setEmergencyBannerVisible(false);
    if (countdownCol) {
      countdownCol.style.display = 'block';
    }
  }

  const now = new Date();
  const currentHour = now.getHours();
  const currentMin = now.getMinutes();
  const currentSlot = scheduleData.today.hours[currentHour];

  const hours = scheduleData.today.hours;
  const isTodayUnavailable = Boolean(scheduleData.today && scheduleData.today.status === 'Unavailable');
  const isTodayMissing = !scheduleData.today
    || isTodayUnavailable
    || scheduleData.today.status === 'WaitingForSchedule'
    || hours.every(h => !h || h.status === 'neutral');

  let effectiveStatus = currentSlot.status;
  if (effectiveStatus === 'off-first') {
    effectiveStatus = currentMin < 30 ? 'off' : 'on';
  } else if (effectiveStatus === 'off-second') {
    effectiveStatus = currentMin < 30 ? 'on' : 'off';
  }
  const testStatus = new URLSearchParams(window.location.search).get('testStatus');
  if (testStatus === 'on' || testStatus === 'maybe' || testStatus === 'off') {
    effectiveStatus = testStatus;
  }

  statusCard.className = 'current-status-card';
  if (countdownBlock) countdownBlock.className = 'countdown-block';
  if (isTodayUnavailable && !testStatus) {
    statusCard.classList.add('status-maybe');
    if (countdownBlock) countdownBlock.classList.add('zone-maybe');
    statusIcon.textContent = '⚠️';
    statusTitle.textContent = lang === 'en' ? 'Data temporarily unavailable' : (lang === 'ru' ? 'Данные временно недоступны' : 'Дані тимчасово недоступні');
  } else if ((isTodayMissing || effectiveStatus === 'neutral') && !testStatus) {
    statusCard.classList.add('status-maybe');
    if (countdownBlock) countdownBlock.classList.add('zone-maybe');
    statusIcon.textContent = '❓';
    statusTitle.textContent = lang === 'en' ? 'Schedule pending' : (lang === 'ru' ? 'График ожидается' : 'Графік очікується');
  } else if (effectiveStatus === 'on') {
    statusCard.classList.add('status-on');
    if (countdownBlock) countdownBlock.classList.add('zone-on');
    statusIcon.textContent = '💡';
    statusTitle.textContent = window.i18n ? window.i18n.t('statusPowerOn') : 'Світло зараз Є';
  } else if (effectiveStatus === 'maybe') {
    statusCard.classList.add('status-maybe');
    if (countdownBlock) countdownBlock.classList.add('zone-maybe');
    statusIcon.textContent = '⚡';
    statusTitle.textContent = window.i18n ? window.i18n.t('statusPowerMaybe') : 'Можливе відключення';
  } else {
    statusCard.classList.add('status-off');
    if (countdownBlock) countdownBlock.classList.add('zone-off');
    statusIcon.textContent = '🔌';
    statusTitle.textContent = window.i18n ? window.i18n.t('statusPowerOff') : 'Світло ВІДСУТНЄ';
  }

  const getHalfSlotStatus = (slotObj, isSecondHalf) => {
    if (!slotObj) return 'on';
    if (slotObj.status === 'off-first') return isSecondHalf ? 'on' : 'off';
    if (slotObj.status === 'off-second') return isSecondHalf ? 'off' : 'on';
    return slotObj.status;
  };

  const tomorrowHours = (scheduleData.tomorrow && scheduleData.tomorrow.status !== 'WaitingForSchedule') ? scheduleData.tomorrow.hours : null;
  const maxSlotIdx = tomorrowHours ? 95 : 47;
  const curSlotIdx = currentHour * 2 + (currentMin < 30 ? 0 : 1);

  let nextTransitionSlot = null;
  let nextStatus = null;

  if (!isTodayMissing) {
    for (let sIdx = curSlotIdx + 1; sIdx <= maxSlotIdx; sIdx++) {
      const h = Math.floor(sIdx / 2);
      const isSecondHalf = (sIdx % 2) === 1;
      const slotObj = h < 24 ? hours[h] : tomorrowHours[h - 24];
      const halfStatus = getHalfSlotStatus(slotObj, isSecondHalf);
      if (halfStatus !== 'neutral' && halfStatus !== effectiveStatus) {
        nextTransitionSlot = sIdx;
        nextStatus = halfStatus;
        break;
      }
    }
  }

  if (nextTransitionSlot !== null) {
    countdownSub.classList.remove('is-blinking');
    const targetTotalHour = Math.floor(nextTransitionSlot / 2);
    const targetMin = (nextTransitionSlot % 2) * 30;
    const actionKey = nextStatus === 'off' ? 'countdownLabelToOff' : (nextStatus === 'maybe' ? 'countdownLabelToMaybe' : 'countdownLabelToOn');
    countdownLabel.textContent = window.i18n ? window.i18n.t(actionKey) : `До ${nextStatus === 'off' ? 'відключення' : 'увімкнення'}:`;

    const targetDate = new Date();
    targetDate.setHours(targetTotalHour % 24, targetMin, 0, 0);
    if (targetTotalHour >= 24) {
      targetDate.setDate(targetDate.getDate() + 1);
    }

    const diffMs = targetDate - now;
    if (diffMs > 0) {
      countdownTimer.style.fontSize = '';
      countdownTimer.style.color = '';
      countdownTimer.style.whiteSpace = '';
      const diffSec = Math.floor(diffMs / 1000);
      const hoursLeft = String(Math.floor(diffSec / 3600)).padStart(2, '0');
      const minsLeft = String(Math.floor((diffSec % 3600) / 60)).padStart(2, '0');
      const secsLeft = String(diffSec % 60).padStart(2, '0');
      renderFlipCountdown(hoursLeft, minsLeft, secsLeft);
      const timeFmt = `${String(targetTotalHour % 24).padStart(2, '0')}:${String(targetMin).padStart(2, '0')}`;
      const nextStatusKey = nextStatus === 'off' ? 'countdownNextOff' : (nextStatus === 'maybe' ? 'countdownNextMaybe' : 'countdownNextOn');
      const fallbackNextName = nextStatus === 'off' ? 'відключення світла (червона зона)' : (nextStatus === 'maybe' ? 'можливе відключення (жовта зона)' : 'увімкнення світла (зелена зона)');
      const stName = window.i18n ? (window.i18n.t(nextStatusKey) || getStatusName(nextStatus).toLowerCase()) : fallbackNextName;
      const badgeCls = nextStatus === 'off' ? 'is-off' : (nextStatus === 'maybe' ? 'is-warn' : 'is-ok');
      const lang = (window.i18n && window.i18n.current) || 'uk';
      const leadBefore = lang === 'en' ? 'At ' : (lang === 'ru' ? 'В ' : 'О ');
      const leadAfter = lang === 'en' ? ' expected' : (lang === 'ru' ? ' ожидается' : ' очікується');
      countdownSub.classList.add('is-inline');
      countdownSub.innerHTML = '';
      const mainSpan = document.createElement('span');
      mainSpan.className = 'cs-main';
      mainSpan.appendChild(document.createTextNode(leadBefore));
      const tSpan = document.createElement('span');
      tSpan.className = 'cs-time';
      tSpan.textContent = timeFmt;
      mainSpan.appendChild(tSpan);
      mainSpan.appendChild(document.createTextNode(leadAfter));
      countdownSub.appendChild(mainSpan);
      const badgeSpan = document.createElement('span');
      badgeSpan.className = `cs-badge ${badgeCls}`;
      badgeSpan.textContent = stName;
      countdownSub.appendChild(badgeSpan);
    }
  } else if (isTodayUnavailable) {
    const lang = (window.i18n && window.i18n.current) || 'uk';
    countdownSub.classList.remove('is-blinking', 'is-inline');
    countdownLabel.textContent = window.i18n ? window.i18n.t('countdownPowerStatus') : 'Статус електропостачання:';
    countdownTimer.textContent = window.i18n ? window.i18n.t('countdownUnavailable') : 'ДАНІ НЕДОСТУПНІ';
    countdownTimer.style.fontSize = '22px';
    countdownTimer.style.color = '#fbbf24';
    countdownSub.textContent = window.i18n
      ? window.i18n.t('countdownUnavailableSub')
      : (lang === 'ru' ? 'Сервис ДТЭК/YASNO временно не отвечает (возможны техработы)' : 'Сервіс ДТЕК/YASNO тимчасово не відповідає (можливі техроботи)');
  } else if (isTodayMissing) {
    const lang = (window.i18n && window.i18n.current) || 'uk';
    countdownSub.classList.remove('is-inline');
    countdownLabel.textContent = lang === 'en'
      ? 'Waiting for new schedule:'
      : (lang === 'ru' ? 'Ожидаем новый график:' : 'Очікуємо новий графік:');
    countdownTimer.style.fontSize = '';
    countdownTimer.style.color = '';
    renderFlipCountdown('00', '00', '00');
    countdownSub.textContent = lang === 'en'
      ? 'Schedule for the new day is not published yet'
      : (lang === 'ru' ? 'График на новые сутки ещё не опубликован' : 'Графік на нову добу ще не опубліковано');
    countdownSub.classList.add('is-blinking');
  } else {
    const hasOutagesToday = hours.some(h => h && h.status !== 'on' && h.status !== 'neutral');
    const isTomorrowWaiting = !scheduleData.tomorrow || scheduleData.tomorrow.status === 'WaitingForSchedule';
    const otherGroupsWithOutages = scheduleData.todayMatrix
      ? Object.entries(scheduleData.todayMatrix).filter(([g, arr]) => g !== currentGroup && Array.isArray(arr) && arr.some(st => st === 'off' || st === 'off-first' || st === 'off-second' || st === 'maybe')).length
      : 0;
    const vStatusToday = (scheduleData.today && scheduleData.today.verificationStatus) || (systemStatus && systemStatus.verificationStatus) || '';
    const isStaleToday = Boolean(
      vStatusToday === 'mismatch'
      || vStatusToday === 'unavailable'
      || (vStatusToday !== 'verified' && ((scheduleData.today && scheduleData.today.isDataStale) || (systemStatus && systemStatus.isDataStale)))
    );
    const renderNoOutagesSub = () => {
      const grp = currentGroup || (scheduleData.today && scheduleData.today.group) || '—';
      let baseText = '';
      if (otherGroupsWithOutages > 0) {
        const tpl = window.i18n ? window.i18n.t('countdownNoOutagesOthersSub') : 'Підгрупа {group}: чисто • графіки у {count} ін. групах';
        baseText = tpl.replace('{group}', grp).replace('{count}', String(otherGroupsWithOutages));
      } else {
        baseText = window.i18n ? window.i18n.t('countdownNoOutagesAllSub') : 'За даними ДТЕК, графіки на сьогодні не застосовуються';
      }
      const upd = (scheduleData.today && scheduleData.today.lastUpdate) || (systemStatus && systemStatus.lastSync) || '';
      const lang = (window.i18n && window.i18n.current) || 'uk';
      let badgeText = '';
      let badgeCls = 'is-ok';
      if (vStatusToday === 'verified') {
        badgeText = lang === 'en'
          ? `✓ Verified by DTEK + YASNO (${upd})`
          : (lang === 'ru' ? `✓ Подтверждено ДТЭК + YASNO (${upd})` : `✓ Підтверджено ДТЕК + YASNO (${upd})`);
      } else if (vStatusToday === 'mismatch') {
        badgeCls = 'is-warn';
        badgeText = lang === 'en'
          ? `⚠️ DTEK & YASNO differ — newer shown (${upd})`
          : (lang === 'ru' ? `⚠️ Расхождение ДТЭК и YASNO (${upd})` : `⚠️ Розбіжність ДТЕК і YASNO (${upd})`);
      } else if (isStaleToday && upd && upd !== '—') {
        badgeCls = 'is-warn';
        badgeText = lang === 'en'
          ? `⚠️ Updated ${upd} — possible delay`
          : (lang === 'ru' ? `⚠️ Обновлено в ${upd} — возможна задержка ДТЭК` : `⚠️ Оновлено о ${upd} — можлива затримка ДТЕК`);
      }
      countdownSub.innerHTML = '';
      const mainSpan = document.createElement('span');
      mainSpan.className = 'cs-main';
      mainSpan.textContent = baseText;
      countdownSub.appendChild(mainSpan);
      if (badgeText) {
        const badgeSpan = document.createElement('span');
        badgeSpan.className = `cs-badge ${badgeCls}`;
        badgeSpan.textContent = badgeText;
        countdownSub.appendChild(badgeSpan);
      }
    };
    if (effectiveStatus === 'on' && !hasOutagesToday && (!isTomorrowWaiting || (scheduleData.today && scheduleData.today.status === 'NoOutages'))) {
      countdownSub.classList.remove('is-blinking', 'is-inline');
      countdownLabel.textContent = window.i18n ? window.i18n.t('countdownPowerStatus') : 'Статус електропостачання:';
      countdownTimer.textContent = window.i18n ? window.i18n.t('countdown247') : 'БЕЗ ВІДКЛЮЧЕНЬ СЬОГОДНІ';
      countdownTimer.style.fontSize = '19px';
      countdownTimer.style.color = isStaleToday ? '#fbbf24' : '#34d399';
      countdownTimer.style.whiteSpace = 'nowrap';
      renderNoOutagesSub();
    } else {
      const midnight = new Date(now);
      midnight.setHours(24, 0, 0, 0);
      countdownSub.classList.remove('is-inline');
      const diffMs = midnight - now;
      if (diffMs > 0) {
        const diffSec = Math.floor(diffMs / 1000);
        const hLeft = String(Math.floor(diffSec / 3600)).padStart(2, '0');
        const mLeft = String(Math.floor((diffSec % 3600) / 60)).padStart(2, '0');
        const sLeft = String(diffSec % 60).padStart(2, '0');
        const lang = (window.i18n && window.i18n.current) || 'uk';
        if (effectiveStatus === 'on') {
          countdownLabel.textContent = lang === 'en'
            ? 'Until end of day (00:00):'
            : (lang === 'ru' ? 'До конца текущих суток (00:00):' : 'До кінця поточної доби (00:00):');
        } else {
          countdownLabel.textContent = window.i18n ? window.i18n.t('countdownLabelToOn') : 'До увімкнення світла:';
        }
        countdownTimer.style.fontSize = '';
        countdownTimer.style.color = '';
        renderFlipCountdown(hLeft, mLeft, sLeft);
        countdownSub.textContent = lang === 'en'
          ? "Until midnight (00:00) — tomorrow's schedule pending"
          : (lang === 'ru'
            ? 'До обновления суток (00:00) — график на завтра ещё ожидается'
            : 'До оновлення доби (00:00) — графік на завтра ще очікується');
        countdownSub.classList.add('is-blinking');
      } else {
        const lang = (window.i18n && window.i18n.current) || 'uk';
        countdownLabel.textContent = lang === 'en'
          ? 'Waiting for new schedule:'
          : (lang === 'ru' ? 'Ожидаем новый график:' : 'Очікуємо новий графік:');
        countdownTimer.style.fontSize = '';
        countdownTimer.style.color = '';
        renderFlipCountdown('00', '00', '00');
        countdownSub.textContent = lang === 'en'
          ? 'Schedule for the new day is not published yet'
          : (lang === 'ru' ? 'График на новые сутки ещё не опубликован' : 'Графік на нову добу ще не опубліковано');
        countdownSub.classList.add('is-blinking');
      }
    }
  }
}

let lastCountdownDay = new Date().getDate();
let midnightPollCounter = 0;

function startCountdownLoop() {
  if (countdownInterval) clearInterval(countdownInterval);
  lastCountdownDay = new Date().getDate();
  countdownInterval = setInterval(() => {
    const nowDay = new Date().getDate();
    if (nowDay !== lastCountdownDay) {
      lastCountdownDay = nowDay;
      hasAutoScrolledTimeline = false;
      hasAutoScrolledMatrix = false;
      if (typeof fetchSchedule === 'function') fetchSchedule();
    } else if (scheduleData && scheduleData.today && (scheduleData.today.status === 'WaitingForSchedule' || (scheduleData.today.hours && scheduleData.today.hours.every(h => !h || h.status === 'neutral')))) {
      midnightPollCounter++;
      if (midnightPollCounter >= 60) {
        midnightPollCounter = 0;
        if (typeof fetchSchedule === 'function') fetchSchedule();
      }
    }
    updateLiveStatusCard();
    updateTimelineNeedle();
  }, 1000);
}

// Event Listeners
providerSelect.addEventListener('change', (e) => {
  currentProvider = e.target.value;
  localStorage.setItem(CACHE_KEY_PROVIDER, currentProvider);
  notifyCacheSaved();
  fetchSchedule();
});

tabToday.addEventListener('click', () => {
  tabToday.classList.add('active');
  tabTomorrow.classList.remove('active');
  currentDayView = 'today';
  renderActiveSchedule();
  renderFullMatrixTable();
});

tabTomorrow.addEventListener('click', () => {
  tabTomorrow.classList.add('active');
  tabToday.classList.remove('active');
  currentDayView = 'tomorrow';
  renderActiveSchedule();
  renderFullMatrixTable();
});

btnManualRefresh.addEventListener('click', async () => {
  try {
    if (liveDtekStatusText) liveDtekStatusText.textContent = 'Синхронізація з ДТЕК Дніпро...';
    await fetch('/api/sync-live', { method: 'POST' });
    await loadProviders();
    await fetchSchedule();
    await fetchSystemStatus();
  } catch (e) {
    console.error(e);
  }
});

window.selectSubgroupExternal = function(group) {
  if (!allSubgroups.includes(group)) return;
  currentGroup = group;
  window.currentGroup = group;
  localStorage.setItem(CACHE_KEY_GROUP, currentGroup);
  updateGroupSelectionVisibility();
  notifyCacheSaved();
  updateActiveAddressChip();
  document.querySelectorAll('.subgroup-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.group === group);
  });
  fetchSchedule();
};

// Search Logic (Strict 2-step: select street from list -> select house from list -> result)
let searchRequestSeq = 0;
let selectedStreetObj = null;
let selectedHouseObj = null;
const streetErrorTip = document.getElementById('streetErrorTip');
const buildingErrorTip = document.getElementById('buildingErrorTip');

function clearFieldErrors() {
  if (streetErrorTip) { streetErrorTip.hidden = true; streetErrorTip.style.display = 'none'; }
  if (buildingErrorTip) { buildingErrorTip.hidden = true; buildingErrorTip.style.display = 'none'; }
  if (addressSearch) addressSearch.classList.remove('input-error');
  if (buildingInput) buildingInput.classList.remove('input-error');
}

function showFieldError(tipEl, inputEl, msg) {
  if (tipEl) {
    tipEl.textContent = msg;
    tipEl.hidden = false;
    tipEl.style.display = 'block';
  }
  if (inputEl) inputEl.classList.add('input-error');
}

function syncBuildingInputLock() {
  if (!buildingInput) return;
  buildingInput.disabled = !selectedStreetObj;
}
syncBuildingInputLock();

async function fetchStreetSuggestions() {
  const streetQuery = addressSearch.value.trim();
  const selectedCity = citySelect ? citySelect.value : 'Дніпро';
  const lang = (window.i18n && window.i18n.current) || 'ua';
  clearSearch.style.display = streetQuery ? 'block' : 'none';
  clearFieldErrors();

  if (streetQuery.length < 2) {
    searchRequestSeq++;
    searchResults.style.display = 'none';
    return;
  }

  const reqId = ++searchRequestSeq;
  try {
    const res = await fetch(`/api/address/streets?q=${encodeURIComponent(streetQuery)}&city=${encodeURIComponent(selectedCity)}`);
    const data = await res.json();
    if (reqId !== searchRequestSeq) return;

    const streets = Array.isArray(data.streets) ? data.streets : [];
    if (streets.length === 0) {
      const notFoundMsg = lang === 'en'
        ? 'Street not found in this city.'
        : (lang === 'ru' ? 'Улица не найдена в выбранном городе.' : 'Вулицю не знайдено в обраному місті.');
      searchResults.innerHTML = `<div style="padding:10px 14px; font-size:12px; color:#94a3b8;">${notFoundMsg}</div>`;
      searchResults.style.display = 'block';
      return;
    }

    searchResults.innerHTML = '';
    const pickHint = lang === 'en' ? 'Click to select street, then choose house #' : (lang === 'ru' ? 'Нажмите для выбора улицы' : 'Натисніть, щоб обрати вулицю');
    streets.forEach((st) => {
      const div = document.createElement('div');
      div.className = 'search-result-item';
      div.innerHTML = `
        <div style="flex:1;">
          <strong style="color:#f8fafc; font-size:13px;">${st.value}</strong>
          <div style="color:var(--brand-cyan); font-size:11px; font-weight:600; margin-top:2px;">${st.city} • ${pickHint}</div>
        </div>
      `;
      div.addEventListener('click', () => {
        selectedStreetObj = st;
        selectedHouseObj = null;
        addressSearch.value = st.value;
        buildingInput.value = '';
        syncBuildingInputLock();
        clearFieldErrors();
        searchResults.style.display = 'none';
        buildingInput.focus();
      });
      searchResults.appendChild(div);
    });
    searchResults.style.display = 'block';
  } catch (err) {
    console.error(err);
  }
}

async function fetchHouseSuggestions(houseQuery) {
  if (!selectedStreetObj) return;
  const q = String(houseQuery || '').trim();
  if (!q) {
    searchResults.style.display = 'none';
    return;
  }
  const lang = (window.i18n && window.i18n.current) || 'ua';
  const reqId = ++searchRequestSeq;

  try {
    const res = await fetch(`/api/address/houses?cityId=${encodeURIComponent(selectedStreetObj.cityId || '')}&streetId=${encodeURIComponent(selectedStreetObj.id)}&city=${encodeURIComponent(selectedStreetObj.city || '')}&q=${encodeURIComponent(q)}`);
    const data = await res.json();
    if (reqId !== searchRequestSeq) return;

    const houses = (Array.isArray(data.houses) ? data.houses : []).slice(0, 8);
    if (houses.length === 0) {
      const notFoundMsg = lang === 'en'
        ? 'No matching house numbers found on this street.'
        : (lang === 'ru' ? 'Подходящие номера домов на этой улице не найдены.' : 'Відповідні номери будинків на цій вулиці не знайдено.');
      searchResults.innerHTML = `<div style="padding:10px 14px; font-size:12px; color:#94a3b8;">${notFoundMsg}</div>`;
      searchResults.style.display = 'block';
      return;
    }

    const confirmHint = lang === 'en'
      ? 'Click to confirm address'
      : (lang === 'ru' ? 'Нажмите для подтверждения' : 'Натисніть для підтвердження');
    searchResults.innerHTML = '';
    houses.forEach((h) => {
      const div = document.createElement('div');
      div.className = 'search-result-item';
      div.innerHTML = `
        <div style="flex:1;">
          <strong style="color:#f8fafc; font-size:13px;">${selectedStreetObj.value}, ${lang === 'en' ? 'bld.' : (lang === 'ru' ? 'д.' : 'буд.')} ${h.value}</strong>
          <div style="color:var(--brand-cyan); font-size:11px; font-weight:600; margin-top:2px;">${selectedStreetObj.city} • ${confirmHint}</div>
        </div>
      `;
      div.addEventListener('click', () => {
        selectedHouseObj = h;
        buildingInput.value = h.value;
        clearFieldErrors();
        resolveSelectedAddressGroup();
      });
      searchResults.appendChild(div);
    });
    searchResults.style.display = 'block';
  } catch (err) {
    console.error(err);
  }
}

async function resolveSelectedAddressGroup() {
  if (!selectedStreetObj || !selectedHouseObj) return;
  const reqId = ++searchRequestSeq;
  try {
    const res = await fetch(`/api/address/group?cityId=${encodeURIComponent(selectedStreetObj.cityId || '')}&streetId=${encodeURIComponent(selectedStreetObj.id)}&houseId=${encodeURIComponent(selectedHouseObj.id)}&street=${encodeURIComponent(selectedStreetObj.value)}&house=${encodeURIComponent(selectedHouseObj.value)}&city=${encodeURIComponent(selectedStreetObj.city || '')}`);
    const data = await res.json();
    if (reqId !== searchRequestSeq) return;
    if (data && data.result) {
      applyAddressSelection(data.result, selectedHouseObj.value);
    }
  } catch (err) {
    console.error(err);
  }
}

async function submitAddressSearch() {
  const lang = (window.i18n && window.i18n.current) || 'ua';
  clearFieldErrors();
  const streetVal = addressSearch.value.trim();
  const bldVal = buildingInput.value.trim();

  if (!streetVal) {
    const msg = lang === 'en' ? 'Please fill in this field' : (lang === 'ru' ? 'Заполните это поле' : 'Заповніть це поле');
    showFieldError(streetErrorTip, addressSearch, msg);
    return;
  }
  if (!selectedStreetObj) {
    const msg = lang === 'en' ? 'Select a street from the list' : (lang === 'ru' ? 'Выберите улицу из списка' : 'Оберіть вулицю зі списку');
    showFieldError(streetErrorTip, addressSearch, msg);
    fetchStreetSuggestions();
    return;
  }
  if (!bldVal) {
    const msg = lang === 'en' ? 'Please fill in this field' : (lang === 'ru' ? 'Заполните это поле' : 'Заповніть це поле');
    showFieldError(buildingErrorTip, buildingInput, msg);
    return;
  }
  if (!selectedHouseObj) {
    try {
      const res = await fetch(`/api/address/houses?cityId=${encodeURIComponent(selectedStreetObj.cityId || '')}&streetId=${encodeURIComponent(selectedStreetObj.id)}&city=${encodeURIComponent(selectedStreetObj.city || '')}&q=${encodeURIComponent(bldVal)}`);
      const data = await res.json();
      const houses = Array.isArray(data.houses) ? data.houses : [];
      const exact = houses.find(h => String(h.value || '').trim().toLowerCase() === bldVal.toLowerCase());
      if (exact) {
        selectedHouseObj = exact;
        buildingInput.value = exact.value;
        resolveSelectedAddressGroup();
        return;
      }
    } catch {}
    const msg = lang === 'en' ? 'Select a house from the list' : (lang === 'ru' ? 'Выберите дом из списка' : 'Оберіть будинок зі списку');
    showFieldError(buildingErrorTip, buildingInput, msg);
    fetchHouseSuggestions(bldVal);
    return;
  }
  resolveSelectedAddressGroup();
}

function applyAddressSelection(item, buildingVal) {
  isEmergencyBannerDismissed = false;
  currentGroup = item.group;
  window.currentGroup = currentGroup;
  savedStreet = item.street;
  savedBuilding = buildingVal || (buildingInput.value.trim());

  if (item.outage && item.outage.hasOutage) {
    currentAddressOutage = item.outage;
    window.currentAddressOutage = item.outage;
    localStorage.setItem('kray_address_outage', JSON.stringify(item.outage));
  } else {
    currentAddressOutage = null;
    window.currentAddressOutage = null;
    localStorage.removeItem('kray_address_outage');
  }

  if (citySelect && item.city) {
    if (item.city.includes('Кривий Ріг')) citySelect.value = 'Кривий Ріг';
    else if (item.city.includes('Дніпро')) citySelect.value = 'Дніпро';
    else if (item.city.includes("Кам'янське")) citySelect.value = "Кам'янське";
    else if (item.city.includes('Павлоград')) citySelect.value = 'Павлоград';
    currentCity = citySelect.value;
    localStorage.setItem(CACHE_KEY_CITY, currentCity);
  }

  localStorage.setItem(CACHE_KEY_GROUP, currentGroup);
  localStorage.setItem(CACHE_KEY_STREET, savedStreet);
  localStorage.setItem(CACHE_KEY_BUILDING, savedBuilding);
  updateGroupSelectionVisibility();
  notifyCacheSaved();

  updateActiveAddressChip();
  renderSubgroupButtons();
  searchResults.style.display = 'none';
  addressSearch.value = item.street;
  updateLocationInfo();
  updateLiveStatusCard();
  renderActiveSchedule();
  renderFullMatrixTable();
  fetchSchedule();
  if (window.flyMapToAddress) {
    window.flyMapToAddress(savedStreet, currentGroup);
  }
}

if (citySelect) {
  citySelect.addEventListener('change', () => {
    currentCity = citySelect.value;
    localStorage.setItem(CACHE_KEY_CITY, currentCity);
    searchRequestSeq++;
    selectedStreetObj = null;
    selectedHouseObj = null;
    addressSearch.value = '';
    buildingInput.value = '';
    syncBuildingInputLock();
    clearSearch.style.display = 'none';
    searchResults.style.display = 'none';
    clearFieldErrors();
    currentGroup = '';
    window.currentGroup = '';
    savedStreet = '';
    savedBuilding = '';
    currentAddressOutage = null;
    window.currentAddressOutage = null;
    localStorage.removeItem('kray_address_outage');
    localStorage.removeItem(CACHE_KEY_GROUP);
    localStorage.removeItem(CACHE_KEY_STREET);
    localStorage.removeItem(CACHE_KEY_BUILDING);
    renderSubgroupButtons();
    updateGroupSelectionVisibility();
    updateActiveAddressChip();
    updateLocationInfo();
    updateLiveStatusCard();
    notifyCacheSaved();
  });
}

let searchTimeout = null;
addressSearch.addEventListener('input', () => {
  selectedStreetObj = null;
  selectedHouseObj = null;
  buildingInput.value = '';
  syncBuildingInputLock();
  clearTimeout(searchTimeout);
  searchTimeout = setTimeout(fetchStreetSuggestions, 220);
});

buildingInput.addEventListener('focus', () => {
  if (selectedStreetObj) {
    fetchHouseSuggestions(buildingInput.value.trim());
  }
});

buildingInput.addEventListener('input', () => {
  if (!selectedStreetObj) return;
  selectedHouseObj = null;
  clearFieldErrors();
  clearTimeout(searchTimeout);
  searchTimeout = setTimeout(() => fetchHouseSuggestions(buildingInput.value.trim()), 200);
});

btnFindAddress.addEventListener('click', (e) => {
  e.preventDefault();
  submitAddressSearch();
});

clearSearch.addEventListener('click', () => {
  selectedStreetObj = null;
  selectedHouseObj = null;
  addressSearch.value = '';
  buildingInput.value = '';
  syncBuildingInputLock();
  clearSearch.style.display = 'none';
  searchResults.style.display = 'none';
  clearFieldErrors();
  addressSearch.focus();
});

btnRemoveSavedAddress.addEventListener('click', () => {
  selectedStreetObj = null;
  selectedHouseObj = null;
  savedStreet = '';
  savedBuilding = '';
  addressSearch.value = '';
  buildingInput.value = '';
  syncBuildingInputLock();
  clearFieldErrors();
  clearSearch.style.display = 'none';
  currentAddressOutage = null;
  window.currentAddressOutage = null;
  localStorage.removeItem('kray_address_outage');
  localStorage.removeItem(CACHE_KEY_STREET);
  localStorage.removeItem(CACHE_KEY_BUILDING);
  updateActiveAddressChip();
  updateLocationInfo();
  updateLiveStatusCard();
  renderActiveSchedule();
  renderFullMatrixTable();
  notifyCacheSaved();
});

document.addEventListener('click', (e) => {
  if (!addressSearch.contains(e.target) && !buildingInput.contains(e.target) && !searchResults.contains(e.target) && !btnFindAddress.contains(e.target)) {
    searchResults.style.display = 'none';
  }
});

window.onLanguageChange = function(lang, dict) {
  updateLocationInfo();
  loadProviders();
  renderDates();
  renderActiveSchedule();
  renderFullMatrixTable();
  updateLiveStatusCard();
  updateActiveAddressChip();
  if (window.refreshDniproMap) window.refreshDniproMap();
};

// Periodic Auto-refresh every 30s
setInterval(() => {
  fetchSchedule();
  fetchSystemStatus();
}, 30000);

// Emergency Toggle Button in Footer
const btnFooterToggleEmergency = document.getElementById('btnFooterToggleEmergency');
if (btnFooterToggleEmergency) {
  btnFooterToggleEmergency.addEventListener('click', async () => {
    try {
      const res = await fetch('/api/toggle-mode', { method: 'POST' });
      const data = await res.json();
      if (data && data.success) {
        if (!systemStatus) systemStatus = {};
        systemStatus.mode = data.mode;
        systemStatus.emergencyStartedAt = data.emergencyStartedAt || null;
        systemStatus.emergencyEndedAt = data.emergencyEndedAt || null;
        window.systemStatus = systemStatus;
        await fetchSystemStatus();
        updateLocationInfo();
        updateLiveStatusCard();
        renderActiveSchedule();
        renderFullMatrixTable();
        if (window.refreshDniproMap) window.refreshDniproMap();
      }
    } catch (e) {
      console.error('Failed to toggle emergency mode:', e);
    }
  });
}

// Scroll to Top Button (Smooth RAF Scroll - Matching Main Landing Page)
const scrollToTopBtn = document.getElementById('scrollToTopBtn');
if (scrollToTopBtn) {
  let isTicking = false;
  window.addEventListener('scroll', () => {
    if (!isTicking) {
      window.requestAnimationFrame(() => {
        if (window.scrollY > 350) {
          scrollToTopBtn.classList.add('visible');
        } else {
          scrollToTopBtn.classList.remove('visible');
        }
        isTicking = false;
      });
      isTicking = true;
    }
  }, { passive: true });

  const easeInOutQuad = (t, b, c, d) => {
    t /= d / 2;
    if (t < 1) return (c / 2) * t * t + b;
    t--;
    return (-c / 2) * (t * (t - 2) - 1) + b;
  };

  const smoothScrollToTop = () => {
    const duration = 650;
    const start = window.scrollY || window.pageYOffset || document.documentElement.scrollTop;
    if (start <= 0) return;
    const startTime = performance.now();

    const animateScroll = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = easeInOutQuad(elapsed, start, -start, duration);
      window.scrollTo(0, progress);

      if (elapsed < duration) {
        requestAnimationFrame(animateScroll);
      } else {
        window.scrollTo(0, 0);
      }
    };

    requestAnimationFrame(animateScroll);
  };

  scrollToTopBtn.addEventListener('click', (e) => {
    e.preventDefault();
    smoothScrollToTop();
  });
}

async function loadTelegramFeed() {
  const card = document.getElementById('telegramFeedCard');
  const listEl = document.getElementById('tgFeedList');
  const titleEl = document.getElementById('tgFeedTitle');
  if (!card || !listEl) return;

  const lang = window.i18n ? window.i18n.current : 'ua';
  if (titleEl) {
    titleEl.textContent =
      lang === 'ru'
        ? 'Оперативные сводки из Telegram'
        : lang === 'en'
          ? 'Live Telegram Outage Updates'
          : 'Оперативні зведення з Telegram';
  }
  const readMoreLabel =
    lang === 'ru' ? 'Читать полностью ▾' : lang === 'en' ? 'Read full ▾' : 'Читати повністю ▾';
  const collapseLabel =
    lang === 'ru' ? 'Свернуть ▴' : lang === 'en' ? 'Collapse ▴' : 'Згорнути ▴';

  try {
    const res = await fetch('/api/outages-telegram');
    if (!res.ok) return;
    const data = await res.json();
    if (!data.success || !Array.isArray(data.posts) || data.posts.length === 0) return;

    listEl.innerHTML = '';
    for (const post of data.posts) {
      const item = document.createElement('article');
      item.className = 'tg-feed-item';

      const dt = post.publishedAt ? new Date(post.publishedAt) : null;
      const timeStr =
        dt && !Number.isNaN(dt.getTime())
          ? dt.toLocaleTimeString(lang === 'en' ? 'en-GB' : 'uk-UA', {
              hour: '2-digit',
              minute: '2-digit',
              day: '2-digit',
              month: '2-digit',
            })
          : '';

      const meta = document.createElement('div');
      meta.className = 'tg-feed-meta';

      const badge = document.createElement('span');
      badge.className = 'tg-source-badge';
      badge.textContent = post.source;
      meta.appendChild(badge);

      if (post.timeHint) {
        const chip = document.createElement('span');
        chip.className = 'tg-time-chip';
        chip.textContent = `⏱ ${post.timeHint}`;
        meta.appendChild(chip);
      }

      const body = document.createElement('p');
      const isLong = post.text.length > 220 || post.text.split('\n').length > 5;
      body.className = isLong ? 'tg-feed-text is-collapsed' : 'tg-feed-text';
      body.textContent = post.text;

      const footer = document.createElement('div');
      footer.className = 'tg-feed-footer';

      const dateSpan = document.createElement('span');
      dateSpan.textContent = timeStr;
      footer.appendChild(dateSpan);

      if (isLong) {
        const toggleBtn = document.createElement('button');
        toggleBtn.type = 'button';
        toggleBtn.className = 'tg-feed-link';
        toggleBtn.textContent = readMoreLabel;
        toggleBtn.addEventListener('click', () => {
          const collapsed = body.classList.toggle('is-collapsed');
          toggleBtn.textContent = collapsed ? readMoreLabel : collapseLabel;
        });
        footer.appendChild(toggleBtn);
      }

      item.appendChild(meta);
      item.appendChild(body);
      item.appendChild(footer);
      listEl.appendChild(item);
    }

    card.style.display = 'block';
  } catch (err) {
    console.warn('Telegram feed load failed:', err);
  }
}

// Initialize
(async () => {
  if (window.i18n) {
    window.i18n.setLanguage(window.i18n.current);
  }
  updateLocationInfo();
  renderDates();
  await loadProviders();
  updateActiveAddressChip();
  await fetchSystemStatus();
  await fetchSchedule();

  if (savedStreet && savedBuilding) {
    try {
      const refreshCity = (citySelect && citySelect.value) ? citySelect.value : currentCity;
      const rRes = await fetch(`/api/search?q=${encodeURIComponent(savedStreet)}&building=${encodeURIComponent(savedBuilding)}&city=${encodeURIComponent(refreshCity)}`);
      const rData = await rRes.json();
      if (rData && rData.results && rData.results.length > 0 && rData.results[0].isLiveAddress) {
        const liveItem = rData.results[0];
        if (liveItem.group && liveItem.group !== currentGroup) {
          currentGroup = liveItem.group;
          window.currentGroup = currentGroup;
          localStorage.setItem(CACHE_KEY_GROUP, currentGroup);
          updateActiveAddressChip();
          renderSubgroupButtons();
          updateLocationInfo();
          await fetchSchedule();
        }
      }
    } catch (_) {}
  }

  loadTelegramFeed();

  const downloadMatrixBtn = document.getElementById('downloadMatrixBtn');
  if (downloadMatrixBtn) {
    downloadMatrixBtn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      downloadMatrixAsPng();
    });
  }
})();

(function initMobileMenu() {
  const bind = () => {
    const btn = document.getElementById('mobileMenuBtn');
    const nav = document.getElementById('headerNav');
    if (!btn || !nav) return;
    btn.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('is-open');
      btn.classList.toggle('is-open', isOpen);
      btn.setAttribute('aria-expanded', String(isOpen));
    });
  };
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bind);
  } else {
    bind();
  }
})();
