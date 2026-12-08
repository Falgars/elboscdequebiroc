// 10 COLORS (8-12-2026, ella; a partir d'un usuari: «20 paraules és molt»): el nivell bàsic de Colors, amb el motlle.
// Els 10 colors més útils del dia a dia. Blau i verd són nous (a «20 colors» hi ha blau cel/marí i verd clar/fosc).
COLORS.splice(0, COLORS.length, ...[
  ['vermell', '#e63946'], ['groc', '#ffd60a'], ['blau', '#1f5fd1'], ['verd', '#2f9e44'], ['taronja', '#ff8c1a'],
  ['rosa', '#ffb0bf'], ['marró', '#8b5a2b'], ['negre', '#1b1b1b'], ['blanc', '#ffffff'], ['gris', '#8d99ae']
].map(([w, c]) => ({w, c})));
COLOR_SAY.splice(0, COLOR_SAY.length,
  ['vermell', 'bermell', 'vermel', 'bermel'], ['groc', 'grog', 'groch', 'groq'], ['blau', 'blao', 'blaw', 'blai'], ['verd', 'vert', 'berd', 'bert', 'verde'],
  ['taronja', 'taronga', 'tarongia'], ['rosa', 'rossa'], ['marro', 'maro', 'marron', 'marrom'], ['negre', 'negra', 'negro'],
  ['blanc', 'blanca', 'blan', 'blank', 'blanco'], ['gris', 'griz', 'grisa']);
Object.keys(METAL).forEach(k => delete METAL[k]);
