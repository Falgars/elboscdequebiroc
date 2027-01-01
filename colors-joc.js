
{
  const N = COLORS.length;
  /* v508 (ella, 27-12-2026): «↻ Torna a començar» = LA MATEIXA PARTIDA EXACTA, com a Reptes; «Torna a jugar» = una de nova. DAUS QUE ES PODEN REPETIR (mulberry32): mateixa llavor = mateixa partida.
     `sembra(k)` posa els daus en un punt fix (Bombolles: les paraules i les bombolles van per separat, perquè la rapidesa de l'alumne no canviï les següents) */
  let llavor = 1 + Math.floor(Math.random() * 2147483000), dau = llavor, mateixa = false, FOTO = null;
  const atzar = () => { dau = (dau + 0x6D2B79F5) | 0; let t = Math.imul(dau ^ dau >>> 15, 1 | dau); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const sembra = k => { dau = (llavor + Math.imul(k, 2654435761)) | 0; };
  const rnd = n => Math.floor(atzar() * n);
  const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const W = COLORS.map(k => k.w);
  const WS = W.map(w => w.replace(/^(el|la|els|les) |^l[’']/, ''));   // sense l'article (roba, complements): per als jocs de lletres
  // colours easy to mix up are offered together more often
  // per NOMS (8-12-2026): així valen per a «20 colors» i per a «10 colors» (els que no hi són es descarten). Als 10 colors bàsics no cal: es distingeixen bé
  const byW = gs => !TEMA.colors ? [] : gs.map(g => g.map(w => W.indexOf(w)).filter(i => i >= 0)).filter(g => g.length > 1);
  const FAM = byW([['blau cel', 'blau marí', 'turquesa'], ['verd clar', 'verd fosc', 'groc'], ['lila', 'violeta', 'rosa', 'granat'], ['marró', 'granat', 'beix', 'taronja'], ['blanc', 'gris', 'platejat'], ['daurat', 'groc', 'beix', 'taronja'], ['vermell', 'granat', 'rosa', 'taronja'], ['rosa', 'fúcsia', 'violeta', 'vermell']]);
  // Parelles massa semblants que MAI surten juntes en un mateix exercici: rosa-fúcsia, gris-platejat, taronja-daurat
  const CLASH = byW([['rosa', 'fúcsia'], ['gris', 'platejat'], ['taronja', 'daurat']]);   // famílies i xocs: només per als colors (motlle, 7-12-2026)
  // Al nivell Fàcil, a més, mai surten junts colors de la mateixa família (els que s'assemblen: FAM)
  const clash = (a, b) => CLASH.some(([x, y]) => (a === x && b === y) || (a === y && b === x)) || (typeof G !== 'undefined' && G && G.lv === 0 && FAM.some(f => f.includes(a) && f.includes(b)));
  const apart = (list, k) => { const out = []; for (const v of list) { if (out.length >= k) break; if (!out.includes(v) && !out.some(o => clash(o, v))) out.push(v); } return out; };
  // tria k colors que no xoquin; si l'atzar s'encalla, torna-ho a provar
  // Fàcil amb 9 boles: amb la norma de famílies només en caben 8, així que el 9è color fa parella amb un de la seva família, però una parella clara/fosca que es distingeix bé
  const EASY = byW([['blau cel', 'blau marí'], ['verd clar', 'verd fosc'], ['lila', 'violeta'], ['blanc', 'gris']]);
  const pickEasy9 = () => { for (let t = 0; t < 400; t++) { const set = pickApart(8); const c = shuffle([...Array(N).keys()]).find(v => !set.includes(v) && !CLASH.some(([x, y]) => set.some(o => (o === x && v === y) || (o === y && v === x))) && (o => o.length === 1 && EASY.some(([x, y]) => (x === v && y === o[0]) || (y === v && x === o[0])))(set.filter(o => FAM.some(f => f.includes(o) && f.includes(v))))); if (c !== undefined) return [...set, c]; } return pickApart(9); };
  const pickApart = k => { let best = []; for (let t = 0; t < 300 && best.length < k; t++) { const a = apart(shuffle([...Array(N).keys()]), k); if (a.length > best.length) best = a; } return best; };
  const sixApart = () => pickApart(6);
  const near = (n, k) => {
    const fam = FAM.filter(f => f.includes(n)).flat().filter(x => x !== n);
    const pool = shuffle([...new Set([...shuffle(fam), ...shuffle([...Array(N).keys()])])].filter(x => x !== n)).sort(() => 0);
    const first = shuffle(fam).slice(0, 1), rest = pool.filter(x => !first.includes(x));
    return shuffle(apart([n, ...first, ...rest], k));
  };
  // ---------- what the player knows, kept on this phone ----------
  const PFX = TEMA.K;
  const ls = { get: (k, d) => { try { const v = JSON.parse(localStorage.getItem(PFX + k)); return v === null ? d : v; } catch { return d; } },
               set: (k, v) => { try { localStorage.setItem(PFX + k, JSON.stringify(v)); } catch {} } };
  const arr = k => { const a = ls.get(k, []); while (a.length < N) a.push(0); return a; };
  const markOk = n => { if (n === undefined || n === null) return; const a = arr('ok'); a[n]++; ls.set('ok', a); };
  const markKo = n => { if (n === undefined || n === null) return; const a = arr('ko'); a[n]++; ls.set('ko', a); };
  const mastered = () => arr('ok').filter(x => x >= 3).length;
  // colours not yet mastered, and those that were missed, come up more often
  let prevN = -1;
  const nextN = () => {
    const [ok, ko] = FOTO || [arr('ok'), arr('ko')], w = ok.map((o, i) => i === prevN ? 0 : (o < 3 ? 3 : 1) + Math.min(ko[i], 4));
    let r = atzar() * w.reduce((a, b) => a + b, 0), n = 0; while (r >= w[n]) { r -= w[n]; n++; }
    prevN = n; return n;
  };
  const wcls = w => (w.length > 7 ? ' long' : '') + (/\S{9,}/.test(w) ? ' xl' : '');   /* v593: xl = una paraula llarga («l’orangutan»), perquè no surti del botó */
  // 3 respostes: paraules una sota l'altra (big1) o taques en fila (three); 6 respostes: 3 columnes
  const oc = (k, words) => (k === 2 || k === 3) && words ? ' big1' : k === 3 ? ' three' : k === 6 ? ' six' : '';   // 9-12-2026: també 2 (nivell fàcil 2/4/6)
  // one short riddle per colour (same order as COLORS)
  const RIDDLES = [
    'Soc el color de les maduixes i dels tomàquets madurs. Al semàfor, vol dir «atura\u2019t».',
    'Soc el color del cel en un dia clar i assolellat.',
    'Soc un blau molt fosc, com el mar profund i els vestits de mariner.',
    'Soc el color del sol, dels plàtans i de les llimones.',
    'Soc el color de les fulles tendres de la primavera i de la gespa nova.',
    'Soc el color de les agulles dels pins i dels avets, tot l\u2019any.',
    'Em dic igual que una fruita rodona i sucosa que es menja a l\u2019hivern.',
    'Soc el color dels flamencs i de molts xiclets.',
    'Soc el color de les flors de lavanda, suau i delicat.',
    'Soc el color de les albergínies i del raïm negre.',
    'Soc el color de la xocolata i dels troncs dels arbres.',
    'Soc un vermell fosc, com el vi negre. El meu nom ve de la magrana.',
    'Soc el color de la nit sense lluna i del carbó.',
    'Soc el color de la neu, de la llet i dels núvols de bon temps.',
    'Soc el color dels elefants, dels ratolins i dels núvols de tempesta.',
    'Soc entre el blau i el verd, com l\u2019aigua clara de les cales de Menorca.',
    'Brillo com les medalles dels campions i els tresors dels pirates.',
    'Brillo com la lluna, les culleres i la medalla del segon lloc.',
    'Soc el color de la sorra de la platja i del cafè amb llet.',
    'Soc un rosa molt viu i intens, com la flor que porta el meu nom.'
  ];
  // ---------- sound & voice ----------
  let ac = null;
  const tone = (fs, type = 'triangle', len = .25, vol = .18, gap = .09) => { try {
    ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume();
    fs.forEach((f, k) => { const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + k * gap; o.type = type; o.frequency.value = f;
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .015); g.gain.exponentialRampToValueAtTime(.001, t + len); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + len + .05); });
  } catch {} };
  const sGood = () => tone([660, 880], 'triangle', .18, .16, .07);
  const sBad = () => tone([200, 150], 'sawtooth', .22, .1, .1);
  // So de celebració (uns 8 s, com la pluja daurada): campanetes que pugen, arpa amb acord càlid i aplaudiments. Fet amb el navegador, sense fitxers ni drets.
  let fanfare = null;
  const stopFanfare = () => { if (!fanfare) return; try { const t = ac.currentTime; fanfare.gain.cancelScheduledValues(t); fanfare.gain.setValueAtTime(fanfare.gain.value, t); fanfare.gain.linearRampToValueAtTime(0, t + .25); const f = fanfare; setTimeout(() => { try { f.disconnect(); } catch {} }, 400); } catch {} fanfare = null; };
  const playFanfare = () => { try {
    ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume();
    stopFanfare(); const D = ac.createGain(); D.gain.value = .9; D.connect(ac.destination); fanfare = D;
    const t = ac.currentTime + .05;
    D.gain.setValueAtTime(.9, t + 3.6); D.gain.linearRampToValueAtTime(0, t + 4.6);   // 15-12-2026 (ella): so més curt, com la pluja (abans 8 s)
    const nb = (() => { const n = ac.createBuffer(1, ac.sampleRate, ac.sampleRate), d = n.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; return n; })();
    const crash = (s, len, vol, freq) => { const b = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); b.buffer = nb; f.type = 'highpass'; f.frequency.value = freq;
      g.gain.setValueAtTime(vol, s); g.gain.exponentialRampToValueAtTime(.001, s + len); b.connect(f).connect(g).connect(D); b.start(s); b.stop(s + len); };
    const bell = (f, s, len, vol) => [[1, 1], [2.76, .35], [5.4, .12]].forEach(([m, v]) => { const o = ac.createOscillator(), g = ac.createGain(); o.type = 'sine'; o.frequency.value = f * m;
      g.gain.setValueAtTime(0, s); g.gain.linearRampToValueAtTime(vol * v, s + .005); g.gain.exponentialRampToValueAtTime(.0005, s + len / m ** .5); o.connect(g).connect(D); o.start(s); o.stop(s + len); });
    const tri = (f, s, vol, len, att = 0) => { const o = ac.createOscillator(), g = ac.createGain(); o.type = 'triangle'; o.frequency.value = f;
      if (att) { g.gain.setValueAtTime(0, s); g.gain.linearRampToValueAtTime(vol, s + att); } else g.gain.setValueAtTime(vol, s);
      g.gain.exponentialRampToValueAtTime(.001, s + len); o.connect(g).connect(D); o.start(s); o.stop(s + len + .1); };
    // 1) campanetes: arpegi brillant que puja i ressona
    [523.3, 659.3, 784, 1046.5, 1318.5, 1568, 2093].forEach((f, k) => bell(f, t + k * .075, 1.6, .11)); crash(t + .5, 1.4, .06, 9000);
    [523.3, 659.3, 784].forEach(f => tri(f, t + .5, .05, 1.5, .05));
    // 2) arpa: glissando cap amunt i acord càlid
    const ta = t + 1.6;
    [261.6, 293.7, 329.6, 392, 440, 523.3, 587.3, 659.3, 784, 880, 1046.5, 1174.7, 1318.5, 1568].forEach((f, k) => tri(f, ta + k * .035, .09, .9));
    [261.6, 329.6, 392, 523.3, 659.3, 1046.5].forEach(f => bell(f, ta + .5, 1.5, .07)); crash(ta + .5, 1.2, .05, 8000);
    // 3) aplaudiments: molta gent picant de mans, cada mà amb el seu ritme; creixen, s'aguanten i s'apaguen
    const tp = t + 3, len = 5, out = ac.createGain();
    out.gain.setValueAtTime(0, tp); out.gain.linearRampToValueAtTime(.85, tp + .35); out.gain.setValueAtTime(.85, tp + len - 1.8); out.gain.linearRampToValueAtTime(0, tp + len); out.connect(D);
    for (let p = 0; p < 28; p++) { const rate = 3.6 + Math.random() * 2.2, fq = 900 + Math.random() * 1300, pv = .5 + Math.random() * .5; let s = tp + Math.random() * .3;
      while (s < tp + len) { const b = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); b.buffer = nb; f.type = 'bandpass'; f.frequency.value = fq * (.9 + Math.random() * .2); f.Q.value = 1.2;
        g.gain.setValueAtTime(pv, s); g.gain.exponentialRampToValueAtTime(.001, s + .03 + Math.random() * .02); b.connect(f).connect(g).connect(out); b.start(s, Math.random() * .9); b.stop(s + .06);
        s += 1 / rate * (.85 + Math.random() * .3); } }
    setTimeout(() => { if (fanfare === D) { try { D.disconnect(); } catch {} fanfare = null; } }, (tp + len - ac.currentTime) * 1000 + 300);
  } catch {} };
  const sTick = () => tone([1200], 'square', .05, .05);
  const sGo = () => tone([523, 659, 784, 1047], 'triangle', .3, .16, .1);
  const sEnd = () => tone([784, 659, 523, 392], 'triangle', .35, .14, .13);
  const say = w => { if (CA.voice) sayCa(String(w).replace(/\u2011/g, '-'), null, 1.05); };
  const vib = ms => { try { navigator.vibrate && navigator.vibrate(ms); } catch {} };

  // ---------- engine ----------
  const $ = id => document.getElementById(id);
  const arena = $('arena');
  let G = null, st = null, raf = 0, last = 0;
  const store = { get: k => ls.get('best-' + k, null), set: (k, v) => ls.set('best-' + k, v) };
  // Nivells: Tranquil / Mitjà / Ràpid (a dins, lv 0 / 1 / 2; abans es deien Fàcil / Mitjà / Difícil). Es recorda l'última tria; cada nivell té el seu rècord; el premi (glans, missió) és el mateix.
  // Estrella de «fet»: daurada en relleu (com les que la mestra enganxava a la carpeta) o grisa
  // PROVA (1-12-2026): a tot Vocabulari, «fet» = una gla sola (les estrelles daurades queden guardades a pendent/estrelles-guardades.html)
  const STAR_ON = '<svg viewBox="0 0 40 48" aria-hidden="true"><rect x="18.5" y="2" width="3" height="8" rx="1.5" fill="#5c3615"/><path d="M20 46C11 42 6.5 33 8 21h24c1.5 12-3 21-12 25z" fill="#d99a3a" stroke="#9c6420" stroke-width="1.5"/><ellipse cx="14" cy="29" rx="2.6" ry="6" fill="#fff" opacity="0.35"/><path d="M4 22c0-9 7-13 16-13s16 4 16 13z" fill="#7a4a1f" stroke="#5c3615" stroke-width="1.5"/><path d="M9 14l5 7M15 11l4 9M22 10l2 10M28 12l-1 9M33 16l-4 6" stroke="#5c3615" stroke-width="1.2" opacity=".7"/></svg>', STAR_OFF = '<svg viewBox="0 0 40 48" aria-hidden="true"><rect x="18.5" y="2" width="3" height="8" rx="1.5" fill="#9a9a9a"/><path d="M20 46C11 42 6.5 33 8 21h24c1.5 12-3 21-12 25z" fill="#d4d4d4" stroke="#b3b3b3" stroke-width="1.5"/><ellipse cx="14" cy="29" rx="2.6" ry="6" fill="#fff" opacity="0.5"/><path d="M4 22c0-9 7-13 16-13s16 4 16 13z" fill="#a8a8a8" stroke="#909090" stroke-width="1.5"/><path d="M9 14l5 7M15 11l4 9M22 10l2 10M28 12l-1 9M33 16l-4 6" stroke="#909090" stroke-width="1.2" opacity=".7"/></svg>';
  // Número fix de cada joc, dins la bola de la casella (perquè el puguin recordar i la mestra pugui dir «feu el 5»). Un joc nou rep el següent (17, 18…); no es canvien mai
  const SHOWNUM = true;   // el número fix de cada joc, dins la bola (de l'1 al 10)
  const NUM = {quin: 1, lletres: 2, memory: 3, tots: 4, bombolles: 5, parelles: 6, falta: 7, simon: 8, intrus: 9, serie: 10, sopa: 11, duel: 12};   // RENUMERATS seguits (ella, 3-12-2026); el Duel, sempre l'últim
  const LVN = ['Tranquil', 'Mitjà', 'Ràpid'], LVP = ['Fàcil', 'Mitjà', 'Difícil'], LVI = ['🌱', '🌿', '🌳'];
  const lvKey = g => g && g.kind === 'pensar' ? 'nivell-p' : 'nivell';   // dues tries guardades: una per als jocs de temps i una per als de pensar
  const lvNow = g => ls.get(lvKey(g), 0);   // per defecte Fàcil; l'última tria val per a tots els jocs
  const dec = x => x.toFixed(1).replace('.', ',');   // decimals amb coma, com en català
  const recKey = (g, lv) => g.gt ? `${g.id}-${lv}-ct` : g.levels ? (g.levels[lv] && g.levels[lv].rk) || `${g.id}-${lv}` : g.id;   // rk: clau pròpia quan un nivell canvia de manera de comptar
  // little celebrations
  const burst = el => { const r = el.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
    for (let k = 0; k < 12; k++) { const s = document.createElement('i'), a = k / 12 * 6.28; s.className = 'burst'; s.style.left = x + 'px'; s.style.top = y + 'px';
      s.style.background = ['#ff7a45', '#f4b400', '#2fbf71', '#1fa9d6', '#8a63ff', '#ff6fa3'][k % 6]; s.style.setProperty('--x', Math.cos(a) * 70 + 'px'); s.style.setProperty('--y', Math.sin(a) * 70 + 'px');
      document.body.appendChild(s); setTimeout(() => s.remove(), 650); }
    const p = document.createElement('b'); p.className = 'plus'; p.textContent = '+1'; p.style.left = x - 12 + 'px'; p.style.top = y - 30 + 'px'; document.body.appendChild(p); setTimeout(() => p.remove(), 850); };
  // gold: pluja de confeti daurat que dura uns 11 s i es queda amuntegat a terra (Tots els colors Difícil amb els 20)
  let confRaf = 0;
  // Gla nova en un joc (2-12-2026, ella): sense frase; la gla apareix de petit a gran al mig, amb espurnes, i es posa al requadre final
const premiSvg = premi => (TEMA.sec || 'Vocabulari') === 'Gramàtica' ? '<svg viewBox="-20 -20 40 40" aria-hidden="true"><ellipse rx="17" ry="11" fill="#4f93d6" stroke="#0f2f52" stroke-width="1.5"/><ellipse cx="-6" cy="-4" rx="6" ry="3" fill="#fff" opacity=".7"/></svg>' : MONP && !premi ? ESP.COIN : ESTRELLA.on;
let MONP = false;   // v534: aquest joc nou dona una MONEDA (la carpeta ja té els 2 estels), amb la mateixa festa que un estel
let VIATGE = '';   // v527: on va sola la pantalla final quan hi ha premi nou ('' = es queda)
const glaPrize = mo => { const re = $('rearn'); re.innerHTML = ''; re.hidden = false; const big = !!mo;
  if (NIV.pres) { re.innerHTML = `<span class="pgla" style="visibility:hidden">${NIV.TIC}</span>`; const me = st, nou = big; setTimeout(() => { const t = re.querySelector('.pgla'); if (st !== me || $('res').hidden || !t) return; t.style.visibility = 'visible';
    t.animate([{transform: 'scale(.1)', opacity: 0}, {transform: 'scale(1.3)', opacity: 1, offset: .6}, {transform: 'scale(1)'}], {duration: 600, easing: 'ease-out'}); try { nou ? ESP.estel() : ESP.ding(); setTimeout(() => ESP.burst(ESP.centre(t), {n: 26, r: 70}), 250); } catch {} }, 500); return; }   // v545: al racó, sempre el tic verd, sense viatge; v550 (ella: «felicitar amb alegria»): amb salt, espurnes i so
  if (TEMA.nou && !big) { re.hidden = true; return; }   // Colors sense glans (ella, 8-12-2026): sense punts nous, res
  // gla de l'estel (3a o 4a; ella, 2-12-2026): també VIATJA, com les d'Aprendre: apareix gran, vola a la fletxa i es va a Colors, on s'encén a la carpeta Jugar
  if (big && TEMA.nou && typeof ESP !== 'undefined') setTimeout(() => ESP.estel(), 650);   /* v527: el joc dona el premi sencer (estel o pedra) */   // 9-12-2026 (ella, opció a): als jocs, la moneda es queda al requadre final (sense viatge); les espurnes surten en tornar al camí
  // (Neteja 15-12-2026: tret el viatge antic de la gla de l'estel cap a Colors)
  re.innerHTML = `<span class="pgla${big ? '' : ' small'}" style="visibility:hidden">${TEMA.nou ? premiSvg() : STAR_ON}</span>`;
  // 9-12-2026 (ella, Cc): amb monedes, la moneda surt DIRECTAMENT petita dins del requadre, sota la frase (sense la moneda gran al mig que la tapava)
  if (TEMA.nou) { const me0 = st; setTimeout(() => { if (st !== me0 || $('res').hidden) return; const tgt = re.querySelector('.pgla'); if (!tgt) return; tgt.style.visibility = 'visible';
    tgt.animate([{transform: 'scale(.1)', opacity: 0}, {transform: 'scale(1.3)', opacity: 1, offset: .6}, {transform: 'scale(1)'}], {duration: 600, easing: 'ease-out'}); if (typeof ESP !== 'undefined') setTimeout(() => ESP.burst(ESP.centre(tgt), {n: 26, r: 70}), 250); }, 500);
    // 9-12-2026 (ella): jocs del CAMÍ (?s=1) com el cofre i l'esquirol: moneda (~1,5 s), fosa i tornada sola al camí, on les espurnes van a la xapa i al comptador
    if (big && VIATGE) { ['again', 'tomenu', 'rcofre', 'reshome'].forEach(k => { const b = $(k); if (b) b.style.visibility = 'hidden'; }); $('grst').hidden = true; }   // botons amagats: va sol al camí (ella)
    // v527: UN VIATGE PER PREMI: fins al 10è de l'apartat, a casa (s'hi encén); després, a l'arbre del tema (si se'n venia). Amb pluja d'or, s'espera que acabi (4,7 s). Abans: tornada a l'arbre als 2,1 s (?s=1) i a casa amb la 2a moneda
    if (big && VIATGE) { const on = VIATGE, va = () => { if (st !== me0 || $('res').hidden || document.hidden) return; try { localStorage.setItem(TEMA.K + 'casa-vist', '1'); if (/^paisatge/.test(on)) localStorage.setItem(TEMA.K + 'punts-vist', JSON.stringify(QPUNTS.premis(TEMA.id))); MISSIO.celSeen(); } catch {}
      document.body.animate([{opacity: 1}, {opacity: 0}], {duration: 380, easing: 'ease-in', fill: 'forwards'}); setTimeout(() => { try { sessionStorage.setItem('quebiroc-fadein', '1'); } catch {} location.href = on; }, 400); };
      setTimeout(() => { if ($('rgtxt').querySelector('.oro')) setTimeout(va, 1700); else va(); }, 2500); }
    return; }
  };   // (Neteja 15-12-2026: tret el vol antic de la gla al requadre; és a la branca abans-de-la-neteja)
const clearConfetti = () => { ['again', 'tomenu', 'rcofre'].forEach(k => { const b = document.getElementById(k); if (b) b.style.visibility = ''; }); document.getElementById('celbtn')?.remove(); document.querySelectorAll('.gfly').forEach(e => e.remove()); stopFanfare(); cancelAnimationFrame(confRaf); const c = $('confetti'); c.getContext('2d').clearRect(0, 0, c.width, c.height); c.classList.remove('inbox'); document.body.appendChild(c); };
  const confetti = (gold = false) => { cancelAnimationFrame(confRaf); const c = $('confetti'), g = c.getContext('2d');
    if (gold) { playFanfare(); const box = document.querySelector('#res .box'); box.appendChild(c); c.classList.add('inbox'); c.width = box.clientWidth; c.height = box.clientHeight; }   // daurat: dins del requadre
    else { document.body.appendChild(c); c.classList.remove('inbox'); c.width = innerWidth; c.height = innerHeight; }
    const GOLD = ['#fff3b0', '#f7cf45', '#e8b41e', '#d99a0e', '#c98508', '#ffe680'], FUN = ['#ff7a45', '#f4b400', '#2fbf71', '#1fa9d6', '#e2557a', '#8b5cf6'];
    const DUR = gold ? 4500 : 3000;   /* 15-12-2026 (ella): pluja d'or més curta (abans 8000 i 520 trossets) */
    const ps = [...Array(gold ? 340 : 150)].map(() => ({x: Math.random() * c.width, y: gold ? -20 : -20 - Math.random() * c.height * .5, vx: (Math.random() - .5) * 3, vy: 2 + Math.random() * 3, r: Math.random() * 6.28,
      s: 6 + Math.random() * 6, c: gold ? GOLD[Math.floor(Math.random() * GOLD.length)] : FUN[Math.floor(Math.random() * FUN.length)],
      d: gold ? Math.random() * (DUR - 2500) : 0, floor: c.height - 3 - Math.random() * 16, land: false}));
    const t0 = performance.now();
    const tick = now => { g.clearRect(0, 0, c.width, c.height); const t = now - t0;
      ps.forEach(p => { if (t < p.d) return;
        if (!p.land) { p.x += p.vx; p.y += p.vy; p.vy = Math.min(p.vy + .05, gold ? 4.5 : 9); p.r += .1;
          if (gold && p.y >= p.floor) { p.y = p.floor; p.land = true; p.r = (Math.random() - .5) * .6; } }   // a terra: es queda quiet
        g.save(); g.translate(p.x, p.y); g.rotate(p.r); g.fillStyle = p.c; g.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); g.restore(); });
      if (t < DUR) confRaf = requestAnimationFrame(tick); else if (!gold) g.clearRect(0, 0, c.width, c.height); };   // el daurat es queda a terra fins que surts
    confRaf = requestAnimationFrame(tick); };
  const flash = (txt, col, soft = false) => { const f = $('flash'); f.classList.toggle('soft', soft); f.textContent = txt; f.style.setProperty('--fc', col); f.classList.remove('on'); void f.offsetWidth; f.classList.add('on'); };
  /* 15-12-2026 (ella, opció b): cap penalització de temps; en equivocar-se, la casella tremola i mig segon no es pot tocar res */
  const frz = () => { if (!st) return; st.frz = true; arena.classList.add('frz'); T(() => { st.frz = false; arena.classList.remove('frz'); }, 500); };
  const addTime = s => { if (s < 0) { frz(); return; } if (!G.time) return; st.left = Math.min(G.time, st.left + s); flash((s > 0 ? '+' : '−') + Math.abs(s) + ' s', s > 0 ? '#2fbf71' : '#ff5d5d', s < 0); };
  const setScore = v => { $('score').textContent = v; };
  const good = (el, n) => { st.tried = true;
    st.score += st.streak >= 5 && G.combo ? 2 : 1; st.streak++; setScore(st.score);
    if (el) { el.classList.add('good'); burst(el); } sGood(); markOk(n); if (n !== undefined && n !== null && !G.sayFirst) say(COLORS[n].w);
    if (G.bonus && st.streak % 5 === 0) addTime(G.bonus);
  };
  const bad = el => { st.tried = true; if (G && G.id !== 'cert') markKo(st.n); st.streak = 0; if (el) el.classList.add('bad'); sBad(); vib(80); if (G.penalty) addTime(-G.penalty); };
  const later = (fn, ms = 260) => { st.lock = true; const me = st; setTimeout(() => { if (st === me && !me.end) { st.lock = false; fn(); } }, ms); };
  const T = (fn, ms) => { const me = st; return setTimeout(() => { if (st === me) fn(); }, ms); };   // temporitzador d'aquesta partida: si es torna a començar, el vell no fa res


  // ===== JOCS PER PENSAR (3-12-2026, ella; màxim 15 jocs per tema). Jeroglífics i Del clar al fosc esborrats el mateix dia =====
  const ci = w => W.indexOf(w);
  const PENSA = {vermell: ['🍓', '🍅', '🚒', '🍒', '🌶️', '🐞'], groc: ['🍋', '🌻', '🐥', '🍌', '🧀', '🧽'], taronja: ['🍊', '🥕', '🏀', '🦊', '🐅', '🍑'], blanc: ['🥛', '☁️', '🦢', '🥚', '🦷', '🐑'],
    negre: ['🎱', '🕷️', '🐜', '🎩', '🦍', '🦇'], marró: ['🐻', '🪵', '🥔', '🍫', '🐴', '🥥'], rosa: ['🦩', '🌸', '🎀', '🐙', '🌷'], gris: ['🐘', '🐭', '🪨', '🐺', '🦏', '🐨']};
  const PK = Object.keys(PENSA);
  const btn = (inner, ok, cls = 'opt', w) => `<button class="${cls}" type="button"${ok ? ' data-ok="1"' : ''}${w ? ` data-w="${w}"` : ''}>${inner}</button>`;
  // motlle de joc per rondes (com Endevinalles): 5 rondes, temps per ronda segons el ritme
  const quiz = o => Object.assign({time: 0, count: true, Q: 5,
    start() { st.q = 0; st.order = this.pick(); $('slabel').textContent = 'encerts'; this.ask(); },
    ask() { const it = st.order[st.q]; st.it = it; st.n = this.color(it); st.qleft = this.T; st.wait = false; st.lock = false; $('gh').classList.remove('low');
      arena.innerHTML = `<div class="riddle compact"><small>${st.q + 1} de ${this.Q}</small>${this.prompt(it)}</div><div class="opts${this.ocls ? this.ocls() : ''}">${this.options(it)}</div>`; },
    reveal() { const ok = arena.querySelector('[data-ok]'); if (ok) ok.classList.add('good'); },
    after(ms) { st.wait = true; st.lock = true; const me = st; T(() => { if (st.end || st !== me) return; st.q++; if (st.q >= this.Q) finish(); else this.ask(); }, ms); },
    frame(dt) { if (st.wait) return; const before = Math.ceil(st.qleft); st.qleft -= dt;
      if (Math.ceil(st.qleft) < before && before <= 5 && st.qleft > 0) sTick();
      $('tbar').style.transform = `scaleX(${Math.max(0, st.qleft / this.T)})`; $('gh').classList.toggle('low', st.qleft <= 5);
      if (st.qleft <= 0) { markKo(st.n); sBad(); flash('Temps!', '#ff5d5d'); this.reveal(); $('gh').classList.remove('low'); this.after(1500); } },
    tap(b) { if (st.wait) return; if (b.dataset.w) say(b.dataset.w); if (b.dataset.ok) { good(b, st.n); this.after(900); } else { bad(b); this.reveal(); this.after(1500); } },
    value() { return st.score; }}, o);
  const wordOpts = (a, k, pool) => shuffle([a, ...shuffle(pool.filter(x => x !== a)).slice(0, k - 1)]);
  const GAMES = [
    { id:'quin', how:'Mira el color i toca el seu nom.', name:'Mira i tria', desc:'Mira la taca i toca el nom del color.', c:'#ff7a45', time:30, bonus:3, penalty:3, tag:'+3 s cada 5 encerts', ico:0,
      // 9-12-2026 (ella): NOMÉS 10 PARAULES per partida (cada una un cop; es feia massa pesat). Tranquil SENSE temps; Mitjà 60 s; Ràpid 30 s amb els segons enrere al costat de la barra (emoció)
      levels: [{time:0, count:true, calm:true, opts:2, penalty:0}, {time:30, opts:4, penalty:2, trep:true}, {time:20, opts:6, penalty:3, trep:true}]   /* 15-12-2026 (ella): Mitjà 30 s i Ràpid 20 s, contrarellotge amb els segons i últims 5 s trepidants (abans 60 i 30) */,   // abans 60/40/30 s sense límit de paraules; respostes 2/4/6
      start() { st.deck = shuffle([...Array(N).keys()]).slice(0, 10); st.maxv = st.deck.length; if (this.lv >= 1) { $('tsec').hidden = false; $('tsec').textContent = this.time; } },
      frame() { if (this.lv >= 1) $('tsec').textContent = Math.max(0, Math.ceil(st.left)); },
      next() { if (st.deck && !st.deck.length) return finish(); const n = st.n = st.deck ? st.deck.pop() : nextN(); arena.innerHTML = `<div class="q">${blob(n)}</div><div class="opts${oc(G.opts, true)}">${near(n, G.opts || 4).map(v => `<button class="opt${wcls(W[v])}" type="button" data-v="${v}">${W[v]}</button>`).join('')}</div>`; },
      tap(b) { if (+b.dataset.v === st.n) { good(b, st.n); later(() => this.next()); } else bad(b); } },
    { id:'tots', how:'Toca el color que llegeixes.', name:'Tots', desc:'Troba els ' + N + ' colors, un darrere l\u2019altre, tan ràpid com puguis.', c:'#1fa9d6', time:0, lower:true, tag:'', ico:1,
      levels: [{k:9, pen:0, rk:'tots-0-p', lower:false, time:0, count:true, calm:true, first:true}, {k:16, pen:1, time:20 /* 15-12-2026 (ella): Mitjà 20 s (abans 2,5 s per bola) */, trep:true, lower:false, unit:'colors', rk:'tots-1c'},   /* 15-12-2026 (ella): Mitjà també contrarellotge (2,5 s per bola) */   /* 15-12-2026 (ella): FÀCIL/TRANQUIL sense temps i sobre 10 */  {k:N, pen:2, time:Math.max(10, Math.round(12 + (N - 10) * 1.3)) /* 15-12-2026 (ella): Difícil 12 s amb 10 elements, 25 s amb 20 (abans 15/30) */, trep:true, lower:false, unit:'colors', stars:[8, 14, 20], rk:'tots-2c'}]   /* 15-12-2026 (ella): Difícil = 2 s per bola (10 → 20 s, 20 → 40 s) i últims segons trepidants (abans 30 s) */,   // Difícil: compte enrere de 30 s
      start() { const set = this.k >= N ? [...Array(N).keys()] : this.k === 9 ? pickEasy9() : pickApart(this.k); st.total = set.length; st.left16 = shuffle([...set]); st.pen = 0; $('slabel').textContent = this.first ? 'punts' : 'segons'; if (this.first) st.maxv = 10; /* 15-12-2026 (ella): al Tranquil, acabar = 10 */
        if (this.lv >= 1) { $('gscore').hidden = true; $('tsec').hidden = false; $('tsec').textContent = this.time; }   // Difícil: els segons al costat de la barra, sense el requadre de punts
        arena.innerHTML = `<p class="bigname" id="nx"></p><div class="grid16${set.length === 10 ? ' g5' : set.length === 11 ? ' g11' : ''}">${shuffle([...set]).map(v => `<button class="opt" type="button" data-v="${v}" aria-label="Taca de color">${blob(v)}</button>`).join('')}</div>`;
        st.n = st.left16.pop(); $('nx').textContent = W[st.n]; say(W[st.n]); if (this.lv === 2) { $('slabel').textContent = TEMA.unit;   // la veu diu el color quan surt escrit
          // Difícil: botó per tornar a començar, a baix de tot
          arena.querySelector('.grid16').classList.add('wbtn'); arena.insertAdjacentHTML('beforeend', '<div class="qbar"><button class="restart" id="rst" type="button">↻ Torna a començar</button>' + (window.QCOFRE ? QCOFRE.boto().outerHTML : '') + '</div>' /* v465: + cofre */);
          $('rst').onclick = () => { st.end = true; mateixa = true; start(G.idx, false, G.lv); }; }
        else { // Fàcil i Mitjà: el rècord d'aquest nivell, a baix de tot
          const rb = store.get(recKey(G, G.lv)); arena.querySelector('.grid16').classList.add('wbtn');
          // Fàcil i Mitjà: el rècord surt al 3-2-1, no durant el joc; tot ben gran i botó per tornar a començar
          { arena.querySelector('.grid16').classList.add(G.lv === 0 ? 'easy' : 'mid'); $('nx').classList.add('easy');
            arena.insertAdjacentHTML('beforeend', '<div class="qbar"><button class="restart" id="rst" type="button">↻ Torna a començar</button>' + (window.QCOFRE ? QCOFRE.boto().outerHTML : '') + '</div>' /* v465: + cofre */); $('rst').onclick = () => { st.end = true; mateixa = true; start(G.idx, false, G.lv); }; } } },
      tap(b) { if (+b.dataset.v === st.n) { burst(b); markOk(st.n); b.classList.add('done'); sGood(); st.tried = true; if (this.first) { st.score++; if (!st.left16.length) st.score = 10; setScore(st.score); st.wrong = false; } /* 15-12-2026 (ella): els errors no penalitzen */ else if (!this.lower) { st.score++; setScore(st.score); } if (!st.left16.length) return finish(); st.n = st.left16.pop(); $('nx').textContent = W[st.n]; say(W[st.n]); if (this.lower) $('tbar').style.transform = `scaleX(${st.left16.length / st.total})`; }
        else { markKo(st.n); b.classList.remove('bad'); void b.offsetWidth; b.classList.add('bad'); T(() => b.classList.remove('bad'), 400); sBad(); vib(80); st.tried = true; st.wrong = true; if (this.pen) frz(); /* abans: restava o sumava segons */ } },
      frame() { if (!this.lower) $('tsec').textContent = Math.max(0, Math.ceil(st.left)); },   // segons que queden, de 30 cap a 0
      value() { return Math.round(((performance.now() - st.t0) / 1000 + st.pen) * 10) / 10; } },
    { id:'bombolles', how:'Toca les bombolles del color que et diem.', name:'Bombolles', desc:'Rebenta les bombolles del color que et demanen abans que s\u2019escapin!', c:'#f4b400', t:'#2a1a0e', time:45, tag:'', ico:16,
      levels: [{vides:5, spd:.55, ten:true, time:0, count:true, calm:true}, {vides:3, spd:.8}, {vides:3, spd:1.1}],   /* 15-12-2026 (ella): FÀCIL/TRANQUIL sense temps i sobre 10 */
      start() { st.lives = this.vides; st.bubs = []; st.spawn = 0; arena.className = 'arena bub';
        arena.innerHTML = `<div class="target">${TEMA.cols ? 'Toca el' : 'Toca:'} <b id="tg"></b><span class="lives" id="lv"></span></div>`; this.newTarget(); this.lives(); },
      newTarget() { sembra(1000 + (st.nt = (st.nt || 0) + 1)); if (this.ten) { st.maxv = 10; if ((st.tn || 0) >= 10) return finish(); st.tn = (st.tn || 0) + 1; /* 15-12-2026 (ella): al Tranquil, el color que es diu ja és a la pantalla (o hi surt de seguida) */ /* 15-12-2026 (ella, 2a): entremig: un color qualsevol; si no n'hi ha cap a la pantalla, en surt un de baix després d'una espera curta (1-2,5 s) */ st.n = nextN(); st.tw = 1 + atzar() * 1.5; } else { if (this.gt) { st.maxv = 10; if (st.score >= 10) return finish(); }   /* 16-12-2026 (ella): Mitjà i Ràpid, objectiu = 10 bombolles; s'acaba en tocar-ne 10 */ /* 15-12-2026 (ella, opció a): Mitjà i Ràpid, el color que es diu sempre és d'una bombolla que ja es veu; si no n'hi ha cap, en surt una de seguida */ const vis = (st.bubs || []).filter(b => !b.gone && b.y < arena.clientHeight - 40 && b.y > 40).map(b => b.n); st.n = vis.length ? vis[rnd(vis.length)] : nextN(); if (!vis.length) st.force = true; } $('tg').textContent = W[st.n]; say(W[st.n]); },
      lives() { if (this.ten || this.gt) {   /* 15-12-2026 (ella): Mitjà i Ràpid sense vides (ja hi ha rellotge) */ $('lv').textContent = ''; return; }   /* 15-12-2026 (ella): sense «1/10» damunt del joc */ $('lv').textContent = '♥'.repeat(st.lives) + '♡'.repeat(Math.max(0, this.vides - st.lives)); },
      hurt() { if (this.ten || this.gt) { sBad(); vib(120); this.newTarget(); this.lives(); return; } st.lives--; this.lives(); sBad(); vib(120); if (st.lives <= 0) finish(); },
      frame(dt) {
        const H = arena.clientHeight, Wd = arena.clientWidth, size = Math.min(this.lv === 0 ? 112 : 100, Wd / (this.lv === 0 ? 3.3 : 3.8)), speed = (70 + st.score * 6) * this.spd;
        st.spawn -= dt;
        if (this.ten && st.tw !== undefined) { st.tw -= dt; if (st.tw <= 0) { st.tw = undefined; if (!st.bubs.some(b => !b.gone && b.n === st.n && b.y > -size)) st.force = true; } }   // Tranquil: espera curta i, si cal, en surt una
        if (st.spawn <= 0 || st.force) { const forced = st.force; st.force = false;
          st.spawn = Math.max(.45, .95 - st.score * .03) / this.spd;
          sembra(500000 + (st.ns = (st.ns || 0) + 1)); let n = st.n; if (!forced && atzar() >= .42) { do n = rnd(N); while (n === st.n || clash(n, st.n)); }
          const el = document.createElement('button'); el.type = 'button'; el.className = 'bubble'; el.style.setProperty('--s', size + 'px'); el.innerHTML = blob(n) + '<i></i>'; el.setAttribute('aria-label', 'Bombolla'); el.dataset.w = W[n];
          const b = {el, n, x: rnd(Math.max(1, Wd - size)), y: H + 10, v: speed * (.85 + atzar() * .4), w: atzar() * 6};
          el.addEventListener('pointerdown', e => { e.preventDefault(); this.hit(b); });
          arena.appendChild(el); st.bubs.push(b);
        }
        for (const b of st.bubs) {
          if (b.gone) continue;
          b.y -= b.v * dt; b.w += dt * 2;
          b.el.style.transform = `translate(${b.x + Math.sin(b.w) * 10}px,${b.y}px)`;
          if (b.y < -size) { b.gone = true; b.el.remove(); if (b.n === st.n) { this.hurt(); if (st.end) return; } }
        }
        st.bubs = st.bubs.filter(b => !b.gone);
      },
      hit(b) {
        if (b.gone || st.end || st.frz) return; if (b.n !== st.n && !this.ten) { b.el.classList.remove('bad'); void b.el.offsetWidth; b.el.classList.add('bad'); T(() => b.el.classList.remove('bad'), 400); sBad(); vib(80); frz(); return; } b.gone = true; b.el.classList.add('pop'); T(() => b.el.remove(), 260);
        if (b.n === st.n) { good(null, b.n); this.newTarget(); if (this.ten) this.lives(); } else if (this.ten) { flash('Ai!', '#ff5d5d'); this.hurt(); } else { sBad(); vib(80); frz(); }
      } },
    { id:'memory', how:'Gira les cartes i troba les parelles: el color i el seu nom.', name:'Cartes amagades', desc:'Troba les parelles: la taca i el seu nom.', c:'#ff6fa3', time:0, lower:true, tag:'cronòmetre', ico:7,
      levels: [{pairs:3, lower:false, time:0, count:true, calm:true, ten:true, rk:'memory-0-p3'}, {pairs:5}, {pairs:8}]   /* 15-12-2026 (ella): Mitjà 5 parelles en files 2-3-3-2 (abans 6) */,   /* 15-12-2026 (ella): FÀCIL/TRANQUIL sense temps i sobre 10 */
      start() { st.pen = 0; st.found = 0; st.first = null; st.fails = 0; $('slabel').textContent = this.ten ? 'punts' : this.gt ? 'parelles' : 'segons'; if (this.ten) st.maxv = 10;
        const six = pickApart(this.pairs); st.np = six.length;   // temes curts (dies, estacions): tantes parelles com paraules
        const cards = shuffle(six.flatMap(v => [{v, k:'b'}, {v, k:'w'}]));
        arena.innerHTML = `<div class="mgrid${six.length >= 7 ? ' m4' : this.lv === 0 ? ' m2' : six.length === 5 ? ' m5' : ''}">${cards.map(c => `<button class="mcard" type="button" data-v="${c.v}" data-k="${c.k}" aria-label="Carta tapada">?</button>`).join('')}</div>`; },
      tap() {},
      flip(c) {
        if (st.lock || c.classList.contains('up') || c.classList.contains('done')) return;
        const v = +c.dataset.v; c.classList.add('up'); c.innerHTML = c.dataset.k === 'b' ? blob(v) : `<span>${W[v]}</span>`; tone([700], 'sine', .08, .08);
        if (!st.first) { st.first = c; return; }
        const a = st.first; st.first = null;
        if (a.dataset.v === c.dataset.v) { [a, c].forEach(x => { x.classList.remove('up'); x.classList.add('done'); }); st.found++; if (this.gt) { st.score = st.found; st.maxv = st.np; setScore(st.score); } sGood(); markOk(v); burst(c); say(W[v]); $('tbar').style.transform = `scaleX(${1 - st.found / st.np})`; if (st.found === st.np) { if (this.ten) { /* 15-12-2026 (ella): 3 parelles → 10, 2 → 6, 1 → 3; parelles bones = 3 − errors per sobre de 3 */ const ok = st.np; /* 15-12-2026 (ella): els errors no penalitzen */ st.score = [0, 3, 6, 10][ok]; setScore(st.score); } T(finish, 400); } }
        else { st.fails++; st.lock = true; T(() => { [a, c].forEach(x => x.classList.add('no')); sBad(); }, 450);
          T(() => { [a, c].forEach(x => { x.classList.remove('up', 'no'); x.textContent = '?'; }); st.lock = false; }, 1100); }
      },
      value() { return Math.round(((performance.now() - st.t0) / 1000 + st.pen) * 10) / 10; } },
    { id:'lletres', cat:'Paraules', how:'Toca les lletres en ordre i escriu el color.', name:'Lletres boges', desc:'Les lletres s’han barrejat! Toca-les en ordre per escriure el color.', c:'#e76f51', time:45, penalty:2, tag:'', ico:9,
      levels: [{time:0, count:true, calm:true, penalty:0, ten:true}, {time:30, penalty:2, trep:true, nw:5}, {time:45, penalty:3, trep:true, nw:10}],   /* 15-12-2026 (ella): FÀCIL/TRANQUIL sense temps i sobre 10; Mitjà 5 paraules en 30 s, Ràpid 10 paraules en 45 s, contrarellotge trepidant (abans 60 i 45 s, 5 paraules) */
      start() { if (this.lv >= 1) { $('tsec').hidden = false; $('tsec').textContent = this.time; } },
      frame() { if (this.lv >= 1) $('tsec').textContent = Math.max(0, Math.ceil(st.left)); },
      next() { /* 15-12-2026 (ella): 5 paraules, sense repetir, a tots els nivells */ if (!st.deck) { st.deck = shuffle([...Array(N).keys()]).slice(0, this.nw || 5); st.maxv = st.deck.length; } if (!st.deck.length) return finish(); st.werr = false; const n = st.n = st.deck.pop(); st.chars = [...WS[n]]; st.pos = 0;
        const letters = shuffle(st.chars.map(ch => ch).filter(ch => ch !== ' ' && ch !== '-'));   /* 15-12-2026: el guionet ja hi és (vint-i-u) */
        arena.innerHTML = `<div class="q qs">${blob(n)}</div><div class="slots">${st.chars.map((ch, i) => ch === ' ' ? '<span class="gap"></span>' : ch === '-' ? '<span class="gap dash">-</span>' : `<span class="slot${i === 0 ? ' cur' : ''}" data-i="${i}"></span>`).join('')}</div><div class="letters">${letters.map(ch => `<button class="opt let" type="button" data-ch="${ch}">${ch}</button>`).join('')}</div>`; },
      tap(b) { if (b.disabled) return; const want = st.chars[st.pos];
        if (b.dataset.ch === want) { b.disabled = true; b.classList.add('used'); const sl = arena.querySelector(`.slot[data-i="${st.pos}"]`); sl.textContent = want; sl.classList.remove('cur'); sl.classList.add('on'); tone([520 + st.pos * 45], 'triangle', .12, .1);
          st.pos++; while (st.chars[st.pos] === ' ' || st.chars[st.pos] === '-') st.pos++;
          const nx = arena.querySelector(`.slot[data-i="${st.pos}"]`); if (nx) nx.classList.add('cur');
          if (st.pos >= st.chars.length) { const s0 = st.score; good(arena.querySelector('.slots'), st.n); if (false && this.ten && st.werr) { st.score = s0; setScore(s0); } /* 15-12-2026 (ella): al Tranquil els errors no penalitzen */ later(() => this.next(), 800); } }
        else { st.werr = true; bad(b); T(() => b.classList.remove('bad'), 400); } } },
    { id:'parelles', cat:'Paraules', how:'Toca un nom i després el seu color.', name:'Parelles ràpides', desc:'Uneix cada nom amb el seu color: toca el nom i després el color.', c:'#577590', time:0, lower:true, tag:'cronòmetre', ico:2,
      levels: [{pairs:4, pen:0, lower:false, time:0, count:true, calm:true, ten:true, rk:'parelles-0-p4'}, {pairs:5, pen:1}, {pairs:6, pen:2}],   /* 15-12-2026 (ella): FÀCIL/TRANQUIL sense temps i sobre 10 */
      start() { st.pen = 0; st.done = 0; st.sel = null; st.errs = 0; $('slabel').textContent = this.ten ? 'punts' : this.gt ? 'parelles' : 'segons'; if (this.ten) st.maxv = 10; const six = pickApart(this.pairs); st.np = six.length;
        arena.innerHTML = `<div class="pairs${this.lv === 0 ? ' p4' : ''}"><div class="col">${shuffle([...six]).map(v => `<button class="opt pw${wcls(W[v])}" type="button" data-v="${v}" data-k="w">${W[v]}</button>`).join('')}</div><div class="col">${shuffle([...six]).map(v => `<button class="opt pb" type="button" data-v="${v}" data-k="b" aria-label="Color">${blob(v)}</button>`).join('')}</div></div>`;
        /* 15-12-2026 (ella): «els pantalons curts» no hi cabia → la lletra es fa petita fins que la paraula hi cap (mínim 16 px) */
        requestAnimationFrame(() => arena.querySelectorAll('.pairs .pw').forEach(b => { let f = parseFloat(getComputedStyle(b).fontSize); while (f > 16 && (b.scrollHeight > b.clientHeight + 1 || b.scrollWidth > b.clientWidth + 1)) { f -= 1; b.style.setProperty('font-size', f + 'px', 'important'); } })); },
      tap(b) { if (b.classList.contains('done')) return;
        if (!st.sel || st.sel.dataset.k === b.dataset.k) { if (st.sel) st.sel.classList.remove('sel'); st.sel = b; b.classList.add('sel'); tone([500], 'sine', .06, .06); return; }
        const a = st.sel; st.sel = null; a.classList.remove('sel');
        if (a.dataset.v === b.dataset.v) { [a, b].forEach(x => x.classList.add('done')); burst(b); sGood(); markOk(+b.dataset.v); say(W[+b.dataset.v]); st.done++; if (this.gt) { st.score = st.done; st.maxv = st.np; setScore(st.score); } $('tbar').style.transform = `scaleX(${1 - st.done / st.np})`; if (st.done === st.np) { if (this.ten) { st.score = 10; /* 15-12-2026 (ella): els errors no penalitzen (abans 10 − 2 per error) */ setScore(st.score); } T(finish, 400); } }
        else { [a, b].forEach(x => { x.classList.remove('bad'); void x.offsetWidth; x.classList.add('bad'); T(() => x.classList.remove('bad'), 400); }); sBad(); vib(80); st.errs = (st.errs || 0) + 1; if (this.pen) frz(); /* abans: +N s */ markKo(+(a.dataset.k === 'b' ? a : b).dataset.v); } },
      value() { return Math.round(((performance.now() - st.t0) / 1000 + st.pen) * 10) / 10; } },
    { id:'falta', cat:'Memòria', how:'Mira bé els colors. Quin ha desaparegut?', name:'Què ha desaparegut?', desc:'Mira bé els 6 colors… quan se n’amagui un, digues quin falta!', c:'#6d597a', time:0, count:true, Q:5, T:10, tag:'5 rondes', ico:11,
      levels: [{T:20, look:5000, opts:2, k3:true}, {T:10, look:3200, opts:4}, {T:6, look:2000, opts:6}],   // 9-12-2026 (ella): respostes 2/4/6
      start() { st.q = 0; $('slabel').textContent = 'encerts'; this.round(); },
      round() {
        st.wait = true; st.lock = true; $('tbar').style.transform = 'scaleX(1)'; $('gh').classList.remove('low');
        const six = this.k3 ? pickApart(3) : sixApart(); st.six = six; st.n = six[rnd(six.length)];   // 15-12-2026 (ella): Fàcil, només 3
        arena.innerHTML = `<div class="riddle compact"><small>Ronda ${st.q + 1} de ${this.Q}</small>${this.lv === 2 && st.q === this.Q - 1 ? (rb => ` <small class="rec">🏆 ${rb === null ? 'Encara no tens rècord' : `Últim rècord: ${rb} de ${this.Q}`}</small>`)(store.get(recKey(G, G.lv))) : ''}<p>Mira bé aquests ${TEMA.unit}!</p></div><div class="grid6 big ask${this.k3 ? ' g3' : ''}">${six.map(v => `<span class="cell" data-v="${v}">${blob(v)}</span>`).join('')}</div><div class="opts fopts${oc(this.opts, true)}" id="fopts">${'<button class="opt" type="button" tabindex="-1" aria-hidden="true" style="visibility:hidden">·</button>'.repeat(this.opts)}</div><button class="restart small" id="rst" type="button">↻ Torna a començar</button>`;   // espai reservat: res es mou quan surten les respostes
        $('rst').onclick = () => { st.end = true; mateixa = true; start(G.idx, false, G.lv); };
        const me = st; T(() => { if (st.end || st !== me) return;
          const c = arena.querySelector(`.cell[data-v="${st.n}"]`); c.classList.add('gone'); c.innerHTML = '<b>?</b>'; arena.querySelector('.riddle p').textContent = TEMA.cols ? 'Quin color ha desaparegut?' : (TEMA.quin || 'Quin ' + TEMA.sing) + ' ha desaparegut?';
          const opts = shuffle(apart([st.n, ...shuffle(six.filter(v => v !== st.n)).slice(0, 1), ...shuffle([...Array(N).keys()].filter(v => !six.includes(v)))], this.opts));
          $('fopts').className = 'opts fopts' + oc(this.opts, true); $('fopts').innerHTML = opts.map(v => this.k3 ? `<button class="opt wb" type="button" data-v="${v}">${blob(v)}<span>${W[v]}</span></button>` : `<button class="opt${wcls(W[v])}" type="button" data-v="${v}">${W[v]}</button>`).join('');   // Fàcil: el nom i la bola
          st.qleft = this.T; st.wait = false; st.lock = false; }, this.look);
      },
      reveal() { const ok = arena.querySelector(`.opt[data-v="${st.n}"]`); if (ok) ok.classList.add('good'); const c = arena.querySelector('.cell.gone'); if (c) { c.classList.remove('gone'); c.innerHTML = blob(st.n); } },
      after(ms) { st.wait = true; st.lock = true; const me = st; T(() => { if (st.end || st !== me) return; st.q++; if (st.q >= this.Q) finish(); else this.round(); }, ms); },
      frame(dt) {
        if (st.wait) return;
        const before = Math.ceil(st.qleft); st.qleft -= dt;
        if (Math.ceil(st.qleft) < before && before <= 5 && st.qleft > 0) sTick();
        $('tbar').style.transform = `scaleX(${Math.max(0, st.qleft / this.T)})`; $('gh').classList.toggle('low', st.qleft <= 5);
        if (st.qleft <= 0) { markKo(st.n); sBad(); flash('Temps!', '#ff5d5d'); this.reveal(); $('gh').classList.remove('low'); this.after(1600); }
      },
      tap(b) { if (st.wait) return; if (+b.dataset.v === st.n) { good(b, st.n); this.reveal(); this.after(1100); } else { bad(b); this.reveal(); this.after(1700); } },
      value() { return st.score; } },
    { id:'simon', cat:'Memòria', how:'Mira l\u2019ordre dels colors i repeteix-lo.', name:'Repeteix l\u2019ordre' /* v514 (27-12-2026): el nom d'abans és una marca registrada; l'id 'simon' es queda */, desc:'Els colors s’encenen en ordre: repeteix la sèrie! Cada ronda, un color més.', c:'#118ab2', time:0, count:true, unit:'rondes', T:5, tag:'fins on arribaràs?', ico:4,
      levels: [{T:10, k:2, gap:1100, ten:true}, {T:5, k:4, gap:800}, {T:3, k:6, gap:550}],   // 9-12-2026 (ella): 2/4/6 colors
      start() { $('slabel').textContent = 'rondes'; st.six = pickApart(this.k); st.seq = []; if (this.ten) st.maxv = 5;   /* 15-12-2026 (ella): al Fàcil, arribar a 5 ja és un 10 */
        arena.innerHTML = `<p class="next" id="sm">Mira i escolta…</p><div class="grid6 simon${st.six.length > 4 ? ' s3' : ''}">${st.six.map(v => `<button class="opt sbtn" type="button" data-v="${v}" aria-label="${W[v]}">${blob(v)}<small>${W[v]}</small></button>`).join('')}</div>`; this.more(); },
      more() { st.seq.push(st.six[rnd(st.six.length)]); st.pos = 0; st.wait = true; st.lock = true; $('sm').textContent = 'Mira i escolta…'; $('tbar').style.transform = 'scaleX(1)';
        st.seq.forEach((v, k) => T(() => { if (!st.end) this.light(v, true); }, 700 + k * this.gap));
        T(() => { if (st.end) return; st.wait = false; st.lock = false; st.qleft = this.T; $('sm').textContent = 'Ara tu!'; }, 700 + st.seq.length * this.gap); },
      light(v, speak) { const b = arena.querySelector(`.sbtn[data-v="${v}"]`); if (!b) return; b.classList.remove('lit'); void b.offsetWidth; b.classList.add('lit'); tone([300 + st.six.indexOf(v) * 90], 'triangle', .3, .15); if (speak) say(W[v]); T(() => b.classList.remove('lit'), 500); },
      frame(dt) { if (st.wait) return; st.qleft -= dt; $('tbar').style.transform = `scaleX(${Math.max(0, st.qleft / this.T)})`; if (st.qleft <= 0) { flash('Temps!', '#ff5d5d'); sBad(); st.wait = true; T(finish, 700); } },
      tap(b) { if (st.wait) return; const v = +b.dataset.v; this.light(v);
        if (v === st.seq[st.pos]) { st.pos++; st.qleft = this.T; markOk(v);
          if (st.pos === st.seq.length) { st.score = st.seq.length; setScore(st.score); burst(b); sGood(); st.wait = true; $('sm').textContent = 'Molt bé!'; if (this.ten && st.score >= 5) { T(finish, 900); return; } T(() => { if (!st.end) this.more(); }, 900); } }
        else { markKo(st.seq[st.pos]); b.classList.add('bad'); sBad(); vib(120); st.wait = true; $('sm').textContent = TEMA.cols ? `Era el ${W[st.seq[st.pos]]}!` : `Era: ${W[st.seq[st.pos]]}`; T(() => this.light(st.seq[st.pos]), 300); T(finish, 1500); } },
      value() { return st.score; } },
    quiz({ id:'intrus', sayFirst: true, cat:'Pensar', how:'Totes són del mateix color menys una. Toca la que no ho és.', name:'L’intrús', desc:'Troba la cosa que no és del mateix color que les altres.', c:'#386641', ico:5,
      levels: [{T:40, e16:true, Q:10}, {T:30, e16:true, Q:10}, {T:20, e16:true, Q:10}],   /* 15-12-2026 (ella): Mitjà i Difícil, 10 rondes */   /* 15-12-2026 (ella): els 3 nivells com el Fàcil: 4x4, 5x5 i 6x6 */
      pick() { if (!TEMA.cols && !TEMA.dib) return this.pickS(); /* 15-12-2026 (ella): NOMBRES = només xifres del mateix color, una de forma semblant (abans pickN, grups de coses) */ if (this.e16) return this.pickE(); if (TEMA.dib) return this.pickD(); if (!TEMA.cols) return this.pickN(); // Fàcil: l'intrús és d'un color ben diferent; Mitjà i Difícil: d'un color semblant (vermell-rosa, groc-taronja, blanc-gris…)
        const CL = {vermell: ['rosa'], rosa: ['vermell'], groc: ['taronja'], taronja: ['groc', 'marró'], blanc: ['gris'], gris: ['blanc', 'negre'], negre: ['gris', 'marró'], marró: ['negre', 'taronja']};
        return shuffle([...PK]).slice(0, this.Q).map(k => { const near = this.lv > 0 ? CL[k] : PK.filter(x => x !== k && !CL[k].includes(x)), o = shuffle([...near])[0]; return {k, o, odd: PENSA[o][rnd(PENSA[o].length)], set: shuffle([...PENSA[k]]).slice(0, this.lv === 2 ? 5 : 3)}; }); },   // Difícil: 6 caselles (5 + l'intrús)
      // NOMBRES (7-12-2026): tres grups amb la mateixa quantitat i un amb una altra (es compta: la quantitat, no la xifra)
      // NOMBRES 11-20 (8-12-2026): cada casella té una desena (🔟, en una fila sola) + les unitats; k i o són posicions (1…), el nombre és B + k
      pickN() { const B = TEMA.base || 0, M = (B ? [4, 7, 10] : [4, 6, 8])[this.lv] || 4, EM = ['🍎', '🐟', '🌸', '🍋', '🎈', '🐞', '🍄', '🦋', '🍊', '🐥'];
        const q = (n, e) => [...Array(Math.floor((B + n) / 10) * (B ? 1 : 0))].map(() => '<b class="ten">🔟</b>').concat(Array(B ? (B + n) % 10 : n).fill(e));
        return [...Array(this.Q)].map(() => { const n = 1 + rnd(M), o = n === 1 ? 2 : n === M ? M - 1 : n + (rnd(2) ? 1 : -1), em = shuffle([...EM]).slice(0, 4);
          return {k: n, o, set: em.slice(0, 3).map(e => q(n, e)), odd: q(o, em[3]), num: true}; }); },
      // ROBA I COMPLEMENTS (8-12-2026, ella): peces del tema i un intrús d'un altre món (un animal, una cadira, un monument…). Fàcil i Mitjà 3 + 1, Difícil 5 + 1. Mai roba i complements barrejats
      pickD() { const EX = [['🐶', 'el gos'], ['🐱', 'el gat'], ['🐘', 'l’elefant'], ['🦒', 'la girafa'], ['🐟', 'el peix'], ['🪑', 'la cadira'], ['🏛️', 'el monument'], ['🚗', 'el cotxe'], ['🚲', 'la bicicleta'], ['🍎', 'la poma'], ['🍌', 'el plàtan'], ['🌳', 'l’arbre'], ['🏠', 'la casa'], ['⚽', 'la pilota'], ['🎸', 'la guitarra'], ['📚', 'els llibres'], ['✏️', 'el llapis'], ['🚌', 'l’autobús']];
        const AL = window.ALTRES || []; for (let i = EX.length - 1; i >= 0; i--) if ((TEMA.exNo || []).includes(EX[i][0])) EX.splice(i, 1);   // la ciutat: sense casa, monument, cotxe…
        return [...Array(this.Q)].map(() => { const set = shuffle([...Array(N).keys()]).slice(0, this.lv === 2 ? 5 : 3), alt = false;   // ella (8-12-2026): no barrejar roba i complements; l'intrús sempre és d'un altre món
          const o = alt ? AL[rnd(AL.length)] : EX[rnd(EX.length)]; return {d: true, k: set[0], set, odd: alt ? blob(o) : blob({t: o[0], e: 1, c: '#fff'}), ow: alt ? o.w : o[1]}; }); },
      // 15-12-2026 (ella): NOMBRES: xifres soles (sense bola), totes del mateix color, i una de diferent amb forma semblant (6/9, 3/8, 1/7…). Fàcil 16 (4x4), Mitjà 20 (4x5), Difícil 25 (5x5)
      pickS() { const B = TEMA.base || 0, P = (B === 20 ? [[26, 29], [23, 28], [21, 27], [66, 69], [63, 68], [86, 89], [60, 90], [30, 80], [56, 59], [96, 99], [61, 67], [22, 25], [35, 36], [48, 43]] : B ? [[16, 19], [13, 18], [11, 17], [12, 15], [15, 16], [14, 19], [18, 19], [11, 14]] : [[6, 9], [3, 8], [1, 7], [5, 6], [2, 5], [8, 9], [4, 9], [1, 4]]).filter(([a, b]) => B === 20 || (a > B && b > B && a <= B + N && b <= B + N));   // 20-100 (ella, 15-12-2026): també nombres que no són al cofre
        const CC = ['#1d4fa8', '#b3261e', '#1f7a3a', '#6a2fb0', '#a0520f', '#0f6f7a'];
        const SP = shuffle([...P]); return [...Array(this.Q)].map((_, i) => SP[i % SP.length]).map((p, i) => /* 15-12-2026: amb 10 rondes no hi havia prou parelles (s'encallava a la 8a); ara es tornen a fer servir */ { const [k, o] = rnd(2) ? p : [p[1], p[0]]; return {s: true, k, o, cells: [16, 25, 36][this.lv] || 16, cc: CC[i % CC.length]}; }); },
      // 15-12-2026 (ella): FÀCIL = 16 caselles (4 x 4), 15 iguals i 1 de diferent (vermell/taronja, blau/verd, negre/gris…)
      pickE() { const PR = [['vermell', 'taronja'], ['blau', 'verd'], ['negre', 'gris'], ['groc', 'taronja'], ['rosa', 'vermell'], ['marró', 'negre'], ['blanc', 'gris'], ['verd', 'blau']]
          .map(([a, b]) => [ci(a), ci(b)]).filter(([a, b]) => a >= 0 && b >= 0);
        const pr = TEMA.cols && PR.length >= 3 ? shuffle(PR) : [...Array(this.Q)].map(() => { const a = rnd(N); let b; do b = rnd(N); while (b === a); return [a, b]; });
        return [...Array(this.Q)].map((_, i) => { const [a, b] = pr[i % pr.length]; return {e: true, k: a, o: b, cells: [16, 25, 36][this.lv] || 16}; }); },
      color(it) { return it.s ? (TEMA.base === 20 ? Math.max(0, COLORS.findIndex(c => +c.t === it.o)) : it.o - (TEMA.base || 0) - 1) : it.e ? it.o : it.d ? it.k : it.num ? it.k - 1 : ci(it.k); },
      prompt() { return ''; },
      ocls() { if (!TEMA.cols && !TEMA.dib) return ' dg g16 g' + ([16, 25, 36][this.lv] || 16); return this.e16 ? ' emo g16 g' + ([16, 25, 36][this.lv] || 16) : ' emo'; },
      // la veu diu el color (o el nombre) de la casella que toques (ella, 8-12-2026, opció b)
      options(it) { if (it.s) { const NW = n => { const U = ['', 'u', 'dos', 'tres', 'quatre', 'cinc', 'sis', 'set', 'vuit', 'nou'], D = ['', '', 'vint', 'trenta', 'quaranta', 'cinquanta', 'seixanta', 'setanta', 'vuitanta', 'noranta'], d = Math.floor(n / 10), u = n % 10; return n === 100 ? 'cent' : D[d] + (u ? (d === 2 ? '-i-' : '-') + U[u] : ''); }, nw = n => (TEMA.base || 0) === 20 ? NW(n) : W[n - (TEMA.base || 0) - 1]; const pos = rnd(it.cells), B = TEMA.base || 0, c = n => `<span class="dgt" style="color:${it.cc}">${n}</span>`; return [...Array(it.cells)].map((_, i) => i === pos ? btn(c(it.o), true, 'opt dgo', nw(it.o)) : btn(c(it.k), false, 'opt dgo', nw(it.k))).join(''); }
        if (it.e) { const NC = it.cells || 16, pos = rnd(NC); return [...Array(NC)].map((_, i) => i === pos ? btn(blob(it.o), true, 'opt emo picopt', W[it.o]) : btn(blob(it.k), false, 'opt emo picopt', W[it.k])).join(''); }
        if (it.d) return shuffle([...it.set.map(v => [blob(v), false, W[v]]), [it.odd, true, it.ow]]).map(([x, ok, w]) => btn(x, ok, 'opt emo picopt', w)).join('');
        const wd = ok => it.num ? W[(ok ? it.o : it.k) - 1] : (ok ? it.o : it.k);
        return shuffle([...it.set.map(x => [x, false]), [it.odd, true]]).map(([x, ok]) => btn(it.num ? `<span class="rem cnt">${x.map(e => e.startsWith('<b') ? e : `<i>${e}</i>`).join('')}</span>` : `<span class="rem">${x}</span>`, ok, 'opt emo', wd(ok))).join(''); } }),
    quiz({ id:'serie', cat:'Pensar', how:'Mira la sèrie. Quin color ve ara?', name:'La sèrie', desc:'Descobreix l’ordre dels colors i digues quin ve després.', c:'#1d3557', ico:1,
      levels: [{T:40, opts:2, pat:['AB']}, {T:30, opts:4, pat:['ABC', 'AAB']}, {T:20, opts:6, pat:['ABC', 'AAB', 'ABB', 'ABCB', 'ABBA']}],   // 9-12-2026 (ella): respostes 2/4/6
      pick() { if (!TEMA.cols && !TEMA.dib) return this.pickN(); const pool = TEMA.dib ? [...Array(N).keys()] : ['vermell', 'groc', 'blau cel', 'blau', 'verd clar', 'verd', 'taronja', 'rosa', 'negre', 'blanc', 'marró', 'violeta'].map(ci).filter(x => x >= 0);   // roba: samarreta, pantalons, pantalons, samarreta…
        return [...Array(this.Q)].map(() => { const p = this.pat[rnd(this.pat.length)], cs = shuffle([...pool]).slice(0, 3), map = {A: cs[0], B: cs[1], C: cs[2]}, len = p.length * 2 + 1;
          const seq = [...Array(len)].map((_, i) => map[p[i % p.length]]); return {seq: seq.slice(0, -1), a: seq[seq.length - 1], cs}; }); },
      // NOMBRES (7-12-2026): sèries que pugen o baixen (1, 2, 3… / 2, 4, 6… / 9, 8, 7…)
      pickN() { const ST = TEMA.unit === 'lletres' ? [1] /* v594: l'abecedari, sempre seguit */ : [[1], [1, -1, 2], [2, -2, 3, -1]][this.lv] || [1];
        if (TEMA.cicle) { const SC = [1];   /* v594: dies, mesos i estacions, SEMPRE SEGUITS i endavant (dilluns, dimarts, dimecres…), a tots els nivells. Abans, a Mitjà i Difícil, també enrere i saltant: N <= 4 ? [[1], [1, -1], [1, -1, 2]][this.lv] || [1] : ST */   // dies, mesos, estacions: la sèrie fa la volta (diumenge → dilluns)
          return [...Array(this.Q)].map(() => { const d = SC[rnd(SC.length)], a0 = rnd(N), v = [0, 1, 2, 3].map(k => ((a0 + d * k) % N + N) % N); return {seq: v.slice(0, 3), a: v[3], cs: v.slice(0, 3), num: true}; }); }
        return [...Array(this.Q)].map(() => { for (;;) { const Z = TEMA.zero ? 1 : 0 /* v579: 0-10 */, d = ST[rnd(ST.length)], a0 = 1 - Z + rnd(N), seq = [0, 1, 2, 3].map(k => a0 + d * k);
          if (seq.every(x => x >= 1 - Z && x <= N - Z)) { const v = seq.map(x => x ? x - 1 : N - 1); return {seq: v.slice(0, 3), a: v[3], cs: v.slice(0, 3), num: true}; } } }); },
      color(it) { return it.a; },
      prompt(it) { return `<div class="serie">${it.seq.map(v => `<span class="sb">${blob(v)}</span>`).join('')}<span class="sq">?</span></div>`; },
      ocls() { return oc(this.opts); },
      options(it) { if (it.num) { const set = shuffle([...new Set([it.a, ...shuffle([...Array(N).keys()].filter(x => x !== it.a && (TEMA.cicle ? Math.min((x - it.a + N) % N, (it.a - x + N) % N) : Math.abs(x - it.a)) <= 3))])].slice(0, this.opts)); return set.map(v => btn(blob(v), v === it.a, 'opt picopt')).join(''); }
        const pool = (TEMA.dib ? [...Array(N).keys()] : ['vermell', 'groc', 'blau cel', 'blau', 'verd clar', 'verd', 'taronja', 'rosa', 'negre', 'blanc', 'marró', 'violeta'].map(ci).filter(x => x >= 0)).filter(x => !it.cs.includes(x));
        const set = shuffle([...new Set([it.a, ...shuffle(it.cs.filter(x => x !== it.a)), ...shuffle(pool)])].slice(0, this.opts)); return set.map(v => btn(blob(v), v === it.a, 'opt picopt')).join(''); } }),
    { id:'sopa', cat:'Pensar', how:'Busca els colors amagats. Passa el dit per sobre de cada color, o toca’n les lletres una per una.', name:'Sopa de lletres', desc:'Troba els noms dels colors amagats entre les lletres.', c:'#7b2cbf', ico:9, time:0, count:true,
      levels: [{n:6, Q:5, T:150, dirs:[[0,1]], ls:'nom'}, {n:7, Q:5, T:30, cd:5, dirs:[[0,1],[1,0]], plans:[['H','H','V','V','V'], ['H','H','H','V','V']], ls:'nom', calm:false, nocalm:true}, {n:8, Q:5, T:45, cd:5, dirs:[[0,1],[1,0],[1,1]], plans:[['H','H','V','V','D']], ls:'res', calm:false, nocalm:true}],   /* 16-12-2026 (ella): Mitjà 30 s, 2+3 horitzontals/verticals i les paraules a baix; Difícil 45 s, 2 horitzontals + 2 verticals + 1 diagonal i sense paraules a baix */   /* 15-12-2026 (ella): Fàcil sense rellotge i amb els noms; Mitjà 180 s i només els dibuixos; Difícil 150 s i 5 caselles buides */
      // SOPA DE LLETRES (3-12-2026, ella): arrossegar el dit per la paraula; Tranquil només en horitzontal
      start() { $('slabel').textContent = TEMA.unit; let Q = Math.min(this.Q, N), L = WS.filter(w => !/[\s\-·]/.test(w)).map(w => w.length).sort((a, b) => a - b), n = Math.max(this.n, L[Math.min(Q, L.length) - 1] || 0), words = shuffle([...Array(N).keys()].filter(v => !/[\s\-·]/.test(WS[v]) && WS[v].length <= n)).slice(0, Q);   // dies, mesos, estacions: la graella creix si les paraules són llargues
        let g, placed, ok; for (let tries = 0; tries < 800; tries++) { if (tries && tries % 200 === 0) n++;   /* 16-12-2026: si les paraules no hi caben amb les direccions demanades, la graella creix una casella */ g = [...Array(n * n)].fill(''); placed = [];
          const DIR = {H: [0, 1], V: [1, 0], D: [1, 1]}, plan = this.plans ? shuffle([...this.plans[rnd(this.plans.length)]]) : null;   /* 16-12-2026 (ella): quantes paraules en cada direcció */
          ok = words.every((v, wi) => { const w = WS[v].toUpperCase(); for (let k = 0; k < 120; k++) { const [dr, dc] = plan && plan[wi] ? DIR[plan[wi]] : this.dirs[rnd(this.dirs.length)], r = rnd(n - dr * (w.length - 1)), c = rnd(n - dc * (w.length - 1));
            const cells = [...w].map((ch, i) => (r + dr * i) * n + c + dc * i); if (cells.every((x, i) => !g[x] || g[x] === w[i])) { cells.forEach((x, i) => g[x] = w[i]); placed.push({v, cells}); return true; } } return false; });
          if (ok) break; }
        const AB = 'AABCDEEEFGIILLMNNOOPRRSSTTU'; g = g.map(x => x || AB[rnd(AB.length)]);
        st.sopa = {n, g, placed, found: [], first: null}; st.maxv = placed.length;   /* 16-12-2026: la nota, sobre les paraules que hi ha de debò (Nombres 20-100: les que tenen guionet no hi van) */ st.qleft = this.T; st.wait = false; if (!this.calm) { $('tsec').hidden = false; $('tsec').textContent = this.T; } this.draw(); },
      draw() { const S = st.sopa;
        arena.innerHTML = `<div class="sopa" style="--n:${S.n}">${S.g.map((ch, i) => { const f = S.placed.find(p => S.found.includes(p.v) && p.cells.includes(i)); return `<button class="sl${f ? ' found' : ''}" type="button" data-i="${i}"${f ? ` style="--fc:${COLORS[f.v].c}"` : ''}>${ch}</button>`; }).join('')}</div>
          <div class="sopaw${this.ls === 'res' ? ' res' : ''}">${this.ls === 'res' ? S.placed.map((p, k) => { const v = S.found[k]; return v === undefined ? '<span class="sw emp"></span>' : (TEMA.cols ? `<span class="sw emp got full" style="background:${COLORS[v].c}"></span>` : `<span class="sw emp got">${blob(v)}</span>`);   /* 15-12-2026 (ella): cercle gris que s'omple amb el color/dibuix */ }).join('')
            : S.placed.map(p => { const d = S.found.includes(p.v); return this.ls === 'dib' ? `<span class="sw pic${d ? ' got' : ''}">${blob(p.v)}${d ? `<i class="swok">${window.ESP && ESP.CHECK || '✓'}</i>` : ''}</span>` : `<span class="sw${d ? ' done' : ''}">${blob(p.v)}<b>${W[p.v]}</b>${d ? `<i class="swok">${window.ESP && ESP.CHECK || '✓'}</i>` : ''}</span>`; }   /* 15-12-2026 (ella): Fàcil, sense ratllar: tic verd */   /* 15-12-2026 (ella): Mitjà, en trobar-la, el dibuix amb un tic verd (sense la paraula) */).join('')}</div>`; this.bind(); },   /* nom: bola + nom; dib: només el dibuix (el nom surt en trobar-lo); res: caselles buides */
      frame(dt) { if (st.wait) return; const before = Math.ceil(st.qleft); st.qleft -= dt; if (!this.calm) $('tsec').textContent = Math.max(0, Math.ceil(st.qleft));
        if (Math.ceil(st.qleft) < before && before <= 5 && st.qleft > 0) sTick();
        $('tbar').style.transform = `scaleX(${Math.max(0, st.qleft / this.T)})`; $('gh').classList.toggle('low', st.qleft <= 5);
        if (this.trep && st.qleft > 0 && st.qleft <= 3 && Math.ceil(st.qleft * 2) < Math.ceil((st.qleft + dt) * 2) && Math.ceil(st.qleft) === before) sTick();   // últims 3 s, tic-tac el doble
        if (this.trep) { $('gh').classList.add('trep'); $('gh').classList.toggle('last', st.qleft <= 1.5); }
        if (st.qleft <= 0) { st.wait = true; $('gh').classList.remove('low'); this.miss(); T(() => finish(), 2600); } },
      // 16-12-2026 (ella): quan s'acaba el temps, les paraules que falten s'encerclen en vermell uns moments abans de la puntuació
      miss() { const S = st.sopa, box = arena.querySelector('.sopa'); if (!S || !box) return; const B = box.getBoundingClientRect();
        S.placed.filter(p => !S.found.includes(p.v)).forEach(p => { const a = box.querySelector(`[data-i="${p.cells[0]}"]`).getBoundingClientRect(), z = box.querySelector(`[data-i="${p.cells[p.cells.length - 1]}"]`).getBoundingClientRect();
          const x1 = a.left + a.width / 2 - B.left, y1 = a.top + a.height / 2 - B.top, x2 = z.left + z.width / 2 - B.left, y2 = z.top + z.height / 2 - B.top, len = Math.hypot(x2 - x1, y2 - y1), h = a.height * .92;
          const o = document.createElement('i'); o.className = 'smiss'; o.style.cssText = `left:${(x1 + x2) / 2 - (len + h) / 2}px;top:${(y1 + y2) / 2 - h / 2}px;width:${len + h}px;height:${h}px;transform:rotate(${Math.atan2(y2 - y1, x2 - x1)}rad)`; box.appendChild(o); }); },
      // ARROSSEGAR o TOCAR LLETRA A LLETRA (3-12-2026, ella, opció c): es passa el dit per tota la paraula; la línia es marca mentre s'arrossega (recta: horitzontal, vertical o diagonal)
      line(a, b) { const n = st.sopa.n, r0 = Math.floor(a / n), c0 = a % n; let dr = Math.floor(b / n) - r0, dc = b % n - c0;
        const ar = Math.abs(dr), ac = Math.abs(dc); if (ar >= 2 * ac) dc = 0; else if (ac >= 2 * ar) dr = 0; else { const m = Math.max(ar, ac); dr = Math.sign(dr) * m; dc = Math.sign(dc) * m; }
        const len = Math.max(Math.abs(dr), Math.abs(dc)), sr = Math.sign(dr), sc = Math.sign(dc), out = [];
        for (let k = 0; k <= len; k++) { const r = r0 + sr * k, c = c0 + sc * k; if (r < 0 || c < 0 || r >= n || c >= n) break; out.push(r * n + c); } return out; },
      bind() { const box = arena.querySelector('.sopa'), S = st.sopa; let a = null, cur = []; S.taps = S.taps || [];
        const cell = e => { const el = document.elementFromPoint(e.clientX, e.clientY); const b = el && el.closest('.sl'); return b ? +b.dataset.i : null; };
        const paint = () => { const on = cur.length ? cur : S.taps; box.querySelectorAll('.sl').forEach(b => b.classList.toggle('sel', on.includes(+b.dataset.i))); };
        const check = (sel, single) => { const hit = S.placed.find(p => !S.found.includes(p.v) && p.cells.length === sel.length && (p.cells.join() === sel.join() || [...p.cells].reverse().join() === sel.join()));
          if (hit) { S.taps = []; S.found.push(hit.v); this.draw(); st.n = hit.v; good(arena.querySelector(`[data-i="${sel[sel.length - 1]}"]`), hit.v);
            if (S.found.length >= S.placed.length) { st.wait = true; T(() => finish(), 900); } return true; }
          if (!single) { S.taps = []; paint(); bad(arena.querySelector(`[data-i="${sel[sel.length - 1]}"]`)); return true; }
          if (sel.length >= Math.max(...S.placed.map(p => p.cells.length))) { S.taps = []; paint(); bad(arena.querySelector(`[data-i="${sel[sel.length - 1]}"]`)); return true; }
          return false; };
        box.addEventListener('pointerdown', e => { if (st.wait || st.end || st.frz) return; const i = cell(e); if (i === null) return; e.preventDefault(); a = i; cur = [i]; paint(); try { box.setPointerCapture(e.pointerId); } catch (_) {} });
        box.addEventListener('pointermove', e => { if (a === null) return; const i = cell(e); if (i === null) return; const l = this.line(a, i); if (l.join() !== cur.join()) { cur = l; paint(); if (l.length > 1) tone([480 + l.length * 40], 'triangle', .05, .05); } });
        const up = () => { if (a === null) return; const sel = cur; a = null; cur = [];
          if (sel.length >= 2) { check(sel, false); return; }
          const i = sel[0], T0 = S.taps;   // un toc: lletra a lletra
          if (T0.length && T0[T0.length - 1] === i) T0.pop();
          else if (T0.length && this.line(T0[0], i).join() === [...T0, i].join()) T0.push(i);
          else S.taps = [i];
          if (S.taps.length >= 2) check(S.taps, true); paint(); };
        box.addEventListener('pointerup', up); box.addEventListener('pointercancel', up); },
      value() { return st.sopa ? st.sopa.found.length : 0; } },
    /* v618 (1-1-2027, ella): «QUINA FLOR ÉS?», només a Plantes → Flors (era als Reptes). Un nom i quatre dibuixos, 10 vegades; UN SOL INTENT: la bona surt verda. Mentre s'ensenya la resposta, el temps no corre. Les flors que s'assemblen (SEM), mai juntes */
    { id:'flor', sayFirst:true, how:'Toca la flor que llegeixes.', name:'Quina flor és?', desc:'Un nom i quatre dibuixos.', c:'#d6498f', time:35, tag:'', ico:4,
      SEM: ['la ginesta|la mimosa', 'el clavell|la dàlia|l’hibisc', 'la violeta|el pensament|l’hepàtica|l’orquídia', 'el jacint|l’hortènsia|la campaneta', 'la margarida|el gessamí|el narcís', 'el gira-sol|el narcís', 'el nenúfar|l’hibisc'].map(x => x.split('|')),
      levels: [{time:0, count:true, calm:true}, {time:35, trep:true}, {time:25, trep:true}],
      xoca(a, b) { return this.SEM.some(g => g.includes(W[a]) && g.includes(W[b])); },
      start() { st.deck = shuffle([...Array(N).keys()]).slice(0, 10); st.maxv = st.deck.length; st.tot = st.deck.length; if (this.lv >= 1) { $('tsec').hidden = false; $('tsec').textContent = this.time; } },
      frame(dt) { if (st.lock && this.time) st.left += dt; if (this.lv >= 1) $('tsec').textContent = Math.max(0, Math.ceil(st.left)); },
      next() { if (!st.deck.length) return finish(); const n = st.n = st.deck.pop(), op = [n]; for (const v of shuffle([...Array(N).keys()])) if (op.length < 4 && !op.some(y => y === v || this.xoca(v, y))) op.push(v);
        arena.innerHTML = `<small class="flon">${st.tot - st.deck.length} de ${st.tot}</small><p class="bigname easy" id="nx">${W[n]}</p><div class="opts flo4">${shuffle(op).map((v, i) => `<button class="opt picopt" type="button" data-v="${v}" aria-label="Dibuix ${i + 1}">${blob(v)}</button>`).join('')}</div>`; say(W[n]); },
      tap(b) { const be = +b.dataset.v === st.n; if (be) good(b, st.n); else { bad(b); arena.querySelector(`[data-v="${st.n}"]`).classList.add('good'); } later(() => this.next(), be ? 600 : 1700); } },
    { id:'duel', cat:'Per a dos', duel:true, how:'Dues persones. Qui toca primer el color bo, guanya el punt.', name:'Duel', desc:'Dos jugadors, un mòbil. Qui toca primer el color bo guanya el punt. El primer a 5 guanya!', c:'#ef476f', time:0, count:true, tag:'2 jugadors · el primer a 5', ico:19,
      levels: [{opts:3, espera:700}, {opts:4, espera:1200}, {opts:6, espera:2000}],   /* 15-12-2026 (ella): Difícil, 6 respostes per persona */
      start() { st.pts = [0, 0]; arena.className = 'arena duel'; $('slabel').textContent = 'A – B'; $('tbar').style.transform = 'scaleX(0)'; this.round(); },
      round() { st.wait = false; const n = st.n = nextN(), set = near(n, this.opts);
        const half = p => `<div class="half${p ? '' : ' top'}"><p class="dtarget">${TEMA.cols ? 'Toca el' : 'Toca:'} <b>${W[n]}</b></p><div class="opts ${this.opts === 6 ? 'six' : this.opts === 3 ? 'three' : 'four'}">${shuffle([...set]).map(v => `<button class="opt picopt" type="button" data-v="${v}" data-p="${p}" aria-label="Color">${blob(v)}</button>`).join('')}</div><b class="dpts">${st.pts[p]}</b><b class="dwho">Persona ${p ? 'A' : 'B'}</b></div>`;   /* 15-12-2026 (ella): persona A (baix) i persona B (dalt), escrit */
        arena.innerHTML = half(0) + half(1); setScore(`${st.pts[1]}–${st.pts[0]}`); },
      tap(b) { if (st.wait) return; const p = +b.dataset.p, h = b.closest('.half'); if (h.classList.contains('locked')) return;
        if (+b.dataset.v === st.n) { st.wait = true; st.pts[p]++; b.classList.add('good'); burst(b); sGood(); say(W[st.n]); setScore(`${st.pts[1]}–${st.pts[0]}`); flash(p ? 'Punt per a la persona A!' : 'Punt per a la persona B!', '#2fbf71');
          if (st.pts[p] >= 5) { st.winner = p; T(finish, 800); } else T(() => { if (!st.end) this.round(); }, 900); }
        else { b.classList.add('bad'); sBad(); vib(80); h.classList.add('locked'); T(() => { h.classList.remove('locked'); b.classList.remove('bad'); }, this.espera); } },
      value() { return 0; } }
  ];
  // MOTLLE (7-12-2026): cada tema tria els seus jocs, amb nom únic i instrucció pròpia
  if (TEMA.jocs) { for (let i = GAMES.length - 1; i >= 0; i--) if (!TEMA.jocs.includes(GAMES[i].id)) GAMES.splice(i, 1);
    /* v593: a L'intrús de Vocabulari, tots els dibuixos són iguals menys un, i el diferent és del mateix tema: la frase d'abans («Tots són mamífers menys un…») no era veritat */ if (TEMA.dib && TEMA.how && TEMA.how.intrus) TEMA.how.intrus = 'Toca el dibuix diferent.';
    GAMES.forEach(g => { if (TEMA.noms && TEMA.noms[g.id]) g.name = TEMA.noms[g.id]; if (TEMA.how && TEMA.how[g.id]) g.how = TEMA.how[g.id]; g.ico = g.ico % N; }); }
  if (GAMES.some(g => g.id === 'flor')) { NUM.flor = 12; NUM.duel = 13; }   // v618: el Duel, sempre l'últim
  // DOS TIPUS DE JOCS (ella, 8-12-2026): de TEMPS (Tranquil / Mitjà / Ràpid) i de PENSAR (Fàcil / Mitjà / Difícil).
  // Els de pensar van sense pressa: cap compte enrere (la dificultat és més cartes, més colors, sèries més llargues…); Cartes amagades conserva el cronòmetre.
  const PENSAR = ['memory', 'falta', 'simon', 'intrus', 'serie', 'sopa'];
  GAMES.forEach(g => { g.kind = PENSAR.includes(g.id) ? 'pensar' : 'temps';
    if (g.kind === 'pensar' && !g.lower) { g.calm = true; (g.levels || []).forEach(L => { if ('T' in L && !L.nocalm) L.T = 1e6; }); if ('T' in g) g.T = 1e6; } });

  // ---------- stars, stickers, daily challenge, streak ----------
  const STARS = {lletres:[3, 6, 9], parelles:[40, 28, 20], falta:[3, 4, 5], simon:[4, 6, 8], pluja:[5, 10, 15], barreja:[5, 9, 13], classifica:[8, 13, 18], trampa:[6, 12, 18], endevinalles:[3, 4, 5], quin:[5, 10, 16], busca:[5, 10, 16], cert:[6, 12, 20], bombolles:[4, 8, 13], tots:[75, 50, 34], memory:[55, 35, 24]};
  // L'esforç sempre té premi: qui acaba un joc i ha intentat respondre té com a mínim 1 ★, encara que s'hagi equivocat.
  const starsFor = (g, v) => { const t = g.stars || STARS[g.id] || []; return Math.max(g.lower || v > 0 ? 1 : 0, g.lower ? t.filter(x => v <= x).length : t.filter(x => v >= x).length); };
  const STICKERS = [['🐦', 'El pit-roig'], ['🦎', 'El tritó del Montseny'], ['🐿️', 'L\u2019esquirol'], ['🦉', 'El mussol'], ['🦊', 'La guineu'], ['🦔', 'L\u2019eriçó'],
                    ['🦋', 'La papallona'], ['🐞', 'La marieta'], ['🐌', 'El cargol'], ['🍄', 'El bolet'], ['🌳', 'El faig'], ['🏡', 'La cabana']];
  const PER = 5;   // stars for each sticker
  // Premi global: cada joc acabat = 1 gla (siguin 1, 2 o 3 ★). Les estrelles només animen dins de cada joc.
  const glans = () => ls.get('glans', ls.get('stars', 0));   // qui ja tenia estrelles no perd cap cromo
  const owned = () => Math.min(STICKERS.length, Math.floor(glans() / PER));
  const giveGla = n => { const b = owned(); ls.set('glans', glans() + n); const a = owned(); const ns = $('rsticker'); ns.hidden = a === b; if (a > b) { const [e, nm] = STICKERS[a - 1]; ns.innerHTML = `<b>${e}</b>Cromo nou: ${nm}!`; } return a > b; };
  const dayKey = (d = new Date()) => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
  const yesterday = () => { const d = new Date(); d.setDate(d.getDate() - 1); return dayKey(d); };
  const dailyGame = () => { let h = 0; for (const ch of dayKey()) h = (h * 31 + ch.charCodeAt(0)) % 9973; const solo = GAMES.map((g, i) => i).filter(i => !GAMES[i].duel); return solo[h % solo.length]; };
  const streakNow = () => { const s = ls.get('streak', {n: 0, last: ''}); return s.last === dayKey() || s.last === yesterday() ? s.n : 0; };
  const squirrel = () => `<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M30 86C6 82 4 52 18 38c10-10 26-6 26 8 0 8-8 10-12 6" fill="#c8642a"/><path d="M30 86C10 80 10 56 20 46" fill="none" stroke="#e8935a" stroke-width="4" stroke-linecap="round"/><ellipse cx="58" cy="70" rx="20" ry="22" fill="#d9773a"/><ellipse cx="64" cy="73" rx="10" ry="15" fill="#f6e2c0"/><circle cx="64" cy="40" r="17" fill="#d9773a"/><path d="M52 28l2-14 8 12zM68 26l6-13 4 14z" fill="#b85a24"/><circle cx="70" cy="38" r="3.4" fill="#1a0e06"/><circle cx="71" cy="37" r="1.1" fill="#fff"/><circle cx="80" cy="44" r="2.4" fill="#3a1a08"/><ellipse cx="73" cy="64" rx="6" ry="7" fill="#8a5a2a"/><ellipse cx="73" cy="58" rx="7" ry="3" fill="#5a3416"/></svg>`;
  $('guide1').innerHTML = squirrel(); $('guide2').innerHTML = (typeof ESP !== 'undefined' && ESP.guia) ? ESP.guia() : squirrel();   // 9-12-2026 (ella): pantalla final = el personatge de l'apartat (Biel / Roc); l'esquirol (Queralt) és de Reptes
  function hud() {
    const stars = glans(), streak = streakNow(), m = mastered(), dg = GAMES[dailyGame()], done = ls.get('daily', '') === dayKey();
    $('nStars').textContent = stars + ' 🌰'; $('nStreak').textContent = streak + ' 🔥'; $('nAlbum').textContent = owned() + '/' + STICKERS.length;
    $('prog').hidden = true;   // barra «Colors que ja domines» treta (2-12-2026)
    const d = $('daily'); d.classList.toggle('done', done); d.style.setProperty('--gc', dg.c);
    d.innerHTML = `<span class="ic">${done ? '✓' : '🎯'}</span><span><strong>Repte del dia</strong><span>${dg.name}${done ? ' · fet!' : ''}</span></span>`;
    const msgs = m === N ? ['Ja domines tots els colors. Molt ben fet!'] : ['Hola! Juguem amb els colors?', 'Tria un joc i el teu ritme.'];   // el repte del dia, retirat (ella ho va decidir)
    $('gtxt').textContent = msgs[Math.floor(Math.random() * msgs.length)];
    { let sd = []; try { sd = JSON.parse(localStorage.getItem((TEMA.K + 'sender'))) || []; } catch {}
      // sense frases (2-12-2026, ella): si falten els exercicis 1 i 2, l'esquirol ensenya les dues glans i una fletxa cap a Aprendre; si no, no diu res
      const need = !sd.includes(0) || !sd.includes(1);
      document.querySelector('.guide').hidden = !need || TEMA.nou;
      if (need) $('gtxt').innerHTML = `<a class="gnext" href="${TEMA.u('colors-apren.html')}" aria-label="Primer, Aprendre 1 i 2">${[0, 1].map(k => `<span class="gg${sd.includes(k) ? ' on' : ''}">${sd.includes(k) ? STAR_ON : STAR_OFF}<b>${k + 1}</b></span>`).join('')}<span class="garr">➜</span><strong>Aprendre</strong></a>`; }   // consell (no obliga): primer, el cofre i Mira i escolta
    const CATS = ['Contrarellotge', 'Paraules', 'Memòria', 'Arcade', 'Ciència dels colors', 'Per a dos'];
    const catOf = g => g.cat || ({bombolles:'Arcade', memory:'Memòria'})[g.id] || 'Contrarellotge';
    let d0 = 0;
    $('cards').innerHTML = GAMES.map((g, i) => [g, i]).sort((x, y) => (x[0].id === 'duel' ? 99 : NUM[x[0].id]) - (y[0].id === 'duel' ? 99 : NUM[y[0].id])).map(([g, i]) => {   // sense temes: barrejats, per número; el Duel, al final const b = store.get(recKey(g, lvNow(g))), gl = g.levels ? Object.assign(Object.create(g), g.levels[lvNow(g)]) : g, s = b === null ? 0 : starsFor(gl, b);
      const fet = ls.get('fets', []).includes(g.id);
      return `<button class="card" type="button" data-i="${i}" aria-label="${g.name}${fet ? ' (fet)' : ''}" style="--gc:${g.c};--gt:${g.t || '#fff'};--d:${(d0++) * .05}s"><span class="ball">${blob(g.ico, 'blob', true)}${SHOWNUM ? `<b class="num">${NUM[g.id]}</b>` : ''}</span>${TEMA.nou ? QPUNTS.rodones(TEMA.id) ? `<b class="fet chk${fet ? ' on' : ''}">${!fet ? QPUNTS.RODO : QPUNTS.tipus(TEMA.id, g.id) === 'estel' ? premiSvg(true) : ESP.COIN}</b>${QPUNTS.monJoc(TEMA.id, g.id)}` /* v534; v541: + monedes */ : (fet ? `<b class="fet on chk">${ESP.CHECK}</b>` : `<b class="fet chk"><svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="44" fill="#fff" stroke="#9aa39a" stroke-width="7"/></svg></b>`)   /* 15-12-2026 (ella): cercle buit si no està fet, com a les carpetes */ : `<b class="fet${fet ? ' on' : ''}">${fet ? STAR_ON : STAR_OFF}</b>`}<span><strong>${g.name}</strong></span></button>`; }).join('');
  }
  function album() {
    const have = owned(), stars = glans();
    $('agrid').innerHTML = STICKERS.map(([e, n], i) => i < have ? `<div class="st"><b>${e}</b>${n}</div>` : `<div class="st locked"><b>${e}</b>?</div>`).join('');
    $('anext').textContent = have < STICKERS.length ? `Et falten ${PER - stars % PER} 🌰 per al cromo següent` : 'Has completat l\u2019àlbum! 🎉';
    $('album').hidden = false;
  }
  $('sAlbum').addEventListener('click', album); $('sStars').addEventListener('click', album); $('aclose').addEventListener('click', () => { $('album').hidden = true; });
  $('daily').addEventListener('click', () => start(dailyGame(), true));
  $('cards').addEventListener('click', e => { const c = e.target.closest('.card'); if (c) start(+c.dataset.i); });
  hud();
  /* v535 (28-12-2026, ella: «quadrats grisos a nivell fàcil, mitjà i difícil»): UN PREMI PER NIVELL (a la clariana). El joc dona el seu premi (estel, pedra o moneda) la 1a vegada que s'acaba, al nivell que sigui; els ALTRES NIVELLS, una moneda; repetir un nivell, una altra moneda (amb el número).
     `lv-fets` = {joc: {p: nivell del 1r premi, n: [vegades per nivell]}}. Els jocs fets abans de la v535: es miren els rècords desats de cada nivell. */
  const lvFets = g => { const M = ls.get('lv-fets', {}); if (M[g.id]) return M[g.id]; const R = {p: -1, n: [0, 0, 0]}; if (!ls.get('fets', []).includes(g.id)) return R;
    (g.levels || []).forEach((L, k) => { if (ls.get('last-' + recKey(Object.assign({}, g, L), k), null) !== null || ls.get('last-' + g.id + '-' + k + '-ct', null) !== null) { R.n[k] = 1; if (R.p < 0) R.p = k; } }); if (R.p < 0) { R.p = 0; R.n[0] = 1; } return R; };
  const lvApunta = g => { if (g.lv === undefined) return; const F = lvFets(GAMES[g.idx]); if (F.p < 0) F.p = g.lv; F.n[g.lv] = (F.n[g.lv] || 0) + 1; const M = ls.get('lv-fets', {}); M[g.id] = F; ls.set('lv-fets', M); };
  const lvPremi = (g, k) => { return ''; /* v541 (ella): ELS NIVELLS, SEMPRE NETS; les monedes van a la carpeta del joc (QPUNTS.monJoc). El que segueix, guardat */ if (!QPUNTS.rodones(TEMA.id)) return ''; const F = lvFets(g), t = F.n[k] || 0, est = F.p === k && QPUNTS.tipus(TEMA.id, g.id) === 'estel', m = t - (est ? 1 : 0);
    return !t ? '' : `<span class="lvp">${(est ? premiSvg(true) : '') + (m > 0 ? ESP.COIN + (m > 1 ? `<b>${m}</b>` : '') : '')}</span>`; };   /* v537 (ella: «B»): nivell no fet = net, sense quadrat gris; cadascú fa el joc al nivell que vol */
  function pickLevel(i, daily) {
    const g = GAMES[i]; window.QGID = g.id; let sel = lvNow(g); const NM = g.kind === 'pensar' || g.id === 'duel' ? LVP : LVN;   /* 15-12-2026 (ella): el Duel, Fàcil/Mitjà/Difícil */
    document.body.style.setProperty('--gc', g.c); document.body.style.setProperty('--gt', g.t || '#fff');
    $('album').hidden = true;
    const paint = () => { $('lvls').innerHTML = g.levels.map((L, k) => `<button type="button" class="lv" data-l="${k}"><b>${LVI[k]}</b><span><strong>${NM[k]}</strong></span>${lvPremi(g, k)}<i></i></button>`).join(''); };   /* 25-12-2026 (ella, «Sí Cc», v469): CAP NIVELL MARCAT; tocar el nivell = Som-hi! Abans: class lv on + ✓ al triat i botó #lgo */
    paint();
    $('lvls').onclick = e => { const b = e.target.closest('.lv'); if (b) { sel = +b.dataset.l; ls.set(lvKey(g), sel); $('lvl').hidden = true; start(i, daily, sel); } };   /* v469: abans només el marcava (paint) */
    $('lgo').onclick = () => { ls.set(lvKey(g), sel); $('lvl').hidden = true; start(i, daily, sel); };
    $('lvl').hidden = false;
  }
  function start(i, daily = false, lv) {
    clearConfetti();
    if (!mateixa) { llavor = 1 + Math.floor(Math.random() * 2147483000); FOTO = [arr('ok'), arr('ko')]; } mateixa = false; dau = llavor; prevN = -1;   /* v508 */
    if (window.TEMA_REGEN && lv !== undefined) { { const mr = Math.random; Math.random = atzar; try { TEMA_REGEN(); } finally { Math.random = mr; } } COLORS.forEach((k, j) => { W[j] = k.w; WS[j] = k.w.replace(/^(el|la|els|les) |^l[’']/, ''); }); }   // professions: cada partida, masculí o femení a l'atzar
    if (GAMES[i].levels && lv === undefined) return pickLevel(i, daily);
    G = lv === undefined ? GAMES[i] : Object.assign(Object.create(GAMES[i]), GAMES[i].levels[lv], {lv}); G.idx = i; window.QGID = GAMES[i].id; window.QLV = lv; { /* 15-12-2026 (ella): TOT CONTRARELLOTGE als nivells Mitjà i Ràpid (menys el Duel): temps per a tota la partida, segons i últims 5 s trepidants */
      const CT = {bombolles: [20, 15] /* 16-12-2026 (ella, 3a): Mitjà 20 s, Ràpid 15 s (abans 25/20). 10 bombolles; provat amb un robot a Colors-10: reacció 1,3 s → 14 s, 1,8 s → 20 s, 2,3 s → 25-35 s */, memory: [30, 60], parelles: [15, 12] /* Mitjà 15 s, Difícil 12 s (ella, 15-12-2026) */, falta: [45, 35], simon: [60, 50], intrus: [40, 30] /* 10 rondes (ella, 15-12-2026: Mitjà 40 s, Difícil 30 s) */, serie: [40, 30]};
      if (G.lv >= 1 && CT[G.id]) { G.time = CT[G.id][G.lv - 1]; G.gt = true; G.calm = false; G.lower = false; G.count = true; G.trep = true; }
      if (G.lv >= 1 && G.id === 'sopa') G.trep = true; } document.body.classList.toggle('lv0', G.lv === 0);   /* 15-12-2026 (ella): al Tranquil/Fàcil, sense comptadors damunt del joc */ cancelAnimationFrame(raf); $('album').hidden = true; $('gscore').hidden = false; $('tsec').hidden = true;
    document.body.style.setProperty('--gc', G.c); document.body.style.setProperty('--gt', G.t || '#fff');
    $('menu').hidden = true; $('game').hidden = false; $('res').hidden = true;
    $('gname').textContent = G.name; $('slabel').textContent = 'punts'; setScore(0);
    $('tbar').style.transform = 'scaleX(1)'; $('gh').classList.remove('low'); document.querySelector('#gh .bar').style.visibility = G.calm ? 'hidden' : '';   // jocs de pensar: sense barra de temps
    arena.className = 'arena'; arena.innerHTML = ''; arena.style.touchAction = ''; arena.onpointerdown = arena.onpointermove = null;
    st = {score: 0, streak: 0, lock: true, end: false, daily};
    tone([1], 'sine', .01, .001);           // unlock audio on the tap
    // Tots els jocs: compte enrere segons el ritme (Fàcil 5-4-3-2-1, Mitjà 4-3-2-1, Difícil 3-2-1), un número per segon com un rellotge de veritat
    // botó comú «Torna a començar»: no a tots ni falta (en tenen un de propi), ni al duel (dos jugadors), ni a pluja (el dit hi passa per moure la cistella)
    const TC = G.lv !== undefined, gap = TC ? 1000 : 650;
    let k = TC ? (G.lv ? 3 : 4) : 3;   /* 24-12-2026 (ella): UNIFICAT a tota l'app: Fàcil 4, Mitjà i Difícil 3 (abans G.cd || (TC ? 5 - G.lv : 3): 5/4/3, i la Sopa de lletres 5) */   /* cd: compte enrere propi (Sopa Mitjà i Difícil: 5) */ const cn = $('countn'); $('count').hidden = false; $('grst').hidden = true;
    let frase = G.how || ''; $('counthow').textContent = frase;   // què s'ha de fer, escrit i dit per la veu
    { const cr = $('countrec'), rb = !G.duel && G.lv === 1 ? store.get(recKey(G, G.lv)) : null; cr.hidden = rb === null;
      if (rb !== null) cr.textContent = `🏆 El teu rècord: ${G.lower ? dec(rb) : rb}${G.Q ? ' de ' + G.Q : ''}`;
      /* 15-12-2026 (ella): a TOTS els jocs amb temps (Mitjà i Ràpid), al 3-2-1: «Tens N segons per…» (abans només al Ràpid i sense l'objectiu) */
      const secs = G.duel ? 0 : G.time || (G.id === 'sopa' && !G.calm ? G.T : 0);
      if (G.lv >= 1 && secs) { const GOAL = {flor: 'per trobar 10 flors', quin: `per encertar ${Math.min(10, N)} ${TEMA.unit || 'paraules'}`, memory: 'per fer totes les parelles', parelles: 'per fer totes les parelles', lletres: `per escriure ${Math.min(G.nw || 5, N)} paraules`, tots: (u => `per trobar ${/^(paraules|lletres|estacions|peces|professions)$/.test(u) ? 'totes les' : 'tots els'} ${u}`)(TEMA.unit || 'paraules'), falta: 'per fer 5 rondes', intrus: `per fer ${G.Q || 5} rondes`, serie: 'per fer 5 rondes', sopa: 'per trobar-les totes', simon: 'per fer la sèrie més llarga', bombolles: 'per tocar 10 bombolles'};
        let ph = `Tens ${secs} segons ${GOAL[G.id] || ''}`.trim();
        if (G.id === 'memory' || G.id === 'parelles') { const mh = (GAMES.find(g => g.id === 'memory') || {}).how || '', m = /:\s*(.+?)\.?$/.exec(mh); if (m) ph += ', ' + m[1].replace(' i el seu ', ' amb el seu '); }   // «…, el color amb el seu nom»
        /* 15-12-2026 (ella, opció a): al Mitjà i al Ràpid NOMÉS aquesta frase, gran, al lloc de la instrucció, i la veu la diu */
        $('counthow').textContent = frase = ph + '.'; cr.hidden = true; } }   // Fàcil i Mitjà: el rècord; Difícil: avís del temps
    const meu = st;
    const step = () => {
      if (G === null || st !== meu) return;
      cn.style.visibility = ''; cn.className = ''; void cn.offsetWidth;
      if (k > 0) { cn.textContent = k; sTick(); k--; T(step, gap); }
      else { /* 25-12-2026 (ella, v468): sense la paraula «Som-hi!» al final, el joc comença de seguida. Abans: cn.textContent = 'Som-hi!'; cn.className = 'go'; i 700 ms */ $('countrec').hidden = true; sGo(); setTimeout(() => { $('count').hidden = true; $('grst').hidden = !!(G.duel || G.id === 'tots' || G.id === 'falta' || G.id === 'pluja'); go(); }, 0); }
    };
    /* v486 (ella): la frase, escrita i dita, es queda quieta; els números surten a sota quan la veu acaba (abans, alhora) */
    if (frase) { cn.textContent = k; cn.className = ''; cn.style.visibility = 'hidden'; QLLEGIR(frase, () => setTimeout(step, 650) /* v508 (ella): un segon de pausa abans dels números, com a Seguim jugant */, 1); } else step();
  }
  function go() {
    st.lock = false; st.t0 = last = performance.now(); st.left = G.time; $('gh').classList.remove('trep', 'last');
    if (G.start) G.start(); if (G.next) G.next();
    raf = requestAnimationFrame(loop);
  }
  function loop(now) {
    if (st.end) return;
    const dt = Math.min(.1, (now - last) / 1000); last = now;
    if (G.time) {
      const before = Math.ceil(st.left); st.left -= dt;
      if (Math.ceil(st.left) < before && before <= 5 && st.left > 0) sTick();
      else if (G.trep && st.left > 0 && st.left <= 3 && Math.ceil(st.left * 2) < Math.ceil((st.left + dt) * 2)) sTick();   // 15-12-2026 (ella): últims 3 s, tic-tac el doble de ràpid
      if (G.trep) { $('gh').classList.add('trep'); $('gh').classList.toggle('last', st.left <= 1.5); }
      $('tbar').style.transform = `scaleX(${Math.max(0, st.left / G.time)})`;
      $('gh').classList.toggle('low', st.left <= 5);
      if (st.left <= 0) return finish();
    } else if (!G.count) setScore(dec(G.value()));
    if (G.frame) G.frame(dt);
    if (G.gt && !st.end) { $('tbar').style.transform = `scaleX(${Math.max(0, st.left / G.time)})`; $('gh').classList.toggle('low', st.left <= 5); $('tsec').hidden = false; $('tsec').textContent = Math.max(0, Math.ceil(st.left)); }   // contrarellotge de tota la partida (15-12-2026)
    if (!st.end) raf = requestAnimationFrame(loop);
  }
  function finish() {
    if (st.end) return; st.end = true; cancelAnimationFrame(raf); $('gh').classList.remove('low', 'trep', 'last');
    // 23-12-2026 (ella, a): dues monedes de TEMES DIFERENTS també fan un premi al cel de casa; si aquest joc completa un premi nou (fins al 10è de l'apartat) i el tema no fa la seva pròpia cerimònia, viatge sol a casa
    const SECJ = TEMA.sec || 'Vocabulari', prem = () => { try { return Math.floor((QPUNTS.sec()[SECJ] || 0) / 100); } catch { return 0; } }, p0 = prem();
    /* v508 (ella, 27-12-2026): si aquest joc ja no dona moneda (ja fet, o el tema ja té el seu premi), tornar-hi = «+1»: a la pantalla final, a l'arbre del tema i a «El meu progrés» (no omple casa ni fa viatge). `quebiroc-mes` = {'<tema>|<nivell>': vegades} */
    // v527 (ella, «Cc»): PREMI = la 1a vegada que s'acaba un dels 2 jocs del tema; tot el que és de més (repetir, «Més jocs», Duel) = MONEDA «+1»
    const nouP = QPUNTS.parella(TEMA.id).includes(G.id) && !ls.get('fets', []).includes(G.id), mesU = !nouP; if (nouP) QPUNTS.desaParella(TEMA.id);
    const mesFes = ok => { let nm = 1; /* v533 (ella): el número puja: +1, +2… = les monedes del tema, com a «JUGAR» de l'arbre */ if (ok) try { const M = JSON.parse(localStorage.getItem('quebiroc-mes')) || {}, k = TEMA.id + '|' + ((window.NIV && NIV.n()) || 1) /* v524: el lloc on ets (abans, el nivell del tema) */; M[k] = (M[k] || 0) + 1; localStorage.setItem('quebiroc-mes', JSON.stringify(M)); nm = Object.keys(M).reduce((a, x) => a + (x.split('|')[0] === TEMA.id ? M[x] : 0), 0); } catch {}
      { const e = $('rmes'); if (e) { e.hidden = !ok || NIV.pres; try { e.innerHTML = ESP.COIN; /* v541 (ella): la moneda sola, sense «+N» */ if (ok && !NIV.pres) setTimeout(() => ESP.ding(), 700); } catch {} } } };   /* si aquesta partida ja dona moneda (misOk), no hi ha +1 */
    lvApunta(G);   /* v535: abans d'apuntar el joc a «fets» */
    { const f = ls.get('fets', []); if (!f.includes(G.id)) { f.push(G.id); ls.set('fets', f); } }   // estrella de «fet»: es queda encesa
    { const p1 = prem(), arb = new URLSearchParams(location.search).get('s') === '1'; VIATGE = !nouP ? '' : p1 > p0 && p1 <= 10 ? 'paisatge.html?cel=1' : arb ? TEMA.u('colors-apren.html') : ''; MONP = nouP && QPUNTS.rodones(TEMA.id) && QPUNTS.tipus(TEMA.id, G.id) === 'moneda'; /* la suma QPUNTS.monedes(), dins de sec() */ }   /* v527; el viatge el fa glaPrize */
    if (G.duel) {
      sEnd(); vib([60, 40, 60]);
      // Duel: mateix model que la resta (esquirol a dalt que diu qui guanya, resultat gran, pluja daurada i so)
      $('rt').hidden = true; $('rstars').hidden = true; $('rsticker').hidden = true; $('rb').hidden = true;
      { const rg = document.querySelector('.rguide'); rg.classList.add('big'); $('rs').before(rg); }
      $('rgtxt').textContent = st.winner ? 'Guanya la persona A!' : 'Guanya la persona B!';
      $('rs').textContent = `${st.pts[1]} – ${st.pts[0]}`; $('rs').classList.remove('huge'); $('rs').hidden = false; $('ru').textContent = 'A – B'; $('ru').hidden = false;
      giveGla(1); if (typeof MISSIO !== 'undefined') MISSIO.mark('joc', {quiet: true}); glaPrize(nouP); mesFes(mesU);
      setTimeout(() => confetti(true), 600); setTimeout(() => { $('res').hidden = false; }, 350); return;
    }
    if (!$('tsec').hidden && st.left <= 0) $('tsec').textContent = '0';
    const v = G.lower ? G.value() : st.score, RK = recKey(G, G.lv), best = store.get(RK);
    const rec = best === null ? v > 0 || G.lower : (G.lower ? v < best : v > best);
    if (rec) store.set(RK, v);
    sEnd(); vib([60, 40, 60]);
    const D = G.unit === 'colors';   // «Tots els colors» Ràpid: compte enrere, compta colors (frases pròpies)
    const zero = !G.lower && v === 0;   // si no ha encertat res: ànims i cap número
    ls.set('last-' + RK, v);
    // estrelles, repte del dia i glans: es continuen comptant per dins, però ja no surten a la pantalla final
    const s = Math.max(starsFor(G, v), st.tried || G.lower ? 1 : 0); let earned = s ? 1 : 0;
    if (st.daily && s && ls.get('daily', '') !== dayKey()) {
      ls.set('daily', dayKey()); earned += 2;
      const sk = ls.get('streak', {n: 0, last: ''}); ls.set('streak', {n: sk.last === yesterday() ? sk.n + 1 : sk.last === dayKey() ? sk.n : 1, last: dayKey()});
    }
    ls.set('stars', ls.get('stars', 0) + s); if (earned) giveGla(earned);
    const misOk = typeof MISSIO !== 'undefined' && MISSIO.mark('joc', {quiet: true});   // 2-12-2026: el joc acabat ja compta com a «fet» (abans, amb 0 punts el joc s'apuntava però la gla no avisava ni sortia el botó de l'estel)
    mesFes(mesU);
    // MODEL DE PANTALLA FINAL (igual a tots els jocs): sense títol, ni estrelles, ni glans; l'esquirol a dalt al mig diu la frase; a sota, el número ben gran
    $('rt').hidden = true; $('rstars').hidden = true; $('rsticker').hidden = true;
    { const rg = document.querySelector('.rguide'); rg.classList.add('big'); $('rs').before(rg); }
    const fmt = x => G.lower ? dec(x) : x;
    $('rs').textContent = fmt(v); $('rs').classList.toggle('huge', !D);
    $('ru').textContent = G.Q ? `de ${G.Q}` : '';
    let txt, party;
    if (D) { txt = v >= st.total ? 'Fantàstic! Ho has aconseguit!' : v <= Math.round(st.total / 4) ? 'Ànims! Estàs millorant!' : v <= Math.round(st.total * .65) ? 'Bé!' : 'Molt bé!'; party = v >= st.total;
      $('rs').hidden = v <= 5; $('ru').hidden = true; $('rb').hidden = true;
      { const n10 = st.total ? Math.round(v / st.total * 10) : 0;   /* v550: la frase va amb el número que es veu */   /* 15-12-2026 (ella): Tots Mitjà i Ràpid, també SOBRE 10 (20 de 20 = 10, «Excel·lent! Felicitats!») */
        txt = n10 >= 9 ? 'Excel·lent! Felicitats!' : n10 >= 8 ? 'Molt bé! Felicitats!' : n10 >= 7 ? 'Molt bé! Segueix així!' : n10 >= 5 ? 'Bé! Segueix així!' : 'Ànims! Estàs millorant!';
        party = n10 >= 9; $('rs').textContent = Math.round(n10); $('rs').hidden = v === 0; $('rs').classList.add('huge'); } }
    else { // la primera vegada, vagi com vagi: «Fantàstic! Molt bé!» i festa; després, festa només si millora el seu rècord
      txt = zero ? 'Ànims! Estàs millorant!' : best === null ? 'Fantàstic! Molt bé!' : rec ? 'Fantàstic! Nou rècord!' : 'Molt bé!'; party = !zero && rec;
      $('rs').hidden = zero; $('ru').hidden = zero || !G.Q;
      $('rb').hidden = !(rec && best !== null); if (best !== null) $('rb').textContent = `Rècord anterior: ${fmt(best)}${G.Q ? ' de ' + G.Q : ''}`;
      // 15-12-2026 (ella): nivell FÀCIL/TRANQUIL dels jocs amb un màxim d'encerts (Mira i tria 10, jocs de rondes, Sopa): frase segons la nota sobre 10 i SEMPRE el número a sota
      const MX = G.lv === 0 && !G.lower ? (st.maxv || G.Q || 0) : 0;
      if (MX) { const n10 = Math.round(v / MX * 10);
        txt = n10 >= 9 ? 'Excel·lent! Felicitats!' : n10 >= 8 ? 'Molt bé! Felicitats!' : n10 >= 7 ? 'Molt bé! Segueix així!' : n10 >= 5 ? 'Bé! Segueix així!' : 'Ànims! Estàs millorant!';
        party = n10 >= 9; $('rs').hidden = zero /* v534: amb 0, cap número (norma d'ella); abans, al Tranquil sortia */; $('rs').textContent = Math.round(n10); $('ru').hidden = true; $('rb').hidden = true; }
      else if (!G.lower && !zero && (st.maxv || G.Q) && v >= (st.maxv || G.Q)) { txt = 'Excel·lent! Felicitats!'; party = true; $('rb').hidden = true; }
      { const M2 = G.lv >= 1 && !G.lower ? (st.maxv || G.Q || 0) : 0;   /* 15-12-2026 (ella): Mitjà i Ràpid, també SOBRE 10 (5 de 5 = 10) */
        if (M2 && !zero) { const q = Math.round(v / M2 * 10); txt = q >= 9 ? 'Excel·lent! Felicitats!' : q >= 8 ? 'Molt bé! Felicitats!' : q >= 7 ? 'Molt bé! Segueix així!' : q >= 5 ? 'Bé! Segueix així!' : 'Ànims! Estàs millorant!'; party = q >= 9; }   /* v550 (ella): les mateixes frases segons la nota a tots els nivells (abans, al Mitjà i al Ràpid, «Fantàstic! Molt bé!» o «Nou rècord!») */
        if (M2 && M2 !== 10) { $('rs').textContent = Math.round(v / M2 * 10); $('ru').hidden = true; if (best !== null) $('rb').textContent = `Rècord anterior: ${Math.round(best / M2 * 10)}`; } } }   /* 15-12-2026 (ella): Mitjà i Ràpid, tot bé (10 de 10, 5 de 5…) = «Excel·lent! Felicitats!» daurat, número daurat, pluja i so */   /* 15-12-2026 (ella): al Tranquil, TOT sobre 10 (un avi: «on és el 10???») */
    $('rgtxt').innerHTML = txt.replace('! ', '! <br>');   /* v550 (ella): sempre en dues ratlles */
    if (txt === 'Excel·lent! Felicitats!') $('rgtxt').innerHTML = '<span class="oro">Excel·lent!<br>Felicitats!</span>';   /* 15-12-2026 (ella): sempre en dues ratlles */ $('rs').classList.toggle('oro', txt === 'Excel·lent! Felicitats!');   /* 15-12-2026 (ella): lletres daurades */
    glaPrize(nouP);   // la missió, en una línia a part (ja no tapa la frase de l'esquirol)
    if (party) setTimeout(() => confetti(true), 600);   // pluja daurada dins del requadre + so de celebració
    setTimeout(() => { $('res').hidden = false; }, 350);
  }
  const direct = GAMES.findIndex(g => '#' + g.id === location.hash);
  // Tocar fora del requadre de «Tria el teu ritme» torna a la llista de jocs (sense botó extra)
  $('lvl').addEventListener('click', e => { if (e.target === $('lvl')) { $('lvl').hidden = true; $('menu').hidden = false; } });
  const toMenu = () => { clearConfetti(); $('grst').hidden = true; $('lvl').hidden = true; if (st) st.end = true; cancelAnimationFrame(raf); G = null; $('count').hidden = true; $('res').hidden = true; $('game').hidden = true; $('menu').hidden = false; hud(); scrollTo(0, 0); };
  arena.addEventListener('click', e => { if (st && st.frz) return; const m = e.target.closest('.mcard'); if (m && st && !st.end && G && G.flip) { G.flip(m); return; } const b = e.target.closest('.opt, .sl'); if (!b || !st || st.lock || st.end || !G || !G.tap) return; G.tap(b); });
  $('again').addEventListener('click', () => start(G.idx, false, G.lv));
  $('grst').addEventListener('click', () => { if (!st || !G) return; st.end = true; mateixa = true; cancelAnimationFrame(raf); start(G.idx, false, G.lv); });   // «Torna a començar» durant el joc
  $('tomenu').addEventListener('click', toMenu);
  $('quit').addEventListener('click', toMenu);
  // des del sender (?s=1, prova a Colors, 8-12-2026): la fletxa i el botó final tornen al sender
  const fromS = direct >= 0 && new URLSearchParams(location.search).get('s') === '1';
  if (fromS) { const back = () => { location.href = TEMA.u('colors-apren.html'); };
    ['quit', 'tomenu'].forEach(k => { const b = $(k), c = b.cloneNode(true); b.replaceWith(c); c.addEventListener('click', back); });
    $('lvl').addEventListener('click', e => { if (e.target === $('lvl')) back(); }); }
  // 16-12-2026 (ella, opció a): en tornar de «Repassa» (el cofre), es torna a veure la PANTALLA FINAL tal com era (sense pluja ni so)
  // 16-12-2026 (ella): foto esquemàtica, petita, de la pantalla de l'arbre (capçalera verda, tronc i copa, Aprendre a dalt, Jugar a sota)
  const MINIARBRE = '<svg class="miniarbre" viewBox="0 0 64 76" aria-label="l\'arbre del tema" role="img"><rect x="1" y="1" width="62" height="74" rx="7" fill="#fff5e6" stroke="#8a6a4a" stroke-width="2"/><path d="M1 8a7 7 0 0 1 7-7h48a7 7 0 0 1 7 7v6H1z" fill="#2f9e44"/><rect x="1" y="18" width="8" height="56" fill="#8a5a2b"/><circle cx="5" cy="21" r="9" fill="#3f9b3a"/><path d="M9 37h52M9 73h52" stroke="#8a5a2b" stroke-width="3" stroke-linecap="round"/><rect x="13" y="20" width="14" height="14" rx="3" fill="#fff" stroke="#2f9e44" stroke-width="2"/><rect x="16" y="25" width="8" height="6" rx="1.5" fill="#a8652c"/><rect x="30" y="20" width="29" height="14" rx="3" fill="#fff" stroke="#2f9e44" stroke-width="2"/><rect x="13" y="41" width="46" height="8" rx="3" fill="#ffe9d6" stroke="#ff7b3a" stroke-width="2"/><rect x="13" y="52" width="46" height="8" rx="3" fill="#ffe9d6" stroke="#ff7b3a" stroke-width="2"/><rect x="13" y="63" width="46" height="7" rx="3" fill="#fff" stroke="#ff7b3a" stroke-width="2"/></svg>';
  const REPAS = i => { let R = null; try { R = JSON.parse(sessionStorage.getItem('quebiroc-repassa') || 'null'); sessionStorage.removeItem('quebiroc-repassa'); } catch {}
    if (!R || R.id !== GAMES[i].id || R.t !== location.search) return false;
    const g = GAMES[i]; G = R.lv === undefined || R.lv === null ? g : Object.assign(Object.create(g), g.levels[R.lv], {lv: R.lv}); G.idx = i; window.QGID = g.id; window.QLV = G.lv;
    document.body.style.setProperty('--gc', g.c); document.body.style.setProperty('--gt', g.t || '#fff');
    const box = $('res').querySelector('.box'); box.innerHTML = R.html; box.querySelectorAll('canvas').forEach(c => c.remove());
    $('again').addEventListener('click', () => start(G.idx, false, G.lv));
    $('tomenu').addEventListener('click', fromS ? () => { location.href = TEMA.u('colors-apren.html'); } : toMenu);
    $('game').hidden = true; $('res').hidden = false; return true; };
  if (direct >= 0) { $('menu').hidden = true; if (fromS && !NIV.pres) $('tomenu').innerHTML = '<span>Torna a</span>' + MINIARBRE; else $('tomenu').textContent = 'Altres jocs';   /* 16-12-2026 (ella): «Torna al camí» → «Torna a» + foto esquemàtica de l'arbre */ if (!REPAS(direct)) start(direct); }
  addEventListener('visibilitychange', () => { if (document.hidden && st && !st.end && G) toMenu(); });
}
