const CACHE_NAME = 'igraonica-kona-v1';
const urlsToCache = [
  '/',
  '/index.html',
  '/manifest.json',
];

// Instaliraj service worker
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(urlsToCache))
      .then(() => self.skipWaiting())
  );
});

// Aktiviraj service worker
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheName !== CACHE_NAME) {
            return caches.delete(cacheName);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

// Intercept zahtjeve
self.addEventListener('fetch', event => {
  // Preskoči non-GET zahtjeve
  if (event.request.method !== 'GET') {
    return;
  }

  event.respondWith(
    caches.match(event.request)
      .then(response => {
        // Ako je u cache-u, vrati iz cache-a
        if (response) {
          return response;
        }

        // Inače, učitaj sa mreže
        return fetch(event.request)
          .then(response => {
            // Ako nije OK odgovor, vrati kao je
            if (!response || response.status !== 200 || response.type === 'error') {
              return response;
            }

            // Kloniraj odgovor
            const responseToCache = response.clone();

            // Spremi u cache
            caches.open(CACHE_NAME)
              .then(cache => {
                cache.put(event.request, responseToCache);
              });

            return response;
          })
          .catch(() => {
            // Ako nema mreže, vrati iz cache-a
            return caches.match(event.request)
              .then(response => response || new Response('Offline'));
          });
      })
  );
});
