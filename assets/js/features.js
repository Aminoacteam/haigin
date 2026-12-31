/* ============================================================================
   海境市 Haimgim · 核心交互功能模块（assets/js/features.js）
   包含：集章护照、昼暮夜氛围与 Web Audio 音效、盆地地图、48h 路线、四季与抽签、搜索与通票
   ============================================================================ */
(function (H) {
  'use strict';

  const { state, DATA, utils, i18n } = H;

  /* ---------- 集章护照 + 木戳低频音效 ---------- */
  function isStamped(id) {
    return state.stamps.some(s => s.id === id);
  }

  function saveStamps() {
    try { localStorage.setItem('haigim-stamps', JSON.stringify(state.stamps)); } catch (e) {}
    updatePassportUI();
  }

  function playStampThud() {
    if (!state.soundOn || !state.audioCtx) return;
    const now = state.audioCtx.currentTime;
    const osc = state.audioCtx.createOscillator();
    const g = state.audioCtx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(140, now);
    osc.frequency.exponentialRampToValueAtTime(48, now + 0.09);
    g.gain.setValueAtTime(0.18, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
    osc.connect(g);
    g.connect(state.audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.12);
  }

  function toggleStamp(id) {
    const rawLm = DATA.LANDMARKS.find(x => x.id === id);
    if (!rawLm) return false;
    const lm = i18n.getLandmark(rawLm);
    const idx = state.stamps.findIndex(s => s.id === id);
    let stamped = false;
    if (idx >= 0) {
      state.stamps.splice(idx, 1);
      utils.showToast(state.lang === 'en' ? `Removed stamp for "${lm.name}"` : `已拭去「${lm.name}」纪念戳`);
    } else {
      state.stamps.push({ id: lm.id, name: lm.name, date: new Date().toISOString().slice(0, 10) });
      stamped = true;
      playStampThud();
      if (state.stamps.length === 3) {
        utils.showToast(state.lang === 'en' ? '★ 3 stamps collected! Secret Hoikim Honor Seal unlocked' : '★ 盖章成功！集满 3 枚已解锁「霍伊肯秘境荣誉通行印」');
      } else {
        utils.showToast(state.lang === 'en' ? `Stamped "${lm.name}" (${state.stamps.length}/9)` : `啪！已加盖「${lm.name}」纪念戳（${state.stamps.length}/9）`);
      }
    }
    saveStamps();
    return stamped;
  }

  function renderPassportGrid() {
    const grid = document.getElementById('passport-grid');
    if (!grid) return;
    grid.innerHTML = DATA.LANDMARKS.map((raw, i) => {
      const lm = i18n.getLandmark(raw);
      const rec = state.stamps.find(s => s.id === lm.id);
      const rot = ((i % 3) - 1) * 7 - 3;
      const shortName = lm.name.split('·')[0].trim();
      return rec
        ? `<div class="stamp-slot is-filled" style="--rot:${rot}deg;">
            ${utils.buildStampSVG(lm.stampMotif, lm.seal)}
            <span class="stamp-slot-name">${shortName}</span>
           </div>`
        : `<div class="stamp-slot">
            <span class="stamp-slot-empty">${lm.frame}<br>${state.lang === 'en' ? 'UNSTAMPED' : '待打卡'}</span>
            <span class="stamp-slot-name" style="opacity:0.55;">${shortName}</span>
           </div>`;
    }).join('');
  }

  function updatePassportUI() {
    const n = state.stamps.length;
    const cnt = document.getElementById('passport-counter');
    if (cnt) cnt.textContent = `${n}/9`;
    const prog = document.getElementById('passport-progress-txt');
    if (prog) prog.textContent = `${n} / 9 COLLECTED`;
    const honor = document.getElementById('honor-banner');
    if (honor) honor.hidden = n < 3;

    document.querySelectorAll('.map-node').forEach(node => {
      node.classList.toggle('is-stamped', isStamped(node.dataset.id));
    });
    document.querySelectorAll('[data-card-stamp-mark]').forEach(el => {
      el.hidden = !isStamped(el.dataset.cardStampMark);
    });
    document.querySelectorAll('[data-stamp-btn]').forEach(btn => {
      const st = isStamped(btn.dataset.stampBtn);
      btn.classList.toggle('is-stamped', st);
      btn.textContent = st ? i18n.t('districts.stampedShort', '✓ 已盖戳') : i18n.t('districts.stampShort', '盖纪念戳');
    });
    updateMapPreview(state.selectedLandmarkId);
    renderPassportGrid();
  }

  function exportPassportLog() {
    const lines = [
      '=== 海境市 Haimgim · 漫游集章行记 ===',
      '官网：hg.gov.am  |  热线：+990  |  注：本站为虚构城市艺术创作',
      `已集纪念戳：${state.stamps.length} / ${DATA.LANDMARKS.length}`,
      '--------------------------------------------'
    ];
    if (state.stamps.length) {
      state.stamps.forEach((s, i) => lines.push(`[✓] ${i + 1}. ${s.name}（盖戳日：${s.date}）`));
      if (state.stamps.length >= 3) lines.push('\n★ 荣誉解锁：霍伊肯秘境荣誉通行印（可享老城茶肆风毛菊蜜茶礼遇）');
    } else {
      lines.push('（暂未盖戳，附官方 48 小时经典路线参考）');
      i18n.getRouteStops('classic48h').forEach(r => lines.push(`${r.stop}. ${r.title} · ${r.day}（${r.elev}）`));
    }
    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Haimgim-Passport.txt';
    a.click();
    URL.revokeObjectURL(url);
    utils.showToast('已导出 Haimgim-Passport.txt');
  }

  /* ---------- 昼 / 暮 / 夜 氛围切换与下拉控制 ---------- */
  function setAtmosphere(atm, persist = true) {
    if (!DATA.ATMOSPHERES[atm]) return;
    state.atmosphere = atm;
    document.documentElement.dataset.atmosphere = atm;
    const meta = document.querySelector('meta[name="color-scheme"]');
    if (meta) meta.content = atm === 'day' ? 'light' : 'dark';
    if (persist) {
      try { localStorage.setItem('haigim-atmosphere', atm); } catch (e) {}
    }

    const d = i18n.getAtmData(atm);
    const curLbl = document.getElementById('atm-cur-label');
    if (curLbl) curLbl.textContent = d.short;
    document.querySelectorAll('.atm-option[data-atm]').forEach(btn => {
      btn.setAttribute('aria-pressed', String(btn.dataset.atm === atm));
    });
    document.getElementById('live-time').textContent = d.time;
    document.getElementById('live-atm-label').textContent = d.label;
    document.getElementById('live-temp').textContent = d.temp;
    document.getElementById('live-lake').textContent = d.lake;
    document.getElementById('live-rain').textContent = d.rain;

    if (H.motion) H.motion.updateHeaderTone();
    if (state.soundOn) tuneAmbientAudio(atm);
  }

  function closeHeaderDropdowns(except = null) {
    const atmDropdown = document.getElementById('atm-dropdown');
    const atmTrigger = document.getElementById('atm-trigger');
    const langDropdown = document.getElementById('lang-dropdown');
    const langTrigger = document.getElementById('lang-trigger');
    if (except !== atmDropdown && atmDropdown && atmTrigger) {
      atmDropdown.classList.remove('is-open');
      atmTrigger.setAttribute('aria-expanded', 'false');
    }
    if (except !== langDropdown && langDropdown && langTrigger) {
      langDropdown.classList.remove('is-open');
      langTrigger.setAttribute('aria-expanded', 'false');
    }
  }

  /* ---------- 丝路中亚纯音乐 BGM（CC0 本地音频 + 平滑淡入淡出） ---------- */
  let bgmFadeRaf = null;
  const BGM_VOLUMES = { day: 0.34, dusk: 0.38, night: 0.28 };

  function fadeBgmVolume(audio, targetVol, durationMs, onDone) {
    if (bgmFadeRaf) cancelAnimationFrame(bgmFadeRaf);
    const startVol = audio.volume;
    const startTime = performance.now();
    const step = (now) => {
      const p = Math.min(1, (now - startTime) / Math.max(1, durationMs));
      const eased = p * (2 - p);
      audio.volume = Math.max(0, Math.min(1, startVol + (targetVol - startVol) * eased));
      if (p < 1) {
        bgmFadeRaf = requestAnimationFrame(step);
      } else {
        bgmFadeRaf = null;
        if (typeof onDone === 'function') onDone();
      }
    };
    bgmFadeRaf = requestAnimationFrame(step);
  }

  function tuneAmbientAudio(atm) {
    if (!state.bgmAudio || !state.soundOn) return;
    fadeBgmVolume(state.bgmAudio, BGM_VOLUMES[atm] || 0.34, 650);
  }

  function setSoundButtonUI(on) {
    const btn = document.getElementById('sound-toggle-btn');
    const icon = document.getElementById('sound-icon');
    if (!btn || !icon) return;
    btn.setAttribute('aria-pressed', String(on));
    btn.setAttribute('aria-label', on ? '关闭海境丝路背景音乐' : '开启海境丝路背景音乐（默认静音）');
    icon.innerHTML = on
      ? '<path d="M11 5 6 9H3v6h3l5 4V5Z" stroke-linejoin="round"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14" stroke-linecap="round"/>'
      : '<path d="M11 5 6 9H3v6h3l5 4V5Z" stroke-linejoin="round"/><path d="m22 9-6 6M16 9l6 6" stroke-linecap="round"/>';
  }

  function toggleSound() {
    if (!state.soundOn) {
      if (!state.bgmAudio) {
        const audio = new Audio('assets/audio/haimgim-bgm.mp3');
        audio.loop = true;
        audio.preload = 'auto';
        audio.volume = 0;
        state.bgmAudio = audio;
      }
      const targetVol = BGM_VOLUMES[state.atmosphere] || 0.34;
      const playPromise = state.bgmAudio.play();
      state.soundOn = true;
      setSoundButtonUI(true);
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise.then(() => {
          fadeBgmVolume(state.bgmAudio, targetVol, 900);
          utils.showToast(state.lang === 'en' ? 'Silk Road instrumental BGM playing (CC0)' : '已开启海境丝路纯音乐 BGM');
        }).catch(() => {
          state.soundOn = false;
          setSoundButtonUI(false);
          utils.showToast(state.lang === 'en' ? 'Unable to start audio playback' : '音频播放受阻，请再次点击开启');
        });
      } else {
        fadeBgmVolume(state.bgmAudio, targetVol, 900);
        utils.showToast(state.lang === 'en' ? 'Silk Road instrumental BGM playing (CC0)' : '已开启海境丝路纯音乐 BGM');
      }
    } else {
      state.soundOn = false;
      setSoundButtonUI(false);
      if (state.bgmAudio) {
        fadeBgmVolume(state.bgmAudio, 0, 450, () => {
          if (!state.soundOn && state.bgmAudio) state.bgmAudio.pause();
        });
      }
      utils.showToast(state.lang === 'en' ? 'Background music muted' : '背景音乐已静音');
    }
  }

  /* ---------- 盆地交互地图 + 底片接触印相画廊 ---------- */
  function renderMapNodes() {
    const layer = document.getElementById('map-nodes-layer');
    if (!layer) return;
    const ns = 'http://www.w3.org/2000/svg';
    layer.innerHTML = '';
    DATA.LANDMARKS.forEach(raw => {
      const lm = i18n.getLandmark(raw);
      const g = document.createElementNS(ns, 'g');
      g.setAttribute('class', 'map-node' + (lm.id === state.selectedLandmarkId ? ' is-selected' : '') + (isStamped(lm.id) ? ' is-stamped' : ''));
      g.setAttribute('tabindex', '0');
      g.setAttribute('role', 'button');
      g.setAttribute('aria-label', `${lm.name} (${lm.districtLabel})`);
      g.dataset.id = lm.id;
      g.dataset.cursor = '探';

      const ring = document.createElementNS(ns, 'circle');
      ring.setAttribute('class', 'map-node-ring');
      ring.setAttribute('cx', lm.x);
      ring.setAttribute('cy', lm.y);
      ring.setAttribute('r', '14');

      const dot = document.createElementNS(ns, 'circle');
      dot.setAttribute('class', 'map-node-dot');
      dot.setAttribute('cx', lm.x);
      dot.setAttribute('cy', lm.y);
      dot.setAttribute('r', '7');

      const text = document.createElementNS(ns, 'text');
      text.setAttribute('class', 'map-node-label');
      text.setAttribute('x', lm.x);
      text.setAttribute('y', lm.y > 300 ? lm.y + 23 : lm.y - 15);
      text.setAttribute('text-anchor', 'middle');
      const MAP_SHORT_LABELS = {
        en: {
          'lake-temple': 'Lake GinjUh',
          'sophia': 'St. Sophia',
          'museum': 'Governor’s Res.',
          'linqiu': 'Linqiu Garden',
          'hoikim': 'Hoikim',
          'chengdu-sq': 'Chengdu Sq.',
          'night-market': 'Night Market',
          'tuh': 'TUH 1923',
          'pujin': 'Pujin Academy'
        },
        am: {
          'lake-temple': 'GinjUh',
          'sophia': 'St. Sophia',
          'museum': 'Ufudgnoz',
          'linqiu': 'Nauyuiqnil',
          'hoikim': 'Hoikim',
          'chengdu-sq': 'ChernDu',
          'night-market': 'Ihsey Haimgim',
          'tuh': 'TUH',
          'pujin': 'Pujin Academy'
        },
        sl: {
          'lake-temple': 'GinjUh',
          'sophia': 'St. Sophia',
          'museum': 'Vordu Gubernator',
          'linqiu': 'Mauy Linqiu',
          'hoikim': 'Hoikim',
          'chengdu-sq': 'ChernDu',
          'night-market': "Yish'ey Hoikim",
          'tuh': 'TUH',
          'pujin': 'Madrasa Pujin'
        }
      };
      const shortMapLabel = (MAP_SHORT_LABELS[state.lang] && MAP_SHORT_LABELS[state.lang][lm.id])
        || lm.name.split(' ')[0].replace('与湖神庙', '').replace('· 苏联博物馆', '').replace('与文创工坊', '').replace('· 黄石台', '');
      text.textContent = shortMapLabel;

      g.append(ring, dot, text);
      const preview = () => updateMapPreview(lm.id);
      g.addEventListener('pointerenter', preview);
      g.addEventListener('focus', preview);
      g.addEventListener('click', () => { preview(); openLandmarkDrawer(lm.id); });
      g.addEventListener('keydown', (ev) => {
        if (ev.key === 'Enter') { ev.preventDefault(); preview(); openLandmarkDrawer(lm.id); }
        if (ev.key === ' ') ev.preventDefault();
      });
      g.addEventListener('keyup', (ev) => {
        if (ev.key === ' ') { preview(); openLandmarkDrawer(lm.id); }
      });
      layer.appendChild(g);
    });
  }

  function updateMapPreview(id) {
    const raw = DATA.LANDMARKS.find(x => x.id === id);
    if (!raw) return;
    const lm = i18n.getLandmark(raw);
    state.selectedLandmarkId = id;
    document.querySelectorAll('.map-node').forEach(n => n.classList.toggle('is-selected', n.dataset.id === id));
    document.getElementById('prev-district').textContent = `${lm.frame} · ${lm.districtLabel}`;
    document.getElementById('prev-title').textContent = lm.name;
    document.getElementById('prev-alias').textContent = lm.alias;
    document.getElementById('prev-hanko').innerHTML = lm.seal;
    document.getElementById('prev-desc').textContent = lm.excerpt;
    document.getElementById('prev-hours').textContent = lm.hours;
    document.getElementById('prev-transit').textContent = lm.transit;
    document.getElementById('prev-stay').textContent = lm.stay;
    const stBtn = document.getElementById('prev-stamp-btn');
    stBtn.textContent = isStamped(lm.id) ? i18n.t('districts.stampedBtn', '✓ 已盖此地纪念戳') : i18n.t('districts.stampBtn', '盖一枚纪念戳');
  }

  function renderLandmarkCards() {
    const grid = document.getElementById('landmarks-grid');
    if (!grid) return;
    const activeFilterBtn = document.querySelector('.filter-btn[aria-pressed="true"]');
    const activeFilter = activeFilterBtn ? activeFilterBtn.dataset.filter : 'all';
    const readMoreTxt = i18n.t('districts.readMore', '阅读档案 →');
    const stampTxt = i18n.t('districts.stampShort', '盖纪念戳');
    const stampedTxt = i18n.t('districts.stampedShort', '✓ 已盖戳');

    grid.innerHTML = DATA.LANDMARKS.map(raw => {
      const lm = i18n.getLandmark(raw);
      const stamped = isStamped(lm.id);
      const hiddenAttr = (activeFilter === 'all' || lm.district === activeFilter) ? '' : 'hidden';
      return `
        <article class="contact-item" data-district="${lm.district}" ${hiddenAttr}>
          <div class="contact-meta-bar">
            <span>${lm.frame}</span>
            <span>${lm.districtLabel} · ${lm.stay}</span>
          </div>
          <div class="contact-photo-box" data-cursor="探">
            ${utils.buildPhotoHTML(lm.photo, lm.name)}
            <span class="card-stamp-mark" data-card-stamp-mark="${lm.id}" ${stamped ? '' : 'hidden'}>${lm.seal}</span>
          </div>
          <h3 class="contact-title">${lm.name}</h3>
          <p class="contact-excerpt">${lm.excerpt}</p>
          <div class="contact-actions">
            <button type="button" class="text-link-btn" data-open-lm="${lm.id}" data-cursor="阅">${readMoreTxt}</button>
            <button type="button" class="stamp-inline-btn ${stamped ? 'is-stamped' : ''}" data-stamp-btn="${lm.id}" data-cursor="戳">${stamped ? stampedTxt : stampTxt}</button>
          </div>
        </article>
      `;
    }).join('');

    grid.querySelectorAll('[data-open-lm]').forEach(btn => btn.addEventListener('click', () => openLandmarkDrawer(btn.dataset.openLm)));
    grid.querySelectorAll('.contact-photo-box').forEach((box, i) => {
      box.style.cursor = 'pointer';
      box.addEventListener('click', () => openLandmarkDrawer(DATA.LANDMARKS[i].id));
    });
    grid.querySelectorAll('[data-stamp-btn]').forEach(btn => btn.addEventListener('click', () => toggleStamp(btn.dataset.stampBtn)));
  }

  function openLandmarkDrawer(id) {
    const raw = DATA.LANDMARKS.find(x => x.id === id);
    if (!raw) return;
    const lm = i18n.getLandmark(raw);
    const dlg = document.getElementById('landmark-drawer');
    document.getElementById('drawer-title').textContent = `${lm.frame} · ${lm.name}`;
    const stamped = isStamped(lm.id);
    const tipLabel = i18n.t('routes.tipPrefix', '本地手记：');
    const stampAction = (st) => st
      ? i18n.t('districts.stampedBtn', '✓ 已盖此地纪念戳')
      : i18n.t('districts.stampBtn', '盖一枚纪念戳');
    document.getElementById('drawer-body').innerHTML = `
      <div style="aspect-ratio:4/3;overflow:hidden;border:1px solid var(--border);margin-bottom:1.15rem;position:relative;">
        ${utils.buildPhotoHTML(lm.photo, lm.name, true)}
        <span class="card-stamp-mark" id="drawer-stamp-badge" ${stamped ? '' : 'hidden'}>${lm.seal}</span>
      </div>
      <p class="mono-kicker" style="margin-bottom:0.4rem;">${lm.districtLabel} / ${lm.alias}</p>
      <p style="margin:0 0 1rem;color:var(--ink-muted);font-size:0.95rem;">${lm.history}</p>
      <dl class="dossier-meta">
        <div><dt>HOURS</dt><dd>${lm.hours}</dd></div>
        <div><dt>TRANSIT</dt><dd>${lm.transit}</dd></div>
        <div><dt>STAY</dt><dd>${lm.stay}</dd></div>
      </dl>
      <div class="stop-tip" style="background:rgba(0,0,0,0.06);"><strong>${tipLabel}</strong>${lm.tips}</div>
      <button type="button" class="btn btn-seal" id="drawer-stamp-btn" style="width:100%;">${stampAction(stamped)}</button>
    `;
    document.getElementById('drawer-stamp-btn').addEventListener('click', (e) => {
      const nowStamped = toggleStamp(lm.id);
      e.currentTarget.textContent = stampAction(nowStamped);
      const badge = document.getElementById('drawer-stamp-badge');
      if (badge) {
        badge.hidden = !nowStamped;
        if (nowStamped && window.gsap && !utils.prefersReduced()) {
          gsap.fromTo(badge, { scale: 2.1, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.36, ease: 'back.out(1.8)' });
        }
      }
    });
    dlg.showModal();
  }

  /* ---------- 主题路线粘性分屏 ---------- */
  let routeTriggers = [];

  function updateRouteStage(idx) {
    const stops = i18n.getRouteStops(state.activeRoute);
    const s = stops[idx];
    if (!s) return;
    const lm = DATA.LANDMARKS.find(x => x.id === s.landmarkId);
    const art = document.getElementById('route-stage-art');
    if (window.gsap && !utils.prefersReduced()) {
      gsap.fromTo(art, { scale: 1.07, opacity: 0.72 }, { scale: 1, opacity: 1, duration: 0.65, ease: 'power3.out', overwrite: true });
    }
    if (lm && lm.photo) art.innerHTML = utils.buildPhotoHTML(lm.photo, s.title, true);
    document.getElementById('stage-index').textContent = `STOP ${s.stop} / ${String(stops.length).padStart(2, '0')}`;
    document.getElementById('stage-title').textContent = s.title;
    document.getElementById('stage-time').textContent = s.day;
    document.getElementById('stage-elev').textContent = s.elev;
    document.getElementById('stage-transit').textContent = s.transit;
    document.querySelectorAll('#route-stops-container .route-stop-card').forEach((card, i) => card.classList.toggle('is-active', i === idx));
  }

  function setupRouteScrollTriggers() {
    routeTriggers.forEach(t => t.kill());
    routeTriggers = [];
    const cards = Array.from(document.querySelectorAll('#route-stops-container .route-stop-card'));
    if (window.ScrollTrigger) {
      cards.forEach((card, idx) => {
        routeTriggers.push(ScrollTrigger.create({
          trigger: card,
          start: 'top 56%',
          end: 'bottom 44%',
          onEnter: () => updateRouteStage(idx),
          onEnterBack: () => updateRouteStage(idx)
        }));
      });
      ScrollTrigger.refresh();
    }
  }

  function renderRoute(routeKey) {
    state.activeRoute = routeKey;
    const stops = i18n.getRouteStops(routeKey);
    const container = document.getElementById('route-stops-container');
    if (!container) return;
    const tipPrefix = i18n.t('routes.tipPrefix', '手账贴士：');
    const stampHere = i18n.t('routes.stampHere', '在此站盖戳');
    const stampedShort = i18n.t('districts.stampedShort', '✓ 已盖戳');
    const viewArchive = i18n.t('routes.viewArchive', '查看地标档案 →');

    container.innerHTML = stops.map((s, idx) => `
      <article class="route-stop-card ${idx === 0 ? 'is-active' : ''}" data-stop-idx="${idx}">
        <div class="stop-header">
          <span class="stop-num">STOP ${s.stop}</span>
          <span>${s.day} · ${s.elev}</span>
        </div>
        <h3 class="stop-title">${s.title}</h3>
        <p class="stop-desc">${s.desc}</p>
        <div class="stop-tip"><strong>${tipPrefix}</strong>${s.tip}</div>
        <div class="stop-actions">
          <button type="button" class="stamp-inline-btn ${isStamped(s.landmarkId) ? 'is-stamped' : ''}" data-stamp-btn="${s.landmarkId}" data-cursor="戳">
            ${isStamped(s.landmarkId) ? stampedShort : stampHere}
          </button>
          <button type="button" class="text-link-btn" data-open-lm="${s.landmarkId}" data-cursor="阅">${viewArchive}</button>
        </div>
      </article>
    `).join('');

    container.querySelectorAll('[data-open-lm]').forEach(btn => btn.addEventListener('click', () => openLandmarkDrawer(btn.dataset.openLm)));
    container.querySelectorAll('[data-stamp-btn]').forEach(btn => btn.addEventListener('click', () => toggleStamp(btn.dataset.stampBtn)));

    updateRouteStage(0);
    setupRouteScrollTriggers();
  }

  /* ---------- 四季 + 湖神庙抽签 + 风物画廊 ---------- */
  function renderSeason(key) {
    state.activeSeason = key;
    const s = i18n.getSeasonData(key);
    const box = document.getElementById('season-panel-container');
    if (!box) return;
    box.innerHTML = `
      <p class="season-desc">${s.desc}</p>
      <div class="festival-rows">
        ${s.festivals.map(f => `
          <div class="festival-row">
            <span class="festival-date">${f.date}</span>
            <div><h4>${f.title}</h4><p>${f.desc}</p></div>
          </div>
        `).join('')}
      </div>
    `;
  }

  function renderOmikuji(idx) {
    state.omikujiIdx = idx;
    const o = i18n.getOmikuji(idx);
    document.getElementById('omikuji-rank').textContent = o.rank;
    document.getElementById('omikuji-title').textContent = o.title;
    document.getElementById('omikuji-poem').textContent = o.poem;
    document.getElementById('omikuji-meta').textContent = o.meta;
  }

  function renderSpecialties() {
    const track = document.getElementById('specialty-carousel');
    if (!track) return;
    const wherePrefix = i18n.t('culture.wherePrefix', '推荐：');
    track.innerHTML = DATA.SPECIALTIES.map((_, i) => {
      const sp = i18n.getSpecialty(i);
      return `
        <article class="specialty-card">
          <div class="specialty-art">${utils.buildPhotoHTML(sp.photo, sp.title)}</div>
          <span class="specialty-kind">${sp.kind}</span>
          <h4>${sp.title}</h4>
          <p>${sp.desc}</p>
          <span class="specialty-where">${wherePrefix}${sp.where}</span>
        </article>
      `;
    }).join('');
  }

  /* ---------- 站内搜索彩蛋 & 通票验票打孔 ---------- */
  function runSearch(query) {
    const q = (query || '').trim().toLowerCase();
    const loreSlot = document.getElementById('search-lore-slot');
    const list = document.getElementById('search-results');

    const matchedLore = q ? DATA.LORE_EASTER_EGGS.filter(e => e.keys.some(k => q.includes(k.toLowerCase()) || k.toLowerCase().includes(q))) : [];
    loreSlot.innerHTML = matchedLore.map(e => `
      <div class="lore-easter-box">
        <small>★ ARCHIVE UNLOCKED · ${e.tag}</small>
        <h2>${e.title}</h2>
        <p>${e.text}</p>
      </div>
    `).join('');

    const locLandmarks = DATA.LANDMARKS.map(i18n.getLandmark);
    const locSpecialties = DATA.SPECIALTIES.map((_, i) => i18n.getSpecialty(i));
    const lmHits = locLandmarks.filter((l, i) => !q || (l.name + l.alias + l.districtLabel + l.excerpt + l.history + DATA.LANDMARKS[i].name).toLowerCase().includes(q));
    const spHits = locSpecialties.filter((s, i) => q && (s.title + s.desc + s.where + DATA.SPECIALTIES[i].title).toLowerCase().includes(q));
    const openTxt = i18n.t('districts.readMore', '查阅 →');

    list.innerHTML = [
      ...lmHits.map(l => `
        <li class="search-result-item">
          <div><strong>${l.name}</strong><small>${l.frame} · ${l.districtLabel} · ${l.hours}</small></div>
          <button type="button" class="text-link-btn" data-search-lm="${l.id}">${openTxt}</button>
        </li>
      `),
      ...spHits.map(s => `
        <li class="search-result-item">
          <div><strong>${s.title}</strong><small>${s.kind} · ${s.where}</small></div>
          <span style="font-family:var(--font-mono);font-size:0.7rem;color:var(--accent-warm);">TABLE</span>
        </li>
      `)
    ].join('') || `<li class="search-result-item"><small>${state.lang === 'en' ? 'No results. Try Hoikim, Jonsteigh, TUH, Chengdu, or GinjUh.' : '未检索到词条，试试「霍伊肯」「黄石台」「巴甫洛夫」或「成都」。'}</small></li>`;

    list.querySelectorAll('[data-search-lm]').forEach(btn => {
      btn.addEventListener('click', () => {
        document.getElementById('search-modal').close();
        openLandmarkDrawer(btn.dataset.searchLm);
      });
    });
  }

  function renderPass(tier) {
    const p = DATA.PASS_DATA[tier];
    document.querySelectorAll('.pass-tier-btn').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.pass === tier)));
    const isPunched = state.punchedPass === tier;
    document.getElementById('pass-detail-box').innerHTML = `
      <div class="ticket-preview">
        ${isPunched ? '<span class="ticket-punched-mark" id="ticket-punched-mark">验讫 · VERIFIED</span>' : ''}
        <p style="font-family:var(--font-mono);font-size:0.7rem;color:#6A5D4D;margin:0 0 0.3rem;">SERIAL ${p.serial} · HAIMGIM TRANSIT</p>
        <div style="display:flex;justify-content:space-between;align-items:baseline;border-bottom:1px dashed rgba(26,36,32,0.3);padding-bottom:0.65rem;margin-bottom:0.8rem;">
          <strong style="font-family:var(--font-display);font-size:1.85rem;font-weight:400;">${p.price}</strong>
          <span style="font-family:var(--font-mono);font-size:0.74rem;">${tier}H ALL-ZONE</span>
        </div>
        <p style="margin:0 0 0.65rem;font-size:0.88rem;color:#3E4B46;">${p.desc}</p>
        <ul style="margin:0 0 1.15rem;padding-left:1.15rem;font-size:0.86rem;color:#273430;">
          ${p.perks.map(pk => `<li>${pk}</li>`).join('')}
        </ul>
        <button type="button" class="btn btn-seal" id="punch-ticket-btn" style="width:100%;">${isPunched ? '✓ 已打孔验票（点击再试）' : '咔嚓！立即体验验票打孔'}</button>
      </div>
    `;
    document.getElementById('punch-ticket-btn').addEventListener('click', () => {
      state.punchedPass = tier;
      playStampThud();
      renderPass(tier);
      const mk = document.getElementById('ticket-punched-mark');
      if (mk && window.gsap && !utils.prefersReduced()) {
        gsap.fromTo(mk, { scale: 2.2, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.35, ease: 'back.out(1.8)' });
      }
      utils.showToast(`咔嚓！${tier}h 体验票已验讫（虚构创作，无需付款）`);
    });
  }

  /* ---------- 绑定本模块内所有静态交互监听 ---------- */
  function bindEvents() {
    const atmDropdown = document.getElementById('atm-dropdown');
    const atmTrigger = document.getElementById('atm-trigger');
    const langDropdown = document.getElementById('lang-dropdown');
    const langTrigger = document.getElementById('lang-trigger');

    if (atmTrigger && atmDropdown) {
      atmTrigger.addEventListener('click', (e) => {
        e.stopPropagation();
        closeHeaderDropdowns(atmDropdown);
        const open = atmDropdown.classList.toggle('is-open');
        atmTrigger.setAttribute('aria-expanded', String(open));
      });
    }

    if (langTrigger && langDropdown) {
      langTrigger.addEventListener('click', (e) => {
        e.stopPropagation();
        closeHeaderDropdowns(langDropdown);
        const open = langDropdown.classList.toggle('is-open');
        langTrigger.setAttribute('aria-expanded', String(open));
      });
    }

    document.addEventListener('click', (e) => {
      if (atmDropdown && !atmDropdown.contains(e.target)) {
        atmDropdown.classList.remove('is-open');
        if (atmTrigger) atmTrigger.setAttribute('aria-expanded', 'false');
      }
      if (langDropdown && !langDropdown.contains(e.target)) {
        langDropdown.classList.remove('is-open');
        if (langTrigger) langTrigger.setAttribute('aria-expanded', 'false');
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeHeaderDropdowns();
    });

    document.querySelectorAll('.lang-option, .lang-mobile-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        i18n.setLanguage(btn.dataset.lang, true, true);
        closeHeaderDropdowns();
        const mm = document.getElementById('mobile-menu-modal');
        if (mm && mm.open && btn.classList.contains('lang-mobile-btn')) mm.close();
      });
    });

    document.querySelectorAll('.atm-option[data-atm], .atm-mobile-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        setAtmosphere(btn.dataset.atm, true);
        closeHeaderDropdowns();
        const d = i18n.getAtmData(btn.dataset.atm);
        utils.showToast(`${d.label} · ${d.caption}`);
      });
    });

    document.getElementById('sound-toggle-btn').addEventListener('click', toggleSound);
    document.getElementById('ticker-toggle-btn').addEventListener('click', (e) => {
      const paused = document.getElementById('ticker-track').classList.toggle('is-paused');
      e.currentTarget.textContent = paused ? i18n.t('hero.tickerPlay', '继续') : i18n.t('hero.tickerPause', '暂停');
    });

    document.getElementById('prev-detail-btn').addEventListener('click', () => openLandmarkDrawer(state.selectedLandmarkId));
    document.getElementById('prev-stamp-btn').addEventListener('click', () => toggleStamp(state.selectedLandmarkId));

    document.querySelectorAll('.filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const f = btn.dataset.filter;
        document.querySelectorAll('.filter-btn').forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
        document.querySelectorAll('#landmarks-grid .contact-item').forEach(card => {
          card.hidden = !(f === 'all' || card.dataset.district === f);
        });
        if (window.ScrollTrigger) ScrollTrigger.refresh();
      });
    });

    document.querySelectorAll('.route-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('.route-tab').forEach(t => t.setAttribute('aria-selected', String(t === tab)));
        renderRoute(tab.dataset.route);
      });
    });

    document.querySelectorAll('.season-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('.season-tab').forEach(t => t.setAttribute('aria-selected', String(t === tab)));
        renderSeason(tab.dataset.season);
      });
    });

    document.getElementById('draw-omikuji-btn').addEventListener('click', () => {
      const slip = document.getElementById('omikuji-slip');
      slip.classList.remove('is-shaking');
      void slip.offsetWidth;
      slip.classList.add('is-shaking');
      playStampThud();
      let next = Math.floor(Math.random() * DATA.OMIKUJI.length);
      if (next === state.omikujiIdx) next = (next + 1) % DATA.OMIKUJI.length;
      setTimeout(() => {
        renderOmikuji(next);
        const o = i18n.getOmikuji(next);
        utils.showToast(`${o.rank} · ${o.title}`);
      }, 220);
    });

    document.getElementById('goto-omikuji-btn').addEventListener('click', () => {
      const targetId = DATA.OMIKUJI[state.omikujiIdx].target;
      updateMapPreview(targetId);
      openLandmarkDrawer(targetId);
    });

    const spTrack = document.getElementById('specialty-carousel');
    document.getElementById('carousel-prev').addEventListener('click', () => spTrack.scrollBy({ left: -340, behavior: 'smooth' }));
    document.getElementById('carousel-next').addEventListener('click', () => spTrack.scrollBy({ left: 340, behavior: 'smooth' }));
  }

  H.features = {
    isStamped,
    saveStamps,
    toggleStamp,
    playStampThud,
    renderPassportGrid,
    updatePassportUI,
    exportPassportLog,
    setAtmosphere,
    closeHeaderDropdowns,
    toggleSound,
    tuneAmbientAudio,
    renderMapNodes,
    updateMapPreview,
    renderLandmarkCards,
    openLandmarkDrawer,
    renderRoute,
    updateRouteStage,
    setupRouteScrollTriggers,
    renderSeason,
    renderOmikuji,
    renderSpecialties,
    runSearch,
    renderPass,
    bindEvents
  };
})(window.Haimgim = window.Haimgim || {});
