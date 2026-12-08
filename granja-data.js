// Els 20 animals de la granja: paraula (amb article) i dibuix.
// g = animals que s'assemblen (no surten mai junts com a opcions); s = mida (les cries, més petites)
const GRANJA = [
  {w:'la vaca', e:'🐄', g:'vaca'}, {w:'el bou', e:'🐂'}, {w:'el vedell', e:'🐄', s:.66, g:'vaca'}, {w:'el cabrit', e:'🐐', s:.66, g:'cabra'},
  {w:'l’ovella', e:'🐑', g:'ovella'}, {w:'el xai', e:'🐑', s:.66, g:'ovella'}, {w:'la cabra', e:'🐐', g:'cabra'}, {w:'el cavall', e:'🐎', g:'cavall'},
  {w:'l’ase', e:'🫏'}, {w:'la mula', e:'🐴', g:'cavall'}, {w:'la gallina', e:'🐔'}, {w:'el gall', e:'🐓'},
  {w:'el pollet', e:'🐤'}, {w:'l’ànec', e:'🦆'}, {w:'l’oca', e:'🪿'}, {w:'el gall dindi', e:'🦃'},
  {w:'el conill', e:'🐇'}, {w:'el gos', e:'🐕'}, {w:'el gat', e:'🐈'}, {w:'el colom', e:'🕊️'}
];
const GPAL = ['#ffe1d6', '#ffeab8', '#dff3d2', '#d8ecff', '#f1e2ff', '#ffdcee', '#d4f5ef', '#fff1c9'];
GRANJA.forEach((a, i) => { a.c = GPAL[i % GPAL.length]; });
// Words that identify each animal when said aloud (without accents)
const GRANJA_SAY = [
  ['vaca', 'baca', 'vaques'], ['bou', 'bo', 'bow', 'buey', 'bau'], ['vedell', 'vadell', 'bedell', 'vedel', 'badell'], ['cabrit', 'cabrito', 'cabrid', 'cabrits'],
  ['ovella', 'obella', 'oveja', 'lovella', 'ovela'], ['xai', 'shai', 'chai', 'xay', 'sai', 'shy'], ['cabra', 'cabre'], ['cavall', 'caball', 'cabal', 'caval', 'caballo'],
  ['ase', 'asa', 'ace', 'lase', 'asse'], ['mula', 'muela', 'mulla'], ['gallina', 'gayina', 'gallines', 'galina'], ['gall', 'gal', 'gai', 'gay', 'gallo'],
  ['pollet', 'poyet', 'pollo', 'polet', 'pullet'], ['anec', 'lanec', 'anek', 'anech'], ['oca', 'loca', 'occa'], ['dindi', 'indi', 'dindy', 'dindio'],
  ['conill', 'coni', 'conillo', 'conil'], ['gos', 'gosa', 'goss', 'goes'], ['gat', 'gato', 'gatt', 'cat'], ['colom', 'colon', 'colum', 'columb']
];
// the picture: the animal over a soft round light
const animal = (i, cls = 'blob') => {
  const a = GRANJA[i], fs = (64 * (a.s || 1)).toFixed(1), y = (56 + (1 - (a.s || 1)) * 14).toFixed(1);
  return `<svg class="${cls}" viewBox="0 0 100 100" role="img" aria-label="Animal"><circle cx="50" cy="50" r="47" fill="${a.c}"/><ellipse cx="50" cy="${(+y + +fs * .42).toFixed(1)}" rx="${(+fs * .4).toFixed(1)}" ry="3.5" fill="rgba(0,0,0,.12)"/><text x="50" y="${y}" font-size="${fs}" text-anchor="middle" dominant-baseline="middle" font-family="'Apple Color Emoji','Segoe UI Emoji','Noto Color Emoji',sans-serif">${a.e}</text></svg>`;
};
// Catalan voice (shared with the other pages when several data files are loaded)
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
