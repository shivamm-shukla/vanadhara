/* Keeps files that carry a version in their address, so the game opens fast next time.
   The page itself always comes fresh from the network. */
const BOX = 'vanadhara-files';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin || !url.searchParams.has('v') || e.request.headers.has('range')) return;
  e.respondWith((async () => {
    const box = await caches.open(BOX), kept = await box.match(e.request);
    if (kept) return kept;
    const fresh = await fetch(e.request);
    if (fresh.status === 200) e.waitUntil((async () => {
      const copy = fresh.clone();
      for (const old of await box.keys()) if (new URL(old.url).pathname === url.pathname) await box.delete(old);
      await box.put(e.request, copy);
    })().catch(() => {}));
    return fresh;
  })());
});
