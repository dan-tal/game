// scrie-recunoaste.js — recunoaște o cifră scrisă liber cu degetul (fără contur de urmat).
// Algoritmul "$P" (nor de puncte): trăsăturile devin 32 de puncte, aduse la aceeași mărime și
// centrate, apoi se caută modelul cel mai apropiat. Nu contează ordinea sau sensul trăsăturilor,
// deci un 0 scris invers sau un 5 cu bara pusă prima se recunosc la fel. Modelele sunt cifrele din
// scrie.js plus felurile obișnuite în care le scriu copiii (4 deschis, 7 fără bară, 1 cu steag),
// fiecare și puțin înclinat, mai lat sau mai îngust.
// ScrieRecunoaste.digit(trasaturi) -> [{ d: '7', score }, ...] (cel mai bun primul)
(function (root) {
  'use strict';
  var N = 32;

  function line() { return Array.prototype.slice.call(arguments); }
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

  // cifre între y=15 și y=125, ca în scrie.js
  var BASE = {
    '0': [[arc(50, 70, 33, 55, -90, -450)], [arc(50, 70, 24, 55, -90, -450)]],
    '1': [[line([52, 15], [52, 125])], [line([30, 45], [56, 15], [56, 125])], [line([30, 45], [56, 15], [56, 125]), line([32, 125], [80, 125])]],
    '2': [[join(arc(50, 43, 27, 28, -160, 20), line([23, 125], [80, 125]))],
      [join(arc(50, 43, 27, 28, -170, 0), line([24, 125], [82, 125]))]],
    '3': [[join(arc(47, 42, 26, 27, -150, 90), arc(47, 97, 30, 28, -90, 150))],
      [join(line([24, 15], [76, 15], [44, 62]), arc(46, 95, 30, 31, -80, 150))]],
    '4': [[line([60, 15], [18, 90], [84, 90]), line([64, 50], [64, 125])],
      [line([26, 15], [22, 84], [84, 84]), line([66, 30], [66, 125])],
      [line([26, 15], [22, 84], [66, 84]), line([66, 15], [66, 125])]],
    '5': [[join(line([33, 15], [28, 65]), arc(48, 91, 32, 34, -130, 150)), line([33, 15], [76, 15])],
      [join(line([76, 15], [33, 15], [28, 65]), arc(48, 91, 32, 34, -130, 150))]],
    '6': [[join(curve([70, 18], [24, 36], [22, 94]), arc(50, 94, 28, 31, 180, -180))],
      [join(curve([66, 15], [30, 50], [24, 96]), arc(50, 96, 26, 29, 180, -180))]],
    '7': [[line([22, 15], [78, 15], [40, 125]), line([34, 70], [72, 70])], [line([22, 15], [78, 15], [44, 125])]],
    '8': [[join(arc(50, 42, 24, 27, -90, -270), arc(50, 97, 28, 28, -90, 270), arc(50, 42, 24, 27, 90, -90))],
      [arc(50, 42, 22, 27, -90, -450), arc(50, 97, 28, 28, -90, -450)]],
    '9': [[join(arc(49, 45, 27, 30, 0, -360), line([76, 45], [76, 92]), curve([76, 92], [73, 127], [34, 123]))],
      [join(arc(49, 45, 27, 30, 0, -360), line([76, 45], [76, 125]))],
      [arc(49, 45, 27, 30, 0, -360), line([76, 45], [72, 125])]]
  };

  // ---------- $P ----------
  function pathLength(pts) {
    var d = 0;
    for (var i = 1; i < pts.length; i++) if (pts[i].id === pts[i - 1].id) d += Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y);
    return d;
  }
  function resample(pts, n) {
    var I = pathLength(pts) / (n - 1), D = 0, out = [{ x: pts[0].x, y: pts[0].y, id: pts[0].id }];
    pts = pts.slice();
    for (var i = 1; i < pts.length; i++) {
      if (pts[i].id !== pts[i - 1].id) continue;
      var d = Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y);
      if (D + d >= I && d > 0) {
        var t = (I - D) / d, q = { x: pts[i - 1].x + t * (pts[i].x - pts[i - 1].x), y: pts[i - 1].y + t * (pts[i].y - pts[i - 1].y), id: pts[i].id };
        out.push(q); pts.splice(i, 0, q); D = 0;
      } else D += d;
    }
    while (out.length < n) { var l = pts[pts.length - 1]; out.push({ x: l.x, y: l.y, id: l.id }); }
    return out.slice(0, n);
  }
  function normalize(pts) {
    var minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    pts.forEach(function (p) { minX = Math.min(minX, p.x); maxX = Math.max(maxX, p.x); minY = Math.min(minY, p.y); maxY = Math.max(maxY, p.y); });
    var size = Math.max(maxX - minX, maxY - minY) || 1, cx = 0, cy = 0;
    pts = pts.map(function (p) { return { x: (p.x - minX) / size, y: (p.y - minY) / size, id: p.id }; });
    pts.forEach(function (p) { cx += p.x; cy += p.y; });
    cx /= pts.length; cy /= pts.length;
    return pts.map(function (p) { return { x: p.x - cx, y: p.y - cy, id: p.id }; });
  }
  function cloud(strokes) {
    var pts = [];
    strokes.forEach(function (s, id) { s.forEach(function (p) { pts.push({ x: p[0], y: p[1], id: id }); }); });
    return normalize(resample(pts, N));
  }
  function cloudDistance(a, b, start) {
    var matched = new Array(N), sum = 0, i = start;
    do {
      var index = -1, min = Infinity;
      for (var j = 0; j < N; j++) {
        if (matched[j]) continue;
        var d = (a[i].x - b[j].x) * (a[i].x - b[j].x) + (a[i].y - b[j].y) * (a[i].y - b[j].y);
        if (d < min) { min = d; index = j; }
      }
      matched[index] = true;
      sum += (1 - ((i - start + N) % N) / N) * Math.sqrt(min);
      i = (i + 1) % N;
    } while (i !== start);
    return sum;
  }
  function match(a, b) {
    var step = Math.floor(Math.pow(N, 0.5)), min = Infinity;
    for (var i = 0; i < N; i += step) min = Math.min(min, cloudDistance(a, b, i), cloudDistance(b, a, i));
    return min;
  }

  // fiecare model: drept, înclinat (cum scriu copiii, mai ales spre dreapta), mai îngust, mai lat
  var TEMPLATES = [];
  Object.keys(BASE).forEach(function (d) {
    BASE[d].forEach(function (strokes) {
      [-0.15, 0, 0.2, 0.4].forEach(function (slant) {
        [0.75, 1, 1.25].forEach(function (wide) {
          if (d === '1' && wide !== 1) return; // un 1 lățit nu mai seamănă cu nimic
          TEMPLATES.push({ d: d, cloud: cloud(strokes.map(function (s) {
            return s.map(function (p) { return [50 + (p[0] - 50) * wide + (70 - p[1]) * slant, p[1]]; });
          })) });
        });
      });
    });
  });

  function inkLength(strokes) {
    var len = 0;
    strokes.forEach(function (s) { for (var i = 1; i < s.length; i++) len += Math.hypot(s[i][0] - s[i - 1][0], s[i][1] - s[i - 1][1]); });
    return len;
  }

  // trasaturi = [[[x, y], ...], ...]; null daca e prea putina cerneala (o atingere)
  function digit(strokes) {
    strokes = strokes.filter(function (s) { return s.length > 1; });
    if (!strokes.length || inkLength(strokes) < 20) return null;
    var c = cloud(strokes), best = {};
    TEMPLATES.forEach(function (t) {
      var s = match(c, t.cloud);
      if (!(t.d in best) || s < best[t.d]) best[t.d] = s;
    });
    return Object.keys(best).map(function (d) { return { d: d, score: best[d] }; }).sort(function (a, b) { return a.score - b.score; });
  }

  var api = { digit: digit, BASE: BASE };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.ScrieRecunoaste = api;
})(this);
