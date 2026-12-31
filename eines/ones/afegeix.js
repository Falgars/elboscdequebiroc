// 31-12-2026: afegeix els mamífers per hàbitats i el restaurant a Cops de vent i a Lletres que volen (els 19 mamífers de m20 passen al seu hàbitat). Es pot tornar a passar.
const fs = require('fs'), R = __dirname + '/../../'; global.window = {}; for (const f of ['reptes-vent-data.js', 'reptes-vent-dib.js', 'reptes-volen-data.js']) eval(fs.readFileSync(R + f, 'utf8'));
const N = JSON.parse(fs.readFileSync(__dirname + '/nous.json')), V = window.VENT, DB = window.VENT_DIB, O = window.VOLEN, cap = f => fs.readFileSync(R + f, 'utf8').split('\nwindow.')[0];
Object.assign(window.VENT_NOM, {mgr: 'Mamífers de casa i de granja', mbo: 'Mamífers del bosc', mse: 'Mamífers de la selva', msa: 'Mamífers de la sabana', mma: 'Mamífers del mar i del gel', mde: 'Mamífers del desert', rcl20: 'El restaurant', rtr20: 'El restaurant'});
let a = 0, b = 0;
for (const k in N) { const [t, w] = k.split('|'); if (w === 'el porc') continue; const m = w.match(/^(el |la |els |les |l’)(.*)$/), s = m[2], n = [...s].length;
  const v = V.find(x => x[2] === s && (x[0] === 'm20' || x[0] === t)); if (v) v[0] = t; else if (!V.some(x => x[2] === s) && !/[ ·]/.test(s) && n >= 3 && n <= 11) { V.push([t, m[1], s]); a++; }
  if (V.some(x => x[0] === t && x[2] === s)) DB[t + '|' + s] = N[k];
  const o = O.find(x => x[0] === w); if (o) { if (o[2] === 'm20') o[2] = t; } else if (!/[ ·]/.test(s) && n >= 3 && n <= 8 && !/^(propina|reserva|comanda|barra|cuina|compte|carta|horari|beguda|postres|uniforme|aigüera)$/.test(s)) { O.push([w, N[k], t]); b++; } }
const esc = (f, t) => fs.writeFileSync(R + f, cap(f) + '\n' + t);
esc('reptes-vent-data.js', 'window.VENT_NOM = ' + JSON.stringify(window.VENT_NOM) + ';\nwindow.VENT = ' + JSON.stringify(V) + ';\n'); esc('reptes-vent-dib.js', 'window.VENT_DIB = ' + JSON.stringify(DB) + ';\n'); esc('reptes-volen-data.js', 'window.VOLEN = ' + JSON.stringify(O) + ';\n'); console.log('vent +' + a, V.length, 'volen +' + b, O.length, V.filter(x => x[0] === 'm20').length);
