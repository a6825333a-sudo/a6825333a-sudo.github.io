/* SympTalk — language helpers (shared by the app and the static pages) */
window.SYMPTALK = window.SYMPTALK || {};

(function () {
  var LANGS = ['ko', 'en', 'zh', 'es'];
  var DEFAULT_LANG = 'ko';
  var STORAGE_KEY = 'symptalk-lang';

  function isLang(v) { return LANGS.indexOf(v) !== -1; }

  function fromUrl() {
    try {
      var v = new URLSearchParams(window.location.search).get('lang');
      return isLang(v) ? v : null;
    } catch (e) { return null; }
  }

  function fromStorage() {
    try {
      var v = window.localStorage.getItem(STORAGE_KEY);
      return isLang(v) ? v : null;
    } catch (e) { return null; }
  }

  function fromBrowser() {
    var nav = (navigator.language || 'en').toLowerCase();
    if (nav.indexOf('ko') === 0) return 'ko';
    if (nav.indexOf('zh') === 0) return 'zh';
    if (nav.indexOf('es') === 0) return 'es';
    if (nav.indexOf('en') === 0) return 'en';
    return DEFAULT_LANG;
  }

  function detect() {
    return fromUrl() || fromStorage() || fromBrowser();
  }

  function save(lang) {
    if (!isLang(lang)) return;
    try { window.localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* private mode */ }
    try {
      var url = new URL(window.location.href);
      url.searchParams.set('lang', lang);
      window.history.replaceState(null, '', url.toString());
    } catch (e) { /* file:// or old browser */ }
  }

  function get(lang) { return window.I18N[isLang(lang) ? lang : DEFAULT_LANG]; }

  function fmt(str, vars) {
    if (!str) return '';
    return String(str).replace(/\{(\w+)\}/g, function (m, k) {
      return vars && vars[k] !== undefined ? vars[k] : m;
    });
  }

  function applyMeta(lang) {
    var t = get(lang);
    document.documentElement.lang = lang;
    document.title = t.meta.title;
    var desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', t.meta.description);
    var ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', t.meta.title);
  }

  function fillLangSelect(select, lang) {
    if (!select) return;
    select.innerHTML = LANGS.map(function (code) {
      var t = window.I18N[code];
      return '<option value="' + code + '"' + (code === lang ? ' selected' : '') + '>' + t.name + '</option>';
    }).join('');
    select.setAttribute('aria-label', get(lang).nav.lang);
  }

  window.SYMPTALK.i18n = {
    LANGS: LANGS,
    DEFAULT_LANG: DEFAULT_LANG,
    detect: detect,
    save: save,
    get: get,
    fmt: fmt,
    applyMeta: applyMeta,
    fillLangSelect: fillLangSelect
  };
})();
