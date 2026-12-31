// ELS 5 NIVELLS (ella, 22 i 23-12-2026; llistes «per ara», poden canviar).
// - Cada apartat té els seus temes repartits en 5 nivells. Els temes dels nivells que encara no s'han obert surten grisos amb 🔒.
// - CADA NIVELL ELS SEUS PUNTS: casa, la fila de premis de dalt i els premis compten només els temes del nivell on ets.
// - Reptes no és a cap nivell: les glans sempre es compten totes.
// - Nivell on ets: localStorage «quebiroc-nivell» (1 si no n'hi ha). Passar de nivell (10 + 10 + 10) encara no està fet.
// - BOTÓ AMAGAT DE PROVES (ella, 23-12-2026): tocar 5 vegades el títol «Nivell N» de casa → triar el nivell (abans amb contrasenya; ella la va treure).
window.NIV = (() => {
  const K = 'quebiroc-nivell', CLAU = 'quebiroc';
  const n = () => { try { return Math.min(5, Math.max(1, parseInt(localStorage.getItem(K), 10) || 1)); } catch { return 1; } };
  // 24-12-2026 (ella: «els reptes haurien de funcionar com els altres 3»): CADA MONEDA DE REPTES ÉS DEL NIVELL ON ERES quan la vas guanyar.
  // «quebiroc-reptes-nivell» = {id de la ronda/joc/repte: nivell}; les que encara no en tenen, s'apunten al nivell d'ara (a cada pàgina i abans de canviar de nivell).
  const reptesNiv = () => { let F = [], M = {}; try { F = JSON.parse(localStorage.getItem('quebiroc-reptes-fets')) || []; } catch {} try { M = JSON.parse(localStorage.getItem('quebiroc-reptes-nivell')) || {}; } catch {}
    let canvi = false; F.forEach(id => { if (!M[id]) { M[id] = n(); canvi = true; } }); if (canvi) try { localStorage.setItem('quebiroc-reptes-nivell', JSON.stringify(M)); } catch {} return M; };
  const posa = v => { reptesNiv(); try { QPUNTS.sec(0); } catch {} /* v524: apunta els temes fets al lloc d'ara abans de canviar */ try { localStorage.setItem(K, String(v)); localStorage.setItem('quebiroc-cel-punts', '{}'); localStorage.setItem('quebiroc-global', '1'); /* v554: en arribar a un paisatge, el que ja s'hi ha fet s'encén de cop */ } catch {} };
  try { reptesNiv(); } catch {}
  // VOCABULARI: números = posició a la llista VOC de vocabulari.html (= «grup» dels temes a tema.js), en l'ordre d'ella.
  // 22 El restaurant, 23 Tràmits, 24 L'habitatge, 25 Buscar feina: temes nous, encara «Aviat».
  const VOC = [[1, 2, 0, 3, 4],   /* v578 (30-12-2026, ella: «Jo posaria colors al 3»): Colors, la 3a carpeta (abans, l'última) */   /* 21 Salutacions i cortesia: tret (ella, 23-12-2026: és a Comunicació, no a Vocabulari) */ [7, 9, 5, 10, 22], [6, 11, 8, 23, 24], [13, 12, 20, 19, 16], [18, 17, 14, 15, 26]]   /* 26-12-2026 (ella, v480): Temps atmosfèric (16) passa del N5 al N4; Buscar feina (25) dins de La feina (13); 15 Paisatges (abans Natura), 26 Plantes */;
  // COMUNICACIÓ (lligada a Vocabulari). h = pàgina feta; sense h = «Aviat».
  const COM = [
    [{n: 'Salutacions', e: '👋', k: '#f08c2e', h: 'comunicacio-dialeg.html?t=sal', s: '3 diàlegs'}, {n: 'Presentació', e: '🙋', k: '#3d7bf0', h: 'comunicacio-presentacio.html', s: '2 textos'}, {n: 'Quin dia i quina hora és?', e: '🕒', k: '#e0a100', h: 'comunicacio-dialeg.html?t=hora', s: '2 diàlegs'}, {n: 'Al metge', e: '🩺', k: '#0f9aa6', h: 'comunicacio-dialeg.html?t=metge', s: '2 diàlegs'}],
    [{n: 'A la botiga', e: '🛒', k: '#2f9e5e', h: 'comunicacio-botiga.html', s: '3 diàlegs'}, {n: 'Comprar un bitllet de tren', e: '🚆', k: '#3d7bf0', h: 'comunicacio-dialeg.html?t=tren', s: '2 diàlegs'}, {n: 'A la botiga de roba', e: '👕', k: '#ef8a25', h: 'comunicacio-dialeg.html?t=roba', s: '2 diàlegs'}, {n: 'Convidar algú a casa', e: '🏠', k: '#8a5a2b', h: 'comunicacio-dialeg.html?t=convidar', s: '2 diàlegs'}, {n: 'Al restaurant', e: '🍽️', k: '#c2410c', h: 'comunicacio-restaurant.html', s: 'Diàleg i menú'}, {n: 'Restaurant: hi treballo', e: '🧑‍🍳', k: '#b07a00', h: 'comunicacio-dialeg.html?t=resttreb', s: '3 diàlegs'} /* v526 */],
    [{n: 'Parlar de la família', e: '👪', k: '#d9488f', h: 'comunicacio-dialeg.html?t=familia', s: '2 diàlegs'}, {n: 'Preguntar on és un lloc', e: '🗺️', k: '#2f9e5e', h: 'comunicacio-dialeg.html?t=lloc', s: '2 diàlegs'}, {n: "Agafar l'autobús", e: '🚌', k: '#e0a100', h: 'comunicacio-dialeg.html?t=bus', s: '2 diàlegs'}, {n: 'Demanar hora', e: '📅', k: '#3d7bf0', h: 'comunicacio-dialeg.html?t=hores', s: '2 diàlegs'}, {n: 'Llogar un pis', e: '🔑', k: '#8a5a2b', h: 'comunicacio-dialeg.html?t=pis', s: '2 diàlegs'}],
    [{n: 'La feina', e: '🧰', k: '#ef8a25', h: 'comunicacio-dialeg.html?t=feina', s: '2 diàlegs'}, {n: "L'entrevista de feina", e: '🤝', k: '#3d7bf0', h: 'comunicacio-dialeg.html?t=entrevista', s: '2 diàlegs'}, {n: "A l'escola dels fills", e: '🎒', k: '#2f9e5e', h: 'comunicacio-dialeg.html?t=escola', s: '2 diàlegs'}, {n: 'La rutina diària', e: '⏰', k: '#7a5cf0', h: 'comunicacio-dialeg.html?t=rutina', s: '2 diàlegs'}, {n: 'Descriure una persona', e: '🧑', k: '#c2410c', h: 'comunicacio-dialeg.html?t=persona', s: '2 diàlegs'}, {n: 'Parlar del temps', e: '🌦️', k: '#3d7bf0', h: 'comunicacio-dialeg.html?t=temps', s: '2 diàlegs'} /* v480: abans al N5 */],
    [{n: 'Aficions', e: '🎨', k: '#d9488f', h: 'comunicacio-aficions.html', s: '2 textos'}, {n: "A l'esplai o al gimnàs", e: '🏃', k: '#2f9e5e', h: 'comunicacio-dialeg.html?t=esplai', s: '2 diàlegs'}, {n: 'Al veterinari', e: '🐾', k: '#8a5a2b', h: 'comunicacio-dialeg.html?t=veterinari', s: '2 diàlegs'}, {n: 'Plans de cap de setmana', e: '🧺', k: '#ef8a25', h: 'comunicacio-dialeg.html?t=plans', s: '2 diàlegs'}]];
  // GRAMÀTICA (per temes, no lligada; ella, «per ara»). h = tema fet (t = id a tema.js); i = el que va a la coberta.
  const GRA = [
    [{n: "L'abecedari", i: 'Aa', k: '#1f9bd1', h: 'colors-apren.html?t=ab', t: 'ab'}, {n: 'Les vocals', i: 'a e', k: '#e0503a'}, {n: 'Les consonants', i: 'b d', k: '#ef8a25'}, {n: 'Lletres especials', i: 'ç ny', k: '#2f9e5e'}, {n: "L'apòstrof", i: "l'", k: '#7a5cf0'}],
    [{n: 'El, la, un, una', i: 'el', k: '#1f9bd1'}, {n: 'Masculí i femení', i: 'o a', k: '#d9488f'}, {n: 'Singular i plural', i: '1 2', k: '#2f9e5e'}, {n: 'Aquest i aquell', i: '👉', k: '#ef8a25'}, {n: 'Meu, teu, seu', i: 'meu', k: '#7a5cf0'}],
    [{n: 'Ser i estar', i: 'soc', k: '#1f9bd1'}, {n: 'El present (regulars)', i: 'parlo', k: '#2f9e5e'}, {n: 'El present (irregulars)', i: 'vaig', k: '#ef8a25'}, {n: 'El passat', i: 'ahir', k: '#7a5cf0'}, {n: 'El futur i el condicional', i: 'demà', k: '#0f9aa6'}],
    [{n: 'Les preguntes', i: '?', k: '#1f9bd1'}, {n: 'Paraules de lloc', i: '📍', k: '#2f9e5e'}, {n: 'Sempre, mai, sovint', i: '🔁', k: '#ef8a25'}, {n: 'I, però, perquè', i: 'i', k: '#7a5cf0'}, {n: 'Comparar', i: '⚖️', k: '#0f9aa6'}],
    [{n: 'Verbs amb -se', i: '-se', k: '#1f9bd1'}, {n: "M'agrada, m'agraden", i: '❤️', k: '#d9488f'}, {n: 'Haver de i caldre', i: 'cal', k: '#2f9e5e'}, {n: 'Els pronoms febles', i: 'en', k: '#ef8a25'}, {n: 'Accentuació', i: 'à é', k: '#7a5cf0', h: 'gramatica.html#acc', ts: ['sil', 'agu', 'dia', 'die']}]];   // 23-12-2026 (ella): «Els accents» → carpeta ACCENTUACIÓ amb 4 temes
  // la carpeta ACCENTUACIÓ (gramatica.html#acc): t = id a tema.js; sense h = «Aviat»
  const ACC = [{n: 'Separació de síl·labes', i: 'ca-sa', k: '#1f9bd1', h: 'gram-tema.html?t=sil', t: 'sil'}, {n: 'Agudes, planes i esdrúixoles', i: 'à', k: '#2f9e5e', h: 'gram-tema.html?t=agu', t: 'agu'}, {n: 'Els diacrítics', i: 'té', k: '#ef8a25', h: 'gram-tema.html?t=dia', t: 'dia'}, {n: 'La dièresi', i: 'ü ï', k: '#7a5cf0', h: 'gram-tema.html?t=die', t: 'die'}];
  // nivell d'un tema de tema.js (0 = sense nivell, compta sempre)
  const deTema = id => { const T = (typeof TEMES !== 'undefined') && TEMES[id]; if (!T) return 0;
    if ((T.sec || 'Vocabulari') === 'Gramàtica') { for (let i = 0; i < 5; i++) if (GRA[i].some(g => g.t === id || (g.t && id.startsWith(g.t)) || (g.ts && g.ts.includes(id)))) return i + 1; return 1; }
    if (T.sec && T.sec !== 'Vocabulari') return 0;
    const g = parseInt(String(T.grup).split('-')[0], 10); for (let i = 0; i < 5; i++) if (VOC[i].includes(g)) return i + 1; return 0; };
  const deVoc = i => { for (let k = 0; k < 5; k++) if (VOC[k].includes(i)) return k + 1; return 0; };
  // 27-12-2026 (ella, v524, PROVA: «Tot obert»; una persona que ho prova només vol, p. ex., el tema del restaurant): cap tema tancat. Per tornar als cadenats: TOT_OBERT = false
  const TOT_OBERT = false, GRISOS = [2, 3, 4, 5], tria = v => { try { if (v) localStorage.setItem('quebiroc-tria', v); return localStorage.getItem('quebiroc-tria') === 'B' ? 'B' : 'A'; } catch { return 'A'; } } /* v542 (ella): «Com vols aprendre?» A = el camí (per defecte), B = triar el tema: totes les zones obertes */,
    obert = lv => TOT_OBERT || tria() === 'B' || lv <= n() || !GRISOS.includes(lv);   // 27-12-2026 (ella, v529: «torna a fer grisos els nivells de 2 a 4»): grisos amb 🔒 fins que hi arribes; v530: «la 5 també grisa»
  // 27-12-2026 (ella, v524): NOMS DE LLOC en lloc de «Nivell N» («nivell» fa pensar que l'1 és més fàcil que el 5, i no és veritat). a = nom partit en dues ratlles; c = curt; cap = «Cap al…». El 1r, triat per ella (A)
  const LLOCS = [{a: ['La clariana', 'del bosc'], c: 'La clariana', cap: 'Cap a la clariana del bosc'}, {a: ['El roure', 'de la Queralt'], c: 'El roure', cap: 'Cap al roure de la Queralt'}, {a: ['La cova', 'del Roc'], c: 'La cova', cap: 'Cap a la cova del Roc'}, {a: ['El cim', 'del Biel'], c: 'El cim', cap: 'Cap al cim del Biel'}, {a: ['La cabana', 'd’en Pau'], c: 'La cabana', cap: 'Cap a la cabana d’en Pau'}];
  // EL RACÓ (28-12-2026, ella, «A1 Cc», v545; fins a la v545 es deia «el prestatge»): el món dels temes (B, «Triar el tema»). Les mateixes activitats, sense premis ni noms de lloc: cercle gris → tic verd, «Zona 1»… Un sol lloc on mirar-ho: `NIV.pres`, `NIV.CERCLE`, `NIV.TIC` i la classe `pres` a <html>
  const pres = tria() === 'B', CERCLE = '<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="39" fill="#eceeec" stroke="#fff" stroke-width="7"/><circle cx="50" cy="50" r="43" fill="none" stroke="#9aa39a" stroke-width="4"/></svg>', TIC = '<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="42" fill="#2f9e5e" stroke="#fff" stroke-width="5"/><path d="M30 52l14 14 28-31" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/></svg>'; if (pres) { document.documentElement.classList.add('pres'); try { localStorage.setItem('quebiroc-global', '1'); } catch {}   /* v554 (ella, «Viatge global Cc»): en tornar al bosc, tots els premis nous volen alhora (paisatge.html) */
    /* v546 (ella, «El racó Cc»): FINALS SOBRIS a Com, Gra i Rep, com a Voc: número, frase i tic verd; sense personatge ni bombolla; v550 (ella): el 9 i el 10, amb or, pluja i música, com al bosc (els de Voc, a colors-joc.html) */
    const st = document.createElement('style'); st.textContent = `.pres #fi .q,.pres #fi .pau,.pres .end .fox{display:none!important}.pres #fi #nota,.pres .end .big{order:-1}
.pres #fi #nota:not(.oro),.pres #fi #frase:not(.oro),.pres .end .big:not(.or),.pres .end .bub:not(.or),.pres .fin .nota:not(.or),.pres .fin .msg{color:#2b4a5a!important}.pres .end .bub{background:none!important;box-shadow:none!important}
.pres #fi .coin:not([hidden]),.pres #fi .pm,.pres .end .flor,.pres .fin .coin{display:block!important;width:76px!important;height:76px!important;margin:4px auto 8px!important;filter:none!important}.pres #fi .coin svg,.pres #fi .pm svg,.pres .end .flor svg,.pres .fin .coin svg{width:76px!important;height:76px!important;display:block}`; document.head.appendChild(st); }
  /* v552 (ella: «durant mig segon es veu una altra cosa»): la 1a vegada que s'obre un apartat, la pàgina ja neix del color de la guia (classe `guia1`); tabbar.js la treu quan la diapositiva ja es veu */
  { const m = location.pathname.match(/(vocabulari|comunicacio|gramatica|reptes)\.html$/); let nova = false; try { nova = !!m && !location.search && !localStorage.getItem('quebiroc-guia-' + {vocabulari: 'voc', comunicacio: 'com', gramatica: 'gram', reptes: 'rep'}[m[1]]); } catch {}
    if (nova) { const st = document.createElement('style'); st.textContent = 'html.guia1,html.guia1 body{background:#0e2a21!important}html.guia1 body>*:not(.qg){visibility:hidden!important}html.guia1 body>*:not(.qg) *{visibility:hidden!important}'; document.head.appendChild(st);
      document.documentElement.classList.add('guia1'); setTimeout(() => document.documentElement.classList.remove('guia1'), 6000); } }
  const nom = lv => LLOCS[lv - 1].a.join(' '), nomBr = lv => LLOCS[lv - 1].a.join(' <br>'), nomCurt = lv => LLOCS[lv - 1].c;
  // CAPÇALERA DE NIVELL a les llistes dels apartats (mateix aspecte a tot arreu)
  const css = `.nivh{display:flex;align-items:center;gap:10px;margin:26px 0 14px;font:800 22px/1.1 Quicksand,system-ui,sans-serif;color:#5a3a12}
.nivh:first-child{margin-top:0}.nivh b{display:grid;place-items:center;min-width:42px;height:42px;padding:0 8px;border-radius:21px;background:linear-gradient(160deg,#ffcf5a,#e8900c);color:#fff;font-size:22px;box-shadow:0 3px 0 #b86a00;text-shadow:0 1px 0 rgba(0,0,0,.25)}
.nivh::after{content:"";flex:1;height:4px;border-radius:2px;background:linear-gradient(90deg,#e8b04a,transparent)}
.nivh.tancat{color:#7a7f7c}.nivh.tancat b{background:#a9b0ad;box-shadow:0 3px 0 #7f8784}
.nivh .cad{font-size:22px}
.niv-tancat{filter:grayscale(1);opacity:.5;pointer-events:auto;cursor:default}
.niv-tancat *{pointer-events:none}
.niv-pany{position:absolute;right:8px;bottom:8px;font-size:22px;line-height:1;z-index:4;filter:none}
@keyframes nivtr{0%,100%{transform:translateX(0)}20%{transform:translateX(-7px)}40%{transform:translateX(7px)}60%{transform:translateX(-5px)}80%{transform:translateX(5px)}}
.niv-tr{animation:nivtr .45s}
.niv-cer{position:fixed;inset:0;z-index:99998;background:radial-gradient(circle at 50% 38%,rgba(255,214,90,.35),rgba(8,20,14,.88) 60%);display:grid;place-items:center;padding:16px;animation:ncf .6s ease-out}
@keyframes ncf{from{opacity:0}}.nc-in{display:grid;justify-items:center;gap:16px;text-align:center;font:800 20px/1.2 Quicksand,system-ui,sans-serif;color:#fff6dc}
.nc-med{position:relative;width:150px;height:150px;border-radius:50%;display:grid;place-items:center;background:radial-gradient(circle at 35% 30%,#fff3b0,#f2b705 55%,#c97b00);box-shadow:0 0 50px 12px rgba(255,214,90,.8),inset 0 -6px 0 rgba(0,0,0,.15);animation:ncm 1s cubic-bezier(.2,1.6,.4,1)}
@keyframes ncm{from{transform:scale(.2) rotate(-30deg)}}.nc-med b{font-size:76px;color:#5a3400;text-shadow:0 2px 0 rgba(255,255,255,.6)}
.nc-med i{position:absolute;right:-4px;bottom:4px;width:52px;height:52px;border-radius:50%;background:#2f9e44;border:4px solid #fff6dc;display:grid;place-items:center;font-style:normal;font-size:30px;color:#fff}
.nc-t{font-size:34px}.nc-f{font-size:44px;color:#ffd84a;text-shadow:0 0 18px rgba(255,214,90,.8),0 3px 0 #7a4a00;animation:ncm 1s cubic-bezier(.2,1.6,.4,1)}   /* 23-12-2026 (ella): «Felicitats!» */.nc-ic{display:flex;gap:18px}.nc-ic span{display:flex;align-items:center;gap:5px;font-size:24px}.nc-ic i{width:34px;height:34px;display:block}.nc-ic svg{width:100%;height:100%;display:block}
.nc-go{font:800 22px/1 Quicksand,system-ui,sans-serif;padding:18px 26px;border:0;border-radius:18px;background:#2f9e44;color:#fff;box-shadow:0 4px 0 #1f6a36;animation:ncb 1.6s ease-in-out 1.2s infinite}
@keyframes ncb{50%{transform:scale(1.06)}}
.niv-dlg{position:fixed;inset:0;z-index:99999;background:rgba(10,20,15,.6);display:grid;place-items:center;padding:16px}
.niv-dlg>div{background:#fffaf0;border-radius:22px;padding:20px 18px;width:min(330px,100%);display:grid;gap:14px;font:700 19px/1.3 Quicksand,system-ui,sans-serif;color:#3b2a12;box-shadow:0 10px 30px rgba(0,0,0,.35)}
.niv-dlg input{font:700 22px/1 Quicksand,system-ui,sans-serif;padding:12px 14px;border-radius:14px;border:3px solid #e8b04a;width:100%}
.niv-dlg .bts{display:grid;grid-template-columns:repeat(5,1fr);gap:8px}
.niv-dlg button{font:800 22px/1 Quicksand,system-ui,sans-serif;min-height:52px;border-radius:14px;border:0;background:#e8900c;color:#fff;box-shadow:0 3px 0 #b86a00}
.niv-dlg button.ara{background:#2f9e44;box-shadow:0 3px 0 #1f6a36}
.niv-dlg button.no{background:#c9cdd1;color:#333;box-shadow:0 3px 0 #9aa}`;
  // 23-12-2026 (ella: b): a Vocabulari, Comunicació i Gramàtica, el TÍTOL i la FILA DE PREMIS es queden FIXOS a dalt
  // 23-12-2026 (ella: «quan tiro amunt o avall, la barra de baix salta»): a Android, quan es mou la PÀGINA, la barra de Chrome s'amaga o surt i la barra de baix salta.
  // Solució: a Vocabulari, Comunicació i Gramàtica la pàgina no es mou; es mou el COS de dins (body), i la barra de Chrome es queda quieta.
  { const S = window.scrollTo.bind(window), dins = () => document.body && /^(voc|com|gram)$/.test(document.body.dataset.tab || '');
    window.scrollTo = (...a) => dins() ? document.body.scrollTo(...a) : S(...a); }
  { const st = document.createElement('style'); st.textContent = 'html:has(>body[data-tab="voc"]),html:has(>body[data-tab="com"]),html:has(>body[data-tab="gram"]){height:100%;overflow:hidden}body[data-tab="voc"],body[data-tab="com"],body[data-tab="gram"]{height:100%;min-height:0!important;overflow-y:auto;overscroll-behavior-y:contain;-webkit-overflow-scrolling:touch}' + 'body[data-tab="voc"]>header,body[data-tab="com"]>header,body[data-tab="gram"]>header{position:sticky;top:0;z-index:30}body[data-tab="voc"] .qbtn,body[data-tab="com"] .qbtn,body[data-tab="gram"] .qbtn{position:fixed;z-index:31}'
    /* 23-12-2026 (ella: b): els 5 temes d'un nivell CABEN EN UNA PANTALLA (360x640) a Vocabulari, Comunicació i Gramàtica */
    + 'body.toplevel[data-tab="voc"] #topics{row-gap:6px!important;padding-top:6px!important}body.toplevel[data-tab="voc"] #topics .folder.grp{min-height:var(--ih,56px)!important;padding:4px 14px 4px 18px!important;margin-top:2px!important}body.toplevel[data-tab="voc"] #topics .folder strong{font-size:21px!important}body.toplevel[data-tab="voc"] #topics .folder.grp .gst i{width:22px!important;height:22px!important}body.toplevel[data-tab="voc"] #topics .nivh{margin:16px 0 0!important}body.toplevel[data-tab="voc"] #topics .nivh:first-child{margin-top:0!important}body.toplevel[data-tab="voc"] .folder .av2{margin-top:2px;font-size:15px}'
    + '#nivs .bubs{grid-template-columns:1fr;gap:9px}#nivs .bub{grid-template-columns:48px minmax(0,1fr);column-gap:12px;row-gap:2px;align-items:center;justify-items:start;text-align:left;min-height:var(--ih,54px);padding:4px 12px;border-radius:18px}#nivs .bub::after{bottom:-10px;width:16px;height:16px}#nivs .bub .em{grid-row:1/3;width:42px;height:42px;font-size:26px}#nivs .bub h2{grid-column:2;font-size:19px;line-height:1.1}#nivs .bub .sn{grid-column:2;font-size:15px;padding:1px 8px;line-height:1.2}'
    + '#nivs .nbs{gap:7px}#nivs .nb{min-height:var(--ih,60px);grid-template-columns:64px minmax(0,1fr)}#nivs .nb .pg{padding:6px 12px 6px 22px;gap:4px;background-size:auto}#nivs .nb .pg::before{left:78px}#nivs .nb h2{font-size:20px}#nivs .nb .soon2{font-size:15px;padding:2px 10px}#nivs .nb .ic{font-size:24px}#nivs .nb .gpd{width:40px!important;height:30px!important;top:-10px}body[data-tab="com"] main,body[data-tab="gram"] main{padding-top:14px}#nivs .nivh{margin:16px 0 8px}#nivs .nivh:first-child{margin-top:0}'; document.head.appendChild(st); }
  let cssPosat = false; const posaCss = () => { if (cssPosat) return; cssPosat = true; const s = document.createElement('style'); s.textContent = css; document.head.appendChild(s); };
  const cap = lv => { posaCss(); if (pres) return `<h2 class="nivh" data-niv="${lv}">Zona ${lv}</h2>`; return `<h2 class="nivh${obert(lv) ? '' : ' tancat'}" data-niv="${lv}"><b>${lv}</b>${nom(lv)}${obert(lv) ? '' : ' <span class="cad" aria-label="tancat">🔒</span>'}</h2>`; };
  // un element d'un nivell tancat: gris, cadenat i, si es toca, tremola
  const tanca = el => { posaCss(); el.classList.add('niv-tancat'); el.setAttribute('aria-disabled', 'true'); if (el.tagName === 'A') { el.dataset.href = el.getAttribute('href') || ''; el.removeAttribute('href'); }
    if (getComputedStyle(el).position === 'static') el.style.position = 'relative';
    /* el cadenat de cada carpeta tapava els estels: només el porta el títol del nivell */
    el.addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); el.classList.remove('niv-tr'); void el.offsetWidth; el.classList.add('niv-tr'); }, true); };
  // finestra de la contrasenya (per a ella, per provar els nivells)
  const canvi = () => { posaCss(); const d = document.createElement('div'); d.className = 'niv-dlg';
    d.innerHTML = `<div><label for="nivpw">Contrasenya</label><input id="nivpw" type="password" autocomplete="off" autocapitalize="none"><div class="bts"><button type="button" class="no" data-x>✕</button><span></span><span></span><span></span><button type="button" data-ok>✓</button></div></div>`;
    document.body.appendChild(d); const inp = d.querySelector('input');
    const tria = () => { d.firstElementChild.innerHTML = `<span>Tria el lloc:</span><div class="bts">${[1, 2, 3, 4, 5].map(k => `<button type="button" data-n="${k}"${k === n() ? ' class="ara"' : ''}>${k}</button>`).join('')}</div><div class="bts"><button type="button" data-final style="grid-column:1/-1;width:auto;padding:0 18px">Final</button><button type="button" class="no" data-x style="grid-column:1/-1">✕</button></div>`; };
    const prova = () => { if (inp.value.trim().toLowerCase() === CLAU) tria(); else { inp.value = ''; inp.classList.remove('niv-tr'); void inp.offsetWidth; inp.classList.add('niv-tr'); } };
    inp.addEventListener('keydown', e => { if (e.key === 'Enter') prova(); });
    tria();   // 23-12-2026 (ella): SENSE CONTRASENYA («escriure-la se'm fa pesat; 5 tocs a Nivell 1 és suficient»): els 5 tocs obren directament els botons 1-5
    d.addEventListener('click', e => { const b = e.target.closest('button'); if (!b && e.target !== d) return; if (e.target === d || b.hasAttribute('data-x')) return d.remove(); if (b.hasAttribute('data-final')) { d.remove(); return viatge(6, () => {}); }   /* v571: de prova, el final */
      if (b.hasAttribute('data-ok')) return prova(); if (b.dataset.n) { const lv = +b.dataset.n, d0 = n() !== lv; posa(lv); d.remove(); if (d0) viatge(lv, () => location.reload()); else location.reload(); }   /* v564: de prova, també es veu el vídeo */ }); };
  // 5 tocs seguits en un element → contrasenya
  const secret = el => { if (!el) return; let c = 0, t = 0; el.addEventListener('click', () => { const a = Date.now(); c = a - t < 1500 ? c + 1 : 1; t = a; if (c >= 5) { c = 0; canvi(); } }); };
  // PASSAR DE NIVELL (ella, 23-12-2026, «Sí cc»): amb 10 + 10 + 10 (Vocabulari, Comunicació i Gramàtica del nivell on ets), a casa surt la CERIMÒNIA
  // i un botó per pujar al nivell següent. Reptes no hi compta. (Avui ningú no hi pot arribar: Comunicació encara no dona punts.)
  // 24-12-2026 (ella, camí del mig): també REPTES compta: 10 + 10 + 10 + 10 (omple casa i passes)
  // v571 (ella, 29-12-2026, «3 Cc»): EL FINAL. Amb la cabana plena, «Felicitats!» i el vídeo del final (cami-final.mp4), una sola vegada; després es torna a veure al TOTAL d'«El meu progrés»
  const finalVist = () => { try { return !!localStorage.getItem('quebiroc-final-vist'); } catch { return true; } };
  const potPassar = () => { if (pres || (n() >= 5 && finalVist()) || typeof QPUNTS === 'undefined') return false; const P = QPUNTS.sec(n()); return ['Vocabulari', 'Comunicació', 'Gramàtica', 'Reptes'].every(k => (P[k] || 0) >= 1000); };
  const IC = ['<svg viewBox="0 0 100 100"><path d="M50 7L62 37L94 39L69 59L77 91L50 73L23 91L31 59L6 39L38 37Z" fill="#ffd84a" stroke="#7a4a00" stroke-width="5" stroke-linejoin="round"/></svg>',
    '<svg viewBox="-17 -17 34 34">' + [0, 1, 2, 3, 4, 5].map(i => `<ellipse cy="-7.4" rx="4.6" ry="7.4" transform="rotate(${i * 60})" fill="#b48be3" stroke="#7b55b8" stroke-width=".8"/>`).join('') + '<circle r="3.9" fill="#f6f2ff"/></svg>',
    '<svg viewBox="-20 -20 40 40"><ellipse rx="17" ry="11" fill="#4f93d6" stroke="#0f2f52" stroke-width="1.5"/><ellipse cx="-6" cy="-4" rx="6" ry="3" fill="#fff" opacity=".7"/></svg>',
    '<svg viewBox="-10 -16 20 31"><path d="M-7 -2c0 9 3 14 7 16 4-2 7-7 7-16z" fill="#d9963f" stroke="#7a4f1c" stroke-width="1.4"/><path d="M-9 -2c0-6 4-9 9-9s9 3 9 9z" fill="#7a5230"/><path d="M0 -11v-4" stroke="#5a3818" stroke-width="2" stroke-linecap="round"/></svg>'];   /* + la gla (Reptes) */
  // v564 (ella): el VÍDEO DEL CAMÍ de cada lloc, abans d'arribar-hi. Per ara, el del roure (2); quan n'hi hagi més, afegir-los aquí
  const VIDS = {2: {src: 'cami-roure.mp4', fi: 28.6, nav: true}, 3: {src: 'cami-cova.mp4', fi: 32.4, nav: true}, 4: {src: 'cami-cim.mp4', fi: 34.9, nav: true}, 5: {src: 'cami-cabana.mp4', fi: 36.5, nav: true}, 6: {src: 'cami-final.mp4', fi: 999, w: 390, h: 844, queda: true, vull: true, img: 'cami-final.jpg'}}, viatge = (lv, fi) => { if (window.CAMIV && VIDS[lv]) CAMIV.posa(fi, VIDS[lv]); else fi(); };
  const cerimonia = (prova) => { posaCss(); const k = n(), E = typeof ESP !== 'undefined' ? ESP : null, d = document.createElement('div'); d.className = 'niv-cer';
    d.innerHTML = `<div class="nc-in"><div class="nc-f">Felicitats!</div><div class="nc-med"><b>${k}</b><i>✓</i></div><div class="nc-t">${nomBr(k)}</div><div class="nc-ic">${IC.map(x => `<span><i>${x}</i>10</span>`).join('')}</div>
      <button type="button" class="nc-go">${k < 5 ? `${LLOCS[k].cap} ➜` : 'Mira el cel ➜'}</button></div>`;
    document.body.appendChild(d); if (VIDS[k + 1]) try { CAMIV.carrega(VIDS[k + 1].src); } catch {}
    try { E && E.estel && E.estel(); } catch {}
    const med = d.querySelector('.nc-med'); [300, 900, 1500, 2300].forEach(t => setTimeout(() => { try { E && E.burst(E.centre(med), {n: 40, r: 140}); } catch {} }, t));
    d.querySelector('.nc-go').onclick = () => { if (prova) return d.remove(); if (k >= 5) { try { localStorage.setItem('quebiroc-final-vist', '1'); } catch {} viatge(6, () => {}); return setTimeout(() => d.remove(), 900); } posa(k + 1); d.querySelector('.nc-in').animate([{opacity: 1, transform: 'scale(1)'}, {opacity: 0, transform: 'scale(1.15)'}], {duration: 500, fill: 'forwards'}); setTimeout(() => viatge(k + 1, () => { location.href = 'paisatge.html'; }), 520); }; };
  // 23-12-2026 (ella, «l'exemple per a tots»): en obrir un apartat, la pantalla comença al NIVELL ON ETS; per repassar els d'abans, es tira enrere (amunt)
  // 23-12-2026 (ella, 14:03): a cada apartat NOMÉS ES VEU EL NIVELL ON ETS (títol + els seus 5 temes); ni els anteriors ni els següents (més espai)
  const nomesAquest = false,   /* v432 només el nivell on ets; v433 (ella, 14:06): tots, però cada nivell ocupa una PANTALLA SENCERA: es veu només el teu; tirant enrere, els d'abans (en color); endavant, els següents (grisos) */ mostra = lv => !nomesAquest || lv === n();
  const vesAlNivell = box => { if (!box || box.querySelectorAll('.nivh').length < 2) return; const h = box.querySelector(`[data-niv="${n()}"]`); if (!h) return;
    const hd = document.querySelector('body > header'), hh = () => hd ? hd.getBoundingClientRect().height : 0;
    // cada nivell, una pantalla: espai abans de cada títol perquè el nivell de sota no es vegi fins que es tira endavant
    const alt = innerHeight - hh() - 12 - (pres ? 74 : 100), HS = [...box.querySelectorAll('.nivh')];
    // 23-12-2026 (ella: «les barres encara podrien ser més amples, hi ha espai»): els 5 temes s'eixamplen fins a omplir la pantalla del mòbil (entre 56 i 110 px)
    document.body.style.setProperty('--ih', Math.max(56, Math.min(110, Math.floor((alt - 64 - 5 * 13) / 5))) + 'px'); void box.offsetHeight;
    for (let i = 1; i < HS.length; i++) { const d = HS[i].getBoundingClientRect().top - HS[i - 1].getBoundingClientRect().top; if (d < alt) HS[i].style.setProperty('margin-top', (parseFloat(getComputedStyle(HS[i]).marginTop) || 0) + alt - d + 'px', 'important'); }
    if (n() < 2) return;
    const go = () => scrollTo(0, Math.max(0, h.getBoundingClientRect().top + (document.body.scrollTop || scrollY) - hh() - 12));
    const sobra = innerHeight - hh() - 12 - (box.getBoundingClientRect().bottom - h.getBoundingClientRect().top); if (sobra > 0) box.style.paddingBottom = (parseFloat(getComputedStyle(box).paddingBottom) || 0) + sobra + 'px';   // l'últim nivell també ha de poder pujar fins a dalt
    try { history.scrollRestoration = 'manual'; } catch {} go(); };   /* 23-12-2026 (ella: «la barra de sota fa un salt estrany»): un sol salt, de seguida (abans 3 salts: ara, al cap d'un instant i als 150 ms) i el navegador ja no hi torna a posar la pàgina on era */
  return {tria, pres, CERCLE, TIC, nom, nomBr, nomCurt, reptesNiv, ACC, n, posa, vesAlNivell, mostra, potPassar, cerimonia, VIDS, VOC, COM, GRA, deTema, deVoc, obert, cap, tanca, canvi, secret};
})();

/* ★ QREP: LES MARQUES DE REPTES (v536; 28-12-2026, ella: «quadrats a tot arreu… Els deu primers jocs, glans, cap a l'arbre de casa. Els següents, moneda. Quan estàs a zona dos no perds res… els deu primers que facis, encara que repeteixis… A cada zona igual, tot s'acumula. Cc»)
   Una UNITAT = un quadrat: «carpeta:ronda:nivell» · «vent:vent:nivell» · «abc:abc:nivell:tros» · «dia:repte:nivell».
   En acabar-la: si en aquesta ZONA encara no hi ha 10 glans i aquesta unitat encara no n'hi ha donat cap → GLA; si no → MONEDA. (Cada quadrat, com a molt una gla per zona.)
   Glans: `quebiroc-reptes-fets` (id de la unitat; a partir de la 2a zona, «id@zona») + `quebiroc-reptes-nivell`. Monedes: `quebiroc-reptes-mes` {'<unitat>|<zona>': n}. */
window.QREP = (() => {
  const RF = 'quebiroc-reptes-fets', RN = 'quebiroc-reptes-nivell', RM = 'quebiroc-reptes-mes', ll = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d; } catch { return d; } }, put = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
  /* noms d'abans de la v536 → unitat */
  (() => { const F = ll(RF, []), N = ll(RN, {}), M = ll(RM, {}); let c = false;
    F.forEach((f, i) => { if (/^dia:[^:@]+$/.test(f)) { const u = f + ':0'; F[i] = u; if (N[f]) { N[u] = N[f]; delete N[f]; } c = true; } });
    Object.keys(M).forEach(k => { const [id, z] = k.split('|'), p = id.split(':'); if (p.length !== 2) return; let u;
      if (['vent', 'sis', 'temes', 'volen', 'siluetes', 'ones'].includes(p[0])) u = `${p[0]}:${p[0]}:${p[1]}`; else if (p[0] === 'abc') u = `abc:abc:${p[1]}:0`; else if (p[0] === 'dia') u = id + ':0'; else { const f = F.find(x => x.startsWith(id + ':')); u = id + ':' + (f ? f.split('@')[0].split(':')[2] : 0); }
      const q = u + '|' + (z || 1); M[q] = (M[q] || 0) + M[k]; delete M[k]; c = true; });
    if (c) { put(RF, F); put(RN, N); put(RM, M); } })();
  const glans = u => ll(RF, []).filter(f => f === u || f.startsWith(u + '@')).length;
  const mons = u => { const M = ll(RM, {}); return Object.keys(M).reduce((a, k) => a + (k.split('|')[0] === u ? M[k] : 0), 0); };
  const feta = u => glans(u) + mons(u) > 0;
  const zona = () => { const z = NIV.n(), N = NIV.reptesNiv(); return ll(RF, []).filter(f => (N[f] || 1) === z); };
  const teGla = u => zona().some(f => f === u || f.startsWith(u + '@')), plena = () => zona().length >= 10;
  const acaba = u => { const z = NIV.n(); if (!plena() && !teGla(u)) { const F = ll(RF, []), id = F.includes(u) ? u + '@' + z : u; F.push(id); put(RF, F); const N = ll(RN, {}); N[id] = z; put(RN, N); return {gla: true}; }
    const M = ll(RM, {}), k = u + '|' + z; M[k] = (M[k] || 0) + 1; put(RM, M); return {gla: false, n: mons(u)}; };
  const RODO = '<svg viewBox="0 0 100 100" aria-hidden="true"><rect x="11" y="11" width="78" height="78" rx="25" fill="#e4e7e3" stroke="#fff" stroke-width="7"/><rect x="7" y="7" width="86" height="86" rx="29" fill="none" stroke="#8f9a8c" stroke-width="3"/></svg>';
  const RODA = NIV.pres ? NIV.CERCLE : RODO; const st = document.createElement('style'); st.textContent = (NIV.pres ? '.qmk b{display:none!important}.pres .nivh{font-size:25px}.pres body.toplevel[data-tab="voc"] #topics{padding-top:0!important}.pres body.toplevel[data-tab="voc"] #topics .nivh{margin-bottom:14px!important}' : '') + '.qmk{display:inline-flex;align-items:center;gap:4px;line-height:1;flex:none}.qmk svg{width:var(--qs,32px)!important;height:var(--qs,32px)!important;display:block;flex:none;animation:none!important}.qmk b{font:800 calc(var(--qs,32px)*.62)/1 Quicksand,sans-serif!important;color:#6b3f1a!important;margin:0 2px 0 -1px}'; document.head.appendChild(st);
  /* marca sencera: quadrat, o gla i moneda amb el número (si n'hi ha més d'una) */
  const marca = u => { const g = glans(u), m = mons(u), n = x => x > 1 ? `<b>${x}</b>` : ''; return `<span class="qmk" role="img" aria-label="${g || m ? [g && g + (g > 1 ? ' glans' : ' gla'), m && m + (m > 1 ? ' monedes' : ' moneda')].filter(Boolean).join(' i ') : 'per fer'}">${g || m ? (g ? ESP.GLA + n(g) : '') + (m && !(NIV.pres && g) ? ESP.COIN + n(m) : '') : RODA}</span>`; };
  /* marca petita: un sol dibuix per unitat (gla, moneda o quadrat) */
  const mini = us => `<span class="qmk" role="img" aria-label="${us.filter(feta).length} de ${us.length} fets">${us.map(u => glans(u) ? ESP.GLA : mons(u) ? ESP.COIN : RODA).join('')}</span>`;
  /* una carpeta: un sol dibuix per a totes les seves unitats («prefixos», p. ex. «animals:») */
  const grup = ps => { const F = ll(RF, []), M = Object.keys(ll(RM, {})), hi = L => L.some(x => ps.some(p => x.startsWith(p))); return `<span class="qmk" aria-hidden="true">${hi(F) ? ESP.GLA : hi(M) ? ESP.COIN : RODA}</span>`; };
  const ronda = p => ll(RF, []).some(x => x.startsWith(p)) || Object.keys(ll(RM, {})).some(x => x.startsWith(p));
  return {acaba, glans, mons, feta, teGla, plena, marca, mini, grup, ronda, RODO: RODA};
})();
