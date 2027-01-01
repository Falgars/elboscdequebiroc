/* REPTE DEL DIA, «SET DIES, SET JOCS» (31-12-2026): el que és comú als set jocs (repte-*.html, fets per eines/esbos-reptes/londres/app7.py).
   Quadrat de cada nivell = unitat «dia:<joc>-<carta>:<nivell>» (QREP). El joc del dia fet → la bústia ja no té carta (`quebiroc-repte2-fets`, número del dia). */
window.DIA = (() => {
  const JOCS = [['jeroglific', 'Diumenge', 'El jeroglífic', 'jer', '#9cc47c'], ['logica', 'Dilluns', 'Lliga caps', 'log', '#f2b84b'], ['carta', 'Dimarts', 'Una carta de…', 'car', '#ec9a5a'], ['ordre', 'Dimecres', 'Posa-ho en ordre', 'ord', '#9cc47c'], ['misteris', 'Dijous', 'Quin animal soc?', 'que', '#8fbfe0'], ['rellotge', 'Divendres', 'Contrarellotge', 'rel', '#f2b84b'], ['tapat', 'Dissabte', 'El dibuix tapat', 'tap', '#ec9a5a'],
    ['cami', '', 'Per on hi vaig?', 'cam', '#f2b84b'], ['gent', '', 'A l’estació', 'gen', '#ec9a5a'], ['places', '', 'Quina plaça és?', 'pla', '#8fbfe0'], ['flors', '', 'Quina flor és?', 'flo', '#9cc47c'], ['ciutats', '', 'D’on són les postals?', 'ciu', '#8fbfe0']];   // 0 = diumenge
  /* PROVA (1-1-2027): mentre es trien els 7 jocs bons, carpetes numerades en lloc de sobres amb el dia. Els triats, a dalt i per ordre (TRIATS); joc nou = al final de JOCS i de CARPETES. PROVA = false → tornen els set sobres */
  const PROVA = true, TRIATS = [], /* els que ja li agraden: a dalt, amb un tic */ CARPETES = [], /* v621 (ella): TOTS els jocs individuals, a part: la bústia ara és L'AVENTURA DE LA SETMANA (historia.html). «A l'estació» (gent), tret: pendent/repte-gent.html */ APART = ['tapat', 'logica', 'misteris', 'places', 'carta', 'rellotge', 'jeroglific', 'cami', 'ordre'];  /* APART = secció «Per ara no es posen», a sota de tot: jocs guardats que de moment no es posen */ /* «Quina flor és?» (flors) va passar a Vocabulari → Plantes → Flors (v618); la versió d'aquí, guardada a pendent/repte-flors.html */
  const CARTA = 1, K = 'quebiroc-repte2-fets', d = new Date(), dn = Math.floor((d.getTime() - d.getTimezoneOffset() * 6e4) / 864e5), avui = d.getDay();
  /* v619: les postals («ciutats») són una ronda de Curiositats: Catalunya (geo) o El món (mon) */ const unitat = (j, n) => j === 'ciutats' ? `${new URLSearchParams(location.search).get('c') === 'geo' ? 'geo' : 'mon'}:postals:${n}` : `dia:${j}-${CARTA}:${n}`, marca = (j, n) => QREP.marca(unitat(j, n));
  const llegeix = () => { try { const a = JSON.parse(localStorage.getItem(K)); return Array.isArray(a) ? a : []; } catch { return []; } };
  let T = 0; const atura = () => { clearTimeout(T); T = 0; };
  const fi = (j, n) => { const R = QREP.acaba(unitat(j, n)), pr = document.getElementById('pr'); pr.innerHTML = R.gla ? ESP.GLA : ESP.COIN; try { ESP.ding(); } catch {}
    if (JOCS[avui][0] === j) { const L = llegeix(); if (!L.includes(dn)) { L.push(dn); try { localStorage.setItem(K, JSON.stringify(L)); } catch {} } }
    /* si no es toca res, la gla va al roure i la moneda a Reptes; tocar la pantalla (per llegir) ho atura */
    atura(); if (!NIV.pres) T = setTimeout(() => { document.body.animate([{opacity: 1}, {opacity: 0}], {duration: 400, fill: 'forwards'}); setTimeout(() => { location.href = R.gla ? ESP.glaDesti() : 'reptes.html?mes=1'; }, 420); }, 12000); };
  document.addEventListener('pointerdown', atura, true); document.addEventListener('visibilitychange', () => { if (document.hidden) atura(); });
  if (PROVA) { const j = (location.pathname.match(/repte-(\w+)\.html/) || [])[1], n = CARPETES.indexOf(j) + 1, h = document.querySelector('#ini h1'), c = document.getElementById('cartes'); if (h) h.textContent = n ? 'Joc ' + n : ''; if (c && j !== 'ciutats') c.textContent = '📁 Els altres jocs'; }
  return {PROVA, TRIATS, CARPETES, APART, JOCS, avui, marca, unitat, fi, atura};
})();
