// Keeps a copy of the page on the phone so it opens without internet.
// Bump the version when the page changes so phones pick up the new copy.
const CACHE = 'hangband-v8';
const FILES = ['./', './index.html', './manifest.json', './icon-ad-192.png', './icon-ad-512.png', './icon-ad-maskable-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener('fetch', e => {
  e.respondWith(fetch(e.request).then(r => {             // online: fresh copy, and update the saved one
    const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r;
  }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
