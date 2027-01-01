/* MÉS AVENTURES DE LA SETMANA: de la 3 a la 12 (1-1-2027, v622). Mateix motlle que histories-data.js. Textos i dibuixos nostres. NO dir-li les solucions a la mestra: les vol endevinar.
   Textos curts, una línia per pregunta; els tres nivells, separats per una línia amb «--»:
     NO (paper): frase amb la {paraula}|altra|altra · PR (pregunta): resposta|pregunta bona|altra|altra · SN (sí o no): +veritat / -fals|la correcció */
(() => {
  const {L, a, qd, el, R, O, bosc, amics, PROVA_BOSC, LL_BOSC, MATI, ALBA, NIT, PLUJA, LLUNA, SOL} = HISTORIES;
  const niv = (s, f) => s.trim().split(/\n\s*--\s*\n/).map(b => b.trim().split('\n').map(l => f(l.trim())));
  const NO = s => niv(s, l => { const [f, ...o] = l.split('|'), m = f.match(/^(.*)\{(.+)\}(.*)$/); return [m[1], m[2], m[3], o]; });
  const PR = s => niv(s, l => { const [r, q, ...o] = l.split('|'); return {r, q, o}; });
  const SN = s => niv(s, l => { const [f, c] = l.slice(1).split('|'); return l[0] === '+' ? [f, 1] : [f, 0, c]; });
  const LL = s => s.trim().split('\n').map(l => { const [p, ...f] = l.trim().split('|'), [x, y] = p.split(',').map(Number); return {x, y, f}; });
  const t = (e, x, y, z = 34) => `<text x="${x}" y="${y}" font-size="${z}" text-anchor="middle">${e}</text>`;
  const inter = (paret, terra, x, y = 226) => qd(paret, `<path d="M-200 ${y}H560V640H-200z" fill="${terra}"/><path d="M-200 ${y}H560" stroke="#2a1a0e" stroke-opacity=".35" stroke-width="4"/>${x}`);
  const fin = (x, y, w = 92, h = 92, cel = '#9fd0ea', d = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${cel}" stroke="#7a4a24" stroke-width="8"/>${d}<path d="M${x + w / 2} ${y}V${y + h}" stroke="#7a4a24" stroke-width="5"/>`;
  const caixa = (x, y, e = 1) => `<g transform="translate(${x} ${y}) scale(${e})"><rect x="-34" y="-34" width="68" height="68" rx="3" fill="#c98f52" ${O}/><path d="M-34 0H34M0 -34V34" stroke="#f3e3c0" stroke-width="7"/></g>`;
  const taula = (x, y, w = 130) => `<path d="M${x + 12} ${y}V${y + 62}M${x + w - 12} ${y}V${y + 62}" stroke="#7a4a24" stroke-width="9"/><rect x="${x}" y="${y - 8}" width="${w}" height="14" rx="4" fill="#b9743a" ${O}/>`;
  const casa = (x, y, w, h, c, sost = '#c9503a') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" ${O}/><path d="M${x - 7} ${y + 1}L${x + w / 2} ${y - 30}L${x + w + 7} ${y + 1}z" fill="${sost}" ${O}/><rect x="${x + w * .18}" y="${y + 14}" width="${w * .22}" height="20" fill="#dff0f8" ${O}/><rect x="${x + w * .6}" y="${y + 14}" width="${w * .22}" height="20" fill="#dff0f8" ${O}/>`;
  const poble = (x, cel = '#cfe9f5', terra = '#c9bfa8') => qd(cel, `${casa(-70, 92, 78, 130, '#f6dfae')}${casa(8, 110, 66, 112, '#f0b8a0', '#a8603a')}${casa(284, 100, 74, 122, '#bcd9e6')}${casa(358, 88, 80, 134, '#fff3d6', '#a8603a')}<path d="M-200 216H560V640H-200z" fill="${terra}"/>${x}`);
  const riu = (cel, gespa, x, ll = '') => qd(cel, `${ll}<path d="M-200 150Q90 120 200 140T560 130V640H-200z" fill="${gespa[0]}"/><path d="M-200 178Q120 158 560 180V252Q200 232 -200 262z" fill="#4f93c9"/><path d="M-40 212q18 -9 36 0M90 202q18 -9 36 0M250 216q18 -9 36 0" fill="none" stroke="#bfe0f2" stroke-width="4" stroke-linecap="round"/><path d="M-200 262Q200 230 560 252V640H-200z" fill="${gespa[1]}"/>${x}`);
  const pedres = (x, y) => `<g fill="#9a9fa8" ${O}><ellipse cx="${x}" cy="${y}" rx="26" ry="16"/><ellipse cx="${x + 34}" cy="${y + 7}" rx="18" ry="12" fill="#b3b7bf"/></g>`;
  const planta = (x, y, h, d = '') => `<g transform="translate(${x} ${y})"><path d="M0 0V${-h}" stroke="#3f7f3a" stroke-width="6" stroke-linecap="round"/>${R(Math.max(1, Math.round(h / 22)), i => `<path d="M0 ${-12 - i * 21}q-24 -2 -28 -20q24 -2 28 20zM0 ${-16 - i * 21}q24 -2 28 -20q-24 -2 -28 20z" fill="#5fa04c" ${O}/>`)}${d}</g>`;
  const test = (x, y, w = 44) => `<path d="M${x - w / 2} ${y}H${x + w / 2}L${x + w / 2 - 7} ${y + 34}H${x - w / 2 + 7}z" fill="#c9703a" ${O}/>`;
  const hort = (cel, x) => qd(cel, `<path d="M-200 178Q120 150 560 176V640H-200z" fill="#8fb86a"/>${R(4, i => `<path d="M${-60 + i * 130} 262q50 -16 100 0z" fill="#7a5230" ${O}/>`)}<path d="M-200 262H560V640H-200z" fill="#a8743f"/>${x}`);
  const gripau = (x, y, e = 1) => `<g transform="translate(${x} ${y}) scale(${e})"><path d="M-30 8q-20 2 -18 16h26zM30 8q20 2 18 16H22z" fill="#8a7a4a" ${O}/><path d="M-38 14Q-42 -18 -18 -24Q0 -32 18 -24Q42 -18 38 14Q26 26 0 26T-38 14z" fill="#9c8b56" ${O}/><path d="M-24 14Q0 26 24 14Q16 2 0 2T-24 14z" fill="#d9cfa2"/><path d="M-22 -4Q0 6 22 -4" fill="none" ${O}/>${[[-16, -27], [16, -27]].map(([X, Y]) => `<circle cx="${X}" cy="${Y}" r="10" fill="#c98a2c" ${O}/><ellipse cx="${X}" cy="${Y}" rx="6" ry="3" fill="#1a110c"/>`).join('')}<g fill="#7a6a3c">${[[-28, 2], [-32, 10], [28, 2], [32, 10], [-6, -16], [6, -18], [0, -11], [-20, -12], [22, -12]].map(([X, Y]) => `<circle cx="${X}" cy="${Y}" r="2.600"/>`).join('')}</g><path d="M-20 26l-6 8M-20 26l2 9M20 26l6 8M20 26l-2 9" ${O}/></g>`;
  const clau = (x, y, e = 1, g = 0) => `<g transform="translate(${x} ${y}) rotate(${g}) scale(${e})"><circle r="13" fill="none" stroke="#8a6a2c" stroke-width="7"/><path d="M13 0H56M46 0V13M55 0V16" stroke="#8a6a2c" stroke-width="7" stroke-linecap="round"/></g>`;
  const paper = (x, y, g = -6) => `<g transform="translate(${x} ${y}) rotate(${g})"><path d="M-34 -42H30L36 40L20 34L6 42L-10 34L-30 40z" fill="#f6e7c0" ${O}/><path d="M-22 -26H16M-22 -12H22M-22 2H8M-22 16H18" stroke="#9a8a68" stroke-width="4" stroke-linecap="round"/></g>`;
  const cal = (x, y, e = 1) => `<g transform="translate(${x} ${y}) scale(${e})"><rect x="-26" y="-24" width="52" height="50" rx="5" fill="#fffdf6" ${O}/><path d="M-26 -10V-19Q-26 -24 -21 -24H21Q26 -24 26 -19V-10z" fill="#c9503a" ${O}/><path d="M-13 -30V-19M13 -30V-19" stroke="#2a1a0e" stroke-width="4" stroke-linecap="round"/>${R(8, i => `<rect x="${-19 + i % 4 * 10}" y="${-3 + (i >> 2) * 12}" width="7" height="7" fill="${i === 5 ? '#e88232' : '#b9ad94'}"/>`)}</g>`;
  const LLU2 = '<circle cx="246" cy="52" r="21" fill="#fff6d8"/>', FANAL = (x, y) => `<path d="M${x} ${y}V${y - 96}" stroke="#33363f" stroke-width="7"/><circle cx="${x}" cy="${y - 104}" r="13" fill="#ffe9a8" ${O}/>`;
  const gent = (...l) => l.map(([k, x, y, w, g]) => a(k, x, y, w, g)).join('');

  /* ───── LLOCS PER BUSCAR-HI (340×330): sis llocs, una frase per nivell ───── */
  const ESCALA = `<rect x="-200" y="-300" width="740" height="900" fill="#f3e2bd"/><path d="M-200 262H540V700H-200z" fill="#c9a77a"/><rect x="16" y="52" width="110" height="74" fill="#b9bec6" ${O}/>${R(6, i => `<rect x="${22 + i % 3 * 34}" y="${58 + Math.floor(i / 3) * 33}" width="30" height="28" fill="#dfe2e7" ${O}/><path d="M${28 + i % 3 * 34} ${67 + Math.floor(i / 3) * 33}h18" ${O}/>`)}${R(6, i => `<path d="M${176 + i * 28} ${262 - i * 32}V${230 - i * 32}H${345}V${262 - i * 32}z" fill="${i % 2 ? '#a9a49a' : '#bdb8ad'}" ${O}/>`)}<path d="M176 190L336 8" stroke="#7a4a24" stroke-width="9" stroke-linecap="round"/><path d="M228 262V238H300V262" fill="#3a2c20"/><path d="M22 236h46l-7 46H29z" fill="#c9703a" ${O}/><path d="M45 236q-30 -30 -26 -62q26 18 26 62q0 -46 28 -66q6 36 -28 66z" fill="#5fa04c" ${O}/><rect x="88" y="222" width="72" height="11" rx="3" fill="#b9743a" ${O}/><path d="M98 234V276M150 234V276" stroke="#7a4a24" stroke-width="7"/><ellipse cx="196" cy="306" rx="62" ry="16" fill="#a8503a" ${O}/>`;
  const LL_ESC = LL(`71,88|Mira dins de les bústies.|Mira on el carter deixa les cartes.|Busca on arriben les cartes de tots els veïns.
    45,196|Mira entre les fulles de la planta.|Mira dins d’una cosa verda que creix.|Busca en l’única cosa viva de l’entrada.
    124,206|Mira damunt del banc.|No miris sota el banc. Mira a sobre.|Busca on la gent descansa quan puja carregada.
    124,262|Mira sota el banc.|No miris damunt del banc. Mira a sota.|Busca a terra, entre les potes de fusta.
    196,304|Mira a la catifa.|Mira a terra, damunt d’una cosa vermella.|Busca on t’eixugues els peus quan entres.
    302,100|Mira a dalt de l’escala.|No miris a baix. Mira als esglaons de dalt.|Busca on arribes quan ja has pujat molt.`);
  const CUINA = `<rect x="-200" y="-300" width="740" height="900" fill="#f6e3b4"/><path d="M-200 266H540V700H-200z" fill="#c98f5c"/><rect x="8" y="82" width="74" height="196" rx="6" fill="#e6eaef" ${O}/><path d="M8 150H82M72 104V134M72 164V214" ${O}/><path d="M100 78H246" stroke="#7a4a24" stroke-width="9" stroke-linecap="round"/><rect x="112" y="46" width="16" height="28" rx="3" fill="#d9a03a" ${O}/><rect x="212" y="42" width="20" height="32" rx="3" fill="#5f86a8" ${O}/><rect x="252" y="150" width="92" height="128" fill="#d9dde3" ${O}/><path d="M244 150H350" stroke="#2a1a0e" stroke-width="6"/><rect x="264" y="186" width="66" height="62" rx="5" fill="#33363f" ${O}/><path d="M266 176H328" stroke="#8a93a0" stroke-width="5"/><path d="M268 148v-8h48v8M316 140h18" stroke="#2a1a0e" stroke-width="6" fill="none"/><rect x="264" y="26" width="74" height="66" fill="#9fd0ea" stroke="#7a4a24" stroke-width="7"/><path d="M104 208H236" stroke="#b9743a" stroke-width="14" stroke-linecap="round"/><path d="M116 214V300M224 214V300" stroke="#7a4a24" stroke-width="9"/>`;
  const LL_CUI = LL(`46,188|Mira dins de la nevera.|Mira dins d’una cosa blanca i freda.|Busca on es guarda el menjar perquè no es faci malbé.
    170,56|Mira al prestatge.|Mira a dalt, entre els pots.|Busca damunt d’una fusta clavada a la paret.
    170,184|Mira damunt de la taula.|No miris sota la taula. Mira a sobre.|Busca on es posen els plats per dinar.
    170,264|Mira sota la taula.|No miris damunt de la taula. Mira a sota.|Busca a terra, entre les potes de la taula.
    297,218|Mira dins del forn.|Mira dins d’una cosa que escalfa molt.|Busca on es couen els pastissos.
    300,60|Mira a la finestra.|Mira per on entra la llum.|Busca on mires si vols saber quin temps fa.`);
  const SALA = `<rect x="-200" y="-300" width="740" height="900" fill="#e9d3c0"/><path d="M-200 258H540V700H-200z" fill="#a8703a"/><rect x="18" y="30" width="96" height="124" fill="#8a5a34" ${O}/><path d="M18 92H114" ${O}/>${[26, 40, 54, 30, 46].map((x, i) => `<rect x="${x + (i > 2 ? 4 : 0)}" y="${i < 3 ? 46 : 108}" width="11" height="${i < 3 ? 44 : 44}" fill="${['#c9503a', '#5f86a8', '#d9a03a', '#5fa04c', '#e6d3a8'][i]}" ${O}/>`).join('')}<path d="M10 236Q8 184 34 184H142Q168 184 166 236V268H10z" fill="#5f8f8a" ${O}/><rect x="28" y="214" width="120" height="28" rx="8" fill="#7fb0aa" ${O}/><path d="M20 268V288M156 268V288" stroke="#5c3a1e" stroke-width="8"/><path d="M222 112V262" stroke="#7a4a24" stroke-width="7"/><path d="M196 112L208 66H236L248 112z" fill="#ffe08a" ${O}/><path d="M204 264H240" stroke="#7a4a24" stroke-width="9" stroke-linecap="round"/><rect x="266" y="196" width="68" height="68" fill="#b9743a" ${O}/><path d="M266 230H334M294 213h12M294 247h12" ${O}/><rect x="262" y="40" width="70" height="86" fill="#9fd0ea" stroke="#7a4a24" stroke-width="7"/><ellipse cx="186" cy="306" rx="84" ry="17" fill="#c9503a" ${O}/>`;
  const LL_SAL = LL(`88,74|Mira al prestatge dels llibres.|Mira a dalt, a l’esquerra, entre els llibres.|Busca on hi ha moltes històries escrites.
    88,210|Mira damunt del sofà.|No miris sota el sofà. Mira a sobre.|Busca on la Rosa fa la migdiada.
    84,284|Mira sota el sofà.|No miris damunt del sofà. Mira a sota.|Busca on queda la pols, a terra, sota els coixins.
    222,138|Mira al costat del llum.|Mira a prop d’una cosa que il·lumina.|Busca a prop del que encens quan es fa fosc.
    300,230|Mira dins del calaix.|Mira a la dreta, dins d’un moble petit.|Busca dins d’una cosa que s’obre estirant.
    200,304|Mira a la catifa.|Mira a terra, damunt d’una cosa vermella.|Busca on no es refreden els peus.`);
  const HORT = `<rect x="-200" y="-300" width="740" height="900" fill="#cfe9f5"/><path d="M-200 158Q100 134 540 156V700H-200z" fill="#9cc47c"/><path d="M-200 236H540V700H-200z" fill="#a8743f"/><rect x="222" y="74" width="110" height="122" fill="#b98a55" ${O}/><path d="M210 78L277 30L344 78z" fill="#8a4a2c" ${O}/><path d="M258 196V116H298V196z" fill="#6b4420" ${O}/><path d="M34 196V104h22V196z" fill="#6b4420" ${O}/><circle cx="45" cy="70" r="46" fill="#4a8a52" ${O}/><path d="M110 184h60l-10 34h-38z" fill="#d9a03a" ${O}/><circle cx="140" cy="224" r="12" fill="#33363f" ${O}/><path d="M168 186L204 178" stroke="#6b4420" stroke-width="7" stroke-linecap="round"/>${[14, 62, 110, 230, 278, 326].map(x => `<path d="M${x} 300q-18 -12 -16 -32q18 6 16 32q-2 -26 16 -32q4 20 -16 32z" fill="#5fa04c" ${O}/>`).join('')}`;
  const LL_HOR = LL(`45,66|Mira entre les fulles de l’arbre.|Mira a dalt, a l’esquerra, entre les fulles.|Busca on fan el niu els ocells.
    45,172|Mira al costat del tronc.|No miris entre les fulles. Mira més avall, al tronc.|Busca a la part de l’arbre que és dura i marró.
    140,180|Mira dins del carretó.|Mira dins d’una cosa que té una roda.|Busca dins del que fem servir per portar terra.
    278,158|Mira a la porta de la caseta.|Mira a la dreta, per on s’entra.|Busca per on es passa per entrar a la caseta.
    278,62|Mira a la teulada de la caseta.|Mira a la dreta, a la part més alta.|Busca on cau la pluja abans d’arribar a terra.
    170,284|Mira entre les plantes.|Mira a terra, al mig, entre les dues fileres.|Busca al passadís que queda entre les plantes.`);
  const ESTA = `<rect x="-200" y="-300" width="740" height="900" fill="#cfe9f5"/><path d="M-200 226H540V700H-200z" fill="#d9cbb0"/><path d="M-200 300H540V700H-200z" fill="#7a7468"/><path d="M-200 300H540" stroke="#f2b84b" stroke-width="7"/><path d="M-200 322H540" stroke="#4a463e" stroke-width="6"/><path d="M-200 26H540V52H-200z" fill="#8a5a34" ${O}/><path d="M24 52V226M316 52V226" stroke="#5c3a1e" stroke-width="10"/><path d="M170 52V70" ${O}/><circle cx="170" cy="92" r="23" fill="#fffdf2" ${O}/><path d="M170 92V78M170 92H181" stroke="#2a1a0e" stroke-width="4" stroke-linecap="round"/><rect x="44" y="104" width="84" height="122" fill="#f0b8a0" ${O}/><rect x="56" y="120" width="60" height="46" fill="#dff0f8" ${O}/><path d="M50 168H122" stroke="#7a4a24" stroke-width="7"/><rect x="146" y="196" width="100" height="11" rx="3" fill="#b9743a" ${O}/><path d="M158 206V246M234 206V246" stroke="#33363f" stroke-width="7"/><rect x="262" y="186" width="40" height="58" rx="5" fill="#5f86a8" ${O}/><path d="M256 186H308" stroke="#2a1a0e" stroke-width="6"/>`;
  const LL_EST = LL(`86,142|Mira a la finestreta dels bitllets.|Mira on es compren els bitllets.|Busca on pagues abans de viatjar.
    170,92|Mira al rellotge.|Mira a dalt, al mig.|Busca en la cosa que mires quan tens pressa.
    196,176|Mira damunt del banc.|No miris sota el banc. Mira a sobre.|Busca on la gent espera asseguda.
    196,240|Mira sota el banc.|No miris damunt del banc. Mira a sota.|Busca a terra, sota la gent que espera asseguda.
    282,212|Mira dins de la paperera.|Mira a la dreta, dins d’una cosa blava.|Busca on es llença el que ja no serveix.
    84,290|Mira a prop de la via.|Mira a baix, al costat de la ratlla groga.|Busca on no t’has d’acostar quan passa el tren.`);
  const RIU = `<rect x="-200" y="-300" width="740" height="900" fill="#2c3a70"/><circle cx="276" cy="44" r="21" fill="#fff6d8"/><g fill="#fff6d8">${[[120, 30], [160, 66], [206, 26], [316, 92]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.500"/>`).join('')}</g><path d="M-200 126Q120 96 540 122V700H-200z" fill="#3a6b56"/><path d="M-200 176Q120 152 540 178V262Q200 236 -200 268z" fill="#3f78ad"/><path d="M14 214q14 -7 28 0M196 232q14 -7 28 0" fill="none" stroke="#8fb9dc" stroke-width="4" stroke-linecap="round"/><path d="M-200 264Q200 234 540 260V700H-200z" fill="#4f9562"/><path d="M26 176V60H52V176z" fill="#5c3a1e" ${O}/><circle cx="39" cy="44" r="48" fill="#3a6f45" ${O}/><path d="M120 178Q184 108 250 178" fill="none" stroke="#9a9fa8" stroke-width="18"/><path d="M110 166Q184 92 260 166" fill="none" stroke="#c9ced6" stroke-width="5"/><path d="M262 208h74l-12 26h-50z" fill="#a9662f" ${O}/><g fill="#9a9fa8" ${O}><ellipse cx="92" cy="292" rx="32" ry="20"/><ellipse cx="134" cy="302" rx="20" ry="13" fill="#b3b7bf"/></g><path d="M236 300V258M250 302V250M264 300V256M278 302V262" stroke="#8fae5a" stroke-width="5" stroke-linecap="round"/><g fill="#8a5a34"><ellipse cx="250" cy="250" rx="5" ry="12"/><ellipse cx="264" cy="254" rx="5" ry="12"/></g>`;
  const LL_RIU = LL(`39,48|Mira entre les fulles de l’arbre.|Mira a dalt, a l’esquerra.|Busca al lloc més alt, on dormen els ocells.
    184,118|Mira damunt del pont.|No miris sota el pont. Mira a sobre.|Busca per on es passa per no mullar-se els peus.
    184,182|Mira sota el pont.|No miris damunt del pont. Mira a sota.|Busca on l’aigua passa a les fosques.
    298,206|Mira dins de la barca.|Mira a la dreta, dins d’una cosa de fusta.|Busca dins del que fem servir per anar per l’aigua.
    92,280|Mira damunt de la pedra.|Mira a baix, damunt d’una cosa grisa i dura.|Busca a sobre de la cosa més dura.
    256,290|Mira entre les canyes.|Mira a baix, a la dreta, entre les plantes altes.|Busca entre les plantes que creixen vora l’aigua.`);

  const C = (t, i, p, s, d, e, l, x = {}) => ({t, i, p, s, d, e, l, ...x});
  const SAB = ['Què sabem?', 'Llegeix la frase. És veritat?', 'sino'], BUS = ['Toca els llocs i escolta', ''];
  const H = (id, q, nom, foto, caps, fi) => L.push({id, q, nom, foto: ple => foto(ple), caps, fi});
  const lle = (t, diu, ...f) => ({p: 'lletres', t, diu, f}), tri = (t, diu, o, ...f) => ({p: 'tria', t, diu, o, f});

  /* ═════ 3 · EL PAQUET SENSE NOM ═════ */
  const esc = (x, p = '#f3e2bd') => inter(p, '#c9a77a', `${R(6, i => `<path d="M${236 + i * 26} ${226 - i * 26}V${200 - i * 26}H420V${226 - i * 26}z" fill="${i % 2 ? '#a9a49a' : '#bdb8ad'}" ${O}/>`)}${x}`);
  const taller = x => inter('#f6e7cc', '#b9845a', `${fin(24, 20, 130, 110, '#bfe6fa', '<circle cx="118" cy="52" r="17" fill="#ffd98a"/>')}<path d="M236 232L262 60L288 232M262 90V240" stroke="#7a4a24" stroke-width="8" fill="none"/>${x}`);
  H('h3', 'De qui és el paquet?', 'La pintora', ple => taller(`<rect x="212" y="76" width="100" height="96" fill="#fffdf6" ${O}/>${ple ? `<path d="M216 146Q250 120 308 142V168H216z" fill="#6fae45"/><circle cx="288" cy="100" r="12" fill="#f2b330"/><path d="M216 156Q260 140 308 158V168H216z" fill="#4f93c9"/>${gent(['PIN', 128, 92, 78], ['PAUD', 30, 112, 70], ['QUERALT', 232, 212, 62, 1], ['ROC', 92, 256, 56], ['BIEL', 300, 30, 42, 1])}` : ''}`), [
    C('A l’entrada', 'Escolta i toca el lloc.', 'escena', ['Algú ha deixat un paquet a l’escala de l’Anna.', 'El Pau hi és de visita. El paquet no porta nom!', 'L’etiqueta ha caigut. La busquem?'], esc(gent(['PAUD', 60, 120, 76], ['ANNA', 132, 122, 76]) + caixa(224, 246, .85) + gent(['QUERALT', 14, 214, 62])), ['📦', 'el paquet', 'El paquet és quadrat i molt pla.'], '', {fons: ESCALA, llocs: LL_ESC, troba: ['🔑', '✉️', '🧤', '☂️', '🏷️']}),
    C('Els pisos', 'Escolta i toca la porta.', 'pisos', ['Ahir vam trobar l’etiqueta. Està mullada i no s’hi llegeix el nom.', 'Avui preguntem als veïns, pis per pis.', 'A quina porta truquem?'], esc(`<rect x="44" y="52" width="84" height="174" fill="#8a4a2c" ${O}/><circle cx="116" cy="142" r="6" fill="#ffd45e" ${O}/><rect x="72" y="74" width="28" height="22" fill="#fffaf0" ${O}/>${gent(['PAUD', 134, 124, 74, 1])}${caixa(232, 250, .7)}`), ['🪟', 'la finestra', 'Viu al pis on entra més llum.']),
    C('Parlem amb la Rosa', 'Llegeix què diu la Rosa i tria la pregunta.', 'pregunta', ['Ahir vam trucar a moltes portes.', 'La Rosa coneix tots els veïns de l’escala.', 'Què li preguntem?'], esc(gent(['VEI', 62, 112, 80], ['PAUD', 146, 118, 76, 1]) + caixa(246, 252, .7), '#efe0e6'), ['☀️', 'el sol', 'Treballa a casa, i només quan hi ha sol.'], '', {qui: 'VEI', n: PR(`Al primer pis.|On vius?|Amb qui vius?|Quants anys tens?
      Em dic Rosa.|Com et dius?|D’on ets?|On vius?
      Amb el meu gat.|Amb qui vius?|On dorm el gat?|Quan surt el gat?
      Sí, la conec.|Coneixes la veïna?|On és la veïna?|Com es diu la veïna?
      Vint anys.|Quant fa que vius aquí?|Qui viu aquí?|Per què vius aquí?
      --
      Al pis de dalt.|On viu aquesta veïna?|Quan surt aquesta veïna?|Com es diu aquesta veïna?
      Només de dia.|Quan treballa?|On treballa?|Per què treballa?
      Perquè necessita llum.|Per què no treballa de nit?|On treballa?|Amb qui treballa?
      Cada setmana.|Cada quant rep paquets?|Qui porta els paquets?|On deixen els paquets?
      A casa.|On treballa?|Quan treballa?|Per què treballa?
      --
      Des de fa tres anys.|Des de quan hi viu?|Fins quan s’hi queda?|A quin pis viu?
      Fins que es pon el sol.|Fins quan treballa?|Des de quan treballa?|Amb què treballa?
      A tothom.|A qui saluda?|De qui parla?|Amb què saluda?
      D’una botiga del centre.|D’on venen els paquets?|Cap on van els paquets?|Quan arriben els paquets?
      Per les escales.|Per on puja els paquets?|Per què puja els paquets?|Per a qui són els paquets?`)}),
    C('La nota de la porta', 'Tria la paraula que falta.', 'nota', ['La Rosa ens va parlar d’una veïna.', 'A la seva porta hi ha una nota.', 'Algú l’ha mullada, i hi falten paraules.'], esc(`<rect x="52" y="40" width="96" height="186" fill="#5f86a8" ${O}/><circle cx="134" cy="142" r="6" fill="#ffd45e" ${O}/>${paper(98, 102)}${gent(['PAUD', 152, 124, 74, 1], ['BIEL', 20, 150, 42])}`), ['🥼', 'la bata', 'Porta una bata vella, plena de taques.'], '', {n: NO(`Ara no soc a {casa}.|gener|sabates
      Torno a les {cinc}.|cadires|claus
      Si porteu un {paquet}, truqueu a la Rosa.|riu|núvol
      El {timbre} no funciona.|peix|mar
      Moltes {gràcies}!|finestres|taules
      --
      He sortit {a} comprar.|amb|sota
      Torno {abans} de dinar.|lluny|dins
      Si truqueu i no {contesto}, és que no hi soc.|plou|neva
      Deixeu el paquet {davant} de la porta.|mentre|quan
      No el deixeu al carrer, {perquè} pot ploure.|sense|fins
      --
      Avui no {hi} soc fins al vespre.|ho|en
      Si algú em {busca}, que parli amb la Rosa.|busco|busques
      Jo us {demano} un favor.|demana|demanen
      Si us plau, no el {deixeu} caure.|deixaven|deixaran
      Quan {torni}, us convidaré a un cafè.|torno|tornava`)}),
    C('El telèfon', 'Escolta i toca el número.', 'numero', ['Ahir vam llegir la nota de la porta.', 'A baix de tot hi ha un número de telèfon.', 'Escolta bé i truca.'], esc(gent(['ANNA', 52, 116, 80], ['PAUD', 138, 118, 78, 1]) + t('📞', 128, 104, 40) + caixa(246, 252, .7)), ['📞', 'la trucada', '«Ara no puc baixar! Tinc les mans brutes de blau.»'], '', {tip: 'tel'}),
    C(...SAB, ['Ahir vam parlar amb ella per telèfon.', 'El paquet s’ha obert una mica per una punta.', 'Qui és? Pensem-hi bé.'], esc(caixa(190, 246, 1.1) + gent(['PAUD', 24, 120, 76], ['QUERALT', 104, 206, 66], ['BIEL', 218, 156, 44, 1]) + t('🔍', 190, 190, 42)), [el(`<rect x="8" y="8" width="44" height="44" fill="#fffdf6" ${O}/><path d="M8 52L52 8" stroke="#d9d2c0" stroke-width="2"/>`), 'la tela', 'Dins del paquet hi ha una tela blanca, sense res.'], '', {n: SN(`+El paquet no porta nom.
      -La Rosa no coneix ningú.|La Rosa coneix tots els veïns.
      +La veïna treballa a casa.
      -La seva bata és nova.|La seva bata és vella.
      +El paquet és quadrat.
      --
      +La veïna necessita llum per treballar.
      -Treballa de nit.|Treballa quan hi ha sol.
      +Hi havia una nota a la porta.
      -La bata era ben neta.|La bata era plena de taques.
      +El paquet és molt pla.
      --
      -Vam llegir el nom a l’etiqueta.|L’etiqueta estava mullada i no s’hi llegia el nom.
      +Vam parlar amb la Rosa abans de trucar per telèfon.
      -Per telèfon va dir que tenia les mans netes.|Tenia les mans brutes de blau.
      +Viu al pis on entra més llum.
      -Dins del paquet hi ha un vestit.|Hi ha una tela blanca, sense res.`)})
  ], tri('De qui és el paquet?', 'És de la pintora!', [['la pintora', 'PIN', 1], ['la fustera', 'FUS'], ['la jardinera', 'JAR'], ['la cuinera', 'CUI']], 'La tela blanca és per al seu pròxim quadre.', 'Ens ensenya el taller, ple de llum.', 'I pinta el bosc, per a nosaltres.'));

  /* ═════ 4 · LA RECEPTA DE L'ÀVIA ═════ */
  const cui = x => inter('#f6e3b4', '#c98f5c', `<rect x="270" y="54" width="110" height="190" rx="6" fill="#e6eaef" ${O}/><path d="M270 120H380M284 76V104M284 134V184" ${O}/>${x}`, 236);
  const paella = (x, y, e = 1, d = '') => `<g transform="translate(${x} ${y}) scale(${e})"><path d="M34 0H78" stroke="#2a1a0e" stroke-width="10" stroke-linecap="round"/><ellipse rx="38" ry="15" fill="#33363f" ${O}/>${d || '<ellipse rx="29" ry="9" fill="#555b66"/>'}</g>`;
  const merc = x => qd('#cfe9f5', `<path d="M-200 30H560V70H-200z" fill="#c9503a" ${O}/>${R(12, i => `<path d="M${-180 + i * 64} 70h32v20q-16 12 -32 0z" fill="#fff8e6" ${O}/>`)}<path d="M-200 236H560V640H-200z" fill="#d9cbb0"/><path d="M150 170H420V250H150z" fill="#b9743a" ${O}/>${['🥔', '🧅', '🍅', '🥕', '🍋'].map((e, i) => t(e, 176 + i * 42, 166, 36)).join('')}${x}`);
  H('h4', 'Quin plat és?', 'Truita', ple => cui(`${taula(56, 192, 200)}${ple ? `<ellipse cx="156" cy="180" rx="62" ry="13" fill="#fffaf0" ${O}/><path d="M108 178V164Q156 148 204 164V178Q156 192 108 178z" fill="#f2b93a" ${O}/><path d="M112 166Q156 152 200 166Q156 178 112 166z" fill="#ffd668"/>${gent(['PAUD', 16, 62, 74], ['ANNA', 214, 62, 74, 1], ['QUERALT', 22, 232, 62], ['ROC', 138, 262, 58], ['BIEL', 236, 222, 42, 1])}` : ''}`), [
    C('El paper trencat', 'Tria la paraula que falta.', 'nota', ['El Pau troba un paper dins d’un llibre de cuina.', 'És una recepta de la seva àvia.', 'Falta un tros, i no sabem quin plat és!'], cui(taula(106, 190, 150) + paper(182, 138, 5) + gent(['PAUD', 24, 92, 78], ['QUERALT', 232, 226, 64, 1])), ['📜', 'la recepta', 'És un plat salat. No és cap postre.'], 'I', {n: NO(`Primer, renta’t les {mans}.|claus|finestres
      Agafa un {plat} gran.|gat|dia
      Talla-ho tot amb un {ganivet}.|llençol|autobús
      Posa-hi una mica de {sal}.|sabó|sorra
      Menja-ho {calent}.|dijous|dormint
      --
      Escalfa l’{oli} a poc a poc.|ombra|hora
      Remena-ho {amb} una cullera.|sobre|sota
      Tasta-ho {abans} de posar-hi més sal.|lluny|dins
      Vigila, que la paella {crema}!|dorm|canta
      Deixa-ho refredar una {estona}.|cadira|veu
      --
      Cal que l’oli {sigui} calent.|és|era
      No {hi} posis massa sal.|ho|en
      Si no en tens prou, {afegeix}-ne una mica més.|afegeixo|afegíem
      Tot ha de quedar ben {daurat} per fora.|daurada|daurades
      Ningú no {cuinava} com la teva àvia.|cuinaven|cuinaves`)}),
    C('Al mercat', 'Escolta i omple el cistell.', 'cistell', ['Ahir vam trobar una recepta trencada.', 'Avui anem al mercat.', 'Escolta bé i omple el cistell.'], merc(gent(['PAUD', 52, 132, 78], ['QUERALT', 128, 224, 64], ['ROC', 214, 262, 58, 1]) + t('🧺', 40, 250, 44)), ['🥔', 'les patates', 'Porta patates i ceba.'], 'T', {bot: ['Buida’l', 'Ja està'], it: [['🥔', 'patata', 'patates', 1], ['🧅', 'ceba', 'cebes', 1], ['🍅', 'tomàquet', 'tomàquets', 0], ['🍋', 'llimona', 'llimones', 1], ['🥕', 'pastanaga', 'pastanagues', 1], ['🍎', 'poma', 'pomes', 1], ['🥒', 'cogombre', 'cogombres', 0], ['🍐', 'pera', 'peres', 1]]}),
    C('A la cuina', 'Escolta i toca el lloc.', 'escena', ['Ahir vam comprar patates i ceba.', 'Ara som a la cuina de l’àvia.', 'On són les coses? Busquem-les!'], cui(`${fin(40, 26, 92, 78)}${taula(120, 196, 130)}${t('🥔', 154, 184, 30)}${t('🧅', 196, 184, 30)}${gent(['PAUD', 30, 108, 78], ['BIEL', 218, 142, 42, 1], ['QUERALT', 236, 232, 60, 1])}`), [el(paella(24, 32, .62)), 'la paella', 'Es cou a la paella, amb oli.'], 'A', {fons: CUINA, llocs: LL_CUI, troba: ['🥄', '🧂', '🥣', '🧤', '🍴']}),
    C('La balança', 'Escolta i posa els grams justos.', 'bascula', ['Ahir vam trobar la paella.', 'L’àvia ho pesava tot amb una balança.', 'Posem-hi els grams justos.'], cui(`${taula(96, 190, 160)}<path d="M136 180h76l-10 -24h-56z" fill="#c9503a" ${O}/><circle cx="174" cy="168" r="9" fill="#fffdf2" ${O}/><path d="M126 148H222q-8 14 -48 14t-48 -14z" fill="#d9dde3" ${O}/>${t('🥔', 156, 148, 28)}${t('🥔', 186, 148, 28)}${gent(['PAUD', 18, 92, 78], ['QUERALT', 246, 232, 60, 1])}`), ['🔄', 'la volta', 'Primer es cou per un costat i després, per l’altre.'], 'R'),
    C('A la botiga', 'Escolta el preu i posa les monedes.', 'monedes', ['Ahir vam pesar les patates.', 'Encara falta una cosa de la botiga.', 'Paguem amb les monedes justes.'], merc(gent(['ANNA', 40, 132, 78], ['QUERALT', 116, 224, 64], ['BIEL', 300, 196, 42, 1])), ['🥚', 'els ous', 'Cal trencar sis ous i batre’ls.'], 'T'),
    C(...SAB, ['Ahir vam comprar els ous.', 'A la cuina ja fa molt bona olor!', 'Repassem la recepta.'], cui(`<path d="M60 236V178H240V236z" fill="#d9dde3" ${O}/>${paella(140, 170, 1)}<path d="M120 146q-9 -13 0 -25t0 -25M150 146q-9 -13 0 -25t0 -25" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/>${gent(['PAUD', 18, 122, 74], ['QUERALT', 214, 232, 62, 1], ['ROC', 104, 264, 56])}`), ['🍽️', 'el plat', 'És rodona, i per girar-la fem servir un plat.'], 'U', {n: SN(`+Porta patates.
      -És un plat dolç.|És un plat salat.
      +Porta ous.
      -Es fa al forn.|Es fa a la paella.
      +La recepta és de l’àvia.
      --
      -El paper estava sencer.|Al paper li faltava un tros.
      +Cal posar-hi oli.
      -Els ous hi van sencers.|Cal trencar els ous i batre’ls.
      +Es cou pels dos costats.
      +Vam anar al mercat.
      --
      -Vam trobar la recepta en un calaix.|Era dins d’un llibre de cuina.
      +Primer vam comprar les patates i després, els ous.
      -N’hi ha prou de coure-la per un costat.|Cal coure-la pels dos costats.
      +Fa falta mitja dotzena d’ous.
      -És quadrada.|És rodona.`)})
  ], lle('Quin plat és?', 'És la truita de patates!', 'L’àvia del Pau la feia cada diumenge.', 'Ens la mengem tots junts, encara calenta.', 'I copiem la recepta sencera.'));

  /* ═════ 5 · LA CLAU PERDUDA ═════ */
  const gran = (x, cel) => poble(`<path d="M84 222V84H276V222z" fill="#e6c79a" ${O}/><path d="M70 86L180 28L290 86z" fill="#a8503a" ${O}/><path d="M142 222V126Q180 90 218 126V222z" fill="#7a3a1c" ${O}/><path d="M180 108V222" ${O}/><circle cx="172" cy="172" r="4" fill="#ffd45e"/><circle cx="188" cy="172" r="4" fill="#ffd45e"/>${x}`, cel);
  H('h5', 'Què obre la clau?', 'Teatre', ple => ple ? inter('#5a2230', '#8a5a34', `<path d="M40 16H320V200H40z" fill="#2c3a70"/><circle cx="180" cy="70" r="26" fill="#fff6d8"/><path d="M40 16H130Q120 110 52 200H40zM320 16H230Q240 110 308 200H320z" fill="#c8202c" ${O}/><path d="M30 8H330V34Q180 60 30 34z" fill="#a01824" ${O}/><path d="M20 200H340V222H20z" fill="#b9743a" ${O}/>${gent(['ANNA', 120, 92, 56], ['SER', 184, 92, 56, 1])}${[40, 110, 180, 250, 320].map(x => `<path d="M${x - 28} 320V280Q${x} 262 ${x + 28} 280V320z" fill="#a01824" ${O}/>`).join('')}${gent(['QUERALT', 86, 224, 50], ['ROC', 154, 246, 48], ['BIEL', 234, 234, 38, 1], ['PAUD', 20, 210, 50])}`, 222) : gran(''), [
    C('Clinc!', 'Escolta i toca el lloc.', 'escena', ['Clinc! Una cosa ha caigut al bosc.', 'La Queralt l’ha sentida molt bé.', 'Què deu ser? Busquem-ho.'], bosc(...MATI, amics()), [el(clau(14, 30, .72)), 'la clau', 'És una clau gran i antiga.'], 'R', {fons: PROVA_BOSC, llocs: LL_BOSC, fi: 0, troba: ['🍂', '🪶', '🌰', '🍃']}),
    C('La Fina en sap', 'Llegeix què diu la Fina i tria la pregunta.', 'pregunta', ['Ahir vam trobar una clau dins del forat de l’arbre.', 'La Fina fa claus i panys.', 'Segur que en sap alguna cosa!'], inter('#d9dde3', '#8a7a6a', `<path d="M40 60H330" stroke="#7a4a24" stroke-width="9"/>${R(7, i => `<path d="M${60 + i * 42} 62V74" ${O}/>${clau(60 + i * 42, 84, .6, 90)}`)}${taula(104, 196, 170)}${clau(160, 178, .8)}${gent(['SER', 206, 92, 78, 1], ['PAUD', 30, 116, 76], ['QUERALT', 112, 232, 62])}`), ['🚪', 'la porta', 'Obre una porta molt alta, al mig del poble.'], 'E', {qui: 'SER', n: PR(`De ferro.|De què és la clau?|De qui és la clau?|On era la clau?
      Cent anys.|Quants anys té la clau?|Quant pesa la clau?|Quantes claus tens?
      Una porta.|Què obre?|Qui obre?|Quan obre?
      Al poble.|On és la porta?|Com és la porta?|De qui és la porta?
      Sí, la conec.|Coneixes aquesta clau?|On és aquesta clau?|Com és aquesta clau?
      --
      Molt alta.|Com és la porta?|On és la porta?|Quan s’obre la porta?
      El meu avi.|Qui va fer la clau?|Quan va fer la clau?|Com va fer la clau?
      A la plaça.|On és l’edifici?|Com és l’edifici?|Quants anys té l’edifici?
      Fa deu anys.|Quan la van perdre?|On la van perdre?|Qui la va perdre?
      Amb una llima.|Amb què es fan les claus?|On es fan les claus?|Qui fa les claus?
      --
      D’aquí a una setmana.|Quan tornaran a obrir?|Des de quan és tancat?|Quant fa que és tancat?
      De tot el poble.|De qui és l’edifici?|D’on és la Fina?|De què és l’edifici?
      Perquè no tenien la clau.|Per què no hi entrava ningú?|Per on hi entraven?|Qui hi entrava?
      Des de fa deu anys.|Des de quan és tancat?|Quan tornaran a obrir?|Fins a quina hora obren?
      Cap a la plaça.|Cap on hem d’anar?|D’on venim?|Per a què serveix la clau?`)}),
    C('El número', 'Escolta i toca el número.', 'numero', ['La Fina ens va parlar d’una porta molt alta.', 'Caminem pels carrers del poble.', 'Quin número busquem?'], poble(gent(['PAUD', 92, 128, 78], ['QUERALT', 176, 216, 66], ['BIEL', 236, 176, 44, 1], ['ROC', 40, 262, 58]) + FANAL(262, 232)), ['🪑', 'les cadires', 'Pel forat del pany veiem moltes cadires, totes de cara al mateix costat.'], 'T', {tip: 'carrer'}),
    C('Un paper a la paret', 'Tria la paraula que falta.', 'nota', ['Ahir vam veure moltes cadires.', 'A la paret hi ha un paper vell.', 'El temps n’ha esborrat algunes paraules.'], gran(paper(112, 168, -4) + gent(['PAUD', 20, 138, 74], ['QUERALT', 228, 222, 62, 1], ['ROC', 132, 264, 56])), ['💡', 'els llums', 'Quan comença, s’apaguen els llums i tothom calla.'], 'A', {n: NO(`Obrim el {dissabte}.|sabó|nas
      La porta és a la {plaça}.|mà|sopa
      Els {nens} paguen la meitat.|núvols|llits
      Comencem a les {vuit}.|pomes|claus
      Veniu amb la {família}!|pluja|finestra
      --
      Les portes s’obren mitja hora {abans}.|lluny|sota
      Si arribeu {tard}, espereu a fora.|blau|ahir
      No es pot entrar {amb} menjar.|entre|contra
      Deixeu els {abrics} a l’entrada.|arbres|ponts
      Hi ha seients {per} a tothom.|sense|fins
      --
      Cal que {arribeu} puntuals.|arribàveu|arribareu
      Ningú no {pot} parlar fort.|poden|puc
      Si {teniu} fred, demaneu una manta.|tindreu|tenint
      Qui {vulgui} seure a davant, que vingui d’hora.|voler|volent
      L’entrada, la podeu {comprar} aquí mateix.|compreu|compraran`)}),
    C('Quin dia obren?', 'Escolta i toca el dia.', 'calendari', ['Ahir vam llegir un paper molt vell.', 'Fa deu anys que la porta és tancada. El poble la vol obrir!', 'Quin dia serà? Busca’l al calendari.'], gran(gent(['SER', 34, 140, 72], ['ANNA', 236, 140, 72, 1], ['BIEL', 158, 246, 44]) + cal(180, 72, .8)), ['👗', 'els vestits', 'Hi ha una habitació plena de vestits. La gent s’hi canvia de roba.'], 'E'),
    C(...SAB, ['Ahir vam saber quin dia obren.', 'Avui tot el poble és davant de la porta.', 'Què sabem d’aquest lloc?'], gran(gent(['PAUD', 8, 138, 70], ['SER', 84, 146, 66], ['VEI', 222, 146, 66, 1], ['ANNA', 286, 138, 70, 1], ['QUERALT', 150, 236, 60])), ['👏', 'les mans', 'Al final, tothom pica de mans.'], 'T', {n: SN(`+La clau és antiga.
      -La porta és molt baixa.|La porta és molt alta.
      +A dins hi ha moltes cadires.
      -La clau és petita.|La clau és gran.
      +A dins hi ha vestits.
      --
      -La porta és al bosc.|La porta és al poble.
      +La Fina fa claus.
      +Quan comença, la gent calla.
      -Les cadires miren cap a llocs diferents.|Totes miren cap al mateix costat.
      +Feia anys que era tancat.
      --
      -Vam trobar la clau sota una pedra.|Era dins del forat de l’arbre.
      +Vam parlar amb la Fina abans de veure les cadires.
      -La gent hi va a dormir.|La gent seu, calla i, al final, pica de mans.
      +Els llums s’apaguen quan comença.
      -Ha estat sempre obert.|Feia deu anys que era tancat.`)})
  ], lle('Què obre la clau?', 'Obre el teatre!', 'Feia deu anys que era tancat.', 'Avui s’hi fa la primera obra.', 'I nosaltres seiem a la primera fila!'));

  /* ═════ 6 · LA FOTO ANTIGA ═════ */
  const sal = x => inter('#e9d3c0', '#a8703a', `${fin(256, 24, 80, 84)}<rect x="22" y="26" width="76" height="96" fill="#8a5a34" ${O}/><path d="M22 74H98" ${O}/>${[30, 44, 58, 36, 52].map((X, i) => `<rect x="${X}" y="${i < 3 ? 38 : 86}" width="11" height="34" fill="${['#c9503a', '#5f86a8', '#d9a03a', '#5fa04c', '#e6d3a8'][i]}" ${O}/>`).join('')}${x}`);
  const fot = (x, y, e = 1, g = -5) => `<g transform="translate(${x} ${y}) rotate(${g}) scale(${e})"><rect x="-40" y="-50" width="80" height="100" fill="#fffaf0" ${O}/><rect x="-32" y="-42" width="64" height="74" fill="#cdbfa2"/><path d="M-16 32V2Q-16 -8 0 -8T16 2V32z" fill="#8f8167"/><circle cy="-20" r="12" fill="#e6dcc4"/><path d="M-13 -18Q-14 -36 0 -36T13 -18Q8 -30 0 -29T-13 -18z" fill="#5c5140"/><rect x="12" y="14" width="18" height="14" fill="#6b5d45"/></g>`;
  H('h6', 'Qui és la noia de la foto?', 'La mestra', ple => sal(ple ? `${taula(110, 210, 150)}${t('🫖', 150, 200, 36)}${t('☕', 200, 200, 28)}${fot(232, 168, .55, 6)}${gent(['MES', 24, 96, 76], ['VEI', 250, 104, 72, 1], ['PAUD', 112, 58, 66], ['QUERALT', 30, 238, 58], ['ROC', 136, 268, 54], ['BIEL', 196, 110, 40, 1])}` : taula(110, 210, 150) + `<rect x="150" y="164" width="70" height="38" fill="#c98f52" ${O}/>`), [
    C('A casa de la Rosa', 'Escolta i toca el lloc.', 'escena', ['La Rosa té una caixa amb fotos antigues.', 'En una hi ha una noia jove. Qui deu ser?', 'Abans, l’ajudem a trobar les seves coses.'], sal(`${taula(112, 200, 150)}<rect x="140" y="156" width="64" height="36" fill="#c98f52" ${O}/>${fot(230, 156, .6, 7)}${gent(['VEI', 30, 112, 78], ['PAUD', 262, 116, 74, 1], ['QUERALT', 150, 246, 58])}`), [el(fot(30, 30, .54, -4)), 'la foto', 'La noia porta una cartera a la mà.'], '', {fons: SALA, llocs: LL_SAL, troba: ['🧶', '📗', '👓', '🧣', '☕']}),
    C('Quin any era?', 'Escolta i toca l’any.', 'numero', ['Ahir vam veure la foto d’una noia.', 'Al darrere de cada foto hi ha un any.', 'Escolta i toca l’any.'], sal(`${fot(110, 168, 1, -8)}${fot(190, 160, 1.05, 5)}<path d="M-200 250H560V640H-200z" fill="#b9743a" ${O}/>${gent(['PAUD', 262, 92, 74, 1], ['BIEL', 30, 196, 46])}`), ['🗓️', 'l’any', 'La foto és del 1965. Ara la noia ja és gran.'], '', {tip: 'any'}),
    C('La Rosa recorda', 'Llegeix què diu la Rosa i tria la pregunta.', 'pregunta', ['La foto és de fa molts anys.', 'La Rosa encara recorda moltes coses.', 'Què li preguntem?'], sal(gent(['VEI', 92, 110, 82], ['PAUD', 190, 116, 78, 1], ['QUERALT', 40, 232, 62]) + fot(182, 92, .5, 4)), ['🔔', 'la campana', 'Començava a treballar quan sonava una campana.'], '', {qui: 'VEI', n: PR(`Al poble.|On vivia?|Com es deia?|Amb qui vivia?
      Vint anys.|Quants anys tenia?|Quants germans tenia?|On vivia?
      Amb autobús.|Com va arribar al poble?|Quan va arribar al poble?|Per què va venir al poble?
      Llargs i negres.|Com tenia els cabells?|On tenia la casa?|Quants anys tenia?
      Sí, molt.|Era simpàtica?|Com era?|On era?
      --
      El mes de setembre.|Quan va arribar?|D’on va arribar?|Com va arribar?
      Una cartera i una maleta.|Què portava?|Qui portava la maleta?|On portava la maleta?
      Perquè hi tenia feina.|Per què va venir?|Quan va venir?|Amb qui va venir?
      A la casa del costat.|On vivia?|Amb qui vivia?|Des de quan hi vivia?
      Tothom.|Qui la coneixia?|On la coneixien?|Com la coneixien?
      --
      Fins que es va jubilar.|Fins quan va treballar?|Des de quan treballava?|On treballava?
      De la ciutat.|D’on venia?|Cap on anava?|Per on passava?
      Quaranta anys.|Quant de temps hi va treballar?|Quan va començar a treballar?|Cada quant treballava?
      Amb tothom.|Amb qui parlava?|De qui parlava?|Sobre què parlava?
      No, mai.|Arribava tard?|Quan arribava?|Per on arribava?`)}),
    C('La campana', 'Posa el rellotge a l’hora.', 'rellotge', ['La Rosa ens va parlar d’una campana.', 'Sonava unes quantes vegades cada matí.', 'Posa el rellotge a l’hora de la campana.'], sal(`${t('🔔', 176, 110, 66)}${gent(['PAUD', 52, 118, 76], ['VEI', 220, 116, 76, 1], ['ROC', 142, 256, 60])}`), ['🏖️', 'l’estiu', 'A l’estiu feia vacances molt llargues.'], '', {h: [8, 11]}),
    C('Una carta vella', 'Tria la paraula que falta.', 'nota', ['Ahir vam saber que tenia vacances llargues.', 'Dins de la caixa també hi ha una carta.', 'És d’un noi del poble. Hi falten paraules.'], sal(`${taula(96, 210, 160)}${paper(174, 164, 4)}${gent(['ANNA', 26, 108, 76], ['BIEL', 236, 166, 44, 1], ['QUERALT', 232, 240, 60, 1])}`), ['🖋️', 'la carta', 'El noi li dona les gràcies per la paciència.'], '', {n: NO(`Estimada {amiga}:|taula|pluja
      Ara visc a la {ciutat}.|cullera|orella
      Tinc una {feina} nova.|neu|setmana
      Penso molt en el {poble}.|sucre|nas
      Una {abraçada} ben forta.|escala|oliva
      --
      T’escric {perquè} t’ho vull explicar.|sense|fins
      Ara treballo {en} un hospital.|entre|sobre
      Cada dia {llegeixo} una estona.|llegeix|llegeixen
      De petit, no m’{agradava} gens.|agradaven|agrades
      Ara, en canvi, m’agrada {molt}.|cap|mai
      --
      No sé si et {recordes} de mi.|recorda|recorden
      Fa vint anys que no ens {veiem}.|veuen|veus
      Si no {fos} per tu, no seria aquí.|sigui|és
      Vas ser la primera persona que em va {escoltar}.|escoltava|escoltat
      Quan {torni} al poble, et vindré a veure.|torno|tornava`)}),
    C(...SAB, ['Ahir vam llegir la carta d’un noi.', 'Ara ho ajuntem tot.', 'Què sabem de la noia de la foto?'], sal(`${fot(180, 110, 1.25, -3)}${gent(['PAUD', 34, 118, 74], ['QUERALT', 104, 226, 62], ['ROC', 186, 256, 58], ['VEI', 258, 118, 74, 1])}`), ['✏️', 'el llapis', 'Mig poble ha après a llegir amb ella.'], '', {n: SN(`+La foto és antiga.
      -A la foto hi ha un noi.|A la foto hi ha una noia.
      +Porta una cartera.
      -Ara és molt jove.|Ara ja és gran.
      +Una campana marcava l’hora.
      --
      +La foto és del 1965.
      -A l’estiu treballava més.|A l’estiu feia vacances.
      +Un noi li va escriure una carta.
      -Les fotos són del Pau.|Les fotos són de la Rosa.
      +La Rosa la recorda.
      --
      -La carta era de la Rosa.|La carta era d’un noi del poble.
      +El noi li dona les gràcies.
      -Només treballava a l’estiu.|A l’estiu feia vacances llargues.
      +Al darrere de la foto hi ha l’any.
      -Ningú del poble no la recorda.|La Rosa la recorda molt bé.`)})
  ], tri('Qui és la noia de la foto?', 'És la mestra!', [['la mestra', 'MES', 1], ['la fornera', 'FOR'], ['la metgessa', 'METV'], ['la modista', 'MOD']], 'Ara està jubilada, i encara li agrada ensenyar.', 'Li portem la foto de quan va arribar al poble.', 'I berenem tots junts!'));

  /* ═════ 7 · LA LLAVOR ═════ */
  const fulles = [0, 1, 2].map(i => 40 + i * 30), flor = (x, y) => `<g transform="translate(${x} ${y})">${R(6, i => `<ellipse cx="0" cy="-8" rx="4.500" ry="8" fill="#fff" stroke="#8a93a0" stroke-width="1.5" transform="rotate(${i * 60})"/>`)}<circle r="4" fill="#9cc47c"/></g>`;
  const pebrot = (x, y, e, c, d) => `<g transform="translate(${x} ${y}) scale(${e})"><path d="M0 -20Q-4 -30 6 -36" fill="none" stroke="#3f7f3a" stroke-width="7" stroke-linecap="round"/><path d="M0 -18Q-26 -30 -28 -2Q-26 28 -14 36Q-6 42 0 35Q6 42 14 36Q26 28 28 -2Q26 -30 0 -18z" fill="${c}" ${O}/><path d="M0 -16Q-8 6 0 34" fill="none" stroke="${d}" stroke-width="3"/><path d="M-17 -10Q-20 6 -14 20" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="5" stroke-linecap="round"/></g>`;
  H('h7', 'Què en sortirà?', 'Pebrot', ple => hort('#bfe6fa', ple ? `${planta(180, 250, 118, pebrot(-26, -46, .62, '#d3262f', '#a01824') + pebrot(30, -74, .6, '#d3262f', '#a01824') + pebrot(4, -18, .55, '#5fa04c', '#3f7f3a'))}${planta(300, 250, 96, pebrot(-16, -44, .55, '#d3262f', '#a01824'))}${gent(['JAR', 30, 108, 76], ['PAUD', 214, 122, 70, 1], ['QUERALT', 104, 226, 60], ['ROC', 196, 268, 56], ['BIEL', 292, 70, 42, 1])}` : `${test(180, 226, 60)}`), [
    C('Com es planta?', 'Tria la paraula que falta.', 'nota', ['És març. L’Amina ens dona una llavor.', '«No us dic què és», riu. «Ja ho veureu!»', 'Llegim com es planta.'], hort('#cfe9f5', `${test(186, 236, 56)}${paper(252, 166, 7)}${gent(['JAR', 30, 104, 80], ['PAUD', 108, 112, 76], ['BIEL', 292, 196, 42, 1])}`), [el(`<path d="M30 12Q50 18 48 34Q44 50 28 49Q11 45 13 29Q16 13 30 12z" fill="#f3dfa6" ${O}/><path d="M21 31Q24 21 33 20" fill="none" stroke="#b99a52" stroke-width="3" stroke-linecap="round"/>`), 'la llavor', 'La llavor és petita, plana i de color clar.'], 'B', {n: NO(`Posa {terra} al test.|llet|roba
      Fes un {forat} petit.|gat|vent
      Tapa la {llavor} amb terra.|lluna|escala
      Tira-hi una mica d’{aigua}.|or|aire
      Deixa el test al {sol}.|foc|llit
      --
      Rega-la {cada} tres dies.|gens|res
      No hi posis {massa} aigua.|cada|ningú
      Si fa {fred}, entra-la a casa.|taronja|dilluns
      Quan sigui {gran}, canvia-la de test.|ahir|res
      Tingues {paciència}: creix a poc a poc.|gana|son
      --
      Cal que la terra {estigui} humida.|està|estarà
      No la {reguis} quan fa molt sol.|regues|regaves
      Si les fulles es tornen grogues, potser {té} massa aigua.|tenen|tens
      Com més sol {tingui}, millor creixerà.|tenia|tenir
      D’aquí a uns mesos, ja la {podreu} collir.|podíeu|heu pogut`)}),
    C('Quin dia la reguem?', 'Escolta i toca el dia.', 'calendari', ['Al març vam plantar una llavor.', 'Ja és abril, i surten les primeres fulles!', 'Quin dia la reguem? Mira el calendari.'], hort('#cfe9f5', `${test(176, 236, 60)}${planta(176, 236, 22)}${gent(['PAUD', 50, 116, 78], ['QUERALT', 226, 222, 64, 1], ['BIEL', 262, 150, 44, 1])}`), ['🌱', 'les fulles', 'Li agrada la calor. Si fa fred, no creix.'], 'E'),
    C('Quant ha crescut?', 'Escolta i toca la planta.', 'mida', ['A l’abril van sortir les primeres fulles.', 'Ja és maig. L’Amina en té moltes!', 'Mesurem-les amb el regle.'], hort('#bfe6fa', `${planta(150, 262, 50)}${planta(204, 262, 72)}${planta(258, 262, 40)}${gent(['JAR', 30, 110, 78], ['ROC', 272, 262, 56, 1])}<path d="M118 262V150" stroke="#f2c84b" stroke-width="11"/><path d="M114 250h8M114 232h8M114 214h8M114 196h8M114 178h8M114 160h8" stroke="#2a1a0e" stroke-width="2"/>`), ['📏', 'el regle', 'No és cap arbre: és una planta baixa.'], 'T'),
    C('Les eines de l’Amina', 'Escolta i toca el lloc.', 'escena', ['Al maig vam mesurar les plantes.', 'Ja és juny. Han sortit flors petites i blanques!', 'L’Amina no troba les seves coses.'], hort('#bfe6fa', `${planta(190, 262, 92, flor(-20, -34) + flor(22, -58) + flor(-16, -80))}${gent(['JAR', 52, 108, 80], ['PAUD', 232, 114, 76, 1], ['QUERALT', 128, 236, 58])}`), [el(`<g transform="translate(30 31) scale(2.100)">${flor(0, 0)}</g>`), 'la flor', 'Té la flor blanca i petita. Després, de la flor en surt el fruit.'], 'P', {fons: HORT, llocs: LL_HOR, troba: ['🧤', '🪣', '✂️', '🥾', '👒']}),
    C('Parlem amb l’Amina', 'Llegeix què diu l’Amina i tria la pregunta.', 'pregunta', ['Al juny van sortir les flors.', 'Ja és juliol. Hi ha un fruit petit i verd.', 'Què li preguntem, a l’Amina?'], hort('#9fd6f2', `<circle cx="292" cy="48" r="25" fill="#ffd45e"/>${planta(186, 262, 104, `<circle cx="-20" cy="-40" r="9" fill="#5fa04c" ${O}/><circle cx="22" cy="-64" r="8" fill="#5fa04c" ${O}/>`)}${gent(['JAR', 62, 106, 82], ['PAUD', 226, 114, 76, 1], ['BIEL', 30, 196, 42])}`), ['🟢', 'el fruit', 'El fruit és verd i brillant, però encara ha de canviar de color.'], 'O', {qui: 'JAR', n: PR(`Al matí.|Quan regues?|On regues?|Amb què regues?
      Amb la regadora.|Amb què regues?|Quan regues?|Qui rega?
      Verd.|De quin color és?|Quant pesa?|On és?
      Sí, i és molt bo.|Es pot menjar?|Qui en menja?|On es menja?
      Set.|Quantes plantes tens?|Com són les plantes?|De qui són les plantes?
      --
      Perquè encara és petit.|Per què no el collim?|On el collim?|Qui el cull?
      D’aquí a un mes.|Quan el collirem?|On el collirem?|Com el collirem?
      Cru o cuit.|Com es menja?|Quan es menja?|Qui en menja?
      No pica gens.|Pica?|Quant val?|On creix?
      De la meva mare.|De qui és l’hort?|On és l’hort?|Com és l’hort?
      --
      Un cop cada tres dies.|Cada quant el regues?|Quanta aigua hi poses?|Des de quan el regues?
      Mig litre.|Quanta aigua hi poses?|Cada quant hi poses aigua?|On guardes l’aigua?
      Des de fa trenta anys.|Des de quan tens l’hort?|Fins quan tindràs l’hort?|Per què tens un hort?
      Sí, i sempre en guardo llavors.|En plantes cada any?|Quan en plantes?|On en plantes?
      Amb els veïns.|Amb qui ho comparteixes?|Per a què ho fas servir?|D’on ho treus?`)}),
    C(...SAB, ['Al juliol hi havia un fruit verd.', 'Ja és agost. Ha canviat de color!', 'Abans de collir-lo, pensem-hi.'], hort('#9fd6f2', `<circle cx="60" cy="48" r="25" fill="#ffd45e"/>${planta(184, 262, 112, `<text x="0" y="-36" font-size="46" font-weight="700" font-family="Quicksand" text-anchor="middle" fill="#a34c12" stroke="#fffaf0" stroke-width="7" paint-order="stroke">?</text>`)}${gent(['PAUD', 52, 116, 76], ['JAR', 238, 110, 78, 1], ['QUERALT', 120, 240, 56], ['ROC', 196, 272, 52])}`), ['🔴', 'el color', 'Ara és vermell. Per dins és gairebé buit, amb moltes llavors.'], 'R', {n: SN(`+La flor és blanca.
      -La llavor és molt gran.|La llavor és petita.
      +Al principi, el fruit és verd.
      -Li agrada el fred.|Li agrada la calor.
      +Ara el fruit és vermell.
      --
      +Si fa fred, no creix.
      -És un arbre molt alt.|És una planta baixa.
      +Primer surt la flor i després, el fruit.
      -La llavor era negra i rodona.|Era plana i de color clar.
      +A dins del fruit hi ha llavors.
      --
      -Vam plantar la llavor a l’estiu.|La vam plantar al març.
      +El fruit ha canviat de color entre el juliol i l’agost.
      -Per dins és ple d’aigua.|Per dins és gairebé buit.
      +Les fulles van sortir abans que les flors.
      -El primer dia, l’Amina ens va dir què era.|No ens ho va voler dir.`)})
  ], lle('Què en sortirà?', 'És un pebrot!', 'El tallem i ens el mengem amb pa.', 'A dins hem trobat moltes llavors.', 'En guardem una per a l’any que ve.'));

  /* ═════ 8 · EL SOROLL DE LA NIT ═════ */
  const nit = x => riu(...NIT, x, LLU2), NOTA = (x, y) => t('🎵', x, y, 30);
  H('h8', 'Qui fa aquest soroll?', 'Gripau', ple => nit(pedres(180, 268) + (ple ? gripau(190, 236, 1.05) + gent(['PAUD', 26, 116, 74], ['ANNA', 282, 118, 74, 1], ['QUERALT', 92, 224, 60], ['ROC', 236, 262, 58, 1], ['BIEL', 112, 118, 42]) : '')), [
    C('A quina hora comença?', 'Posa el rellotge a l’hora.', 'rellotge', ['Són les tantes, i ningú pot dormir.', '«Tu… tu… tu…» Sempre la mateixa nota!', 'A quina hora comença? Posa el rellotge.'], inter('#3a4a80', '#8a5a34', `${fin(206, 34, 110, 100, '#1f2c5c', '<circle cx="288" cy="64" r="15" fill="#fff6d8"/>')}${NOTA(166, 76)}${NOTA(188, 116)}<path d="M20 250V170M190 250V206" stroke="#6b4420" stroke-width="9"/><path d="M20 206H190V244H20z" fill="#8fbfe0" ${O}/>${gent(['PAUD', 54, 96, 74], ['QUERALT', 214, 200, 64, 1], ['BIEL', 128, 166, 42])}`), ['🌕', 'la nit', 'Només se sent quan es fa fosc.'], 'U', {h: [9, 12]}),
    C('Amb la llanterna', 'Escolta i toca el lloc.', 'escena', ['Ahir el soroll va començar quan es feia fosc.', 'Avui ha plogut, i se sent més fort!', 'Busquem amb la llanterna.'], nit(`<path d="M128 196L330 120V250z" fill="#ffe9a8" opacity=".35"/>${t('🔦', 124, 210, 30)}${NOTA(290, 110)}${gent(['PAUD', 48, 122, 78], ['QUERALT', 150, 228, 62], ['BIEL', 20, 108, 42])}`), ['🌧️', 'la pluja', 'Quan ha plogut, se sent més.'], 'I', {fons: RIU, llocs: LL_RIU, troba: ['🍃', '🐌', '🪶', '🐜', '🦋']}),
    C('D’on ve?', 'Escolta i toca el lloc.', 'mapa', ['Ahir vam trobar fulles i cargols, però ell no hi era.', 'El soroll ve de més lluny.', 'Agafem el mapa i la brúixola.'], nit(`<g transform="rotate(-5 186 236)"><rect x="134" y="200" width="104" height="70" fill="#f6e7c0" ${O}/><path d="M146 250Q170 214 190 236T228 214" fill="none" stroke="#c9503a" stroke-width="5" stroke-dasharray="8 7"/></g>${NOTA(300, 120)}${gent(['ANNA', 50, 116, 78], ['QUERALT', 244, 212, 64, 1], ['BIEL', 148, 142, 42])}`), ['💧', 'l’aigua', 'Ve de prop de l’aigua, d’entre les pedres.'], 'G'),
    C('El Roc coneix els veïns', 'Llegeix què diu el Roc i tria la pregunta.', 'pregunta', ['Ara sabem que ve de prop de l’aigua.', 'El Roc hi viu i coneix tothom.', 'Què li preguntem?'], nit(`${pedres(206, 262)}${gent(['ROC', 176, 214, 84, 1], ['PAUD', 44, 120, 78], ['QUERALT', 110, 226, 60])}${NOTA(304, 130)}`), ['🦟', 'el menjar', 'Menja mosquits, cucs i aranyes.'], 'P', {qui: 'ROC', n: PR(`De nit.|Quan surt?|On viu?|Què menja?
      Mosquits.|Què menja?|Quan menja?|On menja?
      Prop del riu.|On viu?|Quan dorm?|Què menja?
      Quatre.|Quantes potes té?|Com té les potes?|Com es diu?
      No, no vola.|Vola?|On vola?|Quan vola?
      --
      Entre les pedres.|On s’amaga?|Quan s’amaga?|Per què s’amaga?
      Perquè busca parella.|Per què canta?|Quan canta?|On canta?
      A la primavera.|Quan canta més?|On canta més?|Qui canta més?
      A poc a poc.|Com camina?|Cap on camina?|Amb qui camina?
      Com mitja mà.|Com és de gran?|Com es diu?|Com canta?
      --
      Fins que surt el sol.|Fins quan canta?|Des d’on canta?|Per a qui canta?
      De les serps.|De qui s’amaga?|A qui s’assembla?|Amb què s’amaga?
      Amb la llengua.|Amb què caça?|Què caça?|A quina hora caça?
      Dins de l’aigua.|On neixen els petits?|Quan neixen els petits?|Quants petits neixen?
      Sota terra.|On passa l’hivern?|Amb qui passa l’hivern?|Com passa l’hivern?`)}),
    C('El quadern', 'Tria la paraula que falta.', 'nota', ['El Roc ens va explicar què menja.', 'La Queralt ho apunta tot en un quadern.', 'Una gota d’aigua n’ha esborrat paraules.'], nit(`${paper(206, 226, 6)}${gent(['QUERALT', 110, 188, 84], ['PAUD', 24, 116, 74], ['BIEL', 272, 158, 44, 1])}`), [el(`<ellipse cx="16" cy="40" rx="8" ry="10" fill="#7a6a3c"/>${[-7, -2, 3, 8].map(d => `<path d="M${15 + d / 2} 34L${13 + d * 1.6} 16" stroke="#7a6a3c" stroke-width="3.500" stroke-linecap="round"/>`).join('')}<ellipse cx="43" cy="44" rx="9" ry="11" fill="#7a6a3c"/>${[-10, -5, 0, 5, 10].map(d => `<path d="M${43 + d / 2} 38L${43 + d * 1.4} 14" stroke="#7a6a3c" stroke-width="3.500" stroke-linecap="round"/>`).join('')}`), 'els dits', 'Té quatre dits a les potes del davant i cinc a les del darrere.'], 'A', {n: NO(`Surt de {nit}.|sabó|peix
      Té {quatre} potes.|blau|tard
      Viu prop del {riu}.|forn|llapis
      No té {ales}.|núvols|dissabtes
      Fa sempre el {mateix} soroll.|dijous|gener
      --
      Quan ens {acostem}, calla.|acosta|acosten
      Canta {sense} parar.|entre|durant
      És {més} gran que un escarabat.|molt|gens
      De dia dorm {sota} una pedra.|mentre|quan
      Camina, però gairebé no {salta}.|salten|saltes
      --
      Si no {fem} soroll, tornarà a cantar.|fèiem|farem
      Abans que {surti} el sol, s’amaga.|surt|sortia
      Encara no l’hem {vist}.|veure|veiem
      Potser és més a {prop} del que sembla.|proper|pròxims
      Els mosquits, els {caça} amb la llengua.|caço|cacen`)}),
    C(...SAB, ['Ahir vam acabar el quadern.', 'La llanterna il·lumina una cosa petita, entre les pedres…', 'Qui és? Pensem-hi.'], nit(`${pedres(208, 262)}<path d="M104 206L300 190V290z" fill="#ffe9a8" opacity=".4"/><text x="226" y="244" font-size="50" font-weight="700" font-family="Quicksand" text-anchor="middle" fill="#fff6d8">?</text>${t('🔦', 102, 214, 30)}${gent(['PAUD', 28, 122, 78], ['QUERALT', 110, 232, 58], ['BIEL', 280, 130, 42, 1])}`), ['🟤', 'la pell', 'Té la pell seca i amb berrugues.'], 'R', {n: SN(`+Surt de nit.
      -Se sent al migdia.|Se sent quan es fa fosc.
      +Menja mosquits.
      -Té sis potes.|Té quatre potes.
      +Viu prop de l’aigua.
      --
      +Quan ha plogut, se sent més.
      -Té la pell plena de pèl.|Té la pell seca i amb berrugues.
      +També menja cucs.
      -Té cinc dits a totes les potes.|Al davant en té quatre.
      +El Roc el coneix.
      --
      -El vam veure la primera nit.|La primera nit només el vam sentir.
      +La Queralt ho va apuntar tot en un quadern.
      -El soroll ve de dalt d’un arbre.|Ve d’entre les pedres, prop de l’aigua.
      +El soroll és sempre la mateixa nota.
      -Menja herba i fulles.|Menja mosquits, cucs i aranyes.`)})
  ], lle('Qui fa aquest soroll?', 'És un gripau!', 'Canta perquè busca parella.', 'Ens quedem una estona amb ell, en silenci.', 'Ara que sabem qui és, dormirem bé.'));

  /* ═════ 9 · LA PRIMERA SETMANA DE FEINA ═════ */
  const forn = x => inter('#f0d3a8', '#b9845a', `<path d="M196 226V112Q196 50 272 50T348 112V226z" fill="#b9694a" ${O}/><path d="M226 200V146Q226 108 272 108T318 146V200z" fill="#2a1a0e" ${O}/><path d="M236 198Q244 160 256 184Q270 138 284 182Q298 160 306 198z" fill="#ff9a2c"/>${x}`);
  const carrer = x => qd('#2c3a70', `${LLU2}${casa(-70, 92, 78, 130, '#8f84a0', '#5a3a4a')}${casa(8, 110, 66, 112, '#7f88a8', '#5a3a4a')}${casa(296, 100, 74, 122, '#8a90b0', '#5a3a4a')}<path d="M-200 216H560V640H-200z" fill="#565a6e"/>${FANAL(94, 228)}${x}`);
  H('h9', 'Quina feina fa l’Omar?', 'Forner', ple => ple ? forn(`${taula(40, 214, 130)}${t('🥖', 72, 206, 36)}${t('🍞', 108, 206, 36)}${t('🥐', 144, 206, 34)}${gent(['FORN', 128, 84, 80], ['ANNA', 40, 78, 70], ['PAUD', 262, 130, 72, 1], ['QUERALT', 196, 238, 58, 1], ['ROC', 62, 274, 54], ['BIEL', 12, 60, 40])}`) : carrer(casa(150, 96, 110, 126, '#a89a90', '#5a3a4a')), [
    C('El despertador', 'Posa el rellotge a l’hora.', 'rellotge', ['L’Omar viu al costat de l’Anna.', 'Aquesta setmana comença una feina nova!', 'A quina hora s’ha de llevar?'], inter('#3a4a80', '#8a5a34', `${fin(214, 34, 104, 96, '#1f2c5c', '<circle cx="290" cy="64" r="15" fill="#fff6d8"/>')}<path d="M20 256V170M196 256V210" stroke="#6b4420" stroke-width="9"/><path d="M20 210H196V248H20z" fill="#c9503a" ${O}/>${gent(['OMAR', 66, 98, 76])}<path d="M226 234V196H300V234" fill="#a9662f" ${O}/>${t('⏰', 262, 192, 44)}`), ['⏰', 'el despertador', 'Comença a treballar quan encara és de nit.'], 'N', {h: [3, 5]}),
    C('L’autobús de nit', 'Escolta i toca la parada.', 'parades', ['Ahir va ser el primer dia de feina de l’Omar.', 'Avui agafa l’autobús. No hi ha ningú al carrer.', 'A quina parada ha de baixar?'], carrer(`${t('🚌', 226, 236, 110)}${gent(['OMAR', 106, 134, 78])}`), ['🥼', 'la roba', 'Porta roba blanca i un davantal.'], 'R', {bus: 1}),
    C('La bossa de la feina', 'Escolta, posa les coses a la bossa i tanca-la.', 'cistell', ['Ahir l’Omar va estrenar la roba de la feina.', 'Avui es prepara la bossa.', 'Escolta i posa-hi les coses.'], inter('#e6d3b0', '#a8703a', `${fin(232, 30, 92, 86, '#1f2c5c')}${taula(128, 200, 160)}<path d="M168 190V150H248V190z" fill="#5f8f6a" ${O}/><path d="M186 150V136H230V150" fill="none" stroke="#2a1a0e" stroke-width="5"/>${gent(['OMAR', 46, 104, 80], ['BIEL', 262, 154, 42, 1])}`), ['💧', 'la barreja', 'Primer, barreja aigua, sal i una altra cosa.'], 'F', {it: [['🧢', 'gorra', 'gorres', 1], ['👕', 'samarreta', 'samarretes', 1], ['👟', 'sabata', 'sabates', 1], ['🧣', 'bufanda', 'bufandes', 1], ['🔑', 'clau', 'claus', 1], ['🍎', 'poma', 'pomes', 1], ['📓', 'quadern', 'quaderns', 0], ['🖊️', 'bolígraf', 'bolígrafs', 0]]}),
    C('Els pesos', 'Escolta i posa els grams justos.', 'bascula', ['L’Omar ja sap què ha de barrejar.', 'La seva cap li diu els pesos.', 'Posa els grams justos a la balança.'], inter('#f0e0c4', '#b9845a', `${taula(106, 196, 150)}<path d="M142 186h76l-10 -24h-56z" fill="#5f86a8" ${O}/><circle cx="180" cy="174" r="9" fill="#fffdf2" ${O}/><path d="M132 154H228q-8 14 -48 14t-48 -14z" fill="#d9dde3" ${O}/><path d="M150 152Q180 118 210 152z" fill="#fffdf6" ${O}/>${gent(['OMAR', 34, 100, 80], ['VEI', 250, 102, 78, 1])}`), ['⏳', 'l’espera', 'Després ho tapa, espera més d’una hora… i creix!'], 'E'),
    C('A la botiga', 'Escolta el preu i posa les monedes.', 'monedes', ['Ahir l’Omar va haver d’esperar una bona estona.', 'Avui ajuda a la botiga, a l’hora d’obrir.', 'Cobrem amb les monedes justes.'], inter('#f6dfc0', '#b9845a', `<path d="M120 190H480V250H120z" fill="#c98442" ${O}/><rect x="112" y="178" width="380" height="16" fill="#fff8e6" ${O}/>${gent(['OMAR', 196, 62, 76, 1], ['PAUD', 26, 122, 78], ['QUERALT', 110, 246, 58])}<path d="M120 190H480V250H120z" fill="#c98442" ${O}/><rect x="112" y="178" width="380" height="16" fill="#fff8e6" ${O}/>`), ['🔥', 'la calor', 'Treballa al costat d’una cosa molt calenta.'], 'R'),
    C(...SAB, ['Avui és el sisè dia de feina.', 'L’Omar està cansat, però content.', 'Què sabem de la seva feina?'], carrer(`${gent(['OMAR', 150, 120, 84], ['ANNA', 64, 124, 78], ['QUERALT', 236, 218, 62, 1])}<text x="250" y="150" font-size="56" font-weight="700" font-family="Quicksand" fill="#fff6d8">?</text>`), ['👃', 'l’olor', 'Quan obren, fa tan bona olor que la gent fa cua.'], 'O', {n: SN(`+L’Omar es lleva molt d’hora.
      -Porta roba negra.|Porta roba blanca.
      +Hi va amb autobús.
      -Fa fred on treballa.|Hi fa molta calor.
      +La gent fa cua.
      --
      +Comença quan encara és de nit.
      -Només barreja aigua i sal.|També hi posa una altra cosa.
      +Porta un davantal.
      -Fa deu anys que hi treballa.|És la primera setmana.
      +Fa servir una balança.
      --
      -Quan hi va, el carrer és ple de gent.|No hi ha ningú al carrer.
      +El que barreja ha d’esperar més d’una hora.
      -Treballa sol, sense cap.|Té una cap, que li diu els pesos.
      +El que ha tapat creix.
      -Només ven a la botiga.|També barreja, pesa i espera.`)})
  ], lle('Quina feina fa?', 'L’Omar és forner!', 'Cada nit fa el pa per a tot el barri.', 'Avui ens n’ha donat un, encara calent.', 'Felicitats, Omar!'));

  /* ═════ 10 · LA FESTA SORPRESA ═════ (el protagonista no surt MAI a les escenes) */
  const garl = `<path d="M-20 40Q90 92 180 52T380 44" fill="none" stroke="#fff3d6" stroke-width="3"/>${[20, 70, 120, 170, 220, 270, 320].map((x, i) => `<circle cx="${x}" cy="${[64, 72, 70, 58, 50, 54, 52][i]}" r="8" fill="${['#ffd45e', '#ff9a5c', '#9cc47c', '#ffe9a8'][i % 4]}" ${O}/>`).join('')}`;
  H('h10', 'Per a qui és la festa?', 'La festa del Roc', ple => riu('#2c3a70', ['#3a6b56', '#4f9562'], `${ple ? garl + gent(['ROC', 120, 196, 96], ['PAUD', 20, 108, 74], ['ANNA', 282, 110, 74, 1], ['QUERALT', 226, 214, 64, 1], ['BIEL', 220, 96, 46, 1]) + t('🎂', 92, 282, 46) + pedres(236, 282) : ''}`, LLU2), [
    C('La invitació', 'Tria la paraula que falta.', 'nota', ['L’Anna prepara una festa sorpresa.', 'És per a un dels quatre amics… i no ho sap!', 'Llegim la invitació.'], bosc(...MATI, `${paper(206, 232, 5)}${gent(['ANNA', 92, 124, 78], ['BIEL', 232, 156, 46, 1], ['QUERALT', 252, 220, 60, 1])}`), ['🤫', 'el secret', 'És un dels quatre amics, i no ho sap.'], '', {n: NO(`Hi ha una {festa}!|sabata|nevera
      És un {secret}.|plat|nas
      Porta alguna cosa per {menjar}.|ploure|nevar
      Posa’t {roba} còmoda.|aigua|llet
      No ho diguis a {ningú}.|enlloc|gens
      --
      Quedem {davant} de la bústia.|mentre|sense
      Arriba una mica {abans}.|sota|dins
      Si {plou}, la farem a la cabana.|plovia|plourà
      Hi haurà música {fins} a les deu.|entre|sobre
      Porta el {got} de casa.|núvol|dijous
      --
      Fes veure que no en {saps} res.|sap|saben
      Quan {arribi}, cridarem tots alhora.|arriba|arribava
      Que ningú no {digui} res!|diu|deia
      Si et pregunta on vas, {digues}-li que a passejar.|dius|deies
      Tant de bo li {agradi}!|agrada|agradava`)}),
    C('Quin dia serà?', 'Escolta i toca el dia.', 'calendari', ['Ahir vam llegir la invitació.', 'La festa serà quan es faci fosc.', 'Quin dia? Mira el calendari.'], bosc(...ALBA, `${cal(190, 104, 1.1)}${gent(['ANNA', 84, 124, 78], ['PAUD', 214, 126, 78, 1], ['QUERALT', 148, 234, 62])}`, SOL), ['💤', 'la son', 'Farem la festa de nit, perquè de dia acostuma a dormir.'], ''),
    C('El que falta', 'Escolta i omple el cistell.', 'cistell', ['Ja sabem quin dia és la festa.', 'Avui comprem el que falta.', 'Escolta i omple el cistell.'], merc(gent(['ANNA', 40, 130, 80], ['QUERALT', 120, 226, 64], ['BIEL', 300, 196, 42, 1]) + t('🎁', 214, 274, 44)), ['🎁', 'el regal', 'El regal és una pedra llisa i molt bonica.'], '', {bot: ['Buida’l', 'Ja està'], it: [['🕯️', 'espelma', 'espelmes', 1], ['🍪', 'galeta', 'galetes', 1], ['🍎', 'poma', 'pomes', 1], ['🥄', 'cullera', 'culleres', 1], ['🍽️', 'plat', 'plats', 0], ['🍐', 'pera', 'peres', 1], ['🎁', 'regal', 'regals', 0], ['🍋', 'llimona', 'llimones', 1]]}),
    C('Massa ben amagat', 'Escolta i toca el lloc.', 'escena', ['Ahir vam comprar les coses de la festa.', 'La Queralt les ha amagades massa bé!', 'Ara les hem de trobar. On són?'], nit(gent(['QUERALT', 148, 200, 82], ['PAUD', 46, 118, 78], ['ANNA', 246, 120, 76, 1]) + '<text x="196" y="186" font-size="46" font-weight="700" font-family="Quicksand" fill="#fff6d8">?</text>'), ['🌊', 'el riu', 'Farem la festa vora el riu, a prop de casa seva.'], '', {fons: RIU, llocs: LL_RIU, troba: ['🕯️', '🍪', '🎁', '🥄', '🍽️']}),
    C('El pastís', 'Escolta el preu i posa les monedes.', 'monedes', ['Ja hem trobat tot el que estava amagat.', 'Ara falta el pastís! El comprem al poble.', 'Paguem amb les monedes justes.'], inter('#f6dfc0', '#b9845a', `<path d="M130 190H480V250H130z" fill="#c98442" ${O}/><rect x="122" y="178" width="380" height="16" fill="#fff8e6" ${O}/>${t('🎂', 210, 174, 58)}${t('🍪', 280, 174, 32)}${gent(['ANNA', 30, 114, 80], ['BIEL', 110, 150, 44], ['QUERALT', 112, 240, 60])}`), ['🎂', 'el pastís', 'No porta nous ni glans, perquè no li agraden gens.'], ''),
    C(...SAB, ['Ahir vam comprar el pastís.', 'Ja és de nit. Estem tots amagats. Silenci!', 'Per a qui és? Pensem-hi.'], nit(`${garl}${t('🎂', 196, 282, 46)}${gent(['ANNA', 24, 120, 76], ['PAUD', 276, 120, 76, 1], ['BIEL', 106, 148, 44], ['QUERALT', 104, 226, 60])}`), ['🪶', 'la ploma', 'Aquesta ploma no és seva: no té plomes ni pèl.'], '', {n: SN(`+La festa és un secret.
      -És per a l’Anna.|És per a un dels quatre amics.
      +La festa és de nit.
      -El regal és un llibre.|El regal és una pedra.
      +Hi ha un pastís.
      --
      +De dia, acostuma a dormir.
      -El pastís porta nous.|No porta ni nous ni glans.
      +La festa és vora el riu.
      -Ja sap que li fem una festa.|No en sap res.
      +La Queralt ho va amagar tot.
      --
      -Té plomes de colors.|No té plomes ni pèl.
      +Vam comprar les coses abans d’amagar-les.
      -La festa es fa al migdia.|Es fa de nit.
      +Casa seva és a prop del riu.
      -Li encanten les glans.|No li agraden gens.`)})
  ], tri('Per a qui és la festa?', 'És per al Roc!', [['el Roc', 'ROC', 1], ['el Biel', 'BIEL'], ['la Queralt', 'QUERALT'], ['el Pau', 'PAUD']], 'Treu el cap de l’aigua i no s’ho creu.', 'La pedra li ha agradat molt!', 'Felicitats, Roc!'));

  /* ═════ 11 · EL MAPA ANTIC ═════ */
  const mar = (x, cel = '#bfe6fa') => qd(cel, `<circle cx="292" cy="46" r="23" fill="#ffd45e"/><path d="M-200 128H560V210H-200z" fill="#3f8fc4"/><path d="M-20 158h40M110 172h46M240 152h44" stroke="#bfe0f2" stroke-width="4" stroke-linecap="round"/><path d="M-200 200Q20 184 180 204T560 196V640H-200z" fill="#f3dca6"/><path d="M-200 200Q20 184 180 204T560 196" fill="none" stroke="#fff" stroke-width="7"/>${x}`);
  const turo = (x, cel = '#cfe9f5') => qd(cel, `<path d="M-200 200Q60 96 220 150T560 120V640H-200z" fill="#9cc47c"/><path d="M-200 250Q160 190 560 236V640H-200z" fill="#b5cf85"/><path d="M60 330Q150 270 190 230T268 142" fill="none" stroke="#ecd9a8" stroke-width="24"/><g><path d="M310 190Q316 130 276 96" fill="none" stroke="#6b4420" stroke-width="12" stroke-linecap="round"/><path d="M216 96Q232 60 276 66T330 92Q300 112 262 108T216 96z" fill="#3f7f4a" ${O}/></g>${x}`);
  const mapaP = (x, y, e = 1, g = -6) => `<g transform="translate(${x} ${y}) rotate(${g}) scale(${e})"><path d="M-54 -36L-18 -30L18 -38L54 -32V34L18 28L-18 36L-54 30z" fill="#ecd39a" ${O}/><path d="M-18 -30V36M18 -38V28" stroke="#b99a5a" stroke-width="2.500"/><path d="M-42 18Q-20 -14 4 6T40 -14" fill="none" stroke="#c9503a" stroke-width="5" stroke-dasharray="9 7"/></g>`;
  H('h11', 'On ens porta el mapa?', 'Platja', ple => ple ? mar(gent(['PAUD', 50, 114, 78], ['QUERALT', 138, 214, 66], ['ROC', 210, 256, 62], ['BIEL', 236, 148, 46, 1]) + t('🐚', 300, 284, 36) + t('⛵', 226, 150, 34)) : turo(''), [
    C('Dins d’un llibre', 'Tria la paraula que falta.', 'nota', ['La Queralt obre un llibre vell.', 'En cau un mapa molt antic!', 'Al darrere hi ha paraules mig esborrades.'], bosc(...MATI, `${mapaP(206, 246, 1)}${gent(['QUERALT', 92, 186, 84], ['PAUD', 232, 118, 78, 1], ['BIEL', 156, 138, 44])}`), ['🗺️', 'el mapa', 'El mapa és vell i fa olor de sal.'], 'J', {n: NO(`Segueix el {camí}.|sopar|dimecres
      Passa pel {pont}.|plat|gener
      Camina tot el {dia}.|pa|llit
      Descansa sota un {arbre}.|ull|abril
      No perdis el {mapa}!|sostre|núvol
      --
      Surt {quan} surti el sol.|entre|sobre
      Camina {cap} a l’est.|sense|des
      No et {perdis}: mira el mapa.|perd|perdia
      Si tens {set}, hi ha una font.|llum|veu
      Arribaràs {abans} de la nit.|damunt|dins
      --
      Quan {vegis} el pi, ja hi ets a prop.|veies|veuràs
      No {tinguis} pressa: val la pena.|tenies|tindràs
      Segueix el riu, que {baixa} cap allà mateix.|baixen|baixes
      Si {bufa} vent, ves amb compte.|bufen|bufo
      Treu-te les sabates abans d’{arribar}-hi.|arribes|arribat`)}),
    C('La brúixola', 'Escolta i toca el lloc.', 'mapa', ['Ahir vam trobar un mapa antic.', 'El Pau porta una brúixola.', 'Cap on hem d’anar?'], turo(`${mapaP(196, 250, .9, 4)}${t('🧭', 136, 150, 40)}${gent(['PAUD', 48, 118, 80], ['QUERALT', 250, 226, 62, 1], ['BIEL', 178, 130, 44])}`), ['🧭', 'la brúixola', 'Des del bosc, sempre cap a l’est.'], 'A'),
    C('Un descans', 'Escolta i toca el lloc.', 'escena', ['Ahir vam caminar cap a l’est.', 'Avui descansem una estona.', 'La motxilla s’ha obert, i ha caigut tot!'], bosc(...MATI, `${t('🎒', 200, 264, 52)}${gent(['PAUD', 86, 122, 80], ['QUERALT', 236, 218, 62, 1], ['ROC', 118, 266, 56], ['BIEL', 192, 148, 44])}`), [el(`<path d="M40 58Q46 34 26 20" fill="none" stroke="#6b4420" stroke-width="7" stroke-linecap="round"/><path d="M4 22Q8 4 28 6T58 20Q44 30 26 27T4 22z" fill="#3f7f4a" ${O}/>`), 'els pins', 'Els pins són torts: han crescut amb molt de vent.'], 'P', {fons: PROVA_BOSC, llocs: LL_BOSC, troba: ['🧢', '🧭', '🍎', '🧤', '🔦']}),
    C('La dona del barret', 'Llegeix què diu i tria la pregunta.', 'pregunta', ['Ahir vam veure uns pins torts.', 'Avui trobem una dona que torna de treballar.', 'Ella coneix el camí!'], turo(gent(['PES', 168, 116, 82, 1], ['PAUD', 58, 120, 80], ['QUERALT', 112, 236, 60])), ['🦶', 'els peus', 'Allà, la gent va descalça.'], 'T', {qui: 'PES', n: PR(`Per aquest camí.|Per on hi anem?|Quan hi anem?|Amb qui hi anem?
      Mitja hora.|Quant falta?|On és?|Com es diu?
      A l’estiu.|Quan hi va més gent?|Com hi va la gent?|Per on hi va la gent?
      Sí, molt.|És bonic?|Com és?|On és?
      A peu.|Com hi vas?|Quan hi vas?|Amb qui hi vas?
      --
      Cada matí.|Cada quant hi vas?|Amb què hi vas?|Per què hi vas?
      Amb la meva filla.|Amb qui hi vas?|A què hi vas?|Quan hi vas?
      No, no cal pagar.|És car?|És lluny?|És gran?
      Perquè hi treballo.|Per què hi vas tan d’hora?|Amb qui hi vas?|Fins quan t’hi quedes?
      A l’esquerra del pont.|On comença el camí?|Com és el camí?|De qui és el camí?
      --
      Des de dalt d’aquell turó.|Des d’on es veu?|Des de quan hi vas?|Fins quan t’hi quedes?
      Uns tres quilòmetres.|A quina distància és?|A quina hora hi arribarem?|A qui ho preguntem?
      De la meva àvia.|De qui ho vas aprendre?|Per a qui ho vas aprendre?|Quan ho vas aprendre?
      Quan bufa molt de vent.|Quan no s’hi pot anar?|Per on no s’hi pot anar?|Amb qui no s’hi pot anar?
      Sense sabates.|Com hi camina la gent?|Per on hi camina la gent?|Cap on hi camina la gent?`)}),
    C('La motxilla', 'Escolta, posa les coses a la motxilla i tanca-la.', 'cistell', ['Ahir ens van dir que allà la gent va descalça.', 'Ja som molt a prop!', 'Preparem la motxilla per a demà.'], turo(`${t('🎒', 186, 270, 58)}${gent(['PAUD', 70, 120, 80], ['QUERALT', 222, 226, 62, 1], ['ROC', 100, 272, 54])}`, '#f3cfa8'), ['🧢', 'la gorra', 'Cal portar gorra: no hi ha cap arbre que faci ombra.'], 'A', {it: [['👕', 'samarreta', 'samarretes', 1], ['📕', 'llibre', 'llibres', 0], ['🧢', 'gorra', 'gorres', 1], ['🍎', 'poma', 'pomes', 1], ['🥪', 'entrepà', 'entrepans', 0], ['🍐', 'pera', 'peres', 1], ['📷', 'càmera', 'càmeres', 1], ['🔑', 'clau', 'claus', 1]]}),
    C(...SAB, ['Hem caminat tota la setmana.', 'Pugem l’últim turó… i ja ho veiem!', 'Abans de dir-ho, pensem-hi.'], turo(`<text x="196" y="96" font-size="56" font-weight="700" font-family="Quicksand" fill="#a34c12">?</text>${gent(['PAUD', 92, 104, 76], ['QUERALT', 166, 194, 60], ['ROC', 86, 262, 56], ['BIEL', 236, 176, 42, 1])}`), ['🐚', 'la petxina', 'A terra hi ha sorra i petxines.'], 'L', {n: SN(`+El mapa és vell.
      -Hi hem anat amb cotxe.|Hi hem anat a peu.
      +Allà la gent va descalça.
      -El mapa fa olor de flors.|Fa olor de sal.
      +A terra hi ha sorra.
      --
      -Hem caminat cap a l’oest.|Hem caminat cap a l’est.
      +Els pins són torts.
      +Allà no hi ha ombra.
      -El mapa era sota una pedra.|Era dins d’un llibre.
      +El Pau porta una brúixola.
      --
      +Vam veure els pins abans de parlar amb la dona.
      -Hi ha molts arbres que fan ombra.|No hi ha cap arbre que faci ombra.
      -La dona no coneixia el camí.|El coneixia molt bé.
      +Allà hi deu fer vent, perquè els pins són torts.
      -Hi hem arribat el primer dia.|Hem caminat tota la setmana.`)})
  ], lle('On ens porta el mapa?', 'Som a la platja!', 'Ens traiem les sabates i mullem els peus.', 'El Roc tasta l’aigua: «Uix, és salada!»', 'Guardem el mapa amb una petxina.'));

  /* ═════ 12 · EL TREN DE LA QUERALT ═════ */
  const vago = x => inter('#e6dcc4', '#8a7a6a', `<rect x="30" y="30" width="300" height="110" rx="12" fill="#bfe6fa" stroke="#7a4a24" stroke-width="9"/><path d="M36 96H324V136H36z" fill="#3f8fc4"/><path d="M70 112h40M190 118h46" stroke="#bfe0f2" stroke-width="4" stroke-linecap="round"/><path d="M180 30V140" stroke="#7a4a24" stroke-width="7"/>${x}`);
  const esta = x => qd('#cfe9f5', `<path d="M-200 24H560V50H-200z" fill="#8a5a34" ${O}/><path d="M44 50V226M316 50V226" stroke="#5c3a1e" stroke-width="10"/><circle cx="180" cy="80" r="21" fill="#fffdf2" ${O}/><path d="M180 80V67M180 80H190" ${O}/><path d="M-200 222H560V640H-200z" fill="#d9cbb0"/><path d="M-200 292H560" stroke="#f2b84b" stroke-width="7"/><path d="M-200 296H560V640H-200z" fill="#7a7468"/>${x}`);
  const roca = (x, y, e = 1) => `<path transform="translate(${x} ${y}) scale(${e})" d="M-58 30Q-56 -8 -30 -22Q-10 -46 14 -34Q36 -36 46 -8Q60 8 62 30z" fill="#a8846a" ${O}/>`;
  H('h12', 'On és la Queralt?', 'Blanes', ple => mar(`${ple ? roca(206, 176, 1.25) + `<path d="M170 200Q190 176 214 168" stroke="#d9c0a0" stroke-width="5" fill="none"/>${t('⛵', 318, 156, 34)}${gent(['PAUD', 28, 116, 76], ['ANNA', 274, 124, 74, 1], ['QUERALT', 118, 212, 72], ['ROC', 196, 262, 58], ['BIEL', 236, 96, 44, 1])}${t('🍦', 104, 262, 32)}` : ''}`), [
    C('Quin tren és?', 'Escolta i toca el tren.', 'panell', ['La Queralt torna a casa amb tren.', 'Fa caloreta… i s’adorm!', 'Busquem el seu tren al panell.'], vago(`<path d="M104 250V176Q104 160 122 160H238Q256 160 256 176V250z" fill="#5f8f8a" ${O}/>${a('QUERALT', 138, 158, 84)}<text x="234" y="122" font-size="34" font-weight="700" font-family="Quicksand" fill="#1f4f80">z z z</text>`), ['🌊', 'el mar', 'El tren passa molt a prop del mar.'], 'A'),
    C('Truca la Queralt!', 'Llegeix què diu la Queralt i tria la pregunta.', 'pregunta', ['Ahir la Queralt es va adormir al tren.', 'Ara és en una estació que no coneix.', 'Ens truca! Què li preguntem?'], esta(`${a('QUERALT', 142, 172, 92)}${t('📱', 246, 200, 36)}<path d="M62 206H132" stroke="#b9743a" stroke-width="11" stroke-linecap="round"/><path d="M74 210V244M120 210V244" stroke="#33363f" stroke-width="7"/>`), ['🚌', 'l’estació', 'L’estació és lluny del centre: cal agafar un autobús.'], 'S', {qui: 'QUERALT', n: PR(`En una estació.|On ets?|Amb qui ets?|Quina hora és?
      Bé, gràcies.|Com estàs?|On vas?|Què menges?
      Les deu.|Quina hora és?|Quin dia és avui?|Qui hi ha?
      Sí, molta!|Tens gana?|Què tens?|On menges?
      No, ningú.|Hi ha algú més?|On és la gent?|Com és la gent?
      --
      Perquè m’he adormit.|Per què no has baixat abans?|On havies de baixar?|Quan has baixat?
      Un banc i un rellotge.|Què veus?|Qui veus?|Des d’on ho veus?
      Fa mitja hora.|Quan has arribat?|Com has arribat?|Amb qui has arribat?
      Amb tren.|Com has arribat?|Quan has arribat?|Per què has arribat tard?
      Un entrepà.|Què has menjat?|On has menjat?|Quan has menjat?
      --
      Fins que m’ha despertat un nen.|Fins quan has dormit?|Amb qui has dormit?|On has dormit?
      D’aquí a una hora.|Quan surt l’autobús?|Quan ha sortit l’autobús?|Cada quant passa l’autobús?
      Cada vint minuts.|Cada quant passen trens?|Quan passa el primer tren?|Cap on van els trens?
      Al costat de la finestra.|On seies?|Amb qui seies?|Per què seies?
      A una senyora.|A qui has preguntat?|Què has preguntat?|Per què has preguntat?`)}),
    C('Sense bateria', 'Escolta i toca el número.', 'numero', ['Ahir la Queralt ens va trucar des de l’estació.', 'S’ha quedat sense bateria al mòbil!', 'Ens truca des d’un altre número. Apunta’l bé.'], inter('#e9d3c0', '#a8703a', `${fin(228, 28, 96, 88)}${taula(118, 200, 150)}${t('📞', 192, 190, 48)}${gent(['PAUD', 40, 106, 80], ['BIEL', 264, 148, 44, 1], ['ROC', 150, 262, 58])}`), ['🪨', 'la roca', 'A la platja hi ha una roca molt gran, que entra dins del mar.'], 'B', {tip: 'tel'}),
    C('A l’estació', 'Escolta i toca el lloc.', 'escena', ['Ahir la Queralt ens va parlar d’una roca.', 'L’anem a buscar! Primer, a l’estació.', 'Hi ha perdut moltes coses. Les busquem?'], esta(gent(['PAUD', 84, 120, 82], ['ANNA', 176, 122, 80, 1], ['BIEL', 262, 168, 46, 1], ['ROC', 28, 256, 58])), ['🌵', 'el jardí', 'Hi ha un jardí molt gran, amb cactus i plantes de tot el món.'], 'E', {fons: ESTA, llocs: LL_EST, troba: ['🌰', '🎒', '🧣', '🎫', '📱']}),
    C('L’autobús del centre', 'Escolta i toca la parada.', 'parades', ['Ahir vam trobar les coses de la Queralt.', 'Ella ens espera al centre.', 'A quina parada hem de baixar?'], poble(`${t('🚌', 226, 244, 116)}${gent(['PAUD', 72, 134, 78], ['ANNA', 12, 138, 76], ['ROC', 128, 270, 56])}`), ['⛵', 'el port', 'Hi ha un port amb barques de pesca.'], 'N', {bus: 1}),
    C(...SAB, ['Ahir vam baixar de l’autobús a prop del mar.', 'Allà hi ha la Queralt! «On som?», pregunta.', 'Mirem què sabem d’aquest poble.'], mar(`${gent(['QUERALT', 200, 210, 74, 1], ['PAUD', 40, 116, 78], ['ANNA', 108, 120, 76], ['ROC', 150, 272, 56])}<text x="262" y="206" font-size="50" font-weight="700" font-family="Quicksand" fill="#a34c12">?</text>`), ['📍', 'el lloc', 'Aquí comença la Costa Brava.'], 'L', {n: SN(`+La Queralt es va adormir.
      -Hi va anar amb avió.|Hi va anar amb tren.
      +Hi ha platja.
      -No hi ha port.|Hi ha un port.
      +Hi ha un jardí amb cactus.
      --
      +El tren passa a prop del mar.
      -L’estació és al centre.|L’estació és lluny del centre.
      +A la platja hi ha una roca molt gran.
      -El mòbil de la Queralt té bateria.|S’ha quedat sense bateria.
      +Al port hi ha barques de pesca.
      --
      -La Queralt volia baixar aquí.|Es va adormir i va baixar en una altra estació.
      +Primer vam anar a l’estació i després, al centre.
      -Al jardí només hi ha plantes d’aquí.|Hi ha plantes de tot el món.
      +Per anar al centre vam agafar l’autobús.
      -És un poble de muntanya.|És un poble de la costa.`)})
  ], lle('On és la Queralt?', 'Som a Blanes!', '«Quina bona migdiada!», riu la Queralt.', 'Mengem un gelat davant de la roca.', 'I, a la tornada, ningú no s’adorm.'));
})();
