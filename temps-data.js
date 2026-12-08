// TEMPS ATMOSFÈRIC (8-12-2026, ella): motlle de Colors, 10 i 20 paraules, NOMÉS NOMS amb article (les expressions «fa vent», «plou», «neva»… aniran a Gramàtica).
// «L'arc de Sant Martí» es queda (ella). Icones del mòbil + dibuixos de Claude on no n'hi ha (provisionals, Gemini).
(() => {
  const E = (w, t, c) => ({w, t, c, e: 1});
  const D = (w, c, d) => ({w, c, d});
  const cloud = (f = '#fff', y = 0) => `<path d="M24 ${58 + y}Q12 ${58 + y} 14 ${46 + y}Q16 ${36 + y} 28 ${38 + y}Q32 ${22 + y} 50 ${24 + y}Q66 ${24 + y} 68 ${38 + y}Q84 ${36 + y} 84 ${48 + y}Q84 ${58 + y} 74 ${58 + y}Z" fill="${f}"/>`;
  const L = [
    E('el sol', '☀️', '#fff8d6'), E('la pluja', '🌧️', '#e3ecff'), E('el núvol', '☁️', '#e0f4ff'), E('el vent', '💨', '#e9ecf2'), E('la neu', '❄️', '#e0f4ff'),
    E('la boira', '🌫️', '#e9ecf2'), E('la tempesta', '⛈️', '#e3ecff'), E('el llamp', '⚡', '#fff8d6'), E('la calor', '🥵', '#ffe6e3'), E('el fred', '🥶', '#e0f4ff'),
    D('el tro', '#e9ecf2', cloud('#9aa3b5', -8) + '<path d="M30 66Q26 74 30 82M44 66Q40 76 44 86M58 66Q54 74 58 82M72 66Q68 76 72 86" fill="none" stroke="#3b2a1e" stroke-width="3.5" stroke-linecap="round"/>'),
    E('l’arc de Sant Martí', '🌈', '#e6f4ff'),
    D('la calamarsa', '#e3ecff', cloud('#aab2bd', -10) + [[28, 66], [44, 72], [60, 66], [76, 72], [36, 84], [52, 88], [68, 84]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#fff"/>`).join('')),
    E('el gel', '🧊', '#e0f4ff'),
    D('la gelada', '#e6f4ff', '<path d="M10 86H90" fill="none" stroke="#6b8e5a" stroke-width="4"/><path d="M20 86Q18 60 24 44M34 86Q36 56 30 36M48 86Q46 58 54 40M62 86Q64 60 58 42M76 86Q74 58 82 44" fill="none" stroke="#6b8e5a" stroke-width="4" stroke-linecap="round"/><path d="M20 86Q18 60 24 44M34 86Q36 56 30 36M48 86Q46 58 54 40M62 86Q64 60 58 42M76 86Q74 58 82 44" fill="none" stroke="#fff" stroke-width="1.6" stroke-dasharray="2 4" stroke-linecap="round"/>' + [[24, 42], [30, 34], [54, 38], [58, 40], [82, 42]].map(([x, y]) => `<path d="M${x - 4} ${y}H${x + 4}M${x} ${y - 4}V${y + 4}M${x - 3} ${y - 3}L${x + 3} ${y + 3}M${x - 3} ${y + 3}L${x + 3} ${y - 3}" fill="none" stroke="#5aa0d8" stroke-width="1.6"/>`).join('')),
    D('la rosada', '#e3f6e6', '<path d="M50 90Q48 70 50 58" fill="none" stroke="#3f7a35" stroke-width="4"/><path d="M50 60Q16 56 14 24Q48 22 50 60Z" fill="#6bbf59"/><path d="M50 62Q84 58 86 30Q54 26 50 62Z" fill="#5aad4a"/><path d="M50 60Q32 44 20 30M50 62Q66 48 80 34" fill="none" stroke="#3f7a35" stroke-width="1.5"/>' + [[30, 40], [40, 50], [68, 44], [74, 38]].map(([x, y]) => `<path d="M${x} ${y - 6}Q${x + 5} ${y} ${x} ${y + 4}Q${x - 5} ${y} ${x} ${y - 6}Z" fill="#cfe9ff" stroke="#5aa0d8" stroke-width="1.5"/>`).join('')),
    D('el cel', '#e0f4ff', '<rect x="10" y="16" width="80" height="68" rx="14" fill="#7cc4f2"/><path d="M28 50Q20 50 22 43Q24 37 31 39Q34 30 44 32Q53 32 54 40Q62 39 62 46Q62 50 56 50Z" fill="#fff" stroke="none"/><circle cx="72" cy="32" r="7" fill="#ffd84a" stroke="none"/>'),
    E('la temperatura', '🌡️', '#ffeef3'),
    D('el bassal', '#efe6dc', '<path d="M12 64Q14 52 34 52Q46 46 62 50Q86 50 88 62Q90 76 66 78Q50 84 32 78Q10 76 12 64Z" fill="#7cb7e0"/><ellipse cx="50" cy="64" rx="18" ry="6" fill="none" stroke="#fff" stroke-width="2"/><ellipse cx="50" cy="64" rx="8" ry="2.5" fill="none" stroke="#fff" stroke-width="2"/>' + [[30, 24], [48, 16], [66, 26]].map(([x, y]) => `<path d="M${x} ${y}L${x - 3} ${y + 12}" fill="none" stroke="#5aa0d8" stroke-width="3" stroke-linecap="round"/>`).join('')),
    D('la sequera', '#fff4dc', '<circle cx="72" cy="24" r="10" fill="#ffc93c"/><path d="M8 50H92V88H8Z" fill="#c9965a"/><path d="M20 50L28 62L22 72L30 88M50 50L46 60L56 70L50 80L54 88M74 50L80 60L72 70L82 80M28 62L40 66M56 70L68 66M22 72L12 76" fill="none" stroke="#6b4a2a" stroke-width="2.5"/>')
  ];
  const M = L.slice(0, TEMA.qt || 20);
  const key = w => w.replace(/^(el|la) |^l’/, '').split(' ')[0].normalize('NFD').replace(/[̀-ͯ]/g, '');
  const SAY = {sol: ['sol'], pluja: ['pluja', 'pluya', 'pluia'], nuvol: ['nuvol', 'nubol', 'nuvo'], vent: ['vent', 'ven', 'bent'], neu: ['neu', 'new'], boira: ['boira', 'boyra'],
    tempesta: ['tempesta', 'tempestat'], llamp: ['llamp', 'lamp', 'llam'], calor: ['calor'], fred: ['fred', 'fret', 'freda'], tro: ['tro', 'trona'], arc: ['arc', 'marti', 'sant marti'],
    calamarsa: ['calamarsa', 'calamarza'], gel: ['gel', 'jel'], gelada: ['gelada', 'jelada'], rosada: ['rosada'], cel: ['cel', 'sel'], temperatura: ['temperatura'], bassal: ['bassal', 'basal'], sequera: ['sequera', 'sekera']};
  COLORS.splice(0, COLORS.length, ...M);
  COLOR_SAY.splice(0, COLOR_SAY.length, ...M.map(k => SAY[key(k.w)] || [key(k.w)]));
  Object.keys(METAL).forEach(k => delete METAL[k]);
})();
