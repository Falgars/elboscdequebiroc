// ESTACIONS (8-12-2026, ella): motlle de Colors amb 4 paraules. Dins la bola, un DIBUIX: flor, sol, fulla seca, floc de neu.
COLORS.splice(0, COLORS.length, ...[
  ['primavera', '🌸', '#8fdc6a'], ['estiu', '☀️', '#ffd60a'], ['tardor', '🍂', '#ff8c1a'], ['hivern', '❄️', '#6ec6ff']
].map(([w, t, c]) => ({w, t, c, e: 1})));
COLOR_SAY.splice(0, COLOR_SAY.length,
  ['primavera', 'primabera', 'primavere'], ['estiu', 'estio', 'estiu', 'estiuu'], ['tardor', 'tardo', 'tardó', 'tardorr'], ['hivern', 'ivern', 'hiver', 'ibern', 'hibern']);
Object.keys(METAL).forEach(k => delete METAL[k]);
