/* SympTalk — Google AdSense slots
   ------------------------------------------------------------------
   To go live, replace the publisher ID below with your own
   (AdSense → 계정 → 게시자 ID, looks like ca-pub-1234567890123456)
   and each slot ID with the ad-unit ID (숫자 10자리).
   While the placeholder is unchanged, a neutral preview box is shown
   instead of loading any Google script.
   ------------------------------------------------------------------ */
window.SYMPTALK = window.SYMPTALK || {};

SYMPTALK.ADS = {
  client: 'ca-pub-XXXXXXXXXXXXXXXX',
  slots: {
    start: '0000000000',
    summary: '0000000000',
    about: '0000000000',
    guide: '0000000000'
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
