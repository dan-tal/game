// games/feed-game.config.js
//
// Animalele si mancarea lor pentru "Hrănim animalele" — vezi feed-game.js.
// Serverul (server/games/feed.js) trimite doar cheile de mai jos;
// tools/check.js verifica ca fiecare are o intrare aici.
var FeedGameConfig = {
  TAP_GAP_MS: 450,   // doua atingeri mai apropiate de atat = una (degetele mici tremura)

  // name — animalul; to — "da-i ... (cui?)"; many — 1, 2, 3, 4 bucati
  ANIMALS: {
    rabbit: { emoji: '🐰', food: '🥕', name: 'Iepurașul', to: 'iepurașului', many: ['un morcov', 'doi morcovi', 'trei morcovi', 'patru morcovi'] },
    monkey: { emoji: '🐵', food: '🍌', name: 'Maimuța',   to: 'maimuței',    many: ['o banană', 'două banane', 'trei banane', 'patru banane'] },
    dog:    { emoji: '🐶', food: '🦴', name: 'Cățelul',   to: 'cățelului',   many: ['un os', 'două oase', 'trei oase', 'patru oase'] },
    cat:    { emoji: '🐱', food: '🐟', name: 'Pisica',    to: 'pisicii',     many: ['un pește', 'doi pești', 'trei pești', 'patru pești'] },
    mouse:  { emoji: '🐭', food: '🧀', name: 'Șoricelul', to: 'șoricelului', many: ['o bucată de brânză', 'două bucăți de brânză', 'trei bucăți de brânză', 'patru bucăți de brânză'] },
    bear:   { emoji: '🐻', food: '🍯', name: 'Ursulețul', to: 'ursulețului', many: ['un borcan cu miere', 'două borcane cu miere', 'trei borcane cu miere', 'patru borcane cu miere'] },
    horse:  { emoji: '🐴', food: '🍎', name: 'Căluțul',   to: 'căluțului',   many: ['un măr', 'două mere', 'trei mere', 'patru mere'] }
  },

  NUMBERS: ['unu', 'doi', 'trei', 'patru']
};
