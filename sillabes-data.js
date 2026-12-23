// SEPARACIÓ DE SÍL·LABES (23-12-2026, ella): el MODEL de Gramàtica (com Colors ho va ser de Vocabulari). Carpeta «Accentuació», Nivell 5.
// Paraules útils i sense cap dubte de separació (fora els casos amb dues maneres de separar, com «his-tò-ri-a» / «his-tò-ria», i els -ió, -ia…).
// s = síl·labes separades amb «-»; e = dibuix (icona del mòbil). Per revisar per ella.
window.SIL = [
  {s: 'pa', e: '🍞'}, {s: 'sol', e: '☀️'}, {s: 'mar', e: '🌊'}, {s: 'gat', e: '🐱'}, {s: 'gos', e: '🐶'}, {s: 'tren', e: '🚆'}, {s: 'llet', e: '🥛'}, {s: 'peix', e: '🐟'}, {s: 'ou', e: '🥚'},
  {s: 'ca-sa', e: '🏠'}, {s: 'po-ma', e: '🍎'}, {s: 'pe-ra', e: '🍐'}, {s: 'llu-na', e: '🌕'}, {s: 'lli-bre', e: '📖'}, {s: 'por-ta', e: '🚪'}, {s: 'cot-xe', e: '🚗'}, {s: 'ter-ra', e: '🌍'}, {s: 'plat-ja', e: '🏖️'}, {s: 'ce-ba', e: '🧅'},
  {s: 'ca-mi-sa', e: '👕'}, {s: 'pi-lo-ta', e: '⚽'}, {s: 'ca-di-ra', e: '🪑'}, {s: 'es-co-la', e: '🏫'}, {s: 'ta-ron-ja', e: '🍊'}, {s: 'fi-nes-tra', e: '🪟'}, {s: 'pa-ta-ta', e: '🥔'}, {s: 'sa-ba-ta', e: '👞'}, {s: 'to-mà-quet', e: '🍅'}, {s: 'gui-tar-ra', e: '🎸'}, {s: 'es-qui-rol', e: '🐿️'}, {s: 'e-le-fant', e: '🐘'}, {s: 'hos-pi-tal', e: '🏥'}, {s: 'car-gol', e: '🐌'} /* 23-12-2026: abans «ca-ra-col» (forma castellana, no és catalana) */, {s: 'mun-ta-nya', e: '⛰️'}, {s: 'te-lè-fon', e: '📞'},
  {s: 'or-di-na-dor', e: '💻'}, {s: 'bi-ci-cle-ta', e: '🚲'}, {s: 'pa-pa-llo-na', e: '🦋'}
];

// LA REGLA (el cofre): passos curts, cada un amb exemples. «v» = el que diu la veu.
window.SIL_REGLA = [
  {t: 'Una síl·laba és<br> un cop de veu.', ex: ['pa', 'ca-sa', 'ca-mi-sa'], v: 'Una síl·laba és un cop de veu. Pa. Casa. Camisa.'},
  {t: 'Cada síl·laba<br> té una vocal.', ex: ['po-ma', 'pi-lo-ta'], v: 'Cada síl·laba té una vocal. Poma. Pilota.', voc: true},
  {t: 'Una consonant entre dues vocals<br> va amb la vocal de després.', ex: ['ca-sa', 'pa-ta-ta'], v: 'Una consonant entre dues vocals va amb la vocal de després. Casa. Patata.'},
  {t: 'Dues consonants juntes<br> se separen.', ex: ['por-ta', 'es-co-la', 'ta-ron-ja'], v: 'Dues consonants juntes se separen. Porta. Escola. Taronja.'},
  {t: 'Però amb <b>l</b> o <b>r</b> al darrere,<br> no se separen.', ex: ['lli-bre', 'bi-ci-cle-ta'], v: 'Però si la segona és ela o erra, no se separen. Llibre. Bicicleta.'},
  {t: '<b>ll</b>, <b>ny</b>, <b>qu</b> i <b>gu</b><br> sempre van juntes.', ex: ['llu-na', 'mun-ta-nya', 'es-qui-rol'], v: 'Aquestes lletres sempre van juntes. Lluna. Muntanya. Esquirol.'},
  {t: '<b>rr</b>, <b>ss</b>, <b>tx</b> i <b>tj</b><br> se separen.', ex: ['ter-ra', 'cot-xe', 'plat-ja'], v: 'Aquestes lletres se separen. Terra. Cotxe. Platja.'},
  {t: '<b>ai, ei, oi, ui, au, eu, iu, ou</b><br> van juntes.', ex: ['tau-la', 'peix', 'ou'], v: 'Aquestes vocals van juntes. Taula. Peix. Ou.'}
];
