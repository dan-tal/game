// scrie-cifre.js — scris liber, fără contur de urmat (pe lângă scrie.js și scrie-jocuri.js):
//   "Scrie ce auzi": vocea spune o cifră (de la 7 ani și numere de două cifre), copilul o scrie.
//   "Socotește și scrie": un calcul, copilul scrie rezultatul de mână, câte o cifră în fiecare căsuță.
// Cifra se recunoaște cu scrie-recunoaste.js. Dacă nu iese de două ori, cifrele corecte apar
// estompate și copilul scrie peste ele (fără steluță). Calculele urcă singure de nivel după 4
// răspunsuri bune la rând, din prima, și coboară după 2 cu ajutor, între limite date de vârstă.
// Fiecare răspuns intră în statistica din panoul de părinți și în misiunea zilei (progress.js).
(function () {
  'use strict';
  var S = window.Scriu, $ = S.$, R = window.ScrieRecunoaste, cifre = S.sets.cifre.data;

  function age() { return window.ChildAge ? ChildAge.effective() : 5; }
  function rnd(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function read(key) { try { return JSON.parse(localStorage.getItem(key) || 'null'); } catch (e) { return null; } }
  function write(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* ignora */ } }

  // cifrele răspunsului, fiecare în căsuța ei (căsuța i = x de la i*100 la i*100+100)
  function place(text) {
    var out = [];
    text.split('').forEach(function (ch, i) {
      cifre[ch].forEach(function (s) { out.push(s.map(function (p) { return [p[0] + i * 100, p[1]]; })); });
    });
    return out;
  }
  // trăsăturile copilului, împărțite pe căsuțe după mijlocul fiecăreia
  function byCell(ink, n) {
    var cells = [];
    for (var i = 0; i < n; i++) cells.push([]);
    ink.forEach(function (s) {
      if (s.length < 2) return;
      var lo = Infinity, hi = -Infinity;
      s.forEach(function (p) { lo = Math.min(lo, p[0]); hi = Math.max(hi, p[0]); });
      var c = Math.max(0, Math.min(n - 1, Math.floor((lo + hi) / 200)));
      cells[c].push(s.map(function (p) { return [p[0] - c * 100, p[1]]; }));
    });
    return cells;
  }
  // a scris cifra dorită? Cu cifrele de ajutor pe foaie e mai îngăduitor (scrie peste ele).
  function fits(rank, want, guided) {
    if (!rank) return false;
    if (guided) return rank.slice(0, 3).some(function (r) { return r.d === want; });
    if (rank[0].score > 1.15) return false; // mâzgăleală
    return rank[0].d === want || (rank[1].d === want && rank[1].score <= rank[0].score * 1.06);
  }

  // ---------- o tablă de scris liber ----------
  // o = { answer: '12', guide: true/false, key: steluța pe zi, skill: categoria din progress.js,
  //       say: ce spune vocea, done: function (dinPrima) {}, next: runda următoare }
  var board = null;
  function start(o) {
    board = { o: o, misses: 0, helped: !!o.guide, over: false, timer: null };
    sheet();
    S.speak(o.say);
  }
  function sheet() {
    var o = board.o;
    S.trace({ data: [], free: true, width: 100 * o.answer.length, cells: o.answer.length, guide: board.helped ? place(o.answer) : null,
      onDown: function () { clearTimeout(board.timer); },
      onLift: lifted });
  }
  function readAll() {
    var o = board.o, cells = byCell(S.ink(), o.answer.length);
    return cells.map(function (c) { return R.digit(c); });
  }
  function right(ranks) {
    var o = board.o;
    return ranks.every(function (r, i) { return fits(r, o.answer.charAt(i), board.helped); });
  }
  // dupa fiecare trasatura: daca e deja bine, gata repede; daca nu, mai asteptam (poate mai scrie)
  function lifted() {
    if (board.over) return;
    clearTimeout(board.timer);
    var ranks = readAll();
    if (ranks.every(Boolean) && right(ranks)) board.timer = setTimeout(judge, 600);
    else board.timer = setTimeout(judge, 3500);
  }
  function judge() {
    if (!board || board.over) return;
    clearTimeout(board.timer);
    var o = board.o, ranks = readAll();
    if (!ranks.some(Boolean)) { S.speak(o.say); return; }
    if (ranks.every(Boolean) && right(ranks)) { win(); return; }
    board.misses++;
    // ce a citit, ca sa stie ce a iesit (si parintele, daca recunoasterea greseste)
    var seen = ranks.map(function (r) { return r && r[0].score <= 1.15 ? r[0].d : '?'; }).join('');
    S.cheer('🤔', seen.indexOf('?') < 0 ? 'Seamănă cu ' + seen : 'Nu am înțeles');
    if (board.misses >= 2 && !board.helped) {
      board.helped = true;
      S.speak('Uite cum se scrie ' + o.answer + '. Scrie peste.');
    } else S.speak('Mai încearcă!');
    var b = board;
    S.later(function () { if (board === b) { $('cheer').classList.remove('on'); sheet(); } }, 1600);
  }
  function win() {
    var o = board.o, clean = !board.helped && board.misses === 0;
    board.over = true;
    S.finish();
    var earned = !board.helped && S.star(o.key);
    var goal = window.Progress && Progress.record(o.skill, clean);
    if (goal && AppConfig.DAILY_GOAL_BONUS_STARS > 0) Credits.add(AppConfig.DAILY_GOAL_BONUS_STARS);
    var up = o.done ? o.done(clean) : ''; // "Nivelul 4!" cand urca
    if (goal) S.cheer('🏆', 'Misiunea zilei! +' + AppConfig.DAILY_GOAL_BONUS_STARS + ' ⭐');
    else if (up) S.cheer('🚀', up + (earned ? ' +1 ⭐' : ''));
    else S.cheer(earned ? '⭐' : '👍', earned ? 'Bravo! +1 ⭐' : 'Bravo!');
    S.speak(goal ? 'Bravo! Ai făcut misiunea zilei!' : up ? 'Bravo! Ai trecut la ' + up.toLowerCase() : 'Bravo! ' + o.answer + '!');
    S.later(o.next, 2400);
  }
  S.press($('check'), function () { if (board && !board.over) judge(); });
  S.press($('help'), function () {
    if (!board || board.over) return;
    board.helped = true;
    sheet();
    S.speak(board.o.answer + '. Scrie peste.');
  });
  window.addEventListener('arcade:pause', function () { if (board) clearTimeout(board.timer); });
  // orice alt ecran (si butonul "inapoi") inchide tabla
  function close() { if (board) clearTimeout(board.timer); board = null; }
  window.addEventListener('popstate', close);
  var oldPanel = S.panel;
  S.panel = function (id) { close(); oldPanel(id); };

  function freeScreen(head) {
    S.panel('trace'); S.tools('free');
    $('strip').hidden = true;
    $('task').hidden = false;
    S.title(head);
  }

  // ---------- Scrie ce auzi ----------
  var bag = [], heard = '';
  function nextNumber() {
    if (age() >= 7 && Math.random() < 0.5) return String(rnd(10, 99));
    if (!bag.length) bag = '0123456789'.split('').sort(function () { return Math.random() - 0.5; });
    return bag.pop();
  }
  S.screens.dictare = function dictare() {
    var n = nextNumber();
    if (n === heard) n = nextNumber();
    heard = n;
    freeScreen('🔊 Scrie ce auzi');
    var say = 'Scrie ' + (n.length > 1 ? 'numărul ' : 'cifra ') + n;
    $('task').innerHTML = '<button type="button" class="say" aria-label="Ascultă din nou">🔊</button><small>Atinge ca să auzi din nou</small>';
    $('task').querySelector('.say').onclick = function () { S.speak(say); };
    // cei mici (2-3 ani) scriu peste cifra estompată
    start({ answer: n, guide: age() <= 3, key: 'd:' + n, skill: 'handdigits', say: say, next: dictare });
  };

  // ---------- Socotește și scrie ----------
  // pics = cu mere desenate; carry = cu trecere peste zece; rezultatele au cel mult 2 cifre
  var LEVELS = [
    { ops: '+', max: 5, pics: true },
    { ops: '+', max: 10, pics: true },
    { ops: '+-', max: 10, pics: true },
    { ops: '+-', max: 10 },
    { ops: '+-', max: 20 },
    { ops: '+-', max: 99 },
    { ops: '+-x', max: 99, carry: true, tables: [2, 5, 10] },
    { ops: '+-x:', max: 99, carry: true, tables: [2, 3, 4, 5, 6, 7, 8, 9, 10] }
  ];
  var START = { 2: 0, 3: 0, 4: 1, 5: 2, 6: 3, 7: 4, 8: 5, 9: 6, 10: 7 };
  var FRUIT = ['🍎', '🍓', '🍐', '⭐', '🐤', '🎈', '🌸', '🍌'];
  var WORD = { '+': 'plus', '-': 'minus', 'x': 'ori', ':': 'împărțit la' };
  var SIGN = { '+': '+', '-': '−', 'x': '×', ':': ':' };

  // nivelul se tine minte pe dispozitiv; daca s-a schimbat varsta copilului, o ia de la capat
  function state() {
    var a = age(), st = read('scrieCalcul');
    if (!st || st.age !== a) st = { age: a, lvl: START[a], run: 0, helps: 0 };
    return st;
  }
  function limits(a) { var s = START[a]; return [Math.max(0, s - 1), Math.min(LEVELS.length - 1, s + 2)]; }

  function question(L) {
    var op = L.ops.charAt(rnd(0, L.ops.length - 1)), a, b, r;
    if (op === 'x') { a = L.tables[rnd(0, L.tables.length - 1)]; b = rnd(1, a === 10 ? 9 : 10); r = a * b; }
    else if (op === ':') { b = L.tables[rnd(0, L.tables.length - 1)]; r = rnd(1, b === 10 ? 9 : 10); a = b * r; }
    else if (L.max <= 20) {
      var lo = L.max > 10 ? 3 : 1;
      do { a = rnd(lo, L.max); } while (op === '+' && L.max - a < 1);
      b = rnd(1, op === '+' ? L.max - a : a);
      r = op === '+' ? a + b : a - b;
    } else {
      // pana la 99: fara trecere peste zece la nivelul 6, cu trecere apoi
      do {
        a = rnd(10, 89); b = rnd(2, op === '+' ? 99 - a : a - 1);
        r = op === '+' ? a + b : a - b;
        var crosses = op === '+' ? a % 10 + b % 10 >= 10 : a % 10 < b % 10;
      } while ((!L.carry && crosses) || r > 99);
    }
    return { a: a, b: b, op: op, r: r };
  }
  function pics(q) {
    var f = FRUIT[rnd(0, FRUIT.length - 1)], rep = function (n, t) { return new Array(n + 1).join(t); };
    if (q.op === '+') return '<i>' + rep(q.a, f) + '</i><em>+</em><i>' + rep(q.b, f) + '</i>';
    return '<i>' + rep(q.a - q.b, f) + rep(q.b, '<s>' + f + '</s>') + '</i>';
  }

  var last = '';
  S.screens.calcul = function calcul() {
    var st = state(), L = LEVELS[st.lvl], q, text;
    do { q = question(L); text = q.a + SIGN[q.op] + q.b; } while (text === last);
    last = text;
    freeScreen('🧮 Socotește · nivelul ' + (st.lvl + 1));
    $('task').innerHTML = '<div class="q">' + q.a + ' ' + SIGN[q.op] + ' ' + q.b + ' = <b>?</b></div>' + (L.pics ? '<div class="pics">' + pics(q) + '</div>' : '');
    start({
      answer: String(q.r), key: 'c:' + text, skill: 'handmath', say: 'Cât fac ' + q.a + ' ' + WORD[q.op] + ' ' + q.b + '?', next: calcul,
      done: function (clean) {
        var s = state(), lim = limits(s.age), msg = '';
        if (clean) {
          s.run++; s.helps = 0;
          if (s.run >= 4 && s.lvl < lim[1]) { s.lvl++; s.run = 0; msg = 'Nivelul ' + (s.lvl + 1) + '!'; }
        } else if (board.helped) {
          s.run = 0; s.helps++;
          if (s.helps >= 2 && s.lvl > lim[0]) { s.lvl--; s.helps = 0; }
        } else s.run = 0;
        write('scrieCalcul', s);
        return msg;
      }
    });
  };

  // pentru teste: tabla de acum
  window.ScrieCifreDebug = function () { return board && { answer: board.o.answer, helped: board.helped, misses: board.misses, over: board.over }; };
})();
