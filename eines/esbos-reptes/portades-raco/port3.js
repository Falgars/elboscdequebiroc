/* ESBOSSOS (2-1-2027): portada 1 amb marge petit; a cada botó, dunes ondulades del mateix to que el cercle de la dreta; 3 portes (1-3) i 3 petjades (4-6). No publicat. */
window.PORT3 = n => {
  const K = '#4d2c12', S = `stroke="${K}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"`, A = '#2a6484', B = '#4f97b8';
  const int = (x, y, z, f = '#4a2a00', v = '') => `<text x="${x}" y="${y}" font-family="Quicksand" font-size="${z}" font-weight="700" text-anchor="middle" fill="${f}" ${v}>?</text>`, vora = 'stroke="#4d2c12" stroke-width="7" stroke-linejoin="round" paint-order="stroke"';
  const llum = (x, y, r, o = 1) => `<defs><radialGradient id="hf"><stop stop-color="#fff0b8"/><stop offset=".45" stop-color="#ffe08a" stop-opacity=".6"/><stop offset="1" stop-color="#ffe08a" stop-opacity="0"/></radialGradient></defs><circle cx="${x}" cy="${y}" r="${r}" fill="url(#hf)" opacity="${o}"/>`;
  const peu = (x, y, r, s, m, c = '#fff3d6') => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s * m} ${s})" fill="${c}"><path d="M0 -27C12 -27 15 -12 11 0C9 7 -7 7 -9 0C-14 -13 -11 -27 0 -27z"/><path d="M-8 9H10Q12 24 1 25Q-10 24 -8 9z"/></g>`;
  const oberta = (x, k, q) => `<g transform="translate(${x} 150) scale(${k})"><path d="M-36 0L-74 24H26L36 0z" fill="#ffe9a3" opacity=".85"/><path d="M-46 0V-84A46 46 0 0 1 46 -84V0z" fill="#8a5a2b" ${S}/><path d="M-36 0V-84A36 36 0 0 1 36 -84V0z" fill="#ffe08a" ${S}/>${q}<path d="M36 0V-84Q36 -106 62 -112V18z" fill="#c9503a" ${S}/><path d="M42 -84L56 -92V-56L42 -52zM42 -40L56 -43V-4L42 -8z" fill="none" stroke="#8f2f1f" stroke-width="2.5"/><circle cx="55" cy="-49" r="0"/></g>`;
  const V = {
    /* 2A la porta tancada, amb la llum que s'escapa pel voltant */ 1: llum(316, 84, 92) + `<g transform="translate(316 152)"><path d="M-44 0V-84A44 44 0 0 1 44 -84V0z" fill="#fff3c4" ${S}/><path d="M-36 0V-84A36 36 0 0 1 36 -84V0z" fill="#c9503a" ${S}/><path d="M-12 -119V0M12 -119V0" stroke="#8f2f1f" stroke-width="2.5"/>${int(0, -42, 74, '#ffe08a', vora)}<circle cx="25" cy="-34" r="5" fill="#ffd257" stroke="${K}" stroke-width="2.5"/><path d="M-50 0H50V9H-50z" fill="#8a5a2b" ${S}/></g>`,
    /* 2B oberta de bat a bat, la llum surt per la duna */ 2: oberta(308, .98, int(0, -28, 78, '#a34c12')),
    /* 2C oberta, amb l'interrogant a fora, al mig de la llum */ 3: llum(312, 88, 88, .9) + oberta(308, .98, '<path d="M-34.500 -2V-26Q-12 -38 8 -29T34.500 -32V-2z" fill="#6aa351"/><path d="M-20 -2Q4 -12 -4 -22Q-8 -28 0 -31Q8 -28 8 -20Q10 -10 10 -2z" fill="#fff3d6"/><circle cx="-4" cy="-72" r="19" fill="#fffaf0"/>'),
    /* 6A tres petjades grans que pugen fins a l'interrogant */ 4: peu(262, 146, 50, .88, 1) + peu(302, 148, 38, .88, -1) + peu(302, 104, 30, .8, 1) + int(340, 84, 92, '#ffe08a', vora),
    /* 6B les petjades creuen tota la duna */ 5: [[34, 147, 82, 1], [66, 160, 86, -1], [100, 146, 90, 1], [134, 161, 90, -1], [170, 149, 86, 1], [206, 161, 80, -1], [244, 145, 72, 1], [278, 148, 58, -1]].map(([x, y, r, m]) => peu(x, y, r, .55, m)).join('') + int(322, 116, 116, '#ffe08a', vora),
    /* 6C les petjades porten a la porta (6 + 2) */ 6: [[34, 147, 82, 1], [66, 160, 86, -1], [100, 146, 90, 1], [134, 161, 90, -1], [170, 149, 86, 1], [206, 161, 82, -1], [240, 149, 76, 1]].map(([x, y, r, m]) => peu(x, y, r, .55, m)).join('') + oberta(318, .84, int(0, -28, 78, '#a34c12'))
  };
  const m = document.getElementById('ent'), cs = [...m.querySelectorAll('.rc')], st = document.createElement('style'), P = RDIB;
  const duna = (c, d) => `<path d="${d}" fill="${c}"/>`, cer = c => `<circle cx="306" cy="76" r="98" fill="${c}"/>`;
  cs[0].style.cssText = `--a:${A};--b:#153c52;--t:#fff`;
  cs[0].querySelector('svg').innerHTML = cer(B) + duna(B, 'M-60 148C10 116 70 122 128 142S250 160 300 132S420 120 460 130V260H-60z') + V[n];
  const sv = cs[1].querySelector('svg'); sv.innerHTML = P.raco[0].replace(/(<circle cx="306"[^>]*>)/, '$1' + `<g transform="translate(0 18)">${duna('#ffab63', 'M-60 128C0 150 60 156 120 138S220 114 290 136S400 156 460 140V260H-60z')}</g>`);
  cs[2].querySelector('svg').innerHTML = P.raco[1].replace(/<path d="M-400[^>]*>/, `<g transform="translate(0 212)">${duna('#86c06b', 'M-60 140C0 118 80 116 150 138S260 158 320 142S420 118 460 124V260H-60z')}</g>`);
  st.textContent = '#ent{padding:8px 8px 15px!important;gap:12px!important}.rc{max-height:none!important;border-radius:20px!important;box-shadow:0 5px 0 var(--b)!important}'; document.head.append(st);
};
