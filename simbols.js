// SÍMBOL DE L'APARTAT A CADA CARPETA I SUBCARPETA (9-12-2026, ella, opció A dels personatges):
// gris mentre no s'ha fet; s'il·lumina quan s'acaba. Comunicació = FLOR (el Pau, el prat); Reptes = GLA (la Queralt, el roure).
// Vocabulari (estels) i Gramàtica (pedres) ja el tenien.
(() => {
  const st = document.createElement('style');
  st.textContent = `.simb{position:absolute;top:-12px;right:-10px;width:48px;height:48px;z-index:2;pointer-events:none;filter:drop-shadow(0 2px 3px rgba(0,0,0,.25))}
.simb svg{width:100%;height:100%;display:block}.simb.on{filter:drop-shadow(0 0 8px rgba(255,210,80,.95)) drop-shadow(0 2px 3px rgba(0,0,0,.3))}`;
  document.head.appendChild(st);
  const gla = on => `<svg viewBox="-13 -18 26 34" aria-hidden="true"><path d="M-7 -2c0 9 3 14 7 16 4-2 7-7 7-16z" fill="${on ? '#d9963f' : '#d3d9d0'}" stroke="${on ? '#7a4f1c' : '#8f9a8c'}" stroke-width="1.4"/><path d="M-9 -2c0-6 4-9 9-9s9 3 9 9z" fill="${on ? '#7a5230' : '#a9b3a6'}" stroke="${on ? '#5a3818' : '#8f9a8c'}" stroke-width="1"/><path d="M0 -11v-4" stroke="${on ? '#5a3818' : '#8f9a8c'}" stroke-width="2" stroke-linecap="round"/></svg>`;
  const flor = on => `<svg viewBox="-18 -18 36 36" aria-hidden="true">${[0, 72, 144, 216, 288].map(a => `<ellipse cy="-8.5" rx="6" ry="9" transform="rotate(${a})" fill="${on ? '#ff8fb1' : '#d6dbd5'}" stroke="${on ? '#c2456a' : '#949c93'}" stroke-width="1.2"/>`).join('')}<circle r="5.5" fill="${on ? '#f2a900' : '#a9b1a7'}" stroke="${on ? '#a06d00' : '#848c82'}" stroke-width="1"/></svg>`;
  const SIMB = {gla, flor,
    // posa el símbol a un element (que ha de tenir position:relative)
    put(el, kind, on) { if (!el || el.querySelector(':scope > .simb')) return; const s = document.createElement('span');
      s.className = 'simb' + (on ? ' on' : ''); s.setAttribute('aria-label', on ? 'Fet' : 'Per fer'); s.innerHTML = (kind === 'gla' ? gla : flor)(!!on); el.appendChild(s); },
    // Reptes: rondes fetes (llista «carpeta:ronda:nivell»)
    fets() { try { return JSON.parse(localStorage.getItem('quebiroc-reptes-fets')) || []; } catch { return []; } },
    ronda(ck, id) { return SIMB.fets().some(f => f.startsWith(ck + ':' + id + ':')); },
    carpeta(ck) { let ids = null; try { ids = JSON.parse(localStorage.getItem('quebiroc-reptes-rondes-' + ck)); } catch {}
      return !!(ids && ids.length && ids.every(id => SIMB.ronda(ck, id))); }};
  window.SIMB = SIMB;
})();
