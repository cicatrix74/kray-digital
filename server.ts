import express from 'express';
import compression from 'compression';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';
import path from 'path';
import fs from 'fs';
import https from 'https';
import crypto from 'crypto';
import sharp from 'sharp';
import os from 'os';
import { execFile } from 'child_process';
import ffmpegPath from 'ffmpeg-static';
import { renderTimerGif } from './server/timerGif';
import { createShortLink, resolveShortLink, getShortLinkStats } from './server/shortLinks';
import { MsEdgeTTS, OUTPUT_FORMAT } from 'msedge-tts';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(compression());
app.use(express.json({ limit: '50mb' }));

const RESTRICTED_RU_PATHS = /^\/(?:ru|en)?\/?(?:karta-trevog|svitlo-dnipro|grafiki-vidkluchen-svitla-v-dnipri-ta-dnipropotrovskoi-oblasti)(?:\/|$)/i;
const RU_CRAWLER_RE = /yandex|mail\.ru_bot|sputnikbot|rambler/i;
app.use((req, res, next) => {
  if (RESTRICTED_RU_PATHS.test(req.path)) {
    const country = String(req.headers['cf-ipcountry'] || '').toUpperCase();
    const ua = String(req.headers['user-agent'] || '');
    if (country === 'RU' || RU_CRAWLER_RE.test(ua)) {
      res.setHeader('X-Robots-Tag', 'noindex, nofollow, noarchive');
      res.setHeader('Cache-Control', 'private, no-store');
      res.setHeader('Vary', 'CF-IPCountry, User-Agent');
      return res
        .status(403)
        .type('html')
        .send('<!doctype html><html lang="uk"><head><meta charset="utf-8"><meta name="robots" content="noindex,nofollow,noarchive"><title>403 Forbidden</title></head><body style="background:#0a0f1d;color:#e2e8f0;font-family:system-ui,sans-serif;display:flex;align-items:center;justify-content:center;min-height:100vh;margin:0;text-align:center;"><div><h1>403 — Доступ обмежено</h1><p>Ця сторінка недоступна у вашому регіоні.</p></div></body></html>');
    }
  }
  next();
});

// Initialize Gemini SDK with telemetry header
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

// Outage Monitoring Providers & Data
const OUTAGES_DIR = path.resolve(process.cwd(), 'public/svitlo-dnipro');
const STREETS_PATH = path.join(OUTAGES_DIR, 'data/streets-dnipro.json');
let DNIPRO_STREETS: any[] = [];
if (fs.existsSync(STREETS_PATH)) {
  try {
    DNIPRO_STREETS = JSON.parse(fs.readFileSync(STREETS_PATH, 'utf-8'));
  } catch (e) {
    console.warn('Failed to parse streets-dnipro.json');
  }
}

const PROVIDERS = [
  { 
    id: 'dtek_dnipro', 
    name: 'ДТЕК Дніпровські електромережі (Дніпро, Кривий Ріг та область)', 
    shortName: 'ДТЕК Дніпровські електромережі',
    city: 'Дніпро / Кривий Ріг', 
    liveRegion: 'dnipro', 
    officialUrl: 'https://www.dtek-dnem.com.ua'
  },
  { 
    id: 'yasno_dnipro', 
    name: 'YASNO (Дніпровські енергетичні послуги)', 
    shortName: 'YASNO Дніпро',
    city: 'Дніпропетровська обл.', 
    liveRegion: 'dnipro', 
    officialUrl: 'https://yasno.com.ua'
  },
  { 
    id: 'cek_dnipro', 
    name: 'ПрАТ ПЕЕМ «ЦЕК» (Центральна енергетична компанія)', 
    shortName: 'ПЕЕМ ЦЕК',
    city: 'Дніпро / область', 
    liveRegion: 'dnipro', 
    officialUrl: 'https://cek.dp.ua'
  }
];

const ALL_SUBGROUPS = [
  '1.1', '2.1', '3.1', '4.1', '5.1', '6.1',
  '7.1', '8.1', '9.1', '10.1', '11.1', '12.1',
  '13.1', '14.1', '15.1', '16.1', '17.1', '18.1'
];

function sortSubgroups(groups: string[]): string[] {
  return [...groups].sort((a, b) => {
    const [aMaj, aMin = 0] = a.split('.').map(Number);
    const [bMaj, bMin = 0] = b.split('.').map(Number);
    return aMaj !== bMaj ? aMaj - bMaj : aMin - bMin;
  });
}

function getActiveSubgroups(yasnoData?: any, dtekMirror?: any): string[] {
  const found = new Set<string>();
  if (dtekMirror && dtekMirror.fact && dtekMirror.fact.data) {
    for (const gpvObj of Object.values(dtekMirror.fact.data) as any[]) {
      if (gpvObj && typeof gpvObj === 'object') {
        for (const k of Object.keys(gpvObj)) {
          if (k.startsWith('GPV')) {
            found.add(k.slice(3));
          }
        }
      }
    }
  }
  if (found.size === 0 && yasnoData && typeof yasnoData === 'object') {
    for (const k of Object.keys(yasnoData)) {
      if (/^\d+\.\d+$/.test(k)) {
        found.add(k);
      }
    }
  }
  return found.size >= 6 ? sortSubgroups(Array.from(found)) : ALL_SUBGROUPS;
}

let cachedYasno: any = null;
let lastYasnoFetch = 0;

let cachedEmergencyStatus: any = null;
let lastEmergencyCheck = 0;

async function checkEmergencyStatus(): Promise<{ isEmergency: boolean; reason: string; startedAt?: string | null }> {
  const now = Date.now();
  if (cachedEmergencyStatus !== null && (now - lastEmergencyCheck < 180000)) {
    return cachedEmergencyStatus;
  }

  let isEmergency = false;
  let emergencyReason = '';
  let emergencyPostTime: string | null = null;
  let yasnoAuthoritative = false;

  // 1. Primary source: YASNO / DTEK Live API (authoritative real-time status)
  try {
    const yasno = await fetchLiveYasno();
    const sampleGroup = yasno
      ? (yasno['1.1'] || yasno['5.1'] || yasno['17.1'] || (Object.values(yasno) as any[]).find(v => v && v.today))
      : null;
    if (sampleGroup && sampleGroup.today && sampleGroup.today.status) {
      const s = sampleGroup.today.status;
      yasnoAuthoritative = true;
      if (s === 'Emergency' || s === 'EmergencyShutdowns' || s === 'EmergencyBlackout') {
        isEmergency = true;
        emergencyReason = 'YASNO/ДТЕК Live API: екстрені відключення';
        emergencyPostTime = sampleGroup.updatedOn || null;
      }
    }
  } catch (err) {}

  // 2. Fallback to @dtek_ua / @Ukrenergo feeds ONLY if YASNO Live API did not provide an authoritative status
  if (!isEmergency && !yasnoAuthoritative) {
    try {
      const urls = ['https://t.me/s/dtek_ua', 'https://t.me/s/Ukrenergo'];
      const cutoffMs = Date.now() - 6 * 60 * 60 * 1000;
      for (const u of urls) {
        const res = await fetch(u, {
          headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' }
        });
        if (res.ok) {
          const html = await res.text();
          const blocks = html.split('tgme_widget_message_wrap').slice(-20).reverse();
          for (const block of blocks) {
            const dtMatch = block.match(/datetime="([^"]+)"/i);
            const postMs = dtMatch ? new Date(dtMatch[1]).getTime() : 0;
            if (!postMs || postMs < cutoffMs) continue;

            const textMatch = block.match(/tgme_widget_message_text[^>]*>([\s\S]*?)<\/div>/i);
            if (!textMatch) continue;
            const post = textMatch[1].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').toLowerCase();
            const hasDnipro = post.includes('дніпро') || post.includes('днепр') || post.includes('дніпропетров');
            if (!hasDnipro) continue;
            const isCancelled = /(?:екстрені|аварійні)\s+(?:відключення\s+)?(?:скасован|відмінен)|повернулися\s+до\s+графіків|електропостачання\s+відновлен|світло\s+повернули|аварію\s+ліквідован/.test(post);
            if (isCancelled) break;

            const sentences = post.split(/[.!?\n]+/);
            const hasDniproEmergency = sentences.some((s) => {
              if (!s.includes('дніпро') && !s.includes('днепр') && !s.includes('дніпропетров')) return false;
              if (s.includes('уникнути екстрених')) return false;
              if (!yasnoAuthoritative && /екстрені\s+відключення|аварійні\s+відключення|графіки\s+не\s+діють|введено\s+гав/.test(s)) return true;
              return /через\s+аварі|без\s+світла\s+залишил|знеструмлен|аварійні\s+відключення|екстрені\s+відключення/.test(s);
            });
            if (hasDniproEmergency) {
              isEmergency = true;
              emergencyReason = /через\s+аварі|без\s+світла\s+залишил|знеструмлен/.test(post)
                ? 'ДТЕК: аварія в енергосистемі (можливе знеструмлення в м. Дніпро)'
                : 'НЕК Укренерго / ДТЕК: екстрені (аварійні) відключення';
              emergencyPostTime = dtMatch ? dtMatch[1] : null;
              break;
            }
          }
        }
        if (isEmergency) break;
      }
    } catch (err) {
      console.warn('Emergency feed check error:', err);
    }
  }

  cachedEmergencyStatus = { isEmergency, reason: emergencyReason, startedAt: emergencyPostTime };
  lastEmergencyCheck = now;
  return cachedEmergencyStatus;
}

let cachedDtekMirror: any = null;
let lastDtekMirrorFetch = 0;

function fetchLiveDtekMirror(): Promise<any> {
  const now = Date.now();
  if (cachedDtekMirror && (now - lastDtekMirrorFetch < 60000)) {
    return Promise.resolve(cachedDtekMirror);
  }
  return new Promise((resolve) => {
    https.get('https://raw.githubusercontent.com/Baskerville42/outage-data-ua/main/data/dnipro.json', {
      headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' }
    }, (res) => {
      let raw = '';
      res.on('data', chunk => raw += chunk);
      res.on('end', () => {
        try {
          cachedDtekMirror = JSON.parse(raw);
          lastDtekMirrorFetch = now;
          resolve(cachedDtekMirror);
        } catch {
          resolve(cachedDtekMirror);
        }
      });
    }).on('error', () => resolve(cachedDtekMirror));
  });
}

function mapDtekHourStatus(val: any) {
  if (!val) return 'on';
  const v = String(val).toLowerCase();
  if (v === 'yes') return 'on';
  if (v === 'no') return 'off';
  if (v === 'first') return 'off-first';
  if (v === 'second') return 'off-second';
  if (['maybe', 'mfirst', 'msecond', 'probable'].includes(v)) return 'maybe';
  return 'on';
}

function fetchLiveYasno(): Promise<any> {
  const now = Date.now();
  if (cachedYasno && (now - lastYasnoFetch < 60000)) {
    return Promise.resolve(cachedYasno);
  }
  return new Promise((resolve) => {
    https.get('https://app.yasno.ua/api/blackout-service/public/shutdowns/regions/3/dsos/301/planned-outages', {
      headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' }
    }, (res) => {
      let raw = '';
      res.on('data', chunk => raw += chunk);
      res.on('end', () => {
        try {
          cachedYasno = JSON.parse(raw);
          lastYasnoFetch = now;
          resolve(cachedYasno);
        } catch {
          resolve(cachedYasno);
        }
      });
    }).on('error', () => resolve(cachedYasno));
  });
}

const toKyivDateStr = (d: Date) => d.toLocaleDateString('en-CA', { timeZone: 'Europe/Kyiv' });

const DTEK_STALE_THRESHOLD_MIN = 90;

function computeDataFreshness(isoStr?: string | null) {
  if (!isoStr) return { dataUpdatedAt: null, dataAgeMinutes: null, isDataStale: true };
  const ms = Date.parse(isoStr);
  if (!Number.isFinite(ms)) return { dataUpdatedAt: null, dataAgeMinutes: null, isDataStale: true };
  const ageMin = Math.max(0, Math.round((Date.now() - ms) / 60000));
  return {
    dataUpdatedAt: new Date(ms).toISOString(),
    dataAgeMinutes: ageMin,
    isDataStale: ageMin >= DTEK_STALE_THRESHOLD_MIN
  };
}

function parseDtekMirrorDay(normSubgroup: string, dateStr: string, dtekMirror?: any) {
  if (!dtekMirror || !dtekMirror.fact || !dtekMirror.fact.data) return null;
  const gpvKey = `GPV${normSubgroup}`;
  let matchedFactSlots: any = null;
  for (const [timestampStr, gpvObj] of Object.entries(dtekMirror.fact.data) as any) {
    const factDateStr = toKyivDateStr(new Date(parseInt(timestampStr, 10) * 1000));
    if (factDateStr === dateStr && gpvObj && gpvObj[gpvKey]) {
      matchedFactSlots = gpvObj[gpvKey];
      break;
    }
  }
  if (!matchedFactSlots) return null;
  const hours = [];
  for (let h = 0; h < 24; h++) {
    const val = matchedFactSlots[String(h + 1)];
    hours.push({
      hour: h,
      time: `${String(h).padStart(2, '0')}:00 - ${String((h + 1) % 24).padStart(2, '0')}:00`,
      status: mapDtekHourStatus(val)
    });
  }
  const hasAnyOutages = hours.some(h => h.status !== 'on' && h.status !== 'neutral');
  const updatedIso: string | null = dtekMirror.lastUpdated || null;
  const updatedTime = updatedIso
    ? new Date(updatedIso).toLocaleTimeString('uk-UA', { timeZone: 'Europe/Kyiv', hour: '2-digit', minute: '2-digit' })
    : '—';
  return { source: 'dtek_mirror', hours, hasAnyOutages, status: hasAnyOutages ? 'Active' : 'NoOutages', updatedIso, updatedTime, isWaiting: false };
}

function parseYasnoDay(normSubgroup: string, dateStr: string, isTomorrow: boolean, yasnoData: any) {
  const groupData = yasnoData ? yasnoData[normSubgroup] : null;
  const dayObj = groupData ? (isTomorrow ? groupData.tomorrow : groupData.today) : null;
  if (!dayObj) return null;
  const isWaiting = dayObj.status === 'WaitingForSchedule';
  const isNoOutages = dayObj.status === 'NoOutages';
  const slots = Array.isArray(dayObj.slots) ? dayObj.slots : [];
  const getHalfStatus = (min: number) => {
    for (const slot of slots) {
      if (min >= slot.start && min < slot.end) {
        if (slot.type === 'Definite') return 'off';
        if (slot.type === 'Probable') return 'maybe';
      }
    }
    return 'on';
  };
  const hours = [];
  for (let h = 0; h < 24; h++) {
    let slotStatus = isWaiting ? 'neutral' : 'on';
    if (!isWaiting && !isNoOutages && slots.length > 0) {
      const h1 = getHalfStatus(h * 60 + 15);
      const h2 = getHalfStatus(h * 60 + 45);
      if (h1 === 'off' && h2 === 'off') slotStatus = 'off';
      else if (h1 === 'off' && h2 !== 'off') slotStatus = 'off-first';
      else if (h1 !== 'off' && h2 === 'off') slotStatus = 'off-second';
      else if (h1 === 'maybe' || h2 === 'maybe') slotStatus = 'maybe';
      else slotStatus = 'on';
    }
    hours.push({
      hour: h,
      time: `${String(h).padStart(2, '0')}:00 - ${String((h + 1) % 24).padStart(2, '0')}:00`,
      status: slotStatus
    });
  }
  const hasAnyOutages = !isWaiting && hours.some(h => h.status !== 'on' && h.status !== 'neutral');
  const normStatus = isWaiting ? 'WaitingForSchedule' : (hasAnyOutages ? 'Active' : 'NoOutages');
  const updatedIso: string | null = groupData.updatedOn || null;
  const updatedTime = updatedIso
    ? new Date(updatedIso).toLocaleTimeString('uk-UA', { timeZone: 'Europe/Kyiv', hour: '2-digit', minute: '2-digit' })
    : 'Сьогодні';
  return { source: 'yasno_api', hours, hasAnyOutages, status: normStatus, updatedIso, updatedTime, isWaiting };
}

function pickNewerDay(a: any, b: any) {
  const ta = a.updatedIso ? Date.parse(a.updatedIso) : 0;
  const tb = b.updatedIso ? Date.parse(b.updatedIso) : 0;
  if (Number.isFinite(tb) && tb >= (Number.isFinite(ta) ? ta : 0)) return b;
  return a;
}

function summarizeDtekTodayOutages(yasnoData: any, dtekMirror?: any) {
  const activeGroups = getActiveSubgroups(yasnoData, dtekMirror);
  const todayStr = toKyivDateStr(new Date());
  let dtekAvail = 0;
  let yasnoAvail = 0;
  let affectedCount = 0;
  let dtekUpdatedAt: string | null = null;
  let yasnoUpdatedAt: string | null = null;
  const mismatchGroups: string[] = [];

  for (const sub of activeGroups) {
    const dDay = parseDtekMirrorDay(sub, todayStr, dtekMirror);
    const yDay = parseYasnoDay(sub, todayStr, false, yasnoData);
    if (dDay) { dtekAvail += 1; if (!dtekUpdatedAt && dDay.updatedIso) dtekUpdatedAt = dDay.updatedIso; }
    if (yDay && !yDay.isWaiting) { yasnoAvail += 1; if (!yasnoUpdatedAt && yDay.updatedIso) yasnoUpdatedAt = yDay.updatedIso; }

    let chosen = null;
    if (dDay && yDay && !yDay.isWaiting) {
      const match = dDay.hours.every((h: any, i: number) => h.status === yDay.hours[i].status);
      if (!match) mismatchGroups.push(sub);
      chosen = pickNewerDay(dDay, yDay);
    } else {
      chosen = dDay || (yDay && !yDay.isWaiting ? yDay : null);
    }
    if (chosen && chosen.hasAnyOutages) affectedCount += 1;
  }

  const sourcesAvailable: string[] = [];
  if (dtekAvail > 0) sourcesAvailable.push('dtek_mirror');
  if (yasnoAvail > 0) sourcesAvailable.push('yasno_api');
  const hasSchedule = sourcesAvailable.length > 0;

  let verificationStatus = 'unavailable';
  if (sourcesAvailable.length === 2) {
    verificationStatus = mismatchGroups.length === 0 ? 'verified' : 'mismatch';
  } else if (sourcesAvailable.length === 1) {
    verificationStatus = 'single_source';
  }

  let newestIso: string | null = null;
  const tD = dtekUpdatedAt ? Date.parse(dtekUpdatedAt) : 0;
  const tY = yasnoUpdatedAt ? Date.parse(yasnoUpdatedAt) : 0;
  if (tY && tY >= tD) newestIso = yasnoUpdatedAt;
  else if (tD) newestIso = dtekUpdatedAt;

  const fresh = computeDataFreshness(newestIso);
  const isDataStale = verificationStatus === 'unavailable'
    || verificationStatus === 'mismatch'
    || (verificationStatus === 'single_source' && fresh.isDataStale);

  return {
    hasSchedule,
    hasAnyOutages: affectedCount > 0,
    affectedCount,
    totalCount: activeGroups.length,
    sourcesAvailable,
    verificationStatus,
    mismatchGroups,
    dtekUpdatedAt,
    yasnoUpdatedAt,
    dataUpdatedAt: fresh.dataUpdatedAt,
    dataAgeMinutes: fresh.dataAgeMinutes,
    isDataStale
  };
}

function parseDaySchedule(group: string, isTomorrow: boolean, yasnoData: any, dtekMirror?: any) {
  const activeGroups = getActiveSubgroups(yasnoData, dtekMirror);
  const normSubgroup = activeGroups.includes(group) ? group : activeGroups[0] || '1.1';
  const todayStr = toKyivDateStr(new Date());
  const tomorrowStr = toKyivDateStr(new Date(Date.now() + 86400000));
  const dateStr = isTomorrow ? tomorrowStr : todayStr;

  const dDay = !isTomorrow ? parseDtekMirrorDay(normSubgroup, dateStr, dtekMirror) : null;
  const yDay = parseYasnoDay(normSubgroup, dateStr, isTomorrow, yasnoData);

  if (dDay && yDay && !yDay.isWaiting) {
    const match = dDay.hours.every((h: any, i: number) => h.status === yDay.hours[i].status);
    const chosen = pickNewerDay(dDay, yDay);
    const fresh = computeDataFreshness(chosen.updatedIso);
    return {
      provider: 'dtek_dnipro',
      group: normSubgroup,
      date: dateStr,
      isLive: true,
      liveSource: match ? 'ДТЕК Дніпро + YASNO (Підтверджено)' : 'ДТЕК / YASNO (Розбіжність — показано новіші)',
      verificationStatus: match ? 'verified' : 'mismatch',
      sourcesAvailable: ['dtek_mirror', 'yasno_api'],
      sourcesMatch: match,
      dtekUpdatedAt: dDay.updatedIso,
      yasnoUpdatedAt: yDay.updatedIso,
      status: chosen.status,
      lastUpdate: chosen.updatedTime,
      dataUpdatedAt: fresh.dataUpdatedAt,
      dataAgeMinutes: fresh.dataAgeMinutes,
      isDataStale: !match,
      hours: chosen.hours,
      updatedAt: new Date().toISOString()
    };
  }

  const single = dDay || yDay;
  if (single) {
    const fresh = computeDataFreshness(single.updatedIso);
    const isWaiting = Boolean(single.isWaiting);
    return {
      provider: 'dtek_dnipro',
      group: normSubgroup,
      date: dateStr,
      isLive: true,
      liveSource: single.source === 'yasno_api' ? 'ДТЕК Дніпро / YASNO (Пряме Live API)' : 'ДТЕК Live (Фактичний графік Дніпро)',
      verificationStatus: isWaiting ? 'waiting' : 'single_source',
      sourcesAvailable: [single.source],
      sourcesMatch: null,
      dtekUpdatedAt: dDay ? dDay.updatedIso : null,
      yasnoUpdatedAt: yDay ? yDay.updatedIso : null,
      status: single.status,
      lastUpdate: single.updatedTime,
      dataUpdatedAt: fresh.dataUpdatedAt,
      dataAgeMinutes: fresh.dataAgeMinutes,
      isDataStale: isWaiting ? false : fresh.isDataStale,
      hours: single.hours,
      updatedAt: new Date().toISOString()
    };
  }

  const hours = [];
  for (let h = 0; h < 24; h++) {
    hours.push({
      hour: h,
      time: `${String(h).padStart(2, '0')}:00 - ${String((h + 1) % 24).padStart(2, '0')}:00`,
      status: 'neutral'
    });
  }

  return {
    provider: 'dtek_dnipro',
    group: normSubgroup,
    date: dateStr,
    isLive: false,
    liveSource: isTomorrow ? 'ДТЕК Дніпро (Очікуємо графік)' : 'ДТЕК Дніпро (Дані тимчасово недоступні)',
    verificationStatus: isTomorrow ? 'waiting' : 'unavailable',
    sourcesAvailable: [],
    sourcesMatch: null,
    status: isTomorrow ? 'WaitingForSchedule' : 'Unavailable',
    lastUpdate: '—',
    dataUpdatedAt: null,
    dataAgeMinutes: null,
    isDataStale: !isTomorrow,
    hours: hours,
    updatedAt: new Date().toISOString()
  };
}

function normalizeSearchText(str: string) {
  return (str || '').toLowerCase()
    .replace(/[иіыеєэї]/g, 'i')
    .replace(/[ґг]/g, 'g')
    .replace(/[ьъ'"`’]/g, '')
    .replace(/[^a-zа-я0-9]/gi, '');
}

// Live NBU USD/UAH exchange rate (cached for 1 hour)
let usdRateCache: { rate: number; exchangedate: string; fetchedAt: number } = {
  rate: 41.5,
  exchangedate: '',
  fetchedAt: 0,
};

app.get('/api/usd-rate', async (_req, res) => {
  const now = Date.now();
  if (usdRateCache.fetchedAt && now - usdRateCache.fetchedAt < 3600_000) {
    return res.json({ success: true, rate: usdRateCache.rate, exchangedate: usdRateCache.exchangedate, cached: true });
  }
  try {
    const resp = await fetch('https://bank.gov.ua/NBUStatService/v1/statdirectory/exchange?valcode=USD&json', {
      signal: AbortSignal.timeout(5000),
    });
    if (resp.ok) {
      const data = await resp.json();
      const item = Array.isArray(data) ? data[0] : null;
      const rate = Number(item?.rate);
      if (Number.isFinite(rate) && rate > 20 && rate < 200) {
        usdRateCache = {
          rate,
          exchangedate: String(item?.exchangedate || ''),
          fetchedAt: now,
        };
      }
    }
  } catch {
    // Keep last known / fallback rate
  }
  res.json({ success: true, rate: usdRateCache.rate, exchangedate: usdRateCache.exchangedate, cached: false });
});

// Outage API Endpoints
app.get('/api/providers', (_req, res) => {
  res.json({ success: true, providers: PROVIDERS, liveSyncStatus: 'Активно (ДТЕК Дніпро / YASNO Live)' });
});

function formatKyivDateTime(isoStr?: string): string {
  const d = isoStr ? new Date(isoStr) : new Date();
  if (isNaN(d.getTime())) return '';
  const parts = new Intl.DateTimeFormat('uk-UA', {
    timeZone: 'Europe/Kyiv',
    hour: '2-digit',
    minute: '2-digit',
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour12: false
  }).formatToParts(d);
  const get = (type: string) => parts.find(p => p.type === type)?.value || '';
  return `${get('hour')}:${get('minute')} ${get('day')}.${get('month')}.${get('year')}`;
}

function computeEstimatedRestore(startIso: string | undefined, yasnoGroup: any) {
  const now = new Date();
  const nowMs = now.getTime();
  let restoreMs: number | null = null;

  if (yasnoGroup && yasnoGroup.today && Array.isArray(yasnoGroup.today.slots)) {
    const parts = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Europe/Kiev',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    }).formatToParts(now);
    const h = parseInt(parts.find(p => p.type === 'hour')?.value || '0', 10) % 24;
    const m = parseInt(parts.find(p => p.type === 'minute')?.value || '0', 10);
    const curMin = h * 60 + m;

    const activeSlot = yasnoGroup.today.slots.find((s: any) => curMin >= s.start && curMin < s.end);
    if (activeSlot && typeof activeSlot.end === 'number') {
      restoreMs = nowMs + (activeSlot.end - curMin) * 60 * 1000;
    }
  }

  if (!restoreMs || restoreMs <= nowMs + 5 * 60 * 1000) {
    const startMs = startIso ? new Date(startIso).getTime() : nowMs;
    const baseMs = Number.isNaN(startMs) ? nowMs : startMs;
    restoreMs = baseMs + 2 * 60 * 60 * 1000;
    while (restoreMs <= nowMs + 15 * 60 * 1000) {
      restoreMs += 2 * 60 * 60 * 1000;
    }
  }

  const formatted = formatKyivDateTime(new Date(restoreMs).toISOString());
  return {
    ua: `до ${formatted}`,
    ru: `до ${formatted}`,
    en: `until ${formatted}`
  };
}

const EMERGENCY_HIST_FILE = path.join(process.cwd(), '.cache', 'emergency-history.json');
let emergencyHistoryToday: { date: string; hours: number[] } = { date: '', hours: [] };
try {
  if (fs.existsSync(EMERGENCY_HIST_FILE)) {
    const saved = JSON.parse(fs.readFileSync(EMERGENCY_HIST_FILE, 'utf-8'));
    if (saved && saved.date && Array.isArray(saved.hours)) {
      emergencyHistoryToday = { date: String(saved.date), hours: saved.hours.map(Number).filter((n: number) => n >= 0 && n < 24) };
    }
  }
} catch { /* ignore */ }

function recordEmergencyHours(isEmergency: boolean, startIso: string | null) {
  const nowDate = new Date();
  const todayStr = toKyivDateStr(nowDate);
  if (emergencyHistoryToday.date !== todayStr) {
    emergencyHistoryToday = { date: todayStr, hours: [] };
  }
  if (!isEmergency) return;
  const kyivNowStr = nowDate.toLocaleString('en-GB', { timeZone: 'Europe/Kyiv', hour: '2-digit', hour12: false });
  const nowHour = Math.min(23, Math.max(0, Number(kyivNowStr) || 0));
  let startHour = nowHour;
  if (startIso) {
    const startMs = Date.parse(startIso);
    if (Number.isFinite(startMs)) {
      const startDateStr = toKyivDateStr(new Date(startMs));
      if (startDateStr < todayStr) startHour = 0;
      else if (startDateStr === todayStr) {
        const sh = Number(new Date(startMs).toLocaleString('en-GB', { timeZone: 'Europe/Kyiv', hour: '2-digit', hour12: false }));
        if (Number.isFinite(sh)) startHour = Math.min(nowHour, Math.max(0, sh));
      }
    }
  }
  let changed = false;
  for (let h = startHour; h <= nowHour; h++) {
    if (!emergencyHistoryToday.hours.includes(h)) {
      emergencyHistoryToday.hours.push(h);
      changed = true;
    }
  }
  if (changed) {
    emergencyHistoryToday.hours.sort((a, b) => a - b);
    try {
      fs.mkdirSync(path.dirname(EMERGENCY_HIST_FILE), { recursive: true });
      fs.writeFileSync(EMERGENCY_HIST_FILE, JSON.stringify(emergencyHistoryToday));
    } catch { /* ignore */ }
  }
}

let manualEmergencyMode: boolean | null = null;
let emergencyStartedAt: string | null = null;
let emergencyEndedAt: string | null = null;
let lastObservedEmergency = false;

app.get('/api/status', async (req, res) => {
  const [yasno, dtekMirror, emerg] = await Promise.all([
    fetchLiveYasno(),
    fetchLiveDtekMirror(),
    checkEmergencyStatus()
  ]);

  const dtekSummary = summarizeDtekTodayOutages(yasno, dtekMirror);
  const dtekHasOutages = dtekSummary.hasAnyOutages;

  const isEmergency = manualEmergencyMode !== null 
    ? manualEmergencyMode 
    : (emerg.isEmergency || (req.query.mode === 'emergency'));

  if (isEmergency && !lastObservedEmergency) {
    emergencyStartedAt = new Date().toISOString();
    emergencyEndedAt = null;
  } else if (!isEmergency && lastObservedEmergency) {
    emergencyEndedAt = new Date().toISOString();
  }
  lastObservedEmergency = isEmergency;

  let mode = isEmergency ? 'emergency' : 'normal';
  let modeLabel = 'Стабілізаційні відключення (за графіком ДТЕК Дніпро)';
  if (isEmergency) {
    modeLabel = emerg.reason || 'ЕКСТРЕНІ (АВАРІЙНІ) ВІДКЛЮЧЕННЯ: графіки не діють';
  } else if (!dtekSummary.hasSchedule) {
    modeLabel = 'Дані графіка тимчасово недоступні (ДТЕК Дніпро)';
  } else if (!dtekHasOutages) {
    modeLabel = 'Сьогодні без відключень (ДТЕК Дніпро)';
  } else {
    modeLabel = `Відключення за графіком (${dtekSummary.affectedCount}/${dtekSummary.totalCount} груп)`;
  }

  const reqGroup = (req.query.group as string) || '5.1';
  const yasnoGroup = yasno && yasno[reqGroup] ? yasno[reqGroup] : (yasno ? yasno['5.1'] : null);
  const updatedIso = dtekSummary.dataUpdatedAt || (dtekMirror && dtekMirror.lastUpdated) || (yasnoGroup && yasnoGroup.updatedOn) || null;
  const fresh = { dataUpdatedAt: dtekSummary.dataUpdatedAt, dataAgeMinutes: dtekSummary.dataAgeMinutes, isDataStale: dtekSummary.isDataStale };
  const updateTime = updatedIso
    ? new Date(updatedIso).toLocaleTimeString('uk-UA', { timeZone: 'Europe/Kyiv', hour: '2-digit', minute: '2-digit' })
    : '—';

  const startIso = (manualEmergencyMode === true ? emergencyStartedAt : (emerg.startedAt || emergencyStartedAt)) || (yasnoGroup && yasnoGroup.updatedOn) || (dtekMirror && dtekMirror.lastUpdated);
  recordEmergencyHours(isEmergency, startIso || null);

  const restoreTimes = isEmergency ? computeEstimatedRestore(startIso, yasnoGroup) : null;

  const emergencyDetails = isEmergency ? {
    reasonUa: 'Екстрені відключення (Аварійне без застосування графіку погодинних відключень)',
    reasonRu: 'Экстренные отключения (Аварийное без применения графика почасовых отключений)',
    reasonEn: 'Emergency shutdowns (Emergency outage without hourly schedule)',
    startTime: formatKyivDateTime(startIso),
    estimatedRestoreUa: restoreTimes!.ua,
    estimatedRestoreRu: restoreTimes!.ru,
    estimatedRestoreEn: restoreTimes!.en,
    updatedAt: formatKyivDateTime(updatedIso)
  } : null;

  res.json({
    success: true,
    mode: mode,
    modeLabel: modeLabel,
    emergencyReason: emerg.reason || 'Аварійні ремонтні роботи ДТЕК',
    emergencyDetails: emergencyDetails,
    emergencyStartedAt: isEmergency ? (startIso || null) : null,
    emergencyEndedAt: emergencyEndedAt,
    emergencyHistoryHours: emergencyHistoryToday.date === toKyivDateStr(new Date()) ? emergencyHistoryToday.hours : [],
    liveStatus: isEmergency
      ? 'Аварійні роботи (Графіки погодинних відключень не діють)'
      : (!dtekSummary.hasSchedule
        ? 'Дані тимчасово недоступні (можливі техроботи у ДТЕК)'
        : (dtekSummary.verificationStatus === 'mismatch'
          ? 'Розбіжність ДТЕК та YASNO — показано новіші дані'
          : (dtekSummary.verificationStatus === 'verified'
            ? (dtekHasOutages ? `Підтверджено ДТЕК + YASNO (${dtekSummary.affectedCount}/${dtekSummary.totalCount} груп з графіком)` : 'Підтверджено ДТЕК + YASNO (Без відключень)')
            : (dtekHasOutages ? `Одне джерело (${dtekSummary.affectedCount}/${dtekSummary.totalCount} груп з графіком)` : 'Одне джерело (Без відключень)')))),
    lastSync: updateTime,
    dataUpdatedAt: fresh.dataUpdatedAt,
    dataAgeMinutes: fresh.dataAgeMinutes,
    isDataStale: fresh.isDataStale,
    verificationStatus: dtekSummary.verificationStatus,
    sourcesAvailable: dtekSummary.sourcesAvailable,
    mismatchGroups: dtekSummary.mismatchGroups,
    dtekUpdatedAt: dtekSummary.dtekUpdatedAt,
    yasnoUpdatedAt: dtekSummary.yasnoUpdatedAt,
    groupsWithOutagesCount: dtekSummary.affectedCount,
    totalGroupsCount: dtekSummary.totalCount,
    dtekHasAnyOutagesToday: dtekHasOutages,
    region: 'Дніпропетровська область (Дніпро, Кривий Ріг, Кам\'янське, Павлоград, Нікополь)',
    activeProvidersCount: PROVIDERS.length
  });
});

app.post('/api/toggle-mode', (req, res) => {
  if (manualEmergencyMode === null) {
    manualEmergencyMode = true;
  } else {
    manualEmergencyMode = !manualEmergencyMode;
  }
  if (manualEmergencyMode) {
    emergencyStartedAt = new Date().toISOString();
    emergencyEndedAt = null;
  } else {
    emergencyEndedAt = new Date().toISOString();
  }
  lastObservedEmergency = manualEmergencyMode;
  res.json({
    success: true,
    mode: manualEmergencyMode ? 'emergency' : 'normal',
    emergencyStartedAt,
    emergencyEndedAt
  });
});

app.post('/api/sync-live', async (_req, res) => {
  cachedYasno = null;
  cachedDtekMirror = null;
  await Promise.all([fetchLiveYasno(), fetchLiveDtekMirror()]);
  res.json({ success: true, status: 'Синхронізовано з YASNO/ДТЕК Live', lastSync: new Date().toISOString() });
});

const SHEETS_WEBHOOK_URL = (process.env.SHEETS_WEBHOOK_URL || '').trim();
const LEADS_SHEETS_WEBHOOK_URL = (process.env.LEADS_SHEETS_WEBHOOK_URL || SHEETS_WEBHOOK_URL).trim();
const SHEETS_SECRET = (process.env.SHEETS_SECRET || '').trim();

async function fetchFromGoogleSheets(params: Record<string, string>): Promise<any> {
  const targetUrl = params.type === 'check_verified_lead' ? LEADS_SHEETS_WEBHOOK_URL : SHEETS_WEBHOOK_URL;
  if (!targetUrl || !SHEETS_SECRET) return null;
  try {
    const qs = new URLSearchParams({ ...params, token: SHEETS_SECRET }).toString();
    const res = await fetch(`${targetUrl}?${qs}`, { signal: AbortSignal.timeout(8000) });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

async function syncToGoogleSheets(payload: Record<string, any>): Promise<any> {
  const isLeadOrMail = payload.type === 'send_email_code' || payload.type === 'lead';
  const targetUrl = isLeadOrMail ? LEADS_SHEETS_WEBHOOK_URL : SHEETS_WEBHOOK_URL;
  if (!targetUrl) return null;
  try {
    const res = await fetch(targetUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(SHEETS_SECRET ? { ...payload, token: SHEETS_SECRET } : payload),
      signal: AbortSignal.timeout(payload.attachment ? 15000 : 8000),
    });
    if (!res.ok) return null;
    const text = await res.text();
    try {
      return JSON.parse(text);
    } catch {
      console.error('[sheets] Non-JSON response from Apps Script:', text.slice(0, 300));
      return null;
    }
  } catch {
    return null;
  }
}

const DISPOSABLE_EMAIL_DOMAINS = new Set([
  'mailinator.com', 'tempmail.com', 'yopmail.com', 'guerrillamail.com',
  '10minutemail.com', 'trashmail.com', 'sharklasers.com', 'throwawaymail.com',
  'temp-mail.org', 'getnada.com', 'dispostable.com', 'fakeinbox.com',
]);

async function checkEmailDomainDeliverable(email: string): Promise<{ ok: boolean; reason?: string }> {
  const parts = email.trim().toLowerCase().split('@');
  if (parts.length !== 2) return { ok: false, reason: 'invalid_format' };
  const [local, domain] = parts;
  if (!local || !domain || domain.length < 3 || !domain.includes('.')) {
    return { ok: false, reason: 'invalid_format' };
  }
  if (DISPOSABLE_EMAIL_DOMAINS.has(domain)) {
    return { ok: false, reason: 'disposable' };
  }
  try {
    const dohRes = await fetch(`https://dns.google/resolve?name=${encodeURIComponent(domain)}&type=MX`, {
      signal: AbortSignal.timeout(2500),
    });
    if (dohRes.ok) {
      const doh = await dohRes.json();
      if (doh?.Status === 3) return { ok: false, reason: 'no_mx' }; // NXDOMAIN
      if (Array.isArray(doh?.Answer) && doh.Answer.length > 0) return { ok: true };
      // Check A record fallback for domains without explicit MX
      const aRes = await fetch(`https://dns.google/resolve?name=${encodeURIComponent(domain)}&type=A`, {
        signal: AbortSignal.timeout(2000),
      });
      if (aRes.ok) {
        const aDoh = await aRes.json();
        if (Array.isArray(aDoh?.Answer) && aDoh.Answer.length > 0) return { ok: true };
      }
      return { ok: false, reason: 'no_mx' };
    }
  } catch {
    // Fallback to local DNS if DoH unreachable
  }
  try {
    const dns = await import('node:dns/promises');
    const mx = await Promise.race([
      dns.resolveMx(domain),
      new Promise<any[]>((_, reject) => setTimeout(() => reject(new Error('timeout')), 2500)),
    ]);
    if (Array.isArray(mx) && mx.length > 0) return { ok: true };
    return { ok: false, reason: 'no_mx' };
  } catch {
    return { ok: true }; // Don't block valid users on transient DNS timeout
  }
}

// --- Contact Verification (Email via Apps Script + Telegram/Phone via Bot) ---
const TELEGRAM_BOT_TOKEN = (process.env.TELEGRAM_BOT_TOKEN || '').trim();
let telegramBotUsername = (process.env.TELEGRAM_BOT_USERNAME || '').trim().replace(/^@/, '');
const TELEGRAM_ADMIN_CHAT_ID = (process.env.TELEGRAM_ADMIN_CHAT_ID || '').trim();

interface VerifySession {
  id: string;
  code: string;
  name: string;
  contact: string;
  contactType: 'email' | 'telegram' | 'phone';
  service: string;
  verified: boolean;
  verifiedValue?: string;
  expiresAt: number;
}

const verifySessions = new Map<string, VerifySession>();
const pendingPhoneByChat = new Map<number, string>();

async function tgApi(method: string, body: Record<string, any>): Promise<any> {
  if (!TELEGRAM_BOT_TOKEN) return null;
  try {
    const res = await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/${method}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(30000),
    });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

if (TELEGRAM_BOT_TOKEN) {
  (async () => {
    if (!telegramBotUsername) {
      const me = await tgApi('getMe', {});
      if (me?.ok && me.result?.username) {
        telegramBotUsername = String(me.result.username);
      }
    }
    let offset = 0;
    while (true) {
      const updates = await tgApi('getUpdates', { offset, timeout: 25, allowed_updates: ['message'] });
      if (updates?.ok && Array.isArray(updates.result)) {
        for (const u of updates.result) {
          offset = Math.max(offset, Number(u.update_id) + 1);
          const msg = u.message;
          if (!msg || !msg.chat?.id) continue;
          const chatId = Number(msg.chat.id);
          const text = String(msg.text || '').trim();
          console.log('[tg] message:', chatId, text || (msg.contact ? 'CONTACT' : 'OTHER'));

          if (text === '/start') {
            await tgApi('sendMessage', {
              chat_id: chatId,
              text: '👋 Вітаємо у боті KRAY DIGITAL!\nЩоб підтвердити контакт, поверніться на сайт і натисніть кнопку переходу в бот ще раз.',
            });
            continue;
          }

          if (text.startsWith('/start login_')) {
            const sid = text.replace('/start login_', '').trim();
            const row = cabinetDb.authCodes[sid];
            if (!row || row.provider !== 'telegram' || row.expiresAt < Date.now()) {
              await tgApi('sendMessage', {
                chat_id: chatId,
                text: '⏳ Термін дії посилання минув. Поверніться на сайт і спробуйте увійти ще раз.',
              });
              continue;
            }
            row.verified = true;
            row.tgUserId = String(msg.from?.id || chatId);
            row.tgUsername = msg.from?.username ? `@${msg.from.username}` : '';
            row.tgName = [msg.from?.first_name, msg.from?.last_name].filter(Boolean).join(' ').trim().slice(0, 60);
            saveCabinetDb();
            await tgApi('sendMessage', {
              chat_id: chatId,
              text: '✅ Вхід у кабінет KRAY DIGITAL підтверджено!\nПоверніться у браузер — сесія відкриється автоматично.',
            });
            continue;
          }

          if (text.startsWith('/start verify_')) {
            const sid = text.replace('/start verify_', '').trim();
            const sess = verifySessions.get(sid);
            if (!sess || sess.expiresAt < Date.now()) {
              await tgApi('sendMessage', {
                chat_id: chatId,
                text: '⏳ Термін дії коду минув. Поверніться на сайт і надішліть заявку ще раз.',
              });
              continue;
            }
            if (sess.contactType === 'telegram') {
              const uname = msg.from?.username ? `@${msg.from.username}` : `tg:${chatId}`;
              sess.verified = true;
              sess.verifiedValue = uname;
              await tgApi('sendMessage', {
                chat_id: chatId,
                text: `✅ Контакт ${uname} підтверджено!\n🔐 Ваш 4-значний код: ${sess.code}\nМожете повернутися на сайт — форма підтвердиться автоматично.`,
              });
            } else if (sess.contactType === 'phone') {
              pendingPhoneByChat.set(chatId, sid);
              await tgApi('sendMessage', {
                chat_id: chatId,
                text: '📱 Натисніть кнопку нижче, щоб підтвердити ваш реальний номер телефону:',
                reply_markup: {
                  keyboard: [[{ text: '📱 Поділитися номером телефону', request_contact: true }]],
                  resize_keyboard: true,
                  one_time_keyboard: true,
                },
              });
            }
            continue;
          }

          if (msg.contact?.phone_number) {
            const sid = pendingPhoneByChat.get(chatId);
            const sess = sid ? verifySessions.get(sid) : undefined;
            if (sess && sess.expiresAt >= Date.now()) {
              const rawPhone = String(msg.contact.phone_number).trim();
              const normPhone = rawPhone.startsWith('+') ? rawPhone : `+${rawPhone}`;
              sess.verified = true;
              sess.verifiedValue = normPhone;
              pendingPhoneByChat.delete(chatId);
              await tgApi('sendMessage', {
                chat_id: chatId,
                text: `✅ Номер ${normPhone} підтверджено!\n🔐 Ваш 4-значний код: ${sess.code}\nПоверніться на сайт — заявка відправиться автоматично.`,
                reply_markup: { remove_keyboard: true },
              });
            }
          }
        }
      } else {
        await new Promise((r) => setTimeout(r, 3000));
      }
    }
  })();
}

app.post('/api/verify/check-email', async (req, res) => {
  const email = String(req.body?.email || '').trim();
  const check = await checkEmailDomainDeliverable(email);
  return res.json({ success: check.ok, reason: check.reason || '' });
});

app.post('/api/verify/check-known', async (req, res) => {
  const contact = String(req.body?.contact || '').trim().toLowerCase();
  if (!contact) return res.json({ success: true, verified: false });
  const sheetRes = await fetchFromGoogleSheets({ type: 'check_verified_lead', contact });
  return res.json({ success: true, verified: Boolean(sheetRes && sheetRes.verified) });
});

app.post('/api/verify/start', async (req, res) => {
  const now = Date.now();
  for (const [k, v] of verifySessions.entries()) {
    if (v.expiresAt < now) verifySessions.delete(k);
  }
  const name = String(req.body?.name || '').trim().slice(0, 80);
  const contact = String(req.body?.contact || '').trim().slice(0, 120);
  const contactType = req.body?.contactType;
  const service = String(req.body?.service || '').trim().slice(0, 300);

  if (!name || !contact || !['email', 'telegram', 'phone'].includes(contactType) || !service) {
    return res.status(400).json({ success: false, error: 'Invalid fields' });
  }

  const id = `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`;
  const code = String(Math.floor(1000 + Math.random() * 9000));
  verifySessions.set(id, {
    id,
    code,
    name,
    contact,
    contactType,
    service,
    verified: false,
    expiresAt: now + 10 * 60 * 1000,
  });

  if (contactType === 'email') {
    const emailCheck = await checkEmailDomainDeliverable(contact);
    if (!emailCheck.ok) {
      verifySessions.delete(id);
      return res.status(400).json({ success: false, error: 'invalid_email_domain', reason: emailCheck.reason });
    }
    const sheetResp = await syncToGoogleSheets({
      type: 'send_email_code',
      email: contact,
      code,
      name,
    });
    if (!sheetResp || sheetResp.success === false) {
      verifySessions.delete(id);
      return res.status(502).json({ success: false, error: 'email_send_failed' });
    }
    return res.json({
      success: true,
      sessionId: id,
      mode: 'email',
      emailConfigured: Boolean(SHEETS_WEBHOOK_URL),
      dispatched: true,
    });
  }

  const botConfigured = Boolean(TELEGRAM_BOT_TOKEN && telegramBotUsername);
  const botUrl = botConfigured ? `https://t.me/${telegramBotUsername}?start=verify_${id}` : '';
  return res.json({
    success: true,
    sessionId: id,
    mode: contactType,
    botConfigured,
    botUrl,
  });
});

app.get('/api/verify/status', (req, res) => {
  const sid = String(req.query.sessionId || '');
  const sess = verifySessions.get(sid);
  if (!sess || sess.expiresAt < Date.now()) {
    return res.json({ success: false, expired: true, verified: false });
  }
  return res.json({
    success: true,
    verified: sess.verified,
    verifiedValue: sess.verifiedValue || '',
  });
});

app.post('/api/verify/confirm', async (req, res) => {
  const sid = String(req.body?.sessionId || '');
  const code = String(req.body?.code || '').trim();
  const sess = verifySessions.get(sid);
  if (!sess || sess.expiresAt < Date.now()) {
    return res.status(400).json({ success: false, error: 'expired' });
  }
  const codeMatches = code.length === 4 && code === sess.code;
  if (!sess.verified && !codeMatches) {
    return res.status(400).json({ success: false, error: 'invalid_code' });
  }

  const finalContact = sess.verifiedValue || sess.contact;
  verifySessions.delete(sid);

  await syncToGoogleSheets({
    type: 'lead',
    name: sess.name,
    contact: finalContact,
    contactType: sess.contactType,
    service: sess.service,
    verified: true,
    createdAt: new Date().toISOString(),
  });

  if (TELEGRAM_BOT_TOKEN && TELEGRAM_ADMIN_CHAT_ID) {
    await tgApi('sendMessage', {
      chat_id: TELEGRAM_ADMIN_CHAT_ID,
      text: `🆕 Підтверджена заявка KRAY DIGITAL\n👤 Ім'я: ${sess.name}\n📱 Контакт (${sess.contactType}): ${finalContact}\n📋 Проєкт: ${sess.service}`,
    });
  }

  return res.json({ success: true, verifiedContact: finalContact });
});

const ALLOWED_LEAD_EXTS = new Set(['pdf', 'png', 'jpg', 'jpeg', 'webp', 'doc', 'docx', 'xlsx', 'txt', 'zip']);

function sanitizeLeadAttachment(att: any): { name: string; mimeType: string; base64: string } | null | 'invalid' {
  if (!att) return null;
  const name = String(att.name || '').trim().slice(0, 120);
  const mimeType = String(att.mimeType || 'application/octet-stream').trim().slice(0, 100);
  const base64 = String(att.base64 || '').replace(/\s+/g, '');
  const ext = name.split('.').pop()?.toLowerCase() || '';
  if (!name || !base64 || !ALLOWED_LEAD_EXTS.has(ext)) return 'invalid';
  const buf = Buffer.from(base64, 'base64');
  if (buf.length === 0 || buf.length > 5 * 1024 * 1024) return 'invalid';
  const h = buf.subarray(0, 16);
  const ascii = h.toString('utf8');
  if (ascii.startsWith('MZ') || ascii.startsWith('\x7fELF') || ascii.startsWith('#!/')) return 'invalid';
  if (ext === 'pdf' && !ascii.startsWith('%PDF')) return 'invalid';
  if (ext === 'png' && !(h[0] === 0x89 && h[1] === 0x50 && h[2] === 0x4e && h[3] === 0x47)) return 'invalid';
  if ((ext === 'jpg' || ext === 'jpeg') && !(h[0] === 0xff && h[1] === 0xd8 && h[2] === 0xff)) return 'invalid';
  if (ext === 'webp' && !(ascii.startsWith('RIFF') && buf.subarray(8, 12).toString('utf8') === 'WEBP')) return 'invalid';
  if ((ext === 'zip' || ext === 'docx' || ext === 'xlsx') && !(h[0] === 0x50 && h[1] === 0x4b)) return 'invalid';
  return { name, mimeType, base64 };
}

app.post('/api/leads/quick', async (req, res) => {
  const name = String(req.body?.name || 'Швидка заявка').trim().slice(0, 80);
  const phone = String(req.body?.phone || '').trim().slice(0, 120);
  const service = String(req.body?.service || '').trim().slice(0, 300);
  const sourcePage = String(req.body?.sourcePage || '').trim().slice(0, 160);
  if (!phone || !service) {
    return res.status(400).json({ success: false, error: 'Missing contact or service' });
  }
  const attachment = sanitizeLeadAttachment(req.body?.attachment);
  if (attachment === 'invalid') {
    return res.status(400).json({ success: false, error: 'Invalid file attachment' });
  }
  const contactType = phone.includes('@') && phone.includes('.') && !phone.startsWith('@')
    ? 'email'
    : phone.startsWith('@')
    ? 'telegram'
    : 'phone';

  const serviceWithSource = sourcePage && !service.includes(sourcePage)
    ? `[${sourcePage}] ${service}`.slice(0, 300)
    : service;

  await syncToGoogleSheets({
    type: 'lead',
    name,
    contact: phone,
    contactType,
    service: serviceWithSource,
    verified: Boolean(req.body?.verified),
    attachment: attachment || undefined,
    createdAt: new Date().toISOString(),
  });

  if (TELEGRAM_BOT_TOKEN && TELEGRAM_ADMIN_CHAT_ID) {
    const fileLine = attachment ? `\n📎 Файл: ${attachment.name}` : '';
    const pageLine = sourcePage ? `\n📍 Сторінка: ${sourcePage}` : '';
    await tgApi('sendMessage', {
      chat_id: TELEGRAM_ADMIN_CHAT_ID,
      text: `🆕 Швидка заявка KRAY DIGITAL\n👤 Ім'я: ${name}\n📱 Контакт (${contactType}): ${phone}\n📋 Проєкт: ${service}${pageLine}${fileLine}`,
    });
  }

  return res.json({ success: true });
});

const DAILY_SCHED_FILE = path.join(process.cwd(), '.cache', 'daily-schedule-tracker.json');
let dailyScheduleTracker: { date: string; sig: string; count: number; lastChangeAt?: string } = { date: '', sig: '', count: 0, lastChangeAt: '' };
try {
  if (fs.existsSync(DAILY_SCHED_FILE)) {
    const saved = JSON.parse(fs.readFileSync(DAILY_SCHED_FILE, 'utf-8'));
    if (saved && saved.date && typeof saved.count === 'number') {
      dailyScheduleTracker = { date: String(saved.date), sig: String(saved.sig || ''), count: saved.count, lastChangeAt: String(saved.lastChangeAt || '') };
    }
  }
} catch { /* ignore */ }

app.get('/api/schedule', async (req, res) => {
  const group = (req.query.group as string) || '5.1';
  const [yasno, dtekMirror] = await Promise.all([
    fetchLiveYasno(),
    fetchLiveDtekMirror()
  ]);

  const activeGroups = getActiveSubgroups(yasno, dtekMirror);
  const todayMatrix: Record<string, string[]> = {};
  const tomorrowMatrix: Record<string, string[]> = {};

  activeGroups.forEach(sub => {
    todayMatrix[sub] = parseDaySchedule(sub, false, yasno, dtekMirror).hours.map(h => h.status);
    tomorrowMatrix[sub] = parseDaySchedule(sub, true, yasno, dtekMirror).hours.map(h => h.status);
  });

  const todayData = parseDaySchedule(group, false, yasno, dtekMirror);
  const todayStr = toKyivDateStr(new Date());
  const sortedGroups = [...activeGroups].sort((a, b) => Number(a) - Number(b));
  const hasRealMatrixData = sortedGroups.some((sub) => {
    const hrs = todayMatrix[sub];
    return Array.isArray(hrs) && hrs.some((st) => st && st !== 'neutral' && st !== 'unknown');
  });
  const matrixSig = `v2|${JSON.stringify(sortedGroups.map((sub) => [sub, todayMatrix[sub] || []]))}`;
  if (hasRealMatrixData) {
    if (dailyScheduleTracker.date !== todayStr || !String(dailyScheduleTracker.sig || '').startsWith('v2|')) {
      const sheetSaved = await fetchFromGoogleSheets({ type: 'outage', date: todayStr });
      if (sheetSaved && sheetSaved.success && sheetSaved.date === todayStr && String(sheetSaved.sig || '').startsWith('v2|')) {
        dailyScheduleTracker = { date: todayStr, sig: String(sheetSaved.sig || matrixSig), count: Number(sheetSaved.count) || 0, lastChangeAt: String(sheetSaved.lastChangeAt || '') };
      } else {
        dailyScheduleTracker = { date: todayStr, sig: matrixSig, count: 0, lastChangeAt: '' };
        void syncToGoogleSheets({ type: 'outage', date: todayStr, count: 0, sig: matrixSig, lastChangeAt: '' });
      }
      try { fs.mkdirSync(path.dirname(DAILY_SCHED_FILE), { recursive: true }); fs.writeFileSync(DAILY_SCHED_FILE, JSON.stringify(dailyScheduleTracker)); } catch {}
    } else if (dailyScheduleTracker.sig && dailyScheduleTracker.sig !== matrixSig) {
      dailyScheduleTracker.sig = matrixSig;
      dailyScheduleTracker.count += 1;
      dailyScheduleTracker.lastChangeAt = new Date().toISOString();
      try { fs.mkdirSync(path.dirname(DAILY_SCHED_FILE), { recursive: true }); fs.writeFileSync(DAILY_SCHED_FILE, JSON.stringify(dailyScheduleTracker)); } catch {}
      void syncToGoogleSheets({ type: 'outage', date: todayStr, count: dailyScheduleTracker.count, sig: matrixSig, lastChangeAt: dailyScheduleTracker.lastChangeAt });
    }
  }

  res.json({
    success: true,
    provider: 'dtek_dnipro',
    group: group,
    groups: activeGroups,
    today: todayData,
    tomorrow: parseDaySchedule(group, true, yasno, dtekMirror),
    todayMatrix: todayMatrix,
    tomorrowMatrix: tomorrowMatrix,
    scheduleChangesToday: dailyScheduleTracker.date === todayStr ? dailyScheduleTracker.count : 0,
    lastScheduleChangeAt: dailyScheduleTracker.date === todayStr ? (dailyScheduleTracker.lastChangeAt || '') : ''
  });
});

const YASNO_ADDRESS_CACHE = new Map<string, { ts: number; data: any }>();
const YASNO_CITY_MAP: Record<string, { id: number; name: string }> = {
  'дніпро': { id: 6, name: 'м. Дніпро' },
  'м. дніпро': { id: 6, name: 'м. Дніпро' },
  'кривий ріг': { id: 10, name: 'м. Кривий Ріг' },
  'м. кривий ріг': { id: 10, name: 'м. Кривий Ріг' },
  "кам'янське": { id: 8, name: 'м. Кам’янське' },
  "м. кам'янське": { id: 8, name: 'м. Кам’янське' },
  'кам’янське': { id: 8, name: 'м. Кам’янське' },
  'павлоград': { id: 15, name: 'м. Павлоград' },
  'м. павлоград': { id: 15, name: 'м. Павлоград' },
  'нікополь': { id: 12, name: 'м. Нікополь' },
  'м. нікополь': { id: 12, name: 'м. Нікополь' }
};

function fetchYasnoAddressJson(url: string, ttlMs = 10 * 60 * 1000): Promise<any> {
  const now = Date.now();
  const cached = YASNO_ADDRESS_CACHE.get(url);
  if (cached && (now - cached.ts < ttlMs)) {
    return Promise.resolve(cached.data);
  }
  return new Promise((resolve) => {
    const req = https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0' }, timeout: 4500 }, (res) => {
      if (res.statusCode && res.statusCode >= 400) {
        res.resume();
        resolve(null);
        return;
      }
      let raw = '';
      res.on('data', (chunk) => raw += chunk);
      res.on('end', () => {
        try {
          const parsed = JSON.parse(raw);
          YASNO_ADDRESS_CACHE.set(url, { ts: Date.now(), data: parsed });
          resolve(parsed);
        } catch {
          resolve(null);
        }
      });
    });
    req.on('timeout', () => {
      req.destroy();
      resolve(null);
    });
    req.on('error', () => resolve(null));
  });
}

function ruStreetToUa(str: string): string {
  return str
    .replace(/ы/g, 'и')
    .replace(/Ы/g, 'И')
    .replace(/э/g, 'е')
    .replace(/Э/g, 'Е')
    .replace(/ъ/g, "'")
    .replace(/ё/g, 'йо')
    .replace(/ская\b/gi, 'ська')
    .replace(/ский\b/gi, 'ський')
    .replace(/ское\b/gi, 'ське')
    .replace(/ая\b/gi, 'а')
    .replace(/ое\b/gi, 'е')
    .replace(/ее\b/gi, 'є');
}

function buildAddressOutageInfo(assignedGroup: string, yasno: any, dtekMirror: any) {
  const yasnoGroup = yasno && yasno[assignedGroup] ? yasno[assignedGroup] : null;
  const isGroupEmergency = manualEmergencyMode === true || (yasnoGroup && yasnoGroup.today && yasnoGroup.today.status === 'EmergencyShutdowns');
  if (!isGroupEmergency) return null;

  const startIso = (yasnoGroup && yasnoGroup.updatedOn) || (dtekMirror && dtekMirror.lastUpdated);
  const updatedIso = (dtekMirror && dtekMirror.lastUpdated) || (yasnoGroup && yasnoGroup.updatedOn);
  const restoreTimes = computeEstimatedRestore(startIso, yasnoGroup);
  return {
    hasOutage: true,
    type: 'emergency_shutdown',
    reasonUa: 'Екстрені відключення (Аварійне без застосування графіку погодинних відключень)',
    reasonRu: 'Экстренные отключения (Аварийное без применения графика почасовых отключений)',
    reasonEn: 'Emergency shutdowns (Emergency outage without hourly schedule)',
    startTime: formatKyivDateTime(startIso),
    estimatedRestore: restoreTimes.ua,
    estimatedRestoreRu: restoreTimes.ru,
    estimatedRestoreEn: restoreTimes.en,
    updatedAt: formatKyivDateTime(updatedIso),
    operator: 'ДТЕК Дніпровські електромережі',
    noticeUa: 'За даною адресою в даний момент відсутня електроенергія. Причина: Екстрені відключення. Графіки стабілізаційних відключень не діють!',
    noticeRu: 'По данному адресу в данный момент отсутствует электроэнергия. Причина: Экстренные отключения. Графіки стабилизационных отключений не действуют!',
    noticeEn: 'Power is currently cut at this address. Reason: Emergency shutdowns. Scheduled outages are suspended!'
  };
}

async function resolveYasnoCity(cityFilter: string): Promise<{ id: number; name: string }> {
  const key = (cityFilter || '').trim().toLowerCase();
  if (!key || key === 'all') return { id: 6, name: 'м. Дніпро' };
  if (YASNO_CITY_MAP[key]) return YASNO_CITY_MAP[key];

  const cleanCity = cityFilter.replace(/^(м\.|с\.|смт|сел\.?)\s*/i, '').trim();
  const data = await fetchYasnoAddressJson(
    `https://app.yasno.ua/api/blackout-service/public/shutdowns/addresses/v2/cities?regionId=3&dsoId=301&query=${encodeURIComponent(cleanCity)}`
  );
  if (Array.isArray(data) && data.length > 0) {
    const chosen = data.find((c: any) => (c.value || '').toLowerCase().includes(cleanCity.toLowerCase())) || data[0];
    return { id: chosen.id, name: chosen.value };
  }
  return { id: 6, name: 'м. Дніпро' };
}

async function searchYasnoLiveAddresses(
  rawStreet: string,
  cleanedStreet: string,
  buildingNumber: string,
  cityFilter: string,
  localFallbackStreets: any[],
  yasno: any,
  dtekMirror: any
): Promise<any[]> {
  const city = await resolveYasnoCity(cityFilter);
  const candidateQueries: string[] = [];
  const abbreviatedRaw = rawStreet
    .replace(/^(проспект|просп\.?|пр-т)\s+/i, 'просп. ')
    .replace(/^(вулиця|вул\.?|улица|ул\.?)\s+/i, 'вул. ')
    .replace(/^(провулок|пров\.?|переулок|пер\.?)\s+/i, 'пров. ')
    .replace(/^(бульвар|бул\.?)\s+/i, 'бул. ')
    .replace(/^(площа|площадь|пл\.?)\s+/i, 'пл. ')
    .trim();
  if (abbreviatedRaw && abbreviatedRaw !== cleanedStreet && abbreviatedRaw.length >= 4) {
    candidateQueries.push(abbreviatedRaw);
  }
  if (cleanedStreet.length >= 2 && !candidateQueries.includes(cleanedStreet)) {
    candidateQueries.push(cleanedStreet);
  }
  if (rawStreet && rawStreet !== cleanedStreet && rawStreet.length >= 2 && !candidateQueries.includes(rawStreet)) {
    candidateQueries.push(rawStreet);
  }

  for (const item of localFallbackStreets.slice(0, 3)) {
    const cleanLocal = (item.street || '')
      .replace(/\(.*?\)/g, '')
      .replace(/^(вул\.|вулиця|просп\.|проспект|пр-т|пров\.|провулок|бул\.|бульвар|ж\/м|шосе|пл\.|площа)\s+/i, '')
      .trim();
    if (cleanLocal && !candidateQueries.includes(cleanLocal)) {
      candidateQueries.push(cleanLocal);
    }
  }
  const translit = ruStreetToUa(cleanedStreet);
  if (translit && translit !== cleanedStreet && !candidateQueries.includes(translit)) {
    candidateQueries.push(translit);
  }

  let streets: any[] = [];
  for (const q of candidateQueries) {
    const res = await fetchYasnoAddressJson(
      `https://app.yasno.ua/api/blackout-service/public/shutdowns/addresses/v2/streets?regionId=3&dsoId=301&cityId=${city.id}&query=${encodeURIComponent(q)}`
    );
    if (Array.isArray(res) && res.length > 0) {
      streets = res;
      break;
    }
  }

  if (streets.length === 0) return [];

  const sortedStreets = [...streets].sort((a: any, b: any) => {
    const av = String(a.value || '').toLowerCase();
    const bv = String(b.value || '').toLowerCase();
    const aCorner = av.startsWith('ріг ') ? 1 : 0;
    const bCorner = bv.startsWith('ріг ') ? 1 : 0;
    if (aCorner !== bCorner) return aCorner - bCorner;
    return av.length - bv.length;
  });

  const topStreets = sortedStreets.slice(0, 8);
  const housesByStreet = await Promise.all(
    topStreets.map(async (st: any) => {
      const hUrl = `https://app.yasno.ua/api/blackout-service/public/shutdowns/addresses/v2/houses?regionId=3&dsoId=301&cityId=${city.id}&streetId=${st.id}&query=${encodeURIComponent(buildingNumber || '')}`;
      const houses = await fetchYasnoAddressJson(hUrl);
      return { street: st, houses: Array.isArray(houses) ? houses : [] };
    })
  );

  const normBld = buildingNumber.trim().toLowerCase();
  const groupTasks: { street: any; house: any }[] = [];

  for (const entry of housesByStreet) {
    if (entry.houses.length === 0) continue;
    if (normBld) {
      const sorted = [...entry.houses].sort((a: any, b: any) => {
        const av = String(a.value || '').trim().toLowerCase();
        const bv = String(b.value || '').trim().toLowerCase();
        const aExact = av === normBld ? 2 : (av.startsWith(normBld) ? 1 : 0);
        const bExact = bv === normBld ? 2 : (bv.startsWith(normBld) ? 1 : 0);
        return bExact - aExact;
      });
      const perStreetLimit = topStreets.length === 1 ? 4 : 2;
      for (const h of sorted.slice(0, perStreetLimit)) {
        if (groupTasks.length < 8) {
          groupTasks.push({ street: entry.street, house: h });
        }
      }
    } else {
      if (groupTasks.length < 6) {
        groupTasks.push({ street: entry.street, house: entry.houses[0] });
      }
    }
  }

  if (groupTasks.length === 0) return [];

  const resolved = await Promise.all(
    groupTasks.map(async ({ street, house }) => {
      const gUrl = `https://app.yasno.ua/api/blackout-service/public/shutdowns/addresses/v2/group?regionId=3&dsoId=301&cityId=${city.id}&streetId=${street.id}&houseId=${house.id}`;
      const grp = await fetchYasnoAddressJson(gUrl);
      if (!grp || grp.group === undefined || grp.subgroup === undefined) return null;
      const assignedGroup = `${grp.group}.${grp.subgroup}`;
      return {
        street: street.value,
        city: city.name,
        provider: 'dtek_dnipro',
        group: assignedGroup,
        building: buildingNumber ? `буд. ${house.value}` : '',
        matchedRange: buildingNumber ? `буд. ${house.value}` : '',
        needsBuilding: !buildingNumber,
        isLiveAddress: true,
        ranges: [],
        outage: buildAddressOutageInfo(assignedGroup, yasno, dtekMirror)
      };
    })
  );

  return deduplicateAddressResults(resolved.filter(Boolean));
}

function parseStreetCanonical(streetStr: string) {
  const s = String(streetStr || '').toLowerCase().replace(/[’'`.,]/g, ' ').replace(/\s+/g, ' ').trim();
  const typeMap: [RegExp, string][] = [
    [/^(?:вулиця|вул|улица|ул)\s+/, 'вул'],
    [/^(?:проспект|просп|пр-т|пр)\s+/, 'просп'],
    [/^(?:провулок|пров|переулок|пер)\s+/, 'пров'],
    [/^(?:бульвар|бул)\s+/, 'бул'],
    [/^(?:площа|площадь|пл)\s+/, 'пл'],
    [/^(?:шосе|шоссе)\s+/, 'шосе'],
    [/^(?:ж\/м|жм)\s+/, 'жм'],
  ];
  let type = '';
  let rest = s;
  for (const [re, canon] of typeMap) {
    if (re.test(rest)) {
      type = canon;
      rest = rest.replace(re, '').trim();
      break;
    }
  }
  const words = rest.split(/\s+/).filter(Boolean).sort();
  return { type, words, sortedKey: `${type}|${words.join(' ')}` };
}

function deduplicateAddressResults(items: any[]) {
  const out: any[] = [];
  const seenExact = new Set<string>();
  for (const item of items) {
    if (!item || !item.street) continue;
    const canon = parseStreetCanonical(item.street);
    const cityKey = String(item.city || '').toLowerCase().trim();
    const bldKey = String(item.matchedRange || item.building || '').toLowerCase().trim();
    const exactKey = `${cityKey}|${canon.sortedKey}|${bldKey}`;
    if (seenExact.has(exactKey)) continue;
    const dupSubset = out.some((kept: any) => {
      const kCity = String(kept.city || '').toLowerCase().trim();
      const kBld = String(kept.matchedRange || kept.building || '').toLowerCase().trim();
      if (kCity !== cityKey || kBld !== bldKey) return false;
      if (!item.needsBuilding && String(kept.group) !== String(item.group)) return false;
      const kCanon = parseStreetCanonical(kept.street);
      if (kCanon.type !== canon.type) return false;
      const a = kCanon.words;
      const b = canon.words;
      if (!a.length || !b.length) return false;
      return a.every(w => b.includes(w)) || b.every(w => a.includes(w));
    });
    if (dupSubset) continue;
    seenExact.add(exactKey);
    out.push(item);
  }
  return out;
}

app.get('/api/search', async (req, res) => {
  const [yasno, dtekMirror] = await Promise.all([
    fetchLiveYasno(),
    fetchLiveDtekMirror()
  ]);
  const rawStreet = ((req.query.q as string) || (req.query.street as string) || '').trim();
  const buildingNumber = ((req.query.building as string) || '').trim();
  const cityFilter = ((req.query.city as string) || '').trim();

  const streetPrefixRegex = /^(вул\.|вулиця|просп\.|проспект|пр-т|пров\.|провулок|бул\.|бульвар|ж\/м|шосе|пл\.|площа|ул\.|улица|пер\.|переулок)\s+/i;
  const cleanedStreet = rawStreet.replace(streetPrefixRegex, '').trim();
  const normQuery = normalizeSearchText(cleanedStreet);
  const queryWords = cleanedStreet.toLowerCase().split(/\s+/).map(normalizeSearchText).filter(w => w.length >= 2);

  let matches: any[] = [];

  if (normQuery.length >= 2) {
    const scoredMatches: { item: any; score: number }[] = [];

    for (const item of (DNIPRO_STREETS || [])) {
      if (cityFilter && cityFilter !== 'all') {
        const normCityItem = normalizeSearchText(item.city);
        const normCityFilter = normalizeSearchText(cityFilter);
        if (!normCityItem.includes(normCityFilter) && !normCityFilter.includes(normCityItem)) {
          continue;
        }
      }

      const rawStreetNoPrefix = (item.street || '').replace(streetPrefixRegex, '');
      const normStreet = normalizeSearchText(rawStreetNoPrefix);
      const streetWords = rawStreetNoPrefix.toLowerCase().split(/[\s\(\)\-\/]+/).map(normalizeSearchText).filter(Boolean);

      let score = 0;

      if (normStreet === normQuery) {
        score = 1000;
      } else if (normStreet.startsWith(normQuery)) {
        score = 800;
      } else if (streetWords.some(w => w.startsWith(normQuery))) {
        score = 650;
      } else if (normStreet.includes(normQuery)) {
        score = 450;
      }

      if (queryWords.length > 1) {
        const allInStreet = queryWords.every(qw => streetWords.some(sw => sw.startsWith(qw) || sw.includes(qw)));
        if (allInStreet) score = Math.max(score, 700);
      }

      if (item.alt && Array.isArray(item.alt)) {
        for (const a of item.alt) {
          const normAlt = normalizeSearchText(a);
          if (!normAlt) continue;
          const altWords = a.toLowerCase().split(/[\s\(\)\-\/]+/).map(normalizeSearchText).filter(Boolean);

          if (normAlt === normQuery) {
            score = Math.max(score, 550);
          } else if (normAlt.startsWith(normQuery)) {
            score = Math.max(score, 400);
          } else if (altWords.some(w => w.startsWith(normQuery))) {
            score = Math.max(score, 300);
          } else if (normQuery.length >= 3 && normAlt.includes(normQuery)) {
            score = Math.max(score, 150);
          }

          if (queryWords.length > 1) {
            const allInAlt = queryWords.every(qw => altWords.some(aw => aw.startsWith(qw) || aw.includes(qw)));
            if (allInAlt) score = Math.max(score, 420);
          }
        }
      }

      if (score > 0) {
        scoredMatches.push({ item, score });
      }
    }

    scoredMatches.sort((a, b) => b.score - a.score);
    const localTop = scoredMatches.slice(0, 10).map(m => m.item);

    const liveMatches = await searchYasnoLiveAddresses(
      rawStreet,
      cleanedStreet,
      buildingNumber,
      cityFilter,
      localTop,
      yasno,
      dtekMirror
    );

    if (liveMatches.length > 0) {
      matches = liveMatches;
    } else {
      const activeGroups = getActiveSubgroups(yasno, dtekMirror);
      matches = localTop.map((item: any) => {
      let assignedGroup = item.defaultGroup;
      let matchedBuildingRange = '';
      const normStreetItem = normalizeSearchText(item.street || '');
      const isMandrykivska = normStreetItem.includes('mandrik') || (item.street && item.street.includes('Мандриківська'));
      const bldNum = buildingNumber ? parseInt(buildingNumber.replace(/\D/g, ''), 10) : 0;

      if (buildingNumber && item.ranges && item.ranges.length > 0) {
        const num = parseInt(buildingNumber.replace(/\D/g, ''), 10);
        if (!isNaN(num)) {
          for (const r of item.ranges) {
            const parts = r.buildings.split('-');
            if (parts.length === 2) {
              const min = parseInt(parts[0].replace(/\D/g, ''), 10);
              const max = parseInt(parts[1].replace(/\D/g, ''), 10);
              if (num >= min && num <= max) {
                assignedGroup = r.group;
                matchedBuildingRange = r.buildings;
                break;
              }
            } else if (r.buildings.includes('+')) {
              const min = parseInt(r.buildings.replace(/\D/g, ''), 10);
              if (num >= min) {
                assignedGroup = r.group;
                matchedBuildingRange = r.buildings;
                break;
              }
            }
          }
        }
      }

      let outageInfo: any = null;
      const yasnoGroup = yasno && yasno[assignedGroup] ? yasno[assignedGroup] : null;
      const isGroupEmergency = manualEmergencyMode === true || (yasnoGroup && yasnoGroup.today && yasnoGroup.today.status === 'EmergencyShutdowns');

      if (isGroupEmergency) {
        const startIso = (yasnoGroup && yasnoGroup.updatedOn) || (dtekMirror && dtekMirror.lastUpdated);
        const updatedIso = (dtekMirror && dtekMirror.lastUpdated) || (yasnoGroup && yasnoGroup.updatedOn);
        const restoreTimes = computeEstimatedRestore(startIso, yasnoGroup);
        outageInfo = {
          hasOutage: true,
          type: 'emergency_shutdown',
          reasonUa: 'Екстрені відключення (Аварійне без застосування графіку погодинних відключень)',
          reasonRu: 'Экстренные отключения (Аварийное без применения графика почасовых отключений)',
          reasonEn: 'Emergency shutdowns (Emergency outage without hourly schedule)',
          startTime: formatKyivDateTime(startIso),
          estimatedRestore: restoreTimes.ua,
          estimatedRestoreRu: restoreTimes.ru,
          estimatedRestoreEn: restoreTimes.en,
          updatedAt: formatKyivDateTime(updatedIso),
          operator: 'ДТЕК Дніпровські електромережі',
          noticeUa: 'За даною адресою в даний момент відсутня електроенергія. Причина: Екстрені відключення. Графіки стабілізаційних відключень не діють!',
          noticeRu: 'По данному адресу в данный момент отсутствует электроэнергия. Причина: Экстренные отключения. Графики стабилизационных отключений не действуют!',
          noticeEn: 'Power is currently cut at this address. Reason: Emergency shutdowns. Scheduled outages are suspended!'
        };
      }

      if (!activeGroups.includes(assignedGroup)) {
        const base = String(assignedGroup).split('.')[0];
        const mapped = `${base}.1`;
        assignedGroup = activeGroups.includes(mapped) ? mapped : activeGroups[0];
      }

      return {
        street: item.street,
        city: item.city,
        provider: 'dtek_dnipro',
        group: assignedGroup,
        building: buildingNumber ? `буд. ${buildingNumber}` : '',
        matchedRange: matchedBuildingRange,
        ranges: item.ranges || [],
        outage: outageInfo
      };
    });
    }
  }

  res.json({ success: true, results: matches.slice(0, 10) });
});

app.get('/api/address/streets', async (req, res) => {
  const rawStreet = String(req.query.q || '').trim();
  const cityFilter = String(req.query.city || '').trim();
  if (rawStreet.length < 2) return res.json({ success: true, streets: [] });

  const city = await resolveYasnoCity(cityFilter);
  const streetPrefixRegex = /^(вул\.|вулиця|просп\.|проспект|пр-т|пров\.|провулок|бул\.|бульвар|ж\/м|шосе|пл\.|площа|ул\.|улица|пер\.|переулок)\s+/i;
  const cleanedStreet = rawStreet.replace(streetPrefixRegex, '').trim();
  const candidateQueries: string[] = [];
  if (cleanedStreet.length >= 2) candidateQueries.push(cleanedStreet);
  if (rawStreet && rawStreet !== cleanedStreet) candidateQueries.push(rawStreet);
  const translit = ruStreetToUa(cleanedStreet);
  if (translit && translit !== cleanedStreet && !candidateQueries.includes(translit)) {
    candidateQueries.push(translit);
  }

  let streets: any[] = [];
  for (const q of candidateQueries) {
    const data = await fetchYasnoAddressJson(
      `https://app.yasno.ua/api/blackout-service/public/shutdowns/addresses/v2/streets?regionId=3&dsoId=301&cityId=${city.id}&query=${encodeURIComponent(q)}`
    );
    if (Array.isArray(data) && data.length > 0) {
      streets = data;
      break;
    }
  }

  const sorted = [...streets].sort((a: any, b: any) => {
    const av = String(a.value || '').toLowerCase();
    const bv = String(b.value || '').toLowerCase();
    const aCorner = av.startsWith('ріг ') ? 1 : 0;
    const bCorner = bv.startsWith('ріг ') ? 1 : 0;
    if (aCorner !== bCorner) return aCorner - bCorner;
    return av.length - bv.length;
  });

  const mapped = sorted.map((st: any) => ({
    id: st.id,
    value: st.value,
    street: st.value,
    city: city.name,
    cityId: city.id,
    group: '',
    needsBuilding: true,
  }));
  const deduped = deduplicateAddressResults(mapped).slice(0, 15).map(({ id, value, city: cName, cityId }) => ({
    id,
    value,
    city: cName,
    cityId,
  }));

  res.json({ success: true, streets: deduped });
});

app.get('/api/address/houses', async (req, res) => {
  const streetId = String(req.query.streetId || '').trim();
  const cityIdParam = String(req.query.cityId || '').trim();
  const cityFilter = String(req.query.city || '').trim();
  const q = String(req.query.q || '').trim();
  if (!streetId) return res.json({ success: true, houses: [] });

  const cityId = cityIdParam || String((await resolveYasnoCity(cityFilter)).id);
  const data = await fetchYasnoAddressJson(
    `https://app.yasno.ua/api/blackout-service/public/shutdowns/addresses/v2/houses?regionId=3&dsoId=301&cityId=${encodeURIComponent(cityId)}&streetId=${encodeURIComponent(streetId)}&query=${encodeURIComponent(q)}`
  );
  const rawHouses = Array.isArray(data) ? data : [];
  const normQ = q.toLowerCase();
  const sorted = [...rawHouses].sort((a: any, b: any) => {
    const av = String(a.value || '').trim();
    const bv = String(b.value || '').trim();
    if (normQ) {
      const al = av.toLowerCase();
      const bl = bv.toLowerCase();
      const aScore = al === normQ ? 2 : (al.startsWith(normQ) ? 1 : 0);
      const bScore = bl === normQ ? 2 : (bl.startsWith(normQ) ? 1 : 0);
      if (aScore !== bScore) return bScore - aScore;
    }
    return av.localeCompare(bv, 'uk', { numeric: true, sensitivity: 'base' });
  });

  res.json({
    success: true,
    houses: sorted.slice(0, 40).map((h: any) => ({ id: h.id, value: h.value })),
  });
});

app.get('/api/address/group', async (req, res) => {
  const streetId = String(req.query.streetId || '').trim();
  const houseId = String(req.query.houseId || '').trim();
  const streetName = String(req.query.street || '').trim();
  const houseName = String(req.query.house || '').trim();
  const cityIdParam = String(req.query.cityId || '').trim();
  const cityFilter = String(req.query.city || '').trim();
  if (!streetId || !houseId) {
    return res.status(400).json({ success: false, error: 'streetId and houseId are required' });
  }

  const resolvedCity = await resolveYasnoCity(cityFilter);
  const cityId = cityIdParam || String(resolvedCity.id);
  const cityName = resolvedCity.name || cityFilter || 'м. Дніпро';
  const [yasno, dtekMirror, grp] = await Promise.all([
    fetchLiveYasno(),
    fetchLiveDtekMirror(),
    fetchYasnoAddressJson(
      `https://app.yasno.ua/api/blackout-service/public/shutdowns/addresses/v2/group?regionId=3&dsoId=301&cityId=${encodeURIComponent(cityId)}&streetId=${encodeURIComponent(streetId)}&houseId=${encodeURIComponent(houseId)}`
    ),
  ]);

  if (!grp || grp.group === undefined || grp.subgroup === undefined) {
    return res.json({ success: true, result: null });
  }

  const assignedGroup = `${grp.group}.${grp.subgroup}`;
  return res.json({
    success: true,
    result: {
      street: streetName,
      city: cityName,
      provider: 'dtek_dnipro',
      group: assignedGroup,
      building: `буд. ${houseName}`,
      matchedRange: `буд. ${houseName}`,
      needsBuilding: false,
      isLiveAddress: true,
      ranges: [],
      outage: buildAddressOutageInfo(assignedGroup, yasno, dtekMirror),
    },
  });
});

interface TelegramOutagePost {
  source: string;
  handle: string;
  text: string;
  timeHint: string | null;
  publishedAt: string;
  url: string;
}

let cachedTelegramOutages: TelegramOutagePost[] | null = null;
let lastTelegramOutagesFetch = 0;

function decodeHtmlEntities(str: string): string {
  return str
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&nbsp;/g, ' ')
    .replace(/&#39;/g, "'");
}

function extractTimeHint(text: string): string | null {
  const rangeMatch = text.match(/(?:з|с)\s+\d{1,2}[:.]\d{2}\s+(?:до|по)\s+\d{1,2}[:.]\d{2}/i);
  if (rangeMatch) return rangeMatch[0];
  const untilMatch = text.match(/(?:орієнтовно\s+)?(?:до|о|в)\s+\d{1,2}[:.]\d{2}/i);
  if (untilMatch) return untilMatch[0];
  if (/скасован|відмін|повернулися до графіків/i.test(text)) {
    return 'Скасування ГАВ / повернення до ГПВ';
  }
  return null;
}

app.get('/api/outages-telegram', async (_req, res) => {
  const now = Date.now();
  if (cachedTelegramOutages && now - lastTelegramOutagesFetch < 180000) {
    return res.json({ success: true, posts: cachedTelegramOutages });
  }

  const feeds: { handle: string; source: string; url: string; dniproOnly: boolean }[] = [
    { handle: '@cek_info', source: 'ЦЕК (Дніпро)', url: 'https://t.me/s/cek_info', dniproOnly: false },
    { handle: '@dtek_ua', source: 'ДТЕК', url: 'https://t.me/s/dtek_ua', dniproOnly: true },
    { handle: '@Ukrenergo', source: 'Укренерго', url: 'https://t.me/s/Ukrenergo', dniproOnly: true },
  ];

  const collected: TelegramOutagePost[] = [];

  await Promise.all(
    feeds.map(async (feed) => {
      try {
        const resp = await fetch(feed.url, {
          headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' },
        });
        if (!resp.ok) return;
        const html = await resp.text();
        const blocks = html.split('tgme_widget_message_wrap').slice(-10).reverse();

        for (const block of blocks) {
          const textMatch = block.match(/tgme_widget_message_text[^>]*>([\s\S]*?)<\/div>/i);
          if (!textMatch) continue;
          const cleanText = decodeHtmlEntities(
            textMatch[1]
              .replace(/<br\s*\/?>/gi, '\n')
              .replace(/<\/p>/gi, '\n')
              .replace(/<[^>]+>/g, ' '),
          )
            .replace(/[ \t]+/g, ' ')
            .replace(/\n\s+/g, '\n')
            .replace(/\n{3,}/g, '\n\n')
            .trim();

          if (cleanText.length < 25) continue;

          const lower = cleanText.toLowerCase();
          if (feed.dniproOnly) {
            const mentionsDnipro =
              lower.includes('дніпро') || lower.includes('днепр') || lower.includes('гпв') || lower.includes('гав');
            if (!mentionsDnipro) continue;
          }

          const timeMatch = block.match(/<time[^>]*datetime="([^"]+)"/i);
          const linkMatch = block.match(/class="tgme_widget_message_date"[^>]*href="([^"]+)"/i);
          const publishedAt = timeMatch ? timeMatch[1] : new Date().toISOString();
          const postUrl = linkMatch ? linkMatch[1] : feed.url;

          collected.push({
            source: feed.source,
            handle: feed.handle,
            text: cleanText,
            timeHint: extractTimeHint(cleanText),
            publishedAt,
            url: postUrl,
          });
          break;
        }
      } catch {
        // ignore individual feed errors
      }
    }),
  );

  collected.sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());
  cachedTelegramOutages = collected.slice(0, 3);
  lastTelegramOutagesFetch = now;

  return res.json({ success: true, posts: cachedTelegramOutages });
});

function registerMultilingualTool(slug: string, sourceDir: string) {
  const sendLocalizedHtml = (langPrefix: '' | 'ru' | 'en', res: express.Response) => {
    if (process.env.NODE_ENV === 'production') {
      const distFile = langPrefix
        ? path.resolve(process.cwd(), 'dist', langPrefix, slug, 'index.html')
        : path.resolve(process.cwd(), 'dist', slug, 'index.html');
      if (fs.existsSync(distFile)) {
        return res.sendFile(distFile);
      }
    }
    return res.sendFile(path.join(sourceDir, 'index.html'));
  };

  app.get(`/${slug}`, (req, res) => {
    if (!req.originalUrl.split('?')[0].endsWith('/')) {
      return res.redirect(301, `/${slug}/`);
    }
    return sendLocalizedHtml('', res);
  });

  for (const lang of ['ru', 'en'] as const) {
    app.get(`/${lang}/${slug}`, (req, res) => {
      if (!req.originalUrl.split('?')[0].endsWith('/')) {
        return res.redirect(301, `/${lang}/${slug}/`);
      }
      return sendLocalizedHtml(lang, res);
    });
    app.use(`/${lang}/${slug}`, express.static(sourceDir));
  }
}

// Outage Schedule Page Route & 301 Redirects from legacy long URL
for (const langPrefix of ['', '/ru', '/en']) {
  const legacyBase = `${langPrefix}/grafiki-vidkluchen-svitla-v-dnipri-ta-dnipropotrovskoi-oblasti`;
  const targetBase = `${langPrefix}/svitlo-dnipro`;
  app.get([legacyBase, `${legacyBase}/*`], (req, res) => {
    const rest = req.params[0] ? String(req.params[0]).replace(/^\/+/, '') : '';
    const qsIdx = req.originalUrl.indexOf('?');
    const qs = qsIdx >= 0 ? req.originalUrl.slice(qsIdx) : '';
    return res.redirect(301, `${targetBase}/${rest}${qs}`);
  });
}
registerMultilingualTool('svitlo-dnipro', OUTAGES_DIR);

// Air Raid Alerts Live API (/api/air-alerts) with raion-level red/yellow/green support
let cachedAirAlerts: any = null;
let lastAirAlertsFetch = 0;

interface AlertTransitionEvent {
  id: string;
  eventType: 'alert_on' | 'partial_on' | 'alert_off' | 'threat';
  region: string;
  districts?: string[];
  kind?: string;
  label?: string;
  text?: string;
  at: string;
}
const prevAlertRegionStates = new Map<string, 'red' | 'yellow' | 'green'>();
const alertTransitionsLog: AlertTransitionEvent[] = [];

function recordAlertTransitions(states: Record<string, any>) {
  const isFirst = prevAlertRegionStates.size === 0;
  const nowIso = new Date().toISOString();
  for (const [rawName, info] of Object.entries(states || {})) {
    const regionName = rawName === 'АР Крим' ? 'Автономна Республіка Крим' : rawName;
    const distEntries = Object.entries(info?.districts || {}) as [string, any][];
    const totalDistricts = distEntries.length;
    const activeDistricts = distEntries.filter(([, dv]) => dv && dv.enabled).map(([dn]) => dn);
    const activeCount = activeDistricts.length;
    const stateEnabled = Boolean(info && info.enabled);
    const allDistrictsActive = totalDistricts > 0 && activeCount === totalDistricts;
    let status: 'red' | 'yellow' | 'green' = 'green';
    if (stateEnabled || allDistrictsActive || info?.alert_level === 'red') status = 'red';
    else if (activeCount > 0 || info?.alert_level === 'yellow') status = 'yellow';

    const prev = prevAlertRegionStates.get(regionName);
    prevAlertRegionStates.set(regionName, status);
    if (isFirst || !prev || prev === status) continue;

    const eventType: AlertTransitionEvent['eventType'] =
      status === 'green' ? 'alert_off' : (status === 'red' ? 'alert_on' : 'partial_on');
    const rawTs = status === 'green' ? info?.disabled_at : info?.enabled_at;
    const at = (rawTs && !String(rawTs).startsWith('1970-')) ? new Date(rawTs).toISOString() : nowIso;
    alertTransitionsLog.unshift({
      id: `tr_${regionName}_${eventType}_${Date.now()}`,
      eventType,
      region: regionName,
      districts: activeDistricts.slice(0, 6),
      at
    });
  }
  const cutoff = Date.now() - 6 * 3600 * 1000;
  while (alertTransitionsLog.length > 150) alertTransitionsLog.pop();
  while (alertTransitionsLog.length > 0 && Date.parse(alertTransitionsLog[alertTransitionsLog.length - 1].at) < cutoff) {
    alertTransitionsLog.pop();
  }
}

function fetchLiveAirAlerts(): Promise<any> {
  const now = Date.now();
  if (cachedAirAlerts && (now - lastAirAlertsFetch < 15000)) {
    return Promise.resolve(cachedAirAlerts);
  }
  return new Promise((resolve) => {
    https.get('https://vadimklimenko.com/map/statuses.json', {
      headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' }
    }, (res) => {
      let raw = '';
      res.on('data', chunk => raw += chunk);
      res.on('end', () => {
        try {
          const parsed = JSON.parse(raw);
          if (parsed && parsed.states) {
            cachedAirAlerts = parsed;
            lastAirAlertsFetch = now;
            recordAlertTransitions(parsed.states);
            return resolve(parsed);
          }
          resolve(cachedAirAlerts);
        } catch {
          resolve(cachedAirAlerts);
        }
      });
    }).on('error', () => resolve(cachedAirAlerts));
  });
}

const ttsAudioCache = new Map<string, { buffer: Buffer; ts: number }>();
const TTS_CACHE_TTL_MS = 24 * 60 * 60 * 1000;

app.get('/api/tts-alert', async (req, res) => {
  const rawText = typeof req.query.text === 'string' ? req.query.text.trim() : '';
  if (!rawText) {
    return res.status(400).json({ success: false, error: 'Missing text parameter' });
  }
  const text = rawText.slice(0, 350);
  const now = Date.now();
  const cached = ttsAudioCache.get(text);
  if (cached && now - cached.ts < TTS_CACHE_TTL_MS) {
    res.setHeader('Content-Type', 'audio/mpeg');
    res.setHeader('Cache-Control', 'public, max-age=3600');
    return res.send(cached.buffer);
  }

  try {
    const tts = new MsEdgeTTS();
    await tts.setMetadata('uk-UA-PolinaNeural', OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3);
    const { audioStream } = tts.toStream(text, { pitch: '+4%', rate: '-2%' });
    const chunks: Buffer[] = [];
    for await (const chunk of audioStream) {
      chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
    }
    const buffer = Buffer.concat(chunks);
    if (buffer.length === 0) {
      return res.status(502).json({ success: false, error: 'Empty TTS audio' });
    }
    if (ttsAudioCache.size >= 80) {
      const oldestKey = ttsAudioCache.keys().next().value;
      if (oldestKey) ttsAudioCache.delete(oldestKey);
    }
    ttsAudioCache.set(text, { buffer, ts: now });
    res.setHeader('Content-Type', 'audio/mpeg');
    res.setHeader('Cache-Control', 'public, max-age=3600');
    return res.send(buffer);
  } catch (err) {
    console.error('TTS alert error:', err);
    return res.status(502).json({ success: false, error: 'TTS generation failed' });
  }
});

app.get('/api/air-alerts', async (_req, res) => {
  const data = await fetchLiveAirAlerts();
  if (!data || !data.states) {
    return res.status(503).json({ success: false, error: 'Air alerts feed temporarily unavailable' });
  }

  const regions: Record<string, {
    status: 'red' | 'yellow' | 'green';
    alertNow: boolean;
    changed: string;
    enabledAt: string | null;
    disabledAt: string | null;
    alertType: string | null;
    activeDistricts: string[];
    totalDistricts: number;
  }> = {};

  for (const [rawName, info] of Object.entries(data.states) as any) {
    // Normalize Crimea name to match GeoJSON
    const regionName = rawName === 'АР Крим' ? 'Автономна Республіка Крим' : rawName;
    const distEntries = Object.entries(info.districts || {}) as [string, any][];
    const totalDistricts = distEntries.length;
    const activeDistPairs = distEntries.filter(([, dv]) => dv && dv.enabled);
    const activeDistricts = activeDistPairs.map(([dn]) => dn);
    const activeCount = activeDistricts.length;

    const stateEnabled = Boolean(info && info.enabled);
    const allDistrictsActive = totalDistricts > 0 && activeCount === totalDistricts;

    let status: 'red' | 'yellow' | 'green' = 'green';
    if (stateEnabled || allDistrictsActive || info.alert_level === 'red') {
      status = 'red';
    } else if (activeCount > 0 || info.alert_level === 'yellow') {
      status = 'yellow';
    }

    let enabledAt: string | null = null;
    const validIso = (v: any): string | null => {
      if (!v) return null;
      const s = String(v);
      if (s.startsWith('1970-')) return null;
      const ms = Date.parse(s);
      return Number.isFinite(ms) ? new Date(ms).toISOString() : null;
    };
    if (status === 'red') {
      enabledAt = validIso(info.enabled_at);
    } else if (status === 'yellow') {
      let earliestMs = Infinity;
      for (const [, dv] of activeDistPairs) {
        const iso = validIso(dv?.enabled_at);
        if (iso) {
          const ms = Date.parse(iso);
          if (ms < earliestMs) {
            earliestMs = ms;
            enabledAt = iso;
          }
        }
      }
      if (!enabledAt) enabledAt = validIso(info.enabled_at);
    }
    const disabledAt = validIso(info.disabled_at);
    const rawAlertType = info.alert_type || (activeDistPairs.find(([, dv]) => dv?.alert_type)?.[1]?.alert_type) || null;
    const alertType = rawAlertType ? String(rawAlertType).toUpperCase() : null;

    const changedRaw = (status !== 'green' ? (enabledAt || info.enabled_at) : (disabledAt || info.disabled_at)) || info.enabled_at || info.disabled_at || '';
    let changed = '';
    if (changedRaw) {
      changed = formatKyivDateTime(changedRaw);
    }

    regions[regionName] = {
      status,
      alertNow: status !== 'green',
      changed,
      enabledAt,
      disabledAt,
      alertType,
      activeDistricts,
      totalDistricts
    };
  }

  res.json({
    success: true,
    source: 'Ukraine Air Alerts Live (Raion-level)',
    cachedAt: new Date().toISOString(),
    regions
  });
  recordAlertDurationsSample(regions, Date.now());
});

const ALERT_DURATIONS_FILE = path.join(process.cwd(), '.cache', 'alert-durations-history.json');
interface AlertDurationDay {
  date: string;
  lastSampleAt: number;
  regions: Record<string, { red: number; yellow: number; green: number; status: 'red' | 'yellow' | 'green' }>;
}
let alertDurationsCache: Record<string, AlertDurationDay> = {};
try {
  if (fs.existsSync(ALERT_DURATIONS_FILE)) {
    const saved = JSON.parse(fs.readFileSync(ALERT_DURATIONS_FILE, 'utf-8'));
    if (saved && typeof saved === 'object') alertDurationsCache = saved;
  }
} catch { /* ignore */ }
let lastAlertDurDiskWriteMs = 0;

function extractNormalizedRegionsFromFeed(data: any): Record<string, { status: 'red' | 'yellow' | 'green'; enabledAt: string | null; disabledAt: string | null }> {
  const out: Record<string, { status: 'red' | 'yellow' | 'green'; enabledAt: string | null; disabledAt: string | null }> = {};
  if (!data || !data.states) return out;
  const validIso = (v: any): string | null => {
    if (!v) return null;
    const s = String(v);
    if (s.startsWith('1970-')) return null;
    const ms = Date.parse(s);
    return Number.isFinite(ms) ? new Date(ms).toISOString() : null;
  };
  for (const [rawName, info] of Object.entries(data.states) as [string, any][]) {
    const regionName = rawName === 'АР Крим' ? 'Автономна Республіка Крим' : rawName;
    const distEntries = Object.entries(info?.districts || {}) as [string, any][];
    const totalDistricts = distEntries.length;
    const activeDistPairs = distEntries.filter(([, dv]) => dv && dv.enabled);
    const allDistrictsActive = totalDistricts > 0 && activeDistPairs.length === totalDistricts;
    let status: 'red' | 'yellow' | 'green' = 'green';
    if (info?.enabled || allDistrictsActive || info?.alert_level === 'red') status = 'red';
    else if (activeDistPairs.length > 0 || info?.alert_level === 'yellow') status = 'yellow';
    let enabledAt: string | null = null;
    if (status === 'red') {
      enabledAt = validIso(info?.enabled_at);
    } else if (status === 'yellow') {
      let earliestMs = Infinity;
      for (const [, dv] of activeDistPairs) {
        const iso = validIso(dv?.enabled_at);
        if (iso) {
          const ms = Date.parse(iso);
          if (ms < earliestMs) { earliestMs = ms; enabledAt = iso; }
        }
      }
      if (!enabledAt) enabledAt = validIso(info?.enabled_at);
    }
    const disabledAt = validIso(info?.disabled_at);
    out[regionName] = { status, enabledAt, disabledAt };
  }
  return out;
}

function recordAlertDurationsSample(
  regions: Record<string, { status: 'red' | 'yellow' | 'green'; enabledAt: string | null; disabledAt: string | null }>,
  nowMs = Date.now(),
  forceWrite = false
) {
  const names = Object.keys(regions || {});
  if (!names.length) return;
  const { dateStr, startOfDayUtcMs } = getKyivDayInfo(nowMs);
  let dayRec = alertDurationsCache[dateStr];
  const isNewDay = !dayRec || !dayRec.regions;
  if (isNewDay) {
    dayRec = { date: dateStr, lastSampleAt: nowMs, regions: {} };
    alertDurationsCache[dateStr] = dayRec;
  }
  const deltaSec = isNewDay ? 0 : Math.max(0, Math.min(900, Math.round((nowMs - (dayRec.lastSampleAt || nowMs)) / 1000)));
  if (!isNewDay && deltaSec <= 0 && !forceWrite) return;

  for (const regName of names) {
    const info = regions[regName];
    const st = info.status;
    let entry = dayRec.regions[regName];
    if (!entry) {
      entry = { red: 0, yellow: 0, green: 0, status: st };
      const refIso = st === 'green' ? info.disabledAt : info.enabledAt;
      const refMs = refIso ? Date.parse(refIso) : NaN;
      const knownSince = Number.isFinite(refMs) && refMs > 0
        ? Math.max(startOfDayUtcMs, Math.min(nowMs, refMs))
        : (st === 'green' ? startOfDayUtcMs : nowMs);
      const seedSec = Math.max(0, Math.round((nowMs - knownSince) / 1000));
      entry[st] = seedSec;
      dayRec.regions[regName] = entry;
    } else if (deltaSec > 0) {
      entry[st] = (Number(entry[st]) || 0) + deltaSec;
      entry.status = st;
    }
  }
  if (!isNewDay && deltaSec > 0) dayRec.lastSampleAt = nowMs;

  if (forceWrite || isNewDay || nowMs - lastAlertDurDiskWriteMs > 30000) {
    lastAlertDurDiskWriteMs = nowMs;
    try {
      const keys = Object.keys(alertDurationsCache).sort().reverse().slice(0, 60);
      const trimmed: Record<string, AlertDurationDay> = {};
      keys.forEach((k) => { trimmed[k] = alertDurationsCache[k]; });
      alertDurationsCache = trimmed;
      fs.mkdirSync(path.dirname(ALERT_DURATIONS_FILE), { recursive: true });
      fs.writeFileSync(ALERT_DURATIONS_FILE, JSON.stringify(trimmed));
    } catch { /* ignore */ }
  }
}

setInterval(async () => {
  try {
    const data = await fetchLiveAirAlerts();
    if (data && data.states) {
      recordAlertDurationsSample(extractNormalizedRegionsFromFeed(data), Date.now());
    }
  } catch { /* ignore */ }
}, 60000);

function aggregateAlertDurationDays(dayRecords: AlertDurationDay[]) {
  const totals = { red: 0, yellow: 0, green: 0 };
  const regions: Record<string, { red: number; yellow: number; green: number }> = {};
  const days = dayRecords
    .sort((a, b) => String(a.date).localeCompare(String(b.date)))
    .map((d) => {
      const dTot = { red: 0, yellow: 0, green: 0 };
      const dRegs: Record<string, { red: number; yellow: number; green: number }> = {};
      for (const [reg, val] of Object.entries(d.regions || {})) {
        if (reg === 'Севастополь' || reg === 'м. Севастополь') continue;
        const r = Math.max(0, Math.round(Number(val?.red) || 0));
        const y = Math.max(0, Math.round(Number(val?.yellow) || 0));
        const g = Math.max(0, Math.round(Number(val?.green) || 0));
        dTot.red += r; dTot.yellow += y; dTot.green += g;
        totals.red += r; totals.yellow += y; totals.green += g;
        dRegs[reg] = { red: r, yellow: y, green: g };
        if (!regions[reg]) regions[reg] = { red: 0, yellow: 0, green: 0 };
        regions[reg].red += r;
        regions[reg].yellow += y;
        regions[reg].green += g;
      }
      return { date: d.date, totals: dTot, regions: dRegs };
    });
  return { totals, regions, days };
}

app.get('/api/alert-durations', async (req, res) => {
  try {
    const data = await fetchLiveAirAlerts();
    if (data && data.states) {
      recordAlertDurationsSample(extractNormalizedRegionsFromFeed(data), Date.now(), true);
    }
  } catch { /* ignore */ }
  const todayStr = getKyivDayInfo(Date.now()).dateStr;
  const fromStr = String(req.query.from || '').trim();
  const toStr = String(req.query.to || '').trim();
  const dateStr = String(req.query.date || '').trim();
  const availableDates = Object.keys(alertDurationsCache).sort();

  if (/^\d{4}-\d{2}-\d{2}$/.test(fromStr) && /^\d{4}-\d{2}-\d{2}$/.test(toStr)) {
    const selected = availableDates.filter((d) => d >= fromStr && d <= toStr).map((d) => alertDurationsCache[d]).filter(Boolean);
    const agg = aggregateAlertDurationDays(selected);
    return res.json({ success: true, mode: 'range', from: fromStr, to: toStr, updatedAt: new Date().toISOString(), availableDates, ...agg });
  }
  const targetDate = /^\d{4}-\d{2}-\d{2}$/.test(dateStr) ? dateStr : todayStr;
  const rec = alertDurationsCache[targetDate] ? [alertDurationsCache[targetDate]] : [];
  const agg = aggregateAlertDurationDays(rec);
  return res.json({ success: true, mode: 'day', from: targetDate, to: targetDate, updatedAt: new Date().toISOString(), availableDates, ...agg });
});

app.get('/api/alerts-timeline', async (_req, res) => {
  const data = await fetchLiveAirAlerts();
  const now = Date.now();
  const cutoffMs = now - 4 * 3600 * 1000;
  const events: AlertTransitionEvent[] = [];
  const seenKeys = new Set<string>();

  const pushUnique = (ev: AlertTransitionEvent) => {
    const ms = Date.parse(ev.at);
    if (!Number.isFinite(ms) || ms < cutoffMs || ms > now + 60000) return;
    const bucket = Math.floor(ms / 60000);
    const key = `${ev.eventType}|${ev.region}|${ev.kind || ''}|${ev.label || ''}|${bucket}`;
    if (seenKeys.has(key)) return;
    seenKeys.add(key);
    events.push(ev);
  };

  for (const ev of alertTransitionsLog) pushUnique(ev);

  if (data && data.states) {
    for (const [rawName, info] of Object.entries(data.states) as [string, any][]) {
      const regionName = rawName === 'АР Крим' ? 'Автономна Республіка Крим' : rawName;
      if (info?.enabled && info?.enabled_at && !String(info.enabled_at).startsWith('1970-') && !String(info.enabled_at).startsWith('2022-')) {
        pushUnique({
          id: `st_on_${regionName}_${info.enabled_at}`,
          eventType: 'alert_on',
          region: regionName,
          at: new Date(info.enabled_at).toISOString()
        });
      } else if (!info?.enabled) {
        const activeDists = Object.entries(info?.districts || {}).filter(([, dv]: any) => dv && dv.enabled) as [string, any][];
        if (activeDists.length > 0) {
          let latestMs = 0;
          for (const [, dv] of activeDists) {
            const ms = dv?.enabled_at ? Date.parse(String(dv.enabled_at)) : 0;
            if (Number.isFinite(ms) && ms > latestMs) latestMs = ms;
          }
          if (latestMs >= cutoffMs) {
            pushUnique({
              id: `st_part_${regionName}_${latestMs}`,
              eventType: 'partial_on',
              region: regionName,
              districts: activeDists.map(([dn]) => dn).slice(0, 5),
              at: new Date(latestMs).toISOString()
            });
          }
        }
        if (info?.disabled_at && !String(info.disabled_at).startsWith('1970-')) {
          pushUnique({
            id: `st_off_${regionName}_${info.disabled_at}`,
            eventType: 'alert_off',
            region: regionName,
            at: new Date(info.disabled_at).toISOString()
          });
        }
      }
    }
  }

  if (Array.isArray(cachedAirThreats)) {
    for (const thr of cachedAirThreats) {
      if (!thr || !thr.publishedAt) continue;
      pushUnique({
        id: `thr_tl_${thr.id || thr.publishedAt}`,
        eventType: 'threat',
        region: thr.oblast || '',
        kind: thr.kind || 'drone',
        label: thr.label || thr.oblast || '',
        text: String(thr.text || '').replace(/\s+/g, ' ').trim().slice(0, 140),
        at: new Date(thr.publishedAt).toISOString()
      });
    }
  }

  // Mirror prod Cloudflare behavior: pull last 4h aerial events from @kpszsu (60s cache)
  try {
    const g = globalThis as any;
    let tlKpszsu: AlertTransitionEvent[] = [];
    if (g.__tlKpszsuCache && now - g.__tlKpszsuCache.ts < 60000) {
      tlKpszsu = g.__tlKpszsuCache.items;
    } else {
      const tgResp = await fetch('https://t.me/s/kpszsu', {
        headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' },
        signal: AbortSignal.timeout(3500),
      });
      if (tgResp.ok) {
        const html = await tgResp.text();
        const blocks = html.split('tgme_widget_message_wrap').slice(-25).reverse();
        const obPrefixes: [string, string][] = [
          ['запоріжжя', 'Запорізька область'], ['запорізьк', 'Запорізька область'],
          ['дніпропетровщин', 'Дніпропетровська область'], ['дніпропетровськ', 'Дніпропетровська область'],
          ['харківщин', 'Харківська область'], ['харківськ', 'Харківська область'],
          ['донеччин', 'Донецька область'], ['донецьк', 'Донецька область'],
          ['сумщин', 'Сумська область'], ['сумськ', 'Сумська область'],
          ['чернігівщин', 'Чернігівська область'], ['чернігівськ', 'Чернігівська область'],
          ['полтавщин', 'Полтавська область'], ['полтавськ', 'Полтавська область'],
          ['миколаївщин', 'Миколаївська область'], ['миколаївськ', 'Миколаївська область'],
          ['одещин', 'Одеська область'], ['одеськ', 'Одеська область'],
          ['херсонщин', 'Херсонська область'], ['херсонськ', 'Херсонська область'],
          ['київщин', 'Київська область'], ['київськ', 'Київська область'],
          ['кіровоградщин', 'Кіровоградська область'], ['черкащин', 'Черкаська область'],
          ['вінниччин', 'Вінницька область'], ['житомирщин', 'Житомирська область'],
          ['рівненщин', 'Рівненська область'], ['волин', 'Волинська область'],
          ['львівщин', 'Львівська область'], ['хмельниччин', 'Хмельницька область'],
          ['тернопільщин', 'Тернопільська область'], ['прикарпатт', 'Івано-Франківська область'],
          ['буковин', 'Чернівецька область'], ['закарпатт', 'Закарпатська область'],
        ];
        for (let i = 0; i < blocks.length; i++) {
          const b = blocks[i];
          const tm = b.match(/<time[^>]*datetime="([^"]+)"/i);
          const tx = b.match(/tgme_widget_message_text[^>]*>([\s\S]*?)<\/div>/i);
          if (!tm || !tx) continue;
          const ms = Date.parse(tm[1]);
          if (!Number.isFinite(ms) || ms < cutoffMs) continue;
          const cleanText = decodeHtmlEntities(
            tx[1].replace(/<br\s*\/?>/gi, ' ').replace(/<\/p>/gi, ' ').replace(/<[^>]+>/g, ' ')
          ).replace(/\s+/g, ' ').trim();
          if (!cleanText || cleanText.length < 8) continue;
          const lower = cleanText.toLowerCase();
          let kind = '';
          if (/баліст|іскандер|кинджал|с-300|с-400/.test(lower)) kind = 'ballistic';
          else if (/крилат|ракет|калібр|х-101|х-59|х-22/.test(lower)) kind = 'missile';
          else if (/реактив.*бпла|реактив.*дрон/.test(lower)) kind = 'jet_drone';
          else if (/каб|керован.*авіабомб/.test(lower)) kind = 'kab';
          else if (/розвід/.test(lower)) kind = 'recon';
          else if (/вибух/.test(lower)) kind = 'explosion';
          else if (/бпла|шахед|дрон|мопед/.test(lower)) kind = 'drone';
          else if (/відбій/.test(lower)) kind = 'off';
          if (!kind) continue;
          let region = '';
          let label = '';
          const headPart = lower.slice(0, 40);
          for (const [pfx, ob] of obPrefixes) {
            if (headPart.includes(pfx)) { region = ob; label = ob; break; }
          }
          for (const loc of THREAT_LOCATIONS) {
            if (region && loc.oblast !== region) continue;
            if (Array.isArray(loc.patterns) && loc.patterns.some((p) => lower.includes(p))) {
              if (!region) region = loc.oblast || '';
              if (!String(loc.label || '').startsWith('Дніпро (') || lower.includes('м. дніпр') || lower.includes('у дніпрі')) {
                label = loc.label || loc.oblast || '';
                break;
              }
            }
          }
          tlKpszsu.push({
            id: `kpszsu_tl_${i}_${ms}`,
            eventType: kind === 'off' ? 'alert_off' : 'threat',
            region,
            kind: kind === 'off' ? undefined : kind,
            label: label || region,
            text: cleanText.slice(0, 140),
            at: new Date(ms).toISOString(),
          });
        }
        g.__tlKpszsuCache = { ts: now, items: tlKpszsu };
      }
    }
    for (const ev of tlKpszsu) pushUnique(ev);
  } catch {}

  events.sort((a, b) => Date.parse(b.at) - Date.parse(a.at));
  res.json({
    success: true,
    updatedAt: new Date(now).toISOString(),
    events: events.slice(0, 60)
  });
});

// Approximate Air Threats API (/api/air-threats) parsed from public @kpszsu feed
interface AirThreatItem {
  id: string;
  kind: 'missile' | 'ballistic' | 'banderol' | 'kab' | 'jet_kab' | 'drone' | 'jet_drone' | 'ppo' | 'explosion' | 'recon';
  from: [number, number];
  to: [number, number];
  orbit?: boolean;
  label: string;
  oblast?: string;
  raion?: string;
  text: string;
  publishedAt: string;
  url: string;
  sourceHandle?: string;
}

const THREAT_LOCATIONS: { patterns: string[]; label: string; oblast: string; raion?: string; coords: [number, number] }[] = [
  // Точні локації, райони та житломасиви м. Дніпро і передмість
  { patterns: ['перемог', 'побед'], label: 'Дніпро (Перемога)', oblast: 'Дніпропетровська область', coords: [48.416, 35.068] },
  { patterns: ['топол'], label: 'Дніпро (Тополя)', oblast: 'Дніпропетровська область', coords: [48.404, 35.016] },
  { patterns: ['сокіл', 'сокол'], label: 'Дніпро (Сокіл)', oblast: 'Дніпропетровська область', coords: [48.409, 35.036] },
  { patterns: ['парус', 'червоний камін', 'красный камен', 'ж/м покровськ', 'жм покровськ', 'комунар'], label: 'Дніпро (Парус / Покровський)', oblast: 'Дніпропетровська область', coords: [48.481, 34.938] },
  { patterns: ['лівобереж', 'березинк', 'клочко', 'калинов'], label: 'Дніпро (Лівобережний / Калинова)', oblast: 'Дніпропетровська область', coords: [48.518, 35.052] },
  { patterns: ['слобожанськ', 'підгородн', 'ювілейн'], label: 'Дніпро (Слобожанський / Підгородне)', oblast: 'Дніпропетровська область', coords: [48.545, 35.095] },
  { patterns: ['ж/м північний', 'жм північний', 'жилмасив північний', 'ж/м северный', 'жм северный', 'південний вузол'], label: 'Дніпро (Північний)', oblast: 'Дніпропетровська область', coords: [48.494, 35.128] },
  { patterns: ['ігрень', 'придніпровськ', 'самарськ'], label: 'Дніпро (Придніпровськ / Ігрень)', oblast: 'Дніпропетровська область', coords: [48.405, 35.146] },
  { patterns: ['таромськ', 'діївк', 'новокодац'], label: 'Дніпро (Діївка / Таромське)', oblast: 'Дніпропетровська область', coords: [48.462, 34.815] },
  { patterns: ['новоолександрів', 'аеропорт'], label: 'Дніпро (Аеропорт / Новоолександрівка)', oblast: 'Дніпропетровська область', coords: [48.358, 35.075] },
  { patterns: ['амур', 'анд', 'мануйлів'], label: 'Дніпро (Амур / АНД)', oblast: 'Дніпропетровська область', coords: [48.496, 35.055] },
  { patterns: ['чечелів', 'робоч', 'шевченківськ'], label: 'Дніпро (Чечелівка / Робоча)', oblast: 'Дніпропетровська область', coords: [48.445, 35.002] },
  { patterns: ['лівий берег', 'лівого берег'], label: 'Дніпро (Лівий берег)', oblast: 'Дніпропетровська область', coords: [48.502, 35.075] },
  { patterns: ['правий берег', 'правого берег'], label: 'Дніпро (Правий берег)', oblast: 'Дніпропетровська область', coords: [48.452, 35.018] },
  { patterns: ['підгородн'], label: 'Підгородне', oblast: 'Дніпропетровська область', coords: [48.55, 35.10] },
  { patterns: ['м. дніпр', 'на дніпро', 'до дніпра', 'дніпра', 'дніпру', 'дніпрі', 'дніпро'], label: 'Дніпро', oblast: 'Дніпропетровська область', raion: 'Дніпровський', coords: [48.4647, 35.0462] },
  // Точні міста та громади Дніпропетровської області
  { patterns: ['павлоград'], label: 'Павлоград', oblast: 'Дніпропетровська область', raion: 'Павлоградський', coords: [48.534, 35.871] },
  { patterns: ['кривий ріг', 'кривого рогу', 'кривому розі', 'крив'], label: 'Кривий Ріг', oblast: 'Дніпропетровська область', raion: 'Криворізький', coords: [47.910, 33.392] },
  { patterns: ['кам\'янськ', 'каменск'], label: 'Кам\'янське', oblast: 'Дніпропетровська область', raion: 'Кам\'янський', coords: [48.516, 34.613] },
  { patterns: ['самар', 'новомоск'], label: 'Самар (Новомосковськ)', oblast: 'Дніпропетровська область', raion: 'Самарівський', coords: [48.638, 35.258] },
  { patterns: ['синельник'], label: 'Синельникове', oblast: 'Дніпропетровська область', raion: 'Синельниківський', coords: [48.318, 35.512] },
  { patterns: ['нікопол'], label: 'Нікополь', oblast: 'Дніпропетровська область', raion: 'Нікопольський', coords: [47.577, 34.396] },
  { patterns: ['марган'], label: 'Марганець', oblast: 'Дніпропетровська область', raion: 'Нікопольський', coords: [47.646, 34.627] },
  { patterns: ['покровськ'], label: 'Покровське', oblast: 'Дніпропетровська область', raion: 'Синельниківський', coords: [47.983, 36.235] },
  { patterns: ['покров'], label: 'Покров', oblast: 'Дніпропетровська область', raion: 'Нікопольський', coords: [47.654, 34.084] },
  { patterns: ['жовті вод', 'жовтих вод'], label: 'Жовті Води', oblast: 'Дніпропетровська область', raion: 'Кам\'янський', coords: [48.347, 33.503] },
  { patterns: ['п\'ятихат', 'пятихат'], label: 'П\'ятихатки', oblast: 'Дніпропетровська область', raion: 'Кам\'янський', coords: [48.414, 33.704] },
  { patterns: ['вільногір'], label: 'Вільногірськ', oblast: 'Дніпропетровська область', raion: 'Кам\'янський', coords: [48.478, 34.027] },
  { patterns: ['верхньодніпр'], label: 'Верхньодніпровськ', oblast: 'Дніпропетровська область', raion: 'Кам\'янський', coords: [48.645, 34.337] },
  { patterns: ['апостолов'], label: 'Апостолове', oblast: 'Дніпропетровська область', raion: 'Криворізький', coords: [47.661, 33.714] },
  { patterns: ['зеленодоль'], label: 'Зеленодольськ', oblast: 'Дніпропетровська область', raion: 'Криворізький', coords: [47.564, 33.646] },
  { patterns: ['васильків'], label: 'Васильківка', oblast: 'Дніпропетровська область', raion: 'Синельниківський', coords: [48.203, 36.028] },
  { patterns: ['межов', 'межів'], label: 'Межова', oblast: 'Дніпропетровська область', raion: 'Синельниківський', coords: [48.254, 36.733] },
  { patterns: ['петропавлів'], label: 'Петропавлівка', oblast: 'Дніпропетровська область', raion: 'Синельниківський', coords: [48.455, 36.438] },
  { patterns: ['чаплин'], label: 'Чаплине', oblast: 'Дніпропетровська область', raion: 'Синельниківський', coords: [48.128, 36.236] },
  { patterns: ['магдалинів'], label: 'Магдалинівка', oblast: 'Дніпропетровська область', raion: 'Самарівський', coords: [48.920, 34.916] },
  { patterns: ['царичан'], label: 'Царичанка', oblast: 'Дніпропетровська область', raion: 'Дніпровський', coords: [48.940, 34.480] },
  { patterns: ['перещепин'], label: 'Перещепине', oblast: 'Дніпропетровська область', raion: 'Самарівський', coords: [49.018, 35.367] },
  { patterns: ['солон'], label: 'Солоне', oblast: 'Дніпропетровська область', raion: 'Дніпровський', coords: [48.206, 34.872] },
  { patterns: ['софіїв'], label: 'Софіївка', oblast: 'Дніпропетровська область', raion: 'Криворізький', coords: [48.055, 33.873] },
  { patterns: ['томаків'], label: 'Томаківка', oblast: 'Дніпропетровська область', raion: 'Нікопольський', coords: [47.813, 34.745] },
  { patterns: ['шахтарськ', 'першотравен'], label: 'Шахтарське', oblast: 'Дніпропетровська область', raion: 'Синельниківський', coords: [48.348, 36.404] },
  { patterns: ['тернів'], label: 'Тернівка', oblast: 'Дніпропетровська область', raion: 'Павлоградський', coords: [48.523, 36.082] },
  { patterns: ['просян'], label: 'Просяна', oblast: 'Дніпропетровська область', raion: 'Синельниківський', coords: [48.131, 36.531] },
  { patterns: ['широк'], label: 'Широке', oblast: 'Дніпропетровська область', raion: 'Криворізький', coords: [47.690, 33.260] },
  { patterns: ['кринич'], label: 'Кринички', oblast: 'Дніпропетровська область', raion: 'Кам\'янський', coords: [48.374, 34.467] },
  { patterns: ['славгород'], label: 'Славгород', oblast: 'Дніпропетровська область', raion: 'Синельниківський', coords: [48.299, 35.515] },
  { patterns: ['юріївк', 'юриївк'], label: 'Юріївка', oblast: 'Дніпропетровська область', raion: 'Павлоградський', coords: [48.738, 35.973] },
  { patterns: ['дніпропетровщ'], label: 'Дніпропетровщина', oblast: 'Дніпропетровська область', coords: [48.46, 35.05] },
  // Інші регіони, райцентри та обласні центри України
  { patterns: ['київ', 'м. київ'], label: 'Київ', oblast: 'м. Київ', coords: [50.450, 30.523] },
  { patterns: ['білої церк', 'біла церк'], label: 'Біла Церква', oblast: 'Київська область', raion: 'Білоцерківський', coords: [49.796, 30.115] },
  { patterns: ['чорнобил', 'славутич', 'прип\'ят', 'припят'], label: 'Чорнобиль (Київщина)', oblast: 'Київська область', raion: 'Вишгородський', coords: [51.276, 30.222] },
  { patterns: ['київщ', 'вишгород', 'бровар', 'бориспіль', 'васильк', 'ірпін', 'обух'], label: 'Київщина', oblast: 'Київська область', coords: [50.45, 30.52] },
  { patterns: ['чугуїв', 'зміїв'], label: 'Чугуїв', oblast: 'Харківська область', raion: 'Чугуївський', coords: [49.835, 36.685] },
  { patterns: ['ізюм', 'балакл'], label: 'Ізюм / Балаклія', oblast: 'Харківська область', raion: 'Ізюмський', coords: [49.212, 37.256] },
  { patterns: ['лозов'], label: 'Лозова', oblast: 'Харківська область', raion: 'Лозівський', coords: [48.889, 36.316] },
  { patterns: ['куп\'ян', 'купян'], label: 'Куп\'янськ', oblast: 'Харківська область', raion: 'Куп\'янський', coords: [49.713, 37.615] },
  { patterns: ['барвінков'], label: 'Барвінкове', oblast: 'Харківська область', raion: 'Ізюмський', coords: [48.905, 37.015] },
  { patterns: ['близнюк'], label: 'Близнюки', oblast: 'Харківська область', raion: 'Лозівський', coords: [48.854, 36.555] },
  { patterns: ['харківщ'], label: 'Харківщина', oblast: 'Харківська область', coords: [49.993, 36.230] },
  { patterns: ['харків'], label: 'Харків', oblast: 'Харківська область', raion: 'Харківський', coords: [49.993, 36.230] },
  { patterns: ['татарбунар', 'ізмаїл', 'білгород-дніст', 'заток', 'кілі', 'вилкове'], label: 'Південь Одещини', oblast: 'Одеська область', raion: 'Ізмаїльський', coords: [45.84, 29.61] },
  { patterns: ['одес', 'чорноморськ', 'південне'], label: 'Одеса', oblast: 'Одеська область', raion: 'Одеський', coords: [46.482, 30.723] },
  { patterns: ['запоріж', 'мелітопол', 'бердян', 'орех', 'гуляйп'], label: 'Запоріжжя', oblast: 'Запорізька область', raion: 'Запорізький', coords: [47.839, 35.140] },
  { patterns: ['кобеляк', 'кобеляц'], label: 'Кобеляки', oblast: 'Полтавська область', raion: 'Полтавський', coords: [49.146, 34.200] },
  { patterns: ['кременч'], label: 'Кременчук', oblast: 'Полтавська область', raion: 'Кременчуцький', coords: [49.068, 33.420] },
  { patterns: ['полтав', 'миргород', 'лубн', 'гадяч'], label: 'Полтава', oblast: 'Полтавська область', raion: 'Полтавський', coords: [49.588, 34.551] },
  { patterns: ['суми', 'сумах'], label: 'Суми', oblast: 'Сумська область', coords: [50.908, 34.798] },
  { patterns: ['сумщ', 'сумськ'], label: 'Сумщина', oblast: 'Сумська область', coords: [50.908, 34.798] },
  { patterns: ['черніг', 'ніжин', 'прилук', 'бахмач', 'новгород-сівер'], label: 'Чернігів', oblast: 'Чернігівська область', coords: [51.498, 31.289] },
  { patterns: ['умань', 'уман'], label: 'Умань', oblast: 'Черкаська область', raion: 'Уманський', coords: [48.748, 30.221] },
  { patterns: ['черкас', 'сміл', 'канів', 'золотонош'], label: 'Черкаси', oblast: 'Черкаська область', raion: 'Черкаський', coords: [49.444, 32.060] },
  { patterns: ['очак'], label: 'Очаків', oblast: 'Миколаївська область', raion: 'Миколаївський', coords: [46.619, 31.539] },
  { patterns: ['первомайс'], label: 'Первомайськ', oblast: 'Миколаївська область', raion: 'Первомайський', coords: [48.044, 30.850] },
  { patterns: ['миколаїв', 'вознесен', 'баштан'], label: 'Миколаїв', oblast: 'Миколаївська область', raion: 'Миколаївський', coords: [46.975, 31.995] },
  { patterns: ['херсон', 'берислав', 'кахов', 'скадов'], label: 'Херсон', oblast: 'Херсонська область', coords: [46.635, 32.617] },
  { patterns: ['кропивниц', 'кіровоград', 'олександрі', 'знам\'ян', 'світловод'], label: 'Кропивницький', oblast: 'Кіровоградська область', coords: [48.508, 32.262] },
  { patterns: ['вінниц', 'жмерин', 'могилів-поділь', 'гайсин', 'лажиж', 'тульчин'], label: 'Вінниця', oblast: 'Вінницька область', coords: [49.233, 28.468] },
  { patterns: ['коростень', 'коростен'], label: 'Коростень', oblast: 'Житомирська область', raion: 'Коростенський', coords: [50.953, 28.646] },
  { patterns: ['бердич'], label: 'Бердичів', oblast: 'Житомирська область', raion: 'Бердичівський', coords: [49.892, 28.602] },
  { patterns: ['звягел', 'новоград'], label: 'Звягель', oblast: 'Житомирська область', raion: 'Звягельський', coords: [50.583, 27.620] },
  { patterns: ['житомир', 'житомирщ', 'озерн'], label: 'Житомир', oblast: 'Житомирська область', coords: [50.255, 28.659] },
  { patterns: ['хмельниц', 'старокост', 'кам\'янец', 'шепетів'], label: 'Хмельницький', oblast: 'Хмельницька область', coords: [49.423, 26.987] },
  { patterns: ['рівн', 'сарно', 'дубно', 'вараш'], label: 'Рівне', oblast: 'Рівненська область', coords: [50.620, 26.252] },
  { patterns: ['луцьк', 'волин', 'ковель', 'володимир'], label: 'Луцьк', oblast: 'Волинська область', coords: [50.747, 25.325] },
  { patterns: ['львів', 'стрий', 'дрогобич', 'самбір', 'червоноград', 'яворів'], label: 'Львів', oblast: 'Львівська область', coords: [49.840, 24.030] },
  { patterns: ['тернопіл', 'чортків', 'кременец'], label: 'Тернопіль', oblast: 'Тернопільська область', coords: [49.554, 25.595] },
  { patterns: ['івано-франк', 'прикарпат', 'коломи', 'калуш', 'бурштин'], label: 'Івано-Франківськ', oblast: 'Івано-Франківська область', coords: [48.923, 24.711] },
  { patterns: ['чернів', 'буковин'], label: 'Чернівці', oblast: 'Чернівецька область', coords: [48.292, 25.935] },
  { patterns: ['ужгород', 'закарпат', 'мукач'], label: 'Ужгород', oblast: 'Закарпатська область', coords: [48.621, 22.288] },
  { patterns: ['краматор', 'слов\'ян'], label: 'Краматорськ / Слов\'янськ', oblast: 'Донецька область', raion: 'Краматорський', coords: [48.738, 37.584] },
  { patterns: ['костянтинів'], label: 'Костянтинівка', oblast: 'Донецька область', raion: 'Краматорський', coords: [48.526, 37.707] },
  { patterns: ['дружків'], label: 'Дружківка', oblast: 'Донецька область', raion: 'Краматорський', coords: [48.617, 37.528] },
  { patterns: ['лиман'], label: 'Лиман', oblast: 'Донецька область', raion: 'Краматорський', coords: [48.987, 37.803] },
  { patterns: ['покровс', 'добропіл'], label: 'Покровськ', oblast: 'Донецька область', raion: 'Покровський', coords: [48.282, 37.175] },
  { patterns: ['куп\'янс', 'купянс'], label: 'Куп\'янськ', oblast: 'Харківська область', raion: 'Куп\'янський', coords: [49.713, 37.615] },
  { patterns: ['вовчанс'], label: 'Вовчанськ', oblast: 'Харківська область', raion: 'Чугуївський', coords: [50.288, 36.941] },
  { patterns: ['ізюм'], label: 'Ізюм', oblast: 'Харківська область', raion: 'Ізюмський', coords: [49.212, 37.257] },
  { patterns: ['боров'], label: 'Борова', oblast: 'Харківська область', raion: 'Ізюмський', coords: [49.383, 37.619] },
  { patterns: ['золочів', 'липц'], label: 'Золочів / Липці', oblast: 'Харківська область', raion: 'Харківський', coords: [50.245, 36.201] },
  { patterns: ['великий бурлук', 'бурлук'], label: 'Великий Бурлук', oblast: 'Харківська область', raion: 'Куп\'янський', coords: [50.062, 37.386] },
  { patterns: ['лозов'], label: 'Лозова', oblast: 'Харківська область', raion: 'Лозівський', coords: [48.889, 36.317] },
  { patterns: ['краснопавлів'], label: 'Краснопавлівка', oblast: 'Харківська область', raion: 'Лозівський', coords: [49.137, 36.322] },
  { patterns: ['богодух'], label: 'Богодухів', oblast: 'Харківська область', raion: 'Богодухівський', coords: [50.162, 35.524] },
  { patterns: ['чугуїв', 'чугуев'], label: 'Чугуїв', oblast: 'Харківська область', raion: 'Чугуївський', coords: [49.836, 36.687] },
  { patterns: ['балаклі'], label: 'Балаклія', oblast: 'Харківська область', raion: 'Ізюмський', coords: [49.464, 36.860] },
  { patterns: ['зміїв', 'змиев'], label: 'Зміїв', oblast: 'Харківська область', raion: 'Чугуївський', coords: [49.687, 36.357] },
  { patterns: ['валк'], label: 'Валки', oblast: 'Харківська область', raion: 'Богодухівський', coords: [49.839, 35.616] },
  { patterns: ['хтз', 'горизонт'], label: 'Харків (ХТЗ / Горизонт)', oblast: 'Харківська область', raion: 'Харківський', coords: [49.946, 36.379] },
  { patterns: ['безлюд'], label: 'Безлюдівка', oblast: 'Харківська область', raion: 'Харківський', coords: [49.869, 36.271] },
  { patterns: ['введенк'], label: 'Введенка', oblast: 'Харківська область', raion: 'Чугуївський', coords: [49.811, 36.494] },
  { patterns: ['дергач'], label: 'Дергачі', oblast: 'Харківська область', raion: 'Харківський', coords: [50.114, 36.119] },
  { patterns: ['люботин'], label: 'Люботин', oblast: 'Харківська область', raion: 'Харківський', coords: [49.948, 35.930] },
  { patterns: ['вільшан'], label: 'Вільшани', oblast: 'Харківська область', raion: 'Харківський', coords: [50.055, 35.885] },
  { patterns: ['кегичів'], label: 'Кегичівка', oblast: 'Харківська область', raion: 'Берестинський', coords: [49.286, 35.764] },
  { patterns: ['берестин', 'красноград'], label: 'Берестин', oblast: 'Харківська область', raion: 'Берестинський', coords: [49.372, 35.457] },
  { patterns: ['краснопіл'], label: 'Краснопілля', oblast: 'Сумська область', raion: 'Сумський', coords: [50.774, 35.258] },
  { patterns: ['вороніж'], label: 'Вороніж (Сумщина)', oblast: 'Сумська область', raion: 'Шосткинський', coords: [51.762, 33.467] },
  { patterns: ['очак'], label: 'Очаків', oblast: 'Миколаївська область', raion: 'Миколаївський', coords: [46.618, 31.549] },
  { patterns: ['білопіл'], label: 'Білопілля', oblast: 'Сумська область', raion: 'Сумський', coords: [51.148, 34.303] },
  { patterns: ['глухів'], label: 'Глухів', oblast: 'Сумська область', raion: 'Шосткинський', coords: [51.678, 33.916] },
  { patterns: ['шостк'], label: 'Шостка', oblast: 'Сумська область', raion: 'Шосткинський', coords: [51.863, 33.475] },
  { patterns: ['охтир'], label: 'Охтирка', oblast: 'Сумська область', raion: 'Охтирський', coords: [50.310, 34.899] },
  { patterns: ['конотоп'], label: 'Конотоп', oblast: 'Сумська область', raion: 'Конотопський', coords: [51.240, 33.203] },
  { patterns: ['путивл'], label: 'Путивль', oblast: 'Сумська область', raion: 'Конотопський', coords: [51.334, 33.869] },
  { patterns: ['кролев'], label: 'Кролевець', oblast: 'Сумська область', raion: 'Конотопський', coords: [51.552, 33.377] },
  { patterns: ['бурин'], label: 'Буринь', oblast: 'Сумська область', raion: 'Конотопський', coords: [51.196, 33.831] },
  { patterns: ['ромн', 'ромен'], label: 'Ромни', oblast: 'Сумська область', raion: 'Роменський', coords: [50.742, 33.488] },
  { patterns: ['лебедин'], label: 'Лебедин', oblast: 'Сумська область', raion: 'Сумський', coords: [50.579, 34.487] },
  { patterns: ['тростян'], label: 'Тростянець', oblast: 'Сумська область', raion: 'Охтирський', coords: [50.481, 34.965] },
  { patterns: ['ворожб'], label: 'Ворожба', oblast: 'Сумська область', raion: 'Сумський', coords: [51.173, 34.228] },
  { patterns: ['середин'], label: 'Середина-Буда', oblast: 'Сумська область', raion: 'Шосткинський', coords: [52.185, 34.035] },
  { patterns: ['ямпіл'], label: 'Ямпіль', oblast: 'Сумська область', raion: 'Шосткинський', coords: [51.948, 33.788] },
  { patterns: ['оріхів', 'орехов'], label: 'Оріхів', oblast: 'Запорізька область', raion: 'Пологівський', coords: [47.567, 35.786] },
  { patterns: ['гуляйпол'], label: 'Гуляйполе', oblast: 'Запорізька область', raion: 'Пологівський', coords: [47.661, 36.256] },
  { patterns: ['комишувах'], label: 'Комишуваха', oblast: 'Запорізька область', raion: 'Запорізький', coords: [47.716, 35.519] },
  { patterns: ['степногір'], label: 'Степногірськ', oblast: 'Запорізька область', raion: 'Василівський', coords: [47.589, 35.360] },
  { patterns: ['вільнянс'], label: 'Вільнянськ', oblast: 'Запорізька область', raion: 'Запорізький', coords: [47.943, 35.432] },
  { patterns: ['корюків'], label: 'Корюківка', oblast: 'Чернігівська область', raion: 'Корюківський', coords: [51.773, 32.253] },
  { patterns: ['мен[аиіу]', 'на мену'], label: 'Мена', oblast: 'Чернігівська область', raion: 'Корюківський', coords: [51.522, 32.215] },
  { patterns: ['семенів'], label: 'Семенівка', oblast: 'Чернігівська область', raion: 'Новгород-Сіверський', coords: [52.177, 32.581] },
  { patterns: ['новгород-сівер'], label: 'Новгород-Сіверський', oblast: 'Чернігівська область', raion: 'Новгород-Сіверський', coords: [52.008, 33.274] },
  { patterns: ['ніжин'], label: 'Ніжин', oblast: 'Чернігівська область', raion: 'Ніжинський', coords: [51.043, 31.886] },
  { patterns: ['прилук'], label: 'Прилуки', oblast: 'Чернігівська область', raion: 'Прилуцький', coords: [50.593, 32.388] },
  { patterns: ['бахмач'], label: 'Бахмач', oblast: 'Чернігівська область', raion: 'Ніжинський', coords: [51.181, 32.828] },
  { patterns: ['донец'], label: 'Донецьк', oblast: 'Донецька область', coords: [48.016, 37.803] },
  { patterns: ['маріупол'], label: 'Маріуполь', oblast: 'Донецька область', raion: 'Маріупольський', coords: [47.097, 37.543] },
  { patterns: ['горлівк'], label: 'Горлівка', oblast: 'Донецька область', raion: 'Горлівський', coords: [48.307, 38.030] },
  { patterns: ['волновах'], label: 'Волноваха', oblast: 'Донецька область', raion: 'Волноваський', coords: [47.596, 37.498] },
  { patterns: ['луган'], label: 'Луганськ', oblast: 'Луганська область', coords: [48.574, 39.308] },
  { patterns: ['сіверськодонец', 'сєвєродонец'], label: 'Сіверськодонецьк', oblast: 'Луганська область', raion: 'Сіверськодонецький', coords: [48.948, 38.493] },
  { patterns: ['мелітопол'], label: 'Мелітополь', oblast: 'Запорізька область', raion: 'Мелітопольський', coords: [46.848, 35.367] },
  { patterns: ['бердянс'], label: 'Бердянськ', oblast: 'Запорізька область', raion: 'Бердянський', coords: [46.759, 36.798] },
  { patterns: ['токмак'], label: 'Токмак', oblast: 'Запорізька область', raion: 'Пологівський', coords: [47.252, 35.706] },
  { patterns: ['енергодар'], label: 'Енергодар', oblast: 'Запорізька область', raion: 'Василівський', coords: [47.499, 34.658] },
  { patterns: ['нова каховка', 'каховк'], label: 'Нова Каховка', oblast: 'Херсонська область', raion: 'Каховський', coords: [46.751, 33.348] },
  { patterns: ['олешк'], label: 'Олешки', oblast: 'Херсонська область', raion: 'Херсонський', coords: [46.620, 32.724] },
  { patterns: ['скадовс'], label: 'Скадовськ', oblast: 'Херсонська область', raion: 'Скадовський', coords: [46.115, 32.911] },
  { patterns: ['генічес'], label: 'Генічеськ', oblast: 'Херсонська область', raion: 'Генічеський', coords: [46.175, 34.805] },
  { patterns: ['джанко'], label: 'Джанкой', oblast: 'АР Крим', coords: [45.709, 34.393] },
  { patterns: ['севастопол'], label: 'Севастополь', oblast: 'м. Севастополь', coords: [44.616, 33.525] },
  { patterns: ['керч'], label: 'Керч', oblast: 'АР Крим', coords: [45.356, 36.467] },
  { patterns: ['феодос', 'чауд'], label: 'Феодосія / мис Чауда', oblast: 'АР Крим', coords: [45.031, 35.382] },
  { patterns: ['євпатор'], label: 'Євпаторія', oblast: 'АР Крим', coords: [45.191, 33.367] },
  { patterns: ['сімферопол'], label: 'Сімферополь', oblast: 'АР Крим', coords: [44.952, 34.102] },
  { patterns: ['крим', 'чорне мор', 'чорного мор', 'чорному мор', 'акватор', 'азовськ'], label: 'Південь', oblast: 'АР Крим', coords: [45.85, 33.40] },
  // Зовнішні пускові райони (РФ, Білорусь)
  { patterns: ['таганрог', 'таганроз'], label: 'Таганрог (РФ)', oblast: 'РФ', coords: [47.236, 38.897] },
  { patterns: ['брянськ', 'брянск'], label: 'Брянськ (РФ)', oblast: 'РФ', coords: [53.252, 34.372] },
  { patterns: ['курськ', 'курск'], label: 'Курськ (РФ)', oblast: 'РФ', coords: [51.737, 36.187] },
  { patterns: ['бєлгород', 'белгород'], label: 'Бєлгород (РФ)', oblast: 'РФ', coords: [50.595, 36.587] },
  { patterns: ['воронеж'], label: 'Воронеж (РФ)', oblast: 'РФ', coords: [51.672, 39.184] },
  { patterns: ['м. орел', 'з орла', 'орловськ', 'орловск'], label: 'Орел (РФ)', oblast: 'РФ', coords: [52.967, 36.070] },
  { patterns: ['міллеров', 'миллеров'], label: 'Міллерово (РФ)', oblast: 'РФ', coords: [48.922, 40.398] },
  { patterns: ['приморсько-ахтар', 'приморско-ахтар', 'ахтарськ'], label: 'Приморсько-Ахтарськ (РФ)', oblast: 'РФ', coords: [46.046, 38.174] },
  { patterns: ['єйськ', 'ейск'], label: 'Єйськ (РФ)', oblast: 'РФ', coords: [46.711, 38.274] },
  { patterns: ['ростов'], label: 'Ростов-на-Дону (РФ)', oblast: 'РФ', coords: [47.236, 39.714] },
  { patterns: ['краснодар', 'кубан'], label: 'Краснодар (РФ)', oblast: 'РФ', coords: [45.035, 38.975] },
  { patterns: ['липецьк', 'липецк'], label: 'Липецьк (РФ)', oblast: 'РФ', coords: [52.608, 39.599] },
  { patterns: ['тамбов'], label: 'Тамбов (РФ)', oblast: 'РФ', coords: [52.721, 41.452] },
  { patterns: ['рязан'], label: 'Рязань (РФ)', oblast: 'РФ', coords: [54.629, 39.742] },
  { patterns: ['шаталов'], label: 'Шаталово (РФ)', oblast: 'РФ', coords: [54.340, 32.473] },
  { patterns: ['смоленськ', 'смоленск'], label: 'Смоленськ (РФ)', oblast: 'РФ', coords: [54.782, 32.045] },
  { patterns: ['енгельс', 'энгельс', 'саратов'], label: 'Енгельс / Саратов (РФ)', oblast: 'РФ', coords: [51.482, 46.112] },
  { patterns: ['капустин', 'капустін'], label: 'Капустин Яр (РФ)', oblast: 'РФ', coords: [48.587, 45.747] },
  { patterns: ['моздок'], label: 'Моздок (РФ)', oblast: 'РФ', coords: [43.745, 44.658] },
  { patterns: ['каспій', 'каспий'], label: 'Каспійський напрямок', oblast: 'РФ', coords: [46.2, 46.8] },
  { patterns: ['гомел'], label: 'Гомель (РБ)', oblast: 'Білорусь', coords: [52.441, 30.988] },
  { patterns: ['мозир', 'мозыр'], label: 'Мозир (РБ)', oblast: 'Білорусь', coords: [52.049, 29.245] },
  { patterns: ['білорус', 'беларус'], label: 'Білорусь', oblast: 'Білорусь', coords: [52.1, 29.5] },
];

let cachedAirThreats: AirThreatItem[] = [];
let cachedThreatForecast: any = null;
let lastAirThreatsFetch = 0;

function getRaionAliases(raion: string): string[] {
  const r = raion.toLowerCase();
  if (r === 'самарівський' || r === 'новомосковський') return ['самарівський', 'новомосковський'];
  if (r === 'звягельський' || r === 'новоград-волинський') return ['звягельський', 'новоград'];
  return [r];
}

function isOblastActiveInAlerts(alertsData: any, oblast: string, raion?: string): boolean {
  if (!alertsData || !alertsData.states) return true;
  const info = alertsData.states[oblast];
  if (!info) return oblast === 'м. Київ' ? false : true;
  if (info.enabled) return true;
  const districts = info.districts || {};
  if (raion) {
    const aliases = getRaionAliases(raion);
    for (const [dName, dv] of Object.entries(districts) as [string, any][]) {
      const dn = dName.toLowerCase();
      if (aliases.some((a) => dn.includes(a))) {
        return Boolean(dv && dv.enabled);
      }
    }
  }
  return Object.values(districts).some((dv: any) => dv && dv.enabled);
}

function findActiveYellowTargetInOblast(alertsData: any, oblast: string): { label: string; coords: [number, number] } | null {
  if (!alertsData || !alertsData.states) return null;
  const info = alertsData.states[oblast];
  if (!info || info.enabled || !info.districts) return null;
  const activeDistNames = Object.entries(info.districts)
    .filter(([, dv]: [string, any]) => dv && dv.enabled)
    .map(([dName]) => dName.toLowerCase());
  if (!activeDistNames.length) return null;
  for (const loc of THREAT_LOCATIONS) {
    if (loc.oblast !== oblast || !loc.raion) continue;
    const aliases = getRaionAliases(loc.raion);
    if (activeDistNames.some((dn) => aliases.some((a) => dn.includes(a)))) {
      return { label: loc.label, coords: loc.coords };
    }
  }
  return null;
}

function detectThreatKindFromLower(lower: string): AirThreatItem['kind'] | null {
  const isKab = /(?:^|[^а-яіїєґa-z])(?:каб[иі]?|уаб[иі]?)(?=[^а-яіїєґa-z]|$)|авіабомб|керован.*бомб/i.test(lower);
  const isJetKab = (isKab && /реактивн|турбо|прискорювач|ускорител|умпб|умпк[\-\s]?пд|гром[\-\s]?[еэ]|грім[\-\s]?е|д[\-\s]?30сн|дальнь.*(?:каб|авіабомб)|дальноб.*(?:каб|авиабомб)/i.test(lower))
    || /умпк[\-\s]?пд|гром[\-\s]?[еэ]1|грім[\-\s]?е1|умпб[\-\s]?(?:д[\-\s]?30|5)/i.test(lower);
  const isBallistic = /баліст|баллист|іскандер-м|искандер-м|кинджал|кінжал|с-300|s-300|с-400|s-400/i.test(lower);
  const isBanderol = /бандерол/i.test(lower);
  const isMissile = /ракет|калібр|іскандер|х-101|х-59|х-22|х-55|х-69|циркон|онікс/i.test(lower);
  const isRecon = /розвід|орлан|zala|supercam|суперкам/i.test(lower);
  const isJetDrone = !isJetKab && ((/реактивн/i.test(lower) && /бпла|шахед|shahed|безпілот|дрон/i.test(lower)) || /(?:^|[^а-яіїєґ])турб[ао](?:$|[^а-яіїєґ])/i.test(lower));
  const isDrone = /бпла|шахед|shahed|безпілот|дрон|(?:^|[\s,(])\d+\s*[хx](?=$|[\s.,!])/i.test(lower);
  const isPpo = /працює\s*ппо|робота\s*ппо|збит|збили|сбили|сбито|сбити|знищен|приземлил|відмінусувал|мінус\s*\d|відпрацювал.*ппо/i.test(lower);
  const isExplosion = /вибух|приліт|прильот|гучно|бабах/i.test(lower);
  if (!isKab && !isJetKab && !isBallistic && !isBanderol && !isMissile && !isRecon && !isJetDrone && !isDrone && !isPpo && !isExplosion) return null;
  return isExplosion
    ? 'explosion'
    : (isPpo
      ? 'ppo'
      : (isBallistic
        ? 'ballistic'
        : (isBanderol
          ? 'banderol'
          : (isJetKab ? 'jet_kab' : (isMissile ? 'missile' : (isKab ? 'kab' : (isRecon ? 'recon' : (isJetDrone ? 'jet_drone' : 'drone'))))))));
}

function parseThreatItemsFromText(opts: {
  cleanText: string;
  publishedAt: string;
  url: string;
  id: string;
  sourceHandle: string;
  dniproOnly?: boolean;
  alertsData: any;
  seenKeys: Set<string>;
  cutoffMs: number;
  now: number;
  skipAlertFilter?: boolean;
}): AirThreatItem[] {
  const { cleanText, publishedAt, url, id, sourceHandle, dniproOnly, alertsData, seenKeys, cutoffMs, now, skipAlertFilter } = opts;
  const pubMs = Date.parse(publishedAt);
  if (Number.isFinite(pubMs) && pubMs < cutoffMs) return [];

  const fullLower = cleanText.toLowerCase();
  if (fullLower.includes('відбій') && !fullLower.includes('загроза') && !fullLower.includes('бпла') && !fullLower.includes('ракет') && !fullLower.includes('каб') && !fullLower.includes('вибух') && !fullLower.includes('ппо')) return [];
  if (/(?:влучив\s+у|влучила\s+у|вчительк|дистанційни[йм]\s+урок|наслідк[иі]\s+обстріл|подробиц|загинул[аои]|поранен[оі])/i.test(fullLower) && !/(?:курсом|летит|летять|напрям|рух\s+на|у\s+бік|в\s+бік|загроз|пуск)/i.test(fullLower)) return [];

  const postKind = detectThreatKindFromLower(fullLower);
  if (!postKind) return [];
  const fallbackKind = postKind === 'jet_drone' ? 'drone' : (postKind === 'jet_kab' ? 'kab' : postKind);

  const splitReadyText = cleanText.replace(
    /(?<=[^\s\n])\s+(?=(?:[1-9]\d?\s*-?\s*(?:ая|яя|я|ша|га|тя|та|є|е)?\s+групп?[а-яіїєґ]*|(?:перш[а-яіїєґ]*|перв[а-яіїєґ]*|друг[а-яіїєґ]*|втор[а-яіїєґ]*|трет[а-яіїєґ]*|четверт[а-яіїєґ]*|п['’]?ят[а-яіїєґ]*)\s+групп?[а-яіїєґ]*)(?:\s|$))/gi,
    '\n'
  );
  const segments = splitReadyText
    .split(/\n+|(?=[•▪️⚡🚀🛸💣💥🛡️])/u)
    .map((s) => s.trim())
    .filter((s) => s.length >= 6);
  const lines = segments.length > 0 ? segments : [cleanText];
  const results: AirThreatItem[] = [];

  lines.forEach((seg, segIdx) => {
    const lower = seg.toLowerCase();
    if (lower.includes('відбій') && !lower.includes('загроза') && !lower.includes('бпла') && !lower.includes('ракет') && !lower.includes('каб') && !lower.includes('вибух') && !lower.includes('ппо')) return;
    const kind = detectThreatKindFromLower(lower) || fallbackKind;

    const matched: { label: string; oblast: string; raion?: string; coords: [number, number]; idx: number }[] = [];
    const maskedLower = lower
      .replace(/дніпропетровщ[а-яіїєґ]*/g, (m) => ' '.repeat(m.length))
      .replace(/харківщ[а-яіїєґ]*/g, (m) => ' '.repeat(m.length))
      .replace(/київщ[а-яіїєґ]*/g, (m) => ' '.repeat(m.length));
    for (const loc of THREAT_LOCATIONS) {
      const hay = (loc.label === 'Дніпро' || loc.label === 'Харків' || loc.label === 'Київ') ? maskedLower : lower;
      let bestIdx = -1;
      for (const pat of loc.patterns) {
        let idx = hay.indexOf(pat);
        if (idx !== -1 && pat === 'анд') {
          while (idx !== -1) {
            const beforeOk = idx === 0 || !/[а-яіїєґa-z]/i.test(hay[idx - 1]);
            const afterOk = idx + pat.length >= hay.length || !/[а-яіїєґa-z]/i.test(hay[idx + pat.length]);
            if (beforeOk && afterOk) break;
            idx = hay.indexOf(pat, idx + 1);
          }
        }
        if (idx !== -1 && (bestIdx === -1 || idx < bestIdx)) bestIdx = idx;
      }
      if (bestIdx !== -1 && !matched.some((m) => m.label === loc.label)) {
        matched.push({ label: loc.label, oblast: loc.oblast, raion: loc.raion, coords: loc.coords, idx: bestIdx });
      }
    }
    if (matched.length === 0) return;
    matched.sort((a, b) => a.idx - b.idx);

    const hasSpecificCityInOblast = (obl: string, genericLbl: string) =>
      matched.some((m) => m.oblast === obl && m.label !== genericLbl);
    let filteredMatched = matched.filter((m) => {
      if (m.label === 'Дніпропетровщина' && hasSpecificCityInOblast('Дніпропетровська область', 'Дніпропетровщина')) return false;
      if (m.label === 'Харківщина' && hasSpecificCityInOblast('Харківська область', 'Харківщина')) return false;
      if (m.label === 'Київщина' && hasSpecificCityInOblast('Київська область', 'Київщина')) return false;
      if (m.label === 'Сумщина' && hasSpecificCityInOblast('Сумська область', 'Сумщина')) return false;
      return true;
    });

    // Exclude border-reference mentions like "уздовж кордону з Білоруссю" so they don't become origin/destination
    const borderRefs = filteredMatched.filter((m) => {
      const pre = lower.slice(Math.max(0, m.idx - 24), m.idx);
      return /(?:кордон(?:у|ом|і|а|ів|ах)?|меж(?:і|ею))\s+(?:з|із|зі|у\s+бік|до)\s*$/i.test(pre);
    });
    if (borderRefs.length > 0 && borderRefs.length < filteredMatched.length) {
      const borderSet = new Set(borderRefs.map((b) => b.idx));
      filteredMatched = filteredMatched.filter((m) => !borderSet.has(m.idx));
    }

    const dirSuffix = '(?!\\s+(?:област|[а-яіїєґ\']+щин|запоріжжя|волині|буковини|закарпаття|криму))';
    const explicitWest = new RegExp(`(?:(?:курс(?:ом)?\\s+на|рух\\s+на|в\\s+бік)\\s+захід(?:$|[^а-яіїєґ])|на\\s+захід${dirSuffix}(?:$|[^а-яіїєґ])|західн(?:им|ім)\\s+(?:курсом|напрям)|(?:зі|з)\\s+сходу(?:$|[^а-яіїєґ])|(?:зі|з)\\s+східного\\s+(?:боку|напрям))`, 'i').test(lower);
    const explicitEast = new RegExp(`(?:(?:курс(?:ом)?\\s+на|рух\\s+на|в\\s+бік)\\s+схід(?:$|[^а-яіїєґ])|на\\s+схід${dirSuffix}(?:$|[^а-яіїєґ])|східн(?:им|ім)\\s+(?:курсом|напрям)|(?:із|з)\\s+заходу(?:$|[^а-яіїєґ])|(?:із|з)\\s+західного\\s+(?:боку|напрям))`, 'i').test(lower);
    const explicitSouth = new RegExp(`(?:(?:курс(?:ом)?\\s+на|рух\\s+на|в\\s+бік)\\s+південь(?:$|[^а-яіїєґ])|на\\s+південь${dirSuffix}(?:$|[^а-яіїєґ])|південн(?:им|ім)\\s+(?:курсом|напрям)|(?:із|з)\\s+півночі(?:$|[^а-яіїєґ])|(?:із|з)\\s+північного\\s+(?:боку|напрям))`, 'i').test(lower);
    const explicitNorth = new RegExp(`(?:(?:курс(?:ом)?\\s+на|рух\\s+на|в\\s+бік)\\s+північ(?:$|[^а-яіїєґ])|на\\s+північ${dirSuffix}(?:$|[^а-яіїєґ])|північн(?:им|ім)\\s+(?:курсом|напрям)|(?:із|з)\\s+півдня(?:$|[^а-яіїєґ])|(?:із|з)\\s+південного\\s+(?:боку|напрям))`, 'i').test(lower);

    const isUkrainianStrike = /(?:українськ(?:ою|им|их|ий|а)\s+(?:балістик|ракет|бпла|дрон)|наш(?:а|ою|их|ими)\s+(?:балістик|ракет|бпла|дрон)|в['’]?їбал[аои]?|відпрацювал[аи]?\s+по|удар\s+по\s+(?:луганськ|донецьк|крим|маріупол|бердянськ|мелітопол|токмак|бєлгород|воронеж|ростов|таганрог))/i.test(lower);

    // Preposition-aware & course-aware swap: "для/загроза/по/на <Target> ... з/із/через/від/біля <Source>"
    let secondWasSource = false;
    let firstWasTarget = false;
    if (filteredMatched.length >= 2) {
      const firstPrefix = lower.slice(Math.max(0, filteredMatched[0].idx - 16), filteredMatched[0].idx);
      const secondPrefix = lower.slice(Math.max(0, filteredMatched[1].idx - 16), filteredMatched[1].idx);
      const firstIsTarget = /(?:^|\s)(для|загроза|по|у напрямку|в бік|на)\s*$/i.test(firstPrefix);
      const secondIsTarget = /(?:^|\s)(для|загроза|по|у напрямку|в бік|на)\s*$/i.test(secondPrefix);
      firstWasTarget = firstIsTarget;
      const firstIsSource = /(?:^|\s)(з|із|зі|від|з боку)\s*$/i.test(firstPrefix);
      const secondIsStrictSource = /(?:^|\s)(з|із|зі|від|з боку)\s*$/i.test(secondPrefix);
      const secondIsSource = secondIsStrictSource || /(?:^|\s)(через|біля|поблизу|район[іу])\s*$/i.test(secondPrefix);
      const secondIsExternalOrigin =
        !isUkrainianStrike &&
        (filteredMatched[1].oblast === 'РФ' || filteredMatched[1].oblast === 'Білорусь') &&
        filteredMatched[0].oblast !== 'РФ' &&
        filteredMatched[0].oblast !== 'Білорусь';
      const secondIsParallel = /(?:(?:^|\s)(?:та|і|й|або)|,)\s*$/i.test(secondPrefix) && !/(?:^|\s)(?:на|в|у|до|через|бік|напрямку)\s*$/i.test(secondPrefix);
      secondWasSource = secondIsSource || secondIsExternalOrigin;
      const westSwap = explicitWest && filteredMatched[0].coords[1] < filteredMatched[1].coords[1] - 0.15;
      const eastSwap = explicitEast && filteredMatched[0].coords[1] > filteredMatched[1].coords[1] + 0.15;
      if (
        (firstIsTarget && secondIsSource) ||
        (secondIsStrictSource && !firstIsSource) ||
        secondIsExternalOrigin ||
        (secondIsSource && (westSwap || eastSwap)) ||
        (firstIsTarget && !secondIsTarget && (westSwap || eastSwap))
      ) {
        filteredMatched = [filteredMatched[1], filteredMatched[0]];
      } else if (secondIsParallel) {
        filteredMatched = [filteredMatched[filteredMatched.length - 1]];
      }
    }

    let sourceLoc = filteredMatched[0];
    let targetLoc = filteredMatched[filteredMatched.length - 1];

    // Anti-rear-to-front & course-contradiction guard
    let forceSinglePoint = false;
    if (filteredMatched.length >= 2 && kind !== 'explosion' && kind !== 'ppo') {
      const spanDeg = Math.hypot(targetLoc.coords[0] - sourceLoc.coords[0], targetLoc.coords[1] - sourceLoc.coords[1]);
      const isExternalOrigin = sourceLoc.oblast === 'РФ' || sourceLoc.oblast === 'Білорусь' || sourceLoc.oblast === 'АР Крим';
      const bothExternal = (sourceLoc.oblast === 'РФ' || sourceLoc.oblast === 'Білорусь') && (targetLoc.oblast === 'РФ' || targetLoc.oblast === 'Білорусь');
      const maxSpanDeg = kind === 'kab' ? 0.95 : (kind === 'jet_kab' ? 2.8 : (isExternalOrigin ? 9.5 : 4.5));
      const fliesEastFromRear = !isExternalOrigin && sourceLoc.coords[1] < targetLoc.coords[1] - 1.2 && !explicitEast;
      const contradictsCourse =
        (explicitWest && sourceLoc.coords[1] < targetLoc.coords[1] - 0.15) ||
        (explicitEast && sourceLoc.coords[1] > targetLoc.coords[1] + 0.15) ||
        (explicitNorth && sourceLoc.coords[0] > targetLoc.coords[0] + 0.15) ||
        (explicitSouth && sourceLoc.coords[0] < targetLoc.coords[0] - 0.15);
      if (bothExternal || fliesEastFromRear || spanDeg > maxSpanDeg || contradictsCourse) {
        if (bothExternal) {
          targetLoc = sourceLoc;
        } else if (contradictsCourse && (secondWasSource || firstWasTarget)) {
          targetLoc = sourceLoc;
        } else if (!isOblastActiveInAlerts(alertsData, targetLoc.oblast, targetLoc.raion) && isOblastActiveInAlerts(alertsData, sourceLoc.oblast, sourceLoc.raion)) {
          targetLoc = sourceLoc;
        }
        forceSinglePoint = true;
      }
    }

    if (dniproOnly && targetLoc.oblast !== 'Дніпропетровська область') return;
    if (!skipAlertFilter && !isOblastActiveInAlerts(alertsData, targetLoc.oblast, targetLoc.raion)) return;

    // If a generic oblast marker was matched (e.g. "Сумщина", "Харківщина") and the oblast is only yellow in specific districts, aim at an active yellow district — unless text specifies a cardinal side ("на півночі Київщини")
    const inNorth = /(?:^|[^а-яіїєґ])(?:на|у|в)\s+півночі(?:$|[^а-яіїєґ])/i.test(lower);
    const inSouth = /(?:^|[^а-яіїєґ])(?:на|у|в)\s+півдні(?:$|[^а-яіїєґ])/i.test(lower);
    const inEast = /(?:^|[^а-яіїєґ])(?:на|у|в)\s+сході(?:$|[^а-яіїєґ])/i.test(lower);
    const inWest = /(?:^|[^а-яіїєґ])(?:на|у|в)\s+заході(?:$|[^а-яіїєґ])/i.test(lower);
    const hasRegionalSide = inNorth || inSouth || inEast || inWest;
    const isGenericOblastLabel = /(?:щина|область)$/i.test(targetLoc.label);
    if (!targetLoc.raion && isGenericOblastLabel && !hasRegionalSide) {
      const yellowSub = findActiveYellowTargetInOblast(alertsData, targetLoc.oblast);
      if (yellowSub) {
        targetLoc = { ...targetLoc, label: yellowSub.label, coords: yellowSub.coords };
      }
    }

    let from: [number, number];
    let to: [number, number];
    let orbit = false;
    let labelText = filteredMatched.map((m) => m.label).join(' → ');
    if (kind === 'explosion' || kind === 'ppo') {
      to = targetLoc.coords;
      from = to;
      labelText = targetLoc.label;
    } else if (filteredMatched.length >= 2 && !forceSinglePoint) {
      from = sourceLoc.coords;
      to = targetLoc.coords;
      labelText = `${sourceLoc.label} → ${targetLoc.label}`;
    } else if (/кружля|кружит|накруж|навколо|маневру|біля\s|поблизу|над\s|в районі|в районе/i.test(lower)) {
      let pt = targetLoc.coords;
      if (/північн/i.test(lower)) pt = [Number((pt[0] + 0.45).toFixed(3)), pt[1]];
      else if (/південн/i.test(lower)) pt = [Number((pt[0] - 0.45).toFixed(3)), pt[1]];
      to = pt;
      from = to;
      orbit = true;
      labelText = targetLoc.label;
    } else if (targetLoc.oblast === 'РФ' || targetLoc.oblast === 'Білорусь') {
      from = targetLoc.coords;
      labelText = targetLoc.label;
      const vLat = 48.8 - from[0];
      const vLng = 33.5 - from[1];
      const vLen = Math.hypot(vLat, vLng) || 1;
      to = [
        Number((from[0] + (vLat / vLen) * 0.85).toFixed(3)),
        Number((from[1] + (vLng / vLen) * 0.85).toFixed(3))
      ];
    } else {
      let pt: [number, number] = targetLoc.coords;
      if (!targetLoc.raion && isGenericOblastLabel && hasRegionalSide) {
        let oLat = 0;
        let oLng = 0;
        if (inNorth) oLat = targetLoc.oblast === 'Київська область' ? 0.78 : 0.55;
        else if (inSouth) oLat = -0.5;
        if (inEast) oLng = 0.55;
        else if (inWest) oLng = -0.55;
        if (oLat || oLng) pt = [Number((pt[0] + oLat).toFixed(3)), Number((pt[1] + oLng).toFixed(3))];
      }
      to = pt;
      labelText = targetLoc.label;
      const isUkStrikeSingle = /(?:українськ(?:ою|им|их|ий|а)\s+(?:балістик|ракет|бпла|дрон)|наш(?:а|ою|их|ими)\s+(?:балістик|ракет|бпла|дрон)|в['’]?їбал[аои]?|відпрацювал[аи]?\s+по|удар\s+по\s+(?:луганськ|донецьк|крим|маріупол|бердянськ|мелітопол|токмак|бєлгород|воронеж|ростов|таганрог))/i.test(lower);
      const isSouthernOblast = ['Запорізька область', 'Херсонська область', 'Миколаївська область', 'Одеська область', 'АР Крим', 'м. Севастополь'].includes(targetLoc.oblast);
      const isEasternOblast = ['Донецька область', 'Луганська область', 'Дніпропетровська область'].includes(targetLoc.oblast);
      let dLat = isUkStrikeSingle ? 0.2 : (isSouthernOblast ? (kind === 'kab' ? -0.48 : (kind === 'jet_kab' ? -1.0 : -0.75)) : (isEasternOblast ? -0.15 : (kind === 'kab' ? 0.45 : (kind === 'jet_kab' ? 0.9 : 0.55))));
      let dLng = isUkStrikeSingle ? -1.1 : (isSouthernOblast ? (kind === 'kab' ? 0.22 : (kind === 'jet_kab' ? 0.45 : 0.35)) : (kind === 'kab' ? 0.5 : (kind === 'jet_kab' ? 1.0 : 0.95)));
      const regionSuffix = '(?!\\s+(?:област|[а-яіїєґ\']+щин|запоріжжя|волині|буковини|закарпаття|криму))';
      const courseMatch = lower.match(/(?:курс(?:ом)?(?:\s+на)?|напрям(?:ок|ком)?(?:\s+на)?|рух(?:\s+на)?|в\s+бік)\s+([а-яіїєґ\-]+)/i);
      const cw = courseMatch ? courseMatch[1] : '';
      if (/південн?о[\-\s]?захід/.test(cw)) { dLat = 0.72; dLng = 0.72; }
      else if (/південн?о[\-\s]?схід/.test(cw)) { dLat = 0.72; dLng = -0.72; }
      else if (/північн?о[\-\s]?захід/.test(cw)) { dLat = -0.72; dLng = 0.72; }
      else if (/північн?о[\-\s]?схід/.test(cw)) { dLat = -0.72; dLng = -0.72; }
      else if (new RegExp(`(?:(?:курс(?:ом)?\\s+на|в\\s+бік)\\s+захід(?:$|[^а-яіїєґ])|на\\s+захід${regionSuffix}(?:$|[^а-яіїєґ])|(?:західн(?:им|ім|ого|ому|ий)\\s+(?:курсом|напрям)|курс(?:ом)?\\s+західн))`, 'i').test(lower)) { dLat = 0.08; dLng = 0.95; }
      else if (new RegExp(`(?:(?:курс(?:ом)?\\s+на|в\\s+бік)\\s+схід(?:$|[^а-яіїєґ])|на\\s+схід${regionSuffix}(?:$|[^а-яіїєґ])|(?:східн(?:им|ім|ого|ому|ий)\\s+(?:курсом|напрям)|курс(?:ом)?\\s+східн))`, 'i').test(lower)) { dLat = 0.08; dLng = -0.95; }
      else if (new RegExp(`(?:(?:курс(?:ом)?\\s+на|в\\s+бік)\\s+південь(?:$|[^а-яіїєґ])|на\\s+південь${regionSuffix}(?:$|[^а-яіїєґ])|(?:південн(?:им|ім|ого|ому|ий)\\s+(?:курсом|напрям)|курс(?:ом)?\\s+південн))`, 'i').test(lower)) { dLat = 0.85; dLng = 0.15; }
      else if (new RegExp(`(?:(?:курс(?:ом)?\\s+на|в\\s+бік)\\s+північ(?:$|[^а-яіїєґ])|на\\s+північ${regionSuffix}(?:$|[^а-яіїєґ])|(?:північн(?:им|ім|ого|ому|ий)\\s+(?:курсом|напрям)|курс(?:ом)?\\s+північн))`, 'i').test(lower)) { dLat = -0.85; dLng = 0.15; }
      else if (kind !== 'kab' && /(?:з\s+півдня|із\s+півдня|з\s+моря|з\s+акваторії|токмак|мелітоп)/i.test(lower)) { dLat = -0.85; dLng = 0.25; }
      else if (kind !== 'kab' && /(?:з\s+півночі|із\s+півночі)/i.test(lower)) { dLat = 0.85; dLng = 0.2; }
      else if (kind !== 'kab' && /(?:зі\s+сходу|з\s+сходу)/i.test(lower)) { dLat = 0.15; dLng = 0.95; }
      else if (kind !== 'kab' && /(?:із\s+заходу|з\s+заходу)/i.test(lower)) { dLat = 0.1; dLng = -0.95; }
      from = [Number((to[0] + dLat).toFixed(3)), Number((to[1] + dLng).toFixed(3))];
    }

    const dedupKey = `${kind}|${targetLoc.label}|${Math.floor((pubMs || now) / 180000)}`;
    if (seenKeys.has(dedupKey)) return;
    seenKeys.add(dedupKey);

    results.push({
      id: `${id}_${segIdx}`,
      kind,
      from,
      to,
      orbit,
      label: labelText,
      oblast: targetLoc.oblast,
      raion: targetLoc.raion || '',
      text: seg.slice(0, 220),
      publishedAt,
      url,
      sourceHandle,
    });
  });

  return results;
}

const DAILY_STATS_FILE = path.join(process.cwd(), '.cache', 'daily-threat-stats.json');

let dailyThreatStats: {
  date: string;
  seenKeys: Set<string>;
  counts: Record<string, number>;
  hourly: Record<string, Record<string, number>>;
  byOblast: Record<string, { total: number; counts: Record<string, number>; hourly: Record<string, Record<string, number>> }>;
  officialShotDown: number;
} = {
  date: '',
  seenKeys: new Set(),
  counts: { drone: 0, jet_drone: 0, missile: 0, banderol: 0, ballistic: 0, kab: 0, jet_kab: 0, recon: 0, explosion: 0, ppo: 0 },
  hourly: {},
  byOblast: {},
  officialShotDown: 0,
};

try {
  if (fs.existsSync(DAILY_STATS_FILE)) {
    const saved = JSON.parse(fs.readFileSync(DAILY_STATS_FILE, 'utf-8'));
    if (saved && saved.date && Array.isArray(saved.seenKeys) && saved.counts) {
      dailyThreatStats = {
        date: String(saved.date),
        seenKeys: new Set(saved.seenKeys),
        counts: saved.counts,
        hourly: saved.hourly && typeof saved.hourly === 'object' ? saved.hourly : {},
        byOblast: saved.byOblast && typeof saved.byOblast === 'object' ? saved.byOblast : {},
        officialShotDown: Number(saved.officialShotDown) || 0,
      };
    }
  }
} catch { /* ignore */ }

function parseOfficialShotDownFromText(text: string): number {
  const lower = String(text || '').toLowerCase();
  if (!/(збит[оі]|подавлен[оі]|знищен[оі])/i.test(lower)) return 0;
  let sum = 0;
  const re1 = /(?:збит[оі]|подавлен[оі]|знищен[оі])[^0-9\n]{0,30}?(\d{1,4})\s*(?:із|из|\/|\s)*(?:\d{1,4}\s*)?(?:ворож|ударн|бпла|безпілот|шахед|ракет|ціл)/gi;
  let m: RegExpExecArray | null;
  while ((m = re1.exec(lower)) !== null) {
    const n = Number(m[1]);
    if (Number.isFinite(n) && n > 0 && n < 2000) sum += n;
  }
  return sum;
}

function getKyivDayInfo(ms = Date.now()): { dateStr: string; startOfDayUtcMs: number } {
  const fmt = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Kyiv',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });
  const parts: Record<string, string> = {};
  fmt.formatToParts(new Date(ms)).forEach((p) => { parts[p.type] = p.value; });
  const dateStr = `${parts.year}-${parts.month}-${parts.day}`;
  const hr = parts.hour === '24' ? 0 : Number(parts.hour);
  const localAsUtc = Date.UTC(Number(parts.year), Number(parts.month) - 1, Number(parts.day), hr, Number(parts.minute), Number(parts.second));
  const offsetMs = localAsUtc - ms;
  const startOfDayUtcMs = Date.UTC(Number(parts.year), Number(parts.month) - 1, Number(parts.day), 0, 0, 0) - offsetMs;
  return { dateStr, startOfDayUtcMs };
}

function recordDailyThreatItems(items: AirThreatItem[], nowMs: number, officialSummaries: { url: string; publishedAt: string; count: number }[] = []) {
  const { dateStr } = getKyivDayInfo(nowMs);
  if (dailyThreatStats.date !== dateStr) {
    dailyThreatStats = {
      date: dateStr,
      seenKeys: new Set(),
      counts: { drone: 0, jet_drone: 0, missile: 0, banderol: 0, ballistic: 0, kab: 0, jet_kab: 0, recon: 0, explosion: 0, ppo: 0 },
      hourly: {},
      byOblast: {},
      officialShotDown: 0,
    };
  }
  if (!dailyThreatStats.byOblast) dailyThreatStats.byOblast = {};
  for (const os of officialSummaries) {
    const pubMs = Date.parse(os.publishedAt) || nowMs;
    if (getKyivDayInfo(pubMs).dateStr !== dateStr || os.count <= 0) continue;
    const oKey = `official|${os.url}`;
    if (dailyThreatStats.seenKeys.has(oKey)) continue;
    dailyThreatStats.seenKeys.add(oKey);
    dailyThreatStats.officialShotDown = (dailyThreatStats.officialShotDown || 0) + os.count;
  }
  for (const item of items) {
    const pubMs = Date.parse(item.publishedAt) || nowMs;
    if (getKyivDayInfo(pubMs).dateStr !== dateStr) continue;
    const toKey = Array.isArray(item.to) && item.to.length >= 2
      ? `${Number(item.to[0]).toFixed(2)},${Number(item.to[1]).toFixed(2)}`
      : item.label;
    const bucket = Math.floor(pubMs / (15 * 60 * 1000));
    const key = `${item.kind}|${toKey}|${bucket}`;
    const alreadySeen = dailyThreatStats.seenKeys.has(key);
    if (!alreadySeen) {
      dailyThreatStats.seenKeys.add(key);
      dailyThreatStats.counts[item.kind] = (dailyThreatStats.counts[item.kind] || 0) + 1;
      const hrKey = String(Number(new Intl.DateTimeFormat('en-US', { timeZone: 'Europe/Kyiv', hour: '2-digit', hour12: false }).format(new Date(pubMs))) % 24);
      if (!dailyThreatStats.hourly[hrKey]) dailyThreatStats.hourly[hrKey] = {};
      dailyThreatStats.hourly[hrKey][item.kind] = (dailyThreatStats.hourly[hrKey][item.kind] || 0) + 1;
      const ob = item.oblast;
      if (ob && ob !== 'РФ' && ob !== 'Білорусь') {
        if (!dailyThreatStats.byOblast[ob]) dailyThreatStats.byOblast[ob] = { total: 0, counts: {}, hourly: {} };
        const obEntry = dailyThreatStats.byOblast[ob];
        obEntry.counts[item.kind] = (obEntry.counts[item.kind] || 0) + 1;
        if (item.kind !== 'explosion' && item.kind !== 'ppo') obEntry.total = (obEntry.total || 0) + 1;
        if (!obEntry.hourly[hrKey]) obEntry.hourly[hrKey] = {};
        obEntry.hourly[hrKey][item.kind] = (obEntry.hourly[hrKey][item.kind] || 0) + 1;
      }
    }
  }
  reconcileDailyHourly();
  try {
    fs.mkdirSync(path.dirname(DAILY_STATS_FILE), { recursive: true });
    fs.writeFileSync(DAILY_STATS_FILE, JSON.stringify({
      date: dailyThreatStats.date,
      seenKeys: Array.from(dailyThreatStats.seenKeys),
      counts: dailyThreatStats.counts,
      hourly: dailyThreatStats.hourly,
      byOblast: dailyThreatStats.byOblast,
      officialShotDown: dailyThreatStats.officialShotDown || 0,
    }));
  } catch { /* ignore */ }
}

const DAILY_HISTORY_FILE = path.join(process.cwd(), '.cache', 'daily-threat-history.json');
let lastThreatSheetSyncMs = 0;

function saveDailyThreatHistoryLocal(payload: { date: string; total: number; shotDown: number; counts: Record<string, number>; hourly: Record<string, Record<string, number>>; byOblast?: Record<string, any> }) {
  try {
    let hist: Record<string, any> = {};
    if (fs.existsSync(DAILY_HISTORY_FILE)) {
      hist = JSON.parse(fs.readFileSync(DAILY_HISTORY_FILE, 'utf-8')) || {};
    }
    hist[payload.date] = payload;
    const keys = Object.keys(hist).sort().reverse().slice(0, 45);
    const trimmed: Record<string, any> = {};
    keys.forEach((k) => { trimmed[k] = hist[k]; });
    fs.mkdirSync(path.dirname(DAILY_HISTORY_FILE), { recursive: true });
    fs.writeFileSync(DAILY_HISTORY_FILE, JSON.stringify(trimmed));
  } catch { /* ignore */ }
}

function reconcileDailyHourly() {
  const c = dailyThreatStats.counts || {};
  const h = dailyThreatStats.hourly || {};
  const kinds = ['drone', 'jet_drone', 'missile', 'banderol', 'ballistic', 'kab', 'jet_kab', 'recon'];
  for (const k of kinds) {
    const target = c[k] || 0;
    const hrs = Object.keys(h).sort((a, b) => Number(b) - Number(a));
    let sum = hrs.reduce((acc, hr) => acc + (h[hr]?.[k] || 0), 0);
    while (sum > target) {
      let changed = false;
      for (const hr of hrs) {
        if (sum <= target) break;
        if (h[hr] && (h[hr][k] || 0) > 0) {
          h[hr][k] -= 1;
          sum -= 1;
          changed = true;
        }
      }
      if (!changed) break;
    }
    if (sum < target) {
      const diff = target - sum;
      const ascHrs = Object.keys(h).sort((a, b) => Number(a) - Number(b));
      const targetHr = ascHrs.find((hr) => (h[hr]?.[k] || 0) > 0)
        || ascHrs[0]
        || String(Number(new Intl.DateTimeFormat('en-US', { timeZone: 'Europe/Kyiv', hour: '2-digit', hour12: false }).format(new Date())) % 24);
      if (!h[targetHr]) h[targetHr] = {};
      h[targetHr][k] = (h[targetHr][k] || 0) + diff;
    }
  }
}

function getDailyStatsPayload() {
  reconcileDailyHourly();
  const c = dailyThreatStats.counts;
  const total = (c.drone || 0) + (c.jet_drone || 0) + (c.missile || 0) + (c.banderol || 0) + (c.ballistic || 0) + (c.kab || 0) + (c.recon || 0);
  const shotDown = (dailyThreatStats.officialShotDown || 0) + (c.ppo || 0);
  return { date: dailyThreatStats.date, total, shotDown, counts: { ...c }, hourly: dailyThreatStats.hourly || {}, byOblast: dailyThreatStats.byOblast || {} };
}

function computeThreatForecast(
  threats: AirThreatItem[],
  alertsData: any,
  recentPosts: { cleanText: string; pubMs: number; handle: string }[],
  now: number,
) {
  let mig31k = false;
  let strategicAviation = false;
  let seaCarriers = false;
  let ballisticTrigger = false;
  let tacticalAviation = false;

  const tacticalCutoffMs = now - 40 * 60 * 1000;
  for (const p of recentPosts) {
    const t = (p.cleanText || '').toLowerCase();
    if (!t || (t.includes('відбій') && !t.includes('загроз') && !t.includes('зліт') && !t.includes('пуск'))) continue;
    if (/міг-?31|миг-?31/i.test(t)) mig31k = true;
    if (/ту-?95|ту-?22|стратегічн.*авіац/i.test(t)) strategicAviation = true;
    if (/калібр|ракетоносі[їй]/i.test(t)) seaCarriers = true;
    if (/загроз[аи]\s+(?:застосування\s+)?баліст|балістичн.*загроз/i.test(t)) ballisticTrigger = true;
    if ((!Number.isFinite(p.pubMs) || p.pubMs >= tacticalCutoffMs) && /тактичн.*авіац/i.test(t)) tacticalAviation = true;
  }

  let missileCount = 0;
  let strikeDroneCount = 0;
  let reconCount = 0;
  let kabCount = 0;
  const oblastHits = new Map<string, number>();

  for (const thr of threats) {
    if (!thr) continue;
    if (thr.kind === 'missile' || thr.kind === 'ballistic' || thr.kind === 'banderol') missileCount += 1;
    else if (thr.kind === 'drone' || thr.kind === 'jet_drone') strikeDroneCount += 1;
    else if (thr.kind === 'recon') reconCount += 1;
    else if (thr.kind === 'kab' || thr.kind === 'jet_kab') kabCount += 1;

    if (thr.oblast && thr.oblast !== 'РФ' && thr.oblast !== 'Білорусь') {
      oblastHits.set(thr.oblast, (oblastHits.get(thr.oblast) || 0) + 1);
    }
  }
  const droneCount = strikeDroneCount + reconCount;

  const STATIC_RED_OBLASTS = new Set(['АР Крим', 'Автономна Республіка Крим', 'м. Севастополь', 'Севастополь', 'Луганська область']);
  let activeRedCount = 0;
  let yellowCount = 0;
  const regionScores = new Map<string, { oblast: string; status: 'red' | 'yellow' | 'green'; threats: number; weight: number }>();

  const states = (alertsData && alertsData.states) ? alertsData.states : {};
  for (const [oblast, info] of Object.entries(states) as [string, any][]) {
    if (!info) continue;
    const isStaticRed = STATIC_RED_OBLASTS.has(oblast);
    const isRed = Boolean(info.enabled);
    const districts = info.districts || {};
    const isYellow = !isRed && Object.values(districts).some((dv: any) => dv && dv.enabled);
    if (isRed && !isStaticRed) activeRedCount += 1;
    else if (isYellow) yellowCount += 1;

    const thrHits = oblastHits.get(oblast) || 0;
    const st: 'red' | 'yellow' | 'green' = isRed ? 'red' : (isYellow ? 'yellow' : 'green');
    const alertWeight = isStaticRed ? 0 : (isRed ? 2 : (isYellow ? 1 : 0));
    const weight = thrHits * 4 + alertWeight;
    if (weight > 0) {
      regionScores.set(oblast, { oblast, status: st, threats: thrHits, weight });
    }
  }
  for (const [oblast, thrHits] of oblastHits.entries()) {
    if (!regionScores.has(oblast)) {
      regionScores.set(oblast, { oblast, status: 'yellow', threats: thrHits, weight: thrHits * 4 });
    }
  }

  const kyivHour = Number(
    new Date(now).toLocaleString('en-US', { timeZone: 'Europe/Kyiv', hour: 'numeric', hour12: false }),
  ) % 24;
  const isNightWindow = kyivHour >= 22 || kyivHour < 6;
  const hasRealActivity =
    mig31k || strategicAviation || seaCarriers || ballisticTrigger || tacticalAviation ||
    missileCount > 0 || strikeDroneCount > 0 || kabCount > 0 || activeRedCount > 0;

  let score = 0;
  const reasons: { uk: string; ru: string; en: string }[] = [];

  if (mig31k) {
    score += 30;
    reasons.push({ uk: 'Згадка МіГ-31К у зведеннях (загроза Кинджалів)', ru: 'Упоминание МиГ-31К в сводках (угроза Кинжалов)', en: 'MiG-31K activity reported (Kinzhal risk)' });
  }
  if (strategicAviation) {
    score += 30;
    reasons.push({ uk: 'Активність стратегічної авіації (Ту-95МС / Ту-22М3)', ru: 'Активность стратегической авиации (Ту-95МС / Ту-22М3)', en: 'Strategic aviation activity (Tu-95MS / Tu-22M3)' });
  }
  if (seaCarriers) {
    score += 18;
    reasons.push({ uk: 'Загроза морських ракетоносіїв / «Калібрів»', ru: 'Угроза морских ракетоносителей / «Калибров»', en: 'Sea-launched Kalibr missile risk' });
  }
  if (ballisticTrigger) {
    score += 25;
    reasons.push({ uk: 'Попередження про загрозу балістики', ru: 'Предупреждение об угрозе баллистики', en: 'Ballistic threat warning active' });
  }
  if (missileCount > 0) {
    score += Math.min(35, missileCount * 15);
    reasons.push({ uk: `Активні ракетні цілі на карті: ${missileCount}`, ru: `Активные ракетные цели на карте: ${missileCount}`, en: `Active missile targets on map: ${missileCount}` });
  }
  if (droneCount > 0) {
    score += Math.min(25, Math.round(strikeDroneCount * 2.5 + reconCount * 1));
    if (strikeDroneCount >= 6) {
      reasons.push({ uk: `Активна хвиля БПЛА на карті: ${droneCount}`, ru: `Активная волна БПЛА на карте: ${droneCount}`, en: `Active UAV wave on map: ${droneCount}` });
    } else {
      reasons.push({ uk: `Окремі БПЛА на карті: ${droneCount}`, ru: `Отдельные БПЛА на карте: ${droneCount}`, en: `Individual UAVs on map: ${droneCount}` });
    }
  }
  if (kabCount > 0 || tacticalAviation) {
    score += kabCount > 0 ? Math.min(12, 3 + kabCount * 2) : 5;
    reasons.push({ uk: `Активність тактичної авіації / КАБ у прикордонні`, ru: `Активность тактической авиации / КАБ у границы`, en: `Tactical aviation / KAB activity near borders` });
  }
  if (activeRedCount + yellowCount > 0) {
    score += Math.min(20, Math.round(activeRedCount * 2 + yellowCount * 0.5));
    reasons.push({ uk: `Тривоги зараз (без ТОТ): ${activeRedCount} обласних, ${yellowCount} часткових`, ru: `Тревоги сейчас (без ВОТ): ${activeRedCount} областных, ${yellowCount} частичных`, en: `Active alerts (excl. occupied): ${activeRedCount} full, ${yellowCount} partial` });
  }
  if (isNightWindow && hasRealActivity) {
    score += 10;
    reasons.push({ uk: 'Нічне вікно підвищеної активності БПЛА (22:00–06:00)', ru: 'Ночное окно повышенной активности БПЛА (22:00–06:00)', en: 'Nighttime UAV activity window (22:00–06:00)' });
  }

  if (reasons.length === 0) {
    reasons.push({ uk: 'Активних пусків та хвиль у зведеннях не зафіксовано', ru: 'Активных пусков и волн в сводках не зафиксировано', en: 'No active launches or waves reported' });
  }

  score = Math.max(0, Math.min(100, Math.round(score)));
  const level: 'low' | 'elevated' | 'high' | 'critical' =
    score >= 80 ? 'critical' : (score >= 55 ? 'high' : (score >= 35 ? 'elevated' : 'low'));

  const topRegions = Array.from(regionScores.values())
    .sort((a, b) => b.weight - a.weight)
    .slice(0, 6);

  return {
    score,
    level,
    reasons,
    topRegions,
    triggers: { mig31k, strategicAviation, seaCarriers, ballisticTrigger, tacticalAviation },
    updatedAt: new Date(now).toISOString(),
  };
}

app.get('/api/air-threats', async (_req, res) => {
  const now = Date.now();
  if (now - lastAirThreatsFetch < 45000 && cachedAirThreats.length >= 0 && lastAirThreatsFetch > 0) {
    return res.json({ success: true, source: '@kpszsu', updatedAt: new Date(lastAirThreatsFetch).toISOString(), threats: cachedAirThreats, dailyStats: getDailyStatsPayload(), forecast: cachedThreatForecast });
  }

  try {
    const threatSources = [
      { handle: 'kpszsu', dniproOnly: false },
      { handle: 'tlknewsua', dniproOnly: false },
      { handle: 'vanek_nikolaev', dniproOnly: false },
      { handle: 'war_monitor', dniproOnly: false },
      { handle: 'timofii_kucher', dniproOnly: true },
      { handle: 'zliyEkran', dniproOnly: true },
      { handle: 'dnipro_alerts', dniproOnly: true },
    ];
    const [alertsData, ...htmlResponses] = await Promise.all([
      fetchLiveAirAlerts(),
      ...threatSources.map((src) =>
        fetch(`https://t.me/s/${src.handle}`, {
          headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' },
          signal: AbortSignal.timeout(3500),
        }).then((r) => (r.ok ? r.text() : '')).catch(() => ''),
      ),
    ]);
    const cutoffMs = now - 25 * 60 * 1000;
    const { startOfDayUtcMs } = getKyivDayInfo(now);
    const parsed: AirThreatItem[] = [];
    const dailyItems: AirThreatItem[] = [];
    const recentPosts: { cleanText: string; pubMs: number; handle: string }[] = [];
    const forecastCutoffMs = now - 90 * 60 * 1000;
    const officialSummaries: { url: string; publishedAt: string; count: number }[] = [];
    const seenKeys = new Set<string>();
    const dailySeenKeys = new Set<string>();

    threatSources.forEach((src, srcIdx) => {
      const html = htmlResponses[srcIdx];
      if (!html) return;
      const blocks = html.split('tgme_widget_message_wrap').slice(-20).reverse();
      for (let i = 0; i < blocks.length; i++) {
        const block = blocks[i];
        const textMatch = block.match(/tgme_widget_message_text[^>]*>([\s\S]*?)<\/div>/i);
        if (!textMatch) continue;
        const cleanText = decodeHtmlEntities(
          textMatch[1].replace(/<br\s*\/?>/gi, '\n').replace(/<\/p>/gi, '\n').replace(/<[^>]+>/g, ' '),
        ).replace(/[ \t]+/g, ' ').trim();

        const timeMatch = block.match(/<time[^>]*datetime="([^"]+)"/i);
        const publishedAt = timeMatch ? timeMatch[1] : new Date().toISOString();
        const linkMatch = block.match(/class="tgme_widget_message_date"[^>]*href="([^"]+)"/i);
        const pubMs = Date.parse(publishedAt);
        const itemUrl = linkMatch ? linkMatch[1] : `https://t.me/s/${src.handle}`;
        if (!Number.isFinite(pubMs) || pubMs >= forecastCutoffMs) {
          recentPosts.push({ cleanText, pubMs: pubMs || now, handle: src.handle });
        }
        if (src.handle === 'kpszsu') {
          const officialCount = parseOfficialShotDownFromText(cleanText);
          if (officialCount > 0) officialSummaries.push({ url: itemUrl, publishedAt, count: officialCount });
        }
        const dayItems = parseThreatItemsFromText({
          cleanText,
          publishedAt,
          url: itemUrl,
          id: `thr_${src.handle}_${i}_${pubMs || now}`,
          sourceHandle: `@${src.handle}`,
          dniproOnly: src.dniproOnly,
          alertsData,
          seenKeys: dailySeenKeys,
          cutoffMs: startOfDayUtcMs,
          now,
          skipAlertFilter: true,
        });
        if (dayItems.length) dailyItems.push(...dayItems);
        if (i < 12) {
          const items = parseThreatItemsFromText({
            cleanText,
            publishedAt,
            url: itemUrl,
            id: `thr_${src.handle}_${i}_${pubMs || now}`,
            sourceHandle: `@${src.handle}`,
            dniproOnly: src.dniproOnly,
            alertsData,
            seenKeys,
            cutoffMs,
            now,
          });
          if (items.length) parsed.push(...items);
        }
      }
    });

    recordDailyThreatItems(dailyItems, now, officialSummaries);
    const dailyPayload = getDailyStatsPayload();
    saveDailyThreatHistoryLocal(dailyPayload);
    if (now - lastThreatSheetSyncMs > 60000) {
      lastThreatSheetSyncMs = now;
      void syncToGoogleSheets({ type: 'threats', ...dailyPayload });
    }
    cachedAirThreats = parsed;
    cachedThreatForecast = computeThreatForecast(parsed, alertsData, recentPosts, now);
    lastAirThreatsFetch = now;
    res.json({ success: true, source: '@kpszsu', updatedAt: new Date(now).toISOString(), threats: parsed, dailyStats: dailyPayload, forecast: cachedThreatForecast });
  } catch {
    res.json({ success: true, source: '@kpszsu', updatedAt: new Date().toISOString(), threats: cachedAirThreats, dailyStats: getDailyStatsPayload(), forecast: cachedThreatForecast });
  }
});

app.get('/api/air-threats/history', async (req, res) => {
  const fromStr = String(req.query.from || '').trim();
  const toStr = String(req.query.to || '').trim();
  const todayStr = getKyivDayInfo(Date.now()).dateStr;

  if (/^\d{4}-\d{2}-\d{2}$/.test(fromStr) && /^\d{4}-\d{2}-\d{2}$/.test(toStr)) {
    const dayMap = new Map<string, any>();
    try {
      if (fs.existsSync(DAILY_HISTORY_FILE)) {
        const hist = JSON.parse(fs.readFileSync(DAILY_HISTORY_FILE, 'utf-8')) || {};
        for (const [k, v] of Object.entries(hist)) {
          if (k >= fromStr && k <= toStr) dayMap.set(k, v);
        }
      }
    } catch { /* ignore */ }
    const sheetRange = await fetchFromGoogleSheets({ type: 'threats', from: fromStr, to: toStr });
    if (sheetRange && sheetRange.success && Array.isArray(sheetRange.rows)) {
      for (const r of sheetRange.rows) {
        if (!r || !r.date) continue;
        const localRow = dayMap.get(r.date);
        const hasSheetOblast = r.byOblast && typeof r.byOblast === 'object' && Object.keys(r.byOblast).length > 0;
        const mergedOblast = hasSheetOblast
          ? r.byOblast
          : (localRow && localRow.byOblast && typeof localRow.byOblast === 'object' ? localRow.byOblast : {});
        dayMap.set(r.date, { ...r, byOblast: mergedOblast });
      }
    }
    if (todayStr >= fromStr && todayStr <= toStr) {
      dayMap.set(todayStr, getDailyStatsPayload());
    }
    const days = Array.from(dayMap.values()).sort((a, b) => String(a.date).localeCompare(String(b.date)));
    const aggCounts: Record<string, number> = { drone: 0, jet_drone: 0, missile: 0, banderol: 0, ballistic: 0, kab: 0, jet_kab: 0, recon: 0, explosion: 0, ppo: 0 };
    const aggHourly: Record<string, Record<string, number>> = {};
    const aggByOblast: Record<string, { total: number; counts: Record<string, number>; hourly: Record<string, Record<string, number>> }> = {};
    let total = 0;
    let shotDown = 0;
    for (const d of days) {
      total += Number(d.total) || 0;
      shotDown += Number(d.shotDown) || 0;
      if (d.counts && typeof d.counts === 'object') {
        for (const [k, v] of Object.entries(d.counts)) {
          aggCounts[k] = (aggCounts[k] || 0) + (Number(v) || 0);
        }
      }
      if (d.hourly && typeof d.hourly === 'object') {
        for (const [h, hMap] of Object.entries(d.hourly as Record<string, any>)) {
          if (!hMap || typeof hMap !== 'object') continue;
          if (!aggHourly[h]) aggHourly[h] = {};
          for (const [k, v] of Object.entries(hMap)) {
            aggHourly[h][k] = (aggHourly[h][k] || 0) + (Number(v) || 0);
          }
        }
      }
      if (d.byOblast && typeof d.byOblast === 'object') {
        for (const [ob, obObj] of Object.entries(d.byOblast as Record<string, any>)) {
          if (!obObj || typeof obObj !== 'object') continue;
          if (!aggByOblast[ob]) aggByOblast[ob] = { total: 0, counts: {}, hourly: {} };
          aggByOblast[ob].total += Number(obObj.total) || 0;
          if (obObj.counts && typeof obObj.counts === 'object') {
            for (const [k, v] of Object.entries(obObj.counts)) {
              aggByOblast[ob].counts[k] = (aggByOblast[ob].counts[k] || 0) + (Number(v) || 0);
            }
          }
          if (obObj.hourly && typeof obObj.hourly === 'object') {
            for (const [h, hMap] of Object.entries(obObj.hourly as Record<string, any>)) {
              if (!hMap || typeof hMap !== 'object') continue;
              if (!aggByOblast[ob].hourly[h]) aggByOblast[ob].hourly[h] = {};
              for (const [k, v] of Object.entries(hMap)) {
                aggByOblast[ob].hourly[h][k] = (aggByOblast[ob].hourly[h][k] || 0) + (Number(v) || 0);
              }
            }
          }
        }
      }
    }
    return res.json({ success: true, mode: 'range', from: fromStr, to: toStr, days, data: { total, shotDown, counts: aggCounts, hourly: aggHourly, byOblast: aggByOblast } });
  }

  const dateStr = String(req.query.date || '').trim();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
    return res.status(400).json({ success: false, error: 'Invalid date format (YYYY-MM-DD)' });
  }
  if (dateStr === todayStr) {
    return res.json({ success: true, mode: 'day', data: getDailyStatsPayload() });
  }
  let localEntry: any = null;
  try {
    if (fs.existsSync(DAILY_HISTORY_FILE)) {
      const hist = JSON.parse(fs.readFileSync(DAILY_HISTORY_FILE, 'utf-8')) || {};
      if (hist[dateStr]) localEntry = hist[dateStr];
    }
  } catch { /* ignore */ }
  const sheetRes = await fetchFromGoogleSheets({ type: 'threats', date: dateStr });
  if (sheetRes && sheetRes.success && sheetRes.data) {
    const sData = sheetRes.data;
    const hasSheetOblast = sData.byOblast && typeof sData.byOblast === 'object' && Object.keys(sData.byOblast).length > 0;
    const hasSheetHourly = sData.hourly && typeof sData.hourly === 'object' && Object.keys(sData.hourly).length > 0;
    const mergedData = {
      ...sData,
      byOblast: hasSheetOblast
        ? sData.byOblast
        : (localEntry && localEntry.byOblast && typeof localEntry.byOblast === 'object' ? localEntry.byOblast : {}),
      hourly: hasSheetHourly
        ? sData.hourly
        : (localEntry && localEntry.hourly && typeof localEntry.hourly === 'object' ? localEntry.hourly : {}),
    };
    return res.json({ success: true, mode: 'day', data: mergedData });
  }
  if (localEntry) return res.json({ success: true, mode: 'day', data: localEntry });
  return res.json({ success: true, mode: 'day', data: null });
});

// Geolocation & Regional Telegram Alert Chats (/api/geo-region & /api/region-threats)
const REGION_CHAT_FEEDS: Record<string, { handle: string; label: string }[]> = {
  'Дніпропетровська область': [
    { handle: 'timofii_kucher', label: '@timofii_kucher' },
    { handle: 'zliyEkran', label: '@zliyEkran' },
    { handle: 'dnipro_alerts', label: '@dnipro_alerts' },
  ],
  'м. Київ': [
    { handle: 'kyiv_alerts', label: '@kyiv_alerts' },
    { handle: 'kpszsu', label: '@kpszsu' },
  ],
  'Київська область': [
    { handle: 'kyiv_alerts', label: '@kyiv_alerts' },
    { handle: 'kpszsu', label: '@kpszsu' },
  ],
  'Одеська область': [
    { handle: 'odesa_alerts', label: '@odesa_alerts' },
    { handle: 'vanek_nikolaev', label: '@vanek_nikolaev' },
  ],
  'Миколаївська область': [
    { handle: 'vanek_nikolaev', label: '@vanek_nikolaev' },
    { handle: 'kpszsu', label: '@kpszsu' },
  ],
  'Херсонська область': [
    { handle: 'vanek_nikolaev', label: '@vanek_nikolaev' },
    { handle: 'kpszsu', label: '@kpszsu' },
  ],
  'Сумська область': [
    { handle: 'sumy_alerts', label: '@sumy_alerts' },
    { handle: 'kpszsu', label: '@kpszsu' },
  ],
  'Харківська область': [
    { handle: 'kharkov_1654', label: '@kharkov_1654' },
    { handle: 'kpszsu', label: '@kpszsu' },
  ],
  'Запорізька область': [
    { handle: 'zp_alerts', label: '@zp_alerts' },
    { handle: 'vanek_nikolaev', label: '@vanek_nikolaev' },
  ],
  'Львівська область': [
    { handle: 'lviv_alerts', label: '@lviv_alerts' },
    { handle: 'kpszsu', label: '@kpszsu' },
  ],
  'Полтавська область': [
    { handle: 'poltava_radar', label: '@poltava_radar' },
    { handle: 'ppopoltavanightfighters', label: '@ppopoltavanightfighters' },
    { handle: 'poltavskaoda', label: '@poltavskaoda' },
    { handle: 'kgua_news', label: '@kgua_news' },
    { handle: 'kpszsu', label: '@kpszsu' },
  ],
};

const DEFAULT_CHAT_FEEDS = [
  { handle: 'kpszsu', label: '@kpszsu' },
  { handle: 'tlknewsua', label: '@tlknewsua' },
];

const regionFeedCache: Record<string, { ts: number; channels: any[]; posts: any[]; threats: AirThreatItem[] }> = {};

app.get('/api/geo-region', async (req, res) => {
  const cfRegion = `${req.headers['cf-region'] || ''} ${req.headers['cf-ipcity'] || ''}`.trim().toLowerCase();
  const mapGeoTextToOblast = (txt: string): string => {
    if (!txt) return 'Дніпропетровська область';
    if (txt.includes('sevastopol') || txt.includes('севастопол')) return 'Севастополь';
    if (txt.includes('crimea') || txt.includes('крим') || txt.includes('крым') || txt.includes('simferopol') || txt.includes('сімфероп')) return 'Автономна Республіка Крим';
    if (txt.includes('kyiv city') || txt.includes('kiev city') || txt.includes('м. київ')) return 'м. Київ';
    if (txt.includes('kyiv') || txt.includes('kiev') || txt.includes('київ') || txt.includes('киев')) return 'Київська область';
    if (txt.includes('dnipro') || txt.includes('dnepr') || txt.includes('дніпро') || txt.includes('днепр') || txt.includes('kryvyi') || txt.includes('крив')) return 'Дніпропетровська область';
    if (txt.includes('kharkiv') || txt.includes('харків') || txt.includes('харьков')) return 'Харківська область';
    if (txt.includes('odes') || txt.includes('одес')) return 'Одеська область';
    if (txt.includes('lviv') || txt.includes('львів') || txt.includes('львов')) return 'Львівська область';
    if (txt.includes('zapor') || txt.includes('запоріж') || txt.includes('запорож')) return 'Запорізька область';
    if (txt.includes('poltav') || txt.includes('полтав')) return 'Полтавська область';
    if (txt.includes('sumy') || txt.includes('суми') || txt.includes('сумск') || txt.includes('сумсь')) return 'Сумська область';
    if (txt.includes('mykola') || txt.includes('никола') || txt.includes('микола')) return 'Миколаївська область';
    if (txt.includes('vinnyts') || txt.includes('вінниц') || txt.includes('винниц')) return 'Вінницька область';
    if (txt.includes('cherkas') || txt.includes('черкас')) return 'Черкаська область';
    if (txt.includes('chernihiv') || txt.includes('черніг') || txt.includes('черниг')) return 'Чернігівська область';
    if (txt.includes('cherniv') || txt.includes('чернів') || txt.includes('чернов')) return 'Чернівецька область';
    if (txt.includes('kherson') || txt.includes('херсон')) return 'Херсонська область';
    if (txt.includes('zhytom') || txt.includes('житом')) return 'Житомирська область';
    if (txt.includes('volyn') || txt.includes('lutsk') || txt.includes('волин') || txt.includes('луцьк') || txt.includes('луцк')) return 'Волинська область';
    if (txt.includes('zakarp') || txt.includes('transcarp') || txt.includes('uzhhorod') || txt.includes('uzhgorod') || txt.includes('закарп') || txt.includes('ужгор')) return 'Закарпатська область';
    if (txt.includes('ivano') || txt.includes('frankiv') || txt.includes('івано') || txt.includes('ивано') || txt.includes('франків') || txt.includes('франков')) return 'Івано-Франківська область';
    if (txt.includes('kirovohrad') || txt.includes('kropyv') || txt.includes('кіровоград') || txt.includes('кировоград') || txt.includes('кропивн')) return 'Кіровоградська область';
    if (txt.includes('rivne') || txt.includes('рівн') || txt.includes('ровн')) return 'Рівненська область';
    if (txt.includes('ternop') || txt.includes('терноп')) return 'Тернопільська область';
    if (txt.includes('khmel') || txt.includes('хмельн')) return 'Хмельницька область';
    if (txt.includes('donets') || txt.includes('донец') || txt.includes('донець')) return 'Донецька область';
    if (txt.includes('luhans') || txt.includes('луган')) return 'Луганська область';
    return 'Дніпропетровська область';
  };

  if (cfRegion) {
    return res.json({ success: true, region: mapGeoTextToOblast(cfRegion), method: 'cloudflare' });
  }

  try {
    const fwd = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim();
    const isLocal = !fwd || fwd === '127.0.0.1' || fwd === '::1' || fwd.startsWith('192.168.') || fwd.startsWith('10.');
    if (!isLocal) {
      const r = await fetch(`http://ip-api.com/json/${encodeURIComponent(fwd)}?fields=status,countryCode,regionName,city`);
      if (r.ok) {
        const g: any = await r.json();
        if (g && g.status === 'success' && g.countryCode === 'UA') {
          return res.json({ success: true, region: mapGeoTextToOblast(`${g.regionName || ''} ${g.city || ''}`.toLowerCase()), method: 'ip' });
        }
      }
    }
  } catch { /* ignore */ }

  res.json({ success: true, region: 'Дніпропетровська область', method: 'default' });
});

app.get('/api/region-threats', async (req, res) => {
  res.setHeader('X-Robots-Tag', 'noindex, nofollow, noarchive, nosnippet');
  res.setHeader('Cache-Control', 'private, no-store');
  const rawRegion = String(req.query.region || 'Дніпропетровська область').trim();
  const region = rawRegion === 'АР Крим' ? 'Автономна Республіка Крим' : (rawRegion === 'Севастополь' ? 'м. Севастополь' : rawRegion);
  const includeSummaries = req.query.posts === '1';
  const channels = REGION_CHAT_FEEDS[region] || DEFAULT_CHAT_FEEDS;
  const now = Date.now();
  const sendRegionResp = (entry: any) => {
    const summaries = Array.isArray(entry.summaries) ? entry.summaries : [];
    const postKeys = summaries.map((s: any) => `${s.kind}|${s.label}|${s.publishedAt || ''}`);
    const latestPostTs = summaries[0] ? String(summaries[0].publishedAt || '') : '';
    const payload: any = {
      success: true,
      region,
      mode: 'structured',
      threats: entry.threats || [],
      postCount: summaries.length,
      latestPostTs,
      postKeys,
    };
    if (includeSummaries) {
      payload.summaries = summaries;
    }
    return res.json(payload);
  };
  const cached = regionFeedCache[region];
  if (cached && now - cached.ts < 60000 && Array.isArray((cached as any).summaries)) {
    return sendRegionResp(cached);
  }

  const enrichedChannels: { handle: string; label: string; title: string; avatar: string }[] = channels.map((ch) => ({
    handle: ch.handle,
    label: ch.label,
    title: ch.label,
    avatar: '',
  }));
  const collected: any[] = [];
  const [alertsData] = await Promise.all([
    fetchLiveAirAlerts(),
    ...channels.map(async (ch, idx) => {
      try {
        const resp = await fetch(`https://t.me/s/${ch.handle}`, {
          headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' },
        });
        if (!resp.ok) return;
        const html = await resp.text();
        const ogImg =
          html.match(/<meta[^>]*property="og:image"[^>]*content="([^"]+)"/i) ||
          html.match(/tgme_page_photo_image[^>]*>\s*<img[^>]*src="([^"]+)"/i);
        const ogTitle = html.match(/<meta[^>]*property="og:title"[^>]*content="([^"]+)"/i);
        const avatar = ogImg ? decodeHtmlEntities(ogImg[1]) : '';
        const title = ogTitle ? decodeHtmlEntities(ogTitle[1]) : ch.label;
        enrichedChannels[idx] = { handle: ch.handle, label: ch.label, title, avatar };

        const blocks = html.split('tgme_widget_message_wrap').slice(-20).reverse();
        for (const block of blocks) {
          const textMatch = block.match(/tgme_widget_message_text[^>]*>([\s\S]*?)<\/div>/i);
          if (!textMatch) continue;
          const cleanText = decodeHtmlEntities(
            textMatch[1].replace(/<br\s*\/?>/gi, '\n').replace(/<\/p>/gi, '\n').replace(/<[^>]+>/g, ' '),
          ).replace(/[ \t]+/g, ' ').replace(/\n\s+/g, '\n').trim();
          if (cleanText.length < 8) continue;
          if (/(?<!\d)\d{4}(?:[\s\u00A0\-–—.]?\d{4}){3}(?!\d)|(?<!\d)\d{4}[\s\u00A0\-–—.]\d{4}[\s\u00A0\-–—.]\*{4}[\s\u00A0\-–—.]\d{4}(?!\d)/.test(cleanText)) continue;
          const timeMatch = block.match(/<time[^>]*datetime="([^"]+)"/i);
          const linkMatch = block.match(/class="tgme_widget_message_date"[^>]*href="([^"]+)"/i);
          collected.push({
            handle: ch.label,
            title,
            avatar,
            text: cleanText.slice(0, 340),
            publishedAt: timeMatch ? timeMatch[1] : new Date().toISOString(),
            url: linkMatch ? linkMatch[1] : `https://t.me/${ch.handle}`,
          });
        }
      } catch { /* ignore */ }
    }),
  ]);

  collected.sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt));
  const posts = collected.slice(0, 50);
  const cutoffMs = now - 25 * 60 * 1000;
  const seenKeys = new Set<string>();
  const parsedThreats: AirThreatItem[] = [];
  posts.forEach((p, idx) => {
    const items = parseThreatItemsFromText({
      cleanText: p.text,
      publishedAt: p.publishedAt,
      url: p.url,
      id: `chat_${idx}_${Date.parse(p.publishedAt) || now}`,
      sourceHandle: p.handle || p.title || region,
      alertsData,
      seenKeys,
      cutoffMs,
      now,
    });
    if (items.length) parsedThreats.push(...items);
  });
  const isDefaultFeed = !Object.prototype.hasOwnProperty.call(REGION_CHAT_FEEDS, region);
  const regionShort = region.replace(' область', '').replace('Автономна Республіка ', '').replace(/^м\.\s*/, '').trim().toLowerCase();
  const matchesSelectedRegion = (it: AirThreatItem) => {
    if (it.oblast === region) return true;
    if (isDefaultFeed) return false;
    return Boolean(regionShort && String(it.label || '').toLowerCase().includes(regionShort));
  };
  const sumCutoffMs = now - 3 * 60 * 60 * 1000;
  const sumSeenKeys = new Set<string>();
  const sumClearBuckets = new Set<number>();
  const summaries: any[] = [];
  const extractCount = (txt: string) => {
    const m = String(txt || '').match(/(?:^|[\s,;(])(\d{1,2})\s*(?:[хx×]|шт|од|бпла|шахед|ракет|каб)/i);
    const n = m ? parseInt(m[1], 10) : 0;
    return n >= 2 && n <= 30 ? n : 1;
  };
  posts.forEach((p, idx) => {
    const pubMs = Date.parse(p.publishedAt) || now;
    if (pubMs < sumCutoffMs) return;
    const items = parseThreatItemsFromText({
      cleanText: p.text,
      publishedAt: p.publishedAt,
      url: '',
      id: `sum_${idx}_${pubMs}`,
      sourceHandle: '',
      alertsData,
      seenKeys: sumSeenKeys,
      cutoffMs: sumCutoffMs,
      now,
      skipAlertFilter: true,
    }).filter(matchesSelectedRegion);
    if (items.length) {
      items.forEach((it) => {
        summaries.push({
          id: it.id,
          kind: it.kind,
          label: String(it.label || region.replace(' область', '')).slice(0, 80),
          oblast: it.oblast || region,
          raion: it.raion || '',
          orbit: Boolean(it.orbit),
          count: extractCount(it.text || p.text),
          publishedAt: p.publishedAt,
        });
      });
    } else if (
      (!isDefaultFeed || String(p.text || '').toLowerCase().includes(regionShort)) &&
      /(?:відбій|чисто|небо\s+чисте|нуль\s+загроз|загроз\s+нема|без\s+загроз|спокійно)/i.test(p.text)
    ) {
      const bKey = Math.floor(pubMs / 300000);
      if (!sumClearBuckets.has(bKey)) {
        sumClearBuckets.add(bKey);
        summaries.push({
          id: `clr_${idx}_${pubMs}`,
          kind: 'all_clear',
          label: region.replace(' область', ''),
          oblast: region,
          raion: '',
          orbit: false,
          count: 1,
          publishedAt: p.publishedAt,
        });
      }
    }
  });
  summaries.sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt));
  (regionFeedCache as any)[region] = { ts: now, channels: enrichedChannels, posts, threats: parsedThreats, summaries: summaries.slice(0, 40) };
  sendRegionResp(regionFeedCache[region]);
});

let cachedFrontline: { ts: number; datetime: string; features: any[] } | null = null;

app.get('/api/frontline', async (_req, res) => {
  const now = Date.now();
  if (cachedFrontline && now - cachedFrontline.ts < 600000) {
    return res.json({
      success: true,
      source: 'DeepStateMap Live',
      datetime: cachedFrontline.datetime,
      features: cachedFrontline.features,
    });
  }

  try {
    const resp = await fetch('https://deepstatemap.live/api/history/last', {
      headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' },
      signal: AbortSignal.timeout(10000),
    });
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    const json: any = await resp.json();
    const rawFeatures = Array.isArray(json?.map?.features) ? json.map.features : [];
    const targetFills = new Set(['#a52714', '#880e4f', '#ff5252', '#bcaaa4']);

    const simplifyRing = (ring: number[][]): number[][] => {
      if (!Array.isArray(ring) || ring.length <= 80) {
        return ring.map((pt) => [Number(pt[0].toFixed(4)), Number(pt[1].toFixed(4))]);
      }
      const step = Math.ceil(ring.length / 80);
      const out: number[][] = [];
      for (let i = 0; i < ring.length; i += step) {
        out.push([Number(ring[i][0].toFixed(4)), Number(ring[i][1].toFixed(4))]);
      }
      const last = ring[ring.length - 1];
      out.push([Number(last[0].toFixed(4)), Number(last[1].toFixed(4))]);
      return out;
    };

    const features = rawFeatures
      .filter((f: any) => f?.geometry?.type === 'Polygon' && targetFills.has(f?.properties?.fill))
      .map((f: any) => {
        const rings = Array.isArray(f.geometry.coordinates)
          ? f.geometry.coordinates.map((ring: any) => simplifyRing(ring))
          : [];
        const firstPt = rings[0]?.[0];
        if (!firstPt || firstPt[0] < 31.0 || firstPt[1] < 44.0) return null;
        return {
          type: 'Feature',
          properties: {
            fill: f.properties.fill,
            zone: f.properties.fill === '#bcaaa4' ? 'gray' : 'occupied',
          },
          geometry: {
            type: 'Polygon',
            coordinates: rings,
          },
        };
      })
      .filter(Boolean);

    if (features.length > 0) {
      cachedFrontline = {
        ts: now,
        datetime: json?.datetime || new Date().toISOString(),
        features,
      };
    } else if (cachedFrontline && cachedFrontline.features.length > 0) {
      return res.json({
        success: true,
        source: 'DeepStateMap Live (cached)',
        datetime: cachedFrontline.datetime,
        features: cachedFrontline.features,
      });
    }

    res.json({
      success: true,
      source: 'DeepStateMap Live',
      datetime: cachedFrontline ? cachedFrontline.datetime : (json?.datetime || new Date().toISOString()),
      features,
    });
  } catch (err) {
    if (cachedFrontline) {
      return res.json({
        success: true,
        source: 'DeepStateMap Live (cached)',
        datetime: cachedFrontline.datetime,
        features: cachedFrontline.features,
      });
    }
    res.status(503).json({ success: false, error: 'Frontline feed temporarily unavailable' });
  }
});

let cachedFrontlineStats: { ts: number; data: any } | null = null;

function calcOccupiedAreaKm2(fc: any): number {
  const R = 6378137;
  const ringArea = (pts: number[][]): number => {
    if (!Array.isArray(pts) || pts.length < 3) return 0;
    let s = 0;
    for (let i = 0; i < pts.length - 1; i++) {
      const [x1, y1] = pts[i];
      const [x2, y2] = pts[i + 1];
      s += ((x2 - x1) * Math.PI) / 180 * (2 + Math.sin((y1 * Math.PI) / 180) + Math.sin((y2 * Math.PI) / 180));
    }
    return Math.abs((s * R * R) / 2) / 1e6;
  };
  let sum = 0;
  const features = Array.isArray(fc?.features) ? fc.features : [];
  for (const f of features) {
    const n = String(f?.properties?.name || '');
    const fill = String(f?.properties?.fill || '');
    const isOccFill = fill === '#a52714' || fill === '#880e4f' || fill === '#ff5252';
    if (!isOccFill && !n.startsWith('Окуповано') && !n.startsWith('ОРДЛО') && !n.startsWith('Окупований Крим')) continue;
    const g = f?.geometry;
    if (!g) continue;
    const polys = g.type === 'Polygon' ? [g.coordinates] : (g.type === 'MultiPolygon' ? g.coordinates : []);
    for (const p of polys) {
      if (p[0]) sum += ringArea(p[0]);
      for (let h = 1; h < p.length; h++) sum -= ringArea(p[h]);
    }
  }
  return sum;
}

app.get('/api/frontline-stats', async (_req, res) => {
  const now = Date.now();
  if (cachedFrontlineStats && now - cachedFrontlineStats.ts < 1800000) {
    return res.json(cachedFrontlineStats.data);
  }
  try {
    const histResp = await fetch('https://deepstatemap.live/api/history/public', {
      headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' },
    });
    if (!histResp.ok) throw new Error(`HTTP ${histResp.status}`);
    const list: any[] = await histResp.json();
    if (!Array.isArray(list) || list.length < 2) throw new Error('Empty history');

    const latest = list[list.length - 1];
    const prev24h = list[list.length - 2];
    const windowSnaps = list.slice(-8);

    const latestMs = Date.parse(latest.createdAt || '') || Date.now();
    const pickSeries = (days: number, steps: number) => {
      const out: any[] = [];
      for (let k = steps; k >= 0; k--) {
        const targetMs = latestMs - ((days * k) / steps) * 86400000;
        let best = list[0];
        let bestDiff = Infinity;
        for (const s of list) {
          const ms = Date.parse(s.createdAt || '');
          if (!Number.isFinite(ms)) continue;
          const diff = Math.abs(ms - targetMs);
          if (diff < bestDiff) {
            bestDiff = diff;
            best = s;
          }
        }
        if (!out.length || out[out.length - 1].id !== best.id) out.push(best);
      }
      return out;
    };
    const monthSnaps = pickSeries(30, 6);
    const yearSnaps = pickSeries(365, 10);
    const allDays = Math.max(1, Math.round((latestMs - (Date.parse(list[0].createdAt || '') || latestMs)) / 86400000));
    const allSnaps = pickSeries(allDays, 12);

    const uniqueIds = Array.from(
      new Set([
        ...windowSnaps.map((s: any) => s.id),
        ...monthSnaps.map((s: any) => s.id),
        ...yearSnaps.map((s: any) => s.id),
        ...allSnaps.map((s: any) => s.id),
      ])
    );

    const fetchGeo = (id: number) =>
      fetch(`https://deepstatemap.live/api/history/${id}/geojson`, {
        headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' },
      }).then((r) => (r.ok ? r.json() : null));

    const areaById = new Map<number, number | null>();
    await Promise.all(
      uniqueIds.map(async (id) => {
        const g = await fetchGeo(id);
        areaById.set(id, g ? calcOccupiedAreaKm2(g) : null);
      })
    );

    const currKm2 = areaById.get(latest.id) ?? null;
    const prev24Km2 = areaById.get(prev24h.id) ?? null;
    if (currKm2 === null || prev24Km2 === null) throw new Error('GeoJSON fetch failed');

    const sumSeries = (snaps: any[]) => {
      let liberatedKm2 = 0;
      let occupiedKm2 = 0;
      for (let i = 1; i < snaps.length; i++) {
        const a1 = areaById.get(snaps[i - 1].id);
        const a2 = areaById.get(snaps[i].id);
        if (a1 === null || a1 === undefined || a2 === null || a2 === undefined) continue;
        const stepDiff = a2 - a1;
        if (Math.abs(stepDiff) > 15000) continue;
        if (stepDiff < 0) liberatedKm2 += -stepDiff;
        else if (stepDiff > 0) occupiedKm2 += stepDiff;
      }
      return {
        liberatedKm2: Number(liberatedKm2.toFixed(2)),
        occupiedKm2: Number(occupiedKm2.toFixed(2)),
      };
    };

    const weekStats = sumSeries(windowSnaps);
    const liberated7dKm2 = weekStats.liberatedKm2;
    const occupied7dKm2 = weekStats.occupiedKm2;

    const delta24hKm2 = Number((currKm2 - prev24Km2).toFixed(2));
    const delta7dKm2 = Number((occupied7dKm2 - liberated7dKm2).toFixed(2));
    const stripHtml = (s: string) => decodeHtmlEntities(String(s || '').replace(/<[^>]+>/g, '')).trim();

    const data = {
      success: true,
      source: 'DeepStateMap Live',
      totalOccupiedKm2: Number(currKm2.toFixed(1)),
      delta24hKm2,
      liberated24hKm2: delta24hKm2 < 0 ? Number(Math.abs(delta24hKm2).toFixed(2)) : 0,
      occupied24hKm2: delta24hKm2 > 0 ? Number(delta24hKm2.toFixed(2)) : 0,
      liberated7dKm2,
      occupied7dKm2,
      delta7dKm2,
      periods: {
        day: {
          liberatedKm2: delta24hKm2 < 0 ? Number(Math.abs(delta24hKm2).toFixed(2)) : 0,
          occupiedKm2: delta24hKm2 > 0 ? Number(delta24hKm2.toFixed(2)) : 0,
        },
        week: weekStats,
        month: sumSeries(monthSnaps),
        year: sumSeries(yearSnaps),
        all: sumSeries(allSnaps),
      },
      latestDatetime: latest.datetime || '',
      latestDescription: stripHtml(latest.description),
      latestDescriptionEn: stripHtml(latest.descriptionEn || latest.description),
      prevDatetime: prev24h.datetime || '',
    };
    cachedFrontlineStats = { ts: now, data };
    res.json(data);
  } catch {
    if (cachedFrontlineStats) return res.json(cachedFrontlineStats.data);
    res.status(503).json({ success: false, error: 'Frontline stats temporarily unavailable' });
  }
});

const KARTA_TREVOG_DIR = path.resolve(process.cwd(), 'public/karta-trevog');
registerMultilingualTool('karta-trevog', KARTA_TREVOG_DIR);

// Chat API Route for Kray Digital Assistant
app.post('/api/chat', async (req, res) => {
  try {
    const { messages, language } = req.body;
    const langName = language === 'uk' ? 'Ukrainian' : language === 'ru' ? 'Russian' : 'English';

    const systemInstruction = `You are "Kray AI Assistant", an expert virtual consultant for Kray Digital agency.
Your goal is to answer client questions about Kray Digital's services, pricing, timelines, technology stack, and portfolio in a friendly, concise, and professional manner.`;

    let contents: any[] = [];
    if (Array.isArray(messages) && messages.length > 0) {
      contents = messages.map((m: { role: string; content: string }) => ({
        role: m.role === 'user' ? 'user' : 'model',
        parts: [{ text: m.content }],
      }));
    } else {
      contents = [{ role: 'user', parts: [{ text: 'Hello, what services do you offer?' }] }];
    }

    const response = await ai.models.generateContent({
      model: 'gemini-3.8-flash',
      contents: contents,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7,
      },
    });

    const replyText = response.text || "I'm sorry, I couldn't generate a response at the moment. Please try asking again!";
    res.json({ reply: replyText });
  } catch (error: any) {
    console.error('Gemini Chat Error:', error);
    res.status(500).json({
      error: 'Failed to process chat request',
      details: error?.message || 'Server error',
    });
  }
});

const TOOL_ROUTE_DIRS: [string, string][] = [
  ['konvertor-webp', 'public/konvertor-webp'],
  ['photoeditor', 'public/photoeditor'],
  ['password-generator', 'public/password-generator'],
  ['generator-gif', 'public/generator-gif'],
  ['pdf-to-jpg', 'public/pdf-to-jpg'],
  ['qr-generator', 'public/qr-generator'],
  ['favicon-generator', 'public/favicon-generator'],
  ['code-online', 'public/code-online'],
  ['timer-generator', 'public/timer-generator'],
  ['url-shortener', 'public/url-shortener'],
  ['metal-calculator', 'public/metal-calculator'],
  ['delivery-calculator', 'public/delivery-calculator'],
  ['cabinet', 'public/cabinet'],
  ['logo-generator', 'public/logo-generator'],
  ['site-audit', 'public/site-audit'],
  ['text-cleaner', 'public/text-cleaner'],
];

for (const [slug, relDir] of TOOL_ROUTE_DIRS) {
  registerMultilingualTool(slug, path.resolve(process.cwd(), relDir));
}

// Multilingual Articles / Blog section (/articles/, /ru/articles/, /en/articles/)
const ARTICLES_DIRS = {
  uk: path.resolve(process.cwd(), 'public/articles'),
  ru: path.resolve(process.cwd(), 'public/ru/articles'),
  en: path.resolve(process.cwd(), 'public/en/articles'),
};
for (const lang of ['uk', 'ru', 'en'] as const) {
  const baseUrl = lang === 'uk' ? '/articles' : `/${lang}/articles`;
  const dir = ARTICLES_DIRS[lang];
  app.use(baseUrl, express.static(dir));
  app.get([baseUrl, `${baseUrl}/`], (req, res) => {
    if (!req.originalUrl.split('?')[0].endsWith('/')) {
      return res.redirect(301, `${baseUrl}/`);
    }
    const distFile = path.resolve(process.cwd(), 'dist', lang === 'uk' ? '' : lang, 'articles', 'index.html');
    if (process.env.NODE_ENV === 'production' && fs.existsSync(distFile)) return res.sendFile(distFile);
    return res.sendFile(path.join(dir, 'index.html'));
  });
  app.get(`${baseUrl}/:slug`, (req, res) => {
    const cleanSlug = String(req.params.slug || '').replace(/[^a-z0-9-]/gi, '');
    if (!req.originalUrl.split('?')[0].endsWith('/')) {
      return res.redirect(301, `${baseUrl}/${cleanSlug}/`);
    }
    const candidate = path.join(dir, cleanSlug, 'index.html');
    if (fs.existsSync(candidate)) return res.sendFile(candidate);
    const fallback = path.join(ARTICLES_DIRS.uk, cleanSlug, 'index.html');
    if (fs.existsSync(fallback)) return res.sendFile(fallback);
    return res.status(404).sendFile(path.join(dir, 'index.html'));
  });
}

// UK-only tool: Accounting & Business Document Generator (/doc-generator/)
const DOC_GENERATOR_DIR = path.resolve(process.cwd(), 'public/doc-generator');
app.get('/doc-generator', (req, res) => {
  if (!req.originalUrl.split('?')[0].endsWith('/')) {
    return res.redirect(301, '/doc-generator/');
  }
  if (process.env.NODE_ENV === 'production') {
    const distFile = path.resolve(process.cwd(), 'dist', 'doc-generator', 'index.html');
    if (fs.existsSync(distFile)) return res.sendFile(distFile);
  }
  return res.sendFile(path.join(DOC_GENERATOR_DIR, 'index.html'));
});
app.use('/doc-generator', express.static(DOC_GENERATOR_DIR));
for (const lang of ['ru', 'en'] as const) {
  app.get([`/${lang}/doc-generator`, `/${lang}/doc-generator/*`], (_req, res) => {
    return res.redirect(301, '/doc-generator/');
  });
}

// === Doc Generator: Public Ukrainian EDRPOU (OKPO) Company Lookup ===
const docCompanyCache = new Map<string, { ts: number; data: any }>();

function docDecodeHtml(str: string): string {
  return String(str || '')
    .replace(/&nbsp;|&#xA0;|&#160;/gi, ' ')
    .replace(/&quot;|&#34;/gi, '"')
    .replace(/&#0?39;|&apos;/gi, "'")
    .replace(/&laquo;/gi, '«')
    .replace(/&raquo;/gi, '»')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&mdash;/gi, '—')
    .replace(/&ndash;/gi, '–')
    .replace(/\s+/g, ' ')
    .trim();
}

function docPrettifyQuotes(name: string): string {
  const s = docDecodeHtml(name);
  let open = true;
  return s.replace(/"/g, () => {
    const q = open ? '«' : '»';
    open = !open;
    return q;
  });
}

function docTitleCaseUa(str: string): string {
  const s = docDecodeHtml(str);
  if (!s) return '';
  const hasLower = /[a-zа-яіїєґ]/.test(s);
  if (hasLower) return s;
  return s
    .toLowerCase()
    .replace(/(^|[\s\-«("'])([a-zа-яіїєґ])/g, (_m, p1, p2) => p1 + p2.toUpperCase());
}

function docDetectOrgType(name: string, legalName: string): { type: string; directorTitle: string } {
  const full = `${name} ${legalName}`.toUpperCase();
  if (/^ФОП(?=$|[\s«"'.,])|ФІЗИЧНА ОСОБА/.test(full)) return { type: 'ФОП', directorTitle: 'ФОП' };
  if (/^(?:АТ|ПАТ|ПРАТ)(?=$|[\s«"'.,])|АКЦІОНЕРНЕ ТОВАРИСТВО/.test(full)) return { type: 'АТ', directorTitle: 'Голова правління' };
  if (/^ПП(?=$|[\s«"'.,])|ПРИВАТНЕ ПІДПРИЄМСТВО/.test(full)) return { type: 'ПП', directorTitle: 'Директор' };
  if (/^(?:БО|ГО|БФ)(?=$|[\s«"'.,])|БЛАГОДІЙН|ГРОМАДСЬКА ОРГАНІЗАЦІЯ/.test(full)) return { type: 'БО', directorTitle: 'Керівник' };
  return { type: 'ТОВ', directorTitle: 'Директор' };
}

function parsePravosvitCompany(html: string, edrpou: string) {
  if (/cf-challenge|turnstile|recaptcha|hcaptcha|just a moment/i.test(html)) return null;
  let org: any = null;
  const ldMatches = html.matchAll(/<script[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi);
  for (const m of ldMatches) {
    try {
      const parsed = JSON.parse(m[1].trim());
      if (parsed && parsed['@type'] === 'Organization' && parsed.identifier?.value === edrpou) {
        org = parsed;
        break;
      }
    } catch {}
  }
  if (!org || !org.name) return null;

  const kv: Record<string, string> = {};
  const rowRe = /<div\s+class="label-row"><span>([\s\S]*?)<\/span><b>([\s\S]*?)<\/b><\/div>/gi;
  let rm: RegExpExecArray | null;
  while ((rm = rowRe.exec(html)) !== null) {
    const k = docDecodeHtml(rm[1].replace(/<[^>]+>/g, ' '));
    const vRaw = rm[2].replace(/<div\s+class="meta"[^>]*>[\s\S]*?<\/div>/gi, ' ').replace(/<[^>]+>/g, ' ');
    const v = docDecodeHtml(vRaw);
    if (k && !kv[k]) kv[k] = v;
  }

  const name = docPrettifyQuotes(org.name || '');
  const legalName = docPrettifyQuotes(org.legalName || org.name || '');
  const { type, directorTitle } = docDetectOrgType(name, legalName);
  const vatRaw = kv['Платник ПДВ'] || '';
  const isVat = /^так(?=$|[\s,;.:!—–-])/i.test(vatRaw);
  const vatDateMatch = vatRaw.match(/\d{2}\.\d{2}\.\d{4}/);
  const taxStatus = isVat
    ? `Платник ПДВ${vatDateMatch ? ` (з ${vatDateMatch[0]})` : ''}`
    : '';
  const address = docDecodeHtml(kv['Юридична адреса'] || org.address?.streetAddress || '');
  const directorName = docTitleCaseUa(kv['Керівник'] || '');
  const status = kv['Статус'] || '';
  const kved = kv['Основний КВЕД'] || '';
  const regDate = kv['Дата реєстрації'] || org.foundingDate || '';

  return {
    edrpou,
    name,
    legalName,
    type,
    address,
    directorName,
    directorTitle,
    status,
    vatRegistered: isVat,
    taxStatus,
    kved,
    regDate,
    source: 'pravosvit',
  };
}

function parseVkursiCompany(html: string, edrpou: string) {
  if (/cf-challenge|turnstile|recaptcha|hcaptcha|just a moment/i.test(html)) return null;
  const h1Raw = ((html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i) || [])[1] || '').replace(/<[^>]+>/g, ' ');
  const name = docPrettifyQuotes(h1Raw);
  if (!name || /не знайдено|not found|404/i.test(name) || !html.includes(edrpou)) return null;

  const kv: Record<string, string> = {};
  const dtRe = /<dt[^>]*>([\s\S]*?)<\/dt>\s*<dd[^>]*>([\s\S]*?)<\/dd>/gi;
  let dm: RegExpExecArray | null;
  while ((dm = dtRe.exec(html)) !== null) {
    const k = docDecodeHtml(dm[1].replace(/<[^>]+>/g, ' '));
    const v = docDecodeHtml(dm[2].replace(/<[^>]+>/g, ' '));
    if (k && !kv[k]) kv[k] = v;
  }

  const legalName = docPrettifyQuotes(kv['Повна назва'] || name);
  const { type, directorTitle } = docDetectOrgType(name, kv['Організаційно-правова форма'] || legalName);
  const directorName = docTitleCaseUa(kv['Керівник'] || '');
  if (!directorName && !kv['Статус']) return null;
  const vatRaw = kv['ПДВ'] || '';
  const isVat = /платник пдв/i.test(vatRaw) && !/не є платником|анульовано/i.test(vatRaw);
  const vatDateMatch = vatRaw.match(/\d{2}\.\d{2}\.\d{4}/);
  const taxStatus = isVat
    ? `Платник ПДВ${vatDateMatch ? ` (з ${vatDateMatch[0]})` : ''}`
    : '';
  const address = docDecodeHtml(kv['Адреса'] || kv['Місцезнаходження'] || kv['Регіон'] || '');

  return {
    edrpou,
    name,
    legalName,
    type,
    address,
    directorName,
    directorTitle,
    status: kv['Статус'] || '',
    vatRegistered: isVat,
    taxStatus,
    kved: kv['Основний КВЕД'] || '',
    regDate: kv['Дата реєстрації'] || '',
    source: 'vkursi',
  };
}

function parseYouControlEnrichment(html: string) {
  if (/cf-challenge|turnstile|recaptcha|hcaptcha|just a moment/i.test(html)) return {};
  const out: { ipn?: string; phone?: string; email?: string; web?: string } = {};

  const ipnMatch = html.match(/Індивідуальний податковий номер:[\s\S]{0,80}?(\d{10,12})/i);
  if (ipnMatch) out.ipn = ipnMatch[1];

  const telLinkMatch = html.match(/href=["']tel:([+\d][\d\s\-()]{6,20})["'][^>]*class=["'][^"']*phone-catalog-style/i)
    || html.match(/Контактна\s+інформація\s+юридичної\s+особи[\s\S]{0,450}?Телефон:\s*([+\d][\d\s\-()]{6,20})/i);
  if (telLinkMatch && !telLinkMatch[1].includes('*')) {
    out.phone = docDecodeHtml(telLinkMatch[1]);
  }

  const emailRow = html.match(/<td[^>]*>\s*E-mail:\s*<\/td>\s*<td[^>]*>([\s\S]*?)<\/td>/i);
  if (emailRow) {
    const rawEmail = docDecodeHtml(emailRow[1].replace(/<div[\s\S]*?<\/div>/gi, ' ').replace(/<[^>]+>/g, ' '));
    const em = rawEmail.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
    if (em && !rawEmail.includes('*') && !/youcontrol/i.test(em[0])) {
      out.email = em[0].toLowerCase();
    }
  }

  const webRow = html.match(/<td[^>]*>\s*(?:Веб-?сайт|Сайт):\s*<\/td>\s*<td[^>]*>([\s\S]*?)<\/td>/i);
  if (webRow) {
    const rawWeb = docDecodeHtml(webRow[1].replace(/<div[\s\S]*?<\/div>/gi, ' ').replace(/<[^>]+>/g, ' '));
    const wm = rawWeb.match(/(?:https?:\/\/)?(?:www\.)?[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}(?:\/[^\s]*)?/i);
    if (wm && !rawWeb.includes('*') && !/youcontrol/i.test(wm[0])) {
      out.web = wm[0].replace(/^https?:\/\//i, '').replace(/\/$/, '');
    }
  }
  return out;
}

app.get('/api/doc-company-lookup', async (req, res) => {
  const raw = String(req.query.edrpou || '').replace(/\D+/g, '');
  if (raw.length === 10) {
    return res.status(400).json({
      ok: false,
      error: 'rnokpp_unsupported',
      message: 'Пошук працює для 8-значного ЄДРПОУ (ОКПО) юридичних осіб. Особистий РНОКПП ФОП введіть вручну.',
    });
  }
  if (!/^\d{8}$/.test(raw)) {
    return res.status(400).json({
      ok: false,
      error: 'invalid_edrpou',
      message: 'Введіть коректний 8-значний код ЄДРПОУ (ОКПО).',
    });
  }

  const cacheKey = `v3:${raw}`;
  const now = Date.now();
  const cached = docCompanyCache.get(cacheKey);
  if (cached && now - cached.ts < 12 * 3600 * 1000) {
    return res.json({ ok: true, company: cached.data, cached: true });
  }

  const headers = {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
    'Accept-Language': 'uk,en;q=0.9',
    'Accept': 'text/html,application/xhtml+xml',
  };

  const [pRes, ycRes] = await Promise.allSettled([
    fetch(`https://pravosvit.com.ua/company/${raw}`, { headers, signal: AbortSignal.timeout(7000) }).then((r) => (r.ok ? r.text() : '')),
    fetch(`https://youcontrol.com.ua/catalog/company_details/${raw}/`, { headers, signal: AbortSignal.timeout(7000) }).then((r) => (r.ok ? r.text() : '')),
  ]);

  let parsed: any = pRes.status === 'fulfilled' && pRes.value ? parsePravosvitCompany(pRes.value, raw) : null;
  const enrich = ycRes.status === 'fulfilled' && ycRes.value ? parseYouControlEnrichment(ycRes.value) : {};

  if (!parsed) {
    try {
      const vResp = await fetch(`https://vkursi.pro/card/${raw}`, { headers, signal: AbortSignal.timeout(7000) });
      if (vResp.ok) {
        const vHtml = await vResp.text();
        parsed = parseVkursiCompany(vHtml, raw);
      }
    } catch {}
  }

  if (parsed) {
    if (enrich.ipn && !parsed.ipn) parsed.ipn = enrich.ipn;
    if (enrich.phone && !parsed.phone) parsed.phone = enrich.phone;
    if (enrich.email && !parsed.email) parsed.email = enrich.email;
    if (enrich.web && !parsed.web) parsed.web = enrich.web;
    if (docCompanyCache.size > 250) docCompanyCache.clear();
    docCompanyCache.set(cacheKey, { ts: now, data: parsed });
    return res.json({ ok: true, company: parsed });
  }

  return res.status(404).json({
    ok: false,
    error: 'not_found',
    message: `Компанію з ЄДРПОУ ${raw} не знайдено у відкритих реєстрах.`,
  });
});

// === Delivery Calculator Live Fuel (Minfin UA), NBU Exchange Rates & OSRM Route Proxy ===
const FALLBACK_DELIVERY_RATES = {
  fuel: { a95: 75.84, a92: 72.75, dt: 88.14, lpg: 56.13, cng: 55.80, ev: 23.49, evHome: 4.32 },
  fuelDate: '24.12.2026',
  fuelSource: 'fallback',
  cngSource: 'fallback',
  evSource: 'fallback',
  evPeriod: '',
  rates: { EUR: 48.0318, USD: 44.9557, PLN: 10.8484 },
  ratesDate: '25.12.2026',
  ratesSource: 'fallback',
};
let deliveryRatesCache: { ts: number; data: any } | null = null;

function parseMinfinFuelHtml(html: string) {
  const fuel: Record<string, number> = {};
  const map: Record<string, string> = { a95: 'a95', a92: 'a92', dt: 'dt', lpg: 'lpg' };
  const rowRe = /\/ua\/markets\/fuel\/(a95|a92|dt|lpg)\/[\s\S]{0,220}?<big>([\d\s,.]+)<\/big>/gi;
  let m: RegExpExecArray | null;
  while ((m = rowRe.exec(html)) !== null) {
    const key = map[m[1].toLowerCase()];
    const val = parseFloat(m[2].replace(/\s+/g, '').replace(',', '.'));
    if (key && Number.isFinite(val) && val > 5 && val < 300) fuel[key] = Number(val.toFixed(2));
  }
  const dateM = /Середні ціни на пальне по Україні[^0-9]{0,25}(\d{2}\.\d{2}\.\d{4})/i.exec(html);
  return { fuel, fuelDate: dateM ? dateM[1] : '' };
}

function parseUkravtogazCngHtml(html: string): number | null {
  const text = html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
  const m = /за\s*1\s*куб\.?\s*м\.?[^0-9]{0,30}(\d{1,3})\s*грн\.?\s*(\d{1,2})\s*коп/i.exec(text);
  if (!m) return null;
  const val = parseFloat(`${m[1]}.${m[2].padStart(2, '0')}`);
  return Number.isFinite(val) && val > 10 && val < 200 ? Number(val.toFixed(2)) : null;
}

async function fetchLiveEvboostDcPrice(): Promise<{ price: number | null; period: string }> {
  const ua = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36';
  const blogResp = await fetch('https://www.evboost.com.ua/blog', {
    headers: { 'User-Agent': ua },
    signal: AbortSignal.timeout(6500),
  });
  if (!blogResp.ok) return { price: null, period: '' };
  const blogHtml = await blogResp.text();
  const mLink = /href=["'](\/blog\/tsiny-na-zariadku-[a-z0-9-]+)["']/i.exec(blogHtml);
  if (!mLink) return { price: null, period: '' };
  const postResp = await fetch(`https://www.evboost.com.ua${mLink[1]}`, {
    headers: { 'User-Agent': ua },
    signal: AbortSignal.timeout(6500),
  });
  if (!postResp.ok) return { price: null, period: '' };
  const postHtml = await postResp.text();
  const text = postHtml.replace(/<script[\s\S]*?<\/script>/gi, ' ').replace(/<style[\s\S]*?<\/style>/gi, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
  const mPrice = /Індекс\s+швидкого\s+заряджання\s+EVBOOST[\s\S]{0,160}?(\d{1,2}[,.]\d{1,2})\s*грн/i.exec(text)
    || /DC\s*40\+[\s\S]{0,80}?(\d{1,2}[,.]\d{1,2})\s*грн/i.exec(text);
  if (!mPrice) return { price: null, period: '' };
  const val = parseFloat(mPrice[1].replace(',', '.'));
  const mPeriod = /Україна,\s*([0-9–\-]+\s+[а-яіїєґ]+\s+20\d{2})/i.exec(text);
  return {
    price: Number.isFinite(val) && val > 5 && val < 100 ? Number(val.toFixed(2)) : null,
    period: mPeriod ? mPeriod[1] : '',
  };
}

app.get('/api/delivery-rates', async (_req, res) => {
  const now = Date.now();
  if (deliveryRatesCache && now - deliveryRatesCache.ts < 3 * 3600 * 1000) {
    return res.json(deliveryRatesCache.data);
  }
  const out = {
    ok: true,
    fuel: { ...FALLBACK_DELIVERY_RATES.fuel },
    fuelDate: FALLBACK_DELIVERY_RATES.fuelDate,
    fuelSource: 'fallback',
    cngSource: 'fallback',
    evSource: 'fallback',
    evPeriod: '',
    rates: { ...FALLBACK_DELIVERY_RATES.rates },
    ratesDate: FALLBACK_DELIVERY_RATES.ratesDate,
    ratesSource: 'fallback',
    updatedAt: new Date().toISOString(),
  };

  const ua = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36';
  const [fuelRes, nbuRes, cngRes, evRes, evHomeRes] = await Promise.allSettled([
    fetch('https://index.minfin.com.ua/ua/markets/fuel/', {
      headers: { 'User-Agent': ua },
      signal: AbortSignal.timeout(7000),
    }).then((r) => (r.ok ? r.text() : Promise.reject(new Error(`HTTP ${r.status}`)))),
    fetch('https://bank.gov.ua/NBUStatService/v1/statdirectory/exchange?json', {
      signal: AbortSignal.timeout(7000),
    }).then((r) => (r.ok ? r.json() : Promise.reject(new Error(`HTTP ${r.status}`)))),
    fetch('https://ukravtogaz.com/', {
      headers: { 'User-Agent': ua },
      signal: AbortSignal.timeout(7000),
    }).then((r) => (r.ok ? r.text() : Promise.reject(new Error(`HTTP ${r.status}`)))),
    fetchLiveEvboostDcPrice(),
    fetch('https://index.minfin.com.ua/ua/tariff/electric/', {
      headers: { 'User-Agent': ua },
      signal: AbortSignal.timeout(7000),
    }).then((r) => (r.ok ? r.text() : Promise.reject(new Error(`HTTP ${r.status}`)))),
  ]);

  if (fuelRes.status === 'fulfilled') {
    const parsed = parseMinfinFuelHtml(fuelRes.value);
    if (parsed.fuel.a95 && parsed.fuel.dt) {
      out.fuel = { ...out.fuel, ...parsed.fuel };
      if (parsed.fuelDate) out.fuelDate = parsed.fuelDate;
      out.fuelSource = 'minfin';
    }
  }
  if (cngRes.status === 'fulfilled') {
    const cngPrice = parseUkravtogazCngHtml(cngRes.value);
    if (cngPrice) {
      out.fuel.cng = cngPrice;
      out.cngSource = 'ukravtogaz';
    }
  }
  if (evRes.status === 'fulfilled' && evRes.value.price) {
    out.fuel.ev = evRes.value.price;
    out.evSource = 'evboost';
    out.evPeriod = evRes.value.period;
  }
  if (evHomeRes.status === 'fulfilled') {
    const t = evHomeRes.value.replace(/&nbsp;/g, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
    const mh = /для\s+населення\s+до\s+(\d{1,2}[,.]\d{1,2})\s*грн/i.exec(t);
    if (mh) {
      const hv = parseFloat(mh[1].replace(',', '.'));
      if (Number.isFinite(hv) && hv > 1 && hv < 30) out.fuel.evHome = Number(hv.toFixed(2));
    }
  }
  if (nbuRes.status === 'fulfilled' && Array.isArray(nbuRes.value)) {
    const got: Record<string, number> = {};
    let d = '';
    for (const row of nbuRes.value as any[]) {
      if (row && (row.cc === 'EUR' || row.cc === 'USD' || row.cc === 'PLN') && Number(row.rate) > 0) {
        got[row.cc] = Number(row.rate);
        if (row.exchangedate && !d) d = String(row.exchangedate);
      }
    }
    if (got.EUR && got.USD) {
      out.rates = { ...out.rates, ...got };
      if (d) out.ratesDate = d;
      out.ratesSource = 'nbu';
    }
  }

  deliveryRatesCache = { ts: now, data: out };
  res.setHeader('Cache-Control', 'public, max-age=1800');
  res.json(out);
});

const deliveryRouteCache = new Map<string, { ts: number; data: any }>();

async function geocodeCityNominatim(query: string) {
  const q = String(query || '').trim().slice(0, 80);
  if (!q) return null;
  const headers = { 'User-Agent': 'KrayDigitalDeliveryCalc/1.0 (+https://kraydigital.com/delivery-calculator/)' };
  const urls = [
    `https://nominatim.openstreetmap.org/search?city=${encodeURIComponent(q)}&format=json&addressdetails=1&limit=5&accept-language=uk`,
    `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(q)}&format=json&addressdetails=1&limit=10&accept-language=uk`,
  ];
  for (const url of urls) {
    const resp = await fetch(url, { headers, signal: AbortSignal.timeout(6000) });
    if (!resp.ok) continue;
    const list: any = await resp.json();
    if (!Array.isArray(list) || !list.length) continue;
    const best = list.find((it) => it && it.class !== 'waterway' && it.addresstype !== 'river') || null;
    if (!best) continue;
    const lat = parseFloat(best.lat);
    const lon = parseFloat(best.lon);
    if (!Number.isFinite(lat) || !Number.isFinite(lon)) continue;
    const countryCode = String(best.address?.country_code || '').toUpperCase();
    return { name: String(best.name || best.display_name || q).split(',')[0].trim(), displayName: String(best.display_name || q), lat, lon, countryCode };
  }
  return null;
}

async function lookupCountryCode(lat: number, lon: number): Promise<string> {
  try {
    const u = `https://nominatim.openstreetmap.org/reverse?lat=${lat.toFixed(4)}&lon=${lon.toFixed(4)}&format=json&zoom=3`;
    const r = await fetch(u, {
      headers: { 'User-Agent': 'KrayDigitalDeliveryCalc/1.0 (+https://kraydigital.com/delivery-calculator/)' },
      signal: AbortSignal.timeout(4500),
    });
    if (!r.ok) return '';
    const j: any = await r.json();
    return String(j?.address?.country_code || '').toUpperCase();
  } catch {
    return '';
  }
}

app.get('/api/delivery-route', async (req, res) => {
  try {
    let fLat = parseFloat(String(req.query.fromLat || ''));
    let fLon = parseFloat(String(req.query.fromLon || ''));
    let tLat = parseFloat(String(req.query.toLat || ''));
    let tLon = parseFloat(String(req.query.toLon || ''));
    let fromName = String(req.query.from || '').trim().slice(0, 80);
    let toName = String(req.query.to || '').trim().slice(0, 80);
    let fromCC = String(req.query.fromCountry || '').trim().toUpperCase().replace(/[^A-Z]/g, '').slice(0, 2);
    let toCC = String(req.query.toCountry || '').trim().toUpperCase().replace(/[^A-Z]/g, '').slice(0, 2);

    const hasFromCoords = Number.isFinite(fLat) && Number.isFinite(fLon) && Math.abs(fLat) <= 90 && Math.abs(fLon) <= 180;
    const hasToCoords = Number.isFinite(tLat) && Number.isFinite(tLon) && Math.abs(tLat) <= 90 && Math.abs(tLon) <= 180;

    if (!hasFromCoords) {
      const g = await geocodeCityNominatim(fromName);
      if (!g) return res.status(404).json({ ok: false, error: 'from_not_found' });
      fLat = g.lat; fLon = g.lon; fromName = fromName || g.name; fromCC = fromCC || g.countryCode || '';
    }
    if (!hasToCoords) {
      const g = await geocodeCityNominatim(toName);
      if (!g) return res.status(404).json({ ok: false, error: 'to_not_found' });
      tLat = g.lat; tLon = g.lon; toName = toName || g.name; toCC = toCC || g.countryCode || '';
    }

    const cacheKey = `${fLat.toFixed(3)},${fLon.toFixed(3)}:${tLat.toFixed(3)},${tLon.toFixed(3)}`;
    const cached = deliveryRouteCache.get(cacheKey);
    if (cached && Date.now() - cached.ts < 24 * 3600 * 1000) {
      return res.json(cached.data);
    }

    if (!fromCC || !toCC) {
      const [rFrom, rTo] = await Promise.all([
        fromCC ? Promise.resolve(fromCC) : lookupCountryCode(fLat, fLon),
        toCC ? Promise.resolve(toCC) : lookupCountryCode(tLat, tLon),
      ]);
      fromCC = rFrom; toCC = rTo;
    }

    const osrmPath = `${fLon.toFixed(5)},${fLat.toFixed(5)};${tLon.toFixed(5)},${tLat.toFixed(5)}?overview=simplified&geometries=geojson`;
    const routeUrls = [
      `https://routing.openstreetmap.de/routed-car/route/v1/driving/${osrmPath}`,
      `https://router.project-osrm.org/route/v1/driving/${osrmPath}`,
    ];
    let route: any = null;
    let routeSource = 'osrm';
    for (const rUrl of routeUrls) {
      try {
        const rResp = await fetch(rUrl, {
          headers: { 'User-Agent': 'KrayDigitalDeliveryCalc/1.0 (+https://kraydigital.com/delivery-calculator/)' },
          signal: AbortSignal.timeout(6500),
        });
        if (!rResp.ok) continue;
        const rJson: any = await rResp.json();
        const cand = rJson?.routes?.[0];
        if (cand && Number.isFinite(cand.distance)) {
          route = cand;
          routeSource = rUrl.includes('openstreetmap.de') ? 'fossgis' : 'osrm';
          break;
        }
      } catch {}
    }
    const crossBorder = Boolean(fromCC && toCC && fromCC !== toCC);
    if (!route) {
      return res.status(503).json({
        ok: false,
        error: 'osrm_unavailable',
        from: { name: fromName, lat: Number(fLat.toFixed(5)), lon: Number(fLon.toFixed(5)), countryCode: fromCC },
        to: { name: toName, lat: Number(tLat.toFixed(5)), lon: Number(tLon.toFixed(5)), countryCode: toCC },
        crossBorder,
      });
    }

    const coords = Array.isArray(route.geometry?.coordinates)
      ? route.geometry.coordinates.map((c: [number, number]) => [Number(c[1].toFixed(4)), Number(c[0].toFixed(4))])
      : [];
    const data = {
      ok: true,
      distanceKm: Number((route.distance / 1000).toFixed(1)),
      durationMin: Math.round((route.duration || 0) / 60),
      from: { name: fromName, lat: Number(fLat.toFixed(5)), lon: Number(fLon.toFixed(5)), countryCode: fromCC },
      to: { name: toName, lat: Number(tLat.toFixed(5)), lon: Number(tLon.toFixed(5)), countryCode: toCC },
      crossBorder,
      geometry: coords,
      source: routeSource,
    };
    if (deliveryRouteCache.size > 300) deliveryRouteCache.clear();
    deliveryRouteCache.set(cacheKey, { ts: Date.now(), data });
    res.setHeader('Cache-Control', 'public, max-age=86400');
    res.json(data);
  } catch {
    res.status(502).json({ ok: false, error: 'route_failed' });
  }
});

const deliveryReverseCache = new Map<string, { ts: number; data: any }>();

app.get('/api/delivery-reverse', async (req, res) => {
  try {
    const lat = parseFloat(String(req.query.lat || ''));
    const lon = parseFloat(String(req.query.lon || ''));
    const rawLang = String(req.query.lang || 'uk').toLowerCase();
    const lang = rawLang === 'ru' || rawLang === 'en' ? rawLang : 'uk';
    if (!Number.isFinite(lat) || !Number.isFinite(lon) || Math.abs(lat) > 90 || Math.abs(lon) > 180) {
      return res.status(400).json({ ok: false, error: 'invalid_coords' });
    }
    const key = `${lat.toFixed(2)},${lon.toFixed(2)}:${lang}`;
    const cached = deliveryReverseCache.get(key);
    if (cached && Date.now() - cached.ts < 24 * 3600 * 1000) {
      return res.json(cached.data);
    }
    const revUrl = `https://nominatim.openstreetmap.org/reverse?lat=${lat.toFixed(5)}&lon=${lon.toFixed(5)}&format=json&zoom=10&accept-language=${lang}`;
    const resp = await fetch(revUrl, {
      headers: { 'User-Agent': 'KrayDigitalDeliveryCalc/1.0 (+https://kraydigital.com/delivery-calculator/)' },
      signal: AbortSignal.timeout(6000),
    });
    if (!resp.ok) return res.status(502).json({ ok: false, error: 'reverse_unavailable' });
    const json: any = await resp.json();
    const addr = json?.address || {};
    const city = String(addr.city || addr.town || addr.village || addr.municipality || addr.county || json?.name || '').trim();
    if (!city) return res.status(404).json({ ok: false, error: 'city_not_found' });
    const countryCode = String(addr.country_code || '').toUpperCase();
    const data = { ok: true, city, countryCode, lat: Number(lat.toFixed(5)), lon: Number(lon.toFixed(5)), displayName: String(json?.display_name || city) };
    if (deliveryReverseCache.size > 300) deliveryReverseCache.clear();
    deliveryReverseCache.set(key, { ts: Date.now(), data });
    res.setHeader('Cache-Control', 'public, max-age=86400');
    res.json(data);
  } catch {
    res.status(502).json({ ok: false, error: 'reverse_failed' });
  }
});

const deliveryCityCache = new Map<string, { ts: number; data: any }>();

app.get('/api/delivery-city', async (req, res) => {
  try {
    const q = String(req.query.q || '').trim().slice(0, 80);
    const rawLang = String(req.query.lang || 'uk').toLowerCase();
    const lang = rawLang === 'ru' || rawLang === 'en' ? rawLang : 'uk';
    if (q.length < 2) return res.json({ ok: true, items: [] });

    const key = `${q.toLowerCase()}:${lang}`;
    const cached = deliveryCityCache.get(key);
    if (cached && Date.now() - cached.ts < 24 * 3600 * 1000) {
      return res.json(cached.data);
    }

    const pickBilingual = (nd: any, fallbackName: string) => {
      const ukN = String(nd?.['name:uk'] || '').trim();
      const ruN = String(nd?.['name:ru'] || '').trim();
      const enN = String(nd?.['name:en'] || nd?.int_name || '').trim();
      const locN = String(nd?.name || fallbackName || '').trim();
      const primary = lang === 'en' ? (enN || locN) : (lang === 'ru' ? (ruN || ukN || locN) : (ukN || ruN || locN));
      const alt = lang === 'en'
        ? ([ukN, ruN, locN].find((x) => x && x.toLowerCase() !== primary.toLowerCase() && /[а-яіїєґё]/i.test(x)) || '')
        : ([enN, locN].find((x) => x && x.toLowerCase() !== primary.toLowerCase() && /[a-z]/i.test(x)) || '');
      return { name: primary || fallbackName, altName: alt };
    };

    const uaHeaders = { 'User-Agent': 'KrayDigitalDeliveryCalc/1.0 (+https://kraydigital.com/delivery-calculator/)' };
    const langParam = lang === 'en' ? '&lang=en' : '';
    const [nomRes, pRes] = await Promise.allSettled([
      fetch(`https://nominatim.openstreetmap.org/search?city=${encodeURIComponent(q)}&format=json&addressdetails=1&namedetails=1&limit=4&accept-language=${lang}`, {
        headers: uaHeaders,
        signal: AbortSignal.timeout(4500),
      }).then((r) => (r.ok ? r.json() : [])),
      fetch(`https://photon.komoot.io/api/?q=${encodeURIComponent(q)}&limit=10&layer=city${langParam}`, {
        headers: uaHeaders,
        signal: AbortSignal.timeout(5000),
      }).then((r) => (r.ok ? r.json() : null)),
    ]);

    const items: any[] = [];
    const pushUnique = (cand: any) => {
      const dup = items.some((x) =>
        (x.name.toLowerCase() === cand.name.toLowerCase() && x.countryCode === cand.countryCode && x.region === cand.region) ||
        (Math.abs(x.lat - cand.lat) < 0.12 && Math.abs(x.lon - cand.lon) < 0.12)
      );
      if (!dup) items.push(cand);
    };

    if (nomRes.status === 'fulfilled' && Array.isArray(nomRes.value)) {
      for (const it of nomRes.value) {
        if (!it || it.class === 'waterway' || it.addresstype === 'river') continue;
        const lat = parseFloat(it.lat);
        const lon = parseFloat(it.lon);
        if (!Number.isFinite(lat) || !Number.isFinite(lon)) continue;
        const addr = it.address || {};
        const { name, altName } = pickBilingual(it.namedetails, String(addr.city || addr.town || addr.village || it.name || '').trim());
        if (!name) continue;
        const region = String(addr.state || addr.region || addr.county || '').trim();
        const country = String(addr.country || '').trim();
        pushUnique({ name, altName, region: [region, country].filter(Boolean).join(', '), countryCode: String(addr.country_code || '').toUpperCase(), lat: Number(lat.toFixed(5)), lon: Number(lon.toFixed(5)) });
      }
    }

    const photonItems: any[] = [];
    if (pRes.status === 'fulfilled' && pRes.value && Array.isArray(pRes.value.features)) {
      for (const f of pRes.value.features) {
        const p = f?.properties || {};
        if (p.osm_value === 'municipality' || p.osm_value === 'administrative') continue;
        const rawName = String(p.name || '').trim();
        if (!rawName) continue;
        const coords = f?.geometry?.coordinates;
        if (!Array.isArray(coords) || coords.length < 2) continue;
        const lon = parseFloat(coords[0]);
        const lat = parseFloat(coords[1]);
        if (!Number.isFinite(lat) || !Number.isFinite(lon)) continue;
        const region = String(p.state || p.county || '').trim();
        const country = String(p.country || '').trim();
        const osmId = p.osm_type && p.osm_id ? `${String(p.osm_type).toUpperCase()}${p.osm_id}` : '';
        photonItems.push({
          name: rawName,
          altName: '',
          region: [region, country].filter(Boolean).join(', '),
          countryCode: String(p.countrycode || '').toUpperCase(),
          lat: Number(lat.toFixed(5)),
          lon: Number(lon.toFixed(5)),
          _osmId: osmId,
        });
        if (photonItems.length >= 6) break;
      }
    }

    const needLookup = photonItems.filter((c) => !items.some((x) => Math.abs(x.lat - c.lat) < 0.12 && Math.abs(x.lon - c.lon) < 0.12) && /^[NWR]\d+$/.test(c._osmId));
    if (needLookup.length) {
      try {
        const lResp = await fetch(`https://nominatim.openstreetmap.org/lookup?osm_ids=${needLookup.map((x) => x._osmId).join(',')}&format=json&namedetails=1&accept-language=${lang}`, {
          headers: uaHeaders,
          signal: AbortSignal.timeout(4000),
        });
        if (lResp.ok) {
          const lList: any = await lResp.json();
          if (Array.isArray(lList)) {
            const byId = new Map<string, any>();
            for (const row of lList) {
              const t = row?.osm_type === 'relation' ? 'R' : (row?.osm_type === 'way' ? 'W' : 'N');
              if (row?.osm_id) byId.set(`${t}${row.osm_id}`, row);
            }
            for (const it of photonItems) {
              const row = byId.get(it._osmId);
              if (!row) continue;
              const bi = pickBilingual(row.namedetails, it.name);
              it.name = bi.name;
              it.altName = bi.altName;
            }
          }
        }
      } catch {}
    }
    for (const it of photonItems) {
      delete it._osmId;
      pushUnique(it);
      if (items.length >= 6) break;
    }

    const data = { ok: true, items: items.slice(0, 6) };
    if (deliveryCityCache.size > 400) deliveryCityCache.clear();
    deliveryCityCache.set(key, { ts: Date.now(), data });
    res.setHeader('Cache-Control', 'public, max-age=86400');
    res.json(data);
  } catch {
    res.status(502).json({ ok: false, items: [] });
  }
});

// Flip to true to re-enable guest login gates on tool endpoints (/api/shorten tinyurl & /api/site-audit)
const KRAY_TOOL_AUTH_GATES_ENABLED = false;

app.post('/api/shorten', express.json(), async (req, res) => {
  const { url, alias, provider } = req.body || {};
  const prov = provider === 'tinyurl' ? 'tinyurl' : 'local';

  if (prov === 'tinyurl') {
    if (KRAY_TOOL_AUTH_GATES_ENABLED && !getCabinetAuth(req)) {
      return res.status(401).json({ ok: false, error: 'AUTH_REQUIRED' });
    }
    const rawUrl = typeof url === 'string' ? url.trim() : '';
    let parsedUrl: URL;
    try {
      parsedUrl = new URL(rawUrl);
      if (parsedUrl.protocol !== 'http:' && parsedUrl.protocol !== 'https:') throw new Error('scheme');
    } catch {
      return res.status(400).json({ ok: false, error: 'INVALID_URL' });
    }
    try {
      const r = await fetch(`https://tinyurl.com/api-create.php?url=${encodeURIComponent(parsedUrl.toString())}`, { signal: AbortSignal.timeout(8000) });
      const text = (await r.text()).trim();
      if (!r.ok || !/^https?:\/\//i.test(text)) {
        return res.status(502).json({ ok: false, error: 'EXTERNAL_FAILED' });
      }
      return res.json({ ok: true, provider: 'tinyurl', shortUrl: text, code: text, url: parsedUrl.toString(), clicks: null });
    } catch {
      return res.status(502).json({ ok: false, error: 'EXTERNAL_FAILED' });
    }
  }

  const result = createShortLink(url, alias);
  if (result.ok === false) {
    return res.status(400).json({ ok: false, error: result.error });
  }
  return res.json({ ok: true, provider: 'local', ...result.record });
});

app.get('/api/shorten/:code', (req, res) => {
  const rec = getShortLinkStats(req.params.code);
  if (!rec) return res.status(404).json({ ok: false, error: 'NOT_FOUND' });
  return res.json({ ok: true, ...rec });
});

app.get('/s/:code', (req, res) => {
  const rec = resolveShortLink(req.params.code);
  if (!rec) return res.status(404).send('Short link not found');
  return res.redirect(302, rec.url);
});

app.get('/api/timer.gif', async (req, res) => {
  const rawC = typeof req.query.c === 'string' ? req.query.c : '';
  if (!rawC) {
    return res.status(400).send('Missing timer config');
  }
  try {
    const gifBuf = await renderTimerGif(rawC);
    res.setHeader('Content-Type', 'image/gif');
    res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, max-age=0');
    if (req.query.download === '1') {
      res.setHeader('Content-Disposition', 'attachment; filename="timer.gif"');
    }
    return res.send(gifBuf);
  } catch (err) {
    console.error('[timer.gif] render failed:', err);
    return res.status(500).send('Failed to render GIF timer');
  }
});

app.post('/api/video-to-gif', express.raw({ type: '*/*', limit: '100mb' }), async (req, res) => {
  if (!ffmpegPath) {
    return res.status(500).json({ success: false, error: 'FFmpeg binary not found' });
  }
  const inputBuf = req.body;
  if (!Buffer.isBuffer(inputBuf) || inputBuf.length === 0) {
    return res.status(400).json({ success: false, error: 'Empty video payload' });
  }

  const startSec = Math.max(0, parseFloat(String(req.query.start || '0')) || 0);
  const durationSec = Math.min(30, Math.max(0.5, parseFloat(String(req.query.duration || '10')) || 10));
  const fps = Math.min(25, Math.max(5, parseInt(String(req.query.fps || '12'), 10) || 12));
  const width = Math.min(960, Math.max(200, parseInt(String(req.query.width || '480'), 10) || 480));
  const rawExt = String(req.query.ext || 'mp4').replace(/[^a-z0-9]/gi, '').slice(0, 6) || 'mp4';

  const id = crypto.randomBytes(8).toString('hex');
  const inFile = path.join(os.tmpdir(), `kray_in_${id}.${rawExt}`);
  const outFile = path.join(os.tmpdir(), `kray_out_${id}.gif`);

  try {
    await fs.promises.writeFile(inFile, inputBuf);

    const vf = `fps=${fps},scale=${width}:-1:flags=lanczos,split[s0][s1];[s0]palettegen=max_colors=256:stats_mode=diff[p];[s1][p]paletteuse=dither=bayer:bayer_scale=5`;
    await new Promise<void>((resolve, reject) => {
      execFile(
        ffmpegPath as string,
        ['-y', '-ss', String(startSec), '-t', String(durationSec), '-i', inFile, '-vf', vf, '-loop', '0', outFile],
        { timeout: 120000, maxBuffer: 10 * 1024 * 1024 },
        (err) => (err ? reject(err) : resolve())
      );
    });

    const outBuf = await fs.promises.readFile(outFile);
    res.json({
      success: true,
      originalSize: inputBuf.length,
      gifSize: outBuf.length,
      duration: durationSec,
      fps,
      width,
      dataUrl: `data:image/gif;base64,${outBuf.toString('base64')}`
    });
  } catch (err: any) {
    console.error('Video to GIF error:', err);
    res.status(500).json({ success: false, error: err?.message || 'Conversion failed' });
  } finally {
    fs.promises.unlink(inFile).catch(() => {});
    fs.promises.unlink(outFile).catch(() => {});
  }
});

function getKyivWorkHoursState(now = new Date()) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Europe/Kyiv',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false
  }).formatToParts(now);

  const map: Record<string, string> = {};
  for (const p of parts) map[p.type] = p.value;

  const dayMap: Record<string, number> = { Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6, Sun: 0 };
  const day = dayMap[map.weekday || 'Mon'] ?? 1;
  const hour = parseInt(map.hour || '0', 10) % 24;
  const minute = parseInt(map.minute || '0', 10);
  const mins = hour * 60 + minute;

  const isWorkDay = day >= 1 && day <= 5;
  const isWorkingHours = isWorkDay && mins >= 9 * 60 && mins < 18 * 60;
  return { isWorkingHours, day, mins };
}

app.get('/api/contact-phone', (_req, res) => {
  const state = getKyivWorkHoursState();
  if (!state.isWorkingHours) {
    return res.json({ isWorkingHours: false });
  }
  const parts = ['+38', '063', '767', '83', '20'];
  return res.json({
    isWorkingHours: true,
    display: `${parts[0]} (${parts[1]}) ${parts[2]}-${parts[3]}-${parts[4]}`,
    href: `tel:${parts.join('')}`
  });
});

app.post('/api/convert-image', async (req, res) => {
  try {
    const { dataUrl, filename, format, quality, lossless } = req.body || {};
    if (!dataUrl || typeof dataUrl !== 'string') {
      return res.status(400).json({ success: false, error: 'Missing image data' });
    }

    const match = dataUrl.match(/^data:([^;]+);base64,(.+)$/);
    if (!match) {
      return res.status(400).json({ success: false, error: 'Invalid base64 dataUrl' });
    }

    const mimeIn = match[1].toLowerCase();
    const inputBuf = Buffer.from(match[2], 'base64');
    const targetFmt = format === 'avif' ? 'avif' : 'webp';
    const q = Math.min(100, Math.max(1, parseInt(quality, 10) || 80));
    const isLossless = Boolean(lossless);
    const isGif = mimeIn.includes('gif');

    let pipeline = sharp(inputBuf, { animated: isGif && targetFmt === 'webp', limitInputPixels: false });
    const meta = await pipeline.metadata();

    let outBuf: Buffer;
    if (targetFmt === 'avif') {
      outBuf = await pipeline.avif({ quality: q, lossless: isLossless, effort: 4 }).toBuffer();
    } else {
      outBuf = await pipeline.webp({ quality: q, lossless: isLossless, effort: 4 }).toBuffer();
    }

    const baseName = String(filename || 'image').replace(/\.[^/.]+$/, '');
    const outName = `${baseName}.${targetFmt}`;
    const outMime = targetFmt === 'avif' ? 'image/avif' : 'image/webp';
    const savingsPercent = inputBuf.length > 0
      ? Math.round(((inputBuf.length - outBuf.length) / inputBuf.length) * 100)
      : 0;

    res.json({
      success: true,
      filename: outName,
      format: targetFmt,
      originalSize: inputBuf.length,
      convertedSize: outBuf.length,
      savingsPercent,
      width: meta.width || 0,
      height: meta.height || 0,
      dataUrl: `data:${outMime};base64,${outBuf.toString('base64')}`
    });
  } catch (err: any) {
    console.error('Image convert error:', err);
    res.status(500).json({ success: false, error: err?.message || 'Conversion failed' });
  }
});

const siteAuditCache = new Map<string, { ts: number; data: any }>();

function isBlockedAuditHost(hostname: string): boolean {
  const h = (hostname || '').trim().toLowerCase().replace(/^\[|\]$/g, '');
  if (!h) return true;
  if (h === 'localhost' || h === '0.0.0.0' || h === '::1' || h === '::' || h.endsWith('.local') || h.endsWith('.internal')) return true;
  if (/^127\./.test(h) || /^10\./.test(h) || /^192\.168\./.test(h) || /^169\.254\./.test(h)) return true;
  if (/^172\.(1[6-9]|2\d|3[0-1])\./.test(h)) return true;
  if (/^(fc|fd|fe80:)/i.test(h)) return true;
  return false;
}

function normalizeAuditUrl(raw: string): URL | null {
  let s = String(raw || '').trim();
  if (!s || s.length > 500) return null;
  if (!/^https?:\/\//i.test(s)) s = `https://${s}`;
  try {
    const u = new URL(s);
    if (u.protocol !== 'http:' && u.protocol !== 'https:') return null;
    if (!u.hostname || !u.hostname.includes('.')) return null;
    if (isBlockedAuditHost(u.hostname)) return null;
    u.hash = '';
    return u;
  } catch {
    return null;
  }
}

function getAttr(tag: string, name: string): string {
  const re = new RegExp(`\\b${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s"'=<>` + '`' + `]+))`, 'i');
  const m = re.exec(tag);
  return m ? (m[1] ?? m[2] ?? m[3] ?? '').trim() : '';
}

function stripTags(html: string): string {
  return html
    .replace(/<script\b[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style\b[\s\S]*?<\/style>/gi, ' ')
    .replace(/<noscript\b[\s\S]*?<\/noscript>/gi, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function decodeHtmlEntitiesQuick(str: string): string {
  return String(str || '')
    .replace(/&amp;/gi, '&')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&nbsp;/gi, ' ');
}

function inspectHtmlCodeErrors(rawHtml: string) {
  const html = String(rawHtml || '');
  const htmlLines = html.split(/\r?\n/);
  const lineStarts: number[] = [0];
  for (let i = 0; i < html.length; i++) {
    if (html.charCodeAt(i) === 10) lineStarts.push(i + 1);
  }
  const posOf = (idx: number) => {
    let lo = 0;
    let hi = lineStarts.length - 1;
    while (lo < hi) {
      const mid = (lo + hi + 1) >> 1;
      if (lineStarts[mid] <= idx) lo = mid;
      else hi = mid - 1;
    }
    return { line: lo + 1, col: Math.max(0, idx - lineStarts[lo]) };
  };
  type IssueRec = { severity: 'error' | 'warn'; code: string; line: number; col: number; matchLen?: number; snippet: string; count?: number; detail?: string; closedBy?: string };
  const issues: IssueRec[] = [];
  const push = (it: IssueRec) => {
    if (issues.length < 30) issues.push(it);
  };
  const maskKeepNl = (s: string) => s.replace(/[^\n]/g, ' ');

  if (!/^\uFEFF?\s*<!doctype\s+html\b/i.test(html.slice(0, 400))) {
    push({ severity: 'error', code: 'missing_doctype', line: 1, col: 0, matchLen: 16, snippet: html.slice(0, 40).replace(/\s+/g, ' ').trim() || '(empty)' });
  }

  const openCmtIdx = html.lastIndexOf('<!--');
  if (openCmtIdx !== -1 && html.indexOf('-->', openCmtIdx + 4) === -1) {
    const p = posOf(openCmtIdx);
    push({ severity: 'error', code: 'unclosed_comment', line: p.line, col: p.col, matchLen: 4, snippet: '<!-- ...' });
  }

  let clean = html.replace(/<!--[\s\S]*?(?:-->|$)/g, maskKeepNl);
  clean = clean.replace(/<(script|style|textarea|template|noscript|xmp)\b[^>]*>[\s\S]*?<\/\1>/gi, maskKeepNl);
  const cleanNoSvg = clean.replace(/<svg\b[^>]*>[\s\S]*?<\/svg>/gi, maskKeepNl);

  const tracked = new Set(['div', 'section', 'main', 'header', 'footer', 'nav', 'article', 'aside', 'form', 'table', 'ul', 'ol', 'a', 'button', 'p', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'select', 'head', 'body']);
  const landmarks = new Set(['main', 'article', 'section', 'header', 'footer', 'nav', 'aside', 'form', 'table', 'body', 'head']);
  const deprecated = new Set(['font', 'center', 'marquee', 'blink', 'big', 'strike', 'frameset', 'frame', 'acronym']);
  const stack: Array<{ tag: string; line: number; col: number; len: number; snippet: string }> = [];
  const onStack = new Map<string, number>();
  const remOpen = new Map<string, number>();
  const remClose = new Map<string, number>();
  const idMap = new Map<string, Array<{ line: number; col: number; len: number }>>();
  let titleCount = 0;
  let titlePos = { line: 1, col: 0 };
  let mainCount = 0;
  let mainPos = { line: 1, col: 0 };

  type TagTok = { isClose: boolean; tag: string; attrs: string; attrsStart: number; isSelf: boolean; line: number; col: number; snip: string; mLen: number };
  const tokens: TagTok[] = [];
  const tagRe = /<(\/?)([a-zA-Z][a-zA-Z0-9-]*)\b((?:"[^"]*"|'[^']*'|[^'">])*)>/g;
  let m: RegExpExecArray | null;
  while ((m = tagRe.exec(cleanNoSvg)) !== null) {
    const isClose = m[1] === '/';
    const tag = m[2].toLowerCase();
    const attrs = m[3] || '';
    const attrsStart = m.index + 1 + m[1].length + m[2].length;
    const isSelf = /\/\s*$/.test(attrs);
    const p = posOf(m.index);
    const snip = m[0].replace(/\s+/g, ' ').slice(0, 72);
    const mLen = Math.min(m[0].length, 80);
    tokens.push({ isClose, tag, attrs, attrsStart, isSelf, line: p.line, col: p.col, snip, mLen });
    if (tracked.has(tag)) {
      if (isClose) remClose.set(tag, (remClose.get(tag) || 0) + 1);
      else if (!isSelf) remOpen.set(tag, (remOpen.get(tag) || 0) + 1);
    }
  }
  const incStack = (t: string) => onStack.set(t, (onStack.get(t) || 0) + 1);
  const decStack = (t: string) => onStack.set(t, Math.max(0, (onStack.get(t) || 0) - 1));
  const isMissingClose = (t: string) => (remClose.get(t) || 0) < (onStack.get(t) || 0) + (remOpen.get(t) || 0);
  const popTop = () => {
    const top = stack.pop();
    if (top) decStack(top.tag);
    return top;
  };

  for (const tk of tokens) {
    const { isClose, tag, attrs, isSelf, snip, mLen } = tk;
    const p = { line: tk.line, col: tk.col };
    if (tracked.has(tag)) {
      if (isClose) remClose.set(tag, Math.max(0, (remClose.get(tag) || 0) - 1));
      else if (!isSelf) remOpen.set(tag, Math.max(0, (remOpen.get(tag) || 0) - 1));
    }

    if (!isClose) {
      if (deprecated.has(tag)) {
        push({ severity: 'warn', code: 'deprecated_tag', line: p.line, col: p.col, matchLen: mLen, snippet: `<${tag}>`, detail: tag });
      }
      if (tag === 'title') {
        titleCount += 1;
        if (titleCount === 2) titlePos = p;
      }
      if (tag === 'main' && !/\bhidden\b/i.test(attrs)) {
        mainCount += 1;
        if (mainCount === 2) mainPos = p;
      }
      const idMatch = /\bid\s*=\s*(?:"([^"]+)"|'([^']+)'|([^\s"'=<>`]+))/i.exec(attrs);
      const idVal = (idMatch ? (idMatch[1] || idMatch[2] || idMatch[3] || '') : '').trim();
      if (idVal && idMatch) {
        const ap = posOf(tk.attrsStart + idMatch.index);
        const arr = idMap.get(idVal) || [];
        arr.push({ line: ap.line, col: ap.col, len: Math.min(idMatch[0].length, 80) });
        idMap.set(idVal, arr);
      }
      if (tag === 'img' || tag === 'iframe') {
        const srcM = /\bsrc\s*=\s*(?:""|'')/i.exec(attrs);
        if (srcM) {
          const ap = posOf(tk.attrsStart + srcM.index);
          push({ severity: 'warn', code: 'empty_attr', line: ap.line, col: ap.col, matchLen: srcM[0].length, snippet: snip, detail: 'src=""' });
        }
      }
      if (tag === 'a') {
        const hrefEmptyM = /\bhref\s*=\s*(?:""|'')/i.exec(attrs);
        const hrefJsM = /\bhref\s*=\s*(?:"\s*javascript:[^"]*"|'\s*javascript:[^']*')/i.exec(attrs);
        if (hrefEmptyM) {
          const ap = posOf(tk.attrsStart + hrefEmptyM.index);
          push({ severity: 'warn', code: 'empty_attr', line: ap.line, col: ap.col, matchLen: hrefEmptyM[0].length, snippet: snip, detail: 'href=""' });
        } else if (hrefJsM) {
          const ap = posOf(tk.attrsStart + hrefJsM.index);
          push({ severity: 'warn', code: 'js_void_href', line: ap.line, col: ap.col, matchLen: Math.min(hrefJsM[0].length, 80), snippet: snip });
        }
      }
      if (!isSelf && tracked.has(tag)) {
        if (tag === 'a' && stack.some((s) => s.tag === 'a' || s.tag === 'button')) {
          push({ severity: 'error', code: 'nested_interactive', line: p.line, col: p.col, matchLen: mLen, snippet: snip, detail: `<a>` });
        } else if (tag === 'button' && stack.some((s) => s.tag === 'a' || s.tag === 'button')) {
          push({ severity: 'error', code: 'nested_interactive', line: p.line, col: p.col, matchLen: mLen, snippet: snip, detail: `<button>` });
        }
        stack.push({ tag, line: p.line, col: p.col, len: mLen, snippet: snip });
        incStack(tag);
      }
    } else if (tracked.has(tag)) {
      if (stack.length && stack[stack.length - 1].tag === tag) {
        popTop();
      } else {
        const foundIdx = stack.map((s) => s.tag).lastIndexOf(tag);
        if (foundIdx === -1) {
          push({ severity: 'error', code: 'unexpected_close', line: p.line, col: p.col, matchLen: mLen, snippet: `</${tag}>`, detail: `</${tag}>` });
        } else {
          const missedPeek = stack.slice(foundIdx + 1);
          const hasExcessClose = (remClose.get(tag) || 0) + 1 > (onStack.get(tag) || 0) + (remOpen.get(tag) || 0);
          const blocksBalancedLandmark = missedPeek.some((s) => landmarks.has(s.tag) && !isMissingClose(s.tag));
          const top = stack[stack.length - 1];
          if (hasExcessClose || blocksBalancedLandmark) {
            if (top && isMissingClose(top.tag)) {
              popTop();
              push({ severity: 'error', code: 'unclosed_tag', line: top.line, col: top.col, matchLen: top.len, snippet: top.snippet, detail: `<${top.tag}>`, closedBy: `</${tag}>` });
            } else {
              push({ severity: 'error', code: 'unexpected_close', line: p.line, col: p.col, matchLen: mLen, snippet: `</${tag}>`, detail: `</${tag}>` });
            }
          } else {
            const missed = stack.splice(foundIdx + 1);
            for (const s of missed) decStack(s.tag);
            popTop();
            for (const un of missed.slice(-2)) {
              push({ severity: 'error', code: 'unclosed_tag', line: un.line, col: un.col, matchLen: un.len, snippet: un.snippet, detail: `<${un.tag}>`, closedBy: `</${tag}>` });
            }
          }
        }
      }
    }
  }

  for (const un of stack.slice(0, 4)) {
    push({ severity: 'error', code: 'unclosed_tag', line: un.line, col: un.col, matchLen: un.len, snippet: un.snippet, detail: `<${un.tag}>` });
  }
  if (titleCount > 1) {
    push({ severity: 'error', code: 'multiple_title', line: titlePos.line, col: titlePos.col, matchLen: 7, snippet: `<title> (${titleCount})`, count: titleCount });
  }
  if (mainCount > 1) {
    push({ severity: 'warn', code: 'multiple_main', line: mainPos.line, col: mainPos.col, matchLen: 5, snippet: `<main> (${mainCount})`, count: mainCount });
  }
  const wpMenuDupes: Array<{ idVal: string; line: number; col: number; len: number }> = [];
  for (const [idVal, locs] of idMap.entries()) {
    if (locs.length > 1) {
      if (/^menu-item-/i.test(idVal)) {
        wpMenuDupes.push({ idVal, line: locs[1].line, col: locs[1].col, len: locs[1].len });
      } else {
        push({ severity: 'error', code: 'duplicate_id', line: locs[1].line, col: locs[1].col, matchLen: locs[1].len, snippet: `id="${idVal}"`, count: locs.length, detail: locs.slice(0, 4).map((x) => x.line).join(', ') });
      }
    }
  }
  if (wpMenuDupes.length > 0) {
    const first = wpMenuDupes[0];
    const sample = wpMenuDupes.slice(0, 5).map((d) => d.idVal).join(', ') + (wpMenuDupes.length > 5 ? ', …' : '');
    issues.push({ severity: 'warn', code: 'duplicate_wp_menu_ids', line: first.line, col: first.col, matchLen: first.len, snippet: `id="menu-item-*" (${wpMenuDupes.length})`, count: wpMenuDupes.length, detail: sample });
  }

  const issuesWithContext = issues.map((it) => {
    const startLn = Math.max(1, it.line - 2);
    const endLn = Math.min(htmlLines.length, it.line + 2);
    const context: Array<{ ln: number; text: string; hit: boolean; hlStart?: number; hlEnd?: number }> = [];
    for (let ln = startLn; ln <= endLn; ln++) {
      const rawLine = htmlLines[ln - 1] ?? '';
      if (ln === it.line) {
        if (rawLine.length <= 220) {
          context.push({ ln, text: rawLine, hit: true, hlStart: it.col, hlEnd: Math.min(rawLine.length, it.col + (it.matchLen || 4)) });
        } else {
          const wStart = Math.max(0, it.col - 70);
          const wEnd = Math.min(rawLine.length, wStart + 220);
          const pre = wStart > 0 ? '…' : '';
          const suf = wEnd < rawLine.length ? '…' : '';
          const relStart = pre.length + (it.col - wStart);
          const relEnd = Math.min(pre.length + (wEnd - wStart), relStart + (it.matchLen || 4));
          context.push({ ln, text: `${pre}${rawLine.slice(wStart, wEnd)}${suf}`, hit: true, hlStart: relStart, hlEnd: relEnd });
        }
      } else {
        context.push({ ln, text: rawLine.length > 180 ? `${rawLine.slice(0, 179)}…` : rawLine, hit: false });
      }
    }
    return { ...it, col: it.col + 1, context };
  });

  return {
    errorCount: issues.filter((i) => i.severity === 'error').length,
    warnCount: issues.filter((i) => i.severity === 'warn').length,
    issues: issuesWithContext,
  };
}

function analyzeHtmlSiteAudit(
  requestedUrl: string,
  finalUrl: string,
  statusCode: number,
  headers: Headers,
  html: string,
  htmlBytes: number,
  ttfbMs: number,
  robotsOk: boolean,
  sitemapOk: boolean,
) {
  const isHttps = finalUrl.startsWith('https://');
  const httpRedirectedToHttps = requestedUrl.startsWith('http://') && isHttps;
  const contentEncoding = (headers.get('content-encoding') || '').toLowerCase();
  const hasCompression = /\b(br|gzip|zstd|deflate)\b/.test(contentEncoding);
  const cacheControl = headers.get('cache-control') || '';
  const etag = headers.get('etag') || '';
  const hsts = headers.get('strict-transport-security') || '';
  const csp = headers.get('content-security-policy') || '';
  const xContentType = headers.get('x-content-type-options') || '';
  const xFrame = headers.get('x-frame-options') || '';
  const referrerPolicy = headers.get('referrer-policy') || '';
  const hasFrameProtection = Boolean(xFrame) || /frame-ancestors/i.test(csp);

  const headMatch = /<head\b[^>]*>([\s\S]*?)<\/head>/i.exec(html);
  const headHtml = headMatch ? headMatch[1] : html.slice(0, 15000);
  const htmlTagMatch = /<html\b([^>]*)>/i.exec(html);
  const htmlLang = htmlTagMatch ? getAttr(htmlTagMatch[1], 'lang') : '';

  const titleMatch = /<title\b[^>]*>([\s\S]*?)<\/title>/i.exec(html);
  const title = titleMatch ? decodeHtmlEntitiesQuick(stripTags(titleMatch[1])) : '';

  const metaTags = html.match(/<meta\b[^>]*>/gi) || [];
  let description = '';
  let viewport = '';
  let robotsMeta = '';
  let ogTitle = '';
  let ogDescription = '';
  let ogImage = '';
  for (const tag of metaTags) {
    const name = getAttr(tag, 'name').toLowerCase();
    const prop = getAttr(tag, 'property').toLowerCase();
    const content = decodeHtmlEntitiesQuick(getAttr(tag, 'content'));
    if (name === 'description' && !description) description = content;
    else if (name === 'viewport' && !viewport) viewport = content;
    else if (name === 'robots' && !robotsMeta) robotsMeta = content;
    else if (prop === 'og:title' && !ogTitle) ogTitle = content;
    else if (prop === 'og:description' && !ogDescription) ogDescription = content;
    else if (prop === 'og:image' && !ogImage) ogImage = content;
  }

  const linkTags = html.match(/<link\b[^>]*>/gi) || [];
  let canonical = '';
  let favicon = '';
  let hasHreflang = false;
  let styleCount = 0;
  for (const tag of linkTags) {
    const rel = getAttr(tag, 'rel').toLowerCase();
    const href = getAttr(tag, 'href');
    if (rel === 'canonical' && href && !canonical) canonical = href;
    if (/\bicon\b|apple-touch-icon/.test(rel) && href && !favicon) favicon = href;
    if (rel === 'alternate' && getAttr(tag, 'hreflang')) hasHreflang = true;
    if (rel.includes('stylesheet') && href) styleCount += 1;
  }

  const h1Matches = html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi) || [];
  const h1s = h1Matches.map((m) => decodeHtmlEntitiesQuick(stripTags(m))).filter(Boolean);
  const h2Count = (html.match(/<h2\b[^>]*>/gi) || []).length;
  const hasJsonLd = /<script\b[^>]*type\s*=\s*["']application\/ld\+json["'][^>]*>/i.test(html);
  const isNoindex = /\bnoindex\b/i.test(robotsMeta);

  // Scripts in <head> & total
  const headScripts = headHtml.match(/<script\b[^>]*>/gi) || [];
  let blockingScripts = 0;
  for (const tag of headScripts) {
    if (!getAttr(tag, 'src')) continue;
    const type = getAttr(tag, 'type').toLowerCase();
    const isAsync = /\basync\b/i.test(tag);
    const isDefer = /\bdefer\b/i.test(tag);
    if (!isAsync && !isDefer && type !== 'module') blockingScripts += 1;
  }
  const allExternalScripts = (html.match(/<script\b[^>]*\bsrc\s*=/gi) || []).length;

  // Images
  const imgTags = html.match(/<img\b[^>]*>/gi) || [];
  let imgsWithAlt = 0;
  let imgsModern = 0;
  let imgsLazy = 0;
  let mixedContentCount = 0;
  for (const tag of imgTags) {
    const hasAltAttr = /\balt\s*=/i.test(tag);
    const altVal = getAttr(tag, 'alt');
    if (hasAltAttr && (altVal.length > 0 || /aria-hidden\s*=\s*["']true["']/i.test(tag) || /role\s*=\s*["']presentation["']/i.test(tag))) {
      imgsWithAlt += 1;
    }
    const src = (getAttr(tag, 'src') || getAttr(tag, 'data-src') || '').toLowerCase();
    if (/\.(webp|avif|svg)(\?|#|$)|^data:image\/(webp|avif|svg)/i.test(src)) imgsModern += 1;
    if (/loading\s*=\s*["']lazy["']/i.test(tag)) imgsLazy += 1;
    if (isHttps && /^http:\/\//i.test(src)) mixedContentCount += 1;
  }
  if (isHttps) {
    for (const tag of [...linkTags, ...(html.match(/<script\b[^>]*>/gi) || [])]) {
      const ref = getAttr(tag, 'href') || getAttr(tag, 'src');
      if (/^http:\/\//i.test(ref)) mixedContentCount += 1;
    }
  }

  // Links & buttons
  const anchorTags = html.match(/<a\b[^>]*>[\s\S]*?<\/a>/gi) || [];
  let unsafeBlankLinks = 0;
  let emptyControls = 0;
  let internalLinksCount = 0;
  let externalLinksCount = 0;
  let pageHostNorm = '';
  try {
    pageHostNorm = new URL(finalUrl).hostname.toLowerCase().replace(/^www\./, '');
  } catch {}
  for (const block of anchorTags) {
    const openMatch = /^<a\b[^>]*>/i.exec(block);
    const open = openMatch ? openMatch[0] : '';
    const rawHref = getAttr(open, 'href').trim();
    if (rawHref && !rawHref.startsWith('#') && !/^(javascript|mailto|tel|data|sms|viber|tg):/i.test(rawHref)) {
      try {
        const resolved = new URL(rawHref, finalUrl);
        if (resolved.protocol === 'http:' || resolved.protocol === 'https:') {
          const hNorm = resolved.hostname.toLowerCase().replace(/^www\./, '');
          if (pageHostNorm && hNorm === pageHostNorm) internalLinksCount += 1;
          else externalLinksCount += 1;
        }
      } catch {}
    }
    if (getAttr(open, 'target').toLowerCase() === '_blank') {
      const rel = getAttr(open, 'rel').toLowerCase();
      if (!rel.includes('noopener') && !rel.includes('noreferrer')) unsafeBlankLinks += 1;
    }
    const inner = stripTags(block);
    const hasAria = Boolean(getAttr(open, 'aria-label') || getAttr(open, 'title'));
    const hasImgAlt = /<img\b[^>]*\balt\s*=\s*["'][^"']+["']/i.test(block);
    const hasSvgTitle = /<title\b[^>]*>[^<]+<\/title>/i.test(block);
    if (!inner && !hasAria && !hasImgAlt && !hasSvgTitle) emptyControls += 1;
  }
  const btnTags = html.match(/<button\b[^>]*>[\s\S]*?<\/button>/gi) || [];
  for (const block of btnTags) {
    const openMatch = /^<button\b[^>]*>/i.exec(block);
    const open = openMatch ? openMatch[0] : '';
    const inner = stripTags(block);
    const hasAria = Boolean(getAttr(open, 'aria-label') || getAttr(open, 'title'));
    if (!inner && !hasAria) emptyControls += 1;
  }

  // Form inputs
  const inputs = (html.match(/<input\b[^>]*>/gi) || []).filter((t) => {
    const tp = getAttr(t, 'type').toLowerCase();
    return !['hidden', 'submit', 'button', 'reset', 'image'].includes(tp);
  });
  let labeledInputs = 0;
  for (const tag of inputs) {
    const id = getAttr(tag, 'id');
    const hasAria = Boolean(getAttr(tag, 'aria-label') || getAttr(tag, 'aria-labelledby') || getAttr(tag, 'placeholder') || getAttr(tag, 'title'));
    const hasForLabel = id ? new RegExp(`<label\\b[^>]*\\bfor\\s*=\\s*["']${id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}["']`, 'i').test(html) : false;
    if (hasAria || hasForLabel) labeledInputs += 1;
  }

  // Landmarks & words
  const hasMain = /<main\b/i.test(html);
  const hasHeader = /<header\b/i.test(html);
  const hasFooter = /<footer\b/i.test(html);
  const bodyMatch = /<body\b[^>]*>([\s\S]*?)<\/body>/i.exec(html);
  const bodyText = stripTags(bodyMatch ? bodyMatch[1] : html);
  const words = bodyText ? bodyText.split(/\s+/).filter((w) => w.length > 1) : [];
  const wordCount = words.length;
  const htmlSizeKb = Math.round((htmlBytes / 1024) * 10) / 10;

  // Build scored categories (sum = 100)
  const titleLen = title.length;
  const descLen = description.length;
  const ogCount = (ogTitle ? 1 : 0) + (ogDescription ? 1 : 0) + (ogImage ? 1 : 0);
  const altPct = imgTags.length ? Math.round((imgsWithAlt / imgTags.length) * 100) : 100;
  const modernPct = imgTags.length ? Math.round((imgsModern / imgTags.length) * 100) : 100;
  const lazyPct = imgTags.length > 1 ? Math.round((imgsLazy / imgTags.length) * 100) : 100;

  const seoChecks = [
    { id: 'title', maxPoints: 5, points: titleLen >= 30 && titleLen <= 65 ? 5 : (titleLen > 0 ? 3 : 0), value: titleLen ? `${titleLen}` : '—' },
    { id: 'description', maxPoints: 4, points: descLen >= 70 && descLen <= 165 ? 4 : (descLen > 0 ? 2 : 0), value: descLen ? `${descLen}` : '—' },
    { id: 'h1', maxPoints: 4, points: h1s.length === 1 ? 4 : (h1s.length > 1 ? 2 : 0), value: `${h1s.length}` },
    { id: 'canonical', maxPoints: 2, points: canonical ? 2 : 0, value: canonical ? 'OK' : '—' },
    { id: 'robots_index', maxPoints: 2, points: isNoindex ? 0 : 2, value: isNoindex ? 'noindex' : 'index' },
    { id: 'robots_txt', maxPoints: 2, points: robotsOk ? 2 : 0, value: robotsOk ? '200 OK' : '—' },
    { id: 'sitemap_xml', maxPoints: 2, points: sitemapOk ? 2 : 0, value: sitemapOk ? '200 OK' : '—' },
    { id: 'schema_ld', maxPoints: 2, points: hasJsonLd ? 2 : 0, value: hasJsonLd ? 'JSON-LD' : '—' },
    { id: 'og_tags', maxPoints: 2, points: ogCount === 3 ? 2 : (ogCount > 0 ? 1 : 0), value: `${ogCount}/3` },
  ];

  const speedChecks = [
    { id: 'ttfb', maxPoints: 6, points: ttfbMs <= 500 ? 6 : (ttfbMs <= 1000 ? 4 : (ttfbMs <= 1800 ? 2 : 0)), value: `${ttfbMs} ms` },
    { id: 'html_size', maxPoints: 4, points: htmlSizeKb <= 80 ? 4 : (htmlSizeKb <= 180 ? 3 : (htmlSizeKb <= 350 ? 1 : 0)), value: `${htmlSizeKb} KB` },
    { id: 'compression', maxPoints: 4, points: hasCompression ? 4 : 0, value: hasCompression ? contentEncoding : 'none' },
    { id: 'cache_control', maxPoints: 3, points: (cacheControl || etag) ? 3 : 0, value: cacheControl ? (cacheControl.length > 28 ? `${cacheControl.slice(0, 27)}…` : cacheControl) : (etag ? 'ETag' : '—') },
    { id: 'blocking_scripts', maxPoints: 4, points: blockingScripts === 0 ? 4 : (blockingScripts <= 2 ? 2 : 0), value: `${blockingScripts}` },
    { id: 'modern_images', maxPoints: 2, points: imgTags.length === 0 || modernPct >= 50 ? 2 : (modernPct > 0 ? 1 : 0), value: imgTags.length ? `${modernPct}%` : '0 img' },
    { id: 'lazy_images', maxPoints: 2, points: imgTags.length <= 1 || lazyPct >= 50 ? 2 : (lazyPct > 0 ? 1 : 0), value: imgTags.length > 1 ? `${lazyPct}%` : 'OK' },
  ];

  const securityChecks = [
    { id: 'https', maxPoints: 6, points: isHttps ? 6 : 0, value: isHttps ? 'HTTPS' : 'HTTP' },
    { id: 'hsts', maxPoints: 3, points: hsts ? 3 : 0, value: hsts ? 'OK' : '—' },
    { id: 'x_content_type', maxPoints: 2, points: /nosniff/i.test(xContentType) ? 2 : 0, value: xContentType || '—' },
    { id: 'x_frame', maxPoints: 3, points: hasFrameProtection ? 3 : 0, value: xFrame || (/frame-ancestors/i.test(csp) ? 'CSP' : '—') },
    { id: 'csp', maxPoints: 2, points: csp ? 2 : 0, value: csp ? 'OK' : '—' },
    { id: 'referrer_policy', maxPoints: 2, points: referrerPolicy ? 2 : 0, value: referrerPolicy || '—' },
    { id: 'mixed_content', maxPoints: 2, points: mixedContentCount === 0 ? 2 : 0, value: `${mixedContentCount}` },
  ];

  const mobileChecks = [
    { id: 'viewport', maxPoints: 5, points: /width\s*=\s*device-width/i.test(viewport) ? 5 : (viewport ? 2 : 0), value: viewport ? 'OK' : '—' },
    { id: 'favicon', maxPoints: 3, points: favicon ? 3 : 0, value: favicon ? 'OK' : '—' },
    { id: 'headings_h2', maxPoints: 2, points: h2Count > 0 ? 2 : 0, value: `${h2Count}` },
    { id: 'word_count', maxPoints: 3, points: wordCount >= 250 ? 3 : (wordCount >= 80 ? 2 : 0), value: `${wordCount}` },
    { id: 'external_links', maxPoints: 2, points: unsafeBlankLinks === 0 ? 2 : 0, value: unsafeBlankLinks ? `${unsafeBlankLinks} unsafe` : 'OK' },
  ];

  const a11yChecks = [
    { id: 'html_lang', maxPoints: 3, points: htmlLang ? 3 : 0, value: htmlLang || '—' },
    { id: 'img_alt', maxPoints: 4, points: imgTags.length === 0 || altPct === 100 ? 4 : (altPct >= 75 ? 2 : 0), value: imgTags.length ? `${altPct}%` : '0 img' },
    { id: 'landmarks', maxPoints: 3, points: hasMain && (hasHeader || hasFooter) ? 3 : ((hasMain || hasHeader || hasFooter) ? 1 : 0), value: [hasHeader ? 'header' : '', hasMain ? 'main' : '', hasFooter ? 'footer' : ''].filter(Boolean).join(', ') || '—' },
    { id: 'form_labels', maxPoints: 2, points: inputs.length === 0 || labeledInputs === inputs.length ? 2 : 0, value: inputs.length ? `${labeledInputs}/${inputs.length}` : '0' },
    { id: 'empty_controls', maxPoints: 3, points: emptyControls === 0 ? 3 : (emptyControls <= 3 ? 1 : 0), value: `${emptyControls}` },
  ];

  const finalizeCategory = (id: string, checks: any[]) => {
    const tagged = checks.map((c) => ({
      ...c,
      status: c.points === c.maxPoints ? 'pass' : (c.points > 0 ? 'warn' : 'fail'),
    }));
    const score = tagged.reduce((s, c) => s + c.points, 0);
    const maxScore = tagged.reduce((s, c) => s + c.maxPoints, 0);
    return {
      id,
      score,
      maxScore,
      pct: maxScore ? Math.round((score / maxScore) * 100) : 0,
      passCount: tagged.filter((c) => c.status === 'pass').length,
      warnCount: tagged.filter((c) => c.status === 'warn').length,
      failCount: tagged.filter((c) => c.status === 'fail').length,
      checks: tagged,
    };
  };

  const categories = [
    finalizeCategory('seo', seoChecks),
    finalizeCategory('speed', speedChecks),
    finalizeCategory('security', securityChecks),
    finalizeCategory('mobile', mobileChecks),
    finalizeCategory('a11y', a11yChecks),
  ];

  const rawTotal = categories.reduce((s, c) => s + c.score, 0);
  const score = Math.max(1, Math.min(100, Math.round(rawTotal)));
  const grade = score >= 90 ? 'excellent' : (score >= 70 ? 'good' : (score >= 45 ? 'needs_work' : 'critical'));

  return {
    success: true,
    url: requestedUrl,
    finalUrl,
    statusCode,
    ttfbMs,
    htmlSizeKb,
    contentEncoding: hasCompression ? contentEncoding : 'none',
    https: isHttps,
    httpRedirectedToHttps,
    robotsOk,
    sitemapOk,
    wordCount,
    imgCount: imgTags.length,
    internalLinksCount,
    externalLinksCount,
    scriptCount: allExternalScripts,
    styleCount,
    hasJsonLd,
    hasHreflang,
    codeIssues: inspectHtmlCodeErrors(html),
    score,
    grade,
    categories,
    meta: {
      title,
      description,
      canonical,
      lang: htmlLang,
      h1s: h1s.slice(0, 5),
      ogTitle,
      ogDescription,
      ogImage,
      favicon,
      robots: robotsMeta,
    },
    securityHeaders: {
      hsts: Boolean(hsts),
      csp: Boolean(csp),
      xContentType: Boolean(/nosniff/i.test(xContentType)),
      xFrame: hasFrameProtection,
      referrerPolicy: Boolean(referrerPolicy),
    },
    analyzedAt: new Date().toISOString(),
  };
}

async function checkExternalLinksFromHtml(html: string, finalUrl: string, ua: string) {
  let pageHostNorm = '';
  try {
    pageHostNorm = new URL(finalUrl).hostname.toLowerCase().replace(/^www\./, '');
  } catch {
    return { totalFound: 0, uniqueHosts: [], checkedCount: 0, dofollowCount: 0, nofollowCount: 0, okCount: 0, redirectCount: 0, brokenCount: 0, blockedCount: 0, items: [] };
  }
  type ExtRec = { url: string; host: string; anchor: string; occurrences: number; nofollow: boolean; sponsored: boolean; ugc: boolean; targetBlank: boolean; unsafeBlank: boolean };
  const extMap = new Map<string, ExtRec>();
  const anchorTags = html.match(/<a\b[^>]*>[\s\S]*?<\/a>/gi) || [];
  for (const block of anchorTags) {
    const openMatch = /^<a\b[^>]*>/i.exec(block);
    const open = openMatch ? openMatch[0] : '';
    const rawHref = getAttr(open, 'href').trim();
    if (!rawHref || rawHref.startsWith('#') || /^(javascript|mailto|tel|data|sms|viber|tg):/i.test(rawHref)) continue;
    try {
      const resolved = new URL(rawHref, finalUrl);
      if (resolved.protocol !== 'http:' && resolved.protocol !== 'https:') continue;
      const hNorm = resolved.hostname.toLowerCase().replace(/^www\./, '');
      if (!hNorm || hNorm === pageHostNorm) continue;
      resolved.hash = '';
      const cleanUrl = resolved.toString();
      const rel = getAttr(open, 'rel').toLowerCase();
      const nofollow = /\bnofollow\b/.test(rel);
      const sponsored = /\bsponsored\b/.test(rel);
      const ugc = /\bugc\b/.test(rel);
      const targetBlank = getAttr(open, 'target').toLowerCase() === '_blank';
      const unsafeBlank = targetBlank && !rel.includes('noopener') && !rel.includes('noreferrer');
      const existing = extMap.get(cleanUrl);
      if (existing) {
        existing.occurrences += 1;
        if (unsafeBlank) existing.unsafeBlank = true;
        continue;
      }
      const altM = /<img\b[^>]*\balt\s*=\s*["']([^"']+)["']/i.exec(block);
      const anchor = (stripTags(block) || getAttr(open, 'aria-label') || getAttr(open, 'title') || (altM ? altM[1] : '')).replace(/\s+/g, ' ').trim().slice(0, 60);
      extMap.set(cleanUrl, { url: cleanUrl, host: hNorm, anchor, occurrences: 1, nofollow, sponsored, ugc, targetBlank, unsafeBlank });
    } catch {}
  }
  const allEntries = Array.from(extMap.values());
  const hostSet = new Set(allEntries.map((e) => e.host));
  const capped = allEntries.slice(0, 50);
  const MAX_CHECK = 16;

  const checkOne = async (rec: ExtRec) => {
    try {
      const parsed = new URL(rec.url);
      if ((parsed.protocol !== 'http:' && parsed.protocol !== 'https:') || isBlockedAuditHost(parsed.hostname)) {
        return { ...rec, status: 0, state: 'blocked' as const, redirectTo: '', ms: 0 };
      }
    } catch {
      return { ...rec, status: 0, state: 'broken' as const, redirectTo: '', ms: 0 };
    }
    const runFetch = async (method: 'HEAD' | 'GET') => {
      const ctrl = new AbortController();
      const t = setTimeout(() => ctrl.abort(), 4500);
      const start = Date.now();
      try {
        const r = await fetch(rec.url, { method, redirect: 'manual', signal: ctrl.signal, headers: { 'User-Agent': ua, Accept: 'text/html,*/*;q=0.5' } });
        const ms = Date.now() - start;
        if (method === 'GET') { try { r.body?.cancel?.().catch(() => {}); } catch {} }
        return { status: r.status, loc: r.headers.get('location') || '', ms };
      } finally { clearTimeout(t); }
    };
    try {
      let res = await runFetch('HEAD');
      if ([400, 405, 406, 501].includes(res.status)) res = await runFetch('GET');
      const status = res.status;
      let redirectTo = '';
      if (status >= 300 && status < 400 && res.loc) {
        try { redirectTo = new URL(res.loc, rec.url).toString(); } catch { redirectTo = res.loc; }
      }
      const state: 'ok' | 'redirect' | 'blocked' | 'broken' =
        status >= 200 && status < 300 ? 'ok'
          : status >= 300 && status < 400 ? 'redirect'
          : [401, 403, 429, 999].includes(status) ? 'blocked'
          : 'broken';
      return { ...rec, status, state, redirectTo, ms: res.ms };
    } catch {
      return { ...rec, status: 0, state: 'broken' as const, redirectTo: '', ms: 0 };
    }
  };

  const toCheck = capped.slice(0, MAX_CHECK);
  const unchecked = capped.slice(MAX_CHECK).map((r) => ({ ...r, status: -1, state: 'unchecked' as const, redirectTo: '', ms: 0 }));
  const checkedItems: Array<ExtRec & { status: number; state: 'ok' | 'redirect' | 'blocked' | 'broken' | 'unchecked'; redirectTo: string; ms: number }> = [];
  for (let i = 0; i < toCheck.length; i += 4) {
    const batch = await Promise.all(toCheck.slice(i, i + 4).map((rec) => checkOne(rec)));
    checkedItems.push(...batch);
  }
  const items = [...checkedItems, ...unchecked];
  const order = { broken: 0, redirect: 1, blocked: 2, ok: 3, unchecked: 4 };
  items.sort((a, b) => order[a.state] - order[b.state] || a.host.localeCompare(b.host));
  return {
    totalFound: allEntries.length,
    uniqueHosts: Array.from(hostSet).slice(0, 30),
    checkedCount: checkedItems.length,
    dofollowCount: allEntries.filter((x) => !x.nofollow && !x.sponsored && !x.ugc).length,
    nofollowCount: allEntries.filter((x) => x.nofollow || x.sponsored || x.ugc).length,
    okCount: checkedItems.filter((x) => x.state === 'ok').length,
    redirectCount: checkedItems.filter((x) => x.state === 'redirect').length,
    brokenCount: checkedItems.filter((x) => x.state === 'broken').length,
    blockedCount: checkedItems.filter((x) => x.state === 'blocked').length,
    items,
  };
}

function getApexDomain(hostname: string): string {
  const clean = String(hostname || '').toLowerCase().replace(/^www\./, '');
  const parts = clean.split('.').filter(Boolean);
  if (parts.length <= 2) return clean;
  const twoPartTlds = new Set(['com.ua', 'pp.ua', 'org.ua', 'net.ua', 'in.ua', 'kiev.ua', 'kyiv.ua', 'dp.ua', 'kh.ua', 'od.ua', 'lviv.ua', 'co.uk', 'org.uk', 'com.au', 'co.nz', 'com.br', 'com.pl', 'com.tr']);
  const last2 = parts.slice(-2).join('.');
  if (twoPartTlds.has(last2) && parts.length >= 3) {
    return parts.slice(-3).join('.');
  }
  return last2;
}

function detectDnsProvider(nsList: string[]): string {
  const s = nsList.join(' ').toLowerCase();
  if (!s) return '';
  if (s.includes('cloudflare')) return 'Cloudflare';
  if (s.includes('ukraine.com.ua') || s.includes('adm.tools')) return 'Hosting Ukraine (ukraine.com.ua)';
  if (s.includes('nic.ua')) return 'NIC.UA';
  if (s.includes('mirohost')) return 'Mirohost';
  if (s.includes('cityhost')) return 'Cityhost';
  if (s.includes('freehost')) return 'Freehost';
  if (s.includes('awsdns')) return 'AWS Route 53';
  if (s.includes('googledomains') || s.includes('ns-cloud-')) return 'Google Cloud DNS';
  if (s.includes('azure-dns')) return 'Azure DNS';
  if (s.includes('digitalocean')) return 'DigitalOcean';
  if (s.includes('hetzner')) return 'Hetzner';
  if (s.includes('namecheap') || s.includes('registrar-servers')) return 'Namecheap';
  if (s.includes('domaincontrol') || s.includes('godaddy')) return 'GoDaddy';
  if (s.includes('dns-parking') || s.includes('hostinger')) return 'Hostinger';
  if (s.includes('wixdns')) return 'Wix';
  if (s.includes('shopify')) return 'Shopify';
  if (s.includes('reg.ru')) return 'REG.RU';
  if (s.includes('beget')) return 'Beget';
  if (s.includes('timeweb')) return 'Timeweb';
  if (s.includes('selectel')) return 'Selectel';
  if (s.includes('ovh')) return 'OVHcloud';
  if (s.includes('linode') || s.includes('akamai')) return 'Akamai / Linode';
  return nsList[0] || '';
}

function detectMailProvider(mxList: string[]): string {
  const s = mxList.join(' ').toLowerCase();
  if (!s) return '';
  if (s.includes('google') || s.includes('googlemail')) return 'Google Workspace';
  if (s.includes('outlook') || s.includes('protection.outlook')) return 'Microsoft 365';
  if (s.includes('zoho')) return 'Zoho Mail';
  if (s.includes('protonmail') || s.includes('proton.ch')) return 'Proton Mail';
  if (s.includes('mailgun')) return 'Mailgun';
  if (s.includes('sendgrid')) return 'SendGrid';
  if (s.includes('amazonses')) return 'Amazon SES';
  if (s.includes('ukraine.com.ua') || s.includes('adm.tools')) return 'Hosting Ukraine';
  if (s.includes('mirohost')) return 'Mirohost';
  if (s.includes('fastmail')) return 'Fastmail';
  if (s.includes('cloudflare')) return 'Cloudflare Email Routing';
  if (s.includes('yandex')) return 'Yandex Mail';
  if (s.includes('mail.ru')) return 'Mail.ru';
  if (s.includes('ukr.net')) return 'Ukr.net';
  return mxList[0] || '';
}

function detectTechStack(html: string, headers: Headers) {
  const h = (html || '').toLowerCase();
  const server = headers.get('server') || '';
  const poweredBy = headers.get('x-powered-by') || '';
  const sl = server.toLowerCase();
  const pl = poweredBy.toLowerCase();
  const generatorMatch = /<meta\b[^>]*name\s*=\s*["']generator["'][^>]*content\s*=\s*["']([^"']+)["']/i.exec(html);
  const generator = generatorMatch ? generatorMatch[1].trim() : '';
  const gl = generator.toLowerCase();

  const cms: string[] = [];
  const addCms = (label: string) => { if (!cms.includes(label)) cms.push(label); };
  if (h.includes('wp-content') || h.includes('wp-includes') || gl.includes('wordpress') || headers.get('x-pingback')) addCms('WordPress');
  if (h.includes('woocommerce') || gl.includes('woocommerce')) addCms('WooCommerce');
  if (h.includes('elementor')) addCms('Elementor');
  if (h.includes('cdn.shopify.com') || headers.get('x-shopify-stage') || headers.get('x-shopid')) addCms('Shopify');
  if (h.includes('catalog/view/theme') || h.includes('index.php?route=')) addCms('OpenCart');
  if (h.includes('prestashop') || gl.includes('prestashop')) addCms('PrestaShop');
  if (h.includes('mage/cookies') || h.includes('/static/version') || h.includes('magento')) addCms('Magento');
  if (h.includes('bitrix/js') || h.includes('bitrix/templates') || headers.get('x-bitrix-composite')) addCms('1C-Bitrix');
  if (h.includes('tildacdn') || h.includes('tilda-blocks') || h.includes('allrecords')) addCms('Tilda');
  if (h.includes('webflow.com') || h.includes('w-mod-js') || gl.includes('webflow')) addCms('Webflow');
  if (h.includes('wixstatic.com') || headers.get('x-wix-request-id') || gl.includes('wix.com')) addCms('Wix');
  if (h.includes('squarespace') || gl.includes('squarespace')) addCms('Squarespace');
  if (h.includes('/sites/default/files') || gl.includes('drupal') || headers.get('x-drupal-cache')) addCms('Drupal');
  if (gl.includes('joomla') || h.includes('/media/jui/')) addCms('Joomla');
  if (h.includes('horoshop') || h.includes('хорошоп')) addCms('Horoshop');
  if (h.includes('prom.ua') || h.includes('uaprom')) addCms('Prom.ua');
  if (h.includes('cs-cart') || h.includes('ty-mainbox')) addCms('CS-Cart');
  if (h.includes('modx') || gl.includes('modx')) addCms('MODX');
  if (gl.includes('ghost') || h.includes('/ghost/api')) addCms('Ghost');
  if (gl.includes('mediawiki') || h.includes('wgpagecontentlanguage') || h.includes('/w/load.php')) addCms('MediaWiki');
  if (gl.includes('datalife')) addCms('DataLife Engine');

  const frameworks: string[] = [];
  const addFw = (label: string) => { if (!frameworks.includes(label)) frameworks.push(label); };
  if (h.includes('__next') || h.includes('_next/static')) addFw('Next.js');
  if (h.includes('__nuxt') || h.includes('_nuxt/')) addFw('Nuxt');
  if (h.includes('data-reactroot') || h.includes('react-dom') || h.includes('__react') || h.includes('/assets/index-')) {
    if (h.includes('react') || h.includes('data-react') || h.includes('__next')) addFw('React');
  }
  if (h.includes('data-v-') || h.includes('__vue') || h.includes('vue.js') || h.includes('vue.min.js')) addFw('Vue.js');
  if (h.includes('ng-version') || h.includes('angular')) addFw('Angular');
  if (h.includes('sveltekit') || h.includes('data-sveltekit')) addFw('SvelteKit');
  if (h.includes('astro-island') || gl.includes('astro')) addFw('Astro');
  if (h.includes('tailwind') || /class="[^"]*\b(flex|grid|rounded-xl|bg-slate-|text-slate-|px-4|py-2)\b/.test(html)) addFw('Tailwind CSS');
  if (h.includes('bootstrap')) addFw('Bootstrap');
  if (h.includes('jquery')) addFw('jQuery');
  if (h.includes('swiper')) addFw('Swiper');
  if (h.includes('gsap')) addFw('GSAP');
  if (h.includes('font-awesome') || h.includes('fontawesome')) addFw('Font Awesome');
  if (pl.includes('express')) addFw('Express');
  if (pl.includes('php')) addFw(poweredBy.trim());
  if (pl.includes('asp.net')) addFw('ASP.NET');

  const cdnHosting: string[] = [];
  const addHost = (label: string) => { if (!cdnHosting.includes(label)) cdnHosting.push(label); };
  if (headers.get('cf-ray') || sl.includes('cloudflare')) addHost('Cloudflare');
  if (headers.get('x-vercel-id') || sl.includes('vercel')) addHost('Vercel');
  if (headers.get('x-nf-request-id') || sl.includes('netlify')) addHost('Netlify');
  if (headers.get('x-amz-cf-id') || headers.get('x-amz-cf-pop')) addHost('AWS CloudFront');
  if (headers.get('x-fastly-request-id') || headers.get('fastly-io-info')) addHost('Fastly');
  if (headers.get('x-github-request-id') || sl.includes('github.com')) addHost('GitHub Pages');
  if (headers.get('fly-request-id')) addHost('Fly.io');
  if (headers.get('x-render-origin-server')) addHost('Render');
  if (headers.get('x-shopify-stage')) addHost('Shopify Hosting');
  if (headers.get('x-wix-request-id')) addHost('Wix Cloud');
  if (headers.get('x-wp-cf-super-cache') || h.includes('wpengine')) addHost('WP Engine');
  if (sl.includes('litespeed')) addHost('LiteSpeed');
  else if (sl.includes('openresty')) addHost('OpenResty');
  else if (sl.includes('nginx')) addHost('Nginx');
  else if (sl.includes('apache')) addHost('Apache');
  else if (sl.includes('caddy')) addHost('Caddy');
  else if (sl.includes('iis')) addHost('Microsoft IIS');

  const analytics: string[] = [];
  const addAn = (label: string) => { if (!analytics.includes(label)) analytics.push(label); };
  if (h.includes('googletagmanager.com/gtm.js') || h.includes('gtm-')) addAn('Google Tag Manager');
  if (h.includes('gtag/js') || h.includes('google-analytics.com') || /g-[a-z0-9]{8,}/i.test(html)) addAn('Google Analytics (GA4)');
  if (h.includes('connect.facebook.net') || h.includes('fbq(')) addAn('Meta Pixel');
  if (h.includes('analytics.tiktok.com') || h.includes('ttq.load')) addAn('TikTok Pixel');
  if (h.includes('clarity.ms')) addAn('Microsoft Clarity');
  if (h.includes('static.hotjar.com')) addAn('Hotjar');
  if (h.includes('static.cloudflareinsights.com')) addAn('Cloudflare Analytics');
  if (h.includes('plausible.io')) addAn('Plausible');
  if (h.includes('binotel')) addAn('Binotel');
  if (h.includes('jivosite') || h.includes('jivo.ru')) addAn('JivoSite');
  if (h.includes('client.crisp.chat')) addAn('Crisp');
  if (h.includes('widget.intercom.io')) addAn('Intercom');
  if (h.includes('zdassets.com')) addAn('Zendesk');
  if (h.includes('hs-scripts.com')) addAn('HubSpot');
  if (h.includes('sendpulse')) addAn('SendPulse');
  if (h.includes('keycrm')) addAn('KeyCRM');
  if (h.includes('recaptcha') || h.includes('hcaptcha') || h.includes('challenges.cloudflare.com/turnstile')) addAn('CAPTCHA / Turnstile');

  return {
    cms,
    frameworks,
    cdnHosting,
    analytics,
    server: server || '',
    poweredBy: poweredBy || '',
    generator: generator || '',
    isCustom: cms.length === 0,
  };
}

async function queryDoh(name: string, type: string): Promise<string[]> {
  const ac = new AbortController();
  const t = setTimeout(() => ac.abort(), 2800);
  try {
    const resp = await fetch(`https://cloudflare-dns.com/dns-query?name=${encodeURIComponent(name)}&type=${type}`, {
      signal: ac.signal,
      headers: { Accept: 'application/dns-json' },
    });
    clearTimeout(t);
    if (!resp.ok) return [];
    const json: any = await resp.json();
    const answers = Array.isArray(json?.Answer) ? json.Answer : [];
    const typeNum = type === 'A' ? 1 : type === 'NS' ? 2 : type === 'MX' ? 15 : type === 'TXT' ? 16 : type === 'AAAA' ? 28 : 0;
    return answers
      .filter((a: any) => !typeNum || a.type === typeNum)
      .map((a: any) => String(a.data || '').replace(/^"|"$/g, '').replace(/\.$/, '').trim())
      .filter(Boolean);
  } catch {
    clearTimeout(t);
    return [];
  }
}

async function fetchIpInfo(ip: string): Promise<{ org: string; isp: string; country: string; countryCode: string; city: string } | null> {
  if (!ip || !/^\d{1,3}(\.\d{1,3}){3}$/.test(ip)) return null;
  const ac = new AbortController();
  const t = setTimeout(() => ac.abort(), 2200);
  try {
    const resp = await fetch(`https://ipwho.is/${encodeURIComponent(ip)}?fields=success,country,country_code,city,connection`, {
      signal: ac.signal,
    });
    clearTimeout(t);
    if (!resp.ok) return null;
    const j: any = await resp.json();
    if (!j?.success) return null;
    return {
      org: String(j.connection?.org || j.connection?.isp || '').trim(),
      isp: String(j.connection?.isp || '').trim(),
      country: String(j.country || '').trim(),
      countryCode: String(j.country_code || '').trim(),
      city: String(j.city || '').trim(),
    };
  } catch {
    clearTimeout(t);
    return null;
  }
}

async function fetchSiteDnsInfo(hostname: string) {
  const cleanHost = String(hostname || '').toLowerCase();
  const apex = getApexDomain(cleanHost);
  const [aRecords, aaaaRecords, nsRecords, mxRecords, txtRecords, dmarcRecords] = await Promise.all([
    queryDoh(cleanHost, 'A'),
    queryDoh(cleanHost, 'AAAA'),
    queryDoh(apex, 'NS'),
    queryDoh(apex, 'MX'),
    queryDoh(apex, 'TXT'),
    queryDoh(`_dmarc.${apex}`, 'TXT'),
  ]);
  const primaryIp = aRecords[0] || '';
  const ipInfo = primaryIp ? await fetchIpInfo(primaryIp) : null;
  const hasSpf = txtRecords.some((r) => /v=spf1/i.test(r));
  const hasDmarc = dmarcRecords.some((r) => /v=dmarc1/i.test(r));
  const mxClean = mxRecords.map((r) => r.replace(/^\d+\s+/, '').replace(/\.$/, '')).filter(Boolean);
  return {
    apexDomain: apex,
    ips: aRecords.slice(0, 6),
    ipv6: aaaaRecords.slice(0, 3),
    ns: nsRecords.slice(0, 6),
    mx: mxClean.slice(0, 4),
    dnsProvider: detectDnsProvider(nsRecords),
    mailProvider: detectMailProvider(mxClean),
    hasSpf,
    hasDmarc,
    hosting: ipInfo?.org || ipInfo?.isp || '',
    country: ipInfo?.country || '',
    countryCode: ipInfo?.countryCode || '',
    city: ipInfo?.city || '',
  };
}

const SITE_AUDIT_CACHE_TTL_MS = 5 * 60 * 1000;
const DOMAIN_REP_CACHE_TTL_MS = 6 * 60 * 60 * 1000;
const domainRepCache = new Map<string, { ts: number; data: any }>();

async function fetchDomainReputation(apexDomain: string) {
  const apex = String(apexDomain || '').toLowerCase().trim();
  const checkAhrefsUrl = `https://ahrefs.com/website-authority-checker/?input=${encodeURIComponent(apex)}`;
  const ahrefsKey = String(process.env.AHREFS_API_KEY || '').trim();
  const oprKey = String(process.env.OPENPAGERANK_API_KEY || '').trim();
  const cacheKey = `${apex}|${ahrefsKey ? 1 : 0}|${oprKey ? 1 : 0}`;
  const cached = domainRepCache.get(cacheKey);
  if (cached && Date.now() - cached.ts < DOMAIN_REP_CACHE_TTL_MS) {
    return cached.data;
  }

  let ahrefsDr: number | null = null;
  let ahrefsRank: number | null = null;
  let openPageRank: number | null = null;
  let oprRank: number | null = null;
  let trancoRank: number | null = null;
  let trancoDate = '';
  let registeredAt = '';
  let expiresAt = '';
  let domainAgeYears: number | null = null;
  let dnssec = false;

  const resolveRdapUrl = (dom: string) => {
    if (!dom || dom.endsWith('.pp.ua')) return '';
    if (dom.endsWith('.ua')) return `https://rdap.hostmaster.ua/domain/${encodeURIComponent(dom)}`;
    if (dom.endsWith('.com')) return `https://rdap.verisign.com/com/v1/domain/${encodeURIComponent(dom)}`;
    if (dom.endsWith('.net')) return `https://rdap.verisign.com/net/v1/domain/${encodeURIComponent(dom)}`;
    if (dom.endsWith('.org')) return `https://rdap.publicinterestregistry.org/rdap/domain/${encodeURIComponent(dom)}`;
    return `https://rdap.org/domain/${encodeURIComponent(dom)}`;
  };

  const tasks: Promise<void>[] = [];

  if (ahrefsKey && apex) {
    tasks.push((async () => {
      try {
        const today = new Date().toISOString().slice(0, 10);
        const r = await fetch(
          `https://api.ahrefs.com/v3/site-explorer/domain-rating?target=${encodeURIComponent(apex)}&date=${today}`,
          { headers: { Authorization: `Bearer ${ahrefsKey}`, Accept: 'application/json' }, signal: AbortSignal.timeout(3500) },
        );
        if (!r.ok) return;
        const j: any = await r.json().catch(() => null);
        const drObj = j?.domain_rating;
        if (drObj && Number.isFinite(Number(drObj.domain_rating))) {
          ahrefsDr = Math.round(Number(drObj.domain_rating));
          ahrefsRank = drObj.ahrefs_rank != null && Number.isFinite(Number(drObj.ahrefs_rank)) ? Number(drObj.ahrefs_rank) : null;
        }
      } catch {}
    })());
  }

  if (oprKey && apex) {
    tasks.push((async () => {
      try {
        const r = await fetch(
          `https://openpagerank.com/api/v1.0/getPageRank?domains%5B0%5D=${encodeURIComponent(apex)}`,
          { headers: { 'API-OPR': oprKey, Accept: 'application/json' }, signal: AbortSignal.timeout(3500) },
        );
        if (!r.ok) return;
        const j: any = await r.json().catch(() => null);
        const row = Array.isArray(j?.response) ? j.response[0] : null;
        if (row && Number.isFinite(Number(row.page_rank_decimal))) {
          openPageRank = Number(Number(row.page_rank_decimal).toFixed(2));
          oprRank = row.rank != null && Number.isFinite(Number(row.rank)) ? Number(row.rank) : null;
        }
      } catch {}
    })());
  }

  if (apex) {
    const rdapUrl = resolveRdapUrl(apex);
    if (rdapUrl) {
      tasks.push((async () => {
        try {
          const r = await fetch(rdapUrl, {
            headers: { 'User-Agent': 'KrayDigitalAudit/1.0', Accept: 'application/json' },
            signal: AbortSignal.timeout(3500),
          });
          if (!r.ok) return;
          const j: any = await r.json().catch(() => null);
          const events = Array.isArray(j?.events) ? j.events : [];
          const reg = events.find((e: any) => e && e.eventAction === 'registration');
          const exp = events.find((e: any) => e && e.eventAction === 'expiration');
          if (reg?.eventDate) {
            registeredAt = String(reg.eventDate);
            const ms = Date.now() - Date.parse(registeredAt);
            if (Number.isFinite(ms) && ms > 0) {
              domainAgeYears = Math.round((ms / (365.25 * 24 * 3600 * 1000)) * 10) / 10;
            }
          }
          if (exp?.eventDate) expiresAt = String(exp.eventDate);
        } catch {}
      })());
    }
    tasks.push((async () => {
      try {
        const r = await fetch(
          `https://cloudflare-dns.com/dns-query?name=${encodeURIComponent(apex)}&type=NS&do=1`,
          { headers: { Accept: 'application/dns-json' }, signal: AbortSignal.timeout(2500) },
        );
        if (!r.ok) return;
        const j: any = await r.json().catch(() => null);
        dnssec = Boolean(j && j.AD === true);
      } catch {}
    })());
    tasks.push((async () => {
      try {
        const r = await fetch(
          `https://tranco-list.eu/api/ranks/domain/${encodeURIComponent(apex)}`,
          { headers: { Accept: 'application/json' }, signal: AbortSignal.timeout(3000) },
        );
        if (!r.ok) return;
        const j: any = await r.json().catch(() => null);
        const latest = Array.isArray(j?.ranks) && j.ranks.length ? j.ranks[0] : null;
        if (latest && Number.isFinite(Number(latest.rank))) {
          trancoRank = Number(latest.rank);
          trancoDate = String(latest.date || '');
        }
      } catch {}
    })());
  }

  await Promise.all(tasks);

  const data = {
    domain: apex,
    ahrefsDr,
    ahrefsRank,
    ahrefsConfigured: Boolean(ahrefsKey),
    openPageRank,
    oprRank,
    oprConfigured: Boolean(oprKey),
    trancoRank,
    trancoDate,
    registeredAt,
    expiresAt,
    domainAgeYears,
    dnssec,
    checkAhrefsUrl,
  };
  if (domainRepCache.size > 200) {
    const firstKey = domainRepCache.keys().next().value;
    if (firstKey) domainRepCache.delete(firstKey);
  }
  domainRepCache.set(cacheKey, { ts: Date.now(), data });
  return data;
}

async function runSiteAudit(rawUrl: string, force = false) {
  const target = normalizeAuditUrl(rawUrl);
  if (!target) {
    return { status: 400, payload: { success: false, errorCode: 'INVALID_URL', error: 'Invalid or restricted URL' } };
  }
  const cacheKey = target.toString();
  const cached = siteAuditCache.get(cacheKey);
  if (!force && cached && Date.now() - cached.ts < SITE_AUDIT_CACHE_TTL_MS) {
    return {
      status: 200,
      payload: {
        ...cached.data,
        fromCache: true,
        cacheAgeSec: Math.max(1, Math.round((Date.now() - cached.ts) / 1000)),
      },
    };
  }

  const ua = 'Mozilla/5.0 (compatible; KrayDigitalAuditBot/1.0; +https://kraydigital.com/site-audit/)';
  // Warm up TCP/TLS keep-alive connection with a lightweight HEAD request so TTFB is not penalized by cold connect
  try {
    const warmAc = new AbortController();
    const warmTimer = setTimeout(() => warmAc.abort(), 2500);
    await fetch(target.toString(), {
      method: 'HEAD',
      redirect: 'follow',
      signal: warmAc.signal,
      headers: { 'User-Agent': ua },
    });
    clearTimeout(warmTimer);
  } catch {}

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8500);
  const startMs = Date.now();
  try {
    const resp = await fetch(target.toString(), {
      method: 'GET',
      redirect: 'follow',
      signal: controller.signal,
      headers: {
        'User-Agent': ua,
        'Accept': 'text/html,application/xhtml+xml;q=0.9,*/*;q=0.8',
        'Accept-Language': 'uk,ru;q=0.9,en;q=0.8',
        'Accept-Encoding': 'br, gzip, deflate',
      },
    });
    const ttfbMs = Date.now() - startMs;
    const finalParsed = normalizeAuditUrl(resp.url || target.toString());
    if (!finalParsed) {
      clearTimeout(timeout);
      return { status: 400, payload: { success: false, errorCode: 'INVALID_URL', error: 'Redirect target is restricted' } };
    }
    const contentType = (resp.headers.get('content-type') || '').toLowerCase();
    if (!contentType.includes('text/html') && !contentType.includes('application/xhtml+xml')) {
      clearTimeout(timeout);
      return { status: 422, payload: { success: false, errorCode: 'NOT_HTML', error: `Unsupported content type: ${contentType || 'unknown'}` } };
    }
    const rawBuf = Buffer.from(await resp.arrayBuffer());
    clearTimeout(timeout);
    const cappedBuf = rawBuf.length > 2 * 1024 * 1024 ? rawBuf.subarray(0, 2 * 1024 * 1024) : rawBuf;
    const html = cappedBuf.toString('utf-8');
    const origin = finalParsed.origin;

    const checkSmall = async (fileUrl: string) => {
      for (let attempt = 0; attempt < 2; attempt++) {
        const ac = new AbortController();
        const t = setTimeout(() => ac.abort(), 3500);
        try {
          const r = await fetch(fileUrl, { method: 'GET', redirect: 'follow', signal: ac.signal, headers: { 'User-Agent': ua } });
          clearTimeout(t);
          return r.status >= 200 && r.status < 300;
        } catch {
          clearTimeout(t);
          if (attempt === 0) await new Promise((res) => setTimeout(res, 250));
        }
      }
      return false;
    };
    const [robotsOk, sitemapOk, dnsInfo, reputation, externalLinksCheck] = await Promise.all([
      checkSmall(`${origin}/robots.txt`),
      checkSmall(`${origin}/sitemap.xml`),
      fetchSiteDnsInfo(finalParsed.hostname),
      fetchDomainReputation(getApexDomain(finalParsed.hostname.toLowerCase())),
      checkExternalLinksFromHtml(html, finalParsed.toString(), ua),
    ]);
    const tech = detectTechStack(html, resp.headers);

    const result = {
      ...analyzeHtmlSiteAudit(
        target.toString(),
        finalParsed.toString(),
        resp.status,
        resp.headers,
        html,
        rawBuf.length,
        ttfbMs,
        robotsOk,
        sitemapOk,
      ),
      externalLinksCheck,
      dns: dnsInfo,
      tech,
      reputation,
      fromCache: false,
      cacheAgeSec: 0,
    };
    if (siteAuditCache.size > 100) {
      const firstKey = siteAuditCache.keys().next().value;
      if (firstKey) siteAuditCache.delete(firstKey);
    }
    siteAuditCache.set(cacheKey, { ts: Date.now(), data: result });
    return { status: 200, payload: result };
  } catch (err: any) {
    clearTimeout(timeout);
    const isAbort = err?.name === 'AbortError';
    return {
      status: isAbort ? 504 : 502,
      payload: { success: false, errorCode: isAbort ? 'TIMEOUT' : 'FETCH_FAILED', error: err?.message || 'Failed to reach site' },
    };
  }
}

function buildSiteAuditTeaser(full: any) {
  const allChecks: any[] = [];
  if (Array.isArray(full?.categories)) {
    for (const cat of full.categories) {
      if (!Array.isArray(cat?.checks)) continue;
      for (const c of cat.checks) {
        allChecks.push({
          id: c.id,
          catId: cat.id,
          status: c.status,
          value: c.value ?? '',
        });
      }
    }
  }
  const passed = allChecks.filter((c) => c.status === 'pass');
  const issues = allChecks.filter((c) => c.status !== 'pass');
  const previewItems: any[] = [];
  if (passed.length) previewItems.push(passed[0]);
  if (issues.length) previewItems.push(issues[0]);
  for (const c of allChecks) {
    if (previewItems.length >= 2) break;
    if (!previewItems.some((p) => p.id === c.id)) previewItems.push(c);
  }
  return {
    success: true,
    gated: true,
    url: full.url,
    finalUrl: full.finalUrl || full.url,
    statusCode: full.statusCode,
    totalChecks: allChecks.length,
    issuesCount: issues.length,
    previewItems: previewItems.slice(0, 2),
  };
}

app.get('/api/site-audit', async (req, res) => {
  const force = req.query.force === '1' || req.query.force === 'true';
  const { status, payload } = await runSiteAudit(String(req.query.url || ''), force);
  if (KRAY_TOOL_AUTH_GATES_ENABLED && status === 200 && payload?.success && !getCabinetAuth(req)) {
    return res.status(200).json(buildSiteAuditTeaser(payload));
  }
  res.status(status).json(payload);
});

app.post('/api/site-audit', async (req, res) => {
  const force = Boolean(req.body?.force);
  const { status, payload } = await runSiteAudit(String(req.body?.url || ''), force);
  if (KRAY_TOOL_AUTH_GATES_ENABLED && status === 200 && payload?.success && !getCabinetAuth(req)) {
    return res.status(200).json(buildSiteAuditTeaser(payload));
  }
  res.status(status).json(payload);
});

// === Personal Cabinet & Passwordless Auth (Local JSON persistence in .cache/cabinet-db.json) ===
const CABINET_DB_FILE = path.resolve(process.cwd(), '.cache', 'cabinet-db.json');
interface CabinetUser {
  id: string;
  email: string;
  telegramId: string;
  telegramUsername: string;
  displayName: string;
  role: 'user' | 'admin';
  prefs: Record<string, any>;
  createdAt: string;
  lastLoginAt: string;
}
interface CabinetAuthCode {
  id: string;
  provider: 'email' | 'telegram';
  target: string;
  codeHash: string;
  attempts: number;
  verified: boolean;
  tgUserId: string;
  tgUsername: string;
  tgName: string;
  linkUserId: string;
  expiresAt: number;
  createdAt: number;
}
interface CabinetSession {
  tokenHash: string;
  userId: string;
  expiresAt: number;
  createdAt: number;
  userAgent: string;
}
interface CabinetAudit {
  id: number;
  userId: string;
  url: string;
  score: number;
  summary: Record<string, any>;
  createdAt: string;
}
interface CabinetDbState {
  users: Record<string, CabinetUser>;
  authCodes: Record<string, CabinetAuthCode>;
  sessions: Record<string, CabinetSession>;
  audits: CabinetAudit[];
  nextAuditId: number;
}

const cabinetDb: CabinetDbState = { users: {}, authCodes: {}, sessions: {}, audits: [], nextAuditId: 1 };
try {
  if (fs.existsSync(CABINET_DB_FILE)) {
    const parsed = JSON.parse(fs.readFileSync(CABINET_DB_FILE, 'utf8'));
    if (parsed && typeof parsed === 'object') {
      cabinetDb.users = parsed.users || {};
      cabinetDb.authCodes = parsed.authCodes || {};
      cabinetDb.sessions = parsed.sessions || {};
      cabinetDb.audits = Array.isArray(parsed.audits) ? parsed.audits : [];
      cabinetDb.nextAuditId = Number(parsed.nextAuditId) || (cabinetDb.audits.length + 1);
    }
  }
} catch {}

const saveCabinetDb = () => {
  try {
    const dir = path.dirname(CABINET_DB_FILE);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(CABINET_DB_FILE, JSON.stringify(cabinetDb, null, 2), 'utf8');
  } catch {}
};

const CABINET_COOKIE = 'kray_session';
const CABINET_SESSION_TTL_MS = 30 * 24 * 60 * 60 * 1000;
const CABINET_CODE_TTL_MS = 10 * 60 * 1000;
const ADMIN_EMAIL_ENV = (process.env.ADMIN_EMAIL || '').trim().toLowerCase();

const sha256Hex = (input: string) => crypto.createHash('sha256').update(String(input)).digest('hex');
const parseCookies = (hdr?: string) => {
  const out: Record<string, string> = {};
  String(hdr || '').split(';').forEach((part) => {
    const idx = part.indexOf('=');
    if (idx > 0) {
      const k = part.slice(0, idx).trim();
      const v = part.slice(idx + 1).trim();
      if (k) out[k] = decodeURIComponent(v);
    }
  });
  return out;
};
const setCabinetCookie = (req: express.Request, res: express.Response, token: string, maxAgeSec: number) => {
  const isHttps = req.secure || req.headers['x-forwarded-proto'] === 'https';
  const parts = [
    `${CABINET_COOKIE}=${encodeURIComponent(token)}`,
    'Path=/',
    'HttpOnly',
    'SameSite=Lax',
    `Max-Age=${maxAgeSec}`,
  ];
  if (isHttps) parts.push('Secure');
  res.setHeader('Set-Cookie', parts.join('; '));
};
const sanitizeCabinetPrefs = (input: any, existing: Record<string, any>) => {
  const allowed = ['pinnedRegion', 'nightMap', 'svitloProvider', 'svitloGroup', 'svitloCity', 'svitloStreet', 'svitloBuilding', 'lang'];
  const merged: Record<string, any> = { ...(existing || {}) };
  if (input && typeof input === 'object') {
    for (const k of allowed) {
      if (Object.prototype.hasOwnProperty.call(input, k)) {
        const val = input[k];
        if (typeof val === 'boolean') merged[k] = val;
        else if (typeof val === 'string') merged[k] = val.trim().slice(0, 120);
        else if (val === null) delete merged[k];
      }
    }
  }
  return merged;
};
const getCabinetAuth = (req: express.Request): { user: CabinetUser; tokenHash: string } | null => {
  const cookies = parseCookies(req.headers.cookie);
  const rawToken = cookies[CABINET_COOKIE];
  if (!rawToken || rawToken.length < 24) return null;
  const tokenHash = sha256Hex(rawToken);
  const sess = cabinetDb.sessions[tokenHash];
  if (!sess || sess.expiresAt < Date.now()) return null;
  const user = cabinetDb.users[sess.userId];
  if (!user) return null;
  return { user, tokenHash };
};
const issueCabinetSession = (req: express.Request, res: express.Response, userId: string) => {
  const token = crypto.randomBytes(32).toString('hex');
  const tokenHash = sha256Hex(token);
  const nowMs = Date.now();
  cabinetDb.sessions[tokenHash] = {
    tokenHash,
    userId,
    expiresAt: nowMs + CABINET_SESSION_TTL_MS,
    createdAt: nowMs,
    userAgent: String(req.headers['user-agent'] || '').slice(0, 200),
  };
  saveCabinetDb();
  setCabinetCookie(req, res, token, Math.floor(CABINET_SESSION_TTL_MS / 1000));
};
const verifyTgInitDataNode = (initDataStr: string): any | null => {
  if (!TELEGRAM_BOT_TOKEN || !initDataStr) return null;
  try {
    const params = new URLSearchParams(initDataStr);
    const hash = params.get('hash');
    if (!hash) return null;
    params.delete('hash');
    const authDate = Number(params.get('auth_date') || 0);
    if (!authDate || Math.abs(Math.floor(Date.now() / 1000) - authDate) > 86400) return null;
    const dataCheck = Array.from(params.entries()).sort((a, b) => a[0].localeCompare(b[0])).map(([k, v]) => `${k}=${v}`).join('\n');
    const secret = crypto.createHmac('sha256', 'WebAppData').update(TELEGRAM_BOT_TOKEN).digest();
    const calcHex = crypto.createHmac('sha256', secret).update(dataCheck).digest('hex');
    const a = Buffer.from(calcHex, 'hex');
    const b = Buffer.from(hash, 'hex');
    if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
    const u = JSON.parse(params.get('user') || 'null');
    return u && u.id ? u : null;
  } catch {
    return null;
  }
};
const findUserByEmail = (email: string) => Object.values(cabinetDb.users).find((u) => u.email && u.email.toLowerCase() === email.toLowerCase()) || null;
const findUserByTgId = (tgId: string) => Object.values(cabinetDb.users).find((u) => u.telegramId && u.telegramId === tgId) || null;
const pruneCabinetCodes = () => {
  const nowMs = Date.now();
  for (const [k, v] of Object.entries(cabinetDb.authCodes)) {
    if (v.expiresAt < nowMs) delete cabinetDb.authCodes[k];
  }
};

app.get('/api/auth/me', (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  const auth = getCabinetAuth(req);
  if (!auth) return res.json({ success: true, authenticated: false });
  return res.json({ success: true, authenticated: true, user: auth.user });
});

app.post('/api/auth/logout', (req, res) => {
  const cookies = parseCookies(req.headers.cookie);
  const rawToken = cookies[CABINET_COOKIE];
  if (rawToken) {
    delete cabinetDb.sessions[sha256Hex(rawToken)];
    saveCabinetDb();
  }
  setCabinetCookie(req, res, '', 0);
  res.setHeader('Cache-Control', 'no-store');
  return res.json({ success: true });
});

app.post('/api/auth/email/start', async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  pruneCabinetCodes();
  const email = String(req.body?.email || '').trim().toLowerCase().slice(0, 120);
  const name = String(req.body?.name || '').trim().slice(0, 60);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    return res.status(400).json({ success: false, error: 'invalid_email' });
  }
  const emailCheck = await checkEmailDomainDeliverable(email);
  if (!emailCheck.ok) {
    return res.status(400).json({ success: false, error: 'invalid_email_domain', reason: emailCheck.reason });
  }
  const nowMs = Date.now();
  const recent = Object.values(cabinetDb.authCodes)
    .filter((c) => c.provider === 'email' && c.target === email)
    .sort((a, b) => b.createdAt - a.createdAt)[0];
  if (recent && nowMs - recent.createdAt < 45000) {
    return res.status(429).json({ success: false, error: 'cooldown', waitSec: Math.max(1, Math.ceil((45000 - (nowMs - recent.createdAt)) / 1000)) });
  }
  const challengeId = crypto.randomBytes(12).toString('hex');
  const code = String(crypto.randomInt(100000, 1000000));
  const currentAuth = getCabinetAuth(req);
  const sheetResp = await syncToGoogleSheets({
    type: 'send_email_code',
    email,
    code,
    name: name || email.split('@')[0],
  });
  if (!sheetResp || sheetResp.success === false) {
    return res.status(502).json({ success: false, error: 'email_send_failed' });
  }
  cabinetDb.authCodes[challengeId] = {
    id: challengeId,
    provider: 'email',
    target: email,
    codeHash: sha256Hex(`${challengeId}:${code}`),
    attempts: 0,
    verified: false,
    tgUserId: '',
    tgUsername: '',
    tgName: '',
    linkUserId: currentAuth ? currentAuth.user.id : '',
    expiresAt: nowMs + CABINET_CODE_TTL_MS,
    createdAt: nowMs,
  };
  saveCabinetDb();
  return res.json({ success: true, challengeId, expiresInSec: 600, cooldownSec: 45 });
});

app.post('/api/auth/email/verify', (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  const challengeId = String(req.body?.challengeId || '').trim();
  const code = String(req.body?.code || '').replace(/\D+/g, '').trim();
  const displayNameInput = String(req.body?.name || '').trim().slice(0, 60);
  if (!challengeId || code.length !== 6) {
    return res.status(400).json({ success: false, error: 'invalid_code' });
  }
  const row = cabinetDb.authCodes[challengeId];
  if (!row || row.provider !== 'email' || row.expiresAt < Date.now()) {
    return res.status(400).json({ success: false, error: 'expired' });
  }
  if (row.attempts >= 5) {
    delete cabinetDb.authCodes[challengeId];
    saveCabinetDb();
    return res.status(429).json({ success: false, error: 'too_many_attempts' });
  }
  const expected = Buffer.from(row.codeHash, 'hex');
  const actual = Buffer.from(sha256Hex(`${challengeId}:${code}`), 'hex');
  if (expected.length !== actual.length || !crypto.timingSafeEqual(expected, actual)) {
    row.attempts += 1;
    saveCabinetDb();
    return res.status(400).json({ success: false, error: 'invalid_code' });
  }
  delete cabinetDb.authCodes[challengeId];
  const email = row.target.toLowerCase();
  const nowIso = new Date().toISOString();
  let user = findUserByEmail(email);
  if (row.linkUserId && !user && cabinetDb.users[row.linkUserId]) {
    user = cabinetDb.users[row.linkUserId];
    user.email = email;
    user.lastLoginAt = nowIso;
  } else if (row.linkUserId && user && user.id !== row.linkUserId) {
    return res.status(409).json({ success: false, error: 'email_already_linked' });
  }
  if (!user) {
    const newId = crypto.randomBytes(12).toString('hex');
    user = {
      id: newId,
      email,
      telegramId: '',
      telegramUsername: '',
      displayName: displayNameInput || email.split('@')[0],
      role: ADMIN_EMAIL_ENV && email === ADMIN_EMAIL_ENV ? 'admin' : 'user',
      prefs: {},
      createdAt: nowIso,
      lastLoginAt: nowIso,
    };
    cabinetDb.users[newId] = user;
  } else {
    if (ADMIN_EMAIL_ENV && email === ADMIN_EMAIL_ENV) user.role = 'admin';
    user.lastLoginAt = nowIso;
  }
  saveCabinetDb();
  issueCabinetSession(req, res, user.id);
  return res.json({ success: true, user });
});

app.post('/api/auth/telegram/start', async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  pruneCabinetCodes();
  let botUser = telegramBotUsername;
  if (!botUser && TELEGRAM_BOT_TOKEN) {
    const me = await tgApi('getMe', {});
    if (me?.ok && me.result?.username) {
      botUser = String(me.result.username);
      telegramBotUsername = botUser;
    }
  }
  if (!TELEGRAM_BOT_TOKEN || !botUser) {
    return res.status(503).json({ success: false, error: 'tg_not_configured' });
  }
  const nowMs = Date.now();
  const challengeId = crypto.randomBytes(10).toString('hex');
  const currentAuth = getCabinetAuth(req);
  cabinetDb.authCodes[challengeId] = {
    id: challengeId,
    provider: 'telegram',
    target: '',
    codeHash: '',
    attempts: 0,
    verified: false,
    tgUserId: '',
    tgUsername: '',
    tgName: '',
    linkUserId: currentAuth ? currentAuth.user.id : '',
    expiresAt: nowMs + CABINET_CODE_TTL_MS,
    createdAt: nowMs,
  };
  saveCabinetDb();
  return res.json({
    success: true,
    challengeId,
    botConfigured: true,
    botUrl: `https://t.me/${botUser}?start=login_${challengeId}`,
    expiresInSec: 600,
  });
});

app.get('/api/auth/telegram/status', (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  const challengeId = String(req.query.id || '').trim();
  const row = cabinetDb.authCodes[challengeId];
  if (!row || row.provider !== 'telegram' || row.expiresAt < Date.now()) {
    return res.json({ success: false, expired: true, verified: false });
  }
  if (!row.verified || !row.tgUserId) {
    return res.json({ success: true, verified: false });
  }
  delete cabinetDb.authCodes[challengeId];
  const nowIso = new Date().toISOString();
  let user = findUserByTgId(row.tgUserId);
  if (row.linkUserId && !user && cabinetDb.users[row.linkUserId]) {
    user = cabinetDb.users[row.linkUserId];
    user.telegramId = row.tgUserId;
    user.telegramUsername = row.tgUsername;
    user.lastLoginAt = nowIso;
  } else if (row.linkUserId && user && user.id !== row.linkUserId) {
    return res.status(409).json({ success: false, error: 'telegram_already_linked' });
  }
  if (!user) {
    const newId = crypto.randomBytes(12).toString('hex');
    user = {
      id: newId,
      email: '',
      telegramId: row.tgUserId,
      telegramUsername: row.tgUsername,
      displayName: row.tgName || row.tgUsername || `User ${row.tgUserId.slice(-4)}`,
      role: TELEGRAM_ADMIN_CHAT_ID && row.tgUserId === TELEGRAM_ADMIN_CHAT_ID ? 'admin' : 'user',
      prefs: {},
      createdAt: nowIso,
      lastLoginAt: nowIso,
    };
    cabinetDb.users[newId] = user;
  } else {
    if (row.tgUsername) user.telegramUsername = row.tgUsername;
    if (TELEGRAM_ADMIN_CHAT_ID && row.tgUserId === TELEGRAM_ADMIN_CHAT_ID) user.role = 'admin';
    user.lastLoginAt = nowIso;
  }
  saveCabinetDb();
  issueCabinetSession(req, res, user.id);
  return res.json({ success: true, verified: true, user });
});

app.post('/api/auth/telegram/webapp', (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  const tgUser = verifyTgInitDataNode(String(req.body?.initData || ''));
  if (!tgUser) return res.status(401).json({ success: false, error: 'invalid_init_data' });
  const tgUid = String(tgUser.id);
  const tgUname = tgUser.username ? `@${tgUser.username}` : '';
  const tgName = [tgUser.first_name, tgUser.last_name].filter(Boolean).join(' ').trim().slice(0, 60);
  const nowIso = new Date().toISOString();
  let user = findUserByTgId(tgUid);
  if (!user) {
    const newId = crypto.randomBytes(12).toString('hex');
    user = {
      id: newId,
      email: '',
      telegramId: tgUid,
      telegramUsername: tgUname,
      displayName: tgName || tgUname || `User ${tgUid.slice(-4)}`,
      role: TELEGRAM_ADMIN_CHAT_ID && tgUid === TELEGRAM_ADMIN_CHAT_ID ? 'admin' : 'user',
      prefs: {},
      createdAt: nowIso,
      lastLoginAt: nowIso,
    };
    cabinetDb.users[newId] = user;
  } else {
    if (tgUname) user.telegramUsername = tgUname;
    user.lastLoginAt = nowIso;
  }
  saveCabinetDb();
  issueCabinetSession(req, res, user.id);
  return res.json({ success: true, user });
});

app.put('/api/cabinet/profile', (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  const auth = getCabinetAuth(req);
  if (!auth) return res.status(401).json({ success: false, error: 'unauthorized' });
  const displayName = String(req.body?.displayName || '').trim().slice(0, 60);
  if (!displayName) return res.status(400).json({ success: false, error: 'invalid_name' });
  auth.user.displayName = displayName;
  saveCabinetDb();
  return res.json({ success: true, user: auth.user });
});

app.put('/api/cabinet/prefs', (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  const auth = getCabinetAuth(req);
  if (!auth) return res.status(401).json({ success: false, error: 'unauthorized' });
  auth.user.prefs = sanitizeCabinetPrefs(req.body?.prefs, auth.user.prefs);
  saveCabinetDb();
  return res.json({ success: true, prefs: auth.user.prefs });
});

app.get('/api/cabinet/audits', (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  const auth = getCabinetAuth(req);
  if (!auth) return res.status(401).json({ success: false, error: 'unauthorized' });
  const audits = cabinetDb.audits
    .filter((a) => a.userId === auth.user.id)
    .sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1))
    .slice(0, 50);
  return res.json({ success: true, audits });
});

app.post('/api/cabinet/audits', (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  const auth = getCabinetAuth(req);
  if (!auth) return res.status(401).json({ success: false, error: 'unauthorized' });
  const targetUrl = String(req.body?.url || '').trim().slice(0, 300);
  const score = Math.max(0, Math.min(100, Math.round(Number(req.body?.score) || 0)));
  if (!/^https?:\/\//i.test(targetUrl)) return res.status(400).json({ success: false, error: 'invalid_url' });
  const summary = req.body?.summary && typeof req.body.summary === 'object' ? req.body.summary : {};
  const compactSummary = {
    grade: String(summary.grade || '').slice(0, 8),
    ttfbMs: Number(summary.ttfbMs) || 0,
    cms: String(summary.cms || '').slice(0, 60),
    hosting: String(summary.hosting || '').slice(0, 60),
    categories: Array.isArray(summary.categories) ? summary.categories.slice(0, 6).map((c: any) => ({
      id: String(c.id || '').slice(0, 24),
      score: Number(c.score) || 0,
      max: Number(c.max) || 0,
    })) : [],
  };
  const mine = cabinetDb.audits.filter((a) => a.userId === auth.user.id);
  const latest = mine.sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1))[0];
  if (latest && latest.url === targetUrl && latest.score === score && Date.now() - Date.parse(latest.createdAt) < 60000) {
    return res.json({ success: true, deduplicated: true, id: latest.id });
  }
  const nowIso = new Date().toISOString();
  const id = cabinetDb.nextAuditId++;
  cabinetDb.audits.push({ id, userId: auth.user.id, url: targetUrl, score, summary: compactSummary, createdAt: nowIso });
  // Keep latest 100 per user
  const userRows = cabinetDb.audits.filter((a) => a.userId === auth.user.id).sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
  if (userRows.length > 100) {
    const dropIds = new Set(userRows.slice(100).map((r) => r.id));
    cabinetDb.audits = cabinetDb.audits.filter((a) => !dropIds.has(a.id));
  }
  saveCabinetDb();
  return res.json({ success: true, id, createdAt: nowIso });
});

app.delete('/api/cabinet/audits/:id', (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  const auth = getCabinetAuth(req);
  if (!auth) return res.status(401).json({ success: false, error: 'unauthorized' });
  const aid = Number(req.params.id);
  cabinetDb.audits = cabinetDb.audits.filter((a) => !(a.id === aid && a.userId === auth.user.id));
  saveCabinetDb();
  return res.json({ success: true });
});

app.get('/api/cabinet/leads', (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  const auth = getCabinetAuth(req);
  if (!auth) return res.status(401).json({ success: false, error: 'unauthorized' });
  // Local dev doesn't store historical leads in D1; returns empty list cleanly
  return res.json({ success: true, isAdmin: auth.user.role === 'admin', leads: [] });
});

const localEmbedInstalls: Array<{
  id: number; tool: string; host: string; page_path: string; embed_mode: string;
  lang: string; theme: string; accent: string; hits: number; first_seen: string; last_seen: string;
}> = [];
let localEmbedNextId = 1;

app.post('/api/embed-ping', express.text({ type: '*/*', limit: '4kb' }), (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Cache-Control', 'no-store');
  let body: Record<string, any> = {};
  try {
    body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
  } catch {}
  const rawTool = String(body.tool || 'metal-calculator').toLowerCase().trim();
  const tool = /^[a-z0-9-]{1,40}$/.test(rawTool) ? rawTool : 'metal-calculator';
  const rawHost = String(body.host || req.headers.origin || req.headers.referer || '').trim().toLowerCase();
  let host = rawHost;
  if (host.includes('://')) {
    try { host = new URL(host).hostname.toLowerCase(); } catch { host = ''; }
  }
  host = host.replace(/:\d+$/, '').replace(/^www\./, '').replace(/\.$/, '');
  if (!host) return res.json({ ok: true, skipped: true });
  const pagePath = String(body.path || '/').split('?')[0].split('#')[0].slice(0, 180) || '/';
  const embedMode = body.embedMode === 'm.js' ? 'm.js' : 'iframe';
  const lang = (body.lang === 'ru' || body.lang === 'en') ? body.lang : 'uk';
  const theme = body.theme === 'light' ? 'light' : 'dark';
  const accentRaw = String(body.accent || '').replace('#', '').toLowerCase();
  const accent = /^[0-9a-f]{6}$/.test(accentRaw) ? accentRaw : '22d3ee';
  const nowIso = new Date().toISOString();
  const existing = localEmbedInstalls.find((r) => r.tool === tool && r.host === host && r.page_path === pagePath);
  const isNewHost = !localEmbedInstalls.some((r) => r.tool === tool && r.host === host);
  if (existing) {
    existing.hits += 1;
    existing.last_seen = nowIso;
    existing.embed_mode = embedMode;
    existing.lang = lang;
    existing.theme = theme;
    existing.accent = accent;
  } else {
    localEmbedInstalls.push({
      id: localEmbedNextId++, tool, host, page_path: pagePath, embed_mode: embedMode,
      lang, theme, accent, hits: 1, first_seen: nowIso, last_seen: nowIso,
    });
  }
  return res.json({ ok: true, isNewHost });
});

app.get('/api/cabinet/embeds', (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  const auth = getCabinetAuth(req);
  if (!auth) return res.status(401).json({ success: false, error: 'unauthorized' });
  if (auth.user.role !== 'admin') return res.status(403).json({ success: false, error: 'forbidden' });
  const installs = [...localEmbedInstalls].sort((a, b) => b.last_seen.localeCompare(a.last_seen));
  const cutoff = Date.now() - 14 * 24 * 3600 * 1000;
  const hosts = new Set(installs.map((r) => r.host));
  const active14d = installs.filter((r) => Date.parse(r.last_seen) >= cutoff).length;
  const totalHits = installs.reduce((s, r) => s + r.hits, 0);
  return res.json({ success: true, isAdmin: true, installs, summary: { totalHosts: hosts.size, totalPages: installs.length, active14d, totalHits } });
});

app.delete('/api/cabinet/embeds/:id', (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  const auth = getCabinetAuth(req);
  if (!auth) return res.status(401).json({ success: false, error: 'unauthorized' });
  if (auth.user.role !== 'admin') return res.status(403).json({ success: false, error: 'forbidden' });
  const eid = Number(req.params.id);
  const idx = localEmbedInstalls.findIndex((r) => r.id === eid);
  if (idx >= 0) localEmbedInstalls.splice(idx, 1);
  return res.json({ success: true });
});

app.delete('/api/cabinet/account', (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  const auth = getCabinetAuth(req);
  if (!auth) return res.status(401).json({ success: false, error: 'unauthorized' });
  const uid = auth.user.id;
  for (const [k, s] of Object.entries(cabinetDb.sessions)) {
    if (s.userId === uid) delete cabinetDb.sessions[k];
  }
  cabinetDb.audits = cabinetDb.audits.filter((a) => a.userId !== uid);
  delete cabinetDb.users[uid];
  saveCabinetDb();
  setCabinetCookie(req, res, '', 0);
  return res.json({ success: true });
});

// Start Express server with Vite middleware in dev mode
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const detectAcceptLang = (header?: string): 'uk' | 'ru' | 'en' => {
      if (!header) return 'uk';
      const parts = header
        .split(',')
        .map((part) => {
          const [tag, qPart] = part.trim().split(';');
          const q = qPart && qPart.trim().startsWith('q=') ? parseFloat(qPart.trim().slice(2)) : 1;
          return { tag: tag.toLowerCase().trim(), q: Number.isFinite(q) ? q : 1 };
        })
        .sort((a, b) => b.q - a.q);

      for (const { tag } of parts) {
        if (tag.startsWith('uk') || tag.startsWith('ua')) return 'uk';
        if (tag.startsWith('ru') || tag.startsWith('be') || tag.startsWith('kk')) return 'ru';
        if (tag.startsWith('en')) return 'en';
      }
      return 'uk';
    };

    app.get(['/ru/', '/ru/index.html'], (_req, res, next) => {
      const filePath = path.resolve(process.cwd(), 'dist', 'ru', 'index.html');
      if (fs.existsSync(filePath)) {
        return res.sendFile(filePath);
      }
      return next();
    });

    app.get(['/en/', '/en/index.html'], (_req, res, next) => {
      const filePath = path.resolve(process.cwd(), 'dist', 'en', 'index.html');
      if (fs.existsSync(filePath)) {
        return res.sendFile(filePath);
      }
      return next();
    });

    app.get('/ru', (req, res, next) => (req.path === '/ru' ? res.redirect(301, '/ru/') : next()));
    app.get('/en', (req, res, next) => (req.path === '/en' ? res.redirect(301, '/en/') : next()));

    app.get(['/', '/index.html'], (_req, res, next) => {
      const filePath = path.resolve(process.cwd(), 'dist', 'index.html');
      if (fs.existsSync(filePath)) {
        return res.sendFile(filePath);
      }
      return next();
    });

    app.use('/assets', express.static('dist/assets', { maxAge: '1y', immutable: true }));
    app.use(express.static('dist', {
      setHeaders: (res, filePath) => {
        if (/\.(json|js|css|jpg|jpeg|png|webp|svg|woff2)$/i.test(filePath)) {
          res.setHeader('Cache-Control', 'public, max-age=31536000');
        }
      },
    }));

    app.use((req, res) => {
      const lang = detectAcceptLang(req.headers['accept-language']);
      const fileName = lang === 'uk' ? '404.html' : `404.${lang}.html`;
      const filePath = path.resolve(process.cwd(), 'dist', fileName);
      if (fs.existsSync(filePath)) {
        res.setHeader('Vary', 'Accept-Language');
        return res.status(404).sendFile(filePath);
      }
      const fallbackPath = path.resolve(process.cwd(), 'dist', '404.html');
      if (fs.existsSync(fallbackPath)) {
        return res.status(404).sendFile(fallbackPath);
      }
      return res.status(404).send('404 Not Found');
    });
  }

  app.listen(PORT, () => {
    console.log(`Server listening on http://localhost:${PORT}`);
  });
}

startServer();
