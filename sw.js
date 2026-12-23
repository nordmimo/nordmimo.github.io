// Nord Mimó · service worker mínim: guarda la pantalla d'inici perquè obri ràpid
// i funcioni sense connexió. Els mòduls (Apps Script) sempre van per xarxa.
const C = 'nord-mimo-v3';
const FITXERS = ['./', 'index.html', 'manifest.json', 'favicon.png', 'icona-180.png', 'icona-192.png', 'icona-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(FITXERS))); self.skipWaiting(); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== C).map(x => caches.delete(x)))));
  self.clients.claim();
});
// Primer xarxa (així els canvis d'URL al CONFIG arriben de seguida); si no n'hi ha, la còpia guardada.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => { const cp = r.clone(); caches.open(C).then(c => c.put(e.request, cp)); return r; })
    .catch(() => caches.match(e.request).then(r => r || caches.match('./'))));
});
