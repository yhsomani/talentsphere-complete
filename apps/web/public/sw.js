/**
 * TalentSphere app-shell service worker (GAP-065, tracker T-009).
 *
 * - Pages: network first; when offline, the cached shell (index.html) loads,
 *   so the app opens and says it is offline instead of a browser error.
 * - Built assets under /assets/ are content-hashed: cached on first use.
 * - The API is never cached or touched: every /api request goes straight to
 *   the network, so no stale or private data is kept on the device.
 */
const CACHE = 'talentsphere-shell-v3';
const SHELL = ['/', '/manifest.webmanifest', '/favicon.svg', '/icon-192.png'];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.addAll(SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin || url.pathname.startsWith('/api')) return;

  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          // Every page is the same shell: keep the newest one for offline use.
          if (response.ok && isHtml(response)) event.waitUntil(refreshShell(response.clone()));
          return response;
        })
        .catch(() => caches.match('/').then((shell) => shell || Response.error()))
    );
    return;
  }

  if (url.pathname.startsWith('/assets/')) {
    event.respondWith(
      caches.match(request).then(
        (cached) =>
          cached ||
          fetch(request).then((response) => {
            // The proxy answers a missing file with index.html and 200; never
            // keep that under an asset address, or the chunk stays broken.
            if (response.ok && !isHtml(response)) {
              const copy = response.clone();
              void caches.open(CACHE).then((cache) => cache.put(request, copy));
            }
            return response;
          })
      )
    );
  }
});

function isHtml(response) {
  return (response.headers.get('content-type') || '').includes('text/html');
}

function assetsIn(html) {
  return [...new Set(html.match(/\/assets\/[^"'\s)]+/g) || [])];
}

/**
 * Store the newest shell as '/'. After a new deploy, also drop the cached
 * assets it does not name, so the offline page matches the current deploy and
 * the cache does not grow. Each page's own script is not named in the shell, so
 * assets stay while the entry is the same: its name changes when any page does.
 */
async function refreshShell(response) {
  const html = await response.clone().text();
  const cache = await caches.open(CACHE);
  const previous = await cache.match('/');
  const before = previous ? assetsIn(await previous.text()) : [];
  await cache.put('/', response);
  const current = new Set(assetsIn(html));
  if (before.length === current.size && before.every((path) => current.has(path))) return;
  for (const request of await cache.keys()) {
    const path = new URL(request.url).pathname;
    if (path.startsWith('/assets/') && !current.has(path)) {
      await cache.delete(request);
    }
  }
}
