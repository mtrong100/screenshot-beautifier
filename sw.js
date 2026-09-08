/* ============================================================
   Screenshot Beautifier — Service Worker
   ------------------------------------------------------------
   Provides offline support and installability (PWA) by caching
   the app shell on install and serving it cache-first, falling
   back to the network (and finally to index.html) when needed.

   Bump CACHE_NAME whenever a shipped asset changes so returning
   visitors pick up the new version instead of a stale cache.
   ============================================================ */

const CACHE_VERSION = 'v2';
const CACHE_NAME = `screenshot-beautifier-${CACHE_VERSION}`;

// App-shell assets required for the app to boot while offline.
const APP_SHELL = [
  './',
  './index.html',
  './style.css',
  './app.js',
  './manifest.json',
  './favicon.svg',
  './icon-192.png',
  './icon-512.png',
  './icon-192-maskable.png',
  './icon-512-maskable.png',
  './apple-touch-icon.png',
];

// Third-party assets we also want available offline once fetched.
const RUNTIME_CACHE_HOSTS = [
  'fonts.googleapis.com',
  'fonts.gstatic.com',
  'cdnjs.cloudflare.com',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  const isRuntimeHost = RUNTIME_CACHE_HOSTS.includes(url.hostname);
  const isSameOrigin = url.origin === self.location.origin;
  if (!isSameOrigin && !isRuntimeHost) return; // let unrelated cross-origin requests pass through untouched

  event.respondWith(
    caches.match(request).then((cached) => {
      if (cached) return cached;
      return fetch(request)
        .then((response) => {
          if (response && response.status === 200) {
            const clone = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, clone));
          }
          return response;
        })
        .catch(() => (request.mode === 'navigate' ? caches.match('./index.html') : undefined));
    })
  );
});
