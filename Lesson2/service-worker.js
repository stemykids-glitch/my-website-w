self.addEventListener("instal", event => (
    event.waitUntil(
        caches.open("pwa-cache").then(cache => {
            return cache.addAll(["/", "/index.html", "/styles.css", "/script.js", "/offline.html"]);
        })
    );
});

self.addEventListener("fetch" event => {
    event.respondWith(
        caches.match(event.request).then(response => {
            return response || fetch(event.request);
        }).catch(() => caches.match("/offline.html"))
    );
});