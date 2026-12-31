// SILUETES (Seguim jugant): fa reptes-siluetes-data.js a partir dels dibuixos de Vocabulari. node eines/siluetes/build.js
// Només siluetes que es reconeixen soles en negre. G = grups (al Difícil, totes les siluetes són del mateix grup).
const fs = require('fs'); global.window = {}; require('../../reptes-vent-dib.js'); const V = window.VENT_DIB;
const em = e => V['o20|gall'].replace('🐓', e);
const G = {
 animals: ['m20:el gat,la vaca,el conill,el ratolí,l’elefant,la girafa,el mico,l’esquirol,el dofí,el rat-penat,la cabra,l’ovella', 'o20:l’ànec,el gall,el mussol,l’àguila,el flamenc,el cigne,el pingüí,l’estruç', 'ra16:la tortuga', 'px20:el tauró,el pop,la gamba', 'i20:la formiga,la papallona,el mosquit,el cargol,l’aranya,l’escorpí,la libèl·lula,el grill', '*:el cangur=🦘,el cérvol=🦌,l’eriçó=🦔'],
 transports: ['tra20:el cotxe,la bicicleta,la moto,l’avió,el vaixell,el camió,l’helicòpter,el patinet,el veler,el tractor,el coet,el monopatí,el tramvia'],
 casa: ['cui20:la cullera,la forquilla,el ganivet,la tetera,la tassa,l’olla', 'mjd20:la cadira,la taula,el sofà', 'hab20:el llit,la banyera,el vàter,el despertador,el penjador'],
 escola: ['mat20:les tisores,el clip,la xinxeta,el llibre,la motxilla,el pinzell', 'jar16:la pala,la regadora,el gronxador,el carretó,la font,la tanca', 'mes20:la raqueta,el trofeu,la medalla,les peses,la porteria,el xiulet', 'afi20:la guitarra'],
 roba: ['r20:la samarreta,els pantalons,el vestit,les botes', 'k20:la gorra,el barret,els guants,la bossa,les ulleres,el paraigua,la corbata,l’anell,la bufanda,el collaret'],
 menjar: ['fru20:la poma,el plàtan,la pera,el raïm,la pinya,la cirera,la síndria', 'ver20:la pastanaga,el pebrot,el bitxo', 'men20:el gelat,el formatge'],
 natura: ['tm20:el sol,la pluja,el núvol,la neu,el llamp', 'arb20:la palmera,l’avet', 'pla20:la flor,la gla,el cactus', 'nat20:el volcà,el bolet'],
 salut: ['cos20:la dent,el nas,el peu,el braç,el dit,el cor,la cama,els pulmons', 'sal20:l’ambulància,el termòmetre,l’estetoscopi,la crossa']};
const D = []; for (const g in G) for (const l of G[g]) { const i = l.indexOf(':'), t = l.slice(0, i); for (const x of l.slice(i + 1).split(',')) { const [w, e] = x.split('='), k = t + '|' + w.replace(/^(el|la|els|les) |^l’/, ''), d = e ? em(e) : V[k]; if (!d) throw k; D.push([w, d, g]); } }
if (new Set(D.map(x => x[0])).size !== D.length) throw 'repetida';
fs.writeFileSync(__dirname + '/../../reptes-siluetes-data.js', '// FET per eines/siluetes/build.js (no tocar a mà): [paraula, dibuix, grup]\nwindow.SILU = ' + JSON.stringify(D) + ';\n'); const n = {}; D.forEach(x => n[x[2]] = (n[x[2]] || 0) + 1); console.log(D.length, n);
