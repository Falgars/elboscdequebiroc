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
    const VW = opc.w || 360, VH = opc.h || 624, c = opc.queda ? Math.max(innerHeight / VH, Math.min(innerWidth / VW, innerHeight / VH * 1.05)) : Math.max(innerWidth / VW, innerHeight / VH), ox = (innerWidth - VW * c) / 2, oy = (innerHeight - VH * c) * (opc.queda ? .62 : .5); d.style.overflow = 'hidden'; if (opc.queda) d.style.background = 'linear-gradient(#101d40,#1f3f75 28%,#5f93bf 46%,#3a7a4c 47%,#2c6a3e)';   /* v571: el final es veu sencer (el text del cel i les mans); als mòbils curts, als costats, els mateixos colors */
    v.style.cssText = `position:absolute;left:${ox}px;top:${oy}px;width:${VW * c}px;height:${VH * c}px;display:block;transform-origin:0 0;transition:transform 1.3s ease-in-out,opacity .9s`; d.appendChild(v);
    const b = document.createElement('button'); b.type = 'button'; b.textContent = opc.vull ? 'Tanca ✕' : 'Salta ➜'; b.setAttribute('aria-label', opc.vull ? 'Tanca el vídeo' : 'Salta el vídeo');
    b.style.cssText = 'position:absolute;right:14px;top:14px;min-height:48px;padding:0 18px;border:0;border-radius:999px;background:rgba(8,18,30,.5);color:#fff;font:700 18px Quicksand,sans-serif;cursor:pointer'; d.appendChild(b);
    document.body.appendChild(d);
    let fet = false; const acaba = suau => { if (fet) return; fet = true; clearTimeout(t); document.removeEventListener('visibilitychange', vis); b.remove(); if (!opc.nav) fi(); d.style.pointerEvents = 'none';
      const g0 = v.volume, a = setInterval(() => { if (v) v.volume = Math.max(0, v.volume - g0 / 14); }, 110), surt = () => { d.style.opacity = '0'; setTimeout(() => { clearInterval(a); if (v) v.pause(); d.remove(); v = null; }, 1000); }, sc = document.getElementById('scene');
      if (opc.nav) { if (suau !== true || !sc) { clearInterval(a); v.pause(); return fi(); } const q = sc.getBoundingClientRect(); v.style.transform = `translate(${q.x - ox}px,${q.y - oy}px) scale(${q.width / (360 * c)},${q.height / (624 * c)})`; setTimeout(fi, 1350); return; }   /* s'ajusta al lloc del paisatge i s'obre la casa nova */
      if (suau !== true || !sc || window.QFALTA || opc.queda) return surt();
      const q = sc.getBoundingClientRect(); d.style.transition = 'background .9s,opacity .9s'; d.style.background = 'transparent'; v.style.transform = `translate(${q.x - ox}px,${q.y - oy}px) scale(${q.width / (360 * c)},${q.height / (624 * c)})`; setTimeout(surt, 1300); };
    const vis = () => { if (document.hidden) v.pause(); else v.play().catch(() => {}); }; document.addEventListener('visibilitychange', vis);
    const t = setTimeout(() => { if (v && v.currentTime < .1) acaba(); }, 6000);   // sense xarxa o molt lent: directe a casa
    v.addEventListener('timeupdate', () => { if (v && v.currentTime > FI) acaba(true); }); v.addEventListener('ended', () => { if (!opc.queda) return acaba(true); /* v573 (ella): al final, només «Desa la imatge» i la ICONA DE LA PORTADA, al lloc de sempre; sense «Torna al bosc ➜» ni «Envia-la» (abans, v571-v572) */
      const p = document.createElement('a'); p.href = './'; p.className = 'finport'; p.setAttribute('aria-label', 'Ves a la portada'); p.innerHTML = '<img src="portada-icona.webp" alt="" width="42" height="42" style="display:block;border-radius:12px">'; p.style.cssText = 'position:absolute;z-index:2;top:max(12px,env(safe-area-inset-top));right:12px;width:50px;height:50px;box-sizing:border-box;border-radius:16px;border:3px solid #fff;overflow:hidden;box-shadow:0 2px 10px rgba(0,0,0,.45)'; p.firstChild.style.cssText = 'display:block;width:44px;height:44px;border-radius:12px'; d.appendChild(p); b.style.display = 'none'; if (opc.img) desa(d, b, opc.img); });   /* v571: el final es queda a la pantalla fins que la persona vol */ v.addEventListener('error', () => acaba()); b.addEventListener('click', () => acaba());
    v.currentTime = 0; v.play().catch(() => { v.muted = true; v.play().catch(() => acaba()); });
  };
  // v572 (ella, 29-12-2026, «Sí Cc»): «DESA LA IMATGE». La imatge (cami-final.jpg) no porta cap dada de la persona.
  // Android i ordinador: es baixa directament (Galeria / Baixades). iPhone: s'obre el menú del mòbil, que és l'única manera de desar-la a les fotos.
  const desa = (d, b, src) => {
    const nom = 'el-bosc-de-quebiroc.jpg', ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1), s = document.createElement('button');
    s.type = 'button'; s.className = 'desa'; s.textContent = 'Desa la imatge'; s.style.cssText = 'position:absolute;left:12px;top:14px;min-height:48px;padding:0 18px;border:0;border-radius:999px;background:#e8730c;color:#fff;font:700 18px Quicksand,sans-serif;white-space:nowrap;cursor:pointer'; d.appendChild(s);
    let f = null; fetch(src).then(r => r.ok ? r.blob() : null).then(x => { if (x) f = new File([x], nom, {type: 'image/jpeg'}); }).catch(() => {});
    const pot = () => { try { return !!(f && navigator.canShare && navigator.canShare({files: [f]})); } catch { return false; } };
    const baixa = () => { const a = document.createElement('a'), u = f ? URL.createObjectURL(f) : src; a.href = u; a.download = nom; document.body.appendChild(a); a.click(); a.remove(); if (f) setTimeout(() => URL.revokeObjectURL(u), 20000); s.textContent = '✓ Desada'; s.disabled = true; setTimeout(() => { s.disabled = false; s.textContent = 'Desa la imatge'; }, 2600); };
    const envia = () => navigator.share({files: [f]}).catch(e => { if (e && e.name !== 'AbortError') baixa(); });
    s.addEventListener('click', () => { if (pot() && ios) envia(); else baixa(); });
  };
  return {carrega, posa};
})();
