/* ============================================================================
   海境市 Haimgim · 弹窗管理与站点启动入口（assets/js/main.js）
   ============================================================================ */
(function (H) {
  'use strict';

  const { state, utils, i18n, features, motion } = H;

  function initDialogs() {
    document.querySelectorAll('dialog').forEach(dlg => {
      dlg.addEventListener('close', () => { dlg.returnValue = ''; });
    });

    if (!('closedBy' in HTMLDialogElement.prototype)) {
      const outside = (e, d) => {
        const r = d.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      for (const d of document.querySelectorAll('dialog[closedby="any"]')) {
        let downOut = false;
        d.addEventListener('pointerdown', (e) => { downOut = outside(e, d); });
        d.addEventListener('pointerup', (e) => { if (downOut && outside(e, d)) d.close(); });
      }
    }

    document.getElementById('open-search-btn').addEventListener('click', () => {
      document.getElementById('search-modal').showModal();
      features.runSearch(document.getElementById('site-search-input').value);
    });
    document.getElementById('site-search-input').addEventListener('input', (e) => features.runSearch(e.target.value));
    document.querySelectorAll('.hint-chip[data-q]').forEach(chip => {
      chip.addEventListener('click', () => {
        const input = document.getElementById('site-search-input');
        input.value = chip.dataset.q;
        features.runSearch(chip.dataset.q);
        input.focus();
      });
    });

    document.getElementById('open-passport-btn').addEventListener('click', () => {
      features.renderPassportGrid();
      document.getElementById('passport-modal').showModal();
    });
    document.getElementById('passport-export-btn').addEventListener('click', features.exportPassportLog);
    document.getElementById('export-itinerary-btn').addEventListener('click', features.exportPassportLog);
    document.getElementById('modal-export-btn').addEventListener('click', features.exportPassportLog);
    document.getElementById('passport-clear-btn').addEventListener('click', () => {
      state.stamps = [];
      features.saveStamps();
      utils.showToast(state.lang === 'en' ? 'Passport stamps cleared' : '已清空护照印章');
    });

    document.getElementById('open-pass-btn').addEventListener('click', () => {
      features.renderPass('48');
      document.getElementById('pass-modal').showModal();
    });
    document.querySelectorAll('.pass-tier-btn').forEach(b => {
      b.addEventListener('click', () => features.renderPass(b.dataset.pass));
    });
    document.getElementById('open-brochure-btn').addEventListener('click', () => {
      document.getElementById('brochure-modal').showModal();
    });
    const printBtn = document.getElementById('brochure-print-btn');
    if (printBtn) printBtn.addEventListener('click', () => window.print());

    document.getElementById('open-menu-btn').addEventListener('click', () => {
      document.getElementById('mobile-menu-modal').showModal();
    });
    document.querySelectorAll('[data-mobile-nav]').forEach(a => {
      a.addEventListener('click', (e) => {
        e.preventDefault();
        document.getElementById('mobile-menu-modal').close();
        motion.playChapterTransition(a.dataset.mobileNav);
      });
    });

    window.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        const sm = document.getElementById('search-modal');
        if (!sm.open) {
          sm.showModal();
          features.runSearch(document.getElementById('site-search-input').value);
        }
      }
    });
  }

  function boot() {
    features.bindEvents();
    i18n.setLanguage(state.lang, false, false);
    initDialogs();
    motion.initCompassCursor();

    document.getElementById('skip-preloader').addEventListener('click', motion.finishPreloaderImmediately);
    document.getElementById('replay-preloader-btn').addEventListener('click', () => motion.playPreloader('full'));
    document.getElementById('footer-replay-btn').addEventListener('click', () => motion.playPreloader('full'));
    document.getElementById('mobile-replay-btn').addEventListener('click', () => {
      document.getElementById('mobile-menu-modal').close();
      motion.playPreloader('full');
    });

    document.querySelectorAll('[data-chapter-link]').forEach(link => {
      link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');
        if (href && href.startsWith('#')) {
          e.preventDefault();
          motion.playChapterTransition(href);
        }
      });
    });

    window.addEventListener('pageshow', (e) => {
      if (e.persisted) motion.playPreloader('full');
    });

    let waited = 0;
    const startMotion = () => {
      if (window.gsap || waited > 1800) {
        motion.initScrollAndParallax();
        features.setupRouteScrollTriggers();
        motion.playPreloader('full');
      } else {
        waited += 60;
        setTimeout(startMotion, 60);
      }
    };
    startMotion();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})(window.Haimgim = window.Haimgim || {});
