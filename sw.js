// Qui-Trekking – service worker: rende l'app installabile e apribile offline.
// Cambia il nome della cache a ogni aggiornamento: così l'iPhone capisce che c'è una versione nuova.
const CACHE = "trekking-52";
// Leaflet viene da unpkg: lo si tiene anche lui, se no senza rete la mappa non parte
const ESTERNI = ["https://unpkg.com/leaflet@1.9.4/dist/leaflet.js", "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"];
// Tessere della mappa salvate con «Salva per l'uso senza rete» (le mette l'app)
const MAPPE = "mappe-salvate";
// Dati dei sentieri (dati/…) e caratteri di Google Fonts: in cache a parte, che NON si svuota a ogni versione,
// così senza rete restano le zone già guardate anche dopo un aggiornamento dell'app.
const DATI = "dati-trekking";
const FONT = "font-trekking";
const FILE = ["./", "index.html", "style.css", "colori-notturni.js", "qui-tema.css", "config.js", "core.js", "app.js", "installa.js", "favicon-64.png", "apple-touch-icon.png", "icon-192.png", "logo-qui-trekking-scuro.png", "logo-qui-trekking-chiaro.png", "icon-512.png", "icon-maskable-512.png", "manifest.webmanifest"];

self.addEventListener("install", (e) => {
  // "reload": scarica i file dal sito, non dalla memoria del browser
  e.waitUntil(caches.open(CACHE)
    .then((c) => c.addAll(FILE.map((f) => new Request(f, { cache: "reload" })))
      .then(() => c.addAll(ESTERNI).catch(() => {})))
    .then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x !== CACHE && x.startsWith("trekking-")).map((x) => caches.delete(x)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET") return;
  if (url.origin !== location.origin) {
    // caratteri: prima la copia sul telefono (non cambiano mai), poi la rete
    if (url.hostname === "fonts.gstatic.com" || url.hostname === "fonts.googleapis.com") {
      e.respondWith(caches.open(FONT).then((c) => c.match(e.request).then((r) => r || fetch(e.request).then((n) => {
        if (n.ok || n.type === "opaque") c.put(e.request, n.clone());
        return n;
      }))).catch(() => fetch(e.request)));
      return;
    }
    // mappa topografica: prima le tessere salvate, poi la rete
    if (/(^|\.)tile\.opentopomap\.org$/.test(url.hostname)) {
      e.respondWith(caches.open(MAPPE).then((c) => c.match(e.request.url)).then((r) => r || fetch(e.request)));
    } else if (ESTERNI.includes(e.request.url)) {
      e.respondWith(fetch(e.request).catch(() => caches.match(e.request.url)));
    }
    return;
  }
  // File di percorso preparati dall'app («Salva il file»): un indirizzo vero del sito, così l'iPhone
  // lo scarica come un file qualsiasi (anche dall'app installata, dove i download "blob:" non vanno).
  if (url.pathname.includes("/scarica/")) {
    e.respondWith(caches.open("file-percorsi").then((c) => c.match(e.request, { ignoreSearch: true }))
      .then((r) => r || new Response("File non più disponibile: tocca di nuovo «Salva il file».", { status: 404, headers: { "Content-Type": "text/plain; charset=utf-8" } })));
    return;
  }
  // Sempre dalla rete chiedendo al sito se il file è cambiato ("no-cache"),
  // la copia salvata (anche dei dati) serve solo senza connessione.
  const richiesta = e.request.mode === "navigate"
    ? new Request(url.href, { cache: "no-cache", credentials: "same-origin" })
    : new Request(e.request, { cache: "no-cache" });
  const dove = url.pathname.includes("/dati/") ? DATI : CACHE;
  e.respondWith(
    fetch(richiesta).then((r) => {
      if (r.ok) {
        const copia = r.clone();
        caches.open(dove).then((c) => c.put(e.request, copia));
      }
      return r;
    }).catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});
