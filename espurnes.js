// Espurnes i estrelles comunes (2-12-2026): la cerimònia quan s'aconsegueix una estrella.
// Glans de la missió → espurnes → estrella del tema a Vocabulari → espurnes daurades → estrella al paisatge («Les teves estrelles»).
const PRES = !!(window.NIV && NIV.pres);   /* v545: al prestatge, tots els premis són un tic verd i «per fer» és un cercle gris */
let ESTRELLA = {on: "<svg viewBox=\"0 0 100 100\" aria-hidden=\"true\"><path d=\"M50.0 9.0L61.2 37.6L91.8 39.4L68.1 58.9L75.9 88.6L50.0 72.0L24.1 88.6L31.9 58.9L8.2 39.4L38.8 37.6Z\" fill=\"none\" stroke=\"#7a4a00\" stroke-width=\"13\" stroke-linejoin=\"round\"/><path d=\"M50.0 9.0L61.2 37.6L91.8 39.4L68.1 58.9L75.9 88.6L50.0 72.0L24.1 88.6L31.9 58.9L8.2 39.4L38.8 37.6Z\" fill=\"none\" stroke=\"#fff\" stroke-width=\"10\" stroke-linejoin=\"round\"/><path d=\"M50 53L50.0 9.0L61.2 37.6Z\" fill=\"#ffd84a\"/><path d=\"M50 53L61.2 37.6L91.8 39.4Z\" fill=\"#ffe680\"/><path d=\"M50 53L91.8 39.4L68.1 58.9Z\" fill=\"#ffd84a\"/><path d=\"M50 53L68.1 58.9L75.9 88.6Z\" fill=\"#d9970c\"/><path d=\"M50 53L75.9 88.6L50.0 72.0Z\" fill=\"#c98508\"/><path d=\"M50 53L50.0 72.0L24.1 88.6Z\" fill=\"#d9970c\"/><path d=\"M50 53L24.1 88.6L31.9 58.9Z\" fill=\"#c98508\"/><path d=\"M50 53L31.9 58.9L8.2 39.4Z\" fill=\"#d9970c\"/><path d=\"M50 53L8.2 39.4L38.8 37.6Z\" fill=\"#ffd84a\"/><path d=\"M50 53L38.8 37.6L50.0 9.0Z\" fill=\"#ffe680\"/><path d=\"M82 14l2 5.5 5.5 2-5.5 2-2 5.5-2-5.5-5.5-2 5.5-2z\" fill=\"#fff\"/></svg>", off: "<svg viewBox=\"0 0 100 100\" aria-hidden=\"true\"><path d=\"M50.0 9.0L61.2 37.6L91.8 39.4L68.1 58.9L75.9 88.6L50.0 72.0L24.1 88.6L31.9 58.9L8.2 39.4L38.8 37.6Z\" fill=\"none\" stroke=\"#9aa39d\" stroke-width=\"13\" stroke-linejoin=\"round\"/><path d=\"M50.0 9.0L61.2 37.6L91.8 39.4L68.1 58.9L75.9 88.6L50.0 72.0L24.1 88.6L31.9 58.9L8.2 39.4L38.8 37.6Z\" fill=\"#dfe3e0\" stroke=\"#fff\" stroke-width=\"10\" stroke-linejoin=\"round\"/><path d=\"M50.0 9.0L61.2 37.6L91.8 39.4L68.1 58.9L75.9 88.6L50.0 72.0L24.1 88.6L31.9 58.9L8.2 39.4L38.8 37.6Z\" fill=\"#dfe3e0\"/></svg>"};
const ESP = (() => {
  let cv = null, ctx = null, parts = [], raf = 0;
  const ensure = () => { if (cv) return; cv = document.createElement('canvas'); cv.id = 'espurnes';
    cv.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:9999';
    document.body.appendChild(cv); ctx = cv.getContext('2d'); };
  const size = () => { const d = devicePixelRatio || 1; cv.width = innerWidth * d; cv.height = innerHeight * d; ctx.setTransform(d, 0, 0, d, 0, 0); };
  const loop = t => { ctx.clearRect(0, 0, innerWidth, innerHeight); const now = performance.now();
    parts = parts.filter(p => now < p.t0 + p.ms + 500);
    for (const p of parts) { const k = Math.min(1, Math.max(0, (now - p.t0) / p.ms)), e = k < .5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2;
      if (now < p.t0) continue;
      const x = (1 - e) ** 2 * p.a.x + 2 * (1 - e) * e * p.c.x + e * e * p.b.x, y = (1 - e) ** 2 * p.a.y + 2 * (1 - e) * e * p.c.y + e * e * p.b.y;
      const fade = k >= 1 ? Math.max(0, 1 - (now - p.t0 - p.ms) / 500) : 1;
      p.trail.push([x, y]); if (p.trail.length > 9) p.trail.shift();
      p.trail.forEach(([tx, ty], j) => { ctx.globalAlpha = fade * (j + 1) / p.trail.length * .55; ctx.fillStyle = p.col; ctx.beginPath(); ctx.arc(tx, ty, p.r * (j + 1) / p.trail.length, 0, 7); ctx.fill(); });
      ctx.globalAlpha = fade; ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x, y, p.r * .6, 0, 7); ctx.fill(); }
    ctx.globalAlpha = 1; raf = parts.length ? requestAnimationFrame(loop) : 0; if (!raf) ctx.clearRect(0, 0, innerWidth, innerHeight); };
  // Envia n espurnes del punt a al punt b (coordenades de pantalla). Torna una promesa que s'acaba quan arriben.
  const fly = (a, b, {n = 22, ms = 1300, col = '#ffd65a', spread = 26} = {}) => { ensure(); size(); const t = performance.now();
    for (let i = 0; i < n; i++) { const dl = Math.random() * 380, mx = (a.x + b.x) / 2 + (Math.random() - .5) * 220, my = Math.min(a.y, b.y) - 60 - Math.random() * 120;
      parts.push({a: {x: a.x + (Math.random() - .5) * spread, y: a.y + (Math.random() - .5) * spread}, b, c: {x: mx, y: my}, t0: t + dl, ms: ms * (.8 + Math.random() * .4), r: 3 + Math.random() * 3, col, trail: []}); }
    if (!raf) raf = requestAnimationFrame(loop);
    return new Promise(res => setTimeout(res, ms * 1.2 + 380)); };
  // Esclat d'espurnes al voltant d'un punt
  const burst = (p, {n = 26, col = '#ffd65a', r = 90, ms = 900} = {}) => { ensure(); size(); const t = performance.now();
    for (let i = 0; i < n; i++) { const an = Math.random() * 6.28, d = r * (.5 + Math.random() * .6), b = {x: p.x + Math.cos(an) * d, y: p.y + Math.sin(an) * d};
      parts.push({a: p, b, c: {x: (p.x + b.x) / 2, y: (p.y + b.y) / 2 - 20}, t0: t, ms: ms * (.7 + Math.random() * .5), r: 2.5 + Math.random() * 2.5, col, trail: []}); }
    if (!raf) raf = requestAnimationFrame(loop); };
  const centre = el => { const r = el.getBoundingClientRect(); return {x: r.left + r.width / 2, y: r.top + r.height / 2}; };
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Premi d'una parada del sender (2-12-2026, ella): la gla apareix de petit a gran al mig, amb espurnes, i vola cap a la fletxa de tornar; després es va a href
  // 8-12-2026 (ella): «Ja no posis glans a Colors» → moneda daurada «25» (punts nous) o ✓ (repassar)
  const NOGLA = () => typeof TEMA !== 'undefined' && TEMA.nou;
  /* v533: cada moneda porta el SEU daurat (id propi). Abans, totes compartien l'id «cg25» i, si la primera de la pàgina era en una part amagada, les altres perdien el daurat i es veien marrons */ let nCoin = 0; const coin = () => PRES ? NIV.TIC : COIN.replace(/cg25/g, 'cg25-' + (++nCoin));
  const COIN = '<svg viewBox="0 0 100 100" aria-hidden="true"><defs><radialGradient id="cg25" cx="35%" cy="30%"><stop offset="0" stop-color="#fff3b0"/><stop offset=".45" stop-color="#ffd84a"/><stop offset="1" stop-color="#e0a114"/></radialGradient></defs><circle cx="50" cy="50" r="44" fill="url(#cg25)" stroke="#b87a06" stroke-width="6"/><circle cx="50" cy="50" r="34" fill="none" stroke="#8a5200" stroke-width="3" opacity=".55"/><path d="M50 76V64M50 66C42 68 37 63 40 57C33 56 32 48 38 45C34 39 39 32 45 34C46 27 54 27 55 34C61 32 66 39 62 45C68 48 67 56 60 57C63 63 58 68 50 66Z" fill="#c98a12" stroke="#8a5200" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';   // 15-12-2026 (ella): 50 punts per joc (abans 25)   /* v527: sense el 50; moneda = partida extra */
  const CHECK = '<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="44" fill="#2f9e44" stroke="#1d6b2d" stroke-width="6"/><path d="M29 52l14 14 28-30" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const prize = (svg, href, target, opt = {}) => {
    // VIATGE CURT (9-12-2026, ella, opció a): la moneda de 25 surt al mig amb el so (~1 s), NO vola enlloc, la pantalla s'esvaeix i es torna al camí,
    // on les espurnes van alhora a la xapa del pas i al comptador (colors-apren.html). Abans: arc fins al cofre/esquirol (guardat a sota, sense ús amb monedes).
    if (NOGLA() && window.APREN_TXT) { apren(window.APREN_TXT, window.TORNA || (typeof TEMA !== 'undefined' ? TEMA.u('colors-apren.html') : 'colors-apren.html'), window.APREN_ACT); return; }   /* 16-12-2026 (ella): final verd d'Aprendre */
    if (NOGLA()) { const k = document.createElement('div'); k.innerHTML = CHECK;   /* 15-12-2026 (ella): aprendre no dona punts: ✓ verd (abans la moneda) */
      k.style.cssText = 'position:fixed;z-index:9000;left:50%;top:44%;width:170px;height:170px;margin:-85px 0 0 -85px;pointer-events:none';
      k.firstElementChild.style.cssText = 'width:100%;height:100%;display:block'; document.body.appendChild(k);
      k.animate([{transform: 'scale(.05)', opacity: 0}, {transform: 'scale(1.2)', opacity: 1, offset: .6, filter: 'drop-shadow(0 0 30px rgba(255,214,90,1))'}, {transform: 'scale(1)', filter: 'drop-shadow(0 0 18px rgba(255,214,90,.9))'}], {duration: 700, easing: 'ease-out', fill: 'forwards'});
      setTimeout(() => { ding(); burst(centre(k), {n: 46, r: 150}); }, 300);
      setTimeout(() => { document.body.animate([{opacity: 1}, {opacity: 0}], {duration: 380, easing: 'ease-in', fill: 'forwards'}); setTimeout(() => { try { sessionStorage.setItem('quebiroc-fadein', '1'); } catch {} location.href = window.TORNA || (typeof TEMA !== 'undefined' ? TEMA.u('colors-apren.html') : 'colors-apren.html'); }, 400); }, 1150);
      return; }
    };   // (Neteja 15-12-2026: tret el viatge antic de la gla en arc; és a la branca abans-de-la-neteja)
  // Gla de «fet» (2-12-2026, ella): més petita que la de l'estel; apareix amb espurnes i es queda a la pantalla (tocar-la la treu). No viatja.
  const done = (svg, size = 120) => { if (NOGLA() && window.APREN_TXT) { apren(window.APREN_TXT, null, window.APREN_ACT); return; } if (NOGLA()) svg = CHECK; const g = document.createElement('div'); g.className = 'espgla'; g.innerHTML = svg;
    g.style.cssText = `position:fixed;z-index:9000;left:50%;top:42%;width:${size}px;height:${size}px;margin:${-size / 2}px 0 0 ${-size / 2}px;filter:drop-shadow(0 0 16px rgba(255,214,90,.9));cursor:pointer`;
    g.firstElementChild.style.cssText = 'width:100%;height:100%;display:block'; document.body.appendChild(g);
    g.animate([{transform: 'scale(.05)', opacity: 0}, {transform: 'scale(1.15)', opacity: 1, offset: .7}, {transform: 'scale(1)'}], {duration: 1000, easing: 'ease-out', fill: 'forwards'});
    setTimeout(() => burst(centre(g), {n: 30, r: 100}), 650);
    g.addEventListener('click', () => g.remove());
    // LA FLETXA CRIDA (3-12-2026, ella, opció a): després de la gla de «fet», la fletxa d'enrere fa uns saltets i brilla («per aquí»); ho repeteix un cop
    const bk = [...document.querySelectorAll('.back')].find(b => b.getBoundingClientRect().width > 0);
    const call = () => { if (!bk) return; bk.animate([{transform: 'translateY(0) scale(1)', boxShadow: '0 0 0 0 rgba(255,214,90,0)'}, {transform: 'translateY(-9px) scale(1.12)', boxShadow: '0 0 0 8px rgba(255,214,90,.55)', offset: .18}, {transform: 'translateY(0) scale(1)', offset: .36},
      {transform: 'translateY(-7px) scale(1.08)', boxShadow: '0 0 0 6px rgba(255,214,90,.45)', offset: .54}, {transform: 'translateY(0) scale(1)', offset: .72}, {transform: 'translateY(-4px) scale(1.04)', offset: .86}, {transform: 'translateY(0) scale(1)', boxShadow: '0 0 0 0 rgba(255,214,90,0)'}], {duration: 1400, easing: 'ease-out'}); };
    setTimeout(call, 1400); setTimeout(call, 5200); return g; };
  // SONS DE PREMI (8-12-2026, ella: «falten sorolls de premi»): Web Audio, sense fitxers. ding = moneda de 25; estel = campanetes que pugen
  let AC = null; const ac = () => { try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === 'suspended') AC.resume(); } catch (e) {} return AC; };
  addEventListener('pointerdown', () => ac(), {once: true, capture: true});
  const tone = (f, t0, d, v = .18, type = 'sine') => { const a = ac(); if (!a) return; const o = a.createOscillator(), g = a.createGain(), t = a.currentTime + t0;
    o.type = type; o.frequency.setValueAtTime(f, t); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .015); g.gain.exponentialRampToValueAtTime(.0008, t + d); o.connect(g); g.connect(a.destination); o.start(t); o.stop(t + d + .05); };
  const ding = () => { tone(1318.5, 0, .35, .16, 'triangle'); tone(1975.5, .09, .55, .14, 'triangle'); tone(3951, .09, .3, .03); };
  const estel = () => { [523.25, 659.25, 783.99, 1046.5, 1318.5, 1568, 2093].forEach((f, i) => { tone(f, i * .11, 1.1, .12, 'triangle'); tone(f * 2, i * .11, .5, .025); });
    [261.63, 329.63, 392].forEach(f => tone(f, .8, 2.2, .07)); [1046.5, 1318.5, 1568, 2093].forEach((f, i) => tone(f, 1.05 + i * .06, 1.6, .05, 'triangle')); };
  // FINAL D'APRENDRE (16-12-2026, ella): estil propi, VERD i tranquil (els jocs són taronja i daurat). ✓ verd gran + frase d'esforç
  // (la diu la veu) + pluja suau de fulles verdes + so tranquil. Sense número ni nota. Si hi ha `go`, després va a aquella adreça.
  const suau = () => { [392, 493.88, 587.33, 783.99].forEach((f, i) => tone(f, i * .22, 1.6, .09)); [196, 293.66].forEach(f => tone(f, .7, 2.2, .05)); };
  const fulles = () => { if (matchMedia('(prefers-reduced-motion: reduce)').matches) return; const c = document.createElement('canvas'); c.style.cssText = 'position:fixed;inset:0;z-index:8999;pointer-events:none'; document.body.appendChild(c);
    const x = c.getContext('2d'), W = c.width = innerWidth, H = c.height = innerHeight, C = ['#3f9b57', '#66bb6a', '#8bc34a', '#2e7d32', '#a5d6a7'];
    const P = [...Array(46)].map(() => ({x: Math.random() * W, y: -20 - Math.random() * H * .8, v: .8 + Math.random() * 1.3, a: Math.random() * 6, w: .02 + Math.random() * .03, s: 9 + Math.random() * 9, c: C[Math.floor(Math.random() * C.length)]}));
    const t0 = performance.now(); const f = t => { x.clearRect(0, 0, W, H); const k = Math.min(1, Math.max(0, (5200 - (t - t0)) / 900)); x.globalAlpha = k;
      P.forEach(p => { p.y += p.v; p.a += p.w; p.x += Math.sin(p.a) * 1.1; x.save(); x.translate(p.x, p.y); x.rotate(Math.sin(p.a) * .9); x.fillStyle = p.c;
        x.beginPath(); x.ellipse(0, 0, p.s, p.s * .45, 0, 0, Math.PI * 2); x.fill(); x.strokeStyle = 'rgba(0,0,0,.18)'; x.lineWidth = 1; x.beginPath(); x.moveTo(-p.s, 0); x.lineTo(p.s, 0); x.stroke(); x.restore(); });
      if (t - t0 < 5200) requestAnimationFrame(f); else c.remove(); }; requestAnimationFrame(f); };
  // EL BROT D'APRENDRE (16-12-2026, ella): un sol brot per tema que creix amb cada activitat d'Aprendre (cofre + 5 pràctiques = 6 etapes).
  // Etapes: 1 brot · 2 tija i 2 fulles · 3 més fulles · 4 més alta · 5 poncella · 6 flor. La part nova creix davant teu.
  const BROT = ['cofre', 'mira', 'repeteix', 'pensa', 'dictat', 'escriu'];
  // CIRERER D'ARBOÇ (v582, ella): a Vocabulari, el mateix arbre a la pàgina del tema, a la llista d'Aprèn i al final de cada activitat. Un fruit per activitat (7, amb el rap): groc → taronja → vermell
  const FCOL = ['#ee7d1c', '#d3291f', '#e4551b', '#ee7d1c', '#d3291f', '#e4551b', '#ee7d1c'], fcol = i => FCOL[i % 7], fvora = c => ({'#ee7d1c': '#a1450a', '#e4551b': '#962c0c'})[c] || '#8f1f14';   /* cada activitat, el seu fruit amb el seu color: com a l'arbre de debò, n'hi ha de taronges i vermells alhora. ★ CAP DE GROC (ella): groc i vermell junts podrien semblar una bandera, i no en volem cap */
  // EL PREMI: un fruit d'arboç gran, amb dues fulles. El mateix que després va a l'arbre
  const fruitGran = i => { const c = fcol(i), b = [...Array(34)].map((_, k) => `<circle cx="${(100 + 57 * Math.cos(k * .1848)).toFixed(1)}" cy="${(122 + 57 * Math.sin(k * .1848)).toFixed(1)}" r="6"/>`).join('');
    const g = [[0, 1], [22, 7], [42, 13]].map(([q, m], j) => [...Array(m)].map((_, k) => { const t = k * 6.283 / m + j * .4; return `<circle cx="${(100 + q * Math.cos(t)).toFixed(1)}" cy="${(122 + q * Math.sin(t)).toFixed(1)}" r="4.6"/>`; }).join('')).join('');
    const f = (rot, k) => `<g transform="translate(100 44) rotate(${rot}) scale(${k})"><path d="M0 0Q14 -21 48 -20Q74 -15 88 0Q74 15 48 20Q14 21 0 0z" fill="#4d9e3f" stroke="#276b2a" stroke-width="4" stroke-linejoin="round"/><path d="M4 0H76M24 0L36 -11M24 0L36 11M44 0L56 -10M44 0L56 10" fill="none" stroke="#276b2a" stroke-width="2.4" stroke-linecap="round"/></g>`;
    return `<svg viewBox="0 0 200 190" aria-hidden="true" style="width:100%;height:100%;display:block;overflow:visible"><g class="bnw" style="transform-origin:100px 44px"><path d="M100 72Q99 50 104 24" fill="none" stroke="#6b4426" stroke-width="7" stroke-linecap="round"/>${f(-18, .95)}${f(200, .8)}<g fill="${c}" stroke="${fvora(c)}" stroke-width="4">${b}</g><circle cx="100" cy="122" r="58" fill="${c}"/><g fill="#fff" opacity=".42">${g}</g><ellipse cx="78" cy="96" rx="17" ry="10" fill="#fff" opacity=".45" transform="rotate(-35 78 96)"/></g></svg>`; };
  const fruit = (x, y, r, c, nou) => `<g transform="translate(${x} ${y})"><g class="${nou ? 'fnou' : ''}"><path d="M0 ${-r * 1.5}V${-r * .85}" stroke="#6b4426" stroke-width="${r * .2}" stroke-linecap="round"/><circle r="${r}" fill="${c}" stroke="${fvora(c)}" stroke-width="${r * .15}"/>${[...Array(12)].map((_, k) => { const q = k < 4 ? r * .28 : r * .68, t = k < 4 ? k * 1.571 : k * .785; return `<circle cx="${(q * Math.cos(t)).toFixed(1)}" cy="${(q * Math.sin(t)).toFixed(1)}" r="${r * .1}" fill="#fff" opacity=".5"/>`; }).join('')}</g></g>`;
  const afulla = (x, y, r, k, c) => `<path d="M0 0Q6 -8 17 -8Q28 -6 33 0Q28 6 17 8Q6 8 0 0zM4 0H28" transform="translate(${x} ${y}) rotate(${r}) scale(${k})" fill="${c}" stroke="#276b2a" stroke-width="1.5" stroke-linejoin="round"/>`;
  const pom = (x, y, r, k = 1, n = 6) => [...Array(n)].map((_, i) => afulla(x, y, r + i * 360 / n, k, i % 2 ? '#6cba52' : '#4d9e3f')).join('');
  const aflor = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})">` + [[-7, 0], [0, 5], [7, 0]].map(([a, b]) => `<path d="M0 -7L${a} ${b}" stroke="#c26a5a" stroke-width="1.4"/><path d="M${a} ${b}c-5 1 -5 7 -2 9l-1 2h6l-1 -2c3 -2 3 -8 -2 -9z" fill="#fff6ee" stroke="#d08f7a" stroke-width="1.1"/>`).join('') + '</g>';
  // la copa de la pàgina del tema: X = tronc, cy = centre; lab = lloc del títol verd, perquè cap fruit hi quedi a sota
  const arbocCopa = (X, cy, n, lab, nou) => { /* v583 (ella): ELS FRUITS, SEMPRE AL MATEIX LLOC a la pàgina del tema i a la llista d'Aprèn (abans es movien per no quedar sota el títol). El 3r, a la punta de dalt de la copa */
    const P = [[62, -12], [20, -22], [104, -8], [12, 8], [41, -5], [82, -30], [15, 36]].map(([x, y]) => [X + x, cy + y]);
    return `<circle cx="${X + 86}" cy="${cy + 2}" r="30" fill="url(#tcp)"/>` + pom(X + 100, cy - 2, 8, .85) + pom(X + 74, cy - 24, 25, .8) + pom(X + 6, cy - 18, 12, .95) + pom(X + 46, cy - 14, 0, .95) + pom(X + 76, cy + 14, 20, .9) + pom(X + 26, cy + 14, 30, .95) + pom(X + 2, cy + 44, 5, .9) + pom(X + 44, cy + 42, 15, .85) + pom(X + 16, cy + 62, 40, .75)
      + aflor(X + 83, cy - 4) + aflor(X + 45, cy - 31) + aflor(X, cy - 6) + aflor(X + 34, cy + 47) + P.slice(0, n).map(([x, y], i) => fruit(x, y, 10.5, fcol(i), nou && i === n - 1)).join(''); };
  const ESARBOC = () => typeof TEMA !== 'undefined' && TEMA.sec !== 'Gramàtica' && /colors-/.test(location.pathname);
  const brotLloc = act => { try { return JSON.parse(localStorage.getItem(TEMA.K + 'brot')).indexOf(act); } catch { return 0; } };   /* quin fruit és el d'aquesta activitat */
  const brotFet = act => { let L = []; try { L = JSON.parse(localStorage.getItem(TEMA.K + 'brot')) || []; } catch {} const nou = act && !L.includes(act); if (nou) { L.push(act); try { localStorage.setItem(TEMA.K + 'brot', JSON.stringify(L)); } catch {} } return {n: Math.min(6, L.length), nou}; };
  const brotSvg = (n, nou) => { const g = (k, svg) => k > n ? '' : `<g class="${k === n && nou ? 'bnw' : ''}" style="transform-origin:100px 250px">${svg}</g>`;
    const L = (x, y, r, flip) => `<path d="M${x} ${y} Q${x + (flip ? -30 : 30)} ${y - 34} ${x + (flip ? -62 : 62)} ${y - 18} Q${x + (flip ? -34 : 34)} ${y + 8} ${x} ${y}z" fill="#4caf50" stroke="#1f6b35" stroke-width="4" stroke-linejoin="round" transform="rotate(${r} ${x} ${y})"/><path d="M${x} ${y} Q${x + (flip ? -30 : 30)} ${y - 14} ${x + (flip ? -56 : 56)} ${y - 17}" fill="none" stroke="#1f6b35" stroke-width="2.5" transform="rotate(${r} ${x} ${y})"/>`;
    const h = [0, 205, 178, 148, 118, 95, 95][n];
    return `<svg viewBox="0 0 200 270" aria-hidden="true" style="width:100%;height:100%;display:block;overflow:visible">
      <ellipse cx="100" cy="252" rx="78" ry="16" fill="#8d5a2b"/><ellipse cx="100" cy="246" rx="64" ry="10" fill="#a86d36"/>
      <path d="M100 248 V${h}" stroke="#2e7d32" stroke-width="8" stroke-linecap="round" fill="none" style="transition:all .8s"/>
      ${g(1, L(100, 222, -10, true) + L(100, 222, 10))}
      ${g(2, L(100, 192, -25, true) + L(100, 186, 25))}
      ${g(3, L(100, 160, -15, true) + L(100, 154, 15))}
      ${g(4, L(100, 130, -20, true) + L(100, 124, 20))}
      ${g(5, '<path d="M100 98c-14-6-14-30 0-40 14 10 14 34 0 40z" fill="#ff8a65" stroke="#b5452a" stroke-width="4"/>')}
      ${g(6, [0, 72, 144, 216, 288].map(a => `<ellipse cx="100" cy="58" rx="15" ry="28" fill="#ffb3c1" stroke="#c2185b" stroke-width="3.5" transform="rotate(${a} 100 86)"/>`).join('') + '<circle cx="100" cy="86" r="16" fill="#ffd54f" stroke="#b07b00" stroke-width="4"/>')}
    </svg>`; };
  // 16-12-2026 (ella): «el so es menja l'última paraula» → el final espera que la veu acabi de dir la paraula (màxim 3 s)
  /* v582 (ella): acabada la planta, es torna SOLA a la llista «Aprèn» del tema, amb el tic posat. Tocar la pantalla = hi va de seguida */
  const LLISTA = () => { if (typeof TEMA === 'undefined' || !/colors-(pres|escriu)\.html/.test(location.pathname)) return null; const u = TEMA.u('colors-apren.html'); return u + (u.includes('?') ? '&' : '?') + 'pr=1'; };
  const apren = (txt, go, act) => { go = LLISTA() || go; const t0 = Date.now(); const B0 = (typeof TEMA !== 'undefined' && act) ? brotFet(act) : null;   /* 17-12-2026: es desa de seguida (abans, si sorties abans que acabés la veu, no quedava el tic) */
    const wait = () => { let sp = false; try { sp = speechSynthesis.speaking || speechSynthesis.pending || window.VEU2; } catch {} if (sp && Date.now() - t0 < 3000) return setTimeout(wait, 150); setTimeout(() => apren0(txt, go, act, B0), 250); }; wait(); };
  const apren0 = (txt, go, act, B0) => { const o = document.createElement('div'); o.className = 'aprfin';
    o.style.cssText = 'position:fixed;inset:0;z-index:9000;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;padding:20px;background:radial-gradient(circle at 50% 42%,#e8f7ea,#fff8ec 70%);pointer-events:' + (go ? 'auto' : 'none');
    const B = PRES ? null : B0 || null;
    if (!document.getElementById('bnwcss')) { const st = document.createElement('style'); st.id = 'bnwcss'; st.textContent = '.aprfin .fnou{animation:bnw 1s 1s cubic-bezier(.2,1.5,.4,1) both;transform-box:fill-box;transform-origin:50% 0}.aprfin .bnw{animation:bnw 1.1s .85s cubic-bezier(.2,1.3,.4,1) both}@keyframes bnw{from{transform:scale(0)}}@media (prefers-reduced-motion:reduce){.aprfin .bnw{animation:none}}'; document.head.appendChild(st); }
    o.innerHTML = (B && B.n ? '<div style="width:min(66vw,40vh,280px);height:min(63vw,38vh,266px)">' + (ESARBOC() ? fruitGran(B.nou ? B.n - 1 : Math.max(0, brotLloc(act))) : brotSvg(B.n, B.nou)) + '</div>' : '<div style="width:min(44vw,180px);height:min(44vw,180px)">' + CHECK.replace('<svg ', '<svg style="width:100%;height:100%;display:block" ') + '</div>') + '<p style="margin:0;text-align:center;font:800 clamp(28px,8vw,40px)/1.18 Quicksand,sans-serif;color:#1f6b35">' + txt + '</p>';
    document.body.appendChild(o); o.animate([{opacity: 0}, {opacity: 1}], {duration: 900, easing: 'ease-in-out'});   /* v585 (ella): FOSA suau de l'activitat a la felicitació (abans, de cop) */
    if (!(B && B.n)) o.firstElementChild.animate([{transform: 'scale(.1)', opacity: 0}, {transform: 'scale(1.12)', opacity: 1, offset: .65}, {transform: 'scale(1)'}], {duration: 650, delay: 700, easing: 'ease-out', fill: 'both'});
    o.lastElementChild.animate([{transform: 'translateY(16px)', opacity: 0}, {transform: 'none', opacity: 1}], {duration: 600, delay: 900, easing: 'ease-out', fill: 'both'});
    setTimeout(suau, 500); /* fulles(); 16-12-2026 (ella): sense fulles caient */ setTimeout(() => { try { typeof sayCa === 'function' && sayCa(txt.replace(/<br>/g, ' ').replace(/<[^>]+>/g, ''), null, 1); } catch {} }, 1000);
    if (go) { let anat = false; const va = () => { if (anat) return; anat = true;   /* v585: la felicitació es fon amb el color de la llista, i la llista surt a poc a poc */
      const v = document.createElement('div'); v.style.cssText = 'position:fixed;inset:0;z-index:1;background:#eef6ef'; o.appendChild(v); v.animate([{opacity: 0}, {opacity: 1}], {duration: 650, easing: 'ease-in-out', fill: 'both'}); setTimeout(() => { try { sessionStorage.setItem('quebiroc-fadein', '1'); } catch {} (window.QTORNA || (u => location.replace(u)))(go); }, 670); }; setTimeout(va, 4000); setTimeout(() => o.addEventListener('click', va), 700); }
    else { o.style.pointerEvents = 'none'; setTimeout(() => o.animate([{opacity: 1}, {opacity: 0}], {duration: 600, fill: 'forwards'}).onfinish = () => o.remove(), 4200); }
    return o; };
  // 23-12-2026 (ella, Cc): a Reptes, quan la 2a moneda completa una GLA, després de veure la moneda, cap a Reptes (?gla=1), on les dues monedes s'ajunten, surt la gla i vola fins al número de dalt
  // 23-12-2026 (ella, b): fins a la gla 10, el viatge va directe a CASA (s'encén la gla al roure; el número de Reptes canvia sol); a partir de l'11, a Reptes (?gla=1)
  /* 25-12-2026 (ella, v464): GLA daurada / grisa (Reptes: cada activitat = una gla; abans la moneda de 50) */
  const GLA = '<svg viewBox="-13 -18 26 34" aria-hidden="true"><path d="M-7 -2c0 9 3 14 7 16 4-2 7-7 7-16z" fill="#e0a046" stroke="#7a4f1c" stroke-width="1.4"/><path d="M-4 1c0 5 1.5 8 3 9" stroke="#ffe2a8" stroke-width="1.6" fill="none" stroke-linecap="round" opacity=".8"/><path d="M-9 -2c0-6 4-9 9-9s9 3 9 9z" fill="#7a5230" stroke="#5a3818" stroke-width="1"/><path d="M0 -11v-4" stroke="#5a3818" stroke-width="2" stroke-linecap="round"/></svg>';
  const GLAG = '<svg viewBox="-13 -18 26 34" aria-hidden="true"><path d="M-7 -2c0 9 3 14 7 16 4-2 7-7 7-16z" fill="#d3d9d0" stroke="#8f9a8c" stroke-width="1.4"/><path d="M-9 -2c0-6 4-9 9-9s9 3 9 9z" fill="#a9b3a6" stroke="#8f9a8c" stroke-width="1"/><path d="M0 -11v-4" stroke="#8f9a8c" stroke-width="2" stroke-linecap="round"/></svg>';
  const glaDesti = () => { let n = 0; try { const F = JSON.parse(localStorage.getItem('quebiroc-reptes-fets')) || [], NV = window.NIV, M = NV && NV.reptesNiv ? NV.reptesNiv() : {}; n = 2 * F.filter(id => !NV || (M[id] || 1) === NV.n()).length; } catch {}   /* v464: cada activitat = 1 gla (2 mitges), del nivell on ets */ try { if (typeof QPUNTS !== 'undefined') n = Math.round((QPUNTS.sec().Reptes || 0) / 50); } catch {}   /* n = mitges glans */   /* 24-12-2026: les glans del NIVELL on ets */ return Math.floor(n / 2) <= 10 ? 'paisatge.html?cel=1' : 'reptes.html?nou=1'; };   /* 24-12-2026 (ella, a, v463): fins a la gla 10 del nivell, viatge a casa; després, a Reptes amb la fila que brilla. Abans: 'reptes.html?gla=1' (les dues monedes s'ajunten al número, ara amagat) */
  const glaVa = (ms = 2800) => { if (PRES) return 0; const st = document.createElement('style'); st.textContent = '#fi .acts{visibility:hidden}'; document.head.appendChild(st);   /* v504: si hi ha viatge, sense botons (com als quizzos) */ return setTimeout(() => { document.body.animate([{opacity: 1}, {opacity: 0}], {duration: 400, easing: 'ease-in', fill: 'forwards'}); setTimeout(() => { location.href = glaDesti(); }, 420); }, ms); };
  // 27-12-2026 (ella, «La pluja d'or a tots els jocs»; v504): FESTA amb un 9 o un 10 (música de celebració + pluja d'or, ~4,5 s), la mateixa que als quizzos i a Vocabulari.
  // La fan servir els 5 jocs de Seguim jugant i els de Gramàtica: ESP.festa(). Tocar qualsevol botó l'atura (ESP.festaFi).
  const festaA = {};
  let FAN = null;
  const stopFan = () => { document.querySelectorAll('.orpl').forEach(c => c.remove()); if (!FAN) return; try { const A = festaA.a, t = A.currentTime; FAN.gain.cancelScheduledValues(t); FAN.gain.setValueAtTime(FAN.gain.value, t); FAN.gain.linearRampToValueAtTime(0, t + .25); const f = FAN; setTimeout(() => { try { f.disconnect(); } catch {} }, 400); } catch {} FAN = null; document.querySelectorAll('.orpl').forEach(c => c.remove()); };
  const fanfare = () => { try { const ac = festaA.a || (festaA.a = new (window.AudioContext || window.webkitAudioContext)()); if (ac.state === 'suspended') ac.resume();
    stopFan(); const D = ac.createGain(); D.gain.value = .9; D.connect(ac.destination); FAN = D; const t = ac.currentTime + .05;
    D.gain.setValueAtTime(.9, t + 3.6); D.gain.linearRampToValueAtTime(0, t + 4.6);
    const nb = (() => { const n = ac.createBuffer(1, ac.sampleRate, ac.sampleRate), d = n.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; return n; })();
    const crash = (s, len, vol, freq) => { const b = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); b.buffer = nb; f.type = 'highpass'; f.frequency.value = freq; g.gain.setValueAtTime(vol, s); g.gain.exponentialRampToValueAtTime(.001, s + len); b.connect(f).connect(g).connect(D); b.start(s); b.stop(s + len); };
    const bell = (f, s, len, vol) => [[1, 1], [2.76, .35], [5.4, .12]].forEach(([m, v]) => { const o = ac.createOscillator(), g = ac.createGain(); o.type = 'sine'; o.frequency.value = f * m; g.gain.setValueAtTime(0, s); g.gain.linearRampToValueAtTime(vol * v, s + .005); g.gain.exponentialRampToValueAtTime(.0005, s + len / m ** .5); o.connect(g).connect(D); o.start(s); o.stop(s + len); });
    const tri = (f, s, vol, len, att = 0) => { const o = ac.createOscillator(), g = ac.createGain(); o.type = 'triangle'; o.frequency.value = f; if (att) { g.gain.setValueAtTime(0, s); g.gain.linearRampToValueAtTime(vol, s + att); } else g.gain.setValueAtTime(vol, s); g.gain.exponentialRampToValueAtTime(.001, s + len); o.connect(g).connect(D); o.start(s); o.stop(s + len + .1); };
    [523.3, 659.3, 784, 1046.5, 1318.5, 1568, 2093].forEach((f, k) => bell(f, t + k * .075, 1.6, .11)); crash(t + .5, 1.4, .06, 9000); [523.3, 659.3, 784].forEach(f => tri(f, t + .5, .05, 1.5, .05));
    const ta = t + 1.6; [261.6, 293.7, 329.6, 392, 440, 523.3, 587.3, 659.3, 784, 880, 1046.5, 1174.7, 1318.5, 1568].forEach((f, k) => tri(f, ta + k * .035, .09, .9));
    [261.6, 329.6, 392, 523.3, 659.3, 1046.5].forEach(f => bell(f, ta + .5, 1.5, .07)); crash(ta + .5, 1.2, .05, 8000);
    const tp = t + 3, len = 5, out = ac.createGain(); out.gain.setValueAtTime(0, tp); out.gain.linearRampToValueAtTime(.85, tp + .35); out.gain.setValueAtTime(.85, tp + len - 1.8); out.gain.linearRampToValueAtTime(0, tp + len); out.connect(D);
    for (let p = 0; p < 28; p++) { const rate = 3.6 + Math.random() * 2.2, fq = 900 + Math.random() * 1300, pv = .5 + Math.random() * .5; let s = tp + Math.random() * .3;
      while (s < tp + len) { const b = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); b.buffer = nb; f.type = 'bandpass'; f.frequency.value = fq * (.9 + Math.random() * .2); f.Q.value = 1.2; g.gain.setValueAtTime(pv, s); g.gain.exponentialRampToValueAtTime(.001, s + .03 + Math.random() * .02); b.connect(f).connect(g).connect(out); b.start(s, Math.random() * .9); b.stop(s + .06); s += 1 / rate * (.85 + Math.random() * .3); } }
    setTimeout(() => { if (FAN === D) { try { D.disconnect(); } catch {} FAN = null; } }, (tp + len - ac.currentTime) * 1000 + 300); } catch {} };
  const pluja = box => { if (!box) return; const c = document.createElement('canvas'); c.className = 'orpl'; c.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:0'; box.appendChild(c); const g = c.getContext('2d'); c.width = innerWidth; c.height = innerHeight;
    const GOLD = ['#fff3b0', '#f7cf45', '#e8b41e', '#d99a0e', '#c98508', '#ffe680'], DUR = 4500;
    const ps = [...Array(340)].map(() => ({x: Math.random() * c.width, y: -20, vx: (Math.random() - .5) * 3, vy: 2 + Math.random() * 3, r: Math.random() * 6.28, s: 6 + Math.random() * 6, c: GOLD[Math.floor(Math.random() * GOLD.length)], d: Math.random() * (DUR - 2500), floor: c.height - 3 - Math.random() * 16, land: false}));
    const t0 = performance.now(); const tick = now => { if (!c.isConnected) return; g.clearRect(0, 0, c.width, c.height); const t = now - t0;
      ps.forEach(p => { if (t < p.d) return; if (!p.land) { p.x += p.vx; p.y += p.vy; p.vy = Math.min(p.vy + .05, 4.5); p.r += .1; if (p.y >= p.floor) { p.y = p.floor; p.land = true; p.r = (Math.random() - .5) * .6; } }
        g.save(); g.translate(p.x, p.y); g.rotate(p.r); g.fillStyle = p.c; g.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); g.restore(); });
      if (t < DUR) requestAnimationFrame(tick); }; requestAnimationFrame(tick); };
  let festaL = false;
  const festa = () => { fanfare(); pluja(document.getElementById('fi') || document.body);
    if (festaL) return; festaL = true; const st = document.createElement('style'); st.textContent = '#fi>*:not(.orpl),.fin{position:relative;z-index:1}'; document.head.appendChild(st);   /* l'or cau per darrere del text */
    document.addEventListener('click', e => { if (e.target.closest && e.target.closest('button')) stopFan(); }, true); };
  /* v512 (ella, 27-12-2026: «celebrar cada joc, sensació de recompensa sempre… només es fa un salt»): partida amb «+1» → si no es toca res, UN SALT a la pantalla de Reptes, on puja el «+N» del costat de les 10 glans. Els botons es queden: tocar-ne un (p. ex. «Torna a jugar») anul·la el salt. */
  let mesT = 0;
  const mesVa = (ms = 3000, desti = 'reptes.html?mes=1') => { if (PRES) return; clearTimeout(mesT); mesT = setTimeout(() => { mesT = 0; document.body.animate([{opacity: 1}, {opacity: 0}], {duration: 400, easing: 'ease-in', fill: 'forwards'}); setTimeout(() => { location.href = desti; }, 420); }, ms); };
  document.addEventListener('click', e => { if (mesT && e.target.closest && e.target.closest('button,a')) { clearTimeout(mesT); mesT = 0; } }, true);
  return {arbocCopa, fruitGran, GLA: PRES ? NIV.TIC : GLA, GLAG: PRES ? NIV.CERCLE : GLAG, mesVa, festa, festaFi: stopFan, glaVa, glaDesti, fly, burst, centre, calm, prize, done, get COIN() { return coin(); }, CHECK, NOGLA, ding, estel, apren, brotSvg, brotFet};
})();

// PERSONATGES DEL BOSC (9-12-2026, ella): el BIEL (pit-roig) a Vocabulari, el ROC (tritó) a Gramàtica, la QUERALT (esquirol) a Reptes.
// ESP.guia() = el personatge de l'apartat del tema actual (pantalla final dels jocs, Mira i escolta).
ESP.BIEL = '<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M70 62l24-10-6 16z" fill="#6e4a2f"/><ellipse cx="54" cy="60" rx="30" ry="24" fill="#8a5d3b"/><circle cx="36" cy="40" r="17" fill="#8a5d3b"/><path d="M24 46a18 18 0 0 0 4 30c10 4 22 0 26-8-8-2-14-10-14-22-6-4-12-4-16 0z" fill="#e8643a"/><path d="M22 36l-10 3 10 3z" fill="#3b2a1a"/><circle cx="32" cy="35" r="3.2" fill="#1d1208"/><circle cx="33" cy="34" r="1" fill="#fff"/><path d="M48 84v10M60 84v10" stroke="#5a3d24" stroke-width="3" stroke-linecap="round"/><path d="M58 52c8 2 16 8 18 14" stroke="#6e4a2f" stroke-width="3" fill="none" stroke-linecap="round"/></svg>';
ESP.ROC = '<svg viewBox="0 0 130 70" aria-hidden="true"><path d="M70 40c20 0 40-6 56-22-6 18-22 32-56 32z" fill="#5f6f34"/><ellipse cx="60" cy="42" rx="34" ry="12" fill="#6b7d3a"/><path d="M32 46c10 6 46 6 58 0-8 8-48 8-58 0z" fill="#f08a2c"/><ellipse cx="22" cy="38" rx="16" ry="10" fill="#6b7d3a"/><circle cx="16" cy="33" r="3" fill="#1d1a10"/><circle cx="16.8" cy="32.3" r="1" fill="#fff"/><path d="M40 50l-8 12M46 50l6 12M78 50l-6 12M84 48l8 12" stroke="#5f6f34" stroke-width="5" stroke-linecap="round"/><circle cx="52" cy="36" r="2.4" fill="#3c4720"/><circle cx="66" cy="34" r="2" fill="#3c4720"/><circle cx="80" cy="37" r="2.2" fill="#3c4720"/></svg>';
ESP.QUERALT = `<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M30 86C6 82 4 52 18 38c10-10 26-6 26 8 0 8-8 10-12 6" fill="#c8642a"/><path d="M30 86C10 80 10 56 20 46" fill="none" stroke="#e8935a" stroke-width="4" stroke-linecap="round"/><ellipse cx="58" cy="70" rx="20" ry="22" fill="#d9773a"/><ellipse cx="64" cy="73" rx="10" ry="15" fill="#f6e2c0"/><circle cx="64" cy="40" r="17" fill="#d9773a"/><path d="M52 28l2-14 8 12zM68 26l6-13 4 14z" fill="#b85a24"/><circle cx="70" cy="38" r="3.4" fill="#1a0e06"/><circle cx="71" cy="37" r="1.1" fill="#fff"/><circle cx="80" cy="44" r="2.4" fill="#3a1a08"/><ellipse cx="73" cy="64" rx="6" ry="7" fill="#8a5a2a"/><ellipse cx="73" cy="58" rx="7" ry="3" fill="#5a3416"/></svg>`;
ESP.guia = () => (typeof TEMA !== 'undefined' && TEMA.sec === 'Gramàtica') ? ESP.ROC : ESP.BIEL;
if (PRES) ESTRELLA = {on: NIV.TIC, off: NIV.CERCLE};
