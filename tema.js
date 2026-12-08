// MOTLLE DELS TEMES DE VOCABULARI (7-12-2026): totes les pàgines colors-*.html serveixen per a qualsevol tema.
// El tema va a l'adreça (?t=n10) o al hash de vocabulari.html (#n10). Sense res = Colors (com sempre).
// Cada tema: les seves dades (paraules + boles), els seus jocs (llista) i les instruccions. Els NOMS dels jocs són els mateixos a tots els temes (ella, 7-12-2026).
const TEMES = {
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
      duel: 'Dues persones. Qui toca primer el nombre bo, guanya el punt.'}}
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
  const fix = t => t.replace(/els colors/g, 'els ' + TEMA.unit).replace(/Colors/g, TEMA.nom);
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
