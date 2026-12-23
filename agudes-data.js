// AGUDES, PLANES I ESDRÚIXOLES (23-12-2026, ella: «fes tot l'apartat d'accentuació en aquest estil»). Carpeta «Accentuació», Nivell 5.
// s = síl·labes separades amb «-» (la paraula s'escriu ajuntant-les); t = número de la síl·laba FORTA (tònica), comptant des de 0; e = dibuix.
// Paraules sense cap dubte (fora les acabades en -ia, -ua, -io…, que s'acostumen a llegir d'una altra manera). Per revisar per ella.
// Tipus: forta l'última = aguda · la penúltima = plana · l'antepenúltima = esdrúixola.
window.AGU = [
  // agudes amb accent (acaben en vocal, vocal + s, -en o -in)
  {s: 'so-fà', t: 1, e: '🛋️'}, {s: 'ca-fè', t: 1, e: '☕'}, {s: 'ca-mi-ó', t: 2, e: '🚚'}, {s: 'a-vi-ó', t: 2, e: '✈️'}, {s: 'ra-to-lí', t: 2, e: '🐭'},
  {s: 'lle-ó', t: 1, e: '🦁'}, {s: 'au-to-bús', t: 2, e: '🚌'}, {s: 'me-ló', t: 1, e: '🍈'}, {s: 'pas-tís', t: 1, e: '🎂'}, {s: 'do-fí', t: 1, e: '🐬'},
  // agudes sense accent
  {s: 'tam-bor', t: 1, e: '🥁'}, {s: 'pin-zell', t: 1, e: '🖌️'}, {s: 'car-gol', t: 1, e: '🐌'}, {s: 'e-le-fant', t: 2, e: '🐘'}, {s: 'o-cell', t: 1, e: '🐦'},
  {s: 'co-nill', t: 1, e: '🐇'}, {s: 'ca-mi-nar', t: 2, e: '🚶'},
  // planes sense accent (acaben en vocal, vocal + s, -en o -in)
  {s: 'ca-sa', t: 0, e: '🏠'}, {s: 'ar-bre', t: 0, e: '🌳'}, {s: 'lli-bre', t: 0, e: '📕'}, {s: 'ca-di-ra', t: 1, e: '🪑'}, {s: 'fi-nes-tra', t: 1, e: '🪟'},
  {s: 'tor-tu-ga', t: 1, e: '🐢'}, {s: 'ta-ron-ja', t: 1, e: '🍊'}, {s: 'gi-ra-fa', t: 1, e: '🦒'}, {s: 'bi-ci-cle-ta', t: 2, e: '🚲'}, {s: 'ti-so-res', t: 1, e: '✂️'},
  {s: 'ti-gre', t: 0, e: '🐅'}, {s: 'ma-pa', t: 0, e: '🗺️'}, {s: 'ce-ba', t: 0, e: '🧅'}, {s: 'ma-dui-xa', t: 1, e: '🍓'}, {s: 'llu-na', t: 0, e: '🌕'},
  {s: 'lla-pis', t: 0, e: '✏️'}, {s: 'pi-nya', t: 0, e: '🍍'}, {s: 're-llot-ge', t: 1, e: '🕐'}, {s: 'for-mat-ge', t: 1, e: '🧀'}, {s: 'cot-xe', t: 0, e: '🚗'},
  {s: 'lli-mo-na', t: 1, e: '🍋'},
  // planes amb accent (NO acaben en vocal, vocal + s, -en ni -in)
  {s: 'plà-tan', t: 0, e: '🍌'}, {s: 'te-lè-fon', t: 1, e: '☎️'}, {s: 'se-mà-for', t: 1, e: '🚦'}, {s: 'brò-quil', t: 0, e: '🥦'}, {s: 'mò-bil', t: 0, e: '📱'},
  {s: 'à-nec', t: 0, e: '🦆'}, {s: 'hi-po-pò-tam', t: 2, e: '🦛'}, {s: 'to-mà-quet', t: 1, e: '🍅'},
  // esdrúixoles (sempre amb accent)
  {s: 'mú-si-ca', t: 0, e: '🎵'}, {s: 'ò-li-ba', t: 0, e: '🦉'}, {s: 'cà-me-ra', t: 0, e: '📷'}, {s: 'à-gui-la', t: 0, e: '🦅'}, {s: 'fà-bri-ca', t: 0, e: '🏭'},
  {s: 'llà-gri-ma', t: 0, e: '😢'}, {s: 'pà-gi-na', t: 0, e: '📃'}
];
// LA TEORIA (el cofre). ex: paraules separades; «*» davant de la síl·laba forta.
window.AGU_REGLA = [
  {t: 'Cada paraula té una síl·laba que sona <b>més forta</b>.<br>És la <b>síl·laba tònica</b>.', ex: ['*ca-sa', 'ca-*fè'], v: 'Cada paraula té una síl·laba que sona més forta. És la síl·laba tònica. Casa. Cafè.'},
  {t: 'Si la forta és l’<b>última</b>,<br>la paraula és <b>aguda</b>.', ex: ['ca-*fè', 'e-le-*fant'], v: "Si la forta és l'última, la paraula és aguda. Cafè. Elefant."},
  {t: 'Si la forta és la <b>penúltima</b>,<br>la paraula és <b>plana</b>.', ex: ['*ca-sa', 'te-*lè-fon'], v: 'Si la forta és la penúltima, la paraula és plana. Casa. Telèfon.'},
  {t: 'Si la forta és l’<b>antepenúltima</b>,<br>la paraula és <b>esdrúixola</b>.', ex: ['*mú-si-ca', '*ò-li-ba'], v: "Si la forta és l'antepenúltima, la paraula és esdrúixola. Música. Òliba."},
  {t: 'Les <b>agudes</b> porten accent<br>si acaben en <b>vocal</b>, <b>vocal + s</b>,<br><b>-en</b> o <b>-in</b>.', ex: ['so-*fà', 'au-to-*bús', 'en-*tén'], v: 'Les agudes porten accent si acaben en vocal, en vocal més ese, en e ena o en i ena. Sofà. Autobús. Entén.'},
  {t: 'Si acaben d’una altra manera,<br><b>no</b> porten accent.', ex: ['e-le-*fant', 'car-*gol'], v: "Si acaben d'una altra manera, no porten accent. Elefant. Cargol."},
  {t: 'Les <b>planes</b> fan al revés:<br>porten accent si <b>no</b> acaben en<br>vocal, vocal + s, -en o -in.', ex: ['*plà-tan', '*mò-bil'], v: 'Les planes fan al revés: porten accent si no acaben en vocal, vocal més ese, e ena o i ena. Plàtan. Mòbil.'},
  {t: 'Les planes acabades en vocal,<br>vocal + s, -en o -in, <b>no</b> en porten.', ex: ['*ca-sa', '*lla-pis'], v: 'Les planes acabades en vocal, vocal més ese, e ena o i ena, no en porten. Casa. Llapis.'},
  {t: 'Les <b>esdrúixoles</b><br>porten accent <b>sempre</b>.', ex: ['*mú-si-ca', '*à-gui-la'], v: 'Les esdrúixoles porten accent sempre. Música. Àguila.'},
  {t: 'L’accent pot ser <b>obert</b> ( ` )<br>o <b>tancat</b> ( ´ ).', vw: 'à è ò · é í ó ú', ex: ['ca-*fè', 'me-*ló'], v: "L'accent pot ser obert o tancat. Cafè, amb accent obert. Meló, amb accent tancat."}
];
