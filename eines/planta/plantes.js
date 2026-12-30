// v582: tres plantes per al premi d'Aprendre (6 etapes): gira-sol, rosa canina, primavera. Dibuixos propis. viewBox 0 0 200 270, terra a y=248.
window.PLANTES = (() => {
  const G = '#4caf50', V = '#1f6b35', T = '#2e7d32', S = `stroke="${V}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`;
  const terra = '<ellipse cx="100" cy="252" rx="78" ry="16" fill="#8d5a2b"/><ellipse cx="100" cy="246" rx="64" ry="10" fill="#a86d36"/>';
  const at = (x, y, r, s, d) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${d}</g>`;
  const tija = (d, w = 8) => `<path d="${d}" fill="none" stroke="${T}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const cot = (x, y) => at(x, y, -12, 1, `<path d="M0 0Q26 -26 52 -12Q28 8 0 0z" fill="#6cc26a" ${S}/>`) + at(x, y, 12, 1, `<g transform="scale(-1 1)"><path d="M0 0Q26 -26 52 -12Q28 8 0 0z" fill="#6cc26a" ${S}/></g>`);
  const petal = (n, d, c, st, w, ds = 0) => [...Array(n)].map((_, i) => `<path d="${d}" fill="${c}" stroke="${st}" stroke-width="${w}" stroke-linejoin="round" transform="rotate(${ds + i * 360 / n})"/>`).join('');
  const munta = (n, nou, E) => `<svg viewBox="0 0 200 270" aria-hidden="true" style="width:100%;height:100%;display:block;overflow:visible">${terra}${E(n).map(([k, d, o]) => `<g class="${k === n && nou ? 'bnw' : ''}" style="transform-origin:${o || '100px 246px'}">${d}</g>`).join('')}</svg>`;
  // GIRA-SOL: tija recta, fulles grans en forma de cor, una sola flor gran
  const fc = '<path d="M0 0C4 -26 30 -34 62 -16C46 10 16 20 0 0z" fill="' + G + '" ' + S + '/><path d="M2 0Q28 -10 54 -14M20 -6L28 -20M22 -6L32 4" fill="none" stroke="' + V + '" stroke-width="2" stroke-linecap="round"/>';
  const fe = '<g transform="scale(-1 1)">' + fc + '</g>';
  const sol = n => { const h = [0, 218, 192, 162, 132, 104, 92][n], R = [[0, tija(`M100 246V${h}`)]]; if (n === 1) R.push([1, cot(100, 220)]); 
    if (n >= 2) R.push([2, at(100, 214, 4, .8, fc) + at(100, 206, -4, .8, fe)]); if (n >= 3) R.push([3, at(100, 184, -4, .95, fc) + at(100, 172, 4, .95, fe)]); if (n >= 4) R.push([4, at(100, 152, -10, .85, fc) + at(100, 142, 10, .85, fe)]);
    if (n === 5) R.push([5, at(100, 88, 0, 1, petal(9, 'M-7 0Q0 -34 7 0z', '#66bb5a', V, 2.5) + '<circle r="17" fill="#8bc34a" stroke="' + V + '" stroke-width="3"/>' + petal(7, 'M-4 -2Q0 -20 4 -2z', '#ffc928', '#b57a00', 2)), '100px 104px']);
    if (n === 6) R.push([6, at(100, 62, 0, 1, petal(16, 'M-9 -20Q-10 -44 0 -58Q10 -44 9 -20z', '#ffb300', '#a86400', 2.2, 11) + petal(16, 'M-9 -20Q-10 -42 0 -54Q10 -42 9 -20z', '#ffd23f', '#b57a00', 2.2) + '<circle r="26" fill="#6b3e1a" stroke="#4a2810" stroke-width="3"/><circle r="17" fill="#8a5526"/>' + [...Array(12)].map((_, i) => `<circle cx="${21 * Math.cos(i * .5236)}" cy="${21 * Math.sin(i * .5236)}" r="2" fill="#d99a3a"/>`).join('') + [...Array(7)].map((_, i) => `<circle cx="${10 * Math.cos(i * .8976)}" cy="${10 * Math.sin(i * .8976)}" r="1.8" fill="#3f220d"/>`).join('')), '100px 100px']);
    return R; };
  // ROSA CANINA: arbust amb branques corbes, fulles compostes (5 folíols), flors de 5 pètals escotats
  const fol = 'M0 0Q4 -11 18 -9Q28 -6 32 0Q28 6 18 9Q4 11 0 0z', fl = (r, x, y, s = 1) => `<path d="${fol}" transform="translate(${x} ${y}) rotate(${r}) scale(${s})" fill="${G}" stroke="${V}" stroke-width="2.4" stroke-linejoin="round"/>`;
  const comp = `<path d="M0 0H44" stroke="${T}" stroke-width="3" stroke-linecap="round"/>` + fl(-58, 14, 0, .62) + fl(58, 14, 0, .62) + fl(-50, 31, 0, .72) + fl(50, 31, 0, .72) + fl(0, 42, 0, .8);
  const rosa = (s = 1) => `<g transform="scale(${s})">` + petal(5, 'M0 -4C-14 -10 -27 -26 -19 -39C-13 -46 -5 -44 0 -37C5 -44 13 -46 19 -39C27 -26 14 -10 0 -4z', '#f9a8c0', '#c2416b', 2.4) + petal(5, 'M0 -4Q-9 -12 0 -21Q9 -12 0 -4z', '#fff1f4', 'none', 0) + [...Array(12)].map((_, i) => { const a = i * .5236, r = i % 2 ? 14 : 11; return `<path d="M0 0L${r * Math.cos(a)} ${r * Math.sin(a)}" stroke="#e0a019" stroke-width="1.5"/><circle cx="${r * Math.cos(a)}" cy="${r * Math.sin(a)}" r="2.4" fill="#ffc928"/>`; }).join('') + '<circle r="5" fill="#c9d94a" stroke="#8a9a20" stroke-width="1.5"/></g>';
  const pon = `<path d="M0 4C-10 -2 -9 -18 0 -26C9 -18 10 -2 0 4z" fill="#ee7f9f" stroke="#b23a62" stroke-width="2.4"/><path d="M-8 3Q-10 -10 -4 -17M8 3Q10 -10 4 -17M0 5V-12" stroke="${T}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  const can = n => { const R = []; const a = ['', 'M100 246V218', 'M100 246Q100 220 96 196', 'M100 246Q100 205 94 166', 'M100 246Q100 195 92 136', 'M100 246Q100 180 92 104', 'M100 246Q100 180 92 104'][n]; R.push([0, tija(a, 7)]); if (n === 1) R.push([1, cot(100, 220)]);
    if (n >= 2) R.push([2, at(99, 218, -28, .95, comp) + at(98, 208, 205, .95, comp)]);
    if (n >= 3) R.push([3, tija('M98 206Q124 184 142 172', 5) + at(96, 176, -152, .95, comp) + at(130, 180, 18, .8, comp)]);
    if (n >= 4) R.push([4, at(94, 150, -24, .95, comp) + at(142, 172, -40, .8, comp) + tija('M95 172Q70 152 56 142', 5) + at(66, 150, 165, .75, comp)]);
    if (n === 5) R.push([5, at(92, 104, 0, 1.15, pon) + at(56, 140, -22, .85, pon) + at(150, 164, 24, .85, pon)]);
    if (n === 6) R.push([6, at(92, 84, 0, 1.08, rosa()) + at(44, 134, -14, .66, rosa()) + at(158, 146, 16, .7, rosa()), '92px 130px']);
    return R; };
  // PRIMAVERA (Primula): roseta de fulles arrugades arran de terra i una tija amb un pom de flors grogues
  const fp = `<path d="M0 0Q6 -9 20 -12Q26 -19 36 -17Q46 -22 56 -16Q68 -14 70 -2Q68 9 56 11Q46 17 36 12Q26 14 20 8Q6 7 0 0z" fill="${G}" ${S}/><path d="M2 -1Q34 -3 62 -2M20 -2L28 -12M34 -2L42 -13M48 -2L55 -11M22 -1L30 7M36 -1L43 9M50 -1L56 6" fill="none" stroke="#d6f0cf" stroke-width="2" stroke-linecap="round"/>`;
  const pri = (s = 1) => `<g transform="scale(${s})">` + petal(5, 'M0 -2C-9 -7 -16 -18 -10 -26Q-4 -30 0 -23Q4 -30 10 -26C16 -18 9 -7 0 -2z', '#ffe14d', '#c79a00', 2) + petal(5, 'M0 -2L-4 -11L4 -11z', '#ff9d1e', 'none', 0) + '<circle r="3.6" fill="#7fae2e"/></g>';
  const prm = n => { const R = []; if (n === 1) return [[0, tija('M100 246V222', 6)], [1, cot(100, 224)]];
    if (n >= 5) R.push([5, tija(n === 5 ? 'M100 244V136' : 'M100 244V96', 7) + (n === 5 ? [-46, -16, 16, 46].map(r => at(100, 138, r, 1, `<path d="M0 0V-20" stroke="${T}" stroke-width="3"/><path d="M0 -18C-8 -22 -7 -36 0 -42C7 -36 8 -22 0 -18z" fill="#f3d53a" stroke="#b08a00" stroke-width="2"/><path d="M-6 -17Q-6 -27 -3 -30M6 -17Q6 -27 3 -30" stroke="${T}" stroke-width="3" fill="none"/>`)).join('') : '')]);
    if (n === 6) R.push([6, [[-62, 98], [62, 98], [-34, 70], [34, 70], [0, 58]].map(([dx, y]) => `<path d="M100 100Q${100 + dx * .5} ${y + 4} ${100 + dx * .8} ${y}" stroke="${T}" stroke-width="4" fill="none"/>`).join('') + at(50, 98, -30, 1.02, pri()) + at(150, 98, 30, 1.02, pri()) + at(72, 62, -14, 1.08, pri()) + at(128, 62, 14, 1.08, pri()) + at(100, 88, 0, 1.12, pri()) + at(100, 38, 0, 1, pri()), '100px 110px']);
    if (n >= 4) R.push([4, at(100, 244, -62, .98, fp) + at(100, 244, 242, .98, fp)]);
    if (n >= 3) R.push([3, at(100, 245, -38, 1.08, fp) + at(100, 245, 218, 1.08, `<g transform="scale(1 -1)">${fp}</g>`)]);
    R.push([2, at(100, 247, -10, 1.05, fp) + at(100, 247, 190, 1.05, `<g transform="scale(1 -1)">${fp}</g>`)]); return R; };
  return {girasol: (n, nou) => munta(n, nou, sol), canina: (n, nou) => munta(n, nou, can), primavera: (n, nou) => munta(n, nou, prm)};
})();
