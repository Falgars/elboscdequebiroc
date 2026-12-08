// La missió de Colors = les 4 glans de les carpetes (ella ho va decidir l'1-12-2026):
// Aprendre gla 1 i gla 2 = exercicis 1 (El cofre de paraules) i 2 (Mira i escolta) del sender; Jugar 2 glans = 2 jocs diferents acabats, els que vulguin.
// Cada gla omple un quart de l'estrella de Colors (abans, el roure; tret el 2-12-2026). Res no es tanca: és una guia, no una obligació. Dibuix provisional (Gemini).
const MISSIO = (() => {
  const TM = typeof TEMA !== 'undefined' ? TEMA : {id: 'colors', nom: 'Colors', K: 'quebiroc-colors-', u: h => h};   // motlle (7-12-2026)
  const K = TM.K, N = 5;
  const get = (k, d) => { try { const v = JSON.parse(localStorage.getItem(K + k)); return v === null ? d : v; } catch { return d; } };
  const set = (k, v) => { try { localStorage.setItem(K + k, JSON.stringify(v)); } catch {} };
  const stars = () => { const sd = get('sender', []), f = get('fets', []); return [sd.includes(0), sd.includes(1), f.length >= 1, f.length >= 2]; };
  const count = () => stars().filter(Boolean).length;
  // VIATGE CURT A PARTIR DEL 3r ESTEL (3-12-2026, ella, opció a): llista global d'estels guanyats (motlle: cada tema hi afegeix el seu)
  const ID = 'Vocabulari·' + TM.nom, EK = 'quebiroc-estels';
  const estels = () => { try { return JSON.parse(localStorage.getItem(EK)) || []; } catch { return []; } };
  const addEstel = () => { const e = estels(); if (!e.includes(ID)) { e.push(ID); try { localStorage.setItem(EK, JSON.stringify(e)); } catch {} } };
  if (count() >= 4) addEstel();
  const curt = () => estels().filter(x => x !== ID).length >= 2;   // glans: sense passar pel sender
  const celCurt = () => estels().length >= 3;                       // estel: sense passar per la llista de temes
  const lit = () => { const n = count(); return n >= 4 ? N : n; };   // trossos del roure encesos: 1 per estrella; amb les 4, també l'esquirol
  // Es crida en acabar un exercici o un joc. Torna 'done' si s'acaba de completar la missió, 'star' si hi ha una estrella nova, o false.
  // Quan es completa la missió, surt un botó daurat que porta a la cerimònia (les glans pugen fins a l'estrella); no s'obre sol
  const offer = () => { return;   // BOTÓ «Mira com s’encén el teu estel» TRET (3-12-2026, ella): la cerimònia segueix sola, sense demanar res
    if (document.getElementById('celbtn')) return; const b = document.createElement('a'); b.id = 'celbtn'; b.href = TM.u('vocabulari.html?cel=colors#colors');
    b.textContent = '⭐ Mira com s’encén el teu estel';
    b.style.cssText = 'position:fixed;z-index:9000;left:50%;transform:translateX(-50%);bottom:calc(96px + env(safe-area-inset-bottom));max-width:calc(100% - 28px);padding:14px 22px;border-radius:999px;background:linear-gradient(#ffd96b,#f2b330);color:#5a3500;font:800 18px/1.2 Quicksand,system-ui,sans-serif;text-align:center;text-decoration:none;box-shadow:0 5px 0 #b97d10,0 0 24px rgba(255,214,90,.8)';
    const re = document.getElementById('rearn') || document.querySelector('#colmissio .mglans');   // al final d'un joc, o dins la targeta de l'estel de Colors   // al final d'un joc: dins del requadre, sota el missatge de la missió
    if (re) { b.style.position = 'static'; b.style.transform = 'none'; b.style.display = 'block'; b.style.margin = '10px auto 4px'; b.style.fontSize = '17px'; re.after(b); }
    else document.body.appendChild(b); };
  const mark = (src, o = {}) => { const n = count(), old = get('missio-n', 0); if (n <= old) return false; set('missio-n', n); set('roure-nou', true); if (n >= 4) { if (estels().includes(ID)) set('ceremonia', true); addEstel(); } if (n >= 4 && !o.quiet) setTimeout(offer, 1200); return n >= 4 ? 'done' : 'star'; };   // si l'estel ja era encès (l'altre nivell de Colors): sense cerimònia repetida
  const DE = TM.de || (/^[aeiouàèéíòóúh]/i.test(TM.nom) ? 'd’' : 'de ') + TM.nom;   // «l’estel de la roba»   // «l’estel d’Estacions»
  const msg = r => r === 'done' ? '⭐ Has encès l’estel ' + DE + '!' : '🌰 Nova gla! L’estel ' + DE + ' s’encén una mica més.';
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
.rcard h2{margin:0;font:800 32px/1.15 Quicksand,sans-serif;color:#1f6a36}
.rcard p{margin:2px 0 0;font-size:15px}
.rcard .rmis{margin:6px 0 2px;font-weight:700;color:#7a4a00}
.rcard svg{display:block;width:100%;max-width:330px;margin:4px auto 0}
.rp{filter:grayscale(1) brightness(1.3) contrast(.6);transition:filter 1.2s,opacity 1.2s}
.rp.on{filter:none}
.rp.new{animation:wake 1.6s ease-out}
@keyframes wake{0%{filter:grayscale(1) brightness(1.3) contrast(.6)}60%{filter:brightness(1.4) drop-shadow(0 0 10px #ffe680)}100%{filter:none}}
.rsteps{display:flex;justify-content:center;gap:6px;margin:6px 0 4px}
.rsteps i{width:34px;height:8px;border-radius:9px;background:#d5ddd6}.rsteps i.on{background:#f2c14e}
@media (prefers-reduced-motion:reduce){.rp,.rp.new{transition:none;animation:none}}`;
  // Pinta la targeta de la missió i el roure dins de l'element donat.
  const render = (el, demo) => {   // demo = tot encès i quiet (per a la diapositiva de l'interrogant de Vocabulari)
    if (!document.getElementById('mis-css')) { const s = document.createElement('style'); s.id = 'mis-css'; s.textContent = CSS; document.head.appendChild(s); }
    const st = stars(), c = demo ? 4 : count(), n = lit(), fresh = !demo && get('roure-nou', false);
    // 2-12-2026 (ella): fora el roure, confonia (dos premis per a una sola cosa). Ara: l'estrella del tema, que s'omple de baix a dalt amb cada gla.
    const E = typeof ESTRELLA !== 'undefined' ? ESTRELLA : {on: '⭐', off: '☆'}, INS = [100, 65.9, 51.2, 41.9, 0], pc = INS[c];   // 3-12-2026 (ella): cada gla omple 1/4 de la SUPERFÍCIE de l'estel (no de l'alçada); línies calculades sobre la forma de l'estel
    // sense frases (2-12-2026, ella): l'estel que s'omple i, a sota, les 4 glans; encès, si el toques vas al cel
    const G1 = '<svg viewBox="0 0 40 48" aria-hidden="true"><rect x="18.5" y="2" width="3" height="8" rx="1.5" fill="#5c3615"/><path d="M20 46C11 42 6.5 33 8 21h24c1.5 12-3 21-12 25z" fill="#d99a3a" stroke="#9c6420" stroke-width="1.5"/><ellipse cx="14" cy="29" rx="2.6" ry="6" fill="#fff" opacity="0.35"/><path d="M4 22c0-9 7-13 16-13s16 4 16 13z" fill="#7a4a1f" stroke="#5c3615" stroke-width="1.5"/><path d="M9 14l5 7M15 11l4 9M22 10l2 10M28 12l-1 9M33 16l-4 6" stroke="#5c3615" stroke-width="1.2" opacity=".7"/></svg>', G0 = '<svg viewBox="0 0 40 48" aria-hidden="true"><rect x="18.5" y="2" width="3" height="8" rx="1.5" fill="#9a9a9a"/><path d="M20 46C11 42 6.5 33 8 21h24c1.5 12-3 21-12 25z" fill="#d4d4d4" stroke="#b3b3b3" stroke-width="1.5"/><ellipse cx="14" cy="29" rx="2.6" ry="6" fill="#fff" opacity="0.5"/><path d="M4 22c0-9 7-13 16-13s16 4 16 13z" fill="#a8a8a8" stroke="#909090" stroke-width="1.5"/><path d="M9 14l5 7M15 11l4 9M22 10l2 10M28 12l-1 9M33 16l-4 6" stroke="#909090" stroke-width="1.2" opacity=".7"/></svg>', sts = demo ? [1, 1, 1, 1] : stars();
    const starHtml = `<span class="off">${E.off}</span><span class="on" style="clip-path:inset(${fresh && c < 4 ? INS[c - 1] : pc}% 0 0 0)">${E.on}</span>`;
    el.innerHTML = `<section class="mis"><div class="rcard"><h2${TM.nom.length > 10 ? ' style="font-size:clamp(22px,6.6vw,28px)"' : ''}>L’estel ${DE}</h2>
      <div class="mway"><div class="mglans" aria-hidden="true">${sts.map((o, k) => `<i class="${o ? 'on' : ''}">${o ? G1 : G0}${k < 2 ? `<b class="mgn">${k + 1}</b>` : ''}</i>`).join('')}</div><span class="marr" aria-hidden="true">➜</span>
      ${demo ? `<div class="mstar lit">${starHtml}</div>` : c >= 4 ? `<a class="mstar lit" href="${get('ceremonia', false) ? 'paisatge.html' : TM.u('vocabulari.html?cel=colors#colors')}" aria-label="L’estel de Colors, encès: mira’l al cel">${starHtml}</a>` : `<div class="mstar${fresh ? ' grow' : ''}" role="img" aria-label="${c} de 4 glans">${starHtml}</div>`}</div></div></section>`;
    if (fresh && c < 4) setTimeout(() => { const o = el.querySelector('.mstar .on'); if (o) o.style.clipPath = `inset(${pc}% 0 0 0)`; }, 400);
    if (!document.getElementById('mstar-css')) { const z = document.createElement('style'); z.id = 'mstar-css'; z.textContent = `.mstar{position:relative;width:clamp(88px,14svh,150px);height:clamp(88px,14svh,150px);margin:clamp(2px,calc(3svh - 16px),16px) auto clamp(2px,calc(3svh - 16px),16px)}.mstar span{position:absolute;inset:0}.mstar svg{width:100%;height:100%;display:block}
      .mstar .on{transition:clip-path 1.4s ease-out;filter:drop-shadow(0 0 10px rgba(255,214,90,.7))}.mglans{display:flex;justify-content:center;gap:16px;margin:2px 0 0}.mglans i{width:52px;height:62px}.mglans i svg{width:100%;height:100%;display:block}.mglans i:not(.on){opacity:.85;filter:grayscale(1)}.mstar.lit{display:block;animation:litg 2.4s ease-in-out infinite}@keyframes litg{50%{transform:scale(1.06)}}.mcel{display:inline-block;margin:6px 0 2px;padding:11px 18px;border-radius:999px;background:linear-gradient(#ffd96b,#f2b330);color:#5a3500;font-weight:800;text-decoration:none;box-shadow:0 4px 0 #b97d10}.mis .rcard{text-align:center}
      /* 3-12-2026 (ella): com un camí: 4 glans (2 i 2) a l'esquerra ➜ l'estel a la dreta */
      .mway{display:flex;align-items:center;justify-content:center;gap:clamp(10px,4vw,22px);margin:clamp(4px,1.5svh,14px) 0 4px}.mway .mglans{display:grid;grid-template-columns:repeat(2,auto);gap:8px 12px;margin:0}.mway .mglans i{position:relative;display:block}.mway .mgn{position:absolute;top:-6px;left:-12px;width:26px;height:26px;border-radius:50%;background:#fff;color:#1f6a36;display:grid;place-items:center;font:800 17px/1 Quicksand,sans-serif;box-shadow:0 2px 0 rgba(0,0,0,.2);filter:none}.mway .mglans i:not(.on) .mgn{filter:none;opacity:1}.mway .mglans i{width:clamp(36px,6.4svh,54px);height:clamp(43px,7.7svh,65px)}.mway .marr{font:800 clamp(34px,10vw,44px)/1 Quicksand,sans-serif;color:#c98508}.mway .mstar{margin:0;flex:none}.mstar .on{filter:none!important}.mstar .on svg{filter:drop-shadow(0 0 8px rgba(255,214,90,.75))}`; document.head.appendChild(z); }
    if (demo) return; if (fresh) set('roure-nou', false); set('roure-vist', n);
  };
  // XARXA DE SEGURETAT (2-12-2026): si l'estel ja és guanyat però la cerimònia no s'ha vist mai, el botó surt a la pantalla de Colors
  const celSeen = () => set('ceremonia', true), celPending = () => count() >= 4 && !get('ceremonia', false);
  return {mark, msg, render, lit, stars, count, offer, celSeen, celPending, curt, celCurt, N};
})();
