// A minimal Service Worker to satisfy mobile PWA installation requirements.
self.addEventListener('install', (e) => {
    self.skipWaiting();
});

self.addEventListener('activate', (e) => {
    e.waitUntil(clients.claim());
});

self.addEventListener('fetch', (e) => {
    // Just lets requests pass through normally
    e.respondWith(fetch(e.request));
});