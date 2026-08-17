// ─── Emi Market — Service Worker ─────────────
// Stratégie : Cache-First pour les assets statiques,
// Network-First pour les pages et API.
// ─────────────────────────────────────────────

const CACHE_NAME = 'emi-market-v1';
const STATIC_ASSETS = [
  '/',
  '/offline',
  '/catalogue',
  '/manifest.json',
];

// Installation : pré-cache des assets critiques
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(STATIC_ASSETS);
    })
  );
  // Activer immédiatement sans attendre la fermeture des onglets
  self.skipWaiting();
});

// Activation : nettoyer les anciens caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      );
    })
  );
  // Prendre le contrôle de tous les clients
  self.clients.claim();
});

// Interception des requêtes
self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);

  // Cache-First : assets statiques (images, polices, JS, CSS)
  if (
    request.destination === 'style' ||
    request.destination === 'script' ||
    request.destination === 'font' ||
    request.destination === 'image' ||
    url.pathname.startsWith('/_next/static')
  ) {
    event.respondWith(cacheFirst(request));
    return;
  }

  // Network-First : pages HTML et API
  if (
    request.destination === 'document' ||
    url.pathname.startsWith('/api/')
  ) {
    event.respondWith(networkFirst(request));
    return;
  }

  // Pour tous les autres cas, on tente le réseau avec fallback cache
  event.respondWith(networkFirst(request));
});

// Stratégie Cache-First
async function cacheFirst(request) {
  const cached = await caches.match(request);
  if (cached) return cached;

  try {
    const response = await fetch(request);
    if (response.ok) {
      const cache = await caches.open(CACHE_NAME);
      cache.put(request, response.clone());
    }
    return response;
  } catch (error) {
    // En cas d'échec réseau, retourner une réponse vide pour les assets
    return new Response('', { status: 408, statusText: 'Offline' });
  }
}

// Stratégie Network-First avec fallback offline
async function networkFirst(request) {
  try {
    const response = await fetch(request);
    if (response.ok) {
      const cache = await caches.open(CACHE_NAME);
      cache.put(request, response.clone());
    }
    return response;
  } catch (error) {
    const cached = await caches.match(request);
    if (cached) return cached;

    // Pour les pages HTML, retourner la page offline
    if (request.destination === 'document') {
      const offlinePage = await caches.match('/offline');
      if (offlinePage) return offlinePage;
    }

    return new Response('', { status: 408, statusText: 'Offline' });
  }
}
