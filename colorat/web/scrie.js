// scrie.js — "Scriu cu degetul": copilul trece cu degetul prin conturul unei linii, cifre sau
// litere, ca și cu pixul. Fiecare semn e o listă de trăsături (in ordinea în care se scriu),
// iar o trăsătură e un șir de puncte într-o cutie de 100 x 150.
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };

  // ---------- forme de bază ----------
  function line() { return Array.prototype.slice.call(arguments); }
  // arc de elipsă; unghiuri în grade, 0 = dreapta, 90 = jos; de la a0 spre a1
  function arc(cx, cy, rx, ry, a0, a1) {
    var out = [], n = Math.max(2, Math.ceil(Math.abs(a1 - a0) / 10));
    for (var i = 0; i <= n; i++) {
      var a = (a0 + (a1 - a0) * i / n) * Math.PI / 180;
      out.push([cx + rx * Math.cos(a), cy + ry * Math.sin(a)]);
    }
    return out;
  }
  function curve(p0, p1, p2) {
    var out = [];
    for (var i = 0; i <= 16; i++) {
      var t = i / 16, u = 1 - t;
      out.push([u * u * p0[0] + 2 * u * t * p1[0] + t * t * p2[0], u * u * p0[1] + 2 * u * t * p1[1] + t * t * p2[1]]);
    }
    return out;
  }
  function join() { return Array.prototype.concat.apply([], arguments); }

  // cifrele și literele sunt desenate între y=15 și y=125, apoi strânse între top și bottom;
  // literele cu semne se strâng mai tare, ca semnul (căciulă, virguliță) să nu se lipească
  function fit(strokes, top, bottom) {
    top = top || 30; bottom = bottom || 130;
    return strokes.map(function (s) { return s.map(function (p) { return [p[0], top + (p[1] - 15) * (bottom - top) / 110]; }); });
  }

  var down = function (x) { return line([x, 15], [x, 125]); };
  var oval = function () { return arc(50, 70, 33, 55, -90, -450); };

  var DIGITS = {
    '0': [oval()],
    '1': [line([30, 45], [56, 15], [56, 125])],
    '2': [join(arc(50, 43, 27, 28, -160, 20), line([23, 125], [80, 125]))],
    '3': [join(arc(47, 42, 26, 27, -150, 90), arc(47, 97, 30, 28, -90, 150))],
    '4': [line([60, 15], [18, 90], [84, 90]), line([64, 50], [64, 125])],
    '5': [join(line([33, 15], [28, 65]), arc(48, 91, 32, 34, -130, 150)), line([33, 15], [76, 15])],
    '6': [join(curve([70, 18], [24, 36], [22, 94]), arc(50, 94, 28, 31, 180, -180))],
    '7': [line([22, 15], [78, 15], [40, 125]), line([34, 70], [72, 70])],
    '8': [join(arc(50, 42, 24, 27, -90, -270), arc(50, 97, 28, 28, -90, 270), arc(50, 42, 24, 27, 90, -90))],
    '9': [join(arc(49, 45, 27, 30, 0, -360), line([76, 45], [76, 92]), curve([76, 92], [73, 127], [34, 123]))]
  };

  var P = [down(28), join(line([28, 15], [50, 15]), arc(50, 43, 26, 28, -90, 90), line([28, 71]))];
  var S = [join(arc(50, 43, 26, 28, -35, -270), arc(50, 98, 27, 27, -90, 150))];
  var T = [line([20, 15], [80, 15]), down(50)];
  var A = [line([50, 15], [20, 125]), line([50, 15], [80, 125]), line([31, 85], [69, 85])];
  var breve = curve([33, 10], [50, 32], [67, 10]);
  var hat = line([35, 24], [50, 11], [65, 24]);
  var comma = line([52, 136], [46, 146]);
  var above = function (base, extra) { return fit(base, 42, 130).concat([extra]); };
  var below = function (base, extra) { return fit(base, 30, 114).concat([extra]); };

  var LETTERS = {
    'A': fit(A), 'Ă': above(A, breve), 'Â': above(A, hat),
    'B': fit([down(28), join(line([28, 15], [50, 15]), arc(50, 41, 24, 26, -90, 90), line([28, 67])),
      join(line([28, 67], [52, 67]), arc(52, 96, 27, 29, -90, 90), line([28, 125]))]),
    'C': fit([arc(55, 70, 34, 55, -40, -320)]),
    'D': fit([down(28), join(line([28, 15], [42, 15]), arc(42, 70, 38, 55, -90, 90), line([28, 125]))]),
    'E': fit([down(28), line([28, 15], [76, 15]), line([28, 70], [68, 70]), line([28, 125], [76, 125])]),
    'F': fit([down(28), line([28, 15], [76, 15]), line([28, 70], [66, 70])]),
    'G': fit([join(arc(52, 70, 34, 55, -40, -360), line([56, 70]))]),
    'H': fit([down(26), down(74), line([26, 70], [74, 70])]),
    'I': fit([down(50)]),
    'Î': above([down(50)], hat),
    'J': fit([join(line([66, 15], [66, 95]), arc(46, 95, 20, 30, 0, 150))]),
    'K': fit([down(30), line([76, 15], [30, 76]), line([46, 62], [78, 125])]),
    'L': fit([line([32, 15], [32, 125], [78, 125])]),
    'M': fit([down(18), line([18, 15], [50, 80], [82, 15]), down(82)]),
    'N': fit([down(24), line([24, 15], [76, 125]), down(76)]),
    'O': fit([oval()]),
    'P': fit(P),
    'Q': fit([oval(), line([58, 98], [86, 128])]),
    'R': fit(P.concat([line([48, 71], [78, 125])])),
    'S': fit(S), 'Ș': below(S, comma),
    'T': fit(T), 'Ț': below(T, comma),
    'U': fit([join(line([24, 15]), arc(50, 93, 26, 32, 180, 0), line([76, 15]))]),
    'V': fit([line([20, 15], [50, 125], [80, 15])]),
    'W': fit([line([10, 15], [30, 125], [50, 45], [70, 125], [90, 15])]),
    'X': fit([line([22, 15], [78, 125]), line([78, 15], [22, 125])]),
    'Y': fit([line([22, 15], [50, 70]), line([78, 15], [50, 70], [50, 125])]),
    'Z': fit([line([22, 15], [78, 15], [22, 125], [78, 125])])
  };

  // literele mici de tipar, direct in cutie: varful literelor inalte la 22, corpul intre
  // 62 si 112 (liniile de caiet), coada pana la 145
  var vline = function (x, from, to) { return line([x, from], [x, to]); };
  var bowl = function (cx) { return arc(cx, 87, 24, 25, -35, -395); };     // a, d, g, q
  var belly = function (cx) { return arc(cx, 87, 24, 25, 180, 540); };     // b, p
  var arch = function (x1, x2, y, ry) { return join(arc((x1 + x2) / 2, y, (x2 - x1) / 2, ry, 180, 360), line([x2, 112])); };
  var sa = [bowl(46), vline(70, 62, 112)];
  var sm = [join(arc(50, 74.5, 20, 12.5, -30, -270), arc(50, 99.5, 20, 12.5, -90, 150))];
  var tm = [join(vline(46, 32, 98), arc(60, 98, 14, 14, 180, 90)), line([30, 62], [66, 62])];
  var tittle = function (x) { return line([x, 38], [x, 40]); };
  var breveMic = curve([29, 30], [46, 48], [63, 30]);
  var commaMic = line([53, 132], [47, 144]);
  var SMALL = {
    'a': sa,
    'ă': sa.concat([breveMic]),
    'â': sa.concat([line([31, 40], [46, 26], [61, 40])]),
    'b': [vline(28, 22, 112), belly(52)],
    'c': [arc(52, 87, 25, 25, -45, -315)],
    'd': [bowl(46), vline(70, 22, 112)],
    'e': [join(line([26, 87], [74, 87]), arc(50, 87, 24, 25, 0, -315))],
    'f': [join(arc(56, 40, 18, 18, -30, -180), line([38, 112])), line([22, 64], [62, 64])],
    'g': [bowl(46), join(vline(70, 62, 130), arc(50, 130, 20, 15, 0, 150))],
    'h': [vline(28, 22, 112), arch(28, 72, 87, 25)],
    'i': [vline(50, 62, 112), tittle(50)],
    'î': [vline(50, 62, 112), line([35, 40], [50, 26], [65, 40])],
    'j': [join(vline(58, 62, 130), arc(40, 130, 18, 15, 0, 150)), tittle(58)],
    'k': [vline(30, 22, 112), line([68, 62], [32, 90]), line([45, 81], [72, 112])],
    'l': [vline(50, 22, 112)],
    'm': [vline(16, 62, 112), arch(16, 50, 80, 18), arch(50, 84, 80, 18)],
    'n': [vline(28, 62, 112), arch(28, 72, 84, 22)],
    'o': [arc(50, 87, 25, 25, -90, -450)],
    'p': [vline(28, 62, 145), belly(52)],
    'q': [bowl(46), vline(70, 62, 145)],
    'r': [vline(34, 62, 112), arc(56, 84, 22, 22, 180, 305)],
    's': sm,
    'ș': sm.concat([commaMic]),
    't': tm,
    'ț': tm.concat([commaMic]),
    'u': [join(line([28, 62]), arc(49, 91, 21, 21, 180, 0), line([70, 62])), vline(70, 62, 112)],
    'v': [line([26, 62], [50, 112], [74, 62])],
    'w': [line([14, 62], [32, 112], [50, 70], [68, 112], [86, 62])],
    'x': [line([28, 62], [72, 112]), line([72, 62], [28, 112])],
    'y': [line([28, 62], [50, 112]), line([72, 62], [38, 145])],
    'z': [line([28, 62], [72, 62], [28, 112], [72, 112])]
  };

  var wave = [];
  for (var i = 0; i <= 48; i++) wave.push([10 + i * 80 / 48, 80 - 22 * Math.sin(i / 48 * Math.PI * 4)]);
  var spiral = [];
  for (var j = 0; j <= 80; j++) {
    var a = j / 80 * Math.PI * 3, r = 10 + 34 * j / 80;
    spiral.push([50 + r * Math.cos(a), 80 + r * Math.sin(a)]);
  }
  var LINES = {
    'Culcată': [line([10, 80], [90, 80])],
    'În picioare': [line([50, 30], [50, 130])],
    'Aplecată': [line([18, 125], [82, 35])],
    'Zigzag': [line([10, 105], [30, 55], [50, 105], [70, 55], [90, 105])],
    'Valuri': [wave],
    'Cerc': [arc(50, 80, 38, 38, -90, -450)],
    'Pătrat': [line([18, 48], [18, 112], [82, 112], [82, 48], [18, 48])],
    'Triunghi': [line([50, 40], [14, 118], [86, 118], [50, 40])],
    'Melc': [spiral]
  };

  var SETS = {
    linii: { title: '〰️ Linii', data: LINES, keys: Object.keys(LINES), name: function (k) { return k; } },
    cifre: { title: '1️⃣ Cifre', data: DIGITS, keys: '0123456789'.split(''), name: function (k) { return 'Cifra ' + k; } },
    litere: { title: '🔠 Litere mari', data: LETTERS, keys: 'AĂÂBCDEFGHIÎJKLMNOPQRSȘTȚUVWXYZ'.split(''), name: function (k) { return 'Litera ' + k; } },
    mici: { title: '🔡 Litere mici', data: SMALL, keys: 'aăâbcdefghiîjklmnopqrsștțuvwxyz'.split(''), name: function (k) { return 'Litera mică ' + k; }, lined: true },
    manamari: { title: '🖋️ De mână, mari', data: window.ScrieMana.mari, keys: 'AĂÂBCDEFGHIÎJKLMNOPQRSȘTȚUVWXYZ'.split(''), name: function (k) { return 'Litera mare de mână, ' + k; }, short: function (k) { return '🖋️ Litera ' + k; }, lined: true, thin: true },
    manamici: { title: '✍️ De mână, mici', data: window.ScrieMana.mici, keys: 'aăâbcdefghiîjklmnopqrsștțuvwxyz'.split(''), name: function (k) { return 'Litera mică de mână, ' + k; }, short: function (k) { return '✍️ Litera ' + k; }, lined: true, thin: true }
  };

  // puncte dese, la distanță egală, de-a lungul trăsăturii: pe ele trebuie să treacă degetul
  function resample(stroke, step) {
    var out = [stroke[0]];
    for (var i = 1; i < stroke.length; i++) {
      var a = stroke[i - 1], b = stroke[i], d = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.ceil(d / step));
      for (var k = 1; k <= n; k++) out.push([a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n]);
    }
    return out;
  }

  // ---------- ce a scris deja ----------
  var done = {};
  try { done = JSON.parse(localStorage.getItem('scrie') || '{}'); } catch (e) { done = {}; }
  function save() { try { localStorage.setItem('scrie', JSON.stringify(done)); } catch (e) { /* ignora */ } }
  Credits.init(null);
  // o stea pe zi pentru fiecare lucru facut: altfel o linie dreapta repetata ar umple puscula
  function star(key) {
    var today = new Date().toDateString(), earned = done[key] !== today;
    done[key] = today; save();
    if (earned) Credits.add(1);
    return earned;
  }

  // ---------- voce (respectă butonul de sunet din aplicație) ----------
  function speak(text) {
    var muted = false;
    try { muted = localStorage.getItem('arcadeMuted') === '1'; } catch (e) { /* ignora */ }
    if (muted || !window.speechSynthesis || document.body.classList.contains('playtime-locked')) return;
    try {
      var u = new SpeechSynthesisUtterance(text);
      u.lang = 'ro-RO'; u.rate = 0.8;
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(u);
    } catch (e) { /* fara voce */ }
  }

  // ---------- ecranele ----------
  // Fiecare ecran are o stare in istoric ({s: nume, ...}), ca butonul "inapoi" al telefonului sa
  // mearga. Ecranele in plus (cuvinte, numarat, sunete) se inscriu din scrie-jocuri.js.
  var screens = {}, view = 'cats';
  var PANELS = ['list', 'trace', 'words', 'count', 'sound'];

  function title(text) { $('title').textContent = text; }
  function panel(id) {
    PANELS.forEach(function (p) { $(p).hidden = p !== id; });
    $('task').hidden = true; // enuntul de deasupra foii: doar la scrisul liber (scrie-cifre.js)
  }
  function svgFor(strokes, lined, width, color) {
    var d = strokes.map(function (s) { return 'M' + s.map(function (p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join('L'); }).join('');
    return '<svg viewBox="' + (lined ? '0 14 100 140' : '0 10 100 140') + '" aria-hidden="true"><path d="' + d + '" fill="none" stroke="' + color +
      '" stroke-width="' + width + '" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  }
  function tileFor(set, k) {
    var star = done[set.id + k] ? '<small>⭐</small>' : '';
    if (set.id !== 'linii' && !set.lined) return k + star;
    var svg = svgFor(set.data[k], set.lined, set.thin ? 7 : set.lined ? 10 : 7, set.lined ? '#4e342e' : '#ff6f00');
    return svg + (set.lined ? '' : k) + star;
  }
  function setOf(id) { var set = SETS[id]; set.id = id; return set; }

  // "doar scriere de mână" din panoul de parinti (lock.js): fara "Inapoi" spre restul aplicatiei,
  // iar cu "Cifre și calcule" doar tile-urile cu cifre
  var lock = window.WritingLock || { on: false };
  var DIGIT_TILES = ['cifre', 'dictare', 'calcul', 'count'];
  if (lock.on && lock.focus !== 'tot') {
    Array.prototype.forEach.call($('cats').children, function (b) {
      b.hidden = DIGIT_TILES.indexOf(b.dataset.c || b.dataset.go) < 0;
    });
  }

  screens.cats = function () {
    panel('list'); $('cats').hidden = false; $('glyphs').hidden = true;
    title('✏️ Scriu și învăț');
    $('up').hidden = lock.on;
    Array.prototype.forEach.call($('cats').querySelectorAll('[data-c]'), function (b) {
      var s = SETS[b.dataset.c];
      var n = s.keys.filter(function (k) { return done[b.dataset.c + k]; }).length;
      b.querySelector('small').textContent = n + '/' + s.keys.length + ' ⭐';
    });
  };
  screens.glyphs = function (st) {
    var set = setOf(st.c);
    panel('list'); $('cats').hidden = true; $('glyphs').hidden = false;
    title(set.title);
    $('glyphs').classList.toggle('lines', set.id === 'linii');
    $('glyphs').innerHTML = set.keys.map(function (k, n) { return '<button type="button" class="tile" data-n="' + n + '" aria-label="' + set.name(k) + '">' + tileFor(set, k) + '</button>'; }).join('');
  };
  screens.trace = function (st) {
    var set = setOf(st.c), k = set.keys[st.n];
    panel('trace'); tools(true);
    $('strip').hidden = true;
    title((set.short || set.name)(k));
    trace({
      data: set.data[k], lined: set.lined, thin: set.thin,
      onDone: function () {
        var earned = star(set.id + k);
        cheer('⭐', earned ? 'Bravo! +1 ⭐' : 'Bravo!');
        speak('Bravo! ' + set.name(k));
        later(function () { move(1); }, 2400);
      }
    });
    speak(set.name(k));
  };

  function show(st) { view = st.s; $('up').hidden = false; screens[st.s](st); }
  function go(st) { history.pushState(st, ''); show(st); }
  function move(step) { // semnul urmator / dinainte, in aceeasi categorie
    var st = history.state, n = SETS[st.c].keys.length;
    var next = { s: 'trace', c: st.c, n: (st.n + step + n) % n };
    history.replaceState(next, '');
    stop(); show(next);
  }
  $('cats').onclick = function (e) {
    var b = e.target.closest('button'); if (!b) return;
    go(b.dataset.go ? { s: b.dataset.go } : { s: 'glyphs', c: b.dataset.c });
  };
  $('glyphs').onclick = function (e) {
    var b = e.target.closest('button'); if (!b) return;
    go({ s: 'trace', c: history.state.c, n: +b.dataset.n });
  };
  press($('up'), function () { if (view === 'cats') location.href = 'invata.html'; else history.back(); });
  window.addEventListener('popstate', function (e) { stop(); show(e.state || { s: 'cats' }); });

  // ---------- scrisul ----------
  // "job" = ce e acum pe foaie: { data: trăsături, lined, thin, onDone }
  var cv = $('cv'), ctx = cv.getContext('2d');
  var scale = 1, ox = 0, oy = 0;
  var job = null, strokes = [], current = 0, reached = 0, ink = [], drawing = false, last = null, complete = false;
  var demo = null, demoFrame = 0, timer = null;
  var TOL = 12; // cât de aproape de linie trebuie să fie degetul (în unități din cutia de 100 lățime)

  function layout() {
    var r = $('paper').getBoundingClientRect(), dpr = Math.min(2, window.devicePixelRatio || 1);
    cv.width = Math.round(r.width * dpr); cv.height = Math.round(r.height * dpr);
    var w = (job && job.width) || 100; // scrisul liber are o casuta de 100 pentru fiecare cifra
    scale = Math.min(cv.width / (w + 12), cv.height / 162);
    ox = (cv.width - w * scale) / 2;
    oy = (cv.height - 150 * scale) / 2 - 3 * scale; // cutia e 0..150
    draw();
  }

  function path(pts) {
    ctx.beginPath();
    pts.forEach(function (p, i) { ctx[i ? 'lineTo' : 'moveTo'](ox + p[0] * scale, oy + p[1] * scale); });
  }
  function paint(pts, width, color, dash) {
    ctx.lineWidth = width * scale; ctx.strokeStyle = color; ctx.setLineDash(dash ? [2 * scale, 4 * scale] : []);
    path(pts); ctx.stroke();
  }
  function dot(p, radius, color, label) {
    ctx.fillStyle = color;
    ctx.beginPath(); ctx.arc(ox + p[0] * scale, oy + p[1] * scale, radius * scale, 0, Math.PI * 2); ctx.fill();
    if (!label) return;
    ctx.fillStyle = '#fff'; ctx.font = 'bold ' + radius * 1.3 * scale + 'px Verdana,sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(label, ox + p[0] * scale, oy + p[1] * scale + 0.4 * scale);
  }
  function arrow(pts) {
    var i = Math.min(pts.length - 1, 3), a = pts[0], b = pts[i], ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
    var x = ox + (a[0] + 11 * Math.cos(ang)) * scale, y = oy + (a[1] + 11 * Math.sin(ang)) * scale;
    ctx.fillStyle = '#2e9e55';
    ctx.beginPath();
    ctx.moveTo(x + 6 * scale * Math.cos(ang), y + 6 * scale * Math.sin(ang));
    ctx.lineTo(x + 4 * scale * Math.cos(ang + 2.4), y + 4 * scale * Math.sin(ang + 2.4));
    ctx.lineTo(x + 4 * scale * Math.cos(ang - 2.4), y + 4 * scale * Math.sin(ang - 2.4));
    ctx.fill();
  }

  function draw() {
    if (!job) return;
    ctx.clearRect(0, 0, cv.width, cv.height);
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    if (job.lined) { // liniile de caiet
      ctx.lineWidth = 1.2 * scale; ctx.strokeStyle = '#b3dcff'; ctx.setLineDash([]);
      [62, 112].forEach(function (y) {
        ctx.beginPath(); ctx.moveTo(0, oy + y * scale); ctx.lineTo(cv.width, oy + y * scale); ctx.stroke();
      });
    }
    if (job.free) { drawFree(); return; }
    // conturul: bandă închisă la culoare, apoi interiorul alb peste. Literele de mână au bucle,
    // deci banda e mai subțire, ca buclele să rămână deschise
    var thin = job.thin;
    strokes.forEach(function (s) { paint(s, thin ? 12 : 19, '#8d7b6a'); });
    strokes.forEach(function (s) { paint(s, thin ? 9.4 : 15.5, '#fff'); });
    strokes.forEach(function (s, i) {
      if (complete || i < current) paint(s, thin ? 7 : 11, '#a5d6a7'); // trăsătură terminată
      else paint(s, 1.2, i === current ? '#ff8a50' : '#cfc4b8', true);  // linia punctată de urmat
    });
    ink.forEach(function (s) { paint(s.length > 1 ? s : [s[0], s[0]], thin ? 4 : 6, '#1e63d6'); });
    if (!complete && strokes[current]) {
      var s = strokes[current], from = s[Math.min(reached, s.length - 1)];
      if (reached === 0) { if (s.length > 2) arrow(s); dot(s[0], thin ? 5 : 6.5, '#2e9e55', String(current + 1)); }
      else {
        // la buclele se încrucișează: săgeata arată încotro continuă
        if (thin && s.length - reached > 3) arrow(s.slice(reached - 1));
        dot(from, 3.5, '#2e9e55');
      }
    }
    if (demo) dot(demo, 7, 'rgba(255,111,0,0.9)');
    ctx.setLineDash([]);
  }

  // scrisul liber: căsuțe (una pe cifră), eventual cifrele de ajutor estompate, și cerneala
  function drawFree() {
    ctx.setLineDash([]);
    for (var c = 0; c < job.cells; c++) {
      var x = ox + (c * 100 + 7) * scale, y = oy + 18 * scale, w = 86 * scale, h = 124 * scale, r = 12 * scale;
      ctx.lineWidth = 2 * scale; ctx.strokeStyle = '#ffd27a'; ctx.fillStyle = '#fffaf0';
      ctx.beginPath();
      ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
      ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
      ctx.fill(); ctx.stroke();
    }
    if (job.guide) {
      job.guide.forEach(function (s) { paint(s, 15, '#efe6da'); });
      job.guide.forEach(function (s) { paint(s, 1.4, '#c9b8a6', true); });
    }
    ink.forEach(function (s) { paint(s.length > 1 ? s : [s[0], s[0]], 6, complete ? '#2e9e55' : '#1e63d6'); });
    ctx.setLineDash([]);
  }

  function reset() {
    current = 0; reached = 0; ink = []; drawing = false; complete = false;
    $('cheer').classList.remove('on');
  }
  // un singur ceas pentru "treci mai departe": orice schimbare de ecran il opreste
  function later(fn, ms) { clearTimeout(timer); timer = setTimeout(fn, ms); }
  function stop() {
    clearTimeout(timer);
    cancelAnimationFrame(demoFrame); demo = null;
    if (window.speechSynthesis) window.speechSynthesis.cancel();
  }
  function cheer(icon, text) {
    $('cheer').querySelector('span').textContent = icon;
    $('cheer').querySelector('small').textContent = text;
    $('cheer').querySelector('small').hidden = !text;
    $('cheer').classList.add('on');
  }
  // pune pe foaie un semn nou (ecranul #trace trebuie sa fie deja vizibil)
  function trace(next) {
    cancelAnimationFrame(demoFrame); demo = null;
    reset();
    job = next;
    strokes = next.data.map(function (s) { return resample(s, next.thin ? 3 : 4); });
    layout();
  }
  // sagetile ◀ ▶ doar cand se scrie semn cu semn (true); 'free' = scris liber: Șterge, Ajutor, Gata
  function tools(all) {
    var free = all === 'free';
    $('prev').hidden = $('next').hidden = all !== true;
    $('show').hidden = free;
    $('help').hidden = $('check').hidden = !free;
    $('tools').classList.toggle('two', all === false);
    $('tools').classList.toggle('three', free);
  }

  // degetul a ajuns în punctul q: înaintează pe trăsătura curentă (poate sări cel mult 2 puncte)
  function advance(q) {
    if (complete) return;
    var s = strokes[current];
    var moved = true;
    while (moved && reached < s.length) {
      moved = false;
      for (var k = Math.min(s.length - 1, reached + 2); k >= reached; k--) {
        if (Math.hypot(q[0] - s[k][0], q[1] - s[k][1]) <= (job.thin ? 10 : TOL)) { reached = k + 1; moved = true; break; }
      }
    }
    if (reached >= s.length) {
      current++; reached = 0;
      if (current >= strokes.length) {
        complete = true; // cerneala continua pana ridica degetul
        job.onDone();
      }
    }
  }

  function toBox(e) {
    var r = cv.getBoundingClientRect(), k = cv.width / r.width;
    return [((e.clientX - r.left) * k - ox) / scale, ((e.clientY - r.top) * k - oy) / scale];
  }
  cv.addEventListener('pointerdown', function (e) {
    if (complete) return;
    e.preventDefault();
    cancelAnimationFrame(demoFrame); demo = null;
    try { cv.setPointerCapture(e.pointerId); } catch (err) { /* ignora */ }
    drawing = e.pointerId; last = toBox(e); ink.push([last]);
    if (job.free) { if (job.onDown) job.onDown(); } else advance(last);
    draw();
  });
  cv.addEventListener('pointermove', function (e) {
    if (drawing === false || drawing !== e.pointerId) return;
    var p = toBox(e), d = Math.hypot(p[0] - last[0], p[1] - last[1]), n = Math.max(1, Math.ceil(d / 2));
    if (!job.free) for (var i = 1; i <= n; i++) advance([last[0] + (p[0] - last[0]) * i / n, last[1] + (p[1] - last[1]) * i / n]);
    ink[ink.length - 1].push(p); last = p; draw();
  });
  function lift(e) {
    if (drawing !== e.pointerId) return;
    drawing = false;
    if (job.free && job.onLift) job.onLift();
  }
  cv.addEventListener('pointerup', lift);
  cv.addEventListener('pointercancel', lift);

  // butoanele de sub foaie: la ridicarea degetului. Imediat dupa desenat, browserul poate inghiti
  // "click"-ul, iar copilul ar apasa degeaba. click cu detail 0 = activare din tastatura
  function press(el, fn) {
    el.addEventListener('pointerup', function (e) { if (e.button === 0) fn(); });
    el.addEventListener('click', function (e) { if (e.detail === 0) fn(); });
  }

  // "Arată-mi": un punct portocaliu parcurge trăsăturile, în ordine
  press($('show'), function () {
    cancelAnimationFrame(demoFrame);
    var all = [];
    strokes.forEach(function (s) { all = all.concat(s); for (var i = 0; i < 12; i++) all.push(s[s.length - 1]); });
    var began = null;
    demoFrame = requestAnimationFrame(function step(t) {
      if (began === null) began = t;
      var i = Math.floor((t - began) / 28);
      demo = i < all.length ? all[i] : null;
      draw();
      if (demo) demoFrame = requestAnimationFrame(step);
    });
  });
  press($('clear'), function () { stop(); reset(); draw(); });
  press($('prev'), function () { move(-1); });
  press($('next'), function () { move(1); });
  window.addEventListener('resize', function () { if (!$('trace').hidden) layout(); });
  window.addEventListener('arcade:pause', stop);

  // pentru teste: trăsăturile semnului curent, in pixeli de ecran
  window.ScrieDebug = function () {
    var r = cv.getBoundingClientRect(), k = cv.width / r.width;
    return strokes.map(function (s) { return s.map(function (p) { return [r.left + (ox + p[0] * scale) / k, r.top + (oy + p[1] * scale) / k]; }); });
  };

  // ce folosesc celelalte ecrane (scrie-jocuri.js)
  window.Scriu = {
    $: $, screens: screens, sets: SETS, done: done, go: go, show: show, panel: panel, title: title, svgFor: svgFor,
    trace: trace, tools: tools, cheer: cheer, later: later, stop: stop, speak: speak, star: star, press: press,
    // scrisul liber (scrie-cifre.js): ce a scris copilul, șterge foaia, "gata, a reușit"
    ink: function () { return ink; },
    wipe: function () { reset(); draw(); },
    finish: function () { complete = true; drawing = false; draw(); },
    boot: function () {
      var direct = { '#cuvinte': 'words', '#numara': 'count', '#sunet': 'sound', '#dictare': 'dictare', '#calcul': 'calcul' }[location.hash];
      history.replaceState({ s: 'cats' }, '', location.pathname);
      show({ s: 'cats' });
      if (direct) go({ s: direct });
    }
  };
})();
