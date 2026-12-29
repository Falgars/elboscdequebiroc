// VÍDEO DEL CAMÍ (29-12-2026, ella: «Posa el vídeo 3 al seu lloc, abans de la clariana»). Esquema provisional: ella farà el bo amb un altre programa (llavors, canviar només cami-bosc.mp4).
// Surt UNA VEGADA: després de «Som-hi!», la primera vegada que s'entra al bosc. Acaba amb la clariana i es fon amb casa. Dibuixos i sons fets per nosaltres (eines/video-cami, versió 3).
// v564 (29-12-2026, ella, «Cc»): VÍDEO DEL ROURE (cami-roure.mp4, «pedra a pedra», eines/video-roure): en passar de la clariana al roure de la Queralt, després de la cerimònia (nivells.js). opc = {src, fi: segon en què acaba, nav: en acabar s'obre una altra pàgina}
window.CAMIV = (() => {
  let v = null;
  const carrega = (src = 'cami-bosc.mp4', vull) => { if (vull && v && v.error) v = null; if ((v && v.dataset.src === src) || (!vull && matchMedia('(prefers-reduced-motion:reduce)').matches)) return;   /* vull (v570): la persona ha tocat el dibuix a «El meu progrés» per tornar-lo a veure */ v = document.createElement('video'); v.preload = 'auto'; v.playsInline = true; v.setAttribute('playsinline', ''); v.dataset.src = v.src = src; v.dataset.src = src; };
  const posa = (fi, opc = {}) => {
    carrega(opc.src, opc.vull); const FI = opc.fi || 25.9; if (!v || v.error) return fi();
    const d = document.createElement('div'); d.className = 'camiv'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-label', 'El camí fins a la clariana del bosc');
    d.style.cssText = 'position:fixed;inset:0;z-index:100000;background:#0e1626;transition:opacity .9s';
    // el vídeo és 360×624 (la clariana de casa); omple la pantalla i, al final, s'ajusta al lloc exacte de la clariana
    const c = Math.max(innerWidth / 360, innerHeight / 624), ox = (innerWidth - 360 * c) / 2, oy = (innerHeight - 624 * c) / 2; d.style.overflow = 'hidden';
    v.style.cssText = `position:absolute;left:${ox}px;top:${oy}px;width:${360 * c}px;height:${624 * c}px;display:block;transform-origin:0 0;transition:transform 1.3s ease-in-out,opacity .9s`; d.appendChild(v);
    const b = document.createElement('button'); b.type = 'button'; b.textContent = opc.vull ? 'Tanca ✕' : 'Salta ➜'; b.setAttribute('aria-label', opc.vull ? 'Tanca el vídeo' : 'Salta el vídeo');
    b.style.cssText = 'position:absolute;right:14px;top:14px;min-height:48px;padding:0 18px;border:0;border-radius:999px;background:rgba(8,18,30,.5);color:#fff;font:700 18px Quicksand,sans-serif;cursor:pointer'; d.appendChild(b);
    document.body.appendChild(d);
    let fet = false; const acaba = suau => { if (fet) return; fet = true; clearTimeout(t); document.removeEventListener('visibilitychange', vis); b.remove(); if (!opc.nav) fi(); d.style.pointerEvents = 'none';
      const g0 = v.volume, a = setInterval(() => { if (v) v.volume = Math.max(0, v.volume - g0 / 14); }, 110), surt = () => { d.style.opacity = '0'; setTimeout(() => { clearInterval(a); if (v) v.pause(); d.remove(); v = null; }, 1000); }, sc = document.getElementById('scene');
      if (opc.nav) { if (suau !== true || !sc) { clearInterval(a); v.pause(); return fi(); } const q = sc.getBoundingClientRect(); v.style.transform = `translate(${q.x - ox}px,${q.y - oy}px) scale(${q.width / (360 * c)},${q.height / (624 * c)})`; setTimeout(fi, 1350); return; }   /* s'ajusta al lloc del paisatge i s'obre la casa nova */
      if (suau !== true || !sc || window.QFALTA) return surt();
      const q = sc.getBoundingClientRect(); d.style.transition = 'background .9s,opacity .9s'; d.style.background = 'transparent'; v.style.transform = `translate(${q.x - ox}px,${q.y - oy}px) scale(${q.width / (360 * c)},${q.height / (624 * c)})`; setTimeout(surt, 1300); };
    const vis = () => { if (document.hidden) v.pause(); else v.play().catch(() => {}); }; document.addEventListener('visibilitychange', vis);
    const t = setTimeout(() => { if (v && v.currentTime < .1) acaba(); }, 6000);   // sense xarxa o molt lent: directe a casa
    v.addEventListener('timeupdate', () => { if (v && v.currentTime > FI) acaba(true); }); v.addEventListener('ended', () => acaba(true)); v.addEventListener('error', () => acaba()); b.addEventListener('click', () => acaba());
    v.currentTime = 0; v.play().catch(() => { v.muted = true; v.play().catch(() => acaba()); });
  };
  return {carrega, posa};
})();
