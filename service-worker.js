
const CACHE_NAME = "armonia-pwa-v3";

self.addEventListener("install", event => {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys
          .filter(key => key.startsWith("armonia-pwa-"))
          .map(key => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});
