// NOMBRES 11-20 (8-12-2026): segon tema fet amb el motlle de Colors (com nombres10-data.js).
COLORS.splice(0, COLORS.length, ...[
  ['onze', '11', '#e63946'], ['dotze', '12', '#f77f00'], ['tretze', '13', '#d99a00'], ['catorze', '14', '#2a9d8f'], ['quinze', '15', '#2f8a4c'],
  ['setze', '16', '#1d6fd6'], ['disset', '17', '#5a3fd0'], ['divuit', '18', '#a03ab8'], ['dinou', '19', '#d6336c'], ['vint', '20', '#7a5230']
].map(([w, t, c]) => ({w, t, c})));
COLORS[6].m = 'set'; COLORS[7].m = 'vuit'; COLORS[8].m = 'nou';   // v580: truc de memoria, el nombre petit de dins, en taronja (cofre)
// el que pot sentir el micròfon (sense accents; també la xifra)
COLOR_SAY.splice(0, COLOR_SAY.length,
  ['onze', 'once', 'onse', '11'], ['dotze', 'doce', 'dotse', 'dodze', '12'], ['tretze', 'trece', 'tretse', '13'], ['catorze', 'catorce', 'catorse', '14'], ['quinze', 'quince', 'kinze', 'quinse', '15'],
  ['setze', 'setse', 'sedze', '16'], ['disset', 'diset', 'dicet', '17'], ['divuit', 'dibuit', 'dibuix', '18'], ['dinou', 'dinau', 'dinow', '19'], ['vint', 'bint', 'vin', 'bin', 'veinte', '20']);
Object.keys(METAL).forEach(k => delete METAL[k]);
