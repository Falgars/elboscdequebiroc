  /* ───── LA PARADETA (entrada), LA LLIBRETA i EL FINAL ───── */
  const LL = PILOT, N8 = LL.COSES, E = D.est(0); E.x = E.x || []; E.g = E.g || [];
  const CARA = `<span id="cara">${LL.cara}</span>`, nom = id => N8.find(x => x[0] === id);
  const casa = () => { net(); const te = E.f.some(Boolean); posa('ent', `<h1>La paradeta d’en Pau</h1><div id="vis">${LL.casa}</div><div id="parla"><p>${te ? 'Hola! Continuem amb la capsa?' : '<b>Hola! Soc en Pau.</b> La paradeta era de l’àvia. Ara ella viatja i jo n’aprenc.<br>La gent em porta coses velles, i jo no sé què són. <b>M’ajudes?</b>'}</p></div><button class="b" id="va">${te ? 'Obre la llibreta ➜' : 'Sí, t’ajudo ➜'}</button>`);
    $('va').onclick = () => { so(523, 659); te ? llibreta() : (c = 0, nivells()); }; diu($('parla').textContent); };
  const darrer = () => E.f.map(Boolean).lastIndexOf(true);
  const llibreta = (neix = -1) => { net(); const d = darrer(), H = L[0]; let quiet = false;
    const pend = () => H.caps.slice(0, d + 1).flatMap(x => x.no).filter(x => !E.x.includes(x)), queden = () => N8.filter(x => !E.x.includes(x[0]));
    posa('llb', cap(H.q) + `<div id="full"><ol id="pis_">${H.caps.map((x, i) => `<li class="${i <= d ? 'te' : ''}${i === neix ? ' neix2' : ''}"><u>${i <= d ? x.e[0] : ''}</u><span>${i <= d ? x.e[2] : AB[i]}</span></li>`).join('')}</ol><div id="vuit">${N8.map(x => `<button data-k="${x[0]}"><span>${x[2]}</span><small>${x[1]}</small></button>`).join('')}</div></div><div id="peu2">${CARA}<p id="di" aria-live="polite"></p></div><div id="baix"></div>`);
    enrere(casa);
    const P_ = $('di'), ev = (t, v = true) => { P_.innerHTML = t; if (v) diu(P_.textContent); };
    const pinta = () => { const q = E.g[d]; [...$('vuit').children].forEach(b => { b.className = E.x.includes(b.dataset.k) ? 'rat' : q === b.dataset.k ? 'tria' : ''; }); };
    const pas = (v = true) => { pinta(); const p = pend(), n = p.length, r = queden(); $('baix').innerHTML = '';
      if (d < 0) { ev('Comencem?', v); return boto('Dilluns', () => { c = 0; nivells(); }); }
      if (n) return ev(n > 1 ? 'Dues coses ja no poden ser. <b>Ratlla-les!</b>' : 'Una cosa ja no pot ser. <b>Ratlla-la!</b>', v);
      if (d === 5) { ev('La capsa ja és oberta!', v); return boto(E.ok ? 'Mira la capsa' : 'Obre la capsa', final); }
      if (!E.g[d] && r.length > 1) return ev('I tu, què penses que és? <b>Tria’n una.</b>', v);
      if (r.length === 1 && !E.g[d]) { E.g[d] = r[0][0]; D.desa(); pinta(); }
      ev(H.caps[d].dema, v); boto(DIES[d + 1], () => { c = d + 1; nivells(); }); };
    const boto = (t, f) => { $('baix').innerHTML = `<button class="b" id="va">${t} ➜</button>`; $('va').onclick = f; };
    $('vuit').onclick = e => { const b = e.target.closest('button'); if (!b || quiet) return; const id = b.dataset.k; if (E.x.includes(id)) return diu(nom(id)[1]);
      if (pend().length) { if (pend().includes(id)) { E.x.push(id); D.desa(); so(420, 330); quiet = true; pinta(); diu(nom(id)[1]); despres(() => { quiet = false; pas(!pend().length); }, 900); } else { so(220, 175); b.classList.remove('ny'); void b.offsetWidth; b.classList.add('ny'); ev(`${maj(nom(id)[1])} encara pot ser.`); despres(() => pas(false), 2600); } return; }
      if (d >= 0 && d < 5 && queden().length > 1) { E.g[d] = id; D.desa(); so(523, 659); pinta(); ev(`${maj(nom(id)[1])}? Potser sí! Demà ho pots canviar.`); despres(() => pas(), 2900); } else diu(nom(id)[1]); };
    $('pis_').onclick = e => { const l = e.target.closest('li.te'); if (l && !quiet) diu(l.textContent); };
    if (neix >= 0) { pinta(); quiet = true; const x = H.caps[neix]; ev(`${x.qui} <b>${x.e[2]}</b>`); so(523, 659, 784); despres(() => { quiet = false; pas(); }, 3800); } else pas(); };
  const setmana = (i, neix = -1) => llibreta(neix), cau = casa, llibre = casa;
  const final = () => { net(); const ja = E.ok; posa('fin2', cap('La capsa de la Leila') + `<button id="cap2" aria-label="Obre la capsa">${LL.oberta(ja)}</button><div id="peu2">${CARA}<p id="di" aria-live="polite">${ja ? '' : 'Tu l’obres. <b>Toca la capsa!</b>'}</p></div><div id="baix"></div>`); enrere(() => llibreta());
    const obre = () => { const q = E.g.findIndex((x, i) => x === LL.bo && E.g.slice(i).every(y => !y || y === LL.bo)); $('cap2').onclick = null; $('cap2').innerHTML = LL.oberta(true); $('cap2').className = 'ob'; if (!ja) { so(523, 659, 784, 1047); try { ESP.festa(); } catch {} } E.ok = 1; D.desa();
      $('di').innerHTML = `<b class="or">${LL.diu}</b>${q >= 0 && q < 4 ? `<br>Ho vas endevinar ${LL.FI_DIES[q]}!`.replace(/endevinar /, 'endevinar ') : ''}`; if (!ja) diu($('di').textContent);
      despres(() => { $('di').innerHTML = LL.f.join('<br>'); diu(LL.f.join(' ')); $('baix').innerHTML = '<div class="dos"><button class="b" id="va">La llibreta</button><button class="b c" id="nou">↻ Torna a començar</button></div>'; $('va').onclick = () => llibreta(); $('nou').onclick = () => { E.f = [0, 0, 0, 0, 0, 0]; E.x = []; E.g = []; E.ok = 0; D.desa(); casa(); }; }, ja ? 0 : 4800); };
    if (ja) obre(); else { $('cap2').onclick = obre; diu('Tu l’obres. Toca la capsa!'); } };
