const RESTRICTED_RU_PATHS = /^\/(?:ru|en)?\/?(?:karta-trevog|grafiki-vidkluchen-svitla-v-dnipri-ta-dnipropotrovskoi-oblasti)(?:\/|$)/i;
const RU_CRAWLER_RE = /yandex|mail\.ru_bot|sputnikbot|rambler/i;

export async function onRequest(context) {
  const { request, next } = context;
  const url = new URL(request.url);

  if (!RESTRICTED_RU_PATHS.test(url.pathname)) {
    return next();
  }

  const country = String((request.cf && request.cf.country) || request.headers.get('cf-ipcountry') || '').toUpperCase();
  const ua = request.headers.get('user-agent') || '';

  if (country === 'RU' || RU_CRAWLER_RE.test(ua)) {
    return new Response(
      '<!doctype html><html lang="uk"><head><meta charset="utf-8"><meta name="robots" content="noindex,nofollow,noarchive"><title>403 Forbidden</title></head><body style="background:#0a0f1d;color:#e2e8f0;font-family:system-ui,sans-serif;display:flex;align-items:center;justify-content:center;min-height:100vh;margin:0;text-align:center;"><div><h1>403 — Доступ обмежено</h1><p>Ця сторінка недоступна у вашому регіоні.</p></div></body></html>',
      {
        status: 403,
        headers: {
          'Content-Type': 'text/html; charset=utf-8',
          'X-Robots-Tag': 'noindex, nofollow, noarchive',
          'Cache-Control': 'private, no-store',
          'Vary': 'CF-IPCountry, User-Agent',
        },
      }
    );
  }

  return next();
}
