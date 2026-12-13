// server/games/feed.js
//
// "Hrănim animalele" (games/feed-game.js): joc de ECHIPA pentru doi copii mici
// (ex: 3 si 5 ani), fiecare pe telefonul lui. Animalul flamand e pe un
// telefon, mancarea pe celalalt: unul o trimite, celalalt i-o da sa manance,
// apoi schimba rolurile. Nu exista castigator, timp sau penalizari.
//
// Fiecare telefon spune intai cine il tine (level 1 = cel mic, 2 = cel mare).
// Cel mic alege din 2 mancaruri si trimite una; cel mare alege din 4 si
// numara 1-4 bucati. Serverul trimite doar chei de animale; imaginile si
// vorbele sunt in games/feed-game.config.js.
'use strict';

var crypto = require('crypto');

var ANIMALS = ['rabbit', 'monkey', 'dog', 'cat', 'mouse', 'bear', 'horse'];
var ROUNDS = 8;                    // cate 4 randuri de fiecare
var CHOICES = { 1: 2, 2: 4 };      // cate mancaruri vede cel care da
var MAX_PIECES = 4;                // cat are de numarat cel mare
var NEXT_MS = 2600;                // cat sta animalul fericit pe ecran

function shuffle(list) {
  for (var i = list.length - 1; i > 0; i--) {
    var j = crypto.randomInt(i + 1);
    var t = list[i]; list[i] = list[j]; list[j] = t;
  }
  return list;
}

function other(num) { return num === 1 ? 2 : 1; }

// animalele vin pe rand dintr-un "sac" amestecat, ca sa nu se repete la rand
function nextAnimal(s) {
  if (!s.bag.length) {
    s.bag = shuffle(ANIMALS.slice());
    if (s.bag[s.bag.length - 1] === s.animal) s.bag.unshift(s.bag.pop());
  }
  return s.bag.pop();
}

function startRound(room, g) {
  var s = room.state;
  var giver = s.fed.length % 2 === 0 ? s.first : other(s.first);
  var level = s.levels[giver];
  s.animal = nextAnimal(s);
  s.giver = giver;
  s.need = 1;
  if (level === 2) {
    do { s.need = 1 + crypto.randomInt(MAX_PIECES); } while (s.need === s.lastNeed);
    s.lastNeed = s.need;
  }
  s.sent = 0;
  s.eaten = 0;
  s.phase = 'play';
  var options = shuffle(ANIMALS.filter(function (a) { return a !== s.animal; })).slice(0, CHOICES[level] - 1);
  options.push(s.animal);
  g.broadcast({ type: 'round', giver: giver, animal: s.animal, need: s.need, options: shuffle(options), fed: s.fed, total: ROUNDS });
}

function newGame(room, g) {
  var s = room.state;
  s.fed = [];
  s.bag = [];
  s.animal = null;
  s.lastNeed = 0;
  // incepe cel mare, ca cel mic sa vada intai cum se face
  s.first = s.levels[1] < s.levels[2] ? 2 : 1;
  startRound(room, g);
}

module.exports = {
  key: 'feed',
  // cod de 4 cifre: se tasteaza pe tastatura mare
  codeAlphabet: '0123456789',
  codeLength: 4,

  start: function (room, g) {
    room.state.levels = { 1: 0, 2: 0 };
    room.state.phase = 'pick';
    g.broadcast({ type: 'pick' });
  },

  message: function (room, num, msg, g) {
    var s = room.state;

    if (msg.type === 'level') {
      if (s.phase !== 'pick' || s.levels[num] || (msg.value !== 1 && msg.value !== 2)) return;
      s.levels[num] = msg.value;
      if (s.levels[1] && s.levels[2]) newGame(room, g);
      return;
    }

    if (msg.type === 'give') {
      // mancarea gresita e oprita deja de telefon; aici doar nu o numaram
      if (s.phase !== 'play' || num !== s.giver || msg.food !== s.animal || s.sent >= s.need) return;
      s.sent += 1;
      g.broadcast({ type: 'piece', sent: s.sent });
      return;
    }

    if (msg.type === 'eat') {
      if (s.phase !== 'play' || num === s.giver || s.eaten >= s.sent) return;
      s.eaten += 1;
      g.broadcast({ type: 'bite', eaten: s.eaten });
      if (s.eaten < s.need) return;
      s.phase = 'done';
      s.fed.push(s.animal);
      g.broadcast({ type: 'happy', fed: s.fed, total: ROUNDS });
      g.later(function () {
        if (s.fed.length >= ROUNDS) {
          s.phase = 'party';
          g.broadcast({ type: 'party', fed: s.fed });
        } else startRound(room, g);
      }, NEXT_MS);
      return;
    }

    if (msg.type === 'again' && s.phase === 'party') newGame(room, g);
  },

  // folosit de tools/check.js si tools/test-server.js
  ANIMALS: ANIMALS,
  ROUNDS: ROUNDS
};
