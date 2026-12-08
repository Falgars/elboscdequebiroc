// MOTLLE DELS TEMES DE VOCABULARI (7-12-2026): totes les pàgines colors-*.html serveixen per a qualsevol tema.
// El tema va a l'adreça (?t=n10) o al hash de vocabulari.html (#n10). Sense res = Colors (com sempre).
// Cada tema: les seves dades (paraules + boles), els seus jocs (llista) i les instruccions. Els NOMS dels jocs són els mateixos a tots els temes (ella, 7-12-2026).
const JOCS_T = ['quin', 'lletres', 'memory', 'tots', 'bombolles', 'parelles', 'falta', 'simon', 'serie', 'sopa', 'duel'];
const JOCS_R = ['quin', 'lletres', 'memory', 'tots', 'bombolles', 'parelles', 'falta', 'simon', 'intrus', 'serie', 'sopa', 'duel'];   // roba i complements: els 12 (ella, 8-12-2026: L'intrús i La sèrie també)
const TEMES = {
  // PROFESSIONS (8-12-2026, ella): 10 i 20, en masculí i femení (opció b: als jocs, a l'atzar; al cofre, les dues formes). Un sol estel «Vocabulari·Professions».
  p10: {id: 'p10', nom: 'Professions', de: 'de les professions', etiq: '10 paraules', grup: 13, un: true, cer: '', qt: 10, data: 'professions-data.js', dib: true, unit: 'professions', sing: 'professió', quin: 'Quina professió', els: 'les professions', dels: 'de les professions', ordre: 'num',
    jocs: JOCS_R, how: {quin: 'Mira el dibuix i toca el seu nom.', lletres: 'Toca les lletres en ordre i escriu la professió.', memory: 'Gira les cartes i troba les parelles: el dibuix i el seu nom.', tots: 'Toca el dibuix de la professió que llegeixes.', bombolles: 'Rebenta les bombolles de la professió que et diem.', parelles: 'Toca un nom i després el seu dibuix.', falta: 'Mira bé les professions. Quina ha desaparegut?', simon: 'Mira l’ordre dels dibuixos i repeteix-lo.', serie: 'Mira la sèrie. Quin dibuix ve ara?', intrus: 'Totes són professions menys una. Toca la que no ho és.', sopa: 'Busca les professions amagades. Passa el dit per sobre de cada una, o toca’n les lletres una per una.', duel: 'Dues persones. Qui toca primer el dibuix bo, guanya el punt.'}},
  p20: {id: 'p20', nom: 'Professions', de: 'de les professions', etiq: '20 paraules', grup: 13, un: true, cer: '', qt: 20, data: 'professions-data.js', dib: true, unit: 'professions', sing: 'professió', quin: 'Quina professió', els: 'les professions', dels: 'de les professions', ordre: 'num',
    jocs: JOCS_R, how: {quin: 'Mira el dibuix i toca el seu nom.', lletres: 'Toca les lletres en ordre i escriu la professió.', memory: 'Gira les cartes i troba les parelles: el dibuix i el seu nom.', tots: 'Toca el dibuix de la professió que llegeixes.', bombolles: 'Rebenta les bombolles de la professió que et diem.', parelles: 'Toca un nom i després el seu dibuix.', falta: 'Mira bé les professions. Quina ha desaparegut?', simon: 'Mira l’ordre dels dibuixos i repeteix-lo.', serie: 'Mira la sèrie. Quin dibuix ve ara?', intrus: 'Totes són professions menys una. Toca la que no ho és.', sopa: 'Busca les professions amagades. Passa el dit per sobre de cada una, o toca’n les lletres una per una.', duel: 'Dues persones. Qui toca primer el dibuix bo, guanya el punt.'}},
  // LA CIUTAT (8-12-2026, ella): carpeta amb 10 i 20 paraules, com Colors (un sol estel «Vocabulari·La ciutat»). Dibuixos fets per Claude a ciutat-data.js.
  ci10: {id: 'ci10', nom: 'La ciutat', de: 'de la ciutat', etiq: '10 paraules', grup: 11, un: true, cer: '', grp: 'ciutat', qt: 10, data: 'ciutat-data.js', dib: true, exNo: ['🏛️', '🏠', '🚗', '🚲', '🚌'], unit: 'llocs', sing: 'lloc', quin: 'Quin lloc', els: 'la ciutat', dels: 'de la ciutat', ordre: 'num',
    jocs: JOCS_R, how: {quin: 'Mira el dibuix i toca el seu nom.', lletres: 'Toca les lletres en ordre i escriu la paraula.', memory: 'Gira les cartes i troba les parelles: el dibuix i el seu nom.', tots: 'Toca el dibuix de la paraula que llegeixes.', bombolles: 'Rebenta les bombolles de la paraula que et diem.', parelles: 'Toca un nom i després el seu dibuix.', falta: 'Mira bé els llocs de la ciutat. Quin ha desaparegut?', simon: 'Mira l’ordre dels dibuixos i repeteix-lo.', serie: 'Mira la sèrie. Quin dibuix ve ara?', intrus: 'Tots són llocs de la ciutat menys un. Toca el que no ho és.', sopa: 'Busca les paraules amagades. Passa el dit per sobre de cada paraula, o toca’n les lletres una per una.', duel: 'Dues persones. Qui toca primer el dibuix bo, guanya el punt.'}},
  ci20: {id: 'ci20', nom: 'La ciutat', de: 'de la ciutat', etiq: '20 paraules', grup: 11, un: true, cer: '', grp: 'ciutat', qt: 20, data: 'ciutat-data.js', dib: true, exNo: ['🏛️', '🏠', '🚗', '🚲', '🚌'], unit: 'llocs', sing: 'lloc', quin: 'Quin lloc', els: 'la ciutat', dels: 'de la ciutat', ordre: 'num',
    jocs: JOCS_R, how: {quin: 'Mira el dibuix i toca el seu nom.', lletres: 'Toca les lletres en ordre i escriu la paraula.', memory: 'Gira les cartes i troba les parelles: el dibuix i el seu nom.', tots: 'Toca el dibuix de la paraula que llegeixes.', bombolles: 'Rebenta les bombolles de la paraula que et diem.', parelles: 'Toca un nom i després el seu dibuix.', falta: 'Mira bé els llocs de la ciutat. Quin ha desaparegut?', simon: 'Mira l’ordre dels dibuixos i repeteix-lo.', serie: 'Mira la sèrie. Quin dibuix ve ara?', intrus: 'Tots són llocs de la ciutat menys un. Toca el que no ho és.', sopa: 'Busca les paraules amagades. Passa el dit per sobre de cada paraula, o toca’n les lletres una per una.', duel: 'Dues persones. Qui toca primer el dibuix bo, guanya el punt.'}},
  // ROBA I COMPLEMENTS (8-12-2026, ella): carpeta gran «Roba i complements» (VOC[5]) amb dues carpetes (Roba, Complements), cadascuna amb 10 i 20 paraules.
  // Un estel per carpeta (com Colors: el primer que s'acabi). Dibuixos fets per Claude a roba-data.js. Paraules amb article (el gènere); als jocs de lletres, sense.
  r10: {id: 'r10', nom: 'Roba', de: 'de la roba', etiq: '10 paraules', grup: '5-0', un: true, cer: '#g-5', grp: 'roba', qt: 10, data: 'roba-data.js', dib: true, unit: 'peces', sing: 'peça', quin: 'Què', els: 'la roba', dels: 'de la roba', ordre: 'num',
    jocs: JOCS_R, how: {quin: 'Mira el dibuix i toca el seu nom.', lletres: 'Toca les lletres en ordre i escriu la paraula.', memory: 'Gira les cartes i troba les parelles: el dibuix i el seu nom.', tots: 'Toca el dibuix de la paraula que llegeixes.', bombolles: 'Rebenta les bombolles de la paraula que et diem.', parelles: 'Toca un nom i després el seu dibuix.', falta: 'Mira bé la roba. Què ha desaparegut?', simon: 'Mira l’ordre dels dibuixos i repeteix-lo.', serie: 'Mira la sèrie. Quin dibuix ve ara?', intrus: 'Totes són peces de roba menys una. Toca la que no ho és.', sopa: 'Busca les paraules amagades. Passa el dit per sobre de cada paraula, o toca’n les lletres una per una.', duel: 'Dues persones. Qui toca primer el dibuix bo, guanya el punt.'}},
  r20: {id: 'r20', nom: 'Roba', de: 'de la roba', etiq: '20 paraules', grup: '5-0', un: true, cer: '#g-5', grp: 'roba', qt: 20, data: 'roba-data.js', dib: true, unit: 'peces', sing: 'peça', quin: 'Què', els: 'la roba', dels: 'de la roba', ordre: 'num',
    jocs: JOCS_R, how: {quin: 'Mira el dibuix i toca el seu nom.', lletres: 'Toca les lletres en ordre i escriu la paraula.', memory: 'Gira les cartes i troba les parelles: el dibuix i el seu nom.', tots: 'Toca el dibuix de la paraula que llegeixes.', bombolles: 'Rebenta les bombolles de la paraula que et diem.', parelles: 'Toca un nom i després el seu dibuix.', falta: 'Mira bé la roba. Què ha desaparegut?', simon: 'Mira l’ordre dels dibuixos i repeteix-lo.', serie: 'Mira la sèrie. Quin dibuix ve ara?', intrus: 'Totes són peces de roba menys una. Toca la que no ho és.', sopa: 'Busca les paraules amagades. Passa el dit per sobre de cada paraula, o toca’n les lletres una per una.', duel: 'Dues persones. Qui toca primer el dibuix bo, guanya el punt.'}},
  k10: {id: 'k10', nom: 'Complements', de: 'dels complements', etiq: '10 paraules', grup: '5-1', un: true, cer: '#g-5', grp: 'comp', qt: 10, data: 'roba-data.js', dib: true, unit: 'complements', sing: 'complement', quin: 'Què', els: 'els complements', dels: 'dels complements', ordre: 'num',
    jocs: JOCS_R, how: {quin: 'Mira el dibuix i toca el seu nom.', lletres: 'Toca les lletres en ordre i escriu la paraula.', memory: 'Gira les cartes i troba les parelles: el dibuix i el seu nom.', tots: 'Toca el dibuix de la paraula que llegeixes.', bombolles: 'Rebenta les bombolles de la paraula que et diem.', parelles: 'Toca un nom i després el seu dibuix.', falta: 'Mira bé els complements. Què ha desaparegut?', simon: 'Mira l’ordre dels dibuixos i repeteix-lo.', serie: 'Mira la sèrie. Quin dibuix ve ara?', intrus: 'Tots són complements menys un. Toca el que no ho és.', sopa: 'Busca les paraules amagades. Passa el dit per sobre de cada paraula, o toca’n les lletres una per una.', duel: 'Dues persones. Qui toca primer el dibuix bo, guanya el punt.'}},
  k20: {id: 'k20', nom: 'Complements', de: 'dels complements', etiq: '20 paraules', grup: '5-1', un: true, cer: '#g-5', grp: 'comp', qt: 20, data: 'roba-data.js', dib: true, unit: 'complements', sing: 'complement', quin: 'Què', els: 'els complements', dels: 'dels complements', ordre: 'num',
    jocs: JOCS_R, how: {quin: 'Mira el dibuix i toca el seu nom.', lletres: 'Toca les lletres en ordre i escriu la paraula.', memory: 'Gira les cartes i troba les parelles: el dibuix i el seu nom.', tots: 'Toca el dibuix de la paraula que llegeixes.', bombolles: 'Rebenta les bombolles de la paraula que et diem.', parelles: 'Toca un nom i després el seu dibuix.', falta: 'Mira bé els complements. Què ha desaparegut?', simon: 'Mira l’ordre dels dibuixos i repeteix-lo.', serie: 'Mira la sèrie. Quin dibuix ve ara?', intrus: 'Tots són complements menys un. Toca el que no ho és.', sopa: 'Busca les paraules amagades. Passa el dit per sobre de cada paraula, o toca’n les lletres una per una.', duel: 'Dues persones. Qui toca primer el dibuix bo, guanya el punt.'}},
  // COLORS EN DOS (8-12-2026, ella): carpeta gran «Colors» amb «10 colors» (bàsic) i «20 colors» (el de sempre). UN SOL ESTEL (opció a): els dos es diuen «Colors»
  // i encenen el mateix estel («Vocabulari·Colors»), el primer que s'acabi. cols = tema de colors (famílies, objectes de l'intrús…)
  colors: {id: 'colors', nom: 'Colors', etiq: '20 colors', grup: 0, un: true, cols: true, data: 'colors-data.js', unit: 'colors', sing: 'color'},
  c10: {id: 'c10', nom: 'Colors', etiq: '10 colors', grup: 0, un: true, cols: true, data: 'colors10-data.js', unit: 'colors', sing: 'color',
    jocs: ['quin', 'lletres', 'memory', 'tots', 'bombolles', 'parelles', 'falta', 'simon', 'intrus', 'serie', 'sopa', 'duel']},
  n10: {id: 'n10', nom: 'Nombres 1-10', grup: 1, data: 'nombres10-data.js', unit: 'nombres', sing: 'nombre', ordre: 'num',
    jocs: ['quin', 'lletres', 'memory', 'tots', 'bombolles', 'parelles', 'falta', 'simon', 'intrus', 'serie', 'sopa', 'duel'],
    how: {quin: 'Mira el nombre i toca el seu nom.', lletres: 'Toca les lletres en ordre i escriu el nombre.', memory: 'Gira les cartes i troba les parelles: el nombre i el seu nom.',
      tots: 'Toca el nombre que llegeixes.', bombolles: 'Rebenta les bombolles del nombre que et diem.', parelles: 'Toca un nom i després el seu nombre.',
      falta: 'Mira bé els nombres. Quin ha desaparegut?', simon: 'Mira l’ordre dels nombres i repeteix-lo.', intrus: 'Tres grups tenen les mateixes coses. Toca el que en té una altra quantitat.',
      serie: 'Mira la sèrie. Quin nombre ve ara?', sopa: 'Busca els nombres amagats. Passa el dit per sobre de cada nombre, o toca’n les lletres una per una.',
      duel: 'Dues persones. Qui toca primer el nombre bo, guanya el punt.'}},
    n20: {id: 'n20', nom: 'Nombres 11-20', grup: 1, data: 'nombres20-data.js', base: 10, unit: 'nombres', sing: 'nombre', ordre: 'num',
    jocs: ['quin', 'lletres', 'memory', 'tots', 'bombolles', 'parelles', 'falta', 'simon', 'intrus', 'serie', 'sopa', 'duel'],
    how: {quin: 'Mira el nombre i toca el seu nom.', lletres: 'Toca les lletres en ordre i escriu el nombre.', memory: 'Gira les cartes i troba les parelles: el nombre i el seu nom.',
      tots: 'Toca el nombre que llegeixes.', bombolles: 'Rebenta les bombolles del nombre que et diem.', parelles: 'Toca un nom i després el seu nombre.',
      falta: 'Mira bé els nombres. Quin ha desaparegut?', simon: 'Mira l’ordre dels nombres i repeteix-lo.', intrus: 'Tres grups tenen les mateixes coses. Toca el que en té una altra quantitat.',
      serie: 'Mira la sèrie. Quin nombre ve ara?', sopa: 'Busca els nombres amagats. Passa el dit per sobre de cada nombre, o toca’n les lletres una per una.',
      duel: 'Dues persones. Qui toca primer el nombre bo, guanya el punt.'}},
  // DIES, MESOS I ESTACIONS (8-12-2026, ella): tres temes separats amb el motlle. Bola: dies = abreviatura, mesos = número, estacions = dibuix.
  // Sense L'intrús (no té sentit); La sèrie fa la volta (cicle: diumenge → dilluns, desembre → gener, hivern → primavera). Estacions (4 paraules) sense Què ha desaparegut?.
  dies: {id: 'dies', nom: 'Dies', grup: 2, cicle: true, data: 'dies-data.js', unit: 'dies', sing: 'dia', ordre: 'num',
    jocs: JOCS_T,
    how: {quin: 'Mira l’abreviatura i toca el nom del dia.', lletres: 'Toca les lletres en ordre i escriu el dia.', memory: 'Gira les cartes i troba les parelles: l’abreviatura i el seu dia.',
      tots: 'Toca el dia que llegeixes.', bombolles: 'Rebenta les bombolles del dia que et diem.', parelles: 'Toca un dia i després la seva abreviatura.',
      falta: 'Mira bé els dies. Quin ha desaparegut?', simon: 'Mira l’ordre dels dies i repeteix-lo.', serie: 'Mira la sèrie. Quin dia ve ara?',
      sopa: 'Busca els dies amagats. Passa el dit per sobre de cada dia, o toca’n les lletres una per una.', duel: 'Dues persones. Qui toca primer el dia bo, guanya el punt.'}},
  mesos: {id: 'mesos', nom: 'Mesos', grup: 2, cicle: true, data: 'mesos-data.js', unit: 'mesos', sing: 'mes', ordre: 'num',
    jocs: JOCS_T,
    how: {quin: 'Mira el número i toca el nom del mes.', lletres: 'Toca les lletres en ordre i escriu el mes.', memory: 'Gira les cartes i troba les parelles: el número i el seu mes.',
      tots: 'Toca el mes que llegeixes.', bombolles: 'Rebenta les bombolles del mes que et diem.', parelles: 'Toca un mes i després el seu número.',
      falta: 'Mira bé els mesos. Quin ha desaparegut?', simon: 'Mira l’ordre dels mesos i repeteix-lo.', serie: 'Mira la sèrie. Quin mes ve ara?',
      sopa: 'Busca els mesos amagats. Passa el dit per sobre de cada mes, o toca’n les lletres una per una.', duel: 'Dues persones. Qui toca primer el mes bo, guanya el punt.'}},
  est: {id: 'est', nom: 'Estacions', grup: 2, cicle: true, data: 'estacions-data.js', unit: 'estacions', sing: 'estació', ordre: 'num',
    jocs: JOCS_T.filter(j => j !== 'falta'),
    how: {quin: 'Mira el dibuix i toca el nom de l’estació.', lletres: 'Toca les lletres en ordre i escriu l’estació.', memory: 'Gira les cartes i troba les parelles: el dibuix i la seva estació.',
      tots: 'Toca l’estació que llegeixes.', bombolles: 'Rebenta les bombolles de l’estació que et diem.', parelles: 'Toca una estació i després el seu dibuix.',
      simon: 'Mira l’ordre de les estacions i repeteix-lo.', serie: 'Mira la sèrie. Quina estació ve ara?',
      sopa: 'Busca les estacions amagades. Passa el dit per sobre de cada una, o toca’n les lletres una per una.', duel: 'Dues persones. Qui toca primer l’estació bona, guanya el punt.'}}
};
const TEMA = (() => {
  const q = new URLSearchParams(location.search).get('t'), h = location.hash.slice(1);
  const T = TEMES[q] || TEMES[h] || TEMES.colors;
  T.K = 'quebiroc-' + T.id + '-';                 // Colors conserva les claus de sempre (quebiroc-colors-…)
  T.colors = T.id === 'colors';
  // u(): una adreça pensada per a Colors → la del tema actual (pàgines colors-*.html amb ?t=, #colors → #id, cel=colors → cel=id)
  T.u = href => { if (T.colors || !href) return href; let [a, hs] = href.split('#'); const [p, qs = ''] = a.split('?');
    const P = new URLSearchParams(qs); if (P.get('cel') === 'colors') P.set('cel', T.id);
    if (/^colors-[a-z]+\.html$/.test(p) && !P.get('t')) P.set('t', T.id);
    if (hs === 'colors') hs = T.id; const s = P.toString(); return p + (s ? '?' + s : '') + (hs !== undefined ? '#' + hs : ''); };
  return T;
})();
document.write('<script src="colors-data.js"><\/script>' + (TEMA.colors ? '' : '<script src="' + TEMA.data + '"><\/script>'));   // la base (bola, veu) + les paraules del tema
// enllaços de la pàgina cap al tema actual
if (!TEMA.colors && !window.TEMA_NOLINKS) document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('a[href]').forEach(a => { const v = a.getAttribute('href'); const n = TEMA.u(v); if (n !== v) a.setAttribute('href', n); });
  const fix = t => t.replace(/dels colors/g, TEMA.dels || 'dels ' + TEMA.unit).replace(/els colors/g, TEMA.els || 'els ' + TEMA.unit).replace(/Colors/g, TEMA.nom);
  document.title = fix(document.title);
  document.querySelectorAll('h1, h2, [aria-label]').forEach(e => { if (e.hasAttribute('aria-label')) e.setAttribute('aria-label', fix(e.getAttribute('aria-label'))); if (/^H[12]$/.test(e.tagName) && !e.children.length) e.textContent = fix(e.textContent); });
});
// 10 COLORS / 20 COLORS (8-12-2026, ella): l'etiqueta també al sender, al cofre i a la llista de jocs (al costat del títol)
if (TEMA.etiq) document.addEventListener('DOMContentLoaded', () => {
  if (!/colors-(apren|llista|joc)\.html$/.test(location.pathname)) return;
  const h = document.querySelector('header h1, .mh h1'); if (!h) return;
  const s = document.createElement('span'); s.textContent = TEMA.etiq;
  s.style.cssText = 'display:inline-block;margin-left:10px;padding:2px 12px;border-radius:999px;background:#fff;color:#7a2f7a;border:2px solid #d65cd6;font:800 18px/1.3 Quicksand,system-ui,sans-serif;vertical-align:middle;white-space:nowrap;text-shadow:none';
  h.appendChild(s);
});
