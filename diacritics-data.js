// ELS DIACRÍTICS (23-12-2026). Llista oficial de l'IEC (Ortografia catalana, 2016): NOMÉS 15 paraules d'una síl·laba porten accent diacrític:
// bé/be, déu/deu, és/es, mà/ma, més/mes, món/mon, pèl/pel, què/que, sé/se, sí/si, sòl/sol, són/son, té/te, ús/us, vós/vos.
// (Comprovat a iec.cat i al Llibre d'estil de la UB, 23-12-2026.) Les paraules que abans en portaven (dona, molt, net, os…) ja no en porten.
// a = amb accent, b = sense; ea/eb = dibuix (només si es pot dibuixar sense dubte); ga/gb = què vol dir; fa/fb = frase d'exemple (originals). Per revisar per ella.
// «déu» i «vós» surten a la teoria (llista completa) però no als exercicis.
window.DIA = [
  {a: 'bé', b: 'be', ea: '👍', eb: '🐑', ga: 'correcte, molt bo', gb: 'xai petit', fa: 'Ho fas molt bé.', fb: 'El be menja herba.'},
  {a: 'té', b: 'te', eb: '🍵', ga: 'del verb tenir', gb: 'una beguda calenta', fa: 'La Maria té dos fills.', fb: 'Vull un te calent.'},
  {a: 'és', b: 'es', ga: 'del verb ser', gb: 'es renta, es vesteix…', fa: 'El meu pare és metge.', fb: 'La nena es renta les mans.'},
  {a: 'mà', b: 'ma', ea: '✋', ga: 'part del cos', gb: 'ma mare, ma germana', fa: 'Dona’m la mà.', fb: 'Avui ve ma germana.'},
  {a: 'més', b: 'mes', ea: '➕', eb: '🗓️', ga: 'més quantitat', gb: 'gener, febrer… són mesos', fa: 'Vull més aigua.', fb: 'El mes de maig fa bon temps.'},
  {a: 'món', b: 'mon', ea: '🌍', ga: 'la Terra', gb: 'mon pare, mon germà', fa: 'Vull viatjar pel món.', fb: 'Avui ve mon germà.'},
  {a: 'pèl', b: 'pel', ga: 'cabell, pèl del gat', gb: 'per + el', fa: 'Hi ha un pèl a la sopa.', fb: 'Passejo pel parc.'},
  {a: 'què', b: 'que', ga: 'per preguntar', gb: 'per unir frases', fa: 'No sé què vols.', fb: 'Diu que vindrà demà.'},
  {a: 'sé', b: 'se', ga: 'del verb saber', gb: 'se’n va', fa: 'No ho sé.', fb: 'El nen se’n va a casa.'},
  {a: 'sí', b: 'si', ga: 'per dir que sí', gb: 'si plou…', fa: 'Ell diu que sí.', fb: 'Si plou, no sortim.'},
  {a: 'sòl', b: 'sol', eb: '☀️', ga: 'el terra', gb: 'el sol del cel', fa: 'El sòl de la cuina està fred.', fb: 'Avui fa sol.'},
  {a: 'són', b: 'son', eb: '😴', ga: 'del verb ser', gb: 'ganes de dormir', fa: 'Ells són amics.', fb: 'Tinc molta son.'},
  {a: 'ús', b: 'us', ga: 'fer servir una cosa', gb: 'us espero (a vosaltres)', fa: 'L’ús del casc és obligatori.', fb: 'Us espero a casa.'}
];
// LA TEORIA (el cofre). ex: «paraula|explicació».
window.DIA_REGLA = [
  {t: 'Algunes paraules d’<b>una síl·laba</b><br>s’escriuen igual que una altra<br>però volen dir una cosa diferent.', ex: ['té|del verb tenir', 'te|🍵'], v: "Algunes paraules d'una síl·laba s'escriuen igual que una altra, però volen dir una cosa diferent. Té. Te."},
  {t: 'Per distingir-les, una porta<br>l’<b>accent diacrític</b>.', ex: ['bé|👍', 'be|🐑'], v: "Per distingir-les, una porta l'accent diacrític. Bé. Be."},
  {t: 'Només n’hi ha <b>15</b>. Les primeres:', ex: ['bé · be', 'déu · deu', 'és · es', 'mà · ma', 'més · mes'], v: 'Només n’hi ha quinze. Bé, be. Déu, deu. És, es. Mà, ma. Més, mes.'},
  {t: 'Continuem:', ex: ['món · mon', 'pèl · pel', 'què · que', 'sé · se', 'sí · si'], v: 'Món, mon. Pèl, pel. Què, que. Sé, se. Sí, si.'},
  {t: 'I les últimes:', ex: ['sòl · sol', 'són · son', 'té · te', 'ús · us', 'vós · vos'], v: 'Sòl, sol. Són, son. Té, te. Ús, us. Vós, vos.'},
  {t: 'Les altres paraules d’una síl·laba<br><b>no</b> porten accent.', ex: ['molt', 'net', 'os'], v: "Les altres paraules d'una síl·laba no porten accent. Per exemple, molt, net, os."}
];
