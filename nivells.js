// ELS 5 NIVELLS (ella, 22 i 23-12-2026; llistes «per ara», poden canviar).
// - Cada apartat té els seus temes repartits en 5 nivells. Els temes dels nivells que encara no s'han obert surten grisos amb 🔒.
// - CADA NIVELL ELS SEUS PUNTS: casa, la fila de premis de dalt i els premis compten només els temes del nivell on ets.
// - Reptes no és a cap nivell: les glans sempre es compten totes.
// - Nivell on ets: localStorage «quebiroc-nivell» (1 si no n'hi ha). Passar de nivell (10 + 10 + 10) encara no està fet.
// - BOTÓ AMAGAT DE PROVES (ella, 23-12-2026): tocar 5 vegades el títol «Nivell N» de casa → triar el nivell (abans amb contrasenya; ella la va treure).
window.NIV = (() => {
  const K = 'quebiroc-nivell', CLAU = 'quebiroc';
  const n = () => { try { return Math.min(5, Math.max(1, parseInt(localStorage.getItem(K), 10) || 1)); } catch { return 1; } };
  const posa = v => { try { localStorage.setItem(K, String(v)); localStorage.removeItem('quebiroc-cel-punts'); } catch {} };
  // VOCABULARI: números = posició a la llista VOC de vocabulari.html (= «grup» dels temes a tema.js), en l'ordre d'ella.
  // 22 El restaurant, 23 Tràmits, 24 L'habitatge, 25 Buscar feina: temes nous, encara «Aviat».
  const VOC = [[1, 2, 3, 4, 0],   /* 21 Salutacions i cortesia: tret (ella, 23-12-2026: és a Comunicació, no a Vocabulari) */ [7, 9, 5, 10, 22], [6, 11, 8, 23, 24], [13, 25, 12, 20, 19], [18, 17, 14, 15, 16]];
  // COMUNICACIÓ (lligada a Vocabulari). h = pàgina feta; sense h = «Aviat».
  const COM = [
    [{n: 'Salutacions', e: '👋', k: '#f08c2e'}, {n: 'Presentació', e: '🙋', k: '#3d7bf0', h: 'comunicacio-presentacio.html', s: '2 textos'}, {n: 'Quin dia i quina hora és?', e: '🕒', k: '#e0a100'}, {n: 'Al metge', e: '🩺', k: '#0f9aa6'}],
    [{n: 'A la botiga', e: '🛒', k: '#2f9e5e', h: 'comunicacio-botiga.html', s: '3 diàlegs'}, {n: 'Comprar un bitllet de tren', e: '🚆', k: '#3d7bf0'}, {n: 'A la botiga de roba', e: '👕', k: '#ef8a25'}, {n: 'Convidar algú a casa', e: '🏠', k: '#8a5a2b'}, {n: 'Al restaurant', e: '🍽️', k: '#c2410c', h: 'comunicacio-restaurant.html', s: 'Diàleg i menú'}],
    [{n: 'Parlar de la família', e: '👪', k: '#d9488f'}, {n: 'Preguntar on és un lloc', e: '🗺️', k: '#2f9e5e'}, {n: "Agafar l'autobús", e: '🚌', k: '#e0a100'}, {n: 'Demanar hora', e: '📅', k: '#3d7bf0'}, {n: 'Llogar un pis', e: '🔑', k: '#8a5a2b'}],
    [{n: 'La feina', e: '🧰', k: '#ef8a25'}, {n: "L'entrevista de feina", e: '🤝', k: '#3d7bf0'}, {n: "A l'escola dels fills", e: '🎒', k: '#2f9e5e'}, {n: 'La rutina diària', e: '⏰', k: '#7a5cf0'}, {n: 'Descriure una persona', e: '🧑', k: '#c2410c'}],
    [{n: 'Aficions', e: '🎨', k: '#d9488f', h: 'comunicacio-aficions.html', s: '2 textos'}, {n: "A l'esplai o al gimnàs", e: '🏃', k: '#2f9e5e'}, {n: 'Al veterinari', e: '🐾', k: '#8a5a2b'}, {n: 'Plans de cap de setmana', e: '🧺', k: '#ef8a25'}, {n: 'Parlar del temps', e: '🌦️', k: '#3d7bf0'}]];
  // GRAMÀTICA (per temes, no lligada; ella, «per ara»). h = tema fet (t = id a tema.js); i = el que va a la coberta.
  const GRA = [
    [{n: "L'abecedari", i: 'Aa', k: '#1f9bd1', h: 'colors-apren.html?t=ab', t: 'ab'}, {n: 'Les vocals', i: 'a e', k: '#e0503a'}, {n: 'Les consonants', i: 'b d', k: '#ef8a25'}, {n: 'Lletres especials', i: 'ç ny', k: '#2f9e5e'}, {n: "L'apòstrof", i: "l'", k: '#7a5cf0'}],
    [{n: 'El, la, un, una', i: 'el', k: '#1f9bd1'}, {n: 'Masculí i femení', i: 'o a', k: '#d9488f'}, {n: 'Singular i plural', i: '1 2', k: '#2f9e5e'}, {n: 'Aquest i aquell', i: '👉', k: '#ef8a25'}, {n: 'Meu, teu, seu', i: 'meu', k: '#7a5cf0'}],
    [{n: 'Ser i estar', i: 'sóc', k: '#1f9bd1'}, {n: 'El present (regulars)', i: 'parlo', k: '#2f9e5e'}, {n: 'El present (irregulars)', i: 'vaig', k: '#ef8a25'}, {n: 'El passat', i: 'ahir', k: '#7a5cf0'}, {n: 'El futur i el condicional', i: 'demà', k: '#0f9aa6'}],
    [{n: 'Les preguntes', i: '?', k: '#1f9bd1'}, {n: 'Paraules de lloc', i: '📍', k: '#2f9e5e'}, {n: 'Sempre, mai, sovint', i: '🔁', k: '#ef8a25'}, {n: 'I, però, perquè', i: 'i', k: '#7a5cf0'}, {n: 'Comparar', i: '⚖️', k: '#0f9aa6'}],
    [{n: 'Verbs amb -se', i: '-se', k: '#1f9bd1'}, {n: "M'agrada, m'agraden", i: '❤️', k: '#d9488f'}, {n: 'Haver de i caldre', i: 'cal', k: '#2f9e5e'}, {n: 'Els pronoms febles', i: 'en', k: '#ef8a25'}, {n: 'Els accents', i: 'à é', k: '#7a5cf0'}]];
  // nivell d'un tema de tema.js (0 = sense nivell, compta sempre)
  const deTema = id => { const T = (typeof TEMES !== 'undefined') && TEMES[id]; if (!T) return 0;
    if ((T.sec || 'Vocabulari') === 'Gramàtica') { for (let i = 0; i < 5; i++) if (GRA[i].some(g => g.t === id || (g.t && id.startsWith(g.t)))) return i + 1; return 1; }
    if (T.sec && T.sec !== 'Vocabulari') return 0;
    const g = parseInt(String(T.grup).split('-')[0], 10); for (let i = 0; i < 5; i++) if (VOC[i].includes(g)) return i + 1; return 0; };
  const deVoc = i => { for (let k = 0; k < 5; k++) if (VOC[k].includes(i)) return k + 1; return 0; };
  const obert = lv => lv <= n();
  // CAPÇALERA DE NIVELL a les llistes dels apartats (mateix aspecte a tot arreu)
  const css = `.nivh{display:flex;align-items:center;gap:10px;margin:26px 0 14px;font:800 22px/1.1 Quicksand,system-ui,sans-serif;color:#5a3a12}
.nivh:first-child{margin-top:0}.nivh b{display:grid;place-items:center;min-width:42px;height:42px;padding:0 8px;border-radius:21px;background:linear-gradient(160deg,#ffcf5a,#e8900c);color:#fff;font-size:22px;box-shadow:0 3px 0 #b86a00;text-shadow:0 1px 0 rgba(0,0,0,.25)}
.nivh::after{content:"";flex:1;height:4px;border-radius:2px;background:linear-gradient(90deg,#e8b04a,transparent)}
.nivh.tancat{color:#7a7f7c}.nivh.tancat b{background:#a9b0ad;box-shadow:0 3px 0 #7f8784}
.nivh .cad{font-size:22px}
.niv-tancat{filter:grayscale(1);opacity:.5;pointer-events:auto;cursor:default}
.niv-tancat *{pointer-events:none}
.niv-pany{position:absolute;right:8px;bottom:8px;font-size:22px;line-height:1;z-index:4;filter:none}
@keyframes nivtr{0%,100%{transform:translateX(0)}20%{transform:translateX(-7px)}40%{transform:translateX(7px)}60%{transform:translateX(-5px)}80%{transform:translateX(5px)}}
.niv-tr{animation:nivtr .45s}
.niv-dlg{position:fixed;inset:0;z-index:99999;background:rgba(10,20,15,.6);display:grid;place-items:center;padding:16px}
.niv-dlg>div{background:#fffaf0;border-radius:22px;padding:20px 18px;width:min(330px,100%);display:grid;gap:14px;font:700 19px/1.3 Quicksand,system-ui,sans-serif;color:#3b2a12;box-shadow:0 10px 30px rgba(0,0,0,.35)}
.niv-dlg input{font:700 22px/1 Quicksand,system-ui,sans-serif;padding:12px 14px;border-radius:14px;border:3px solid #e8b04a;width:100%}
.niv-dlg .bts{display:grid;grid-template-columns:repeat(5,1fr);gap:8px}
.niv-dlg button{font:800 22px/1 Quicksand,system-ui,sans-serif;min-height:52px;border-radius:14px;border:0;background:#e8900c;color:#fff;box-shadow:0 3px 0 #b86a00}
.niv-dlg button.ara{background:#2f9e44;box-shadow:0 3px 0 #1f6a36}
.niv-dlg button.no{background:#c9cdd1;color:#333;box-shadow:0 3px 0 #9aa}`;
  let cssPosat = false; const posaCss = () => { if (cssPosat) return; cssPosat = true; const s = document.createElement('style'); s.textContent = css; document.head.appendChild(s); };
  const cap = lv => { posaCss(); return `<h2 class="nivh${obert(lv) ? '' : ' tancat'}"><b>${lv}</b>Nivell ${lv}${obert(lv) ? '' : ' <span class="cad" aria-label="tancat">🔒</span>'}</h2>`; };
  // un element d'un nivell tancat: gris, cadenat i, si es toca, tremola
  const tanca = el => { posaCss(); el.classList.add('niv-tancat'); el.setAttribute('aria-disabled', 'true'); if (el.tagName === 'A') { el.dataset.href = el.getAttribute('href') || ''; el.removeAttribute('href'); }
    if (getComputedStyle(el).position === 'static') el.style.position = 'relative';
    /* el cadenat de cada carpeta tapava els estels: només el porta el títol del nivell */
    el.addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); el.classList.remove('niv-tr'); void el.offsetWidth; el.classList.add('niv-tr'); }, true); };
  // finestra de la contrasenya (per a ella, per provar els nivells)
  const canvi = () => { posaCss(); const d = document.createElement('div'); d.className = 'niv-dlg';
    d.innerHTML = `<div><label for="nivpw">Contrasenya</label><input id="nivpw" type="password" autocomplete="off" autocapitalize="none"><div class="bts"><button type="button" class="no" data-x>✕</button><span></span><span></span><span></span><button type="button" data-ok>✓</button></div></div>`;
    document.body.appendChild(d); const inp = d.querySelector('input');
    const tria = () => { d.firstElementChild.innerHTML = `<span>Tria el nivell:</span><div class="bts">${[1, 2, 3, 4, 5].map(k => `<button type="button" data-n="${k}"${k === n() ? ' class="ara"' : ''}>${k}</button>`).join('')}</div><div class="bts"><button type="button" class="no" data-x style="grid-column:1/-1">✕</button></div>`; };
    const prova = () => { if (inp.value.trim().toLowerCase() === CLAU) tria(); else { inp.value = ''; inp.classList.remove('niv-tr'); void inp.offsetWidth; inp.classList.add('niv-tr'); } };
    inp.addEventListener('keydown', e => { if (e.key === 'Enter') prova(); });
    tria();   // 23-12-2026 (ella): SENSE CONTRASENYA («escriure-la se'm fa pesat; 5 tocs a Nivell 1 és suficient»): els 5 tocs obren directament els botons 1-5
    d.addEventListener('click', e => { const b = e.target.closest('button'); if (!b && e.target !== d) return; if (e.target === d || b.hasAttribute('data-x')) return d.remove();
      if (b.hasAttribute('data-ok')) return prova(); if (b.dataset.n) { posa(+b.dataset.n); location.reload(); } }); };
  // 5 tocs seguits en un element → contrasenya
  const secret = el => { if (!el) return; let c = 0, t = 0; el.addEventListener('click', () => { const a = Date.now(); c = a - t < 1500 ? c + 1 : 1; t = a; if (c >= 5) { c = 0; canvi(); } }); };
  return {n, posa, VOC, COM, GRA, deTema, deVoc, obert, cap, tanca, canvi, secret};
})();
