// Les 20 formes del Bosc de Quebiroc: paraula (amb article) i dibuix
const FORMES = [
  {w:'el cercle'}, {w:'el quadrat'}, {w:'el triangle'}, {w:'el rectangle'}, {w:'l’òval'},
  {w:'el rombe'}, {w:'el pentàgon'}, {w:'l’hexàgon'}, {w:'l’estrella'}, {w:'el cor'},
  {w:'la línia'}, {w:'el punt'}, {w:'la fletxa'}, {w:'la creu'}, {w:'l’esfera'},
  {w:'el cub'}, {w:'el con'}, {w:'el cilindre'}, {w:'la piràmide'}, {w:'l’espiral'}
];
const FPAL = ['#e63946', '#1e6fe0', '#2fbf71', '#ff8c1a', '#8a63ff', '#ff4fa0', '#14b8a6', '#f4a100', '#d65cd6', '#3a86ff'];
FORMES.forEach((f, i) => { f.c = FPAL[i % FPAL.length]; });
// Words that identify each shape when it is said aloud (without accents)
const FORMES_SAY = [
  ['cercle', 'cercla', 'sercle', 'circulo', 'cerclo'], ['quadrat', 'cuadrat', 'quadrad', 'cuadrado'], ['triangle', 'triangul', 'triangulo', 'triangl'], ['rectangle', 'rectangul', 'rectangulo', 'rectangl'],
  ['oval', 'ovalo', 'loval'], ['rombe', 'rombo', 'romba'], ['pentagon', 'pentagono', 'pentago'], ['hexagon', 'hexagono', 'exagon', 'lexagon'],
  ['estrella', 'lestrella', 'estrela'], ['cor', 'corazon', 'cort'], ['linia', 'linea', 'lina'], ['punt', 'pun', 'punto'],
  ['fletxa', 'fletxe', 'flecha', 'fleixa'], ['creu', 'crea', 'cruz', 'creo'], ['esfera', 'lesfera', 'esfere'], ['cub', 'cup', 'cubo'],
  ['con', 'cono', 'com'], ['cilindre', 'cilindro', 'silindre'], ['piramide', 'piramida'], ['espiral', 'lespiral', 'spiral']
];
let formaId = 0;
const fShade = (hex, t) => { const n = parseInt(hex.slice(1), 16), to = t > 0 ? 255 : 0, k = Math.abs(t); return '#' + [n >> 16, n >> 8 & 255, n & 255].map(v => Math.round(v + (to - v) * k).toString(16).padStart(2, '0')).join(''); };
const forma = (i, cls = 'blob') => {
  const c = FORMES[i].c, id = 'fg' + (++formaId), L = fShade(c, .4), D = fShade(c, -.35);
  const lin = `<linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${L}"/><stop offset=".55" stop-color="${c}"/><stop offset="1" stop-color="${D}"/></linearGradient>`;
  const hor = `<linearGradient id="${id}h" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${L}"/><stop offset=".45" stop-color="${c}"/><stop offset="1" stop-color="${D}"/></linearGradient>`;
  const rad = `<radialGradient id="${id}r" cx=".36" cy=".32" r=".75"><stop offset="0" stop-color="${L}"/><stop offset=".5" stop-color="${c}"/><stop offset="1" stop-color="${D}"/></radialGradient>`;
  const F = `fill="url(#${id})" stroke="rgba(0,0,0,.18)" stroke-width="1.5" stroke-linejoin="round"`;
  const poly = (n, r, rot = -90) => [...Array(n)].map((_, k) => { const a = (rot + k * 360 / n) * Math.PI / 180; return `${(50 + r * Math.cos(a)).toFixed(1)},${(52 + r * Math.sin(a)).toFixed(1)}`; }).join(' ');
  const star = [...Array(10)].map((_, k) => { const a = (-90 + k * 36) * Math.PI / 180, r = k % 2 ? 18 : 44; return `${(50 + r * Math.cos(a)).toFixed(1)},${(53 + r * Math.sin(a)).toFixed(1)}`; }).join(' ');
  let spiral = 'M50 50'; for (let a = 0; a <= 4 * Math.PI; a += .15) { const r = 2 + 38 * a / (4 * Math.PI); spiral += ` L${(50 + r * Math.cos(a)).toFixed(1)} ${(50 + r * Math.sin(a)).toFixed(1)}`; }
  const body = [
    `<circle cx="50" cy="50" r="40" ${F}/>`,
    `<rect x="14" y="14" width="72" height="72" rx="3" ${F}/>`,
    `<polygon points="50,10 91,86 9,86" ${F}/>`,
    `<rect x="5" y="27" width="90" height="46" rx="3" ${F}/>`,
    `<ellipse cx="50" cy="50" rx="45" ry="28" ${F}/>`,
    `<polygon points="50,5 86,50 50,95 14,50" ${F}/>`,
    `<polygon points="${poly(5, 44)}" ${F}/>`,
    `<polygon points="${poly(6, 43, 0)}" ${F}/>`,
    `<polygon points="${star}" ${F}/>`,
    `<path d="M50 88S10 63 10 36c0-12 9-22 20-22 9 0 15 6 20 13 5-7 11-13 20-13 11 0 20 10 20 22 0 27-40 52-40 52z" ${F}/>`,
    `<line x1="10" y1="72" x2="90" y2="28" stroke="url(#${id})" stroke-width="10" stroke-linecap="round"/>`,
    `<circle cx="50" cy="50" r="12" ${F}/>`,
    `<polygon points="6,40 56,40 56,20 94,50 56,80 56,60 6,60" ${F}/>`,
    `<polygon points="37,7 63,7 63,37 93,37 93,63 63,63 63,93 37,93 37,63 7,63 7,37 37,37" ${F}/>`,
    `<circle cx="50" cy="50" r="42" fill="url(#${id}r)" stroke="rgba(0,0,0,.15)" stroke-width="1.5"/><ellipse cx="35" cy="32" rx="12" ry="7" fill="#fff" opacity=".8" transform="rotate(-35 35 32)"/>`,
    `<polygon points="50,10 88,29 50,48 12,29" fill="${L}" stroke="rgba(0,0,0,.2)" stroke-width="1.5" stroke-linejoin="round"/><polygon points="12,29 50,48 50,92 12,73" fill="${c}" stroke="rgba(0,0,0,.2)" stroke-width="1.5" stroke-linejoin="round"/><polygon points="88,29 50,48 50,92 88,73" fill="${D}" stroke="rgba(0,0,0,.2)" stroke-width="1.5" stroke-linejoin="round"/>`,
    `<ellipse cx="50" cy="80" rx="36" ry="11" fill="${D}"/><path d="M50 8L86 80A36 11 0 0 1 14 80Z" fill="url(#${id}h)" stroke="rgba(0,0,0,.18)" stroke-width="1.5" stroke-linejoin="round"/>`,
    `<path d="M16 22v58a34 11 0 0 0 68 0V22" fill="url(#${id}h)" stroke="rgba(0,0,0,.18)" stroke-width="1.5"/><ellipse cx="50" cy="22" rx="34" ry="11" fill="${L}" stroke="rgba(0,0,0,.18)" stroke-width="1.5"/>`,
    `<polygon points="50,8 10,76 56,92" fill="${L}" stroke="rgba(0,0,0,.2)" stroke-width="1.5" stroke-linejoin="round"/><polygon points="50,8 56,92 90,70" fill="${D}" stroke="rgba(0,0,0,.2)" stroke-width="1.5" stroke-linejoin="round"/>`,
    `<path d="${spiral}" fill="none" stroke="url(#${id})" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`
  ][i];
  return `<svg class="${cls}" viewBox="0 0 100 100" role="img" aria-label="Forma"><defs>${lin}${hor}${rad}</defs><ellipse cx="50" cy="96" rx="30" ry="3.5" fill="rgba(0,0,0,.12)"/>${body}</svg>`;
};
// Catalan voice (shared with the colours pages when both are loaded)
if (typeof sayCa === 'undefined') {
  window.CA = {voice: null};
  const pick = () => { try { CA.voice = speechSynthesis.getVoices().find(v => /^ca(-|_|$)/i.test(v.lang)) || null; } catch { CA.voice = null; } };
  try { pick(); speechSynthesis.addEventListener('voiceschanged', pick); } catch {}
  window.sayCa = (w, done, rate = .9) => {
    let fin = false; const end = () => { if (fin) return; fin = true; if (done) done(); };
    if (!CA.voice) { setTimeout(end, 700); return; }
    try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(w); u.voice = CA.voice; u.lang = CA.voice.lang; u.rate = rate; u.onend = end; u.onerror = end; speechSynthesis.speak(u); setTimeout(end, 2500); } catch { end(); }
  };
}
