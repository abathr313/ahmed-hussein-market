(function () {
  const root = document.getElementById('root');
  let activeHero = null;
  let cleanups = [];

  const icon = (n, s = 15) => (window.SouqIcons ? window.SouqIcons.svg(n, s) : '');
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const money = n => new Intl.NumberFormat('ar-IQ').format(Number(n) || 0) + ' د.ع';

  function teardown() {
    cleanups.forEach(fn => { try { fn(); } catch {} });
    cleanups = [];
  }

  function slideHtml(x) {
    const insta = x.platform === 'Instagram';
    return `<article class="hero-slide">
      <div class="hero-slide-media">
        <img src="${esc(x.image || 'logo.jpg')}" alt="${esc(x.title)}" draggable="false" onerror="this.src='logo.jpg'">
        <span class="hero-slide-platform">${icon(insta ? 'instagram' : 'music-2', 13)} ${esc(x.platform)}</span>
        <span class="hero-slide-live">${x.type === 'auction' ? '<i></i> مباشر' : 'حساب مميز'}</span>
      </div>
      <div class="hero-slide-info">
        <small>${esc(x.handle)} · ${new Intl.NumberFormat('ar-IQ').format(x.followers)} متابع</small>
        <b>${esc(x.title)}</b>
        <div>
          <span>${x.type === 'auction' ? 'أعلى مزايدة' : 'السعر'} <strong>${money(x.type === 'auction' ? x.bid : x.price)}</strong></span>
          <button type="button" data-action="${x.type === 'auction' ? 'bid' : 'buy'}" data-id="${esc(x.id)}">${x.type === 'auction' ? 'زايد الآن' : 'شراء الآن'} ${icon('arrow-up-left', 14)}</button>
        </div>
      </div>
    </article>`;
  }

  function initHero3D(holder) {
    const slides = [...holder.querySelectorAll('.hero-slide')];
    const dotsWrap = holder.querySelector('.slider-dots');
    const prevBtn = holder.querySelector('[data-hero-dir="prev"]');
    const nextBtn = holder.querySelector('[data-hero-dir="next"]');
    const total = slides.length;
    if (!total) return;

    let current = 0;
    let dragX = 0;
    let isDragging = false;
    let startX = 0;
    let startY = 0;
    let lockedAxis = null;
    let hovered = false;
    let timer = null;

    if (dotsWrap) {
      dotsWrap.innerHTML = slides.map((_, i) => `<button type="button" class="slider-dot${i === 0 ? ' active' : ''}" aria-label="شريحة ${i + 1}" data-dot="${i}"></button>`).join('');
    }
    const dots = [...(dotsWrap?.querySelectorAll('.slider-dot') || [])];

    function render(immediate) {
      const compact = window.innerWidth <= 760;
      const stepX = compact ? 88 : 136;
      const stepX2 = compact ? 150 : 225;
      const dragOffset = isDragging ? dragX * 0.45 : 0;

      slides.forEach((el, i) => {
        let offset = i - current;
        if (offset > total / 2) offset -= total;
        if (offset < -total / 2) offset += total;

        const abs = Math.abs(offset);
        let tx = 0;
        let tz = 0;
        let ry = 0;
        let sc = 1;
        let op = 1;
        let br = 1;
        let zIndex = 5 - abs;

        if (abs === 0) {
          tx = dragOffset;
          tz = 0;
          ry = (dragOffset / 180) * -10;
          sc = 1;
          op = 1;
          br = 1;
        } else if (abs === 1) {
          tx = (offset > 0 ? -stepX : stepX) + dragOffset * 0.65;
          tz = -140;
          ry = offset > 0 ? 16 : -16;
          sc = 0.86;
          op = 0.85;
          br = 0.72;
        } else {
          tx = (offset > 0 ? -stepX2 : stepX2) + dragOffset * 0.35;
          tz = -255;
          ry = offset > 0 ? 24 : -24;
          sc = 0.72;
          op = abs > 2 ? 0 : 0.38;
          br = 0.52;
        }

        el.style.transition = immediate
          ? 'none'
          : 'transform 0.62s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.52s ease, filter 0.52s ease, border-color 0.35s ease';
        el.style.transform = `translate3d(calc(-50% + ${tx}px), -50%, ${tz}px) rotateY(${ry}deg) scale(${sc})`;
        el.style.opacity = String(op);
        el.style.filter = `brightness(${br})`;
        el.style.zIndex = String(Math.max(1, zIndex));
        el.style.pointerEvents = abs <= 1 ? 'auto' : 'none';
        el.classList.toggle('is-active', abs === 0);
      });

      dots.forEach((d, i) => d.classList.toggle('active', i === current));
    }

    function goTo(idx) {
      current = ((idx % total) + total) % total;
      render(false);
    }

    function startAuto() {
      stopAuto();
      if (total < 2) return;
      timer = setInterval(() => {
        if (!hovered && !isDragging) goTo(current + 1);
      }, 4300);
    }

    function stopAuto() {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
    }

    const onDown = (e) => {
      if (e.target.closest('button[data-action], .slider-dot, .hero-nav-btn')) return;
      isDragging = true;
      startX = e.clientX;
      startY = e.clientY;
      dragX = 0;
      lockedAxis = null;
    };

    const onMove = (e) => {
      if (!isDragging) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      if (!lockedAxis && (Math.abs(dx) > 6 || Math.abs(dy) > 6)) {
        lockedAxis = Math.abs(dx) >= Math.abs(dy) ? 'x' : 'y';
      }
      if (lockedAxis === 'y') {
        isDragging = false;
        dragX = 0;
        render(false);
        return;
      }
      if (lockedAxis === 'x') {
        dragX = dx;
        render(true);
      }
    };

    const onUp = () => {
      if (!isDragging) return;
      isDragging = false;
      if (dragX > 42) goTo(current + 1);
      else if (dragX < -42) goTo(current - 1);
      else render(false);
      dragX = 0;
    };

    const onEnter = () => { hovered = true; };
    const onLeave = () => { hovered = false; if (isDragging) onUp(); };
    const onResize = () => render(true);

    holder.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
    holder.addEventListener('mouseenter', onEnter);
    holder.addEventListener('mouseleave', onLeave);
    window.addEventListener('resize', onResize);

    prevBtn?.addEventListener('click', () => goTo(current - 1));
    nextBtn?.addEventListener('click', () => goTo(current + 1));
    dots.forEach(d => d.addEventListener('click', () => goTo(Number(d.dataset.dot))));

    render(true);
    startAuto();

    cleanups.push(() => {
      stopAuto();
      holder.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
      holder.removeEventListener('mouseenter', onEnter);
      holder.removeEventListener('mouseleave', onLeave);
      window.removeEventListener('resize', onResize);
    });
  }

  function initHorizSlider(sectionNode) {
    const viewport = sectionNode.querySelector('.horiz-viewport');
    const track = sectionNode.querySelector('.horiz-track');
    const cards = [...track.querySelectorAll('.account-card')];
    const dotsWrap = sectionNode.querySelector('.slider-dots');
    const prevBtn = sectionNode.querySelector('[data-dir="prev"]');
    const nextBtn = sectionNode.querySelector('[data-dir="next"]');
    if (!viewport || !track || !cards.length) return;

    let index = 0;
    let isDragging = false;
    let startX = 0;
    let startY = 0;
    let dragX = 0;
    let lockedAxis = null;

    function metrics() {
      const card = cards[0];
      const gap = parseFloat(getComputedStyle(track).gap) || 16;
      const step = card.getBoundingClientRect().width + gap;
      const visible = Math.max(1, Math.floor((viewport.clientWidth + gap) / step));
      const maxIndex = Math.max(0, cards.length - visible);
      return { step, maxIndex };
    }

    function buildDots(maxIndex) {
      const count = maxIndex + 1;
      if (dotsWrap) {
        dotsWrap.innerHTML = count > 1
          ? Array.from({ length: count }, (_, i) => `<button type="button" class="slider-dot${i === index ? ' active' : ''}" aria-label="صفحة ${i + 1}" data-dot="${i}"></button>`).join('')
          : '';
        dotsWrap.querySelectorAll('.slider-dot').forEach(d => {
          d.addEventListener('click', () => goTo(Number(d.dataset.dot)));
        });
      }
      if (prevBtn) prevBtn.disabled = index <= 0;
      if (nextBtn) nextBtn.disabled = index >= maxIndex;
    }

    function render(immediate) {
      const { step, maxIndex } = metrics();
      index = Math.max(0, Math.min(index, maxIndex));
      const tx = index * step + (isDragging ? dragX : 0);
      track.style.transition = immediate ? 'none' : 'transform 0.58s cubic-bezier(0.22, 1, 0.36, 1)';
      track.style.transform = `translate3d(${tx}px, 0, 0)`;

      dotsWrap?.querySelectorAll('.slider-dot').forEach((d, i) => d.classList.toggle('active', i === index));
      if (prevBtn) prevBtn.disabled = index <= 0;
      if (nextBtn) nextBtn.disabled = index >= maxIndex;
    }

    function goTo(i) {
      const { maxIndex } = metrics();
      index = Math.max(0, Math.min(i, maxIndex));
      render(false);
    }

    const onDown = (e) => {
      if (e.target.closest('button, a')) return;
      isDragging = true;
      startX = e.clientX;
      startY = e.clientY;
      dragX = 0;
      lockedAxis = null;
      track.classList.add('is-dragging');
    };

    const onMove = (e) => {
      if (!isDragging) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      if (!lockedAxis && (Math.abs(dx) > 6 || Math.abs(dy) > 6)) {
        lockedAxis = Math.abs(dx) >= Math.abs(dy) ? 'x' : 'y';
      }
      if (lockedAxis === 'y') {
        isDragging = false;
        dragX = 0;
        track.classList.remove('is-dragging');
        render(false);
        return;
      }
      if (lockedAxis === 'x') {
        dragX = dx;
        render(true);
      }
    };

    const onUp = () => {
      if (!isDragging) return;
      isDragging = false;
      track.classList.remove('is-dragging');
      if (dragX > 48) goTo(index + 1);
      else if (dragX < -48) goTo(index - 1);
      else render(false);
      dragX = 0;
    };

    const onResize = () => {
      const { maxIndex } = metrics();
      if (index > maxIndex) index = maxIndex;
      buildDots(maxIndex);
      render(true);
    };

    viewport.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
    window.addEventListener('resize', onResize);

    prevBtn?.addEventListener('click', () => goTo(index - 1));
    nextBtn?.addEventListener('click', () => goTo(index + 1));

    const { maxIndex } = metrics();
    buildDots(maxIndex);
    render(true);

    cleanups.push(() => {
      viewport.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
      window.removeEventListener('resize', onResize);
    });
  }

  function buildSection(title, sub, id, cards) {
    if (!cards.length) return null;
    const node = document.createElement('section');
    node.className = 'page-width account-slider-section';
    node.innerHTML = `
      <div class="slider-heading">
        <div>
          <div class="section-kicker"><span></span> ${sub}</div>
          <h2>${title}</h2>
        </div>
        <div class="slider-controls">
          <button type="button" aria-label="السابق" data-dir="prev">${icon('arrow-right', 17)}</button>
          <button type="button" aria-label="التالي" data-dir="next">${icon('arrow-left', 17)}</button>
          <a href="#market">عرض السوق ${icon('arrow-up-left', 14)}</a>
        </div>
      </div>
      <div class="horiz-viewport" id="${id}">
        <div class="horiz-track"></div>
        <div class="slider-dots"></div>
      </div>`;
    const track = node.querySelector('.horiz-track');
    cards.forEach(card => {
      const clone = card.cloneNode(true);
      clone.classList.add('horiz-slide');
      track.appendChild(clone);
    });
    return node;
  }

  function mount() {
    if (root.querySelector('.admin-page')) {
      const avatar = root.querySelector('.admin-avatar');
      if (avatar) avatar.innerHTML = '<img src="logo.jpg" alt="شعار احمد حسين">';
    }
    const hero = root.querySelector('.hero');
    if (hero === activeHero) return;
    teardown();
    activeHero = hero;
    if (!hero) return;

    const state = window.SouqData?.getState();
    if (!state) return;

    const visual = hero.querySelector('.hero-visual');
    if (visual) {
      visual.querySelector('.hero-logo-frame')?.remove();
      visual.querySelectorAll('.floating-chip').forEach(c => c.remove());
      const featured = [...state.listings].sort((a, b) => (b.bid || b.price) - (a.bid || a.price)).slice(0, 5);
      const holder = document.createElement('div');
      holder.className = 'hero-3d-slider';
      holder.innerHTML = `
        <div class="hero-3d-viewport">${featured.map(slideHtml).join('')}</div>
        <div class="hero-controls-bar">
          <button type="button" class="hero-nav-btn prev" data-hero-dir="prev" aria-label="السابق">${icon('arrow-right', 16)}</button>
          <div class="slider-dots"></div>
          <button type="button" class="hero-nav-btn next" data-hero-dir="next" aria-label="التالي">${icon('arrow-left', 16)}</button>
        </div>`;
      visual.appendChild(holder);
      initHero3D(holder);
    }

    const market = root.querySelector('.market-section');
    const cards = [...(market?.querySelectorAll('.account-card') || [])];
    if (market && cards.length) {
      const ending = state.listings.filter(x => x.type === 'auction').sort((a, b) => a.endsAt - b.endsAt);
      const secEnding = buildSection('مزادات تنتهي قريباً', 'مزادات حية', 'ending-slider', cards.filter(c => c.querySelector('.auction-label')));
      const orderedIds = new Set(ending.map(x => x.id));
      if (secEnding) {
        const track = secEnding.querySelector('.horiz-track');
        [...track.children]
          .sort((c, d) => [...orderedIds].indexOf(c.querySelector('[data-id]')?.dataset.id) - [...orderedIds].indexOf(d.querySelector('[data-id]')?.dataset.id))
          .forEach(c => track.appendChild(c));
        market.before(secEnding);
        initHorizSlider(secEnding);
      }

      const syncTimer = setInterval(() => {
        market.querySelectorAll('.account-card').forEach(src => {
          const id = src.querySelector('[data-id]')?.dataset.id;
          const cd = src.querySelector('.countdown');
          if (!id || !cd) return;
          root.querySelectorAll(`.horiz-track .account-card [data-id="${id}"]`).forEach(btn => {
            const target = btn.closest('.account-card')?.querySelector('.countdown');
            if (target) target.innerHTML = cd.innerHTML;
          });
        });
      }, 1000);
      cleanups.push(() => clearInterval(syncTimer));
    }
  }

  new MutationObserver(() => queueMicrotask(mount)).observe(root, { childList: true, subtree: true });
  mount();
})();
