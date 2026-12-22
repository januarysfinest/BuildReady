// Name of the offline cache

const CACHE_NAME = "buildready-v1";

// Files available without internet

const FILES_TO_CACHE = [
    "./",
    "./index.html",
    "./style.css",
    "./script.js",
    "./manifest.json",

    "./bootstrap/bootstrap.min.css",
    "./bootstrap/bootstrap.bundle.min.js",

    "./images/cpu-installation.png",
    "./images/ram-installation.png",
    "./images/gpu-installation.png",
    "./images/motherboard-diagram.png",

    "./icons/logo.png",
    "./icons/icon-192.png",
    "./icons/icon-512.png",

    "./icons/cpu.svg",
    "./icons/gpu.svg",
    "./icons/motherboard.svg",
    "./icons/ram.svg",
    "./icons/ssd.svg",
    "./icons/psu.svg",
    "./icons/case.svg",
    "./icons/cooler.svg"
];

// Save website files during installation

self.addEventListener("install", event => {

    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => {
                return cache.addAll(FILES_TO_CACHE);
            })
            .then(() => {
                return self.skipWaiting();
            })
    );

});

// Remove outdated BuildReady caches

self.addEventListener("activate", event => {

    event.waitUntil(
        caches.keys()
            .then(cacheNames => {

                return Promise.all(
                    cacheNames
                        .filter(name =>
                            name.startsWith("buildready-") &&
                            name !== CACHE_NAME
                        )
                        .map(name => caches.delete(name))
                );

            })
            .then(() => self.clients.claim())
    );

});

// Load saved website files when available

self.addEventListener("fetch", event => {

    if (event.request.method !== "GET") {
        return;
    }

    const url = new URL(event.request.url);

    // Video and external websites require internet

    if (
        url.origin !== self.location.origin ||
        url.pathname.endsWith(".mp4")
    ) {
        return;
    }

    event.respondWith(
        caches.open(CACHE_NAME).then(async cache => {

            const cachedFile = await cache.match(event.request);

            if (cachedFile) {
                return cachedFile;
            }

            return fetch(event.request);

        })
    );

});