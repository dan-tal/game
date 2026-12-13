// scrie-jocuri.js — pe langa semne (scrie.js): "Numele meu" si cuvinte scrise litera cu litera,
// "Numără și scrie" si "Primul sunet". Numele copilului ramane doar pe telefon (localStorage).
(function () {
  'use strict';
  var S = window.Scriu, $ = S.$;
  var mari = S.sets.litere.data, mici = S.sets.mici.data, mana = S.sets.manamari.data, manaMic = S.sets.manamici.data, cifre = S.sets.cifre.data;

  function read(key, fallback) { try { return localStorage.getItem(key) || fallback; } catch (e) { return fallback; } }
  function write(key, value) { try { localStorage.setItem(key, value); } catch (e) { /* ignora */ } }
  function pick(list, not) { var v; do { v = list[Math.floor(Math.random() * list.length)]; } while (list.length > 1 && v === not); return v; }

  // ---------- numele si cuvintele ----------
  var WORDS = [['mama', '👩'], ['tata', '👨'], ['casă', '🏠'], ['soare', '☀️'], ['măr', '🍎'], ['urs', '🐻'], ['leu', '🦁'], ['cal', '🐴'],
    ['lună', '🌙'], ['pisică', '🐱'], ['floare', '🌸'], ['apă', '💧']];
  var style = read('scrieStil', 'mari');
  var name = clean(read('scrieNume', ''));

  // doar litere pe care stim sa le desenam; ş/ţ cu sedila devin ș/ț
  function clean(text) {
    text = String(text).replace(/ş/g, 'ș').replace(/ţ/g, 'ț').replace(/Ş/g, 'Ș').replace(/Ţ/g, 'Ț');
    var out = '';
    for (var i = 0; i < text.length && out.length < 12; i++) {
      var c = text.charAt(i);
      if (mari[c.toUpperCase()] || ((c === ' ' || c === '-') && out && !/[ -]$/.test(out))) out += c;
    }
    return out.replace(/[ -]+$/, '');
  }
  function shown(word, isName) {
    if (style === 'mari') return word.toUpperCase();
    return isName ? word.replace(/(^|[ -])(.)/g, function (m, a, b) { return a + b.toUpperCase(); }) : word;
  }
  // ce se pune pe foaie pentru o litera, in stilul ales
  function glyph(ch) {
    var capital = ch !== ch.toLowerCase(), up = ch.toUpperCase(), low = ch.toLowerCase();
    if (style === 'mana') return { data: capital ? mana[up] : manaMic[low], lined: true, thin: true };
    if (style === 'mari') return { data: mari[up] };
    if (!capital) return { data: mici[low], lined: true };
    // majuscula de tipar langa litere mici: micsorata, ca sa stea pe aceeasi linie (112)
    return { data: mari[up].map(function (s) { return s.map(function (p) { return [50 + (p[0] - 50) * 0.86, 26 + (p[1] - 30) * 0.86]; }); }), lined: true };
  }

  S.screens.words = function () {
    S.panel('words');
    S.title('📝 Cuvinte');
    $('nameform').hidden = true;
    Array.prototype.forEach.call($('styles').children, function (b) {
      b.classList.toggle('on', b.dataset.s === style);
      b.setAttribute('aria-pressed', b.dataset.s === style);
    });
    var tiles = name
      ? '<button type="button" class="tile" data-w="nume"><i>🧒</i>' + shown(name, true) + (S.done['w:@nume'] ? '<small>⭐</small>' : '') + '</button>'
      : '<button type="button" class="tile" data-w="pune"><i>➕</i>Numele meu<small>cu un părinte</small></button>';
    tiles += WORDS.map(function (w, i) {
      return '<button type="button" class="tile" data-w="' + i + '"><i>' + w[1] + '</i>' + shown(w[0]) + (S.done['w:' + w[0]] ? '<small>⭐</small>' : '') + '</button>';
    }).join('');
    $('wordlist').innerHTML = tiles;
    $('rename').hidden = !name;
  };
  $('styles').onclick = function (e) {
    var b = e.target.closest('button'); if (!b) return;
    style = b.dataset.s; write('scrieStil', style);
    S.screens.words();
  };
  function askName() {
    ParentGate.ask(function () {
      $('nameform').hidden = false;
      $('nameinput').value = name;
      $('nameinput').focus();
    });
  }
  $('rename').onclick = askName;
  $('nameform').onsubmit = function (e) {
    e.preventDefault();
    name = clean($('nameinput').value);
    write('scrieNume', name);
    $('nameinput').blur();
    delete S.done['w:@nume'];
    S.screens.words();
  };
  $('wordlist').onclick = function (e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.dataset.w === 'pune') askName();
    else S.go({ s: 'word', w: b.dataset.w });
  };

  var word = '', isName = false, at = 0;
  // literele cuvantului (fara spatii si cratime), cu forma in care se scriu
  function letters() { return shown(word, isName).replace(/[ -]/g, '').split(''); }

  function strip() {
    var n = 0;
    $('strip').innerHTML = shown(word, isName).split('').map(function (ch) {
      if (ch === ' ' || ch === '-') return '<span class="gap"></span>';
      var g = glyph(ch), cls = n < at ? ' ok' : n === at ? ' now' : '';
      n++;
      return '<span class="l' + cls + '" role="img" aria-label="' + ch + '">' + S.svgFor(g.data, g.lined, g.thin ? 8 : 11, '#4e342e') + '</span>';
    }).join('');
  }
  function letter() {
    var all = letters(), g = glyph(all[at]);
    strip();
    g.onDone = function () {
      if (at < all.length - 1) {
        S.cheer('👍', '');
        S.later(function () { at++; letter(); }, 900);
        return;
      }
      at++; strip(); at--;
      var earned = S.star('w:' + (isName ? '@nume' : word));
      S.cheer('⭐', earned ? 'Bravo! +1 ⭐' : 'Bravo!');
      S.speak('Bravo! Ai scris ' + word + '!');
      S.later(function () { history.back(); }, 3200);
    };
    S.trace(g);
    S.speak(all[at].toLowerCase());
  }
  S.screens.word = function (st) {
    isName = st.w === 'nume';
    word = isName ? name : WORDS[+st.w][0];
    if (!word) { S.screens.words(); return; }
    at = 0;
    S.panel('trace'); S.tools(false);
    $('strip').hidden = false;
    S.title(isName ? '🧒 Numele meu' : WORDS[+st.w][1] + ' ' + shown(word));
    strip(); // banda ia din inaltime, deci inainte de a masura foaia
    letter();
    S.speak(word);
  };

  // ---------- numara si scrie ----------
  var THINGS = ['🍓', '🍎', '⭐', '🐤', '🐟', '🌸', '🎈', '🚗', '🐞'];
  var NUMBERS = ['zero', 'unu', 'doi', 'trei', 'patru', 'cinci', 'șase', 'șapte', 'opt', 'nouă'];
  var rounds = 0, total = 0, counted = 0, thing = '';

  function round() {
    var max = Math.min(9, 5 + rounds), numbers = [];
    for (var i = 1; i <= max; i++) numbers.push(i);
    total = pick(numbers, total);
    thing = pick(THINGS, thing);
    counted = 0;
    S.panel('count');
    S.title('🍓 Numără');
    $('things').innerHTML = new Array(total + 1).join('<button type="button">' + thing + '</button>');
    S.speak('Numără!');
  }
  function writeNumber() {
    S.panel('trace'); S.tools(false);
    $('strip').hidden = false;
    $('strip').textContent = new Array(total + 1).join(thing);
    S.title('Scrie ' + total);
    S.trace({
      data: cifre[String(total)],
      onDone: function () {
        var earned = S.star('n:' + total);
        rounds++;
        S.cheer('⭐', earned ? 'Bravo! +1 ⭐' : 'Bravo!');
        S.speak('Bravo! ' + NUMBERS[total] + '!');
        S.later(round, 2400);
      }
    });
    S.speak('Scrie ' + NUMBERS[total]);
  }
  S.screens.count = round;
  $('things').onclick = function (e) {
    var b = e.target.closest('button'); if (!b || b.classList.contains('on')) return;
    b.classList.add('on');
    b.insertAdjacentHTML('beforeend', '<b>' + (++counted) + '</b>');
    S.speak(NUMBERS[counted]);
    if (counted === total) S.later(writeNumber, 1100);
  };

  // ---------- primul sunet ----------
  // fara ce/ci/ge/gi/che/ghi: acolo sunetul nu e cel al literei
  var SOUNDS = [['măr', '🍎'], ['casă', '🏠'], ['soare', '☀️'], ['pisică', '🐱'], ['urs', '🐻'], ['floare', '🌸'], ['pește', '🐟'], ['mașină', '🚗'],
    ['minge', '⚽'], ['elefant', '🐘'], ['banană', '🍌'], ['albină', '🐝'], ['avion', '✈️'], ['leu', '🦁'], ['lună', '🌙'], ['broască', '🐸'],
    ['vulpe', '🦊'], ['cal', '🐴'], ['vacă', '🐮'], ['șoarece', '🐭'], ['zebră', '🦓'], ['roșie', '🍅'], ['balon', '🎈'], ['ou', '🥚'],
    ['iepure', '🐰'], ['rață', '🦆'], ['șarpe', '🐍'], ['struguri', '🍇'], ['pară', '🍐'], ['lup', '🐺'], ['fluture', '🦋'], ['tren', '🚂'],
    ['tigru', '🐯'], ['înghețată', '🍦'], ['tort', '🎂'], ['morcov', '🥕'], ['ureche', '👂'], ['găină', '🐔']];
  var POOL = ['A', 'B', 'C', 'E', 'F', 'G', 'I', 'L', 'M', 'O', 'P', 'R', 'S', 'Ș', 'T', 'U', 'V', 'Z', 'Î'];
  var ALIKE = { S: 'Ș', 'Ș': 'S', I: 'Î', 'Î': 'I' }; // prea asemanatoare ca sa stea impreuna
  var quiz = null, firstTry = true, solved = false;

  function question() { S.speak('Cu ce sunet începe: ' + quiz[0] + '?'); }
  function ask() {
    quiz = pick(SOUNDS, quiz);
    firstTry = true; solved = false;
    var right = quiz[0].charAt(0).toUpperCase(), choices = [right];
    while (choices.length < 3) {
      var c = pick(POOL);
      if (choices.indexOf(c) < 0 && choices.every(function (x) { return ALIKE[x] !== c; })) choices.push(c);
    }
    choices.sort(function () { return Math.random() - 0.5; });
    S.panel('sound');
    S.title('👂 Primul sunet');
    $('pic').textContent = quiz[1];
    $('word').textContent = '_' + quiz[0].slice(1).toUpperCase();
    $('choices').innerHTML = choices.map(function (x) { return '<button type="button">' + x + '</button>'; }).join('');
    question();
  }
  S.screens.sound = ask;
  $('pic').onclick = question;
  $('choices').onclick = function (e) {
    var b = e.target.closest('button'); if (!b || solved) return;
    if (b.textContent !== quiz[0].charAt(0).toUpperCase()) {
      firstTry = false;
      b.classList.add('no'); b.disabled = true;
      S.speak('Mai încearcă. ' + quiz[0]);
      return;
    }
    solved = true;
    b.classList.add('on');
    var earned = firstTry && S.star('s:' + quiz[0]); // steaua doar din prima, altfel se ghiceste
    $('word').textContent = quiz[0].toUpperCase() + (earned ? ' ⭐' : '');
    S.speak(quiz[0] + '! Bravo!');
    S.later(ask, 2200);
  };

  S.boot();
})();
