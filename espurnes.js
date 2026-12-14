// Espurnes i estrelles comunes (2-12-2026): la cerimònia quan s'aconsegueix una estrella.
// Glans de la missió → espurnes → estrella del tema a Vocabulari → espurnes daurades → estrella al paisatge («Les teves estrelles»).
const ESTRELLA = {on: "<svg viewBox=\"0 0 100 100\" aria-hidden=\"true\"><path d=\"M50.0 9.0L61.2 37.6L91.8 39.4L68.1 58.9L75.9 88.6L50.0 72.0L24.1 88.6L31.9 58.9L8.2 39.4L38.8 37.6Z\" fill=\"none\" stroke=\"#7a4a00\" stroke-width=\"13\" stroke-linejoin=\"round\"/><path d=\"M50.0 9.0L61.2 37.6L91.8 39.4L68.1 58.9L75.9 88.6L50.0 72.0L24.1 88.6L31.9 58.9L8.2 39.4L38.8 37.6Z\" fill=\"none\" stroke=\"#fff\" stroke-width=\"10\" stroke-linejoin=\"round\"/><path d=\"M50 53L50.0 9.0L61.2 37.6Z\" fill=\"#ffd84a\"/><path d=\"M50 53L61.2 37.6L91.8 39.4Z\" fill=\"#ffe680\"/><path d=\"M50 53L91.8 39.4L68.1 58.9Z\" fill=\"#ffd84a\"/><path d=\"M50 53L68.1 58.9L75.9 88.6Z\" fill=\"#d9970c\"/><path d=\"M50 53L75.9 88.6L50.0 72.0Z\" fill=\"#c98508\"/><path d=\"M50 53L50.0 72.0L24.1 88.6Z\" fill=\"#d9970c\"/><path d=\"M50 53L24.1 88.6L31.9 58.9Z\" fill=\"#c98508\"/><path d=\"M50 53L31.9 58.9L8.2 39.4Z\" fill=\"#d9970c\"/><path d=\"M50 53L8.2 39.4L38.8 37.6Z\" fill=\"#ffd84a\"/><path d=\"M50 53L38.8 37.6L50.0 9.0Z\" fill=\"#ffe680\"/><path d=\"M82 14l2 5.5 5.5 2-5.5 2-2 5.5-2-5.5-5.5-2 5.5-2z\" fill=\"#fff\"/></svg>", off: "<svg viewBox=\"0 0 100 100\" aria-hidden=\"true\"><path d=\"M50.0 9.0L61.2 37.6L91.8 39.4L68.1 58.9L75.9 88.6L50.0 72.0L24.1 88.6L31.9 58.9L8.2 39.4L38.8 37.6Z\" fill=\"none\" stroke=\"#9aa39d\" stroke-width=\"13\" stroke-linejoin=\"round\"/><path d=\"M50.0 9.0L61.2 37.6L91.8 39.4L68.1 58.9L75.9 88.6L50.0 72.0L24.1 88.6L31.9 58.9L8.2 39.4L38.8 37.6Z\" fill=\"#dfe3e0\" stroke=\"#fff\" stroke-width=\"10\" stroke-linejoin=\"round\"/><path d=\"M50.0 9.0L61.2 37.6L91.8 39.4L68.1 58.9L75.9 88.6L50.0 72.0L24.1 88.6L31.9 58.9L8.2 39.4L38.8 37.6Z\" fill=\"#dfe3e0\"/></svg>"};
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
  const COIN = '<svg viewBox="0 0 100 100" aria-hidden="true"><defs><radialGradient id="cg25" cx="35%" cy="30%"><stop offset="0" stop-color="#fff3b0"/><stop offset=".45" stop-color="#ffd84a"/><stop offset="1" stop-color="#e0a114"/></radialGradient></defs><circle cx="50" cy="50" r="44" fill="url(#cg25)" stroke="#b87a06" stroke-width="6"/><text x="50" y="64" text-anchor="middle" font-family="Quicksand,sans-serif" font-weight="800" font-size="40" fill="#5c3500">50</text></svg>';   // 15-12-2026 (ella): 50 punts per joc (abans 25)
  const CHECK = '<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="44" fill="#2f9e44" stroke="#1d6b2d" stroke-width="6"/><path d="M29 52l14 14 28-30" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const prize = (svg, href, target, opt = {}) => {
    // VIATGE CURT (9-12-2026, ella, opció a): la moneda de 25 surt al mig amb el so (~1 s), NO vola enlloc, la pantalla s'esvaeix i es torna al camí,
    // on les espurnes van alhora a la xapa del pas i al comptador (colors-apren.html). Abans: arc fins al cofre/esquirol (guardat a sota, sense ús amb monedes).
    if (NOGLA()) { const k = document.createElement('div'); k.innerHTML = CHECK;   /* 15-12-2026 (ella): aprendre no dona punts: ✓ verd (abans la moneda) */
      k.style.cssText = 'position:fixed;z-index:9000;left:50%;top:44%;width:170px;height:170px;margin:-85px 0 0 -85px;pointer-events:none';
      k.firstElementChild.style.cssText = 'width:100%;height:100%;display:block'; document.body.appendChild(k);
      k.animate([{transform: 'scale(.05)', opacity: 0}, {transform: 'scale(1.2)', opacity: 1, offset: .6, filter: 'drop-shadow(0 0 30px rgba(255,214,90,1))'}, {transform: 'scale(1)', filter: 'drop-shadow(0 0 18px rgba(255,214,90,.9))'}], {duration: 700, easing: 'ease-out', fill: 'forwards'});
      setTimeout(() => { ding(); burst(centre(k), {n: 46, r: 150}); }, 300);
      setTimeout(() => { document.body.animate([{opacity: 1}, {opacity: 0}], {duration: 380, easing: 'ease-in', fill: 'forwards'}); setTimeout(() => { try { sessionStorage.setItem('quebiroc-fadein', '1'); } catch {} location.href = (typeof TEMA !== 'undefined' ? TEMA.u('colors-apren.html') : 'colors-apren.html'); }, 400); }, 1150);
      return; }
    const g = document.createElement('div'); g.innerHTML = svg;
    // més imponent (2-12-2026, ella): neix molt petita, creix a poc a poc fins a ben gran, amb resplendor i moltes espurnes
    g.style.cssText = 'position:fixed;z-index:9000;left:50%;top:44%;width:200px;height:200px;margin:-100px 0 0 -100px;pointer-events:none';
    g.firstElementChild.style.cssText = 'width:100%;height:100%;display:block'; document.body.appendChild(g);
    g.animate([{transform: 'scale(.02) rotate(-25deg)', opacity: 0, filter: 'drop-shadow(0 0 0 rgba(255,214,90,0))'},
      {transform: 'scale(.5) rotate(10deg)', opacity: 1, offset: .35},
      {transform: 'scale(1.25) rotate(-4deg)', filter: 'drop-shadow(0 0 40px rgba(255,214,90,1)) brightness(1.2)', offset: .8},
      {transform: 'scale(1.1) rotate(0)', filter: 'drop-shadow(0 0 28px rgba(255,214,90,1))'}], {duration: 1700, easing: 'ease-out', fill: 'forwards'});
    const c0 = () => centre(g);
    setTimeout(() => burst(c0(), {n: 40, r: 120}), 500);
    setTimeout(() => burst(c0(), {n: 70, r: 190, ms: 1200}), 1250);
    setTimeout(() => burst(c0(), {n: 50, r: 150, ms: 1000}), 1900);
    // VIATGE AMB GRÀCIA (3-12-2026, ella; de moment, el cofre): la gla fa un arc suau girant a poc a poc i frenant, el cofre obre la tapa,
    // la gla hi cau, la tapa es tanca amb un rebot, i la pantalla s'esvaeix abans de canviar (opt.arc, opt.lid, opt.fade)
    if (opt.arc) { setTimeout(() => { const bk = document.querySelector(target), b0 = centre(bk), c = centre(g), N = 40, D = 2100;
      const R = b0.x < c.x - 20 ? 1 : b0.x > c.x + 20 ? -1 : (c.x < innerWidth / 2 ? 1 : -1), cl = x => Math.min(innerWidth - 24, Math.max(24, x)), p1 = {x: cl(c.x + R * 150), y: c.y - 20}, p2 = {x: cl(b0.x + R * 110), y: Math.max(10, b0.y - 150)};   // l'arc fa la volta pel costat contrari a on va, i no surt mai de la pantalla
      const fr = []; for (let i = 0; i <= N; i++) { const t = i / N, e = t < .5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2, u = 1 - e;
        const x = u ** 3 * c.x + 3 * u * u * e * p1.x + 3 * u * e * e * p2.x + e ** 3 * b0.x, y = u ** 3 * c.y + 3 * u * u * e * p1.y + 3 * u * e * e * p2.y + e ** 3 * (b0.y - 4);
        fr.push({transform: `translate(${x - c.x}px,${y - c.y}px) rotate(${R * 360 * e}deg) scale(${1.1 - .9 * e})`, opacity: t > .93 ? (1 - t) / .07 : 1}); }
      g.animate(fr, {duration: D, easing: 'linear', fill: 'forwards'});
      const t0 = performance.now(), tr = setInterval(() => { if (performance.now() - t0 > D - 150) return clearInterval(tr); burst(centre(g), {n: 4, r: 22, ms: 600}); }, 80);
      const lid = opt.lid && document.querySelector(opt.lid); if (lid) { lid.style.transformBox = 'view-box'; lid.style.transformOrigin = '6px 24px'; }
      setTimeout(() => { if (lid) lid.animate([{transform: 'rotate(0)'}, {transform: 'rotate(-40deg)'}], {duration: 380, easing: 'ease-out', fill: 'forwards'}); }, D - 650);
      setTimeout(() => { g.remove();
        if (lid) lid.animate([{transform: 'rotate(-40deg)'}, {transform: 'rotate(5deg)', offset: .55}, {transform: 'rotate(-3deg)', offset: .8}, {transform: 'rotate(0)'}], {duration: 520, easing: 'ease-in', fill: 'forwards'});
        setTimeout(() => { bk.animate([{transform: 'translateY(0)'}, {transform: 'translateY(-12px) scale(1.15)'}, {transform: 'translateY(0) scale(1)'}], {duration: 520, easing: 'ease-out'}); burst(centre(bk), {n: 34, r: 70}); }, 260);
        setTimeout(() => { if (opt.fade) document.body.animate([{opacity: 1}, {opacity: 0}], {duration: 450, easing: 'ease-in', fill: 'forwards'}); setTimeout(() => { location.href = (typeof TEMA !== 'undefined' ? TEMA.u(href) : href); }, opt.fade ? 470 : 0); }, 1300); }, D); }, 3000); return; }
    setTimeout(() => { const bk = (target && document.querySelector(target)) || document.querySelector('.back'), b0 = bk ? centre(bk) : {x: 30, y: 30}, back = {x: b0.x, y: Math.max(b0.y, 34)}, c = centre(g);
      g.animate([{transform: 'translate(0,0) scale(1.1)'}, {transform: `translate(${(back.x - c.x) * .3}px,${(back.y - c.y) * .3 - 50}px) scale(1.2)`, offset: .3},
        {transform: `translate(${back.x - c.x}px,${back.y - c.y}px) scale(.15)`, opacity: .3}], {duration: 1300, easing: 'ease-in', fill: 'forwards'});
      fly(c, back, {n: 28, ms: 1300});
      setTimeout(() => { if (bk && target) { bk.animate([{transform: 'translateY(0)'}, {transform: 'translateY(-14px) scale(1.15)'}, {transform: 'translateY(0)'}], {duration: 500}); burst(centre(bk), {n: 22, r: 60}); } }, 1250);
      setTimeout(() => { location.href = (typeof TEMA !== 'undefined' ? TEMA.u(href) : href); }, target ? 2000 : 1450); }, 3000); };
  // Gla de «fet» (2-12-2026, ella): més petita que la de l'estel; apareix amb espurnes i es queda a la pantalla (tocar-la la treu). No viatja.
  const done = (svg, size = 120) => { if (NOGLA()) svg = CHECK; const g = document.createElement('div'); g.className = 'espgla'; g.innerHTML = svg;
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
  return {fly, burst, centre, calm, prize, done, COIN, CHECK, NOGLA, ding, estel};
})();

// PERSONATGES DEL BOSC (9-12-2026, ella): el BIEL (pit-roig) a Vocabulari, el ROC (tritó) a Gramàtica, la QUERALT (esquirol) a Reptes.
// ESP.guia() = el personatge de l'apartat del tema actual (pantalla final dels jocs, Mira i escolta).
ESP.BIEL = '<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M70 62l24-10-6 16z" fill="#6e4a2f"/><ellipse cx="54" cy="60" rx="30" ry="24" fill="#8a5d3b"/><circle cx="36" cy="40" r="17" fill="#8a5d3b"/><path d="M24 46a18 18 0 0 0 4 30c10 4 22 0 26-8-8-2-14-10-14-22-6-4-12-4-16 0z" fill="#e8643a"/><path d="M22 36l-10 3 10 3z" fill="#3b2a1a"/><circle cx="32" cy="35" r="3.2" fill="#1d1208"/><circle cx="33" cy="34" r="1" fill="#fff"/><path d="M48 84v10M60 84v10" stroke="#5a3d24" stroke-width="3" stroke-linecap="round"/><path d="M58 52c8 2 16 8 18 14" stroke="#6e4a2f" stroke-width="3" fill="none" stroke-linecap="round"/></svg>';
ESP.ROC = '<svg viewBox="0 0 130 70" aria-hidden="true"><path d="M70 40c20 0 40-6 56-22-6 18-22 32-56 32z" fill="#5f6f34"/><ellipse cx="60" cy="42" rx="34" ry="12" fill="#6b7d3a"/><path d="M32 46c10 6 46 6 58 0-8 8-48 8-58 0z" fill="#f08a2c"/><ellipse cx="22" cy="38" rx="16" ry="10" fill="#6b7d3a"/><circle cx="16" cy="33" r="3" fill="#1d1a10"/><circle cx="16.8" cy="32.3" r="1" fill="#fff"/><path d="M40 50l-8 12M46 50l6 12M78 50l-6 12M84 48l8 12" stroke="#5f6f34" stroke-width="5" stroke-linecap="round"/><circle cx="52" cy="36" r="2.4" fill="#3c4720"/><circle cx="66" cy="34" r="2" fill="#3c4720"/><circle cx="80" cy="37" r="2.2" fill="#3c4720"/></svg>';
ESP.QUERALT = `<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M30 86C6 82 4 52 18 38c10-10 26-6 26 8 0 8-8 10-12 6" fill="#c8642a"/><path d="M30 86C10 80 10 56 20 46" fill="none" stroke="#e8935a" stroke-width="4" stroke-linecap="round"/><ellipse cx="58" cy="70" rx="20" ry="22" fill="#d9773a"/><ellipse cx="64" cy="73" rx="10" ry="15" fill="#f6e2c0"/><circle cx="64" cy="40" r="17" fill="#d9773a"/><path d="M52 28l2-14 8 12zM68 26l6-13 4 14z" fill="#b85a24"/><circle cx="70" cy="38" r="3.4" fill="#1a0e06"/><circle cx="71" cy="37" r="1.1" fill="#fff"/><circle cx="80" cy="44" r="2.4" fill="#3a1a08"/><ellipse cx="73" cy="64" rx="6" ry="7" fill="#8a5a2a"/><ellipse cx="73" cy="58" rx="7" ry="3" fill="#5a3416"/></svg>`;
ESP.guia = () => (typeof TEMA !== 'undefined' && TEMA.sec === 'Gramàtica') ? ESP.ROC : ESP.BIEL;
