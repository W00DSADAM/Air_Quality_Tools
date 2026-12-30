const CACHE = "aq-tools-v1.9";
const FILES = [
"./", "index.html", "nowcast.html", "aqi.html", "reverse.html", "units.html", "gpt.html", "forms.html", "residence.html", "mfc.html", "map.html", "overview.html", "user-guide.txt", "style.css", "favicon.svg", "manifest.json", "icon-180.png", "icon-192.png", "icon-512.png"
  ];

// Install: save a copy of every file
self.addEventListener("install", (event) => { 
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(FILES)));
  self.skipWaiting();
});

// Activate: delete copies saved by older versions
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((names) => Promise.all(
      names
        .filter((name) => name.startsWith("aq-tools-") && name !== CACHE)
        .map((name) => caches.delete(name))
    ))
  );
});

// Fetch: use the internet first, and the saved copy if that fails
self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;
  if (!request.url.startsWith(self.registration.scope)) return;

  event.respondWith(
    fetch(request)
    .then((response) => {
      if (response.ok) {
        const copy = response.clone();
        event.waitUntil(
          caches.open(CACHE).then((cache) => cache.put(request, copy))
          );
      }
      return response;
    })
    .catch(() => caches.match(request, {ignoreSearch: true }))
    );
});
