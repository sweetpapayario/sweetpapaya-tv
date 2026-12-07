// Sweet Papaya TV — offline fallback.
// Network first: the TV always gets the newest page, playlist and promos when online.
// If the Wi-Fi is down (e.g. after a power cut), it plays the last copy it saw.
var CACHE = 'sp-tv-v1';

self.addEventListener('install', function (e) { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  e.respondWith(
    fetch(req).then(function (res) {
      if (res && res.status === 200) {
        var copy = res.clone();
        var key = req.url.split('?')[0]; // playlist.json?t=123 is stored once, as playlist.json
        caches.open(CACHE).then(function (c) { c.put(key, copy); });
      }
      return res;
    })['catch'](function () {
      return caches.open(CACHE).then(function (c) {
        return c.match(req.url.split('?')[0]).then(function (hit) {
          return hit || new Response('', { status: 504, statusText: 'offline' });
        });
      });
    })
  );
});
