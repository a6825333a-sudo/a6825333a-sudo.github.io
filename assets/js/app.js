/* SympTalk — application flow */
(function () {
  'use strict';

  var ST = window.SYMPTALK;
  var I = window.I18N;
  var i18n = ST.i18n;
  var LANGS = i18n.LANGS;
  var fmt = i18n.fmt;

  var state = {
    lang: i18n.detect(),
    screen: 'start',
    view: 'front',
    selected: [],
    records: {},
    activePart: null,
    step: 0,
    questions: [],
    customs: [],
    summaryLang: 'same',
    generatedAt: null,
    listOpen: false,
    nowPart: null,
    zoom: null,          /* { zone, key, side, tab } while a zoom-in panel is open */
    zoomNow: null
  };

  var ICON = {
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12.5l5.2 5L20 6.5"/></svg>',
    back: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    alert: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l9.5 17H2.5L12 3z"/><path d="M12 9v5"/><circle cx="12" cy="17.2" r=".6" fill="currentColor"/></svg>',
    lock: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="10" width="16" height="10" rx="2.5"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>',
    info: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><circle cx="12" cy="7.8" r=".7" fill="currentColor"/></svg>',
    copy: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></svg>',
    image: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2.5"/><circle cx="8.5" cy="9.5" r="1.6"/><path d="M4 17l5-5 4 4 3-3 4 4"/></svg>',
    print: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 8V3h10v5"/><rect x="4" y="8" width="16" height="8" rx="2"/><path d="M7 13h10v8H7z"/></svg>',
    zoom: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5M11 8.5v5M8.5 11h5"/></svg>',
    spark: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8"/></svg>'
  };

  function t() { return I[state.lang]; }
  function tr() { return state.summaryLang === 'same' ? t() : I[state.summaryLang]; }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function partName(id) { return t().parts[id] || id; }
  function zoneName(id) { return (t().zones && t().zones[id]) || id; }
  function zoomConfig(key) { return ST.ZOOM_VIEWS[key]; }
  function groupParts(group) {
    if (!group) return [];
    return ST.DETAIL.filter(function (p) { return p.group === group; }).map(function (p) { return p.id; });
  }
  function zoneConfig(zoneId) {
    var list = ST.ZONES[state.view] || [];
    for (var i = 0; i < list.length; i++) if (list[i].id === zoneId) return list[i];
    return null;
  }
  function zoneCount(zone) {
    return groupParts(zone.parts).filter(function (id) { return state.selected.indexOf(id) !== -1; }).length;
  }
  function zoomPartIds(z) {
    var cfg = zoomConfig(z.key);
    if (!cfg) return [];
    if (cfg.sided) {
      var list = cfg.groups[z.side || 'r'] || [];
      return list.reduce(function (a, g) { return a.concat(groupParts(g)); }, []);
    }
    return cfg.groups.reduce(function (a, g) { return a.concat(groupParts(g)); }, []);
  }
  function record(id) {
    if (!state.records[id]) {
      state.records[id] = {
        sensation: null, noMatch: false, compare: {},
        intensity: ST.INTENSITY_DEFAULT, intensityTouched: false,
        onset: null, pattern: null, times: [],
        worse: [], better: [], impact: []
      };
    }
    return state.records[id];
  }
  function isDone(rec) { return !!(rec && (rec.sensation || rec.noMatch)); }
  function hasAny(rec) {
    if (!rec) return false;
    return isDone(rec) || rec.intensityTouched || rec.onset || rec.pattern ||
      (rec.times && rec.times.length) || (rec.worse && rec.worse.length) ||
      (rec.better && rec.better.length) || (rec.impact && rec.impact.length) ||
      Object.keys(rec.compare || {}).length > 0;
  }
  function dateString(T) {
    if (!state.generatedAt) state.generatedAt = new Date();
    try {
      return new Intl.DateTimeFormat(T.intl, { dateStyle: 'long', timeStyle: 'short' }).format(state.generatedAt);
    } catch (e) {
      return state.generatedAt.toLocaleString();
    }
  }

  /* ---------------- chrome ---------------- */

  function renderChrome() {
    var t0 = t();
    var sub = document.getElementById('brand-sub');
    if (sub) {
      sub.textContent = t0.brand.sub || '';
      sub.style.display = t0.brand.sub ? '' : 'none';
    }
    var sel = document.getElementById('lang-select');
    i18n.fillLangSelect(sel, state.lang);
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var v = el.getAttribute('data-i18n').split('.').reduce(function (o, k) { return o ? o[k] : null; }, t0);
      if (typeof v === 'string') el.textContent = v;
    });
    i18n.applyMeta(state.lang);
  }

  /* ---------------- screens ---------------- */

  function renderStart() {
    var T = t();
    return '<div class="wrap wrap-narrow">' +
      '<div class="hero">' +
      '<span class="eyebrow">' + ICON.spark + esc(T.start.eyebrow) + '</span>' +
      '<h1>' + T.start.title + '</h1>' +
      '<p class="lead">' + esc(T.start.lead) + '</p>' +
      '<div class="hero-cta">' +
      '<button class="btn btn-primary" data-act="go-body">' + esc(T.start.cta) + ICON.arrow + '</button>' +
      '<span class="start-note">' + esc(T.start.startNote) + '</span>' +
      '</div></div>' +
      '<div class="emergency" role="note">' +
      '<div class="em-icon">' + ICON.alert + '</div><div>' +
      '<h3>' + esc(T.start.emergencyTitle) + '</h3>' +
      '<p>' + esc(T.start.emergency) + '</p>' +
      '<p class="em-numbers">' + esc(T.start.emergencyNumbers) + '</p>' +
      '</div></div>' +
      '<div class="section"><h2 class="section-title">' + esc(T.start.howTitle) + '</h2>' +
      '<div class="steps-grid">' + T.start.how.map(function (s, i) {
        return '<div class="step-card"><div class="step-num">' + (i + 1) + '</div>' +
          '<h3>' + esc(s.t) + '</h3><p>' + esc(s.d) + '</p></div>';
      }).join('') + '</div></div>' +
      '<div class="info-grid">' +
      '<div class="info-card privacy"><h3>' + ICON.lock + esc(T.start.privacyTitle) + '</h3><p>' + esc(T.start.privacyText) + '</p></div>' +
      '<div class="info-card neutral"><h3>' + ICON.info + esc(T.start.notDiagTitle) + '</h3><p>' + esc(T.start.notDiagText) + '</p></div>' +
      '</div>' +
      '<div class="guide-teaser">' +
      '<div class="gt-text"><h3>' + esc(T.start.guideTitle) + '</h3><p>' + esc(T.start.guideText) + '</p></div>' +
      '<a class="btn btn-soft gt-link" href="guide.html">' + esc(T.start.guideCta) + ICON.arrow + '</a>' +
      '</div>' +
      '<div class="ad-slot" data-ad="start" id="ad-start"></div>' +
      '</div>';
  }

  function renderBody() {
    var T = t();
    var chips = state.selected.map(function (id) {
      return '<button class="chip chip-part" data-act="toggle-part" data-part="' + id + '">' +
        esc(partName(id)) + '<span class="chip-x" aria-hidden="true">×</span></button>';
    }).join('');
    function pickChip(id) {
      var on = state.selected.indexOf(id) !== -1;
      var done = on && isDone(state.records[id]);
      return '<button class="part-pick' + (on ? ' is-on' : '') + (done ? ' is-done' : '') + '"' +
        ' data-act="toggle-part" data-part="' + id + '" aria-pressed="' + on + '">' +
        esc(partName(id)) + '</button>';
    }
    var listChips = ST.PART_GROUPS.map(function (g) {
      var ids = groupParts(g);
      if (!ids.length) return '';
      var label = (T.partGroups && T.partGroups[g]) || '';
      return '<div class="pp-group">' +
        (label ? '<span class="pp-group-title">' + esc(label) + '</span>' : '') +
        '<div class="part-pick-grid">' + ids.map(pickChip).join('') + '</div>' +
        '</div>';
    }).join('');
    var nowName = state.nowPart ? partName(state.nowPart) : T.body.hoverHint;
    var legendLeft = state.view === 'front' ? T.body.myRight : T.body.myLeft;
    var legendRight = state.view === 'front' ? T.body.myLeft : T.body.myRight;
    var zones = ST.ZONES[state.view] || [];
    var zoneChips = zones.map(function (z) {
      var n = zoneCount(z);
      if (!n) return '';
      var parts = groupParts(z.parts).filter(function (id) { return state.selected.indexOf(id) !== -1; });
      return '<div class="zone-line"><button class="zone-jump" data-act="open-zoom" data-zone="' + z.id + '">' +
        esc(zoneName(z.id)) + '</button>' +
        '<span class="zone-tags">' + parts.map(function (id) { return esc(partName(id)); }).join(' · ') + '</span></div>';
    }).filter(Boolean).join('');
    return '<div class="wrap">' +
      '<div class="flow-top">' +
      '<button class="btn-icon" data-act="go-start" aria-label="' + esc(T.common.back) + '">' + ICON.back + '</button>' +
      '<span class="flow-title">' + esc(T.nav.app) + '</span>' +
      '</div>' +
      '<div class="flow-head">' +
      '<span class="pill">' + esc(T.common.step) + ' 1 / 3</span>' +
      '<h1>' + esc(T.body.title) + '</h1>' +
      '<p>' + esc(T.body.lead) + '</p>' +
      '</div>' +
      '<div class="body-layout">' +
      '<div>' +
      '<div class="view-toggle" role="group" aria-label="' + esc(T.body.front) + ' / ' + esc(T.body.back) + '">' +
      '<button data-act="set-view" data-view="front" aria-pressed="' + (state.view === 'front') + '">' + esc(T.body.front) + '</button>' +
      '<button data-act="set-view" data-view="back" aria-pressed="' + (state.view === 'back') + '">' + esc(T.body.back) + '</button>' +
      '</div>' +
      '<div class="body-card">' +
      '<div class="body-now' + (state.nowPart ? ' is-live' : '') + '" id="body-now" aria-live="polite">' +
      '<span class="now-dot" aria-hidden="true"></span>' +
      '<span id="body-now-name">' + esc(nowName) + '</span></div>' +
      '<div class="body-canvas">' + ST.buildBody(state.view) + '</div>' +
      '<div class="side-legend"><span>← ' + esc(legendLeft) + '</span><span>' + esc(legendRight) + ' →</span></div>' +
      '<p class="body-side-note">' + esc(state.view === 'front' ? T.body.sideNoteFront : T.body.sideNoteBack) + '</p>' +
      '<p class="zone-hint">' + ICON.zoom + esc(T.zoom.zoneHint) + '</p>' +
      '<div class="part-list">' +
      '<button class="part-list-toggle" data-act="toggle-list" aria-expanded="' + (state.listOpen ? 'true' : 'false') + '" aria-controls="part-pick-list">' +
      '<span class="plt-label">' + esc(T.body.listToggle) + '</span>' +
      '<span class="plt-caret" aria-hidden="true">' + (state.listOpen ? '⌃' : '⌄') + '</span></button>' +
      '<div class="part-pick-wrap" id="part-pick-list"' + (state.listOpen ? '' : ' hidden') + '>' +
      '<p class="part-pick-note">' + esc(T.body.listNote) + '</p>' +
      '<div class="part-pick-groups">' + listChips + '</div>' +
      '</div></div>' +
      '</div>' +
      '<p class="body-hint">' + esc(T.body.tapHint) + '</p>' +
      '</div>' +
      '<div class="selected-panel">' +
      '<div class="selected-head"><h2>' + esc(T.body.selectedTitle) + '</h2>' +
      '<span class="count">' + esc(fmt(T.body.count, { n: state.selected.length })) + '</span></div>' +
      (state.selected.length
        ? (zoneChips ? '<div class="zone-lines">' + zoneChips + '</div>' : '') +
          '<div class="chips">' + chips + '</div>'
        : '<div class="empty-note">' + esc(T.body.selectedEmpty) + '</div>') +
      '<div class="info-card neutral" style="margin-top:16px">' +
      '<h3>' + ICON.info + esc(T.body.tipTitle) + '</h3><p>' + esc(T.body.tipText) + '</p></div>' +
      '<div class="info-card privacy body-privacy" style="margin-top:12px">' +
      '<h3>' + ICON.lock + esc(T.start.privacyTitle) + '</h3><p>' + esc(T.start.privacyText) + '</p></div>' +
      '</div>' +
      '</div>' +
      '<div class="flow-bar"><button class="btn btn-primary" data-act="start-detail"' +
      (state.selected.length ? '' : ' disabled') + '>' + esc(T.body.next) + '</button></div>' +
      '</div>' +
      renderZoom();
  }

  /* ---------------- zoom-in detail panel ---------------- */

  function zoomTitle(z) {
    return fmt(t().zoom.title, { zone: zoneName(z.zone) });
  }

  function renderZoom() {
    var z = state.zoom;
    if (!z) return '';
    var T = t();
    var cfg = zoomConfig(z.key) || { tabs: [], sided: false, groups: [] };
    var tab = z.tab || cfg.tabs[0] || z.key;
    var sideSwitch = cfg.sideTab && tab === cfg.sideTab;
    var side = sideSwitch ? (z.side || 'r') : (cfg.sided ? (z.side || 'r') : 'r');
    var svg = ST.buildZoom(tab, side) || '';
    var tabHtml = '';
    if (cfg.tabs.length > 1) {
      var tabLabel = { head_front: T.zoom.tabFront, head_side: T.zoom.tabSide, head_back: T.zoom.tabBack,
        trunk_front: T.zoom.viewFront, trunk_back: T.zoom.viewBack,
        leg_front: T.zoom.viewFront, leg_back: T.zoom.viewBack };
      tabHtml = '<div class="zoom-tabs" role="tablist">' + cfg.tabs.map(function (k) {
        return '<button role="tab" data-act="zoom-tab" data-tab="' + k + '" aria-selected="' + (k === tab) + '"' +
          ' class="' + (k === tab ? 'is-on' : '') + '">' + esc(tabLabel[k] || k) + '</button>';
      }).join('') + '</div>';
    }
    if (sideSwitch) {
      tabHtml += '<div class="zoom-side-switch" role="group">' +
        '<button data-act="zoom-side" data-side="r" class="' + (side === 'r' ? 'is-on' : '') + '">' + esc(T.zoom.sideR) + '</button>' +
        '<button data-act="zoom-side" data-side="l" class="' + (side === 'l' ? 'is-on' : '') + '">' + esc(T.zoom.sideL) + '</button>' +
        '</div>';
    }
    var ids = zoomPartIds({ key: z.key, side: z.side });
    var groups = [];
    ids.forEach(function (id) {
      var g = ST.PART_GROUP[id];
      if (groups.indexOf(g) === -1) groups.push(g);
    });
    var chipBlocks = groups.map(function (g) {
      return '<div class="zoom-chip-group">' +
        '<span class="zoom-chip-title">' + esc((T.partGroups && T.partGroups[g]) || '') + '</span>' +
        '<div class="chips">' + groupParts(g).map(function (id) {
          var on = state.selected.indexOf(id) !== -1;
          var done = on && isDone(state.records[id]);
          return '<button class="chip chip-zoom' + (on ? ' is-on' : '') + (done ? ' is-done' : '') + '"' +
            ' data-act="toggle-part" data-part="' + id + '" aria-pressed="' + on + '">' + esc(partName(id)) + '</button>';
        }).join('') + '</div></div>';
    }).join('');
    var count = ids.filter(function (id) { return state.selected.indexOf(id) !== -1; }).length;
    var nowName = state.zoomNow ? partName(state.zoomNow) : T.zoom.nowHint;
    return '<div class="zoom-overlay">' +
      '<div class="zoom-sheet" role="dialog" aria-modal="true" aria-labelledby="zoom-title">' +
      '<div class="zoom-head">' +
      '<div class="zoom-head-text"><span class="zoom-kicker">' + esc(zoneName(z.zone)) + '</span>' +
      '<h2 id="zoom-title">' + esc(zoomTitle(z)) + '</h2></div>' +
      '<button class="btn-icon zoom-close" data-act="zoom-close" aria-label="' + esc(T.zoom.close) + '">×</button>' +
      '</div>' +
      tabHtml +
      '<div class="zoom-now' + (state.zoomNow ? ' is-live' : '') + '" id="zoom-now" aria-live="polite">' +
      '<span class="now-dot" aria-hidden="true"></span><span id="zoom-now-name">' + esc(nowName) + '</span></div>' +
      '<div class="zoom-canvas">' + svg + '</div>' +
      '<p class="zoom-lead">' + esc(T.zoom.lead) + '</p>' +
      '<div class="zoom-chips"><p class="zoom-chip-head">' + esc(T.zoom.chipTitle) + '</p>' + chipBlocks + '</div>' +
      '<div class="zoom-foot">' +
      '<span class="zoom-count" id="zoom-count">' + esc(fmt(T.zoom.count, { n: count })) + '</span>' +
      '<button class="btn btn-primary" data-act="zoom-done">' + esc(T.zoom.done) + '</button>' +
      '</div></div></div>';
  }

  function partTabState(id) {
    var rec = state.records[id];
    if (isDone(rec)) return 'is-done';
    if (hasAny(rec)) return 'is-partial';
    return '';
  }

  function renderDetail() {
    if (!state.selected.length) { state.screen = 'body'; return renderBody(); }
    if (!state.activePart || state.selected.indexOf(state.activePart) === -1) {
      state.activePart = state.selected[0];
    }
    var T = t();
    var rec = record(state.activePart);
    var idx = state.selected.indexOf(state.activePart);
    var step = Math.min(state.step, ST.STEPS.length - 1);
    state.step = step;
    var steps = T.detail.steps;

    var tabs = state.selected.map(function (id, i) {
      var st = partTabState(id);
      var inner = st === 'is-done' ? ICON.check : '';
      return '<button class="part-tab ' + (st === 'is-done' ? 'is-done' : '') +
        (st === 'is-partial' ? ' is-partial' : '') +
        (id === state.activePart ? ' is-active' : '') +
        '" data-act="tab-part" data-part="' + id + '" aria-current="' + (id === state.activePart) + '">' +
        '<span class="tab-state">' + inner + '</span>' + esc(partName(id)) + '</button>';
    }).join('');

    var dots = ST.STEPS.map(function (_, i) {
      return '<span class="dot ' + (i < step ? 'is-past' : '') + (i === step ? 'is-now' : '') + '"></span>';
    }).join('');

    var nextPart = idx + 1 < state.selected.length ? state.selected[idx + 1] : null;
    var nextLabel = step < ST.STEPS.length - 1 ? T.common.next
      : (nextPart ? fmt(T.detail.nextPart, { part: partName(nextPart) }) : T.detail.toSummary);

    var canSkip = step > 0;

    return '<div class="wrap wrap-narrow">' +
      '<div class="flow-top">' +
      '<button class="btn-icon" data-act="back-to-body" aria-label="' + esc(T.detail.backToBody) + '">' + ICON.back + '</button>' +
      '<span class="flow-title">' + esc(fmt(T.detail.progress, { n: idx + 1, total: state.selected.length })) + '</span>' +
      '<span class="spacer"></span>' +
      (state.selected.some(function (id) { return hasAny(state.records[id]); }) ? '<button class="btn btn-ghost btn-sm" data-act="go-summary">' + esc(T.detail.toSummary) + '</button>' : '') +
      '</div>' +
      '<div class="part-tabs" role="tablist" aria-label="' + esc(T.detail.tabsLabel) + '">' + tabs + '</div>' +
      '<div class="progress-dots" aria-hidden="true">' + dots + '</div>' +
      '<div class="step-label">' + esc(steps[step]) + ' · ' + (step + 1) + ' / ' + ST.STEPS.length + '</div>' +
      '<div style="height:8px"></div>' +
      stepCard(step, rec, T) +
      '<div class="wizard-actions">' +
      '<button class="btn btn-ghost" data-act="prev-step">' + esc(T.common.prev) + '</button>' +
      '<button class="btn btn-primary" data-act="next-step">' + esc(nextLabel) + '</button>' +
      '</div>' +
      (canSkip ? '<div style="text-align:center;margin-top:8px"><button class="skip-btn" data-act="next-step">' + esc(T.common.skip) + '</button></div>' : '') +
      '</div>';
  }

  function stepCard(step, rec, T) {
    var name = esc(partName(state.activePart));
    var stepNames = T.detail.steps;
    var head = '<div class="q-card">';

    if (step === 0) {
      var opts = ST.SENSATIONS.map(function (id) {
        var s = T.sensations[id];
        var on = rec.sensation === id;
        return '<button class="opt ' + (on ? 'is-on' : '') + '" data-act="pick-sensation" data-value="' + id + '" aria-pressed="' + on + '">' +
          '<span class="opt-mark">' + ICON.check + '</span>' +
          '<span class="opt-body"><span class="opt-title">' + esc(s.name) + '</span>' +
          '<span class="opt-desc">' + esc(s.desc) + '</span></span></button>';
      }).join('');
      var noOn = !!rec.noMatch;
      opts += '<button class="opt ' + (noOn ? 'is-on' : '') + '" data-act="pick-no-match" aria-pressed="' + noOn + '">' +
        '<span class="opt-mark">' + ICON.check + '</span>' +
        '<span class="opt-body"><span class="opt-title">' + esc(T.detail.sensation.noMatch) + '</span></span></button>';
      return head +
        '<h2 class="q-title">' + esc(fmt(T.detail.sensation.title, { part: partName(state.activePart) })) + '</h2>' +
        '<p class="q-lead">' + esc(T.detail.sensation.lead) + '</p>' +
        '<div class="opts" style="margin-top:16px">' + opts + '</div></div>';
    }

    if (step === 1) {
      var pairs = ST.COMPARISONS.map(function (c) {
        var tr = T.comparisons[c.id];
        var cur = rec.compare[c.id];
        return '<div class="pair"><div class="pair-label">' + esc(tr.label) + '</div>' +
          '<div class="pair-btns">' +
          '<button class="pair-btn ' + (cur === 'a' ? 'is-on' : '') + '" data-act="pick-compare" data-pair="' + c.id + '" data-value="a">' + esc(tr.a) + '</button>' +
          '<span class="vs">/</span>' +
          '<button class="pair-btn ' + (cur === 'b' ? 'is-on' : '') + '" data-act="pick-compare" data-pair="' + c.id + '" data-value="b">' + esc(tr.b) + '</button>' +
          '</div></div>';
      }).join('');
      return head +
        '<h2 class="q-title">' + esc(T.detail.compare.title) + '</h2>' +
        '<p class="q-lead">' + esc(T.detail.compare.lead) + '</p>' +
        '<div class="pairs" style="margin-top:16px">' + pairs + '</div></div>';
    }

    if (step === 2) {
      return head +
        '<h2 class="q-title">' + esc(T.detail.intensity.title) + '</h2>' +
        '<p class="q-lead">' + esc(T.detail.intensity.lead) + '</p>' +
        '<div class="intensity-box">' +
        '<div class="intensity-value" id="intensity-value">' + rec.intensity + '<small>/10</small></div>' +
        '<div class="intensity-caption" id="intensity-caption">' + esc(fmt(T.detail.intensity.value, { n: rec.intensity })) + '</div>' +
        '</div>' +
        '<input type="range" class="slider" min="0" max="10" step="1" value="' + rec.intensity + '" data-slider aria-label="' + esc(T.detail.intensity.title) + '">' +
        '<div class="slider-ends"><span>' + esc(T.detail.intensity.min) + '</span><span>' + esc(T.detail.intensity.max) + '</span></div>' +
        '</div>';
    }

    if (step === 3) {
      return head +
        '<h2 class="q-title">' + esc(T.detail.timing.title) + '</h2>' +
        '<p class="q-lead">' + esc(T.detail.timing.lead) + '</p>' +
        '<div class="q-block" style="margin-top:18px"><div class="q-block-title">' + esc(T.detail.timing.onset) + '</div>' +
        '<div class="chips">' + chipGroup('onset', ST.ONSET, rec.onset, true, T) + '</div></div>' +
        '<div class="q-block"><div class="q-block-title">' + esc(T.detail.timing.pattern) + '</div>' +
        '<div class="chips">' + chipGroup('pattern', ST.PATTERN, rec.pattern, true, T) + '</div></div>' +
        '<div class="q-block"><div class="q-block-title">' + esc(T.detail.timing.times) + '</div>' +
        '<div class="chips">' + chipGroup('times', ST.TIMES, rec.times, false, T) + '</div></div>' +
        '</div>';
    }

    if (step === 4) {
      return head +
        '<h2 class="q-title">' + esc(T.detail.factors.title) + '</h2>' +
        '<p class="q-lead">' + esc(T.detail.factors.lead) + '</p>' +
        '<div class="q-block" style="margin-top:18px"><div class="q-block-title">' + esc(T.detail.factors.worse) + '</div>' +
        '<div class="chips">' + chipGroup('worse', ST.WORSE, rec.worse, false, T) + '</div></div>' +
        '<div class="q-block"><div class="q-block-title">' + esc(T.detail.factors.better) + '</div>' +
        '<div class="chips">' + chipGroup('better', ST.BETTER, rec.better, false, T) + '</div></div>' +
        '</div>';
    }

    return head +
      '<h2 class="q-title">' + esc(T.detail.impact.title) + '</h2>' +
      '<p class="q-lead">' + esc(T.detail.impact.lead) + '</p>' +
      '<div class="chips" style="margin-top:16px">' + chipGroup('impact', ST.IMPACT, rec.impact, false, T) + '</div>' +
      '</div>';
  }

  function chipGroup(field, values, selected, single, T) {
    var sel = single ? (selected ? [selected] : []) : (selected || []);
    return values.map(function (v) {
      var on = sel.indexOf(v) !== -1;
      return '<button class="chip ' + (on ? 'is-on' : '') + '" data-act="' + (single ? 'pick-one' : 'toggle-multi') +
        '" data-field="' + field + '" data-value="' + v + '" aria-pressed="' + on + '">' +
        esc(T.options[field][v]) + '</button>';
    }).join('');
  }

  /* ---------------- summary ---------------- */

  function buildRows(id, T) {
    var rec = state.records[id] || {};
    var rows = [];
    if (rec.sensation && T.sensations[rec.sensation]) {
      rows.push({ label: T.summary.rowLabels.sensation, value: T.sensations[rec.sensation].name, sub: T.sensations[rec.sensation].desc });
    } else if (rec.noMatch) {
      rows.push({ label: T.summary.rowLabels.sensation, value: T.detail.sensation.noMatch, sub: '' });
    }
    var comps = Object.keys(rec.compare || {}).filter(function (k) { return rec.compare[k]; }).map(function (k) {
      var pair = T.comparisons[k];
      if (!pair) return '';
      return pair.label + ': ' + (rec.compare[k] === 'a' ? pair.a : pair.b);
    }).filter(Boolean);
    if (comps.length) rows.push({ label: T.summary.rowLabels.compare, value: comps.join('\n'), sub: '' });

    if (rec.intensityTouched) {
      rows.push({ label: T.summary.rowLabels.intensity, value: fmt(T.summary.intensityOf, { n: rec.intensity }), sub: '' });
    }
    if (rec.onset) rows.push({ label: T.summary.rowLabels.onset, value: T.options.onset[rec.onset], sub: '' });
    if (rec.pattern) rows.push({ label: T.summary.rowLabels.pattern, value: T.options.pattern[rec.pattern], sub: '' });
    if (rec.times && rec.times.length) rows.push({ label: T.summary.rowLabels.times, value: rec.times.map(function (v) { return T.options.times[v]; }).join(', '), sub: '' });
    if (rec.worse && rec.worse.length) rows.push({ label: T.summary.rowLabels.worse, value: rec.worse.map(function (v) { return T.options.worse[v]; }).join(', '), sub: '' });
    if (rec.better && rec.better.length) rows.push({ label: T.summary.rowLabels.better, value: rec.better.map(function (v) { return T.options.better[v]; }).join(', '), sub: '' });
    if (rec.impact && rec.impact.length) rows.push({ label: T.summary.rowLabels.impact, value: rec.impact.map(function (v) { return T.options.impact[v]; }).join(', '), sub: '' });
    return rows;
  }

  function selectedQuestions(T) {
    var list = state.questions.map(function (id) { return T.questions[id]; }).filter(Boolean);
    return list.concat(state.customs);
  }

  function renderSummary() {
    var T = t();
    var TS = tr();
    var hasParts = state.selected.length > 0;

    var cards = state.selected.map(function (id, i) {
      var rec = state.records[id] || {};
      var rows = buildRows(id, TS);
      var intensity = rec.intensityTouched ? fmt(TS.summary.intensityOf, { n: rec.intensity }) : '';
      return '<article class="summary-card">' +
        '<div class="summary-card-head">' +
        '<span class="part-index">' + (i + 1) + '</span>' +
        '<h2>' + esc(TS.parts[id]) + '</h2>' +
        (intensity ? '<span class="intensity-pill">' + esc(intensity) + '</span>' : '') +
        '<button class="card-edit no-print" data-act="edit-part" data-part="' + id + '">' + esc(T.summary.edit) + '</button>' +
        '</div>' +
        (rows.length
          ? '<dl class="summary-rows">' + rows.map(function (r) {
            return '<div class="srow"><dt>' + esc(r.label) + '</dt><dd>' + esc(r.value).replace(/\n/g, '<br>') +
              (r.sub ? '<span class="sub">' + esc(r.sub) + '</span>' : '') + '</dd></div>';
          }).join('') + '</dl>'
          : '<p class="summary-empty">' + esc(TS.summary.noRecord) + '</p>') +
        '</article>';
    }).join('');

    var qList = ST.QUESTIONS.map(function (id) {
      var on = state.questions.indexOf(id) !== -1;
      return '<button class="q-item ' + (on ? 'is-on' : '') + '" data-act="toggle-question" data-q="' + id + '" aria-pressed="' + on + '">' +
        '<span class="q-mark">' + ICON.check + '</span><span>' + esc(TS.questions[id]) + '</span></button>';
    }).join('');

    var customs = state.customs.map(function (q, i) {
      return '<div class="custom-item"><span>' + esc(q) + '</span>' +
        '<button class="btn-icon" style="width:34px;height:34px;min-height:34px" data-act="remove-custom" data-index="' + i + '" aria-label="' + esc(T.common.remove) + '">×</button></div>';
    }).join('');

    var langOptions = '<option value="same"' + (state.summaryLang === 'same' ? ' selected' : '') + '>' + esc(T.summary.sameAsInput) + ' · ' + esc(T.name) + '</option>' +
      LANGS.map(function (l) {
        return '<option value="' + l + '"' + (state.summaryLang === l ? ' selected' : '') + '>' + esc(I[l].name) + '</option>';
      }).join('');

    return '<div class="wrap wrap-narrow">' +
      '<div class="print-head"><span class="ph-brand">SympTalk</span><span class="ph-sub">' + esc(dateString(TS)) + '</span></div>' +
      '<div class="summary-head-card">' +
      '<span class="pill">' + esc(T.brand.name) + '</span>' +
      '<h1 style="margin-top:10px">' + esc(TS.summary.title) + '</h1>' +
      '<p class="muted small" style="margin-top:6px">' + esc(TS.summary.lead) + '</p>' +
      '<div class="summary-meta"><span>' + esc(TS.summary.generated) + ' <strong>' + esc(dateString(TS)) + '</strong></span></div>' +
      '<div class="lang-picker no-print">' +
      '<label for="summary-lang">' + esc(T.summary.language) + '</label>' +
      '<select id="summary-lang">' + langOptions + '</select>' +
      '<p class="lang-note">' + esc(T.summary.langNote) + '</p>' +
      '</div>' +
      '</div>' +
      (hasParts
        ? '<div class="summary-list">' + cards + '</div>'
        : '<div class="card" style="margin-top:16px;text-align:center"><h2 class="section-title">' + esc(TS.summary.emptyTitle) + '</h2>' +
          '<p class="muted small">' + esc(TS.summary.emptyText) + '</p>' +
          '<div style="margin-top:16px"><button class="btn btn-primary" data-act="go-body">' + esc(T.summary.goRecord) + '</button></div></div>') +
      '<div class="card questions-card' + (selectedQuestions(TS).length ? '' : ' no-print') + '">' +
      '<h2 class="section-title">' + esc(TS.summary.questionsTitle) + '</h2>' +
      '<p class="muted small">' + esc(TS.summary.questionsLead) + '</p>' +
      '<div class="q-list">' + qList + '</div>' +
      '<div class="custom-q">' +
      '<input type="text" id="custom-q-input" maxlength="120" placeholder="' + esc(T.summary.customPlaceholder) + '" aria-label="' + esc(T.summary.customLabel) + '">' +
      '<button class="btn btn-soft" data-act="add-custom">' + esc(T.summary.addQuestion) + '</button>' +
      '</div>' +
      (customs ? '<h3 class="custom-title">' + esc(TS.summary.customQuestions) + '</h3><div class="custom-list">' + customs + '</div>' : '') +
      '</div>' +
      '<div class="summary-actions no-print">' +
      '<button class="btn btn-primary" data-act="copy-summary">' + ICON.copy + esc(T.summary.copy) + '</button>' +
      '<button class="btn btn-soft" data-act="save-png">' + ICON.image + esc(T.summary.png) + '</button>' +
      '<button class="btn btn-soft" data-act="print">' + ICON.print + esc(T.summary.print) + '</button>' +
      '</div>' +
      '<p class="print-hint no-print">' + esc(T.summary.printHint) + '</p>' +
      '<div class="ad-slot no-print" data-ad="summary" id="ad-summary"></div>' +
      '<div class="summary-footer-note">' + esc(TS.summary.disclaimer) +
      '<span class="em">' + esc(TS.summary.emergency) + '</span></div>' +
      '<div class="summary-actions-row no-print">' +
      '<button class="btn btn-ghost" data-act="go-body">' + esc(T.summary.editParts) + '</button>' +
      '<button class="btn btn-ghost" data-act="restart">' + esc(T.summary.restart) + '</button></div>' +
      '</div>';
  }

  function buildSummaryText() {
    var TS = tr();
    var out = [];
    out.push(TS.summary.textTitle);
    out.push(TS.summary.generated + ': ' + dateString(TS));
    out.push('');
    state.selected.forEach(function (id) {
      var rows = buildRows(id, TS);
      out.push('[' + TS.parts[id] + ']');
      if (rows.length) {
        rows.forEach(function (r) {
          out.push('· ' + r.label + ': ' + r.value.replace(/\n/g, ' / ') + (r.sub ? ' — ' + r.sub : ''));
        });
      } else {
        out.push('· ' + TS.summary.noRecord);
      }
      out.push('');
    });
    var qs = selectedQuestions(TS);
    if (qs.length) {
      out.push(TS.summary.questionsTitle);
      qs.forEach(function (q, i) { out.push((i + 1) + '. ' + q); });
      out.push('');
    }
    out.push(TS.summary.disclaimer);
    out.push(TS.summary.emergency);
    return out.join('\n');
  }

  function pngData() {
    var TS = tr();
    return {
      title: TS.summary.textTitle,
      brandNote: TS.brand.tagline,
      dateLabel: TS.summary.generated,
      dateValue: dateString(TS),
      langLabel: TS.summary.language,
      langValue: TS.name,
      parts: state.selected.map(function (id, i) {
        var rec = state.records[id] || {};
        var rows = buildRows(id, TS);
        return {
          name: TS.parts[id],
          index: i + 1,
          intensity: rec.intensityTouched ? fmt(TS.summary.intensityOf, { n: rec.intensity }) : '',
          rows: rows.map(function (r) {
            return { label: r.label, value: r.sub ? r.value + '\n' + r.sub : r.value };
          }),
          empty: rows.length ? '' : TS.summary.noRecord
        };
      }),
      questionsTitle: TS.summary.questionsTitle,
      questions: state.questions.map(function (id) { return TS.questions[id]; }).filter(Boolean),
      customTitle: TS.summary.customQuestions,
      customQuestions: state.customs.slice(),
      disclaimer: TS.summary.disclaimer,
      emergency: TS.summary.emergency,
      filename: TS.summary.filename
    };
  }

  /* ---------------- toast ---------------- */

  function toast(msg) {
    var host = document.querySelector('.toast-host');
    if (!host) {
      host = document.createElement('div');
      host.className = 'toast-host';
      host.setAttribute('role', 'status');
      host.setAttribute('aria-live', 'polite');
      document.body.appendChild(host);
    }
    var el = document.createElement('div');
    el.className = 'toast';
    el.textContent = msg;
    host.appendChild(el);
    setTimeout(function () { el.remove(); }, 2600);
  }

  /* ---------------- render ---------------- */

  var lastScreen = null;

  function render(keepScroll) {
    var app = document.getElementById('app');
    var html = '';
    if (state.screen === 'start') html = renderStart();
    else if (state.screen === 'body') html = renderBody();
    else if (state.screen === 'detail') html = renderDetail();
    else html = renderSummary();

    var entering = lastScreen !== state.screen;
    lastScreen = state.screen;
    app.innerHTML = '<section class="screen is-active' + (entering ? ' screen-enter' : '') +
      '" id="screen-' + state.screen + '">' + html + '</section>';

    if (state.screen === 'body') { decorateBody(); decorateZoom(); }
    document.documentElement.classList.toggle('zoom-open', !!state.zoom);
    renderChrome();
    mountAds();
    if (!keepScroll) window.scrollTo(0, 0);
  }

  function decorateBody() {
    var svg = document.querySelector('.body-svg');
    if (svg) svg.setAttribute('aria-label', t().body.title);
    document.querySelectorAll('.zone').forEach(function (el) {
      var zid = el.getAttribute('data-zone');
      var zc = zoneConfig(zid);
      var n = zc ? zoneCount(zc) : 0;
      el.setAttribute('aria-label', zoneName(zid) + (n ? ' · ' + fmt(t().body.count, { n: n }) : ''));
      el.classList.toggle('is-on', n > 0);
    });
    addZoneBadges(svg);
    wireBodyHover();
  }

  function addZoneBadges(svg) {
    if (!svg) return;
    var NS = 'http://www.w3.org/2000/svg';
    document.querySelectorAll('.zone').forEach(function (el) {
      var zid = el.getAttribute('data-zone');
      var zc = zoneConfig(zid);
      var n = zc ? zoneCount(zc) : 0;
      if (!n) return;
      var b = el.getBBox();
      var cx = b.x + b.width / 2;
      var cy = b.y + Math.min(Math.max(b.height * 0.18, 12), 34);
      var g = document.createElementNS(NS, 'g');
      g.setAttribute('class', 'zbadge');
      g.setAttribute('transform', 'translate(' + cx.toFixed(1) + ',' + cy.toFixed(1) + ')');
      g.setAttribute('aria-hidden', 'true');
      var c = document.createElementNS(NS, 'circle');
      c.setAttribute('r', '8.4');
      var tx = document.createElementNS(NS, 'text');
      tx.setAttribute('text-anchor', 'middle');
      tx.setAttribute('dy', '3.4');
      tx.textContent = String(n);
      g.appendChild(c); g.appendChild(tx);
      svg.appendChild(g);
    });
  }

  function setNow(id) {
    state.nowPart = id || null;
    var name = document.getElementById('body-now-name');
    var box = document.getElementById('body-now');
    if (name) name.textContent = state.nowPart ? partName(state.nowPart) : t().body.hoverHint;
    if (box) box.classList.toggle('is-live', !!state.nowPart);
  }

  function wireBodyHover() {
    var canvas = document.querySelector('.body-canvas');
    if (!canvas || canvas.getAttribute('data-wired') === '1') return;
    canvas.setAttribute('data-wired', '1');
    function regionOf(e) {
      var el = e.target && e.target.closest ? e.target.closest('.region') : null;
      return el ? el.getAttribute('data-part') : null;
    }
    canvas.addEventListener('pointerover', function (e) {
      var id = regionOf(e);
      if (id) setNow(id);
    });
    canvas.addEventListener('pointerleave', function () { setNow(null); });
    canvas.addEventListener('focusin', function (e) {
      var id = regionOf(e);
      if (id) setNow(id);
    });
    canvas.addEventListener('touchstart', function (e) {
      var id = regionOf(e);
      if (id) setNow(id);
    }, { passive: true });
  }

  function decorateZoom() {
    var svg = document.querySelector('.zoom-svg');
    if (!svg) return;
    var sfx = svg.getAttribute('data-sfx') || '';
    svg.querySelectorAll('.zshape').forEach(function (p) {
      var id = p.getAttribute('data-part') || (p.getAttribute('data-base') + sfx);
      p.setAttribute('data-part', id);
      p.classList.add('zregion');
      p.setAttribute('role', 'button');
      p.setAttribute('tabindex', '0');
      p.setAttribute('aria-label', partName(id));
      var on = state.selected.indexOf(id) !== -1;
      p.setAttribute('aria-pressed', on ? 'true' : 'false');
      if (on) {
        p.classList.add('is-on');
        if (isDone(state.records[id])) p.classList.add('is-done');
      }
    });
    wireZoomHover();
  }

  function wireZoomHover() {
    var canvas = document.querySelector('.zoom-canvas');
    if (!canvas || canvas.getAttribute('data-wired') === '1') return;
    canvas.setAttribute('data-wired', '1');
    function partOf(e) {
      var el = e.target && e.target.closest ? e.target.closest('.zregion') : null;
      return el ? el.getAttribute('data-part') : null;
    }
    canvas.addEventListener('pointerover', function (e) {
      var id = partOf(e);
      if (id) setZoomNow(id);
    });
    canvas.addEventListener('pointerleave', function () { setZoomNow(null); });
    canvas.addEventListener('focusin', function (e) {
      var id = partOf(e);
      if (id) setZoomNow(id);
    });
    canvas.addEventListener('touchstart', function (e) {
      var id = partOf(e);
      if (id) setZoomNow(id);
    }, { passive: true });
  }

  function setZoomNow(id) {
    state.zoomNow = id || null;
    var name = document.getElementById('zoom-now-name');
    var box = document.getElementById('zoom-now');
    if (name) name.textContent = state.zoomNow ? partName(state.zoomNow) : t().zoom.nowHint;
    if (box) box.classList.toggle('is-live', !!state.zoomNow);
  }

  function mountAds() {
    var el = document.querySelector('#app [data-ad]');
    if (el) ST.mountAd(el, state.lang, el.getAttribute('data-ad'));
  }

  function setLang(lang) {
    if (LANGS.indexOf(lang) === -1) return;
    state.lang = lang;
    i18n.save(lang);
    render(true);
  }

  /* ---------------- actions ---------------- */

  function go(id) {
    if (id !== 'body') { state.zoom = null; state.zoomNow = null; }
    state.screen = id;
    if (id === 'summary') state.generatedAt = new Date();
    render();
  }

  function togglePartUI(id) {
    var sheet = document.querySelector('.zoom-sheet');
    var top = sheet ? sheet.scrollTop : 0;
    togglePart(id);
    render(true);
    var again = document.querySelector('.zoom-sheet');
    if (again) again.scrollTop = top;
  }

  function togglePart(id) {
    var i = state.selected.indexOf(id);
    if (i !== -1) {
      state.selected.splice(i, 1);
      delete state.records[id];
      if (state.activePart === id) state.activePart = state.selected[0] || null;
    } else {
      state.selected.push(id);
      record(id);
    }
  }

  function openZoom(zoneId) {
    var zc = zoneConfig(zoneId);
    if (!zc) return;
    var cfg = zoomConfig(zc.zoom);
    state.zoom = {
      zone: zoneId,
      key: zc.zoom,
      side: zc.side || null,
      tab: zc.tab || (cfg && cfg.tabs[0]) || null
    };
    state.zoomNow = null;
    state.nowPart = null;
    render(true);
    var sheet = document.querySelector('.zoom-sheet');
    if (sheet) {
      var btn = sheet.querySelector('.zoom-close');
      if (btn) btn.focus({ preventScroll: true });
    }
  }

  function closeZoom() {
    state.zoom = null;
    state.zoomNow = null;
    render(true);
  }

  function startDetail() {
    if (!state.selected.length) return;
    var first = state.selected.filter(function (id) { return !isDone(state.records[id]); })[0] || state.selected[0];
    state.activePart = first;
    state.step = 0;
    go('detail');
  }

  function nextStep() {
    var idx = state.selected.indexOf(state.activePart);
    if (state.step === 2) {
      /* leaving the intensity question with the displayed value counts as the selection */
      record(state.activePart).intensityTouched = true;
    }
    if (state.step < ST.STEPS.length - 1) {
      state.step++;
      render();
      return;
    }
    var next = idx + 1 < state.selected.length ? state.selected[idx + 1] : null;
    if (next) {
      state.activePart = next;
      state.step = 0;
      render();
    } else {
      go('summary');
    }
  }

  function prevStep() {
    if (state.step > 0) { state.step--; render(); }
    else { go('body'); }
  }

  function handleAction(el) {
    var act = el.getAttribute('data-act');
    if (!act) return;

    if (act === 'go-body') {
      if (state.screen === 'summary' && state.selected.length) {
        /* keep existing records when returning */
      }
      go('body');
    } else if (act === 'go-start') {
      go('start');
    } else if (act === 'set-view') {
      state.view = el.getAttribute('data-view');
      state.nowPart = null;
      render(true);
    } else if (act === 'toggle-part') {
      togglePartUI(el.getAttribute('data-part'));
    } else if (act === 'open-zoom') {
      openZoom(el.getAttribute('data-zone'));
    } else if (act === 'zoom-side') {
      if (state.zoom) {
        state.zoom.side = el.getAttribute('data-side') === 'l' ? 'l' : 'r';
        state.zoomNow = null;
        render(true);
      }
    } else if (act === 'zoom-tab') {
      if (state.zoom) { state.zoom.tab = el.getAttribute('data-tab'); state.zoomNow = null; render(true); }
    } else if (act === 'zoom-close' || act === 'zoom-done') {
      closeZoom();
    } else if (act === 'toggle-list') {
      state.listOpen = !state.listOpen;
      render(true);
    } else if (act === 'start-detail') {
      startDetail();
    } else if (act === 'back-to-body') {
      go('body');
    } else if (act === 'tab-part') {
      state.activePart = el.getAttribute('data-part');
      state.step = 0;
      render();
    } else if (act === 'prev-step') {
      prevStep();
    } else if (act === 'next-step') {
      nextStep();
    } else if (act === 'pick-sensation') {
      var rec = record(state.activePart);
      rec.sensation = el.getAttribute('data-value');
      rec.noMatch = false;
      render(true);
    } else if (act === 'pick-no-match') {
      var rec2 = record(state.activePart);
      rec2.noMatch = true;
      rec2.sensation = null;
      render(true);
    } else if (act === 'pick-compare') {
      var rec3 = record(state.activePart);
      var pair = el.getAttribute('data-pair');
      var val = el.getAttribute('data-value');
      if (rec3.compare[pair] === val) delete rec3.compare[pair];
      else rec3.compare[pair] = val;
      render(true);
    } else if (act === 'pick-one') {
      var rec4 = record(state.activePart);
      var field = el.getAttribute('data-field');
      var value = el.getAttribute('data-value');
      rec4[field] = rec4[field] === value ? null : value;
      render(true);
    } else if (act === 'toggle-multi') {
      var rec5 = record(state.activePart);
      var f = el.getAttribute('data-field');
      var v = el.getAttribute('data-value');
      var arr = rec5[f] || (rec5[f] = []);
      var pos = arr.indexOf(v);
      if (pos === -1) arr.push(v); else arr.splice(pos, 1);
      if (f === 'impact') {
        if (v === 'no_impact' && pos === -1) rec5.impact = ['no_impact'];
        else if (v !== 'no_impact') rec5.impact = rec5.impact.filter(function (x) { return x !== 'no_impact'; });
      }
      render(true);
    } else if (act === 'go-summary') {
      go('summary');
    } else if (act === 'edit-part') {
      state.activePart = el.getAttribute('data-part');
      state.step = 0;
      state.screen = 'detail';
      render();
    } else if (act === 'toggle-question') {
      var q = el.getAttribute('data-q');
      var qi = state.questions.indexOf(q);
      if (qi === -1) state.questions.push(q); else state.questions.splice(qi, 1);
      render(true);
    } else if (act === 'add-custom') {
      var input = document.getElementById('custom-q-input');
      var text = input ? input.value.trim() : '';
      if (text) {
        state.customs.push(text);
        render(true);
      }
    } else if (act === 'remove-custom') {
      var idx = parseInt(el.getAttribute('data-index'), 10);
      if (!isNaN(idx)) state.customs.splice(idx, 1);
      render(true);
    } else if (act === 'copy-summary') {
      ST.copyText(buildSummaryText()).then(function () {
        toast(t().summary.copied);
      }).catch(function () {
        toast(t().summary.pngError);
      });
    } else if (act === 'save-png') {
      toast(t().summary.pngBusy);
      ST.exportPNG(pngData()).catch(function (err) {
        console.error('PNG export failed', err);
        toast(t().summary.pngError);
      });
    } else if (act === 'print') {
      window.print();
    } else if (act === 'restart') {
      state.selected = [];
      state.records = {};
      state.activePart = null;
      state.step = 0;
      state.questions = [];
      state.customs = [];
      state.summaryLang = 'same';
      state.generatedAt = null;
      state.listOpen = false;
      state.nowPart = null;
      state.zoom = null;
      state.zoomNow = null;
      state.screen = 'start';
      render();
    }
  }

  /* ---------------- events ---------------- */

  document.addEventListener('click', function (e) {
    var zpart = e.target.closest ? e.target.closest('.zregion') : null;
    if (zpart && state.zoom) {
      togglePartUI(zpart.getAttribute('data-part'));
      return;
    }
    var zone = e.target.closest ? e.target.closest('.zone') : null;
    if (zone && state.screen === 'body' && !state.zoom) {
      openZoom(zone.getAttribute('data-zone'));
      return;
    }
    var actionEl = e.target.closest('[data-act]');
    if (actionEl) {
      e.preventDefault();
      handleAction(actionEl);
      return;
    }
    if (state.zoom && e.target.classList && e.target.classList.contains('zoom-overlay')) {
      closeZoom();
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && state.zoom) {
      e.preventDefault();
      closeZoom();
      return;
    }
    if ((e.key === 'Enter' || e.key === ' ') && e.target.classList && state.screen === 'body') {
      if (e.target.classList.contains('zone')) {
        e.preventDefault();
        openZoom(e.target.getAttribute('data-zone'));
        return;
      }
      if (e.target.classList.contains('zregion')) {
        e.preventDefault();
        togglePart(e.target.getAttribute('data-part'));
        render(true);
        return;
      }
    }
    if (e.key === 'Enter' && e.target.id === 'custom-q-input') {
      e.preventDefault();
      handleAction({ getAttribute: function () { return 'add-custom'; } });
    }
  });

  document.addEventListener('input', function (e) {
    if (e.target.matches('input[data-slider]')) {
      var rec = record(state.activePart);
      rec.intensity = parseInt(e.target.value, 10);
      rec.intensityTouched = true;
      var val = document.getElementById('intensity-value');
      var cap = document.getElementById('intensity-caption');
      if (val) val.innerHTML = rec.intensity + '<small>/10</small>';
      if (cap) cap.textContent = fmt(t().detail.intensity.value, { n: rec.intensity });
    }
  });

  document.addEventListener('change', function (e) {
    if (e.target.id === 'lang-select') {
      setLang(e.target.value);
    } else if (e.target.id === 'summary-lang') {
      state.summaryLang = e.target.value;
      render(true);
    }
  });

  window.addEventListener('beforeprint', function () {
    if (state.screen !== 'summary' && state.selected.length) {
      go('summary');
    }
  });

  /* ---------------- boot ---------------- */

  function boot() {
    state.lang = i18n.detect();
    state.summaryLang = 'same';
    i18n.save(state.lang);
    renderChrome();
    render();

    /* reflect language in the address bar without adding history noise */
    try {
      var url = new URL(window.location.href);
      if (url.searchParams.get('lang') !== state.lang) {
        url.searchParams.set('lang', state.lang);
        window.history.replaceState(null, '', url.toString());
      }
    } catch (e) { /* file:// */ }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
