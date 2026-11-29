
{
  const N = COLORS.length;
  const rnd = n => Math.floor(Math.random() * n);
  const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const W = COLORS.map(k => k.w);
  // colours easy to mix up are offered together more often
  const FAM = [[1, 2, 15], [4, 5, 3], [8, 9, 7, 11], [10, 11, 18, 6], [13, 14, 17], [16, 3, 18, 6], [0, 11, 7, 6], [7, 19, 9, 0]];
  const near = (n, k) => {
    const fam = FAM.filter(f => f.includes(n)).flat().filter(x => x !== n);
    const pool = shuffle([...new Set([...shuffle(fam), ...shuffle([...Array(N).keys()])])].filter(x => x !== n)).sort(() => 0);
    const first = shuffle(fam).slice(0, 1), rest = pool.filter(x => !first.includes(x));
    return shuffle([n, ...first, ...rest].slice(0, k));
  };
  // ---------- what the player knows, kept on this phone ----------
  const PFX = 'quebiroc-colors-';
  const ls = { get: (k, d) => { try { const v = JSON.parse(localStorage.getItem(PFX + k)); return v === null ? d : v; } catch { return d; } },
               set: (k, v) => { try { localStorage.setItem(PFX + k, JSON.stringify(v)); } catch {} } };
  const arr = k => { const a = ls.get(k, []); while (a.length < N) a.push(0); return a; };
  const markOk = n => { if (n === undefined || n === null) return; const a = arr('ok'); a[n]++; ls.set('ok', a); };
  const markKo = n => { if (n === undefined || n === null) return; const a = arr('ko'); a[n]++; ls.set('ko', a); };
  const mastered = () => arr('ok').filter(x => x >= 3).length;
  // colours not yet mastered, and those that were missed, come up more often
  let prevN = -1;
  const nextN = () => {
    const ok = arr('ok'), ko = arr('ko'), w = ok.map((o, i) => i === prevN ? 0 : (o < 3 ? 3 : 1) + Math.min(ko[i], 4));
    let r = Math.random() * w.reduce((a, b) => a + b, 0), n = 0; while (r >= w[n]) { r -= w[n]; n++; }
    prevN = n; return n;
  };
  const wcls = w => w.length > 7 ? ' long' : '';
  // one short riddle per colour (same order as COLORS)
  const RIDDLES = [
    'Soc el color de les maduixes i dels tomàquets madurs. Al semàfor, vol dir «atura\u2019t».',
    'Soc el color del cel en un dia clar i assolellat.',
    'Soc un blau molt fosc, com el mar profund i els vestits de mariner.',
    'Soc el color del sol, dels plàtans i de les llimones.',
    'Soc el color de les fulles tendres de la primavera i de la gespa nova.',
    'Soc el color de les agulles dels pins i dels avets, tot l\u2019any.',
    'Em dic igual que una fruita rodona i sucosa que es menja a l\u2019hivern.',
    'Soc el color dels flamencs i de molts xiclets.',
    'Soc el color de les flors de lavanda, suau i delicat.',
    'Soc el color de les albergínies i del raïm negre.',
    'Soc el color de la xocolata i dels troncs dels arbres.',
    'Soc un vermell fosc, com el vi negre. El meu nom ve de la magrana.',
    'Soc el color de la nit sense lluna i del carbó.',
    'Soc el color de la neu, de la llet i dels núvols de bon temps.',
    'Soc el color dels elefants, dels ratolins i dels núvols de tempesta.',
    'Soc entre el blau i el verd, com l\u2019aigua clara de les cales de Menorca.',
    'Brillo com les medalles dels campions i els tresors dels pirates.',
    'Brillo com la lluna, les culleres i la medalla del segon lloc.',
    'Soc el color de la sorra de la platja i del cafè amb llet.',
    'Soc un rosa molt viu i intens, com la flor que porta el meu nom.'
  ];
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
  const store = { get: k => ls.get('best-' + k, null), set: (k, v) => ls.set('best-' + k, v) };
  // little celebrations
  const burst = el => { const r = el.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
    for (let k = 0; k < 12; k++) { const s = document.createElement('i'), a = k / 12 * 6.28; s.className = 'burst'; s.style.left = x + 'px'; s.style.top = y + 'px';
      s.style.background = ['#ff7a45', '#f4b400', '#2fbf71', '#1fa9d6', '#8a63ff', '#ff6fa3'][k % 6]; s.style.setProperty('--x', Math.cos(a) * 70 + 'px'); s.style.setProperty('--y', Math.sin(a) * 70 + 'px');
      document.body.appendChild(s); setTimeout(() => s.remove(), 650); }
    const p = document.createElement('b'); p.className = 'plus'; p.textContent = '+1'; p.style.left = x - 12 + 'px'; p.style.top = y - 30 + 'px'; document.body.appendChild(p); setTimeout(() => p.remove(), 850); };
  const confetti = () => { const c = $('confetti'), g = c.getContext('2d'); c.width = innerWidth; c.height = innerHeight;
    const ps = [...Array(150)].map(() => ({x: Math.random() * c.width, y: -20 - Math.random() * c.height * .5, vx: (Math.random() - .5) * 3, vy: 2 + Math.random() * 3, r: Math.random() * 6.28, s: 6 + Math.random() * 6, c: ['#ff7a45', '#f4b400', '#2fbf71', '#1fa9d6', '#8a63ff', '#ff6fa3'][Math.floor(Math.random() * 6)]}));
    const t0 = performance.now(); const tick = now => { g.clearRect(0, 0, c.width, c.height);
      ps.forEach(p => { p.x += p.vx; p.y += p.vy; p.vy += .05; p.r += .1; g.save(); g.translate(p.x, p.y); g.rotate(p.r); g.fillStyle = p.c; g.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); g.restore(); });
      if (now - t0 < 3000) requestAnimationFrame(tick); else g.clearRect(0, 0, c.width, c.height); };
    requestAnimationFrame(tick); };
  const flash = (txt, col) => { const f = $('flash'); f.textContent = txt; f.style.setProperty('--fc', col); f.classList.remove('on'); void f.offsetWidth; f.classList.add('on'); };
  const addTime = s => { if (!G.time) return; st.left = Math.min(G.time, st.left + s); flash((s > 0 ? '+' : '−') + Math.abs(s) + ' s', s > 0 ? '#2fbf71' : '#ff5d5d'); };
  const setScore = v => { $('score').textContent = v; };
  const good = (el, n) => {
    st.score += st.streak >= 5 && G.combo ? 2 : 1; st.streak++; setScore(st.score);
    if (el) { el.classList.add('good'); burst(el); } sGood(); markOk(n); if (n !== undefined && n !== null) say(COLORS[n].w);
    if (G.bonus && st.streak % 5 === 0) addTime(G.bonus);
  };
  const bad = el => { if (G && G.id !== 'cert') markKo(st.n); st.streak = 0; if (el) el.classList.add('bad'); sBad(); vib(80); if (G.penalty) addTime(-G.penalty); };
  const later = (fn, ms = 260) => { st.lock = true; setTimeout(() => { if (!st.end) { st.lock = false; fn(); } }, ms); };


  const GAMES = [
    { id:'quin', name:'Quin color és?', desc:'Mira la taca i toca el nom del color.', c:'#ff7a45', time:30, bonus:3, penalty:3, tag:'30 s · +3 s cada 5 encerts', ico:0,
      next() { const n = st.n = nextN(); arena.innerHTML = `<div class="q">${blob(n)}</div><div class="opts">${near(n, 4).map(v => `<button class="opt${wcls(W[v])}" type="button" data-v="${v}">${W[v]}</button>`).join('')}</div>`; },
      tap(b) { if (+b.dataset.v === st.n) { good(b, st.n); later(() => this.next()); } else bad(b); } },
    { id:'busca', name:'Busca el color', desc:'Llegeix el nom i toca la taca d\u2019aquell color.', c:'#2fbf71', time:30, bonus:3, penalty:3, tag:'30 s · +3 s cada 5 encerts', ico:3,
      next() { const n = st.n = nextN(); arena.innerHTML = `<div class="word${W[n].length > 7 ? ' wsmall' : ''}">${W[n]}</div><div class="opts">${near(n, 4).map(v => `<button class="opt picopt" type="button" data-v="${v}" aria-label="Taca de color">${blob(v)}</button>`).join('')}</div>`; },
      tap(b) { if (+b.dataset.v === st.n) { good(b, st.n); later(() => this.next()); } else bad(b); } },
    { id:'tots', name:'Tots els colors', desc:'Troba els ' + N + ' colors, un darrere l\u2019altre, tan ràpid com puguis.', c:'#1fa9d6', time:0, lower:true, tag:'Cronòmetre · error = +2 s', ico:1,
      start() { st.left16 = shuffle([...Array(N).keys()]); st.pen = 0; $('slabel').textContent = 'segons';
        arena.innerHTML = `<p class="next">Busca el <b id="nx"></b></p><div class="grid16">${shuffle([...Array(N).keys()]).map(v => `<button class="opt" type="button" data-v="${v}" aria-label="Taca de color">${blob(v)}</button>`).join('')}</div>`;
        st.n = st.left16.pop(); $('nx').textContent = W[st.n]; },
      tap(b) { if (+b.dataset.v === st.n) { burst(b); markOk(st.n); b.classList.add('done'); sGood(); say(W[st.n]); if (!st.left16.length) return finish(); st.n = st.left16.pop(); $('nx').textContent = W[st.n]; $('tbar').style.transform = `scaleX(${st.left16.length / N})`; }
        else { markKo(st.n); b.classList.remove('bad'); void b.offsetWidth; b.classList.add('bad'); setTimeout(() => b.classList.remove('bad'), 400); sBad(); vib(80); st.pen += 2; flash('+2 s', '#ff5d5d'); } },
      value() { return Math.round(((performance.now() - st.t0) / 1000 + st.pen) * 10) / 10; } },
    { id:'cert', name:'Cert o fals', desc:'La taca i el nom diuen el mateix color? Decideix volant!', c:'#8a63ff', time:30, penalty:3, combo:true, tag:'30 s · ratxa de 5 = punts dobles', ico:9,
      next() { const n = st.n = nextN(); st.truth = Math.random() < .5; const w = st.truth ? n : near(n, 3).find(v => v !== n);
        arena.innerHTML = `<div class="q">${blob(n)}</div><div class="word wsmall">${W[w]}</div><div class="tf"><button class="opt yes" type="button" data-v="1" aria-label="Cert">✓</button><button class="opt no" type="button" data-v="0" aria-label="Fals">✗</button></div>`; },
      tap(b) { if ((b.dataset.v === '1') === st.truth) { good(b, st.truth ? st.n : null); if (st.streak === 5) flash('×2', '#8a63ff'); later(() => this.next(), 200); } else { bad(b); later(() => this.next(), 450); } } },
    { id:'bombolles', name:'Caça bombolles', desc:'Rebenta les bombolles del color que et demanen abans que s\u2019escapin!', c:'#f4b400', t:'#2a1a0e', time:45, tag:'45 s · 3 vides', ico:16,
      start() { st.lives = 3; st.bubs = []; st.spawn = 0; arena.className = 'arena bub';
        arena.innerHTML = `<div class="target">Caça el <b id="tg"></b><span class="lives" id="lv"></span></div>`; this.newTarget(); this.lives(); },
      newTarget() { st.n = nextN(); $('tg').textContent = W[st.n]; },
      lives() { $('lv').textContent = '♥'.repeat(st.lives) + '♡'.repeat(3 - st.lives); },
      hurt() { st.lives--; this.lives(); sBad(); vib(120); if (st.lives <= 0) finish(); },
      frame(dt) {
        const H = arena.clientHeight, Wd = arena.clientWidth, size = Math.min(100, Wd / 3.8), speed = 70 + st.score * 6;
        st.spawn -= dt;
        if (st.spawn <= 0) {
          st.spawn = Math.max(.45, .95 - st.score * .03);
          let n = st.n; if (Math.random() >= .42) { do n = rnd(N); while (n === st.n); }
          const el = document.createElement('button'); el.type = 'button'; el.className = 'bubble'; el.style.setProperty('--s', size + 'px'); el.innerHTML = blob(n) + '<i></i>'; el.setAttribute('aria-label', 'Bombolla');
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
    { id:'endevinalles', name:'Endevinalles', desc:'Llegeix l\u2019endevinalla i toca el color. 15 segons cada una!', c:'#2a9d8f', time:0, count:true, tag:'5 endevinalles · 15 s cada una', ico:15, Q:5, T:15,
      start() { st.q = 0; st.order = shuffle([...Array(N).keys()]).slice(0, this.Q); $('slabel').textContent = 'encerts'; this.ask(); },
      ask() {
        const n = st.n = st.order[st.q]; st.qleft = this.T; st.wait = false; st.lock = false; $('gh').classList.remove('low');
        arena.innerHTML = `<div class="riddle"><small>Endevinalla ${st.q + 1} de ${this.Q}</small><p>${RIDDLES[n]}</p></div><div class="opts six">${near(n, 6).map(v => `<button class="opt picopt" type="button" data-v="${v}" aria-label="${W[v]}">${blob(v)}</button>`).join('')}</div>`;
      },
      reveal() { const ok = arena.querySelector(`.opt[data-v="${st.n}"]`); if (ok) ok.classList.add('good'); },
      after(ms) { st.wait = true; st.lock = true; setTimeout(() => { if (st.end) return; st.q++; if (st.q >= this.Q) finish(); else this.ask(); }, ms); },
      frame(dt) {
        if (st.wait) return;
        const before = Math.ceil(st.qleft); st.qleft -= dt;
        if (Math.ceil(st.qleft) < before && before <= 5 && st.qleft > 0) sTick();
        $('tbar').style.transform = `scaleX(${Math.max(0, st.qleft / this.T)})`; $('gh').classList.toggle('low', st.qleft <= 5);
        if (st.qleft <= 0) { markKo(st.n); sBad(); flash('Temps!', '#ff5d5d'); this.reveal(); $('gh').classList.remove('low'); this.after(1500); }
      },
      tap(b) {
        if (st.wait) return;
        if (+b.dataset.v === st.n) { good(b, st.n); this.after(900); }
        else { bad(b); this.reveal(); this.after(1500); }
      },
      value() { return st.score; } },
    { id:'memory', name:'Memory dels colors', desc:'Troba les parelles: la taca i el seu nom.', c:'#ff6fa3', time:0, lower:true, tag:'Cronòmetre · 6 parelles', ico:7,
      start() { st.pen = 0; st.found = 0; st.first = null; $('slabel').textContent = 'segons';
        const six = shuffle([...Array(N).keys()]).slice(0, 6);
        const cards = shuffle(six.flatMap(v => [{v, k:'b'}, {v, k:'w'}]));
        arena.innerHTML = `<div class="mgrid">${cards.map(c => `<button class="mcard" type="button" data-v="${c.v}" data-k="${c.k}" aria-label="Carta tapada">?</button>`).join('')}</div>`; },
      tap() {},
      flip(c) {
        if (st.lock || c.classList.contains('up') || c.classList.contains('done')) return;
        const v = +c.dataset.v; c.classList.add('up'); c.innerHTML = c.dataset.k === 'b' ? blob(v) : `<span>${W[v]}</span>`; tone([700], 'sine', .08, .08);
        if (!st.first) { st.first = c; return; }
        const a = st.first; st.first = null;
        if (a.dataset.v === c.dataset.v) { [a, c].forEach(x => { x.classList.remove('up'); x.classList.add('done'); }); st.found++; sGood(); markOk(v); burst(c); say(W[v]); $('tbar').style.transform = `scaleX(${1 - st.found / 6})`; if (st.found === 6) setTimeout(finish, 400); }
        else { st.lock = true; setTimeout(() => { [a, c].forEach(x => x.classList.add('no')); sBad(); }, 450);
          setTimeout(() => { [a, c].forEach(x => { x.classList.remove('up', 'no'); x.textContent = '?'; }); st.lock = false; }, 1100); }
      },
      value() { return Math.round(((performance.now() - st.t0) / 1000 + st.pen) * 10) / 10; } }
  ];

  // ---------- stars, stickers, daily challenge, streak ----------
  const STARS = {endevinalles:[3, 4, 5], quin:[5, 10, 16], busca:[5, 10, 16], cert:[6, 12, 20], bombolles:[4, 8, 13], tots:[75, 50, 34], memory:[55, 35, 24]};
  const starsFor = (g, v) => { const t = STARS[g.id]; return g.lower ? t.filter(x => v <= x).length : t.filter(x => v >= x).length; };
  const STICKERS = [['🐦', 'El pit-roig'], ['🦎', 'El tritó del Montseny'], ['🐿️', 'L\u2019esquirol'], ['🦉', 'El mussol'], ['🦊', 'La guineu'], ['🦔', 'L\u2019eriçó'],
                    ['🦋', 'La papallona'], ['🐞', 'La marieta'], ['🐌', 'El cargol'], ['🍄', 'El bolet'], ['🌳', 'El faig'], ['🏡', 'La cabana']];
  const PER = 5;   // stars for each sticker
  const owned = () => Math.min(STICKERS.length, Math.floor(ls.get('stars', 0) / PER));
  const dayKey = (d = new Date()) => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
  const yesterday = () => { const d = new Date(); d.setDate(d.getDate() - 1); return dayKey(d); };
  const dailyGame = () => { let h = 0; for (const ch of dayKey()) h = (h * 31 + ch.charCodeAt(0)) % 9973; return h % GAMES.length; };
  const streakNow = () => { const s = ls.get('streak', {n: 0, last: ''}); return s.last === dayKey() || s.last === yesterday() ? s.n : 0; };
  const squirrel = () => `<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M30 86C6 82 4 52 18 38c10-10 26-6 26 8 0 8-8 10-12 6" fill="#c8642a"/><path d="M30 86C10 80 10 56 20 46" fill="none" stroke="#e8935a" stroke-width="4" stroke-linecap="round"/><ellipse cx="58" cy="70" rx="20" ry="22" fill="#d9773a"/><ellipse cx="64" cy="73" rx="10" ry="15" fill="#f6e2c0"/><circle cx="64" cy="40" r="17" fill="#d9773a"/><path d="M52 28l2-14 8 12zM68 26l6-13 4 14z" fill="#b85a24"/><circle cx="70" cy="38" r="3.4" fill="#1a0e06"/><circle cx="71" cy="37" r="1.1" fill="#fff"/><circle cx="80" cy="44" r="2.4" fill="#3a1a08"/><ellipse cx="73" cy="64" rx="6" ry="7" fill="#8a5a2a"/><ellipse cx="73" cy="58" rx="7" ry="3" fill="#5a3416"/></svg>`;
  $('guide1').innerHTML = squirrel(); $('guide2').innerHTML = squirrel();
  function hud() {
    const stars = ls.get('stars', 0), streak = streakNow(), m = mastered(), dg = GAMES[dailyGame()], done = ls.get('daily', '') === dayKey();
    $('nStars').textContent = stars + ' ★'; $('nStreak').textContent = streak + ' 🔥'; $('nAlbum').textContent = owned() + '/' + STICKERS.length;
    $('prog').innerHTML = `Colors que ja domines: ${m} de ${N}<div class="pb"><i style="width:${m / N * 100}%"></i></div>`;
    const d = $('daily'); d.classList.toggle('done', done); d.style.setProperty('--gc', dg.c);
    d.innerHTML = `<span class="ic">${done ? '✓' : '🎯'}</span><span><strong>Repte del dia</strong><span>${dg.name}${done ? ' · fet!' : ' · +2 ★ extra'}</span></span><em>${streak} 🔥</em>`;
    const msgs = streak > 1 ? [`Portes ${streak} dies seguits! No perdis la ratxa!`] : done ? ['Repte fet! Vols aconseguir més estrelles?'] : m === N ? ['Ja domines tots els colors! Ets un crac!'] : ['Hola! Juguem amb els colors?', 'Cada 5 estrelles, un cromo nou!', 'Fes el repte del dia i comença una ratxa!'];
    $('gtxt').textContent = msgs[Math.floor(Math.random() * msgs.length)];
    $('cards').innerHTML = GAMES.map((g, i) => { const b = store.get(g.id), s = b === null ? 0 : starsFor(g, b);
      return `<button class="card" type="button" data-i="${i}" style="--gc:${g.c};--gt:${g.t || '#fff'};--d:${i * .06}s">${blob(g.ico)}<span><strong>${g.name}</strong><span>${g.desc}</span><em>${g.tag}</em><i class="best">${'★'.repeat(s)}${'☆'.repeat(3 - s)}</i></span></button>`; }).join('');
  }
  function album() {
    const have = owned(), stars = ls.get('stars', 0);
    $('agrid').innerHTML = STICKERS.map(([e, n], i) => i < have ? `<div class="st"><b>${e}</b>${n}</div>` : `<div class="st locked"><b>${e}</b>?</div>`).join('');
    $('anext').textContent = have < STICKERS.length ? `Et falten ${PER - stars % PER} ★ per al cromo següent` : 'Has completat l\u2019àlbum! 🎉';
    $('album').hidden = false;
  }
  $('sAlbum').addEventListener('click', album); $('sStars').addEventListener('click', album); $('aclose').addEventListener('click', () => { $('album').hidden = true; });
  $('daily').addEventListener('click', () => start(dailyGame(), true));
  $('cards').addEventListener('click', e => { const c = e.target.closest('.card'); if (c) start(+c.dataset.i); });
  hud();
  function start(i, daily = false) {
    G = GAMES[i]; cancelAnimationFrame(raf); $('album').hidden = true;
    document.body.style.setProperty('--gc', G.c); document.body.style.setProperty('--gt', G.t || '#fff');
    $('menu').hidden = true; $('game').hidden = false; $('res').hidden = true;
    $('gname').textContent = G.name; $('slabel').textContent = 'punts'; setScore(0);
    $('tbar').style.transform = 'scaleX(1)'; $('gh').classList.remove('low');
    arena.className = 'arena'; arena.innerHTML = '';
    st = {score: 0, streak: 0, lock: true, end: false, daily};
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
    } else if (!G.count) setScore(G.value().toFixed(1));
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
    $('ru').textContent = G.lower ? 'segons' : G.Q ? `encerts de ${G.Q}` : v === 1 ? 'punt' : 'punts';
    $('rb').textContent = best === null || rec ? (rec && best !== null ? `Abans: ${G.lower ? best.toFixed(1) + ' s' : best}` : '') : `El teu rècord: ${G.lower ? best.toFixed(1) + ' s' : best}`;
    // stars, daily challenge and stickers
    const s = starsFor(G, v); let earned = s;
    if (st.daily && ls.get('daily', '') !== dayKey()) {
      ls.set('daily', dayKey()); earned += 2;
      const sk = ls.get('streak', {n: 0, last: ''}); ls.set('streak', {n: sk.last === yesterday() ? sk.n + 1 : sk.last === dayKey() ? sk.n : 1, last: dayKey()});
    }
    const before = owned(); ls.set('stars', ls.get('stars', 0) + earned); const after = owned();
    const rs = $('rstars'); rs.className = 'stars'; [...rs.children].forEach((x, k) => x.classList.toggle('on', k < s)); void rs.offsetWidth; rs.classList.add('go');
    $('rearn').textContent = earned ? `+${earned} ★${st.daily ? ' (amb el repte del dia)' : ''}` : 'Torna-hi per guanyar estrelles!';
    const ns = $('rsticker'); ns.hidden = after === before;
    if (after > before) { const [e, n] = STICKERS[after - 1]; ns.innerHTML = `<b>${e}</b>Cromo nou: ${n}!`; }
    $('rgtxt').textContent = [`Ànims! Cada partida aprens una mica més.`, `Bona feina! Torna-hi i en guanyaràs més.`, `Molt bé! Una mica més i tens les tres estrelles!`, `Increïble! Ets un crac dels colors!`][s];
    if (s === 3 || rec || after > before) setTimeout(confetti, 600);
    setTimeout(() => { $('res').hidden = false; }, 350);
  }
  const direct = GAMES.findIndex(g => '#' + g.id === location.hash);
  const toMenu = () => { if (st) st.end = true; cancelAnimationFrame(raf); G = null; $('count').hidden = true; $('res').hidden = true; $('game').hidden = true; $('menu').hidden = false; hud(); scrollTo(0, 0); };
  arena.addEventListener('click', e => { const m = e.target.closest('.mcard'); if (m && st && !st.end && G && G.flip) { G.flip(m); return; } const b = e.target.closest('.opt'); if (!b || !st || st.lock || st.end || !G || !G.tap) return; G.tap(b); });
  $('again').addEventListener('click', () => start(GAMES.indexOf(G)));
  $('tomenu').addEventListener('click', toMenu);
  $('quit').addEventListener('click', toMenu);
  if (direct >= 0) { $('menu').hidden = true; $('tomenu').textContent = 'Altres jocs'; start(direct); }
  addEventListener('visibilitychange', () => { if (document.hidden && st && !st.end && G) toMenu(); });
}
