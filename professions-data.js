// PROFESSIONS (8-12-2026, ella): motlle de Colors amb 10 i 20 paraules, EN MASCULÍ I FEMENÍ (opció b):
// al cofre, a Mira i escolta… surten les dues formes («l'infermer / la infermera», un home i una dona);
// als jocs, cada professió surt a l'atzar en masculí o en femení i el dibuix ho diu (un home o una dona). Cada partida es torna a sortejar (TEMA_REGEN).
// Dibuixos senzills fets per Claude (provisionals). Tons de pell variats. Sense símbols religiosos ni banderes. «Cuidador» tret (no és al DIEC; ella, 8-12-2026).
(() => {
  const SK = ['#f1c7a1', '#c98b5e', '#8d5a3b'];
  // una persona: pell, cabell (m = curt; f = llarg fins a les espatlles), roba; hat = barret que tapa el cabell de dalt
  const P = (g, skin, cloth, o = {}) => {
    const hair = o.hairC || ['#3b2a1e', '#1b1b1b', '#6b3f1d', '#c8962e'][o.h || 0];
    // amb barret, la dona porta CUA (cabell recollit): el cabell llarg sota un barret blanc semblava un vel (cap símbol religiós)
    const back = g !== 'f' ? '' : o.hat ? `<path d="M62 30Q80 30 80 48Q80 60 72 64Q74 50 64 42Z" fill="${hair}"/>` : `<path d="M30 40Q28 14 50 14Q72 14 70 40L72 62Q60 58 50 58Q40 58 28 62Z" fill="${hair}"/>`;
    const top = o.hat ? '' : g === 'f' ? `<path d="M35 32Q36 16 50 16Q64 16 65 32Q58 24 50 24Q42 26 35 32Z" fill="${hair}"/>` : `<path d="M35 32Q34 15 50 15Q66 15 65 32Q60 22 50 23Q40 22 35 32Z" fill="${hair}"/>`;
    return back + `<path d="M22 96Q24 62 50 60Q76 62 78 96Z" fill="${cloth}"/>` + `<rect x="45" y="48" width="10" height="12" fill="${skin}" stroke="none"/>`
      + `<circle cx="50" cy="35" r="15" fill="${skin}"/>` + top + `<circle cx="45" cy="36" r="1.8" fill="#1b1b1b" stroke="none"/><circle cx="55" cy="36" r="1.8" fill="#1b1b1b" stroke="none"/><path d="M45 42Q50 46 55 42" fill="none" stroke-width="2"/>` + (o.hat || '') + (o.x || '');
  };
  // [masculí, femení, color de fons, pell, roba, opcions]
  const PROF = [
    ['el metge', 'la metgessa', '#e6f4ff', 0, '#ffffff', {x: '<path d="M40 62Q38 78 46 80Q54 80 56 70" fill="none" stroke="#374151" stroke-width="2.5"/><circle cx="56" cy="68" r="4" fill="#9ca3af"/><path d="M50 60V96" fill="none" stroke-width="2"/>'}],
    ['l’infermer', 'la infermera', '#e0f4ff', 1, '#7cc4f0', {h: 1, x: '<path d="M44 60L50 70L56 60" fill="none" stroke-width="2"/><rect x="58" y="72" width="12" height="8" rx="2" fill="#fff" stroke-width="2"/>'}],
    ['el mestre', 'la mestra', '#e3f6e6', 2, '#f28c28', {h: 1, x: '<rect x="62" y="8" width="34" height="24" rx="2" fill="#1f6a36"/><path d="M68 20H90" fill="none" stroke="#fff" stroke-width="2.5"/><text x="79" y="18" text-anchor="middle" font-family="Arial" font-weight="700" font-size="9" fill="#fff" stroke="none">ABC</text>'}],
    ['el cuiner', 'la cuinera', '#fff4dc', 0, '#ffffff', {h: 2, hat: '<path d="M36 26Q30 8 42 10Q46 2 54 8Q66 4 64 24Z" fill="#fff"/><rect x="36" y="20" width="28" height="8" rx="2" fill="#fff"/>', x: '<circle cx="46" cy="70" r="2" fill="#374151" stroke="none"/><circle cx="54" cy="70" r="2" fill="#374151" stroke="none"/><circle cx="46" cy="80" r="2" fill="#374151" stroke="none"/><circle cx="54" cy="80" r="2" fill="#374151" stroke="none"/>'}],
    ['el cambrer', 'la cambrera', '#f1e6ff', 1, '#1f2937', {x: '<path d="M44 62L50 66L44 70ZM56 62L50 66L56 70Z" fill="#e63946"/><path d="M68 66H94" fill="none" stroke-width="3"/><path d="M76 66V54H86V66" fill="#bfe3ff" stroke-width="2"/>'}],
    ['el dependent', 'la dependenta', '#ffe6e3', 2, '#e63946', {h: 3, x: '<rect x="38" y="70" width="24" height="26" rx="2" fill="#fff4dc"/><rect x="56" y="64" width="12" height="7" rx="1.5" fill="#fff" stroke-width="2"/><path d="M76 70H94L92 94H78Z" fill="#f2c200"/><path d="M80 70Q80 62 85 62Q90 62 90 70" fill="none" stroke-width="2.5"/>'}],
    ['el conductor', 'la conductora', '#e3ecff', 0, '#3d7bf0', {h: 1, x: '<circle cx="50" cy="84" r="16" fill="none" stroke="#374151" stroke-width="5"/><path d="M34 84H66M50 84V100" fill="none" stroke="#374151" stroke-width="4"/>'}],
    ['el policia', 'la policia', '#e3ecff', 1, '#1e3a8a', {h: 1, hat: '<path d="M32 24Q50 10 68 24V28H32Z" fill="#1e3a8a"/><path d="M30 28H70" fill="none" stroke-width="4"/><circle cx="50" cy="20" r="3.5" fill="#facc15"/>', x: '<rect x="56" y="68" width="9" height="11" rx="2" fill="#facc15" stroke-width="2"/>'}],
    ['el pagès', 'la pagesa', '#fff8d6', 2, '#2f9e44', {hat: '<ellipse cx="50" cy="24" rx="26" ry="6" fill="#e0b04a"/><path d="M36 24Q36 8 50 8Q64 8 64 24Z" fill="#e0b04a"/><path d="M36 20H64" fill="none" stroke="#a5521b" stroke-width="3"/>', x: '<path d="M84 96V70M84 76Q76 70 78 64Q86 66 84 76M84 82Q92 76 92 70Q84 70 84 82" fill="#5bbf4a" stroke-width="2"/>'}],
    ['el netejador', 'la netejadora', '#e3f6f1', 0, '#1d8f8a', {h: 2, x: '<path d="M84 18V86" fill="none" stroke="#a5521b" stroke-width="4"/><path d="M74 86H94L96 98H72Z" fill="#9ca3af"/><rect x="60" y="80" width="14" height="16" rx="2" fill="#3d7bf0"/>'}],
    ['el paleta', 'la paleta', '#fff8d6', 1, '#f28c28', {hat: '<path d="M32 28Q32 10 50 10Q68 10 68 28Z" fill="#facc15"/><path d="M28 28H72" fill="none" stroke-width="4"/>', x: '<g fill="#c0392b" stroke-width="2"><rect x="74" y="78" width="12" height="8"/><rect x="86" y="78" width="12" height="8"/><rect x="80" y="70" width="12" height="8"/></g>'}],
    ['el mecànic', 'la mecànica', '#e3ecff', 2, '#2563eb', {h: 1, x: '<path d="M78 92L90 60M84 56Q90 50 96 56L92 62Q88 60 86 64" fill="#9ca3af" stroke-width="3"/><circle cx="40" cy="80" r="3" fill="#1b1b1b" stroke="none"/>'}],
    ['el perruquer', 'la perruquera', '#ffeef3', 0, '#d6336c', {h: 3, x: '<circle cx="80" cy="84" r="5" fill="none" stroke-width="3"/><circle cx="92" cy="84" r="5" fill="none" stroke-width="3"/><path d="M83 80L94 60M89 80L78 60" fill="none" stroke="#6b7280" stroke-width="3"/>'}],
    ['el jardiner', 'la jardinera', '#e3f6e6', 1, '#5bbf4a', {h: 2, x: '<rect x="38" y="66" width="24" height="30" rx="2" fill="#2f7a34"/><path d="M78 96L82 80H96L98 96Z" fill="#c0392b"/><path d="M89 80V66M89 70Q82 64 84 58Q92 62 89 70M89 74Q96 68 96 62Q88 64 89 74" fill="#2f9e44" stroke-width="2"/>'}],
    ['el forner', 'la fornera', '#fff4dc', 2, '#ffffff', {h: 1, hat: '<path d="M34 26Q34 12 50 12Q66 12 66 26Z" fill="#fff"/>', x: '<path d="M68 92Q66 72 84 64Q96 62 94 72Q90 90 72 96Z" fill="#d99a3a"/><path d="M76 80L82 76M80 86L86 82M84 74L90 70" fill="none" stroke-width="2"/>'}],
    ['el bomber', 'la bombera', '#ffe6e3', 0, '#1f2937', {hat: '<path d="M30 28Q30 6 50 6Q70 6 70 28Z" fill="#e63946"/><path d="M26 28H74" fill="none" stroke-width="4"/><rect x="45" y="10" width="10" height="10" rx="2" fill="#facc15" stroke-width="2"/>', x: '<path d="M30 76H70M30 86H70" fill="none" stroke="#facc15" stroke-width="4"/>'}],
    ['el fuster', 'la fustera', '#efe6dc', 1, '#8b5a2b', {h: 2, x: '<rect x="66" y="84" width="32" height="10" fill="#e0b04a"/><path d="M70 66H94M92 62V70" fill="none" stroke="#6b7280" stroke-width="4"/><path d="M70 62L70 80" fill="none" stroke="#6b3f1d" stroke-width="5"/>'}],
    ['el pintor', 'la pintora', '#f1e6ff', 2, '#ffffff', {h: 3, hat: '<path d="M34 26Q34 14 50 14Q66 14 66 26Z" fill="#fff"/>', x: '<circle cx="40" cy="74" r="3" fill="#3d7bf0" stroke="none"/><circle cx="58" cy="82" r="3" fill="#e63946" stroke="none"/><circle cx="46" cy="88" r="2.5" fill="#facc15" stroke="none"/><rect x="74" y="50" width="22" height="10" rx="3" fill="#7b5cf0"/><path d="M85 60V96" fill="none" stroke-width="3"/>'}],
    ['el pescador', 'la pescadora', '#e0f4ff', 0, '#facc15', {hat: '<path d="M30 30Q32 12 50 12Q68 12 70 30L76 32H24Z" fill="#facc15"/>', x: '<path d="M70 96L92 30" fill="none" stroke="#6b3f1d" stroke-width="3"/><path d="M92 30Q98 50 94 66" fill="none" stroke-width="1.5"/><path d="M90 68Q94 64 98 68Q94 72 90 68Z" fill="#3d7bf0" stroke-width="1.5"/>'}],
    ['l’electricista', 'l’electricista', '#fff8d6', 1, '#3d7bf0', {h: 1, x: '<circle cx="84" cy="62" r="10" fill="#fff59d"/><rect x="79" y="71" width="10" height="8" fill="#9ca3af"/><path d="M84 46V42M72 52L68 48M96 52L100 48" fill="none" stroke="#e0a100" stroke-width="3"/><path d="M38 70L46 80H40L46 92" fill="none" stroke="#facc15" stroke-width="3"/>'}]
  ].filter(Boolean);
  const SAY = {metge: ['metge', 'metgessa', 'metja', 'medico', 'metgesa'], infermer: ['infermer', 'infermera', 'enfermero', 'enfermera'], mestre: ['mestre', 'mestra', 'maestro', 'maestra'],
    cuiner: ['cuiner', 'cuinera', 'cuinero', 'cocinero'], cambrer: ['cambrer', 'cambrera', 'camarero', 'cambre'], dependent: ['dependent', 'dependenta', 'dependiente'], conductor: ['conductor', 'conductora'],
    policia: ['policia', 'polisia'], pages: ['pages', 'pagesa', 'pagès'], netejador: ['netejador', 'netejadora', 'netejado'], paleta: ['paleta', 'paleta', 'palete'], mecanic: ['mecanic', 'mecanica', 'mecanico'],
    perruquer: ['perruquer', 'perruquera', 'peluquero', 'peluquera'], jardiner: ['jardiner', 'jardinera', 'jardinero'], forner: ['forner', 'fornera', 'forne'], bomber: ['bomber', 'bombera', 'bombero'],
    fuster: ['fuster', 'fustera', 'fuste'], pintor: ['pintor', 'pintora'], pescador: ['pescador', 'pescadora'], electricista: ['electricista', 'electrisista']};
  const key = w => w.replace(/^(el|la) |^l’/, '').normalize('NFD').replace(/[̀-ͯ]/g, '');
  const L = PROF.slice(0, TEMA.qt || 20);
  const GAME = /colors-joc\.html/.test(location.pathname);
  // dues persones, un home i una dona, una al costat de l'altra (cofre, Mira i escolta, vocabulari)
  const both = ([m, f, c, sk, cl, o]) => ({w: m === f ? m : m + ' / ' + f, c, d: `<g transform="translate(-8 16) scale(.72)">${P('m', SK[sk], cl, o)}</g><g transform="translate(36 16) scale(.72)">${P('f', SK[(sk + 1) % 3], cl, o)}</g>`});
  const one = ([m, f, c, sk, cl, o], g) => ({w: g === 'f' ? f : m, c, d: P(g, SK[sk], cl, o)});
  const make = () => L.map(it => GAME ? one(it, Math.random() < .5 ? 'm' : 'f') : both(it));
  COLORS.splice(0, COLORS.length, ...make());
  // cada partida, un altre sorteig de masculí / femení
  window.TEMA_REGEN = () => { const n = make(); n.forEach((k, i) => Object.assign(COLORS[i], k)); };
  COLOR_SAY.splice(0, COLOR_SAY.length, ...L.map(([m]) => SAY[key(m)] || [key(m)]));
  Object.keys(METAL).forEach(k => delete METAL[k]);
})();
