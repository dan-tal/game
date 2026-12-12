// nozoom.js — protectii pentru copil, incluse in toate paginile:
//  - fara zoom din greseala (ciupire cu doua degete, dubla atingere) si fara meniul de la
//    apasarea lunga. Meta "user-scalable=no" singur nu ajunge: Safari pe iPhone il ignora.
//  - fara rotire: un site nu poate bloca rotirea pe iPhone, asa ca telefonul culcat vede doar
//    "Ține telefonul drept". (Aplicatia instalata pe Android e blocata din site.webmanifest.)
(function () {
  'use strict';
  // :where() = fara prioritate, deci stilurile paginii (ex: touch-action:none in jocuri) raman
  var css = document.createElement('style');
  css.textContent =
    ':where(html){touch-action:pan-x pan-y;-webkit-text-size-adjust:100%;text-size-adjust:100%}' +
    ':where(html,body){overscroll-behavior:none}' +
    ':where(body){-webkit-touch-callout:none;-webkit-user-select:none;user-select:none}' +
    ':where(input,textarea){-webkit-user-select:text;user-select:text}' +
    ':where(img,a){-webkit-touch-callout:none;-webkit-user-drag:none}' +
    'html.turned::after{content:"📱 Ține telefonul drept";position:fixed;inset:0;z-index:2147483647;display:flex;align-items:center;' +
    'justify-content:center;padding:24px;text-align:center;font:bold 32px "Trebuchet MS",system-ui,sans-serif;background:#fff3c4;color:#2b2b3a}';
  document.head.insertBefore(css, document.head.firstChild);

  // doar telefoane (latura mica <= 500px); tableta si calculatorul raman libere. Se citeste
  // orientarea ecranului, nu a ferestrei: tastatura deschisa nu trebuie sa para "culcat"
  function checkTurned() {
    // cat se scrie (tastatura deschisa) nu acoperim nimic
    var el = document.activeElement;
    if (el && (el.tagName === 'TEXTAREA' || (el.tagName === 'INPUT' && /^(text|search|number)$/.test(el.type)))) return;
    var o = window.screen.orientation;
    var landscape = o && o.type ? o.type.indexOf('landscape') === 0 : window.matchMedia('(orientation:landscape)').matches;
    var phone = window.matchMedia('(pointer:coarse)').matches && Math.min(window.screen.width, window.screen.height) <= 500;
    document.documentElement.classList.toggle('turned', landscape && phone);
  }
  if (window.screen.orientation && window.screen.orientation.addEventListener) window.screen.orientation.addEventListener('change', checkTurned);
  window.addEventListener('orientationchange', checkTurned);
  window.addEventListener('resize', checkTurned);
  document.addEventListener('focusout', function () { setTimeout(checkTurned, 300); });
  checkTurned();

  function stop(e) { if (e.cancelable) e.preventDefault(); }
  // iOS: ciupirea
  ['gesturestart', 'gesturechange', 'gestureend'].forEach(function (type) {
    document.addEventListener(type, stop, { passive: false });
  });
  document.addEventListener('touchmove', function (e) { if (e.touches.length > 1) stop(e); }, { passive: false });
  document.addEventListener('dblclick', stop, { passive: false });
  // apasarea lunga (meniu "salveaza imaginea" etc), doar pe ecrane tactile
  document.addEventListener('contextmenu', function (e) {
    if (window.matchMedia('(pointer:coarse)').matches && !/^(INPUT|TEXTAREA)$/.test(e.target.tagName)) stop(e);
  });
})();
