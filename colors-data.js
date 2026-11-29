// Els 16 colors del Bosc de Quebiroc: paraula, color i dibuix (una taca de pintura)
const COLORS = [
  {w:'vermell', c:'#e63946'}, {w:'blau cel', c:'#6ec6ff'}, {w:'blau marí', c:'#1b2f6b'}, {w:'groc', c:'#ffd60a'},
  {w:'verd clar', c:'#8fdc6a'}, {w:'verd fosc', c:'#1e6b3a'}, {w:'taronja', c:'#ff8c1a'}, {w:'rosa', c:'#ff7eb6'},
  {w:'lila', c:'#c39bea'}, {w:'morat', c:'#6a2c91'}, {w:'marró', c:'#8b5a2b'}, {w:'granat', c:'#7a1f2b'},
  {w:'negre', c:'#1b1b1b'}, {w:'blanc', c:'#ffffff'}, {w:'gris', c:'#8d99ae'}, {w:'turquesa', c:'#2ed3c6'},
  {w:'daurat', c:'#d4a017', g:['#fff1a8', '#d4a017', '#9a6b00']}, {w:'platejat', c:'#c0c4cc', g:['#ffffff', '#c0c4cc', '#7d8590']}, {w:'beix', c:'#e9d8b6'}
];
// Words that identify each colour when it is said aloud (without accents); two-word colours go by their second word
const COLOR_SAY = [
  ['vermell', 'bermell', 'vermel', 'bermel'], ['cel', 'sel'], ['mari', 'marina', 'mary'], ['groc', 'grog', 'groch', 'groq'],
  ['clar', 'clara', 'klar'], ['fosc', 'fosca', 'fos', 'fosk'], ['taronja', 'taronga', 'tarongia'], ['rosa', 'rossa'],
  ['lila', 'lilla', 'lilas'], ['morat', 'murat', 'morada', 'morad'], ['marro', 'maro', 'marron', 'marrom'], ['granat', 'granate', 'granada', 'granad'],
  ['negre', 'negra', 'negro'], ['blanc', 'blanca', 'blan', 'blank', 'blanco'], ['gris', 'griz', 'grisa'], ['turquesa', 'turquessa', 'turkesa'],
  ['daurat', 'dorat', 'daurada', 'dourat'], ['platejat', 'platejada', 'plateat', 'platejad'], ['beix', 'beig', 'beige', 'beish', 'bech']
];
const colorCss = i => { const k = COLORS[i]; return k.g ? `linear-gradient(135deg,${k.g[0]},${k.g[1]} 50%,${k.g[2]})` : k.c; };
let blobId = 0;
const blob = (i, cls = 'blob') => {
  const k = COLORS[i], id = 'cg' + (++blobId), fill = k.g ? `url(#${id})` : k.c;
  const defs = k.g ? `<defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${k.g[0]}"/><stop offset=".5" stop-color="${k.g[1]}"/><stop offset="1" stop-color="${k.g[2]}"/></linearGradient></defs>` : '';
  return `<svg class="${cls}" viewBox="0 0 100 100" role="img" aria-label="Color">${defs}<path d="M50 6c13 0 18 9 28 12s17 13 14 26-1 20-9 29-20 17-33 16S25 92 17 83 4 64 7 50 12 25 24 16 37 6 50 6z" fill="${fill}" stroke="rgba(0,0,0,.2)" stroke-width="2"/><ellipse cx="35" cy="30" rx="12" ry="7" fill="#fff" opacity=".38" transform="rotate(-30 35 30)"/></svg>`;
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
