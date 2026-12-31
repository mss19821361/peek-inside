// Offline play. Network first, so updates show up; the saved copy is used without internet.
// When you add a game, add its files to FILES and raise the number in CACHE.
const CACHE = 'treehouse-v2';
const FILES = ['./', 'index.html', 'core.js', 'games/four/engine.js', 'games/four/puzzles.js', 'games/four/four.js', 'games/four/four.css', 'manifest.json', 'icons/icon-180.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => {
  // Only clear old Treehouse copies: Peek Inside keeps its own cache on the same address.
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('treehouse-') && k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== self.location.origin) return;
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
    return r;
  }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
