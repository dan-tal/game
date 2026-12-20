// lock.js — "Doar scriere de mână" din panoul de părinți (admin-page.js): cât timp e pornit, orice
// pagină a copilului în afară de Scrie (colorat/scrie.html) trimite acolo, iar meniul de jos
// (nav.js) arată doar Scrie și rotița pentru părinți. Se include în <head>, înaintea oricărui alt
// script, ca pagina oprită să nu apuce să se deseneze. Citește direct suprascrierile din
// localStorage (ca admin.js), pentru că rulează înaintea config.js.
// Pagina Scrie îl include cu data-page="scrie" (ea nu se redirecționează).
var WritingLock = (function () {
  'use strict';
  var saved = {};
  try { saved = JSON.parse(localStorage.getItem('arcadeConfigOverrides') || '{}') || {}; } catch (e) { saved = {}; }
  var on = saved.WRITING_ONLY === true;
  var me = document.currentScript;
  if (on && !(me && me.getAttribute('data-page') === 'scrie')) location.replace('/colorat/scrie.html');
  // 'cifre' = doar cifre, numere dictate și calcule; 'tot' = tot ce e pe pagina Scrie
  return { on: on, focus: saved.WRITING_FOCUS === 'tot' ? 'tot' : 'cifre' };
})();
