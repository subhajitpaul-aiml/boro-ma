/**
 * Boro Maa Naihati — Interactive Application Logic
 * Handles bilingual i18n, countdown timer, gallery & lightbox,
 * video theater, announcements filter, devotee wishes wall,
 * navigation, and subtle golden diya ember animations.
 */

(function () {
  'use strict';

  const CONFIG = window.SITE_CONFIG || {};
  const DICT = window.I18N_DICTIONARY || {};
  const STORAGE_LANG_KEY = 'boromaa_lang';
  const STORAGE_WISHES_KEY = 'boromaa_wishes_v1';

  const state = {
    lang: localStorage.getItem(STORAGE_LANG_KEY) === 'bn' ? 'bn' : 'en',
    galleryMode: 'photos',
    photoFilter: 'all',
    updateFilter: 'all',
    lightboxIndex: 0,
    filteredPhotos: []
  };

  /* --------------------------------------------------------------------------
     Utilities
  -------------------------------------------------------------------------- */
  const BN_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];

  function formatNumber(num, padLength = 2) {
    const str = String(num).padStart(padLength, '0');
    if (state.lang !== 'bn') return str;
    return str.replace(/\d/g, (d) => BN_DIGITS[Number(d)]);
  }

  function t(key) {
    return (DICT[state.lang] && DICT[state.lang][key]) || (DICT.en && DICT.en[key]) || key;
  }

  function pick(obj, enKey, bnKey) {
    return state.lang === 'bn' ? obj[bnKey] : obj[enKey];
  }

  function createEl(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined) el.textContent = text;
    return el;
  }

  /* --------------------------------------------------------------------------
     Language / Bilingual Support
  -------------------------------------------------------------------------- */
  function applyLanguage(lang) {
    state.lang = lang === 'bn' ? 'bn' : 'en';
    localStorage.setItem(STORAGE_LANG_KEY, state.lang);

    document.documentElement.lang = state.lang;
    document.documentElement.setAttribute('data-lang', state.lang);

    document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
      const active = btn.getAttribute('data-lang-btn') === state.lang;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (DICT[state.lang] && DICT[state.lang][key] !== undefined) {
        el.textContent = DICT[state.lang][key];
      }
    });

    // Update form placeholders
    const nameInput = document.getElementById('wishName');
    const placeInput = document.getElementById('wishPlace');
    const msgInput = document.getElementById('wishMessage');
    if (nameInput) nameInput.placeholder = t('wishNamePlaceholder');
    if (placeInput) placeInput.placeholder = t('wishPlacePlaceholder');
    if (msgInput) msgInput.placeholder = t('wishMsgPlaceholder');

    // Re-render dynamic sections
    renderCountdownLabel();
    updateCountdown();
    renderSchedule();
    renderGallery();
    renderUpdates();
    renderWishes();
    renderContactSection();
    window.dispatchEvent(new CustomEvent('boromaa:langchange', { detail: { lang: state.lang } }));
  }

  function initLanguageSwitcher() {
    document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
      btn.addEventListener('click', () => {
        applyLanguage(btn.getAttribute('data-lang-btn'));
      });
    });
  }

  /* --------------------------------------------------------------------------
     Countdown Timer
  -------------------------------------------------------------------------- */
  function renderCountdownLabel() {
    const labelEl = document.getElementById('countdownDateLabel');
    if (labelEl && CONFIG.countdownDateLabel) {
      labelEl.textContent = state.lang === 'bn'
        ? CONFIG.countdownDateLabel.bn
        : CONFIG.countdownDateLabel.en;
    }
  }

  function updateCountdown() {
    const targetMs = Date.parse(CONFIG.kaliPujaTargetISO || '2027-10-28T22:55:00+05:30');
    const diff = Math.max(0, targetMs - Date.now());

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const mins = Math.floor((diff / (1000 * 60)) % 60);
    const secs = Math.floor((diff / 1000) % 60);

    const dEl = document.getElementById('cdDays');
    const hEl = document.getElementById('cdHours');
    const mEl = document.getElementById('cdMins');
    const sEl = document.getElementById('cdSecs');

    if (dEl) dEl.textContent = formatNumber(days, 3);
    if (hEl) hEl.textContent = formatNumber(hours, 2);
    if (mEl) mEl.textContent = formatNumber(mins, 2);
    if (sEl) sEl.textContent = formatNumber(secs, 2);
  }

  /* --------------------------------------------------------------------------
     Schedule Rendering
  -------------------------------------------------------------------------- */
  function renderSchedule() {
    const grid = document.getElementById('scheduleGrid');
    if (!grid || !Array.isArray(CONFIG.schedule)) return;
    grid.innerHTML = '';

    CONFIG.schedule.forEach((item) => {
      const card = createEl('article', 'schedule-card');
      const timeBadge = createEl('span', 'schedule-time', pick(item, 'timeEn', 'timeBn'));
      const title = createEl('h4', '', pick(item, 'titleEn', 'titleBn'));
      const desc = createEl('p', '', pick(item, 'descEn', 'descBn'));
      card.append(timeBadge, title, desc);
      grid.appendChild(card);
    });
  }

  /* --------------------------------------------------------------------------
     Photo & Video Gallery + Lightbox + Video Modal
  -------------------------------------------------------------------------- */
  function renderGallery() {
    const photoGrid = document.getElementById('photoGrid');
    const videoGrid = document.getElementById('videoGrid');
    const filterBar = document.getElementById('photoFilterBar');

    if (!photoGrid || !videoGrid) return;

    const isPhotos = state.galleryMode === 'photos';
    photoGrid.classList.toggle('hidden', !isPhotos);
    videoGrid.classList.toggle('hidden', isPhotos);
    if (filterBar) filterBar.classList.toggle('hidden', !isPhotos);

    // Render Photos
    const photos = Array.isArray(CONFIG.photos) ? CONFIG.photos : [];
    state.filteredPhotos = state.photoFilter === 'all'
      ? photos
      : photos.filter((p) => p.category === state.photoFilter);

    photoGrid.innerHTML = '';
    state.filteredPhotos.forEach((photo, idx) => {
      const card = createEl('article', 'gallery-card');
      card.setAttribute('tabindex', '0');
      card.setAttribute('role', 'button');
      card.setAttribute('aria-label', pick(photo, 'titleEn', 'titleBn'));

      const img = document.createElement('img');
      img.src = photo.src;
      img.alt = pick(photo, 'captionEn', 'captionBn');
      img.loading = 'lazy';

      const zoom = createEl('span', 'zoom-badge', '⤢');
      zoom.setAttribute('aria-hidden', 'true');

      const overlay = createEl('div', 'gallery-overlay');
      const title = createEl('h3', '', pick(photo, 'titleEn', 'titleBn'));
      const cap = createEl('p', '', pick(photo, 'captionEn', 'captionBn'));
      overlay.append(title, cap);

      card.append(img, zoom, overlay);
      card.addEventListener('click', () => openLightbox(idx));
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openLightbox(idx);
        }
      });

      photoGrid.appendChild(card);
    });

    // Render Videos
    const videos = Array.isArray(CONFIG.videos) ? CONFIG.videos : [];
    videoGrid.innerHTML = '';
    videos.forEach((video) => {
      const card = createEl('article', 'video-card');

      const thumbWrap = createEl('div', 'video-thumb-wrap');
      const poster = document.createElement('img');
      poster.src = video.poster;
      poster.alt = pick(video, 'titleEn', 'titleBn');
      poster.loading = 'lazy';

      const playBtn = createEl('button', 'play-btn-circle', '▶');
      playBtn.type = 'button';
      playBtn.setAttribute('aria-label', `${t('watchVideo')}: ${pick(video, 'titleEn', 'titleBn')}`);
      playBtn.addEventListener('click', () => openVideoModal(video));

      const dur = createEl('span', 'video-duration', video.duration);
      thumbWrap.append(poster, playBtn, dur);

      const body = createEl('div', 'video-card-body');
      const h3 = createEl('h3', '', pick(video, 'titleEn', 'titleBn'));
      const desc = createEl('p', '', pick(video, 'descEn', 'descBn'));
      const watchBtn = createEl('button', 'video-watch-btn', `${t('watchVideo')} →`);
      watchBtn.type = 'button';
      watchBtn.addEventListener('click', () => openVideoModal(video));

      body.append(h3, desc, watchBtn);
      card.append(thumbWrap, body);
      videoGrid.appendChild(card);
    });
  }

  function initGalleryControls() {
    document.querySelectorAll('[data-gallery-mode]').forEach((tab) => {
      tab.addEventListener('click', () => {
        state.galleryMode = tab.getAttribute('data-gallery-mode');
        document.querySelectorAll('[data-gallery-mode]').forEach((b) => {
          const active = b === tab;
          b.classList.toggle('active', active);
          b.setAttribute('aria-selected', String(active));
        });
        renderGallery();
      });
    });

    document.querySelectorAll('[data-photo-filter]').forEach((chip) => {
      chip.addEventListener('click', () => {
        state.photoFilter = chip.getAttribute('data-photo-filter');
        document.querySelectorAll('[data-photo-filter]').forEach((c) => c.classList.toggle('active', c === chip));
        renderGallery();
      });
    });

    // Footer gallery shortcuts
    document.querySelectorAll('[data-footer-filter]').forEach((link) => {
      link.addEventListener('click', () => {
        const filter = link.getAttribute('data-footer-filter');
        state.galleryMode = 'photos';
        state.photoFilter = filter;
        document.querySelectorAll('[data-gallery-mode]').forEach((b) => {
          const isPhotos = b.getAttribute('data-gallery-mode') === 'photos';
          b.classList.toggle('active', isPhotos);
          b.setAttribute('aria-selected', String(isPhotos));
        });
        document.querySelectorAll('[data-photo-filter]').forEach((c) => {
          c.classList.toggle('active', c.getAttribute('data-photo-filter') === filter);
        });
        renderGallery();
      });
    });

    const footerVideoLink = document.querySelector('[data-footer-video]');
    if (footerVideoLink) {
      footerVideoLink.addEventListener('click', () => {
        state.galleryMode = 'videos';
        document.querySelectorAll('[data-gallery-mode]').forEach((b) => {
          const isVideos = b.getAttribute('data-gallery-mode') === 'videos';
          b.classList.toggle('active', isVideos);
          b.setAttribute('aria-selected', String(isVideos));
        });
        renderGallery();
      });
    }
  }

  /* Lightbox Modal */
  function openLightbox(index) {
    const modal = document.getElementById('lightboxModal');
    if (!modal || !state.filteredPhotos.length) return;
    state.lightboxIndex = (index + state.filteredPhotos.length) % state.filteredPhotos.length;
    updateLightboxContent();
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function updateLightboxContent() {
    const photo = state.filteredPhotos[state.lightboxIndex];
    if (!photo) return;
    const img = document.getElementById('lightboxImage');
    const title = document.getElementById('lightboxTitle');
    const cap = document.getElementById('lightboxCaption');
    if (img) {
      img.src = photo.src;
      img.alt = pick(photo, 'captionEn', 'captionBn');
    }
    if (title) title.textContent = pick(photo, 'titleEn', 'titleBn');
    if (cap) cap.textContent = pick(photo, 'captionEn', 'captionBn');
  }

  function closeLightbox() {
    const modal = document.getElementById('lightboxModal');
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function openVideoModal(video) {
    const modal = document.getElementById('videoModal');
    const stage = document.getElementById('videoPlayerStage');
    const title = document.getElementById('videoModalTitle');
    const desc = document.getElementById('videoModalDesc');
    if (!modal || !stage) return;

    stage.innerHTML = '';
    if (video.youtubeId && /^[a-zA-Z0-9_-]{6,20}$/.test(video.youtubeId)) {
      const iframe = document.createElement('iframe');
      iframe.src = `https://www.youtube.com/embed/${video.youtubeId}?autoplay=1&rel=0`;
      iframe.title = pick(video, 'titleEn', 'titleBn');
      iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
      iframe.allowFullscreen = true;
      stage.appendChild(iframe);
    } else {
      const wrap = createEl('div', 'video-placeholder-stage');
      const bg = document.createElement('img');
      bg.src = video.poster;
      bg.alt = pick(video, 'titleEn', 'titleBn');
      const inner = createEl('div', 'video-placeholder-inner');
      const h4 = createEl('h4', '', pick(video, 'titleEn', 'titleBn'));
      const p = createEl('p', '', pick(video, 'descEn', 'descBn'));
      inner.append(h4, p);
      wrap.append(bg, inner);
      stage.appendChild(wrap);
    }

    if (title) title.textContent = pick(video, 'titleEn', 'titleBn');
    if (desc) desc.textContent = pick(video, 'descEn', 'descBn');
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeVideoModal() {
    const modal = document.getElementById('videoModal');
    const stage = document.getElementById('videoPlayerStage');
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    if (stage) stage.innerHTML = '';
    document.body.style.overflow = '';
  }

  function initModals() {
    document.getElementById('lightboxClose')?.addEventListener('click', closeLightbox);
    document.querySelector('[data-close-lightbox]')?.addEventListener('click', closeLightbox);
    document.getElementById('lightboxPrev')?.addEventListener('click', () => {
      if (!state.filteredPhotos.length) return;
      state.lightboxIndex = (state.lightboxIndex - 1 + state.filteredPhotos.length) % state.filteredPhotos.length;
      updateLightboxContent();
    });
    document.getElementById('lightboxNext')?.addEventListener('click', () => {
      if (!state.filteredPhotos.length) return;
      state.lightboxIndex = (state.lightboxIndex + 1) % state.filteredPhotos.length;
      updateLightboxContent();
    });

    document.getElementById('videoModalClose')?.addEventListener('click', closeVideoModal);
    document.querySelector('[data-close-video]')?.addEventListener('click', closeVideoModal);

    document.addEventListener('keydown', (e) => {
      const lbOpen = document.getElementById('lightboxModal')?.classList.contains('open');
      const vidOpen = document.getElementById('videoModal')?.classList.contains('open');
      if (e.key === 'Escape') {
        if (lbOpen) closeLightbox();
        if (vidOpen) closeVideoModal();
        closeDrawer();
      } else if (lbOpen && e.key === 'ArrowLeft') {
        document.getElementById('lightboxPrev')?.click();
      } else if (lbOpen && e.key === 'ArrowRight') {
        document.getElementById('lightboxNext')?.click();
      }
    });
  }

  /* --------------------------------------------------------------------------
     Live Updates & Announcements
  -------------------------------------------------------------------------- */
  function renderUpdates() {
    const grid = document.getElementById('updatesGrid');
    if (!grid || !Array.isArray(CONFIG.announcements)) return;

    const list = state.updateFilter === 'all'
      ? CONFIG.announcements
      : CONFIG.announcements.filter((a) => a.tag === state.updateFilter);

    grid.innerHTML = '';
    list.forEach((item) => {
      const card = createEl('article', 'update-card');
      const meta = createEl('div', 'update-meta');
      const tag = createEl('span', 'update-tag', pick(item, 'tagEn', 'tagBn'));
      const date = createEl('span', 'update-date', pick(item, 'dateEn', 'dateBn'));
      meta.append(tag, date);

      const title = createEl('h3', '', pick(item, 'titleEn', 'titleBn'));
      const body = createEl('p', '', pick(item, 'bodyEn', 'bodyBn'));
      card.append(meta, title, body);
      grid.appendChild(card);
    });
  }

  function initUpdatesFilter() {
    document.querySelectorAll('[data-update-filter]').forEach((chip) => {
      chip.addEventListener('click', () => {
        state.updateFilter = chip.getAttribute('data-update-filter');
        document.querySelectorAll('[data-update-filter]').forEach((c) => c.classList.toggle('active', c === chip));
        renderUpdates();
      });
    });
  }

  /* --------------------------------------------------------------------------
     Devotee Wishes & "জয় বড়োমা" Interactive Wall
  -------------------------------------------------------------------------- */
  function loadLocalWishes() {
    try {
      const raw = localStorage.getItem(STORAGE_WISHES_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveLocalWish(wish) {
    try {
      const existing = loadLocalWishes();
      existing.unshift(wish);
      localStorage.setItem(STORAGE_WISHES_KEY, JSON.stringify(existing.slice(0, 12)));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }

  function renderWishes() {
    const grid = document.getElementById('wishesGrid');
    if (!grid) return;

    const local = loadLocalWishes();
    const base = Array.isArray(CONFIG.devoteeWishes) ? CONFIG.devoteeWishes : [];
    const combined = [...local, ...base];

    grid.innerHTML = '';
    combined.forEach((w) => {
      const card = createEl('article', 'wish-card');
      const quoteText = w.custom
        ? `“${w.message}”`
        : `“${pick(w, 'messageEn', 'messageBn')}”`;
      const quote = createEl('p', 'wish-quote', quoteText);

      const authorRow = createEl('div', 'wish-author');
      const name = createEl('span', '', w.custom ? w.name : pick(w, 'nameEn', 'nameBn'));
      const loc = createEl('span', '', w.custom ? (w.location || 'Devotee') : pick(w, 'locationEn', 'locationBn'));
      authorRow.append(name, loc);

      card.append(quote, authorRow);
      grid.appendChild(card);
    });
  }

  function initWishForm() {
    const form = document.getElementById('wishForm');
    const feedback = document.getElementById('wishFeedback');
    const quickChantBtn = document.getElementById('quickChantBtn');
    const msgInput = document.getElementById('wishMessage');

    if (quickChantBtn && msgInput) {
      quickChantBtn.addEventListener('click', () => {
        const chant = 'জয় বড়োমা! মা কালীর আশীর্বাদ সকলের জীবনে শান্তি ও শক্তি নিয়ে আসুক।';
        msgInput.value = msgInput.value.trim() ? `${msgInput.value.trim()} — জয় বড়োমা!` : chant;
        msgInput.focus();
      });
    }

    if (!form) return;
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('wishName')?.value.trim();
      const location = document.getElementById('wishPlace')?.value.trim();
      const message = msgInput?.value.trim();

      if (!name || !message) {
        if (feedback) {
          feedback.textContent = state.lang === 'bn'
            ? 'অনুগ্রহ করে আপনার নাম ও ভক্তিময় বার্তা লিখুন।'
            : 'Please enter your name and devotional message.';
        }
        return;
      }

      saveLocalWish({
        id: `local-${Date.now()}`,
        custom: true,
        name,
        location: location || (state.lang === 'bn' ? 'ভক্ত' : 'Devotee'),
        message
      });

      form.reset();
      renderWishes();
      if (feedback) {
        feedback.textContent = t('wishSuccess');
      }
    });
  }

  /* --------------------------------------------------------------------------
     Location & Contact Rendering
  -------------------------------------------------------------------------- */
  function renderContactSection() {
    const c = CONFIG.contact || {};
    const addrEl = document.getElementById('contactAddress');
    const phoneEl = document.getElementById('contactPhone');
    const emailEl = document.getElementById('contactEmail');
    const hoursEl = document.getElementById('contactHours');
    const donEl = document.getElementById('contactDonationNote');
    const dirBtn = document.getElementById('directionsBtn');
    const mapIframe = document.getElementById('googleMapIframe');

    if (addrEl) addrEl.textContent = state.lang === 'bn' ? c.addressBn : c.addressEn;
    if (phoneEl) phoneEl.textContent = c.phonePlaceholder || '';
    if (emailEl) emailEl.textContent = c.emailPlaceholder || '';
    if (hoursEl) hoursEl.textContent = c.officeHoursPlaceholder || '';
    if (donEl) donEl.textContent = state.lang === 'bn' ? c.donationPlaceholderBn : c.donationPlaceholderEn;
    if (dirBtn && c.directionsUrl) dirBtn.href = c.directionsUrl;
    if (mapIframe && c.mapEmbedUrl && !mapIframe.getAttribute('src')) {
      mapIframe.src = c.mapEmbedUrl;
    }

    const socialTargets = [
      document.getElementById('contactSocialLinks'),
      document.getElementById('footerSocialLinks')
    ];

    socialTargets.forEach((container) => {
      if (!container || !Array.isArray(CONFIG.social)) return;
      container.innerHTML = '';
      CONFIG.social.forEach((item) => {
        const a = createEl('a', 'social-pill', item.verified ? item.label : `${item.label} (Editable)`);
        a.href = item.url || '#location';
        if (item.verified) {
          a.target = '_blank';
          a.rel = 'noopener noreferrer';
        }
        a.title = item.handlePlaceholder || item.label;
        container.appendChild(a);
      });
    });
  }

  /* --------------------------------------------------------------------------
     Navigation, Scroll Spy, Progress & Mobile Drawer
  -------------------------------------------------------------------------- */
  function closeDrawer() {
    const drawer = document.getElementById('mobileDrawer');
    const toggle = document.getElementById('navToggle');
    if (!drawer) return;
    drawer.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
    if (toggle) toggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  function initNavigation() {
    const header = document.getElementById('siteHeader');
    const progress = document.getElementById('scrollProgress');
    const backToTop = document.getElementById('backToTop');
    const toggle = document.getElementById('navToggle');
    const drawer = document.getElementById('mobileDrawer');
    const drawerClose = document.getElementById('drawerClose');

    const sections = Array.from(document.querySelectorAll('main section[id]'));
    const navLinks = Array.from(document.querySelectorAll('.nav-link'));

    function onScroll() {
      const scrollY = window.scrollY || window.pageYOffset;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, (scrollY / docHeight) * 100) : 0;

      if (progress) progress.style.width = `${pct}%`;
      if (header) header.classList.toggle('scrolled', scrollY > 40);
      if (backToTop) backToTop.classList.toggle('visible', scrollY > 500);

      // Scroll Spy
      let currentId = 'home';
      sections.forEach((sec) => {
        const top = sec.offsetTop - 130;
        if (scrollY >= top) currentId = sec.id;
      });
      navLinks.forEach((link) => {
        const hrefId = link.getAttribute('href')?.replace('#', '');
        link.classList.toggle('active', hrefId === currentId);
      });
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    backToTop?.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    toggle?.addEventListener('click', () => {
      if (!drawer) return;
      const willOpen = !drawer.classList.contains('open');
      drawer.classList.toggle('open', willOpen);
      drawer.setAttribute('aria-hidden', String(!willOpen));
      toggle.setAttribute('aria-expanded', String(willOpen));
      document.body.style.overflow = willOpen ? 'hidden' : '';
    });

    drawerClose?.addEventListener('click', closeDrawer);
    drawer?.addEventListener('click', (e) => {
      if (e.target === drawer) closeDrawer();
    });
    document.querySelectorAll('.mobile-nav-link').forEach((link) => {
      link.addEventListener('click', closeDrawer);
    });
  }

  /* --------------------------------------------------------------------------
     Scroll Reveal & Subtle Hero Diya Embers
  -------------------------------------------------------------------------- */
  function initScrollReveal() {
    const items = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    items.forEach((el) => observer.observe(el));
  }

  function initEmberCanvas() {
    const canvas = document.getElementById('emberCanvas');
    if (!canvas) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    const embers = [];
    const COUNT = 32;

    function resize() {
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    }

    function createEmber() {
      return {
        x: Math.random() * width,
        y: height + Math.random() * 120,
        r: 1 + Math.random() * 2.2,
        speedY: 0.25 + Math.random() * 0.55,
        driftX: (Math.random() - 0.5) * 0.35,
        alpha: 0.25 + Math.random() * 0.55
      };
    }

    resize();
    window.addEventListener('resize', resize);
    for (let i = 0; i < COUNT; i++) {
      const e = createEmber();
      e.y = Math.random() * height;
      embers.push(e);
    }

    function tick() {
      ctx.clearRect(0, 0, width, height);
      embers.forEach((e) => {
        e.y -= e.speedY;
        e.x += e.driftX;
        if (e.y < -10) {
          Object.assign(e, createEmber());
        }
        ctx.beginPath();
        ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 200, 96, ${e.alpha})`;
        ctx.shadowBlur = 10;
        ctx.shadowColor = 'rgba(255, 112, 31, 0.8)';
        ctx.fill();
      });
      requestAnimationFrame(tick);
    }

    tick();
  }

  /* --------------------------------------------------------------------------
     Bootstrap
  -------------------------------------------------------------------------- */
  document.addEventListener('DOMContentLoaded', () => {
    initLanguageSwitcher();
    initNavigation();
    initGalleryControls();
    initModals();
    initUpdatesFilter();
    initWishForm();
    initScrollReveal();
    initEmberCanvas();

    applyLanguage(state.lang);
    setInterval(updateCountdown, 1000);
  });
})();
