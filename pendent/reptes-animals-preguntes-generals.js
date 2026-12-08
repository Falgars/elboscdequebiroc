// Preguntes generals d'Animals (prova del 8-12-2026), guardades per repartir-les a les rondes A la granja, Al bosc, A la sabana, Els petits animals
  const R = [[
    ['Quin animal fa «mu»?', 0, [['🐄', 'la vaca'], ['🐶', 'el gos'], ['🐔', 'la gallina'], ['🐷', 'el porc']]],
    ['Quin animal fa «bub, bub»?', 1, [['🐈', 'el gat'], ['🐶', 'el gos'], ['🐑', "l'ovella"], ['🦆', "l'ànec"]]],
    ['Quin animal té el coll més llarg?', 1, [['🐘', "l'elefant"], ['🦒', 'la girafa'], ['🐊', 'el cocodril'], ['🐒', 'el mico']]],
    ['Quin animal pon ous?', 2, [['🐕', 'el gos'], ['🐄', 'la vaca'], ['🐔', 'la gallina'], ['🐈', 'el gat']]],
    ['Quin animal viu a l’aigua?', 0, [['🐟', 'el peix'], ['🐈', 'el gat'], ['🐎', 'el cavall'], ['🐑', "l'ovella"]]],
    ['Quin animal té trompa?', 0, [['🐘', "l'elefant"], ['🦁', 'el lleó'], ['🐻', "l'os"], ['🐇', 'el conill']]],
    ['Quin animal vola?', 0, [['🐦', "l'ocell"], ['🐄', 'la vaca'], ['🐖', 'el porc'], ['🐢', 'la tortuga']]],
    ['Quin animal ens dona llana?', 0, [['🐑', "l'ovella"], ['🐔', 'la gallina'], ['🐕', 'el gos'], ['🐈', 'el gat']]],
    ['Quin animal porta la casa a sobre?', 0, [['🐢', 'la tortuga'], ['🐇', 'el conill'], ['🐒', 'el mico'], ['🐄', 'la vaca']]],
    ['Quin animal té les orelles molt llargues?', 0, [['🐇', 'el conill'], ['🐟', 'el peix'], ['🐍', 'la serp'], ['🐔', 'la gallina']]]
  ], [
    ['Quantes potes té una aranya?', 2, [['', 'quatre'], ['', 'sis'], ['', 'vuit'], ['', 'deu']]],
    ['Quantes potes té una gallina?', 1, [['', 'una'], ['', 'dues'], ['', 'tres'], ['', 'quatre']]],
    ['Quin animal del mar és un mamífer?', 0, [['🐬', 'el dofí'], ['🦈', 'el tauró'], ['🐙', 'el pop'], ['🐟', 'el peix']]],
    ['Què menja una vaca?', 0, [['🌿', "l'herba"], ['🥩', 'la carn'], ['🐟', 'el peix'], ['🍫', 'la xocolata']]],
    ['Quin animal fa la mel?', 0, [['🐝', "l'abella"], ['🦋', 'la papallona'], ['🐜', 'la formiga'], ['🐞', 'la marieta']]],
    ['Quin animal dorm gran part de l’hivern?', 0, [['🐻', "l'os"], ['🐕', 'el gos'], ['🐎', 'el cavall'], ['🐄', 'la vaca']]],
    ['Quin animal té ratlles blanques i negres?', 0, [['🦓', 'la zebra'], ['🐴', 'el cavall'], ['🦒', 'la girafa'], ['🐆', 'el lleopard']]],
    ['Com es diu la cria de la gallina?', 0, [['', 'el pollet'], ['', 'el vedell'], ['', 'el xai'], ['', 'el garrí']]],
    ['Quin animal porta la cria en una bossa?', 0, [['🦘', 'el cangur'], ['🐻', "l'os"], ['🐒', 'el mico'], ['🐘', "l'elefant"]]],
    ['Quin animal pot canviar de color?', 0, [['🦎', 'el camaleó'], ['🐸', 'la granota'], ['🐍', 'la serp'], ['🐢', 'la tortuga']]]
  ], [
    ['Quin és l’animal de terra més ràpid?', 0, [['🐆', 'el guepard'], ['🐎', 'el cavall'], ['🦁', 'el lleó'], ['🐇', 'el conill']]],
    ['Quin animal dorm penjat cap per avall?', 0, [['🦇', 'el ratpenat'], ['🦉', "l'òliba"], ['🐒', 'el mico'], ['🐿️', "l'esquirol"]]],
    ['Com es diu la cria de la vaca?', 1, [['', 'el poltre'], ['', 'el vedell'], ['', 'el xai'], ['', 'el garrí']]],
    ['Quin és l’animal més gran del món?', 1, [['🐘', "l'elefant"], ['🐋', 'la balena blava'], ['🦒', 'la girafa'], ['🦈', 'el tauró']]],
    ['Quin d’aquests animals és un amfibi?', 0, [['🐸', 'la granota'], ['🐍', 'la serp'], ['🐢', 'la tortuga'], ['🦎', 'la sargantana']]],
    ['Quin d’aquests animals NO és un mamífer?', 0, [['🐧', 'el pingüí'], ['🦇', 'el ratpenat'], ['🐬', 'el dofí'], ['🐋', 'la balena']]],
    ['Quants cors té un pop?', 2, [['', 'un'], ['', 'dos'], ['', 'tres'], ['', 'quatre']]],
    ['Quin ocell pot girar el cap gairebé del tot?', 0, [['🦉', "l'òliba"], ['🐔', 'la gallina'], ['🦆', "l'ànec"], ['🐦', 'el pardal']]],
    ['Quin és l’ocell més gran del món?', 0, [['', "l'estruç"], ['', "l'àliga"], ['', 'el cigne'], ['', 'el flamenc']]],
    ['Quantes potes té un insecte?', 1, [['', 'quatre'], ['', 'sis'], ['', 'vuit'], ['', 'deu']]]
  ]];
