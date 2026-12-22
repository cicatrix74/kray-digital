(function () {
  const HOTELS = [
    // Belek (7)
    { name: 'Regnum Carya', resort: 'Belek', starNum: 5, stars: '5★ Luxury', board: 'UAI', rating: 9.6, basePrice: 480, baseOcc: 88, coords: [36.8548, 31.0282] },
    { name: 'Maxx Royal Belek Golf Resort', resort: 'Belek', starNum: 5, stars: '5★ Luxury', board: 'Maxx AI', rating: 9.7, basePrice: 560, baseOcc: 91, coords: [36.8476, 31.0442] },
    { name: 'Cullinan Belek', resort: 'Belek', starNum: 5, stars: '5★ Luxury', board: 'UAI', rating: 9.6, basePrice: 495, baseOcc: 86, coords: [36.8535, 30.9865] },
    { name: 'Rixos Premium Belek', resort: 'Belek', starNum: 5, stars: '5★', board: 'UAI', rating: 9.4, basePrice: 360, baseOcc: 83, coords: [36.8351, 31.1142] },
    { name: 'Gloria Serenity Resort', resort: 'Belek', starNum: 5, stars: '5★', board: 'AI', rating: 9.5, basePrice: 340, baseOcc: 78, coords: [36.8364, 31.0928] },
    { name: 'Voyage Belek Golf & Spa', resort: 'Belek', starNum: 5, stars: '5★', board: 'UAI', rating: 9.5, basePrice: 330, baseOcc: 85, coords: [36.8462, 31.0325] },
    { name: 'Limak Arcadia Sport Resort', resort: 'Belek', starNum: 5, stars: '5★', board: 'UAI', rating: 8.9, basePrice: 205, baseOcc: 74, coords: [36.8442, 31.0598] },

    // Antalya / Lara (7)
    { name: 'Titanic Mardan Palace', resort: 'Antalya', starNum: 5, stars: '5★ Luxury', board: 'UAI', rating: 9.4, basePrice: 310, baseOcc: 79, coords: [36.8541, 30.9235] },
    { name: 'Delphin Imperial Lara', resort: 'Antalya', starNum: 5, stars: '5★', board: 'UAI', rating: 9.3, basePrice: 270, baseOcc: 86, coords: [36.8562, 30.8732] },
    { name: 'Concorde De Luxe Resort', resort: 'Antalya', starNum: 5, stars: '5★', board: 'UAI', rating: 9.1, basePrice: 225, baseOcc: 72, coords: [36.8568, 30.8648] },
    { name: 'Titanic Deluxe Lara', resort: 'Antalya', starNum: 5, stars: '5★', board: 'UAI', rating: 9.2, basePrice: 245, baseOcc: 81, coords: [36.8555, 30.8805] },
    { name: 'Lara Barut Collection', resort: 'Antalya', starNum: 5, stars: '5★ Luxury', board: 'UAI', rating: 9.6, basePrice: 325, baseOcc: 88, coords: [36.8558, 30.8602] },
    { name: 'Club Hotel Sera', resort: 'Antalya', starNum: 5, stars: '5★', board: 'UAI', rating: 8.6, basePrice: 155, baseOcc: 68, coords: [36.8531, 30.8185] },
    { name: 'Dogan Hotel (Kaleiçi)', resort: 'Antalya', starNum: 3, stars: '3★', board: 'BB', rating: 8.9, basePrice: 95, baseOcc: 64, coords: [36.8832, 30.7058] },

    // Kemer (7)
    { name: 'Maxx Royal Kemer Resort', resort: 'Kemer', starNum: 5, stars: '5★ Luxury', board: 'Maxx AI', rating: 9.7, basePrice: 590, baseOcc: 92, coords: [36.5742, 30.5835] },
    { name: 'NG Phaselis Bay', resort: 'Kemer', starNum: 5, stars: '5★ Luxury', board: 'UAI', rating: 9.6, basePrice: 440, baseOcc: 87, coords: [36.6328, 30.5628] },
    { name: 'Rixos Sungate', resort: 'Kemer', starNum: 5, stars: '5★', board: 'UAI', rating: 9.1, basePrice: 280, baseOcc: 81, coords: [36.6878, 30.5621] },
    { name: 'Nirvana Mediterranean Excellence', resort: 'Kemer', starNum: 5, stars: '5★', board: 'UAI', rating: 9.3, basePrice: 265, baseOcc: 74, coords: [36.6952, 30.5608] },
    { name: 'Crystal De Luxe Resort & Spa', resort: 'Kemer', starNum: 5, stars: '5★', board: 'UAI', rating: 8.8, basePrice: 155, baseOcc: 66, coords: [36.6054, 30.5582] },
    { name: 'Fame Residence Kemer & Spa', resort: 'Kemer', starNum: 5, stars: '5★', board: 'AI', rating: 8.7, basePrice: 140, baseOcc: 63, coords: [36.6025, 30.5655] },
    { name: 'Viking Star Hotel', resort: 'Kemer', starNum: 4, stars: '4★', board: 'AI', rating: 8.4, basePrice: 105, baseOcc: 58, coords: [36.6001, 30.5512] },

    // Side (6)
    { name: 'Voyage Sorgun', resort: 'Side', starNum: 5, stars: '5★', board: 'UAI', rating: 9.5, basePrice: 295, baseOcc: 87, coords: [36.7592, 31.4165] },
    { name: 'Barut Hemera', resort: 'Side', starNum: 5, stars: '5★', board: 'UAI', rating: 9.4, basePrice: 245, baseOcc: 77, coords: [36.7834, 31.3772] },
    { name: 'Acanthus & Cennet Barut', resort: 'Side', starNum: 5, stars: '5★', board: 'UAI', rating: 9.5, basePrice: 260, baseOcc: 71, coords: [36.7745, 31.3878] },
    { name: 'Alva Donna Beach Resort Comfort', resort: 'Side', starNum: 5, stars: '5★', board: 'UAI', rating: 9.1, basePrice: 210, baseOcc: 76, coords: [36.8142, 31.2985] },
    { name: 'Royal Dragon Hotel', resort: 'Side', starNum: 5, stars: '5★', board: 'UAI', rating: 9.0, basePrice: 215, baseOcc: 82, coords: [36.8035, 31.3412] },
    { name: 'Side Star Park Hotel', resort: 'Side', starNum: 4, stars: '4★', board: 'AI', rating: 8.8, basePrice: 120, baseOcc: 61, coords: [36.7782, 31.3834] },

    // Alanya (7)
    { name: 'Rubi Platinum Spa Resort', resort: 'Alanya', starNum: 5, stars: '5★', board: 'UAI', rating: 9.2, basePrice: 195, baseOcc: 74, coords: [36.6122, 31.7681] },
    { name: 'Granada Luxury Beach', resort: 'Alanya', starNum: 5, stars: '5★', board: 'UAI', rating: 9.0, basePrice: 170, baseOcc: 69, coords: [36.6175, 31.7604] },
    { name: 'Long Beach Resort & Spa', resort: 'Alanya', starNum: 5, stars: '5★', board: 'UAI', rating: 8.9, basePrice: 145, baseOcc: 62, coords: [36.6001, 31.7875] },
    { name: 'Utopia World Hotel', resort: 'Alanya', starNum: 5, stars: '5★', board: 'UAI', rating: 9.0, basePrice: 165, baseOcc: 71, coords: [36.4585, 32.1425] },
    { name: 'Sunprime C-Lounge Hotel', resort: 'Alanya', starNum: 4, stars: '4★', board: 'AI', rating: 9.1, basePrice: 125, baseOcc: 67, coords: [36.5332, 32.0365] },
    { name: 'Kleopatra Atlas Hotel', resort: 'Alanya', starNum: 4, stars: '4★', board: 'AI', rating: 8.5, basePrice: 95, baseOcc: 59, coords: [36.5448, 31.9885] },
    { name: 'Kleopatra Royal Palm Hotel', resort: 'Alanya', starNum: 3, stars: '3★', board: 'AI', rating: 8.1, basePrice: 80, baseOcc: 54, coords: [36.5512, 31.9722] },

    // Bodrum (6)
    { name: 'Lujo Hotel Bodrum', resort: 'Bodrum', starNum: 5, stars: '5★ Luxury', board: 'A la Carte AI', rating: 9.6, basePrice: 540, baseOcc: 89, coords: [37.1392, 27.5812] },
    { name: 'Mandarin Oriental Bodrum', resort: 'Bodrum', starNum: 5, stars: '5★ Luxury', board: 'BB', rating: 9.6, basePrice: 620, baseOcc: 84, coords: [37.1475, 27.4342] },
    { name: 'Titanic Luxury Collection Bodrum', resort: 'Bodrum', starNum: 5, stars: '5★', board: 'UAI', rating: 9.3, basePrice: 350, baseOcc: 73, coords: [37.1292, 27.5521] },
    { name: 'Voyage Torba', resort: 'Bodrum', starNum: 5, stars: '5★', board: 'UAI', rating: 9.5, basePrice: 375, baseOcc: 84, coords: [37.0812, 27.4545] },
    { name: 'La Blanche Resort & Spa', resort: 'Bodrum', starNum: 5, stars: '5★', board: 'UAI', rating: 8.8, basePrice: 185, baseOcc: 65, coords: [37.0012, 27.2585] },
    { name: 'Salmakis Resort & Spa', resort: 'Bodrum', starNum: 4, stars: '4★', board: 'AI', rating: 8.7, basePrice: 135, baseOcc: 61, coords: [37.0285, 27.4162] },

    // Marmaris / Fethiye (5)
    { name: 'D Maris Bay', resort: 'Marmaris', starNum: 5, stars: '5★ Luxury', board: 'BB', rating: 9.6, basePrice: 510, baseOcc: 82, coords: [36.7682, 28.0462] },
    { name: 'Hillside Beach Club', resort: 'Marmaris', starNum: 5, stars: '5★', board: 'FB+', rating: 9.6, basePrice: 410, baseOcc: 90, coords: [36.6138, 29.0835] },
    { name: 'Liberty Fabay', resort: 'Marmaris', starNum: 5, stars: '5★', board: 'UAI', rating: 9.2, basePrice: 230, baseOcc: 68, coords: [36.6872, 29.0645] },
    { name: 'TUI BLUE Grand Azur', resort: 'Marmaris', starNum: 5, stars: '5★', board: 'AI', rating: 9.0, basePrice: 180, baseOcc: 72, coords: [36.8442, 28.2545] },
    { name: 'Orka Sunlife Resort', resort: 'Marmaris', starNum: 4, stars: '4★', board: 'AI', rating: 8.6, basePrice: 120, baseOcc: 57, coords: [36.5665, 29.1392] },

    // Istanbul (5)
    { name: 'Çırağan Palace Kempinski', resort: 'Istanbul', starNum: 5, stars: '5★ Luxury', board: 'BB', rating: 9.6, basePrice: 580, baseOcc: 86, coords: [41.0436, 29.0158] },
    { name: 'Four Seasons Hotel Bosphorus', resort: 'Istanbul', starNum: 5, stars: '5★ Luxury', board: 'BB', rating: 9.6, basePrice: 550, baseOcc: 85, coords: [41.0424, 29.0092] },
    { name: 'Swissôtel The Bosphorus', resort: 'Istanbul', starNum: 5, stars: '5★', board: 'BB', rating: 9.2, basePrice: 265, baseOcc: 76, coords: [41.0402, 28.9985] },
    { name: 'Hilton Istanbul Bosphorus', resort: 'Istanbul', starNum: 5, stars: '5★', board: 'BB', rating: 8.9, basePrice: 220, baseOcc: 74, coords: [41.0428, 28.9905] },
    { name: 'Sura Hagia Sophia Hotel', resort: 'Istanbul', starNum: 4, stars: '4★', board: 'BB', rating: 8.8, basePrice: 130, baseOcc: 69, coords: [41.0085, 28.9765] }
  ];

  const SEASON_MULT = {
    low: { price: 0.62, occDelta: -26 },
    shoulder: { price: 1.0, occDelta: 0 },
    peak: { price: 1.42, occDelta: 11 }
  };

  let map = null;
  let markersLayer = null;
  let weatherLayer = null;
  let weatherVisible = true;
  let weatherResorts = [];
  const markersByName = {};
  const allHotelsMap = new Map();
  HOTELS.forEach((h) => allHotelsMap.set(h.name.toLowerCase(), h));

  const RESORT_CENTERS = {
    Antalya: [36.88, 30.75, 11],
    Belek: [36.85, 31.05, 12],
    Kemer: [36.62, 30.56, 11],
    Side: [36.78, 31.38, 12],
    Alanya: [36.55, 31.99, 11],
    Bodrum: [37.05, 27.43, 11],
    Marmaris: [36.78, 28.55, 10],
    Istanbul: [41.02, 28.99, 11],
    Izmir: [38.40, 26.85, 10],
    Kusadasi: [37.85, 27.26, 12],
    Cappadocia: [38.64, 34.83, 11],
    Trabzon: [40.99, 39.73, 11],
    Ankara: [39.92, 32.85, 11]
  };

  function inferNearestResort(lat, lon) {
    let best = 'Turkey';
    let bestDist = Infinity;
    for (const [key, coords] of Object.entries(RESORT_CENTERS)) {
      const d = (coords[0] - lat) ** 2 + (coords[1] - lon) ** 2;
      if (d < bestDist && d < 1.2) {
        bestDist = d;
        best = key;
      }
    }
    return best;
  }

  async function loadAllTurkeyHotels() {
    const badgeEl = document.getElementById('osmStatusBadge');
    try {
      const resp = await fetch('/turkey-hotels/turkey-hotels-all.json');
      if (resp.ok) {
        const list = await resp.json();
        if (Array.isArray(list)) {
          const seenNames = new Set(Array.from(allHotelsMap.values()).map((x) => `${x.name.toLowerCase()}|${x.coords[0].toFixed(2)}`));
          list.forEach((h) => {
            const k = String(h.name || '').toLowerCase();
            if (!k || !Array.isArray(h.coords)) return;
            const nameCoord = `${k}|${Number(h.coords[0]).toFixed(2)}`;
            if (seenNames.has(nameCoord)) return;
            seenNames.add(nameCoord);
            const mapKey = h.id || `${k}|${h.coords[0].toFixed(4)}|${h.coords[1].toFixed(4)}`;
            allHotelsMap.set(mapKey, h);
          });
          if (badgeEl) badgeEl.textContent = `🌍 База Туреччини: ${allHotelsMap.size} готелів`;
          render();
          return;
        }
      }
    } catch {}
    if (badgeEl) badgeEl.textContent = `🌍 У базі: ${allHotelsMap.size} готелів`;
  }

  function getComputedHotel(h, season) {
    const m = SEASON_MULT[season] || SEASON_MULT.shoulder;
    const price = Math.round((h.basePrice * m.price) / 5) * 5;
    const occ = Math.max(25, Math.min(98, h.baseOcc + m.occDelta));
    const status = occ > 85 ? 'red' : occ >= 70 ? 'yellow' : 'green';
    return { ...h, price, occ, status };
  }

  function initMap() {
    if (typeof L === 'undefined') return;
    map = L.map('turkeyHotelsMap', {
      center: [37.4, 31.2],
      zoom: 6,
      minZoom: 5,
      maxZoom: 15
    });
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap',
      maxZoom: 19
    }).addTo(map);
    markersLayer = L.layerGroup().addTo(map);
    weatherLayer = L.layerGroup().addTo(map);
    let moveTimer = null;
    map.on('moveend', () => {
      if (map.getZoom() >= 8) {
        clearTimeout(moveTimer);
        moveTimer = setTimeout(render, 120);
      }
    });
  }

  function weatherEmoji(code) {
    if (code == null) return '🌡️';
    if (code === 0) return '☀️';
    if (code <= 3) return '⛅';
    if (code <= 48) return '🌫️';
    if (code <= 67 || (code >= 80 && code <= 82)) return '🌧️';
    if (code <= 77) return '❄️';
    return '⛈️';
  }

  function updateWeatherStats() {
    const airEl = document.getElementById('statAirTemp');
    const seaEl = document.getElementById('statSeaTemp');
    if (!airEl || !seaEl || !weatherResorts.length) return;
    const resort = document.getElementById('resortFilter')?.value || 'all';
    const item = weatherResorts.find((r) => r.id === (resort === 'all' ? 'Antalya' : resort)) || weatherResorts[0];
    if (!item) return;
    airEl.textContent = item.airTemp != null ? `${Math.round(item.airTemp)}°C` : '—';
    seaEl.textContent = item.seaTemp != null ? `${Math.round(item.seaTemp)}°C` : '—';
  }

  function renderWeatherMarkers() {
    if (!weatherLayer) return;
    weatherLayer.clearLayers();
    if (!weatherVisible || !weatherResorts.length) return;
    weatherResorts.forEach((w) => {
      const ico = weatherEmoji(w.weatherCode);
      const airTxt = w.airTemp != null ? `${Math.round(w.airTemp)}°` : '—';
      const seaHtml = w.seaTemp != null ? `<span class="w-sea">🌊 ${Math.round(w.seaTemp)}°</span>` : '';
      const marker = L.marker([w.lat, w.lon], {
        zIndexOffset: 600,
        icon: L.divIcon({
          className: 'weather-pin-wrap',
          html: `<div class="weather-pin"><span>${ico} ${w.label}:</span><span class="w-air">${airTxt}</span>${seaHtml}</div>`,
          iconSize: [0, 0]
        })
      });
      marker.bindPopup(`
        <div style="min-width:190px;font-family:Inter,sans-serif;">
          <strong style="font-size:14px;">${ico} ${w.label}</strong><br>
          <div style="margin-top:6px;font-size:13px;line-height:1.55;">
            Повітря зараз: <strong>${w.airTemp != null ? `${w.airTemp}°C` : '—'}</strong><br>
            Море зараз: <strong>${w.seaTemp != null ? `${w.seaTemp}°C` : 'немає виходу до моря'}</strong>
          </div>
          <div style="margin-top:5px;font-size:11px;color:#64748b;">Дані Open-Meteo (Live)</div>
        </div>
      `);
      marker.addTo(weatherLayer);
    });
  }

  async function loadTurkeyWeather() {
    try {
      const resp = await fetch('/api/turkey-weather');
      if (resp.ok) {
        const json = await resp.json();
        if (json?.success && Array.isArray(json.resorts)) {
          weatherResorts = json.resorts;
          updateWeatherStats();
          renderWeatherMarkers();
          return;
        }
      }
    } catch {}
  }

  function getAutoSeason() {
    const m = new Date().getMonth() + 1;
    if (m === 7 || m === 8) return 'peak';
    if (m >= 11 || m <= 3) return 'low';
    return 'shoulder';
  }

  function getDefaultDates() {
    const now = new Date();
    const inDate = new Date(now.getTime() + 14 * 86400000);
    const outDate = new Date(now.getTime() + 21 * 86400000);
    const fmt = (d) => d.toISOString().slice(0, 10);
    return { checkin: fmt(inDate), checkout: fmt(outDate) };
  }

  function buildHotelLinks(h) {
    const { checkin, checkout } = getDefaultDates();
    const bookingUrl = `https://www.booking.com/searchresults.html?ss=${encodeURIComponent(h.name + ' ' + h.resort + ' Turkey')}&checkin=${checkin}&checkout=${checkout}&group_adults=2&no_rooms=1`;
    const googleUrl = `https://www.google.com/travel/hotels?q=${encodeURIComponent(h.name + ' ' + h.resort + ' ' + checkin + ' to ' + checkout)}`;
    return { bookingUrl, googleUrl };
  }

  function render() {
    const resort = document.getElementById('resortFilter').value;
    const season = document.getElementById('seasonFilter').value;
    const starsFilter = document.getElementById('starsFilter').value;
    const occMode = document.getElementById('occFilter').value;
    const maxPrice = Number(document.getElementById('maxPriceRange').value);
    const query = (document.getElementById('hotelSearchInput').value || '').trim().toLowerCase();
    const sortMode = document.getElementById('sortHotels').value;

    document.getElementById('maxPriceVal').textContent = `$${maxPrice}`;

    let list = Array.from(allHotelsMap.values()).map((h) => getComputedHotel(h, season)).filter((h) => {
      if (resort !== 'all' && h.resort !== resort) return false;
      if (starsFilter === '5lux' && h.stars !== '5★ Luxury') return false;
      if (starsFilter === '5' && h.starNum !== 5) return false;
      if (starsFilter === '4' && h.starNum !== 4) return false;
      if (starsFilter === '3' && h.starNum !== 3) return false;
      if (h.price > maxPrice) return false;
      if (occMode === 'available' && h.occ >= 75) return false;
      if (occMode === 'limited' && (h.occ < 75 || h.occ > 88)) return false;
      if (occMode === 'hot' && h.occ <= 88) return false;
      if (query && !h.name.toLowerCase().includes(query) && !h.resort.toLowerCase().includes(query)) return false;
      return true;
    });

    list.sort((a, b) => {
      if (sortMode === 'price-asc') return a.price - b.price;
      if (sortMode === 'price-desc') return b.price - a.price;
      if (sortMode === 'occ-asc') return a.occ - b.occ;
      return b.rating - a.rating;
    });

    document.getElementById('statShownCount').textContent = String(list.length);
    const avgPrice = list.length ? Math.round(list.reduce((s, x) => s + x.price, 0) / list.length) : 0;
    const avgOcc = list.length ? Math.round(list.reduce((s, x) => s + x.occ, 0) / list.length) : 0;
    document.getElementById('statAvgPrice').textContent = list.length ? `$${avgPrice}` : '—';
    document.getElementById('statAvgOcc').textContent = list.length ? `${avgOcc}%` : '—';

    if (markersLayer) {
      markersLayer.clearLayers();
      Object.keys(markersByName).forEach((k) => delete markersByName[k]);

      let pinCandidates = list;
      if (map && map.getZoom() >= 8 && !query) {
        const bounds = map.getBounds().pad(0.15);
        const inView = list.filter((h) => bounds.contains(h.coords));
        if (inView.length > 0) pinCandidates = inView;
      }

      pinCandidates.slice(0, 350).forEach((h) => {
        const pinCls = h.status === 'red' ? 'pin-red' : h.status === 'yellow' ? 'pin-yellow' : 'pin-green';
        const starIcons = '★'.repeat(h.starNum) + '☆'.repeat(5 - h.starNum);
        const { bookingUrl, googleUrl } = buildHotelLinks(h);
        const marker = L.marker(h.coords, {
          icon: L.divIcon({
            className: 'hotel-price-pin-wrap',
            html: `<div class="hotel-price-pin ${pinCls}"><span>${h.starNum}★</span><span>$${h.price}</span><span>• ${h.occ}%</span></div>`,
            iconSize: [0, 0],
            popupAnchor: [0, -34]
          })
        });
        marker.bindPopup(`
          <div style="min-width:220px;font-family:Inter,sans-serif;">
            <strong style="font-size:14px;">${h.name}</strong><br>
            <span style="color:#f59e0b;font-size:13px;letter-spacing:1px;">${starIcons}</span> <span style="color:#475569;font-size:11.5px;font-weight:600;">(${h.stars})</span><br>
            <span style="color:#64748b;font-size:12px;">${h.resort} • ${h.board} • ⭐ ${h.rating}</span><br>
            <div style="margin:6px 0;font-size:13px;">
              <strong>~$${h.price}</strong> / ніч &nbsp;|&nbsp; Заповненість: <strong>${h.occ}%</strong>
            </div>
            <div style="display:flex;gap:8px;margin-top:6px;">
              <a href="${bookingUrl}" target="_blank" rel="noopener noreferrer" style="color:#0284c7;font-weight:600;font-size:12px;">Booking ↗</a>
              <a href="${googleUrl}" target="_blank" rel="noopener noreferrer" style="color:#0284c7;font-weight:600;font-size:12px;">Google Hotels ↗</a>
            </div>
          </div>
        `);
        marker.addTo(markersLayer);
        markersByName[h.name] = marker;
      });
    }

    const listEl = document.getElementById('hotelsList');
    if (!list.length) {
      listEl.innerHTML = '<div style="padding:20px;text-align:center;color:#94a3b8;">За обраними фільтрами готелів не знайдено.</div>';
      return;
    }

    listEl.innerHTML = list
      .slice(0, 120)
      .map((h) => {
        const fillCls = h.status === 'red' ? 'fill-red' : h.status === 'yellow' ? 'fill-yellow' : 'fill-green';
        const starIcons = '★'.repeat(h.starNum) + '☆'.repeat(5 - h.starNum);
        const { bookingUrl, googleUrl } = buildHotelLinks(h);
        return `
          <article class="hotel-card" data-hotel="${h.name.replace(/"/g, '&quot;')}">
            <div class="hotel-card-top">
              <div class="hotel-card-name">${h.name}</div>
              <div class="hotel-card-price">~$${h.price}/ніч</div>
            </div>
            <div class="hotel-card-meta">
              <span style="color:#fbbf24;letter-spacing:0.5px;" title="${h.stars}">${starIcons}</span>
              <span>📍 ${h.resort}</span>
              <span>🍽️ ${h.board}</span>
              <span>⭐ ${h.rating}</span>
            </div>
            <div class="hotel-occ-bar-wrap">
              <div class="hotel-occ-bar"><div class="hotel-occ-fill ${fillCls}" style="width:${h.occ}%"></div></div>
              <span class="hotel-occ-text">${h.occ}% зайнято</span>
            </div>
            <div class="hotel-card-actions">
              <a class="btn-check-price" href="${bookingUrl}" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation()">Booking ↗</a>
              <a class="btn-check-price" href="${googleUrl}" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation()">Google Hotels ↗</a>
            </div>
          </article>
        `;
      })
      .join('');

    listEl.querySelectorAll('.hotel-card').forEach((card) => {
      card.addEventListener('click', () => {
        const hName = card.getAttribute('data-hotel');
        const h = list.find((x) => x.name === hName);
        if (h && map) {
          map.flyTo(h.coords, 13, { duration: 0.7 });
          if (markersByName[hName]) {
            markersByName[hName].openPopup();
          } else {
            map.once('moveend', () => {
              setTimeout(() => {
                if (markersByName[hName]) markersByName[hName].openPopup();
              }, 160);
            });
          }
        }
      });
    });
  }

  function bootstrap() {
    const seasonEl = document.getElementById('seasonFilter');
    if (seasonEl) seasonEl.value = getAutoSeason();
    initMap();
    render();
    loadAllTurkeyHotels();
    loadTurkeyWeather();

    const resortEl = document.getElementById('resortFilter');
    if (resortEl) {
      resortEl.addEventListener('change', () => {
        const val = resortEl.value;
        if (val !== 'all' && RESORT_CENTERS[val] && map) {
          const [lat, lon, z] = RESORT_CENTERS[val];
          map.flyTo([lat, lon], z, { duration: 0.7 });
        }
        updateWeatherStats();
        render();
      });
    }

    const btnWeather = document.getElementById('btnWeatherToggle');
    if (btnWeather) {
      btnWeather.addEventListener('click', () => {
        weatherVisible = !weatherVisible;
        btnWeather.classList.toggle('is-active', weatherVisible);
        renderWeatherMarkers();
      });
    }

    ['seasonFilter', 'starsFilter', 'occFilter', 'maxPriceRange', 'hotelSearchInput', 'sortHotels'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.addEventListener(id === 'hotelSearchInput' || id === 'maxPriceRange' ? 'input' : 'change', render);
    });

    const mapPanelEl = document.getElementById('mapPanel');
    const btnFullscreen = document.getElementById('btnMapFullscreen');
    if (btnFullscreen && mapPanelEl) {
      btnFullscreen.addEventListener('click', () => {
        const on = !mapPanelEl.classList.contains('is-fullscreen');
        mapPanelEl.classList.toggle('is-fullscreen', on);
        btnFullscreen.textContent = on ? '✕' : '⛶';
        if (map) setTimeout(() => map.invalidateSize(), 60);
      });
    }

    const menuBtn = document.getElementById('mobileMenuBtn');
    const nav = document.getElementById('headerNav');
    if (menuBtn && nav) {
      menuBtn.addEventListener('click', () => nav.classList.toggle('is-open'));
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bootstrap);
  else bootstrap();
})();

// Auth gate for hotel search input (#hotelSearchInput)
(function initHotelsSearchAuthGate() {
  let isAuthed = false;
  let modalEl = null;

  const detectTexts = () => {
    const p = (location.pathname || '').toLowerCase();
    if (p === '/en' || p.startsWith('/en/')) {
      return {
        prefix: '/en',
        title: 'Hotel search after sign-in',
        desc: 'Sign in for free via Email code or Telegram to search across all 8,000+ Turkey hotels by name.',
        btn: 'Sign in / Register free',
        close: 'Close',
        hint: 'Passwordless · Map & filters stay available right away',
      };
    }
    if (p === '/ru' || p.startsWith('/ru/')) {
      return {
        prefix: '/ru',
        title: 'Поиск отелей доступен после входа',
        desc: 'Войдите бесплатно по коду на Email или через Telegram, чтобы искать любой отель по названию среди 8 000+ объектов Турции.',
        btn: 'Войти / Зарегистрироваться бесплатно',
        close: 'Закрыть',
        hint: 'Без паролей · Карта и фильтры доступны сразу',
      };
    }
    return {
      prefix: '',
      title: 'Пошук готелів доступний після входу',
      desc: 'Увійдіть безкоштовно за кодом на Email або через Telegram, щоб шукати будь-який готель за назвою серед 8 000+ об’єктів Туреччини.',
      btn: 'Увійти / Зареєструватися безкоштовно',
      close: 'Закрити',
      hint: 'Без паролів · Карта та фільтри доступні одразу',
    };
  };

  const openModal = () => {
    if (!modalEl) {
      const t = detectTexts();
      const wrap = document.createElement('div');
      wrap.id = 'krayAuthGateModal';
      wrap.className = 'kray-gate-backdrop';
      wrap.hidden = true;
      wrap.setAttribute('role', 'dialog');
      wrap.setAttribute('aria-modal', 'true');
      wrap.innerHTML = `
        <div class="kray-gate-card">
          <button type="button" class="kray-gate-close" aria-label="${t.close}">✕</button>
          <div class="kray-gate-icon" aria-hidden="true">🔒</div>
          <h3>${t.title}</h3>
          <p>${t.desc}</p>
          <a class="kray-gate-cta" href="${t.prefix}/cabinet/?next=${encodeURIComponent(location.pathname + location.search)}">
            <span>${t.btn}</span>
            <svg class="kray-gate-arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
          </a>
          <small>${t.hint}</small>
        </div>
      `;
      const closeFn = () => { wrap.hidden = true; };
      wrap.querySelector('.kray-gate-close').addEventListener('click', closeFn);
      wrap.addEventListener('click', (e) => { if (e.target === wrap) closeFn(); });
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !wrap.hidden) closeFn(); });
      document.body.appendChild(wrap);
      modalEl = wrap;
    }
    modalEl.hidden = false;
  };

  const intercept = (e) => {
    if (isAuthed) return;
    const hit = e.target && e.target.closest ? e.target.closest('#hotelSearchInput') : null;
    if (!hit) return;
    e.preventDefault();
    e.stopPropagation();
    if (typeof e.stopImmediatePropagation === 'function') e.stopImmediatePropagation();
    hit.value = '';
    if (typeof hit.blur === 'function') hit.blur();
    openModal();
  };

  document.addEventListener('mousedown', intercept, true);
  document.addEventListener('touchstart', intercept, true);
  document.addEventListener('click', intercept, true);
  document.addEventListener('focus', intercept, true);
  document.addEventListener('input', intercept, true);
  document.body.classList.add('kray-guest-locked');

  try {
    const cached = JSON.parse(sessionStorage.getItem('kray_auth_me_cache_v1') || 'null');
    if (cached && Date.now() - Number(cached.ts || 0) < 60000 && cached.user) {
      isAuthed = true;
      document.body.classList.remove('kray-guest-locked');
    } else {
      fetch('/api/auth/me', { credentials: 'same-origin' })
        .then((r) => (r.ok ? r.json() : null))
        .then((d) => {
          isAuthed = Boolean(d && d.authenticated && d.user);
          document.body.classList.toggle('kray-guest-locked', !isAuthed);
        })
        .catch(() => {});
    }
  } catch {}
})();
