(function () {
  var sc = document.currentScript;
  if (!sc) {
    var list = document.querySelectorAll('script[src*="/m.js"]');
    for (var i = 0; i < list.length; i++) {
      if (!list[i].getAttribute('data-kray-mc')) { sc = list[i]; break; }
    }
  }
  if (!sc || sc.getAttribute('data-kray-mc') || !sc.parentNode) return;
  sc.setAttribute('data-kray-mc', '1');

  var u;
  try { u = new URL(sc.src, location.href); } catch (e) { return; }
  var q = u.searchParams;
  var lang = q.get('l') || 'uk';
  if (lang !== 'ru' && lang !== 'en') lang = 'uk';
  var pfx = lang === 'uk' ? '' : lang + '/';

  var p = new URLSearchParams();
  p.set('embed', '1');
  p.set('via', 'mjs');
  var map = {
    t: 'theme', a: 'accent', bg: 'bg', pnl: 'panel', tx: 'text', br: 'border',
    f: 'font', r: 'radius', c: 'compact', lay: 'layout', p: 'profile', m: 'material',
    cur: 'currency', pu: 'punit', dp: 'defprice', lp: 'lockprice', dl: 'deflen',
    dq: 'defqty', dec: 'dec', sep: 'sep', pr: 'price', q: 'qty', sf: 'surface',
    in: 'info', sv: 'svg', sp: 'spec', rs: 'reset', dn: 'density',
    ps: 'profiles', ms: 'materials', b: 'brand', lg: 'logo'
  };
  for (var k in map) {
    if (!Object.prototype.hasOwnProperty.call(map, k)) continue;
    var val = q.get(k);
    if (val === null || val === '') continue;
    if (k === 'bg' && val === 'tr') val = 'transparent';
    p.set(map[k], val);
  }

  var isCompact = q.get('c') === '1';
  var showSvg = q.get('sv') !== '0';
  var showSpec = q.get('sp') !== '0';
  var autoH = q.get('ah') !== '0';
  var baseH = isCompact ? (showSvg ? 480 : 380) : (showSpec ? (showSvg ? 640 : 520) : (showSvg ? 520 : 420));
  var fixH = Math.max(320, Math.min(1800, parseInt(q.get('fh') || '', 10) || 640));
  var rad = parseInt(q.get('r') || '', 10);
  if (isNaN(rad) || rad < 0 || rad > 24) rad = 16;

  var width = q.get('w') || '100%';
  if (!/^(\d+(px|%))$/.test(width)) width = '100%';
  var align = q.get('al') || 'left';
  var sh = q.get('sh') || 'none';
  var shMap = { soft: '0 10px 30px -10px rgba(0,0,0,0.35)', strong: '0 20px 50px -12px rgba(0,0,0,0.55)' };
  var fb = q.get('fb') === '1';
  var brHex = q.get('br') || '';
  var brCol = /^[0-9a-f]{6}$/i.test(brHex) ? '#' + brHex : (q.get('t') === 'light' ? '#cbd5e1' : '#334155');
  var marginCss = width !== '100%' ? (align === 'center' ? 'margin:0 auto;' : (align === 'right' ? 'margin:0 0 0 auto;' : '')) : '';

  var id = 'kray-metal-calc';
  var idx = 2;
  while (document.getElementById(id)) { id = 'kray-metal-calc-' + idx++; }

  var f = document.createElement('iframe');
  f.id = id;
  f.src = u.origin + '/' + pfx + 'metal-calculator/?' + p.toString();
  f.title = lang === 'ru' ? 'Калькулятор металлопроката' : (lang === 'en' ? 'Metal Weight Calculator' : 'Калькулятор металопрокату');
  if (autoH) f.setAttribute('scrolling', 'no');
  if (p.get('bg') === 'transparent') f.setAttribute('allowtransparency', 'true');

  f.style.cssText = [
    'width:100%',
    'min-width:0',
    'box-sizing:border-box',
    width !== '100%' ? 'max-width:' + width : 'max-width:100%',
    autoH ? 'min-height:' + baseH + 'px' : 'height:' + fixH + 'px',
    fb ? 'border:1px solid ' + brCol : 'border:0',
    'border-radius:' + rad + 'px',
    shMap[sh] ? 'box-shadow:' + shMap[sh] : '',
    'display:block',
    autoH ? 'overflow:hidden' : 'overflow:auto',
    marginCss.replace(/;$/, '')
  ].filter(Boolean).join(';') + ';';

  sc.parentNode.insertBefore(f, sc);

  try {
    var pk = 'kray_mc_ping_' + (location.pathname || '/');
    if (!sessionStorage.getItem(pk)) {
      sessionStorage.setItem(pk, '1');
      var payload = JSON.stringify({
        tool: 'metal-calculator',
        host: location.hostname || '',
        path: location.pathname || '/',
        embedMode: 'm.js',
        lang: lang,
        theme: q.get('t') === 'light' ? 'light' : 'dark',
        accent: q.get('a') || '22d3ee'
      });
      var pingUrl = u.origin + '/api/embed-ping';
      if (navigator.sendBeacon) {
        navigator.sendBeacon(pingUrl, new Blob([payload], { type: 'text/plain' }));
      } else {
        fetch(pingUrl, { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: payload, keepalive: true }).catch(function () {});
      }
    }
  } catch (e) {}

  var brandSent = false;
  window.addEventListener('message', function (e) {
    if (!e.source || e.source !== f.contentWindow || !e.data || e.data.type !== 'kray-metal-calc-height') return;
    if (autoH && e.data.height > 280 && isFinite(e.data.height)) {
      f.style.minHeight = '0';
      f.style.height = Math.ceil(e.data.height) + 'px';
    }
    if (!brandSent) {
      brandSent = true;
      var img = document.querySelector('img.custom-logo,a.custom-logo-link img,.site-logo img,.logo img,[class*=logo] img') || document.querySelector('header img');
      var meta = document.querySelector('meta[property="og:site_name"]');
      var raw = img && (img.currentSrc || img.getAttribute('src') || '') || '';
      var ds = img && (img.getAttribute('data-src') || '') || '';
      var logo = /^data:/i.test(raw) ? ds : (raw || ds);
      try { if (logo) logo = new URL(logo, location.href).href; } catch (x) { logo = ''; }
      if (!/^https?:\/\//i.test(logo)) logo = '';
      var brand = (meta && meta.content || '').trim() || location.hostname.replace(/^www\./, '');
      if (logo || brand) f.contentWindow.postMessage({ type: 'kray-metal-calc-brand', brand: brand, logo: logo }, u.origin);
    }
  });
})();
