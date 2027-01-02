/* LA PARADETA D'EN PAU · setmana pilot (2-1-2027). No publicat. En Pau té 20 anys; la paradeta, al costat del roure, era de l'àvia (jubilada, de viatge). Investiga l'usuari. NO dir la solució a la mestra. */
(() => {
  const {a, qd, el, R, O} = HISTORIES, B = HISTORIES.B;
  /* en Pau, 20 anys: cabells despentinats, dessuadora verda amb caputxa i davantal */
  const s2 = 'stroke="#2a1a0e" stroke-width="1.800" stroke-linejoin="round" stroke-linecap="round"';
  B.PAU20 = B.PAUD.replace(/<path d="M38 40Q36 14[^>]*>/, '<path d="M37 41Q31 24 42 17Q44 8 54 11Q62 4 69 11Q80 10 81 20Q88 28 82 41Q80 32 74 30Q70 34 64 29Q58 35 52 30Q44 32 37 41z" fill="#4a2c17" stroke="#1a110c" stroke-width="1.300"/>').replace('<ellipse cx="60" cy="42" rx="21" ry="24"', '<path d="M36 74Q60 92 84 74L80 62Q60 74 40 62z" fill="#256e32" ' + s2 + '/><ellipse cx="60" cy="42" rx="20.500" ry="22.500"').replace('<path d="M55 56h10"', '<path d="M54 54q6 3 12 0"').replace('</svg>', `<path d="M45 92H75V104L82 110V168H38V110L45 104z" fill="#e0a046" ${s2}/><path d="M49 126H71V142Q60 148 49 142z" fill="#c98a2c" ${s2}/><path d="M53 78v11M67 78v11" stroke="#fffaf0" stroke-width="2.200" stroke-linecap="round"/></svg>`);
  const roure = `<path d="M-8 262Q14 200 8 104H60Q56 200 84 262z" fill="#7a5230" ${O}/><ellipse cx="34" cy="176" rx="11" ry="15" fill="#4a2f1a"/><path d="M-90 92Q-80 18 0 2T122 34Q128 84 76 92T-90 92z" fill="#3f7f4a" ${O}/>`;
  const coses = (y) => `<g ${O}><rect x="166" y="${y - 26}" width="11" height="26" fill="#c9503a"/><rect x="178" y="${y - 32}" width="11" height="32" fill="#3f86b8"/><rect x="190" y="${y - 23}" width="11" height="23" fill="#f2b84b"/><path d="M300 ${y}q-15 -12 -6 -25v-7h12v7q9 13 -6 25z" fill="#5f9f8a"/><rect x="316" y="${y - 30}" width="25" height="30" fill="#b9743a"/><rect x="321" y="${y - 25}" width="15" height="20" fill="#dff0f8"/></g>`;
  const para = (x = '', m = 1) => qd('#cfe3ee', `<path d="M-200 190Q100 160 560 186V640H-200z" fill="#7fb069"/><path d="M-200 232Q160 210 560 236V640H-200z" fill="#93c17a"/>${roure}<path d="M140 84V236M352 84V236" stroke="#7a4a24" stroke-width="8"/>${R(6, i => `<path d="M${126 + i * 40} 46h40v40q-20 15 -40 0z" fill="${i % 2 ? '#fff8e6' : '#e88232'}" ${O}/>`)}${m ? x : ''}<rect x="132" y="196" width="228" height="13" rx="3" fill="#b9743a" ${O}/><path d="M140 209H352V262H140z" fill="#a8672f" ${O}/><path d="M140 226H352M140 244H352" stroke="#8a5226" stroke-width="2.500"/>${coses(196)}${m ? '' : x}`).replace('xMidYMid', 'xMaxYMid');
  const capsa = (x, y, e = 1) => `<g transform="translate(${x} ${y}) scale(${e})"><rect x="-32" y="-34" width="64" height="44" rx="4" fill="#9a5f2e" ${O}/><path d="M-32 -20H32" ${O}/><path d="M-32 -30v36M32 -30v36" stroke="#d9a03a" stroke-width="5"/><path d="M-6 -18v-5a6 6 0 0 1 12 0v5" fill="none" stroke="#2a1a0e" stroke-width="3"/><rect x="-9" y="-19" width="18" height="15" rx="3" fill="#ffd257" ${O}/></g>`;
  const pau = (x, y, w = 74, g) => a('PAU20', x, y, w, g), lei = (x, y, w = 74, g) => a('LEI', x, y, w, g);
  const paper = (x, y, g = -7, e = 1) => `<g transform="translate(${x} ${y}) rotate(${g}) scale(${e})"><path d="M-46 -52H40L46 52H-42z" fill="#f6e7c0" ${O}/><path d="M-32 -34H14M-32 -17H30M-32 0H8M-32 17H28M-32 34H2" stroke="#9a8a68" stroke-width="5" stroke-linecap="round"/><ellipse cx="22" cy="20" rx="15" ry="10" fill="#bcd3e0"/></g>`;
  const edifici = qd('#cfe9f5', `<rect x="96" y="20" width="176" height="226" fill="#f0c9a0" ${O}/><path d="M84 22H284" stroke="#a8603a" stroke-width="11" stroke-linecap="round"/>${R(8, i => `<rect x="${116 + i % 2 * 84}" y="${38 + (i >> 1) * 48}" width="52" height="30" fill="${i === 3 ? '#ffe9a8' : '#dff0f8'}" ${O}/>`)}<rect x="164" y="214" width="40" height="34" fill="#8a4a2c" ${O}/><path d="M-200 246H560V640H-200z" fill="#c9bfa8"/>${pau(20, 118, 74)}`);
  const mobil = qd('#f6dfc0', `<path d="M-200 214H560V640H-200z" fill="#a8672f"/><rect x="128" y="30" width="104" height="196" rx="16" fill="#33363f" ${O}/><rect x="136" y="46" width="88" height="158" rx="5" fill="#fffaf0"/>${`<svg x="148" y="50" width="64" height="72" viewBox="28 2 64 84">${B.VEI.replace(/^<svg[^>]*>|<\/svg>$/g, '')}</svg>`}<rect x="144" y="132" width="72" height="30" rx="15" fill="#5a9e5f"/><path d="M158 147v-4M166 153v-12M174 156v-18M182 152v-10M190 155v-16M198 150v-6" stroke="#fff" stroke-width="4" stroke-linecap="round"/><path d="M262 150l34 -26v52z" fill="#fff8e6" ${O}/><path d="M312 134q12 16 0 32" fill="none" stroke="#2a1a0e" stroke-width="5" stroke-linecap="round"/>${capsa(64, 204, .9)}`);

  /* ESCENA: la paradeta per fer-hi lloc (340×330) */
  const FONS = `<rect x="-200" y="-300" width="740" height="900" fill="#cfe3ee"/><path d="M-200 214Q120 190 540 214V700H-200z" fill="#93c17a"/><g transform="translate(18 0)"><path d="M-60 300Q-20 200 -24 60H30Q30 200 56 300z" fill="#7a5230" ${O}/><path d="M-90 70Q-80 -30 20 -36T104 14Q96 66 40 72T-90 70z" fill="#3f7f4a" ${O}/><ellipse cx="8" cy="176" rx="18" ry="23" fill="#3a2414"/></g>
    <path d="M92 60V286M328 60V286" stroke="#7a4a24" stroke-width="9"/>${R(5, i => `<path d="M${82 + i * 51} 24h51v42q-25 17 -51 0z" fill="${i % 2 ? '#fff8e6' : '#e88232'}" ${O}/>`)}<path d="M96 128H324" stroke="#8a5a34" stroke-width="10"/><rect x="84" y="206" width="252" height="15" rx="3" fill="#b9743a" ${O}/><path d="M98 221V292M322 221V292" stroke="#7a4a24" stroke-width="10"/><path d="M148 206q-4 -30 2 -36h40q6 6 2 36z" fill="#d9b06a" ${O}/><path d="M152 172q18 -26 36 0" fill="none" stroke="#8a5a2b" stroke-width="5"/><path d="M148 184h44M147 195h46" stroke="#a8783a" stroke-width="2.500"/><path d="M288 66V92" stroke="#2a1a0e" stroke-width="3"/><path d="M281 92q7 12 14 0" fill="none" stroke="#2a1a0e" stroke-width="4"/>`;
  const LLOCS = [
    {x: 256, y: 184, f: ['Posa-ho damunt de la taula.', 'No ho posis a sota. Posa-ho a sobre, a la dreta.', 'Deixa-ho al costat del cistell, on ho vegi tothom.']},
    {x: 170, y: 262, f: ['Posa-ho sota la taula.', 'No ho posis a sobre. Posa-ho a sota.', 'Deixa-ho a terra, entre les potes de la taula.']},
    {x: 170, y: 190, f: ['Posa-ho dins del cistell.', 'Posa-ho damunt de la taula, però a dins d’una cosa.', 'Deixa-ho on hi portaríem la fruita.']},
    {x: 126, y: 102, f: ['Posa-ho al prestatge.', 'Posa-ho més amunt de la taula, a l’esquerra.', 'Deixa-ho a la fusta de dalt, que no ho agafi ningú.']},
    {x: 288, y: 114, f: ['Penja-ho del ganxo.', 'No ho deixis enlloc. Penja-ho.', 'Deixa-ho de manera que no toqui ni la taula ni el prestatge.']},
    {x: 27, y: 176, f: ['Posa-ho dins del forat del roure.', 'No ho posis a la parada. Posa-ho dins de l’arbre.', 'Amaga-ho on viuria un esquirol.']},
    {x: 256, y: 262, f: ['Posa-ho sota la taula, a la dreta.', 'Posa-ho a terra, a la dreta.', 'Deixa-ho a terra, tan lluny del roure com puguis.']}];
  LLOCS[1].f[0] = 'Posa-ho sota la taula, al costat del roure.'; LLOCS[1].f[1] = 'Posa-ho a terra, sota el cistell.'; LLOCS[1].f[2] = 'Deixa-ho a terra, just a sota del cistell.'; LLOCS[1].x = 150;

  const niv = (s, f) => s.trim().split(/\n\s*--\s*\n/).map(b => b.trim().split('\n').map(l => f(l.trim())));
  const NO = s => niv(s, l => { const [f, ...o] = l.split('|'), m = f.match(/^(.*)\{(.+)\}(.*)$/); return [m[1], m[2], m[3], o]; });
  const PR = s => niv(s, l => { const [r, q, ...o] = l.split('|'); return {r, q, o}; });
  const SN = s => niv(s, l => { const [f, c] = l.slice(1).split('|'); return l[0] === '+' ? [f, 1] : [f, 0, c]; });

  const neg = e => el(`<text x="30" y="46" font-size="44" text-anchor="middle">${e}</text><path d="M8 50L52 10" stroke="#c9302c" stroke-width="7" stroke-linecap="round"/>`);
  const caps = [
    {t: 'Fem lloc', i: 'Escolta i toca el lloc.', p: 'escena', fons: FONS, llocs: LLOCS, fi: 0, troba: ['📕', '🎩', '🧣', '☂️'], s: ['Avui la Leila m’ha portat una capsa.', 'Està tancada amb un cadenat de números, i no els sap.', 'La paradeta és plena de coses! M’ajudes a fer lloc?'], d: para(pau(160, 96, 70) + lei(262, 96, 70, 1) + capsa(246, 186, .8)),
      e: [neg('🎵'), 'la música', 'No feia música.'], qui: 'La Leila diu:', no: ['radio', 'tambor'], dema: 'Demà la Leila torna. Li farem preguntes!'},
    {t: 'Parlem amb la Leila', i: 'Llegeix què diu la Leila i tria la pregunta.', p: 'pregunta', qui_: 'LEI', s: ['La Leila ha tornat.', 'La capsa era del seu avi, i ella no l’ha vista mai oberta.', 'Què li preguntem?'], d: para(lei(206, 90, 78) + capsa(300, 190, .7)),
      n: PR(`Em dic Leila.|Com et dius?|On vius?|D’on ets?
        Del meu avi.|De qui era la capsa?|On era la capsa?|Com era la capsa?
        De fusta.|De què és la capsa?|De qui és la capsa?|Quant pesa la capsa?
        Tres quilos.|Quant pesa?|Quant costa?|Quants anys té?
        A casa de la tieta.|On era la capsa?|Quan la vas trobar?|De què és la capsa?
        --
        Fa una setmana.|Quan la vas trobar?|On la vas trobar?|Amb qui la vas trobar?
        Perquè no sé els números.|Per què no l’obres?|Quan l’obres?|Amb qui l’obres?
        Amb un cadenat.|Amb què està tancada?|Des de quan està tancada?|Qui la va tancar?
        Es deia Samir.|Com es deia el teu avi?|On vivia el teu avi?|Quants anys tenia el teu avi?
        Amb la meva tieta.|Amb qui la vas trobar?|Quan la vas trobar?|Per què la vas obrir?
        --
        Des de fa més de quaranta anys.|Des de quan està tancada?|Fins quan estarà tancada?|Amb què està tancada?
        A la meva tieta.|A qui li va deixar la capsa?|De qui parlava l’avi?|Amb qui vivia l’avi?
        Per feina.|Per què viatjava tant, l’avi?|Per on viatjava, l’avi?|Amb qui viatjava, l’avi?
        D’un poble molt llunyà.|D’on venia l’avi?|Cap on mirava l’avi?|Quan va venir l’avi?
        Que no la deixéssim caure mai.|Què us deia de la capsa?|Qui us parlava de la capsa?|Quan us parlava de la capsa?`),
      e: [neg('🍳'), 'la cuina', 'No era per a la cuina.'], qui: 'La Leila diu:', no: ['balanca', 'tetera'], dema: 'Mira! Hi ha un paper enganxat a sota de la capsa…'},
    {t: 'El paper de l’avi', i: 'Tria la paraula que falta.', p: 'nota', s: ['Sota la capsa hi havia un paper.', 'El va escriure l’avi de la Leila, fa molts anys.', 'S’ha mullat i hi falten paraules. Les trobem?'], d: para(pau(160, 96, 70) + capsa(300, 190, .7) + paper(258, 150, -7, .8), 0),
      n: NO(`Em dic {Samir}.|dijous|taronja
        Visc al tercer {pis}.|peix|mes
        No posis la capsa a l’{aigua}.|orella|ull
        A dins hi ha un {vidre}.|dilluns|vent
        Si la trobes, truca a la {Rosa}.|sabata|pluja
        --
        Aquesta capsa {és} meva.|està|té
        La porto sempre {amb} mi.|de|entre
        Si {cau}, el vidre es trenca.|riu|dorm
        La Rosa viu al meu {edifici}.|llapis|matí
        Ella sempre em va {ajudar} molt.|ploure|nevar
        --
        Qui trobi aquesta capsa, que no la {sacsegi}.|sacseja|sacsejarà
        El vidre és molt {fàcil} de trencar.|ràpid|lent
        Jo no {hi} soc gairebé mai, a casa.|en|ho
        La Rosa {en} sap més coses que ningú.|hi|els
        Gràcies per {haver-la} cuidat.|havent-la|haureu`),
      e: [el(`<circle cx="30" cy="30" r="22" fill="#bfe3f2" stroke="#2a1a0e" stroke-width="4"/><path d="M19 26Q22 17 31 16" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`), 'el vidre', 'Té un vidre rodó.'], qui: 'Al paper diu:', no: ['planxa'], dema: 'El paper parla de la Rosa. Demà l’anem a buscar!'},
    {t: 'Busquem la Rosa', i: 'Escolta i toca la porta.', p: 'pisos', s: ['La Rosa era veïna de l’avi.', 'Viu en aquest edifici, però no sabem a quina porta.', 'Hi truquem?'], d: edifici,
      e: [neg('🕰️'), 'les agulles', 'No té agulles.'], qui: 'La Rosa diu:', no: ['rellotge'], dema: 'M’ha escrit l’àvia! Demà escoltem el seu missatge.'},
    {t: 'El missatge de l’àvia', i: 'Llegeix i respon: sí o no?', p: 'sino', s: ['L’àvia és de viatge, però em truca sovint.', 'Diu que coneixia l’avi de la Leila!', 'Abans vol que li expliquem què sabem.'], d: mobil,
      n: SN(`+La Leila ens ha portat una capsa.
        -La capsa és oberta.|La capsa és tancada.
        +El paper era sota la capsa.
        -La capsa era de la Rosa.|La capsa era de l’avi de la Leila.
        -Feia música.|No feia música.
        --
        -El paper, el va escriure la Leila.|El va escriure l’avi.
        +La Rosa era veïna de l’avi.
        -A dins hi ha una cosa per cuinar.|No era per a la cuina.
        +El que hi ha a dins té un vidre.
        -Té agulles.|No té agulles.
        --
        -Ja sabem els números del cadenat.|Encara no els sabem.
        +Si la capsa cau, es pot trencar alguna cosa.
        -La Rosa no havia vist mai l’avi.|Eren veïns.
        +Encara no hem vist què hi ha a dins.
        -Totes les pistes ens les ha donat la Leila.|També ens han ajudat la Rosa i el paper.`),
      e: ['🎉', 'les festes', 'L’avi ho portava als casaments.'], qui: 'L’àvia diu:', no: ['telescopi'], dema: 'La Leila ha trobat uns números en un llibre de l’avi!'},
    {t: 'El cadenat', i: 'Escolta i toca els números.', p: 'numero', tip: 'tel', s: ['Avui és el dia!', 'La Leila ha trobat cinc números en un llibre de l’avi.', 'Un és el bo. Els provem tots?'], d: para(pau(158, 96, 70) + lei(268, 96, 70, 1) + capsa(246, 190, 1.05), 0),
      e: ['🔓', 'el cadenat', 'El cadenat ja és obert!'], qui: 'Clic!', no: [], dema: ''}];
  caps[1].qui0 = 'LEI';

  const pl = el(`<path d="M8 42Q12 24 34 24H48V42z" fill="#8a93a0" ${O}/><path d="M6 42H52V49H6z" fill="#5c6570" ${O}/><path d="M22 24V14H44V24" fill="none" stroke="#7a3f1c" stroke-width="6" stroke-linejoin="round"/>`);
  const tl = el(`<g transform="rotate(-24 30 26)"><rect x="6" y="19" width="22" height="15" fill="#c98a2c" ${O}/><rect x="28" y="21" width="16" height="11" fill="#e0a046" ${O}/><rect x="44" y="23" width="9" height="7" fill="#8a5a2b" ${O}/></g><path d="M30 32L18 54M30 32L42 54M30 32V54" stroke="#2a1a0e" stroke-width="3.500" stroke-linecap="round"/>`);
  const COSES = [['radio', 'la ràdio', '📻'], ['balanca', 'la balança', '⚖️'], ['planxa', 'la planxa', pl], ['rellotge', 'el rellotge', '🕰️'], ['camera', 'la càmera', '📷'], ['tambor', 'el tambor', '🥁'], ['telescopi', 'el telescopi', tl], ['tetera', 'la tetera', '🫖']];
  const obj = `<g transform="translate(180 128)"><rect x="-62" y="-36" width="124" height="82" rx="9" fill="#2f2a28" ${O}/><path d="M-62 -14H62" stroke="#c9b28a" stroke-width="7"/><path d="M-26 -36L-18 -56H18L26 -36z" fill="#8a8f98" ${O}/><rect x="-48" y="-50" width="20" height="14" rx="3" fill="#c9ced6" ${O}/><circle cy="10" r="33" fill="#c9ced6" ${O}/><circle cy="10" r="25" fill="#33363f" ${O}/><circle cy="10" r="16" fill="#6fa8c8"/><path d="M-9 5Q-6 -3 3 -3" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M-62 -24Q-104 -70 -60 -86M62 -24Q104 -70 60 -86" fill="none" stroke="#8a5a2b" stroke-width="7" stroke-linecap="round"/></g>`;
  const foto = `<g transform="translate(292 214) rotate(8)"><rect x="-40" y="-48" width="80" height="96" fill="#fffaf0" ${O}/><svg x="-32" y="-40" width="64" height="72" viewBox="24 4 72 81"><rect x="0" y="0" width="120" height="120" fill="#d9c39a"/><g style="filter:sepia(.75)">${B.OMAR.replace(/^<svg[^>]*>|<\/svg>$/g, '')}</g></svg></g>`;
  const oberta = ple => `<svg viewBox="26 20 312 276" preserveAspectRatio="xMidYMid meet" role="img" aria-label="${ple ? 'La capsa oberta' : 'La capsa tancada'}"><ellipse cx="180" cy="280" rx="150" ry="13" fill="#000" opacity=".16"/>${ple ? `<path d="M52 178L74 92H286L308 178z" fill="#7a4a22" ${O}/><path d="M76 174L92 106H268L284 174z" fill="#c9503a"/>${obj}<path d="M52 178H308V272Q308 280 300 280H60Q52 280 52 272z" fill="#9a5f2e" ${O}/><path d="M72 178V280M288 178V280" stroke="#d9a03a" stroke-width="13"/>${foto}` : `<rect x="52" y="116" width="256" height="164" rx="9" fill="#9a5f2e" ${O}/><path d="M52 168H308" ${O}/><path d="M72 118V278M288 118V278" stroke="#d9a03a" stroke-width="13"/><path d="M160 176v-20a20 20 0 0 1 40 0" fill="none" stroke="#2a1a0e" stroke-width="9"/><rect x="148" y="176" width="64" height="48" rx="8" fill="#ffd257" ${O}/>${[162, 180, 198].map(x => `<rect x="${x - 7}" y="190" width="14" height="20" rx="3" fill="#fffaf0" ${O}/>`).join('')}`}</svg>`;
  window.PILOT = {h: {id: 'prova', q: 'Què hi ha dins de la capsa?', nom: '', caps, fi: {}}, COSES, bo: 'camera', oberta, casa: `<svg viewBox="0 20 360 260" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">${para(a('PAU20', 214, 74, 82)).replace(/^<svg[^>]*>|<\/svg>$/g, '')}</svg>`,
    cara: `<svg viewBox="26 2 68 84" aria-hidden="true">${B.PAU20.replace(/^<svg[^>]*>|<\/svg>$/g, '')}</svg>`, diu: 'Era una càmera de fotos!', f: ['L’avi de la Leila era fotògraf.', 'A dins hi havia una foto seva, de jove.', 'La Leila no l’havia vista mai. Gràcies a tu!'], FI_DIES: ['dilluns', 'dimarts', 'dimecres', 'dijous', 'divendres']};
})();
