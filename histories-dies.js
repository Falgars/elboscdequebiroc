/* LA HISTÒRIA DE LA SETMANA: quins dies surt cada cosa (1-1-2027). Dilluns a dissabte, un capítol cada dia; diumenge, la pàgina següent en gris.
   PROVA = true: tot obert (sempre per ordre: cal acabar un capítol per fer el següent). PROVA = false: surt un capítol cada dia, a partir d'INICI.
   Per veure un dia concret: historia.html?dia=2027-01-06 */
window.HDIES = (() => {
  const PROVA = true, INICI = [2027, 0, 4], N = 12, K = 'quebiroc-histories';   // INICI: un dilluns. N: quantes històries hi ha
  const q = (new URLSearchParams(location.search).get('dia') || '').match(/^(\d{4})-(\d\d)-(\d\d)$/), ara = q ? new Date(+q[1], q[2] - 1, +q[3]) : new Date();
  const dn = d => Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5), pas = dn(ara) - dn(new Date(...INICI)), set = Math.floor(pas / 7), dia = pas - set * 7, prova = PROVA && !q;
  const E = (() => { try { return JSON.parse(localStorage.getItem(K)) || {}; } catch { return {}; } })();
  const desa = () => { try { localStorage.setItem(K, JSON.stringify(E)); } catch {} };
  const est = i => E[i] || (E[i] = {f: [0, 0, 0, 0, 0, 0], ok: 0});
  const surten = i => prova || set > i ? 6 : set === i ? Math.min(6, dia + 1) : 0;                   // capítols que ja han sortit
  const visible = i => i < N && (prova || set >= i || (set === i - 1 && dia === 6));                     // el diumenge ja es veu la pàgina següent
  const seg = i => est(i).f.findIndex(x => !x);                                                        // el capítol que toca (-1: tots fets)
  const falta = i => visible(i) && !est(i).ok && (seg(i) < 0 || seg(i) < surten(i));                       // hi ha un capítol per fer, o l'aventura per resoldre
  /* la bústia: a la PROVA, la primera aventura que falta; amb els dies de debò, la d'aquesta setmana (les d'abans són al llibre). Diumenge, si ja és resolta, la següent en gris */
  const ara_ = () => { if (!prova) { const i = Math.max(0, Math.min(N - 1, set)); return dia === 6 && est(i).ok && visible(i + 1) ? i + 1 : i; } for (let i = 0; i < N; i++) if (falta(i)) return i; return N - 1; };
  const nou = () => falta(ara_());
  return {N, E, est, desa, surten, visible, seg, ara: ara_, nou, prova};
})();
