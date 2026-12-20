// Meniul de jos al sectiunii Colorat: <script src="nav.js" data-active="planse"> (planse | invata | scrie)
// Aceleasi butoane ca in aplicatia principala (index.html); aspectul e in ../menu.css.
// Cu "Doar scriere de mână" pornit de parinte (../lock.js) raman doar Scrie si rotita pentru parinti.
(function () {
  var me = document.currentScript, active = me && me.getAttribute('data-active');
  var items = [
    ['/', '🎮', 'Jocuri', 'jocuri'], ['/#doi', '👫', 'În doi', 'doi'], ['index.html#planse', '🎨', 'Colorează', 'planse'], ['index.html#cauta', '🔍', 'Caută', 'cauta'],
    ['invata.html', '🧒', 'Învață', 'invata'], ['scrie.html', '✍️', 'Scrie', 'scrie'], ['/admin.html', '⚙️', 'Părinți', 'parinti']
  ];
  if (window.WritingLock && WritingLock.on) items = items.filter(function (i) { return i[3] === 'scrie' || i[3] === 'parinti'; });
  ['../menu.css', 'nav.css'].forEach(function (href) {
    var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = href; document.head.appendChild(l);
  });
  var nav = document.createElement('nav'); nav.id = 'bottomNav'; nav.setAttribute('aria-label', 'Meniu');
  nav.innerHTML = items.map(function (i) {
    return '<a href="' + i[0] + '" data-k="' + i[3] + '" aria-label="' + i[2] + '"' + (i[3] === active ? ' class="on" aria-current="page"' : '') + '><span class="ic">' + i[1] + '</span><span class="lb">' + i[2] + '</span></a>';
  }).join('');
  document.body.appendChild(nav);
})();
