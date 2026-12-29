// ARGOS · service worker : appli disponible hors ligne, données toujours fraîches.
const K = "argos-v1.6.2";
const A = ["./", "index.html", "app.js", "cams.js", "tv.js", "geo.js", "sat-worker.js", "vendor/satellite.mjs", "manifest.json", "icon-180.png", "icon-192.png", "icon-512.png", "logo.jpg"];
self.addEventListener("install", e => { e.waitUntil(caches.open(K).then(c => c.addAll(A))); self.skipWaiting(); });
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("argos-") && k !== K).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET") return;
  // Cesium (bibliothèque du globe) : version figée, gardée en cache
  if (u.host === "cdn.jsdelivr.net" && u.pathname.startsWith("/npm/cesium@1.148.1/")) {
    e.respondWith(caches.open("argos-cesium-1.148.1").then(c => c.match(e.request).then(r => r || fetch(e.request).then(n => { if (n.ok) c.put(e.request, n.clone()); return n; }))));
    return;
  }
  if (u.origin !== location.origin || !u.pathname.includes("/argos/")) return;
  // fichiers de l'appli : réseau d'abord, cache si hors ligne
  e.respondWith(fetch(e.request, { cache: "no-store" }).then(r => { const c = r.clone(); caches.open(K).then(k => k.put(e.request.url.split("?")[0], c)); return r; }).catch(() => caches.match(e.request.url.split("?")[0])));
});
self.addEventListener("notificationclick", e => { e.notification.close(); e.waitUntil(self.clients.matchAll({ type: "window" }).then(cs => cs[0] ? cs[0].focus() : self.clients.openWindow("./"))); });
