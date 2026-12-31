/* ============================================================================
   海境市 Haimgim · 四语国际字典引擎（assets/js/i18n.js）
   支持 ZH / EN / AM / SL 实时切换；AM/SL 留空词条自动回退中文，绝不空白
   ============================================================================ */
(function (H) {
  'use strict';

  const I18N = window.HAIMGIM_I18N || {};

  function getByPath(obj, path) {
    if (!obj || !path) return undefined;
    return path.split('.').reduce((acc, part) => (acc == null ? undefined : acc[part]), obj);
  }

  function t(path, fallback = '') {
    const cur = getByPath(I18N[H.state.lang], path);
    if (typeof cur === 'string' && cur.trim() !== '') return cur;
    const zh = getByPath(I18N.zh, path);
    if (typeof zh === 'string' && zh.trim() !== '') return zh;
    return fallback;
  }

  function countLangProgress(lang) {
    const src = I18N.zh;
    const dst = I18N[lang];
    let total = 0;
    let filled = 0;
    const walk = (s, d, keyPath) => {
      if (typeof s === 'string') {
        if (keyPath.startsWith('meta.')) return;
        total++;
        if (typeof d === 'string' && d.trim() !== '') filled++;
      } else if (Array.isArray(s)) {
        s.forEach((v, i) => walk(v, Array.isArray(d) ? d[i] : undefined, `${keyPath}.${i}`));
      } else if (s && typeof s === 'object') {
        Object.keys(s).forEach(k => walk(s[k], d ? d[k] : undefined, keyPath ? `${keyPath}.${k}` : k));
      }
    };
    walk(src, dst, '');
    return { filled, total };
  }

  function getAtmData(atm) {
    const base = H.DATA.ATMOSPHERES[atm] || H.DATA.ATMOSPHERES.day;
    return {
      ...base,
      short: t(`atmospheres.${atm}.short`, base.short),
      label: t(`atmospheres.${atm}.label`, base.label),
      lake: t(`atmospheres.${atm}.lake`, base.lake),
      rain: t(`atmospheres.${atm}.rain`, base.rain),
      caption: t(`atmospheres.${atm}.caption`, base.caption)
    };
  }

  function getLandmark(lm) {
    const id = lm.id;
    return {
      ...lm,
      name: t(`districts.items.${id}.name`, lm.name),
      alias: t(`districts.items.${id}.alias`, lm.alias),
      districtLabel: t(`districts.items.${id}.districtLabel`, lm.districtLabel),
      hours: t(`districts.items.${id}.hours`, lm.hours),
      transit: t(`districts.items.${id}.transit`, lm.transit),
      stay: t(`districts.items.${id}.stay`, lm.stay),
      excerpt: t(`districts.items.${id}.excerpt`, lm.excerpt),
      history: t(`districts.items.${id}.history`, lm.history),
      tips: t(`districts.items.${id}.tips`, lm.tips)
    };
  }

  function getRouteStops(routeKey) {
    const base = H.DATA.ROUTES[routeKey] || [];
    return base.map((s, i) => ({
      ...s,
      title: t(`routes.${routeKey}.${i}.title`, s.title),
      transit: t(`routes.${routeKey}.${i}.transit`, s.transit),
      desc: t(`routes.${routeKey}.${i}.desc`, s.desc),
      tip: t(`routes.${routeKey}.${i}.tip`, s.tip)
    }));
  }

  function getSeasonData(key) {
    const base = H.DATA.SEASONS[key];
    return {
      desc: t(`culture.seasons.${key}.desc`, base.desc),
      festivals: base.festivals.map((f, i) => ({
        date: t(`culture.seasons.${key}.festivals.${i}.date`, f.date),
        title: t(`culture.seasons.${key}.festivals.${i}.title`, f.title),
        desc: t(`culture.seasons.${key}.festivals.${i}.desc`, f.desc)
      }))
    };
  }

  function getOmikuji(idx) {
    const base = H.DATA.OMIKUJI[idx];
    return {
      ...base,
      rank: t(`culture.omikujiSlips.${idx}.rank`, base.rank),
      title: t(`culture.omikujiSlips.${idx}.title`, base.title),
      poem: t(`culture.omikujiSlips.${idx}.poem`, base.poem),
      meta: t(`culture.omikujiSlips.${idx}.meta`, base.meta)
    };
  }

  function getSpecialty(idx) {
    const base = H.DATA.SPECIALTIES[idx];
    return {
      ...base,
      kind: t(`culture.specialties.${idx}.kind`, base.kind),
      title: t(`culture.specialties.${idx}.title`, base.title),
      desc: t(`culture.specialties.${idx}.desc`, base.desc),
      where: t(`culture.specialties.${idx}.where`, base.where)
    };
  }

  function applyStaticTranslations() {
    document.documentElement.lang = t('meta.htmlLang', 'zh-CN');
    document.title = t('meta.title', document.title);

    const langLabel = document.getElementById('lang-cur-label');
    if (langLabel) langLabel.textContent = t('meta.langShort', H.state.lang.toUpperCase());

    document.querySelectorAll('.lang-option, .lang-mobile-btn').forEach(btn => {
      btn.setAttribute('aria-pressed', String(btn.dataset.lang === H.state.lang));
    });

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const val = t(el.dataset.i18n);
      if (!val) return;
      if (el.dataset.splitDone) delete el.dataset.splitDone;
      if (el.dataset.scrubDone) delete el.dataset.scrubDone;
      el.textContent = val;
    });

    document.querySelectorAll('[data-i18n-html]').forEach(el => {
      const val = t(el.dataset.i18nHtml);
      if (!val) return;
      if (el.dataset.splitDone) delete el.dataset.splitDone;
      if (el.dataset.scrubDone) delete el.dataset.scrubDone;
      el.innerHTML = val;
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const val = t(el.dataset.i18nPlaceholder);
      if (val) el.setAttribute('placeholder', val);
    });

    const tickerText = t('hero.tickerText');
    const ts1 = document.getElementById('ticker-span-1');
    const ts2 = document.getElementById('ticker-span-2');
    if (ts1 && tickerText) ts1.innerHTML = `${tickerText}&nbsp;&nbsp;&nbsp;`;
    if (ts2 && tickerText) ts2.innerHTML = `${tickerText}&nbsp;&nbsp;&nbsp;`;

    const tickerTrack = document.getElementById('ticker-track');
    const tickerPaused = tickerTrack && tickerTrack.classList.contains('is-paused');
    const tickerBtn = document.getElementById('ticker-toggle-btn');
    if (tickerBtn) tickerBtn.textContent = tickerPaused ? t('hero.tickerPlay', '继续') : t('hero.tickerPause', '暂停');
  }

  function setLanguage(lang, persist = true, notify = false) {
    if (!['zh', 'en', 'am', 'sl'].includes(lang)) return;
    H.state.lang = lang;
    if (persist) {
      try { localStorage.setItem('haigim-lang', lang); } catch (e) {}
    }

    applyStaticTranslations();
    if (H.features) {
      H.features.setAtmosphere(H.state.atmosphere, false);
      H.features.renderMapNodes();
      H.features.renderLandmarkCards();
      H.features.updatePassportUI();
      H.features.renderRoute(H.state.activeRoute);
      H.features.renderSeason(H.state.activeSeason);
      H.features.renderOmikuji(H.state.omikujiIdx);
      H.features.renderSpecialties();
    }

    if (H.motion && typeof H.motion.initTextScrollAnimations === 'function') {
      H.motion.initTextScrollAnimations(true);
    }
    if (window.ScrollTrigger) ScrollTrigger.refresh();

    if (notify) {
      if (lang === 'en') H.utils.showToast('Language switched to English');
      else if (lang === 'zh') H.utils.showToast('已切换为中文');
      else {
        const prog = countLangProgress(lang);
        const name = t('meta.langName', lang.toUpperCase());
        if (prog.filled >= prog.total) {
          H.utils.showToast(`已切换为 ${name}`);
        } else {
          H.utils.showToast(`${name}：已填 ${prog.filled}/${prog.total} 项，留空项自动回退中文（可在 assets/i18n/translations.js 填入）`);
        }
      }
    }
  }

  H.i18n = {
    getByPath,
    t,
    countLangProgress,
    getAtmData,
    getLandmark,
    getRouteStops,
    getSeasonData,
    getOmikuji,
    getSpecialty,
    applyStaticTranslations,
    setLanguage
  };
})(window.Haimgim = window.Haimgim || {});
