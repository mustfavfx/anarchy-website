// Service worker for anarchy.lat
//
// Pages are network-first, so a visitor always gets the latest deploy and the
// cached copy is only used offline. Vite's hashed files in /assets/ never change,
// so they are served from the cache. Other files (images, logo, manifest) come
// from the cache straight away and are refreshed in the background.
//
// Bump CACHE_NAME to drop everything cached by an older version.
const CACHE_NAME = 'anarchy-ai-v3';
const PRECACHE = ['/', '/logo.png', '/manifest.json'];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE)));
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((names) => Promise.all(names.filter((name) => name !== CACHE_NAME).map((name) => caches.delete(name))))
      .then(() => self.clients.claim()),
  );
});

function put(request, response) {
  if (!response || response.status !== 200 || response.type !== 'basic') return;
  const copy = response.clone();
  caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  // Other sites (fonts, Supabase, GitHub downloads) go straight to the network
  if (url.origin !== self.location.origin) return;
  // Never cache the API or the sign-in hand-off page (its URL can carry auth codes)
  if (url.pathname.startsWith('/api/') || url.pathname.startsWith('/auth-callback')) return;

  // Pages: network first, cache only as an offline fallback
  if (request.mode === 'navigate') {
    const key = url.origin + url.pathname;
    event.respondWith(
      fetch(request)
        .then((response) => {
          put(key, response);
          return response;
        })
        .catch(() => caches.match(key).then((hit) => hit || caches.match('/'))),
    );
    return;
  }

  // Hashed build files never change: cache first
  if (url.pathname.startsWith('/assets/')) {
    event.respondWith(
      caches.match(request).then(
        (hit) =>
          hit ||
          fetch(request).then((response) => {
            put(request, response);
            return response;
          }),
      ),
    );
    return;
  }

  // Everything else: serve the cached copy, refresh it in the background
  event.respondWith(
    caches.match(request).then((hit) => {
      const network = fetch(request)
        .then((response) => {
          put(request, response);
          return response;
        })
        .catch(() => hit);
      return hit || network;
    }),
  );
});
