// Service worker del Bosc de Quebiroc: xarxa primer, memòria cau si no hi ha connexió.
const CACHE = 'quebiroc-v630';
const CORE = ['portada-icona.webp', 'guia-bosc-off.webp', 'guia-bosc-on.webp', './', './index.html', './avis.html', './lletres/lletres.css', './lletres/Quicksand.ttf', './paisatge.html', './simbols.js', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', './icons/icon.svg', './numeros.html', './memory.html', './apren.html', './jocs.html', './vocabulari.html', './comunicacio.html', './comunicacio-presentacio.html', './comunicacio-aficions.html', './comunicacio-botiga.html', './comunicacio-restaurant.html', './comunicacio-dialeg.html', './comunicacio-dialegs.js', './com-marques.js', './cami-video.js', './gramatica.html', './professional.html', './tabbar.js', './espurnes.js', './contrarellotge.html', './presentacio.html', './colors-data.js', './colors-pres.html', './colors-apren.html', './colors-joc.html', './colors-joc.js', './colors-llista.html', './colors-missio.js', './granja-data.js', './granja-pres.html', './granja-apren.html', './granja-joc.html', './granja-joc.js', './tema.js', './nombres10-data.js', './nombres20-data.js', './nombres100-data.js', './nombresalt-data.js', './colors-escriu.html', './reptes-dia.html', './reptes-abc.html', './reptes-jocs.html', './reptes-vent.html', './reptes-abc-dib.js', './reptes-lletra.html', './reptes-temes.html', './reptes-siluetes.html', './reptes-ones.html', './reptes-ones-data.js', './reptes-siluetes-data.js', './repte-dia.js', './repte-logica.html', './repte-carta.html', './repte-ordre.html', './repte-misteris.html', './repte-rellotge.html', './repte-tapat.html', './repte-jeroglific.html', './repte-cami.html', './repte-places.html', './historia.html', './historia.js', './histories-data.js', './histories-data2.js', './histories-dib.js', './histories-dies.js', './repte-ciutats.html', './reptes-volen.html', './reptes-volen-data.js', './foguera.html', './foguera-so.js', './porta.js', './lletres-data.js', './colors10-data.js', './dies-data.js', './mesos-data.js', './estacions-data.js', './roba-data.js', './ciutat-data.js', './professions-data.js', './mamifers-data.js', './mamhab-data.js', './animals-data.js', './temps-data.js', './vocab2-data.js', './reptes.html', './reptes-curiositats.html', './reptes-dib.js', './reptes-carreto.js', './reptes-entrada.js', './reptes-quiz.html', './mapa-mon.js', './mapa-cat.js', './pausa.js', './reptes-inici.js', './reptes-vent-data.js', './reptes-vent-dib.js', './reptes-cofres.js', './progres.html', './nivells.js', './gram-tema.html', './sillabes-data.js', './agudes-data.js', './diacritics-data.js', './dieresi-data.js', './prestatge.js', './mon2.js', './mon3.js', './mon4.js', './mon5.js'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

/* ABANS (fins a v403):
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const same = new URL(e.request.url).origin === location.origin;
  e.respondWith(
    fetch(e.request, same ? { cache: 'no-cache' } : undefined)
      .then(res => { if (res.ok && same) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); } return res; })
      .catch(() => caches.match(e.request).then(r => r || caches.match('./index.html')))
  );
});
   21-12-2026 (ella: «moltes carpetes de joc em porten a la portada»): en alguns mòbils, fetch(peticio_de_navegacio, {cache})
   falla, i llavors es buscava la pàgina a la memòria amb el ?t=… exacte; si no hi era, sortia la PORTADA. Ara:
   1) les pàgines es demanen per l'adreça (fetch(url, {cache:'no-cache'})), que va bé a tots els mòbils;
   2) sense connexió, es busca la pàgina sense mirar el ?t=… (ignoreSearch), i la portada només si no hi ha res més. */
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url), same = url.origin === location.origin, nav = e.request.mode === 'navigate';
  const xarxa = same ? fetch(nav ? e.request.url : e.request, nav ? { cache: 'no-cache', credentials: 'same-origin' } : { cache: 'no-cache' }) : fetch(e.request);
  e.respondWith(
    xarxa.then(res => {
        if (res.status === 200 && same && !/\.mp4$/.test(url.pathname)) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }   // v558: els vídeos no es guarden
        return res;
      })
      .catch(() => caches.match(e.request)
        .then(r => r || caches.match(e.request, { ignoreSearch: true }))
        .then(r => r || (nav ? caches.match('./index.html') : undefined))
        .then(r => r || Response.error()))
  );
});
