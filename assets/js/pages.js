/* SympTalk — static document pages (about / privacy / terms / disclaimer) */
(function () {
  'use strict';

  var ST = window.SYMPTALK;
  var I = window.I18N;
  var i18n = ST.i18n;
  var page = document.body.getAttribute('data-doc') || 'about';
  var lang = i18n.detect();
  i18n.save(lang);

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function sectionsHtml(sections) {
    return sections.map(function (s) {
      var html = '<h2>' + esc(s.h) + '</h2>';
      (s.p || []).forEach(function (p) { html += '<p>' + esc(p) + '</p>'; });
      if (s.ul && s.ul.length) {
        html += '<ul>' + s.ul.map(function (li) { return '<li>' + esc(li) + '</li>'; }).join('') + '</ul>';
      }
      if (s.faq && s.faq.length) {
        html += '<dl class="faq">' + s.faq.map(function (f) {
          return '<div class="faq-item"><dt>' + esc(f.q) + '</dt><dd>' + esc(f.a) + '</dd></div>';
        }).join('') + '</dl>';
      }
      return html;
    }).join('');
  }

  function renderChrome() {
    var t = I[lang];
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var v = el.getAttribute('data-i18n').split('.').reduce(function (o, k) { return o ? o[k] : null; }, t);
      if (typeof v === 'string') el.textContent = v;
    });
    var sub = document.getElementById('brand-sub');
    if (sub) {
      sub.textContent = t.brand.sub || '';
      sub.style.display = t.brand.sub ? '' : 'none';
    }
    var sel = document.getElementById('lang-select');
    i18n.fillLangSelect(sel, lang);
    document.querySelectorAll('.main-nav a[data-page]').forEach(function (a) {
      if (a.getAttribute('data-page') === page) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
    i18n.applyMeta(lang);
  }

  function renderDoc() {
    var t = I[lang];
    var doc = t.docs[page];
    if (!doc) return;

    document.getElementById('doc-title').textContent = doc.title;
    document.getElementById('doc-updated').textContent = doc.updated;
    document.getElementById('doc-intro').textContent = doc.intro;
    document.getElementById('doc-body').innerHTML = sectionsHtml(doc.sections);

    var cta = document.getElementById('doc-cta');
    if (cta) cta.textContent = t.start.cta;
    var crumb = document.getElementById('crumb-current');
    if (crumb) crumb.textContent = doc.title;
    var home = document.getElementById('crumb-home');
    if (home) home.textContent = t.nav.app;

    document.title = doc.title + ' · SympTalk';
    var desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', doc.intro);

    var ad = document.getElementById('ad-' + page);
    if (ad) ST.mountAd(ad, lang, page === 'guide' ? 'guide' : 'about');
  }

  function render() {
    document.documentElement.lang = lang;
    renderChrome();
    renderDoc();
  }

  document.addEventListener('change', function (e) {
    if (e.target.id === 'lang-select') {
      lang = e.target.value;
      i18n.save(lang);
      render();
    }
  });

  render();
})();
