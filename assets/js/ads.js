/* SympTalk — Google AdSense slots
   ------------------------------------------------------------------
   애드센스 승인 전에는 게시자 ID를 비워 두는 것이 안전합니다.
   client가 빈 값이면 Google 스크립트를 전혀 불러오지 않고,
   광고 자리에는 중립적인 미리보기 박스만 표시됩니다.

   승인 후 채울 값:
   - client: AdSense → 계정 → 게시자 ID (ca-pub-1234567890123456 형식)
   - slots: 광고 단위 ID (숫자 10자리) — start / summary / about / guide
   ------------------------------------------------------------------ */
window.SYMPTALK = window.SYMPTALK || {};

SYMPTALK.ADS = {
  client: '',
  slots: {
    start: '',
    summary: '',
    about: '',
    guide: ''
  }
};

(function () {
  var scriptLoaded = false;

  function configured() {
    return /^ca-pub-\d{10,}$/.test(SYMPTALK.ADS.client);
  }

  function loadScript() {
    if (scriptLoaded) return;
    scriptLoaded = true;
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' +
      encodeURIComponent(SYMPTALK.ADS.client);
    s.crossOrigin = 'anonymous';
    document.head.appendChild(s);
  }

  function placeholder(el, t) {
    el.innerHTML =
      '<span class="ad-tag">' + t.ads.label + '</span>' +
      '<span class="ad-title">' + t.ads.placeholder + '</span>' +
      '<span class="ad-note">' + t.ads.note + '</span>';
  }

  /* key: 'start' | 'summary' | 'about' */
  window.SYMPTALK.mountAd = function (el, lang, key) {
    if (!el) return;
    var t = window.I18N[lang] || window.I18N.ko;
    el.setAttribute('data-ad-key', key);
    if (!configured()) {
      el.classList.add('ad-slot--preview');
      placeholder(el, t);
      return;
    }
    el.innerHTML = '';
    var ins = document.createElement('ins');
    ins.className = 'adsbygoogle';
    ins.style.display = 'block';
    ins.setAttribute('data-ad-client', SYMPTALK.ADS.client);
    ins.setAttribute('data-ad-slot', SYMPTALK.ADS.slots[key] || '');
    ins.setAttribute('data-ad-format', 'auto');
    ins.setAttribute('data-full-width-responsive', 'true');
    el.appendChild(ins);
    loadScript();
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch (e) { /* ad blocker */ }
  };

  window.SYMPTALK.adsConfigured = configured;
})();
