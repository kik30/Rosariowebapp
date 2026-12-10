/* Service Worker — Cache First (con actualización en segundo plano).
   IMPORTANTE: sube el número de CACHE_NAME cada vez que cambies archivos. */
const CACHE_NAME = "rosario-pwa-v6";
const ASSETS = [
  "./", "./index.html", "./styles.css", "./app.js", "./data-rosario.js", "./data-navidad.js", "./villancicos-extra.js", "./manifest.json",
  "./icons/icon-192.png", "./icons/icon-512.png", "./icons/icon-maskable-512.png",
  "./icons/apple-touch-icon.png", "./icons/favicon.svg"
];

self.addEventListener("install", (e) => {
  self.skipWaiting();
  /* cache: "reload" evita que se guarden copias viejas del caché HTTP del navegador */
  e.waitUntil(caches.open(CACHE_NAME).then((c) => c.addAll(ASSETS.map((u) => new Request(u, { cache: "reload" })))));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    caches.match(req, { ignoreSearch: true }).then((hit) => {
      const refresh = fetch(req.url, { cache: "no-cache" }).then((res) => {
        if (res && res.ok) { const copy = res.clone(); caches.open(CACHE_NAME).then((c) => c.put(req, copy)); }
        return res;
      });
      if (hit) { refresh.catch(() => {}); return hit; }
      return refresh.catch(() => (req.mode === "navigate" ? caches.match("./index.html") : Response.error()));
    })
  );
});
