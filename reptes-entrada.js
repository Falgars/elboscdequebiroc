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

  /* v628 (ella): EL CARRETÓ a la dreta, la bústia amb el seu rètol a l'esquerra i les flors a la dreta; sense forat ni Queralt. Sense reptes-carreto.js, surt la portada d'abans (forat, Queralt i bústia a la dreta) */
  const CAR = window.CARRETO || '', BX = CAR ? -187 : 0, FL = [[222, 527], [258, 543], [306, 527], [352, 542]], F0 = [[26, 524], [58, 540], [94, 526], [130, 542]];
  const terra = () => !CAR ? P.terra : P.terra.replace(/(?:<circle[^>]*\/>){28}$/, t => { const c = t.match(/<circle[^>]*\/>/g); return FL.map(([x, y], i) => `<g transform="translate(${x - F0[i][0]} ${y - F0[i][1]})">${c.slice(i * 7, i * 7 + 7).join('')}</g>`).join(''); });

  /* v629 (ella): A VEGADES CARTA, A VEGADES PAQUET (crema, lligat amb cordill marró): dilluns, paquet (comença un misteri); els altres dies, carta */
  const PAQ = '<g transform="rotate(-5)"><rect x="-25" y="-22" width="50" height="39" rx="3" fill="#f3dfb2" stroke="#8a5a2b" stroke-width="2.5"/><path d="M-25 -22h50v8h-50z" fill="#fff" opacity=".35"/><path d="M0 -22V17M-25 -3H25" stroke="#7a4b23" stroke-width="3.2"/><path d="M0 -22C-5 -34 -18 -33 -15 -26C-13 -21 -5 -21 0 -22C5 -34 18 -33 15 -26C13 -21 5 -21 0 -22" fill="none" stroke="#7a4b23" stroke-width="3" stroke-linejoin="round"/></g>';
  const CARTA = P.sobre.replace('translate(2 -16)', 'translate(0 0)'), paquet = () => !!(window.HDIES && HDIES.seg(HDIES.ara()) === 0), COSA = () => paquet() ? PAQ : CARTA;
  const bustia = () => CAR && paquet() ? P.bustia.replace(/(<g class="rcarta">)<g transform="translate\(0 -30\)[\s\S]*?<\/g>/, `$1<g transform="translate(0 -37)">${PAQ}</g>`) : P.bustia;

  const bosc = () => { const [w, h] = vora(), H = Math.max(440, 390 * h / w), b = H - 564, t = Math.max(-.3, Math.min(1, (H - 469) / 95)), e = Math.max(0, Math.min(130, H - 564));
    const cp = -34 * (1 - t), s = .86 + .14 * t, y1 = 92 + 44 * t + .3 * e, y2 = 182 + 68 * t + .5 * e, X = 251, cx = x => X + (x - X) * s;
    const corda = x => `<rect x="${x - 3.75}" y="${40 + cp}" width="7.5" height="${y2 - 30 - cp - 40}" fill="url(#rcorda)"/>`;
    const retol = (d, cy, y, href, nom) => `<a href="${href}" aria-label="${nom}" class="rt"><g transform="translate(${X} ${y}) scale(${s}) translate(${-X} ${-cy})">${d}</g></a>`;
    main.innerHTML = `<svg viewBox="0 0 390 ${H}" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" class="${nova() ? 'nova' : 'feta'}">${P.defs}<defs><pattern id="rcorda" width="7.5" height="5" patternUnits="userSpaceOnUse" patternTransform="translate(${cx(132) - 3.75} 0)"><rect width="7.5" height="5" fill="#6b4420"/><rect x="1.45" width="4.6" height="5" fill="#d9b277"/><path d="M1.75 1l4 3" stroke="#a87b42" stroke-width="1.3"/></pattern></defs>
      <rect width="390" height="${H}" fill="#222c60"/><rect width="390" height="${H - 164}" fill="url(#cap)"/>${P.estels}<g transform="translate(0 ${b})">${terra()}${P.tronc}</g>
      ${CAR ? `<g transform="translate(0 ${b})" class="rq1" opacity="0"><g>${P.queralt}</g></g>` : ''}${corda(cx(132))}<g transform="translate(${cx(367) - cx(132)} 0)">${corda(cx(132))}</g><g transform="translate(0 ${cp})">${P.branca}</g>
      <g transform="translate(0 ${y2 - 250})">${P.fanal}</g>${CAR ? `<g transform="translate(0 ${b})">${CAR}</g>` : ''}
      ${retol(P.r1, 136, y1, 'reptes-jocs.html', 'Seguim jugant')}${retol(P.r2, 250, y2, 'reptes-curiositats.html', 'Curiositats')}
      <a href="${desti()}" aria-label="El misteri de la setmana${nova() ? ': hi ha un capítol nou' : ''}" class="rt rbus"><g transform="translate(0 ${b})"><rect x="0" y="330" width="390" height="234" fill="#000" opacity="0"/><g transform="translate(${BX} 0)">${bustia()}${P.repte}</g></g></a>
      ${CAR ? '' : `<a href="historia.html" aria-label="El cau de la Queralt: tots els misteris" class="rt rfor"><g transform="translate(0 ${b})"><rect x="0" y="346" width="150" height="140" fill="#000" opacity="0"/>${P.forat}</g></a>`}
      <g transform="translate(0 ${b})" pointer-events="none"><g class="rq" opacity="0">${P.queralt}${CAR ? `<g class="rqi" transform="translate(27 -33) scale(.84)">${COSA()}</g>` : ''}</g><g class="rvol" opacity="0">${CAR ? COSA() : P.sobre}</g>${P.cuques.map(([x, y], i) => `<g class="cu c${i}"><circle cx="${x}" cy="${y}" r="15" fill="url(#glow)"/><circle cx="${x}" cy="${y}" r="2.8" fill="#fff6c2"/></g>`).join('')}</g></svg>`;
    main.querySelector('.rbus').addEventListener('click', ev => { if (!nova() || quiet() || !main.animate) return; ev.preventDefault(); if (busy) return; busy = true; carta(); });
    if (!CAR) main.querySelector('.rfor').addEventListener('click', ev => { if (busy) ev.preventDefault(); }); };   // v589: el forat (prestatge dels sobres) = les cartes d'altres dies; la bústia = la d'avui

  // Tocar la bústia: la bandereta baixa, la carta salta, la Queralt surt del forat, l'agafa i torna a entrar → s'obre el repte (~2 s)
  const carta = () => { const $ = c => main.querySelector(c), q = $('.rq'), v = $('.rvol'), go = () => { location.href = desti(); }; tg = setTimeout(go, 2300);
    try { ESP.ding(); } catch {} $('svg').classList.replace('nova', 'feta'); if (!CAR) $('.rq0').style.opacity = 0;
    const f = {fill: 'forwards', easing: 'ease-in-out'}, m = (x, y, s = 1, r = 0) => `translate(${x}px,${y}px) scale(${s}) rotate(${r}deg)`;
    if (CAR) { /* v629 (ella): la Queralt baixa corrent pel tronc, agafa la carta o el paquet de la bústia, corre fins al carretó i el deixa al taulell (~2,7 s). (v628: la carta hi volava sola) */
      const T = 2700, B = 564 - +$('svg').viewBox.baseVal.height, q1 = $('.rq1').firstElementChild, k = (ms, x, y, s = .8, r = 0, o = 1) => ({offset: ms / T, opacity: o, transform: m(x, y, s, r)}), op = {duration: T, fill: 'forwards'};
      const y0 = Math.max(60, B + 70); $('.rq1').setAttribute('opacity', 1);
      q1.animate([k(0, 62, y0 - 60, .72, 90), k(150, 70, y0 + 20, .72, 84), k(300, 62, y0 + 100, .72, 94), k(440, 72, 262, .72, 86), k(540, 84, 318, .76, 40), k(600, 96, 357, .8, 0), k(601, 96, 357, .8, 0, 0), k(T, 96, 357, .8, 0, 0)], op);
      q.animate([k(0, 96, 357, .8, 0, 0), k(599, 96, 357, .8, 0, 0), k(600, 96, 357), k(700, 96, 362, .8, 8), k(840, 96, 357), k(940, 112, 338, .8, -14), k(1120, 158, 496, .8, 12), k(1210, 176, 478, .8, -8), k(1300, 194, 500, .8, 6), k(1390, 207, 480, .8, -8), k(1480, 218, 500, .8, 4), k(1640, 222, 424, .74, -12), k(1760, 236, 441, .68, 0), k(1900, 236, 441, .68, 10), k(2060, 236, 441, .68, 0), k(2180, 236, 433, .68, 0), k(2300, 236, 441, .68, 0), k(T, 236, 441, .68, 0)], op);
      $('.rcarta').style.display = 'block'; $('.rcarta').animate([{opacity: 1}, {opacity: 1, offset: 719 / T}, {opacity: 0, offset: 720 / T}, {opacity: 0}], op);
      $('.rqi').animate([{opacity: 0}, {opacity: 0, offset: 719 / T}, {opacity: 1, offset: 720 / T}, {opacity: 1, offset: 1899 / T}, {opacity: 0, offset: 1900 / T}, {opacity: 0}], op);
      v.animate([k(0, 258, 421, .57, 0, 0), k(1899, 258, 421, .57, 0, 0), k(1900, 258, 421, .57), k(2020, 274, 412, .62), k(2140, 284, 426, .66), k(T, 284, 426, .66)], op);
      clearTimeout(tg); setTimeout(go, T + 50); return main.animate([{opacity: 1}, {opacity: 1, offset: .9}, {opacity: 0}], op); }
    v.animate([{transform: m(286, 360, .9), opacity: 1}, {transform: m(272, 310, 1.25, -8), opacity: 1, offset: .3}, {transform: m(236, 400, .8, -4), opacity: 1, offset: .5}, {transform: m(98, 412, .7), opacity: 1, offset: .9}, {transform: m(82, 393, .45), opacity: 1}], {duration: 1950, ...f});
    q.animate([{transform: m(84, 470, .95), opacity: 1}, {transform: m(140, 452, 1), opacity: 1, offset: .2}, {transform: m(196, 482, 1.05), opacity: 1, offset: .45}, {transform: m(196, 482, 1.05), opacity: 1, offset: .52}, {transform: m(196, 482, 1.05).replace('scale(1.05)', 'scale(-1.05,1.05)'), opacity: 1, offset: .54}, {transform: m(138, 450, 1).replace('scale(1)', 'scale(-1,1)'), opacity: 1, offset: .75}, {transform: m(82, 468, .9).replace('scale(0.9)', 'scale(-.9,.9)'), opacity: 1, offset: .93}, {transform: m(82, 468, .5).replace('scale(0.5)', 'scale(-.5,.5)'), opacity: 0}], {duration: 1950, ...f});
    main.animate([{opacity: 1}, {opacity: 1, offset: .87}, {opacity: 0}], {duration: 2300, fill: 'forwards'}); };

  const raco = () => { vora(); const L = [['historia.html', 'El misteri<br>de la setmana', 'El misteri de la setmana', '#2a6484', '#153c52', '#fff'], ['reptes-jocs.html', 'Seguim<br>jugant', 'Seguim jugant', '#f28c3a', '#b85a18', '#3d1a00'], ['reptes-curiositats.html', 'Curiositats', 'Curiositats', '#69a850', '#3f7426', '#fff']];   // v626 (ella): el misteri, la primera targeta; els jocs a part, a dins dels misteris
    /* v627 (ella): dos tons a cada botó i una DUNA ondulada del mateix to que el cercle de la dreta; el misteri = petjades que hi caminen fins a l'interrogant. (Abans, v626, llibre obert amb llum: eines/esbos-reptes/portades-raco/llibre-v626.txt; altres dibuixos, al mateix lloc) */
    const duna = (c, d, y = 0) => `<path d="${d}" fill="${c}"${y ? ` transform="translate(0 ${y})"` : ''}/>`;
    const peu = ([x, y, r, m]) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${.55 * m} .55)" fill="#fff3d6"><path d="M0 -27C12 -27 15 -12 11 0C9 7 -7 7 -9 0C-14 -13 -11 -27 0 -27z"/><path d="M-8 9H10Q12 24 1 25Q-10 24 -8 9z"/></g>`;
    const MIST = '<circle cx="306" cy="76" r="98" fill="#4f97b8"/>' + duna('#4f97b8', 'M-60 148C10 116 70 122 128 142S250 160 300 132S420 120 460 130V300H-60z') + [[-32, 148, 84, 1], [2, 160, 86, -1], [34, 147, 82, 1], [66, 160, 86, -1], [100, 146, 90, 1], [134, 161, 90, -1], [170, 149, 86, 1], [206, 161, 80, -1], [241, 147, 70, 1], [273, 152, 54, -1], [292, 127, 34, 1]].map(peu).join('') + '<text x="326" y="108" font-family="Quicksand" font-size="116" font-weight="700" text-anchor="middle" fill="#ffe08a" stroke="#4d2c12" stroke-width="7" stroke-linejoin="round" paint-order="stroke">?</text>';
    const DIB = [MIST, P.raco[0].replace(/(<circle cx="306"[^>]*>)/, '$1' + duna('#ffab63', 'M-60 146C0 168 60 174 120 156S220 132 290 150S400 140 460 130V300H-60z')), P.raco[1].replace(/<path d="M-400[^>]*>/, duna('#86c06b', 'M-60 140C0 118 80 116 150 138S260 158 320 142S420 118 460 124V300H-60z', 212))];
    main.innerHTML = `<svg width="0" height="0" style="position:absolute">${P.defs}</svg>` + L.map((l, i) => `<a class="rc" href="${l[0]}" aria-label="${l[2]}" style="--a:${l[3]};--b:${l[4]};--t:${l[5]}"><svg viewBox="16 0 358 168" preserveAspectRatio="xMaxYMid meet" class="${nova() ? 'nova' : 'feta'}" aria-hidden="true">${DIB[i]}</svg><strong>${l[1]}</strong></a>`).join(''); };

  const posa = () => { if (busy) return; (PRES ? raco : bosc)(); };
  posa(); let W = innerWidth, HH = innerHeight; const canvi = () => { if (innerWidth === W && innerHeight === HH) return; W = innerWidth; HH = innerHeight; posa(); };
  addEventListener('resize', canvi); addEventListener('load', () => { posa(); });
  addEventListener('pageshow', e => { if (e.persisted) { busy = false; main.getAnimations && main.getAnimations().forEach(a => a.cancel()); posa(); } });
})();
