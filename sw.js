const CACHE = 'stretches-v1';
const FILES = ['./', 'index.html', 'app.js', 'routines.js', 'manifest.webmanifest', 'icon.svg', 'icon-192.png', 'icon-512.png', 'figures/a1.svg', 'figures/a2.svg', 'figures/a3.svg', 'figures/a4.svg', 'figures/a5.svg', 'figures/a6.svg', 'figures/a7.svg', 'figures/a8.svg', 'figures/a9.svg', 'figures/b1.svg', 'figures/b10.svg', 'figures/b11.svg', 'figures/b2.svg', 'figures/b3.svg', 'figures/b4.svg', 'figures/b5.svg', 'figures/b6.svg', 'figures/b7.svg', 'figures/b8.svg', 'figures/b9.svg', 'figures/m1.svg', 'figures/m10.svg', 'figures/m11.svg', 'figures/m2.svg', 'figures/m3.svg', 'figures/m4.svg', 'figures/m5.svg', 'figures/m6.svg', 'figures/m7.svg', 'figures/m8.svg', 'figures/m9.svg', 'figures/p1.svg', 'figures/p10.svg', 'figures/p2.svg', 'figures/p3.svg', 'figures/p4.svg', 'figures/p5.svg', 'figures/p6.svg', 'figures/p7.svg', 'figures/p8.svg', 'figures/p9.svg'];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
// cache first: the app works with no connection after the first visit
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then((hit) => hit || fetch(e.request)));
});
