// DIES DE LA SETMANA (8-12-2026, ella): motlle de Colors. Dins la bola, l'ABREVIATURA oficial (dl., dt., dc., dj., dv., ds., dg.).
COLORS.splice(0, COLORS.length, ...[
  ['dilluns', 'dl.', '#e63946'], ['dimarts', 'dt.', '#f77f00'], ['dimecres', 'dc.', '#d99a00'], ['dijous', 'dj.', '#2f8a4c'],
  ['divendres', 'dv.', '#1d6fd6'], ['dissabte', 'ds.', '#5a3fd0'], ['diumenge', 'dg.', '#a03ab8']
].map(([w, t, c]) => ({w, t, c})));
COLOR_SAY.splice(0, COLOR_SAY.length,
  ['dilluns', 'dilunes', 'dillun', 'dillum', 'diluns'], ['dimarts', 'dimars', 'dimart', 'dimartes'], ['dimecres', 'dimecre', 'dimecras', 'dimekres'],
  ['dijous', 'dijou', 'dixous', 'digous'], ['divendres', 'divendre', 'dibendres', 'divendras'], ['dissabte', 'disabte', 'dissapte', 'disapte'],
  ['diumenge', 'diumenje', 'diumenche', 'dumenge']);
Object.keys(METAL).forEach(k => delete METAL[k]);
