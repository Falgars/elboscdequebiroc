// Service worker del Bosc de Quebiroc: xarxa primer, memòria cau si no hi ha connexió.
const CACHE = 'quebiroc-v403';
const CORE = ['./', './index.html', './paisatge.html', './simbols.js', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', './icons/icon.svg', './numeros.html', './memory.html', './apren.html', './jocs.html', './vocabulari.html', './comunicacio.html', './comunicacio-presentacio.html', './comunicacio-aficions.html', './comunicacio-botiga.html', './comunicacio-restaurant.html', './gramatica.html', './professional.html', './tabbar.js', './espurnes.js', './contrarellotge.html', './presentacio.html', './colors-data.js', './colors-pres.html', './colors-apren.html', './colors-joc.html', './colors-joc.js', './colors-llista.html', './colors-missio.js', './granja-data.js', './granja-pres.html', './granja-apren.html', './granja-joc.html', './granja-joc.js', './tema.js', './nombres10-data.js', './nombres20-data.js', './nombres100-data.js', './nombresalt-data.js', './colors-escriu.html', './reptes-dia.html', './reptes-abc.html', './reptes-jocs.html', './reptes-vent.html', './reptes-sis.html', './reptes-lletra.html', './reptes-temes.html', './reptes-volen.html', './reptes-volen-data.js', './foguera.html', './foguera-so.js', './lletres-data.js', './colors10-data.js', './dies-data.js', './mesos-data.js', './estacions-data.js', './roba-data.js', './ciutat-data.js', './professions-data.js', './mamifers-data.js', './animals-data.js', './temps-data.js', './vocab2-data.js', './reptes.html', './reptes-quiz.html', './mapa-mon.js'];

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

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const same = new URL(e.request.url).origin === location.origin;
  e.respondWith(
    // same-origin: always revalidate with the server (GitHub Pages caches for 10 min otherwise)
    fetch(e.request, same ? { cache: 'no-cache' } : undefined)
      .then(res => {
        if (res.ok && new URL(e.request.url).origin === location.origin) {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put(e.request, copy));
        }
        return res;
      })
      .catch(() => caches.match(e.request).then(r => r || caches.match('./index.html')))
  );
});
