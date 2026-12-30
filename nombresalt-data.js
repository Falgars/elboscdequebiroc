// ALTRES NOMBRES (16-12-2026, ella, opció a): al cofre, la regla del D-U-C (guionets) i 10 exemples
// (centenes, milers i milions). Als jocs, només nombres curts: centenes i milers a l'atzar (100-9.999).
const NALT_W = (() => {
  const U = ['zero', 'un', 'dos', 'tres', 'quatre', 'cinc', 'sis', 'set', 'vuit', 'nou'],
    X = ['deu', 'onze', 'dotze', 'tretze', 'catorze', 'quinze', 'setze', 'disset', 'divuit', 'dinou'],
    D = ['', '', 'vint', 'trenta', 'quaranta', 'cinquanta', 'seixanta', 'setanta', 'vuitanta', 'noranta'];
  const dos = n => n < 10 ? U[n] : n < 20 ? X[n - 10] : D[Math.floor(n / 10)] + (n % 10 ? (n < 30 ? '-i-' : '-') + U[n % 10] : '');
  const tres = n => { const c = Math.floor(n / 100), r = n % 100; const C = c === 0 ? '' : c === 1 ? 'cent' : U[c] + '-cents'; return [C, r || !C ? dos(r) : ''].filter(Boolean).join(' '); };
  // fins a 999.999.999 (n'hi ha prou per als exemples; mil milions va escrit a mà)
  return n => { const m = Math.floor(n / 1e6), k = Math.floor(n / 1000) % 1000, r = n % 1000, out = [];
    if (m) out.push(m === 1 ? 'un milió' : tres(m).replace(/(^| )u$/, '$1un') + ' milions');
    if (k) out.push(k === 1 ? 'mil' : tres(k).replace(/(^| |-)u$/, '$1un') + ' mil');
    if (r || !out.length) out.push(tres(r));
    return out.join(' '); };
})();
const NALT_T = n => n.toLocaleString('de-DE');   // punt dels milers: 1.343
COLORS.splice(0, COLORS.length, ...[
  [100, '#7a5230'], [234, '#e63946'], [352, '#f77f00'],
  [1000, '#2a9d8f'], [1343, '#1d6fd6'], [3524, '#5a3fd0'], [11989, '#a03ab8'],
  [1310469, '#d6336c'], [12852632, '#15803d'], [1e9, '#334155'], [1e12, '#0e7490']   /* 16-12-2026 (ella): + un bilió */
].map(([n, c]) => ({w: n === 1e9 ? 'mil milions' : n === 1e12 ? 'un bilió' : NALT_W(n), t: NALT_T(n), c})));
// el que pot sentir el micròfon: el nom (amb o sense guionets) i la xifra (amb o sense punts)
COLOR_SAY.splice(0, COLOR_SAY.length, ...COLORS.map(k => [k.w, k.w.replace(/-/g, ' '), k.t, k.t.replace(/\./g, '')]));
Object.keys(METAL).forEach(k => delete METAL[k]);
// ALS JOCS: nombres curts a l'atzar, 10 centenes (100-999) i 10 milers (1.000-9.999), cada partida de nou
(() => {
  if (!/colors-joc\.html/.test(location.pathname)) return;
  const PAL = ['#7a5230', '#e63946', '#f77f00', '#2a9d8f', '#1d6fd6', '#5a3fd0', '#a03ab8', '#d6336c', '#15803d', '#334155'];
  const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const make = () => { const s = new Set(); while (s.size < 10) s.add(rnd(1, 9) * 100 + (Math.random() < .25 ? 0 : rnd(1, 99)));
    while (s.size < 20) s.add(rnd(1, 9) * 1000 + (Math.random() < .2 ? 0 : rnd(1, 999)));
    return [...s].sort((a, b) => a - b).map((n, i) => ({w: NALT_W(n).replace(/-/g, '\u2011'), t: NALT_T(n), c: PAL[i % 10]})); };   // guionet que no es parteix (dos‑cents no es talla en dues ratlles)
  window.TEMA_REGEN = () => { const L = make(); COLORS.splice(0, COLORS.length, ...L); COLOR_SAY.splice(0, COLOR_SAY.length, ...L.map(k => [k.w.replace(/\u2011/g, '-'), k.t])); };
  TEMA_REGEN();
})();
// als jocs, una classe per a la mida de la lletra (noms llargs)
if (/colors-joc\.html/.test(location.pathname)) document.addEventListener('DOMContentLoaded', () => document.body.classList.add('t-nalt'));
