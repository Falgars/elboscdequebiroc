// NOMBRES 20-100 (15-12-2026, ella, opció a): un sol tema de 20 paraules en tres grups (el cofre els separa):
// 20-29 (la regla «vint-i-…»), 30-32 (canvia: «trenta-u», sense «i») i les desenes 40-100.
COLORS.splice(0, COLORS.length, ...[
  ['vint', '20', '#7a5230'], ['vint-i-u', '21', '#e63946'], ['vint-i-dos', '22', '#f77f00'], ['vint-i-tres', '23', '#d99a00'], ['vint-i-quatre', '24', '#2a9d8f'],
  ['vint-i-cinc', '25', '#2f8a4c'], ['vint-i-sis', '26', '#1d6fd6'], ['vint-i-set', '27', '#5a3fd0'], ['vint-i-vuit', '28', '#a03ab8'], ['vint-i-nou', '29', '#d6336c'],
  ['trenta', '30', '#c2410c'], ['trenta-u', '31', '#0e7490'], ['trenta-dos', '32', '#7c3aed'],
  ['quaranta', '40', '#b91c1c'], ['cinquanta', '50', '#15803d'], ['seixanta', '60', '#1e40af'], ['setanta', '70', '#a16207'], ['vuitanta', '80', '#be185d'], ['noranta', '90', '#4d7c0f'], ['cent', '100', '#334155']
].map(([w, t, c]) => ({w, t, c})));
// el que pot sentir el micròfon (sense accents; també la xifra)
COLOR_SAY.splice(0, COLOR_SAY.length, ...COLORS.map(k => [k.w, k.w.replace(/-/g, ' '), k.w.replace(/-/g, ''), k.t]));
COLOR_SAY[1].push('vint-i-un', 'vint i un'); COLOR_SAY[11].push('trenta-un', 'trenta un'); COLOR_SAY[19].push('sent', 'cien');
Object.keys(METAL).forEach(k => delete METAL[k]);
