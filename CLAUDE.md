# El Bosc de Quebiroc

App web pensada per al mòbil per aprendre català, sobretot per a persones nouvingudes adultes.
La fa una mestra jubilada: parla-li en català i de tu.

## On és
- Web publicada: https://falgars.github.io/elboscdequebiroc/ (GitHub Pages, workflow `.github/workflows/pages.yml`).
- La branca `main` és el que es publica. Si el workflow falla per un error temporal de GitHub, torna'l a llançar
  (`gh workflow run pages.yml --ref main`).
- Branca `formes-pendent`: esborrany de Formes (carpeta `pendent/formes/`), NO publicat; falta decidir la llista.
- Cada canvi publicat: puja la versió de la memòria cau a `sw.js` (`quebiroc-vN`).

## Com treballem
- PRINCIPI: l'app ha de ser positiva i donar autonomia i autoconfiança. L'esforç sempre té premi (compta l'actitud de voler-ho fer bé);
  la competició és només amb un mateix (rècords, «Has millorat…»). Mai rànquings contra altres ni missatges que desanimin.
- TO: són ADULTS. Missatges sincers, càlids i sobris; mai elogis exagerats ni infantils («Increïble!», «Ets un crac!») per coses senzilles:
  que no sembli que ens en riem. Frases tipus «Molt ben fet», «Bona feina! Cada partida t’ajuda a aprendre».
- Abans de publicar, ensenya captures a mida de mòbil (390 px). Publica només quan digui «Publica».
- Ara ens centrem NOMÉS en Colors, que serà el model per a la resta de temes. No toquis cap altre tema sense que t'ho demani.
- Vol crítiques constructives, no afalacs. Les aportacions són benvingudes.
- Objectiu: que enganxi, dinàmica, estructurada i clara. Títols clars i motivadors que evoquin l'aventura, el bosc, els arbres, les estrelles.
- Cada joc ha de tenir un nom únic a tota la web. Criteri científic (p. ex. a Formes).
- Tot ha de funcionar bé al mòbil (prova 360 i 390 px d'ample).

## Estructura actual
- Barra de baix (`tabbar.js`): Presentació (buida), Vocabulari, Comunicació, Gramàtica, Professional (aquestes tres diuen «Aviat»).
- Vocabulari (`vocabulari.html`) → Colors (`#colors`): carpetes Aprèn i Jocs, «La teva missió», el roure i barra de progrés.
  - Missió + roure (`colors-missio.js`, objecte `MISSIO`): 1 parada del sender acabada + 1 joc acabat (qualsevol, també els de dos; acabar un joc havent intentat respondre ja dona 1 ★, les equivocacions s'accepten) = un tros del roure
    (5 trossos: arrels, tronc, capçada, glans, esquirol). SENSE límit per dia (ho vol així). El dibuix és provisional:
    ella farà la imatge amb Gemini (li he suggerit ~10 parts). Premi global: un paisatge per apartat (Vocabulari, Gramàtica…),
    cada tema il·lumina una zona (Colors = el roure).
  - Estrella de «fet»: cada parada d'Aprèn i cada joc té una ★ grisa a la cantonada que s'encén en acabar (bé o malament)
    i es queda encesa (`quebiroc-colors-sender`, `quebiroc-colors-fets`). DECIDIT: ESTRELLA = FET, a tot arreu igual: estrella daurada en relleu (model «B millorada»: cares clares i fosques, vora blanca + fil marró, espurna; grisa si no s'ha fet), com les que la mestra enganxava a la carpeta dels alumnes.
    El rècord de cada joc és només un número («🏆 Rècord: 12» / «18,4 s»); les 3 estrelles petites s'han tret. Pendent: pantalla final (encara 1-3 ★).
  - Tot es guarda al mòbil (localStorage): l'endemà continua igual; es perd si canvia de mòbil o esborra dades.
  - 20 colors i esferes: `colors-data.js`. Daurat i platejat: boles de METALL amb reflex de mirall i espurnes (`METAL` a colors-data.js), perquè no es confonguin amb groc i gris. Els anells no li van agradar. Rosa = rosa pastel càlid (#ffb0bf); blau marí més pàl·lid (#2e4a8a); lila pastel pàl·lid (#d5c0f2); «morat» canviat per «violeta» (#7b35b8), ho va decidir ella. Als jocs MAI surten juntes rosa-fúcsia, gris-platejat, taronja-daurat
    (`CLASH` a `colors-joc.js`); excepció inevitable: «Tots els colors» Difícil, que mostra els 20.
    Al nivell FÀCIL tampoc surten junts colors de la mateixa família (`FAM`): com a màxim 8 colors compatibles.
  - Aprèn (`colors-apren.html`) és «El sender dels colors» (camí amb 4 parades; ✓ quan s'acaba l'activitat, localStorage `quebiroc-colors-sender`): 1 El cofre de paraules (`colors-llista.html`, ordre alfabètic),
    2 Mira i escolta, 3 Ara tu! (micròfon), 4 Com es diu? → `colors-pres.html?mode=mira|repeteix|pensa`
    (velocitats Lent/Mitjà/Ràpid, compte enrere, botó Torna a l'inici).
  - Jocs (`colors-joc.html` + `colors-joc.js`): 16 jocs per categories. Estrelles (1-3) NOMÉS animen dins de cada joc;
    premi global = glans 🌰 (1 per joc acabat, igual amb 1, 2 o 3 ★; +2 amb el repte del dia; 5 glans = 1 cromo), àlbum, repte del dia amb ratxa,
    esquirol guia, progrés per color (localStorage `quebiroc-colors-*`).
  - LLISTA DE JOCS: caselles NOMÉS amb el títol + bola + estrella de fet (sense descripció, ni etiquetes, ni rècord; ella ho va decidir: la instrucció anirà dins del joc, dita per la veu). Sense temes: jocs barrejats, ordenats per `NUM` (colors-joc.js), el Duel sempre l'últim. Número fix dins la bola preparat però AMAGAT (`SHOWNUM = false`) fins que ella decideixi quins jocs treu (en vol treure alguns; NO n'esborris cap sense que ho digui). Jo li vaig suggerir quedar-se'n 8: De quin color és?, Tots els colors, Endevinalles, Lletres boges, Memory, Quin color ha desaparegut?, Bombolles, Duel.
  - NIVELLS: es diuen TRANQUIL 🌱 / MITJÀ 🌿 / RÀPID 🌳 (abans Fàcil/Mitjà/Difícil; a dins, lv 0/1/2; al sender d'Aprèn, també Tranquil/Mitjà/Ràpid). Pantalla «Tria el teu ritme» (sense subtítols) abans del 3-2-1; per defecte Fàcil,
    l'última tria queda marcada en verd i val per a TOTS els jocs (`quebiroc-colors-nivell`), rècord per nivell, mateix premi. Fàcil = per a un avi amb pocs reflexos; Difícil = adult llest.
    ELS 16 JOCS tenen nivells (`levels:` a cada joc de `colors-joc.js`; el nivell sobreescriu propietats del joc). Fàcil: més temps,
    3 respostes (paraules una sota l'altra i grans, classe `big1`), sense penalització; Bombolles/Pluja més lentes i 5 vides;
    Memory 4/6/8 parelles; Parelles 4/5/6; Tots els colors 9 i 16 amb cronòmetre, Difícil = 20 colors amb compte enrere de 30 s (durant el 3-2-1 surt «Tens 30 segons», que desapareix amb «Som-hi!»; els segons, de 30 a 0, al costat de la barra del temps, els últims 5 en vermell sobre blanc; sense el requadre de punts de dalt a la dreta; botó «↻ Torna a començar» a baix de tot; final: SENSE títol; SEMPRE l'esquirol a dalt al mig, que DIU les paraules en una bombolla de diàleg, i a sota el NÚMERO GROS (5-20) (classe `.rguide.big`): «Ànims! Estàs millorant!» (0-5, SENSE CAP NÚMERO) / «Bé!» (6-13) / «Molt bé!» (14-19) / «Fantàstic! Ho has aconseguit!» (20, amb molta pluja de confeti DAURAT DINS DEL REQUADRE: `confetti(true)` posa el canvas dins de `#res .box`, uns 8 s, i es queda amuntegat al peu del requadre fins que surts; amb SO de celebració de 8 s: campanetes que pugen + arpa amb acord càlid + aplaudiments (triat per ella; la música de trompetes no li va agradar), fet amb Web Audio (`playFanfare`, s’atura amb `stopFanfare`); `clearConfetti()` el treu en començar o tornar al menú); sense estrelles, ni «+1 🌰», ni avís de «Cromo nou» a la pantalla final (els cromos, com «La cabana», es guarden: ja es decidirà); confeti (daurat) NOMÉS si troba els 20; MAI la puntuació d’altres partides (ni rècord ni «Abans:»); rècord propi `tots-2c` guardat però no mostrat); COMPTE ENRERE de Tots els colors, un número per segon (1000 ms): Fàcil 5-4-3-2-1, Mitjà 4-3-2-1, Difícil 3-2-1 (la resta de jocs, 3-2-1 a 650 ms); FÀCIL i MITJÀ: el rècord NO surt durant el joc (no hi ha temps de mirar-lo), sinó durant el 3-2-1, sota el número: «🏆 El teu rècord: X» (`#countrec`), i desapareix quan surt «Som-hi!»; MITJÀ: 16 boles en 4x4 tan grans com hi càpiguen (`.grid16.mid`), nom gran i botó «↻ Torna a començar»; FÀCIL ben gran: 9 boles en 3x3 (ella ho prefereix a 8; classes `.grid16.easy`, `.bigname.easy`) + botó «↻ Torna a començar» a baix; com que amb la norma de famílies només en caben 8, `pickEasy9()` hi posa UNA parella de família clara/fosca (`EASY`: blau cel-blau marí, verd clar-verd fosc, lila-violeta, blanc-gris), mai un CLASH; rècord propi `tots-0-9`; «+1 s» d'equivocació petit i discret sota el temps (`flash(..., true)`, classe `.flash.soft`); FÀCIL i MITJÀ, final com el Difícil (variable `TM` a `finish()`): esquirol SEMPRE a dalt al mig amb bombolla + temps BEN GRAN (classe `.big.huge`, 108px) SENSE la paraula «segons»; sense estrelles ni glans. Primera vegada, vagi com vagi: «Fantàstic! Molt bé!» + pluja daurada i so (no és culpa d'un avi no tenir reflexos). Després: si millora el rècord, «Fantàstic! Nou rècord!» + pluja i so + en petit «Rècord anterior: X» (ella va triar «Rècord anterior» i no «Abans»); si no el millora, «Molt bé!» i el temps, sense confeti; a tots els nivells només surt el NOM del color, gran i en negre (sense «Busca el»), i la VEU el diu quan surt escrit (no quan toques la bola); «Quin color ha desaparegut?» (abans «Què ha desaparegut?»): botó «↻ Torna a començar» a cada ronda; Difícil: a la ronda 5 surt «🏆 Últim rècord: X de 5» al costat de «Ronda 5 de 5»; els 6 colors sempre en 3 columnes i l’espai de les respostes reservat des del principi (res es mou; la casella que desapareix no fa cap animació); Simon 4 colors i més lent; Duel 3/4/4 respostes. BOTONS: durant el joc (s'ha equivocat i vol reiniciar) = «↻ Torna a començar»; a la pantalla final = «Torna a jugar». Mai «Torna-hi».
- MODEL APLICAT A TOTS ELS JOCS DE COLORS (1-12-2026, ella ho va demanar): compte enrere 5/4/3 a 1 s segons el ritme; al 3-2-1, «🏆 El teu rècord: X» (Tranquil i Mitjà) o «Tens N segons» (Ràpid, si el joc té temps); botó comú «↻ Torna a començar» a sota (`#grst`; no a tots/falta, que en tenen de propi, ni al Duel ni a Pluja); temporitzadors de cada partida amb `T()` i `later()` lligats a `st` (en tornar a començar, els vells no fan res); PANTALLA FINAL igual a tots: sense títol, ni estrelles, ni glans (es compten per dins), esquirol a dalt amb bombolla + número ben gran sense unitat (només «de 5» als jocs de rondes): 0 encerts → «Ànims! Estàs millorant!» sense número; 1a vegada → «Fantàstic! Molt bé!» + pluja daurada i so; nou rècord → «Fantàstic! Nou rècord!» + pluja i so + «Rècord anterior: X»; si no → «Molt bé!». La missió ja no tapa la frase: surt en una línia a part («🌳 Missió feta: el roure ha crescut una mica»). Duel: l'esquirol diu qui guanya, resultat gran, pluja i so. «−N s» d'equivocació discret a tots. «Busca el color»: la veu diu el color quan surt (`sayFirst`).
- Gràfics: els farà ella amb Gemini. Claude és la base de la feina.
- Altres temes (Números, Animals de la granja) tenen una versió més antiga. A la granja els dibuixos són icones del mòbil
  i no li agraden: farà imatges amb IA (Gemini) i les enviarà.

## Pendent / idees
1. Fet: sender i roure de Colors. Falta el paisatge sencer de Vocabulari quan hi hagi més temes.
2. Noms del bosc: La missió del dia, Foc de camp (ratxa), El quadern del bosc (àlbum).
3. Eines només gratuïtes. Imatges: Gemini. Vídeos: no amb IA (Gemini gratis no en fa); animar les imatges amb codi.
4. Gravar la seva veu dient els 20 colors (ara el so depèn de la veu del mòbil).
5. Formes: decidir la llista científica (figures planes + cossos geomètrics).
