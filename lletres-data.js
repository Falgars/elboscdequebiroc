// L'ABECEDARI (9-12-2026, ella): 1a carpeta de Gramàtica, amb el motlle de Colors. Dues meitats: A-M (ab1) i N-Z (ab2), 13 lletres cadascuna.
// Dins la bola, la LLETRA (majúscula i minúscula); la paraula és el NOM de la lletra (a, be, ce…), segons l'IEC.
(() => {
  const L = [
    ['a', 'Aa', '#e63946'], ['be', 'Bb', '#f77f00'], ['ce', 'Cc', '#d99a00'], ['de', 'Dd', '#2a9d8f'], ['e', 'Ee', '#2f8a4c'], ['efa', 'Ff', '#1d6fd6'],
    ['ge', 'Gg', '#5a3fd0'], ['hac', 'Hh', '#a03ab8'], ['i', 'Ii', '#d6336c'], ['jota', 'Jj', '#7a5230'], ['ca', 'Kk', '#c2410c'], ['ela', 'Ll', '#0f766e'], ['ema', 'Mm', '#4338ca'],
    ['ena', 'Nn', '#e63946'], ['o', 'Oo', '#f77f00'], ['pe', 'Pp', '#d99a00'], ['cu', 'Qq', '#2a9d8f'], ['erra', 'Rr', '#2f8a4c'], ['essa', 'Ss', '#1d6fd6'],
    ['te', 'Tt', '#5a3fd0'], ['u', 'Uu', '#a03ab8'], ['ve', 'Vv', '#d6336c'], ['ve doble', 'Ww', '#7a5230'], ['ics', 'Xx', '#c2410c'], ['i grega', 'Yy', '#0f766e'], ['zeta', 'Zz', '#4338ca']];
  const S = [['a', 'ah', 'à'], ['be', 'bé', 'b'], ['ce', 'cé', 'se', 'c'], ['de', 'dé', 'd'], ['e', 'é', 'è', 'eh'], ['efa', 'efe', 'ef', 'f'],
    ['ge', 'gé', 'je', 'g'], ['hac', 'ac', 'hache', 'h'], ['i', 'í', 'y'], ['jota', 'yota', 'j'], ['ca', 'ka', 'k'], ['ela', 'ele', 'el', 'l'], ['ema', 'eme', 'em', 'm'],
    ['ena', 'ene', 'en', 'n'], ['o', 'ó', 'ò', 'oh'], ['pe', 'pé', 'p'], ['cu', 'ku', 'q'], ['erra', 'erre', 'era', 'r'], ['essa', 'ese', 'esa', 's'],
    ['te', 'té', 't'], ['u', 'ú', 'uh'], ['ve', 'vé', 'be baixa', 've baixa', 'v'], ['ve doble', 'be doble', 'uve doble', 'w'], ['ics', 'iks', 'equis', 'x'], ['i grega', 'y grega', 'griega', 'y'], ['zeta', 'seta', 'ceta', 'z']];
  // 9-12-2026 (ella): «l'abecedari no es pot separar, millor aprendre'l junt» → tema `ab` amb les 26 (ab1/ab2 es conserven, sense enllaç)
  const a = TEMA.id === 'ab2' ? 13 : 0, n = TEMA.id === 'ab' ? 26 : 13;
  COLORS.splice(0, COLORS.length, ...L.slice(a, a + n).map(([w, t, c]) => ({w, t, c})));
  COLOR_SAY.splice(0, COLOR_SAY.length, ...S.slice(a, a + n));
  Object.keys(METAL).forEach(k => delete METAL[k]);
})();
