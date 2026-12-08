// MAMÍFERS (8-12-2026, ella): motlle de Colors, 10 i 20 paraules. Dibuixos: ICONES DEL MÒBIL de moment (ella, opció c); les canviarà per imatges de Gemini.
// Cap porc ni senglar (regla de l'app). El dofí, la balena i el rat-penat també són mamífers (criteri científic).
(() => {
  const M = [
    ['el gos', '🐕', '#fff0dc'], ['el gat', '🐈', '#fff4dc'], ['el cavall', '🐴', '#efe6dc'], ['la vaca', '🐄', '#e3f6e6'], ['l’ovella', '🐑', '#e9ecf2'],
    ['la cabra', '🐐', '#f1e6ff'], ['el conill', '🐇', '#ffeef3'], ['el ratolí', '🐁', '#e6f4ff'], ['l’ós', '🐻', '#fff8d6'], ['l’elefant', '🐘', '#e3ecff'],
    ['el lleó', '🦁', '#fff4dc'], ['la girafa', '🦒', '#fff8d6'], ['la zebra', '🦓', '#e3f6e6'], ['el mico', '🐒', '#efe6dc'], ['el llop', '🐺', '#e9ecf2'],
    ['la guineu', '🦊', '#ffe6e3'], ['l’esquirol', '🐿️', '#fff0dc'], ['el dofí', '🐬', '#e0f4ff'], ['la balena', '🐋', '#e3ecff'], ['el rat-penat', '🦇', '#f1e6ff']
  ];
  const SAY = {gos: ['gos', 'gosh', 'gus'], gat: ['gat', 'gato', 'gatt'], cavall: ['cavall', 'caball', 'caval', 'caballo'], vaca: ['vaca', 'baca'], ovella: ['ovella', 'obella', 'oveja'],
    cabra: ['cabra', 'kabra'], conill: ['conill', 'conil', 'conejo'], ratoli: ['ratoli', 'ratolin', 'raton'], os: ['os', 'oso', 'ors'], elefant: ['elefant', 'elefante'],
    lleo: ['lleo', 'leo', 'leon', 'lleon'], girafa: ['girafa', 'jirafa', 'xirafa'], zebra: ['zebra', 'cebra', 'sebra'], mico: ['mico', 'mono', 'micu'], llop: ['llop', 'lop', 'lobo'],
    guineu: ['guineu', 'guineo', 'zorro'], esquirol: ['esquirol', 'esquiro', 'ardilla'], dofi: ['dofi', 'delfin', 'dofin'], balena: ['balena', 'ballena', 'valena'], 'rat-penat': ['penat', 'ratpenat', 'rat', 'murcielago']};
  const key = w => w.replace(/^(el|la) |^l’/, '').normalize('NFD').replace(/[̀-ͯ]/g, '');
  const L = M.slice(0, TEMA.qt || 20);
  COLORS.splice(0, COLORS.length, ...L.map(([w, t, c]) => ({w, t, c, e: 1})));
  COLOR_SAY.splice(0, COLOR_SAY.length, ...L.map(([w]) => SAY[key(w)] || [key(w)]));
  Object.keys(METAL).forEach(k => delete METAL[k]);
})();
