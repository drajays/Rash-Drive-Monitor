// Offline shell: network-first, cache fallback, so the app still opens in no-signal areas.
const CACHE = 'rdm-v4';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const host = new URL(e.request.url).hostname;
  if (e.request.method !== 'GET' || /overpass|mail\.ru|tile\.openstreetmap/.test(host)) return; // live data & map tiles: not cached
  e.respondWith(
    fetch(e.request)
      .then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r; })
      .catch(() => caches.match(e.request))
  );
});
