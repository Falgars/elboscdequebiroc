// Els 16 colors del Bosc de Quebiroc: paraula, color i dibuix (una taca de pintura)
const COLORS = [
  {w:'vermell', c:'#e63946'}, {w:'blau cel', c:'#6ec6ff'}, {w:'blau marí', c:'#2e4a8a'}, {w:'groc', c:'#ffd60a'},
  {w:'verd clar', c:'#8fdc6a'}, {w:'verd fosc', c:'#1e6b3a'}, {w:'taronja', c:'#ff8c1a'}, {w:'rosa', c:'#ffb0bf'},
  {w:'lila', c:'#d5c0f2'}, {w:'violeta', c:'#7b35b8'}, {w:'marró', c:'#8b5a2b'}, {w:'granat', c:'#a5172f'},
  {w:'negre', c:'#1b1b1b'}, {w:'blanc', c:'#ffffff'}, {w:'gris', c:'#8d99ae'}, {w:'turquesa', c:'#2ed3c6'},
  {w:'daurat', c:'#e8b41e', g:['#fffbe2', '#ffe27a', '#f2bb1c', '#c2860a', '#7a4a02', '#b9800e']}, {w:'platejat', c:'#c0c4cc', g:['#ffffff', '#c0c4cc', '#7d8590']}, {w:'beix', c:'#e9d8b6'}, {w:'fúcsia', c:'#e0218a'}
];
// Words that identify each colour when it is said aloud (without accents); two-word colours go by their second word
const COLOR_SAY = [
  ['vermell', 'bermell', 'vermel', 'bermel'], ['cel', 'sel'], ['mari', 'marina', 'mary'], ['groc', 'grog', 'groch', 'groq'],
  ['clar', 'clara', 'klar'], ['fosc', 'fosca', 'fos', 'fosk'], ['taronja', 'taronga', 'tarongia'], ['rosa', 'rossa'],
  ['lila', 'lilla', 'lilas'], ['violeta', 'violetta', 'bioleta', 'violet', 'violetes'], ['marro', 'maro', 'marron', 'marrom'], ['granat', 'granate', 'granada', 'granad'],
  ['negre', 'negra', 'negro'], ['blanc', 'blanca', 'blan', 'blank', 'blanco'], ['gris', 'griz', 'grisa'], ['turquesa', 'turquessa', 'turkesa'],
  ['daurat', 'dorat', 'daurada', 'dourat'], ['platejat', 'platejada', 'plateat', 'platejad'], ['beix', 'beig', 'beige', 'beish', 'bech'], ['fucsia', 'fuksia', 'fuxia', 'fusia', 'fucsi']
];
const colorCss = i => { const k = COLORS[i]; return k.g ? `linear-gradient(135deg,${k.g.map((c, j) => `${c} ${Math.round(j / (k.g.length - 1) * 100)}%`).join(',')})` : k.c; };
let blobId = 0;
// mix a hex colour towards white (t > 0) or black (t < 0)
const shade = (hex, t) => {
  const n = parseInt(hex.slice(1), 16), to = t > 0 ? 255 : 0, k = Math.abs(t);
  const c = [n >> 16, n >> 8 & 255, n & 255].map(v => Math.round(v + (to - v) * k));
  return '#' + c.map(v => v.toString(16).padStart(2, '0')).join('');
};
// Daurat i platejat: bola de METALL amb reflex de mirall (com una bola de metall polit) i espurnes,
// perquè es distingeixin bé del groc i del gris
const METAL = {16: ['#fff6c2', '#f7cf45', '#e0a514', '#7a4a00', '#c98a0b', '#ffe07a'], 17: ['#ffffff', '#e6eaf0', '#b8c0cc', '#3f4752', '#8d97a5', '#f4f6f9']};
const metal = (m, cls, id) => {
  const spark = (x, y, r) => `<path d="M${x} ${y - r}L${x + r * .28} ${y - r * .28}L${x + r} ${y}L${x + r * .28} ${y + r * .28}L${x} ${y + r}L${x - r * .28} ${y + r * .28}L${x - r} ${y}L${x - r * .28} ${y - r * .28}z" fill="#fff"/>`;
  return `<svg class="${cls}" viewBox="0 0 100 100" role="img" aria-label="Color"><defs>`
    + `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${m[0]}"/><stop offset=".3" stop-color="${m[1]}"/><stop offset=".49" stop-color="${m[2]}"/><stop offset=".5" stop-color="${m[3]}"/><stop offset=".72" stop-color="${m[4]}"/><stop offset="1" stop-color="${m[5]}"/></linearGradient>`
    + `<radialGradient id="${id}e" cx=".4" cy=".38" r=".66"><stop offset=".62" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".38"/></radialGradient></defs>`
    + `<ellipse cx="50" cy="93" rx="30" ry="5" fill="rgba(0,0,0,.15)"/>`
    + `<circle cx="50" cy="48" r="42" fill="url(#${id})" stroke="${m[3]}" stroke-width="1.5"/><circle cx="50" cy="48" r="42" fill="url(#${id}e)"/>`
    + `<ellipse cx="34" cy="28" rx="14" ry="7" fill="#fff" opacity=".95" transform="rotate(-30 34 28)"/>`
    + spark(70, 30, 9) + spark(30, 66, 5.5) + spark(80, 62, 4) + `</svg>`;
};
// 15-12-2026 (ella): dibuixos sense cercle, sense ombra ni fons
try { const st = document.createElement('style'); st.textContent = 'svg.pic{box-shadow:none!important;background:none!important;border-radius:0!important;overflow:visible}'; (document.head || document.documentElement).appendChild(st); } catch {}
// a shiny ball of the colour, lit from the top left, with a reflection
const blob = (i, cls = 'blob', bare) => {   // bare: sense el número (motlle de nombres)
  let k = typeof i === 'object' ? i : COLORS[i]; const id = 'cg' + (++blobId);   // també un objecte {w, c, d} (l'intrús de la roba)
  if (typeof i !== 'object' && METAL[i]) return metal(METAL[i], cls, id);
  if (k.d && bare) k = {c: shade(k.c, -.42)};
  // 15-12-2026 (ella, 2a): una mica de marge perquè els dibuixos es vegin sencers (icones 84 → 74, dibuixos .98 → .92)
  // 15-12-2026 (ella): els DIBUIXOS de Vocabulari (tots menys colors i nombres) van SENSE CERCLE, més grans i amb colors definits i contrastats
  if (!bare && (k.d || k.e)) return `<svg class="${cls} pic" viewBox="0 0 100 100" role="img" aria-label="Dibuix" style="filter:${k.d ? 'saturate(1.3) contrast(1.12)' : 'saturate(1.35) contrast(1.15) drop-shadow(0 0 .7px #3a3f4a) drop-shadow(0 0 .7px #3a3f4a) drop-shadow(0 1.5px 0 rgba(0,0,0,.3))'}">`   /* 15-12-2026: el filtre va a l'svg sencer; posat dins (al <g> o al <text>) alguns mòbils (Safari) tallaven els dibuixos per la meitat */
    + (k.d ? `<g transform="translate(4 3) scale(.92)" stroke="#1d130b" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round">${k.d}</g>`
           : `<text x="50" y="53" text-anchor="middle" dominant-baseline="central" font-size="74">${k.t}</text>`) + `</svg>`;   // llista de jocs: bola de color (el número blanc s'hi llegeix)
  const light = k.d ? '#ffffff' : k.g ? k.g[0] : shade(k.c, k.c === '#ffffff' ? 0 : .45), mid = k.g ? k.g[1] : k.c, dark = k.d ? shade(k.c, -.16) : k.g ? k.g[2] : shade(k.c, k.c === '#ffffff' ? -.22 : -.45);   // k.d: bola clara amb un dibuix (roba, complements)
  return `<svg class="${cls}" viewBox="0 0 100 100" role="img" aria-label="Color"><defs><radialGradient id="${id}" cx=".36" cy=".32" r=".75">${k.g && k.g.length > 3 ? [0, .14, .4, .72, .92, 1].map((o, j) => `<stop offset="${o}" stop-color="${k.g[j]}"/>`).join('') : `<stop offset="0" stop-color="${light}"/><stop offset=".5" stop-color="${mid}"/><stop offset="1" stop-color="${dark}"/>`}</radialGradient></defs>`
    + `<ellipse cx="50" cy="93" rx="30" ry="5" fill="rgba(0,0,0,.15)"/><circle cx="50" cy="48" r="42" fill="url(#${id})" stroke="rgba(0,0,0,.12)" stroke-width="1.5"/>`
    + (k.d && !bare ? `<g transform="translate(15 13) scale(.7)" stroke="#3b2a1e" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">${k.d}</g>` : ((typeof TEMA !== 'undefined' && /^n(\d|alt)/.test(TEMA.id)) || /^[\d.\s\u2011-]+$/.test(String(k.t || '')) ? '' : `<ellipse cx="35" cy="30" rx="13" ry="8" fill="#fff" opacity=".85" transform="rotate(-35 35 30)"/><circle cx="52" cy="22" r="3" fill="#fff" opacity=".7"/>`))   /* 15-12-2026 (ella): les boles dels NOMBRES, sense reflex; 17-12-2026 (ella): també Nombres grans i qualsevol bola amb un número (fora dels temes de nombres) */
    + (k.t && !bare ? `<text x="50" y="50" text-anchor="middle" dominant-baseline="central" font-family="Quicksand,Arial,sans-serif" font-weight="700" font-size="${k.e ? 50 : k.t.length > 4 ? Math.max(11, Math.round(150 / k.t.length)) : k.t.length > 3 ? 32 : k.t.length > 2 ? 40 : k.t.length > 1 ? 44 : 56}" fill="#fff" stroke="${k.e ? 'none' : 'rgba(0,0,0,.35)'}" stroke-width="2" paint-order="stroke">${k.t}</text>` : '') + `</svg>`;
};
// Catalan voice, when the device has one
const CA = {voice: null};
const pickCa = () => { try { CA.voice = speechSynthesis.getVoices().find(v => /^ca(-|_|$)/i.test(v.lang)) || null; } catch { CA.voice = null; } };
try { pickCa(); speechSynthesis.addEventListener('voiceschanged', pickCa); } catch {}
const sayCa = (w, done, rate = .9) => {
  let fin = false; const end = () => { if (fin) return; fin = true; if (done) done(); };
  if (!CA.voice) { setTimeout(end, 700); return; }
  try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(String(w).replace(/ \/ /g, ', ').replace(/\u2011/g, '-')); u.voice = CA.voice; u.lang = CA.voice.lang; u.rate = rate; u.onend = end; u.onerror = end; speechSynthesis.speak(u); setTimeout(end, 2500); }
  catch { end(); }
};

/* 15-12-2026 (ella): alguns dibuixos sortien de la casella → si un dibuix passa de la vora del quadre (0-100),
   el quadre (viewBox) s'eixampla perquè hi càpiga sencer; els que ja hi caben no canvien. */
(function () {
  if (typeof document === 'undefined' || window.__fitPic) return; window.__fitPic = true;
  const fit = s => {
    if (s.__fit) return; let b;
    if (!s.querySelector(':scope > g')) { s.__fit = true; return; }   // només els dibuixos meus; les icones (text) no es toquen
    try { b = s.getBBox(); } catch (e) { return; }
    if (!b || (!b.width && !b.height)) return;
    s.__fit = true;
    const p = 3, x0 = Math.min(0, b.x - p), y0 = Math.min(0, b.y - p), x1 = Math.max(100, b.x + b.width + p), y1 = Math.max(100, b.y + b.height + p);
    if (x0 === 0 && y0 === 0 && x1 === 100 && y1 === 100) return;
    const side = Math.max(x1 - x0, y1 - y0), cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
    s.setAttribute('viewBox', `${(cx - side / 2).toFixed(1)} ${(cy - side / 2).toFixed(1)} ${side.toFixed(1)} ${side.toFixed(1)}`);
  };
  const run = () => document.querySelectorAll('svg.pic').forEach(fit);
  let q = 0; new MutationObserver(() => { if (!q) q = requestAnimationFrame(() => { q = 0; run(); }); }).observe(document.documentElement, {childList: true, subtree: true});
  document.addEventListener('DOMContentLoaded', run);
})();
