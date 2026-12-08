// ROBA I COMPLEMENTS (8-12-2026, ella): motlle de Colors. Dibuixos senzills fets per Claude (opció b), en un quadre de 100x100,
// dins d'una bola clara (`k.d`). Provisional: ella els pot canviar per imatges de Gemini.
// Roba: 10 bàsiques + 10 més. Complements: 10 bàsics + 10 més. TEMA.qt = quantes paraules (10 o 20); TEMA.grp = 'roba' o 'comp'.
(() => {
  const ROBA = [
    ['la samarreta', '#ffe3e3', '<path d="M30 20L42 13Q50 23 58 13L70 20L87 37L76 48L70 42V87H30V42L24 48L13 37Z" fill="#e63946"/><path d="M42 13Q50 23 58 13" fill="none"/>'],
    ['els pantalons', '#e3ecff', '<path d="M29 12H71L77 89H58L50 40L42 89H23Z" fill="#2e5fb8"/><path d="M29 21H71M50 21V40" fill="none"/>'],
    ['la camisa', '#e6f4ff', '<path d="M33 18L44 12L50 24L56 12L67 18L85 70L75 74L68 46V89H32V46L25 74L15 70Z" fill="#8cc8f5"/><path d="M44 12L42 24L50 24L58 24L56 12M50 24V89" fill="none"/><circle cx="54" cy="38" r="2.4" fill="#3b2a1e" stroke="none"/><circle cx="54" cy="54" r="2.4" fill="#3b2a1e" stroke="none"/><circle cx="54" cy="70" r="2.4" fill="#3b2a1e" stroke="none"/>'],
    ['el jersei', '#e3f6e6', '<path d="M31 18Q50 30 69 18L85 74L75 78L68 48V86H32V48L25 78L15 74Z" fill="#2f9e44"/><path d="M31 18Q50 30 69 18" fill="none"/><path d="M32 78H68M15 69L25 72M85 69L75 72" fill="none"/>'],
    ['la faldilla', '#f1e6ff', '<rect x="33" y="16" width="34" height="9" rx="2" fill="#5a3fd0"/><path d="M34 25H66L82 85H18Z" fill="#7b5cf0"/><path d="M42 25L36 85M50 25V85M58 25L64 85" fill="none"/>'],
    ['el vestit', '#ffe6f0', '<path d="M40 11H45Q50 19 55 11H60L62 36L82 88H18L38 36Z" fill="#e05a96"/><path d="M38 37H62" fill="none"/>'],
    ['la jaqueta', '#fff0dc', '<path d="M33 16L45 12Q50 18 55 12L67 16L85 66L75 70L68 46V78H32V46L25 70L15 66Z" fill="#f28c28"/><path d="M50 16V78M45 12L50 30L55 12" fill="none"/><path d="M36 58H45V66H36ZM55 58H64V66H55Z" fill="#d06a10"/>'],
    ['l’abric', '#efe6dc', '<path d="M32 14L44 10L50 32L56 10L68 14L85 72L75 74L70 50L73 92H27L30 50L25 74L15 72Z" fill="#8b5a2b"/><path d="M44 10L40 26L50 32L60 26L56 10M50 32V92" fill="none"/><circle cx="44" cy="48" r="2.6" fill="#3b2a1e" stroke="none"/><circle cx="44" cy="64" r="2.6" fill="#3b2a1e" stroke="none"/><circle cx="56" cy="48" r="2.6" fill="#3b2a1e" stroke="none"/><circle cx="56" cy="64" r="2.6" fill="#3b2a1e" stroke="none"/>'],
    ['els mitjons', '#fff8d6', '<path d="M36 10H58V58L78 68Q90 76 82 88H46Q34 86 36 72Z" fill="#f2c200"/><path d="M36 20H58M36 30H58" fill="none"/>'],
    ['les sabates', '#efe6dc', '<path d="M12 62Q14 48 28 50L48 54Q56 40 70 42L88 62Q92 72 86 74H14Q10 72 12 62Z" fill="#6b3f1d"/><path d="M12 70H88" fill="none"/><path d="M56 50Q64 48 70 52" fill="none" stroke="#c9a27a"/>'],
    ['els pantalons curts', '#e3f3ff', '<path d="M27 24H73L79 70H57L50 44L43 70H21Z" fill="#3d8bd9"/><path d="M27 32H73M50 32V44" fill="none"/>'],
    ['la brusa', '#ffeef3', '<path d="M31 18L43 13L50 30L57 13L69 18L82 40L72 46L68 40V86H32V40L28 46L18 40Z" fill="#f7a8c0"/><path d="M43 13L50 30L57 13" fill="none"/><path d="M44 26Q50 34 56 26Q52 30 50 30Q48 30 44 26Z" fill="#e05a96"/><path d="M32 78H68" fill="none"/>'],
    ['la dessuadora', '#e9ecf2', '<path d="M38 22Q36 6 50 6Q64 6 62 22" fill="#7d8597"/><path d="M31 20Q50 32 69 20L85 74L75 78L68 50V86H32V50L25 78L15 74Z" fill="#9aa3b5"/><path d="M38 60H62V76H38Z" fill="#7d8597"/><path d="M46 26V40M54 26V40" fill="none"/>'],
    ['el xandall', '#e3f6f1', '<path d="M33 14L45 10Q50 16 55 10L67 14L85 62L75 66L68 44V60H32V44L25 66L15 62Z" fill="#1d8f8a"/><path d="M50 14V60" fill="none"/><path d="M33 64H67L71 92H55L50 72L45 92H29Z" fill="#1d8f8a"/><path d="M19 48L29 44M81 48L71 44M33 70L31 90M67 70L69 90" fill="none" stroke="#fff" stroke-width="3"/>'],
    ['el pijama', '#eef0ff', '<path d="M33 12L45 8Q50 14 55 8L67 12L83 50L73 54L68 38V58H32V38L27 54L17 50Z" fill="#a9b8f5"/><path d="M33 62H67L71 92H55L50 74L45 92H29Z" fill="#a9b8f5"/><path d="M50 12V58" fill="none"/><g fill="#5a6fd0" stroke="none"><circle cx="40" cy="26" r="2.6"/><circle cx="60" cy="34" r="2.6"/><circle cx="41" cy="46" r="2.6"/><circle cx="59" cy="50" r="2.6"/><circle cx="40" cy="74" r="2.6"/><circle cx="62" cy="82" r="2.6"/></g>'],
    ['els calçotets', '#e3ecff', '<path d="M20 28H80L76 50Q62 54 58 74H42Q38 54 24 50Z" fill="#5b7fd6"/><path d="M20 36H80" fill="none"/>'],
    ['les calces', '#fff0f5', '<path d="M24 32H76Q70 54 56 70H44Q30 54 24 32Z" fill="#f2a0bf"/><path d="M45 38Q50 34 55 38Q50 44 45 38Z" fill="#e05a96"/>'],
    ['el banyador', '#e0f4ff', '<path d="M36 12H42Q50 30 58 12H64L66 48Q78 70 70 86H58Q50 74 42 86H30Q22 70 34 48Z" fill="#1aa3d9"/><path d="M34 52Q50 58 66 52" fill="none" stroke="#fff" stroke-width="3"/>'],
    ['les botes', '#efe6dc', '<path d="M34 10H58V60L80 68Q90 76 84 88H34Z" fill="#5c3a1c"/><path d="M34 80H84M34 22H58" fill="none"/>'],
    ['les bambes', '#eef6ff', '<path d="M12 60Q12 48 26 46L44 50L58 38Q72 36 80 50L88 62Q90 70 84 70H16Q12 68 12 60Z" fill="#3d7bf0"/><path d="M12 70H88V76H12Z" fill="#fff"/><path d="M46 48L52 56M52 44L58 52M58 40L64 48" fill="none" stroke="#fff"/><path d="M24 58Q40 66 60 58" fill="none" stroke="#fff"/>']
  ];
  const COMP = [
    ['la gorra', '#ffe6e3', '<path d="M20 62Q22 28 52 26Q80 28 80 62Z" fill="#e63946"/><path d="M76 62Q92 60 95 70H76Z" fill="#b52a35"/><circle cx="52" cy="25" r="3.4" fill="#b52a35"/><path d="M52 28Q44 44 46 62M52 28Q62 44 62 62" fill="none"/>'],
    ['el barret', '#fff4dc', '<ellipse cx="50" cy="68" rx="40" ry="11" fill="#c8962e"/><path d="M30 67Q29 30 50 30Q71 30 70 67Z" fill="#e0b04a"/><path d="M30 58Q50 64 70 58V66Q50 72 30 66Z" fill="#7a4a1f"/>'],
    ['la bufanda', '#e3f6e6', '<path d="M26 20Q50 42 74 20L74 34Q50 56 26 34Z" fill="#2f9e44"/><path d="M54 40H70V84H54Z" fill="#2f9e44"/><path d="M54 52H70M54 64H70M54 76H70" fill="none" stroke="#e8f8ea"/><path d="M56 84V92M61 84V92M66 84V92" fill="none"/>'],
    ['els guants', '#fff0dc', '<path d="M34 88V58L24 44Q20 38 26 36Q30 35 34 42L38 48V22Q38 16 43 16Q48 16 48 22V40V16Q48 10 53 10Q58 10 58 16V40V20Q58 14 63 14Q68 14 68 20V42V30Q68 25 72 25Q77 25 77 30V62Q77 74 70 80V88Z" fill="#f28c28"/><path d="M34 80H70" fill="none"/>'],
    ['el cinturó', '#efe6dc', '<rect x="6" y="42" width="88" height="16" rx="3" fill="#6b3f1d"/><rect x="36" y="36" width="24" height="28" rx="3" fill="#e8c34a"/><rect x="42" y="42" width="12" height="16" rx="2" fill="#efe6dc"/><path d="M48 50H64" fill="none"/><circle cx="74" cy="50" r="2" fill="#3b2a1e" stroke="none"/><circle cx="82" cy="50" r="2" fill="#3b2a1e" stroke="none"/>'],
    ['la bossa', '#ffe6f0', '<path d="M34 46Q34 16 50 16Q66 16 66 46" fill="none" stroke-width="5"/><path d="M20 44H80L86 88H14Z" fill="#d6336c"/><rect x="44" y="52" width="12" height="9" rx="2" fill="#e8c34a"/>'],
    ['les ulleres', '#eef3ff', '<circle cx="30" cy="56" r="16" fill="#dff1ff" stroke-width="5"/><circle cx="70" cy="56" r="16" fill="#dff1ff" stroke-width="5"/><path d="M46 52Q50 46 54 52M14 52L6 40M86 52L94 40" fill="none" stroke-width="5"/>'],
    ['el rellotge', '#eef3ff', '<rect x="38" y="6" width="24" height="26" rx="4" fill="#3b3b3b"/><rect x="38" y="68" width="24" height="26" rx="4" fill="#3b3b3b"/><circle cx="50" cy="50" r="22" fill="#fff" stroke-width="5"/><path d="M50 50V36M50 50L60 56" fill="none"/><rect x="72" y="46" width="5" height="8" fill="#3b3b3b"/>'],
    ['el paraigua', '#e3ecff', '<path d="M8 52Q12 12 50 10Q88 12 92 52Q83 44 73 52Q62 44 50 52Q38 44 27 52Q17 44 8 52Z" fill="#3d7bf0"/><path d="M50 10V82Q50 92 41 90Q36 88 37 82" fill="none" stroke-width="4"/><path d="M50 10Q40 30 27 52M50 10Q60 30 73 52" fill="none"/>'],
    ['la motxilla', '#e3f6f1', '<rect x="24" y="22" width="52" height="68" rx="16" fill="#1d8f8a"/><path d="M40 22Q40 10 50 10Q60 10 60 22" fill="none" stroke-width="4"/><rect x="32" y="56" width="36" height="24" rx="6" fill="#16726e"/><path d="M32 64H68" fill="none"/>'],
    ['la corbata', '#e3ecff', '<path d="M42 10H58L55 24H45Z" fill="#1e3a8a"/><path d="M45 24H55L64 74L50 90L36 74Z" fill="#2e4fb8"/><path d="M42 40L58 34M40 58L60 50M38 74L62 66" fill="none" stroke="#8fb0ff"/>'],
    ['el collaret', '#fff4dc', '<path d="M18 14Q20 64 50 66Q80 64 82 14" fill="none" stroke="#c8962e" stroke-width="4"/><path d="M50 66L60 78L50 92L40 78Z" fill="#3d9be9"/>'],
    ['les arracades', '#fff4dc', '<path d="M28 12V26M72 12V26" fill="none"/><circle cx="28" cy="46" r="18" fill="none" stroke="#c8962e" stroke-width="5"/><circle cx="72" cy="46" r="18" fill="none" stroke="#c8962e" stroke-width="5"/><circle cx="28" cy="70" r="6" fill="#e05a96"/><circle cx="72" cy="70" r="6" fill="#e05a96"/>'],
    ['l’anell', '#fff4dc', '<circle cx="50" cy="62" r="24" fill="none" stroke="#c8962e" stroke-width="8"/><path d="M38 30L44 20H56L62 30L50 42Z" fill="#9fe3ff"/><path d="M38 30H62M44 20L50 30L56 20" fill="none"/>'],
    ['la polsera', '#ffeef3', '<ellipse cx="50" cy="54" rx="36" ry="22" fill="none" stroke="#c8962e" stroke-width="7"/><g stroke-width="2"><circle cx="20" cy="46" r="6" fill="#e05a96"/><circle cx="36" cy="34" r="6" fill="#3d9be9"/><circle cx="54" cy="32" r="6" fill="#2f9e44"/><circle cx="72" cy="36" r="6" fill="#f2c200"/><circle cx="84" cy="50" r="6" fill="#e05a96"/></g>'],
    ['el mocador', '#e6f4ff', '<path d="M18 18H82V82H18Z" fill="#fff"/><path d="M26 26H74V74H26Z" fill="none" stroke="#3d7bf0" stroke-dasharray="5 4"/><path d="M18 82L82 18" fill="none" stroke="#8cc8f5"/>'],
    ['la cartera', '#efe6dc', '<rect x="14" y="30" width="72" height="48" rx="6" fill="#8b5a2b"/><path d="M14 44H86" fill="none"/><rect x="58" y="22" width="24" height="16" rx="2" fill="#8cc8f5"/><circle cx="76" cy="58" r="4" fill="#e8c34a"/>'],
    ['el moneder', '#ffeef3', '<path d="M18 46Q16 86 50 88Q84 86 82 46Z" fill="#d6336c"/><path d="M18 46H82" fill="none" stroke="#c8962e" stroke-width="5"/><circle cx="44" cy="38" r="6" fill="#e8c34a"/><circle cx="56" cy="38" r="6" fill="#e8c34a"/>'],
    ['les ulleres de sol', '#fff8d6', '<path d="M12 44H44Q46 68 28 70Q12 68 12 44Z" fill="#2b2b2b"/><path d="M56 44H88Q88 68 72 70Q54 68 56 44Z" fill="#2b2b2b"/><path d="M44 46Q50 40 56 46M12 44L4 34M88 44L96 34" fill="none" stroke-width="4"/><path d="M18 50L26 50M62 50L70 50" fill="none" stroke="#fff" stroke-width="3"/>'],
    ['la diadema', '#f1e6ff', '<path d="M14 80Q14 22 50 22Q86 22 86 80" fill="none" stroke="#7b5cf0" stroke-width="9"/><path d="M38 22Q30 10 40 10Q48 12 50 22Q52 12 60 10Q70 10 62 22Q50 30 38 22Z" fill="#e05a96"/>']
  ];
  const SAY = {samarreta: ['samarreta', 'samareta', 'samerreta'], pantalons: ['pantalons', 'pantalon', 'pantalones'], camisa: ['camisa', 'camissa'], jersei: ['jersei', 'jersey', 'yersei', 'gersei'],
    faldilla: ['faldilla', 'faldila', 'falda'], vestit: ['vestit', 'vestido', 'bestit'], jaqueta: ['jaqueta', 'xaqueta', 'chaqueta', 'jaketa'], abric: ['abric', 'abrig', 'abrik', 'labric'],
    mitjons: ['mitjons', 'mitjon', 'mitxons', 'michons'], sabates: ['sabates', 'sabata', 'sabatas'], curts: ['curts', 'curt', 'kurts'], brusa: ['brusa', 'blusa', 'brussa'],
    dessuadora: ['dessuadora', 'desuadora', 'suadora'], xandall: ['xandall', 'xandal', 'chandal', 'xandai'], pijama: ['pijama', 'pixama', 'piyama'], calcotets: ['calcotets', 'calsotets', 'calzoncillos'],
    calces: ['calces', 'calses', 'bragues'], banyador: ['banyador', 'bañador', 'banador'], botes: ['botes', 'bota', 'botas'], bambes: ['bambes', 'vambes', 'bamba'],
    gorra: ['gorra', 'gora'], barret: ['barret', 'baret'], bufanda: ['bufanda', 'bufando'], guants: ['guants', 'guant', 'guantes'], cinturo: ['cinturo', 'sinturo', 'cinturon'],
    bossa: ['bossa', 'bosa', 'bolsa'], ulleres: ['ulleres', 'ulleras', 'uyeres'], rellotge: ['rellotge', 'relotge', 'rellotje', 'relotje'], paraigua: ['paraigua', 'paraiguas', 'paragua'],
    motxilla: ['motxilla', 'motxila', 'mochila'], corbata: ['corbata', 'korbata'], collaret: ['collaret', 'colaret', 'collar'], arracades: ['arracades', 'arracada', 'aracades'],
    anell: ['anell', 'anel', 'lanell'], polsera: ['polsera', 'pulsera', 'polsere'], mocador: ['mocador', 'mucador', 'mocado'], cartera: ['cartera', 'kartera'], moneder: ['moneder', 'monedero', 'moneda'],
    sol: ['sol'], diadema: ['diadema', 'diademe']};
  const key = w => w.replace(/^(el|la|els|les) |^l’/, '').split(' ').pop().normalize('NFD').replace(/[̀-ͯ]/g, '').replace('ç', 'c');
  const L = (TEMA.grp === 'comp' ? COMP : ROBA).slice(0, TEMA.qt || 20);
  COLORS.splice(0, COLORS.length, ...L.map(([w, c, d]) => ({w, c, d})));
  COLOR_SAY.splice(0, COLOR_SAY.length, ...L.map(([w]) => { const k = key(w).replace('ç', 'c'); return SAY[k] || SAY[k.replace(/ç/g, 'c')] || [k]; }));
  Object.keys(METAL).forEach(k => delete METAL[k]);
  window.ALTRES = (TEMA.grp === 'comp' ? ROBA : COMP).slice(0, 10).map(([w, c, d]) => ({w, c, d}));   // L'intrús (Mitjà i Difícil): una peça de l'altra carpeta
})();
