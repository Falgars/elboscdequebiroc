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
- Abans de publicar, ensenya captures a mida de mòbil (390 px). Publica només quan digui «Publica».
- Ara ens centrem NOMÉS en Colors, que serà el model per a la resta de temes. No toquis cap altre tema sense que t'ho demani.
- Vol crítiques constructives, no afalacs. Les aportacions són benvingudes.
- Objectiu: que enganxi, dinàmica, estructurada i clara. Títols clars i motivadors que evoquin l'aventura, el bosc, els arbres, les estrelles.
- Cada joc ha de tenir un nom únic a tota la web. Criteri científic (p. ex. a Formes).
- Tot ha de funcionar bé al mòbil (prova 360 i 390 px d'ample).

## Estructura actual
- Barra de baix (`tabbar.js`): Presentació (buida), Vocabulari, Comunicació, Gramàtica, Professional (aquestes tres diuen «Aviat»).
- Vocabulari (`vocabulari.html`) → Colors (`#colors`): carpetes Aprèn i Jocs, «La teva missió», el roure i barra de progrés.
  - Missió + roure (`colors-missio.js`, objecte `MISSIO`): 1 parada del sender acabada + 1 joc acabat = un tros del roure
    (5 trossos: arrels, tronc, capçada, glans, esquirol). SENSE límit per dia (ho vol així). El dibuix és provisional:
    ella farà la imatge amb Gemini (li he suggerit ~10 parts). Premi global: un paisatge per apartat (Vocabulari, Gramàtica…),
    cada tema il·lumina una zona (Colors = el roure).
  - 20 colors i esferes: `colors-data.js`.
  - Aprèn (`colors-apren.html`) és «El sender dels colors» (camí amb 4 parades; ✓ quan s'acaba l'activitat, localStorage `quebiroc-colors-sender`): 1 El cofre de paraules (`colors-llista.html`, ordre alfabètic),
    2 Mira i escolta, 3 Ara tu! (micròfon), 4 Com es diu? → `colors-pres.html?mode=mira|repeteix|pensa`
    (velocitats Lent/Mitjà/Ràpid, compte enrere, botó Torna a l'inici).
  - Jocs (`colors-joc.html` + `colors-joc.js`): 16 jocs per categories, estrelles, cromos (àlbum), repte del dia amb ratxa,
    esquirol guia, progrés per color (localStorage `quebiroc-colors-*`).
  - La missió del dia (`colors-missio.js`, es mostra a `vocabulari.html#colors`): 1 parada del sender + 1 joc acabat.
    Cada missió il·lumina 1 tros del roure (màx. 1 al dia, 5 trossos: arrels, tronc, capçada, glans, esquirol).
    El roure és un dibuix SVG provisional: el canviarà per una imatge de Gemini.
  - Idea acordada: cada apartat (Vocabulari, Gramàtica…) tindrà un paisatge gris que s'il·lumina per zones; cada tema = una zona.
- Gràfics: els farà ella amb Gemini. Claude és la base de la feina.
- Altres temes (Números, Animals de la granja) tenen una versió més antiga. A la granja els dibuixos són icones del mòbil
  i no li agraden: farà imatges amb IA (Gemini) i les enviarà.

## Pendent / idees
1. Fet: sender i roure de Colors. Falta el paisatge sencer de Vocabulari quan hi hagi més temes.
2. Noms del bosc: La missió del dia, Foc de camp (ratxa), El quadern del bosc (àlbum).
3. Eines només gratuïtes. Imatges: Gemini. Vídeos: no amb IA (Gemini gratis no en fa); animar les imatges amb codi.
4. Gravar la seva veu dient els 20 colors (ara el so depèn de la veu del mòbil).
5. Formes: decidir la llista científica (figures planes + cossos geomètrics).
