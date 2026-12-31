/* ============================================================================
   海境市 Haimgim · 动效、视差与转场编排（assets/js/motion.js）
   包含：文字拆分显现、导航自适应反色、罗盘指针、开屏/章节视差幕布、GSAP + Lenis
   ============================================================================ */
(function (H) {
  'use strict';

  const { state, utils, i18n } = H;

  function splitIntoMaskedLines(el) {
    if (!el || el.dataset.splitDone) return [];
    el.dataset.splitDone = '1';
    const parts = el.innerHTML.trim().split(/<br\s*\/?>/i).map(s => s.trim()).filter(Boolean);
    el.innerHTML = parts.map(part => `<span class="split-mask"><span class="split-line">${part}</span></span>`).join('');
    return Array.from(el.querySelectorAll('.split-line'));
  }

  function splitIntoScrubUnits(el) {
    if (!el || el.dataset.scrubDone) return [];
    el.dataset.scrubDone = '1';
    const walk = (node) => {
      if (node.nodeType === Node.TEXT_NODE) {
        const text = node.nodeValue;
        if (!text || !text.trim()) return;
        const tokens = text.match(/[A-Za-z0-9'’·—\-]+[.,;:!?…]*|[\u4e00-\u9fff]{1,2}[，。；、！？：）】」》]?|\s+|./g) || [text];
        const frag = document.createDocumentFragment();
        tokens.forEach(tok => {
          if (/^\s+$/.test(tok)) frag.appendChild(document.createTextNode(tok));
          else {
            const span = document.createElement('span');
            span.className = 'scrub-unit';
            span.textContent = tok;
            frag.appendChild(span);
          }
        });
        node.parentNode.replaceChild(frag, node);
      } else if (node.nodeType === Node.ELEMENT_NODE) {
        Array.from(node.childNodes).forEach(walk);
      }
    };
    walk(el);
    return Array.from(el.querySelectorAll('.scrub-unit'));
  }

  let textAnimInstances = [];
  let motionReady = false;

  function clearTextScrollAnimations() {
    textAnimInstances.forEach(inst => {
      try {
        if (inst.scrollTrigger) inst.scrollTrigger.kill();
        if (typeof inst.kill === 'function') inst.kill();
      } catch (e) {}
    });
    textAnimInstances = [];
  }

  function initTextScrollAnimations(fromLangSwitch = false) {
    if (fromLangSwitch && !motionReady) return;
    clearTextScrollAnimations();
    if (!window.gsap || !window.ScrollTrigger || utils.prefersReduced()) return;

    const heroTitle = document.querySelector('[data-hero-split]');
    if (heroTitle) {
      const heroLines = heroTitle.dataset.splitDone
        ? Array.from(heroTitle.querySelectorAll('.split-line'))
        : splitIntoMaskedLines(heroTitle);
      if (fromLangSwitch && heroLines.length) {
        gsap.fromTo(heroLines, { yPercent: 105 }, { yPercent: 0, duration: 0.75, stagger: 0.06, ease: 'power4.out', overwrite: true });
      }
    }

    document.querySelectorAll('[data-split]').forEach(el => {
      const lines = el.dataset.splitDone
        ? Array.from(el.querySelectorAll('.split-line'))
        : splitIntoMaskedLines(el);
      if (!lines.length) return;
      const rect = el.getBoundingClientRect();
      if (fromLangSwitch && rect.top < window.innerHeight * 0.88) {
        const tw = gsap.fromTo(lines, { yPercent: 105 }, { yPercent: 0, duration: 0.65, stagger: 0.05, ease: 'power4.out', overwrite: true });
        textAnimInstances.push(tw);
      } else {
        const tw = gsap.from(lines, {
          yPercent: 115,
          duration: 1.3,
          stagger: 0.08,
          ease: 'power4.out',
          scrollTrigger: { trigger: el, start: 'top 88%', once: true }
        });
        textAnimInstances.push(tw);
      }
    });

    document.querySelectorAll('[data-scrub-text]').forEach(el => {
      const units = el.dataset.scrubDone
        ? Array.from(el.querySelectorAll('.scrub-unit'))
        : splitIntoScrubUnits(el);
      if (!units.length) return;
      const tw = gsap.fromTo(units, { opacity: 0.16 }, {
        opacity: 1,
        stagger: 0.08,
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top 84%', end: 'bottom 46%', scrub: true }
      });
      textAnimInstances.push(tw);
    });
  }

  function playHeroLinesIn() {
    const heroTitle = document.querySelector('[data-hero-split]');
    if (!heroTitle || !window.gsap || utils.prefersReduced()) return;
    const lines = heroTitle.dataset.splitDone
      ? Array.from(heroTitle.querySelectorAll('.split-line'))
      : splitIntoMaskedLines(heroTitle);
    gsap.fromTo(lines, { yPercent: 115 }, { yPercent: 0, duration: 1.45, stagger: 0.09, ease: 'power4.out', overwrite: true });
  }

  function updateHeaderTone() {
    const header = document.getElementById('site-header');
    if (!header) return;
    const y = 38;
    const isOver = (sel) => Array.from(document.querySelectorAll(sel)).some(el => {
      const r = el.getBoundingClientRect();
      return r.top <= y && r.bottom >= y;
    });
    const onDarkPhoto = isOver('#hero, .fullbleed-photo, .map-frame, .site-footer');
    const onLightCanvas = !onDarkPhoto && (state.atmosphere === 'day' || (state.atmosphere === 'dusk' && isOver('.section-mineral')));
    header.classList.toggle('is-on-light', onLightCanvas);
  }

  function initCompassCursor() {
    if (!utils.isFinePointer() || utils.prefersReduced()) return;
    const cur = document.getElementById('compass-cursor');
    const needle = document.getElementById('compass-needle');
    const word = document.getElementById('compass-word');
    if (!cur || !needle) return;

    document.documentElement.classList.add('has-custom-cursor');
    let lx = null;
    let ly = null;
    let ang = 0;

    window.addEventListener('pointermove', (e) => {
      // 同步零延迟贴合原生光标，消除跟随拖影
      cur.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      cur.style.opacity = '1';
      if (lx !== null) {
        const dx = e.clientX - lx;
        const dy = e.clientY - ly;
        if (dx * dx + dy * dy > 12) {
          const target = Math.atan2(dy, dx) * 180 / Math.PI + 90;
          ang += ((target - ang) % 360 + 540) % 360 - 180;
          needle.style.transform = `rotate(${ang}deg)`;
          lx = e.clientX;
          ly = e.clientY;
        }
      } else {
        lx = e.clientX;
        ly = e.clientY;
      }
    }, { passive: true });

    const hideCursor = () => { cur.style.opacity = '0'; };
    document.addEventListener('pointerleave', hideCursor);
    window.addEventListener('blur', hideCursor);

    const interactiveSel = 'a, button, summary, [role="button"], .map-node, .hint-chip';
    document.addEventListener('pointerover', (e) => {
      const target = e.target;
      if (!target || !target.closest) return;
      const hot = target.closest('[data-cursor]');
      if (hot) {
        word.textContent = hot.dataset.cursor;
        cur.classList.add('is-hot');
        cur.classList.remove('is-pointer');
        return;
      }
      if (target.closest(interactiveSel)) {
        cur.classList.add('is-pointer');
      }
    });

    document.addEventListener('pointerout', (e) => {
      const target = e.target;
      if (!target || !target.closest) return;
      const hot = target.closest('[data-cursor]');
      if (hot && !hot.contains(e.relatedTarget)) cur.classList.remove('is-hot');
      const hit = target.closest(interactiveSel);
      if (hit && !hit.contains(e.relatedTarget)) cur.classList.remove('is-pointer');
    });
  }

  function finishPreloaderImmediately() {
    const pre = document.getElementById('preloader');
    if (state.preloaderTl) {
      state.preloaderTl.kill();
      state.preloaderTl = null;
    }
    if (pre) pre.hidden = true;
    if (window.gsap) {
      gsap.set('#hero-visual', { scale: 1, clearProps: 'transform' });
      gsap.set('#hero-title .split-line', { yPercent: 0 });
    }
  }

  function playPreloader(mode = 'full', onMidpoint) {
    const pre = document.getElementById('preloader');
    const c1 = pre.querySelector('.preloader-curtain--1');
    const c2 = pre.querySelector('.preloader-curtain--2');
    const c3 = pre.querySelector('.preloader-curtain--3');
    const stage = document.getElementById('preloader-stage');
    const countEl = document.getElementById('preloader-count');
    const barFill = document.getElementById('preloader-bar-fill');
    const capEl = document.getElementById('preloader-caption');
    const heroVisual = document.getElementById('hero-visual');
    const drawEls = pre.querySelectorAll('[data-draw]');

    if (utils.prefersReduced() || !window.gsap) {
      if (typeof onMidpoint === 'function') onMidpoint();
      pre.hidden = true;
      return;
    }
    if (state.preloaderTl) state.preloaderTl.kill();
    pre.hidden = false;
    gsap.set([c1, c2, c3], { clipPath: 'inset(0% 0% 0% 0%)', yPercent: 0 });
    gsap.set(stage, { opacity: 1, y: 0 });
    gsap.set(barFill, { scaleX: 0 });
    drawEls.forEach(el => {
      try {
        const len = el.getTotalLength();
        gsap.set(el, { strokeDasharray: len, strokeDashoffset: len });
      } catch (e) {}
    });

    const tl = gsap.timeline({
      onComplete: () => {
        pre.hidden = true;
        state.preloaderTl = null;
      }
    });
    state.preloaderTl = tl;

    if (mode === 'chapter') {
      countEl.textContent = '··';
      capEl.textContent = i18n.t('preloader.chapter', '翻页中……');
      tl.fromTo([c3, c2, c1], { clipPath: 'inset(100% 0% 0% 0%)', yPercent: 12 }, { clipPath: 'inset(0% 0% 0% 0%)', yPercent: 0, duration: 0.4, stagger: 0.05, ease: 'power3.inOut' })
        .call(() => { if (typeof onMidpoint === 'function') onMidpoint(); })
        .to(barFill, { scaleX: 1, duration: 0.25 }, '<')
        .to(stage, { opacity: 0, y: -16, duration: 0.2 })
        .to([c1, c2, c3], { clipPath: 'inset(0% 0% 100% 0%)', yPercent: -12, duration: 0.54, stagger: 0.06, ease: 'power4.inOut' }, '-=0.1');
      return;
    }

    const counter = { val: 0 };
    capEl.textContent = i18n.t('preloader.c1', '正在展卷……');
    gsap.set(heroVisual, { scale: 1.12 });
    tl.to(drawEls, { strokeDashoffset: 0, duration: 0.95, stagger: 0.05, ease: 'power2.out' }, 0)
      .to(counter, {
        val: 100,
        duration: 1.1,
        ease: 'power2.inOut',
        onUpdate: () => {
          const v = Math.round(counter.val);
          countEl.textContent = String(v).padStart(2, '0');
          if (v > 38 && v < 88) capEl.textContent = i18n.t('preloader.c2', 'LAKE GINJUH · 静湖晨岚展卷中……');
          else if (v >= 88) capEl.textContent = i18n.t('preloader.c3', 'WELCOME TO HAIMGIM · 欢迎入城');
        }
      }, 0)
      .to(barFill, { scaleX: 1, duration: 1.1, ease: 'power2.inOut' }, 0)
      .to(stage, { opacity: 0, y: -26, duration: 0.32, ease: 'power3.in' }, 1.06)
      .to([c1, c2, c3], { clipPath: 'inset(0% 0% 100% 0%)', yPercent: -14, duration: 0.85, stagger: 0.09, ease: 'power4.inOut' }, 1.15)
      .to(heroVisual, { scale: 1, duration: 1.15, ease: 'power3.out' }, 1.18)
      .call(() => playHeroLinesIn(), null, 1.36);
  }

  function playChapterTransition(selector) {
    const target = document.querySelector(selector);
    if (!target) return;
    playPreloader('chapter', () => {
      if (state.lenis) state.lenis.scrollTo(target, { immediate: true, offset: -64 });
      else target.scrollIntoView({ behavior: 'auto' });
    });
  }

  function initScrollAndParallax() {
    if (!window.gsap) return;
    motionReady = true;
    if (window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);

    if (window.Lenis && !utils.prefersReduced() && !('ontouchstart' in window)) {
      state.lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
      state.lenis.on('scroll', () => { if (window.ScrollTrigger) ScrollTrigger.update(); });
      gsap.ticker.add((t) => state.lenis.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
    }

    const header = document.getElementById('site-header');
    if (window.ScrollTrigger) {
      ScrollTrigger.config({ ignoreMobileResize: true });
      ScrollTrigger.create({
        start: 36,
        onUpdate: (self) => {
          header.classList.toggle('is-scrolled', self.scroll() > 36);
          updateHeaderTone();
        }
      });
      window.addEventListener('scroll', updateHeaderTone, { passive: true });
      updateHeaderTone();

      const navLinks = Array.from(document.querySelectorAll('.primary-nav .nav-link'));
      ['#overview', '#districts', '#routes', '#culture', '#info'].forEach(secId => {
        const sec = document.querySelector(secId);
        if (!sec) return;
        ScrollTrigger.create({
          trigger: sec,
          start: 'top 48%',
          end: 'bottom 48%',
          onToggle: (self) => {
            if (self.isActive) navLinks.forEach(a => a.classList.toggle('is-active', a.getAttribute('href') === secId));
          }
        });
      });

      if (!CSS.supports('(animation-timeline: scroll()) and (animation-range: entry)')) {
        ScrollTrigger.create({
          start: 0,
          end: 'max',
          onUpdate: (self) => document.getElementById('scroll-progress').style.setProperty('--progress', self.progress.toFixed(4))
        });
      }

      if (!utils.prefersReduced()) {
        const factor = window.matchMedia('(max-width: 768px)').matches ? 0.45 : 1;

        document.querySelectorAll('.hero-layer[data-depth]').forEach(layer => {
          gsap.to(layer, {
            yPercent: Number(layer.dataset.depth) * 60 * factor,
            ease: 'none',
            scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true }
          });
        });

        gsap.to('.hero-content', {
          y: -48 * factor,
          opacity: 0.12,
          ease: 'none',
          scrollTrigger: { trigger: '#hero', start: 'top top', end: '72% top', scrub: true }
        });

        initTextScrollAnimations(false);

        document.querySelectorAll('[data-reveal-img]').forEach(box => {
          const img = box.querySelector('img');
          const tl = gsap.timeline({ scrollTrigger: { trigger: box, start: 'top 88%', once: true } });
          tl.fromTo(box, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.35, ease: 'power4.inOut' });
          if (img) tl.fromTo(img, { scale: 1.22 }, { scale: 1, duration: 1.85, ease: 'power3.out' }, 0);
        });

        document.querySelectorAll('[data-fade]').forEach(el => {
          gsap.fromTo(el, { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 1.05, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
        });

        document.querySelectorAll('.ip-box > img').forEach(img => {
          gsap.fromTo(img, { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } });
        });

        const fb = document.querySelector('.footer-big');
        if (fb) {
          gsap.from(fb, { yPercent: 34, opacity: 0, duration: 1.45, ease: 'power3.out', scrollTrigger: { trigger: '.site-footer', start: 'top 90%', once: true } });
        }
      }
    }

    if (utils.isFinePointer() && !utils.prefersReduced()) {
      const hero = document.getElementById('hero');
      const movers = Array.from(document.querySelectorAll('.hero-layer[data-pointer]')).map(el => ({
        amp: Number(el.dataset.pointer),
        qx: gsap.quickTo(el, 'x', { duration: 0.65, ease: 'power3.out' }),
        qy: gsap.quickTo(el, 'y', { duration: 0.65, ease: 'power3.out' })
      }));
      hero.addEventListener('pointermove', (e) => {
        const r = hero.getBoundingClientRect();
        const nx = (e.clientX - r.left) / r.width - 0.5;
        const ny = (e.clientY - r.top) / r.height - 0.5;
        movers.forEach(m => {
          m.qx(nx * m.amp);
          m.qy(ny * m.amp * 0.55);
        });
      });
      hero.addEventListener('pointerleave', () => movers.forEach(m => { m.qx(0); m.qy(0); }));
    }
  }

  H.motion = {
    splitIntoMaskedLines,
    splitIntoScrubUnits,
    initTextScrollAnimations,
    playHeroLinesIn,
    updateHeaderTone,
    initCompassCursor,
    finishPreloaderImmediately,
    playPreloader,
    playChapterTransition,
    initScrollAndParallax
  };
})(window.Haimgim = window.Haimgim || {});
