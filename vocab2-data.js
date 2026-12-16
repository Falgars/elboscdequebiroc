// LA RESTA DE VOCABULARI AMB EL MOTLLE (8-12-2026, ella: «Fes tots els altres apartats de vocabulari amb el mateix estil»).
// Cada tema: 10 i 20 paraules (o 8 i 16 si no n'hi ha prou: la carpeta fàcil, la meitat). Icones del mòbil + dibuixos de Claude (provisionals: Gemini).
// Regles: cap porc ni senglar, cap símbol religiós ni cultural, cap bandera, cap alcohol.
(() => {
  const PAL = ['#fff0dc', '#e0f4ff', '#e3f6e6', '#ffeef3', '#fff8d6', '#f1e6ff', '#e9ecf2', '#efe6dc', '#e3ecff', '#ffe6e3'];
  let n = 0;
  const E = (w, t, c) => ({w, t, c: c || PAL[n++ % PAL.length], e: 1});
  const D = (w, d, c) => ({w, d, c: c || PAL[n++ % PAL.length]});
  const tx = (e, x = 50, y = 64, s = 40) => `<text x="${x}" y="${y}" font-size="${s}" text-anchor="middle" stroke="none">${e}</text>`;
  // botiga: tendal + aparador amb el producte
  const shop = (e, col = '#e85d4a') => `<rect x="16" y="36" width="68" height="52" fill="#fff8e8"/><path d="M10 22H90L86 40H14Z" fill="${col}"/><path d="M30 22L28 40M50 22V40M70 22L72 40" stroke="#fff" stroke-width="5"/><path d="M10 22H90L86 40H14Z" fill="none"/>` + tx(e, 50, 80, 30);
  // arbre genealògic: JO en verd, la persona de la paraula en taronja
  const P = {avi: [38, 12, 'm'], avia: [62, 12, 'f'], pare: [24, 38, 'm'], mare: [42, 38, 'f'], tia: [70, 38, 'f'], oncle: [88, 38, 'm'],
    jo: [12, 64, 'j'], germa: [28, 64, 'm'], germana: [44, 64, 'f'], cosi: [72, 64, 'm'], cosina: [88, 64, 'f'], fill: [8, 88, 'm'], filla: [24, 88, 'f'], nebot: [46, 88, 'm'], neboda: [62, 88, 'f']};
  const tree = t => '<g stroke-width="1.6" fill="none"><path d="M38 12H62M50 12V25M24 25H88M24 25V33M70 25V33M88 25V33M24 38H42M33 38V51M12 51H44M12 51V59M28 51V59M44 51V59M70 43V51H88M72 51V59M88 51V59M12 69V80M8 80H24M8 80V83M24 80V83M44 69V80H62M46 80V83M62 80V83"/></g>'
    + Object.entries(P).map(([k, [x, y, g]]) => { const f = k === t ? '#f97316' : g === 'j' ? '#22a55a' : '#c9ced8';
      return (g === 'f' ? `<path d="M${x - 5} ${y + 3}Q${x - 6} ${y - 6} ${x} ${y - 6}Q${x + 6} ${y - 6} ${x + 5} ${y + 3}Z" fill="#6b4a2a" stroke="none"/>` : '')
        + `<circle cx="${x}" cy="${y}" r="4.3" fill="${f}" stroke-width="1.2"/><path d="M${x - 5} ${y + 10}Q${x} ${y + 3} ${x + 5} ${y + 10}" fill="${f}" stroke-width="1.2"/>`; }).join('');
  // figureta (cap + cos), per als verbs de moviment
  const man = (x, y, body) => `<circle cx="${x}" cy="${y}" r="7" fill="#ffd6a8"/><path d="${body}" fill="none" stroke-width="5" stroke-linecap="round"/>`;
  const stairs = '<path d="M10 88H30V72H48V56H66V40H90V88Z" fill="#e8d8c0"/>';
  const door = '<rect x="54" y="16" width="34" height="72" rx="3" fill="#b07d4f"/><circle cx="80" cy="54" r="3" fill="#ffd84a"/>';
  const bottle = (c = '#7cc4f2') => `<path d="M42 14H58V26Q66 32 66 44V86H34V44Q34 32 42 26Z" fill="${c}"/><rect x="40" y="10" width="20" height="8" fill="#555"/>`;

  // DOS ARBRES DE FAMÍLIA (16-12-2026, ella): 1 «D'on vinc» (cap amunt: jo, germans, pares, avis, besavis) i
  // 2 «La meva família» (tiets i cosins al costat, fills i néts cap avall). Coordenades en 360 d'ample; JO sempre en taronja.
  const FAM = (() => {
    const T1 = {h: 400, n: {}}, T2 = {h: 410, n: {}};
    [0, 1, 2, 3, 4, 5, 6, 7].forEach(i => T1.n['b' + i] = [24 + i * 44.6, 40, i % 2, .86]);
    [[68, 0], [124, 1], [236, 0], [292, 1]].forEach(([x, f], i) => T1.n['a' + i] = [x, 136, f, 1.1]);
    Object.assign(T1.n, {pare: [124, 236, 0, 1.3], mare: [236, 236, 1, 1.3], germa: [68, 342, 0, 1.3], jo: [180, 342, 0, 1.45], germana: [292, 342, 1, 1.3]});
    Object.assign(T2.n, {tia: [42, 44, 1, 1.15], oncle: [112, 44, 0, 1.15], pare: [248, 44, 0, 1.15], mare: [318, 44, 1, 1.15],
      cosi: [42, 150, 0, 1.15], cosina: [112, 150, 1, 1.15], jo: [283, 150, 0, 1.4], fill: [236, 252, 0, 1.2], filla: [330, 252, 1, 1.2], net: [190, 352, 0, 1.1], neta: [282, 352, 1, 1.1]});
    const lines = (T, spec) => { const L = []; spec.forEach(([a, b, kids, yb]) => { const A = T.n[a], B = b && T.n[b], mx = B ? (A[0] + B[0]) / 2 : A[0], y0 = B ? A[1] : A[1] + 30 * A[3];
      if (B) L.push(`M${A[0] + 16 * A[3]} ${A[1]}H${B[0] - 16 * B[3]}`); L.push(`M${mx} ${y0}V${yb}`); const xs = kids.map(k => T.n[k][0]);
      L.push(`M${Math.min(mx, ...xs)} ${yb}H${Math.max(mx, ...xs)}`); kids.forEach(k => L.push(`M${T.n[k][0]} ${yb}V${T.n[k][1] - 30 * T.n[k][3]}`)); }); return L.join(''); };
    T1.l = lines(T1, [['b0', 'b1', ['a0'], 86], ['b2', 'b3', ['a1'], 86], ['b4', 'b5', ['a2'], 86], ['b6', 'b7', ['a3'], 86], ['a0', 'a1', ['pare'], 182], ['a2', 'a3', ['mare'], 182], ['pare', 'mare', ['germa', 'jo', 'germana'], 284]]);
    T2.l = lines(T2, [['tia', 'oncle', ['cosi', 'cosina'], 98], ['pare', 'mare', ['jo'], 98], ['jo', null, ['fill', 'filla'], 204], ['fill', null, ['net', 'neta'], 304]]);
    const W = {'el pare': [1, ['pare']], 'la mare': [1, ['mare']], 'el germà': [1, ['germa']], 'la germana': [1, ['germana']], 'l’avi': [1, ['a0', 'a2']], 'l’àvia': [1, ['a1', 'a3']],
      'el besavi': [1, ['b0', 'b2', 'b4', 'b6']], 'la besàvia': [1, ['b1', 'b3', 'b5', 'b7']], 'la tia': [2, ['tia']], 'l’oncle': [2, ['oncle']], 'el cosí': [2, ['cosi']], 'la cosina': [2, ['cosina']],
      'el fill': [2, ['fill']], 'la filla': [2, ['filla']], 'el nét': [2, ['net']], 'la néta': [2, ['neta']]};
    const NOM = {pare: 'el pare', mare: 'la mare', germa: 'el germà', germana: 'la germana', jo: 'jo', tia: 'la tia', oncle: 'l’oncle', cosi: 'el cosí', cosina: 'la cosina', fill: 'el fill', filla: 'la filla', net: 'el nét', neta: 'la néta'};
    const nom = k => NOM[k] || (k[0] === 'a' ? (T1.n[k][2] ? 'l’àvia' : 'l’avi') : (T1.n[k][2] ? 'la besàvia' : 'el besavi'));
    // una figura: cap, cabell (dona: llarg) i cos. cls = classe (gran) o colors (petit)
    const fig = (x, y, f, z, fill, hair) => `<g transform="translate(${x} ${y}) scale(${z})">${f ? `<path d="M-16 1Q-18 -24 0 -24Q18 -24 16 1Z" fill="${hair}"/>` : `<path d="M-12 -14Q-12 -25 0 -25Q12 -25 12 -14Z" fill="${hair}"/>`}<circle cy="-10" r="12" fill="${fill}"/><path d="M-18 26Q0 0 18 26Z" fill="${fill}"/></g>`;
    // dibuix petit (dins la casella dels jocs): l'arbre sencer, la persona de la paraula en taronja i JO en verd
    const mini = w => { const [t, ks] = W[w], T = t === 1 ? T1 : T2, sc = 100 / Math.max(360, T.h);
      return `<g transform="translate(${(100 - 360 * sc) / 2} ${(100 - T.h * sc) / 2}) scale(${sc})"><path d="${T.l}" fill="none" stroke="#8a7458" stroke-width="5"/>`
        + Object.entries(T.n).map(([k, [x, y, f, z]]) => fig(x, y, f, z, ks.includes(k) ? '#f97316' : k === 'jo' ? '#22a55a' : '#c9ced8', ks.includes(k) ? '#9a3d06' : '#7d8596')).join('') + '</g>'; };
    return {T1, T2, W, nom, fig, mini};
  })();
  window.FAMARB = FAM;
  const G = {
    cos: [E('la cara', '🙂'), E('l’ull', '👁️'), E('l’orella', '👂'), E('el nas', '👃'), E('la boca', '👄'), E('la dent', '🦷'), E('la mà', '✋'), E('el braç', '💪'), E('la cama', '🦵'), E('el peu', '🦶'),
      E('la llengua', '👅'), E('el dit', '👆'), E('el cabell', '🧑‍🦱'), E('el cor', '🫀'), E('els pulmons', '🫁'), E('el cervell', '🧠'), E('l’os', '🦴'), E('l’ungla', '💅'), E('la barba', '🧔'), E('la sang', '🩸')],
    salut: [E('la medicina', '💊'), E('la injecció', '💉'), E('el termòmetre', '🌡️'), E('la tireta', '🩹'), E('la mascareta', '😷'), E('la febre', '🤒'), E('el mal de cap', '🤕'), E('l’ambulància', '🚑'), E('l’estetoscopi', '🩺'), E('la crossa', '🩼'),
      E('la cadira de rodes', '🦽'), E('la radiografia', '🩻'), E('el refredat', '🤧'), E('el mareig', '😵‍💫'), E('el mal de panxa', '🤢'), E('la ferida', '🩸'), E('la recepta', '📝'), E('l’audiòfon', '🦻'), E('la pomada', '🧴'), E('el bastó', '🦯')],
    familia: ['el pare', 'la mare', 'el germà', 'la germana', 'l’avi', 'l’àvia', 'el besavi', 'la besàvia',   /* 16-12-2026 (ella): els 8 primers = arbre 1, els 8 següents = arbre 2 */
      'la tia', 'l’oncle', 'el cosí', 'la cosina', 'el fill', 'la filla', 'el nét', 'la néta'].map(w => D(w, FAM.mini(w))),
      /* (ANTIC, 16-12-2026) [D('el pare', tree('pare')), …, E('el nadó', '👶'), E('la família', '👨‍👩‍👧‍👦'), D('l’oncle', …), D('el nebot', …), D('la neboda', tree('neboda'))] */
    fruites: [E('la poma', '🍎'), E('el plàtan', '🍌'), E('la taronja', '🍊'), E('la pera', '🍐'), E('el raïm', '🍇'), E('la maduixa', '🍓'), E('la síndria', '🍉'), E('el préssec', '🍑'), E('la llimona', '🍋'), E('la pinya', '🍍'),
      E('el meló', '🍈'), E('la cirera', '🍒'), E('el kiwi', '🥝'), E('el mango', '🥭'), E('el coco', '🥥'), E('l’alvocat', '🥑'), E('el nabiu', '🫐'),
      D('la figa', '<path d="M50 20Q54 22 56 30Q74 44 74 64Q74 86 50 86Q26 86 26 64Q26 44 44 30Q46 22 50 20Z" fill="#6b3a6b"/><path d="M50 20V12" stroke-width="4"/><path d="M40 70Q50 76 60 70" fill="none" stroke="#c98ab8" stroke-width="2"/>'),
      D('la pruna', '<ellipse cx="50" cy="58" rx="26" ry="28" fill="#5b3a8c"/><path d="M50 32Q46 50 50 84" fill="none" stroke="#3d2563" stroke-width="2"/><path d="M50 32Q52 22 58 16" fill="none" stroke-width="3"/><path d="M58 18Q74 12 76 24Q64 28 58 18Z" fill="#5aad4a"/><ellipse cx="40" cy="48" rx="5" ry="8" fill="#fff" opacity=".35" stroke="none"/>'),
      D('la magrana', '<circle cx="50" cy="58" r="30" fill="#c0392b"/><path d="M42 30L44 20L50 26L56 20L58 30Z" fill="#c0392b"/><path d="M50 58m-14 0a14 12 0 1 0 28 0a14 12 0 1 0 -28 0" fill="#f6d5d0"/>' + [[44, 54], [50, 52], [56, 55], [46, 61], [53, 62], [58, 60], [42, 60]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.6" fill="#e63946" stroke="none"/>`).join(''))],
    verdures: [E('la pastanaga', '🥕'), E('l’enciam', '🥬'), E('el tomàquet', '🍅'), E('la patata', '🥔'), E('la ceba', '🧅'), E('l’all', '🧄'), E('el pebrot', '🫑'), E('el cogombre', '🥒'), E('el bròquil', '🥦'), D('el rave', '<circle cx="50" cy="62" r="22" fill="#d63a5c"/><path d="M50 84L50 94" stroke-width="3"/><path d="M50 40Q38 20 30 24Q34 38 50 40Q62 18 72 24Q66 38 50 40" fill="#4c9a3f"/><ellipse cx="42" cy="56" rx="5" ry="8" fill="#fff" opacity=".35" stroke="none"/>'),
      D('l’albergínia', '<path d="M60 24Q82 40 76 66Q70 90 46 86Q22 82 26 58Q30 40 50 30Z" fill="#5b2a86"/><path d="M48 30Q56 16 66 20Q70 30 60 34Q52 36 48 30Z" fill="#4c9a3f"/><path d="M60 22L66 12" stroke-width="4"/>'),
      D('el carbassó', '<path d="M18 70Q14 58 28 50L72 30Q86 24 90 36Q92 46 80 52L36 76Q22 82 18 70Z" fill="#3f7a35"/><path d="M30 64L78 40" fill="none" stroke="#7fbf6a" stroke-width="3" stroke-dasharray="6 5"/><path d="M84 32L92 24" stroke-width="5"/>'),
      D('la carbassa', '<ellipse cx="50" cy="60" rx="34" ry="26" fill="#f28c28"/><path d="M50 34Q38 60 50 86M50 34Q62 60 50 86M30 38Q18 60 30 82M70 38Q82 60 70 82" fill="none" stroke="#c96a12" stroke-width="2.5"/><path d="M50 34Q48 22 56 16" fill="none" stroke="#4c7a2a" stroke-width="5"/>'),
      E('els pèsols', '🫛'), E('les mongetes', '🫘'), E('el bitxo', '🌶️'),
      D('el porro', '<path d="M40 88V46H60V88Z" fill="#f6f3e6"/><path d="M40 88H60" stroke-width="3"/><path d="M42 88L40 96M50 88V97M58 88L60 96" stroke-width="2"/><path d="M40 48Q26 24 22 10M48 46Q44 24 46 8M56 46Q62 22 74 10M60 48Q76 34 86 30" fill="none" stroke="#3f7a35" stroke-width="7"/>'),
      D('la col', '<circle cx="50" cy="56" r="32" fill="#7fbf6a"/><path d="M50 24Q36 40 38 60Q40 78 50 88M50 24Q64 40 62 60Q60 78 50 88M22 48Q36 52 46 66M78 48Q64 52 54 66" fill="none" stroke="#3f7a35" stroke-width="2.5"/>'),
      D('els espinacs', '<path d="M50 90V56" stroke="#3f7a35" stroke-width="4"/><path d="M50 60Q20 58 18 30Q46 26 50 60Z" fill="#2f7a3a"/><path d="M50 60Q80 58 82 30Q54 26 50 60Z" fill="#3a8c44"/><path d="M50 56Q36 30 50 10Q64 30 50 56Z" fill="#2a6e33"/>'),
      D('la carxofa', '<path d="M50 14Q74 30 74 56Q72 80 50 84Q28 80 26 56Q26 30 50 14Z" fill="#7a9a4a"/><path d="M32 40Q50 52 68 40M28 56Q50 70 72 56M34 72Q50 80 66 72M50 14V84" fill="none" stroke="#4e6a2a" stroke-width="2.5"/><path d="M50 84V96" stroke-width="5"/>')],
    carn: [E('la carn', '🥩'), E('el pollastre', '🍗'), E('l’hamburguesa', '🍔'), E('el peix', '🐟'), E('la gamba', '🍤'), E('l’ou', '🥚'), E('la tonyina', '🥫'), E('el calamar', '🦑'),
      E('el cranc', '🦀'), E('la llagosta', '🦞'), E('l’ostra', '🦪'),
      D('el musclo', '<path d="M20 70Q16 46 40 30Q62 16 82 22Q88 40 70 62Q50 84 28 80Q22 78 20 70Z" fill="#2c2c4a"/><path d="M24 74Q50 56 80 26" fill="none" stroke="#6b6b8c" stroke-width="2.5"/><path d="M36 74Q60 56 82 34" fill="none" stroke="#f0a050" stroke-width="3"/>'),
      E('el gall dindi', '🦃'), E('la costella', '🍖'), E('el sushi', '🍣'), E('la broqueta', '🍢')],
    menjar: [E('el pa', '🍞'), E('la llet', '🥛'), E('l’aigua', '💧'), E('el formatge', '🧀'), E('l’arròs', '🍚'), E('la pasta', '🍝'), E('la sopa', '🍲'), E('el cafè', '☕'), E('el te', '🍵'), E('el suc', '🧃'),
      E('la galeta', '🍪'), E('el pastís', '🍰'), E('la xocolata', '🍫'), E('el gelat', '🍦'), E('la mantega', '🧈'), E('la sal', '🧂'), E('la mel', '🍯'), E('la pizza', '🍕'), E('l’amanida', '🥗'), E('l’entrepà', '🥪')],
    transports: [E('el cotxe', '🚗'), E('l’autobús', '🚌'), E('el tren', '🚆'), E('la bicicleta', '🚲'), E('la moto', '🏍️'), E('l’avió', '✈️'), E('el vaixell', '🚢'), E('el taxi', '🚕'), E('el metro', '🚇'), E('el camió', '🚚'),
      E('el tramvia', '🚋'), E('l’helicòpter', '🚁'), E('el patinet', '🛴'), E('la furgoneta', '🚐'), E('el cotxe de bombers', '🚒'), E('el cotxe de policia', '🚓'), E('el veler', '⛵'), E('el tractor', '🚜'), E('el coet', '🚀'), E('el monopatí', '🛹')],
    botigues: [E('els diners', '💰'), E('la moneda', '🪙'), E('el bitllet', '💶'), E('la targeta', '💳'), E('el tiquet', '🧾'), E('el preu', '🏷️'), E('el carro', '🛒'), D('la fleca', shop('🥖')), D('la fruiteria', shop('🍎', '#4c9a3f')), E('el caixer automàtic', '🏧'),
      D('la carnisseria', shop('🥩', '#c0392b')), D('la peixateria', shop('🐟', '#2563eb')), D('la llibreria', shop('📚', '#7b35b8')), D('la sabateria', shop('👞', '#8b5a2b')), D('la perruqueria', shop('✂️', '#db2777')),
      D('la floristeria', shop('💐', '#f59e0b')), D('la papereria', shop('✏️', '#0e9488')), D('la ferreteria', shop('🔨', '#4b5563')), D('la joieria', shop('💍', '#a16207')), E('la balança', '⚖️')],
    cuina: [E('el plat', '🍽️'), D('el got', '<path d="M28 20H72L66 86H34Z" fill="#e0f4ff"/><path d="M31 46H69L66 86H34Z" fill="#7cc4f2"/>'), E('la tassa', '☕'), E('la cullera', '🥄'),
      D('la forquilla', '<path d="M36 12V36Q36 48 50 48Q64 48 64 36V12M45 12V36M55 12V36" fill="none" stroke-width="4"/><path d="M46 48H54V90H46Z" fill="#c9ced8"/>'), E('el ganivet', '🔪'), E('la paella', '🍳'), E('l’olla', '🍲'),
      D('la nevera', '<rect x="26" y="8" width="48" height="84" rx="6" fill="#f3f6fa"/><path d="M26 38H74" stroke-width="3"/><path d="M66 18V30M66 46V64" stroke-width="4"/>'),
      D('el forn', '<rect x="16" y="20" width="68" height="64" rx="5" fill="#e5e7eb"/><rect x="24" y="38" width="52" height="38" rx="3" fill="#3b3b3b"/><path d="M30 30H70" stroke-width="4"/><circle cx="30" cy="28" r="1" stroke-width="4"/>' + '<path d="M34 62Q50 52 66 62" fill="none" stroke="#f28c28" stroke-width="3"/>'),
      D('el microones', '<rect x="10" y="28" width="80" height="48" rx="5" fill="#e5e7eb"/><rect x="18" y="36" width="48" height="32" rx="3" fill="#3b3b3b"/><circle cx="78" cy="44" r="4" fill="#fff"/><circle cx="78" cy="58" r="4" fill="#fff"/>'), E('l’aixeta', '🚰'),
      D('la pica', '<path d="M12 40H88V48H12Z" fill="#c9ced8"/><path d="M22 48H78L72 74H28Z" fill="#9aa3b5"/><path d="M50 40V22Q50 16 58 16H66V24" fill="none" stroke-width="5"/>'), E('el bol', '🥣'), D('l’ampolla', bottle()),
      D('el davantal', '<path d="M38 12H62V30Q76 34 78 46L74 90H26L22 46Q24 34 38 30Z" fill="#f59e0b"/><path d="M38 12Q30 8 22 22M62 12Q70 8 78 22" fill="none" stroke-width="3"/><rect x="38" y="56" width="24" height="16" fill="#fbbf24"/>'),
      D('el rentaplats', '<rect x="20" y="14" width="60" height="76" rx="5" fill="#e5e7eb"/><path d="M20 30H80" stroke-width="3"/><path d="M38 22H62" stroke-width="4"/><circle cx="50" cy="62" r="16" fill="#e0f4ff"/><path d="M42 58Q50 54 58 62M42 66Q50 62 58 70" fill="none" stroke="#5aa0d8" stroke-width="2"/>'),
      D('la torradora', '<rect x="18" y="40" width="64" height="44" rx="10" fill="#c9ced8"/><path d="M34 40V26Q34 20 40 20H46Q50 20 50 26V40M54 40V24Q54 18 60 18H66Q70 18 70 24V40" fill="#e8b96a"/><path d="M84 56H90" stroke-width="4"/>'), E('la tetera', '🫖'), E('la llauna', '🥫')],
    menjador: [D('la taula', '<rect x="10" y="38" width="80" height="10" rx="3" fill="#b07d4f"/><path d="M18 48V86M82 48V86" stroke-width="6"/>'), E('la cadira', '🪑'), E('el sofà', '🛋️'), E('la televisió', '📺'), E('el llum', '💡'), E('el quadre', '🖼️'), E('la planta', '🪴'), E('la finestra', '🪟'), E('la porta', '🚪'),
      D('la catifa', '<path d="M14 40H86L80 76H20Z" fill="#c0392b"/><path d="M26 48H74L70 68H30Z" fill="none" stroke="#fbbf24" stroke-width="3"/><path d="M14 40L10 36M30 40L28 36M50 40V36M70 40L72 36M86 40L90 36M20 76L16 82M40 76L38 82M60 76L62 82M80 76L84 82" stroke-width="2"/>'),
      D('la cortina', '<path d="M10 14H90" stroke-width="5"/><path d="M14 16Q20 50 14 88H44Q38 50 46 16Z" fill="#7b35b8"/><path d="M86 16Q80 50 86 88H56Q62 50 54 16Z" fill="#7b35b8"/>'),
      D('l’estanteria', '<rect x="18" y="10" width="64" height="82" fill="#b07d4f"/><path d="M18 36H82M18 62H82" stroke-width="4"/><rect x="24" y="16" width="6" height="18" fill="#2563eb"/><rect x="32" y="18" width="6" height="16" fill="#f59e0b"/><rect x="40" y="16" width="6" height="18" fill="#22a55a"/><rect x="58" y="44" width="16" height="16" fill="#db2777"/>'),
      E('el rellotge', '🕰️'), E('el gerro', '🏺'),
      D('les estovalles', '<path d="M8 50L50 30L92 50L50 70Z" fill="#fff"/><path d="M29 40L71 60M71 40L29 60" stroke="#e63946" stroke-width="2" stroke-dasharray="4 4"/><path d="M8 50L50 70L92 50V58L50 78L8 58Z" fill="#e5e7eb"/>'),
      D('el comandament', '<rect x="36" y="10" width="28" height="80" rx="10" fill="#3b3b3b"/><circle cx="50" cy="24" r="5" fill="#e63946"/>' + [[44, 40], [56, 40], [44, 52], [56, 52], [44, 64], [56, 64]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="#c9ced8" stroke="none"/>`).join('')),
      D('la xemeneia', '<path d="M12 20H88V30H82V90H18V30H12Z" fill="#b5651d"/><path d="M30 90V52Q30 40 50 40Q70 40 70 52V90Z" fill="#3b2a1e"/><path d="M40 88Q36 72 46 64Q46 74 52 72Q50 62 58 58Q64 72 60 88Z" fill="#f28c28" stroke="#e63946"/>'),
      E('la ràdio', '📻'), E('el telèfon', '☎️'),
      D('el radiador', '<rect x="14" y="30" width="72" height="50" rx="4" fill="#f3f6fa"/><path d="M26 34V76M38 34V76M50 34V76M62 34V76M74 34V76" stroke-width="3"/><path d="M30 24Q34 18 30 12M50 24Q54 18 50 12M70 24Q74 18 70 12" fill="none" stroke="#e63946" stroke-width="2.5"/>'),
      D('el ventilador', '<path d="M50 50V88M34 90H66" stroke-width="5"/><circle cx="50" cy="40" r="30" fill="#e0f4ff"/><path d="M50 40Q46 18 58 14Q62 30 50 40ZM50 40Q72 36 76 48Q60 54 50 40ZM50 40Q38 58 28 54Q34 40 50 40Z" fill="#7cc4f2"/><circle cx="50" cy="40" r="4" fill="#3b3b3b"/>')],
    habitacions: [E('el llit', '🛏️'), D('l’armari', '<rect x="20" y="8" width="60" height="84" rx="3" fill="#b07d4f"/><path d="M50 8V92" stroke-width="3"/><path d="M44 46V56M56 46V56" stroke-width="4"/>'),
      D('el coixí', '<path d="M14 34Q30 26 50 30Q70 26 86 34Q92 50 86 66Q70 74 50 70Q30 74 14 66Q8 50 14 34Z" fill="#f3f6fa"/><path d="M30 46Q50 52 70 46" fill="none" stroke="#c9ced8" stroke-width="2"/>'),
      D('la manta', '<path d="M12 24H88V80Q70 88 50 80Q30 88 12 80Z" fill="#5aa0d8"/><path d="M12 40H88M12 56H88M38 24V82M62 24V82" stroke="#fff" stroke-width="2" opacity=".6"/>'),
      E('el despertador', '⏰'), E('la dutxa', '🚿'), E('la banyera', '🛁'), E('el vàter', '🚽'), E('el mirall', '🪞'), E('el sabó', '🧼'),
      D('la tovallola', '<path d="M30 14H70V86H30Z" fill="#22a55a"/><path d="M30 70H70M30 76H70" stroke="#fff" stroke-width="3"/><path d="M24 14H76" stroke-width="5"/>'), E('el raspall de dents', '🪥'),
      D('la pasta de dents', '<path d="M18 40L74 30L80 60L24 70Z" fill="#f3f6fa"/><path d="M74 30L86 36L88 52L80 60Z" fill="#2563eb"/><path d="M18 40Q8 46 10 58Q14 66 24 70" fill="#f3f6fa"/><path d="M30 48L66 42" stroke="#e63946" stroke-width="4"/>'),
      E('la pinta', '🪮'), E('el paper de vàter', '🧻'),
      D('la rentadora', '<rect x="18" y="10" width="64" height="82" rx="6" fill="#f3f6fa"/><path d="M18 26H82" stroke-width="3"/><circle cx="30" cy="18" r="1" stroke-width="4"/><circle cx="50" cy="58" r="22" fill="#7cc4f2"/><path d="M34 62Q50 50 66 62" fill="none" stroke="#fff" stroke-width="3"/>'),
      D('el calaix', '<rect x="12" y="30" width="76" height="46" rx="3" fill="#b07d4f"/><path d="M12 53H88" stroke-width="3"/><path d="M42 42H58M42 65H58" stroke-width="4"/>'),
      D('la tauleta de nit', '<rect x="24" y="40" width="52" height="44" rx="3" fill="#b07d4f"/><path d="M24 62H76M44 51H56M44 73H56" stroke-width="3"/><path d="M40 40V30H60V40" fill="#ffd84a"/><path d="M36 30H64L58 14H42Z" fill="#fff8d6"/>'),
      D('el penjador', '<path d="M50 30V22Q50 14 57 14Q64 14 64 21" fill="none" stroke-width="4"/><path d="M50 30L12 66H88Z" fill="none" stroke-width="5"/>'),
      D('el llençol', '<path d="M10 30H90V84H10Z" fill="#fff"/><path d="M10 30H90V44H10Z" fill="#f9a8d4"/><path d="M10 84Q30 76 50 84Q70 92 90 84" fill="none" stroke="#c9ced8" stroke-width="2"/>')],
    jardi: [E('la flor', '🌷'), E('l’arbre', '🌳'), D('la gespa', '<path d="M8 90H92V70H8Z" fill="#4c9a3f"/>' + [12, 22, 32, 42, 52, 62, 72, 82, 90].map(x => `<path d="M${x} 72L${x - 4} 52M${x} 72L${x + 3} 48" stroke="#2f7a3a" stroke-width="3"/>`).join('')),
      D('la regadora', '<path d="M24 40H62V82H24Z" fill="#22a55a"/><path d="M62 52L86 30M82 26L92 36" fill="none" stroke-width="6"/><path d="M28 40Q42 24 58 40" fill="none" stroke-width="4"/><path d="M90 40Q92 50 88 56M94 38Q98 46 96 52" fill="none" stroke="#5aa0d8" stroke-width="2"/>'),
      D('la pala', '<path d="M50 8V62" stroke="#b07d4f" stroke-width="6"/><path d="M40 8H60" stroke-width="5"/><path d="M36 60H64V76Q64 92 50 94Q36 92 36 76Z" fill="#9aa3b5"/>'),
      D('el banc', '<path d="M10 40H90V48H10ZM10 54H90V62H10Z" fill="#b07d4f"/><path d="M18 62V84M82 62V84M18 48V54M82 48V54" stroke-width="6"/>'),
      D('la tanca', '<path d="M8 46H92M8 70H92" stroke-width="5"/>' + [16, 36, 56, 76].map(x => `<path d="M${x - 7} 88V28L${x} 18L${x + 7} 28V88Z" fill="#f3e2c4"/>`).join('')), E('el test', '🪴'),
      D('la piscina', '<rect x="10" y="40" width="80" height="44" rx="6" fill="#7cc4f2"/><path d="M18 56Q26 50 34 56T50 56T66 56T82 56M18 70Q26 64 34 70T50 70T66 70T82 70" fill="none" stroke="#fff" stroke-width="2.5"/><path d="M76 40V22M86 40V22M76 28H86M76 34H86" stroke-width="3"/>'),
      D('la mànega', '<path d="M20 70Q10 50 30 40Q52 30 60 50Q66 66 46 70Q30 72 34 56" fill="none" stroke="#22a55a" stroke-width="8"/><path d="M20 70L60 86" stroke="#22a55a" stroke-width="8"/><path d="M60 86L70 90" stroke="#f59e0b" stroke-width="8"/><path d="M76 84Q86 78 92 70M76 90Q88 90 94 84" fill="none" stroke="#5aa0d8" stroke-width="2"/>'),
      E('les tisores de podar', '✂️'), E('la font', '⛲'),
      D('el rasclet', '<path d="M50 8V70" stroke="#b07d4f" stroke-width="6"/><path d="M22 70H78" stroke-width="6"/><path d="M26 70V88M38 70V88M50 70V88M62 70V88M74 70V88" stroke-width="3"/>'),
      D('el carretó', '<path d="M12 40H70L62 68H22Z" fill="#e63946"/><circle cx="44" cy="80" r="10" fill="#3b3b3b"/><path d="M70 40L92 30M22 68L18 90M62 68L66 90" fill="none" stroke-width="4"/>'),
      D('el gronxador', '<path d="M14 92L30 10H70L86 92" fill="none" stroke="#b07d4f" stroke-width="6"/><path d="M42 12V66M58 12V66" stroke-width="2.5"/><path d="M36 66H64V72H36Z" fill="#e63946"/>'), E('la llavor', '🌱')],
    material: [E('el llapis', '✏️'), E('el bolígraf', '🖊️'), D('la goma', '<path d="M20 50L58 24L82 48L44 74Z" fill="#f9a8d4"/><path d="M20 50L44 74L44 82L20 58Z" fill="#db2777"/><path d="M44 74L82 48V56L44 82Z" fill="#e879b0"/><path d="M38 38L62 62" stroke="#2563eb" stroke-width="10" opacity=".75"/>'),
      E('la llibreta', '📓'), E('el llibre', '📖'), E('les tisores', '✂️'), E('el regle', '📏'), E('la motxilla', '🎒'),
      D('l’estoig', '<rect x="10" y="34" width="80" height="34" rx="14" fill="#2563eb"/><path d="M16 42H84" stroke="#fbbf24" stroke-width="3" stroke-dasharray="3 3"/><path d="M80 42L88 30" stroke-width="3"/><circle cx="88" cy="28" r="3" fill="#fbbf24"/>'),
      D('la cola', '<path d="M34 34H66V88H34Z" fill="#fff"/><path d="M34 54H66V72H34Z" fill="#22a55a"/><path d="M38 34L44 18H56L62 34Z" fill="#f59e0b"/><path d="M48 18L50 8L52 18" fill="#f59e0b"/>'),
      D('la maquineta', '<rect x="24" y="36" width="44" height="40" rx="4" fill="#e63946"/><path d="M68 44L88 56L68 68Z" fill="#c9ced8"/><circle cx="46" cy="56" r="9" fill="#3b3b3b"/>'), E('les ceres', '🖍️'), E('el pinzell', '🖌️'),
      D('la calculadora', '<rect x="24" y="8" width="52" height="84" rx="6" fill="#4b5563"/><rect x="30" y="16" width="40" height="18" fill="#c7f9cc"/>' + [40, 52, 64, 76].map(y => [36, 50, 64].map(x => `<rect x="${x - 5}" y="${y - 4}" width="10" height="8" rx="2" fill="#e5e7eb" stroke="none"/>`).join('')).join('')),
      E('l’ordinador', '💻'), D('la pissarra', '<rect x="8" y="16" width="84" height="56" rx="3" fill="#2f5d3a" stroke="#b07d4f" stroke-width="5"/><path d="M20 34Q30 26 40 36M50 30H76M20 52H60" fill="none" stroke="#fff" stroke-width="2.5"/><path d="M30 72L22 92M70 72L78 92" stroke-width="4"/>'),
      E('la carpeta', '📁'), E('el clip', '📎'), E('la xinxeta', '📌'), E('el full', '📄')],
    llocs: [D('l’aula', '<rect x="12" y="10" width="76" height="30" fill="#2f5d3a" stroke="#b07d4f"/><path d="M20 20H50M20 30H40" stroke="#fff" stroke-width="2"/>' + [[24, 58], [50, 58], [76, 58], [24, 80], [50, 80], [76, 80]].map(([x, y]) => `<path d="M${x - 10} ${y}H${x + 10}M${x - 8} ${y}V${y + 8}M${x + 8} ${y}V${y + 8}" stroke-width="3"/>`).join('')),
      D('el pati', '<path d="M6 92H94V52H6Z" fill="#e8d8c0"/><rect x="10" y="18" width="34" height="34" fill="#f3e2c4"/><path d="M14 26H22V34H14ZM30 26H38V34H30Z" fill="#7cc4f2"/><path d="M70 52V28" stroke="#6b4a2a" stroke-width="5"/><circle cx="70" cy="24" r="14" fill="#4c9a3f"/><circle cx="34" cy="74" r="7" fill="#fff"/>'),
      E('la biblioteca', '📚'), E('el menjador', '🍽️'),
      D('el gimnàs', '<path d="M18 50H82" stroke-width="6"/><rect x="10" y="34" width="10" height="32" rx="2" fill="#3b3b3b"/><rect x="80" y="34" width="10" height="32" rx="2" fill="#3b3b3b"/><rect x="22" y="38" width="8" height="24" rx="2" fill="#4b5563"/><rect x="70" y="38" width="8" height="24" rx="2" fill="#4b5563"/><path d="M10 82H90" stroke="#b07d4f" stroke-width="5"/>'),
      E('el lavabo', '🚻'), E('el laboratori', '🔬'), E('la sala d’ordinadors', '🖥️'),
      D('el passadís', '<path d="M10 10L36 34H64L90 10M10 90L36 66H64L90 90M36 34V66M64 34V66" fill="none" stroke-width="3"/><path d="M36 34H64V66H36Z" fill="#fff8d6"/><rect x="16" y="36" width="10" height="34" fill="#b07d4f" transform="skewY(20)"/>'),
      D('l’escala', stairs + '<path d="M10 88V68M30 72V52M48 56V36M66 40V20" stroke-width="3"/>'),
      E('la secretaria', '📋'), D('el despatx', '<rect x="10" y="44" width="80" height="10" fill="#b07d4f"/><path d="M16 54V88M84 54V88" stroke-width="5"/><rect x="34" y="18" width="34" height="24" rx="2" fill="#3b3b3b"/><path d="M50 42V44" stroke-width="3"/><path d="M14 38H30V44H14Z" fill="#fff"/>'),
      E('la consergeria', '🔑'), E('l’entrada', '🚪'), E('l’ascensor', '🛗'), E('la pista esportiva', '🏀')],
    natura: [E('la muntanya', '⛰️'), D('el riu', '<path d="M8 90H92V8H8Z" fill="#7fbf6a"/><path d="M30 8Q60 30 40 50Q20 70 60 92H80Q44 70 62 50Q82 28 50 8Z" fill="#5aa0d8"/><path d="M44 30Q50 34 54 30M40 66Q46 70 50 66" fill="none" stroke="#fff" stroke-width="2"/>'),
      E('el mar', '🌊'), E('la platja', '🏖️'), E('el bosc', '🌲'), E('l’arbre', '🌳'), E('la flor', '🌼'), E('la pedra', '🪨'),
      D('el llac', '<path d="M6 92H94V40H6Z" fill="#7fbf6a"/><ellipse cx="50" cy="66" rx="36" ry="16" fill="#5aa0d8"/><path d="M30 64Q36 60 42 64M56 70Q62 66 68 70" fill="none" stroke="#fff" stroke-width="2"/><path d="M8 40L28 18L44 40M40 40L62 14L86 40" fill="#9aa3b5"/>'),
      E('l’illa', '🏝️'), E('el volcà', '🌋'), E('el desert', '🏜️'),
      D('la cova', '<path d="M6 90Q10 30 50 18Q90 30 94 90Z" fill="#8b7b5a"/><path d="M28 90Q30 50 50 46Q70 50 72 90Z" fill="#2b2118"/><path d="M42 46L44 54M54 46L52 56" stroke="#8b7b5a" stroke-width="3"/>'),
      D('la cascada', '<path d="M6 40H40V92H6ZM60 40H94V92H60Z" fill="#8b7b5a"/><path d="M40 20H60V80H40Z" fill="#7cc4f2"/><path d="M44 24V76M50 22V78M56 24V76" stroke="#fff" stroke-width="2"/><ellipse cx="50" cy="84" rx="26" ry="8" fill="#5aa0d8"/><path d="M6 40H40V20H60V40" fill="none"/>'),
      E('l’herba', '🌿'), E('la fulla', '🍃'), E('el cactus', '🌵'), E('el bolet', '🍄'), E('la palmera', '🌴'), E('el camp', '🌾')],
    esports: [E('el futbol', '⚽'), E('el bàsquet', '🏀'), E('el tennis', '🎾'), E('la natació', '🏊'), E('el ciclisme', '🚴'), E('l’atletisme', '🏃'), E('el voleibol', '🏐'), E('l’handbol', '🤾'), E('l’esquí', '⛷️'), E('el rem', '🚣'),
      E('el rugbi', '🏉'), E('el beisbol', '⚾'), E('la boxa', '🥊'), E('el judo', '🥋'), E('el surf', '🏄'), E('l’hoquei', '🏑'), E('el ping-pong', '🏓'), E('el patinatge', '⛸️'), E('l’escalada', '🧗'), E('la gimnàstica', '🤸')],
    matesp: [E('la pilota', '⚽'), E('la raqueta', '🏸'), E('la porteria', '🥅'), E('les sabatilles', '👟'), E('la samarreta', '🎽'), E('el cronòmetre', '⏱️'), E('la medalla', '🥇'), E('el trofeu', '🏆'), E('les ulleres de natació', '🥽'),
      D('el xiulet', '<path d="M14 44H58Q76 44 76 60Q76 78 58 78Q42 78 40 62L14 60Z" fill="#c9ced8"/><circle cx="58" cy="60" r="7" fill="#3b3b3b"/><path d="M76 52L92 40" stroke="#e63946" stroke-width="4"/>'),
      D('el casc', '<path d="M14 62Q14 22 50 20Q86 22 86 62Z" fill="#2563eb"/><path d="M30 26Q32 44 30 62M50 20V62M70 26Q68 44 70 62" stroke="#fff" stroke-width="3"/><path d="M10 62H90" stroke-width="5"/>'),
      E('els guants de boxa', '🥊'), E('la corda', '🪢'),
      D('les peses', '<path d="M20 50H80" stroke-width="6"/><rect x="8" y="30" width="12" height="40" rx="3" fill="#3b3b3b"/><rect x="80" y="30" width="12" height="40" rx="3" fill="#3b3b3b"/><rect x="22" y="36" width="8" height="28" rx="2" fill="#4b5563"/><rect x="70" y="36" width="8" height="28" rx="2" fill="#4b5563"/>'),
      D('la cistella', '<rect x="20" y="8" width="60" height="40" fill="#fff"/><rect x="38" y="24" width="24" height="18" fill="none" stroke="#e63946"/><path d="M32 48H68" stroke="#f28c28" stroke-width="5"/><path d="M34 50L40 82H60L66 50M42 50L46 82M58 50L54 82M36 62H64M38 72H62" fill="none" stroke-width="1.6"/>'),
      E('els patins', '⛸️'), E('els esquís', '🎿'),
      D('la xarxa', '<path d="M10 30V86M90 30V86" stroke-width="5"/><path d="M10 34H90V62H10Z" fill="none" stroke-width="2"/><path d="M20 34V62M30 34V62M40 34V62M50 34V62M60 34V62M70 34V62M80 34V62M10 41H90M10 48H90M10 55H90" stroke-width="1.2"/><path d="M10 34H90" stroke-width="4"/>'),
      D('l’ampolla d’aigua', bottle('#22a55a')), D('el dorsal', '<path d="M18 22H82V84H18Z" fill="#fff"/><circle cx="26" cy="30" r="2" fill="#9aa3b5"/><circle cx="74" cy="30" r="2" fill="#9aa3b5"/>' + tx('7', 50, 72, 44).replace('stroke="none"', 'stroke="none" fill="#e63946" font-weight="800" font-family="sans-serif"'))],
    aficions: [E('la música', '🎵'), E('la lectura', '📚'), E('el cinema', '🎬'), E('la pintura', '🎨'), E('la fotografia', '📷'), E('la cuina', '🍳'), D('el ball', man(50, 24, 'M50 31V56M50 38L30 28M50 38L68 48M50 56L36 70L30 84M50 56L62 72L70 82') + '<path d="M74 16V34" stroke="#7c5cff" stroke-width="3"/><circle cx="70" cy="35" r="4.5" fill="#7c5cff" stroke="none"/><path d="M22 50V66" stroke="#ff7a45" stroke-width="3"/><circle cx="18" cy="67" r="4.5" fill="#ff7a45" stroke="none"/>'), E('els jocs de taula', '🎲'), E('els escacs', '♟️'), E('la jardineria', '🌱'),
      E('el cant', '🎤'), E('el teatre', '🎭'), E('la pesca', '🎣'), E('l’excursionisme', '🥾'), E('els videojocs', '🎮'), E('els trencaclosques', '🧩'), E('la costura', '🧵'), E('el punt de mitja', '🧶'), E('la guitarra', '🎸'), E('el piano', '🎹')],
    vdia: [E('menjar', '🍽️'), E('beure', '🥤'), E('dormir', '😴'), E('llegir', '📖'), E('escriure', '✍️'), E('cuinar', '🍳'), E('parlar', '🗣️'), E('escoltar', '👂'), E('mirar', '👀'), E('comprar', '🛒'),
      E('treballar', '💼'), E('pagar', '💳'), E('trucar', '📞'), E('netejar', '🧹'), E('dutxar-se', '🚿'), E('vestir-se', '👕'), E('obrir', '🔓'), E('tancar', '🔒'), E('despertar-se', '⏰'), E('rentar', '🧼')],
    vmov: [E('caminar', '🚶'), E('córrer', '🏃'),
      D('saltar', man(50, 22, 'M50 29V52M50 36L34 22M50 36L66 22M50 52L38 62L44 74M50 52L62 62L56 74') + '<path d="M20 92H80" stroke="#b07d4f" stroke-width="4"/><path d="M36 82L34 88M50 80V88M64 82L66 88" stroke-width="2"/>'),
      E('nedar', '🏊'), D('ballar', man(50, 24, 'M50 31V56M50 38L30 28M50 38L68 48M50 56L36 70L30 84M50 56L62 72L70 82') + '<path d="M74 16V34" stroke="#7c5cff" stroke-width="3"/><circle cx="70" cy="35" r="4.5" fill="#7c5cff" stroke="none"/><path d="M22 50V66" stroke="#ff7a45" stroke-width="3"/><circle cx="18" cy="67" r="4.5" fill="#ff7a45" stroke="none"/>'),
      D('pujar', stairs + man(40, 48, 'M40 55V72M40 60L30 66M40 60L50 54M40 72L34 72L34 80M40 72L48 66') + '<path d="M70 30L86 14M78 14H86V22" fill="none" stroke="#22a55a" stroke-width="5"/>'),
      D('baixar', '<path d="M90 88H70V72H52V56H34V40H10V88Z" fill="#e8d8c0"/>' + man(60, 48, 'M60 55V72M60 60L70 66M60 60L50 54M60 72L66 72L66 80M60 72L52 66') + '<path d="M16 14L30 28M30 20V28H22" fill="none" stroke="#e63946" stroke-width="5"/>'),
      D('seure', '<path d="M56 56H86M56 56V90M84 56V90M84 56V20" stroke="#b07d4f" stroke-width="5"/>' + man(66, 22, 'M66 29L70 50L50 52L48 78M68 36L54 46')),
      D('conduir', '<circle cx="50" cy="52" r="34" fill="none" stroke-width="7"/><circle cx="50" cy="52" r="8" fill="#3b3b3b"/><path d="M18 52H42M58 52H82M50 60V86" stroke-width="6"/>'), E('llançar', '🤾'),
      E('escalar', '🧗'), E('patinar', '⛸️'), E('pedalejar', '🚴'), E('remar', '🚣'), E('esquiar', '⛷️'),
      D('empènyer', '<rect x="56" y="40" width="34" height="48" fill="#e8b96a"/><path d="M56 52L90 76M90 52L56 76" stroke="#b07d4f" stroke-width="2"/>' + man(30, 28, 'M30 35L36 60L28 88M36 60L46 88M32 42L56 52M32 46L56 62') + '<path d="M6 88H94" stroke-width="3"/>'),
      D('estirar', '<path d="M64 52H94" stroke="#b07d4f" stroke-width="5"/>' + man(40, 28, 'M40 35L32 60L42 88M32 60L22 88M38 42L64 52M36 46L64 54') + '<path d="M6 90H94" stroke-width="3"/>'),
      E('girar', '🔄'),
      D('entrar', door + '<path d="M10 54H44M34 44L46 54L34 64" fill="none" stroke="#22a55a" stroke-width="6"/>'),
      D('sortir', door + '<path d="M46 54H12M22 44L10 54L22 64" fill="none" stroke="#e63946" stroke-width="6"/>')]
  };
  // ADJECTIUS (15-12-2026, ella: «omple Adjectius amb 10 i 20»): com estem (cares de les icones del mòbil, neutres); forma masculina
  G.adjectius = [E('content', '😊'), E('trist', '😢'), E('cansat', '😴'), E('enfadat', '😠'), E('malalt', '🤒'), E('sorprès', '😮'), E('espantat', '😨'), E('tranquil', '😌'), D('calent', '<path d="M34 30Q28 22 34 14M50 28Q44 20 50 10M66 30Q60 22 66 14" fill="none" stroke="#9aa7b4" stroke-width="4" stroke-linecap="round"/><rect x="18" y="38" width="64" height="8" rx="4" fill="#6b7a88"/><rect x="44" y="32" width="12" height="7" rx="3" fill="#4b5864"/><path d="M22 46H78V74Q78 84 68 84H32Q22 84 22 74Z" fill="#8c9aa8"/><path d="M22 52H10M78 52H90" stroke="#4b5864" stroke-width="6" stroke-linecap="round"/><path d="M30 92Q34 86 38 92Q42 86 46 92Q50 86 54 92Q58 86 62 92Q66 86 70 92" fill="#ff7a1a" stroke="#e2470f" stroke-width="2"/>')   /* 15-12-2026 (ella): olla bullint (abans 🥵) */, D('fred', '<path d="M22 40L50 28L78 40L78 74L50 88L22 74Z" fill="#bfe6ff"/><path d="M22 40L50 52L78 40L50 28Z" fill="#e6f6ff"/><path d="M50 52V88L78 74V40Z" fill="#8fd0f5"/><path d="M30 48L36 51M30 58L33 59.5" stroke="#fff" stroke-width="4" stroke-linecap="round"/><g stroke="#3a8fd1" stroke-width="3" stroke-linecap="round"><path d="M82 10V26M75 14L89 22M75 22L89 14"/></g><g stroke="#3a8fd1" stroke-width="2.5" stroke-linecap="round"><path d="M16 14V24M11.5 16.5L20.5 21.5M11.5 21.5L20.5 16.5"/></g>')   /* 15-12-2026 (ella): glaçó amb flocs de neu (abans 🥶) */,
    E('feliç', '😁'), E('preocupat', '😟'), E('pensatiu', '🤔'), E('avergonyit', '😳'), E('enamorat', '😍'), E('avorrit', '😑'), E('nerviós', '😬'), E('marejat', '😵'), E('confós', '😕'), E('afamat', '🤤')];
  const L = (G[TEMA.grp] || []).slice(0, TEMA.qt || 99);
  const key = w => w.replace(/^(el|la|els|les) |^l’/, '').replace(/-se$/, '').split(' ')[0].normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[·’]/g, '');
  COLORS.splice(0, COLORS.length, ...L);
  COLOR_SAY.splice(0, COLOR_SAY.length, ...L.map(k => { const b = key(k.w); return [b, b.replace(/ll/g, 'l'), b.replace(/x/g, 'ch')]; }));
  Object.keys(METAL).forEach(k => delete METAL[k]);
})();
