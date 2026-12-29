// Minimale service worker: maakt de app installeerbaar, slaat niets op (altijd de nieuwste versie).
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
