// games/feed-game.js
//
// "Hrănim animalele" — joc de echipa in doi, pe doua telefoane, pentru copii
// de ~3 si ~5 ani. Animalul flamand e pe un telefon, mancarea pe celalalt:
// unul o trimite, celalalt atinge mancarea sosita ca sa-l hraneasca, apoi
// schimba rolurile. La 8 animale hranite, petrecere pe ambele telefoane.
// Regulile sunt in server/games/feed.js, conexiunea in online-room.js.
//
// Telefoanele stau in aceeasi camera, deci la un moment dat vorbeste doar
// unul: cel care da mancarea spune ce are de facut, cel care primeste vorbeste
// cand soseste mancarea. Punctul de intrare public e window.FeedGame.
(function () {
  'use strict';

  var C = FeedGameConfig;
  var canvas = document.getElementById('game');
  var ctx = canvas.getContext('2d');

  var stageEl = document.getElementById('stage');
  var heartsEl = document.getElementById('hearts');
  var scoreEl = document.getElementById('score');
  var timers = GameShared.createTimers();

  // ---------- DOM ----------
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    return e;
  }
  function button(cls, html) {
    var b = el('button', cls);
    b.type = 'button';
    if (html) b.innerHTML = html;
    return b;
  }

  var zoneEl = el('div', 'duelOnlineZone feedZone');
  zoneEl.style.display = 'none';

  // alegerea "cine tine telefonul"
  var pickEl = el('div', 'feedPick');
  var pickTitleEl = el('p', 'feedWhere', 'Cine ține telefonul ăsta?');
  var smallBtn = button('feedWho', '<span class="emoji">🐣</span>Cel mic<small>3 ani</small>');
  var bigBtn = button('feedWho feedWhoBig', '<span class="emoji">🦁</span>Cel mare<small>5 ani</small>');
  smallBtn.setAttribute('data-level', '1');
  bigBtn.setAttribute('data-level', '2');
  [pickTitleEl, smallBtn, bigBtn].forEach(function (c) { pickEl.appendChild(c); });

  // jocul
  var playEl = el('div', 'feedPlay');
  var rowEl = el('div', 'feedRow');
  var whereEl = el('p', 'feedWhere');
  var wishEl = el('div', 'feedWish');
  var animalEl = button('feedAnimal');
  var choicesEl = el('div', 'feedChoices');
  var plateEl = el('div', 'feedPlate');
  [rowEl, whereEl, wishEl, animalEl, choicesEl, plateEl].forEach(function (c) { playEl.appendChild(c); });

  // petrecerea de la final
  var partyEl = el('div', 'feedParty');
  var partyTitleEl = el('p', 'feedWhere', '🎉 Bravo, echipă! 🎉');
  var partyRowEl = el('div', 'feedFriends');
  var againBtn = button('bigStartBtn', 'Încă o dată 🔁');
  [partyTitleEl, partyRowEl, againBtn].forEach(function (c) { partyEl.appendChild(c); });

  [pickEl, playEl, partyEl].forEach(function (c) { zoneEl.appendChild(c); });
  stageEl.appendChild(zoneEl);

  var state = { phase: 'off', level: 0, giver: 0, animal: null, need: 0, sent: 0, tapped: 0, hint: false, lastTap: 0 };

  function animal() { return C.ANIMALS[state.animal]; }
  function giving() { return state.giver === room.playerNum(); }
  function repeat(str, n) { var out = ''; for (var i = 0; i < n; i++) out += str; return out; }

  // o atingere "tremurata" (doua la rand) numara o singura data
  function freshTap() {
    var now = Date.now();
    if (now - state.lastTap < C.TAP_GAP_MS) return false;
    state.lastTap = now;
    return true;
  }

  // porneste din nou o animatie CSS pe un element
  function play(node, cls) {
    node.classList.remove(cls);
    void node.offsetWidth;
    node.classList.add(cls);
  }

  function show(section) {
    [pickEl, playEl, partyEl].forEach(function (c) { c.style.display = c === section ? '' : 'none'; });
  }

  // ---------- Cine tine telefonul ----------
  function showPick() {
    state.phase = 'pick';
    state.level = 0;
    smallBtn.disabled = bigBtn.disabled = false;
    smallBtn.classList.remove('selected');
    bigBtn.classList.remove('selected');
    pickTitleEl.textContent = 'Cine ține telefonul ăsta?';
    show(pickEl);
    // vorbeste un singur telefon
    if (room.playerNum() === 1) Exercises.speak('Cine ține telefonul ăsta? Cel mic, sau cel mare?');
  }

  function pickLevel(level, btn) {
    if (state.phase !== 'pick' || state.level) return;
    state.level = level;
    smallBtn.disabled = bigBtn.disabled = true;
    btn.classList.add('selected');
    pickTitleEl.textContent = 'Așteptăm celălalt telefon...';
    GameShared.sfxGood();
    room.send({ type: 'level', value: level });
  }
  smallBtn.addEventListener('click', function () { pickLevel(1, smallBtn); });
  bigBtn.addEventListener('click', function () { pickLevel(2, bigBtn); });

  // ---------- O runda ----------
  function renderRow(fed, total) {
    rowEl.innerHTML = '';
    for (var i = 0; i < total; i++) {
      var slot = el('span', 'feedSlot', fed[i] ? C.ANIMALS[fed[i]].emoji : '');
      if (fed[i]) slot.classList.add('full');
      rowEl.appendChild(slot);
    }
    scoreEl.textContent = '💚 ' + fed.length + '/' + total;
  }

  // ce vrea animalul: cel care primeste vede mancarea; cel mare care da vede
  // doar CATE (trebuie sa stie singur ce mananca animalul)
  function renderWish(hint) {
    wishEl.innerHTML = '';
    var a = animal();
    if (!giving()) wishEl.appendChild(el('span', 'feedWishFood', repeat(a.food, state.need)));
    else if (state.level === 1) wishEl.appendChild(el('span', 'feedWishFood', a.food));
    else {
      wishEl.appendChild(el('b', 'feedNum', String(state.need)));
      var dots = el('span', 'feedDots');
      for (var i = 0; i < state.need; i++) dots.appendChild(el('i', i < state.sent ? 'on' : ''));
      wishEl.appendChild(dots);
      wishEl.appendChild(el('span', 'feedWishFood', hint ? a.food : '❓'));
    }
  }

  function speakTask() {
    var a = animal();
    if (!giving()) Exercises.speak(a.name + ': mi-e foame! Vreau ' + a.many[state.need - 1] + '!');
    else if (state.level === 1) Exercises.speak('Dă-i ' + a.to + ' ' + a.many[0] + '!');
    else Exercises.speak(a.name + ' vrea ' + C.NUMBERS[state.need - 1] + '. Ce mănâncă ' + a.name.toLowerCase() + '?');
  }

  function startRound(msg) {
    state.phase = 'play';
    state.giver = msg.giver;
    state.animal = msg.animal;
    state.need = msg.need;
    state.sent = 0;
    state.tapped = 0;
    state.hint = false;
    show(playEl);
    renderRow(msg.fed, msg.total);
    animalEl.textContent = animal().emoji;
    animalEl.className = 'feedAnimal';
    animalEl.setAttribute('aria-label', animal().name);
    whereEl.textContent = giving() ? '📤 Trimite-i mâncare!' : 'Mi-e foame! 🙏';
    playEl.classList.toggle('giving', giving());
    renderWish(false);
    choicesEl.innerHTML = '';
    choicesEl.classList.remove('sentAll');
    plateEl.innerHTML = '';
    if (giving()) {
      msg.options.forEach(function (key) {
        var b = button('feedFood');
        b.textContent = C.ANIMALS[key].food;
        b.setAttribute('data-food', key);
        b.setAttribute('aria-label', C.ANIMALS[key].many[0]);
        b.addEventListener('click', function () { give(key, b); });
        choicesEl.appendChild(b);
      });
      speakTask();
    }
  }

  function give(key, btn) {
    if (state.phase !== 'play' || btn.disabled) return;
    if (key !== state.animal) {
      GameShared.sfxBad();
      play(btn, 'shake');
      state.hint = true;
      renderWish(true);
      Exercises.speak('Nu, mai încearcă! Ce mănâncă ' + animal().name.toLowerCase() + '?');
      return;
    }
    // nu trimitem mai mult decat a cerut animalul
    if (state.tapped >= state.need || !freshTap()) return;
    state.tapped += 1;
    if (state.tapped >= state.need) choicesEl.classList.add('sentAll');
    room.send({ type: 'give', food: key });
  }

  // mancarea zboara de pe telefonul care da...
  function flyUp(btn) {
    var ghost = el('span', 'feedFly', animal().food);
    var r = btn.getBoundingClientRect(), z = zoneEl.getBoundingClientRect();
    ghost.style.left = (r.left - z.left + r.width / 2) + 'px';
    ghost.style.top = (r.top - z.top + r.height / 2) + 'px';
    zoneEl.appendChild(ghost);
    timers.set(function () { ghost.remove(); }, 700);
  }

  // ...si cade pe farfuria celuilalt
  function addToPlate() {
    var b = button('feedBite');
    b.textContent = animal().food;
    b.setAttribute('aria-label', 'Dă-i să mănânce');
    b.addEventListener('click', function () {
      if (state.phase !== 'play' || b.disabled || !freshTap()) return;
      b.disabled = true;
      room.send({ type: 'eat' });
    });
    plateEl.appendChild(b);
  }

  function onPiece(msg) {
    state.sent = msg.sent;
    GameShared.sfxGood();
    if (giving()) {
      var right = choicesEl.querySelector('[data-food="' + state.animal + '"]');
      if (right) flyUp(right);
      renderWish(state.hint);
      if (state.level === 2) Exercises.speak(C.NUMBERS[msg.sent - 1]);
      if (msg.sent >= state.need) {
        choicesEl.classList.add('sentAll');
        whereEl.textContent = 'Ai trimis! Acum mănâncă 😋';
      }
    } else {
      addToPlate();
      whereEl.textContent = 'Atinge mâncarea! 👇';
      // abia dupa ultima bucata, cu o mica pauza: celalalt telefon inca numara
      if (msg.sent >= state.need) timers.set(function () {
        if (state.phase === 'play' && plateEl.querySelector('.feedBite:not(:disabled)')) Exercises.speak('A venit mâncarea! Apasă pe ea!');
      }, 900);
    }
  }

  function onBite() {
    var first = plateEl.querySelector('.feedBite:disabled') || plateEl.querySelector('.feedBite');
    if (first) first.remove();
    play(animalEl, 'chomp');
    Exercises.beep(520, 0.1, 'square');
  }

  function onHappy(msg) {
    state.phase = 'happy';
    renderRow(msg.fed, msg.total);
    wishEl.innerHTML = '';
    wishEl.appendChild(el('span', 'feedWishFood', '❤️'));
    choicesEl.innerHTML = '';
    plateEl.innerHTML = '';
    animalEl.classList.add('happy');
    whereEl.textContent = 'Mmm! Mulțumesc! 😊';
    GameShared.sfxLevelUp();
    if (!giving()) Exercises.speak('Mmm, ce bun! Mulțumesc!');
  }

  function onParty(msg) {
    state.phase = 'party';
    show(partyEl);
    partyRowEl.innerHTML = '';
    msg.fed.forEach(function (key, i) {
      var friend = el('span', 'feedFriend', C.ANIMALS[key].emoji);
      friend.style.animationDelay = (i * 0.12) + 's';
      partyRowEl.appendChild(friend);
    });
    againBtn.disabled = false;
    GameShared.sfxLevelUp();
    Credits.add(AppConfig.CREDIT_PER_EXERCISE);
    if (room.playerNum() === 1) Exercises.speak('Bravo, echipă! Ați hrănit toate animalele!');
  }

  againBtn.addEventListener('click', function () {
    if (state.phase !== 'party') return;
    againBtn.disabled = true;
    room.send({ type: 'again' });
  });

  // animalul flamand isi repeta dorinta cand e atins
  animalEl.addEventListener('click', function () {
    if (state.phase !== 'play' || !freshTap()) return;
    play(animalEl, 'chomp');
    speakTask();
  });

  function onMessage(msg) {
    room.hideLobby();
    zoneEl.style.display = '';
    stageEl.classList.add('playing');
    if (msg.type === 'pick') showPick();
    else if (msg.type === 'round') startRound(msg);
    else if (msg.type === 'piece') onPiece(msg);
    else if (msg.type === 'bite') onBite();
    else if (msg.type === 'happy') onHappy(msg);
    else if (msg.type === 'party') onParty(msg);
  }

  function hideZone() {
    timers.clearAll();
    state.phase = 'off';
    zoneEl.style.display = 'none';
    stageEl.classList.remove('playing');
  }

  var room = OnlineRoom.create({
    game: 'feed',
    title: 'Hrănim animalele 🥕',
    digits: true,
    codeLength: 4,
    onMessage: onMessage,
    onEnd: hideZone
  });

  function draw() {
    ctx.fillStyle = '#b3e5fc';
    ctx.fillRect(0, 0, GameShared.W, GameShared.H);
    ctx.fillStyle = '#c5e1a5';
    ctx.fillRect(0, GameShared.H * 0.62, GameShared.W, GameShared.H * 0.38);
    if (Debug.isOn()) {
      Debug.render(GameShared.debugLines(['GAME STATE (feed-game):'].concat(room.debugLines()).concat([
        '  phase: ' + state.phase, '  giver: ' + state.giver + ' animal: ' + state.animal + ' ' + state.sent + '/' + state.need, '']), gameLoop.fps()));
    }
  }
  var gameLoop = GameShared.createLoop({ draw: draw, interval: 200 });

  // ---------- Intrare publica ----------
  function begin() {
    state.phase = 'off';
    state.level = 0;
    heartsEl.textContent = '';
    scoreEl.textContent = '💚';
    gameLoop.start();
  }

  window.FeedGame = {
    activate: function () { begin(); room.activate(); },
    // apelat din shell.js cand pagina se deschide cu ?room=COD&game=feed
    activateAsJoiner: function (code) { begin(); room.activateAsJoiner(code); },
    deactivate: function () {
      gameLoop.stop();
      room.deactivate();
      hideZone();
    }
  };
})();
