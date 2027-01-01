/* REPTES, LA PANTALLA D'ENTRADA (31-12-2026, v587; dibuixos a reptes-dib.js, fets per eines/esbos-reptes/app.py).
   BOSC: el roure de nit, dos rètols penjats i la bústia a terra (bandereta amunt i carta = repte nou; avall = ja fet). RACÓ: tres targetes grans.
   La llista d'abans (targetes i carpetes una sota l'altra) és guardada a reptes.html, dins de <template id="vell">. */
(() => {
  const P = window.RDIB, main = document.getElementById('ent'), PRES = !!(window.NIV && NIV.pres), T = PRES ? '#8a5a2b' : '#222c60';
  document.documentElement.style.setProperty('--c', T); const mt = document.querySelector('meta[name=theme-color]'); if (mt) mt.content = T;
  document.body.classList.add(PRES ? 'eraco' : 'ebosc');
  const dn = d => Math.floor((d.getTime() - d.getTimezoneOffset() * 6e4) / 864e5);   // el mateix dia que reptes-dia.html
  const nova = () => PRES || !window.HDIES || HDIES.nou();   // v621: L'AVENTURA DE LA SETMANA: hi ha un capítol nou per fer
  const desti = () => 'historia.html';   // v621: bústia = l'aventura de la setmana (al bosc); al racó, els jocs a part. Abans: reptes-dia.html#avui.   // v589: la bústia, sempre la carta d'avui (abans, si ja era feta, els dies anteriors)
  const quiet = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  let busy = false;
  const vora = () => { const h = document.querySelector('header'), b = document.querySelector('.tabbar'); const y0 = Math.round(h.getBoundingClientRect().bottom), y1 = b ? Math.round(b.getBoundingClientRect().top) : innerHeight; main.style.top = y0 + 'px'; main.style.height = Math.max(300, y1 - y0 + 2) + 'px'; return [main.clientWidth, main.clientHeight]; };

  const bosc = () => { const [w, h] = vora(), H = Math.max(440, 390 * h / w), b = H - 564, t = Math.max(-.3, Math.min(1, (H - 469) / 95)), e = Math.max(0, Math.min(130, H - 564));
    const cp = -34 * (1 - t), s = .86 + .14 * t, y1 = 92 + 44 * t + .3 * e, y2 = 182 + 68 * t + .5 * e, X = 251, cx = x => X + (x - X) * s;
    const corda = x => `<rect x="${x - 3.75}" y="${40 + cp}" width="7.5" height="${y2 - 30 - cp - 40}" fill="url(#rcorda)"/>`;
    const retol = (d, cy, y, href, nom) => `<a href="${href}" aria-label="${nom}" class="rt"><g transform="translate(${X} ${y}) scale(${s}) translate(${-X} ${-cy})">${d}</g></a>`;
    main.innerHTML = `<svg viewBox="0 0 390 ${H}" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" class="${nova() ? 'nova' : 'feta'}">${P.defs}<defs><pattern id="rcorda" width="7.5" height="5" patternUnits="userSpaceOnUse" patternTransform="translate(${cx(132) - 3.75} 0)"><rect width="7.5" height="5" fill="#6b4420"/><rect x="1.45" width="4.6" height="5" fill="#d9b277"/><path d="M1.75 1l4 3" stroke="#a87b42" stroke-width="1.3"/></pattern></defs>
      <rect width="390" height="${H}" fill="#222c60"/><rect width="390" height="${H - 164}" fill="url(#cap)"/>${P.estels}<g transform="translate(0 ${b})">${P.terra}${P.tronc}</g>
      ${corda(cx(132))}<g transform="translate(${cx(367) - cx(132)} 0)">${corda(cx(132))}</g><g transform="translate(0 ${cp})">${P.branca}</g>
      <g transform="translate(0 ${y2 - 250})">${P.fanal}</g>
      ${retol(P.r1, 136, y1, 'reptes-jocs.html', 'Seguim jugant')}${retol(P.r2, 250, y2, 'reptes-curiositats.html', 'Curiositats')}
      <a href="${desti()}" aria-label="El misteri de la setmana${nova() ? ': hi ha un capítol nou' : ''}" class="rt rbus"><g transform="translate(0 ${b})"><rect x="0" y="330" width="390" height="234" fill="#000" opacity="0"/>${P.bustia}${P.repte}</g></a>
      <a href="historia.html" aria-label="El cau de la Queralt: tots els misteris" class="rt rfor"><g transform="translate(0 ${b})"><rect x="0" y="346" width="150" height="140" fill="#000" opacity="0"/>${P.forat}</g></a>
      <g transform="translate(0 ${b})" pointer-events="none"><g class="rq" opacity="0">${P.queralt}</g><g class="rvol" opacity="0">${P.sobre}</g>${P.cuques.map(([x, y], i) => `<g class="cu c${i}"><circle cx="${x}" cy="${y}" r="15" fill="url(#glow)"/><circle cx="${x}" cy="${y}" r="2.8" fill="#fff6c2"/></g>`).join('')}</g></svg>`;
    main.querySelector('.rbus').addEventListener('click', ev => { if (!nova() || quiet() || !main.animate) return; ev.preventDefault(); if (busy) return; busy = true; carta(); });
    main.querySelector('.rfor').addEventListener('click', ev => { if (busy) ev.preventDefault(); }); };   // v589: el forat (prestatge dels sobres) = les cartes d'altres dies; la bústia = la d'avui

  // Tocar la bústia: la bandereta baixa, la carta salta, la Queralt surt del forat, l'agafa i torna a entrar → s'obre el repte (~2 s)
  const carta = () => { const $ = c => main.querySelector(c), q = $('.rq'), v = $('.rvol'), go = () => { location.href = desti(); }; setTimeout(go, 2300);
    try { ESP.ding(); } catch {} $('svg').classList.replace('nova', 'feta'); $('.rq0').style.opacity = 0;
    const f = {fill: 'forwards', easing: 'ease-in-out'}, m = (x, y, s = 1, r = 0) => `translate(${x}px,${y}px) scale(${s}) rotate(${r}deg)`;
    v.animate([{transform: m(286, 360, .9), opacity: 1}, {transform: m(272, 310, 1.25, -8), opacity: 1, offset: .3}, {transform: m(236, 400, .8, -4), opacity: 1, offset: .5}, {transform: m(98, 412, .7), opacity: 1, offset: .9}, {transform: m(82, 393, .45), opacity: 1}], {duration: 1950, ...f});
    q.animate([{transform: m(84, 470, .95), opacity: 1}, {transform: m(140, 452, 1), opacity: 1, offset: .2}, {transform: m(196, 482, 1.05), opacity: 1, offset: .45}, {transform: m(196, 482, 1.05), opacity: 1, offset: .52}, {transform: m(196, 482, 1.05).replace('scale(1.05)', 'scale(-1.05,1.05)'), opacity: 1, offset: .54}, {transform: m(138, 450, 1).replace('scale(1)', 'scale(-1,1)'), opacity: 1, offset: .75}, {transform: m(82, 468, .9).replace('scale(0.9)', 'scale(-.9,.9)'), opacity: 1, offset: .93}, {transform: m(82, 468, .5).replace('scale(0.5)', 'scale(-.5,.5)'), opacity: 0}], {duration: 1950, ...f});
    main.animate([{opacity: 1}, {opacity: 1, offset: .87}, {opacity: 0}], {duration: 2300, fill: 'forwards'}); };

  const raco = () => { vora(); const L = [['historia.html', 'El misteri<br>de la setmana', 'El misteri de la setmana', '#2c5468', '#1b3a4a', '#fff3d6'], ['reptes-jocs.html', 'Seguim<br>jugant', 'Seguim jugant', '#f28c3a', '#b85a18', '#3d1a00'], ['reptes-curiositats.html', 'Curiositats', 'Curiositats', '#69a850', '#3f7426', '#fff']];   // v626 (ella): el misteri, la primera targeta; els jocs a part, a dins dels misteris
    const LLIB = '<defs><radialGradient id="mlu"><stop stop-color="#ffe9a3"/><stop offset=".3" stop-color="#ffd257" stop-opacity=".75"/><stop offset="1" stop-color="#ffd257" stop-opacity="0"/></radialGradient><linearGradient id="mpl" x2="1"><stop stop-color="#fff6df"/><stop offset="1" stop-color="#f0dcae"/></linearGradient><linearGradient id="mpr" x2="1"><stop stop-color="#ecd6a4"/><stop offset=".35" stop-color="#fff6df"/></linearGradient></defs><rect x="-700" y="-60" width="1200" height="320" fill="#2c5468"/><circle cx="324" cy="76" r="98" fill="url(#mlu)"/><path d="M-700 142H500V260H-700z" fill="#8a5a2b"/><path d="M-700 142H500v5H-700z" fill="#b57a42"/>'
      + '<g transform="translate(324 120) scale(.84)" stroke="#4d2c12" stroke-width="3" stroke-linejoin="round"><path d="M-54 -13V31Q-26 23 0 33Q26 23 54 31V-13z" fill="#b8472a"/><path d="M0 26Q-22 12 -49 21V-24Q-22 -32 0 -17z" fill="url(#mpl)"/><path d="M0 26Q22 12 49 21V-24Q22 -32 0 -17z" fill="url(#mpr)"/><path d="M-40 -12Q-24 -16 -10 -8M-40 -1Q-24 -5 -10 3M-40 10Q-26 6 -14 11M40 -12Q24 -16 10 -8M40 -1Q24 -5 10 3M40 10Q26 6 14 11" fill="none" stroke="#b79a68" stroke-width="2.5" stroke-linecap="round"/></g>'
      + '<text x="324" y="84" font-family="Quicksand" font-weight="700" font-size="76" text-anchor="middle" fill="#fffaf0" stroke="#a34c12" stroke-width="7" stroke-linejoin="round" paint-order="stroke">?</text><g fill="#fff3c4" transform="translate(40 8) scale(.9)"><circle cx="272" cy="62" r="3.5"/><circle cx="283" cy="34" r="2.5"/><circle cx="352" cy="28" r="3"/><circle cx="360" cy="62" r="3.5"/><circle cx="262" cy="86" r="2.2"/><circle cx="344" cy="80" r="2.2"/></g>';
    main.innerHTML = `<svg width="0" height="0" style="position:absolute">${P.defs}</svg>` + L.map((l, i) => `<a class="rc" href="${l[0]}" aria-label="${l[2]}" style="--a:${l[3]};--b:${l[4]};--t:${l[5]}"><svg viewBox="16 0 358 168" preserveAspectRatio="xMaxYMid meet" class="${nova() ? 'nova' : 'feta'}" aria-hidden="true">${i ? P.raco[i - 1] : LLIB}</svg><strong>${l[1]}</strong></a>`).join(''); };

  const posa = () => { if (busy) return; (PRES ? raco : bosc)(); };
  posa(); let W = innerWidth, HH = innerHeight; const canvi = () => { if (innerWidth === W && innerHeight === HH) return; W = innerWidth; HH = innerHeight; posa(); };
  addEventListener('resize', canvi); addEventListener('load', () => { posa(); });
  addEventListener('pageshow', e => { if (e.persisted) { busy = false; main.getAnimations && main.getAnimations().forEach(a => a.cancel()); posa(); } });
})();
