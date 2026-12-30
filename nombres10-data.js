// NOMBRES 1-10 (7-12-2026): primer tema fet amb el motlle de Colors. Fa servir les funcions de colors-data.js
// (bola, veu…) i hi posa les seves paraules: cada nombre és una bola de color amb la xifra.
COLORS.splice(0, COLORS.length, ...[
  ['un', '1', '#e63946'], ['dos', '2', '#f77f00'], ['tres', '3', '#d99a00'], ['quatre', '4', '#2a9d8f'], ['cinc', '5', '#2f8a4c'],
  ['sis', '6', '#1d6fd6'], ['set', '7', '#5a3fd0'], ['vuit', '8', '#a03ab8'], ['nou', '9', '#d6336c'], ['deu', '10', '#7a5230'],
  ['zero', '0', '#475569']   /* v579 (30-12-2026, ella: «Les tres ok»): el ZERO, a l'última posició (així els jocs que fan comptes, índex = nombre - 1, no canvien); al cofre i a Aprendre surt el primer */
].map(([w, t, c]) => ({w, t, c})));
// el que pot sentir el micròfon (sense accents; també la xifra)
COLOR_SAY.splice(0, COLOR_SAY.length,
  ['un', 'u', 'una', '1'], ['dos', 'dues', 'do', '2'], ['tres', 'tre', '3'], ['quatre', 'quatra', 'cuatre', 'cuatro', '4'], ['cinc', 'cinco', 'sinc', 'sing', '5'],
  ['sis', 'seis', 'sise', '6'], ['set', 'sete', 'siete', '7'], ['vuit', 'buit', 'vuitt', 'buic', '8'], ['nou', 'now', 'no', 'nove', '9'], ['deu', 'deo', 'dew', 'dau', '10'], ['zero', 'sero', 'cero', 'ze', 'xero', '0']);
COLORS[0].f = 'una'; COLORS[1].f = 'dues';   // v579 (ella): el femení, petit, a la targeta del cofre
if (/colors-pres/.test(location.pathname)) [COLORS, COLOR_SAY].forEach(a => a.unshift(a.pop()));   // Mira i escolta, Ara tu! i Com es diu?: 0, 1, 2…
// v584 (ella): UNA SOLA BOLA per a «un / una» i «dos / dues»; la veu diu les dues formes, amb el mateix ritme que si fossin dos nombres (`diuF`, tema.js)
Object.keys(METAL).forEach(k => delete METAL[k]);
