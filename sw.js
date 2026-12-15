// Keeps the page itself so it opens with no network.
// The rules need no network; only a picture link does.

const CACHE = 'origin-checker-v18';
const CSS = 'https://css.jao.life/global.css';
const FILES = ['./', './index.html'];

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(FILES);
    // Keep the shared stylesheet too, so the page keeps its look offline.
    // An opaque answer is enough; a failure here does not stop the page cache.
    try {
      const style = await fetch(CSS, { mode: 'no-cors', cache: 'no-cache' });
      if (style.ok || style.type === 'opaque') await cache.put(CSS, style);
    } catch (error) {}
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((key) => key !== CACHE).map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;

  // The network first, so a new page or stylesheet arrives when there is a link.
  // The cache second, so the page still opens with no link at all. The shared
  // stylesheet is asked for with 'no-cache', so a changed file shows on the
  // next visit.
  const network = request.url === CSS
    ? fetch(request, { cache: 'no-cache' })
    : fetch(request);
  event.respondWith(
    network
      .then((response) => {
        const own = new URL(request.url).origin === self.location.origin;
        const shared = request.url === CSS;
        if (response && (own || shared) && (response.ok || response.type === 'opaque')) {
          const copy = response.clone();
          caches.open(CACHE).then((cache) => cache.put(request, copy)).catch(() => {});
        }
        return response;
      })
      .catch(() => caches.match(request, { ignoreSearch: true })
        .then((hit) => hit || (request.mode === 'navigate' ? caches.match('./index.html') : Response.error())))
  );
});
