// La missió del dia de Colors (1 parada del sender + 1 joc) i el roure que es desperta.
// Cada missió feta il·lumina un tros del roure (màxim un tros al dia). Dibuix provisional: es canviarà per la imatge de Gemini.
const MISSIO = (() => {
  const K = 'quebiroc-colors-', N = 5;
  const get = (k, d) => { try { const v = JSON.parse(localStorage.getItem(K + k)); return v === null ? d : v; } catch { return d; } };
  const set = (k, v) => { try { localStorage.setItem(K + k, JSON.stringify(v)); } catch {} };
  const day = () => { const d = new Date(); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };
  const today = () => { const m = get('missio', {}); return m.day === day() ? m : {day: day(), apren: false, joc: false}; };
  const lit = () => Math.min(N, get('roure', 0));
  // Marca una part feta ('apren' o 'joc'). Torna true si amb això s'acaba de completar la missió d'avui.
  const mark = part => {
    const m = today(); if (m[part]) return false;
    m[part] = true; set('missio', m);
    if (m.apren && m.joc && get('roure-dia', '') !== day()) {
      set('roure-dia', day()); if (lit() < N) { set('roure', lit() + 1); set('roure-nou', true); }
      return true;
    }
    return false;
  };
  const PARTS = ['Les arrels', 'El tronc', 'La capçada', 'Les glans', 'L’esquirol'];
  const svg = () => `<svg viewBox="0 0 300 230" role="img" aria-label="El roure de Colors">
    <g class="rp" data-p="0"><ellipse cx="150" cy="208" rx="128" ry="18" fill="#7fbf5a"/><path d="M150 190c-20 8-38 18-58 18M150 190c18 9 40 16 62 16M150 192c-4 10-6 14-16 20M150 192c8 8 14 14 26 18" stroke="#7a4b24" stroke-width="7" fill="none" stroke-linecap="round"/></g>
    <g class="rp" data-p="1"><path d="M136 196c6-30 4-58 0-86h28c-4 28-6 56 0 86z" fill="#8b5a2b"/><path d="M150 120c-14-10-30-14-44-16M152 126c16-12 30-16 46-18" stroke="#8b5a2b" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M146 140v40M156 130v30" stroke="#6b4220" stroke-width="3" stroke-linecap="round"/></g>
    <g class="rp" data-p="2"><circle cx="100" cy="90" r="42" fill="#3f9a4a"/><circle cx="200" cy="90" r="42" fill="#3f9a4a"/><circle cx="150" cy="62" r="52" fill="#4fae58"/><circle cx="118" cy="56" r="30" fill="#5cbc63"/><circle cx="186" cy="58" r="30" fill="#5cbc63"/><circle cx="150" cy="104" r="34" fill="#3f9a4a"/></g>
    <g class="rp" data-p="3">${[[96,96],[132,40],[176,84],[214,100],[150,100],[118,72],[196,52]].map(([x, y]) => `<g transform="translate(${x} ${y})"><ellipse cx="0" cy="4" rx="7" ry="9" fill="#c98a2e"/><path d="M-8 -2a8 6 0 0 1 16 0z" fill="#6b4a1e"/></g>`).join('')}</g>
    <g class="rp" data-p="4" transform="translate(196 150) scale(.42)"><path d="M30 86C6 82 4 52 18 38c10-10 26-6 26 8 0 8-8 10-12 6" fill="#c8642a"/><ellipse cx="58" cy="70" rx="20" ry="22" fill="#d9773a"/><ellipse cx="64" cy="73" rx="10" ry="15" fill="#f6e2c0"/><circle cx="64" cy="40" r="17" fill="#d9773a"/><path d="M52 28l2-14 8 12zM68 26l6-13 4 14z" fill="#b85a24"/><circle cx="70" cy="38" r="3.4" fill="#1a0e06"/><ellipse cx="73" cy="64" rx="6" ry="7" fill="#8a5a2a"/></g>
  </svg>`;
  const CSS = `.mis{display:grid;gap:12px;margin:18px 0 0}
.mcard{background:#fff;border-radius:18px;padding:14px 16px;border:2px solid #f2c14e;box-shadow:0 4px 0 #e2b23c}
.mcard h2{margin:0 0 8px;font:700 20px/1.2 Quicksand,sans-serif}
.mrow{display:flex;align-items:center;gap:10px;padding:8px 10px;margin-top:6px;border-radius:12px;background:#f6f8f4;color:inherit;text-decoration:none;font-weight:700}
.mrow b{flex:none;width:28px;height:28px;border-radius:8px;border:2.5px solid #b9c7bc;display:grid;place-items:center;background:#fff;color:#2b7a42;font-size:17px}
.mrow.ok{background:#e6f5e8}.mrow.ok b{border-color:#2f8a4c;background:#2f8a4c;color:#fff}
.mrow small{margin-left:auto;font-size:14px;color:#2b7a42;white-space:nowrap}
.mdone{margin:10px 0 0;font-weight:700;color:#7a4a00;background:#fff3d1;border-radius:12px;padding:8px 12px}
.rcard{background:linear-gradient(#e9f3ff,#f7fbf2);border-radius:18px;padding:14px 16px 10px;border:2px solid #cfe5d4;text-align:center}
.rcard h2{margin:0;font:700 20px/1.2 Quicksand,sans-serif;color:#2b7a42}
.rcard p{margin:2px 0 0;font-size:15px}
.rcard svg{display:block;width:100%;max-width:330px;margin:4px auto 0}
.rp{filter:grayscale(1) brightness(1.3) contrast(.6);transition:filter 1.2s,opacity 1.2s}
.rp.on{filter:none}
.rp.new{animation:wake 1.6s ease-out}
@keyframes wake{0%{filter:grayscale(1) brightness(1.3) contrast(.6)}60%{filter:brightness(1.4) drop-shadow(0 0 10px #ffe680)}100%{filter:none}}
.rsteps{display:flex;justify-content:center;gap:6px;margin:6px 0 4px}
.rsteps i{width:34px;height:8px;border-radius:9px;background:#d5ddd6}.rsteps i.on{background:#f2c14e}
@media (prefers-reduced-motion:reduce){.rp,.rp.new{transition:none;animation:none}}`;
  // Pinta la targeta de la missió i el roure dins de l'element donat.
  const render = el => {
    if (!document.getElementById('mis-css')) { const s = document.createElement('style'); s.id = 'mis-css'; s.textContent = CSS; document.head.appendChild(s); }
    const m = today(), n = lit(), fresh = get('roure-nou', false), done = m.apren && m.joc;
    const msg = n >= N ? '🌳 Has despertat tot el roure! Ets un gran explorador dels colors.' : done ? '✓ Missió feta! Torna demà per despertar més el roure.' : 'Fes les dues coses i el roure es despertarà una mica més.';
    el.innerHTML = `<section class="mis">
      <div class="mcard"><h2>🎯 La missió del dia</h2>
        <a class="mrow${m.apren ? ' ok' : ''}" href="colors-apren.html"><b>${m.apren ? '✓' : ''}</b>Acaba una parada del sender<small>Aprèn ›</small></a>
        <a class="mrow${m.joc ? ' ok' : ''}" href="colors-joc.html"><b>${m.joc ? '✓' : ''}</b>Acaba un joc<small>Jocs ›</small></a>
        <p class="mdone">${msg}</p></div>
      <div class="rcard"><h2>El roure de Colors</h2><p>${n >= N ? 'El roure és ple de vida!' : n ? `Ja s’ha despertat: ${PARTS.slice(0, n).join(', ').toLowerCase()}.` : 'El roure dorm. Desperta’l amb la missió del dia!'}</p>
        ${svg()}<div class="rsteps">${PARTS.map((_, k) => `<i class="${k < n ? 'on' : ''}"></i>`).join('')}</div><p>${n} de ${N}</p></div></section>`;
    el.querySelectorAll('.rp').forEach(g => { const p = +g.dataset.p; if (p < n) { if (fresh && p === n - 1) { g.classList.add('new'); setTimeout(() => g.classList.add('on'), 50); } else g.classList.add('on'); } });
    if (fresh) set('roure-nou', false);
  };
  return {mark, render, lit, N};
})();
