/* 25-12-2026 (ella, «B Cc», v468): COM COMENÇA UN JOC DE REPTES (els 5 de Seguim jugant i els quizzos).
   · Pantalla dels nivells: tocar 🌱/🌿/🌳 = comença (sense botó «Som-hi!» en aquesta pantalla).
   · LA PRIMERA VEGADA de cada joc: pantalla amb la Queralt i la INSTRUCCIÓ SENCERA (escrita i dita) + UN SOL botó «Som-hi!».
   · Després (i sempre a partir de la 2a vegada): COMPTE ENRERE amb la FRASE CURTA (escrita i dita).
   · El compte enrere acaba en «1» i el joc comença (amb el so de 4 notes); ja no surt la paraula «Som-hi!» (ella: b, a tota l'app).
   Ús: QINICI.posa({joc, llarga: lv => html, curta: lv => html, nivell: () => LV, comenca: fn}) → torna va() (per a «Torna a jugar»). */
(() => {
  const st = document.createElement('style');
  st.textContent = '#go{display:none!important}#tria>p{display:none!important}'   /* v470 (ella: «la instrucció queda a dos llocs»): la frase de la pantalla dels nivells s'amaga; ja la diu la pantalla d'instrucció */
    + '.qini{position:fixed;inset:0;z-index:85;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;padding:22px 20px max(22px,env(safe-area-inset-bottom));background:#fff7e8;text-align:center}'
    + '.qini .qq{width:min(32vw,120px);height:min(32vw,120px)}.qini .qq svg{width:100%;height:100%;display:block}'
    + '.qini p{margin:0;max-width:340px;color:#3a2410;font:800 clamp(19px,5.5vw,23px)/1.4 Quicksand,system-ui,sans-serif}'
    + '.qini button{min-height:62px;width:min(100%,320px);border:0;border-radius:999px;background:#ef8a25;color:#fff;font:800 25px/1 Quicksand,system-ui,sans-serif;box-shadow:0 5px 0 #a8520c}.qini button:active{transform:translateY(3px);box-shadow:0 2px 0 #a8520c}'
    + '.qcd{position:fixed;inset:0;z-index:85;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:26px;padding:20px;background:#2f5d3a;text-align:center}'
    + '.qcd .tens.sola{font-size:clamp(26px,7.6vw,32px)}.qcd .tens{margin:0;max-width:330px;color:#fff;font:800 clamp(21px,6.2vw,25px)/1.35 Quicksand,system-ui,sans-serif}'
    + '.qcd b{display:grid;place-items:center;width:150px;height:150px;border-radius:50%;background:#ff9f1c;color:#fff;border:8px solid #fff;box-shadow:0 8px 0 rgba(0,0,0,.2);font:900 96px/1 Quicksand,system-ui,sans-serif;animation:qcdp .9s ease-out both}'
    + '@keyframes qcdp{from{transform:scale(.4);opacity:0}30%{transform:scale(1.08);opacity:1}to{transform:scale(1)}}';
  st.textContent += '.vbar{flex:none;margin:8px 0}.vbar .gjre{padding:11px 22px;border:0;border-radius:999px;background:#fff;color:#3a2a1a;font:700 19px/1.1 Quicksand,system-ui,sans-serif;box-shadow:0 4px 0 rgba(0,0,0,.14)}.vbar .gjre:active{transform:translateY(2px)}.vbar .qcof{width:50px;height:44px;border-radius:13px}.vbar .qcof svg{width:34px;height:31px}';   /* v481: la barra de «Torna a començar» + cofre, igual a tots els jocs de Seguim jugant */
  /* v482 (ella, 26-12-2026: «quan hi ha temps determinat, el compte enrera s'hauria de veure sempre»): barra de temps amb els SEGONS a la punta, com a Cops de vent */
  st.textContent += '.tbar{height:12px!important;overflow:visible!important;margin:12px 20px 14px!important;background:#cfdfe9!important}.tbar i{background:#ef8a25!important;border-radius:9px;right:auto!important;width:100%}.tbar b{position:absolute;top:-10px;left:100%;min-width:34px;height:32px;padding:0 7px;border-radius:16px;background:#fff;color:#7a3e08;font:800 19px/32px Quicksand,system-ui,sans-serif;text-align:center;box-shadow:0 2px 4px rgba(0,0,0,.25);transform:translateX(-50%)}.tbar.low i{background:#e5383b!important}.tbar.low b{color:#b3191c;animation:qtb .5s ease-in-out infinite alternate}@keyframes qtb{to{transform:translateX(-50%) scale(1.2)}}body.calm .tbar{display:none!important}';
  document.head.appendChild(st);
  const barra = (left, total) => { const t = document.getElementById('tbar'); if (!t) return; let b = t.querySelector('b'); if (!b) { b = document.createElement('b'); t.appendChild(b); } const f = Math.max(0, Math.min(1, left / total)) * 100; t.querySelector('i').style.width = f + '%'; b.style.left = f + '%'; b.textContent = Math.max(0, Math.ceil(left)); t.classList.toggle('low', left <= 5); };
  const pla = h => String(h).replace(/<br\s*\/?>/g, ' ').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
  const say = t => { try { sayCa(pla(t), null, .92); } catch {} };
  const so = (fs, type, len, vol) => { try { const X = so.a || (so.a = new (window.AudioContext || window.webkitAudioContext)()); if (X.state === 'suspended') X.resume(); fs.forEach((f, i) => { const os = X.createOscillator(), gn = X.createGain(), t = X.currentTime + i * .1; os.type = type; os.frequency.value = f; gn.gain.setValueAtTime(0, t); gn.gain.linearRampToValueAtTime(vol, t + .015); gn.gain.exponentialRampToValueAtTime(.001, t + len); os.connect(gn).connect(X.destination); os.start(t); os.stop(t + len + .05); }); } catch {} };
  const compte = (lv, frase, fi) => { const o = document.createElement('div'); o.className = 'qcd'; document.body.appendChild(o); let n = lv ? 3 : 4;
    /* v484 (ella, 26-12-2026: «no es dona temps de llegir la instrucció»): PRIMER la frase, sencera (escrita i dita); els NÚMEROS comencen quan la veu l'ha acabada
       (i mai abans del temps de llegir-la). Sense veu, només el temps de llegir. Abans: la veu i els números, alhora. */
    const primer = () => { const t = pla(frase); o.innerHTML = `<p class="tens sola">${frase}</p>`; const min = 1200 + t.length * 45, max = min + 5000, t0 = performance.now(); let fet = false;
      const seg = () => { if (fet || !o.isConnected) return; fet = true; setTimeout(() => { if (o.isConnected) pas(); }, Math.max(350, min - (performance.now() - t0))); };
      const v = typeof CA !== 'undefined' && CA.voice; if (!v) return seg();
      try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t); u.voice = v; u.lang = v.lang; u.rate = .92; u.onend = seg; u.onerror = seg; compte.u = u; speechSynthesis.speak(u); setTimeout(seg, max); } catch { seg(); } };
    const pas = () => { if (n) { o.innerHTML = `${frase ? `<p class="tens">${frase}</p>` : ''}<b>${n}</b>`; so([1200], 'square', .05, .05); n--; setTimeout(pas, 1000); }
      else { so([523, 659, 784, 1047], 'triangle', .3, .16); o.remove(); fi(); } };   /* abans: «Som-hi!» escrit 700 ms; ara el joc comença de seguida */
    if (frase) primer(); else pas(); };
  window.QINICI = {
    compte, barra,
    posa(c) { const K = 'quebiroc-instr-' + c.joc;
      const va = () => { const lv = c.nivell(); let vist = false; try { vist = !!localStorage.getItem(K); } catch {}
        if (vist) return compte(lv, c.curta(lv), c.comenca);
        const o = document.createElement('div'); o.className = 'qini';
        o.innerHTML = `<div class="qq" aria-hidden="true">${(typeof ESP !== 'undefined' && ESP.QUERALT) || ''}</div><p>${c.llarga(lv)}</p><button type="button">Som-hi!</button>`;
        document.body.appendChild(o);   /* v472 (ella): la veu llegeix la instrucció; quan acaba, S'ESPERA UN MOMENT i diu «Som-hi!» (si encara no s'ha tocat). Abans (v471): say(llarga + ' Som-hi!') tot seguit */
        try { const v = typeof CA !== 'undefined' && CA.voice; if (v) { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(pla(c.llarga(lv))); u.voice = v; u.lang = v.lang; u.rate = .92;
          u.onend = () => setTimeout(() => { if (!o.isConnected) return;
            /* v473 (ella): «Som-hi!» amb ENTONACIÓ ANIMADA (més agut i més ràpid) i, quan l'acaba de dir, ENTRA SOL al joc (sense tocar res) */
            const g = new SpeechSynthesisUtterance('Som-hi!'); g.voice = v; g.lang = v.lang; g.rate = 1.12; g.pitch = 1.45; g.volume = 1;
            let fet = false; const entra = () => { if (fet) return; fet = true; setTimeout(() => { const b = o.isConnected && o.querySelector('button'); if (b) b.click(); }, 250); };
            g.onend = entra; g.onerror = entra; setTimeout(entra, 2500); speechSynthesis.speak(g); }, 800); speechSynthesis.speak(u); } } catch {}
        o.querySelector('button').onclick = () => { try { localStorage.setItem(K, '1'); speechSynthesis.cancel(); } catch {} o.remove(); compte(lv, '', c.comenca); };   /* la 1a vegada, el compte sense frase: ja s'ha llegit */ };
      document.querySelectorAll('.lv').forEach(b => { b.classList.remove('on'); b.addEventListener('click', () => setTimeout(va, 0)); });   /* v469 (ella): CAP NIVELL MARCAT en entrar */   /* tocar el nivell = començar */
      return va; } };
})();
