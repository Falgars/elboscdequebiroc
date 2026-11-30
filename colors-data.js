// Els 16 colors del Bosc de Quebiroc: paraula, color i dibuix (una taca de pintura)
const COLORS = [
  {w:'vermell', c:'#e63946'}, {w:'blau cel', c:'#6ec6ff'}, {w:'blau marí', c:'#1b2f6b'}, {w:'groc', c:'#ffd60a'},
  {w:'verd clar', c:'#8fdc6a'}, {w:'verd fosc', c:'#1e6b3a'}, {w:'taronja', c:'#ff8c1a'}, {w:'rosa', c:'#ff7eb6'},
  {w:'lila', c:'#c39bea'}, {w:'morat', c:'#6a2c91'}, {w:'marró', c:'#8b5a2b'}, {w:'granat', c:'#a5172f'},
  {w:'negre', c:'#1b1b1b'}, {w:'blanc', c:'#ffffff'}, {w:'gris', c:'#8d99ae'}, {w:'turquesa', c:'#2ed3c6'},
  {w:'daurat', c:'#e8b41e', ring:true, g:['#fffbe2', '#ffe27a', '#f2bb1c', '#c2860a', '#7a4a02', '#b9800e']}, {w:'platejat', c:'#c0c4cc', ring:true, g:['#ffffff', '#c0c4cc', '#7d8590']}, {w:'beix', c:'#e9d8b6'}, {w:'fúcsia', c:'#e0218a'}
];
// Words that identify each colour when it is said aloud (without accents); two-word colours go by their second word
const COLOR_SAY = [
  ['vermell', 'bermell', 'vermel', 'bermel'], ['cel', 'sel'], ['mari', 'marina', 'mary'], ['groc', 'grog', 'groch', 'groq'],
  ['clar', 'clara', 'klar'], ['fosc', 'fosca', 'fos', 'fosk'], ['taronja', 'taronga', 'tarongia'], ['rosa', 'rossa'],
  ['lila', 'lilla', 'lilas'], ['morat', 'murat', 'morada', 'morad'], ['marro', 'maro', 'marron', 'marrom'], ['granat', 'granate', 'granada', 'granad'],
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
// Daurat i platejat: un anell d'or o de plata (s'entén millor que una bola)
const ring = (k, cls, id) => {
  const g = k.g.length > 3 ? [k.g[0], k.g[1], k.g[2], k.g[3], k.g[4]] : [k.g[0], k.g[0], k.g[1], k.g[2], k.g[2]];
  const stops = g.map((c, j) => `<stop offset="${j / 4}" stop-color="${c}"/>`).join('');
  const band = 'M50 8a42 42 0 1 0 .01 0zM50 24a26 26 0 1 1-.01 0z';
  return `<svg class="${cls}" viewBox="0 0 100 100" role="img" aria-label="Color"><defs>`
    + `<linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1">${stops}</linearGradient>`
    + `<linearGradient id="${id}i" x1="1" y1="1" x2="0" y2="0">${stops}</linearGradient></defs>`
    + `<ellipse cx="50" cy="95" rx="30" ry="4.5" fill="rgba(0,0,0,.15)"/>`
    + `<path d="${band}" fill="url(#${id})" fill-rule="evenodd" stroke="${g[4]}" stroke-width="1.5"/>`
    + `<circle cx="50" cy="50" r="26" fill="none" stroke="url(#${id}i)" stroke-width="4"/>`
    + `<path d="M22 36a32 32 0 0 1 24-21" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".8"/>`
    + `<path d="M74 74a32 32 0 0 1-14 9" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".45"/>`
    + `<path d="M80 14l2.4 6.6 6.6 2.4-6.6 2.4-2.4 6.6-2.4-6.6-6.6-2.4 6.6-2.4z" fill="#fff" opacity=".95"/></svg>`;
};
// a shiny ball of the colour, lit from the top left, with a reflection
const blob = (i, cls = 'blob') => {
  const k = COLORS[i], id = 'cg' + (++blobId);
  if (k.ring) return ring(k, cls, id);
  const light = k.g ? k.g[0] : shade(k.c, k.c === '#ffffff' ? 0 : .45), mid = k.g ? k.g[1] : k.c, dark = k.g ? k.g[2] : shade(k.c, k.c === '#ffffff' ? -.22 : -.45);
  return `<svg class="${cls}" viewBox="0 0 100 100" role="img" aria-label="Color"><defs><radialGradient id="${id}" cx=".36" cy=".32" r=".75">${k.g && k.g.length > 3 ? [0, .14, .4, .72, .92, 1].map((o, j) => `<stop offset="${o}" stop-color="${k.g[j]}"/>`).join('') : `<stop offset="0" stop-color="${light}"/><stop offset=".5" stop-color="${mid}"/><stop offset="1" stop-color="${dark}"/>`}</radialGradient></defs>`
    + `<ellipse cx="50" cy="93" rx="30" ry="5" fill="rgba(0,0,0,.15)"/><circle cx="50" cy="48" r="42" fill="url(#${id})" stroke="rgba(0,0,0,.12)" stroke-width="1.5"/>`
    + `<ellipse cx="35" cy="30" rx="13" ry="8" fill="#fff" opacity=".85" transform="rotate(-35 35 30)"/><circle cx="52" cy="22" r="3" fill="#fff" opacity=".7"/></svg>`;
};
// Catalan voice, when the device has one
const CA = {voice: null};
const pickCa = () => { try { CA.voice = speechSynthesis.getVoices().find(v => /^ca(-|_|$)/i.test(v.lang)) || null; } catch { CA.voice = null; } };
try { pickCa(); speechSynthesis.addEventListener('voiceschanged', pickCa); } catch {}
const sayCa = (w, done, rate = .9) => {
  let fin = false; const end = () => { if (fin) return; fin = true; if (done) done(); };
  if (!CA.voice) { setTimeout(end, 700); return; }
  try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(w); u.voice = CA.voice; u.lang = CA.voice.lang; u.rate = rate; u.onend = end; u.onerror = end; speechSynthesis.speak(u); setTimeout(end, 2500); }
  catch { end(); }
};
