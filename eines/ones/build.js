// «ON ÉS?» (Seguim jugant): fa reptes-ones-data.js. node eines/ones/build.js   (nous.json = dibuixos dels temes nous, trets de colors-llista.html)
// Cada línia: GRUP de dibuixos que s'assemblen o que poden dir-se igual: a la graella, MAI dos del mateix grup alhora. «-» = no es confonen amb res.
const fs = require('fs'); global.window = {}; require('../../reptes-vent-dib.js'); const A = {...window.VENT_DIB}, N = JSON.parse(fs.readFileSync(__dirname + '/nous.json'));
for (const k in N) { const [t, w] = k.split('|'); A[t + '|' + w.replace(/^(el|la|els|les) |^l’/, '')] = N[k]; }
const L = `
- car16 el sushi;car16 la broqueta
carn car16 la carn;car16 el pollastre;car16 la costella
peix car16 el peix;px20 el tauró;px20 el rap;px20 la rajada
marisc px20 la gamba;car16 el cranc;car16 la llagosta;px20 el calamar;px20 el pop
roig fru20 la poma;ver20 el tomàquet;fru20 la magrana
taronja fru20 la taronja;fru20 el préssec;fru20 el mango;ver20 la carbassa
lila fru20 el raïm;fru20 els nabius=nabiu;fru20 la figa;fru20 la pruna;ver20 l’albergínia
- fru20 el plàtan;fru20 la pera;fru20 la maduixa;fru20 la síndria;fru20 la llimona;fru20 la pinya;fru20 la cirera;fru20 el kiwi;fru20 el coco;fru20 l’alvocat
- ver20 la pastanaga;ver20 la patata;ver20 la ceba;ver20 l’all;ver20 el cogombre;ver20 el rave;ver20 els pèsols;ver20 les mongetes
fulles ver20 l’enciam;ver20 la col;ver20 el bròquil;fru20 el meló;ver20 el porro
pebrot ver20 el pebrot;ver20 el bitxo
got men20 la llet;cui20 el got
bol men20 l’arròs;men20 l’amanida;cui20 el bol
olla men20 la sopa;rtr20 l’olla
tassa men20 el cafè;cui20 la tassa;cui20 la tetera
pastis men20 el pastís;rcl20 les postres
entrepa men20 l’entrepà;car16 l’hamburguesa;rcl20 el pa
- men20 el formatge;men20 la pasta;men20 el suc;men20 la galeta;men20 la xocolata;men20 el gelat;men20 la mantega;men20 la sal;men20 la mel;men20 la pizza
diners bot20 la moneda;bot20 el bitllet;bot20 la targeta;rcl20 el compte;rtr20 la caixa
- bot20 el carro;bot20 la balança
edifici bot20 la fleca;bot20 la fruiteria;bot20 la carnisseria;bot20 la peixateria;bot20 la sabateria;bot20 la perruqueria;ci20 l’hospital;ci20 la farmàcia;ci20 l’escola;ci20 el mercat
- rcl20 el plat;cui20 la cullera;cui20 la forquilla;rtr20 la paella;cui20 l’aixeta;cui20 la torradora;rtr20 la safata;rcl20 el tovalló;rtr20 el davantal;cui20 el ganivet
nevera rtr20 la nevera;rtr20 el congelador
forn rtr20 el forn;cui20 el microones
ampolla cui20 l’ampolla;rcl20 la beguda
rentar rtr20 el rentaplats;hab20 la rentadora
netejar rtr20 l’escombra;rtr20 la fregona;jar16 el rasclet
drap rtr20 el drap;hab20 la tovallola
gent rtr20 el cuiner;rtr20 el cambrer
menu rcl20 la carta;rcl20 el menú;mat20 la pissarra
taula rcl20 la taula;jar16 el banc;llo16 el despatx
- mjd20 la cadira;mjd20 el sofà;mjd20 la televisió;mjd20 el llum;mjd20 el quadre;mjd20 la finestra;mjd20 la cortina;mjd20 el gerro;mjd20 la xemeneia;mjd20 la ràdio;mjd20 el telèfon;mjd20 el radiador
porta mjd20 la porta;hab20 l’armari;hab20 el calaix
llibre mat20 el llibre;mat20 la llibreta;mjd20 l’estanteria
hora k20 el rellotge;hab20 el despertador;mes20 el cronòmetre;rtr20 l’horari
dutxa hab20 la dutxa;jar16 la regadora
- hab20 el llit;hab20 la banyera;hab20 el vàter;hab20 el mirall;hab20 el sabó;hab20 la pinta;hab20 el penjador;jar16 la piscina
- jar16 la pala;jar16 la tanca;jar16 la mànega;jar16 la font;jar16 el carretó;jar16 el gronxador
flor flo20 la rosa;flo20 la margarida;flo20 el gira-sol;flo20 la tulipa;flo20 l’hepàtica;mjd20 la planta
arbre jar16 l’arbre;arb20 la palmera;arb20 l’avet;nat20 l’illa;arb20 el taronger;arb20 la pomera
escriure mat20 el llapis;mat20 el bolígraf;mat20 el pinzell
- mat20 la goma;mat20 les tisores;mat20 el regle;mat20 l’estoig;mat20 la cola;mat20 la calculadora;mat20 l’ordinador;mat20 la carpeta;mat20 el clip;mat20 la xinxeta;mat20 el full
bossa mat20 la motxilla;k20 la bossa;k20 la cartera;k20 el moneder
- llo16 l’ascensor;llo16 l’escala;ci20 el semàfor;ci20 el pont
cami ci20 el carrer;nat20 el camí
- mes20 la pilota;mes20 la raqueta;mes20 la porteria;mes20 la medalla;mes20 el trofeu;mes20 el xiulet;mes20 la corda;mes20 les peses;mes20 els patins;afi20 la guitarra;afi20 el piano
roba r20 la samarreta;r20 la camisa;r20 el jersei;r20 la jaqueta;r20 l’abric;r20 el pijama;rtr20 l’uniforme
faldilla r20 la faldilla;r20 el vestit
peus r20 els mitjons;r20 les botes;r20 les sabates;r20 les bambes
barret k20 la gorra;k20 el barret;mes20 el casc
- r20 els pantalons;r20 el banyador;k20 la bufanda;k20 els guants;k20 el cinturó;k20 les ulleres;k20 la corbata;k20 les arracades;k20 l’anell
collaret k20 el collaret;k20 la polsera
paraigua k20 el paraigua;nat20 la platja
- cos20 l’ull;cos20 l’orella;cos20 el nas;cos20 la dent;cos20 el braç;cos20 el dit;cos20 el cor;cos20 el cervell
boca cos20 la boca;cos20 la llengua
cama cos20 la cama;cos20 el peu
pulmons cos20 els pulmons;sal20 la radiografia
- sal20 la injecció;sal20 el termòmetre;sal20 la tireta;sal20 la mascareta;sal20 l’estetoscopi
basto sal20 la crossa;sal20 el bastó
nuvol tm20 el núvol;tm20 la pluja;tm20 la tempesta;tm20 el llamp
- tm20 el sol;tm20 la neu;tm20 el gel;nat20 la pedra;nat20 la cova;nat20 el bolet;pla20 la gla;aro16 la canyella
munt nat20 la muntanya;nat20 el volcà;nat20 la glacera
aigua nat20 el riu;nat20 el mar;nat20 el llac;nat20 la cascada
cactus pla20 el cactus;nat20 el desert
cotxe tra20 el cotxe;tra20 el taxi
tren tra20 el tren;tra20 el metro;tra20 el tramvia
bus tra20 l’autobús;tra20 la furgoneta;sal20 l’ambulància
vaixell tra20 el vaixell;tra20 el veler
patinet tra20 el patinet;tra20 el monopatí
- tra20 la bicicleta;tra20 la moto;tra20 l’avió;tra20 el camió;tra20 l’helicòpter;tra20 el tractor;tra20 el coet
gall o20 la gallina;o20 el gall;o20 el pollet;o20 el paó
anec o20 l’ànec;o20 el cigne
ocell o20 el pardal;o20 el pit-roig;o20 el corb;o20 l’oreneta;o20 la gavina;o20 el colom
- o20 el mussol;o20 l’àguila;o20 el pingüí;o20 el lloro
potes o20 el flamenc;o20 l’estruç;o20 la cigonya
- ra16 la serp;ra16 la tortuga;ra16 el cocodril
llang ra16 el llangardaix;ra16 la iguana;ra16 el camaleó;ra16 la salamandra
granota ra16 la granota;ra16 el gripau
abella i20 l’abella;i20 la vespa;i20 la mosca
cuc i20 l’eruga;i20 el cuc;px20 l’anguila
escarabat i20 la marieta;i20 l’escarabat;i20 la panerola;i20 la paparra
- i20 la formiga;i20 la papallona;i20 el mosquit;i20 el cargol;i20 l’aranya;i20 el grill;i20 l’escorpí;i20 la libèl·lula
ca mgr el gos;mbo el llop;mbo la guineu;mde el fennec;mde el coiot;mde el xacal;mde la hiena
- mgr el gat;mgr el conill;mbo l’esquirol;mbo l’eriçó;mbo el rat-penat;mse el peresós;mse el lèmur;msa l’elefant;msa la girafa;mde el cangur;mde el suricata
vaca mgr la vaca;msa el búfal;msa el nyu
ovella mgr l’ovella;mgr el xai;mgr la cabra
cavall mgr el cavall;mgr l’ase;msa la zebra
os mbo l’ós bru;mma l’ós polar
ratoli mbo el ratolí;mbo el talp
cervol mbo el cérvol;mbo l’isard;mde la gasela;mde l’òrix
simi mse el mico;mse el goril·la;mse el ximpanzé;mse l’orangutan;msa el babuí
feli msa el lleó;mse el tigre;mse el jaguar;msa el guepard
nas mse el tapir;mse l’ós formiguer
rino msa el rinoceront;msa l’hipopòtam
cetaci mma el dofí;mma la balena;mma l’orca;mma el catxalot;mma la beluga;mma el narval
foca mma la foca;mma el lleó marí;mma la morsa
camell mde el camell;mde el dromedari
`;
const D = [], F = []; for (const l of L.trim().split('\n')) { const g = l.slice(0, l.indexOf(' ')); for (const x of l.slice(g.length + 1).split(';')) { const t = x.slice(0, x.indexOf(' ')), [w, k] = x.slice(t.length + 1).split('='), d = A[t + '|' + (k || w.replace(/^(el|la|els|les) |^l’/, ''))]; if (!d) F.push(x); else D.push([w, d, g === '-' ? '' : g]); } }
if (F.length) { console.log('SENSE DIBUIX:', F); process.exit(1); } const r = D.map(x => x[0]).filter((w, i, a) => a.indexOf(w) !== i); if (r.length) throw 'repetides ' + r; if (D.some(x => /porc/.test(x[0]))) throw 'porc';
fs.writeFileSync(__dirname + '/../../reptes-ones-data.js', '// FET per eines/ones/build.js (no tocar a mà): [paraula, dibuix, grup de semblants]\nwindow.ONES = ' + JSON.stringify(D) + ';\n'); console.log(D.length, 'paraules', new Set(D.map(x => x[2])).size - 1, 'grups', fs.statSync(__dirname + '/../../reptes-ones-data.js').size);
