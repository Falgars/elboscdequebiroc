// COMUNICACIÓ · DIÀLEGS (24-12-2026, ella: «omplir tot el que puguis dels models de comunicació… no copiar-te d'enlloc… escrits el més acurats i correctes possibles»).
// Tots els textos són ORIGINALS, escrits per a Quebiroc. Català senzill (A1-A2). Amb amics, família i veïns: de TU. Amb botigues, serveis i oficines: de VOSTÈ.
// Cada tema: t = títol, k = color, d = diàlegs. Cada diàleg: id, t (títol), e (dibuix), k (color), p = persones {lletra: [nom, costat 'l'/'r', color]}, l = línies [lletra, text].
// PER REVISAR PER ELLA.
// COMPLETA EL DIÀLEG (v528): les paraules entre [claudàtors] són els forats del joc (5 per diàleg). En cada forat, NOMÉS una de les paraules que queden hi ha de poder anar bé.
window.COMD = {

sal: {t: 'Salutacions', k: '#f08c2e', d: [
  {id: 'mati', t: 'Bon dia, veïna!', e: '☀️', k: '#f08c2e', p: {A: ['Amina', 'l', '#d9488f'], B: ['Rosa', 'r', '#2f9e5e']}, l: [
    ['B', 'Bon dia, Amina!'],
    ['A', 'Bon dia, Rosa! Com estàs?'],
    ['B', 'Molt bé, gràcies. I tu?'],
    ['A', 'Bé, una mica cansada. Vaig a treballar.'],
    ['B', 'Avui fa fred, eh?'],
    ['A', 'Sí, molt! Bon dia i fins després!'],
    ['B', 'Adéu, fins després!']]},
  {id: 'feina', t: 'El primer dia de feina', e: '🤝', k: '#3d7bf0', p: {A: ['Karim', 'l', '#2f9e5e'], B: ['Senyora Puig', 'r', '#e08a1e']}, l: [
    ['A', 'Bon dia. Em dic Karim. Avui començo a treballar aquí.'],
    ['B', 'Bon dia, Karim. Benvingut! Jo soc la senyora Puig, la cap de l\'oficina.'],
    ['A', 'Encantat de conèixer-la.'],
    ['B', 'Igualment. Vingui, que li presento els companys.'],
    ['A', 'Molt bé, gràcies.'],
    ['B', 'Aquesta és la Laia i aquest és en Jordi.'],
    ['A', 'Hola, què tal? Encantat.'],
    ['B', 'Si té cap dubte, pregunti\'ns, d\'acord?'],
    ['A', 'D\'acord. Moltes gràcies.']]},
  {id: 'adeu', t: 'Ens acomiadem', e: '👋', k: '#7a5cf0', p: {A: ['Li', 'l', '#d9488f'], B: ['Marc', 'r', '#2f9e5e']}, l: [
    ['A', 'Marc, ja me\'n vaig. És tard.'],
    ['B', 'Ja? Doncs fins demà, Li.'],
    ['A', 'Fins demà! Que vagi bé.'],
    ['B', 'Igualment. Records a la teva família.'],
    ['A', 'Gràcies, de part teva. Bona nit!'],
    ['B', 'Bona nit!']]}]},

hora: {t: 'Quin dia i quina hora és?', k: '#e0a100', d: [
  {id: 'hora', t: 'Quina hora és?', e: '🕒', k: '#e0a100', p: {A: ['Omar', 'l', '#2f9e5e'], B: ['Noia', 'r', '#e08a1e']}, l: [
    ['A', 'Perdona, quina hora és?'],
    ['B', 'Són dos quarts de deu.'],
    ['A', 'Dos quarts de deu? Vol dir les nou i mitja?'],
    ['B', 'Sí, exacte.'],
    ['A', 'Uf, faig tard! El tren surt a les deu.'],
    ['B', 'Encara tens mitja hora.'],
    ['A', 'És veritat. Moltes gràcies!'],
    ['B', 'De res!']]},
  {id: 'dia', t: 'Quin dia és avui?', e: '📅', k: '#3d7bf0', p: {A: ['Sara', 'l', '#d9488f'], B: ['Iman', 'r', '#2f9e5e']}, l: [
    ['A', 'Iman, quin dia és avui?'],
    ['B', 'Avui és dijous.'],
    ['A', 'I a quants som?'],
    ['B', 'Som a dotze de març.'],
    ['A', 'Dotze de març? Demà és l\'aniversari de la meva mare!'],
    ['B', 'Que bé! Quants anys fa?'],
    ['A', 'En fa seixanta.'],
    ['B', 'Doncs per molts anys a la teva mare!']]}]},

metge: {t: 'Al metge', k: '#0f9aa6', d: [
  {id: 'cap', t: 'Al CAP', e: '🩺', k: '#0f9aa6', p: {A: ['Ahmed', 'l', '#2f9e5e'], B: ['Metgessa', 'r', '#e08a1e']}, l: [
    ['B', 'Bon dia. Segui, si us plau. Què li passa?'],
    ['A', 'Bon dia. Em fa mal la gola i tinc febre.'],
    ['B', 'Des de quan?'],
    ['A', 'Des d\'ahir a la nit.'],
    ['B', 'Obri la boca, si us plau. Molt bé. Ara respiri fort.'],
    ['A', 'És greu?'],
    ['B', 'No, és un refredat. Ha de beure molta aigua i descansar.'],
    ['A', 'Puc anar a treballar?'],
    ['B', 'Millor que es quedi a casa dos dies. Li faré un justificant.'],
    ['A', 'Moltes gràcies, doctora.']]},
  {id: 'farm', t: 'A la farmàcia', e: '💊', k: '#2f9e5e', p: {A: ['Lucía', 'l', '#d9488f'], B: ['Farmacèutic', 'r', '#e08a1e']}, l: [
    ['B', 'Bon dia. En què la puc ajudar?'],
    ['A', 'Bon dia. Tinc aquesta recepta del metge.'],
    ['B', 'A veure… Sí, ara li porto el medicament.'],
    ['A', 'Quantes vegades al dia l\'he de prendre?'],
    ['B', 'Ho diu la recepta: tres vegades al dia, després de menjar.'],
    ['A', 'D\'acord. I quant val?'],
    ['B', 'Són quatre euros amb vint cèntims.'],
    ['A', 'Aquí té. Gràcies.'],
    ['B', 'A vostè. Que es millori!']]}]},

tren: {t: 'Comprar un bitllet de tren', k: '#3d7bf0', d: [
  {id: 'bitllet', t: 'A la taquilla', e: '🎫', k: '#3d7bf0', p: {A: ['Pau', 'l', '#2f9e5e'], B: ['Taquiller', 'r', '#e08a1e']}, l: [
    ['B', 'Bon dia. Digui.'],
    ['A', 'Bon dia. Un bitllet per a Girona, si us plau.'],
    ['B', 'D\'anada i tornada?'],
    ['A', 'No, només d\'anada.'],
    ['B', 'Per a quina hora?'],
    ['A', 'Per al pròxim tren. A quina hora surt?'],
    ['B', 'A les onze i cinc, de la via tres.'],
    ['A', 'Perfecte. Quant és?'],
    ['B', 'Són dotze euros.'],
    ['A', 'Puc pagar amb targeta?'],
    ['B', 'Sí, és clar. Aquí té el bitllet. Bon viatge!']]},
  {id: 'andana', t: 'A l\'andana', e: '🚆', k: '#7a5cf0', p: {A: ['Marta', 'l', '#d9488f'], B: ['Senyor', 'r', '#e08a1e']}, l: [
    ['A', 'Perdoni, aquest tren va a Tarragona?'],
    ['B', 'No, aquest va a Lleida. El de Tarragona és a la via dos.'],
    ['A', 'I a quina hora surt?'],
    ['B', 'Miri, a la pantalla diu que surt amb deu minuts de retard.'],
    ['A', 'Ah, d\'acord. Moltes gràcies!'],
    ['B', 'De res. Bon viatge!']]}]},

// 27-12-2026 (ella, «B Cc», v526): per a qui TREBALLA en un restaurant. Els dos primers són la mateixa història (la sala i la cuina). Client i encarregada: VOSTÈ; companys: TU.
resttreb: {t: 'Restaurant: hi treballo', k: '#b07a00', d: [
  {id: 'comanda', t: 'Prenc la comanda', e: '📝', k: '#c2410c', p: {A: ['Fatou', 'l', '#d9488f'], B: ['Client', 'r', '#2f9e5e']}, l: [
    ['A', 'Bon dia. Ja sap què vol [menjar]?'],
    ['B', 'Sí. De primer, l\'[amanida], si us plau.'],
    ['A', 'Molt bé. I de segon?'],
    ['B', 'El peix. Porta fruits secs? Hi tinc [al·lèrgia].'],
    ['A', 'Un moment, si us plau. Ho pregunto a la [cuina].'],
    ['B', 'D\'acord, gràcies.'],
    ['A', 'Miri, el peix no en porta. I l\'amanida, la farem sense nous.'],
    ['B', 'Perfecte, moltes gràcies.'],
    ['A', 'I per beure?'],
    ['B', 'Una aigua, si us plau.'],
    ['A', 'Molt bé. Ara mateix li porto la [beguda].']]},
  {id: 'cuina', t: 'Parlo amb la cuina', e: '🍳', k: '#0f9aa6', p: {A: ['Fatou', 'l', '#d9488f'], B: ['Andrei', 'r', '#e08a1e']}, l: [
    ['A', 'Andrei, una comanda! Taula quatre: una amanida i un peix.'],
    ['B', 'D\'acord. Alguna cosa més?'],
    ['A', 'Sí, compte: el client té al·lèrgia als fruits secs. En porten?'],
    ['B', 'El peix, no. L\'amanida porta nous. La faré sense nous i amb els estris ben nets.'],
    ['A', 'Molt bé, ara l\'hi dic. Quant trigaràs?'],
    ['B', 'L\'amanida, cinc minuts. El peix, un quart d\'hora.'],
    ['A', 'Doncs mentrestant porto la beguda.'],
    ['B', 'Fatou, l\'amanida ja és a punt!'],
    ['A', 'Gràcies! Agafo la safata i la porto a la taula.']]},
  {id: 'horari', t: 'Pregunto l\'horari', e: '📅', k: '#7a5cf0', p: {A: ['Fatou', 'l', '#d9488f'], B: ['Senyora Vila', 'r', '#3d7bf0']}, l: [
    ['A', 'Bon dia, senyora Vila. Li puc fer una pregunta?'],
    ['B', 'I tant! Digui\'m.'],
    ['A', 'Quin horari tinc la setmana que ve?'],
    ['B', 'Treballa de dimecres a diumenge, de les dotze del migdia a les cinc de la tarda.'],
    ['A', 'I quins dies faig festa?'],
    ['B', 'Dilluns i dimarts.'],
    ['A', 'Divendres puc plegar a les quatre? Tinc una reunió a l\'escola de la meva filla.'],
    ['B', 'Cap problema. Ho apunto a l\'horari.'],
    ['A', 'Moltes gràcies. I l\'uniforme, on és?'],
    ['B', 'És a l\'armari, amb el davantal.']]}]},

roba: {t: 'A la botiga de roba', k: '#ef8a25', d: [
  {id: 'provador', t: 'Al provador', e: '👖', k: '#ef8a25', p: {A: ['Fatima', 'l', '#d9488f'], B: ['Dependenta', 'r', '#e08a1e']}, l: [
    ['B', 'Hola, bon dia. La puc ajudar?'],
    ['A', 'Sí, busco uns pantalons negres.'],
    ['B', 'Quina talla fa servir?'],
    ['A', 'La trenta-vuit.'],
    ['B', 'Aquí en té uns. Els vol provar?'],
    ['A', 'Sí. On és el provador?'],
    ['B', 'Al fons, a la dreta.'],
    ['A', 'Em van una mica grans. Té la talla trenta-sis?'],
    ['B', 'Sí, aquí la té.'],
    ['A', 'Aquests sí que em van bé. M\'els quedo.']]},
  {id: 'canvi', t: 'Vull canviar un jersei', e: '🧾', k: '#3d7bf0', p: {A: ['Joan', 'l', '#2f9e5e'], B: ['Dependent', 'r', '#e08a1e']}, l: [
    ['A', 'Bon dia. Ahir vaig comprar aquest jersei i em va petit.'],
    ['B', 'Té el tiquet?'],
    ['A', 'Sí, aquí el té.'],
    ['B', 'El vol canviar per una talla més gran?'],
    ['A', 'Sí, si us plau. La L.'],
    ['B', 'Ho sento, de color blau ja no en queden. El vol de color verd?'],
    ['A', 'No, gràcies. Em podria tornar els diners?'],
    ['B', 'Sí, és clar. Li torno a la targeta.'],
    ['A', 'Perfecte. Moltes gràcies.']]}]},

convidar: {t: 'Convidar algú a casa', k: '#8a5a2b', d: [
  {id: 'telefon', t: 'Et convido a sopar', e: '📞', k: '#8a5a2b', p: {A: ['Nadia', 'l', '#d9488f'], B: ['Laura', 'r', '#2f9e5e']}, l: [
    ['A', 'Hola, Laura! Soc la Nadia.'],
    ['B', 'Hola, Nadia! Com va?'],
    ['A', 'Molt bé. Vols venir a sopar a casa dissabte?'],
    ['B', 'Sí, m\'encantaria! A quina hora?'],
    ['A', 'A les nou. Faré cuscús.'],
    ['B', 'Que bo! Vols que porti alguna cosa?'],
    ['A', 'Si vols, porta postres.'],
    ['B', 'D\'acord, portaré un pastís. Fins dissabte!'],
    ['A', 'Fins dissabte!']]},
  {id: 'arribar', t: 'Benvinguda a casa', e: '🏠', k: '#2f9e5e', p: {A: ['Laura', 'l', '#2f9e5e'], B: ['Nadia', 'r', '#d9488f']}, l: [
    ['A', 'Hola! Ja soc aquí.'],
    ['B', 'Hola, Laura! Passa, passa. Benvinguda!'],
    ['A', 'Gràcies. Té, el pastís.'],
    ['B', 'Que bonic! No calia. Seu, si us plau.'],
    ['A', 'Quina casa més maca!'],
    ['B', 'Gràcies. Vols beure alguna cosa? Aigua, suc, te?'],
    ['A', 'Un suc, si us plau.'],
    ['B', 'Ara mateix. El sopar és a punt!']]}]},

familia: {t: 'Parlar de la família', k: '#d9488f', d: [
  {id: 'fotos', t: 'Les fotos de la família', e: '📷', k: '#d9488f', p: {A: ['Yasmin', 'l', '#d9488f'], B: ['Anna', 'r', '#2f9e5e']}, l: [
    ['A', 'Mira, aquesta és la foto de la meva família.'],
    ['B', 'Que bonica! Qui és aquest senyor?'],
    ['A', 'És el meu pare. I al costat hi ha la meva mare.'],
    ['B', 'I aquests nens?'],
    ['A', 'Són els meus germans petits. Tinc dos germans i una germana.'],
    ['B', 'On viuen?'],
    ['A', 'Viuen al Marroc, amb els meus pares.'],
    ['B', 'Els trobes a faltar?'],
    ['A', 'Sí, molt. Però parlem cada dia per telèfon.']]},
  {id: 'fills', t: 'Tens fills?', e: '👪', k: '#3d7bf0', p: {A: ['Raúl', 'l', '#2f9e5e'], B: ['Mei', 'r', '#d9488f']}, l: [
    ['A', 'Mei, tens fills?'],
    ['B', 'Sí, tinc una filla. Es diu Lin i té set anys.'],
    ['A', 'Va a l\'escola?'],
    ['B', 'Sí, fa primer de primària. I tu, tens fills?'],
    ['A', 'Sí, dos nois. Un té tres anys i l\'altre en té deu.'],
    ['B', 'I la teva dona treballa?'],
    ['A', 'Sí, és infermera a l\'hospital.'],
    ['B', 'Doncs teniu molta feina, a casa!']]}]},

lloc: {t: 'Preguntar on és un lloc', k: '#2f9e5e', d: [
  {id: 'farmacia', t: 'On és la farmàcia?', e: '🗺️', k: '#2f9e5e', p: {A: ['Ali', 'l', '#2f9e5e'], B: ['Senyora', 'r', '#e08a1e']}, l: [
    ['A', 'Perdoni, on és la farmàcia?'],
    ['B', 'Segueixi tot recte fins a la plaça.'],
    ['A', 'Fins a la plaça…'],
    ['B', 'Sí. Allà, giri a la dreta. La farmàcia és al costat del banc.'],
    ['A', 'És lluny?'],
    ['B', 'No, és a cinc minuts a peu.'],
    ['A', 'Moltes gràcies!'],
    ['B', 'De res.']]},
  {id: 'ajuntament', t: 'On és l\'ajuntament?', e: '🏛️', k: '#3d7bf0', p: {A: ['Elena', 'l', '#d9488f'], B: ['Noi', 'r', '#2f9e5e']}, l: [
    ['A', 'Hola, perdona. Saps on és l\'ajuntament?'],
    ['B', 'Sí, és al carrer Major.'],
    ['A', 'I com hi puc anar?'],
    ['B', 'Agafa el segon carrer a l\'esquerra i després continua recte.'],
    ['A', 'Està a prop de l\'estació?'],
    ['B', 'Sí, just davant de l\'estació.'],
    ['A', 'Perfecte, gràcies!'],
    ['B', 'De res, adéu!']]}]},

bus: {t: 'Agafar l\'autobús', k: '#e0a100', d: [
  {id: 'parada', t: 'A la parada', e: '🚏', k: '#e0a100', p: {A: ['Hamid', 'l', '#2f9e5e'], B: ['Senyora', 'r', '#e08a1e']}, l: [
    ['A', 'Perdoni, quin autobús va a l\'hospital?'],
    ['B', 'El número set.'],
    ['A', 'Passa sovint?'],
    ['B', 'Cada quinze minuts, més o menys.'],
    ['A', 'I sap a quina parada he de baixar?'],
    ['B', 'A la parada Hospital. És la sisena parada.'],
    ['A', 'Moltes gràcies.'],
    ['B', 'De res. Mira, ja ve!']]},
  {id: 'dins', t: 'Dins l\'autobús', e: '🚌', k: '#3d7bf0', p: {A: ['Anna', 'l', '#d9488f'], B: ['Conductor', 'r', '#e08a1e']}, l: [
    ['A', 'Bon dia. Un bitllet, si us plau.'],
    ['B', 'Són dos euros amb quaranta cèntims.'],
    ['A', 'Puc pagar amb el mòbil?'],
    ['B', 'Sí, apropi el mòbil a la màquina.'],
    ['A', 'Ja està. Em podria avisar quan arribem al mercat?'],
    ['B', 'I tant. És d\'aquí a tres parades.'],
    ['A', 'Gràcies!']]}]},

hores: {t: 'Demanar hora', k: '#3d7bf0', d: [
  {id: 'telcap', t: 'Truco al CAP', e: '📞', k: '#3d7bf0', p: {A: ['Sofia', 'l', '#d9488f'], B: ['Administratiu', 'r', '#e08a1e']}, l: [
    ['B', 'CAP del Centre, bon dia.'],
    ['A', 'Bon dia. Voldria demanar hora per a la metgessa de família.'],
    ['B', 'Em pot dir el seu nom i el número de la targeta sanitària?'],
    ['A', 'Em dic Sofia Pérez. Ara li dic el número de la targeta.'],
    ['B', 'Molt bé. Li va bé dimarts a les deu del matí?'],
    ['A', 'A les deu treballo. No té res a la tarda?'],
    ['B', 'Sí, dimarts a les cinc de la tarda.'],
    ['A', 'Perfecte. Moltes gràcies.'],
    ['B', 'A vostè. Bon dia.']]},
  {id: 'perruqueria', t: 'A la perruqueria', e: '💇', k: '#d9488f', p: {A: ['Aisha', 'l', '#d9488f'], B: ['Perruquera', 'r', '#e08a1e']}, l: [
    ['A', 'Bon dia. Voldria demanar hora per tallar-me els cabells.'],
    ['B', 'Quin dia li va bé?'],
    ['A', 'Divendres a la tarda.'],
    ['B', 'Divendres a les sis tinc un forat. Li va bé?'],
    ['A', 'Sí, perfecte. Quant costa?'],
    ['B', 'Tallar i assecar són vint euros.'],
    ['A', 'D\'acord, doncs.'],
    ['B', 'A quin nom?'],
    ['A', 'Aisha.'],
    ['B', 'Molt bé, Aisha. Fins divendres!']]}]},

pis: {t: 'Llogar un pis', k: '#8a5a2b', d: [
  {id: 'anunci', t: 'Truco per l\'anunci', e: '🔑', k: '#8a5a2b', p: {A: ['Daniel', 'l', '#2f9e5e'], B: ['Agent', 'r', '#e08a1e']}, l: [
    ['A', 'Bon dia. Truco per l\'anunci del pis del carrer Nou.'],
    ['B', 'Sí, encara està disponible.'],
    ['A', 'Quantes habitacions té?'],
    ['B', 'Té dues habitacions, un bany, una cuina i un menjador.'],
    ['A', 'Quant val al mes?'],
    ['B', 'Vuit-cents euros, sense les despeses d\'aigua i llum.'],
    ['A', 'Té ascensor?'],
    ['B', 'Sí, i un balcó molt assolellat.'],
    ['A', 'El podria veure?'],
    ['B', 'Sí, demà a les sis de la tarda, si li va bé.'],
    ['A', 'Molt bé. Fins demà.']]},
  {id: 'visita', t: 'Visitem el pis', e: '🏢', k: '#3d7bf0', p: {A: ['Daniel', 'l', '#2f9e5e'], B: ['Agent', 'r', '#e08a1e']}, l: [
    ['B', 'Passi, passi. Aquesta és la cuina.'],
    ['A', 'És petita, però està molt neta.'],
    ['B', 'I aquí hi ha les dues habitacions.'],
    ['A', 'M\'agrada. Què cal per llogar-lo?'],
    ['B', 'Un contracte de feina i una fiança de dos mesos.'],
    ['A', 'D\'acord. Ho he de pensar una mica.'],
    ['B', 'Cap problema. Em truca quan ho sàpiga.']]}]},

feina: {t: 'La feina', k: '#ef8a25', d: [
  {id: 'quefas', t: 'De què treballes?', e: '🧰', k: '#ef8a25', p: {A: ['Joana', 'l', '#d9488f'], B: ['Bilal', 'r', '#2f9e5e']}, l: [
    ['A', 'Bilal, de què treballes?'],
    ['B', 'Soc cuiner en un restaurant.'],
    ['A', 'T\'agrada la teva feina?'],
    ['B', 'Sí, molt. Però treballo molts caps de setmana.'],
    ['A', 'Quin horari fas?'],
    ['B', 'De dotze a quatre i de vuit a dotze de la nit.'],
    ['A', 'Uf, quantes hores! I tu tens festa algun dia?'],
    ['B', 'Sí, el dilluns i el dimarts.']]},
  {id: 'cap', t: 'Parlo amb la cap', e: '💼', k: '#3d7bf0', p: {A: ['Sergi', 'l', '#2f9e5e'], B: ['Cap', 'r', '#e08a1e']}, l: [
    ['A', 'Perdoni, puc parlar un moment amb vostè?'],
    ['B', 'Sí, és clar. Digui.'],
    ['A', 'Divendres he d\'anar al metge amb el meu fill.'],
    ['B', 'A quina hora?'],
    ['A', 'A les deu del matí. Puc entrar a les dotze?'],
    ['B', 'Cap problema. Porti el justificant, si us plau.'],
    ['A', 'D\'acord. Moltes gràcies.']]}]},

entrevista: {t: 'L\'entrevista de feina', k: '#3d7bf0', d: [
  {id: 'entrevista', t: 'L\'entrevista', e: '🤝', k: '#3d7bf0', p: {A: ['Samira', 'l', '#d9488f'], B: ['Entrevistador', 'r', '#e08a1e']}, l: [
    ['B', 'Bon dia. Segui, si us plau. Com es diu?'],
    ['A', 'Bon dia. Em dic Samira Haddad.'],
    ['B', 'Per què vol treballar a la nostra botiga?'],
    ['A', 'M\'agrada molt tractar amb la gent i aprendre coses noves.'],
    ['B', 'Té experiència?'],
    ['A', 'Sí, he treballat dos anys en un supermercat.'],
    ['B', 'Quins idiomes parla?'],
    ['A', 'Parlo àrab, francès, castellà i una mica de català.'],
    ['B', 'Molt bé. Pot treballar els dissabtes?'],
    ['A', 'Sí, cap problema.'],
    ['B', 'Perfecte. Li trucarem la setmana que ve.'],
    ['A', 'Moltes gràcies per tot.']]},
  {id: 'cv', t: 'Porto el currículum', e: '📄', k: '#2f9e5e', p: {A: ['Víctor', 'l', '#2f9e5e'], B: ['Encarregada', 'r', '#e08a1e']}, l: [
    ['A', 'Bon dia. Busquen personal?'],
    ['B', 'Sí, busquem un cambrer per a l\'estiu.'],
    ['A', 'Li puc deixar el meu currículum?'],
    ['B', 'Sí, és clar. Té experiència de cambrer?'],
    ['A', 'Sí, tres estius en un bar de platja.'],
    ['B', 'Molt bé. Ja li trucarem.'],
    ['A', 'Gràcies. Que tingui un bon dia.']]}]},

escola: {t: 'A l\'escola dels fills', k: '#2f9e5e', d: [
  {id: 'tutora', t: 'Amb la tutora', e: '🎒', k: '#2f9e5e', p: {A: ['Ibrahim', 'l', '#2f9e5e'], B: ['Tutora', 'r', '#d9488f']}, l: [
    ['B', 'Bona tarda. Vostè és el pare de l\'Amir, oi?'],
    ['A', 'Sí, bona tarda. Com va el meu fill?'],
    ['B', 'Molt bé. És un nen molt treballador i té molts amics.'],
    ['A', 'Que bé! I el català, com el porta?'],
    ['B', 'Cada dia el parla millor. És important que llegeixi una mica a casa.'],
    ['A', 'D\'acord. Llegirem junts cada nit.'],
    ['B', 'Perfecte. Divendres anem d\'excursió. Recordi signar l\'autorització.'],
    ['A', 'Ho faré avui mateix. Gràcies.']]},
  {id: 'porta', t: 'A la porta de l\'escola', e: '🏫', k: '#ef8a25', p: {A: ['Rania', 'l', '#d9488f'], B: ['Marina', 'r', '#2f9e5e']}, l: [
    ['A', 'Hola! Tu també portes els nens a aquesta escola?'],
    ['B', 'Sí, la meva filla fa segon. I tu?'],
    ['A', 'El meu fill també fa segon! Es diu Youssef.'],
    ['B', 'Ah, en Youssef! La meva filla me\'n parla molt.'],
    ['A', 'A quina hora surten avui?'],
    ['B', 'A les quatre i mitja. Avui no hi ha extraescolars.'],
    ['A', 'Gràcies! Ens veiem a la sortida.']]}]},

rutina: {t: 'La rutina diària', k: '#7a5cf0', d: [
  {id: 'dia', t: 'Un dia normal', e: '⏰', k: '#7a5cf0', p: {A: ['Leila', 'l', '#d9488f'], B: ['Pere', 'r', '#2f9e5e']}, l: [
    ['B', 'Leila, com és un dia normal per a tu?'],
    ['A', 'Em llevo a les sis i mitja, em dutxo i esmorzo.'],
    ['B', 'Tan d\'hora!'],
    ['A', 'Sí, perquè a les vuit començo a treballar.'],
    ['B', 'I a la tarda?'],
    ['A', 'A les tres plego. Vaig a buscar els nens a l\'escola i després fem els deures.'],
    ['B', 'I a la nit?'],
    ['A', 'Sopem a les nou i ens n\'anem a dormir a les onze.']]},
  {id: 'capset', t: 'El cap de setmana', e: '🛋️', k: '#2f9e5e', p: {A: ['Pere', 'l', '#2f9e5e'], B: ['Leila', 'r', '#d9488f']}, l: [
    ['B', 'I tu, Pere, què fas el cap de setmana?'],
    ['A', 'El dissabte em llevo tard i vaig al mercat.'],
    ['B', 'I a la tarda?'],
    ['A', 'Jugo a futbol amb els amics.'],
    ['B', 'I el diumenge?'],
    ['A', 'El diumenge dino a casa dels meus pares i després descanso.']]}]},

persona: {t: 'Descriure una persona', k: '#c2410c', d: [
  {id: 'germana', t: 'Com és la teva germana?', e: '🧑', k: '#c2410c', p: {A: ['Clara', 'l', '#d9488f'], B: ['Musa', 'r', '#2f9e5e']}, l: [
    ['A', 'Musa, demà ve la teva germana, oi? Com és?'],
    ['B', 'És alta i prima, i té els cabells llargs i negres.'],
    ['A', 'Porta ulleres?'],
    ['B', 'Sí, unes ulleres rodones.'],
    ['A', 'I de caràcter, com és?'],
    ['B', 'És molt simpàtica i riallera. I parla molt!'],
    ['A', 'Doncs segur que ens farem amigues.']]},
  {id: 'perdut', t: 'He perdut el meu fill', e: '🚸', k: '#3d7bf0', p: {A: ['Zahra', 'l', '#d9488f'], B: ['Agent', 'r', '#e08a1e']}, l: [
    ['A', 'Si us plau, m\'ajudi! No trobo el meu fill.'],
    ['B', 'Tranquil·la, el trobarem. Com és?'],
    ['A', 'Té cinc anys. És baixet i té els cabells curts i arrissats.'],
    ['B', 'Com va vestit?'],
    ['A', 'Porta uns pantalons blaus i una samarreta vermella.'],
    ['B', 'Ah! Hi ha un nen així al punt d\'informació.'],
    ['A', 'Moltes gràcies! Quin ensurt!']]}]},

esplai: {t: 'A l\'esplai o al gimnàs', k: '#2f9e5e', d: [
  {id: 'gimnas', t: 'M\'apunto al gimnàs', e: '🏃', k: '#2f9e5e', p: {A: ['Tariq', 'l', '#2f9e5e'], B: ['Recepcionista', 'r', '#e08a1e']}, l: [
    ['A', 'Hola, bon dia. Voldria apuntar-me al gimnàs.'],
    ['B', 'Molt bé. Quina quota vol: matí o tot el dia?'],
    ['A', 'Quant costa la de tot el dia?'],
    ['B', 'Trenta euros al mes.'],
    ['A', 'Hi ha piscina?'],
    ['B', 'Sí, i també classes de ioga i de bicicleta.'],
    ['A', 'Perfecte. Què he de portar?'],
    ['B', 'El document d\'identitat i el número del compte del banc.']]},
  {id: 'esplai', t: 'Apuntem la filla a l\'esplai', e: '⛺', k: '#ef8a25', p: {A: ['Neha', 'l', '#d9488f'], B: ['Monitor', 'r', '#2f9e5e']}, l: [
    ['A', 'Hola. Voldria apuntar la meva filla a l\'esplai.'],
    ['B', 'Molt bé! Quants anys té?'],
    ['A', 'Vuit anys.'],
    ['B', 'Ens trobem els dissabtes a la tarda, de quatre a set.'],
    ['A', 'Què hi fan?'],
    ['B', 'Juguem, fem tallers i, de vegades, sortim d\'excursió.'],
    ['A', 'Li agradarà molt! Què he d\'omplir?'],
    ['B', 'Aquest full d\'inscripció i la targeta sanitària de la nena.']]}]},

veterinari: {t: 'Al veterinari', k: '#8a5a2b', d: [
  {id: 'gos', t: 'El gos no menja', e: '🐕', k: '#8a5a2b', p: {A: ['Ana', 'l', '#d9488f'], B: ['Veterinari', 'r', '#e08a1e']}, l: [
    ['B', 'Bon dia. Què li passa al gos?'],
    ['A', 'Des d\'ahir no menja i està molt cansat.'],
    ['B', 'Quants anys té?'],
    ['A', 'Té deu anys. Es diu Rocky.'],
    ['B', 'A veure, Rocky… Té una mica de febre.'],
    ['A', 'És greu?'],
    ['B', 'No sembla greu. Li donaré un medicament i torni d\'aquí a tres dies.'],
    ['A', 'Moltes gràcies.']]},
  {id: 'vacuna', t: 'La vacuna del gat', e: '🐈', k: '#3d7bf0', p: {A: ['Hugo', 'l', '#2f9e5e'], B: ['Veterinària', 'r', '#e08a1e']}, l: [
    ['A', 'Bon dia. Venim a posar la vacuna a la gata.'],
    ['B', 'Molt bé. Com es diu?'],
    ['A', 'Es diu Lluna. Té un any.'],
    ['B', 'Porta la cartilla de vacunes?'],
    ['A', 'Sí, aquí la té.'],
    ['B', 'Ja està. La Lluna s\'ha portat molt bé!'],
    ['A', 'Quan hem de tornar?'],
    ['B', 'D\'aquí a un any.']]}]},

plans: {t: 'Plans de cap de setmana', k: '#ef8a25', d: [
  {id: 'excursio', t: 'Anem d\'excursió?', e: '🧺', k: '#ef8a25', p: {A: ['Kenji', 'l', '#2f9e5e'], B: ['Núria', 'r', '#d9488f']}, l: [
    ['A', 'Núria, què fas aquest cap de setmana?'],
    ['B', 'Encara no ho sé. Per què?'],
    ['A', 'Anem d\'excursió a la muntanya diumenge?'],
    ['B', 'Bona idea! On anem?'],
    ['A', 'Al Montseny. Podem dinar al bosc.'],
    ['B', 'Perfecte. Jo porto entrepans i fruita.'],
    ['A', 'I jo, aigua. Passo a buscar-te a les nou?'],
    ['B', 'D\'acord. Fins diumenge!']]},
  {id: 'cine', t: 'Anem al cinema?', e: '🎬', k: '#7a5cf0', p: {A: ['Mariam', 'l', '#d9488f'], B: ['Lluís', 'r', '#2f9e5e']}, l: [
    ['A', 'Lluís, vols venir al cinema dissabte?'],
    ['B', 'Dissabte no puc, treballo. I diumenge?'],
    ['A', 'Diumenge també em va bé.'],
    ['B', 'Quina pel·lícula vols veure?'],
    ['A', 'Una comèdia. Diuen que fa riure molt.'],
    ['B', 'Molt bé. A quina hora quedem?'],
    ['A', 'A les sis, davant del cinema.'],
    ['B', 'Fet. Fins diumenge!']]}]},

temps: {t: 'Parlar del temps', k: '#3d7bf0', d: [
  {id: 'fred', t: 'Quin fred!', e: '🥶', k: '#3d7bf0', p: {A: ['Imran', 'l', '#2f9e5e'], B: ['Montse', 'r', '#d9488f']}, l: [
    ['B', 'Bon dia! Quin fred que fa avui!'],
    ['A', 'Sí, molt. Al meu país mai fa tant de fred.'],
    ['B', 'De debò? D\'on ets?'],
    ['A', 'Del Pakistan. Allà fa molta calor a l\'estiu.'],
    ['B', 'Doncs abriga\'t bé. Diuen que demà nevarà a la muntanya.'],
    ['A', 'Neu! Mai l\'he vista de prop.'],
    ['B', 'Doncs has d\'anar a veure-la!']]},
  {id: 'pluja', t: 'Plourà demà?', e: '☂️', k: '#2f9e5e', p: {A: ['Carla', 'l', '#d9488f'], B: ['Adil', 'r', '#2f9e5e']}, l: [
    ['A', 'Adil, saps quin temps farà demà?'],
    ['B', 'A la tele han dit que plourà a la tarda.'],
    ['A', 'Quina llàstima! Volia anar a la platja.'],
    ['B', 'Al matí farà sol. Pots anar-hi d\'hora.'],
    ['A', 'Bona idea. I portaré el paraigua, per si un cas.'],
    ['B', 'Molt bé pensat!']]}]}
};
