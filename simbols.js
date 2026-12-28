// SÍMBOL DE L'APARTAT A CADA CARPETA I SUBCARPETA (9-12-2026, ella, opció A dels personatges):
// gris mentre no s'ha fet; s'il·lumina quan s'acaba. Comunicació = FLOR (el Pau, el prat); Reptes = GLA (la Queralt, el roure).
// Vocabulari (estels) i Gramàtica (pedres) ja el tenien.
(() => {
  const st = document.createElement('style');
  st.textContent = `.simb{position:absolute;top:-12px;right:-10px;width:48px;height:48px;z-index:2;pointer-events:none;filter:drop-shadow(0 2px 3px rgba(0,0,0,.25))}
.simb svg{width:100%;height:100%;display:block}.simb.on{filter:drop-shadow(0 2px 3px rgba(0,0,0,.3))}`;
  document.head.appendChild(st);
  const gla = on => `<svg viewBox="-13 -18 26 34" aria-hidden="true"><path d="M-7 -2c0 9 3 14 7 16 4-2 7-7 7-16z" fill="${on ? '#d9963f' : '#d3d9d0'}" stroke="${on ? '#7a4f1c' : '#8f9a8c'}" stroke-width="1.4"/><path d="M-9 -2c0-6 4-9 9-9s9 3 9 9z" fill="${on ? '#7a5230' : '#a9b3a6'}" stroke="${on ? '#5a3818' : '#8f9a8c'}" stroke-width="1"/><path d="M0 -11v-4" stroke="${on ? '#5a3818' : '#8f9a8c'}" stroke-width="2" stroke-linecap="round"/></svg>`;
  const flor = on => `<svg viewBox="-18 -18 36 36" aria-hidden="true">${[0,1,2,3,4,5].map(i => `<ellipse cy="-7.6" rx="4.8" ry="7.8" transform="rotate(${i * 60})" fill="${on ? '#b48be3' : '#d6dbd5'}" stroke="${on ? '#7b55b8' : 'none'}" stroke-width=".8"/>`).join('')}${on ? '<circle r="3.9" fill="#f6f2ff"/><circle cx="2.6" cy="0" r=".75" fill="#ffffff" stroke="#cdbbe8" stroke-width=".3"/><circle cx="1.3" cy="2.25" r=".75" fill="#ffffff" stroke="#cdbbe8" stroke-width=".3"/><circle cx="-1.3" cy="2.25" r=".75" fill="#ffffff" stroke="#cdbbe8" stroke-width=".3"/><circle cx="-2.6" cy="0" r=".75" fill="#ffffff" stroke="#cdbbe8" stroke-width=".3"/><circle cx="-1.3" cy="-2.25" r=".75" fill="#ffffff" stroke="#cdbbe8" stroke-width=".3"/><circle cx="1.3" cy="-2.25" r=".75" fill="#ffffff" stroke="#cdbbe8" stroke-width=".3"/><circle r="1.3" fill="#cfe6b0"/>' : '<circle r="4" fill="#a9b1a7"/>'}</svg>`;   /* 23-12-2026 (ella): HEPÀTICA LILA (herba fetgera, flor de bosc) en lloc de la margarida; res de rosa a l'app. Abans: margarida (14 pètals blancs, cor groc) */
  // 15-12-2026 (ella): a TOTES les carpetes, una BOLA AMB UN TIC: grisa = per fer, verda = fet (no es confon amb el premi)
  const tick = on => `<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="44" fill="${on ? '#2f9e44' : '#fff'}" stroke="${on ? '#1d6b2d' : '#9aa39a'}" stroke-width="${on ? 6 : 7}"/>${on ? '<path d="M29 52l14 14 28-30" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>' : ''}</svg>`;   // per fer = CERCLE BUIT (ella, Cc)
  // 23-12-2026 (ella, a): a REPTES, una MONEDA DE 50 per joc/ronda: grisa = encara no l'has guanyada, daurada = guanyada (en lloc del ✓)
  const moneda = on => `<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="44" fill="${on ? '#ffd84a' : '#e4e7e3'}" stroke="${on ? '#b87a06' : '#9aa39a'}" stroke-width="6"/>${on ? '<circle cx="38" cy="34" r="12" fill="#fff3b0" opacity=".7"/>' : ''}<text x="50" y="64" text-anchor="middle" font-family="Quicksand,sans-serif" font-weight="800" font-size="40" fill="${on ? '#5c3500' : '#8a918a'}">50</text></svg>`;
  const SIMB = {gla, flor, tick, moneda,
    // posa el símbol a un element (que ha de tenir position:relative)
    put(el, kind, on) { if (!el || el.querySelector(':scope > .simb') || /Aviat/.test(el.textContent)) return;   /* «Aviat»: res */ const s = document.createElement('span');
      s.className = 'simb' + (on ? ' on' : ''); s.setAttribute('aria-label', on ? 'Fet' : 'Per fer'); s.innerHTML = (kind === 'gla' ? gla : kind === 'tick' ? tick : kind === 'moneda' ? moneda : flor)(!!on);   /* 17-12-2026 (ella): a Reptes, cada ronda i cada joc = ✓ (dona una moneda de 50, no una gla) */ /* 15-12-2026 (ella, «tot igual» que Vocabulari): el PREMI de l'apartat (gris → de color); abans tick(!!on) */ el.appendChild(s); },
    // Reptes: rondes fetes (llista «carpeta:ronda:nivell»)
    fets() { try { return JSON.parse(localStorage.getItem('quebiroc-reptes-fets')) || []; } catch { return []; } },
    ronda(ck, id) { if (window.QREP) return QREP.ronda(ck + ':' + id + ':');   /* v536: gla o moneda */ return SIMB.fets().some(f => f.startsWith(ck + ':' + id + ':')); },
    carpeta(ck) { let ids = null; try { ids = JSON.parse(localStorage.getItem('quebiroc-reptes-rondes-' + ck)); } catch {}
      return !!(ids && ids.length && ids.every(id => SIMB.ronda(ck, id))); }};
  // 9-12-2026 (ella, opció c): GLA QUE S'OMPLE de baix a dalt (frac 0-1) = punts que porta cap a la gla següent (25/50/75/100)
  SIMB.glaP = frac => { const t = Math.round((1 - Math.max(0, Math.min(1, frac))) * 100);
    return `<svg viewBox="-13 -18 26 34" aria-hidden="true"><g>${gla(false).replace(/^<svg[^>]*>|<\/svg>$/g, '')}</g><g style="clip-path:inset(${t}% 0 0 0)">${gla(true).replace(/^<svg[^>]*>|<\/svg>$/g, '')}</g></svg>`; };
  SIMB.reptesP = () => 100 * SIMB.fets().length; /* 25-12-2026 (ella, Ok Cc, v464): a REPTES CADA ACTIVITAT = UNA GLA SENCERA (100 punts; abans 50 = mitja gla) */   // 15-12-2026: 50 per ronda (abans 25)   // punts de Reptes (25 per ronda i nivell nous)
  if (window.NIV && NIV.pres) SIMB.gla = SIMB.flor = SIMB.moneda = on => on ? NIV.TIC : NIV.CERCLE;   /* v545: el prestatge */
  window.SIMB = SIMB;
})();
