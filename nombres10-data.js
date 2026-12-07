// NOMBRES 1-10 (7-12-2026): primer tema fet amb el motlle de Colors. Fa servir les funcions de colors-data.js
// (bola, veu…) i hi posa les seves paraules: cada nombre és una bola de color amb la xifra.
COLORS.splice(0, COLORS.length, ...[
  ['un', '1', '#e63946'], ['dos', '2', '#f77f00'], ['tres', '3', '#d99a00'], ['quatre', '4', '#2a9d8f'], ['cinc', '5', '#2f8a4c'],
  ['sis', '6', '#1d6fd6'], ['set', '7', '#5a3fd0'], ['vuit', '8', '#a03ab8'], ['nou', '9', '#d6336c'], ['deu', '10', '#7a5230']
].map(([w, t, c]) => ({w, t, c})));
// el que pot sentir el micròfon (sense accents; també la xifra)
COLOR_SAY.splice(0, COLOR_SAY.length,
  ['un', 'u', 'una', '1'], ['dos', 'dues', 'do', '2'], ['tres', 'tre', '3'], ['quatre', 'quatra', 'cuatre', 'cuatro', '4'], ['cinc', 'cinco', 'sinc', 'sing', '5'],
  ['sis', 'seis', 'sise', '6'], ['set', 'sete', 'siete', '7'], ['vuit', 'buit', 'vuitt', 'buic', '8'], ['nou', 'now', 'no', 'nove', '9'], ['deu', 'deo', 'dew', 'dau', '10']);
Object.keys(METAL).forEach(k => delete METAL[k]);
