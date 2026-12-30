/* 25-12-2026 (ella, «A Cc», v465): COFRE DURANT EL JOC.
   A tots els jocs i quizzos, al costat de «↻ Torna a començar», un botó de COFRE.
   El cofre s'obre en una CAPA damunt del joc; mentre és obert, el JOC S'ATURA (rellotge, temporitzadors i animacions)
   i, en tancar-lo, CONTINUA ON ERA.
   Com: un RELLOTGE VIRTUAL. Aquest fitxer s'ha de carregar ABANS que el codi del joc (al <head>). */
(() => {
  const rn = performance.now.bind(performance), dn = Date.now.bind(Date);
  let off = 0, pAt = null;                       // temps aturat acumulat; moment en què s'ha aturat
  const vnow = () => (pAt !== null ? pAt : rn()) - off;
  performance.now = vnow;
  Date.now = () => dn() - off - (pAt !== null ? rn() - pAt : 0);
  // temporitzadors
  const oST = window.setTimeout.bind(window), oCT = window.clearTimeout.bind(window);
  const oRAF = window.requestAnimationFrame.bind(window), oCAF = window.cancelAnimationFrame.bind(window);
  let seq = 1; const TM = new Map(), RQ = new Map();
  const arma = (id, r) => { r.nid = oST(() => { TM.delete(id); r.fn(...r.a); }, Math.max(0, r.due - vnow())); };
  window.setTimeout = (fn, ms, ...a) => { if (typeof fn !== 'function') return oST(fn, ms, ...a); const id = 1e6 + seq++;
    if (pAt !== null) { const r = {libre: true}; r.nid = oST(() => { TM.delete(id); fn(...a); }, ms); TM.set(id, r); return id; }   /* creat mentre el cofre és obert (el cofre mateix): corre normal */
    const r = {fn, a, due: vnow() + (+ms || 0)}; TM.set(id, r); arma(id, r); return id; };
  window.clearTimeout = id => { const r = TM.get(id); if (r) { oCT(r.nid); TM.delete(id); } else oCT(id); };
  const IV = new Map();
  window.setInterval = (fn, ms, ...a) => { const id = 1e6 + seq++; const tick = () => { IV.set(id, window.setTimeout(tick, ms)); fn(...a); }; IV.set(id, window.setTimeout(tick, ms)); return id; };
  window.clearInterval = id => { if (IV.has(id)) { window.clearTimeout(IV.get(id)); IV.delete(id); } };
  window.requestAnimationFrame = cb => { const id = 1e6 + seq++; if (pAt !== null) return oRAF(cb); const r = {cb}; RQ.set(id, r); r.nid = oRAF(ts => { RQ.delete(id); cb(ts - off); }); return id; };
  window.cancelAnimationFrame = id => { const r = RQ.get(id); if (r) { if (r.nid) oCAF(r.nid); RQ.delete(id); } else oCAF(id); };
  /* 25-12-2026 (ella): en tornar del cofre, la veu TORNA A DIR l'última frase del joc (la pregunta), perquè no quedi un buit */
  let darrera = null;
  try { const sp = speechSynthesis.speak.bind(speechSynthesis); speechSynthesis.speak = u => { if (pAt === null && u && u.text) darrera = u; return sp(u); }; } catch {}
  const repeteix = () => { if (!darrera) return; try { const u = new SpeechSynthesisUtterance(darrera.text); ['lang', 'voice', 'rate', 'pitch', 'volume'].forEach(k => { if (darrera[k] != null) u[k] = darrera[k]; }); speechSynthesis.cancel(); speechSynthesis.speak(u); } catch {} };
  let anims = [];
  const QPAUSA = {
    get aturat() { return pAt !== null; },
    atura() { if (pAt !== null) return; pAt = rn();
      TM.forEach(r => { if (!r.libre) oCT(r.nid); }); RQ.forEach(r => { if (r.nid) oCAF(r.nid); r.nid = 0; });
      try { anims = document.getAnimations().filter(a => a.playState === 'running'); anims.forEach(a => a.pause()); } catch { anims = []; }
      try { speechSynthesis.cancel(); } catch {} },
    segueix(senseVeu) { if (pAt === null) return; off += rn() - pAt; pAt = null;
      TM.forEach((r, id) => { if (!r.libre) arma(id, r); }); RQ.forEach((r, id) => { r.nid = oRAF(ts => { RQ.delete(id); r.cb(ts - off); }); });
      anims.forEach(a => { try { a.play(); } catch {} }); anims = []; if (!senseVeu) window.setTimeout(repeteix, 350); } };
  /* neteja(): treu TOTS els temporitzadors pendents (per «↻ Torna a començar»: res de la partida vella no torna a passar) */
  QPAUSA.neteja = () => { TM.forEach(r => oCT(r.nid)); TM.clear(); IV.clear(); RQ.forEach(r => { if (r.nid) oCAF(r.nid); }); RQ.clear(); };
  window.QPAUSA = QPAUSA;

  // EL BOTÓ DE COFRE (mateix dibuix que «Repassa») i LA CAPA
  const COFRE = '<svg viewBox="0 0 100 90" aria-hidden="true"><rect x="6" y="34" width="88" height="50" rx="8" fill="#a8652c" stroke="#5c3510" stroke-width="4"/><path d="M6 40 Q6 8 50 8 Q94 8 94 40 Z" fill="#c07a3a" stroke="#5c3510" stroke-width="4"/><rect x="6" y="36" width="88" height="8" fill="#e7b43a"/><rect x="42" y="38" width="16" height="22" rx="3" fill="#e7b43a" stroke="#5c3510" stroke-width="3"/><circle cx="50" cy="47" r="3" fill="#5c3510"/></svg>';
  const st = document.createElement('style');
  st.textContent = '.qbar{display:flex;justify-content:center;align-items:center;gap:12px;flex-wrap:nowrap}.qbar[hidden]{display:none!important}.qcof{flex:none;display:flex;align-items:center;justify-content:center;width:58px;height:52px;padding:0;border:3px solid #c07a3a;border-radius:16px;background:#fff7e8;box-shadow:0 4px 0 rgba(0,0,0,.14);cursor:pointer}.qcof svg{width:40px;height:36px;display:block}.qcof:active{transform:translateY(2px)}.qcof[hidden]{display:none!important}'
    + '.qcapa{position:fixed;inset:0;z-index:2000;background:#fffaf0;display:flex;flex-direction:column;overscroll-behavior:none;touch-action:pan-y}.qcapa iframe,.qcapa .qin{flex:1 1 auto;min-height:0;width:100%;border:0;background:#fffaf0}.qcapa .qin{overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch}.qcapa .qpeu{flex:none;display:flex;justify-content:center;padding:10px 12px max(12px,env(safe-area-inset-bottom));background:#fffaf0;box-shadow:0 -3px 10px rgba(0,0,0,.08)}html.qcapa-on,html.qcapa-on body{overflow:hidden!important;overscroll-behavior:none}.qcapa .qx{justify-content:center;min-width:180px;padding:15px 28px;font-size:21px;z-index:2;display:flex;align-items:center;gap:8px;padding:12px 22px;border:0;border-radius:999px;background:#2f9e44;color:#fff;font:800 19px/1 Quicksand,system-ui,sans-serif;box-shadow:0 4px 0 #1d6b2d}.qcapa .qx:active{transform:translateY(2px)}';
  document.head.appendChild(st);
  const QCOFRE = {
    SVG: COFRE,
    boto: () => { const b = document.createElement('button'); b.type = 'button'; b.className = 'qcof'; b.setAttribute('aria-label', 'El cofre: repassa les paraules'); b.innerHTML = COFRE; return b; },
    /* obre(url): el cofre en una capa (iframe). Es tanca quan el cofre «se'n va» (la fletxa, Som-hi!) o amb el botó «▶ Juga». */
    obre(url, enTancar) { if (document.querySelector('.qcapa')) return; QPAUSA.atura();
      const c = document.createElement('div'); c.className = 'qcapa'; c.innerHTML = '<iframe title="El cofre"></iframe><div class="qpeu"><button type="button" class="qx">▶ Juga</button></div>'; document.documentElement.classList.add('qcapa-on');
      document.body.appendChild(c); const f = c.querySelector('iframe'); let n = 0, h0 = null;
      const tanca = () => { if (!c.isConnected) return; c.remove(); document.documentElement.classList.remove('qcapa-on'); QPAUSA.segueix(!!enTancar); if (enTancar) enTancar(); };
      c.querySelector('.qx').onclick = tanca;
      f.addEventListener('load', () => { n++; if (n > 1) return tanca();
        try { const d = f.contentDocument, x = d.createElement('style'); x.textContent = '.tabbar{display:none!important}body.has-tabbar{padding-bottom:24px!important}'; d.head.appendChild(x); } catch {}   /* dins la capa, sense la barra de baix (hi ha el botó «Juga») */
        try { const w = f.contentWindow; h0 = w.location.hash; w.addEventListener('hashchange', () => { if (w.location.hash !== h0) tanca(); }); } catch {} });
      f.src = url; },
    /* capa amb HTML propi (quizzos: el cofre ja és a la mateixa pàgina) */
    obreHtml(html, enTancar) { if (document.querySelector('.qcapa')) return null; QPAUSA.atura();
      const c = document.createElement('div'); c.className = 'qcapa'; c.innerHTML = '<div class="qin">' + html + '</div><div class="qpeu"><button type="button" class="qx">▶ Juga</button></div>'; document.documentElement.classList.add('qcapa-on');
      document.body.appendChild(c); c.querySelector('.qx').onclick = () => { c.remove(); document.documentElement.classList.remove('qcapa-on'); QPAUSA.segueix(!!enTancar); if (enTancar) enTancar(); }; return c; } };
  window.QCOFRE = QCOFRE;
})();

/* v486 (ella, 26-12-2026: «B a tots els jocs»): LLEGIR LA FRASE ABANS DEL COMPTE ENRERE. La veu la diu i, quan l'acaba (i mai abans del temps de llegir-la), crida `done`.
   Sense veu, només el temps de llegir. Ho fan servir colors-joc.js, gram-tema.html i reptes-inici.js: la frase queda quieta i, a sota, hi surten els números. */
window.QLLEGIR = (text, done, rate = .95) => { const t = String(text).replace(/\u2011/g, '-'), min = 1200 + t.length * 45, t0 = performance.now(); let fet = false;
  const seg = () => { if (fet) return; fet = true; setTimeout(done, Math.max(350, min - (performance.now() - t0))); };
  /* v584 (ella: a Aprendre no se sentia la frase): en obrir la pàgina, el mòbil encara carrega les veus; s'espera la catalana fins a 2,5 s */
  const veu = () => { if (typeof CA === 'undefined') return null; if (!CA.voice) try { CA.voice = speechSynthesis.getVoices().find(x => /^ca(-|_|$)/i.test(x.lang)) || null; } catch {} return CA.voice; };
  const parla = (v, cop) => { try { if (speechSynthesis.speaking || speechSynthesis.pending) speechSynthesis.cancel(); let viu = false; const u = new SpeechSynthesisUtterance(t); u.voice = v; u.lang = v.lang; u.rate = rate; u.onstart = () => { viu = true; };
      u.onend = seg; u.onerror = () => { if (window.QLLEGIR.u === u) seg(); }; window.QLLEGIR.u = u; speechSynthesis.speak(u); setTimeout(seg, min + 6000);
      if (!cop) setTimeout(() => { if (!viu && !fet && !speechSynthesis.speaking) parla(v, 1); }, 1200);   /* si el mòbil se l'ha empassat, un segon intent */ } catch { seg(); } };
  const espera = () => { const v = veu(); if (v) return parla(v); let n = 0; try { n = speechSynthesis.getVoices().length; } catch {} if (typeof CA === 'undefined' || typeof speechSynthesis === 'undefined' || performance.now() - t0 > (n ? 700 : 2500)) return seg(); setTimeout(espera, 80); }; espera(); };

