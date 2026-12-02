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
  const prize = (svg, href, target) => { const g = document.createElement('div'); g.innerHTML = svg;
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
    setTimeout(() => { const bk = (target && document.querySelector(target)) || document.querySelector('.back'), b0 = bk ? centre(bk) : {x: 30, y: 30}, back = {x: b0.x, y: Math.max(b0.y, 34)}, c = centre(g);
      g.animate([{transform: 'translate(0,0) scale(1.1)'}, {transform: `translate(${(back.x - c.x) * .3}px,${(back.y - c.y) * .3 - 50}px) scale(1.2)`, offset: .3},
        {transform: `translate(${back.x - c.x}px,${back.y - c.y}px) scale(.15)`, opacity: .3}], {duration: 1300, easing: 'ease-in', fill: 'forwards'});
      fly(c, back, {n: 28, ms: 1300});
      setTimeout(() => { if (bk && target) { bk.animate([{transform: 'translateY(0)'}, {transform: 'translateY(-14px) scale(1.15)'}, {transform: 'translateY(0)'}], {duration: 500}); burst(centre(bk), {n: 22, r: 60}); } }, 1250);
      setTimeout(() => { location.href = href; }, target ? 2000 : 1450); }, 3000); };
  // Gla de «fet» (2-12-2026, ella): més petita que la de l'estel; apareix amb espurnes i es queda a la pantalla (tocar-la la treu). No viatja.
  const done = (svg, size = 120) => { const g = document.createElement('div'); g.className = 'espgla'; g.innerHTML = svg;
    g.style.cssText = `position:fixed;z-index:9000;left:50%;top:42%;width:${size}px;height:${size}px;margin:${-size / 2}px 0 0 ${-size / 2}px;filter:drop-shadow(0 0 16px rgba(255,214,90,.9));cursor:pointer`;
    g.firstElementChild.style.cssText = 'width:100%;height:100%;display:block'; document.body.appendChild(g);
    g.animate([{transform: 'scale(.05)', opacity: 0}, {transform: 'scale(1.15)', opacity: 1, offset: .7}, {transform: 'scale(1)'}], {duration: 1000, easing: 'ease-out', fill: 'forwards'});
    setTimeout(() => burst(centre(g), {n: 30, r: 100}), 650);
    g.addEventListener('click', () => g.remove()); return g; };
  return {fly, burst, centre, calm, prize, done};
})();
