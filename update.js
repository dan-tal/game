// update.js — aplicatia ia singura versiunea noua dupa un deploy.
//
// Pusa pe ecranul principal (mai ales pe iPhone), pagina poate ramane zile
// intregi in memorie, iar "inchide si deschide" nu o reincarca mereu. Asa ca
// intrebam serverul ce versiune are (version.js) la deschidere, la revenirea
// in aplicatie si la cateva minute; daca e alta, reincarcam.
//
// Reincarcam DOAR cand copilul e intr-un meniu, ca sa nu-i dispara un desen
// sau un joc platit cu stelute. Fiecare pagina spune in <body data-idle="...">
// care sunt ecranele ei de meniu (un selector CSS care exista cat e acolo).
(function () {
  'use strict';

  var have = window.APP_VERSION;
  if (!have || !window.fetch || !document.currentScript) return;

  var VERSION_URL = new URL('version.js', document.currentScript.src).href;
  var EVERY_MS = 5 * 60 * 1000;
  var MIN_GAP_MS = 20 * 1000;
  var next = null, lastCheck = 0, reloading = false;

  // nu reincarcam de doua ori pentru aceeasi versiune (ex: telefonul primeste
  // inca pagina veche din copia offline) — altfel s-ar invarti la nesfarsit
  function tried(v) { try { return sessionStorage.getItem('arcadeUpdatedTo') === v; } catch (e) { return true; } }
  function remember(v) { try { sessionStorage.setItem('arcadeUpdatedTo', v); } catch (e) { /* ignora */ } }

  function idle() {
    var sel = document.body.getAttribute('data-idle');
    var active = document.activeElement;
    if (!sel || document.getElementById('parentGate') || (active && /^(INPUT|TEXTAREA)$/.test(active.tagName))) return false;
    // o poza tocmai aleasa (inca se incarca) nu trebuie pierduta
    var chosen = Array.prototype.some.call(document.querySelectorAll('input[type=file]'), function (i) { return i.files && i.files.length; });
    try { return !chosen && !!document.querySelector(sel); } catch (e) { return false; }
  }

  // intai lasam service worker-ul sa-si ia copia noua, apoi reincarcam
  function reload() {
    var done = false;
    function go() {
      if (done) return;
      done = true;
      reloading = false;
      // intre timp copilul a intrat intr-un joc: ramane pentru data viitoare
      if (!idle()) return;
      remember(next);
      window.location.reload();
    }
    reloading = true;
    setTimeout(go, 8000);
    var sw = navigator.serviceWorker;
    if (!sw) { go(); return; }
    sw.getRegistration().then(function (reg) {
      if (!reg) { go(); return; }
      sw.addEventListener('controllerchange', go);
      return reg.update().then(function () { if (!reg.installing && !reg.waiting) go(); });
    }).catch(go);
  }

  function apply() {
    if (next && !reloading && !document.hidden && !tried(next) && idle()) reload();
  }

  function check() {
    if (document.hidden) return;
    apply();
    if (Date.now() - lastCheck < MIN_GAP_MS) return;
    lastCheck = Date.now();
    // "?t=" ocoleste orice copie salvata (vezi si sw.js)
    fetch(VERSION_URL + '?t=' + lastCheck, { cache: 'no-store' })
      .then(function (res) { return res.ok ? res.text() : ''; })
      .then(function (text) {
        var m = text.match(/APP_VERSION = '([^']+)'/);
        if (m && m[1] !== have) { next = m[1]; apply(); }
      })
      .catch(function () { /* fara internet: mai incercam */ });
  }

  setTimeout(check, 1500);
  setInterval(check, EVERY_MS);
  // la revenire asteptam putin: intorsi din camera foto, poza aleasa inca nu a ajuns in pagina
  function soon() { setTimeout(check, 1500); }
  document.addEventListener('visibilitychange', soon);
  window.addEventListener('pageshow', function (e) { if (e.persisted) soon(); });
})();
