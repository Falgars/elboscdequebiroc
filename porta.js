// PORTA DEL BOSC (21-12-2026, ella): mentre l'app està EN CONSTRUCCIÓ, només hi entra qui sap el secret:
// tocar 6 vegades la cuca de llum més a prop de la lluna, a la portada. El mòbil ho recorda (localStorage 'quebiroc-porta').
// Qualsevol pàgina de dins, sense el secret, torna a la portada. (Per obrir l'app a tothom: posar OBERTA = true.)
(function () {
  var OBERTA = false;
  if (OBERTA) return;
  try { if (localStorage.getItem('quebiroc-porta') === '1') return; } catch (e) { return; }
  location.replace('index.html');
})();
