/* Service Worker — Cache First (con actualización en segundo plano).
   IMPORTANTE: sube el número de CACHE_NAME cada vez que cambies archivos de la app.
   Los MP3 NO se precargan: se guardan en su propio caché la primera vez que se reproducen. */
const CACHE_NAME = "rosario-pwa-v12";
const AUDIO_CACHE = "rosario-audio-v1";   /* no cambiar: así los MP3 no se vuelven a descargar al actualizar la app */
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
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME && k !== AUDIO_CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

/* La página avisa cuando un MP3 se reproduce por primera vez: lo descargamos completo y lo guardamos */
self.addEventListener("message", (e) => {
  const d = e.data;
  if (d && d.type === "cache-audio" && typeof d.url === "string") {
    const u = new URL(d.url, self.location.href);
    if (u.origin === self.location.origin && /\.mp3$/i.test(u.pathname)) e.waitUntil(cacheAudio(u.href));
  }
});

async function cacheAudio(url) {
  const cache = await caches.open(AUDIO_CACHE);
  if (await cache.match(url, { ignoreVary: true })) return;
  const res = await fetch(url, { cache: "no-cache" });      /* petición completa, sin Range */
  if (res.ok && res.status === 200) await cache.put(url, res);
}

/* Safari/iPhone pide el audio con cabecera Range: lo respondemos desde el caché con un 206 válido */
async function rangeResponse(res, header) {
  const blob = await res.clone().blob(), size = blob.size;
  const m = /bytes=(\d*)-(\d*)/.exec(header);
  if (!m) return res;
  let start, end;
  if (m[1] === "" && m[2] !== "") { start = Math.max(0, size - parseInt(m[2], 10)); end = size - 1; }
  else { start = parseInt(m[1] || "0", 10); end = m[2] === "" ? size - 1 : Math.min(parseInt(m[2], 10), size - 1); }
  if (isNaN(start) || start >= size || start > end)
    return new Response(null, { status: 416, headers: { "Content-Range": "bytes */" + size } });
  return new Response(blob.slice(start, end + 1), {
    status: 206, statusText: "Partial Content",
    headers: {
      "Content-Type": res.headers.get("Content-Type") || "audio/mpeg",
      "Content-Length": String(end - start + 1),
      "Content-Range": `bytes ${start}-${end}/${size}`,
      "Accept-Ranges": "bytes"
    }
  });
}

async function handleAudio(req) {
  const cache = await caches.open(AUDIO_CACHE);
  const hit = await cache.match(req.url, { ignoreVary: true });
  const range = req.headers.get("range");
  if (hit) return range ? rangeResponse(hit, range) : hit;
  try { return await fetch(req); }                           /* sin caché todavía: red directa */
  catch (err) { return Response.error(); }                    /* sin conexión y sin caché: la página oculta el reproductor */
}

self.addEventListener("fetch", (e) => {
  const req = e.request;
  const url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== location.origin) return;
  if (/\.mp3$/i.test(url.pathname)) { e.respondWith(handleAudio(req)); return; }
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
