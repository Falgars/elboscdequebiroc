// PORTA DEL BOSC (21-12-2026, ella): mentre l'app està EN CONSTRUCCIÓ, només hi entra qui sap el secret:
// tocar 10 vegades la lluna de la portada (28-12-2026; abans, 6 vegades una cuca de llum). El mòbil ho recorda (localStorage 'quebiroc-porta-lluna'; v532: nom nou, perquè qui havia entrat amb el secret vell hagi de fer el nou).
// Qualsevol pàgina de dins, sense el secret, torna a la portada. (Per obrir l'app a tothom: posar OBERTA = true.)
(function () {
  var OBERTA = false;
  if (OBERTA) return;
  try { if (localStorage.getItem('quebiroc-porta-lluna') === '1') return; } catch (e) { return; }
  location.replace('index.html');
})();

// ★ VAL PER A TOTS ELS TECLATS, ELS D'ARA I ELS FUTURS (ella): una pàgina nova només ha de carregar porta.js al <head>, com totes.
// SENSE MENÚ DE COPIAR (27-12-2026, ella; v510): si el dit es queda un moment damunt d'una lletra, un botó o un dibuix, el mòbil obria «Copia · Comparteix · ⋮».
// A tota l'app es treu (seleccionar text, menú del dit llarg i zoom amb dos tocs ràpids). MENYS als diàlegs de Comunicació: allà copiar una frase pot servir a l'alumne (p. ex. per traduir-la).
(function () {
  var txt = /comunicacio-/.test(location.pathname);   // als diàlegs, el text es pot copiar; els botons i els teclats, mai
  var st = document.createElement('style');
  st.textContent = (txt ? 'button,button *,[role=button],[role=button] *,.k,svg,img{' : 'html,body,body *{') + '-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent}button,a,[role=button]{touch-action:manipulation}input,textarea{-webkit-user-select:text!important;user-select:text!important}';
  (document.head || document.documentElement).appendChild(st);
  document.addEventListener('contextmenu', function (e) { var q = e.target.closest ? e.target : document.body; if (q.closest('input,textarea') || (txt && !q.closest('button,[role=button],.k,svg,img'))) return; e.preventDefault(); });
  // DIT LENT: si el dit s'hi queda més de mig segon, el mòbil no ho compta com un toc i la lletra no s'escrivia. Ara, en aixecar el dit (sense haver-lo mogut), també compta.
  var b = null, t = 0, x = 0, y = 0, fet = false;
  document.addEventListener('touchstart', function (e) { b = null; if (e.touches.length !== 1) return; b = e.target.closest && e.target.closest('button,a[href],[role=button]'); t = Date.now(); x = e.touches[0].clientX; y = e.touches[0].clientY; fet = false; }, {passive: true, capture: true});
  document.addEventListener('touchcancel', function () { b = null; }, true);
  document.addEventListener('click', function () { fet = true; }, true);
  document.addEventListener('touchend', function (e) { var q = b, p = e.changedTouches[0]; b = null; if (!q || Date.now() - t < 450 || Math.abs(p.clientX - x) > 14 || Math.abs(p.clientY - y) > 14) return;
    setTimeout(function () { if (!fet && q.isConnected && !q.disabled) q.click(); }, 80); }, {passive: true, capture: true});
})();
