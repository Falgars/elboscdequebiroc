// MESOS DE L'ANY (8-12-2026, ella): motlle de Colors. Dins la bola, el NÚMERO del mes (gener 1 … desembre 12), com a les dates (8/12).
COLORS.splice(0, COLORS.length, ...[
  ['gener', '#6ec6ff'], ['febrer', '#3d7bf0'], ['març', '#2f9e44'], ['abril', '#5bbf4a'], ['maig', '#d6336c'], ['juny', '#e0a100'],
  ['juliol', '#f77f00'], ['agost', '#e63946'], ['setembre', '#a5521b'], ['octubre', '#c2410c'], ['novembre', '#7a5230'], ['desembre', '#1e3a8a']
].map(([w, c], i) => ({w, t: String(i + 1), c})));
COLOR_SAY.splice(0, COLOR_SAY.length,
  ['gener', 'jener', 'xener', 'yener', '1'], ['febrer', 'febre', 'fevrer', '2'], ['marc', 'mars', 'mar', '3'], ['abril', 'abri', 'avril', '4'],
  ['maig', 'match', 'maitx', 'mach', '5'], ['juny', 'juni', 'xuny', 'yuny', '6'], ['juliol', 'xuliol', 'juliel', 'yuliol', '7'], ['agost', 'agos', 'agot', '8'],
  ['setembre', 'setembra', 'setiembre', '9'], ['octubre', 'otubre', 'octubra', '10'], ['novembre', 'novembra', 'nobembre', '11'], ['desembre', 'desembra', 'dezembre', 'diciembre', '12']);
Object.keys(METAL).forEach(k => delete METAL[k]);
