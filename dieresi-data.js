// LA DIÈRESI (23-12-2026). Regles de l'Ortografia catalana de l'IEC (2016).
// r = per què porta dièresi: 'u' = la u sona (gü, qü davant de e, i) · 'h' = dues vocals en síl·labes diferents (hiat). s = síl·labes; e = dibuix. Per revisar per ella.
window.DIE = [
  {s: 'pin-güí', r: 'u', e: '🐧'}, {s: 'ai-gües', r: 'u', e: '💧'}, {s: 'llen-gües', r: 'u', e: '👅'}, {s: 'pa-rai-gües', r: 'u', e: '☂️'},
  {s: 'qües-ti-ó', r: 'u', e: '❓'}, {s: 'un-güent', r: 'u', e: '🧴'}, {s: 'pin-güins', r: 'u', e: '🐧'},
  {s: 'ra-ïm', r: 'h', e: '🍇'}, {s: 'pa-ï-sos', r: 'h', e: '🌍'}, {s: 've-ï-na', r: 'h', e: '👩'}, {s: 'o-ï-da', r: 'h', e: '👂'},
  {s: 'ru-ï-na', r: 'h', e: '🏚️'}, {s: 'lla-üt', r: 'h', e: '⛵'}, {s: 'pro-te-ï-na', r: 'h', e: '🥚'}, {s: 've-ïns', r: 'h', e: '🏘️'}
];
// paraules ben escrites SENSE dièresi (per triar «quina en porta»)
window.DIE_NO = [
  {s: 'gui-tar-ra', e: '🎸'}, {s: 'es-qui-rol', e: '🐿️'}, {s: 'ai-gua', e: '💧'}, {s: 'qua-tre', e: '4️⃣'}, {s: 'noi', e: '👦'},
  {s: 'cui-na', e: '🍳'}, {s: 'boi-ra', e: '🌫️'}, {s: 'pa-ís', e: '🌍'}, {s: 've-í', e: '👨'}, {s: 'llen-gua', e: '👅'}, {s: 'for-mi-ga', e: '🐜'}
];
// singular ↔ plural (joc de parelles): l'accent i la dièresi s'alternen
window.DIE_PAR = [['país', 'països'], ['veí', 'veïns'], ['aigua', 'aigües'], ['llengua', 'llengües'], ['paraigua', 'paraigües'], ['pingüí', 'pingüins'], ['veïna', 'veïnes'], ['ruïna', 'ruïnes'], ['raïm', 'raïms'], ['oïda', 'oïdes']];
// LA TEORIA (el cofre)
window.DIE_REGLA = [
  {t: 'La <b>dièresi</b> són dos puntets<br>damunt de la <b>u</b> o de la <b>i</b>.', vw: 'ü ï', ex: ['pingüí', 'raïm'], v: 'La dièresi són dos puntets damunt de la u o de la i. Pingüí. Raïm.'},
  {t: 'Amb <b>gü</b> i <b>qü</b> (davant de e, i),<br>la dièresi vol dir que <b>la u sona</b>.', ex: ['pingüí', 'aigües', 'qüestió'], v: 'Amb gü i qü, davant de e i de i, la dièresi vol dir que la u sona. Pingüí. Aigües. Qüestió.'},
  {t: 'Si la u <b>no sona</b>,<br>no hi ha dièresi.', ex: ['guitarra', 'esquirol'], v: 'Si la u no sona, no hi ha dièresi. Guitarra. Esquirol.'},
  {t: 'Davant de <b>a</b> i de <b>o</b> no cal:<br>la u ja sona.', ex: ['aigua', 'quatre'], v: 'Davant de a i de o no cal: la u ja sona. Aigua. Quatre.'},
  {t: 'La dièresi també separa<br>dues vocals que van en<br><b>síl·labes diferents</b>.', ex: ['ra-ïm', 've-ï-na'], v: 'La dièresi també separa dues vocals que van en síl·labes diferents. Raïm. Veïna.'},
  {t: 'Si les dues vocals van<br>en <b>una sola síl·laba</b>, no n’hi ha.', ex: ['noi', 'cui-na'], v: "Si les dues vocals van en una sola síl·laba, no n'hi ha. Noi. Cuina."},
  {t: 'Si hi ha <b>accent</b>,<br>no posem dièresi.', ex: ['pa-ís', 'pa-ï-sos'], v: 'Si hi ha accent, no posem dièresi. País, amb accent. Països, amb dièresi.'},
  {t: '<b>Excepcions</b>: no en porten<br>algunes formes dels verbs en <b>-uir</b><br>(conduir, conduint, conduirà)<br>ni les paraules en <b>-isme</b> i <b>-ista</b>.', ex: ['conduir', 'conduint', 'egoisme'], v: 'Excepcions: no porten dièresi algunes formes dels verbs acabats en u i erra, com conduir, conduint i conduirà, ni les paraules acabades en isme i ista, com egoisme.'}
];
