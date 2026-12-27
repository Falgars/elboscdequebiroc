
{
  const N = GRANJA.length;
  const rnd = n => Math.floor(Math.random() * n);
  const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const W = GRANJA.map(k => k.w);
  // colours easy to mix up are offered together more often
  const FAM = [[0, 1, 3], [4, 6, 3], [7, 8], [10, 11, 15], [12, 13, 14], [16, 18, 17], [19, 10, 13]];
  const twin = (a, b) => a !== b && GRANJA[a].g && GRANJA[a].g === GRANJA[b].g;
  const near = (n, k) => {
    const fam = FAM.filter(f => f.includes(n)).flat().filter(x => x !== n && !twin(n, x));
    const pool = shuffle([...new Set([...shuffle(fam), ...shuffle([...Array(N).keys()])])].filter(x => x !== n && !twin(n, x))).sort(() => 0);
    const first = shuffle(fam).slice(0, 1), rest = pool.filter(x => !first.includes(x));
    return shuffle([n, ...first, ...rest].slice(0, k));
  };
  let prevN = -1;
  const nextN = () => { let n; do n = rnd(N); while (n === prevN); prevN = n; return n; };
  const wcls = w => w.length > 7 ? ' long' : '';
  // ---------- sound & voice ----------
  let ac = null;
  const tone = (fs, type = 'triangle', len = .25, vol = .18, gap = .09) => { try {
    ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume();
    fs.forEach((f, k) => { const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + k * gap; o.type = type; o.frequency.value = f;
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .015); g.gain.exponentialRampToValueAtTime(.001, t + len); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + len + .05); });
  } catch {} };
  const sGood = () => tone([660, 880], 'triangle', .18, .16, .07);
  const sBad = () => tone([200, 150], 'sawtooth', .22, .1, .1);
  const sTick = () => tone([1200], 'square', .05, .05);
  const sGo = () => tone([523, 659, 784, 1047], 'triangle', .3, .16, .1);
  const sEnd = () => tone([784, 659, 523, 392], 'triangle', .35, .14, .13);
  const say = w => { if (CA.voice) sayCa(w, null, 1.05); };
  const vib = ms => { try { navigator.vibrate && navigator.vibrate(ms); } catch {} };

  // ---------- engine ----------
  const $ = id => document.getElementById(id);
  const arena = $('arena');
  let G = null, st = null, raf = 0, last = 0;
  const store = {
    get: k => { try { return JSON.parse(localStorage.getItem('quebiroc-crono-' + k)); } catch { return null; } },
    set: (k, v) => { try { localStorage.setItem('quebiroc-crono-' + k, JSON.stringify(v)); } catch {} }
  };
  const flash = (txt, col) => { const f = $('flash'); f.textContent = txt; f.style.setProperty('--fc', col); f.classList.remove('on'); void f.offsetWidth; f.classList.add('on'); };
  const addTime = s => { if (!G.time) return; st.left = Math.min(G.time, st.left + s); flash((s > 0 ? '+' : '−') + Math.abs(s) + ' s', s > 0 ? '#2fbf71' : '#ff5d5d'); };
  const setScore = v => { $('score').textContent = v; };
  const good = (el, n) => {
    st.score += st.streak >= 5 && G.combo ? 2 : 1; st.streak++; setScore(st.score);
    if (el) el.classList.add('good'); sGood(); if (n !== undefined && n !== null) say(GRANJA[n].w);
    if (G.bonus && st.streak % 5 === 0) addTime(G.bonus);
  };
  const bad = el => { st.streak = 0; if (el) el.classList.add('bad'); sBad(); vib(80); if (G.penalty) addTime(-G.penalty); };
  const later = (fn, ms = 260) => { st.lock = true; setTimeout(() => { if (!st.end) { st.lock = false; fn(); } }, ms); };


  const GAMES = [
    { id:'quin', name:'Quin animal és?', desc:'Mira l\u2019animal i toca el seu nom.', c:'#ff7a45', time:30, bonus:3, penalty:3, tag:'30 s · +3 s cada 5 encerts', ico:0,
      next() { const n = st.n = nextN(); arena.innerHTML = `<div class="q">${animal(n)}</div><div class="opts">${near(n, 4).map(v => `<button class="opt${wcls(W[v])}" type="button" data-v="${v}">${W[v]}</button>`).join('')}</div>`; },
      tap(b) { if (+b.dataset.v === st.n) { good(b, st.n); later(() => this.next()); } else bad(b); } },
    { id:'busca', name:'Busca l\u2019animal', desc:'Llegeix el nom i toca l\u2019animal.', c:'#2fbf71', time:30, bonus:3, penalty:3, tag:'30 s · +3 s cada 5 encerts', ico:3,
      next() { const n = st.n = nextN(); arena.innerHTML = `<div class="word${W[n].length > 7 ? ' wsmall' : ''}">${W[n]}</div><div class="opts">${near(n, 4).map(v => `<button class="opt picopt" type="button" data-v="${v}" aria-label="Animal">${animal(v)}</button>`).join('')}</div>`; },
      tap(b) { if (+b.dataset.v === st.n) { good(b, st.n); later(() => this.next()); } else bad(b); } },
    { id:'tots', name:'Tots els animals', desc:'Troba els ' + N + ' animals, un darrere l\u2019altre, tan ràpid com puguis.', c:'#1fa9d6', time:0, lower:true, tag:'Cronòmetre · error = +2 s', ico:1,
      start() { st.left16 = shuffle([...Array(N).keys()]); st.pen = 0; $('slabel').textContent = 'segons';
        arena.innerHTML = `<p class="next">Busca <b id="nx"></b></p><div class="grid16">${shuffle([...Array(N).keys()]).map(v => `<button class="opt" type="button" data-v="${v}" aria-label="Animal">${animal(v)}</button>`).join('')}</div>`;
        st.n = st.left16.pop(); $('nx').textContent = W[st.n]; },
      tap(b) { if (+b.dataset.v === st.n) { b.classList.add('done'); sGood(); say(W[st.n]); if (!st.left16.length) return finish(); st.n = st.left16.pop(); $('nx').textContent = W[st.n]; $('tbar').style.transform = `scaleX(${st.left16.length / N})`; }
        else { b.classList.remove('bad'); void b.offsetWidth; b.classList.add('bad'); setTimeout(() => b.classList.remove('bad'), 400); sBad(); vib(80); st.pen += 2; flash('+2 s', '#ff5d5d'); } },
      value() { return Math.round(((performance.now() - st.t0) / 1000 + st.pen) * 10) / 10; } },
    { id:'cert', name:'Cert o fals', desc:'L\u2019animal i el nom coincideixen? Decideix volant!', c:'#8a63ff', time:30, penalty:3, combo:true, tag:'30 s · ratxa de 5 = punts dobles', ico:9,
      next() { const n = st.n = nextN(); st.truth = Math.random() < .5; const w = st.truth ? n : near(n, 3).find(v => v !== n);
        arena.innerHTML = `<div class="q">${animal(n)}</div><div class="word wsmall">${W[w]}</div><div class="tf"><button class="opt yes" type="button" data-v="1" aria-label="Cert">✓</button><button class="opt no" type="button" data-v="0" aria-label="Fals">✗</button></div>`; },
      tap(b) { if ((b.dataset.v === '1') === st.truth) { good(b, st.truth ? st.n : null); if (st.streak === 5) flash('×2', '#8a63ff'); later(() => this.next(), 200); } else { bad(b); later(() => this.next(), 450); } } },
    { id:'bombolles', name:'Caça bombolles', desc:'Rebenta les bombolles de l\u2019animal que et demanen abans que s\u2019escapin!', c:'#f4b400', t:'#2a1a0e', time:45, tag:'45 s · 3 vides', ico:16,
      start() { st.lives = 3; st.bubs = []; st.spawn = 0; arena.className = 'arena bub';
        arena.innerHTML = `<div class="target">Caça <b id="tg"></b><span class="lives" id="lv"></span></div>`; this.newTarget(); this.lives(); },
      newTarget() { st.n = nextN(); $('tg').textContent = W[st.n]; },
      lives() { $('lv').textContent = '♥'.repeat(st.lives) + '♡'.repeat(3 - st.lives); },
      hurt() { st.lives--; this.lives(); sBad(); vib(120); if (st.lives <= 0) finish(); },
      frame(dt) {
        const H = arena.clientHeight, Wd = arena.clientWidth, size = Math.min(100, Wd / 3.8), speed = 70 + st.score * 6;
        st.spawn -= dt;
        if (st.spawn <= 0) {
          st.spawn = Math.max(.45, .95 - st.score * .03);
          let n = st.n; if (Math.random() >= .42) { do n = rnd(N); while (n === st.n || twin(n, st.n)); }
          const el = document.createElement('button'); el.type = 'button'; el.className = 'bubble'; el.style.setProperty('--s', size + 'px'); el.innerHTML = animal(n) + '<i></i>'; el.setAttribute('aria-label', 'Bombolla');
          const b = {el, n, x: rnd(Math.max(1, Wd - size)), y: H + 10, v: speed * (.85 + Math.random() * .4), w: Math.random() * 6};
          el.addEventListener('pointerdown', e => { e.preventDefault(); this.hit(b); });
          arena.appendChild(el); st.bubs.push(b);
        }
        for (const b of st.bubs) {
          if (b.gone) continue;
          b.y -= b.v * dt; b.w += dt * 2;
          b.el.style.transform = `translate(${b.x + Math.sin(b.w) * 10}px,${b.y}px)`;
          if (b.y < -size) { b.gone = true; b.el.remove(); if (b.n === st.n) { this.hurt(); if (st.end) return; } }
        }
        st.bubs = st.bubs.filter(b => !b.gone);
      },
      hit(b) {
        if (b.gone || st.end) return; b.gone = true; b.el.classList.add('pop'); setTimeout(() => b.el.remove(), 260);
        if (b.n === st.n) { good(null, b.n); this.newTarget(); } else { flash('Ai!', '#ff5d5d'); this.hurt(); }
      } },
    { id:'memory', name:'Cartes amagades: els animals', desc:'Troba les parelles: l\u2019animal i el seu nom.', c:'#ff6fa3', time:0, lower:true, tag:'Cronòmetre · 6 parelles', ico:7,
      start() { st.pen = 0; st.found = 0; st.first = null; $('slabel').textContent = 'segons';
        const six = []; for (const v of shuffle([...Array(N).keys()])) { if (six.length < 6 && !six.some(x => twin(x, v))) six.push(v); }
        const cards = shuffle(six.flatMap(v => [{v, k:'b'}, {v, k:'w'}]));
        arena.innerHTML = `<div class="mgrid">${cards.map(c => `<button class="mcard" type="button" data-v="${c.v}" data-k="${c.k}" aria-label="Carta tapada">?</button>`).join('')}</div>`; },
      tap() {},
      flip(c) {
        if (st.lock || c.classList.contains('up') || c.classList.contains('done')) return;
        const v = +c.dataset.v; c.classList.add('up'); c.innerHTML = c.dataset.k === 'b' ? animal(v) : `<span>${W[v]}</span>`; tone([700], 'sine', .08, .08);
        if (!st.first) { st.first = c; return; }
        const a = st.first; st.first = null;
        if (a.dataset.v === c.dataset.v) { [a, c].forEach(x => { x.classList.remove('up'); x.classList.add('done'); }); st.found++; sGood(); say(W[v]); $('tbar').style.transform = `scaleX(${1 - st.found / 6})`; if (st.found === 6) setTimeout(finish, 400); }
        else { st.lock = true; setTimeout(() => { [a, c].forEach(x => x.classList.add('no')); sBad(); }, 450);
          setTimeout(() => { [a, c].forEach(x => { x.classList.remove('up', 'no'); x.textContent = '?'; }); st.lock = false; }, 1100); }
      },
      value() { return Math.round(((performance.now() - st.t0) / 1000 + st.pen) * 10) / 10; } }
  ];

  $('cards').innerHTML = GAMES.map((g, i) => `<button class="card" type="button" data-i="${i}" style="--gc:${g.c};--gt:${g.t || '#fff'}">${animal(g.ico)}<span><strong>${g.name}</strong><span>${g.desc}</span><em>${g.tag}</em></span></button>`).join('');
  $('cards').addEventListener('click', e => { const c = e.target.closest('.card'); if (c) start(+c.dataset.i); });
  function start(i) {
    G = GAMES[i]; cancelAnimationFrame(raf);
    document.body.style.setProperty('--gc', G.c); document.body.style.setProperty('--gt', G.t || '#fff');
    $('menu').hidden = true; $('game').hidden = false; $('res').hidden = true;
    $('gname').textContent = G.name; $('slabel').textContent = 'punts'; setScore(0);
    $('tbar').style.transform = 'scaleX(1)'; $('gh').classList.remove('low');
    arena.className = 'arena'; arena.innerHTML = '';
    st = {score: 0, streak: 0, lock: true, end: false};
    tone([1], 'sine', .01, .001);           // unlock audio on the tap
    let k = 3; const cn = $('countn'); $('count').hidden = false;
    const step = () => {
      if (G === null) return;
      cn.className = ''; void cn.offsetWidth;
      if (k > 0) { cn.textContent = k; sTick(); k--; setTimeout(step, 650); }
      else { cn.textContent = 'Som-hi!'; cn.className = 'go'; sGo(); setTimeout(() => { $('count').hidden = true; go(); }, 550); }
    };
    step();
  }
  function go() {
    st.lock = false; st.t0 = last = performance.now(); st.left = G.time;
    if (G.start) G.start(); if (G.next) G.next();
    raf = requestAnimationFrame(loop);
  }
  function loop(now) {
    if (st.end) return;
    const dt = Math.min(.1, (now - last) / 1000); last = now;
    if (G.time) {
      const before = Math.ceil(st.left); st.left -= dt;
      if (Math.ceil(st.left) < before && before <= 5 && st.left > 0) sTick();
      $('tbar').style.transform = `scaleX(${Math.max(0, st.left / G.time)})`;
      $('gh').classList.toggle('low', st.left <= 5);
      if (st.left <= 0) return finish();
    } else setScore(G.value().toFixed(1));
    if (G.frame) G.frame(dt);
    if (!st.end) raf = requestAnimationFrame(loop);
  }
  function finish() {
    if (st.end) return; st.end = true; cancelAnimationFrame(raf); $('gh').classList.remove('low');
    const v = G.lower ? G.value() : st.score, best = store.get(G.id);
    const rec = best === null ? v > 0 || G.lower : (G.lower ? v < best : v > best);
    if (rec) store.set(G.id, v);
    sEnd(); vib([60, 40, 60]);
    $('rt').textContent = rec ? 'Rècord nou!' : G.id === 'bombolles' && st.lives <= 0 ? 'Sense vides!' : G.lower ? 'Ho has aconseguit!' : 'Temps!';
    $('rs').textContent = G.lower ? v.toFixed(1) : v;
    $('ru').textContent = G.lower ? 'segons' : v === 1 ? 'punt' : 'punts';
    $('rb').textContent = best === null || rec ? (rec && best !== null ? `Abans: ${G.lower ? best.toFixed(1) + ' s' : best}` : '') : `El teu rècord: ${G.lower ? best.toFixed(1) + ' s' : best}`;
    setTimeout(() => { $('res').hidden = false; }, 350);
  }
  const direct = GAMES.findIndex(g => '#' + g.id === location.hash);
  const toMenu = () => { if (st) st.end = true; cancelAnimationFrame(raf); G = null; $('count').hidden = true; $('res').hidden = true; $('game').hidden = true; $('menu').hidden = false; };
  arena.addEventListener('click', e => { const m = e.target.closest('.mcard'); if (m && st && !st.end && G && G.flip) { G.flip(m); return; } const b = e.target.closest('.opt'); if (!b || !st || st.lock || st.end || !G || !G.tap) return; G.tap(b); });
  $('again').addEventListener('click', () => start(GAMES.indexOf(G)));
  $('tomenu').addEventListener('click', toMenu);
  $('quit').addEventListener('click', toMenu);
  if (direct >= 0) { $('menu').hidden = true; $('tomenu').textContent = 'Altres jocs'; start(direct); }
  addEventListener('visibilitychange', () => { if (document.hidden && st && !st.end && G) toMenu(); });
}
