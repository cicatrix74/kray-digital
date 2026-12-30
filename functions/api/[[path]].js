// Cloudflare Pages Functions - Live API routes for Kray Digital Dnipro Outages
import streetsData from './streets-data.js';

// Flip to true to re-enable guest login gates on tool endpoints (/api/shorten tinyurl & /api/site-audit)
const KRAY_TOOL_AUTH_GATES_ENABLED = false;

let d1SchemaReady = false;
async function ensureD1Schema(db) {
  if (!db || d1SchemaReady) return;
  try {
    await db.batch([
      db.prepare(`CREATE TABLE IF NOT EXISTS threats_daily (
        date TEXT PRIMARY KEY,
        total INTEGER NOT NULL DEFAULT 0,
        shot_down INTEGER NOT NULL DEFAULT 0,
        counts_json TEXT NOT NULL DEFAULT '{}',
        hourly_json TEXT NOT NULL DEFAULT '{}',
        by_oblast_json TEXT NOT NULL DEFAULT '{}',
        updated_at TEXT NOT NULL
      )`),
      db.prepare(`CREATE TABLE IF NOT EXISTS outage_changes (
        date TEXT PRIMARY KEY,
        count INTEGER NOT NULL DEFAULT 0,
        sig TEXT NOT NULL DEFAULT '',
        updated_at TEXT NOT NULL
      )`),
      db.prepare(`CREATE TABLE IF NOT EXISTS leads (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        created_at TEXT NOT NULL,
        name TEXT NOT NULL,
        contact TEXT NOT NULL,
        contact_type TEXT NOT NULL,
        verified INTEGER NOT NULL DEFAULT 0,
        service TEXT NOT NULL DEFAULT '',
        attachment_name TEXT NOT NULL DEFAULT ''
      )`),
      db.prepare(`CREATE TABLE IF NOT EXISTS alert_durations_daily (
        date TEXT PRIMARY KEY,
        last_sample_ms INTEGER NOT NULL DEFAULT 0,
        regions_json TEXT NOT NULL DEFAULT '{}',
        updated_at TEXT NOT NULL
      )`),
      db.prepare(`CREATE TABLE IF NOT EXISTS users (
        id TEXT PRIMARY KEY,
        email TEXT UNIQUE,
        telegram_id TEXT UNIQUE,
        telegram_username TEXT NOT NULL DEFAULT '',
        display_name TEXT NOT NULL DEFAULT '',
        role TEXT NOT NULL DEFAULT 'user',
        prefs_json TEXT NOT NULL DEFAULT '{}',
        created_at TEXT NOT NULL,
        last_login_at TEXT NOT NULL
      )`),
      db.prepare(`CREATE TABLE IF NOT EXISTS auth_codes (
        id TEXT PRIMARY KEY,
        provider TEXT NOT NULL,
        target TEXT NOT NULL DEFAULT '',
        code_hash TEXT NOT NULL DEFAULT '',
        attempts INTEGER NOT NULL DEFAULT 0,
        verified INTEGER NOT NULL DEFAULT 0,
        tg_user_id TEXT NOT NULL DEFAULT '',
        tg_username TEXT NOT NULL DEFAULT '',
        tg_name TEXT NOT NULL DEFAULT '',
        link_user_id TEXT NOT NULL DEFAULT '',
        expires_at INTEGER NOT NULL,
        created_at INTEGER NOT NULL
      )`),
      db.prepare(`CREATE TABLE IF NOT EXISTS user_sessions (
        token_hash TEXT PRIMARY KEY,
        user_id TEXT NOT NULL,
        expires_at INTEGER NOT NULL,
        created_at INTEGER NOT NULL,
        user_agent TEXT NOT NULL DEFAULT ''
      )`),
      db.prepare(`CREATE TABLE IF NOT EXISTS user_saved_audits (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id TEXT NOT NULL,
        url TEXT NOT NULL,
        score INTEGER NOT NULL,
        summary_json TEXT NOT NULL DEFAULT '{}',
        created_at TEXT NOT NULL
      )`),
      db.prepare(`CREATE TABLE IF NOT EXISTS embed_installs (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        tool TEXT NOT NULL DEFAULT 'metal-calculator',
        host TEXT NOT NULL,
        page_path TEXT NOT NULL DEFAULT '/',
        embed_mode TEXT NOT NULL DEFAULT 'iframe',
        lang TEXT NOT NULL DEFAULT 'uk',
        theme TEXT NOT NULL DEFAULT 'dark',
        accent TEXT NOT NULL DEFAULT '22d3ee',
        hits INTEGER NOT NULL DEFAULT 1,
        first_seen TEXT NOT NULL,
        last_seen TEXT NOT NULL,
        UNIQUE(tool, host, page_path)
      )`),
      db.prepare(`CREATE INDEX IF NOT EXISTS idx_leads_contact_verified ON leads(contact, verified)`),
      db.prepare(`CREATE INDEX IF NOT EXISTS idx_user_sessions_user ON user_sessions(user_id)`),
      db.prepare(`CREATE INDEX IF NOT EXISTS idx_auth_codes_target ON auth_codes(provider, target, created_at)`),
      db.prepare(`CREATE INDEX IF NOT EXISTS idx_saved_audits_user ON user_saved_audits(user_id, created_at)`),
      db.prepare(`CREATE INDEX IF NOT EXISTS idx_embed_installs_last_seen ON embed_installs(last_seen)`),
    ]);
    await db.prepare("ALTER TABLE threats_daily ADD COLUMN by_oblast_json TEXT NOT NULL DEFAULT '{}'").run().catch(() => {});
    d1SchemaReady = true;
  } catch (e) {
    console.warn('D1 schema init warning:', e && e.message);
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

function sortSubgroups(list) {
  return [...list].sort((a, b) => {
    const [aMaj, aMin = '0'] = a.split('.');
    const [bMaj, bMin = '0'] = b.split('.');
    const majDiff = parseInt(aMaj, 10) - parseInt(bMaj, 10);
    return majDiff !== 0 ? majDiff : parseInt(aMin, 10) - parseInt(bMin, 10);
  });
}

function getActiveSubgroups(yasnoData, dtekMirror) {
  const found = new Set();
  if (dtekMirror && dtekMirror.fact && dtekMirror.fact.data) {
    for (const gpvObj of Object.values(dtekMirror.fact.data)) {
      if (!gpvObj || typeof gpvObj !== 'object') continue;
      for (const k of Object.keys(gpvObj)) {
        if (k.startsWith('GPV')) {
          found.add(k.slice(3));
        }
      }
      if (found.size > 0) break;
    }
  }
  if (found.size === 0 && yasnoData && typeof yasnoData === 'object') {
    for (const k of Object.keys(yasnoData)) {
      if (/^\d+\.\d+$/.test(k)) {
        found.add(k);
      }
    }
  }
  return found.size > 0 ? sortSubgroups(found) : ALL_SUBGROUPS;
}

let cachedYasno = null;
let lastYasnoFetch = 0;

let cachedDtekMirror = null;
let lastDtekMirrorFetch = 0;

let cachedEmergencyStatus = null;
let lastEmergencyCheck = 0;

let emergencyStartedAt = null;
let emergencyEndedAt = null;
let lastObservedEmergency = false;

let cachedAirAlerts = null;
let lastAirAlertsFetch = 0;

let cachedAirThreats = [];
let cachedThreatForecastCF = null;
let lastAirThreatsFetch = 0;
let dailyThreatStatsCF = {
  date: '',
  seenKeys: new Set(),
  counts: { drone: 0, jet_drone: 0, missile: 0, banderol: 0, ballistic: 0, kab: 0, jet_kab: 0, recon: 0, explosion: 0, ppo: 0 },
  officialShotDown: 0,
};

const regionFeedCacheCF = {};
let cachedFrontlineCF = null;
let cachedFrontlineStatsCF = null;
const cachedTtsCF = new Map();

const EDGE_TRUSTED_TOKEN = '6A5AA1D4EAFF4E9FB37E23D68491D6F4';
const EDGE_COPYRIGHT = 'Copyright (C) Microsoft Corporation. All rights reserved.';
const EDGE_SWAP_1 = { swappedWord: 0xEF0569FB, swappedSum: 0x76F50F34, swappedProduct: 0xC3EFEA97 };
const EDGE_SWAP_2 = { swappedWord: 0xC31713DB, swappedSum: 0x1881CE3C, swappedProduct: 0x35BD1EC9 };
const EDGE_MIX_1 = [0xCF98B111, 0x87085B9F, 0x12CEB96D, 0x257E1D83];
const EDGE_MIX_2 = [0xA27416F5, 0xD38396FF, 0x7C932B89, 0xBFA49F69];

function edgeSwapHalves(v) {
  return ((v << 16) | (v >>> 16)) >>> 0;
}

function edgeSwapTerm(word, key, m) {
  const sum = Math.imul(word, key) + Math.imul(edgeSwapHalves(word), m.swappedWord);
  const prod = Math.imul(edgeSwapHalves(sum), m.swappedSum) >>> 0;
  return (Math.imul(edgeSwapHalves(prod), m.swappedProduct) + prod) >>> 0;
}

function edgeSwapAndMul(val, mults) {
  for (const m of mults) {
    val = Math.imul(edgeSwapHalves(val), m) >>> 0;
  }
  return val;
}

function edgeCs64(message, digest) {
  const dv = new DataView(digest.buffer, digest.byteOffset, digest.byteLength);
  const k1 = (dv.getUint32(0, true) | 1) >>> 0;
  const k2 = (dv.getUint32(4, true) | 1) >>> 0;
  const padded = new Uint8Array(Math.ceil(message.length / 8) * 8);
  padded.set(message);
  const words = new DataView(padded.buffer);
  let swapSum = 0, lastSwap = 0, mix = 0, mixSum = 0;
  for (let off = 0; off < padded.length; off += 8) {
    const w1 = words.getUint32(off, true);
    const w2 = words.getUint32(off + 4, true);
    const s1 = edgeSwapTerm(w1, k1, EDGE_SWAP_1);
    lastSwap = edgeSwapTerm(w2, k2, EDGE_SWAP_2);
    swapSum = (swapSum + s1 + lastSwap) >>> 0;
    mix = edgeSwapAndMul(Math.imul(mix + w1, k1), EDGE_MIX_1);
    mixSum = (mixSum + mix) >>> 0;
    mix = edgeSwapAndMul(Math.imul(mix + w2, k2), EDGE_MIX_2);
    mixSum = (mixSum + mix) >>> 0;
  }
  const out = new Uint8Array(8);
  const ov = new DataView(out.buffer);
  ov.setUint32(0, lastSwap ^ mix, true);
  ov.setUint32(4, swapSum ^ mixSum, true);
  return out;
}

function toUpperHexCF(bytes) {
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('').toUpperCase();
}

async function generateSecMsGecCF() {
  const ticks = Math.floor(Date.now() / 1000) + 11644473600;
  const rounded = ticks - (ticks % 300);
  const winTicks = rounded * 10000000;
  const msg = new TextEncoder().encode(EDGE_COPYRIGHT + `${winTicks}${EDGE_TRUSTED_TOKEN}`);
  const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', msg));
  return `${toUpperHexCF(edgeCs64(msg, digest))}-${toUpperHexCF(digest)}`;
}

function escapeXmlCF(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function findBytesIndexCF(haystack, needle) {
  outer: for (let i = 0; i <= haystack.length - needle.length; i++) {
    for (let j = 0; j < needle.length; j++) {
      if (haystack[i + j] !== needle[j]) continue outer;
    }
    return i;
  }
  return -1;
}

async function synthesizeEdgeTtsCF(text) {
  const connId = crypto.randomUUID().replace(/-/g, '');
  const reqId = crypto.randomUUID().replace(/-/g, '');
  const secMsGec = await generateSecMsGecCF();
  const wssUrl = `https://speech.platform.bing.com/consumer/speech/synthesize/readaloud/edge/v1?TrustedClientToken=${EDGE_TRUSTED_TOKEN}&Sec-MS-GEC=${secMsGec}&Sec-MS-GEC-Version=2-143.0.3650.96&ConnectionId=${connId}`;

  const resp = await fetch(wssUrl, {
    headers: {
      Upgrade: 'websocket',
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36 Edg/143.0.0.0',
      Origin: 'chrome-extension://jdiccldimpdaibmpdkjnbmckianbfold'
    }
  });
  const ws = resp.webSocket;
  if (!ws) throw new Error('WebSocket upgrade failed');
  ws.accept();

  const audioDelim = new TextEncoder().encode('Path:audio\r\n');
  const chunks = [];

  return await new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      try { ws.close(); } catch {}
      reject(new Error('Edge TTS timeout'));
    }, 9000);

    ws.addEventListener('message', (ev) => {
      if (typeof ev.data === 'string') {
        if (ev.data.includes('Path:turn.end')) {
          clearTimeout(timer);
          try { ws.close(); } catch {}
          const total = chunks.reduce((a, b) => a + b.length, 0);
          const merged = new Uint8Array(total);
          let off = 0;
          for (const c of chunks) {
            merged.set(c, off);
            off += c.length;
          }
          if (merged.length > 0) resolve(merged);
          else reject(new Error('Empty Edge TTS audio'));
        }
        return;
      }
      const bytes = new Uint8Array(ev.data);
      const idx = findBytesIndexCF(bytes, audioDelim);
      if (idx !== -1) {
        const audioPart = bytes.subarray(idx + audioDelim.length);
        if (audioPart.length > 0) chunks.push(audioPart);
      }
    });

    ws.addEventListener('error', () => {
      clearTimeout(timer);
      reject(new Error('Edge TTS WebSocket error'));
    });

    const ts = new Date().toISOString();
    ws.send(
      `X-Timestamp:${ts}\r\nContent-Type:application/json; charset=utf-8\r\nPath:speech.config\r\n\r\n` +
      `{"context":{"synthesis":{"audio":{"metadataoptions":{"sentenceBoundaryEnabled":"false","wordBoundaryEnabled":"false"},"outputFormat":"audio-24khz-48kbitrate-mono-mp3"}}}}`
    );
    const ssml = `<speak version='1.0' xmlns='http://www.w3.org/2001/10/synthesis' xml:lang='uk-UA'><voice name='uk-UA-PolinaNeural'><prosody rate='-2%' pitch='+4%'>${escapeXmlCF(text)}</prosody></voice></speak>`;
    ws.send(
      `X-RequestId:${reqId}\r\nContent-Type:application/ssml+xml\r\nX-Timestamp:${ts}\r\nPath:ssml\r\n\r\n${ssml}`
    );
  });
}

async function synthesizeGoogleTtsCF(text) {
  const parts = [];
  let rem = text.trim();
  while (rem.length > 0) {
    if (rem.length <= 180) {
      parts.push(rem);
      break;
    }
    let cut = rem.lastIndexOf('.', 180);
    if (cut < 40) cut = rem.lastIndexOf(' ', 180);
    if (cut < 40) cut = 180;
    parts.push(rem.slice(0, cut + 1).trim());
    rem = rem.slice(cut + 1).trim();
  }
  const buffers = [];
  for (const part of parts) {
    const url = `https://translate.google.com/translate_tts?ie=UTF-8&tl=uk&client=tw-ob&q=${encodeURIComponent(part)}`;
    const r = await fetch(url, {
      headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' }
    });
    if (!r.ok) throw new Error(`Google TTS HTTP ${r.status}`);
    buffers.push(new Uint8Array(await r.arrayBuffer()));
  }
  const total = buffers.reduce((a, b) => a + b.length, 0);
  const out = new Uint8Array(total);
  let off = 0;
  for (const b of buffers) {
    out.set(b, off);
    off += b.length;
  }
  return out;
}

function decodeHtmlEntitiesCF(str) {
  return String(str || '')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#039;|&#39;/g, "'")
    .replace(/&nbsp;/g, ' ');
}

const THREAT_LOCATIONS_CF = [
  // Точні локації, райони та житломасиви м. Дніпро і передмість
  { patterns: ['перемог', 'побед'], label: 'Дніпро (Перемога)', oblast: 'Дніпропетровська область', coords: [48.416, 35.068] },
  { patterns: ['ж/м топол', 'жм топол', 'тополя', 'тополі', 'тополю', 'на топол'], label: 'Дніпро (Тополя)', oblast: 'Дніпропетровська область', coords: [48.404, 35.016] },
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
  { patterns: ['васильківк'], label: 'Васильківка', oblast: 'Дніпропетровська область', raion: 'Синельниківський', coords: [48.203, 36.028] },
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
  { patterns: ['дніпропетровщ', 'днепропетровщ', 'днепропетровск'], label: 'Дніпропетровщина', oblast: 'Дніпропетровська область', coords: [48.46, 35.05] },
  // Інші регіони: окремі районні центри, міста та селища (специфічні ПЕРЕД загальними назвами областей!)
  // Київська область та м. Київ
  { patterns: ['білої церк', 'біла церк', 'білій церк', 'білу церк'], label: 'Біла Церква', oblast: 'Київська область', raion: 'Білоцерківський', coords: [49.796, 30.115] },
  { patterns: ['чорнобил', 'славутич', 'прип\'ят', 'припят'], label: 'Чорнобиль / Славутич', oblast: 'Київська область', raion: 'Вишгородський', coords: [51.276, 30.222] },
  { patterns: ['бровар'], label: 'Бровари', oblast: 'Київська область', raion: 'Броварський', coords: [50.511, 30.790] },
  { patterns: ['бориспіль', 'бориспол'], label: 'Бориспіль', oblast: 'Київська область', raion: 'Бориспільський', coords: [50.351, 30.951] },
  { patterns: ['вишгород'], label: 'Вишгород', oblast: 'Київська область', raion: 'Вишгородський', coords: [50.583, 30.489] },
  { patterns: ['ірпін', 'ірпень', 'ирпен'], label: 'Ірпінь', oblast: 'Київська область', raion: 'Бучанський', coords: [50.521, 30.250] },
  { patterns: ['бучан', 'м. буча', 'бучі', 'бучу', 'на бучу'], label: 'Буча', oblast: 'Київська область', raion: 'Бучанський', coords: [50.543, 30.212] },
  { patterns: ['фастів', 'фастов'], label: 'Фастів', oblast: 'Київська область', raion: 'Фастівський', coords: [50.077, 29.918] },
  { patterns: ['обухів', 'обухов'], label: 'Обухів', oblast: 'Київська область', raion: 'Обухівський', coords: [50.116, 30.625] },
  { patterns: ['м. васильків', 'на васильків', 'у васильков', 'василькові', 'василькова', 'василькову'], label: 'Васильків', oblast: 'Київська область', raion: 'Обухівський', coords: [50.178, 30.317] },
  { patterns: ['яготин'], label: 'Яготин', oblast: 'Київська область', raion: 'Бориспільський', coords: [50.257, 31.782] },
  { patterns: ['переяслав'], label: 'Переяслав', oblast: 'Київська область', raion: 'Бориспільський', coords: [50.068, 31.448] },
  { patterns: ['боярк'], label: 'Боярка', oblast: 'Київська область', raion: 'Фастівський', coords: [50.316, 30.296] },
  { patterns: ['вишнев'], label: 'Вишневе', oblast: 'Київська область', raion: 'Бучанський', coords: [50.388, 30.371] },
  { patterns: ['макарів', 'макаров'], label: 'Макарів', oblast: 'Київська область', raion: 'Бучанський', coords: [50.464, 29.811] },
  { patterns: ['іванків', 'іванков'], label: 'Іванків', oblast: 'Київська область', raion: 'Вишгородський', coords: [50.933, 29.897] },
  { patterns: ['березан'], label: 'Березань', oblast: 'Київська область', raion: 'Броварський', coords: [50.308, 31.483] },
  { patterns: ['київщ'], label: 'Київщина', oblast: 'Київська область', coords: [50.45, 30.52] },
  { patterns: ['київ', 'м. київ'], label: 'Київ', oblast: 'м. Київ', coords: [50.450, 30.523] },
  // Полтавська область
  { patterns: ['горішні плав', 'горішніх плав', 'комсомольськ'], label: 'Горішні Плавні', oblast: 'Полтавська область', raion: 'Кременчуцький', coords: [49.016, 33.663] },
  { patterns: ['кременч'], label: 'Кременчук', oblast: 'Полтавська область', raion: 'Кременчуцький', coords: [49.068, 33.420] },
  { patterns: ['миргород'], label: 'Миргород', oblast: 'Полтавська область', raion: 'Миргородський', coords: [49.967, 33.609] },
  { patterns: ['лубн', 'лубен'], label: 'Лубни', oblast: 'Полтавська область', raion: 'Лубенський', coords: [50.015, 32.999] },
  { patterns: ['гадяч'], label: 'Гадяч', oblast: 'Полтавська область', raion: 'Миргородський', coords: [50.367, 33.992] },
  { patterns: ['пирятин'], label: 'Пирятин', oblast: 'Полтавська область', raion: 'Лубенський', coords: [50.237, 32.511] },
  { patterns: ['хорол'], label: 'Хорол', oblast: 'Полтавська область', raion: 'Лубенський', coords: [49.784, 33.271] },
  { patterns: ['лохвиц'], label: 'Лохвиця', oblast: 'Полтавська область', raion: 'Миргородський', coords: [50.362, 33.265] },
  { patterns: ['зіньків', 'зіньков'], label: 'Зіньків', oblast: 'Полтавська область', raion: 'Полтавський', coords: [50.207, 34.364] },
  { patterns: ['карлівк'], label: 'Карлівка', oblast: 'Полтавська область', raion: 'Полтавський', coords: [49.454, 35.126] },
  { patterns: ['глобин'], label: 'Глобине', oblast: 'Полтавська область', raion: 'Кременчуцький', coords: [49.391, 33.262] },
  { patterns: ['решетилів'], label: 'Решетилівка', oblast: 'Полтавська область', raion: 'Полтавський', coords: [49.561, 34.072] },
  { patterns: ['кобеляк', 'кобеляц'], label: 'Кобеляки', oblast: 'Полтавська область', raion: 'Полтавський', coords: [49.146, 34.200] },
  { patterns: ['нові санжар', 'нових санжар', 'санжар'], label: 'Нові Санжари', oblast: 'Полтавська область', raion: 'Полтавський', coords: [49.333, 34.316] },
  { patterns: ['гребінк'], label: 'Гребінка', oblast: 'Полтавська область', raion: 'Лубенський', coords: [50.117, 32.433] },
  { patterns: ['дикан'], label: 'Диканька', oblast: 'Полтавська область', raion: 'Полтавський', coords: [49.821, 34.531] },
  { patterns: ['котельв'], label: 'Котельва', oblast: 'Полтавська область', raion: 'Полтавський', coords: [50.062, 34.760] },
  { patterns: ['чутов'], label: 'Чутове', oblast: 'Полтавська область', raion: 'Полтавський', coords: [49.719, 35.166] },
  { patterns: ['шишак'], label: 'Шишаки', oblast: 'Полтавська область', raion: 'Миргородський', coords: [49.882, 34.001] },
  { patterns: ['оржиц'], label: 'Оржиця', oblast: 'Полтавська область', raion: 'Лубенський', coords: [49.796, 32.695] },
  { patterns: ['козельщин'], label: 'Козельщина', oblast: 'Полтавська область', raion: 'Кременчуцький', coords: [49.218, 33.841] },
  { patterns: ['полтавщ', 'полтавск'], label: 'Полтавщина', oblast: 'Полтавська область', coords: [49.588, 34.551] },
  { patterns: ['полтава', 'полтаві', 'полтаву', 'полтави', 'полтавою'], label: 'Полтава', oblast: 'Полтавська область', raion: 'Полтавський', coords: [49.588, 34.551] },
  // Харківська область
  { patterns: ['чугуїв', 'чугуев'], label: 'Чугуїв', oblast: 'Харківська область', raion: 'Чугуївський', coords: [49.835, 36.685] },
  { patterns: ['зміїв', 'змиев'], label: 'Зміїв', oblast: 'Харківська область', raion: 'Чугуївський', coords: [49.687, 36.357] },
  { patterns: ['балакл'], label: 'Балаклія', oblast: 'Харківська область', raion: 'Ізюмський', coords: [49.464, 36.860] },
  { patterns: ['ізюм'], label: 'Ізюм', oblast: 'Харківська область', raion: 'Ізюмський', coords: [49.212, 37.256] },
  { patterns: ['богодух'], label: 'Богодухів', oblast: 'Харківська область', raion: 'Богодухівський', coords: [50.162, 35.524] },
  { patterns: ['валк'], label: 'Валки', oblast: 'Харківська область', raion: 'Богодухівський', coords: [49.839, 35.616] },
  { patterns: ['краснопавлів'], label: 'Краснопавлівка', oblast: 'Харківська область', raion: 'Лозівський', coords: [49.137, 36.322] },
  { patterns: ['лозов'], label: 'Лозова', oblast: 'Харківська область', raion: 'Лозівський', coords: [48.889, 36.316] },
  { patterns: ['куп\'ян', 'купян'], label: 'Куп\'янськ', oblast: 'Харківська область', raion: 'Куп\'янський', coords: [49.713, 37.615] },
  { patterns: ['барвінков'], label: 'Барвінкове', oblast: 'Харківська область', raion: 'Ізюмський', coords: [48.905, 37.015] },
  { patterns: ['близнюк'], label: 'Близнюки', oblast: 'Харківська область', raion: 'Лозівський', coords: [48.854, 36.555] },
  { patterns: ['вовчанс'], label: 'Вовчанськ', oblast: 'Харківська область', raion: 'Чугуївський', coords: [50.288, 36.941] },
  { patterns: ['боров'], label: 'Борова', oblast: 'Харківська область', raion: 'Ізюмський', coords: [49.383, 37.619] },
  { patterns: ['золочів', 'липц'], label: 'Золочів / Липці', oblast: 'Харківська область', raion: 'Харківський', coords: [50.245, 36.201] },
  { patterns: ['великий бурлук', 'бурлук'], label: 'Великий Бурлук', oblast: 'Харківська область', raion: 'Куп\'янський', coords: [50.062, 37.386] },
  { patterns: ['хтз', 'горизонт'], label: 'Харків (ХТЗ / Горизонт)', oblast: 'Харківська область', raion: 'Харківський', coords: [49.946, 36.379] },
  { patterns: ['безлюд'], label: 'Безлюдівка', oblast: 'Харківська область', raion: 'Харківський', coords: [49.869, 36.271] },
  { patterns: ['введенк'], label: 'Введенка', oblast: 'Харківська область', raion: 'Чугуївський', coords: [49.811, 36.494] },
  { patterns: ['дергач'], label: 'Дергачі', oblast: 'Харківська область', raion: 'Харківський', coords: [50.114, 36.119] },
  { patterns: ['люботин'], label: 'Люботин', oblast: 'Харківська область', raion: 'Харківський', coords: [49.948, 35.930] },
  { patterns: ['вільшан'], label: 'Вільшани', oblast: 'Харківська область', raion: 'Харківський', coords: [50.055, 35.885] },
  { patterns: ['кегичів'], label: 'Кегичівка', oblast: 'Харківська область', raion: 'Берестинський', coords: [49.286, 35.764] },
  { patterns: ['берестин', 'красноград'], label: 'Берестин', oblast: 'Харківська область', raion: 'Берестинський', coords: [49.372, 35.457] },
  { patterns: ['харківщ'], label: 'Харківщина', oblast: 'Харківська область', coords: [49.993, 36.230] },
  { patterns: ['харків', 'харков'], label: 'Харків', oblast: 'Харківська область', raion: 'Харківський', coords: [49.993, 36.230] },
  // Одеська область
  { patterns: ['ізмаїл'], label: 'Ізмаїл', oblast: 'Одеська область', raion: 'Ізмаїльський', coords: [45.349, 28.836] },
  { patterns: ['білгород-дніст'], label: 'Білгород-Дністровський', oblast: 'Одеська область', raion: 'Білгород-Дністровський', coords: [46.191, 30.351] },
  { patterns: ['заток'], label: 'Затока', oblast: 'Одеська область', raion: 'Білгород-Дністровський', coords: [46.071, 30.464] },
  { patterns: ['кілія', 'кілії', 'кілію'], label: 'Кілія', oblast: 'Одеська область', raion: 'Ізмаїльський', coords: [45.456, 29.261] },
  { patterns: ['вилкове', 'вилковом'], label: 'Вилкове', oblast: 'Одеська область', raion: 'Ізмаїльський', coords: [45.399, 29.591] },
  { patterns: ['татарбунар'], label: 'Татарбунари', oblast: 'Одеська область', raion: 'Білгород-Дністровський', coords: [45.840, 29.612] },
  { patterns: ['чорноморськ', 'іллічівськ'], label: 'Чорноморськ', oblast: 'Одеська область', raion: 'Одеський', coords: [46.302, 30.654] },
  { patterns: ['південне', 'южнен', 'м. южне'], label: 'Південне', oblast: 'Одеська область', raion: 'Одеський', coords: [46.623, 31.101] },
  { patterns: ['овідіопол'], label: 'Овідіополь', oblast: 'Одеська область', raion: 'Одеський', coords: [46.246, 30.440] },
  { patterns: ['подільськ', 'котовськ'], label: 'Подільськ', oblast: 'Одеська область', raion: 'Подільський', coords: [47.749, 29.535] },
  { patterns: ['роздільн'], label: 'Роздільна', oblast: 'Одеська область', raion: 'Роздільнянський', coords: [46.849, 30.075] },
  { patterns: ['арциз'], label: 'Арциз', oblast: 'Одеська область', raion: 'Болградський', coords: [45.995, 29.431] },
  { patterns: ['болград'], label: 'Болград', oblast: 'Одеська область', raion: 'Болградський', coords: [45.683, 28.613] },
  { patterns: ['рені', 'ренi'], label: 'Рені', oblast: 'Одеська область', raion: 'Ізмаїльський', coords: [45.453, 28.288] },
  { patterns: ['балт'], label: 'Балта', oblast: 'Одеська область', raion: 'Подільський', coords: [47.935, 29.621] },
  { patterns: ['одещин'], label: 'Одещина', oblast: 'Одеська область', coords: [46.482, 30.723] },
  { patterns: ['одеса', 'одесі', 'одесу', 'одеси', 'одесою'], label: 'Одеса', oblast: 'Одеська область', raion: 'Одеський', coords: [46.482, 30.723] },
  // Запорізька область
  { patterns: ['оріхів', 'орехов'], label: 'Оріхів', oblast: 'Запорізька область', raion: 'Пологівський', coords: [47.567, 35.786] },
  { patterns: ['гуляйпол'], label: 'Гуляйполе', oblast: 'Запорізька область', raion: 'Пологівський', coords: [47.661, 36.256] },
  { patterns: ['комишувах'], label: 'Комишуваха', oblast: 'Запорізька область', raion: 'Запорізький', coords: [47.716, 35.519] },
  { patterns: ['степногір'], label: 'Степногірськ', oblast: 'Запорізька область', raion: 'Василівський', coords: [47.589, 35.360] },
  { patterns: ['вільнянс'], label: 'Вільнянськ', oblast: 'Запорізька область', raion: 'Запорізький', coords: [47.943, 35.432] },
  { patterns: ['мелітопол'], label: 'Мелітополь', oblast: 'Запорізька область', raion: 'Мелітопольський', coords: [46.848, 35.367] },
  { patterns: ['бердянс'], label: 'Бердянськ', oblast: 'Запорізька область', raion: 'Бердянський', coords: [46.759, 36.798] },
  { patterns: ['токмак'], label: 'Токмак', oblast: 'Запорізька область', raion: 'Пологівський', coords: [47.252, 35.706] },
  { patterns: ['енергодар'], label: 'Енергодар', oblast: 'Запорізька область', raion: 'Василівський', coords: [47.499, 34.658] },
  { patterns: ['пологи', 'пологів'], label: 'Пологи', oblast: 'Запорізька область', raion: 'Пологівський', coords: [47.484, 36.245] },
  { patterns: ['василівк'], label: 'Василівка', oblast: 'Запорізька область', raion: 'Василівський', coords: [47.434, 35.276] },
  { patterns: ['приморс'], label: 'Приморськ', oblast: 'Запорізька область', raion: 'Бердянський', coords: [46.733, 36.348] },
  { patterns: ['запоріжж', 'запорож'], label: 'Запоріжжя', oblast: 'Запорізька область', raion: 'Запорізький', coords: [47.839, 35.140] },
  // Сумська область
  { patterns: ['краснопіл'], label: 'Краснопілля', oblast: 'Сумська область', raion: 'Сумський', coords: [50.774, 35.258] },
  { patterns: ['білопіл'], label: 'Білопілля', oblast: 'Сумська область', raion: 'Сумський', coords: [51.148, 34.303] },
  { patterns: ['глухів', 'глухов'], label: 'Глухів', oblast: 'Сумська область', raion: 'Шосткинський', coords: [51.678, 33.916] },
  { patterns: ['шостк'], label: 'Шостка', oblast: 'Сумська область', raion: 'Шосткинський', coords: [51.863, 33.475] },
  { patterns: ['охтир'], label: 'Охтирка', oblast: 'Сумська область', raion: 'Охтирський', coords: [50.310, 34.899] },
  { patterns: ['конотоп'], label: 'Конотоп', oblast: 'Сумська область', raion: 'Конотопський', coords: [51.240, 33.203] },
  { patterns: ['ромн', 'ромен'], label: 'Ромни', oblast: 'Сумська область', raion: 'Роменський', coords: [50.742, 33.488] },
  { patterns: ['лебедин'], label: 'Лебедин', oblast: 'Сумська область', raion: 'Сумський', coords: [50.579, 34.487] },
  { patterns: ['тростян'], label: 'Тростянець', oblast: 'Сумська область', raion: 'Охтирський', coords: [50.481, 34.965] },
  { patterns: ['путивл'], label: 'Путивль', oblast: 'Сумська область', raion: 'Конотопський', coords: [51.334, 33.869] },
  { patterns: ['кролев'], label: 'Кролевець', oblast: 'Сумська область', raion: 'Конотопський', coords: [51.552, 33.377] },
  { patterns: ['бурин'], label: 'Буринь', oblast: 'Сумська область', raion: 'Конотопський', coords: [51.196, 33.831] },
  { patterns: ['ворожб'], label: 'Ворожба', oblast: 'Сумська область', raion: 'Сумський', coords: [51.173, 34.228] },
  { patterns: ['середин'], label: 'Середина-Буда', oblast: 'Сумська область', raion: 'Шосткинський', coords: [52.185, 34.035] },
  { patterns: ['ямпіл'], label: 'Ямпіль', oblast: 'Сумська область', raion: 'Шосткинський', coords: [51.948, 33.788] },
  { patterns: ['сумщ'], label: 'Сумщина', oblast: 'Сумська область', coords: [50.908, 34.798] },
  { patterns: ['суми', 'сумах', 'сумам', 'сумів'], label: 'Суми', oblast: 'Сумська область', raion: 'Сумський', coords: [50.908, 34.798] },
  // Чернігівська область
  { patterns: ['корюків'], label: 'Корюківка', oblast: 'Чернігівська область', raion: 'Корюківський', coords: [51.773, 32.253] },
  { patterns: ['м. мена', 'на мену', 'у мені', 'мени', 'мену'], label: 'Мена', oblast: 'Чернігівська область', raion: 'Корюківський', coords: [51.522, 32.215] },
  { patterns: ['семенів'], label: 'Семенівка', oblast: 'Чернігівська область', raion: 'Новгород-Сіверський', coords: [52.177, 32.581] },
  { patterns: ['новгород-сівер'], label: 'Новгород-Сіверський', oblast: 'Чернігівська область', raion: 'Новгород-Сіверський', coords: [52.008, 33.274] },
  { patterns: ['ніжин'], label: 'Ніжин', oblast: 'Чернігівська область', raion: 'Ніжинський', coords: [51.043, 31.886] },
  { patterns: ['прилук'], label: 'Прилуки', oblast: 'Чернігівська область', raion: 'Прилуцький', coords: [50.593, 32.388] },
  { patterns: ['бахмач'], label: 'Бахмач', oblast: 'Чернігівська область', raion: 'Ніжинський', coords: [51.181, 32.828] },
  { patterns: ['носівк'], label: 'Носівка', oblast: 'Чернігівська область', raion: 'Ніжинський', coords: [50.931, 31.584] },
  { patterns: ['ічня', 'ічні', 'ічню'], label: 'Ічня', oblast: 'Чернігівська область', raion: 'Прилуцький', coords: [50.863, 32.393] },
  { patterns: ['бобровиц'], label: 'Бобровиця', oblast: 'Чернігівська область', raion: 'Ніжинський', coords: [50.749, 31.387] },
  { patterns: ['сновськ', 'щорс'], label: 'Сновськ', oblast: 'Чернігівська область', raion: 'Корюківський', coords: [51.824, 31.953] },
  { patterns: ['городня', 'городні'], label: 'Городня', oblast: 'Чернігівська область', raion: 'Чернігівський', coords: [51.891, 31.594] },
  { patterns: ['чернігівщ'], label: 'Чернігівщина', oblast: 'Чернігівська область', coords: [51.498, 31.289] },
  { patterns: ['чернігів', 'чернігов'], label: 'Чернігів', oblast: 'Чернігівська область', raion: 'Чернігівський', coords: [51.498, 31.289] },
  // Черкаська область
  { patterns: ['умань', 'уман'], label: 'Умань', oblast: 'Черкаська область', raion: 'Уманський', coords: [48.748, 30.221] },
  { patterns: ['сміла', 'смілі', 'смілу', 'сміли'], label: 'Сміла', oblast: 'Черкаська область', raion: 'Черкаський', coords: [49.222, 31.874] },
  { patterns: ['канів', 'канев'], label: 'Канів', oblast: 'Черкаська область', raion: 'Черкаський', coords: [49.754, 31.458] },
  { patterns: ['золотонош'], label: 'Золотоноша', oblast: 'Черкаська область', raion: 'Золотоніський', coords: [49.669, 32.046] },
  { patterns: ['звенигород'], label: 'Звенигородка', oblast: 'Черкаська область', raion: 'Звенигородський', coords: [49.076, 30.967] },
  { patterns: ['корсунь'], label: 'Корсунь-Шевченківський', oblast: 'Черкаська область', raion: 'Черкаський', coords: [49.423, 31.260] },
  { patterns: ['шпола', 'шполі', 'шполу'], label: 'Шпола', oblast: 'Черкаська область', raion: 'Звенигородський', coords: [49.008, 31.394] },
  { patterns: ['жашків', 'жашков'], label: 'Жашків', oblast: 'Черкаська область', raion: 'Уманський', coords: [49.247, 30.107] },
  { patterns: ['черкащин'], label: 'Черкащина', oblast: 'Черкаська область', coords: [49.444, 32.060] },
  { patterns: ['черкаси', 'черкас'], label: 'Черкаси', oblast: 'Черкаська область', raion: 'Черкаський', coords: [49.444, 32.060] },
  // Миколаївська область
  { patterns: ['очак'], label: 'Очаків', oblast: 'Миколаївська область', raion: 'Миколаївський', coords: [46.619, 31.539] },
  { patterns: ['первомайс'], label: 'Первомайськ', oblast: 'Миколаївська область', raion: 'Первомайський', coords: [48.044, 30.850] },
  { patterns: ['вознесен'], label: 'Вознесенськ', oblast: 'Миколаївська область', raion: 'Вознесенський', coords: [47.567, 31.331] },
  { patterns: ['баштан'], label: 'Баштанка', oblast: 'Миколаївська область', raion: 'Баштанський', coords: [47.405, 32.437] },
  { patterns: ['південноукраїн', 'южноукраїн'], label: 'Південноукраїнськ', oblast: 'Миколаївська область', raion: 'Вознесенський', coords: [47.822, 31.174] },
  { patterns: ['новий буг', 'нового бугу'], label: 'Новий Буг', oblast: 'Миколаївська область', raion: 'Баштанський', coords: [47.684, 32.513] },
  { patterns: ['снігурів'], label: 'Снігурівка', oblast: 'Миколаївська область', raion: 'Баштанський', coords: [47.071, 32.799] },
  { patterns: ['миколаївщ'], label: 'Миколаївщина', oblast: 'Миколаївська область', coords: [46.975, 31.995] },
  { patterns: ['миколаїв', 'миколаєв'], label: 'Миколаїв', oblast: 'Миколаївська область', raion: 'Миколаївський', coords: [46.975, 31.995] },
  // Херсонська область
  { patterns: ['берислав'], label: 'Берислав', oblast: 'Херсонська область', raion: 'Бериславський', coords: [46.842, 33.428] },
  { patterns: ['нова каховка', 'каховк'], label: 'Нова Каховка', oblast: 'Херсонська область', raion: 'Каховський', coords: [46.751, 33.348] },
  { patterns: ['олешк'], label: 'Олешки', oblast: 'Херсонська область', raion: 'Херсонський', coords: [46.620, 32.724] },
  { patterns: ['скадовс'], label: 'Скадовськ', oblast: 'Херсонська область', raion: 'Скадовський', coords: [46.115, 32.911] },
  { patterns: ['генічес'], label: 'Генічеськ', oblast: 'Херсонська область', raion: 'Генічеський', coords: [46.175, 34.805] },
  { patterns: ['гола пристань', 'голій пристан'], label: 'Гола Пристань', oblast: 'Херсонська область', raion: 'Скадовський', coords: [46.526, 32.521] },
  { patterns: ['херсонщ'], label: 'Херсонщина', oblast: 'Херсонська область', coords: [46.635, 32.617] },
  { patterns: ['херсон'], label: 'Херсон', oblast: 'Херсонська область', raion: 'Херсонський', coords: [46.635, 32.617] },
  // Кіровоградська область
  { patterns: ['олександрі', 'александри'], label: 'Олександрія', oblast: 'Кіровоградська область', raion: 'Олександрійський', coords: [48.669, 33.116] },
  { patterns: ['знам\'ян', 'знамян'], label: 'Знам\'янка', oblast: 'Кіровоградська область', raion: 'Кропивницький', coords: [48.713, 32.673] },
  { patterns: ['світловод'], label: 'Світловодськ', oblast: 'Кіровоградська область', raion: 'Олександрійський', coords: [49.051, 33.208] },
  { patterns: ['новоукраїн'], label: 'Новоукраїнка', oblast: 'Кіровоградська область', raion: 'Новоукраїнський', coords: [48.324, 31.529] },
  { patterns: ['голованів'], label: 'Голованівськ', oblast: 'Кіровоградська область', raion: 'Голованівський', coords: [48.382, 30.449] },
  { patterns: ['долинськ'], label: 'Долинська', oblast: 'Кіровоградська область', raion: 'Кропивницький', coords: [48.111, 32.765] },
  { patterns: ['гайворон'], label: 'Гайворон', oblast: 'Кіровоградська область', raion: 'Голованівський', coords: [48.338, 29.866] },
  { patterns: ['бобринец'], label: 'Бобринець', oblast: 'Кіровоградська область', raion: 'Кропивницький', coords: [48.059, 32.164] },
  { patterns: ['кіровоградщ'], label: 'Кіровоградщина', oblast: 'Кіровоградська область', coords: [48.508, 32.262] },
  { patterns: ['кропивниц'], label: 'Кропивницький', oblast: 'Кіровоградська область', raion: 'Кропивницький', coords: [48.508, 32.262] },
  // Вінницька область
  { patterns: ['жмерин'], label: 'Жмеринка', oblast: 'Вінницька область', raion: 'Жмеринський', coords: [49.037, 28.111] },
  { patterns: ['могилів-поділь'], label: 'Могилів-Подільський', oblast: 'Вінницька область', raion: 'Могилів-Подільський', coords: [48.448, 27.801] },
  { patterns: ['гайсин'], label: 'Гайсин', oblast: 'Вінницька область', raion: 'Гайсинський', coords: [48.810, 29.383] },
  { patterns: ['ладижин'], label: 'Ладижин', oblast: 'Вінницька область', raion: 'Гайсинський', coords: [48.685, 29.237] },
  { patterns: ['тульчин'], label: 'Тульчин', oblast: 'Вінницька область', raion: 'Тульчинський', coords: [48.675, 28.846] },
  { patterns: ['хмільник'], label: 'Хмільник', oblast: 'Вінницька область', raion: 'Хмільницький', coords: [49.557, 27.957] },
  { patterns: ['козятин'], label: 'Козятин', oblast: 'Вінницька область', raion: 'Хмільницький', coords: [49.717, 28.833] },
  { patterns: ['калинівк'], label: 'Калинівка', oblast: 'Вінницька область', raion: 'Хмільницький', coords: [49.454, 28.523] },
  { patterns: ['м. бар', 'на бар', 'барськ'], label: 'Бар', oblast: 'Вінницька область', raion: 'Жмеринський', coords: [49.077, 27.682] },
  { patterns: ['вінниччин'], label: 'Вінниччина', oblast: 'Вінницька область', coords: [49.233, 28.468] },
  { patterns: ['вінниц'], label: 'Вінниця', oblast: 'Вінницька область', raion: 'Вінницький', coords: [49.233, 28.468] },
  // Житомирська область
  { patterns: ['коростень', 'коростен'], label: 'Коростень', oblast: 'Житомирська область', raion: 'Коростенський', coords: [50.953, 28.646] },
  { patterns: ['бердич'], label: 'Бердичів', oblast: 'Житомирська область', raion: 'Бердичівський', coords: [49.892, 28.602] },
  { patterns: ['звягел', 'новоград-волин', 'новоград'], label: 'Звягель', oblast: 'Житомирська область', raion: 'Звягельський', coords: [50.583, 27.620] },
  { patterns: ['малин'], label: 'Малин', oblast: 'Житомирська область', raion: 'Коростенський', coords: [50.768, 29.239] },
  { patterns: ['овруч'], label: 'Овруч', oblast: 'Житомирська область', raion: 'Коростенський', coords: [51.324, 28.807] },
  { patterns: ['коростишів'], label: 'Коростишів', oblast: 'Житомирська область', raion: 'Житомирський', coords: [50.317, 29.057] },
  { patterns: ['озерн'], label: 'Озерне', oblast: 'Житомирська область', raion: 'Житомирський', coords: [50.184, 28.724] },
  { patterns: ['житомирщ'], label: 'Житомирщина', oblast: 'Житомирська область', coords: [50.255, 28.659] },
  { patterns: ['житомир'], label: 'Житомир', oblast: 'Житомирська область', raion: 'Житомирський', coords: [50.255, 28.659] },
  // Хмельницька область
  { patterns: ['старокост'], label: 'Старокостянтинів', oblast: 'Хмельницька область', raion: 'Хмельницький', coords: [49.756, 27.221] },
  { patterns: ['кам\'янец', 'каменец'], label: 'Кам\'янець-Подільський', oblast: 'Хмельницька область', raion: 'Кам\'янець-Подільський', coords: [48.680, 26.581] },
  { patterns: ['шепетів'], label: 'Шепетівка', oblast: 'Хмельницька область', raion: 'Шепетівський', coords: [50.185, 27.067] },
  { patterns: ['славут'], label: 'Славута', oblast: 'Хмельницька область', raion: 'Шепетівський', coords: [50.303, 26.868] },
  { patterns: ['нетішин'], label: 'Нетішин', oblast: 'Хмельницька область', raion: 'Шепетівський', coords: [50.335, 26.644] },
  { patterns: ['хмельниччин'], label: 'Хмельниччина', oblast: 'Хмельницька область', coords: [49.423, 26.987] },
  { patterns: ['хмельниц'], label: 'Хмельницький', oblast: 'Хмельницька область', raion: 'Хмельницький', coords: [49.423, 26.987] },
  // Рівненська область
  { patterns: ['сарни', 'сарнах', 'сарнен'], label: 'Сарни', oblast: 'Рівненська область', raion: 'Сарненський', coords: [51.337, 26.602] },
  { patterns: ['дубно', 'дубен'], label: 'Дубно', oblast: 'Рівненська область', raion: 'Дубенський', coords: [50.417, 25.735] },
  { patterns: ['вараш'], label: 'Вараш', oblast: 'Рівненська область', raion: 'Вараський', coords: [51.344, 25.851] },
  { patterns: ['костопіл'], label: 'Костопіль', oblast: 'Рівненська область', raion: 'Рівненський', coords: [50.879, 26.449] },
  { patterns: ['рівненщ'], label: 'Рівненщина', oblast: 'Рівненська область', coords: [50.620, 26.252] },
  { patterns: ['рівне', 'рівного', 'рівному'], label: 'Рівне', oblast: 'Рівненська область', raion: 'Рівненський', coords: [50.620, 26.252] },
  // Волинська область
  { patterns: ['ковель', 'ковел'], label: 'Ковель', oblast: 'Волинська область', raion: 'Ковельський', coords: [51.213, 24.711] },
  { patterns: ['нововолин'], label: 'Нововолинськ', oblast: 'Волинська область', raion: 'Володимирський', coords: [50.727, 24.165] },
  { patterns: ['камінь-кашир'], label: 'Камінь-Каширський', oblast: 'Волинська область', raion: 'Камінь-Каширський', coords: [51.622, 24.961] },
  { patterns: ['володимир-волин', 'володимирі', 'м. володимир'], label: 'Володимир', oblast: 'Волинська область', raion: 'Володимирський', coords: [50.848, 24.322] },
  { patterns: ['волин'], label: 'Волинь', oblast: 'Волинська область', coords: [50.747, 25.325] },
  { patterns: ['луцьк', 'луцк'], label: 'Луцьк', oblast: 'Волинська область', raion: 'Луцький', coords: [50.747, 25.325] },
  // Львівська область
  { patterns: ['стрий', 'стрию', 'стрия'], label: 'Стрий', oblast: 'Львівська область', raion: 'Стрийський', coords: [49.256, 23.851] },
  { patterns: ['дрогобич'], label: 'Дрогобич', oblast: 'Львівська область', raion: 'Дрогобицький', coords: [49.354, 23.512] },
  { patterns: ['самбір', 'самбор'], label: 'Самбір', oblast: 'Львівська область', raion: 'Самбірський', coords: [49.518, 23.204] },
  { patterns: ['шептицьк', 'червоноград'], label: 'Шептицький', oblast: 'Львівська область', raion: 'Шептицький', coords: [50.386, 24.229] },
  { patterns: ['яворів', 'яворов'], label: 'Яворів', oblast: 'Львівська область', raion: 'Яворівський', coords: [49.947, 23.389] },
  { patterns: ['броди', 'бродів', 'бродах'], label: 'Броди', oblast: 'Львівська область', raion: 'Золочівський', coords: [50.083, 25.149] },
  { patterns: ['львівщ'], label: 'Львівщина', oblast: 'Львівська область', coords: [49.840, 24.030] },
  { patterns: ['львів', 'львов'], label: 'Львів', oblast: 'Львівська область', raion: 'Львівський', coords: [49.840, 24.030] },
  // Тернопільська область
  { patterns: ['чортків', 'чортков'], label: 'Чортків', oblast: 'Тернопільська область', raion: 'Чортківський', coords: [49.017, 25.798] },
  { patterns: ['кременец'], label: 'Кременець', oblast: 'Тернопільська область', raion: 'Кременецький', coords: [50.100, 25.728] },
  { patterns: ['бережан'], label: 'Бережани', oblast: 'Тернопільська область', raion: 'Тернопільський', coords: [49.446, 24.938] },
  { patterns: ['бучач'], label: 'Бучач', oblast: 'Тернопільська область', raion: 'Чортківський', coords: [49.062, 25.394] },
  { patterns: ['тернопільщ'], label: 'Тернопільщина', oblast: 'Тернопільська область', coords: [49.554, 25.595] },
  { patterns: ['тернопіл', 'тернопол'], label: 'Тернопіль', oblast: 'Тернопільська область', raion: 'Тернопільський', coords: [49.554, 25.595] },
  // Івано-Франківська область
  { patterns: ['коломи'], label: 'Коломия', oblast: 'Івано-Франківська область', raion: 'Коломийський', coords: [48.531, 25.040] },
  { patterns: ['калуш'], label: 'Калуш', oblast: 'Івано-Франківська область', raion: 'Калуський', coords: [49.011, 24.360] },
  { patterns: ['бурштин'], label: 'Бурштин', oblast: 'Івано-Франківська область', raion: 'Івано-Франківський', coords: [49.260, 24.634] },
  { patterns: ['надвірн'], label: 'Надвірна', oblast: 'Івано-Франківська область', raion: 'Надвірнянський', coords: [48.634, 24.573] },
  { patterns: ['м. долина', 'на долину', 'у долині'], label: 'Долина', oblast: 'Івано-Франківська область', raion: 'Калуський', coords: [48.972, 24.006] },
  { patterns: ['прикарпат'], label: 'Прикарпаття', oblast: 'Івано-Франківська область', coords: [48.923, 24.711] },
  { patterns: ['івано-франк'], label: 'Івано-Франківськ', oblast: 'Івано-Франківська область', raion: 'Івано-Франківський', coords: [48.923, 24.711] },
  // Чернівецька область
  { patterns: ['хотин'], label: 'Хотин', oblast: 'Чернівецька область', raion: 'Дністровський', coords: [48.508, 26.492] },
  { patterns: ['сторожинец'], label: 'Сторожинець', oblast: 'Чернівецька область', raion: 'Чернівецький', coords: [48.161, 25.717] },
  { patterns: ['новодністр'], label: 'Новодністровськ', oblast: 'Чернівецька область', raion: 'Дністровський', coords: [48.581, 27.436] },
  { patterns: ['буковин'], label: 'Буковина', oblast: 'Чернівецька область', coords: [48.292, 25.935] },
  { patterns: ['чернів'], label: 'Чернівці', oblast: 'Чернівецька область', raion: 'Чернівецький', coords: [48.292, 25.935] },
  // Закарпатська область
  { patterns: ['мукач'], label: 'Мукачево', oblast: 'Закарпатська область', raion: 'Мукачівський', coords: [48.440, 22.718] },
  { patterns: ['хуст'], label: 'Хуст', oblast: 'Закарпатська область', raion: 'Хустський', coords: [48.174, 23.298] },
  { patterns: ['берегов'], label: 'Берегове', oblast: 'Закарпатська область', raion: 'Берегівський', coords: [48.206, 22.644] },
  { patterns: ['виноградів'], label: 'Виноградів', oblast: 'Закарпатська область', raion: 'Берегівський', coords: [48.149, 23.025] },
  { patterns: ['закарпат'], label: 'Закарпаття', oblast: 'Закарпатська область', coords: [48.621, 22.288] },
  { patterns: ['ужгород'], label: 'Ужгород', oblast: 'Закарпатська область', raion: 'Ужгородський', coords: [48.621, 22.288] },
  // Донецька та Луганська області
  { patterns: ['краматор'], label: 'Краматорськ', oblast: 'Донецька область', raion: 'Краматорський', coords: [48.738, 37.584] },
  { patterns: ['слов\'ян'], label: 'Слов\'янськ', oblast: 'Донецька область', raion: 'Краматорський', coords: [48.854, 37.625] },
  { patterns: ['костянтинів'], label: 'Костянтинівка', oblast: 'Донецька область', raion: 'Краматорський', coords: [48.526, 37.707] },
  { patterns: ['дружків'], label: 'Дружківка', oblast: 'Донецька область', raion: 'Краматорський', coords: [48.617, 37.528] },
  { patterns: ['лиман'], label: 'Лиман', oblast: 'Донецька область', raion: 'Краматорський', coords: [48.987, 37.803] },
  { patterns: ['добропіл'], label: 'Добропілля', oblast: 'Донецька область', raion: 'Покровський', coords: [48.469, 37.087] },
  { patterns: ['покровс'], label: 'Покровськ', oblast: 'Донецька область', raion: 'Покровський', coords: [48.282, 37.175] },
  { patterns: ['бахмут'], label: 'Бахмут', oblast: 'Донецька область', raion: 'Бахмутський', coords: [48.595, 38.000] },
  { patterns: ['маріупол'], label: 'Маріуполь', oblast: 'Донецька область', raion: 'Маріупольський', coords: [47.097, 37.543] },
  { patterns: ['горлівк'], label: 'Горлівка', oblast: 'Донецька область', raion: 'Горлівський', coords: [48.307, 38.030] },
  { patterns: ['волновах'], label: 'Волноваха', oblast: 'Донецька область', raion: 'Волноваський', coords: [47.596, 37.498] },
  { patterns: ['донеччин'], label: 'Донеччина', oblast: 'Донецька область', coords: [48.016, 37.803] },
  { patterns: ['донец'], label: 'Донецьк', oblast: 'Донецька область', coords: [48.016, 37.803] },
  { patterns: ['сіверськодонец', 'сєвєродонец'], label: 'Сіверськодонецьк', oblast: 'Луганська область', raion: 'Сіверськодонецький', coords: [48.948, 38.493] },
  { patterns: ['лисичан'], label: 'Лисичанськ', oblast: 'Луганська область', raion: 'Сіверськодонецький', coords: [48.905, 38.431] },
  { patterns: ['алчевс'], label: 'Алчевськ', oblast: 'Луганська область', raion: 'Алчевський', coords: [48.477, 38.798] },
  { patterns: ['луганщ'], label: 'Луганщина', oblast: 'Луганська область', coords: [48.574, 39.308] },
  { patterns: ['луган'], label: 'Луганськ', oblast: 'Луганська область', coords: [48.574, 39.308] },
  // АР Крим та м. Севастополь
  { patterns: ['джанко'], label: 'Джанкой', oblast: 'Автономна Республіка Крим', coords: [45.709, 34.393] },
  { patterns: ['севастопол'], label: 'Севастополь', oblast: 'м. Севастополь', coords: [44.616, 33.525] },
  { patterns: ['керч'], label: 'Керч', oblast: 'Автономна Республіка Крим', coords: [45.356, 36.467] },
  { patterns: ['феодос', 'чауд'], label: 'Феодосія / мис Чауда', oblast: 'Автономна Республіка Крим', coords: [45.031, 35.382] },
  { patterns: ['євпатор'], label: 'Євпаторія', oblast: 'Автономна Республіка Крим', coords: [45.191, 33.367] },
  { patterns: ['ялта', 'ялті', 'ялти'], label: 'Ялта', oblast: 'Автономна Республіка Крим', coords: [44.495, 34.166] },
  { patterns: ['алушт'], label: 'Алушта', oblast: 'Автономна Республіка Крим', coords: [44.676, 34.410] },
  { patterns: ['м. саки', 'на саки', 'сакськ', 'аеродром сак'], label: 'Саки', oblast: 'Автономна Республіка Крим', coords: [45.134, 33.577] },
  { patterns: ['гвардійськ'], label: 'Гвардійське', oblast: 'Автономна Республіка Крим', coords: [45.119, 34.018] },
  { patterns: ['сімферопол'], label: 'Сімферополь', oblast: 'Автономна Республіка Крим', coords: [44.952, 34.102] },
  { patterns: ['крим', 'чорне мор', 'чорного мор', 'чорному мор', 'акватор', 'азовськ'], label: 'Крим / Південь', oblast: 'Автономна Республіка Крим', coords: [45.85, 33.40] },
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
  { patterns: ['білорус', 'беларус'], label: 'Білорусь', oblast: 'Білорусь', coords: [52.1, 29.5] }
];

const REGION_CHAT_FEEDS_CF = {
  'Дніпропетровська область': [
    { handle: 'timofii_kucher', label: '@timofii_kucher' },
    { handle: 'zliyEkran', label: '@zliyEkran' },
    { handle: 'dnipro_alerts', label: '@dnipro_alerts' }
  ],
  'м. Київ': [
    { handle: 'kyiv_alerts', label: '@kyiv_alerts' },
    { handle: 'kpszsu', label: '@kpszsu' }
  ],
  'Київська область': [
    { handle: 'kyiv_alerts', label: '@kyiv_alerts' },
    { handle: 'kpszsu', label: '@kpszsu' }
  ],
  'Одеська область': [
    { handle: 'odesa_alerts', label: '@odesa_alerts' },
    { handle: 'vanek_nikolaev', label: '@vanek_nikolaev' }
  ],
  'Миколаївська область': [
    { handle: 'vanek_nikolaev', label: '@vanek_nikolaev' },
    { handle: 'kpszsu', label: '@kpszsu' }
  ],
  'Херсонська область': [
    { handle: 'vanek_nikolaev', label: '@vanek_nikolaev' },
    { handle: 'kpszsu', label: '@kpszsu' }
  ],
  'Сумська область': [
    { handle: 'sumy_alerts', label: '@sumy_alerts' },
    { handle: 'kpszsu', label: '@kpszsu' }
  ],
  'Львівська область': [
    { handle: 'lviv_alerts', label: '@lviv_alerts' },
    { handle: 'kpszsu', label: '@kpszsu' }
  ],
  'Полтавська область': [
    { handle: 'poltava_radar', label: '@poltava_radar' },
    { handle: 'ppopoltavanightfighters', label: '@ppopoltavanightfighters' },
    { handle: 'poltavskaoda', label: '@poltavskaoda' },
    { handle: 'kgua_news', label: '@kgua_news' },
    { handle: 'kpszsu', label: '@kpszsu' }
  ]
};

const DEFAULT_CHAT_FEEDS_CF = [
  { handle: 'kpszsu', label: '@kpszsu' },
  { handle: 'tlknewsua', label: '@tlknewsua' }
];

async function fetchLiveAirAlerts() {
  const now = Date.now();
  if (cachedAirAlerts && (now - lastAirAlertsFetch < 15000)) {
    return cachedAirAlerts;
  }
  try {
    const res = await fetch('https://vadimklimenko.com/map/statuses.json', {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      }
    });
    if (res.ok) {
      const parsed = await res.json();
      if (parsed && parsed.states) {
        cachedAirAlerts = parsed;
        lastAirAlertsFetch = now;
        return cachedAirAlerts;
      }
    }
  } catch (e) {
    console.error('Air alerts fetch error:', e);
  }
  return cachedAirAlerts;
}

async function fetchLiveDtekMirror() {
  const now = Date.now();
  if (cachedDtekMirror && (now - lastDtekMirrorFetch < 60000)) {
    return cachedDtekMirror;
  }
  try {
    const res = await fetch('https://raw.githubusercontent.com/Baskerville42/outage-data-ua/main/data/dnipro.json', {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      }
    });
    if (res.ok) {
      cachedDtekMirror = await res.json();
      lastDtekMirrorFetch = now;
      return cachedDtekMirror;
    }
  } catch (e) {
    console.error('DTEK mirror fetch error:', e);
  }
  return cachedDtekMirror;
}

function mapDtekHourStatus(val) {
  if (!val) return 'on';
  const v = String(val).toLowerCase();
  if (v === 'yes') return 'on';
  if (v === 'no') return 'off';
  if (v === 'first') return 'off-first';
  if (v === 'second') return 'off-second';
  if (['maybe', 'mfirst', 'msecond', 'probable'].includes(v)) return 'maybe';
  return 'on';
}

async function checkEmergencyStatus() {
  const now = Date.now();
  if (cachedEmergencyStatus !== null && (now - lastEmergencyCheck < 180000)) {
    return cachedEmergencyStatus;
  }

  let isEmergency = false;
  let emergencyReason = '';
  let emergencyPostTime = null;
  let yasnoAuthoritative = false;

  // 1. Офіційний API статус YASNO/ДТЕК (актуальний статус у реальному часі)
  try {
    const yasno = await fetchLiveYasno();
    const sampleGroup = yasno
      ? (yasno['1.1'] || yasno['5.1'] || yasno['17.1'] || Object.values(yasno).find(v => v && v.today))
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
          const blocks = html.split('tgme_widget_message_wrap').slice(-30).reverse();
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

async function fetchLiveYasno() {
  const now = Date.now();
  if (cachedYasno && (now - lastYasnoFetch < 60000)) {
    return cachedYasno;
  }
  try {
    const res = await fetch('https://app.yasno.ua/api/blackout-service/public/shutdowns/regions/3/dsos/301/planned-outages', {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      }
    });
    if (res.ok) {
      cachedYasno = await res.json();
      lastYasnoFetch = now;
      return cachedYasno;
    }
  } catch (e) {
    console.error('YASNO fetch error:', e);
  }
  return cachedYasno;
}

const toKyivDateStr = (d) => d.toLocaleDateString('en-CA', { timeZone: 'Europe/Kyiv' });

const DTEK_STALE_THRESHOLD_MIN = 90;

function computeDataFreshness(isoStr) {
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

function parseDtekMirrorDay(normSubgroup, dateStr, dtekMirror) {
  if (!dtekMirror || !dtekMirror.fact || !dtekMirror.fact.data) return null;
  const gpvKey = `GPV${normSubgroup}`;
  let matchedFactSlots = null;
  for (const [timestampStr, gpvObj] of Object.entries(dtekMirror.fact.data)) {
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
  const updatedIso = dtekMirror.lastUpdated || null;
  const updatedTime = updatedIso
    ? new Date(updatedIso).toLocaleTimeString('uk-UA', { timeZone: 'Europe/Kyiv', hour: '2-digit', minute: '2-digit' })
    : '—';
  return { source: 'dtek_mirror', hours, hasAnyOutages, status: hasAnyOutages ? 'Active' : 'NoOutages', updatedIso, updatedTime };
}

function parseYasnoDay(normSubgroup, dateStr, isTomorrow, yasnoData) {
  const groupData = yasnoData ? yasnoData[normSubgroup] : null;
  const dayObj = groupData ? (isTomorrow ? groupData.tomorrow : groupData.today) : null;
  if (!dayObj) return null;
  const isWaiting = dayObj.status === 'WaitingForSchedule';
  const isNoOutages = dayObj.status === 'NoOutages';
  const slots = Array.isArray(dayObj.slots) ? dayObj.slots : [];
  const getHalfStatus = (min) => {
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
  const updatedIso = groupData.updatedOn || null;
  const updatedTime = updatedIso
    ? new Date(updatedIso).toLocaleTimeString('uk-UA', { timeZone: 'Europe/Kyiv', hour: '2-digit', minute: '2-digit' })
    : 'Сьогодні';
  return { source: 'yasno_api', hours, hasAnyOutages, status: normStatus, updatedIso, updatedTime, isWaiting };
}

function pickNewerDay(a, b) {
  const ta = a.updatedIso ? Date.parse(a.updatedIso) : 0;
  const tb = b.updatedIso ? Date.parse(b.updatedIso) : 0;
  if (Number.isFinite(tb) && tb >= (Number.isFinite(ta) ? ta : 0)) return b;
  return a;
}

function summarizeDtekTodayOutages(yasnoData, dtekMirror) {
  const activeGroups = getActiveSubgroups(yasnoData, dtekMirror);
  const todayStr = toKyivDateStr(new Date());
  let dtekAvail = 0;
  let yasnoAvail = 0;
  let affectedCount = 0;
  let dtekUpdatedAt = null;
  let yasnoUpdatedAt = null;
  const mismatchGroups = [];

  for (const sub of activeGroups) {
    const dDay = parseDtekMirrorDay(sub, todayStr, dtekMirror);
    const yDay = parseYasnoDay(sub, todayStr, false, yasnoData);
    if (dDay) { dtekAvail += 1; if (!dtekUpdatedAt && dDay.updatedIso) dtekUpdatedAt = dDay.updatedIso; }
    if (yDay && !yDay.isWaiting) { yasnoAvail += 1; if (!yasnoUpdatedAt && yDay.updatedIso) yasnoUpdatedAt = yDay.updatedIso; }

    let chosen = null;
    if (dDay && yDay && !yDay.isWaiting) {
      const match = dDay.hours.every((h, i) => h.status === yDay.hours[i].status);
      if (!match) mismatchGroups.push(sub);
      chosen = pickNewerDay(dDay, yDay);
    } else {
      chosen = dDay || (yDay && !yDay.isWaiting ? yDay : null);
    }
    if (chosen && chosen.hasAnyOutages) affectedCount += 1;
  }

  const sourcesAvailable = [];
  if (dtekAvail > 0) sourcesAvailable.push('dtek_mirror');
  if (yasnoAvail > 0) sourcesAvailable.push('yasno_api');
  const hasSchedule = sourcesAvailable.length > 0;

  let verificationStatus = 'unavailable';
  if (sourcesAvailable.length === 2) {
    verificationStatus = mismatchGroups.length === 0 ? 'verified' : 'mismatch';
  } else if (sourcesAvailable.length === 1) {
    verificationStatus = 'single_source';
  }

  let newestIso = null;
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

function parseDaySchedule(group, isTomorrow, yasnoData, dtekMirror) {
  const activeGroups = getActiveSubgroups(yasnoData, dtekMirror);
  const normSubgroup = activeGroups.includes(group) ? group : (activeGroups[0] || '1.1');
  const todayStr = toKyivDateStr(new Date());
  const tomorrowStr = toKyivDateStr(new Date(Date.now() + 86400000));
  const dateStr = isTomorrow ? tomorrowStr : todayStr;

  const dDay = !isTomorrow ? parseDtekMirrorDay(normSubgroup, dateStr, dtekMirror) : null;
  const yDay = parseYasnoDay(normSubgroup, dateStr, isTomorrow, yasnoData);

  if (dDay && yDay && !yDay.isWaiting) {
    const match = dDay.hours.every((h, i) => h.status === yDay.hours[i].status);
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

function formatKyivDateTime(isoStr) {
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
  const get = (type) => (parts.find(p => p.type === type) || {}).value || '';
  return `${get('hour')}:${get('minute')} ${get('day')}.${get('month')}.${get('year')}`;
}

function computeEstimatedRestore(startIso, yasnoGroup) {
  const now = new Date();
  const nowMs = now.getTime();
  let restoreMs = null;

  if (yasnoGroup && yasnoGroup.today && Array.isArray(yasnoGroup.today.slots)) {
    const parts = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Europe/Kyiv',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    }).formatToParts(now);
    const h = parseInt((parts.find(p => p.type === 'hour') || {}).value || '0', 10) % 24;
    const m = parseInt((parts.find(p => p.type === 'minute') || {}).value || '0', 10);
    const curMin = h * 60 + m;

    const activeSlot = yasnoGroup.today.slots.find(s => curMin >= s.start && curMin < s.end);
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

function normalizeSearchText(str) {
  return (str || '').toLowerCase()
    .replace(/[иіыеєэї]/g, 'i')
    .replace(/[ґг]/g, 'g')
    .replace(/[ьъ'"`’]/g, '')
    .replace(/[^a-zа-я0-9]/gi, '');
}

export async function onRequest(context) {
  const { request, env } = context;
  const url = new URL(request.url);
  const pathname = url.pathname;

  const sheetsUrl = (env && env.SHEETS_WEBHOOK_URL ? String(env.SHEETS_WEBHOOK_URL) : '').trim();
  const leadsSheetsUrl = (env && (env.LEADS_SHEETS_WEBHOOK_URL || env.SHEETS_WEBHOOK_URL) ? String(env.LEADS_SHEETS_WEBHOOK_URL || env.SHEETS_WEBHOOK_URL) : '').trim();
  const sheetsSecret = (env && env.SHEETS_SECRET ? String(env.SHEETS_SECRET) : '').trim();
  const tgBotToken = (env && env.TELEGRAM_BOT_TOKEN ? String(env.TELEGRAM_BOT_TOKEN) : '').trim();
  const tgBotUsername = (env && env.TELEGRAM_BOT_USERNAME ? String(env.TELEGRAM_BOT_USERNAME) : '').trim().replace(/^@/, '');
  const tgAdminChatId = (env && env.TELEGRAM_ADMIN_CHAT_ID ? String(env.TELEGRAM_ADMIN_CHAT_ID) : '').trim();
  const d1Db = env && env.DB ? env.DB : null;
  const fetchSheetsRaw = async (params) => {
    const targetUrl = params && params.type === 'check_verified_lead' ? leadsSheetsUrl : sheetsUrl;
    if (!targetUrl || !sheetsSecret) return null;
    try {
      const qs = new URLSearchParams({ ...params, token: sheetsSecret }).toString();
      const res = await fetch(`${targetUrl}?${qs}`, { signal: AbortSignal.timeout(8000) });
      if (!res.ok) return null;
      return await res.json();
    } catch { return null; }
  };
  const syncSheetsRaw = async (payload) => {
    const isLeadOrMail = payload && (payload.type === 'send_email_code' || payload.type === 'lead');
    const targetUrl = isLeadOrMail ? leadsSheetsUrl : sheetsUrl;
    if (!targetUrl) return null;
    try {
      const res = await fetch(targetUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(sheetsSecret ? { ...payload, token: sheetsSecret } : payload),
        signal: AbortSignal.timeout(payload && payload.attachment ? 15000 : 8000),
      });
      if (!res.ok) return null;
      const text = await res.text();
      try {
        return JSON.parse(text);
      } catch {
        return null;
      }
    } catch { return null; }
  };
  const fetchFromGoogleSheetsCF = async (params) => {
    const type = (params && params.type) || 'threats';
    if (d1Db) {
      try {
        await ensureD1Schema(d1Db);
        if (type === 'check_verified_lead') {
          const target = String((params && params.contact) || '').trim().toLowerCase();
          if (target) {
            const hit = await d1Db.prepare('SELECT 1 FROM leads WHERE lower(contact) = ? AND verified = 1 LIMIT 1').bind(target).first();
            if (hit) return { success: true, verified: true };
          }
          const fallback = await fetchSheetsRaw(params);
          if (fallback && fallback.verified && target) {
            context.waitUntil(
              d1Db.prepare('INSERT INTO leads (created_at, name, contact, contact_type, verified, service, attachment_name) VALUES (?, ?, ?, ?, 1, ?, ?)')
                .bind(new Date().toISOString(), '', target, 'migrated', 'migrated', '').run().catch(() => {})
            );
          }
          return fallback || { success: true, verified: false };
        }
        if (type === 'outage') {
          const targetDate = String((params && params.date) || '');
          const row = await d1Db.prepare('SELECT date, count, sig, updated_at FROM outage_changes WHERE date = ?').bind(targetDate).first();
          if (row) {
            return { success: true, date: row.date, count: Number(row.count) || 0, sig: String(row.sig || ''), updatedAt: String(row.updated_at || '') };
          }
          const fallback = await fetchSheetsRaw(params);
          if (fallback && fallback.success && (Number(fallback.count) > 0 || fallback.sig)) {
            context.waitUntil(
              d1Db.prepare('INSERT INTO outage_changes (date, count, sig, updated_at) VALUES (?, ?, ?, ?) ON CONFLICT(date) DO UPDATE SET count = excluded.count, sig = excluded.sig, updated_at = excluded.updated_at')
                .bind(targetDate, Number(fallback.count) || 0, String(fallback.sig || ''), String(fallback.updatedAt || new Date().toISOString())).run().catch(() => {})
            );
          }
          return fallback || { success: true, date: targetDate, count: 0, sig: '' };
        }
        if (params && params.action === 'dates') {
          const res = await d1Db.prepare('SELECT date FROM threats_daily ORDER BY date DESC').all();
          const d1Dates = (res && res.results ? res.results : []).map((r) => r.date).filter(Boolean);
          if (d1Dates.length > 0) return { success: true, dates: d1Dates };
          return await fetchSheetsRaw(params);
        }
        if (params && params.from && params.to) {
          const res = await d1Db.prepare('SELECT date, total, shot_down, counts_json, hourly_json, by_oblast_json FROM threats_daily WHERE date >= ? AND date <= ? ORDER BY date ASC')
            .bind(String(params.from), String(params.to)).all();
          const d1Rows = (res && res.results ? res.results : []).map((r) => ({
            date: r.date,
            total: Number(r.total) || 0,
            shotDown: Number(r.shot_down) || 0,
            counts: JSON.parse(r.counts_json || '{}'),
            hourly: JSON.parse(r.hourly_json || '{}'),
            byOblast: JSON.parse(r.by_oblast_json || '{}'),
          }));
          if (d1Rows.length > 0) return { success: true, rows: d1Rows };
          const fallback = await fetchSheetsRaw(params);
          if (fallback && fallback.success && Array.isArray(fallback.rows) && fallback.rows.length > 0) {
            const nowIso = new Date().toISOString();
            context.waitUntil(
              d1Db.batch(fallback.rows.map((r) =>
                d1Db.prepare('INSERT INTO threats_daily (date, total, shot_down, counts_json, hourly_json, by_oblast_json, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?) ON CONFLICT(date) DO NOTHING')
                  .bind(String(r.date), Number(r.total) || 0, Number(r.shotDown) || 0, JSON.stringify(r.counts || {}), JSON.stringify(r.hourly || {}), JSON.stringify(r.byOblast || {}), nowIso)
              )).catch(() => {})
            );
          }
          return fallback;
        }
        const targetDate = String((params && params.date) || '');
        if (targetDate) {
          const row = await d1Db.prepare('SELECT date, total, shot_down, counts_json, hourly_json, by_oblast_json FROM threats_daily WHERE date = ?').bind(targetDate).first();
          if (row) {
            return {
              success: true,
              data: {
                date: row.date,
                total: Number(row.total) || 0,
                shotDown: Number(row.shot_down) || 0,
                counts: JSON.parse(row.counts_json || '{}'),
                hourly: JSON.parse(row.hourly_json || '{}'),
                byOblast: JSON.parse(row.by_oblast_json || '{}'),
              },
            };
          }
          const fallback = await fetchSheetsRaw(params);
          if (fallback && fallback.success && fallback.data) {
            const d = fallback.data;
            context.waitUntil(
              d1Db.prepare('INSERT INTO threats_daily (date, total, shot_down, counts_json, hourly_json, by_oblast_json, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?) ON CONFLICT(date) DO NOTHING')
                .bind(String(d.date || targetDate), Number(d.total) || 0, Number(d.shotDown) || 0, JSON.stringify(d.counts || {}), JSON.stringify(d.hourly || {}), JSON.stringify(d.byOblast || {}), new Date().toISOString())
                .run().catch(() => {})
            );
          }
          return fallback;
        }
      } catch (e) {
        console.warn('D1 read fallback:', e && e.message);
      }
    }
    return await fetchSheetsRaw(params);
  };
  const syncToGoogleSheetsCF = async (payload) => {
    const type = (payload && payload.type) || 'threats';
    if (type === 'send_email_code') {
      return await syncSheetsRaw(payload);
    }
    const nowIso = new Date().toISOString();
    if (d1Db) {
      try {
        await ensureD1Schema(d1Db);
        if (type === 'lead') {
          await d1Db.prepare('INSERT INTO leads (created_at, name, contact, contact_type, verified, service, attachment_name) VALUES (?, ?, ?, ?, ?, ?, ?)')
            .bind(
              nowIso,
              String(payload.name || ''),
              String(payload.contact || '').trim().toLowerCase(),
              String(payload.contactType || ''),
              payload.verified ? 1 : 0,
              String(payload.service || ''),
              String((payload.attachment && payload.attachment.name) || '')
            ).run();
          // Keep Google Apps Script for email notification & Drive attachment upload
          const mailRes = await syncSheetsRaw(payload);
          return mailRes || { success: true, inserted: true };
        }
        if (type === 'outage') {
          await d1Db.prepare('INSERT INTO outage_changes (date, count, sig, updated_at) VALUES (?, ?, ?, ?) ON CONFLICT(date) DO UPDATE SET count = excluded.count, sig = excluded.sig, updated_at = excluded.updated_at')
            .bind(String(payload.date || ''), Number(payload.count) || 0, String(payload.sig || ''), nowIso).run();
          return { success: true, updated: true };
        }
        await d1Db.prepare("INSERT INTO threats_daily (date, total, shot_down, counts_json, hourly_json, by_oblast_json, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?) ON CONFLICT(date) DO UPDATE SET total = excluded.total, shot_down = excluded.shot_down, counts_json = excluded.counts_json, hourly_json = excluded.hourly_json, by_oblast_json = CASE WHEN excluded.by_oblast_json != '{}' THEN excluded.by_oblast_json ELSE threats_daily.by_oblast_json END, updated_at = excluded.updated_at")
          .bind(
            String(payload.date || ''),
            Number(payload.total) || 0,
            Number(payload.shotDown) || 0,
            JSON.stringify(payload.counts || {}),
            JSON.stringify(payload.hourly || {}),
            JSON.stringify(payload.byOblast || {}),
            nowIso
          ).run();
        return { success: true, updated: true };
      } catch (e) {
        console.warn('D1 write fallback:', e && e.message);
      }
    }
    return await syncSheetsRaw(payload);
  };

  const originHdr = request.headers.get('origin') || '';
  const refererHdr = request.headers.get('referer') || '';
  const secFetchSite = (request.headers.get('sec-fetch-site') || '').toLowerCase();
  const uaHdr = request.headers.get('user-agent') || '';
  const isLocalHost = url.hostname === 'localhost' || url.hostname === '127.0.0.1';
  const isAllowedOriginUrl = (raw) => {
    if (!raw) return false;
    try {
      const h = new URL(raw).hostname.toLowerCase();
      return h === 'kraydigital.com'
        || h === 'www.kraydigital.com'
        || h === 'kray-digital.pages.dev'
        || h.endsWith('.kray-digital.pages.dev')
        || h === 'localhost'
        || h === '127.0.0.1';
    } catch {
      return false;
    }
  };
  const isPublicEmbedPing = pathname === '/api/embed-ping';
  const isPublicShortRedirect = pathname.startsWith('/api/shorten/') && request.method === 'GET';
  const isPublicApi = isPublicEmbedPing || isPublicShortRedirect;
  const allowOrigin = isPublicEmbedPing
    ? '*'
    : (isAllowedOriginUrl(originHdr) ? originHdr : 'https://kraydigital.com');

  const corsHeaders = {
    'Access-Control-Allow-Origin': allowOrigin,
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Content-Type': 'application/json; charset=utf-8',
    ...(isPublicEmbedPing ? {} : { 'Vary': 'Origin' })
  };

  if (request.method === 'OPTIONS') {
    if (!isPublicEmbedPing && originHdr && !isAllowedOriginUrl(originHdr)) {
      return new Response(null, { status: 403, headers: { 'Cache-Control': 'no-store' } });
    }
    return new Response(null, { status: 204, headers: corsHeaders });
  }

  // Anti-scraping guard: protect private /api/* endpoints without affecting HTML SEO or /m.js embeds
  if (!isLocalHost && !isPublicApi) {
    const isExplicitScraperUa = /(python-requests|python-urllib|scrapy|aiohttp|httpx\/|go-http-client|wget\/|curl\/|libwww-perl|mechanize|java\/|node-fetch|axios\/|postmanruntime|insomnia\/|colly|pyspider|phantomjs|slimerjs)/i.test(uaHdr);
    const hasValidOrigin = secFetchSite === 'same-origin'
      || isAllowedOriginUrl(originHdr)
      || isAllowedOriginUrl(refererHdr);
    if (isExplicitScraperUa || !uaHdr.trim() || !hasValidOrigin) {
      return new Response(JSON.stringify({ success: false, error: 'forbidden' }), {
        status: 403,
        headers: {
          ...corsHeaders,
          'X-Robots-Tag': 'noindex, nofollow, noarchive, nosnippet',
          'Cache-Control': 'private, no-store'
        }
      });
    }

    const clientIp = (request.headers.get('cf-connecting-ip') || request.headers.get('x-forwarded-for') || 'unknown').split(',')[0].trim();
    globalThis.__krayRateLimit = globalThis.__krayRateLimit || new Map();
    const rlMap = globalThis.__krayRateLimit;
    const nowRl = Date.now();
    if (rlMap.size > 4000) {
      for (const [k, v] of rlMap.entries()) {
        if (nowRl - v.ts > 60000) rlMap.delete(k);
      }
    }
    const isHeavyApi = pathname.endsWith('/site-audit')
      || pathname === '/api/shorten'
      || pathname.endsWith('/verify/start')
      || pathname.endsWith('/auth/email/start')
      || pathname.endsWith('/auth/telegram/start')
      || pathname.endsWith('/leads/quick');
    const rlBucket = isHeavyApi ? `h:${clientIp}` : `g:${clientIp}`;
    const rlLimit = isHeavyApi ? 12 : 120;
    const rlRec = rlMap.get(rlBucket);
    if (!rlRec || nowRl - rlRec.ts > 60000) {
      rlMap.set(rlBucket, { ts: nowRl, count: 1 });
    } else {
      rlRec.count += 1;
      if (rlRec.count > rlLimit) {
        return new Response(JSON.stringify({ success: false, error: 'rate_limited' }), {
          status: 429,
          headers: {
            ...corsHeaders,
            'Retry-After': '60',
            'X-Robots-Tag': 'noindex, nofollow, noarchive, nosnippet',
            'Cache-Control': 'private, no-store'
          }
        });
      }
    }
  }

  if (pathname.endsWith('/providers')) {
    return new Response(JSON.stringify({
      success: true,
      providers: PROVIDERS,
      liveSyncStatus: 'Активно (ДТЕК Дніпро / YASNO Live)'
    }), { headers: corsHeaders });
  }

  if (pathname.endsWith('/status')) {
    const [yasno, dtekMirror, emerg] = await Promise.all([
      fetchLiveYasno(),
      fetchLiveDtekMirror(),
      checkEmergencyStatus()
    ]);

    // Перевіряємо фактичний розклад по ВСІХ підгрупах (не лише 5.1):
    const dtekSummary = summarizeDtekTodayOutages(yasno, dtekMirror);
    const dtekHasOutages = dtekSummary.hasAnyOutages;
    const isEmergency = emerg.isEmergency || (url.searchParams.get('mode') === 'emergency');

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

    const reqGroup = url.searchParams.get('group') || '5.1';
    const yasnoGroup = yasno && yasno[reqGroup] ? yasno[reqGroup] : (yasno ? yasno['5.1'] : null);
    const updatedIso = dtekSummary.dataUpdatedAt || (dtekMirror && dtekMirror.lastUpdated) || (yasnoGroup && yasnoGroup.updatedOn) || null;
    const fresh = { dataUpdatedAt: dtekSummary.dataUpdatedAt, dataAgeMinutes: dtekSummary.dataAgeMinutes, isDataStale: dtekSummary.isDataStale };
    const updateTime = updatedIso
      ? new Date(updatedIso).toLocaleTimeString('uk-UA', { timeZone: 'Europe/Kyiv', hour: '2-digit', minute: '2-digit' })
      : '—';

    const startIso = (emerg && emerg.startedAt) || emergencyStartedAt || (yasnoGroup && yasnoGroup.updatedOn) || (dtekMirror && dtekMirror.lastUpdated);
    const todayEmergStr = toKyivDateStr(new Date());
    if (!globalThis.__emergHistToday || globalThis.__emergHistToday.date !== todayEmergStr) {
      globalThis.__emergHistToday = { date: todayEmergStr, hours: [] };
      if (typeof caches !== 'undefined' && caches.default) {
        try {
          const hit = await caches.default.match(`https://internal.kray-digital.cache/emerg-hours-${todayEmergStr}`);
          if (hit) {
            const saved = await hit.json();
            if (saved && saved.date === todayEmergStr && Array.isArray(saved.hours)) {
              globalThis.__emergHistToday = saved;
            }
          }
        } catch {}
      }
    }
    if (isEmergency) {
      const nowHour = Math.min(23, Math.max(0, Number(new Date().toLocaleString('en-GB', { timeZone: 'Europe/Kyiv', hour: '2-digit', hour12: false })) || 0));
      let startHour = nowHour;
      if (startIso) {
        const startMs = Date.parse(startIso);
        if (Number.isFinite(startMs)) {
          const startDateStr = toKyivDateStr(new Date(startMs));
          if (startDateStr < todayEmergStr) startHour = 0;
          else if (startDateStr === todayEmergStr) {
            const sh = Number(new Date(startMs).toLocaleString('en-GB', { timeZone: 'Europe/Kyiv', hour: '2-digit', hour12: false }));
            if (Number.isFinite(sh)) startHour = Math.min(nowHour, Math.max(0, sh));
          }
        }
      }
      let emergChanged = false;
      for (let h = startHour; h <= nowHour; h++) {
        if (!globalThis.__emergHistToday.hours.includes(h)) {
          globalThis.__emergHistToday.hours.push(h);
          emergChanged = true;
        }
      }
      if (emergChanged) {
        globalThis.__emergHistToday.hours.sort((a, b) => a - b);
        if (typeof caches !== 'undefined' && caches.default) {
          try {
            await caches.default.put(
              `https://internal.kray-digital.cache/emerg-hours-${todayEmergStr}`,
              new Response(JSON.stringify(globalThis.__emergHistToday), { headers: { 'Content-Type': 'application/json', 'Cache-Control': 'max-age=86400' } })
            );
          } catch {}
        }
      }
    }
    const restoreTimes = isEmergency ? computeEstimatedRestore(startIso, yasnoGroup) : null;

    const emergencyDetails = isEmergency ? {
      reasonUa: 'Екстрені відключення (Аварійне без застосування графіку погодинних відключень)',
      reasonRu: 'Экстренные отключения (Аварийное без применения графика почасовых отключений)',
      reasonEn: 'Emergency shutdowns (Emergency outage without hourly schedule)',
      startTime: formatKyivDateTime(startIso),
      estimatedRestoreUa: restoreTimes.ua,
      estimatedRestoreRu: restoreTimes.ru,
      estimatedRestoreEn: restoreTimes.en,
      updatedAt: formatKyivDateTime(updatedIso)
    } : null;

    return new Response(JSON.stringify({
      success: true,
      mode: mode,
      modeLabel: modeLabel,
      emergencyReason: emerg.reason || 'Аварійні ремонтні роботи ДТЕК',
      emergencyDetails: emergencyDetails,
      emergencyStartedAt: isEmergency ? (startIso || null) : null,
      emergencyEndedAt: emergencyEndedAt,
      emergencyHistoryHours: globalThis.__emergHistToday && globalThis.__emergHistToday.date === todayEmergStr ? globalThis.__emergHistToday.hours : [],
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
    }), { headers: corsHeaders });
  }

  if (pathname.endsWith('/toggle-mode')) {
    return new Response(JSON.stringify({ success: true }), { headers: corsHeaders });
  }

  if (pathname.endsWith('/sync-live')) {
    cachedYasno = null;
    cachedDtekMirror = null;
    await Promise.all([fetchLiveYasno(), fetchLiveDtekMirror()]);
    return new Response(JSON.stringify({ success: true, status: 'Синхронізовано з YASNO/ДТЕК Live', lastSync: new Date().toISOString() }), { headers: corsHeaders });
  }

  if (pathname.endsWith('/schedule')) {
    const group = url.searchParams.get('group') || '5.1';
    const [yasno, dtekMirror] = await Promise.all([
      fetchLiveYasno(),
      fetchLiveDtekMirror()
    ]);

    const activeGroups = getActiveSubgroups(yasno, dtekMirror);
    const todayMatrix = {};
    const tomorrowMatrix = {};

    activeGroups.forEach(sub => {
      todayMatrix[sub] = parseDaySchedule(sub, false, yasno, dtekMirror).hours.map(h => h.status);
      tomorrowMatrix[sub] = parseDaySchedule(sub, true, yasno, dtekMirror).hours.map(h => h.status);
    });

    const todaySched = parseDaySchedule(group, false, yasno, dtekMirror);
    const tomorrowSched = parseDaySchedule(group, true, yasno, dtekMirror);
    const todayStr = toKyivDateStr(new Date());
    const sortedGroups = [...activeGroups].sort((a, b) => Number(a) - Number(b));
    const hasRealMatrixData = sortedGroups.some((sub) => {
      const hrs = todayMatrix[sub];
      return Array.isArray(hrs) && hrs.some((st) => st && st !== 'neutral' && st !== 'unknown');
    });
    const matrixSig = `v2|${JSON.stringify(sortedGroups.map((sub) => [sub, todayMatrix[sub] || []]))}`;
    if (!globalThis.__dailyScheduleTracker || globalThis.__dailyScheduleTracker.date !== todayStr || !String(globalThis.__dailyScheduleTracker.sig || '').startsWith('v2|')) {
      globalThis.__dailyScheduleTracker = { date: todayStr, sig: '', count: 0, lastChangeAt: '' };
    }
    if (typeof caches !== 'undefined' && caches.default) {
      try {
        const hit = await caches.default.match(`https://internal.kray-digital.cache/daily-sched-${todayStr}`);
        if (hit) {
          const saved = await hit.json();
          if (saved && saved.date === todayStr && String(saved.sig || '').startsWith('v2|') && typeof saved.count === 'number') {
            if (saved.count > globalThis.__dailyScheduleTracker.count || (!globalThis.__dailyScheduleTracker.sig && saved.sig)) {
              globalThis.__dailyScheduleTracker = saved;
            }
          }
        }
      } catch {}
    }
    if (!globalThis.__dailyScheduleTracker.sig && (d1Db || sheetsUrl)) {
      const sheetSaved = await fetchFromGoogleSheetsCF({ type: 'outage', date: todayStr });
      if (sheetSaved && sheetSaved.success && sheetSaved.date === todayStr && String(sheetSaved.sig || '').startsWith('v2|')) {
        globalThis.__dailyScheduleTracker = {
          date: todayStr,
          sig: String(sheetSaved.sig || ''),
          count: Number(sheetSaved.count) || 0,
          lastChangeAt: String(sheetSaved.lastChangeAt || ''),
        };
      }
    }
    if (hasRealMatrixData) {
      let schedChanged = false;
      if (!globalThis.__dailyScheduleTracker.sig || !String(globalThis.__dailyScheduleTracker.sig).startsWith('v2|')) {
        globalThis.__dailyScheduleTracker = { date: todayStr, sig: matrixSig, count: 0, lastChangeAt: '' };
        schedChanged = true;
      } else if (globalThis.__dailyScheduleTracker.sig !== matrixSig) {
        globalThis.__dailyScheduleTracker.sig = matrixSig;
        globalThis.__dailyScheduleTracker.count += 1;
        globalThis.__dailyScheduleTracker.lastChangeAt = new Date().toISOString();
        schedChanged = true;
      }
      if (schedChanged) {
        context.waitUntil(syncToGoogleSheetsCF({
          type: 'outage',
          date: todayStr,
          count: globalThis.__dailyScheduleTracker.count,
          sig: globalThis.__dailyScheduleTracker.sig,
          lastChangeAt: globalThis.__dailyScheduleTracker.lastChangeAt || '',
        }));
      }
      if (schedChanged && typeof caches !== 'undefined' && caches.default) {
        try {
          await caches.default.put(
            `https://internal.kray-digital.cache/daily-sched-${todayStr}`,
            new Response(JSON.stringify(globalThis.__dailyScheduleTracker), { headers: { 'Content-Type': 'application/json', 'Cache-Control': 'max-age=86400' } })
          );
        } catch {}
      }
    }

    return new Response(JSON.stringify({
      success: true,
      provider: 'dtek_dnipro',
      group: group,
      groups: activeGroups,
      today: todaySched,
      tomorrow: tomorrowSched,
      todayMatrix: todayMatrix,
      tomorrowMatrix: tomorrowMatrix,
      scheduleChangesToday: globalThis.__dailyScheduleTracker.date === todayStr ? globalThis.__dailyScheduleTracker.count : 0,
      lastScheduleChangeAt: globalThis.__dailyScheduleTracker.date === todayStr ? (globalThis.__dailyScheduleTracker.lastChangeAt || '') : ''
    }), { headers: corsHeaders });
  }

const YASNO_ADDRESS_CACHE = new Map();
const YASNO_CITY_MAP = {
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

async function fetchYasnoAddressJson(targetUrl, ttlMs = 10 * 60 * 1000) {
  const now = Date.now();
  const cached = YASNO_ADDRESS_CACHE.get(targetUrl);
  if (cached && (now - cached.ts < ttlMs)) {
    return cached.data;
  }
  try {
    const res = await fetch(targetUrl, {
      headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' }
    });
    if (!res.ok) return null;
    const parsed = await res.json();
    YASNO_ADDRESS_CACHE.set(targetUrl, { ts: Date.now(), data: parsed });
    return parsed;
  } catch {
    return null;
  }
}

function ruStreetToUa(str) {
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

function buildAddressOutageInfo(assignedGroup, yasno, dtekMirror, emerg) {
  const yasnoGroup = yasno && yasno[assignedGroup] ? yasno[assignedGroup] : null;
  const isGroupEmergency = yasnoGroup && yasnoGroup.today && yasnoGroup.today.status === 'EmergencyShutdowns';
  if (!isGroupEmergency) return null;

  const startIso = (emerg && emerg.startedAt) || emergencyStartedAt || (yasnoGroup && yasnoGroup.updatedOn) || (dtekMirror && dtekMirror.lastUpdated);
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
    noticeRu: 'По данному адресу в данный момент отсутствует электроэнергия. Причина: Экстренные отключения. Графики стабилизационных отключений не действуют!',
    noticeEn: 'Power is currently cut at this address. Reason: Emergency shutdowns. Scheduled outages are suspended!'
  };
}

async function resolveYasnoCity(cityFilter) {
  const key = (cityFilter || '').trim().toLowerCase();
  if (!key || key === 'all') return { id: 6, name: 'м. Дніпро' };
  if (YASNO_CITY_MAP[key]) return YASNO_CITY_MAP[key];

  const cleanCity = cityFilter.replace(/^(м\.|с\.|смт|сел\.?)\s*/i, '').trim();
  const data = await fetchYasnoAddressJson(
    `https://app.yasno.ua/api/blackout-service/public/shutdowns/addresses/v2/cities?regionId=3&dsoId=301&query=${encodeURIComponent(cleanCity)}`
  );
  if (Array.isArray(data) && data.length > 0) {
    const chosen = data.find(c => (c.value || '').toLowerCase().includes(cleanCity.toLowerCase())) || data[0];
    return { id: chosen.id, name: chosen.value };
  }
  return { id: 6, name: 'м. Дніпро' };
}

async function searchYasnoLiveAddresses(rawStreet, cleanedStreet, buildingNumber, cityFilter, localFallbackStreets, yasno, dtekMirror, emerg) {
  const city = await resolveYasnoCity(cityFilter);
  const candidateQueries = [];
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

  let streets = [];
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

  const sortedStreets = [...streets].sort((a, b) => {
    const av = String(a.value || '').toLowerCase();
    const bv = String(b.value || '').toLowerCase();
    const aCorner = av.startsWith('ріг ') ? 1 : 0;
    const bCorner = bv.startsWith('ріг ') ? 1 : 0;
    if (aCorner !== bCorner) return aCorner - bCorner;
    return av.length - bv.length;
  });

  const topStreets = sortedStreets.slice(0, 8);
  const housesByStreet = await Promise.all(
    topStreets.map(async (st) => {
      const hUrl = `https://app.yasno.ua/api/blackout-service/public/shutdowns/addresses/v2/houses?regionId=3&dsoId=301&cityId=${city.id}&streetId=${st.id}&query=${encodeURIComponent(buildingNumber || '')}`;
      const houses = await fetchYasnoAddressJson(hUrl);
      return { street: st, houses: Array.isArray(houses) ? houses : [] };
    })
  );

  const normBld = buildingNumber.trim().toLowerCase();
  const groupTasks = [];

  for (const entry of housesByStreet) {
    if (entry.houses.length === 0) continue;
    if (normBld) {
      const sorted = [...entry.houses].sort((a, b) => {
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
        outage: buildAddressOutageInfo(assignedGroup, yasno, dtekMirror, emerg)
      };
    })
  );

  const filtered = resolved.filter(Boolean);
  return deduplicateAddressResults(filtered);
}

function parseStreetCanonical(streetStr) {
  const s = String(streetStr || '').toLowerCase().replace(/[’'`.,]/g, ' ').replace(/\s+/g, ' ').trim();
  const typeMap = [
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

function deduplicateAddressResults(items) {
  const out = [];
  const seenExact = new Set();
  for (const item of items) {
    if (!item || !item.street) continue;
    const canon = parseStreetCanonical(item.street);
    const cityKey = String(item.city || '').toLowerCase().trim();
    const bldKey = String(item.matchedRange || item.building || '').toLowerCase().trim();
    const exactKey = `${cityKey}|${canon.sortedKey}|${bldKey}`;
    if (seenExact.has(exactKey)) continue;
    const dupSubset = out.some(kept => {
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

  if (pathname.endsWith('/search')) {
    const [yasno, dtekMirror, emerg] = await Promise.all([
      fetchLiveYasno(),
      fetchLiveDtekMirror(),
      checkEmergencyStatus()
    ]);
    const rawStreet = (url.searchParams.get('q') || url.searchParams.get('street') || '').trim();
    const buildingNumber = (url.searchParams.get('building') || '').trim();
    const cityFilter = (url.searchParams.get('city') || '').trim();

    const streetPrefixRegex = /^(вул\.|вулиця|просп\.|проспект|пр-т|пров\.|провулок|бул\.|бульвар|ж\/м|шосе|пл\.|площа|ул\.|улица|пер\.|переулок)\s+/i;
    const cleanedStreet = rawStreet.replace(streetPrefixRegex, '').trim();
    const normQuery = normalizeSearchText(cleanedStreet);
    const queryWords = cleanedStreet.toLowerCase().split(/\s+/).map(normalizeSearchText).filter(w => w.length >= 2);

    let matches = [];

    if (normQuery.length >= 2) {
      const scoredMatches = [];

      for (const item of (streetsData || [])) {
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
        dtekMirror,
        emerg
      );

      if (liveMatches.length > 0) {
        matches = liveMatches;
      } else {
        const activeGroups = getActiveSubgroups(yasno, dtekMirror);
        matches = localTop.map(item => {
        let assignedGroup = item.defaultGroup;
        let matchedBuildingRange = '';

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

        let outageInfo = null;
        const yasnoGroup = yasno && yasno[assignedGroup] ? yasno[assignedGroup] : null;
        const isGroupEmergency = yasnoGroup && yasnoGroup.today && yasnoGroup.today.status === 'EmergencyShutdowns';

        if (isGroupEmergency) {
          const startIso = (emerg && emerg.startedAt) || emergencyStartedAt || (yasnoGroup && yasnoGroup.updatedOn) || (dtekMirror && dtekMirror.lastUpdated);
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

    return new Response(JSON.stringify({ success: true, results: matches.slice(0, 10) }), { headers: corsHeaders });
  }

  if (pathname.endsWith('/address/streets')) {
    const rawStreet = (url.searchParams.get('q') || '').trim();
    const cityFilter = (url.searchParams.get('city') || '').trim();
    if (rawStreet.length < 2) {
      return new Response(JSON.stringify({ success: true, streets: [] }), { headers: corsHeaders });
    }
    const city = await resolveYasnoCity(cityFilter);
    const streetPrefixRegex = /^(вул\.|вулиця|просп\.|проспект|пр-т|пров\.|провулок|бул\.|бульвар|ж\/м|шосе|пл\.|площа|ул\.|улица|пер\.|переулок)\s+/i;
    const cleanedStreet = rawStreet.replace(streetPrefixRegex, '').trim();
    const candidateQueries = [];
    if (cleanedStreet.length >= 2) candidateQueries.push(cleanedStreet);
    if (rawStreet && rawStreet !== cleanedStreet) candidateQueries.push(rawStreet);
    const translit = ruStreetToUa(cleanedStreet);
    if (translit && translit !== cleanedStreet && !candidateQueries.includes(translit)) {
      candidateQueries.push(translit);
    }
    let streets = [];
    for (const q of candidateQueries) {
      const data = await fetchYasnoAddressJson(
        `https://app.yasno.ua/api/blackout-service/public/shutdowns/addresses/v2/streets?regionId=3&dsoId=301&cityId=${city.id}&query=${encodeURIComponent(q)}`
      );
      if (Array.isArray(data) && data.length > 0) {
        streets = data;
        break;
      }
    }
    const sorted = [...streets].sort((a, b) => {
      const av = String(a.value || '').toLowerCase();
      const bv = String(b.value || '').toLowerCase();
      const aCorner = av.startsWith('ріг ') ? 1 : 0;
      const bCorner = bv.startsWith('ріг ') ? 1 : 0;
      if (aCorner !== bCorner) return aCorner - bCorner;
      return av.length - bv.length;
    });
    const mapped = sorted.map(st => ({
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
    return new Response(JSON.stringify({ success: true, streets: deduped }), { headers: corsHeaders });
  }

  if (pathname.endsWith('/address/houses')) {
    const streetId = (url.searchParams.get('streetId') || '').trim();
    const cityIdParam = (url.searchParams.get('cityId') || '').trim();
    const cityFilter = (url.searchParams.get('city') || '').trim();
    const q = (url.searchParams.get('q') || '').trim();
    if (!streetId) {
      return new Response(JSON.stringify({ success: true, houses: [] }), { headers: corsHeaders });
    }
    const cityId = cityIdParam || String((await resolveYasnoCity(cityFilter)).id);
    const data = await fetchYasnoAddressJson(
      `https://app.yasno.ua/api/blackout-service/public/shutdowns/addresses/v2/houses?regionId=3&dsoId=301&cityId=${encodeURIComponent(cityId)}&streetId=${encodeURIComponent(streetId)}&query=${encodeURIComponent(q)}`
    );
    const rawHouses = Array.isArray(data) ? data : [];
    const normQ = q.toLowerCase();
    const sorted = [...rawHouses].sort((a, b) => {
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
    return new Response(JSON.stringify({
      success: true,
      houses: sorted.slice(0, 40).map(h => ({ id: h.id, value: h.value })),
    }), { headers: corsHeaders });
  }

  if (pathname.endsWith('/address/group')) {
    const streetId = (url.searchParams.get('streetId') || '').trim();
    const houseId = (url.searchParams.get('houseId') || '').trim();
    const streetName = (url.searchParams.get('street') || '').trim();
    const houseName = (url.searchParams.get('house') || '').trim();
    const cityIdParam = (url.searchParams.get('cityId') || '').trim();
    const cityFilter = (url.searchParams.get('city') || '').trim();
    if (!streetId || !houseId) {
      return new Response(JSON.stringify({ success: false, error: 'streetId and houseId are required' }), { status: 400, headers: corsHeaders });
    }
    const resolvedCity = await resolveYasnoCity(cityFilter);
    const cityId = cityIdParam || String(resolvedCity.id);
    const cityName = resolvedCity.name || cityFilter || 'м. Дніпро';
    const [yasno, dtekMirror, emerg, grp] = await Promise.all([
      fetchLiveYasno(),
      fetchLiveDtekMirror(),
      checkEmergencyStatus(),
      fetchYasnoAddressJson(
        `https://app.yasno.ua/api/blackout-service/public/shutdowns/addresses/v2/group?regionId=3&dsoId=301&cityId=${encodeURIComponent(cityId)}&streetId=${encodeURIComponent(streetId)}&houseId=${encodeURIComponent(houseId)}`
      ),
    ]);
    if (!grp || grp.group === undefined || grp.subgroup === undefined) {
      return new Response(JSON.stringify({ success: true, result: null }), { headers: corsHeaders });
    }
    const assignedGroup = `${grp.group}.${grp.subgroup}`;
    return new Response(JSON.stringify({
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
        outage: buildAddressOutageInfo(assignedGroup, yasno, dtekMirror, emerg),
      },
    }), { headers: corsHeaders });
  }

  if (pathname.endsWith('/tts-alert')) {
    const rawText = String(url.searchParams.get('text') || '').trim();
    if (!rawText) {
      return new Response(JSON.stringify({ success: false, error: 'Missing text parameter' }), {
        status: 400,
        headers: corsHeaders
      });
    }
    const text = rawText.slice(0, 350);
    const now = Date.now();
    const cached = cachedTtsCF.get(text);
    if (cached && now - cached.ts < 86400000) {
      return new Response(cached.buffer, {
        headers: {
          'Content-Type': 'audio/mpeg',
          'Cache-Control': 'public, max-age=3600',
          'Access-Control-Allow-Origin': allowOrigin,
          'Vary': 'Origin'
        }
      });
    }
    try {
      let audioBytes;
      try {
        audioBytes = await synthesizeEdgeTtsCF(text);
      } catch {
        audioBytes = await synthesizeGoogleTtsCF(text);
      }
      if (!audioBytes || audioBytes.length === 0) {
        return new Response(JSON.stringify({ success: false, error: 'Empty TTS audio' }), {
          status: 502,
          headers: corsHeaders
        });
      }
      if (cachedTtsCF.size >= 80) {
        const firstKey = cachedTtsCF.keys().next().value;
        if (firstKey) cachedTtsCF.delete(firstKey);
      }
      cachedTtsCF.set(text, { buffer: audioBytes, ts: now });
      return new Response(audioBytes, {
        headers: {
          'Content-Type': 'audio/mpeg',
          'Cache-Control': 'public, max-age=3600',
          'Access-Control-Allow-Origin': allowOrigin,
          'Vary': 'Origin'
        }
      });
    } catch {
      return new Response(JSON.stringify({ success: false, error: 'TTS generation failed' }), {
        status: 502,
        headers: corsHeaders
      });
    }
  }

  if (pathname.endsWith('/air-alerts')) {
    const data = await fetchLiveAirAlerts();
    if (!data || !data.states) {
      return new Response(JSON.stringify({ success: false, error: 'Air alerts feed temporarily unavailable' }), {
        status: 503,
        headers: corsHeaders
      });
    }

    const regions = {};
    for (const [rawName, info] of Object.entries(data.states)) {
      const regionName = rawName === 'АР Крим' ? 'Автономна Республіка Крим' : rawName;
      const distEntries = Object.entries(info.districts || {});
      const totalDistricts = distEntries.length;
      const activeDistricts = distEntries.filter(([, dv]) => dv && dv.enabled).map(([dn]) => dn);
      const activeCount = activeDistricts.length;

      const stateEnabled = Boolean(info && info.enabled);
      const allDistrictsActive = totalDistricts > 0 && activeCount === totalDistricts;

      let status = 'green';
      if (stateEnabled || allDistrictsActive || info.alert_level === 'red') {
        status = 'red';
      } else if (activeCount > 0 || info.alert_level === 'yellow') {
        status = 'yellow';
      }

      let enabledAt = null;
      const validIsoCF = (v) => {
        if (!v) return null;
        const s = String(v);
        if (s.startsWith('1970-')) return null;
        const ms = Date.parse(s);
        return Number.isFinite(ms) ? new Date(ms).toISOString() : null;
      };
      const activeDistPairs = distEntries.filter(([, dv]) => dv && dv.enabled);
      if (status === 'red') {
        enabledAt = validIsoCF(info.enabled_at);
      } else if (status === 'yellow') {
        let earliestMs = Infinity;
        for (const [, dv] of activeDistPairs) {
          const iso = validIsoCF(dv && dv.enabled_at);
          if (iso) {
            const ms = Date.parse(iso);
            if (ms < earliestMs) {
              earliestMs = ms;
              enabledAt = iso;
            }
          }
        }
        if (!enabledAt) enabledAt = validIsoCF(info.enabled_at);
      }
      const disabledAt = validIsoCF(info.disabled_at);
      const rawAlertType = info.alert_type || ((activeDistPairs.find(([, dv]) => dv && dv.alert_type) || [])[1]?.alert_type) || null;
      const alertType = rawAlertType ? String(rawAlertType).toUpperCase() : null;

      const changedRaw = (status !== 'green' ? (enabledAt || info.enabled_at) : (disabledAt || info.disabled_at)) || info.enabled_at || info.disabled_at || '';
      const changed = changedRaw ? formatKyivDateTime(changedRaw) : '';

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

    return new Response(JSON.stringify({
      success: true,
      source: 'Ukraine Air Alerts Live (Raion-level)',
      cachedAt: new Date().toISOString(),
      regions
    }), { headers: corsHeaders });
  }

  if (pathname.endsWith('/alert-durations')) {
    const now = Date.now();
    const { dateStr: todayStr, startOfDayUtcMs } = getKyivDayInfoCF(now);
    const fromStr = (url.searchParams.get('from') || '').trim();
    const toStr = (url.searchParams.get('to') || '').trim();
    const dateParam = (url.searchParams.get('date') || '').trim();
    const isRange = /^\d{4}-\d{2}-\d{2}$/.test(fromStr) && /^\d{4}-\d{2}-\d{2}$/.test(toStr);
    const targetFrom = isRange ? fromStr : (/^\d{4}-\d{2}-\d{2}$/.test(dateParam) ? dateParam : todayStr);
    const targetTo = isRange ? toStr : targetFrom;

    let dayRows = [];
    let availableDates = [];
    const buildSeedFromLive = async () => {
      try {
        const live = await fetchLiveAirAlerts();
        if (!live || !live.states) return null;
        const regs = {};
        for (const [rawName, info] of Object.entries(live.states)) {
          const regionName = rawName === 'АР Крим' ? 'Автономна Республіка Крим' : rawName;
          const distEntries = Object.entries(info?.districts || {});
          const activeDistPairs = distEntries.filter(([, dv]) => dv && dv.enabled);
          const allDist = distEntries.length > 0 && activeDistPairs.length === distEntries.length;
          let st = 'green';
          if (info?.enabled || allDist || info?.alert_level === 'red') st = 'red';
          else if (activeDistPairs.length > 0 || info?.alert_level === 'yellow') st = 'yellow';
          let refIso = null;
          if (st === 'red') refIso = info?.enabled_at || null;
          else if (st === 'yellow') {
            let earliest = Infinity;
            for (const [, dv] of activeDistPairs) {
              const ms = dv?.enabled_at ? Date.parse(String(dv.enabled_at)) : NaN;
              if (Number.isFinite(ms) && ms > 0 && ms < earliest) { earliest = ms; refIso = String(dv.enabled_at); }
            }
            if (!refIso) refIso = info?.enabled_at || null;
          } else refIso = info?.disabled_at || null;
          if (refIso && String(refIso).startsWith('1970-')) refIso = null;
          const refMs = refIso ? Date.parse(String(refIso)) : NaN;
          const knownSince = Number.isFinite(refMs) && refMs > 0
            ? Math.max(startOfDayUtcMs, Math.min(now, refMs))
            : (st === 'green' ? startOfDayUtcMs : now);
          const entry = { red: 0, yellow: 0, green: 0, status: st };
          entry[st] = Math.max(0, Math.round((now - knownSince) / 1000));
          regs[regionName] = entry;
        }
        return { date: todayStr, last_sample_ms: now, regions: regs };
      } catch { return null; }
    };

    if (d1Db) {
      try {
        await ensureD1Schema(d1Db);
        if (targetTo >= todayStr && targetFrom <= todayStr) {
          const existing = await d1Db.prepare('SELECT date, last_sample_ms, regions_json FROM alert_durations_daily WHERE date = ?').bind(todayStr).first();
          if (!existing) {
            const seed = await buildSeedFromLive();
            if (seed) {
              await d1Db.prepare('INSERT INTO alert_durations_daily (date, last_sample_ms, regions_json, updated_at) VALUES (?, ?, ?, ?) ON CONFLICT(date) DO NOTHING')
                .bind(todayStr, now, JSON.stringify(seed.regions), new Date(now).toISOString()).run().catch(() => {});
            }
          } else if (now - Number(existing.last_sample_ms || 0) >= 20000) {
            const seed = await buildSeedFromLive();
            if (seed) {
              const prevRegs = JSON.parse(existing.regions_json || '{}');
              const deltaSec = Math.max(0, Math.min(900, Math.round((now - Number(existing.last_sample_ms || now)) / 1000)));
              for (const [rn, info] of Object.entries(seed.regions)) {
                if (!prevRegs[rn]) prevRegs[rn] = info;
                else {
                  prevRegs[rn][info.status] = (Number(prevRegs[rn][info.status]) || 0) + deltaSec;
                  prevRegs[rn].status = info.status;
                }
              }
              await d1Db.prepare('UPDATE alert_durations_daily SET last_sample_ms = ?, regions_json = ?, updated_at = ? WHERE date = ?')
                .bind(now, JSON.stringify(prevRegs), new Date(now).toISOString(), todayStr).run().catch(() => {});
            }
          }
        }
        const datesRes = await d1Db.prepare('SELECT date FROM alert_durations_daily ORDER BY date ASC').all();
        availableDates = (datesRes && datesRes.results ? datesRes.results : []).map((r) => r.date).filter(Boolean);
        const rowsRes = await d1Db.prepare('SELECT date, regions_json FROM alert_durations_daily WHERE date >= ? AND date <= ? ORDER BY date ASC')
          .bind(targetFrom, targetTo).all();
        dayRows = (rowsRes && rowsRes.results ? rowsRes.results : []).map((r) => ({ date: r.date, regions: JSON.parse(r.regions_json || '{}') }));
      } catch { /* fallback below */ }
    } else if (targetTo >= todayStr && targetFrom <= todayStr) {
      const seed = await buildSeedFromLive();
      if (seed) {
        dayRows = [{ date: todayStr, regions: seed.regions }];
        availableDates = [todayStr];
      }
    }

    const totals = { red: 0, yellow: 0, green: 0 };
    const regions = {};
    const days = dayRows.map((d) => {
      const dTot = { red: 0, yellow: 0, green: 0 };
      const dRegs = {};
      for (const [reg, val] of Object.entries(d.regions || {})) {
        if (reg === 'Севастополь' || reg === 'м. Севастополь') continue;
        const r = Math.max(0, Math.round(Number(val?.red) || 0));
        const y = Math.max(0, Math.round(Number(val?.yellow) || 0));
        const g = Math.max(0, Math.round(Number(val?.green) || 0));
        dTot.red += r; dTot.yellow += y; dTot.green += g;
        totals.red += r; totals.yellow += y; totals.green += g;
        dRegs[reg] = { red: r, yellow: y, green: g };
        if (!regions[reg]) regions[reg] = { red: 0, yellow: 0, green: 0 };
        regions[reg].red += r; regions[reg].yellow += y; regions[reg].green += g;
      }
      return { date: d.date, totals: dTot, regions: dRegs };
    });

    return new Response(JSON.stringify({
      success: true,
      mode: isRange ? 'range' : 'day',
      from: targetFrom,
      to: targetTo,
      updatedAt: new Date(now).toISOString(),
      availableDates,
      totals,
      regions,
      days
    }), { headers: corsHeaders });
  }

  if (pathname.endsWith('/alerts-timeline')) {
    const data = await fetchLiveAirAlerts();
    const now = Date.now();
    const cutoffMs = now - 4 * 3600 * 1000;
    const events = [];
    const seenKeys = new Set();
    const pushUnique = (ev) => {
      const ms = Date.parse(ev.at);
      if (!Number.isFinite(ms) || ms < cutoffMs || ms > now + 60000) return;
      const bucket = Math.floor(ms / 60000);
      const key = `${ev.eventType}|${ev.region}|${ev.kind || ''}|${ev.label || ''}|${bucket}`;
      if (seenKeys.has(key)) return;
      seenKeys.add(key);
      events.push(ev);
    };
    if (data && data.states) {
      for (const [rawName, info] of Object.entries(data.states)) {
        const regionName = rawName === 'АР Крим' ? 'Автономна Республіка Крим' : rawName;
        if (info?.enabled && info?.enabled_at && !String(info.enabled_at).startsWith('1970-') && !String(info.enabled_at).startsWith('2022-')) {
          pushUnique({
            id: `st_on_${regionName}_${info.enabled_at}`,
            eventType: 'alert_on',
            region: regionName,
            at: new Date(info.enabled_at).toISOString()
          });
        } else if (!info?.enabled) {
          const activeDists = Object.entries(info?.districts || {}).filter(([, dv]) => dv && dv.enabled);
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
    // Pull last 4h aerial events from @kpszsu even on cold Worker isolates or after 25m active TTL
    try {
      let tlKpszsu = [];
      const tlCache = globalThis.__tlKpszsuCache;
      if (tlCache && now - tlCache.ts < 60000) {
        tlKpszsu = tlCache.items;
      } else {
        const tgResp = await fetch('https://t.me/s/kpszsu', {
          headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' },
          signal: AbortSignal.timeout(3500),
        });
        if (tgResp.ok) {
          const html = await tgResp.text();
          const blocks = html.split('tgme_widget_message_wrap').slice(-25).reverse();
          for (let i = 0; i < blocks.length; i++) {
            const b = blocks[i];
            const tm = b.match(/<time[^>]*datetime="([^"]+)"/i);
            const tx = b.match(/tgme_widget_message_text[^>]*>([\s\S]*?)<\/div>/i);
            if (!tm || !tx) continue;
            const ms = Date.parse(tm[1]);
            if (!Number.isFinite(ms) || ms < cutoffMs) continue;
            const cleanText = decodeHtmlEntitiesCF(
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
            // Match explicit oblast prefix before district substrings (e.g. "Запоріжжя: ... Соколівку" != Дніпро Сокіл)
            const obPrefixes = [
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
            const headPart = lower.slice(0, 40);
            for (const [pfx, ob] of obPrefixes) {
              if (headPart.includes(pfx)) {
                region = ob;
                label = ob;
                break;
              }
            }
            for (const loc of THREAT_LOCATIONS_CF) {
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
          globalThis.__tlKpszsuCache = { ts: now, items: tlKpszsu };
        }
      }
      for (const ev of tlKpszsu) pushUnique(ev);
    } catch {}
    events.sort((a, b) => Date.parse(b.at) - Date.parse(a.at));
    return new Response(JSON.stringify({
      success: true,
      updatedAt: new Date(now).toISOString(),
      events: events.slice(0, 60)
    }), { headers: corsHeaders });
  }

  const getRaionAliasesCF = (raion) => {
    const r = String(raion || '').toLowerCase();
    if (r === 'самарівський' || r === 'новомосковський') return ['самарівський', 'новомосковський'];
    if (r === 'звягельський' || r === 'новоград-волинський') return ['звягельський', 'новоград'];
    return [r];
  };

  const isOblastActiveCF = (alertsData, oblast, raion) => {
    if (!alertsData || !alertsData.states) return true;
    const info = alertsData.states[oblast];
    if (!info) return oblast === 'м. Київ' ? false : true;
    if (info.enabled) return true;
    const districts = info.districts || {};
    if (raion) {
      const aliases = getRaionAliasesCF(raion);
      for (const [dName, dv] of Object.entries(districts)) {
        const dn = dName.toLowerCase();
        if (aliases.some((a) => dn.includes(a))) {
          return Boolean(dv && dv.enabled);
        }
      }
    }
    return Object.values(districts).some((dv) => dv && dv.enabled);
  };

  const findActiveYellowTargetCF = (alertsData, oblast) => {
    if (!alertsData || !alertsData.states) return null;
    const info = alertsData.states[oblast];
    if (!info || info.enabled || !info.districts) return null;
    const activeDistNames = Object.entries(info.districts)
      .filter(([, dv]) => dv && dv.enabled)
      .map(([dName]) => dName.toLowerCase());
    if (!activeDistNames.length) return null;
    for (const loc of THREAT_LOCATIONS_CF) {
      if (loc.oblast !== oblast || !loc.raion) continue;
      const aliases = getRaionAliasesCF(loc.raion);
      if (activeDistNames.some((dn) => aliases.some((a) => dn.includes(a)))) {
        return { label: loc.label, coords: loc.coords };
      }
    }
    return null;
  };

  const detectThreatKindCF = (lower) => {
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
  };

  const parseThreatItemsFromTextCF = ({ cleanText, publishedAt, url: itemUrl, id, sourceHandle, dniproOnly, alertsData, seenKeys, cutoffMs, now, skipAlertFilter }) => {
    const pubMs = Date.parse(publishedAt);
    if (Number.isFinite(pubMs) && pubMs < cutoffMs) return [];

    const fullLower = cleanText.toLowerCase();
    if (fullLower.includes('відбій') && !fullLower.includes('загроза') && !fullLower.includes('бпла') && !fullLower.includes('ракет') && !fullLower.includes('каб') && !fullLower.includes('вибух') && !fullLower.includes('ппо')) return [];
    if (/(?:влучив\s+у|влучила\s+у|вчительк|дистанційни[йм]\s+урок|наслідк[иі]\s+обстріл|подробиц|загинул[аои]|поранен[оі])/i.test(fullLower) && !/(?:курсом|летит|летять|напрям|рух\s+на|у\s+бік|в\s+бік|загроз|пуск)/i.test(fullLower)) return [];

    const postKind = detectThreatKindCF(fullLower);
    if (!postKind) return [];
    const fallbackKind = postKind === 'jet_drone' ? 'drone' : (postKind === 'jet_kab' ? 'kab' : postKind);

    const splitReadyText = cleanText.replace(
      /(?<=[^\s\n])\s+(?=(?:[1-9]\d?\s*-?\s*(?:ая|яя|я|ша|га|тя|та|є|е)?\s+групп?[а-яіїєґ]*|(?:перш[а-яіїєґ]*|перв[а-яіїєґ]*|друг[а-яіїєґ]*|втор[а-яіїєґ]*|трет[а-яіїєґ]*|четверт[а-яіїєґ]*|п['’]?ят[а-яіїєґ]*)\s+групп?[а-яіїєґ]*)(?:\s|$))/gi,
      '\n'
    );
    const segments = splitReadyText
      .split(/\n+|(?=[•▪️⚡🚀🛸💣💥🛡️])/)
      .map((s) => s.trim())
      .filter((s) => s.length >= 6);
    const lines = segments.length > 0 ? segments : [cleanText];
    const results = [];

    const THREAT_TTL_MS = {
      ballistic: 10 * 60 * 1000,
      kab: 10 * 60 * 1000,
      jet_kab: 10 * 60 * 1000,
      explosion: 12 * 60 * 1000,
      ppo: 12 * 60 * 1000,
      missile: 20 * 60 * 1000,
      banderol: 20 * 60 * 1000,
      drone: 35 * 60 * 1000,
      jet_drone: 35 * 60 * 1000,
      recon: 35 * 60 * 1000,
    };

    lines.forEach((seg, segIdx) => {
      const lower = seg.toLowerCase();
      if (lower.includes('відбій') && !lower.includes('загроза') && !lower.includes('бпла') && !lower.includes('ракет') && !lower.includes('каб') && !lower.includes('вибух') && !lower.includes('ппо')) return;
      const kind = detectThreatKindCF(lower) || fallbackKind;
      if (!skipAlertFilter && Number.isFinite(pubMs) && (now - pubMs) > (THREAT_TTL_MS[kind] || 35 * 60 * 1000)) return;

      const matched = [];
      const maskedLower = lower
        .replace(/дніпропетровщ[а-яіїєґ]*/g, (m) => ' '.repeat(m.length))
        .replace(/дніпропетровськ[а-яіїєґ]*/g, (m) => ' '.repeat(m.length))
        .replace(/харківщ[а-яіїєґ]*/g, (m) => ' '.repeat(m.length))
        .replace(/харківськ[а-яіїєґ]*/g, (m) => ' '.repeat(m.length))
        .replace(/київщ[а-яіїєґ]*/g, (m) => ' '.repeat(m.length))
        .replace(/київськ[а-яіїєґ]*/g, (m) => ' '.repeat(m.length))
        .replace(/житомирщ[а-яіїєґ]*/g, (m) => ' '.repeat(m.length))
        .replace(/житомирськ[а-яіїєґ]*/g, (m) => ' '.repeat(m.length))
        .replace(/полтавщ[а-яіїєґ]*/g, (m) => ' '.repeat(m.length))
        .replace(/полтавськ[а-яіїєґ]*/g, (m) => ' '.repeat(m.length))
        .replace(/чернігівщ[а-яіїєґ]*/g, (m) => ' '.repeat(m.length))
        .replace(/чернігівськ[а-яіїєґ]*/g, (m) => ' '.repeat(m.length))
        .replace(/черкащин[а-яіїєґ]*/g, (m) => ' '.repeat(m.length))
        .replace(/черкаськ[а-яіїєґ]*/g, (m) => ' '.repeat(m.length))
        .replace(/одещин[а-яіїєґ]*/g, (m) => ' '.repeat(m.length))
        .replace(/одеськ[а-яіїєґ]*/g, (m) => ' '.repeat(m.length))
        .replace(/миколаївщ[а-яіїєґ]*/g, (m) => ' '.repeat(m.length))
        .replace(/миколаївськ[а-яіїєґ]*/g, (m) => ' '.repeat(m.length))
        .replace(/херсонщ[а-яіїєґ]*/g, (m) => ' '.repeat(m.length))
        .replace(/херсонськ[а-яіїєґ]*/g, (m) => ' '.repeat(m.length))
        .replace(/кіровоградщ[а-яіїєґ]*/g, (m) => ' '.repeat(m.length))
        .replace(/кіровоградськ[а-яіїєґ]*/g, (m) => ' '.repeat(m.length))
        .replace(/вінниччин[а-яіїєґ]*/g, (m) => ' '.repeat(m.length))
        .replace(/вінницьк[а-яіїєґ]*/g, (m) => ' '.repeat(m.length))
        .replace(/хмельниччин[а-яіїєґ]*/g, (m) => ' '.repeat(m.length))
        .replace(/хмельницьк[а-яіїєґ]*/g, (m) => ' '.repeat(m.length))
        .replace(/рівненщ[а-яіїєґ]*/g, (m) => ' '.repeat(m.length))
        .replace(/рівненськ[а-яіїєґ]*/g, (m) => ' '.repeat(m.length))
        .replace(/тернопільщ[а-яіїєґ]*/g, (m) => ' '.repeat(m.length))
        .replace(/тернопільськ[а-яіїєґ]*/g, (m) => ' '.repeat(m.length))
        .replace(/львівщ[а-яіїєґ]*/g, (m) => ' '.repeat(m.length))
        .replace(/львівськ[а-яіїєґ]*/g, (m) => ' '.repeat(m.length))
        .replace(/запорізьк[а-яіїєґ]*/g, (m) => ' '.repeat(m.length))
        .replace(/запорожск[а-яіїєґ]*/g, (m) => ' '.repeat(m.length))
        .replace(/днепропетровск[а-яіїєґ]*/g, (m) => ' '.repeat(m.length))
        .replace(/полтавск[а-яіїєґ]*/g, (m) => ' '.repeat(m.length))
        .replace(/харьковск[а-яіїєґ]*/g, (m) => ' '.repeat(m.length))
        .replace(/киевск[а-яіїєґ]*/g, (m) => ' '.repeat(m.length))
        .replace(/сумск[а-яіїєґ]*/g, (m) => ' '.repeat(m.length))
        .replace(/черниговск[а-яіїєґ]*/g, (m) => ' '.repeat(m.length))
        .replace(/черкасск[а-яіїєґ]*/g, (m) => ' '.repeat(m.length))
        .replace(/кировоградск[а-яіїєґ]*/g, (m) => ' '.repeat(m.length))
        .replace(/николаевск[а-яіїєґ]*/g, (m) => ' '.repeat(m.length))
        .replace(/одесск[а-яіїєґ]*/g, (m) => ' '.repeat(m.length))
        .replace(/херсонск[а-яіїєґ]*/g, (m) => ' '.repeat(m.length))
        .replace(/винницк[а-яіїєґ]*/g, (m) => ' '.repeat(m.length))
        .replace(/житомирск[а-яіїєґ]*/g, (m) => ' '.repeat(m.length))
        .replace(/хмельницк[а-яіїєґ]*/g, (m) => ' '.repeat(m.length))
        .replace(/ровненск[а-яіїєґ]*/g, (m) => ' '.repeat(m.length))
        .replace(/тернопольск[а-яіїєґ]*/g, (m) => ' '.repeat(m.length))
        .replace(/львовск[а-яіїєґ]*/g, (m) => ' '.repeat(m.length))
        .replace(/волынск[а-яіїєґ]*/g, (m) => ' '.repeat(m.length))
        .replace(/черновицк[а-яіїєґ]*/g, (m) => ' '.repeat(m.length))
        .replace(/сумщ[а-яіїєґ]*/g, (m) => ' '.repeat(m.length))
        .replace(/сумськ[а-яіїєґ]*/g, (m) => ' '.repeat(m.length))
        .replace(/донеччин[а-яіїєґ]*/g, (m) => ' '.repeat(m.length))
        .replace(/донецьк[а-яіїєґ]*/g, (m) => ' '.repeat(m.length))
        .replace(/луганщ[а-яіїєґ]*/g, (m) => ' '.repeat(m.length))
        .replace(/луганськ[а-яіїєґ]*/g, (m) => ' '.repeat(m.length))
        .replace(/івано-франківщ[а-яіїєґ]*/g, (m) => ' '.repeat(m.length))
        .replace(/івано-франківськ[а-яіїєґ]*/g, (m) => ' '.repeat(m.length))
        .replace(/чернівецьк[а-яіїєґ]*/g, (m) => ' '.repeat(m.length))
        .replace(/волинськ[а-яіїєґ]*/g, (m) => ' '.repeat(m.length))
        .replace(/закарпатськ[а-яіїєґ]*/g, (m) => ' '.repeat(m.length))
        .replace(/сімферопольськ[а-яіїєґ]*/g, (m) => ' '.repeat(m.length))
        .replace(/старокостянтинів[а-яіїєґ]*/g, (m) => m.replace('костянтинів', ' '.repeat(11)));
      const MASKED_CITY_LABELS = new Set([
        'Дніпро', 'Харків', 'Київ', 'Житомир', 'Полтава', 'Чернігів', 'Черкаси', 'Одеса',
        'Миколаїв', 'Херсон', 'Вінниця', 'Хмельницький', 'Рівне', 'Тернопіль', 'Львів',
        'Запоріжжя', 'Суми', 'Донецьк', 'Луганськ', 'Івано-Франківськ', 'Чернівці',
        'Костянтинівка', 'Сімферополь',
      ]);
      for (const loc of THREAT_LOCATIONS_CF) {
        const hay = MASKED_CITY_LABELS.has(loc.label) ? maskedLower : lower;
        let bestIdx = -1;
        for (const pat of loc.patterns) {
          let idx = hay.indexOf(pat);
          if (idx !== -1 && (pat === 'анд' || pat === 'на васильків' || pat === 'м. васильків')) {
            while (idx !== -1) {
              const beforeOk = pat !== 'анд' || idx === 0 || !/[а-яіїєґa-z]/i.test(hay[idx - 1]);
              const afterCh = hay[idx + pat.length] || '';
              const afterOk = pat === 'анд' ? (idx + pat.length >= hay.length || !/[а-яіїєґa-z]/i.test(afterCh)) : afterCh !== 'к';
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
      // Disambiguate homonymous towns by oblast hint in text (e.g. Тростянець in Вінниччина vs Сумщина)
      for (const m of matched) {
        if (m.label === 'Тростянець' && /вінниц|віннич/i.test(fullLower)) {
          m.label = 'Тростянець (Вінниччина)';
          m.oblast = 'Вінницька область';
          m.raion = 'Гайсинський';
          m.coords = [48.513, 29.222];
        } else if (m.label === 'Золочів / Липці' && /львівщ|львівськ/i.test(fullLower)) {
          m.label = 'Золочів (Львівщина)';
          m.oblast = 'Львівська область';
          m.raion = 'Золочівський';
          m.coords = [49.806, 24.901];
        }
      }
      matched.sort((a, b) => a.idx - b.idx);

      const GENERIC_OBLAST_LABELS = new Set([
        'Дніпропетровщина', 'Харківщина', 'Київщина', 'Полтавщина', 'Сумщина', 'Чернігівщина',
        'Черкащина', 'Одещина', 'Миколаївщина', 'Херсонщина', 'Кіровоградщина', 'Вінниччина',
        'Житомирщина', 'Хмельниччина', 'Рівненщина', 'Волинь', 'Львівщина', 'Тернопільщина',
        'Прикарпаття', 'Буковина', 'Закарпаття', 'Донеччина', 'Луганщина', 'Крим / Південь',
      ]);
      const hasSpecificInOblast = (obl) => matched.some((m) => m.oblast === obl && !GENERIC_OBLAST_LABELS.has(m.label));
      let filteredMatched = matched.filter((m) => {
        if (GENERIC_OBLAST_LABELS.has(m.label) && hasSpecificInOblast(m.oblast)) return false;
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

      let secondWasSource = false;
      let firstWasTarget = false;
      let isParallelList = false;
      if (filteredMatched.length >= 2) {
        const firstPrefix = lower.slice(Math.max(0, filteredMatched[0].idx - 16), filteredMatched[0].idx);
        const secondPrefix = lower.slice(Math.max(0, filteredMatched[1].idx - 16), filteredMatched[1].idx);
        const firstIsTarget = /(?:^|\s)(для|загроза|по|у напрямку|в бік|на)\s*$/i.test(firstPrefix);
        const secondIsTarget = /(?:^|\s)(для|загроза|по|у напрямку|в бік|на)\s*$/i.test(secondPrefix);
        firstWasTarget = firstIsTarget;
        const secondIsSource = /(?:^|\s)(з|із|зі|через|від|з боку|біля|поблизу|район[іу])\s*$/i.test(secondPrefix);
        const secondIsParallel = /(?:(?:^|\s)(?:та|і|й|або)|,)\s*$/i.test(secondPrefix) && !/(?:^|\s)(?:на|в|у|до|через|бік|напрямку)\s*$/i.test(secondPrefix);
        secondWasSource = secondIsSource;
        const westSwap = explicitWest && filteredMatched[0].coords[1] < filteredMatched[1].coords[1] - 0.05;
        const eastSwap = explicitEast && filteredMatched[0].coords[1] > filteredMatched[1].coords[1] + 0.05;
        if ((firstIsTarget && secondIsSource) || (secondIsSource && (westSwap || eastSwap)) || (firstIsTarget && !secondIsTarget && (westSwap || eastSwap))) {
          filteredMatched = [filteredMatched[1], filteredMatched[0]];
        } else if (secondIsParallel) {
          isParallelList = true;
        }
      }

      const emitOne = (localFiltered, forceSingle) => {
        let sourceLoc = localFiltered[0];
        let targetLoc = localFiltered[localFiltered.length - 1];

        let forceSinglePoint = Boolean(forceSingle);
        if (localFiltered.length >= 2 && !forceSinglePoint && kind !== 'explosion' && kind !== 'ppo') {
          const spanDeg = Math.hypot(targetLoc.coords[0] - sourceLoc.coords[0], targetLoc.coords[1] - sourceLoc.coords[1]);
          const isExternalOrigin = sourceLoc.oblast === 'РФ' || sourceLoc.oblast === 'Білорусь' || sourceLoc.oblast === 'АР Крим';
          const bothExternal = (sourceLoc.oblast === 'РФ' || sourceLoc.oblast === 'Білорусь') && (targetLoc.oblast === 'РФ' || targetLoc.oblast === 'Білорусь');
          const maxSpanDeg = kind === 'kab' ? 0.95 : (kind === 'jet_kab' ? 2.8 : (isExternalOrigin ? 9.5 : 4.5));
          const fliesEastFromRear = !isExternalOrigin && sourceLoc.coords[1] < targetLoc.coords[1] - 1.2 && !explicitEast;
          const dLatSpan = Math.abs(targetLoc.coords[0] - sourceLoc.coords[0]);
          const dLngSpan = Math.abs(targetLoc.coords[1] - sourceLoc.coords[1]);
          const contradictsCourse =
            (explicitWest && (sourceLoc.coords[1] < targetLoc.coords[1] - 0.05 || dLatSpan > dLngSpan * 1.6)) ||
            (explicitEast && (sourceLoc.coords[1] > targetLoc.coords[1] + 0.05 || dLatSpan > dLngSpan * 1.6)) ||
            (explicitNorth && (sourceLoc.coords[0] > targetLoc.coords[0] + 0.05 || dLngSpan > dLatSpan * 1.6)) ||
            (explicitSouth && (sourceLoc.coords[0] < targetLoc.coords[0] - 0.05 || dLngSpan > dLatSpan * 1.6));
          if (bothExternal || fliesEastFromRear || spanDeg > maxSpanDeg || contradictsCourse) {
            if (bothExternal) {
              targetLoc = sourceLoc;
            } else if (contradictsCourse && (secondWasSource || firstWasTarget) && !/(?:повз|поблизу|біля|над)\s/i.test(lower)) {
              targetLoc = sourceLoc;
            } else if (!isOblastActiveCF(alertsData, targetLoc.oblast, targetLoc.raion) && isOblastActiveCF(alertsData, sourceLoc.oblast, sourceLoc.raion)) {
              targetLoc = sourceLoc;
            }
            forceSinglePoint = true;
          }
        }

        if (dniproOnly && targetLoc.oblast !== 'Дніпропетровська область') return;
        if (!skipAlertFilter && !isOblastActiveCF(alertsData, targetLoc.oblast, targetLoc.raion)) return;

        const inNorth = /(?:^|[^а-яіїєґ])(?:на|у|в)\s+півночі(?:$|[^а-яіїєґ])/i.test(lower);
        const inSouth = /(?:^|[^а-яіїєґ])(?:на|у|в)\s+півдні(?:$|[^а-яіїєґ])/i.test(lower);
        const inEast = /(?:^|[^а-яіїєґ])(?:на|у|в)\s+сході(?:$|[^а-яіїєґ])/i.test(lower);
        const inWest = /(?:^|[^а-яіїєґ])(?:на|у|в)\s+заході(?:$|[^а-яіїєґ])/i.test(lower);
        const hasRegionalSide = inNorth || inSouth || inEast || inWest;
        const isGenericOblastLabel = /(?:щина|область)$/i.test(targetLoc.label);
        if (!targetLoc.raion && isGenericOblastLabel && !hasRegionalSide) {
          const yellowSub = findActiveYellowTargetCF(alertsData, targetLoc.oblast);
          if (yellowSub) {
            targetLoc = { ...targetLoc, label: yellowSub.label, coords: yellowSub.coords };
          }
        }

        let from, to;
        let orbit = false;
        let labelText = localFiltered.map((m) => m.label).join(' → ');
        if (kind === 'explosion' || kind === 'ppo') {
          to = targetLoc.coords;
          from = to;
          labelText = targetLoc.label;
        } else if (localFiltered.length >= 2 && !forceSinglePoint) {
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
          let pt = targetLoc.coords;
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
          const isUkrainianStrike = /(?:українськ(?:ою|им|их|ий|а)\s+(?:балістик|ракет|бпла|дрон)|наш(?:а|ою|их|ими)\s+(?:балістик|ракет|бпла|дрон)|в['’]?їбал[аои]?|відпрацювал[аи]?\s+по|удар\s+по\s+(?:луганськ|донецьк|крим|маріупол|бердянськ|мелітопол|токмак|бєлгород|воронеж|ростов|таганрог))/i.test(lower);
          const isSouthernOblast = ['Запорізька область', 'Херсонська область', 'Миколаївська область', 'Одеська область', 'АР Крим', 'м. Севастополь'].includes(targetLoc.oblast);
          const isEasternOblast = ['Донецька область', 'Луганська область', 'Дніпропетровська область'].includes(targetLoc.oblast);
          let dLat = isUkrainianStrike ? 0.2 : (isSouthernOblast ? (kind === 'kab' ? -0.48 : (kind === 'jet_kab' ? -1.0 : -0.75)) : (isEasternOblast ? -0.15 : (kind === 'kab' ? 0.45 : (kind === 'jet_kab' ? 0.9 : 0.55))));
          let dLng = isUkrainianStrike ? -1.1 : (isSouthernOblast ? (kind === 'kab' ? 0.22 : (kind === 'jet_kab' ? 0.45 : 0.35)) : (kind === 'kab' ? 0.5 : (kind === 'jet_kab' ? 1.0 : 0.95)));
          const courseMatch = lower.match(/(?:курс(?:ом)?(?:\s+на)?|напрям(?:ок|ком)?(?:\s+на)?|рух(?:\s+на)?|в\s+бік)\s+([а-яіїєґ\-]+)/i);
          const cw = courseMatch ? courseMatch[1] : '';
          if (/південн?о[\-\s]?захід/.test(cw)) { dLat = 0.72; dLng = 0.72; }
          else if (/південн?о[\-\s]?схід/.test(cw)) { dLat = 0.72; dLng = -0.72; }
          else if (/північн?о[\-\s]?захід/.test(cw)) { dLat = -0.72; dLng = 0.72; }
          else if (/північн?о[\-\s]?схід/.test(cw)) { dLat = -0.72; dLng = -0.72; }
          else if (explicitWest) { dLat = 0.08; dLng = 0.95; }
          else if (explicitEast) { dLat = 0.08; dLng = -0.95; }
          else if (explicitSouth) { dLat = 0.85; dLng = 0.15; }
          else if (explicitNorth) { dLat = -0.85; dLng = 0.15; }
          else if (kind !== 'kab' && /(?:з\s+півдня|із\s+півдня|з\s+моря|з\s+акваторії|токмак|мелітоп)/i.test(lower)) { dLat = -0.85; dLng = 0.25; }
          else if (kind !== 'kab' && /(?:з\s+півночі|із\s+півночі)/i.test(lower)) { dLat = 0.85; dLng = 0.2; }
          else if (kind !== 'kab' && /(?:зі\s+сходу|з\s+сходу)/i.test(lower)) { dLat = 0.15; dLng = 0.95; }
          else if (kind !== 'kab' && /(?:із\s+заходу|з\s+заходу)/i.test(lower)) { dLat = 0.1; dLng = -0.95; }
          from = [Number((to[0] + dLat).toFixed(3)), Number((to[1] + dLng).toFixed(3))];
        }
        const dedupKey = (!skipAlertFilter && (kind === 'ballistic' || kind === 'kab' || kind === 'jet_kab'))
          ? `${kind}|${targetLoc.label}`
          : `${kind}|${targetLoc.label}|${Math.floor((pubMs || now) / 180000)}`;
        if (seenKeys.has(dedupKey)) return;
        seenKeys.add(dedupKey);

        results.push({
          id: `${id}_${segIdx}_${results.length}`,
          kind,
          from,
          to,
          orbit,
          label: labelText,
          oblast: targetLoc.oblast,
          raion: targetLoc.raion || '',
          text: seg.slice(0, 220),
          publishedAt,
          url: itemUrl,
          sourceHandle
        });
      };

      if (isParallelList && filteredMatched.length >= 2) {
        filteredMatched.slice(0, 6).forEach((m) => emitOne([m], true));
      } else {
        emitOne(filteredMatched, false);
      }
    });

    return results;
  };

  function getKyivDayInfoCF(ms = Date.now()) {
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
    const parts = {};
    fmt.formatToParts(new Date(ms)).forEach((p) => { parts[p.type] = p.value; });
    const dateStr = `${parts.year}-${parts.month}-${parts.day}`;
    const hr = parts.hour === '24' ? 0 : Number(parts.hour);
    const localAsUtc = Date.UTC(Number(parts.year), Number(parts.month) - 1, Number(parts.day), hr, Number(parts.minute), Number(parts.second));
    const offsetMs = localAsUtc - ms;
    const startOfDayUtcMs = Date.UTC(Number(parts.year), Number(parts.month) - 1, Number(parts.day), 0, 0, 0) - offsetMs;
    return { dateStr, startOfDayUtcMs };
  };

  if (pathname.endsWith('/air-threats/history')) {
    const fromStr = (url.searchParams.get('from') || '').trim();
    const toStr = (url.searchParams.get('to') || '').trim();
    if (/^\d{4}-\d{2}-\d{2}$/.test(fromStr) && /^\d{4}-\d{2}-\d{2}$/.test(toStr)) {
      const sheetRange = await fetchFromGoogleSheetsCF({ type: 'threats', from: fromStr, to: toStr });
      const days = (sheetRange && sheetRange.success && Array.isArray(sheetRange.rows)) ? sheetRange.rows : [];
      const aggCounts = { drone: 0, jet_drone: 0, missile: 0, banderol: 0, ballistic: 0, kab: 0, jet_kab: 0, recon: 0, explosion: 0, ppo: 0 };
      const aggHourly = {};
      const aggByOblast = {};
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
          for (const [h, hMap] of Object.entries(d.hourly)) {
            if (!hMap || typeof hMap !== 'object') continue;
            if (!aggHourly[h]) aggHourly[h] = {};
            for (const [k, v] of Object.entries(hMap)) {
              aggHourly[h][k] = (aggHourly[h][k] || 0) + (Number(v) || 0);
            }
          }
        }
        if (d.byOblast && typeof d.byOblast === 'object') {
          for (const [ob, obObj] of Object.entries(d.byOblast)) {
            if (!obObj || typeof obObj !== 'object') continue;
            if (!aggByOblast[ob]) aggByOblast[ob] = { total: 0, counts: {}, hourly: {} };
            aggByOblast[ob].total += Number(obObj.total) || 0;
            if (obObj.counts && typeof obObj.counts === 'object') {
              for (const [k, v] of Object.entries(obObj.counts)) {
                aggByOblast[ob].counts[k] = (aggByOblast[ob].counts[k] || 0) + (Number(v) || 0);
              }
            }
            if (obObj.hourly && typeof obObj.hourly === 'object') {
              for (const [h, hMap] of Object.entries(obObj.hourly)) {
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
      return new Response(JSON.stringify({ success: true, mode: 'range', from: fromStr, to: toStr, days, data: { total, shotDown, counts: aggCounts, hourly: aggHourly, byOblast: aggByOblast } }), { headers: corsHeaders });
    }
    const dateStr = (url.searchParams.get('date') || '').trim();
    if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
      return new Response(JSON.stringify({ success: false, error: 'Invalid date format (YYYY-MM-DD)' }), { status: 400, headers: corsHeaders });
    }
    const sheetRes = await fetchFromGoogleSheetsCF({ type: 'threats', date: dateStr });
    if (sheetRes && sheetRes.success && sheetRes.data) {
      return new Response(JSON.stringify({ success: true, mode: 'day', data: sheetRes.data }), { headers: corsHeaders });
    }
    return new Response(JSON.stringify({ success: true, mode: 'day', data: null }), { headers: corsHeaders });
  }

  if (pathname.endsWith('/air-threats')) {
    const now = Date.now();
    const { dateStr, startOfDayUtcMs } = getKyivDayInfoCF(now);
    const resetDailyStatsIfNeeded = () => {
      if (dailyThreatStatsCF.date !== dateStr) {
        dailyThreatStatsCF = {
          date: dateStr,
          seenKeys: new Set(),
          counts: { drone: 0, jet_drone: 0, missile: 0, banderol: 0, ballistic: 0, kab: 0, jet_kab: 0, recon: 0, explosion: 0, ppo: 0 },
          hourly: {},
          byOblast: {},
          officialShotDown: 0,
        };
      }
      if (!dailyThreatStatsCF.hourly) dailyThreatStatsCF.hourly = {};
      if (!dailyThreatStatsCF.byOblast) dailyThreatStatsCF.byOblast = {};
    };
    const parseOfficialShotDownCF = (text) => {
      const lower = String(text || '').toLowerCase();
      if (!/(збит[оі]|подавлен[оі]|знищен[оі])/i.test(lower)) return 0;
      let sum = 0;
      const re1 = /(?:збит[оі]|подавлен[оі]|знищен[оі])[^0-9\n]{0,30}?(\d{1,4})\s*(?:із|из|\/|\s)*(?:\d{1,4}\s*)?(?:ворож|ударн|бпла|безпілот|шахед|ракет|ціл)/gi;
      let m;
      while ((m = re1.exec(lower)) !== null) {
        const n = Number(m[1]);
        if (Number.isFinite(n) && n > 0 && n < 2000) sum += n;
      }
      return sum;
    };
    const loadDailyFromCache = async () => {
      resetDailyStatsIfNeeded();
      if (dailyThreatStatsCF.seenKeys.size > 0 || dailyThreatStatsCF._hydratedFromSheet) return;
      if (typeof caches !== 'undefined' && caches.default) {
        try {
          const hit = await caches.default.match(`https://internal.kray-digital.cache/daily-stats-${dateStr}`);
          if (hit) {
            const saved = await hit.json();
            if (saved && saved.date === dateStr && Array.isArray(saved.seenKeys) && saved.counts) {
              dailyThreatStatsCF = {
                date: dateStr,
                seenKeys: new Set(saved.seenKeys),
                counts: saved.counts,
                hourly: saved.hourly && typeof saved.hourly === 'object' ? saved.hourly : {},
                byOblast: saved.byOblast && typeof saved.byOblast === 'object' ? saved.byOblast : {},
                officialShotDown: Number(saved.officialShotDown) || 0,
              };
            }
          }
        } catch {}
      }
      if (dailyThreatStatsCF.seenKeys.size === 0) {
        try {
          const sheetRes = await Promise.race([
            fetchFromGoogleSheetsCF({ type: 'threats', date: dateStr }),
            new Promise((resolve) => setTimeout(() => resolve(null), 900)),
          ]);
          if (sheetRes && sheetRes.success && sheetRes.data && sheetRes.data.counts) {
            const sData = sheetRes.data;
            const sHourly = (sData.hourly && typeof sData.hourly === 'object') ? sData.hourly : {};
            dailyThreatStatsCF.counts = { ...dailyThreatStatsCF.counts, ...sData.counts };
            dailyThreatStatsCF.hourly = sHourly;
            dailyThreatStatsCF.officialShotDown = Math.max(dailyThreatStatsCF.officialShotDown || 0, Number(sData.shotDown) || 0);
            dailyThreatStatsCF._hydratedFromSheet = true;
            dailyThreatStatsCF._sheetBaseHourly = JSON.parse(JSON.stringify(sHourly));
          }
        } catch {}
      }
    };
    const recordDailyItemsCF = async (items, officialSummaries = []) => {
      resetDailyStatsIfNeeded();
      let changed = false;
      for (const os of officialSummaries) {
        const pubMs = Date.parse(os.publishedAt) || now;
        if (getKyivDayInfoCF(pubMs).dateStr !== dateStr || os.count <= 0) continue;
        const oKey = `official|${os.url}`;
        if (dailyThreatStatsCF.seenKeys.has(oKey)) continue;
        dailyThreatStatsCF.seenKeys.add(oKey);
        if (!dailyThreatStatsCF._hydratedFromSheet) {
          dailyThreatStatsCF.officialShotDown = (dailyThreatStatsCF.officialShotDown || 0) + os.count;
          changed = true;
        }
      }
      for (const item of items) {
        const pubMs = Date.parse(item.publishedAt) || now;
        if (getKyivDayInfoCF(pubMs).dateStr !== dateStr) continue;
        const toKey = Array.isArray(item.to) && item.to.length >= 2
          ? `${Number(item.to[0]).toFixed(2)},${Number(item.to[1]).toFixed(2)}`
          : item.label;
        const bucket = Math.floor(pubMs / (15 * 60 * 1000));
        const key = `${item.kind}|${toKey}|${bucket}`;
        const alreadySeen = dailyThreatStatsCF.seenKeys.has(key);
        if (!alreadySeen) {
          dailyThreatStatsCF.seenKeys.add(key);
          const hrKey = String(Number(new Intl.DateTimeFormat('en-US', { timeZone: 'Europe/Kyiv', hour: '2-digit', hour12: false }).format(new Date(pubMs))) % 24);
          const baseRemain = dailyThreatStatsCF._sheetBaseHourly && dailyThreatStatsCF._sheetBaseHourly[hrKey]
            ? (dailyThreatStatsCF._sheetBaseHourly[hrKey][item.kind] || 0)
            : 0;
          if (baseRemain > 0) {
            dailyThreatStatsCF._sheetBaseHourly[hrKey][item.kind] = baseRemain - 1;
          } else {
            dailyThreatStatsCF.counts[item.kind] = (dailyThreatStatsCF.counts[item.kind] || 0) + 1;
            if (!dailyThreatStatsCF.hourly[hrKey]) dailyThreatStatsCF.hourly[hrKey] = {};
            dailyThreatStatsCF.hourly[hrKey][item.kind] = (dailyThreatStatsCF.hourly[hrKey][item.kind] || 0) + 1;
            changed = true;
          }
          const ob = item.oblast;
          if (ob && ob !== 'РФ' && ob !== 'Білорусь') {
            if (!dailyThreatStatsCF.byOblast[ob]) dailyThreatStatsCF.byOblast[ob] = { total: 0, counts: {}, hourly: {} };
            const obEntry = dailyThreatStatsCF.byOblast[ob];
            obEntry.counts[item.kind] = (obEntry.counts[item.kind] || 0) + 1;
            if (item.kind !== 'explosion' && item.kind !== 'ppo') obEntry.total = (obEntry.total || 0) + 1;
            if (!obEntry.hourly[hrKey]) obEntry.hourly[hrKey] = {};
            obEntry.hourly[hrKey][item.kind] = (obEntry.hourly[hrKey][item.kind] || 0) + 1;
          }
        }
      }
      if (changed) {
        context.waitUntil(syncToGoogleSheetsCF({ type: 'threats', ...getDailyPayloadCF() }));
      }
      if (changed && typeof caches !== 'undefined' && caches.default) {
        try {
          await caches.default.put(
            `https://internal.kray-digital.cache/daily-stats-${dateStr}`,
            new Response(JSON.stringify({
              date: dailyThreatStatsCF.date,
              seenKeys: Array.from(dailyThreatStatsCF.seenKeys),
              counts: dailyThreatStatsCF.counts,
              hourly: dailyThreatStatsCF.hourly || {},
              byOblast: dailyThreatStatsCF.byOblast || {},
              officialShotDown: dailyThreatStatsCF.officialShotDown || 0,
            }), { headers: { 'Content-Type': 'application/json', 'Cache-Control': 'max-age=86400' } })
          );
        } catch {}
      }
    };
    const getDailyPayloadCF = () => {
      resetDailyStatsIfNeeded();
      const c = dailyThreatStatsCF.counts;
      const total = (c.drone || 0) + (c.jet_drone || 0) + (c.missile || 0) + (c.banderol || 0) + (c.ballistic || 0) + (c.kab || 0) + (c.recon || 0);
      const shotDown = (dailyThreatStatsCF.officialShotDown || 0) + (c.ppo || 0);
      return { date: dailyThreatStatsCF.date, total, shotDown, counts: { ...c }, hourly: dailyThreatStatsCF.hourly || {}, byOblast: dailyThreatStatsCF.byOblast || {} };
    };
    const computeThreatForecastCF = (threats, alertsData, recentPosts, nowMs) => {
      let mig31k = false;
      let strategicAviation = false;
      let seaCarriers = false;
      let ballisticTrigger = false;
      let tacticalAviation = false;

      const tacticalCutoffMs = nowMs - 40 * 60 * 1000;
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
      const oblastHits = new Map();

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
      const regionScores = new Map();
      const states = (alertsData && alertsData.states) ? alertsData.states : {};
      for (const [oblast, info] of Object.entries(states)) {
        if (!info) continue;
        const isStaticRed = STATIC_RED_OBLASTS.has(oblast);
        const isRed = Boolean(info.enabled);
        const districts = info.districts || {};
        const isYellow = !isRed && Object.values(districts).some((dv) => dv && dv.enabled);
        if (isRed && !isStaticRed) activeRedCount += 1;
        else if (isYellow) yellowCount += 1;

        const thrHits = oblastHits.get(oblast) || 0;
        const st = isRed ? 'red' : (isYellow ? 'yellow' : 'green');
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
        new Date(nowMs).toLocaleString('en-US', { timeZone: 'Europe/Kyiv', hour: 'numeric', hour12: false }),
      ) % 24;
      const isNightWindow = kyivHour >= 22 || kyivHour < 6;
      const hasRealActivity =
        mig31k || strategicAviation || seaCarriers || ballisticTrigger || tacticalAviation ||
        missileCount > 0 || strikeDroneCount > 0 || kabCount > 0 || activeRedCount > 0;

      let score = 0;
      const reasons = [];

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
        reasons.push({ uk: 'Активність тактичної авіації / КАБ у прикордонні', ru: 'Активность тактической авіации / КАБ у границы', en: 'Tactical aviation / KAB activity near borders' });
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
      const level = score >= 80 ? 'critical' : (score >= 55 ? 'high' : (score >= 35 ? 'elevated' : 'low'));
      const topRegions = Array.from(regionScores.values()).sort((a, b) => b.weight - a.weight).slice(0, 6);

      return {
        score,
        level,
        reasons,
        topRegions,
        triggers: { mig31k, strategicAviation, seaCarriers, ballisticTrigger, tacticalAviation },
        updatedAt: new Date(nowMs).toISOString(),
      };
    };

    await loadDailyFromCache();
    if (now - lastAirThreatsFetch < 45000 && lastAirThreatsFetch > 0) {
      return new Response(JSON.stringify({ success: true, source: '@kpszsu', updatedAt: new Date(lastAirThreatsFetch).toISOString(), threats: cachedAirThreats, dailyStats: getDailyPayloadCF(), forecast: cachedThreatForecastCF }), { headers: corsHeaders });
    }
    const edgeThreatsCacheKey = 'https://internal.kray-digital.cache/air-threats-v1';
    if (typeof caches !== 'undefined' && caches.default) {
      try {
        const cachedResp = await caches.default.match(edgeThreatsCacheKey);
        if (cachedResp) {
          const bodyText = await cachedResp.text();
          return new Response(bodyText, { headers: corsHeaders });
        }
      } catch {}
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
            signal: AbortSignal.timeout(4000),
          })
            .then((r) => (r.ok ? r.text() : ''))
            .catch(() => '')
        )
      ]);
      const cutoffMs = now - 35 * 60 * 1000;
      const parsed = [];
      const dailyItems = [];
      const recentPosts = [];
      const forecastCutoffMs = now - 90 * 60 * 1000;
      const officialSummaries = [];
      const seenKeys = new Set();
      const dailySeenKeys = new Set();

      const processBlocks = (src, blocks, allowActive) => {
        for (let i = 0; i < blocks.length; i++) {
          const block = blocks[i];
          const textMatch = block.match(/tgme_widget_message_text[^>]*>([\s\S]*?)<\/div>/i);
          if (!textMatch) continue;
          const cleanText = decodeHtmlEntitiesCF(
            textMatch[1].replace(/<br\s*\/?>/gi, '\n').replace(/<\/p>/gi, '\n').replace(/<[^>]+>/g, ' ')
          ).replace(/[ \t]+/g, ' ').trim();

          const timeMatch = block.match(/<time[^>]*datetime="([^"]+)"/i);
          const publishedAt = timeMatch ? timeMatch[1] : new Date().toISOString();
          const linkMatch = block.match(/class="tgme_widget_message_date"[^>]*href="([^"]+)"/i);
          const pubMs = Date.parse(publishedAt);
          const itemUrl = linkMatch ? linkMatch[1] : `https://t.me/s/${src.handle}`;
          if (allowActive && (!Number.isFinite(pubMs) || pubMs >= forecastCutoffMs)) {
            recentPosts.push({ cleanText, pubMs: pubMs || now, handle: src.handle });
          }
          if (src.handle === 'kpszsu') {
            const officialCount = parseOfficialShotDownCF(cleanText);
            if (officialCount > 0) officialSummaries.push({ url: itemUrl, publishedAt, count: officialCount });
          }
          const dayItems = parseThreatItemsFromTextCF({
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
            skipAlertFilter: true
          });
          if (dayItems.length) dailyItems.push(...dayItems);
          if (allowActive && i < 28) {
            const items = parseThreatItemsFromTextCF({
              cleanText,
              publishedAt,
              url: itemUrl,
              id: `thr_${src.handle}_${i}_${pubMs || now}`,
              sourceHandle: `@${src.handle}`,
              dniproOnly: src.dniproOnly,
              alertsData,
              seenKeys,
              cutoffMs,
              now
            });
            if (items.length) parsed.push(...items);
          }
        }
      };

      const backfillPromises = [];
      threatSources.forEach((src, srcIdx) => {
        const html = htmlResponses[srcIdx];
        if (!html) return;
        const blocks = html.split('tgme_widget_message_wrap').slice(-30).reverse();
        processBlocks(src, blocks, true);
        // If cold stats and oldest post on page 1 is still from today, fetch 1 older page (?before=<id>)
        if (dailyThreatStatsCF.seenKeys.size === 0 && blocks.length >= 15) {
          const oldestBlock = blocks[blocks.length - 1];
          const oldTimeMatch = oldestBlock && oldestBlock.match(/<time[^>]*datetime="([^"]+)"/i);
          const oldMs = oldTimeMatch ? Date.parse(oldTimeMatch[1]) : 0;
          const postAttrMatch = oldestBlock && oldestBlock.match(/data-post="[^/]+\/(\d+)"/i);
          if (oldMs >= startOfDayUtcMs && postAttrMatch) {
            backfillPromises.push(
              fetch(`https://t.me/s/${src.handle}?before=${postAttrMatch[1]}`, { headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' } })
                .then((r) => (r.ok ? r.text() : ''))
                .then((olderHtml) => {
                  if (!olderHtml) return;
                  const olderBlocks = olderHtml.split('tgme_widget_message_wrap').slice(-20).reverse();
                  processBlocks(src, olderBlocks, false);
                })
                .catch(() => {})
            );
          }
        }
      });
      if (backfillPromises.length) {
        context.waitUntil(
          Promise.all(backfillPromises)
            .then(() => recordDailyItemsCF(dailyItems, officialSummaries))
            .catch(() => {})
        );
      } else {
        context.waitUntil(recordDailyItemsCF(dailyItems, officialSummaries).catch(() => {}));
      }
      cachedAirThreats = parsed;
      cachedThreatForecastCF = computeThreatForecastCF(parsed, alertsData, recentPosts, now);
      lastAirThreatsFetch = now;
      const payloadJson = JSON.stringify({ success: true, source: '@kpszsu', updatedAt: new Date(now).toISOString(), threats: parsed, dailyStats: getDailyPayloadCF(), forecast: cachedThreatForecastCF });
      if (typeof caches !== 'undefined' && caches.default) {
        context.waitUntil(
          caches.default.put(
            edgeThreatsCacheKey,
            new Response(payloadJson, { headers: { 'Content-Type': 'application/json', 'Cache-Control': 'max-age=35' } })
          ).catch(() => {})
        );
      }
      return new Response(payloadJson, { headers: corsHeaders });
    } catch {
      return new Response(JSON.stringify({ success: true, source: '@kpszsu', updatedAt: new Date().toISOString(), threats: cachedAirThreats, dailyStats: getDailyPayloadCF(), forecast: cachedThreatForecastCF }), { headers: corsHeaders });
    }
  }

  if (pathname.endsWith('/geo-region')) {
    const cfGeo = [
      request.cf && request.cf.region,
      request.cf && request.cf.city,
      request.headers.get('cf-region'),
      request.headers.get('cf-ipcity'),
    ].filter(Boolean).join(' ').trim().toLowerCase();

    const mapGeoTextToOblast = (txt) => {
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

    if (cfGeo) {
      return new Response(JSON.stringify({ success: true, region: mapGeoTextToOblast(cfGeo), method: 'cloudflare' }), { headers: corsHeaders });
    }
    return new Response(JSON.stringify({ success: true, region: 'Дніпропетровська область', method: 'default' }), { headers: corsHeaders });
  }

  if (pathname.endsWith('/region-threats')) {
    const rawRegion = String(url.searchParams.get('region') || 'Дніпропетровська область').trim();
    const region = rawRegion === 'АР Крим' ? 'Автономна Республіка Крим' : (rawRegion === 'Севастополь' ? 'м. Севастополь' : rawRegion);
    const includeSummaries = url.searchParams.get('posts') === '1';
    const channels = REGION_CHAT_FEEDS_CF[region] || DEFAULT_CHAT_FEEDS_CF;
    const now = Date.now();
    const chatApiHeaders = {
      ...corsHeaders,
      'X-Robots-Tag': 'noindex, nofollow, noarchive, nosnippet',
      'Cache-Control': 'private, no-store',
    };
    const buildRegionResponse = (entry) => {
      const summaries = Array.isArray(entry.summaries) ? entry.summaries : [];
      const postKeys = summaries.map((s) => `${s.kind}|${s.label}|${s.publishedAt || ''}`);
      const latestPostTs = summaries[0] ? String(summaries[0].publishedAt || '') : '';
      const payload = {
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
      return new Response(JSON.stringify(payload), { headers: chatApiHeaders });
    };

    const cached = regionFeedCacheCF[region];
    if (cached && now - cached.ts < 60000 && Array.isArray(cached.summaries)) {
      return buildRegionResponse(cached);
    }

    const enrichedChannels = channels.map((ch) => ({ handle: ch.handle, label: ch.label, title: ch.label, avatar: '' }));
    const collected = [];
    const [alertsData] = await Promise.all([
      fetchLiveAirAlerts(),
      ...channels.map(async (ch, idx) => {
        try {
          const resp = await fetch(`https://t.me/s/${ch.handle}`, {
            headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' }
          });
          if (!resp.ok) return;
          const html = await resp.text();
          const ogImg =
            html.match(/<meta[^>]*property="og:image"[^>]*content="([^"]+)"/i) ||
            html.match(/tgme_page_photo_image[^>]*>\s*<img[^>]*src="([^"]+)"/i);
          const ogTitle = html.match(/<meta[^>]*property="og:title"[^>]*content="([^"]+)"/i);
          const avatar = ogImg ? decodeHtmlEntitiesCF(ogImg[1]) : '';
          const title = ogTitle ? decodeHtmlEntitiesCF(ogTitle[1]) : ch.label;
          enrichedChannels[idx] = { handle: ch.handle, label: ch.label, title, avatar };

          const blocks = html.split('tgme_widget_message_wrap').slice(-30).reverse();
          for (const block of blocks) {
            const textMatch = block.match(/tgme_widget_message_text[^>]*>([\s\S]*?)<\/div>/i);
            if (!textMatch) continue;
            const cleanText = decodeHtmlEntitiesCF(
              textMatch[1].replace(/<br\s*\/?>/gi, '\n').replace(/<\/p>/gi, '\n').replace(/<[^>]+>/g, ' ')
            ).replace(/[ \t]+/g, ' ').replace(/\n\s+/g, '\n').trim();
            if (cleanText.length < 8) continue;
            const timeMatch = block.match(/<time[^>]*datetime="([^"]+)"/i);
            const linkMatch = block.match(/class="tgme_widget_message_date"[^>]*href="([^"]+)"/i);
            collected.push({
              handle: ch.label,
              title,
              avatar,
              text: cleanText.slice(0, 340),
              publishedAt: timeMatch ? timeMatch[1] : new Date().toISOString(),
              url: linkMatch ? linkMatch[1] : `https://t.me/${ch.handle}`
            });
          }
        } catch {}
      })
    ]);

    collected.sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt));
    const posts = collected.slice(0, 50);
    const cutoffMs = now - 25 * 60 * 1000;
    const seenKeys = new Set();
    const parsedThreats = [];
    posts.forEach((p, idx) => {
      const items = parseThreatItemsFromTextCF({
        cleanText: p.text,
        publishedAt: p.publishedAt,
        url: p.url,
        id: `chat_${idx}_${Date.parse(p.publishedAt) || now}`,
        sourceHandle: p.handle || p.title || region,
        alertsData,
        seenKeys,
        cutoffMs,
        now
      });
      if (items.length) parsedThreats.push(...items);
    });

    // Build copyright-free, slang-free structured summaries filtered to the selected region
    const isDefaultFeed = !Object.prototype.hasOwnProperty.call(REGION_CHAT_FEEDS_CF, region);
    const regionShort = region.replace(' область', '').replace('Автономна Республіка ', '').replace(/^м\.\s*/, '').trim().toLowerCase();
    const matchesSelectedRegion = (it) => {
      if (it.oblast === region) return true;
      if (isDefaultFeed) return false;
      const lbl = String(it.label || '').toLowerCase();
      return Boolean(regionShort && lbl.includes(regionShort));
    };
    const sumCutoffMs = now - 3 * 60 * 60 * 1000;
    const sumSeenKeys = new Set();
    const sumClearBuckets = new Set();
    const summaries = [];
    const extractCountCF = (txt) => {
      const m = String(txt || '').match(/(?:^|[\s,;(])(\d{1,2})\s*(?:[хx×]|шт|од|бпла|шахед|ракет|каб)/i);
      const n = m ? parseInt(m[1], 10) : 0;
      return n >= 2 && n <= 30 ? n : 1;
    };
    posts.forEach((p, idx) => {
      const pubMs = Date.parse(p.publishedAt) || now;
      if (pubMs < sumCutoffMs) return;
      const items = parseThreatItemsFromTextCF({
        cleanText: p.text,
        publishedAt: p.publishedAt,
        url: '',
        id: `sum_${idx}_${pubMs}`,
        sourceHandle: '',
        alertsData,
        seenKeys: sumSeenKeys,
        cutoffMs: sumCutoffMs,
        now,
        skipAlertFilter: true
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
            count: extractCountCF(it.text || p.text),
            publishedAt: p.publishedAt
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
            label: region === 'Автономна Республіка Крим' ? 'АР Крим' : region,
            oblast: region,
            raion: '',
            orbit: false,
            count: 1,
            publishedAt: p.publishedAt
          });
        }
      }
    });
    summaries.sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt));
    const trimmedSummaries = summaries.slice(0, 40);

    regionFeedCacheCF[region] = { ts: now, channels: enrichedChannels, posts, threats: parsedThreats, summaries: trimmedSummaries };
    return buildRegionResponse(regionFeedCacheCF[region]);
  }

  if (pathname.endsWith('/frontline')) {
    const now = Date.now();
    if (cachedFrontlineCF && now - cachedFrontlineCF.ts < 600000) {
      return new Response(JSON.stringify({
        success: true,
        source: 'DeepStateMap Live',
        datetime: cachedFrontlineCF.datetime,
        features: cachedFrontlineCF.features
      }), { headers: corsHeaders });
    }
    try {
      const resp = await fetch('https://deepstatemap.live/api/history/last', {
        headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' }
      });
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      const json = await resp.json();
      const rawFeatures = Array.isArray(json && json.map && json.map.features) ? json.map.features : [];
      const targetFills = new Set(['#a52714', '#880e4f', '#ff5252', '#bcaaa4']);
      const simplifyRing = (ring) => {
        if (!Array.isArray(ring) || ring.length <= 80) {
          return ring.map((pt) => [Number(pt[0].toFixed(4)), Number(pt[1].toFixed(4))]);
        }
        const step = Math.ceil(ring.length / 80);
        const out = [];
        for (let i = 0; i < ring.length; i += step) {
          out.push([Number(ring[i][0].toFixed(4)), Number(ring[i][1].toFixed(4))]);
        }
        const last = ring[ring.length - 1];
        out.push([Number(last[0].toFixed(4)), Number(last[1].toFixed(4))]);
        return out;
      };
      const features = rawFeatures
        .filter((f) => f && f.geometry && f.geometry.type === 'Polygon' && targetFills.has(f.properties && f.properties.fill))
        .map((f) => {
          const rings = Array.isArray(f.geometry.coordinates)
            ? f.geometry.coordinates.map((ring) => simplifyRing(ring))
            : [];
          const firstPt = rings[0] && rings[0][0];
          if (!firstPt || firstPt[0] < 31.0 || firstPt[1] < 44.0) return null;
          return {
            type: 'Feature',
            properties: {
              fill: f.properties.fill,
              zone: f.properties.fill === '#bcaaa4' ? 'gray' : 'occupied'
            },
            geometry: {
              type: 'Polygon',
              coordinates: rings
            }
          };
        })
        .filter(Boolean);

      if (features.length > 0) {
        cachedFrontlineCF = { ts: now, datetime: (json && json.datetime) || new Date().toISOString(), features };
      } else if (cachedFrontlineCF && cachedFrontlineCF.features.length > 0) {
        return new Response(JSON.stringify({
          success: true,
          source: 'DeepStateMap Live (cached)',
          datetime: cachedFrontlineCF.datetime,
          features: cachedFrontlineCF.features
        }), { headers: corsHeaders });
      }
      return new Response(JSON.stringify({
        success: true,
        source: 'DeepStateMap Live',
        datetime: cachedFrontlineCF ? cachedFrontlineCF.datetime : ((json && json.datetime) || new Date().toISOString()),
        features
      }), { headers: corsHeaders });
    } catch {
      if (cachedFrontlineCF) {
        return new Response(JSON.stringify({
          success: true,
          source: 'DeepStateMap Live (cached)',
          datetime: cachedFrontlineCF.datetime,
          features: cachedFrontlineCF.features
        }), { headers: corsHeaders });
      }
      return new Response(JSON.stringify({ success: false, error: 'Frontline feed temporarily unavailable' }), { status: 503, headers: corsHeaders });
    }
  }

  if (pathname.endsWith('/frontline-stats')) {
    const now = Date.now();
    if (cachedFrontlineStatsCF && now - cachedFrontlineStatsCF.ts < 1800000) {
      return new Response(JSON.stringify(cachedFrontlineStatsCF.data), { headers: corsHeaders });
    }
    const calcOccupiedAreaKm2CF = (fc) => {
      const R = 6378137;
      const ringArea = (pts) => {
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
      const features = Array.isArray(fc && fc.features) ? fc.features : [];
      for (const f of features) {
        const n = String((f && f.properties && f.properties.name) || '');
        const fill = String((f && f.properties && f.properties.fill) || '');
        const isOccFill = fill === '#a52714' || fill === '#880e4f' || fill === '#ff5252';
        if (!isOccFill && !n.startsWith('Окуповано') && !n.startsWith('ОРДЛО') && !n.startsWith('Окупований Крим')) continue;
        const g = f && f.geometry;
        if (!g) continue;
        const polys = g.type === 'Polygon' ? [g.coordinates] : (g.type === 'MultiPolygon' ? g.coordinates : []);
        for (const p of polys) {
          if (p[0]) sum += ringArea(p[0]);
          for (let h = 1; h < p.length; h++) sum -= ringArea(p[h]);
        }
      }
      return sum;
    };
    try {
      const histResp = await fetch('https://deepstatemap.live/api/history/public', {
        headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' }
      });
      if (!histResp.ok) throw new Error(`HTTP ${histResp.status}`);
      const list = await histResp.json();
      if (!Array.isArray(list) || list.length < 2) throw new Error('Empty history');

      const latest = list[list.length - 1];
      const prev24h = list[list.length - 2];
      const windowSnaps = list.slice(-8);

      const latestMs = Date.parse(latest.createdAt || '') || Date.now();
      const pickSeries = (days, steps) => {
        const out = [];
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
          ...windowSnaps.map((s) => s.id),
          ...monthSnaps.map((s) => s.id),
          ...yearSnaps.map((s) => s.id),
          ...allSnaps.map((s) => s.id)
        ])
      );

      const fetchGeo = (id) =>
        fetch(`https://deepstatemap.live/api/history/${id}/geojson`, {
          headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' }
        }).then((r) => (r.ok ? r.json() : null));

      const areaById = new Map();
      await Promise.all(
        uniqueIds.map(async (id) => {
          const g = await fetchGeo(id);
          areaById.set(id, g ? calcOccupiedAreaKm2CF(g) : null);
        })
      );

      const currKm2 = areaById.get(latest.id);
      const prev24Km2 = areaById.get(prev24h.id);
      if (currKm2 === null || currKm2 === undefined || prev24Km2 === null || prev24Km2 === undefined) throw new Error('GeoJSON fetch failed');

      const sumSeries = (snaps) => {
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
          occupiedKm2: Number(occupiedKm2.toFixed(2))
        };
      };

      const weekStats = sumSeries(windowSnaps);
      const liberated7dKm2 = weekStats.liberatedKm2;
      const occupied7dKm2 = weekStats.occupiedKm2;

      const delta24hKm2 = Number((currKm2 - prev24Km2).toFixed(2));
      const delta7dKm2 = Number((occupied7dKm2 - liberated7dKm2).toFixed(2));
      const stripHtml = (s) => decodeHtmlEntitiesCF(String(s || '').replace(/<[^>]+>/g, '')).trim();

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
            occupiedKm2: delta24hKm2 > 0 ? Number(delta24hKm2.toFixed(2)) : 0
          },
          week: weekStats,
          month: sumSeries(monthSnaps),
          year: sumSeries(yearSnaps),
          all: sumSeries(allSnaps)
        },
        latestDatetime: latest.datetime || '',
        latestDescription: stripHtml(latest.description),
        latestDescriptionEn: stripHtml(latest.descriptionEn || latest.description),
        prevDatetime: prev24h.datetime || ''
      };
      cachedFrontlineStatsCF = { ts: now, data };
      return new Response(JSON.stringify(data), { headers: corsHeaders });
    } catch {
      if (cachedFrontlineStatsCF) {
        return new Response(JSON.stringify(cachedFrontlineStatsCF.data), { headers: corsHeaders });
      }
      return new Response(JSON.stringify({ success: false, error: 'Frontline stats temporarily unavailable' }), { status: 503, headers: corsHeaders });
    }
  }

  if (pathname.endsWith('/contact-phone')) {
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Europe/Kyiv',
      weekday: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    }).formatToParts(new Date());

    const map = {};
    for (const p of parts) map[p.type] = p.value;

    const dayMap = { Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6, Sun: 0 };
    const day = dayMap[map.weekday || 'Mon'] ?? 1;
    const hour = parseInt(map.hour || '0', 10) % 24;
    const minute = parseInt(map.minute || '0', 10);
    const mins = hour * 60 + minute;
    const isWorkingHours = day >= 1 && day <= 5 && mins >= 9 * 60 && mins < 18 * 60;

    if (!isWorkingHours) {
      return new Response(JSON.stringify({ isWorkingHours: false }), { headers: corsHeaders });
    }

    const phoneParts = ['+38', '063', '767', '83', '20'];
    return new Response(JSON.stringify({
      isWorkingHours: true,
      display: `${phoneParts[0]} (${phoneParts[1]}) ${phoneParts[2]}-${phoneParts[3]}-${phoneParts[4]}`,
      href: `tel:${phoneParts.join('')}`
    }), { headers: corsHeaders });
  }

  if (pathname === '/api/shorten' && request.method === 'POST') {
    let body = {};
    try {
      body = await request.json();
    } catch {
      body = {};
    }

    const prov = body.provider === 'tinyurl' ? 'tinyurl' : 'local';
    if (prov === 'tinyurl') {
      let isAuthedShort = false;
      if (d1Db) {
        try {
          await ensureD1Schema(d1Db);
          const rawCookie = request.headers.get('cookie') || '';
          let rawToken = '';
          rawCookie.split(';').forEach((part) => {
            const idx = part.indexOf('=');
            if (idx > 0 && part.slice(0, idx).trim() === 'kray_session') {
              rawToken = decodeURIComponent(part.slice(idx + 1).trim());
            }
          });
          if (rawToken && rawToken.length >= 24) {
            const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(rawToken));
            const tokenHash = Array.from(new Uint8Array(digest)).map((b) => b.toString(16).padStart(2, '0')).join('');
            const sess = await d1Db.prepare('SELECT user_id, expires_at FROM user_sessions WHERE token_hash = ?').bind(tokenHash).first().catch(() => null);
            isAuthedShort = Boolean(sess && Number(sess.expires_at) >= Date.now());
          }
        } catch {
          isAuthedShort = false;
        }
      }
      if (KRAY_TOOL_AUTH_GATES_ENABLED && !isAuthedShort) {
        return new Response(JSON.stringify({ ok: false, error: 'AUTH_REQUIRED' }), { status: 401, headers: corsHeaders });
      }
      const extRawUrl = typeof body.url === 'string' ? body.url.trim() : '';
      let extParsed;
      try {
        extParsed = new URL(extRawUrl);
        if (extParsed.protocol !== 'http:' && extParsed.protocol !== 'https:') throw new Error('scheme');
      } catch {
        return new Response(JSON.stringify({ ok: false, error: 'INVALID_URL' }), { status: 400, headers: corsHeaders });
      }
      try {
        const r = await fetch(`https://tinyurl.com/api-create.php?url=${encodeURIComponent(extParsed.toString())}`, { signal: AbortSignal.timeout(8000) });
        const text = (await r.text()).trim();
        if (!r.ok || !/^https?:\/\//i.test(text)) {
          return new Response(JSON.stringify({ ok: false, error: 'EXTERNAL_FAILED' }), { status: 502, headers: corsHeaders });
        }
        return new Response(JSON.stringify({ ok: true, provider: 'tinyurl', shortUrl: text, code: text, url: extParsed.toString(), clicks: null }), { headers: corsHeaders });
      } catch {
        return new Response(JSON.stringify({ ok: false, error: 'EXTERNAL_FAILED' }), { status: 502, headers: corsHeaders });
      }
    }

    const kv = env && env.SHORT_LINKS;
    if (!kv) {
      return new Response(JSON.stringify({ ok: false, error: 'STORAGE_NOT_CONFIGURED' }), {
        status: 503,
        headers: corsHeaders
      });
    }

    const rawUrl = typeof body.url === 'string' ? body.url.trim() : '';
    const customAlias = typeof body.alias === 'string' ? body.alias.trim() : '';

    let parsedUrl;
    try {
      parsedUrl = new URL(rawUrl);
    } catch {
      return new Response(JSON.stringify({ ok: false, error: 'INVALID_URL' }), {
        status: 400,
        headers: corsHeaders
      });
    }
    if (parsedUrl.protocol !== 'http:' && parsedUrl.protocol !== 'https:') {
      return new Response(JSON.stringify({ ok: false, error: 'INVALID_PROTOCOL' }), {
        status: 400,
        headers: corsHeaders
      });
    }

    let code = '';
    if (customAlias) {
      if (!/^[a-zA-Z0-9_-]{3,32}$/.test(customAlias)) {
        return new Response(JSON.stringify({ ok: false, error: 'INVALID_ALIAS' }), {
          status: 400,
          headers: corsHeaders
        });
      }
      const existing = await kv.get(customAlias);
      if (existing !== null) {
        return new Response(JSON.stringify({ ok: false, error: 'ALIAS_TAKEN' }), {
          status: 400,
          headers: corsHeaders
        });
      }
      code = customAlias;
    } else {
      const chars = 'abcdefghijkmnpqrstuvwxyz23456789';
      for (let attempt = 0; attempt < 10; attempt++) {
        const bytes = new Uint8Array(6);
        crypto.getRandomValues(bytes);
        let candidate = '';
        for (let i = 0; i < 6; i++) {
          candidate += chars[bytes[i] % chars.length];
        }
        const existing = await kv.get(candidate);
        if (existing === null) {
          code = candidate;
          break;
        }
      }
      if (!code) {
        return new Response(JSON.stringify({ ok: false, error: 'CODE_GENERATION_FAILED' }), {
          status: 500,
          headers: corsHeaders
        });
      }
    }

    const record = {
      code,
      url: parsedUrl.toString(),
      createdAt: new Date().toISOString(),
      clicks: 0
    };
    await kv.put(code, JSON.stringify(record));
    return new Response(JSON.stringify({ ok: true, ...record }), { headers: corsHeaders });
  }

  if (pathname.startsWith('/api/shorten/') && request.method === 'GET') {
    const kv = env && env.SHORT_LINKS;
    if (!kv) {
      return new Response(JSON.stringify({ ok: false, error: 'STORAGE_NOT_CONFIGURED' }), {
        status: 503,
        headers: corsHeaders
      });
    }

    const code = decodeURIComponent(pathname.slice('/api/shorten/'.length));
    if (!code) {
      return new Response(JSON.stringify({ ok: false, error: 'NOT_FOUND' }), {
        status: 404,
        headers: corsHeaders
      });
    }
    const rec = await kv.get(code, { type: 'json' });
    if (!rec) {
      return new Response(JSON.stringify({ ok: false, error: 'NOT_FOUND' }), {
        status: 404,
        headers: corsHeaders
      });
    }
    return new Response(JSON.stringify({ ok: true, ...rec }), { headers: corsHeaders });
  }

  if (pathname.endsWith('/verify/check-email') && request.method === 'POST') {
    let body = {};
    try { body = await request.json(); } catch {}
    const email = String(body?.email || '').trim().toLowerCase();
    if (!/^[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}$/.test(email)) {
      return new Response(JSON.stringify({ success: false, reason: 'format' }), { headers: corsHeaders });
    }
    const domain = email.split('@')[1] || '';
    const disposable = new Set([
      'mailinator.com', 'tempmail.com', 'yopmail.com', 'guerrillamail.com',
      '10minutemail.com', 'trashmail.com', 'sharklasers.com', 'throwawaymail.com',
      'temp-mail.org', 'getnada.com', 'dispostable.com', 'fakeinbox.com',
    ]);
    if (disposable.has(domain)) {
      return new Response(JSON.stringify({ success: false, reason: 'disposable' }), { headers: corsHeaders });
    }
    try {
      const resMx = await fetch(`https://dns.google/resolve?name=${encodeURIComponent(domain)}&type=MX`, {
        signal: AbortSignal.timeout(2500),
      });
      if (resMx.ok) {
        const doh = await resMx.json();
        if (doh?.Status === 3) {
          return new Response(JSON.stringify({ success: false, reason: 'no_mx' }), { headers: corsHeaders });
        }
        if (Array.isArray(doh?.Answer) && doh.Answer.length > 0) {
          return new Response(JSON.stringify({ success: true, reason: '' }), { headers: corsHeaders });
        }
        const resA = await fetch(`https://dns.google/resolve?name=${encodeURIComponent(domain)}&type=A`, {
          signal: AbortSignal.timeout(2500),
        });
        if (resA.ok) {
          const dohA = await resA.json();
          if (Array.isArray(dohA?.Answer) && dohA.Answer.length > 0) {
            return new Response(JSON.stringify({ success: true, reason: '' }), { headers: corsHeaders });
          }
        }
        return new Response(JSON.stringify({ success: false, reason: 'no_mx' }), { headers: corsHeaders });
      }
    } catch {}
    return new Response(JSON.stringify({ success: true, reason: '' }), { headers: corsHeaders });
  }

  if (pathname.endsWith('/verify/check-known') && request.method === 'POST') {
    let body = {};
    try { body = await request.json(); } catch {}
    const contact = String(body?.contact || '').trim().toLowerCase();
    if (!contact) return new Response(JSON.stringify({ success: true, verified: false }), { headers: corsHeaders });
    const sheetRes = await fetchFromGoogleSheetsCF({ type: 'check_verified_lead', contact });
    return new Response(JSON.stringify({ success: true, verified: Boolean(sheetRes && sheetRes.verified) }), { headers: corsHeaders });
  }

  const getHmacKeyCF = async () => {
    const secret = sheetsSecret || tgBotToken || 'kray-digital-verify-fallback-key';
    const enc = new TextEncoder().encode(secret);
    return crypto.subtle.importKey('raw', enc, { name: 'HMAC', hash: 'SHA-256' }, false, ['sign', 'verify']);
  };
  const b64uEncodeCF = (bytes) =>
    btoa(String.fromCharCode(...new Uint8Array(bytes))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  const b64uDecodeCF = (str) => {
    const pad = str.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((str.length + 3) % 4);
    const bin = atob(pad);
    const arr = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
    return arr;
  };
  const signSessionCF = async (obj) => {
    const dataBytes = new TextEncoder().encode(JSON.stringify(obj));
    const dataB64 = b64uEncodeCF(dataBytes);
    const key = await getHmacKeyCF();
    const sig = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(dataB64));
    return `s1.${dataB64}.${b64uEncodeCF(sig)}`;
  };
  const readSessionCF = async (token) => {
    if (!token || !token.startsWith('s1.')) return null;
    const parts = token.split('.');
    if (parts.length !== 3) return null;
    try {
      const key = await getHmacKeyCF();
      const ok = await crypto.subtle.verify('HMAC', key, b64uDecodeCF(parts[2]), new TextEncoder().encode(parts[1]));
      if (!ok) return null;
      return JSON.parse(new TextDecoder().decode(b64uDecodeCF(parts[1])));
    } catch { return null; }
  };
  const tgApiCF = async (method, payload) => {
    if (!tgBotToken) return null;
    try {
      const res = await fetch(`https://api.telegram.org/bot${tgBotToken}/${method}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(8000),
      });
      if (!res.ok) return null;
      return await res.json();
    } catch { return null; }
  };

  if (pathname.endsWith('/verify/start') && request.method === 'POST') {
    let body = {};
    try { body = await request.json(); } catch {}
    const name = String(body?.name || '').trim().slice(0, 80);
    const contact = String(body?.contact || '').trim().slice(0, 120);
    const contactType = body?.contactType;
    const service = String(body?.service || '').trim().slice(0, 300);
    if (!name || !contact || !['email', 'telegram', 'phone'].includes(contactType) || !service) {
      return new Response(JSON.stringify({ success: false, error: 'Invalid fields' }), { status: 400, headers: corsHeaders });
    }
    const code = String(Math.floor(1000 + Math.random() * 9000));
    const expiresAt = Date.now() + 10 * 60 * 1000;

    if (contactType === 'email') {
      const sheetResp = await syncToGoogleSheetsCF({ type: 'send_email_code', email: contact, code, name });
      if (!sheetResp || sheetResp.success === false) {
        return new Response(JSON.stringify({ success: false, error: 'email_send_failed' }), { status: 502, headers: corsHeaders });
      }
      const sessionId = await signSessionCF({ c: code, n: name, v: contact, ct: 'email', s: service, exp: expiresAt });
      return new Response(JSON.stringify({
        success: true,
        sessionId,
        mode: 'email',
        emailConfigured: Boolean(leadsSheetsUrl),
        dispatched: true,
      }), { headers: corsHeaders });
    }

    const shortId = `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`;
    globalThis.__cfVerifySessions = globalThis.__cfVerifySessions || new Map();
    globalThis.__cfVerifySessions.set(shortId, { id: shortId, code, name, contact, contactType, service, verified: false, expiresAt });
    let botUser = tgBotUsername;
    if (!botUser && tgBotToken) {
      const me = await tgApiCF('getMe', {});
      if (me?.ok && me.result?.username) botUser = String(me.result.username);
    }
    const botConfigured = Boolean(tgBotToken && botUser);
    const botUrl = botConfigured ? `https://t.me/${botUser}?start=verify_${shortId}` : '';
    return new Response(JSON.stringify({
      success: true,
      sessionId: shortId,
      mode: contactType,
      botConfigured,
      botUrl,
    }), { headers: corsHeaders });
  }

  if (pathname.endsWith('/verify/status') && request.method === 'GET') {
    const sid = String(url.searchParams.get('sessionId') || '');
    globalThis.__cfVerifySessions = globalThis.__cfVerifySessions || new Map();
    globalThis.__cfPendingPhone = globalThis.__cfPendingPhone || new Map();
    const sess = globalThis.__cfVerifySessions.get(sid);
    if (tgBotToken && sess && !sess.verified && sess.expiresAt >= Date.now()) {
      const offset = Number(globalThis.__cfTgOffset || 0);
      const upd = await tgApiCF('getUpdates', { offset, timeout: 0, allowed_updates: ['message'] });
      if (upd?.ok && Array.isArray(upd.result)) {
        for (const u of upd.result) {
          globalThis.__cfTgOffset = Math.max(Number(globalThis.__cfTgOffset || 0), Number(u.update_id) + 1);
          const msg = u.message;
          if (!msg || !msg.chat?.id) continue;
          const chatId = Number(msg.chat.id);
          const text = String(msg.text || '').trim();
          if (text === '/start') {
            await tgApiCF('sendMessage', {
              chat_id: chatId,
              text: '👋 Вітаємо у боті KRAY DIGITAL!\nЩоб підтвердити контакт, поверніться на сайт і натисніть кнопку переходу в бот ще раз.',
            });
            continue;
          }
          if (text.startsWith('/start login_') && d1Db) {
            await ensureD1Schema(d1Db);
            const targetSid = text.replace('/start login_', '').trim();
            const row = await d1Db.prepare('SELECT id, expires_at FROM auth_codes WHERE id = ? AND provider = ?').bind(targetSid, 'telegram').first().catch(() => null);
            if (!row || Number(row.expires_at) < Date.now()) {
              await tgApiCF('sendMessage', { chat_id: chatId, text: '⏳ Термін дії посилання минув. Поверніться на сайт і спробуйте увійти ще раз.' });
              continue;
            }
            const tgUid = String(msg.from?.id || chatId);
            const uname = msg.from?.username ? `@${msg.from.username}` : '';
            const fullName = [msg.from?.first_name, msg.from?.last_name].filter(Boolean).join(' ').trim().slice(0, 60);
            await d1Db.prepare('UPDATE auth_codes SET verified = 1, tg_user_id = ?, tg_username = ?, tg_name = ? WHERE id = ?')
              .bind(tgUid, uname, fullName, targetSid).run().catch(() => {});
            await tgApiCF('sendMessage', { chat_id: chatId, text: '✅ Вхід у кабінет KRAY DIGITAL підтверджено!\nПоверніться у браузер — сесія відкриється автоматично.' });
            continue;
          }
          if (text.startsWith('/start verify_')) {
            const targetSid = text.replace('/start verify_', '').trim();
            const targetSess = globalThis.__cfVerifySessions.get(targetSid);
            if (!targetSess || targetSess.expiresAt < Date.now()) {
              await tgApiCF('sendMessage', { chat_id: chatId, text: '⏳ Термін дії коду минув. Поверніться на сайт і надішліть заявку ще раз.' });
              continue;
            }
            if (targetSess.contactType === 'telegram') {
              const uname = msg.from?.username ? `@${msg.from.username}` : `tg:${chatId}`;
              targetSess.verified = true;
              targetSess.verifiedValue = uname;
              await tgApiCF('sendMessage', { chat_id: chatId, text: `✅ Контакт ${uname} підтверджено!\n🔐 Ваш 4-значний код: ${targetSess.code}\nМожете повернутися на сайт — форма підтвердиться автоматично.` });
            } else if (targetSess.contactType === 'phone') {
              globalThis.__cfPendingPhone.set(chatId, targetSid);
              await tgApiCF('sendMessage', {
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
            const targetSid = globalThis.__cfPendingPhone.get(chatId);
            const targetSess = targetSid ? globalThis.__cfVerifySessions.get(targetSid) : undefined;
            if (targetSess && targetSess.expiresAt >= Date.now()) {
              const rawPhone = String(msg.contact.phone_number).trim();
              const normPhone = rawPhone.startsWith('+') ? rawPhone : `+${rawPhone}`;
              targetSess.verified = true;
              targetSess.verifiedValue = normPhone;
              globalThis.__cfPendingPhone.delete(chatId);
              await tgApiCF('sendMessage', {
                chat_id: chatId,
                text: `✅ Номер ${normPhone} підтверджено!\n🔐 Ваш 4-значний код: ${targetSess.code}\nПоверніться на сайт — заявка відправиться автоматично.`,
                reply_markup: { remove_keyboard: true },
              });
            }
          }
        }
      }
    }
    if (!sess || sess.expiresAt < Date.now()) {
      return new Response(JSON.stringify({ success: false, expired: true, verified: false }), { headers: corsHeaders });
    }
    return new Response(JSON.stringify({ success: true, verified: sess.verified, verifiedValue: sess.verifiedValue || '' }), { headers: corsHeaders });
  }

  if (pathname.endsWith('/verify/confirm') && request.method === 'POST') {
    let body = {};
    try { body = await request.json(); } catch {}
    const sid = String(body?.sessionId || '');
    const code = String(body?.code || '').trim();
    const signed = await readSessionCF(sid);
    if (signed) {
      if (signed.exp < Date.now()) {
        return new Response(JSON.stringify({ success: false, error: 'expired' }), { status: 400, headers: corsHeaders });
      }
      if (code.length !== 4 || code !== signed.c) {
        return new Response(JSON.stringify({ success: false, error: 'invalid_code' }), { status: 400, headers: corsHeaders });
      }
      await syncToGoogleSheetsCF({
        type: 'lead',
        name: signed.n,
        contact: signed.v,
        contactType: signed.ct,
        service: signed.s,
        verified: true,
        createdAt: new Date().toISOString(),
      });
      if (tgBotToken && tgAdminChatId) {
        await tgApiCF('sendMessage', {
          chat_id: tgAdminChatId,
          text: `🆕 Підтверджена заявка KRAY DIGITAL\n👤 Ім'я: ${signed.n}\n📱 Контакт (${signed.ct}): ${signed.v}\n📋 Проєкт: ${signed.s}`,
        });
      }
      return new Response(JSON.stringify({ success: true, verifiedContact: signed.v }), { headers: corsHeaders });
    }
    globalThis.__cfVerifySessions = globalThis.__cfVerifySessions || new Map();
    const sess = globalThis.__cfVerifySessions.get(sid);
    if (!sess || sess.expiresAt < Date.now()) {
      return new Response(JSON.stringify({ success: false, error: 'expired' }), { status: 400, headers: corsHeaders });
    }
    const codeMatches = code.length === 4 && code === sess.code;
    if (!sess.verified && !codeMatches) {
      return new Response(JSON.stringify({ success: false, error: 'invalid_code' }), { status: 400, headers: corsHeaders });
    }
    const finalContact = sess.verifiedValue || sess.contact;
    globalThis.__cfVerifySessions.delete(sid);
    await syncToGoogleSheetsCF({
      type: 'lead',
      name: sess.name,
      contact: finalContact,
      contactType: sess.contactType,
      service: sess.service,
      verified: true,
      createdAt: new Date().toISOString(),
    });
    if (tgBotToken && tgAdminChatId) {
      await tgApiCF('sendMessage', {
        chat_id: tgAdminChatId,
        text: `🆕 Підтверджена заявка KRAY DIGITAL\n👤 Ім'я: ${sess.name}\n📱 Контакт (${sess.contactType}): ${finalContact}\n📋 Проєкт: ${sess.service}`,
      });
    }
    return new Response(JSON.stringify({ success: true, verifiedContact: finalContact }), { headers: corsHeaders });
  }

  if (pathname.endsWith('/leads/quick') && request.method === 'POST') {
    let body = {};
    try { body = await request.json(); } catch {}
    const name = String(body?.name || 'Швидка заявка').trim().slice(0, 80);
    const phone = String(body?.phone || '').trim().slice(0, 120);
    const service = String(body?.service || '').trim().slice(0, 300);
    const sourcePage = String(body?.sourcePage || '').trim().slice(0, 160);
    if (!phone || !service) {
      return new Response(JSON.stringify({ success: false, error: 'Missing contact or service' }), { status: 400, headers: corsHeaders });
    }
    let cleanAttachment;
    if (body?.attachment) {
      const att = body.attachment;
      const attName = String(att.name || '').trim().slice(0, 120);
      const attMime = String(att.mimeType || 'application/octet-stream').trim().slice(0, 100);
      const attB64 = String(att.base64 || '').replace(/\s+/g, '');
      const ext = attName.split('.').pop()?.toLowerCase() || '';
      const allowed = new Set(['pdf', 'png', 'jpg', 'jpeg', 'webp', 'doc', 'docx', 'xlsx', 'txt', 'zip']);
      if (!attName || !attB64 || !allowed.has(ext)) {
        return new Response(JSON.stringify({ success: false, error: 'Invalid file type' }), { status: 400, headers: corsHeaders });
      }
      try {
        const bin = atob(attB64);
        if (!bin.length || bin.length > 5 * 1024 * 1024) {
          return new Response(JSON.stringify({ success: false, error: 'File too large' }), { status: 400, headers: corsHeaders });
        }
        const b0 = bin.charCodeAt(0), b1 = bin.charCodeAt(1), b2 = bin.charCodeAt(2), b3 = bin.charCodeAt(3);
        const head = bin.slice(0, 16);
        if (head.startsWith('MZ') || head.startsWith('\x7fELF') || head.startsWith('#!/')) {
          return new Response(JSON.stringify({ success: false, error: 'Executable blocked' }), { status: 400, headers: corsHeaders });
        }
        if (ext === 'pdf' && !head.startsWith('%PDF')) {
          return new Response(JSON.stringify({ success: false, error: 'Invalid PDF' }), { status: 400, headers: corsHeaders });
        }
        if (ext === 'png' && !(b0 === 0x89 && b1 === 0x50 && b2 === 0x4e && b3 === 0x47)) {
          return new Response(JSON.stringify({ success: false, error: 'Invalid PNG' }), { status: 400, headers: corsHeaders });
        }
        if ((ext === 'jpg' || ext === 'jpeg') && !(b0 === 0xff && b1 === 0xd8 && b2 === 0xff)) {
          return new Response(JSON.stringify({ success: false, error: 'Invalid JPG' }), { status: 400, headers: corsHeaders });
        }
        if (ext === 'webp' && !(head.startsWith('RIFF') && bin.slice(8, 12) === 'WEBP')) {
          return new Response(JSON.stringify({ success: false, error: 'Invalid WEBP' }), { status: 400, headers: corsHeaders });
        }
        if ((ext === 'zip' || ext === 'docx' || ext === 'xlsx') && !(b0 === 0x50 && b1 === 0x4b)) {
          return new Response(JSON.stringify({ success: false, error: 'Invalid archive' }), { status: 400, headers: corsHeaders });
        }
        cleanAttachment = { name: attName, mimeType: attMime, base64: attB64 };
      } catch {
        return new Response(JSON.stringify({ success: false, error: 'Invalid base64' }), { status: 400, headers: corsHeaders });
      }
    }
    const contactType = phone.includes('@') && phone.includes('.') && !phone.startsWith('@')
      ? 'email'
      : phone.startsWith('@')
      ? 'telegram'
      : 'phone';
    const serviceWithSource = sourcePage && !service.includes(sourcePage)
      ? `[${sourcePage}] ${service}`.slice(0, 300)
      : service;
    await syncToGoogleSheetsCF({
      type: 'lead',
      name,
      contact: phone,
      contactType,
      service: serviceWithSource,
      verified: Boolean(body?.verified),
      attachment: cleanAttachment,
      createdAt: new Date().toISOString(),
    });
    if (tgBotToken && tgAdminChatId) {
      const fileLine = cleanAttachment ? `\n📎 Файл: ${cleanAttachment.name}` : '';
      const pageLine = sourcePage ? `\n📍 Сторінка: ${sourcePage}` : '';
      await tgApiCF('sendMessage', {
        chat_id: tgAdminChatId,
        text: `🆕 Швидка заявка KRAY DIGITAL\n👤 Ім'я: ${name}\n📱 Контакт (${contactType}): ${phone}\n📋 Проєкт: ${service}${pageLine}${fileLine}`,
      });
    }
    return new Response(JSON.stringify({ success: true }), { headers: corsHeaders });
  }

  if (pathname.endsWith('/site-audit') && (request.method === 'GET' || request.method === 'POST')) {
    let rawUrl = url.searchParams.get('url') || '';
    let forceScan = url.searchParams.get('force') === '1' || url.searchParams.get('force') === 'true';
    if (request.method === 'POST') {
      try {
        const body = await request.json();
        if (!rawUrl) rawUrl = String(body?.url || '');
        if (body?.force) forceScan = true;
      } catch {}
    }

    const isBlockedHost = (hostname) => {
      const h = (hostname || '').trim().toLowerCase().replace(/^\[|\]$/g, '');
      if (!h) return true;
      if (h === 'localhost' || h === '0.0.0.0' || h === '::1' || h === '::' || h.endsWith('.local') || h.endsWith('.internal')) return true;
      if (/^127\./.test(h) || /^10\./.test(h) || /^192\.168\./.test(h) || /^169\.254\./.test(h)) return true;
      if (/^172\.(1[6-9]|2\d|3[0-1])\./.test(h)) return true;
      if (/^(fc|fd|fe80:)/i.test(h)) return true;
      return false;
    };
    const normalizeUrl = (input) => {
      let s = String(input || '').trim();
      if (!s || s.length > 500) return null;
      if (!/^https?:\/\//i.test(s)) s = `https://${s}`;
      try {
        const u = new URL(s);
        if (u.protocol !== 'http:' && u.protocol !== 'https:') return null;
        if (!u.hostname || !u.hostname.includes('.')) return null;
        if (isBlockedHost(u.hostname)) return null;
        u.hash = '';
        return u;
      } catch {
        return null;
      }
    };
    const target = normalizeUrl(rawUrl);
    if (!target) {
      return new Response(JSON.stringify({ success: false, errorCode: 'INVALID_URL', error: 'Invalid or restricted URL' }), { status: 400, headers: corsHeaders });
    }

    const getAttrCF = (tag, name) => {
      const re = new RegExp(`\\b${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s"'=<>\`]+))`, 'i');
      const m = re.exec(tag);
      return m ? (m[1] ?? m[2] ?? m[3] ?? '').trim() : '';
    };
    const stripTagsCF = (h) => h
      .replace(/<script\b[\s\S]*?<\/script>/gi, ' ')
      .replace(/<style\b[\s\S]*?<\/style>/gi, ' ')
      .replace(/<noscript\b[\s\S]*?<\/noscript>/gi, ' ')
      .replace(/<!--[\s\S]*?-->/g, ' ')
      .replace(/<[^>]+>/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    const decodeEntCF = (s) => String(s || '')
      .replace(/&amp;/gi, '&')
      .replace(/&quot;/gi, '"')
      .replace(/&#39;|&apos;/gi, "'")
      .replace(/&lt;/gi, '<')
      .replace(/&gt;/gi, '>')
      .replace(/&nbsp;/gi, ' ');

    const isSiteAuditAuthedCF = async () => {
      if (!KRAY_TOOL_AUTH_GATES_ENABLED) return true;
      if (!d1Db) return false;
      try {
        await ensureD1Schema(d1Db);
        const rawCookie = request.headers.get('cookie') || '';
        let rawToken = '';
        rawCookie.split(';').forEach((part) => {
          const idx = part.indexOf('=');
          if (idx > 0 && part.slice(0, idx).trim() === 'kray_session') {
            rawToken = decodeURIComponent(part.slice(idx + 1).trim());
          }
        });
        if (!rawToken || rawToken.length < 24) return false;
        const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(rawToken));
        const tokenHash = Array.from(new Uint8Array(digest)).map((b) => b.toString(16).padStart(2, '0')).join('');
        const sess = await d1Db.prepare('SELECT user_id, expires_at FROM user_sessions WHERE token_hash = ?').bind(tokenHash).first().catch(() => null);
        return Boolean(sess && Number(sess.expires_at) >= Date.now());
      } catch {
        return false;
      }
    };

    const buildSiteAuditTeaserCF = (full) => {
      const allChecks = [];
      if (Array.isArray(full?.categories)) {
        for (const cat of full.categories) {
          if (!Array.isArray(cat?.checks)) continue;
          for (const c of cat.checks) {
            allChecks.push({ id: c.id, catId: cat.id, status: c.status, value: c.value ?? '' });
          }
        }
      }
      const passed = allChecks.filter((c) => c.status === 'pass');
      const issues = allChecks.filter((c) => c.status !== 'pass');
      const previewItems = [];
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
    };

    const edgeAuditKey = `https://internal.kray-digital.cache/site-audit-v1?u=${encodeURIComponent(target.toString())}`;
    if (!forceScan && typeof caches !== 'undefined' && caches.default) {
      try {
        const cachedResp = await caches.default.match(edgeAuditKey);
        if (cachedResp) {
          const cachedData = await cachedResp.json();
          const authed = await isSiteAuditAuthedCF();
          if (!authed) {
            return new Response(JSON.stringify(buildSiteAuditTeaserCF(cachedData)), { headers: { ...corsHeaders, 'Cache-Control': 'no-store' } });
          }
          const ageSec = cachedData?.analyzedAt ? Math.max(1, Math.round((Date.now() - Date.parse(cachedData.analyzedAt)) / 1000)) : 1;
          return new Response(JSON.stringify({ ...cachedData, fromCache: true, cacheAgeSec: ageSec }), { headers: { ...corsHeaders, 'Cache-Control': 'no-store' } });
        }
      } catch {}
    }

    const ua = 'Mozilla/5.0 (compatible; KrayDigitalAuditBot/1.0; +https://kraydigital.com/site-audit/)';
    try {
      const warmAc = new AbortController();
      const warmTimer = setTimeout(() => warmAc.abort(), 2500);
      await fetch(target.toString(), { method: 'HEAD', redirect: 'follow', signal: warmAc.signal, headers: { 'User-Agent': ua } });
      clearTimeout(warmTimer);
    } catch {}

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 8500);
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
        },
      });
      const ttfbMs = Date.now() - startMs;
      const finalParsed = normalizeUrl(resp.url || target.toString());
      if (!finalParsed) {
        clearTimeout(timer);
        return new Response(JSON.stringify({ success: false, errorCode: 'INVALID_URL', error: 'Redirect target is restricted' }), { status: 400, headers: corsHeaders });
      }
      const contentType = (resp.headers.get('content-type') || '').toLowerCase();
      if (!contentType.includes('text/html') && !contentType.includes('application/xhtml+xml')) {
        clearTimeout(timer);
        return new Response(JSON.stringify({ success: false, errorCode: 'NOT_HTML', error: `Unsupported content type: ${contentType || 'unknown'}` }), { status: 422, headers: corsHeaders });
      }
      const fullText = await resp.text();
      clearTimeout(timer);
      const htmlBytes = new TextEncoder().encode(fullText).length;
      const html = fullText.length > 2 * 1024 * 1024 ? fullText.slice(0, 2 * 1024 * 1024) : fullText;
      const origin = finalParsed.origin;
      const checkSmallCF = async (fileUrl) => {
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
      const getApexCF = (host) => {
        const clean = String(host || '').toLowerCase().replace(/^www\./, '');
        const parts = clean.split('.').filter(Boolean);
        if (parts.length <= 2) return clean;
        const twoPart = new Set(['com.ua', 'pp.ua', 'org.ua', 'net.ua', 'in.ua', 'kiev.ua', 'kyiv.ua', 'dp.ua', 'kh.ua', 'od.ua', 'lviv.ua', 'co.uk', 'org.uk', 'com.au', 'co.nz', 'com.br', 'com.pl', 'com.tr']);
        const last2 = parts.slice(-2).join('.');
        return (twoPart.has(last2) && parts.length >= 3) ? parts.slice(-3).join('.') : last2;
      };
      const dohCF = async (name, type) => {
        const ac = new AbortController();
        const t = setTimeout(() => ac.abort(), 2800);
        try {
          const r = await fetch(`https://cloudflare-dns.com/dns-query?name=${encodeURIComponent(name)}&type=${type}`, { signal: ac.signal, headers: { Accept: 'application/dns-json' } });
          clearTimeout(t);
          if (!r.ok) return [];
          const j = await r.json();
          const ans = Array.isArray(j?.Answer) ? j.Answer : [];
          const num = type === 'A' ? 1 : type === 'NS' ? 2 : type === 'MX' ? 15 : type === 'TXT' ? 16 : type === 'AAAA' ? 28 : 0;
          return ans.filter((a) => !num || a.type === num).map((a) => String(a.data || '').replace(/^"|"$/g, '').replace(/\.$/, '').trim()).filter(Boolean);
        } catch { clearTimeout(t); return []; }
      };
      const ipInfoCF = async (ip) => {
        if (!ip || !/^\d{1,3}(\.\d{1,3}){3}$/.test(ip)) return null;
        const ac = new AbortController();
        const t = setTimeout(() => ac.abort(), 2200);
        try {
          const r = await fetch(`https://ipwho.is/${encodeURIComponent(ip)}?fields=success,country,country_code,city,connection`, { signal: ac.signal });
          clearTimeout(t);
          if (!r.ok) return null;
          const j = await r.json();
          if (!j?.success) return null;
          return { org: String(j.connection?.org || j.connection?.isp || '').trim(), isp: String(j.connection?.isp || '').trim(), country: String(j.country || '').trim(), countryCode: String(j.country_code || '').trim(), city: String(j.city || '').trim() };
        } catch { clearTimeout(t); return null; }
      };
      const detectDnsProvCF = (nsList) => {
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
      };
      const detectMailProvCF = (mxList) => {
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
      };
      const hostLower = finalParsed.hostname.toLowerCase();
      const apex = getApexCF(hostLower);
      const fetchReputationCF = async (apexDom) => {
        const cleanApex = String(apexDom || '').toLowerCase().trim();
        const checkAhrefsUrl = `https://ahrefs.com/website-authority-checker/?input=${encodeURIComponent(cleanApex)}`;
        const ahrefsKey = String((env && env.AHREFS_API_KEY) || '').trim();
        const oprKey = String((env && env.OPENPAGERANK_API_KEY) || '').trim();
        const cacheKey = `${cleanApex}|${ahrefsKey ? 1 : 0}|${oprKey ? 1 : 0}`;
        if (!globalThis.__domainRepCache) globalThis.__domainRepCache = new Map();
        const cachedRep = globalThis.__domainRepCache.get(cacheKey);
        if (cachedRep && Date.now() - cachedRep.ts < 21600000) return cachedRep.data;
        let ahrefsDr = null, ahrefsRank = null, openPageRank = null, oprRank = null, trancoRank = null, trancoDate = '';
        let registeredAt = '', expiresAt = '', domainAgeYears = null, dnssec = false;
        const resolveRdapUrl = (dom) => {
          if (!dom || dom.endsWith('.pp.ua')) return '';
          if (dom.endsWith('.ua')) return `https://rdap.hostmaster.ua/domain/${encodeURIComponent(dom)}`;
          if (dom.endsWith('.com')) return `https://rdap.verisign.com/com/v1/domain/${encodeURIComponent(dom)}`;
          if (dom.endsWith('.net')) return `https://rdap.verisign.com/net/v1/domain/${encodeURIComponent(dom)}`;
          if (dom.endsWith('.org')) return `https://rdap.publicinterestregistry.org/rdap/domain/${encodeURIComponent(dom)}`;
          return `https://rdap.org/domain/${encodeURIComponent(dom)}`;
        };
        const tasks = [];
        if (ahrefsKey && cleanApex) {
          tasks.push((async () => {
            try {
              const today = new Date().toISOString().slice(0, 10);
              const r = await fetch(`https://api.ahrefs.com/v3/site-explorer/domain-rating?target=${encodeURIComponent(cleanApex)}&date=${today}`, {
                headers: { Authorization: `Bearer ${ahrefsKey}`, Accept: 'application/json' },
                signal: AbortSignal.timeout(3500),
              });
              if (!r.ok) return;
              const j = await r.json().catch(() => null);
              const drObj = j && j.domain_rating;
              if (drObj && Number.isFinite(Number(drObj.domain_rating))) {
                ahrefsDr = Math.round(Number(drObj.domain_rating));
                ahrefsRank = drObj.ahrefs_rank != null && Number.isFinite(Number(drObj.ahrefs_rank)) ? Number(drObj.ahrefs_rank) : null;
              }
            } catch {}
          })());
        }
        if (oprKey && cleanApex) {
          tasks.push((async () => {
            try {
              const r = await fetch(`https://openpagerank.com/api/v1.0/getPageRank?domains%5B0%5D=${encodeURIComponent(cleanApex)}`, {
                headers: { 'API-OPR': oprKey, Accept: 'application/json' },
                signal: AbortSignal.timeout(3500),
              });
              if (!r.ok) return;
              const j = await r.json().catch(() => null);
              const row = j && Array.isArray(j.response) ? j.response[0] : null;
              if (row && Number.isFinite(Number(row.page_rank_decimal))) {
                openPageRank = Number(Number(row.page_rank_decimal).toFixed(2));
                oprRank = row.rank != null && Number.isFinite(Number(row.rank)) ? Number(row.rank) : null;
              }
            } catch {}
          })());
        }
        if (cleanApex) {
          const rdapUrl = resolveRdapUrl(cleanApex);
          if (rdapUrl) {
            tasks.push((async () => {
              try {
                const r = await fetch(rdapUrl, {
                  headers: { 'User-Agent': 'KrayDigitalAudit/1.0', Accept: 'application/json' },
                  signal: AbortSignal.timeout(3500),
                });
                if (!r.ok) return;
                const j = await r.json().catch(() => null);
                const events = j && Array.isArray(j.events) ? j.events : [];
                const reg = events.find((e) => e && e.eventAction === 'registration');
                const exp = events.find((e) => e && e.eventAction === 'expiration');
                if (reg && reg.eventDate) {
                  registeredAt = String(reg.eventDate);
                  const ms = Date.now() - Date.parse(registeredAt);
                  if (Number.isFinite(ms) && ms > 0) domainAgeYears = Math.round((ms / (365.25 * 24 * 3600 * 1000)) * 10) / 10;
                }
                if (exp && exp.eventDate) expiresAt = String(exp.eventDate);
              } catch {}
            })());
          }
          tasks.push((async () => {
            try {
              const r = await fetch(`https://cloudflare-dns.com/dns-query?name=${encodeURIComponent(cleanApex)}&type=NS&do=1`, {
                headers: { Accept: 'application/dns-json' },
                signal: AbortSignal.timeout(2500),
              });
              if (!r.ok) return;
              const j = await r.json().catch(() => null);
              dnssec = Boolean(j && j.AD === true);
            } catch {}
          })());
          tasks.push((async () => {
            try {
              const r = await fetch(`https://tranco-list.eu/api/ranks/domain/${encodeURIComponent(cleanApex)}`, {
                headers: { Accept: 'application/json' },
                signal: AbortSignal.timeout(3000),
              });
              if (!r.ok) return;
              const j = await r.json().catch(() => null);
              const latest = j && Array.isArray(j.ranks) && j.ranks.length ? j.ranks[0] : null;
              if (latest && Number.isFinite(Number(latest.rank))) {
                trancoRank = Number(latest.rank);
                trancoDate = String(latest.date || '');
              }
            } catch {}
          })());
        }
        await Promise.all(tasks);
        const repData = { domain: cleanApex, ahrefsDr, ahrefsRank, ahrefsConfigured: Boolean(ahrefsKey), openPageRank, oprRank, oprConfigured: Boolean(oprKey), trancoRank, trancoDate, registeredAt, expiresAt, domainAgeYears, dnssec, checkAhrefsUrl };
        if (globalThis.__domainRepCache.size > 200) {
          const fk = globalThis.__domainRepCache.keys().next().value;
          if (fk) globalThis.__domainRepCache.delete(fk);
        }
        globalThis.__domainRepCache.set(cacheKey, { ts: Date.now(), data: repData });
        return repData;
      };
      const [robotsOk, sitemapOk, aRec, aaaaRec, nsRec, mxRec, txtRec, dmarcRec, reputation] = await Promise.all([
        checkSmallCF(`${origin}/robots.txt`),
        checkSmallCF(`${origin}/sitemap.xml`),
        dohCF(hostLower, 'A'),
        dohCF(hostLower, 'AAAA'),
        dohCF(apex, 'NS'),
        dohCF(apex, 'MX'),
        dohCF(apex, 'TXT'),
        dohCF(`_dmarc.${apex}`, 'TXT'),
        fetchReputationCF(apex),
      ]);
      const ipInfo = aRec[0] ? await ipInfoCF(aRec[0]) : null;
      const mxClean = mxRec.map((r) => r.replace(/^\d+\s+/, '').replace(/\.$/, '')).filter(Boolean);
      const dns = {
        apexDomain: apex,
        ips: aRec.slice(0, 6),
        ipv6: aaaaRec.slice(0, 3),
        ns: nsRec.slice(0, 6),
        mx: mxClean.slice(0, 4),
        dnsProvider: detectDnsProvCF(nsRec),
        mailProvider: detectMailProvCF(mxClean),
        hasSpf: txtRec.some((r) => /v=spf1/i.test(r)),
        hasDmarc: dmarcRec.some((r) => /v=dmarc1/i.test(r)),
        hosting: ipInfo?.org || ipInfo?.isp || '',
        country: ipInfo?.country || '',
        countryCode: ipInfo?.countryCode || '',
        city: ipInfo?.city || '',
      };
      const hl = html.toLowerCase();
      const srvHdr = resp.headers.get('server') || '';
      const powHdr = resp.headers.get('x-powered-by') || '';
      const srvL = srvHdr.toLowerCase(), powL = powHdr.toLowerCase();
      const genM = /<meta\b[^>]*name\s*=\s*["']generator["'][^>]*content\s*=\s*["']([^"']+)["']/i.exec(html);
      const generator = genM ? genM[1].trim() : '';
      const genL = generator.toLowerCase();
      const pushU = (arr, v) => { if (!arr.includes(v)) arr.push(v); };
      const cms = [], frameworks = [], cdnHosting = [], analytics = [];
      if (hl.includes('wp-content') || hl.includes('wp-includes') || genL.includes('wordpress') || resp.headers.get('x-pingback')) pushU(cms, 'WordPress');
      if (hl.includes('woocommerce') || genL.includes('woocommerce')) pushU(cms, 'WooCommerce');
      if (hl.includes('elementor')) pushU(cms, 'Elementor');
      if (hl.includes('cdn.shopify.com') || resp.headers.get('x-shopify-stage') || resp.headers.get('x-shopid')) pushU(cms, 'Shopify');
      if (hl.includes('catalog/view/theme') || hl.includes('index.php?route=')) pushU(cms, 'OpenCart');
      if (hl.includes('prestashop') || genL.includes('prestashop')) pushU(cms, 'PrestaShop');
      if (hl.includes('mage/cookies') || hl.includes('/static/version') || hl.includes('magento')) pushU(cms, 'Magento');
      if (hl.includes('bitrix/js') || hl.includes('bitrix/templates') || resp.headers.get('x-bitrix-composite')) pushU(cms, '1C-Bitrix');
      if (hl.includes('tildacdn') || hl.includes('tilda-blocks') || hl.includes('allrecords')) pushU(cms, 'Tilda');
      if (hl.includes('webflow.com') || hl.includes('w-mod-js') || genL.includes('webflow')) pushU(cms, 'Webflow');
      if (hl.includes('wixstatic.com') || resp.headers.get('x-wix-request-id') || genL.includes('wix.com')) pushU(cms, 'Wix');
      if (hl.includes('squarespace') || genL.includes('squarespace')) pushU(cms, 'Squarespace');
      if (hl.includes('/sites/default/files') || genL.includes('drupal') || resp.headers.get('x-drupal-cache')) pushU(cms, 'Drupal');
      if (genL.includes('joomla') || hl.includes('/media/jui/')) pushU(cms, 'Joomla');
      if (hl.includes('horoshop') || hl.includes('хорошоп')) pushU(cms, 'Horoshop');
      if (hl.includes('prom.ua') || hl.includes('uaprom')) pushU(cms, 'Prom.ua');
      if (hl.includes('cs-cart') || hl.includes('ty-mainbox')) pushU(cms, 'CS-Cart');
      if (hl.includes('modx') || genL.includes('modx')) pushU(cms, 'MODX');
      if (genL.includes('ghost') || hl.includes('/ghost/api')) pushU(cms, 'Ghost');
      if (genL.includes('mediawiki') || hl.includes('wgpagecontentlanguage') || hl.includes('/w/load.php')) pushU(cms, 'MediaWiki');
      if (genL.includes('datalife')) pushU(cms, 'DataLife Engine');
      if (hl.includes('__next') || hl.includes('_next/static')) pushU(frameworks, 'Next.js');
      if (hl.includes('__nuxt') || hl.includes('_nuxt/')) pushU(frameworks, 'Nuxt');
      if (hl.includes('react') || hl.includes('data-react') || hl.includes('__next')) pushU(frameworks, 'React');
      if (hl.includes('data-v-') || hl.includes('__vue') || hl.includes('vue.js') || hl.includes('vue.min.js')) pushU(frameworks, 'Vue.js');
      if (hl.includes('ng-version') || hl.includes('angular')) pushU(frameworks, 'Angular');
      if (hl.includes('sveltekit') || hl.includes('data-sveltekit')) pushU(frameworks, 'SvelteKit');
      if (hl.includes('astro-island') || genL.includes('astro')) pushU(frameworks, 'Astro');
      if (hl.includes('tailwind') || /class="[^"]*\b(flex|grid|rounded-xl|bg-slate-|text-slate-|px-4|py-2)\b/.test(html)) pushU(frameworks, 'Tailwind CSS');
      if (hl.includes('bootstrap')) pushU(frameworks, 'Bootstrap');
      if (hl.includes('jquery')) pushU(frameworks, 'jQuery');
      if (hl.includes('swiper')) pushU(frameworks, 'Swiper');
      if (hl.includes('gsap')) pushU(frameworks, 'GSAP');
      if (hl.includes('font-awesome') || hl.includes('fontawesome')) pushU(frameworks, 'Font Awesome');
      if (powL.includes('express')) pushU(frameworks, 'Express');
      if (powL.includes('php')) pushU(frameworks, powHdr.trim());
      if (powL.includes('asp.net')) pushU(frameworks, 'ASP.NET');
      if (resp.headers.get('cf-ray') || srvL.includes('cloudflare')) pushU(cdnHosting, 'Cloudflare');
      if (resp.headers.get('x-vercel-id') || srvL.includes('vercel')) pushU(cdnHosting, 'Vercel');
      if (resp.headers.get('x-nf-request-id') || srvL.includes('netlify')) pushU(cdnHosting, 'Netlify');
      if (resp.headers.get('x-amz-cf-id') || resp.headers.get('x-amz-cf-pop')) pushU(cdnHosting, 'AWS CloudFront');
      if (resp.headers.get('x-fastly-request-id') || resp.headers.get('fastly-io-info')) pushU(cdnHosting, 'Fastly');
      if (resp.headers.get('x-github-request-id') || srvL.includes('github.com')) pushU(cdnHosting, 'GitHub Pages');
      if (resp.headers.get('fly-request-id')) pushU(cdnHosting, 'Fly.io');
      if (resp.headers.get('x-render-origin-server')) pushU(cdnHosting, 'Render');
      if (resp.headers.get('x-shopify-stage')) pushU(cdnHosting, 'Shopify Hosting');
      if (resp.headers.get('x-wix-request-id')) pushU(cdnHosting, 'Wix Cloud');
      if (srvL.includes('litespeed')) pushU(cdnHosting, 'LiteSpeed');
      else if (srvL.includes('openresty')) pushU(cdnHosting, 'OpenResty');
      else if (srvL.includes('nginx')) pushU(cdnHosting, 'Nginx');
      else if (srvL.includes('apache')) pushU(cdnHosting, 'Apache');
      else if (srvL.includes('caddy')) pushU(cdnHosting, 'Caddy');
      else if (srvL.includes('iis')) pushU(cdnHosting, 'Microsoft IIS');
      if (hl.includes('googletagmanager.com/gtm.js') || hl.includes('gtm-')) pushU(analytics, 'Google Tag Manager');
      if (hl.includes('gtag/js') || hl.includes('google-analytics.com') || /g-[a-z0-9]{8,}/i.test(html)) pushU(analytics, 'Google Analytics (GA4)');
      if (hl.includes('connect.facebook.net') || hl.includes('fbq(')) pushU(analytics, 'Meta Pixel');
      if (hl.includes('analytics.tiktok.com') || hl.includes('ttq.load')) pushU(analytics, 'TikTok Pixel');
      if (hl.includes('clarity.ms')) pushU(analytics, 'Microsoft Clarity');
      if (hl.includes('static.hotjar.com')) pushU(analytics, 'Hotjar');
      if (hl.includes('static.cloudflareinsights.com')) pushU(analytics, 'Cloudflare Analytics');
      if (hl.includes('plausible.io')) pushU(analytics, 'Plausible');
      if (hl.includes('binotel')) pushU(analytics, 'Binotel');
      if (hl.includes('jivosite') || hl.includes('jivo.ru')) pushU(analytics, 'JivoSite');
      if (hl.includes('client.crisp.chat')) pushU(analytics, 'Crisp');
      if (hl.includes('widget.intercom.io')) pushU(analytics, 'Intercom');
      if (hl.includes('zdassets.com')) pushU(analytics, 'Zendesk');
      if (hl.includes('hs-scripts.com')) pushU(analytics, 'HubSpot');
      if (hl.includes('sendpulse')) pushU(analytics, 'SendPulse');
      if (hl.includes('keycrm')) pushU(analytics, 'KeyCRM');
      if (hl.includes('recaptcha') || hl.includes('hcaptcha') || hl.includes('challenges.cloudflare.com/turnstile')) pushU(analytics, 'CAPTCHA / Turnstile');
      const tech = { cms, frameworks, cdnHosting, analytics, server: srvHdr, poweredBy: powHdr, generator, isCustom: cms.length === 0 };

      const finalUrl = finalParsed.toString();
      const isHttps = finalUrl.startsWith('https://');
      const httpRedirectedToHttps = target.toString().startsWith('http://') && isHttps;
      const contentEncoding = (resp.headers.get('content-encoding') || '').toLowerCase();
      const hasCompression = /\b(br|gzip|zstd|deflate)\b/.test(contentEncoding);
      const cacheControl = resp.headers.get('cache-control') || '';
      const etag = resp.headers.get('etag') || '';
      const hsts = resp.headers.get('strict-transport-security') || '';
      const csp = resp.headers.get('content-security-policy') || '';
      const xContentType = resp.headers.get('x-content-type-options') || '';
      const xFrame = resp.headers.get('x-frame-options') || '';
      const referrerPolicy = resp.headers.get('referrer-policy') || '';
      const hasFrameProtection = Boolean(xFrame) || /frame-ancestors/i.test(csp);

      const headMatch = /<head\b[^>]*>([\s\S]*?)<\/head>/i.exec(html);
      const headHtml = headMatch ? headMatch[1] : html.slice(0, 15000);
      const htmlTagMatch = /<html\b([^>]*)>/i.exec(html);
      const htmlLang = htmlTagMatch ? getAttrCF(htmlTagMatch[1], 'lang') : '';
      const titleMatch = /<title\b[^>]*>([\s\S]*?)<\/title>/i.exec(html);
      const title = titleMatch ? decodeEntCF(stripTagsCF(titleMatch[1])) : '';
      const metaTags = html.match(/<meta\b[^>]*>/gi) || [];
      let description = '', viewport = '', robotsMeta = '', ogTitle = '', ogDescription = '', ogImage = '';
      for (const tag of metaTags) {
        const name = getAttrCF(tag, 'name').toLowerCase();
        const prop = getAttrCF(tag, 'property').toLowerCase();
        const content = decodeEntCF(getAttrCF(tag, 'content'));
        if (name === 'description' && !description) description = content;
        else if (name === 'viewport' && !viewport) viewport = content;
        else if (name === 'robots' && !robotsMeta) robotsMeta = content;
        else if (prop === 'og:title' && !ogTitle) ogTitle = content;
        else if (prop === 'og:description' && !ogDescription) ogDescription = content;
        else if (prop === 'og:image' && !ogImage) ogImage = content;
      }
      const linkTags = html.match(/<link\b[^>]*>/gi) || [];
      let canonical = '', favicon = '', hasHreflang = false, styleCount = 0;
      for (const tag of linkTags) {
        const rel = getAttrCF(tag, 'rel').toLowerCase();
        const href = getAttrCF(tag, 'href');
        if (rel === 'canonical' && href && !canonical) canonical = href;
        if (/\bicon\b|apple-touch-icon/.test(rel) && href && !favicon) favicon = href;
        if (rel === 'alternate' && getAttrCF(tag, 'hreflang')) hasHreflang = true;
        if (rel.includes('stylesheet') && href) styleCount += 1;
      }
      const h1s = (html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi) || []).map((m) => decodeEntCF(stripTagsCF(m))).filter(Boolean);
      const h2Count = (html.match(/<h2\b[^>]*>/gi) || []).length;
      const hasJsonLd = /<script\b[^>]*type\s*=\s*["']application\/ld\+json["'][^>]*>/i.test(html);
      const isNoindex = /\bnoindex\b/i.test(robotsMeta);
      const headScripts = headHtml.match(/<script\b[^>]*>/gi) || [];
      let blockingScripts = 0;
      for (const tag of headScripts) {
        if (!getAttrCF(tag, 'src')) continue;
        const type = getAttrCF(tag, 'type').toLowerCase();
        if (!/\basync\b/i.test(tag) && !/\bdefer\b/i.test(tag) && type !== 'module') blockingScripts += 1;
      }
      const allExternalScripts = (html.match(/<script\b[^>]*\bsrc\s*=/gi) || []).length;
      const imgTags = html.match(/<img\b[^>]*>/gi) || [];
      let imgsWithAlt = 0, imgsModern = 0, imgsLazy = 0, mixedContentCount = 0;
      for (const tag of imgTags) {
        const hasAlt = /\balt\s*=/i.test(tag);
        const altVal = getAttrCF(tag, 'alt');
        if (hasAlt && (altVal.length > 0 || /aria-hidden\s*=\s*["']true["']/i.test(tag) || /role\s*=\s*["']presentation["']/i.test(tag))) imgsWithAlt += 1;
        const src = (getAttrCF(tag, 'src') || getAttrCF(tag, 'data-src') || '').toLowerCase();
        if (/\.(webp|avif|svg)(\?|#|$)|^data:image\/(webp|avif|svg)/i.test(src)) imgsModern += 1;
        if (/loading\s*=\s*["']lazy["']/i.test(tag)) imgsLazy += 1;
        if (isHttps && /^http:\/\//i.test(src)) mixedContentCount += 1;
      }
      if (isHttps) {
        for (const tag of [...linkTags, ...(html.match(/<script\b[^>]*>/gi) || [])]) {
          const ref = getAttrCF(tag, 'href') || getAttrCF(tag, 'src');
          if (/^http:\/\//i.test(ref)) mixedContentCount += 1;
        }
      }
      const anchorTags = html.match(/<a\b[^>]*>[\s\S]*?<\/a>/gi) || [];
      let unsafeBlankLinks = 0, emptyControls = 0;
      let internalLinksCount = 0, externalLinksCount = 0;
      const extLinkMapCF = new Map();
      const pageHostNorm = finalParsed.hostname.toLowerCase().replace(/^www\./, '');
      for (const block of anchorTags) {
        const openMatch = /^<a\b[^>]*>/i.exec(block);
        const open = openMatch ? openMatch[0] : '';
        const rawHref = getAttrCF(open, 'href').trim();
        if (rawHref && !rawHref.startsWith('#') && !/^(javascript|mailto|tel|data|sms|viber|tg):/i.test(rawHref)) {
          try {
            const resolved = new URL(rawHref, finalUrl);
            if (resolved.protocol === 'http:' || resolved.protocol === 'https:') {
              const hNorm = resolved.hostname.toLowerCase().replace(/^www\./, '');
              if (pageHostNorm && hNorm === pageHostNorm) {
                internalLinksCount += 1;
              } else {
                externalLinksCount += 1;
                resolved.hash = '';
                const cleanUrl = resolved.toString();
                const rel = getAttrCF(open, 'rel').toLowerCase();
                const nofollow = /\bnofollow\b/.test(rel);
                const sponsored = /\bsponsored\b/.test(rel);
                const ugc = /\bugc\b/.test(rel);
                const targetBlank = getAttrCF(open, 'target').toLowerCase() === '_blank';
                const unsafeBlank = targetBlank && !rel.includes('noopener') && !rel.includes('noreferrer');
                const existing = extLinkMapCF.get(cleanUrl);
                if (existing) {
                  existing.occurrences += 1;
                  if (unsafeBlank) existing.unsafeBlank = true;
                } else {
                  const altM = /<img\b[^>]*\balt\s*=\s*["']([^"']+)["']/i.exec(block);
                  const anchor = (stripTagsCF(block) || getAttrCF(open, 'aria-label') || getAttrCF(open, 'title') || (altM ? altM[1] : '')).replace(/\s+/g, ' ').trim().slice(0, 60);
                  extLinkMapCF.set(cleanUrl, { url: cleanUrl, host: hNorm, anchor, occurrences: 1, nofollow, sponsored, ugc, targetBlank, unsafeBlank });
                }
              }
            }
          } catch {}
        }
        if (getAttrCF(open, 'target').toLowerCase() === '_blank') {
          const rel = getAttrCF(open, 'rel').toLowerCase();
          if (!rel.includes('noopener') && !rel.includes('noreferrer')) unsafeBlankLinks += 1;
        }
        if (!stripTagsCF(block) && !getAttrCF(open, 'aria-label') && !getAttrCF(open, 'title') && !/<img\b[^>]*\balt\s*=\s*["'][^"']+["']/i.test(block) && !/<title\b[^>]*>[^<]+<\/title>/i.test(block)) emptyControls += 1;
      }
      for (const block of (html.match(/<button\b[^>]*>[\s\S]*?<\/button>/gi) || [])) {
        const openMatch = /^<button\b[^>]*>/i.exec(block);
        const open = openMatch ? openMatch[0] : '';
        if (!stripTagsCF(block) && !getAttrCF(open, 'aria-label') && !getAttrCF(open, 'title')) emptyControls += 1;
      }
      const inputs = (html.match(/<input\b[^>]*>/gi) || []).filter((t) => !['hidden', 'submit', 'button', 'reset', 'image'].includes(getAttrCF(t, 'type').toLowerCase()));
      let labeledInputs = 0;
      for (const tag of inputs) {
        const id = getAttrCF(tag, 'id');
        const hasAria = Boolean(getAttrCF(tag, 'aria-label') || getAttrCF(tag, 'aria-labelledby') || getAttrCF(tag, 'placeholder') || getAttrCF(tag, 'title'));
        const hasFor = id ? new RegExp(`<label\\b[^>]*\\bfor\\s*=\\s*["']${id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}["']`, 'i').test(html) : false;
        if (hasAria || hasFor) labeledInputs += 1;
      }
      const hasMain = /<main\b/i.test(html), hasHeader = /<header\b/i.test(html), hasFooter = /<footer\b/i.test(html);
      const bodyMatch = /<body\b[^>]*>([\s\S]*?)<\/body>/i.exec(html);
      const bodyText = stripTagsCF(bodyMatch ? bodyMatch[1] : html);
      const wordCount = bodyText ? bodyText.split(/\s+/).filter((w) => w.length > 1).length : 0;
      const htmlSizeKb = Math.round((htmlBytes / 1024) * 10) / 10;
      const titleLen = title.length, descLen = description.length;
      const ogCount = (ogTitle ? 1 : 0) + (ogDescription ? 1 : 0) + (ogImage ? 1 : 0);
      const altPct = imgTags.length ? Math.round((imgsWithAlt / imgTags.length) * 100) : 100;
      const modernPct = imgTags.length ? Math.round((imgsModern / imgTags.length) * 100) : 100;
      const lazyPct = imgTags.length > 1 ? Math.round((imgsLazy / imgTags.length) * 100) : 100;

      const fin = (id, checks) => {
        const tagged = checks.map((c) => ({ ...c, status: c.points === c.maxPoints ? 'pass' : (c.points > 0 ? 'warn' : 'fail') }));
        const score = tagged.reduce((s, c) => s + c.points, 0);
        const maxScore = tagged.reduce((s, c) => s + c.maxPoints, 0);
        return {
          id, score, maxScore, pct: maxScore ? Math.round((score / maxScore) * 100) : 0,
          passCount: tagged.filter((c) => c.status === 'pass').length,
          warnCount: tagged.filter((c) => c.status === 'warn').length,
          failCount: tagged.filter((c) => c.status === 'fail').length,
          checks: tagged,
        };
      };

      const categories = [
        fin('seo', [
          { id: 'title', maxPoints: 5, points: titleLen >= 30 && titleLen <= 65 ? 5 : (titleLen > 0 ? 3 : 0), value: titleLen ? `${titleLen}` : '—' },
          { id: 'description', maxPoints: 4, points: descLen >= 70 && descLen <= 165 ? 4 : (descLen > 0 ? 2 : 0), value: descLen ? `${descLen}` : '—' },
          { id: 'h1', maxPoints: 4, points: h1s.length === 1 ? 4 : (h1s.length > 1 ? 2 : 0), value: `${h1s.length}` },
          { id: 'canonical', maxPoints: 2, points: canonical ? 2 : 0, value: canonical ? 'OK' : '—' },
          { id: 'robots_index', maxPoints: 2, points: isNoindex ? 0 : 2, value: isNoindex ? 'noindex' : 'index' },
          { id: 'robots_txt', maxPoints: 2, points: robotsOk ? 2 : 0, value: robotsOk ? '200 OK' : '—' },
          { id: 'sitemap_xml', maxPoints: 2, points: sitemapOk ? 2 : 0, value: sitemapOk ? '200 OK' : '—' },
          { id: 'schema_ld', maxPoints: 2, points: hasJsonLd ? 2 : 0, value: hasJsonLd ? 'JSON-LD' : '—' },
          { id: 'og_tags', maxPoints: 2, points: ogCount === 3 ? 2 : (ogCount > 0 ? 1 : 0), value: `${ogCount}/3` },
        ]),
        fin('speed', [
          { id: 'ttfb', maxPoints: 6, points: ttfbMs <= 500 ? 6 : (ttfbMs <= 1000 ? 4 : (ttfbMs <= 1800 ? 2 : 0)), value: `${ttfbMs} ms` },
          { id: 'html_size', maxPoints: 4, points: htmlSizeKb <= 80 ? 4 : (htmlSizeKb <= 180 ? 3 : (htmlSizeKb <= 350 ? 1 : 0)), value: `${htmlSizeKb} KB` },
          { id: 'compression', maxPoints: 4, points: hasCompression ? 4 : 0, value: hasCompression ? contentEncoding : 'none' },
          { id: 'cache_control', maxPoints: 3, points: (cacheControl || etag) ? 3 : 0, value: cacheControl ? (cacheControl.length > 28 ? `${cacheControl.slice(0, 27)}…` : cacheControl) : (etag ? 'ETag' : '—') },
          { id: 'blocking_scripts', maxPoints: 4, points: blockingScripts === 0 ? 4 : (blockingScripts <= 2 ? 2 : 0), value: `${blockingScripts}` },
          { id: 'modern_images', maxPoints: 2, points: imgTags.length === 0 || modernPct >= 50 ? 2 : (modernPct > 0 ? 1 : 0), value: imgTags.length ? `${modernPct}%` : '0 img' },
          { id: 'lazy_images', maxPoints: 2, points: imgTags.length <= 1 || lazyPct >= 50 ? 2 : (lazyPct > 0 ? 1 : 0), value: imgTags.length > 1 ? `${lazyPct}%` : 'OK' },
        ]),
        fin('security', [
          { id: 'https', maxPoints: 6, points: isHttps ? 6 : 0, value: isHttps ? 'HTTPS' : 'HTTP' },
          { id: 'hsts', maxPoints: 3, points: hsts ? 3 : 0, value: hsts ? 'OK' : '—' },
          { id: 'x_content_type', maxPoints: 2, points: /nosniff/i.test(xContentType) ? 2 : 0, value: xContentType || '—' },
          { id: 'x_frame', maxPoints: 3, points: hasFrameProtection ? 3 : 0, value: xFrame || (/frame-ancestors/i.test(csp) ? 'CSP' : '—') },
          { id: 'csp', maxPoints: 2, points: csp ? 2 : 0, value: csp ? 'OK' : '—' },
          { id: 'referrer_policy', maxPoints: 2, points: referrerPolicy ? 2 : 0, value: referrerPolicy || '—' },
          { id: 'mixed_content', maxPoints: 2, points: mixedContentCount === 0 ? 2 : 0, value: `${mixedContentCount}` },
        ]),
        fin('mobile', [
          { id: 'viewport', maxPoints: 5, points: /width\s*=\s*device-width/i.test(viewport) ? 5 : (viewport ? 2 : 0), value: viewport ? 'OK' : '—' },
          { id: 'favicon', maxPoints: 3, points: favicon ? 3 : 0, value: favicon ? 'OK' : '—' },
          { id: 'headings_h2', maxPoints: 2, points: h2Count > 0 ? 2 : 0, value: `${h2Count}` },
          { id: 'word_count', maxPoints: 3, points: wordCount >= 250 ? 3 : (wordCount >= 80 ? 2 : 0), value: `${wordCount}` },
          { id: 'external_links', maxPoints: 2, points: unsafeBlankLinks === 0 ? 2 : 0, value: unsafeBlankLinks ? `${unsafeBlankLinks} unsafe` : 'OK' },
        ]),
        fin('a11y', [
          { id: 'html_lang', maxPoints: 3, points: htmlLang ? 3 : 0, value: htmlLang || '—' },
          { id: 'img_alt', maxPoints: 4, points: imgTags.length === 0 || altPct === 100 ? 4 : (altPct >= 75 ? 2 : 0), value: imgTags.length ? `${altPct}%` : '0 img' },
          { id: 'landmarks', maxPoints: 3, points: hasMain && (hasHeader || hasFooter) ? 3 : ((hasMain || hasHeader || hasFooter) ? 1 : 0), value: [hasHeader ? 'header' : '', hasMain ? 'main' : '', hasFooter ? 'footer' : ''].filter(Boolean).join(', ') || '—' },
          { id: 'form_labels', maxPoints: 2, points: inputs.length === 0 || labeledInputs === inputs.length ? 2 : 0, value: inputs.length ? `${labeledInputs}/${inputs.length}` : '0' },
          { id: 'empty_controls', maxPoints: 3, points: emptyControls === 0 ? 3 : (emptyControls <= 3 ? 1 : 0), value: `${emptyControls}` },
        ]),
      ];
      const rawTotal = categories.reduce((s, c) => s + c.score, 0);
      const score = Math.max(1, Math.min(100, Math.round(rawTotal)));
      const grade = score >= 90 ? 'excellent' : (score >= 70 ? 'good' : (score >= 45 ? 'needs_work' : 'critical'));

      const inspectCodeCF = (rawHtml) => {
        const src = String(rawHtml || '');
        const srcLines = src.split(/\r?\n/);
        const lineStarts = [0];
        for (let i = 0; i < src.length; i++) if (src.charCodeAt(i) === 10) lineStarts.push(i + 1);
        const posOf = (idx) => {
          let lo = 0, hi = lineStarts.length - 1;
          while (lo < hi) { const mid = (lo + hi + 1) >> 1; if (lineStarts[mid] <= idx) lo = mid; else hi = mid - 1; }
          return { line: lo + 1, col: Math.max(0, idx - lineStarts[lo]) };
        };
        const issues = [];
        const push = (it) => { if (issues.length < 30) issues.push(it); };
        const maskNl = (s) => s.replace(/[^\n]/g, ' ');
        if (!/^\uFEFF?\s*<!doctype\s+html\b/i.test(src.slice(0, 400))) {
          push({ severity: 'error', code: 'missing_doctype', line: 1, col: 0, matchLen: 16, snippet: src.slice(0, 40).replace(/\s+/g, ' ').trim() || '(empty)' });
        }
        const openCmtIdx = src.lastIndexOf('<!--');
        if (openCmtIdx !== -1 && src.indexOf('-->', openCmtIdx + 4) === -1) {
          const p = posOf(openCmtIdx);
          push({ severity: 'error', code: 'unclosed_comment', line: p.line, col: p.col, matchLen: 4, snippet: '<!-- ...' });
        }
        let clean = src.replace(/<!--[\s\S]*?(?:-->|$)/g, maskNl);
        clean = clean.replace(/<(script|style|textarea|template|noscript|xmp)\b[^>]*>[\s\S]*?<\/\1>/gi, maskNl);
        const cleanNoSvg = clean.replace(/<svg\b[^>]*>[\s\S]*?<\/svg>/gi, maskNl);
        const tracked = new Set(['div', 'section', 'main', 'header', 'footer', 'nav', 'article', 'aside', 'form', 'table', 'ul', 'ol', 'a', 'button', 'p', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'select', 'head', 'body']);
        const landmarks = new Set(['main', 'article', 'section', 'header', 'footer', 'nav', 'aside', 'form', 'table', 'body', 'head']);
        const deprecated = new Set(['font', 'center', 'marquee', 'blink', 'big', 'strike', 'frameset', 'frame', 'acronym']);
        const stack = [];
        const onStack = new Map();
        const remOpen = new Map();
        const remClose = new Map();
        const idMap = new Map();
        let titleCount = 0, titlePos = { line: 1, col: 0 }, mainCount = 0, mainPos = { line: 1, col: 0 };
        const tokens = [];
        const tagRe = /<(\/?)([a-zA-Z][a-zA-Z0-9-]*)\b((?:"[^"]*"|'[^']*'|[^'">])*)>/g;
        let m;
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
        const incStack = (t) => onStack.set(t, (onStack.get(t) || 0) + 1);
        const decStack = (t) => onStack.set(t, Math.max(0, (onStack.get(t) || 0) - 1));
        const isMissingClose = (t) => (remClose.get(t) || 0) < (onStack.get(t) || 0) + (remOpen.get(t) || 0);
        const popTop = () => { const top = stack.pop(); if (top) decStack(top.tag); return top; };
        for (const tk of tokens) {
          const { isClose, tag, attrs, isSelf, snip, mLen } = tk;
          const p = { line: tk.line, col: tk.col };
          if (tracked.has(tag)) {
            if (isClose) remClose.set(tag, Math.max(0, (remClose.get(tag) || 0) - 1));
            else if (!isSelf) remOpen.set(tag, Math.max(0, (remOpen.get(tag) || 0) - 1));
          }
          if (!isClose) {
            if (deprecated.has(tag)) push({ severity: 'warn', code: 'deprecated_tag', line: p.line, col: p.col, matchLen: mLen, snippet: `<${tag}>`, detail: tag });
            if (tag === 'title') { titleCount += 1; if (titleCount === 2) titlePos = p; }
            if (tag === 'main' && !/\bhidden\b/i.test(attrs)) { mainCount += 1; if (mainCount === 2) mainPos = p; }
            const idM = /\bid\s*=\s*(?:"([^"]+)"|'([^']+)'|([^\s"'=<>`]+))/i.exec(attrs);
            const idV = (idM ? (idM[1] || idM[2] || idM[3] || '') : '').trim();
            if (idV && idM) { const ap = posOf(tk.attrsStart + idM.index); const arr = idMap.get(idV) || []; arr.push({ line: ap.line, col: ap.col, len: Math.min(idM[0].length, 80) }); idMap.set(idV, arr); }
            if (tag === 'img' || tag === 'iframe') {
              const srcM = /\bsrc\s*=\s*(?:""|'')/i.exec(attrs);
              if (srcM) { const ap = posOf(tk.attrsStart + srcM.index); push({ severity: 'warn', code: 'empty_attr', line: ap.line, col: ap.col, matchLen: srcM[0].length, snippet: snip, detail: 'src=""' }); }
            }
            if (tag === 'a') {
              const hrefEmptyM = /\bhref\s*=\s*(?:""|'')/i.exec(attrs);
              const hrefJsM = /\bhref\s*=\s*(?:"\s*javascript:[^"]*"|'\s*javascript:[^']*')/i.exec(attrs);
              if (hrefEmptyM) { const ap = posOf(tk.attrsStart + hrefEmptyM.index); push({ severity: 'warn', code: 'empty_attr', line: ap.line, col: ap.col, matchLen: hrefEmptyM[0].length, snippet: snip, detail: 'href=""' }); }
              else if (hrefJsM) { const ap = posOf(tk.attrsStart + hrefJsM.index); push({ severity: 'warn', code: 'js_void_href', line: ap.line, col: ap.col, matchLen: Math.min(hrefJsM[0].length, 80), snippet: snip }); }
            }
            if (!isSelf && tracked.has(tag)) {
              if ((tag === 'a' || tag === 'button') && stack.some((s) => s.tag === 'a' || s.tag === 'button')) {
                push({ severity: 'error', code: 'nested_interactive', line: p.line, col: p.col, matchLen: mLen, snippet: snip, detail: `<${tag}>` });
              }
              stack.push({ tag, line: p.line, col: p.col, len: mLen, snippet: snip });
              incStack(tag);
            }
          } else if (tracked.has(tag)) {
            if (stack.length && stack[stack.length - 1].tag === tag) {
              popTop();
            } else {
              const foundIdx = stack.map((s) => s.tag).lastIndexOf(tag);
              if (foundIdx === -1) push({ severity: 'error', code: 'unexpected_close', line: p.line, col: p.col, matchLen: mLen, snippet: `</${tag}>`, detail: `</${tag}>` });
              else {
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
                  for (const un of missed.slice(-2)) push({ severity: 'error', code: 'unclosed_tag', line: un.line, col: un.col, matchLen: un.len, snippet: un.snippet, detail: `<${un.tag}>`, closedBy: `</${tag}>` });
                }
              }
            }
          }
        }
        for (const un of stack.slice(0, 4)) push({ severity: 'error', code: 'unclosed_tag', line: un.line, col: un.col, matchLen: un.len, snippet: un.snippet, detail: `<${un.tag}>` });
        if (titleCount > 1) push({ severity: 'error', code: 'multiple_title', line: titlePos.line, col: titlePos.col, matchLen: 7, snippet: `<title> (${titleCount})`, count: titleCount });
        if (mainCount > 1) push({ severity: 'warn', code: 'multiple_main', line: mainPos.line, col: mainPos.col, matchLen: 5, snippet: `<main> (${mainCount})`, count: mainCount });
        const wpMenuDupes = [];
        for (const [idV, locs] of idMap.entries()) {
          if (locs.length > 1) {
            if (/^menu-item-/i.test(idV)) wpMenuDupes.push({ idVal: idV, line: locs[1].line, col: locs[1].col, len: locs[1].len });
            else push({ severity: 'error', code: 'duplicate_id', line: locs[1].line, col: locs[1].col, matchLen: locs[1].len, snippet: `id="${idV}"`, count: locs.length, detail: locs.slice(0, 4).map((x) => x.line).join(', ') });
          }
        }
        if (wpMenuDupes.length > 0) {
          const first = wpMenuDupes[0];
          const sample = wpMenuDupes.slice(0, 5).map((d) => d.idVal).join(', ') + (wpMenuDupes.length > 5 ? ', …' : '');
          issues.push({ severity: 'warn', code: 'duplicate_wp_menu_ids', line: first.line, col: first.col, matchLen: first.len, snippet: `id="menu-item-*" (${wpMenuDupes.length})`, count: wpMenuDupes.length, detail: sample });
        }
        const issuesWithContext = issues.map((it) => {
          const startLn = Math.max(1, it.line - 2);
          const endLn = Math.min(srcLines.length, it.line + 2);
          const context = [];
          for (let ln = startLn; ln <= endLn; ln++) {
            const rawLine = srcLines[ln - 1] ?? '';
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
        return { errorCount: issues.filter((i) => i.severity === 'error').length, warnCount: issues.filter((i) => i.severity === 'warn').length, issues: issuesWithContext };
      };
      const codeIssues = inspectCodeCF(html);

      const externalLinksCheck = await (async () => {
        const allEntries = Array.from(extLinkMapCF.values());
        const hostSet = new Set(allEntries.map((e) => e.host));
        const capped = allEntries.slice(0, 50);
        const MAX_CHECK = 16;
        const ua = 'Mozilla/5.0 (compatible; KrayDigitalAudit/1.0; +https://kraydigital.com/site-audit/)';
        const checkOne = async (rec) => {
          try {
            const parsed = new URL(rec.url);
            if ((parsed.protocol !== 'http:' && parsed.protocol !== 'https:') || isBlockedHost(parsed.hostname)) {
              return { ...rec, status: 0, state: 'blocked', redirectTo: '', ms: 0 };
            }
          } catch { return { ...rec, status: 0, state: 'broken', redirectTo: '', ms: 0 }; }
          const runFetch = async (method) => {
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
            const state = status >= 200 && status < 300 ? 'ok' : (status >= 300 && status < 400 ? 'redirect' : ([401, 403, 429, 999].includes(status) ? 'blocked' : 'broken'));
            return { ...rec, status, state, redirectTo, ms: res.ms };
          } catch {
            return { ...rec, status: 0, state: 'broken', redirectTo: '', ms: 0 };
          }
        };
        const toCheck = capped.slice(0, MAX_CHECK);
        const unchecked = capped.slice(MAX_CHECK).map((r) => ({ ...r, status: -1, state: 'unchecked', redirectTo: '', ms: 0 }));
        const checkedItems = [];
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
      })();

      const payloadStr = JSON.stringify({
        success: true,
        url: target.toString(),
        finalUrl,
        statusCode: resp.status,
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
        externalLinksCheck,
        scriptCount: allExternalScripts,
        styleCount,
        hasJsonLd,
        hasHreflang,
        codeIssues,
        score,
        grade,
        categories,
        meta: { title, description, canonical, lang: htmlLang, h1s: h1s.slice(0, 5), ogTitle, ogDescription, ogImage, favicon, robots: robotsMeta },
        securityHeaders: { hsts: Boolean(hsts), csp: Boolean(csp), xContentType: Boolean(/nosniff/i.test(xContentType)), xFrame: hasFrameProtection, referrerPolicy: Boolean(referrerPolicy) },
        dns,
        tech,
        reputation,
        fromCache: false,
        cacheAgeSec: 0,
        analyzedAt: new Date().toISOString(),
      });
      if (typeof caches !== 'undefined' && caches.default) {
        try {
          context.waitUntil(
            caches.default.put(
              edgeAuditKey,
              new Response(payloadStr, { headers: { 'Content-Type': 'application/json', 'Cache-Control': 'public, max-age=300' } }),
            ),
          );
        } catch {}
      }
      const authed = await isSiteAuditAuthedCF();
      if (!authed) {
        return new Response(JSON.stringify(buildSiteAuditTeaserCF(JSON.parse(payloadStr))), { headers: { ...corsHeaders, 'Cache-Control': 'no-store' } });
      }
      return new Response(payloadStr, { headers: { ...corsHeaders, 'Cache-Control': 'no-store' } });
    } catch (err) {
      clearTimeout(timer);
      const isAbort = err?.name === 'AbortError';
      return new Response(JSON.stringify({ success: false, errorCode: isAbort ? 'TIMEOUT' : 'FETCH_FAILED', error: err?.message || 'Failed to reach site' }), { status: isAbort ? 504 : 502, headers: corsHeaders });
    }
  }

  // === Personal Cabinet & Passwordless Auth (/api/auth/*, /api/cabinet/*) ===
  if (pathname.startsWith('/api/auth/') || pathname.startsWith('/api/cabinet/')) {
    const adminEmailEnv = String((env && env.ADMIN_EMAIL) || '').trim().toLowerCase();
    const adminTgIdEnv = String((env && env.TELEGRAM_ADMIN_CHAT_ID) || '').trim();
    const isHttpsReq = url.protocol === 'https:' || request.headers.get('x-forwarded-proto') === 'https';
    const CABINET_COOKIE = 'kray_session';
    const SESSION_TTL_MS = 30 * 24 * 60 * 60 * 1000;
    const CODE_TTL_MS = 10 * 60 * 1000;

    const jsonRes = (data, status = 200, extraHeaders = {}) =>
      new Response(JSON.stringify(data), {
        status,
        headers: { ...corsHeaders, 'Cache-Control': 'no-store', ...extraHeaders },
      });

    const sha256HexCF = async (input) => {
      const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(String(input)));
      return Array.from(new Uint8Array(digest)).map((b) => b.toString(16).padStart(2, '0')).join('');
    };

    const randomHexCF = (byteLen) => {
      const arr = new Uint8Array(byteLen);
      crypto.getRandomValues(arr);
      return Array.from(arr).map((b) => b.toString(16).padStart(2, '0')).join('');
    };

    const randomOtp6CF = () => {
      const arr = new Uint32Array(1);
      crypto.getRandomValues(arr);
      return String(100000 + (arr[0] % 900000));
    };

    const parseCookieHeader = (hdr) => {
      const out = {};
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

    const makeSessionCookie = (token, maxAgeSec) => {
      const parts = [
        `${CABINET_COOKIE}=${encodeURIComponent(token)}`,
        'Path=/',
        'HttpOnly',
        'SameSite=Lax',
        `Max-Age=${maxAgeSec}`,
      ];
      if (isHttpsReq) parts.push('Secure');
      return parts.join('; ');
    };

    const safeParseJson = (raw, fallback) => {
      try {
        const v = JSON.parse(String(raw || ''));
        return v && typeof v === 'object' ? v : fallback;
      } catch {
        return fallback;
      }
    };

    const sanitizePrefs = (input, existing) => {
      const allowed = ['pinnedRegion', 'nightMap', 'svitloProvider', 'svitloGroup', 'svitloCity', 'svitloStreet', 'svitloBuilding', 'lang'];
      const merged = { ...(existing && typeof existing === 'object' ? existing : {}) };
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

    const formatUserCF = (row) => {
      if (!row) return null;
      return {
        id: row.id,
        email: row.email || '',
        telegramId: row.telegram_id || '',
        telegramUsername: row.telegram_username || '',
        displayName: row.display_name || '',
        role: row.role || 'user',
        prefs: safeParseJson(row.prefs_json, {}),
        createdAt: row.created_at || '',
        lastLoginAt: row.last_login_at || '',
      };
    };

    const getAuthUserCF = async () => {
      if (!d1Db) return null;
      await ensureD1Schema(d1Db);
      const cookies = parseCookieHeader(request.headers.get('cookie'));
      const rawToken = cookies[CABINET_COOKIE];
      if (!rawToken || rawToken.length < 24) return null;
      const tokenHash = await sha256HexCF(rawToken);
      const sess = await d1Db.prepare('SELECT user_id, expires_at FROM user_sessions WHERE token_hash = ?').bind(tokenHash).first().catch(() => null);
      if (!sess || Number(sess.expires_at) < Date.now()) return null;
      const user = await d1Db.prepare('SELECT * FROM users WHERE id = ?').bind(sess.user_id).first().catch(() => null);
      if (!user) return null;
      return { user, tokenHash };
    };

    const createSessionCookieCF = async (userId) => {
      const token = randomHexCF(32);
      const tokenHash = await sha256HexCF(token);
      const nowMs = Date.now();
      const ua = String(request.headers.get('user-agent') || '').slice(0, 200);
      await d1Db.prepare('INSERT INTO user_sessions (token_hash, user_id, expires_at, created_at, user_agent) VALUES (?, ?, ?, ?, ?)')
        .bind(tokenHash, userId, nowMs + SESSION_TTL_MS, nowMs, ua).run();
      return makeSessionCookie(token, Math.floor(SESSION_TTL_MS / 1000));
    };

    const verifyTgInitDataCF = async (initDataStr) => {
      if (!tgBotToken || !initDataStr) return null;
      try {
        const params = new URLSearchParams(initDataStr);
        const hash = params.get('hash');
        if (!hash) return null;
        params.delete('hash');
        const authDate = Number(params.get('auth_date') || 0);
        if (!authDate || Math.abs(Math.floor(Date.now() / 1000) - authDate) > 86400) return null;
        const dataCheck = Array.from(params.entries())
          .sort((a, b) => a[0].localeCompare(b[0]))
          .map(([k, v]) => `${k}=${v}`)
          .join('\n');
        const enc = new TextEncoder();
        const webAppKey = await crypto.subtle.importKey('raw', enc.encode('WebAppData'), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
        const secretBytes = await crypto.subtle.sign('HMAC', webAppKey, enc.encode(tgBotToken));
        const sigKey = await crypto.subtle.importKey('raw', secretBytes, { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
        const sigBytes = await crypto.subtle.sign('HMAC', sigKey, enc.encode(dataCheck));
        const calcHex = Array.from(new Uint8Array(sigBytes)).map((b) => b.toString(16).padStart(2, '0')).join('');
        if (calcHex.length !== hash.length || calcHex !== hash.toLowerCase()) return null;
        const userJson = JSON.parse(params.get('user') || 'null');
        if (!userJson || !userJson.id) return null;
        return userJson;
      } catch {
        return null;
      }
    };

    if (!d1Db) {
      return jsonRes({ success: false, error: 'db_unavailable' }, 503);
    }
    await ensureD1Schema(d1Db);

    if (pathname.endsWith('/api/auth/me') && request.method === 'GET') {
      const auth = await getAuthUserCF();
      if (!auth) return jsonRes({ success: true, authenticated: false });
      return jsonRes({ success: true, authenticated: true, user: formatUserCF(auth.user) });
    }

    if (pathname.endsWith('/api/auth/logout') && request.method === 'POST') {
      const cookies = parseCookieHeader(request.headers.get('cookie'));
      const rawToken = cookies[CABINET_COOKIE];
      if (rawToken) {
        const tokenHash = await sha256HexCF(rawToken);
        await d1Db.prepare('DELETE FROM user_sessions WHERE token_hash = ?').bind(tokenHash).run().catch(() => {});
      }
      return jsonRes({ success: true }, 200, { 'Set-Cookie': makeSessionCookie('', 0) });
    }

    if (pathname.endsWith('/api/auth/email/start') && request.method === 'POST') {
      let body = {};
      try { body = await request.json(); } catch {}
      const email = String(body?.email || '').trim().toLowerCase().slice(0, 120);
      const name = String(body?.name || '').trim().slice(0, 60);
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
        return jsonRes({ success: false, error: 'invalid_email' }, 400);
      }
      const nowMs = Date.now();
      await d1Db.prepare('DELETE FROM auth_codes WHERE expires_at < ?').bind(nowMs).run().catch(() => {});
      const recent = await d1Db.prepare(
        'SELECT created_at FROM auth_codes WHERE provider = ? AND target = ? ORDER BY created_at DESC LIMIT 1'
      ).bind('email', email).first().catch(() => null);
      if (recent && nowMs - Number(recent.created_at) < 45000) {
        const waitSec = Math.max(1, Math.ceil((45000 - (nowMs - Number(recent.created_at))) / 1000));
        return jsonRes({ success: false, error: 'cooldown', waitSec }, 429);
      }
      const challengeId = randomHexCF(12);
      const code = randomOtp6CF();
      const codeHash = await sha256HexCF(`${challengeId}:${code}`);
      const currentAuth = await getAuthUserCF();
      const linkUserId = currentAuth ? currentAuth.user.id : '';
      const sheetResp = await syncToGoogleSheetsCF({
        type: 'send_email_code',
        email,
        code,
        name: name || email.split('@')[0],
      });
      if (!sheetResp || sheetResp.success === false) {
        return jsonRes({ success: false, error: 'email_send_failed' }, 502);
      }
      await d1Db.prepare(
        'INSERT INTO auth_codes (id, provider, target, code_hash, attempts, verified, link_user_id, expires_at, created_at) VALUES (?, ?, ?, ?, 0, 0, ?, ?, ?)'
      ).bind(challengeId, 'email', email, codeHash, linkUserId, nowMs + CODE_TTL_MS, nowMs).run();
      return jsonRes({ success: true, challengeId, expiresInSec: 600, cooldownSec: 45 });
    }

    if (pathname.endsWith('/api/auth/email/verify') && request.method === 'POST') {
      let body = {};
      try { body = await request.json(); } catch {}
      const challengeId = String(body?.challengeId || '').trim();
      const code = String(body?.code || '').replace(/\D+/g, '').trim();
      const displayNameInput = String(body?.name || '').trim().slice(0, 60);
      if (!challengeId || code.length !== 6) {
        return jsonRes({ success: false, error: 'invalid_code' }, 400);
      }
      const row = await d1Db.prepare('SELECT * FROM auth_codes WHERE id = ? AND provider = ?').bind(challengeId, 'email').first().catch(() => null);
      if (!row || Number(row.expires_at) < Date.now()) {
        return jsonRes({ success: false, error: 'expired' }, 400);
      }
      if (Number(row.attempts) >= 5) {
        await d1Db.prepare('DELETE FROM auth_codes WHERE id = ?').bind(challengeId).run().catch(() => {});
        return jsonRes({ success: false, error: 'too_many_attempts' }, 429);
      }
      const expectedHash = await sha256HexCF(`${challengeId}:${code}`);
      if (expectedHash !== row.code_hash) {
        await d1Db.prepare('UPDATE auth_codes SET attempts = attempts + 1 WHERE id = ?').bind(challengeId).run().catch(() => {});
        return jsonRes({ success: false, error: 'invalid_code' }, 400);
      }
      await d1Db.prepare('DELETE FROM auth_codes WHERE id = ?').bind(challengeId).run().catch(() => {});

      const email = String(row.target).toLowerCase();
      const nowIso = new Date().toISOString();
      let userRow = await d1Db.prepare('SELECT * FROM users WHERE email = ?').bind(email).first().catch(() => null);
      if (row.link_user_id && !userRow) {
        await d1Db.prepare('UPDATE users SET email = ?, last_login_at = ? WHERE id = ?').bind(email, nowIso, row.link_user_id).run().catch(() => {});
        userRow = await d1Db.prepare('SELECT * FROM users WHERE id = ?').bind(row.link_user_id).first().catch(() => null);
      } else if (row.link_user_id && userRow && userRow.id !== row.link_user_id) {
        return jsonRes({ success: false, error: 'email_already_linked' }, 409);
      }
      if (!userRow) {
        const newId = randomHexCF(12);
        const role = adminEmailEnv && email === adminEmailEnv ? 'admin' : 'user';
        const dName = displayNameInput || email.split('@')[0];
        await d1Db.prepare(
          'INSERT INTO users (id, email, display_name, role, prefs_json, created_at, last_login_at) VALUES (?, ?, ?, ?, ?, ?, ?)'
        ).bind(newId, email, dName, role, '{}', nowIso, nowIso).run();
        userRow = await d1Db.prepare('SELECT * FROM users WHERE id = ?').bind(newId).first();
      } else {
        const role = adminEmailEnv && email === adminEmailEnv ? 'admin' : userRow.role;
        await d1Db.prepare('UPDATE users SET last_login_at = ?, role = ? WHERE id = ?').bind(nowIso, role, userRow.id).run().catch(() => {});
        userRow = await d1Db.prepare('SELECT * FROM users WHERE id = ?').bind(userRow.id).first();
      }
      const cookie = await createSessionCookieCF(userRow.id);
      return jsonRes({ success: true, user: formatUserCF(userRow) }, 200, { 'Set-Cookie': cookie });
    }

    if (pathname.endsWith('/api/auth/telegram/start') && request.method === 'POST') {
      const nowMs = Date.now();
      await d1Db.prepare('DELETE FROM auth_codes WHERE expires_at < ?').bind(nowMs).run().catch(() => {});
      const challengeId = randomHexCF(10);
      const currentAuth = await getAuthUserCF();
      const linkUserId = currentAuth ? currentAuth.user.id : '';
      let botUser = tgBotUsername;
      if (!botUser && tgBotToken) {
        const me = await tgApiCF('getMe', {});
        if (me?.ok && me.result?.username) botUser = String(me.result.username);
      }
      const botConfigured = Boolean(tgBotToken && botUser);
      if (!botConfigured) {
        return jsonRes({ success: false, error: 'tg_not_configured' }, 503);
      }
      await d1Db.prepare(
        'INSERT INTO auth_codes (id, provider, target, code_hash, attempts, verified, link_user_id, expires_at, created_at) VALUES (?, ?, ?, ?, 0, 0, ?, ?, ?)'
      ).bind(challengeId, 'telegram', '', '', linkUserId, nowMs + CODE_TTL_MS, nowMs).run();
      return jsonRes({
        success: true,
        challengeId,
        botConfigured: true,
        botUrl: `https://t.me/${botUser}?start=login_${challengeId}`,
        expiresInSec: 600,
      });
    }

    if (pathname.endsWith('/api/auth/telegram/status') && request.method === 'GET') {
      const challengeId = String(url.searchParams.get('id') || '').trim();
      if (!challengeId) return jsonRes({ success: false, error: 'invalid_id' }, 400);
      const row = await d1Db.prepare('SELECT * FROM auth_codes WHERE id = ? AND provider = ?').bind(challengeId, 'telegram').first().catch(() => null);
      if (!row || Number(row.expires_at) < Date.now()) {
        return jsonRes({ success: false, expired: true, verified: false });
      }
      if (!Number(row.verified) && tgBotToken) {
        const offset = Number(globalThis.__cfTgOffset || 0);
        const upd = await tgApiCF('getUpdates', { offset, timeout: 0, allowed_updates: ['message'] });
        if (upd?.ok && Array.isArray(upd.result)) {
          for (const u of upd.result) {
            globalThis.__cfTgOffset = Math.max(Number(globalThis.__cfTgOffset || 0), Number(u.update_id) + 1);
            const msg = u.message;
            if (!msg || !msg.chat?.id) continue;
            const chatId = Number(msg.chat.id);
            const text = String(msg.text || '').trim();
            if (text.startsWith('/start login_')) {
              const targetSid = text.replace('/start login_', '').trim();
              const targetRow = await d1Db.prepare('SELECT id, expires_at FROM auth_codes WHERE id = ? AND provider = ?').bind(targetSid, 'telegram').first().catch(() => null);
              if (!targetRow || Number(targetRow.expires_at) < Date.now()) {
                await tgApiCF('sendMessage', { chat_id: chatId, text: '⏳ Термін дії посилання минув. Поверніться на сайт і спробуйте увійти ще раз.' });
                continue;
              }
              const tgUid = String(msg.from?.id || chatId);
              const uname = msg.from?.username ? `@${msg.from.username}` : '';
              const fullName = [msg.from?.first_name, msg.from?.last_name].filter(Boolean).join(' ').trim().slice(0, 60);
              await d1Db.prepare('UPDATE auth_codes SET verified = 1, tg_user_id = ?, tg_username = ?, tg_name = ? WHERE id = ?')
                .bind(tgUid, uname, fullName, targetSid).run().catch(() => {});
              await tgApiCF('sendMessage', { chat_id: chatId, text: '✅ Вхід у кабінет KRAY DIGITAL підтверджено!\nПоверніться у браузер — сесія відкриється автоматично.' });
            } else if (text.startsWith('/start verify_')) {
              const targetSid = text.replace('/start verify_', '').trim();
              globalThis.__cfVerifySessions = globalThis.__cfVerifySessions || new Map();
              const targetSess = globalThis.__cfVerifySessions.get(targetSid);
              if (targetSess && targetSess.expiresAt >= Date.now() && targetSess.contactType === 'telegram') {
                const uname = msg.from?.username ? `@${msg.from.username}` : `tg:${chatId}`;
                targetSess.verified = true;
                targetSess.verifiedValue = uname;
                await tgApiCF('sendMessage', { chat_id: chatId, text: `✅ Контакт ${uname} підтверджено!\n🔐 Ваш 4-значний код: ${targetSess.code}\nМожете повернутися на сайт — форма підтвердиться автоматично.` });
              }
            }
          }
        }
      }
      const fresh = await d1Db.prepare('SELECT * FROM auth_codes WHERE id = ? AND provider = ?').bind(challengeId, 'telegram').first().catch(() => null);
      if (!fresh || !Number(fresh.verified) || !fresh.tg_user_id) {
        return jsonRes({ success: true, verified: false });
      }
      await d1Db.prepare('DELETE FROM auth_codes WHERE id = ?').bind(challengeId).run().catch(() => {});
      const tgUid = String(fresh.tg_user_id);
      const tgUname = String(fresh.tg_username || '');
      const tgName = String(fresh.tg_name || '');
      const nowIso = new Date().toISOString();
      let userRow = await d1Db.prepare('SELECT * FROM users WHERE telegram_id = ?').bind(tgUid).first().catch(() => null);
      if (fresh.link_user_id && !userRow) {
        await d1Db.prepare('UPDATE users SET telegram_id = ?, telegram_username = ?, last_login_at = ? WHERE id = ?')
          .bind(tgUid, tgUname, nowIso, fresh.link_user_id).run().catch(() => {});
        userRow = await d1Db.prepare('SELECT * FROM users WHERE id = ?').bind(fresh.link_user_id).first().catch(() => null);
      } else if (fresh.link_user_id && userRow && userRow.id !== fresh.link_user_id) {
        return jsonRes({ success: false, error: 'telegram_already_linked' }, 409);
      }
      if (!userRow) {
        const newId = randomHexCF(12);
        const role = adminTgIdEnv && tgUid === adminTgIdEnv ? 'admin' : 'user';
        const dName = tgName || tgUname || `User ${tgUid.slice(-4)}`;
        await d1Db.prepare(
          'INSERT INTO users (id, telegram_id, telegram_username, display_name, role, prefs_json, created_at, last_login_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)'
        ).bind(newId, tgUid, tgUname, dName, role, '{}', nowIso, nowIso).run();
        userRow = await d1Db.prepare('SELECT * FROM users WHERE id = ?').bind(newId).first();
      } else {
        const role = adminTgIdEnv && tgUid === adminTgIdEnv ? 'admin' : userRow.role;
        await d1Db.prepare('UPDATE users SET telegram_username = ?, last_login_at = ?, role = ? WHERE id = ?')
          .bind(tgUname || userRow.telegram_username, nowIso, role, userRow.id).run().catch(() => {});
        userRow = await d1Db.prepare('SELECT * FROM users WHERE id = ?').bind(userRow.id).first();
      }
      const cookie = await createSessionCookieCF(userRow.id);
      return jsonRes({ success: true, verified: true, user: formatUserCF(userRow) }, 200, { 'Set-Cookie': cookie });
    }

    if (pathname.endsWith('/api/auth/telegram/webapp') && request.method === 'POST') {
      let body = {};
      try { body = await request.json(); } catch {}
      const tgUser = await verifyTgInitDataCF(String(body?.initData || ''));
      if (!tgUser) return jsonRes({ success: false, error: 'invalid_init_data' }, 401);
      const tgUid = String(tgUser.id);
      const tgUname = tgUser.username ? `@${tgUser.username}` : '';
      const tgName = [tgUser.first_name, tgUser.last_name].filter(Boolean).join(' ').trim().slice(0, 60);
      const nowIso = new Date().toISOString();
      let userRow = await d1Db.prepare('SELECT * FROM users WHERE telegram_id = ?').bind(tgUid).first().catch(() => null);
      if (!userRow) {
        const newId = randomHexCF(12);
        const role = adminTgIdEnv && tgUid === adminTgIdEnv ? 'admin' : 'user';
        await d1Db.prepare(
          'INSERT INTO users (id, telegram_id, telegram_username, display_name, role, prefs_json, created_at, last_login_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)'
        ).bind(newId, tgUid, tgUname, tgName || tgUname || `User ${tgUid.slice(-4)}`, role, '{}', nowIso, nowIso).run();
        userRow = await d1Db.prepare('SELECT * FROM users WHERE id = ?').bind(newId).first();
      } else {
        await d1Db.prepare('UPDATE users SET telegram_username = ?, last_login_at = ? WHERE id = ?')
          .bind(tgUname || userRow.telegram_username, nowIso, userRow.id).run().catch(() => {});
        userRow = await d1Db.prepare('SELECT * FROM users WHERE id = ?').bind(userRow.id).first();
      }
      const cookie = await createSessionCookieCF(userRow.id);
      return jsonRes({ success: true, user: formatUserCF(userRow) }, 200, { 'Set-Cookie': cookie });
    }

    // Protected /api/cabinet/* routes
    const auth = await getAuthUserCF();
    if (!auth) return jsonRes({ success: false, error: 'unauthorized' }, 401);
    const uid = auth.user.id;

    if (pathname.endsWith('/api/cabinet/profile') && request.method === 'PUT') {
      let body = {};
      try { body = await request.json(); } catch {}
      const displayName = String(body?.displayName || '').trim().slice(0, 60);
      if (!displayName) return jsonRes({ success: false, error: 'invalid_name' }, 400);
      await d1Db.prepare('UPDATE users SET display_name = ? WHERE id = ?').bind(displayName, uid).run();
      const updated = await d1Db.prepare('SELECT * FROM users WHERE id = ?').bind(uid).first();
      return jsonRes({ success: true, user: formatUserCF(updated) });
    }

    if (pathname.endsWith('/api/cabinet/prefs') && request.method === 'PUT') {
      let body = {};
      try { body = await request.json(); } catch {}
      const currentPrefs = safeParseJson(auth.user.prefs_json, {});
      const merged = sanitizePrefs(body?.prefs, currentPrefs);
      await d1Db.prepare('UPDATE users SET prefs_json = ? WHERE id = ?').bind(JSON.stringify(merged), uid).run();
      return jsonRes({ success: true, prefs: merged });
    }

    if (pathname.endsWith('/api/cabinet/audits') && request.method === 'GET') {
      const resRows = await d1Db.prepare(
        'SELECT id, url, score, summary_json, created_at FROM user_saved_audits WHERE user_id = ? ORDER BY created_at DESC, id DESC LIMIT 50'
      ).bind(uid).all().catch(() => ({ results: [] }));
      const audits = (resRows.results || []).map((r) => ({
        id: r.id,
        url: r.url,
        score: Number(r.score) || 0,
        summary: safeParseJson(r.summary_json, {}),
        createdAt: r.created_at,
      }));
      return jsonRes({ success: true, audits });
    }

    if (pathname.endsWith('/api/cabinet/audits') && request.method === 'POST') {
      let body = {};
      try { body = await request.json(); } catch {}
      const targetUrl = String(body?.url || '').trim().slice(0, 300);
      const score = Math.max(0, Math.min(100, Math.round(Number(body?.score) || 0)));
      if (!/^https?:\/\//i.test(targetUrl)) return jsonRes({ success: false, error: 'invalid_url' }, 400);
      const summary = body?.summary && typeof body.summary === 'object' ? body.summary : {};
      const compactSummary = {
        grade: String(summary.grade || '').slice(0, 8),
        ttfbMs: Number(summary.ttfbMs) || 0,
        cms: String(summary.cms || '').slice(0, 60),
        hosting: String(summary.hosting || '').slice(0, 60),
        categories: Array.isArray(summary.categories) ? summary.categories.slice(0, 6).map((c) => ({
          id: String(c.id || '').slice(0, 24),
          score: Number(c.score) || 0,
          max: Number(c.max) || 0,
        })) : [],
      };
      const prev = await d1Db.prepare(
        'SELECT id, url, score, created_at FROM user_saved_audits WHERE user_id = ? ORDER BY created_at DESC, id DESC LIMIT 1'
      ).bind(uid).first().catch(() => null);
      if (prev && prev.url === targetUrl && Number(prev.score) === score && (Date.now() - Date.parse(prev.created_at)) < 60000) {
        return jsonRes({ success: true, deduplicated: true, id: prev.id });
      }
      const nowIso = new Date().toISOString();
      const ins = await d1Db.prepare(
        'INSERT INTO user_saved_audits (user_id, url, score, summary_json, created_at) VALUES (?, ?, ?, ?, ?)'
      ).bind(uid, targetUrl, score, JSON.stringify(compactSummary), nowIso).run();
      await d1Db.prepare(
        'DELETE FROM user_saved_audits WHERE user_id = ? AND id NOT IN (SELECT id FROM user_saved_audits WHERE user_id = ? ORDER BY created_at DESC, id DESC LIMIT 100)'
      ).bind(uid, uid).run().catch(() => {});
      return jsonRes({ success: true, id: ins?.meta?.last_row_id || 0, createdAt: nowIso });
    }

    const delAuditMatch = pathname.match(/\/api\/cabinet\/audits\/(\d+)$/);
    if (delAuditMatch && request.method === 'DELETE') {
      const aid = Number(delAuditMatch[1]);
      await d1Db.prepare('DELETE FROM user_saved_audits WHERE id = ? AND user_id = ?').bind(aid, uid).run();
      return jsonRes({ success: true });
    }

    if (pathname.endsWith('/api/cabinet/leads') && request.method === 'GET') {
      if (auth.user.role === 'admin') {
        const rows = await d1Db.prepare(
          'SELECT id, created_at, name, contact, contact_type, verified, service, attachment_name FROM leads ORDER BY id DESC LIMIT 50'
        ).all().catch(() => ({ results: [] }));
        return jsonRes({ success: true, isAdmin: true, leads: rows.results || [] });
      }
      const contacts = [auth.user.email, auth.user.telegram_username].filter(Boolean).map((c) => String(c).toLowerCase());
      if (!contacts.length) return jsonRes({ success: true, isAdmin: false, leads: [] });
      const placeholders = contacts.map(() => '?').join(',');
      const rows = await d1Db.prepare(
        `SELECT id, created_at, name, contact, contact_type, verified, service, attachment_name FROM leads WHERE lower(contact) IN (${placeholders}) AND verified = 1 ORDER BY id DESC LIMIT 50`
      ).bind(...contacts).all().catch(() => ({ results: [] }));
      return jsonRes({ success: true, isAdmin: false, leads: rows.results || [] });
    }

    if (pathname.endsWith('/api/cabinet/embeds') && request.method === 'GET') {
      if (auth.user.role !== 'admin') return jsonRes({ success: false, error: 'forbidden' }, 403);
      const rows = await d1Db.prepare(
        'SELECT id, tool, host, page_path, embed_mode, lang, theme, accent, hits, first_seen, last_seen FROM embed_installs ORDER BY last_seen DESC LIMIT 200'
      ).all().catch(() => ({ results: [] }));
      const installs = rows.results || [];
      const cutoff = Date.now() - 14 * 24 * 3600 * 1000;
      const hosts = new Set();
      let active14d = 0;
      let totalHits = 0;
      for (const r of installs) {
        hosts.add(r.host);
        totalHits += Number(r.hits) || 0;
        if (Date.parse(r.last_seen) >= cutoff) active14d++;
      }
      return jsonRes({
        success: true,
        isAdmin: true,
        installs,
        summary: { totalHosts: hosts.size, totalPages: installs.length, active14d, totalHits },
      });
    }

    const delEmbedMatch = pathname.match(/\/api\/cabinet\/embeds\/(\d+)$/);
    if (delEmbedMatch && request.method === 'DELETE') {
      if (auth.user.role !== 'admin') return jsonRes({ success: false, error: 'forbidden' }, 403);
      await d1Db.prepare('DELETE FROM embed_installs WHERE id = ?').bind(Number(delEmbedMatch[1])).run().catch(() => {});
      return jsonRes({ success: true });
    }

    if (pathname.endsWith('/api/cabinet/account') && request.method === 'DELETE') {
      await d1Db.batch([
        d1Db.prepare('DELETE FROM user_sessions WHERE user_id = ?').bind(uid),
        d1Db.prepare('DELETE FROM user_saved_audits WHERE user_id = ?').bind(uid),
        d1Db.prepare('DELETE FROM users WHERE id = ?').bind(uid),
      ]);
      return jsonRes({ success: true }, 200, { 'Set-Cookie': makeSessionCookie('', 0) });
    }

    return jsonRes({ success: false, error: 'not_found' }, 404);
  }

  // === Embed Installation Ping (Privacy-friendly, no cookies/PII) ===
  if (pathname === '/api/embed-ping' && request.method === 'POST') {
    const pingHeaders = {
      ...corsHeaders,
      'Cache-Control': 'no-store',
    };
    try {
      if (!d1Db) return new Response(JSON.stringify({ ok: false, error: 'no_db' }), { status: 200, headers: pingHeaders });
      await ensureD1Schema(d1Db);
      let body = {};
      try {
        const txt = await request.text();
        if (txt && txt.length <= 2048) body = JSON.parse(txt);
      } catch {}

      const rawTool = String(body.tool || 'metal-calculator').toLowerCase().trim();
      const tool = /^[a-z0-9-]{1,40}$/.test(rawTool) ? rawTool : 'metal-calculator';

      const normHost = (val) => {
        const s = String(val || '').trim().toLowerCase();
        if (!s) return '';
        let h = s;
        if (h.includes('://')) {
          try { h = new URL(h).hostname.toLowerCase(); } catch { return ''; }
        }
        h = h.replace(/:\d+$/, '').replace(/^www\./, '').replace(/\.$/, '');
        if (!h || h.length > 120 || !/^[a-z0-9.-]+\.[a-z]{2,}$/.test(h)) return '';
        return h;
      };

      const refHdr = request.headers.get('referer') || '';
      const origHdr = request.headers.get('origin') || '';
      let host = normHost(body.host) || normHost(origHdr) || normHost(refHdr);
      const ignored = new Set(['kraydigital.com', 'kray-digital.pages.dev', 'localhost', '127.0.0.1']);
      if (!host || ignored.has(host) || host.endsWith('.kray-digital.pages.dev')) {
        return new Response(JSON.stringify({ ok: true, skipped: true }), { status: 200, headers: pingHeaders });
      }

      let pagePath = '/';
      const rawPath = String(body.path || '').trim();
      if (rawPath && rawPath.startsWith('/')) {
        pagePath = rawPath.split('?')[0].split('#')[0].slice(0, 180) || '/';
      } else if (refHdr) {
        try { pagePath = (new URL(refHdr).pathname || '/').slice(0, 180); } catch {}
      }

      const embedMode = body.embedMode === 'm.js' ? 'm.js' : 'iframe';
      const lang = (body.lang === 'ru' || body.lang === 'en') ? body.lang : 'uk';
      const theme = body.theme === 'light' ? 'light' : 'dark';
      const accentRaw = String(body.accent || '').replace('#', '').toLowerCase();
      const accent = /^[0-9a-f]{6}$/.test(accentRaw) ? accentRaw : '22d3ee';
      const nowIso = new Date().toISOString();

      const existingHost = await d1Db.prepare(
        'SELECT 1 AS found FROM embed_installs WHERE tool = ? AND host = ? LIMIT 1'
      ).bind(tool, host).first().catch(() => null);
      const isNewHost = !existingHost;

      await d1Db.prepare(
        `INSERT INTO embed_installs (tool, host, page_path, embed_mode, lang, theme, accent, hits, first_seen, last_seen)
         VALUES (?, ?, ?, ?, ?, ?, ?, 1, ?, ?)
         ON CONFLICT(tool, host, page_path) DO UPDATE SET
           hits = hits + 1,
           last_seen = excluded.last_seen,
           embed_mode = excluded.embed_mode,
           lang = excluded.lang,
           theme = excluded.theme,
           accent = excluded.accent`
      ).bind(tool, host, pagePath, embedMode, lang, theme, accent, nowIso, nowIso).run();

      if (isNewHost && tgBotToken && tgAdminChatId) {
        const tgMsg = [
          '🟢 Нова установка калькулятора металу',
          `Сайт: ${host}`,
          `Сторінка: ${pagePath}`,
          `Код: ${embedMode} • ${lang} • ${theme} • #${accent}`,
          `URL: https://${host}${pagePath}`,
        ].join('\n');
        const sendPromise = tgApiCF('sendMessage', {
          chat_id: tgAdminChatId,
          text: tgMsg,
          disable_web_page_preview: true,
        }).catch(() => {});
        if (context && typeof context.waitUntil === 'function') context.waitUntil(sendPromise);
      }

      return new Response(JSON.stringify({ ok: true, isNewHost }), { status: 200, headers: pingHeaders });
    } catch (e) {
      return new Response(JSON.stringify({ ok: false }), { status: 200, headers: pingHeaders });
    }
  }

  // === Delivery Calculator Live Fuel (Minfin UA), NBU Exchange Rates & OSRM Route Proxy ===
  if (pathname === '/api/delivery-rates' && request.method === 'GET') {
    const now = Date.now();
    if (globalThis.__deliveryRatesCache && now - globalThis.__deliveryRatesCache.ts < 3 * 3600 * 1000) {
      return new Response(JSON.stringify(globalThis.__deliveryRatesCache.data), {
        headers: { ...corsHeaders, 'Cache-Control': 'public, max-age=1800' },
      });
    }
    const out = {
      ok: true,
      fuel: { a95: 75.84, a92: 72.75, dt: 88.14, lpg: 56.13, cng: 55.80, ev: 23.49, evHome: 4.32 },
      fuelDate: '24.12.2026',
      fuelSource: 'fallback',
      cngSource: 'fallback',
      evSource: 'fallback',
      evPeriod: '',
      rates: { EUR: 48.0318, USD: 44.9557, PLN: 10.8484 },
      ratesDate: '25.12.2026',
      ratesSource: 'fallback',
      updatedAt: new Date().toISOString(),
    };
    const ua = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36';
    const fetchEvboostDc = async () => {
      const blogResp = await fetch('https://www.evboost.com.ua/blog', { headers: { 'User-Agent': ua } });
      if (!blogResp.ok) return { price: null, period: '' };
      const blogHtml = await blogResp.text();
      const mLink = /href=["'](\/blog\/tsiny-na-zariadku-[a-z0-9-]+)["']/i.exec(blogHtml);
      if (!mLink) return { price: null, period: '' };
      const postResp = await fetch(`https://www.evboost.com.ua${mLink[1]}`, { headers: { 'User-Agent': ua } });
      if (!postResp.ok) return { price: null, period: '' };
      const postHtml = await postResp.text();
      const text = postHtml.replace(/<script[\s\S]*?<\/script>/gi, ' ').replace(/<style[\s\S]*?<\/style>/gi, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
      const mPrice = /Індекс\s+швидкого\s+заряджання\s+EVBOOST[\s\S]{0,160}?(\d{1,2}[,.]\d{1,2})\s*грн/i.exec(text)
        || /DC\s*40\+[\s\S]{0,80}?(\d{1,2}[,.]\d{1,2})\s*грн/i.exec(text);
      if (!mPrice) return { price: null, period: '' };
      const val = parseFloat(mPrice[1].replace(',', '.'));
      const mPeriod = /Україна,\s*([0-9–\-]+\s+[а-яіїєґ]+\s+20\d{2})/i.exec(text);
      return { price: Number.isFinite(val) && val > 5 && val < 100 ? Number(val.toFixed(2)) : null, period: mPeriod ? mPeriod[1] : '' };
    };
    const [fuelRes, nbuRes, cngRes, evRes, evHomeRes] = await Promise.allSettled([
      fetch('https://index.minfin.com.ua/ua/markets/fuel/', { headers: { 'User-Agent': ua } }).then((r) => (r.ok ? r.text() : Promise.reject(new Error(`HTTP ${r.status}`)))),
      fetch('https://bank.gov.ua/NBUStatService/v1/statdirectory/exchange?json').then((r) => (r.ok ? r.json() : Promise.reject(new Error(`HTTP ${r.status}`)))),
      fetch('https://ukravtogaz.com/', { headers: { 'User-Agent': ua } }).then((r) => (r.ok ? r.text() : Promise.reject(new Error(`HTTP ${r.status}`)))),
      fetchEvboostDc(),
      fetch('https://index.minfin.com.ua/ua/tariff/electric/', { headers: { 'User-Agent': ua } }).then((r) => (r.ok ? r.text() : Promise.reject(new Error(`HTTP ${r.status}`)))),
    ]);
    if (fuelRes.status === 'fulfilled') {
      const map = { a95: 'a95', a92: 'a92', dt: 'dt', lpg: 'lpg' };
      const parsedFuel = {};
      const rowRe = /\/ua\/markets\/fuel\/(a95|a92|dt|lpg)\/[\s\S]{0,220}?<big>([\d\s,.]+)<\/big>/gi;
      let m;
      while ((m = rowRe.exec(fuelRes.value)) !== null) {
        const key = map[m[1].toLowerCase()];
        const val = parseFloat(m[2].replace(/\s+/g, '').replace(',', '.'));
        if (key && Number.isFinite(val) && val > 5 && val < 300) parsedFuel[key] = Number(val.toFixed(2));
      }
      const dateM = /Середні ціни на пальне по Україні[^0-9]{0,25}(\d{2}\.\d{2}\.\d{4})/i.exec(fuelRes.value);
      if (parsedFuel.a95 && parsedFuel.dt) {
        out.fuel = { ...out.fuel, ...parsedFuel };
        if (dateM) out.fuelDate = dateM[1];
        out.fuelSource = 'minfin';
      }
    }
    if (cngRes.status === 'fulfilled') {
      const t = cngRes.value.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
      const cm = /за\s*1\s*куб\.?\s*м\.?[^0-9]{0,30}(\d{1,3})\s*грн\.?\s*(\d{1,2})\s*коп/i.exec(t);
      if (cm) {
        const val = parseFloat(`${cm[1]}.${cm[2].padStart(2, '0')}`);
        if (Number.isFinite(val) && val > 10 && val < 200) {
          out.fuel.cng = Number(val.toFixed(2));
          out.cngSource = 'ukravtogaz';
        }
      }
    }
    if (evRes.status === 'fulfilled' && evRes.value && evRes.value.price) {
      out.fuel.ev = evRes.value.price;
      out.evSource = 'evboost';
      out.evPeriod = evRes.value.period || '';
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
      const got = {};
      let d = '';
      for (const row of nbuRes.value) {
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
    globalThis.__deliveryRatesCache = { ts: now, data: out };
    return new Response(JSON.stringify(out), {
      headers: { ...corsHeaders, 'Cache-Control': 'public, max-age=1800' },
    });
  }

  if (pathname === '/api/delivery-route' && request.method === 'GET') {
    const geocode = async (query) => {
      const q = String(query || '').trim().slice(0, 80);
      if (!q) return null;
      const headers = { 'User-Agent': 'KrayDigitalDeliveryCalc/1.0 (+https://kraydigital.com/delivery-calculator/)' };
      const urls = [
        `https://nominatim.openstreetmap.org/search?city=${encodeURIComponent(q)}&format=json&addressdetails=1&limit=5&accept-language=uk`,
        `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(q)}&format=json&addressdetails=1&limit=10&accept-language=uk`,
      ];
      for (const gUrl of urls) {
        const resp = await fetch(gUrl, { headers });
        if (!resp.ok) continue;
        const list = await resp.json();
        if (!Array.isArray(list) || !list.length) continue;
        const best = list.find((it) => it && it.class !== 'waterway' && it.addresstype !== 'river') || null;
        if (!best) continue;
        const lat = parseFloat(best.lat);
        const lon = parseFloat(best.lon);
        if (!Number.isFinite(lat) || !Number.isFinite(lon)) continue;
        const countryCode = String((best.address && best.address.country_code) || '').toUpperCase();
        return { name: String(best.name || best.display_name || q).split(',')[0].trim(), lat, lon, countryCode };
      }
      return null;
    };
    const lookupCC = async (lat, lon) => {
      try {
        const r = await fetch(`https://nominatim.openstreetmap.org/reverse?lat=${lat.toFixed(4)}&lon=${lon.toFixed(4)}&format=json&zoom=3`, {
          headers: { 'User-Agent': 'KrayDigitalDeliveryCalc/1.0 (+https://kraydigital.com/delivery-calculator/)' },
        });
        if (!r.ok) return '';
        const j = await r.json();
        return String((j && j.address && j.address.country_code) || '').toUpperCase();
      } catch {
        return '';
      }
    };
    try {
      let fLat = parseFloat(String(url.searchParams.get('fromLat') || ''));
      let fLon = parseFloat(String(url.searchParams.get('fromLon') || ''));
      let tLat = parseFloat(String(url.searchParams.get('toLat') || ''));
      let tLon = parseFloat(String(url.searchParams.get('toLon') || ''));
      let fromName = String(url.searchParams.get('from') || '').trim().slice(0, 80);
      let toName = String(url.searchParams.get('to') || '').trim().slice(0, 80);
      let fromCC = String(url.searchParams.get('fromCountry') || '').trim().toUpperCase().replace(/[^A-Z]/g, '').slice(0, 2);
      let toCC = String(url.searchParams.get('toCountry') || '').trim().toUpperCase().replace(/[^A-Z]/g, '').slice(0, 2);
      const hasF = Number.isFinite(fLat) && Number.isFinite(fLon) && Math.abs(fLat) <= 90 && Math.abs(fLon) <= 180;
      const hasT = Number.isFinite(tLat) && Number.isFinite(tLon) && Math.abs(tLat) <= 90 && Math.abs(tLon) <= 180;
      if (!hasF) {
        const g = await geocode(fromName);
        if (!g) return new Response(JSON.stringify({ ok: false, error: 'from_not_found' }), { status: 404, headers: corsHeaders });
        fLat = g.lat; fLon = g.lon; fromName = fromName || g.name; fromCC = fromCC || g.countryCode || '';
      }
      if (!hasT) {
        const g = await geocode(toName);
        if (!g) return new Response(JSON.stringify({ ok: false, error: 'to_not_found' }), { status: 404, headers: corsHeaders });
        tLat = g.lat; tLon = g.lon; toName = toName || g.name; toCC = toCC || g.countryCode || '';
      }
      if (!fromCC || !toCC) {
        const [rF, rT] = await Promise.all([
          fromCC ? Promise.resolve(fromCC) : lookupCC(fLat, fLon),
          toCC ? Promise.resolve(toCC) : lookupCC(tLat, tLon),
        ]);
        fromCC = rF; toCC = rT;
      }
      const uaHeaders = { 'User-Agent': 'KrayDigitalDeliveryCalc/1.0 (+https://kraydigital.com/delivery-calculator/)' };
      const osrmPath = `${fLon.toFixed(5)},${fLat.toFixed(5)};${tLon.toFixed(5)},${tLat.toFixed(5)}?overview=simplified&geometries=geojson`;
      const routeUrls = [
        `https://routing.openstreetmap.de/routed-car/route/v1/driving/${osrmPath}`,
        `https://router.project-osrm.org/route/v1/driving/${osrmPath}`,
      ];
      let route = null;
      let routeSource = 'osrm';
      for (const rUrl of routeUrls) {
        try {
          const rResp = await fetch(rUrl, { headers: uaHeaders });
          if (!rResp.ok) continue;
          const rJson = await rResp.json();
          const cand = rJson && rJson.routes && rJson.routes[0];
          if (cand && Number.isFinite(cand.distance)) {
            route = cand;
            routeSource = rUrl.includes('openstreetmap.de') ? 'fossgis' : 'osrm';
            break;
          }
        } catch {}
      }
      const crossBorder = Boolean(fromCC && toCC && fromCC !== toCC);
      if (!route) {
        return new Response(JSON.stringify({
          ok: false,
          error: 'osrm_unavailable',
          from: { name: fromName, lat: Number(fLat.toFixed(5)), lon: Number(fLon.toFixed(5)), countryCode: fromCC },
          to: { name: toName, lat: Number(tLat.toFixed(5)), lon: Number(tLon.toFixed(5)), countryCode: toCC },
          crossBorder,
        }), { status: 503, headers: corsHeaders });
      }
      const coords = Array.isArray(route.geometry && route.geometry.coordinates)
        ? route.geometry.coordinates.map((c) => [Number(c[1].toFixed(4)), Number(c[0].toFixed(4))])
        : [];
      return new Response(JSON.stringify({
        ok: true,
        distanceKm: Number((route.distance / 1000).toFixed(1)),
        durationMin: Math.round((route.duration || 0) / 60),
        from: { name: fromName, lat: Number(fLat.toFixed(5)), lon: Number(fLon.toFixed(5)), countryCode: fromCC },
        to: { name: toName, lat: Number(tLat.toFixed(5)), lon: Number(tLon.toFixed(5)), countryCode: toCC },
        crossBorder,
        geometry: coords,
        source: routeSource,
      }), { headers: { ...corsHeaders, 'Cache-Control': 'public, max-age=86400' } });
    } catch {
      return new Response(JSON.stringify({ ok: false, error: 'route_failed' }), { status: 502, headers: corsHeaders });
    }
  }

  if (pathname === '/api/delivery-reverse' && request.method === 'GET') {
    try {
      const lat = parseFloat(String(url.searchParams.get('lat') || ''));
      const lon = parseFloat(String(url.searchParams.get('lon') || ''));
      const rawLang = String(url.searchParams.get('lang') || 'uk').toLowerCase();
      const lang = rawLang === 'ru' || rawLang === 'en' ? rawLang : 'uk';
      if (!Number.isFinite(lat) || !Number.isFinite(lon) || Math.abs(lat) > 90 || Math.abs(lon) > 180) {
        return new Response(JSON.stringify({ ok: false, error: 'invalid_coords' }), { status: 400, headers: corsHeaders });
      }
      const revUrl = `https://nominatim.openstreetmap.org/reverse?lat=${lat.toFixed(5)}&lon=${lon.toFixed(5)}&format=json&zoom=10&accept-language=${lang}`;
      const resp = await fetch(revUrl, {
        headers: { 'User-Agent': 'KrayDigitalDeliveryCalc/1.0 (+https://kraydigital.com/delivery-calculator/)' },
      });
      if (!resp.ok) return new Response(JSON.stringify({ ok: false, error: 'reverse_unavailable' }), { status: 502, headers: corsHeaders });
      const json = await resp.json();
      const addr = (json && json.address) || {};
      const city = String(addr.city || addr.town || addr.village || addr.municipality || addr.county || (json && json.name) || '').trim();
      if (!city) return new Response(JSON.stringify({ ok: false, error: 'city_not_found' }), { status: 404, headers: corsHeaders });
      return new Response(JSON.stringify({
        ok: true,
        city,
        countryCode: String(addr.country_code || '').toUpperCase(),
        lat: Number(lat.toFixed(5)),
        lon: Number(lon.toFixed(5)),
        displayName: String((json && json.display_name) || city),
      }), { headers: { ...corsHeaders, 'Cache-Control': 'public, max-age=86400' } });
    } catch {
      return new Response(JSON.stringify({ ok: false, error: 'reverse_failed' }), { status: 502, headers: corsHeaders });
    }
  }

  if (pathname === '/api/delivery-city' && request.method === 'GET') {
    try {
      const q = String(url.searchParams.get('q') || '').trim().slice(0, 80);
      const rawLang = String(url.searchParams.get('lang') || 'uk').toLowerCase();
      const lang = rawLang === 'ru' || rawLang === 'en' ? rawLang : 'uk';
      if (q.length < 2) return new Response(JSON.stringify({ ok: true, items: [] }), { headers: corsHeaders });
      const pickBilingual = (nd, fallbackName) => {
        const ukN = String((nd && nd['name:uk']) || '').trim();
        const ruN = String((nd && nd['name:ru']) || '').trim();
        const enN = String((nd && (nd['name:en'] || nd.int_name)) || '').trim();
        const locN = String((nd && nd.name) || fallbackName || '').trim();
        const primary = lang === 'en' ? (enN || locN) : (lang === 'ru' ? (ruN || ukN || locN) : (ukN || ruN || locN));
        const alt = lang === 'en'
          ? ([ukN, ruN, locN].find((x) => x && x.toLowerCase() !== primary.toLowerCase() && /[а-яіїєґё]/i.test(x)) || '')
          : ([enN, locN].find((x) => x && x.toLowerCase() !== primary.toLowerCase() && /[a-z]/i.test(x)) || '');
        return { name: primary || fallbackName, altName: alt };
      };
      const uaHeaders = { 'User-Agent': 'KrayDigitalDeliveryCalc/1.0 (+https://kraydigital.com/delivery-calculator/)' };
      const langParam = lang === 'en' ? '&lang=en' : '';
      const [nomRes, pRes] = await Promise.allSettled([
        fetch(`https://nominatim.openstreetmap.org/search?city=${encodeURIComponent(q)}&format=json&addressdetails=1&namedetails=1&limit=4&accept-language=${lang}`, { headers: uaHeaders }).then((r) => (r.ok ? r.json() : [])),
        fetch(`https://photon.komoot.io/api/?q=${encodeURIComponent(q)}&limit=10&layer=city${langParam}`, { headers: uaHeaders }).then((r) => (r.ok ? r.json() : null)),
      ]);
      const items = [];
      const pushUnique = (cand) => {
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
          const bi = pickBilingual(it.namedetails, String(addr.city || addr.town || addr.village || it.name || '').trim());
          if (!bi.name) continue;
          const region = String(addr.state || addr.region || addr.county || '').trim();
          const country = String(addr.country || '').trim();
          pushUnique({ name: bi.name, altName: bi.altName, region: [region, country].filter(Boolean).join(', '), countryCode: String(addr.country_code || '').toUpperCase(), lat: Number(lat.toFixed(5)), lon: Number(lon.toFixed(5)) });
        }
      }
      const photonItems = [];
      if (pRes.status === 'fulfilled' && pRes.value && Array.isArray(pRes.value.features)) {
        for (const f of pRes.value.features) {
          const p = (f && f.properties) || {};
          if (p.osm_value === 'municipality' || p.osm_value === 'administrative') continue;
          const rawName = String(p.name || '').trim();
          if (!rawName) continue;
          const coords = f && f.geometry && f.geometry.coordinates;
          if (!Array.isArray(coords) || coords.length < 2) continue;
          const lon = parseFloat(coords[0]);
          const lat = parseFloat(coords[1]);
          if (!Number.isFinite(lat) || !Number.isFinite(lon)) continue;
          const region = String(p.state || p.county || '').trim();
          const country = String(p.country || '').trim();
          const osmId = p.osm_type && p.osm_id ? `${String(p.osm_type).toUpperCase()}${p.osm_id}` : '';
          photonItems.push({ name: rawName, altName: '', region: [region, country].filter(Boolean).join(', '), countryCode: String(p.countrycode || '').toUpperCase(), lat: Number(lat.toFixed(5)), lon: Number(lon.toFixed(5)), _osmId: osmId });
          if (photonItems.length >= 6) break;
        }
      }
      const needLookup = photonItems.filter((c) => !items.some((x) => Math.abs(x.lat - c.lat) < 0.12 && Math.abs(x.lon - c.lon) < 0.12) && /^[NWR]\d+$/.test(c._osmId));
      if (needLookup.length) {
        try {
          const lResp = await fetch(`https://nominatim.openstreetmap.org/lookup?osm_ids=${needLookup.map((x) => x._osmId).join(',')}&format=json&namedetails=1&accept-language=${lang}`, { headers: uaHeaders });
          if (lResp.ok) {
            const lList = await lResp.json();
            if (Array.isArray(lList)) {
              const byId = new Map();
              for (const row of lList) {
                const t = row && row.osm_type === 'relation' ? 'R' : (row && row.osm_type === 'way' ? 'W' : 'N');
                if (row && row.osm_id) byId.set(`${t}${row.osm_id}`, row);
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
      return new Response(JSON.stringify({ ok: true, items: items.slice(0, 6) }), { headers: { ...corsHeaders, 'Cache-Control': 'public, max-age=86400' } });
    } catch {
      return new Response(JSON.stringify({ ok: false, items: [] }), { status: 502, headers: corsHeaders });
    }
  }

  if (pathname === '/api/doc-company-lookup' && request.method === 'GET') {
    const raw = String(url.searchParams.get('edrpou') || '').replace(/\D+/g, '');
    if (raw.length === 10) {
      return new Response(JSON.stringify({
        ok: false,
        error: 'rnokpp_unsupported',
        message: 'Пошук працює для 8-значного ЄДРПОУ (ОКПО) юридичних осіб. Особистий РНОКПП ФОП введіть вручну.',
      }), { status: 400, headers: corsHeaders });
    }
    if (!/^\d{8}$/.test(raw)) {
      return new Response(JSON.stringify({
        ok: false,
        error: 'invalid_edrpou',
        message: 'Введіть коректний 8-значний код ЄДРПОУ (ОКПО).',
      }), { status: 400, headers: corsHeaders });
    }

    const docDecodeHtml = (str) => String(str || '')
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
    const docPrettifyQuotes = (name) => {
      let open = true;
      return docDecodeHtml(name).replace(/"/g, () => {
        const q = open ? '«' : '»';
        open = !open;
        return q;
      });
    };
    const docTitleCaseUa = (str) => {
      const s = docDecodeHtml(str);
      if (!s || /[a-zа-яіїєґ]/.test(s)) return s;
      return s.toLowerCase().replace(/(^|[\s\-«("'])([a-zа-яіїєґ])/g, (_m, p1, p2) => p1 + p2.toUpperCase());
    };
    const docDetectOrgType = (name, legalName) => {
      const full = `${name} ${legalName}`.toUpperCase();
      if (/^ФОП(?=$|[\s«"'.,])|ФІЗИЧНА ОСОБА/.test(full)) return { type: 'ФОП', directorTitle: 'ФОП' };
      if (/^(?:АТ|ПАТ|ПРАТ)(?=$|[\s«"'.,])|АКЦІОНЕРНЕ ТОВАРИСТВО/.test(full)) return { type: 'АТ', directorTitle: 'Голова правління' };
      if (/^ПП(?=$|[\s«"'.,])|ПРИВАТНЕ ПІДПРИЄМСТВО/.test(full)) return { type: 'ПП', directorTitle: 'Директор' };
      if (/^(?:БО|ГО|БФ)(?=$|[\s«"'.,])|БЛАГОДІЙН|ГРОМАДСЬКА ОРГАНІЗАЦІЯ/.test(full)) return { type: 'БО', directorTitle: 'Керівник' };
      return { type: 'ТОВ', directorTitle: 'Директор' };
    };

    const cacheKey = `v3:${raw}`;
    const cache = (globalThis.__docCompanyCache ||= new Map());
    const now = Date.now();
    const cached = cache.get(cacheKey);
    if (cached && now - cached.ts < 12 * 3600 * 1000) {
      return new Response(JSON.stringify({ ok: true, company: cached.data, cached: true }), {
        headers: { ...corsHeaders, 'Cache-Control': 'public, max-age=3600' },
      });
    }

    const uaHeaders = {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
      'Accept-Language': 'uk,en;q=0.9',
      'Accept': 'text/html,application/xhtml+xml',
    };

    const parseYouControlEnrichment = (html) => {
      if (/cf-challenge|turnstile|recaptcha|hcaptcha|just a moment/i.test(html)) return {};
      const out = {};
      const ipnMatch = html.match(/Індивідуальний податковий номер:[\s\S]{0,80}?(\d{10,12})/i);
      if (ipnMatch) out.ipn = ipnMatch[1];
      const telLinkMatch = html.match(/href=["']tel:([+\d][\d\s\-()]{6,20})["'][^>]*class=["'][^"']*phone-catalog-style/i)
        || html.match(/Контактна\s+інформація\s+юридичної\s+особи[\s\S]{0,450}?Телефон:\s*([+\d][\d\s\-()]{6,20})/i);
      if (telLinkMatch && !telLinkMatch[1].includes('*')) out.phone = docDecodeHtml(telLinkMatch[1]);
      const emailRow = html.match(/<td[^>]*>\s*E-mail:\s*<\/td>\s*<td[^>]*>([\s\S]*?)<\/td>/i);
      if (emailRow) {
        const rawEmail = docDecodeHtml(emailRow[1].replace(/<div[\s\S]*?<\/div>/gi, ' ').replace(/<[^>]+>/g, ' '));
        const em = rawEmail.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
        if (em && !rawEmail.includes('*') && !/youcontrol/i.test(em[0])) out.email = em[0].toLowerCase();
      }
      const webRow = html.match(/<td[^>]*>\s*(?:Веб-?сайт|Сайт):\s*<\/td>\s*<td[^>]*>([\s\S]*?)<\/td>/i);
      if (webRow) {
        const rawWeb = docDecodeHtml(webRow[1].replace(/<div[\s\S]*?<\/div>/gi, ' ').replace(/<[^>]+>/g, ' '));
        const wm = rawWeb.match(/(?:https?:\/\/)?(?:www\.)?[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}(?:\/[^\s]*)?/i);
        if (wm && !rawWeb.includes('*') && !/youcontrol/i.test(wm[0])) out.web = wm[0].replace(/^https?:\/\//i, '').replace(/\/$/, '');
      }
      return out;
    };

    const [pRes, ycRes] = await Promise.allSettled([
      fetch(`https://pravosvit.com.ua/company/${raw}`, { headers: uaHeaders }).then((r) => (r.ok ? r.text() : '')),
      fetch(`https://youcontrol.com.ua/catalog/company_details/${raw}/`, { headers: uaHeaders }).then((r) => (r.ok ? r.text() : '')),
    ]);

    let company = null;
    if (pRes.status === 'fulfilled' && pRes.value) {
      const html = pRes.value;
      if (!/cf-challenge|turnstile|recaptcha|hcaptcha|just a moment/i.test(html)) {
        let org = null;
        for (const m of html.matchAll(/<script[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)) {
          try {
            const parsed = JSON.parse(m[1].trim());
            if (parsed && parsed['@type'] === 'Organization' && parsed.identifier?.value === raw) {
              org = parsed;
              break;
            }
          } catch {}
        }
        if (org && org.name) {
          const kv = {};
          const rowRe = /<div\s+class="label-row"><span>([\s\S]*?)<\/span><b>([\s\S]*?)<\/b><\/div>/gi;
          let rm;
          while ((rm = rowRe.exec(html)) !== null) {
            const k = docDecodeHtml(rm[1].replace(/<[^>]+>/g, ' '));
            const v = docDecodeHtml(rm[2].replace(/<div\s+class="meta"[^>]*>[\s\S]*?<\/div>/gi, ' ').replace(/<[^>]+>/g, ' '));
            if (k && !kv[k]) kv[k] = v;
          }
          const name = docPrettifyQuotes(org.name || '');
          const legalName = docPrettifyQuotes(org.legalName || org.name || '');
          const { type, directorTitle } = docDetectOrgType(name, legalName);
          const vatRaw = kv['Платник ПДВ'] || '';
          const isVat = /^так(?=$|[\s,;.:!—–-])/i.test(vatRaw);
          const vatDate = (vatRaw.match(/\d{2}\.\d{2}\.\d{4}/) || [])[0] || '';
          company = {
            edrpou: raw,
            name,
            legalName,
            type,
            address: docDecodeHtml(kv['Юридична адреса'] || org.address?.streetAddress || ''),
            directorName: docTitleCaseUa(kv['Керівник'] || ''),
            directorTitle,
            status: kv['Статус'] || '',
            vatRegistered: isVat,
            taxStatus: isVat ? `Платник ПДВ${vatDate ? ` (з ${vatDate})` : ''}` : '',
            kved: kv['Основний КВЕД'] || '',
            regDate: kv['Дата реєстрації'] || org.foundingDate || '',
            source: 'pravosvit',
          };
        }
      }
    }

    if (!company) {
      try {
        const vResp = await fetch(`https://vkursi.pro/card/${raw}`, { headers: uaHeaders });
        if (vResp.ok) {
          const html = await vResp.text();
          if (!/cf-challenge|turnstile|recaptcha|hcaptcha|just a moment/i.test(html) && html.includes(raw)) {
            const name = docPrettifyQuotes(((html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i) || [])[1] || '').replace(/<[^>]+>/g, ' '));
            const kv = {};
            const dtRe = /<dt[^>]*>([\s\S]*?)<\/dt>\s*<dd[^>]*>([\s\S]*?)<\/dd>/gi;
            let dm;
            while ((dm = dtRe.exec(html)) !== null) {
              const k = docDecodeHtml(dm[1].replace(/<[^>]+>/g, ' '));
              const v = docDecodeHtml(dm[2].replace(/<[^>]+>/g, ' '));
              if (k && !kv[k]) kv[k] = v;
            }
            const directorName = docTitleCaseUa(kv['Керівник'] || '');
            if (name && !/не знайдено|not found|404/i.test(name) && (directorName || kv['Статус'])) {
              const legalName = docPrettifyQuotes(kv['Повна назва'] || name);
              const { type, directorTitle } = docDetectOrgType(name, kv['Організаційно-правова форма'] || legalName);
              const vatRaw = kv['ПДВ'] || '';
              const isVat = /платник пдв/i.test(vatRaw) && !/не є платником|анульовано/i.test(vatRaw);
              const vatDate = (vatRaw.match(/\d{2}\.\d{2}\.\d{4}/) || [])[0] || '';
              company = {
                edrpou: raw,
                name,
                legalName,
                type,
                address: docDecodeHtml(kv['Адреса'] || kv['Місцезнаходження'] || kv['Регіон'] || ''),
                directorName,
                directorTitle,
                status: kv['Статус'] || '',
                vatRegistered: isVat,
                taxStatus: isVat ? `Платник ПДВ${vatDate ? ` (з ${vatDate})` : ''}` : '',
                kved: kv['Основний КВЕД'] || '',
                regDate: kv['Дата реєстрації'] || '',
                source: 'vkursi',
              };
            }
          }
        }
      } catch {}
    }

    if (company) {
      const enrich = ycRes.status === 'fulfilled' && ycRes.value ? parseYouControlEnrichment(ycRes.value) : {};
      if (enrich.ipn && !company.ipn) company.ipn = enrich.ipn;
      if (enrich.phone && !company.phone) company.phone = enrich.phone;
      if (enrich.email && !company.email) company.email = enrich.email;
      if (enrich.web && !company.web) company.web = enrich.web;
      if (cache.size > 250) cache.clear();
      cache.set(cacheKey, { ts: now, data: company });
      return new Response(JSON.stringify({ ok: true, company }), {
        headers: { ...corsHeaders, 'Cache-Control': 'public, max-age=3600' },
      });
    }

    return new Response(JSON.stringify({
      ok: false,
      error: 'not_found',
      message: `Компанію з ЄДРПОУ ${raw} не знайдено у відкритих реєстрах.`,
    }), { status: 404, headers: corsHeaders });
  }

  return new Response(JSON.stringify({ error: 'Endpoint not found' }), { status: 404, headers: corsHeaders });
}
