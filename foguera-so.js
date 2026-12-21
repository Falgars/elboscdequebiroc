// SONS DE NIT de la foguera (17-12-2026, ella): foc que espetega, grills i mussol, fets amb Web Audio (cap gravació).
// Fitxer comú: el fa servir CASA (paisatge.html), que l'engega en el mateix toc de la foguera (així els mòbils deixen sonar
// des del primer moment, 21-12-2026: «per defecte, el foc de camp comença amb so»), i foguera.html si s'obre sola.
window.NIT = (() => {
  let AC = null, on = false, tm = [], M = null, n = null;
  const noiseBuf = sec => { const b = AC.createBuffer(1, AC.sampleRate * sec, AC.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; return b; };
  const start = () => { if (on) return true; try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); AC.resume(); } catch { return false; } on = true;
    M = AC.createGain(); M.gain.value = .9; M.connect(AC.destination);
    n = AC.createBufferSource(); n.buffer = noiseBuf(3); n.loop = true; const bp = AC.createBiquadFilter(); bp.type = 'lowpass'; bp.frequency.value = 500; const g = AC.createGain(); g.gain.value = .07; n.connect(bp).connect(g).connect(M); n.start();
    const NB = noiseBuf(.1);
    const crac = () => { if (!on) return; const t = AC.currentTime, s = AC.createBufferSource(); s.buffer = NB; const h = AC.createBiquadFilter(); h.type = 'bandpass'; h.frequency.value = 1500 + Math.random() * 2500; h.Q.value = 1.2; const e = AC.createGain(); const v = .06 + Math.random() * .14;   /* espetecs fluixos (ella) */
      e.gain.setValueAtTime(v, t); e.gain.exponentialRampToValueAtTime(.001, t + .02 + Math.random() * .05); s.connect(h).connect(e).connect(M); s.start(t); s.stop(t + .1);
      tm.push(setTimeout(crac, Math.random() < .2 ? 30 + Math.random() * 60 : 120 + Math.random() * 500)); };
    crac();
    const grill = () => { if (!on) return; const t = AC.currentTime, o = AC.createOscillator(), e = AC.createGain(), pn = AC.createStereoPanner ? AC.createStereoPanner() : null; o.frequency.value = 4300 + Math.random() * 500;
      e.gain.value = 0; for (let k = 0; k < 3; k++) { const a = t + k * .06; e.gain.setValueAtTime(0, a); e.gain.linearRampToValueAtTime(.035, a + .01); e.gain.linearRampToValueAtTime(0, a + .035); }
      if (pn) { pn.pan.value = Math.random() * 1.6 - .8; o.connect(e).connect(pn).connect(M); } else o.connect(e).connect(M); o.start(t); o.stop(t + .25);
      tm.push(setTimeout(grill, 700 + Math.random() * 1600)); };
    tm.push(setTimeout(grill, 900));
    const hu = (t, dur, f0, f1, v) => { const o = AC.createOscillator(), lp = AC.createBiquadFilter(), e = AC.createGain(); o.type = 'triangle'; lp.type = 'lowpass'; lp.frequency.value = 900;
      o.frequency.setValueAtTime(f0, t); o.frequency.linearRampToValueAtTime(f1, t + dur); e.gain.setValueAtTime(0, t); e.gain.linearRampToValueAtTime(v, t + .08); e.gain.setValueAtTime(v, t + dur - .12); e.gain.linearRampToValueAtTime(0, t + dur);
      o.connect(lp).connect(e).connect(M); o.start(t); o.stop(t + dur + .05); };
    const mussol = () => { if (!on) return; const t = AC.currentTime + .05; hu(t, .32, 390, 370, .09); hu(t + .55, .7, 400, 345, .1); tm.push(setTimeout(mussol, 10000 + Math.random() * 10000)); };
    tm.push(setTimeout(mussol, 3500)); return true; };
  const stop = () => { on = false; tm.forEach(clearTimeout); tm = []; try { n && n.stop(); M && M.disconnect(); } catch {} };
  return {start, stop, get on() { return on; }};
})();
