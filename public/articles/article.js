(function initArticlesEnhancements() {
  // 1. Reading progress bar
  const progressBar = document.getElementById('readingProgress');
  const articleEl = document.querySelector('.article-prose');
  if (progressBar && articleEl) {
    let ticking = false;
    const updateProgress = () => {
      ticking = false;
      const rect = articleEl.getBoundingClientRect();
      const viewportH = window.innerHeight || document.documentElement.clientHeight;
      const total = Math.max(1, articleEl.offsetHeight - viewportH * 0.45);
      const passed = Math.max(0, -rect.top + 80);
      const pct = Math.min(100, Math.max(0, (passed / total) * 100));
      progressBar.style.width = `${pct.toFixed(1)}%`;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateProgress);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    updateProgress();
  }

  // 2. TOC active section highlighting
  const tocLinks = Array.from(document.querySelectorAll('.toc-list a[href^="#"]'));
  if (tocLinks.length > 0) {
    const sections = tocLinks
      .map((link) => {
        const id = link.getAttribute('href').slice(1);
        const el = document.getElementById(id);
        return el ? { link, el } : null;
      })
      .filter(Boolean);

    let activeTicking = false;
    const syncActiveToc = () => {
      activeTicking = false;
      let current = sections[0];
      for (const item of sections) {
        const top = item.el.getBoundingClientRect().top;
        if (top <= 140) current = item;
      }
      tocLinks.forEach((a) => a.classList.remove('is-active'));
      if (current) current.link.classList.add('is-active');
    };
    window.addEventListener('scroll', () => {
      if (!activeTicking) {
        activeTicking = true;
        window.requestAnimationFrame(syncActiveToc);
      }
    }, { passive: true });
    syncActiveToc();
  }

  // 3. Hub category filter chips
  const chips = Array.from(document.querySelectorAll('.filter-chip[data-filter]'));
  const cards = Array.from(document.querySelectorAll('[data-categories]'));
  const emptyNote = document.getElementById('emptyFilterNote');
  if (chips.length > 0 && cards.length > 0) {
    chips.forEach((chip) => {
      chip.addEventListener('click', () => {
        const filter = chip.getAttribute('data-filter');
        chips.forEach((c) => c.classList.toggle('is-active', c === chip));
        let visibleCount = 0;
        cards.forEach((card) => {
          const cats = (card.getAttribute('data-categories') || '').split(/\s+/).filter(Boolean);
          const show = filter === 'all' || cats.includes(filter);
          card.style.display = show ? '' : 'none';
          if (show) visibleCount += 1;
        });
        if (emptyNote) emptyNote.style.display = visibleCount === 0 ? 'block' : 'none';
      });
    });
  }

  // 4. Interactive checklist saved in localStorage
  const checklistRoot = document.querySelector('[data-checklist-key]');
  if (checklistRoot) {
    const key = `kray_checklist_${checklistRoot.getAttribute('data-checklist-key')}`;
    const checkboxes = Array.from(checklistRoot.querySelectorAll('input[type="checkbox"]'));
    const counter = checklistRoot.querySelector('.checklist-counter');
    const bar = checklistRoot.querySelector('.checklist-progress-bar');
    const resetBtn = checklistRoot.querySelector('.checklist-reset');

    let saved = {};
    try {
      saved = JSON.parse(localStorage.getItem(key) || '{}') || {};
    } catch {
      saved = {};
    }

    const renderState = () => {
      let done = 0;
      checkboxes.forEach((cb, idx) => {
        const row = cb.closest('.check-row');
        if (row) row.classList.toggle('is-checked', cb.checked);
        if (cb.checked) done += 1;
        saved[idx] = cb.checked;
      });
      const total = checkboxes.length;
      if (counter) counter.textContent = `${done} / ${total}`;
      if (bar) bar.style.width = `${total > 0 ? Math.round((done / total) * 100) : 0}%`;
      try {
        localStorage.setItem(key, JSON.stringify(saved));
      } catch {
        // ignore storage errors
      }
    };

    checkboxes.forEach((cb, idx) => {
      cb.checked = Boolean(saved[idx]);
      cb.addEventListener('change', renderState);
    });
    renderState();

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        checkboxes.forEach((cb) => {
          cb.checked = false;
        });
        renderState();
      });
    }
  }

  // 5. Image lightbox zoom
  const zoomableImgs = Array.from(document.querySelectorAll('.article-cover-figure img, .article-figure img'));
  if (zoomableImgs.length > 0) {
    const lb = document.createElement('div');
    lb.className = 'img-lightbox';
    lb.setAttribute('role', 'dialog');
    lb.setAttribute('aria-modal', 'true');
    lb.innerHTML = `
      <button type="button" class="img-lightbox-close" aria-label="Close">×</button>
      <img src="" alt="" />
      <div class="img-lightbox-caption" style="display:none"></div>
    `;
    document.body.appendChild(lb);
    const lbImg = lb.querySelector('img');
    const lbCaption = lb.querySelector('.img-lightbox-caption');
    const closeBtn = lb.querySelector('.img-lightbox-close');

    const close = () => lb.classList.remove('is-open');
    closeBtn.addEventListener('click', close);
    lb.addEventListener('click', (e) => {
      if (e.target === lb) close();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && lb.classList.contains('is-open')) close();
    });

    zoomableImgs.forEach((img) => {
      img.addEventListener('click', () => {
        lbImg.src = img.currentSrc || img.src;
        lbImg.alt = img.alt || '';
        const fig = img.closest('figure');
        const capText = fig ? (fig.querySelector('figcaption')?.textContent || '').trim() : '';
        if (capText) {
          lbCaption.textContent = capText;
          lbCaption.style.display = 'block';
        } else {
          lbCaption.style.display = 'none';
        }
        lb.classList.add('is-open');
      });
    });
  }

  // 6. Hook inline order buttons to shared tools-menu.js modal
  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-open-order-modal]');
    if (!trigger) return;
    e.preventDefault();
    const orderBtn = document.querySelector('#krayToolsDropdown .kray-dropdown-cta, .kray-dropdown-cta');
    if (orderBtn) {
      orderBtn.click();
    } else {
      window.location.href = '/';
    }
  });
})();
