/* Nur Testseite: beantwortet sw-termin.ics mit einem Termin, der erst auf dem Geraet entsteht.
   Der Termin liegt im Cache, weil iOS den Service Worker jederzeit beendet und Variablen dann weg sind. */
const CACHE = 'kalendertest-v1', ZIEL = 'sw-termin.ics';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('message', e => e.waitUntil(caches.open(CACHE).then(c => c.put(ZIEL, new Response(e.data.ics, {headers: {'Content-Type': 'text/calendar; charset=utf-8', 'Content-Disposition': 'inline; filename="termin.ics"'}}))).then(() => e.ports[0].postMessage('ok'))));
self.addEventListener('fetch', e => {
  if (new URL(e.request.url).pathname.endsWith('/' + ZIEL)) e.respondWith(caches.open(CACHE).then(c => c.match(ZIEL)).then(r => r || new Response('Kein Termin', {status: 404})));
});
