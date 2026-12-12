// gate.js — poarta pentru parinti: o inmultire inainte de panou si de orice stergere, ca un
// copil sa nu ajunga acolo dintr-o atingere. ParentGate.ask(laReusita, laRenuntare)
var ParentGate = (function () {
  'use strict';
  function ask(onOk, onCancel) {
    var a, b, typed;
    var box = document.createElement('div');
    box.id = 'parentGate';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-label', 'Pentru părinți');
    box.style.cssText = 'position:fixed;inset:0;z-index:1000;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:16px;' +
      'background:#fff3c4;color:#4e342e;font:bold 18px "Comic Sans MS","Chalkboard SE",Verdana,sans-serif;touch-action:manipulation';
    var btn = 'font-family:inherit;font-weight:bold;font-size:26px;height:58px;border:0;border-radius:16px;background:#fff;color:#4e342e;box-shadow:0 4px 0 rgba(0,0,0,.14);cursor:pointer';
    box.innerHTML = '<div>👨‍👩‍👧 Pentru părinți</div><div class="gq" style="font-size:36px"></div><div class="ga" style="font-size:32px;min-height:40px"></div>' +
      '<div class="gk" style="display:grid;grid-template-columns:repeat(3,72px);gap:10px"></div>' +
      '<button type="button" class="gx" style="' + btn + ';font-size:18px;padding:0 24px">⬅ Înapoi</button>';
    function question() {
      a = 6 + Math.floor(Math.random() * 4);
      b = 6 + Math.floor(Math.random() * 4);
      typed = '';
      box.querySelector('.gq').textContent = a + ' × ' + b + ' = ?';
      box.querySelector('.ga').textContent = '';
    }
    function close() { box.parentNode.removeChild(box); }
    [1, 2, 3, 4, 5, 6, 7, 8, 9, 0].forEach(function (n) {
      var k = document.createElement('button');
      k.type = 'button';
      k.textContent = n;
      k.style.cssText = btn + (n === 0 ? ';grid-column:2' : '');
      k.addEventListener('click', function () {
        typed += n;
        box.querySelector('.ga').textContent = typed;
        if (typed.length < 2) return; // toate raspunsurile au doua cifre (36..81)
        if (Number(typed) === a * b) { close(); if (onOk) onOk(); }
        else question();
      });
      box.querySelector('.gk').appendChild(k);
    });
    box.querySelector('.gx').addEventListener('click', function () { close(); if (onCancel) onCancel(); });
    question();
    document.body.appendChild(box);
  }
  return { ask: ask };
})();
