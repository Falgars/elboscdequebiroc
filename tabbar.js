// Barra de seccions fixa a baix (Estrelles = el paisatge, Vocabulari, Comunicació, Gramàtica, Professional)
{
  const tabs = [
    ['pres', '#f2a12e', 'paisatge.html', 'Inici', `<path d="M3 11.2 12 4l9 7.2"/><path d="M5.5 10v9.5h4.6v-5.6h3.8v5.6h4.6V10"/>`],   // INICI (8-12-2026, ella): una casa; porta al cel dels estels, que és la «casa» de l'app
    ['voc', '#f4b400', 'vocabulari.html', 'Vocabulari', `<path d="M3 5h6a3 3 0 0 1 3 3v12a2 2 0 0 0-2-2H3zM21 5h-6a3 3 0 0 0-3 3v12a2 2 0 0 1 2-2h7z"/>`],
    ['com', '#2fbf71', 'comunicacio.html', 'Comunicació', `<path d="M4 4h11a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H9l-4 3v-3H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"/><path d="M19 8h1a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2v3l-4-3h-4"/>`],
    ['gram', '#1fa9d6', 'gramatica.html', 'Gramàtica', `<path d="M5 19l1-4L16.5 4.5a2.1 2.1 0 0 1 3 3L9 18z"/><path d="M14.5 6.5l3 3"/><path d="M5 19l4-1"/>`],   // GRAMÀTICA (8-12-2026, ella): només un llapis
    ['rep', '#a77bf3', 'reptes.html', 'Reptes', `<path d="M9.8 19h4.4M10.6 22h2.8"/><path d="M12 6.5a4.8 4.8 0 0 0-2.9 8.6c.5.4.7.9.7 1.4V17h4.4v-.5c0-.5.2-1 .7-1.4A4.8 4.8 0 0 0 12 6.5z"/><path d="M12 1.5v2M4.6 4.6l1.4 1.4M19.4 4.6 18 6M2 11.3h2M20 11.3h2"/>`],   // REPTES (8-12-2026, ella): una bombeta amb ratlletes de llum (pensar, idea)
  ];
  // v591 (31-12-2026, ella): AL BOSC, a la barra hi ha els PREMIS (es veu què falta omplir). Al racó, els símbols de sempre. Els símbols (llibre, bafarades, llapis, bombeta) expliquen cada apartat a les diapositives.
  const BOSC = !(window.NIV && NIV.pres), COLB = {com: '#b48be3', rep: '#2fbf71'}, PRB = {
    voc: ['6 3 88 92', '<path d="M50 7L62 37L94 39L69 59L77 91L50 73L23 91L31 59L6 39L38 37Z" fill="#ffd84a" stroke="#7a4a00" stroke-width="5" stroke-linejoin="round"/>'],
    com: ['-16.5 -16.5 33 33', [0, 1, 2, 3, 4, 5].map(i => `<ellipse cy="-7.6" rx="4.8" ry="7.8" transform="rotate(${i * 60})" fill="#b48be3" stroke="#7b55b8" stroke-width=".9"/>`).join('') + '<circle r="4" fill="#f6f2ff"/>'],
    gram: ['-18.5 -16 37 32', '<defs><linearGradient id="barpm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d8ecff"/><stop offset=".5" stop-color="#4f93d6"/><stop offset="1" stop-color="#1f4f80"/></linearGradient></defs><ellipse rx="17" ry="11.5" fill="url(#barpm)" stroke="#cfe6ff" stroke-width="1.3"/><ellipse cx="-6" cy="-4" rx="6" ry="3" fill="#fff" opacity=".7"/>'],
    rep: ['-11 -17 22 33', '<path d="M-7 -2c0 9 3 14 7 16 4-2 7-7 7-16z" fill="#e0a04a" stroke="#7a4f1c" stroke-width="1.2"/><path d="M-9 -2c0-6 4-9 9-9s9 3 9 9z" fill="#8a5a34" stroke="#c99a6a" stroke-width=".9"/><path d="M0 -11v-4" stroke="#c99a6a" stroke-width="2" stroke-linecap="round"/>']};
  const css = `
.tabbar{position:fixed;z-index:50;left:0;right:0;bottom:0;top:auto;display:grid;grid-template-columns:60px repeat(4,minmax(0,1fr));gap:2px;align-items:center;
  padding:7px 3px max(8px,env(safe-area-inset-bottom));background:#0b2219;border-top:2px solid #f2c14e;box-shadow:0 -8px 24px rgba(0,0,0,.25);font-family:Quicksand,system-ui,sans-serif}
.tabbar a{display:grid;justify-items:center;align-content:center;gap:4px;min-height:64px;padding:7px 0 6px;border-radius:14px;
  background:color-mix(in srgb,var(--tc) 30%,#0b2219);border:2px solid var(--tc);color:#fff;text-decoration:none;
  font-size:clamp(11px,3.1vw,15px);font-weight:800;line-height:1.1;text-align:center;letter-spacing:-.05em;white-space:nowrap;transition:transform .15s,background .15s}
.tabbar svg{width:32px;height:32px;fill:none;stroke:var(--tc);stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.tabbar a[aria-current=page]{background:var(--tc);border-color:#f2c14e;box-shadow:0 0 0 2px rgba(242,193,78,.35),0 4px 0 rgba(0,0,0,.35);transform:translateY(-3px)}
.tabbar a[aria-current=page] svg{stroke:#fff}
.tabbar a.prm svg,.tabbar a.prm[aria-current=page] svg{width:36px;height:36px;margin:-2px 0;stroke:none}.tabbar a.prm[aria-current=page]{background:#fff3d6;border-color:var(--tc);color:#2f1d0c}
/* CASA SENSE PARAULA (8-12-2026, v200, ella): botó quadrat i més petit; així les 4 paraules tenen més lloc */
.tabbar a.home{width:56px;height:56px;min-height:0;padding:0;justify-self:center;align-content:center}.tabbar a.home svg{width:34px;height:34px}.tabbar a.home[aria-current=page]{transform:none}
.tabbar a:active{transform:scale(.95)}
.tabbar a:focus-visible{outline:3px solid #fff;outline-offset:1px}
body.has-tabbar{padding-bottom:calc(92px + env(safe-area-inset-bottom))}
body.has-tabbar .install{bottom:calc(92px + env(safe-area-inset-bottom))}
@media(min-width:700px){.tabbar{left:50%;right:auto;transform:translateX(-50%);width:min(640px,100%);bottom:12px;border:2px solid #f2c14e;border-radius:22px;padding:6px}
  .tabbar a{font-size:15px}}`;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  const here = document.body.dataset.tab;
  const nav = document.createElement('div');
  nav.className = 'tabbar'; nav.setAttribute('role', 'navigation'); nav.setAttribute('aria-label', 'Seccions');
  nav.innerHTML = tabs.map(([id, col, href, label, ico]) => { const pr = BOSC && PRB[id];
    return `<a href="${href}" data-k="${id}" style="--tc:${BOSC && COLB[id] || col}"${id === 'pres' ? ` class="home" aria-label="${label}"` : pr ? ' class="prm"' : ''}${id === here ? ' aria-current="page"' : ''}><svg viewBox="${pr ? pr[0] : '0 0 24 24'}" aria-hidden="true">${pr ? pr[1] : ico}</svg>${id === 'pres' ? '' : label}</a>`; }).join('');
  // PORTADA SENSE BARRA DE BAIX (8-12-2026, ella, consell d'un informàtic): la portada és l'entrada; «Entra al bosc» ja hi porta
  if (!/(^|\/)(index\.html)?$/.test(location.pathname)) { document.body.appendChild(nav); document.body.classList.add('has-tabbar'); }
  // v576 (30-12-2026, ella: «Pot ser que la clariana no refresqui?»): les 6 pantalles principals es posen al dia SOLES. a) En tornar enrere, el mòbil ensenya la pàgina «congelada» d'abans: si mentrestant ha canviat res del progrés, es torna a carregar. b) Si la pàgina ha estat més de 30 minuts amagada, també (premis i versió nova).
  if (/(^|\/)(paisatge|progres|vocabulari|comunicacio|gramatica|reptes)\.html$/.test(location.pathname)) { const foto = () => { try { return Object.keys(localStorage).sort().map(k => k + '=' + localStorage[k]).join('\n'); } catch { return ''; } }; let F = foto(), T = 0;
    window.addEventListener('pagehide', () => { F = foto(); }); window.addEventListener('pageshow', e => { if (e.persisted && foto() !== F) location.reload(); });
    document.addEventListener('visibilitychange', () => { if (document.hidden) T = Date.now(); else if (T && Date.now() - T > 30 * 60000 && navigator.onLine && !document.querySelector('.camiv')) location.reload(); }); }
  // v577 (30-12-2026, ella: «Ni la clariana ni el racó refresquen»): TIRAR CAP AVALL AMB EL DIT = tornar a carregar. En aquestes pantalles la pàgina no es mou (perquè la barra no salti), i per això el mòbil no ho feia. Reptes ja ho fa sol. Dins d'una capa (guia, foguera, vídeo, cerimònia), res.
  if (/(^|\/)(paisatge|progres|vocabulari|comunicacio|gramatica)\.html$/.test(location.pathname)) { let y0 = null, x0 = 0, r = null, d = 0; const MAX = 90;
    const capa = t => { for (let e = t; e && e !== document.body; e = e.parentElement) { const c = getComputedStyle(e); if (c.position === 'fixed' && e.getBoundingClientRect().height > innerHeight * .8 && +c.zIndex > 40) return true; } return false; };
    const treu = () => { y0 = null; d = 0; if (r) { r.remove(); r = null; } };
    document.addEventListener('touchstart', e => { treu(); if (e.touches.length !== 1 || document.body.scrollTop > 0 || scrollY > 0 || (window.visualViewport && visualViewport.scale > 1.02) || e.target.closest('.tabbar') || capa(e.target)) return; y0 = e.touches[0].clientY; x0 = e.touches[0].clientX; }, {passive: true});
    document.addEventListener('touchmove', e => { if (y0 === null) return; const t = e.touches[0]; d = t.clientY - y0; if (e.touches.length > 1 || d < -8 || (Math.abs(t.clientX - x0) > 40 && Math.abs(t.clientX - x0) > d)) { treu(); return; } if (d < 16) return;
      if (!r) { r = document.createElement('div'); r.className = 'qtira'; r.setAttribute('aria-hidden', 'true'); r.style.cssText = 'position:fixed;z-index:60;left:50%;top:0;width:48px;height:48px;margin-left:-24px;border-radius:50%;background:#fff;box-shadow:0 3px 12px rgba(0,0,0,.4);display:grid;place-items:center;pointer-events:none'; r.innerHTML = '<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="#e8730c" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12a7 7 0 1 1-2.2-5.1"/><path d="M19.5 3.5v4.2h-4.2"/></svg>'; document.body.appendChild(r); }
      const k = Math.min(1, d / MAX); r.style.transform = `translateY(${Math.round(k * 84 - 20)}px) rotate(${Math.round(k * 300)}deg)`; r.style.opacity = .35 + .65 * k; }, {passive: true});
    document.addEventListener('touchend', () => { if (y0 !== null && d >= MAX && r) { y0 = null; r.animate([{rotate: '0deg'}, {rotate: '360deg'}], {duration: 700, iterations: Infinity}); setTimeout(() => location.reload(), 250); } else treu(); }); document.addEventListener('touchcancel', treu); }
  // v575 (30-12-2026, ella: la barra de baix, tallada a la clariana i al progrés): si el tros de pantalla que es veu de debò (visualViewport) acaba més amunt que la pàgina (p. ex. la barra d'adreça o els botons del mòbil), la barra puja just el que cal. No fa res amb la pantalla ampliada amb els dits ni amb el teclat del mòbil obert (més de 160 px).
  if (window.visualViewport && nav.isConnected) { const V = window.visualViewport, puja = () => { const f = Math.round(document.documentElement.clientHeight - V.height - V.offsetTop); nav.style.marginBottom = V.scale < 1.02 && f > 0 && f <= 160 ? f + 'px' : ''; };
    puja(); V.addEventListener('resize', puja); V.addEventListener('scroll', puja); ['resize', 'pageshow', 'load', 'orientationchange'].forEach(e => window.addEventListener(e, () => { puja(); setTimeout(puja, 400); })); }
  // CAMINS DE LA PRIMERA VEGADA (8-12-2026, ella): sense frases; una cosa fa pampallugues (resplendor daurat suau) només fins que es toca la primera vegada.
  // 1 a casa: el «?» (+ la fletxa)  →  2 a la barra: Vocabulari  →  3 dins de Vocabulari: Colors
  window.CAMI = {get: k => { try { return !!localStorage.getItem('quebiroc-cami-' + k); } catch { return true; } }, done: k => { try { localStorage.setItem('quebiroc-cami-' + k, '1'); } catch {} },
    blink(el, k) { if (!el || CAMI.get(k)) return; el.classList.add('cami'); el.addEventListener('click', () => { CAMI.done(k); el.classList.remove('cami'); }, {once: true}); }};
  { const cs = document.createElement('style'); cs.textContent = '.cami{animation:cami 1.3s ease-in-out infinite}.folder.cami{animation-name:camif}@keyframes camif{50%{box-shadow:0 0 0 6px #ffbf1f,0 0 26px 8px rgba(255,191,31,.65)}}@keyframes cami{0%,100%{box-shadow:0 0 0 0 rgba(255,214,90,0),0 4px 0 rgba(0,0,0,.1);filter:none}50%{box-shadow:0 0 0 6px #ffbf1f,0 0 28px 10px rgba(255,180,20,.85);filter:brightness(1.12)}}@media (prefers-reduced-motion:reduce){.cami{animation:none;box-shadow:0 0 0 5px #ffd65a}}';
    document.head.appendChild(cs);
    let gv = false; try { gv = !!localStorage.getItem('quebiroc-guia-vista'); } catch {}
    if (/vocabulari\.html$/.test(location.pathname)) CAMI.done('voc');   // ja hi és
    if (gv || here === 'pres') CAMI.blink(nav.querySelector('[data-k="voc"]'), 'voc');   // 9-12-2026: a casa, Vocabulari brilla de seguida (amb la fletxa taronja)
    const t0 = window.NIV ? /* v578 (ella: A): Nombres, la 1a carpeta; abans Colors */ document.querySelector('#topics > [data-i="1"]') : document.querySelector('#topics > :first-child');   /* 23-12-2026: amb els nivells, la 1a cosa és el títol «Nivell 1»; brilla Colors */ if (t0 && CAMI.get('voc') && !location.hash) CAMI.blink(t0, 'colors');
    const fa0 = document.querySelector('#colfolders a'); if (fa0 && /^#(colors|c10)$/.test(location.hash) && !/[?&]t=/.test(location.search)) CAMI.blink(fa0, 'aprendre'); }
  // CASETA per tornar a l'inici (2-12-2026, ella): a dalt a la dreta de les pantalles de dins (no a la portada ni durant una activitat)
  if (false) {   // CASETA DE DALT TRETA (8-12-2026, ella): ara la casa és el primer botó de la barra de baix
    const h = document.createElement('a'); h.className = 'homebtn'; h.href = 'index.html'; h.setAttribute('aria-label', 'Inici');
    h.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11.2 12 4l9 7.2" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M5.5 10v9.5h4.6v-5.6h3.8v5.6h4.6V10" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/></svg>';
    document.body.appendChild(h);
    const hs = document.createElement('style'); hs.textContent = '.homebtn{position:absolute;z-index:20;top:max(12px,env(safe-area-inset-top));right:14px;width:46px;height:46px;border-radius:50%;background:#fff;color:#1f6a36;display:grid;place-items:center;box-shadow:0 2px 8px rgba(0,0,0,.25)}.homebtn svg{width:26px;height:26px}';
    document.head.appendChild(hs); }
}

// INTERROGANT «?» (3-12-2026, ella): a Vocabulari, Comunicació i Gramàtica, a l'esquerra de la caseta.
// Obre una explicació de l'apartat. PROVISIONAL: mostra la diapositiva de l'apartat de la guia de la portada (index.html), fins que ella decideixi el contingut.
{
  const SEC = {pres: 'tot', voc: 0, com: 1, gram: 2, rep: 3}[document.body.dataset.tab];   // 9-12-2026 (ella): també a Reptes   // Inici (cel dels estels): tota la guia (8-12-2026, ella)
  if (SEC !== undefined && document.querySelector('.tabbar')) {
    const q = document.createElement('button'); q.type = 'button'; q.className = 'qbtn'; q.setAttribute('aria-label', 'Com funciona'); q.textContent = '?';
    document.body.appendChild(q);
    const st = document.createElement('style'); st.textContent = `
.qbtn{position:absolute;z-index:20;top:max(12px,env(safe-area-inset-top));right:14px;width:46px;height:46px;border-radius:50%;border:0;background:#fff;color:#1f6a36;font:800 28px/1 Quicksand,system-ui,sans-serif;display:grid;place-items:center;box-shadow:0 2px 8px rgba(0,0,0,.25);cursor:pointer;padding:0}
body:has(.qbtn):not(.colview):not([data-tab=pres]) header{grid-template-columns:44px minmax(0,1fr);padding-top:max(13px,env(safe-area-inset-top))}
body:has(.qbtn):not(.colview):not([data-tab=pres]) header h1{grid-column:1/-1;margin-top:10px}
body:has(.qbtn):not(.colview):not([data-tab=pres]) header p{grid-column:1/-1}
body.colview .qbtn{display:none}
body[data-tab=pres] .qbtn{top:max(9px,env(safe-area-inset-top))}
/* PANTALLES PRINCIPALS (3-12-2026, ella): sense fletxa d'enrere (la caseta ja porta a la portada; a dins de cada tema la fletxa hi és sempre); el títol puja a la ratlla dels botons */
body.toplevel header .back{display:none}body.toplevel header{grid-template-columns:minmax(0,1fr)!important;padding-right:72px!important}body.toplevel header p{grid-column:1/-1;margin-right:-52px!important}body.toplevel header h1{grid-column:1/-1;margin-top:0!important;min-height:46px;display:flex;align-items:center}
.qg{position:fixed;inset:0;z-index:100000;background:#0e2a21;color:#f6efdc;display:flex;flex-direction:column;padding:max(16px,env(safe-area-inset-top)) 0 max(16px,env(safe-area-inset-bottom))}
.qg[hidden]{display:none}
.qg .gx{align-self:flex-end;margin-right:16px;width:52px;height:52px;border-radius:50%;border:0;background:rgba(255,255,255,.15);color:#fff;font-size:26px;cursor:pointer}
/* v550 (ella: «està centrat?»): el botó ✕ empenyia les diapositives 11 px avall; ara queden centrades */
.qg .gx{position:relative;z-index:2;flex:none;margin-bottom:-52px}.qg:has(.qdots) .gx{margin-bottom:-22px}.qg:has(.qsom):not(:has(.qsom[style*="display: none"])) .gx{margin-bottom:0}
.qg .qsl{flex:1;display:flex;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none}.qg .qsl::-webkit-scrollbar{display:none}
.qg .sl{flex:0 0 100%;scroll-snap-align:center;scroll-snap-stop:always;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;padding:0 14px;text-align:center}
.qg .sl p{margin:0;font:700 26px/1.3 Quicksand,sans-serif}
.qg .sl h3{margin:-6px 0 0;font:700 28px Quicksand,sans-serif;color:#f2c14e}
.qg .eq{display:flex;align-items:center;justify-content:center;gap:8px;margin-top:4px;font:800 28px/1 Quicksand,sans-serif;color:#f6efdc}.qg .eq i{display:block;font-style:normal;width:42px;height:42px}.qg .eq i.pr{width:58px;height:58px;filter:drop-shadow(0 0 10px rgba(255,214,90,.7))}.qg .eq svg{width:100%;height:100%;display:block}/* v582: el dau i el premi, més grans i més separats; tot una mica més amunt */.qg .eq{gap:20px;margin-top:6px;font-size:44px}.qg .eq i.dau{width:auto;height:auto;font-size:76px;line-height:1}.qg .eq i.pr{width:88px;height:88px}.qg .sl.sec,.qg .sl[data-fora="mon"]{padding-bottom:max(0px,calc(22svh - 90px))}.qg .ch{width:150px;height:150px;animation:qbob 2.4s ease-in-out infinite}.qg .ch svg,.qg .tk svg,.qg .es svg{width:100%;height:100%;display:block}
@property --qr{syntax:'<percentage>';inherits:false;initial-value:135%}@keyframes qllum{from{--qr:24%}to{--qr:135%}}   /* v544 (ella): la llum del foc s'escampa pel bosc */
@keyframes qpols{0%,100%{filter:brightness(1) drop-shadow(0 0 3px rgba(255,226,130,.2))}50%{filter:brightness(1.12) drop-shadow(0 0 15px rgba(255,226,130,.9))}}   /* v543 (ella): pulsació de llum suau */
@keyframes qbob{50%{transform:translateY(-6px)}}
.qg .art{display:flex;align-items:center;justify-content:center;gap:14px;height:110px}
.qg .tk{width:70px;height:78px;animation:qtk 3s ease-in-out infinite}
.qg .tk4{width:96px;height:112px;display:grid;grid-template-columns:repeat(2,1fr);gap:4px 6px}.qg .tk4 i{display:block;min-height:0}
@keyframes qtk{0%,20%{transform:scale(0);opacity:0}35%{transform:scale(1.25);opacity:1}45%,100%{transform:scale(1)}}
.qg .ar{font-size:30px;font-weight:800}.qg .es{position:relative;width:92px;height:92px}.qg .es>span{position:absolute;inset:0}
.qg .es .on{animation:qes 3s ease-in-out infinite}@keyframes qes{0%,50%{opacity:0}65%,100%{opacity:1;filter:drop-shadow(0 0 10px rgba(255,214,90,.9))}}
.qdots{display:flex;justify-content:center;gap:12px;margin:8px 0 10px}.qdots i{width:12px;height:12px;border-radius:50%;background:rgba(255,255,255,.3);cursor:pointer}.qdots i.on{background:#f2c14e}
@media (prefers-reduced-motion:reduce){.qg *{animation:none!important}}`;
    document.head.appendChild(st);
    // VOCABULARI, diapositiva 2 (3-12-2026, ella): la MATEIXA pantalla de Colors (tot encès) + 2 fletxes:
    // les 2 glans d'Aprendre ➜ les 2 primeres de baix; les 2 de Jugar ➜ les 2 últimes. COLDEMO() és a vocabulari.html.
    const VOC2 = () => window.COLDEMO ? `<section class="sl v2"><div class="vbox"><div class="vdemo">${window.COLDEMO()}<svg class="varr" aria-hidden="true"></svg></div></div><p>Dues glans d’Aprendre i dues de Jugar encenen l’estel.</p></section>` : '';
    const arrows = () => { const d = G && G.querySelector('.vdemo'); if (!d || d._done) return; const box = G.querySelector('.vbox');
      d.style.transform = ''; const W = d.offsetWidth, H = d.offsetHeight; if (!W) return;
      const sc = Math.min(1, (box.clientWidth - 16) / W, box.clientHeight / H); d.style.transform = `scale(${sc})`; d.parentNode.style.height = H * sc + 'px';
      const R = d.getBoundingClientRect(), P = e => { const r = e.getBoundingClientRect(); return {x: (r.left - R.left) / sc, y: (r.top - R.top) / sc, w: r.width / sc, h: r.height / sc}; };
      const fg = [...d.querySelectorAll('.folder .fgla')].map(P), mg = [...d.querySelectorAll('.mway .mglans i')].map(P); if (fg.length < 4 || mg.length < 4) return;
      const path = (from, to, lane, col) => { const y1 = from.y + from.h / 2, y2 = to.y + to.h / 2, x1 = from.x - 2, x2 = to.x - 4, r = 10;
        const dd = `M${x1} ${y1}H${lane + r}Q${lane} ${y1} ${lane} ${y1 + r}V${y2 - r}Q${lane} ${y2} ${lane + r} ${y2}H${x2}`;
        return `<path d="${dd}" fill="none" stroke="#fff" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/><path class="vline" d="${dd}" fill="none" stroke="${col}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" marker-end="url(#vh${col.slice(1)})"/>`; };
      const mk = c => `<marker id="vh${c.slice(1)}" viewBox="0 0 10 10" refX="4" refY="5" markerWidth="3.2" markerHeight="3.2" orient="auto"><path d="M0 0L10 5L0 10z" fill="${c}" stroke="#fff" stroke-width="1.2"/></marker>`;
      const sv = d.querySelector('.varr'); sv.setAttribute('viewBox', `0 0 ${W} ${H}`); sv.setAttribute('width', W); sv.setAttribute('height', H);
      sv.innerHTML = `<defs>${mk('#d96a10')}${mk('#2b7a42')}</defs>` + path(fg[2], mg[2], 30, '#d96a10') + path(fg[0], mg[0], 10, '#2b7a42');
      d._done = true; };
    const vst = document.createElement('style'); vst.textContent = `.qg .v2{gap:14px;padding:0 10px}.v2 .vbox{width:100%;flex:1;min-height:0;max-height:calc(100% - 110px);display:flex;justify-content:center;align-items:flex-start}
.v2 .vdemo{position:relative;width:390px;flex:none;padding:16px 14px 16px 54px;background:#ecf7f6;border-radius:22px;transform-origin:top center;color:#17302a;text-align:left}
.v2 .vdemo .folders{display:grid;gap:20px;margin:6px 0 18px}.v2 .vdemo .mis{margin:0}.v2 .varr{position:absolute;left:0;top:0;pointer-events:none;overflow:visible}
.qg .st .gris svg{filter:grayscale(1) brightness(1.1);opacity:.7}.v2 .vline{stroke-dasharray:900;animation:vdraw 1.6s ease-out .4s backwards}@keyframes vdraw{from{stroke-dashoffset:900}}`; document.head.appendChild(vst);
    let G = null;
    const say = t => { try { const v = speechSynthesis.getVoices().find(v => /^ca/i.test(v.lang)); if (!v) return; const u = new SpeechSynthesisUtterance(t); u.lang = 'ca-ES'; u.voice = v; speechSynthesis.cancel(); speechSynthesis.speak(u); } catch {} };
    // FLETXA QUE CRIDA (8-12-2026, ella; DIAGONAL des de l'esquerra, en la direcció de la «t» d'«acabat», apuntant al «?»): a Inici, una fletxa daurada intermitent assenyala el «?» fins que es toca per primera vegada
    if (SEC === 'tot') { let vist = false; try { vist = !!localStorage.getItem('quebiroc-guia-vista'); } catch {}
      if (false && !vist) { const ar   /* 9-12-2026 (ella): el «?» ja no fa llum ni té fletxa; ara la 1a vegada hi ha el cercle taronja a un estel amb una fletxa cap a Vocabulari (paisatge.html) */ = document.createElement('div'); ar.className = 'qarr'; ar.setAttribute('aria-hidden', 'true');
        ar.innerHTML = '<svg viewBox="0 0 40 60"><path d="M20 4 L36 26 H26 V56 H14 V26 H4 Z" fill="#ffd84a" stroke="#7a4a00" stroke-width="3" stroke-linejoin="round"/></svg>';
        document.body.appendChild(ar);
        const as = document.createElement('style'); as.textContent = `.qarr{position:absolute;z-index:21;top:calc(max(12px,env(safe-area-inset-top)) + 24px);right:60px;width:30px;height:42px;pointer-events:none;filter:drop-shadow(0 0 8px rgba(255,214,90,.9));animation:qarr 1.1s ease-in-out infinite}.qarr svg{width:100%;height:100%;display:block;transform:rotate(58deg)}
@keyframes qarr{0%,100%{transform:translate(0,0);opacity:1}50%{transform:translate(-5px,3px);opacity:.35}}@media (prefers-reduced-motion:reduce){.qarr{animation:none}}`; document.head.appendChild(as);
        q.classList.add('cami');
        q.addEventListener('click', () => { ar.remove(); q.classList.remove('cami'); try { localStorage.setItem('quebiroc-guia-vista', '1'); } catch {} if (!CAMI.get('voc')) CAMI.blink(document.querySelector('.tabbar [data-k="voc"]'), 'voc'); }, {once: true}); } }
    q.addEventListener('click', async () => {
      if (!G) {
        try {
          const html = await (await fetch('index.html')).text();
          const doc = new DOMParser().parseFromString(html, 'text/html'); if (!(window.NIV && NIV.pres)) ['', '#b48be3', '', '#2fbf71'].forEach((c, i) => { const v = c && doc.querySelectorAll('#slides .sl.sec .ch svg')[i]; if (v) v.setAttribute('stroke', c); });   /* v591: el símbol, del color de la barra */
          /* v543 (ella): a l'entrada i al «?» de casa, 4 diapositives (sense data-fora); a cada apartat, la seva i la de la moneda */ const all = SEC === 'tot' ? [...doc.querySelectorAll('#slides .sl:not([data-fora])')]/* v560: totes les del bosc i, al final, la butaca. Abans: .slice(window.QFALTA ? 1 : 0, (window.NIV && NIV.pres) || window.QENTRA ? 1 : 9) */ /* v558 (ella): «Com vols aprendre?» és la PRIMERA; després, les del bosc. Al racó, només la primera (v547) */ : [doc.querySelectorAll('#slides .sl.sec')[SEC], window.NIV && NIV.pres ? null : doc.querySelector('#slides .sl[data-fora="mon"]')].filter(Boolean), s = all[0]; if (window.NIV && NIV.pres && SEC !== 'tot') all.forEach(x => { const e = x.querySelector('.eq'); if (e) e.remove(); });   /* v545: al prestatge, una sola diapositiva, sense premis */
          if (!s) return;
          {   // (8-12-2026: sempre) els dibuixos de les 2 primeres diapositives tenen l'estil a la portada: el copiem (només .art/.a1-.a4 i les seves animacions)
            const css = [...doc.querySelectorAll('style')].map(x => x.textContent).join('\n'), a = css.indexOf('.art{'), b = css.indexOf('.gdots{');
            if (a > 0 && b > a) { const z = document.createElement('style'); z.textContent = css.slice(a, b).replace(/(^|\n|\})(\.(?:art|a[1-4])\b)/g, '$1.qg $2'); document.head.appendChild(z); } }
          G = document.createElement('div'); G.className = 'qg'; G.setAttribute('role', 'dialog'); G.setAttribute('aria-label', 'Com funciona');
          const PUNTS = doc.querySelectorAll('#slides .sl')[1];   // 8-12-2026 (ella): la diapositiva dels punts (abans, a Vocabulari, VOC2 amb glans: guardat a sota, sense ús)
          let PH = PUNTS ? PUNTS.outerHTML : '';   // 9-12-2026 (ella): 2a diapositiva a TOTS els apartats, cadascun amb el seu premi (estel, flor, pedra, gla)
          if (PUNTS && typeof SEC === 'number') {
            const PR = [null,
              '<svg viewBox="-17 -17 34 34" aria-hidden="true">' + [0,1,2,3,4,5].map(i => `<ellipse cy="-7.4" rx="4.6" ry="7.4" transform="rotate(${i * 60})" fill="#b48be3" stroke="#7b55b8" stroke-width=".8"/>`).join('') + '<circle r="3.9" fill="#f6f2ff"/><circle cx="2.6" cy="0" r=".75" fill="#ffffff" stroke="#cdbbe8" stroke-width=".3"/><circle cx="1.3" cy="2.25" r=".75" fill="#ffffff" stroke="#cdbbe8" stroke-width=".3"/><circle cx="-1.3" cy="2.25" r=".75" fill="#ffffff" stroke="#cdbbe8" stroke-width=".3"/><circle cx="-2.6" cy="0" r=".75" fill="#ffffff" stroke="#cdbbe8" stroke-width=".3"/><circle cx="-1.3" cy="-2.25" r=".75" fill="#ffffff" stroke="#cdbbe8" stroke-width=".3"/><circle cx="1.3" cy="-2.25" r=".75" fill="#ffffff" stroke="#cdbbe8" stroke-width=".3"/><circle r="1.3" fill="#cfe6b0"/>' + '</svg>' /* 23-12-2026 (ella): HEPÀTICA LILA (herba fetgera, flor de bosc) en lloc de la margarida; res de rosa a l'app. Abans: margarida (14 pètals blancs, cor groc) */ /* 23-12-2026 (ella): les flors de Comunicació són MARGARIDES (pètals blancs, cor groc) */,
              '<svg viewBox="-20 -20 40 40" aria-hidden="true"><ellipse rx="17" ry="11" fill="#4f93d6" stroke="#0f2f52" stroke-width="1.5"/><ellipse cx="-6" cy="-4" rx="6" ry="3" fill="#fff" opacity=".7"/></svg>',
              '<svg viewBox="-17 -18 34 34" aria-hidden="true"><path d="M-7 -2c0 9 3 14 7 16 4-2 7-7 7-16z" fill="#d9963f" stroke="#7a4f1c" stroke-width="1.4"/><path d="M-9 -2c0-6 4-9 9-9s9 3 9 9z" fill="#7a5230"/><path d="M0 -11v-4" stroke="#5a3818" stroke-width="2" stroke-linecap="round"/></svg>'][SEC];
            const TX = ['un estel', 'una flor', 'una pedra', 'una gla'][SEC];
            const d = document.createElement('div'); d.innerHTML = PH; const st = d.querySelector('.st');
            if (PR && st) { st.querySelector('.off').innerHTML = PR; st.querySelector('.off').classList.add('gris'); st.querySelector('.on').innerHTML = PR; }
            d.querySelector('p').textContent = (SEC === 3 ? 'Cada ronda, joc o repte, 50 punts'   /* 17-12-2026 (ella) */ : SEC === 1 ? 'Cada activitat, 50 punts' : 'Cada joc, 50 punts') + '. Amb 100, guanyes ' + TX + '.'; d.querySelectorAll('.gs .g').forEach((g, i) => { if (i > 1) g.remove(); }); PH = d.innerHTML; }   /* 15-12-2026: 50 punts (abans «Cada activitat, 25 punts»), 2 monedes */
          const extra = /* 23-12-2026 (ella, a): dins dels apartats, la 2a diapositiva (punts) s'amaga perquè la 1a ja diu «moneda + moneda = premi». Abans: typeof SEC === 'number' && PH ? [PH] : */ all.slice(1).map(x => x.outerHTML);   // abans: només Vocabulari (SEC === 0)
          G.innerHTML = '<button class="gx" type="button" aria-label="Tanca">✕</button><div class="qsl">' + s.outerHTML + extra.join('') + '</div>' +
            (extra.length ? '<div class="qdots">' + '<i></i>'.repeat(extra.length + 1) + '</div>' : '');
          const sl = G.querySelector('.qsl'), dots = [...G.querySelectorAll('.qdots i')];
          const LL = [...sl.querySelectorAll('img')].filter(x => /qllum/.test(x.getAttribute('style'))), llum = k => LL.forEach(x => { x.style.animationName = 'none'; void x.offsetWidth; x.style.animationName = 'qllum'; x.style.animationPlayState = sl.children[k].contains(x) ? 'running' : 'paused'; });   /* v558: la llum s'escampa quan s'arriba a la diapositiva */
          let cur = -1; const onS = () => { const k = Math.round(sl.scrollLeft / sl.clientWidth); if (k === cur) return; cur = k; llum(k); dots.forEach((d, i) => d.classList.toggle('on', i === k)); { const pv = sl.children[k].querySelector('p'); if (!(window.QENTRA && sl.children[k].querySelector('[data-tria]'))) say(pv.dataset.veu || pv.textContent); /* v562 (ella): a partir de la 2a vegada, «Com vols aprendre?» no es llegeix en veu alta */ else try { speechSynthesis.cancel(); } catch {} } if (k === 1 && sl.querySelector('.v2')) arrows(); };
          sl.addEventListener('scroll', () => { clearTimeout(sl._t); sl._t = setTimeout(onS, 120); });
          dots.forEach((d, i) => d.addEventListener('click', () => sl.scrollTo({left: i * sl.clientWidth, behavior: 'smooth'})));
          G._reset = () => { sl.scrollLeft = window.QENTRA && SEC === 'tot' ? sl.clientWidth * (sl.children.length - 1) : 0; cur = -1; if (dots.length) onS(); else say(sl.querySelector('p').textContent); };
          G.querySelector('.gx').addEventListener('click', () => { G.hidden = true; try { speechSynthesis.cancel(); } catch {} });
          // v542 (ella): última diapositiva, «Com vols aprendre?». A = tanca la guia (el camí); B = obre totes les zones i va a Vocabulari
          const sh0 = () => G.querySelector('.qsom');
          G.addEventListener('click', e => { const b = e.target.closest('[data-tria]'); if (!b) return; const B = b.dataset.tria === 'B'; if (window.QENTRA) { const va = () => location.replace('paisatge.html'); let vist = true; try { NIV.tria(b.dataset.tria); sessionStorage.removeItem('quebiroc-entra'); speechSynthesis.cancel(); vist = !!localStorage.getItem('quebiroc-video-vist'); if (!B) localStorage.setItem('quebiroc-video-vist', '1'); } catch {} if (!B && !vist && window.CAMIV) CAMIV.posa(va); else va(); return; }   /* v561: el vídeo, només la 1a vegada que es tria l'A */   /* v559: venia de la portada */
            const VA = B || (window.NIV && NIV.pres);
            if (!B && sh0() && (G._primera || window.QFALTA)) { try { NIV.tria('A'); localStorage.setItem('quebiroc-video-vist', '1'); } catch {} sh0().click(); return; }   /* v561: la pregunta és l'ÚLTIMA; A = «Som-hi!» (vídeo i clariana) */
            if (B) { try { localStorage.removeItem('quebiroc-guia-falta'); } catch {} }   /* v561: ja ha vist les del bosc */
            if (G._primera && G._obre) { try { if (B) localStorage.setItem('quebiroc-guia-falta', '1'); } catch {}   /* v558: les diapositives del bosc, el dia que hi entri */
              if (!B) { try { NIV.tria('A'); } catch {} G._obre(); sl.scrollTo({left: sl.clientWidth, behavior: 'smooth'}); return; } }
            try { NIV.tria(b.dataset.tria); } catch {}
            if (VA) { try { localStorage.setItem('quebiroc-guia-auto', '1'); speechSynthesis.cancel(); } catch {} location.href = 'paisatge.html'; return; }   /* v551 (ella: «es veu la clariana»): si es canvia de món, la diapositiva NO es tanca; es queda fins que s'obre l'altra casa */
            if (G._tanca) G._tanca(); else { G.hidden = true; try { speechSynthesis.cancel(); } catch {} } if (B || (window.NIV && NIV.pres)) location.href = 'paisatge.html'; /* v545: la pantalla principal del prestatge (abans, vocabulari.html) */ });
          { const r = G.querySelector('[data-raco]'); if (r) r.onclick = () => { try { NIV.tria('B'); localStorage.setItem('quebiroc-guia-auto', '1'); localStorage.removeItem('quebiroc-guia-falta'); speechSynthesis.cancel(); } catch {} location.replace('paisatge.html'); }; }   /* v560: la butaca de la diapositiva */
          if (window.QENTRA && SEC === 'tot') {   /* v561 (ella): a partir de la 2a vegada, directe a «Com vols aprendre?», amb un «?» que torna a ensenyar les tres del bosc */
            const e = document.createElement('button'), qd = G.querySelector('.qdots'); e.type = 'button'; e.className = 'qexp'; e.textContent = '?'; e.setAttribute('aria-label', 'Què és el bosc?'); e.style.cssText = 'position:absolute;z-index:3;top:max(12px,env(safe-area-inset-top));right:14px;width:50px;height:50px;border-radius:50%;border:0;padding:0;background:#fff;color:#1f6a36;font:800 30px/1 Quicksand,system-ui,sans-serif;cursor:pointer';
            sl.style.overflowX = 'hidden'; if (qd) qd.style.visibility = 'hidden'; e.onclick = () => { e.remove(); sl.style.overflowX = ''; if (qd) qd.style.visibility = ''; sl.scrollLeft = 0; }; G.appendChild(e); }
          document.body.appendChild(G);
        } catch { return; }
      }
      G.hidden = false; G._reset();
      // 22-12-2026 (ella; idea de la 2a amiga): la 1a vegada que s'entra a CASA, la guia surt sola, SENSE botó per saltar-la;
      // a l'última diapositiva surt «Som-hi!», que la tanca. Després, la guia continua al «?» com sempre.
      if (q._primer) { q._primer = false; const gx = G.querySelector('.gx'), sl = G.querySelector('.qsl'); if (SEC === 'tot') gx.style.visibility = 'hidden'; else gx.addEventListener('click', () => { const b = G.querySelector('.qsom'); if (b) b.style.display = 'none'; });
        let sh = G.querySelector('.qsom'); if (!sh) { sh = document.createElement('button'); sh.type = 'button'; sh.className = 'qsom'; sh.textContent = 'Som-hi!'; G.appendChild(sh);
          const st = document.createElement('style'); st.textContent = '.qg .qsom{align-self:center;margin:6px 0 4px;min-height:58px;padding:0 44px;border-radius:999px;border:0;background:#f2c14e;color:#3b2400;font:800 22px Quicksand,sans-serif;box-shadow:0 5px 0 #a8790f;visibility:hidden}'; document.head.appendChild(st); }
        const tanca = () => { G._primera = false; if (window.QFALTA) { try { localStorage.setItem('quebiroc-guia-auto', '1'); localStorage.removeItem('quebiroc-guia-falta'); speechSynthesis.cancel(); } catch {} location.replace('paisatge.html'); return; }   /* v558: es torna a obrir casa i llavors volen els premis */ G.hidden = true; gx.style.visibility = ''; sh.style.visibility = 'hidden'; if (SEC !== 'tot') sh.style.display = 'none'; try { if (SEC === 'tot') localStorage.setItem('quebiroc-guia-auto', '1'); speechSynthesis.cancel(); } catch {} document.documentElement.classList.remove('primer'); };
        if (window.QFALTA && window.CAMIV) CAMIV.carrega(); sh.onclick = () => { if (SEC === 'tot' && window.CAMIV && (G._primera || window.QFALTA)) { try { speechSynthesis.cancel(); } catch {} CAMIV.posa(tanca); } else tanca(); };   /* v558 (ella): el vídeo del camí, abans de la clariana */ G._tanca = tanca; if (SEC === 'tot') { /* v561: els dos botons fan de «Som-hi!» */ if (G.querySelector('[data-tria]')) sh.style.display = 'none'; G._primera = true; if (window.CAMIV) CAMIV.carrega(); }   /* v560: sense triar abans */ if (false && G.querySelector('[data-tria]')) { /* v561: apagat (es triava la primera) */ /* v558 (ella): la 1a vegada, primer es tria (no es pot passar amb el dit); amb A, les diapositives del bosc i «Som-hi!» al final */ const qd = G.querySelector('.qdots'); G._primera = true; sh.style.display = 'none'; sl.style.overflowX = 'hidden'; if (qd) qd.style.visibility = 'hidden'; G._obre = () => { if (window.CAMIV) CAMIV.carrega(); sh.style.display = ''; sl.style.overflowX = ''; if (qd) qd.style.visibility = ''; }; }
        const mira = () => { const last = Math.round(sl.scrollLeft / sl.clientWidth) >= sl.children.length - 1; sh.style.visibility = last ? 'visible' : 'hidden'; };
        sl.addEventListener('scroll', mira); mira(); }
      if (q._to) { const sl = G.querySelector('.qsl'), k = q._to; q._to = 0; requestAnimationFrame(() => { sl.scrollLeft = k * sl.clientWidth; }); }
    });
    // 22-12-2026 (ella): la 1a vegada a casa, la guia s'obre sola
    if (SEC === 'tot') { let vista = false; try { vista = !!localStorage.getItem('quebiroc-guia-auto') && !window.QPEND; } catch {} if (!vista) { q._primer = true; q.click(); }   /* 23-12-2026: sense espera (abans 700 ms), perquè casa no es vegi abans */ }
    // v543 (28-12-2026, ella): la 1a vegada que s'obre cada APARTAT, dues diapositives (l'apartat i la moneda), una sola vegada. Un vel del color de la guia evita que es vegi l'apartat abans
    else if (/(vocabulari|comunicacio|gramatica|reptes)\.html$/.test(location.pathname) && !location.search) { const KA = 'quebiroc-guia-' + document.body.dataset.tab; let vist = true; try { vist = !!localStorage.getItem(KA); localStorage.setItem(KA, '1'); } catch {}
      if (!vist) { const vel = document.createElement('div'); vel.style.cssText = 'position:fixed;inset:0;z-index:99999;background:#0e2a21'; document.body.appendChild(vel); q._primer = true; q.click(); const t0 = Date.now(), it = setInterval(() => { if ((G && !G.hidden) || Date.now() - t0 > 4000) { clearInterval(it); vel.remove(); document.documentElement.classList.remove('guia1'); } }, 80); } }
    // 9-12-2026 (ella, opció b): tocar la fila dels 10 premis de la capçalera obre el «?» a la 2a diapositiva (monedes ➜ premi)
    document.addEventListener('click', e => { const pr = e.target.closest('.prem'); if (!pr || typeof SEC !== 'number') return; q._to = 0; /* 23-12-2026: ara només hi ha una diapositiva (abans q._to = 1) */ q.click(); });
  }
}

// PREMI A LA CAPÇALERA DE CADA APARTAT (9-12-2026, ella, opció a): al costat del títol, el premi de l'apartat i quants en porta (de 10):
// Vocabulari = estel, Comunicació = flor, Gramàtica = pedra, Reptes = gla (9-12-2026, ella: personatges; abans Comunicació = gla, Reptes = flor). Els mateixos punts que a casa (25 per activitat, 100 = 1 premi).
(() => {
  const SEC = {voc: 'Vocabulari', com: 'Comunicació', gram: 'Gramàtica', rep: 'Reptes'}[document.body.dataset.tab]; if (!SEC || (window.NIV && NIV.pres)) return;   /* v545: al prestatge, sense fila de premis */
  const IC = {
    Vocabulari: '<svg viewBox="0 0 100 100"><path d="M50 7L62 37L94 39L69 59L77 91L50 73L23 91L31 59L6 39L38 37Z" fill="#ffd84a" stroke="#7a4a00" stroke-width="5" stroke-linejoin="round"/></svg>',
    'Comunicació': '<svg viewBox="-17 -17 34 34" aria-hidden="true">' + [0,1,2,3,4,5].map(i => `<ellipse cy="-7.4" rx="4.6" ry="7.4" transform="rotate(${i * 60})" fill="#b48be3" stroke="#7b55b8" stroke-width=".8"/>`).join('') + '<circle r="3.9" fill="#f6f2ff"/><circle cx="2.6" cy="0" r=".75" fill="#ffffff" stroke="#cdbbe8" stroke-width=".3"/><circle cx="1.3" cy="2.25" r=".75" fill="#ffffff" stroke="#cdbbe8" stroke-width=".3"/><circle cx="-1.3" cy="2.25" r=".75" fill="#ffffff" stroke="#cdbbe8" stroke-width=".3"/><circle cx="-2.6" cy="0" r=".75" fill="#ffffff" stroke="#cdbbe8" stroke-width=".3"/><circle cx="-1.3" cy="-2.25" r=".75" fill="#ffffff" stroke="#cdbbe8" stroke-width=".3"/><circle cx="1.3" cy="-2.25" r=".75" fill="#ffffff" stroke="#cdbbe8" stroke-width=".3"/><circle r="1.3" fill="#cfe6b0"/>' + '</svg>' /* 23-12-2026 (ella): HEPÀTICA LILA (herba fetgera, flor de bosc) en lloc de la margarida; res de rosa a l'app. Abans: margarida (14 pètals blancs, cor groc) */,
    'Gramàtica': '<svg viewBox="-20 -14 40 28"><ellipse rx="17" ry="11" fill="#4f93d6" stroke="#0f2f52" stroke-width="1.5"/><ellipse cx="-6" cy="-4" rx="6" ry="3" fill="#fff" opacity=".7"/></svg>',
    Reptes: '<svg viewBox="-10 -16 20 31"><path d="M-7 -2c0 9 3 14 7 16 4-2 7-7 7-16z" fill="#d9963f" stroke="#7a4f1c" stroke-width="1.4"/><path d="M-9 -2c0-6 4-9 9-9s9 3 9 9z" fill="#7a5230"/><path d="M0 -11v-4" stroke="#5a3818" stroke-width="2" stroke-linecap="round"/></svg>'};
  let p = 0;
  if (typeof QPUNTS !== 'undefined') p = QPUNTS.sec()[SEC] || 0;   /* 24-12-2026 (ella, a, v463): a Reptes TORNA LA FILA DE 10 GLANS, les del NIVELL on ets, com els altres 3. Abans (v452): QPUNTS.sec(SEC === 'Reptes' ? 0 : undefined) */   /* 24-12-2026: a Reptes, el número de dalt = TOTES les glans (de tots els nivells); casa i el progrés, les del nivell */
  else if (SEC === 'Reptes') { try { p = 100 * (JSON.parse(localStorage.getItem('quebiroc-reptes-fets')) || []).length; } catch {} /* 25-12-2026 (ella, Ok Cc, v464): a REPTES CADA ACTIVITAT = UNA GLA SENCERA (100 punts; abans 50 = mitja gla) */   /* 15-12-2026: 50 per ronda */ }   // Reptes no carrega tema.js   // 9-12-2026: mateixos punts que casa (tema.js)
  const MONEDA = '<svg viewBox="0 0 100 100" aria-hidden="true"><defs><radialGradient id="cgcap" cx="35%" cy="30%"><stop offset="0" stop-color="#fff3b0"/><stop offset=".45" stop-color="#ffd84a"/><stop offset="1" stop-color="#e0a114"/></radialGradient></defs><circle cx="50" cy="50" r="44" fill="url(#cgcap)" stroke="#b87a06" stroke-width="6"/><circle cx="50" cy="50" r="34" fill="none" stroke="#8a5200" stroke-width="3" opacity=".55"/><path d="M50 76V64M50 66C42 68 37 63 40 57C33 56 32 48 38 45C34 39 39 32 45 34C46 27 54 27 55 34C61 32 66 39 62 45C68 48 67 56 60 57C63 63 58 68 50 66Z" fill="#c98a12" stroke="#8a5200" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';   /* v527: la mateixa que ESP.COIN */
  const N = Math.min(10, Math.floor(p / 100));
  const st = document.createElement('style'); st.textContent = `.prem-h{display:flex;flex-wrap:wrap;align-items:center;column-gap:10px;row-gap:4px}.prem{display:inline-flex;align-items:center;gap:6px;padding:3px 11px 3px 7px;border-radius:999px;background:rgba(0,0,0,.22);color:#ffd84a;font:800 22px/1.2 Quicksand,system-ui,sans-serif;vertical-align:middle;white-space:nowrap}.prem svg{width:28px;height:28px;display:block}@media(max-width:380px){.prem{font-size:19px}.prem svg{width:24px;height:24px}}`;
  st.textContent += '.prem.pst.brilla{animation:pbr .8s ease-in-out 2}@keyframes pbr{0%,100%{box-shadow:0 2px 6px rgba(0,0,0,.18)}50%{box-shadow:0 0 0 4px #ffd84a,0 0 26px 8px rgba(255,216,74,.95)}}.prem.pst i.salta{animation:psl .8s cubic-bezier(.3,1.6,.5,1) .3s 1}@keyframes psl{50%{transform:scale(1.55) translateY(-4px)}}@media (prefers-reduced-motion:reduce){.prem.pst.brilla{animation:none;box-shadow:0 0 0 4px #ffd84a}.prem.pst i.salta{animation:none}}.prem.pst{cursor:pointer;--z:clamp(24px,7.5vw,34px);display:inline-grid;grid-template-columns:repeat(10,var(--z));gap:4px clamp(2px,.8vw,6px);padding:8px 10px;flex:none;margin-top:10px;max-width:none;border-radius:18px;background:#fffaf0;box-shadow:0 2px 6px rgba(0,0,0,.18)}.prem.pst.nar{}.prem.pst i{position:relative;width:var(--z);height:var(--z);display:flex;align-items:center;justify-content:center}.prem.pst svg{width:var(--z)!important;height:var(--z)!important;display:block}.prem.pst i.off>svg{filter:grayscale(1) brightness(1.05) contrast(.7);opacity:.75}.prem.pst b{position:absolute;inset:0;display:flex;align-items:center;justify-content:center}.prem-n{display:inline-flex;align-items:center;gap:3px;margin-left:6px;padding-left:9px;border-left:2px solid rgba(255,255,255,.35)}.prem-n svg{width:22px!important;height:22px!important}.prem-p{display:inline-flex;align-items:center;margin-left:4px;padding-left:9px;border-left:2px solid rgba(255,255,255,.35);height:30px}.prem-p svg{width:24px;height:30px}';
  st.textContent += '.prem.pst.ambmes{--z:clamp(19px,5.8vw,31px);grid-template-columns:repeat(10,var(--z)) auto;align-items:center;gap:4px clamp(1px,.5vw,6px);padding:8px}.prem .pmes{font:800 22px/1 Quicksand,system-ui,sans-serif;color:#8a4a12;padding-left:4px;white-space:nowrap;display:inline-flex;align-items:center;gap:3px;font-style:normal}.prem.pst .pmes svg{width:24px!important;height:24px!important}';
  st.textContent += '.prem.rnum .rmig{display:block;width:26px;height:26px;margin-left:-4px;opacity:.95}.prem.rnum .rmig svg{width:100%;height:100%;display:block}';
  st.textContent += '.prem.pst.rnum{display:inline-flex;grid-template-columns:none;align-items:center;gap:10px;padding:6px 18px 6px 12px}.prem.rnum i{display:block;width:30px;height:38px}.prem.rnum i svg{width:100%;height:100%;display:block}.prem.rnum .rn{font-size:28px;color:#5c3510;min-width:1ch}';
  document.head.appendChild(st);
  const h = document.querySelector('header h1'); if (!h) return;
  const put = () => { const top = SEC !== 'Vocabulari' || !location.hash.replace('#', ''); const b = h.querySelector('.prem');
    if (!top) { if (b) b.remove(); return; } if (b) return;
    const s = document.createElement('span'); s.className = 'prem'; const CUR = N >= 10 ? 100 : p % 100;   /* 9-12-2026 (ella, opció a): «25/100» = punts del premi que s'està fent (els decimals «0,25/10» confonien); al costat, petit, els premis que ja té */
    s.setAttribute('aria-label', CUR + ' de 100 punts' + (N ? ', ' + N + ' premis' : '')); s.innerHTML = IC[SEC] + CUR + '/100' + (N ? `<span class="prem-n">${IC[SEC]}${N}</span>` : '');
    // 9-12-2026 (ella, PROVA a Vocabulari): sense números, 10 ESTELS (5 + 5) grisos que s'encenen; el següent s'omple de baix a dalt amb els punts que porta
    { const P = IC[SEC], NM = {Vocabulari: 'estels', 'Comunicació': 'flors', 'Gramàtica': 'pedres', Reptes: 'glans'}[SEC];   // 9-12-2026 (ella, opció c): als 4 apartats, 10 premis en UNA FILA (ella, v277; abans 5 + 5) grisos que s'encenen; el següent s'omple de baix a dalt; sense números. Abans: «25/100» (línies de dalt, sobreescrites)
      s.className = 'prem pst' + (SEC === 'Reptes' ? ' nar' : ''); s.setAttribute('aria-label', N + ' ' + NM + ' de 10');
      s.innerHTML = Array.from({length: 10}, (_, k) => `<i class="${k < N ? '' : 'off'}">${P}${k === N && CUR && N < 10 ? `<b style="clip-path:inset(${100 - CUR}% 0 0 0)">${P}</b>` : ''}</i>`).join(''); } if (SEC === 'Reptes' && false) { /* 24-12-2026 (ella, a, v463): AMAGAT, torna la fila de 10 glans grises */ const G = String(Math.floor(p / 100)), MIG = p % 100 >= 50;   /* 24-12-2026 (ella, Ok): SENSE DECIMALS: només glans senceres; la moneda de 50 que espera la seva parella, petita al costat. Abans (v420): String(Math.floor(p / 50) / 2).replace('.', ',') → «2,5» */   /* 23-12-2026 (ella, a): amb una moneda de més, decimals: «2,5» (amb coma). Abans: Math.floor(p / 100) */   /* 23-12-2026 (ella): a Reptes, en lloc de la fila de 10 glans (la fila és cosa dels nivells), el NOMBRE de glans que portes + el dibuix: «🌰 34» */
        s.className = 'prem pst nar rnum'; s.setAttribute('aria-label', G + (G === '1' ? ' gla' : ' glans')); s.innerHTML = `<i>${IC[SEC]}</i><span class="rn">${G}</span>${MIG && typeof ESP !== 'undefined' && ESP.COIN ? `<em class="rmig" aria-label="i una moneda de 50">${ESP.COIN}</em>` : ''}`; }
      /* v512 (ella, 27-12-2026): «+N» AL COSTAT DE LES 10 GLANS: les partides repetides (`quebiroc-reptes-mes`) i les glans de més de 10, del nivell on ets (el mateix número que a «El meu progrés»). Si vens d'una partida amb +1 (?mes=1), el número puja amb espurnes i so. */
      /* v527 (ella, «Cc»): ara és la MONEDA + quantes en portes en aquest apartat (repetir, «Més jocs»), també a Vocabulari i Gramàtica; els premis de més de 10, només a «El meu progrés» */
      { let ex = 0; const nv = window.NIV ? NIV.n() : 1; try { const M = JSON.parse(localStorage.getItem(SEC === 'Reptes' ? 'quebiroc-reptes-mes' : 'quebiroc-mes')) || {}; for (const k in M) { const [id, l] = k.split('|'); if ((+l || 1) !== nv) continue; if (SEC === 'Reptes' || (SEC === 'Comunicació' && id.startsWith('com:')) || (typeof TEMES !== 'undefined' && TEMES[id] && (TEMES[id].sec || 'Vocabulari') === SEC)) ex += M[k]; } } catch {}
        if (ex) { const e = document.createElement('em'); e.className = 'pmes'; const PM = n => { e.innerHTML = MONEDA.replace(/cgcap/g, 'cgcap-cap') + n; }; PM(ex); s.classList.add('ambmes'); s.appendChild(e); s.setAttribute('aria-label', (s.getAttribute('aria-label') || '') + ', i ' + ex + ' monedes');
          if (/[?&]mes=1/.test(location.search)) { history.replaceState(null, '', location.pathname + location.hash); if (ex > 1) PM(ex - 1); else e.style.opacity = 0;
            setTimeout(() => { PM(ex); e.style.opacity = ''; e.animate([{transform: 'scale(1)'}, {transform: 'scale(1.9)'}, {transform: 'scale(1)'}], {duration: 700, easing: 'cubic-bezier(.3,1.4,.5,1)'}); s.classList.add('brilla'); try { ESP.estel(); ESP.burst(ESP.centre(e), {n: 34, r: 70}); } catch {} }, 700); } } }
      h.appendChild(s); h.classList.add('prem-h');
    // 23-12-2026 (ella, Cc): GLA NOVA (?gla=1): dues monedes de 50 s'ajunten al mig, surt la gla, vola fins al dibuix de dalt i el número puja (p. ex. 0 → 1). Bonic i àgil (~2 s).
    if (SEC === 'Reptes' && /[?&]gla=1/.test(location.search) && s.querySelector('.rn')) {   /* v463: sense el número, aquesta animació no es fa */ history.replaceState(null, '', location.pathname + location.hash);
      const G = Math.floor(p / 100), ic = s.querySelector('i'), rn = s.querySelector('.rn'), E = typeof ESP !== 'undefined' ? ESP : null, fi = () => { rn.textContent = G; s.classList.add('brilla'); ic.classList.add('salta'); rn.animate([{transform: 'scale(1)'}, {transform: 'scale(1.7)'}, {transform: 'scale(1)'}], {duration: 500, easing: 'ease-out'}); try { E.estel(); E.burst(E.centre(ic), {n: 34, r: 70}); } catch {} };
      if (G >= 1 && ic && rn) { rn.textContent = G - 1;   /* 24-12-2026: abans de la gla nova, el número d'abans (sense decimals; abans «N,5») */
        if (matchMedia('(prefers-reduced-motion: reduce)').matches) setTimeout(fi, 300);
        else { const cx = innerWidth / 2, cy = innerHeight * .46, ov = document.createElement('div'); ov.style.cssText = 'position:fixed;inset:0;z-index:9500;pointer-events:none;background:rgba(40,25,5,.18)';
          const mk = (html, z) => { const d = document.createElement('div'); d.innerHTML = html; d.style.cssText = `position:fixed;left:${cx - z / 2}px;top:${cy - z / 2}px;width:${z}px;height:${z}px`; const v = d.querySelector('svg'); if (v) v.style.cssText = 'width:100%;height:100%;display:block'; ov.appendChild(d); return d; };
          const C = (E && E.COIN) || '', a = mk(C, 86), b = mk(C, 86), g = mk(IC.Reptes, 110); g.style.opacity = 0; document.body.appendChild(ov);
          const o = {easing: 'cubic-bezier(.3,.9,.4,1)', fill: 'forwards'};
          a.animate([{transform: 'translateX(-130px) scale(.5)', opacity: 0}, {transform: 'translateX(-52px) scale(1)', opacity: 1, offset: .45}, {transform: 'translateX(-52px) scale(1)', opacity: 1, offset: .62}, {transform: 'translateX(0) scale(.6)', opacity: 0}], {duration: 750, ...o});
          b.animate([{transform: 'translateX(130px) scale(.5)', opacity: 0}, {transform: 'translateX(52px) scale(1)', opacity: 1, offset: .45}, {transform: 'translateX(52px) scale(1)', opacity: 1, offset: .62}, {transform: 'translateX(0) scale(.6)', opacity: 0}], {duration: 750, ...o});
          try { E.ding(); } catch {}
          setTimeout(() => { try { E.burst({x: cx, y: cy}, {n: 30, r: 85}); } catch {} g.animate([{transform: 'scale(.3)', opacity: 0}, {transform: 'scale(1.25)', opacity: 1, offset: .6}, {transform: 'scale(1)', opacity: 1}], {duration: 420, ...o}); }, 700);
          setTimeout(() => { const r = ic.getBoundingClientRect(), dx = r.left + r.width / 2 - cx, dy = r.top + r.height / 2 - cy, k = r.height / 110;
            ov.animate([{background: 'rgba(40,25,5,.18)'}, {background: 'rgba(40,25,5,0)'}], {duration: 600, fill: 'forwards'});
            g.animate([{transform: 'translate(0,0) scale(1)'}, {transform: `translate(${dx * .45}px,${dy * .45 - 40}px) scale(${(1 + k) / 1.6}) rotate(-12deg)`, offset: .5}, {transform: `translate(${dx}px,${dy}px) scale(${k}) rotate(0)`}], {duration: 620, easing: 'ease-in-out', fill: 'forwards'});
            try { E.fly({x: cx, y: cy}, {x: cx + dx, y: cy + dy}, {n: 14, ms: 560, spread: 30}); } catch {} }, 1250);
          setTimeout(() => { ov.remove(); fi(); }, 1880); } } }
    else
    // 9-12-2026 (ella): en tornar d'una ronda de Reptes amb punts nous (?nou=1), la fila de glans de dalt brilla i la gla que s'omple fa un saltet
    if (/[?&]nou=1/.test(location.search)) { history.replaceState(null, '', location.pathname + location.hash); s.classList.add('brilla');
      const g = s.classList.contains('rnum') ? s.querySelector('i') : s.querySelectorAll('i')[Math.min(9, N - (CUR ? 0 : 1) < 0 ? 0 : (CUR ? N : N - 1))]; if (g) g.classList.add('salta'); } };   // 9-12-2026 (ella, c): Reptes, la gla següent que s'omple
  put(); new MutationObserver(put).observe(h, {childList: true}); addEventListener('hashchange', () => setTimeout(put, 0));
})();
