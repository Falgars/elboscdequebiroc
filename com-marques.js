/* COMUNICACIÓ: LES MARQUES (v536; 28-12-2026, ella: «Tot el que s'acaba deixa una marca… Aprendre: tics. Jugar: premis i monedes. Cc»)
   ESCOLTAR un diàleg sencer («Escolta-ho tot» fins al final) = aprendre → TIC VERD (`quebiroc-com-escoltats` = ['<tema>:<diàleg>']).
   JUGAR a «Completa el diàleg» (només on ja hi ha el joc) = QUADRAT GRIS → FLOR, i monedes si es repeteix.
   Abans: una flor grisa a cada tema, encara que no hi hagués res per guanyar. */
window.COMQ = (() => {
  const K = 'quebiroc-com-escoltats', ll = k => { try { return JSON.parse(localStorage.getItem(k)) || []; } catch { return []; } };
  const TIC = on => on ? SIMB.tick(true) : '<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="44" fill="#e3e3e3" stroke="#b9b9b9" stroke-width="6"/><path d="M29 52l14 14 28-30" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/></svg>';   // els mateixos tics que a Aprendre
  const PAG = {presentacio: ['text', 'dialeg'], aficions: ['text', 'dialeg'], botiga: ['menjar', 'sabates', 'camisa'], restaurant: ['dinar']};   // les pàgines a part (el Menú no té «Escolta-ho tot»)
  const fet = id => ll(K).includes(id);
  const joc = id => { const [t, d] = id.split(':'), D = window.COMD && COMD[t] && COMD[t].d.find(x => x.id === d); return !!D && (D.raw || D.l.map(x => x[1])).some(x => /\[/.test(x)); };
  const premi = id => { let m = 0; try { const M = JSON.parse(localStorage.getItem('quebiroc-mes')) || {}; for (const k in M) if (k.split('|')[0] === 'com:' + id) m += M[k]; } catch {}
    return ll('quebiroc-com-fets').includes(id) ? SIMB.flor(true) + (m && !NIV.pres ? ESP.COIN + (m > 1 ? `<b>${m}</b>` : '') : '') : QREP.RODO; };
  const marques = id => `<span class="qmk">${joc(id) ? premi(id) : ''}${TIC(fet(id))}</span>`;
  const cantonada = (b, id) => { if (!b || b.querySelector('.cmq')) return; const i = document.createElement('i'); i.className = 'cmq'; i.dataset.id = id; i.innerHTML = marques(id); b.appendChild(i); };
  const apunta = id => { const F = ll(K), nou = !F.includes(id); if (nou) { F.push(id); try { localStorage.setItem(K, JSON.stringify(F)); } catch {} }
    document.querySelectorAll(`.cmq[data-id="${id}"]`).forEach(i => { i.innerHTML = marques(id); });
    const b = document.querySelector('.view:not([hidden]) .all'); if (!b || typeof ESP === 'undefined') return; let t = b.querySelector('.ctic'); if (!t) { t = document.createElement('i'); t.className = 'ctic'; b.appendChild(t); } t.innerHTML = TIC(true);
    b.scrollIntoView({block: 'center', behavior: 'smooth'}); setTimeout(() => { t.animate([{transform: 'scale(.2)'}, {transform: 'scale(1.4)'}, {transform: 'scale(1)'}], {duration: 600, easing: 'ease-out'}); try { ESP.ding(); ESP.burst(ESP.centre(t), {n: 26, r: 60}); } catch {} }, 450); };
  const boto = (b, id) => { if (!b) return; let t = b.querySelector('.ctic'); if (!fet(id)) { if (t) t.remove(); return; } if (!t) { t = document.createElement('i'); t.className = 'ctic'; b.appendChild(t); } t.innerHTML = TIC(true); };
  const ids = h => { const u = new URL(h, location.href), t = u.searchParams.get('t'); if (t && window.COMD && COMD[t]) return COMD[t].d.map(d => t + ':' + d.id); const p = (u.pathname.match(/comunicacio-([a-z]+)\.html/) || [])[1]; return (PAG[p] || []).map(d => p + ':' + d); };
  const st = document.createElement('style'); st.textContent = '.cmq{position:absolute;top:-13px;right:-6px;z-index:2;--qs:38px;font-style:normal;filter:drop-shadow(0 2px 3px rgba(0,0,0,.25))}.ctic{width:30px;height:30px;display:block;flex:none;font-style:normal;margin-left:2px}.ctic svg{width:100%;height:100%;display:block}.ctk{--qs:23px;position:absolute;right:11px;bottom:3px;font-style:normal}'; document.head.appendChild(st);
  return {fet, joc, marques, cantonada, apunta, boto, ids, TIC, premi, PAG};
})();
