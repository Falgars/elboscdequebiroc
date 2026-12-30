// NOMBRES 20-100 (15-12-2026, ella, opció a): un sol tema de 20 paraules en tres grups (el cofre els separa):
// v581: vint-i-un, trenta-un… com «un, dos, tres» de Nombres 0-10 (la forma amb «u» també és correcta; el micròfon l'accepta). Les dates: «el vint-i-u de març».
// 20-29 (la regla «vint-i-…»), 30-32 (canvia: «trenta-u», sense «i») i les desenes 40-100.
COLORS.splice(0, COLORS.length, ...[
  ['vint', '20', '#7a5230'], ['vint-i-un', '21', '#e63946'], ['vint-i-dos', '22', '#f77f00'], ['vint-i-tres', '23', '#d99a00'], ['vint-i-quatre', '24', '#2a9d8f'],
  ['vint-i-cinc', '25', '#2f8a4c'], ['vint-i-sis', '26', '#1d6fd6'], ['vint-i-set', '27', '#5a3fd0'], ['vint-i-vuit', '28', '#a03ab8'], ['vint-i-nou', '29', '#d6336c'],
  ['trenta', '30', '#c2410c'], ['trenta-un', '31', '#0e7490'], ['trenta-dos', '32', '#7c3aed'],
  ['quaranta', '40', '#b91c1c'], ['cinquanta', '50', '#15803d'], ['seixanta', '60', '#1e40af'], ['setanta', '70', '#a16207'], ['vuitanta', '80', '#be185d'], ['noranta', '90', '#4d7c0f'], ['cent', '100', '#334155']
].map(([w, t, c]) => ({w, t, c})));
// el que pot sentir el micròfon (sense accents; també la xifra)
COLOR_SAY.splice(0, COLOR_SAY.length, ...COLORS.map(k => [k.w, k.w.replace(/-/g, ' '), k.w.replace(/-/g, ''), k.t]));
COLOR_SAY[1].push('vint-i-u', 'vint i u'); COLOR_SAY[11].push('trenta-u', 'trenta u'); COLOR_SAY[19].push('sent', 'cien');
Object.keys(METAL).forEach(k => delete METAL[k]);
// ALS JOCS, TAMBÉ NOMBRES QUE NO SÓN AL COFRE (15-12-2026, ella): cada partida = 10 del cofre + 10 nous a l'atzar
// (33-39, 41-49 … 91-99), amb el mateix color de bola per a cada desena. Al cofre i a Mira i escolta, només els 20 de sempre.
(() => {
  if (!/colors-joc\.html/.test(location.pathname)) return;
  const BASE = COLORS.map(k => ({...k})), U = ['', 'un', 'dos', 'tres', 'quatre', 'cinc', 'sis', 'set', 'vuit', 'nou'],
    D = {3: ['trenta', '#c2410c'], 4: ['quaranta', '#b91c1c'], 5: ['cinquanta', '#15803d'], 6: ['seixanta', '#1e40af'], 7: ['setanta', '#a16207'], 8: ['vuitanta', '#be185d'], 9: ['noranta', '#4d7c0f']},
    EXTRA = [];
  for (let d = 3; d <= 9; d++) for (let u = 1; u <= 9; u++) { const n = d * 10 + u; if (n === 31 || n === 32) continue; EXTRA.push({w: D[d][0] + '-' + U[u], t: String(n), c: D[d][1]}); }
  const mix = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const make = () => [...mix(BASE).slice(0, 10), ...mix(EXTRA).slice(0, 10)].sort((a, b) => a.t - b.t);
  window.TEMA_REGEN = () => { make().forEach((k, i) => Object.assign(COLORS[i], k)); };
  TEMA_REGEN();
})();
// v581: noms sencers als jocs (dues columnes)
if (/colors-joc\.html/.test(location.pathname)) document.addEventListener('DOMContentLoaded', () => document.body.classList.add('t-n100'));
