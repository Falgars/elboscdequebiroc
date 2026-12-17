# El Bosc de Quebiroc — COM ÉS ARA

App web per al mòbil per aprendre català, per a persones nouvingudes adultes.
La fa una mestra jubilada: parla-li en català i de tu, a poc a poc, un pas cada vegada i amb paraules senzilles.

TOTA LA HISTÒRIA (cada decisió, amb data i versió) és a `historial.md`. Si dubtes de per què una cosa és com és, busca-ho allà.
Aquest fitxer només diu COM ÉS ARA. Quan canviï alguna cosa, actualitza aquí la línia que toqui i afegeix la nota amb data a `historial.md`.

## On és
- Web: https://falgars.github.io/elboscdequebiroc/ (GitHub Pages, workflow `.github/workflows/pages.yml`, branca `main`).
  Si el workflow falla per un error temporal: `gh workflow run pages.yml --ref main`.
- Còpies guardades (branques, no es toquen): `versio-mestra-guiada` (v221), `versio-original` (v224), `abans-de-la-neteja` (v352).
- Branca `formes-pendent`: esborrany de Formes, no publicat.

## Publicar (només quan digui «Publica», «publicar» o «Cc»; «Cc» val en majúscula o minúscula, com a paraula a part)
1. Abans, ensenya captures a mida de mòbil (360 i 390 px), menys en canvis molt senzills.
2. Puja la versió a `sw.js` (`quebiroc-vN`).
3. Actualitza aquest fitxer si cal + nota a `historial.md`.
4. `python3 eines/hores.py` (registre d'hores). NO li diguis les hores si no te les demana.
5. Commit + push a `main`; espera ~45 s i mira `gh run list --workflow pages.yml -L 1`.

## Com treballem
- NO ESBORRIS RES sense que ho digui: el que es treu s'amaga o es comenta.
- «ACLARIM-HO»: si una petició és breu o ambigua, no endevinis: «Aclarim-ho:» + 2-3 opcions curtes (a, b, c).
- Vol crítiques constructives i sinceres, no afalacs. Les aportacions són benvingudes.
- SENSE PRESSA: no hi ha terminis. Ella salta d'un tema a l'altre; jo porto l'ordre i de tant en tant li recordo el que ha quedat a mitges.
- Estalvi d'ús: agrupar canvis petits («Fes A, B i C. Cc»), menys captures en canvis senzills, converses noves de tant en tant.
- Eines només gratuïtes. Imatges: les farà ella amb Gemini; ara hi ha dibuixos meus provisionals.

## Principis de l'app
- POSITIVA: l'esforç sempre té premi; la competició només amb un mateix (rècords). Mai rànquings ni missatges que desanimin («imagina't un avi»).
- TO D'ADULTS: sincer, càlid i sobri. Res d'elogis infantils («Ets un crac!»).
- POQUES FRASES, moltes icones, moviment i intuïció. Abans d'afegir un text, pensa si una icona ho pot dir.
- VISIÓ: lletres i imatges grans i clares. Text normal ≥ 17-18 px, secundari ≥ 15-16 px, botons grans, bon contrast. Tot ha de cabre a 360 px (i a 360x640 sense moure la pantalla quan sigui possible).
- PROHIBIT A TOTA L'APP: símbols religiosos o culturals (creus, mitges llunes — la lluna sempre PLENA —, estrelles de David, banderes, festes religioses), porc, senglar, pernil i embotits de porc, alcohol, ballarina de flamenc 💃, blat de moro 🌽, roselles. «Missió» tampoc (sona militar).
- Paraules de l'app: ESTEL (masculí), mai barrejat amb «estrella». Botons: durant el joc «↻ Torna a començar», al final «Torna a jugar» (mai «Torna-hi»).
- NORMA (ella, 17-12-2026): TOTA L'APP HA DE SER CIENTÍFICAMENT ACURADA. Contingut correcte i en català senzill, i també les CORRECCIONS: un joc mai pot donar per dolenta una resposta bona (ni al revés). Si la màquina no pot corregir amb seguretat, el joc no es fa així. Textos originals (mai copiats).

## Noms dels llocs
- NOMS (ella, 16-12-2026): a APRENDRE es diuen ACTIVITATS: el Cofre i les Activitats 1 Mira i escolta, 2 Ara tu!, 3 Com es diu?, 4 Dictat, 5 Escriu-ho. A JUGAR es diuen JOCS.
- PORTADA = index.html (bosc, títol «El bosc de Quebiroc», lema, «Entra al bosc»; sense barra).
- CASA = paisatge.html, «El teu bosc». BARRA = barra de baix (tabbar.js).
- Noms només per a mi: ARBRE (pàgina del tema, colors-apren.html), COFRE, LLISTA DE JOCS, FINESTRA DE NIVELL, PANTALLA FINAL.

## Estructura
- BARRA (tabbar.js): casa (quadrada, sense paraula) · Vocabulari · Comunicació · Gramàtica · Reptes (bombeta).
- Pantalles principals sense fletxa d'enrere; totes les de dins, amb fletxa. Caseta blanca a dalt a la dreta a les pantalles de triar sense barra (llista de jocs, Reptes, pantalla final dels jocs).
- «?» a dalt a la dreta de casa i de cada apartat: guia amb diapositives (llegeix les d'index.html). Tocar la fila de premis obre la diapositiva dels punts.

## Punts i premis (regla única)
- Cada JOC fet = 50 punts (2 jocs d'un tema = 100 = 1 premi i l'estel del tema). Cada RONDA de Reptes = 50 punts. Aprendre (cofre, Practicar) no dona punts: acaba amb ✓ verd.
- Cada versió compta (10 i 20 = dos premis); si es fa la gran primer, la petita queda «coberta» (`quebiroc-<petita>-cobert`). Codi comú: `QPUNTS` (tema.js).
- CASA = 40 premis, 10 per apartat i personatge: BIEL pit-roig · cel · ESTELS · Vocabulari / PAU · prat · FLORS · Comunicació / ROC tritó · riu · PEDRES · Gramàtica / QUERALT esquirol · roure (biblioteca) · GLANS · Reptes. S'encenen sencers, per ordre. Foguera, riu i reflex de la lluna animats. Botó amagat de proves: tocar la lluna 5 vegades esborra el progrés.
- Capçalera de cada apartat: fila de 10 premis (gris → color; el següent s'omple de baix a dalt).
- Carpetes: Vocabulari nivell 1 = estels dels temes de dins a la dreta; nivell 2 (tema) = estel a la cantonada; Gramàtica = pedra; Comunicació = flor; Reptes = ✓ gris/verd a cada ronda, a cada fulla de Seguim jugant i als comptadors (ella, 17-12-2026: dins de Reptes res dona glans, tot dona monedes de 50; la fila de 10 glans de dalt continua: 2 monedes = 1 gla). Llista de jocs = cercle buit / ✓ verd.
- Sons: `ESP.ding()` (moneda), `ESP.estel()` (premi). Moneda «50» = `ESP.COIN`.

## El motlle dels temes (Vocabulari i Gramàtica)
- `tema.js`: objecte `TEMES` + `TEMA`. Les mateixes pàgines colors-*.html serveixen per a tots els temes (`?t=<id>`; sense res = Colors-20). Claus `quebiroc-<tema>-…` (Colors-20 conserva `quebiroc-colors-…`). Un tema nou = entrada a TEMES + fitxer de dades + `go:` a VOC (vocabulari.html).
- Tocar un tema → directe a l'ARBRE (colors-apren.html): tronc a l'esquerra amb branques. APRENDRE: el Cofre + «Practicar» (pantalla `&pr=1`: Mira i escolta, Ara tu!, Com es diu?, Dictat, Escriu-ho; les dues últimes a colors-escriu.html amb el NOSTRE TECLAT de tecles grans). JUGAR: els 2 jocs del tema (moneda 50) + «🎲 Més jocs». Títol «Colors-10», «Mamífers-20»… (també al cofre i a la llista de jocs). Amb els 2 jocs, viatge sol a casa una vegada per tema.
- FINAL D'APRENDRE (verd, diferent dels jocs taronja/daurat): `ESP.apren(frase, anar, activitat)` a espurnes.js: el BROT del tema (6 etapes: Cofre + Activitats 1-5, `quebiroc-<tema>-brot`) que creix + frase d'esforç (veu) + so suau (sense fulles caient; espera que la veu acabi la paraula). Frases (ella): Cofre «Molt bé! Endavant!», 1 «Fantàstic!», 2 «T'has esforçat molt! Segueix així!», 3 «Molt bé! Segueix així!», 4 «Fantàstic! Has practicat molt!», 5 «Estàs avançant molt!». Tic verd a cada paraula feta. Tics grisos/verds (fet) al Cofre i a les 5 activitats de Practicar. OBERT (ella): l'element del final i el so, «no ho sé».
- Dibuixos sense cercle (icones del mòbil `k.e` o dibuixos meus `k.d`); colors, nombres, dies, mesos i lletres dins la bola. Un vigilant a colors-data.js eixampla el viewBox si un dibuix surt de la casella.

## Els 12 jocs (mateix nom i número a tots els temes)
1 Mira i tria · 2 Lletres boges · 3 Cartes amagades · 4 Tots · 5 Bombolles · 6 Parelles ràpides · 7 Què ha desaparegut? · 8 Simon · 9 L'intrús · 10 La sèrie · 11 Sopa de lletres · 12 Duel (sempre l'últim; per a dues persones, «Persona A / B»).
- Nivells: jocs de temps Tranquil 🌱 / Mitjà 🌿 / Ràpid 🌳; jocs de pensar i Duel Fàcil / Mitjà / Difícil. Es guarden dues tries (`nivell`, `nivell-p`).
- NIVELL 0 (Tranquil/Fàcil): sense rellotge, sense comptadors damunt del joc, errors sense penalitzar, nota final sempre sobre 10.
- MITJÀ I RÀPID: tot contrarellotge de partida sencera (`CT` a colors-joc.js; menys el Duel), segons enganxats a la punta de la barra, últims 5 s trepidants. Al 3-2-1 només «Tens N segons per…». Nota sobre 10.
- Pantalla final: a dalt, de costat, «Repassa» (cofre del tema; la fletxa i el final del cofre tornen a la MATEIXA PANTALLA FINAL, tal com era, sense pluja ni so, `?torna=` + `quebiroc-repassa` a sessionStorage; batega si la nota és baixa) i «Torna a jugar»; a sota «Altres jocs». A la finestra de nivell NO (la gent hi va a jugar).
- Equivocar-se: cap penalització de temps; la casella tremola i mig segon sense poder tocar (`frz()`).
- Pantalla final: sense títol; personatge de l'apartat (Biel o Roc) a dalt amb bombolla + número gran. 9-10 «Excel·lent! / Felicitats!» en or + número daurat + pluja d'or (~4,5 s) i so · 7-8 «Molt bé! Segueix així!» · 5-6 «Bé! Segueix així!» · <5 «Ànims! Estàs millorant!». Jocs sense màxim: rècord propi («Fantàstic! Nou rècord!», «Rècord anterior: X»).
- Detalls de cada joc i nivell (temps, mides de graella, quantes paraules): a `historial.md`, mirant les darreres notes.

## Estat de cada apartat
- VOCABULARI (vocabulari.html, `VOC`): carpetes grans amb temes a dins, una sota l'altra, colors per ordre (`FC`). Fets amb el motlle: Colors 10/20, Nombres 1-10, 11-20, 20-100, Dies, Mesos, Estacions, Roba i Complements 10/20, Ciutat 10/20, Professions 10/20 (masculí/femení), Animals (Mamífers, Ocells, Rèptils i amfibis, Peixos i marisc, Insectes), Temps atmosfèric, Adjectius 10/20 i tots els de `vocab2-data.js`. LA FAMÍLIA (8/16): dos arbres (`FAMARB` a vocab2-data.js): 1 «D'on vinc» (jo a baix en taronja, germà, germana, pare, mare, avis, besavis) = Família-8; Família-16 = + arbre 2 «La meva família» (tia, oncle, cosí, cosina, fill, filla, nét, néta), amb pestanyes al cofre; tocar una figura = la veu la diu i el nom surt escrit. Nombres grans (`nalt`, abans «Altres nombres»: cofre amb la regla del D-U-C + 11 exemples fins a un bilió; jocs amb centenes i milers a l'atzar, 7 jocs). Sense fer: Contraris.
- GRAMÀTICA (gramatica.html): llibretes. Fet: L'abecedari (26 lletres, tema `ab`). Aviat: Fonètica (els sons + embarbussaments tradicionals), Ordinals i cardinals, Verbs, Adjectius, Adverbis, Preposicions. Pendent: expressions del temps (fa vent, plou…), concordança.
- COMUNICACIÓ (comunicacio.html): bafarades. Fets (textos i diàlegs amb veu, encara SENSE punts): Presentació, Aficions, A la botiga, Al restaurant (diàleg + menú). Aviat: Salutacions, Al metge, Rutina diària, A la perruqueria.
- REPTES (reptes.html, reptes-quiz.html): curiositats científiques. Animals (12 rondes × 3 nivells, 30 preguntes cadascuna) i Geografia «El món» (mapa). Fàcil sense rellotge, Mitjà 15 s per pregunta, Difícil 70 s per a tot. REPTE DEL DIA (reptes-dia.html): el roure de la Queralt amb una BÚSTIA; cada dia una carta, UN REPTE AL DIA, SENSE NIVELLS (ella). Reptes d'ella (llista `R`: tema + pistes + resposta; el núm. 1 és el del 17-12-2026, després un per dia i tornen a començar): 1 el Big Ben («Quin edifici del Regne Unit és?»), 2 Sherlock Holmes (versió 2C), 3 Urquhart Castle (versió 3B; pista amb dibuix meu de la silueta del monstre; caselles + paraula fixa `s:'Castle'`), 4 un follet (Irlanda; «arc iris», res de sants), 5 Verona (Shakespeare, R. i J.), 6 Stonehenge (versió 6B; dibuix meu des del cel, no foto). + 10 REPTES DE CULTURA CATALANA (meus, 5 pistes cadascun, ella ho ha demanat), barrejats amb els seus: ordre = Big Ben, Gaudí, Sherlock, el Canigó, Urquhart, els castells, follet, el pa amb tomàquet, Verona, l'Ebre, Stonehenge, Dalí, la sardana, Pau Casals, Mercè Rodoreda, el calçot. LA PISTA 1 MAI REPETEIX LA PREGUNTA: ha de donar una dada nova («Quina muntanya és?» → «És una muntanya del Pirineu»). Ella vol reptes de tot el món barrejats amb temes d'aquí. Caselles: s'estrenyen soles si la paraula és llarga (`--cw`). Els enigmes antics de Claude, trets (ella). Tocar la bústia → la Queralt puja a la BIBLIOTECA: tema + pista 1 (veu); l'alumne ESCRIU la resposta amb el nostre teclat en CASELLES (una per lletra, l'article ja escrit); s'omplen → es comprova sol: bé = verd + veu, malament = tremola i les lletres es queden. Sense accent = bé, però surt «S'escriu: …» amb l'accent marcat. 💡 = pista següent (un LLIBRE del prestatge de dalt baixa volant: els llibres = pistes que queden); sense més pistes, posa una lletra. Al final: «Ho has endevinat amb N pistes!» (no resta res). Títols sempre en forma de PREGUNTA («Quina muntanya és?»). Cada repte resolt = 50 punts, una sola vegada per repte (`dia:<núm>` a `quebiroc-reptes-fets`). Resolts = `quebiroc-repte2-fets`; «Dies anteriors» = prestatge amb tants dies enrere com reptes hi ha, perquè es vegin tots (avui = 1, ahir = l'últim, abans-d'ahir = el penúltim…). Versions guardades i no publicades (ella les vol conservar): `reptes-guardats.md`. SEGUIM JUGANT (targeta taronja → reptes-jocs.html) = jocs que barregen temes, cada joc una CARPETA en forma de FULLA DE ROURE HORITZONTAL, una sota l'altra (✓ gris/verd; sense fulla grisa «Aviat», ella la va treure); 1r: ABC (reptes-abc.html): 10 lletres a l'atzar com a GLANS penjades d'una branca; definició (veu) i l'alumne escriu la paraula amb el nostre teclat; «Després ➜» salta; Fàcil sense rellotge, Mitjà 180 s, Difícil 120 s; nota sobre 10; 50 punts la 1a vegada de cada nivell (`abc:abc:<nivell>` a `quebiroc-reptes-fets`); definicions originals provisionals (llista `D`), ella les ha de revisar. Estil propi: res del programa de la tele. 2n: COPS DE VENT (reptes-vent.html): endevinar la paraula lletra a lletra SENSE CAP PENJAT: una fulla de roure en una branca; cada lletra que no hi és = un cop de vent i la fulla es desenganxa; si cau, surt la paraula en vermell. 5 paraules per partida (de tots els temes) amb el tema com a pista; Fàcil 8 cops, Mitjà 6, Difícil 4; sense rellotge; nota = 2 per paraula; 50 punts la 1a vegada de cada nivell (`vent:vent:<nivell>`). 3r: SIS LLETRES (reptes-sis.html): endevinar una paraula de 6 lletres de Vocabulari en uns quants intents, estil propi: rodones com pedres; al seu lloc = GLA DAURADA, hi és en un altre lloc = vora TARONJA ratllada, no hi és = gris; teclat nostre amb «Prova»; 3 paraules per partida; Fàcil 8 intents + tema, Mitjà 6 + tema, Difícil 6 sense pista; 50 punts la 1a vegada de cada nivell (`sis:sis:<nivell>`). 4t: PARELLES DE TEMES (reptes-temes.html; substitueix LA LLETRA, reptes-lletra.html, amagada perquè la correcció no era acurada): cada pantalla, 5 carpetes de Vocabulari (amb forma de carpeta i icona) i 5 paraules treballades; toca la carpeta i la paraula (la veu la diu); error = tremola + mig segon quiet. 2 pantalles = 10 parelles; nota = parelles fetes. ACURAT: només paraules d'una sola carpeta (fora «taronja», «os», «nou», «set»…) i mai juntes dues carpetes que es confonguin (llista `X`: Animals/Menjars, Natura/Temps…). Fàcil sense rellotge, Mitjà 90 s, Difícil 60 s; 50 punts la 1a vegada de cada nivell (`temes:temes:<nivell>`). 5è: LLETRES QUE VOLEN (reptes-volen.html + dades reptes-volen-data.js; la versió antiga, de 5 lletres, guardada a reptes-volen-antic.html): surt QUALSEVOL DIBUIX de Vocabulari (461) amb tantes CASELLES com lletres (article ja escrit); les lletres passen volant; si toques la que toca, baixa VERDA; si no, «NYEC», tremola en vermell i no s'hi posa (ella). Fora: dibuixos que serveixen per a dues paraules, verbs, adjectius, família, nombres grans i paraules de més de 8 lletres. Ajuda: veu + frase + mà 👆 a la primera paraula. 5 paraules, nota = 2 per paraula. Fàcil sense lletres de més, lent, sense rellotge · Mitjà +2 lletres, 150 s · Difícil +4 lletres, 120 s; 50 punts la 1a vegada de cada nivell (`volen:volen:<nivell>`).

## Pendent / idees obertes
- NETEJA DEL CODI (en curs): treure per parts el que està amagat i sense ús (camí en zig-zag, full «Més pràctica», viatges de glans, jocs i cel antics). Després de cada part, prova automàtica de tots els temes × jocs × nivells a 360 i 390; publicar només si tot va igual i ella diu «Cc».
- Comunicació encara no dona punts. Foguera literària (contes, sense punts) sense contingut.
- Massa estels guanyats per als 10 de casa: pensar com recollir-los.
- Gravar la seva veu (ara depèn de la veu del mòbil). Provar l'app amb alumnes de debò.
- Formes: decidir la llista. Professional: tret, no decidit.
