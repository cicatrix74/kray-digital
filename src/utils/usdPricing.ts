import { useState, useEffect } from 'react';

export const DEFAULT_USD_UAH = 41.5;
const STORAGE_KEY = 'kray_usd_uah_rate';

let memoryRate: number | null = null;
let inflightPromise: Promise<number> | null = null;

function readCachedRate(): number {
  if (memoryRate !== null) return memoryRate;
  if (typeof window === 'undefined') return DEFAULT_USD_UAH;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      const r = Number(parsed?.rate);
      if (Number.isFinite(r) && r > 20 && r < 200) {
        memoryRate = r;
        return r;
      }
    }
  } catch {
    // ignore
  }
  return DEFAULT_USD_UAH;
}

async function fetchLiveUsdRate(): Promise<number> {
  if (inflightPromise) return inflightPromise;
  inflightPromise = fetch('/api/usd-rate')
    .then((r) => (r.ok ? r.json() : null))
    .then((data) => {
      const rate = Number(data?.rate);
      if (Number.isFinite(rate) && rate > 20 && rate < 200) {
        memoryRate = rate;
        try {
          window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ rate, ts: Date.now() }));
        } catch {
          // ignore
        }
        return rate;
      }
      return readCachedRate();
    })
    .catch(() => readCachedRate())
    .finally(() => {
      inflightPromise = null;
    });
  return inflightPromise;
}

export function useUsdRate(): number {
  const [rate, setRate] = useState<number>(() => readCachedRate());

  useEffect(() => {
    let active = true;
    fetchLiveUsdRate().then((liveRate) => {
      if (active && liveRate !== rate) {
        setRate(liveRate);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  return rate;
}

/** Convert USD amount to UAH using live rate and round up to nearest 500 UAH. */
export function calcUahFromUsd(usd: number, rate: number): number {
  if (usd <= 0) return 0;
  return Math.ceil((usd * rate) / 500) * 500;
}

/** Format UAH number as e.g. "11 500 ₴". */
export function formatUah(amount: number): string {
  const rounded = Math.max(0, Math.round(amount));
  return `${rounded.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} ₴`;
}
