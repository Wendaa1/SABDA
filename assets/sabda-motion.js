/**
 * Shared Controller for:
 * 1) Centered SABDA Logo Click -> KTI Title Showcase Popover
 * 2) TikTok-Inspired Page-Load Animation (ONLY Landing <-> Menu 1-4 transitions, focused on destination arrival)
 */
(function () {
  'use strict';

  const KTI_TITLE_PREFIX = 'SABDA';
  const KTI_TITLE_BODY = 'Sinergi Aksi Batannyuh Dukung Arus Sirkular';
  const STORAGE_TS_KEY = 'sabda_nav_ts';
  const STORAGE_LABEL_KEY = 'sabda_nav_label';

  const MENU_PAGES = new Set([
    'beranda.html',
    'catatan.html',
    'etalase.html',
    'pojok-pemuda.html'
  ]);

  const TARGET_LABELS = {
    'index.html': 'Kembali ke SABDA',
    'beranda.html': 'Menuju Home',
    'catatan.html': 'Menuju Empowerment',
    'etalase.html': 'Menuju Product',
    'pojok-pemuda.html': 'Menuju Yowana Corner'
  };

  function getReducedMotion() {
    return Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }

  function ensureTransitionOverlay() {
    let overlay = document.getElementById('sabdaPageTransition');
    if (overlay) return overlay;
    overlay = document.createElement('div');
    overlay.id = 'sabdaPageTransition';
    overlay.className = 'sabda-transition';
    overlay.setAttribute('aria-hidden', 'true');
    overlay.innerHTML = `
      <div class="sabda-tr-backdrop" aria-hidden="true"></div>
      <div class="sabda-tr-stage">
        <div class="sabda-tr-hero">
          <div class="sabda-tr-crest-wrap">
            <span class="sabda-tr-crest-halo" aria-hidden="true"></span>
            <img class="sabda-tr-logo" src="assets/sabda-logo.png?v=2" alt="" width="102" height="102">
          </div>
          <div class="sabda-tr-bar" aria-hidden="true"></div>
          <div class="sabda-tr-wordmark" aria-hidden="true">
            <span>S</span><span>A</span><span>B</span><span>D</span><span>A</span>
          </div>
          <span class="sabda-tr-caption" id="sabdaTrCaption">SABDA Batannyuh</span>
        </div>
      </div>
    `;
    document.body.appendChild(overlay);
    return overlay;
  }

  function clearAllTransitionState(overlay) {
    document.documentElement.classList.remove('is-sabda-entering', 'is-sabda-flying');
    if (!overlay) return;
    overlay.classList.remove('is-active', 'is-expanding', 'is-wordmark', 'is-shrinking', 'is-done');
    overlay.style.removeProperty('--tr-dx');
    overlay.style.removeProperty('--tr-dy');
    overlay.style.removeProperty('--tr-scale');
  }

  function playArrivalAnimation() {
    let entered = false;
    let savedLabel = '';

    try {
      const ts = Number(sessionStorage.getItem(STORAGE_TS_KEY) || 0);
      if (ts && (Date.now() - ts) < 6000) {
        entered = true;
        savedLabel = sessionStorage.getItem(STORAGE_LABEL_KEY) || '';
      }
      sessionStorage.removeItem(STORAGE_TS_KEY);
      sessionStorage.removeItem(STORAGE_LABEL_KEY);
    } catch (_e) {}

    if (!entered) {
      document.documentElement.classList.remove('is-sabda-entering');
      return;
    }

    const overlay = ensureTransitionOverlay();
    const captionEl = document.getElementById('sabdaTrCaption');
    if (captionEl && savedLabel) captionEl.textContent = savedLabel;

    if (getReducedMotion()) {
      clearAllTransitionState(overlay);
      return;
    }

    const brandBtn = document.getElementById('heroBrandToggle') || document.getElementById('pillBrandToggle');

    /* Beat 1: Crisp white backdrop active immediately */
    document.documentElement.classList.add('is-sabda-flying');
    overlay.classList.add('is-active');

    /* Beat 2: Expanding geometric diamond accent & gold bar + emergent emblem/wordmark */
    requestAnimationFrame(() => {
      overlay.classList.add('is-expanding');
      window.setTimeout(() => {
        document.documentElement.classList.remove('is-sabda-entering');
        overlay.classList.add('is-wordmark');
      }, 140);
    });

    /* Beat 3: Smooth GPU glide from exact emblem center into live navbar SABDA crest */
    window.setTimeout(() => {
      const crestWrap = overlay.querySelector('.sabda-tr-crest-wrap');
      const targetImg = brandBtn ? (brandBtn.querySelector('img') || brandBtn) : null;
      if (crestWrap && targetImg) {
        const cRect = crestWrap.getBoundingClientRect();
        const tRect = targetImg.getBoundingClientRect();
        if (cRect.width > 10 && tRect.width > 5) {
          const dx = (tRect.left + tRect.width * 0.5) - (cRect.left + cRect.width * 0.5);
          const dy = (tRect.top + tRect.height * 0.5) - (cRect.top + cRect.height * 0.5);
          const scale = Math.max(0.24, Math.min(0.75, tRect.width / cRect.width));
          overlay.style.setProperty('--tr-dx', `${dx.toFixed(1)}px`);
          overlay.style.setProperty('--tr-dy', `${dy.toFixed(1)}px`);
          overlay.style.setProperty('--tr-scale', `${scale.toFixed(3)}`);
        }
      }
      overlay.classList.add('is-shrinking');
    }, 820);

    /* Beat 4: Reveal real navbar crest smoothly as docked emblem settles */
    window.setTimeout(() => {
      document.documentElement.classList.remove('is-sabda-flying');
      overlay.classList.add('is-done');
      if (brandBtn) {
        brandBtn.classList.add('is-logo-arrived');
        window.setTimeout(() => brandBtn.classList.remove('is-logo-arrived'), 750);
      }
    }, 1480);

    window.setTimeout(() => {
      clearAllTransitionState(overlay);
    }, 1760);

    /* Failsafe cleanup */
    window.setTimeout(() => {
      clearAllTransitionState(overlay);
    }, 2400);
  }

  let isNavigating = false;

  function triggerPageTransition(targetHref) {
    if (!targetHref) return;
    if (getReducedMotion()) {
      window.location.href = targetHref;
      return;
    }
    if (isNavigating) return;
    isNavigating = true;

    const cleanTarget = targetHref.split('#')[0].split('?')[0].split('/').pop() || 'index.html';
    const label = TARGET_LABELS[cleanTarget] || 'Membuka SABDA';

    try {
      sessionStorage.setItem(STORAGE_TS_KEY, String(Date.now()));
      sessionStorage.setItem(STORAGE_LABEL_KEY, label);
    } catch (_e) {}

    /* Navigate immediately so the animation focuses purely on the newly loaded destination page */
    window.location.href = targetHref;
  }

  function wirePageLinkTransitions() {
    document.addEventListener('click', (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const anchor = e.target.closest('a[href]');
      if (!anchor) return;
      if (anchor.hasAttribute('download')) return;
      const targetAttr = (anchor.getAttribute('target') || '').trim().toLowerCase();
      if (targetAttr && targetAttr !== '_self') return;

      const rawHref = (anchor.getAttribute('href') || '').trim();
      if (!rawHref || rawHref.startsWith('#') || rawHref.startsWith('mailto:') || rawHref.startsWith('tel:')) return;

      let resolved;
      try {
        resolved = new URL(rawHref, window.location.href);
      } catch (_err) {
        return;
      }

      if (resolved.origin !== window.location.origin) return;

      const targetFile = resolved.pathname.split('/').pop() || 'index.html';
      const currentFile = window.location.pathname.split('/').pop() || 'index.html';

      if (targetFile === currentFile && resolved.search === window.location.search && resolved.hash) {
        return;
      }

      const isLandingCurrent = currentFile === 'index.html' || currentFile === '';
      const isLandingTarget = targetFile === 'index.html';
      const isCrossLandingBoundary =
        (isLandingCurrent && MENU_PAGES.has(targetFile)) ||
        (MENU_PAGES.has(currentFile) && isLandingTarget);

      /* Animation ONLY triggers when switching Landing <-> Menu 1-4; Menu 1-4 internal switches stay instant */
      if (!isCrossLandingBoundary) return;

      e.preventDefault();
      triggerPageTransition(resolved.href);
    });

    window.addEventListener('pageshow', (e) => {
      if (e.persisted) {
        isNavigating = false;
        clearAllTransitionState(document.getElementById('sabdaPageTransition'));
      }
    });
  }

  function initKtiPopover() {
    const brandBtn = document.getElementById('heroBrandToggle') || document.getElementById('pillBrandToggle');
    const navContainer = document.getElementById('heroNav') || document.getElementById('portalNav');
    if (!brandBtn || !navContainer) return;

    const hostParent = document.querySelector('.site-header') || navContainer;
    hostParent.classList.add('sabda-kti-wrap');

    let card = document.getElementById('sabdaKtiCard');
    if (!card) {
      card = document.createElement('div');
      card.id = 'sabdaKtiCard';
      card.className = 'sabda-kti-card';
      card.setAttribute('role', 'dialog');
      card.setAttribute('aria-label', 'Judul Karya Tulis Ilmiah SABDA');
      card.setAttribute('aria-hidden', 'true');
      card.innerHTML = `
        <span class="sabda-kti-corners" aria-hidden="true"></span>
        <button type="button" class="sabda-kti-close" id="sabdaKtiClose" aria-label="Tutup judul karya tulis">&times;</button>
        <div class="sabda-kti-crest" aria-hidden="true">
          <img src="assets/sabda-logo.png?v=2" alt="" width="52" height="52">
        </div>
        <div class="sabda-kti-rule" aria-hidden="true"><span></span><i></i><span></span></div>
        <p class="sabda-kti-title">
          <span class="kti-prefix">${KTI_TITLE_PREFIX}:</span>
          ${KTI_TITLE_BODY}
        </p>
      `;
      hostParent.appendChild(card);
    }

    const closeBtn = document.getElementById('sabdaKtiClose');

    function setOpen(nextOpen) {
      card.classList.toggle('is-open', nextOpen);
      card.setAttribute('aria-hidden', String(!nextOpen));
      brandBtn.setAttribute('aria-expanded', String(nextOpen));
      if (nextOpen && navContainer.classList.contains('is-scrolled')) {
        navContainer.classList.add('is-expanded');
      }
    }

    brandBtn.setAttribute('aria-expanded', 'false');
    brandBtn.setAttribute('aria-controls', 'sabdaKtiCard');

    brandBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = !card.classList.contains('is-open');
      setOpen(willOpen);
    });

    if (closeBtn) {
      closeBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        setOpen(false);
      });
    }

    document.addEventListener('click', (e) => {
      if (card.classList.contains('is-open') && !card.contains(e.target) && !brandBtn.contains(e.target)) {
        setOpen(false);
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && card.classList.contains('is-open')) {
        setOpen(false);
      }
    });
  }

  window.SabdaMotion = {
    navigateWithAnimation: triggerPageTransition
  };

  function boot() {
    playArrivalAnimation();
    wirePageLinkTransitions();
    initKtiPopover();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
